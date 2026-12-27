import type { Metadata } from "next";
import Link from "next/link";
import { DoiNote, ExhibitFooter, Relief, StatusRow, Wayfinding } from "@/components/rh-museum/frame";
import ReaderSearch from "@/components/rh-museum/reader-search";
import { paperIdentityLine, rhMuseum } from "@/config/rh-museum";
import { exhibitBySlug, exhibitUrl } from "@/lib/rh-museum/exhibits";
import { chapterNumberLabel, manuscript, readerChapters, readerChapterUrl, readReaderHtml, renderMath } from "@/lib/rh-museum/manuscript";

const slug = "reader";
const exhibit = exhibitBySlug(slug);
const paper = rhMuseum.paper;
export const dynamic = "force-static";
export const metadata: Metadata = {
  title: `${paper.title}: the reader`,
  description: `${paper.description} A chaptered web edition of version ${paper.version} by ${paper.author}, ${paper.pages} pages, ${paper.statusLabel.toLowerCase()}.`,
  alternates: { canonical: exhibitUrl(slug) },
  other: {
    citation_title: paper.title,
    citation_author: paper.author,
    citation_publication_date: paper.date.replace(/-/g, "/"),
    ...(paper.doi ? { citation_doi: paper.doi } : {}),
    ...(paper.pdfOffered ? { citation_pdf_url: `${paper.companionUrl.replace(/\/riemann-hypothesis$/, "")}${paper.pdfUrl}` } : {}),
  },
};

export default async function ReaderIndex() {
  const abstract = await readReaderHtml("abstract");
  const sections = readerChapters.filter((chapter) => chapter.level === 1);
  const firstNumbered = sections.find((chapter) => chapter.number === "1") ?? sections[0];
  const glance = readerChapters.find((chapter) => chapter.slug === "the-proof-in-one-page");
  const fivePages = readerChapters.find((chapter) => chapter.slug === "the-proof-in-five-pages");
  const register = readerChapters.find((chapter) => chapter.labels.includes("appB:lookup"));
  const counts = manuscript.counts;
  return (
    <>
      <Wayfinding current={slug} />
      <div className="rhm-wrap rhm-reader-hall" style={{ paddingBlock: "clamp(2rem, 1.4rem + 3vw, 3.75rem) 1rem" }}>
        <Relief name={slug} />
        <p className="rhm-label">Room {exhibit.room} · The reader · Version {paper.version}</p>
        <h1 style={{ fontSize: "clamp(1.9rem, 1.3rem + 2.6vw, 3.1rem)", lineHeight: 1.08, margin: "0.6rem 0 0", maxWidth: "24ch" }}>{paper.title}</h1>
        <p className="rhm-lede" style={{ fontSize: "1.1rem", marginTop: "0.9rem" }}>A written account by {paper.author} of the proof found by {rhMuseum.credits.proof}. It follows the route of the shorter formal proof of {rhMuseum.credits.shorterProof}.</p>
        <p className="rhm-reader-meta" style={{ marginTop: "0.8rem" }}>{paperIdentityLine()}</p>
        <div style={{ marginTop: "1.2rem" }}><StatusRow /></div>
        <p className="rhm-reader-notice" style={{ maxWidth: "48rem" }}>
          <strong style={{ color: "hsl(var(--rhm-amber-pale))" }}>{paper.statusLabel}.</strong> {paper.statusSentence} The theorem itself does not rest on this text: {rhMuseum.formal.statusSentence.charAt(0).toLowerCase() + rhMuseum.formal.statusSentence.slice(1)} The proof is due to {rhMuseum.credits.proof}.
        </p>
        <div className="rhm-entrance-actions">
          {glance ? <Link className="rhm-btn rhm-btn-primary" href={readerChapterUrl(glance.slug)}>Start with the proof in one page</Link> : null}
          <Link className="rhm-btn" href={readerChapterUrl(firstNumbered.slug)}>Start at §{firstNumbered.number}</Link>
          <Link className="rhm-btn rhm-btn-ghost" href={exhibitUrl("why-it-is-true")}>The guided tour first</Link>
          {paper.pdfOffered ? <a className="rhm-btn rhm-btn-ghost" href={paper.pdfUrl} download>Download the PDF ({paper.pages} pages)</a> : null}
        </div>
        <DoiNote />
        <div className="rhm-version-band" aria-label="This edition in numbers">
          <div><b>{counts.statements}</b>numbered statements, {counts.proofs} of them with a proof written out in the text</div>
          <div><b>{counts.libraryInputs}</b>library inputs in the register: {counts.libraryStatus.Classical} classical, {counts.libraryStatus.New} proved here with explicit constants</div>
          <div><b>{counts.bibliography}</b>references, and a notation index of {counts.notation} symbols</div>
          <div><b>{counts.edges.toLocaleString("en-GB")}</b>cross-references between statements, drawn on the <Link href={exhibitUrl("proof-map")}>proof map</Link></div>
        </div>
      </div>

      <section className="rhm-section" aria-labelledby="search-title">
        <div className="rhm-wrap">
          <div className="rhm-section-head">
            <p className="rhm-label">Find anything</p>
            <h2 id="search-title">Search the whole paper</h2>
          </div>
          <ReaderSearch counts={{ statements: counts.statements, libraryInputs: counts.libraryInputs, notation: counts.notation, bibliography: counts.bibliography, chapters: counts.chapters }} />
          <div className="rhm-reader-tools">
            {fivePages ? <Link className="rhm-btn rhm-btn-small" href={readerChapterUrl(fivePages.slug)} prefetch={false}>The proof in five pages</Link> : null}
            {register ? <Link className="rhm-btn rhm-btn-small" href={readerChapterUrl(register.slug)} prefetch={false}>Library inputs register</Link> : null}
            <Link className="rhm-btn rhm-btn-small" href={readerChapterUrl("master-table-of-parameters-and-scales")} prefetch={false}>Master table of parameters</Link>
            <Link className="rhm-btn rhm-btn-small" href={readerChapterUrl("notation-index")} prefetch={false}>Notation index</Link>
            <Link className="rhm-btn rhm-btn-small" href={readerChapterUrl("references")} prefetch={false}>References</Link>
            <Link className="rhm-btn rhm-btn-small" href="/riemann-hypothesis/coverage" prefetch={false}>Source-to-museum index</Link>
          </div>
        </div>
      </section>

      <section className="rhm-section" aria-labelledby="abstract-title">
        <div className="rhm-wrap">
          <p className="rhm-label">Abstract</p>
          <h2 id="abstract-title" className="rhm-visually-hidden">Abstract</h2>
          <p className="rhm-caption" style={{ marginTop: "0.5rem" }}>The abstract below is the manuscript&rsquo;s own. The proof it describes is due to {rhMuseum.credits.proof}.</p>
          <div className="rhm-math-text" style={{ maxWidth: "48rem", marginTop: "0.8rem", fontSize: "var(--reading-size)" }} dangerouslySetInnerHTML={{ __html: abstract }} />
        </div>
      </section>

      <section className="rhm-section" aria-labelledby="contents-title">
        <div className="rhm-wrap">
          <div className="rhm-section-head">
            <p className="rhm-label">Contents</p>
            <h2 id="contents-title">{counts.sections} sections, {counts.appendices} appendices, front and back matter</h2>
            <p>Every part of the manuscript is here: the overview pages, all four parts, both appendices with every auxiliary proof, the notation index and the references. Every cross-reference in the text is a link, and every chapter names its place in the source and in the PDF.</p>
          </div>
          {manuscript.parts.map((part) => {
            const inPart = sections.filter((chapter) => chapter.part === part.id);
            if (!inPart.length) return null;
            return (
              <div key={part.id} style={{ marginBottom: "1.75rem" }}>
                <p className="rhm-label" style={{ marginBottom: "0.4rem" }}>{part.id} · {part.title}</p>
                {part.opener ? (
                  <details className="rhm-precise" style={{ marginBottom: "0.6rem" }}>
                    <summary><span className="rhm-label rhm-label-cyan">What this part does</span><span>In the paper&rsquo;s own summary</span></summary>
                    <div className="rhm-precise-body"><div className="rhm-math-text" dangerouslySetInnerHTML={{ __html: `<p>${renderMath(part.opener)}</p>${part.closer ? `<p><em>At its end.</em> ${renderMath(part.closer)}</p>` : ""}` }} /></div>
                  </details>
                ) : null}
                <ol className="rhm-toc">
                  {inPart.map((section) => (
                    <li key={section.slug}>
                      <Link className="rhm-toc-section" href={readerChapterUrl(section.slug)} prefetch={false}>
                        <span>{section.number ? (section.appendix ? section.number : `§${section.number}`) : ""}</span>
                        <span>{section.title}</span>
                        <span>{section.page ? `p. ${section.page}` : ""}</span>
                      </Link>
                      <ol>
                        {readerChapters.filter((chapter) => chapter.parent === section.key).map((chapter) => (
                          <li key={chapter.slug}><Link href={readerChapterUrl(chapter.slug)} prefetch={false}>{chapter.number ? `${chapterNumberLabel(chapter).replace("§", "")} ` : ""}{chapter.title}</Link></li>
                        ))}
                      </ol>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
          <p><Link href={readerChapterUrl("references")} prefetch={false}>References ({counts.bibliography})</Link></p>
          <p className="rhm-honesty">
            <strong>About this edition.</strong> The text is converted from the LaTeX source of version {paper.version} ({paper.sourceFolder}), and every theorem, equation and page number is read from the manuscript&rsquo;s own auxiliary file, so the web edition and the manuscript cannot drift apart. Source fingerprint (SHA-256 of {manuscript.sourceFiles.length} source files): <span style={{ fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{paper.sourceSha256}</span>. PDF fingerprint (SHA-256): <span style={{ fontFamily: "var(--font-mono)", wordBreak: "break-all" }}>{paper.pdfSha256}</span>. Earlier drafts of the written account are superseded by version {paper.version} and are not offered here. The separate reconstruction of the original Lean is kept as <Link href={rhMuseum.archive.route}>the long-form archive</Link>.
          </p>
        </div>
      </section>
      <ExhibitFooter slug={slug} />
    </>
  );
}
