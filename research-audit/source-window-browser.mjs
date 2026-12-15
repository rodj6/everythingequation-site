/** Local proof of rendering, named fragments and searchable-text parity for the two PDF readers.
 * Run node research-audit/source-window-browser.mjs in the site root. No web server or outside access.
 */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {chapterHtml} from '../scripts/research/source-text.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const folder='tmp/source-regions'
fs.mkdirSync(folder,{recursive:true})
const staged=new Map()
for(const id of ['faraday','observable-completion']){
 const dir='content/research-editions/'+id
 for(const {slug} of JSON.parse(fs.readFileSync(dir+'/chapters.json'))){
  const raw=fs.readFileSync(dir+'/'+slug+'.html','utf8').replaceAll('\r\n','\n')
  if(!raw.includes('class="rh-source-window"'))continue
  const groups=[]
  let stripped=raw
  for(const hit of raw.matchAll(/<div class="rh-formula-original" tabindex="0"><svg class="rh-source-window" [^>]*>.*?<\/svg><\/div><details class="rh-position-text"><summary>[^<]*<\/summary>/gs)){
   const end=hit.index+hit[0].length
   const after=raw.slice(end)
   let depth=1
   for(const tag of after.matchAll(/<\/?details\b[^>]*>/g)){
    depth+=tag[0].startsWith('</')?-1:1
    if(depth===0){
     const panel=raw.slice(hit.index,end+tag.index+tag[0].length)
     stripped=stripped.replace(panel,()=>after.slice(0,tag.index))
     groups.push(panel)
     break
    }
   }
   assert.equal(depth,0,'Unclosed disclosure '+slug)
  }
  const key=id+'/'+slug
  assert.equal(groups.length,raw.split('class="rh-source-window"').length-1)
  assert.equal(JSON.stringify(chapterHtml(stripped))===JSON.stringify(chapterHtml(raw)),true,'Changed text or anchor '+key)
  staged.set(key,groups.join('\n'))
 }
}
const keys=[...staged.keys()]
assert.equal(keys.length,12)
const styles=fs.readFileSync('src/app/research/[id]/[[...chapter]]/reading.css','utf8')+'\n'+fs.readFileSync('src/app/articles/riemann-hypothesis/reader.css','utf8')
const report=[]
try{
 const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:1366,height:900}})
 await page.route('**/*',async route=>{
   const u=new URL(route.request().url())
   if(u.hostname!=='localhost'||u.pathname.includes('..'))return route.abort()
   if(u.pathname.startsWith('/publications/'))return route.fulfill({path:'public'+u.pathname})
   if(!keys.includes(u.pathname.slice(1)))return route.abort()
   const body=staged.get(u.pathname.slice(1))
   return route.fulfill({contentType:'text/html',body:'<!doctype html><html><head><meta charset="utf-8"><style>'+styles+'</style></head><body><main class="ed-reader"><div class="rh-reading-body">'+body+'</div></main></body></html>'})
 })
 for(const key of keys){
   const url='http://localhost/'+key
   await page.goto(url,{waitUntil:'load'})
   const count=await page.locator('.rh-source-window').count()
   assert.equal(count,staged.get(key).split('class="rh-source-window"').length-1)
   for (const width of [1366,375]){
    await page.setViewportSize({width,height:900})
    const result=await page.evaluate(()=>{
      return [...document.querySelectorAll('.rh-source-window')].map(svg=>{
       const d=svg.parentElement.nextElementSibling
       const vb=svg.viewBox.baseVal
       const port=svg.parentElement
       const box=svg.getBoundingClientRect()
       const width=svg.firstElementChild.getBBox().width
       port.scrollTo({left:(port.scrollWidth-port.clientWidth)/2,behavior:'instant'})
       return {first:d.querySelector('[id]').id,ink:width>0,visible:box.width>0&&box.height>0&&!d.open&&d.tagName==='DETAILS',scrollable:port.scrollWidth<=port.clientWidth+1||port.scrollLeft>0,overflow:document.documentElement.scrollWidth-innerWidth,accurateScale:Math.abs(box.width-vb.width*1.65)<.1&&Math.abs(box.height-vb.height*1.65)<.1}
      })
    })
    for(const r of result)if(!r.visible||!r.ink||!r.scrollable||r.overflow>1||!r.accurateScale)throw Error(JSON.stringify([key,width,r]))
    report.push({key,width,result})
    if(width===1366)for(let i=0;i<count;i++){
      const loc=page.locator('.rh-source-window').nth(i)
      await loc.screenshot({path:folder+'/'+result[i].first+'.png'})
    }
   }
   const first=report.at(-1).result[0].first
   await page.goto(url+'#'+first,{waitUntil:'load'})
   const shown=await page.locator('#'+first).evaluate(el=>el.closest('details.rh-position-text').open)
   if(!shown)throw Error('Cannot target '+first)
   console.log(key,count,'all displayed, anchor opens text')
 }
 assert.equal(report.reduce((a,r)=>a+r.result.length,0),64)
 fs.writeFileSync('research-audit/source-window-browser.json',JSON.stringify(report,null,2)+'\n')
}finally{await browser.close()}
