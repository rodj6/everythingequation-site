import type { Metadata } from "next"
import { site } from "@/config/site"
import { arithmeticPublication, reflectivePreview, reflectiveProgramme } from "@/lib/arithmetic-publications"
import { researchEditions } from "@/lib/research-editions"
import { jsonLdText } from "@/lib/json-ld"
import ReflectiveInstruments from "./instruments"
import "../arithmetic/two-geometries/feature.css"
import "./reflective.css"

const [book, bridge, groups] = ["reflective-mathematics", "arithmetic-spectral-bridge", "heat-ratio-law"]
  .map((id) => researchEditions.find((p) => p.id === id)!)
const description = "What does an observation determine about its source? Read the complete monograph Reflective Mathematics and two companion papers on integral maps, finite abelian groups, marked frames and persistent settings, with four interactive experiments."

export const metadata: Metadata = {
  title: "Reflective Mathematics",
  description,
  keywords: book.keywords,
  authors: [{ name: book.author }],
  alternates: { canonical: "/reflective" },
  twitter: { card: "summary_large_image", title: "Reflective Mathematics", description, images: [reflectivePreview] },
  openGraph: { type: "website", url: "/reflective", title: "Reflective Mathematics", description, images: [reflectivePreview] },
}

/** Two maps into the plane, reduced modulo 5. Monograph, §1.1. */
function Hero() {
  const dots = Array.from({ length: 5 }, (_, i) => i)
  const plane = (x: number, label: string, vertical: boolean) => <g transform={`translate(${x} 34)`}>
    <rect x="-13" y="-13" width="146" height="146" rx="9" fill="url(#rm-pane)" stroke="url(#rm-brass)" strokeWidth="5" className="rm-solid" />
    <rect x="-15.7" y="-15.7" width="151.4" height="151.4" rx="11" fill="none" stroke="#000" strokeOpacity=".8" />
    {dots.map((i) => <path key={i} d={`M0 ${i * 30}H120M${i * 30} 0V120`} stroke="#a9dbe4" strokeWidth=".8" opacity=".32" />)}
    <path d={vertical ? "M0 120V0" : "M0 120H120"} stroke={vertical ? "#9fdbe4" : "#ffd793"} strokeWidth="2.4" className="rm-thread" />
    {dots.map((i) => <circle key={i} className="rm-bead" cx={vertical ? 0 : i * 30} cy={vertical ? 120 - i * 30 : 120} r="7" fill={vertical ? "url(#rm-pearl)" : "url(#rm-gold)"} />)}
    <text x="60" y="-21" textAnchor="middle" fontSize="13" fill="currentColor">{label}</text>
  </g>
  return <figure>
    <svg viewBox="0 -6 360 291" role="img" aria-label="The map n to (2n, 0) occupies five points on the horizontal axis modulo 5. The map n to (0, 2n) occupies five points on the vertical axis. Both are counted as 5.">
      <defs>
        <linearGradient id="rm-brass" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0cb" /><stop offset=".18" stopColor="#c4934f" /><stop offset=".4" stopColor="#57391b" /><stop offset=".6" stopColor="#e9c485" /><stop offset=".8" stopColor="#7c5628" /><stop offset="1" stopColor="#2e1f10" /></linearGradient>
        <linearGradient id="rm-pane" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2a3f49" /><stop offset=".5" stopColor="#0d171d" /><stop offset="1" stopColor="#13262f" /></linearGradient>
        <radialGradient id="rm-gold" cx=".34" cy=".28" r=".8"><stop stopColor="#fffdf4" /><stop offset=".3" stopColor="#ffd793" /><stop offset="1" stopColor="#8a5a25" /></radialGradient>
        <radialGradient id="rm-pearl" cx=".34" cy=".28" r=".8"><stop stopColor="#fff" /><stop offset=".35" stopColor="#d8f1f5" /><stop offset="1" stopColor="#4c7f8b" /></radialGradient>
        <radialGradient id="rm-bowl" cx=".36" cy=".26" r=".85"><stop stopColor="#4c6d78" /><stop offset=".45" stopColor="#14242c" /><stop offset="1" stopColor="#060c10" /></radialGradient>
      </defs>
      {plane(28, "n ↦ (2n, 0)", false)}
      {plane(212, "n ↦ (0, 2n)", true)}
      <path d="M88 172L160 222" stroke="#ffd793" strokeWidth="2.2" className="rm-thread" fill="none" />
      <path d="M272 172L200 222" stroke="#9fdbe4" strokeWidth="2.2" className="rm-thread" fill="none" />
      <circle cx="180" cy="238" r="29" fill="url(#rm-bowl)" stroke="url(#rm-brass)" strokeWidth="5" className="rm-solid" />
      <text x="180" y="246" textAnchor="middle" fontSize="24" fill="var(--tg-ivory)">5</text>
    </svg>
    <figcaption>Two maps modulo 5. An observer who counts the occupied points receives the same number from both, here and at every
      prime power. Which axis carries the image has been lost. <a href={book.route + "/section-1-1"}>Read §1.1</a></figcaption>
  </figure>
}

const evidence: { result: string; href: string; where: string; holds: string; limit: string }[] = [
  { result: "Smith depths from counts", href: bridge.route + "/section-1#theorem-1.1", where: "Paper I, Theorem 1.1",
    holds: "All image sizes modulo powers of one prime determine the Smith multiplicities at that prime.",
    limit: "They do not place the image in its lattice. A finite prefix leaves deeper pivots open." },
  { result: "Two unlabelled histograms", href: bridge.route + "/section-7#theorem-7.7", where: "Paper I, Theorem 7.7",
    holds: "Ratio histograms at two distinct known durations determine a finite law on three or more nonnegative depths.",
    limit: "One level loses its location. Two levels can exchange their weights." },
  { result: "Groups from heat ratios", href: groups.route + "/section-1#theorem-1.1", where: "Paper II, Theorem 1.1",
    holds: "The complete law on pairs of different characters determines the group and the rate at each prime.",
    limit: "The statement concerns an exact law. Sampling and rounding need the separate bounds of Section 8." },
  { result: "Seven marked frames", href: book.route + "/section-23-2#theorem-23.2", where: "Monograph, Theorem 23.2",
    holds: "The signed comparisons of one displayed configuration determine its seven frames up to a common rotation and reversal.",
    limit: "No list of seventeen signed pairs suffices for it (Theorem 23.14). Some numerical refinements are computer-assisted." },
  { result: "The cubic eigenspace", href: book.route + "/section-26-1#theorem-26.2", where: "Monograph, Theorem 26.2",
    holds: "The operator at the prime 3 has the seven-dimensional space of cubics as an entire eigenspace.",
    limit: "Its eigenvalue 4/9 lies inside the continuous band of the spectrum, so no gap isolates it (Theorem 26.16)." },
  { result: "Nine trials, or ten", href: book.route + "/section-45-7#theorem-45.15", where: "Monograph, Theorem 45.15",
    holds: "Nine trials suffice against a displacement specified in advance. One universal question needs ten.",
    limit: "The count assumes a coherent partition, labelled shapes and integral positive questions. Section 46.12 asks for the depth in general." },
]

export default function Reflective() {
  const works = [book, bridge, groups]
  const chapters = book.chapters.filter((c) => /^chapter-\d+$/.test(c.slug))
  const parts = book.chapters.filter((c) => /^part-/.test(c.slug)).map((part, i, all) => {
    const from = book.chapters.indexOf(part), to = all[i + 1] ? book.chapters.indexOf(all[i + 1]) : Infinity
    return { part, items: chapters.filter((c) => { const at = book.chapters.indexOf(c); return at > from && at < to }) }
  })
  const appendices = book.chapters.filter((c) => /^appendix-[a-z]$/.test(c.slug))
  const schema = {
    "@context": "https://schema.org", ...reflectiveProgramme, description,
    author: { "@type": "Person", name: book.author },
    hasPart: works.map((p) => ({ ...arithmeticPublication(p.id)!, isPartOf: { "@id": reflectiveProgramme["@id"] } })),
    image: site.url + "/reflective-preview.png",
  }
  const row = (c: (typeof chapters)[number]) => <li key={c.slug}><a href={book.route + "/" + c.slug}><span>{c.number}</span>{c.title}</a></li>
  return <article className="tg">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(schema) }} />
    <header className="tg-hero rm-hero landing-hero is-split">
      <div>
        <p className="section-label">{reflectiveProgramme.name}</p>
        <h1>Reflective Mathematics</h1>
        <p className="tg-subtitle">What does an observation determine about its source?</p>
        <p className="tg-meta">Jeremy Rodgers · December 2026 · One monograph and two papers · Zenodo preprints</p>
        <p className="tg-lead">Two different objects can answer every question an instrument is able to ask in exactly the same way.
          When that happens, no longer experiment with the same instrument will separate them. These works ask which features every
          compatible source must share, and what has to be added to recover the rest.</p>
        <nav className="tg-actions" aria-label="Read or explore">
          <a href={book.route}>Read the monograph →</a>
          <a href="#returns">Try the experiments ↓</a>
          <a href={"/discovery?paper=" + book.id + "#index"}>Search the results</a>
        </nav>
      </div>
      <Hero />
    </header>
    <nav className="tg-index" aria-label="On this page">
      <a href="#works">Publications</a>
      <a href="#returns">01 · Counts</a>
      <a href="#heat-ratios">02 · Heat ratios</a>
      <a href="#frames">03 · Frames</a>
      <a href="#persistence">04 · Persistence</a>
      <a href="#contents">Chapters</a>
      <a href="#evidence">What is proved</a>
    </nav>
    <section id="works" className="rm-section">
      <p className="section-label">Publications</p>
      <h2>Three complete editions</h2>
      <div className="rm-works">{works.map((p, i) => <div key={p.id}>
        <p className="section-label">{["Monograph", "Paper I", "Paper II"][i]} · {p.pages.toLocaleString("en-US")} pages · {p.version}</p>
        <h3><a href={p.route}>{p.headline}</a></h3>
        <p>{p.summary}</p>
        <nav className="tg-actions" aria-label={p.headline}><a href={p.route + "/abstract"}>Read</a><a href={p.pdf}>PDF</a><a href={"/papers/" + p.id}>Citation</a><a href={"https://doi.org/" + p.doi}>DOI</a></nav>
      </div>)}</div>
      <div className="rm-prose">
        <p>The papers can be read first. Paper I turns the output counts of an integral matrix into a spectrum and asks how much of it
          survives when only ratios remain. Paper II starts from such ratios for an unknown finite abelian group. The monograph proves
          these results again in a wider setting, and <a href={book.route + "/section-a-4"}>Appendix A.4</a> matches the statements.
          It then moves to frames in space, integral realizations of them, and experiments in which a hidden setting must recur.</p>
        <p>The programme grew out of the <a href="/source-readout">source and readout questions</a> of <a href="/framework">Shadow Theory</a>, and Chapters 6 and 7
          build on <a href="/arithmetic">The Arithmetic Behind the Shadows</a>. <a href={book.route + "/appendix-a"}>Appendix A</a> gives the history.</p>
        <p>Try <a href="/discovery#unit-direction">the same matrix in both papers</a>. Then ask whether the two lists of depths in Paper I could give <a href="/discovery#six-levels">the same quantum return curve</a> in the setting of <a href="/research/sounding-the-source">Sounding the Source</a>.</p>
      </div>
    </section>
    <ReflectiveInstruments />
    <section id="contents" className="rm-section">
      <p className="section-label">The monograph</p>
      <h2>Forty-six chapters and six appendices</h2>
      <div className="rm-parts">
        {parts.map(({ part, items }) => <div key={part.slug}><h3><a href={book.route + "/" + part.slug}>Part {part.number}. {part.title}</a></h3><ol>{items.map(row)}</ol></div>)}
        <div><h3>Technical appendices</h3><ol>{appendices.map(row)}</ol></div>
        <div><h3>Finding your way</h3><ol>
          {["guide-to-the-monograph", "mathematical-conventions", "principal-results", "notation-index", "subject-index", "references"].map((slug) => {
            const c = book.chapters.find((x) => x.slug === slug)!
            return <li key={slug}><a href={book.route + "/" + slug}><span>·</span>{c.title}</a></li>
          })}
        </ol></div>
      </div>
    </section>
    <section id="evidence" className="rm-section">
      <p className="section-label">Results and their limits</p>
      <h2>What is proved, and under which observation</h2>
      <table className="rm-evidence">
        <thead><tr><th scope="col">Result</th><th scope="col">Statement</th><th scope="col">What it leaves open or assumes</th></tr></thead>
        <tbody>{evidence.map((e) => <tr key={e.href}><th scope="row">{e.result}<br /><a href={e.href}>{e.where}</a></th><td>{e.holds}</td><td>{e.limit}</td></tr>)}</tbody>
      </table>
      <div className="rm-prose">
        <p>These rows shorten the statements. Follow the link for the hypotheses. The author lists the open questions in{" "}
          <a href={book.route + "/section-46-12"}>§46.12</a>, and <a href={book.route + "/appendix-f"}>Appendix F</a> says what the finite
          computations certify.</p>
        <p>{book.credit} <a href={book.route + "/section-a-7"}>Full attribution</a></p>
        <p>The online mathematics was transcribed from the published PDFs under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
          The four experiments are additions to this site.</p>
      </div>
      <nav className="tg-actions" aria-label="Research records">
        <a href={"/discovery?leadPaper=" + book.id + "#questions"}>Connections to other papers</a>
        <a href="/discovery?paper=arithmetic-spectral-bridge#index">Index of Paper I</a>
        <a href="/discovery?paper=heat-ratio-law#index">Index of Paper II</a>
        <a href={"/research-data/work/" + book.id + ".json"}>Monograph index · JSON</a>
      </nav>
    </section>
  </article>
}
