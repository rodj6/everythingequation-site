import papers from "@content/research-editions/catalog.json"
import Face from "@/components/face"

export default function ResearchShelf({domain}:{domain?:string}) {
 const list=papers.filter(p=>!domain||p.domain===domain)
 return <section className="shelf my-10 border-y border-edge py-8" aria-label="Mathematical discovery">
  <div className="flex flex-wrap items-baseline justify-between gap-3">
   <p className="section-label">{domain||"Mathematical discovery"} · {list.length} reading editions</p>
   <a className="text-glow" href="/discovery">Explore the mathematical index →</a>
  </div>
  {!domain&&<h2 className="mt-4 max-w-3xl font-serif text-3xl sm:text-4xl">What can the observations determine?</h2>}
  <div className="shelf-list mt-5 grid gap-x-8 sm:grid-cols-2">
    {list.map(p=><a href={'/research/'+p.id} className="group border-t border-edge py-4" key={p.id}>
     {!domain&&<span className="text-sm text-mute">{p.domain}</span>}
     <span className="block font-serif text-xl text-glow group-hover:underline">{p.headline} ↗</span>
     {domain&&<span className="mt-2 block text-mute">{p.summary}</span>}
     <Face href={"/research/"+p.id}/>
    </a>)}
  </div>
 </section>
}
