/** Compare printed SVG ink and the equation-number lane against the live context. */
import {createRequire} from 'node:module'
import fs from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin='http://127.0.0.1:3218'
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true})
const page=await browser.newPage({viewport:{width:390,height:800},reducedMotion:'reduce'})
await page.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort())
page.setDefaultTimeout(90000)
const root='tmp/shadow-browser/'
const trial=process.argv.includes('--trial')
const summary=[]
try{
 for(const [k,id] of Object.entries({
    printed:'observable-completion:equation:p-0017-b-04',
    slopes:'fixed-prime:corollary:10.5',
    exchange:'quantum-measurement-monograph:equation:physical-equalization-and-complete-history-response-control-c9476df222eab6ea',
 })){
   await page.goto(origin+'/discovery?paper='+id.split(':')[0]+'&record='+encodeURIComponent(id)+'#index')
   const body=page.locator('.is-open .dc-text')
   if(k==='printed')await page.waitForFunction(()=>document.querySelector('.dc-printed use')?.getBBox()?.width>1)
   else await body.locator('.katex-tag,.tag').first().waitFor({state:'attached'})
   await page.evaluate(()=>document.fonts.ready)
   const note={k}
   for(const view of trial?['live','trial']:['live']){
     if(view==='trial')await page.addStyleTag({content:'.dc-text .katex-display > .katex > .katex-html > .katex-tag{position:static;display:inline-block;margin-inline-start:1.2em}'})
     note[view]=await body.evaluate(el=>{
       const rect=r=>[r.x,r.y,r.width,r.height].map(x=>Number(x.toFixed(2)))
       const use=el.querySelector('svg use')
       if(use)return {native:rect(use.ownerSVGElement.viewBox.baseVal),ink:rect(use.getBBox()),visible:rect(use.getBoundingClientRect()),parent:rect(use.ownerSVGElement.getBoundingClientRect()),text:use.ownerSVGElement.getAttribute('aria-label')}
       return [...el.querySelectorAll('.katex-tag,.tag')].map(n=>({
         actual:rect(n.getBoundingClientRect()),cls:n.className,pos:getComputedStyle(n).position,prev:rect(n.previousElementSibling.getBoundingClientRect()),display:rect(n.closest('.katex-display').getBoundingClientRect()),tag:n.textContent
       }))
     })
     console.log(k,view,JSON.stringify(note[view]))
     await body.evaluate(el=>el.scrollLeft=el.scrollWidth)
     await body.screenshot({path:root+'tags-'+k+'-'+view+'.png',style:'.site-header{visibility:hidden!important}'})
   }
   summary.push(note)
   if(k==='printed'){
     await page.locator('.is-open').getByRole('link',{name:'Read in context'}).click()
     await page.waitForURL('**/section-3#p-0017-b-04')
     await page.locator('[id="p-0017-b-04"]').screenshot({path:root+'tags-printed-source.png',style:'.site-header{visibility:hidden!important}'})
   }
 }
}finally{
 await browser.close()
 fs.writeFileSync(root+'tags.json',JSON.stringify(summary))
}
