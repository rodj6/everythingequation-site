import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { jsonLdText } from "@/lib/json-ld"
import { site } from "@/config/site"
import {
  local, prose, readerUrl, records, sectionBody, sectionName, sectionUrl, shell, shtukaPath, shtukaPreview, shtukaSchema, shtukaSources,
  shtukaText, shtukaTitle, sources, sourceUrl, usage, wording, works,
} from "@/lib/absolute-shtuka"
import "../edition.css"

export const dynamic = "force-static"
export const dynamicParams = false
export const generateStaticParams = () => [...records.map(r => ({ record: r.id })), { record: "sources" }]
type Props = { params: Promise<{ record: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { record } = await params
  const item = records.find(r => r.id === record)
  const title = item ? item.title + " · " + item.name : shell.sources.title + " · The Absolute Shtuka"
  // The sections' own summaries. One that needs mathematical notation cannot be set in a description.
  let description = item ? item.title + "." : shell.sources.text
  for (const s of item?.sections ?? []) if (!s.lead.includes("$") && (description + " " + s.lead).length < 290) description += " " + s.lead
  const url = shtukaText + "/" + record
  return {
    title, description, authors: [{ name: site.author.name }], alternates: { canonical: url },
    openGraph: { type: "article", siteName: site.name, url, title, description, images: [shtukaPreview], authors: [site.author.name] },
    twitter: { card: "summary_large_image", title, description, images: [shtukaPreview.url] },
  }
}

const Path = ({ children }: { children: string }) => <nav className="sh-path" aria-label="Breadcrumb"><a href="/arithmetic">Arithmetic programme</a><span aria-hidden="true">/</span><a href={shtukaPath}>The Absolute Shtuka</a><span aria-hidden="true">/</span><a href={shtukaText}>Mathematics</a><span aria-hidden="true">/</span><span>{children}</span></nav>
const page = (name: string, url: string, more = {}) => jsonLdText({ "@context": "https://schema.org", "@type": "WebPage", name, url: site.url + url, author: { "@type": "Person", name: site.author.name }, isPartOf: { "@id": shtukaSchema["@id"], "@type": "CreativeWork", name: shtukaTitle, url: site.url + shtukaPath }, ...more })

function Sources() {
  return <article className="sh">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: page(shell.sources.title, shtukaSources, { citation: shtukaSchema.citation }) }}/>
    <Path>Sources</Path>
    <header className="sh-head"><p className="sh-tag">Provenance</p><h1>{shell.sources.title}</h1><p className="sh-lead">{shell.sources.text}</p>
      <p className="sh-go"><a className="btn-lit" href={shtukaPath + "#sources"}>Open the source browser →</a></p></header>
    {works.map(w => <section key={w.paper} className="sh-part" aria-labelledby={"paper-" + w.paper}>
      <p className="sh-tag">Paper {w.paper} · {w.pages.toLocaleString("en")} pages</p><h2 id={"paper-" + w.paper}><a href={local(w.url)}>{w.title}</a></h2>
      <ol className="sh-sources">{sources.filter(s => s.paper === w.paper).map(s => <li key={s.id} id={"source-" + s.id}>
        <p><strong>{s.paper} · {s.ref}</strong><small>p. {s.page} · {s.id > 86 ? "Additional" : "Concordance"} {s.id}</small></p>
        <p>{s.topic}<small>{s.section}</small></p>
        <p className="sh-more"><a href={local(s.url)}>Web edition</a><a href={local(s.pdf)}>PDF p. {s.page}</a><a href={"https://doi.org/" + s.doi}>{s.doi}</a>{s.publisherUrl && <a href={s.publisherUrl}>Hexagon v1</a>}</p>
        <details><summary>Related sections ({usage(s.id).length})</summary><ul>{usage(s.id).map(id => <li key={id}><a href={sectionUrl(id)}>{sectionName(id)}</a></li>)}</ul></details>
      </li>)}</ol>
    </section>)}
  </article>
}

export default async function RecordPage({ params }: Props) {
  const { record } = await params
  if (record === "sources") return <Sources/>
  const at = records.findIndex(r => r.id === record)
  if (at < 0) notFound()
  const item = records[at], before = records[at - 1], after = records[at + 1]
  return <article className="sh sh-reading">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: page(item.name + ": " + item.title, item.url, { creativeWorkStatus: item.status }) }}/>
    <Path>{item.name}</Path>
    <header className="sh-head">
      <p className="sh-tag">{item.name}</p><h1>{item.title}</h1><p className="sh-status">{item.status}</p>
      {item.correction && <p className="sh-warning">{item.correction.text} <a href={sectionUrl(item.correction.section)}>{item.correction.label} →</a></p>}
      <nav aria-label="Sections"><ol className="sh-contents">{item.sections.map(s => <li key={s.id}><a href={"#" + s.id} dangerouslySetInnerHTML={{ __html: s.head }}/></li>)}</ol></nav>
    </header>
    {item.sections.map(s => <section key={s.id} id={s.id} className="sh-section">
      <h2 dangerouslySetInnerHTML={{ __html: s.head }}/>
      <p className="sh-lead" dangerouslySetInnerHTML={{ __html: prose(s.lead) }}/>
      {s.warning && <p className="sh-warning" dangerouslySetInnerHTML={{ __html: prose(s.warning) }}/>}
      {/* The exhibition repeats a later correction above every section of the record it corrects. */}
      {item.correction && !(s.warning.includes("Round XI") && item.id === "r10") && <p className="sh-warning">{item.correction.text} <a href={sectionUrl(item.correction.section)}>{item.correction.label} →</a></p>}
      <div className="sh-text" dangerouslySetInnerHTML={{ __html: sectionBody(s.id) }}/>
      <p className="sh-more"><a href={readerUrl(s.id)}>Open in the exhibition →</a>{s.refs.length > 0 && <span className="sh-refs">Original foundations {s.refs.map(id => <a key={id} href={sourceUrl(id)} aria-label={"Source " + id}>{id}</a>)}</span>}</p>
    </section>)}
    {item.log && <details className="sh-log"><summary>Reproduced finite checks · {item.name}</summary><p>{wording.log}</p><pre>{item.log}</pre></details>}
    <nav className="sh-pager" aria-label="Records">{before ? <a href={before.url} rel="prev">← {before.name}</a> : <a href={shtukaText}>← Mathematics</a>}{after ? <a href={after.url} rel="next">{after.name} →</a> : <a href={shtukaSources}>Sources →</a>}</nav>
  </article>
}
