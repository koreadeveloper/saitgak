// Local development backup only. Stop the local API before running this script.
import {DatabaseSync} from 'node:sqlite'
import {mkdir,cp,chmod,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import path from 'node:path'
if(existsSync('.env.local'))process.loadEnvFile('.env.local')
const source=path.resolve(process.env.LINK15_LOCAL_DATA||'.local'),root=path.resolve(process.env.LINK15_BACKUP_DIR||'.backups'),target=path.join(root,new Date().toISOString().replaceAll(':','-'))
if(!existsSync(path.join(source,'accounts.sqlite')))throw new Error('로컬 데이터베이스가 없습니다.')
if(root===source||root.startsWith(source+path.sep))throw new Error('백업 위치는 원본 데이터 폴더 밖이어야 합니다.')
await mkdir(target,{recursive:true,mode:0o700});const db=new DatabaseSync(path.join(source,'accounts.sqlite'))
try{db.prepare('VACUUM INTO ?').run(path.join(target,'accounts.sqlite'))}finally{db.close()}
if(existsSync(path.join(source,'files')))await cp(path.join(source,'files'),path.join(target,'files'),{recursive:true})
await chmod(path.join(target,'accounts.sqlite'),0o600)
if(existsSync(path.join(source,'auth-pepper.json'))){await cp(path.join(source,'auth-pepper.json'),path.join(target,'auth-pepper.json'));await chmod(path.join(target,'auth-pepper.json'),0o600)}
await writeFile(path.join(target,'BACKUP.json'),JSON.stringify({createdAt:new Date().toISOString(),type:'local-development',containsPersonalData:true,requiresExternalPepper:!!process.env.AUTH_PEPPER},null,2),{mode:0o600})
console.log('로컬 백업 완료: '+target+'\n개인정보가 포함됩니다. GitHub나 공개 저장소에 올리지 마세요.')
