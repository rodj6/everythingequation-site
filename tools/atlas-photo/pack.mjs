/** Developed photographs → web pictures. node pack.mjs <developed folder> <name...>   (iris states: name iris-<view>) */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { root } from "./bench.mjs";
const sharp = createRequire(import.meta.url)("sharp");
const [folder, ...names] = process.argv.slice(2);
const out = path.join(root, "public/atlas-photos/v1");
/**
 * Colour on the left, solidity on the right, in one opaque picture. (Browsers round the colour of a nearly clear
 * pixel badly when a picture has real transparency, which shows as a dotted edge.)
 */
async function join(name, small = 1) {
  const load = async (file) => {
    let picture = sharp(file).removeAlpha();
    if (small !== 1) { const { width, height } = await picture.metadata(); picture = picture.resize(Math.round(width * small), Math.round(height * small)); }
    return picture.raw().toBuffer({ resolveWithObject: true });
  };
  const [{ data, info }, { data: solid }] = await Promise.all([load(`${folder}/${name}.png`), load(`${folder}/${name}.a.png`)]);
  // The film curve leaves black a hair above zero; take that off so clear stays clear.
  let floor = 255; for (let i = 0; i < data.length; i += 997 * 3) floor = Math.min(floor, data[i], data[i + 1], data[i + 2]);
  const { width, height } = info, px = Buffer.alloc(width * 2 * height * 3), row = width * 3;
  for (let i = 0; i < data.length; i++) data[i] = Math.max(0, data[i] - floor);
  for (let y = 0; y < height; y++) { data.copy(px, y * row * 2, y * row, (y + 1) * row); solid.copy(px, y * row * 2 + row, y * row, (y + 1) * row); }
  return { px, width: width * 2, height };
}
const write = async (name, states, quality) => {
  const { width, height } = states[0];
  const { size } = await sharp(Buffer.concat(states.map((state) => state.px)), { raw: { width, height: height * states.length, channels: 3 } }).webp({ quality, effort: 5, smartSubsample: true }).toFile(`${out}/${name}.webp`);
  console.log(name, `${width}x${height * states.length}`, Math.round(size / 1024), "KB");
};
fs.mkdirSync(out, { recursive: true });
for (const name of names) {
  const parts = name.startsWith("iris-") ? Array.from({ length: 10 }, (_, i) => `${name.slice(5)}-iris${i}`) : [name];
  const file = name.startsWith("iris-") ? `${name.slice(5)}-iris` : name;
  await write(file, await Promise.all(parts.map((part) => join(part))), 84);
  await write(`${file}-s`, await Promise.all(parts.map((part) => join(part, 0.6))), 80);
}
