/**
 * THE FOUR ROUTES OF THE APERTURE: which one is open follows from the case.
 *
 * The routes are alternatives, not steps. The order of the checks is the one in
 * the Atlas entries: a full carrier where the case supplies all the field
 * needs; otherwise a controlled response; otherwise a named obstruction; and
 * the null route only when none of the three exists. No imports: tested on its own.
 */

export type RouteId = "full" | "effective" | "residue" | "null";
export const ROUTE_IDS: readonly RouteId[] = ["full", "effective", "residue", "null"];

export interface RoutesState {
  /** The case supplies the spectral structure the field needs. */
  spectral: boolean;
  /** A controlled response survives after some detail is set aside. */
  response: boolean;
  /** The missing piece, or the condition that fails, can be named. */
  named: boolean;
  /** Which socket is being read about. Reading about a route never opens it. */
  look: RouteId | null;
}

export const INITIAL_ROUTES: RoutesState = { spectral: true, response: true, named: true, look: null };

export function routeOf({ spectral, response, named }: Pick<RoutesState, "spectral" | "response" | "named">): RouteId {
  if (spectral) return "full";
  if (response) return "effective";
  if (named) return "residue";
  return "null";
}

export const ROUTES_KEYS = ["case", "look"] as const;

/** The case is written as three digits, 1 for yes: spectral, response, named. */
export function readRoutesState(params: URLSearchParams): { state: RoutesState; valid: boolean } {
  const text = params.get("case") ?? "111";
  const look = params.get("look");
  if (!/^[01]{3}$/.test(text) || (look !== null && !(ROUTE_IDS as readonly string[]).includes(look))) return { state: INITIAL_ROUTES, valid: false };
  return { state: { spectral: text[0] === "1", response: text[1] === "1", named: text[2] === "1", look: look as RouteId | null }, valid: true };
}

export function writeRoutesState(state: RoutesState): Record<(typeof ROUTES_KEYS)[number], string | null> {
  return { case: [state.spectral, state.response, state.named].map((yes) => (yes ? "1" : "0")).join(""), look: state.look };
}
