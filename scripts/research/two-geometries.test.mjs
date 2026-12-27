import {test} from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {editions} from './editions.mjs'
import {extract, links, digest} from './records.mjs'

const read = path => JSON.parse(fs.readFileSync(path, 'utf8'))
const root = 'content/research-editions/'
const id = 'two-geometries'
const [paper] = editions(new Set([id]))
const notes = read(root+'annotations.json')
const records = extract(paper, notes)
const byKind = kind => records.filter(r=>r.kind===kind)
const rows = new Map(records.map(r=>[r.id,r]))

test('Signs edition is one Observatory publication, separate from Papers I–VI', () => {
  assert.equal(Object.keys(read('src/app/arithmetic/abstracts.json')).length,6)
  assert.equal(read(root+'catalog.json').filter(p=>p.doi===paper.doi).length,1)
  assert.equal(paper.observatory.instrument,'signs')
  assert.equal(paper.programme,'/arithmetic/observatory')
  assert.equal(paper.doi,'10.5281/zenodo.25431696')
  assert.equal(paper.extraction,'pdf-math-transcription')
  assert.equal(paper.texUrl,null)
  assert.deepEqual(paper.sections.map(s=>s.id),['abstract',...Array.from({length:9},(_,i)=>'section-'+(i+1)),'appendix-a','contributions','references'])
  const credits = paper.sections.at(-2).text
  for (const name of ['Jeremy Rodgers','Fable','Dot','Astra','have not been independently reviewed']) assert.ok(credits.includes(name),name)
})

test('the PDF ledger, labelled displays and the two parts of the inertia proof agree', () => {
  assert.equal(rows.size,records.length)
  const ledger = read('research-audit/two-geometries/pdf-comparison.json')
  assert.equal(ledger.physicalPages,23)
  assert.equal(ledger.pdfSha256,paper.sha256)
  assert.equal(byKind('figure').length,4)
  assert.equal(byKind('table').length,7)
  assert.equal(byKind('reference').length,6)
  assert.equal(byKind('equation').length,84)
  assert.equal(byKind('equation').filter(r=>r.number).length,35)
  const formal = records.filter(r=>['theorem','lemma','proposition'].includes(r.kind))
  assert.equal(formal.length,22)
  const proofs = byKind('proof')
  assert.equal(proofs.length,23)
  for (const r of formal) {
    assert.equal(r.annotation.source.page,r.page)
    assert.ok(r.annotation.hypotheses.length && r.annotation.limitations.length && r.annotation.conclusion)
    const targets = proofs.filter(p=>id+':'+p.proofTarget===r.id)
    assert.equal(targets.length,r.id===id+':theorem:5.1'?2:1,r.id)
  }
  for (const r of records) {
    const s = paper.sections.find(s=>s.id===r.section)
    if(r.kind==='publication'){
      assert.equal(r.url,paper.url)
      assert.equal(r.identifier,paper.doi)
      assert.equal(r.opensWith,id+':section:abstract')
      continue
    }
    if(r.kind==='section'){
      assert.equal(r.url,s.url)
      assert.equal(r.page,s.page)
      assert.ok(s.text.trimStart().startsWith(r.text))
      continue
    }
    assert.ok(s && r.url.startsWith(s.url+'#') && s.anchors.some(a=>r.url===s.url+'#'+a.id),r.url)
    assert.ok(r.page>=s.page && r.page<=s.lastPage,r.id)
  }
})

test('all Signs records have evidence paths without relying on speculative transfers', () => {
  const citations = read(root+'relationships.json').filter(e=>e.target.startsWith(id+':'))
  const joined = new Set()
  for (const e of [...links(records),...citations]) {
    for (const pin of e.evidence) {
      const row = rows.get(pin.id)
      assert.equal(pin.url,row.url)
      assert.equal(pin.digest,digest(row.text))
      assert.equal(pin.version,row.version)
      if (e.status==='source-reference') assert.equal(pin.page,row.page)
      joined.add(row.id)
    }
  }
  assert.deepEqual(records.filter(r=>!joined.has(r.id)).map(r=>r.id),[])
  assert.deepEqual(byKind('problem').map(r=>r.url.split('#')[1]),['pair-question','power-question'])
})

