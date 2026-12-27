import SourceLiftFeature from '@/components/source-lift-feature';
import {spectralEditions,spectralHub,gravityEditions,gravityHub} from '@/config/paper-integrations';
import {sourcePapers,paperUrl} from '@/lib/source-readout';
import SealedLeakyFeature from '@/components/sealed-leaky-feature';
import type { Metadata } from "next";
import Link from "next/link";
import { loadPapers } from "@/lib/registry";
import { PaperCard } from "@/components/cards";
import Face from "@/components/face";
import RiemannHypothesisFeature from "@/components/riemann-hypothesis-feature";
import NewReadingEditionFeatures from "@/components/new-reading-edition-features";
import { ads4Edition } from "@/config/new-reading-editions";
import { paperVCoverage } from "@/lib/arithmetic-publications";

export const dynamic = "force-static";

/** How many slides stand side by side on a rail: a single row where the number allows, threes otherwise. */
const railOf = (count: number) => (count === 4 ? 4 : Math.min(3, count));

export const metadata: Metadata = {
  title: "Papers",
  description:
    "Read the papers, proofs and original publications in quantum measurement, source and readout, gravity, number theory and Shadow Theory.",
  alternates: { canonical: "/papers" },
};

export default async function PapersPage() {
  const papers = (await loadPapers()).filter((p) => p.status === "public");
  const canonical = papers
    .filter((p) => p.category === "canonical")
    .sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
  const quantum = papers.filter((p) => p.researchProgramme === "quantum-measurement");
  const consciousness = papers.filter((p) => p.researchProgramme === "consciousness");
  const editions = papers.filter((p) => p.editionDomain);
  const paperVArchive = papers.find((p) => p.slug === "common-arithmetic-integers");
  const editionDomains = [...new Set(editions.map((p) => p.editionDomain))];
  const branch = papers.filter((p) => p.category === "branch" && !p.researchProgramme && !p.editionDomain);
  const superseded = papers.filter((p) => p.category === "superseded");
  const historical = papers.filter((p) => p.category === "historical");

  return (
    <div className="space-y-16">
      <header className="landing-hero max-w-3xl">
        <p className="section-label">Papers</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">Paper index</h1>
        <p className="mt-4 text-lg leading-relaxed text-mute">
          Read the mathematics by subject or follow a paper back to its original publication.
          The seven canonical papers establish the source–readout framework. Independent
          mathematics and historical editions retain their own publication records.
        </p>
      </header>
      <section aria-labelledby="edition-heading">
        <Link href="/arithmetic" className="mb-6 block text-glow hover:underline">{paperVCoverage.uncompiledCount === 0 ? "Featured programme · The Arithmetic Behind the Shadows (Complete six-paper programme: Flagship VI & Papers I–V live) →" : "Featured programme · The Arithmetic Behind the Shadows (Flagship VI & Papers I–IV live; Paper V main body & archives live) →"}</Link>
        <h2 id="edition-heading" className="text-2xl font-bold tracking-tight">Research editions</h2>
        <div className="slide-rails mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-2">
          {editionDomains.map(domain => (
            <div key={domain} className={`slide-rail slide-rail-${railOf(editions.filter(p => p.editionDomain === domain).length)}`}>
              <h3 className="section-label">{domain}</h3>
              {domain === "Arithmetic geometry" && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-glow">
                  <Link href="/arithmetic/observatory" className="hover:underline">Arithmetic Observatory →</Link>
                  <a href="/arithmetic/absolute-shtuka" className="hover:underline">The Absolute Shtuka · interactive exhibition →</a>
                  <Link href="/arithmetic/two-geometries" className="hover:underline">Research from Signs →</Link>
                </div>
              )}
              {domain === "Reflective mathematics" && (
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-glow">
                  <Link href="/reflective" className="hover:underline">Programme and experiments →</Link>
                </div>
              )}
              <ul className="mt-3 divide-y divide-edge border-y border-edge">
                {editions.filter(p => p.editionDomain === domain).map(p => (
                  <li key={p.slug} className="py-4">
                    <Link className="font-semibold leading-snug text-glow hover:text-glow-strong" href={p.webUrl!}>{p.displayTitle}</Link>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{p.role}</p>
                    <Link className="mt-2 inline-block text-sm text-mute underline underline-offset-4 hover:text-fg" href={'/papers/' + p.slug}>{p.doi ? 'Publication and DOI' : 'Publication record and downloads'}</Link>
                    <Face href={p.webUrl!} className="slide" />
                  </li>
                ))}
                {domain === "Arithmetic geometry" && paperVArchive && !editions.some((e) => e.slug === paperVArchive.slug) && (
                  <li key={paperVArchive.slug} className="py-4">
                    <Link className="font-semibold leading-snug text-glow hover:text-glow-strong" href={'/research/' + paperVArchive.slug}>{paperVArchive.displayTitle}</Link>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{paperVArchive.role}</p>
                    <Link className="mt-2 inline-block text-sm text-mute underline underline-offset-4 hover:text-fg" href={'/papers/' + paperVArchive.slug}>Zenodo DOI, PDF and ZIP archives</Link>
                    <Face href={'/research/' + paperVArchive.slug} className="slide" />
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <NewReadingEditionFeatures />
      <RiemannHypothesisFeature />
      <SourceLiftFeature/>
      <section aria-labelledby="source-readout-heading" className="card-surface p-6">
        <p className="section-label">Mathematical foundations and constructive development</p>
        <h2 id="source-readout-heading" className="mt-2 text-2xl font-bold">Source and readout</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-mute">Complete technical articles for the seven foundational papers and five constructive studies, with three technical companions. Follow definitions, equations, proofs and references directly on site.</p>
        <Link href="/source-readout" className="mt-4 inline-block text-glow">Explore the complete programme →</Link>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">{sourcePapers().filter(p=>p.series==='constructive'&&!p.parentId).map(p=><li key={p.id}><Link className="text-glow" href={paperUrl(p)}>{p.title} →</Link></li>)}</ul>
        <h3 className="mt-6 text-lg font-semibold"><Link href={spectralHub}>CSCF and spectral carriers →</Link></h3>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">{spectralEditions.filter(p=>p.id!=='transport-projective').map(p=><li key={p.id}><Link className="text-glow" href={p.url}>{p.title} →</Link></li>)}</ul>
        <h3 className="mt-6 text-lg font-semibold"><Link href={gravityHub}>Gravity and holography →</Link></h3>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {gravityEditions.map(p=><li key={p.id}><Link className="text-glow" href={p.url}>{p.title} →</Link></li>)}
          <li><Link className="text-glow" href={ads4Edition.route}>{ads4Edition.title} →</Link></li>
        </ul>
      </section>
      <SealedLeakyFeature />

      <section aria-labelledby="quantum-heading">
        <p className="section-label">September and October 2026</p>
        <h2 id="quantum-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Quantum Measurement &amp; Born Rule</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-mute">The monograph and its companions develop the measurement programme. Later studies test its assumptions on preparation, equilibrium, dynamics and retained records.</p>
        <Link href="/quantum-measurement" className="mt-4 inline-block text-sm font-medium text-glow hover:text-glow-strong">Programme overview and reading paths →</Link>
        <div className="mt-6 grid gap-4 md:grid-cols-3">{quantum.map((paper) => <PaperCard key={paper.slug} paper={paper} />)}</div>
      </section>

      <section aria-label="The monograph">
        <Link
          href="/monograph"
          className="card-surface card-surface-hover block px-6 py-5"
        >
          <p className="section-label">The TOE monograph · a separate publication</p>
          <p className="mt-2 font-semibold text-fg">
            A Source-to-Readout Architecture for a Theory of Everything · Version 1.0
          </p>
          <p className="mt-1 text-sm text-mute">
            The complete web edition (18 chapters, two appendices, bibliography) lives at{" "}
            <span className="font-mono text-glow">/monograph</span>, with the citable
            record on Zenodo (doi:10.5281/zenodo.21366204).
          </p>
        </Link>
      </section>

      <section aria-labelledby="consciousness-heading">
        <p className="section-label">September–October 2026 · {consciousness.length} publications · SPC-2</p>
        <h2 id="consciousness-heading" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Shadow Theory and Consciousness</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-mute">The complete monograph, relational boundaries, learned interfaces, binary realizations, conscious scaffolding, bounded agency, and Reflective Alignment and AI Consciousness. Read the philosophical arguments, mathematics, proofs and research programmes directly on the site.</p>
        <Link href="/consciousness" className="mt-4 inline-block text-sm font-medium text-glow hover:text-glow-strong">Programme overview and reading paths →</Link>
        <div className="mt-6 grid gap-4 md:grid-cols-2">{consciousness.map((paper) => <PaperCard key={paper.slug} paper={paper} />)}</div>
      </section>

      <section aria-labelledby="canonical-heading">
        <h2 id="canonical-heading" className="text-2xl font-bold tracking-tight">
          Canonical sequence
        </h2>
        <p className="mt-1 text-sm text-mute">
          Papers 1–7 · read in order · Papers 1–6 build the source–readout mathematics;
          Paper 7 is the physical witness in Randall–Sundrum gravity.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {canonical.map((p) => (
            <PaperCard key={p.slug} paper={p} />
          ))}
        </div>
      </section>

      {branch.length > 0 ? (
        <section aria-labelledby="branch-heading">
          <h2 id="branch-heading" className="text-2xl font-bold tracking-tight">
            Branch papers
          </h2>
          <p className="mt-1 text-sm text-mute">
            Branch results downstream of the canonical sequence, each published as its
            own record with declared assumptions, methods, results, and research domain.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {branch.map((p) => (
              <PaperCard key={p.slug} paper={p} />
            ))}
          </div>
        </section>
      ) : null}

      {superseded.length > 0 ? (
        <section aria-labelledby="superseded-heading">
          <h2 id="superseded-heading" className="text-2xl font-bold tracking-tight">
            Superseded canonical versions
          </h2>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-mute">
            The June 2026 six-paper canonical stack, replaced on 2026-07-15 by the
            current seven-paper sequence. These records remain published on Zenodo as
            part of the programme's publication history, but they are no longer current
            authority and their architecture is not carried forward.
          </p>
          <ul className="strung mt-6 divide-y divide-edge overflow-hidden rounded-xl border border-edge">
            {superseded.map((p) => (
              <li key={p.slug}>
                <a
                  href={`/papers/${p.slug}`}
                  className="flex flex-col gap-1 px-5 py-4 transition hover:bg-raised sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="text-sm leading-snug text-fg/90">{p.displayTitle}</span>
                  <span className="shrink-0 font-mono text-xs text-faint">
                    {p.doi ? `DOI ${p.doi}` : p.zenodoId ? `Zenodo ${p.zenodoId}` : ""}
                  </span>
                  <Face href={`/papers/${p.slug}`} />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="historical-heading">
        <h2 id="historical-heading" className="text-2xl font-bold tracking-tight">
          Historical archive
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-mute">
          {historical.length} records from the earlier programme era. These remain
          publicly available on Zenodo, but they are historical background and branch
          development traces. Where they conflict with Papers 1–7, the canonical
          sequence controls.
        </p>
        <ul className="strung mt-6 divide-y divide-edge overflow-hidden rounded-xl border border-edge">
          {historical.map((p) => (
            <li key={p.slug}>
              <a
                href={`/papers/${p.slug}`}
                className="flex flex-col gap-1 px-5 py-4 transition hover:bg-raised sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm leading-snug text-fg/90">
                  {p.displayTitle}
                </span>
                <span className="shrink-0 font-mono text-xs text-faint">
                  {p.doi ? `DOI ${p.doi}` : p.zenodoId ? `Zenodo ${p.zenodoId}` : ""}
                </span>
                <Face href={`/papers/${p.slug}`} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
