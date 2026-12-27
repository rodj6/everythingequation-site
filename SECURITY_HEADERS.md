# Browser policy and static-build integration

Updated 19 December 2026. This describes the build in the repository.
Hosted responses need a separate preview check.

## Why this approach preserves the existing site

The site pre-renders its publication HTML. A per-request nonce would require
dynamic rendering and change its CDN and hosting behavior. Instead, the build
derives SHA-256 hashes from the exact inline script bytes in each completed HTML
document, including Next.js bootstrap/Flight data and JSON-LD. Its response policy
allows those scripts and same-origin script files. It does not allow arbitrary
inline executable scripts, event-handler attributes or `eval` in production.

The policy keeps styles separate: `style-src 'self' 'unsafe-inline'` accommodates
KaTeX layouts and React/Three inline style attributes. This permits inline CSS;
it does not grant inline JavaScript permission. Images can use same-origin,
`data:` and `blob:` resources; fonts, fetches, media and script files remain
same-origin. Blob workers are permitted for trusted application code. Framing,
objects, base elements and embedded frames are blocked. Forms are same-origin.

The Atlas uses fullscreen and clipboard operations. Fullscreen remains available
to the same origin. Camera, microphone, geolocation, payment, display capture and
XR spatial tracking are disabled. The policy does not disable WebGL.

No legitimate site embedding feature was found in this implementation. The
framing policy is `frame-ancestors 'none'` and `X-Frame-Options: DENY`. Downloaded
PDFs can still be opened directly; embedding them in a frame is not enabled.

## Build and serving contract

- `next.config.mjs` configures browser headers on all routes and disables the
  unused Next image-optimization API with `images.unoptimized: true`.
- `scripts/security-policy.mjs` owns the shared resource restrictions.
- `npm run build` invokes `postbuild`, which runs
  `scripts/security-headers.mjs`. It discovers the HTML served by the selected
  output layout, parses it with parse5 using source offsets, and hashes the exact
  script text. Without adapter output, it reads `.next/server/app` and
  `.next/server/pages` and appends exact-route policies to
  `.next/routes-manifest.json` after the global policy. Immutable reader
  chapters use their own prerender response metadata as described below.
- Vercel's `onBuildComplete` adapter runs inside `next build`, before npm runs
  `postbuild`. With this adapter enabled, Next.js 16.4.2 uses a hashed
  `.next/server/route-cache` layout. The adapter has already copied the served
  artifacts into `.next/output` when postbuild starts. Legacy HTML directories
  can therefore be absent even after a successful static build.
- When `.next/output/config.json` exists, that Build Output API v3 output is
  authoritative. Discovery reads HTML from `.next/output/static`, respecting
  each static override's public `path`, and the HTML fallbacks named by
  `.next/output/functions/**/*.prerender-config.json`. The prerender filename
  gives the public route, with only root `index` mapped to `/`. Its `sourcePath`
  can name a dynamic parent such as `/papers/[slug]` and is not used as the child
  URL. Traced `.func` assets and RSC/JSON outputs are excluded.
- The Next manifest keeps its own local policies. The Vercel output uses
  [initialHeaders](https://vercel.com/docs/build-output-api/primitives) for
  each immutable HTML prerender. The only hash list allowed for a regular
  page is the one computed from its own HTML. Each such response must match
  zero CSP header routes. The catch-all keeps the other browser restrictions.
- Static HTML uses anchored, escaped path alternatives. Paths can share a
  rule only when the complete policies agree. Each static HTML path must
  match exactly one policy. A separate rule in the adapter's hit phase
  protects file resources. A collision with any HTML route fails the build.
- The existing error handlers carry the policy for the error templates.
  A missing path, even one ending in .json, must get the error policy.
  Only error documents share their hashes because requesting a generated
  error path such as `/500` can return the 404 template. No error policy
  is installed as an adapter-wide default.
- `/arithmetic/absolute-shtuka` is a Route Handler that streams one verified,
  self-contained HTML file. It sets its own policy: `default-src 'none'`, its
  own scripts by exact hash, no network access, and embedded (`data:`) fonts and
  pictures only. The path is listed exactly in `scripts/security-headers.mjs`;
  no other route may use that exception. `scripts/absolute-shtuka.test.mjs`
  checks that the policy and the served file agree.
- `vercel.json` explicitly selects `npm run build`. Do not replace this with a
  direct `next build`, skip npm lifecycle scripts, or deploy a stale `.next` tree.
- `npm run verify:security` checks the generated policies without changing files.
  `node scripts/verify-security-headers.mjs <base-url>` checks actual served GET
  headers and inline-script coverage, including a missing path and a redirect.
  The fixed `/research` redirect is checked separately for status 308 and the
  literal `/research-map` destination. Local Next and adapter routing can apply
  headers at different points, so inspect its actual response after deployment.

Hash policies are specific to a build. The step fails on unsupported manifest
schemas, missing homepage/error HTML, ambiguous or unsafe route mappings,
missing fallbacks, ISR or partial HTML, a new non-static literal page, more than
1,900 local header or Vercel output route rules, or a policy above the conservative
12 KiB per-header budget. The rule ceiling leaves 148 rules of headroom below
[Vercel’s documented 2,048-route limit](https://vercel.com/docs/limits#routes-created-per-deployment)
for Hobby and Pro. Per-document hash policies and error coverage remain intact.
Verification checks exact generated rule ordering, competing CSP rules, cached
prerender response policies and changed HTML, rather than merely finding hashes
somewhere in the route table. Its report is
`.next/security-headers-report.json`. For an adapter build, compare these fields
from the same run.

| Field | Count |
| --- | --- |
| `adapterBaseRouteCount` | Rules supplied by the builder |
| `perPageRouteCount` | Total under the former per-page scheme |
| `groupedRouteCount` | Total if every document still used a rule, grouping identical policies only |
| `adapterRouteCount` | Actual total in `.next/output/config.json` |
| `prerenderHeaderCount` | Immutable HTML responses protected by their own metadata |
| `staticPolicyRuleCount` | Exact rules for static HTML |
| `headerRuleCount` | Separate local Next manifest count |

For an accessible preview, run `node scripts/verify-security-headers.mjs https://<preview-host>`
using the same revision's build inventory. The check expects direct access to the site.
It rejects combined enforced policies and compares the script allowlist with
each regular HTML response. Add `--same-build` after the base URL when serving
the exact artifacts in the local build directory. This also requires the full
error policy to match the verified manifest, including on missing .json paths.
Load the homepage, a new reader, an older reader and a missing path
in a browser to check script execution and navigation.

New runtime-generated HTML, ISR, third-party
resources, URL base paths or changes to hosting adapters require a reviewed
policy change and another browser/HTTP verification pass.

## Routing measurements for the 15 December 2026 fix

The local build of `05ae93f` with the header fix used Next.js 16.4.5 and
`@vercel/next@24.0.0`. On Windows the test harness used directory junctions
for function symlinks and normalized relative fallback paths during export.
The harness lives outside the project.

The adapter supplied 76 entries. On the same 1,838 HTML documents the old
generator produced a total of 1,915. Grouping identical policies saved only
two entries because only the three error documents shared a policy.
The final `.next/output/config.json` has **79 entries**. The three additions
cover shared browser headers, static error documents and successful file
requests. Existing error handlers keep their destinations. All 1,836
immutable HTML prerenders use their own `initialHeaders`. The largest
policy was 5,394 bytes. The separate Next manifest has 1,841 header rules,
which are checked against the same 1,900 ceiling independently.

The read-only verifier passed for all 1,838 HTML documents. A local HTTP
model of the generated Vercel output passed 1,844 GET checks. Chrome
received one enforced policy and reported zero CSP violations in 13 checks,
including the homepage, the three new arithmetic readers, older readers,
`/404`, `/500` and two missing paths. The model served local assets with
external network access blocked and hosted analytics stubbed. A hosted
Vercel preview still needs to confirm edge behavior.

The inventory comparison retained all 1,882 Next paths, the existing
redirects, every HTML body, 83 PDFs and 1,055 research data files.
Both the sitemap and `graph.json` matched the original adapter output.

## Adapter compatibility

The build report records the installed Next version. The October 2026
clean-install local builds using the official matching
`@vercel/next@24.0.0` adapter completed all 599 static entries and installed
policies for 581 served HTML documents. A preliminary 26.0.0 adapter build also
passed. These are distinct from deployed Vercel responses.
The reported production CLI version, `vercel@64.7.0`, declares builder
`@vercel/next@24.0.0` with peer `@vercel/build-utils@14.22.0`. Its adapter file is
byte-for-byte identical to the examined 26.0.0 adapter. CI pins the matching
24.0.0 builder and its exact peer to cover the reported production toolchain.
Review these pins together when production Vercel tooling changes. They are
isolated CI tools and are not added to the application's dependencies or lockfile.

The adapter uses create-if-absent writes for prerender configuration files and
replaces their fallback HTML. When rerunning installation on retained metadata,
postbuild regenerates its own marked, strictly shaped hash policies from the
current HTML. Unmarked or relaxed unexpected policies are rejected. Read-only
verification rejects stale hashes until installation has recomputed them.

Production header and browser verification is still required after the corrected
build is deployed. Local adapter execution does not establish the hosting
account's final rewrites, cached public responses, browser hydration, navigation
or search. See the accompanying verification report for the checks actually run
and anything still pending.

The postbuild routine is idempotent. Its unit fixtures exercise both the ordinary
Next route-manifest path and Vercel static/prerender outputs with both legacy HTML
directories absent. `.github/workflows/ci.yml` runs separate clean-checkout jobs
for ordinary `npm run build` and the real adapter-backed build. Both run the
security unit tests and read-only `npm run verify:security` after postbuild.
Generated output is not shipped in the replacement source ZIP; it is rebuilt on
deployment.

## Remaining security boundaries

- Hashes authorize scripts already present in trusted build output. They cannot
  replace safe handling of upstream metadata or safe JSON-LD serialization.
- Same-origin JavaScript is allowed. The site has no user-upload or executable
  asset publishing feature; CSP does not audit the contents of trusted bundles.
- CSS remains less restrictive because of the existing mathematical and WebGL
  UI implementation. This is an intentional compatibility tradeoff.
- Development alone permits inline scripts, eval and WebSocket connections for
  Next.js HMR. Test production using a completed `npm run build` and `npm start`.
- HSTS is provided by the production HTTPS host and has not been added to local
  HTTP responses. No CORS relaxation or blanket CORS rewrite was introduced.
- Local optimizer disabling does not prove anything about a managed optimizer's
  private installed decoder versions. Verify the deployed configuration and
  package evidence separately.

## Verification evidence and primary references

The focused tests in `scripts/security-headers.test.mjs` check exact-byte hashing,
script policy restrictions, route-regex escaping, repeated postbuild execution,
stale-output detection, read-only verification, Vercel v3 static and prerender
output without legacy HTML, override and dynamic-parent route mapping, missing
fallbacks, error coverage, unsafe paths, header ordering and ISR rejection.
See `CSP_FIX_REPORT.md` and `docs/csp-fix-20261022/` for the October build and
served-response results. `SECURITY_VERIFICATION.md` also preserves the earlier
website update's separate checks.

Primary references inspected on 22 October 2026:

- [Next.js CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy),
  particularly static generation versus nonce-based dynamic rendering.
- [Next.js response headers](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers),
  including later-match header overriding.
- [Vercel Next.js adapter source](https://github.com/vercel/vercel/blob/c628be7835e03a965b93e9cf9e2bd5ac2acbf5eb/packages/next/src/index.ts),
  inspected at commit `c628be7835e03a965b93e9cf9e2bd5ac2acbf5eb`: custom command
  execution at lines 541–588, Build Output API detection at 613–653, route-manifest
  loading at 709–713 and header conversion at 832–834. This source inspection is
  not an execution of the user's actual remote builder.
- Primary npm registry metadata for
  [`vercel@64.7.0`](https://registry.npmjs.org/vercel/64.7.0) and
  [`@vercel/next@24.0.0`](https://registry.npmjs.org/@vercel%2fnext/24.0.0),
  plus the installed official packages' `dist/index.js` and
  `dist/adapter/index.js`: the builder awaits the complete npm command, reads
  `.next/output/config.json`, and returns `.next/output` as the build-output path.

## Streamed Paper V chapters

The chapter handler emits its own policy for each HTML response, including
the chapter's JSON-LD hash. The local manifest keeps the common browser
headers on every path and excludes only the single chapter segment from
the fallback script policy. The error pages already receive their exact
combined policy from that fallback. Ordinary pages retain individual
policies. The two immutable asset directories share one cache rule.

The Vercel adapter keeps its per-response prerender headers, static rules,
resource hit phase and error handling. No global script policy competes
with the streamed chapter response. Check the built header count on every
addition. The 19 December pre-integration build used the full 1,900-rule
allowance on 1,901 local HTML documents.

## Immutable research chapters

The two-segment paths under `/research/` are a large collection of immutable
HTML prerenders. For an ordinary Next 16.4.5 build the generator requires a
static App Router entry, its matching RSC data route, a matching HTML file
and a successful, complete `.meta` response with `x-nextjs-prerender: 1`.
The generator writes the policy and ownership marker into that response's
headers. Next serves the exact hashes computed from the corresponding HTML.
Old policies are replaceable only when they have the generator's marker
and strict shape. The read-only verifier reads the saved metadata again and
checks the hashes against current HTML.

The fallback expression excludes exactly the enumerated chapter paths grouped
by edition, plus the existing Paper V handler. A nonexistent chapter of a
static work still receives the error policy. New chapter names outside the
accepted slug syntax retain an ordinary rule. No policy combines hashes from
different regular pages. Static error documents still share their existing
error policy. Preserve the asset cache rules and the separate 1,900-rule and
12 KiB limits.

For an adapter build the authoritative stored headers remain each immutable
prerender's `initialHeaders`. The parallel Next manifest omits the same finite
chapter list. Never infer a child's route from a dynamic parent. Never use the
adapter tree as the ordinary `next start` build.

The [Signs audit](research-audit/two-geometries/INTEGRATION.md) records both
output layouts. Run `npm run test:security-headers`, `npm run build` and
`npm run verify:security` in each layout. Use the same-build GET check on the
running ordinary production server. Also check one valid chapter, a missing
chapter of that work, a missing JSON path, both static error pages, a streamed
chapter and the fixed redirect. Include the effects of changes to prerender
storage and header application in the next Next.js upgrade review.
