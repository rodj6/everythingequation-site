/** Join independent source checks and actual production results without trusting file counts. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import zlib from 'node:zlib'
const dir=fileURLToPath(new URL('./',import.meta.url))
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const web=read(dir+'transport.json'), source=read(dir+'formula-check.json'), pdf=read(dir+'pdf-comparison.json')
const browser=read('research-audit/chapter-browser.json')
const render=read(dir+'render-check.json')
assert.deepEqual(render.errors,[])
const graph=read('public/research-data/manifest.json')
const checks=read('research-audit/arithmetic-discovery.json')
assert.equal(checks.revision,graph.revision)
assert.deepEqual(browser.errors,[])
assert.deepEqual(web.errors,[])
assert.deepEqual(source.differences,[])
const report={revision:graph.revision,scope:'Automated text, notation, structural, provenance and two-width Chromium checks. For visual sampling, normalization rules, exceptions and limits see the linked reports.',papers:{},discrepancies:[]}
report.renderEngine=render.katex
report.corrected=[
 {paper:'integral-images',issue:'Extra page at end of unit',count:6},
 {paper:'common-arithmetic-integers',issue:'Extra page at end of unit',count:66},
 {paper:'common-arithmetic-integers',issue:'Incorrect physical block location',count:252},
 {paper:'common-arithmetic-integers',issue:'Incorrectly flattened list',unit:'section-12'},
 {paper:'common-arithmetic-integers',issue:'Unlinked proof opening',count:20},
 {paper:'common-arithmetic-integers',issue:'Distant proof target',count:3},
 {paper:'common-arithmetic-integers',issue:'Numbered remarks omitted from release total',count:3},
 {paper:'common-integral-images',issue:'Uncounted cover in reader start',count:30},
 {paper:'common-integral-images',issue:'Incorrect physical block location',count:114},
 {paper:'common-integral-images',issue:'Extra page at end of unit after cover adjustment',count:7},
 {paper:'common-integral-images',issue:'Duplicate display label',labels:['Q1','J','X']}
]
const hash=b=>createHash('sha256').update(b).digest('hex')
let total=0
for(const [key,n] of [['integral-images',15],['common-arithmetic-integers',279],['common-integral-images',30]]){
 const ledger=read('research-audit/editorial-audit-'+key+'.json')
 const paper=pdf[key], input=source[key]
 assert.equal(ledger.sourceSha256,input.sourceSha256)
 assert.equal(ledger.pdfSHA256,input.pdfSha256)
 assert.equal(paper.pdfSha256,input.pdfSha256)
 assert.deepEqual(paper.discrepancies,[])
 const units={}
 const sum={...paper.totals,inline:0,display:0,authorFormulas:0,customMacroExpressions:0}
 const chapters=read('content/research-editions/'+key+'/chapters.json')
 assert.equal(chapters.length,n)
 assert.deepEqual(chapters.map(c=>c.slug),Object.keys(input.units))
 assert.deepEqual(Object.keys(input.units),Object.keys(paper.units))
 for(const [i,c] of chapters.entries()){
  const f=input.units[c.slug],p=paper.units[c.slug]
  const route='/research/'+key+'/'+c.slug
  const b=browser.checks.find(u=>u.route===route),h=web.units.find(u=>u.route===route)
  const audit=ledger.chapters[i]
  const base='content/research-editions/'+key+'/'
  const bytes=fs.readFileSync(base+c.slug+(c.compiled?'.html.gz':'.html'))
  const raw=c.compiled?zlib.gunzipSync(bytes):bytes
  if(c.compiled){
    assert.equal(hash(bytes),audit.htmlGzSHA256)
    assert.equal(hash(fs.readFileSync(base+'text/'+c.slug+'.txt.gz')),audit.txtGzSHA256)
    assert.equal(b.streamed,true)
  }
  for(const actual of [audit.htmlSHA256,b.sha256,h.sha256,hash(raw.toString('utf8').replaceAll('\r\n','\n'))])assert.equal(actual,f.htmlSha256,route)
  assert.equal(f.orderedMatch,true)
  assert.equal(b.math,f.authorFormulas)
  assert.equal(f.inline+f.display,b.math)
  for(const field of ['tables','figures','firstPage','lastPage'])assert.equal(f[field],p[field])
  assert.equal(f.bibliography,p.bibliography)
  assert.equal(p.alignment.tex.matches,p.alignment.tex.words)
  assert.ok(b.viewports.some(v=>v.width<=375)&&b.viewports.some(v=>v.width>=1280))
  for(const k of ['inline','display','authorFormulas'])sum[k]+=f[k]
  const replay=render.papers[key].units[c.slug]
  assert.equal(replay.sha256,f.htmlSha256)
  assert.equal(replay.count,f.authorFormulas)
  sum.customMacroExpressions+=replay.custom
  units[c.slug]={route,title:c.title,...p,...f,renderReplay:replay,production:h,chromium:b}
  total++
 }
 report.papers[key]={pdfSha256:paper.pdfSha256,sourceSha256:input.sourceSha256,physicalPages:paper.physicalPages,unitCount:n,readerLinks:input.readerLinks,totals:sum,units}
}
assert.equal(total,324)
assert.equal(web.units.length,total)
fs.writeFileSync(dir+'ARITHMETIC_MATHEMATICAL_COVERAGE.json',JSON.stringify(report,null,1)+'\n')
console.log(total,'reader units reconciled with source and browser evidence')
