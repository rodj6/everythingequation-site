/**
 * PAPER CHAIN: the seven-paper canonical sequence, rendered as a semantic
 * ordered list. Papers 1–6 form the mathematical source–readout foundation
 * (a responsive grid); Paper 7, the physical-witness layer, gets a
 * distinguished full-width card. Fully server-rendered.
 */
import Link from "next/link";
import type { LoadedPaper } from "@/lib/registry";
import Face from "./face";

const stageWord: Record<number, string> = {
  1: "Non-equivalence",
  2: "Target obstruction",
  3: "Minimal completion",
  4: "Geometric realization",
  5: "Projected dynamics",
  6: "Identifiability",
  7: "Physical witness",
};

const stageLine: Record<number, string> = {
  1: "An exact readout quotient need not be equivalent to its source: descent and equivariant reconstruction obstructions.",
  2: "Lost structure obstructs exactly the questions whose correct answers vary within a readout fiber; every repair must separate those states.",
  3: "The coarsest extension on which a nominated family of invariant source relations becomes well defined: terminal, unique, selector-free.",
  4: "Realizes abstract completions through orbit spaces, invariant relations, and derived variational response.",
  5: "When observable dynamics close autonomously, and the exact price when they do not: memory, initial-state terms, minimal dynamical completion.",
  6: "An essential non-gauge fiber distinction proves that a readout is a non-source projection relative to the stated model and target.",
  7: "Within RS2 gravity, identical instantaneous brane readouts evolve into different futures, yielding exact projected dynamics and observable residues.",
};

const resultWord: Record<number, string> = {
  1: "distinguishes",
  2: "tests",
  3: "constructs",
  4: "realizes",
  5: "derives",
  6: "proves",
  7: "demonstrates",
};

function stageOf(p: LoadedPaper, i: number): number {
  return p.number ?? i + 1;
}

export default function PaperChain({ papers }: { papers: LoadedPaper[] }) {
  const witness = papers.find((p) => p.number === 7);
  const foundation = papers.filter((p) => p !== witness);

  return (
    <div className="paper-architecture">
      <div className="mb-4 grid gap-2 text-[0.67rem] font-semibold uppercase tracking-[0.16em] text-faint sm:grid-cols-3">
        <p className="rounded-full border border-edge px-3 py-1.5 text-center">
          Papers 1–3 · obstruction and completion
        </p>
        <p className="rounded-full border border-edge px-3 py-1.5 text-center">
          Papers 4–6 · realization and dynamics
        </p>
        <p className="rounded-full border border-[hsl(var(--green)/0.32)] px-3 py-1.5 text-center text-greenc">
          Paper 7 · physical witness
        </p>
      </div>
      <ol
        className="paper-chain-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        aria-label="Papers 1–6: the mathematical foundation"
      >
        {foundation.map((p, i) => (
          <li key={p.slug} className="relative">
            <Link
              href={`/papers/${p.slug}`}
              className="card-surface card-surface-hover paper-stage group flex h-full flex-col p-5"
            >
              <Face href={`/papers/${p.slug}`} size={520} />
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                <span className="font-mono text-2xl font-bold text-glow/90">
                  {String(stageOf(p, i)).padStart(2, "0")}
                </span>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-vio">
                  {stageWord[stageOf(p, i)]}
                </span>
              </div>
              <h3 className="mt-3 text-[0.98rem] font-semibold leading-snug text-fg group-hover:text-glow-strong">
                {p.displayTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">
                {stageLine[stageOf(p, i)]}
              </p>
              <span className="mt-4 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-glow/80">
                {resultWord[stageOf(p, i)]} stage {String(stageOf(p, i)).padStart(2, "0")}
              </span>
              {i < foundation.length - 1 ? (
                <span aria-hidden="true" className="mt-2 block font-mono text-xs text-faint">
                  → Paper {String(stageOf(p, i) + 1).padStart(2, "0")}
                </span>
              ) : (
                <span aria-hidden="true" className="mt-2 block font-mono text-xs text-faint">
                  → instantiated by Paper 07
                </span>
              )}
            </Link>
          </li>
        ))}
      </ol>

      {witness ? (
        <Link
          href={`/papers/${witness.slug}`}
          className="card-surface card-surface-hover paper-witness group mt-4 flex flex-col border-l-4 border-l-[hsl(var(--green))] p-5 sm:p-6"
        >
          <Face href={`/papers/${witness.slug}`} size={520} />
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="font-mono text-2xl font-bold text-greenc">07</span>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-greenc">
              {stageWord[7]}
            </span>
          </div>
          <h3 className="mt-3 text-[1.05rem] font-semibold leading-snug text-fg group-hover:text-glow-strong">
            {witness.displayTitle}
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mute">{stageLine[7]}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-greenc">
            <li className="rounded-full border border-[hsl(var(--green)/0.32)] px-3 py-1.5">
              identical readout · distinct future
            </li>
            <li className="rounded-full border border-[hsl(var(--green)/0.32)] px-3 py-1.5">
              exact projected Einstein equation
            </li>
            <li className="rounded-full border border-[hsl(var(--green)/0.32)] px-3 py-1.5">
              parameter-free cross-regime relation
            </li>
          </ul>
        </Link>
      ) : null}
    </div>
  );
}
