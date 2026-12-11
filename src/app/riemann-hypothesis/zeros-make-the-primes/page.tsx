import type { Metadata } from "next";
import Link from "next/link";
import ZerosExhibit from "@/components/rh-museum/zeros-exhibit";
import { ExhibitFooter, ExhibitHeader, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";

const slug = "zeros-make-the-primes";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "Add zeta zeros one at a time and watch the explicit formula sharpen into the exact staircase of the primes. An interactive numerical illustration with up to 1,000 zeros.",
  alternates: { canonical: exhibitUrl(slug) },
};

export default function ZerosMakeThePrimes() {
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug} numeric>
        <p className="rhm-lede">
          The primes look scattered. Riemann found that they are a chord. Every zero of the zeta function contributes one pure wave, and when all the waves are added the result is the exact, jagged count of the primes. Add them yourself.
        </p>
      </ExhibitHeader>

      <div className="rhm-wrap" style={{ paddingBottom: "1rem" }}>
        <ZerosExhibit />
      </div>

      <Section label="What you are looking at" title="A staircase and a sum of waves">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p>
              <strong>The amber staircase is exact.</strong> In the first view it is Chebyshev&rsquo;s function <Tex>{"\\psi(x)"}</Tex>: walk along the number line and step up each time you pass a prime or a power of a prime. Bigger primes give bigger steps (a prime <Tex>{"p"}</Tex> counts for <Tex>{"\\log p"}</Tex>), which makes the trend a straight line. Switch the view and it becomes <Tex>{"\\pi(x)"}</Tex>, the plain count: one step of height one at each prime, as at the entrance.
            </p>
            <p>
              <strong>The cyan curve is a formula.</strong> With no zeros it is a smooth trend: the straight line <Tex>{"x"}</Tex> for <Tex>{"\\psi"}</Tex>, the logarithmic integral for <Tex>{"\\pi"}</Tex>. Press <em>+ 1 zero</em> and the first wave is added. It is long and lazy, and it already bends the curve toward the first few steps. The tenth wave is finer. By the hundredth the curve has corners.
            </p>
            <p>
              <strong>The strip at the bottom shows the newest wave on its own.</strong> Its height on the critical line sets its pitch: the higher the zero, the faster its wave ripples. Higher zeros carry finer detail, which is why the corners of the staircase sharpen as you add more.
            </p>
          </div>
          <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
            <div className="rhm-prose">
              <p><strong>Each zero has two numbers.</strong> Its height on the line sets the pitch of its wave: the higher the zero, the finer the ripple. Its real part sets how fast the wave gets louder as you count further. Every zero is at ½, so every wave gets louder at the same gentle rate, the square root.</p>
            </div>
            <details className="rhm-precise">
              <summary><span className="rhm-label rhm-label-cyan">The formula</span><span>What the exhibit computes</span></summary>
              <div className="rhm-precise-body rhm-prose" style={{ fontSize: "1rem" }}>
            <p>The formula for <Tex>{"\\psi"}</Tex>, valid for every <Tex>{"x>1"}</Tex> that is not a prime power, is</p>
            <Tex display>{"\\psi(x)\\;=\\;x\\;-\\sum_{\\rho}\\frac{x^{\\rho}}{\\rho}\\;-\\;\\log 2\\pi\\;-\\;\\tfrac12\\log\\!\\big(1-x^{-2}\\big)."}</Tex>
            <p>
              The sum runs over the zeros <Tex>{"\\rho"}</Tex> of <Tex>{"\\zeta"}</Tex> in the critical strip, taken in conjugate pairs. A pair <Tex>{"\\rho=\\beta\\pm i\\gamma"}</Tex> contributes
            </p>
            <Tex display>{"-\\,2\\operatorname{Re}\\frac{x^{\\rho}}{\\rho}\\;=\\;-\\,\\frac{2\\,x^{\\beta}}{\\beta^{2}+\\gamma^{2}}\\,\\big(\\beta\\cos(\\gamma\\log x)+\\gamma\\sin(\\gamma\\log x)\\big),"}</Tex>
            <p>
              one wave in <Tex>{"\\log x"}</Tex> of pitch <Tex>{"\\gamma"}</Tex> and size about <Tex>{"2x^{\\beta}/\\gamma"}</Tex>. For <Tex>{"\\pi(x)"}</Tex> the exhibit uses Riemann&rsquo;s own version: <Tex>{"J(x)=\\operatorname{li}(x)-\\sum_\\rho\\operatorname{li}(x^{\\rho})-\\log 2+\\int_x^\\infty\\frac{dt}{t(t^2-1)\\log t}"}</Tex>, followed by Möbius inversion <Tex>{"\\pi(x)=\\sum_{n}\\frac{\\mu(n)}{n}J(x^{1/n})"}</Tex>.
            </p>
              </div>
            </details>
          </div>
        </div>
      </Section>

      <Section label="Why this room matters" title="The real part is the volume">
        <div className="rhm-prose">
          <p>
            The size of one wave is about <Tex>{"2x^{\\beta}/\\gamma"}</Tex>, where <Tex>{"\\gamma"}</Tex> is the height of the zero and <Tex>{"\\beta"}</Tex> its real part. The height sets the pitch. The real part sets how fast the wave grows as <Tex>{"x"}</Tex> grows. Every wave in this exhibit grows like <Tex>{"\\sqrt{x}"}</Tex>, because every zero used here has <Tex>{"\\beta=\\tfrac12"}</Tex>.
          </p>
          <p>
            That is the Riemann Hypothesis in the language of this room: no wave is louder than <Tex>{"\\sqrt{x}"}</Tex>. Added together, the waves move the count by about the square root of where you are standing, up to a factor of at most <Tex>{"\\log^2 x"}</Tex>. A single zero with <Tex>{"\\beta>\\tfrac12"}</Tex> would add a wave that eventually drowns out all the others. The theorem says there is none (<Ref label="thm:grh" />).
          </p>
          <p>
            The explicit formula itself is classical. Riemann wrote it down in 1859 and von Mangoldt proved it in 1895, long before anyone knew where the zeros were. It holds wherever the zeros turn out to be, which is exactly why it can show you what would go wrong if one of them moved.
          </p>
          <p>
            <Link href={exhibitUrl("if-it-were-false")}>Room 4 moves one</Link>. <Link href={exhibitUrl("why-it-is-true")}>Room 7 shows why none can</Link>.
          </p>
        </div>
      </Section>

      <Section label="Research context" title="Why Riemann matters to Shadow Theory">
        <div className="rhm-prose">
          <p>
            This exhibit shows how the explicit formula connects prime powers and zeta zeros. It also explains why Riemann has been central to my work: if one geometry can produce both readings and make the critical line a consequence, it may tell us something about the aperture that shapes the readout in Shadow Theory.
          </p>
          <p>
            <Link href="/atlas?focus=rh-face">Explore the Riemann spectral face in the Reality Atlas</Link>.
          </p>
        </div>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
