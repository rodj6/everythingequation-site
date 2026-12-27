/** Trace the edge in both directions, at phone width and after a resize. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218'
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const lead=JSON.parse(fs.readFileSync('public/research-data/discoveries.json')).find(c=>c.target==='common-arithmetic-integers:problem:recognition'&&c.sources.includes('two-geometries:proposition:9.1'))
const report=[]
const output='research-audit/shadow-release/discovery-sizes.json'
const target=k=>'/discovery?paper='+k.split(':')[0]+'&record='+encodeURIComponent(k)+'#index'
const link='a[href="/discovery#'+lead.id+'"]'
try{
 const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'})
 await page.route('**/*',async r=>{
  if(!r.request().url().startsWith(base+'/'))return r.abort()
  if(!process.argv.includes('--trial')||r.request().resourceType()!=='stylesheet')return r.continue()
  const response=await r.fetch()
  return r.fulfill({response,body:(await response.text())+'\n@media (prefers-reduced-motion: reduce) {*,*::before,*::after {transition:none!important}}'})
 })
 const passage=page.locator('.dc-passage')
 const direction=passage.getByLabel('Direction',{exact:false})
 const box=async (description,delay=false)=>{
  if(delay)await page.evaluate(()=>document.fonts.ready.then(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok(null))))))
  const measurement=await page.evaluate(()=>{
   const bounds=el=>{const q=el.getBoundingClientRect();return [el.localName,(el.id||String(el.className)).slice(0,56),Math.round(q.left),Math.round(q.right),el.clientWidth,el.scrollWidth]}
   const overflow=document.documentElement.scrollWidth-innerWidth
   const problems=[]
   if(overflow>0){
    const offenders=[...document.querySelectorAll('body *')].filter(v=>v.getBoundingClientRect().right>=innerWidth+overflow-1)
    problems.push({roots:offenders.slice(0,8).map(bounds),chains:offenders.slice(-2).map(v=>[bounds(v),bounds(v.parentElement)]),
        document:bounds(document.documentElement),body:bounds(document.body),running:document.getAnimations().map(t=>[t.animationName,t.transitionProperty,String(t.effect.target?.className).slice(0,55)]).slice(0,8)})
    const stack=[[document.body,[]]]
    while(stack.length){
     const [el,parents]=stack.pop()
     const children=[...el.children].filter(c=>c.scrollWidth>0&&getComputedStyle(c).display!=='none')
     const spill=el.getBoundingClientRect().right>innerWidth+1||el.scrollWidth+el.getBoundingClientRect().left>innerWidth+1
     if(spill&&parents.length>0&&parents.at(-1)[3]<=innerWidth+1&&el.getBoundingClientRect().right>=innerWidth+overflow-1)problems.push([parents.at(-1),bounds(el)])
     if(spill&&getComputedStyle(el).overflowX==='visible'&&!children.length&&el.getBoundingClientRect().right>=innerWidth+overflow-1)problems.push([...parents.slice(-2),bounds(el)])
     if(el===document.body||getComputedStyle(el).overflowX==='visible')for(const c of children)stack.push([c,[...parents,bounds(el)]])
    }
   }
   return {width:innerWidth,overflow,problems:problems.slice(0,12),viewport:visualViewport.width}
  })
  report.push({description,...measurement})
  fs.writeFileSync(output,JSON.stringify(report,null,2)+'\n')
  console.log(description,measurement.overflow,JSON.stringify(measurement.problems[0]||[]))
  if(delay&&measurement.width===320)await page.screenshot({path:'tmp/shadow-browser/signs-'+description+'.png'})
 }
 await page.goto(base+target(lead.target),{waitUntil:'domcontentloaded'})
 const edge=page.locator('.dc-edge').filter({has:page.locator(link)})
 await edge.waitFor()
 await direction.selectOption('incoming')
 await edge.locator('.dc-nodes a').filter({hasText:'two-geometries:proposition:9.1'}).click()
 await page.locator('.dc-passage .dc-edge').first().waitFor()
 await direction.selectOption('outgoing')
 await edge.waitFor()
 await box('initial',true)
 await page.setViewportSize({width:320,height:740})
 await box('immediate')
 await box('follow',true)
 await edge.locator(link).click()
 await page.locator('#'+lead.id+'[open]').waitFor()
 await box('opened',true)
 await page.goto(base+target('two-geometries:proposition:9.1'),{waitUntil:'domcontentloaded'})
 await edge.waitFor()
 await box('direct',true)
 for(const t of report)assert(t.overflow<=0,t.description)
}finally{await browser.close()}
