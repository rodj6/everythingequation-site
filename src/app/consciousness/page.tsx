import PaperIntegrationFeature from '@/components/paper-integration-feature';
import PhilosophicalClarification from "@/components/philosophical-clarification";
import clarifications from "@content/consciousness/clarifications.json";
import RelationalAwarenessFeature from '@/components/relational-awareness-feature';
import AlignmentFeature from '@/components/alignment-feature';
import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import DevelopmentFeature from '@/components/development-feature';
import AgencyFeature from '@/components/agency-feature';
import ConsciousnessProgramme from "@/components/consciousness-programme";
import ConsciousnessMinds from "@/components/consciousness-minds";
import { getConsciousnessEditorial, listConsciousnessGuides } from "@/lib/consciousness";
import { consciousnessPublication as publication } from "@/config/consciousness";
import { site } from "@/config/site";
export const dynamic = "force-static";
export const metadata: Metadata = {title:"Consciousness: SPC-2 and the Source-to-Experience Problem",description:"From awareness to a lived world. Explore Shadow Theory’s laws of perspective, phenomenal structure and experiential continuity, and inspect the full programme of boundaries, learned interfaces, identified realizations, bounded reflective agency, AI alignment, continuity and relational appearance.",alternates:{canonical:"/consciousness"},openGraph:{title:"Consciousness. From awareness to a lived world.",url:"/consciousness",images:["/publications/consciousness/social.png"]}};
export default function ConsciousnessOverview() {
  const overview = getConsciousnessEditorial().overview; const guides = listConsciousnessGuides();
  return <article className="c-overview">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Article",headline:overview.title,description:overview.description,url:`${site.url}/consciousness`,author:{"@type":"Person",name:"Jeremy Rodgers"},about:{"@type":"Book",name:publication.title,identifier:publication.doiUrl},isPartOf:{"@type":"WebSite",url:site.url}})}}/>
    <header className="c-hero landing-hero"><p className="c-eyebrow"><span className="c-status-dot"/> Shadow Theory / Consciousness / SPC-2</p><h1>Consciousness.</h1><p className="c-hero-line">From awareness<br className="c-mobile-break"/> to a <em>lived world.</em></p><div className="c-hero-bottom"><p className="c-hero-description">What makes a physical organization a perspective?<br className="c-desktop-break"/> Shadow Theory proposes that organization shapes the manifestation of awareness. SPC-2 gives that proposal explicit laws.</p><span className="c-edition">FOURTEEN PUBLICATIONS<br/>ONE RESEARCH PROGRAMME</span></div>
      <div id="fundamental-awareness-clarification" className="c-fundamental-intro" dangerouslySetInnerHTML={{__html:clarifications.intro.html}}/>
      <div className="c-actions"><Link className="c-button c-button-primary" href="/consciousness/research">Explore the complete programme <span>↗</span></Link><a className="c-button" href="#explore">Explore the model <span>↓</span></a><a className="c-text-link" href={publication.doiUrl}>Publication / DOI ↗</a></div><p className="c-status">Philosophy, constitutive laws, boundary diagnostics, learning, realization, reflective agency, AI alignment, continuity and relational appearance.</p>
    </header>
    <PhilosophicalClarification statement="primary"/>
    <PhilosophicalClarification statement="experience"/>
    <PaperIntegrationFeature/>
    <RelationalAwarenessFeature/>
    <AlignmentFeature/>
    <div className="c-development-note"><p className="c-eyebrow">The full model</p><h2>From the unsplit to a perspective within the readout.</h2><p>The consciousness account sits within the complete architecture: unconditioned ground, unsplit unity, complementary source and readout, and recursive differentiation. The quality provisionally called awareness is attributed to the ground itself and does not first originate at the unsplit. At the level of the unsplit there is no separate subject reflecting on itself; a localized perspective belongs to differentiated organization.</p><Link href="/articles/full-shadow-model">Read the complete architecture →</Link></div>
    <ConsciousnessMinds/>
    <div className="c-edition-strip"><span>One foundational monograph</span><span>Seven investigations + six companion works</span><span>Complete mathematics & arguments</span><Link href="/consciousness/monograph">The foundation ↗</Link></div>
    <ConsciousnessProgramme/>
    <AgencyFeature/>
    <DevelopmentFeature/>
    <div className="c-explore-layout" id="explore" style={{timelineScope:overview.sections.map((_,index)=>`--model-${index+1}`).join(", ")} as CSSProperties}><aside className="c-overview-nav"><p className="c-eyebrow">Inside the model</p><nav aria-label="Overview sections"><a href="#what-shadow-theory-holds-fundamental">What is held fundamental</a><a href="#experiencing-and-interpretation">Experiencing and interpretation</a><a href="#a0-clarification">Dated A0 clarification</a><ol>{overview.sections.map((section,index)=><li key={section.id} style={{animationTimeline:`--model-${index+1}`} as CSSProperties}><a href={`#${section.id}`}><span>{String(index+1).padStart(2,"0")}</span>{section.title}</a></li>)}</ol></nav><Link href="/consciousness/glossary">Glossary ↗</Link><Link href="/consciousness/faq">Questions & answers ↗</Link></aside><div className="c-editorial-body">{overview.sections.map((section,index)=><section id={section.id} key={section.id} style={{viewTimelineName:`--model-${index+1}`} as CSSProperties}><p className="c-section-number">{String(index+1).padStart(2,"0")} / THE MODEL</p><h2>{section.title}</h2><div dangerouslySetInnerHTML={{__html:section.html}}/></section>)}</div></div>
    <section className="c-guides-preview"><div className="c-section-heading"><div><p className="c-eyebrow">Eight ways into the argument</p><h2>Follow your question.</h2></div><Link href="/consciousness/guides">All explanatory guides ↗</Link></div><div className="c-guide-grid">{guides.map((guide,index)=><Link key={guide.slug} href={`/consciousness/guides/${guide.slug}`}><span className="c-eyebrow">GUIDE {String(index+1).padStart(2,"0")}</span><h3>{guide.title}</h3><p>{guide.description}</p><span className="c-guide-arrow" aria-hidden="true">↗</span></Link>)}</div></section>
    <footer className="c-publication-footer"><p className="c-eyebrow">The revised publication</p><h2>{publication.title}</h2><p>Jeremy Rodgers · Independent Researcher · Revised edition · 28 October 2026</p><div className="c-actions"><Link className="c-button c-button-primary" href="/consciousness/monograph">Read the full work ↗</Link><a className="c-button" href={publication.pdfUrl}>Download PDF ↗</a><a className="c-text-link" href={publication.doiUrl}>doi:{publication.doi}</a></div><p className="c-history-note">{publication.versionNote}</p></footer>
  </article>;
}
