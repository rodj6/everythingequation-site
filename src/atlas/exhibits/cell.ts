/**
 * INSIDE THE GLASS CELL: a fixed toy carrier with three modes.
 *
 * A nonnegative self-adjoint operator K has eigenvalues 0, 1 and 2. Starting
 * from unit amplitude in one mode, the dissipative response leaves the length
 * exp(-γ λ t) and the coherent response turns a unit phasor by -t h(λ). Both
 * use the same mode. The rule h, the clock t and what the instrument keeps are
 * separate choices. No imports: tested on its own.
 */

export type Mode = 0 | 1 | 2;
export type PhaseRule = "standard" | "half";
export type Keep = "length" | "both";

export const MODES: readonly Mode[] = [0, 1, 2];
export const RATE = 1;
export const T_MAX = 3;

export interface CellState {
  mode: Mode;
  t: number;
  rule: PhaseRule;
  keep: Keep;
  /** The two-row strip: do the direction tags sit with their own lengths? */
  tags: "aligned" | "crossed";
}

export const INITIAL_CELL: CellState = { mode: 1, t: 1, rule: "standard", keep: "both", tags: "aligned" };

export const turnRate = (mode: number, rule: PhaseRule): number => (rule === "half" ? Math.min(mode, 2) / 2 : Math.min(mode, 2));
export const lengthAt = (mode: number, t: number): number => Math.exp(-RATE * mode * t);
/** Signed angle in radians; negative is clockwise. */
export const phaseAt = (mode: number, t: number, rule: PhaseRule): number => -t * turnRate(mode, rule) || 0;

export interface CellReading {
  length: number;
  phase: number;
  /** The unit phasor on ordinary axes, +real to the right. */
  x: number;
  y: number;
}

export function readCell({ mode, t, rule }: Pick<CellState, "mode" | "t" | "rule">): CellReading {
  const phase = phaseAt(mode, t, rule);
  return { length: lengthAt(mode, t), phase, x: Math.cos(phase), y: Math.sin(phase) };
}

/** Which phase rules fit what was kept, with the mode and time known. */
export function rulesThatFit(state: CellState): PhaseRule[] {
  const seen = readCell(state);
  return (["standard", "half"] as const).filter((rule) => {
    const other = readCell({ ...state, rule });
    if (Math.abs(other.length - seen.length) > 1e-12) return false;
    return state.keep === "length" || Math.abs(other.phase - seen.phase) < 1e-12;
  });
}

/** The strip for modes 1 and 2 at time 1 under the standard rule, as paired on show. */
export function strip(tags: CellState["tags"]): Array<{ length: number; lengthMode: Mode; phase: number; phaseMode: Mode; fits: boolean }> {
  return ([1, 2] as const).map((mode) => {
    const phaseMode: Mode = tags === "aligned" ? mode : mode === 1 ? 2 : 1;
    const length = lengthAt(mode, 1);
    const phase = phaseAt(phaseMode, 1, "standard");
    // A row fits when some single mode of the carrier gives both of its numbers.
    const fits = MODES.some((m) => Math.abs(lengthAt(m, 1) - length) < 1e-12 && Math.abs(phaseAt(m, 1, "standard") - phase) < 1e-12);
    return { length, lengthMode: mode, phase, phaseMode, fits };
  });
}

export const CELL_KEYS = ["lambda", "t", "rule", "keep", "tags"] as const;

export function readCellState(params: URLSearchParams): { state: CellState; valid: boolean } {
  const bad = { state: INITIAL_CELL, valid: false };
  const lambda = params.get("lambda") ?? "1";
  if (!/^[012]$/.test(lambda)) return bad;
  const t = params.has("t") ? Number(params.get("t")) : 1;
  if (!Number.isFinite(t) || t < 0 || t > T_MAX) return bad;
  const rule = params.get("rule") ?? "standard";
  const keep = params.get("keep") ?? "both";
  const tags = params.get("tags") ?? "aligned";
  if ((rule !== "standard" && rule !== "half") || (keep !== "length" && keep !== "both") || (tags !== "aligned" && tags !== "crossed")) return bad;
  return { state: { mode: Number(lambda) as Mode, t: Math.round(t * 100) / 100, rule, keep, tags }, valid: true };
}

export function writeCellState(state: CellState): Record<(typeof CELL_KEYS)[number], string | null> {
  return { lambda: String(state.mode), t: String(Math.round(state.t * 100) / 100), rule: state.rule, keep: state.keep, tags: state.tags === "crossed" ? "crossed" : null };
}
