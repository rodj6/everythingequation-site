/**
 * THE THREAD: one object, many shadows.
 *
 * The object is a single unbroken thread of COUNT points in R^(3n): three
 * coordinates for each of its n drawings, the eighteen below for the sections
 * and those in drawings.ts for the works. The picture shown on a page is the
 * plain orthogonal projection of that thread onto that page's own three
 * coordinates (two across the plate, one toward the lamp).
 * Going from one section to the next is a rotation of the object through a
 * quarter turn in the three planes that join the old coordinates to the new:
 * at angle t the shadow is cos(t) * old + sin(t) * new. Nothing is morphed or
 * cross-faded; it is one rigid thing being turned.
 *
 * Every drawing is therefore a line drawn without lifting the pen. Drawings
 * that carry a number are computed, not sketched:
 *   chords    n -> 2n around a circle of 211 points (2 generates every residue)
 *   nephroid  n -> 3n around a circle of 223 points
 *   zeta      the Riemann zeta function on the critical line, 0 < t < 54
 *   tesseract an Euler circuit of the 32 edges of a four-dimensional cube
 * They are decoration all the same: no page refers to them.
 */
import { drawings, type DrawingId, type V } from "./drawings";
import type { SectionId, WorldId } from "./worlds";

export const COUNT = 6000;
type P = [number, number];
type P3 = [number, number, number];
const TAU = Math.PI * 2;
const { sin, cos, abs, sqrt, exp, PI, min, max } = Math;

/** Equal steps along a polyline, so the thread has even weight everywhere. */
function resample(points: number[][], count = COUNT): Float32Array {
  const dims = points[0].length;
  const at = new Float64Array(points.length);
  for (let i = 1; i < points.length; i++) at[i] = at[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  const total = at[points.length - 1];
  const out = new Float32Array(count * 3);
  let j = 1;
  for (let i = 0; i < count; i++) {
    const d = (i / (count - 1)) * total;
    while (j < points.length - 1 && at[j] < d) j++;
    const f = (d - at[j - 1]) / (at[j] - at[j - 1] || 1);
    for (let k = 0; k < 3; k++) out[i * 3 + k] = k < dims ? points[j - 1][k] + (points[j][k] - points[j - 1][k]) * f : NaN;
  }
  return out;
}
/** Lay a drawing along the thread. If it has fewer corners than the thread has points, every corner is kept and the spare points go to the longest stretches. */
function place(points: V[]): Float32Array {
  const line: V[] = [points[0]];
  for (const p of points) { const q = line[line.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-5) line.push(p); }
  const n = line.length - 1; if (n > COUNT - 1) return resample(line);
  const size = line.slice(1).map((p, i) => Math.hypot(p[0] - line[i][0], p[1] - line[i][1])), spare = COUNT - 1 - n;
  // The step that uses up the spare points: found by halving.
  let lo = 0, hi = 4; for (let i = 0; i < 40; i++) { const step = (lo + hi) / 2; if (size.reduce((s, l) => s + Math.ceil(l / step) - 1, 0) > spare) lo = step; else hi = step; }
  const out = new Float32Array(COUNT * 3); let k = 0;
  const put = (p: V) => { if (k < COUNT) { out.set(p, k * 3); k++; } };
  put(line[0]);
  size.forEach((l, i) => { const a = line[i], b = line[i + 1], cuts = Math.max(1, Math.ceil(l / hi)); for (let j = 1; j <= cuts; j++) put([a[0] + ((b[0] - a[0]) * j) / cuts, a[1] + ((b[1] - a[1]) * j) / cuts, a[2] + ((b[2] - a[2]) * j) / cuts]); });
  while (k < COUNT) put(line[n]);
  return out;
}
/** Give a flat drawing its depth: how far each part of the thread floats above the plate. */
function lift(flat: Float32Array, depth: (x: number, y: number, s: number) => number): Float32Array {
  for (let i = 0; i < COUNT; i++) {
    const x = flat[i * 3], y = flat[i * 3 + 1];
    if (Number.isNaN(flat[i * 3 + 2])) flat[i * 3 + 2] = depth(x, y, i / (COUNT - 1));
  }
  return flat;
}
const curve = (n: number, f: (t: number) => number[]) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
/** A smooth line through the given points. */
function spline(control: P[], per = 24, closed = false): P[] {
  const n = control.length, out: P[] = [];
  const get = (i: number) => (closed ? control[(i + n) % n] : control[max(0, min(n - 1, i))]);
  for (let i = 0; i < (closed ? n : n - 1); i++) for (let j = 0; j < per; j++) {
    const t = j / per, a = get(i - 1), b = get(i), c = get(i + 1), d = get(i + 2);
    out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t)) as P);
  }
  out.push(closed ? out[0] : control[n - 1]);
  return out;
}

const chordPath = (p: number, g: number) => {
  const pts: number[][] = [];
  let n = 1;
  for (let i = 0; i < p; i++) { const a = (n / p) * TAU - PI / 2; pts.push([cos(a) * 0.86, -sin(a) * 0.86]); n = (n * g) % p; }
  return pts;
};

function tesseract(): number[][] {
  // Euler circuit (Hierholzer) of the 4-cube: every vertex has four edges, so one line covers them all.
  const left = Array.from({ length: 16 }, () => new Set([1, 2, 4, 8]));
  const stack = [0], path: number[] = [];
  while (stack.length) {
    const v = stack[stack.length - 1], e = left[v].values().next().value;
    if (e === undefined) path.push(stack.pop()!);
    else { left[v].delete(e); left[v ^ e].delete(e); stack.push(v ^ e); }
  }
  const place = (v: number) => {
    let [x, y, z, w]: number[] = [1, 2, 4, 8].map((b) => (v & b ? 1 : -1));
    const turn = (a: number, b: number, t: number) => [a * cos(t) - b * sin(t), a * sin(t) + b * cos(t)];
    [x, w] = turn(x, w, 0.22); [y, w] = turn(y, w, 0.12); [x, z] = turn(x, z, 0.52); [y, z] = turn(y, z, 0.36);
    const q = 1.72 / (3.1 - w * 1.05); const u = 3.9 / (4.6 - z * q);
    return [x * q * u * 0.66, y * q * u * 0.66 + 0.03, 0.17 + z * q * 0.13];
  };
  return path.map(place);
}

/** Zeta on the critical line by Borwein's alternating sum. */
function zetaPath(): number[][] {
  const n = 60, d: number[] = []; let term = 1 / n, sum = 0;
  for (let i = 0; i <= n; i++) { sum += term; d.push(n * sum); term *= (4 * (n + i) * (n - i)) / ((2 * i + 1) * (2 * i + 2)); }
  return curve(5200, (u) => {
    const t = 0.2 + u * 53.8; let re = 0, im = 0;
    for (let k = 0; k < n; k++) { const c = ((k % 2 ? -1 : 1) * (d[k] - d[n])) / sqrt(k + 1), a = -t * Math.log(k + 1); re += c * cos(a); im += c * sin(a); }
    re /= -d[n]; im /= -d[n];
    // divide by 1 - 2^(1-s)
    const m = sqrt(2), b = -t * Math.log(2), qr = 1 - m * cos(b), qi = -m * sin(b), q = qr * qr + qi * qi;
    const x = (re * qr + im * qi) / q, y = (im * qr - re * qi) / q;
    return [(x - 1.05) * 0.262, y * 0.262, 0.05 + 0.24 * u];
  });
}

const HEAD: P[] = [
  [0.10, 0.80], [0.30, 0.78], [0.45, 0.68], [0.525, 0.52], [0.53, 0.38], [0.505, 0.27], [0.545, 0.17], [0.625, 0.045], [0.655, -0.035], [0.61, -0.075],
  [0.545, -0.09], [0.565, -0.145], [0.585, -0.19], [0.545, -0.225], [0.572, -0.27], [0.555, -0.325], [0.505, -0.35], [0.52, -0.42], [0.495, -0.505], [0.40, -0.55],
  [0.27, -0.535], [0.17, -0.56], [0.12, -0.67], [0.06, -0.80], [-0.12, -0.86], [-0.33, -0.83], [-0.42, -0.72], [-0.41, -0.52], [-0.46, -0.32], [-0.565, -0.10], [-0.615, 0.14], [-0.58, 0.38], [-0.45, 0.60], [-0.22, 0.755],
];

const generators: Record<Exclude<SectionId, "tangle">, () => Float32Array> = {
  whole: () => lift(resample(curve(9000, (u) => {
    const t = u * TAU;
    const x = 0.50 * cos(t) + 0.245 * cos(-11 * t) + 0.10 * cos(25 * t), y = 0.50 * sin(t) + 0.245 * sin(-11 * t) + 0.10 * sin(25 * t);
    return [x * 1.03, y * 1.03];
  })), (x, y) => 0.06 + 0.2 * (1 - Math.hypot(x, y))),
  tesseract: () => resample(tesseract()),
  slits: () => {
    const turns = 15, spiral = (cx: number, out: boolean) => curve(4200, (u) => { const s = out ? u : 1 - u, a = s * turns * TAU * (out ? 1 : -1) + (out ? 0 : PI); return [cx + cos(a) * s * 0.66, sin(a) * s * 0.66]; });
    return lift(resample([...spiral(-0.2, true), ...spiral(0.2, false)]), (x, _y, s) => 0.05 + (s < 0.5 ? 0.02 : 0.10) + 0.03 * x);
  },
  mind: () => {
    const outline = spline(HEAD, 20, true), n = outline.length - 1, turns = 15, eye: P = [0.02, 0.16], pts: P[] = [];
    for (let i = 0; i <= n * turns; i++) {
      const s = i / (n * turns), k = 1 - 0.985 * s, p = outline[i % n];
      const a = 0.9 * s * s, dx = (p[0] - eye[0]) * k, dy = (p[1] - eye[1]) * k; // the rings turn as they close
      pts.push([eye[0] + dx * cos(a) - dy * sin(a), eye[1] + dx * sin(a) + dy * cos(a)]);
    }
    return lift(resample(pts), (_x, _y, s) => 0.05 + 0.30 * s * s);
  },
  chords: () => lift(resample(chordPath(211, 2)), (x, y) => 0.05 + 0.17 * (1 - x * x - y * y)),
  nephroid: () => lift(resample(chordPath(223, 3)), (x, y) => 0.05 + 0.17 * (1 - x * x - y * y)),
  mirror: () => lift(resample(curve(14000, (u) => {
    const t = u * 12 * PI, r = exp(cos(t)) - 2 * cos(4 * t) + Math.pow(sin(t / 12), 5);
    return [sin(t) * r * 0.196, cos(t) * r * 0.196 - 0.10];
  })), (x) => 0.05 + 0.26 * abs(x)),
  metrics: () => lift(resample(curve(9000, (u) => {
    const a = u * 19 * TAU, r = 0.06 + 0.80 * u, p = 2 + 7 * max(0, sin(u * PI * 3)) ** 2;
    const c = cos(a), s = sin(a), q = Math.pow(Math.pow(abs(c), p) + Math.pow(abs(s), p), -1 / p) * (1 - 0.2 * ((p - 2) / 7));
    return [c * q * r, s * q * r];
  })), (x, y) => 0.05 + 0.2 * (x * x + y * y)),
  zeta: () => resample(zetaPath()),
  book: () => {
    const pts: P3[] = [], leaves = 15;
    for (const side of [-1, 1]) for (let l = 0; l < leaves; l++) {
      const f = l / (leaves - 1), rise = 0.05 + 0.62 * f, reach = 0.80 - 0.42 * f;
      const top: P3[] = curve(40, (t) => [side * t * reach, 0.46 + rise * 0.42 * sin(min(1, t * 1.25) * PI * 0.62) * (1 - 0.35 * t) - 0.06 * t, 0.05 + 0.2 * f * t] as P3) as P3[];
      const low = top.map(([x, y, z]) => [x * 1.04, y - 0.98 + 0.03 * abs(x), z] as P3).reverse();
      pts.push(...(l % 2 ? [...low].reverse().concat([...top].reverse()) : [...top, ...low]));
    }
    return resample(pts.map(([x, y, z]) => [x * 0.94, y * 0.94 - 0.03, z]));
  },
  sheaf: () => {
    const pts: P3[] = [], n = 17;
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1), a = -0.55 + 0.62 * f * f + 0.05 * sin(i * 2.3), y = -0.50 + 0.98 * f;
      for (const [cx, cy] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [-1, -1]]) {
        const x0 = cx * 0.52, y0 = cy * 0.70, x = x0 * cos(a) - y0 * sin(a), d = x0 * sin(a) + y0 * cos(a);
        pts.push([x * 0.84, y + d * 0.40, 0.04 + 0.26 * f]);
      }
    }
    return resample(pts);
  },
  quill: () => {
    const spine = (t: number): P => [-0.46 + 0.88 * t + 0.10 * sin(t * PI), -0.72 + 1.36 * t - 0.12 * sin(t * PI)];
    const pts: P[] = curve(30, (u) => spine(u * 0.2)) as P[], n = 74;
    for (let i = 0; i < n; i++) {
      const t = 0.2 + 0.8 * (i / (n - 1)), b = spine(t), w = 0.30 * Math.pow(sin(PI * min(1, (t - 0.16) / 0.86)), 0.75) * (1 + 0.10 * sin(i * 1.9));
      for (const side of [1, -1]) {
        const gap = side > 0 && i % 19 > 16 ? 0.45 : 1, tip = (u: number): P => { const l = w * gap * u * (side > 0 ? 1.12 : 0.86); return [b[0] + side * -0.80 * l + 0.36 * l * u, b[1] + side * 0.50 * l + 0.62 * l * u + 0.05 * u]; };
        for (let j = 0; j <= 10; j++) pts.push(tip(j / 10)); for (let j = 10; j >= 0; j--) pts.push(tip(j / 10));
      }
    }
    return lift(resample(pts), (_x, y, s) => 0.05 + 0.15 * s + 0.05 * y);
  },
  labyrinth: () => {
    // The route through a classical labyrinth of fifteen circuits: one way in, no choices, one end.
    const order = [7, 6, 5, 4, 3, 2, 1, 8, 15, 14, 13, 12, 11, 10, 9, 16], pts: P[] = [], R = (c: number) => 0.88 - (c - 1) * 0.0505, gap = 0.13;
    const at = (r: number, a: number): P => [r * sin(a), r * cos(a) - 0];
    let side = 1; pts.push([0.10, -0.90]);
    const A = (s: number, r: number) => PI + s * -min(1.1, gap * (0.42 / r) + 0.05);
    for (const c of order) {
      const r = R(c); if (c === 16) { for (let i = 0; i <= 40; i++) pts.push(at(r * (1 - i / 40), A(side, r) + (i / 40) * side * 2)); break; }
      const from = A(side, r), sweep = side * -1 * (TAU - 2 * abs(PI - from));
      for (let i = 0; i <= 160; i++) pts.push(at(r, from + -sweep * -1 * (i / 160)));
      side = -side;
    }
    return lift(resample(pts), (x, y) => 0.04 + 0.16 * (1 - Math.hypot(x, y)));
  },
  tree: () => {
    const pts: P3[] = []; let seed = 46; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const grow = (x: number, y: number, a: number, len: number, depth: number, z: number) => {
      const bend = (rnd() - 0.5) * 0.55, steps = 10, line: P3[] = []; let cx = x, cy = y, ca = a;
      for (let i = 0; i <= steps; i++) { line.push([cx, cy, z]); cx += (sin(ca) * len) / steps; cy += (cos(ca) * len) / steps; ca += bend / steps; }
      pts.push(...line);
      if (depth > 0) { const kids = depth > 5 ? 2 : 2 + (rnd() < 0.28 ? 1 : 0); for (let k = 0; k < kids; k++) grow(cx, cy, ca + ((k - (kids - 1) / 2) * (0.86 + rnd() * 0.22)), len * (0.72 + rnd() * 0.13), depth - 1, z + 0.03 * (rnd() - 0.2)); }
      pts.push(...line.reverse());
    };
    grow(0, -0.86, 0.02, 0.44, 7, 0.07);
    let r = 0; for (const p of pts) r = max(r, Math.hypot(p[0], p[1])); return resample(pts.map(([x, y, z]) => [(x * 0.88) / max(r, 0.88), (y * 0.88) / max(r, 0.88), max(0.03, z)]));
  },
  print: () => lift(resample(curve(14000, (u) => {
    const a = u * 19 * TAU, r = 0.012 + 0.86 * Math.pow(u, 0.94);
    const x = r * cos(a) * (0.70 + 0.10 * r), y = r * sin(a) * 0.98 + 0.09 * r * (1 - r) * sin(2 * a + 0.7);
    const flow = 0.055 * sin(5.2 * y + 0.6) * (0.4 + r), sag = 0.17 * exp(-((x * 2.6) ** 2)) * max(0, r - 0.2) * (y < 0 ? 1 : 0.35);
    return [x + flow, y + sag - 0.02];
  })), (x, y) => 0.04 + 0.22 * (1 - Math.hypot(x, y))),
  iris: () => {
    const pts: P[] = [], n = 11, R = 0.84, r = 0.30;
    for (let lap = 0; lap < 9; lap++) for (let i = 0; i < n; i++) {
      const a = (i * 4 / n) * TAU, open = r + lap * 0.05;
      const p0 = a, p1 = a + 1.25; for (let j = 0; j <= 30; j++) { const t = j / 30, rr = R + (open - R) * sin((t * PI) / 2), b = p0 + (p1 - p0) * t; pts.push([rr * cos(b), rr * sin(b)]); }
      for (let j = 1; j <= 30; j++) { const t = j / 30, rr = open + (R - open) * (1 - cos((t * PI) / 2)), b = p1 + ((4 / n) * TAU - 1.25) * t; pts.push([rr * cos(b), rr * sin(b)]); }
    }
    return lift(resample(pts), (x, y) => 0.05 + 0.2 * (1 - Math.hypot(x, y)));
  },
  rose: () => lift(resample(curve(9000, (u) => { const t = u * 14 * PI, r = 0.86 * cos((12 / 7) * t); return [r * cos(t), r * sin(t)]; })), (x, y) => 0.05 + 0.2 * (1 - Math.hypot(x, y))),
};

const cache = new Map<WorldId, Float32Array>();
/** The thread seen from one direction: x, y across the plate and height above it, for every point. */
export function thread(id: WorldId): Float32Array {
  const kept = cache.get(id);
  if (kept) return kept;
  let made: Float32Array;
  if (id === "tangle") {
    // The thread from no section's direction in particular.
    made = resample(curve(14000, (u) => {
      const t = u * TAU, k = 0.86;
      return [k * (0.52 * sin(7 * t) + 0.34 * sin(19 * t + 1.1) + 0.14 * cos(31 * t)), k * (0.52 * cos(7 * t) + 0.34 * sin(12 * t) + 0.14 * sin(26 * t + 0.4)), 0.16 + 0.10 * sin(9 * t) + 0.04 * cos(23 * t)];
    }));
  } else made = id in drawings ? place(drawings[id as DrawingId]()) : generators[id as Exclude<SectionId, "tangle">]();
  cache.set(id, made);
  return made;
}
