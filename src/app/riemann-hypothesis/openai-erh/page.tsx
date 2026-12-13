import type { Metadata } from "next";
import Link from "next/link";
import { OaRef, OpenAiCredit, OpenAiProvenance, OpenAiStatusRow, OpenAiSubnav, PaperPage, ResultsMap, TwoBoundsFigure } from "@/components/rh-museum/openai-frame";
import { ExhibitFooter, ExhibitHeader, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { openAiGallery, openAiSection, openAiStatement } from "@/config/rh-museum-openai";
import { axiomGallery } from "@/config/rh-museum-axiom";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";
import { manuscript } from "@/lib/rh-museum/manuscript";

const slug = "openai-erh";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "OpenAI's proof of the extended Riemann hypothesis for the Dedekind zeta function of every number field, released on 12 December 2026: the idea, taken from Stepanov's method for counting points on curves, the two bounds that collide, the exact scope of the theorem and its corollary, how it sits beside the Lean proof of Alpöge and Claude and the extension by Axiom Math, and what its Lean library states.",
  alternates: { canonical: exhibitUrl(slug) },
};

export default function OpenAiGalleryPage() {
  const g = openAiGallery, p = g.paper, counts = g.check.counts;
  const main = openAiStatement("r:main"), corollary = openAiStatement("r:divisors");
  const literature = g.references.filter((reference) => !reference.own).length;
  return (
    <div className="rhm-axiom rhm-openai">
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug} status={<OpenAiStatusRow />}>
        <p className="rhm-lede">
          Three weeks after the proof in this museum was certified, {g.credit} released a preprint claiming a proof by a different method. Their paper states the Riemann hypothesis for the zeta function of <strong>every number field</strong>. The ordinary Riemann hypothesis is the smallest case. The road is a different one: it starts from a way of counting points on curves, found by Stepanov in 1969, and carries it over to the primes.
        </p>
        <OpenAiCredit>The paper says the work was done independently, that its argument is very different from the one certified in November even over the rational numbers, and, in its own words, that it &ldquo;makes no claims of priority&rdquo; (<PaperPage page={1} />).</OpenAiCredit>
        <OpenAiSubnav current="tour" />
      </ExhibitHeader>

      <Section id="what" label="What is stated" title="The same line, for every number field" intro={<>Every number field <Tex>{"K"}</Tex> has its own zeta function <Tex>{"\\zeta_K(s)"}</Tex>, built from the prime ideals of <Tex>{"K"}</Tex> as Riemann&rsquo;s is built from the primes. The paper states one theorem and one corollary, both on <PaperPage page={main.page!} />.</>}>
        <div className="rhm-two-col" style={{ marginBottom: "1.4rem", alignItems: "center" }}>
          <div className="rhm-prose">
            <p>The <Link href={exhibitUrl("why-it-is-true")}>proof in Room 7</Link> is about the rational numbers and their Dirichlet characters. The <Link href={exhibitUrl("axiom-math")}>Axiom Math gallery</Link> carries that method to totally real fields and CM fields, and says plainly what it does not reach: characters of mixed sign, and fields that are neither totally real nor CM.</p>
            <p>OpenAI&rsquo;s theorem has no such boundary. Its statement covers every number field at once, and its corollary covers every finite-order Hecke <Tex>{"L"}</Tex>-function over every number field, whatever the signs.</p>
            <p>The picture shows statements, not proofs. OpenAI&rsquo;s proof does not pass through the inner regions. It reaches all of them by its own route.</p>
          </div>
          <ResultsMap caption={false} />
        </div>
        <div className="rhm-scope">
          <article>
            <p className="rhm-label rhm-label-moss">Dedekind zeta functions · <OaRef of="r:main" /></p>
            <h3>Every number field</h3>
            <p>For every number field <Tex>{"K"}</Tex>, every zero of <Tex>{"\\zeta_K(s)"}</Tex> with real part strictly between 0 and 1 has real part ½.</p>
            <Tex display>{"\\zeta_K(s)=0,\\quad 0<\\re\\,s<1\\ \\Longrightarrow\\ \\re\\,s=\\tfrac12"}</Tex>
            <p>With <Tex>{"K=\\Q"}</Tex> this is the Riemann hypothesis. The paper notes that this gives a new proof of it.</p>
          </article>
          <article>
            <p className="rhm-label rhm-label-moss">Hecke L-functions · <OaRef of="r:divisors" /></p>
            <h3>Every character of finite order</h3>
            <p>Over any number field, every zero in the open strip of the <Tex>{"L"}</Tex>-function of a finite-order Hecke character lies on the line. Over <Tex>{"\\Q"}</Tex> these are the Dirichlet <Tex>{"L"}</Tex>-functions of <Link href={exhibitUrl("dirichlet-wing")}>Room 6</Link>.</p>
            <p>The proof is short once the theorem is known: such an <Tex>{"L"}</Tex>-function is a factor of the zeta function of a larger field, and every factor is holomorphic in the strip (<PaperPage page={141} />).</p>
          </article>
          <article>
            <p className="rhm-label rhm-label-moss">Artin L-functions · <OaRef of="r:divisors" /></p>
            <h3>Zeros and poles, both on the line</h3>
            <p>For every Artin <Tex>{"L"}</Tex>-function over a number field, every zero and every pole in the open strip lies on the line.</p>
            <p>An Artin <Tex>{"L"}</Tex>-function is a product of Hecke <Tex>{"L"}</Tex>-functions with whole-number exponents, some of which may be negative. A negative exponent can turn a zero into a pole, so the paper locates the poles and does not rule them out.</p>
          </article>
          <article className="is-out" style={{ gridColumn: "1 / -1" }}>
            <p className="rhm-label" style={{ color: "hsl(var(--rhm-rose))" }}>What it does not say</p>
            <h3>Three exact limits</h3>
            <ul>
              <li>It does not show that Artin <Tex>{"L"}</Tex>-functions have no poles. The paper says its argument does not exclude poles on the critical line (<PaperPage page={1} />).</li>
              <li>It concerns the open strip <Tex>{"0<\\re\\,s<1"}</Tex>. Zeros outside it are the familiar ones.</li>
              <li>Hecke characters of infinite order, and <Tex>{"L"}</Tex>-functions of automorphic forms in general, are not in the statement.</li>
            </ul>
          </article>
        </div>
      </Section>

      <Section id="idea" label="The idea" title="Count the primes the way Stepanov counted points" intro={<>The paper tells its own story for the rational numbers first (Sections 1 and 2, <PaperPage page={1}>pages 1 to 18</PaperPage>). Here it is in five moves. Each one names the place in the paper where it is made exact.</>}>
        <ol className="rhm-moves">
          <li>
            <h3>A curve, and a function that vanishes too often</h3>
            <p>To bound the number of points on a curve over a finite field, Stepanov looked for a function, not identically zero, that vanishes to high order at every point. A function has no more zeros than poles. So if each of <Tex>{"N"}</Tex> points is a zero of order <Tex>{"r"}</Tex> and the poles have total degree at most <Tex>{"D"}</Tex>, then <Tex>{"rN\\le D"}</Tex>.</p>
            <p>Two things are needed, and they pull against each other: <strong>multiplicity</strong>, so that each point counts <Tex>{"r"}</Tex> times, and <strong>non-vanishing</strong>, because the zero function vanishes everywhere and proves nothing. Bombieri found a short way to have both, using the Frobenius map twice (§2.2, <PaperPage page={7} />).</p>
          </li>
          <li>
            <h3>One whole number that every prime divides</h3>
            <p>For primes, a point becomes a prime <Tex>{"p"}</Tex>, vanishing at <Tex>{"p"}</Tex> becomes divisibility by <Tex>{"p"}</Tex>, and the degree of the poles becomes the size of a whole number. Take <Tex>{"M+1"}</Tex> different integers and the determinant of their powers. By Fermat&rsquo;s congruence <Tex>{"a^p\\equiv a"}</Tex>, the columns for <Tex>{"t"}</Tex> and <Tex>{"t^p"}</Tex> agree modulo <Tex>{"p"}</Tex>, so every prime up to <Tex>{"M"}</Tex> divides it.</p>
            <p>Counting the divisibility carefully gives a classical estimate, the upper bound of Mertens for the sum of <Tex>{"(\\log p)/p"}</Tex> (§2.1, <PaperPage page={7} />). That is a real statement about primes, from one determinant. It is far too weak to see a zero.</p>
          </li>
          <li>
            <h3>A zero off the line is a small surplus of primes</h3>
            <p>If the hypothesis failed, some carefully chosen windows would hold slightly more primes than their length allows: a surplus <Tex>{"\\varepsilon"}</Tex> over a main term <Tex>{"\\log q"}</Tex>, for a fixed auxiliary prime <Tex>{"q"}</Tex>. The surplus can be tiny. To see it, each prime must be counted <Tex>{"m"}</Tex> times while the size bound grows by only <Tex>{"A"}</Tex> extra digits:</p>
            <Tex display>{"m(\\log q+\\varepsilon)\\ \\le\\ m\\log q+A\\log q"}</Tex>
            <p>Subtract <Tex>{"m\\log q"}</Tex> from both sides and divide by <Tex>{"m"}</Tex>:</p>
            <Tex display>{"\\varepsilon\\ \\le\\ \\frac{A\\log q}{m}"}</Tex>
            <p>The main terms cancel, exactly as they do on the curve. If the hypothesis fails, the windows can be chosen so that <Tex>{"m\\varepsilon"}</Tex> grows without bound, and the inequality breaks (§1.2, <PaperPage page={4} />). The exact statements are <OaRef of="a:oneinterval" name /> and <OaRef of="a:target" name />.</p>
          </li>
          <li>
            <h3>Multiplicity without losing what must survive</h3>
            <p>Raising the determinant to the power <Tex>{"m"}</Tex> gains nothing: size and multiplicity grow together. The paper takes <Tex>{"m"}</Tex> to be a power of <Tex>{"q"}</Tex>, so that a base-<Tex>{"q"}</Tex> digit <Tex>{"b"}</Tex> satisfies <Tex>{"b^m\\equiv b"}</Tex> modulo <Tex>{"q"}</Tex>: Frobenius at the fixed prime supplies the high power, and Frobenius at each counted prime supplies the vanishing.</p>
            <p>What plays the part of non-vanishing is an increase in rank: the extra digits must still tell apart numbers that agree modulo <Tex>{"q^m"}</Tex>, even after everything needed for the multiplicity has been revealed. A single determinant cannot hold both. The paper replaces it by a <strong>tensor</strong>, an array with several indices, places the indices at points of a plane, and measures it with a functional <Tex>{"H"}</Tex> that generalises the logarithm of the rank (§2.4, <PaperPage page={9} />). The product formula behind it is <OaRef of="r:input" name />.</p>
          </li>
          <li>
            <h3>Two bounds for one quantity</h3>
            <p>Everything is then set against one number, the <strong>excess per output</strong> <Tex>{"e(T)"}</Tex> of a family of tensors. If there is a zero off the line, the surplus of primes forces <Tex>{"e(T)"}</Tex> to be at most a quantity that tends to zero, for every admissible family. That is <OaRef of="r:bound" name />. With no count of primes at all, one admissible family is built for which <Tex>{"e(T)"}</Tex> is at least a fixed multiple of <Tex>{"A"}</Tex>. That is <OaRef of="r:construction" name />. Since <Tex>{"A"}</Tex> grows without bound, the two cannot both hold (<PaperPage page={36} />).</p>
          </li>
        </ol>
        <TwoBoundsFigure />
      </Section>

      <Section id="dictionary" label="The dictionary" title="A curve on the left, the primes on the right" intro={<>The paper sets its argument beside Bombieri&rsquo;s, line by line (Table 2.1, <PaperPage page={17} />). This is that comparison, retold.</>}>
        <div style={{ overflowX: "auto" }}>
          <table className="rhm-swap">
            <thead><tr><th scope="col" /><th scope="col">A curve over a finite field with <Tex>{"Q=r^2"}</Tex> elements</th><th scope="col">The Riemann hypothesis over <Tex>{"\\Q"}</Tex></th></tr></thead>
            <tbody>
              <tr><th scope="row">What is counted</th><td>Rational points of the curve, apart from one fixed point</td><td>Primes, each with weight <Tex>{"(p-1)\\log p/p^2"}</Tex></td></tr>
              <tr><th scope="row">Why it vanishes there</th><td>At a rational point a function equals its own <Tex>{"Q"}</Tex>-th power</td><td>For a whole number <Tex>{"z"}</Tex>, <Tex>{"z^p\\equiv z"}</Tex> modulo <Tex>{"p"}</Tex></td></tr>
              <tr><th scope="row">Where the high power comes from</th><td>Raising to the power <Tex>{"r"}</Tex> is additive in characteristic <Tex>{"p"}</Tex></td><td>For a digit <Tex>{"b"}</Tex> and <Tex>{"m"}</Tex> a power of <Tex>{"q"}</Tex>, <Tex>{"b^m\\equiv b"}</Tex> modulo <Tex>{"q"}</Tex></td></tr>
              <tr><th scope="row">Multiplicity</th><td>At least <Tex>{"r=\\sqrt Q"}</Tex> at every zero</td><td>About <Tex>{"m\\approx X^{1/2-\\delta}"}</Tex> certified savings at every counted prime</td></tr>
              <tr><th scope="row">The global bound</th><td>The degree of the poles</td><td>The logarithmic size of the outputs, about <Tex>{"m\\log q"}</Tex> for each power</td></tr>
              <tr><th scope="row">What must survive</th><td>A function that is not identically zero</td><td>An excess per output of at least <Tex>{"c_0A-o(A)"}</Tex></td></tr>
            </tbody>
          </table>
        </div>
        <p className="rhm-caption">On the curve the multiplicity is the square root of the number of elements. Here it sits just below the square root of the scale <Tex>{"X"}</Tex>. The end of Section 5 of the paper explains where that exponent comes from.</p>
      </Section>

      <Section id="fields" label="Over a number field" title="Which primes to count" intro={<>The outline is for the rational numbers. The proof itself is written for every number field from Section 3 on, and the new question it meets there is which primes to count (<PaperPage page={openAiSection("3").page!} />).</>}>
        <div className="rhm-grid rhm-grid-3">
          <article className="rhm-plaque">
            <p className="rhm-label">Step 1 · <OaRef of="a:orders" /></p>
            <h3>Pass to a Galois field</h3>
            <p>If the hypothesis fails for some number field, it fails for the smallest Galois extension of the rationals that contains it. So it is enough to treat a finite Galois extension <Tex>{"K/\\Q"}</Tex>.</p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label">Step 2 · <OaRef of="a:oneinterval" /></p>
            <h3>Count one Frobenius class</h3>
            <p>In a quadratic field, a surplus of inert primes can be hidden by a shortage of split ones. The paper counts the primes of a single Frobenius class, and shows that a zero off the line is the same thing as a surplus in one class that persists across a whole interval of scales.</p>
          </article>
          <article className="rhm-plaque">
            <p className="rhm-label">Step 3 · <OaRef of="a:regular" /></p>
            <h3>Read the digits at a split prime</h3>
            <p>The auxiliary prime <Tex>{"q"}</Tex> is chosen to split completely in <Tex>{"K"}</Tex>, with a principal prime above it. Digits are read there, and the multiplicity <Tex>{"m"}</Tex> is a power of <Tex>{"q"}</Tex>.</p>
          </article>
        </div>
        <p className="rhm-caption">After this the tensor argument runs for <Tex>{"K"}</Tex> as it does for <Tex>{"\\Q"}</Tex>. The product formula it needs is stated over all number fields from the start: <OaRef of="r:input" name page />. The last appendix turns the theorem around and uses it to find primes of every Frobenius class in short intervals (<OaRef of="cor:short" page />).</p>
      </Section>

      <Section id="beside" label="Beside the rest of the museum" title="Three results, two methods" intro="The galleries of this museum hold three bodies of work on the same line. Here is how they stand to one another: what each states, how each argues, what each takes from outside, and how each has been checked.">
        <div style={{ overflowX: "auto" }}>
          <table className="rhm-swap rhm-swap-4">
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col">Alpöge and Claude, with the written account <span className="rhm-swap-where">Rooms 7 to 11</span></th>
                <th scope="col">Axiom Math <span className="rhm-swap-where">Gallery 12</span></th>
                <th scope="col">OpenAI <span className="rhm-swap-where">Gallery 13</span></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">What is stated</th>
                <td>The Riemann hypothesis, and the same for every Dirichlet <Tex>{"L"}</Tex>-function (<Ref label="cor:rh" />, <Ref label="thm:grh" />)</td>
                <td>Zeta functions of totally real and CM fields, norm characters, and characters of uniform sign over totally real fields</td>
                <td>Zeta functions of all number fields, all finite-order Hecke <Tex>{"L"}</Tex>-functions, zeros and poles of Artin <Tex>{"L"}</Tex>-functions (<OaRef of="r:main" />, <OaRef of="r:divisors" />)</td>
              </tr>
              <tr>
                <th scope="row">From a zero to the primes</th>
                <td>A bound on one side for a weighted sum over non-split primes is enough (<Ref label="thm:onesided" />)</td>
                <td>The same step, taken over the field</td>
                <td>A zero off the line is a persistent surplus of primes in one Frobenius class (<OaRef of="a:oneinterval" />)</td>
              </tr>
              <tr>
                <th scope="row">The comparison</th>
                <td>One determinant bounded from above and below; the main terms cancel (<Ref label="thm:star" />)</td>
                <td>The same determinant comparison, rebuilt over a totally real field</td>
                <td>One excess per output bounded from above and below; the main terms cancel (<OaRef of="r:bound" />, <OaRef of="r:construction" />)</td>
              </tr>
              <tr>
                <th scope="row">The objects</th>
                <td>CM elliptic curves, theta lifts and automorphic forms on unitary groups: Theorems A, B and C (<Ref label="thm:A" />, <Ref label="thm:B" />, <Ref label="thm:C" />)</td>
                <td>CM abelian varieties and the same chain of lifts</td>
                <td>Tensors with indices placed in a plane, measured by the functionals <Tex>{"H"}</Tex> and <Tex>{"J"}</Tex>, and a product formula for tensors (<OaRef of="r:input" />, <OaRef of="r:residue" />)</td>
              </tr>
              <tr>
                <th scope="row">Taken from outside</th>
                <td>{manuscript.counts.libraryInputs} library inputs, listed one by one in the <Link href={`${exhibitUrl("reader")}/references`}>reader</Link></td>
                <td>Three published theorems, declared as axioms in its Lean release</td>
                <td>{g.inputs.length} other manuscripts by OpenAI, chiefly on the geometry of tensors, and {literature} other references</td>
              </tr>
              <tr>
                <th scope="row">Checked by machine</th>
                <td>Certified in Lean on 21 November 2026: the <Link href={exhibitUrl("formal-proof")}>formal proof</Link>. The certificate names the Riemann hypothesis</td>
                <td>Lean, given the three axioms (<Link href={axiomGallery.routeUrl("lean")}>details</Link>)</td>
                <td>OpenAI&rsquo;s repository says its Lean library proves the theorem, and its checker settings permit only Lean&rsquo;s three standard axioms (<Link href={g.routeUrl("lean")}>details</Link>). Not compiled here</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="rhm-prose" style={{ marginTop: "1.4rem" }}>
          <h3>The same skeleton</h3>
          <p>Both methods argue by contradiction, both turn a zero off the line into a statement about primes, and both then bound one quantity twice so that the main terms cancel and a small remainder decides the matter. In Room 7 that moment is <Link href={`${exhibitUrl("why-it-is-true")}#collision`}>the cancellation</Link>. Here it is the line <Tex>{"\\varepsilon\\le A\\log q/m"}</Tex> above.</p>
          <h3>Different instruments</h3>
          <p>The quantity bounded twice is a determinant of automorphic forms in one case and a functional on tensors in the other. OpenAI&rsquo;s paper describes its argument as very different from the November one, even over the rational numbers, and it draws one line between them: it reads the November announcement as suggesting that the chain of theta lifts plays the part that multiplicity plays in Stepanov&rsquo;s method (<PaperPage page={1} />). That is a remark in the paper, not a theorem, and this museum reports it as such.</p>
          <h3>What follows for the other rooms</h3>
          <p>As statements about zeros in the critical strip, the theorems of Rooms 7 to 12 are special cases of OpenAI&rsquo;s. As proofs they are independent, and each has its own standing. The Lean certificate of November names the Riemann hypothesis. The written account is under review. Axiom Math&rsquo;s extension rests on three assumed theorems. OpenAI&rsquo;s paper is a preprint released on {p.releasedLabel}, described by its own repository as &ldquo;a form of raw research data, rather than polished academic papers&rdquo; (<a href={g.repository.readmeUrl} rel="noopener noreferrer">README</a>). Two independent routes to one statement are worth more than one, and each still has to be read on its own terms.</p>
        </div>
      </Section>

      <Section id="inputs" label="What it rests on" title="The geometry of tensors" intro={<>The proof is {counts.sections - 1} sections and an appendix: {counts.statements} numbered statements and {counts.proofs} proofs in {p.pages} pages. The new instrument is a theory that OpenAI calls arithmetic tensor geometry, developed in companion manuscripts in the same repository. The paper says of it that it was developed with AI (<PaperPage page={openAiSection("4").page!} />).</>}>
        <div style={{ overflowX: "auto" }}>
          <table className="rhm-ledger">
            <thead><tr><th scope="col">Cited as</th><th scope="col">OpenAI manuscript</th><th scope="col">What this paper takes from it</th><th scope="col">Cited in</th></tr></thead>
            <tbody>
              {g.inputs.map((input) => {
                const reference = g.references.find((item) => item.key === input.key);
                return (
                  <tr key={input.key}>
                    <th scope="row"><code>[{input.tag}]</code></th>
                    <td>{input.title} <span style={{ color: "hsl(var(--rhm-stone-dim))" }}>({input.edition})</span></td>
                    <td>{input.role}</td>
                    <td>{reference?.sections.length ? reference.sections.map((number) => (/^\d+$/.test(number) ? `§${number}` : `App. ${number}`)).join(", ") : ""}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="rhm-caption">These manuscripts are inputs to the written proof, in the way the library inputs are inputs to the written account in <Link href={exhibitUrl("reader")}>Room 11</Link>. This museum has not read them. The other {literature} references include Stepanov, Bombieri, Strassen, Dwork, Chebotarev, and Lagarias and Odlyzko. The <Link href={g.routeUrl("proof-route")}>proof route</Link> shows which sections cite which.</p>
      </Section>

      <Section id="next" label="Go further" title="Trace it, or check what the machine was asked">
        <div className="rhm-grid rhm-grid-2">
          <Link className="rhm-plaque" href={g.routeUrl("proof-route")} style={{ textDecoration: "none" }}>
            <p className="rhm-label rhm-label-moss">The proof route and its map</p>
            <h3>Every section, every numbered statement</h3>
            <p>The six parts in order, what each section does, the statements it proves with their pages, what it draws on, and a map of the paper drawn from its own cross-references.</p>
          </Link>
          <Link className="rhm-plaque" href={g.routeUrl("lean")} style={{ textDecoration: "none" }}>
            <p className="rhm-label rhm-label-moss">The Lean library</p>
            <h3>Five statements, three standard axioms</h3>
            <p>Exactly what the formal statements say, where they are in the repository, and what this museum did and did not check.</p>
          </Link>
        </div>
        <OpenAiProvenance />
      </Section>

      <ExhibitFooter slug={slug} />
    </div>
  );
}
