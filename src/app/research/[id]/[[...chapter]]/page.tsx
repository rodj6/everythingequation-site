import { notFound } from "next/navigation"
import { researchEditions, readChapter } from "@/lib/research-editions"
import { site } from "@/config/site"
import { arithmeticPreview, arithmeticProgramme, arithmeticPublication } from "@/lib/arithmetic-publications"
import { jsonLdText } from "@/lib/json-ld"
import "@/app/articles/riemann-hypothesis/reader.css"
import "./reading.css"

export const dynamic = 'force-static'
export const dynamicParams = false
export function generateStaticParams(){
 return researchEditions.flatMap(p=>[[],...p.chapters.map(c=>[c.slug])].map(chapter=>({id:p.id,chapter})))
}
type Props={params:Promise<{id:string;chapter?:string[]}>}
async function locate({params}:Props){
 const {id,chapter=[]}=await params
 const p=researchEditions.find(p=>p.id===id)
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
  citation_title:p.title,citation_author:p.author,citation_doi:p.doi,citation_pdf_url:site.url+p.pdf,citation_publication_date:p.date}}
}
export default async function Edition(props:Props){
 const {p,c,url}=await locate(props)
 const i=c?p.chapters.indexOf(c):-1
 const prev=p.chapters[i-1],next=p.chapters[i+1]
 const toc=<ol className="ed-contents">{p.chapters.map(ch=><li key={ch.slug}><a aria-current={ch===c?'page':undefined} href={p.route+'/'+ch.slug}>
 <span>{ch.number||'·'}</span><span>{ch.title}</span><small>p. {ch.firstPage}</small></a></li>)}</ol>
 const arithmetic=arithmeticPublication(p.id)
 const data=arithmetic&&!c?{'@context':'https://schema.org',...arithmetic}:{
  '@context':'https://schema.org','@type':c?'Chapter':'ScholarlyArticle',name:c?.title??p.title,
  url:site.url+url,author:{'@type':'Person',name:p.author},datePublished:p.date,
  ...(c?{isPartOf:arithmetic?{'@id':arithmetic['@id']}:site.url+p.route}:
   {sameAs:'https://doi.org/'+p.doi,identifier:p.doi})}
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
  <nav className="ed-links" aria-label="Article resources"><a className="ed-first" href={p.route+'/'+next.slug}>Read the article →</a><a href={'/discovery?paper='+p.id}>Explore the mathematics</a></nav>
  <h2>Contents</h2>{toc}
  {p.related.length>0&&<h2>Related research</h2>}
  {p.related.map(r=><p className="ed-related" key={r.url}><a href={r.url}>{r.title} ↗</a><br/>{r.reason}</p>)}
  </>}
  <footer><p className="section-label">Publication record</p><p>{p.author}. <cite>{p.title}</cite>. {p.date}{p.version?' · Version '+p.version:''}. <a href={'https://doi.org/'+p.doi}>DOI {p.doi}</a></p>
  <div className="ed-links"><a href={p.pdf+(c?'#page='+c.firstPage:'')}>{c?'Original PDF · p. '+c.firstPage:'Download PDF'}</a>
  {arithmetic&&<a href={'/papers/'+p.id}>Citation and downloads</a>}
  <a href={p.recordUrl}>Zenodo</a>{p.tex&&<a href={p.tex}>Author’s LaTeX</a>}{p.supplement&&<a href={p.supplement}>Supplement</a>}
  {p.id==='quintic'&&<a href="/publications/research-editions/Quintic_References.bib">BibTeX references</a>}
  {p.id==='spherical-brst'&&<a href="/publications/research-editions/references_verified.bib">BibTeX references</a>}
  <a href={'/discovery?paper='+p.id+'#index'}>Mathematical index</a>
  <a href={'/research-data/work/'+p.id+'.json'}>JSON</a></div>
  {arithmetic&&<p>Research preprint. {arithmetic.creditText}</p>}
  <p>Web edition adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. {p.tex?'The mathematical text follows the author’s LaTeX.':'The mathematical typesetting follows the PDF. Check extracted formula text against the typeset expressions.'}</p></footer>
 </article>
}
