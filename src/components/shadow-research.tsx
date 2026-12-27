import { Forecast, Echo } from "./sounding-experiments"
import { sourcePapers, paperUrl } from "@/lib/source-readout"
import { shadowFoundation, shadowCompanions } from "@/lib/research-editions"
import Face from "./face"
import TurningPlate from "./turning-plate"
import { faceName } from "@/shadow/worlds"

const paper = shadowFoundation.route
const link = "text-glow hover:underline underline-offset-4"
const links = [
  ["How the framework works", "#shadow-theory"],
  ["Sounding the Source", paper],
  ["The fifth observation", "#internal-observation"],
  ["Reading order", "#research-paths"],
  ["Seven papers", "#chain-heading"],
  ["The vocabulary", "#vocab-heading"],
  ["The Everything Equation", "#ee-heading"],
] as const

export function ShadowContents() {
  return <nav aria-label="Shadow Theory sections" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
    {links.map(([name, href]) => <a className={link} key={href} href={href}>{name} →</a>)}
  </nav>
}

export function ShadowResearch() {
  const related = shadowCompanions
  const companions = sourcePapers().filter(p => p.parentId || p.parentSlug || p.kind === "companion")
  return <>
    <section className="mx-auto max-w-3xl scroll-mt-24 space-y-5 leading-relaxed" id="shadow-theory" aria-labelledby="inside-heading">
      <p className="section-label">The framework</p>
      <h2 id="inside-heading" className="text-3xl sm:text-4xl">Which questions survive an observation?</h2>
      <p>Picture a detector with a single lamp. A flash tells you that the detector fired. It may say very little about what produced the flash. Asking whether it fired and asking which state reached it are two different problems, even with a perfect detector.</p>
      <p>Shadow Theory calls the structure that produces the records the <strong>source</strong>. A preparation can support one or several observable descriptions. Each such <strong>readout</strong> is a shadow. An observer inside the system has access to particular records and operations. Choosing which question to ask next is itself an operation with physical consequences. The <a className={link} href="/monograph/the-architecture-and-central-thesis#13-reflective-mathematical-foundation">mathematical foundation in Section 1.3</a> separates a change of coordinates, a loss of detail in observation and the possibility of several underlying sources.</p>
      <p>Start with the possible source states, identifying descriptions that differ only by a permitted change of coordinates or gauge. Write <i>p</i> for the readout and <i>g</i> for the answer to a question about the reduced state. All states giving the same record form a <strong>fiber</strong>. An exact answer can be read from the record precisely when</p>
      <p className="border-y border-edge py-4 text-center font-serif text-xl" aria-label="For every pair of admissible states, equal readouts imply equal answers">p(s) = p(t) &nbsp; ⟹ &nbsp; g(s) = g(t).</p>
      <p>Why? Any rule that sees only the record must give the same answer twice. Conversely, if all members of a fiber agree, their common answer defines a rule on the attainable records. This is <a className={link} href="/source-readout/source-readout-non-equivalence">descent</a>. To refute it, exhibit two states with the same record and different answers. The <a className={link} href="/source-readout/canonical-minimal-source-completion">minimal completion</a> keeps the record and the answers to the chosen questions together. It distinguishes exactly the cases those questions require. Building a device that can obtain the extra information is a further problem.</p>
      <p>For an experiment, replace one record by the probability laws of all allowed histories. Specify the clock, preparation, reset, available controls and what can cross each interruption. Two sources can agree on every passive observation and disagree after a probe. If they agree even under every permitted intervention, an internal observer has no test at that interface to tell them apart.</p>
    </section>
    <section id="internal-observation" aria-labelledby="sounding-heading" className="fw-sounding mx-auto max-w-3xl scroll-mt-24">
      <p className="section-label">Foundations · internal observation</p>
      <h2 id="sounding-heading" className="mt-3 text-3xl sm:text-4xl"><a href={paper} className={link}>Sounding the Source ↗</a></h2>
      <TurningPlate first={faceName(paper)} className="fw-sounding-plate" whenSeen />
      <p className="mt-3 font-serif text-xl">Quantum Records, Hidden Structure and the Limits of Internal Observation</p>
      <p className="mt-5 leading-relaxed">Jeremy Rodgers calls the comparison of response laws under different probes <a className={link} href={paper + "/section-2#definition-2.1"}>mathematical echolocation</a>. Keep all realizations consistent with the evidence. If none survive, the data and assumptions conflict. If some survive, ask which answers they share, what resources even the least costly one needs and how far their forecasts can differ.</p>
      <p className="mt-4 leading-relaxed">Here the resource is <a className={link} href={paper + "/section-7#definition-7.3"}>coherent width</a>, the largest matrix size allowed in a sector of the tested algebra. Any number of fixed classical alternatives can be mixed. The width concerns the system accessible to this test. A laboratory can contain other equipment.</p>
      <Forecast/>
      <p className="leading-relaxed">If every value in [0, 1] is possible, the best single forecast under worst-case absolute error is 1/2. Its error can still reach 1/2. More data and a different probe are distinct ways to narrow that range. Try changing the probe in the <a className={link} href="#binary-echo">three-level experiment</a>.</p>
      <nav aria-label="Sounding the Source reading options" className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
        <a className={link} href={paper + "/abstract"}>Read from the abstract →</a>
        <a className={link} href={paper + "/section-5#theorem-5.4"}>State recovery theorem →</a>
        <a className={link} href="/discovery?paper=sounding-the-source#index">Find a proof →</a>
        <a className={link} href="/atlas?focus=sounding-the-source">See it in the Atlas →</a>
      </nav>
    </section>
    <section id="research-paths" className="mx-auto max-w-3xl space-y-5 scroll-mt-24 leading-relaxed" aria-labelledby="research-paths-heading">
      <p className="section-label">Research library</p>
      <h2 className="text-3xl sm:text-4xl" id="research-paths-heading">A route through the papers</h2>
      <ol className="space-y-5">
        <li><strong>1. Specify the question.</strong> Start with <a className={link} href="/articles/full-shadow-model">the full model</a> for the physical interpretation. Follow the <a className={link} href="#chain-heading">seven papers in order</a> for descent, obstruction, completion, geometry, dynamics, internal access and the brane example.</li>
        <li><strong>2. Test what an observer can infer.</strong> Read <a className={link} href="/sealed-or-leaky">Sealed or Leaky</a> alongside <a className={link} href={paper + "/section-11"}>the limits of internal inference</a>. A changing commutative record forces a noncommutative source algebra under the <a className={link} href={paper + "/section-3#theorem-3.2"}>positive-energy hypotheses</a>. A unique physical realization does not follow. An inaccessible, uncoupled system can always be appended.</li>
        <li><strong>3. Build the reader.</strong> The <a className={link} href="/source-readout#constructive">five constructive studies</a> work through generation, detection, feedback, certification and sensor choice. Compare the memory retained across a cut in <a className={link} href={paper + "/section-6"}>Section 6</a> with the algebra tested in free motion in <a className={link} href={paper + "/section-7"}>Section 7</a>.</li>
        <li><strong>4. Check a physical model.</strong> The <a className={link} href="/quantum-measurement">measurement programme</a> asks how a record forms. The <a className={link} href="/monograph">TOE monograph</a> proposes a wider architecture. Its studies of <a className={link} href="/source-readout/yang-mills">Yang–Mills</a>, <a className={link} href="/source-readout/gravity-and-holography">gravity and holography</a> and <a className={link} href="/source-readout/spectral-carriers">spectral carriers</a> each have their own physical premises.</li>
        <li><strong>5. Compare inverse problems.</strong> <a className={link} href="/research/reflective-mathematics/chapter-2">Reflective Mathematics</a> uses the same test for descent. In <a className={link} href="/arithmetic/two-geometries">Two Geometries</a> two different arithmetic inputs can leave the same overlap record. The quantum example needs a separate analysis because a measurement can change the subsequent state.</li>
      </ol>
      <details className="fw-more border-y border-edge py-4">
        <summary className="cursor-pointer font-medium text-glow">Technical companions and related measurement papers</summary>
        <ul className="mt-4 divide-y divide-edge">{companions.map(p => <li className="py-3" key={p.id}><a className={link} href={paperUrl(p)}>{p.title}</a><p className="mt-1 text-sm text-mute">{p.description}</p></li>)}
          {related.map(p => <li className="py-3" key={p.id}><a className={link} href={p.route}>{p.headline}</a><p className="mt-1 text-sm text-mute">{p.summary}</p></li>)}
        </ul>
      </details>
      <h3 className="text-2xl">What remains open?</h3>
      <p>The mathematics gives tests within stated models. The wider claim that our experienced world is such a readout is a physical interpretation. The <a className={link} href={paper + "/section-10"}>three experiments</a> are proposals. Whether a particular apparatus meets the isolation and calibration assumptions requires evidence. Claims about a closed universe would also require the laboratory records to belong to the proposed global dynamics with the same joint law.</p>
      <p>For the interpretation of experience, read the <a className={link} href="/consciousness">consciousness programme</a>. For the status of individual claims, use the <a className={link} href="/problems">research register</a> and <a className={link} href="/discovery?leadPaper=sounding-the-source#questions">cross-domain proposals</a>.</p>
    </section>
  </>
}

export function ShadowEcho() {
  return <section className="mx-auto max-w-3xl" aria-labelledby="probe-heading">
    <p className="section-label">Changing the probe</p>
    <h2 id="probe-heading" className="mt-3 text-3xl">What a second measurement adds</h2>
    <Echo/>
  </section>
}

export function SoundingLink() {
  return <aside className="my-10 flex items-center gap-5 border-y border-edge py-6" aria-label="Shadow Theory research">
    <Face href={paper}/>
    <div className="min-w-0">
      <p className="section-label">Shadow Theory · internal observation</p>
      <h2 className="mt-2 text-2xl"><a className={link} href={paper}>Sounding the Source ↗</a></h2>
      <p className="mt-2 leading-relaxed text-mute">What can four detector readings tell you about the fifth? <a className={link} href="/framework#internal-observation">Try the experiment</a> and follow the proof from the record to the limits on a hidden source.</p>
    </div>
  </aside>
}
