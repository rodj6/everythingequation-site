import type { Metadata } from "next";
import Link from "next/link";
import { ExhibitFooter, ExhibitHeader, Precise, Section, Wayfinding } from "@/components/rh-museum/frame";
import { paperIdentityLine, rhMuseum } from "@/config/rh-museum";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";

const slug = "formal-proof";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "Levent Alpöge and Claude, 17 million lines of Lean, the certification of 21 November 2026, the shorter proof by Sernau and colleagues, and what a machine-checked proof does and does not tell you.",
  alternates: { canonical: exhibitUrl(slug) },
};

const LINES_PER_PAGE = 60;

export default function FormalProof() {
  const formal = rhMuseum.formal, paper = rhMuseum.paper, credits = rhMuseum.credits;
  const leanPages = Math.round(formal.leanLines / LINES_PER_PAGE / 1000) * 1000;
  const ratio = formal.leanLines / LINES_PER_PAGE / paper.pages;
  const cells = Math.round(ratio / 40) * 40;
  const shorterCells = (formal.shorterProofLinesCompact / LINES_PER_PAGE / paper.pages);
  const source = (id: string) => rhMuseum.sources.find((item) => item.id === id)!;
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug}>
        <p className="rhm-lede">
          The proof arrived on {formal.announcedLabel} as software. There was no paper. There were {formal.leanFiles.toLocaleString("en-GB")} files in a language built so that a computer can check every step, and a note of four pages. Nobody has read it from end to end. Here is why it can be trusted anyway.
        </p>
      </ExhibitHeader>

      <Section label="Credit" title="Found by a mathematician and a machine, working together">
        <div className="rhm-credit-pair">
          <article className="rhm-plaque rhm-credit" id="alpoge" style={{ scrollMarginTop: "6rem" }}>
            <figure className="rhm-portrait">
              <img src="/rh-museum/v1/portrait-alpoge.webp" width={600} height={752} alt="Levent Alpöge, carved in granite as a portrait head: a detail of The Critical Ridge." loading="lazy" decoding="async" />
              <figcaption>Levent Alpöge. Detail of <em>{credits.artworkTitle}</em>{credits.artworkCredit ? `, ${credits.artworkCredit}` : ""}.</figcaption>
            </figure>
            <div>
              <p className="rhm-label">Mathematician · Anthropic</p>
              <h3>Levent Alpöge</h3>
              <p>Announced the proof on {formal.announcedLabel}: the Riemann Hypothesis, and the generalised hypothesis for every Dirichlet L-function, found working with Claude.</p>
              <p>Released it as a Lean library of {formal.leanFiles.toLocaleString("en-GB")} files and about 17 million lines, with a four-page note.</p>
              <p>Three months earlier he was one of the two Anthropic mathematicians who examined and validated Claude&rsquo;s proof that more than two thirds of the zeros lie on the critical line.</p>
            </div>
          </article>
          <article className="rhm-plaque rhm-credit" id="claude" style={{ scrollMarginTop: "6rem" }}>
            <figure className="rhm-portrait">
              <img src="/rh-museum/v1/portrait-claude.webp" width={600} height={747} alt="Claude, carved in the same granite as a sunburst, at the same scale as the portrait heads: a detail of The Critical Ridge." loading="lazy" decoding="async" />
              <figcaption>Claude, carved as a sunburst. Detail of <em>{credits.artworkTitle}</em>{credits.artworkCredit ? `, ${credits.artworkCredit}` : ""}.</figcaption>
            </figure>
            <div>
              <p className="rhm-label">AI system · Anthropic</p>
              <h3>Claude</h3>
              <p>The system Alpöge worked with to find the proof announced on {formal.announcedLabel}.</p>
              <p>Worked with Luke Sernau and colleagues on the much shorter Lean proof released on {formal.shorterProofLabel}.</p>
              <p>In August 2026 a research version of Claude raised the proven share of zeros on the critical line from 41.6 to 67.2 per cent. A formally checkable proof of that result was produced as well.</p>
            </div>
          </article>
        </div>
        <p className="rhm-caption">Sources: <a href={source("announcement").url} rel="noopener noreferrer">the announcement note</a>, <a href={source("certification").url} rel="noopener noreferrer">the Lean community&rsquo;s joint statement</a>, <a href={source("rubinstein").url} rel="noopener noreferrer">Michael Rubinstein&rsquo;s page</a> (file and line counts, release dates and independent checks, including Andrew Sutherland&rsquo;s), <a href={source("proportion").url} rel="noopener noreferrer">Anthropic&rsquo;s report of 10 August 2026</a> and <a href={source("shorter-proof").url} rel="noopener noreferrer">the shorter proof&rsquo;s repository</a>. The plaques state only what those sources state.</p>
      </Section>

      <Section label="The certificate" title="What Lean certification means" intro={`Lean is a programming language for proofs: a small trusted program, the kernel, checks every step. On ${formal.certifiedLabel} the Lean FRO, the organisation that maintains Lean, and the Mathlib Initiative, which maintains its standard library of mathematics, issued a joint statement certifying both the statement and the proof of the Riemann Hypothesis. They checked four things.`}>
        <div className="rhm-grid rhm-grid-2">
          <article className="rhm-plaque">
            <p className="rhm-label rhm-label-cyan">What it does mean</p>
            <h3>Four checks</h3>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>The statement is the right one.</strong> The theorem proved is the Riemann Hypothesis as stated in Mathlib, the standard Lean library, where experts had already vetted the wording.</p>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>The library compiles.</strong> Many people rebuilt it independently and obtained the same result.</p>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>The code proves that statement</strong> and not a lookalike. Separate tools compared the two.</p>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>The proof is valid.</strong> The exported proof was checked by Lean&rsquo;s kernel and by several independent checkers written by other people in other languages.</p>
            <p><a href={source("certification").url} rel="noopener noreferrer">Read the joint statement</a></p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label">What it does not mean</p>
            <h3>Three limits</h3>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>It does not mean anyone understands the proof.</strong> A kernel checks that each step follows from the last. It has no opinion on why the steps were taken.</p>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>It does not cover any explanation of the proof,</strong> including the written account this museum follows. That account is a separate object and it is {paper.statusLabel.toLowerCase()}.</p>
            <p><strong style={{ color: "hsl(var(--rhm-paper))" }}>The joint statement names the Riemann Hypothesis.</strong> The generalised hypothesis for Dirichlet L-functions is proved in the same Lean library and again in the shorter proof. Independent checks of both proofs have been published by <a href={source("rubinstein").url} rel="noopener noreferrer">Michael Rubinstein</a> and by Andrew Sutherland.</p>
          </article>
        </div>
      </Section>

      <Section label="To scale" title={`17 million lines beside ${paper.pages} pages`} intro={`Print the Lean at ${LINES_PER_PAGE} lines to a page and it fills about ${leanPages.toLocaleString("en-GB")} pages. Each cell below is ${paper.pages} pages. The whole grid is the original proof. The amber cell is the written account. The cyan cells are the shorter Lean proof.`}>
        <div className="rhm-scale-grid" role="img" aria-label={`A grid of ${cells.toLocaleString("en-GB")} cells standing for the original Lean proof printed at ${LINES_PER_PAGE} lines per page. One cell is amber: the ${paper.pages}-page written account. About ${shorterCells.toFixed(1)} cells are cyan: the shorter Lean proof. The original is about ${(Math.round(ratio / 10) * 10).toLocaleString("en-GB")} times as long.`}>
          {Array.from({ length: cells }, (_, index) => <i key={index} className={index === 0 ? "is-paper" : index >= 2 && index < 2 + Math.floor(shorterCells) ? "is-shorter" : index === 2 + Math.floor(shorterCells) && shorterCells % 1 > 0.25 ? "is-shorter-part" : undefined} />)}
        </div>
        <div className="rhm-grid rhm-grid-3" style={{ marginTop: "1.5rem" }}>
          <article className="rhm-plaque">
            <p className="rhm-label">The original</p>
            <h3>About 17,000,000 lines</h3>
            <p>{formal.leanFiles.toLocaleString("en-GB")} Lean files, released by {credits.proof} on {formal.announcedLabel}. About {(Math.round(ratio / 10) * 10).toLocaleString("en-GB")} cells: the whole grid. Nobody has read it from end to end, and nobody needs to: the kernel has.</p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label rhm-label-cyan">The shorter proof</p>
            <h3>About {formal.shorterProofLinesCompact.toLocaleString("en-GB")} lines</h3>
            <p>{credits.shorterProof}, {formal.shorterProofLabel}. A Lean proof of the same theorems in a compact edition of about {formal.shorterProofLinesCompact.toLocaleString("en-GB")} lines, with a more readable edition of about {formal.shorterProofLinesReadable.toLocaleString("en-GB")}. On this grid the compact edition is {shorterCells.toFixed(1)} cells.</p>
            <p><a href={source("shorter-proof").url} rel="noopener noreferrer">{source("shorter-proof").label}</a></p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label">The written account</p>
            <h3>{paper.pages} pages</h3>
            <p>{paperIdentityLine()}. One cell. It follows the route of the shorter proof and writes the argument in ordinary mathematics, with {paper.counts.statements} numbered statements and a register of {paper.counts.libraryInputs} inputs, each either cited from the literature or proved in an appendix.</p>
            <p><Link href={exhibitUrl("reader")}>Open the reader</Link></p>
          </article>
        </div>
        <p className="rhm-honesty"><strong>How the comparison is made.</strong> The line and file counts are those reported in the sources listed above. Sixty lines to a page is this museum&rsquo;s assumption, chosen as a typical printed page of code. The account&rsquo;s page count is read from the manuscript.</p>
      </Section>

      <Section label="Three objects" title="Keep them apart">
        <div className="rhm-prose">
          <p><strong>The formal proof</strong> is what establishes the theorem. It is due to {credits.proof}, its proof of the Riemann Hypothesis is certified, and nothing in this museum adds to or subtracts from it. The shorter Lean proof has been machine-checked and independently rebuilt. It is a rewrite of the first and is not the object named in the certificate.</p>
          <p><strong>The written account</strong> is {paper.author}&rsquo;s. It is a full human-readable account of the argument, and it is not the only attempt to explain it: Michael Rubinstein&rsquo;s outline and study guide are others, and more will come. {paper.statusSentence}</p>
          <p><strong>The exhibits</strong> are illustrations. The charts are computed numerically in your browser. They can show you what a statement means. They cannot prove it.</p>
          <p><strong>Two later works stand apart from all three.</strong> Axiom Math&rsquo;s extension to totally real and CM fields (<Link href={exhibitUrl("axiom-math")}>Gallery 12</Link>) and OpenAI&rsquo;s proof for every number field (<Link href={exhibitUrl("openai-erh")}>Gallery 13</Link>) each come with a Lean development of their own. Neither is the object named in the certificate. Each gallery says exactly what its Lean files state, what they assume, and what was checked for this museum.</p>
        </div>
        <div style={{ marginTop: "1.25rem", display: "grid", gap: "0.75rem" }}>
          <Precise label="thm:grh" />
          <Precise label="cor:rh" />
        </div>
        <ul className="rhm-sources" style={{ marginTop: "1.5rem", maxWidth: "46rem" }}>
          {rhMuseum.sources.map((item) => <li key={item.id}><a href={item.url} rel="noopener noreferrer">{item.label}</a></li>)}
          <li><Link href={rhMuseum.archive.route}>{rhMuseum.archive.label}, on this site</Link></li>
        </ul>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
