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
assert.equal(works.size, 6)
assert.equal(atlas.size, manifest.instruments.length)
console.log(JSON.stringify({
  instruments: manifest.instruments.length, atlasLinks: atlas.size, papers: works.size,
  chapters: chapters.size, passages, distinctRecords: records.size, htmlPages: pages.size,
}, null, 2))
