import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExhibitFooter, ExhibitHeader, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { axiomGallery } from "@/config/rh-museum-axiom";
import { openAiGallery } from "@/config/rh-museum-openai";
import { rhMuseum } from "@/config/rh-museum";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";

const slug = "history";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "The Riemann Hypothesis from Euler's product of 1737 to the December 2026 developments: who did what, and when.",
  alternates: { canonical: exhibitUrl(slug) },
};

interface Entry { when: string; title: string; body: ReactNode; now?: boolean }
const eras: Array<{ name: string; entries: Entry[] }> = [
  {
    name: "Before the hypothesis",
    entries: [
      { when: "1737", title: "Euler multiplies the primes together", body: <>Leonhard Euler shows that the sum <Tex>{"\\sum 1/n^{s}"}</Tex> over all whole numbers equals the product <Tex>{"\\prod 1/(1-p^{-s})"}</Tex> over all primes. A statement about addition becomes a statement about primes. From here on, the zeta function links counting and primes.</> },
      { when: "1792 to 1798", title: "Gauss and Legendre guess the density", body: <>Carl Friedrich Gauss, as a teenager, and Adrien-Marie Legendre, in print, conjecture that about one number in <Tex>{"\\log x"}</Tex> near <Tex>{"x"}</Tex> is prime.</> },
      { when: "1837", title: "Dirichlet sorts primes with characters", body: <>Peter Gustav Lejeune Dirichlet proves that every progression <Tex>{"a, a+q, a+2q, \\dots"}</Tex> with <Tex>{"a"}</Tex> and <Tex>{"q"}</Tex> coprime contains infinitely many primes. To do it he invents characters and the functions <Tex>{"L(s,\\chi)"}</Tex>.</> },
      { when: "1848 to 1852", title: "Chebyshev pins the count between two bounds", body: <>Pafnuty Chebyshev proves that the number of primes up to <Tex>{"x"}</Tex> is of the order <Tex>{"x/\\log x"}</Tex>, using the weighted count <Tex>{"\\psi(x)"}</Tex> that Room 2 draws.</> },
    ],
  },
  {
    name: "The hypothesis",
    entries: [
      { when: "1859", title: "Riemann's eight pages", body: <>Bernhard Riemann lets <Tex>{"s"}</Tex> be complex, extends <Tex>{"\\zeta"}</Tex> to the whole plane, proves its functional equation and writes down an exact formula for the prime count in terms of the zeros. In passing he remarks that the zeros very probably all have real part <Tex>{"\\tfrac12"}</Tex>, says he has not found a proof, and moves on. It is the only paper he ever published on number theory.</> },
      { when: "1896", title: "The prime number theorem", body: <>Jacques Hadamard and Charles-Jean de la Vallée Poussin, independently, prove that <Tex>{"\\zeta"}</Tex> has no zeros with real part 1. The prime number theorem follows: the number of primes up to <Tex>{"x"}</Tex> is close to <Tex>{"x/\\log x"}</Tex>, and the ratio of the two tends to 1. Picture a wall at real part 1, with no zero on it or beyond it. It stays there for 130 years.</> },
      { when: "1900", title: "Hilbert's eighth problem", body: <>David Hilbert puts the hypothesis on his list of 23 problems for the new century.</> },
      { when: "1901", title: "Von Koch says what it means for primes", body: <>Helge von Koch proves that the hypothesis is equivalent to <Tex>{"\\pi(x)=\\operatorname{li}(x)+O(\\sqrt{x}\\,\\log x)"}</Tex>: the square-root band of Room 1.</> },
    ],
  },
  {
    name: "A century of partial results",
    entries: [
      { when: "1914", title: "Hardy: infinitely many zeros on the line", body: <>G. H. Hardy proves that the critical line carries infinitely many zeros. It is the first proof that the line carries more than finitely many.</> },
      { when: "1921", title: "Hardy and Littlewood count them", body: <>Up to height <Tex>{"T"}</Tex> there are at least a constant times <Tex>{"T"}</Tex> zeros on the line. That is still a vanishing share of all zeros.</> },
      { when: "1932", title: "Siegel reads Riemann's notes", body: <>Carl Ludwig Siegel deciphers Riemann's unpublished papers and finds an efficient formula for computing <Tex>{"\\zeta"}</Tex> on the line. Riemann had computed zeros by hand.</> },
      { when: "1942", title: "Selberg: a positive share", body: <>Atle Selberg proves that a positive proportion of all zeros lie on the line.</> },
      { when: "1973", title: "Montgomery and the spacing of zeros", body: <>Hugh Montgomery studies how the zeros are spaced, assuming the hypothesis, and finds the statistics of random matrices from nuclear physics.</> },
      { when: "1974", title: "Levinson: more than a third", body: <>Norman Levinson proves that more than one third of the zeros are on the line.</> },
      { when: "1989", title: "Conrey: more than two fifths", body: <>Brian Conrey raises the proven share above 40 per cent. Over the next three decades it creeps to just under 42 per cent.</> },
      { when: "2000", title: "A million-dollar problem", body: <>The Clay Mathematics Institute names the hypothesis one of its seven Millennium Prize Problems.</> },
      { when: "2021", title: "Three trillion and counting", body: <>David Platt and Timothy Trudgian verify by rigorous computation that every zero up to height three trillion lies on the line.</> },
    ],
  },
  {
    name: "2026",
    entries: [
      { when: "10 August", now: true, title: "41.6 per cent becomes 67.2 per cent", body: <>Anthropic reports that a research version of Claude, asked to attempt the hypothesis, did not prove it but raised the proven share of zeros on the line from 41.6 to 67.2 per cent. Two mathematicians at Anthropic, Levent Alpöge and Ralph Furman, examined and validated the proof, and a formally checkable version was produced.</> },
      { when: rhMuseum.formal.announcedLabel.replace(" 2026", ""), now: true, title: "The proof", body: <>Levent Alpöge announces a proof, found working with Claude, of the Riemann Hypothesis and of the generalised hypothesis for Dirichlet <Tex>{"L"}</Tex>-functions. It is released only as Lean: {rhMuseum.formal.leanFiles.toLocaleString("en-GB")} files, about 17 million lines, with a {rhMuseum.formal.notePages === 4 ? "four" : rhMuseum.formal.notePages}-page note and no paper.</> },
      { when: rhMuseum.formal.certifiedLabel.replace(" 2026", ""), now: true, title: "Certified", body: <>The Lean FRO and the Mathlib Initiative certify that the statement is the Riemann Hypothesis and that the proof is valid. <Link href={exhibitUrl("formal-proof")}>Room 10 explains what that means</Link>.</> },
      { when: rhMuseum.formal.shorterProofLabel.replace(" 2026", ""), now: true, title: "A much shorter proof", body: <>Luke Sernau, with colleagues at Anthropic and Claude, releases a far shorter Lean proof of the same theorems: about {rhMuseum.formal.shorterProofLinesCompact.toLocaleString("en-GB")} lines in its compact edition.</> },
      { when: "Late November", now: true, title: "The first guides", body: <>Mathematicians begin to explain the argument. Michael Rubinstein posts independent checks of both Lean proofs, a study guide and an outline of the shortened proof. This site publishes a page-by-page <Link href={rhMuseum.archive.route}>reconstruction of the original Lean</Link>. The standing complaint remains: the proof checks, and few people can say why it is true.</> },
      { when: axiomGallery.preprint.dateLabel.replace(" 2026", ""), now: true, title: "Beyond the rationals", body: <>{axiomGallery.credit} posts a preprint and a Lean development that carry the method from the rational numbers to every totally real number field, and on to CM fields, given three published theorems that the Lean proof takes as axioms. <Link href={exhibitUrl("axiom-math")}>The Axiom Math gallery shows what it covers</Link>.</> },
      { when: rhMuseum.paper.dateLabel.replace(" 2026", ""), now: true, title: "A written account", body: <>{rhMuseum.paper.author} completes version {rhMuseum.paper.version} of a full human-readable account of the proof, {rhMuseum.paper.pages} pages, now {rhMuseum.paper.statusLabel.toLowerCase()}. <Link href={exhibitUrl("why-it-is-true")}>Room 7 walks through it</Link> and <Link href={exhibitUrl("reader")}>Room 11 holds the text</Link>.</> },
      { when: openAiGallery.paper.releasedLabel.replace(" 2026", ""), now: true, title: "A second road", body: <>{openAiGallery.credit} releases a {openAiGallery.paper.pages}-page paper and a Lean library that state the hypothesis for the zeta function of every number field. The method is its own: Stepanov&rsquo;s way of counting points on curves, carried over to the primes with tensors. The paper says the work was done independently and claims no priority. <Link href={exhibitUrl("openai-erh")}>The OpenAI gallery shows how it goes and how it sits beside the rest</Link>.</> },
    ],
  },
];

export default function History() {
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug}>
        <p className="rhm-lede">
          Euler found the bridge between whole numbers and primes in 1737. Riemann crossed it in 1859 and came back with a guess. The guess outlived everyone who worked on it for the next century and a half. Then it fell in a week.
        </p>
      </ExhibitHeader>

      <Section>
        {eras.map((era) => (
          <div key={era.name}>
            <p className="rhm-era">{era.name}</p>
            <ol className="rhm-timeline">
              {era.entries.map((entry) => (
                <li key={entry.when + entry.title} className={entry.now ? "is-2026" : undefined}>
                  <time>{entry.when}</time>
                  <div><h3>{entry.title}</h3><p>{entry.body}</p></div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </Section>

      <Section label="What changed" title="The wall moved">
        <div className="rhm-prose">
          <p>From 1896 to 2026 no vertical line to the left of 1 was ever cleared of zeros. Zero-free regions crept a little to the left of that line, by amounts that shrink to nothing as the height grows. Nobody moved the wall itself by any fixed distance.</p>
          <p>The theorem of 2026 moves it the whole way, from 1 to <Tex>{"\\tfrac12"}</Tex>, for the zeta function and for every Dirichlet <Tex>{"L"}</Tex>-function at once (<Ref label="thm:grh" />).</p>
        </div>
        <ul className="rhm-sources" style={{ marginTop: "1.25rem", maxWidth: "46rem" }}>
          {rhMuseum.sources.map((source) => <li key={source.id}><a href={source.url} rel="noopener noreferrer">{source.label}</a></li>)}
        </ul>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
