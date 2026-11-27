import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
if (existsSync('.env.local')) process.loadEnvFile('.env.local')
const filename = path.resolve(process.env.LINK15_LOCAL_DATA || '.local', 'admin-bootstrap.json')
if (!process.env.ADMIN_SETUP_TOKEN && !existsSync(filename)) { console.error('먼저 npm run dev를 실행하세요.'); process.exit(1) }
console.log('로컬 운영자 활성화 코드 (운영 사이트에서는 사용할 수 없습니다):')
console.log(process.env.ADMIN_SETUP_TOKEN || JSON.parse(readFileSync(filename, 'utf8')).token)
