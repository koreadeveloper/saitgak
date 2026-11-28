import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,mkdirSync,readFileSync,readdirSync,rmSync,writeFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {spawnSync} from 'node:child_process'
import {tmpdir} from 'node:os'
import path from 'node:path'
import {createLocalEnv} from '../server/local-bindings.mjs'
test('local backup is restorable in an isolated folder without altering the source',()=>{
 const dir=mkdtempSync(path.join(tmpdir(),'link15-backup-check-')),data=path.join(dir,'data'),backups=path.join(dir,'backups');mkdirSync(data)
 try{const env=createLocalEnv({databasePath:path.join(data,'accounts.sqlite'),filesDir:path.join(data,'files')});env.close();writeFileSync(path.join(data,'files','fixture'),'non-personal test bytes')
  const result=spawnSync(process.execPath,['scripts/local-backup.mjs'],{env:{...process.env,LINK15_LOCAL_DATA:data,LINK15_BACKUP_DIR:backups},encoding:'utf8'});assert.equal(result.status,0,result.stderr)
  const saved=path.join(backups,readdirSync(backups)[0]);assert.equal(readFileSync(path.join(saved,'files','fixture'),'utf8'),'non-personal test bytes');assert.equal(readFileSync(path.join(data,'files','fixture'),'utf8'),'non-personal test bytes')
  const restored=new DatabaseSync(path.join(saved,'accounts.sqlite'));try{assert.equal(restored.prepare('PRAGMA integrity_check').get().integrity_check,'ok');assert.ok(restored.prepare("SELECT name FROM sqlite_master WHERE name='activity_records'").get())}finally{restored.close()}
 }finally{rmSync(dir,{recursive:true,force:true})}
})
