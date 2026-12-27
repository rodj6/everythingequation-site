// Test the generated bundle, served response headers, actual drawing activity
// and browser lifecycle on a local production site.
import { strict as assert } from 'node:assert'
import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { browserHeaders } from '../../scripts/security-policy.mjs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218/arithmetic/observatory'
const records={headers:[],bundles:[],navigation:[],errors:[]}
const dir='.next/static/chunks'
const bundles=fs.readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('.js') && fs.readFileSync(path.join(dir,f),'utf8').includes('The hidden <em>mark'))
assert.equal(bundles.length,1)
const engine=fs.readFileSync(path.join(dir,bundles[0]))
records.engine={file:bundles[0],bytes:engine.length,gzip:zlib.gzipSync(engine).length}
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true})
try{
 const page=await browser.newPage({viewport:{width:1440,height:1050}})
 page.on('pageerror',e=>records.errors.push(e.message))
 await page.addInitScript(()=>{
  window.framesPainted=0
  const original=CanvasRenderingContext2D.prototype.setTransform
  CanvasRenderingContext2D.prototype.setTransform=function(...a){
   if(this.canvas.id==='scene'){window.framesPainted++;window.lastPaint=performance.now()}
   return original.apply(this,a)
  }
 })
 const manifest=await (await fetch(base+'/manifest.json')).json()
 assert.equal(manifest.exhibits.length,21)
 for(const slug of ['',...manifest.instruments.map(i=>i.slug)]){
  const url=base+(slug?'/'+slug:'')
  const res=await fetch(url)
  assert.equal(res.status,200)
  const html=await res.text()
  for(const {key,value} of browserHeaders())if(key.toLowerCase()!=='content-security-policy'){
   assert.equal(res.headers.get(key),value,slug+' '+key)
  }
  const csp=res.headers.get('content-security-policy')||''
  assert(csp.includes("script-src 'self'")&&!csp.includes("'unsafe-eval'")&&!csp.match(/script-src [^;]*'unsafe-inline'/))
  records.headers.push({slug,htmlBytes:Buffer.byteLength(html),cspBytes:csp.length,cache:res.headers.get('cache-control')})
 }
 for(const slug of ['', 'divisors','flags','residues','divisors']){
  const url=base+(slug?'/'+slug:'')
  await page.goto(url,{waitUntil:'load',timeout:120000})
  if(slug)await page.waitForFunction(()=>window.framesPainted>0)
  await page.evaluate(()=>document.fonts.ready)
  const result=await page.evaluate(file=>{
   const urls=performance.getEntriesByType('resource').map(entry=>entry.name)
   return {loaded:urls.some(url=>url.endsWith(file)),movie:urls.some(url=>url.includes('.mp4')),
     researchData:urls.filter(url=>url.includes('/research-data/')).length}
  },bundles[0])
  assert.equal(result.loaded,!!slug)
  assert.equal(result.movie,false)
  assert.equal(result.researchData,0)
  records.bundles.push({slug,...result})
  if(!slug)continue
  // A 340 ms exponential fade lights the new canvas. Check that it finishes
  // within a bounded interval and that a resting scene stays completely idle.
  const settle=()=>page.waitForFunction(()=>performance.now()-window.lastPaint>220,null,{timeout:6000})
  await settle()
  const paints=()=>page.evaluate(()=>window.framesPainted)
  const initial=await paints()
  await page.waitForTimeout(400)
  assert.equal(initial,await paints())
  const on=await page.evaluate(async()=>{
   const c=document.querySelector('#scene')
   const t=performance.now(),first=framesPainted
   for(let n=0;n<24;n++){
    c.dispatchEvent(new KeyboardEvent('keydown',{key:n%2?'+':'-'}))
    await new Promise(r=>requestAnimationFrame(r))
   }
   return {paints:framesPainted-first,elapsedMs:Math.round(performance.now()-t)}
  })
  assert.equal(on.paints,24)
  await page.locator('#reset').click()
  await page.locator('#play').click()
  await page.waitForTimeout(1300)
  const active=await paints()
  assert(active>initial+24)
  await page.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))
  await page.waitForFunction(()=>document.getElementById('scene').getBoundingClientRect().bottom<0)
  await page.waitForTimeout(200)
  const out=await paints()
  await page.waitForTimeout(1300)
  assert.equal(out,await paints())
  await page.locator('#scene').scrollIntoViewIfNeeded()
  await page.waitForFunction(prev=>window.framesPainted>prev,out)
  const session=await page.context().newCDPSession(page)
  await session.send('Page.setWebLifecycleState',{state:'frozen'})
  await page.waitForTimeout(300)
  await session.send('Page.setWebLifecycleState',{state:'active'})
  await page.waitForFunction(()=>!document.hidden)
  await page.locator('#restart').click()
  await settle()
  const paused=await paints()
  await page.waitForTimeout(400)
  assert.equal(paused,await paints())
  records.navigation.push({slug,initial,whileInteracting:on,active,offscreen:out,paused})
  console.log(slug,records.navigation.at(-1))
 }
 await page.emulateMedia({reducedMotion:'reduce'})
 await page.goto(base+'/divisors',{waitUntil:'load'})
 await page.waitForFunction(()=>window.framesPainted>0)
 await page.evaluate(()=>document.fonts.ready)
 await page.waitForTimeout(180)
 const reduced=await page.evaluate(()=>window.framesPainted)
 await page.waitForTimeout(800)
 assert.equal(reduced,await page.evaluate(()=>window.framesPainted))
 records.reducedMotion={slug:'divisors',initial:reduced,idle:800}
 assert.deepEqual(records.errors,[])
 records.passed=true
}finally{
 fs.writeFileSync(new URL('runtime.json',import.meta.url),JSON.stringify(records,null,2)+'\n')
 await browser.close()
}
