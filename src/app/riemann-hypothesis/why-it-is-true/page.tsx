import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CollisionFigure, LatticeFigure, MirrorFigure, OneSidedFigure } from "@/components/rh-museum/hall-figures";
import { CeilingFigure, DeterminantFigure, FillingFigure, HalfPlaneFigure, ScalesFigure, ShortFormsFigure } from "@/components/rh-museum/hall-static-figures";
import TourStrip from "@/components/rh-museum/tour-strip";
import { ExhibitFooter, ExhibitHeader, InWords, Precise, Ref, Tex, Wayfinding } from "@/components/rh-museum/frame";
import { rhMuseum } from "@/config/rh-museum";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";
import { manuscript, paperRef, readerChapterUrl, renderTex } from "@/lib/rh-museum/manuscript";
import { cancellation } from "@/lib/rh-museum/tour";

const slug = "why-it-is-true";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "The proof of the Riemann Hypothesis in ten stations: a prime count that needs a bound on one side only, the instrument that measures it, three pillars, one collision in which the main height cancels, and the way back to every zero. Plain words, a picture and the precise statement at each step.",
  alternates: { canonical: exhibitUrl(slug) },
};

const stations = [
  { id: "target", title: "Aim to the right of the line", short: "The target" },
  { id: "reduction", title: "Trade the zeros for a count of primes", short: "Zeros to primes" },
  { id: "instrument", title: "Build an instrument for each scale", short: "Admissible data" },
  { id: "heights", title: "One law of size: the product formula", short: "Heights" },
  { id: "pillar-a", title: "Pillar A: some integral rows are short", short: "Theorem A" },
  { id: "pillar-b", title: "Pillar B: there are enough of them", short: "Theorem B" },
  { id: "pillar-c", title: "Pillar C: integral rows cannot all be short", short: "Theorem C" },
  { id: "collision", title: "The collision: the main height cancels", short: "The cancellation" },
  { id: "back", title: "Back to the primes, and to every character", short: "Back to GRH" },
  { id: "mirror", title: "The mirror", short: "Back to RH" },
];
const stationNumber = (id: string) => stations.findIndex((station) => station.id === id) + 1;

function Station({ id, pull, children }: { id: string; pull?: ReactNode; children: ReactNode }) {
  const index = stations.findIndex((station) => station.id === id);
  const station = stations[index];
  return (
    <section className="rhm-section rhm-station" id={station.id} aria-labelledby={`${station.id}-title`}>
      <div className="rhm-wrap">
        <header className="rhm-station-head">
          <p className="rhm-station-number">Station {index + 1} of {stations.length}</p>
          <h2 id={`${station.id}-title`}>{station.title}</h2>
        </header>
        {pull ? <p className="rhm-pull">{pull}</p> : null}
        <div className="rhm-depths">{children}</div>
      </div>
    </section>
  );
}
const Plain = ({ children }: { children: ReactNode }) => <div><p className="rhm-label rhm-depth-tag">In plain words</p><div className="rhm-prose">{children}</div></div>;
const Picture = ({ children }: { children: ReactNode }) => <div><p className="rhm-label rhm-label-cyan rhm-depth-tag">The picture</p>{children}</div>;
const PreciseBlock = ({ children }: { children: ReactNode }) => <div className="rhm-depth-precise" style={{ display: "grid", gap: "0.6rem" }}><p className="rhm-label rhm-label-cyan rhm-depth-tag" style={{ marginBottom: 0 }}>For the specialist</p>{children}</div>;

/** The seven statements a reader of version 14 checks first, with their numbers read from the manuscript. */
const anchors = [
  { label: "thm:grh", role: "The theorem: no zero to the right of the line", station: "target" },
  { label: "cor:rh", role: "The critical line for every Dirichlet L-function, and for zeta", station: "mirror" },
  { label: "thm:onesided", role: "The one-sided criterion", station: "reduction" },
  { label: "thm:A", role: "Theorem A: short forms", station: "pillar-a" },
  { label: "thm:B", role: "Theorem B: enough forms", station: "pillar-b" },
  { label: "thm:C", role: "Theorem C: integral forms are long", station: "pillar-c" },
  { label: "thm:star", role: "The main inequality, after the cancellation", station: "collision" },
];

export default function WhyItIsTrue() {
  const paper = rhMuseum.paper;
  const star = paperRef("thm:star");
  const onesided = paperRef("eq:onesided");
  const collisionSteps = [
    { title: "The bound from above", html: `Rows from Pillar A, as many independent ones as Pillar B provides. A squared volume is at most the product of the squared lengths, so the logarithm of the squared volume of ${renderTex("n")} such rows is at most ${renderTex("n\\,(h_{\\mathrm{main}}-m\\,\\mathrm{rem}+\\cB\\log b)")}.` },
    { title: "The bound from below", html: `Pillar C, for the same rows: ${renderTex("d_R\\,(h_{\\mathrm{main}}-3\\cB\\log b)")} is at most that logarithm plus twice the index.` },
    { title: "The same height on both sides", html: `Write both sides per dimension. The few missing dimensions cost ${renderTex("4x^{99}")} and twice the index costs ${renderTex("10\\log(1+b^2)\\,\\cB")}. The main height ${renderTex("h_{\\mathrm{main}}")} now stands on both sides. Subtract it.` },
    { title: "What is left", html: `Only small terms survive: ${renderTex("m\\cdot\\mathrm{rem}\\le(\\log b)^2\\,\\cB")}. This is the main inequality ${renderTex("(\\star)")}, ${star.text} of the paper.` },
  ];
  // Where the pages go: the span of each part, read from the manuscript's own page numbers.
  const sections = manuscript.chapters.filter((chapter) => chapter.level === 1 && chapter.page);
  const parts = manuscript.parts.map((part) => {
    const inPart = sections.filter((chapter) => chapter.part === part.id);
    if (!inPart.length) return null;
    const first = inPart[0];
    const after = sections[sections.indexOf(inPart[inPart.length - 1]) + 1];
    const last = after?.page ? after.page - 1 : null;
    return { ...part, first, from: first.page!, pages: last ? last - first.page! + 1 : paper.pages - first.page! + 1, sections: inPart.length };
  }).filter((part): part is NonNullable<typeof part> => part !== null);
  const pillarPages = parts.filter((part) => /^Part (II|III|IV)$/.test(part.id)).reduce((total, part) => total + part.pages, 0);
  // The two displays of the cancellation, broken over two lines at their inequality signs so that they fit a phone.
  const [fiveLeft, fiveRight] = cancellation.fiveTerm.split("\\le ");
  const fiveTermDisplay = `\\begin{aligned}&${fiveLeft}\\\\&\\quad\\le ${fiveRight}\\end{aligned}`;
  const afterParts = cancellation.afterCancelling.split("\\le");
  const afterDisplay = `\\begin{aligned}${afterParts[0]}&\\le${afterParts[1]}\\\\&\\le${afterParts[2]}\\qquad(\\star)\\end{aligned}`;
  const onePage = manuscript.chapters.find((chapter) => chapter.slug === "the-proof-in-one-page");
  const fivePages = manuscript.chapters.find((chapter) => chapter.slug === "the-proof-in-five-pages");

  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug}>
        <p className="rhm-lede">
          The proof never touches the critical line. It clears the half-plane to its right, and a mirror does the rest. Here is the whole route in ten stations. At each one you get what happens in plain words, a picture, and the exact statement from the paper.
        </p>
        <p className="rhm-caption" style={{ marginTop: "1rem" }}>
          The theorem was proved by {rhMuseum.credits.proof}, and their Lean proof of the Riemann Hypothesis is certified. The telling follows version {paper.version} of {paper.author}&rsquo;s written account, which is {paper.statusLabel.toLowerCase()} and follows the route of the shorter Lean proof. Every statement number, page and source line on this page is read from the manuscript each time the site is built.
        </p>
      </ExhibitHeader>

      <section className="rhm-section" aria-labelledby="shape-title" style={{ paddingTop: 0 }}>
        <div className="rhm-wrap">
          <div className="rhm-section-head">
            <p className="rhm-label">The shape of the proof</p>
            <h2 id="shape-title">Four moves</h2>
            <p>The paper opens with the same four steps on one page. Hold on to them and the ten stations fall into place.</p>
          </div>
          <ol className="rhm-onepage">
            <li><p className="rhm-label">Step 1 · stations {stationNumber("target")} and {stationNumber("reduction")}</p><h3>From zeros to a one-sided prime count</h3><p>Count the primes in a progression that do not split in a chosen quadratic field. A zero to the right of the line would push that count above its expected value again and again. So an upper bound on the count is enough. No lower bound is ever needed.</p></li>
            <li><p className="rhm-label">Step 2 · stations {stationNumber("instrument")} and {stationNumber("heights")}</p><h3>An instrument that measures primes</h3><p>For each large scale, build a number field and two finite-dimensional spaces of forms on it, the columns and the rows, linked by a chain of lifts. Give every family of rows a height, a size measured at all places at once.</p></li>
            <li><p className="rhm-label">Step 3 · stations {stationNumber("pillar-a")} to {stationNumber("pillar-c")}</p><h3>Three pillars</h3><p>A: some integral rows are short, and how short depends on the prime count. B: there are enough of them to fill the space. C: integral rows cannot all be short.</p></li>
            <li><p className="rhm-label">Step 4 · stations {stationNumber("collision")} to {stationNumber("mirror")}</p><h3>The collision</h3><p>A and B build a family that C says is too short unless the prime count is small. One enormous number stands on both sides and cancels. What is left is the upper bound of Step 1, and the theorem follows.</p></li>
          </ol>
          <div className="rhm-entrance-actions">
            {onePage ? <Link className="rhm-btn" href={readerChapterUrl(onePage.slug)} prefetch={false}>The proof in one page, in the paper&rsquo;s words</Link> : null}
            {fivePages ? <Link className="rhm-btn rhm-btn-ghost" href={readerChapterUrl(fivePages.slug)} prefetch={false}>The proof in five pages</Link> : null}
            <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("inside-the-pillars")}>How the pillars are proved</Link>
          </div>
        </div>
      </section>

      <TourStrip stations={stations.map((station) => ({ id: station.id, title: station.short }))} label="Stations of the proof tour" />

      <Station id="target" pull="A zero to the right of the line would leave a mark on the primes. So that is where to look.">
        <Plain>
          <p>The famous sentence says that every nontrivial zero has real part exactly ½. The proof aims at something that sounds weaker: <strong>no zero has real part greater than ½.</strong></p>
          <p>Picture a wall. It has been known since 1896 that there are no zeros with real part 1 or more. That fact gave the prime number theorem, and the wall stood at 1. The whole proof is spent moving it from 1 to ½.</p>
          <p>The theorem covers every Dirichlet <Tex>{"L"}</Tex>-function at once. The zeta function is the simplest of them.</p>
        </Plain>
        <Picture><HalfPlaneFigure mirrorStation={stationNumber("mirror")} /></Picture>
        <PreciseBlock><Precise label="thm:grh" open /></PreciseBlock>
      </Station>

      <Station id="reduction" pull="You do not have to know where the primes are. You only have to stop one count from running high.">
        <Plain>
          <p>Fix a modulus <Tex>{"M"}</Tex> and a prime <Tex>{"d"}</Tex>, and look at the primes <Tex>{"p\\equiv1\\pmod M"}</Tex>. In the number system <Tex>{"\\Q(\\sqrt{-d})"}</Tex> each of them either splits in two or stays whole. Give weight <Tex>{"2\\log p"}</Tex> to the ones that stay whole and nothing to the ones that split. Add the weights up to <Tex>{"x"}</Tex>, subtract what was expected, and call the normalised difference <Tex>{"R_M(x)"}</Tex>.</p>
          <p><strong>A zero makes this count swing.</strong> Each zero of an <Tex>{"L"}</Tex>-function modulo <Tex>{"M"}</Tex> pushes <Tex>{"R_M"}</Tex> up and down in a wave, and the further right the zero, the bigger the wave. A zero with real part above <Tex>{"\\beta"}</Tex> would carry <Tex>{"R_M(x)"}</Tex> above <Tex>{"x^{\\beta-1}"}</Tex> infinitely often.</p>
          <p>Two things could spoil that. A second family of functions, the twists by the character of <Tex>{"\\Q(\\sqrt{-d})"}</Tex>, pushes the other way and could hide a zero. And many zeros might conspire so that their upswings cancel. The first is dealt with by choice: the prime <Tex>{"d"}</Tex> is free, and it can be chosen so that the twists have no zeros in the region that matters. Then <strong>Landau&rsquo;s lemma</strong> deals with the conspiracy: for a quantity bounded on one side, there is no hiding.</p>
          <p>So the whole theorem comes down to a ceiling: <Tex>{"R_M(x)\\le x^{-1/2+\\varepsilon}"}</Tex>. Everything from here to station {stationNumber("back")} exists to prove that one upper bound.</p>
        </Plain>
        <Picture><OneSidedFigure /></Picture>
        <PreciseBlock>
          <p className="rhm-caption" style={{ margin: 0 }}>In the paper&rsquo;s terms (<Ref label="sub:primeerror" />): with <Tex>{"\\Lambda"}</Tex> von Mangoldt&rsquo;s function and <Tex>{"\\chi_d"}</Tex> the quadratic character,</p>
          <Tex display>{"\\lambda_M(\\nu)=\\mathbf{1}_{\\nu\\equiv1\\,(M)}\\,\\Lambda(\\nu)\\big(1-\\chi_d(\\nu)\\big),\\qquad R_M(x)=\\Sigma_0(x)-\\Sigma_1(x)-\\frac{\\log x}{\\varphi(M)}-\\re\\,\\mathcal{L}_M(1)."}</Tex>
          <p className="rhm-caption" style={{ margin: 0 }}>The transform of <Tex>{"R_M"}</Tex> has a pole at each zero <Tex>{"\\rho"}</Tex> of an <Tex>{"L(s,\\xi)"}</Tex> modulo <Tex>{"M"}</Tex>, with positive weight, and at each zero of a twist <Tex>{"L(s,\\xi\\chi_d)"}</Tex>, with negative weight.</p>
          <Precise label="prop:polar" />
          <Precise label="thm:onesided" open />
          <Precise label="prop:appB-zerofree-twist" note={<>This is library input <Ref label="lib:B2.1" />.</>} />
          <Precise label="prop:appB-polar-landau" note={<>This is library input <Ref label="lib:B2.2" />.</>} />
        </PreciseBlock>
      </Station>

      <Station id="instrument" pull="For each large number x, a finite machine tuned to x.">
        <Plain>
          <p>The proof does not study the zeta function head on. For each large number <Tex>{"x"}</Tex> it builds a finite collection of objects and asks one question of it. The paper calls the objects <strong>rows</strong> and <strong>columns</strong>, and the recipe for building them <strong>admissible data</strong>.</p>
          <p>As an analogy, think of a row as an arrow drawn on squared paper. Three facts about the arrows are all you need to carry forward. Each arrow has a <strong>length</strong>. Some arrows end exactly on a grid point, and those are called <strong>integral</strong>. And there is a fixed number of independent directions an arrow can point in, the dimension <Tex>{"d_R"}</Tex>.</p>
          <p>The sizes of everything are fixed by three scales, <Tex>{"x"}</Tex>, <Tex>{"x_1"}</Tex> and <Tex>{"b"}</Tex>, each vastly larger than the last. The paper proves that such data exist at every large scale, so the instrument can be built for every <Tex>{"x"}</Tex> the argument needs.</p>
        </Plain>
        <Picture><ScalesFigure /></Picture>
        <PreciseBlock>
          <p className="rhm-caption" style={{ margin: 0 }}>In the paper&rsquo;s terms: fix <Tex>{"N_0"}</Tex> divisible by 18480 and a prime <Tex>{"d\\equiv N_0/2-1\\pmod{N_0}"}</Tex>. The field is <Tex>{"E=\\Q(\\sqrt{-d})(\\zeta_{N_1})"}</Tex>. Columns are algebraic modular forms on a definite unitary space of rank <Tex>{"k"}</Tex>, rows live on an indefinite space of rank <Tex>{"r=k+m-1"}</Tex>, a finite group <Tex>{"\\sG"}</Tex> acts on rows through a good idempotent, Poincaré maps <Tex>{"P_s"}</Tex> carry columns to rows, and for each twist <Tex>{"\\vartheta"}</Tex> an <Tex>{"m"}</Tex>-step chain of theta lifts <Tex>{"\\Theta_\\vartheta"}</Tex> carries rows to a place where they can be measured. Every symbol is collected in <Ref label="tab:params">the master table of parameters and scales</Ref>.</p>
          <Precise label="def:param" />
          <Precise label="def:data" />
          <Precise label="prop:existdata" />
        </PreciseBlock>
      </Station>

      <Station id="heights" pull="A whole number that is not zero cannot be small everywhere at once.">
        <Plain>
          <p>Take the grid of whole-number points in the plane. Any two independent grid vectors span a parallelogram of area at least 1. You can make one long and one short, but the area has a floor.</p>
          <p>The floor comes from a law of arithmetic, the <strong>product formula</strong>. A non-zero rational number that is small in the ordinary sense must be large at some prime. Size cannot be made small everywhere at once.</p>
          <p>The paper turns this into a single measure, the <strong>height</strong> of a family of numbers: its ordinary size and its size at every prime, added together. The product formula says the constant 1 cannot have negative height. <strong>That one fact is the source of every lower bound in the proof.</strong></p>
        </Plain>
        <Picture><LatticeFigure /></Picture>
        <PreciseBlock>
          <Precise label="def:height" />
          <Precise label="prop:height" note={<>Part (d) is the product formula.</>} />
        </PreciseBlock>
      </Station>

      <Station id="pillar-a" pull="This is where the primes enter the proof: as a discount on the length of a vector.">
        <Plain>
          <p><strong>Theorem A builds rows that are short.</strong> It starts from integral columns, carries them across to rows, and measures the result.</p>
          <p>How short? The bound on the length has three parts. One is a fixed number called the main height. The proof never computes it. One is a small allowance for error. The third is the interesting one. At each prime that does not split, the lifted forms turn out to be divisible by a power of that prime. Divide the power out and the form gets shorter while staying almost integral. Add up the savings over all such primes and you get exactly the prime count of station {stationNumber("reduction")}: the more non-split primes there are beyond the expected number, the shorter the rows.</p>
          <p>How far the rows fall short of being integral, their index, is under control.</p>
        </Plain>
        <Picture><ShortFormsFigure /></Picture>
        <PreciseBlock>
          <p className="rhm-caption" style={{ margin: 0 }}>In the paper&rsquo;s terms: projected Poincaré translates of integral ramified columns have squared norm at most <Tex>{"\\exp(h_{\\mathrm{main}}-m\\,\\mathrm{rem}+\\cB\\log b)"}</Tex> after the lift, in every conjugate. Here <Tex>{"\\mathrm{rem}"}</Tex> is the weighted non-split prime remainder.</p>
          <Precise label="thm:A" open note={<>Its main inputs are <Ref label="thm:seesaw" />, <Ref label="thm:localdiv" />, <Ref label="thm:schurjet" /> and <Ref label="thm:twistedhecke" />. <Link href={`${exhibitUrl("inside-the-pillars")}#pillar-a`}>Walk the inside of Pillar A.</Link></>} />
        </PreciseBlock>
      </Station>

      <Station id="pillar-b" pull="Short rows are no use if they all point the same way.">
        <Plain>
          <p><strong>Theorem B says they do not.</strong> A small set of translates already spans the row space except for a sliver: at least <Tex>{"(1-4/b^2)\\,d_R"}</Tex> of its <Tex>{"d_R"}</Tex> dimensions.</p>
          <p>Behind it stands a counting lemma. Suppose that for every subspace there is a translate that sends at most about halfway between that subspace&rsquo;s fair share and everything into it. Then a few translates fill almost everything. Showing that the translates are spread out in that sense is the work of Part III of the paper.</p>
          <p>With A and B together there is now a large family of independent rows that are short and almost integral.</p>
        </Plain>
        <Picture><FillingFigure /></Picture>
        <PreciseBlock>
          <Precise label="thm:B" open note={<>The counting lemma is <Ref label="lem:few" />. The spreading is <Ref label="thm:fill-main" />. <Link href={`${exhibitUrl("inside-the-pillars")}#pillar-b`}>Walk the inside of Pillar B.</Link></>} />
          <Precise label="lem:few" />
        </PreciseBlock>
      </Station>

      <Station id="pillar-c" pull="Compare one volume with a twisted copy of itself. The comparison has a floor.">
        <Plain>
          <p><strong>Theorem C is the floor of station {stationNumber("heights")}, for rows.</strong> Take any family of almost <Tex>{"d_R"}</Tex> independent, almost integral rows. Their squared volume cannot be small in every conjugate at once: per dimension, its logarithm is at least <Tex>{"h_{\\mathrm{main}}"}</Tex>, up to the error budget and the index. It is the same main height as in Theorem A.</p>
          <p>The proof is a comparison of determinants. The lift chain can be twisted, and each twist <Tex>{"\\vartheta"}</Tex> gives a squared volume <Tex>{"\\fz(\\vartheta)"}</Tex>. Compare the untwisted volume with the volume for a well-chosen twist, in two ways.</p>
          <p>One way uses the family itself. Because the rows are almost integral, one determinant bounds the twisted volume in terms of the untwisted one. The other way is Galois theory: the volume splits into <Tex>{"m"}</Tex> stages, and at each stage the ratio of untwisted to twisted is small by an amount that adds up to the main height.</p>
          <p>Multiply the two ratios and you get exactly 1. The height of 1 cannot be negative. That is the whole theorem.</p>
        </Plain>
        <Picture><DeterminantFigure /></Picture>
        <PreciseBlock>
          <Precise label="thm:C" open note={<>Its four inputs are <Ref label="prop:crude" />, <Ref label="prop:rowvol" />, <Ref label="prop:fit" /> and <Ref label="prop:liftvol" />, the content of Part IV. <Link href={`${exhibitUrl("inside-the-pillars")}#pillar-c`}>Walk the inside of Pillar C.</Link></>} />
          <Precise label="lem:onedet" />
          <Precise label="def:indexle" />
        </PreciseBlock>
      </Station>

      <Station id="collision" pull="Measure the same thing twice. The enormous number cancels.">
        <Plain>
          <p>Take the rows from Pillar A, as many independent ones as Pillar B provides, and ask for their volume.</p>
          <p>From above: a volume is at most the product of the lengths, so Pillar A bounds it. From below: Pillar C bounds it. Put the two together and divide by the dimension. The paper arrives at one line, with five terms inside one bracket on the right:</p>
          <div className="rhm-cancel">
            <p className="rhm-label">The comparison, as printed in the proof of {star.text}</p>
            <Tex display>{fiveTermDisplay}</Tex>
            <ol className="rhm-terms">
              {cancellation.terms.map((term) => (
                <li key={term.tex} className={term.fate === "cancels" ? "is-cancels" : term.fate === "survives" ? "is-survives" : undefined}>
                  <b><Tex>{term.tex}</Tex></b>{term.words}
                </li>
              ))}
            </ol>
          </div>
          <p>The same enormous number <Tex>{"h_{\\mathrm{main}}"}</Tex> stands on both sides, and it cancels. What survives is an inequality between small things:</p>
          <Tex display>{afterDisplay}</Tex>
          <p>The paper marks it with a star. Up to here the proof has been building things. From here on it only has to read off what the star says about primes.</p>
        </Plain>
        <Picture><CollisionFigure steps={collisionSteps} /></Picture>
        <PreciseBlock>
          <Precise label="thm:star" open note={<>The five-term comparison is in its proof, on pages {star.page} to {onesided.page} of version {paper.version}.</>} />
          <Precise label="prop:cancel" note={<>Part (b) is the crude bound used for the missing dimensions.</>} />
        </PreciseBlock>
      </Station>

      <Station id="back" pull="The star is a statement about rows. Unpacked, it is a ceiling on a count of primes.">
        <Plain>
          <p>Unpack <Tex>{"\\mathrm{rem}"}</Tex>. An exact identity writes it through the prime count of station {stationNumber("reduction")}, taken at the scale <Tex>{"x"}</Tex> and at the second scale <Tex>{"x_1"}</Tex>. So the star says that a combination of <Tex>{"R_{N_0}(x)"}</Tex> and two terms at <Tex>{"x_1"}</Tex> cannot be large and positive.</p>
          <p>One wrinkle has to be ironed out: the terms at <Tex>{"x_1"}</Tex>. The paper shows that every long enough window contains a choice of <Tex>{"x_1"}</Tex> at which their contribution is at most <Tex>{"x^{-10^{6}}"}</Tex>. Like everything here, that bound is one-sided, and one side is enough. Only <Tex>{"x"}</Tex> is left, and the bound reads</p>
          <Tex display>{"R_{N_0}(x)\\;\\le\\;x^{\\,8\\varepsilon-1/2}"}</Tex>
          <p>for every small <Tex>{"\\varepsilon>0"}</Tex> and all large <Tex>{"x"}</Tex>. This is <Ref label="eq:onesided">display {onesided.text}</Ref> of the paper, and it is the ceiling that station {stationNumber("reduction")} asked for.</p>
          <p><strong>Now run it for every character.</strong> Suppose some <Tex>{"L(s,\\chi)"}</Tex>, with <Tex>{"\\chi"}</Tex> of modulus <Tex>{"q"}</Tex>, had a zero <Tex>{"\\rho"}</Tex> to the right of the line. Take <Tex>{"N_0=18480\\,q"}</Tex> and the primes <Tex>{"d\\equiv N_0/2-1\\pmod{N_0}"}</Tex>. Each of them gives valid parameters, so the ceiling holds for each. The one-sided criterion then says the zero cannot exist. That is the Generalised Riemann Hypothesis for Dirichlet <Tex>{"L"}</Tex>-functions, in half-plane form.</p>
        </Plain>
        <Picture><CeilingFigure /></Picture>
        <PreciseBlock>
          <Precise label="prop:cancel" note={<>Part (c) is the identity that expresses <Tex>{"\\mathrm{rem}"}</Tex> through <Tex>{"R_{N_0}"}</Tex> and <Tex>{"R_1"}</Tex>.</>} />
          <Precise label="prop:window" />
          <p className="rhm-caption" style={{ margin: 0 }}>The assembly is the proof of <Ref label="thm:grh" /> at the end of <Ref label="sub:deduction" />. It uses <Ref label="prop:existdata" /> for the data, <Ref label="prop:polar" /> and <Ref label="prop:window" /> for the second scale, <Ref label="prop:cancel" /> and <Ref label="thm:star" /> for the bound, and <Ref label="thm:onesided" /> for the conclusion.</p>
        </PreciseBlock>
      </Station>

      <Station id="mirror" pull="None to the right. So none to the left.">
        <Plain>
          <p>One step remains. Riemann supplied it for <Tex>{"\\zeta"}</Tex> in 1859, and Hurwitz extended it to every <Tex>{"L(s,\\chi)"}</Tex> in 1882. The functional equation says: if <Tex>{"\\rho"}</Tex> is a zero of <Tex>{"L(s,\\chi)"}</Tex> in the critical strip, then <Tex>{"1-\\rho"}</Tex> is a zero of <Tex>{"L(s,\\overline{\\chi})"}</Tex>. Taking conjugates, the mirror image <Tex>{"1-\\overline{\\rho}"}</Tex> is again a zero of <Tex>{"L(s,\\chi)"}</Tex>.</p>
          <p>A zero to the left of the line would therefore have a twin to the right. There are none to the right. So there are none to the left. That is the critical line for every Dirichlet <Tex>{"L"}</Tex>-function.</p>
          <p>The zeta function is the case of the trivial character. <strong>Every nontrivial zero of <Tex>{"\\zeta"}</Tex> is on the line.</strong> That is the Riemann Hypothesis.</p>
        </Plain>
        <Picture><MirrorFigure /></Picture>
        <PreciseBlock>
          <Precise label="cor:rh" open note={<>The functional equation is library input <Ref label="lib:B1.1" />.</>} />
          <InWords label="cor:rh" />
        </PreciseBlock>
      </Station>

      <section className="rhm-section" id="anchors" aria-labelledby="anchors-title">
        <div className="rhm-wrap">
          <div className="rhm-section-head">
            <p className="rhm-label">Version {paper.version} at a glance</p>
            <h2 id="anchors-title">Seven statements to check first</h2>
            <p>Each number, page and source line below is read from the manuscript when the site is built. Each entry opens the statement with its proof in the reader.</p>
          </div>
          <ul className="rhm-anchor-list">
            {anchors.map((anchor) => {
              const reference = paperRef(anchor.label);
              return (
                <li key={anchor.label}>
                  <Link href={reference.href} prefetch={false}>
                    <b>{reference.text}</b><span>{anchor.role}</span>
                    <small>page {reference.page}{reference.source ? ` · ${paper.sourceFolder}/${reference.source.file}:${reference.source.line}` : ""} · station {stationNumber(anchor.station)}</small>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="rhm-section" id="weight" aria-labelledby="weight-title">
        <div className="rhm-wrap">
          <div className="rhm-section-head">
            <p className="rhm-label">Where the pages go</p>
            <h2 id="weight-title">The collision is short. The pillars are not.</h2>
            <p>The reduction, the collision and the way back occupy a few pages of the paper. About {Math.round(pillarPages / 10) * 10} of its {paper.pages} pages build the three pillars, and the appendices take most of the rest. The bar is drawn to scale from the manuscript&rsquo;s own page numbers.</p>
          </div>
          <div style={{ display: "flex", width: "100%", minHeight: "3.25rem", border: "1px solid hsl(var(--rhm-edge))", borderRadius: "4px", overflow: "hidden" }} role="img" aria-label={parts.map((part) => `${part.id}: ${part.pages} pages`).join(". ")}>
            {parts.map((part, index) => (
              <div key={part.id} style={{ flex: `${part.pages} 0 0`, minWidth: 0, background: `hsl(var(--rhm-${index % 2 ? "granite-3" : "granite-2"}))`, borderRight: "1px solid hsl(var(--rhm-edge))", padding: "0.5rem 0.45rem", overflow: "hidden" }}>
                <span className="rhm-label" style={{ whiteSpace: "nowrap" }}>{part.id.replace("Part ", "").replace("Front matter", "F").replace("Back matter", "N")}</span>
              </div>
            ))}
          </div>
          <div className="rhm-table-scroll">
            <table className="rhm-table" style={{ marginTop: "1rem" }}>
              <thead><tr><th scope="col">Part</th><th scope="col">What it does</th><th scope="col" className="num">Sections</th><th scope="col" className="num">Starts on page</th><th scope="col" className="num">Pages</th></tr></thead>
              <tbody>
                {parts.map((part) => (
                  <tr key={part.id}>
                    <th scope="row" style={{ whiteSpace: "nowrap" }}><Link href={readerChapterUrl(part.first.slug)}>{part.id}</Link></th>
                    <td>{part.title}</td>
                    <td className="num">{part.sections}</td>
                    <td className="num">{part.from}</td>
                    <td className="num">{part.pages}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rhm-entrance-actions">
            <Link className="rhm-btn rhm-btn-primary" href={exhibitUrl("inside-the-pillars")}>Go inside the pillars</Link>
            <Link className="rhm-btn" href={exhibitUrl("proof-map")}>See every dependency on the proof map</Link>
            <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("reader")}>Read the paper from page one</Link>
            <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("axiom-math")}>Where the method goes next: Axiom Math</Link>
          </div>
        </div>
      </section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
