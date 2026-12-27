import type {Metadata} from "next"
import {site} from "@/config/site"
import type {ReactNode} from "react"
import katex from "katex"
import {
 arithmeticPublication,
 arithmeticPublicationDetails,
 observatoryResearch,
 observatorySeries,
 arithmeticProgramme,
 paperVArchiveBanner,
 paperVCoverage,
 paperVIReviewHighlights,
} from "@/lib/arithmetic-publications"
import catalog from "@content/research-editions/catalog.json"
import abstracts from "./abstracts.json"
import {Dial} from "./dial"
import AbsoluteShtukaEntrance from "@/components/absolute-shtuka-entrance"
import {shtukaPath,shtukaSchema} from "@/lib/absolute-shtuka"
import {
 Prime,
 Entropy,
 Gaussian,
 Shift,
 LiteralImageLab,
 LocalReconstructionLab,
 PrimeReturnLab,
 ReadoutLossLab,
 CopyCitation,
} from "./experiments"
import "./arithmetic.css"
import "./instrument.css"

export const dynamic = "force-static"
const title="The Arithmetic Behind the Shadows"
const isPaperVComplete = paperVCoverage.uncompiledCount === 0
const programmeDescription = isPaperVComplete
 ? `Six-paper arithmetic geometry programme by Jeremy Rodgers: start with Flagship Paper VI (Hexagon v1, 117 pp) on integral images, prime returns and arithmetic motion, backed by complete on-site editions of Papers I–IV, eight interactive labs, and the complete ${paperVCoverage.totalCount}-unit web edition of Paper V's 3,480-page monograph alongside full PDF and source archives.`
 : `Six-paper arithmetic geometry programme by Jeremy Rodgers: start with Flagship Paper VI (Hexagon v1, 117 pp) on integral images, prime returns and arithmetic motion, backed by Papers I–IV on site, eight interactive labs, and Paper V's 3,480-page monograph (${paperVCoverage.compiledCount} of ${paperVCoverage.totalCount} reader units compiled and indexed alongside full PDF and source archives).`
const description = programmeDescription + " Arithmetic Observatory Research begins with Two Geometries of Arithmetic Sign Classes, from the Signs instrument."
const image={url:"/arithmetic-preview.png",width:1200,height:630,alt:"The Arithmetic Behind the Shadows. An integer branches into its residues at successive powers of two."}
const keywords=["Arithmetic geometry","Shadow Theory","adelic tensor comparison","rational sequence fields","Gaussian filtrations","Arakelov degree","entropy bounds","measured lattices","integral images","Smith normal form","arithmetic surfaces","prime returns","marked period comparison","Reflective Mathematics"]
export const metadata:Metadata={
 title,description,keywords,authors:[{name:"Jeremy Rodgers"}],alternates:{canonical:"/arithmetic"},
 openGraph:{type:"website",title,description,url:"/arithmetic",siteName:site.name,images:[image]},
 twitter:{card:"summary_large_image",title,description,images:[image.url]}
}
const ids=["common-integral-images","sequence-fields","measured-subspaces","fixed-prime","integral-images","common-arithmetic-integers"] as const
const paperLabels:Record<typeof ids[number],string>={
 "common-integral-images":"VI (Flagship)",
 "sequence-fields":"I",
 "measured-subspaces":"II",
 "fixed-prime":"III",
 "integral-images":"IV",
 "common-arithmetic-integers":"V (Monograph)",
}
const papers=ids.map(id=>{
 const record=catalog.find(p=>p.id===id)
 if(!record) throw Error("Missing arithmetic publication "+id)
 return {...record,abstract:abstracts[id]}
})
const schema={
 "@context":"https://schema.org", ...arithmeticProgramme, description, keywords,
 hasPart:papers.map(p=>arithmeticPublication(p.id)),
 // An interactive exhibition about the programme. It is not one of the papers.
 subjectOf:shtukaSchema
}
const months=["January","February","March","April","May","June","July","August","September","October","November","December"]
function formatDate(iso:string){
 const [y,m,d]=iso.split("-").map(Number)
 return `${d} ${months[(m||1)-1]} ${y}`
}

function Eq({children,inline=false}:{children:string,inline?:boolean}){
 const html=katex.renderToString(children,{displayMode:!inline,throwOnError:true,strict:"error",trust:false})
 return inline?<span dangerouslySetInnerHTML={{__html:html}}/>:<div className="ar-eq" tabIndex={0} dangerouslySetInnerHTML={{__html:html}}/>
}
function Detail({summary,children}:{summary:string,children:ReactNode}){
 return <details className="ar-detail"><summary>{summary}</summary><div>{children}</div></details>
}

function Citation({p}:{p:typeof papers[number]}){
 const details=arithmeticPublicationDetails(p.id)!
 const pubName=details.publisher.name
 const label=paperLabels[p.id as keyof typeof paperLabels]
 const bibLines=[
  "@misc{rodgers2026"+p.id.replaceAll("-","")+",",
  "  author = {Rodgers, Jeremy},",
  "  title = {{"+p.title+"}},",
  "  year = {2026},",
  "  publisher = {"+pubName+"},",
  "  note = {Research preprint"+(p.id==="common-integral-images"?", hexagon:2612.03641v1":"")+"},",
  ...(details.doi?["  doi = {"+details.doi+"},","  url = {https://doi.org/"+details.doi+"}"]:["  url = {"+details.recordUrl+"}"]),
  "}"
 ]
 const bib=bibLines.join("\n")
 return <article id={"publication-"+p.id} className="ar-cite">
  <p className="ar-tag">Paper {label} · {p.pages} pages · {pubName}</p>
  <h3><a href={"/research/"+p.id}>{p.title}</a></h3>
  <p>{p.author} · <time dateTime={p.date}>{formatDate(p.date)}</time> · {pubName} · Preprint{p.id==="common-integral-images"?" · math.NT, math.AG, MSC 11G50":""}</p>
  {details.doi
   ?<a href={"https://doi.org/"+details.doi}>DOI {details.doi}</a>
   :<a href={details.recordUrl}>Record {details.identifier}</a>}
  {p.id==="common-arithmetic-integers"&&<p>{paperVArchiveBanner}</p>}
  {p.conceptDoi&&<p><a href={"https://doi.org/"+p.conceptDoi}>Concept DOI {p.conceptDoi}</a></p>}
  <div className="ar-actions">
   <a className="ar-cta btn-lit" href={"/research/"+p.id}>Read Paper {label} →</a>
   <a href={"/papers/"+p.id}>Citation &amp; record</a>
   <a href={p.pdf}>View PDF</a><a href={p.pdf} download>Download PDF ↓</a>
   {details.sourceZipUrl&&<a href={details.sourceZipUrl} download>LaTeX source (ZIP) ↓</a>}
   {details.reproducibilityZipUrl&&<a href={details.reproducibilityZipUrl} download>Reproducibility archive (ZIP) ↓</a>}
   <a href={details.recordUrl}>{pubName} ↗</a><a href={"/research-data/work/"+p.id+".json"}>Research index</a>
  </div>
  <Detail summary="Published abstract">{p.abstract.split("\n\n").map((para,j)=><p key={j}>{para.split("$").map((s,k)=>k%2?<Eq inline key={k}>{s}</Eq>:s)}</p>)}</Detail>
  <Detail summary="BibTeX citation"><pre>{bib}</pre><CopyCitation bib={bib}/></Detail>
 </article>
}

const measures=[
 ["source-readout-non-equivalence","Source–Readout Non-Equivalence","Which distinctions survive the map to observations?"],
 ["target-relative-necessity-of-completion","Target-Relative Necessity of Completion","Do the lost distinctions change the answer we need?"],
 ["canonical-minimal-source-completion","Canonical Minimal Source Completion","How much extra information makes each chosen relation well defined?"],
 ["non-source-projection-and-internal-identifiability","Non-Source Projection and Internal Identifiability","Which distinctions can an observer recover with the access allowed?"]
]

const dependencyRows=[
 {
  from:"Paper I (Sequence fields)",
  to:"Paper III (§9–12) & Paper VI (§§12, 16, 19)",
  kind:"proved" as const,
  kindLabel:"Proved dependency",
  note:"Supplies the denominator and norm rings (A, O), formal rigidity (Thm 6.2), curvature kernel (Thm 10.1), trace recovery (Thm 11.1) and fixed-field reductions.",
 },
 {
  from:"Paper II (Measured subspaces)",
  to:"Paper III (§6) & Paper VI (§§4, 6, 9, 14, App B)",
  kind:"proved" as const,
  kindLabel:"Proved dependency",
  note:"Reconstructs the Alpöge–Anonymous–Claude minimal four-cycle flat, measured-subspace axioms (Def 2.16–2.17) and nine master estimates (Thm 8.16).",
 },
 {
  from:"Paper III (Fixed-prime criterion)",
  to:"Paper VI (§§4, 5, 7, 13, App E)",
  kind:"proved" as const,
  kindLabel:"Proved dependency",
  note:"Supplies the fixed-prime tensor criterion (Thm 2.2), prescribed-geometry adelic comparison (Thm 3.3), half-entropy construction (Thm 6.1) and common input (Thm 7.1).",
 },
 {
  from:"Paper IV (Integral images)",
  to:"Paper VI (§1, §13)",
  kind:"proved" as const,
  kindLabel:"Proved dependency",
  note:"Provides local Smith-profile classification (Thm 3.2), optimal two-row preparations D_6 and D_5 (Thms 4.1, 4.3) and unimodular cycles (Thm 6.1).",
 },
 {
  from:"Measured-subspace axioms and external arithmetic inputs",
  to:"Paper IV (App A) & Paper VI (§§14–19)",
  kind:"conditional" as const,
  kindLabel:"Conditional import",
  note:"Paper IV Appendix A assumes the measured-subspace laws. Paper VI’s uniform motion deductions import the polynomial-rank and Witt vanishing results of Alpöge, Anonymous and Claude, and OpenAI’s switching and tensor estimates. Sections 1–13 and Appendix E are independent of those vanishing inputs.",
 },
 {
  from:"Simultaneous adelic tensor comparison and arithmetic estimates",
  to:"Paper V (§§3, 30–38)",
  kind:"conditional" as const,
  kindLabel:"External inputs",
  note:"Main Theorem A starts with simultaneous adelic comparison and realizes rational and local tests on common arrays. Main Theorem H requires additional arithmetic input, either effective finite motion or the canonical estimate with tensor and logarithmic differential theorems. Appendix A235 traces the proof dependencies.",
 },
 {
  from:"Papers I (App H), III (§13), IV (§10), VI (§§20–21)",
  to:"Shadow Theory & Reflective Mathematics (Papers 1–3, 6)",
  kind:"conceptual" as const,
  kindLabel:"Conceptual link",
  note:"Applies fibre constancy and minimal sufficient records to arithmetic observations. Section 21 of Paper VI treats the marked-period comparison as a forgetful comparison and never claims a reverse functor from period geometry to uniform motion.",
 },
]

export default function Arithmetic(){
 return <article className="page-bleed ar">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replaceAll("<","\\u003c")}}/>
  <header className="ar-hero landing-hero">
   <div className="ar-inner">
    <div className="ar-hcopy">
     <p className="ar-tag">Shadow Theory <span> / </span> Six-paper arithmetic geometry programme</p>
     <h1>The Arithmetic<br/>Behind the<br/><em>Shadows</em></h1>
     <p className="ar-deck">Start with Flagship Paper VI for the unified picture of integral images, prime returns and arithmetic motion</p>
     <p className="ar-by">Jeremy Rodgers <span>·</span> {isPaperVComplete ? `All six papers live on site (Flagship VI & Papers I–V, including Paper V ${paperVCoverage.totalCount}/${paperVCoverage.totalCount} units & full PDF)` : `Flagship VI & Papers I–IV live on site · Paper V main body (${paperVCoverage.compiledCount}/${paperVCoverage.totalCount}) & full PDF live`}</p>
     <div className="ar-actions">
      <a className="ar-cta btn-lit" href="/research/common-integral-images">Start with Paper VI →</a>
      <a className="ar-cta ar-shtuka" href={shtukaPath}>The Absolute Shtuka →</a>
      <a href="#flagship-labs">Explore Lab 7 (Prime returns) ↓</a>
      <a href="#publications">All six papers</a>
      <a href="/arithmetic/observatory">Enter the Arithmetic Observatory →</a>
     </div>
    </div>
    <Dial/>
   </div>
  </header>
  <noscript><style>{".ar .ar-control,.ar .ar-slider,.ar button{display:none}"}</style><p className="ar-prose">The figures show the initial worked examples. Enable JavaScript to change their inputs. All papers, theorem links and citations remain available below.</p></noscript>
  <nav id="arithmetic-contents" aria-label="Arithmetic sections" className="ar-index"><div className="ar-inner">
   <a href="#absolute-shtuka">The Absolute Shtuka</a>
   <a href="#flagship">Flagship VI</a>
   <a href="#monograph-v">Monograph V</a>
   <a href="#programme">Six-paper map</a>
   <a href="#observatory-research">Observatory research</a>
   <a href="#flagship-labs">Prime returns (Lab 7)</a>
   <a href="#one-prime">One prime</a>
   <a href="#entropy">Entropy</a>
   <a href="#lattices">Lattices</a>
   <a href="#shadows">Shadow Theory</a>
   <a href="#integral-images">Integral images</a>
   <a href="#open">Open questions</a>
   <a href="#publications">Publications</a>
  </div></nav>

  <AbsoluteShtukaEntrance/>

  <section id="flagship" className="ar-flagship" aria-labelledby="flagship-heading">
   <div className="ar-inner">
    <div className="ar-flagship-card">
     <div>
      <p className="ar-tag">Flagship synthesis · Start here for the unified picture</p>
      <h2 id="flagship-heading">Paper VI: A Common Arithmetic Geometry of Integral Images</h2>
      <p className="ar-lead">Prime Returns, Adelic Comparison and Arithmetic Motion. One 117-page synthesis bringing together marked integral images, five-coordinate prime return rotations, exact q = 2 readout sharpness, trace-duality equivalence with effective motion, functorial genus-two marked-period comparisons and sharp obstructions.</p>
      <p>Compiled directly from the 26 LaTeX source files identical to Hexagon v1 (all 30 reader chapters, 6 dark-theme TikZ figures, 32 theorems, 18 propositions, 3 lemmas, 3 corollaries, 2 definitions, 50 proofs and 55 references).</p>
      <div className="ar-actions">
       <a className="ar-cta btn-lit" href="/research/common-integral-images">Read Paper VI on site →</a>
       <a href="/papers/common-integral-images">Citation &amp; review notes</a>
       <a href="https://hexagonmath.org/2612.03641v1">Hexagon v1 ↗</a>
       <a href="/publications/research-editions/common-integral-images.pdf" download>PDF ↓</a>
       <a href="/publications/research-editions/common-integral-images-source.zip" download>Source ZIP ↓</a>
       <a href="/publications/research-editions/common-integral-images-reproducibility.zip" download>Reproducibility ZIP ↓</a>
      </div>
     </div>
     <div className="ar-flagship-meta">
      <p><strong>Publisher:</strong> Hexagon (v1, 18 December 2026)</p>
      <p><strong>Identifier:</strong> hexagon:2612.03641v1. Use the Hexagon record for citations. The source archive describes the DOI on the PDF cover as reserved.</p>
      <p><strong>Scope:</strong> 117 pages · math.NT, math.AG, MSC 11G50 · CC BY 4.0</p>
      <p><strong>Key anchors:</strong> <a href="/research/common-integral-images/section-1#thm-main">Thm 1.1</a> · <a href="/research/common-integral-images/section-5#thm-twoleg">Thm 5.2</a> · <a href="/research/common-integral-images/section-11#thm-return">Thm 11.1</a> · <a href="/research/common-integral-images/section-17#thm-a5equiv">Thm 17.4</a> · <a href="/research/common-integral-images/section-21#thm-periodfunctor">Thm 21.2</a> · <a href="/research/common-integral-images/appendix-e#thm-prodshadow">Thm E.7</a></p>
      <p><strong>Review posture:</strong> Section 21 invites independent specialist scrutiny of seven arguments.</p>
     </div>
    </div>

    <div id="monograph-v" className="ar-monograph-band" aria-labelledby="monograph-v-heading">
     <span className="ar-monograph-status">{isPaperVComplete ? `Paper V · 3,480 pages · All ${paperVCoverage.totalCount} reader units compiled & indexed` : `Paper V · 3,480 pages · ${paperVCoverage.compiledCount} of ${paperVCoverage.totalCount} reader units compiled & indexed`}</span>
     <h3 id="monograph-v-heading">Reference monograph · A Common Arithmetic Geometry over the Integers</h3>
     <p>Published 16 December 2026 on Zenodo (DOI <a href="https://doi.org/10.5281/zenodo.25282862">10.5281/zenodo.25282862</a>, Concept DOI <a href="https://doi.org/10.5281/zenodo.25282861">10.5281/zenodo.25282861</a>). {paperVArchiveBanner}</p>
     <div className="ar-actions">
      <a className="ar-cta btn-lit" href="/research/common-arithmetic-integers">Open Paper V reader →</a>
      <a href="/research/common-arithmetic-integers/section-3#theorem-A">Main Theorem A (§3)</a>
      <a href="/research/common-arithmetic-integers/section-38#theorem-H">Main Theorem H (§38)</a>
      <a href="/discovery?paper=common-arithmetic-integers#index">Discovery index</a>
      <a href="/papers/common-arithmetic-integers">Citation &amp; record</a>
      <a href="/publications/research-editions/common-arithmetic-integers.pdf" download>3,480-pp PDF ↓</a>
      <a href="/publications/research-editions/common-arithmetic-integers-source.zip" download>LaTeX source ZIP ↓</a>
      <a href="/publications/research-editions/common-arithmetic-integers-reproducibility.zip" download>Reproducibility ZIP ↓</a>
      <a href="https://zenodo.org/records/25282862">Zenodo ↗</a>
     </div>
    </div>
   </div>
  </section>

  <section id="question" className="ar-inner ar-opening">
   <div className="ar-prose">
    <p className="ar-tag">The question that started the investigation</p>
    <h2>How much arithmetic can one prime see?</h2>
    <p className="ar-lead">13 and 29 leave the same remainder when divided by 16. Double the modulus and they separate. The difference was there all along. The first measurement could never reveal it.</p>
    <p>Now turn that question around. If we keep using the same prime, but allow every depth and every finite tensor format, can the resulting tests decide an inequality that involves <em>all</em> primes and the ordinary absolute value? And can a single rational isometry read every prime-power depth without changing the real Gram matrix?</p>
    <p>Paper VI synthesizes the full six-paper investigation. Papers I through IV remain live as specialized building blocks, while Paper V provides the {isPaperVComplete ? `complete 3,480-page reference monograph (all ${paperVCoverage.totalCount} reader units compiled and indexed across §§1–40 and appendices ${paperVCoverage.compiledAppendixSummary} alongside the full PDF and source archives)` : `3,480-page reference monograph (${paperVCoverage.compiledCount} of ${paperVCoverage.totalCount} reader units compiled and indexed, covering the complete main body §§1–40 and appendices ${paperVCoverage.compiledAppendixSummary} alongside the full PDF and source archives)`}.</p>
    <p>Jeremy Rodgers began with a wider question: could apparently separate problems in number theory reflect a common structure? The announcement by Levent Alpöge, Anonymous and Claude concerning a proposed absolute shtuka over <Eq inline>{"\\operatorname{Spec}\\mathbb Z"}</Eq> gave the search a direction. What could be built independently, and what could be compared once the Lean 4 source was public?</p>
   </div>
   <div id="building-blocks">
    <p className="ar-tag">Specialized building blocks · Full on-site editions live</p>
    <h2>Papers I through IV</h2>
    <div className="ar-blocks-grid">
     <div className="ar-block-card lit">
      <span className="ar-tag">Paper I · 102 pp · Zenodo</span>
      <h3><a href="/research/sequence-fields">Rational Sequence Fields</a></h3>
      <p>Two rings (A, O) in one field; curvature kernel, normalized residue trace and formal rigidity.</p>
      <a href="#geometry">Summary ↓</a>
     </div>
     <div className="ar-block-card lit">
      <span className="ar-tag">Paper II · 163 pp · Zenodo</span>
      <h3><a href="/research/measured-subspaces">Measured Subspaces</a></h3>
      <p>Conventional mathematical reconstruction of the Alpöge–Anonymous–Claude Lean 4 system and nine master estimates.</p>
      <a href="#reconstruction">Summary ↓</a>
     </div>
     <div className="ar-block-card lit">
      <span className="ar-tag">Paper III · 58 pp · Zenodo</span>
      <h3><a href="/research/fixed-prime">Fixed-Prime Criterion</a></h3>
      <p>Single-prime congruence criterion for global product inequalities, sharp half-entropy bound and measured lattices.</p>
      <a href="#synthesis">Summary ↓</a>
     </div>
     <div className="ar-block-card lit">
      <span className="ar-tag">Paper IV · 52 pp · Zenodo</span>
      <h3><a href="/research/integral-images">Integral Images of Three Subspaces</a></h3>
      <p>Two-row local reconstruction (6 TU / 5 general slots), positional prime losses, unimodular cycles and arithmetic surfaces.</p>
      <a href="#integral-images">Summary ↓</a>
     </div>
    </div>
   </div>
  </section>

  <section id="programme" className="ar-inner ar-chapter" aria-labelledby="dependency-heading">
   <div className="ar-prose">
    <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
    <p className="ar-tag">Six-paper dependency map</p>
    <h2 id="dependency-heading">Proved dependencies, conditional imports and conceptual links</h2>
    <p>The map separates results used in proofs, assumptions imported from other work and conceptual comparisons. See <a href="/research/common-arithmetic-integers/appendix-a235">the proof index in Paper V</a> for the detailed dependencies.</p>
    <div className="ar-dep-legend">
     <span><span className="ar-dep-badge is-proved">Proved dependency</span> Result used in a proof</span>
     <span><span className="ar-dep-badge is-conditional">Conditional import</span> Explicit hypothesis or external input</span>
     <span><span className="ar-dep-badge is-conceptual">Conceptual link</span> Fibre-constancy comparison, no reverse functor</span>
    </div>
   </div>
   <div className="ar-table-scroll" role="region" tabIndex={0} aria-labelledby="dependency-heading">
    <table className="ar-mini-table" aria-label="Six-paper arithmetic dependency map">
     <thead>
      <tr>
       <th>Source</th>
       <th>Target</th>
       <th>Relationship</th>
       <th>Mathematical scope</th>
      </tr>
     </thead>
     <tbody>
      {dependencyRows.map(row=><tr key={row.from+row.to}>
       <td>{row.from}</td>
       <td>{row.to}</td>
       <td><span className={"ar-dep-badge is-"+row.kind}>{row.kindLabel}</span></td>
       <td style={{whiteSpace:"normal",minWidth:"18rem"}}>{row.note}</td>
      </tr>)}
     </tbody>
    </table>
   </div>
  </section>

  <div className="ar-inner">
   <section id="observatory-research" className="ar-chapter" aria-labelledby="observatory-research-title">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">Research from the instruments</p>
     <h2 id="observatory-research-title">{observatorySeries.name}</h2>
     {observatoryResearch.map(({id,summary,observatory})=><article key={id}>
      <h3><a href={observatory.feature}>{observatory.title}</a></h3>
      <p>{summary}</p>
      <p className="ar-note">From the <a href={"/arithmetic/observatory/"+observatory.instrument}>{observatory.instrument === "signs" ? "Signs" : observatory.instrument} instrument</a> · <a href={observatory.feature}>Four experiments</a> · <a href={"/research/"+id}>Complete edition</a> · <a href={"/papers/"+id}>Citation</a></p>
     </article>)}
    </div>
   </section>
   <section id="flagship-labs" className="ar-chapter">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">Flagship Paper VI / Labs 7–8</p>
     <h2>Five-coordinate prime returns and the exact q = 2 boundary</h2>
     <p className="ar-lead">Two graphs can share the exact same real Gram matrix while hiding different primitive domains. One rational rotation <Eq inline>{"U_p\\in SO_5(\\mathbb Z[1/p])"}</Eq> exposes every depth <Eq inline>{"p^k"}</Eq> by iteration, without distorting real volumes.</p>
     <p>Set <Eq inline>{"U_p=(I-ww^t/p)P"}</Eq> with <Eq inline>{"\\|w\\|^2=2p"}</Eq> and first coordinate 1. At odd primes <Eq inline>{"P"}</Eq> negates the first coordinate. At 2 use <Eq inline>{"w=(1,1,1,1,0)^t"}</Eq> and let <Eq inline>{"P"}</Eq> swap the last two coordinates. Because <Eq inline>{"U_p^t U_p=I_5"}</Eq>, every iterate keeps the same real Gram matrix, while the exact primitive integer vector <Eq inline>{"a_k=(pU_p)^k e"}</Eq> has squared norm <Eq inline>{"p^{2k}"}</Eq>. The matrix <Eq inline>{"U_p^k"}</Eq> has local Smith orders <Eq inline>{"(-k,0,0,0,k)"}</Eq>.</p>
     <Eq>{"h(U_p^k G_e)-h(G_e)=(\\log p)\\,N_{p,k}(t,S),\\qquad k\\mu(tS)-N_{p,k}=d_p(t,S;k)\\uparrow\\Lambda_p(t,S)"}</Eq>
     <p>Switch primes, step or play k from 0 to 8, compare multiplication by p² with the opening q = 4 plane example (squared covolumes 5 vs 20, gain log 2), and test all three obstructions (dropping P, applying the odd-prime flip at p = 2, and the 4D mod-8 barrier).</p>
    </div>
    <PrimeReturnLab/>
    <div className="ar-prose">
     <p className="ar-note">In the Observatory, <a href="/arithmetic/observatory/rotation">trace the orbit of a single prime</a>, then combine rotations. Can two integers give the same angle?</p>
     <h3>Why the entropy factor of two is a readout loss sharp at q = 2</h3>
     <p>Proposition 5.1 and Theorem 5.2 in Paper VI show that the full-entropy (ℓ¹) and half-entropy (ℓ²) inequalities live on the <em>same</em> entrywise minimal arithmetic flat. The Gibbs dual exponent α = 1/q separates unsigned contraction (q = 1, doubling the true loss on Sylvester Hadamard matrices) from signed Euclidean contraction (q = 2, exact sharpness), while <Eq inline>{"H_4"}</Eq> rules out <Eq inline>{"q=4"}</Eq> at scale 1 and every <Eq inline>{"q>2"}</Eq> in the large-scale limit.</p>
     <Eq>{"\\sum_{p\\in P}(\\log p)\\,d_p(T;s)\\le\\frac{1}{r}\\log d_r(T)\\le\\frac{1}{2r}\\log\\det(T_R T_R^t)\\le\\log\\max_a\\|T_a\\|_2"}</Eq>
    </div>
    <ReadoutLossLab/>
    <div className="ar-prose">
     <p className="ar-note">Where else can separate measurements lose information? In <a href="/arithmetic/observatory/tensors">Tensors</a>, compare three matrix cuts of two arrays, then look for a cycle that distinguishes the full arrays.</p>
     <Detail summary="Trace duality, all-depth arcs, marked-period comparisons and obstructions in Paper VI">
      <p><a href="/research/common-integral-images/section-17#thm-a5equiv">Theorem 17.4</a> uses trace-codifferent duality and uniform wild clearing (<a href="/research/common-integral-images/section-17#thm-duality">Theorem 17.3</a>) to establish an all-dimensional intrinsic equivalence with effective motion, accompanied by the marked Belyi curve-stratum proof from effective rational abc alone (<a href="/research/common-integral-images/section-17#thm-belyi">Theorem 17.6</a>) and conductor-order quadratic abc refinements (<a href="/research/common-integral-images/section-17#thm-conductorabc">Theorem 17.9</a>).</p>
      <p>In Reflective Mathematics, <a href="/research/common-integral-images/section-13#thm-matched">Theorem 13.1</a> reconstructs coupled rational tensor laws before balancing from matched unweighted ternary comparisons, while <a href="/research/common-integral-images/section-20#thm-arcs">Theorem 20.2</a> proves all-depth extendible-arc reconstruction for integral coefficient lifts and shows that no prescribed finite infinitesimal depth suffices.</p>
      <p>On split thickness-one genus-two models, <a href="/research/common-integral-images/section-21#thm-periodfunctor">Theorem 21.2</a> and <a href="/research/common-integral-images/section-21#lem-rootdescent">Lemma 21.3</a> derive all four marked-period comparisons functorially, with <a href="/research/common-integral-images/section-21#prop-oneline">Proposition 21.5</a> resolving embedded return stabilizer ambiguity via one marked line. <a href="/research/common-integral-images/appendix-e#thm-prodshadow">Appendix E (Theorem E.7)</a> proves the sharp <Eq inline>{"\\tfrac1{12}n^{2/3}\\log n+O(n^{2/3})"}</Eq> product-metric tensor-power barrier alongside phase-transition and flattening-blindness obstructions.</p>
     </Detail>
    </div>
   </section>
  </div>

  <div className="ar-inner ar-pair">
   <section id="geometry">
    <p className="ar-tag">I / Independent construction</p>
    <h2>Two ways to be small</h2>
    <p>A rational number can be small in ordinary size and still have an enormous denominator. Paper I lets those two tests define different rings inside a single field of rational sequences.</p>
    <p className="ar-note">Start with a single fraction. <a href="/arithmetic/observatory/scale?a=12&b=30&scale=0&step=4">Watch powers of 2/5 shrink at the real place and grow at 5 →</a></p>
    <Eq>{"A\\longrightarrow K\\longleftarrow O,\\qquad k=A\\cap O"}</Eq>
    <p>Fix a divergent height scale and an ultrafilter. The ring A admits negligible logarithmic denominator cost. The valuation ring O controls normalised real size. Arithmetic derivations preserve both rings. A full family of logarithmic readings, subject to a compatibility test at x and 1 − x, reconstructs a derivation.</p>
    <p>Passing from the two-ring diagram to field cohomology loses exactly the signed degree classes. The kernel has square zero. A logarithmic primitive recovers the difference of two lifts through a normalised trace of its residue.</p>
    <Detail summary="Curvature, trace and the role of separation">
     <p><a href="/research/sequence-fields/section-10#theorem-10-1">Theorem 10.1</a> and <a href="/research/sequence-fields/section-11#theorem-11-1">Theorem 11.1</a> need no arithmetic separation hypothesis. For the ordinary complex G, write c for the signed curvature map.</p>
     <Eq>{"\\ker\\!\\left[H^2(G)\\to H^2_{\\rm dR}(K/k)\\right]=c(\\mathbb R\\otimes_{\\mathbb Q} k)"}</Eq>
     <p>For two lifts x and y of the same field class, take a logarithmic primitive α of the difference of representatives. The normalised trace T gives</p>
     <Eq>{"T(\\operatorname{res}\\alpha)=c^{-1}(x-y)."}
     </Eq>
     <p>This compares lifts without selecting a preferred one. In contrast, <a href="/research/sequence-fields/section-6#theorem-6-2">Theorem 6.2</a> identifies separation of relative one-forms by the allowed derivations, condition (R) over k, with formal rigidity of the flat diagram in the stated deformation problems. Trivialisations need not be unique.</p>
     <p>For the arithmetic existence input, <a href="/research/sequence-fields/section-5">§5</a> transfers OpenAI’s rational short tangent bases using bounded affine compactness. <a href="/research/sequence-fields/section-14">§14</a> compares separation with the released qualitative frame theorem for fixed sequence data.</p>
    </Detail>
    <a className="ar-read" href="/research/sequence-fields">Read Paper I →</a>
   </section>
   <section id="reconstruction">
    <p className="ar-tag">II / Mathematical reconstruction</p>
    <h2>Dimension as probability</h2>
    <p>Picture two events, each with probability one half. They might coincide, or they might be independent. A theory of dimension that records their overlap can tell the difference.</p>
    <Eq>{"\\mu(U\\cap V)=\\Pr(X\\ge a,\\ Y\\ge b)"}</Eq>
    <p>In the measured system, pairs of generating filtration steps have joint Gaussian tail probabilities as their intersection dimensions. The construction starts with a four-cycle obstruction to tensor approximation. A minimal flat leads to a dimension law and simultaneous control at finite sets of primes.</p>
    <p>Paper II reconstructs the released Lean 4 mathematics in conventional proofs. The original system, Arakelov degree and comparison estimates are due to Levent Alpöge, Anonymous and Claude (Anthropic). Rodgers organised the reconstruction and supplied intermediate arguments, including direct routing and counting proofs.</p>
    <Detail summary="What exists and what holds for every object">
     <p><a href="/research/measured-subspaces/section-1#theorem-1-1">Theorem 1.1</a> separates three conclusions. The constructed object has integral models at each prime and residue realisations over algebraic closures of the residue fields. Its local lifts preserve joins of pairs of generating steps.</p>
     <p>Every object satisfying <a href="/research/measured-subspaces/section-2#theorem-2-16">Definition 2.16</a> admits an invariant Arakelov degree on generated spaces. For every such degree the nine estimates M1–M9 hold with common constant 2000. They compare heights, control filtration operations and bound evaluation and reduction losses. Neither universal statement needs the extra join identity.</p>
     <p><a href="/research/measured-subspaces/references">The source records</a> identify the released projects and Andrew V. Sutherland’s verification report. The reconstruction covers the specified arithmetic system. Its identification with the entire announced absolute shtuka remains outside these results.</p>
    </Detail>
    <p><a href="/arithmetic/observatory/flags">Move the cuts in the Observatory →</a> The shaded overlap illustrates the Gaussian dimension law. This is one calculation within the reconstruction. The broader identification with the proposed absolute shtuka remains open.</p>
    <a className="ar-read" href="/research/measured-subspaces">Read Paper II →</a>
   </section>
  </div>
  <section className="ar-focus" id="synthesis">
   <div className="ar-inner">
    <p className="ar-tag">III / Fixed-prime extension &amp; building block</p>
    <h2>Beyond reconstruction</h2>
    <p className="ar-lead">Once the two constructions could be read side by side, a sharper question emerged. How much of the arithmetic input is really needed, and how much does the comparison have to cost?</p>
    <a className="ar-read" href="/research/fixed-prime">Read the complete fixed-prime paper →</a>
   </div>
  </section>
  <div className="ar-inner">
   <header className="ar-band-head" id="foundational-experiments">
    <p className="ar-tag">Labs 1–4</p>
    <h2>Foundational experiments (Papers I–III)</h2>
   </header>
   <section id="one-prime" className="ar-chapter">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">01 / Theorem 2.2</p>
     <h2>From one prime to a global condition</h2>
     <p className="ar-lead">Start with two integer matrices that look identical modulo 16. One has rank two. The other has rank one. How much rank can a change of representative destroy?</p>
     <p>Every nonzero minor of maximal size in the small matrix carries a divisibility constraint when the other matrix has lower rank. Its absolute value also has a ceiling, set by the Euclidean norm of the entries. Together they give a lower bound on the fraction of rank retained.</p>
     <Eq>{"\\frac{\\operatorname{rank} B}{\\operatorname{rank} X}\\geq 1-\\frac{\\log\\lVert X\\rVert_2}{\\log Q}=\\delta"}</Eq>
    </div>
    <Prime/>
    <div className="ar-prose">
     <p className="ar-note"><a href="/arithmetic/observatory/residues">Try the Observatory’s matrix test →</a> Compare two ranks while the entries agree modulo a prime power.</p>
     <h3>The leap from matrices to tensors</h3>
     <p>There is no single determinant to do the same job for tensors with many sites. Paper III fixes a geometric value H on rational tensors and asks how much of its exponential size survives a congruence. Choose a prime in advance. It can be 2.</p>
     <p>For each fixed arrangement of sites and each fixed positive gap below the modulus, demand a positive retained fraction <em>uniformly over all finite dimensions and all depths</em>. Theorem 2.2 makes this equivalent to a global rational product inequality.</p>
     <div className="ar-equivalence">
      <span>Uniform retention at one prime</span><b aria-hidden="true">⇕</b>
      <Eq>{"\\sum_{v} c_v(T)\\ge 0\\quad\\text{for every }T\\ne 0"}</Eq>
      <small>All finite primes and the real place</small>
     </div>
     <p>Here each local residual measures how closely powers of a tensor can be approximated at one place while losing geometric value per copy. A good approximation may have a huge denominator. The proof fixes a tensor power first. Repetition then controls the growth of that denominator, leaving room to choose a sufficiently deep modulus at the prescribed prime.</p>
     <p>The matrix above illustrates one congruence. No single observation, or finite list of such examples, supplies the uniformity in this theorem.</p>
     <a className="ar-read" href="/research/fixed-prime/section-2#theorem-2-2">Read Theorem 2.2 and its proof →</a>
     <Detail summary="Hypotheses, residuals and the sharp order of the gap">
      <p>Under <a href="/research/fixed-prime/section-2">§2.1</a>, H is nonnegative on nonzero rational tensors, additive on products, invariant under the stated regroupings, reindexings, trivial legs and nonzero rational scaling, and zero at width zero. For positive width G, half the perimeter of the convex hull of the sites, the following size is subadditive on sums.</p>
      <Eq>{"R_H(T)=e^{H(T)/G},\\qquad R_H(0)=0"}</Eq>
      <p>For rational approximants Z of the format of the m-fold tensor power, set H(0) = −∞. Use the Euclidean coefficient norm at infinity and the maximum p-adic coefficient norm at a finite prime.</p>
      <Eq>{"c_v(T)=\\lim_{\\eta\\downarrow0}\\liminf_{m\\to\\infty}\\inf_{H(Z)\\le m(H(T)-\\eta)}\\frac{\\log F_v(T^{\\otimes m}-Z)}{m}"}</Eq>
      <p>Fix p. For every positive-width placement, all finite alphabets and integers J ≥ 1, take integral tensors X and B of the same format with X ≡ B modulo <Eq inline>{"Q=p^J"}</Eq> and 1 ≤ ‖X‖₂ &lt; Q. There is no upper bound on B. The equivalent quantitative test is</p>
      <Eq>{"u=\\frac{R_H(B)}{R_H(X)}\\ge\\frac{2^\\delta-1}{3}."}</Eq>
      <p>For each placement and each 0 &lt; δ₀ ≤ 1 it suffices to bound u away from zero whenever δ ≥ δ₀. The matrix result for ordinary rank gives the stronger u ≥ δ and shows the linear small-gap order cannot generally be improved.</p>
      <a href="/research/fixed-prime/section-2">Read §2 from the beginning →</a>
     </Detail>
    </div>
   </section>
   <section id="entropy" className="ar-chapter">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">02 / Theorem 6.1</p>
     <h2>Half the entropy</h2>
     <p className="ar-lead">Adjoin integer columns one after another. At each prime, some of the expected gain can be lost. Can one budget cover the total loss across every prime?</p>
     <p>The reconstructed system pays for the sizes of the entries, plus the entropy of the weights assigned to them. Paper III constructs a system in which the entry coefficient stays at one and the entropy coefficient falls to one half.</p>
    </div>
    <div className="ar-bounds">
     <div><p className="ar-tag">Original · II, Definition 2.16</p><Eq>{"A+\\operatorname{Ent}(w)"}</Eq></div>
     <span aria-hidden="true">→</span>
     <div><p className="ar-tag">Sharp · III, Theorem 6.1</p><Eq>{"A+\\tfrac12\\operatorname{Ent}(w)"}</Eq></div>
    </div>
    <div className="ar-prose">
     <p>For each ordered spanning test, <strong>one matrix of weights works across all primes</strong>. Its margins retain the initial dimensions and the successive gains in their given order. Both coefficients are optimal in the stated universal class.</p>
     <p>Only the entropy contribution is halved. Start with the sign matrix and then select unequal entries to see why the total cost need not fall by half.</p>
    </div>
    <Entropy/>
    <div className="ar-prose">
     <p className="ar-note">For the sharpness example, <a href="#readout-loss">compare the signed and unsigned readouts in Lab 8</a>.</p>
     <h3>Where the factor of two comes from</h3>
     <p>In the zero-step square case the original bound uses sums of absolute entries along each row. The sharp one uses Euclidean lengths. For the sign matrix, the rows each have absolute sum 2 and length √2. The old product is 4. The new product is 2, exactly the absolute determinant.</p>
     <p>Across all positive column rescalings the sharp estimate in this case is equivalent to Hadamard’s determinant inequality. The full theorem allows a different initial filtration step in every row. Its proof uses signed recovery on whole words, square sums and a careful passage through stabilisation to the local systems.</p>
     <a className="ar-read" href="/research/fixed-prime/section-6#theorem-6-1">Read Theorem 6.1 and its proof →</a>
     <Detail summary="The ordered test and the dual inequality">
      <p>Start from the product of steps Uⱼ. Form Sᵢ by joining the image of the next column to Sᵢ₋₁ until the full space is reached. With V the identity followed by the columns, take nonnegative weights supported on nonzero entries. Row sums equal one. Column sums are the initial masses followed by the ordered increments.</p>
      <Eq>{"A(V,w)=\\sum_{w_{ji}>0} w_{ji}\\log |V_{ji}|,\\quad\\operatorname{Ent}(w)=-\\sum_{w_{ji}>0} w_{ji}\\log w_{ji}"}</Eq>
      <p>The total loss L sums the directed local losses weighted by log p. In an estimate of the form L ≤ aA + b Ent, scalar tests force a ≥ 1. The two-by-two sign test forces b ≥ ½.</p>
      <p>For zero initial steps and a nonsingular integral square matrix B the surviving weights are doubly stochastic and L = log |det B|. With positive column factors cᵢ, the equivalent dual family reads</p>
      <Eq>{"|\\det B|\\prod_i c_i\\le\\prod_j\\left(\\sum_i B_{ji}^2 c_i^2\\right)^{1/2}."}</Eq>
      <a href="/research/fixed-prime/section-8#theorem-8-1">Proposition 8.1 →</a>
     </Detail>
     <p className="ar-note">This is an existence theorem. Whether every previously constructed system satisfies the sharper estimate remains open. The substitution in §8.2 recovers the bound used in the field-abc and Vojta arguments. It gives no automatic improvement in their final numerical constants.</p>
    </div>
   </section>
   <section className="ar-chapter" id="common">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">03 / Theorem 7.1</p>
     <h2>One input, two constructions</h2>
     <p className="ar-lead">The same rational geometric functional H can feed two different parts of the theory. Its value on rational tensors stays fixed throughout.</p>
    </div>
    <div className="ar-map ar-fork">
     <a href="/research/fixed-prime/section-7#theorem-7-1"><span className="ar-tag">Theorem 7.1</span><strong>Rational geometry H</strong><span>Definition 3.1 and the rational product inequality</span></a>
     <svg viewBox="0 0 800 64" aria-hidden="true" preserveAspectRatio="none"><path d="M400 0V14Q400 30 380 30H220Q200 30 200 48V64M400 14Q400 30 420 30H580Q600 30 600 48V64"/><circle cx="400" cy="21" r="4"/></svg>
     <div>
      <a href="/research/fixed-prime/section-3#theorem-3-3"><span className="ar-tag">Theorem 3.3</span><strong>Adelic comparison</strong><span>One extension over the algebraic numbers</span></a>
      <a href="/research/fixed-prime/section-6"><span className="ar-tag">Theorem 6.1</span><strong>Measured system</strong><span>A simultaneous bound at half entropy</span></a>
     </div>
    </div>
    <div className="ar-prose">
     <p>Theorem 7.1 starts from the distinguished functional extracted from the arithmetic flat of Alpöge, Anonymous and Claude. A finite-prime bound removes an allowance for ambient size before any degree is built. The same H now supplies both branches.</p>
     <p>The first branch develops the adelic comparison of OpenAI with the prescribed rational geometry. One extension works across number fields at every positive price, with local degree weights under restriction. The measured construction uses the geometric and local realisations reconstructed in Paper II.</p>
     <p>The common input need not be unique. Neither branch recovers a prescribed H from an arbitrary measured system.</p>
    </div>
   </section>
   <section className="ar-chapter" id="lattices">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">04 / Theorems 10.4, 12.2 and 12.4</p>
     <h2>When rank tends to zero, degree can survive</h2>
     <p className="ar-lead">Paper III returns to the rings A and O of Paper I. It now has a degree on measured spaces from Paper II. Can the ordinary geometry of lattices accommodate a rank of, say, one half?</p>
     <p>Fix the ambient arity, a height scale and an ultrafilter. Subject to a height condition, the subspaces may grow in complexity. A measured lattice pair keeps two integral charts for the same generic space. The original measured estimate already suffices here.</p>
    </div>
    <div className="ar-ledger">
     <article><a href="/research/fixed-prime/section-10#theorem-10-4">10.4 ↗</a><div><h3>One flag for the whole polygon</h3>
      <p>At each real rank s, look for the largest degree among induced subobjects of that rank. A single nested family attains every point of the limiting upper polygon at once. Its rank-zero member can be nonzero and its last member can be smaller than the full object.</p>
      <Eq>{"r_{X_s}=s,\\qquad \\deg X_s=C_X(s)=\\max_{B\\subseteq X,\\ r_B=s}\\deg B"}</Eq>
     </div></article>
     <article><a href="/research/fixed-prime/section-12#theorem-12-2">12.2 ↗</a><div><h3>Comparison beyond the average</h3>
      <p>Take any measurable subset of the rank interval. The integral of the difference of ordered slopes over that subset, with either endpoint contribution independently included or omitted, is bounded by the two chart costs at its length. Apply the inverse map for the reverse comparison.</p>
      <Eq>{"\\deg X=\\ell_X+\\int_0^R q_X(s)\\,ds+r_X^{\\mathrm{end}}"}</Eq>
      <p>In <a href="/research/fixed-prime/section-10#theorem-10-6">Example 10.6</a> two rank-zero objects have the same empty slope distribution. One has degree −1 and its quotient counterpart has degree +1. The endpoints record information the slopes cannot.</p>
     </div></article>
     <article><a href="/research/fixed-prime/section-12#theorem-12-4">12.4 ↗</a><div><h3>How deep at each prime?</h3>
      <p>Knowing which primes divide a number forgets how many times each divides it. The depth formula computes the finite-chart contribution using integer valuation depths, without requiring an integral comparison map.</p>
      <Eq>{"L_a(f,x)=\\lim_{\\mathcal U}\\frac{1}{H_i}\\sum_p(\\log p)\\,M_{ip}(x),\\qquad 0<x<R"}</Eq>
      <p>Here the local term is obtained by minimising the two directed depth expressions in §12.3 over nonnegative integers. In ordinary free lattices, <a href="/research/fixed-prime/section-11#theorem-11-2">Theorem 11.2</a> recovers the polygon of successive minima. Proposition 11.3 brings back the residue-line test for separation.</p>
     </div></article>
    </div>
   </section>
  </div>
  <section className="ar-shadow" id="shadows">
   <div className="ar-inner">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">Shadow Theory / Appendix H, §13 &amp; Paper VI §20</p>
     <h2>What the shadows retain</h2>
     <p className="ar-lead">Two sources produce the same reading. Before asking for more information, decide what you are trying to recover.</p>
     <p>Write f for the observation and g for the target. Recovery is possible precisely when g is constant on each fibre of f. If the test fails, the joint image of (f, g) gives the coarsest refinement retaining the old observation and determining that target.</p>
     <Eq>{"f(s)=f(t)\\quad\\Longrightarrow\\quad g(s)=g(t)"}</Eq>
     <p>The difficulty lies in finding out what the fibres actually contain. The curvature kernel of Paper I computes one such fibre up to translation. The next experiment lets you change another.</p>
    </div>
    <Gaussian/>
    <div className="ar-prose">
     <p>Identical and independent Gaussian steps have exactly the same marginal dimensions. Their intersections have mass ½ and ¼ respectively. Repetition and disjoint support already realise this distinction.</p>
     <p className="ar-note">In <a href="/arithmetic/observatory/flags">Flags</a>, move the two thresholds independently and examine the intersection from above.</p>
     <Detail summary="Two different ways to measure the same pair">
      <p>In <a href="/research/fixed-prime/section-11#theorem-11-6">Example 11.6</a> take nonzero variances, zero thresholds, correlation ρ and angle α = arccos ρ. The disagreement sectors together subtend 2α. With intersection mass w,</p>
      <Eq>{"u+v-2w=\\alpha/\\pi,\\qquad v-w=\\alpha/(2\\pi)."}</Eq>
      <p>The graph degree divided by −log N tends to the first number. The change of finite row loss after summation, divided by log N for N &gt; 1, gives the second exactly. For general masses the leading coefficient g of the negative graph degree recovers w = (u + v − g)/2.</p>
     </Detail>
     <h3>What a change of scale erases</h3>
     <p>Compare <Eq inline>{"2^i"}</Eq> with <Eq inline>{"2^{2i}"}</Eq> on the height scale <Eq inline>{"H_i=i\\log 2"}</Eq>, keeping the pair of steps fixed with w &gt; 0. Each radical equals 2. Both normalised residue losses tend to zero. The normalised integral losses tend to w and 2w. Increasing the depth of the observation restores a distinction that survives the change of scale.</p>
     <Detail summary="Residue loss versus integral loss">
      <p>In <a href="/research/fixed-prime/section-11#theorem-11-5">Proposition 11.5</a> let w be the mass of the intersection of two fixed generated spaces U and V. Apply the matrix below to their direct sum, with identity on each ambient block.</p>
      <Eq>{"B_N=\\begin{pmatrix}1&1\\\\ N&2N\\end{pmatrix}\\otimes I_n"}</Eq>
      <p>For a fixed pair the addition loss bounds the errors in both estimates, independently of N. The radical is the product of the distinct prime divisors.</p>
      <Eq>{"\\begin{aligned}\\Lambda(B_N,U\\oplus V)&=w\\log N+O(1),\\\\ \\Lambda_{\\rm res}(B_N,U\\oplus V)&=w\\log\\operatorname{rad} N+O(1).\\end{aligned}"}</Eq>
      <p>Dividing by the height scale removes the bounded errors. Only the integral term records how many times 2 divides N.</p>
     </Detail>
     <h3>A second reading can break a symmetry</h3>
     <p>One early calculation recovered a formal group logarithm from a weighted heat trace, yet reversing the sign of the marked extension left the trace unchanged. <a href="/research/sequence-fields/appendix-i">Rodgers describes how this led him to look for a sign-sensitive measurement.</a></p>
     <p>In <a href="/research/sequence-fields/appendix-h">Appendix H</a>, a scalar spectrum sees a power up to sign. A calibrated translation changes the input before the second observation. The example below uses the circle calculation, which stands independently of the division-field hypotheses.</p>
    </div>
    <Shift/>
    <div className="ar-prose">
     <p className="ar-note">A suitable shift resolves a sign ambiguity on one circle. In <a href="/arithmetic/observatory/signs">Signs</a>, compare local sign choices after identifying simultaneous reversal.</p>
     <Detail summary="Exact recovery and the sharp noise threshold">
      <p>Let dₙ(x) be distance to the nearest multiple of n. On the unit circle the least eigenvalue is 4π²dₙ(x)²/n². Two readings at shifts differing by s determine x modulo n exactly when 2s is nonzero modulo n. They need not remain sufficient if the squared distances themselves are reduced modulo n.</p>
      <p>For <Eq inline>{"n=7^j"}</Eq> the optimal shift up to reflection is (n − 1)/3. Proposition H.3 gives squared-distance separation (n + 2)/3 there. Uniform recovery from two least eigenvalues with individual absolute errors at most ε requires and suffices that</p>
      <Eq>{"\\varepsilon<\\frac{2\\pi^2(n+2)}{3n^2}."}</Eq>
      <p>At equality the midpoint of a closest pair is ambiguous. Under the additional translation-image, character and orientation hypotheses of H.2, the whole families of division-field degrees, scalar spectra and oriented characters recover respectively the 7-adic valuation, absolute value and signed integer power.</p>
     </Detail>
     <h3>What the prime labels add</h3>
     <p>Assume arithmetic separation (R) and the split elliptic curve and good-prime support of H.7. Even the full family of total logarithmic weights for fixed multiples and rational translates recovers only height. The labelled support of a nonconstant point P determines its sign orbit. A second support after translation by a fixed rational U with 2U ≠ 0 determines P.</p>
     <p><a href="/research/sequence-fields/appendix-h">Proposition H.6</a> gives a sharp tolerance. Count omissions and false inclusions by normalised logarithmic weight. Each report may err by strictly less than one third of its true mass. At equality, a point and its translate by nonzero two-torsion can give ambiguous reports. This is recovery in the limit, with no finite-height decoding algorithm implied.</p>
     <p className="ar-note">These are arithmetic examples of source and readout. Their proofs concern mathematical structures. They establish no physical or cosmological claim about Shadow Theory.</p>
    </div>
    <nav aria-label="Shadow Theory foundations" className="ar-related">
     {measures.map(([slug,name,prompt])=><a key={slug} href={"/source-readout/"+slug}><strong>{name} ↗</strong><span>{prompt}</span></a>)}
    </nav>
   </div>
  </section>
  <div className="ar-inner">
   <section className="ar-chapter" id="integral-images">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">Paper IV / Labs 5–6</p>
     <h2>Finite integral images and two-row reconstruction</h2>
     <p className="ar-lead">Three planes in three-space can share every pairwise sum and every mod-p rank while hiding an integer index m. Rational saturation erases that congruence completely.</p>
     <p>Paper IV studies ordered pairwise saturated triples of lattices in a free lattice of rank d. Putting the first two labels in separate rows and the third into both rows forces a single lift across both coordinates, retaining the index-m congruence in the literal integral image.</p>
     <Eq>{"U:x_1=0,\\quad V:x_2=0,\\quad W:x_1+x_2+m x_3=0\\quad\\Longrightarrow\\quad\\operatorname{im}(u,v,w)/(U\\times V)=\\{(x,y)\\in\\mathbb Z^2:x+y\\equiv 0\\bmod m\\}"}</Eq>
     <p>Explore the quotient diagram below. Slide m from 1 to 12, switch between the literal integral image, rational saturation over Q and the coset split, and click or arrow-navigate any lattice point to inspect its exact lift (u, v, w).</p>
    </div>
    <LiteralImageLab/>
    <div className="ar-prose">
     <p className="ar-note"><a href="/arithmetic/observatory/image">Compare the literal image with its saturation →</a> Then try the motion filter to see which prime factors survive.</p>
     <a className="ar-read" href="/research/integral-images/section-1#fig-lattice">Read Section 1.1 and Figure 1 →</a>
     <h3>Two rows, minimal slots and local classification</h3>
     <p>For pairwise saturated triples of rank <Eq inline>{"d\\ge 1"}</Eq>, Theorem 4.1 recovers both Smith profiles and the local classification at every prime from one indexed size-<Eq inline>{"2d"}</Eq> table with allowance one. For <Eq inline>{"d\\ge 3"}</Eq>, <a href="/research/integral-images/section-4#thm-optimal">Theorem 4.3</a> shows why one row cannot suffice. A fixed two-row experiment needs at least six slots under total unimodularity and five with arbitrary integral directions. The two designs below attain these bounds.</p>
     <Eq>{"\\mathcal D_6=\\big((e,U),(f,V),(e+f,W),(f,U),(e,H),(f,H)\\big),\\qquad \\mathcal D_5=\\big((e,U),(f,V),(e+f,W),(e+2f,H),(f,H)\\big)"}</Eq>
     <p>Compare the one-row blind test, the 6-slot totally unimodular design and the 5-slot minimal design below, contract the dashed H-slot to reveal the quotient multipliers, and inspect the neighbour-decoding and global m = 5 twin examples.</p>
    </div>
    <LocalReconstructionLab/>
    <div className="ar-prose">
     <p className="ar-note">For a simpler counting problem, use <a href="/arithmetic/observatory/residues">Image size in Residues</a> to see how much of a diagonal map can be recovered at one prime.</p>
     <a className="ar-read" href="/research/integral-images/section-4#thm-design">Read Theorem 4.1 and the optimal designs →</a>
     <Detail summary="Divisor decoding, arithmetic surfaces and conditional scope">
      <p><a href="/research/integral-images/section-2#thm-decode">Theorem 2.5</a> inverts the rounded size-2d coefficient table by tracking the cheapest neighbouring count m_p(y) at each trial level. <a href="/research/integral-images/section-3#thm-local">Theorem 3.2</a> classifies pairwise saturated triples locally by two Smith profiles α_p(k) and ζ_p(k), while <a href="/research/integral-images/section-3#prop-global">Proposition 3.3</a> exhibits unboundedly many global classes over Z sharing identical local data.</p>
      <p><a href="/research/integral-images/section-6#thm-cycle">Theorem 6.1</a> constructs a totally unimodular alternating 2N-edge cycle realizing every cyclic cokernel purely from the subspace labels. <a href="/research/integral-images/section-7#thm-resolution">Theorem 7.5</a> translates coefficient tables into ideals on arithmetic surfaces whose minimal simultaneous principalization counts distinct descending slopes of lower convex polygons. <a href="/research/integral-images/section-10#prop-record">Proposition 10.1</a> identifies the least sufficient record in Reflective Mathematics.</p>
      <p>Sections 1 through 9 are unconditional and independent of the global simultaneous inequality. <a href="/research/integral-images/appendix-a#thm-measured">Appendix A (Theorem A.1)</a> imports the measured-subspace laws of Paper II explicitly as hypotheses to extend the cycle calculation to arbitrary real depths.</p>
     </Detail>
     <p className="ar-note">Paper IV is live with its complete author-TeX web edition, dark-mode TikZ figures, source archive and reproducibility scripts. Paper VI integrates these finite integral-image mechanisms with five-coordinate prime returns and arithmetic motion.</p>
    </div>
   </section>
   <section className="ar-chapter" id="open">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">Open questions and frontiers</p>
     <h2>What forces the bound?</h2>
     <p className="ar-lead">For matrices, a determinant explains why some rank must survive. What takes its place for a tensor with many sites, and what remains open after Paper VI?</p>
     <p><a href="/research/fixed-prime/section-14">Paper III, §14</a> asks for an intrinsic geometric law that forces uniform retention at 2 without assuming an equivalent arithmetic estimate. Two earlier questions also remain open: does every earlier measured system already admit the half-entropy estimate, and can the geometry of the two rings alone force the simultaneous sign of the tangent caps needed for separation (<a href="/research/sequence-fields/section-15">Paper I, §15</a>)?</p>
     <p>Paper VI records two additional explicit frontiers: whether the stabilized core record forces the pre-limit matched unweighted ternary experiment of Theorem 13.1 (<a href="/research/common-integral-images/appendix-f#thm-fibre">Appendix F, Theorems F.1–F.2</a>), and whether the functorial marked-period comparison on split genus-two models (<a href="/research/common-integral-images/section-21#thm-periodfunctor">Section 21</a>) can establish uniform noncontraction and arithmetic motion without the separate measured and vanishing inputs.</p>
     <p><a href="/research/common-arithmetic-integers/section-40">Paper V, §40</a> asks which geometric conditions force existence, whether base differentials produce short arithmetic motions and how to recognize simultaneous local laws beyond triples.</p>
     <h3>Trace the argument across papers</h3>
     <p>Try a finite example of <a href="/arithmetic/observatory/motion">arithmetic motion</a> or <a href="/arithmetic/observatory/marks">recovery from marks</a>. These computations leave the general questions above open.</p>
     <p>Follow these selected results to their assumptions, proofs and sources. The discovery index labels proposed connections separately. A proposed link still needs mathematical review.</p>
     <ul className="ar-traces">
      {[
       ["common-integral-images:theorem:11.1","VI · Five-coordinate prime return isometry"],
       ["common-integral-images:theorem:5.2","VI · Exact two-leg Smith sharpness at q = 2"],
       ["common-integral-images:theorem:21.2","VI · Functorial marked-period comparison"],
       ["common-integral-images:theorem:E.7","VI · Product-metric tensor-power barrier"],
       ["common-arithmetic-integers:theorem:A","V · A common arithmetic realization"],
       ["common-arithmetic-integers:theorem:H","V · Diophantine consequences and their assumptions"],
       ["sequence-fields:theorem:10.1","I · The kernel of the comparison map"],
       ["measured-subspaces:theorem:4.12","II · One flat for simultaneous prime powers"],
       ["fixed-prime:theorem:2.2","III · The fixed-prime criterion"],
       ["fixed-prime:theorem:6.1","III · Sharp measured existence"],
       ["fixed-prime:theorem:7.1","III · The common arithmetic input"],
       ["fixed-prime:example:11.6","III · Two angular factors"],
       ["integral-images:theorem:4.1","IV · Two-row local reconstruction"],
       ["integral-images:proposition:10.1","IV · Least sufficient arithmetic record"]
      ].map(([id,label])=><li key={id}><a href={"/discovery?paper="+id.split(":")[0]+"&record="+encodeURIComponent(id)+"#index"}>{label} ↗</a></li>)}
     </ul>
     <a className="ar-read" href="/discovery">Explore the mathematical discovery index →</a>
    </div>
   </section>
   <section id="publications" className="ar-pubs">
    <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
    <p className="ar-tag">The six-paper research library</p>
    <h2>Core research programme · Papers I–VI</h2>
    <p>Each paper has a web edition, an original PDF and a citation you can copy. Papers IV, V and VI also include the LaTeX sources and reproducibility files.</p>
    {papers.map(p=><Citation key={p.id} p={p}/>)}
    <h3>Research, attribution and specialist-review highlights</h3>
    <p>Jeremy Rodgers conceived and directed this programme, set its mathematical objectives and strategy, coordinated the investigations, assessed competing approaches and selected the comparisons. He integrated the earlier research, developed Reflective Mathematics within Shadow Theory and takes responsibility for the manuscripts. AI systems contributed extensively to exploration, proof construction, critical review, computation, verification and manuscript preparation.</p>
    <p>Paper II reconstructs mathematics by Levent Alpöge, Anonymous and Claude. Rodgers used OpenAI’s Codex to trace the Lean source, develop intermediate arguments and compare the exposition with the formal statements. <a href="/research/measured-subspaces/contributions">The verification note</a> distinguishes Lean kernel checks from the separate question of correspondence with prose.</p>
    <p><a href="/research/fixed-prime/references">Paper III</a> identifies their arithmetic inputs, OpenAI’s tensor geometry and adelic comparison, and the earlier measured-degree note where each enters. <a href="/research/integral-images/contributions">Paper IV</a> adds author-TeX web compilation, dark-mode TikZ figures and deterministic Python reproducibility checks. <a href="/research/common-integral-images/section-21">Paper VI</a> synthesizes the six-paper programme on Hexagon v1 (hexagon:2612.03641v1), while Paper V&apos;s 3,480-page monograph has {isPaperVComplete ? `all ${paperVCoverage.totalCount} reader units (abstract, §§1–40, appendices ${paperVCoverage.compiledAppendixSummary}, contributions and references) compiled and indexed` : `its complete main body (§§1–40), abstract, contributions, references and appendices ${paperVCoverage.compiledAppendixSummary} compiled and indexed (${paperVCoverage.compiledCount} of ${paperVCoverage.totalCount} reader units)`} alongside full PDF, source and reproducibility archives. These works are research preprints. No claim of complete formal verification or independent peer review of these manuscripts is made.</p>
    <aside className="ar-review-box" aria-labelledby="ar-review-heading">
     <p className="ar-tag">Paper VI · Questions for specialist review</p>
     <h4 id="ar-review-heading">Seven arguments highlighted for scrutiny in Section 21</h4>
     <p>Sutherland&apos;s checks of the original and readable Lean developments and the finite computations in Appendix D have different scopes; neither verifies Paper VI&apos;s new arguments formally:</p>
     <ul>
      {paperVIReviewHighlights.map(item=><li key={item.href}><a href={item.href}>{item.label}</a>: {item.detail}</li>)}
     </ul>
    </aside>
    <p className="ar-note">The manuscripts are available under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. These web editions add navigation, introductions, transcriptions and interactive illustrations.</p>
    <div className="ar-actions"><a href="/papers">All papers →</a><a href="/research-map">Research map →</a><a href="/source-readout">Source and readout →</a></div>
   </section>
  </div>
 </article>
}
