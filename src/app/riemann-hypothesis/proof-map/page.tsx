import type { Metadata } from "next";
import Link from "next/link";
import ProofMap from "@/components/rh-museum/proof-map";
import { ResultsMap } from "@/components/rh-museum/openai-frame";
import { ExhibitFooter, ExhibitHeader, Section, Wayfinding } from "@/components/rh-museum/frame";
import graph from "@/generated/rh-museum/proof-graph.json";
import { rhMuseum } from "@/config/rh-museum";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";
import { manuscript, readerChapters, readerChapterUrl } from "@/lib/rh-museum/manuscript";

const slug = "proof-map";
const exhibit = exhibitBySlug(slug);
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: exhibit.title,
  description: "An interactive map of the whole proof of the Riemann Hypothesis: every theorem, proposition, lemma and library input of the written account, with the dependencies read from the paper's own cross-references.",
  alternates: { canonical: exhibitUrl(slug) },
};

export default function ProofMapPage() {
  const counts = manuscript.counts;
  const proofEdges = graph.edges.filter((edge) => edge.kind !== "statement").length;
  const onRoute = graph.nodes.filter((node) => node.depth !== null).length;
  const sections = readerChapters.filter((chapter) => chapter.level === 1);
  return (
    <>
      <Wayfinding current={slug} />
      <ExhibitHeader slug={slug}>
        <p className="rhm-lede">
          Here is the whole written account at once. Each mark is one numbered statement in {rhMuseum.paper.author}&rsquo;s paper, which is {rhMuseum.paper.statusLabel.toLowerCase()}. Select one and the map shows what its proof uses, in cyan, and what uses it, in amber. Start at the top with the theorem and follow the lines down until you reach results from the literature.
        </p>
      </ExhibitHeader>

      <div className="rhm-wrap" style={{ paddingBottom: "1rem" }}>
        <ProofMap />
        <p className="rhm-caption">
          {counts.statements} statements and {counts.libraryInputs} library inputs, joined by {proofEdges.toLocaleString("en-GB")} dependencies. {onRoute} of the {graph.nodes.length} marks lie on a route to the final corollary. Squares are theorems, discs are propositions and lemmas, rings are definitions, and the small cyan discs in the last band are the library inputs. Select a mark to read the paper&rsquo;s own one-sentence account of it, where it gives one.
        </p>
      </div>

      <Section label="How the map is made" title="Drawn from the paper, not by hand">
        <div className="rhm-prose">
          <p>Nothing on the map was placed by a person. A script reads the paper and draws a line wherever one proof cites another statement. In detail: it reads the manuscript&rsquo;s LaTeX source. Every theorem, proposition, lemma, definition and corollary that carries a <code>\label</code> becomes a mark. Every <code>\ref</code> inside a proof becomes a line from the statement being proved to the statement being used. The numbers come from the manuscript&rsquo;s auxiliary file.</p>
          <p>So the map is exactly as complete as the paper&rsquo;s own cross-references, and it changes when the paper changes. If a proof uses a result without citing it by label, the map will not show that line. A reader who finds such a gap has found something worth reporting.</p>
          <p>The bottom band is the paper&rsquo;s register of library inputs, (B1.1) to (B46.6). There are {counts.libraryInputs}. The register marks {counts.libraryStatus.Classical} of them Classical, meaning a standard result, and {counts.libraryStatus.New} of them New, meaning an explicit-constant or custom input proved in the paper. For each it says where it is used and how it is discharged. The written account is {rhMuseum.paper.statusLabel.toLowerCase()}, and this register is where a referee would begin.</p>
        </div>
      </Section>

      <Section id="other-maps" label="Other maps" title="Where this map stops, and the maps beyond it" intro="The map above is the written account of the proof over the rational numbers. Two galleries show work that goes further, and each has its own route.">
        <div className="rhm-two-col" style={{ alignItems: "center" }}>
          <ResultsMap />
          <div style={{ display: "grid", gap: "0.8rem" }}>
            <Link className="rhm-plaque" href={`${exhibitUrl("openai-erh")}/proof-route#map`} style={{ textDecoration: "none" }}>
              <p className="rhm-label rhm-label-iris">Gallery 13 · OpenAI</p>
              <h3>The map of OpenAI&rsquo;s proof</h3>
              <p>The same kind of map, drawn from the cross-references of OpenAI&rsquo;s paper on every number field: its numbered statements, what each proof cites, and the references it takes from outside.</p>
            </Link>
            <Link className="rhm-plaque" href={`${exhibitUrl("axiom-math")}/proof-route`} style={{ textDecoration: "none" }}>
              <p className="rhm-label rhm-label-moss">Gallery 12 · Axiom Math</p>
              <h3>The route of the extension</h3>
              <p>Step by step from three published theorems to totally real and CM fields, each step tied to a page of the preprint, a Lean declaration, and the step of this map it extends.</p>
            </Link>
          </div>
        </div>
      </Section>

      <Section id="index" label="The same map as a list" title="Every statement, in order" intro="For reading without the picture, with a screen reader, or on paper. Each entry opens the statement in the reader.">
        {manuscript.parts.map((part) => {
          const inPart = sections.filter((chapter) => chapter.part === part.id);
          if (!inPart.length) return null;
          return (
            <div key={part.id} style={{ marginBottom: "1.75rem" }}>
              <p className="rhm-label">{part.id} · {part.title}</p>
              {inPart.map((section) => {
                const nodes = graph.nodes.filter((node) => node.section === section.key);
                if (!nodes.length) return null;
                return (
                  <details key={section.slug} className="rhm-precise" style={{ marginTop: "0.5rem" }}>
                    <summary><span>{section.appendix ? `Appendix ${section.number}` : `§${section.number}`}. {section.title}</span><small>{nodes.length} {nodes.length === 1 ? "entry" : "entries"}</small></summary>
                    <div className="rhm-precise-body">
                      <ul className="rhm-sources">
                        {nodes.map((node) => (
                          <li key={node.id}>
                            <Link href={`${readerChapterUrl(node.chapter)}#${node.anchor}`} prefetch={false}>{node.kind === "Library input" ? `Library input (${node.number})` : `${node.kind} ${node.number}`}</Link>
                            {node.title ? `. ${node.title}` : ""}
                            <span style={{ color: "hsl(var(--rhm-stone-dim))" }}> · uses {node.uses}, used by {node.usedBy}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </details>
                );
              })}
            </div>
          );
        })}
      </Section>

      <ExhibitFooter slug={slug} />
    </>
  );
}
