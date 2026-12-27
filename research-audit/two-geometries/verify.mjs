/** End-to-end navigation, evidence and accessibility on the local production site. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createRequire} from 'node:module'
import fs from 'node:fs'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
assert.match(origin,/^http:\/\/(localhost|127\.0\.0\.1):\d+$/)
const id='two-geometries',doi='10.5281/zenodo.25431696'
const root='/research/'+id,feature='/arithmetic/'+id,citation='/papers/'+id
const dir='research-audit/'+id+'/'
const report={origin,resources:{},views:[],errors:[]}
const check=(ok,...args)=>{if(!ok)report.errors.push(args)}
const digest=b=>createHash('sha256').update(b).digest('hex')
const get=async url=>{
 const r=await fetch(origin+url,{redirect:'error'})
 assert.equal(r.status,200,url)
 return Buffer.from(await r.arrayBuffer())
}
// A miss under an existing work may never bypass the common error policy.
report.missing=[]
for(const url of [root+'/section-10',root+'/section-10.json','/research/not-a-registered-work/section-8']){
 const missing=await fetch(origin+url,{redirect:'manual'})
 const fallback=await fetch(origin+'/__reader_comparison_miss__')
 const policy=missing.headers.get('content-security-policy')
 check(missing.status===404&&policy&&!policy.includes(',')&&policy===fallback.headers.get('content-security-policy'),'missing chapter',url)
 await Promise.all([missing.arrayBuffer(),fallback.arrayBuffer()])
 report.missing.push({url,status:missing.status,policyBytes:Buffer.byteLength(policy||'')})
}
const manifest=JSON.parse(await get('/research-data/manifest.json'))
report.revision=manifest.revision
const data={}
for(const [name,m] of Object.entries(manifest.files)){
 if(!name.includes(id))continue
 const raw=await get('/research-data/'+name)
 assert.equal(raw.length,m.bytes,name)
 assert.equal(digest(raw),m.sha256,name)
 report.resources[name]=m
 data[name]=JSON.parse(raw)
}
const work=data['work/'+id+'.json']
assert.equal(work.doi,doi)
assert.equal(digest(await get(work.pdfUrl)),work.sha256)
report.pdfSha256=work.sha256
const paths=work.chapters.map(c=>c.url)
const records=work.parts.flatMap(p=>data[p.replace('/research-data/','')])
const links=work.relations.flatMap(p=>data[p.replace('/research-data/','')])
const units=work.textParts.flatMap(p=>data[p.path.replace('/research-data/','')])
assert.equal(new Set(records.map(r=>r.id)).size,work.recordCount)
assert.equal(new Set(links.map(r=>r.id)).size,work.linkCount)
assert.deepEqual(units.map(u=>u.url),paths)
for(const r of records){
 assert.ok(r.text&&work.records.find(row=>row.id===r.id)?.relations.length,r.id)
 assert.ok(links.some(l=>l.sources.includes(r.id)||l.target===r.id),r.id)
}
const graph=JSON.parse(await get('/graph.json'))
const nodeIds=new Set(graph.nodes.map(n=>n.id))
assert.equal(nodeIds.size,graph.nodes.length)
const edges=new Set()
for(const e of graph.edges){
 check(nodeIds.has(e.from)&&nodeIds.has(e.to),'dangling edge',e)
 const key=[e.from,e.to,e.relation].join('|')
 check(!edges.has(key),'repeated edge',key)
 edges.add(key)
}
const article=graph.nodes.filter(n=>n.id==='paper:'+id)
assert.equal(article.length,1)
assert.ok(article[0].webEdition.endsWith(root))
const related=graph.edges.filter(e=>e.from===article[0].id||e.to===article[0].id)
assert.ok(related.some(e=>e.relation==='arose-from'&&e.evidence.endsWith('/section-1#sub-1.3')))
assert.equal(related.filter(e=>e.relation==='contains-reading-chapter').length,13)
report.machine={nodes:nodeIds.size,edges:edges.size,related,records:records.length,links:links.length,chapters:units.length}
const documents=[feature,citation,root,...paths]
for(const route of ['/sitemap.xml','/llms.txt','/llms-full.txt','/feed.xml']){
 const text=(await get(route)).toString()
 const expected=route==='/sitemap.xml'?documents:route==='/feed.xml'?[root]:[root,feature]
 for(const link of expected)check(text.includes(link),'missing resource',route,link)
}
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN||undefined})
report.browser=browser.version()
const screens=dir+'screens/'
fs.mkdirSync(screens,{recursive:true})
const open=async javaScriptEnabled=>{
 const page=await browser.newPage({javaScriptEnabled,reducedMotion:'reduce',viewport:{width:1440,height:930}})
 page.setDefaultTimeout(45000)
 await page.route('**/*',r=>{
    const u=new URL(r.request().url())
    if(u.origin!==origin){report.errors.push(['unexpected origin',u.origin]);return r.abort()}
    if(u.pathname.startsWith('/_vercel/'))return r.fulfill({status:204})
    return r.continue()
 })
 page.on('pageerror',e=>report.errors.push([page.url(),e.message]))
 page.on('console',e=>{if(e.type()==='error')report.errors.push([page.url(),e.text().slice(0,350)])})
 page.on('response',r=>{if(r.status()>=400)report.errors.push([r.status(),r.url()])})
 return page
}
const capture=async(page,name)=>page.screenshot({path:screens+name+'.png',animations:'disabled'})
try{
 for(const js of [false,true]){
  const page=await open(js)
  for(const route of documents){
   const ready=await page.goto(origin+route,{waitUntil:'load'})
   assert.equal(ready.status(),200)
   const unit=paths.includes(route)
   const locators=records.filter(r=>r.url.startsWith(route+'#')).map(r=>r.url.split('#')[1])
   const info=await page.evaluate(({locators,feature})=>{
    const all=s=>[...document.querySelectorAll(s)]
    const meta=name=>document.querySelector('meta[name="'+name+'"]')?.content
    const nav=all('a[href]').map(a=>a.getAttribute('href'))
    const ids=all('[id]').map(x=>x.id)
    return {
      canonical:document.querySelector('link[rel="canonical"]')?.href,doi:meta('citation_doi'),
      schemas:all('script[type="application/ld+json"]').map(s=>JSON.parse(s.textContent)),
      duplicates:ids.filter((s,i)=>ids.indexOf(s)!==i),
      targets:locators.filter(s=>!ids.includes(s)),nav,
      h1:all('h1').length,backlink:nav.includes(feature),warnings:all('.katex-error').length,
      figures:all('.ed-text img').map(i=>[i.src,i.alt]),
      rendered:all('.ed-text math').length,tables:all('.ed-text table').length,
      formula:all('.ed-text .edition-formula').length,
      pager:all('.ed-pager a').map(a=>a.pathname),toc:all('.ed-contents a').map(a=>a.pathname)
    }
   },{locators,feature})
   const {nav,schemas,canonical,pager,toc,...stats}=info
   check(canonical?.endsWith(route)&&info.doi===doi&&(unit?schemas.some(s=>s['@type']==='Chapter'&&s.isPartOf?.['@id']?.endsWith(citation+'#publication')):JSON.stringify(schemas).includes(doi)),'metadata',js,route,canonical,info.doi,schemas.map(s=>s['@type']))
   check(!info.targets.length&&!info.duplicates.length&&!info.warnings&&info.h1===1,'anchors or heading',js,route,stats)
   check(nav.includes('https://doi.org/'+doi),'DOI link',js,route)
   check(nav.some(h=>h.split('#')[0]===work.pdfUrl),'PDF link',js,route)
   if(route!==feature)check(info.backlink,'feature backlink',js,route)
   if(unit){
    const i=paths.indexOf(route)
    check(pager[0]===(paths[i-1]||root)&&pager[1]===(paths[i+1]||root),'pager',js,route,pager)
    check(paths.every(u=>toc.includes(u)),'contents',js,route,toc)
    check(info.figures.every(([src,alt])=>src.startsWith(origin+'/')&&alt),'figure',route)
   }
   for(const width of [1440,360,320]){
    await page.setViewportSize({width,height:width===1440?930:820})
    const measurements=await page.evaluate(async()=>{
     await document.fonts.ready
     const regions=[...document.querySelectorAll('.ed-text .edition-formula,.ed-text .ed-table-wrap')]
     const wide=regions.filter(e=>e.scrollWidth>e.clientWidth+1)
     const clipped=wide.filter(e=>!['auto','scroll'].includes(getComputedStyle(e).overflowX)||e.tabIndex!==0||!e.getAttribute('aria-label'))
     return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,wide:wide.length,clipped:clipped.map(e=>e.id)}
    })
    report.views.push({route,js,...measurements,...(width===1440?{anchors:locators.length,...stats}:{})})
    check(measurements.overflow<=1&&!measurements.clipped.length,'width',js,route,measurements)
    if(js&&width!==320&&[feature,root,citation,root+'/section-8'].includes(route)){
     await capture(page,route.slice(1).replaceAll('/','-')+'-'+width)
    }
   }
   await page.setViewportSize({width:1440,height:930})
  }
  if(js){
   await page.goto(origin+feature)
   await page.evaluate(()=>document.fonts.ready)
   report.breakpoints=[]
   for(const width of [1280,1407,1408,1440,1456,1457,1536,1632,1800]){
    await page.setViewportSize({width,height:840})
    const status=await page.evaluate(()=>{
     const nav=document.querySelector('.site-nav')
     const brand=document.createRange()
     brand.selectNodeContents(document.querySelector('.site-brand span'))
     const gap=nav.clientWidth?nav.getBoundingClientRect().left-brand.getBoundingClientRect().right:null
     return {width:innerWidth,gap,overflow:document.documentElement.scrollWidth-innerWidth}
    })
    report.breakpoints.push(status)
    check(status.overflow<=1&&(status.gap===null||status.gap>=10),'desktop header',status)
   }
   await page.setViewportSize({width:1440,height:930})
   await page.locator('.tg-hero a[href="'+root+'/abstract"]').focus()
   await page.keyboard.press('Enter')
   await page.waitForURL(origin+root+'/abstract')
   await page.locator('.ed-pager a').last().press('Enter')
   await page.waitForURL(origin+root+'/section-1')
   const target=root+'/section-8#figure-4'
   await page.goto(origin+feature)
   await page.locator('.tg-spectrum a').press('Enter')
   await page.waitForURL(origin+target)
   await page.locator('#figure-4').scrollIntoViewIfNeeded()
   await page.locator('#figure-4 img, img#figure-4').first().evaluate(img=>img.decode())
   await capture(page,'figure-4')
   report.keyboard=[root+'/abstract',root+'/section-1',target]
   await page.setViewportSize({width:360,height:820})
   await page.goto(origin+root+'/section-5')
   const math=page.locator('.ed-text .edition-formula')
   const index=await math.evaluateAll(els=>els.findIndex(e=>e.scrollWidth>e.clientWidth+30))
   assert.ok(index>=0)
   await math.nth(index).focus()
   await page.keyboard.press('ArrowRight')
   await page.waitForFunction(i=>document.querySelectorAll('.ed-text .edition-formula')[i].scrollLeft>0,index)
   await capture(page,'scroll-equation')
   await page.goto(origin+root+'/appendix-a')
   await page.locator('.ed-table-wrap').first().focus()
   await capture(page,'appendix-table')
  }
  await page.close()
 }
}finally{
 await browser.close()
 fs.writeFileSync(dir+'production.json',JSON.stringify(report,null,2)+'\n')
 console.log(report.views.length,'browser views,',report.errors.length,'issues',report.errors.slice(0,8))
 if(report.errors.length)process.exitCode=1
}

