import {notFound} from "next/navigation"
import katex from "katex"
import {instruments} from "@/lib/observatory"
import {guides} from "../guide"
import {base, Identity, metadataFor, ObservatoryResearch, plates, Prints} from "../exhibits"
import Instrument from "../instrument"

type Props = {params:Promise<{instrument:string}>}
export const dynamicParams=false
export function generateStaticParams() { return guides.map(g=>({instrument:g.slug})) }
async function getIndex({params}:Props) {
  const {instrument}=await params
  const index=guides.findIndex(g=>g.slug===instrument)
  if(index<0)notFound()
  return index
}
export async function generateMetadata(props:Props) {return metadataFor(await getIndex(props))}

function sourceLinks(sources:(typeof instruments)[number]["sources"]) {
  return sources.map(s=><li key={s.href}>
    <a href={s.href}>{s.label} ↗</a>
    {s.paper&&s.page&&<a className="ao-record" href={s.pdf}>Paper PDF · p. {s.page} ↗</a>}
    {s.record&&<a className="ao-record" href={"/discovery?paper="+s.paper+"&record="+encodeURIComponent(s.record)+"#index"}>Discovery record ↗</a>}
  </li>)
}

export default async function ObservatoryInstrument(props:Props) {
  const index=await getIndex(props)
  const guide=guides[index]
  const sources=instruments[index].sources
  const links=guides.map(g=>({name:g.name,href:base+"/"+g.slug}))
  const examples=plates.filter(p=>p.state.scene===index)
  const formula=katex.renderToString(guide.formula,{displayMode:true,throwOnError:true,trust:false})
  const next=guides[index+1]
  return <>
    <Identity index={index}/>
    <Instrument key={guide.slug} index={index} links={links} exhibits={examples}
      poster={"/observatory/"+examples[0].id+".webp"} description={examples[0].label+". "+guide.intro}/>
    {guide.research&&<ObservatoryResearch slug={guide.slug}/>}
    <section id="reading" className="ao-section">
      <div className="ao-kicker">Reading the instrument · {guide.name}</div>
      <h2>{guide.question}</h2>
      <div className="ao-notes">
        <div>
          <p>{guide.intro}</p>
          <h3>Try it</h3><p>{guide.tryIt}</p>
          <h3>What changes</h3><p>{guide.insight}</p>
          <div className="ao-equation" tabIndex={0} role="region" aria-label="Mathematical construction" dangerouslySetInnerHTML={{__html:formula}}/>
          <p>{guide.notation}</p>
          <h3>What this example establishes</h3><p>{guide.scope}</p>
        </div>
        <aside id="sources">
          <h3>Follow the mathematics</h3>
          <ul>{sourceLinks(sources.filter(s=>!s.paper || s.paper!==guide.research?.paper))}
          <li><a href={"/observatory/Field_Guide.pdf#page="+guide.guidePage}>Field Guide · p. {guide.guidePage} ↗</a></li>
          {guide.lab&&<li><a href={guide.lab.href}>Introductory experiment · {guide.lab.label} ↗</a></li>}</ul>
          {guide.research&&<details>
            <summary>Sources in the Observatory paper</summary>
            <ul>{sourceLinks(sources.filter(s=>s.paper===guide.research?.paper))}</ul>
          </details>}
          <p>Chapter links open the reading editions. PDF links use physical pages. The Field Guide describes the original desktop controls.</p>
        </aside>
      </div>
    </section>
    <section className="ao-section"><h3>Open a saved measurement</h3><Prints items={examples}/></section>
    <nav aria-label="Continue exploring" className="ao-end">
      <a href={base+"#instruments"}>← All instruments</a>
      {next?<a href={base+"/"+next.slug}>Next · {next.name} →</a>:<a href="/arithmetic">The arithmetic programme →</a>}
    </nav>
  </>
}
