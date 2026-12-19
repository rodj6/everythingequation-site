/** Live Paper V glyph, local scrolling, chapter selection and search samples. */
import {createRequire} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(origin,/^http:\/\/127\.0\.0\.1:\d+$/)
const id='common-arithmetic-integers'
const root='/research/'+id+'/'
const read=file=>JSON.parse(fs.readFileSync(file,'utf8'))
const replay=read('research-audit/iv-vi/render-check.json').papers[id]
const report={views:[],search:[],errors:[]}
const repeat=process.argv.includes('--repeat')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN})
try{
 const page=await browser.newPage({reducedMotion:'reduce',hasTouch:true,viewport:{width:390,height:860}})
 page.setDefaultTimeout(150000)
 await page.route('**/*',r=>{
  const url=r.request().url()
  if(url.startsWith(origin+'/_vercel/'))return r.fulfill({status:204,body:''})
  return url.startsWith(origin+'/')?r.continue():r.abort()
 })
 page.on('response',r=>{if(r.status()>=400)report.errors.push([r.url(),r.status()])})
 page.on('pageerror',e=>report.errors.push(e.message))
 const chapters=[]
 page.on('request',r=>{if(r.url().startsWith(origin+root))chapters.push(r.url())})
 for(const [slug,row] of Object.entries(replay.units)){
  if(!row.scriptCommands)continue
  const url=origin+root+slug
  chapters.length=0
  await page.goto(url,{waitUntil:'load'})
  await page.evaluate(()=>document.fonts.ready)
  for(const width of [390,1366]){
   await page.setViewportSize({width,height:860})
   const stats=await page.evaluate(()=>{
    const glyphs=[...document.querySelectorAll('.ed-reader .katex .mathscr')]
    const fonts=[...new Set(glyphs.map(el=>getComputedStyle(el).fontFamily))]
    const oversized=[...document.querySelectorAll('.ed-text p,.ed-text li,.ed-text h4,.ed-text .edition-formula')].filter(e=>e.scrollWidth>e.clientWidth+2&&!['auto','scroll'].includes(getComputedStyle(e).overflowX))
    return {fonts,count:glyphs.length,loaded:document.fonts.check('20px KaTeX_Caligraphic'),overflow:document.documentElement.scrollWidth-innerWidth,oversized:oversized.length}
   })
   report.views.push({slug,width,...stats})
   if(!stats.loaded||!stats.count||stats.overflow>1||stats.oversized||stats.fonts.join()!=='KaTeX_Caligraphic')report.errors.push([slug,width,stats])
   if(!repeat&&slug==='section-13'&&width===390){
    await page.locator('.ed-text .katex .mathscr').first().evaluate(e=>e.scrollIntoView({block:'center'}))
    await page.screenshot({path:'research-audit/iv-vi/views/script-390.png',caret:'initial'})
   }
  }
  assert.deepEqual(chapters,[url])
  console.log(slug,report.errors.length,'issues')
 }
 await page.setViewportSize({width:390,height:860})
 await page.goto(origin+root+'section-3')
 const toggle=page.locator('.ed-reader header details summary').first()
 await toggle.focus()
 await page.keyboard.press('Enter')
 const toc=page.locator('.ed-reader header details').first()
 assert.ok(await toc.evaluate(n=>n.open))
 assert.equal(await toc.locator('.ed-contents a').count(),279)
 const target=toc.locator('a[href$="/references"]')
 const group=target.locator('xpath=ancestor::details[1]')
 if(!await group.evaluate(n=>n.open))await group.locator('summary').first().tap()
 await target.tap()
 await page.waitForURL(origin+root+'references')
 assert.equal(await page.locator('.ed-reader h1').innerText(),'References')
 report.navigation='Keyboard contents toggle, 279 links, touch group and final bibliography'
 await page.setViewportSize({width:1440,height:900})
 await page.goto(origin+'/atlas')
 await page.locator('.atlas-tool.is-search').first().click()
 const input=page.locator('.atlas-search input')
 for(const p of read('content/research-editions/catalog.json').filter(p=>Object.hasOwn(read('research-audit/iv-vi/render-check.json').papers,p.id))){
  const begin=performance.now()
  await input.fill(p.doi||p.headline)
  await page.locator('.atlas-search [role=option]').filter({hasText:p.headline}).first().waitFor({state:'visible'})
  report.search.push({id:p.id,fillToMatchMs:Math.round(performance.now()-begin)})
 }
 assert.equal(report.search.length,3)
 assert.deepEqual(report.errors,[])
}finally{
 fs.writeFileSync('research-audit/iv-vi/views/'+(repeat?'reading-repeat.json':'reading.json'),JSON.stringify(report,null,2)+'\n')
 await browser.close()
}

