// Reconcile every listed asset against the served manifest. No browser, no local indexes.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/)
const out=new URL('served.json',import.meta.url)
const report={origin,requests:[],errors:[],bytes:0}
const sha=b=>createHash('sha256').update(b).digest('hex')
const privateData=/(?:[a-z]:\\+Users\\+|\/home\/[^/ ]+\/|BEGIN (?:RSA |EC )?PRIVATE KEY|START_HERE_AI\.md|AGENTS\.md|\.env\.local|research-audit[\\/]|EE-Cross-1219)/i
async function request(path,status=200){
  const url=new URL(path,origin)
  assert.equal(url.origin,origin)
  const r=await fetch(url,{redirect:'manual'})
  const buf=Buffer.from(await r.arrayBuffer())
  report.bytes+=buf.length
  const row={path,status:r.status,decodedBytes:buf.length,sha256:sha(buf),cache:r.headers.get('cache-control'),type:r.headers.get('content-type')}
  report.requests.push(row)
  assert.equal(r.status,status,path)
  if(status===200){
    assert.ok(!privateData.test(buf.toString('utf8')),path+' possible private path')
    assert.ok(buf.length>0,path)
  }
  return buf
}
const json=async path=>JSON.parse(await request(path))
const graph=await json('/graph.json')
const local=url=>new URL(url,origin).pathname
const indexUrl=local(graph.mathematics.manifest)
const index=await json(indexUrl)
const prefix=indexUrl.slice(0,indexUrl.lastIndexOf('/')+1)
const work=Object.entries(index.files)
report.revision=index.revision
assert.equal(index.trails,local(graph.mathematics.trails))
const resources=new Map()
async function consume(){
  while(work.length){
    const [file,pin]=work.shift()
    const url=prefix+file
    try{
      const bytes=await request(url)
      assert.equal(bytes.length,pin.bytes,url)
      assert.equal(sha(bytes),pin.sha256,url)
      if(file.endsWith('.json')){
        const content=JSON.parse(bytes)
        if(file.startsWith('trail/')||['trails.json','illustrations.json'].includes(file))resources.set(url,content)
      }
    }catch(e){report.errors.push([url,e.message])}
  }
}
await Promise.all([consume(),consume(),consume()])
const pages=new Map()
function collect(e){
  for(const item of [e,...e.proofLocators,...e.sameWording,...(e.parent?[e.parent]:[])]){
    if(!item.url.startsWith('/'))continue
    const url=new URL(item.url,origin)
    if(url.pathname.endsWith('.pdf'))continue
    const id=decodeURIComponent(url.hash.slice(1))
    if(!pages.has(url.pathname))pages.set(url.pathname,new Set())
    if(id)pages.get(url.pathname).add(id)
  }
}
for(const q of resources.get(index.trails).questions){
 const trail=resources.get(q.path)
 assert.equal(trail.discovery.id,q.id)
 trail.endpoints.forEach(collect)
}
for(const item of resources.get(index.illustrations).instruments){
 for(const p of item.passages)if(p.endpoint)collect(p.endpoint)
}
report.sourcePages=pages.size
report.fragments=0
for(const [path,ids] of pages){
 try{
   const html=(await request(path)).toString('utf8')
   const anchors=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]))
   for(const id of ids){
     report.fragments++
     if(!anchors.has(id))report.errors.push([path,id,'absent HTML fragment'])
   }
 }catch(e){report.errors.push([path,e.message])}
}
for(const path of ['/research-audit/structural-review.json','/research-audit/cross-domain-discovery/CANDIDATES.jsonl','/scripts/research/comparisons.mjs','/content/research-editions/decisions.json'])
 await request(path,404)
report.resources=Object.keys(index.files).length
fs.writeFileSync(out,JSON.stringify(report,null,1)+'\n')
console.log({...report,requests:report.requests.length})
assert.deepEqual(report.errors,[])

