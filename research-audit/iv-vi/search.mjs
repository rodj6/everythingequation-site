/** Replay Atlas queries in rotating order with a fresh browser and no long reader history. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/)
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
const ids=['integral-images','common-arithmetic-integers','common-integral-images']
const books=JSON.parse(fs.readFileSync('content/research-editions/catalog.json')).filter(p=>ids.includes(p.id))
assert.equal(books.length,3)
try{
 const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1440,height:900}})
 await page.route('**/*',r=>r.request().url().startsWith(origin+'/_vercel/')?r.fulfill({status:204,body:''}):r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 await page.goto(origin+'/atlas',{timeout:120000})
 await page.locator('.atlas-tool.is-search').first().click()
 const box=page.locator('.atlas-search input')
 await page.evaluate(()=>{
   document.querySelector('.atlas-search input').addEventListener('input',()=>{
     window.queryStart=performance.now()
     window.atlasTime=undefined
     requestAnimationFrame(()=>requestAnimationFrame(()=>{
       window.atlasTime={ms:Math.round(performance.now()-window.queryStart),results:[...document.querySelectorAll('.atlas-search [role=option] strong')].map(e=>e.innerText)}
     }))
   },true)
 })
 const results=[]
 for(let round=0;round<3;round++){
  for(const p of books){
   if(await box.inputValue()){
    await box.fill('')
    await page.waitForFunction(()=>window.atlasTime?.results.length===0)
   }
   await page.locator('.atlas-search [role=option]').first().waitFor({state:'hidden'})
   const start=performance.now()
   await box.fill(p.doi||p.headline)
   await page.locator('.atlas-search [role=option]').filter({hasText:p.headline}).first().waitFor({timeout:60000})
   const fillToMatchMs=Math.round(performance.now()-start)
   await page.waitForFunction(()=>window.atlasTime)
   const measured=await page.evaluate(()=>window.atlasTime)
   assert.ok(measured.results.includes(p.headline),p.id)
   results.push({round,id:p.id,fillToMatchMs,twoFramesMs:measured.ms})
  }
  books.push(books.shift())
 }
 // With a populated search input, Chromium may consume the first Escape
 // to clear the value before the native dialog sees the next one.
 await page.keyboard.press('Escape')
 await page.waitForFunction(()=>{
   const box=document.querySelector('.atlas-search input')
   return !box.closest('dialog').open||!box.value
 })
 if(await box.isVisible()){
  assert.equal(await box.inputValue(),'')
  await page.keyboard.press('Escape')
 }
 await box.waitFor({state:'hidden'})
 assert.equal(await box.isVisible(),false)
 fs.writeFileSync('research-audit/iv-vi/views/search.json',JSON.stringify(results,null,2)+'\n')
 console.log(results)
}finally{await browser.close()}

