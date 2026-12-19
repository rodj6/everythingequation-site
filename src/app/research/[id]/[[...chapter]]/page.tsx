import { notFound } from "next/navigation"
import { researchEditions, readChapter } from "@/lib/research-editions"
import { site } from "@/config/site"
import { instrumentsForPaper } from "@/lib/observatory"
import { arithmeticPreview, arithmeticProgramme, arithmeticPublication, describePaperVCoverage, paperVIReviewHighlights } from "@/lib/arithmetic-publications"
import { jsonLdText } from "@/lib/json-ld"
import "@/app/articles/riemann-hypothesis/reader.css"
import "./reading.css"

const DYNAMIC_CHAPTER_EDITIONS = new Set(['common-arithmetic-integers'])

export const dynamic = 'force-static'
export const dynamicParams = false
export function generateStaticParams(){
 return researchEditions.flatMap(p=>{
  const chapterParams = DYNAMIC_CHAPTER_EDITIONS.has(p.id)
   ? [[]]
   : [[],...p.chapters.map(c=>[c.slug])]
  return chapterParams.map(chapter=>({id:p.id,chapter}))
 })
}
type Props={params:Promise<{id:string;chapter?:string[]}>}
async function locate({params}:Props){
 const {id,chapter=[]}=await params
 const p=researchEditions.find(p=>p.id===id)
 if(DYNAMIC_CHAPTER_EDITIONS.has(id)&&chapter.length>0)notFound()
 const c=p?.chapters.find(c=>c.slug===chapter[0])
 if(!p||chapter.length>1||chapter.length&&!c)notFound()
 return {p,c,url:p.route+(c?'/'+c.slug:'')}
}
export async function generateMetadata(props:Props){
 const {p,c,url}=await locate(props)
 const title=c?c.title+' · '+p.headline:p.title
 const arithmetic=arithmeticPublication(p.id)
 return {title,description:p.summary,alternates:{canonical:url},
  ...(arithmetic?{keywords:arithmetic.keywords,authors:[{name:p.author}],
   twitter:{card:'summary_large_image',title,description:p.summary,images:[arithmeticPreview]}}:{}),
  openGraph:{type:'article',title,description:p.summary,url,
   ...(arithmetic?{images:[arithmeticPreview],publishedTime:p.date,authors:[p.author]}:{})},other:{
  citation_title:p.title,citation_author:p.author,...(p.doi?{citation_doi:p.doi}:{}),citation_pdf_url:site.url+p.pdf,citation_publication_date:p.date}}
}
export default async function Edition(props:Props){
 const {p,c,url}=await locate(props)
 const meta=p as typeof p & {doi:string|null;identifier?:string|null;publisher?:{name:string;url?:string};reproducibilityZip?:string|null;pdfComparison?:string|null}
 const publisherName=meta.publisher?.name??(p.recordUrl.includes('hexagon')?'Hexagon':'Zenodo')
 const identifier=meta.doi??meta.identifier??null
 const reproZip=meta.reproducibilityZip??null
 const isPaperVI=p.id==='common-integral-images'
 const isPaperV=p.id==='common-arithmetic-integers'
 const paperVCov=isPaperV?describePaperVCoverage(p.chapters):null
 const i=c?p.chapters.indexOf(c):-1
 const prev=p.chapters[i-1],next=p.chapters[i+1]
 const useGroupedToc=p.chapters.length>50
 const hasPartialCompilation=p.chapters.some(ch=>ch.compiled===false)
 const groupedToc=useGroupedToc?(()=>{
  const byGroup=new Map<string, typeof p.chapters>()
  for(const ch of p.chapters){
   const g=ch.partGroup||'Chapters'
   if(!byGroup.has(g))byGroup.set(g,[])
   byGroup.get(g)!.push(ch)
  }
  return <div className="rv-toc-groups">{[...byGroup.entries()].map(([groupName,items],gi)=>{
   const liveCount=items.filter(ch=>ch.compiled!==false).length
   const openByDefault=gi<=1||items.some(ch=>ch===c)
   return <details key={groupName} className="rv-toc-group" open={openByDefault}>
    <summary><span>{groupName}</span><small>{hasPartialCompilation?`${liveCount} of ${items.length} compiled`:`${items.length} sections`}</small></summary>
    <ol className="ed-contents">{items.map(ch=><li key={ch.slug}><a aria-current={ch===c?'page':undefined} href={p.route+'/'+ch.slug}>
     <span>{ch.number||'·'}</span><span>{ch.title}{hasPartialCompilation&&<span className={'rv-status-pill '+(ch.compiled!==false?'is-live':'is-queued')}>{ch.compiled!==false?'Live':'PDF'}</span>}</span><small>p. {ch.pageStart??ch.firstPage}</small></a></li>)}</ol>
   </details>
  })}</div>
 })():null
 const toc=groupedToc??<ol className="ed-contents">{p.chapters.map(ch=><li key={ch.slug}><a aria-current={ch===c?'page':undefined} href={p.route+'/'+ch.slug}>
 <span>{ch.number||'·'}</span><span>{ch.title}</span><small>p. {ch.firstPage}</small></a></li>)}</ol>
 const arithmetic=arithmeticPublication(p.id)
 const related=arithmetic?instrumentsForPaper(p.id,c?.slug):[]
 const data=arithmetic&&!c?{'@context':'https://schema.org',...arithmetic}:{
  '@context':'https://schema.org','@type':c?'Chapter':'ScholarlyArticle',name:c?.title??p.title,
  url:site.url+url,author:{'@type':'Person',name:p.author},datePublished:p.date,
  ...(c?{isPartOf:arithmetic?{'@id':arithmetic['@id']}:site.url+p.route}:
   {sameAs:[...(meta.doi?['https://doi.org/'+meta.doi]:[]),p.recordUrl],...(identifier?{identifier}:{})})}
 return <article className="ed-reader">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdText(data)}}/>
  <nav className="ed-links" aria-label="Reading path"><a href="/articles">Articles</a><span>/</span>
  {arithmetic?<a href="/arithmetic">{arithmeticProgramme.name}</a>:<a href={'/discovery?paper='+p.id}>{p.domain}</a>}
  {c&&<><span>/</span><a href={p.route}>{p.headline}</a></>}</nav>
  <header><p className="section-label">{c?(c.number?'Section '+c.number:'Reading edition')+' · '+(i+1)+' of '+p.chapters.length:p.author+' · '+p.date}</p>
  <h1>{c?.title??p.title}</h1>
  {c?<details><summary>Contents and page references</summary>{toc}</details>:<p className="ed-summary">{p.summary}</p>}</header>
  {c?<><div className={p.tex?'ed-text':'rh-reading-body'} dangerouslySetInnerHTML={{__html:readChapter(p.id,c.slug)}}/>
  <nav className="ed-pager" aria-label="Chapters"><a href={prev?p.route+'/'+prev.slug:p.route}>← {prev?.title??'Overview'}</a>
  <a href={next?p.route+'/'+next.slug:p.route}>{next?.title??'Overview'} →</a></nav></>:<>
  <div className="ed-text">{p.introduction.map(t=><p key={t}>{t}</p>)}</div>
  {isPaperV&&paperVCov&&hasPartialCompilation&&<aside className="rv-banner" aria-label="Paper V compilation coverage">
   <p className="section-label">Main body compiled · {paperVCov.compiledCount} of {paperVCov.totalCount} reader units compiled and indexed</p>
   <p>{paperVCov.banner}</p>
   <div className="rv-pilot-strip" aria-label="Key compiled anchors">
    <a href={p.route+'/section-3#theorem-A'}>Main Theorem A (§3)</a>
    <a href={p.route+'/section-4#theorem-B'}>Main Theorem B (§4)</a>
    <a href={p.route+'/section-6#theorem-C'}>Main Theorem C (§6)</a>
    <a href={p.route+'/section-7#theorem-D'}>Main Theorem D (§7)</a>
    <a href={p.route+'/section-8#theorem-E'}>Main Theorem E (§8)</a>
    <a href={p.route+'/section-26#theorem-F'}>Main Theorem F (§26)</a>
    <a href={p.route+'/section-28#theorem-G'}>Main Theorem G (§28)</a>
    <a href={p.route+'/section-38#theorem-H'}>Main Theorem H (§38)</a>
    <a href={p.route+'/section-40'}>Conclusion (§40)</a>
    <a href={p.route+'/appendix-a235'}>Proof index (A235)</a>
   </div>
  </aside>}
  {isPaperV&&paperVCov&&!hasPartialCompilation&&<nav className="rv-pilot-strip" aria-label="Key monograph anchors">
   <a href={p.route+'/section-3#theorem-A'}>Main Theorem A (§3)</a>
   <a href={p.route+'/section-4#theorem-B'}>Main Theorem B (§4)</a>
   <a href={p.route+'/section-6#theorem-C'}>Main Theorem C (§6)</a>
   <a href={p.route+'/section-7#theorem-D'}>Main Theorem D (§7)</a>
   <a href={p.route+'/section-8#theorem-E'}>Main Theorem E (§8)</a>
   <a href={p.route+'/section-26#theorem-F'}>Main Theorem F (§26)</a>
   <a href={p.route+'/section-28#theorem-G'}>Main Theorem G (§28)</a>
   <a href={p.route+'/section-38#theorem-H'}>Main Theorem H (§38)</a>
   <a href={p.route+'/section-40'}>Conclusion (§40)</a>
   <a href={p.route+'/appendix-a235'}>Proof index (A235)</a>
   <a href={p.route+'/appendix-a236'}>Reproducibility (A236)</a>
  </nav>}
  {isPaperVI&&<aside className="edition-result" aria-label="Arguments highlighted for independent specialist review">
   <h4>Attribution and seven arguments highlighted for independent specialist review</h4>
   <p>{arithmetic?.creditText} Sutherland&apos;s checks of the original and readable Lean developments and the finite computations in Appendix D have different scopes; neither verifies these new arguments formally.</p>
   <ul className="ed-list">
    {paperVIReviewHighlights.map(item=><li key={item.href}><a href={item.href}>{item.label}</a>: {item.detail}</li>)}
   </ul>
   {meta.pdfComparison&&<p><small>{meta.pdfComparison}</small></p>}
  </aside>}
  <nav className="ed-links" aria-label="Article resources"><a className="ed-first" href={p.route+'/'+next.slug}>Read the article →</a><a href={'/discovery?paper='+p.id+'#index'}>Explore the mathematics</a></nav>
  {related.length>0&&<nav className="ed-links" aria-label="Related instruments"><a href="/arithmetic/observatory">Arithmetic Observatory →</a>
   {related.map(item=><a key={item.id} href={item.href}>{item.name}</a>)}</nav>}
  <h2>Contents</h2>{toc}
  {p.related.length>0&&<h2>Related research</h2>}
  {p.related.map(r=><p className="ed-related" key={r.url}><a href={r.url}>{r.title} ↗</a><br/>{r.reason}</p>)}
  </>}
  <footer><p className="section-label">Publication record</p><p>{p.author}. <cite>{p.title}</cite>. {p.date}{p.version?' · Version '+p.version:''}. {meta.doi?<a href={'https://doi.org/'+meta.doi}>DOI {meta.doi}</a>:<a href={p.recordUrl}>{publisherName} record{identifier?' · '+identifier:''}</a>}</p>
  <div className="ed-links"><a href={p.pdf+(c?'#page='+c.firstPage:'')}>{c?'Original PDF · p. '+c.firstPage:'Download PDF'}</a>
  {arithmetic&&<a href={'/papers/'+p.id}>Citation and downloads</a>}
  {c&&related.map(item=><a key={item.id} href={item.href}>Observatory · {item.name}</a>)}
  <a href={p.recordUrl}>View on {publisherName}</a>{p.tex&&<a href={p.tex} download={p.tex.endsWith('.zip')?true:undefined}>{p.tex.endsWith('.zip')?'LaTeX source (ZIP)':'Author’s LaTeX'}</a>}{reproZip&&<a href={reproZip} download>Reproducibility archive (ZIP)</a>}{p.supplement&&<a href={p.supplement}>Supplement</a>}
  {p.id==='quintic'&&<a href="/publications/research-editions/Quintic_References.bib">BibTeX references</a>}
  {p.id==='spherical-brst'&&<a href="/publications/research-editions/references_verified.bib">BibTeX references</a>}
  {c&&<a href={'/discovery?paper='+p.id+'&chapter='+encodeURIComponent(c.slug)+'#index'}>Records in this section</a>}
  <a href={'/discovery?paper='+p.id+'#index'}>Mathematical index</a>
  <a href={'/research-data/work/'+p.id+'.json'}>JSON</a></div>
  {arithmetic&&<p>{publisherName} preprint. {arithmetic.creditText}</p>}
  <p>Web edition adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. {p.tex?'The mathematical text follows the author’s LaTeX.':'The mathematical typesetting follows the PDF. Check extracted formula text against the typeset expressions.'}</p></footer>
 </article>
}
