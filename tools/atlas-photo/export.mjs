/** Hand the model to Blender: one file per pose, and the numbers it needs. node export.mjs <folder> */
import fs from "node:fs";
import { bench } from "./bench.mjs";

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
/** Every pose that differs from the instrument as it usually stands. */
export const POSES = {
  usual: {}, probe: { probe: true }, leaves: { blank: true, leaves: true },
  source: { open: "source" }, plates: { open: "source", cartridge: true }, law: { open: "law" }, cell: { open: "cell" },
  full: { open: "routes", route: "full" }, effective: { open: "routes", route: "effective" }, residue: { open: "routes", route: "residue" }, null: { open: "routes", route: "null" },
};
const OPENINGS = [0, 0.08, 0.16, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88, 1];
OPENINGS.forEach((aperture, i) => { if (aperture !== 0.38) POSES[`iris${i}`] = { aperture }; });
const { page, close } = await bench({ sharp: 4 });
await page.evaluate(() => atlas.open({ quality: "high", width: 640, height: 480 }));
for (const [name, scene] of Object.entries(POSES)) {
  const data = Buffer.from(await page.evaluate((s) => atlas.model(s), scene), "base64");
  fs.writeFileSync(`${out}/${name}.glb`, data);
  console.log(name, Math.round(data.length / 1024), "KB");
}
fs.writeFileSync(`${out}/meta.json`, JSON.stringify(await page.evaluate((o) => atlas.meta(o), OPENINGS)));
await close();
