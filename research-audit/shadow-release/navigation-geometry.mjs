/** Compare the live header hit targets on either side of each responsive breakpoint.
 * The script-free books place a native details element alongside the bar.
 * Ordinary articles have a React menu. Test both shells and both input paths. */
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin='http://127.0.0.1:3218'
const out=new URL('navigation-geometry.json',import.meta.url)
const report={build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),checks:[],errors:[]}
const save=()=>fs.writeFileSync(out,JSON.stringify(report,null,1)+'\n')
const testCases=[
 ['reflective-mathematics/section-6-7','Statements and proofs'],
 ['reflective-mathematics/section-2-1','Definitions'],
 ['reflective-mathematics/section-4-9','Statements and proofs'],
 ['common-arithmetic-integers/section-1',null],
 ['sounding-the-source/section-9','Statements and proofs'],
 ['arithmetic-spectral-bridge/section-6','Statements and proofs'],
 ['heat-ratio-law/section-3','Statements and proofs'],
 ['two-geometries/section-7','Statements and proofs'],
 ['reflective-mathematics/abstract',null],
 ['sounding-the-source/abstract',null],
]
const widths=[320,360,390,640,768,820,1023,1024,1100,1200,1279,1280,1320,1366,1407,1408,1440,1920]
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,
 args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const controls='.ed-reader>header>details:not(.ed-arguments)>summary,.ed-reader>header .ed-arguments>summary'
function measure({width,controls}){
 const main=document.querySelector('.site-header')
 const shown=el=>el.getBoundingClientRect().width>0
 const header=[...main.querySelectorAll('.site-brand,.site-nav-group>button,.site-menu-toggle,.site-menu-fallback>summary')].filter(shown)
 const summaries=[...document.querySelectorAll(controls)].filter(shown)
 const problems=[]
 const detail=el=>el.innerText.trim().replace(/\s+/g,' ')
 const checkGroup=(elements,hit)=>{
  let gap=1e5
  for(const [i,el]of elements.entries()){
   const rect=el.getBoundingClientRect()
   if(rect.left< -1 || rect.right>width+1 || rect.height<20)problems.push(['bounds',detail(el)])
   if(el.scrollWidth>el.clientWidth+2)problems.push(['content exceeds width',detail(el)])
   if(hit){
    const target=document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2)
    if(!el.contains(target))problems.push(['covered',detail(el),target?.tagName])
   }
   for(const other of elements.slice(i+1)){
    const b=other.getBoundingClientRect()
    const distance=Math.max(rect.left-b.right,b.left-rect.right,rect.top-b.bottom,b.top-rect.bottom)
    if(distance< -0.5)problems.push(['intersection',detail(el),detail(other)])
    gap=Math.min(gap,distance)
   }
  }
  return elements.length>1?Math.floor(gap*10)/10:null
 }
 if(document.documentElement.scrollWidth>width+1)problems.push(['page width',document.documentElement.scrollWidth])
 if(header.length<2)problems.push(['no menu'])
 if(width>=1024&&!header.some(e=>e.matches('.site-nav-group>button')))problems.push(['nav missing'])
 const menu=header.find(e=>e.matches('.site-menu-toggle'))
 const group=header.filter(e=>e.matches('.site-nav-group>button')).at(-1)
 const menuGap=menu&&group?Math.floor(menu.getBoundingClientRect().left-group.getBoundingClientRect().right):null
 return {navGap:checkGroup(header,true),menuGap,summaryGap:checkGroup(summaries,false),labels:summaries.map(detail),problems}
}
async function activate(page,selector,keyboard){
 const button=page.locator(selector)
 await button.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
 await button.click({trial:true})
 const wasOpen=await button.evaluate(e=>e.parentElement.open)
 if(keyboard){await button.focus();await page.keyboard.press('Enter')}
 else await button.click()
 assert.equal(await button.evaluate(e=>e.parentElement.open),!wasOpen,selector)
}
async function both(page,hasGuide,width){
 const contents=controls.split(',')[0],guide=controls.split(',')[1]
 await activate(page,contents,false)
 if(hasGuide){
  await activate(page,guide,true)
  assert.equal(await page.locator('.ed-reader>header details[open]').count()>=2,true)
  assert(await page.locator('.ed-arguments nav a').first().isVisible())
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await activate(page,contents,true)
  await activate(page,guide,false)
 }else await activate(page,contents,true)
 await page.mouse.move(width-1,500)
 await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
}
const shot='tmp/shadow-browser/'
fs.mkdirSync(shot,{recursive:true})
try{
 for(const [i,[path,label]]of testCases.entries()){
  const streamed=/^(reflective-mathematics|common-arithmetic-integers)/.test(path)
  const js=i===4?[true,false]:[!streamed]
  for(const enabled of js){
   const page=await browser.newPage({viewport:{width:1280,height:900},javaScriptEnabled:enabled,reducedMotion:'reduce'})
   page.setDefaultTimeout(12000)
   await page.route('**/*',r=>r.request().url()===origin+'/_vercel/insights/script.js'?
    r.fulfill({status:204,contentType:'application/javascript'}):r.request().url().startsWith(origin+'/')?r.continue():r.abort())
   page.on('pageerror',e=>report.errors.push([path,String(e).slice(0,200)]))
   page.on('response',r=>{if(r.status()>=400)report.errors.push([path,r.status(),r.url().slice(origin.length)])})
   try{
    const res=await page.goto(origin+'/research/'+path,{waitUntil:'load',timeout:100000})
    assert.equal(res.status(),200)
    await page.evaluate(()=>document.fonts.ready)
    for(const width of widths){
     await page.setViewportSize({width,height:900})
     await page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))
     const {problems,labels,...geometry}=await page.evaluate(measure,{width,controls})
     const expected=[path.startsWith('common-arithmetic-integers/')?'Contents and page references (279 sections)':'Contents and page references',...(label?[label]:[])]
     if(labels.join('|')!==expected.join('|'))problems.push(['unexpected summary',labels])
     const row={path,js:enabled,width,...geometry}
     if([320,390,1024,1279,1280,1407,1408,1920].includes(width)){
      if(i===0&&[390,1024,1280,1408].includes(width))await page.screenshot({path:shot+'reader-'+width+'.png',animations:'disabled'})
      await both(page,!!label,width)
      row.opened=true
      if(streamed&&width<1408){
       await activate(page,'.rv-menu-summary',false)
       assert(await page.locator('.rv-menu-details nav a').first().isVisible())
       await activate(page,'.rv-menu-summary',true)
       row.nativeMenu=true
      }
      if(!streamed&&!enabled&&width<1024){
       await activate(page,'.site-menu-fallback>summary',true)
       assert(await page.locator('.site-menu-fallback nav a').first().isVisible())
       await activate(page,'.site-menu-fallback>summary',false)
       row.fallbackMenu=true
      }
      if(enabled&&[320,1024,1280].includes(width)){
       await page.locator('button.site-menu-toggle').click()
       await page.locator('#mobile-menu a').first().waitFor({state:'visible'})
       await page.waitForFunction(()=>document.querySelector('#main')?.inert)
       await page.keyboard.press('Escape')
       await page.waitForFunction(()=>!document.querySelector('#main').inert&&document.activeElement.matches('.site-menu-toggle'))
       row.menuFocus=true
      }
      if(width>=1024){
       const button=page.locator('.site-nav-group>button').last()
       await page.mouse.move(1,800)
       await button.focus()
       await page.keyboard.press('Enter')
       assert(await page.locator('.site-nav-group:last-child ul:popover-open a').first().isVisible())
       await page.keyboard.press('Escape')
       row.drawer=true
      }
     }
     if(problems.length)report.errors.push([path,width,problems])
     report.checks.push(row)
    }
   }catch(e){report.errors.push([path,page.viewportSize().width,String(e).slice(0,650)])}
   finally{await page.close();save()}
  }
  console.log(path,report.checks.length,'width checks',report.errors.length,'issues')
 }
}finally{save();await browser.close()}
console.log(report.checks.filter(r=>r.opened).length,'paired interactions',
 report.checks.filter(r=>r.nativeMenu).length,'native menus',report.checks.filter(r=>r.drawer).length,'desktop drawers')
console.log(report.checks.filter(r=>r.fallbackMenu).length,'fallback menus',
 report.checks.filter(r=>r.menuFocus).length,'close and restore focus checks')
if(report.errors.length){console.log(report.errors.slice(0,4));process.exitCode=1}
