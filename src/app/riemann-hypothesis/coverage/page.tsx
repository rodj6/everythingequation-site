import type { Metadata } from "next";
import Link from "next/link";
import { DoiNote, Honesty, Relief, Section, Wayfinding } from "@/components/rh-museum/frame";
import { axiomGallery } from "@/config/rh-museum-axiom";
import { openAiGallery } from "@/config/rh-museum-openai";
import { rhMuseum } from "@/config/rh-museum";
import coverage from "@/generated/rh-museum/coverage.json";
import { exhibitUrl } from "@/lib/rh-museum/exhibits";
import { readerChapterUrl } from "@/lib/rh-museum/manuscript";

export const dynamic = "force-static";
export const metadata: Metadata = {
  title: "Source-to-museum index",
  description: "Where every part of the written account of the proof of the Riemann Hypothesis, and of Axiom Math's preprint, is carried in the museum: chapter by chapter, with pages, source files, statement and proof counts, and the checks that compare the source with the web edition.",
  alternates: { canonical: "/riemann-hypothesis/coverage" },
};

const roomHref = (slug: string) => (slug ? `${rhMuseum.route}/${slug}` : rhMuseum.route);

export default function Coverage() {
  const paper = rhMuseum.paper;
  const totals = coverage.readerTotals;
  const failed = coverage.checks.filter((item) => !item.ok);
  return (
    <>
      <Wayfinding />
      <header className="rhm-wrap rhm-exhibit-head">
        <Relief name="reader" />
        <p className="rhm-label">Index · Version {paper.version}, the Axiom Math preprint and OpenAI&rsquo;s paper</p>
        <h1>Source-to-museum index</h1>
        <p className="rhm-lede">Nothing of the mathematics is left behind a download. This page lists every chapter of the written account with the reader page that carries it in full, and every section of Axiom Math&rsquo;s preprint with the place in the gallery that presents it. The counts are made from the LaTeX source and from the web edition separately, and compared.</p>
        <div className="rhm-version-band">
          <div><b>{totals.statements}</b>statements in the reader, the same number as in the source</div>
          <div><b>{totals.proofs}</b>proofs written out, the same number as in the source</div>
          <div><b>{totals.displays}</b>displayed formulas, and {totals.references} references</div>
          <div><b>{failed.length === 0 ? "0" : failed.length}</b>{failed.length === 0 ? "differences between source and museum" : "differences to resolve"}</div>
        </div>
        <DoiNote />
      </header>

      <Section id="checks" label="The checks" title="Source against museum" intro={`Each row counts one thing twice: once in the source of version ${paper.version}, once in what the museum serves.`}>
        <div className="rhm-table-scroll">
          <table className="rhm-coverage">
            <thead><tr><th scope="col">Check</th><th scope="col" className="num">Source</th><th scope="col" className="num">Museum</th><th scope="col">Result</th><th scope="col">Note</th></tr></thead>
            <tbody>
              {coverage.checks.map((item) => (
                <tr key={item.name}><th scope="row" style={{ fontWeight: 400 }}>{item.name}</th><td className="num">{item.source}</td><td className="num">{item.museum}</td><td>{item.ok ? <span className="rhm-tick">match</span> : <strong style={{ color: "hsl(var(--rhm-rose))" }}>difference</strong>}</td><td>{item.note}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="rhm-caption">Source fingerprint (SHA-256): <span style={{ fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{coverage.generatedFor.sourceSha256}</span>. PDF fingerprint: <span style={{ fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{coverage.generatedFor.pdfSha256}</span>.</p>
      </Section>

      <Section id="written-account" label={`Written account · version ${paper.version}`} title="Every chapter, and where it is" intro="The reader carries the complete text of each chapter: statements, hypotheses, proofs, intermediate lemmas, tables and literature citations. The last column lists the rooms that quote a statement of the chapter on their walls.">
        <div className="rhm-table-scroll">
          <table className="rhm-coverage">
            <thead><tr><th scope="col">Chapter</th><th scope="col" className="num">Pages</th><th scope="col">Source</th><th scope="col" className="num">Statements</th><th scope="col" className="num">Proofs</th><th scope="col">Quoted in</th></tr></thead>
            <tbody>
              {coverage.parts.map((part) => {
                const inPart = coverage.chapters.filter((chapter) => chapter.part === part.id);
                if (!inPart.length) return null;
                return [
                  <tr key={part.id} className="is-part"><th colSpan={6} scope="colgroup">{part.id} · {part.title}</th></tr>,
                  ...inPart.map((chapter) => (
                    <tr key={chapter.slug}>
                      <th scope="row" style={{ fontWeight: chapter.level === 1 ? 600 : 400, paddingLeft: chapter.level === 1 ? undefined : "1.4rem" }}><Link href={readerChapterUrl(chapter.slug)} prefetch={false}>{chapter.number ? `${chapter.number} ` : ""}{chapter.title}</Link>{chapter.headingOnly ? " (heading only: the text is in its subsections)" : ""}</th>
                      <td className="num">{chapter.page ?? ""}{chapter.pageEnd && chapter.pageEnd !== chapter.page ? `–${chapter.pageEnd}` : ""}</td>
                      <td style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem", whiteSpace: "nowrap" }}>{chapter.sourceFile ? `${chapter.sourceFile}:${chapter.sourceLine}` : ""}</td>
                      <td className="num">{chapter.statements || ""}</td>
                      <td className="num">{chapter.proofs || ""}</td>
                      <td className="rhm-cov-rooms">{chapter.rooms.map((room) => <Link key={room.slug} href={roomHref(room.slug)} prefetch={false}>{room.title}</Link>)}</td>
                    </tr>
                  )),
                ];
              })}
            </tbody>
          </table>
        </div>
        <p className="rhm-caption">Also in the reader: the abstract on the <Link href={exhibitUrl("reader")}>title page</Link>, the <Link href={readerChapterUrl("references")} prefetch={false}>references</Link>, the library inputs register in B.1, the <Link href={readerChapterUrl("master-table-of-parameters-and-scales")} prefetch={false}>master table of parameters</Link>, the <Link href={readerChapterUrl("notation-index")} prefetch={false}>notation index</Link> and the paper&rsquo;s curated proof map (Figure 1) in <Link href={readerChapterUrl("the-proof-in-one-page")} prefetch={false}>The proof in one page</Link>. Every labelled statement is also a mark on the <Link href={exhibitUrl("proof-map")}>proof map</Link>.</p>
        {coverage.source ? (
          <details className="rhm-precise" style={{ marginTop: "1rem" }}>
            <summary><span className="rhm-label rhm-label-cyan">Source files</span><span>{coverage.source.files.length} LaTeX files of {paper.sourceFolder}, counted directly</span></summary>
            <div className="rhm-precise-body">
              <div className="rhm-table-scroll">
                <table className="rhm-coverage">
                  <thead><tr><th scope="col">File</th><th scope="col" className="num">Lines</th><th scope="col" className="num">Statements</th><th scope="col" className="num">Proofs</th><th scope="col" className="num">Displays</th><th scope="col" className="num">Reader chapters</th></tr></thead>
                  <tbody>{coverage.source.files.map((file) => <tr key={file.file}><th scope="row" style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 400 }}>{file.file}</th><td className="num">{file.lines}</td><td className="num">{file.statements || ""}</td><td className="num">{file.proofs || ""}</td><td className="num">{file.displays || ""}</td><td className="num">{file.chapters || ""}</td></tr>)}</tbody>
                </table>
              </div>
            </div>
          </details>
        ) : null}
      </Section>

      <Section id="axiom" label={`Axiom Math · ${axiomGallery.preprint.id}`} title="Every section of the preprint, and where it is presented" intro={coverage.axiom.depth}>
        <div className="rhm-table-scroll">
          <table className="rhm-coverage">
            <thead><tr><th scope="col">Preprint section</th><th scope="col" className="num">Pages</th><th scope="col">Numbered statements</th><th scope="col">Presented at</th></tr></thead>
            <tbody>
              {coverage.axiom.sections.map((section) => (
                <tr key={section.ref}>
                  <th scope="row" style={{ fontWeight: 400 }}>{section.ref}</th>
                  <td className="num">{section.pages}</td>
                  <td>{section.statements.join(", ")}</td>
                  <td className="rhm-cov-rooms">{section.where.map((place) => <Link key={place.href} href={place.href} prefetch={false}>{place.label}</Link>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="rhm-caption">Lean release at commit {axiomGallery.lean.commitShort}: the seven theorems of <code>main.lean</code> and the three axioms of <code>external.lean</code> are listed with file and line on the <Link href={axiomGallery.routeUrl("lean")}>Lean page</Link>.</p>
      </Section>

      <Section id="openai" label={`OpenAI · ${coverage.openai.pages} pages`} title="Every section of OpenAI&rsquo;s paper, and where it is presented" intro={coverage.openai.depth}>
        <div className="rhm-table-scroll">
          <table className="rhm-coverage">
            <thead><tr><th scope="col">Section</th><th scope="col">Part</th><th scope="col" className="num">Page</th><th scope="col">Numbered statements</th><th scope="col">Presented at</th></tr></thead>
            <tbody>
              {coverage.openai.sections.map((section) => (
                <tr key={section.ref}>
                  <th scope="row" style={{ fontWeight: 400 }}>{section.ref}</th>
                  <td>{section.part}</td>
                  <td className="num">{section.page}</td>
                  <td>{section.statements.join(", ")}</td>
                  <td className="rhm-cov-rooms">{section.where.map((place) => <Link key={place.href} href={place.href} prefetch={false}>{place.label}</Link>)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="rhm-caption">{coverage.openai.counts.statements} numbered statements, {coverage.openai.counts.proofs} proofs and {coverage.openai.counts.references} references, read from the source of the paper in {openAiGallery.repository.name} at commit {openAiGallery.repository.commitShort}. The five formal statements and their proofs are listed with file and line on the <Link href={openAiGallery.routeUrl("lean")}>Lean page</Link>.</p>
        <Honesty />
      </Section>
    </>
  );
}
