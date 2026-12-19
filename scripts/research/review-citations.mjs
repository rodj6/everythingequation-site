/**
 * Check all editorial source-reference pins from the authoritative material,
 * not from the previous graph. Only --accept and --session write reviews.
 * Acceptance is deliberately per relationship (a joint claim is indivisible).
 */
import fs from 'node:fs'
import {createInterface} from 'node:readline'
import {editions} from './editions.mjs'
import {sources} from './sources.mjs'
import {extract,digest} from './records.mjs'

const path='content/research-editions/relationships.json'
const citations=JSON.parse(fs.readFileSync(path,'utf8'))
const [mode,key,token,note,...extra]=process.argv.slice(2)
// Keep the extracted sources hot for a sequence of independent, signed
// locator reviews. Each acceptance still names one edge, token and reason.
const session=mode==='--session'
if(session&&key)throw Error('Use --session without positional arguments.')
const accepting=mode==='--accept'
if ((mode && mode!=='--show' && !accepting && !session) || extra.length || (accepting
  ? (!note?.trim() || !key || !token) : (token || note || mode&&!key&&!session))) {
  throw Error('Usage: node scripts/research/review-citations.mjs [--session | --show EDGE | --accept EDGE TOKEN "reason reviewed"]')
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
const pending=new Map()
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
  if(!current && session){
    const diff=pins.flatMap((p,i)=>{
      const prior=edge.evidence?.[i]
      if(!prior||p.id!==prior.id||p.url!==prior.url||p.version!==prior.version||p.digest!==prior.digest)
        return [p.id+' TEXT/LOCATOR CHANGE']
      return p.page===prior.page?[]:[p.id+' '+prior.page+'→'+p.page]
    })
    console.log(edge.id,signature,diff.join(', '))
    pending.set(edge.id,{edge,pins,signature})
    continue
  }
  if (!current || mode==='--show') console.log('\n'+edge.id+'  '+(current?'current':'changed')+'\n'+edge.reason+'\nReview token '+signature)
  if (current) continue
  if (!accepting) {changed++;continue}
  if (signature!==token) throw Error('The text or claim has changed since inspection. Repeat --show.')
  edge.history.push({reviewer:'Explicit source review',date:new Date().toISOString().slice(0,10),
    scope:note,previous:edge.evidence})
  edge.evidence=pins
  fs.writeFileSync(path,JSON.stringify(citations,null,2)+'\n')
}
if(session){
  let original=fs.readFileSync(path,'utf8')
  console.log('Ready for one EDGE TOKEN REASON per review, or end')
  const input=createInterface({input:process.stdin})
  for await(const line of input){
    if(line==='end')break
    const [id,sig,...words]=line.trim().split(/\s+/)
    const item=pending.get(id)
    if(!item||sig!==item.signature||!words.length){console.error('No matching pending review',id);continue}
    if(fs.readFileSync(path,'utf8')!==original)throw Error('Relationships changed, repeat review')
    const {edge,pins}=item
    edge.history.push({reviewer:'Explicit source review',date:new Date().toISOString().slice(0,10),scope:words.join(' '),previous:edge.evidence})
    edge.evidence=pins
    original=JSON.stringify(citations,null,2)+'\n'
    fs.writeFileSync(path,original)
    pending.delete(id)
    console.log('Accepted',id)
    if(!pending.size)break
  }
  input.close()
  process.stdin.pause()
  changed=pending.size
}
console.log(review.length+' source references checked. '+changed+' awaiting review.')
if(changed) process.exitCode=1

