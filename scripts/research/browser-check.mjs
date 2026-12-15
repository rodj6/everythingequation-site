/** Standalone Playwright smoke and overflow check. Requires a local production server.
 * Set PLAYWRIGHT_ROOT to an installed Playwright directory outside this repository.
 */
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Use a local production server')
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const dir='tmp/research-browser'
fs.mkdirSync(dir,{recursive:true})
const errors=[],checks=[]
const catalogue=JSON.parse(fs.readFileSync('content/research-editions/catalog.json'))
const arithmetic=JSON.parse(fs.readFileSync('src/app/arithmetic/abstracts.json'))
const sample={
 'observable-completion':'section-8-7', faraday:'section-6',
 'sequence-fields':'appendix-h', 'measured-subspaces':'section-1', 'fixed-prime':'section-6',
}
try{
 for(const width of [1280,390]){
  const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1})
  // This third-party script is served by the host only on deployment.
  await page.route(base+'/_vercel/insights/script.js',route=>route.fulfill({status:204,contentType:'application/javascript'}))
  page.on('response',res=>{if(res.status()>=400)errors.push([res.url(),res.status()])})
  page.on('pageerror',e=>errors.push([page.url(),String(e).slice(0,250)]))
  page.on('console',m=>{if(m.type()==='error')errors.push([page.url(),m.text().slice(0,250)])})
  const visit=async(path,shot=false)=>{
   const res=await page.goto(base+path,{waitUntil:'load',timeout:90000})
   await page.evaluate(()=>document.fonts.ready)
   const result=await page.evaluate(()=>({
    heading:document.querySelector('h1')?.innerText,
    overflow:document.documentElement.scrollWidth-innerWidth,
    broken:[...document.images].filter(i=>i.complete&&!i.naturalWidth).length,
    errors:document.querySelectorAll('.katex-error').length,
    missingAlt:document.querySelectorAll('img:not([alt])').length,
    missingLang:!document.documentElement.lang,
   }))
   if(res.status()!==200||!result.heading||result.overflow>1||result.broken||result.errors||result.missingAlt||result.missingLang)errors.push([path,width,result])
   checks.push({path,width,...result})
   if(shot)await page.screenshot({path:dir+'/'+width+path.replaceAll('/','-')+'.png'})
  }
  await visit('/discovery',true)
  await page.locator('#index input[type=search]').fill('envariance')
  await page.locator('.dc-item>a').first().click()
  await page.waitForSelector('.dc-row')
  await page.locator('#index select').last().selectOption('theorem')
  await page.locator('.dc-row button').first().click()
  await page.waitForFunction(()=>document.querySelector('.dc-passage p:nth-child(2)')?.textContent.length>80)
  await page.screenshot({path:dir+'/'+width+'-open.png'})
  if(await page.locator('.dc-choice').count()||await page.locator('.dc-passage h3').count()){
   await page.waitForSelector('.dc-edge')
   await page.locator('.dc-edge summary').first().click()
   await page.locator('.dc-choice').selectOption('recorded')
   await page.locator('.dc-choice').selectOption('all')
   await page.locator('.dc-edge').first().scrollIntoViewIfNeeded()
   await page.screenshot({path:dir+'/'+width+'-graph.png'})
  }
  await visit('/arithmetic',true)
  for(const p of catalogue){
   const chapters=JSON.parse(fs.readFileSync('content/research-editions/'+p.id+'/chapters.json'))
   const isArithmetic=Object.hasOwn(arithmetic,p.id)
   if(isArithmetic)await visit('/papers/'+p.id,true)
   await visit('/research/'+p.id,p.id==='quintic'||isArithmetic)
   const chosen=chapters.find(c=>c.slug===(sample[p.id]||'section-3'))
   if(!chosen)throw Error('Missing sample chapter for '+p.id)
   await visit('/research/'+p.id+'/'+chosen.slug,true)
   await page.locator('header details summary').first().click()
   if(await page.locator('.ed-contents a').count()!==chapters.length)errors.push([p.id,'contents'])
  }
  for(const url of ['/','/articles','/papers','/research-map','/source-readout','/source-readout/gravity-and-holography','/quantum-measurement','/monograph','/consciousness','/problems','/riemann-hypothesis','/research/spherical-brst/appendix-a','/research/unsharpness/section-5','/research/paths-records/section-1'])await visit(url)
  await page.close()
 }
}finally{
 await browser.close()
 fs.writeFileSync('research-audit/browser.json',JSON.stringify({excluded:['Vercel-hosted analytics'],checks,errors},null,2)+'\n')
 console.log(checks.length,'views',errors.length,'issues',errors.slice(0,5))
 if(errors.length)process.exitCode=1
}
