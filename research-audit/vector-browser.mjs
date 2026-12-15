/** Read-only checks of consolidated formulas and printed pages on an existing local test build. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local development server required')
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const folder='tmp/vector-review'
fs.mkdirSync(folder,{recursive:true})
const report=[]
try{
 for(const [pn,section,x,y,block] of [[79,5,224,130,3],[136,9,444,701,16],[138,9,324,522,12],[156,10,354,361,10]]){
  const url='/research/observable-completion/section-8-'+section
  for(const width of [1280,390]){
   const page=await browser.newPage({viewport:{width,height:920},deviceScaleFactor:1,reducedMotion:'reduce'})
   await page.route('**/*',route=>route.request().url().startsWith(base)&&route.request().resourceType()!=='script'?route.continue():route.abort())
   const res=await page.goto(base+url,{waitUntil:'domcontentloaded',timeout:60000})
   if(!res.ok())throw Error(url+' '+res.status())
   await page.evaluate(()=>document.fonts.ready)
   const panelId='p-'+String(pn).padStart(4,'0')+'-b-'+String(block).padStart(2,'0')
   const panel=page.locator('figure#'+panelId)
   await panel.scrollIntoViewIfNeeded({timeout:10000})
   await page.waitForFunction(id=>document.querySelector('figure#'+id+' use')?.getBBox().width>0,panelId)
   const formula=await panel.evaluate(el=>{
    const viewport=el.querySelector('.rh-formula-original')
    const art=viewport.querySelector('svg')
    const transcript=el.querySelector('.rh-formula-transcript')
    const use=art.querySelector('use')
    const dims=art.getBoundingClientRect()
    viewport.scrollTo({left:(viewport.scrollWidth-viewport.clientWidth)/2,behavior:'instant'})
    return {id:el.id,reference:use.getAttribute('href'),inkWidth:use.getBBox().width,
      width:dims.width,height:dims.height,scrollWidth:viewport.scrollWidth,portWidth:viewport.clientWidth,
      scrollable:viewport.scrollWidth<=viewport.clientWidth||viewport.scrollLeft>0,
      checked:transcript.querySelector('summary')?.textContent==='Checked LaTeX',
      notationLength:transcript.querySelector('pre')?.textContent?.length||0}
   })
   if(!formula.checked || !formula.notationLength || !formula.inkWidth || !formula.scrollable ||
      !formula.reference.endsWith('#'+panelId))throw Error('Formula panel failed '+panelId)
   await panel.screenshot({path:folder+'/formula-'+pn+'-'+width+'.png'})
   const details=page.locator('details.rh-printed-source[data-source-page="'+pn+'"]')
   await details.locator('summary').click()
   const viewport=details.locator('.rh-formula-original')
   const vector=viewport.locator('svg')
   await vector.waitFor({state:'visible'})
   await page.waitForFunction(n=>document.querySelector('details.rh-printed-source[data-source-page="'+n+'"] use').getBBox().width>0,pn)
   const dimensions=await vector.evaluate((svg,{x,y})=>{
    const port=svg.parentElement
    const {width,height}=svg.getBoundingClientRect()
    const scale=width/svg.viewBox.baseVal.width
    port.scrollTo({left:Math.max(0,x*scale-port.clientWidth/2),behavior:'instant'})
    const r=svg.getBoundingClientRect()
    window.scrollBy({top:r.top+y*scale-window.innerHeight/2,behavior:'instant'})
    const after=svg.getBoundingClientRect()
    const cx=after.left+x*scale,cy=after.top+y*scale
    return {width,height,scale,portWidth:port.clientWidth,left:port.scrollLeft,scrollWidth:port.scrollWidth,
      inViewport:cx>=0&&cx<=window.innerWidth&&cy>=0&&cy<window.innerHeight,svgInkWidth:svg.querySelector('use').getBBox().width,
      reference:svg.querySelector('use').getAttribute('href'),expanded:svg.closest('details').open}
   },{x,y})
   const name='p'+pn+'-'+width
   await page.screenshot({path:folder+'/'+name+'.png',clip:{x:0,y:350,width,height:230}})
   report.push({pn,viewportWidth:width,url,...dimensions,formula})
   await page.close()
  }
 }
 fs.writeFileSync('research-audit/vector-browser.json',JSON.stringify(report,null,2)+'\n')
 console.log(report.map(r=>[r.pn,r.portWidth,r.expanded,r.inViewport,r.svgInkWidth]))
 if(!report.every(r=>r.expanded&&r.inViewport&&r.svgInkWidth>0&&r.scrollWidth>r.portWidth))process.exitCode=1
}finally{await browser.close()}
