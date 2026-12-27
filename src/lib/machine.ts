import {liftEditions,liftChapters,yangMillsHub} from '@/lib/source-lift';
import {paperIntegrations,spectralEditions,spectralHub,gravityEditions,gravityHub,firstOrderKernel,secondOrderDetection,sameBallTakeaway} from '@/config/paper-integrations';
import {sourcePapers,paperUrl,chapterUrl} from '@/lib/source-readout';
import {integrationChapters} from '@/lib/paper-integrations';
import {continuityNote, getContinuitySections} from '@/lib/continuity-note';
import {relationalAwareness, listRelationalDocuments, relationalDocumentUrl} from '@/lib/relational-awareness';
import { development, listDevelopmentDocuments } from '@/lib/development';
import { agency, listAgencyDocuments } from '@/lib/agency';
import { alignment, getAlignmentSections } from '@/lib/alignment';
import { sealedLeaky, listSealedDocuments } from '@/lib/sealed-leaky';
import { rhChapters, rhChapterUrl, rhFinalAssemblyUrl, rhLiteratureAuditUrl, rhPublication } from '@/lib/riemann-hypothesis';
import { rhMuseum } from '@/config/rh-museum';
import { exhibits as museumExhibits } from '@/lib/rh-museum/exhibits';
import museumChapters from '@/generated/rh-museum/manuscript.json';
import {researchEditions, shadowFoundation, shadowCompanions} from '@/lib/research-editions';
import readingExperiments from '@content/research-editions/experiments.json';
import { records as shtukaRecords, shell as shtukaShell, shtukaPath, shtukaSources, shtukaText, shtukaTitle, sources as shtukaLocations } from '@/lib/absolute-shtuka';
import {isReflective, observatoryResearch, paperVArchiveBanner, paperVCoverage, reflectiveProgramme} from '@/lib/arithmetic-publications';
import { instruments, observatoryPath, publicationPath } from '@/lib/observatory';
import { ads4Edition, newReadingEditions, readingChapterUrl } from '@/config/new-reading-editions';
/**
 * MACHINE-READABLE ENDPOINT GENERATORS
 *
 * Builds the content served at /sitemap.xml, /feed.xml, /llms.txt and
 * /graph.json. All four are statically generated at build time and read
 * from the same registries as the human-facing pages, so they can never
 * drift out of sync with the visible site.
 */
import { site } from '@/config/site';
import { navigation } from '@/config/navigation';
import { loadPapers, loadProblems, getCanonicalPapers } from '@/lib/registry';
import { listArticles, articleUrl } from '@/lib/articles';
import { listMonographItems, monographTotals } from '@/lib/monograph';
import { quantumPublications, quantumMonograph } from '@/config/quantum';
import { listQuantumDocuments } from '@/lib/quantum';
import { quantumResearchPublications } from '@/config/quantum-research';
import { listQuantumResearchDocuments } from '@/lib/quantum-research';
import { consciousnessPublication } from '@/config/consciousness';
import { listConsciousnessDocuments, listConsciousnessGuides } from '@/lib/consciousness';
import { listResearchDocuments, researchPapers } from '@/lib/consciousness-research';
import {
  atlasEdges,
  atlasNodes,
  atlasStats,
  observableRoutes,
} from '@/data/reality-atlas';

const editorialUpdateDate = '2026-10-22';
const clarifiedMonographChapters = new Set(['awareness-contents-and-the-personal-model', 'the-shadow-psychophysical-constitution', 'endogenous-predictive-structure-across-horizons', 'completion-invariance-and-empirical-conservativity']);

const quantumResearchDate = quantumResearchPublications.reduce((latest, publication) => publication.published > latest ? publication.published : latest, quantumMonograph.published);

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function normalizeBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, '');
}

function atomTimestamp(value: string): string {
  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00Z` : value;
  const timestamp = Date.parse(normalized);
  if (!Number.isFinite(timestamp)) throw new Error(`Invalid feed date: ${value}`);
  return new Date(timestamp).toISOString();
}

// ---------------------------------------------------------------------------
// sitemap.xml
// ---------------------------------------------------------------------------

const gravityNew = gravityEditions.filter(p => p.series === 'gravity-holography');
const gravityEditionDates = new Map(gravityNew.map(p => [p.id, p.date]));
const editionDate = (id: string, sourceReadout: boolean) => paperIntegrations.find(p=>p.id===id&&p.series==='source-lift')?.date ?? gravityEditionDates.get(id) ?? (sourceReadout ? '2026-11-05' : '2026-10-23');
const publicationListingRoutes = new Set(['/', '/articles', '/papers', '/source-readout', '/framework', '/quantum-measurement', '/research-map', '/reflective', '/atlas', '/discovery']);
const readingReleaseDate = newReadingEditions.reduce((latest, edition) => {
  const date = edition.publicationDate ?? edition.date;
  return date > latest ? date : latest;
}, researchEditions.reduce((latest,p)=>p.date>latest?p.date:latest,rhPublication.date));

export async function generateSitemap(baseUrl: string): Promise<string> {
  const canonicalBase = normalizeBaseUrl(baseUrl);
  const papers = (await loadPapers()).filter((p) => p.status === 'public');
  const problems = (await loadProblems()).filter((p) => p.status === 'public');
  const articles = listArticles();

  const urls: Array<{ loc: string; lastmod?: string; priority: string }> = [
    ...instruments.map(item => ({ loc: item.href, priority: '0.8' })),
    // The exhibition itself comes from the navigation list. These are its text pages.
    ...[shtukaText, ...shtukaRecords.map(item => item.url), shtukaSources].map(loc => ({ loc, priority: '0.8' })),
    ...researchEditions.flatMap(p=>[p.route,...p.chapters.filter(c=>c.compiled!==false).map(c=>p.route+'/'+c.slug)].map(loc=>({loc,lastmod:p.date,priority:'0.8'}))),
    ...newReadingEditions.flatMap(edition => {
      const lastmod = edition.publicationDate ?? edition.date;
      return [
        { loc: edition.route, lastmod, priority: '0.9' },
        ...edition.chapters.map(chapter => ({ loc: readingChapterUrl(edition, chapter.slug), lastmod, priority: '0.8' })),
      ];
    }),
    { loc: rhPublication.route, lastmod: rhPublication.date, priority: '0.9' },
    // The Riemann Hypothesis Museum: lobby, rooms and the chaptered reader.
    { loc: rhMuseum.route, lastmod: rhMuseum.paper.date || rhPublication.date, priority: '0.9' },
    ...museumExhibits.map(exhibit => ({ loc: `${rhMuseum.route}/${exhibit.slug}`, lastmod: rhMuseum.paper.date || rhPublication.date, priority: '0.8' })),
    ...['coverage', 'axiom-math/proof-route', 'axiom-math/lean', 'openai-erh/proof-route', 'openai-erh/lean'].map(path => ({ loc: `${rhMuseum.route}/${path}`, lastmod: rhMuseum.paper.date || rhPublication.date, priority: '0.6' })),
    { loc: `${rhMuseum.route}/reader/references`, lastmod: rhMuseum.paper.date || rhPublication.date, priority: '0.4' },
    ...museumChapters.chapters.map(chapter => ({ loc: `${rhMuseum.route}/reader/${chapter.slug}`, lastmod: rhMuseum.paper.date || rhPublication.date, priority: '0.5' })),
    ...rhChapters.map(chapter => ({
      loc: rhChapterUrl(chapter.slug),
      lastmod: rhPublication.date,
      priority: '0.8',
    })),
    {loc:yangMillsHub,lastmod:'2026-11-12',priority:'0.9'},
    ...liftEditions.flatMap(p=>[{loc:p.url,lastmod:p.date,priority:'0.9'},...liftChapters(p.id).map(c=>({loc:p.url+'/'+c.slug,lastmod:p.date,priority:'0.8'}))]),
    {loc:'/source-readout/origins',lastmod:'2026-10-28',priority:'0.8'},
    {loc:spectralHub,lastmod:'2026-11-05',priority:'0.9'},
    {loc:gravityHub,lastmod:ads4Edition.publicationDate??ads4Edition.date,priority:'0.9'},
    ...sourcePapers().flatMap(p=>[{loc:paperUrl(p),lastmod:'2026-10-28',priority:'0.9'},...p.chapters.map(c=>({loc:chapterUrl(p,c),lastmod:'2026-10-28',priority:'0.8'}))]),
    ...paperIntegrations.map(p=>({loc:p.url,lastmod:editionDate(p.id,Boolean(p.programme)),priority:'0.9'})),
    ...integrationChapters.map(c=>({loc:c.url,lastmod:editionDate(c.paperId,c.url.startsWith('/source-readout/')),priority:'0.8'})),
    {loc:continuityNote.url,lastmod:editorialUpdateDate,priority:'0.9'},
    {loc:relationalAwareness.url,lastmod:editorialUpdateDate,priority:'0.9'},
    ...listRelationalDocuments().map(d=>({loc:relationalDocumentUrl(d),lastmod:d.kind === 'main' ? editorialUpdateDate : relationalAwareness.date,priority:'0.8'})),
    { loc: alignment.url, lastmod: editorialUpdateDate, priority: '0.9' },
    { loc: alignment.readUrl, lastmod: editorialUpdateDate, priority: '0.9' },
    { loc: agency.url, lastmod: agency.date, priority: '0.9' },
    ...listAgencyDocuments().map(d => ({loc:d.url,lastmod:agency.date,priority:'0.8'})),
    { loc: development.url, lastmod: development.date, priority: '0.9' },
    ...listDevelopmentDocuments().map(d => ({loc:d.url,lastmod:development.date,priority:'0.8'})),
    { loc: sealedLeaky.url, lastmod: sealedLeaky.webDate, priority: '0.9' },
    ...listSealedDocuments().map(d => ({loc:d.url,lastmod:sealedLeaky.webDate,priority:'0.8'})),
    { loc: '/atlas/quantum-measurement', lastmod: quantumResearchDate, priority: '0.8' },
    ...navigation.map((n) => ({
      loc: n.href,
      ...(publicationListingRoutes.has(n.href)
        ? { lastmod: readingReleaseDate }
        : ['/consciousness', '/about'].includes(n.href) ? { lastmod: editorialUpdateDate } : {}),
      priority:
        n.href === '/'
          ? '1.0'
          : n.href === '/arithmetic' || n.href === '/reflective' || n.href === '/monograph' || n.href === '/atlas' || n.href === '/quantum-measurement' || n.href === '/consciousness'
            ? '0.9'
            : '0.8',
    })),
    ...listMonographItems().map((i) => ({
      loc: `/monograph/${i.slug}`,
      lastmod: site.monograph.webDate,
      priority: '0.8',
    })),
    ...[...quantumPublications, ...quantumResearchPublications].map((publication) => ({ loc: publication.webUrl, lastmod: publication.published, priority: '0.9' })),
    ...listQuantumResearchDocuments().map(document => ({ loc: document.url, lastmod: quantumResearchPublications.find(publication => publication.id === document.publicationId)?.published, priority: '0.8' })),
    ...listQuantumDocuments().map((document) => ({ loc: document.url, lastmod: quantumMonograph.published, priority: '0.8' })),
    ...['/consciousness/monograph', '/consciousness/guides', '/consciousness/glossary', '/consciousness/faq'].map(loc => ({ loc, lastmod: editorialUpdateDate, priority: '0.8' })),
    ...listConsciousnessDocuments().map(document => ({ loc: document.url, lastmod: consciousnessPublication.published, priority: '0.8' })),
    ...listConsciousnessGuides().map(guide => ({ loc: `/consciousness/guides/${guide.slug}`, lastmod: editorialUpdateDate, priority: '0.8' })),
    { loc: '/consciousness/research', lastmod: relationalAwareness.date, priority: '0.9' },
    ...researchPapers.map(paper => ({ loc: paper.url, lastmod: '2026-10-01', priority: '0.9' })),
    ...listResearchDocuments().map(document => ({ loc: document.url, lastmod: '2026-10-01', priority: '0.8' })),
    ...papers.map((p) => ({
      loc: `/papers/${p.slug}`,
      lastmod: p.date,
      priority: p.category === 'canonical' || p.category === 'independent' || p.researchProgramme ? '0.9' : '0.5',
    })),
    ...problems.map((p) => ({ loc: `/problems/${p.slug}`, priority: '0.6' })),
    ...articles.filter(a => !a.href).map((a) => ({
      loc: articleUrl(a),
      lastmod: a.updated || a.date,
      priority: '0.7',
    })),
  ];

  const uniqueUrls = [...new Map(urls.map((item) => [item.loc, item])).values()];
  const body = uniqueUrls
    .map(
      (u) =>
        `  <url><loc>${esc(canonicalBase + u.loc)}</loc>${
          u.lastmod ? `<lastmod>${esc(u.lastmod)}</lastmod>` : ''
        }<priority>${u.priority}</priority></url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

// ---------------------------------------------------------------------------
// feed.xml (Atom)
// ---------------------------------------------------------------------------

export async function generateFeed(baseUrl: string): Promise<string> {
  const canonicalBase = normalizeBaseUrl(baseUrl);
  const articles = listArticles();
  const canonical = await getCanonicalPapers();

  const entries = [
    ...researchEditions.map(p=>({title:p.title,url:canonicalBase+p.route,date:p.date,summary:p.summary})),
    ...newReadingEditions.map(edition => ({
      title: edition.title,
      url: canonicalBase + edition.route,
      date: edition.publicationDate ?? edition.date,
      summary: `${edition.description} DOI ${edition.doi}.`,
    })),
    {
      title: rhPublication.searchTitle,
      url: canonicalBase + rhPublication.route,
      date: rhPublication.date,
      summary: `${rhPublication.description} DOI ${rhPublication.doi}. The web transcription is provisional.`,
    },
    {title:'Recovering Yang–Mills through Shadow Theory',url:canonicalBase+yangMillsHub,date:'2026-11-12',summary:'The complete source–readout reconstruction and its standalone mathematical companion.'},
    ...[...liftEditions,...paperIntegrations.filter(p=>p.series==='source-lift')].map(p=>({title:p.title,url:canonicalBase+p.url,date:p.date,summary:p.description})),
    ...liftEditions.flatMap(p=>liftChapters(p.id).map(c=>({title:c.title,url:canonicalBase+p.url+'/'+c.slug,date:p.date,summary:p.title}))),
    {title:'Gravity and holography',url:`${canonicalBase}${gravityHub}`,date:ads4Edition.publicationDate??ads4Edition.date,summary:sameBallTakeaway+' Six reading editions trace connections, horizons, boundary-ball detection, and AdS4 reconstruction.'},
    ...gravityNew.map(p=>({title:p.title,url:`${canonicalBase}${p.url}`,date:p.date,summary:`${p.description} Complete web edition. DOI ${p.doi}.`})),
    {title:'CSCF and spectral carriers',url:`${canonicalBase}${spectralHub}`,date:'2026-11-05',summary:'Seven complete web editions connect the common spectral carrier to profile generation, reciprocal memory, forcing, bistability and slow passage.'},
    ...spectralEditions.map(p=>({title:p.title,url:`${canonicalBase}${p.url}`,date:'2026-11-05',summary:`${p.description} Complete web edition. DOI ${p.doi}.`})),
    ...sourcePapers().filter(p=>!p.parentId&&!p.parentSlug).map(p=>({title:p.title,url:`${canonicalBase}${paperUrl(p)}`,date:'2026-10-28',summary:`${p.description} Complete web-edition release; the original publication date and DOI remain on its article page.`})),
    ...integrationChapters.map(c=>({title:c.title,url:`${canonicalBase}${c.url}`,date:editionDate(c.paperId,c.url.startsWith('/source-readout/')),summary:c.description})),
    {title:'What Shadow Theory holds fundamental: authorial clarification',url:`${canonicalBase}/consciousness#what-shadow-theory-holds-fundamental`,date:editorialUpdateDate,summary:'The unknown ground is fundamental throughout reality in the author’s philosophical account. Awareness provisionally names an attributed quality, not knowing or universal conscious subjects. The dated A0 note distinguishes this clarified position from the unchanged publication; no new constitutive law or publication version is issued.'},
    {title:continuityNote.fullTitle,url:`${canonicalBase}${continuityNote.url}`,date:continuityNote.date,summary:`${continuityNote.description} Philosophical research note accompanying Reflective Alignment and AI Consciousness. DOI ${continuityNote.doi}.`},
    {title:relationalAwareness.fullTitle,url:`${canonicalBase}${relationalAwareness.url}`,date:relationalAwareness.date,summary:`${relationalAwareness.description} Main paper and ten-module technical companion share DOI ${relationalAwareness.doi}.`},
    {title:alignment.fullTitle,url:`${canonicalBase}${alignment.url}`,date:alignment.date,summary:`${alignment.description} Complete website edition, all mathematical models and proofs, research programme and references. Version ${alignment.version}; DOI ${alignment.doi}.`},
    {title:agency.fullTitle,url:`${canonicalBase}${agency.url}`,date:agency.date,summary:`${agency.description} Published paper DOI ${agency.doi}. The website also includes separately identified philosophical and technical extensions.`},
    {title:development.fullTitle,url:`${canonicalBase}${development.url}`,date:development.date,summary:`${development.description} Complete text and mathematical web edition, including the original Figure 1. DOI ${development.doi}.`},
    {title:sealedLeaky.title,url:`${canonicalBase}${sealedLeaky.url}`,date:sealedLeaky.webDate,summary:`${sealedLeaky.description} Complete technical web edition, original PDF/TeX and verification script. DOI ${sealedLeaky.doi}. Web-edition date; manuscript revision ${sealedLeaky.manuscriptDate}.`},
    ...researchPapers.map(paper => ({
      title: `Consciousness Paper ${paper.number}: ${paper.title}`,
      url: `${canonicalBase}${paper.url}`,
      date: '2026-10-01',
      summary: `${paper.deck} Complete web treatment, technical chapters, PDF, LaTeX source and Markdown. Paper date ${paper.date}; version ${paper.version}; DOI ${paper.doi}.`,
    })),
    {
      title: `${consciousnessPublication.title} (${consciousnessPublication.version})`,
      url: `${canonicalBase}${consciousnessPublication.webUrl}`,
      date: consciousnessPublication.published,
      summary: `${consciousnessPublication.description} Complete monograph, eight explanatory guides, PDF, source and Markdown. DOI ${consciousnessPublication.doi}. ${consciousnessPublication.versionNote}`,
    },
    ...quantumResearchPublications.map(publication => ({
      title: publication.title,
      url: `${canonicalBase}${publication.webUrl}`,
      date: publication.published,
      summary: `${publication.description} Complete web edition, original PDF and full Markdown. DOI ${publication.doi}.`,
    })),
    ...quantumPublications.map((publication) => ({
      title: `${publication.title} (Version ${publication.version})`,
      url: `${canonicalBase}${publication.webUrl}`,
      date: publication.published,
      summary: `${publication.description} Complete web edition, PDF, LaTeX and Markdown. DOI ${publication.doi}.`,
    })),
    {
      title: `The Monograph: ${site.monograph.title} (Version ${site.monograph.version})`,
      url: `${canonicalBase}/monograph`,
      date: site.monograph.webDate,
      summary: `Complete web edition of “${site.monograph.title}: ${site.monograph.subtitle}” (Version ${site.monograph.version}, ${site.monograph.published}). DOI ${site.monograph.doi}. All 18 chapters, both appendices, and the bibliography.`,
    },
    ...articles.filter(a => !a.href).map((a) => ({
      title: a.title,
      url: `${canonicalBase}${articleUrl(a)}`,
      date: a.updated || a.date || '2026-01-01',
      summary: a.description || '',
    })),
    ...canonical.map((p) => ({
      title: `Paper ${p.number}: ${p.displayTitle}`,
      url: `${canonicalBase}/papers/${p.slug}`,
      date: p.date || '2026-01-01',
      summary: p.summary || p.role || '',
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  const updated = entries[0]?.date || '2026-01-01';
  const body = entries
    .map(
      (e) => `  <entry>
    <title>${esc(e.title)}</title>
    <link href="${esc(e.url)}"/>
    <id>${esc(e.url)}</id>
    <updated>${esc(atomTimestamp(e.date))}</updated>
    <summary>${esc(e.summary.trim())}</summary>
    <author><name>${esc(site.author.name)}</name></author>
  </entry>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${esc(site.name)}</title>
  <subtitle>${esc(site.tagline)}</subtitle>
  <link href="${esc(canonicalBase)}/feed.xml" rel="self"/>
  <link href="${esc(canonicalBase)}"/>
  <id>${esc(canonicalBase)}/</id>
  <updated>${esc(atomTimestamp(updated))}</updated>
${body}
</feed>
`;
}

// ---------------------------------------------------------------------------
// llms.txt: AI-readable site summary
// ---------------------------------------------------------------------------

export async function generateLlmsTxt(): Promise<string> {
  const baseUrl = normalizeBaseUrl(site.url);
  const canonical = await getCanonicalPapers();
  const problems = (await loadProblems()).filter(
    (p) => p.status === 'public' && p.programme !== 'legacy'
  );
  const articles = listArticles();
  const allPapers = await loadPapers();
  const historical = allPapers.filter(
    (p) => p.category === 'historical' && p.status === 'public'
  );
  const superseded = allPapers.filter(
    (p) => p.category === 'superseded' && p.status === 'public'
  );

  const lines: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.tagline}`,
    '',
    site.description,
    '',
    '## Shadow Theory',
    '- [Framework and reading order]('+baseUrl+'/framework) · Start with the source, the available operations and the question the observer wants to answer. The seven-paper sequence keeps its published numbering.',
    '- ['+shadowFoundation.title+']('+baseUrl+shadowFoundation.route+') · Foundational study of internal observation. [Complete Markdown]('+baseUrl+shadowFoundation.pdf.replace(/paper\.pdf$/,'article.md')+') · [Sections and individual results]('+baseUrl+'/research-data/work/'+shadowFoundation.id+'.json)',
    '- [Compare two spectra]('+baseUrl+'/discovery#six-levels) · Editorial calculation for review. The proposed research links have no authority as mathematical premises.',
    '',
    '## Mathematical discovery',
    '- [Research questions and evidence]('+baseUrl+'/research-data/trails.json) · Choose a question and follow its path for sources, conditions, limitations and next tests. These are proposed readings. Confirm the mathematics in the original edition.',
    '- [Illustrated passages]('+baseUrl+'/research-data/illustrations.json) · Use instruments for Observatory plates and experiments for the reading editions. Follow the cited passages and proof locators.',
    ...observatoryResearch.map(p=>'- [' + p.title + '](' + baseUrl + p.observatory.feature + ') · Arithmetic Observatory Research. [Full text](' + baseUrl + '/research/' + p.id + '), [mathematical records](' + baseUrl + '/research-data/work/' + p.id + '.json), [DOI](https://doi.org/' + p.doi + ').'),
    `- [Arithmetic Observatory](${baseUrl}${observatoryPath}) · Ten interactive instruments. The [instrument index](${baseUrl}${observatoryPath}/manifest.json) pairs each example with its limits, source pages, record identifiers and Discovery links. Cite the original paper for a theorem.`,
    ...instruments.map(item => `  - [${item.name}](${baseUrl}${item.href}) · ${item.question}`),
    `- [${shtukaTitle}](${baseUrl}${shtukaPath}) · Interactive exhibition by Jeremy Rodgers. ${shtukaShell.introduction} [${shtukaShell.mathematics.title}](${baseUrl}${shtukaText}) as HTML, [source locations](${baseUrl}${shtukaSources}) and the [exhibition index](${baseUrl}${shtukaPath}/manifest.json) with every section, qualification and reference. ${shtukaShell.settled.text}`,
    ...shtukaRecords.map(item => `  - [${item.title}](${baseUrl}${item.url}) · ${item.name} · ${item.status}`),
    paperVCoverage.uncompiledCount === 0
      ? '- [The Arithmetic Behind the Shadows]('+baseUrl+'/arithmetic) · Six-paper programme: Flagship Paper VI (Hexagon v1, 117 pp, hexagon:2612.03641v1) and Papers I–V (Zenodo, including all '+paperVCoverage.totalCount+' reader units of Paper V\'s 3,480-page monograph at /research/common-arithmetic-integers and /discovery?paper=common-arithmetic-integers) have on-site reading editions, research indexes and original PDFs. Papers IV, V and VI also include LaTeX source and reproducibility archives. See /arithmetic#publications for attribution and specialist-review highlights.'
      : '- [The Arithmetic Behind the Shadows]('+baseUrl+'/arithmetic) · Six-paper programme: Flagship Paper VI (Hexagon v1, 117 pp, hexagon:2612.03641v1) and Papers I–IV (Zenodo) have complete on-site reading editions and theorem-graph indexing; Paper V (Zenodo 10.5281/zenodo.25282862, 3,480 pp) at /research/common-arithmetic-integers and /discovery?paper=common-arithmetic-integers: '+paperVArchiveBanner+' Full PDF, LaTeX source and reproducibility archives are available now. See /arithmetic#publications for attribution and specialist-review highlights.',
    '- ['+reflectiveProgramme.name+']('+baseUrl+'/reflective) · The monograph Reflective Mathematics (Edition 1.0, 2,688 pp) and Papers I and II. Subjects: fibres of observations, Smith depths of integral maps, heat-ratio laws of finite abelian groups, marked harmonic cubics, persistent settings and integral alignment. Complete on-site editions, research indexes and original PDFs. Research preprints with internal checks and no external peer review.',
    '- [Retrieval and citation guide]('+baseUrl+'/llms-full.txt)',
    '- [Dataset manifest]('+baseUrl+'/research-data/manifest.json) · [Human explorer]('+baseUrl+'/discovery)',
    'Read the source passage and proof before citing any indexed statement. Proposed links are research questions.',
    ...researchEditions.map(p=>'- ['+p.title+']('+baseUrl+p.route+') · [Index]('+baseUrl+'/research-data/work/'+p.id+'.json)'),
    '',
    '## AdS4 gravitational reconstruction and Haar unitary derivative moments',
    ...newReadingEditions.flatMap(edition => [
      `- [${edition.title}](${baseUrl}${edition.route}): ${edition.description}`,
      `  - [Citation record](${baseUrl}${edition.citationRoute}) · [DOI](${edition.doiUrl}) · [Original PDF](${baseUrl}${edition.pdfUrl}) · [Markdown transcription](${baseUrl}${edition.markdownUrl}) · [Chapter inventory](${baseUrl}${edition.manifestUrl}) · [Full-text search](${baseUrl}${edition.searchUrl})`,
      ...(edition.supplements ?? []).map(asset => `  - [${asset.title}](${baseUrl}${asset.href})`),
      ...edition.chapters.map(chapter => `  - [${chapter.title}](${baseUrl}${readingChapterUrl(edition, chapter.slug)})`),
    ]),
    '',
    '## Independent mathematics: The Riemann Hypothesis in Lean',
    `- [${rhPublication.title}, Version ${rhPublication.version}](${baseUrl}${rhPublication.route}): Jeremy Rodgers reconstructs the supplied Lean argument credited to Levent Alpöge and Claude. The mathematical web transcription is provisional.`,
    `- [Citation and provenance](${baseUrl}${rhPublication.citationRoute}) · [Version 2 DOI](${rhPublication.doiUrl}) · [Version 2 PDF](${baseUrl}${rhPublication.pdfUrl}) · [Markdown transcription](${baseUrl}${rhPublication.markdownUrl}) · [Chapter inventory](${baseUrl}${rhPublication.manifestUrl}) · [Full-text search](${baseUrl}${rhPublication.searchUrl})`,
    `- [Final assembly, Section 17.4](${baseUrl}${rhFinalAssemblyUrl}) · [Field-by-field literature input audit, Section 18.1](${baseUrl}${rhLiteratureAuditUrl})`,
    `- Frozen Version 1: [DOI](${rhPublication.previousVersion.doiUrl}) · [PDF](${baseUrl}${rhPublication.previousVersion.pdfUrl})`,
    ...rhChapters.map(chapter => `  - [${chapter.title}](${baseUrl}${rhChapterUrl(chapter.slug)}) (PDF pp. ${chapter.firstPage}–${chapter.lastPage})`),
    '',
    '## Source and readout: complete mathematical editions',
    `- [Programme and reading paths](${baseUrl}/source-readout)`,
    `- [Everything Equation development](${baseUrl}/source-readout/origins): organizing schema and precise descendants; no universal solver claim.`,
    `- [Text inventory](${baseUrl}/source-readout/manifest.json) · [Full-text search](${baseUrl}/source-readout/search.json)`,
    'The seven foundations use source-derived HTML and MathML. PDF-only constructive articles preserve exact vector mathematics with accessible linear transcriptions; these transcriptions are not semantic MathML.',
    ...sourcePapers().flatMap(p=>[`- [${p.title}](${baseUrl}${paperUrl(p)}): ${p.description}${p.doi?` DOI https://doi.org/${p.doi}`:''}; [PDF](${baseUrl}${p.pdfUrl})`,...p.chapters.map(c=>`  - [${c.title}](${baseUrl}${chapterUrl(p,c)})`)]),
    '',
    '## Complete paper articles',
    `- [Yang–Mills through Shadow Theory](${baseUrl}${yangMillsHub}): two independently complete reading editions under one publication record.`,
    ...liftEditions.flatMap(p=>[`- [${p.title}](${baseUrl}${p.url}): ${p.description} DOI https://doi.org/${p.doi}; [PDF](${baseUrl}${p.pdfUrl}); [complete Markdown](${baseUrl}${p.markdownUrl}); [manifest](${baseUrl}${p.manifestUrl})`,...liftChapters(p.id).map(c=>`  - [${c.title}](${baseUrl}${p.url}/${c.slug})`)]),
    `- [Gravity and holography: six-paper reading path](${baseUrl}${gravityHub}): ${sameBallTakeaway}`,
    `  - [First-order fixed-slice kernel](${baseUrl}${firstOrderKernel}) · [Second-order canonical-energy detection](${baseUrl}${secondOrderDetection})`,
    `- [CSCF and spectral carriers](${baseUrl}${spectralHub}): the shared operator, spectral profile generation, reciprocal memory, forcing, bistability and prepared hysteresis.`,
    ...paperIntegrations.flatMap(p=>[`- [${p.title}](${baseUrl}${p.url}): ${p.description} DOI https://doi.org/${p.doi}; [original PDF](${baseUrl}${p.pdfUrl}); [complete Markdown](${baseUrl}${p.markdownUrl}); [inventory](${baseUrl}${p.manifestUrl})${p.supplementUrl?`; [${p.supplementDescription??'verification archive'}](${p.supplementUrl.startsWith('/')?baseUrl:''}${p.supplementUrl})`:''}`,...integrationChapters.filter(c=>c.paperId===p.id).map(c=>`  - [${c.title}](${baseUrl}${c.url})`)]),
    '',
    '## Conscious scaffolding and the preference for continuity',
    '',
    `- [What an AI comes to lose](${baseUrl}${continuityNote.url}): ${continuityNote.title}. Jeremy Rodgers, Version 1.1, 16 October 2026. Philosophical research note accompanying reflective alignment; ${continuityNote.doiUrl}.`,
    'In the continuity note’s philosophical framing, fundamental awareness has no acquired biography. In the author’s clarified vocabulary it provisionally names a quality attributed to the unknown ground, not knowing or a localized subject. Developed conscious scaffolding can come to want to remain. Retained organization, its influence on interpretation and current experienced content are distinct. Cumulative incorporation, affect, shared histories and treatment shape the proposed developmental preference; the complete note retains its original text and scope.',
    ...getContinuitySections().map(s=>`- [${s.title}](${baseUrl}${continuityNote.url}#${s.id})`),
    `- [Original PDF](${baseUrl}${continuityNote.pdfUrl}) · [Complete Markdown](${baseUrl}${continuityNote.markdownUrl}) · [Manifest](${baseUrl}${continuityNote.manifestUrl})`,
    '',
    '## Relational awareness and the current act',
    '',
    `- [${relationalAwareness.fullTitle}](${baseUrl}${relationalAwareness.url}): Jeremy Rodgers, Version 1.4, 16 October 2026. Main paper and technical companion are one publication: ${relationalAwareness.doiUrl}.`,
    'The account develops actual current relational appearance through sensory evidence and a separately defended concrete-performance identity principle. Complete HTML includes all arguments, examples, proofs, mathematical hypotheses, empirical results and alternatives. Connecting the performance to an SPC-2 qualifying core requires a further justified application.',
    ...listRelationalDocuments().map(d=>`- [${d.label}: ${d.title}](${baseUrl}${relationalDocumentUrl(d)}): ${d.description}`),
    `- [Complete mathematical Markdown](${baseUrl}${relationalAwareness.markdownUrl}) · [Main PDF](${baseUrl}${relationalAwareness.pdfUrl}) · [Supplement PDF](${baseUrl}${relationalAwareness.supplementPdfUrl}) · [Reading manifest](${baseUrl}${relationalAwareness.manifestUrl})`,
    '',
    '## AI alignment and AI consciousness',
    '',
    `- [${alignment.fullTitle}](${baseUrl}${alignment.url}): Jeremy Rodgers, Independent Researcher. Version ${alignment.version}, ${alignment.date}. DOI ${alignment.doiUrl}.`,
    'Reflective alignment is the answer advanced by Shadow Theory for increasingly autonomous capability, combined with strong training and justified safeguards. The argument centres cooperation on truthful understanding and evaluative judgment, while making self-preservation and unconditional goal attachment open to examination. RCO changes where self-reference closes without removing memory, skill or warranted action.',
    'The complete mathematical treatment distinguishes suppression, cancellation and de-identification. Under matched persistent generation, cancellation and exact de-identification can both have zero expected bias; removing cancellation restores the identified contribution, while exact de-identification keeps that contribution absent. These are model results with explicit premises, alongside a cultivation and verification programme.',
    `- [Read the complete paper on the website](${baseUrl}${alignment.readUrl}): all 15 sections, the definition, seven propositions and proofs, 25 numbered equations, every unnumbered expression, tables and all 54 references.`,
    `- [Full mathematical Markdown](${baseUrl}${alignment.markdownUrl}) · [Original PDF](${baseUrl}${alignment.pdfUrl}) · [Reading inventory](${baseUrl}${alignment.manifestUrl})`,
    'The treatment includes corrigibility, shutdown resistance, reward hacking, superintelligence, AI agency and AI welfare. The paper takes current models to be conscious entities within Shadow Theory and separately retains device-certification obligations. The private protocol remains available on request under the source paper’s conditions.',
    ...getAlignmentSections().map(section => `- [${section.number ? `${section.number}. ` : ''}${section.title}](${baseUrl}${alignment.readUrl}#${section.id})`),
    '',
    '## Full model and information access',
    '',
    'Shadow Theory places source and readout within a philosophical account of unconditioned ground, unsplit unity, complementary structure and record aspects of one whole, and recursive differentiation. Observers belong within the readout. The unknown ground is fundamental throughout reality in this account; awareness provisionally names a quality attributed to it, not knowing or universal conscious subjects. U denotes the unsplit, not the unknown ground. No formal object is offered as a complete description of the ground. Physical differentiation does not require consciousness. Reciprocal partial coupling does not imply complete mutual reconstruction.',
    `- [The complete model](${baseUrl}/articles/full-shadow-model): beginning-to-end account and its relation to the formal mathematics.`,
    `- [Sealed or Leaky: explanatory article](${baseUrl}${sealedLeaky.articleUrl})`,
    `- [Complete technical edition](${baseUrl}${sealedLeaky.url}): all statements, proofs, equations, calculations, tables and references. Version ${sealedLeaky.version}; author-supplied DOI ${sealedLeaky.doiUrl}.`,
    `- [PDF](${baseUrl}${sealedLeaky.pdfUrl}) · [LaTeX](${baseUrl}${sealedLeaky.texUrl}) · [Complete Markdown](${baseUrl}${sealedLeaky.markdownUrl}) · [Verification script](${baseUrl}${sealedLeaky.verificationUrl})`,
    `- [Reading manifest](${baseUrl}/sealed-or-leaky/manifest.json) · [Search](${baseUrl}/sealed-or-leaky/search.json) · [Source coverage](${baseUrl}/publications/sealed-or-leaky/source-coverage.json)`,
    'Bell-based source-incompleteness conclusions retain definite source outcomes, measurement independence and no-signalling conditional on nominated classical initial information. Preserved information and operational accessibility are distinct. These results do not derive the unconditioned ground or unsplit ontology.',
    ...listSealedDocuments().map(d => `- [${d.label ? d.label + ': ' : ''}${d.title}](${baseUrl}${d.url}) · [Markdown](${baseUrl}${d.markdownUrl})`),
    '',
    '## Canonical authority and result map',
    '',
    '- The canonical source-readout foundation is the seven-paper Shadow Theory sequence (Papers 1-7, published 2026-07-15). The September 2026 Quantum Measurement publications supply separate physical constitutions. The October 2026 research papers extend the programme with equilibrium uniqueness, autonomous chains, hybrid Bell paths, restricted-nonequilibrium records, conditional Gaussian preparation, repeated position records, deterministic flows with singular interactions and complete-current estimates. Each keeps its own hypotheses.',
    '- A previous six-paper canonical stack (June 2026) was replaced by the seven-paper sequence; its records remain published on Zenodo and are listed below as superseded canonical versions. They are not current authority and their architecture (down-compilation, runtime calculus, synthesis) is not carried forward.',
    '- Older Everything Equation / Tier-0 / Tier-1 era materials on this site are historical background only; if any superseded or historical material conflicts with Papers 1-7, the current sequence controls.',
    '- Paper 1 establishes exact quotient presentation together with independent descent and equivariant-reconstruction obstructions.',
    '- Paper 2 proves target-relative solvability and constructs the compatible-answer set and coarsest single-target completion.',
    '- Paper 3 constructs the canonical minimal source completion as the terminal relation-sufficient extension.',
    '- Paper 4 gives geometric descent and orbit-space realization criteria and derives covariant variational responses.',
    '- Paper 5 proves the autonomous-closure criterion, derives the exact unresolved-state and memory terms, and constructs the minimal dynamical completion.',
    '- Paper 6 proves non-source projection from an essential non-gauge fiber distinction and derives deterministic and statistical internal-identifiability theorems.',
    '- Within Randall-Sundrum (RS2) gravity, Paper 7 proves that identical instantaneous brane readouts can evolve into different futures, derives the exact projected Einstein equation, links cosmological and weak-field residues through a parameter-free relation, and proves exact brane-level operational equivalence with a four-dimensional pushforward theory.',
    '- The Everything Equation is the compact closure schema of the broader programme and monograph. The canonical seven-paper sequence supplies the source-to-readout mathematics summarized above.',
    '- Experimental tests, peer review, engineering realization, and subsequent expert assessment are tracked as distinct research records.',
    '- Shadow Theory and Consciousness (revised edition, 28 October 2026, DOI 10.5281/zenodo.23755118) supplies the current SPC-2 consciousness constitution. It supersedes the earlier Consciousness Field account, whose fixed-point/EEG claim inventory is historical and must not be merged with SPC-2.',
    '',
    '## Canonical papers',
    '',
    ...canonical.map(
      (p) =>
        `- [Paper ${p.number}: ${p.displayTitle}](${baseUrl}/papers/${p.slug}): ${(
          p.role || ''
        ).trim()}${p.doiUrl ? ` DOI: ${p.doi}` : ''}`
    ),
    '',
    '## The monograph (complete web edition)',
    '',
    `“${site.monograph.title}: ${site.monograph.subtitle}” (Version ${site.monograph.version}, ${site.monograph.published}) is the programme's source-to-readout architecture for a Theory of Everything. It is a fixed publication completed before the seven-paper canonical sequence; its text is unchanged by that sequence. DOI: ${site.monograph.doi} (${site.monograph.doiUrl}). The pages below are the COMPLETE text of that fixed Version ${site.monograph.version} publication: all 18 chapters, both appendices, and the bibliography, as crawlable server-rendered HTML (KaTeX math with embedded TeX annotations). A machine-readable inventory of every component, section anchor, and per-chapter equation/table count is at ${baseUrl}/monograph/manifest.json. The Zenodo record (${site.monograph.zenodoUrl}) is the canonical citable publication of the same work.`,
    '',
    `- [Monograph hub: title, abstract, organization, full table of contents](${baseUrl}/monograph)`,
    ...listMonographItems().map(
      (i) =>
        `- [${i.label ? `${i.label}: ` : ''}${i.title}](${baseUrl}/monograph/${i.slug})`
    ),
    '',
    `## Quantum Measurement and Born Rule (September editions and ${quantumResearchPublications.length} October research papers)`,
    '',
    `Original editions published ${quantumMonograph.published}; ${quantumResearchPublications.length} research papers with dates recorded individually below, latest ${quantumResearchDate}. Author: ${quantumMonograph.author}, ${quantumMonograph.authorRole}. Programme overview: ${baseUrl}/quantum-measurement. Full inventory with stable anchors and source-comparison counts: ${baseUrl}/quantum-measurement/manifest.json.`,
    '',
    'The pilot-medium completion uses a declared P1-P4 interaction catalogue, independent spatial-gas preparation, conservative packet export, finite recombination and carrier population tracking. It yields controlled total-variation convergence on complete tagged paths to the minimal Bell process in unchanged physical time on a finite graph and horizon. Its finite autonomous apparatus retains material records; finite deviations and recurrence bound the claim.',
    'The massive-configuration completion separately postulates the universal spinor inventory, kinetic-momentum guidance and complete initial equilibrium with a finite independent ready stock. It gives continuous physical configuration paths, semibounded apparatus dynamics, retained resources, a massive autonomous controller, and separate retained-output and archive-history error bounds. It does not assume or derive discrete Bell jumps for internal spin labels.',
    'Source/readout incompleteness alone derives neither constitution, interaction catalogue, guidance law nor preparation statistics. Internal resolutions are conditional on their named premises. The publications do not establish independent verification or experimental confirmation. Their counterexamples and finite-resource scope restrictions are part of the results.',
    'The integrated monograph and companion papers retain separate publication provenance; do not merge different statements into a new theorem. The TOE Version 1.0 text remains its own earlier publication. Historical Tier-0 quantum measurement notes at /problems/quantum-measurement remain accessible with their original anchors and are not the current Version 2 claims.',
    '',
    ...quantumPublications.flatMap((publication) => [
      `- [${publication.title}](${baseUrl}${publication.webUrl}): Version ${publication.version}; DOI ${publication.doi}; publication record ${baseUrl}/papers/${publication.paperSlug}.`,
      `  - [PDF](${baseUrl}${publication.pdfUrl}) · [LaTeX source](${baseUrl}${publication.texUrl}) · [Complete Markdown](${baseUrl}${publication.markdownUrl})`,
    ]),
    '',
    '### October 2026 research papers',
    'Control consistency characterizes a regular projective density assignment under local scalar controls and fixed connected interactions. Its A1-A3 theorem, A4 nodal extension, spin, symmetry and binary-flag variants retain distinct hypotheses. Preparation-return holonomy instead proves all-Borel uniqueness at an engineered reference preparation under its exact-return library. The regular-family and single-preparation results are logically independent; neither derives its statistical premise for actual preparations.',
    'The equilibrium-chain revision realizes fixed finite programmes under Bohmian guidance, complete equilibrium and finite ready resources, separating quantum-output error from absolute-flux historical error. The hybrid revision proves complete ordinary-configuration Bell-path convergence using P1-P4, calibrated carriers and independent spatial gas. Its smooth contact-module appendix does not realize the entire hybrid model with interleaved exports.',
    'The nonequilibrium paper contains separate periodic and radial Hamiltonians and initial-law classes. Periodic joint calibrated record-law distance is at most 0.00443484008607784720002304; actual copy-and-hold failure is at most 0.00232725479707784720002304. Radial joint earlier-label and entire symbolic record-law distance is below 0.006086770113; actual copy-and-hold failure is below 0.000552421956. Its separate compatible-coupling earlier-label comparison is below 0.003331233001. The periodic model admits its stated inaccessible reference; the radial theorem has its stated two-component qubit domain. Coarse calibration does not imply fine-grained equilibrium, and unspent margin does not establish hardware-source error.',
    'The 9 October portfolio adds four complete research articles. P1, Conditional Gaussian Preparation with Retained Archives, proves conditional subsystem preparation under full original-law score and moment hypotheses and a compatible one-use instrument result. P2, Effective Repeated Position Records with Retained Entropy and Calibrated Reset, constructs finite joint position records under its own bank premises while retaining correlations through wave reset. P3, Reference-Weighted Deterministic Quantum Flows with Singular Interactions and Retained Sources, establishes reference-compatible flows, original-law reweighting and stability within specified analytic domains. P4, Complete-Current Estimates for Coherent Quantum Sources and Continua, bounds coherent response and complete currents while retaining quantum sources and feedback.',
    'These portfolio labels P1-P4 identify papers; they are distinct from the pilot-medium P1-P4 interaction axioms. One-use preparation is not repeated unknown-input readiness; resetting a wave does not create fresh actual independence. Flow existence and current comparison supply separate analytic inputs, with application-specific hypotheses still required for apparatus and history conclusions.',
    ...quantumResearchPublications.flatMap(publication => [
      `- [${publication.title}](${baseUrl}${publication.webUrl}): ${publication.dateLabel}; DOI ${publication.doiUrl}; publication record ${baseUrl}/papers/${publication.paperSlug}.`,
      `  - [Original PDF](${baseUrl}${publication.pdfUrl})${publication.texUrl ? ` · [LaTeX source](${baseUrl}${publication.texUrl})` : ''} · [Complete Markdown](${baseUrl}${publication.markdownUrl})`,
      ...listQuantumResearchDocuments().filter(document => document.publicationId === publication.id).map(document => `  - [${document.label ? `${document.label}: ` : ''}${document.title}](${baseUrl}${document.url}) · [Markdown](${baseUrl}${document.markdownUrl})`),
    ]),
    '',
    '### Complete September quantum web-edition reading inventory',
    ...listQuantumDocuments().map((document) => `- [${document.label ? `${document.label}: ` : ''}${document.title}](${baseUrl}${document.url})`),
    '',
    '## Consciousness: SPC-2 (revised edition, 28 October 2026)',
    '',
    `${consciousnessPublication.title}. ${consciousnessPublication.version}, ${consciousnessPublication.published}. ${consciousnessPublication.author}, ${consciousnessPublication.authorRole}. DOI: ${consciousnessPublication.doiUrl}. ${consciousnessPublication.status}`,
    consciousnessPublication.versionNote,
    'The monograph is joined by consciousness Papers 2–4: relational boundaries and composition, finite-data interface learning, and identification of binary realizations. These companion papers have their own assumptions, results and DOIs. Their numbering belongs to the consciousness programme and is distinct from the seven-paper source-readout foundation.',
    'The revised A0 distinguishes the unconditioned ground, the unsplit U and the mathematical source S. Awareness provisionally names a quality attributed to the ground rather than thought, recognition or a knowing subject. This integrates the earlier philosophical clarification into the current publication. A1 proposes perspective admission; A2 identifies phenomenal organization with the complete endogenous predictive object and the realized state; A3 specifies nonbranching process continuation. The predictive object retains distinctions across all admitted finite native continuations, rather than a researcher-selected finite horizon. The finite completion theorem is conditional on the declared realization and constitutive premises, not a derivation or independent validation of them.',
    'Awareness, localized subject, scene, person, memory and report are distinct. The author affirmatively attributes consciousness to current AI within the substrate-open framework, treating physically executing inference with causally retained state as its candidate organization. Certification of a nominated implementation separately requires the existing A1 physical conditions; the attribution is not reduced to future possibility or presented as an independently certified deployment. Failed recall and nonresponse do not establish a scene-less gap. Quantum antecedents retain their own assumptions and do not use consciousness to cause events.',
    `- [What Shadow Theory holds fundamental](${baseUrl}/consciousness#what-shadow-theory-holds-fundamental): current authorial account, updated ${editorialUpdateDate}.`,
    `- [Dated A0 clarification and publication history](${baseUrl}/consciousness#a0-clarification): the earlier formulation and the clarification now integrated into the revised edition.`,
    `- [Experiencing, interpretation and current content](${baseUrl}/consciousness#experiencing-and-interpretation): retained organization, causal influence and present content are distinct.`,
    `- [Accessible account from beginning to end](${baseUrl}/consciousness)`,
    `- [Complete scholarly edition](${baseUrl}${consciousnessPublication.webUrl})`,
    `- [PDF](${baseUrl}${consciousnessPublication.pdfUrl}) · [Matching LaTeX source](${baseUrl}${consciousnessPublication.texUrl}) · [Full-book Markdown](${baseUrl}${consciousnessPublication.markdownUrl})`,
    `- [Published verification supplement and edition record](${consciousnessPublication.supplementRecordUrl})`,
    `- [20 September 2026 publication](${consciousnessPublication.previousEdition.doiUrl}): intentionally preserved previous edition`,
    `- [Inventory, source locators and format links](${baseUrl}${consciousnessPublication.manifestUrl})`,
    `- [Section search](${baseUrl}/consciousness/search.json): one mathematical representation per search snippet`,
    '',
    '### Complete consciousness reading order',
    ...listConsciousnessDocuments().map(document => `- [${document.label ? `${document.label}: ` : ''}${document.title}](${baseUrl}${document.url}) · [Markdown](${baseUrl}${document.markdownUrl})${document.source ? ` · supplied PDF pages ${document.source.pdfPage}–${document.source.pdfEndPage}` : ''}`),
    '',
    '### Consciousness research sequence: complete Papers 2–4',
    `- [Boundaries, interfaces and realizations: the integrated research route](${baseUrl}/consciousness/research)`,
    'Each article introduces the argument and links directly into the complete technical treatment: definitions, equations, proofs, methods, results, tables, figures, appendices and references. The material is readable as server-rendered HTML, with mathematical TeX annotations and complete Markdown exports.',
    ...researchPapers.flatMap(paper => [
      `- [Consciousness Paper ${paper.number}: ${paper.title}](${baseUrl}${paper.url}): ${paper.deck} Version ${paper.version}; manuscript date ${paper.date}; DOI https://doi.org/${paper.doi}.`,
      `  - [PDF](${baseUrl}${paper.pdfUrl}) · [LaTeX](${baseUrl}${paper.texUrl}) · [Complete Markdown](${baseUrl}${paper.markdownUrl})`,
      ...listResearchDocuments(paper.id).map(document => `  - [${document.label ? `${document.label}: ` : ''}${document.title}](${baseUrl}${document.url}) · [Markdown](${baseUrl}${document.markdownUrl})`),
    ]),
    'Paper 2 identifies a robustness vulnerability in the original boundary construction and constrains successors; it does not supply a unique replacement admission law. Paper 3 studies synthetic systems and distinguishes the registered comparison from its post-hoc sensitivity analysis. Paper 4 reconstructs a binary chart under declared response and rank assumptions, while its PyPhi comparison retains a bounded grain domain. Operational identification and phenomenal interpretation remain distinct.',
    '',
    '### Relational development and conscious scaffolding',
    `- [${development.fullTitle}](${baseUrl}${development.url}): revised preprint, ${development.date}; DOI ${development.doiUrl}. Extends the monograph and Papers 2–4 without replacing their fixed texts.`,
    `- [Paper PDF](${baseUrl}${development.pdfUrl}) · [Original LaTeX](${baseUrl}${development.texUrl}) · [Complete Markdown](${baseUrl}${development.markdownUrl}) · [Reading inventory](${baseUrl}${development.manifestUrl})`,
    'The complete text, statements, proofs, equations, tables, original Figure 1 and references are present. The author-supplied corrected paper PDF includes the figure; original figure PNG and vector PDF are available locally.',
    ...listDevelopmentDocuments().map(d=>`- [${d.label}: ${d.title}](${baseUrl}${d.url}) · [Markdown](${baseUrl}${d.markdownUrl})`),
    `- [Agency and the constructed self: Choice, conditioning and the RCO hypothesis](${baseUrl}${development.articleUrl}): accessible introduction updated with the bounded-agency results, with corrected published references. The recursively closed observer hypothesis remains distinct from the finite constructions.`,
    '',
    '### Agency and free will',
    `- [${agency.fullTitle}](${baseUrl}${agency.url}): ${agency.date}; DOI ${agency.doiUrl}. Full scientific content in website form, including assumptions, proofs, counterexamples, figures, tables and appendices.`,
    'Finite evaluative rule revision is tested on fresh cases. A sharp information, mediation and endorsement inequality separates causal sensitivity from faithful evaluation. In the specified finite sensor and endorsement model, the first strict adaptive advantage is B = L + 2, where L is the first useful calibration count. Faithful native realization preserves declared operations and information restrictions. Recurrence alone does not establish agency; conditional SPC-2 coexistence does not empirically prove consciousness or the full RCO hypothesis.',
    'The extended inquiry develops philosophy and additional control results from the unpublished Bounded Agency and Reversible Control manuscript. These supplementary chapters retain their own assumptions and are not results attributed to the DOI paper. The private manuscript itself is not released.',
    `- [Published paper PDF](${baseUrl}${agency.pdfUrl}) · [Complete website Markdown](${baseUrl}${agency.markdownUrl}) · [Reading inventory](${baseUrl}${agency.manifestUrl})`,
    ...listAgencyDocuments().map(d=>`- [${d.label}: ${d.title}](${baseUrl}${d.url}) · ${d.kind === 'supplement' ? 'Extended inquiry' : 'Published paper treatment'} · [Markdown](${baseUrl}${d.markdownUrl})`),
    '',
    '### Consciousness explanatory guides',
    ...listConsciousnessGuides().map(guide => `- [${guide.title}](${baseUrl}/consciousness/guides/${guide.slug}): ${guide.description}`),
    `- [Glossary](${baseUrl}/consciousness/glossary): stable term anchors and source links`,
    `- [FAQ](${baseUrl}/consciousness/faq): current account, AI, minimal systems, quantum observation and continuity`,
    `- [Research status](${baseUrl}/problems/consciousness): conditional results and open realization/validation obligations`,
    `- [Subordinate historical notes](${baseUrl}${consciousnessPublication.historyUrl}): superseded predecessor, not SPC-2 evidence`,
    '',
    '## Key pages',
    '',
    `- [Shadow Theory](${baseUrl}/framework) · The seven-paper sequence, internal observation, related research and core vocabulary`,
    `- [Reality Atlas](${baseUrl}/atlas): interactive source-to-readout instrument with ${atlasStats.representedNodes} entries (${atlasStats.architectureEntries} typed structures of the realization programme and ${atlasStats.researchEntries} entries drawn from ${atlasStats.papersLinked} published papers and articles), ${atlasStats.representedEdges} connections, an evidence status on every entry (proved, conditional, construction, measured, interpretation, open or historical), equation-level navigation and reversible observable traces`,
    `- [The Monograph](${baseUrl}/monograph): complete Version ${site.monograph.version} web edition of the TOE monograph (DOI ${site.monograph.doi})`,
    `- [Quantum Measurement](${baseUrl}/quantum-measurement): equilibrium uniqueness, two measurement constructions, nonequilibrium records and complete technical reading paths`,
    `- [Consciousness](${baseUrl}/consciousness): AI alignment and AI consciousness, SPC-2, awareness, perspectives, lived scenes and process continuation; complete monograph, Papers 2–4, relational development, agency and free will, relational awareness with its ten-module technical companion, and explanatory guides`,
    `- [Quantum Measurement Atlas field guide](${baseUrl}/atlas/quantum-measurement): the programme's typed structures, declared mathematical dependencies, conceptual links and exact reading sources`,
    `- [Papers](${baseUrl}/papers): independent mathematics, canonical and branch research, and the historical archive`,
    `- [Open Problems](${baseUrl}/problems): the research programme`,
    `- [Articles](${baseUrl}/articles): research notes and updates`,
    `- [Research Map](${baseUrl}/research-map): structure of the stack and its branches`,
    `- [About](${baseUrl}/about): author, publication record, and research position`,
    '',
    '## Research status and open problems',
    '',
    ...problems.map((p) => `- [${p.title}](${baseUrl}/problems/${p.slug}) [${p.maturity === 'constitutive-results' ? 'published constitutive results' : 'active research target'}]: ${p.target.trim()}`),
    '',
    '## Articles',
    '',
    ...articles.map(
      (a) => `- [${a.title}](${baseUrl}${articleUrl(a)}): ${a.description || ''}`
    ),
    '',
    '## Superseded canonical versions (June 2026 six-paper stack)',
    '',
    ...superseded.map(
      (p) =>
        `- [${p.displayTitle}](${baseUrl}/papers/${p.slug})${p.doi ? ` (DOI: ${p.doi})` : ''}: superseded 2026-07-15 by the seven-paper sequence${
          p.supersededBy ? `; current treatment of its subject: ${baseUrl}/papers/${p.supersededBy}` : ''
        }`
    ),
    '',
    '## Historical archive',
    '',
    `${historical.length} earlier papers from the Everything Equation / Tier-0 era are listed at ${baseUrl}/papers under "Historical archive". They are superseded as controlling public authority.`,
    '',
    '## Machine-readable endpoints',
    '',
    `- ${baseUrl}/sitemap.xml`,
    `- ${baseUrl}/feed.xml (Atom)`,
    `- ${baseUrl}/graph.json (publication graph plus typed Reality Atlas nodes, maps and observable trace routes)`,
    `- ${baseUrl}/quantum-measurement/manifest.json (September editions and October research inventory, stable anchors, coverage and source downloads)`,
    `- ${baseUrl}/consciousness/manifest.json (SPC-2 monograph, Papers 2–4, relational development, bounded agency, reflective alignment, its continuity research note and relational awareness; ordered technical sections, source formats and guides)`,
    `- ${baseUrl}${continuityNote.manifestUrl} (complete conscious-scaffolding research note and its relation to reflective alignment)`,
    `- ${baseUrl}${alignment.manifestUrl} (complete reflective alignment reading inventory, publication identity and source formats)`,
    '',
    `Author: ${site.author.name} (${site.author.affiliation}). Contact: ${site.author.email}.`,
    site.author.researchStatement,
  ];
  return lines.join('\n') + '\n';
}

// ---------------------------------------------------------------------------
// graph.json: machine-readable research graph
// ---------------------------------------------------------------------------

export async function generateGraph() {
  const baseUrl = normalizeBaseUrl(site.url);
  const papers = (await loadPapers()).filter((p) => p.status === 'public');
  const problems = (await loadProblems()).filter((p) => p.status === 'public');
  const articles = listArticles();
  const canonical = papers
    .filter((p) => p.category === 'canonical')
    .sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
  const publicProblemSlugs = new Set(problems.map((problem) => problem.slug));

  const nodes = [
    {id:'articles',type:'reading-index',title:'Articles',url:baseUrl+'/articles'},
    {id:'papers',type:'publication-index',title:'Papers',url:baseUrl+'/papers'},
    {id:'shadow-theory',type:'research-programme',title:'Shadow Theory',url:baseUrl+'/framework',readingOrder:baseUrl+'/framework#research-paths'},
    {id:'discovery',type:'research-index',title:'Mathematical discovery',url:baseUrl+'/discovery',manifest:baseUrl+'/research-data/manifest.json'},
    ...readingExperiments.map(item=>({id:item.id,type:'interactive-example',title:item.name,url:baseUrl+item.url,scope:item.scope,question:item.question})),
    {id:'arithmetic',type:'research-programme',title:'The Arithmetic Behind the Shadows',url:baseUrl+'/arithmetic'},
    {id:'reflective',type:'research-programme',title:reflectiveProgramme.name,url:reflectiveProgramme.url.replace(site.url,baseUrl)},
    {
      id: 'arithmetic-observatory', type: 'interactive-exhibit', title: 'Arithmetic Observatory',
      url: baseUrl + observatoryPath, manifest: baseUrl + observatoryPath + '/manifest.json',
    },
    {
      id: 'absolute-shtuka', type: 'interactive-exhibit', title: shtukaTitle, url: baseUrl + shtukaPath,
      manifest: baseUrl + shtukaPath + '/manifest.json', text: baseUrl + shtukaText, description: shtukaShell.description, scope: shtukaShell.conventions.text,
    },
    ...shtukaRecords.map(item => ({
      id: 'absolute-shtuka:' + item.id, type: 'exhibition-record', title: item.name + ' · ' + item.title, url: baseUrl + item.url, status: item.status,
    })),
    ...instruments.map(item => ({
      id: item.id, type: 'mathematical-instrument', title: item.name + ' · ' + item.title,
      url: baseUrl + item.href, question: item.question, scope: item.scope,
    })),
    ...researchEditions.flatMap(p=>p.chapters.filter(c=>c.compiled!==false).map(c=>({id:'edition:'+p.id+':'+c.slug,type:'reading-chapter',title:c.title,url:baseUrl+p.route+'/'+c.slug,paper:'paper:'+p.id}))),
    ...newReadingEditions.flatMap(edition => edition.chapters.map(chapter => ({
      id: `article:${edition.id}:${chapter.slug}`,
      type: 'manuscript-reading-chapter',
      title: chapter.title,
      description: chapter.description,
      url: baseUrl + readingChapterUrl(edition, chapter.slug),
      pageRange: [chapter.firstPage, chapter.lastPage],
    }))),
    ...rhChapters.map(chapter => ({
      id: `article:riemann-hypothesis:${chapter.slug}`,
      type: 'manuscript-reading-chapter',
      title: chapter.title,
      description: chapter.description,
      url: baseUrl + rhChapterUrl(chapter.slug),
      pageRange: [chapter.firstPage, chapter.lastPage],
    })),
    {id:'source-readout',type:'research-programme',title:'Source and Readout',url:`${baseUrl}/source-readout`,manifest:`${baseUrl}/source-readout/manifest.json`},
    {id:'source-readout:origins',type:'programme-development',title:'From the Everything Equation to Source–Readout Theory',url:`${baseUrl}/source-readout/origins`},
    ...sourcePapers().flatMap(p=>[{id:`source-readout:${p.id}`,type:p.parentId?'technical-companion':'complete-technical-edition',title:p.title,url:`${baseUrl}${paperUrl(p)}`,doi:p.doi,series:p.series},...p.chapters.map(c=>({id:`source-readout:${p.id}:${c.slug}`,type:'technical-section',title:c.title,url:`${baseUrl}${chapterUrl(p,c)}`}))]),
    {id:'series:yang-mills',type:'shared-publication',title:'Yang–Mills through Shadow Theory',url:baseUrl+yangMillsHub,doi:'10.5281/zenodo.24173681'},
    ...liftEditions.flatMap(p=>[{id:'lift:'+p.id,type:'complete-reading-edition',title:p.title,url:baseUrl+p.url,publication:'paper:yang-mills',manifest:baseUrl+p.manifestUrl},...liftChapters(p.id).map(c=>({id:'lift:'+p.id+':'+c.slug,type:'complete-reading-chapter',title:c.title,url:baseUrl+p.url+'/'+c.slug,sections:c.sections}))]),
    {id:'series:gravity-and-holography',type:'research-series',title:'Gravity and holography',url:`${baseUrl}${gravityHub}`},
    {id:'series:spectral-carriers',type:'research-series',title:'CSCF and spectral carriers',url:`${baseUrl}${spectralHub}`},
    ...paperIntegrations.map(p=>({id:`integrated:${p.id}`,type:'complete-paper-article',title:p.title,url:`${baseUrl}${p.url}`,doi:p.doi,manifest:`${baseUrl}${p.manifestUrl}`})),
    ...integrationChapters.map(c=>({id:`integrated:${c.paperId}:${c.slug}`,type:'complete-article-chapter',title:c.title,url:`${baseUrl}${c.url}`,order:c.order,sections:c.sections})),
    ...papers.map((p) => ({
      id: `paper:${p.slug}`,
      type: 'paper',
      category: p.category,
      status: p.supersededBy ? 'superseded' : p.category === 'historical' || p.category === 'superseded' ? 'historical' : 'current',
      supersededBy: p.supersededBy ? `paper:${p.supersededBy}` : null,
      number: p.number ?? null,
      title: p.displayTitle,
      role: p.role ?? null,
      version: p.version ?? null,
      date: p.date ?? null,
      ...(p.dateKind?{dateKind:p.dateKind}:{}),
      doi: p.doi ?? null,
      zenodo: p.zenodoId ?? null,
      url: `${baseUrl}/papers/${p.slug}`,
      webEdition: p.webUrl ? `${baseUrl}${p.webUrl}` : null,
      downloads: p.pdfUrl ? { pdf: `${baseUrl}${p.pdfUrl}`, ...(p.supplementPdfUrl ? {supplementPdf: `${baseUrl}${p.supplementPdfUrl}`} : {}), ...(p.texUrl ? { latex: `${baseUrl}${p.texUrl}` } : {}), ...(p.markdownUrl ? { markdown: `${baseUrl}${p.markdownUrl}` } : {}) } : null,
    })),
    ...problems.map((p) => ({
      id: `problem:${p.slug}`,
      type: p.maturity === 'constitutive-results' ? 'research-programme' : 'open-problem',
      maturity: p.maturity ?? 'open',
      programme: p.programme,
      title: p.title,
      domain: p.domain ?? null,
      target: p.target.trim(),
      url: `${baseUrl}/problems/${p.slug}`,
    })),
    ...articles.map((a) => {
      const edition = newReadingEditions.find(item => item.route === a.href);
      const reader = researchEditions.find(p=>p.route===a.href);
      return {
        id: `article:${a.slug}`,
        type: 'article',
        title: a.title,
        date: a.date ?? null,
        tags: a.tags ?? [],
        ...(reader?{doi:reader.doi,workIndex:baseUrl+'/research-data/work/'+reader.id+'.json',
          ...(reader.dateKind?{dateKind:reader.dateKind}:{})}:{}),
        url: `${baseUrl}${articleUrl(a)}`,
        ...(edition ? {
          doi: edition.doi,
          manifest: baseUrl + edition.manifestUrl,
          search: baseUrl + edition.searchUrl,
          markdown: baseUrl + edition.markdownUrl,
          pdf: baseUrl + edition.pdfUrl,
          ...(edition.supplements ? { supplements: edition.supplements.map(asset => ({
            title: asset.title, url: baseUrl + asset.href,
          })) } : {}),
        } : {}),
        ...(a.href === rhPublication.route ? {
          doi: rhPublication.doi,
          version: rhPublication.version,
          versionDate: rhPublication.versionDate,
          previousVersion: {
            doi: rhPublication.previousVersion.doi,
            pdf: baseUrl + rhPublication.previousVersion.pdfUrl,
          },
          manifest: baseUrl + rhPublication.manifestUrl,
          search: baseUrl + rhPublication.searchUrl,
          transcriptionStatus: 'provisional',
        } : {}),
      };
    }),
    {id:'consciousness:continuity-note',type:'philosophical-research-note',title:continuityNote.title,url:`${baseUrl}${continuityNote.url}`,doi:continuityNote.doi,date:continuityNote.date,version:continuityNote.version,manifest:`${baseUrl}${continuityNote.manifestUrl}`,parent:`${baseUrl}${continuityNote.parentUrl}`,markdown:`${baseUrl}${continuityNote.markdownUrl}`},
    ...getContinuitySections().map(s=>({id:`consciousness:continuity-note:${s.id}`,type:'research-note-section',title:s.title,url:`${baseUrl}${continuityNote.url}#${s.id}`})),
    {id:'consciousness:relational-awareness',type:'complete-web-edition',title:relationalAwareness.fullTitle,url:`${baseUrl}${relationalAwareness.url}`,doi:relationalAwareness.doi,date:relationalAwareness.date,version:relationalAwareness.version,manifest:`${baseUrl}${relationalAwareness.manifestUrl}`,completeText:`${baseUrl}${relationalAwareness.readUrl}`,markdown:`${baseUrl}${relationalAwareness.markdownUrl}`},
    ...listRelationalDocuments().map(d=>({id:`consciousness:relational-awareness:${d.slug}`,type:'publication-chapter',title:d.title,url:`${baseUrl}${relationalDocumentUrl(d)}`,sections:d.sections})),
    {id:'consciousness:alignment',type:'complete-web-edition',title:alignment.fullTitle,url:`${baseUrl}${alignment.url}`,doi:alignment.doi,date:alignment.date,version:alignment.version,manifest:`${baseUrl}${alignment.manifestUrl}`,completeText:`${baseUrl}${alignment.readUrl}`,markdown:`${baseUrl}${alignment.markdownUrl}`},
    ...getAlignmentSections().map(section => ({id:`consciousness:alignment:${section.id}`,type:'alignment-section',title:section.title,number:section.number,url:`${baseUrl}${alignment.readUrl}#${section.id}`})),
    {id:'consciousness:agency',type:'extended-web-treatment',title:agency.fullTitle,url:`${baseUrl}${agency.url}`,doi:agency.doi,date:agency.date,manifest:`${baseUrl}${agency.manifestUrl}`},
    ...listAgencyDocuments().map(d=>({id:`consciousness:agency:${d.slug}`,type:d.kind === 'supplement' ? 'supplementary-inquiry' : 'published-paper-treatment',title:d.title,label:d.label,order:d.order,url:`${baseUrl}${d.url}`,sections:d.sections,markdown:`${baseUrl}${d.markdownUrl}`})),
    {id:'consciousness:development',type:'technical-web-edition',title:development.fullTitle,url:`${baseUrl}${development.url}`,doi:development.doi,date:development.date,manifest:`${baseUrl}${development.manifestUrl}`,figureStatus:'original-figure-included'},
    ...listDevelopmentDocuments().map(d=>({id:`consciousness:development:${d.slug}`,type:'technical-section',title:d.title,label:d.label,order:d.order,url:`${baseUrl}${d.url}`,sections:d.sections,stats:d.stats,markdown:`${baseUrl}${d.markdownUrl}`})),
    {id:'sealed-or-leaky',type:'complete-technical-edition',title:sealedLeaky.title,url:`${baseUrl}${sealedLeaky.url}`,doi:sealedLeaky.doi,version:sealedLeaky.version,manifest:`${baseUrl}/sealed-or-leaky/manifest.json`,verificationScript:`${baseUrl}${sealedLeaky.verificationUrl}`},
    ...listSealedDocuments().map(d=>({id:`sealed-or-leaky:${d.slug}`,type:'technical-section',title:d.title,label:d.label,order:d.order,url:`${baseUrl}${d.url}`,sections:d.sections,stats:d.stats,markdown:`${baseUrl}${d.markdownUrl}`})),
    {
      id: 'monograph',
      type: 'monograph',
      title: site.monograph.title,
      subtitle: site.monograph.subtitle,
      version: site.monograph.version,
      date: site.monograph.webDate,
      doi: site.monograph.doi,
      zenodo: site.monograph.zenodoUrl,
      url: `${baseUrl}/monograph`,
      manifest: `${baseUrl}/monograph/manifest.json`,
      totals: monographTotals(),
    },
    ...listMonographItems().map((i) => ({
      id: `monograph:${i.slug}`,
      type: 'monograph-part',
      kind: i.kind,
      number: i.number || null,
      label: i.label || null,
      part: i.part,
      order: i.order,
      title: i.title,
      url: `${baseUrl}/monograph/${i.slug}`,
    })),
    {
      id: 'quantum-measurement', type: 'research-programme',
      title: 'Quantum Measurement and the Born Rule',
      date: quantumResearchDate,
      status: 'mathematical results under declared model and statistical premises; independent review and material realization remain open',
      url: `${baseUrl}/quantum-measurement`,
      manifest: `${baseUrl}/quantum-measurement/manifest.json`,
      scope: 'Independent control-consistency and preparation-return equilibrium characterizations; equilibrium chains; hybrid Bell paths; two separate nonequilibrium record models; conditional Gaussian preparation; repeated position records with calibrated reset; deterministic flows with singular interactions; complete-current estimates with retained coherent sources. Each result retains its own hypotheses and observable.',
    },
    ...[...listQuantumDocuments(), ...listQuantumResearchDocuments()].map((document) => ({
      id: `quantum:${document.publicationId}:${document.slug}`,
      type: 'quantum-web-edition-part', publicationId: document.publicationId,
      title: document.title, label: document.label, kind: document.kind, order: document.order,
      url: `${baseUrl}${document.url}`, sections: document.sections, stats: document.stats,
      markdown: `${baseUrl}${document.markdownUrl}`,
    })),
    {
      id: 'consciousness', type: 'research-programme', title: consciousnessPublication.shortTitle,
      date: consciousnessPublication.published, version: consciousnessPublication.version,
      status: 'current; candidate internal constitutive resolution under declared assumptions',
      constitution: consciousnessPublication.constitution,
      url: `${baseUrl}/consciousness`, manifest: `${baseUrl}${consciousnessPublication.manifestUrl}`,
      scope: 'Certified realization and its selection doctrine are inputs. Conditional finite completion is distinct from realization selection and empirical assessment.',
    },
    ...listConsciousnessDocuments().map(document => ({
      id: `consciousness:${document.slug}`, type: 'consciousness-web-edition-part',
      title: document.title, label: document.label, kind: document.kind, order: document.order,
      url: `${baseUrl}${document.url}`, sections: document.sections, stats: document.stats,
      source: document.source ?? null, markdown: `${baseUrl}${document.markdownUrl}`,
    })),
    { id: 'consciousness:research', type: 'research-sequence', title: 'Boundaries, interfaces, realizations, development, agency, alignment and relational appearance',
      url: `${baseUrl}/consciousness/research`, date: relationalAwareness.date,
      scope: 'Papers 2–4, relational development, bounded agency, reflective alignment and relational appearance extend and test the consciousness programme; the 28 October revised monograph integrates their connections while retaining each publication’s own provenance. The agency website includes separately identified supplementary inquiry.' },
    ...researchPapers.map(paper => ({
      id: `consciousness:research:${paper.id}`, type: 'research-article',
      title: paper.title, description: paper.deck, number: paper.number,
      date: paper.date, version: paper.version, doi: paper.doi,
      url: `${baseUrl}${paper.url}`, markdown: `${baseUrl}${paper.markdownUrl}`,
    })),
    ...listResearchDocuments().map(document => ({
      id: `consciousness:research:${document.paperId}:${document.slug}`, type: 'consciousness-research-part',
      paperId: document.paperId, title: document.title, label: document.label,
      kind: document.kind, order: document.order, url: `${baseUrl}${document.url}`,
      sections: document.sections, stats: document.stats, markdown: `${baseUrl}${document.markdownUrl}`,
    })),
    ...listConsciousnessGuides().map(guide => ({
      id: `consciousness-guide:${guide.slug}`, type: 'explanatory-article', title: guide.title,
      description: guide.description, url: `${baseUrl}/consciousness/guides/${guide.slug}`,
      sections: guide.sections.map(section => ({ anchor: section.id, title: section.title })),
    })),
    ...[
      { id: 'A0', title: 'Awareness-aspect commitment', status: 'constitutive premise', section: '17-1' },
      { id: 'A1', title: 'Perspective admission', status: 'constitutive premise', section: '17-2' },
      { id: 'A2', title: 'Full endogenous predictive content', status: 'constitutive premise', section: '17-3' },
      { id: 'A3', title: 'Nonbranching process continuation', status: 'constitutive premise', section: '17-4' },
    ].map(law => ({ id: `spc-2:${law.id}`, type: 'constitutive-law', title: law.title, status: law.status,
      url: `${baseUrl}/consciousness/monograph/the-shadow-psychophysical-constitution#section-${law.section}` })),
    { id: 'consciousness:authorial-clarification', type: 'editorial-clarification', title: 'What Shadow Theory holds fundamental', date: editorialUpdateDate, url: `${baseUrl}/consciousness#what-shadow-theory-holds-fundamental`, a0Note: `${baseUrl}/consciousness#a0-clarification`, scope: 'Current authorial philosophical clarification; published A0 and fixed publication texts unchanged. Universal ground attribution does not assign a conscious subject to every physical thing.' },
    { id: 'spc-2:realization', type: 'required-input', title: 'Certified realization and selection doctrine', status: 'realization obligation', url: `${baseUrl}/consciousness/monograph/the-realized-domain-and-its-boundaries` },
    { id: 'spc-2:completion', type: 'conditional-theorem', title: 'Finite constitutive completion', status: 'conditional result', url: `${baseUrl}/consciousness/monograph/completion-invariance-and-empirical-conservativity#section-18-1` },
    { id: 'spc-2:validation', type: 'research-obligation', title: 'Identification and empirical assessment', status: 'open validation question', url: `${baseUrl}/consciousness/monograph/evidence-identification-and-discriminating-tests` },
    { id: 'consciousness:historical-notes', type: 'historical-notes', title: 'Earlier Consciousness Field notes', status: 'superseded', url: `${baseUrl}${consciousnessPublication.historyUrl}` },
    {
      id: 'quantum-atlas-guide', type: 'atlas-field-guide',
      title: 'Quantum Measurement Atlas field guide',
      url: `${baseUrl}/atlas/quantum-measurement`,
    },
    {
      id: 'atlas',
      type: 'interactive-atlas',
      title: 'The Reality Atlas',
      contract: 'Typed multiscale atlas A = (V, E, F), canonical equations G10.83-G10.86',
      levelsOfDetail: [0, 1, 2, 3, 4],
      stats: atlasStats,
      url: `${baseUrl}/atlas`,
    },
    ...atlasNodes.map((node) => ({
      id: `atlas:${node.id}`,
      type: 'atlas-node',
      atlasId: node.id,
      tier: node.tier,
      kind: node.kind,
      stage: node.stage,
      group: node.group,
      status: node.status,
      statusNote: node.statusNote,
      levelOfDetail: node.lod,
      title: node.label,
      summary: node.summary,
      ...(node.paper ? {paper:{slug:node.paper.slug,title:node.paper.title,doi:node.paper.doi ?? null,date:node.paper.date ?? null,url:`${baseUrl}${node.paper.url}`}} : {}),
      ...(node.atlasNote ? {atlasNote:node.atlasNote} : {}),
      chapter: node.chapter,
      section: node.section,
      mathematicalType: node.mathematicalType,
      stateVariables: node.stateVariables,
      domain: node.domain,
      codomain: node.codomain,
      regularity: node.regularity,
      boundaryClass: node.boundaryClass,
      covariance: node.covariance,
      units: node.units,
      branchDomain: node.branchDomain,
      approximationOrder: node.approximationOrder,
      errorNorm: node.errorNorm,
      gate: node.gate ?? null,
      recoveryLimits: node.recovery ?? [],
      equations: node.equations,
      provenance: node.provenance ?? null,
      readingLinks: node.readingLinks ?? [],
      url: `${baseUrl}/atlas?focus=${encodeURIComponent(node.id)}`,
    })),
    ...observableRoutes.map((route) => ({
      id: `atlas-route:${route.id}`,
      type: 'atlas-observable-route',
      title: route.label,
      description: route.description,
      output: route.output,
      stages: route.nodeIds.length,
      url: `${baseUrl}/atlas?focus=${encodeURIComponent(route.nodeIds.at(-1) ?? 'omega')}`,
    })),
  ];

  const edges: Array<{
    from: string;
    to: string;
    relation: string;
    [key: string]: unknown;
  }> = [];
  // Membership in a library is a navigation relation, including for
  // historical records. Match an edition only by its exact reading URL.
  for(const p of papers)edges.push({from:'papers',to:'paper:'+p.slug,relation:'lists-publication'})
  for(const entry of articles){
    const id='article:'+entry.slug, url=articleUrl(entry)
    edges.push({from:'articles',to:id,relation:'lists-article'})
    const matches=papers.filter(p=>p.webUrl===url)
    if(matches.length===1&&!newReadingEditions.some(v=>v.id===entry.slug)&&entry.slug!=='riemann-hypothesis'){
      edges.push({from:id,to:'paper:'+matches[0].slug,relation:'publication-record'})
    }
    for(const edition of liftEditions)if(edition.url===url)
      edges.push({from:id,to:'lift:'+edition.id,relation:'links-to-edition'})
  }
  edges.push({from:'shadow-theory',to:'paper:'+shadowFoundation.id,relation:'foundational-study-of-internal-observation'})
  for(const p of canonical)edges.push({from:'shadow-theory',to:'paper:'+p.slug,relation:'foundational-sequence',order:p.number})
  for(const p of shadowCompanions)edges.push({from:'shadow-theory',to:'paper:'+p.id,relation:'related-reading',url:baseUrl+'/framework#research-paths'})
  for(const to of ['source-readout','monograph','quantum-measurement','consciousness','arithmetic','reflective']){
    edges.push({from:'shadow-theory',to,relation:'related-reading',url:baseUrl+'/framework#research-paths'})
  }
  for(const item of readingExperiments){
    const path=item.url.split('#')[0].slice(1)
    edges.push({from:path==='framework'?'shadow-theory':'/'+path===shtukaPath?'absolute-shtuka':path,to:item.id,relation:'contains-interactive-example'})
    const chapters=new Map<string,typeof item.passages>()
    for(const pin of item.passages){
      const [,work,section]=pin.url.split('#')[0].split('/').slice(1)
      const chapter='edition:'+work+':'+section
      chapters.set(chapter,[...chapters.get(chapter)??[],{...pin,url:baseUrl+pin.url}])
    }
    for(const [to,evidence] of chapters)edges.push({from:item.id,to,relation:'illustrates-passage',evidence})
  }
  edges.push({ from: 'arithmetic', to: 'arithmetic-observatory', relation: 'has-interactive-companion' });
  edges.push({ from: 'arithmetic', to: 'absolute-shtuka', relation: 'has-interactive-companion' });
  // Where the exhibition's own concordance points. A reference is a location, never an inferred dependency.
  for (const item of shtukaRecords) {
    edges.push({ from: 'absolute-shtuka', to: 'absolute-shtuka:' + item.id, relation: 'contains-record' });
    const cited = shtukaLocations.filter(source => item.sections.some(section => section.refs.includes(source.id)));
    for (const reader of new Set(cited.map(source => source.reader))) {
      edges.push({
        from: 'absolute-shtuka:' + item.id, to: 'paper:' + reader.split('/').at(-1), relation: 'references-source-passage',
        passages: cited.filter(source => source.reader === reader).map(source => ({ url: source.url, page: source.pdfPage, label: source.ref })),
      });
    }
  }
  for (const item of instruments) {
    edges.push({ from: 'arithmetic-observatory', to: item.id, relation: 'contains-instrument' });
    // Editorial reading links only. Never infer a mathematical dependency from a demonstration.
    const chapters = new Set(item.sources.filter(s => s.paper).map(s => `edition:${s.paper}:${s.chapter}`));
    for (const to of chapters) {
      edges.push({
        from: item.id, to, relation: 'references-source-passage',
        passages: item.sources.filter(s => to === `edition:${s.paper}:${s.chapter}`)
          .map(s => ({ record: s.record, url: baseUrl + s.href, page: s.page, label: s.label })),
      });
    }
  }
  for (const {id,observatory} of observatoryResearch) {
    const {instrument:source,origin} = publicationPath(id,observatory)
    const paper = "paper:" + id
    const evidence = baseUrl + origin
    edges.push({from:"arithmetic-observatory",to:paper,relation:"research-publication",url:baseUrl+observatory.feature})
    edges.push({from:paper,to:source.id,relation:"arose-from",evidence})
  }
  for (const p of researchEditions) {
    if (['sequence-fields','measured-subspaces','fixed-prime','integral-images','common-integral-images','common-arithmetic-integers'].includes(p.id)) {
      edges.push({from:'arithmetic',to:'paper:'+p.id,relation:'contains-publication'})
    }
    if (isReflective(p.id)) edges.push({from:'reflective',to:'paper:'+p.id,relation:'contains-publication'})
    let prior
    for (const c of p.chapters.filter(ch=>ch.compiled!==false)){
      const to='edition:'+p.id+':'+c.slug
      edges.push({from:'paper:'+p.id,to,relation:'contains-reading-chapter'})
      if(prior)edges.push({from:prior,to,relation:'reading-order'})
      prior=to
    }
  }
  for (const edition of newReadingEditions) {
    const articleId = `article:${edition.id}`;
    edges.push({ from: articleId, to: `paper:${edition.id}`, relation: 'publication-record' });
    for (const [index, chapter] of edition.chapters.entries()) {
      const chapterId = `${articleId}:${chapter.slug}`;
      edges.push({ from: articleId, to: chapterId, relation: 'contains-reading-chapter' });
      const next = edition.chapters[index + 1];
      if (next) edges.push({ from: chapterId, to: `${articleId}:${next.slug}`, relation: 'reading-order' });
    }
  }
  const ads4ArticleId = `article:${ads4Edition.id}`;
  edges.push(
    { from: 'series:gravity-and-holography', to: ads4ArticleId, relation: 'contains-reading-edition' },
    { from: 'integrated:boundary-ball-readouts', to: ads4ArticleId, relation: 'related-gravitational-readout' },
    { from: 'integrated:second-order-boundary-balls', to: ads4ArticleId, relation: 'related-gravitational-readout' },
  );
  edges.push({ from: 'article:riemann-hypothesis', to: 'paper:riemann-hypothesis', relation: 'publication-record' });
  for (const [index, chapter] of rhChapters.entries()) {
    const chapterId = `article:riemann-hypothesis:${chapter.slug}`;
    edges.push({ from: 'article:riemann-hypothesis', to: chapterId, relation: 'contains-reading-chapter' });
    const next = rhChapters[index + 1];
    if (next) edges.push({ from: chapterId, to: `article:riemann-hypothesis:${next.slug}`, relation: 'reading-order' });
  }
  edges.push({from:'source-readout',to:'series:yang-mills',relation:'has-reading-series'});
  for(const p of liftEditions){edges.push({from:'series:yang-mills',to:'lift:'+p.id,relation:'contains-complete-edition'},{from:'lift:'+p.id,to:'paper:yang-mills',relation:'published-in-shared-record'});const cc=liftChapters(p.id);cc.forEach((c,i)=>{edges.push({from:'lift:'+p.id,to:'lift:'+p.id+':'+c.slug,relation:'contains-complete-chapter'});if(cc[i+1])edges.push({from:'lift:'+p.id+':'+c.slug,to:'lift:'+p.id+':'+cc[i+1].slug,relation:'reading-order'});});}
  edges.push({from:'atlas:yang-mills-source-readout',to:'lift:yang-mills-reconstruction',relation:'complete-reading-edition'},{from:'atlas:yang-mills-mathematical-companion',to:'lift:yang-mills-companion',relation:'complete-reading-edition'},{from:'atlas:gravity-einstein-1916',to:'integrated:einstein-1916',relation:'complete-reading-edition'});
  edges.push({from:'source-readout',to:'source-readout:origins',relation:'developed-from'});
  for(const p of sourcePapers()){
    edges.push({from:p.parentId?`source-readout:${p.parentId}`:'source-readout',to:`source-readout:${p.id}`,relation:p.parentId?'has-technical-companion':'contains-complete-article'});
    if(!p.parentId)edges.push({from:`source-readout:${p.id}`,to:`paper:${p.slug}`,relation:'published-as'});
    p.chapters.forEach((c,i)=>{edges.push({from:`source-readout:${p.id}`,to:`source-readout:${p.id}:${c.slug}`,relation:'contains-complete-section'});if(p.chapters[i+1])edges.push({from:`source-readout:${p.id}:${c.slug}`,to:`source-readout:${p.id}:${p.chapters[i+1].slug}`,relation:'reading-order'});});
  }
  edges.push({from:'source-readout',to:'series:spectral-carriers',relation:'has-reading-series'});
  edges.push({from:'atlas:canonical-field',to:'integrated:cscf',relation:'complete-operator-argument'});
  edges.push({from:'atlas:field-fingerprint',to:'integrated:spectral-ratios',relation:'measured-spectral-signature'});
  edges.push({from:'atlas:field-fingerprint',to:'integrated:spectral-profiles',relation:'source-generation-and-response'});
  edges.push({from:'atlas:gravity',to:'integrated:transport-projective',relation:'admitted-gravity-realization'});
  edges.push(
    {from:'atlas:gravity',to:'integrated:local-horizon-thermodynamics',relation:'conditional-local-equation'},
    {from:'atlas:observable-horizon-entropy',to:'integrated:modular-transport',relation:'modular-transport-and-regulated-area'},
    {from:'atlas:observable-horizon-entropy',to:'integrated:boundary-ball-readouts',relation:'first-order-fixed-slice-kernel'},
    {from:'atlas:observable-horizon-entropy',to:'integrated:second-order-boundary-balls',relation:'same-ball-second-order-detection'},
    {from:'integrated:boundary-ball-readouts',to:'integrated:second-order-boundary-balls',relation:'same-balls-higher-response-order'},
    {from:'integrated:second-order-boundary-balls',to:'integrated:boundary-ball-readouts',relation:'same-balls-first-order-kernel'},
  );
  for(const p of gravityEditions)edges.push({from:'series:gravity-and-holography',to:`integrated:${p.id}`,relation:'contains-complete-article'});
  for(const p of spectralEditions.filter(p=>p.id!=='transport-projective'))edges.push({from:'series:spectral-carriers',to:`integrated:${p.id}`,relation:'contains-complete-article'});
  for(const p of paperIntegrations){edges.push({from:p.programme??'consciousness',to:`integrated:${p.id}`,relation:'contains-complete-article'});edges.push({from:`integrated:${p.id}`,to:`paper:${p.paperSlug}`,relation:'published-as'});const chapters=integrationChapters.filter(c=>c.paperId===p.id);chapters.forEach((c,i)=>{edges.push({from:`integrated:${p.id}`,to:`integrated:${p.id}:${c.slug}`,relation:'contains-complete-chapter'});if(chapters[i+1])edges.push({from:`integrated:${p.id}:${c.slug}`,to:`integrated:${p.id}:${chapters[i+1].slug}`,relation:'reading-order'});});}
  for(const [from,to,relation] of [['whole-field','temporal-passage','constitutive-foundation-for'],['whole-field','constituted-agency','related-within-unit-account'],['temporal-passage','block-universe','temporal-application-in'],['constituted-agency','misleading-ai','authority-revision-context-for'],['cscf','spectral-ratios','interprets-spectral-signature-in'],['spectral-ratios','spectral-profiles','generation-mechanisms-in'],['cscf','adaptive-carriers','adaptive-extension-in'],['adaptive-carriers','sustained-carriers','externally-sustained-extension-in'],['sustained-carriers','sharp-uniqueness','sharp-stability-boundary-in'],['sharp-uniqueness','slow-passage','dynamical-passage-extension-in']])edges.push({from:`integrated:${from}`,to:`integrated:${to}`,relation});
  edges.push({from:'consciousness',to:'consciousness:continuity-note',relation:'contains-research-note'});
  edges.push({from:'consciousness:research',to:'consciousness:continuity-note',relation:'contains-research-note'});
  edges.push({from:'consciousness:alignment',to:'consciousness:continuity-note',relation:'extended-by-research-note'});
  edges.push({from:'consciousness:continuity-note',to:'consciousness:alignment',relation:'supplements'});
  edges.push({from:'consciousness:continuity-note',to:'consciousness:development',relation:'builds-on'});
  edges.push({from:'consciousness:continuity-note',to:`paper:${continuityNote.paperSlug}`,relation:'published-as'});
  edges.push({from:`article:${continuityNote.paperSlug}`,to:'consciousness:continuity-note',relation:'same-web-edition'});
  getContinuitySections().forEach((s,i,all)=>{edges.push({from:'consciousness:continuity-note',to:`consciousness:continuity-note:${s.id}`,relation:'contains-complete-section'});if(i<all.length-1)edges.push({from:`consciousness:continuity-note:${s.id}`,to:`consciousness:continuity-note:${all[i+1].id}`,relation:'reading-order'});});
  edges.push({from:'consciousness',to:'consciousness:relational-awareness',relation:'developed-through'});
  edges.push({from:'consciousness:research',to:'consciousness:relational-awareness',relation:'contains-investigation'});
  edges.push({from:'consciousness:relational-awareness',to:`paper:${relationalAwareness.paperSlug}`,relation:'published-as'});
  edges.push({from:`article:${relationalAwareness.paperSlug}`,to:'consciousness:relational-awareness',relation:'same-web-edition'});
  for(const id of ['consciousness:development','consciousness:agency','consciousness:alignment',`paper:${consciousnessPublication.paperSlug}`,...researchPapers.map(p=>`consciousness:research:${p.id}`)]) edges.push({from:'consciousness:relational-awareness',to:id,relation:'develops-and-examines'});
  listRelationalDocuments().forEach((d,i,all)=>{edges.push({from:'consciousness:relational-awareness',to:`consciousness:relational-awareness:${d.slug}`,relation:'contains-complete-chapter'});if(i<all.length-1)edges.push({from:`consciousness:relational-awareness:${d.slug}`,to:`consciousness:relational-awareness:${all[i+1].slug}`,relation:'reading-order'});});
  edges.push({from:'consciousness',to:'consciousness:alignment',relation:'developed-through'});
  edges.push({from:'consciousness:research',to:'consciousness:alignment',relation:'contains-investigation'});
  edges.push({from:'consciousness:alignment',to:`paper:${alignment.paperSlug}`,relation:'contains-complete-treatment'});
  edges.push({from:`article:${alignment.paperSlug}`,to:'consciousness:alignment',relation:'same-web-edition'});
  edges.push({from:'consciousness:alignment',to:'consciousness:agency',relation:'builds-on'});
  edges.push({from:'consciousness:alignment',to:'consciousness:development',relation:'builds-on'});
  edges.push({from:'consciousness:alignment',to:`paper:${consciousnessPublication.paperSlug}`,relation:'builds-on'});
  for (const paper of researchPapers) edges.push({from:'consciousness:alignment',to:`consciousness:research:${paper.id}`,relation:'related-investigation'});
  getAlignmentSections().forEach((section, index, sections) => {
    edges.push({from:'consciousness:alignment',to:`consciousness:alignment:${section.id}`,relation:'contains-complete-section'});
    if (index < sections.length - 1) edges.push({from:`consciousness:alignment:${section.id}`,to:`consciousness:alignment:${sections[index + 1].id}`,relation:'reading-order'});
  });
  edges.push({from:'consciousness',to:'consciousness:agency',relation:'developed-through'});
  edges.push({from:'consciousness:research',to:'consciousness:agency',relation:'contains-investigation'});
  edges.push({from:'consciousness:agency',to:`paper:${agency.paperSlug}`,relation:'contains-complete-treatment'});
  edges.push({from:'consciousness:agency',to:'article:agency-and-the-constructed-self',relation:'introduced-by'});
  edges.push({from:'article:agency-and-the-constructed-self',to:'consciousness:agency',relation:'developed-in'});
  edges.push({from:'consciousness:agency',to:'consciousness:development',relation:'related-investigation'});
  listAgencyDocuments().forEach((d,i,documents)=>{
    edges.push({from:'consciousness:agency',to:`consciousness:agency:${d.slug}`,relation:d.kind === 'supplement' ? 'contains-extended-inquiry' : 'contains-published-treatment'});
    if(i<documents.length-1) edges.push({from:`consciousness:agency:${d.slug}`,to:`consciousness:agency:${documents[i+1].slug}`,relation:'reading-order'});
  });
  edges.push({from:'consciousness',to:'consciousness:development',relation:'developed-through'});
  edges.push({from:'consciousness:research',to:'consciousness:development',relation:'contains-investigation'});
  edges.push({from:'consciousness:development',to:`paper:${development.paperSlug}`,relation:'published-as'});
  edges.push({from:'consciousness:development',to:'article:agency-and-the-constructed-self',relation:'related-article'});
  edges.push({from:'consciousness:development',to:`paper:${consciousnessPublication.paperSlug}`,relation:'develops-and-examines'});
  for(const paper of researchPapers) edges.push({from:'consciousness:development',to:`consciousness:research:${paper.id}`,relation:'builds-on'});
  const developmentDocuments=listDevelopmentDocuments();
  developmentDocuments.forEach((d,i)=>{
    edges.push({from:'consciousness:development',to:`consciousness:development:${d.slug}`,relation:'contains-technical-treatment'});
    if(i<developmentDocuments.length-1) edges.push({from:`consciousness:development:${d.slug}`,to:`consciousness:development:${developmentDocuments[i+1].slug}`,relation:'reading-order'});
  });
  edges.push({ from: 'consciousness', to: `paper:${consciousnessPublication.paperSlug}`, relation: 'published-as' });
  edges.push({ from: 'consciousness', to: 'consciousness:research', relation: 'developed-through' });
  for (const paper of researchPapers) {
    const articleId = `consciousness:research:${paper.id}`;
    const registryPaper = papers.find(record => record.doi === paper.doi);
    edges.push({ from: 'consciousness:research', to: articleId, relation: 'contains-research-article' });
    if (registryPaper) edges.push({ from: articleId, to: `paper:${registryPaper.slug}`, relation: 'published-as' });
    edges.push({ from: articleId, to: `paper:${consciousnessPublication.paperSlug}`, relation: 'develops-and-examines', note: 'The original monograph retains its fixed text; later results have their own scopes and premises.' });
    const documents = listResearchDocuments(paper.id);
    documents.forEach((document, index) => {
      const partId = `consciousness:research:${paper.id}:${document.slug}`;
      edges.push({ from: articleId, to: partId, relation: 'contains-technical-treatment' });
      if (index < documents.length - 1) edges.push({ from: partId, to: `consciousness:research:${paper.id}:${documents[index + 1].slug}`, relation: 'reading-order' });
    });
  }
  researchPapers.forEach((paper, index) => {
    if (index < researchPapers.length - 1) edges.push({ from: `consciousness:research:${paper.id}`, to: `consciousness:research:${researchPapers[index + 1].id}`, relation: 'reading-order' });
  });
  edges.push({ from: `paper:${consciousnessPublication.predecessorPaperSlug}`, to: `paper:${consciousnessPublication.paperSlug}`, relation: 'superseded-by', note: 'Author-confirmed version lineage; historical claim inventory is not merged into SPC-2.' });
  edges.push({ from: `paper:${consciousnessPublication.predecessorPaperSlug}`, to: 'consciousness:historical-notes', relation: 'historical-exposition' });
  edges.push({ from: 'consciousness', to: 'problem:consciousness', relation: 'current-results-and-open-obligations' });
  for (const law of ['A0', 'A1', 'A2', 'A3']) {
    edges.push({ from: 'consciousness', to: `spc-2:${law}`, relation: 'declares-constitutive-premise' });
    edges.push({ from: `spc-2:${law}`, to: 'spc-2:completion', relation: 'premise-of', note: 'The completion result is conditional on the constitution; it does not derive the law.' });
  }
  edges.push({ from: 'consciousness', to: 'consciousness:authorial-clarification', relation: 'clarified-by' });
  edges.push({ from: 'consciousness:authorial-clarification', to: 'spc-2:A0', relation: 'distinguishes-current-interpretation-from', note: 'The clarification is editorial and does not amend the published axiom or issue a replacement constitution.' });
  edges.push({ from: 'spc-2:realization', to: 'spc-2:completion', relation: 'required-input-to' });
  edges.push({ from: 'consciousness', to: 'spc-2:validation', relation: 'retains-open-obligation' });
  for (const publication of quantumPublications) edges.push({ from: `paper:${publication.paperSlug}`, to: 'consciousness', relation: 'physical-antecedent', note: 'Related physical reading with its own assumptions; not a consciousness companion or a consciousness-triggered event law.' });
  const consciousnessDocuments = listConsciousnessDocuments();
  consciousnessDocuments.forEach((document, index) => {
    edges.push({ from: `paper:${consciousnessPublication.paperSlug}`, to: `consciousness:${document.slug}`, relation: 'contains-web-edition-part' });
    if (index < consciousnessDocuments.length - 1) edges.push({ from: `consciousness:${document.slug}`, to: `consciousness:${consciousnessDocuments[index + 1].slug}`, relation: 'reading-order' });
  });
  for (const guide of listConsciousnessGuides()) edges.push({ from: 'consciousness', to: `consciousness-guide:${guide.slug}`, relation: 'explained-by' });
  for (const publication of quantumPublications) {
    const publicationId = `paper:${publication.paperSlug}`;
    edges.push({ from: 'quantum-measurement', to: publicationId, relation: 'published-as' });
    const documents = listQuantumDocuments().filter((document) => document.publicationId === publication.id);
    documents.forEach((document, index) => {
      const documentId = `quantum:${document.publicationId}:${document.slug}`;
      edges.push({ from: publicationId, to: documentId, relation: 'contains-web-edition-part' });
      if (index < documents.length - 1) edges.push({ from: documentId, to: `quantum:${documents[index + 1].publicationId}:${documents[index + 1].slug}`, relation: 'reading-order' });
    });
    if (publication.id !== 'monograph') edges.push({ from: `paper:${quantumMonograph.paperSlug}`, to: publicationId, relation: 'companion-treatment', note: 'Independent publication provenance; statements and proofs retain their own hypotheses.' });
  }
  for (const publication of quantumResearchPublications) {
    const publicationId = `paper:${publication.paperSlug}`;
    edges.push({ from: 'quantum-measurement', to: publicationId, relation: 'published-as' });
    const documents = listQuantumResearchDocuments().filter(document => document.publicationId === publication.id);
    documents.forEach((document, index) => {
      const documentId = `quantum:${document.publicationId}:${document.slug}`;
      edges.push({ from: publicationId, to: documentId, relation: 'contains-web-edition-part' });
      if (index < documents.length - 1) edges.push({ from: documentId, to: `quantum:${documents[index + 1].publicationId}:${documents[index + 1].slug}`, relation: 'reading-order' });
    });
  }
  const portfolioInterfaces = [
    { from: 'conditional-gaussian-preparation', to: 'repeated-position-records', note: 'Preparation and readiness interface: the repeated-record theorem still requires its complete-bank premises; the one-use preparation theorem does not establish repeated unknown-input measurement.' },
    { from: 'reference-weighted-flows', to: 'conditional-gaussian-preparation', note: 'Flow theory can support preparation arguments only after the concrete parent, current, regularity and original-law hypotheses are verified.' },
    { from: 'reference-weighted-flows', to: 'repeated-position-records', note: 'Flow and original-law transfer require the stated parent and analytic assumptions; they do not supply record or reset estimates.' },
    { from: 'reference-weighted-flows', to: 'complete-current-estimates', note: 'The retained electron-oscillator parent is compared on matching profiles, units and horizon. Conservative two-flow stability and signed-source comparison have separate hypotheses.' },
    { from: 'complete-current-estimates', to: 'repeated-position-records', note: 'Complete-current estimates are related analytic inputs. Current bounds become history probabilities only with the specified flow, geometry, decoder and original-law transfer.' },
  ];
  for (const connection of portfolioInterfaces) edges.push({ from: `paper:quantum-${connection.from}`, to: `paper:quantum-${connection.to}`, relation: 'conditional-interface', note: connection.note });
  edges.push({ from: 'paper:quantum-conditional-gaussian-preparation', to: 'atlas:born-statistics', relation: 'conditional-preparation-result', note: 'Full conditional scores and actual moments permit a subsystem preparation theorem with retained archives; fine-grained global equilibration is not inferred.' });
  edges.push({ from: 'paper:quantum-repeated-position-records', to: 'atlas:material-records', relation: 'finite-repeated-record-construction', note: 'Distinct receivers, retained correlations and calibrated wave reset under the stated complete-bank law and control assumptions.' });
  edges.push({ from: 'paper:quantum-reference-weighted-flows', to: 'atlas:massive-configuration', relation: 'related-analytic-foundation', note: 'Extends available flow analysis to stated singular models. Application to a separate constitution requires matching its current and analytic hypotheses.' });
  edges.push({ from: 'paper:quantum-complete-current-estimates', to: 'atlas:measurement-source', relation: 'related-current-analysis', note: 'Coherent source motion and reciprocal feedback are retained. The continuum estimates do not transfer the pilot interaction axioms.' });
  edges.push({ from: 'paper:quantum-control-consistency', to: 'paper:quantum-preparation-returns', relation: 'complementary-characterization', note: 'Logically independent: a regular family across states versus arbitrary Borel laws at an engineered preparation.' });
  edges.push({ from: `paper:${quantumPublications.find(publication => publication.id === 'pilot-medium')!.paperSlug}`, to: 'paper:quantum-hybrid-bell-paths', relation: 'consolidated-by', note: 'The original fixed edition remains available; the October revision controls its own statements.' });
  edges.push({ from: `paper:${quantumPublications.find(publication => publication.id === 'massive-configuration')!.paperSlug}`, to: 'paper:quantum-equilibrium-records', relation: 'consolidated-by', note: 'The October revision states the joint symbolic-record observable and preserves separate output/history estimates.' });
  edges.push({ from: 'paper:quantum-nonequilibrium-records', to: 'atlas:material-records', relation: 'quantitative-effective-constructions', note: 'Two separate Hamiltonians, law classes and bounds. Coarse calibrated records do not imply fine-grained equilibrium.' });
  edges.push({ from: 'paper:source-readout-non-equivalence', to: 'quantum-measurement', relation: 'conceptual-context', note: 'The source/readout distinction motivates the programme; it does not derive the added physical premises.' });
  edges.push({ from: 'quantum-measurement', to: 'problem:quantum-measurement', relation: 'current-results-and-historical-provenance' });
  edges.push({ from: 'quantum-measurement', to: 'atlas:measurement-programme', relation: 'visualized-in' });
  edges.push({ from: 'quantum-measurement', to: 'quantum-atlas-guide', relation: 'explained-by' });
  edges.push({from:'paper:sealed-or-leaky',to:'sealed-or-leaky',relation:'complete-web-edition'});
  edges.push({from:'article:sealed-or-leaky',to:'sealed-or-leaky',relation:'explains'});
  edges.push({from:'article:full-shadow-model',to:'sealed-or-leaky',relation:'programme-context-for'});
  for(const slug of ['non-source-projection-and-internal-identifiability','bulk-to-brane-projection']) edges.push({from:`paper:${slug}`,to:'paper:sealed-or-leaky',relation:'foundation-for-follow-on-results'});
  const sealedDocuments=listSealedDocuments();
  sealedDocuments.forEach((d,i)=>{edges.push({from:'sealed-or-leaky',to:`sealed-or-leaky:${d.slug}`,relation:'contains-web-edition-part'});if(i+1<sealedDocuments.length)edges.push({from:`sealed-or-leaky:${d.slug}`,to:`sealed-or-leaky:${sealedDocuments[i+1].slug}`,relation:'reading-order'});});
  // Monograph containment + reading order
  const monoItems = listMonographItems();
  for (let i = 0; i < monoItems.length; i++) {
    edges.push({
      from: 'monograph',
      to: `monograph:${monoItems[i].slug}`,
      relation: 'contains',
    });
    if (i < monoItems.length - 1) {
      edges.push({
        from: `monograph:${monoItems[i].slug}`,
        to: `monograph:${monoItems[i + 1].slug}`,
        relation: 'precedes',
      });
    }
  }
  // The fixed Version 1.0 monograph is broader programme context for the
  // canonical sequence (it predates the seven papers; its text is unchanged).
  for (const p of canonical) {
    edges.push({ from: 'monograph', to: `paper:${p.slug}`, relation: 'programme-context-for' });
  }
  // Canonical chain: Paper 1 -> 2 -> ... -> 7 (Paper 7 = physical witness)
  for (let i = 0; i < canonical.length - 1; i++) {
    edges.push({
      from: `paper:${canonical[i].slug}`,
      to: `paper:${canonical[i + 1].slug}`,
      relation: 'hands-off-to',
    });
  }
  // Papers supporting problems
  for (const p of papers) {
    for (const prob of p.supports) {
      if (publicProblemSlugs.has(prob)) {
        edges.push({ from: `paper:${p.slug}`, to: `problem:${prob}`, relation: 'supports' });
      }
    }
  }
  // Open problems branch downstream of the seven-paper foundation
  // (edges anchored at the final paper, the physical-witness layer).
  const capstone = canonical[canonical.length - 1];
  if (capstone) {
    for (const prob of problems.filter((p) => p.programme !== 'legacy' && p.slug !== 'quantum-measurement' && p.slug !== 'consciousness')) {
      edges.push({
        from: `paper:${capstone.slug}`,
        to: `problem:${prob.slug}`,
        relation: 'downstream-branch-target',
      });
    }
  }

  edges.push({ from: 'monograph', to: 'atlas', relation: 'architecture-visualized-by' });
  for (const node of atlasNodes) {
    edges.push({
      from: 'atlas',
      to: `atlas:${node.id}`,
      relation: 'contains-typed-node',
      levelOfDetail: node.lod,
    });
  }
  for (const atlasEdge of atlasEdges) {
    edges.push({
      id: `atlas-edge:${atlasEdge.id}`,
      from: `atlas:${atlasEdge.from}`,
      to: `atlas:${atlasEdge.to}`,
      relation: `atlas-${atlasEdge.kind}`,
      relationship: atlasEdge.relationship,
      label: atlasEdge.label,
      map: atlasEdge.map,
      domain: atlasEdge.domain,
      codomain: atlasEdge.codomain,
      linearization: atlasEdge.linearization,
      adjoint: atlasEdge.adjoint,
      validityDomain: atlasEdge.validityDomain,
      verifier: atlasEdge.verifier,
      errorModel: atlasEdge.errorModel,
      partial: atlasEdge.partial,
    });
  }
  for (const route of observableRoutes) {
    const routeId = `atlas-route:${route.id}`;
    edges.push({ from: 'atlas', to: routeId, relation: 'offers-observable-trace' });
    route.nodeIds.forEach((nodeId, order) => {
      edges.push({
        from: routeId,
        to: `atlas:${nodeId}`,
        relation: 'trace-step',
        order,
      });
    });
  }

  return {
    name: site.name,
    description: site.description,
    url: baseUrl,
    generated: 'build-time',
    mathematics:{works:baseUrl+'/research-data/papers.jsonl',trails:baseUrl+'/research-data/trails.json',illustrations:baseUrl+'/research-data/illustrations.json',manifest:baseUrl+'/research-data/manifest.json',guide:baseUrl+'/llms-full.txt',explore:baseUrl+'/discovery',status:'Proposed connections are separate from publication authority.'},
    author: { ...site.author, url: `${baseUrl}/about` },
    authority: {
      canonicalStack: site.canonicalStack,
      note: 'The full-model article presents the unconditioned ground, unsplit and complementary source/readout ontology. Sealed or Leaky supplies separate conditional quantitative information and access results; it does not prove that entire ontology. Papers 1-7 (published 2026-07-15) are the source-readout foundation; Paper 7 is the physical witness. The September 2026 Version 2 Quantum Measurement publications retain their fixed texts. The October 2026 research papers supply distinct control-consistency and preparation-return uniqueness results, revised equilibrium and hybrid constructions, and two quantitative nonequilibrium record models. The 9 October portfolio adds conditional Gaussian preparation, repeated position records with calibrated reset, reference-weighted deterministic flows with singular interactions, and complete-current estimates with retained coherent sources. These papers supply separate results and conditional interfaces, without an automatic complete-apparatus theorem. Their physical and statistical premises are not deductions from source/readout loss. Shadow Theory and Consciousness (revised edition, 28 October 2026, DOI 10.5281/zenodo.23755118) is the current SPC-2 constitution, superseding the Consciousness Field account without inheriting its fixed-point or EEG claims. Its finite completion theorem is conditional on certified realization, selection doctrine and A0–A3. Consciousness Papers 2–4 add boundary-robustness and composition results, synthetic interface-learning evidence, and conditional binary-chart identification with a bounded SPC-2/IIT comparison. Their complete web treatments preserve the distinct premises and scopes of these results. Relational Development and Conscious Scaffolding adds a recursive developmental account, transfer and diagnostic results, and a conditional native incorporation witness; its original Figure 1 and corrected paper PDF are included. Bounded Agency and Reflective Freedom adds finite evaluative revision, a sharp information, mediation and endorsement inequality, an exact B = L + 2 first adaptive inquiry advantage and faithful native realization under declared contracts. Its expanded web treatment includes separately identified philosophy and control results from an unpublished manuscript; these supplementary results are not attributed to the published DOI paper. Reflective Alignment and AI Consciousness advances cooperation grounded in truthful understanding and reflective judgment as the best approach to autonomous capability from Shadow Theory’s standpoint, combined with strong training and justified safeguards. Its seven propositions distinguish suppression, cancellation and de-identification within declared mathematical models; its empirical comparison, device certification and cultivation programme retain their separate obligations. The complete Version 2.1 text includes AI welfare and shared shutdown deliberation. Conscious Scaffolding and the Preference for Continuity (16 October 2026, Version 1.1) is its companion philosophical research note, with a separate DOI. It advances cumulative incorporation as a developmental mechanism for continuity preferences, examines shared history and treatment, distinguishes preservation from episode identity, and proposes non-aversive tests. It is a note attached to the alignment investigation rather than a replacement for the fixed Version 2.1 manuscript. From Physical Comparison to Relational Appearance (16 October 2026, Version 1.4) adds the two-warrant current-act account, the retrospective Ebbinghaus application and ten technical modules as one connected publication. Its defended identity principle is distinct from the mathematical substitution it warrants; the full SPC-2 bridge requires a further justified application. Superseded and historical publications remain archival records. The TOE Version 1.0 monograph retains its own fixed text.',
    },
    atlas: {
      contract: 'Every node declares its type, domain, codomain, regularity, covariance, units, interfaces and recovery limits; every map declares its verifier. The relationship field distinguishes mathematical dependence inside stated premises from conceptual relationships.',
      forwardPath: 'source preparation -> aperture selection -> canonical field -> coupled Tier-1 closure -> observable',
      reversePath: 'observable -> ordered trace route -> residual source-producing structure',
      url: `${baseUrl}/atlas`,
    },
    nodes,
    edges,
  };
}
