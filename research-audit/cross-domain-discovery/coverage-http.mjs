// Capture only public loopback evidence. Run from the site root before and after a change.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFileSync,writeFileSync} from 'node:fs'

const [, , phase, origin] = process.argv
assert(['before', 'after'].includes(phase) && /^http:\/\/127\.0\.0\.1:\d+$/.test(origin),
  'usage: node research-audit/cross-domain-discovery/coverage-http.mjs before|after http://127.0.0.1:PORT')
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const requests = {}
let manifest
async function get(url, format = 'json') {
  assert(url.startsWith('/') && new URL(url, origin).origin === origin, url)
  const response = await fetch(origin + url, {redirect: 'error'})
  const b = Buffer.from(await response.arrayBuffer())
  const sha256 = hash(b)
  requests[url] = {status:response.status, bytes:b.length, sha256}
  assert.equal(response.status, 200, url)
  if (manifest && url.startsWith('/research-data/')) {
    const entry = manifest.files[url.substring('/research-data/'.length)]
    assert(entry && entry.sha256 === sha256 && entry.bytes === b.length, 'Unlisted or stale ' + url)
  }
  return format === 'json' ? JSON.parse(b) : b.toString()
}
const site = await get('/graph.json')
const observatory = await get('/arithmetic/observatory/manifest.json')
const sitemap = await get('/sitemap.xml','text')
const routes = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname))
manifest = await get('/research-data/manifest.json')
const papers = (await get('/research-data/papers.jsonl','text')).trim().split('\n').map(line=>JSON.parse(line))
const nodes = new Map(site.nodes.map(n=>[n.id,n]))
assert.equal(nodes.size,site.nodes.length)
for (const e of site.edges) assert(nodes.has(e.from) && nodes.has(e.to), 'Dangling edge ' + e.from + ' -> ' + e.to)
const pathname = url=>new URL(url,origin).pathname
const relative = url=>{const u=new URL(url,origin); return u.pathname+u.search+u.hash}
const mat = site.mathematics
assert.equal(pathname(mat.manifest),'/research-data/manifest.json')
const matches = {}
const editions = {}
const records = new Map()
for (const p of papers) {
  // Direct node-level fields only. Incidental substring matches can include citations or old versions.
  const direct=site.nodes.filter(n=>p.doi && n.doi===p.doi || [n.url,n.webEdition].some(u=>u && relative(u)===p.url))
  const atlas=site.nodes.filter(n=>n.type==='atlas-node' && (n.atlasId===p.id || n.paper?.slug===p.id || p.doi && n.paper?.doi===p.doi))
  matches[p.id]={direct:direct.map(n=>n.id),atlas:atlas.map(n=>n.id)}
  if (!p.url.startsWith('/research/')) continue
  const j = await get(p.index)
  assert(j.id===p.id && j.checksum===p.checksum && j.chapters.length===p.chapterCount)
  for (const c of j.chapters) {
    const node=nodes.get('edition:'+p.id+':'+c.id)
    assert(node && pathname(node.url)===c.url && routes.has(c.url), c.url)
    assert(site.edges.some(e=>e.from===node.paper && e.to===node.id && e.relation==='contains-reading-chapter'),c.url)
  }
  const texts=new Map()
  for (const t of j.textParts) {
    const rows=await get(t.path)
    assert.deepEqual(rows.map(r=>r.id),t.sections)
    for (const row of rows) {
      assert(row.paper===p.id && row.text.trim().length && !texts.has(row.id))
      texts.set(row.id,row)
    }
  }
  assert.equal(texts.size,j.chapters.length)
  for (const c of j.chapters) assert.equal(texts.get(c.id)?.url,c.url)
  let count=0
  for (const [i,path] of j.parts.entries()) {
    const rows=await get(path), summaries=j.records.filter(r=>r.part===i)
    assert.equal(rows.length,summaries.length)
    for (const [k,row] of rows.entries()) {
      const summary=summaries[k]
      assert(row.paper===p.id && row.id===summary.id && row.section===summary.section &&
        row.url===summary.url && texts.has(row.section) && !records.has(row.id), row.id)
      records.set(row.id,row)
      count++
    }
  }
  assert.equal(count,p.recordCount)
  let links=0
  for (const path of j.relations) links+=(await get(path)).length
  assert.equal(links,p.linkCount)
  editions[p.id]={chapters:texts.size, records:count, links, textParts:j.textParts.length, recordParts:j.parts.length, linkParts:j.relations.length}
}
const instruments={}
const illustrations=manifest.illustrations ? await get(manifest.illustrations) : undefined
const leads=manifest.trails ? await get(manifest.trails) : undefined
if (leads) {
  assert.equal(leads.questions.length,manifest.counts.discoveries)
  for(const entry of leads.questions){
    const trail=await get(entry.path)
    assert.equal(trail.discovery.id,entry.id)
    assert.deepEqual(trail.endpoints.map(p=>p.id),[...entry.sources,entry.target])
  }
}
for (const i of observatory.instruments) {
  assert(nodes.get(i.id)?.type==='mathematical-instrument' && routes.has(pathname(i.url)))
  assert(!papers.some(p=>p.url===relative(i.url)||p.id===i.id))
  const grouped=site.edges.filter(e=>e.from===i.id && e.relation==='references-source-passage')
  const sources=i.sources.filter(s=>s.paper).map(s=>{
    const edge=grouped.find(e=>e.to==='edition:'+s.paper+':'+s.chapter)
    assert(edge?.passages.some(t=>t.url===s.url && t.record===s.record && t.page===s.page),s.url)
    if(s.record){
      const r=records.get(s.record)
      assert(r && r.paper===s.paper && r.url===relative(s.url) && r.page===s.page,s.record)
    }
    return {paper:s.paper, chapter:s.chapter, record:s.record??null, url:relative(s.url), page:s.page}
  })
  const item=illustrations?.instruments.find(x=>x.id===i.id)
  if(illustrations){
    assert(item && item.url===relative(i.url) && item.scope===i.scope)
    assert.deepEqual(item.questions,leads.questions.filter(q=>q.instruments.includes(i.id)).map(q=>q.path))
  }
  instruments[i.id]={slug:i.slug,url:relative(i.url),scope:i.scope,grouped:grouped.length,sources,
    researchTrailPaths:item?.questions,examples:item?.examples}
}
const routesRead=Object.keys(requests).length
const bytes=Object.values(requests).reduce((sum,v)=>sum+v.bytes,0)
const report={origin,revision:manifest.revision,requests, routesRead, bytes,
  site:{nodes:nodes.size, edges:site.edges.length, dangling:0, mathematics:mat, matches, editions},
  observatory:{collection:observatory.id,instruments}}
writeFileSync(new URL('coverage-http-'+phase+'.json',import.meta.url),JSON.stringify(report,null,1)+'\n')
console.log(phase,manifest.revision,routesRead,bytes,Object.values(editions).reduce((s,e)=>s+e.chapters,0),'chapters')
if(process.argv.includes('--join')){
  assert.equal(phase,'after')
  const file=new URL('COVERAGE_BEFORE_AFTER.json',import.meta.url)
  const matrix=JSON.parse(readFileSync(file))
  const t=matrix.after
  assert.equal(t.revision,manifest.revision,'Release changed. Re-run coverage.mjs instead of joining.')
  assert.deepEqual(Object.keys(t.perWork),Object.keys(matches))
  assert.deepEqual(t.observatory.instruments,instruments,'Generated and served illustrations differ')
  assert.equal(t.scope.readerChapters,Object.values(editions).reduce((n,e)=>n+e.chapters,0))
  assert.equal(t.trails.questions,leads.questions.length)
  t.site={nodes:nodes.size,edges:site.edges.length,dangling:0,requests:routesRead,bytes}
  t.observatory.collection=observatory.id
  delete t.observatory.provenance
  t.scope.noSiteFieldMatch=Object.keys(matches).filter(key=>!matches[key].direct.length)
  t.scope.atlasFieldMatches=Object.values(matches).filter(x=>x.atlas.length).length
  for(const [key,match] of Object.entries(matches)){
    const work=t.perWork[key]
    work.site=match
    work.gaps=work.gaps.filter(x=>x!=='no direct site node field match')
    if(!match.direct.length)work.gaps.push('no direct site node field match')
  }
  writeFileSync(file,JSON.stringify(matrix,null,1)+'\n')
  console.log('HTTP fields reconciled with the existing coverage matrix.')
}
