// Run from the site root. Check the private research reading against the
// current source adapters. Only --refresh replaces the review snapshot.
import {sources} from '../scripts/research/sources.mjs'
import {editions} from '../scripts/research/editions.mjs'
import {extract,digest} from '../scripts/research/records.mjs'
import {discover,traceRequirements} from '../scripts/research/discovery.mjs'
import {readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const [mode,...extra]=process.argv.slice(2)
if(extra.length || mode && mode!=='--refresh')throw Error('Run with no arguments, or --refresh to save a new comparison.')
const read=name=>JSON.parse(readFileSync('content/research-editions/'+name+'.json','utf8'))
const notes=read('annotations')
const papers=[...editions(),...sources()]
const all=papers.flatMap(p=>extract(p,notes))
const lookup=new Map(all.map(r=>[r.id,r]))
assert.equal(lookup.size,all.length,'Duplicated source ID')
const candidates=discover(all)
const methods=Object.fromEntries(Object.entries(Object.groupBy(candidates,r=>r.method)).map(([name,c])=>[name,c.length]))
const details={
  sources:papers.length,records:all.length,
  numberedSourceQuestions:all.filter(x=>x.origin==='numbered-source-question').length,
  editorialIngredients:all.filter(x=>x.researchQuestion).length,
  candidates:candidates.length,methods,editorialAnnotations:Object.keys(notes).length,
}
const annotations=read('annotation-sources')
const check=(row,pin)=>{
  assert.ok(pin && row,'Source or pin missing')
  assert.equal(row.url,pin.url,row.id)
  assert.equal(row.version,pin.version,row.id)
  assert.equal(digest(row.text),pin.digest,row.id)
}
for(const id of Object.keys(notes))check(lookup.get(id),annotations[id])
const refs=read('relationships')
for(const r of [...refs,...candidates]){
  assert.deepEqual(r.evidence.map(p=>p.id),[...r.sources,r.target],r.id)
  for(const pin of r.evidence){
    const row=lookup.get(pin.id)
    check(row,pin)
    if(r.status==='source-reference')assert.equal(row.page,pin.page,pin.id)
  }
}
console.log(details)
const report=readFileSync('research-audit/discovery-findings.md','utf8')
const urls=new Set(all.map(x=>x.url))
for(const [,u] of report.matchAll(/\]\((\/[^)]+)\)/g))assert.ok(urls.has(u),'Check location '+u)
const ids=new Set([...refs,...candidates].map(r=>r.id))
for(const [id] of report.matchAll(/\b(?:discovery|reading)-[a-f0-9]{16}\b/g))assert.ok(ids.has(id),'Check finding '+id)
const snapshot={
  scope:'Extraction snapshot. Counts are indexing measurements. Proposed matches remain unverified.',
  details,explicitReferences:refs.length,
  examples:candidates.map(({id,type,status,sources,target,title,evidence,method})=>
    ({id,type,status,sources,target,title,method,urls:evidence.map(x=>x.url)})),
  residuals:traceRequirements(all,'quintic:corollary:2.4'),
}
const file='research-audit/discovery-checks.json'
if(mode==='--refresh')writeFileSync(file,JSON.stringify(snapshot,null,2)+'\n')
else assert.deepEqual(snapshot,JSON.parse(readFileSync(file,'utf8')),'Snapshot changed. Review the source differences before refreshing.')

