import type { Metadata } from "next";
import Link from "next/link";
import ProofMap from "@/components/rh-museum/proof-map";
import { OaRef, OpenAiCredit, OpenAiProvenance, OpenAiStatusRow, OpenAiSubnav, PaperPage } from "@/components/rh-museum/openai-frame";
import TourStrip from "@/components/rh-museum/tour-strip";
import { Relief, Section, Wayfinding } from "@/components/rh-museum/frame";
import { openAiGallery, openAiName, openAiSection, openAiStatement } from "@/config/rh-museum-openai";
import { exhibitUrl } from "@/lib/rh-museum/exhibits";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "The OpenAI proof route",
  description: "OpenAI's proof of the extended Riemann hypothesis, section by section: what each of its six parts does, every numbered statement with its page, what each section draws on, and a map of the paper drawn from its own cross-references.",
  alternates: { canonical: openAiGallery.routeUrl("proof-route") },
};

const sectionName = (number: string) => (/^\d+$/.test(number) ? `§${number}` : `Appendix ${number}`);
const anchor = (number: string) => `s-${number.replace(/\./g, "-")}`;

export default function OpenAiProofRoute() {
  const g = openAiGallery, counts = g.check.counts;
  const stages = g.route_;
  const outlineEdges = g.edges.filter((edge) => edge.kind === "outline");
  const proofEdges = g.edges.filter((edge) => edge.kind === "proof").length;
  return (
    <div className="rhm-axiom rhm-openai">
      <Wayfinding current="openai-erh" />
      <header className="rhm-exhibit-head">
        <div className="rhm-wrap">
          <Relief name="openai-erh" long />
          <p className="rhm-label">Gallery 13 · The proof route</p>
          <h1>From a zero off the line to a contradiction, in six parts</h1>
          <div style={{ marginTop: "1.4rem" }}><OpenAiStatusRow /></div>
          <p className="rhm-lede">
            This page follows {g.credit}&rsquo;s paper in its own order: {counts.sections - 1} sections and an appendix, in {counts.parts} parts. For each section it says what is done there, names every numbered statement with its page, and lists what the section draws on. Proofs are left to the paper. Numbers, names and pages are read from the paper&rsquo;s source by script.
          </p>
          <OpenAiCredit />
          <OpenAiSubnav current="proof-route" />
        </div>
      </header>

      <TourStrip stations={stages.map((stage) => ({ id: stage.id, title: stage.part === "Opening" ? "Opening" : stage.part }))} label="Parts of the proof route" />

      <Section id="spine" label="The spine" title="Five statements carry the whole proof" intro={<>The main theorem is proved in half a page from five statements (<PaperPage page={36} />, repeated at the very end on <PaperPage page={141} />). Everything else in the paper is there to prove two of them.</>}>
        <ol className="rhm-chain">
          <li><span aria-hidden="true">1</span><div><h3><OaRef of="a:target" name /></h3><p>If the hypothesis fails, there is a surplus of primes in one Frobenius class, at every large scale, across a whole band of dilations. Proved in Section 3 with the explicit formula. <PaperPage page={openAiStatement("a:target").page!} /></p></div></li>
          <li><span aria-hidden="true">2</span><div><h3><OaRef of="r:input" name /> and <OaRef of="r:residue" name /></h3><p>They fix the two rulers: a functional <em>H</em> in characteristic zero, with a product formula over all primes, and a functional <em>J</em> over the residue field that never exceeds it. <PaperPage page={openAiStatement("r:input").page!} /></p></div></li>
          <li><span aria-hidden="true">3</span><div><h3><OaRef of="r:bound" name /></h3><p>Given the surplus of primes, the excess per output of every admissible family is at most a quantity tending to zero. This is the upper bound. Part III proves it. <PaperPage page={openAiStatement("r:bound").page!} /></p></div></li>
          <li><span aria-hidden="true">4</span><div><h3><OaRef of="r:construction" name /></h3><p>With no count of primes, one admissible family has excess per output at least a fixed positive multiple of <em>A</em>, the number of extra digits. This is the lower bound. Parts IV to VI prove it. <PaperPage page={openAiStatement("r:construction").page!} /></p></div></li>
          <li><span aria-hidden="true">5</span><div><h3><OaRef of="r:main" name /></h3><p>Apply the upper bound to the family of the lower bound. <em>A</em> grows without bound, so there is no zero off the line. <OaRef of="r:divisors" /> follows by class field theory and Brauer induction. <PaperPage page={141} /></p></div></li>
        </ol>
      </Section>

      {stages.map((stage) => {
        const part = g.parts.find((item) => item.id === stage.part);
        return (
          <Section key={stage.id} id={stage.id} label={stage.part === "Opening" ? "Sections 1 and 2" : stage.part === "Appendix" ? "Appendix" : `${stage.part} of the paper${part?.title ? ` · ${part.title}` : ""}`} title={stage.title} intro={stage.summary}>
            <ol className="rhm-chain">
              {stage.steps.map((step) => {
                const section = openAiSection(step.section);
                const own = g.statements.filter((node) => node.section === step.section);
                const drawsOn = section.refersTo.map((label) => openAiStatement(label)).sort((a, b) => a.number.localeCompare(b.number, undefined, { numeric: true }));
                const cites = section.cites.map((key) => g.references.find((reference) => reference.key === key)).filter((reference): reference is NonNullable<typeof reference> => Boolean(reference));
                return (
                  <li key={step.section} id={`sec-${step.section}`} className="rhm-station">
                    <span aria-hidden="true">{step.section}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p style={{ color: "hsl(var(--rhm-paper))" }}>{step.does}</p>
                      {step.key.length ? <p><strong style={{ color: "hsl(var(--rhm-amber-pale))", fontWeight: 500 }}>The statements that matter most:</strong> {step.key.map((label, index) => <span key={label}>{index ? "; " : ""}<OaRef of={label} name /></span>)}.</p> : null}
                      {own.length ? (
                        <details className="rhm-precise" open style={{ margin: "0.4rem 0 0.6rem" }}>
                          <summary><span>All {own.length} numbered {own.length === 1 ? "statement" : "statements"} of {sectionName(step.section)}</span><small>with pages</small></summary>
                          <ul className="rhm-oa-statements">
                            {own.map((node) => (
                              <li key={node.id} id={anchor(node.number)}>
                                <b>{openAiName(node)}</b>{node.title ? <span> {node.title}</span> : null}
                                <small>{node.pageApprox ? "about " : ""}<PaperPage page={node.page!} />{node.depth !== null ? " · on the route to the main theorem" : ""}</small>
                              </li>
                            ))}
                          </ul>
                        </details>
                      ) : null}
                      {drawsOn.length ? <p style={{ fontSize: "0.86rem" }}><strong style={{ fontWeight: 500 }}>Refers to, from other sections:</strong> {drawsOn.map((node, index) => <span key={node.id}>{index ? ", " : ""}<Link href={`#${anchor(node.number)}`} title={node.title || undefined}>{openAiName(node)}</Link></span>)}.</p> : null}
                      <ul className="rhm-step-src">
                        <li>Paper {sectionName(step.section)}, <PaperPage page={step.page} /></li>
                        {cites.length ? <li>Cites: {cites.map((reference) => `[${reference.tag.replace(/\\"u/, "ü")}]`).join(" ")}</li> : null}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </Section>
        );
      })}

      <Section id="map" label="The map" title="The paper, drawn from its own cross-references" intro={<>Each mark is one numbered statement of {g.credit}&rsquo;s paper. Select one to see what its proof cites, in cyan, and what cites it, in amber. The bottom band holds the references that proofs and statements cite from outside the paper.</>}>
        <ProofMap source="openai" />
        <p className="rhm-caption">
          {counts.statements} statements and {counts.referencesCited} references, joined by {counts.edges} dependencies. {proofEdges} of them were read by script wherever a proof environment cites another statement or a reference by its label. This paper proves several of its main theorems across whole sections of running text, where no single proof environment says what is used. For those, {outlineEdges.length} further lines were added by hand from the paper&rsquo;s own outline, each listed below with the page that says so. The map is therefore a floor, not a ceiling: a result used without a labelled citation does not appear as a line.
        </p>
        <div style={{ overflowX: "auto", marginTop: "1rem" }}>
          <table className="rhm-ledger">
            <thead><tr><th scope="col">Line added from the outline</th><th scope="col">Where the paper says it</th></tr></thead>
            <tbody>
              {outlineEdges.map((edge) => (
                <tr key={`${edge.from}>${edge.to}`}>
                  <td><OaRef of={edge.from} name /> rests on <OaRef of={edge.to} name /></td>
                  <td>{edge.where}, <PaperPage page={edge.page!} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section label="Read on" title="The sources">
        <div className="rhm-entrance-actions">
          <a className="rhm-btn rhm-btn-primary" href={g.paper.url} rel="noopener noreferrer">The paper in OpenAI&rsquo;s repository</a>
          <Link className="rhm-btn" href={g.routeUrl("lean")}>The Lean library and what it states</Link>
          <Link className="rhm-btn rhm-btn-ghost" href={`${exhibitUrl("proof-map")}`}>Room 9: the map of the written account</Link>
          <Link className="rhm-btn rhm-btn-ghost" href={g.routeUrl()}>Back to the tour</Link>
        </div>
        <p className="rhm-caption">Parts II to VI are long and technical. The steps above say what each section proves and where, and leave the proofs to the paper (<PaperPage page={37}>pages 37 to 141</PaperPage>).</p>
        <OpenAiProvenance />
      </Section>
    </div>
  );
}
