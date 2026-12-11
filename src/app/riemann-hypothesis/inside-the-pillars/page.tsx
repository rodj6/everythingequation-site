import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExhibitFooter, ExhibitHeader, Precise, Ref, Section, StatementCard, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { rhMuseum } from "@/config/rh-museum";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";
import { chapterNumberLabel, manuscript, readerChapters, readerChapterUrl, renderMath } from "@/lib/rh-museum/manuscript";

const slug = "inside-the-pillars";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "How Theorems A, B and C of the proof of the Riemann Hypothesis are proved: each pillar walked from its headline down to the lemmas that carry it, with every statement quoted from the written account and linked to its proof.",
  alternates: { canonical: exhibitUrl(slug) },
};

interface Step { title: string; words: ReactNode; labels: string[] }
interface Pillar { id: string; letter: string; part: string; name: string; headline: string; lede: ReactNode; theorem: string; steps: Step[]; after: ReactNode }

const pillars: Pillar[] = [
  {
    id: "pillar-a", letter: "A", part: "Part II", name: "Short forms", theorem: "thm:A",
    headline: "Divide out the primes that do not split, and the forms get short.",
    lede: <>Theorem A starts with integral columns and ends with rows whose length is under control. The saving comes from one fact about elliptic curves with complex multiplication: at a prime that does not split in <Tex>{"\\Q(\\sqrt{-d})"}</Tex>, the Taylor coefficients of their theta functions are divisible by a predictable power of that prime.</>,
    steps: [
      { title: "Move the question to the definite side", words: <>A row is hard to measure directly. The seesaw identity rewrites the lift of a projected column as a chain of definite theta lifts applied to the column itself, where everything is a finite sum.</>, labels: ["thm:seesaw"] },
      { title: "Find the divisibility", words: <>On a CM elliptic curve, theta products have expansions whose jets are divisible by an explicit power of each non-split prime. This is the arithmetic heart of the pillar, built on Katz&rsquo;s divisibility and the period formulas of §5.</>, labels: ["thm:schurjet"] },
      { title: "Control what is left over", words: <>Twisted Hecke operators bound the remaining elementary divisors, so the divisibility can be used on a submodule of bounded index.</>, labels: ["thm:twistedhecke"] },
      { title: "Put the local facts together at every prime", words: <>For every prime and every embedding, the rescaled output of the lift chain is integral on a submodule whose index is bounded. The gain is positive exactly on the non-split range.</>, labels: ["thm:localdiv"] },
      { title: "Rescale and measure", words: <>Dividing by the product of the gained prime powers keeps the lifts integral up to a bounded index and lowers their archimedean size by the total gain. The bookkeeping of §3.3 turns the total gain into <Tex>{"m\\cdot\\mathrm{rem}"}</Tex>.</>, labels: ["thm:A"] },
    ],
    after: <>What Theorem A hands on: a spanning set of forms with squared norm at most <Tex>{"\\exp(h_{\\mathrm{main}}-m\\,\\mathrm{rem}+\\cB\\log b)"}</Tex>, and an index bound.</>,
  },
  {
    id: "pillar-b", letter: "B", part: "Part III", name: "Enough forms", theorem: "thm:B",
    headline: "No subspace can swallow every translate.",
    lede: <>Short forms are only useful if they fill almost all of the row space. Theorem B shows that a small number of translates already do. The work is analysis on real unitary groups: showing that the Poincaré maps are spread out, so that no subspace of rows can absorb all of them.</>,
    steps: [
      { title: "Know the shape of a matrix coefficient", words: <>Near the identity, a discrete-series matrix coefficient looks like a Gaussian. Laplace&rsquo;s method turns that into a lower bound, and it produces Bessel functions with a sharp peak.</>, labels: ["thm:ds-laplace", "thm:ds-bessel"] },
      { title: "Turn the peak into band limits", words: <>At the real places the peaked functions give band limits and an energy bound: the forms cannot hide their mass in high frequencies.</>, labels: ["thm:rp-band"] },
      { title: "Unfold the Poincaré series", words: <>A dictionary relates Poincaré series to column coordinates through the Petersson inner product, so questions about rows become counts over lattice points.</>, labels: ["thm:fill-poinc"] },
      { title: "Sieve globally", words: <>An iterated one-sided Poisson summation gives a global sieve. Once more a bound in one direction is all that is needed.</>, labels: ["thm:fill-sieve"] },
      { title: "The Filling Theorem", words: <>The translates are spread: for every subspace of rows there is a translate that puts at most about half of the remaining columns into it. It also shows the row space is not zero.</>, labels: ["thm:fill-main"] },
      { title: "Count", words: <>An elementary covering lemma converts spreading into the statement of Theorem B: a modest set of translates spans at least <Tex>{"(1-4/b^2)\\,d_R"}</Tex> dimensions.</>, labels: ["lem:few", "thm:B"] },
    ],
    after: <>What Theorem B hands on: a set <Tex>{"t\\subset\\sG"}</Tex> with <Tex>{"|t|\\dim\\mathcal{M}_{\\mathrm{col}}(D)\\le5d_R\\log(1+b^2)"}</Tex> whose images span almost every row. The Cusp Lemma that feeds the Filling Theorem is part (d) of <Ref label="prop:appB-fj-formaldeg" />.</>,
  },
  {
    id: "pillar-c", letter: "C", part: "Part IV", name: "Integral forms are long", theorem: "thm:C",
    headline: "Twist the lift chain. Galois theory says how the volume must change.",
    lede: <>Theorem C is proved in §1.4 in a page and a half, from four inputs. Part IV proves the four inputs, and it is the longest part of the paper. Two of them say that twisted and untwisted volumes can be compared at all. The other two say that the comparison comes out the right size.</>,
    steps: [
      { title: "Exchange theta integrals", words: <>The Exchange Theorem trades a theta integral on one unitary group for one of complementary rank. Its one-square form and the grid triangles carry the trade along the whole chain of lifts.</>, labels: ["thm:exchange", "thm:one-square", "thm:tri-chains"] },
      { title: "Crude rows: a basis with controlled integrality", words: <>The row space is spanned by forms whose twisted lifts are integral and whose untwisted lifts are not too long. They complete any family of rows to a basis, which is what the one-determinant lemma needs.</>, labels: ["prop:firstcol-reached", "prop:crude"] },
      { title: "Labels are rigid", words: <>Galois representations attached to the forms pin down their labels uniquely, so good forms at one stage transfer to the next with the dimension intact.</>, labels: ["thm:label-rigidity", "prop:gridfwd"] },
      { title: "Bound the exponents with p-adic Hodge theory", words: <>Exponent lattices and Breuil–Kisin frames bound how much a twist can change a lift at a prime, independently of ramification.</>, labels: ["thm:lift-main"] },
      { title: "Find twists that avoid every small denominator", words: <>Taylor–Wiles patching, Ribet&rsquo;s congruences and crystalline Selmer bounds produce twists whose Selmer groups are short, all at once. With the odd cyclotomic Sha bound this gives fit twists.</>, labels: ["thm:selmer-twistrows", "prop:fit"] },
      { title: "Factor the volume over the stages", words: <>The squared volume of the twisted lift chain is a product of one factor per stage, up to an explicit scalar.</>, labels: ["prop:rowvol"] },
      { title: "Each stage loses about one unit of the main height", words: <>Comparison forms bound the height of the ratio of untwisted to twisted stage volumes. Over <Tex>{"m"}</Tex> stages the total is about <Tex>{"-d_R\\,h_{\\mathrm{main}}"}</Tex>.</>, labels: ["thm:rows-comp", "prop:liftvol"] },
      { title: "One determinant, and the product formula", words: <>The one-determinant lemma bounds the opposite ratio using the family&rsquo;s own covolume and index. The two ratios multiply to 1, whose height cannot be negative.</>, labels: ["lem:onedet", "thm:C"] },
    ],
    after: <>What Theorem C hands on: <Tex>{"d_R(h_{\\mathrm{main}}-3\\cB\\log b)\\le V+2\\delta"}</Tex> for every family of at least <Tex>{"(1-4/b^2)d_R"}</Tex> independent rows of index at most <Tex>{"\\delta"}</Tex> and squared covolume at most <Tex>{"e^V"}</Tex>. The Sha bound is part (d) of <Ref label="prop:appB-selmer-sha" />.</>,
  },
];

export default function InsideThePillars() {
  const paper = rhMuseum.paper;
  const sections = readerChapters.filter((chapter) => chapter.level === 1 && chapter.page);
  const span = (partId: string) => {
    const inPart = sections.filter((chapter) => chapter.part === partId);
    const after = sections[sections.indexOf(inPart[inPart.length - 1]) + 1];
    const from = inPart[0].page!;
    const to = after?.page ? after.page - 1 : paper.pages;
    return { inPart, from, to, pages: to - from + 1, statements: readerChapters.filter((chapter) => chapter.part === partId).reduce((total, chapter) => total + chapter.statements.length, 0) };
  };
  const appendices = readerChapters.filter((chapter) => chapter.part === "Appendices");
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug}>
        <p className="rhm-lede">
          Room 7 treats Theorems A, B and C as three facts and shows how they collide. This room opens them up. Each pillar is walked from its headline down to the results that carry it. The words are a guide. The three theorems are quoted in full. Every result beneath them is named with the paper&rsquo;s own one-sentence reading and opens, with its hypotheses and its proof, in the reader.
        </p>
        <nav aria-label="Pillars" className="rhm-entrance-actions">
          {pillars.map((pillar) => <a key={pillar.id} className="rhm-btn" href={`#${pillar.id}`}>Pillar {pillar.letter}: {pillar.name.toLowerCase()}</a>)}
          <a className="rhm-btn rhm-btn-ghost" href="#appendices">The appendices</a>
        </nav>
      </ExhibitHeader>

      {pillars.map((pillar) => {
        const part = manuscript.parts.find((item) => item.id === pillar.part)!;
        const info = span(pillar.part);
        return (
          <section key={pillar.id} className="rhm-section rhm-pillar" id={pillar.id} aria-labelledby={`${pillar.id}-title`}>
            <div className="rhm-wrap">
              <div className="rhm-pillar-head">
                <div>
                  <p className="rhm-label">{pillar.part} · {info.inPart.map((chapter) => `§${chapter.number}`).join(", ")} · pages {info.from} to {info.to} · {info.statements} statements</p>
                  <h2 id={`${pillar.id}-title`}><span className="rhm-pillar-letter" aria-hidden="true">{pillar.letter}</span> {pillar.name}</h2>
                  <p className="rhm-pull" style={{ marginTop: "0.6rem" }}>{pillar.headline}</p>
                </div>
                <div className="rhm-prose"><p>{pillar.lede}</p></div>
              </div>
              <Precise label={pillar.theorem} open />
              {part.opener ? (
                <details className="rhm-precise" style={{ marginTop: "0.6rem" }}>
                  <summary><span className="rhm-label rhm-label-cyan">The paper&rsquo;s own plan of this part</span><span dangerouslySetInnerHTML={{ __html: renderMath(part.openerTitle) }} /></summary>
                  <div className="rhm-precise-body"><div className="rhm-math-text" dangerouslySetInnerHTML={{ __html: `<p>${renderMath(part.opener)}</p>` }} /></div>
                </details>
              ) : null}
              <ol className="rhm-chain">
                {pillar.steps.map((step, index) => (
                  <li key={step.title}>
                    <span aria-hidden="true">{index + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.words}</p>
                      <div style={{ display: "grid", gap: "0.5rem" }}>{step.labels.map((label) => (label === pillar.theorem ? <p key={label} className="rhm-caption" style={{ margin: 0 }}>This is the theorem quoted in full at the top of the pillar.</p> : <StatementCard key={label} label={label} />))}</div>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="rhm-caption" style={{ marginTop: "1.2rem" }}>{pillar.after}</p>
              {part.closer ? (
                <details className="rhm-precise" style={{ marginTop: "0.6rem" }}>
                  <summary><span className="rhm-label rhm-label-cyan">The paper&rsquo;s summary of this part</span><span>What has been proved by the end of {pillar.part}</span></summary>
                  <div className="rhm-precise-body"><div className="rhm-math-text" dangerouslySetInnerHTML={{ __html: `<p>${renderMath(part.closer)}</p>` }} /></div>
                </details>
              ) : null}
              <p className="rhm-label" style={{ marginTop: "1.4rem" }}>Every section of {pillar.part}, in the reader</p>
              <ul className="rhm-section-pills">
                {readerChapters.filter((chapter) => chapter.part === pillar.part).map((chapter) => (
                  <li key={chapter.slug}><Link href={readerChapterUrl(chapter.slug)} prefetch={false} title={chapter.title}>{chapterNumberLabel(chapter) || chapter.title}{chapter.level === 1 ? ` ${chapter.title.split(",")[0]}` : ""}</Link></li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <Section id="appendices" label="Under all three" title="The appendices carry the inputs" intro={`Nothing in the pillars is taken on trust. Every outside fact has a tag, (B1.1) to (B46.6), and a row in a register that says what it is, where it is used, whether it is classical or proved here, and where its proof or citation is. There are ${manuscript.counts.libraryInputs} of them: ${manuscript.counts.libraryStatus.Classical} classical and ${manuscript.counts.libraryStatus.New} proved in the paper with explicit constants.`}>
        <ul className="rhm-section-pills">
          {appendices.map((chapter) => (
            <li key={chapter.slug}><Link href={readerChapterUrl(chapter.slug)} prefetch={false}>{chapterNumberLabel(chapter)} {chapter.title}</Link></li>
          ))}
        </ul>
        <div className="rhm-entrance-actions">
          <Link className="rhm-btn rhm-btn-primary" href={exhibitUrl("proof-map")}>Trace any statement on the proof map</Link>
          <Link className="rhm-btn" href={exhibitUrl("why-it-is-true")}>Back to the collision</Link>
          <Link className="rhm-btn rhm-btn-ghost" href="/riemann-hypothesis/coverage">Source-to-museum index</Link>
        </div>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
