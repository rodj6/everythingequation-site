// Exercise the local production UI using its public links and exports.
// Requires local Playwright and Chrome, as in the site's release checklist.
import assert from 'node:assert/strict'
import {create,report,finish,visit,shot} from './ui-browser.mjs'
let passed=false
try {
  const page=await create()
  const at=selector=>page.locator(selector)
  const control=(container,text)=>at(container+' label').filter({hasText:text}).locator('input,select')
  const index='#index', questions='#questions', passage='.dc-passage'
  const top=async target=>at(target).evaluate(e=>e.scrollIntoView({behavior:'instant',block:'start'}))
  const focus=async selector=>{
    const state=await at(selector).first().evaluate(e=>({
      focused:document.activeElement===e,visible:e.matches(':focus-visible'),outline:getComputedStyle(e).outlineStyle
    }))
    assert.ok(state.focused&&state.visible&&state.outline!=='none',JSON.stringify({selector,...state}))
    return state
  }
  const box=async name=>{
    const result=await page.evaluate(()=>({
      width:innerWidth,height:innerHeight,
      overflow:document.documentElement.scrollWidth-innerWidth,
      reduced:matchMedia('(prefers-reduced-motion: reduce)').matches,
      emptyLinks:[...document.querySelectorAll('.discovery a')].filter(e=>!e.textContent.trim()).length,
      labelErrors:[...document.querySelectorAll('.discovery input,.discovery select')].filter(e=>!e.labels?.length).length,
      duplicateIds:document.querySelectorAll('[id]').length-new Set([...document.querySelectorAll('[id]')].map(x=>x.id)).size
    }))
    if(result.overflow>0){
      result.spill=await page.evaluate(()=>{
        const outside=[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1)
        return {now:document.documentElement.scrollWidth-innerWidth,
          edge:outside.sort((a,b)=>b.getBoundingClientRect().right-a.getBoundingClientRect().right).slice(0,4).map(e=>[e.tagName,e.id,String(e.className).slice(0,70),e.getBoundingClientRect().right,getComputedStyle(e).transform]),
          animations:document.getAnimations().filter(a=>a.playState==='running').slice(0,4).map(a=>[a.animationName,a.transitionProperty,String(a.effect.target?.className)])}
      })
    }
    report.checks.push({name,...result})
    assert.ok(result.overflow<=0&&result.reduced&&!result.emptyLinks&&!result.labelErrors&&!result.duplicateIds,name+' '+JSON.stringify(result))
  }
  report.checks=[]
  await visit(page,'/discovery')
  await page.waitForLoadState('networkidle')
  const leads=await page.evaluate(async()=>await (await fetch('/research-data/discoveries.json')).json())
  const expected=leads.map(c=>c.id)
  const ids=()=>at('.dc-lead').evaluateAll(es=>es.map(e=>e.id))
  assert.deepEqual(await ids(),expected)
  const sample=(await at('.dc-start a').getAttribute('href')).slice(1)
  const lead=leads.find(c=>c.id===sample)
  assert.equal(lead.origin,'AI-generated')
  assert.ok(lead.evidence.length>=2)
  assert.equal(new Set(expected).size,expected.length)
  const variants=await control(index,'Discipline').locator('option').allTextContents()
  assert.equal(new Set(variants.map(v=>v.toLowerCase())).size,variants.length)
  report.summary={sample,leads:expected.length,disciplines:variants.length-1}
  const dimensions=[[320,740],[390,844],[768,1024],[820,1180],[844,390],[1280,800],[1440,960],[1920,1080]]
  for(const [width,height] of dimensions){
    await page.setViewportSize({width,height})
    await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}))
    await box('entry')
    if(width===1440||width===390)await shot(page,'discovery-'+width)
  }
  await page.keyboard.press('Tab')
  await at('.dc-start a').focus()
  report.entryFocus=await focus('.dc-start a')
  await page.keyboard.press('Enter')
  await at('#'+sample+'[open]').waitFor()
  report.leadFocus=await focus('#'+sample+' summary')
  for(const [width,height] of dimensions){
    await page.setViewportSize({width,height})
    await top('#'+sample)
    await box('shared question')
    if([390,768,1440].includes(width))await shot(page,'lead-'+width)
  }
  const selected='#'+sample
  assert.ok((await at(selected+' .dc-status').innerText()).includes('AI-generated'))
  assert.ok((await at(selected+' .dc-status').innerText()).includes('proposed'))
  assert.equal(await at(selected+' .dc-record-link').count(),lead.evidence.length)
  for(const e of lead.evidence.filter(e=>e.pdf&&e.page)){
    const href=e.pdf.split('#')[0]+'#page='+e.page
    assert.ok(await at(selected+' a').evaluateAll((links,href)=>links.some(a=>a.getAttribute('href')===href),href),href)
  }
  const check=await page.evaluate(async id=>{
    const root=document.getElementById(id)
    const href=root.querySelector('a[href^="/research-data/trail/"]').getAttribute('href')
    const res=await fetch(href)
    return {href,status:res.status,bytes:(await res.arrayBuffer()).byteLength}
  },sample)
  assert.equal(check.status,200)
  report.evidence=check
  assert.equal(await at('.dc-mapping').count(),leads.filter(c=>c.translation).length)
  await page.setViewportSize({width:1280,height:900})
  await top(questions)
  const search=control(questions,'Search leads')
  await search.fill('deliberately-nonmatching-query-123456')
  assert.deepEqual(await ids(),[])
  await search.fill(sample)
  assert.deepEqual(await ids(),[sample])
  await search.fill('')
  const work=lead.target.split(':')[0]
  await control(questions,/^Work/).selectOption(work)
  const direction=control(questions,/^Direction/)
  await direction.selectOption('incoming')
  const incoming=leads.filter(c=>c.target.startsWith(work+':'))
  assert.deepEqual(await ids(),incoming.map(c=>c.id))
  await direction.selectOption('outgoing')
  const outgoing=leads.filter(c=>c.sources.some(s=>s.startsWith(work+':')))
  assert.deepEqual(await ids(),outgoing.map(c=>c.id))
  await direction.selectOption('incoming')
  await control(questions,'Cross-disciplinary only').check()
  await control(questions,/^Relationship/).selectOption(lead.type)
  const cross=c=>new Set(c.domains.map(d=>d.toLowerCase())).size>1
  const filtered=incoming.filter(c=>c.type===lead.type&&cross(c))
  assert.deepEqual(await ids(),filtered.map(c=>c.id))
  await control(questions,/^Discipline/).selectOption({label:(await control(questions,/^Discipline/).locator('option').allTextContents()).find(v=>v.toLowerCase()===lead.domains[0].toLowerCase())})
  const filteredIds=filtered.filter(c=>c.domains.some(d=>d.toLowerCase()===lead.domains[0].toLowerCase())).map(c=>c.id)
  assert.deepEqual(await ids(),filteredIds)
  assert.ok(filteredIds.includes(sample))
  const share=await at('.dc-lead-controls a').getAttribute('href')
  report.filters={share,work,incoming:incoming.length,outgoing:outgoing.length,filteredIds}
  await visit(page,share)
  await page.waitForFunction(n=>document.querySelectorAll('.dc-lead').length===n,filteredIds.length)
  assert.deepEqual(await ids(),filteredIds)
  await top(questions)
  await shot(page,'filters-1280')
  await at('.dc-lead-controls button').click()
  assert.deepEqual(await ids(),expected)
  await visit(page,'/discovery#'+sample)
  await at(selected+'[open]').waitFor()
  const target=at(selected+' .dc-record-link').filter({hasText:lead.target})
  await target.click()
  await at('.dc-edge').first().waitFor()
  const targetPassage=lead.evidence.find(e=>e.id===lead.target).url
  assert.equal(await at('.dc-passage>a').getAttribute('href'),targetPassage)
  await control(passage,'Direction').selectOption('incoming')
  await at('.dc-choice').selectOption('proposed')
  await control(passage,'Relationship').selectOption(lead.type)
  assert.ok(await at('.dc-edge').count())
  const reverse=at('.dc-edge').filter({has:at('a[href="/discovery#'+sample+'"]')})
  assert.equal(await reverse.count(),1)
  await reverse.locator('summary').click()
  assert.ok((await reverse.locator('details').innerText()).includes(lead.reason.slice(0,35)))
  await reverse.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
  await shot(page,'reverse-1280')
  const source=lead.sources[0]
  await reverse.locator('.dc-nodes a').filter({hasText:source}).first().click()
  await at('.dc-edge').first().waitFor()
  await control(passage,'Direction').selectOption('outgoing')
  assert.equal(await reverse.count(),1)
  report.reverse={target:lead.target,source}
  // Start at the older authored problem, follow the derived condition and inspect its proposed cross-domain use.
  const op4='observable-completion:problem:OP4'
  await visit(page,'/discovery?paper=observable-completion&record='+encodeURIComponent(op4)+'#index')
  await at('.dc-edge').first().waitFor()
  const ingredient='observable-completion:ingredient:all-word-decision'
  const proposed=leads.find(c=>c.target===ingredient&&c.origin==='AI-generated')
  assert.ok(proposed)
  await at('.dc-nodes a').filter({hasText:ingredient}).first().click()
  await at('.dc-question').waitFor()
  assert.ok((await at('.dc-passage .section-label').innerText()).toLowerCase().includes('editorial analysis'))
  const trail=at('.dc-edge a[href="/discovery#'+proposed.id+'"]')
  await trail.waitFor()
  await at('.dc-question').evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}))
  await shot(page,'older-question')
  await trail.click()
  await at('#'+proposed.id+'[open]').waitFor()
  const argument=await at('#'+proposed.id+' .dc-argument').innerText()
  assert.ok(argument.includes('Missing steps')&&argument.includes('Next test')&&argument.includes('Limits and differences'))
  report.olderProblem={op4,ingredient,lead:proposed.id,source:proposed.evidence[0].url}
  const sameWords=leads.find(c=>c.target==='constituted-agency-2026:proposition:12.1'&&c.origin==='AI-generated')
  const exact=leads.find(c=>c.target==='common-integral-images:ingredient:stabilized-core-ternary'&&c.origin==='AI-generated')
  assert.ok(sameWords&&exact)
  report.illustrations=[]
  for (const [item,slugs,wording] of [[sameWords,['image','signs'],true],[exact,['tensors'],false]]){
    await visit(page,'/discovery#'+item.id)
    await at('#'+item.id+'[open]').waitFor()
    const evidence=at('#'+item.id+' .dc-trail')
    const actual=await evidence.locator('a[href^="/arithmetic/observatory/"]').evaluateAll(as=>as.map(a=>a.pathname.split('/').pop()).sort())
    assert.deepEqual(actual,slugs)
    assert.equal((await evidence.innerText()).includes('Related by wording only'),wording)
    report.illustrations.push({proposal:item.id,instruments:actual,wordingOnly:wording})
  }
  // Observatory paper. Start with an older question and traverse its incoming
  // link to the new arithmetic result. Reverse the join from that record.
  const signsLead=leads.find(c=>c.target==='common-arithmetic-integers:problem:recognition'&&
    c.sources.includes('two-geometries:proposition:9.1'))
  assert.ok(signsLead)
  const locate=id=>'/discovery?paper='+id.split(':')[0]+'&record='+encodeURIComponent(id)+'#index'
  await visit(page,locate(signsLead.target))
  const fromPaperV=at('.dc-edge').filter({has:at('a[href="/discovery#'+signsLead.id+'"]')})
  await fromPaperV.waitFor()
  await control(passage,'Direction').selectOption('incoming')
  await fromPaperV.locator('.dc-nodes a').filter({hasText:'two-geometries:proposition:9.1'}).click()
  await at('.dc-passage .dc-edge').first().waitFor()
  await control(passage,'Direction').selectOption('outgoing')
  assert.equal(await fromPaperV.count(),1)
  const exhibitLinks=await at('#index nav[aria-label="Signs experiments"] a').evaluateAll(as=>as.map(a=>a.getAttribute('href')))
  assert.equal(new Set(exhibitLinks).size,4)
  assert.ok(exhibitLinks.includes('/arithmetic/two-geometries#hidden-prime'))
  assert.equal(await at('#index a[href="/publications/research-editions/two-geometries/paper.pdf"]').count(),1)
  await page.setViewportSize({width:320,height:740})
  await box('Signs reading from Paper V')
  await fromPaperV.locator('a[href="/discovery#'+signsLead.id+'"]').click()
  await at('#'+signsLead.id+'[open]').waitFor()
  await at('#'+signsLead.id+' .dc-trail a[href="/arithmetic/two-geometries"]').waitFor()
  await box('Signs proposal with a marked slope')
  await visit(page,'/discovery?leadPaper=two-geometries#questions')
  const linked=leads.filter(c=>c.evidence.some(e=>e.paper==='two-geometries'))
  await page.waitForFunction(n=>document.querySelectorAll('.dc-lead').length===n,linked.length)
  assert.deepEqual(await ids(),linked.map(t=>t.id))
  const role=control(questions,/^Direction/)
  const directions={}
  for(const value of ['incoming','outgoing']){
    await role.selectOption(value)
    directions[value]=linked.filter(c=>value==='incoming'?c.target.startsWith('two-geometries:'):c.sources.some(s=>s.startsWith('two-geometries:'))).map(c=>c.id)
    assert.ok(directions[value].length)
    assert.deepEqual(await ids(),directions[value])
  }
  report.signs={lead:signsLead.id,directions,exhibitLinks}

  const edition='common-arithmetic-integers'
  const sections=['section-19','appendix-a235']
  report.sections=[]
  for(const section of sections){
    await visit(page,'/research/'+edition+'/'+section)
    const jump=at('footer a').filter({hasText:'Records in this section'})
    const href=await jump.getAttribute('href')
    assert.equal(href,'/discovery?paper='+edition+'&chapter='+section+'#index')
    await jump.click()
    await page.waitForFunction(s=>[...document.querySelectorAll('#index select')].some(e=>e.value===s),section)
    const count=await at('.dc-row').count()
    if(section==='section-19'){
      assert.ok(count>0)
      await at('#index input[type=search]').fill(':proposition:19.3')
      await at('.dc-row > button').press('Enter')
      await at('.dc-edge').first().waitFor()
      assert.equal(await at('.dc-passage a[href="/discovery#'+sameWords.id+'"]').count(),2)
      for(const [width,height] of dimensions){
        await page.setViewportSize({width,height})
        await box('Paper V record')
      }
    }else{
      // A235 is a concordance. Its context record is now a graph endpoint.
      // It must not acquire a theorem or proof just from the chapter link.
      assert.equal(count,1)
      const row=at('.dc-row')
      assert.equal(await row.getAttribute('data-record-id'),edition+':section:'+section)
      await row.locator('button').press('Enter')
      await row.locator('.dc-text').filter({hasText:'Three detailed concordance tables'}).waitFor()
      assert.equal(await row.getByText('Read in context',{exact:false}).getAttribute('href'),'/research/'+edition+'/'+section)
      await row.locator('.dc-edge').first().waitFor()
      await control(index,/^Record type/).selectOption('theorem')
      assert.equal(await at('.dc-row').count(),0)
      await at('#index').getByText('No matches.',{exact:false}).waitFor()
    }
    report.sections.push({section,href,visibleRows:count})
  }
  const staticPage=await create({javaScriptEnabled:false,viewport:{width:390,height:860}})
  await visit(staticPage,'/discovery#'+sample)
  assert.equal(await staticPage.locator('.dc-lead').count(),expected.length)
  const disclosures=await staticPage.locator('.dc-lead').evaluateAll(cards=>cards.map(card=>({
    id:card.id,summary:card.querySelector('summary').textContent,text:card.textContent,
    status:card.querySelector('.dc-status')?.textContent,links:[...card.querySelectorAll('a')].map(a=>a.getAttribute('href'))
  })))
  for(const [i,c] of leads.entries()){
    const rendered=disclosures[i]
    assert.equal(rendered.id,c.id)
    assert.ok(rendered.summary.includes(c.title),c.id)
    assert.ok(rendered.status.includes(c.status)&&rendered.status.includes(c.review),c.id)
    if(c.origin)assert.ok(rendered.status.includes(c.origin),c.id)
    for(const statement of [c.reason,c.next,...c.missing,...c.conditions,...c.differences]){
      assert.ok(rendered.text.includes(statement),c.id+' missing '+statement)
    }
    assert.ok(rendered.links.includes('/research-data/trail/'+c.id+'.json'),c.id)
    for(const e of c.evidence){
      assert.ok(rendered.links.includes(e.url),c.id+' '+e.url)
      assert.ok(rendered.links.includes('/discovery?paper='+e.paper+'&record='+encodeURIComponent(e.id)+'#index'),c.id+' '+e.id)
      if(e.pdf&&e.page)assert.ok(rendered.links.includes(e.pdf.split('#')[0]+'#page='+e.page),c.id+' '+e.pdf)
      if(e.qualification)assert.ok(rendered.text.includes(e.qualification),c.id+' '+e.qualification)
    }
  }
  report.staticDisclosures={questions:disclosures.length,endpointOccurrences:leads.flatMap(c=>c.evidence).length,
    pdfLocators:leads.flatMap(c=>c.evidence).filter(e=>e.pdf&&e.page).length}
  await staticPage.locator(selected+' summary').press('Enter')
  await staticPage.locator(selected+' .dc-reason').waitFor()
  const sourceLink=staticPage.locator(selected+' .dc-trail a').filter({hasText:'Read passage'}).first()
  const url=await sourceLink.getAttribute('href')
  assert.ok(url.startsWith('/'))
  await sourceLink.click()
  await staticPage.waitForURL(u=>u.pathname===url.split('#')[0])
  const hash=new URL(staticPage.url()).hash.slice(1)
  if(hash)assert.ok(await staticPage.evaluate(id=>!!document.getElementById(decodeURIComponent(id)),hash))
  report.noJavaScript={lead:sample,source:url}
  report.sourceLayout=[]
  for(const [width,height] of dimensions){
    await staticPage.setViewportSize({width,height})
    const view=await staticPage.evaluate(()=>{
      const anchor=document.getElementById(decodeURIComponent(location.hash.slice(1)))
      anchor?.scrollIntoView({behavior:'instant',block:'start'})
      return {width:innerWidth,height:innerHeight,scrollOverflow:document.documentElement.scrollWidth-innerWidth,
        math:document.querySelectorAll('math').length,katexErrors:document.querySelectorAll('.katex-error').length,
        scrollableDisplays:[...document.querySelectorAll('.katex-display')].filter(e=>e.scrollWidth>e.clientWidth+1).length}
    })
    assert.ok(view.math>0&&!view.katexErrors&&view.scrollOverflow<=0,JSON.stringify(view))
    report.sourceLayout.push(view)
    if([320,1280].includes(width))await shot(staticPage,'source-'+width)
  }
  passed=true
} finally{
  await finish('results',passed)
}
