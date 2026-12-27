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
   // Scroll timelines have a finite iteration count but cannot finish at
   // the top of the page. Wait only for running, time-driven transitions.
   if(width===1440)await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.timeline===document.timeline&&a.playState==='running'&&Number.isFinite(a.effect?.getTiming().iterations)).map(a=>a.finished.catch(()=>{}))))
   else assert.equal(await hero.locator('.ar-path').first().evaluate(el=>getComputedStyle(el).animationName),'none')
  }
  await page.screenshot({path:dir+'/'+width+'-hero.png'})
  assert.equal(await page.locator('.ar .katex-error').count(),0)
  assert.equal(await page.locator('.ar-cite').count(),6)
  assert.ok(await page.locator('#publication-common-arithmetic-integers').count()===1)
  assert.ok(await page.locator('.ar-cite [download]').count()===12)
  const states=await page.evaluate(()=>{
   const q=s=>Array.from(document.querySelectorAll(s))
   const missing=q('.ar a[href^="#"]').filter(a=>!document.querySelector(a.hash))
   const nav=document.querySelector('.site-nav').getBoundingClientRect()
   const brand=document.querySelector('.site-brand span').getBoundingClientRect()
   return {overflow:document.documentElement.scrollWidth-innerWidth,missing:missing.length,overlap:nav.width>0&&brand.right>nav.left,math:q('.ar math').length}
  })
  assert.ok(states.overflow<=1&&!states.missing&&!states.overlap&&states.math>=25,JSON.stringify(states))
  Object.assign(view,states)
  const labSpecs=[
   ['prime-returns','#prime-returns'],
   ['readout-loss','#readout-loss'],
   ['prime','#congruence'],
   ['entropy','section.ar-lab[aria-label="Cost and determinant calculation"]'],
   ['gauss','section.ar-lab[aria-label="Two Gaussian measurements"]'],
   ['shift','section.ar-lab[aria-label="Translated spectra modulo 49"]'],
   ['literal-image','#literal-image'],
   ['local-reconstruction','#local-reconstruction'],
  ]
  for(const [id,sel] of labSpecs){
   const lab=page.locator(sel)
   const btn=name=>lab.getByRole('button',{name,exact:true})
   const values=()=>lab.locator('dd').allTextContents()
   const check=async wanted=>assert.deepEqual(await values(),wanted)
   if(id==='prime-returns'){
    await check(['1 (primitive)','2⁴ = 16','(−2, 0, 0, 0, 2)','2 → 2'])
   }
   if(id==='readout-loss'){
    await check(['0.5','0.6931','0.6931','0.5266'])
   }
   if(id==='prime'){
    assert.deepEqual((await values()).slice(0,3),['16','√33','0.5'])
    assert.deepEqual(await lab.locator('table').nth(1).locator('td').allTextContents(),['−16','−64','−256','−4','−16','−64','−1','−4','−16'])
   }
   if(id==='entropy')await check(['2','2','2','4'])
   if(id==='gauss')await check(['0','0.25','0.5','0.25'])
   if(id==='shift')await check(['49, 196','49, 0','7'])
   if(id==='literal-image'){
    await check(['21','42','3','1'])
    assert.ok((await lab.locator('svg.ar-lattice-svg').getAttribute('aria-label')).includes('21 literal points, 42 added by saturation, 63 total'))
   }
   if(id==='local-reconstruction')await check(['108','1','3 / 3 / 9','D = 4 ÷ 2 = 2'])
   if(width===1440||width===390){
    // A tall element capture can otherwise repeat the sticky site header halfway down the image.
    const height=Math.ceil((await lab.boundingBox()).height)+260
    await page.setViewportSize({width,height:Math.max(940,height)})
    await lab.evaluate(el=>el.scrollIntoView({behavior:'instant',block:'center'}))
    await lab.screenshot({path:dir+'/'+width+'-'+id+'.png',animations:'disabled'})
    await page.setViewportSize({width,height:940})
   }
   if(!js)continue
   if(id==='prime-returns'){
    // Reduced-motion playback button check (width !== 1440 runs with reducedMotion='reduce')
    if(width!==1440){
     assert.ok(await lab.getByRole('button',{name:'Auto-play off (reduced motion)'}).isDisabled())
    }
    await btn('Plane t = (2, 0)').click()
    assert.ok((await lab.locator('.ar-inspect-box').textContent()).includes('squared covolume 20'))
    await btn('Drop P').click()
    assert.equal((await values())[0],'4 (fails)')
    await btn('Odd-prime P at p = 2').click()
    assert.ok((await lab.locator('.ar-inspect-box').textContent()).includes('wᵀPw = 2'))
    await btn('4D mod-8 obstruction').click()
    assert.equal((await values())[2],'0 (all entries forced even)')
    await btn('Valid rotation').click()
    await btn('7').click()
    assert.equal((await values())[0],'1 (primitive)')
   }
   if(id==='readout-loss'){
    await btn('Unsigned ℓ¹ (α = 1)').click()
    await check(['1','1.3863','0.6931','0.5266'])
    const slider=lab.locator('input[type="range"]')
    await slider.focus()
    await slider.press('End')
    await check(['0.25','0.3466','0.6931','0.5266'])
    await btn('Signed ℓ² (α = ½)').click()
    await check(['0.5','0.6931','0.6931','0.5266'])
   }
   if(id==='prime'){
    await btn('7').click()
    assert.deepEqual((await values()).slice(0,3),['2401','√4803','0.5'])
    await btn('Change one entry').click()
    assert.equal((await values())[2],'1')
    await lab.locator('fieldset').nth(1).getByText('2',{exact:true}).click()
    assert.equal((await values())[0],'49')
    await btn('Keep X').click()
    assert.equal(await lab.locator('table').nth(0).innerText(),await lab.locator('table').nth(1).innerText())
   }
   if(id==='entropy'){
    await btn('Diagonal').click()
    await check(['6','6','6','6'])
    await btn('Unequal entries').click()
    await check(['5','5','5','9'])
    await btn('Skew rows').click()
    await check(['8','8','10','16'])
    await btn('2').click()
    assert.equal((await values())[1],'16')
   }
   if(id==='gauss'){
    await btn('Identical').click()
    await check(['1','0.5','0','0'])
    await btn('Opposite').click()
    await check(['−1','0','1','0.5'])
    await lab.locator('input').press('Home')
    assert.equal((await values())[1],'0.5')
   }
   if(id==='shift'){
    const slider=lab.locator('input')
    await slider.press('Home')
    assert.equal((await values())[2],'0')
    for(let j=0;j<16;j++)await slider.press('ArrowRight')
    assert.equal((await values())[2],'17')
   }
   if(id==='literal-image'){
    await btn('(2, 1)').click()
    await check(['21','42','3','0'])
    await btn('Rational saturation (Q)').click()
    await btn('Coset split').click()
    const slider=lab.locator('input[type="range"]')
    await slider.focus()
    await slider.press('ArrowRight')
    assert.equal((await values())[2],'4')
    const focusedPt=lab.locator('.ar-lattice-pt[tabindex="0"]')
    await focusedPt.focus()
    await page.keyboard.press('ArrowRight')
    assert.ok((await lab.locator('h4').textContent()).includes('(3, 1)'))
   }
   if(id==='local-reconstruction'){
    await btn('12').click()
    assert.equal((await values())[2],'12 / 12 / 144')
    await btn('One row').click()
    assert.equal((await values())[2],'All G₂ = 1')
    await btn('D₅ · 5 slots').click()
    await btn('Contract dashed H-slot').click()
    assert.ok((await lab.locator('.ar-slot-caption').textContent()).includes('(-2, 1, -1, -, 1)'))
    await btn('Neighbour triple').click()
    await check(['4, 5, 5','3 → 2','n = 2d, s = 1','2, 2, 3 (from 3, 3, 5)'])
    await btn('Global m = 5 twins').click()
    await check(['40','±1, ±2','Yes','No'])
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
   assert.equal(await page.locator('.ar-cite pre:visible').count(),6)
  }
  const {wide,extensions}=await page.evaluate(()=>{
   const all=[...document.querySelectorAll('.ar *')]
   const scan=()=>all.filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&!e.closest('math,.katex,.ar-eq,svg')&&!['auto','scroll'].includes(getComputedStyle(e).overflowX))
   const label=e=>e.tagName+' '+e.className
   const over=scan(),extensions=[]
   // Check the real mobile lab panels, artwork and controls before
   // distinguishing deliberate margin extensions from clipped text.
   const wide=[]
   for(const e of document.querySelectorAll('.ar-instrument svg,.ar-lab,.ar-flagship-card,.ar button,.ar input')){
    const r=e.getBoundingClientRect()
    if(!r.width||!r.height)continue
    if(r.left< -1||r.right>innerWidth+1)wide.push(label(e)+' out of view')
    const p=e.parentElement.getBoundingClientRect()
    if(r.left<p.left-1||r.right>p.right+1)extensions.push([label(e),Math.round(r.left),Math.round(r.right)])
   }
   // Both gradients are decorative. The instrument's SVG and the labs
   // intentionally use negative horizontal margins on phones. Repeat the
   // intrinsic-width check without those four design effects only.
   if(over.length){
    const style=document.createElement('style')
    style.textContent='.ar-instrument::before,.ar-flagship-card::after{display:none!important}'+
      '.ar .ar-instrument svg{width:100%!important;margin-inline:0!important}'+
      '@media(max-width:47.99em){.ar .ar-lab{margin-inline:0!important}}'
    document.head.append(style)
    try{
     const remaining=new Set(scan())
     for(const e of over){
       if(remaining.has(e)||!e.matches('.ar-inner,.ar-hero,.ar-flagship-card,.ar-chapter,.ar-instrument'))wide.push(label(e))
     }
    }finally{style.remove()}
   }
   return {wide,extensions}
  })
  view.marginExtensions=extensions
  if(wide.length)result.errors.push([width,'wide',wide.slice(0,10)])
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth<=1))
  if(width===1440&&base.endsWith(':3218')){
   view.discovery=[]
   const traces=await page.locator('.ar-traces a').evaluateAll(list=>list.map(a=>a.href))
   assert.equal(traces.length,14)
   assert.equal(new Set(traces.map(url=>new URL(url).searchParams.get('paper'))).size,6)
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
