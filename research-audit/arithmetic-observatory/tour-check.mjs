import {fileURLToPath} from 'node:url'
import {createRequire} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true})
const report={pages:[],urls:[],errors:[]}
try{
 const page=await browser.newPage({viewport:{width:1440,height:950}})
 page.on('pageerror',e=>report.errors.push(e.message))
 page.on('requestfailed',r=>report.errors.push(r.url()))
 await page.goto(new URL('./tour.html',import.meta.url).href,{timeout:90000})
 await page.evaluate(async()=>{
  for(const im of document.images){
   im.scrollIntoView()
   await im.decode()
  }
  await document.fonts.ready
  window.scrollTo(0,0)
 })
 const links=await page.locator('a').evaluateAll(as=>as.map(a=>a.href))
 for(const href of links){
  const url=new URL(href)
  if(url.protocol==='file:'){
   if(url.hash)assert.equal(await page.locator(url.hash).count(),1)
   else assert(fs.existsSync(url))
  }else{
   assert.equal(url.origin,'http://127.0.0.1:3218')
   assert.equal((await fetch(url,{method:'HEAD'})).status,200)
   report.urls.push(url.pathname+url.search)
  }
 }
 assert.equal(report.urls.length,12)
 assert.equal(await page.locator('section').count(),10)
 for(const width of [1440,768,390,320]){
  await page.setViewportSize({width,height:950})
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  report.pages.push({width,images:await page.locator('img').count()})
  if(width===1440||width===390)await page.screenshot({path:fileURLToPath(new URL('./screens/tour-'+width+'.png',import.meta.url))})
 }
 assert.deepEqual(report.errors,[])
 report.passed=true
} finally {
 await browser.close()
 fs.writeFileSync(new URL('tour-check.json',import.meta.url),JSON.stringify(report,null,2)+'\n')
}
