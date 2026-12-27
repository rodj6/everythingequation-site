/** Check every graph heading with the publication's own notation. */
import path from 'node:path'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import katex from 'katex'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
const staging=process.argv.includes('--preview')
const root=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
const read=p=>JSON.parse(fs.readFileSync(p))
const dir='public/research-data/work'
const works=staging?read(path.join(root,'publications-preview.json')):fs.readdirSync(dir).filter(f=>f.endsWith('.json')).map(f=>read(dir+'/'+f))
const findings=[],tally={},labels=[]
let expressions=0,records=0
for(const w of works){
 const rows=staging?read(path.join(root,w.id+'.preview.json')):w.records
 for(const {id,title} of rows){
   records++
   if(!title.includes('$'))continue
   const parts=excerptMath(title,false)
   const markup=[]
   for(const p of parts){
     if(p.tex===undefined){
       if(/(?<!\\)\$/.test(p.raw))findings.push([id,p.raw,'unmatched delimiter'])
       markup.push({text:p.raw})
     }else{
       expressions++
       try{
         const html=katex.renderToString(p.tex,{displayMode:p.display,output:'htmlAndMathml',throwOnError:true,trust:false,strict:'ignore',maxExpand:1000,maxSize:50,macros:{...w.mathMacros}})
         assert(html.includes('<math')&&!html.includes('katex-error'))
         markup.push({html})
       }catch(e){findings.push([id,p.tex,e.message])}
     }
   }
   tally[w.id]=(tally[w.id]||0)+1
   labels.push({id,markup})
 }
}
console.log({records,headings:labels.length,expressions,failures:findings.length})
if(findings.length)console.log(findings.slice(0,4))
fs.writeFileSync(path.join(root,'label-findings.json'),JSON.stringify(findings))
assert.equal(findings.length,0)
if(!staging){
 fs.writeFileSync(path.join(root,'label-math.json'),JSON.stringify(labels))
 fs.writeFileSync(new URL('graph-titles.json',import.meta.url),JSON.stringify({records,headings:labels.length,expressions,failures:findings.length,tally},null,1)+'\n')
}
