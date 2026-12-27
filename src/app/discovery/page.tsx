import fs from 'node:fs'
import { paperVArchiveBanner, paperVCoverage } from '@/lib/arithmetic-publications'
import { instruments } from '@/lib/observatory'
import { Spectra, UnitDirection } from '@/components/discovery-experiments'
import Explorer from './explorer'
import Leads from './leads'
import { type Sky } from './dial'
import { domainNames, workOf, type Catalogue, type Candidate, type Connection, type Instrument } from './model'
import './discovery.css'

export const dynamic='force-static'
export const metadata={title:'Mathematical discovery',description:'Trace a mathematical argument across publications, inspect the hypotheses and follow the proof to its source.',alternates:{canonical:'/discovery'}}
const load=(file:string)=>JSON.parse(fs.readFileSync('public/research-data/'+file+'.json','utf8'))


/** The recorded links between two different works, counted from the published connections. Proposals come only from the leads. */
function survey(works:{id:string}[],leads:Candidate[]):Sky{
  const at = new Map(works.map((w,i)=>[w.id,i])), found = new Map<string,Sky['links'][number]>()
  for(const line of fs.readFileSync('public/research-data/connections.jsonl','utf8').split('\n')){
    if(!line.includes('"status":"source-reference"'))continue
    const c:Connection = JSON.parse(line)
    if(c.status!=='source-reference')continue
    const to = at.get(workOf(c.target))
    for(const id of new Set(c.sources.map(workOf))){
      const from = at.get(id)
      if(from===undefined||to===undefined||from===to)continue
      const link = found.get(from+' '+to)
      if(link)link[2]++
      else found.set(from+' '+to,[from,to,1])
    }
  }
  return {links:[...found.values()],leads:leads.flatMap(c=>[...new Set(c.sources.map(workOf))].flatMap(id=>{
    const from = at.get(id), to = at.get(workOf(c.target))
    return from===undefined||to===undefined?[]:[[from,to,c.id] as Sky['leads'][number]]
  }))}
}

/** Small engraved emblems for the three parts of this page. */
const emblems = [
  'M4 9h26M4 17h40M4 25h32M4 33h40M4 41h20M50 6v38',
  'M10 34a5 5 0 1 0 .1 0M46 8a5 5 0 1 0 .1 0M14 30 42 16M31 40a3 3 0 1 0 .1 0M15 40h12',
  'M6 6h44v12H6zM6 20h44v12H6zM6 34h44v12H6zM24 12h8M24 26h8M24 40h8',
]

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
  const trails:{questions:{id:string;title:string;instruments:string[];path:string;sources:string[];target:string}[]} = load('trails')
  const joins = trails.questions.filter(q=>q.instruments.length).flatMap(({id,title})=>{
    const trail:{illustrations:{instrument:string;cited:string;match:string}[]} = load('trail/'+id)
    return trail.illustrations.map(item=>({id,title,instrument:item.instrument,record:item.cited,direct:item.match==='exact record'}))
  })
  const examples:Instrument[] = instruments.map(({id,name,href,title,question,sources,scope,research})=>({
    name,href,question,scope,research,leads:joins.filter(item=>item.instrument===id),
    terms:[title,research?.title,...(research?.exhibits.map(e=>e.label)??[]),...sources.filter(s=>s.record).map(s=>s.label)].join(' '),
    records:sources.flatMap(s=>s.record?[s.record]:[]),
  }))
  const {experiments}:{experiments:Array<{
    name:string; collection:string; url:string; question:string; scope:string
    passages:{record:string; endpoint:{title:string}}[]; questions:string[]
  }>} = load('illustrations')
  for(const {name,collection,url,scope,question,passages,questions} of experiments){
    const records=passages.map(p=>p.record)
    const trailsHere=trails.questions.filter(q=>questions.includes(q.path))
    examples.push({name,collection,href:url,scope,question,records,
      terms:passages.map(p=>p.endpoint.title).join(' '),
      leads:trailsHere.flatMap(({id,title,sources,target})=>records.filter(r=>sources.includes(r)||r===target)
        .map(record=>({id,title,record,direct:true})))})
  }
  const relatedQuestion=(href:string)=>{
    const item=examples.find(x=>x.href===href)
    const lead=leads.find(c=>[...c.sources,c.target].filter(r=>item?.records.includes(r)).length>=2)
    return lead?'#'+lead.id:undefined
  }
  const sky = survey(works,proposals)
  const cross = leads.filter(c=>domainNames(c.domains).length>1)
  const sample = cross.find(c=>c.origin==='AI-generated')??cross[0]
  const emblem = (i:number)=><svg viewBox="0 0 56 52" aria-hidden="true"><path d={emblems[i]} pathLength={1}/></svg>
  return <article className="discovery">
    <header><div className="rose-hero landing-hero">
      <p className="section-label">Research library · EverythingEquation</p>
      <h1>Mathematical discovery</h1>
      <p>Follow a result into another field. Compare the assumptions, look for a counterexample and return to the original argument.</p>
      {sample&&<div className="dc-start">
        <small>{sample.origin&&sample.origin+' · '}Proposed question</small>
        <a href={'#'+sample.id}>{sample.title} →</a>
      </div>}
    </div>
    <nav className="rose-doors" aria-label="Research resources">
      <a className="lit" href="#index">{emblem(0)}Browse the index ↓</a>
      <a className="lit" href="#questions">{emblem(1)}Research leads ↓</a>
      <a className="lit" href="#data">{emblem(2)}Data and retrieval ↓</a>
      <a className="lit" href="/arithmetic">The Arithmetic Behind the Shadows ↗</a>
      <a className="lit" href="/arithmetic/observatory">Arithmetic Observatory ↗</a>
      <a className="lit" href="/reflective">Reflective Mathematics ↗</a>
      <a className="lit" href="/atlas">Reality Atlas ↗</a>
      <a className="lit" href="/research-map">Research map ↗</a>
    </nav></header>
    <p className="dc-try"><a href="#experiments">Try two calculations ↓</a> Compare quantum returns and count the outputs of a matrix. <a href="/framework#internal-observation">Explore Shadow Theory ↗</a></p>
    <Explorer works={works} taxonomy={data.taxonomy} instruments={examples} sky={sky}/>
    <Leads proposals={leads} works={leadWorks} all={works} sky={sky} illustrations={examples.map(({name,href,scope,leads,research,collection})=>({name,href,scope,leads,research,collection}))}/>
    <section id="experiments">
      <p className="section-label">Worked comparisons</p>
      <h2>What survives a change of observation?</h2>
      <p>The first example changes the measurement on the same system. The second changes the matrix behind a fixed law. Each shows where two explanations part company.</p>
      <div className="dc-experiments">
        <Spectra question={relatedQuestion('/discovery#six-levels')}/>
        <UnitDirection question={relatedQuestion('/discovery#unit-direction')}/>
      </div>
    </section>
    <section id="data">
      <p className="section-label">Open research data</p><h2>Retrieve the mathematics</h2>
      <p>Choose a question in the <a href="/research-data/trails.json">research lead index</a>. Its evidence file points to the record parts and source passages you need. The <a href="/llms-full.txt">retrieval guide</a> explains the fields. The <a href="/research-data/manifest.json">manifest</a> lists files and checksums.</p>
      <p>{paperVCoverage.uncompiledCount===0?'The arithmetic index covers the six core papers, including '+paperVCoverage.totalCount+' reader units of Paper V.':'Paper V has '+paperVArchiveBanner} It also includes <a href="/arithmetic/two-geometries">research from Signs</a>. <a href="/discovery?paper=two-geometries#index">Trace its proofs and comparisons</a>. Individual records cover selected passages. Text extraction can split a proof or lose notation. Check the <a href="/papers/common-arithmetic-integers">Paper V PDF and source archives</a> for the complete argument.</p>
      <div className="dc-files">{Object.entries(data.counts).map(([name,n])=><a key={name} href={'/research-data/'+name+'.jsonl'}>{name}.jsonl <span>{n.toLocaleString('en-US')}</span></a>)}</div>
      <p>The <a href="/arithmetic/observatory/manifest.json">Observatory instrument index</a> connects the interactive examples to the original passages and explains the limits of each calculation. The <a href="/arithmetic/absolute-shtuka/manifest.json">index of The Absolute Shtuka</a> lists every section, qualification and source location in that <a href="/arithmetic/absolute-shtuka">interactive exhibition</a>.</p>
      <p>The <a href="/research-data/illustrations.json">illustration index</a> also lists the experiments from <a href="/framework">Shadow Theory</a>, <a href="/reflective">Reflective Mathematics</a> and <a href="#experiments">these comparisons</a>. Each entry includes source records and any proposals that use them.</p>
    </section>
  </article>
}
