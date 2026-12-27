/** Compare the checked chapter rendering with TeX from the graph or preview.
 * No app server needed. With --build, also inspect the emitted article. */
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
const hook=registerHooks({ resolve(name,context,resolve) {
  if(name==='@/app/discovery/excerpt-math')return {url:new URL('../../src/app/discovery/excerpt-math.ts',import.meta.url).href,shortCircuit:true}
  return resolve(name,context)
}})
const {checkedResearchHtml}=await import('../../src/lib/reading-html.ts')
hook.deregister()
const entities={amp:'&',lt:'<',gt:'>',quot:'"','#x27':"'",'#39':"'"}
const decode=s=>s.replace(/&(amp|lt|gt|quot|#x27|#39);/g,(_,k)=>entities[k])
const read=f=>JSON.parse(fs.readFileSync(f))
const works=Object.keys(read(new URL('position-readings.json',import.meta.url)))
const cache=(process.env.EE_SCRATCH || path.join(process.env.LOCALAPPDATA||'tmp','EE-audit-20261226'))
const preview=process.argv.includes('--preview')
const build=process.argv.includes('--build')
const rows=preview?works.flatMap(w=>read(path.join(cache,w+'.preview.json'))):fs.readFileSync('public/research-data/equations.jsonl','utf8').trim().split(/\r?\n/).map(l=>JSON.parse(l))
const selected=rows.filter(r=>r.vector&&r.text.startsWith('$'))
const counts={works:works.length,chapters:0,edited:0,joined:0,layers:0,transcripts:0,math:0,paired:0}
const verified=new Set()
let layered=0
for(const work of works){
 const dir=path.join('content/research-editions',work)
 for(const {slug} of read(path.join(dir,'chapters.json'))){
   // readChapter gives the renderer raw input, including CRLF on Windows.
   // Preserve its line endings during rendering and compare exact output.
   const source=fs.readFileSync(path.join(dir,slug+'.html'),'utf8')
   const html=checkedResearchHtml(source)
   const refs=selected.filter(r=>r.paper===work&&r.section===slug)
   counts.chapters++
   if(html!==source)counts.edited++
   if(build){
     const output=fs.readFileSync(path.join('.next/server/app/research',work,slug+'.html'),'utf8')
     if(!output.includes(html)){
       const start=output.indexOf(html.slice(0,50))
       let offset=0
       while(start>=0&&offset<html.length&&output[start+offset]===html[offset])offset++
       console.error({work,slug,start,offset,original:html.slice(Math.max(0,offset-60),offset+80),
         emitted:output.slice(Math.max(0,start+offset-60),start+offset+80)})
     }
     assert(output.includes(html),work+'/'+slug)
   }
   assert(!html.includes('katex-error'))
   const attr=(s,key)=>Array.from(s.matchAll(new RegExp('\\s'+key+'="([^"]+)"','g')),m=>m[1]).sort()
   assert(attr(source,'id').length)
   assert.deepEqual(attr(html,'id'),attr(source,'id'))
   assert.deepEqual(attr(html.replace(/<a class="rh-paired-reading" href="#p-\d+-b-\d+">/g,''),'href'),attr(source,'href'))
   const count=(s,rx)=>(s.match(rx)||[]).length
   counts.paired+=count(html,/class="rh-paired-reading"/g)
   // HTML parsing converts CR and CRLF to LF. The byte comparison above
   // happens before this independent TeX comparison with the export.
   const texText=text=>text.replace(/\r\n?/g,'\n').trim()
   const annotations=Array.from(html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g),m=>texText(decode(m[1])))
   const expected=[]
   for(const r of refs){
     assert(!verified.has(r.id))
     verified.add(r.id)
     if(r.text.startsWith('$$')){
       counts.transcripts++
       if(r.vector.assembly)counts.layers++
     }else counts.joined++
     for(const p of excerptMath(r.text,true))expected.push(texText(p.tex))
   }
   assert.deepEqual(annotations.sort(),expected.sort(),work+'/'+slug)
   assert.equal(count(html,/<math\b/g),expected.length)
   counts.math+=expected.length
   layered+=count(html,/<summary>Printed form<\/summary>/g)
 }
}
assert.equal(layered,counts.layers)
assert.equal(verified.size,selected.length)
assert.deepEqual([counts.joined,counts.transcripts,counts.layers,counts.paired],[48,329,37,2])
console.log(counts)
if(build)fs.writeFileSync(new URL('position-html.json',import.meta.url),JSON.stringify({build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),...counts},null,1)+'\n')
