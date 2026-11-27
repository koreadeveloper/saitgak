import { DatabaseSync } from 'node:sqlite'
import { readFileSync,mkdirSync } from 'node:fs'
import { readFile,writeFile,unlink } from 'node:fs/promises'
export function createLocalEnv({databasePath=':memory:',filesDir,setupToken='local-test-only'}){
 if(filesDir)mkdirSync(filesDir,{recursive:true})
 const db=new DatabaseSync(databasePath);db.exec('PRAGMA foreign_keys=ON;')
 if(!db.prepare("SELECT name FROM sqlite_master WHERE name='users'").get())db.exec(readFileSync(new URL('../drizzle/0000_shared_accounts.sql',import.meta.url),'utf8'))
 const files=new Map()
 function statement(sql){let args=[];return {bind(...v){args=v;return this},async first(){return db.prepare(sql).get(...args)||null},async all(){return {results:db.prepare(sql).all(...args)}},async run(){const r=db.prepare(sql).run(...args);return {meta:{changes:Number(r.changes)}}}}}
 return {ADMIN_SETUP_TOKEN:setupToken,DB:{prepare:statement,async batch(actions){db.exec('BEGIN IMMEDIATE');try{const out=[];for(const a of actions)out.push(await a.run());db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}}},BUCKET:{async put(id,bytes){if(filesDir)await writeFile(filesDir+'/'+id,bytes);else files.set(id,bytes)},async get(id){try{const body=filesDir?await readFile(filesDir+'/'+id):files.get(id);return body?{body}:null}catch{return null}},async delete(id){if(filesDir){try{await unlink(filesDir+'/'+id)}catch{}}else files.delete(id)}},close(){db.close()}}
}
