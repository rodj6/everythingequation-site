import type { Metadata } from "next"
import { site } from "@/config/site"
import { arithmeticPublication } from "@/lib/arithmetic-publications"
import { researchEditions } from "@/lib/research-editions"
import { jsonLdText } from "@/lib/json-ld"
import SignExhibits from "../observatory/sign-exhibits"
import { geometry, signOrbit } from "../observatory/sign-geometry"
import "./feature.css"

const paper = researchEditions.find(p => p.id === "two-geometries")!
const info = paper.observatory!
const publication = arithmeticPublication(paper.id)!
const doi = "https://doi.org/" + paper.doi
const citation = "/papers/" + paper.id
const index = "/discovery?paper=" + paper.id + "#index"
const work = "/research-data/work/" + paper.id + ".json"

export const metadata: Metadata = {
  title: paper.title, description: paper.summary, keywords: paper.keywords,
  authors: [{ name: paper.author }], alternates: { canonical: info.feature },
  openGraph: { type: "article", url: info.feature, title: paper.title, description: paper.summary,
    publishedTime: paper.date, authors: [paper.author] },
  other: { citation_title: paper.title, citation_author: paper.author, citation_doi: paper.doi!,
    citation_publication_date: paper.date, citation_pdf_url: site.url + paper.pdf },
}

const orbit = signOrbit(2310)
const log = geometry(orbit, "log")
const chord = geometry(orbit, "chord")

// One common horizontal scale. A negative bar is also outlined and signed.
function Spectrum() {
  const limit = Math.max(...[log, chord].flatMap(g => g.axes.map(a => Math.abs(a.lambda))))
  return <figure className="tg-spectrum">
    <figcaption>Centred Gram eigenvalues · 2310</figcaption>
    <svg viewBox="0 0 360 215" role="img" aria-label="Seven nonconstant characters sorted by mask. The all-four character is negative for the log distance. All seven are positive for the chord distance.">
      <line x1="180" x2="180" y1="4" y2="207" stroke="#e9c485" strokeWidth="1.4" opacity=".8"/>
      {log.axes.map((_,i) => <line key={i} x1="70" x2="286" y1={18+29*i} y2={18+29*i} stroke="#a9d3dc" strokeWidth=".5" strokeDasharray="1 5.4" opacity=".55"/>)}
      {log.axes.map(({mask,lambda,primes},i) => <g key={mask} transform={"translate(0 "+(18+29*i)+")"}>
        <text x="0" y="4">{primes.join("·")}</text>
        {[lambda,chord.axes[i].lambda].map((value,k) => {
          const length = 105*Math.abs(value)/limit
          const colour = k ? "var(--tg-ivory)" : "var(--tg-gold)"
          return <g key={k}>
            <rect rx="1.2" className="lit-ink" x={value<0 ? 180-length : 180} y={k ? 1 : -7} width={length} height="7"
              fill={value<0 ? "none" : colour} stroke={colour} strokeWidth={value<0 ? 1.5 : 0}/>
            <text x={k ? 358 : 322} y="4" textAnchor="end" fill={colour}>{value.toFixed(2).replace("-","−")}</text>
          </g>
        })}
      </g>)}
    </svg>
    <div><span>Logarithmic ({log.positive}, {log.negative})</span><span>Chord ({chord.positive}, {chord.negative})</span></div>
    <p>Each row pairs the same character on a common scale. Values rounded to two decimals. <a href={paper.route+"/section-8#figure-4"}>See Figure 4</a></p>
  </figure>
}

export default function Feature() {
  const schema = {"@context":"https://schema.org", "@type":"WebPage", url:site.url+info.feature,
    name:paper.title, mainEntity:publication, isBasedOn:site.url+"/arithmetic/observatory/signs"}
  return <article className="tg">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLdText(schema)}}/>
    <nav className="tg-path" aria-label="Research path">
      <a href="/arithmetic">Arithmetic geometry</a> / <a href="/arithmetic/observatory">Observatory</a> / <a href="/arithmetic/observatory/signs">Signs</a>
    </nav>
    <header className="tg-hero landing-hero is-split">
      <div>
        <p className="section-label">Arithmetic Observatory Research</p>
        <h1>{info.title}</h1>
        <p className="tg-subtitle">{info.subtitle}</p>
        <p className="tg-meta">{paper.author} · 19 December 2026 · Zenodo preprint</p>
        <p className="tg-lead">Can a change of distance turn an impossible Euclidean configuration into a simplex? At modulus 2310, eight sign classes do exactly that. Both distances retain every grid overlap in the table.</p>
        <nav className="tg-actions" aria-label="Read or explore">
          <a href={paper.route+"/abstract"}>Read the paper →</a>
          <a href="#two-geometries">Compare distances ↓</a>
          <a href={paper.pdf}>PDF · 23 pages</a>
        </nav>
      </div>
      <Spectrum/>
    </header>
    <nav className="tg-index" aria-label="Experiments and sources">
      <a href="#one-reflection">01 · One reflection</a>
      <a href="#two-geometries">02 · Two geometries</a>
      <a href="#euclidean-test">03 · Euclidean test</a>
      <a href="#hidden-prime">04 · Hidden prime</a>
      <a href="#edition">Contents &amp; citation</a>
    </nav>
    <p className="tg-context">The <a href="/arithmetic/observatory/signs">Signs instrument</a> compares a single global reflection with separate choices at each prime. Its <a href="/observatory/Research_Findings.pdf#page=4">original findings</a> led to the examples at 210 and 330. The four experiments below explore the resulting paper. Each links to the argument in the <a href={paper.route}>complete edition</a>.</p>
    <SignExhibits/>
    <section id="edition" className="tg-edition">
      <div>
        <p className="section-label">Complete edition</p>
        <h2>Read the argument</h2>
        <ol>{paper.chapters.map(ch => <li key={ch.slug}>
          <a href={paper.route+"/"+ch.slug}><span>{ch.number||"·"}</span>{ch.title}<small>p. {ch.firstPage}</small></a>
        </li>)}</ol>
      </div>
      <div>
        <p className="section-label">Research record</p>
        <h2>Sources and evidence</h2>
        <p>{paper.author}. <cite>{paper.title}</cite>. Zenodo, 2026. <a href={doi}>DOI {paper.doi}</a>.</p>
        <p>Two questions remain. Can <a href={paper.route+"/section-6#pair-question"}>one pair mode vanish</a> for distinct prime logarithms? What is the <a href={paper.route+"/section-8#power-question"}>optimal uniform range of powers</a> on the full quotient?</p>
        <p>{paper.credit} <a href={paper.route+"/contributions"}>Full contributions</a></p>
        <p>The online mathematics was transcribed from the <a href={paper.pdf}>published PDF</a> under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The interactive calculations are additions to this site.</p>
        <nav className="tg-actions" aria-label="Publication and graph">
          <a href={citation}>Citation &amp; BibTeX</a><a href={index}>Results &amp; proofs</a>
          <a href="/discovery?leadPaper=two-geometries#questions">Cross-domain proposals</a>
          <a href={work}>Work index · JSON</a><a href={paper.recordUrl}>Zenodo record</a>
        </nav>
      </div>
    </section>
  </article>
}
