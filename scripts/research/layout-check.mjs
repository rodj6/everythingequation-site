/** Playwright layout checks on localhost with pre-existing Playwright installation. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local builds only')
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const dir='tmp/research-browser'
fs.mkdirSync(dir,{recursive:true})
const errors=[],checks=[],search=[]
const publications=JSON.parse(fs.readFileSync('content/research-editions/catalog.json'))
try{
 const page=await browser.newPage()
 await page.route(base+'/_vercel/insights/script.js',r=>r.fulfill({status:204,contentType:'application/javascript'}))
 await page.setViewportSize({width:1536,height:910})
 await page.goto(base+'/atlas')
 await page.locator('.atlas-tool.is-search').first().click()
 const box=page.locator('.atlas-search input')
 for(const p of publications){
   await box.fill(p.doi||p.headline)
   try{
    // The previous DOI can still be visible while React renders the next result.
    await page.locator('.atlas-search [role=option]').filter({hasText:p.headline}).first().waitFor({timeout:15000})
    const matches=await page.locator('.atlas-search [role=option]').allInnerTexts()
    search.push({id:p.id,matches})
    if(!matches.some(m=>m.includes(p.headline)))errors.push([p.id,'Unexpected Atlas result',matches])
   }catch(error){
     errors.push([p.id,'Atlas search did not show the expected paper',String(error),
       await box.inputValue(),await page.locator('.atlas-search [role=option]').allInnerTexts()])
   }
 }
 await page.screenshot({path:dir+'/atlas-search.png'})
 await page.keyboard.press('Escape')
 await page.goto(base+'/discovery')
 await page.evaluate(()=>document.fonts.ready)
 for(const width of [320,390,768,1100,1280,1408,1440,1536,1920]){
   await page.setViewportSize({width,height:910})
   const result=await page.evaluate(()=>{
     const brand=document.querySelector('.site-brand span').getBoundingClientRect()
     const nav=document.querySelector('.site-nav').getBoundingClientRect()
     return {overlap:nav.width>0&&brand.right>nav.left,overflow:document.documentElement.scrollWidth>innerWidth+1}
   })
   checks.push({width,...result})
   if(result.overlap||result.overflow)errors.push([width,result])
 }
 for(const width of [1440,375]){
  await page.setViewportSize({width,height:850})
  for(const [slug,selector,caseId] of [
   ['paths-records/section-1','.ed-text img','diagram'],
   ['unsharpness/section-5','.ed-text img','plot'],
   ['bistochastic-dilations/section-1','table','table'],
   ['spherical-brst/section-3','.edition-formula','display'],
   ['observable-completion/section-5','.rh-formula','vector'],
   ['faraday/section-4','table','pdf-table'],
   ['reflective-mathematics/section-1-1','.ed-text img','reflective-diagram'],
   ['reflective-mathematics/section-12-8','table','reflective-table'],
   ['reflective-mathematics/section-6-7','.edition-formula','reflective-display'],
   ['arithmetic-spectral-bridge/section-1','.ed-text img','bridge-diagram'],
   ['heat-ratio-law/section-10','table','ratio-table']]){
   await page.goto(base+'/research/'+slug)
   await page.evaluate(()=>document.fonts.ready)
   const el=page.locator(selector).first()
   if(!await el.count()){errors.push([slug,selector,'not found']);continue}
   await el.evaluate(e=>{const d=e.closest('details');if(d)d.open=true;e.scrollIntoView({block:'center',behavior:'instant'})})
   if(selector.includes('img'))await el.evaluate(e=>e.decode())
   const result=await el.evaluate(e=>{
    let parent=e
    while(parent&&!(parent.scrollWidth>parent.clientWidth+1&&getComputedStyle(parent).overflowX==='auto'))parent=parent.parentElement
    const box=e.getBoundingClientRect()
    return {overflow:document.documentElement.scrollWidth-innerWidth,elementWidth:box.width,height:box.height,localScroll:!!parent}
   })
   checks.push({slug,width,...result})
   if(result.overflow>1||result.height<5||result.elementWidth>width&&!result.localScroll)errors.push([slug,width,result])
   await page.screenshot({path:dir+'/'+caseId+'-'+width+'.png'})
  }
 }
}finally{
 await browser.close()
 fs.writeFileSync('research-audit/layout.json',JSON.stringify({search,checks,errors},null,2)+'\n')
 console.log(search.length,'Atlas queries',checks.length,'layout checks',errors.length,'errors',errors.slice(0,6))
 if(errors.length)process.exitCode=1
}
