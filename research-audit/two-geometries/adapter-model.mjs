/** Local fixture for immutable responses only. This models the successful
 * asset, HTML, redirect and missing-path cases in verify-security-headers.
 * No runtime function or remote service is invoked. */
import {createServer} from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const dir=path.resolve('.next/output')
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const config=read(dir+'/config.json')
const manifest=read('.next/security-headers-report.json')
assert.equal(manifest.buildOutputPatched,true)
assert.equal(config.version,3)
const types={js:'text/javascript',css:'text/css',svg:'image/svg+xml',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2',webp:'image/webp',json:'application/json',pdf:'application/pdf',ico:'image/x-icon'}
const phases={initial:[]}
let rules=phases.initial
for(const r of config.routes){
 if(r.handle)rules=phases[r.handle]=[]
 else if(r.headers&&r.src)rules.push({...r,test:new RegExp(r.src,r.caseSensitive?'':'i')})
}
const paths=new Map(Object.entries(config.overrides??{}).filter(([,v])=>v.path).map(([key,v])=>['/'+v.path,key]))
const missing=phases.error.find(rule=>rule.status===404&&rule.dest)
assert.equal(missing.dest,'/404')
const serve=createServer((req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost')
  const route=decodeURIComponent(url.pathname)
  if(!/^\/[a-zA-Z0-9/_.\-\[\]]*$/.test(route)||route.includes('..')){res.writeHead(400).end();return}
  function apply(fields){
   for(const [k,v] of Object.entries(fields)) {
    if(k.toLowerCase()==='content-security-policy'&&res.hasHeader(k))throw Error('Overlapping CSP on '+route)
    res.setHeader(k,v)
   }
  }
  for(const rule of phases.initial){
   if(!rule.test.test(route)||rule.has||rule.missing||rule.dest)continue
   apply(rule.headers)
   if(rule.status===308){res.writeHead(rule.status).end();return}
  }
  const name=route==='/'?'index':route.slice(1)
  const metadata=path.join(dir,'functions',name+'.prerender-config.json')
  const asset=paths.get(route)||name
  const file=path.join(dir,'static',asset)
  let resolved
  if(fs.existsSync(metadata)){
   const entry=read(metadata)
   apply(entry.initialHeaders)
   resolved=path.resolve(path.dirname(metadata),entry.fallback)
   assert.ok(resolved.startsWith(dir+path.sep+'functions'+path.sep))
  }else if(fs.existsSync(file)&&fs.statSync(file).isFile()){
   resolved=file
   res.setHeader('content-type',config.overrides?.[asset]?.contentType||types[path.extname(file).slice(1)]||'application/octet-stream')
  }else{
   resolved=path.join(dir,'static',paths.get(missing.dest))
   res.setHeader('content-type','text/html')
   apply(missing.headers)
   res.statusCode=404
  }
  if(res.statusCode===200)for(const rule of phases.hit)if(!rule.dest&&!rule.has&&!rule.missing&&rule.test.test(route))apply(rule.headers)
  res.setHeader('content-length',fs.statSync(resolved).size)
  fs.createReadStream(resolved).on('error',e=>res.destroy(e)).pipe(res)
 }catch(e){
  console.error(e)
  res.writeHead(500).end()
 }
})
// Some large chapters block the verifier's parser long enough for the
// default idle socket lifetime to expire between its four simultaneous GETs.
serve.keepAliveTimeout=90_000
serve.listen(3226,'127.0.0.1',()=>console.log('Adapter artifact fixture on 127.0.0.1:3226, pid',process.pid))

