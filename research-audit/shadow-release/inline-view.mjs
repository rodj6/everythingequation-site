/** Render the exact shoulder case of a long inline tuple inside a result. */
import {createRequire} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218'
const trial=process.argv.includes('--trial')
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const rows=[]
try{
 const page=await browser.newPage({viewport:{width:320,height:860},javaScriptEnabled:false,reducedMotion:'reduce'})
 await page.goto(base+'/research/sounding-the-source/section-9#theorem-9.3',{waitUntil:'load'})
 await page.evaluate(()=>document.fonts.ready)
 const panel=page.locator('[id="theorem-9.3"]')
 for(const w of [320,344,360,390]){
  await page.setViewportSize({width:w,height:860})
  const reset=async()=>page.evaluate(()=>document.getElementById('trial')?.remove())
  await reset()
  const states=trial?['old','wrap','size']:['live']
  for(const variant of states){
   await reset()
   if(trial&&variant!=='old'){
    await page.evaluate(v=>{
      const m=document.createElement('style');m.id='trial'
      m.textContent='.ed-text :is(p,li) .katex:not(.katex-display>.katex) {white-space:normal!important;line-height:1.42;'+(v==='size'?'font-size:.925em!important;':'')+'}'
      document.head.append(m)
    },variant)
   }
   const r=await panel.evaluate(el=>{
    const k=el.querySelector('.ed-nb .katex')
    const css=getComputedStyle(k)
    return {w:innerWidth,font:css.fontSize,wrap:css.whiteSpace,clip:k.scrollWidth-k.clientWidth,height:k.clientHeight,
     bases:[...k.querySelectorAll('.katex-html>.base')].map(v=>[v.offsetWidth,v.offsetTop]),
     all:[...document.querySelectorAll('.ed-text :is(p,li) .katex:not(.katex-display>.katex)')].filter(z=>z.scrollWidth-z.clientWidth>2).length,
     body:document.documentElement.scrollWidth-innerWidth}
   })
   rows.push({variant,...r})
   if(w===320)await panel.screenshot({path:'tmp/shadow-browser/tuple-'+variant+'.png'})
   console.log(variant,JSON.stringify(r))
  }
 }
 if(!trial){
  fs.writeFileSync('research-audit/shadow-release/inline-view.json',JSON.stringify(rows,null,1)+'\n')
  for(const r of rows)assert(r.clip<2&&r.body<2)
 }
}finally{await browser.close()}
