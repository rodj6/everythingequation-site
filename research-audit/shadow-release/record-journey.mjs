/** Check deep links against bytes read independently from each public shard. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {excerptMath} from '../../src/app/discovery/excerpt-math.ts'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_ROOT||'playwright')
const base='http://127.0.0.1:3218', root='tmp/shadow-browser'
const route=id=>'/discovery?paper='+id.split(':')[0]+'&record='+encodeURIComponent(id)+'#index'
const rows=[],errors=[]
const book='reflective-mathematics'
const agency='article-agency-and-the-constructed-self'
const quantum='quantum-measurement-monograph'
const set={
 slopes:'fixed-prime:corollary:10.5',
 torsion:'rh-museum:proof:14-2-obeying-cocycles-ribet-s-cramer-construction-and-first-order-ribet-10597',
 printed:'observable-completion:equation:p-0017-b-04',
 printedSum:'observable-completion:equation:p-0052-b-08',
 joinedInline:'observable-completion:equation:p-0075-b-11',
 joinedClip:'observable-completion:equation:p-0135-b-02',
 groupedPrint:'fixed-prime:equation:p-0046-b-13',
 opening:'faraday:equation:p-0011-b-16',
 closing:'faraday:equation:p-0012-b-01',
 method:quantum+':technique:physical-equalization-and-complete-history-response-control-5317-d80015ece8d7b8d8',
 exchange:quantum+':equation:physical-equalization-and-complete-history-response-control-c9476df222eab6ea',
 projected:book+':passage:projected-circuit',
 equal:'spectral-profiles:theorem:7.2',
 citation:agency+':obstruction:article-c0a69ddce3d707ac',
 sources:agency+':section:article',
 phase:'sounding-the-source:table:p13',
 group:book+':table:5.2',
 merged:book+':table:5.3',
 groups:book+':table:p2605-frequencies',
 loops:book+':table:p481',
 array:book+':equation:eq-23.2',
 coordinates:'two-geometries:table:coordinates',
}
const stages=['joint-sufficiency','minor-reconstruction','finite-support','compact-reduction','integrality','smith-table',
  'free-property','closed-subcategories','recover-group-law','minimal-height','residual-group','invariant-line','two-return-test','scale-law']
for(const k of stages)set[k]=book+':proof:'+k
const file=s=>JSON.parse(fs.readFileSync(s))
const labels=file('content/research-editions/record-aliases.json').filter(r=>[
  'section-25-21-08cd7c0381700bc3','section-27-10-fb73bf38034b77a9',
  'section-37-3-da6c9a0f9335fb0e','section-46-8-f681e89c6a675816'
].some(v=>r.previous===book+':equation:'+v))
assert.equal(labels.length,4)
const oldLinks=[...file(new URL('position-bindings.json',import.meta.url)).aliases,...labels]
const moved=new Map(oldLinks.map(({previous,current})=>[previous,current]))
for(const [i,old]of oldLinks.entries())set['legacy-'+i]=old.previous
const report=()=>fs.writeFileSync(new URL('record-journey.json',import.meta.url),JSON.stringify({build:fs.readFileSync('.next/BUILD_ID','utf8').trim(),rows,errors},null,1)+'\n')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--disable-background-networking','--disable-sync','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']})
fs.mkdirSync(root,{recursive:true})
try{
 for(const width of [1280,768,360]){
  const page=await browser.newPage({viewport:{width,height:920},reducedMotion:'reduce'})
  await page.route('**/*',r=>r.request().url()===base+'/_vercel/insights/script.js'?
    r.fulfill({status:204,contentType:'application/javascript'}):r.request().url().startsWith(base+'/')?r.continue():r.abort())
  page.on('pageerror',e=>errors.push([width,page.url().split(base).pop(),String(e).slice(0,180)]))
  page.on('response',r=>{if(r.status()>=400) errors.push([width,r.status(),r.url().slice(base.length)])})
  page.setDefaultTimeout(65000)
  for(const [k,raw] of Object.entries(set)){
   if(width!==1280&&stages.includes(k)&&k!=='minor-reconstruction')continue
   if(width!==1280&&moved.has(raw)&&!raw.includes(':equation:'))continue
   try{
    const w=file('public/research-data/work/'+raw.split(':')[0]+'.json')
    const id=w.aliases?.[raw]||raw
    if(moved.has(raw))assert.equal(id,moved.get(raw))
    const ref=w.records.find(r=>r.id===id)
    const entry=file('public'+w.parts[ref.part]).find(r=>r.id===id)
    const edges=ref.relations.flatMap(index=>file('public'+w.relations[index])).filter(e=>e.target===id||e.sources.includes(id))
    const spec={width,k,id,edges:edges.length}
    if(id!==raw)spec.previous=raw
    const response=await page.goto(base+route(raw),{waitUntil:'load',timeout:90000})
    assert.equal(response.status(),200)
    const row=page.locator('[data-record-id="'+id+'"].is-open')
    const body=row.locator('.dc-text')
    await row.locator('.dc-edge').first().waitFor()
    const heading=row.locator('button[aria-expanded="true"]').first()
    assert.equal(await heading.count(),1)
    const count=entry.vector?0:excerptMath(entry.text,entry.kind==='equation').filter(p=>p.tex!==undefined).length
    if(count)await body.locator('math').nth(count-1).waitFor({state:'attached'})
    if(entry.grid){
      const grid=body.locator('.dc-grid')
      await grid.waitFor()
      const rows=entry.grid.groups.flatMap(g=>g.rows)
      const cells=rows.flatMap(r=>r.cells)
      assert.equal(await grid.locator('tr').count(),rows.length)
      assert.equal(await grid.locator('th').count(),cells.filter(c=>c.scope).length)
      assert.equal(await grid.locator('th,td').count(),cells.length)
      assert.deepEqual(await grid.locator('th,td').evaluateAll(nodes=>nodes.map(n=>[n.scope||'',n.rowSpan,n.colSpan])),
        cells.map(c=>[c.scope||'',c.rowSpan||1,c.colSpan||1]))
      if(k==='loops')assert.equal(await grid.locator('[data-depth="2"]').count(),1)
      if(k==='array')assert.equal((await body.innerText()).trim().slice(-6),'(23.2)')
      spec.table=cells.length
    }
    if(k==='projected')assert.equal(await body.locator('.dc-subhead').innerText(),'Consequence for a projected circuit')
    if(k==='equal')assert((await body.locator('strong').first().innerText()).startsWith('Theorem 7.2'))
    if(k==='citation')assert((await body.getByRole('link',{name:'Read source'}).getAttribute('href')).startsWith('https://philosophy.as.uky.edu/'))
    if(ref.title.includes('$'))await heading.locator('math').first().waitFor({state:'attached'})
    spec.titleMath=await heading.locator('math').count()
    spec.math=await body.locator('math').count()
    assert.equal(spec.titleMath,excerptMath(ref.title,false).filter(p=>p.tex!==undefined).length)
    assert.equal(spec.math,count)
    assert.equal(await row.locator('.katex-error').count(),0)
    await row.scrollIntoViewIfNeeded()
    await page.evaluate(()=>document.fonts.ready)
    if(entry.vector){
      const use=body.locator('svg use')
      await use.first().waitFor({state:'attached'})
      const v=entry.vector.assembly||entry.vector
      const expected=entry.vector.assembly?.parts||[entry.vector]
      assert.deepEqual(await use.evaluateAll(nodes=>nodes.map(node=>['href','width','height','x','y'].map((k,i)=>i?Number(node.getAttribute(k)):node.getAttribute(k)))),
        expected.map(t=>[t.href,t.width,t.height,t.x||0,t.y||0]))
      spec.parts=expected.length
      assert.equal(await body.locator('svg').getAttribute('aria-label'),entry.text)
      assert.equal(await body.locator('svg').getAttribute('viewBox'),'0 0 '+v.width+' '+v.height)
      await page.waitForFunction(size=>{
        const all=[...document.querySelectorAll('.dc-printed use')]
        return all.length===size&&all.every(el=>el.getBBox().width>0)
      },expected.length)
      // A print symbol includes clipped PDF paths from the page, so its
      // unclipped getBBox() does not give the painted viewport.
      spec.view=await use.first().evaluate(q=>{
        const svg=q.ownerSVGElement,box=svg.getBoundingClientRect()
        return {width:box.width,height:box.height,overflow:getComputedStyle(svg).overflow}
      })
      assert(Math.abs(spec.view.width-v.width*1.65)<.1&&Math.abs(spec.view.height-v.height*1.65)<.1)
      assert.equal(spec.view.overflow,'hidden')
    }
    const info=await body.evaluate(x=>{
      const q=getComputedStyle(x)
      const old=x.scrollLeft
      x.scrollLeft=x.scrollWidth
      const result={viewportOverflow:document.documentElement.scrollWidth-innerWidth,
        by:x.scrollWidth-x.clientWidth,reachable:x.scrollLeft,wrap:q.overflowX,
        tags:[...x.querySelectorAll('.katex-html>:is(.katex-tag,.tag)')].map(el=>el.textContent.replaceAll('\u200b','')),
        overlaps:[...x.querySelectorAll('.katex-html>:is(.katex-tag,.tag)')].filter(el=>el.getBoundingClientRect().left<el.previousElementSibling.getBoundingClientRect().right-1).length,
        titleOversize:x.closest('.dc-row').querySelector('button').scrollWidth-x.closest('.dc-row').querySelector('button').clientWidth}
      x.scrollLeft=old
      return result
    })
    Object.assign(spec,info)
    assert(info.viewportOverflow<=1&&info.titleOversize<=1,JSON.stringify(info))
    assert(info.by<=1||(info.by<=info.reachable+1&&info.wrap==='auto'))
    assert.equal(info.overlaps,0,'Equation number overlaps its formula')
    if(k==='slopes')assert.deepEqual(info.tags,['(10.9)','(10.10)'])
    if(k==='exchange')assert.equal(info.tags.join(''),'(5.5)(5.6)(5.7)')
    if(k==='equal')assert.equal(spec.titleMath,3)
    if(k==='sources'){
      const cites=edges.filter(e=>e.type==='references')
      assert.equal(cites.length,10)
      assert.equal(cites.flatMap(e=>e.locators).length,18)
    }
    if(k==='citation')assert(id.endsWith('reference:source-10')&&entry.url.endsWith('#source-10'))
    if(stages.includes(k)){
      const edge=edges.find(e=>e.type==='proof-of'&&e.sources.includes(id))
      spec.statement=edge.target
      assert(await row.locator('.dc-edge a[href="'+route(edge.target)+'"]').count()>0)
    }
    if(k==='projected')assert(await row.locator('.dc-edge a[href="'+route(book+':lemma:changing-rows')+'"]').count()>0)
    if(k==='opening'||k==='closing'){
      assert(edges.some(e=>e.type==='follows'&&e.target===set.opening&&e.sources.includes(set.closing)))
      const other=k==='opening'?set.closing:set.opening
      assert(await row.locator('.dc-edge a[href="'+route(other)+'"]').count()>0)
    }
    if(!stages.includes(k)&&k!=='sources'){
      await row.locator('.dc-text').screenshot({path:root+'/record-'+width+'-'+k+'.png',animations:'disabled',style:'.site-header { visibility: hidden !important }'})
    }
    if(entry.vector||count||entry.grid||k==='citation'){
      const button=row.locator('button.dc-view:not(.dc-typeset)')
      if(entry.vector)assert.equal(await button.innerText(),'Selectable transcription')
      await button.focus()
      await page.keyboard.press('Enter')
      const rich=row.locator('.dc-text .katex,.dc-text use,.dc-text a,.dc-text table').first()
      await rich.waitFor({state:'detached'})
      assert.equal(await body.textContent(),entry.text)
      if(entry.vector)assert.equal(await button.innerText(),'Printed equation')
      await button.press('Space')
      await rich.waitFor({state:'attached'})
      if(entry.vector&&entry.text.startsWith('$')){
        const toggle=row.locator('button.dc-typeset')
        await toggle.press('Enter')
        const expected=excerptMath(entry.text,true).map(p=>p.tex.trim())
        await body.locator('math').nth(expected.length-1).waitFor({state:'attached'})
        assert.deepEqual(await body.locator('math annotation').evaluateAll(ns=>ns.map(el=>el.textContent.trim())),expected)
        assert.equal(await body.locator('.katex-error').count(),0)
        assert.equal(await body.locator('use').count(),0)
        await page.evaluate(()=>document.fonts.ready)
        const typed=await body.evaluate(el=>{
          el.scrollLeft=el.scrollWidth
          const gap=el.scrollWidth-el.clientWidth-el.scrollLeft
          const overlap=[...el.querySelectorAll('.katex-tag')].filter(tag=>tag.getBoundingClientRect().left<tag.previousElementSibling.getBoundingClientRect().right-1)
          el.scrollLeft=0
          return {gap,overlap:overlap.length,viewport:document.documentElement.scrollWidth-innerWidth}
        })
        assert(typed.gap<=1&&!typed.overlap&&typed.viewport<=1,JSON.stringify(typed))
        spec.typeset=expected.length
        await toggle.press('Space')
        await body.locator('svg use').first().waitFor({state:'attached'})
      }
    }
    const url=entry.url
    const link=row.getByRole('link',{name:'Read in context'})
    assert.equal(await link.getAttribute('href'),url)
    if(width===1280||['printed','projected','citation','minor-reconstruction'].includes(k)){
      await link.click()
      await page.waitForURL(base+url,{timeout:90000,waitUntil:'load'})
      await page.evaluate(()=>document.fonts.ready)
      const anchor=url.split('#')[1]
      if(anchor)await page.locator('[id="'+decodeURIComponent(anchor)+'"]').first().waitFor({state:'attached'})
      if(k==='opening'||k==='closing'){
        const mate=page.locator('figure[id="'+anchor+'"] .rh-paired-reading')
        const next=k==='opening'?'#p-0012-b-01':'#p-0011-b-16'
        assert.equal(await mate.getAttribute('href'),next)
        await mate.click()
        await page.waitForURL(u=>u.hash===next)
        assert(await page.locator(next).isVisible())
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
      spec.opened=url
    }
    rows.push(spec)
   }catch(e){console.log(k,width,String(e).slice(0,190));errors.push([width,k,String(e).slice(0,360)])}
   report()
  }
  await page.close()
 }
}finally{await browser.close();report()}
console.log({rows:rows.length,errors:errors.length})
assert.equal(errors.length,0)
