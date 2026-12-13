/**
 * Riemann Hypothesis Museum: the floor plan.
 * One list drives the lobby, the wayfinding strip, the pager at the foot of
 * each room and the sitemap. To add a room, add an entry and create
 * src/app/riemann-hypothesis/<slug>/page.tsx.
 */
export interface Exhibit {
  slug: string;
  room: string;
  title: string;
  short: string;
  question: string;
  blurb: string;
  heart?: boolean;
  /** A wing by another team: it has its own credit line and is not part of the written account. */
  wing?: boolean;
  /** Whose work a wing presents, and the colour it is marked with. */
  credit?: string;
  accent?: "moss" | "iris";
}

export const museumRoute = "/riemann-hypothesis";

export const exhibits: Exhibit[] = [
  {
    slug: "the-hypothesis", room: "01", title: "What the hypothesis says", short: "The hypothesis",
    question: "What exactly was the question?",
    blurb: "One sentence about where a function vanishes. Read it three ways: as a line in the plane, as a promise about the primes, and as a rule for every arithmetic progression.",
  },
  {
    slug: "zeros-make-the-primes", room: "02", title: "Zeros make the primes", short: "Zeros make the primes",
    question: "Where do the primes come from?",
    blurb: "Add the zeros one at a time. Each one is a wave. Watch a smooth curve break into the exact staircase of the primes.",
  },
  {
    slug: "zeta-landscape", room: "03", title: "The zeta landscape", short: "The landscape",
    question: "What does a zero look like?",
    blurb: "Walk up the critical line and watch the zeta function pass through zero, again and again, exactly where the theorem says it must.",
  },
  {
    slug: "if-it-were-false", room: "04", title: "A world where it is false", short: "If it were false",
    question: "What would one stray zero do?",
    blurb: "Drag a hypothetical zero off the line and watch the error in the prime count outgrow the square-root scale. This is the world the proof rules out.",
  },
  {
    slug: "history", room: "05", title: "From Euler to December 2026", short: "History",
    question: "How long did this take?",
    blurb: "A product from 1737, eight pages from 1859, a century and a half of partial results, and six days in November.",
  },
  {
    slug: "dirichlet-wing", room: "06", title: "The Dirichlet wing", short: "Dirichlet wing",
    question: "Why does the proof cover more than zeta?",
    blurb: "Characters sort the primes into progressions. Each character has its own L-function, and the theorem puts every one of their zeros on the same line.",
  },
  {
    slug: "why-it-is-true", room: "07", title: "Why it is true", short: "Why it is true", heart: true,
    question: "Why can there be no zero to the right of the line?",
    blurb: "The whole argument in ten stations: a prime count that needs a bound on one side only, an instrument built to measure it, three pillars, one collision, and the way back to every zero. Plain words, a picture and the exact statement at every step.",
  },
  {
    slug: "inside-the-pillars", room: "08", title: "Inside the pillars", short: "Inside the pillars",
    question: "How are Theorems A, B and C proved?",
    blurb: "Most of the paper stands behind three theorems. Walk each pillar from its headline down to the lemmas that carry it, with every statement quoted from the paper and linked to its proof.",
  },
  {
    slug: "proof-map", room: "09", title: "The proof map", short: "Proof map",
    question: "What depends on what?",
    blurb: "Every theorem, lemma and library input of the written proof, drawn from the paper's own cross-references. Pick a statement and trace it back to the literature.",
  },
  {
    slug: "formal-proof", room: "10", title: "The formal proof", short: "Formal proof",
    question: "Who proved it, and how do we know?",
    blurb: "Levent Alpöge and Claude, seventeen million lines of Lean, and what a certificate from a proof checker does and does not tell you.",
  },
  {
    slug: "reader", room: "11", title: "The reader", short: "Reader",
    question: "Can I read the whole argument?",
    blurb: "The complete written account, chapter by chapter: every statement, proof, appendix and literature input, searchable, with each reference linked and each page tied to the source.",
  },
  {
    slug: "axiom-math", room: "12", title: "The Axiom Math gallery", short: "Axiom Math", wing: true, credit: "Axiom Math", accent: "moss",
    question: "How far does the method reach beyond the rational numbers?",
    blurb: "Axiom Math carried the determinant comparison from the rationals to every totally real number field, and on to CM fields. See what the extension inherits, what had to be rebuilt, exactly which L-functions it covers, and the three published theorems its Lean proof takes as axioms.",
  },
  {
    slug: "openai-erh", room: "13", title: "The OpenAI gallery", short: "OpenAI", wing: true, credit: "OpenAI", accent: "iris",
    question: "Is there a second road to the line, and does it reach every number field?",
    blurb: "On 12 December 2026 OpenAI released a preprint claiming a proof of the extended Riemann hypothesis for every number field, by a method unlike the one in the rest of this museum: Stepanov's way of counting points on a curve, carried over to the primes with tensors. See the idea, the two bounds that collide, exactly what it covers, how it sits beside the other results, and what its Lean library states.",
  },
];

export const exhibitUrl = (slug: string) => `${museumRoute}/${slug}`;
export const exhibitBySlug = (slug: string) => exhibits.find((exhibit) => exhibit.slug === slug)!;
