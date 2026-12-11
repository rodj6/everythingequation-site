import type { Metadata } from "next";
import Link from "next/link";
import DirichletExhibit from "@/components/rh-museum/dirichlet-exhibit";
import { ExhibitFooter, ExhibitHeader, Precise, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";
import { legendreSymbol, sievePrimes } from "@/lib/rh-museum/numerics";

const slug = "dirichlet-wing";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "Dirichlet characters, primes in arithmetic progressions, and what the generalised Riemann Hypothesis adds. With a live character table and a prime race.",
  alternates: { canonical: exhibitUrl(slug) },
};

export default function DirichletWing() {
  const d = 7;
  const primes = sievePrimes(72);
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug} numeric>
        <p className="rhm-lede">
          Divide by 4 and every odd prime leaves a remainder of 1 or 3. Which kind is more common? Dirichlet took up the question in 1837 with a new device, the character, and a new family of functions. The theorem of 2026 is about that whole family. Start with the race.
        </p>
      </ExhibitHeader>

      <div className="rhm-wrap" style={{ paddingBottom: "1rem" }}>
        <DirichletExhibit />
      </div>

      <Section label="What you are looking at" title="Characters, and the race they referee">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p><strong>A character modulo <Tex>{"q"}</Tex></strong> is a way of labelling whole numbers with points on the unit circle. The label depends only on the remainder modulo <Tex>{"q"}</Tex>, the label of a product is the product of the labels, and numbers sharing a factor with <Tex>{"q"}</Tex> get the label 0. The table lists every character for the modulus you choose. The little dials show where on the circle each value sits.</p>
            <p><strong>Characters sort.</strong> Add up the characters with the right weights and everything cancels except the numbers in one chosen residue class. That is how a question about one progression becomes a question about the functions</p>
            <Tex display>{"L(s,\\chi)=\\sum_{n\\ge1}\\frac{\\chi(n)}{n^{s}}=\\prod_{p}\\frac{1}{1-\\chi(p)\\,p^{-s}}."}</Tex>
            <p>With the character that labels everything 1, this is the zeta function itself.</p>
          </div>
          <div className="rhm-prose">
            <p><strong>The race.</strong> The chart sorts the primes by their remainder and plots how far each remainder is ahead of or behind a fair share. Dirichlet proved that every class gets infinitely many primes. That the shares even out in the long run was proved in 1896. Neither result says how fast.</p>
            <p><strong>What the generalised hypothesis adds is the speed.</strong> If every zero of every <Tex>{"L(s,\\chi)"}</Tex> modulo <Tex>{"q"}</Tex> lies on the critical line, then no class is ever ahead or behind by more than about <Tex>{"\\sqrt{x}"}</Tex>:</p>
            <Tex display>{"\\pi(x;q,a)=\\frac{\\operatorname{li}(x)}{\\varphi(q)}+O\\big(\\sqrt{x}\\,\\log(qx)\\big)."}</Tex>
            <p>Modulo 4 the class of 3 is ahead for most of the visible race, a bias Chebyshev noticed in 1853. The lead is real, and it is small: it lives inside the square-root band.</p>
          </div>
        </div>
        <div style={{ marginTop: "1.5rem" }}><Precise label="thm:grh" open /></div>
      </Section>

      <Section label="Inside the proof" title="The proof counts primes in a progression too" intro="The argument needs characters from its first page, and it proves the general statement in one stroke.">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p>Two characters run through the whole proof. One is the quadratic character <Tex>{"\\chi_d"}</Tex> of an imaginary quadratic field <Tex>{"\\Q(\\sqrt{-d})"}</Tex>. It labels a prime <Tex>{"+1"}</Tex> if the prime splits in that field and <Tex>{"-1"}</Tex> if it does not (and 0 the one prime <Tex>{"d"}</Tex> itself, which ramifies). The proof weighs the primes that do <em>not</em> split.</p>
            <p>The other is a congruence condition: only primes that leave remainder 1 modulo a chosen number <Tex>{"N_0"}</Tex> are counted. Together they define the quantity the main inequality controls, the weighted non-split prime sum of <Ref label="sec:endgame" />.</p>
            <p>When the count is unpacked with characters, every <Tex>{"L(s,\\xi)"}</Tex> modulo <Tex>{"N_0"}</Tex> appears, and so does every twist <Tex>{"L(s,\\xi\\chi_d)"}</Tex>. A zero of any of them to the right of the line would show up in the count. That is why the conclusion covers all Dirichlet characters at once (<Ref label="thm:onesided" />).</p>
            <p><Link href={exhibitUrl("why-it-is-true") + "#reduction"}>Stations 2 and 9 of Room 7 follow this step</Link>.</p>
          </div>
          <figure className="rhm-figure">
            <div className="rhm-table-scroll" style={{ padding: "0.75rem 1rem 0.25rem" }}>
              <table className="rhm-table">
                <caption style={{ captionSide: "top", textAlign: "left", paddingBottom: "0.4rem" }} className="rhm-label is-symbol">Which primes split in the number system Q(√−{d})</caption>
                <thead><tr><th scope="col" className="num">Prime p</th><th scope="col" className="num is-symbol">χ<sub>{d}</sub>(p)</th><th scope="col">In Q(√−{d})</th><th scope="col">Weighed by the proof</th></tr></thead>
                <tbody>
                  {primes.slice(0, 14).map((p) => {
                    const value = legendreSymbol(p, d);
                    return (
                      <tr key={p}>
                        <td className="num">{p}</td>
                        <td className="num" style={{ color: value === 1 ? "hsl(var(--rhm-stone))" : "hsl(var(--rhm-amber-pale))" }}>{value === 1 ? "+1" : value === -1 ? "−1" : "0"}</td>
                        <td>{value === 1 ? "splits" : value === -1 ? "stays prime" : "ramifies"}</td>
                        <td>{value === 1 ? "no" : "yes"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <figcaption>An illustration with d = {d}, the smallest prime of the form 8k + 7. The proof uses far larger primes of that form, chosen at the last step so that the twisted functions stay out of the way. The weight is <Tex>{"\\Lambda(\\nu)\\,(1-\\chi_d(\\nu))"}</Tex>, which vanishes on primes that split.</figcaption>
          </figure>
        </div>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
