/**
 * THE ABSOLUTE SHTUKA: one exhibition, read from one file.
 *
 * content/exhibitions/absolute-shtuka/index.html is the author's finished exhibition. The route at
 * /arithmetic/absolute-shtuka sends that file unchanged. Everything here (the HTML edition, the source
 * list, the manifest, llms.txt and the graph) is read out of the same file at build time, so there is
 * no second copy of the mathematics to drift. Bring in a new build with scripts/absolute-shtuka.mjs.
 */
import fs from "node:fs"
import path from "node:path"
import katex from "katex"
import edition from "@content/exhibitions/absolute-shtuka/edition.json"
import { site } from "@/config/site"
import { arithmeticProgramme } from "@/lib/arithmetic-publications"

export const shtukaPath = "/arithmetic/absolute-shtuka"
export const shtukaText = shtukaPath + "/mathematics"
export const shtukaSources = shtukaText + "/sources"
export const shtukaTitle = "The Absolute Shtuka — The Object Revealed"
export const shtukaPreview = { url: "/absolute-shtuka/preview.jpg", width: 1200, height: 630, alt: "The Absolute Shtuka — The Object Revealed. A conceptual instrument of brass rings around a luminous assembly, in a dark chamber." }
/** The search phrases the exhibition answers. Its own text supplies every claim. */
export const shtukaKeywords = ["the absolute shtuka", "absolute shtuka", "absolute shtukas over Spec ℤ", "absolute arithmetic geometry", "Jeremy Rodgers absolute shtuka candidate", "arithmetic geometry", "measured geometry", "marked extension", "integral images", "prime returns"]

type Section = { id: string; vol: string; num: number; head: string; body: string; subs: [string, string][]; r: number; n: number; group: string; lead: string; warning: string; refs: number[] }
export type Source = { id: number; paper: string; doi: string; ref: string; page: number; topic: string; url: string; section: string; title: string; reader: string; pdf: string; pdfPage: number; publisherUrl?: string }
type Layer = { name: string; symbol: string; short: string; title: string; text: string; eq: string; insight: string; read: string; refs: number[] }
type Work = { paper: string; title: string; doi: string; url: string; pdf: string; pages: number; publisherUrl?: string }
type Record_ = {
  titles: Record<string, string>; provenance: Source[]; supplemental: Source[]; reference_work: Record<string, Work>
  guide: { layers: Layer[]; journey: Layer[]; groups: [string, string, string][]; map: { title: string; text: string; entries: [string, string][]; refs: number[] }[]; extras: Record<string, number[]> }
  parts: Section[]; logs: Record<string, string>
}

const html = fs.readFileSync(path.join(process.cwd(), "content/exhibitions/absolute-shtuka/index.html"), "utf8")
const door = fs.readFileSync(path.join(process.cwd(), "content/exhibitions/absolute-shtuka/entrance.html"), "utf8")
const only = (pattern: RegExp, name: string, page = html) => {
  const found = [...page.matchAll(pattern)]
  if (found.length !== 1) throw Error("Review the Absolute Shtuka shell: " + name)
  return found[0][1]
}
const record: Record_ = JSON.parse(only(/<script id="record" type="application\/json">([\s\S]*?)<\/script>/g, "record"))
const { wording, experiments, count } = edition
if (record.parts.length !== count.sections || record.provenance.length !== count.concordance || record.supplemental.length !== count.further) throw Error("Incomplete Absolute Shtuka record")

export { experiments, wording }
export const guide = record.guide
export const sources: Source[] = [...record.provenance, ...record.supplemental]
export const works = Object.values(record.reference_work).reverse()

/** Sentences of the exhibition's own page, for the pages and descriptions around it. */
export const shell = {
  description: decode(only(/<meta name="description" content="([^"]+)">/g, "description")),
  invitation: decode(only(/<p>([^<]+)<\/p>/g, "invitation", door)),
  introduction: decode(only(/<p class="desc">([^<]+)<\/p>/g, "introduction")),
  /** The formula as it stands in the exhibition, assembled from its own parts. */
  formula: [...only(/<div class="formula"[^>]*>([\s\S]*?)<\/div>/g, "formula").matchAll(/data-m="([^"]*)"/g)].map(m => decode(m[1])).join(" "),
  settled: { title: decode(only(/<div class="focusBand"><div><h3>([^<]+)<\/h3>/g, "conclusion title")), text: decode(only(/<div class="focusBand"><div><h3>[^<]+<\/h3><p>([^<]+)<\/p>/g, "conclusion")) },
  conventions: { title: decode(only(/<div class="boundary"><span class="tag">([^<]+)<\/span>/g, "conventions title")), text: decode(only(/<div class="boundary"><span class="tag">[^<]+<\/span><p>([^<]+)<\/p>/g, "conventions")) },
  experiments: chapter("experiments"), mathematics: chapter("mathematics"), sources: chapter("sources"),
}
if (shtukaTitle + " | " + site.author.name !== decode(only(/<title>([^<]+)<\/title>/g, "title"))) throw Error("The exhibition title has changed")

function chapter(id: string) {
  const head = new RegExp('<section id="' + id + '" class="chapter">\\s*<div class="eyebrow">[\\s\\S]*?</div>\\s*<div class="chapterHead"><h2>([^<]+)</h2><p>([^<]+)</p>').exec(html)
  if (!head) throw Error("Review the Absolute Shtuka shell: " + id)
  return { title: decode(head[1]), text: decode(head[2]) }
}
function decode(text: string) {
  return text.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&#39;", "'").replaceAll("&nbsp;", "\u00a0").replaceAll("&amp;", "&")
}
const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")

/** The same rendering call as the exhibition. An expression that cannot be set stops the build. */
export const tex = (source: string, display = false) => katex.renderToString(source, { displayMode: display, trust: false, strict: "ignore", throwOnError: true })
/** Text with $…$ mathematics, as the exhibition writes its leads, notes and warnings. */
export const prose = (text: string) => text.split(/(\$[^$]*\$)/g).map((part, i) => i % 2 ? tex(part.slice(1, -1)) : escape(part)).join("")
/** Rendered section text. Headings move down one level, as they do in the exhibition's reader. */
const body = (source: string) => source
  .replace(/<span class="math (display|inline)">([\s\S]*?)<\/span>/g, (_, kind, text) => '<span class="math ' + kind + '">' + tex(decode(text), kind === "display") + "</span>")
  .replace(/<h3/g, "<h4").replace(/<\/h3>/g, "</h4>").replace(/<h2/g, "<h3").replace(/<\/h2>/g, "</h3>")

/** Links to this site's own readers stay on this site. The address after the domain is unchanged. */
export const local = (url: string) => url.replace(/^https:\/\/www\.everythingequation\.com(?=\/)/, "")
export const readerUrl = (id: string) => shtukaPath + "#read/" + id
export const recordUrl = (vol: string) => shtukaText + "/" + vol
export const sectionUrl = (id: string) => recordUrl(id.split("-")[0]) + "#" + id
export const sourceUrl = (id: number) => shtukaSources + "#source-" + id
export const plainHeading = (head: string) => decode(head.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()

const names = wording.name as Record<string, string>
const corrections = wording.correction as Record<string, { text: string; section: string; label: string }>
const status = (vol: string) => vol === "spec" ? wording.status.specification : vol === "v1" ? wording.status.earlier : wording.status.investigation

/** The seventeen records in the exhibition's order: the specification, fifteen investigations, the earlier notation. */
export const records = Object.entries(record.titles).map(([id, title]) => {
  const parts = record.parts.filter(part => part.vol === id)
  if (!parts.length || !names[id]) throw Error("Missing Absolute Shtuka record " + id)
  return {
    id, title, name: names[id], status: status(id), url: recordUrl(id), log: record.logs[id] as string | undefined, correction: corrections[id],
    sections: parts.map(part => ({ id: part.id, title: plainHeading(part.head), head: part.head, lead: part.lead, warning: part.warning, refs: [...new Set(part.refs.concat(guide.extras[part.id] ?? []))], subs: part.subs })),
  }
})
export const sectionBody = (id: string) => body(record.parts.find(part => part.id === id)!.body)
export const sectionName = (id: string) => {
  const own = records.find(r => id.startsWith(r.id + "-"))!
  return own.name + " · " + own.sections.find(s => s.id === id)!.title
}
/** The sections that cite a source location. */
export const usage = (id: number) => records.flatMap(r => r.sections.filter(s => s.refs.includes(id)).map(s => s.id))

/** The guide to the arrows, from the exhibition's page. Its buttons become ordinary links to the same places. */
export const arrows = [...only(/<div class="arrowGuide">([\s\S]*?)<div class="focusBand">/g, "arrows").matchAll(/<details>\s*<summary>([^<]+)<\/summary>([\s\S]*?)<\/details>/g)].map(([, title, text]) => ({
  title: decode(title),
  html: text
    .replace(/<(span|div)((?: class="[^"]*")?(?: aria-label="[^"]*")?) data-m="([^"]*)"><\/\1>/g, (_, tag, rest, source) => "<" + tag + rest + ">" + tex(decode(source)) + "</" + tag + ">")
    .replace(/<button class="textbtn" data-read="([^"]+)">([^<]*)<\/button>/g, (_, id, label) => '<a href="' + sectionUrl(id) + '">' + label + "</a>")
    .replace(/<button class="textbtn" data-labjump="\d">([^<]*)<\/button>/g, (_, label) => '<a href="' + shtukaPath + '#experiments">' + label + "</a>")
    .replace(/<button class="textbtn" data-refs="([^"]+)">([^<]*)<\/button>/g, (_, ids: string, label) => "<span>" + label + ids.split(",").map(id => ' <a href="' + sourceUrl(+id) + '" aria-label="Source ' + id + '">' + id + "</a>").join("") + "</span>"),
}))
export const arrowsTitle = decode(only(/<div class="arrowIntro"><div><span class="meta">[^<]+<\/span><h3>([^<]+)<\/h3>/g, "arrows title"))
if (arrows.length !== 3 || arrows.some(item => /<button|data-m|data-read/.test(item.html))) throw Error("Review the guide to the arrows")

const absolute = (href: string) => new URL(href, site.url).href
/** The exhibition is an illustration of the programme. It never counts as a publication. */
export const shtukaSchema = {
  "@type": "CreativeWork", "@id": absolute(shtukaPath) + "#exhibition", name: shtukaTitle, url: absolute(shtukaPath),
  description: shell.description, genre: "Interactive exhibition", inLanguage: "en", isAccessibleForFree: true,
  creator: { "@type": "Person", name: site.author.name }, image: absolute(shtukaPreview.url), keywords: shtukaKeywords,
  isPartOf: { "@id": arithmeticProgramme["@id"] },
  citation: works.map(work => ({ "@type": "ScholarlyArticle", name: work.title, url: absolute(local(work.url)), sameAs: "https://doi.org/" + work.doi })),
}

export function shtukaManifest() {
  return {
    id: "absolute-shtuka", type: "interactive-exhibit", title: shtukaTitle, author: site.author.name, url: absolute(shtukaPath),
    description: shell.description, programme: absolute("/arithmetic"), graph: absolute("/graph.json"), preview: absolute(shtukaPreview.url),
    text: absolute(shtukaText), sources: absolute(shtukaSources),
    scope: shell.conventions.text, conclusion: shell.settled.text, instrumentKey: wording.key,
    sha256: edition.sha256, count,
    components: guide.layers.map(layer => ({ name: layer.name, title: layer.title, symbolTeX: layer.symbol, formulaTeX: layer.eq, text: layer.text, insight: layer.insight, definition: absolute(sectionUrl(layer.read)) })),
    experiments: experiments.map(item => ({ name: item.name, title: item.title, text: item.text, limits: item.note, url: absolute(shtukaPath) + "#experiments", mathematics: absolute(sectionUrl(item.section)), sources: item.sources })),
    records: records.map(item => ({
      id: item.id, name: item.name, title: item.title, status: item.status, url: absolute(item.url), correction: item.correction && { text: item.correction.text, url: absolute(sectionUrl(item.correction.section)) },
      sections: item.sections.map(s => ({ id: s.id, title: s.title, summary: s.lead, qualification: s.warning || undefined, text: absolute(sectionUrl(s.id)), exhibition: absolute(readerUrl(s.id)), sources: s.refs })),
    })),
    references: sources.map(s => ({ id: s.id, paper: s.paper, title: s.title, location: s.ref, section: s.section, topic: s.topic, page: s.page, url: absolute(local(s.url)), pdf: absolute(local(s.pdf)), doi: s.doi })),
  }
}
