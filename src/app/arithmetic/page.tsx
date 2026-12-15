import type {Metadata} from "next"
import {site} from "@/config/site"
import type {ReactNode} from "react"
import katex from "katex"
import {arithmeticPublication, arithmeticProgramme} from "@/lib/arithmetic-publications"
import catalog from "@content/research-editions/catalog.json"
import abstracts from "./abstracts.json"
import {Dial} from "./dial"
import {Prime,Entropy,Gaussian,Shift,CopyCitation} from "./experiments"
import "./arithmetic.css"

export const dynamic = "force-static"
const title="The Arithmetic Behind the Shadows"
const description="Can one prime detect a global arithmetic law? Explore Jeremy Rodgers’s three preprints on rational sequence fields, measured subspaces and sharp entropy bounds."
const image={url:"/arithmetic-preview.png",width:1200,height:630,alt:"The Arithmetic Behind the Shadows. An integer branches into its residues at successive powers of two."}
const keywords=["Arithmetic geometry","Shadow Theory","adelic tensor comparison","rational sequence fields","Gaussian filtrations","Arakelov degree","entropy bounds","measured lattices"]
export const metadata:Metadata={
 title,description,keywords,authors:[{name:"Jeremy Rodgers"}],alternates:{canonical:"/arithmetic"},
 openGraph:{type:"website",title,description,url:"/arithmetic",siteName:site.name,images:[image]},
 twitter:{card:"summary_large_image",title,description,images:[image.url]}
}
const ids=["sequence-fields","measured-subspaces","fixed-prime"] as const
const papers=ids.map(id=>{
 const record=catalog.find(p=>p.id===id)
 if(!record) throw Error("Missing arithmetic publication "+id)
 return {...record,abstract:abstracts[id]}
})
const schema={
 "@context":"https://schema.org", ...arithmeticProgramme, description, keywords,
 hasPart:papers.map(p=>arithmeticPublication(p.id))
}

function Eq({children,inline=false}:{children:string,inline?:boolean}){
 const html=katex.renderToString(children,{displayMode:!inline,throwOnError:true,strict:"error",trust:false})
 return inline?<span dangerouslySetInnerHTML={{__html:html}}/>:<div className="ar-eq" tabIndex={0} dangerouslySetInnerHTML={{__html:html}}/>
}
function Detail({summary,children}:{summary:string,children:ReactNode}){
 return <details className="ar-detail"><summary>{summary}</summary><div>{children}</div></details>
}
const roman=["I","II","III"]
function Citation({p,i}:{p:typeof papers[number],i:number}){
 const bib=["@misc{rodgers2026"+p.id.replaceAll("-","")+",","  author = {Rodgers, Jeremy},","  title = {{"+p.title+"}},","  year = {2026},","  publisher = {Zenodo},","  note = {Research preprint},","  doi = {"+p.doi+"},","  url = {https://doi.org/"+p.doi+"}","}"].join("\n")
 return <article id={"publication-"+p.id} className="ar-cite">
  <p className="ar-tag">Paper {roman[i]} · {p.pages} pages</p>
  <h3><a href={"/research/"+p.id}>{p.title}</a></h3>
  <p>{p.author} · <time dateTime={p.date}>15 December 2026</time> · Zenodo · Preprint</p>
  <a href={"https://doi.org/"+p.doi}>DOI {p.doi}</a>
  <div className="ar-actions">
   <a className="ar-cta" href={"/research/"+p.id}>Read paper {roman[i]} →</a>
   <a href={p.pdf}>View PDF</a><a href={p.pdf} download>Download PDF ↓</a>
   <a href={p.recordUrl}>Zenodo ↗</a><a href={"/research-data/work/"+p.id+".json"}>Research index</a>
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
function Progression(){
 return <nav aria-label="How the three papers connect" className="ar-map">
  <div>
   <a href="#geometry"><span className="ar-tag">I · Independent geometry</span><strong>Two rings, one field</strong><span>Degree and curvature</span></a>
   <a href="#reconstruction"><span className="ar-tag">II · Reconstruction</span><strong>Measured subspaces</strong><span>Gaussian steps and local losses</span></a>
  </div>
  <svg viewBox="0 0 800 64" aria-hidden="true" preserveAspectRatio="none"><path d="M200 0V12Q200 30 218 30H382Q400 30 400 48V64M600 0V12Q600 30 582 30H418Q400 30 400 48" /><circle cx="400" cy="39" r="4"/></svg>
  <a href="#synthesis"><span className="ar-tag">III · Extension</span><strong>One prime and a sharper bound</strong><span>One rational input for two comparisons</span></a>
  <svg viewBox="0 0 800 48" aria-hidden="true" preserveAspectRatio="none"><path d="M400 0V48"/><circle cx="400" cy="24" r="4"/></svg>
  <a href="#lattices"><span className="ar-tag">III · Synthesis</span><strong>Measured lattices</strong><span>Flags, ordered slopes and recovery</span></a>
 </nav>
}

export default function Arithmetic(){
 return <article className="page-bleed ar">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replaceAll("<","\\u003c")}}/>
  <header className="ar-hero">
   <div className="ar-inner">
    <div className="ar-hcopy">
     <p className="ar-tag">Shadow Theory <span> / </span> Arithmetic geometry</p>
     <h1>The Arithmetic<br/>Behind the<br/><em>Shadows</em></h1>
     <p className="ar-deck">A search for the underlying structure of number theory</p>
     <p className="ar-by">Jeremy Rodgers <span>·</span> Three research preprints</p>
     <div className="ar-actions"><a className="ar-cta" href="#synthesis">Explore the results ↓</a><a href="#publications">Read the papers</a></div>
    </div>
    <Dial/>
   </div>
  </header>
  <noscript><style>{".ar .ar-control,.ar .ar-slider,.ar button{display:none}"}</style><p className="ar-prose">The figures show the initial worked examples. Enable JavaScript to change their inputs. All papers, theorem links and citations remain available below.</p></noscript>
  <nav id="arithmetic-contents" aria-label="Arithmetic sections" className="ar-index"><div className="ar-inner">
   <a href="#question">The question</a><a href="#programme">Three papers</a><a href="#one-prime">One prime</a><a href="#entropy">Entropy</a><a href="#lattices">Lattices</a><a href="#shadows">Shadow Theory</a><a href="#open">Open questions</a><a href="#publications">Publications</a>
  </div></nav>
  <section id="question" className="ar-inner ar-opening">
   <div className="ar-prose">
    <p className="ar-tag">The question that started the investigation</p>
    <h2>How much arithmetic can one prime see?</h2>
    <p className="ar-lead">13 and 29 leave the same remainder when divided by 16. Double the modulus and they separate. The difference was there all along. The first measurement could never reveal it.</p>
    <p>Now turn that question around. If we keep using the same prime, but allow every depth and every finite tensor format, can the resulting tests decide an inequality that involves <em>all</em> primes and the ordinary absolute value?</p>
    <p>The third paper gives a precise yes for one rational product inequality. Along the way, the investigation found a sharper bound for a second arithmetic construction.</p>
    <p>Jeremy Rodgers began with a wider question. Could apparently separate problems in number theory reflect a common structure? The announcement by Levent Alpöge, Anonymous and Claude concerning a proposed absolute shtuka over <Eq inline>{"\\operatorname{Spec}\\mathbb Z"}</Eq> gave the search a direction. What could be built independently, and what could be compared once the Lean 4 source was public?</p>
   </div>
   <div id="programme"><h2>Three papers, one investigation</h2><Progression/>
    <p className="ar-note">Follow a branch to its argument. These arrows trace the investigation. Paper I supplies the two rings for the lattice theory. The fixed-prime criterion itself starts from laws on tensors.</p>
   </div>
  </section>
  <div className="ar-inner ar-pair">
   <section id="geometry">
    <p className="ar-tag">I / Independent construction</p>
    <h2>Two ways to be small</h2>
    <p>A rational number can be small in ordinary size and still have an enormous denominator. Paper I lets those two tests define different rings inside a single field of rational sequences.</p>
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
    <a className="ar-read" href="/research/measured-subspaces">Read Paper II →</a>
   </section>
  </div>
  <section className="ar-focus" id="synthesis">
   <div className="ar-inner">
    <p className="ar-tag">III / The principal paper</p>
    <h2>Beyond reconstruction</h2>
    <p className="ar-lead">Once the two constructions could be read side by side, a sharper question emerged. How much of the arithmetic input is really needed, and how much does the comparison have to cost?</p>
    <a className="ar-read" href="/research/fixed-prime">Read the complete fixed-prime paper →</a>
   </div>
  </section>
  <div className="ar-inner">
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
     <p className="ar-tag">Shadow Theory / Appendix H and §13</p>
     <h2>What the shadows retain</h2>
     <p className="ar-lead">Two sources produce the same reading. Before asking for more information, decide what you are trying to recover.</p>
     <p>Write f for the observation and g for the target. Recovery is possible precisely when g is constant on each fibre of f. If the test fails, the joint image of (f, g) gives the coarsest refinement retaining the old observation and determining that target.</p>
     <Eq>{"f(s)=f(t)\\quad\\Longrightarrow\\quad g(s)=g(t)"}</Eq>
     <p>The difficulty lies in finding out what the fibres actually contain. The curvature kernel of Paper I computes one such fibre up to translation. The next experiment lets you change another.</p>
    </div>
    <Gaussian/>
    <div className="ar-prose">
     <p>Identical and independent Gaussian steps have exactly the same marginal dimensions. Their intersections have mass ½ and ¼ respectively. Repetition and disjoint support already realise this distinction.</p>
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
   <section className="ar-chapter" id="open">
    <div className="ar-prose">
     <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
     <p className="ar-tag">Open questions</p>
     <h2>What forces the bound?</h2>
     <p className="ar-lead">For matrices, a determinant explains why some rank must survive. What takes its place for a tensor with many sites?</p>
     <p><a href="/research/fixed-prime/section-14">Paper III, §14</a> asks for an intrinsic geometric law that forces uniform retention at 2 without assuming an equivalent arithmetic estimate. The paper gives examples of geometries satisfying the criterion. It leaves the deeper mechanism open.</p>
     <p>Two other questions remain. Does every earlier measured system already admit the half-entropy estimate? Can the geometry of the two rings alone force the simultaneous sign of the tangent caps needed for separation, as asked in <a href="/research/sequence-fields/section-15">Paper I, §15</a>?</p>
     <h3>Trace the argument across papers</h3>
     <p>The discovery index connects each result to its assumptions, proof and sources. Proposed links are flagged for review.</p>
     <ul className="ar-traces">
      {[
       ["sequence-fields:theorem:10.1","I · The kernel of the comparison map"],
       ["measured-subspaces:theorem:4.12","II · One flat for simultaneous prime powers"],
       ["fixed-prime:theorem:2.2","III · The fixed-prime criterion"],
       ["fixed-prime:theorem:6.1","III · Sharp measured existence"],
       ["fixed-prime:theorem:7.1","III · The common arithmetic input"],
       ["fixed-prime:example:11.6","III · Two angular factors"]
      ].map(([id,label])=><li key={id}><a href={"/discovery?paper="+id.split(":")[0]+"&record="+encodeURIComponent(id)+"#index"}>{label} ↗</a></li>)}
     </ul>
     <a className="ar-read" href="/discovery">Explore the mathematical discovery index →</a>
    </div>
   </section>
   <section id="publications" className="ar-pubs">
    <a className="ar-up" href="#arithmetic-contents">Contents ↑</a>
    <p className="ar-tag">The research library</p>
    <h2>Research publications</h2>
    <p>Complete reading editions with proofs, examples, appendices where present and references. The downloadable PDFs preserve the published notation. Use the original typesetting to check ambiguous symbols in the selectable transcripts.</p>
    {papers.map((p,i)=><Citation key={p.id} p={p} i={i}/>)}
    <h3>Research and attribution</h3>
    <p>Jeremy Rodgers conceived and directed this programme, set its mathematical objectives and strategy, coordinated the investigations, assessed competing approaches and selected the comparisons. He integrated the earlier research, developed the Shadow Theory interpretation and takes responsibility for the manuscripts. AI systems contributed extensively to exploration, derivations, computation, criticism, verification and manuscript preparation.</p>
    <p>Paper II reconstructs mathematics by Levent Alpöge, Anonymous and Claude. Rodgers used OpenAI’s Codex to trace the Lean source, develop intermediate arguments and compare the exposition with the formal statements. <a href="/research/measured-subspaces/contributions">The verification note</a> distinguishes Lean kernel checks from the separate question of correspondence with prose.</p>
    <p><a href="/research/fixed-prime/references">Paper III</a> identifies their arithmetic inputs, OpenAI’s tensor geometry and adelic comparison, and the earlier measured-degree note where each enters. The three works are research preprints. The Lean development concerns the original construction. No claim of complete formal verification or independent peer review of these manuscripts is made.</p>
    <p className="ar-note">The manuscripts are available under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. These web editions add navigation, introductions, transcriptions and interactive illustrations.</p>
    <div className="ar-actions"><a href="/papers">All papers →</a><a href="/research-map">Research map →</a><a href="/source-readout">Source and readout →</a></div>
   </section>
  </div>
 </article>
}
