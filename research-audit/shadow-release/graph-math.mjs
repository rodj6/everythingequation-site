/** Reuse the public reader's own delimiter pattern and KaTeX settings.
 * Normal mode checks every published passage. --preview can also be
 * used before release on preview.mjs (minus section-opening records).
 */
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import katex from 'katex'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
const preview=process.argv.includes('--preview')
const work=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
const pub='public/research-data'
const read=name=>JSON.parse(fs.readFileSync(name))
const focus=new Set(['arithmetic-spectral-bridge','heat-ratio-law','reflective-mathematics','sounding-the-source','two-geometries'])
const files=preview?read(path.join(work,'publications-preview.json')).map(p=>path.join(work,p.id+'.preview.json')):
  fs.readdirSync(pub+'/records',{recursive:true}).filter(n=>n.endsWith('.json')).map(n=>path.join(pub,'records',n))
const results={},seen=new Map(),errors=[],bad=new Set()
const registry=preview?read(path.join(work,'publications-preview.json')):fs.readdirSync(pub+'/work').filter(n=>n.endsWith('.json')).map(n=>{
 const {id,mathMacros}=read(pub+'/work/'+n)
 return {id,mathMacros}
})
const notation=new Map(registry.map(p=>[p.id,p.mathMacros]))
const coverage=read('research-audit/vector-alignment.json')
const scale=new Map(coverage.flatMap(p=>p.pages.flatMap(q=>(q.uniformScale||[]).map(([id,n])=>[p.id+'#'+id,n]))))
const fitted=[],restoredSize=[]
const ledger=read('research-audit/shadow-release/position-integrity.json')
const prior=new Set(ledger.inventory.map(v=>v.id))
const current=new Set(), recovered=new Set()
const placements=new Map(ledger.comparisons.map(r=>[r.id,r]))
const transcription=read('research-audit/shadow-release/position-readings.json')
const close=(x,y)=>Math.abs(x-y)<.0011
let activeSVG,symbols,assemblies=0,windowed=0,checked=0,verbatim=0
function checkVector(row){
 const {id,paper,kind,text,vector:v}=row
 const [file,key]=v.href.split('#')
 const page=Number(file.match(/p-(\d+)\.svg$/)?.[1])
 assert.equal(file,'/publications/research-editions/'+paper+'/notation/p-'+String(row.page).padStart(4,'0')+'.svg')
 assert.equal(id,paper+':equation:'+key)
 assert(row.url.endsWith('#'+key)&&kind==='equation'&&v.width>0&&v.height>0)
 assert(prior.has(id)&&!current.has(id))
 current.add(id)
 if(activeSVG!==file){
   const svg=fs.readFileSync('public'+file,'utf8')
   symbols=new Map(Array.from(svg.matchAll(/<symbol id="([^"]+)" viewBox="([^"]+)"([^>]*)>/g),
     ([,s,box,opts])=>[s,[...box.split(' ').map(Number),opts]]))
   activeSVG=file
 }
 const record=placements.get(paper+':'+key)
 const frame=v.assembly||v
 assert(close(frame.width,record.width)&&close(frame.height,record.height),id)
 const [x0,y0,x1,y1]=record.region
 const size=scale.get(paper+'#'+key)
 const [, ,width,height,opts]=symbols.get(key)
 if(!close(width,v.width)||!close(height,v.height)){
   const delta=Math.abs(size-Math.min(v.width/width,v.height/height))
   assert(!v.assembly&&opts.includes('preserveAspectRatio="xMidYMid meet"')&&
      delta<=0.00005+0.00055/Math.min(v.width,v.height),'Changed vector '+v.href)
   fitted.push([v.href,size])
 }else if(size){
   assert(v.assembly,'Expected recovered original dimensions for '+id)
   restoredSize.push([v.href,size])
 }
 if(v.assembly){
   assemblies++
   const {parts,components}=v.assembly
   const layers=components||parts
   assert.equal(layers[0].href,v.href)
   assert.equal(new Set(layers.map(p=>p.href)).size,layers.length)
   assert(close(x1-x0,frame.width)&&close(y1-y0,frame.height))
   for(const r of layers){
     const [path,code]=r.href.split('#')
     assert.equal(path,file)
     assert(symbols.has(code),'Missing component '+r.href)
     const [x,y,w,h]=symbols.get(code)
     assert(close(x0+r.x,x)&&close(y0+r.y,y)&&close(w,r.width)&&close(h,r.height),id+' at '+code)
     if(code!==key){
       const old=paper+':equation:'+code
       if(prior.has(old)){
         assert.equal(ledger.merged[paper+':'+code],key)
         assert(!recovered.has(old))
         recovered.add(old)
       }
     }
   }
   if(components){
     windowed++
     const [r]=parts
     assert.equal(parts.length,1)
     assert.equal(r.href,file+'#source-page-'+page)
     const [x,y,w,h]=symbols.get('source-page-'+page)
     assert(x===0&&y===0&&r.width===w&&r.height===h)
     assert(close(-r.x,x0)&&close(-r.y,y0)&&x1<=w&&y1<=h&&record.pageClip)
   }else assert(layers.length>=2&&!record.pageClip)
 }
 const edited=transcription[paper].readings[key]
 if(edited){
   assert.equal(text,edited.join?'$'+edited.tex+'$':'$$\n'+edited.tex+'\n$$')
   assert.equal(row.page,edited.page)
   assert.equal(row.section,edited.chapter)
   verbatim++
 }
 if(text.startsWith('$')){
   const parts=excerptMath(text,true)
   assert(parts.length>0,id)
   for(const p of parts){
     assert(p.tex,id)
     assert(katex.renderToString(p.tex,{displayMode:p.display,trust:false,strict:'ignore',throwOnError:true}).includes('<math'),id)
   }
   checked++
 }
}
for(const f of files){
 for(const row of read(f)){
  const {id,text,kind,paper}=row
  const item=results[paper]??={records:0,inline:0,display:0,vectors:0,multilineInline:0,unmatched:0,renderFailures:0}
  item.records++
  if(row.vector){
   checkVector(row)
   item.vectors++
   continue
  }
  const check=(tex,display)=>{
   if(display)item.display++
   else {item.inline++;if(tex.includes('\n'))item.multilineInline++}
   const k=paper+(display?' D':' I')+tex
   if(!seen.has(k)){
    try{
     const html=katex.renderToString(tex,{displayMode:display,output:'htmlAndMathml',throwOnError:true,
      trust:false,strict:'ignore',maxExpand:1000,maxSize:50,macros:{...notation.get(paper)}})
     if(!html.includes('<math')||html.includes('katex-error'))throw Error('Missing MathML')
     seen.set(k,null)
    }catch(err){seen.set(k,err.message)}
   }
   if(seen.get(k)){
     errors.push({id,kind,tex,error:seen.get(k)})
     item.renderFailures++
     bad.add(id)
   }
  }
  const plain=t=>{
   if(!/(?<!\\)\$/.test(t))return
   item.unmatched++;errors.push({id,kind,error:'unmatched delimiter',tex:t});bad.add(id)
  }
  for(const part of excerptMath(text,kind==='equation'))
    if(part.tex===undefined)plain(part.raw)
    else check(part.tex,part.display)
 }
}
const totals=Object.fromEntries(Object.keys(Object.values(results)[0]).map(k=>[k,Object.values(results).reduce((n,p)=>n+p[k],0)]))
assert.equal(totals.vectors,2008)
assert.equal(recovered.size,5)
assert.deepEqual(new Set([...current,...recovered]),prior)
assert.deepEqual([fitted.length,restoredSize.length],[2,2])
assert.deepEqual([checked,verbatim,assemblies,windowed],[377,314,85,24])
const report={preview,scope:'All formula occurrences in the indexed passage field. Includes repeated excerpts. Tests the public record renderer with MathML and HTML or an exact printed SVG identifier and dimensions. Independent of the native article formula inventory.',totals,macroSets:[...notation.values()].filter(Boolean).length,fitted,unique:seen.size,failingRecords:bad.size,byWork:results}
report.printedInventory={prior:prior.size,current:current.size,joined:[...recovered].sort(),assemblies,windowed,checked,sourceReadings:verbatim,restoredSize}
fs.writeFileSync(path.join(work,'graph-math-errors.json'),JSON.stringify(errors))
console.log({preview,totals,unique:seen.size,recordsWithFallback:bad.size})
for(const id of focus)console.log(id,results[id])
if(!preview)fs.writeFileSync(new URL('graph-math.json',import.meta.url),JSON.stringify(report,null,1)+'\n')
assert.equal(errors.length,0,'Inspect graph-math-errors.json for incomplete delimiters or raw TeX')
