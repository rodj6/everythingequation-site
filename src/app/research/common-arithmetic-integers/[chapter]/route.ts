import fs from "node:fs";
import path from "node:path";
import { site } from "@/config/site";
import { instrumentsForPaper } from "@/lib/observatory";
import { jsonLdText } from "@/lib/json-ld";
import { arithmeticPreview, arithmeticProgramme, describePaperVCoverage } from "@/lib/arithmetic-publications";
import catalog from "@content/research-editions/catalog.json";
import {
  buildSecurityHeaders,
  escHtml,
  readFragment,
  renderDocument,
  streamFragment,
  type StreamedChapter,
  type StreamedEdition,
} from "@/lib/streamed-edition";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SLUG = "common-arithmetic-integers";
const BASE_ROUTE = `/research/${SLUG}`;
const EDITION_DIR = path.join(process.cwd(), "content", "research-editions", SLUG);
const CHAPTERS_JSON_PATH = path.join(EDITION_DIR, "chapters.json");
const SAFE_SLUG_RE = /^[a-z0-9-]+$/;

function unavailable(edition: StreamedEdition, page = 1): Response {
  const html =
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Chapter unavailable</title><main><h1>Chapter temporarily unavailable</h1>' +
    `<p><a href="${escHtml(edition.pdf)}#page=${page}">Read the original PDF at page ${page}</a></p>` +
    `<p><a href="${BASE_ROUTE}">Return to the monograph</a></p></main></html>`;
  return new Response(html, { status: 500, headers: buildSecurityHeaders("", "no-store") });
}

function getEditionMeta(): StreamedEdition {
  const found = (catalog as StreamedEdition[]).find((p) => p.id === SLUG);
  if (!found) {
    return {
      id: SLUG,
      title: "A Common Arithmetic Geometry over the Integers: Integral Images, Adelic Comparison and Diophantine Consequences",
      author: "Jeremy Rodgers",
      domain: "Arithmetic geometry",
      doi: "10.5281/zenodo.25282862",
      conceptDoi: "10.5281/zenodo.25282861",
      recordUrl: "https://zenodo.org/records/25282862",
      date: "2026-12-16",
      version: "1",
      pages: 3480,
      pdf: "/publications/research-editions/common-arithmetic-integers.pdf",
      tex: "/publications/research-editions/common-arithmetic-integers-source.zip",
      reproducibilityZip: "/publications/research-editions/common-arithmetic-integers-reproducibility.zip",
      headline: "A common arithmetic geometry over the integers",
      summary:
        "A 3,480-page monograph developing compatible integral-image realizations over the integers, recognition and gluing theorems, adelic comparison, arithmetic surface constructions, Frobenius lifts and Diophantine consequences.",
      credit:
        "Jeremy Rodgers conceived Shadow Theory and Reflective Mathematics and directed the arithmetic research programme, with extensive assistance from AI systems across derivation, computation, verification and manuscript preparation.",
    };
  }
  return found;
}

function groupChaptersByPart(chapters: StreamedChapter[]): Array<{ name: string; items: StreamedChapter[] }> {
  const map = new Map<string, StreamedChapter[]>();
  for (const ch of chapters) {
    const group = ch.partGroup || "Chapters";
    if (!map.has(group)) map.set(group, []);
    map.get(group)!.push(ch);
  }
  return [...map.entries()].map(([name, items]) => ({ name, items }));
}

function renderGroupedToc(chapters: StreamedChapter[], activeSlug: string): string {
  const groups = groupChaptersByPart(chapters);
  const compiledTotal = chapters.filter((c) => c.compiled === true).length;
  const hasPartial = compiledTotal < chapters.length;
  const groupHtml = groups
    .map((g) => {
      const containsActive = g.items.some((c) => c.slug === activeSlug);
      const compiledInGroup = g.items.filter((c) => c.compiled === true).length;
      const rows = g.items
        .map((ch) => {
          const isCurrent = ch.slug === activeSlug;
          const statusTag = hasPartial
            ? ch.compiled === true
              ? '<span class="rv-status-pill is-live">Live</span>'
              : '<span class="rv-status-pill is-queued">PDF</span>'
            : "";
          const page = ch.pageStart ?? ch.firstPage;
          return (
            `<li><a${isCurrent ? ' aria-current="page"' : ""} href="${BASE_ROUTE}/${escHtml(ch.slug)}">` +
            `<span>${escHtml(ch.number || "·")}</span>` +
            `<span>${escHtml(ch.title)}${statusTag}</span>` +
            `<small>p. ${page}</small>` +
            `</a></li>`
          );
        })
        .join("");
      const groupCountLabel = hasPartial
        ? `${compiledInGroup} of ${g.items.length} compiled`
        : `${g.items.length} sections`;
      return (
        `<details class="rv-toc-group"${containsActive ? " open" : ""}>` +
        `<summary><span>${escHtml(g.name)}</span><small>${groupCountLabel}</small></summary>` +
        `<ol class="ed-contents">${rows}</ol>` +
        `</details>`
      );
    })
    .join("");
  const tocSummary = hasPartial
    ? `Contents and page references (${compiledTotal} of ${chapters.length} sections compiled)`
    : `Contents and page references (${chapters.length} sections)`;
  return (
    `<details><summary>${tocSummary}</summary>` +
    `<div class="rv-toc-groups">${groupHtml}</div>` +
    `</details>`
  );
}

function renderEditionFooter(edition: StreamedEdition, pageStart?: number, chapter?: string): string {
  const pdfHref = pageStart ? `${edition.pdf}#page=${pageStart}` : edition.pdf;
  const pdfLabel = pageStart ? `Original PDF · p. ${pageStart}` : "Download PDF";
  return (
    `<footer>` +
    `<p class="section-label">Publication record</p>` +
    `<p>${escHtml(edition.author)}. <cite>${escHtml(edition.title)}</cite>. ${escHtml(edition.date)}${edition.version ? ` · Version ${escHtml(edition.version)}` : ""}. ` +
    (edition.doi
      ? `<a href="https://doi.org/${escHtml(edition.doi)}">DOI ${escHtml(edition.doi)}</a>`
      : `<a href="${escHtml(edition.recordUrl)}">Zenodo record</a>`) +
    `</p>` +
    `<div class="ed-links">` +
    `<a href="${escHtml(pdfHref)}">${escHtml(pdfLabel)}</a>` +
    `<a href="/papers/${SLUG}">Citation and downloads</a>` +
    (chapter ? instrumentsForPaper(SLUG, chapter).map(item =>
      `<a href="${escHtml(item.href)}">Observatory · ${escHtml(item.name)}</a>`).join("") : "") +
    `<a href="${escHtml(edition.recordUrl)}">View on Zenodo</a>` +
    (edition.tex ? `<a href="${escHtml(edition.tex)}" download>LaTeX source (ZIP)</a>` : "") +
    (edition.reproducibilityZip ? `<a href="${escHtml(edition.reproducibilityZip)}" download>Reproducibility archive (ZIP)</a>` : "") +
    (chapter ? `<a href="/discovery?paper=${SLUG}&amp;chapter=${encodeURIComponent(chapter)}#index">Records in this section</a>` : "") +
    `<a href="/discovery?paper=${SLUG}#index">Mathematical index</a>` +
    `<a href="/research-data/work/${SLUG}.json">JSON</a>` +
    `</div>` +
    (edition.credit ? `<p>Zenodo preprint. ${escHtml(edition.credit)}</p>` : "") +
    `<p>Web edition adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The mathematical text follows the author’s LaTeX.</p>` +
    `</footer>`
  );
}

export async function GET(
  request: Request,
  context: { params: Promise<{ chapter: string }> }
): Promise<Response> {
  const { chapter: rawSlug } = await context.params;
  const edition = getEditionMeta();
  let chapters: StreamedChapter[];
  try {
    chapters = JSON.parse(await fs.promises.readFile(CHAPTERS_JSON_PATH, "utf8"));
    if (!Array.isArray(chapters)) return unavailable(edition);
  } catch {
    return unavailable(edition);
  }
  const idx = SAFE_SLUG_RE.test(rawSlug) ? chapters.findIndex((c) => c.slug === rawSlug) : -1;

  if (idx < 0) {
    const ldJson = jsonLdText({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `Chapter not found · ${edition.headline}`,
      url: `${site.url}${BASE_ROUTE}`,
    });
    const articleHtml =
      `<article class="ed-reader">` +
      `<nav class="ed-links" aria-label="Reading path"><a href="/articles">Articles</a><span>/</span><a href="/arithmetic">${escHtml(arithmeticProgramme.name)}</a><span>/</span><a href="${BASE_ROUTE}">${escHtml(edition.headline)}</a></nav>` +
      `<header><p class="section-label">404 · Unknown section</p><h1>Chapter not found</h1></header>` +
      `<div class="rv-placeholder"><p>No section matching <code>${escHtml(rawSlug)}</code> exists in the ${chapters.length}-section manifest of Paper V.</p>` +
      `<div class="ed-links"><a class="ed-first" href="${BASE_ROUTE}">Return to Paper V overview &rarr;</a><a href="${escHtml(edition.pdf)}">Download full 3,480-page PDF</a><a href="/papers/${SLUG}">Citation and downloads</a></div></div>` +
      renderEditionFooter(edition) +
      `</article>`;
    const html = renderDocument({
      pageTitle: `Chapter not found · ${edition.headline}`,
      description: edition.summary,
      canonicalPath: BASE_ROUTE,
      edition,
      preview: arithmeticPreview,
      section: "/arithmetic",
      ldJson,
      articleHtml,
    });
    return new Response(html, {
      status: 404,
      headers: buildSecurityHeaders(ldJson, "public, max-age=0, s-maxage=60"),
    });
  }

  const ch = chapters[idx];
  const prev = chapters[idx - 1];
  const next = chapters[idx + 1];
  const pageStart = ch.pageStart ?? ch.firstPage;
  const pageEnd = ch.pageEnd ?? ch.lastPage;
  const coverage = describePaperVCoverage(chapters);
  const compiledCount = coverage.compiledCount;
  const canonicalPath = `${BASE_ROUTE}/${ch.slug}`;

  const ldJson = jsonLdText({
    "@context": "https://schema.org",
    "@type": "Chapter",
    name: ch.title,
    url: `${site.url}${canonicalPath}`,
    author: { "@type": "Person", name: edition.author },
    datePublished: edition.date,
    pageStart,
    pageEnd,
    isPartOf: { "@id": `${site.url}/papers/${SLUG}#publication` },
  });

  const sectionLabel =
    `${ch.number ? `Section ${ch.number}` : "Reading edition"} · ${idx + 1} of ${chapters.length}` +
    ` · pp. ${pageStart}${pageEnd !== pageStart ? `–${pageEnd}` : ""}`;

  const tocHtml = renderGroupedToc(chapters, ch.slug);
  const pagerHtml =
    `<nav class="ed-pager" aria-label="Chapters">` +
    `<a href="${prev ? `${BASE_ROUTE}/${escHtml(prev.slug)}` : BASE_ROUTE}">&larr; ${escHtml(prev?.title ?? "Overview")}</a>` +
    `<a href="${next ? `${BASE_ROUTE}/${escHtml(next.slug)}` : BASE_ROUTE}">${escHtml(next?.title ?? "Overview")} &rarr;</a>` +
    `</nav>`;

  if (ch.compiled !== true) {
    const reqUrl = new URL(request.url);
    const reqPageRaw = Number(reqUrl.searchParams.get("page"));
    const targetPdfPage =
      Number.isInteger(reqPageRaw) && reqPageRaw >= pageStart && reqPageRaw <= pageEnd
        ? reqPageRaw
        : pageStart;
    const prevCompiled = [...chapters.slice(0, idx)].reverse().find((c) => c.compiled === true);
    const nextCompiled = chapters.slice(idx + 1).find((c) => c.compiled === true);
    const articleHtml =
      `<article class="ed-reader">` +
      `<nav class="ed-links" aria-label="Reading path"><a href="/articles">Articles</a><span>/</span><a href="/arithmetic">${escHtml(arithmeticProgramme.name)}</a><span>/</span><a href="${BASE_ROUTE}">${escHtml(edition.headline)}</a></nav>` +
      `<header><p class="section-label">${escHtml(sectionLabel)}</p><h1>${escHtml(ch.title)}</h1>${tocHtml}</header>` +
      `<section class="rv-placeholder" aria-label="Batch build queue status">` +
      `<p class="section-label">Queued in verified batch build · ${compiledCount} of ${chapters.length} reader units compiled</p>` +
      `<p>This appendix (${ch.number ? `Section ${escHtml(ch.number)}, ` : ""}printed pages ${pageStart}–${pageEnd}${ch.sourceFile ? `, source <code>${escHtml(ch.sourceFile)}</code>` : ""}) is queued in the verified multi-batch HTML compilation of the 3,480-page monograph and is not yet indexed in the knowledge graph. ${escHtml(coverage.banner)}</p>` +
      `<div class="ed-links">` +
      `<a class="ed-first" href="${escHtml(edition.pdf)}#page=${targetPdfPage}">Open PDF at printed page ${targetPdfPage} &rarr;</a>` +
      `<a href="${BASE_ROUTE}">Back to Paper V overview</a>` +
      `<a href="/papers/${SLUG}">Citation and downloads</a>` +
      `<a href="/discovery?paper=${SLUG}#index">Indexed Paper V chapters in Discovery</a>` +
      `</div>` +
      (prevCompiled || nextCompiled
        ? `<div class="ed-links rv-compiled-jumps">` +
          (prevCompiled
            ? `<a href="${BASE_ROUTE}/${escHtml(prevCompiled.slug)}">&larr; Previous compiled: ${escHtml(prevCompiled.number ? `${prevCompiled.number}. ` : "")}${escHtml(prevCompiled.title)}</a>`
            : "") +
          (nextCompiled
            ? `<a href="${BASE_ROUTE}/${escHtml(nextCompiled.slug)}">Next compiled: ${escHtml(nextCompiled.number ? `${nextCompiled.number}. ` : "")}${escHtml(nextCompiled.title)} &rarr;</a>`
            : "") +
          `</div>`
        : "") +
      `</section>` +
      pagerHtml +
      renderEditionFooter(edition, targetPdfPage) +
      `</article>`;

    const html = renderDocument({
      pageTitle: `${ch.title} · ${edition.headline}`,
      description: `${ch.title} (pp. ${pageStart}–${pageEnd}) in ${edition.title}.`,
      canonicalPath,
      edition,
      preview: arithmeticPreview,
      section: "/arithmetic",
      ldJson,
      articleHtml,
    });
    return new Response(html, {
      status: 200,
      headers: buildSecurityHeaders(ldJson, "public, max-age=0, s-maxage=300, stale-while-revalidate=86400"),
    });
  }

  // Read only the compact, build-verified asset before committing a cacheable
  // response. A missing or truncated chapter must still lead to the right PDF.
  const compressed = await readFragment(path.join(EDITION_DIR, `${ch.slug}.html.gz`), ch);
  if (!compressed) return unavailable(edition, pageStart);
  // No expanded chapter buffering. Some fragments exceed 5 MB.
  const fragmentHtml = "\0chapter\0";

  const pilotNote =
    compiledCount < chapters.length
      ? `<aside class="rv-banner" aria-label="Compilation coverage">` +
        `<p class="section-label">Verified partial edition · ${compiledCount} of ${chapters.length} reader units compiled and indexed</p>` +
        `<p>${escHtml(coverage.banner)} Open this section directly in the <a href="${escHtml(edition.pdf)}#page=${pageStart}">published 3,480-page PDF (p. ${pageStart})</a>.</p>` +
        `</aside>`
      : "";

  const articleHtml =
    `<article class="ed-reader">` +
    `<nav class="ed-links" aria-label="Reading path"><a href="/articles">Articles</a><span>/</span><a href="/arithmetic">${escHtml(arithmeticProgramme.name)}</a><span>/</span><a href="${BASE_ROUTE}">${escHtml(edition.headline)}</a></nav>` +
    `<header><p class="section-label">${escHtml(sectionLabel)}</p><h1>${escHtml(ch.title)}</h1>${tocHtml}</header>` +
    pilotNote +
    `<div class="ed-text">${fragmentHtml}</div>` +
    pagerHtml +
    renderEditionFooter(edition, pageStart, ch.slug) +
    `</article>`;

  const html = renderDocument({
    pageTitle: `${ch.title} · ${edition.headline}`,
    description: `${ch.title} (pp. ${pageStart}–${pageEnd}) in ${edition.title}.`,
    canonicalPath,
    edition,
    preview: arithmeticPreview,
    section: "/arithmetic",
    ldJson,
    articleHtml,
  });

  const [prefix, suffix] = html.split(fragmentHtml);
  return new Response(streamFragment(prefix, compressed, suffix), {
    status: 200,
    headers: buildSecurityHeaders(ldJson, "public, max-age=0, s-maxage=86400, stale-while-revalidate=3600"),
  });
}
