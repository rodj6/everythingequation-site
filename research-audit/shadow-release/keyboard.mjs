/** A parked pointer over a different group must not consume a keyboard user's menu. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const url='http://127.0.0.1:3218'
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true})
const states=[]
try {
 for(const js of [true,false]){
  const page=await browser.newPage({viewport:{width:1920,height:900},reducedMotion:'reduce',javaScriptEnabled:js})
  await page.route('**/*',r=>r.request().url().startsWith(url+'/')?r.continue():r.abort())
  await page.goto(url+'/arithmetic')
  await page.evaluate(()=>document.fonts.ready)
  const bar=page.locator('.site-nav')
  const groups=bar.locator('.site-nav-group')
  const selectors=['button','ul']
  const state=label=>bar.evaluate((nav,label)=>{
   const a=document.activeElement
   const panels=[...nav.querySelectorAll('ul[popover]')]
   return {label,active:a.href||a.getAttribute('popovertarget')||a.tagName,focusRing:a.matches(':focus-visible'),
     open:panels.filter(p=>p.matches(':popover-open')).map(p=>p.id),hover:panels.filter(p=>p.parentElement.matches(':hover')).map(p=>p.id),
     visible:panels.filter(p=>p.getBoundingClientRect().height).map(p=>p.id)}
  },label)
  const n=await groups.count()
  assert(n>=2)
  const actual=[]
  for(let j=0;j<n;j++){
   const c=groups.nth(j)
   await groups.nth((j+1)%n).locator(selectors[0]).hover()
   const k=c.locator('button'), id=await k.getAttribute('popovertarget')
   await k.press('Enter')
   const start=await state('enter')
   actual.push(start)
   if(start.visible.length!==1||start.visible[0]!==id){await page.keyboard.press('Escape');continue}
   for(const link of await c.locator('a').all()){
    await page.keyboard.press('Tab')
    const mark=await state('tab')
    actual.push(mark)
    assert.deepEqual(mark.visible,[id])
    assert.equal(mark.active,url+await link.getAttribute('href'))
   }
   await page.keyboard.press('Escape')
   const end=await state('escape')
   assert.equal(end.active,id)
   assert(!end.visible.includes(id))
   actual.push(end)
   // Regular hover should work again after leaving and returning.
   await page.mouse.move(1,650)
   await k.hover()
   await c.locator('ul').waitFor({timeout:3000})
  }
  states.push({js,actual})
  console.log(js,n,'groups',actual.filter(s=>s.label==='tab').length,'focused links',actual.filter(s=>s.label==='enter'&&(s.visible.length!==1||s.visible[0]!==s.active)))
  await page.close()
 }
 assert(states.every(s=>s.actual.every(a=>a.label!=='enter'||a.open.length===1&&a.open[0]===a.active&&a.visible.length===1&&a.visible[0]===a.active)))
 fs.writeFileSync(new URL('keyboard.json',import.meta.url),JSON.stringify(states,null,1)+'\n')
} finally {await browser.close()}
