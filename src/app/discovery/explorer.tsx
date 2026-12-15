'use client'
import {useState,useEffect} from 'react'
type Work={id:string;title:string;domain:string;url:string;status:string;index:string;structures:string[];kinds:string[];recordCount:number;chapterCount:number;doi?:string;extraction:string;pdfComparison?:string;depositPdfUrl?:string;transcriptionWarning?:string}
type Row={id:string;kind:string;title:string;url:string;part:number;status:string;page?:number;structures:string[];text?:string;annotation?:{hypotheses:string[];conclusion:string;proofOutline?:string;limitations?:string[]}}
type WorkIndex=Work&{parts:string[];records:Row[];relations:string[]}
export type Candidate={id:string;title:string;type:string;sources:string[];target:string;reason:string;conditions:string[];missing:string[];differences:string[];next:string;status:string;evidence:{id:string;paper:string;url:string}[]}
export type Catalogue={works:Work[];taxonomy:Record<string,string>;counts:Record<string,number>}
const label=(s:string)=>s.replaceAll('-',' ')
const options=(list:string[])=>[...new Set(list)].sort().map(v=><option key={v} value={v}>{label(v)}</option>)
async function get<T,>(url:string,signal:AbortSignal):Promise<T>{
 const res=await fetch(url,{signal})
 if(!res.ok)throw Error(String(res.status))
 return res.json()
}
function Network({edges,row}:{edges:Candidate[];row:Row}){
 const [filter,setFilter]=useState('all')
 const view=edges.filter(e=>filter==='all'||(filter==='recorded'?['source-reference','provenance'].includes(e.status):e.status===filter))
 const point=(id:string)=>id===row.id?<strong key={id}>{id}</strong>:<a key={id} href={'?paper='+id.split(':')[0]+'&record='+encodeURIComponent(id)+'#index'}>{id}</a>
 return <div><h3>Local graph</h3>
 <label>Show <select className="dc-choice" value={filter} onChange={e=>setFilter(e.target.value)}>
  <option value="all">All links</option><option value="recorded">Citations and provenance</option><option value="proposed">Proposals only</option>
 </select></label>
 {view.length===0&&<p>No matching links.</p>}
 {view.map(e=><div key={e.id} className="dc-edge"><small>{label(e.status)}</small>
  <div className="dc-nodes"><div>{e.sources.map(point)}</div>
  <span className={e.status==='proposed'?'dc-uncertain':''}>{label(e.type)} <b aria-label="to">→</b></span>{point(e.target)}</div>
  <details><summary>{e.status} · Evidence</summary><p>{e.reason}</p>
  {e.evidence.map(r=><div key={r.id}><a href={r.url}>{r.id} ↗</a></div>)}</details>
 </div>)}</div>
}
function Passage({row,work}:{row:Row;work:WorkIndex}){
 const [detail,describe]=useState<Row>()
 const [text,show]=useState('Loading the source passage…'),[edges,setLinks]=useState<Candidate[]>([])
 useEffect(()=>{
  const c=new AbortController()
  get<Row[]>(work.parts[row.part],c.signal).then(items=>{const entry=items.find(r=>r.id===row.id);describe(entry);show(entry?.text||'See the original passage.')}).catch(()=>{if(!c.signal.aborted)show('Could not read the index. Follow the source link below.')})
  Promise.all(work.relations.map(u=>get<Candidate[]>(u,c.signal))).then(sets=>setLinks(sets.flat().filter(e=>e.sources.includes(row.id)||e.target===row.id))).catch(()=>{if(!c.signal.aborted)show('Could not load connections. Open the source below.')})
  return ()=>c.abort()
 },[row,work])
 return <div className="dc-passage"><p className="section-label">{row.status} · check source</p>
 <p>{text}</p><a href={row.url}>Read in context{row.page?' · p. '+row.page:''} ↗</a>
 {detail?.annotation&&<div><h3>Editorial reading</h3>{detail.annotation.hypotheses.map(h=><p key={h}>{h}</p>)}<p>{detail.annotation.conclusion}</p><p>{detail.annotation.proofOutline}</p>{detail.annotation.limitations?.map(h=><p key={h}>{h}</p>)}</div>}
 {edges.length>0&&<Network edges={edges} row={row}/>}</div>
}
export default function Explorer({works,taxonomy}:Catalogue){
 const [query,search]=useState(''),[domain,setDomain]=useState(''),[kind,setKind]=useState(''),[facet,setFacet]=useState(''),[archive,setArchive]=useState(false)
 const [work,open]=useState<WorkIndex>(),[record,pick]=useState(''),[focus,pin]=useState(''),[error,fail]=useState(''),[cap,more]=useState(18)
 useEffect(()=>{
  const q=new URLSearchParams(location.search)
  const p=works.find(v=>v.id===q.get('paper'))
  if(!p)return
  const c=new AbortController()
  get<WorkIndex>(p.index,c.signal).then(data=>{open(data);pick(q.get('record')||'');pin(q.get('record')||'')}).catch(()=>{if(!c.signal.aborted)fail('Could not load the index. Please try the publication link.')})
  return ()=>c.abort()
 },[works])
 const matches=(s:string)=>query.toLowerCase().trim().split(/\s+/).every(q=>s.toLowerCase().includes(q))
 const items=works.filter(p=>(p.status==='current'||archive)&&(!domain||domain===p.domain)&&(!kind||p.kinds.includes(kind))&&(!facet||p.structures.includes(facet))&&matches([p.title,p.doi,p.id,p.domain,...p.structures].join(' ')))
 const rows=work?.records.filter(r=>(!kind||kind===r.kind)&&(!facet||r.structures.includes(facet))&&matches([r.title,r.id,...r.structures].join(' '))).sort((a,b)=>Number(b.id===focus)-Number(a.id===focus))||[]
 const n=work?rows.length:items.length
 return <section id="index">
  <p className="section-label">{work?work.domain:'Index · Current research'}</p>
  <h2>{work?.title||'Explore the collection'}</h2>
  {work?<p><a href="/discovery#index">← All works</a> · <a href={work.url}>Read publication</a> · <a href={work.index}>Machine index</a> · {work.status}</p>:<p>Choose a work to inspect individual records. The filters below show where a structure occurs. Automatically identified passages require review against the source.</p>}
  {work?.transcriptionWarning&&<p>{work.transcriptionWarning}</p>}
  {work?.pdfComparison?.startsWith('Site edition')&&<p>{work.pdfComparison} <a href={work.depositPdfUrl}>Original deposit ↗</a></p>}
  {error&&<p role="alert">{error}</p>}
  <div className="dc-filters">
   <label>Find {work?'a record':'a publication'}<input type="search" placeholder={work?'Title or identifier':'Title, DOI or discipline'} value={query} onChange={e=>search(e.target.value)}/></label>
   {!work&&<label>Discipline<select value={domain} onChange={e=>setDomain(e.target.value)}><option value="">All disciplines</option>{options(works.map(p=>p.domain))}</select></label>}
   <label>Structure<select value={facet} onChange={e=>setFacet(e.target.value)}><option value="">All structures</option>{options(work?.structures||Object.keys(taxonomy))}</select></label>
   <label>Record type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="">All types</option>{options(work?.kinds||works.flatMap(p=>p.kinds))}</select></label>
  </div>
  {facet&&<p>{taxonomy[facet]}</p>}
  <div className="dc-line"><span aria-live="polite">{n} {work?'records':'works'}</span>
  {!work&&<label><input type="checkbox" checked={archive} onChange={e=>setArchive(e.target.checked)}/> Include archive</label>}
  <button onClick={()=>{setFacet('');setKind('');setDomain('');search('');setArchive(false);more(18)}}>Clear filters</button></div>
  {work?rows.slice(0,cap).map(r=><div className="dc-row" key={r.id}><button aria-expanded={record===r.id} onClick={()=>pick(record===r.id?'':r.id)}><small>{r.kind} · {r.status}</small>{r.title}</button>
  {record===r.id&&<Passage row={r} work={work}/>}</div>):items.slice(0,cap).map(p=><div className="dc-item" key={p.id}><div><small>{p.domain} · {p.status}</small><h3><a href={p.url}>{p.title}</a></h3></div>
  <a href={'?paper='+p.id+'#index'}>{p.recordCount} records →</a></div>)}
  {n>cap&&<button className="dc-more" onClick={()=>more(cap+30)}>Show more ↓</button>}
 </section>
}
