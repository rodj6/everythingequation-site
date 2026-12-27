/**
 * WHERE A DESCRIPTION BEGINS: drawing distinctions, one at a time.
 *
 * With no distinction drawn there is one undivided whole and nothing to
 * compare. Each independent yes-or-no distinction doubles the cases that can
 * be told apart, and two cases are neighbours when exactly one distinction
 * separates them. Ordinary counting, used to show what "specified" means; it
 * does not derive Ω. No imports: tested on its own.
 */

export const MAX_DISTINCTIONS = 3;

export interface SourceState {
  /** "ground": nothing drawn. "whole": the unsplit. "bench": at least one distinction, or Ω's own parts. */
  level: "ground" | "whole" | "omega";
  distinctions: number;
  /** The case the visitor is standing on. */
  at: number;
  /** Which of the six entries of Ω is open, or null. */
  part: number | null;
}

export const INITIAL_SOURCE: SourceState = { level: "whole", distinctions: 0, at: 0, part: null };

export interface Relation {
  from: number;
  to: number;
  /** Which distinction separates the pair (0-based). */
  by: number;
}

export function cases(distinctions: number): number[] {
  return Array.from({ length: 2 ** distinctions }, (_, index) => index);
}

export function relations(distinctions: number): Relation[] {
  const list: Relation[] = [];
  for (const from of cases(distinctions)) {
    for (let by = 0; by < distinctions; by++) {
      const to = from ^ (1 << by);
      if (to > from) list.push({ from, to, by });
    }
  }
  return list;
}

/** Number of distinctions on which two cases differ. */
export function separation(a: number, b: number): number {
  let bits = a ^ b;
  let count = 0;
  while (bits) {
    count += bits & 1;
    bits >>= 1;
  }
  return count;
}

export const SOURCE_KEYS = ["level", "cuts", "part"] as const;

export function readSourceState(params: URLSearchParams): { state: SourceState; valid: boolean } {
  const level = params.get("level") ?? "whole";
  const cuts = params.has("cuts") ? Number(params.get("cuts")) : 0;
  const part = params.has("part") ? Number(params.get("part")) : null;
  if ((level !== "ground" && level !== "whole" && level !== "omega") || !Number.isInteger(cuts) || cuts < 0 || cuts > MAX_DISTINCTIONS) return { state: INITIAL_SOURCE, valid: false };
  if (part !== null && (!Number.isInteger(part) || part < 0 || part > 5)) return { state: INITIAL_SOURCE, valid: false };
  return { state: { level, distinctions: level === "whole" ? cuts : 0, at: 0, part: level === "omega" ? part : null }, valid: true };
}

export function writeSourceState(state: SourceState): Record<(typeof SOURCE_KEYS)[number], string | null> {
  return { level: state.level, cuts: state.level === "whole" ? String(state.distinctions) : null, part: state.level === "omega" && state.part !== null ? String(state.part) : null };
}
