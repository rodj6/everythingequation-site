/**
 * THE EXHIBITS. One entry per worked example that opens on the instrument.
 *
 * An exhibit is a layer over the page the visitor was on: its settings travel
 * in the address beside the page's own, and closing it removes only them. To
 * add one: write its model in src/atlas/exhibits, add an entry here, and give
 * it a component in src/components/atlas/labs.
 */
import { INITIAL_CELL, lengthAt, MODES, phaseAt, readCellState, writeCellState, CELL_KEYS, type CellState } from "./exhibits/cell";
import { EQUATION_EXAMPLES, INITIAL_LAW, LAW_KEYS, readLawState, writeLawState, type LawState } from "./exhibits/law";
import { INITIAL_ROUTES, readRoutesState, routeOf, ROUTES_KEYS, writeRoutesState, type RoutesState } from "./exhibits/routes";
import { INITIAL_SOURCE, readSourceState, SOURCE_KEYS, writeSourceState, type SourceState } from "./exhibits/source";
import { INITIAL_TURN, readTurn, TURN_KEYS, writeTurn, type TurnState } from "./exhibits/turn";
import { REST_SCENE, type SceneState } from "./optics/photos";

export type LabId = "turn" | "cell" | "routes" | "law" | "equation" | "source";
export interface EquationState { example: string; step: number }

export type Lab =
  | { id: "turn"; state: TurnState; valid: boolean }
  | { id: "cell"; state: CellState; valid: boolean }
  | { id: "routes"; state: RoutesState; valid: boolean }
  | { id: "law"; state: LawState; valid: boolean }
  | { id: "equation"; state: EquationState; valid: boolean }
  | { id: "source"; state: SourceState; valid: boolean };
export type LabState<I extends LabId> = Extract<Lab, { id: I }>["state"];

export interface LabMeta {
  id: LabId;
  /** The question the exhibit asks. */
  title: string;
  /** Where it opens on the instrument. */
  place: string;
  stage: "source" | "law" | "aperture" | "field" | "readout";
  line: string;
  /** The words on the button that opens it. */
  action: string;
  /** Words a visitor might search for. */
  aliases: string[];
  /** Atlas entries the exhibit illustrates. */
  entries: string[];
}

export const LABS: readonly LabMeta[] = [
  {
    id: "turn", title: "One mark. How many journeys?", place: "On the plate", stage: "readout",
    line: "Thirteen is saved on the glass. Work out which runs could have left it, and what a second reading adds.",
    action: "Touch mark 13",
    aliases: ["12", "13", "28", "29", "turn", "missing turn", "dial", "second probe", "sharp", "sharpness", "same run", "clamp", "test a mark", "fibre", "wheel", "flag", "clicks", "possible runs", "reading"],
    entries: ["foundation-target-necessity", "foundation-minimal-completion", "foundation-non-equivalence"],
  },
  {
    id: "cell", title: "What turns? What fades?", place: "Inside the glass cell", stage: "field",
    line: "Follow one mode of the field on two scales: a compass for its turn, a bar for its strength.",
    action: "Open the glass cell",
    aliases: ["cscf", "phase", "compass", "mode", "amplitude", "coherent", "dissipative", "fading", "common carrier", "field cell", "eigenvalue", "spectral", "canonical field"],
    entries: ["canonical-field", "cscf-operator-origin", "field-fingerprint"],
  },
  {
    id: "routes", title: "What can this case support?", place: "Behind the iris", stage: "aperture",
    line: "Draw the aperture apart. Change what a case supplies and watch which of the four routes opens.",
    action: "Inspect the routes",
    aliases: ["routes", "full", "effective", "residue", "null", "turret", "exploded", "aperture", "admission", "condition"],
    entries: ["aperture-routing", "route-effective", "route-residue", "route-null"],
  },
  {
    id: "law", title: "What do the starting rules admit?", place: "Between the law lenses", stage: "law",
    line: "Choose the permitted pieces and moves. Apply them until nothing new appears.",
    action: "Work the rules",
    aliases: ["law", "rules", "closure", "closed", "fixed point", "admit", "admissible", "stable", "stability", "tier 0"],
    entries: ["tier0-law", "omega"],
  },
  {
    id: "equation", title: "The Everything Equation", place: "On the law glass", stage: "law",
    line: "Take a proposed law through the three operations and see whether it comes back unchanged.",
    action: "Work the equation",
    aliases: ["everything equation", "origins", "origin", "history of the theory", "fixed point", "jeremy rodgers", "l = ω(δ(∂(l)))", "operations"],
    entries: ["everything-equation-schema", "tier0-law"],
  },
  {
    id: "source", title: "Where the description begins", place: "In front of the lamp", stage: "source",
    line: "Start with nothing drawn. Make one distinction, then another, and open the six parts of Ω.",
    action: "Draw the first distinction",
    aliases: ["ground", "unconditioned ground", "unsplit", "the whole", "distinction", "distinctions", "omega", "ω", "formation", "beginning"],
    entries: ["omega", "tier0-law"],
  },
];

export const labMeta = (id: LabId): LabMeta => LABS.find((lab) => lab.id === id)!;
export const labsOfStage = (stage: string): LabMeta[] => LABS.filter((lab) => lab.stage === stage);

export function searchLabs(query: string): LabMeta[] {
  const words = query.trim().toLowerCase();
  if (!words) return [];
  return LABS
    .map((lab) => ({ lab, score: lab.aliases.includes(words) ? 3 : lab.title.toLowerCase().includes(words) ? 2 : words.length > 2 && lab.aliases.some((alias) => alias.includes(words)) ? 1 : 0 }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.lab);
}

export function openLab(id: LabId): Lab {
  switch (id) {
    case "turn": return { id, state: INITIAL_TURN, valid: true };
    case "cell": return { id, state: INITIAL_CELL, valid: true };
    case "routes": return { id, state: INITIAL_ROUTES, valid: true };
    case "law": return { id, state: INITIAL_LAW, valid: true };
    case "equation": return { id, state: { example: "steady", step: 0 }, valid: true };
    case "source": return { id, state: INITIAL_SOURCE, valid: true };
  }
}

// ───────────────────────────── The address ─────────────────────────────

export const LAB_VERSION = "1";
const EQUATION_KEYS = ["law", "step"] as const;
/** Every key an exhibit may put in the address. */
export const LAB_KEYS: readonly string[] = ["lab", "v", ...TURN_KEYS, ...CELL_KEYS, ...ROUTES_KEYS, ...LAW_KEYS, ...EQUATION_KEYS, ...SOURCE_KEYS];

function readEquation(params: URLSearchParams): { state: EquationState; valid: boolean } {
  const example = params.get("law") ?? "steady";
  const step = params.has("step") ? Number(params.get("step")) : 0;
  const valid = EQUATION_EXAMPLES.some((item) => item.id === example) && Number.isInteger(step) && step >= 0 && step <= 4;
  return valid ? { state: { example, step }, valid } : { state: { example: "steady", step: 0 }, valid };
}

/** The exhibit an address asks for, or null. An unknown name or version opens the worked mark and says so. */
export function readLab(params: URLSearchParams): Lab | null {
  const id = params.get("lab");
  if (id === null) return null;
  const known = LABS.some((lab) => lab.id === id);
  if (!known || (params.has("v") && params.get("v") !== LAB_VERSION)) return { id: "turn", state: INITIAL_TURN, valid: false };
  switch (id as LabId) {
    case "turn": return { id: "turn", ...readTurn(params) };
    case "cell": return { id: "cell", ...readCellState(params) };
    case "routes": return { id: "routes", ...readRoutesState(params) };
    case "law": return { id: "law", ...readLawState(params) };
    case "equation": return { id: "equation", ...readEquation(params) };
    case "source": return { id: "source", ...readSourceState(params) };
  }
}

export function writeLab(params: URLSearchParams, lab: Lab | null): void {
  for (const key of LAB_KEYS) params.delete(key);
  if (!lab) return;
  const values: Record<string, string | null> =
    lab.id === "turn" ? writeTurn(lab.state)
    : lab.id === "cell" ? writeCellState(lab.state)
    : lab.id === "routes" ? writeRoutesState(lab.state)
    : lab.id === "law" ? writeLawState(lab.state)
    : lab.id === "source" ? writeSourceState(lab.state)
    : { law: lab.state.example, step: String(lab.state.step) };
  params.set("lab", lab.id);
  params.set("v", LAB_VERSION);
  for (const [key, value] of Object.entries(values)) if (value !== null) params.set(key, value);
}

// ───────────────────────────── What the instrument does ─────────────────────────────

/** Settings of the picture that belong to looking, not to the evidence: never in a link. */
export interface LabLook {
  /** Turn: seen from the side, with the leaves apart. */
  side: boolean;
  /** Turn: the exhibit's own image clarity. The bench keeps its own iris setting. */
  clarity: number;
}
export const REST_LOOK: LabLook = { side: true, clarity: 0.38 };

export function sceneOfLab(lab: Lab, look: LabLook): SceneState {
  switch (lab.id) {
    case "turn": return { ...REST_SCENE, view: look.side ? "plate-side" : "plate", blank: true, leaves: look.side, aperture: look.clarity };
    case "cell": return { ...REST_SCENE, view: "lab-cell", open: "cell", cell: {
      mode: lab.state.mode, length: lengthAt(lab.state.mode, lab.state.t),
      lengths: MODES.map((mode) => lengthAt(mode, lab.state.t)),
      phases: lab.state.keep === "length" ? null : MODES.map((mode) => phaseAt(mode, lab.state.t, lab.state.rule)),
    } };
    case "routes": return { ...REST_SCENE, view: "lab-routes", open: "routes", route: routeOf(lab.state) };
    case "law":
    case "equation": return { ...REST_SCENE, view: "lab-law", open: "law" };
    case "source": return { ...REST_SCENE, view: "lab-source", open: "source", cartridge: lab.state.level === "omega" };
  }
}
