// Run on the site root with Node 24. Read-only against the site and both releases.
// Capture each HTTP state first via coverage-http.mjs. See BASELINE_AND_ATTRIBUTION.md.
import {readFileSync,writeFileSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {gunzipSync} from 'node:zlib'
import {homedir} from 'node:os'
import assert from 'node:assert/strict'

const beforeRoot=process.argv[2] && !process.argv[2].startsWith('--') ? resolve(process.argv[2]): join(homedir(),'EE-Cross-1219/before')
const firstOnly=process.argv.includes('--baseline')
const prepare=process.argv.includes('--prepare')
const offline=process.argv.includes('--offline')||prepare
const json=file=>JSON.parse(readFileSync(file))
const local=name=>new URL(name,import.meta.url)
const sha=bytes=>createHash('sha256').update(bytes).digest('hex')
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const unique=items=>[...new Set(items)]
const sum=(items,f)=>items.reduce((n,x)=>n+f(x),0)
const tally=(items,f=x=>x)=>Object.fromEntries(Object.entries(Object.groupBy(items,f)).sort(([a],[b])=>a.localeCompare(b,'en')).map(([k,v])=>[k,v.length]))
const byId=items=>new Map(items.map(x=>[x.id,x]))
const name=id=>id.split(':')[0]
const ids=e=>unique([...e.sources,e.target].map(name))
const types=['theorem','lemma','proposition','corollary','claim']
const six=['sequence-fields','measured-subspaces','fixed-prime','integral-images','common-arithmetic-integers','common-integral-images']
const V=six[4]
const numbers=r=>r.numbers??(r.number?[r.number]:[])
const fold=s=>s.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase()
const byVersion=works=>Object.fromEntries(Object.entries(Object.groupBy(works.filter(w=>w.workId),w=>w.workId))
  .filter(([,v])=>v.length>1).map(([k,v])=>[k,v.map(({id,version,doi,kind,status})=>({id,version,doi,kind,status}))]))
const themes={
  collision:[/\bindistinguish|\bnon[ -]?inject|\bsame (?:law|record|readout|data|image|distribution|observation|spectrum)|\bcoincid|\bcollision/,/\bseparat|\brecover|\bdistinguish|\bambigu|\bidentif/],
  commonChoice:[/\b(?:common|single|simultaneous|joint|shared|same) /,/\b(?:witness|choice|coupling|lift|realization|realisation|geometry|marginal|basis|kernel|arrays?)\b/],
  quotient:[/\b(?:kernel|fib[er]{2}|quotient|coarse[ -]?graining|coset|saturation)s?\b/,/\b(?:constant|factor|collapse|image|descend|readout|loss|observation|invariant|projection)/],
  covariance:[/\b(?:covariance|second moment|quadratic form|positive semidefinite|gram matrix)/,/\b(?:project|compress|moment|probe|readout|observ|bound|spectr|response)/],
  finiteData:[/\b(?:finite|discrete|bounded|truncated|sampled|partial)\b/,/\b(?:reconstruct|determin|stabiliz|stabilis|uniqu|extension|loss|counterexample|indistinguishable|recover)/],
  returns:[/\b(?:return|period|orbit|height|motion|spectrum|spectral)/,/\b(?:rigid|symmetr|invarian|phase|isometr|rotation|action)/],
  limit:[/\b(?:uniform|simultaneous|joint|common|pointwise|weak|strong)\b/,/\b(?:limit|converge|approximate|closure|asymptotic|compactness|variation)/],
  information:[/\b(?:entropy|probabilit|gaussian|positive operator|quantum)/,/\b(?:conditional|measure|trace|readout|observer|project|loss|marginal|correlation)/]
}
// Deliberately permissive co-occurrence audit. This is never an input to the mathematical graph.
function screen(sections){
  const mentioned={}
  for(const s of sections){
    const found=new Set()
    for(const paragraph of foldParagraphs(s.text)){
      for(const [tag,pair] of Object.entries(themes)){
        if(!found.has(tag)&&pair.every(re=>re.test(paragraph))){
          const row=mentioned[tag]??={sections:0,first:s.id}
          row.sections++
          found.add(tag)
        }
      }
    }
  }
  return mentioned
}
function* foldParagraphs(text){
  for(const piece of text.split(/\n\s*\n/)){
    const p=fold(piece).replace(/[‐‑–—]/g,'-')
    for(let i=0;i<p.length;i+=1000) yield p.slice(i,i+1200)
  }
}
function links(rows,group){
  const inward=rows.filter(e=>group.has(name(e.target)))
  const outward=rows.filter(e=>e.sources.some(s=>group.has(name(s))))
  const crossing=rows.filter(e=>ids(e).some(id=>!group.has(id)))
  return {touching:rows.length, incoming:inward.length,outgoing:outward.length,internal:rows.length-crossing.length,
    externalIncoming:inward.filter(e=>e.sources.some(s=>!group.has(name(s)))).length,
    externalOutgoing:outward.filter(e=>!group.has(name(e.target))).length,
    joint:rows.filter(e=>e.sources.length>1).length,
    types:tally(rows,e=>e.type),status:tally(rows,e=>e.status),
    review:tally(rows,e=>e.review??'unspecified')}
}
function summarize(group,records,connections,active,proofs){
  const keys=new Set(group.map(p=>p.id))
  const statements=records.filter(r=>types.includes(r.kind))
  const provenance=connections.filter(e=>e.status==='source-reference')
  const problems=records.filter(r=>['question','problem','ingredient'].includes(r.kind))
  const unlinked=records.filter(r=>r.kind==='proof'&&!proofs.has(r.id))
  return {
    works:group.length,publicationStatus:tally(group,p=>p.status),extraction:tally(group,p=>p.extraction),
    sections:sum(group,p=>p.chapterCount),records:records.length,
    byKind:tally(records,r=>r.kind),review:tally(records,r=>r.review),status:tally(records,r=>r.status),origin:tally(records,r=>r.origin),
    resultRecords:statements.length,resultScope:tally(statements,r=>r.scope??'unspecified'),
    annotations:records.filter(r=>r.annotation).length,questionsByOrigin:tally(problems,r=>r.origin),
    equationLabels:sum(records.filter(r=>r.kind==='equation'),r=>numbers(r).length),
    proofRowsWithoutTarget:unlinked.length, unpairedExamples:unlinked.slice(0,2).map(r=>r.id),
    warningRows:records.filter(r=>r.transcriptionWarning).length,
    connections:links(connections,keys),sourceReferences:links(provenance,keys),
    proposals:{...links(active,keys),methods:tally(active,e=>e.method),translations:active.filter(e=>e.translation).length,
      ids:active.map(e=>e.id)}
  }
}
function components(works,edges){
  const adj=new Map(works.map(w=>[w.id,new Set()]))
  for(const e of edges)for(const x of ids(e)){
    const y=name(e.target)
    if(x===y)continue
    adj.get(x).add(y)
    adj.get(y).add(x)
  }
  const visited=new Set(),groups=[],isolated=[]
  for(const [id,neighbours] of adj){
    if(!neighbours.size){isolated.push(id);continue}
    if(visited.has(id))continue
    const todo=[id],group=[]
    while(todo.length){
      const key=todo.pop()
      if(visited.has(key))continue
      visited.add(key)
      group.push(key)
      todo.push(...adj.get(key))
    }
    groups.push(group.sort())
  }
  return {isolated,groups:groups.sort((a,b)=>b.length-a.length)}
}
// Exact string repetition flags a possible common source. The detector cannot
// infer mathematical equivalence or whether either argument is correct.
function repeatedText(records,active){
  const statements=records.filter(r=>types.includes(r.kind))
  const find=normalize=>Object.values(Object.groupBy(statements,r=>sha(normalize(r.text))))
    .filter(g=>unique(g.map(r=>r.paper)).length>1)
  const current=find(x=>x).filter(g=>g.every(r=>r.publicationStatus==='current'))
  return {
    exactGroups:find(x=>x).length,
    whitespaceCollapsedGroups:find(x=>x.replace(/\s+/g,' ').trim()).length,
    currentExactGroups:current.map(g=>({sha256:sha(g[0].text),records:g.map(r=>r.id),
      active:active.filter(e=>g.some(r=>r.id===e.target||e.sources.includes(r.id))).map(e=>e.id)}))
  }
}
// Triage preceding text for a line break inside an apparent citation. A heading
// after a caption or proof can also match. This queue makes no automatic edits.
function citationScreen(rows,texts,relations){
  const flags=[]
  for(const r of rows){
    if(!types.includes(r.kind)||r.scope!=='passage-check-boundaries') continue
    const text=texts.get(r.section).text
    const left=text.slice(Math.max(0,r.offset-110),r.offset)
    const right=text.slice(r.offset,r.offset+110)
    const lead=/(?:\[[^\]\n\[]{0,70},|\b(?:by|also|see|of|from|proved in|use|apply|applying|following|in|quoted|and|as|cites?|recall|this|to|than|the|for|under|via)\b)[ \t]*\n\s*$/i.test(left)
    const close=/^(?:Main )?(?:Theorem|Lemma|Claim|Corollary|Proposition)\s+[\d.A-Z]+(?:\]|[.)]\])/.test(right)
    if(lead||close)flags.push({id:r.id,url:r.url,section:r.section,offset:r.offset,externalBracket:close,
      referencesOrLeads:relations.filter(e=>(e.status==='source-reference'||e.id.startsWith('discovery-'))&&
        (e.target===r.id||e.sources.includes(r.id))).map(e=>e.id)})
  }
  return flags
}
function distribution(works,edges){
  const p=byId(works)
  const cross=edges.filter(e=>ids(e).length>1)
  const domains=e=>unique(ids(e).map(x=>fold(p.get(x).domain)))
  return {total:edges.length,crossWork:cross.length,crossDomain:cross.filter(e=>domains(e).length>1).length,
    crossWithoutCaseFolding:cross.filter(e=>unique(ids(e).map(x=>p.get(x).domain)).length>1).length,
    worksTouched:unique(edges.flatMap(ids)).length,domainsTouched:unique(edges.flatMap(domains)).length,
    status:tally(edges,e=>e.status),directionAcrossWorks:tally(cross.flatMap(e=>unique(e.sources.map(name)).filter(x=>x!==name(e.target)).map(x=>{
      const s=p.get(x).date,t=p.get(name(e.target)).date
      return !s||!t||![s,t].every(d=>/^\d{4}-\d{2}-\d{2}$/.test(d))?'undated':s<t?'earlierToLater':s>t?'laterToEarlier':'sameDate'
    })))}
}
function auditUnits(root,book,j,records,texts,formula,pdf,map){
  const dir=join(root,'content/research-editions',book)
  const chapters=json(join(dir,'chapters.json'))
  assert.deepEqual(chapters.map(c=>c.slug),Object.keys(pdf.units))
  assert.deepEqual(Object.keys(pdf.units),Object.keys(formula.units))
  assert.equal(formula.pdfSha256,pdf.pdfSha256)
  assert.equal(sha(readFileSync(join(root,'public',j.pdfUrl))),pdf.pdfSha256)
  const byChapter=Object.groupBy(records,r=>r.section), units={}
  for(const c of chapters){
    const k=c.slug
    const f=formula.units[k],p=pdf.units[k],s=texts.get(k), page=map[k]
    const route='/research/'+book+'/'+k
    assert(s.text.trim()&&s.url===route&&s.page===page.firstPage&&s.lastPage===page.lastPage,route)
    const path=j.textParts.find(t=>t.sections.includes(k)).path
    assert.equal(!!c.compiled,book===V)
    const raw=readFileSync(join(dir,k+(c.compiled?'.html.gz':'.html')))
    const html=(c.compiled?gunzipSync(raw):raw).toString().replaceAll('\r\n','\n')
    assert.equal(sha(html),f.htmlSha256,route)
    if(c.compiled)assert.equal(JSON.parse(gunzipSync(readFileSync(join(dir,'text',k+'.txt.gz')))).text,s.text,route)
    const total=(html.match(/<math(?:\s|>)/g)??[]).length
    const block=(html.match(/<math[^>]*\sdisplay="block"/g)??[]).length
    assert(f.orderedMatch&&total===f.authorFormulas&&block===f.display&&total-block===f.inline,route)
    const rows=byChapter[k]??[],equations=rows.filter(r=>r.kind==='equation')
    assert.equal(equations.length,block,route)
    const official=rows.filter(r=>r.scope==='manuscript-block')
    assert.equal(official.length,p.results+p.proofs,route)
    assert.equal(official.filter(r=>r.kind==='proof').length,p.proofs,route)
    for(const r of official)assert.equal(r.page,page.pages[r.url.split('#')[1]],r.id)
    const anchors=new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]))
    const aliases=new Map()
    for(const [,display,spans] of html.matchAll(/<div class="edition-formula" id="(display-\d+)">((?:<span id="[^"]+"><\/span>)+)/g))
      for(const [,anchor] of spans.matchAll(/id="([^"]+)"/g))aliases.set(anchor,display)
    for(const r of rows){
      const [u,a]=r.url.split('#')
      assert(u===route && (!a||anchors.has(a)),r.id)
    }
    const labels=equations.flatMap(r=>numbers(r).map(label=>{
      const id=r.url.split('#')[1]
      return {anchor:aliases.get(id)??id,label,page:r.page}
    }))
    assert.equal(labels.length,p.equationLabels,route)
    assert.equal(labels.length,p.labelLocations.length,route)
    let fallback=0,other=0
    for(const [i,v] of labels.entries()){
      const source=p.labelLocations[i]
      assert(v.anchor===source.anchor && v.label===source.label,route+' '+v.label+' '+v.anchor+' '+source.anchor)
      if(v.page!==source.page){
        if(v.page===s.page)fallback++
        else other++
      }
    }
    units[k]={route,streamed:!!c.compiled,textPath:path,textSHA256:sha(s.text),textChars:s.text.length,
      records:rows.length,parts:unique(j.records.filter(r=>r.section===k).map(r=>r.part)),
      formulas:total,inline:total-block,display:block,equationRecords:equations.length,labels:labels.length,firstPageFallbackMismatches:fallback,
      otherLabelPageMismatches:other,statementBlocks:p.results,proofBlocks:p.proofs}
  }
  const totals={}
  for(const key of ['records','formulas','inline','display','equationRecords','labels','firstPageFallbackMismatches','otherLabelPageMismatches','statementBlocks','proofBlocks']){
    totals[key]=sum(Object.values(units),u=>u[key])
  }
  return {totalUnits:chapters.length,textOnly:Object.keys(units).filter(k=>!units[k].records),totals,units}
}

async function inspect(root,phase) {
  const dir=join(root,'public/research-data')
  const http=offline&&phase==='after'?null:json(local('coverage-http-'+phase+'.json'))
  const m=json(join(dir,'manifest.json'))
  if(http)assert.equal(m.revision,http.revision,'Refresh HTTP capture for '+phase)
  for(const [file,entry] of Object.entries(m.files)){
    const bytes=readFileSync(join(dir,file))
    assert.equal(sha(bytes),entry.sha256,file)
    assert.equal(bytes.length,entry.bytes)
  }
  const lock=json(join(root,'research-audit/research-lock.json'))
  assert.equal(sha(JSON.stringify(lock)),m.revision)
  const fragment=path=>{
    assert(path.startsWith('/research-data/') && Object.hasOwn(m.files,path.slice(15)),path)
    return json(join(root,'public',path))
  }
  const lines=key=>readFileSync(join(dir,key+'.jsonl'),'utf8').trim().split('\n').filter(Boolean).map(x=>JSON.parse(x))
  const works=lines('papers'),papers=byId(works), edges=lines('connections'), active=lines('discoveries')
  const all=[...edges,...active],graph=byId(all), proofs=new Set(edges.filter(e=>e.type==='proof-of').flatMap(e=>e.sources))
  assert.equal(graph.size,all.length)
  const deltaData={records:new Map(),connections:new Map(),proposals:new Map()}
  for(const e of edges)deltaData.connections.set(e.id,sha(JSON.stringify(e)))
  for(const e of active)deltaData.proposals.set(e.id,sha(JSON.stringify(e)))
  const records=[],perWork={},unitAudit={},families=byVersion(works)
  const locations=new Map()
  const report=json(join(root,'research-audit/coverage.json'))
  const source=key=>json(join(root,'research-audit/iv-vi',key+'.json'))
  const [formula,pdf,pageMap]=['formula-check','pdf-comparison','pdf-map'].map(source)
  const touched=new Map()
  for(const e of all)for(const id of ids(e)){
    if(!touched.has(id))touched.set(id,new Set())
    touched.get(id).add(e.id)
  }
  for(const p of works){
    const key=p.id, j=fragment(p.index), evidence=report.find(i=>i.id===key)
    assert(j.id===key && p.checksum===j.checksum && p.checksum===lock.fingerprints[key])
    const texts=byId(j.textParts.flatMap(t=>fragment(t.path)))
    assert.equal(texts.size,p.chapterCount)
    const mapped=new Map()
    for(const [i,path] of j.parts.entries())for(const r of fragment(path)){
      assert(r.paper===p.id && texts.has(r.section) && !mapped.has(r.id),r.id)
      mapped.set(r.id,{r,i})
      deltaData.records.set(r.id,sha(JSON.stringify(r)))
    }
    const rows=j.records.map(s=>{
      const v=mapped.get(s.id)
      assert(v && v.i===s.part && v.r.url===s.url && v.r.section===s.section && v.r.kind===s.kind,s.id)
      return v.r
    })
    assert.equal(rows.length,p.recordCount)
    assert.equal(byId(rows).size,mapped.size)
    const chunks=j.relations.map(fragment)
    const relations=chunks.flat()
    const partBySection=new Map(j.textParts.flatMap(t=>t.sections.map(k=>[k,t.path])))
    const edgeParts=new Map(j.records.map(s=>[s.id,new Set()]))
    for(const [i,chunk] of chunks.entries())for(const e of chunk){
      for(const target of [...e.sources,e.target])edgeParts.get(target)?.add(i)
    }
    for(const r of j.records){
      const parts=[...edgeParts.get(r.id)]
      if(m.trails)assert.deepEqual(r.relations,parts,'Wrong reverse relation pointers '+r.id)
      locations.set(r.id,{record:j.parts[r.part],text:partBySection.get(r.section),relations:parts.map(i=>j.relations[i])})
    }
    const expected=touched.get(key)??new Set()
    assert.equal(relations.length,p.linkCount)
    assert.equal(relations.length,expected.size)
    assert.equal(byId(relations).size,expected.size)
    for(const e of relations)assert(expected.has(e.id)&&same(graph.get(e.id),e),key+' '+e.id)
    const featured=active.filter(e=>expected.has(e.id))
    assert.equal(featured.length,p.candidates)
    const totals=summarize([p],rows,edges.filter(e=>expected.has(e.id)),featured,proofs)
    const a=http?.site.matches[key]
    const textOnly=texts.size-unique(rows.map(r=>r.section)).length
    const gaps=[]
    if(p.status!=='current')gaps.push('excluded from active supply by publication status')
    if(p.extraction==='registry'||p.extraction==='editorial-guide')gaps.push('target or guide only')
    if(p.transcriptionWarning)gaps.push('typesetting check needed')
    if(p.extraction==='pdf-text')gaps.push('page boundaries can split claims')
    if(p.pdfComparison?.startsWith('Site edition differs'))gaps.push('site PDF differs from deposit')
    if(p.coverageNote)gaps.push(p.coverageNote)
    if(textOnly)gaps.push('text available without separate record in one or more sections')
    if(totals.proofRowsWithoutTarget)gaps.push('proof locator review')
    if(!totals.sourceReferences.externalIncoming&&!totals.sourceReferences.externalOutgoing)gaps.push('no cross-work source reference indexed')
    if(!featured.length&&p.status==='current')gaps.push('no active proposal')
    if(a&&!a.direct.length)gaps.push('no direct site node field match')
    const activity=screen([...texts.values()])
    const citationReview=citationScreen(rows,texts,relations)
    if(citationReview.length)gaps.push('review possible line-wrapped references')
    const indexedSections=new Set(rows.map(r=>r.section))
    const queryRows=rows.filter(r=>['problem','question','ingredient'].includes(r.kind))
    perWork[key]={
      title:p.title,url:p.url,domain:p.domain,domainKey:fold(p.domain),kind:p.kind,version:p.version,doi:p.doi,workId:p.workId,
      supersededBy:p.supersededBy,fingerprint:p.checksum,index:p.index,indexBytes:m.files[p.index.slice(15)].bytes,
      representation:evidence.sourceAvailability,provenance:p.provenance,pdfComparison:p.pdfComparison,
      reviewNote:evidence.independentReview,site:a,textOnlySections:textOnly,
      noRecordURLs:p.programme==='/arithmetic'?[...texts.values()].filter(r=>!indexedSections.has(r.id)).map(r=>r.url):undefined,
      ...totals,screen:activity,gaps,citationReview,
      arithmetic:p.programme==='/arithmetic'?{
        sources:totals.sourceReferences.touching,
        numberedResultsWithoutSelectedProofOrInputTypes:rows.filter(r=>types.includes(r.kind)&&r.number&&!relations.some(e=>e.target===r.id && ['proof-of','input-to-proof','uses-result','imported-result'].includes(e.type))).map(r=>r.id),
        problemAndIngredientIds:queryRows.filter(r=>r.origin!=='passage-match').map(r=>r.id),
        sourceTargets:unique(relations.filter(e=>e.status==='source-reference'&&e.sources.some(s=>name(s)===p.id)).map(e=>name(e.target))),
        sourcesOfIncoming:unique(relations.filter(e=>e.status==='source-reference'&&name(e.target)===p.id).flatMap(e=>e.sources.map(name)))
      }:undefined}
    if(pdf[key])unitAudit[key]=auditUnits(root,key,j,rows,texts,formula[key],pdf[key],pageMap[key])
    records.push(...rows)
  }
  const byRecord=byId(records)
  assert.equal(records.length,byRecord.size)
  for(const e of all)for(const id of [...e.sources,e.target]){
    const ev=e.evidence.find(x=>x.id===id), r=byRecord.get(id)
    assert(r&&ev&&r.url===ev.url&&r.version===ev.version&&ev.digest===sha(r.text),id)
  }
  const perDomain={}
  for(const [key,group] of Object.entries(Object.groupBy(works,p=>fold(p.domain)))){
    const members=group.map(w=>w.id), selected=new Set(members)
    const touches=e=>ids(e).some(k=>selected.has(k))
    perDomain[key]={members,raw:tally(group,p=>p.domain),...summarize(group,records.filter(r=>selected.has(r.paper)),edges.filter(touches),active.filter(touches),proofs)}
  }
  const counted=Object.values(unitAudit)
  const totals={readerUnits:sum(counted,b=>b.totalUnits),expressions:sum(counted,b=>b.totals.formulas),
    labels:sum(counted,b=>b.totals.labels),equationRecords:sum(counted,b=>b.totals.equationRecords),
    labelPageMismatches:sum(counted,b=>b.totals.firstPageFallbackMismatches+b.totals.otherLabelPageMismatches)}
  assert.deepEqual([totals.readerUnits,totals.expressions,totals.labels],[324,182322,3117])
  const joined=works.filter(p=>p.status==='current')
  const flagged=Object.values(perWork).flatMap(w=>w.citationReview)
  const scope={works:works.length,rawDomains:unique(works.map(p=>p.domain)).length,domains:Object.keys(perDomain).length,
    groupedStatuses:tally(works,p=>p.status),kinds:tally(works,p=>p.kind),
    indexedSections:sum(works,p=>p.chapterCount),readerChapters:sum(works.filter(p=>p.url.startsWith('/research/')),p=>p.chapterCount),
    records:records.length,connections:edges.length,active:active.length,translations:active.filter(e=>e.translation).length,
    resourcesExcludingManifest:Object.keys(m.files).length,screenedCurrent:joined.length,
    recordsByOrigin:tally(records,r=>r.origin),sourceMethods:tally(works,p=>p.extraction),
    repeatedResultLabels:Object.values(tally(records.filter(r=>types.includes(r.kind)&&r.number),r=>[r.paper,r.kind,r.number].join(':'))).filter(n=>n>1).length,
    repeatedPrimaryDOIs:Object.entries(tally(works.filter(p=>p.doi),p=>p.doi.toLowerCase())).filter(([,n])=>n>1),
    uniquePrimaryDOIs:unique(works.map(p=>p.doi).filter(Boolean)).length,
    noSiteFieldMatch:http?works.filter(p=>!http.site.matches[p.id].direct.length).map(w=>w.id):undefined,
    atlasFieldMatches:http?works.filter(p=>http.site.matches[p.id].atlas.length).length:undefined,
    touchedByAtLeastOneTheme:works.filter(p=>Object.keys(perWork[p.id].screen).length).length,
    distribution:{connections:distribution(works,edges),sourceReferences:distribution(works,edges.filter(e=>e.status==='source-reference')),proposals:distribution(works,active)},
    unpairedProofs:records.filter(r=>r.kind==='proof'&&!proofs.has(r.id)).length,
    possibleWrappedReferences:{total:flagged.length,current:flagged.filter(r=>papers.get(name(r.id)).status==='current').length,
      withExternalBracket:flagged.filter(r=>r.externalBracket).length,
      referencesOrLeads:unique(flagged.flatMap(r=>r.referencesOrLeads))},
    decisions:json(join(root,'content/research-editions/decisions.json')).length}
  const extracted=(!http && m.illustrations)?fragment(m.illustrations):null
  const observatory=http?.observatory??(extracted?{
    provenance:'Generated illustrations. HTTP check pending.',
    instruments:Object.fromEntries(extracted.instruments.map(x=>{
      const sources=x.passages.filter(p=>p.paper).map(p=>({paper:p.paper,chapter:p.url.split('#')[0].split('/').at(-1),
        record:p.record??null,url:p.url,page:p.page}))
      return [x.id,{slug:x.url.split('/').at(-1),url:x.url,scope:x.scope,
        grouped:unique(sources.map(s=>s.paper+'/'+s.chapter)).length,sources,researchTrailPaths:x.questions,examples:x.examples}]
    }))
  }:null)
  const instruments=Object.values(observatory?.instruments??{})
  const passages=instruments.flatMap(i=>i.sources)
  const trails={published:!!m.trails,questions:0,endpointVisits:0,proofLocatorVisits:0,sameWordingVisits:0}
  if(m.trails){
    const index=fragment(m.trails)
    assert.deepEqual(index.questions.map(x=>x.id),active.map(e=>e.id))
    function checkShort(point){
      const r=byRecord.get(point.id)
      assert(r && r.url===point.url && r.version===point.version && locations.get(point.id).record===point.record,point.id)
    }
    function checkEndpoint(point){
      checkShort(point)
      const loc=locations.get(point.id)
      assert.equal(point.text,loc.text,point.id)
      assert.deepEqual(point.relations,loc.relations,point.id)
      if(point.parent)checkShort(point.parent)
      for(const proof of point.proofLocators){
        checkShort(proof)
        assert(edges.some(e=>e.type==='proof-of' && e.target===point.id && e.sources.includes(proof.id)),point.id)
        trails.proofLocatorVisits++
      }
      for(const peer of point.sameWording){
        checkShort(peer)
        assert.notEqual(name(peer.id),name(point.id))
        trails.sameWordingVisits++
      }
      trails.endpointVisits++
    }
    for(const q of index.questions){
      const {discovery,endpoints}=fragment(q.path)
      assert.deepEqual(discovery,graph.get(q.id),q.id)
      assert.deepEqual(endpoints.map(e=>e.id),[...q.sources,q.target])
      endpoints.forEach(checkEndpoint)
      trails.questions++
    }
    const illustrations=fragment(m.illustrations)
    if(http)assert.equal(illustrations.instruments.length,instruments.length)
    for(const item of illustrations.instruments){
      const expected=observatory?.instruments[item.id]
      if(http)assert.equal(item.url,expected.url)
      const actual=item.passages.filter(p=>p.paper)
      if(http)assert.equal(actual.length,expected.sources.length)
      for(const [i,p] of actual.entries()){
        const source=expected?.sources[i]
        if(http)assert(p.url===source.url && p.page===source.page && (p.record??null)===source.record,p.url)
        if(p.record)checkEndpoint(p.endpoint)
      }
    }
  }
  const obs={...observatory,count:instruments.length,groupedLinks:sum(instruments,i=>i.grouped),passages:passages.length,
    chapters:unique(passages.map(s=>s.paper+'/'+s.chapter)).length,distinctRecords:unique(passages.map(s=>s.record).filter(Boolean)).length,
    withoutExplicitRecord:passages.filter(s=>!s.record).map(s=>({url:s.url,physicalPage:s.page,
      recordsAtSameURL:records.filter(r=>r.url===s.url).map(({id,page})=>({id,page}))}))}
  const earlier=active.filter(e=>!ids(e).some(x=>six.slice(3).includes(x)))
  const methods=tally(active,e=>e.method)
  const oldOrder=records.slice().reverse()
  const {discover,classify}=await import(pathToFileURL(join(root,'scripts/research/discovery.mjs')))
  const unfiltered=discover(records)
  const byAge=records.slice().sort((r,s)=>(papers.get(r.paper).date??'').localeCompare(papers.get(s.paper).date??''))
  const orderChecks={preDecisionCandidates:unfiltered.length,methods,withoutIVtoVI:earlier.length,
    exactReverseIdentical:same(unfiltered,discover(oldOrder)),oldestDatedFirstIdentical:same(unfiltered,discover(byAge)),
    newestDatedFirstIdentical:same(unfiltered,discover(byAge.reverse()))}
  const notationProbes=[
    ['coarse-graining','coarse‑graining','coarse graining'],
    ['same readout','indistinguishable','non-injective','noninjective'],
    ['kernel of the projection','\\ker P','ker P','null space'],
    ['joint Gaussian law','bivariate normal distribution'],
    ['same witness','compatible choices','simultaneous realization'],
    ['arithmetic flat','flat spacetime','flat spectrum'],
    ['identity of observables','F(x)=F(y)','F(x) = F(y)']
  ].map(group=>Object.fromEntries(group.map(text=>[text,classify(text)])))
  for(const omit of [[V],six.slice(3),six]){
    const excluded=new Set(omit)
    const absent=discover(records.filter(r=>!excluded.has(r.paper)))
    const retained=unfiltered.filter(e=>!ids(e).some(k=>excluded.has(k)))
    orderChecks['omit_'+omit.join('_')]={count:absent.length,expected:retained.length,
      lost:retained.filter(e=>!absent.some(i=>i.id===e.id)).map(e=>e.id),
      gained:absent.filter(e=>!retained.some(i=>i.id===e.id)).map(e=>e.id)}
  }
  const activeCurrent=active.filter(e=>ids(e).every(id=>papers.get(id).status==='current'))
  assert.equal(activeCurrent.length,active.length)
  const measured={revision:m.revision,scope,site:http?{nodes:http.site.nodes,edges:http.site.edges,dangling:http.site.dangling,requests:http.routesRead,bytes:http.bytes}:null,
    observatory:observatory?obs:null,trails,orderChecks,notationProbes,repeatedText:repeatedText(records,active),
    groupedByWorkId:families,connectivity:{sourceReferences:components(works,edges.filter(e=>e.status==='source-reference')),
    currentProposals:components(joined,active),currentUnion:components(joined,[...edges.filter(e=>e.status==='source-reference'&&ids(e).every(id=>papers.get(id).status==='current')), ...active])},
    perDomain,perWork,ivToVi:{totals,unitAudit}}
  console.log(phase,scope,totals,orderChecks)
  return {measured,deltaData}
}
function delta(before,after){
  const changes={}
  const changedIds=new Map()
  for(const k of Object.keys(before.deltaData)){
    const a=before.deltaData[k], b=after.deltaData[k]
    const added=[...b.keys()].filter(id=>!a.has(id))
    const removed=[...a.keys()].filter(id=>!b.has(id))
    const changed=[...a.keys()].filter(id=>b.has(id)&&a.get(id)!==b.get(id))
    if(k==='records')for(const id of changed){
      const key=name(id)
      if(!changedIds.has(key))changedIds.set(key,[])
      changedIds.get(key).push(id)
    }
    changes[k]={added,removed,changed:changed.length,changedExamples:changed.slice(0,12)}
  }
  const changedFields={}
  for(const [book,ids] of changedIds){
    const get=root=>{
      const dir=join(root,'public')
      const index=json(join(dir,'research-data/work',book+'.json'))
      return byId(index.parts.flatMap(path=>json(join(dir,path))))
    }
    const old=get(beforeRoot),next=get(process.cwd())
    for(const id of ids){
      const a=old.get(id),b=next.get(id)
      const fields=Object.keys({...a,...b}).filter(k=>!same(a[k],b[k])).sort().join(',')||'serialization only'
      const row=changedFields[fields]??={count:0,byWork:{},example:id}
      row.count++
      row.byWork[book]=(row.byWork[book]??0)+1
    }
  }
  changes.records.changedFields=changedFields
  const resources=root=>Object.keys(json(join(root,'public/research-data/manifest.json')).files)
  const oldFiles=resources(beforeRoot),newFiles=resources(process.cwd())
  changes.resources={added:newFiles.filter(f=>!oldFiles.includes(f)),removed:oldFiles.filter(f=>!newFiles.includes(f))}
  const a=before.measured,b=after.measured
  return {...changes,sourceFingerprintChanges:unique([...Object.keys(a.perWork),...Object.keys(b.perWork)])
    .filter(k=>a.perWork[k]?.fingerprint!==b.perWork[k]?.fingerprint),
    note:'Counts include contextual and historic material. Compare byKind, work, review and raw direction. Deltas use full JSON rows including status, page, facets and evidence. See BASELINE_AND_ATTRIBUTION.md for causal interpretation.'}
}
const before=await inspect(beforeRoot,'before')
if(firstOnly){
  writeFileSync(local('coverage-baseline.json'),JSON.stringify(before.measured,null,1)+'\n')
}else{
  const after=await inspect(process.cwd(),'after')
  const report={method:'Rows and endpoint counts computed independently from each release. Query coverage is a lexical co-occurrence screen only. Per-domain and per-work hyperedges are counted once per participating group. Empty kinds and statuses count as zero. See BASELINE_AND_ATTRIBUTION.md.',
    themes:Object.fromEntries(Object.entries(themes).map(([k,re])=>[k,re.map(x=>x.source)])),before:before.measured,after:after.measured,changes:delta(before,after)}
  if(!offline||prepare)writeFileSync(local('COVERAGE_BEFORE_AFTER.json'),JSON.stringify(report,null,1)+'\n')
  else console.log('Offline rehearsal only. HTTP after not checked. No release evidence saved.',after.measured.trails)
  console.log('Changes:',report.changes.records.changedFields, report.changes.proposals,
    report.changes.resources.added.length, 'new files,',report.changes.resources.removed.length, 'files removed')
}
