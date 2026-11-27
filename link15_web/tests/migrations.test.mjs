import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { createLocalEnv } from '../server/local-bindings.mjs'

test('existing local applications survive migration and repeated startup',async()=>{
 const dir=mkdtempSync(path.join(tmpdir(),'link15-migration-')),databasePath=path.join(dir,'local.sqlite')
 try{
  const db=new DatabaseSync(databasePath)
  db.exec(readFileSync(new URL('../drizzle/0000_shared_accounts.sql',import.meta.url),'utf8'))
  db.prepare('INSERT INTO users(id,username,password_hash,salt,name,created_at) VALUES(?,?,?,?,?,?)').run('legacy-user','legacy','hash','salt','기존 이용자',1)
  db.prepare('INSERT INTO applications(id,user_id,categories,motivation,experience,evidence,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?)').run('legacy-app','legacy-user','["coding"]','기존 계획','기존 경험','[]',1,1)
  db.close()
  for(let count=0;count<2;count++){
   const env=createLocalEnv({databasePath})
   try{const app=await env.DB.prepare('SELECT * FROM applications WHERE id=?').bind('legacy-app').first();assert.equal(app.requested_field,'');assert.equal(app.motivation,'기존 계획');assert.equal(app.categories,'["coding"]')}
   finally{env.close()}
  }
 }finally{rmSync(dir,{recursive:true,force:true})}
})
