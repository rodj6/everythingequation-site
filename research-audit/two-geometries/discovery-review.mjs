// Read-only audit after research:update, including corpus passages without
// any extracted result. Never turns a reading suggestion into a decision.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'

const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
const json=file=>JSON.parse(readFileSync(file,'utf8'))
const base='public/research-data/'
const rows=key=>readFileSync(base+key+'.jsonl','utf8').trim().split('\n').map(JSON.parse)
const manifest=json(base+'manifest.json')
const papers=rows('papers')
const corpus=rows('corpus')
const leads=rows('discoveries')
const structural=json('research-audit/structural-review.json')
const indexed=new Map(papers.map(t=>[t.id,t]))
assert.equal(indexed.size,papers.length)
assert.equal(manifest.revision,structural.revision)
const work='two-geometries'
const signs=id=>id.startsWith(work+':')
const before={
 revision:'a0284ff2efa3c40668b29074d8caf7a2fb737044ee87ef6bcaf5446344982112',
 works:205,current:111,sections:6686,structures:57,screened:7282,pairs:139,discoveries:59,translations:13,
 proposalsSha256:'1d8a8df0a54ceb56ae431b55b63a7a8553ce382be65d3f75731467384220993d',
 queueSha256:'b6a12d2847cce7f84307b712aa4df1f673c22a65e25490d624539b8c9c75a760'
}
const involving=c=>[...c.sources,c.target].some(signs)
const newPair=t=>signs(t.method.id)||signs(t.context.id)
const oldLeads=leads.filter(c=>!involving(c))
const oldPairs=structural.queue.filter(t=>!newPair(t))
const newLeads=leads.filter(involving)
const newPairs=structural.queue.filter(newPair)
const added=newLeads.filter(c=>c.origin==='AI-generated')
{
 assert.equal(added.length,8,'Check new comparative readings')
 assert.equal(digest(oldLeads),before.proposalsSha256,'Review changes to earlier proposals')
 assert.equal(digest(oldPairs),before.queueSha256,'Review changes to older reading pairs')
 assert.ok(newPairs.some(t=>signs(t.method.id))&&newPairs.some(t=>signs(t.context.id)))
 const issues=rows('problems').filter(r=>r.paper===work&&r.origin==='source-question')
 const needs=rows('ingredients').filter(r=>r.paper===work&&r.researchQuestion)
 assert.equal(issues.length,2)
 assert.equal(needs.length,2)
 for(const [item,anchor,page] of [['pair-zero','pair-question',13],['quotient-powers','power-question',19]]){
   const source=issues.find(t=>t.id===work+':problem:'+item)
   assert.ok(source.url.endsWith('#'+anchor)&&source.page===page)
   assert.ok(needs.some(r=>r.parent===source.id&&r.status==='proposed'&&r.url===source.url))
 }
 const translations=rows('translations')
 const trails=json(base+'trails.json')
 const instrument=json(base+'illustrations.json').instruments.find(t=>t.id==='observatory:signs')
 assert.equal(instrument.research.paper,work)
 assert.equal(instrument.research.exhibits.length,4)
 for(const c of added){
   assert.equal(c.status,'proposed')
   assert.ok(c.translation?.preserved&&c.translation?.lost)
   assert.deepEqual(translations.find(t=>t.id===c.id),c)
   const q=trails.questions.find(t=>t.id===c.id)
   const item=json('public'+q.path)
   assert.deepEqual(item.discovery,c)
   const endpoints=item.endpoints
   assert.ok(endpoints.some(e=>signs(e.id))&&endpoints.some(e=>!signs(e.id)))
   for(const e of endpoints){
      assert.equal(indexed.get(e.paper)?.status,'current')
      assert.ok(e.relations.some(file=>json('public'+file).some(l=>l.id===c.id)))
   }
   if(q.instruments.includes(instrument.id)){
     assert.ok(instrument.questions.includes(q.path))
     assert.ok(item.illustrations.some(i=>i.research?.paper===work))
   }
 }
}

// Deliberately broad retrieval for a second reading only, including proofs,
// examples, non-result prose and history. Count distinct sections per theme.
// A hit can be incidental and a silent section can use different vocabulary.
const themes={
 orientation:/mod(?:ulo)?\s+(?:a\s+|the\s+)?(?:global )?sign|congruence grid|local signs?|global sign|globally isomorphic ordered/i,
 form:/(?:euclidean (?:space|configuration|families|metric|embedding)|eigenvalues?|inertia|signature|distance matrix).{0,140}(?:squared distance|gram matrix|positive and negative|quadratic form|half-plane|midpoint)|(?:gram matrix|midpoint|non[- ]euclidean|squared distance).{0,140}(?:distance|embedding|eigenvalues?|positive|rank|form)/i,
 joint:/(?:kernel|overlap|entrywise|positive definite|positive semidefinite).{0,110}(?:entrywise power|hadamard power|strictly positive definite|entrywise maximum)|hamming (?:cube|distance)|binary chart|signs?.{0,110}gaussian law|two angular factors/i,
 ambiguity:/(?:faithful reparameterization|fibre[- ]descent|fiber[- ]descent|smallest enrichment|changing the (?:preparation|experiment)|same (?:readout|observation|record).{0,140}(?:distinct|different|separat))/i,
 character:/finite fourier|discrete fourier|character orthogonality|finite group.{0,120}character|character sums?|walsh/i
}
const set=Object.groupBy(corpus,t=>t.paper)
const domains={},passages={}
for(const paper of papers){
 if(paper.id===work)continue
 const chapters=set[paper.id]
 assert.equal(chapters.length,paper.chapterCount)
 const d=domains[paper.domain]??={works:0,current:0,sections:0,retrieval:{}}
 d.works++
 d.current+=Number(paper.status==='current')
 d.sections+=chapters.length
 for(const c of chapters){
   const text=c.text.replace(/\s+/g,' ')
   for(const [key,test] of Object.entries(themes)){
     if(!test.test(text))continue
     d.retrieval[key]=(d.retrieval[key]||0)+1
     const target=passages[paper.id]??={status:paper.status,suggestions:{}}
     ;(target.suggestions[key]??=[]).push(c.id)
   }
 }
}
const after={revision:manifest.revision,works:papers.length,current:papers.filter(p=>p.status==='current').length,
 sections:corpus.length,structures:manifest.counts.structures,screened:structural.examined,pairs:structural.queue.length,
 discoveries:leads.length,translations:manifest.counts.translations,
 earlierProposalsIntact:digest(oldLeads)===before.proposalsSha256,earlierPairsIntact:digest(oldPairs)===before.queueSha256}
console.log(JSON.stringify({scope:'Pre-existing sections screened independently. Historical and superseded works are excluded from active matching. Suggestions are private retrieval pointers only.',before,after,
 proposed:newLeads.map(c=>({id:c.id,method:c.method,source:c.sources.some(signs),target:signs(c.target),title:c.title})),
 structural:newPairs.map(t=>[t.family,t.method.id,t.context.id]),domains,passages},null,2))
