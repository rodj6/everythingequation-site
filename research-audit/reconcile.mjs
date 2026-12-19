/** Check that independent release ledgers and reader files describe the same export. */
import fs from 'node:fs'
import zlib from 'node:zlib'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const readChapterHtml=stem=>fs.existsSync(stem+'.html')?read(stem+'.html'):zlib.gunzipSync(fs.readFileSync(stem+'.html.gz')).toString('utf8').replaceAll('\r\n','\n')
const json=f=>JSON.parse(read(f))
const audit=f=>json('research-audit/'+f+'.json')
const digest=s=>createHash('sha256').update(s).digest('hex')
const manifest=json('public/research-data/manifest.json')
const graph=audit('graph-check'),http=audit('http'),schema=audit('exchange-check')
const {revision}=manifest
assert.equal(digest(JSON.stringify(audit('research-lock'))),revision)
for(const x of [graph,http,schema])assert.equal(x.revision,revision)
assert.equal(graph.failures,0)
assert.equal(graph.files,Object.keys(manifest.files).length)
assert.deepEqual(schema.rows,manifest.counts)
const navigation=audit('production-links'),browser=audit('browser'),layout=audit('layout')
const chapters=audit('chapter-browser'),catalog=json('content/research-editions/catalog.json')
for(const report of [http,schema,browser,layout,chapters])assert.deepEqual(report.errors,[])
assert.deepEqual(navigation.issues,[])
assert.equal(chapters.javascript,false)
assert.deepEqual(new Set(layout.search.map(o=>o.id)),new Set(catalog.map(p=>p.id)))
const expected=catalog.flatMap(p=>json('content/research-editions/'+p.id+'/chapters.json').map(c=>'/research/'+p.id+'/'+c.slug))
assert.deepEqual(chapters.checks.map(c=>c.route),expected)
for(const c of chapters.checks){
 assert.equal(c.sha256,digest(readChapterHtml('content/research-editions/'+c.route.slice('/research/'.length))),c.route)
 assert.ok(c.viewports.some(v=>v.width<450)&&c.viewports.some(v=>v.width>1000))
 assert.ok(c.viewports.every(v=>!v.clipped&&v.overflow<=1))
}
const vectors=audit('vector-browser'),windows=audit('source-window-browser')
const printedRegions=windows.flatMap(({key,width,result})=>result.map(r=>({key,width,...r})))
const uniqueRegions=new Set(printedRegions.map(r=>r.key+'#'+r.first))
assert.ok(uniqueRegions.size>0)
assert.equal(printedRegions.length,uniqueRegions.size*2)
assert.ok(printedRegions.every(r=>r.ink&&r.visible&&r.scrollable&&r.overflow<=1&&r.accurateScale))
for(const size of [w=>w<450,w=>w>1000]){
 assert.deepEqual(new Set(printedRegions.filter(r=>size(r.width)).map(r=>r.key+'#'+r.first)),uniqueRegions)
 assert.deepEqual(new Set(vectors.filter(r=>size(r.viewportWidth)).map(r=>r.pn)),new Set([79,136,138,156]))
}
for(const r of vectors){
 assert.ok(r.expanded&&r.inViewport&&r.svgInkWidth>0&&r.scrollWidth>r.portWidth)
 assert.ok(r.formula.checked&&r.formula.scrollable&&r.formula.inkWidth>0&&r.formula.notationLength>0)
}
const numbers=audit('pdf-numbers')
const equations=read('public/research-data/equations.jsonl').trim().split('\n').map(JSON.parse)
const table=new Map(equations.map(r=>[r.id,r]))
let printed=0
for(const [id,groups] of Object.entries(numbers)){
 for(const [anchor,labels] of Object.entries(groups)){
  const entry=table.get(id+':equation:'+anchor)
  assert.ok(entry&&entry.url.endsWith('#'+anchor),anchor)
  assert.deepEqual(entry.numbers,labels,entry.id)
  printed+=labels.length
 }
}
const discoveries=json('public/research-data/discoveries.json')
assert.equal(discoveries.length,manifest.counts.discoveries)
assert.ok(discoveries.every(r=>r.status==='proposed'))
assert.equal(audit('discovery-checks').details.records,graph.records)
assert.equal(audit('coverage').length,manifest.counts.papers)
const sec=json('.next/security-headers-report.json')
assert.ok(sec.documentCount>0&&sec.headerRuleCount<=sec.routeRuleBudget)
const verification={
 revision,scope:'Checks on generated evidence and current sources. Run the production and security tests separately.',
 editions:catalog.length,chapters:expected.length,pages:catalog.reduce((n,p)=>n+p.pages,0),
 numberedPdfExpressions:printed,mathML:chapters.checks.reduce((n,c)=>n+c.math,0),
 printedRegionChecks:printedRegions.length,formulaAndPrintedPageChecks:vectors.length,
 tables:chapters.checks.reduce((n,c)=>n+c.tables,0),links:navigation.counts,
 browserViews:browser.checks.length,layouts:layout.checks.length,atlasSearches:layout.search.length,httpChecks:http.requests.length,
 records:graph.records,edges:manifest.counts.connections,proposals:discoveries.length,
 schemaRows:Object.values(schema.rows).reduce((n,k)=>n+k,0),generatedFiles:graph.files,
 bytes:Object.values(manifest.files).reduce((n,f)=>n+f.bytes,0),
 headerRoutes:sec.documentCount,headerRules:sec.headerRuleCount,policyBytes:sec.maximumPolicyBytes
}
fs.writeFileSync('research-audit/reconciled.json',JSON.stringify(verification,null,2)+'\n')
console.log(verification)
