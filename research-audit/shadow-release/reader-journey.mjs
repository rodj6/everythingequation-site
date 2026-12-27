/** Live zero-script and interactive journeys through the new article controls. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218', dir='tmp/shadow-browser/'
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,
  args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
const book='reflective-mathematics', sound='sounding-the-source'
const load=id=>JSON.parse(fs.readFileSync('public/research-data/reading/'+id+'.json'))
const rows=[],errors=[]
const save=()=>fs.writeFileSync(new URL('reader-journey.json',import.meta.url),
 JSON.stringify({build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),rows,errors},null,1)+'\n')
const checks=[
 [sound,'theorem:9.3',0,'graph'],
 ['arithmetic-spectral-bridge','theorem:1.1',1,'return'],
 ['heat-ratio-law','theorem:1.2',0,'return'],
 ['two-geometries','theorem:5.1',1],
 [book,'theorem:6.6',0],[book,'proposition:11.1',0],
 [book,'theorem:16.8',1],[book,'theorem:16.39',0],
 [book,'theorem:22.21',0],[book,'theorem:25.10',0,16],
 [book,'theorem:25.17',0,2],[book,'proposition:29.43',0,2],
 [book,'theorem:30.14',4],[book,'theorem:25.33',0,10],
]
function targetSelector(url){return '[id="'+url.split('#')[1]+'"]'}
async function visit(page,url){
 const before=page.url().split('#')[0]
 const res=await page.goto(base+url,{waitUntil:'load',timeout:100000})
 if(res)assert.equal(res.status(),200,url)
 else{
  // A fragment change in the current chapter reuses its response.
  assert(url.includes('#')&&before===base+url.split('#')[0],url)
  assert.equal(page.url(),base+url)
  const item=page.locator(targetSelector(url))
  await item.waitFor({state:'visible'})
  assert(await item.evaluate(q=>q.getBoundingClientRect().top<innerHeight&&q.getBoundingClientRect().bottom>0),url)
 }
 await page.evaluate(()=>document.fonts.ready)
}
async function show(page,summary){
 if(!await summary.evaluate(q=>q.parentElement.open)){
  await summary.focus()
  await page.keyboard.press('Enter')
 }
 await page.waitForFunction(()=>document.querySelector('#ed-argument-index[open]'))
 assert(await summary.evaluate(q=>q.parentElement.open))
}
async function open(page,link,dest){
 assert.equal(await link.count(),1,'Expected one link for '+dest)
 assert.equal(await link.evaluate(n=>n.href),base+dest)
 await link.focus()
 await page.keyboard.press('Enter')
 await page.waitForURL(base+dest,{waitUntil:'load',timeout:100000})
 const target=page.locator(targetSelector(dest))
 await target.waitFor({state:'attached'})
 await page.evaluate(()=>document.fonts.ready)
 await page.waitForFunction(key=>{
  const rect=document.getElementById(key)?.getBoundingClientRect()
  return rect&&rect.top<innerHeight&&rect.bottom>=-2
 },dest.split('#')[1],{timeout:25000})
 return target.evaluate(q=>Math.round(q.getBoundingClientRect().top))
}
const photo=async(page,node,name)=>{
 await node.evaluate(q=>q.scrollIntoView({block:'start'}))
 await page.screenshot({path:dir+name+'.png',animations:'disabled'})
}
const widthCheck=()=>Math.max(document.documentElement.scrollWidth-innerWidth, ...[...document.querySelectorAll('.ed-arguments,.dc-headings')].map(q=>q.scrollWidth-q.clientWidth))
fs.mkdirSync(dir,{recursive:true})
try{
 for(const width of [1440,768,360,320]){
  const page=await browser.newPage({viewport:{width,height:960},reducedMotion:'reduce',javaScriptEnabled:width!==320})
  await page.route('**/*',r=>r.request().url()===base+'/_vercel/insights/script.js'?
    r.fulfill({status:204,contentType:'application/javascript'}):r.request().url().startsWith(base+'/')?r.continue():r.abort())
  page.on('pageerror',e=>errors.push([width,page.url().slice(base.length),String(e).slice(0,180)]))
  page.on('response',r=>{if(r.status()>=400)errors.push([width,r.status(),r.url().slice(base.length)])})
  page.setDefaultTimeout(25000)
  const check=async(name,cb)=>{
    try{const report=await cb();assert(await page.evaluate(widthCheck)<=1,'overflow');rows.push({name,width,...report})}
    catch(e){
     const inspect=await page.evaluate(()=>{
      const el=document.querySelector(':target')
      return {href:location.pathname+location.hash,state:document.readyState,overflow:document.documentElement.scrollWidth-innerWidth,
        target:el?.id,top:el?.getBoundingClientRect().top,styles:[...document.querySelectorAll('link[rel="stylesheet"]')].map(x=>!!x.sheet)}
     }).catch(()=>null)
     await page.screenshot({path:dir+'inspect-'+width+'-'+name.replace(/\W/g,'-')+'.png',animations:'disabled'}).catch(()=>{})
     console.log(width,name,String(e).slice(0,166),inspect)
     errors.push([width,name,String(e).slice(0,390),inspect])
    }
    save()
  }
  for(const [id,rid,index,mode]of checks){
   if(width===768&&id===book&&typeof mode!=='number'&&index<2)continue
   await check(id+':'+rid,async()=>{
    const entry=Object.values(load(id).chapters).flatMap(v=>v.entries).find(r=>r.id===id+':'+rid)
    const url=entry.url.split('#')[0]
    await visit(page,url)
    const nav=page.locator('#ed-argument-index')
    const row=nav.locator('[data-entry="'+entry.id+'"]')
    await show(page,nav.locator(':scope > summary'))
    assert(await row.isVisible())
    assert(await page.evaluate(widthCheck)<=1)
    if(mode==='graph'||index===4)await photo(page,nav,'guide-'+width+'-'+id)
    let link,dest
    if(typeof mode==='number'){
     await show(page,row.locator('.ed-stages summary'))
     link=row.locator('.ed-stages a').nth(mode)
     dest=entry.headings[mode].url
     if(rid==='theorem:25.17')await photo(page,row,'heading-list-'+width)
    }else{
     dest=entry.choices[index].url
     link=row.locator('.ed-proof-links a').nth(index)
    }
    const y=await open(page,link,dest)
    const out={dest,y}
    if(mode==='return'){
     const button=page.locator('#ed-argument-index>summary')
     await show(page,button)
     const from=page.locator('[data-return="'+entry.choices[index].id+'"]>a')
     out.back=await open(page,from,entry.url)
    }
    if(mode==='graph'&&width!==320){
     const graph=row.locator('a.ed-record')
     await graph.focus();await graph.press('Enter')
     const opened=page.locator('[data-record-id="'+entry.id+'"].is-open')
     await opened.locator('.dc-edge').first().waitFor()
     const proofLink=opened.locator('.dc-edge a[href*="record='+encodeURIComponent(entry.choices[0].id)+'"]').first()
     await proofLink.click()
     const proof=page.locator('[data-record-id="'+entry.choices[0].id+'"].is-open')
     await proof.locator('.dc-edge').first().waitFor()
     out.graph=await open(page,proof.getByRole('link',{name:'Read in context'}),dest)
    }
    return out
   })
  }
  if(width!==320)await check('discussion to heading',async()=>{
    const entry=load(book).chapters['section-16-4'].entries.find(r=>r.id.endsWith('theorem:16.8'))
    const path='/discovery?paper='+book+'&record='+encodeURIComponent(entry.choices[0].id)+'#index'
    await visit(page,path)
    const panel=page.locator('.is-open .dc-headings')
    await panel.locator('summary').press('Space')
    const list=panel.locator('ol a')
    assert.equal(await list.count(),5)
    assert(await page.evaluate(widthCheck)<=1)
    await photo(page,panel,'discovery-headings-'+width)
    const dest=entry.headings[1].url
    assert.equal(dest,entry.choices[1].url)
    const y=await open(page,list.nth(1),dest)
    return {path,dest,y}
  })
  for(const [slug,key,label]of [['25-21',220,'1.'],['27-10',231,'3.'],['37-3',321,'(b)'],['46-8',381,'(i)']]){
    await check('item-'+key,async()=>{
      const path='/research/'+book+'/section-'+slug+'#at-item-'+key
      await visit(page,path)
      const li=page.locator('#at-item-'+key)
      assert.equal(await li.locator('.ed-label').innerText(),label)
      assert.equal(await li.evaluate(q=>getComputedStyle(q).display),'grid')
      const fit=await li.evaluate(q=>{
        const a=q.querySelector('.ed-label').getBoundingClientRect()
        const b=q.querySelector('.katex').getBoundingClientRect()
        return {gap:b.left-a.right,centres:Math.abs((a.top+a.bottom-b.top-b.bottom)/2),viewport:b.right<=innerWidth}
      })
      assert(fit.gap>0&&fit.centres<6&&fit.viewport,JSON.stringify(fit))
      if(key===220||width===360)await photo(page,li.locator('xpath=ancestor::section[1]'),'numbered-'+width+'-'+key)
      return {path,fit}
    })
  }
  await page.close()
 }
}finally{await browser.close();save()}
console.log(rows.length,'journeys',errors.length,'errors')
assert.equal(errors.length,0)
