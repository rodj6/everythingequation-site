/** Install and verify script hashes against the artifacts the selected adapter serves. */
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'parse5';
import { browserHeaders, contentSecurityPolicy, HEADER_MARKER } from './security-policy.mjs';

// Vercel documents 2,048 routes per deployment (Hobby and Pro),
// including Build Output API rules. Retain headroom for platform routing.
// https://vercel.com/docs/limits#routes-created-per-deployment
export const CSP_ROUTE_RULE_BUDGET = 1900;

// Reviewed dynamic HTML Route Handlers that compute and emit their own
// per-response Content-Security-Policy (exact JSON-LD hash, zero inline scripts).
// Excluding only these exact paths from the global fallback CSP prevents
// `next start` / Vercel routing rules from overwriting the Route Handler's
// stricter per-document CSP while keeping non-CSP security headers on ^/.*$.
const DYNAMIC_CSP_ROUTE_HANDLERS = new Map([
  ['/research/common-arithmetic-integers/[chapter]/route', '/research/common-arithmetic-integers/[^/]+'],
  ['/research/reflective-mathematics/[chapter]/route', '/research/reflective-mathematics/[^/]+'],
  // One self-contained exhibition. Its own policy names its scripts by hash and allows no network access.
  ['/arithmetic/absolute-shtuka/route', '/arithmetic/absolute-shtuka'],
]);

function fallbackCspRegex(exclusions) {
  return exclusions.length ? `^(?!(?:${exclusions.join('|')})$)/.*$` : null;
}
function fallbackCspSource(exclusions) {
  if (!exclusions.length) return '/:path*';
  const stripped = exclusions.map(pattern => pattern.replace(/^\/+/, ''));
  return `/:path((?!(?:${stripped.join('|')})$).*)`;
}

const errorRoutes = new Set(['/404', '/500', '/_not-found', '/_global-error']);
const isError = document => errorRoutes.has(document.route) || errorRoutes.has(document.sourcePath);
const hashesForPolicy = (document, fallbackHashes) => isError(document) ? fallbackHashes : document.hashes;
const policyKey = key => key.toLowerCase() === 'content-security-policy';
const marked = rule => rule.headers && (Array.isArray(rule.headers)
  ? rule.headers.some(header => header.key.toLowerCase() === HEADER_MARKER)
  : Object.keys(rule.headers).some(key => key.toLowerCase() === HEADER_MARKER));

export function inlineScriptHashes(html) {
  const tree = parse(html, { sourceCodeLocationInfo: true });
  const hashes = new Set();
  function visit(node) {
    if (node.tagName === 'script' && !(node.attrs ?? []).some(attr => attr.name === 'src')) {
      const location = node.sourceCodeLocation;
      if (!location?.startTag || !location?.endTag) throw new Error('Unclosed inline script in built HTML');
      const source = html.slice(location.startTag.endOffset, location.endTag.startOffset);
      hashes.add(`'sha256-${createHash('sha256').update(source).digest('base64')}'`);
    }
    for (const child of node.childNodes ?? []) visit(child);
    if (node.content) visit(node.content);
  }
  visit(tree);
  return [...hashes].sort();
}

async function readOptionalJson(filename) {
  try { return JSON.parse(await fs.readFile(filename, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

async function filesEndingIn(directory, suffix) {
  const result = [];
  try {
    for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
      const filename = path.join(directory, entry.name);
      // Do not descend into traced .func assets or symlinked function bundles.
      if (entry.isDirectory() && !entry.name.endsWith('.func')) result.push(...await filesEndingIn(filename, suffix));
      else if (entry.isFile() && entry.name.endsWith(suffix)) result.push(filename);
    }
  } catch (error) { if (error.code !== 'ENOENT') throw error; }
  return result.sort();
}

function publicRoute(value) {
  if (typeof value !== 'string' || /[\\?#\u0000]/.test(value)) throw new Error(`Unsupported public route mapping: ${String(value)}`);
  const parts = value.split('/');
  if (parts.some(part => part === '.' || part === '..')) throw new Error(`Unsafe route traversal: ${value}`);
  const route = '/' + value.replace(/^\/+|\/+$/g, '');
  if (route.includes('//')) throw new Error(`Ambiguous public route: ${value}`);
  return route;
}

function relativeName(filename, directory) { return path.relative(directory, filename).split(path.sep).join('/'); }
function routeForHtml(filename, directory) {
  const relative = relativeName(filename, directory);
  return relative === 'index.html' ? '/' : publicRoute(relative.slice(0, -5));
}
function regexForRoute(route) {
  const escaped = route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return route === '/' ? '^/$' : `^${escaped}(?:/)?$`;
}
function within(directory, filename) {
  const relative = path.relative(directory, filename);
  if (relative === '..' || relative.startsWith('..' + path.sep) || path.isAbsolute(relative)) throw new Error('Fallback path traversal outside adapter output');
}

/** Shared discovery. Adapter output, when present, is authoritative over stale local HTML. */
async function discoverBuild(root) {
  const build = path.join(root, '.next');
  const manifest = await readOptionalJson(path.join(build, 'routes-manifest.json'));
  const prerender = await readOptionalJson(path.join(build, 'prerender-manifest.json'));
  if (manifest?.version !== 3 || !Array.isArray(manifest.headers) || !prerender?.routes) throw new Error('Unsupported Next.js routing manifest; review CSP integration before deploying');
  const outputRoot = path.join(build, 'output');
  const outputConfigPath = path.join(outputRoot, 'config.json');
  const config = await readOptionalJson(outputConfigPath);
  if (config && (config.version !== 3 || !Array.isArray(config.routes) || (config.overrides && (typeof config.overrides !== 'object' || Array.isArray(config.overrides))))) throw new Error('Unsupported Vercel build-output routing config');
  const documents = [];
  const byRoute = new Map();
  async function add(route, filename, extra = {}) {
    if (byRoute.has(route)) throw new Error(`Ambiguous duplicate HTML route mapping: ${route}`);
    const document = { route, filename, hashes: inlineScriptHashes(await fs.readFile(filename, 'utf8')), ...extra };
    documents.push(document); byRoute.set(route, document);
  }
  if (config) {
    const staticDir = path.join(outputRoot, 'static');
    for (const filename of await filesEndingIn(staticDir, '.html')) {
      const relative = relativeName(filename, staticDir);
      const override = config.overrides?.[relative];
      if (override !== undefined && (!override || typeof override !== 'object' || Array.isArray(override))) throw new Error(`Unsupported static HTML override: ${relative}`);
      const route = override && Object.hasOwn(override, 'path') ? publicRoute(override.path) : routeForHtml(filename, staticDir);
      await add(route, filename, { kind: 'static' });
    }
    const functionsDir = path.join(outputRoot, 'functions');
    for (const configFile of await filesEndingIn(functionsDir, '.prerender-config.json')) {
      const record = JSON.parse(await fs.readFile(configFile, 'utf8'));
      const type = Object.entries(record.initialHeaders ?? {}).find(([key]) => key.toLowerCase() === 'content-type')?.[1];
      const isHtml = typeof type === 'string' && /^text\/html(?:;|$)/i.test(type);
      if (!isHtml && !record.fallback?.endsWith?.('.html')) continue; // RSC, JSON, and static GET handlers.
      const name = relativeName(configFile, functionsDir).slice(0, -'.prerender-config.json'.length);
      const route = name === 'index' ? '/' : publicRoute(name);
      if (!record.initialHeaders || typeof record.initialHeaders !== 'object' || Array.isArray(record.initialHeaders) || Object.values(record.initialHeaders).some(value => typeof value !== 'string')) throw new Error(`Invalid HTML prerender initialHeaders: ${route}`);
      if (record.expiration !== false || record.partialFallback || record.chain) throw new Error(`ISR or partial fallback HTML is incompatible with build-time CSP hashes: ${route}`);
      if (typeof record.fallback !== 'string' || !record.fallback.endsWith('.html')) throw new Error(`Missing HTML prerender fallback: ${route}`);
      if (path.isAbsolute(record.fallback) || record.fallback.includes('\\') || record.fallback.split('/').includes('..')) throw new Error(`Fallback path traversal: ${route}`);
      const filename = path.resolve(path.dirname(configFile), record.fallback);
      within(functionsDir, filename);
      await add(route, filename, { kind: 'prerender', configFile, prerenderConfig: record, sourcePath: record.sourcePath });
    }
  } else {
    for (const directory of [path.join(build, 'server/app'), path.join(build, 'server/pages')]) {
      for (const filename of await filesEndingIn(directory, '.html')) await add(routeForHtml(filename, directory), filename, { kind: 'legacy' });
    }
  }
  if (!byRoute.has('/')) throw new Error('No static homepage found; refusing incomplete CSP build');
  for (const [route, record] of Object.entries(prerender.routes)) {
    if (record.initialRevalidateSeconds !== false && byRoute.has(route)) throw new Error(`ISR HTML is incompatible with build-time CSP hashes: ${route}`);
    if (record.dataRoute && /\.(?:rsc|json)$/.test(record.dataRoute) && !errorRoutes.has(route) && !byRoute.has(route)) throw new Error(`Missing rendered HTML for prerendered page: ${route}`);
  }
  for (const [route, record] of Object.entries(prerender.dynamicRoutes ?? {})) {
    if (record.fallback !== false) throw new Error(`Runtime fallback HTML needs a nonce strategy before deployment: ${route}`);
  }
  const appPaths = await readOptionalJson(path.join(build, 'server/app-paths-manifest.json'));
  for (const key of Object.keys(appPaths ?? {})) {
    if (!key.endsWith('/page') || key.includes('[') || key.startsWith('/_')) continue;
    const route = key.slice(0, -5) || '/';
    if (!byRoute.has(route)) throw new Error(`Non-static HTML needs a nonce strategy before deployment: ${route}`);
  }
  const dynamicCspExclusions = [];
  for (const [manifestKey, pathPattern] of DYNAMIC_CSP_ROUTE_HANDLERS) {
    const hasInAppPaths = Boolean(appPaths && Object.hasOwn(appPaths, manifestKey));
    let hasInAdapter = false;
    if (config) {
      try {
        await fs.access(path.join(outputRoot, 'functions', `${manifestKey.slice(1, -'/route'.length)}.func`));
        hasInAdapter = true;
      } catch {}
    }
    if (hasInAppPaths || hasInAdapter) dynamicCspExclusions.push(pathPattern);
  }
  // Immutable reader chapters have per-response policies. Next serves the
  // .meta headers, Vercel uses initialHeaders. Exclude only the finite set
  // of chapter paths actually built so a typo still gets the error CSP.
  const chapterPaths = new Map();
  const chapterPages = [];
  for (const document of documents) {
    const match = /^\/research\/([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(document.route);
    if (!match || isError(document) || document.kind === 'static') continue;
    const [, edition, chapter] = match;
    if (document.kind === 'legacy') {
      const entry = prerender.routes[document.route];
      if (!entry || entry.initialRevalidateSeconds !== false || !entry.dataRoute?.endsWith('.rsc') ||
          document.filename !== path.join(build, 'server/app/research', edition, chapter + '.html'))
        throw new Error('Expected immutable App Router reader: ' + document.route);
      document.metaPath = document.filename.replace(/\.html$/, '.meta');
      const meta = await readOptionalJson(document.metaPath);
      if (!meta || meta.postponed != null || (meta.status != null && meta.status !== 200) ||
          !meta.headers || meta.headers['x-nextjs-prerender'] !== '1')
        throw new Error('Missing or incompatible Next reader metadata: ' + document.route);
      document.meta = meta;
    }
    if (!chapterPaths.has(edition)) chapterPaths.set(edition, []);
    chapterPaths.get(edition).push(chapter);
    chapterPages.push(document);
  }
  for (const [edition, chapters] of chapterPaths) {
    dynamicCspExclusions.push('/research/' + edition + '/(?:' + chapters.sort().join('|') + ')');
  }
  dynamicCspExclusions.sort();
  documents.sort((a, b) => a.route.localeCompare(b.route, 'en'));
  const fallbackHashes = [...new Set(documents.filter(isError).flatMap(document => document.hashes))].sort();
  if (!documents.some(isError)) throw new Error('No static error-page HTML found; refusing incomplete CSP build');
  for (const hashes of [fallbackHashes, ...documents.map(document => hashesForPolicy(document, fallbackHashes))]) {
    if (Buffer.byteLength(contentSecurityPolicy(hashes)) > 12 * 1024) throw new Error('CSP exceeds conservative 12 KiB header budget');
  }
  // With a dedicated fallback rule the static error URLs already receive
  // exactly their combined error policy. No per-error override is needed.
  const manifestPages = dynamicCspExclusions.length
    ? documents.filter(document => !errorRoutes.has(document.route) && !chapterPages.includes(document))
    : documents;
  return { root, build, manifest, documents, chapterPages, manifestPages, dynamicCspExclusions, fallbackHashes, config, outputConfigPath };
}

// Only share a route when the *entire* policy is identical. Keep each
// alternative literal and bound the size of individual routing expressions.
function groupedRules(documents, fallbackHashes) {
  const groups = new Map();
  for (const document of documents) {
    const policy = contentSecurityPolicy(hashesForPolicy(document, fallbackHashes));
    if (!groups.has(policy)) groups.set(policy, []);
    groups.get(policy).push(regexForRoute(document.route).slice(1, -1));
  }
  const rules = [];
  for (const [policy, alternatives] of groups) {
    const emit = paths => rules.push({
      src: '^(?:' + paths.join('|') + ')$',
      headers: { 'Content-Security-Policy': policy, [HEADER_MARKER]: '1' },
      continue: true, caseSensitive: true,
    });
    let batch = [];
    let bytes = 6;
    for (const pattern of alternatives) {
      const size = Buffer.byteLength(pattern) + 1;
      if (size + 6 > 4096) throw new Error('CSP path expression too long');
      if (bytes + size > 4096) {
        emit(batch);
        batch = [];
        bytes = 6;
      }
      batch.push(pattern);
      bytes += size;
    }
    emit(batch);
  }
  return rules;
}

// The hit phase only runs on successful resolution. Keep the resource policy
// away from every HTML route and from errors, including a missing *.json URL.
const resourcePattern = String.raw`^/.*\.(?:aux|bbl|bib|css|docx|ico|jpe?g|js|jsonl?|lean|map|md|mp4|pdf|png|py|rsc|svg|tex|ttf|txt|webp|woff2?|xml|zip)/?$`;
const resourceRule = {
  src: resourcePattern,
  headers: { 'Content-Security-Policy': contentSecurityPolicy(), [HEADER_MARKER]: '1' },
  continue: true, important: true,
};

function adapterLayout({ config, documents, fallbackHashes }) {
  const common = browserHeaders().filter(header => !policyKey(header.key));
  const headers = Object.fromEntries(common.map(header => [header.key, header.value]));
  const statics = documents.filter(document => document.kind === 'static');
  const exact = groupedRules(statics, fallbackHashes);
  const commonRule = { src: '^/.*$', headers: { ...headers, [HEADER_MARKER]: '1' }, continue: true };
  const fallback = contentSecurityPolicy(fallbackHashes);
  const result = [commonRule, ...exact];
  let phase;
  let has404 = false;
  let hasHit = false;
  for (const rule of config.routes) {
    if (rule.handle) phase = rule.handle;
    const error = phase === 'error' && [404, 500].includes(rule.status) && Boolean(rule.dest);
    // Only generated header-only rules can be discarded. An error handler
    // must keep its destination, status and position across repeated installs.
    if (marked(rule) && !error) {
      if (!rule.continue || rule.dest || rule.handle || rule.status) throw new Error('Unexpected marked adapter route');
      continue;
    }
    const fields = { ...rule.headers };
    const policies = Object.keys(fields).filter(policyKey);
    if (policies.length > 1) throw new Error('Duplicate adapter CSP');
    for (const key of policies) {
      if (fields[key] !== contentSecurityPolicy() && !(error && previouslyGeneratedPolicy(fields, fields[key]))) {
        throw new Error('Unexpected adapter CSP policy; review rather than replace it');
      }
      delete fields[key];
    }
    if (error) {
      if (rule.status === 404) {
        const target = documents.find(d => d.route === rule.dest);
        if (!target || target.kind !== 'static' || !['/404', '/_not-found'].includes(rule.dest) ||
            !['/.*', '^/.*$'].includes(rule.src) || rule.has || rule.missing || rule.continue) {
          throw new Error('Unsupported Vercel 404 handler for CSP');
        }
        has404 = true;
      }
      // Preserve the serialized header order when reinstalling an existing policy.
      delete fields[HEADER_MARKER];
      fields['Content-Security-Policy'] = fallback;
      fields[HEADER_MARKER] = '1';
    }
    result.push(rule.headers || error ? { ...rule, headers: fields } : rule);
    if (rule.handle === 'hit') {
      if (hasHit) throw new Error('Duplicate adapter hit phase');
      hasHit = true;
      result.push(resourceRule);
    }
  }
  if (!has404 || !hasHit) throw new Error('Missing Vercel error or hit phase for CSP');
  return result;
}

function adapterCounts({ config, documents, fallbackHashes }) {
  const base = config.routes.filter(rule => !marked(rule) || rule.dest).length;
  const statics = documents.filter(d => d.kind === 'static');
  // Compare both routing-only strategies on exactly the same HTML and adapter.
  return {
    adapterBaseRouteCount: base,
    perPageRouteCount: base + 1 + documents.length,
    groupedRouteCount: base + 1 + groupedRules(documents, fallbackHashes).length,
    prerenderHeaderCount: documents.length - statics.length,
    staticPolicyRuleCount: groupedRules(statics, fallbackHashes).length,
  };
}

// Check response coverage independently of the grouping algorithm. In
// particular, a cached prerender must have ZERO matching route policies.
function verifyAdapterCoverage(routes, documents, fallbackHashes) {
  const policies = [];
  let phase;
  for (const rule of routes) {
    if (rule.handle) phase = rule.handle;
    if (!Object.keys(rule.headers ?? {}).some(policyKey)) continue;
    if (phase === 'error') {
      assertExpectedPolicy(rule.headers, contentSecurityPolicy(fallbackHashes), 'adapter error handler');
    } else {
      policies.push({ pattern: new RegExp(rule.src, rule.caseSensitive ? '' : 'i'), headers: rule.headers });
    }
  }
  for (const document of documents) {
    const expected = contentSecurityPolicy(hashesForPolicy(document, fallbackHashes));
    const cached = document.kind === 'prerender';
    if (cached) assertExpectedPolicy(document.prerenderConfig.initialHeaders, expected, 'prerender fallback ' + document.route);
    for (const url of document.route === '/' ? ['/'] : [document.route, document.route + '/']) {
      const matches = policies.filter(({ pattern }) => pattern.test(url));
      if (matches.length !== (cached ? 0 : 1)) throw new Error('Missing or competing adapter CSP for ' + url);
      if (!cached) assertExpectedPolicy(matches[0].headers, expected, 'static HTML ' + url);
    }
  }
}

function assertExpectedPolicy(headers, expected, context) {
  const entries = Object.entries(headers ?? {}).filter(([key]) => policyKey(key));
  if (entries.length !== 1 || entries[0][1] !== expected || headers[HEADER_MARKER] !== '1') throw new Error(`Missing or stale CSP in ${context}`);
}

function previouslyGeneratedPolicy(headers, value) {
  // If output already exists, the adapter keeps prerender metadata while
  // replacing its HTML fallback. Recompute our own strict policy, never an unknown or
  // relaxed policy. Verification alone continues to reject any stale hashes.
  if (headers[HEADER_MARKER] !== '1' || typeof value !== 'string') return false;
  const hashes = value.match(/'sha256-[A-Za-z0-9+/]{43}='/g) ?? [];
  const current = contentSecurityPolicy(hashes);
  // Output generated before the film embed carries frame-src 'none': the same
  // policy, only stricter, so it is ours to replace as well.
  return value === current || value === current.replace(/frame-src [^;]+/, "frame-src 'none'");
}

export async function verifyBuiltSecurityHeaders(root = process.cwd()) {
  const state = await discoverBuild(root);
  const { build, manifest, documents, manifestPages, dynamicCspExclusions, fallbackHashes, config } = state;
  if (manifest.headers.length > CSP_ROUTE_RULE_BUDGET) throw new Error('CSP header-route budget exceeded; review hosting limits before deploying');
  if (config && config.routes.length > CSP_ROUTE_RULE_BUDGET) throw new Error('Vercel CSP routing budget exceeded; review hosting limits before deploying');
  const report = JSON.parse(await fs.readFile(path.join(build, 'security-headers-report.json'), 'utf8'));
  const excludedRegex = fallbackCspRegex(dynamicCspExclusions);
  const expectedSource = fallbackCspSource(dynamicCspExclusions);
  const baseline = manifest.headers.find(rule => !marked(rule) && rule.source === expectedSource && (rule.headers ?? []).some(header => policyKey(header.key)));
  if (baseline?.headers.find(header => policyKey(header.key))?.value !== contentSecurityPolicy(fallbackHashes)) throw new Error('Missing or stale global fallback CSP');
  if (excludedRegex && baseline.regex !== excludedRegex) throw new Error('Missing or stale dynamic Route Handler CSP exclusion regex');
  const baselinePolicies = manifest.headers.filter(rule => !marked(rule)).flatMap(rule => (rule.headers ?? []).filter(header => policyKey(header.key)).map(header => ({ source: rule.source, ...(excludedRegex ? { regex: rule.regex } : {}), value: header.value })));
  if (!isDeepStrictEqual(baselinePolicies, [{ source: expectedSource, ...(excludedRegex ? { regex: excludedRegex } : {}), value: contentSecurityPolicy(fallbackHashes) }])) throw new Error('Competing or duplicate manifest CSP could overwrite generated hashes');
  for (const document of manifestPages) {
    const rules = manifest.headers.filter(rule => rule.source === document.route && marked(rule));
    if (rules.length !== 1 || rules[0].regex !== regexForRoute(document.route) || rules[0].headers.find(header => policyKey(header.key))?.value !== contentSecurityPolicy(hashesForPolicy(document, fallbackHashes))) throw new Error(`Missing or stale built CSP for ${document.route}`);
  }
  if (report.chapterPolicyCount !== state.chapterPages.length || report.headerRuleCount !== manifest.headers.length)
    throw new Error('Stale chapter or header inventory');
  for (const document of state.chapterPages) {
    if (manifest.headers.some(rule => rule.headers.some(h => policyKey(h.key)) && new RegExp(rule.regex).test(document.route)))
      throw new Error('Competing reader CSP for ' + document.route);
    if (document.meta) assertExpectedPolicy(document.meta.headers, contentSecurityPolicy(document.hashes), 'reader ' + document.route);
  }
  const generated = manifest.headers.filter(marked);
  if (generated.length !== manifestPages.length || documents.length !== report.documentCount || Boolean(config) !== report.buildOutputPatched) throw new Error('Static CSP document inventory changed after postbuild');
  if (config) {
    const expected = adapterLayout(state);
    if (!isDeepStrictEqual(config.routes, expected)) throw new Error('Missing, competing, stale, or reordered Vercel output CSP policies');
    verifyAdapterCoverage(config.routes, documents, fallbackHashes);
    for (const [key, value] of Object.entries(adapterCounts(state))) {
      if (report[key] !== value) throw new Error('Stale adapter CSP report: ' + key);
    }
    if (report.adapterRouteCount !== config.routes.length) throw new Error('Adapter CSP route count changed');
  }
  console.log(`Built security headers verified for ${documents.length} HTML routes (${config ? 'Vercel adapter output' : 'local Next output'}); no files changed.`);
  return documents.length;
}

export async function installSecurityHeaders(root = process.cwd()) {
  const state = await discoverBuild(root);
  const { build, manifest, documents, manifestPages, dynamicCspExclusions, fallbackHashes, config, outputConfigPath } = state;
  const existing = manifest.headers.filter(rule => !marked(rule));
  const excludedRegex = fallbackCspRegex(dynamicCspExclusions);
  const expectedSource = fallbackCspSource(dynamicCspExclusions);
  // A retained pre-migration manifest can still have only the streamed
  // handler exclusion. Replace that exact prior fallback on installation.
  const handlerPaths = dynamicCspExclusions.filter(pattern => [...DYNAMIC_CSP_ROUTE_HANDLERS.values()].includes(pattern));
  const allowedBaselineSources = new Set(['/:path*', expectedSource, fallbackCspSource(handlerPaths)]);
  const nextExisting = [];
  let baselineFound = false;
  for (const rule of existing) {
    const cspHeaders = (rule.headers ?? []).filter(header => policyKey(header.key));
    if (!cspHeaders.length) {
      nextExisting.push(rule);
      continue;
    }
    for (const header of cspHeaders) {
      if (!allowedBaselineSources.has(rule.source) || ![contentSecurityPolicy(), contentSecurityPolicy(fallbackHashes)].includes(header.value)) throw new Error('Unexpected existing CSP policy; review rather than replace it');
      baselineFound = true;
    }
    if (!excludedRegex) {
      nextExisting.push({
        ...rule,
        headers: rule.headers.map(header => policyKey(header.key) ? { ...header, value: contentSecurityPolicy(fallbackHashes) } : header),
      });
    } else {
      const nonCspHeaders = (rule.headers ?? []).filter(header => !policyKey(header.key));
      if (nonCspHeaders.length) nextExisting.push({ ...rule, headers: nonCspHeaders });
      nextExisting.push({
        source: expectedSource,
        regex: excludedRegex,
        headers: [{ key: 'Content-Security-Policy', value: contentSecurityPolicy(fallbackHashes) }],
      });
    }
  }
  if (!baselineFound) throw new Error('Missing configured baseline CSP; refusing incomplete protection');
  const marker = { key: HEADER_MARKER, value: '1' };
  for (const document of manifestPages) nextExisting.push({ source: document.route, regex: regexForRoute(document.route), headers: [{ key: 'Content-Security-Policy', value: contentSecurityPolicy(hashesForPolicy(document, fallbackHashes)) }, marker] });
  if (nextExisting.length > CSP_ROUTE_RULE_BUDGET) throw new Error('CSP header-route budget exceeded; review hosting limits before deploying');
  manifest.headers = nextExisting;
  if (config) {
    const counts = adapterCounts(state);
    console.log('Vercel adapter routing comparison', counts);
    config.routes = adapterLayout(state);
    if (config.routes.length > CSP_ROUTE_RULE_BUDGET) throw new Error('Vercel CSP routing budget exceeded; review hosting limits before deploying');
    for (const document of documents.filter(document => document.kind === 'prerender')) {
      const headers = document.prerenderConfig.initialHeaders;
      const expected = contentSecurityPolicy(hashesForPolicy(document, fallbackHashes));
      if (Object.keys(headers).filter(policyKey).length > 1) throw new Error('Duplicate prerender CSP: ' + document.route);
      for (const key of Object.keys(headers)) {
        if (policyKey(key)) {
          if (![contentSecurityPolicy(), expected].includes(headers[key]) && !previouslyGeneratedPolicy(headers, headers[key])) throw new Error(`Unexpected prerender CSP: ${document.route}`);
          delete headers[key];
        }
      }
      headers['Content-Security-Policy'] = expected; headers[HEADER_MARKER] = '1';
    }
    verifyAdapterCoverage(config.routes, documents, fallbackHashes);
  }
  for (const document of state.chapterPages) {
    if (!document.meta) continue; // Adapter prerenders were verified above.
    const { headers } = document.meta;
    const keys = Object.keys(headers).filter(policyKey);
    if (keys.length > 1 || (keys.length && !previouslyGeneratedPolicy(headers, headers[keys[0]])))
      throw new Error('Unexpected Next reader CSP: ' + document.route);
    if (keys.length && keys[0] !== 'content-security-policy') delete headers[keys[0]];
    headers['content-security-policy'] = contentSecurityPolicy(document.hashes);
    headers[HEADER_MARKER] = '1';
  }
  // All discovery/mapping/policy validation happens before writing any routing input.
  for (const document of state.chapterPages) {
    if (document.meta) await fs.writeFile(document.metaPath, JSON.stringify(document.meta));
  }
  await fs.writeFile(path.join(build, 'routes-manifest.json'), JSON.stringify(manifest));
  if (config) {
    await fs.writeFile(outputConfigPath, JSON.stringify(config));
    for (const document of documents.filter(document => document.kind === 'prerender')) await fs.writeFile(document.configFile, JSON.stringify(document.prerenderConfig));
  }
  const routes = documents.map(document => ({ route: document.route, kind: document.kind, scriptHashes: hashesForPolicy(document, fallbackHashes).length, documentScriptHashes: document.hashes.length, policyBytes: Buffer.byteLength(contentSecurityPolicy(hashesForPolicy(document, fallbackHashes))) }));
  const report = { generatedAt: new Date().toISOString(), nextVersion: JSON.parse(await fs.readFile(path.join(root, 'node_modules/next/package.json'), 'utf8')).version, documentCount: documents.length, chapterPolicyCount: state.chapterPages.length, headerRuleCount: nextExisting.length, adapterRouteCount: config?.routes.length ?? null, routeRuleBudget: CSP_ROUTE_RULE_BUDGET, maximumPolicyBytes: Math.max(...routes.map(row => row.policyBytes)), buildOutputPatched: Boolean(config), htmlLayout: config ? 'vercel-build-output' : 'legacy-next', routes };
  if (config) {
    Object.assign(report, adapterCounts(state));
    console.log(`Vercel routes: ${report.adapterRouteCount}/${CSP_ROUTE_RULE_BUDGET}, ${report.prerenderHeaderCount} policies in initialHeaders, ${report.staticPolicyRuleCount} static HTML rules.`);
  }
  await fs.writeFile(path.join(build, 'security-headers-report.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(`Static CSP installed for ${documents.length} HTML routes (${report.htmlLayout}); largest policy ${report.maximumPolicyBytes} bytes.`);
  return report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const action = process.argv.includes('--verify') ? verifyBuiltSecurityHeaders : installSecurityHeaders;
  action().catch(error => { console.error(error); process.exitCode = 1; });
}
