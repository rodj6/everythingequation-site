import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Wayfinding } from "@/components/rh-museum/frame";
import { ReaderNav } from "@/components/rh-museum/reader-nav";
import { rhMuseum } from "@/config/rh-museum";
import { chapterName, chapterNumberLabel, manuscript, readerChapters, readerChapterUrl, readReaderHtml, renderMath } from "@/lib/rh-museum/manuscript";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { params: Promise<{ chapter: string }> };

export function generateStaticParams() {
  return [...readerChapters.map((chapter) => ({ chapter: chapter.slug })), { chapter: "references" }];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { chapter: slug } = await params;
  const chapter = readerChapters.find((item) => item.slug === slug);
  const title = chapter ? chapterName(chapter) : "References";
  return {
    title: `${title} · ${rhMuseum.paper.title}`,
    description: `${title}. From version ${rhMuseum.paper.version} of ${rhMuseum.paper.author}'s written account of the proof of the Riemann Hypothesis (${rhMuseum.paper.statusLabel.toLowerCase()}).`,
    alternates: { canonical: readerChapterUrl(slug) },
  };
}

export default async function ReaderChapter({ params }: Params) {
  const { chapter: slug } = await params;
  const index = readerChapters.findIndex((item) => item.slug === slug);
  const chapter = readerChapters[index];
  if (!chapter && slug !== "references") notFound();
  const html = await readReaderHtml(slug);
  const previous = chapter ? readerChapters[index - 1] : readerChapters[readerChapters.length - 1];
  const next = chapter ? readerChapters[index + 1] : undefined;
  const subsections = chapter && chapter.level === 1 ? readerChapters.filter((item) => item.parent === chapter.key) : [];
  const paper = rhMuseum.paper;
  const kicker = chapter ? [chapter.part, chapter.number ? `${chapter.appendix && chapter.level === 1 ? "Appendix" : "Section"} ${chapter.number}` : ""].filter(Boolean).join(" · ") : "Back matter";
  const short = (item: (typeof readerChapters)[number]) => chapterNumberLabel(item) || item.part;
  return (
    <>
      <Wayfinding current="reader" />
      <div className="rhm-wrap rhm-reader">
        <ReaderNav current={slug} />
        <article className="rhm-reader-main">
          <header>
            <p className="rhm-label">{kicker}</p>
            {chapter
              ? <h1><span dangerouslySetInnerHTML={{ __html: renderMath(chapter.titleHtml) }} /></h1>
              : <h1>References</h1>}
            <p className="rhm-reader-meta">
              <span>{paper.title}, version {paper.version}</span>
              {chapter?.page ? <span>manuscript page {chapter.page}</span> : null}
              {chapter?.sourceFile ? <span title={`The LaTeX source of this chapter starts at line ${chapter.sourceLine} of ${chapter.sourceFile}`} style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>{paper.sourceFolder}/{chapter.sourceFile}:{chapter.sourceLine}</span> : null}
              <span>{paper.statusLabel}</span>
              <a href="#reader-contents" className="rhm-reader-jump">Contents</a>
              <Link href="/riemann-hypothesis/reader#search-title" prefetch={false}>Search</Link>
              {paper.pdfOffered && chapter?.page ? <a href={`${paper.pdfUrl}#page=${chapter.page}`}>Open the PDF at page {chapter.page}</a> : null}
            </p>
            {chapter && chapter.statements.length > 0 && (
              <ul className="rhm-chapter-statements" aria-label="Statements in this section">
                {chapter.statements.map((statement) => (
                  <li key={statement.label}><a href={`#${statement.label.replace(/[^A-Za-z0-9]+/g, "-")}`} title={statement.title}>{statement.kind} {statement.number}</a></li>
                ))}
              </ul>
            )}
          </header>
          <div className="rhm-reader-body">
            {slug.startsWith("b-6-unitary-weil-") && (
              <aside className="rhm-legacy-target" id="eq-appB-laplace" tabIndex={-1}>
                <strong>Earlier edition.</strong> This link referred to Laplace’s integral in Appendix B.5 of version 3.
                The corresponding section is now B.6. Version {paper.version} has no equation with that label.
              </aside>
            )}
            <div className="rhm-math-text" dangerouslySetInnerHTML={{ __html: html }} />
            {subsections.length > 0 && (
              <nav aria-label={`Subsections of ${chapter!.title}`} style={{ marginTop: "1.5rem" }}>
                <p className="rhm-label">In this section</p>
                <ol className="rhm-toc" style={{ marginTop: "0.5rem" }}>
                  {subsections.map((item) => (
                    <li key={item.slug}><Link className="rhm-toc-section" href={readerChapterUrl(item.slug)} prefetch={false}><span>{item.number}</span><span>{item.title}</span><span>{item.page ? `p. ${item.page}` : ""}</span></Link></li>
                  ))}
                </ol>
              </nav>
            )}
          </div>
          <nav className="rhm-pager" aria-label="Neighbouring sections" style={{ marginTop: "2.5rem" }}>
            {previous ? <Link rel="prev" href={readerChapterUrl(previous.slug)} prefetch={false}><small>Previous · {short(previous)}</small>{previous.title}</Link> : <Link href="/riemann-hypothesis/reader"><small>Back to</small>Title page and contents</Link>}
            {next ? <Link rel="next" href={readerChapterUrl(next.slug)} prefetch={false}><small>Next · {short(next)}</small>{next.title}</Link> : chapter ? <Link href={readerChapterUrl("references")} prefetch={false}><small>Next</small>References</Link> : <Link href="/riemann-hypothesis/reader"><small>Back to</small>Title page and contents</Link>}
          </nav>
          <p className="rhm-honesty">
            <strong>{paper.statusLabel}.</strong> {paper.statusSentence} {manuscript.pages} pages{paper.version ? `, version ${paper.version}` : ""}{paper.dateLabel ? `, ${paper.dateLabel}` : ""}{paper.doi ? <>, DOI <a href={paper.doiUrl} rel="noopener noreferrer">{paper.doi}</a></> : null}. The theorem was proved by {rhMuseum.credits.proof}, whose Lean proof of the Riemann Hypothesis was certified on {rhMuseum.formal.certifiedLabel}. This account follows the shorter Lean proof, which has been machine-checked but is not the object named in that certificate.
          </p>
        </article>
      </div>
    </>
  );
}
