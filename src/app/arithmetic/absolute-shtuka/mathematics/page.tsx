import type { Metadata } from "next"
import { jsonLdText } from "@/lib/json-ld"
import { site } from "@/config/site"
import {
  arrows, arrowsTitle, experiments, guide, local, plainHeading, prose, records, sectionName, sectionUrl, shell, shtukaKeywords, shtukaPath,
  shtukaPreview, shtukaSchema, shtukaSources, shtukaText, shtukaTitle, sourceUrl, tex, wording, works,
} from "@/lib/absolute-shtuka"
import "./edition.css"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: { absolute: shtukaTitle + ". " + shell.mathematics.title }, description: shell.description, keywords: shtukaKeywords,
  authors: [{ name: site.author.name }], alternates: { canonical: shtukaText },
  openGraph: { type: "website", siteName: site.name, url: shtukaText, title: shtukaTitle, description: shell.description, images: [shtukaPreview] },
  twitter: { card: "summary_large_image", title: shtukaTitle, description: shell.description, images: [shtukaPreview.url] },
}

const Html = ({ as: Tag = "p", text, className }: { as?: "p" | "div"; text: string; className?: string }) =>
  <Tag className={className} dangerouslySetInnerHTML={{ __html: prose(text) }}/>
const Tex = ({ children }: { children: string }) => <div className="sh-eq" dangerouslySetInnerHTML={{ __html: tex(children) }}/>
const Refs = ({ ids }: { ids: number[] }) => <span className="sh-refs">Sources {ids.map(id => <a key={id} href={sourceUrl(id)} aria-label={"Source " + id}>{id}</a>)}</span>

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": site.url + shtukaText, url: site.url + shtukaText, name: shtukaTitle, description: shell.description, about: { "@id": shtukaSchema["@id"] }, primaryImageOfPage: site.url + shtukaPreview.url,
      hasPart: records.map(r => ({ "@type": "WebPage", name: r.name + ": " + r.title, url: site.url + r.url })) },
    shtukaSchema,
    { "@type": "BreadcrumbList", itemListElement: [["Arithmetic programme", "/arithmetic"], [shtukaTitle, shtukaPath], [shell.mathematics.title, shtukaText]].map(([name, href], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + href })) },
  ],
}

export default function Mathematics() {
  return <article className="sh">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdText(schema) }}/>
    <nav className="sh-path" aria-label="Breadcrumb"><a href="/arithmetic">Arithmetic programme</a><span aria-hidden="true">/</span><a href={shtukaPath}>Interactive exhibition</a><span aria-hidden="true">/</span><span>Mathematics</span></nav>
    <header className="sh-hero">
      <div>
        <p className="sh-tag">{site.author.name} · Arithmetic geometry</p>
        <h1>The Absolute Shtuka <em>— The Object Revealed</em></h1>
        <p className="sh-lead">{shell.invitation}</p>
        <p className="sh-go"><a className="btn-lit" href={shtukaPath}>Enter the exhibition →</a><a href="#records">Read a complete record</a><a href={shtukaSources}>Sources</a></p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <a href={shtukaPath} className="sh-window" tabIndex={-1} aria-hidden="true"><img src="/absolute-shtuka/object.webp" width={1200} height={1200} alt=""/></a>
    </header>
    <div className="sh-band">
      <section><h2>{shell.settled.title}</h2><p>{shell.settled.text}</p><p><a href={sectionUrl("r15-9")}>Read the verdict →</a></p></section>
      <section><h2>{shell.conventions.title}</h2><p>{shell.conventions.text}</p></section>
    </div>

    <section className="sh-part" aria-label="Three components">
      <Tex>{shell.formula}</Tex>
      <ol className="sh-layers">{guide.layers.map(layer => <li key={layer.name}>
        <p className="sh-tag"><span dangerouslySetInnerHTML={{ __html: tex(layer.symbol) }}/> · {layer.name}</p>
        <h2>{layer.title}</h2>
        <Html text={layer.text}/><Tex>{layer.eq}</Tex><Html text={layer.insight} className="sh-insight"/>
        <p className="sh-more"><a href={sectionUrl(layer.read)}>Full definition →</a><Refs ids={layer.refs}/></p>
      </li>)}</ol>
      <details className="sh-key"><summary>How to read the illustration</summary>{wording.key.slice(0, 2).map(p => <p key={p}>{p}</p>)}</details>
    </section>

    <section className="sh-part" id="tour"><p className="sh-tag">Guided tour</p>
      <ol className="sh-steps">{guide.journey.map(step => <li key={step.title}>
        <h3>{step.title}</h3><Html text={step.text}/><Tex>{step.eq}</Tex><Html text={step.insight} className="sh-insight"/>
        <p className="sh-more"><a href={sectionUrl(step.read)}>Read the mathematics →</a><Refs ids={step.refs}/></p>
      </li>)}</ol>
    </section>

    <section className="sh-part" id="experiments"><p className="sh-tag">The observatory</p><h2>{shell.experiments.title}</h2><p className="sh-lead">{shell.experiments.text}</p>
      <ol className="sh-steps">{experiments.map(item => <li key={item.name}>
        <p className="sh-tag">{item.name}</p><h3>{item.title}</h3><Html text={item.text}/><Html text={item.note} className="sh-insight"/>
        <p className="sh-more"><a href={shtukaPath + "#experiments"}>Open the experiments →</a><a href={sectionUrl(item.section)}>{sectionName(item.section)}</a><Refs ids={item.sources}/></p>
      </li>)}</ol>
    </section>

    <section className="sh-part" id="mathematics"><p className="sh-tag">Mathematical atlas</p><h2>{shell.mathematics.title}</h2><p className="sh-lead">{shell.mathematics.text}</p>
      <div className="sh-map">{guide.map.map(item => <div key={item.title}><h3>{item.title}</h3><p>{item.text}</p><ul>{item.entries.map(([label, id]) => <li key={label}><a href={sectionUrl(id)}>{label}</a></li>)}</ul><Refs ids={item.refs}/></div>)}</div>
      <h2 className="sh-sub">{arrowsTitle}</h2>
      {arrows.map(item => <details key={item.title} className="sh-arrows"><summary>{item.title}</summary><div dangerouslySetInnerHTML={{ __html: item.html }}/></details>)}
    </section>

    <section className="sh-part" id="records"><h2>Read a complete record</h2>
      <ol className="sh-records">{records.map(r => <li key={r.id}>
        <p className="sh-tag">{r.name}</p><h3><a href={r.url}>{r.title}</a></h3><p className="sh-status">{r.status}</p>
        <ul>{r.sections.map(s => <li key={s.id}><a href={sectionUrl(s.id)}>{plainHeading(s.title)}</a></li>)}</ul>
      </li>)}</ol>
    </section>

    <section className="sh-part" id="sources"><p className="sh-tag">Provenance</p><h2>{shell.sources.title}</h2><p className="sh-lead">{shell.sources.text}</p>
      <ul className="sh-works">{works.map(w => <li key={w.paper}><p className="sh-tag">Paper {w.paper} · {w.pages.toLocaleString("en")} pages</p><a href={local(w.url)}>{w.title}</a> <a href={"https://doi.org/" + w.doi}>{w.doi}</a></li>)}</ul>
      <p className="sh-more"><a href={shtukaSources}>Source locations →</a></p>
    </section>
  </article>
}
