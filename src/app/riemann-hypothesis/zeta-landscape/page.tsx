import type { Metadata } from "next";
import Link from "next/link";
import LandscapeExhibit from "@/components/rh-museum/landscape-exhibit";
import { ExhibitFooter, ExhibitHeader, Ref, Section, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";

const slug = "zeta-landscape";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "Walk up the critical line and watch the Riemann zeta function cross zero at 14.134725, 21.022040 and every zero after. Then step off the line and see that it never does.",
  alternates: { canonical: exhibitUrl(slug) },
};

export default function ZetaLandscape() {
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug} numeric>
        <p className="rhm-lede">
          Stand at the foot of the critical line and start climbing. At height 14.134725 the zeta function is exactly zero. Keep going and it happens again at 21.022040, and again, without end. Take the walk, then try another line.
        </p>
      </ExhibitHeader>

      <div className="rhm-wrap" style={{ paddingBottom: "1rem" }}>
        <LandscapeExhibit />
      </div>

      <Section label="What you are looking at" title="Two views of one walk">
        <div className="rhm-grid rhm-grid-2">
          <div className="rhm-prose">
            <p><strong>The graph is a height profile.</strong> At the point <Tex>{"\\tfrac12+it"}</Tex> the value of <Tex>{"\\zeta"}</Tex> is a complex number. Hardy noticed that after a known twist it becomes real. The twisted value is written <Tex>{"Z(t)"}</Tex>, and it is positive or negative but never complex, so it can be drawn as an ordinary graph. Each time the graph crosses the axis, <Tex>{"\\zeta"}</Tex> has a zero on the line.</p>
            <p>This is how zeros are counted in practice. A sign change of <Tex>{"Z"}</Tex>, computed with a rigorous error bound, certifies a zero. Hardy used it in 1914 to prove that the line carries infinitely many zeros.</p>
          </div>
          <div className="rhm-prose">
            <p><strong>The round panel shows the untwisted value.</strong> The dot is <Tex>{"\\zeta(\\tfrac12+it)"}</Tex> itself, moving in the complex plane, with a fading trail. It loops around and around, and each loop is pulled through the origin. Press <em>Next zero</em> and the dot lands on the amber ring.</p>
            <p><strong>Now change the line.</strong> Walk the line with real part 0.6, or 0.75, or 1. The rose curve shows the size of <Tex>{"\\zeta"}</Tex> there. It dips where the critical line has a zero, and it never touches the axis. The loops in the round panel miss the origin every time.</p>
          </div>
        </div>
      </Section>

      <Section label="What the theorem adds" title="The picture stops at height 100. The theorem does not.">
        <div className="rhm-prose">
          <p>Computers have followed this walk a very long way. By 2021 every zero up to height three trillion had been checked and found on the line. That is evidence, and before November 2026 it was the best anyone had. It could never have been a proof, because the walk has no end.</p>
          <p>The theorem covers all of it at once: on every line to the right of the critical line, at every height, <Tex>{"\\zeta"}</Tex> is never zero (<Ref label="thm:grh" />). The proof does not walk. <Link href={exhibitUrl("why-it-is-true")}>Room 7 shows what it does instead</Link>.</p>
        </div>
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
