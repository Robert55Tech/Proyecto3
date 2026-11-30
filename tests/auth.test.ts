import { spawn, type ChildProcess } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { once } from 'node:events'
import { createServer } from 'node:net'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const serverPath = fileURLToPath(new URL('../server/index.js', import.meta.url))
let apiProcess: ChildProcess
let apiUrl: string
let temporaryDirectory: string

const getAvailablePort = async () => {
    const server = createServer()
    await new Promise<void>((resolve, reject) => {
        server.once('error', reject)
        server.listen(0, '127.0.0.1', resolve)
    })

    const address = server.address()
    if (!address || typeof address === 'string') {
        await new Promise<void>((resolve) => server.close(() => resolve()))
        throw new Error('No se pudo obtener un puerto para probar la API.')
    }

    await new Promise<void>((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve())
    })
    return address.port
}

const waitForApi = async (port: number) => {
    for (let attempt = 0; attempt < 40; attempt += 1) {
        if (apiProcess.exitCode !== null) {
            throw new Error('La API terminó antes de quedar disponible.')
        }

        try {
            const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: 'not-registered', password: 'TestPass1234' })
            })
            if (response.status === 401) return
        } catch {
            await new Promise((resolve) => setTimeout(resolve, 100))
        }
    }

    throw new Error('La API no respondió durante la prueba.')
}

describe('auth API', () => {
    beforeAll(async () => {
        const port = await getAvailablePort()
        temporaryDirectory = await mkdtemp(join(tmpdir(), 'hana-books-auth-'))
        apiUrl = `http://127.0.0.1:${port}`
        apiProcess = spawn(process.execPath, [serverPath], {
            env: {
                ...process.env,
                API_PORT: String(port),
                USER_STORE_PATH: join(temporaryDirectory, 'users.json')
            },
            stdio: 'ignore'
        })

        await waitForApi(port)
    })

    afterAll(async () => {
        if (apiProcess?.exitCode === null) {
            apiProcess.kill()
            await once(apiProcess, 'exit')
        }
        if (temporaryDirectory) {
            await rm(temporaryDirectory, { recursive: true, force: true })
        }
    })

    it('registers a user, allows login, and rejects duplicate registration', async () => {
        const username = `test-${randomUUID().slice(0, 8)}`
        const credentials = { username, password: 'TestPass1234' }
        const registerResponse = await fetch(`${apiUrl}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        })

        expect(registerResponse.status).toBe(201)
        expect(await registerResponse.json()).toMatchObject({
            id: expect.any(String),
            username
        })

        const loginResponse = await fetch(`${apiUrl}/api/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        })
        expect(loginResponse.status).toBe(200)
        expect(await loginResponse.json()).toMatchObject({ username })

        const duplicateResponse = await fetch(`${apiUrl}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
        })
        expect(duplicateResponse.status).toBe(409)
    })
})
