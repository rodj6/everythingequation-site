/** Exercise the real record extractor against a temporary article overlay
 * before installing it. No public data or application output is written. */
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import katex from 'katex'
import {editions} from '../../scripts/research/editions.mjs'
import {extract} from '../../scripts/research/records.mjs'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
const read=p=>JSON.parse(fs.readFileSync(p))
const manual=read('research-audit/shadow-release/position-readings.json')
const staged=process.argv.includes('--stage')
const prefix='tmp/position-preview'
const root=path.resolve('content/research-editions')
const changes={}, stats={}
const notes=read('content/research-editions/annotations.json')
const original=fs.readFileSync
const uploads=Object.keys(manual)
const current=editions(new Set(uploads))
let papers
try{
 if(staged)fs.readFileSync=function(file,...args){
   if(typeof file==='string'&&path.resolve(file).startsWith(root+path.sep)&&file.endsWith('.html')){
     const overlay=path.join(prefix,path.relative('.',file))
     if(fs.existsSync(overlay))return original.call(fs,overlay,...args)
   }
   return original.call(fs,file,...args)
 }
 papers=editions(new Set(uploads))
}finally{fs.readFileSync=original}
for(const p of papers){
 // For a pending edit measure the raw extraction on BOTH sides, ahead
 // of attaching reviewed pointers. Final mode requires every real pin.
 const measure=p=>staged?extract({...p,extraction:undefined,pdfUrl:undefined},notes):extract(p,notes)
 const rows=measure(p)
 const m=new Map(rows.map(r=>[r.id,r]))
 const original=measure(current.find(old=>old.id===p.id))
 if(staged)fs.writeFileSync(path.join(prefix,p.id+'.review.json'),JSON.stringify({
   original,rows,sections:p.sections.map(({id,text})=>[id,text])
 }))
 const prior=new Map(original.map(r=>[r.id,r]))
 const delta=changes[p.id]={lost:original.filter(r=>!m.has(r.id)).map(r=>r.id),added:rows.filter(r=>!prior.has(r.id)).map(r=>r.id),changed:[]}
 for(const r of rows){
   if(!prior.has(r.id)||prior.get(r.id).text===r.text)continue
   delta.changed.push([r.id,r.kind,r.section,r.page,r.text.length-prior.get(r.id).text.length])
 }
 let n=0,layers=0
 for(const [key,x]of Object.entries(manual[p.id].readings)){
   const id=p.id+':equation:'+key
   const r=m.get(id)
   assert(r&&r.vector,id)
   const section=p.sections.find(s=>s.id===r.section)
   assert.equal(r.url,section.url+'#'+key)
   assert.equal(r.page,x.page)
   assert.equal(r.section,x.chapter)
   assert.equal(r.text,x.join?'$'+x.tex+'$':'$$\n'+x.tex+'\n$$',id)
   assert(section.text.slice(r.offset,r.offset+r.text.length+6).includes(r.text),id)
   if(x.join||x.bring||x.peer){
      const a=r.vector.assembly
      assert((a?.components||a?.parts)?.some(t=>t.href.endsWith('#'+(x.join||x.bring||x.peer))),id)
      layers++
   }
   const chunks=excerptMath(r.text,true)
   for(const c of chunks){
     assert(c.tex,id)
     katex.renderToString(c.tex,{displayMode:c.display,throwOnError:true,trust:false,strict:'error'})
   }
   n++
 }
 stats[p.id]={checked:n,joined:layers,lost:delta.lost.length,added:delta.added.length,edited:delta.changed.length}
 console.log(p.id,stats[p.id])
}
const report=staged?prefix+'/changes.json':new URL('position-results.json',import.meta.url)
fs.writeFileSync(report,JSON.stringify({stats,changes},null,1)+'\n')
