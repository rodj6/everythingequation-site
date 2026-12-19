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
    "Follow one integer through ten interactive instruments. Compare prime returns, integral images and arithmetic motion with Jeremy Rodgers’ six arithmetic papers."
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
       citation:g.sources.map(s=>site.url+s.href)}:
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
        {g?<><a href="#reading">How it works</a><a href="#sources">Sources</a></>:
          <>{["Instruments","Tour","Plates","Books"].map(t=><a key={t} href={"#"+t.toLowerCase()}>{t}</a>)}</>}
      </div>
    </nav>
  </>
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
