/** Inspect the public streams and reproduce bounded examples. Run after the research update.
 * The examples test numerical implications, never the validity of an entire theorem.
 */
import fs from 'node:fs'
import assert from 'node:assert/strict'

const load=path=>JSON.parse(fs.readFileSync(path,'utf8'))
const base='public/research-data/'
const stream=key=>fs.readFileSync(base+key+'.jsonl','utf8').trim().split('\n').map(JSON.parse)
const books=['sequence-fields','measured-subspaces','fixed-prime','integral-images','common-integral-images','common-arithmetic-integers']
const arithmetic=id=>books.includes(id.split(':')[0])
const relevant=r=>[...r.sources,r.target].some(arithmetic)
const report={
 revision:load(base+'manifest.json').revision,
 scope:'Graph and finite example checks. The comparisons are proposals. No proof certification.',
 books:{},
}
const edges=stream('connections').filter(relevant)
const citations=edges.filter(e=>e.status==='source-reference')
const leads=load(base+'discoveries.json').filter(relevant)
const papers=stream('papers')
const manuscriptPages=load('research-audit/iv-vi/pdf-map.json')
const records=new Map()
const summary=rows=>Object.fromEntries(Object.entries(Object.groupBy(rows,r=>r.kind)).map(([k,v])=>[k,v.length]))
for(const [i,book] of books.entries()){
 const work=load(base+'work/'+book+'.json')
 assert.equal(work.programme,'/arithmetic')
 assert.ok(papers.some(p=>p.id===book&&(p.doi??null)===(work.doi??null)&&p.credit===work.credit))
 const rows=work.parts.flatMap(part=>load('public'+part))
 const isAuthorTex=work.extraction==='author-tex'
 assert.equal(rows.length,work.recordCount)
 for(const row of rows){
   assert.equal(row.credit,work.credit)
   assert.ok(row.url && row.version,row.id)
   if(row.kind==='publication'){
     assert.equal(row.origin,'edition-metadata')
     assert.equal(row.id,book+':publication:edition')
     assert.equal(row.url,work.url)
   }else assert.ok(Number.isInteger(row.page)&&row.page>0,row.id)
   if(!isAuthorTex)assert.ok(row.transcriptionWarning)
   records.set(row.id,row)
 }
 let labels
 if(isAuthorTex){
   const audit=load('research-audit/editorial-audit-'+book+'.json')
   assert.deepEqual(audit.issues,[],book+' editorial audit issues')
   // Join by actual route and fragment, including unnumbered appendix
   // statements and proof openings. A chapter's first page is insufficient.
   const positions=manuscriptPages[book]
   assert.equal(Object.keys(positions).length,work.chapterCount)
   const byUrl=new Map(rows.filter(r=>r.origin==='author-tex').map(r=>[r.url,r]))
   for(const [slug,chapter] of Object.entries(positions)){
    for(const [id,page] of Object.entries(chapter.pages)){
     if(id.startsWith('fig'))continue
     const url=work.url+'/'+slug+'#'+id
     const found=byUrl.get(url)
     assert.ok(found,url+' missing from the research index')
     assert.equal(found.page,page,url+' physical page')
    }
   }
   labels=rows.filter(r=>['theorem','proposition','corollary','lemma','definition','example'].includes(r.kind)&&r.number)
   if(audit.storageMode==='gz'){
     assert.equal(audit.compiledChapters,audit.totalChapters,book+' must be completely compiled')
     assert.equal(audit.chapters.length,audit.totalChapters,book+' audit chapters length')
     assert.ok(labels.length>0,book+' numbered statements')
   }else{
     assert.equal(labels.length,Object.entries(audit.proofsAndResults).filter(([k])=>k!=='proof').reduce((s,[,n])=>s+n,0),book+' statement count')
   }
 }else{
   const source=load('research-audit/'+book+'/statements.json')
   labels=source.map(item=>{
     const id=book+':'+item.kind.toLowerCase()+':'+item.number
     const r=records.get(id)
     assert.ok(r,id)
     assert.equal(r.page,item.page,id)
     assert.equal(r.url.split('#')[0],item.url.split('#')[0],id)
     assert.equal(r.url.split('#')[1],item.anchor,id)
     return r
   })
 }
 const printed=labels.filter(r=>['theorem','proposition','corollary','lemma'].includes(r.kind))
 const proofEdges=edges.filter(e=>e.type==='proof-of'&&e.target.startsWith(book+':'))
 const imported=citations.filter(e=>e.type==='imported-result'&&e.target.startsWith(book+':'))
 const assembled=citations.filter(e=>['input-to-proof','uses-result'].includes(e.type)&&e.target.startsWith(book+':'))
 if(book==='common-arithmetic-integers'){
   const manuscriptProofs=rows.filter(r=>r.kind==='proof'&&r.origin!=='editorial-argument-locator')
   const audit=load('research-audit/editorial-audit-'+book+'.json')
   assert.equal(manuscriptProofs.length,audit.chapters.reduce((sum,c)=>sum+c.proofs,0))
 }
 for(const r of printed)assert.ok([...proofEdges,...imported,...assembled].some(e=>e.target===r.id),r.id)
 assert.equal(proofEdges.length,rows.filter(r=>r.kind==='proof').length)
 for(const proof of rows.filter(r=>r.kind==='proof'))assert.ok(proofEdges.some(e=>e.sources.includes(proof.id)&&e.target===book+':'+proof.proofTarget),proof.id+' missing proof target')
 const referenceCount=citations.filter(e=>e.target.startsWith(book+':')).length
 const analyses=rows.filter(r=>r.annotation)
 const tasks=rows.filter(r=>r.researchQuestion)
 assert.equal(tasks.length,[3,0,4,0,2,3][i])
 assert.equal(analyses.length,[11,5,15,6,19,28][i])
 for(const r of tasks)assert.equal(records.get(r.parent).origin,'source-question',r.id)
 for(const r of analyses)assert.equal(r.page,r.annotation.source.page,r.id)
 report.books[book]={work:work.url,doi:work.doi,sections:work.chapterCount,rows:rows.length,counts:summary(rows),
   numberedStatements:labels.length,numberedResults:printed.length,proofLinks:proofEdges.length,
   argumentLocators:rows.filter(r=>r.origin==='editorial-argument-locator').length,
   imported:imported.map(e=>e.target),annotated:analyses.length,
   sourceReadout:analyses.filter(r=>r.annotation.shadow).map(r=>r.id),
   documentedReferences:referenceCount,
   questions:tasks.map(r=>({id:r.id,source:r.parent,url:r.url})),
   discoveryLinks:leads.filter(e=>[...e.sources,e.target].some(id=>id.startsWith(book+':'))).length}
}
for(const lead of leads)assert.equal(lead.status,'proposed')
const shadowWorks=['target-relative-necessity-of-completion','canonical-minimal-source-completion',
 'non-source-projection-and-internal-identifiability','source-readout-non-equivalence']
for(const work of shadowWorks){
  assert.ok(citations.some(e=>e.sources.some(id=>id.startsWith(work+':'))),work)
  assert.ok(leads.some(e=>e.sources.some(id=>id.startsWith(work+':'))),work)
}
assert.ok(leads.some(e=>e.target==='paths-records:theorem:3.1'&&e.sources.includes('fixed-prime:example:11.6')))
assert.ok(leads.some(e=>e.target==='sequence-fields:ingredient:intrinsic-separation'&&e.missing.length))
assert.ok(leads.some(e=>e.target==='fixed-prime:ingredient:every-object'&&e.missing.length))
assert.ok(leads.some(e=>e.target==='fixed-prime:theorem:3.3'&&e.missing.includes('tensor:fixed-geometry-satisfies-definition-three-one')))
assert.ok(papers.some(p=>p.id==='common-arithmetic-integers'&&p.chapterCount===279),'Paper V must be fully indexed (279 units) in /discovery')
// Preserve 142 reviewed references and the two added contextual readings.
// Count the eleven exact-volume bibliography links separately.
const bibliographic=citations.filter(e=>e.type==='cites-publication')
assert.equal(citations.length-bibliographic.length,144)
assert.deepEqual(bibliographic.map(e=>e.sources[0]).sort(),[
 ...[1,2,3,4,5].map(n=>'arithmetic-spectral-bridge:reference:'+n),
 ...[20,61,62,72,73].map(n=>'reflective-mathematics:reference:'+n),
 'sounding-the-source:reference:5'
].sort())
for(const e of bibliographic)assert.equal(records.get(e.target)?.kind,'publication',e.target)
report.recordCount=records.size
report.citations=citations.map(e=>({id:e.id,sources:e.sources,target:e.target,type:e.type}))
report.proposals=leads.map(({id,type,sources,target,method,title,missing})=>({id,type,sources,target,method,title,missing}))

// Paper III Example 11.6 versus Paths and Records Theorem 3.1.
// Reproduce the two-sign distribution. Correlation of the signs and
// correlation of the Gaussian variables are distinct parameters.
const signs=[-1,1]
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-12)
const pairChecks=[]
for(const C of [-1,-.5,0,.5,1]){
 const rho=Math.sin(Math.PI*C/2)
 const g=Math.acos(rho)/Math.PI
 const meet=(1-g)/2
 const row=.5-meet
 close(row,g/2)
 let sum=0
 for(const a of signs)for(const b of signs){
   const p=(1+C*a*b)/4
   sum+=p
   close(p,a===b?meet:row)
 }
 close(sum,1)
 pairChecks.push({C,rho,disagreement:g,intersection:meet,row})
}
for(const a of pairChecks)for(const b of pairChecks)close(Math.abs(a.disagreement-b.disagreement),Math.abs(a.C-b.C)/2)
const parity=(x,y,z)=>(1+.5*x*y*z)/8
for(const a of signs)for(const b of signs)close(parity(a,b,-1)+parity(a,b,1),.25)
assert.notEqual(parity(1,1,1),parity(-1,-1,-1))
report.signLaw={pairChecks,oddParity:{coefficient:.5,positiveTriple:parity(1,1,1),negativeTriple:parity(-1,-1,-1),
 scope:'The odd-parity law violates the global sign-reversal symmetry of any centred Gaussian at zero thresholds. Admissibility of paths is a separate requirement.'}}

// Appendix H.3 integer distances. Test equality of the gap before scaling
// by 4π²/n², so neither branch uses floating point to identify ties.
const gaps=[]
for(let n=3;n<=49;n+=2){
 const D=x=>Math.min(x%n,n-x%n)**2
 const computed=[]
 for(let shift=1;shift<n/2;shift++){
   let delta=Infinity
   for(let x=0;x<n;x++)for(let y=0;y<x;y++){
     delta=Math.min(delta,Math.max(Math.abs(D(x)-D(y)),Math.abs(D(x+shift)-D(y+shift))))
   }
   assert.equal(delta,Math.min(shift+Number(shift%2===0),n-2*shift))
   computed.push(delta)
 }
 if([7,49].includes(n)){
   const maximum=Math.max(...computed)
   assert.equal(maximum,(n+2)/3)
   const best=computed.indexOf(maximum)+1
   assert.equal(best,(n-1)/3)
   assert.equal(computed.lastIndexOf(maximum),best-1)
   gaps.push({n,best,maximum,shifts:computed})
 }
}
report.phaseChecks={range:'Every legal shift at every odd n between 3 and 49 inclusive',gaps}
fs.writeFileSync('research-audit/arithmetic-discovery.json',JSON.stringify(report,null,2)+'\n')
console.log('Verified',report.recordCount,'new records,',citations.length,'citations and',leads.length,'proposals.')

