'use client'
import { useEffect, useState } from 'react'
import Dial, { type Sky } from './dial'
import { domainKey, domainNames, label, recordUrl, searchTerms, unique, workOf, type Candidate, type Instrument, type Work } from './model'

const empty = { q:'', domain:'', relationship:'', leadPaper:'', direction:'', cross:false }
type Filters = typeof empty

function filterUrl(filters:Filters) {
  const params = new URLSearchParams()
  for(const [key, value] of Object.entries(filters))if(value)params.set(key, String(value))
  return '/discovery'+(params.size?'?'+params.toString():'')+'#questions'
}
function Conditions({title,items}:{title:string;items:string[]}) {
  if(!items.length)return null
  return <><h3>{title}</h3><ul>{items.map((v,i)=><li key={i}>{v}</li>)}</ul></>
}
function Argument({lead:c}: {lead:Candidate}) {
  const t = c.translation
  return <div>
    <p className="dc-reason">{c.reason}</p>
    {t&&<>
      <h3>Proposed mapping</h3>
      <dl className="dc-mapping">
        <dt>From</dt><dd>{t.sourceObject}</dd>
        <dt>To</dt><dd>{t.targetObject}</dd>
        {t.preserved&&<><dt>Preserved</dt><dd>{t.preserved}</dd></>}
        {t.lost&&<><dt>Lost</dt><dd>{t.lost}</dd></>}
        {t.operandPairs?.length&&<><dt>Symbols</dt><dd>{t.operandPairs.map(pair=>pair.join(' → ')).join(', ')}</dd></>}
      </dl>
    </>}
    {c.steps?.length&&<><h3>Steps to check</h3>
      <ol>{c.steps.map((step,i)=><li key={i}>
        <a href={recordUrl(step.source)}>{step.source}</a> → <a href={recordUrl(step.target)}>{step.target}</a>
        <br/>Offers {step.provides}. Requires {step.requires}.
      </li>)}</ol></>}
    <Conditions title="Conditions to compare" items={c.conditions}/>
    <Conditions title="Missing steps" items={c.missing}/>
    {!c.missing.length&&<p>Every indexed requirement has a possible match. Check that all assumptions hold at once.</p>}
    <Conditions title="Limits and differences" items={c.differences}/>
    <h3>Next test</h3><p>{c.next}</p>
  </div>
}

type LeadWork = Pick<Work,'id'|'title'>
type Illustration = Pick<Instrument,'name'|'href'|'scope'|'leads'|'research'|'collection'>
function Trail({lead:c,illustrations}:{lead:Candidate;illustrations:Illustration[]}) {
  const related = illustrations.filter(item=>item.leads.some(l=>l.id===c.id))
  return <div className="dc-trail">
    <h3>Trace the sources</h3>
    {c.sources.length>1&&<p>Check the sources together. Separate witnesses may not work simultaneously.</p>}
    {c.evidence.map(e=><div key={e.id}>
      <small>{c.target===e.id?'Target':'Source'}{e.version?' · '+e.version:''}</small>
      <a className="dc-record-link" href={recordUrl(e.id)}>{e.id}</a>
      <a href={e.url}>Read passage ↗</a>
      {e.pdf&&<> · <a href={e.page?e.pdf.split('#')[0]+'#page='+e.page:e.pdf}>PDF{e.page?' p. '+e.page:''}</a></>}
      {e.qualification&&<small>{e.qualification}</small>}
    </div>)}
    {related.length>0&&<div>
      <small>Interactive illustrations</small>
      {related.map(item=><div key={item.href}>
        <a href={item.href}>{item.collection??'Observatory'} · {item.name} ↗</a>
        {item.research&&c.evidence.some(e=>workOf(e.id)===item.research?.paper)&&
          <p><a href={item.research.href}>{item.research.title} · experiments ↗</a></p>}
        {item.leads.filter(l=>l.id===c.id&&!l.direct).map(l=><p key={l.record}>
          Related by wording only. The illustration cites <a href={recordUrl(l.record)}>{l.record}</a> in a different work.
        </p>)}
        <p>{item.scope}</p>
      </div>)}
    </div>}
    <div className="dc-actions"><a href={'/discovery#'+c.id}>Permanent link</a>
      <a href={'/research-data/trail/'+c.id+'.json'}>Evidence JSON</a></div>
  </div>
}

export default function Leads({proposals,works,illustrations,all,sky}:{
  proposals:Candidate[]; works:LeadWork[]; illustrations:Illustration[]; all:Work[]; sky:Sky
}) {
  const [filters,set] = useState<Filters>(empty)
  const {q,domain,relationship,leadPaper,direction,cross} = filters
  const matches = searchTerms(q)
  const domains = domainNames(proposals.flatMap(c=>c.domains))
  const types = unique(proposals.map(c=>c.type))
  const titles = new Map(works.map(w=>[w.id,w.title]))
  const results = proposals.filter(c=>{
    const involved = c.evidence.some(e=>workOf(e.id)===leadPaper)
    return (!leadPaper || (involved &&
      (direction==='outgoing'?c.sources.some(id=>workOf(id)===leadPaper)
        :direction==='incoming'?workOf(c.target)===leadPaper:true))) &&
      (!cross||domainNames(c.domains).length>1) &&
      (!domain||c.domains.some(d=>domainKey(d)===domainKey(domain))) &&
      (!relationship||relationship===c.type) &&
      matches([c.id,c.title,c.type,c.origin||'',c.method,c.reason,c.next,...c.conditions,...c.missing,
        ...c.differences,...c.structures,...c.domains,...c.evidence.flatMap(e=>[e.id,titles.get(workOf(e.id))||'']),
        ...Object.values(c.translation||{}).map(String)])
  })
  useEffect(()=>{
    const params = new URLSearchParams(location.search)
    const value = (key:string)=>params.get(key)||''
    const direction = value('direction')
    const domain = domainNames(proposals.flatMap(c=>c.domains)).find(d=>domainKey(d)===domainKey(value('domain')))
    if(location.hash==='#questions')set({
      q:value('q'),domain:domain||'',relationship:value('relationship'),leadPaper:value('leadPaper'),
      direction:['incoming','outgoing'].includes(direction)?direction:'',cross:value('cross')==='true'
    })
    // Native disclosure remains usable without scripting. Bring a shared lead into view after hydration.
    function reveal() {
      const id = location.hash.slice(1)
      if(!proposals.some(c=>c.id===id))return
      set(empty)
      requestAnimationFrame(()=>{
        const lead = document.getElementById(id)
        if(!(lead instanceof HTMLDetailsElement))return
        lead.open = true
        lead.querySelector('summary')?.focus({preventScroll:true})
        lead.scrollIntoView({block:'start'})
      })
    }
    reveal()
    addEventListener('hashchange',reveal)
    return ()=>removeEventListener('hashchange',reveal)
  },[proposals])
  const change = (updates:Partial<Filters>)=>set({...filters,...updates})
  return <section id="questions">
    <p className="section-label">Proposed connections · Awaiting review</p>
    <h2>Research leads</h2>
    <p>These questions suggest how one result might help with another. A direction identifies the source and target of a comparison. Each proposed step still needs a mathematical argument.</p>
    <div className={leadPaper?'rose-console is-four':'rose-console'}><div className="dc-filters dc-lead-filters">
      <label>Search leads<input type="search" placeholder="Question, condition or record" value={q} onChange={e=>change({q:e.target.value})}/></label>
      <label>Discipline<select value={domain} onChange={e=>change({domain:e.target.value})}><option value="">All disciplines</option>
        {domains.map(v=><option key={v}>{v}</option>)}</select></label>
      <label>Relationship<select value={relationship} onChange={e=>change({relationship:e.target.value})}><option value="">All relationships</option>
        {types.map(v=><option key={v} value={v}>{label(v)}</option>)}</select></label>
      <label>Work<select value={leadPaper} onChange={e=>change({leadPaper:e.target.value,direction:''})}><option value="">All works with leads</option>
        {works.map(w=><option key={w.id} value={w.id}>{w.title}</option>)}</select></label>
      {leadPaper&&<label>Direction<select value={direction} onChange={e=>change({direction:e.target.value})}>
        <option value="">Either direction</option><option value="incoming">To this work</option><option value="outgoing">From this work</option></select></label>}
    </div>
    <div className="dc-line dc-lead-controls">
      <span aria-live="polite">{results.length} of {proposals.length} leads</span>
      <label><input type="checkbox" checked={cross} onChange={e=>change({cross:e.target.checked})}/> Cross-disciplinary only</label>
      <a href={filterUrl(filters)}>Link to these filters</a>
      <button onClick={()=>set(empty)}>Clear filters</button>
    </div></div>
    <div className="rose-desk"><div>
    {leadPaper&&<p>{titles.get(leadPaper) || 'This work has no active leads.'}</p>}
    {!results.length&&<p>No active lead matches all of these filters.</p>}
    {results.map(c=><details key={c.id} id={c.id} className="dc-lead">
      <summary>{c.title}<small>{domainNames(c.domains).join(' · ')} / {label(c.type)}</small></summary>
      <p className="dc-status">{c.status} · {c.review} · {c.origin&&c.origin+' · '}{c.method}</p>
      <div className="dc-argument"><Argument lead={c}/><Trail lead={c} illustrations={illustrations}/></div>
    </details>)}
    </div><Dial works={all} sky={sky} view="leads" lit={results.map(c=>c.id)}/></div>
  </section>
}
