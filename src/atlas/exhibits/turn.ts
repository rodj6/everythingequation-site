/**
 * THE MISSING TURN: the finite model behind the worked dial on the plate.
 *
 * A dial has sixteen stops. A run is a number of clicks from zero. Four runs
 * are allowed in this example. The plate keeps only the last stop, so two
 * different runs leave the same mark. A second reading may or may not tell
 * them apart, and it only speaks about the first run when both readings were
 * taken from that same run.
 *
 * Every picture, caption, link and spoken summary uses `infer` below. It works
 * from the readings on show and nothing else: the run that a demonstration
 * happened to use is never passed in.
 *
 * This file has no imports, so it can be tested on its own
 * (scripts/atlas/exhibits.test.mjs).
 */

export const RUNS = [12, 13, 28, 29] as const;
export type Run = (typeof RUNS)[number];
export type Stop = 12 | 13;
/** What the second pickup measures: nothing, the eight-stop wheel, or the full-turn flag. */
export type Head = "off" | "wheel" | "flag";
/** Were both readings taken from one run, or was a fresh run drawn for the second? */
export type LinkRule = "held" | "fresh";
export type Ask = "length" | "odd";

export const DIAL = 16;
export const WHEEL = 8;

export const lastStop = (run: number): number => run % DIAL;
export const wheelAt = (run: number): number => run % WHEEL;
export const flagAt = (run: number): number => Math.floor(run / DIAL);
export const readHead = (run: number, head: Exclude<Head, "off">): number => (head === "wheel" ? wheelAt(run) : flagAt(run));

/** The readings on show, and the rule they were taken under. */
export interface TurnEvidence {
  stop: Stop;
  head: Head;
  /** The second reading; null when the second pickup is out. */
  value: number | null;
  link: LinkRule;
}

export interface TurnState extends TurnEvidence {
  ask: Ask;
}

export const INITIAL_TURN: TurnState = { stop: 13, head: "off", value: null, link: "held", ask: "length" };

/** Readings each pickup can show in this example, whatever the stop. */
export const HEAD_VALUES: Record<Exclude<Head, "off">, readonly number[]> = { wheel: [4, 5], flag: [0, 1] };

export interface TurnInference {
  /** Every history that fits: one run, or an ordered pair of runs. Held pairs repeat the run. */
  histories: Array<readonly [Run] | readonly [Run, Run]>;
  /** The possible first runs, without repeats. */
  firsts: Run[];
  /** False when no history fits the readings under the rule. */
  compatible: boolean;
  /** Distinct answers to the question asked about the first run. */
  answers: Array<number | boolean>;
  /** True when every possible first run gives the same answer. */
  settled: boolean;
}

/** Everything the readings on show allow. */
export function infer({ stop, head, value, link, ask }: TurnState): TurnInference {
  const left = RUNS.filter((run) => lastStop(run) === stop);
  let histories: TurnInference["histories"];
  if (head === "off" || value === null) histories = left.map((run) => [run] as const);
  else if (link === "held") histories = left.filter((run) => readHead(run, head) === value).map((run) => [run, run] as const);
  else histories = left.flatMap((first) => RUNS.filter((second) => readHead(second, head) === value).map((second) => [first, second] as const));
  const firsts = [...new Set(histories.map((history) => history[0]))];
  const answers = [...new Set(firsts.map((run) => (ask === "odd" ? run % 2 === 1 : run)))];
  return { histories, firsts, compatible: histories.length > 0, answers, settled: answers.length === 1 };
}

/** The reading a pickup shows when the demonstration's prepared run is measured. For the script only. */
export function preparedRun(stop: Stop): Run {
  return stop === 13 ? 29 : 28;
}

/** A state with everything that could not have been shown removed. */
export function tidyTurn(state: TurnState): TurnState {
  if (state.head === "off") return { ...state, value: null };
  if (state.value === null || !HEAD_VALUES[state.head].includes(state.value)) return { ...state, head: "off", value: null };
  return state;
}

// ───────────────────────────── Running it forwards ─────────────────────────────

export interface Tick {
  clicks: number;
  /** Where the dial stands after this many clicks. */
  stop: number;
  /** Has the dial passed zero again since it started? */
  flag: number;
  wheel: number;
}

export function tickAt(clicks: number): Tick {
  return { clicks, stop: lastStop(clicks), flag: flagAt(clicks), wheel: wheelAt(clicks) };
}

// ───────────────────────────── Can the totals give it away? ─────────────────────────────

export interface PairShare {
  stop: number;
  flag: number;
  count: number;
  total: number;
}

/** How often each pair of readings occurs when every card is equally likely. */
export function pairShares(link: LinkRule): PairShare[] {
  const histories: Array<[number, number]> = link === "held" ? RUNS.map((run) => [run, run]) : RUNS.flatMap((a) => RUNS.map((b) => [a, b] as [number, number]));
  const cells: PairShare[] = [];
  for (const stop of [12, 13]) {
    for (const flag of [0, 1]) {
      cells.push({ stop, flag, total: histories.length, count: histories.filter(([a, b]) => lastStop(a) === stop && flagAt(b) === flag).length });
    }
  }
  return cells;
}

/** Read the last stop twice: in how many of the equally likely histories do the two readings differ? */
export function repeatDisagreement(link: LinkRule): { count: number; total: number } {
  const histories = link === "held" ? RUNS.map((run) => [run, run]) : RUNS.flatMap((a) => RUNS.map((b) => [a, b]));
  return { count: histories.filter(([a, b]) => lastStop(a) !== lastStop(b)).length, total: histories.length };
}

// ───────────────────────────── The address ─────────────────────────────

export const TURN_KEYS = ["stop", "head", "value", "link", "ask"] as const;

/**
 * Read a shared example. Only readings travel in a link, never the run behind
 * them. `valid` is false when something is missing or unknown; the starting
 * example is then used, and the page says so.
 */
export function readTurn(params: URLSearchParams): { state: TurnState; valid: boolean } {
  const bad = { state: INITIAL_TURN, valid: false };
  const stop = params.get("stop");
  if (stop !== null && stop !== "12" && stop !== "13") return bad;
  const head = params.get("head") ?? "off";
  if (head !== "off" && head !== "wheel" && head !== "flag") return bad;
  const link = params.get("link") ?? "held";
  if (link !== "held" && link !== "fresh") return bad;
  const ask = params.get("ask") ?? "length";
  if (ask !== "length" && ask !== "odd") return bad;
  let value: number | null = null;
  if (head !== "off") {
    const text = params.get("value");
    value = text !== null && /^\d$/.test(text) ? Number(text) : null;
    if (value === null || !HEAD_VALUES[head].includes(value)) return bad;
  }
  return { state: { stop: stop === "12" ? 12 : 13, head, value, link, ask }, valid: true };
}

export function writeTurn(state: TurnState): Record<(typeof TURN_KEYS)[number], string | null> {
  return {
    stop: String(state.stop),
    head: state.head,
    value: state.head === "off" || state.value === null ? null : String(state.value),
    link: state.link,
    ask: state.ask,
  };
}
