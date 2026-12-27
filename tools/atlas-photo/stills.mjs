/**
 * Finished still pictures: the whole of each view with its sky, light and marks, as drawn by the live engine at rest.
 * node tools/atlas-photo/stills.mjs [name part …]   (only names containing one of the parts; default all)
 */
import { createRequire } from "node:module";
import path from "node:path";
import { bench, root } from "./bench.mjs";
import { stillFor } from "../../src/atlas/optics/photos.ts";
import { VIEWS } from "../../src/atlas/optics/views.ts";
const sharp = createRequire(import.meta.url)("sharp");
const only = process.argv.slice(2);
const rest = { view: "overview", aperture: 0.38, probe: false, blank: false, leaves: false, open: null, cartridge: false, route: "full", cell: null, light: 1 };
const scenes = [];
for (const aperture of [0.08, 0.38, 0.9]) for (const view of ["overview", "aperture", "readout"]) for (const probe of view === "aperture" ? [false] : [false, true]) scenes.push({ ...rest, view, aperture, probe });
for (const view of ["source", "law", "field"]) scenes.push({ ...rest, view });
scenes.push({ ...rest, view: "plate", blank: true }, { ...rest, view: "plate-side", blank: true, leaves: true });
scenes.push({ ...rest, view: "lab-source", open: "source" }, { ...rest, view: "lab-source", open: "source", cartridge: true }, { ...rest, view: "lab-law", open: "law" }, { ...rest, view: "lab-cell", open: "cell", cell: { mode: -1, length: 0, lengths: [0, 0, 0], phases: null } });
for (const route of ["full", "effective", "residue", "null"]) scenes.push({ ...rest, view: "lab-routes", open: "routes", route });
const wanted = scenes.filter((scene) => !only.length || only.some((part) => stillFor(scene).includes(part)));
const W = 1920, { page, close } = await bench();
for (const scene of wanted) {
  const name = stillFor(scene), [px, py] = VIEWS[scene.view].photo, H = Math.round((W * py) / px);
  await page.setViewportSize({ width: W, height: H });
  const state = await page.evaluate(async ({ scene, W, H }) => {
    const { atlas } = window;
    if (!atlas.engine()) await atlas.open({ quality: "high", photographs: true, width: W, height: H });
    const engine = atlas.engine();
    engine.setSize(W, H, 1);
    // The whole field of the photograph, not the part a window would show.
    engine.rig.setZoom(9);
    // In a still exhibit the readings are drawn by the page, so the films inside the glass are left dark.
    if (scene.view === "lab-cell") engine.cell.films.length = 0;
    const result = await atlas.show(scene, 24);
    engine.rig.setZoom(9); engine.rig.finish();
    engine.renderFrame(engine.lastTime + 0.02);
    return result;
  }, { scene, W, H });
  const picture = await page.screenshot({ type: "png" });
  const out = path.join(root, "public/atlas-photos/v1", name);
  const big = await sharp(picture).webp({ quality: 80, effort: 5 }).toFile(`${out}.webp`);
  const small = await sharp(picture).resize(1080).webp({ quality: 76, effort: 5 }).toFile(`${out}-s.webp`);
  console.log(name, state.resting ? "photograph" : "LIVE DRAWING", Math.round(big.size / 1024), Math.round(small.size / 1024), "KB");
}
await close();
