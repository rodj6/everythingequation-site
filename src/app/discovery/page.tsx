import fs from 'node:fs'
import { paperVArchiveBanner, paperVCoverage } from '@/lib/arithmetic-publications'
import { instruments } from '@/lib/observatory'
import Explorer from './explorer'
import Leads from './leads'
import { domainNames, type Catalogue, type Candidate } from './model'
import './discovery.css'

export const dynamic='force-static'
export const metadata={title:'Mathematical discovery',description:'Trace a mathematical argument across publications, inspect the hypotheses and follow the proof to its source.',alternates:{canonical:'/discovery'}}
const load=(file:string)=>JSON.parse(fs.readFileSync('public/research-data/'+file+'.json','utf8'))

export default function Discovery(){
  const data:Catalogue = load('catalog')
  const proposals:Candidate[] = load('discoveries')
  // Avoid serializing entire publication metadata and source hash arrays into the client.
  const works = data.works.map(({id,title,domain,url,status,index,structures,kinds,recordCount,candidates,doi})=>
    ({id,title,domain,url,status,index,structures,kinds,recordCount,candidates,doi}))
  const leads = proposals.map(c=>({...c,evidence:c.evidence.map(({id,url,version,page,pdf,qualification})=>
    ({id,url,version,page,pdf,qualification}))}))
  const leadWorks = works.filter(w=>w.candidates>0).map(({id,title})=>({id,title})).sort((a,b)=>a.title.localeCompare(b.title,'en'))
  // Reuse the published joins. Identical wording in two papers does not merge their evidence.
  const trails:{questions:{id:string;title:string;instruments:string[]}[]} = load('trails')
  const joins = trails.questions.filter(q=>q.instruments.length).flatMap(({id,title})=>{
    const trail:{illustrations:{instrument:string;cited:string;match:string}[]} = load('trail/'+id)
    return trail.illustrations.map(item=>({id,title,instrument:item.instrument,record:item.cited,direct:item.match==='exact record'}))
  })
  const examples = instruments.map(({id,name,href,title,question,sources,scope})=>({
    name,href,question,scope,leads:joins.filter(item=>item.instrument===id),
    terms:[title,...sources.filter(s=>s.record).map(s=>s.label)].join(' '),
    records:sources.flatMap(s=>s.record?[s.record]:[]),
  }))
  const cross = leads.filter(c=>domainNames(c.domains).length>1)
  const sample = cross.find(c=>c.origin==='AI-generated')??cross[0]
  return <article className="discovery">
    <header><div>
      <p className="section-label">Research library · EverythingEquation</p>
      <h1>Mathematical discovery</h1>
      <p>Follow a result into another field. Compare the assumptions, look for a counterexample and return to the original argument.</p>
      {sample&&<div className="dc-start">
        <small>{sample.origin&&sample.origin+' · '}Proposed question</small>
        <a href={'#'+sample.id}>{sample.title} →</a>
      </div>}
    </div>
    <nav aria-label="Research resources">
      <a href="#index">Browse the index ↓</a>
      <a href="#questions">Research leads ↓</a>
      <a href="#data">Data and retrieval ↓</a>
      <a href="/arithmetic">The Arithmetic Behind the Shadows ↗</a>
      <a href="/arithmetic/observatory">Arithmetic Observatory ↗</a>
      <a href="/atlas">Reality Atlas ↗</a>
      <a href="/research-map">Research map ↗</a>
    </nav></header>
    <Explorer works={works} taxonomy={data.taxonomy} instruments={examples}/>
    <Leads proposals={leads} works={leadWorks} illustrations={examples.map(({name,href,scope,leads})=>({name,href,scope,leads}))}/>
    <section id="data">
      <p className="section-label">Open research data</p><h2>Retrieve the mathematics</h2>
      <p>Choose a question in the <a href="/research-data/trails.json">research lead index</a>. Its evidence file points to the record parts and source passages you need. The <a href="/llms-full.txt">retrieval guide</a> explains the fields. The <a href="/research-data/manifest.json">manifest</a> lists files and checksums.</p>
      <p>{paperVCoverage.uncompiledCount===0?'The arithmetic index covers all six papers, including '+paperVCoverage.totalCount+' reader units of Paper V.':'Paper V has '+paperVArchiveBanner} Individual records cover selected passages. Text extraction can split a proof or lose notation. Check the <a href="/papers/common-arithmetic-integers">Paper V PDF and source archives</a> for the complete argument.</p>
      <div className="dc-files">{Object.entries(data.counts).map(([name,n])=><a key={name} href={'/research-data/'+name+'.jsonl'}>{name}.jsonl <span>{n.toLocaleString('en-US')}</span></a>)}</div>
      <p>The <a href="/arithmetic/observatory/manifest.json">Observatory instrument index</a> connects the interactive examples to the original passages and explains the limits of each calculation.</p>
    </section>
  </article>
}
