// Independent reader of released files. No site imports, no generation.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
const sha=x=>createHash('sha256').update(x).digest('hex')
const base='/research-data/'
const input=path=>fs.readFileSync('public'+path)
const manifest=JSON.parse(input(base+'manifest.json'))
const used=new Set()
const fetchFile=path=>{
  assert.ok(path.startsWith(base)&&!path.includes('..'),path)
  const body=input(path)
  assert.equal(sha(body),manifest.files[path.slice(base.length)].sha256,path)
  used.add(path)
  return body
}
const read=path=>JSON.parse(fetchFile(path))
const cache=new Map()
const lookup=(path,id)=>{
  if(!cache.has(path))cache.set(path,new Map(read(path).map(r=>[r.id,r])))
  const r=cache.get(path).get(id)
  assert.ok(r,id+' not in '+path)
  return r
}
const works=read(base+'catalog.json').works
const counts={works:works.length,records:0,zeroLink:0,questions:0,ai:0,endpoints:0,proofLinks:0,recordAliases:0,plates:0}
let cost=[]
for(const work of works){
  const w=read(work.index)
  const groups=w.relations.map(p=>read(p))
  const joins=new Map()
  groups.forEach((group,i)=>{
    const ids=new Set(group.flatMap(e=>[e.target,...e.sources]))
    for(const id of ids){
      if(!joins.has(id))joins.set(id,[])
      joins.get(id).push(i)
    }
  })
  for(const r of w.records){
    counts.records++
    assert.deepEqual(r.relations,joins.get(r.id)||[],r.id)
    if(!r.relations.length)counts.zeroLink++
    if(w.id==='common-arithmetic-integers'){
      const bytes=ix=>ix.reduce((n,i)=>n+manifest.files[w.relations[i].slice(base.length)].bytes,0)
      cost.push({id:r.id,bytes:bytes(r.relations),all:bytes(w.relations.map((_,i)=>i))})
    }
  }
  assert.equal(w.chapterCount,w.textParts.flatMap(p=>p.sections).length,w.id)
}
function checkEndpoint(e){
  const r=lookup(e.record,e.id)
  assert.equal(e.url,r.url)
  assert.equal(r.version,e.version)
  assert.equal(r.paper,lookup(e.text,e.section).paper)
  if(e.parent)assert.equal(lookup(e.parent.record,e.parent.id).id,r.parent)
  for(const p of e.proofLocators){
    assert.equal(lookup(p.record,p.id).url,p.url)
    assert.ok(e.relations.some(file=>read(file).some(l=>l.type==='proof-of'&&l.target===r.id&&l.sources.includes(p.id))))
    counts.proofLinks++
  }
  for(const p of e.sameWording){
    assert.equal(lookup(p.record,p.id).url,p.url)
    counts.recordAliases++
  }
  counts.endpoints++
  return r
}
const index=read(manifest.trails), illustrations=read(index.illustrations)
const leads=read(base+'discoveries.json')
assert.deepEqual(index.questions.map(q=>q.id),leads.map(q=>q.id))
for(const [i,q] of index.questions.entries()){
  const {discovery:d,endpoints,illustrations:examples,experiments}=read(q.path)
  assert.deepEqual(experiments.map(e=>e.id),q.experiments)
  for(const entry of experiments){
    const item=illustrations.experiments.find(t=>t.id===entry.id)
    assert.ok(item&&item.questions.includes(q.path)&&item.url===entry.url&&item.scope===entry.scope)
    const hits=item.passages.map(p=>p.record).filter(id=>[...d.sources,d.target].includes(id))
    assert.ok(hits.length)
    assert.deepEqual(entry.citations,hits)
  }
  assert.deepEqual(d,leads[i])
  assert.deepEqual(endpoints.map(e=>e.id),[...d.sources,d.target])
  assert.equal(d.status,'proposed')
  counts.questions++
  if(d.origin==='AI-generated')counts.ai++
  for(const [j,e] of endpoints.entries()){
    const r=checkEndpoint(e),pin=d.evidence[j]
    assert.equal(pin.id,r.id)
    assert.equal(pin.digest,sha(r.text))
    assert.equal(pin.version??null,r.version??null)
    assert.ok(e.relations.some(file=>read(file).some(l=>l.id===q.id)),e.id)
    if(pin.pdfSha256){
      assert.equal(sha(input(pin.pdf)),pin.pdfSha256)
      assert.equal(pin.pdf,e.pdf)
    }
  }
  for(const example of examples){
    const item=illustrations.instruments.find(x=>x.id===example.instrument)
    assert.ok(item.questions.includes(q.path)&&item.passages.some(p=>p.record===example.cited))
  }
}
for(const item of [...illustrations.instruments,...illustrations.experiments]){
  counts.plates+=item.examples?.length||0
  for(const p of item.passages.filter(p=>p.record)){
    const r=checkEndpoint(p.endpoint)
    if(p.digest)assert.equal(sha(r.text),p.digest)
    assert.equal(r.id,p.record)
    assert.equal(r.url,p.url)
    assert.equal(r.page,p.page)
    assert.equal(p.pdf,p.endpoint.pdf+'#page='+p.page)
  }
}
counts.editionExperiments=illustrations.experiments.length
const quantile=p=>cost[Math.floor(p*(cost.length-1))].bytes
cost.sort((a,b)=>a.bytes-b.bytes)
const stats={revision:manifest.revision,counts,distinctFilesRead:used.size,
 paperV:{records:cost.length,allLinkParts:cost[0].all,p50:quantile(.5),p95:quantile(.95),max:quantile(1),
   average:cost.reduce((n,x)=>n+x.bytes,0)/cost.length,example:cost.find(x=>x.id.endsWith(':proposition:19.3'))}}
console.log(stats)
fs.writeFileSync(new URL('trail-check.json',import.meta.url),JSON.stringify(stats,null,2)+'\n')

