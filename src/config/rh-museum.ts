/**
 * Riemann Hypothesis Museum: release identity.
 *
 * Every page of the museum reads the paper's title, version, date, page count,
 * DOI, status wording, credits and PDF availability from here, and this file
 * reads them from one manifest: `rh-museum.release.json`. To publish a new
 * manuscript, edit that manifest and run
 *
 *   npm run convert:rh-museum -- <manuscript-folder>
 *
 * which regenerates the reader, the proof map and every theorem reference.
 * Fields left empty in the manifest are hidden; the site never prints "TBD".
 */
import release from "./rh-museum.release.json";
import manuscript from "@/generated/rh-museum/manuscript.json";

const route = "/riemann-hypothesis";
const paper = release.paper;
const has = (value: string | null | undefined): value is string => typeof value === "string" && value.trim().length > 0;

function longDate(iso: string) {
  if (!has(iso)) return "";
  const [year, month, day] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${day} ${months[month - 1]} ${year}`;
}

export const rhMuseum = {
  route,
  name: "The Riemann Hypothesis Museum",
  shortName: "RH Museum",
  tagline: "The most famous problem in mathematics is solved. Come and see why it is true.",
  description:
    "A museum of the Riemann Hypothesis: play with the zeros that make the primes, walk the critical line, and follow the proof found by Levent Alpöge with Claude, step by step, in plain words and in precise mathematics.",
  artwork: {
    title: release.credits.artworkTitle,
    credit: release.credits.artworkCredit,
    src: "/rh-museum/v1/the-critical-ridge.webp",
    srcSmall: "/rh-museum/v1/the-critical-ridge-960.webp",
    width: 1838,
    height: 856,
    alt: "A granite ridge at night, carved in relief like a monument. From left to right: Euler, Riemann, Hardy and Alpöge as portrait heads, and Claude as a sunburst cut into the same stone at the same scale. A thin cyan line runs up the rock between Riemann and Hardy: the critical line, with zeros marked on it.",
  },
  paper: {
    title: paper.title,
    manuscriptTitle: manuscript.title,
    description: paper.description,
    author: paper.author,
    version: has(paper.version) ? paper.version : "",
    date: has(paper.date) ? paper.date : "",
    dateLabel: longDate(paper.date),
    pages: typeof paper.pages === "number" ? paper.pages : manuscript.pages,
    doi: has(paper.doi) ? paper.doi : "",
    doiUrl: has(paper.doi) ? `https://doi.org/${paper.doi}` : "",
    /** "resolved", "unverified" or "not-live": the result of the last read-only check of the public DOI. */
    doiResolution: paper.doiResolution,
    doiCheckedOn: has(paper.doiCheckedOn) ? paper.doiCheckedOn : "",
    doiCheckedLabel: longDate(paper.doiCheckedOn),
    doiLive: paper.doiResolution === "resolved",
    /** The companion URL printed on the title page of the manuscript. */
    companionUrl: paper.companionUrl,
    printedDoi: manuscript.printedDoi,
    printedCompanion: manuscript.printedCompanion,
    pdfSha256: manuscript.pdfSha256,
    pdfFile: paper.pdfFile,
    sourceFolder: paper.sourceFolder,
    status: paper.status,
    statusLabel: paper.statusLabel,
    statusSentence: paper.statusSentence,
    underReview: paper.status === "under-review",
    pdfOffered: paper.pdfOffered === true,
    pdfUrl: paper.pdfOffered === true ? `/publications/rh-museum/${paper.pdfFile}` : "",
    readerRoute: `${route}/reader`,
    sourceSha256: manuscript.sourceSha256,
    counts: manuscript.counts,
    sourceLines: manuscript.sourceLines,
  },
  formal: {
    ...release.formalProof,
    announcedLabel: longDate(release.formalProof.announced),
    certifiedLabel: longDate(release.formalProof.certified),
    shorterProofLabel: longDate(release.formalProof.shorterProofReleased),
  },
  credits: release.credits,
  sources: release.sources,
  archive: release.archive,
} as const;

export type RhMuseum = typeof rhMuseum;

/** One-line identity of the written account, with empty fields left out. */
export function paperIdentityLine() {
  const p = rhMuseum.paper;
  return [p.author, has(p.version) ? `Version ${p.version}` : "", p.dateLabel, `${p.pages} pages`, p.statusLabel, has(p.doi) ? `DOI ${p.doi}` : ""].filter(Boolean).join(" · ");
}

/** The sentence that goes beside every DOI link: whether the public record has been seen to resolve. */
export function doiStatusSentence() {
  const p = rhMuseum.paper;
  if (!has(p.doi)) return "";
  if (p.doiLive) return `The DOI resolved to the public record when it was last checked${p.doiCheckedLabel ? ` (${p.doiCheckedLabel})` : ""}.`;
  return `This is the identifier printed on the title page of version ${p.version}. Its public record had not been seen to resolve when this edition was built${p.doiCheckedLabel ? ` (checked ${p.doiCheckedLabel})` : ""}, so the link may not open until the deposit is published. The PDF offered here is the local copy of version ${p.version}.`;
}
