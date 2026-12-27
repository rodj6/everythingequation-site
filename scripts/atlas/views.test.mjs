/** The shared camera arithmetic: drawings, photographs and the live camera must agree. */
import test from "node:test";
import assert from "node:assert/strict";
import { VIEWS, GLASSES, eyeOf, look, photoBox, projectPoint, surface, surfaceMatrix, surfacePoint, windowRect } from "../../src/atlas/optics/views.ts";

const near = (a, b, tolerance = 1e-6) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not ${b}`);
const shapes = [[994, 835], [1500, 1015], [1024, 560], [800, 483], [390, 330], [320, 280], [1920, 980]];

test("a window never asks for more than the photograph holds", () => {
  for (const id of Object.keys(VIEWS)) for (const [w, h] of shapes) for (const cover of [{}, { bottom: 0.2, top: 0.08 }, { bottom: 0.34 }]) for (const zoom of [0.55, 1, 1.35]) for (const compact of [0, 0.4, 1]) {
    const r = windowRect(id, w / h, cover, zoom, compact); const [px, py] = VIEWS[id].photo;
    assert.ok(r.l >= -px - 1e-9 && r.r <= px + 1e-9 && r.b >= -py - 1e-9 && r.t <= py + 1e-9, `${id} ${w}x${h}`);
    near((r.r - r.l) / (r.t - r.b), w / h, 1e-9);
  }
});

test("the drawing matrix puts every point where the camera sees it", () => {
  for (const id of ["plate", "plate-side", "lab-cell", "lab-source"]) for (const [w, h] of shapes) {
    const projection = { eye: eyeOf(id), rect: windowRect(id, w / h), width: w, height: h };
    const names = id.startsWith("plate") ? ["plate", "near", "far"] : Object.keys(GLASSES).filter((key) => GLASSES[key].view === id);
    for (const name of names) {
      const s = surface(name, 0.7); const size = 1000, reach = 1.2;
      const m = surfaceMatrix(projection, s, size, reach).slice(9, -1).split(",").map(Number);
      for (const [x, y] of [[0, 0], [1, 0], [0, 1], [-0.6, 0.7]]) {
        const px = ((x + reach) / (2 * reach)) * size, py = ((reach - y) / (2 * reach)) * size;
        const q = m[3] * px + m[7] * py + m[15];
        const p = projectPoint(projection, surfacePoint(s, x, y));
        near((m[0] * px + m[4] * py + m[12]) / q, p.x, 0.02); near((m[1] * px + m[5] * py + m[13]) / q, p.y, 0.02);
      }
    }
  }
});

test("the photograph sits exactly behind the live picture", () => {
  for (const id of Object.keys(VIEWS)) {
    const [w, h] = [994, 835]; const rect = windowRect(id, w / h, { bottom: 0.15 }); const box = photoBox(id, rect, w, h);
    const eye = eyeOf(id); const point = [0.4, 1.9, 0.2]; const seen = look(eye, point); const [px, py] = VIEWS[id].photo;
    const p = projectPoint({ eye, rect, width: w, height: h }, point);
    near(box.left + ((seen.x + px) / (2 * px)) * box.width, p.x, 1e-6); near(box.top + ((py - seen.y) / (2 * py)) * box.height, p.y, 1e-6);
  }
});

test("reading glasses face the eye squarely", () => {
  for (const [name, glass] of Object.entries(GLASSES)) {
    const s = surface(name); const eye = eyeOf(glass.view); const d = s.origin.map((value, i) => value - eye.position[i]);
    near(d[0] * s.u[0] + d[1] * s.u[1] + d[2] * s.u[2], 0, 1e-9); near(d[0] * s.v[0] + d[1] * s.v[1] + d[2] * s.v[2], 0, 1e-9);
    near(Math.hypot(...s.u), glass.radius, 1e-9);
  }
});
