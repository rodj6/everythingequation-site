/** Inspect navigation from the programme to the actual numbered passages with scripting disabled. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local only')
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const dev=!base.endsWith(':3218')
const dir='tmp/arith/passages'
fs.mkdirSync(dir,{recursive:true})
const report=[]
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},javaScriptEnabled:false,reducedMotion:'reduce'})
 const goto=async url=>{
  const res=await page.goto(base+url,{waitUntil:'load',timeout:120000})
  if(res)assert.equal(res.status(),200,url)
  await page.evaluate(()=>document.fonts.ready)
 }
 await goto('/arithmetic')
 const links=await page.locator('.ar a[href*="#theorem-"], .ar a[href^="/research/integral-images/"][href*="#"], .ar a[href^="/research/common-integral-images/"][href*="#"]').evaluateAll(list=>[...new Set(list.map(el=>el.getAttribute('href')))])
 assert.ok(links.length>=20)
 for(const href of links){
  if(dev&&!['#theorem-10-1','#theorem-2-16','#theorem-2-2','#theorem-6-1','#fig-lattice','#thm-design','#thm-return','#thm-twoleg'].some(id=>href.endsWith(id)))continue
  await goto(href)
  const anchor=page.locator(href.slice(href.indexOf('#')))
  const key=href.slice(10).replaceAll('/','-').replace('#','-')
  const isAuthorTex=href.startsWith('/research/integral-images/')||href.startsWith('/research/common-integral-images/')||href.startsWith('/research/common-arithmetic-integers/')
  const reading=await anchor.evaluate(el=>{
   let heading=el
   if(el.matches('section,figure'))heading=el.querySelector('h4,figcaption')||el
   else if(el.parentElement?.matches('section.edition-result,section.edition-proof'))heading=el.parentElement.querySelector('h4')||el.parentElement
   else while(heading&&!heading.matches('h2,h3,h4,p,figure'))heading=heading.nextElementSibling
   const pageAttr=el.getAttribute('data-source-page')||el.closest('[data-source-page]')?.getAttribute('data-source-page')||heading?.getAttribute('data-source-page')
   return {heading:heading?.textContent.trim().slice(0,100),distance:Math.round(el.getBoundingClientRect().top),page:pageAttr,open:!el.closest('details:not([open])')}
  })
  assert.ok(reading.heading&&reading.open,href+JSON.stringify(reading))
  const row={href,...reading,views:[]}
  const figures=page.locator('.rh-reading-body .rh-formula-original svg:visible, .rh-reading-body .rh-inline-math svg:visible')
  for(const width of [1280,390]){
   await page.setViewportSize({width,height:900})
   await anchor.evaluate(el=>{el.scrollIntoView({block:'start',behavior:'instant'})})
   const observed=isAuthorTex
    ? await page.evaluate(()=>({
      width:innerWidth,
      overflow:document.documentElement.scrollWidth-innerWidth,
      katex:document.querySelectorAll('.ed-text .katex').length,
      katexErrors:document.querySelectorAll('.katex-error').length,
      brokenImages:[...document.querySelectorAll('.ed-text img')].filter(i=>i.complete&&!i.naturalWidth).length,
      empty:[...document.querySelectorAll('.ed-text .katex')].filter(el=>!el.querySelector('math annotation')?.textContent.trim()||!el.querySelector('.katex-html')?.childElementCount).length
     }))
    : await figures.evaluateAll(nodes=>{
      const visible=nodes.filter(el=>el.getBoundingClientRect().top>60&&el.getBoundingClientRect().bottom<innerHeight)
      return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,ink:visible.length,empty:visible.filter(el=>el.getBBox().width<=0).length}
     })
   if(observed.empty||observed.overflow>1||observed.katexErrors||observed.brokenImages)throw Error(href+JSON.stringify(observed))
   row.views.push(observed)
   if(dev||/#(theorem-(10-1|2-16|2-2|6-1|11-6|12-4)|fig-lattice|thm-design)$/.test(href))await page.screenshot({path:dir+'/'+key+'-'+width+'.png'})
  }
  await page.setViewportSize({width:1280,height:900})
  report.push(row)
  console.log(href,reading.page,reading.heading.slice(0,42))
 }
}finally{
 await browser.close()
 fs.writeFileSync(dev?'tmp/arith/dev-passages.json':'research-audit/arithmetic-passages.json',JSON.stringify(report,null,2)+'\n')
}
