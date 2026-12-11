import type { Metadata } from "next";
import Link from "next/link";
import PrimeErrorExhibit from "@/components/rh-museum/prime-error-exhibit";
import { ExhibitFooter, ExhibitHeader, Precise, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import zerosData from "@/data/rh-museum/zeros.json";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";

const slug = "the-hypothesis";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "The Riemann Hypothesis read three ways: as a line in the complex plane, as a promise about the primes, and as a rule for every arithmetic progression. With the classical results it turns into theorems.",
  alternates: { canonical: exhibitUrl(slug) },
};

const consequences: Array<{ from: "RH" | "GRH"; title: string; who: string; plain?: string; body: React.ReactNode }> = [
  { from: "RH", title: "The prime count stays inside a square-root band", who: "Schoenfeld, 1976", plain: "The smooth guess for the number of primes is never off by more than about the square root.", body: <>For every <Tex>{"x\\ge 2657"}</Tex>, <Tex>{"|\\pi(x)-\\operatorname{li}(x)|<\\frac{1}{8\\pi}\\sqrt{x}\\,\\log x"}</Tex>. This is the band drawn in the chart above.</> },
  { from: "RH", title: "No long deserts between primes", who: "Cramér, 1920; explicit form by Carneiro, Milinovich and Soundararajan, 2019", plain: "After a prime near a million, the next one is at most about 12,000 further on. Real gaps there are far smaller.", body: <>The gap from one prime <Tex>{"p"}</Tex> to the next is <Tex>{"O(\\sqrt{p}\\,\\log p)"}</Tex>, and in fact at most <Tex>{"\\tfrac{22}{25}\\sqrt{p}\\,\\log p"}</Tex> for <Tex>{"p>3"}</Tex>.</> },
  { from: "RH", title: "The Möbius sum is square-root small", who: "Littlewood, 1912", plain: "Among numbers with no repeated prime factor, those with an even number of prime factors and those with an odd number balance out about as evenly as coin tosses would.", body: <>The Mertens function <Tex>{"M(x)=\\sum_{n\\le x}\\mu(n)"}</Tex> is <Tex>{"O(x^{1/2+\\varepsilon})"}</Tex> for every <Tex>{"\\varepsilon>0"}</Tex>. This statement is equivalent to the hypothesis.</> },
  { from: "RH", title: "A ceiling on the sum of divisors", who: "Robin, 1984", plain: "Add up the divisors of a whole number. The total can never run far ahead of the number itself.", body: <><Tex>{"\\sigma(n)<e^{\\gamma}\\,n\\log\\log n"}</Tex> for every <Tex>{"n>5040"}</Tex>. Also equivalent to the hypothesis. Lagarias gave a version in 2002 that holds for every <Tex>{"n\\ge1"}</Tex>: <Tex>{"\\sigma(n)\\le H_n+e^{H_n}\\log H_n"}</Tex>.</> },
  { from: "RH", title: "Zeta grows slowly on its own line", who: "Lindelöf's hypothesis (1908); from the Riemann Hypothesis by Littlewood, 1912", body: <><Tex>{"\\zeta(\\tfrac12+it)=O(t^{\\varepsilon})"}</Tex> for every <Tex>{"\\varepsilon>0"}</Tex>.</> },
  { from: "GRH", title: "Every progression gets its fair share", who: "classical", plain: "Sort the primes by their remainder on division by q. No remainder is ever ahead by more than about the square root.", body: <>For <Tex>{"a"}</Tex> coprime to <Tex>{"q"}</Tex>, the number of primes up to <Tex>{"x"}</Tex> that are congruent to <Tex>{"a"}</Tex> modulo <Tex>{"q"}</Tex> is <Tex>{"\\operatorname{li}(x)/\\varphi(q)+O(\\sqrt{x}\\,\\log(qx))"}</Tex>.</> },
  { from: "GRH", title: "The first prime in a progression comes early", who: "Lamzouri, Li and Soundararajan, 2015", plain: "You never have to search far for the first prime with a given remainder.", body: <>For <Tex>{"q>3"}</Tex> and <Tex>{"a"}</Tex> coprime to <Tex>{"q"}</Tex>, the least prime congruent to <Tex>{"a"}</Tex> modulo <Tex>{"q"}</Tex> is at most <Tex>{"(\\varphi(q)\\log q)^2"}</Tex>.</> },
  { from: "GRH", title: "A small witness always exists", who: "Ankeny, 1952; Bach, 1990", body: <>The least quadratic non-residue modulo an odd prime <Tex>{"p"}</Tex> is below <Tex>{"2(\\log p)^2"}</Tex>.</> },
  { from: "GRH", title: "A fast test for primality with no randomness", who: "Miller, 1976; Bach, 1990", plain: "To decide whether a huge number is prime, a short fixed list of checks is enough.", body: <>An odd <Tex>{"n"}</Tex> is prime exactly when it passes Miller&rsquo;s test to every base up to <Tex>{"2(\\log n)^2"}</Tex>. Agrawal, Kayal and Saxena found a different unconditional test in 2002. Miller&rsquo;s own test now needs no assumption either.</> },
  { from: "GRH", title: "Class numbers cannot be too small or too large", who: "Littlewood, 1928", body: <>For a real primitive character <Tex>{"\\chi"}</Tex> of conductor <Tex>{"q"}</Tex>, the value <Tex>{"L(1,\\chi)"}</Tex> lies between <Tex>{"(1+o(1))\\,\\pi^2/(12e^{\\gamma}\\log\\log q)"}</Tex> and <Tex>{"(2+o(1))\\,e^{\\gamma}\\log\\log q"}</Tex>.</> },
  { from: "GRH", title: "Every odd number above 5 is a sum of three primes", who: "Hardy and Littlewood, 1923", body: <>First proved for large odd numbers under a weak form of this hypothesis, and completed under the full form in 1997 by Deshouillers, Effinger, te Riele and Zinoviev. Helfgott proved it without any hypothesis in 2013.</> },
];

function ZerosToScale() {
  const zeros = zerosData.zeros.filter((gamma) => gamma < 100);
  const W = 1000, H = 150, left = 30, right = 20, mid = 62;
  const sx = (t: number) => left + (t / 100) * (W - left - right);
  return (
    <figure className="rhm-figure is-extra-wide">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`The critical strip laid on its side, with height running from 0 to 100 from left to right. The first ${zeros.length} zeros of the zeta function are marked on the critical line at their true heights, starting at ${zeros[0].toFixed(2)}.`}>
        <rect x={left} y={mid - 34} width={W - left - right} height={68} fill="hsl(var(--rhm-stone) / 0.06)" stroke="hsl(var(--rhm-edge))" />
        <line x1={left} y1={mid} x2={W - right} y2={mid} stroke="hsl(var(--rhm-cyan))" strokeWidth="1.6" />
        {zeros.map((gamma) => <circle key={gamma} cx={sx(gamma)} cy={mid} r="4.2" fill="hsl(var(--rhm-cyan))" stroke="hsl(var(--rhm-night))" strokeWidth="1.2" />)}
        {[0, 20, 40, 60, 80, 100].map((t) => <g key={t}><line x1={sx(t)} y1={mid + 34} x2={sx(t)} y2={mid + 41} stroke="hsl(var(--rhm-stone-dim))" /><text x={sx(t)} y={mid + 58} textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-mono)" }}>{t}</text></g>)}
        <text x={left + 6} y={mid - 40} fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>real part 1</text>
        <text x={left + 6} y={mid + 30} fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>real part 0</text>
        <text x={W - right} y={mid - 40} textAnchor="end" fontSize="12" fill="hsl(var(--rhm-cyan-pale))" style={{ fontFamily: "var(--font-sans)" }}>the critical line, real part ½</text>
        <text x={W - right} y={H - 6} textAnchor="end" fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>height above the real axis →</text>
        <text x={sx(zeros[0])} y={mid - 12} textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-paper))" style={{ fontFamily: "var(--font-mono)" }}>{zeros[0].toFixed(2)}</text>
      </svg>
      <figcaption>The critical strip laid on its side, to scale. The first {zeros.length} zeros, all below height 100, sit on the centre line. The strip continues forever to the right, and so do the zeros.</figcaption>
    </figure>
  );
}

export default function TheHypothesis() {
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug}>
        <p className="rhm-lede">
          A function built from the whole numbers vanishes at certain points of the plane. Riemann conjectured that those points all lie on one vertical line. That is the entire claim. It matters because those points decide how the primes are spread.
        </p>
      </ExhibitHeader>

      <Section label="First reading" title="As a line in the plane">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p>Think of a map. A point on it has two coordinates: how far across, called the <strong>real part</strong>, and how far up, the <strong>height</strong>. The zeta function <Tex>{"\\zeta"}</Tex> takes a point <Tex>{"s"}</Tex> on the map and gives back a number.</p>
            <p>For points far to the right it is the sum <Tex>{"1+\\tfrac{1}{2^s}+\\tfrac{1}{3^s}+\\tfrac{1}{4^s}+\\cdots"}</Tex>, which Euler studied. Riemann showed how to extend it to the whole map, apart from the single point <Tex>{"s=1"}</Tex>.</p>
            <p>A <strong>zero</strong> is a point where the answer is exactly 0. The negative even numbers <Tex>{"-2,-4,-6,\\dots"}</Tex> are zeros that are fully understood. All the others lie in the <strong>critical strip</strong>, where the real part is between 0 and 1.</p>
            <p><strong>The hypothesis:</strong> every zero in the strip has real part exactly <Tex>{"\\tfrac12"}</Tex>.</p>
          </div>
          <div style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
            <Precise label="cor:rh" />
          </div>
        </div>
        <div style={{ marginTop: "1.5rem" }}><ZerosToScale /></div>
        <p className="rhm-caption">Want to see the function pass through these points? <Link href={exhibitUrl("zeta-landscape")}>Walk the line in Room 3</Link>.</p>
      </Section>

      <Section label="Second reading" title="As a promise about the primes" intro="Euler's product ties the zeta function to the primes, so its zeros must say something about them. They say how far the primes can stray from their average.">
        <div className="rhm-prose" style={{ marginBottom: "1.5rem" }}>
          <p>Primes thin out as numbers grow. Near a million about one number in 14 is prime, near a billion about one in 21. Adding up those odds gives a smooth guess for how many primes there are up to <Tex>{"x"}</Tex>. Mathematicians write the guess <Tex>{"\\operatorname{li}(x)"}</Tex> and the true count <Tex>{"\\pi(x)"}</Tex>. The guess is never exactly right. The question is how wrong it can be.</p>
          <p><strong>The hypothesis, read this way:</strong> the error is about the size of <Tex>{"\\sqrt{x}"}</Tex>. At a million the guess is off by about 130, out of 78,498 primes. An error of this kind cannot be much smaller.</p>
        </div>
        <PrimeErrorExhibit />
      </Section>

      <Section label="Third reading" title="As a rule for every arithmetic progression">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p>Primes other than 2 and 5 end in 1, 3, 7 or 9. Do the four endings get equal shares? Dirichlet proved in 1837 that each ending occurs infinitely often, and so does every progression <Tex>{"a,\\ a+q,\\ a+2q,\\dots"}</Tex> that can contain more than one prime. That the shares are equal in the long run was proved in 1896.</p>
            <p>His tool was a family of cousins of the zeta function, the <Tex>{"L"}</Tex>-functions <Tex>{"L(s,\\chi)"}</Tex>, one for each character <Tex>{"\\chi"}</Tex>. Each has its own zeros. The <strong>generalised hypothesis</strong> says that all of them, for every character, lie on the same line.</p>
            <p>The theorem proved in 2026 by Levent Alpöge and Claude is this general statement. The Riemann Hypothesis is the special case with the simplest character.</p>
            <p><Link href={exhibitUrl("dirichlet-wing")}>Meet the characters in Room 6</Link>.</p>
          </div>
          <div style={{ display: "grid", gap: "0.75rem", alignContent: "start" }}>
            <Precise label="thm:grh" open />
          </div>
        </div>
      </Section>

      <Section label="Why anyone cared" title="Strike out the words “assuming the Riemann Hypothesis”" intro="For more than a century mathematicians proved theorems that began with those words. Every result on this wall was proved that way, and follows from the hypothesis for the zeta function or for Dirichlet L-functions. The proof of 2026 covers both.">
        <div className="rhm-grid rhm-grid-3">
          {consequences.map((item) => (
            <article key={item.title} className="rhm-plaque">
              <p className={`rhm-label${item.from === "GRH" ? " rhm-label-cyan" : ""}`}>{item.from === "RH" ? "From the zeta function" : "From Dirichlet L-functions"}</p>
              <h3>{item.title}</h3>
              {item.plain ? <p style={{ color: "hsl(var(--rhm-paper))" }}>{item.plain}</p> : null}
              <p>{item.body}</p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "hsl(var(--rhm-stone-dim))" }}>{item.who}</p>
            </article>
          ))}
        </div>
        <p className="rhm-honesty">
          <strong>What is not on this wall.</strong> Many well-known conditional results need the hypothesis for other families of <Tex>{"L"}</Tex>-functions, for example those of number fields or of elliptic curves. Artin&rsquo;s conjecture on primitive roots is one. The theorem here (<Ref label="thm:grh" />) covers the zeta function and Dirichlet <Tex>{"L"}</Tex>-functions, so those results are left out.
        </p>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
