/**
 * WORLDS: which shadow and which plate each part of the site gets.
 *
 * The idea behind the whole visual system: there is one object, a single
 * continuous thread that lives in a space with many dimensions. Nobody ever
 * sees it. Every section of the site is its shadow from one direction. See
 * DESIGN.md, section 1, and src/shadow/threads.ts for the thread itself.
 *
 * This file is plain data with no graphics in it, so the server can use it.
 */

import type { DrawingId } from "./drawings";

/** The shadows of the site's sections (threads.ts). */
export type SectionId =
  | "whole" | "tesseract" | "slits" | "mind" | "chords" | "nephroid" | "mirror" | "metrics" | "zeta"
  | "book" | "sheaf" | "quill" | "labyrinth" | "tree" | "print" | "iris" | "rose" | "tangle";
/** Every shadow: a section's, or a single work's (drawings.ts). */
export type WorldId = SectionId | DrawingId;

/** The face of the plate: one photograph set per material, in public/shadow/. */
export type PlateMaterial = "plaster" | "moon" | "opal" | "pearl" | "brass" | "steel" | "paper" | "slate" | "enamel" | "alabaster" | "lapis" | "verdigris" | "fathom";

export interface World {
  id: WorldId;
  plate: PlateMaterial;
  /** Where the lamp rests, -1..1 across the plate. */
  lamp: [number, number];
  /** Seen from a little to one side: how far the thread is turned (left-right, up-down). */
  view?: [number, number];
}

const world = (id: WorldId, plate: PlateMaterial, lamp: [number, number], view?: [number, number]): World => ({ id, plate, lamp, view });

/** The parts of the site. */
export const sections = {
  framework: world("whole", "plaster", [-0.75, 0.6]),
  source: world("tesseract", "moon", [-0.9, 0.35]),
  quantum: world("slits", "opal", [-0.4, 0.8]),
  consciousness: world("mind", "pearl", [0.7, 0.65]),
  arithmetic: world("chords", "brass", [-0.7, 0.7]),
  observatory: world("nephroid", "brass", [0.6, 0.8]),
  reflective: world("mirror", "steel", [0, 0.9]),
  geometries: world("metrics", "steel", [-0.8, 0.2]),
  museum: world("zeta", "slate", [-0.6, 0.7]),
  monograph: world("book", "paper", [-0.6, 0.8]),
  papers: world("sheaf", "paper", [0.8, 0.5]),
  articles: world("quill", "plaster", [0.7, 0.7]),
  problems: world("labyrinth", "slate", [-0.8, 0.5]),
  map: world("tree", "slate", [0.75, 0.6]),
  about: world("print", "plaster", [-0.9, 0.1]),
  atlas: world("iris", "opal", [-0.7, 0.5]),
  discovery: world("rose", "slate", [0.4, 0.8]),
  home: world("tangle", "moon", [-0.7, 0.6]),
} satisfies Record<string, World>;

/**
 * The works: every page that is the front door of something longer. The key is
 * the address; a work's chapters keep its shadow and turn it a little further
 * each time (see chapterTurn in src/components/shell.tsx).
 */
const works = {
  "/consciousness/agency": world("klein", "pearl", [-0.7, 0.6]),
  "/consciousness/ai-alignment": world("gimbal", "brass", [0.7, 0.6]),
  "/consciousness/ai-alignment/continuity": world("wreath", "alabaster", [-0.6, 0.7]),
  "/consciousness/ai-alignment/misleading-ai": world("penrose", "slate", [-0.8, 0.5]),
  "/consciousness/development": world("nautilus", "alabaster", [0.6, 0.7]),
  "/consciousness/relational-awareness": world("faces", "pearl", [-0.6, 0.8]),
  "/consciousness/block-universe": world("block", "enamel", [-0.8, 0.4]),
  "/consciousness/constituted-agency": world("gimbal", "pearl", [-0.7, 0.5], [0.5, -0.3]),
  "/consciousness/temporal-passage": world("harmonograph", "enamel", [0.7, 0.6]),
  "/consciousness/whole-field": world("sunflower", "alabaster", [-0.7, 0.6]),
  "/consciousness/monograph": world("folds", "pearl", [0.6, 0.7]),
  "/consciousness/research": world("arcade", "pearl", [-0.5, 0.8]),
  "/consciousness/research/paper-2": world("eye", "pearl", [0.5, 0.8]),
  "/consciousness/research/paper-3": world("sealed", "slate", [-0.8, 0.5]),
  "/consciousness/research/paper-4": world("necker", "alabaster", [-0.8, 0.6]),
  "/consciousness/guides": world("compass", "enamel", [-0.7, 0.7]),
  "/consciousness/glossary": world("cells", "pearl", [0.7, 0.5]),
  "/consciousness/faq": world("mind", "alabaster", [-0.8, 0.5], [-0.45, 0.12]),
  "/quantum-measurement/monograph": world("orbital", "opal", [-0.6, 0.7]),
  "/quantum-measurement/pilot-medium": world("wake", "lapis", [0.6, 0.7]),
  "/quantum-measurement/massive-configuration": world("eights", "opal", [0.7, 0.6]),
  "/quantum-measurement/research/complete-current-estimates": world("stream", "opal", [-0.7, 0.6]),
  "/quantum-measurement/research/conditional-gaussian-preparation": world("bell", "opal", [-0.8, 0.5]),
  "/quantum-measurement/research/control-consistency": world("saddle", "verdigris", [-0.6, 0.7]),
  "/quantum-measurement/research/equilibrium-records": world("chain", "steel", [0.7, 0.6]),
  "/quantum-measurement/research/hybrid-bell-paths": world("galton", "enamel", [-0.7, 0.7]),
  "/quantum-measurement/research/nonequilibrium-records": world("attractor", "lapis", [-0.6, 0.7]),
  "/quantum-measurement/research/preparation-returns": world("foucault", "enamel", [0.6, 0.7]),
  "/quantum-measurement/research/reference-weighted-flows": world("cassini", "verdigris", [0.7, 0.6]),
  "/quantum-measurement/research/repeated-position-records": world("swing", "opal", [-0.5, 0.8]),
  "/sealed-or-leaky": world("vessel", "alabaster", [-0.8, 0.5]),
  "/source-readout/yang-mills": world("lattice", "moon", [-0.8, 0.5]),
  "/source-readout/yang-mills-companion": world("lattice", "steel", [0.7, 0.5], [0.5, 0.2]),
  "/source-readout/yang-mills-reconstruction": world("lattice", "slate", [-0.6, 0.7], [-0.5, -0.2]),
  "/source-readout/gravity-and-holography": world("hyperbolic", "lapis", [-0.7, 0.6]),
  "/source-readout/ads4-boundary-ball-reconstruction": world("hyperbolic", "moon", [0.7, 0.6], [0.5, 0.2]),
  "/source-readout/boundary-ball-readouts": world("hyperbolic", "opal", [-0.6, 0.7], [-0.5, 0.25]),
  "/source-readout/second-order-boundary-balls": world("hyperbolic", "verdigris", [0.5, 0.8], [0.2, -0.5]),
  "/source-readout/modular-transport": world("dipole", "lapis", [-0.6, 0.7]),
  "/source-readout/local-horizon-thermodynamics": world("cone", "moon", [-0.8, 0.4]),
  "/source-readout/bulk-to-brane-projection": world("branes", "moon", [0.7, 0.6]),
  "/source-readout/einstein-1916": world("mercury", "moon", [-0.6, 0.7]),
  "/source-readout/transport-projective": world("lens", "moon", [-0.7, 0.6]),
  "/source-readout/spectral-carriers": world("hopf", "lapis", [-0.7, 0.6]),
  "/source-readout/cscf": world("hopf", "opal", [0.7, 0.6], [0.4, 0.3]),
  "/source-readout/adaptive-carriers": world("coil", "verdigris", [-0.7, 0.6]),
  "/source-readout/sustained-carriers": world("coil", "brass", [0.7, 0.6], [0.5, -0.2]),
  "/source-readout/sharp-uniqueness": world("fold", "slate", [-0.7, 0.6]),
  "/source-readout/slow-passage": world("fold", "alabaster", [0.6, 0.7], [-0.5, 0.2]),
  "/source-readout/spectral-profiles": world("ridges", "slate", [-0.7, 0.6]),
  "/source-readout/spectral-ratios": world("lissajous", "lapis", [0.6, 0.7]),
  "/source-readout/origins": world("seed", "plaster", [-0.7, 0.6]),
  "/source-readout/source-readout-non-equivalence": world("trefoil", "moon", [-0.7, 0.6]),
  "/source-readout/observable-quotients-and-exact-projected-dynamics": world("origami", "paper", [-0.8, 0.5]),
  "/source-readout/target-relative-necessity-of-completion": world("prism", "opal", [-0.5, 0.8]),
  "/source-readout/canonical-minimal-source-completion": world("enneper", "plaster", [-0.7, 0.6]),
  "/source-readout/geometric-realization-of-completed-source-relations": world("orbits", "enamel", [0.7, 0.6]),
  "/source-readout/non-source-projection-and-internal-identifiability": world("globe", "moon", [-0.8, 0.5]),
  "/source-readout/quantum-source-completions": world("hopf", "steel", [-0.6, 0.7], [-0.5, -0.3]),
  "/source-readout/quantum-source-technical-companion": world("hopf", "slate", [0.6, 0.7], [0.2, 0.6]),
  "/source-readout/feedback-and-local-readout": world("dipole", "verdigris", [0.7, 0.6], [0.4, 0.2]),
  "/source-readout/certification-and-retained-records": world("guilloche", "paper", [0.7, 0.6]),
  "/source-readout/certified-readout-design": world("guilloche", "steel", [-0.7, 0.6], [0.4, 0.2]),
  "/source-readout/phase-to-record-conversion": world("prism", "lapis", [0.6, 0.7], [0.3, 0.1]),
  "/source-readout/detector-interfaces-companion": world("dish", "steel", [-0.6, 0.7]),
  "/source-readout/reader-methods-companion": world("dish", "verdigris", [0.6, 0.7], [0.4, 0.1]),
  "/arithmetic/two-geometries": world("metrics", "steel", [-0.8, 0.2]),
  "/articles/riemann-hypothesis": world("ulam", "paper", [-0.7, 0.6]),
  "/articles/haar-critical": world("planar", "enamel", [0.7, 0.6]),
  "/research/arithmetic-spectral-bridge": world("bridge", "alabaster", [-0.8, 0.5]),
  "/research/bistochastic-dilations": world("loom", "plaster", [-0.7, 0.6]),
  "/research/common-arithmetic-integers": world("gasket", "brass", [-0.7, 0.7]),
  "/research/common-integral-images": world("gasket", "alabaster", [0.6, 0.7], [0.4, 0.2]),
  "/research/covariance-bounds": world("ellipses", "enamel", [-0.7, 0.6]),
  "/research/envariance": world("wreath", "opal", [0.7, 0.6]),
  "/research/faraday": world("ribbon", "moon", [-0.7, 0.6]),
  "/research/fixed-prime": world("adic", "brass", [-0.7, 0.6]),
  "/research/heat-ratio-law": world("curlicue", "steel", [-0.7, 0.6]),
  "/research/integral-images": world("planes", "brass", [0.7, 0.6]),
  "/research/measured-subspaces": world("adic", "paper", [0.7, 0.6], [0.4, 0.3]),
  "/research/observable-completion": world("origami", "verdigris", [0.7, 0.6], [0.5, -0.2]),
  "/research/outcome-counts": world("geodesic", "opal", [-0.7, 0.6]),
  "/research/paths-records": world("bohm", "opal", [0.6, 0.7]),
  "/research/quintic": world("pretzel", "brass", [-0.7, 0.6]),
  "/research/reflective-mathematics": world("mirror", "steel", [0, 0.9]),
  "/research/sequence-fields": world("recaman", "paper", [-0.7, 0.6]),
  "/research/sounding-the-source": world("sounding", "fathom", [-0.7, 0.6]),
  "/research/spherical-brst": world("harmonic", "moon", [0.7, 0.6]),
  "/research/two-geometries": world("metrics", "verdigris", [0.7, 0.5], [0.4, 0.2]),
  "/research/unsharpness": world("unsharp", "opal", [-0.6, 0.7]),
} satisfies Record<string, World>;

/** Shadows for single pages that belong to no work above: a problem, a chapter of the monograph. */
const pages = {
  hourglass: world("hourglass", "enamel", [-0.7, 0.6]),
  eddies: world("eddies", "lapis", [-0.6, 0.7]),
  seed: world("seed", "slate", [0.6, 0.7]),
  shadowless: world("lens", "lapis", [0.7, 0.6], [0.2, 0.2]),
  three: world("wreath", "slate", [-0.7, 0.6]),
  union: world("trefoil", "slate", [0.7, 0.6]),
  scale: world("guilloche", "slate", [-0.7, 0.6]),
  order: world("compass", "slate", [0.6, 0.7]),
  root: world("gasket", "slate", [-0.7, 0.6]),
} satisfies Record<string, World>;

export const worlds = { ...sections, ...works, ...pages };
export type WorldName = keyof typeof worlds;
export type SectionName = keyof typeof sections;

/** The first round of pictures is in v1, the second in v2. */
const second = new Set<PlateMaterial>(["enamel", "alabaster", "lapis", "verdigris", "fathom"]);
export const plateFolder = (plate: PlateMaterial) => (second.has(plate) ? "/shadow/v2" : "/shadow/v1");
/** The still picture of a face. A section's is named after its shadow, a work's after its address. */
export const stillOf = (name: WorldName) => (name in sections ? `/shadow/v1/still-${worlds[name].id}.webp` : `/shadow/v2/still${name[0] === "/" ? name.replaceAll("/", "-") : `-${name}`}.webp`);

/** Longest match first. A path belongs to the first prefix it starts with. */
const routes: Array<[string, SectionName]> = [
  ["/arithmetic/observatory", "observatory"],
  ["/arithmetic/absolute-shtuka", "observatory"],
  ["/arithmetic/two-geometries", "geometries"],
  ["/research/two-geometries", "geometries"],
  ["/research/reflective-mathematics", "reflective"],
  ["/research/arithmetic-spectral-bridge", "reflective"],
  ["/research/heat-ratio-law", "reflective"],
  ["/research/sounding-the-source", "framework"],
  ["/research/envariance", "quantum"],
  ["/research/outcome-counts", "quantum"],
  ["/research/paths-records", "quantum"],
  ["/research/unsharpness", "quantum"],
  ["/research/covariance-bounds", "source"],
  ["/research/bistochastic-dilations", "source"],
  ["/research/observable-completion", "source"],
  ["/research/faraday", "source"],
  ["/research/spherical-brst", "source"],
  ["/articles/riemann-hypothesis", "museum"],
  ["/articles/haar-critical", "observatory"],
  ["/riemann-hypothesis", "museum"],
  ["/quantum-measurement", "quantum"],
  ["/consciousness", "consciousness"],
  ["/source-readout", "source"],
  ["/sealed-or-leaky", "source"],
  ["/research-map", "map"],
  ["/reflective", "reflective"],
  ["/arithmetic", "arithmetic"],
  ["/framework", "framework"],
  ["/monograph", "monograph"],
  ["/discovery", "discovery"],
  ["/research", "arithmetic"],
  ["/articles", "articles"],
  ["/problems", "problems"],
  ["/papers", "papers"],
  ["/legacy", "papers"],
  ["/atlas", "atlas"],
  ["/about", "about"],
];

export function worldName(pathname: string): SectionName {
  if (pathname === "/") return "home";
  return routes.find(([prefix]) => pathname === prefix || pathname.startsWith(`${prefix}/`))?.[1] ?? "source";
}

/** Pages that borrow the shadow of a work, or have one of the single ones. First match wins. */
const borrowed: Array<[RegExp, WorldName]> = [
  [/^\/papers\/(?:bounded-agency|zenodo-(?:18028427|18320372))/, "/consciousness/agency"],
  [/^\/papers\/(?:block-universe|zenodo-18230232)/, "/consciousness/block-universe"],
  [/^\/papers\/constituted-agency/, "/consciousness/constituted-agency"],
  [/^\/papers\/temporal-passage/, "/consciousness/temporal-passage"],
  [/^\/papers\/(?:whole-field|zenodo-19324253)|^\/legacy\/consciousness/, "/consciousness/whole-field"],
  [/^\/papers\/(?:misleading-ai|zenodo-18264814)/, "/consciousness/ai-alignment/misleading-ai"],
  [/^\/papers\/(?:reflective-alignment|zenodo-17997598)/, "/consciousness/ai-alignment"],
  [/^\/papers\/conscious-scaffolding/, "/consciousness/ai-alignment/continuity"],
  [/^\/papers\/relational-development/, "/consciousness/development"],
  [/^\/papers\/physical-comparison/, "/consciousness/relational-awareness"],
  [/^\/papers\/(?:consciousness-relational-boundaries|zenodo-18330896)|^\/monograph\/observer-readout/, "/consciousness/research/paper-2"],
  [/^\/papers\/consciousness-effective/, "/consciousness/research/paper-3"],
  [/^\/papers\/consciousness-binary/, "/consciousness/research/paper-4"],
  [/^\/(?:papers\/shadow-theory-and-consciousness|problems\/consciousness)/, "/consciousness/monograph"],
  [/^\/papers\/quantum-measurement-monograph/, "/quantum-measurement/monograph"],
  [/^\/papers\/deterministic-pilot/, "/quantum-measurement/pilot-medium"],
  [/^\/papers\/massive-configuration/, "/quantum-measurement/massive-configuration"],
  [/^\/(?:papers\/zenodo-(?:17823241|17864384|18704783|18205246)|problems\/quantum-measurement|monograph\/records-measurement)/, "/quantum-measurement/research/hybrid-bell-paths"],
  [/^\/(?:papers\/zenodo-(?:17538401|17813117|18478728|18792\d+)|problems\/quantum-gravity|monograph\/(?:the-quantum-record|pregeometry))/, "/source-readout/bulk-to-brane-projection"],
  [/^\/(?:papers\/zenodo-(?:17889989|18014526|18333465)|monograph\/(?:appendix-b|integrated-physical))/, "/source-readout/einstein-1916"],
  [/arrow-of-time|temporal-order|zenodo-17545541/, "hourglass"],
  [/navier-stokes|zenodo-183(?:56771|719\d\d|720\d\d|721\d\d|722\d\d)/, "eddies"],
  [/dark-|zenodo-18(?:261716|278767|298571)/, "shadowless"],
  [/cosmolog|zenodo-(?:17550178|18073598|18287259)/, "seed"],
  [/three-fermion|flavour-generations|yukawa|zenodo-(?:18358761|18736273|19041471|18493242|18721002|19041701)/, "three"],
  [/grand-unified|matter-and-the-standard|standard-model|zenodo-(?:18474556|18475611|17872725|18709502|18718045|19041187|19041612|1904\d+)/, "union"],
  [/fine-structure|parameters-scales|zenodo-(?:19028471|18092\d+|17851714|18167274)/, "scale"],
  [/lawhood|architecture-and-central|scientific-scope|zenodo-(?:17823404|18080442|18081205|19027222|19390155|18493638|18249067)|how-to-read|full-shadow/, "order"],
  [/mathematical|appendix-a|zenodo-(?:17826373|17859631|1838\d+|1839\d+|18309541|18883301|1844\d+|1845\d+|18373510)/, "root"],
  [/spectral-fingerprint|zenodo-19026722/, "/source-readout/spectral-ratios"],
  [/quantum-theory-and|zenodo-(?:18045190|18717563)|strong-cp/, "/quantum-measurement/monograph"],
  [/source-closure|source-to-tier|zenodo-18318743/, "/source-readout/canonical-minimal-source-completion"],
  [/companion-theorem|completion-(?:necessity|object)|canonical-completion|framework-mathematics/, "/source-readout/target-relative-necessity-of-completion"],
  [/readout-non-equivalence|tier-1/, "/source-readout/source-readout-non-equivalence"],
  [/zenodo-(?:17548423|18136089|18219057|18240403|1809\d+)|coheren/, "/source-readout/spectral-profiles"],
  [/zenodo-18112487/, "/quantum-measurement/research/complete-current-estimates"],
  [/from-everything-equation|what-is-the-everything/, "/source-readout/origins"],
  [/agency-and-the-constructed/, "/consciousness/agency"],
];
const addresses = (Object.keys(works) as WorldName[]).sort((a, b) => b.length - a.length);
const under = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);
/** The work a page belongs to, if it belongs to one. */
export const workOf = (pathname: string) => addresses.find((address) => under(pathname, address));
/** The face on the plate for a page: its work's, one it borrows, or its section's. */
export function faceName(pathname: string): WorldName {
  const own = workOf(pathname); if (own) return own;
  const last = pathname.startsWith("/papers/") ? pathname.slice(7).replace(/^\/quantum-/, "/") : "";
  return (last && addresses.find((address) => address.endsWith(last))) || borrowed.find(([pattern]) => pattern.test(pathname))?.[1] || worldName(pathname);
}

/** The Atlas keeps its look below the header exactly as it was. */
export const isFrozen = (pathname: string) => under(pathname, "/atlas");
/** Discovery has the sky and the plate, and a calm ground to work on. */
export const isDiscovery = (pathname: string) => under(pathname, "/discovery");
/** The museum is a building of its own and lights itself. */
export const isMuseum = (pathname: string) => under(pathname, "/riemann-hypothesis");

/** Pages that open on the full plate. */
const landings = new Set([
  "/framework", "/source-readout", "/quantum-measurement", "/consciousness", "/reflective",
  "/monograph", "/papers", "/articles", "/problems", "/research-map", "/about", "/discovery",
  "/arithmetic", "/arithmetic/observatory", "/arithmetic/two-geometries",
]);
/**
 * landing  a section: the full plate, the galaxy.
 * door     the front page of one work: its own shadow, large, beside its title.
 * reading  a chapter: the work's shadow, quiet, turned a little further each time.
 */
export type StageMode = "landing" | "door" | "reading" | "none";
export function stageMode(pathname: string): StageMode {
  if (pathname === "/" || isFrozen(pathname) || isMuseum(pathname)) return "none";
  // The exhibition's text edition opens on its own picture.
  if (pathname === "/arithmetic/absolute-shtuka/mathematics") return "none";
  if (landings.has(pathname)) return "landing";
  return pathname in works || /^\/(?:papers|problems|legacy|articles)\/[^/]+$/.test(pathname) ? "door" : "reading";
}

/** The shadow that goes on a card about something: the first subject its address or its words mention. */
const subjects: Array<[RegExp, WorldId]> = [
  [/riemann|zeta|lean 4/i, "zeta"],
  [/haar|random matrix/i, "nephroid"],
  [/conscious|awareness|alignment|agency|welfare|mind|perspective|interface/i, "mind"],
  [/quantum|born|measurement|bohm|pointer|pilot|record/i, "slits"],
  [/reflective|heat-ratio|spectral.bridge/i, "mirror"],
  [/two-geometries|signs/i, "metrics"],
  [/arithmetic|integral|prime|rational|number/i, "chords"],
  [/gravity|holograph|randall|ads4|einstein|horizon|spacetime|cosmolog|brst|dark/i, "whole"],
  [/spectral|carrier|cscf/i, "rose"],
  [/yang|gauge|geometr/i, "metrics"],
  [/dynamic|closure|markov|time|histor/i, "tangle"],
  [/monograph|theory of everything/i, "book"],
  [/identif|observer/i, "print"],
  [/guide|announcement|programme|note/i, "quill"],
  [/source|readout|completion|obstruction/i, "tesseract"],
];
export const shadeOf = (...about: Array<string | undefined>): WorldId => {
  const text = about.filter(Boolean).join(" ");
  return subjects.find(([pattern]) => pattern.test(text))?.[1] ?? "sheaf";
};
