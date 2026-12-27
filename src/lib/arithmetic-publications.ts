import { site } from "@/config/site";
import catalog from "@content/research-editions/catalog.json";
import paperVChapters from "@content/research-editions/common-arithmetic-integers/chapters.json";
import abstracts from "@/app/arithmetic/abstracts.json";
import reflectiveAbstracts from "@/app/reflective/abstracts.json";

export interface ArithmeticPublisher {
  name: "Zenodo" | "Hexagon";
  url: string;
}

export interface ArithmeticCatalogEntry {
  id: string;
  title: string;
  author: string;
  domain: string;
  doi: string | null;
  conceptDoi?: string | null;
  identifier?: string | null;
  publisher?: ArithmeticPublisher;
  recordUrl: string;
  date: string;
  version?: string | null;
  pages: number;
  pdf: string;
  tex: string | null;
  reproducibilityZip?: string | null;
  sha256: string;
  license: string;
  supplement?: string | null;
  headline: string;
  summary: string;
  keywords?: string[];
  credit?: string;
}

export interface ArithmeticPublicationDetails {
  slug: string;
  doi: string | null;
  identifier: string;
  publisher: ArithmeticPublisher;
  recordUrl: string;
  sourceZipUrl: string | null;
  reproducibilityZipUrl: string | null;
}

export const arithmeticProgramme = {
  "@type": "CreativeWorkSeries",
  "@id": site.url + "/arithmetic#programme",
  name: "The Arithmetic Behind the Shadows",
  url: site.url + "/arithmetic",
};

/** Instrument publications are a separate series from the six core papers. */
export const observatoryResearch = catalog.flatMap(p =>
  p.observatory ? [{ ...p, observatory: p.observatory }] : []
)

export const observatorySeries = {
  "@type": "CreativeWorkSeries",
  "@id": site.url + "/arithmetic#observatory-research",
  name: "Arithmetic Observatory Research",
  url: site.url + "/arithmetic#observatory-research",
}

export function observatoryPublication(slug: string) {
  return observatoryResearch.find(entry => entry.id === slug)?.observatory
}

export const arithmeticPreview = {
  url: site.url + "/arithmetic-preview.png",
  width: 1200,
  height: 630,
  alt: arithmeticProgramme.name,
};

/** The Rodgers Programme in Reflective Mathematics is a separate series. */
export const reflectiveProgramme = {
  "@type": "CreativeWorkSeries",
  "@id": site.url + "/reflective#programme",
  name: "The Rodgers Programme in Reflective Mathematics",
  url: site.url + "/reflective",
};

export const reflectivePreview = {
  url: site.url + "/reflective-preview.png",
  width: 1200,
  height: 630,
  alt: reflectiveProgramme.name,
};

export function isReflective(slug: string): slug is keyof typeof reflectiveAbstracts {
  return Object.hasOwn(reflectiveAbstracts, slug);
}

/** The hub and preview image for a paper in either mathematical series. */
export function publicationProgramme(slug: string) {
  return isReflective(slug)
    ? { name: reflectiveProgramme.name, href: "/reflective", preview: reflectivePreview }
    : { name: arithmeticProgramme.name, href: "/arithmetic", preview: arithmeticPreview };
}

function resolvePublisher(entry: ArithmeticCatalogEntry): ArithmeticPublisher {
  if (entry.publisher) return entry.publisher;
  if (entry.recordUrl.includes("hexagon")) {
    return { name: "Hexagon", url: "https://hexagonmath.org" };
  }
  return { name: "Zenodo", url: "https://zenodo.org" };
}

export const paperVIReviewHighlights = [
  {
    label: "Lemma 21.3 (prismatic root descent)",
    detail: "Root-descent extraction on split thickness-one genus-two models.",
    href: "/research/common-integral-images/section-21#lem-rootdescent",
  },
  {
    label: "Theorem 21.2 (integral nodal comparison)",
    detail: "Integral universal-extension comparison with the rigidified frame lattice at nodal primes.",
    href: "/research/common-integral-images/section-21#thm-periodfunctor",
  },
  {
    label: "Theorem E.7(iii) (non-coordinate upper bound)",
    detail: "Upper bound in the (1/12) n^(2/3) log n product-metric tensor-power barrier.",
    href: "/research/common-integral-images/appendix-e#thm-prodshadow",
  },
  {
    label: "Theorem 17.9 (split-2 local principality)",
    detail: "Local principality at split prime 2 in conductor-order quadratic abc and the second-minimum formula.",
    href: "/research/common-integral-images/section-17#thm-conductorabc",
  },
  {
    label: "Proposition 17.10 (annular sieve uniformity)",
    detail: "Uniformity in the annular sieve for simultaneous deep ideal classes and height-scale digit penalties.",
    href: "/research/common-integral-images/section-17#prop-deepdigit",
  },
  {
    label: "Proposition 21.4 (universal-cover derivative at 2)",
    detail: "First-order Tate interpolation and universal-cover derivative step at prime 2.",
    href: "/research/common-integral-images/section-21#prop-divinterp",
  },
  {
    label: "Theorem 13.1 (shared-sample steps)",
    detail: "Shared-sample comparison steps in matched-flattening ternary witness reconstruction.",
    href: "/research/common-integral-images/section-13#thm-matched",
  },
] as const;

export interface PaperVCoverageSummary {
  compiledCount: number;
  totalCount: number;
  uncompiledCount: number;
  uncompiledAppendixCount: number;
  compiledAppendices: string[];
  compiledAppendixSummary: string;
  uncompiledAppendixSummary: string;
  hasFullMainBody: boolean;
  banner: string;
}

function formatEnglishList(items: string[]): string {
  if (items.length <= 1) return items[0] ?? "";
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function formatAppendixRanges(items: string[]): string {
  const nums = items
    .map((label) => {
      const m = /^A(\d+)$/i.exec(label.trim());
      return m ? Number(m[1]) : null;
    })
    .filter((n): n is number => n !== null)
    .sort((a, b) => a - b);
  if (!nums.length) return "";
  const ranges: string[] = [];
  let start = nums[0];
  let end = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] === end + 1) {
      end = nums[i];
    } else {
      ranges.push(start === end ? `A${start}` : `A${start}–A${end}`);
      start = end = nums[i];
    }
  }
  ranges.push(start === end ? `A${start}` : `A${start}–A${end}`);
  return formatEnglishList(ranges);
}

export function describePaperVCoverage(
  chapters: ReadonlyArray<{ slug: string; number?: string; compiled?: boolean }>
): PaperVCoverageSummary {
  const totalCount = chapters.length;
  const compiled = chapters.filter((c) => c.compiled === true);
  const compiledCount = compiled.length;
  const uncompiledCount = totalCount - compiledCount;
  const compiledAppendices = compiled
    .filter((c) => /^appendix-a\d+$/.test(c.slug))
    .map((c) => c.number || c.slug.replace(/^appendix-/, "").toUpperCase());
  const uncompiledAppendices = chapters
    .filter((c) => c.compiled !== true && /^appendix-a\d+$/.test(c.slug))
    .map((c) => c.number || c.slug.replace(/^appendix-/, "").toUpperCase());
  const uncompiledAppendixCount = uncompiledAppendices.length;
  const compiledAppendixSummary = formatAppendixRanges(compiledAppendices);
  const uncompiledAppendixSummary = formatAppendixRanges(uncompiledAppendices);
  const compiledSlugs = new Set(compiled.map((c) => c.slug));
  const hasFullMainBody =
    compiledSlugs.has("abstract") &&
    compiledSlugs.has("contributions") &&
    compiledSlugs.has("references") &&
    Array.from({ length: 40 }, (_, i) => `section-${i + 1}`).every((slug) =>
      compiledSlugs.has(slug)
    );
  const appNoun = compiledAppendices.length <= 4 ? "pilot appendices" : "appendices";
  const banner =
    compiledCount === totalCount
      ? `All ${totalCount} reader units compiled and indexed on site alongside the full 3,480-page PDF, LaTeX source and reproducibility archives.`
      : hasFullMainBody && uncompiledAppendixCount > 0
        ? `${compiledCount} of ${totalCount} reader units compiled and indexed: complete main body (§§1–40), abstract, contributions, references, and ${appNoun} ${compiledAppendixSummary}. The full PDF is available; the other ${uncompiledAppendixCount} appendices (${uncompiledAppendixSummary}) are not yet indexed.`
        : `${compiledCount} of ${totalCount} reader units compiled and indexed on site. The full PDF is available; the remaining ${uncompiledCount} reader units are not yet indexed.`;
  return {
    compiledCount,
    totalCount,
    uncompiledCount,
    uncompiledAppendixCount,
    compiledAppendices,
    compiledAppendixSummary,
    uncompiledAppendixSummary,
    hasFullMainBody,
    banner,
  };
}

export const paperVCoverage = describePaperVCoverage(paperVChapters);

export const paperVArchiveBanner = paperVCoverage.banner;

export function arithmeticPublicationDetails(slug: string): ArithmeticPublicationDetails | undefined {
  if (!Object.hasOwn(abstracts, slug) && !isReflective(slug) && !observatoryPublication(slug)) return;
  const p = (catalog as ArithmeticCatalogEntry[]).find(entry => entry.id === slug);
  if (!p) throw new Error("Missing arithmetic publication data for " + slug);
  const doi = p.doi ?? null;
  const publisher = resolvePublisher(p);
  const identifier = p.identifier ?? doi ?? p.recordUrl;
  const sourceZipUrl = p.tex && p.tex.endsWith(".zip") ? p.tex : null;
  const reproducibilityZipUrl = p.reproducibilityZip ?? null;
  return {
    slug,
    doi,
    identifier,
    publisher,
    recordUrl: p.recordUrl,
    sourceZipUrl,
    reproducibilityZipUrl,
  };
}

/** The feature, article and citation record all describe the same version. */
export function arithmeticPublication(slug: string) {
  const study = observatoryPublication(slug);
  const reflective = isReflective(slug);
  if (!Object.hasOwn(abstracts, slug) && !reflective && !study) return;
  const p = (catalog as ArithmeticCatalogEntry[]).find(entry => entry.id === slug);
  if (!p || !p.keywords || !p.credit) {
    throw new Error("Missing arithmetic publication data for " + slug);
  }
  const details = arithmeticPublicationDetails(slug)!;
  const sameAs = [...(details.doi ? ["https://doi.org/" + details.doi] : []), details.recordUrl];
  const encoding = [
    { "@type": "MediaObject", encodingFormat: "application/pdf", contentUrl: site.url + p.pdf },
    { "@type": "MediaObject", encodingFormat: "text/html", contentUrl: site.url + "/research/" + slug },
    ...(details.sourceZipUrl
      ? [{ "@type": "MediaObject", encodingFormat: "application/zip", name: "LaTeX manuscript source", contentUrl: site.url + details.sourceZipUrl }]
      : []),
    ...(details.reproducibilityZipUrl
      ? [{ "@type": "MediaObject", encodingFormat: "application/zip", name: "Reproducibility archive", contentUrl: site.url + details.reproducibilityZipUrl }]
      : []),
  ];
  return {
    "@type": "ScholarlyArticle",
    "@id": site.url + "/papers/" + slug + "#publication",
    name: p.title,
    headline: p.title,
    author: { "@type": "Person", name: p.author },
    creditText: p.credit,
    genre: "Research preprint",
    publisher: { "@type": "Organization", name: details.publisher.name, url: details.publisher.url },
    datePublished: p.date,
    description: p.summary,
    abstract: study?.abstract ?? (reflective ? reflectiveAbstracts[slug] : abstracts[slug as keyof typeof abstracts]),
    keywords: p.keywords,
    inLanguage: "en",
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    isPartOf: study ? observatorySeries : reflective ? reflectiveProgramme : arithmeticProgramme,
    ...(study ? {isBasedOn: site.url + '/arithmetic/observatory/' + study.instrument, subjectOf: site.url + study.feature} : {}),
    identifier: details.identifier,
    sameAs,
    url: site.url + "/papers/" + slug,
    image: publicationProgramme(slug).preview.url,
    pageStart: 1,
    pageEnd: p.pages,
    encoding,
  };
}
