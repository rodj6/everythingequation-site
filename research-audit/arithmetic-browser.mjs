/** Full worked examples on a local server only. Browser setup in the release checklist. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local server required')
const browser=await chromium.launch({headless:true,...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const dir='tmp/arith/review'
fs.mkdirSync(dir,{recursive:true})
const result={views:[],errors:[],notes:'Local browser. Clipboard captured without changing system contents. Hosted analytics omitted.'}
try{
 for(const [width,js] of [[1440,true],[390,true],[320,false],[1024,false],[1536,true]]){
  const page=await browser.newPage({viewport:{width,height:940},reducedMotion:width===1440?'no-preference':'reduce',javaScriptEnabled:js})
  page.setDefaultTimeout(15000)
  await page.route(base+'/_vercel/insights/script.js',r=>r.fulfill({status:204,contentType:'application/javascript'}))
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.testBib=t}}))
  page.on('pageerror',e=>result.errors.push([width,e.message]))
  page.on('console',m=>{if(base.endsWith(':3219')&&m.text().includes("https://va.vercel-scripts.com/v1/script.debug.js"))return
   if(m.type()==='error')result.errors.push([width,m.text().slice(0,260)])})
  page.on('response',r=>{if(r.status()>=400)result.errors.push([width,r.status(),r.url()])})
  const res=await page.goto(base+'/arithmetic',{timeout:120000,waitUntil:'load'})
  assert.equal(res.status(),200)
  await page.evaluate(()=>document.fonts.ready)
  const view={width,js}
  const hero=page.locator('.ar-instrument')
  if(js){
   const previous=hero.getByRole('button',{name:'Previous integer'})
   const next=hero.getByRole('button',{name:'Next integer'})
   await previous.focus()
   await page.keyboard.press('Tab')
   assert.ok(await next.evaluate(el=>document.activeElement===el&&getComputedStyle(el).outlineStyle!=='none'))
   await page.keyboard.press('Enter')
   await page.waitForFunction(()=>document.querySelector('.ar-instrument strong').textContent.includes('14 → 0 · 2 · 6 · 14'))
   await page.keyboard.press('Shift+Tab')
   await page.keyboard.press('Space')
   await page.waitForFunction(()=>document.querySelector('.ar-instrument strong').textContent.includes('13 → 1 · 1 · 5 · 13'))
   await previous.blur()
   await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
   view.keyboard='Forward and back, Enter and Space, visible focus'
   if(width===1440)await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>Number.isFinite(a.effect?.getTiming().iterations)).map(a=>a.finished.catch(()=>{}))))
   else assert.equal(await hero.locator('.ar-path').first().evaluate(el=>getComputedStyle(el).animationName),'none')
  }
  await page.screenshot({path:dir+'/'+width+'-hero.png'})
  assert.equal(await page.locator('.ar .katex-error').count(),0)
  assert.equal(await page.locator('.ar-cite').count(),3)
  assert.equal(await page.locator('.ar-cite [download]').count(),3)
  const states=await page.evaluate(()=>{
   const q=s=>Array.from(document.querySelectorAll(s))
   const missing=q('.ar a[href^="#"]').filter(a=>!document.querySelector(a.hash))
   const nav=document.querySelector('.site-nav').getBoundingClientRect()
   const brand=document.querySelector('.site-brand span').getBoundingClientRect()
   return {overflow:document.documentElement.scrollWidth-innerWidth,missing:missing.length,overlap:nav.width>0&&brand.right>nav.left,math:q('.ar math').length}
  })
  assert.ok(states.overflow<=1&&!states.missing&&!states.overlap&&states.math>=25,JSON.stringify(states))
  Object.assign(view,states)
  for(const [i,id] of ['prime','entropy','gauss','shift'].entries()){
   const lab=page.locator('.ar-lab').nth(i)
   const btn=name=>lab.getByRole('button',{name,exact:true})
   const values=()=>lab.locator('dd').allTextContents()
   const check=async wanted=>assert.deepEqual(await values(),wanted)
   if(i===0){
    assert.deepEqual((await values()).slice(0,3),['16','√33','0.5'])
    assert.deepEqual(await lab.locator('table').nth(1).locator('td').allTextContents(),['−16','−64','−256','−4','−16','−64','−1','−4','−16'])
   }
   if(i===1)await check(['2','2','2','4'])
   if(i===2)await check(['0','0.25','0.5','0.25'])
   if(i===3)await check(['49, 196','49, 0','7'])
   if(width===1440||width===390){
    // A tall element capture can otherwise repeat the sticky site header halfway down the image.
    const height=Math.ceil((await lab.boundingBox()).height)+260
    await page.setViewportSize({width,height:Math.max(940,height)})
    await lab.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
    await lab.screenshot({path:dir+'/'+width+'-'+id+'.png',animations:'disabled'})
    await page.setViewportSize({width,height:940})
   }
   if(!js)continue
   if(i===0){
    await btn('7').click()
    assert.deepEqual((await values()).slice(0,3),['2401','√4803','0.5'])
    await btn('Change one entry').click()
    assert.equal((await values())[2],'1')
    await lab.locator('fieldset').nth(1).getByText('2',{exact:true}).click()
    assert.equal((await values())[0],'49')
    await btn('Keep X').click()
    assert.equal(await lab.locator('table').nth(0).innerText(),await lab.locator('table').nth(1).innerText())
   }
   if(i===1){
    await btn('Diagonal').click()
    await check(['6','6','6','6'])
    await btn('Unequal entries').click()
    await check(['5','5','5','9'])
    await btn('Skew rows').click()
    await check(['8','8','10','16'])
    await btn('2').click()
    assert.equal((await values())[1],'16')
   }
   if(i===2){
    await btn('Identical').click()
    await check(['1','0.5','0','0'])
    await btn('Opposite').click()
    await check(['−1','0','1','0.5'])
    await lab.locator('input').press('Home')
    assert.equal((await values())[1],'0.5')
   }
   if(i===3){
    const slider=lab.locator('input')
    await slider.press('Home')
    assert.equal((await values())[2],'0')
    for(let j=0;j<16;j++)await slider.press('ArrowRight')
    assert.equal((await values())[2],'17')
   }
  }
  if(js){
   for(const details of await page.locator('.ar-detail').all())await details.locator('summary').click()
   for(const cite of await page.locator('.ar-cite').all()){
    await cite.getByRole('button',{name:'Copy BibTeX'}).click()
    assert.equal(await page.evaluate(()=>window.testBib),await cite.locator('pre').textContent())
   }
   await page.evaluate(()=>document.fonts.ready)
   view.controls='passed'
  }else{
   await page.evaluate(()=>document.querySelectorAll('.ar-detail').forEach(d=>d.open=true))
   assert.equal(await page.locator('.ar-cite pre:visible').count(),3)
  }
  const wide=await page.evaluate(()=>[...document.querySelectorAll('.ar *')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&!e.closest('math,.katex,.ar-eq,svg')&&!['auto','scroll'].includes(getComputedStyle(e).overflowX)).map(e=>e.tagName+' '+e.className))
  if(wide.length)result.errors.push([width,'wide',wide.slice(0,10)])
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1))
  if(width===1440&&base.endsWith(':3218')){
   view.discovery=[]
   const traces=await page.locator('.ar-traces a').evaluateAll(list=>list.map(a=>a.href))
   assert.equal(traces.length,6)
   for(const url of traces){
    const wanted=new URL(url).searchParams.get('record')
    const expected=new URL(url).searchParams.get('paper')
    await page.goto(url,{waitUntil:'load'})
    await page.locator('.dc-passage h3',{hasText:'Editorial reading'}).waitFor()
    await page.locator('.dc-edge').first().waitFor()
    const source=await page.locator('.dc-passage>a').getAttribute('href')
    assert.ok(source.startsWith('/research/'+expected+'/'),source)
    const ids=await page.locator('.dc-nodes strong').allTextContents()
    assert.ok(ids.includes(wanted))
    view.discovery.push({wanted,source,edges:await page.locator('.dc-edge').count()})
   }
  }
  result.views.push(view)
  console.log(view)
  await page.close()
 }
 assert.deepEqual(result.errors,[])
}finally{
 await browser.close()
 fs.writeFileSync(base.endsWith(':3218')?'research-audit/arithmetic-browser.json':'tmp/arith/dev-results.json',JSON.stringify(result,null,2)+'\n')
}
