/** Local-only printed ink test. Render article symbols with their actual
 * SVGs at two pixels per point. Compare with physical page crops separately.
 * Run from the site root. Temporary page server bound to loopback only. */
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const remaining=process.argv.includes('--remaining')
const root='tmp/shadow-browser/'+(remaining?'ink-archive':'ink')
const input=new URL('position-readings.json',import.meta.url)
const stage=process.argv.includes('--stage')
const errors=[],all=[],files=new Map(),cache=new Set()
let html=''
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1')
 if(u.pathname==='/check'){
   res.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'})
   return res.end(html)
 }
 if(u.pathname==='/favicon.ico'){res.writeHead(204);return res.end()}
 if(!/^\/publications\/research-editions\/[a-z0-9-]+\/notation\/p-\d{4}\.svg$/.test(u.pathname)||!fs.existsSync('public'+u.pathname)){
   errors.push(u.href)
   res.writeHead(404);return res.end()
 }
 cache.add(u.pathname)
 res.writeHead(200,{'Content-Type':'image/svg+xml','Cache-Control':'max-age=600'})
 fs.createReadStream('public'+u.pathname).pipe(res)
})
await new Promise(ok=>server.listen(0,'127.0.0.1',ok))
const local='http://127.0.0.1:'+server.address().port
const scale=2
fs.mkdirSync(root,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
try{
 const page=await browser.newPage({deviceScaleFactor:scale,viewport:{width:620,height:960}})
 page.on('pageerror',e=>errors.push(e.message))
 page.setDefaultTimeout(120000)
 const chosen=JSON.parse(fs.readFileSync(input))
 const ledger=new URL('position-integrity.json',import.meta.url)
 const inventory=fs.existsSync(ledger)?JSON.parse(fs.readFileSync(ledger)).inventory
    : JSON.parse(fs.readFileSync(path.join((process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226')),'vector-captions.json')))
 const byId=new Map(inventory.map(r=>[r.id,r]))
 const other={}
 if(remaining){
   for(const item of inventory){
     const {work,chapter,page,anchor,rect:region}=item
     const seen=chosen[work]?.readings||{}
     if(seen[anchor]||Object.values(seen).some(r=>r.peer===anchor))continue
     other[work]??={readings:{}}
     other[work].readings[anchor]={chapter,page,region}
   }
 }
 for(const [work,data] of Object.entries(remaining?other:chosen)){
  for(const [key,x] of Object.entries(data.readings)){
    const f=path.join(stage?'tmp/position-preview':'','content/research-editions',work,x.chapter+'.html')
    if(!files.has(f))files.set(f,fs.readFileSync(f,'utf8'))
    const body=files.get(f)
    function vector(k,clip,primary){
      const match=body.indexOf('id="'+k+'"')
      assert(match>=0,k)
      const raw=body.slice(match,body.indexOf('</svg>',match)+6)
      let svg=raw.slice(raw.indexOf('<svg '))
      assert(svg.startsWith('<svg')&&svg.includes('#'+primary+'"'),k+' '+primary)
      const [w,h]=svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number)
      let region=clip
      if(!region){
        const [x0,y0]=x.region
        const shift=svg.match(/<use [^>]*? x="(-?[\d.]+)" y="(-?[\d.]+)"/)
        const left=x0-(+shift?.[1]||0),top=y0-(+shift?.[2]||0)
        region=[left,top,left+w,top+h]
      }
      // Keep the viewport and relative offsets. Remove only the article's
      // relative font sizing because the test uses physical points.
      svg=svg.replace(/ style="[^"]*"/,'')
      if(!clip&&!svg.includes('data-assembled')){
        const rect=byId.get(work+':equation:'+primary).rect
        if(Math.abs(rect[2]-rect[0]-w)>.002||Math.abs(rect[3]-rect[1]-h)>.002)region=rect
      }
      all.push({work,primary,k,page:x.page,w,h,region,svg,clipped:!!clip,joined:!!x.join&&k===x.join})
    }
    vector(x.join||key,x.clip,key)
    for(const [inline,clip]of [...x.inlineCorrections||[],...x.following?[x.following]:[]])vector(inline,clip,inline)
  }
 }
 let sheet=[],y=0,count=0
 async function render(){
   if(!sheet.length)return
   const file='sheet-'+ ++count+'.png'
   html='<!doctype html><style>body{margin:0;background:#fff}svg{display:block;position:absolute;left:0;overflow:hidden}</style>'
   for(const r of sheet){
     html+=r.svg.replace('<svg ','<svg style="top:'+r.y+'px" ')
     r.file=file
   }
   await page.setViewportSize({width:620,height:y+1})
   console.log('sheet',count,sheet.length,sheet[0].work,sheet[0].page)
   await page.goto(local+'/check?sheet='+count,{timeout:120000})
   await page.waitForFunction(n=>{
     const a=[...document.querySelectorAll('svg')]
     return a.length===n&&a.every(e=>e.getBBox().width>0)
   },sheet.length,{timeout:27000})
   await page.screenshot({path:root+'/'+file,animations:'disabled'})
   for(const r of sheet)delete r.svg
   sheet=[];y=0
 }
 for(const r of all){
   if(y+Math.ceil(r.h)>770||sheet.length===22)await render()
   r.y=y
   sheet.push(r)
   y+=Math.ceil(r.h)+3
 }
 await render()
 assert.deepEqual(errors,[])
 fs.writeFileSync(root+'/regions.json',JSON.stringify({scale,stage,remaining,all}))
 console.log({n:all.length,files:files.size,sheets:count,svg:cache.size})
}finally{server.close();await browser.close()}
