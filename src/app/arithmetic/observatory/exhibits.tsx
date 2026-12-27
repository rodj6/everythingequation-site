import type {Metadata} from "next"
import {site} from "@/config/site"
import {jsonLdText} from "@/lib/json-ld"
import {guides} from "./guide"
import views from "./views.json"

export const base = "/arithmetic/observatory"
export const collection = "Arithmetic Observatory"
const labels = [
  "The 16 divisors of 210", "13 and 29 split at depth five", "Six binary digits of 13 + 29",
  "Two lifts of one matrix", "The first 180 of 360", "Two slopes on the same disk",
  "What motion keeps", "The places of 2/5", "Two cuts at zero", "The XOR tripod",
  "Nine turns at 3", "One angle, two denominators", "Two velocities, three primes",
  "The dual of the power pair", "The walk from 12 to 31", "Two probes for 1478",
  "Four classes at 210", "The obstruction at 330", "One prime falls out of 1 + 3",
  "Two sets of eight triples", "The first matched cut",
]
export const plates = Object.entries(views).map(([file,record],i) => ({
  ...record, id:file.slice(0,2), file, label:labels[i],
  href:base+"/"+guides[record.state.scene].slug+"?plate="+file.slice(0,2)
}))
export function metadataFor(index?:number):Metadata {
  const g=index===undefined?null:guides[index]
  const title=g?g.name+" · "+collection:collection
  const description=g?g.question+" "+g.intro:
    "Follow one integer through ten instruments, six core papers and Jeremy Rodgers’ research on sign classes arising from the Arithmetic Observatory."
  const url=base+(g?"/"+g.slug:"")
  const image=g?"/observatory/plates/"+plates.find(p=>p.state.scene===index)!.file+".png":"/observatory/lattice.webp"
  return {
    title,description,alternates:{canonical:url},
    openGraph:{type:"website",title,description,url,siteName:site.name,images:[{url:image,alt:g?.title??collection}]},
    twitter:{card:"summary_large_image",title,description,images:[image]},
  }
}
export function Identity({index}:{index?:number}) {
  const g=index===undefined?null:guides[index]
  const url=site.url+base
  const here=g?url+"/"+g.slug:url
  const crumbs=[["Home",site.url],["Arithmetic",site.url+"/arithmetic"],[collection,url]]
  if(g)crumbs.push([g.name,here])
  const graph=[
    {"@type":"BreadcrumbList",itemListElement:crumbs.map(([name,item],i)=>({"@type":"ListItem",position:i+1,name,item}))},
    g?{"@type":"LearningResource",name:g.name+" · "+collection,url:here,
       isPartOf:{"@id":url},description:g.intro,learningResourceType:"Interactive example",
       citation:g.sources.map(s=>site.url+s.href),
       ...(g.research&&{subjectOf:{"@type":"ScholarlyArticle",name:g.research.title,url:site.url+"/research/"+g.research.paper},
         hasPart:g.research.exhibits.map(e=>({"@type":"LearningResource",name:e.label,url:site.url+e.href}))})}:
      {"@type":"CollectionPage","@id":url,url,name:collection,hasPart:guides.map(x=>({
        "@type":"LearningResource",name:x.name,url:url+"/"+x.slug,description:x.question
      }))},
  ]
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdText({"@context":"https://schema.org","@graph":graph})}}/>
    <nav className="ao-trail" aria-label="Breadcrumb">
      <a href="/arithmetic">Arithmetic</a><span>/</span>
      {g?<><a href={base}>Observatory</a><span>/</span><h1>{g.name}</h1></>:<span>Observatory</span>}
      <div className="ao-jumps">
        {g?<><a href="#reading">How it works</a>{g.research&&<a href="#research">Research</a>}<a href="#sources">Sources</a></>:
          <>{["Instruments","Research","Tour","Plates","Books"].map(t=><a key={t} href={"#"+t.toLowerCase()}>{t}</a>)}</>}
      </div>
    </nav>
  </>
}

export function ObservatoryResearch({slug}:{slug?:string}) {
  const entries = guides.filter(g=>g.research && (!slug || slug===g.slug))
  if (!entries.length) return null
  return <section id="research" className="ao-section">
    <div className="ao-kicker">Arithmetic Observatory Research</div>
    {entries.map(g=>{
      const publication = g.research!
      return <div key={publication.paper}>
        <h2><a href={publication.href}>{publication.title} ↗</a></h2>
        {g.slug==="signs"&&<p className="ao-lead">The <a href={base+"/signs"}>Signs</a> instrument
          and <a href="/observatory/Research_Findings.pdf#page=5">the original four-point test</a> led to a question.
          What if we change the way we measure length, while keeping every overlap?
          At 2310 the same eight classes give a Euclidean simplex for one choice and an impossible Euclidean fit for the other.</p>}
        <div className="ao-launch">
          <a href={"/research/"+publication.paper}>Read the paper →</a>
          {publication.exhibits.map(e=><a key={e.href} href={e.href}>{e.label} ↗</a>)}
        </div>
      </div>
    })}
  </section>
}

export function Prints({items}:{items:typeof plates}) {
  return <div className="ao-prints">{items.map(({id,file,label,href})=>
    <figure key={id}>
      <a href={href}>
        <img loading="lazy" src={"/observatory/"+id+".webp"} width="660" height="495" alt=""/>
        <span><b>{id}</b> {label} →</span>
      </a>
      <figcaption><a href={"/observatory/plates/"+file+".png"}>Original PNG ↗</a></figcaption>
    </figure>)}</div>
}
