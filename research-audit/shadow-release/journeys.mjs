/** Local browser journeys with a clean profile and closed network boundary. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218'
const root='tmp/shadow-browser'
fs.mkdirSync(root,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--disable-background-networking','--disable-component-update','--disable-sync','--no-default-browser-check']})
const checks=[], problems=[], notes=[], screens=[]
const report={build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),checks,problems,notes,screens}
const save=()=>fs.writeFileSync('research-audit/shadow-release/journeys.json',JSON.stringify(report,null,1)+'\n')
const pause=n=>new Promise(resolve=>setTimeout(resolve,n))
const record=(w,k)=>'/discovery?paper='+w+'&record='+encodeURIComponent(w+':'+k)+'#index'
const source='sounding-the-source'
const article='/research/'+source
const spectrum='discovery-6a50ab03f33c8463'
const senses='discovery-f65c8d0266a957b5'
const cases=JSON.parse(fs.readFileSync('public/research-data/discoveries.json','utf8'))
function verify(name,value,details){
 if(value)checks.push(name)
 else problems.push([name,details])
}
async function tour(width,height,script){
 const cx=await browser.newContext({viewport:{width,height},locale:'en-US',reducedMotion:'reduce',javaScriptEnabled:script,serviceWorkers:'block'})
 await cx.route('**/*',async r=>{
   const {origin,pathname}=new URL(r.request().url())
   if(origin!==base){
     notes.push(['blocked external resource',origin,pathname])
     return r.abort()
   }
   if(pathname==='/_vercel/insights/script.js')return r.fulfill({status:204,contentType:'application/javascript'})
   return r.continue()
 })
 const page=await cx.newPage()
 page.setDefaultTimeout(30000)
 const tag=width+(script?'':'-noscript')
 const check=(name,ok,detail)=>verify(tag+' '+name,ok,detail)
 page.on('pageerror',err=>problems.push([tag,page.url().slice(base.length),'exception',String(err).slice(0,380)]))
 page.on('console',msg=>{
   if(msg.type()==='error')problems.push([tag,page.url().slice(base.length),'console',msg.text().slice(0,430)])
 })
 page.on('response',res=>{if(res.status()>=400)problems.push([tag,'http',res.status(),res.url().slice(base.length)])})
 async function fit(label){
   const lens=await page.evaluate(async()=>{
     await document.fonts.ready
     const bad=[...document.querySelectorAll('main img')].filter(x=>x.complete&&!x.naturalWidth).map(x=>x.getAttribute('src'))
     return {over:document.documentElement.scrollWidth-innerWidth,bad,texErrors:document.querySelectorAll('.katex-error').length,
       hash:location.hash,target:location.hash?!!document.getElementById(decodeURIComponent(location.hash.slice(1))):true,
       h1:document.querySelector('h1')?.textContent?.slice(0,80)}
   })
   check(label,lens.over<=1&&!lens.bad.length&&!lens.texErrors&&lens.target&&!!lens.h1,lens)
 }
 async function go(path){
   const res=await page.goto(base+path,{waitUntil:'load',timeout:150000})
   assert.equal(res?.status(),200,path)
   await page.evaluate(()=>document.fonts.ready)
   if(script)await pause(330)
   await fit(path)
 }
 async function shot(name,css){
   const file=tag+'-'+name+'.png',o={path:root+'/'+file,animations:'disabled',timeout:40000}
   if(css)await page.locator(css).first().screenshot({...o,style:'.site-header { visibility: hidden !important }'})
   else await page.screenshot(o)
   screens.push(file)
 }
 const visible=async sel=>page.locator(sel).first().waitFor({state:'visible',timeout:40000})
 const text=sel=>page.locator(sel).first().innerText()
 const click=async sel=>{await page.locator(sel).first().click();await pause(100)}
 const press=async(sel,key)=>{await page.locator(sel).first().focus();await page.keyboard.press(key);await pause(100)}
 async function part(name,fn){
   try{await fn();console.log(tag,name,checks.length,problems.length)}
   catch(e){problems.push([tag,name,page.url().slice(base.length),String(e).slice(0,600)]);console.log(tag,name,'FAIL',String(e).slice(0,160))}
   save()
 }
 await part('foundations',async()=>{
   await go('/framework')
   await shot('framework')
   for(const s of ['#fifth-observation','#binary-echo'])await shot(s.slice(1),s)
   if(script){
     const root='#fifth-observation ', phase=root+'input'
     await press(phase,'Home')
     check('forecast φ=0',(await text(root+'[aria-live]')).includes('1.0000'),await text(root+'[aria-live]'))
     await press(phase,'End')
     await click(root+'button:has-text("π/2")')
     check('forecast φ=π/2',(await text(root+'[aria-live]')).includes('0.5000'),await text(root+'[aria-live]'))
     await press('#binary-echo button:has-text("Best gap")','Enter')
     check('optimum gap',(await text('#binary-echo [aria-live]')).includes(((3+5*Math.sqrt(17))/144).toFixed(4)),await text('#binary-echo [aria-live]'))
     await press('#binary-echo input','Home')
     check('echo zero',(await text('#binary-echo [aria-live]')).includes('0.0000'),await text('#binary-echo [aria-live]'))
   }
   await click('#fifth-observation a[href*="theorem-9.3"]')
   await page.waitForURL('**/section-9#theorem-9.3')
   await visible('#theorem-9\\.3')
   await fit('Theorem 9.3')
   await shot('ninth')
 })
 await part('full text',async()=>{
   await go(article)
   await shot('article')
   check('nineteen units',await page.locator('ol.ed-contents li').count()===19,await page.locator('ol.ed-contents li').count())
   for(const suffix of ['paper.pdf','article.md'])check(suffix,await page.locator('a[href$="/'+suffix+'"]').count()>0,suffix)
   await go(article+'/section-4#eq-4.3')
   await shot('echo-equation')
   check('selectable TeX',await page.locator('.ed-text .katex annotation').count()>20)
   await go(article+'/section-9#proof-3')
   await shot('proof')
   await go(article+'/references#ref-83')
   check('last reference',await page.locator('#ref-83').isVisible())
   await go('/research/reflective-mathematics/section-11-1')
   await shot('book')
 })
 await part('calculations',async()=>{
   await go('/discovery#experiments')
   await shot('comparisons')
   for(const id of ['six-levels','unit-direction']){
     const p='#'+id+' '
     await press(p+'summary','Enter')
     await shot(id,'#'+id)
     await fit(id)
   }
   if(script){
     const p='#six-levels '
     const both=await text(p+'[aria-live]')
     check('author review calculation',[1,-1].every(sign=>both.includes(((23+sign*8*Math.SQRT2)/108).toFixed(4))),both)
     await press(p+'button:has-text("One reading")','Space')
     const answers=await page.locator(p+'[aria-live] b').allInnerTexts()
     check('return curves agree',answers.length===2&&answers[0]===answers[1],answers)
     await press(p+'input','Home')
     check('unit return',(await text(p+'[aria-live]')).includes('1.0000'))
     await click('#unit-direction button:has-text("diag(2")')
     const result=await text('#unit-direction [aria-live]')
     check('remove unit',result.includes('0, 0, 1, 4, 7')&&result.includes('128'),result)
     await click('#unit-direction button:has-text("diag(1")')
     check('restore unit',(await text('#unit-direction [aria-live]')).includes('0, 1, 3, 7, 11'))
     for(const [id,q] of [['six-levels',spectrum],['unit-direction',senses]]){
       await click('#'+id+' a[href="#'+q+'"]')
       await visible('#'+q+'[open]')
       check('from experiment to evidence '+q,await page.locator('#'+q+' .dc-trail a[href="/discovery#'+id+'"]').count()===1)
     }
   }
 })
 if(script)await part('source graph',async()=>{
   await go(record(source,'theorem:9.3'))
   const proof='a[href*="record=sounding-the-source%3Aproof%3Asection-9-3"]'
   await visible('.dc-edge '+proof)
   await shot('graph')
   await click('.dc-edge '+proof)
   await visible('.is-open[data-record-id="sounding-the-source:proof:section-9-3"] .dc-edge')
   check('proof link',await page.locator('.is-open a[href$="#proof-3"]').count()>0)
   await fit('proof detail')
   await go('/discovery?leadPaper=sounding-the-source#questions')
   await page.waitForFunction(()=>document.querySelector('#questions select option[value="sounding-the-source"]:checked'))
   const count=await page.locator('#questions details.dc-lead').count()
   check('all Sounding leads',count===cases.filter(c=>c.evidence.some(p=>p.id.startsWith('sounding-the-source:'))).length,count)
   await go('/discovery#'+spectrum)
   await visible('#'+spectrum+'[open]')
   await shot('lead','#'+spectrum)
 })
 if(script&&width>350)await part('reading map',async()=>{
   await go('/atlas?focus=sounding-the-source')
   await shot('atlas')
   await go('/papers/sounding-the-source')
   await shot('publication')
   await go('/research-map')
   await shot('map')
   await go('/articles')
   check('library entry',await page.locator('a[href="'+article+'"]').count()>0)
   await go('/')
   await shot('home')
 })
 await cx.close()
 save()
}
try{
 const widths=process.argv.slice(2).map(Number)
 for(const w of widths.length?widths:[1440,390,820,320,-390])await tour(Math.abs(w),Math.abs(w)<500?844:950,w>0)
}finally{await browser.close();save()}
console.log({checks:checks.length,issues:problems.length,notes:notes.length,images:screens.length},problems.slice(0,4))
if(problems.length)process.exitCode=1
