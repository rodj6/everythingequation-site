/** Cross-check the arithmetic feature, its production readers and the public research resources. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const read=path=>fs.readFileSync(path,'utf8').replaceAll('\r\n','\n')
const json=path=>JSON.parse(read(path))
const audit=name=>json('research-audit/'+name+'.json')
const hash=path=>createHash('sha256').update(fs.readFileSync(path)).digest('hex')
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
const ids=['sequence-fields','measured-subspaces','fixed-prime']
const summary={revision,programme:'/arithmetic',books:[],totalPages:0,totalChapters:0,numberedStatements:0,numberedEquations:0,recordCount:0}
for(const id of ids){
 const work=json('public/research-data/work/'+id+'.json')
 const p=metadata.publications.find(p=>p.id===id)
 const mapping=audit(id+'/source-map')
 const labels=audit(id+'/statements')
 const coverage=audit(id+'/coverage')
 const numbers=Object.values(audit('pdf-numbers')[id]).flat()
 assert.ok(numbers.length>0&&labels.length>0)
 assert.equal(p.sha256,hash('public'+work.pdfUrl))
 assert.equal(mapping.pdfSHA256,p.sha256)
 assert.equal(work.doi,p.doi)
 assert.equal(work.programme,summary.programme)
 assert.ok(graph.edges.some(e=>e.from==='arithmetic'&&e.to==='paper:'+id))
 assert.deepEqual(coverage.pages.map(p=>p.page),Array.from({length:p.pages},(_,i)=>i+1))
 const chapters=work.chapters
 assert.equal(chapters.length,mapping.chapters.length)
 for(const chapter of chapters){
  const slug=chapter.url.split('/').at(-1)
  const found=graph.edges.find(e=>e.from==='paper:'+id&&e.to==='edition:'+id+':'+slug)
  assert.ok(found,chapter.url)
  const digest=mapping.chapters.find(m=>m.url===chapter.url).htmlSHA256
  const checked=auditChapters().find(r=>r.route===chapter.url)
  assert.equal(checked.sha256,digest)
 }
 summary.books.push({id,doi:p.doi,pages:p.pages,chapters:chapters.length,statements:labels.length,
  numberedEquations:numbers.length,records:work.recordCount,counts:mapping.counts})
 summary.totalPages+=p.pages
 summary.totalChapters+=chapters.length
 summary.numberedStatements+=labels.length
 summary.numberedEquations+=numbers.length
 summary.recordCount+=work.recordCount
}
function auditChapters(){
 return auditChapters.cached??=audit('chapter-browser').checks
}
assert.equal(summary.recordCount,discovery.recordCount)
assert.equal(metadata.chapters,summary.totalChapters)
assert.equal(metadata.notationFiles,summary.totalPages)
assert.equal(metadata.citationMetadata,summary.totalChapters+6)
assert.deepEqual(browser.errors,[])
assert.equal(browser.views.length,5)
assert.ok(browser.views.some(v=>v.discovery?.length===6))
assert.ok(passages.length>=12&&passages.every(p=>p.open&&p.views.length===2&&p.views.every(v=>v.empty===0&&v.overflow<=1)))
const feature=read(app+'arithmetic.html')
for(const p of passages)assert.ok(feature.includes('href="'+p.href+'"'),p.href)
for(const page of ['index','papers','source-readout','discovery','research-map','framework']){
 assert.ok(read(app+page+'.html').includes('href="/arithmetic'),page)
}
for(const file of ['llms.txt','sitemap.xml'])assert.ok(read(app+file+'.body').includes('/arithmetic'),file)
const guide=read('public/llms-full.txt')
for(const id of ids){
 const work=json('public/research-data/work/'+id+'.json')
 for(const key of guide.match(new RegExp(id+':(?:theorem|proposition|example|corollary):[A-Z0-9]+\\.[0-9]+','g'))||[]){
  assert.ok(work.records.some(r=>r.id===key),key)
 }
}
summary.technical={citations:metadata.citationMetadata,notationFiles:metadata.notationFiles,linkedPassages:passages.length,views:browser.views.length,buildFeature:hash(app+'arithmetic.html')}
fs.writeFileSync('research-audit/arithmetic-release.json',JSON.stringify(summary,null,2)+'\n')
console.log(summary)
