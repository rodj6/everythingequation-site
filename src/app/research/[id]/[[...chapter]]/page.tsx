import { notFound } from "next/navigation"
import { researchEditions, readChapter } from "@/lib/research-editions"
import { readingGuide } from "@/lib/reading-guide"
import { site } from "@/config/site"
import { instrumentsForPaper, publicationPath } from "@/lib/observatory"
import { arithmeticPublication, describePaperVCoverage, paperVIReviewHighlights, publicationProgramme } from "@/lib/arithmetic-publications"
import { jsonLdText } from "@/lib/json-ld"
import { shtukaPath, shtukaSources, shtukaTitle, works as shtukaWorks } from "@/lib/absolute-shtuka"
import "@/app/articles/riemann-hypothesis/reader.css"
import "./reading.css"

const DYNAMIC_CHAPTER_EDITIONS = new Set(['common-arithmetic-integers','reflective-mathematics'])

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
 const {preview}=publicationProgramme(p.id)
 return {title,description:p.summary,alternates:{canonical:url},
  ...(arithmetic?{keywords:arithmetic.keywords,authors:[{name:p.author}],
   twitter:{card:'summary_large_image',title,description:p.summary,images:[preview]}}:{}),
  openGraph:{type:'article',title,description:p.summary,url,
   ...(arithmetic?{images:[preview],publishedTime:p.date,authors:[p.author]}:{})},other:{
  citation_title:p.title,citation_author:p.author,...(p.doi?{citation_doi:p.doi}:{}),citation_pdf_url:site.url+p.pdf,
  ...(p.dateKind==='web-edition'?{}:{citation_publication_date:p.date})}}
}
export default async function Edition(props:Props){
 const {p,c,url}=await locate(props)
 const meta=p as typeof p & {doi:string|null;identifier?:string|null;publisher?:{name:string;url?:string};reproducibilityZip?:string|null;pdfComparison?:string|null}
 const publisherName=meta.publisher?.name??(p.recordUrl.includes('hexagon')?'Hexagon':'Zenodo')
 const identifier=meta.doi??meta.identifier??null
 const reproZip=meta.reproducibilityZip??null
 const programme=publicationProgramme(p.id)
 // A web edition typeset from a PDF uses the same semantic blocks as a TeX edition.
 const transcribed=(p as {extraction?:string}).extraction==='pdf-math-transcription'
 const guide=c?readingGuide(p.id,c.slug):''
 const sounding=p.id==='sounding-the-source'
 const bridge=p.id==='arithmetic-spectral-bridge'
 const heat=p.id==='heat-ratio-law'
 const editionDate=(p.dateKind==='web-edition'?'Web edition · ':'')+p.date
 const markdown=p.pdf.replace(/paper\.pdf$/, 'article.md')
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
 const study=p.observatory
 const journey=study?publicationPath(p.id,study,c?.slug):null
 const related=arithmetic?instrumentsForPaper(p.id,c?.slug):[]
 const cited=shtukaWorks.find(w=>w.url.endsWith('/research/'+p.id))
 const data=arithmetic&&!c?{'@context':'https://schema.org',...arithmetic}:{
  '@context':'https://schema.org','@type':c?'Chapter':'ScholarlyArticle',name:c?.title??p.title,
  url:site.url+url,author:{'@type':'Person',name:p.author},
  ...(p.dateKind==='web-edition'?{dateModified:p.date}:{datePublished:p.date}),
  ...(sounding&&!c?{
   '@id':site.url+p.route+'#publication',inLanguage:'en',isAccessibleForFree:true,
   description:p.summary,keywords:p.keywords,creditText:p.credit,
   isPartOf:{'@id':site.url+'/framework#programme'},
   hasPart:p.chapters.map(ch=>({'@type':'Chapter',name:ch.title,url:site.url+p.route+'/'+ch.slug})),
   encoding:[{'@type':'MediaObject',encodingFormat:'application/pdf',contentUrl:site.url+p.pdf},
    {'@type':'MediaObject',encodingFormat:'text/markdown',contentUrl:site.url+markdown}]
  }:{}),
  ...(c?{isPartOf:arithmetic?{'@id':arithmetic['@id']}:site.url+p.route}:
   {sameAs:[...(meta.doi?['https://doi.org/'+meta.doi]:[]),p.recordUrl],...(identifier?{identifier}:{})})}
 return <article className="ed-reader">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdText(data)}}/>
  <nav className="ed-links" aria-label="Reading path"><a href="/articles">Articles</a><span>/</span>
  {sounding?<a href="/framework">Shadow Theory</a>:arithmetic?<a href={programme.href}>{programme.name}</a>:<a href={'/discovery?paper='+p.id}>{p.domain}</a>}
  {c&&<><span>/</span><a href={p.route}>{p.headline}</a></>}</nav>
  <header id={!c&&transcribed?'p-1':undefined} data-source-page={!c&&transcribed?1:undefined}>
  {!c&&(bridge||heat)&&<p className="section-label"><a href="/reflective">The Rodgers Programme in Reflective Mathematics</a> · {heat?'Paper II · Revision 02 · Final Prepublication Revision':'Paper I'}</p>}
  <p className="section-label">{c?(c.number?(c.slug.startsWith('appendix-')?'Appendix ':'Section ')+c.number:'Reading edition')+' · '+(i+1)+' of '+p.chapters.length:p.author+' · '+editionDate}</p>
  <h1>{c?.title??p.title}</h1>
  {!c&&transcribed&&p.id!=='reflective-mathematics'&&<p className="ed-links"><a href={'https://doi.org/'+p.doi}>DOI {p.doi}</a><a href="/">https://www.everythingequation.com/</a></p>}
  {c?<details><summary>Contents and page references</summary>{toc}</details>:<p className="ed-summary">{p.summary}</p>}
  {guide&&<div dangerouslySetInnerHTML={{__html:guide}}/>}</header>
  {study&&journey&&<nav className="ed-links" aria-label="Observatory research">
   <a href={study.feature}>Experiments &amp; research overview</a>
   <a href={"/discovery?leadPaper="+p.id+"#questions"}>Cross-domain proposals</a>
   <a href={journey.instrument.href}>Original {journey.instrument.name} instrument</a>
   {c&&<a href={journey.experiment}>Try the calculation →</a>}
  </nav>}
  {isPaperVI&&c?.slug==='section-21'&&<nav className="ed-links" aria-label="Interactive exhibition">
   <a href={shtukaPath+'#experiments'}>The Absolute Shtuka · measurement experiments</a>
  </nav>}
  {sounding&&(!c||c.slug==='section-4'||c.slug==='section-9'||c.slug==='section-10')&&<nav className="ed-links" aria-label="Interactive examples from the article">
   {c?.slug!=='section-4'&&<a href="/framework#fifth-observation">The fifth observation · Theorem 9.3</a>}
   {c?.slug!=='section-9'&&<a href="/framework#binary-echo">Try the binary echo · Equation 4.3</a>}
  </nav>}
  {c?<><div className={p.tex||transcribed?'ed-text':'rh-reading-body'} id={guide?'reading-text':undefined} dangerouslySetInnerHTML={{__html:readChapter(p.id,c.slug)}}/>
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
  {p.id==='reflective-mathematics'&&<aside className="ed-replay" aria-label="Computational companion">
   <h2>Checking a computation</h2>
   <p>Start with the <a href={p.route+'/section-f-3'}>register of inputs by chapter</a>. Find the bundle for the claim, then follow the <a href={p.route+'/section-f-2'}>first replay</a>. The <a href={p.route+'/section-f-4'}>four worked replays</a> show which part of each argument the calculation checks.</p>
   <p>Appendix F describes a separate software archive. The replay commands require files from that archive. Check the <a href={p.recordUrl}>edition record</a> for companion files.</p>
  </aside>}
  {heat&&<aside className="ed-replay" aria-label="Reconstruction checks">
   <h2>Checking a reconstruction</h2>
   <p>Work through the <a href={p.route+'/section-10'}>exact examples in §10</a> or <a href="/discovery#unit-direction">enumerate a small group</a> in the browser. The <a href={p.route+'/contributions'}>verification note</a> identifies the separate Revision 02 archive required to run the original scripts. Check the <a href={p.recordUrl}>edition record</a> for those files.</p>
  </aside>}
  {p.id==='two-geometries'&&<aside className="ed-replay" aria-label="Verification programs">
   <h2>Checking the finite counts</h2>
   <p><a href={p.route+'/appendix-a'}>Appendix A</a> gives the bounds, input ranges and comparisons for the four verification programs. The local edition includes the calculations and their results. Check the <a href={p.recordUrl}>edition record</a> for the original scripts.</p>
  </aside>}
  {related.length>0&&<nav className="ed-links" aria-label="Related instruments"><a href="/arithmetic/observatory">Arithmetic Observatory →</a>
   {related.map(item=><a key={item.id} href={item.href}>{item.name}</a>)}</nav>}
  {cited&&<nav className="ed-links" aria-label="Interactive exhibition"><a href={shtukaPath}>{shtukaTitle}</a><a href={shtukaSources+'#paper-'+cited.paper}>Source locations in Paper {cited.paper}</a></nav>}
  <h2>Contents</h2>{transcribed&&!study&&<p className="ed-summary">{sounding?'Page numbers match the printed pages.':p.id==='reflective-mathematics'?'Page numbers count from the PDF cover. Subtract 34 for the printed number after the front matter.':'Page numbers count from the PDF cover. Subtract one for the printed number.'}</p>}{toc}
  {p.related.length>0&&<h2>Related research</h2>}
  {["integral-images","common-integral-images"].includes(p.id)&&<p className="ed-related"><a href="/arithmetic/two-geometries#hidden-prime">Two geometries of arithmetic sign classes ↗</a><br/>Compare the role of joint observations with a pair of arithmetic records that a single orientation can leave indistinguishable.</p>}
  {p.related.map(r=><p className="ed-related" key={r.url}><a href={r.url}>{r.title} ↗</a><br/>{r.reason}</p>)}
  </>}
  <footer><p className="section-label">Publication record</p><p>{p.author}. <cite>{p.title}</cite>. {editionDate}{p.version?' · '+p.version:''}. {meta.doi?<a href={'https://doi.org/'+meta.doi}>DOI {meta.doi}</a>:<a href={p.recordUrl}>{publisherName} record{identifier?' · '+identifier:''}</a>}</p>
  <div className="ed-links"><a href={p.pdf+(c?'#page='+c.firstPage:'')}>{c?'Original PDF · p. '+c.firstPage:'Download PDF'}</a>
  {(arithmetic||sounding)&&<a href={'/papers/'+p.id}>Citation and downloads</a>}
  {transcribed&&<a href={markdown} download>Complete Markdown</a>}
  {!c&&(sounding||bridge||heat||p.id==='reflective-mathematics'||p.id==='two-geometries')&&<a href={'/research-data/reading/'+p.id+'.json'}>Statement and proof index · JSON</a>}
  {transcribed&&!study&&<a href={'/discovery?leadPaper='+p.id+'#questions'}>Cross-domain proposals</a>}
  {((sounding&&(!c||c.slug==='section-5'))||(bridge&&(!c||c.slug==='section-7')))&&<a href="/discovery#six-levels">Compare the two spectra</a>}
  {(bridge||heat)&&(!c||c.slug==='section-11')&&<a href="/discovery#unit-direction">Count directions and characters</a>}
  {(bridge||heat||p.id==='reflective-mathematics')&&<a href="/reflective">Reflective Mathematics · experiments and reading guide</a>}
  {c&&related.map(item=><a key={item.id} href={item.href}>Observatory · {item.name}</a>)}
  <a href={p.recordUrl}>View on {publisherName}</a>{p.tex&&<a href={p.tex} download={p.tex.endsWith('.zip')?true:undefined}>{p.tex.endsWith('.zip')?'LaTeX source (ZIP)':'Author’s LaTeX'}</a>}{reproZip&&<a href={reproZip} download>Reproducibility archive (ZIP)</a>}{p.supplement&&<a href={p.supplement}>Supplement</a>}
  {p.id==='quintic'&&<a href="/publications/research-editions/Quintic_References.bib">BibTeX references</a>}
  {p.id==='spherical-brst'&&<a href="/publications/research-editions/references_verified.bib">BibTeX references</a>}
  {c&&<a href={'/discovery?paper='+p.id+'&chapter='+encodeURIComponent(c.slug)+'#index'}>Records in this section</a>}
  <a href={'/discovery?paper='+p.id+'#index'}>Mathematical index</a>
  <a href={'/research-data/work/'+p.id+'.json'}>JSON</a></div>
  {arithmetic&&<p>{publisherName} preprint. {arithmetic.creditText}</p>}
  {sounding&&<p>{p.credit} <a href={p.route+'/contributions-and-acknowledgements'}>Contributions and acknowledgements</a>.</p>}
  <p>{p.license==='cc-by-4.0'&&<>Web edition adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. </>}{study?'The notation was transcribed from the published PDF for this web edition. The experiments are separate editorial material.':transcribed?'The notation was transcribed from the original PDF for this web edition.':p.tex?'The mathematical text follows the author’s LaTeX.':'The mathematical typesetting follows the PDF. Check extracted formula text against the typeset expressions.'}</p></footer>
 </article>
}
