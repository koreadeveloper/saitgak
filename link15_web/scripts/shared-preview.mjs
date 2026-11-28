import { createServer } from 'node:http'
import { mkdirSync,existsSync,readFileSync,writeFileSync,chmodSync } from 'node:fs'
import path from 'node:path'
if(existsSync('.env.local'))process.loadEnvFile('.env.local')
import { api } from '../server/api.mjs'
import { createLocalEnv } from '../server/local-bindings.mjs'
const root=path.resolve(process.env.LINK15_LOCAL_DATA||'.local');mkdirSync(root,{recursive:true,mode:0o700});chmodSync(root,0o700)
let token=process.env.ADMIN_SETUP_TOKEN
if(!token){const secretFile=path.join(root,'admin-bootstrap.json');if(!existsSync(secretFile))writeFileSync(secretFile,JSON.stringify({token:crypto.randomUUID()+crypto.randomUUID()}),{mode:0o600});token=JSON.parse(readFileSync(secretFile,'utf8')).token}
const env=createLocalEnv({databasePath:root+'/accounts.sqlite',filesDir:root+'/files',setupToken:token})
const pepperFile=path.join(root,'auth-pepper.json');if(!process.env.AUTH_PEPPER&&!existsSync(pepperFile))writeFileSync(pepperFile,JSON.stringify({value:crypto.randomUUID()+crypto.randomUUID()}),{mode:0o600});env.AUTH_PEPPER=process.env.AUTH_PEPPER||JSON.parse(readFileSync(pepperFile,'utf8')).value
for(const key of ['REQUIRE_STUDENT_VERIFICATION','OPENAI_API_KEY','OPENAI_SUMMARY_MODEL','AI_DAILY_LIMIT','AI_USER_DAILY_LIMIT','AI_PRIVACY_READY','STORAGE_MAX_BYTES'])if(process.env[key]!==undefined)env[key]=process.env[key]
createServer(async(req,res)=>{try{const chunks=[];let total=0;for await(const chunk of req){total+=chunk.length;if(total>11*1024*1024){res.writeHead(413);res.end();return}chunks.push(chunk)}const origin='http://'+(req.headers.host||'127.0.0.1:8787');const request=new Request(origin+req.url,{method:req.method,headers:req.headers,...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(chunks)}:{})});const response=await api(request,env);res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))}catch{res.writeHead(500);res.end('{"error":"local server error"}')}}).listen(Number(process.env.LINK15_API_PORT||8787),'127.0.0.1',()=>console.log('Link15 API http://127.0.0.1:'+(process.env.LINK15_API_PORT||8787)))
