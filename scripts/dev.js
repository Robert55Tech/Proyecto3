import { spawn } from 'node:child_process'
import { createServer as createNetServer } from 'node:net'
import { fileURLToPath } from 'node:url'

const apiPath = fileURLToPath(new URL('../server/index.js', import.meta.url))
const vitePath = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))

async function findAvailablePort(startPort) {
    for (let port = startPort; port <= 65535; port += 1) {
        const available = await new Promise((resolve) => {
            const server = createNetServer()
            server.once('error', () => resolve(false))
            server.listen(port, '127.0.0.1', () => {
                server.close(() => resolve(true))
            })
        })
        if (available) return port
    }

    throw new Error('No hay puertos disponibles para iniciar la API.')
}

const requestedPort = Number(process.env.API_PORT ?? 3001)
if (!Number.isInteger(requestedPort) || requestedPort < 1 || requestedPort > 65535) {
    throw new Error('API_PORT debe ser un puerto válido.')
}
const apiPort = await findAvailablePort(requestedPort)
const childEnvironment = { ...process.env, API_PORT: String(apiPort) }
const children = [
    spawn(process.execPath, [apiPath], { stdio: 'inherit', env: childEnvironment }),
    spawn(process.execPath, [vitePath, '--bypass-lock'], { stdio: 'inherit', env: childEnvironment })
]
let isStopping = false

function stop(exitCode = 0) {
    if (isStopping) return
    isStopping = true
    process.exitCode = exitCode
    for (const child of children) {
        if (child.exitCode === null) child.kill()
    }
}

for (const child of children) {
    child.on('error', (error) => {
        console.error('No se pudo iniciar el entorno de desarrollo:', error)
        stop(1)
    })
    child.on('exit', (code) => {
        if (!isStopping) stop(code ?? 1)
    })
}

process.on('SIGINT', () => stop())
process.on('SIGTERM', () => stop())
