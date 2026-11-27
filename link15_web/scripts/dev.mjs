import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
if (Number(process.versions.node.split('.')[0]) !== 24) { console.error('Node.js 24를 사용하세요. nvm use'); process.exit(1) }
if (existsSync('.env.local')) process.loadEnvFile('.env.local')
const children = []
let closing = false
function stop(code = 0) {
  if (closing) return
  closing = true
  for (const child of children) if (!child.killed) child.kill('SIGTERM')
  process.exitCode = code
}
for (const event of ['SIGINT', 'SIGTERM']) process.on(event, () => stop())
function run(args) {
  const child = spawn(process.execPath, args, { stdio: 'inherit', env: process.env })
  children.push(child)
  child.on('error', error => { console.error(error.message); stop(1) })
  child.on('exit', code => { if (!closing) stop(code ?? 1) })
}
run(['--watch', 'scripts/shared-preview.mjs'])
run(['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', process.env.LINK15_WEB_PORT || '5173', '--strictPort'])
