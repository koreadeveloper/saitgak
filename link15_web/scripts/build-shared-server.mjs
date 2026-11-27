import { readdir,readFile,writeFile,mkdir } from 'node:fs/promises'
import path from 'node:path'
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.woff2':'font/woff2','.jpg':'image/jpeg','.jpeg':'image/jpeg'}
const assets={}
async function walk(dir){for(const entry of await readdir(dir,{withFileTypes:true})){if(entry.name==='server'||entry.name==='.openai')continue;const f=path.join(dir,entry.name);if(entry.isDirectory())await walk(f);else{const key='/'+path.relative('dist',f).split(path.sep).join('/');assets[key]=[types[path.extname(f)]||'application/octet-stream',(await readFile(f)).toString('base64')]}}}
await walk('dist')
await mkdir('dist/server',{recursive:true})
const api=await readFile('server/api.mjs','utf8')
let hosting={d1:'DB',r2:'BUCKET'}
try{hosting=JSON.parse(await readFile('.openai/hosting.json','utf8'))}catch(error){if(error.code!=='ENOENT')throw error}
await writeFile('dist/server/index.js',api+'\nconst assets='+JSON.stringify(assets)+`;\nexport default { async fetch(req,env){const url=new URL(req.url);if(url.pathname.startsWith('/api/'))return api(req,env);if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});let file=assets[url.pathname];if(!file&&!url.pathname.split('/').pop().includes('.'))file=assets['/index.html'];if(!file)return new Response('Not found',{status:404});const bytes=Uint8Array.from(atob(file[1]),c=>c.charCodeAt(0));return new Response(req.method==='HEAD'?null:bytes,{headers:{'Content-Type':file[0],'X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Cache-Control':file[0].startsWith('text/html')?'no-store':'public, max-age=300','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob:; object-src 'none'; base-uri 'self'; frame-ancestors 'self'; form-action 'self'"}})}};`)
await mkdir('dist/.openai',{recursive:true});await writeFile('dist/.openai/hosting.json',JSON.stringify(hosting,null,2)+'\n')
