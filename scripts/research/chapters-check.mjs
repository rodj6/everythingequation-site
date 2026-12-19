/** Inspect every chapter in the production reader with client-side scripting disabled. */
import fs from 'node:fs'
import zlib from 'node:zlib'
import {createRequire} from 'node:module'
import {createHash} from 'node:crypto'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base=process.env.TEST_ORIGIN||'http://127.0.0.1:3218'
if(!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(base))throw Error('Local builds only')
const browser=await chromium.launch({headless:true,args:['--disable-renderer-accessibility'],...(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{})})
const checks=[],errors=[]
const start=Date.now()
const cat=JSON.parse(fs.readFileSync('content/research-editions/catalog.json'))
const subset=process.argv.includes('--pdf-only')
// Rotate isolated renderers so native graphics and font caches do not
// accumulate across hundreds of dense mathematical documents. Keyboard
// and accessibility tests run separately with full browser defaults.
async function readerPage(){
 const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:1366,height:900}})
 if(process.argv.includes('--static')){
  // Intercept local browser requests only for static markup and approved dependencies.
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url())
   if(u.origin!==base||!/^\/[a-zA-Z0-9_./-]+$/.test(u.pathname)||u.pathname.includes('..'))return route.abort()
   // The monograph is streamed by a Route Handler. Test its production
   // response on loopback even in static mode, never a guessed HTML file.
   if(u.pathname.startsWith('/research/common-arithmetic-integers/'))return route.continue()
   const file=u.pathname.startsWith('/research/')?'.next/server/app'+u.pathname+'.html':
    u.pathname.startsWith('/_next/static/')?'.next/static/'+u.pathname.slice('/_next/static/'.length):
    'public'+u.pathname
   if(!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404,body:''})
   return route.fulfill({path:file})
  })
 }
 page.on('response',r=>{if(r.status()>=400)errors.push([r.url(),r.status()])})
 return page
}
async function inspectEditions(assigned){
 let page
 let sinceLaunch=0
 try{
 for(const p of assigned){
  if(subset&&p.tex)continue
  const dir='content/research-editions/'+p.id
  const chapters=JSON.parse(fs.readFileSync(dir+'/chapters.json'))
  const isGzEdition=chapters.some(c=>typeof c.compiled==='boolean')

  const root='/research/'+p.id
  const routes=chapters.map(c=>root+'/'+c.slug)
  for(const [i,route] of routes.entries()){
   if(isGzEdition&&chapters[i].compiled!==true)continue
   if(!page||sinceLaunch>=5){
     if(page)await page.close()
     page=await readerPage()
     sinceLaunch=0
   }
   sinceLaunch++
   const entered=Date.now()
   const res=await page.goto(base+route,{waitUntil:'load',timeout:180000})
   const source=isGzEdition
    ? zlib.gunzipSync(fs.readFileSync(dir+'/'+chapters[i].slug+'.html.gz')).toString('utf8').replaceAll('\r\n','\n')
    : fs.readFileSync(dir+'/'+chapters[i].slug+'.html','utf8').replaceAll('\r\n','\n')
   if(isGzEdition&&!(await res.text()).includes(source))errors.push([route,'served chapter differs from decompressed HTML'])
   const info=await page.evaluate(async()=>{
    await document.fonts.ready
    const article=document.querySelector('.ed-reader')
    const elements=s=>Array.from(article.querySelectorAll(s))
    const links=s=>elements(s).map(a=>a.pathname)
    const inline=elements('.rh-inline-math svg, .rh-formula-original svg')
    const displays=elements('.edition-formula, .edition-table, .ed-table-wrap, .rh-formula-original')
    const result={title:article.querySelector('h1').textContent,
     contents:links('.ed-contents a'),pager:links('.ed-pager a'),
     math:elements('math').length,tables:elements('table').length,
     figures:elements('img').length,vectors:inline.length,
     problems:elements('.katex-error, img:not([alt])').length,
     blankVectors:inline.filter(s=>s.getBoundingClientRect().width&&s.getBBox().width===0).length,
     titleCount:document.querySelectorAll('h1').length,
     formulaCount:displays.length}
    for(const d of elements('header details, details.rh-formula-transcript'))d.open=true
    return result
   })
   if(res.status()!==200||info.title!==chapters[i].title||info.titleCount!==1||info.problems||info.blankVectors)errors.push([route,'content',info.title,info.problems,info.blankVectors])
   if(JSON.stringify(routes)!==JSON.stringify(info.contents)||info.pager[0]!== (routes[i-1]||root)||info.pager[1]!== (routes[i+1]||root))errors.push([route,'navigation',info.pager])
   for(const [key,tag] of [['math','math'],['tables','table'],['figures','img']]){
    const n=(source.match(new RegExp('<'+tag+'(?:>|\\s)','g'))||[]).length
    if(n!==info[key])errors.push([route,key,'not preserved',n,info[key]])
   }
   delete info.pager
   delete info.contents
   const viewports=[]
   for(const width of [1366,375]){
    await page.setViewportSize({width,height:900})
    const measures=await page.evaluate(()=>{
     const scrolls=Array.from(document.querySelectorAll('.ed-reader .edition-formula,.ed-reader .edition-table,.ed-reader .ed-table-wrap,.ed-reader .rh-formula-original,.ed-reader .rh-formula-transcript'))
     const collisions=Array.from(document.querySelectorAll('.ed-text .katex-tag')).filter(tag=>{
      const previous=tag.previousElementSibling
      return previous && previous.getBoundingClientRect().right>tag.getBoundingClientRect().left+1
     }).length
     const escaped=Array.from(document.querySelectorAll('.ed-text p,.ed-text li,.ed-text h4')).filter(e=>e.scrollWidth>e.clientWidth+2&&!['auto','scroll'].includes(getComputedStyle(e).overflowX)).length
     return {collisions,escaped,width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,
      scrolling:scrolls.filter(e=>e.scrollWidth>e.clientWidth+1).length,
      clipped:scrolls.filter(e=>e.scrollWidth>e.clientWidth+1&&!['auto','scroll'].includes(getComputedStyle(e).overflowX)).length}
    })
    if(measures.overflow>1||measures.clipped||measures.collisions||measures.escaped)errors.push([route,measures])
    viewports.push(measures)
   }
   checks.push({route,testMs:Date.now()-entered,streamed:isGzEdition,sha256:createHash('sha256').update(source).digest('hex'),...info,viewports})
   if(checks.length%10===0){
    fs.mkdirSync('tmp',{recursive:true})
    fs.writeFileSync('tmp/chapters-progress.json',JSON.stringify({checks,errors}))
   }
   if(checks.length%10===0)console.log(route,checks.length,Math.round((Date.now()-start)/1000)+'s',errors.length,'issues',errors.at(-1)??'')
  }
  console.log(p.id,checks.length,'chapters so far',errors.length,'issues')
 }
}finally{if(page)await page.close()}
}
try{
 const streamed=p=>p.id==='common-arithmetic-integers'
 await Promise.all([inspectEditions(cat.filter(streamed)),inspectEditions(cat.filter(p=>!streamed(p)))])
}finally{
 const rank=new Map(cat.map((p,i)=>[p.id,i]))
 checks.sort((a,b)=>rank.get(a.route.split('/')[2])-rank.get(b.route.split('/')[2]))
 await browser.close()
 fs.writeFileSync(subset?'research-audit/pdf-browser.json':'research-audit/chapter-browser.json',JSON.stringify({javascript:false,buildFiles:process.argv.includes('--static'),checks,errors},null,2)+'\n')
 console.log(checks.length,'chapters',errors.length,'issues',errors.slice(0,5))
 if(errors.length)process.exitCode=1
}
