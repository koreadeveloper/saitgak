import { DatabaseSync } from 'node:sqlite'
import { readFileSync,mkdirSync } from 'node:fs'
import { readFile,writeFile,unlink } from 'node:fs/promises'
export function createLocalEnv({databasePath=':memory:',filesDir,setupToken='local-test-only'}){
 if(filesDir)mkdirSync(filesDir,{recursive:true})
 const db=new DatabaseSync(databasePath);db.exec('PRAGMA foreign_keys=ON;')
 // Adopt existing local databases, then apply append-only migrations once.
 db.exec('CREATE TABLE IF NOT EXISTS _link15_local_migrations (tag TEXT PRIMARY KEY)')
 const journal=JSON.parse(readFileSync(new URL('../drizzle/meta/_journal.json',import.meta.url),'utf8'))
 for(const entry of journal.entries){
  if(db.prepare('SELECT tag FROM _link15_local_migrations WHERE tag=?').get(entry.tag))continue
  db.exec('BEGIN IMMEDIATE')
  try{
   const existingBase=entry.idx===0&&db.prepare("SELECT name FROM sqlite_master WHERE name='users'").get()
   if(!existingBase)db.exec(readFileSync(new URL('../drizzle/'+entry.tag+'.sql',import.meta.url),'utf8'))
   db.prepare('INSERT INTO _link15_local_migrations(tag) VALUES(?)').run(entry.tag)
   db.exec('COMMIT')
  }catch(error){db.exec('ROLLBACK');db.close();throw error}
 }
 const files=new Map()
 function statement(sql){let args=[];return {bind(...v){args=v;return this},async first(){return db.prepare(sql).get(...args)||null},async all(){return {results:db.prepare(sql).all(...args)}},_run(){const r=db.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}}},async run(){return this._run()}}}
 return {AUTH_PEPPER:'local-test-'+setupToken,ADMIN_SETUP_TOKEN:setupToken,DB:{prepare:statement,async batch(actions){db.exec('BEGIN IMMEDIATE');try{const out=[];for(const a of actions)out.push(a._run());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}}},BUCKET:{async put(id,bytes){if(filesDir)await writeFile(filesDir+'/'+id,bytes,{mode:0o600});else files.set(id,bytes)},async get(id){try{const body=filesDir?await readFile(filesDir+'/'+id):files.get(id);return body?{body}:null}catch{return null}},async delete(id){if(filesDir){try{await unlink(filesDir+'/'+id)}catch{}}else files.delete(id)}},close(){db.close()}}
}
