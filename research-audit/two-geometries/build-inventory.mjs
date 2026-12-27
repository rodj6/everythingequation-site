/** Compact comparison for the two distinct Next output layouts. */
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import path from 'node:path'
const get=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const {routes,...report}=get('.next/security-headers-report.json')
const adapter=report.buildOutputPatched
const base=adapter?'.next/output/functions':'.next/server/app'
const assets=adapter?'.next/output/static':'public'
const data=get(assets+'/research-data/manifest.json')
assert.equal(data.revision,get('public/research-data/manifest.json').revision)
const hash=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex')
const work=get(assets+'/research-data/work/two-geometries.json')
const documents=['/arithmetic/two-geometries','/papers/two-geometries',work.url,...work.chapters.map(c=>c.url)]
const readers=routes.filter(r=>/^\/research\/[\w-]+\/[\w-]+$/.test(r.route))
assert.equal(readers.length,report.chapterPolicyCount)
assert.equal(new Set(routes.map(r=>r.route)).size,report.documentCount)
for(const name of documents){
 assert.ok(routes.some(r=>r.route===name),name)
 const file=base+name+(adapter?'.prerender-fallback.html':'.html')
 const html=fs.readFileSync(file,'utf8')
 assert.ok(html.includes(work.doi)&&html.includes(work.pdfUrl),file)
 if(name===documents[0])for(const question of ['pair-question','power-question'])assert.ok(html.includes(question),file+' '+question)
 if(name.startsWith(work.url))assert.ok(html.includes('leadPaper=two-geometries'),file)
}
for(const other of ['integral-images','common-integral-images']){
 const html=fs.readFileSync(base+'/research/'+other+(adapter?'.prerender-fallback.html':'.html'),'utf8')
 assert.ok(html.includes(documents[0]+'#hidden-prime'),other)
}
const graph=base+'/graph.json'+(adapter?'.prerender-fallback.body':'.body')
const m=get(graph)
const artifacts={...report,
  revision:data.revision,
  manifestSHA256:hash(assets+'/research-data/manifest.json'),
  graphSHA256:hash(graph),nodes:m.nodes.length,edges:m.edges.length,
  sitemapSHA256:hash(adapter?assets+'/sitemap.xml':base+'/sitemap.xml.body'),
  pdfSHA256:hash(assets+work.pdfUrl),
  staticRoutesSHA256:createHash('sha256').update(routes.map(r=>r.route).filter(route=>route!=='/_not-found').sort().join('\n')).digest('hex'),
  newHTML:routes.filter(r=>documents.includes(r.route))}
assert.equal(artifacts.pdfSHA256,work.sha256)
if(adapter){
 const runtime=base+'/research/common-arithmetic-integers/[chapter].func'
 const fn=get(runtime+'/.vc-config.json')
 assert.equal(fn.supportsResponseStreaming,true)
 const map=new Map(Object.entries(fn.filePathMap).map(([k,v])=>[k.replaceAll('\\','/'),v]))
 const original='content/research-editions/common-arithmetic-integers'
 const chapters=get(original+'/chapters.json')
 const files=['chapters.json',...chapters.map(c=>c.slug+'.html.gz')]
 assert.equal([...map.keys()].filter(k=>k.startsWith(original+'/')&&k.endsWith('.html.gz')).length,279)
 for(const name of files){
  const dest=map.get(original+'/'+name)
  assert.ok(dest&&!path.isAbsolute(dest)&&!dest.includes('..'),name)
  assert.equal(hash(dest),hash(path.join(original,name)),name)
 }
 artifacts.verifiedRuntimeFragments=chapters.length
}
const folder='research-audit/two-geometries/'
if(!adapter&&fs.existsSync(folder+'adapter.json')){
 const other=get(folder+'adapter.json')
 for(const key of ['revision','manifestSHA256','graphSHA256','staticRoutesSHA256','pdfSHA256','chapterPolicyCount'])assert.equal(artifacts[key],other[key],key)
 assert.equal(artifacts.documentCount,other.documentCount+1,'Only the ordinary build has /_not-found')
}
fs.writeFileSync(folder+(adapter?'adapter':'ordinary')+'.json',JSON.stringify(artifacts,null,2)+'\n')
console.log(report.htmlLayout,data.revision,report.documentCount,documents.length,'new HTML documents')

