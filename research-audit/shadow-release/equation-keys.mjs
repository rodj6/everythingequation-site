/** Inspect the equation triple in the discovery panel with real arrow keys. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const work='quantum-measurement-monograph'
const id=work+':equation:physical-equalization-and-complete-history-response-control-c9476df222eab6ea'
const origin='http://127.0.0.1:3218'
const address=origin+'/discovery?paper='+work+'&record='+encodeURIComponent(id)+'#index'
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const report={build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),id,views:[],errors:[]}
try{
 const page=await browser.newPage({viewport:{width:768,height:960},reducedMotion:'reduce'})
 page.setDefaultTimeout(95000)
 await page.route('**/*',r=>r.request().url()===origin+'/_vercel/insights/script.js'?
    r.fulfill({status:204,contentType:'application/javascript'}):r.request().url().startsWith(origin+'/')?r.continue():r.abort())
 page.on('pageerror',err=>report.errors.push(String(err).slice(0,200)))
 assert.equal((await page.goto(address,{waitUntil:'load'})).status(),200)
 const row=page.locator('[data-record-id="'+id+'"].is-open')
 const body=row.locator('.dc-text')
 await row.locator('.dc-edge').first().waitFor({timeout:35000})
 await body.waitFor()
 await body.locator('math').first().waitFor({state:'attached',timeout:35000})
 console.log('Passage',await body.evaluate(x=>[x.getAttribute('role'),x.getAttribute('aria-label'),x.tabIndex,
    [...x.querySelectorAll('.katex-tag,.tag')].map(t=>[t.tagName,t.className,t.textContent,t.offsetWidth,t.offsetHeight])]))
 const labels=body.locator('.katex-tag,.tag')
 // The three printed numbers occupy a single right-hand array in KaTeX.
 await labels.first().waitFor({state:'attached',timeout:15000})
 assert.equal(await labels.count(),1)
 assert.equal(await body.getAttribute('role'),'region')
 assert.equal(await body.getAttribute('aria-label'),'Indexed passage')
 await page.evaluate(()=>document.fonts.ready)
 const capture=async(width,side)=>body.screenshot({
    path:'tmp/shadow-browser/reach-'+width+'-'+side+'.png',animations:'disabled',
    style:'.site-header {visibility:hidden!important}'})
 const measure=()=>body.evaluate(el=>{
    const b=el.getBoundingClientRect()
    const tags=[...el.querySelectorAll('.katex-tag,.tag')].map(t=>{
       const range=document.createRange()
       range.selectNodeContents(t)
       const v=range.getBoundingClientRect()
       return {name:t.textContent.replaceAll('\u200b',''),end:v.right-b.left,
               gap:v.left-t.previousElementSibling.getBoundingClientRect().right,
               visible:v.width>0&&v.height>0&&v.left>=b.left-1&&v.right<=b.right+1}
    })
    return {tags,offset:el.scrollLeft,max:el.scrollWidth-el.clientWidth,width:el.clientWidth,
            bodyOverflow:document.documentElement.scrollWidth-innerWidth,focus:document.activeElement===el}
 })
 for(const width of [768,360,1280]){
    await page.setViewportSize({width,height:960})
    await body.scrollIntoViewIfNeeded()
    await body.focus()
    await page.evaluate(()=>document.fonts.ready)
    const initial=await measure()
    console.log(width,JSON.stringify(initial))
    assert(initial.focus&&initial.offset===0&&initial.bodyOverflow<=1)
    assert.equal(initial.tags.map(t=>t.name).join(''),'(5.5)(5.6)(5.7)')
    await capture(width,'start')
    for(let i=0;i<Math.ceil(initial.max/28)+2;i++)await page.keyboard.press('ArrowRight',{delay:55})
    await page.waitForFunction(()=>{const x=document.activeElement;return x.scrollWidth-x.clientWidth-x.scrollLeft<=1},null,{timeout:10000})
    const end=await measure()
    assert(end.focus&&end.bodyOverflow<=1&&end.tags.every(t=>t.visible&&t.gap>=-1),JSON.stringify(end))
    await capture(width,'end')
    for(let i=0;i<Math.ceil(initial.max/28)+2;i++)await page.keyboard.press('ArrowLeft',{delay:55})
    await page.waitForFunction(()=>document.activeElement.scrollLeft===0,null,{timeout:10000})
    const back=await measure()
    assert(back.focus&&back.offset===0)
    report.views.push({width,initial,end,returned:back.offset})
    console.log(width,initial.max,end.offset)
 }
}finally{
 await browser.close()
 fs.writeFileSync(new URL('equation-keys.json',import.meta.url),JSON.stringify(report,null,1)+'\n')
}
assert.deepEqual(report.errors,[])
assert.equal(report.views.length,3)
