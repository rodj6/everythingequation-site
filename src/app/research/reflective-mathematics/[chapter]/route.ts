import fs from "node:fs";
import path from "node:path";
import { site } from "@/config/site";
import { readingGuide } from "@/lib/reading-guide";
import { jsonLdText } from "@/lib/json-ld";
import { reflectivePreview, reflectiveProgramme } from "@/lib/arithmetic-publications";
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

const SLUG = "reflective-mathematics";
const BASE_ROUTE = `/research/${SLUG}`;
const EDITION_DIR = path.join(process.cwd(), "content", "research-editions", SLUG);
const CHAPTERS_JSON_PATH = path.join(EDITION_DIR, "chapters.json");
const SAFE_SLUG_RE = /^[a-z0-9-]+$/;
/** A part, chapter or appendix, as opposed to a section inside one. */
const OPENING = /^(?:part-\d+|chapter-\d+|appendix-[a-z])$/;
const edition = (catalog as StreamedEdition[]).find((p) => p.id === SLUG)!;

const reference = (ch: StreamedChapter) =>
  /^part-\d+$/.test(ch.slug) ? `Part ${ch.number}`
    : /^chapter-\d+$/.test(ch.slug) ? `Chapter ${ch.number}`
      : /^appendix-[a-z]$/.test(ch.slug) ? `Appendix ${ch.number}`
        : ch.number ? `Section ${ch.number}` : ch.partGroup || "Reading edition";

function unavailable(page = 1): Response {
  const html =
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Section unavailable</title><main><h1>Section temporarily unavailable</h1>' +
    `<p><a href="${escHtml(edition.pdf)}#page=${page}">Read the original PDF at page ${page}</a></p>` +
    `<p><a href="${BASE_ROUTE}">Return to the monograph</a></p></main></html>`;
  return new Response(html, { status: 500, headers: buildSecurityHeaders("", "no-store") });
}

function row(ch: StreamedChapter, active?: string): string {
  return (
    `<li><a${ch.slug === active ? ' aria-current="page"' : ""} href="${BASE_ROUTE}/${escHtml(ch.slug)}">` +
    `<span>${escHtml(ch.number || "·")}</span><span>${escHtml(ch.title)}</span>` +
    `<small>p. ${ch.pageStart ?? ch.firstPage}</small></a></li>`
  );
}

/**
 * The book has 838 reader units. A full list on every page would outweigh many
 * of the sections, so each page lists its own chapter and every chapter opening.
 */
function renderContents(chapters: StreamedChapter[], active: StreamedChapter): string {
  const own = chapters.filter((c) => c.partGroup === active.partGroup);
  const openings = chapters.filter((c) => OPENING.test(c.slug));
  return (
    `<details><summary>Contents and page references</summary><div class="rv-toc-groups">` +
    `<details class="rv-toc-group" open><summary><span>${escHtml(active.partGroup || "This section")}</span><small>${own.length} ${own.length === 1 ? "page" : "pages"}</small></summary>` +
    `<ol class="ed-contents">${own.map((c) => row(c, active.slug)).join("")}</ol></details>` +
    `<details class="rv-toc-group"><summary><span>Parts, chapters and appendices</span><small>46 chapters · 6 appendices</small></summary>` +
    `<ol class="ed-contents">${openings.map((c) => row(c)).join("")}</ol></details>` +
    `<p><a href="${BASE_ROUTE}">All ${chapters.length} sections</a> · <a href="${BASE_ROUTE}/subject-index">Subject index</a> · <a href="${BASE_ROUTE}/references">References</a></p>` +
    `</div></details>`
  );
}

function breadcrumb(): string {
  return (
    `<nav class="ed-links" aria-label="Reading path"><a href="/articles">Articles</a><span>/</span>` +
    `<a href="/reflective">${escHtml(reflectiveProgramme.name)}</a><span>/</span><a href="${BASE_ROUTE}">${escHtml(edition.headline)}</a></nav>`
  );
}

function renderEditionFooter(pageStart?: number, chapter?: string): string {
  return (
    `<footer><p class="section-label">Publication record</p>` +
    `<p>${escHtml(edition.author)}. <cite>${escHtml(edition.title)}</cite>. ${escHtml(edition.version ?? "")}, ${escHtml(edition.date)}. ` +
    `<a href="https://doi.org/${escHtml(edition.doi ?? "")}">DOI ${escHtml(edition.doi ?? "")}</a></p>` +
    `<div class="ed-links">` +
    `<a href="${escHtml(edition.pdf)}${pageStart ? `#page=${pageStart}` : ""}">${pageStart ? `Original PDF · p. ${pageStart}` : "Download PDF"}</a>` +
    `<a href="/papers/${SLUG}">Citation and downloads</a>` +
    `<a href="${escHtml(edition.recordUrl)}">View on Zenodo</a>` +
    (chapter ? `<a href="/discovery?paper=${SLUG}&amp;chapter=${encodeURIComponent(chapter)}#index">Records in this section</a>` : "") +
    `<a href="/discovery?paper=${SLUG}#index">Mathematical index</a>` +
    `<a href="/publications/research-editions/${SLUG}/article.md" download>Complete Markdown</a>` +
    `<a href="/research-data/work/${SLUG}.json">JSON</a></div>` +
    `<p>Zenodo preprint. ${escHtml(edition.credit ?? "")}</p>` +
    `<p>Web edition adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The notation was transcribed from the published PDF for this web edition. Consult the PDF for the typeset original. ` +
    `Page numbers in the contents are those of the PDF file. In the body of the book the printed number is 34 lower.</p></footer>`
  );
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ chapter: string }> }
): Promise<Response> {
  const { chapter: rawSlug } = await context.params;
  let chapters: StreamedChapter[];
  try {
    chapters = JSON.parse(await fs.promises.readFile(CHAPTERS_JSON_PATH, "utf8"));
    if (!Array.isArray(chapters)) return unavailable();
  } catch {
    return unavailable();
  }
  const idx = SAFE_SLUG_RE.test(rawSlug) ? chapters.findIndex((c) => c.slug === rawSlug) : -1;

  if (idx < 0) {
    const pageTitle = `Section not found · ${edition.headline}`;
    const ldJson = jsonLdText({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: pageTitle,
      url: `${site.url}${BASE_ROUTE}`,
    });
    const articleHtml =
      `<article class="ed-reader">${breadcrumb()}` +
      `<header><p class="section-label">404 · Unknown section</p><h1>Section not found</h1></header>` +
      `<div class="rv-placeholder"><p>The monograph has no section at this address.</p>` +
      `<div class="ed-links"><a class="ed-first" href="${BASE_ROUTE}">Open the contents &rarr;</a><a href="${escHtml(edition.pdf)}">Download the PDF</a></div></div>` +
      `${renderEditionFooter()}</article>`;
    const html = renderDocument({
      pageTitle,
      description: edition.summary,
      canonicalPath: BASE_ROUTE,
      edition,
      preview: reflectivePreview,
      section: "/reflective",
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
  const canonicalPath = `${BASE_ROUTE}/${ch.slug}`;
  const compressed = await readFragment(path.join(EDITION_DIR, `${ch.slug}.html.gz`), ch);
  if (!compressed) return unavailable(pageStart);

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
  const pages = `PDF ${pageEnd !== pageStart ? `pp. ${pageStart}–${pageEnd}` : `p. ${pageStart}`}`;
  const part = chapters.slice(0, idx + 1).reverse().find(c => c.slug.startsWith("part-"))
  const opening = ch.slug.startsWith("chapter-") && part ? reference(part) + " · "
    : ch.slug.startsWith("appendix-") ? "Technical Appendices · " : ""
  const stop = chapters.findIndex((c, j) => j > idx && c.slug.startsWith("part-"))
  const members = ch.slug.startsWith("part-")
    ? chapters.slice(idx + 1, stop < 0 ? undefined : stop).filter(c => c.slug.startsWith("chapter-")) : []
  const span = members.length ? " · Chapters " + members[0].number + "–" + members.at(-1)?.number : ""
  const label = opening + reference(ch) + span + " · " + (idx + 1) + " of " + chapters.length + " · " + pages
  const fragment = "\0chapter\0";
  const pager = (c: StreamedChapter | undefined) =>
    c ? `${OPENING.test(c.slug) ? `${reference(c)}. ` : ""}${c.title}` : "Overview";
  const articleHtml =
    `<article class="ed-reader">${breadcrumb()}` +
    `<header><p class="section-label">${escHtml(label)}</p><h1>${escHtml(ch.title)}</h1>${renderContents(chapters, ch)}${readingGuide(SLUG,ch.slug)}</header>` +
    `<div class="ed-text">${fragment}</div>` +
    `<nav class="ed-pager" aria-label="Chapters">` +
    `<a href="${prev ? `${BASE_ROUTE}/${escHtml(prev.slug)}` : BASE_ROUTE}">&larr; ${escHtml(pager(prev))}</a>` +
    `<a href="${next ? `${BASE_ROUTE}/${escHtml(next.slug)}` : BASE_ROUTE}">${escHtml(pager(next))} &rarr;</a></nav>` +
    `${renderEditionFooter(pageStart, ch.slug)}</article>`;
  const html = renderDocument({
    pageTitle: `${ch.number ? `${ch.number} ` : ""}${ch.title} · ${edition.headline}`,
    description: `${reference(ch)}, ${ch.title} (${pages}) in ${edition.title}.`,
    canonicalPath,
    edition,
    preview: reflectivePreview,
    section: "/reflective",
    ldJson,
    articleHtml,
  });
  const [prefix, suffix] = html.split(fragment);
  return new Response(streamFragment(prefix, compressed, suffix), {
    status: 200,
    headers: buildSecurityHeaders(ldJson, "public, max-age=0, s-maxage=86400, stale-while-revalidate=3600"),
  });
}
