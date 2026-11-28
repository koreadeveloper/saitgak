import test from 'node:test'
import assert from 'node:assert/strict'
import {api} from '../server/api.mjs'
import {createLocalEnv} from '../server/local-bindings.mjs'
test('legacy credentials remain valid and new passwords use the Worker-compatible pepper format',async()=>{
 const env=createLocalEnv({}),password='LegacyTestPassword123!'
 async function call(path,data,cookie){const r=await api(new Request('https://test.local/api'+path,{method:'POST',headers:{Origin:'https://test.local','Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:JSON.stringify(data)}),env);return {status:r.status,data:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0]}}
 try{
  assert.equal((await call('/signup',{username:'compatuser',password,name:'호환 검증',acceptTerms:true})).status,201)
  let u=await env.DB.prepare("SELECT * FROM users WHERE username='compatuser'").first();assert.match(u.password_hash,/^v2:/);assert.equal(u.password_iterations,100000)
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']),bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:new TextEncoder().encode(u.salt),iterations:100000,hash:'SHA-256'},key,256),legacy=Buffer.from(bits).toString('hex')
  await env.DB.prepare('UPDATE users SET password_hash=? WHERE id=?').bind(legacy,u.id).run();const login=await call('/login',{username:'compatuser',password});assert.equal(login.status,200)
  const local=await api(new Request('http://127.0.0.1:5173/api/login',{method:'POST',headers:{Origin:'http://127.0.0.1:5173','Content-Type':'application/json'},body:JSON.stringify({username:'compatuser',password})}),env);assert.equal(local.status,200);const cookie=local.headers.get('set-cookie').split(';')[0];assert.match(cookie,/^link15_session_5173=/);const different=await api(new Request('http://127.0.0.1:5175/api/me',{headers:{Cookie:cookie}}),env);assert.equal((await different.json()).user,null)
  assert.equal((await call('/me/password',{currentPassword:password,password:'NewCompatiblePassword123!'},login.cookie)).status,200)
  u=await env.DB.prepare("SELECT * FROM users WHERE username='compatuser'").first();assert.match(u.password_hash,/^v2:/);assert.equal(u.password_iterations,100000)
  const pepper=env.AUTH_PEPPER;delete env.AUTH_PEPPER;assert.equal((await call('/signup',{username:'notready',password,name:'설정 검증',acceptTerms:true})).status,503);env.AUTH_PEPPER=pepper
 }finally{env.close()}
})
