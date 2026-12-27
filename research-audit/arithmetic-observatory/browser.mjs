// Run from the repository root with PLAYWRIGHT_ROOT and CHROME_BIN from the
// release checklist. The default target is the local production server.
import {createRequire} from 'node:module'
import fs from 'node:fs'
import {strict as assert} from 'node:assert'
import {fileURLToPath} from 'node:url'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const root=fileURLToPath(new URL('.',import.meta.url))
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(base,/^http:\/\/(127\.0\.0\.1|localhost):\d+$/)
const prefix='/arithmetic/observatory'
const dev=base.endsWith(':3220')
const opt=process.argv[2]||'instruments'
const slugs='divisors residues image scale flags rotation motion marks signs tensors'.split(' ')
const props=JSON.parse(fs.readFileSync('src/app/arithmetic/observatory/views.json','utf8'))
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined})
const report={origin:base,version:browser.version(),tests:[],errors:[],external:[]}
const screens=root+'screens/'+(dev?'dev':'production')+'-'
fs.mkdirSync(root+'screens',{recursive:true})
const binary=await browser.newContext({viewport:{width:1440,height:1024},acceptDownloads:true,
  permissions:['clipboard-write','clipboard-read']})
async function open(context=binary){
 const page=await context.newPage()
 page.setDefaultTimeout(15000)
 page.on('pageerror',e=>report.errors.push('Page '+e.message.slice(0,500)))
 page.on('console',e=>{
  if(e.type()==='error' && !e.text().includes('ERR_BLOCKED_BY_CLIENT'))report.errors.push('Console '+e.text().slice(0,300))
 })
 page.on('response',r=>{
  if(r.status()>=400&&!r.url().includes('/_vercel/'))report.errors.push(r.status()+' '+r.url())
 })
 await page.route('**/*',r=>{
  const u=new URL(r.request().url())
  if(u.origin===base||['blob:','data:'].includes(u.protocol)){
   if(u.pathname.startsWith('/_vercel/'))return r.fulfill({status:204})
   return r.continue()
  }
  report.external.push(u.origin)
  return r.abort('blockedbyclient')
 })
 await page.addInitScript(()=>{
  window.violations=[]
  window.addEventListener('securitypolicyviolation',e=>window.violations.push([e.violatedDirective,e.blockedURI]))
 })
 return page
}
let page=await open()
const loc=selector=>page.locator(selector)
const click=selector=>loc(selector).click()
const txt=selector=>loc(selector).innerText()
async function ready(slug){
 await loc('[data-ready=yes] #scene').waitFor()
 await page.evaluate(()=>document.fonts.ready)
 await loc('#scene').scrollIntoViewIfNeeded()
 // A 320 px viewport legitimately has a drawing surface below 300 px.
 // Require an actual drawing at the correct backing resolution on both axes.
 await page.waitForFunction(()=>{
  const c=document.querySelector('#scene'),ratio=Math.min(2.2,devicePixelRatio)
  return c.clientWidth>0&&c.clientHeight>0&&Math.abs(c.width-c.clientWidth*ratio)<=1&&Math.abs(c.height-c.clientHeight*ratio)<=1
 })
 assert.deepEqual(await page.evaluate(()=>window.violations),[],slug+' CSP')
 assert.equal(await loc('link[rel=canonical]').evaluate(a=>new URL(a.href).pathname),prefix+'/'+slug)
 assert.equal(await loc('.ao-equation math').count(),1,slug+' MathML')
 assert.equal(await loc('.ao .katex-error').count(),0)
 assert.equal(await loc('.ao #chapters a').count(),10)
 assert.equal(await loc('.ao [aria-current=page]').count(),1)
}
async function visit(slug,query=''){
 const res=await page.goto(base+prefix+(slug?'/'+slug:'')+query,{timeout:120000,waitUntil:'domcontentloaded'})
 assert.equal(res.status(),200,slug)
 if(slug)await ready(slug)
 else {
  await page.waitForLoadState('load',{timeout:120000})
  await page.evaluate(()=>document.fonts.ready)
 }
}
async function state(){
 const data=await page.evaluate(()=>{
  const $=id=>document.getElementById(id)
  return {a:+$('A').value,b:+$('B').value,p:+$('prime')?.value||null,step:+$('scrub').value,
   labels:$('result').textContent,description:$('text').innerText,stats:$('stats').innerText,
   modes:Object.fromEntries([...$('settings').querySelectorAll('[aria-pressed=true]')].map(el=>[el.dataset.key,+el.dataset.val]))}
 })
 assert.doesNotMatch(JSON.stringify(data),/NaN|Infinity|undefined|\[object Object\]/)
 return data
}
async function capture(name,selector){
 const path=screens+name+'.png'
 if(selector)await loc(selector).screenshot({path,animations:'disabled'})
 else await page.screenshot({path,animations:'disabled'})
}
async function input(selector,value){
 await loc(selector).fill(String(value))
 await loc(selector).press('Enter')
}
const frame=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
const canvasKey=key=>loc('#scene').press(key)
async function ordered(){
 for(const slug of slugs){
  await visit(slug)
  const initial=await state()
  const evidence={slug,initial,buttons:[],ranges:[],speed:false}
  report.tests.push(evidence)
  console.log('controls',slug,initial.labels)
  // Use the visible event handlers, even for controls created by another mode.
  const covered=await page.evaluate(()=>{
   const $=id=>document.getElementById(id)
   const seen=new Set(),ranges=new Map(),errors=[]
   let primes=0,transitions=0
   const verify=()=>{
    transitions++
    if(/NaN|Infinity|undefined|\[object Object\]/.test($('stats').innerText+$('result').textContent))errors.push($('result').textContent)
    if($('scrub').valueAsNumber>+$('scrub').max)errors.push('range')
   }
   const options=()=>{
    for(const range of $('settings').querySelectorAll('[data-range]')){
     const {min,max,step}=range
     for(let n=+min;n<=+max;n+=+step){
      range.value=n
      range.dispatchEvent(new Event('input',{bubbles:true}))
      verify()
     }
     ranges.set(range.dataset.range,[min,max,step])
    }
    if($('prime'))for(const q of [...$('prime').options].map(o=>o.value)){
     $('prime').value=q
     $('prime').dispatchEvent(new Event('change',{bubbles:true}))
     if($('prime').value!==q)errors.push('prime '+q)
     primes++
     verify()
    }
    for(let step=+$('scrub').min;step<=+$('scrub').max;step++){
     $('scrub').value=step
     $('scrub').dispatchEvent(new Event('input',{bubbles:true}))
     verify()
    }
   }
   const visit=()=>{
    const keys=[...$('settings').querySelectorAll('[data-key]')].reverse().map(el=>[el.dataset.key,el.dataset.val])
    for(const [key,value] of keys){
     const selector='[data-key="'+key+'"][data-val="'+value+'"]'
     if(seen.has(selector))continue
     const button=$('settings').querySelector(selector)
     if(!button)continue
     seen.add(selector)
     button.click()
     const next=$('settings').querySelector(selector)
     if(!next||next.getAttribute('aria-pressed')!=='true')errors.push(selector)
     verify()
     options()
     visit()
    }
   }
   options()
   visit()
   $('restart').click()
   return {buttons:[...seen],ranges:Object.fromEntries(ranges),primes,transitions,errors}
  })
  Object.assign(evidence,covered)
  const expected=[16,11,7,2,2,2,5,4,2,4][slugs.indexOf(slug)]
  assert.equal(covered.buttons.length,expected,'all modes '+slug)
  assert.deepEqual(covered.errors,[])
  assert.deepEqual(await state(),initial,'restart '+slug)
  await click('#example')
  const preset=await state()
  assert.notDeepEqual(preset,initial,'example '+slug)
  evidence.preset=preset
  await click('#example')
  assert.deepEqual(await state(),initial,'reset '+slug)
  await click('#help')
  await loc('#info[open] #go').waitFor()
  assert((await txt('#story')).length>300)
  await page.keyboard.press('Escape')
  assert(await loc('#help').evaluate(el=>document.activeElement===el))
  await click('#trace')
  assert((await txt('#info')).includes('Follow '+initial.a))
  await click('#close')
  await click('#swap')
  assert.equal((await state()).a,initial.b)
  await input('#A','0')
  assert.equal((await state()).a,initial.b)
  await input('#B','10000')
  assert.equal((await state()).b,initial.a)
  await input('#A',9999)
  await input('#B',1)
  assert.equal((await state()).a,9999)
  await click('#restart')
  await canvasKey('ArrowLeft')
  assert.notEqual((await state()).step,initial.step)
  await canvasKey('ArrowRight')
  assert.equal((await state()).step,initial.step)
  await click('#prev')
  await click('#step')
  assert.equal((await state()).step,initial.step)
  await click('#restart')
  await loc('#speed').selectOption('4')
  await click('#play')
  await page.waitForFunction(()=>document.querySelector('#play').innerText.includes('Pause'))
  const began=(await state()).step
  await page.waitForFunction(prev=>+document.querySelector('#scrub').value!==prev,began)
  if((await txt('#play')).includes('Pause'))await click('#play')
  evidence.speed=true
  await click('#restart')
  await click('#in')
  await canvasKey('Shift+ArrowRight')
  await canvasKey('a')
  await click('#out')
  await click('#reset')
  await click('#inspector summary')
  await page.waitForFunction(()=>document.querySelector('#labels').innerText.length>3)
  assert((await txt('#labels')).length>3)
  if(await loc('#browse').isVisible()){
   if(await loc('#nextPoint').isEnabled()){
    await click('#nextPoint')
    await click('#backPoint')
   }
   evidence.inspector=await txt('#point')
  }
  if(slug==='tensors'){
   evidence.tensorReadings=[]
   for(const cut of [0,1,2,3]){
    await click('[data-key=cut][data-val="'+cut+'"]')
    const counts=cut===3?'1, 1, 1, 1, 1, 1, 1, 1':'1, 1, 1, 1, 2, 2'
    if(cut)await page.waitForFunction(c=>document.getElementById('labels').textContent.includes('sorted row counts '+c),counts)
    for(const side of ['Left','Right']){
     await loc('#find').fill(side)
     const description=side+(cut?' · sorted cut '+cut:' · nonzero entry')
     await page.waitForFunction(q=>document.getElementById('point').textContent.includes(q),description)
     const value=await txt('#point')
     assert.match(value,/1 \/ 8/)
     evidence.tensorReadings.push(value)
    }
   }
  }
  await click('#inspector summary')
  assert.deepEqual(await page.evaluate(()=>window.violations),[])
 }
}
async function plates(){
 for(const [file,{state:s,step}] of Object.entries(props)){
  const slug=slugs[s.scene],id=file.slice(0,2)
  await visit(slug,'?plate='+id)
  const current=await state()
  assert.equal(current.a,s.a);assert.equal(current.b,s.b);assert.equal(current.step,step)
  for(const [key,val] of Object.entries(current.modes))assert.equal(val,s[key],file+'/'+key)
  if(current.p)assert.equal(current.p,s.p)
  await frame()
  const pixels=await page.evaluate(()=>{
   const c=document.getElementById('scene'),ctx=c.getContext('2d')
   const values=ctx.getImageData(0,0,c.width,c.height).data
   let count=0
   for(let i=0;i<values.length;i+=4)if(values[i]>110||values[i+1]>140)count++
   return count
  })
  assert(pixels>100,file)
  console.log(file,current.labels)
  report.tests.push({file,current,pixels})
  if(['05','06','07','10','12','14','16','18','19','21'].includes(id))await capture(file,'.ao-stage')
 }
}
try {
 if(opt==='instruments')await ordered()
 else if(opt==='plates')await plates()
 else if(opt==='journey')await journey()
 else if(opt==='layout')await layout()
 else if(opt==='access')await access()
 else throw Error('Use instruments, plates, journey, access or layout')
 assert.deepEqual(report.errors,[])
 assert.deepEqual(report.external,[])
 report.passed=true
} finally {
 fs.writeFileSync(root+(dev?'dev-':'production-')+opt+'.json',JSON.stringify(report,null,2)+'\n')
 await browser.close()
}

async function journey(){
 const note=(test,value=true)=>{console.log(test,value);report.tests.push({test,value})}
 await visit('')
 const movie=await loc('#tour video').evaluate(async v=>{
  v.muted=true
  await v.play()
  await new Promise((resolve,reject)=>{
   v.addEventListener('timeupdate',()=>{if(v.currentTime>.1)resolve()})
   v.addEventListener('error',()=>reject(Error('video playback')))
  })
  v.pause()
  return [v.videoWidth,v.videoHeight,v.duration]
 })
 assert.deepEqual(movie,[1600,900,75])
 note('film',movie)
 await click('#plates details summary')
 assert.equal(await loc('.ao-prints figure').count(),21)
 // Lazy images need a turn in the viewport. Scrolling the entire gallery
 // synchronously leaves only its final row eligible to load.
 const illustrations=await loc('.ao img').all()
 for(const im of illustrations){
  await im.scrollIntoViewIfNeeded()
  await im.evaluate(img=>Promise.race([
   img.decode(),
   new Promise((_,reject)=>setTimeout(()=>reject(Error('Cannot decode '+img.src)),10000))
  ]))
  assert(await im.evaluate(img=>img.complete&&img.naturalWidth>0))
 }
 assert(illustrations.length>=21)
 note('illustrations',illustrations.length)
 await visit('residues')
 await loc('#scrub').press('ArrowLeft')
 assert.equal((await state()).step,4)
 await click('[data-scene="5"]')
 await ready('rotation')
 const rotation=await state()
 assert.equal(rotation.step,4)
 assert.equal(rotation.a,13)
 note('carried depth and integer',rotation.labels)
 await input('#A',12)
 await click('#trace')
 await click('#story [data-p="3"]')
 await page.waitForFunction(()=>document.getElementById('prime')?.value==='3')
 await ready('rotation')
 assert.equal((await state()).p,3)
 await click('#help')
 assert((await txt('#story code')).includes('Half squared chord'))
 await click('#go')
 await page.waitForURL('**/image?*')
 await ready('image')
 assert.equal((await state()).a,12)
 note('Follow A, exact vector and connected experiment')
 await input('#B',5)
 await click('[data-key=visible][data-val="2"]')
 await click('[data-key=stripe][data-val="1"]')
 await loc('#prime').selectOption('2')
 await loc('[data-range=k]').press('Home')
 await loc('[data-range=k]').press('ArrowRight')
 assert.equal((await state()).labels,'Index 4 · overlap 1 / 1')
 await click('#in')
 await loc('#scene').scrollIntoViewIfNeeded()
 let box=await loc('#scene').boundingBox()
 const x=box.x+box.width/2,y=box.y+box.height/2
 const drag=async()=>{
  await page.mouse.move(x,y);await page.mouse.down()
  await page.mouse.move(x+100,y+23,{steps:3});await page.mouse.up()
 }
 for(let i=0;i<9;i++)await drag()
 await click('#pan')
 await drag()
 await frame()
 const before=await state()
 const readLink=async()=>{
  await click('#share')
  await page.waitForFunction(()=>!document.querySelector('#toast').hidden)
  return new URL(await page.evaluate(()=>navigator.clipboard.readText()))
 }
 const shared=await readLink()
 assert.equal(shared.origin,base)
 assert.equal(shared.pathname,prefix+'/image')
 assert(+shared.searchParams.get('yaw')>6.29)
 assert(+shared.searchParams.get('panX')>0)
 await visit('image',shared.search)
 assert.deepEqual(await state(),before)
 assert.equal((await readLink()).href,shared.href)
 note('round trip including tilted view',shared.search)
 await click('#restart')
 await click('#full')
 await page.waitForFunction(()=>!!document.fullscreenElement)
 await click('#full')
 await page.waitForFunction(()=>!document.fullscreenElement)
 note('fullscreen and exit')
 const downloading=page.waitForEvent('download')
 await click('#save')
 const download=await downloading
 const data=fs.readFileSync(await download.path())
 assert.equal(data.subarray(1,4).toString(),'PNG')
 assert.equal(data.readUInt32BE(16),2400);assert.equal(data.readUInt32BE(20),1800)
 note('export',download.suggestedFilename())
 await download.delete()
 await visit('image','?a=-9&b=99999&p=4&k=1.2&plate=18&stripe=999&step=NaN&yaw=Infinity&visible=%3Cscript%3E&constructor=1')
 assert.equal((await state()).labels,'Index 12 · overlap 1 / 3')
 await visit('residues','?a=1&b=1&p=9973&h=3&res=1')
 assert.equal((await state()).p,2)
 await click('[data-key=res][data-val="0"]')
 await loc('#scrub').press('Home')
 assert.equal((await state()).step,0)
 await click('[data-key=res][data-val="3"]')
 assert.match((await state()).labels,/2 ≡ 0/)
 await visit('motion','?a=1&b=1&vel=0')
 assert(await loc('#play').isDisabled())
 await click('[data-key=vel][data-val="2"]')
 assert.match((await state()).labels,/Radical so far 2/)
 await visit('rotation','?a=9973&b=9999&p=9973&k=12')
 assert.equal((await state()).step,12)
 assert.match((await state()).labels,/image length 11/)
 await visit('marks','?curve=1&read=1&count=36&a=739')
 assert.match((await state()).labels,/^1 candidate/)
 await visit('tensors','?a=1&b=9999&turn=8')
 assert.match((await state()).labels,/150°/)
 note('URL guard, zero-depth, zero-direction, extreme and fixed cases')
 await visit('divisors')
 await click('#inspector summary')
 await loc('#find').fill('30 =')
 await page.waitForFunction(()=>document.querySelector('#point').innerText.includes('30 ='))
 await click('#usePoint')
 assert.equal((await state()).a,30)
 await click('#inspector summary')
 await click('#restart')
 await frame()
 const start=await loc('#scene').boundingBox()
 await page.mouse.click(start.x+start.width/2,start.y+start.height*526/640)
 await page.waitForFunction(()=>document.getElementById('A').value==='1')
 note('point activation by search and pointer')
 await click('#restart')
 await loc('#scene').focus()
 await canvasKey('Space')
 await page.waitForFunction(()=>document.querySelector('#play').textContent.includes('Pause'))
 await click('[data-key=a][data-val="12"]')
 assert.match(await txt('#play'),/Play/)
 await loc('#scrub').press('Home')
 for(let i=0;i<4;i++){await frame();await capture('sequence-'+i,'#scene');if(i<3)await click('#step')}
 note('keyboard playback, interrupt and four steps')
 const cdp=await page.context().newCDPSession(page)
 const snapshot=async()=>{
  await cdp.send('HeapProfiler.collectGarbage')
  return {...await cdp.send('Memory.getDOMCounters'),bytes:(await cdp.send('Runtime.getHeapUsage')).usedSize}
 }
 const readings=[]
 for(let i=0;i<4;i++){
  await page.evaluate(()=>{
   const $=id=>document.getElementById(id)
   for(let i=0;i<120;i++){
    $('A').value=String(1+i*71)
    $('A').dispatchEvent(new Event('change',{bubbles:true}))
    $('step').click()
   }
   $('restart').click()
  })
  await frame()
  readings.push(await snapshot())
 }
 assert(readings[3].nodes<readings[0].nodes+200)
 assert(readings[3].jsEventListeners<readings[0].jsEventListeners+100)
 note('480 rapid input and step changes with garbage collection',readings)
 const touch=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,reducedMotion:'reduce'})
 page=await open(touch)
 await visit('image')
 await loc('#scene').scrollIntoViewIfNeeded()
 const tap=await loc('#scene').boundingBox()
 await page.touchscreen.tap(tap.x+tap.width/2,tap.y+tap.height*305/640)
 await loc('#toast').waitFor()
 assert.match(await txt('#toast'),/\(0, 0\)/)
 await loc('#in').tap()
 await loc('#pan').tap()
 await loc('#step').tap()
 assert.equal((await state()).step,1)
 await loc('#trace').tap()
 await loc('#info[open]').waitFor()
 await capture('follow-mobile')
 await loc('#close').tap()
 note('touch controls, point reading and reduced motion')
 await visit('residues')
 const stationary=()=>loc('#scene').evaluate(c=>c.toDataURL())
 const first=await stationary()
 await page.waitForTimeout(400)
 assert((await stationary())===first)
 await loc('#speed').selectOption('4')
 const depthBefore=(await state()).step
 await loc('#play').tap()
 await page.waitForFunction(k=>+document.getElementById('scrub').value===k+1,depthBefore)
 await loc('#play').tap()
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
 await page.setViewportSize({width:667,height:375})
 await loc('#scene').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
 await frame()
 const canvas=await loc('#scene').boundingBox()
 assert(canvas.x>=44&&canvas.height<=375*.73)
 assert(canvas.y>=64&&canvas.y+canvas.height<=375)
 const protocol=await touch.newCDPSession(page)
 const beforeSwipe=await page.evaluate(()=>scrollY)
 const swipe=(type,y)=>protocol.send('Input.dispatchTouchEvent',{type,touchPoints:y?[{x:canvas.x-23,y}]:[]})
 await swipe('touchStart',280)
 for(const y of [260,240,220,200,180,160])await swipe('touchMove',y)
 await swipe('touchEnd')
 await page.waitForFunction(top=>scrollY>top+32,beforeSwipe)
 note('landscape scroll beside touch drawing',canvas)
 await touch.close()
 note('static at rest and explicit reduced-motion playback')
 const plain=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:710}})
 page=await open(plain)
 for(const slug of slugs){
  const res=await page.goto(base+prefix+'/'+slug,{waitUntil:'domcontentloaded',timeout:60000})
  assert.equal(res.status(),200)
  await loc('.ao-still img').waitFor()
  assert(await loc('.ao-workspace').isHidden())
  assert.equal(await loc('.ao math').count(),1)
  assert((await loc('#sources li').count())>1)
 }
 note('static plates with navigation, formulas and sources',slugs.length)
 await plain.close()
}


// 1,440 × 1,024 device pixels at twice the ordinary scale. Also exercise
// visual-viewport magnification independently from CSS-pixel reflow.
async function access(){
 const magnified=await browser.newContext({viewport:{width:720,height:512},deviceScaleFactor:2,reducedMotion:'reduce'})
 page=await open(magnified)
 const session=await magnified.newCDPSession(page)
 await session.send('Accessibility.enable')
 for(const slug of slugs){
  await visit(slug)
  await canvasKey('Tab')
  assert(await loc('#play').evaluate(e=>e===document.activeElement))
  const {nodes}=await session.send('Accessibility.getFullAXTree')
  const controls=nodes.filter(n=>!n.ignored&&['button','spinbutton','combobox','slider','Canvas','DisclosureTriangle'].includes(n.role.value))
  assert(controls.length>=22)
  assert.deepEqual(controls.filter(n=>!n.name?.value.trim()).map(n=>n.role.value),[])
  assert(controls.some(n=>n.role.value==='Canvas'&&n.description?.value?.length>40))
  assert(controls.some(n=>n.name.value==='Observation step'))
  const metrics=await page.evaluate(()=>{
   const rgb=css=>css.match(/[0-9.]+/g).map(Number)
   const lum=triple=>triple.slice(0,3).reduce((sum,value,i)=>{
    const v=value/255
    return sum+([.2126,.7152,.0722][i])*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
   },0)
   const contrasts=[]
   for(const e of document.querySelectorAll('.ao-engine button:not(:disabled),.ao-engine select,.ao-engine input[type=number],#result,#plate,#point')){
    if(!e.getClientRects().length)continue
    let q=e,bg
    while(q){
     const color=rgb(getComputedStyle(q).backgroundColor)
     if(color.length===3||color[3]===1){bg=color;break}
     q=q.parentElement
    }
    if(!bg)continue
    const a=lum(bg),b=lum(rgb(getComputedStyle(e).color))
    contrasts.push((Math.max(a,b)+.05)/(Math.min(a,b)+.05))
   }
   const focus=getComputedStyle(document.activeElement)
   return {overflow:document.body.scrollWidth-innerWidth,focus:focus.outlineStyle,outline:parseFloat(focus.outlineWidth),
    comparisons:contrasts.length,lowestTextContrast:+Math.min(...contrasts).toFixed(2)}
  })
  assert(metrics.overflow<=1&&metrics.focus!=='none'&&metrics.outline>=2)
  assert(metrics.comparisons>=12&&metrics.lowestTextContrast>=4.5)
  await session.send('Emulation.setPageScaleFactor',{pageScaleFactor:2})
  await page.waitForFunction(()=>visualViewport.scale>=1.99)
  const pinch=await page.evaluate(()=>[visualViewport.scale,visualViewport.width,devicePixelRatio])
  assert(pinch[1]<=361&&pinch[2]===2)
  await session.send('Emulation.setPageScaleFactor',{pageScaleFactor:1})
  report.tests.push({slug,accessibleControls:controls.length,pinch,...metrics})
  console.log('accessible',slug,controls.length,metrics.lowestTextContrast)
 }
 await magnified.close()
}

async function layout() {
 const dimensions=[[1920,1080],[1440,1024],[1280,800],[981,740],[844,390],[667,375],[768,1024],[740,760],[390,844],[320,710]]
 for(const slug of ['',...slugs]){
  console.log('layout',slug||'landing')
  await visit(slug)
  await page.evaluate(async()=>{for(const im of document.querySelectorAll('.ao img'))if(!im.closest('details')){im.scrollIntoView({behavior:'instant',block:'center'});await im.decode()}})
  for(const [width,height] of dimensions){
   await page.setViewportSize({width,height})
   await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
   await frame()
   const metrics=await page.evaluate(()=>{
    const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
    const equation=q('.ao-equation'),canvas=q('#scene')
    const bounds=el=>[el.getBoundingClientRect().left,el.getBoundingClientRect().right].map(Math.round)
    const problems=[]
    for(const el of all('.ao a,.ao button,.ao input,.ao select,.ao summary,.ao canvas,.ao h1,.ao h2,.ao h3,.ao #plate,.ao #result')){
     if(!el.getClientRects().length)continue
     const [x,end]=bounds(el)
     if(x< -1||end>innerWidth+1)problems.push([el.id||el.innerText,x,end])
    }
    return {body:document.body.scrollWidth,problems,
      formulaSpill:equation?equation.scrollWidth-equation.clientWidth:0,
      canvas:canvas?[canvas.clientWidth,canvas.clientHeight,canvas.width,canvas.height]:null,
      minControl:Math.min(...all('.ao button,.ao select').filter(el=>el.getClientRects().length).map(el=>el.clientHeight))||null,
      scripts:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script').reduce((sum,r)=>sum+r.decodedBodySize,0)}
   })
   report.tests.push({slug:slug||'entry',width,height,...metrics})
   assert(metrics.body<=width+1,slug+' page scroll '+width)
   assert.deepEqual(metrics.problems,[],slug+' controls '+width)
   assert(metrics.formulaSpill<=1,slug+' formula '+width)
   if(slug){
    assert(metrics.minControl>=36)
    if(height<=500)assert(metrics.canvas[0]<=width-88&&metrics.canvas[1]<=Math.ceil(.72*height))
    await loc('#scene').scrollIntoViewIfNeeded()
    await page.waitForFunction(()=>{const c=document.querySelector('#scene');return Math.abs(c.width-c.clientWidth*devicePixelRatio)<=1})
    await frame()
    if([1440,390,320].includes(width)){
     await loc('#scene').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
     await frame()
     await capture(slug+'-'+width)
    }
    if([1920,1280,768,844].includes(width)&&['marks','flags','rotation'].includes(slug)){
     await loc('#scene').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}))
     await frame()
     if(width===844){
      const area=await loc('#scene').boundingBox()
      assert(area.y>=64&&area.y+area.height<=height)
     }
     await capture(slug+'-'+width)
    }
   }else if([1440,390,320,1920,768].includes(width))await capture('entry-'+width)
  }
  if(slug){
   await click('#help')
   await loc('#info[open]').waitFor()
   await frame()
   const overflow=await loc('#info').evaluate(el=>el.scrollWidth-el.clientWidth)
   assert(overflow<2,slug+' dialog overflow')
   await page.keyboard.press('Escape')
   await click('#trace')
   await loc('#info[open]').waitFor()
   assert(await loc('#info').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
   await click('#close')
   await click('#inspector summary')
   await page.waitForFunction(()=>document.querySelector('#labels').innerText.length>3)
   assert(await page.evaluate(()=>document.body.scrollWidth<=innerWidth+1))
  }
 }
}
