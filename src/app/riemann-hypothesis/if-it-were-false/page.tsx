import type { Metadata } from "next";
import Link from "next/link";
import FalseWorldExhibit from "@/components/rh-museum/false-world-exhibit";
import { ExhibitFooter, ExhibitHeader, Precise, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";

const slug = "if-it-were-false";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "Drag a hypothetical zero of the zeta function off the critical line and watch the error in the prime count outgrow every square-root bound. An interactive picture of the world the proof rules out.",
  alternates: { canonical: exhibitUrl(slug) },
};

export default function IfItWereFalse() {
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug} numeric>
        <p className="rhm-lede">
          For 167 years this world was possible. One zero, a short way off the line, and the primes would be wilder than anyone feared. Take the amber point and pull it to the right.
        </p>
      </ExhibitHeader>

      <div className="rhm-wrap" style={{ paddingBottom: "1rem" }}>
        <FalseWorldExhibit />
      </div>

      <Section label="What you are looking at" title="One loud wave">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p>The chart shows how far the weighted prime count <Tex>{"\\psi(x)"}</Tex> strays from its trend <Tex>{"x"}</Tex>, measured in units of <Tex>{"\\sqrt{x}"}</Tex>. In those units every true zero contributes a wave of constant strength, so the ribbon drawn from the first 30 zeros keeps its width from ten to a trillion. With all the zeros the ribbon does widen in the long run, but only by a factor of at most <Tex>{"\\log^2 x"}</Tex>.</p>
            <p>A zero at real part <Tex>{"\\beta"}</Tex> contributes a wave of size about <Tex>{"2x^{\\beta}/\\gamma"}</Tex>. Divide by <Tex>{"\\sqrt{x}"}</Tex> and what is left is <Tex>{"x^{\\beta-1/2}"}</Tex>. On the line that exponent is zero. Off the line it is positive, and the wave grows for ever.</p>
            <p>Try a real part of 0.55. Even at a trillion nothing looks wrong. That is why no computer search could settle the question. Now try 0.7.</p>
          </div>
          <div className="rhm-prose">
            <p><strong>Why the twin appears.</strong> A symmetry of the zeta function, its functional equation, makes the zeros symmetric about the critical line. A zero at <Tex>{"\\beta+i\\gamma"}</Tex> would bring one at <Tex>{"1-\\beta+i\\gamma"}</Tex> with it. The exhibit adds both, as it must. The twin on the left is quiet. The one on the right does the damage.</p>
            <p><strong>Why a computer could not settle it.</strong> A stray zero very close to the line, or very high up, would stay hidden in any range a machine can reach. Every zero up to height three trillion, about twelve trillion of them, said nothing about the next one. Only a proof could close the right half of the strip.</p>
            <p><Link href={exhibitUrl("why-it-is-true")}>Room 7: the proof that closes it</Link>.</p>
          </div>
        </div>
        <div style={{ marginTop: "1.5rem", display: "grid", gap: "0.75rem" }}>
          <Precise label="thm:grh" note={<>The symmetry used above is the functional equation, input <Ref label="lib:B1.1" /> of the paper.</>} />
        </div>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
