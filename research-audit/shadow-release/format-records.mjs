/** Full pass through the excerpt presentation parser. Compare every
 * original equation token with its position in the formatted tree. */
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
import {formatExcerpt} from '../../src/app/discovery/excerpt-format.ts'

const preview=process.argv.includes('--preview')
const root='public/research-data/records'
const tmp=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
const read=p=>JSON.parse(fs.readFileSync(p))
const html={},links=new Map(),errors=[]
const counts={records:0,expressions:0,changed:0,tables:0,external:0,local:0}
const sample={}
function inspect(pieces,id){
 const formula=[]
 for(const piece of pieces){
   if(piece.tag){
     html[piece.tag]=(html[piece.tag]??0)+1
     sample[piece.tag]??=id
     if(piece.tag==='link'){
       const {href}=piece
       if(href.startsWith('/')){
         assert(!href.startsWith('//'))
         counts.local++
         if(!links.has(href))links.set(href,[])
         links.get(href).push(id)
       }else{
         assert.equal(new URL(href).protocol,'https:')
         counts.external++
       }
     }
     formula.push(...inspect(piece.children,id))
   }else if(piece.tex!==undefined)formula.push(piece)
   else if(piece.raw.includes('\0'))throw Error('Lost placeholder '+id)
 }
 return formula
}
for(const f of fs.readdirSync(root,{recursive:true})){
 if(!f.endsWith('.json'))continue
 for(const r of read(path.join(root,f))){
   const {text,kind,id,grid}=r
   counts.records++
   if(r.vector)continue
   const parts=excerptMath(text,kind==='equation')
   const maths=parts.filter(p=>p.tex!==undefined)
   counts.expressions+=maths.length
   let actual
   if(grid){
     counts.tables++
     const cells=grid.groups.flatMap(g=>g.rows.flatMap(a=>a.cells.map(c=>c.text)))
     actual=[grid.before,...cells,grid.after].filter(Boolean).flatMap(t=>excerptMath(t,false).filter(p=>p.tex!==undefined))
   }else{
     const items=kind==='equation'?parts:formatExcerpt(parts,r.url)
     if(items.some(t=>t.tag))counts.changed++
     actual=inspect(items,id)
   }
   if(JSON.stringify(actual)!==JSON.stringify(maths))errors.push([id,actual.length,maths.length])
 }
}
const out={counts,html,sample,internal:[...links],errors}
fs.writeFileSync(preview?path.join(tmp,'format-preview.json'):new URL('format-records.json',import.meta.url),JSON.stringify(out,null,1)+'\n')
console.log(counts,html,'local destinations',links.size,'errors',errors.slice(0,3))
assert.equal(errors.length,0)
if(!preview)assert.equal(counts.tables,343)
