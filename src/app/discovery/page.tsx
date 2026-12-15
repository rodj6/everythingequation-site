import fs from 'node:fs'
import Explorer, { type Catalogue, type Candidate } from './explorer'
import './discovery.css'
export const dynamic='force-static'
export const metadata={title:'Mathematical discovery',description:'Trace a mathematical argument across publications, inspect the hypotheses and follow the proof to its source.',alternates:{canonical:'/discovery'}}
const load=(file:string)=>JSON.parse(fs.readFileSync('public/research-data/'+file+'.json','utf8'))
export default function Discovery(){
 const data:Catalogue=load('catalog')
 const proposals:Candidate[]=load('discoveries')
 return <article className="discovery">
  <header><div><p className="section-label">Research library · EverythingEquation</p>
  <h1>Mathematical discovery</h1>
  <p>Start with a structure, a result or an open question. Follow the argument into another field and see exactly which assumptions travel with it.</p></div>
  <nav aria-label="Research resources"><a href="#index">Browse the index ↓</a><a href="#questions">Research leads ↓</a><a href="#data">Data and retrieval ↓</a><a href="/arithmetic">The Arithmetic Behind the Shadows ↗</a><a href="/atlas">Reality Atlas ↗</a><a href="/research-map">Research map ↗</a></nav></header>
  <Explorer {...data}/>
  <section id="questions"><p className="section-label">Proposed connections · Awaiting review</p><h2>Research leads</h2>
  <p>These comparisons suggest questions to test. A shared structure alone establishes neither an implication nor an equivalence. Check the domains, constants and exceptional cases in both sources.</p>
  {proposals.map(c=><details key={c.id} id={c.id}><summary>{c.title}</summary>
   <div className="dc-argument"><div><p>{c.reason}</p>
    {([['Conditions to compare',c.conditions],['Missing steps',c.missing],['Differences',c.differences]] as const).map(([title,items])=>items?.length?<div key={title}><h3>{title}</h3>{items.map((v,i)=><p key={i}>{typeof v==='string'?v:JSON.stringify(v)}</p>)}</div>:null)}
    <h3>Next test</h3><p>{c.next}</p></div>
    <div><h3>Trace the sources</h3>{c.evidence.map(e=><div key={e.id}><a href={'/discovery?paper='+e.paper+'&record='+encodeURIComponent(e.id)+'#index'}>{e.id}</a><br/><a href={e.url}>Read passage ↗</a></div>)}</div></div></details>)}
  </section>
  <section id="data"><p className="section-label">Open research data</p><h2>Retrieve the mathematics</h2>
   <p>For a small context window, begin with the <a href="/llms-full.txt">retrieval guide</a>. The <a href="/research-data/manifest.json">manifest</a> lists files and checksums. Text extraction can split a proof or lose notation. Cite the linked publication and the exact version you checked.</p>
   <div className="dc-files">{Object.entries(data.counts).map(([name,n])=><a key={name} href={'/research-data/'+name+'.jsonl'}>{name}.jsonl <span>{n.toLocaleString('en-US')}</span></a>)}</div>
  </section>
 </article>
}
