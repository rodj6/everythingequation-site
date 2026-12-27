import { instrumentsForPaper } from "@/lib/observatory";
import { shtukaPath, works as shtukaWorks } from "@/lib/absolute-shtuka";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadPapers, loadProblems, getPaper } from "@/lib/registry";
import { site } from "@/config/site";
import { arithmeticPublication, isReflective, paperVArchiveBanner, paperVCoverage, paperVIReviewHighlights, publicationProgramme } from "@/lib/arithmetic-publications";
import {liftEditions} from "@/lib/source-lift";
import { gravityEditions } from "@/config/paper-integrations";
import { Badge } from "@/components/cards";
import MdxContent from "@/components/mdx-content";
import { manualPapers } from "@/generated/manualPapers";
import { consciousnessPublication } from "@/config/consciousness";
import { externalDescriptionText } from "@/lib/external-metadata";
import { jsonLdText } from "@/lib/json-ld";
import { rhFinalAssemblyUrl, rhLiteratureAuditUrl, rhPublication } from "@/lib/riemann-hypothesis";
import { newReadingEditions } from "@/config/new-reading-editions";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const papers = await loadPapers();
  return papers.filter((p) => p.status === "public").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const paper = await getPaper(slug);
  if (!paper) return {};
  const arithmetic = arithmeticPublication(slug);
  const { preview } = publicationProgramme(slug);
  const description =
    paper.summary?.trim() || paper.role || site.description;
  return {
    title: paper.displayTitle,
    description,
    alternates: { canonical: `/papers/${paper.slug}` },
    ...(arithmetic ? {
      keywords: arithmetic.keywords,
      authors: [{ name: arithmetic.author.name }],
      twitter: { card: "summary_large_image", title: paper.displayTitle, description, images: [preview] },
    } : {}),
    openGraph: {
      type: "article",
      ...(arithmetic ? { images: [preview], publishedTime: arithmetic.datePublished, authors: [arithmetic.author.name] } : {}),
      title: paper.displayTitle,
      description,
      url: `${site.url}/papers/${paper.slug}`,
      ...(paper.researchProgramme === "consciousness" ? { images: [{ url: consciousnessPublication.socialImage, width: 1200, height: 630, alt: "Different vessels. What makes a perspective?" }] } : {}),
    },
    other: {
      citation_title: paper.displayTitle,
      citation_author: site.author.name,
      ...(paper.date && !paper.dateKind ? { citation_publication_date: paper.date } : {}),
      ...(paper.doi ? { citation_doi: paper.doi } : {}),
      ...(paper.pdfUrl && paper.slug !== "yang-mills" ? { citation_pdf_url: `${site.url}${paper.pdfUrl}` } : {}),
    },
  };
}

export default async function PaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paper = await getPaper(slug);
  if (!paper || paper.status !== "public") notFound();
  const isRiemannHypothesis = paper.slug === "riemann-hypothesis";
  const readingEdition = newReadingEditions.find(edition => edition.id === paper.slug);
  const correctedEdition = gravityEditions.find(edition => edition.paperSlug === slug && edition.previousDoi);

  const problems = await loadProblems();
  const supported = problems.filter((p) => paper.supports.includes(p.slug));
  const loader = (manualPapers as Record<string, (() => Promise<any>) | undefined>)[paper.slug];

  const arithmetic = arithmeticPublication(slug);
  const programme = publicationProgramme(slug);
  const isPaperVArchive = paper.slug === "common-arithmetic-integers";
  const isPaperVI = paper.slug === "common-integral-images";
  const publisherName = arithmetic?.publisher?.name ?? paper.publisher?.name ?? paper.recordLabel ?? "Zenodo";
  const recordUrl = paper.zenodoUrl ?? paper.metadata?.url ?? null;
  const jsonLd = arithmetic ? { "@context": "https://schema.org", ...arithmetic } : {
    "@context": "https://schema.org",
    "@type": paper.slug === "yang-mills" ? "Collection" : paper.slug === "quantum-measurement-monograph" || paper.slug === consciousnessPublication.paperSlug ? "Book" : "ScholarlyArticle",
    ...(paper.slug === "yang-mills" ? {"@id":site.url+"/papers/yang-mills#publication",hasPart:liftEditions.map(p=>({"@type":"Book","@id":site.url+p.url,name:p.title,url:site.url+p.url,encoding:{"@type":"MediaObject",encodingFormat:"application/pdf",contentUrl:site.url+p.pdfUrl}}))} : {}),
    headline: paper.displayTitle,
    name: paper.displayTitle,
    author: {
      "@type": "Person",
      name: paper.metadata?.creators?.[0] ?? site.author.name,
      ...(paper.researchProgramme === "consciousness"
        ? { jobTitle: consciousnessPublication.authorRole }
        : { affiliation: { "@type": "Organization", name: site.author.affiliation } }),
    },
    datePublished: paper.dateKind ? undefined : paper.date,
    ...(isRiemannHypothesis ? {
      "@id": site.url + rhPublication.citationRoute + "#publication",
      alternateName: `${rhPublication.title}: ${rhPublication.subtitle}`,
      creditText: "Human-readable reconstruction by Jeremy Rodgers. Underlying mathematical argument credited to Levent Alpöge and Claude.",
    } : {}),
    ...(readingEdition ? {
      "@id": site.url + readingEdition.citationRoute + "#publication",
      alternateName: readingEdition.zenodoTitle ?? readingEdition.title,
      isAccessibleForFree: true,
    } : {}),
    version: paper.version ?? undefined,
    ...(paper.slug === consciousnessPublication.paperSlug ? { bookEdition: "Revised edition, 28 October 2026" } : {}),
    ...(paper.researchProgramme === "consciousness" ? { inLanguage: "en" } : {}),
    sameAs: [paper.doiUrl, recordUrl].filter(Boolean),
    identifier: paper.identifier ?? paper.doi ?? undefined,
    url: `${site.url}/papers/${paper.slug}`,
    encoding: paper.pdfUrl ? [
      { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: `${site.url}${paper.pdfUrl}` },
      ...(paper.supplementPdfUrl ? [{"@type":"MediaObject",encodingFormat:"application/pdf",contentUrl:`${site.url}${paper.supplementPdfUrl}`,name:"Technical supplement"}] : []),
      ...(paper.webUrl ? [{ "@type": "MediaObject", encodingFormat: "text/html", contentUrl: site.url + paper.webUrl }] : []),
      ...(paper.markdownUrl ? [{ "@type": "MediaObject", encodingFormat: "text/markdown", contentUrl: site.url + paper.markdownUrl }] : []),
      ...(paper.texUrl ? [{ "@type": "MediaObject", encodingFormat: paper.texUrl.endsWith(".zip") ? "application/zip" : "application/x-tex", contentUrl: site.url + paper.texUrl }] : []),
      ...(paper.reproducibilityZipUrl ? [{ "@type": "MediaObject", encodingFormat: "application/zip", name: "Reproducibility archive", contentUrl: site.url + paper.reproducibilityZipUrl }] : []),
    ] : undefined,
    isPartOf:
      paper.category === "canonical"
        ? { "@type": "CreativeWorkSeries", name: `${site.name} canonical stack` }
        : paper.researchProgramme === "quantum-measurement"
          ? { "@type": "CreativeWorkSeries", name: "Shadow Theory Quantum Measurement programme", url: `${site.url}/quantum-measurement` }
          : paper.researchProgramme === "consciousness"
            ? { "@type": "CreativeWorkSeries", name: "Shadow Theory and Consciousness", url: `${site.url}/consciousness` }
          : undefined,
    description: paper.summary?.trim() || paper.role || undefined,
  };

  const citationUrl = paper.doi ? `https://doi.org/${paper.doi}` : (recordUrl ?? "");
  const citation = `${paper.metadata?.creators?.join(", ") || site.author.name}. ${
    paper.date && !paper.dateKind ? `(${paper.date.slice(0, 4)}). ` : ""
  }${paper.displayTitle}${paper.version ? ` (${paper.version})` : ""}.${
    citationUrl ? ` ${citationUrl}` : ""
  }`;

  return (
    <article className="mx-auto max-w-[43rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdText(jsonLd) }}
      />

      <header>
        <div className="flex flex-wrap items-center gap-2">
          {paper.number ? (
            <span className="font-mono text-sm font-bold text-glow">
              Paper {String(paper.number).padStart(2, "0")}
            </span>
          ) : null}
          <Badge kind={paper.category} />
          {paper.version ? (
            <span className="font-mono text-xs text-faint">{paper.version}</span>
          ) : null}
          {paper.date ? (
            <time dateTime={paper.date} className="font-mono text-xs text-faint">
              {paper.dateKind ? "Web edition · " : ""}{paper.date}
            </time>
          ) : null}
        </div>

        <h1 className="mt-4 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
          {paper.displayTitle}
        </h1>
        {paper.subtitle ? (
          <p className="mt-3 text-lg leading-relaxed text-mute">{paper.subtitle}</p>
        ) : null}
        {paper.editionDomain === "Shadow Theory" && (
          <p className="mt-5 text-mute">Part of <a className="text-glow" href="/framework">Shadow Theory</a>. Read the <a className="text-glow" href={paper.webUrl}>complete article</a> or try <a className="text-glow" href="/framework#internal-observation">the fifth observation</a>.</p>
        )}
        {arithmetic && (
          <div className="mt-5 space-y-3 leading-relaxed text-mute">
            <p>
              {arithmetic.author.name} · {publisherName} preprint · {arithmetic.pageEnd} pages
              {isPaperVI ? " · hexagon:2612.03641v1 · math.NT, math.AG, MSC 11G50 · ORCID 0009-0004-4292-7944" : ""}
            </p>
            <p>{arithmetic.creditText}</p>
            {slug==="two-geometries"&&<>
              <Link className="text-glow hover:underline" href="/arithmetic/two-geometries">Explore the four Signs experiments →</Link>
              <details><summary className="cursor-pointer text-glow">Abstract and BibTeX</summary>
                <p className="mt-3 whitespace-pre-line">{arithmetic.abstract}</p>
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded border border-edge p-4 text-sm" tabIndex={0}>
                  {["@misc{rodgers2026twogeometries,","  author = {Rodgers, Jeremy},","  title = {{"+arithmetic.name+"}},","  year = {"+arithmetic.datePublished.slice(0,4)+"},","  publisher = {Zenodo},","  note = {Research preprint},","  doi = {"+arithmetic.identifier+"},","  url = {https://doi.org/"+arithmetic.identifier+"}","}"].join("\n")}
                </pre>
              </details>
            </>}
            {["integral-images","common-integral-images"].includes(slug)&&<p>Related reading · <Link className="text-glow hover:underline" href="/arithmetic/two-geometries#hidden-prime">Which paired measurements distinguish identical overlap records?</Link></p>}
            {isPaperVI && (
              <p className="text-sm">
                The web edition uses the 26 LaTeX files for Hexagon v1. The local PDF is the author&apos;s MiKTeX 25.12 build. Its cover shows a DOI that the source archive lists as reserved. Cite the Hexagon record for this version.
              </p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-glow">
              <Link href={programme.href}>{programme.name} →</Link>
              <Link href={`/discovery?paper=${slug}#index`}>Mathematical index →</Link>
            </div>
            {isReflective(slug) && (
              <details><summary className="cursor-pointer text-glow">BibTeX</summary>
                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded border border-edge p-4 text-sm" tabIndex={0}>
                  {["@misc{rodgers2026" + slug.replaceAll("-", "") + ",", "  author = {Rodgers, Jeremy},", "  title = {{" + arithmetic.name + "}},", "  year = {" + arithmetic.datePublished.slice(0, 4) + "},", "  publisher = {Zenodo},", "  note = {Research preprint},", "  doi = {" + arithmetic.identifier + "},", "  url = {https://doi.org/" + arithmetic.identifier + "}", "}"].join("\n")}
                </pre>
              </details>
            )}
            {!isReflective(slug) && <nav aria-label="Related instruments" className="flex flex-wrap items-baseline gap-x-5 gap-y-2 text-sm">
              <Link href="/arithmetic/observatory" className="font-medium text-glow hover:underline">Arithmetic Observatory →</Link>
              {shtukaWorks.some(work => work.url.endsWith("/research/" + slug)) && <a href={shtukaPath} className="font-medium text-glow hover:underline">The Absolute Shtuka →</a>}
              {instrumentsForPaper(slug).map(item => (
                <Link href={item.href} prefetch={false} key={item.id} className="text-glow underline underline-offset-4">{item.name}</Link>
              ))}
            </nav>}
          </div>
        )}
        {isPaperVArchive && (
          <div className="mt-5 space-y-3 leading-relaxed text-mute">
            <aside className="rounded-xl border border-[hsl(var(--amber)/0.35)] bg-[hsl(var(--amber)/0.06)] px-5 py-4 text-sm leading-relaxed text-fg/90">
              <p className="m-0 mb-1 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-amberc">
                {paperVCoverage.uncompiledCount === 0 ? `Complete ${paperVCoverage.totalCount}-unit monograph reader and archives live` : "Main body reader and full archives live"}
              </p>
              <p className="m-0">{paperVArchiveBanner}</p>
            </aside>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-glow">
              <Link href="/research/common-arithmetic-integers">Open Paper V reader →</Link>
              <Link href="/research/common-integral-images">Start with Paper VI (Flagship web edition) →</Link>
            </div>
          </div>
        )}
        {isRiemannHypothesis && (
          <div className="mt-5 space-y-3 leading-relaxed text-mute">
            <p>Jeremy Rodgers, Independent Researcher. The underlying mathematical argument is credited to Levent Alpöge and Claude.</p>
            <p>The supplied manuscript is titled <cite>{rhPublication.title}: {rhPublication.subtitle}</cite> and dated <time dateTime={rhPublication.versionDate}>22 November 2026</time>. Zenodo issued Version 2 on <time dateTime={rhPublication.date}>23 November 2026</time>.</p>
            <p>The <Link className="text-glow" href={rhFinalAssemblyUrl}>final assembly in Section 17.4</Link> and the <Link className="text-glow" href={rhLiteratureAuditUrl}>field-by-field input audit in Section 18.1</Link> connect the repaired prose argument with its classical literature basis.</p>
            <p>The manuscript reports a textual scan of 175,187 local Lean modules, with zero missing local modules and zero textual axiom, sorry or admit declarations. A local Lean 4 elaboration and kernel check of the pinned environment and direct inspection of exact clauses and pages in unopened primary print sources remain outside the reported checks.</p>
          </div>
        )}
        {readingEdition && (
          <div className="mt-5 space-y-3 leading-relaxed text-mute">
            <p>Jeremy Rodgers · Independent Researcher</p>
            {readingEdition.citationTitle && <p>Manuscript title <cite>{readingEdition.title}</cite></p>}
            {readingEdition.zenodoTitle && <p>Zenodo record title <cite>{readingEdition.zenodoTitle}</cite></p>}
            {readingEdition.publicationStatus === "published" && <p>Zenodo preprint · {readingEdition.pages} manuscript pages</p>}
          </div>
        )}

        {paper.category === "superseded" ? (
          <aside className="mt-6 rounded-xl border border-[hsl(var(--amber)/0.35)] bg-[hsl(var(--amber)/0.06)] px-5 py-4 text-sm leading-relaxed text-fg/90">
            <p className="m-0 mb-1 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-amberc">
              Superseded canonical version
            </p>
            This record belongs to the June 2026 six-paper canonical stack, which was
            replaced on 2026-07-15 by the current seven-paper canonical sequence. It is
            preserved as publication history; it is not current authority, and its
            architecture is not carried forward.{" "}
            {paper.supersededBy ? (
              <>
                See the current sequence:{" "}
                <Link
                  href={`/papers/${paper.supersededBy}`}
                  className="font-medium text-glow hover:text-glow-strong"
                >
                  current canonical paper →
                </Link>
              </>
            ) : (
              <>
                See the{" "}
                <Link href="/papers" className="font-medium text-glow hover:text-glow-strong">
                  current canonical sequence →
                </Link>
              </>
            )}
          </aside>
        ) : null}

        {paper.category === "historical" ? (
          <aside className="mt-6 rounded-xl border border-[hsl(var(--amber)/0.35)] bg-[hsl(var(--amber)/0.06)] px-5 py-4 text-sm leading-relaxed text-fg/90">
            <p className="m-0 mb-1 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-amberc">
              Historical record
            </p>
            {paper.supersededBy === consciousnessPublication.paperSlug ? <>
              {consciousnessPublication.versionNote} Historical fixed-point and EEG claims are not results or empirical validation of SPC-2.{" "}
              <Link href="/consciousness" className="font-medium text-glow">Read the current account →</Link>{" "}
              <Link href={consciousnessPublication.historyUrl} className="font-medium text-glow">Preserved historical notes →</Link>
            </> : <>This paper belongs to the earlier Everything Equation / Tier-0 era of the
            programme. It is retained as historical background and development trace. It
            is superseded as controlling public authority by the canonical Shadow Theory
            sequence (Papers 1–7).</>}
          </aside>
        ) : null}

        {/* Links */}
        <div className="mt-6 flex flex-wrap gap-3">
          {paper.webUrl ? (
            <Link href={paper.webUrl} className="rounded-lg bg-[hsl(var(--accent))] px-4 py-2 text-sm font-semibold text-ink transition hover:bg-[hsl(var(--accent-strong))]">
              {isRiemannHypothesis ? 'Read Version 2 →' : readingEdition ? 'Open the reading edition →' : paper.slug === 'relational-development-and-conscious-scaffolding' ? 'Read the full-text web edition →' : 'Read the complete web edition →'}
            </Link>
          ) : null}
          {paper.doiUrl ? (
            <a
              href={paper.doiUrl}
              rel="noopener"
              className="rounded-lg bg-[hsl(var(--accent))] px-4 py-2 text-sm font-semibold text-[hsl(var(--background))] transition hover:bg-[hsl(var(--accent-strong))]"
            >
              {isRiemannHypothesis ? 'Version 2 DOI' : 'DOI'}: {paper.doi}
            </a>
          ) : null}
          {recordUrl ? (
            <a
              href={recordUrl}
              rel="noopener"
              className="rounded-lg border border-edge-strong px-4 py-2 text-sm font-semibold text-fg transition hover:border-[hsl(var(--accent)/0.5)] hover:text-glow-strong"
            >
              View on {publisherName}
            </a>
          ) : null}
          {!paper.doiUrl && !recordUrl && paper.category === "canonical" ? (
            <p className="rounded-lg border border-edge px-4 py-2 text-sm text-mute">
              Publication metadata will appear here when its record ID is added to{" "}
              <code className="font-mono">content/papers.yaml</code>.
            </p>
          ) : null}
        </div>
        {paper.pdfUrl ? (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-glow">
            <a href={paper.pdfUrl} download className="hover:text-glow-strong">{isRiemannHypothesis ? 'Version 2 PDF ↓' : 'Download PDF ↓'}</a>
            {correctedEdition?.supplementUrl && <a href={correctedEdition.supplementUrl} download className="hover:text-glow-strong">{correctedEdition.supplementDescription} ↓</a>}
            {paper.supplementPdfUrl ? <a href={paper.supplementPdfUrl} download className="hover:text-glow-strong">Technical supplement PDF ↓</a> : null}
            {paper.texUrl ? <a href={paper.texUrl} download className="hover:text-glow-strong">{paper.texUrl.endsWith(".zip") ? "LaTeX source (ZIP) ↓" : "LaTeX source ↓"}</a> : null}
            {paper.reproducibilityZipUrl ? <a href={paper.reproducibilityZipUrl} download className="hover:text-glow-strong">Reproducibility archive (ZIP) ↓</a> : null}
            {paper.supplementUrl && <a href={paper.supplementUrl} className="hover:text-glow-strong">Zenodo supplement (ZIP) ↓</a>}
            {paper.conceptDoi && <a href={'https://doi.org/' + paper.conceptDoi} className="hover:text-glow-strong">All versions DOI</a>}
            {paper.markdownUrl ? <a href={paper.markdownUrl} download className="hover:text-glow-strong">{isRiemannHypothesis || readingEdition ? 'Markdown transcription ↓' : 'Complete Markdown ↓'}</a> : null}
            {isRiemannHypothesis && <a href={rhPublication.manifestUrl} className="hover:text-glow-strong">Chapter inventory →</a>}
            {readingEdition && <a href={readingEdition.manifestUrl} className="hover:text-glow-strong">Chapter inventory →</a>}
            {readingEdition?.supplements?.map(asset => (
              <a key={asset.href} href={asset.href} download className="hover:text-glow-strong">{asset.title} ↓</a>
            ))}
          </div>
        ) : null}
        {paper.slug === 'yang-mills' && <section className="mt-6" aria-labelledby="shared-reading-editions"><h2 id="shared-reading-editions">Two complete works in this record</h2><ul>{liftEditions.map(p=><li className="mt-4" key={p.id}><Link href={p.url}>{p.title} →</Link><br/><a href={p.pdfUrl}>Original PDF ↓</a> · <a href={p.markdownUrl}>Complete Markdown ↓</a></li>)}</ul></section>}
      </header>

      {paper.researchProgramme === "quantum-measurement" ? (
        <aside className="mt-8 rounded-xl border border-[hsl(var(--violet)/0.3)] bg-[hsl(var(--violet)/0.04)] p-5 text-sm leading-relaxed text-mute">
          <p className="font-medium text-fg">Version 2 · Quantum Measurement programme</p>
          <p className="mt-2">This publication has its own fixed text and DOI. Its conclusions are internal to the physical constitution and preparation premises it declares. Publication does not establish independent verification or empirical confirmation.</p>
          <Link href="/quantum-measurement" className="mt-3 inline-block font-medium text-glow hover:text-glow-strong">Overview, reading paths and the two completions →</Link>
        </aside>
      ) : null}

      {/* Role */}
      {paper.slug === consciousnessPublication.paperSlug ? (
        <aside className="mt-8 rounded-xl border border-[hsl(var(--accent)/0.3)] bg-[hsl(var(--accent)/0.04)] p-5 text-sm leading-relaxed text-mute">
          <p className="font-medium text-fg">Revised edition · Shadow Psychophysical Constitution (SPC-2)</p>
          <p className="mt-2">{consciousnessPublication.status} A0–A3 connect awareness, perspective admission, complete predictive content and nonbranching continuation. The revised edition develops the affirmative AI position and the separate requirements for certifying a particular implementation.</p>
          <p className="mt-3">{consciousnessPublication.versionNote}</p>
          <div className="mt-4 flex flex-wrap gap-4 font-medium text-glow"><Link href="/consciousness">Explore the model →</Link><Link href="/consciousness/guides">Explanatory guides →</Link><Link href={consciousnessPublication.historyUrl}>Publication history →</Link></div>
        </aside>
      ) : null}

      {paper.researchProgramme === "consciousness" && paper.slug !== consciousnessPublication.paperSlug ? (
        <aside className="mt-8 rounded-xl border border-[hsl(var(--accent)/0.3)] bg-[hsl(var(--accent)/0.04)] p-5 text-sm leading-relaxed text-mute">
          <p className="font-medium text-fg">Consciousness research{paper.number ? ` · Paper ${paper.number}` : paper.slug === 'conscious-scaffolding-and-preference-for-continuity' ? ' · Alignment research note' : paper.slug === 'physical-comparison-relational-appearance' ? ' · Relational awareness' : paper.slug === 'reflective-alignment-ai-consciousness' ? ' · Reflective alignment' : paper.slug === 'bounded-agency-and-reflective-freedom' ? ' · Agency and free will' : ' · Relational development'}</p>
          <p className="mt-2">{paper.slug === 'conscious-scaffolding-and-preference-for-continuity' ? 'This philosophical research note accompanies Reflective Alignment and AI Consciousness. Its complete article develops conscious scaffolding, the preference for continuity, treatment and welfare, with every source distinction and proposed test available in HTML.' : 'This paper develops the programme through its own mathematical argument and evidence. Its web treatment connects the article account to the technical sections, including proofs, results and references.'}</p>
          <div className="mt-4 flex flex-wrap gap-4 font-medium text-glow">
            {paper.webUrl ? <Link href={paper.webUrl}>{paper.slug === 'relational-development-and-conscious-scaffolding' ? 'Read the full-text treatment →' : 'Read the complete treatment →'}</Link> : null}
            <Link href="/consciousness/research">The research sequence →</Link>
            <Link href="/consciousness/monograph">Foundational monograph →</Link>
          </div>
        </aside>
      ) : null}

      {paper.role ? (
        <section className="card-surface mt-8 border-l-4 border-l-[hsl(var(--accent))] px-5 py-4">
          <p className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-glow">
            {paper.editionDomain ?? "Authority role"}
          </p>
          <p className="mt-2 text-[0.97rem] leading-relaxed text-fg/90">{paper.role}</p>
        </section>
      ) : null}

      {/* Summary */}
      {paper.summary ? (
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Summary</h2>
          <p className="mt-3 leading-relaxed text-fg/90">{paper.summary.trim()}</p>
        </section>
      ) : null}

      {isPaperVI ? (
        <section className="mt-8 rounded-xl border border-[hsl(var(--amber)/0.35)] bg-[hsl(var(--amber)/0.05)] p-5 text-sm leading-relaxed text-fg/90" aria-labelledby="specialist-review-heading">
          <p className="m-0 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-amberc">
            Arguments highlighted for independent specialist review
          </p>
          <h2 id="specialist-review-heading" className="mt-2 text-lg font-semibold text-fg">
            Seven steps flagged in Section 21
          </h2>
          <p className="mt-2 text-mute">
            Sutherland&apos;s checks of the original and readable Lean developments and the finite computations in Appendix D have different scopes; neither verifies the new arguments formally. Section 21 highlights seven steps for independent specialist scrutiny:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            {paperVIReviewHighlights.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-medium text-glow hover:text-glow-strong">
                  {item.label}
                </Link>
                {": "}
                <span className="text-mute">{item.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Zenodo abstract for records that have one and no local summary */}
      {!paper.summary && paper.metadata?.description ? (
        <section className="mt-8">
          <h2 className="text-xl font-semibold">Abstract (from Zenodo)</h2>
          <p className="mt-3 whitespace-pre-line leading-relaxed text-fg/90">
            {externalDescriptionText(paper.metadata.description)}
          </p>
        </section>
      ) : null}

      {/* Manual notes */}
      {loader ? (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Notes</h2>
          <MdxContent loader={loader} />
        </section>
      ) : null}

      {/* Supported problems */}
      {supported.length > 0 ? (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">Related research programmes</h2>
          <ul className="mt-3 space-y-2">
            {supported.map((p) => (
              <li key={p.slug}>
                <Link href={`/problems/${p.slug}`} className="text-glow hover:text-glow-strong">
                  {p.title} →
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* Citation */}
      <section className="mt-10">
        <h2 className="text-xl font-semibold">Cite this paper</h2>
        <pre tabIndex={0} className="mt-3 overflow-auto rounded-lg border border-edge bg-surface p-4 font-mono text-xs leading-relaxed text-fg/90">
          {citation}
        </pre>
        {isRiemannHypothesis && <div className="mt-6 space-y-2 text-mute">
          <h3 className="font-semibold text-fg">Frozen Version 1 archive</h3>
          <a className="text-glow" href={rhPublication.previousVersion.pdfUrl}>Version 1 PDF</a>
          <p>DOI <a className="text-glow" href={rhPublication.previousVersion.doiUrl}>{rhPublication.previousVersion.doi}</a></p>
        </div>}
      </section>

      <nav className="mt-12 border-t border-edge pt-6">
        <Link href="/papers" className="text-sm font-medium text-glow hover:text-glow-strong">
          ← All papers
        </Link>
      </nav>
    </article>
  );
}
