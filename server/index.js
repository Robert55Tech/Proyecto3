import { randomBytes, randomUUID, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { createServer } from 'node:http'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'

const scrypt = promisify(scryptCallback)
const serverDirectory = dirname(fileURLToPath(import.meta.url))
const usersFile = process.env.USER_STORE_PATH ?? join(serverDirectory, 'data', 'users.json')
const port = Number(process.env.API_PORT ?? 3001)

class HttpError extends Error {
    constructor(statusCode, message) {
        super(message)
        this.statusCode = statusCode
    }
}

async function readJsonBody(request) {
    const chunks = []
    let size = 0

    for await (const chunk of request) {
        size += chunk.length
        if (size > 16_384) {
            throw new HttpError(413, 'La solicitud es demasiado grande.')
        }
        chunks.push(chunk)
    }

    try {
        return JSON.parse(Buffer.concat(chunks).toString('utf8'))
    } catch {
        throw new HttpError(400, 'La solicitud no contiene JSON válido.')
    }
}

async function readUsers() {
    try {
        const content = await readFile(usersFile, 'utf8')
        const users = JSON.parse(content)
        if (!Array.isArray(users)) {
            throw new Error('El archivo de usuarios debe contener una lista.')
        }
        return users
    } catch (error) {
        if (error.code === 'ENOENT') {
            return []
        }
        throw error
    }
}

async function writeUsers(users) {
    await mkdir(dirname(usersFile), { recursive: true })
    const temporaryFile = `${usersFile}.tmp`
    await writeFile(temporaryFile, JSON.stringify(users, null, 2), { mode: 0o600 })
    await rename(temporaryFile, usersFile)
}

let registrationQueue = Promise.resolve()

function registerUser(username, password) {
    const operation = registrationQueue.then(async () => {
        const users = await readUsers()
        const normalizedUsername = username.toLowerCase()

        if (users.some((user) => user.username.toLowerCase() === normalizedUsername)) {
            throw new HttpError(409, 'Ese usuario ya está registrado.')
        }

        const salt = randomBytes(16).toString('hex')
        const passwordHash = (await scrypt(password, salt, 64)).toString('hex')
        const storedUser = {
            id: randomUUID(),
            username,
            salt,
            passwordHash,
            createdAt: new Date().toISOString()
        }

        await writeUsers([...users, storedUser])
        return { id: storedUser.id, username: storedUser.username }
    })

    registrationQueue = operation.then(() => undefined, () => undefined)
    return operation
}

async function loginUser(username, password) {
    const users = await readUsers()
    const normalizedUsername = username.toLowerCase()
    const storedUser = users.find((user) => user.username.toLowerCase() === normalizedUsername)

    if (!storedUser) return null

    const expectedHash = Buffer.from(storedUser.passwordHash, 'hex')
    const actualHash = await scrypt(password, storedUser.salt, 64)
    if (expectedHash.length !== actualHash.length || !timingSafeEqual(actualHash, expectedHash)) {
        return null
    }

    return { id: storedUser.id, username: storedUser.username }
}

function sendJson(response, statusCode, data) {
    response.writeHead(statusCode, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
    })
    response.end(JSON.stringify(data))
}

const server = createServer(async (request, response) => {
    const requestUrl = new URL(request.url ?? '/', 'http://localhost')
    const isRegisterRequest = requestUrl.pathname === '/api/auth/register'
    const isLoginRequest = requestUrl.pathname === '/api/auth/login'

    if (request.method !== 'POST' || (!isRegisterRequest && !isLoginRequest)) {
        sendJson(response, 404, { message: 'Ruta no encontrada.' })
        return
    }

    try {
        const body = await readJsonBody(request)
        const username = typeof body?.username === 'string' ? body.username.trim() : ''
        const password = typeof body?.password === 'string' ? body.password : ''

        if (!username || username.length > 32) {
            throw new HttpError(400, 'El usuario es obligatorio y debe tener hasta 32 caracteres.')
        }
        if (!password || password.length > 128) {
            throw new HttpError(400, 'La contraseña es obligatoria y debe tener hasta 128 caracteres.')
        }

        if (isLoginRequest) {
            const user = await loginUser(username, password)
            if (!user) {
                throw new HttpError(401, 'Usuario o contraseña incorrectos.')
            }
            sendJson(response, 200, user)
            return
        }

        if (password.length < 8) {
            throw new HttpError(400, 'La contraseña debe tener al menos 8 caracteres.')
        }

        const user = await registerUser(username, password)
        sendJson(response, 201, user)
    } catch (error) {
        const statusCode = error instanceof HttpError ? error.statusCode : 500
        if (statusCode === 500) {
            console.error('Error al registrar usuario:', error)
        }
        sendJson(response, statusCode, {
            message: statusCode === 500 ? 'No se pudo crear la cuenta.' : error.message
        })
    }
})

server.listen(port, '127.0.0.1', () => {
    console.log(`Auth API escuchando en http://127.0.0.1:${port}`)
})
