/**
 * WHAT THE RULES ADMIT: a small closure to work by hand.
 *
 * Some stops of the sixteen-stop dial are given at the start. Some moves are
 * allowed. Applying the moves again and again admits new stops until a round
 * adds nothing: the smallest collection that holds the start and is closed
 * under the moves. This is the shape of the Tier 0 statement (a least fixed
 * point), shown on an ordinary example. No imports: tested on its own.
 */

export const STOPS = 16;

export interface Move {
  id: string;
  label: string;
  apply: (stop: number) => number;
}

export const MOVES: readonly Move[] = [
  { id: "on4", label: "Go on four", apply: (stop) => (stop + 4) % STOPS },
  { id: "on6", label: "Go on six", apply: (stop) => (stop + 6) % STOPS },
  { id: "over", label: "Flip across zero", apply: (stop) => (STOPS - stop) % STOPS },
];

export interface LawState {
  /** Stops given at the start. */
  given: number[];
  /** Ids of the allowed moves. */
  moves: string[];
  /** How many rounds have been applied. */
  round: number;
  /** A stop put in by hand that the rules never built, or null. */
  extra: number | null;
}

export const INITIAL_LAW: LawState = { given: [0], moves: ["on4"], round: 0, extra: null };

const sorted = (set: Iterable<number>) => [...new Set(set)].sort((a, b) => a - b);

/** One round: keep everything, add what each allowed move makes from it. */
export function applyRound(stops: readonly number[], moves: readonly string[]): number[] {
  const active = MOVES.filter((move) => moves.includes(move.id));
  return sorted([...stops, ...stops.flatMap((stop) => active.map((move) => move.apply(stop)))]);
}

/** Each round from the start until nothing new appears. The last entry is the closed collection. */
export function rounds(given: readonly number[], moves: readonly string[]): number[][] {
  const list = [sorted(given)];
  for (;;) {
    const now = list[list.length - 1];
    const next = applyRound(now, moves);
    if (next.length === now.length) return list;
    list.push(next);
  }
}

export interface LawReading {
  /** Stops admitted after the rounds applied so far, without the stowaway. */
  admitted: number[];
  /** Stops that arrived in the latest round. */
  fresh: number[];
  /** True when another round adds nothing. */
  closed: boolean;
  /** Everything the rules can ever reach from the start. */
  least: number[];
  /** With a stowaway: the smallest closed collection that holds it as well. */
  withExtra: number[] | null;
}

export function readLaw({ given, moves, round, extra }: LawState): LawReading {
  const all = rounds(given, moves);
  const at = Math.min(round, all.length - 1);
  const least = all[all.length - 1];
  const before = at > 0 ? all[at - 1] : [];
  const outside = extra !== null && !least.includes(extra);
  const withExtra = outside ? rounds([...least, extra], moves).at(-1)! : null;
  return { admitted: all[at], fresh: at > 0 ? all[at].filter((stop) => !before.includes(stop)) : [], closed: at === all.length - 1, least, withExtra };
}

export const LAW_KEYS = ["given", "moves", "round", "extra"] as const;

export function readLawState(params: URLSearchParams): { state: LawState; valid: boolean } {
  const bad = { state: INITIAL_LAW, valid: false };
  const stops = (text: string) => (/^\d{1,2}(-\d{1,2}){0,15}$/.test(text) ? sorted(text.split("-").map(Number)) : null);
  const given = params.has("given") ? stops(params.get("given")!) : INITIAL_LAW.given;
  const moves = params.has("moves") ? params.get("moves")!.split("-").filter(Boolean) : INITIAL_LAW.moves;
  const round = params.has("round") ? Number(params.get("round")) : 0;
  const extra = params.has("extra") ? Number(params.get("extra")) : null;
  if (!given || given.some((stop) => stop >= STOPS) || moves.some((id) => !MOVES.some((move) => move.id === id))) return bad;
  if (!Number.isInteger(round) || round < 0 || round > STOPS || (extra !== null && (!Number.isInteger(extra) || extra < 0 || extra >= STOPS))) return bad;
  return { state: { given, moves, round, extra }, valid: true };
}

export function writeLawState(state: LawState): Record<(typeof LAW_KEYS)[number], string | null> {
  return { given: state.given.join("-"), moves: state.moves.join("-"), round: String(state.round), extra: state.extra === null ? null : String(state.extra) };
}

// ───────────────────────────── The Everything Equation, worked once ─────────────────────────────

/**
 * L = Ω(Δ(∂(L))) on an ordinary example. A proposed law is written as a list of
 * click counts. ∂ removes differences of presentation (order, repeats, and extra
 * whole turns that end on the same stop). Δ keeps the stops the chosen test
 * admits. Ω completes what is left under the move "go on four". If the stops
 * that come back are the stops that went in, the list describes a fixed point.
 */
export interface EquationExample {
  id: string;
  label: string;
  written: number[];
}

export const EQUATION_EXAMPLES: readonly EquationExample[] = [
  { id: "steady", label: "0, 4, 8, 12", written: [0, 4, 8, 12] },
  { id: "wordy", label: "12, 4, 20, 0, 8, 4", written: [12, 4, 20, 0, 8, 4] },
  { id: "short", label: "0, 4, 13", written: [0, 4, 13] },
];

export const admissible = (stop: number): boolean => stop % 2 === 0;

export interface EquationWork {
  proposed: number[];
  collapsed: number[];
  kept: number[];
  completed: number[];
  fixed: boolean;
}

export function workEquation(written: readonly number[]): EquationWork {
  const collapsed = sorted(written.map((clicks) => clicks % STOPS));
  const kept = collapsed.filter(admissible);
  const completed = kept.length ? rounds(kept, ["on4"]).at(-1)! : [];
  return { proposed: [...written], collapsed, kept, completed, fixed: completed.length === collapsed.length && completed.every((stop, index) => stop === collapsed[index]) };
}
