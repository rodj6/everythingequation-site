import {createRequire} from 'node:module'
import fs from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218'
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const report=[]
try{
 const model=process.argv.includes('--model')
 for (const reducedMotion of ['no-preference','reduce'])for(const intercept of model?[true]:[false,true]){
  const page=await browser.newPage({reducedMotion})
  if(intercept)await page.route('**/*',async r=>{
   const req=r.request()
   if(!req.url().startsWith(base+'/'))return r.abort()
   if(!model||!['document','stylesheet'].includes(req.resourceType()))return r.continue()
   const response=await r.fetch()
   const body=(await response.text()).replace('<head>','<head><style media="(prefers-reduced-motion: no-preference)">@view-transition { navigation: auto; }</style>').replace('@view-transition{navigation:auto}','')
   return r.fulfill({response,body})
  })
  const result={reducedMotion,intercept,model,errors:[],events:[]}
  page.on('pageerror',e=>result.errors.push(String(e)))
  page.on('console',m=>{if(m.text().startsWith('evt'))result.events.push(m.text())})
  await page.addInitScript(()=>{
   for(const name of ['pageswap','pagereveal','pageshow'])addEventListener(name,e=>{
     console.log('evt',name,location.pathname,!!e.viewTransition)
   })
  })
  await page.goto(base+'/framework',{waitUntil:'load'})
  await page.evaluate(()=>document.fonts.ready)
  await page.waitForTimeout(1200)
  await page.locator('#fifth-observation a[href*="theorem-9.3"]').click()
  await page.waitForURL('**/section-9#theorem-9.3',{waitUntil:'load'})
  await page.waitForTimeout(1500)
  result.position=await page.evaluate(()=>({target:document.getElementById('theorem-9.3').getBoundingClientRect().top,
    header:document.querySelector('.site-header').getBoundingClientRect().bottom,animations:document.getAnimations().length}))
  console.log(result);report.push(result)
  await page.close()
 }
}finally{
 await browser.close()
 fs.writeFileSync('research-audit/shadow-release/transitions'+(process.argv.includes('--model')?'.trial':'')+'.json',JSON.stringify(report,null,1)+'\n')
}
if(report.some(x=>x.errors.length||x.position.target<x.position.header)) process.exitCode=1
