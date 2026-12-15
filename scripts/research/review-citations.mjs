/**
 * Check all editorial source-reference pins from the authoritative material,
 * not from the previous graph. Without --accept this is a read-only command.
 * Acceptance is deliberately per relationship (a joint claim is indivisible).
 */
import fs from 'node:fs'
import {editions} from './editions.mjs'
import {sources} from './sources.mjs'
import {extract,digest} from './records.mjs'

const path='content/research-editions/relationships.json'
const citations=JSON.parse(fs.readFileSync(path,'utf8'))
const [mode,key,token,note,...extra]=process.argv.slice(2)
const accepting=mode==='--accept'
if ((mode && mode!=='--show' && !accepting) || extra.length || (accepting
  ? (!note?.trim() || !key || !token) : (token || note || mode&&!key))) {
  throw Error('Usage: node scripts/research/review-citations.mjs [--show EDGE | --accept EDGE TOKEN "reason reviewed"]')
}
const review=key ? citations.filter(c=>c.id===key) : citations
if(!review.length || key && review.length!==1) throw Error('Expected one known relationship ID')
const needed=new Set(review.flatMap(c=>[...c.sources,c.target]))
const publicationIDs=new Set(Array.from(needed,id=>id.split(':')[0]))
const works=editions(publicationIDs)
if([...publicationIDs].some(id=>!works.some(p=>p.id===id))) {
  works.push(...sources().filter(p=>publicationIDs.has(p.id)))
}
const rows=new Map(works.filter(p=>publicationIDs.has(p.id)).flatMap(p=>extract(p))
  .filter(r=>needed.has(r.id)).map(r=>[r.id,r]))
let changed=0
for (const edge of review) {
  if (edge.status!=='source-reference' || !edge.reason?.trim() || !edge.sources?.length) {
    throw Error('Only reviewed, source-attributed references belong here. Check '+edge.id)
  }
  const pins=[...edge.sources,edge.target].map(id=>{
    const r=rows.get(id)
    if (!r) throw Error('Missing endpoint. Inspect IDs before considering a remap of '+id)
    if (mode==='--show') console.log('\n'+r.id+'  '+r.url+'\n'+r.text)
    return {id,url:r.url,page:r.annotation?.source.page??r.page,version:r.version,paper:r.paper,digest:digest(r.text)}
  })
  const signature=digest([edge.id,edge.sources,edge.target,edge.type,edge.reason,pins])
  const current=edge.evidence?.every((x,i)=>{
    const y=pins[i]
    return y && x.id===y.id && x.url===y.url && x.version===y.version && x.page===y.page && x.digest===y.digest
  }) && edge.evidence.length===pins.length
  if (!current || mode==='--show') console.log('\n'+edge.id+'  '+(current?'current':'changed')+'\n'+edge.reason+'\nReview token '+signature)
  if (current) continue
  if (!accepting) {changed++;continue}
  if (signature!==token) throw Error('The text or claim has changed since inspection. Repeat --show.')
  edge.history.push({reviewer:'Explicit source review',date:new Date().toISOString().slice(0,10),
    scope:note,previous:edge.evidence})
  edge.evidence=pins
  fs.writeFileSync(path,JSON.stringify(citations,null,2)+'\n')
}
console.log(review.length+' source references checked. '+changed+' awaiting review.')
if(changed) process.exitCode=1

