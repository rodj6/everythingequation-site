'use client'
import { useEffect, useMemo, useState } from 'react'
import {
  domainKey, domainNames, label, leadsUrl, recordUrl, searchTerms, unique,
  type Catalogue, type Connection, type Detail, type Instrument, type Row, type WorkIndex
} from './model'

const options = (list:string[])=>unique(list).map(v=><option key={v} value={v}>{label(v)}</option>)
async function get<T,>(url:string,signal:AbortSignal):Promise<T>{
  const res = await fetch(url,{signal})
  if(!res.ok)throw Error(String(res.status))
  return res.json()
}

function Network({edges,row}:{edges:Connection[];row:Row}){
  const [filter,setFilter] = useState('all')
  const [direction,setDirection] = useState('')
  const [type,setType] = useState('')
  const view = edges.filter(e=>
    (filter==='all'||(filter==='recorded'?['source-reference','provenance'].includes(e.status):e.status===filter)) &&
    (!direction||(direction==='incoming'?e.target===row.id:e.sources.includes(row.id))) &&
    (!type||e.type===type))
  const point = (id:string)=>id===row.id?<strong key={id}>{id}</strong>:<a key={id} href={recordUrl(id)}>{id}</a>
  return <div><h3>Local graph</h3>
    <p>Arrows follow the link label. A citation records a use in the text. A proposed proof link locates an argument whose scope still needs checking.</p>
    <div className="dc-filters">
      <label>Link status<select className="dc-choice" value={filter} onChange={e=>setFilter(e.target.value)}>
        <option value="all">All links</option><option value="recorded">Citations and provenance</option>
        <option value="proposed">Proposals only</option>
        {options(edges.flatMap(e=>e.status==='proposed'?[]:[e.status]))}
      </select></label>
      <label>Direction<select value={direction} onChange={e=>setDirection(e.target.value)}>
        <option value="">Both directions</option><option value="incoming">To this record</option>
        <option value="outgoing">From this record</option>
      </select></label>
      <label>Relationship<select value={type} onChange={e=>setType(e.target.value)}>
        <option value="">All relationships</option>{options(edges.map(e=>e.type))}
      </select></label>
    </div>
    <small aria-live="polite">{view.length} of {edges.length} links</small>
    {view.map(e=><div key={e.id} className="dc-edge">
      <small>{e.target===row.id?'Incoming':'Outgoing'} · {label(e.status)}</small>
      <div className="dc-nodes"><div>{e.sources.map(point)}</div>
        <span className={e.status==='proposed'?'dc-uncertain':''}>{label(e.type)} <b aria-label="to">→</b></span>{point(e.target)}
      </div>
      {e.id.startsWith('discovery-')&&e.status==='proposed'&&
        <p><a href={'/discovery#'+e.id}>Check the proposed connection and its assumptions →</a></p>}
      <details><summary>{label(e.status)} · Evidence</summary>
        <p>{e.reason}</p>
        {e.history?.map((v,i)=><p key={i}>{v.date} · {v.status} · {v.reason}</p>)}
        {e.evidence.map(r=><div key={r.id}><a href={r.url}>{r.id} ↗</a> {r.version&&<small>{r.version}</small>}</div>)}
      </details>
    </div>)}
  </div>
}

function Passage({row,work,instruments}:{row:Row;work:WorkIndex;instruments:Instrument[]}){
  const [detail,describe] = useState<Detail>()
  const [edges,setLinks] = useState<Connection[]>()
  const [passageError,failPassage] = useState(false)
  const [graphError,failGraph] = useState(false)
  useEffect(()=>{
    const c = new AbortController()
    get<Detail[]>(work.parts[row.part],c.signal).then(items=>{
      const entry = items.find(r=>r.id===row.id)
      if(!entry)throw Error('Missing record')
      if(!c.signal.aborted)describe(entry)
    }).catch(()=>{if(!c.signal.aborted)failPassage(true)})
    // Older indexes lack per-record relation offsets. Keep the work-level fallback for those editions.
    const paths = row.relations?.map(i=>work.relations[i])??work.relations
    Promise.all(paths.map(url=>get<Connection[]>(url,c.signal))).then(sets=>{
      if(!c.signal.aborted)setLinks(sets.flat().filter(e=>e.sources.includes(row.id)||e.target===row.id))
    }).catch(()=>{if(!c.signal.aborted)failGraph(true)})
    return ()=>c.abort()
  },[row,work])
  const note = detail?.annotation, question = detail?.researchQuestion
  return <div className="dc-passage">
    <p className="section-label">{label(row.status)} · {detail?label(detail.origin)+' · '+label(detail.review):'check source'}</p>
    <p className="dc-text" tabIndex={0}>{passageError?'Could not load this record. Follow the source below.':detail?.text??'Loading the indexed passage…'}</p>
    <a href={row.url}>Read in context ↗</a>
    <div className="dc-actions">
      <a href={recordUrl(row.id)}>Link to record</a><a href={work.parts[row.part]}>Record part · JSON</a>
      {detail?.parent&&<a href={recordUrl(detail.parent)}>Parent record</a>}
    </div>
    <p><small>{row.id}{detail?.version&&' · '+detail.version}
      {row.page&&' · PDF locator p. '+row.page+' may mark the start of the section.'}</small></p>
    {row.status==='proposed'&&<p>This proposed reading needs review against the original text.</p>}
    {detail?.credit&&<p>{detail.credit}</p>}
    {instruments.map(item=><div key={item.href}>
      <p><a href={item.href}>Arithmetic Observatory · {item.name} →</a> {item.question}</p>
      {item.leads.filter(l=>l.record===row.id).map(l=><p key={l.id}>
        {l.direct?'Proposed question':'Same wording in a different paper'} · <a href={'/discovery#'+l.id}>{l.title}</a>
      </p>)}
    </div>)}
    {note&&<div><h3>Editorial reading</h3>{note.hypotheses.map(h=><p key={h}>{h}</p>)}<p>{note.conclusion}</p>
      {note.proofOutline&&<p>{note.proofOutline}</p>}{note.limitations?.map(h=><p key={h}>{h}</p>)}</div>}
    {question&&<div className="dc-question">
      <h3>Editorial analysis of the question</h3>
      <p>{question.objective}</p>
      <dl className="dc-mapping">
        <dt>Conditions</dt><dd>{question.constraints}</dd>
        <dt>Known so far</dt><dd>{question.partial}</dd>
        <dt>Obstacle</dt><dd>{question.failure}</dd>
        {question.required!==detail?.text&&<><dt>Still needed</dt><dd>{question.required}</dd></>}
      </dl>
      <p><small>{question.scope}</small></p>
    </div>}
    {graphError?<p role="alert">The graph could not be loaded. Open the source or try again.</p>
      :!edges?<p>Checking links…</p>
      :edges.length?<Network edges={edges} row={row}/>:<p>No indexed links for this record.</p>}
  </div>
}

export default function Explorer({works,taxonomy,instruments}:Pick<Catalogue,'works'|'taxonomy'>&{instruments:Instrument[]}){
  const [query,search] = useState(''), [domain,setDomain] = useState(''), [kind,setKind] = useState('')
  const [facet,setFacet] = useState(''), [archive,setArchive] = useState(false)
  const [work,open] = useState<WorkIndex>(), [record,pick] = useState(''), [focus,pin] = useState('')
  const [chapter,selectChapter] = useState(''), [status,setStatus] = useState('')
  const [error,fail] = useState(''), [cap,more] = useState(18)
  useEffect(()=>{
    const q = new URLSearchParams(location.search)
    const p = works.find(v=>v.id===q.get('paper'))
    if(!p){
      if(q.has('paper'))fail('This publication could not be found. Choose a work below.')
      return
    }
    const c = new AbortController()
    get<WorkIndex>(p.index,c.signal).then(data=>{
      if(c.signal.aborted)return
      open(data)
      const id = q.get('record'), section = q.get('chapter')
      if(id&&data.records.some(r=>r.id===id)){pick(id);pin(id)}
      else if(section&&data.chapters.some(ch=>ch.id===section))selectChapter(section)
      else if(id||section)fail('The requested passage is missing from this edition. Check its version and identifier.')
    }).catch(()=>{if(!c.signal.aborted)fail('Could not load the index. Please try the publication link.')})
    return ()=>c.abort()
  },[works])
  const section = work?.chapters.find(c=>c.id===chapter)
  const statuses = useMemo(()=>work?unique(work.records.map(r=>r.status)):[],[work])
  const matches = searchTerms(query)
  const items = works.filter(p=>(p.status==='current'||archive)&&(!domain||domainKey(domain)===domainKey(p.domain))&&
    (!kind||p.kinds.includes(kind))&&(!facet||p.structures.includes(facet))&&matches([p.title,p.doi||'',p.id,p.domain,...p.structures]))
  const rows = work?.records.filter(r=>(!kind||kind===r.kind)&&(!facet||r.structures.includes(facet))&&
    (!chapter||chapter===r.section)&&(!status||status===r.status)&&matches([r.title,r.id,r.section,...r.structures]))||[]
  // Shared links put the intended passage first. Keep source order among all other rows.
  const pinned = focus?rows.findIndex(r=>r.id===focus):-1
  if(pinned>0)rows.unshift(rows.splice(pinned,1)[0])
  const n = work?rows.length:items.length
  const examples = query.trim()&&!facet&&!kind&&!domain&&!chapter&&!status?instruments.filter(item=>
    (!work||item.records.some(id=>id.startsWith(work.id+':')))&&
    matches(['Arithmetic Observatory',item.name,item.question,item.terms,...item.records])):[]
  function clear(){
    setFacet('');setKind('');setDomain('');search('');setArchive(false);selectChapter('');setStatus('');more(18)
  }
  return <section id="index">
    <p className="section-label">{work?work.domain:'Index · '+(archive?'All editions':'Current research')}</p>
    <h2>{work?.title||'Explore the collection'}</h2>
    {work?<p><a href="/discovery#index">← All works</a> · <a href={work.url}>Read publication</a> · <a href={work.index}>Machine index</a> · {work.status}
      {work.candidates>0&&<> · <a href={leadsUrl(work.id)}>{work.candidates} research {work.candidates===1?'lead':'leads'} →</a></>}</p>
      :<p>Choose a work to inspect individual records. Filter by structure to find a topic across disciplines. Check each extracted passage against its source.</p>}
    <noscript><p>Use the <a href="/research-data/catalog.json">full catalogue</a> to find a work index, or read the <a href="#questions">research leads</a> and their source passages below. Search requires JavaScript.</p></noscript>
    {work?.coverageNote&&<p>{work.coverageNote}</p>}
    {work?.transcriptionWarning&&<p>{work.transcriptionWarning}</p>}
    {work?.pdfComparison?.startsWith('Site edition')&&<p>{work.pdfComparison} <a href={work.depositPdfUrl}>Original deposit ↗</a></p>}
    {error&&<p role="alert">{error}</p>}
    <div className="dc-filters">
      <label>Find {work?'a record':'a publication'}<input type="search" placeholder={work?'Title or identifier':'Title, DOI or discipline'} value={query} onChange={e=>search(e.target.value)}/></label>
      {work?<><label>Section<select value={chapter} onChange={e=>selectChapter(e.target.value)}><option value="">All sections</option>
        {work.chapters.map(ch=><option key={ch.id} value={ch.id}>{label(ch.id)} · {ch.title}</option>)}</select></label>
        <label>Record status<select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{options(statuses)}</select></label></>
        :<label>Discipline<select value={domain} onChange={e=>setDomain(e.target.value)}><option value="">All disciplines</option>{options(domainNames(works.map(p=>p.domain)))}</select></label>}
      <label>Structure<select value={facet} onChange={e=>setFacet(e.target.value)}><option value="">All structures</option>{options(work?.structures||Object.keys(taxonomy))}</select></label>
      <label>Record type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">All types</option>{options(work?.kinds||works.flatMap(p=>p.kinds))}</select></label>
    </div>
    {facet&&<p>{taxonomy[facet]}</p>}
    {section&&<p><a href={section.url}>{section.title} ↗</a> · <a href={'/discovery?paper='+work?.id+'&chapter='+encodeURIComponent(section.id)+'#index'}>Link to section index</a></p>}
    <div className="dc-line"><span aria-live="polite">{n} {work?'records':'works'}</span>
      {!work&&<label><input type="checkbox" checked={archive} onChange={e=>setArchive(e.target.checked)}/> Include archive</label>}
      <button onClick={clear}>Clear filters</button></div>
    {examples.length>0&&<nav aria-label="Matching interactive examples">
      <p className="section-label">Arithmetic Observatory · Interactive examples</p>
      {examples.map(item=><a key={item.href} href={item.href}>{item.name} · {item.question} →</a>)}
    </nav>}
    {!n&&!examples.length&&<p>{section&&!work?.records.some(r=>r.section===chapter)
      ?'This section has no separate records. Read the section at the link above.':'No matches. Try fewer filters or a shorter search.'}</p>}
    {work?rows.slice(0,cap).map(r=><div className="dc-row" key={r.id}>
      <button aria-expanded={record===r.id} onClick={()=>pick(record===r.id?'':r.id)}>
        <small>{r.kind} · {r.status} · {label(r.section)}</small>{r.title}</button>
      {record===r.id&&<Passage row={r} work={work} instruments={instruments.filter(item=>item.records.includes(r.id))}/>}
    </div>):items.slice(0,cap).map(p=><div className="dc-item" key={p.id}>
      <div><small>{p.domain} · {p.status}</small><h3><a href={p.url}>{p.title}</a></h3>
        {p.candidates>0&&<a href={leadsUrl(p.id)}>{p.candidates} research {p.candidates===1?'lead':'leads'} →</a>}
      </div>
      <a href={'?paper='+p.id+'#index'}>{p.recordCount} records →</a></div>)}
    {n>cap&&<button className="dc-more" onClick={()=>more(cap+30)}>Show more ↓</button>}
  </section>
}
