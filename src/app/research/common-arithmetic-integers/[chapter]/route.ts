import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { Readable } from "node:stream";
import { createHash } from "node:crypto";
import { site } from "@/config/site";
import { footerLinks, groupedNavigation } from "@/config/navigation";
import { instrumentsForPaper } from "@/lib/observatory";
import { jsonLdText } from "@/lib/json-ld";
import { arithmeticPreview, arithmeticProgramme, describePaperVCoverage } from "@/lib/arithmetic-publications";
import catalog from "@content/research-editions/catalog.json";
import { browserHeaders, contentSecurityPolicy } from "../../../../../scripts/security-policy.mjs";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const SLUG = "common-arithmetic-integers";
const BASE_ROUTE = `/research/${SLUG}`;
const EDITION_DIR = path.join(process.cwd(), "content", "research-editions", SLUG);
const CHAPTERS_JSON_PATH = path.join(EDITION_DIR, "chapters.json");
const SAFE_SLUG_RE = /^[a-z0-9-]+$/;

interface PaperVChapter {
  slug: string;
  number: string;
  title: string;
  partGroup?: string;
  firstPage: number;
  lastPage: number;
  pageStart?: number;
  pageEnd?: number;
  sourceFile?: string;
  compiled?: boolean;
  htmlGzBytes?: number;
  txtGzBytes?: number;
}

interface CatalogEntry {
  id: string;
  title: string;
  author: string;
  domain: string;
  doi: string | null;
  conceptDoi?: string | null;
  recordUrl: string;
  date: string;
  version?: string | null;
  pages: number;
  pdf: string;
  tex: string | null;
  reproducibilityZip?: string | null;
  headline: string;
  summary: string;
  keywords?: string[];
  credit?: string;
}

const navGroups = groupedNavigation();

function escHtml(value: string): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function unavailable(edition: CatalogEntry, page = 1): Response {
  const html =
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>Chapter unavailable</title><main><h1>Chapter temporarily unavailable</h1>' +
    `<p><a href="${escHtml(edition.pdf)}#page=${page}">Read the original PDF at page ${page}</a></p>` +
    `<p><a href="${BASE_ROUTE}">Return to the monograph</a></p></main></html>`;
  return new Response(html, { status: 500, headers: buildSecurityHeaders("", "no-store") });
}

function getEditionMeta(): CatalogEntry {
  const found = (catalog as CatalogEntry[]).find((p) => p.id === SLUG);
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

function buildSecurityHeaders(ldJson: string, cacheControl: string): Headers {
  const ldHash = `'sha256-${createHash("sha256").update(ldJson, "utf8").digest("base64")}'`;
  const csp = contentSecurityPolicy([ldHash]);
  const headers = new Headers();
  for (const h of browserHeaders()) {
    headers.set(h.key, h.key.toLowerCase() === "content-security-policy" ? csp : h.value);
  }
  headers.set("Content-Type", "text/html; charset=utf-8");
  headers.set("Cache-Control", cacheControl);
  return headers;
}

function renderSiteHeader(): string {
  const brandGlyph =
    '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">' +
    '<rect x="9.5" y="9.5" width="14" height="14" rx="3" stroke="hsl(var(--brass))" stroke-width="1.25" opacity="0.5"/>' +
    '<rect x="6" y="6" width="14" height="14" rx="3" stroke="hsl(var(--brass))" stroke-width="1.25" opacity="0.85"/>' +
    '<rect x="2.5" y="2.5" width="14" height="14" rx="3" fill="hsl(var(--surface-raised))" stroke="hsl(var(--foreground))" stroke-width="1.25"/>' +
    "</svg>";

  const desktopNavItems = navGroups
    .map((group, gi) => {
      const divider = gi > 0 ? '<li aria-hidden="true" class="site-nav-rule"></li>' : "";
      const links = group.items
        .map((item) => {
          const current = item.href === "/arithmetic" ? ' aria-current="page"' : "";
          return `<li><a href="${escHtml(item.href)}"${current}>${escHtml(item.label)}</a></li>`;
        })
        .join("");
      return divider + links;
    })
    .join("");

  const drawerSections = navGroups
    .map(
      (group) =>
        `<section aria-labelledby="rv-menu-${escHtml(group.id)}">` +
        `<h2 id="rv-menu-${escHtml(group.id)}" class="section-label">${escHtml(group.label)}</h2>` +
        `<ul>${group.items
          .map(
            (item) =>
              `<li><a href="${escHtml(item.href)}"${item.href === "/arithmetic" ? ' aria-current="page"' : ""}>` +
              `<strong>${escHtml(item.label)}</strong>` +
              (item.description ? `<span>${escHtml(item.description)}</span>` : "") +
              `</a></li>`
          )
          .join("")}</ul></section>`
    )
    .join("");

  return (
    `<header class="site-header">` +
    `<div class="site-header-bar">` +
    `<a href="/" aria-label="${escHtml(site.name)} homepage" class="site-brand">${brandGlyph}<span>${escHtml(site.name)}</span></a>` +
    `<nav aria-label="Primary" class="site-nav"><ul>${desktopNavItems}</ul></nav>` +
    `</div>` +
    `<details class="rv-menu-details">` +
    `<summary class="site-menu-toggle rv-menu-summary" aria-label="Toggle site menu">` +
    `<span class="rv-menu-open"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>Menu</span></span>` +
    `<span class="rv-menu-close"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span>Close</span></span>` +
    `</summary>` +
    `<nav aria-label="Primary menu" class="site-menu"><div class="site-menu-inner">${drawerSections}</div></nav>` +
    `</details>` +
    `</header>`
  );
}

function renderSiteFooter(): string {
  const navCols = navGroups
    .map(
      (group) =>
        `<div><p class="section-label">${escHtml(group.label)}</p><ul>` +
        group.items.map((item) => `<li><a href="${escHtml(item.href)}">${escHtml(item.label)}</a></li>`).join("") +
        `</ul></div>`
    )
    .join("");

  const machineCol = footerLinks
    .map((item) => `<li><a href="${escHtml(item.href)}">${escHtml(item.label)}</a></li>`)
    .join("");

  return (
    `<footer class="site-footer"><div class="site-footer-inner">` +
    `<div class="site-footer-lead"><p class="site-footer-name">${escHtml(site.name)}</p><p class="site-footer-tagline">${escHtml(site.tagline)}</p></div>` +
    `<nav aria-label="Footer" class="site-footer-nav">${navCols}</nav>` +
    `<nav aria-label="Machine-readable endpoints" class="site-footer-machine"><p class="section-label">Machine-readable</p><ul>${machineCol}</ul></nav>` +
    `<p class="site-footer-colophon">&copy; 2026 ${escHtml(site.author.name)}. ${escHtml(site.name)} publishes a seven-paper mathematical foundation, an RS2 physical witness, complete TOE, quantum measurement and SPC-2 consciousness web editions, and research results with explicit domains.</p>` +
    `</div></footer>`
  );
}

function groupChaptersByPart(chapters: PaperVChapter[]): Array<{ name: string; items: PaperVChapter[] }> {
  const map = new Map<string, PaperVChapter[]>();
  for (const ch of chapters) {
    const group = ch.partGroup || "Chapters";
    if (!map.has(group)) map.set(group, []);
    map.get(group)!.push(ch);
  }
  return [...map.entries()].map(([name, items]) => ({ name, items }));
}

function renderGroupedToc(chapters: PaperVChapter[], activeSlug: string): string {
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

function renderDocument(opts: {
  pageTitle: string;
  description: string;
  canonicalPath: string;
  edition: CatalogEntry;
  ldJson: string;
  articleHtml: string;
}): string {
  const { pageTitle, description, canonicalPath, edition, ldJson, articleHtml } = opts;
  const fullTitle = `${pageTitle} · ${site.name}`;
  const canonicalUrl = `${site.url}${canonicalPath}`;
  const pdfFullUrl = `${site.url}${edition.pdf}`;

  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${escHtml(fullTitle)}</title>`,
    `<meta name="description" content="${escHtml(description)}">`,
    `<link rel="canonical" href="${escHtml(canonicalUrl)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:title" content="${escHtml(pageTitle)}">`,
    `<meta property="og:description" content="${escHtml(description)}">`,
    `<meta property="og:url" content="${escHtml(canonicalUrl)}">`,
    `<meta property="og:image" content="${escHtml(arithmeticPreview.url)}">`,
    `<meta property="og:image:width" content="${arithmeticPreview.width}">`,
    `<meta property="og:image:height" content="${arithmeticPreview.height}">`,
    `<meta name="keywords" content="${escHtml((edition.keywords ?? []).join(", "))}">`,
    `<meta name="citation_title" content="${escHtml(edition.title)}">`,
    `<meta name="citation_author" content="${escHtml(edition.author)}">`,
    edition.doi ? `<meta name="citation_doi" content="${escHtml(edition.doi)}">` : "",
    `<meta name="citation_pdf_url" content="${escHtml(pdfFullUrl)}">`,
    `<meta name="citation_publication_date" content="${escHtml(edition.date)}">`,
    '<link rel="preload" href="/fonts/v1/ibm-plex-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="anonymous">',
    '<link rel="preload" href="/fonts/v1/source-serif-4-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin="anonymous">',
    '<link rel="stylesheet" href="/styles/katex.min.css">',
    '<link rel="stylesheet" href="/styles/research-v.css">',
    `<script type="application/ld+json">${ldJson}</script>`,
    "</head>",
    "<body>",
    '<a href="#main" class="skip-link">Skip to content</a>',
    '<div class="site-atmosphere" aria-hidden="true"></div>',
    renderSiteHeader(),
    `<main id="main" class="rv-main">${articleHtml}</main>`,
    renderSiteFooter(),
    "</body>",
    "</html>",
  ]
    .filter(Boolean)
    .join("\n");
}

function renderEditionFooter(edition: CatalogEntry, pageStart?: number, chapter?: string): string {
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
  let chapters: PaperVChapter[];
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
      ldJson,
      articleHtml,
    });
    return new Response(html, {
      status: 200,
      headers: buildSecurityHeaders(ldJson, "public, max-age=0, s-maxage=300, stale-while-revalidate=86400"),
    });
  }

  const gzPath = path.join(EDITION_DIR, `${ch.slug}.html.gz`);
  // Read only the compact, build-verified asset before committing a cacheable
  // response. A missing or truncated chapter must still lead to the right PDF.
  let compressed: Buffer;
  try {
    compressed = await fs.promises.readFile(gzPath);
    if (compressed.length !== ch.htmlGzBytes) return unavailable(edition, pageStart);
  } catch {
    return unavailable(edition, pageStart);
  }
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
    ldJson,
    articleHtml,
  });

  const [prefix, suffix] = html.split(fragmentHtml);
  async function* streamChapter() {
    yield Buffer.from(prefix);
    const unzip = zlib.createGunzip();
    try {
      unzip.end(compressed);
      yield* unzip;
    } finally {
      unzip.destroy();
    }
    yield Buffer.from(suffix);
  }
  const body = Readable.toWeb(Readable.from(streamChapter(), { objectMode: false }));
  return new Response(body as ReadableStream<Uint8Array>, {
    status: 200,
    headers: buildSecurityHeaders(ldJson, "public, max-age=0, s-maxage=86400, stale-while-revalidate=3600"),
  });
}
