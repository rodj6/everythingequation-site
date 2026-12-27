// Run from the site root with a local production server. No generated data is rewritten.
// node research-audit/arithmetic-observatory/connections.mjs http://127.0.0.1:3000
import assert from 'node:assert/strict'
import { parse } from 'parse5'

const server = new URL(process.argv[2] || 'http://127.0.0.1:3000')
assert(['localhost', '127.0.0.1', '[::1]'].includes(server.hostname), 'Use a local server')
const root = '/arithmetic/observatory'
const path = url => new URL(url, server).pathname
const relative = url => {
  const u = new URL(url, server)
  return u.pathname + u.search + u.hash
}
async function read(url) {
  const res = await fetch(new URL(path(url), server), { redirect: 'error' })
  assert.equal(res.status, 200, path(url))
  return res.text()
}
const json = async url => JSON.parse(await read(url))
const pages = new Map()
async function page(url) {
  const key = path(url)
  if (!pages.has(key)) {
    const ids = new Set(), links = new Set()
    function visit(node) {
      for (const { name, value } of node.attrs ?? []) {
        if (name === 'id') ids.add(value)
        if (node.tagName === 'a' && name === 'href' && value.startsWith('/')) links.add(value)
      }
      for (const child of node.childNodes ?? []) visit(child)
    }
    visit(parse(await read(key)))
    pages.set(key, { ids, links })
  }
  return pages.get(key)
}
async function backlink(url, target) {
  assert((await page(url)).links.has(target), path(url) + ' missing ' + target)
}

const manifest = await json(root + '/manifest.json')
const illustrations = await json(manifest.illustrations)
const graph = await json('/graph.json')
const nodes = new Map(graph.nodes.map(n => [n.id, n]))
const edge = (from, to, relation) => graph.edges.find(e =>
  e.from === from && e.to === to && e.relation === relation)
const llms = await read('/llms.txt')
assert((await read('/llms-full.txt')).includes(root + '/manifest.json'))
assert(llms.includes(root + '/manifest.json'))
const sitemap = [...(await read('/sitemap.xml')).matchAll(/<loc>(.*?)<\/loc>/g)].map(m => path(m[1]))
assert.equal(sitemap.filter(p => p === root).length, 1)
assert.equal(path(nodes.get(manifest.id).manifest), root + '/manifest.json')
assert(edge('arithmetic', manifest.id, 'has-interactive-companion'))
assert.equal(new Set(manifest.instruments.map(item => item.id)).size, 10)
assert.equal(new Set(manifest.instruments.map(item => item.url)).size, 10)

const records = new Set(), works = new Map(), chapters = new Set(), atlas = new Set()
let passages = 0
for (const item of manifest.instruments) {
  const route = root + '/' + item.slug
  assert.equal(path(item.url), route)
  assert.equal(nodes.get(item.id).url, item.url)
  assert.equal(nodes.get(item.id).type, 'mathematical-instrument')
  assert(edge(manifest.id, item.id, 'contains-instrument'))
  assert.equal(sitemap.filter(p => p === route).length, 1, route)
  assert(llms.includes(route), route)
  await backlink(root, route)
  const instrument = await page(route)
  assert(item.sources.some(s => s.record), route)
  if (item.slug === 'signs') {
    assert.equal(item.research.paper, 'two-geometries')
    assert.equal(path(item.research.url), '/arithmetic/two-geometries')
    assert.equal(path(item.research.reader), '/research/two-geometries')
    const { exhibits } = item.research
    const indexed = illustrations.instruments.find(x => x.id === item.id)
    assert.equal(indexed.research.paper, item.research.paper)
    assert.equal(indexed.research.href, relative(item.research.url))
    assert.deepEqual(indexed.research.exhibits, exhibits.map(x => ({ label:x.label, href:relative(x.url) })))
    assert.deepEqual(indexed.passages.map(p => [p.url,p.page,p.record]),
      item.sources.map(s => [relative(s.url),s.page,s.record]))
    assert.deepEqual(indexed.examples, ['/arithmetic/observatory/signs?plate=17','/arithmetic/observatory/signs?plate=18'])
    let studyTrails = 0
    for (const trail of indexed.questions) {
      const report = await json(trail)
      const matches = report.illustrations.filter(x => x.instrument === item.id && x.cited.startsWith(item.research.paper + ':'))
      if (matches.length) studyTrails++
      for (const x of matches) assert.deepEqual(x.research, indexed.research)
    }
    assert(studyTrails > 0, 'No source-linked Signs research trails')
    assert.deepEqual(exhibits.map(x=>new URL(x.url).hash), ['#one-reflection','#two-geometries','#euclidean-test','#hidden-prime'])
    for (const link of [item.research.url, item.research.reader, ...exhibits.map(x => x.url)]) {
      await backlink(root, relative(link))
      await backlink(route, relative(link))
      if (new URL(link).hash) assert((await page(link)).ids.has(new URL(link).hash.slice(1)), link)
    }
  }
  for (const s of item.sources.filter(source => source.paper)) {
    ++passages
    assert(instrument.links.has(relative(s.url)), route + ' missing ' + s.url)
    const chapter = 'edition:' + s.paper + ':' + s.chapter
    chapters.add(chapter)
    assert.equal(path(nodes.get(chapter).url), path(s.url))
    const citation = edge(item.id, chapter, 'references-source-passage')
    assert(citation?.passages.some(ref => ref.url === s.url && ref.record === s.record && ref.page === s.page), s.url)
    assert((await page(s.url)).ids.has(decodeURIComponent(new URL(s.url).hash.slice(1))), s.url)
    await backlink(s.url, route)
    await backlink(s.publication, route)
    await backlink('/research/' + s.paper, route)
    if (nodes.get('atlas:' + s.paper)?.readingLinks.some(link => link.href === route)) atlas.add(route)
    if (!s.record) continue
    if (!works.has(s.paper)) works.set(s.paper, (await json(s.workIndex)).records)
    const record = works.get(s.paper).find(entry => entry.id === s.record)
    assert.equal(record?.url, relative(s.url), s.record)
    assert.equal(record.page, s.page, s.record)
    assert.equal(new URL(s.pdf).hash, '#page=' + s.page)
    assert.equal(new URL(s.discovery).searchParams.get('record'), s.record)
    records.add(s.record)
  }
}
assert.deepEqual(new Set(works.keys()), new Set(['sequence-fields', 'measured-subspaces', 'fixed-prime',
  'integral-images', 'common-arithmetic-integers', 'common-integral-images', 'two-geometries']))
assert.equal(atlas.size, manifest.instruments.length)
console.log(JSON.stringify({
  instruments: manifest.instruments.length, atlasLinks: atlas.size, papers: works.size,
  chapters: chapters.size, passages, distinctRecords: records.size, htmlPages: pages.size,
}, null, 2))
