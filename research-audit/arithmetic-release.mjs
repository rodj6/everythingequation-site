/** Cross-check the arithmetic feature, its production readers and the public research resources. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const UNMINTED_DOIS=['10.5281/zenodo.25318869']
const read=path=>fs.readFileSync(path,'utf8').replaceAll('\r\n','\n')
const json=path=>JSON.parse(read(path))
const audit=name=>json('research-audit/'+name+'.json')
const hash=path=>createHash('sha256').update(fs.readFileSync(path)).digest('hex')
function assertNoUnmintedDois(text,context){
 for(const forbidden of UNMINTED_DOIS)assert.ok(!text.includes(forbidden),context+' contains unminted DOI '+forbidden)
}
for(const file of ['content/research-editions/catalog.json','content/papers.yaml','research-audit/arithmetic-publications.json','public/llms-full.txt']){
 assertNoUnmintedDois(read(file),file)
}
const app='.next/server/app/'
const graph=json(app+'graph.json.body')
const manifest=json('public/research-data/manifest.json')
const revision=manifest.revision
const checks=audit('reconciled')
const metadata=audit('arithmetic-metadata')
const browser=audit('arithmetic-browser')
const discovery=audit('arithmetic-discovery')
const passages=audit('arithmetic-passages')
const headings=audit('arithmetic-headings')
for(const output of [discovery,headings,checks])assert.equal(output.revision,revision)
const ids=Object.keys(json('src/app/arithmetic/abstracts.json'))
const summary={revision,programme:'/arithmetic',books:[],totalPages:0,pdfTranscriptPages:0,totalChapters:0,numberedStatements:0,numberedEquations:0,recordCount:0}
for(const id of ids){
 const workRaw=read('public/research-data/work/'+id+'.json')
 assertNoUnmintedDois(workRaw,'work/'+id+'.json')
 const work=JSON.parse(workRaw)
 const p=metadata.publications.find(p=>p.id===id)
 assert.ok(p,id+' missing from arithmetic-metadata')
 assert.equal(p.sha256,hash('public'+work.pdfUrl))
 assert.equal(work.doi??null,p.doi??null)
 assert.equal(work.programme,summary.programme)
 assert.ok(graph.edges.some(e=>e.from==='arithmetic'&&e.to==='paper:'+id))
 const chapters=work.chapters
 if(work.extraction==='pdf-transcript'){
  const mapping=audit(id+'/source-map')
  const labels=audit(id+'/statements')
  const coverage=audit(id+'/coverage')
  const numbers=Object.values(audit('pdf-numbers')[id]).flat()
  assert.ok(numbers.length>0&&labels.length>0)
  assert.equal(mapping.pdfSHA256,p.sha256)
  assert.deepEqual(coverage.pages.map(p=>p.page),Array.from({length:p.pages},(_,i)=>i+1))
  assert.equal(chapters.length,mapping.chapters.length)
  for(const chapter of chapters){
   const slug=chapter.url.split('/').at(-1)
   const found=graph.edges.find(e=>e.from==='paper:'+id&&e.to==='edition:'+id+':'+slug)
   assert.ok(found,chapter.url)
   const digest=mapping.chapters.find(m=>m.url===chapter.url).htmlSHA256
   const checked=auditChapters().find(r=>r.route===chapter.url)
   assert.equal(checked.sha256,digest)
  }
  summary.books.push({id,doi:p.doi??null,identifier:p.identifier,publisher:p.publisher,extraction:work.extraction,pages:p.pages,chapters:chapters.length,statements:labels.length,
   numberedEquations:numbers.length,records:work.recordCount,counts:mapping.counts})
  summary.pdfTranscriptPages+=p.pages
  summary.numberedStatements+=labels.length
  summary.numberedEquations+=numbers.length
 }else{
  const edAudit=audit('editorial-audit-'+id)
  assert.equal(edAudit.sha256,p.sha256)
  assert.deepEqual(edAudit.issues,[])
  assert.equal(chapters.length,edAudit.chapters.length)
  for(const chapter of chapters){
   const slug=chapter.url.split('/').at(-1)
   const found=graph.edges.find(e=>e.from==='paper:'+id&&e.to==='edition:'+id+':'+slug)
   assert.ok(found,chapter.url)
   const digest=edAudit.chapters.find(m=>m.url===chapter.url).htmlSHA256
   const checked=auditChapters().find(r=>r.route===chapter.url)
   assert.equal(checked.sha256,digest)
  }
  const statementCount=edAudit.storageMode==='gz'
   ? work.records.filter(r=>['theorem','proposition','corollary','lemma','definition','example','remark'].includes(r.kind)&&/^[A-Z0-9]+(?:\.[0-9]+)?$/.test(r.id.split(':')[2]||'')).length
   : Object.entries(edAudit.proofsAndResults||{}).filter(([k])=>k!=='proof').reduce((a,[,v])=>a+v,0)
  // V also contains 224 unnumbered results and 18 prose proofs. Keep the
  // numbered statement total distinct from the full block inventory.
  const printed=audit('iv-vi/pdf-comparison')[id]
  assert.equal(printed.pdfSha256,p.sha256)
  const blocks=Object.entries(edAudit.proofsAndResults)
  const resultCount=blocks.filter(([k])=>!['proof','prose_proof'].includes(k)).reduce((n,[,v])=>n+v,0)
  const proofCount=edAudit.proofsAndResults.proof+(edAudit.proofsAndResults.prose_proof??0)
  const unnumbered=blocks.filter(([k])=>k.startsWith('prose_')&&k!=='prose_proof').reduce((n,[,v])=>n+v,0)
  assert.equal(resultCount,printed.totals.results)
  assert.equal(proofCount,printed.totals.proofs)
  assert.equal(statementCount+unnumbered,resultCount,id+' numbered and unnumbered statements')
  // Count labels, including multiple labels on aligned rows and the
  // manuscript's explicit local tags. These differ from display counts.
  const eqCount=work.parts.reduce((count,path)=>count+json('public'+path)
   .filter(r=>r.kind==='equation')
   .reduce((n,r)=>n+(r.numbers?.length??Number(!!r.number)),0),0)
  const expectedLabels={'integral-images':53,'common-arithmetic-integers':3022,'common-integral-images':42}
  assert.equal(eqCount,expectedLabels[id],id+' labelled equations, including local tags')
  assert.equal(eqCount,printed.totals.equationLabels)
  summary.books.push({id,doi:p.doi??null,identifier:p.identifier,publisher:p.publisher,extraction:work.extraction,pages:p.pages,chapters:chapters.length,statements:statementCount,
   numberedEquations:eqCount,records:work.recordCount,counts:edAudit.storageMode==='gz'?{compiledChapters:edAudit.compiledChapters,totalChapters:edAudit.totalChapters,figures:(edAudit.figures||[]).length,tables:edAudit.chapters.reduce((a,c)=>a+(c.tables||0),0),proofs:proofCount,unnumberedResults:unnumbered}:edAudit.proofsAndResults})
  summary.numberedStatements+=statementCount
  summary.numberedEquations+=eqCount
 }
 summary.totalPages+=p.pages
 summary.totalChapters+=chapters.length
 summary.recordCount+=work.recordCount
}
function auditChapters(){
 return auditChapters.cached??=audit('chapter-browser').checks
}
assert.equal(summary.recordCount,discovery.recordCount)
assert.equal(metadata.chapters,summary.totalChapters)
assert.equal(metadata.notationFiles,summary.pdfTranscriptPages)
assert.deepEqual(metadata.dynamicCitations.pending,[],'Run arithmetic-metadata.mjs --http against production before release')
assert.deepEqual(metadata.dynamicCitations.checked,json('public/research-data/work/common-arithmetic-integers.json').chapters.map(c=>c.url))
assert.equal(metadata.citationMetadata,summary.totalChapters+2*ids.length)
assert.deepEqual(browser.errors,[])
assert.equal(browser.views.length,5)
assert.ok(browser.views.some(v=>v.discovery?.length>=14&&new Set(v.discovery.map(d=>d.wanted.split(':')[0])).size===6))
assert.ok(passages.length>=12&&passages.every(p=>p.open&&p.views.length===2&&p.views.every(v=>v.empty===0&&v.overflow<=1)))
const feature=read(app+'arithmetic.html')
assertNoUnmintedDois(feature,'arithmetic.html')
for(const p of passages)assert.ok(feature.includes('href="'+p.href+'"'),p.href)
for(const page of ['index','papers','source-readout','discovery','research-map','framework']){
 assert.ok(read(app+page+'.html').includes('href="/arithmetic'),page)
}
for(const file of ['llms.txt','sitemap.xml'])assert.ok(read(app+file+'.body').includes('/arithmetic'),file)
const guide=read('public/llms-full.txt')
for(const id of ids){
 const work=json('public/research-data/work/'+id+'.json')
 for(const key of guide.match(new RegExp('(?<![a-z0-9-])'+id+':(?:theorem|proposition|example|corollary|lemma|definition):[A-Z0-9]+\\.[0-9]+','g'))||[]){
  assert.ok(work.records.some(r=>r.id===key),key)
 }
}
summary.technical={citations:metadata.citationMetadata,notationFiles:metadata.notationFiles,figureFiles:metadata.figureFiles,linkedPassages:passages.length,views:browser.views.length,buildFeature:hash(app+'arithmetic.html')}
fs.writeFileSync('research-audit/arithmetic-release.json',JSON.stringify(summary,null,2)+'\n')
console.log(summary)
