/**
 * Shared shell for the two monographs that are streamed by a Route Handler.
 *
 * Their chapters are too many and too large to prerender: a deployment has a
 * fixed route budget and one chapter can exceed 5 MB of mathematics. Each
 * chapter is stored as a compact gzip fragment and written straight into the
 * response between a document head and a footer.
 */
import fs from "node:fs";
import zlib from "node:zlib";
import { Readable } from "node:stream";
import { createHash } from "node:crypto";
import { site } from "@/config/site";
import { footerLinks, groupedNavigation } from "@/config/navigation";
import { browserHeaders, contentSecurityPolicy } from "../../scripts/security-policy.mjs";

export interface StreamedChapter {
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

export interface StreamedEdition {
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

export interface DocumentPreview { url: string; width: number; height: number }

const navGroups = groupedNavigation();

export function escHtml(value: string): string {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function buildSecurityHeaders(ldJson: string, cacheControl: string): Headers {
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

export function renderSiteHeader(section: string): string {
  const brandGlyph =
    '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">' +
    '<rect x="9.5" y="9.5" width="14" height="14" rx="3" stroke="hsl(var(--brass))" stroke-width="1.25" opacity="0.5"/>' +
    '<rect x="6" y="6" width="14" height="14" rx="3" stroke="hsl(var(--brass))" stroke-width="1.25" opacity="0.85"/>' +
    '<rect x="2.5" y="2.5" width="14" height="14" rx="3" fill="hsl(var(--surface-raised))" stroke="hsl(var(--foreground))" stroke-width="1.25"/>' +
    "</svg>";

  // The same drawers as src/components/header.tsx: native popovers, which need no script.
  const desktopNavItems = navGroups
    .map((group) => {
      const links = group.items
        .map((item) => {
          const current = item.href === section ? ' aria-current="page"' : "";
          return `<li><a href="${escHtml(item.href)}"${current}>${escHtml(item.label)}</a></li>`;
        })
        .join("");
      const here = group.items.find((item) => item.href === section);
      return (
        `<li class="site-nav-group"${here ? ' data-here=""' : ""}>` +
        `<button type="button" popovertarget="nav-${escHtml(group.id)}">${escHtml(group.label)}${here ? ` <span>${escHtml(here.label)}</span>` : ""}</button>` +
        `<ul id="nav-${escHtml(group.id)}" popover="auto" class="site-nav-panel" aria-label="${escHtml(group.label)}">${links}</ul></li>`
      );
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
              `<li><a href="${escHtml(item.href)}"${item.href === section ? ' aria-current="page"' : ""}>` +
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
    `<nav aria-label="Primary" class="site-nav"><ul class="site-nav-groups">${desktopNavItems}</ul></nav>` +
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

export function renderSiteFooter(): string {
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

export function renderDocument(opts: {
  pageTitle: string;
  description: string;
  canonicalPath: string;
  edition: StreamedEdition;
  preview: DocumentPreview;
  /** The navigation entry this edition belongs to. */
  section: string;
  ldJson: string;
  articleHtml: string;
}): string {
  const { pageTitle, description, canonicalPath, edition, preview, section, ldJson, articleHtml } = opts;
  const fullTitle = `${pageTitle} · ${site.name}`;
  const canonicalUrl = `${site.url}${canonicalPath}`;
  const pdfFullUrl = `${site.url}${edition.pdf}`;

  return [
    "<!DOCTYPE html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<style media="(prefers-reduced-motion: no-preference)">@view-transition { navigation: auto; }</style>',
    `<title>${escHtml(fullTitle)}</title>`,
    `<meta name="description" content="${escHtml(description)}">`,
    `<link rel="canonical" href="${escHtml(canonicalUrl)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:title" content="${escHtml(pageTitle)}">`,
    `<meta property="og:description" content="${escHtml(description)}">`,
    `<meta property="og:url" content="${escHtml(canonicalUrl)}">`,
    `<meta property="og:image" content="${escHtml(preview.url)}">`,
    `<meta property="og:image:width" content="${preview.width}">`,
    `<meta property="og:image:height" content="${preview.height}">`,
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
    renderSiteHeader(section),
    `<main id="main" class="rv-main">${articleHtml}</main>`,
    renderSiteFooter(),
    "</body>",
    "</html>",
  ]
    .filter(Boolean)
    .join("\n");
}

/** Read one compiled fragment. The manifest size guards against a truncated asset.
 *  The route supplies the path, so that the build traces only its own edition. */
export async function readFragment(file: string, chapter: StreamedChapter): Promise<Buffer | null> {
  try {
    const compressed = await fs.promises.readFile(file);
    return compressed.length === chapter.htmlGzBytes ? compressed : null;
  } catch {
    return null;
  }
}

/** The chapter is expanded as it is sent, never buffered as a whole. */
export function streamFragment(prefix: string, compressed: Buffer, suffix: string): ReadableStream<Uint8Array> {
  async function* chunks() {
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
  return Readable.toWeb(Readable.from(chunks(), { objectMode: false })) as ReadableStream<Uint8Array>;
}
