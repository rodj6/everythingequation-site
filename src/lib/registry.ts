import {sourcePapers,paperUrl} from '@/lib/source-readout';
import {paperIntegrations} from '@/config/paper-integrations';
import {continuityNote} from '@/lib/continuity-note';
import {relationalAwareness} from '@/lib/relational-awareness';
/**
 * CONTENT REGISTRY LOADER
 *
 * Reads content/papers.yaml and content/problems.yaml, merges cached Zenodo
 * metadata (.cache/zenodo.json), and exposes typed loaders used by every page.
 *
 * You normally never need to edit this file. To change site content, edit
 * the YAML registries and MDX files under content/ instead.
 */
import fs from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { quantumPublications } from '@/config/quantum';
import { quantumResearchPublications } from '@/config/quantum-research';
import { consciousnessPublication } from '@/config/consciousness';
import { development } from '@/lib/development';
import { agency } from '@/lib/agency';
import { alignment } from '@/lib/alignment';
import { researchPapers } from '@/lib/consciousness-research';
import { rhPublication } from '@/lib/riemann-hypothesis';
import { ads4Edition, newReadingEditions } from '@/config/new-reading-editions';
import editions from '@content/research-editions/catalog.json';

export type Visibility = 'draft' | 'public';
export type PaperCategory = 'canonical' | 'branch' | 'independent' | 'superseded' | 'historical';
export type Programme = 'featured' | 'additional' | 'legacy';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ZenodoMetadata {
  id: string;
  doi?: string;
  title?: string;
  url?: string;
  creators?: string[];
  description?: string;
  published?: string;
  files?: Array<{ filename: string; url: string }>;
}

export interface LoadedPaper {
  /** URL slug: /papers/<slug> */
  slug: string;
  /** Original registry identifier (e.g. paper:shadow:1 or paper:zenodo:123). */
  rawId: string;
  /** 1-7 for the canonical sequence; undefined otherwise. */
  number?: number;
  category: PaperCategory;
  status: Visibility;
  featured: boolean;
  /** Explicit title from YAML (canonical papers), with Zenodo title as fallback. */
  title?: string;
  subtitle?: string;
  role?: string;
  summary?: string;
  version?: string;
  date?: string;
  dateKind?: 'web-edition';
  zenodoId?: string;
  doi?: string;
  /** Complete local edition and original source downloads, when supplied. */
  webUrl?: string;
  pdfUrl?: string;
  supplementPdfUrl?: string;
  supplementUrl?: string;
  conceptDoi?: string;
  editionDomain?: string;
  texUrl?: string;
  reproducibilityZipUrl?: string;
  markdownUrl?: string;
  publisher?: { name: string; url?: string };
  recordLabel?: string;
  identifier?: string;
  researchProgramme?: 'quantum-measurement' | 'consciousness' | 'source-readout';
  /** Problem slugs this paper supports. */
  supports: string[];
  /** For superseded records: slug of the current canonical paper that replaced it. */
  supersededBy?: string;
  /** Cached Zenodo metadata, when available. */
  metadata: ZenodoMetadata | null;
  /** Whether a manual notes MDX exists at content/manual/papers/<slug>.mdx */
  hasNotes: boolean;
  /** Best display title (YAML title, else Zenodo title, else role, else slug). */
  displayTitle: string;
  /** Resolved DOI link if a DOI is known. */
  doiUrl: string | null;
  /** Resolved Zenodo record link if a record ID is known. */
  zenodoUrl: string | null;
}

export interface LoadedProblem {
  slug: string;
  rawId: string;
  title: string;
  domain?: string;
  programme: Programme;
  status: Visibility;
  maturity?: string;
  legacyNotes: boolean;
  /** Neutral statement of the research target. */
  target: string;
  /** Whether a manual notes MDX exists at content/manual/problems/<slug>.mdx */
  hasNotes: boolean;
}

// ---------------------------------------------------------------------------
// Internals
// ---------------------------------------------------------------------------

const ROOT = process.cwd();
const CACHE_PATH = path.join(ROOT, '.cache/zenodo.json');

async function loadZenodoCache(): Promise<Record<string, ZenodoMetadata>> {
  try {
    return JSON.parse(await fs.readFile(CACHE_PATH, 'utf8'));
  } catch {
    return {};
  }
}

async function saveZenodoCache(cache: Record<string, ZenodoMetadata>): Promise<void> {
  await fs.mkdir(path.dirname(CACHE_PATH), { recursive: true });
  await fs.writeFile(CACHE_PATH, JSON.stringify(cache, null, 2), 'utf8');
}

/**
 * Fetch metadata for a Zenodo record. Never throws; returns null on any
 * failure so builds succeed offline. A 5s timeout keeps builds fast.
 * Set SKIP_ZENODO=1 to skip all network fetches (cache-only builds).
 */
export async function fetchZenodo(record: string): Promise<ZenodoMetadata | null> {
  if (process.env.SKIP_ZENODO === '1') return null;
  try {
    const isId = /^\d+$/.test(record);
    const endpoint = isId
      ? `https://zenodo.org/api/records/${record}`
      : `https://zenodo.org/api/records/?q=doi:%22${encodeURIComponent(record)}%22`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(endpoint, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const rec: any = Array.isArray(data?.hits?.hits) ? data.hits.hits[0] : data;
    if (!rec) return null;
    return {
      id: rec.id?.toString() ?? record,
      doi: rec?.metadata?.doi ?? rec.doi ?? undefined,
      title: rec?.metadata?.title,
      url: rec?.links?.html,
      creators: (rec?.metadata?.creators || []).map(
        (c: any) => c.name || `${c.given_name ?? ''} ${c.family_name ?? ''}`.trim()
      ),
      description: rec?.metadata?.description,
      published: rec?.metadata?.publication_date,
      files: (rec?.files || []).map((f: any) => ({
        filename: f.key || f.filename,
        url: f?.links?.self,
      })),
    };
  } catch {
    return null;
  }
}

function hasManual(kind: 'papers' | 'problems' | 'pages', slug: string): boolean {
  return existsSync(path.join(ROOT, 'content', 'manual', kind, `${slug}.mdx`));
}

// ---------------------------------------------------------------------------
// Papers
// ---------------------------------------------------------------------------

let papersPromise: Promise<LoadedPaper[]> | null = null;

async function loadPapersUncached(): Promise<LoadedPaper[]> {
  const source = await fs.readFile(path.join(ROOT, 'content/papers.yaml'), 'utf8');
  const doc = yaml.load(source) as any;
  const items: any[] = Array.isArray(doc) ? doc : doc?.papers ?? [];
  const cache = await loadZenodoCache();
  let cacheChanged = false;

  const catalogEditions = editions as Array<{
    id: string;
    title: string;
    author: string;
    domain: string;
    doi?: string | null;
    conceptDoi?: string | null;
    identifier?: string | null;
    publisher?: { name: string; url?: string };
    recordUrl: string;
    date: string;
    version?: string | null;
    pages: number;
    pdf: string;
    tex?: string | null;
    reproducibilityZip?: string | null;
    supplement?: string | null;
  }>;

  const loaded: LoadedPaper[] = [];
  for (const raw of items) {
    const rawId: string = raw.id || '';
    let slug: string = raw.slug || rawId.replace(/^paper:/, '').replace(/:/g, '-');
    const edition = rawId.startsWith('paper:edition:') ? catalogEditions.find(p => p.id === slug) : undefined;
    const expectedRecordUrl = raw.recordUrl ?? (raw.zenodo != null ? 'https://zenodo.org/records/' + raw.zenodo : undefined);
    if (rawId.startsWith('paper:edition:') && (!edition || rawId !== 'paper:edition:' + slug ||
      (edition.doi ?? null) !== (raw.doi ?? null) || edition.title !== raw.title || edition.date !== raw.date ||
      edition.pdf !== raw.pdfUrl || (edition.tex ?? null) !== (raw.texUrl ?? null) ||
      (edition.reproducibilityZip ?? null) !== (raw.reproducibilityZipUrl ?? null) ||
      raw.webUrl !== '/research/' + slug || edition.recordUrl !== expectedRecordUrl ||
      // A catalog version such as "Edition 1.0" or "Revision 02" already names itself.
      (edition.version ? (/^(?:Edition|Revision|Version)\b/.test(edition.version) ? edition.version : 'Version ' + edition.version) : undefined) !== raw.version)) {
      throw new Error('Reconcile papers.yaml with research-editions/catalog.json for ' + rawId);
    }
    const quantumResearch = quantumResearchPublications.find(p => p.paperSlug === slug);
    const quantum = quantumPublications.find((publication) => publication.paperSlug === slug);
    const consciousness = slug === consciousnessPublication.paperSlug ? consciousnessPublication : undefined;
    const research = researchPapers.find((paper) => paper.id === raw.researchPaperId);
    const developmental = slug === development.paperSlug ? development : undefined;
    const agential = slug === agency.paperSlug ? agency : undefined;
    const relational = slug === relationalAwareness.paperSlug ? relationalAwareness : undefined;
    const integrated = paperIntegrations.find(p=>p.paperSlug===slug);
    const rh = slug === 'riemann-hypothesis' ? rhPublication : undefined;
    const readingEdition = newReadingEditions.find(edition => edition.id === slug);
    const continuity = slug === continuityNote.paperSlug ? continuityNote : undefined;
    const reflective = slug === alignment.paperSlug ? alignment : undefined;
    const publication = quantumResearch ?? quantum ?? consciousness;
    const knownDoi = rh?.doi ?? (readingEdition?.zenodoUrl ? readingEdition.doi : undefined);
    const zenodoId: string | undefined = knownDoi?.split('.').at(-1) ?? quantumResearch?.doi.split('.').at(-1) ?? research?.doi.split('.').at(-1) ?? quantum?.doi.split('.').at(-1) ?? (raw.zenodo != null ? String(raw.zenodo) : undefined);

    // Publication metadata: editions first (including non-Zenodo/Hexagon), cache/network fallback for legacy Zenodo records.
    let metadata: ZenodoMetadata | null = null;
    if (edition) {
      const texFilename = edition.tex
        ? (edition.tex.endsWith('.zip') ? path.basename(edition.tex) : slug + '.tex')
        : null;
      metadata = {
        id: zenodoId ?? edition.identifier ?? edition.id,
        title: edition.title,
        ...(edition.doi ? { doi: edition.doi } : {}),
        url: edition.recordUrl,
        creators: [edition.author],
        published: edition.date,
        files: [
          { filename: slug + '.pdf', url: edition.pdf },
          ...(edition.tex && texFilename ? [{ filename: texFilename, url: edition.tex }] : []),
          ...(edition.reproducibilityZip ? [{ filename: path.basename(edition.reproducibilityZip), url: edition.reproducibilityZip }] : []),
          ...(edition.supplement ? [{ filename: 'Public supplement', url: edition.supplement }] : []),
        ],
      };
    } else if (rh) {
      // DataCite and the public Zenodo record confirm this deposit's title and date.
      metadata = {
        id: zenodoId!,
        doi: rh.doi,
        title: rh.citationTitle,
        url: `https://zenodo.org/records/${zenodoId}`,
        creators: ['Jeremy Rodgers'],
        published: rh.date,
      };
    } else if (readingEdition) {
      metadata = {
        id: zenodoId ?? readingEdition.doi,
        title: readingEdition.zenodoTitle ?? readingEdition.citationTitle ?? readingEdition.title,
        doi: readingEdition.doi,
        url: readingEdition.zenodoUrl,
        creators: [readingEdition.author],
        published: readingEdition.publicationDate,
      };
    } else if (integrated) {
      metadata={id:integrated.doi,doi:integrated.doi,title:integrated.title,creators:[integrated.author],published:integrated.date,files:[{filename:'Original publication PDF',url:integrated.pdfUrl},{filename:'Complete Markdown',url:integrated.markdownUrl},...(integrated.supplementUrl?[{filename:'Public verification archive',url:integrated.supplementUrl}]:[])]};
    } else if (continuity) {
      metadata={id:continuity.doi,doi:continuity.doi,title:continuity.title,creators:[continuity.author],published:continuity.date,files:[{filename:"Research note PDF",url:continuity.pdfUrl}]};
    } else if (relational) {
      metadata = {id:relational.doi,doi:relational.doi,title:relational.fullTitle,creators:[relational.author],published:relational.date,files:[{filename:'Main paper PDF',url:relational.pdfUrl},{filename:'Technical supplement PDF',url:relational.supplementPdfUrl}]};
    } else if (reflective) {
      metadata = {id: reflective.doi, doi: reflective.doi, title: reflective.fullTitle, creators: [reflective.author], published: reflective.date};
    } else if (agential) {
      metadata = {id: agential.doi, doi: agential.doi, title: agential.fullTitle, creators: [agential.author], published: agential.date};
    } else if (developmental) {
      metadata = {id: developmental.doi, doi: developmental.doi, title: developmental.fullTitle, creators: [developmental.author], published: developmental.date};
    } else if (quantumResearch && zenodoId) {
      metadata = { id: zenodoId, doi: quantumResearch.doi, title: quantumResearch.title, url: quantumResearch.zenodoUrl, creators: [quantumResearch.author], published: quantumResearch.published, files: [{filename: `${quantumResearch.id}.pdf`, url: quantumResearch.pdfUrl}, {filename: `${quantumResearch.id}.md`, url: quantumResearch.markdownUrl}] };
    } else if (quantum && zenodoId) {
      metadata = {
        id: zenodoId, doi: quantum.doi, title: quantum.title,
        url: quantum.zenodoUrl, creators: [quantum.author], published: quantum.published,
        files: [
          { filename: `${quantum.id}.pdf`, url: quantum.pdfUrl },
          { filename: `${quantum.id}.tex`, url: quantum.texUrl },
          { filename: `${quantum.id}.md`, url: quantum.markdownUrl },
        ],
      };
    } else if (consciousness) {
      // Supplied publication identity is authoritative. Do not fetch or invent
      // additional live-record metadata when independent verification failed.
      metadata = {
        id: consciousness.doi, doi: consciousness.doi, title: consciousness.title,
        creators: [consciousness.author], published: consciousness.published,
      };
    } else if (research) {
      metadata = {
        id: research.doi, doi: research.doi, title: research.title,
        creators: [consciousnessPublication.author], published: research.date,
      };
    } else if (zenodoId) {
      if (cache[slug]) {
        metadata = cache[slug];
      } else {
        metadata = await fetchZenodo(zenodoId);
        if (metadata) {
          cache[slug] = metadata;
          cacheChanged = true;
        }
      }
    }

    const doi: string | undefined = (rh?.doi ?? readingEdition?.doi ?? integrated?.doi ?? research?.doi ?? publication?.doi ?? raw.doi ?? metadata?.doi) || undefined;
    const title: string | undefined = (readingEdition ? readingEdition.citationTitle ?? readingEdition.title : undefined) ?? integrated?.title ?? research?.title ?? publication?.title ?? raw.title ?? metadata?.title ?? undefined;
    const category: PaperCategory =
      raw.category === 'canonical' || raw.category === 'branch' || raw.category === 'independent' || raw.category === 'superseded'
        ? raw.category
        : 'historical';

    const editionPublisher = edition
      ? (edition.publisher ?? (edition.recordUrl?.includes('hexagon') ? { name: 'Hexagon', url: 'https://hexagonmath.org' } : { name: 'Zenodo', url: 'https://zenodo.org' }))
      : undefined;
    const recordLabel = editionPublisher?.name ?? (zenodoId ? 'Zenodo' : undefined);
    const identifier = edition?.identifier ?? doi ?? undefined;
    const sourceReadout = sourcePapers().find(p=>p.slug===slug);
    loaded.push({
      slug,
      rawId,
      number: research?.number ?? (typeof raw.number === 'number' ? raw.number : undefined),
      category,
      status: raw.visibility === 'public' ? 'public' : 'draft',
      featured: Boolean(raw.featured),
      title,
      subtitle: publication?.subtitle ?? raw.subtitle,
      role: raw.role,
      summary: rh?.description ?? readingEdition?.description ?? raw.summary,
      version: rh ? `Version ${rh.version}` : quantumResearch ? quantumResearch.version : research ? `Version ${research.version}` : publication ? (consciousness ? publication.version : `Version ${publication.version}`) : raw.version,
      date: rh?.date ?? readingEdition?.publicationDate ?? research?.date ?? publication?.published ?? raw.date ?? metadata?.published,
      dateKind: raw.dateKind,
      webUrl: sourceReadout ? paperUrl(sourceReadout) : rh?.route ?? readingEdition?.route ?? integrated?.url ?? research?.url ?? publication?.webUrl ?? raw.webUrl,
      pdfUrl: rh?.pdfUrl ?? readingEdition?.pdfUrl ?? sourceReadout?.pdfUrl ?? integrated?.pdfUrl ?? research?.pdfUrl ?? publication?.pdfUrl ?? raw.pdfUrl,
      supplementPdfUrl: raw.supplementPdfUrl,
      supplementUrl: edition?.supplement ?? undefined,
      editionDomain: edition?.domain,
      conceptDoi: edition?.conceptDoi ?? raw.conceptDoi ?? undefined,
      texUrl: sourceReadout?.texUrl ?? research?.texUrl ?? publication?.texUrl ?? raw.texUrl,
      reproducibilityZipUrl: edition?.reproducibilityZip ?? raw.reproducibilityZipUrl ?? undefined,
      markdownUrl: rh?.markdownUrl ?? readingEdition?.markdownUrl ?? sourceReadout?.markdownUrl ?? integrated?.markdownUrl ?? research?.markdownUrl ?? publication?.markdownUrl ?? raw.markdownUrl,
      publisher: editionPublisher,
      recordLabel,
      identifier,
      researchProgramme: slug===ads4Edition.id || slug==='yang-mills'||sourceReadout || integrated?.programme === 'source-readout' ? 'source-readout' : quantum || quantumResearch ? 'quantum-measurement' : consciousness || research || developmental || agential || reflective || relational || continuity || integrated ? 'consciousness' : undefined,
      zenodoId,
      doi,
      supports: Array.isArray(raw.supports)
        ? raw.supports.map((p: any) =>
            typeof p === 'string' && p.startsWith('problem:') ? p.slice(8) : String(p)
          )
        : [],
      metadata,
      supersededBy: typeof raw.supersededBy === 'string' ? raw.supersededBy : undefined,
      hasNotes: hasManual('papers', slug),
      displayTitle: title ?? raw.role ?? slug,
      doiUrl: doi ? `https://doi.org/${doi}` : null,
      zenodoUrl: metadata?.url ?? raw.recordUrl ?? (zenodoId ? `https://zenodo.org/records/${zenodoId}` : null),
    });
  }

  if (cacheChanged) {
    try {
      await saveZenodoCache(cache);
    } catch {
      /* read-only FS at runtime is fine */
    }
  }
  return loaded;
}

export async function loadPapers(): Promise<LoadedPaper[]> {
  if (!papersPromise) papersPromise = loadPapersUncached();
  return papersPromise;
}

export async function getCanonicalPapers(): Promise<LoadedPaper[]> {
  const papers = await loadPapers();
  return papers
    .filter((p) => p.category === 'canonical' && p.status === 'public')
    .sort((a, b) => (a.number ?? 99) - (b.number ?? 99));
}

export async function getPaper(slug: string): Promise<LoadedPaper | undefined> {
  const papers = await loadPapers();
  return papers.find((p) => p.slug === slug);
}

// ---------------------------------------------------------------------------
// Problems
// ---------------------------------------------------------------------------

let problemsPromise: Promise<LoadedProblem[]> | null = null;

async function loadProblemsUncached(): Promise<LoadedProblem[]> {
  const source = await fs.readFile(path.join(ROOT, 'content/problems.yaml'), 'utf8');
  const doc = yaml.load(source) as any;
  const items: any[] = Array.isArray(doc) ? doc : doc?.problems ?? [];

  return items.map((raw: any): LoadedProblem => {
    const slug: string = raw.slug || String(raw.id).replace(/^problem:/, '');
    const programme: Programme =
      raw.programme === 'featured' || raw.programme === 'legacy'
        ? raw.programme
        : 'additional';
    return {
      slug,
      rawId: raw.id ?? slug,
      title: raw.title ?? slug,
      domain: raw.domain,
      programme,
      status: raw.status === 'public' ? 'public' : 'draft',
      maturity: raw.maturity,
      legacyNotes: Boolean(raw.legacy_notes),
      target: raw.target ?? raw.direct_answer ?? '',
      hasNotes: hasManual('problems', slug),
    };
  });
}

export async function loadProblems(): Promise<LoadedProblem[]> {
  if (!problemsPromise) problemsPromise = loadProblemsUncached();
  return problemsPromise;
}

export async function getProblem(slug: string): Promise<LoadedProblem | undefined> {
  const problems = await loadProblems();
  return problems.find((p) => p.slug === slug);
}
