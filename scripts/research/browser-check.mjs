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
 'integral-images':'section-4', 'common-integral-images':'section-11',
 'common-arithmetic-integers':'section-3',
 'reflective-mathematics':'section-6-7', 'arithmetic-spectral-bridge':'section-7', 'heat-ratio-law':'section-3',
}
const extraSamples={
 'common-arithmetic-integers':['section-1','section-12','section-18','section-26','section-28','section-39','section-40','appendix-a83','appendix-a84','appendix-a98','appendix-a109','appendix-a130','appendix-a175','appendix-a178','appendix-a180','appendix-a187','appendix-a194','appendix-a199','appendix-a205','appendix-a212','appendix-a215','appendix-a221','appendix-a230','appendix-a235','appendix-a236'],
 // Figures, wide tables, the longest chapters, references and the indexes.
 'reflective-mathematics':['title-page','at-a-glance','chapter-1','section-1-1','section-9-10','section-12-8','section-22-1','section-29-39','section-31-14','section-46-12','section-a-4','section-e-9','section-e-10','references','notation-index','principal-results','subject-index'],
 'arithmetic-spectral-bridge':['section-1','section-11','appendix-c','references'],
 'heat-ratio-law':['section-1','section-10','section-11','references'],
}
try{
 // The two widths are independent, so they run side by side.
 await Promise.all([1280,390].map(async width=>{
  let page,visits=0
  const open=async()=>{
  const current=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1})
  // The largest appendices contain several thousand MathML trees.
  current.setDefaultTimeout(150000)
  // This third-party script is served by the host only on deployment.
  await current.route(base+'/_vercel/insights/script.js',route=>route.fulfill({status:204,contentType:'application/javascript'}))
  current.on('response',res=>{if(res.status()>=400)errors.push([res.url(),res.status()])})
  current.on('pageerror',e=>errors.push([current.url(),String(e).slice(0,250)]))
  current.on('console',m=>{if(m.type()==='error')errors.push([current.url(),m.text().slice(0,250)])})
  return current
  }
  page=await open()
  const visit=async(path,shot=false)=>{
   if(++visits>6){await page.close();page=await open();visits=1}
   const res=await page.goto(base+path,{waitUntil:'load',timeout:180000})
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
   if(checks.length%10===0)console.log(checks.length,'views',width,path,errors.length,'issues')
   if(shot)await page.screenshot({caret:'initial',path:dir+'/'+width+path.replaceAll('/','-')+'.png'})
  }
  await visit('/discovery',true)
  await page.locator('#index input[type=search]').fill('envariance')
  await page.locator('.dc-item>a').first().click()
  await page.waitForSelector('.dc-row')
  await page.locator('#index select').last().selectOption('theorem')
  await page.locator('.dc-row button').first().click()
  await page.waitForFunction(()=>document.querySelector('.dc-passage p:nth-child(2)')?.textContent.length>80)
  await page.screenshot({caret:'initial',path:dir+'/'+width+'-open.png'})
  if(await page.locator('.dc-choice').count()||await page.locator('.dc-passage h3').count()){
   await page.waitForSelector('.dc-edge')
   await page.locator('.dc-edge summary').first().click()
   await page.locator('.dc-choice').selectOption('recorded')
   await page.locator('.dc-choice').selectOption('all')
   await page.locator('.dc-edge').first().scrollIntoViewIfNeeded()
   await page.screenshot({caret:'initial',path:dir+'/'+width+'-graph.png'})
  }
  await visit('/arithmetic',true)
  await visit('/reflective',true)
  for(const p of catalogue){
   const chapters=JSON.parse(fs.readFileSync('content/research-editions/'+p.id+'/chapters.json'))
   const isArithmetic=Object.hasOwn(arithmetic,p.id)
   if(isArithmetic||p.series==='reflective')await visit('/papers/'+p.id,true)
   await visit('/research/'+p.id,p.id==='quintic'||isArithmetic||p.series==='reflective')
   const chosen=chapters.find(c=>c.slug===(sample[p.id]||'section-3'))
   if(!chosen)throw Error('Missing sample chapter for '+p.id)
   await visit('/research/'+p.id+'/'+chosen.slug,true)
   await page.locator('.ed-reader header details summary').first().click()
   // The long monograph lists chapter openings and the open chapter only.
   const listed=await page.locator('.ed-contents a').evaluateAll(links=>links.map(a=>a.pathname))
   const complete=p.id==='reflective-mathematics'
    ?listed.includes('/research/'+p.id+'/'+chosen.slug)&&chapters.filter(c=>/^chapter-\d+$/.test(c.slug)).every(c=>listed.includes('/research/'+p.id+'/'+c.slug))
    :listed.length===chapters.length
   if(!complete)errors.push([p.id,'contents'])
   for(const extraSlug of extraSamples[p.id]||[]){
    await visit('/research/'+p.id+'/'+extraSlug,true)
   }
  }
  for(const url of ['/','/articles','/papers','/research-map','/source-readout','/source-readout/gravity-and-holography','/quantum-measurement','/monograph','/consciousness','/problems','/riemann-hypothesis','/research/spherical-brst/appendix-a','/research/unsharpness/section-5','/research/paths-records/section-1'])await visit(url)
  await page.close()
 }))
}finally{
 await browser.close()
 fs.writeFileSync('research-audit/browser.json',JSON.stringify({excluded:['Vercel-hosted analytics'],checks,errors},null,2)+'\n')
 console.log(checks.length,'views',errors.length,'issues',errors.slice(0,5))
 if(errors.length)process.exitCode=1
}
