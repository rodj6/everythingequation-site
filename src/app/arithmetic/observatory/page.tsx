import {guides} from "./guide"
import {base, Identity, metadataFor, ObservatoryResearch, plates, Prints} from "./exhibits"

export const metadata=metadataFor()

// Start times in the supplied 24 fps film. The link at each stop opens the
// corresponding example without forcing playback or downloading the film.
const stops=[
  ["00:00",1,"Each thread multiplies by a prime. All 24 orders lead from 1 to 210."],
  ["00:07",2,"13 and 29 agree modulo 16. The fifth binary digit separates them."],
  ["00:13",5,"For axes scaled by 12 and 30, the first layer sees 180. The next sees 360."],
  ["00:19",6,"Two slopes share a hidden point. The full, local, motion and saturated indices are 12, 4, 3 and 1."],
  ["00:28",9,"At zero, both independent cuts pass with probability one quarter."],
  ["00:35",11,"Each turn triples the denominator. Multiplication by 12 loses one layer at 3."],
  ["00:43",12,"Two returns have cosine 1/2. Their denominators differ by a factor of 84."],
  ["00:50",15,"Subtract mark 12 from 31. The walk closes in 29 additions at 3 and 51 at 5."],
  ["00:57",16,"For target 1478, the 27th probe leaves two candidates. The next leaves one."],
  ["01:05",17,"A thin tetrahedron represents the distances at 210. At 330 a squared length would be negative."],
] as const

export default function Observatory(){
  return <>
    <Identity/>
    <header className="ao-hero landing-hero is-split">
      <div>
        <div className="ao-kicker">Ten instruments · Six core papers</div>
        <h1>Arithmetic<br/><em>Observatory</em></h1>
        <p>Start at 1. Each coloured thread multiplies your number by a prime. How many different paths lead to 210?</p>
        <div className="ao-launch">
          <a className="ao-primary btn-lit" href={base+"/divisors"}>Explore the lattice →</a>
          <a href="#tour">Watch the tour · 1:15</a>
        </div>
      </div>
      <a href={base+"/divisors"} aria-label="Open Divisors at 210">
        <img fetchPriority="high" src="/observatory/lit/lattice.webp" width="1302" height="1174" alt="Sixteen divisors on five levels. The highlighted path goes from 1 through 2, 6 and 30 to 210."/>
      </a>
    </header>

    <section className="ao-section" id="instruments">
      <div className="ao-kicker">Jeremy Rodgers · The Arithmetic Behind the Shadows</div>
      <h2>What survives a measurement?</h2>
      <p className="ao-lead">Change one number, move the cut or take a step. The instruments lead back to the <a href="/arithmetic">six core papers</a>.
        The Signs experiment also led to the first <a href="#research">Observatory publication</a>.</p>
      <ol className="ao-index">{guides.map((g,i)=>
        <li key={g.slug}><a className="lit" href={base+"/"+g.slug}>
          <img src={"/observatory/lit/"+g.slug+".webp"} width="920" height="640" alt="" aria-hidden loading="lazy" decoding="async"/>
          <b>{String(i+1).padStart(2,"0")}</b><strong>{g.name}</strong>
          <span>{g.question}</span><i aria-hidden>↗</i>
        </a></li>)}</ol>
    </section>

    <ObservatoryResearch/>
    <section className="ao-section" id="tour">
      <div className="ao-kicker">A silent film · 75 seconds</div>
      <h2>From one thread to four points</h2>
      <video src="/observatory/Observatory_Tour.mp4" width="1600" height="900" controls playsInline
        preload="none" poster="/observatory/tour.webp" aria-label="Observatory tour with on-screen captions" aria-describedby="sequence">
        <a href="/observatory/Observatory_Tour.mp4">Open the captioned film</a>
      </video>
      <details id="sequence">
        <summary>Read the film and open each experiment</summary>
        <ol>{stops.map(([time,number,description])=><li key={time}>
          <a href={plates[number-1].href}><b>{time}</b> {description} ↗</a>
        </li>)}</ol>
      </details>
    </section>

    <section className="ao-section" id="plates">
      <div className="ao-kicker">A guided comparison · A = 12, B = 5</div>
      <h2>One integer, three images</h2>
      <p className="ao-lead">Watch the same 709 lattice points. Each new measurement admits more pairs.
        Choose <strong>Follow A</strong> inside an instrument to trace the missing factors prime by prime.</p>
      <a href="/observatory/One_Integer_Three_Images.png">
        <img src="/observatory/triptych.webp" loading="lazy" width="1800" alt="Open the original comparison of the full image, motion dual and saturation."/>
      </a>
      <div className="ao-comparison">
        {[[0,"Full image","12","Keep both powers of 2 and the factor 3."],[2,"Motion dual","3","The exponent 2 vanishes modulo 2."],[3,"Saturation","1","Every integer point passes."]].map(([mode,name,n,text])=>
          <a key={mode} href={base+"/image?a=12&b=5&visible=1&stripe="+mode}><b>Index {n}</b><strong>{name} →</strong>{text}</a>
        )}
      </div>
      <details><summary>Explore all 21 original plates</summary>
        <p>Open a plate to reproduce its settings. The PNG links preserve the original illustrations, including their original labels.</p>
        <Prints items={plates}/>
      </details>
    </section>
    <section className="ao-section" id="books">
      <div className="ao-kicker">Original Observatory editions · PDF</div>
      <h2>Books for the workbench</h2>
      <div className="ao-notes">
        <div>
          <h3><a href="/observatory/Field_Guide.pdf">Field Guide ↗</a></h3>
          <p>24 illustrated pages. The guide describes the original offline application. Open Field notes in any live instrument for today’s controls.</p>
          <h3><a href="/observatory/Mathematical_Companion.pdf">Mathematical Companion ↗</a></h3>
          <p>11 pages connecting the instruments to the papers. Pages 10–11 distinguish two reconstruction questions.</p>
          <h3><a href="/observatory/Research_Findings.pdf">Research Findings ↗</a></h3>
          <p>Three supplementary notes with separate page numbering. Start with <a href="/observatory/Research_Findings.pdf#page=1">images and signs</a>, <a href="/observatory/Research_Findings.pdf#page=6">return orbits</a> or <a href="/observatory/Research_Findings.pdf#page=9">fixed probes</a>.</p>
          <p>Follow the <a href="/observatory/Research_Findings.pdf#page=2">grid comparison</a> and
            the <a href="/observatory/Research_Findings.pdf#page=4">cost of one global sign</a> into
            <a href="/research/two-geometries/section-1#sub-1.3"> the paper’s account of the original experiment</a>.</p>
        </div>
        <aside>
          <h3>Reading the evidence</h3>
          <p>The instruments explore finite examples and projections. Their calculations illustrate parts of the published arguments. The research notes add separate deductions.</p>
          <p>The notes describe a 116-page copy of Paper VI. Our links use the 117-page Hexagon edition. Add one to the printed page number for the cover. The live guides link directly to the relevant passages.</p>
          <p>The measured cuts in <a href={base+"/flags"}>Flags</a> and finite walks in <a href={base+"/marks"}>Marks</a> offer entry points to the programme. These examples leave open the identification with the entire proposed absolute shtuka. See <a href="/research/common-integral-images/section-21#sub-4">the conclusion of Paper VI, §21</a> for the distinction.</p>
          <p>Interactive exhibition · <a href="/arithmetic/absolute-shtuka">The Absolute Shtuka — The Object Revealed</a>. Three different marks can give the same return lattices. What measurement tells them apart? For the marks and the prime returns, read <a href="/arithmetic/absolute-shtuka/mathematics/spec#spec-7">The geometric member</a>.</p>
          <p><a href={base+"/manifest.json"}>Instrument and source data · JSON ↗</a></p>
        </aside>
      </div>
    </section>
    <nav className="ao-end" aria-label="Continue exploring">
      <a href="/arithmetic">← The arithmetic programme</a><a href="/arithmetic/absolute-shtuka">The Absolute Shtuka →</a><a href="#instruments">Choose an instrument ↑</a>
    </nav>
  </>
}
