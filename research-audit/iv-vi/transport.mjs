/** Local production responses, tracing, asset integrity and locator checks. */
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {browserHeaders,contentSecurityPolicy} from '../../scripts/security-policy.mjs'
const compare=process.env.COMPARE_ORIGIN
if(compare&&!/^http:\/\/127\.0\.0\.1:\d+$/.test(compare))throw Error('Compare only with a separate local build')
const out=fileURLToPath(new URL(compare?'transport-repeat.json':'transport.json',import.meta.url))
const sha=(b,fmt='hex')=>createHash('sha256').update(b).digest(fmt)
const ids=['integral-images','common-arithmetic-integers','common-integral-images']
const reader='content/research-editions/'
const prefix='.next/server/app/research/'
const trace=prefix+ids[1]+'/[chapter]/route.js.nft.json'
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const base='http://127.0.0.1:3218'
if(compare===base)throw Error('Use a different production build port')
const errors=[],units=[],links=[],anchors=new Map()
const check=(x,...args)=>{if(!x)errors.push(args)}
const traced=new Set(read(trace).files.map(f=>path.resolve(path.dirname(trace),f)))
let bytes=0,fragments=0,searchAssets=0,fragmentBytes=0
for(const file of traced){
 if(!fs.existsSync(file)){errors.push(['missing traced file',path.relative('.',file)]);continue}
 const size=fs.statSync(file).size
 bytes+=size
 if(file.endsWith('.html.gz')){fragments++;fragmentBytes+=size}
 if(file.endsWith('.txt.gz'))searchAssets++
}
check(fragments===279&&searchAssets===0,'tracing',fragments,searchAssets)
const report={trace:{files:traced.size,bytes,fragments,fragmentBytes,searchAssets},units,errors}
const sitemap=fs.readFileSync('.next/server/app/sitemap.xml.body','utf8')
for(const id of ids){
 const dir=reader+id+'/'
 if(id===ids[1])check(traced.has(path.resolve(dir+'chapters.json')),'missing manifest')
 for(const c of read(dir+'chapters.json')){
  const route='/research/'+id+'/'+c.slug
  const gz=id===ids[1]
  const file=dir+c.slug+(gz?'.html.gz':'.html')
  if(gz)check(traced.has(path.resolve(file)),route,'untraced')
  const data=fs.readFileSync(file)
  const src=(gz?zlib.gunzipSync(data):data).toString('utf8').replaceAll('\r\n','\n')
  const start=performance.now()
  const r=await fetch(base+route,{redirect:'error'})
  const ttfb=Math.round(performance.now()-start)
  const html=(await r.text()).replaceAll('\r\n','\n')
  const elapsed=Math.round(performance.now()-start)
  check(r.status===200&&html.includes(src)&&html.trimEnd().endsWith('</html>'),route,'body',r.status)
  check(sitemap.includes(route+'</loc>'),route,'sitemap')
  check(html.includes('/'+id+'.pdf#page='+c.firstPage+'"'),route,'PDF destination')
  check(!/class="katex-error"|<merror|\uFFFD/.test(html),route,'markup')
  const policy=r.headers.get('content-security-policy')??''
  check(policy.includes("script-src-attr 'none'")&&!/script-src[^;]*unsafe/.test(policy),route,'policy')
  for(const {key,value} of browserHeaders()){
   if(key.toLowerCase()!=='content-security-policy')check(r.headers.get(key)===value,route,key,r.headers.get(key))
  }
  if(gz){
   const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
   check(scripts.length===1&&scripts[0][1].includes('application/ld+json')&&policy.includes('sha256-'+sha(scripts[0][2],'base64')),route,'hash')
   check(scripts.length===1&&policy===contentSecurityPolicy(["'sha256-"+sha(scripts[0][2],'base64')+"'"]),route,'exact streamed chapter policy')
   check(r.headers.get('cache-control')==='public, max-age=0, s-maxage=86400, stale-while-revalidate=3600',route,'lifetime')
   if(compare){
    const other=await fetch(compare+route,{redirect:'error'})
    const body=(await other.text()).replaceAll('\r\n','\n')
    check(other.status===200&&body===html,route,'different response from second build')
    for(const key of ['cache-control','content-type',...browserHeaders().map(h=>h.key)])
     check(other.headers.get(key)===r.headers.get(key),route,'header difference',key)
   }
  }
  const list=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  anchors.set(route,new Set(list))
  check(anchors.get(route).size===list.length,route,'duplicate ids')
  for(const m of src.matchAll(/href="([^"]+)"/g)){
   const url=new URL(m[1].replaceAll('&amp;','&'),base+route)
   if(url.origin===base)links.push([route,url.pathname,url.hash.slice(1)])
  }
  units.push({route,sha256:sha(src),bytes:Buffer.byteLength(html),ttfbMs:ttfb,bodyMs:elapsed,cache:r.headers.get('cache-control'),transfer:r.headers.get('transfer-encoding'),...(compare&&gz?{comparedResponseSHA256:sha(html)}:{})})
 }
 console.log(id,units.length,errors.length,errors.slice(0,2))
}
for(const [route,target,anchor] of links)check(anchors.has(target)?(!anchor||anchors.get(target).has(anchor)):fs.existsSync('public'+target)||fs.existsSync('.next/server/app'+target+'.html'),route,target,anchor)
const missing=await fetch(base+'/research/'+ids[1]+'/appendix-a237')
check(missing.status===404,'missing chapter response',missing.status)
if(compare){
 const other=await fetch(compare+'/research/'+ids[1]+'/appendix-a237')
 check(other.status===404&&await other.text()===await missing.text(),'different 404 response')
 report.comparedMonographRoutes=units.filter(u=>u.comparedResponseSHA256).length
 check(report.comparedMonographRoutes===279,'replayed monograph routes')
}
report.fragmentLinks=links.length
report.missingStatus=missing.status
fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n')
console.log(report.trace,links.length,errors.length,errors.slice(0,4))
if(errors.length)process.exitCode=1
