/**
 * WHERE THE VISITOR STANDS, AND WHERE EACH PIECE OF GLASS IS.
 *
 * One description serves three pictures: the live engine, the photographic
 * plates rendered from the same model, and the drawings the page lays over the
 * glass. Each view is a fixed eye point looking one way. A window of any shape
 * is then a rectangle cut from what that eye sees, so changing the window,
 * zooming, or making room for the controls never moves the eye, and a
 * photograph taken from the same point lines up exactly.
 *
 * Plain numbers only: no three.js, no React.
 */

export type ViewId =
  | "overview" | "source" | "law" | "aperture" | "field" | "readout"
  | "plate" | "plate-side" | "lab-source" | "lab-law" | "lab-routes" | "lab-cell";

export type Vec3 = [number, number, number];

/** A rectangle in the picture plane one unit in front of the eye: left, right, bottom, top. */
export interface Rect { l: number; r: number; b: number; t: number }

export interface EyeView {
  target: Vec3;
  /** Direction from the target toward the eye. */
  from: Vec3;
  distance: number;
  /** What must stay in sight, in world units around `centre` (default: the target): width and height. */
  fit: [number, number];
  /** For narrow windows: a closer subject. `centre` is a world point. */
  tight?: { centre: Vec3; fit: [number, number] };
  /** Half-angles (as tangents) covered by the photograph of this view, about its centre line. */
  photo: [number, number];
}

const AXIS = 2.08;
const LAMP = -4.2, LAW = -2.35, IRIS = -0.55, CELL = 1.45, SCREEN = 3.95;

/** The reading glasses that swing up beside a stage. They face the eye squarely. */
export const GLASSES = {
  source: { centre: [-1.72, 2.16, 1.2] as Vec3, radius: 0.8, view: "lab-source" as ViewId },
  law: { centre: [-0.2, 2.16, 1.2] as Vec3, radius: 0.8, view: "lab-law" as ViewId },
  routes: { centre: [2.5, 2.16, 1.2] as Vec3, radius: 0.8, view: "lab-routes" as ViewId },
  compass: { centre: [2.86, 2.2, 1.1] as Vec3, radius: 0.62, view: "lab-cell" as ViewId },
  scale: { centre: [4.18, 2.2, 1.22] as Vec3, radius: 0.62, view: "lab-cell" as ViewId },
} as const;
export type GlassId = keyof typeof GLASSES;

export const VIEWS: Record<ViewId, EyeView> = {
  overview: { target: [-0.3, 1.62, 0], from: [-1, 0.25, 1], distance: 16.6, fit: [8.7, 4.6], photo: [0.36, 0.27] },
  source: { target: [LAMP + 0.35, AXIS - 0.12, 0], from: [-0.5, 0.26, 1], distance: 6.6, fit: [3.7, 2.8], photo: [0.38, 0.285] },
  law: { target: [LAW + 0.1, AXIS - 0.1, 0], from: [-0.62, 0.28, 1], distance: 6.2, fit: [3.3, 2.5], photo: [0.38, 0.285] },
  aperture: { target: [IRIS, AXIS - 0.04, 0], from: [-1, 0.22, 0.92], distance: 5.4, fit: [2.9, 2.5], photo: [0.38, 0.285] },
  field: { target: [CELL, AXIS - 0.1, 0], from: [-0.4, 0.3, 1], distance: 5.4, fit: [2.1, 1.75], photo: [0.38, 0.285] },
  readout: { target: [SCREEN - 0.25, AXIS, 0], from: [-1, 0.16, 0.98], distance: 7.3, fit: [4.1, 3.3], photo: [0.4, 0.3] },
  plate: { target: [SCREEN, AXIS, 0], from: [-1, 0.2, 0.545], distance: 6.0, fit: [2.75, 2.72], photo: [0.41, 0.305] },
  "plate-side": { target: [SCREEN - 0.42, AXIS, 0], from: [-0.86, 0.26, 0.8], distance: 6.0, fit: [2.95, 2.75], photo: [0.41, 0.305] },
  "lab-source": { target: [-2.62, 2.06, 0.4], from: [-0.34, 0.15, 1], distance: 7.2, fit: [4.75, 2.5], tight: { centre: [-1.86, 2.14, 1.2], fit: [2.0, 1.78] }, photo: [0.42, 0.31] },
  "lab-law": { target: [-1.26, 2.06, 0.4], from: [-0.34, 0.15, 1], distance: 7.2, fit: [4.85, 2.5], tight: { centre: [-0.34, 2.14, 1.2], fit: [2.0, 1.78] }, photo: [0.42, 0.31] },
  "lab-routes": { target: [1.2, 1.92, 0.4], from: [-0.62, 0.17, 1], distance: 7.8, fit: [5.35, 2.8], tight: { centre: [2.36, 2.14, 1.2], fit: [2.0, 1.78] }, photo: [0.44, 0.325] },
  "lab-cell": { target: [2.72, 2.06, 0.5], from: [-0.2, 0.15, 1], distance: 7.6, fit: [5.05, 2.3], tight: { centre: [3.5, 2.2, 1.16], fit: [2.72, 1.5] }, photo: [0.42, 0.31] },
};

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: Vec3, b: Vec3, k = 1): Vec3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec3): Vec3 => { const n = Math.hypot(...a) || 1; return [a[0] / n, a[1] / n, a[2] / n]; };

export interface Eye {
  position: Vec3;
  right: Vec3;
  up: Vec3;
  /** From the eye into the picture. */
  forward: Vec3;
}

export function eyeAt(position: Vec3, target: Vec3): Eye {
  const forward = unit(sub(target, position));
  const right = unit(cross(forward, [0, 1, 0]));
  return { position, forward, right, up: cross(right, forward) };
}

export function eyePosition(view: EyeView): Vec3 {
  return add(view.target, unit(view.from), view.distance);
}

export function eyeOf(id: ViewId): Eye {
  return eyeAt(eyePosition(VIEWS[id]), VIEWS[id].target);
}

/** A world point in the picture plane one unit from the eye. */
export function look(eye: Eye, point: Vec3): { x: number; y: number; depth: number } {
  const d = sub(point, eye.position);
  const depth = dot(d, eye.forward);
  return { x: dot(d, eye.right) / depth, y: dot(d, eye.up) / depth, depth };
}

/** Parts of the window hidden by controls, as fractions of its size. */
export interface Cover { left?: number; right?: number; top?: number; bottom?: number }

/** How far a window of this width (CSS pixels) moves to the closer subject. */
export const compactness = (width: number): number => 1 - smooth(540, 760, width);

/** The rectangle of a view shown in a window of this shape. `compact` (0..1) moves to the closer subject of an exhibit. */
export function windowRect(id: ViewId, aspect: number, cover: Cover = {}, zoom = 1, compact = 0): Rect {
  const view = VIEWS[id];
  const eye = eyeOf(id);
  const { left = 0, right = 0, top = 0, bottom = 0 } = cover;
  const freeX = Math.max(0.3, 1 - left - right);
  const freeY = Math.max(0.3, 1 - top - bottom);
  const near = view.tight ? compact : 0;
  const size = (centre: Vec3, fit: [number, number]) => {
    const c = look(eye, centre);
    return { x: c.x, y: c.y, w: fit[0] / c.depth, h: fit[1] / c.depth };
  };
  const wide = size(view.target, view.fit);
  const tight = view.tight ? size(view.tight.centre, view.tight.fit) : wide;
  const mix = (a: number, b: number) => a + (b - a) * near;
  const x = mix(wide.x, tight.x), y = mix(wide.y, tight.y), w = mix(wide.w, tight.w), h = mix(wide.h, tight.h);
  let H = Math.max(h / freeY, w / (aspect * freeX)) * zoom;
  // Never ask for more than the photograph holds.
  H = Math.min(H, 2 * view.photo[1], (2 * view.photo[0]) / aspect);
  const W = H * aspect;
  const keep = (low: number, span: number, limit: number) => Math.min(Math.max(low, -limit), limit - span);
  const l = keep(x - W * (left + freeX / 2), W, view.photo[0]);
  const b = keep(y - H * (bottom + freeY / 2), H, view.photo[1]);
  return { l, r: l + W, b, t: b + H };
}

const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ───────────────────────────── Flat surfaces to draw on ─────────────────────────────

/** A flat piece of glass: its centre, and the two half-axes that carry (1,0) and (0,1) on it. */
export interface Surface { origin: Vec3; u: Vec3; v: Vec3 }

export type SurfaceId = "plate" | "near" | "far" | GlassId;

export const PLATE_RADIUS = 1.05;
/** How far each leaf slides forward of the plate when they are apart. */
export const LEAF_TRAVEL = { near: 0.46, far: 0.9 } as const;
export const LEAF_REST = { near: 0.03, far: 0.042 } as const;

/** The surfaces a page may draw on. `apart` (0..1) is how far the two leaves have been drawn out. */
export function surface(id: SurfaceId, apart = 0): Surface {
  if (id === "plate" || id === "near" || id === "far") {
    const out = id === "plate" ? 0 : LEAF_REST[id] + (LEAF_TRAVEL[id] - LEAF_REST[id]) * apart;
    // Seen from the source side, the bench's +z is to the right.
    return { origin: [SCREEN - out, AXIS, 0], u: [0, 0, PLATE_RADIUS], v: [0, PLATE_RADIUS, 0] };
  }
  const glass = GLASSES[id];
  const facing = eyeAt(eyePosition(VIEWS[glass.view]), glass.centre);
  const k = glass.radius;
  return { origin: [...glass.centre], u: [facing.right[0] * k, facing.right[1] * k, facing.right[2] * k], v: [facing.up[0] * k, facing.up[1] * k, facing.up[2] * k] };
}

/** Everything needed to place a drawing: the eye, the rectangle in view and the size of the window in CSS pixels. */
export interface Projection { eye: Eye; rect: Rect; width: number; height: number }

export function projectPoint({ eye, rect, width, height }: Projection, point: Vec3): { x: number; y: number; depth: number } {
  const p = look(eye, point);
  return { x: ((p.x - rect.l) / (rect.r - rect.l)) * width, y: ((rect.t - p.y) / (rect.t - rect.b)) * height, depth: p.depth };
}

export function surfacePoint(s: Surface, x: number, y: number): Vec3 {
  return add(add(s.origin, s.u, x), s.v, y);
}

/**
 * The CSS matrix3d that lays a square drawing of side `size` (its middle at the
 * centre of the surface, y downward, its half-side equal to `reach` radii) on a
 * surface, in exact perspective.
 */
export function surfaceMatrix(projection: Projection, s: Surface, size: number, reach = 1): string {
  const { eye, rect, width, height } = projection;
  const camera = (v: Vec3): Vec3 => [dot(v, eye.right), dot(v, eye.up), dot(v, eye.forward)];
  const o = camera(sub(s.origin, eye.position));
  const k = (2 * reach) / size;
  // Drawing coordinates (px, py) → surface (x, y) = (px·k − reach, reach − py·k).
  const du = camera(s.u).map((value) => value * k) as Vec3;
  const dv = camera(s.v).map((value) => -value * k) as Vec3;
  const at = [0, 1, 2].map((i) => o[i] + (camera(s.v)[i] - camera(s.u)[i]) * reach) as Vec3;
  const sx = width / (rect.r - rect.l), sy = height / (rect.t - rect.b);
  const row = (c: Vec3) => [(c[0] - rect.l * c[2]) * sx, (rect.t * c[2] - c[1]) * sy, c[2]];
  const a = row(du), b = row(dv), d = row(at);
  const n = d[2];
  const f = (value: number) => (Math.abs(value) < 1e-9 ? "0" : value.toFixed(8));
  return `matrix3d(${f(a[0] / n)},${f(a[1] / n)},0,${f(a[2] / n)},${f(b[0] / n)},${f(b[1] / n)},0,${f(b[2] / n)},0,0,1,0,${f(d[0] / n)},${f(d[1] / n)},0,1)`;
}

/** Position and scale of a photograph of the whole view inside a window, in CSS pixels. */
export function photoBox(id: ViewId, rect: Rect, width: number, height: number): { left: number; top: number; width: number; height: number } {
  const [px, py] = VIEWS[id].photo;
  const sx = width / (rect.r - rect.l), sy = height / (rect.t - rect.b);
  return { left: (-px - rect.l) * sx, top: (rect.t - py) * sy, width: 2 * px * sx, height: 2 * py * sy };
}
