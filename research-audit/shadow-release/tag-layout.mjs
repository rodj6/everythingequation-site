/** Probe actual local production chapter DOM, with the original stylesheet
 * and both desktop and phone viewports. Measure every printed KaTeX label.
 */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const root='.next/server/app'
const base='http://127.0.0.1:3218'
const trial=process.argv.includes('--trial'), cascade=process.argv.includes('--cascade'), data=[]
for(const file of fs.readdirSync(root,{recursive:true})){
 if(!file.endsWith('.html')||file.startsWith('_'))continue
 const n=fs.readFileSync(root+'/'+file,'utf8').split('class="katex-tag"').length-1
 if(n&&(!cascade||file.includes('cosmology-and-large-scale-readout')))data.push({file,count:n})
}
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_BIN,args:['--disable-background-networking','--disable-sync']})
const report={build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),scope:'KaTeX labels in compiled static HTML only. Measure the last line of visible ink against the label and check both edges against scroll containers.',trial,count:0,checked:[],errors:[]}
const write=()=>fs.writeFileSync(new URL('tag-layout'+(cascade?'.cascade':trial?'.trial':'')+'.json',import.meta.url),JSON.stringify({...report,cascade},null,1)+'\n')
try{
 const page=await browser.newPage({viewport:{width:1366,height:800},reducedMotion:'reduce',javaScriptEnabled:false})
 page.setDefaultTimeout(75000)
 await page.route('**/*',async r=>{
   const url=new URL(r.request().url()), t=r.request().resourceType()
   if(url.origin!==base||!/^[\w./-]+$/.test(url.pathname)||url.pathname.includes('..'))return r.abort()
   if(t==='document')return r.fulfill({path:root+url.pathname+'.html'})
   if(t==='font'||t==='stylesheet'){
     const full=url.pathname.startsWith('/_next/')?'.next/'+url.pathname.slice(7):'public'+url.pathname
     if(!fs.existsSync(full)){report.errors.push([url.pathname,404]);return r.abort()}
     if(cascade&&t==='stylesheet'){
       const body=fs.readFileSync(full,'utf8').replace(/(?<=\})\.katex-display>\.katex(?=:has\(>\.katex-html>:is\(\.katex-tag|>\.katex-html>:is\(\.katex-tag)/g,':root .katex-display>.katex')
       return r.fulfill({contentType:'text/css',body})
     }
     if(trial&&t==='stylesheet')return r.fulfill({contentType:'text/css',body:fs.readFileSync(full,'utf8')+'\n'+fs.readFileSync('tmp/shadow-browser/tag-fix.css','utf8')})
     return r.fulfill({path:full})
   }
   return r.abort()
 })
 for(const {file,count} of data){
   const link='/'+file.slice(0,-5).replaceAll('\\','/')
   const info={link,count,metrics:[]}
   try{
     await page.goto(base+link,{waitUntil:'load'})
     await page.evaluate(async()=>{
       for(const d of document.querySelectorAll('details:has(.katex-tag)'))d.open=true
       await document.fonts.ready
     })
     for(const width of [1366,360]){
       await page.setViewportSize({width,height:800})
       const row=await page.evaluate(async()=>{
         await document.fonts.ready
         const round=n=>Math.round(n*10)/10
         const tags=[...document.querySelectorAll('.katex-tag')]
         const view={width:innerWidth,total:tags.length,hidden:0,collisions:0,unreachable:0,overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),scrolls:0}
         const findings=[]
         for(const [i,tag] of tags.entries()){
           const area=tag.getBoundingClientRect(),line=tag.closest('.katex-html')
           if(!line||!area.width){view.hidden++;continue}
           const group=[...line.children].filter(y=>y!==tag)
           const ink=group.map(g=>g.getBoundingClientRect()).filter(r=>r.top<area.bottom&&r.bottom>area.top)
           const gap=area.left-Math.max(0,...ink.map(r=>r.right))
           if(gap<-.75)view.collisions++
           const left=Math.min(area.left,...ink.map(r=>r.left)),right=Math.max(area.right,...ink.map(r=>r.right))
           let host=line,clip=false,scroll=false
           while(host&&host!==document.documentElement){
             const overflow=getComputedStyle(host).overflowX
             if(overflow!=='visible'&&host.clientWidth){
               const box=host.getBoundingClientRect()
               if(overflow==='scroll'||overflow==='auto'){
                 if(host.scrollWidth>host.clientWidth+1)scroll=true
                 clip=left<box.left-2||right>box.left+host.scrollWidth+2
               }else clip=left<box.left-2||right>box.right+2
               break
             }
             host=host.parentElement
           }
           if(!scroll&&(left< -2||right>innerWidth+2))clip=true
           if(scroll)view.scrolls++
           if(clip)view.unreachable++
           if(gap<-.75||clip)findings.push({i,label:tag.textContent.slice(0,45),gap:round(gap),clip,left:round(left),right:round(right),parent:host?.className?.toString().slice(0,62),display:line.closest('.katex-display')?.parentElement?.className?.toString().slice(0,59)})
         }
         return {...view,findings}
       })
       info.metrics.push(row)
       if(row.total!==count||row.hidden||row.collisions||row.unreachable||row.overflow>1)
         report.errors.push([link,width,row.total,row.hidden,row.collisions,row.unreachable,row.overflow])
     }
     report.count+=count;report.checked.push(info)
   }catch(e){report.errors.push([link,e.message.slice(0,230)])}
   if(report.checked.length===1||!(report.checked.length%30)){write();console.log(report.checked.length,data.length,report.count,report.errors.length)}
 }
}finally{write();await browser.close()}
console.log('Routes',report.checked.length,'tags',report.count,'questions',report.errors.length)
assert.equal(report.errors.length,0)
assert.equal(report.checked.length,data.length)
assert(data.length>0)
