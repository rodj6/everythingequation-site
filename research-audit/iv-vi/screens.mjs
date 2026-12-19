import {createRequire} from 'node:module'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const before=process.argv.includes('--before')
const dev=before||process.argv.includes('--dev')
const origin='http://127.0.0.1:'+(dev?3220:3218)
const out=fileURLToPath(new URL('./views/',import.meta.url))
fs.mkdirSync(out,{recursive:true})
const mode=(before?'before':dev?'dev':'production')+(process.env.ONLY_VIEWS?'-repeat':'')
if(before&&fs.existsSync(out+'before.json'))throw Error('Preserve the original reader baseline')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
const errors=[],checks=[]
const iv='/research/integral-images', v='/research/common-arithmetic-integers',vi='/research/common-integral-images'
const targets=[['tag',vi+'/section-15','.edition-formula:has(#eq-q1)'],['return',vi+'/section-11','figure'],['iv-table',iv+'/section-1','.ed-table-wrap'],['monograph',v+'/section-3','#theorem-A'],['long',v+'/appendix-a73','.edition-formula'],['end',v+'/references'],['proof',iv+'/section-5','.edition-proof'],['fraction',iv+'/section-5','#display-3'],['align',iv+'/section-5','#display-9'],['local',v+'/appendix-a145','#display-5'],['iv',iv],['v',v],['vi',vi],['programme','/arithmetic'],['iv-paper',iv.replace('/research','/papers')],['v-paper',v.replace('/research','/papers')],['vi-paper',vi.replace('/research','/papers')]]
try {
for(const [name,path,sel] of before?targets.slice(0,5):targets){
 if(process.env.ONLY_VIEWS&&!process.env.ONLY_VIEWS.split(',').includes(name))continue
 const page=await browser.newPage({hasTouch:true,reducedMotion:'reduce'})
 await page.route('**/*',r=>r.request().url().startsWith(origin+'/_vercel/')?r.fulfill({status:200,body:''}):r.request().url().startsWith(origin)?r.continue():r.abort())
 page.on('pageerror',e=>errors.push([path,e.message]))
 page.on('console',e=>{if(e.type()==='error')errors.push([path,e.text().slice(0,250)])})
 page.on('response',r=>{if(r.status()>=400)errors.push([path,r.status(),r.url()])})
 await page.goto(origin+path,{waitUntil:'load',timeout:240000})
 await page.evaluate(()=>document.fonts.ready)
 if(name==='programme')await page.locator('input[type=range]').first().waitFor({state:'attached'})
 const loc=sel?page.locator(sel).first():null
 if(loc&&!await loc.count())errors.push([path,'missing',sel])
 for(const width of before?[1440,320]:[1920,1440,1280,768,390,320]){
   await page.setViewportSize({width,height:width>800?900:810})
   if(loc&&await loc.count())await loc.evaluate(el=>el.scrollIntoView({block:el.clientHeight>innerHeight?'start':'center'}))
   await page.evaluate(()=>Promise.all([...document.images].filter(i=>i.getBoundingClientRect().top<innerHeight&&i.getBoundingClientRect().bottom>0).map(i=>i.decode())))
   const stats=await page.evaluate(()=>{
    const $=s=>Array.from(document.querySelectorAll(s))
    const overflow=document.documentElement.scrollWidth-innerWidth
    const duplicate=$('.edition-formula').filter(e=>e.querySelector('.katex-tag')&&e.querySelector('.eq-nos')).length
    const clipped=$('.ed-text p,.ed-text h4,.ed-text li,.ed-text .edition-formula,.ed-text .ed-table-wrap').filter(e=>e.scrollWidth>e.clientWidth+2&&!['auto','scroll'].includes(getComputedStyle(e).overflowX)).map(e=>e.outerHTML.slice(0,85))
    return {overflow,duplicate,clipped,title:document.querySelector('h1')?.innerText,math:$('math').length}
   })
   if(name==='long'&&width===320){
     stats.scroll=await loc.evaluate(el=>{
       const max=el.scrollWidth-el.clientWidth
       el.scrollLeft=max
       const reached=el.scrollLeft
       el.scrollLeft=0
       return {max,reached}
     })
     if(stats.scroll.max<1||stats.scroll.max!==stats.scroll.reached)errors.push([path,width,'scroll',stats.scroll])
   }
   if(stats.overflow>1||stats.clipped.length||stats.duplicate||!stats.title)errors.push([path,width,stats])
   checks.push({path,width,...stats})
   if(before||width===1440||width===320||width===768&&['iv','programme','monograph'].includes(name))
    await page.screenshot({caret:'initial',path:out+mode+'-'+name+'-'+width+'.png',timeout:150000})
 }
 if(name==='monograph'){
  await page.locator('.rv-menu-summary').tap()
  if(!await page.locator('.site-menu').isVisible())errors.push([name,'menu'])
  await page.locator('.rv-menu-summary').tap()
 }
 console.log(name,errors.length,JSON.stringify(errors.at(-1))?.slice(0,150))
 await page.close()
}
}finally{
 await browser.close()
 fs.writeFileSync(out+mode+'.json',JSON.stringify({checks,errors},null,2))
 if(errors.length)process.exitCode=1
}
