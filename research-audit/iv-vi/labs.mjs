// Node 24 with PLAYWRIGHT_ROOT and CHROME_BIN from the release checklist.
import {createRequire} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(origin,/^http:\/\/(localhost|127\.0\.0\.1):\d+$/)
const baseline=process.argv.includes('--before')
const dir='research-audit/iv-vi/labs'
if(baseline&&fs.existsSync(dir+'-before.json'))throw new Error('Preserve the original lab baseline. Capture only on a clean copy of the earlier site.')
fs.mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined})
const report={origin,version:browser.version(),views:[],errors:[]}
try{
 for (const width of (baseline?[1440,320]:[1440,320,390,768,1280,1920])) {
  const motion=width===1440?'no-preference':'reduce'
  const page=await browser.newPage({viewport:{width,height:960},reducedMotion:motion,hasTouch:width<=768})
  page.setDefaultTimeout(30000)
  await page.route('**/*',route=>{
    const url=route.request().url()
    if (url.endsWith('/_vercel/insights/script.js') || url.startsWith('https://va.vercel-scripts.com/'))return route.fulfill({status:204})
    if (!url.startsWith(origin+'/')) return route.abort()
    return route.continue()
  })
  page.on('pageerror',error=>report.errors.push(error.stack||error.message))
  page.on('console',msg=>{if(msg.type()==='error')report.errors.push(msg.text().slice(0,350))})
  const response=await page.goto(origin+'/arithmetic',{waitUntil:'load',timeout:120000})
  assert.equal(response.status(),200)
  await page.evaluate(()=>document.fonts.ready)
  if(motion==='reduce')await page.locator('#prime-returns button:disabled').waitFor()
  else {
    await page.locator('.ar-instrument button').last().click()
    await page.waitForFunction(()=>document.querySelector('.ar-instrument strong').textContent.startsWith('14 →'))
    await page.locator('.ar-instrument button').first().click()
  }
  const show=async(el,id)=>{
    const h=Math.ceil((await el.boundingBox()).height)
    await page.setViewportSize({width,height:Math.max(960,h+300)})
    await el.evaluate(elem=>elem.scrollIntoView({behavior:'instant',block:'center'}))
    await el.screenshot({path:dir+'/'+id+'-'+width+(baseline?'-before':'-after')+'.png'})
    await page.setViewportSize({width,height:960})
  }
  const lab=page.locator('#prime-returns'),local=page.locator('#local-reconstruction'),grid=page.locator('#literal-image')
  const click=(el,name)=>el.getByRole('button',{name,exact:true}).click()
  const stats=el=>el.locator('dd').allTextContents()
  const arrow=key=>page.keyboard.press(key)
  const view={width,motion}
  report.views.push(view)
  const selected=grid.locator('.ar-lattice-pt[tabindex="0"]')
  await selected.focus()
  await arrow('ArrowUp')
  view.grid={selected:await selected.getAttribute('aria-label'),focus:await page.evaluate(()=>document.activeElement.getAttribute('aria-label'))}
  if(width===1440||width===320){
    await click(lab,'7')
    await click(lab,'Odd-prime P at p = 2')
    view.odd={pressed:await lab.locator('fieldset').first().locator('[aria-pressed=true]').innerText(),stats:await stats(lab)}
    await selected.focus()
    await show(grid,'keyboard')
    await show(lab,'bad-sign')
    await click(local,'Global m = 5 twins')
    await show(local,'twins')
    await click(local,'Three planes P(m)')
    await click(lab,baseline?'Valid U_p':'Valid rotation')
    await click(lab,'2')
  }
  if(baseline){await page.close();continue}
  assert.deepEqual(view.grid.selected,view.grid.focus)
  if(view.odd){
    assert.equal(view.odd.pressed,'2')
    assert.equal(view.odd.stats[2],'(−1, 0, 0, 0, 1)')
  }
  const hero=page.locator('.ar-instrument')
  const prime=page.locator('#congruence')
  const cost=page.locator('[aria-label="Cost and determinant calculation"]')
  const gauss=page.locator('[aria-label="Two Gaussian measurements"]')
  const shift=page.locator('[aria-label="Translated spectra modulo 49"]')
  const loss=page.locator('#readout-loss')
  const figures=[['tree',hero],['prime',prime],['entropy',cost],['gaussian',gauss],['shift',shift],['literal',grid],['local',local],['rotation',lab],['loss',loss]]
  view.layouts={}
  for(const [name,el] of figures){
    const layout=await el.evaluate(el=>{
      const oversize=[...el.querySelectorAll('*')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2&&!e.closest('svg')&&!['auto','scroll'].includes(getComputedStyle(e).overflowX)).map(e=>e.tagName+' '+e.className)
      const bounds=el.getBoundingClientRect()
      return {height:Math.round(bounds.height),width:Math.round(bounds.width),oversize}
    })
    view.layouts[name]=layout
    assert.deepEqual(layout.oversize,[],name+' overflow at '+width+': '+layout.oversize.join())
    if([1440,320].includes(width)&&['loss','local','rotation'].includes(name))await show(el,name)
  }
  const press=(el,key)=>el.locator('input').press(key)
  const keyIn=async(el,name,key='Enter')=>{
    const b=el.getByRole('button',{name,exact:true})
    await b.focus()
    await arrow(key)
  }
  const choose=async(el,n,name)=>click(el.locator('fieldset').nth(n),name)
  const bar=lab.locator('input')
  if(motion==='reduce'){
    assert.ok(await lab.getByRole('button',{name:'Auto-play off (reduced motion)'}).isDisabled())
    await keyIn(hero,'Next integer')
    assert.deepEqual(await hero.locator('.ar-path').evaluateAll(nodes=>nodes.map(e=>getComputedStyle(e).animationName)),Array(8).fill('none'))
  }
  if(width===320||width===1440){
    await press(lab,'End')
    await keyIn(lab,'Previous step k')
    assert.equal(await bar.inputValue(),'7')
    await keyIn(lab,'Next step k','Space')
    assert.equal(await bar.inputValue(),'8')
    await click(lab,'Plane t = (2, 0)')
    assert.ok((await lab.innerText()).includes('For this iterate the squared covolume is 20.'))
    view.stepAndPaintMs=await bar.evaluate(async el=>{
      // Exercise React's input path and wait through layout and a frame.
      const start=performance.now()
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,3)
      el.dispatchEvent(new Event('input',{bubbles:true}))
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))
      return Math.round(performance.now()-start)
    })
    assert.equal((await stats(lab))[2],'(−3, 0, 0, 0, 3)')
    await press(lab,'ArrowLeft')
    await click(lab,'Drop P')
    assert.ok((await lab.innerText()).includes('For this iterate the squared covolume is 5.'))
    await click(lab,'4D mod-8 obstruction')
    assert.equal(await lab.locator('tbody tr').count(),5)
    assert.equal(await bar.count(),0)
    await click(lab,'Valid rotation')
    await click(lab,'Multiply by p² (u = ½)')
    await press(lab,'End')
    for(const p of [2,3,5,7]){
      await click(lab,String(p))
      assert.deepEqual((await stats(lab)).slice(1),[p+'¹⁶ = '+BigInt(p)**16n,'(−8, 0, 0, 0, 8)','1 → 1'])
    }
    await click(lab,'Multiply by p² (u = 1)')
    await click(loss,'Unsigned ℓ¹ (α = 1)')
    assert.equal((await stats(loss))[0],'1')
    await press(loss,'End')
    assert.ok((await loss.innerText()).includes('fails at s = 1'))
    await click(loss,'Signed ℓ² (α = ½)')
    await press(loss,'ArrowRight')
    assert.ok((await loss.innerText()).includes('fails as the scale increases'))
    await press(grid,'Home')
    assert.equal((await stats(grid))[0],'63')
    await press(grid,'End')
    await click(grid,'Rational saturation (Q)')
    await click(grid,'Coset split')
    for(const pair of ['(0, 0)','(2, 1)','(1, 0)','(−2, −1)'])await click(grid,pair)
    await click(grid,'Literal integral image')
    await selected.focus()
    for(const key of ['ArrowUp','ArrowDown','ArrowLeft','Home','ArrowRight','Enter','Space'])await arrow(key)
    assert.ok((await selected.getAttribute('aria-label')).includes('Point (1, 0)'))
    const target=grid.locator('[aria-label^="Point (4, 3)"]')
    if(width===320)await target.tap()
    else await target.click()
    assert.ok((await selected.getAttribute('aria-label')).includes('Point (4, 3)'))
    for(const m of [1,2,3,6,12]){
      await choose(local,1,String(m))
      assert.equal((await stats(local))[2],m+' / '+m+' / '+m*m)
    }
    await click(local,'Contract dashed H-slot')
    assert.ok((await local.innerText()).includes('(0, 1, 1, 1, -, 1)'))
    await click(local,'Dashed H-slot contracted')
    await click(local,'One row')
    assert.equal(await local.getByText('Contract dashed H-slot').count(),0)
    await click(local,'D₅ · 5 slots')
    await click(local,'Contract dashed H-slot')
    assert.ok((await local.innerText()).includes('(-2, 1, -1, -, 1)'))
    await choose(local,4,'3')
    assert.equal(await local.locator('caption').innerText(),'Smith profiles at p = 3')
    assert.equal(await local.locator('tbody tr').nth(2).locator('td').first().textContent(),'1/3')
    await choose(local,4,'2')
    assert.equal(await local.locator('tbody tr').nth(2).locator('td').first().textContent(),'2/3')
    assert.equal(await local.locator('.ar-table-scroll').evaluate(e=>e.scrollWidth>e.clientWidth+2),false)
    await click(local,'Neighbour triple')
    assert.equal((await stats(local))[0],'4, 5, 5')
    await click(local,'Global m = 5 twins')
    assert.equal(await local.locator('.ar-slot').count(),0)
    await click(local,'Three planes P(m)')
    await click(local,'D₆ · 6 slots')
    for(const primeP of ['2','3','5','7'])await choose(prime,0,primeP)
    for(const depth of ['2','4'])await choose(prime,1,depth)
    for(const test of ['Change one entry','Keep X','Rank-one lift'])await click(prime,test)
    assert.equal((await stats(prime))[0],'2401')
    assert.equal(await prime.locator('.ar-matrix').nth(1).evaluate(e=>e.scrollWidth>e.clientWidth+2&&!['auto','scroll'].includes(getComputedStyle(e).overflowX)),false)
    await click(cost,'Unequal entries')
    // instrument.css now sets a shared timing for each individual SVG
    // property. Test both moving parts of both bars and reduced motion.
    const segments=await cost.locator('.ar-bars rect').evaluateAll(nodes=>nodes.map(e=>{
      const style=getComputedStyle(e)
      const durations=style.transitionDuration.split(',').map(s=>parseFloat(s)/(s.endsWith('ms')?1000:1))
      return Object.fromEntries(style.transitionProperty.split(',').map((p,i)=>[p.trim(),durations[i%durations.length]]))
    }))
    assert.equal(segments.length,6)
    for(const row of segments){
      if(motion==='reduce')assert.ok(Object.values(row).every(t=>t<=0.00001))
      else assert.deepEqual([row.x,row.width],[.42,.42])
    }
    view.barTransition=segments[0]
    await click(cost,'Skew rows')
    await click(cost,'Diagonal')
    await click(cost,'Sign matrix')
    for(const t of ['¼','½','1','2','4'])await click(cost,t)
    assert.equal((await stats(cost))[1],'8')
    await click(gauss,'Identical')
    await click(gauss,'Opposite')
    await click(gauss,'Independent')
    await press(gauss,'ArrowRight')
    assert.equal((await stats(gauss))[2],'0.5056')
    await press(shift,'Home')
    assert.equal((await stats(shift))[2],'0')
    await press(shift,'End')
    assert.equal((await stats(shift))[2],'1')
    view.controls='All eight labs, endpoints, keyboard grid and focus, button groups and map changes'
  }
  if(width===1440){
    await keyIn(hero,'Next integer')
    view.delays=await hero.locator('.ar-path').evaluateAll(paths=>paths.map(p=>getComputedStyle(p).animationDelay))
    const sequence=['0s','0.36s','0.72s','1.08s']
    assert.deepEqual(view.delays,[...sequence,...sequence]) // shadows followed by the lit paths
    const geometry=await hero.locator('.ar-path').evaluateAll(paths=>paths.map(p=>p.getAttribute('d')))
    assert.deepEqual(geometry.slice(0,4),geometry.slice(4))
    await keyIn(hero,'Previous integer','Space')
    assert.ok((await hero.innerText()).includes('13 → 1 · 1 · 5 · 13'))
    await press(lab,'End')
    await click(lab,'Play k = 0..8')
    const start=Date.now()
    await page.waitForFunction(()=>document.querySelector('#prime-returns input').value==='0')
    const wrapped=Date.now()-start
    await page.waitForFunction(()=>document.querySelector('#prime-returns input').value==='1')
    const tick=Date.now()-start-wrapped
    await click(lab,'Pause')
    await page.waitForTimeout(1050)
    assert.equal(await bar.inputValue(),'1')
    view.playback={wrapped,tick,paused:true}
    await click(lab,'Play k = 0..8')
    await page.emulateMedia({reducedMotion:'reduce'})
    await lab.getByText('Auto-play off (reduced motion)').waitFor()
    await page.waitForTimeout(1050)
    assert.equal(await bar.inputValue(),'1')
    view.playback.motionSwitch='stopped'
  }
  console.log('Checked',width)

  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
  await page.close()
 }
 assert.deepEqual(report.errors,[])
}finally{
 await browser.close()
 fs.writeFileSync(dir+(baseline?'-before.json':origin.endsWith(':3220')?'-dev.json':'-browser.json'),JSON.stringify(report,null,2)+'\n')
}

