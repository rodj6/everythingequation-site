/**
 * WHICH PHOTOGRAPH FITS WHAT IS ON SHOW.
 *
 * The photographs were rendered from the engine's own model, from the eye
 * points in views.ts (see tools/atlas-photo). A photograph is used only when
 * everything it shows matches; otherwise the live drawing stays.
 */
import type { ViewId } from "./views";

export const PHOTOS_PATH = "/atlas-photos/v1";

/** What the instrument looks like: every part that can change. All amounts run 0..1. */
export interface SceneState {
  view: ViewId;
  aperture: number;
  probe: boolean;
  /** Marks cleared from the plate for a drawing. */
  blank: boolean;
  /** The two leaves drawn out from the plate. */
  leaves: boolean;
  /** Which exhibit stands open, with its reading glass up. */
  open: "source" | "law" | "routes" | "cell" | null;
  /** Source exhibit only: the six plates drawn out of the lamp. */
  cartridge: boolean;
  /** Which route's socket stands on the axis. */
  route: "full" | "effective" | "residue" | "null";
  /** Field cell while it is being read: the chosen mode, and what is left and which way it points for every mode (no phases: the direction was not kept). */
  cell: { mode: number; length: number; lengths: readonly number[]; phases: readonly number[] | null } | null;
  /** 1 = lit as usual; lower values darken the whole picture. */
  light: number;
}

export const REST_SCENE: SceneState = {
  view: "overview", aperture: 0.38, probe: false, blank: false, leaves: false, open: null, cartridge: false, route: "full", cell: null, light: 1,
};

/** Iris openings the patches hold, in order. */
export const IRIS_STATES = [0, 0.08, 0.16, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 1] as const;

/** Position of an opening among the prepared states, as a fractional index. */
export function irisIndex(aperture: number): number {
  const states = IRIS_STATES;
  if (aperture <= states[0]) return 0;
  for (let i = 1; i < states.length; i++) {
    if (aperture <= states[i]) return i - 1 + (aperture - states[i - 1]) / (states[i] - states[i - 1]);
  }
  return states.length - 1;
}

/** Where the iris lies in the photographs that have it in several states: left, bottom, width, height (0..1). */
export const IRIS_PATCH: Partial<Record<ViewId, [number, number, number, number]>> = {
  overview: [0.41, 0.42, 0.155, 0.29],
  law: [0.62, 0.31, 0.33, 0.62],
  aperture: [0.3, 0.17, 0.44, 0.8],
};

export interface PhotoChoice {
  /** File name without folder, size suffix or extension. */
  name: string;
  /** Name of the stacked iris states for this view, when the iris may be at any opening. */
  patch: string | null;
}

/** The photograph for a scene, or null when none matches. */
export function photoFor(scene: SceneState): PhotoChoice | null {
  const { view, probe, open, route, leaves, cartridge } = scene;
  const patch = IRIS_PATCH[view] ? `${view}-iris` : null;
  if (view === "lab-routes") return open === "routes" ? { name: `lab-routes-${route}`, patch: null } : null;
  if (view === "lab-source") return open === "source" ? { name: cartridge ? "lab-source-plates" : "lab-source", patch: null } : null;
  if (view === "lab-law") return open === "law" ? { name: "lab-law", patch: null } : null;
  if (view === "lab-cell") return open === "cell" ? { name: "lab-cell", patch: null } : null;
  if (open) return null;
  if (view === "plate-side") return leaves ? { name: "plate-side", patch: null } : null;
  if (leaves) return null;
  if (view === "plate") return { name: "plate", patch: null };
  if (view === "readout" || view === "overview") return { name: probe ? `${view}-probe` : view, patch };
  return { name: view, patch };
}

// ───────────────────────────── Complete still pictures ─────────────────────────────

/** Iris settings a complete still exists for, where the opening shows. */
export const STILL_APERTURES = [0.08, 0.38, 0.9] as const;
const STILL_WITH_IRIS = new Set<ViewId>(["overview", "aperture", "readout"]);

export const nearestStillAperture = (aperture: number): number =>
  STILL_APERTURES.reduce<number>((best, value) => (Math.abs(value - aperture) < Math.abs(best - aperture) ? value : best), STILL_APERTURES[1]);

/** The finished picture (sky, light and marks included) used when nothing is drawn live. */
export function stillFor(scene: SceneState): string {
  const name = photoFor(scene)?.name ?? scene.view;
  const opening = STILL_WITH_IRIS.has(scene.view) ? `-${Math.round(nearestStillAperture(scene.aperture) * 100).toString().padStart(2, "0")}` : "";
  return `still-${name}${opening}`;
}

export const pictureUrl = (name: string, small = false): string => `${PHOTOS_PATH}/${name}${small ? "-s" : ""}.webp`;
