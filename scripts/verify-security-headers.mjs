/** Verify actual production GET responses against their CSP, not just config. */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { contentSecurityPolicy, HEADER_MARKER } from './security-policy.mjs';
import { inlineScriptHashes } from './security-headers.mjs';

const base = process.argv[2] ?? 'http://localhost:3000';
const report = JSON.parse(await fs.readFile('.next/security-headers-report.json', 'utf8'));
const missing = new Set(['/__security_missing_route__', '/__security_missing_route__.json']);
const resources = ['/sitemap.xml', '/feed.xml', '/llms.txt', '/graph.json'];
const routes = [...new Set([...report.routes.map(row => row.route).filter(route => !route.startsWith('/_')), ...missing, ...resources, '/research'])];
// A separately built preview can have a different build ID and error scripts.
// When serving these exact artifacts, compare the complete error policy too.
const sameBuild = process.argv.includes('--same-build');
const manifest = sameBuild && JSON.parse(await fs.readFile('.next/routes-manifest.json', 'utf8'));
const errorPolicy = sameBuild && manifest.headers.find(r => r.headers.some(h => h.key.toLowerCase() === 'content-security-policy') && !r.headers.some(h => h.key.toLowerCase() === HEADER_MARKER))
  ?.headers.find(h => h.key.toLowerCase() === 'content-security-policy')?.value;
const results = [];
const queue = [...routes];

async function verifyRoute(route) {
  const response = await fetch(new URL(route, base), { redirect: 'manual', signal: AbortSignal.timeout(30_000) });
  const html = await response.text();
  // Direct internal error-document URLs differ between next start and the
  // adapter's static assets. The unknown route must still return a real 404.
  const expectedStatuses = ['/404', '/500'].includes(route) ? [200, 404, 500] : missing.has(route) ? [404] : route === '/research' ? [308] : [200];
  assert.ok(expectedStatuses.includes(response.status), `${route}: unexpected HTTP status ${response.status}`);
  const policy = response.headers.get('content-security-policy');
  if (route === '/research') {
    // Both platforms must keep the fixed same-origin destination. Their redirect
    // body templates differ; neither should contain executable script markup.
    assert.equal(new URL(response.headers.get('location') ?? '', base).href, new URL('/research-map', base).href);
    assert.doesNotMatch(html, /<script[\s>]/i);
    assert.equal(inlineScriptHashes(html).length, 0);
    return { route, status: response.status, fixedLocalRedirect: '/research-map', documentPolicyApplicable: false, policyPresent: Boolean(policy), inlineScriptsCovered: 0 };
  }
  assert.ok(policy, `${route}: missing enforced CSP`);
  assert.equal(response.headers.get('x-frame-options'), 'DENY', `${route}: framing restriction`);
  assert.equal(response.headers.get('x-content-type-options'), 'nosniff', `${route}: nosniff`);
  assert.equal(response.headers.get('referrer-policy'), 'strict-origin-when-cross-origin', `${route}: referrer`);
  assert.match(response.headers.get('permissions-policy') ?? '', /xr-spatial-tracking=\(\)/, `${route}: permissions`);
  // Fetch folds repeated headers into a comma-separated value. The site's
  // policy contains no commas. Every policy in such a list would be enforced.
  assert.ok(!policy.includes(','), route + ': multiple enforced policies');
  const scripts = policy.split(';').find(value => value.trim().startsWith('script-src '));
  assert.ok(scripts, `${route}: script policy missing`);
  assert.doesNotMatch(scripts, /unsafe-inline|unsafe-eval/, `${route}: executable-script policy relaxed`);
  assert.match(policy, /script-src-attr 'none'/, `${route}: script attributes allowed`);
  assert.match(policy, /frame-ancestors 'none'/, `${route}: embedding allowed`);
  const isHtml = response.headers.get('content-type')?.includes('text/html');
  const error = ['/404', '/500'].includes(route) || missing.has(route);
  if (error && sameBuild) assert.equal(policy, errorPolicy, route + ': unexpected error-page policy');
  if (!resources.includes(route)) assert.ok(isHtml, route + ': expected an HTML response');
  const hashes = isHtml ? inlineScriptHashes(html) : null;
  if (isHtml) {
    if (!error) assert.equal(policy, contentSecurityPolicy(hashes), route + ': served CSP differs from this document');
    for (const hash of hashes) assert.ok(scripts.includes(hash), `${route}: served inline script missing from CSP: ${hash}`);
  }
  return { route, status: response.status, policyBytes: Buffer.byteLength(policy), inlineScriptsCovered: hashes?.length ?? null };
}

async function worker() {
  while (queue.length) {
    const route = queue.shift();
    try { results.push({ passed: true, ...await verifyRoute(route) }); }
    catch (error) { results.push({ route, passed: false, error: error.message }); }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
results.sort((a, b) => a.route.localeCompare(b.route));
await fs.mkdir('tmp', { recursive: true });
const failures = results.filter(row => !row.passed);
await fs.writeFile(path.join('tmp', 'security-header-verification.json'), JSON.stringify({ checkedAt: new Date().toISOString(), base, checked: results.length, failures: failures.length, results }, null, 2));
console.log(`Served security headers: ${results.length - failures.length}/${results.length} routes passed.`);
for (const failure of failures) console.error(`${failure.route}: ${failure.error}`);
if (failures.length) process.exitCode = 1;
