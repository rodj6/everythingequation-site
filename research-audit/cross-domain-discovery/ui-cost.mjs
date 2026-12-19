// Set TEST_ORIGIN to each build and run with before or after in a fresh browser.
import assert from 'node:assert/strict'
import {create,report,finish,visit,shot} from './ui-browser.mjs'
const phase=process.argv[2]
let passed=false
try {
  assert.ok(['before','after'].includes(phase))
  const page=await create({viewport:{width:1280,height:960}})
  const id='common-arithmetic-integers:proposition:19.3'
  const path='/discovery?paper='+id.split(':')[0]+'&record='+encodeURIComponent(id)+'#index'
  report.path=path
  await visit(page,path)
  await page.locator('.dc-edge').first().waitFor()
  await page.locator('.dc-passage>a').waitFor()
  assert.equal(await page.locator('.dc-passage>a').getAttribute('href'),'/research/common-arithmetic-integers/section-19#proposition-19.3')
  await page.waitForLoadState('networkidle')
  report.cost=await page.evaluate(()=>{
    const entries=[...performance.getEntriesByType('navigation'),...performance.getEntriesByType('resource')]
    const clean=r=>({path:new URL(r.name).pathname,transfer:r.transferSize,encoded:r.encodedBodySize,decoded:r.decodedBodySize})
    function totals(list){
      const sum=k=>list.reduce((a,b)=>a+b[k],0)
      return {requests:list.length,transfer:sum('transferSize'),encoded:sum('encodedBodySize'),decoded:sum('decodedBodySize')}
    }
    const data=entries.filter(r=>new URL(r.name).pathname.startsWith('/research-data/'))
    return {all:totals(entries),html:clean(entries[0]),data:totals(data),
      links:totals(data.filter(r=>r.name.includes('/links/'))),resources:data.map(clean)}
  })
  report.edgeCount=await page.locator('.dc-edge').count()
  report.drawings=await page.locator('.dc-passage a[href^="/arithmetic/observatory/"]').evaluateAll(as=>as.map(a=>a.pathname).sort())
  assert.deepEqual(report.drawings,['/arithmetic/observatory/image','/arithmetic/observatory/signs'])
  if(phase==='after'){
    const relevant=await page.evaluate(async id=>{
      const w=await (await fetch('/research-data/work/'+id.split(':')[0]+'.json')).json()
      const row=w.records.find(r=>r.id===id)
      const chunks=await Promise.all(w.relations.map(p=>fetch(p).then(r=>r.json())))
      const actual=chunks.map((rows,i)=>({i,ids:rows.filter(e=>e.target===id||e.sources.includes(id)).map(e=>e.id)})).filter(r=>r.ids.length)
      return {total:chunks.length,expected:actual.map(r=>w.relations[r.i]),count:actual.flatMap(r=>r.ids).length,stored:row.relations.map(i=>w.relations[i])}
    },id)
    report.separateIntegrityCheck=relevant
    assert.deepEqual(relevant.stored,relevant.expected)
    assert.deepEqual(report.cost.resources.filter(r=>r.path.includes('/links/')).map(r=>r.path).sort(),[...relevant.expected].sort())
    assert.equal(report.edgeCount,relevant.count)
    assert.ok(report.cost.links.requests<relevant.total)
  }
  console.log(report.cost,report.edgeCount)
  await page.locator('.dc-row > button[aria-expanded="true"]').evaluate(button=>button.scrollIntoView({block:'start',behavior:'instant'}))
  await shot(page,'paper-v-'+phase)
  passed=true
} finally {
  await finish('cost-'+phase,passed)
}
