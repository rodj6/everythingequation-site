/** The instrument on its own, for pictures and for handing the model to Blender. Not part of the site. */
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { AtlasEngine } from "@/atlas/engine/engine";
import { readoutGroups } from "@/atlas/model";
import { REST_SCENE, type SceneState } from "@/atlas/optics/photos";
import { eyeOf, VIEWS } from "@/atlas/optics/views";

const fonts = { sans: '"IBM Plex Sans", sans-serif', serif: '"Source Serif 4", serif', mono: '"IBM Plex Mono", monospace' };
let engine: any = null;

async function open(options: { quality?: "high" | "medium" | "low"; photographs?: boolean; width: number; height: number; ratio?: number }) {
  await Promise.all([document.fonts.load('600 32px "IBM Plex Sans"', "ΩT0.5F1"), document.fonts.load('500 12px "IBM Plex Mono"', "T0"), document.fonts.load('400 32px "Source Serif 4"', "Ω")]);
  engine?.dispose();
  const canvas = document.createElement("canvas");
  document.body.replaceChildren(canvas);
  canvas.style.cssText = `display:block;width:${options.width}px;height:${options.height}px`;
  engine = new AtlasEngine({ canvas, quality: options.quality ?? "medium", fonts, reducedMotion: true, photographs: options.photographs ?? false });
  await engine.init();
  engine.setSize(options.width, options.height, options.ratio ?? 1);
  engine.setReadoutGroups(readoutGroups);
}

/** Draw a scene as it looks once everything has come to rest. `time` turns the sky. */
async function show(scene: Partial<SceneState>, time = 0, cover = {}) {
  engine.setCover(cover);
  engine.setScene({ ...REST_SCENE, ...scene }, true);
  engine.reducedMotion = true;
  const deadline = performance.now() + 9000;
  let f = 0;
  do {
    engine.renderFrame(f * 0.05);
    await new Promise((done) => setTimeout(done, f < 6 ? 30 : 120));
    f++;
  } while (f < 6 || (performance.now() < deadline && !(engine.cosmos.group.children[0].material.uniforms.uShown.value && (engine.options.photographs === false || engine.resting))));
  engine.cosmos.setTime(time);
  engine.renderFrame(f * 0.05);
  return { resting: engine.resting, f };
}

/** The solid model in one pose, with a material name on every mesh. */
async function model(scene: Partial<SceneState>) {
  engine.setScene({ ...REST_SCENE, ...scene }, true);
  engine.renderFrame(0);
  engine.scene.updateMatrixWorld(true);
  const names = new Map<any, string>();
  for (const [key, value] of Object.entries(engine.kit)) if ((value as any)?.isMaterial) names.set(value, key);
  names.set(engine.readout.plateMaterial, "plate");
  const out = new THREE.Scene();
  const materials = new Map<any, any>();
  let n = 0, e = 0;
  const seen = (o: any) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  engine.scene.traverse((o: any) => {
    if (!o.isMesh || o.isInstancedMesh || !seen(o) || !o.material.isMeshStandardMaterial) return;
    const m = o.material;
    let r = materials.get(m);
    if (!r) {
      r = new THREE.MeshStandardMaterial({ color: m.color });
      if (m.alphaMap) { r.name = `engrave_${e++}_${m.color.getHexString() === "1a1509" ? "dark" : "light"}`; r.map = m.alphaMap; r.map.colorSpace = THREE.NoColorSpace; }
      else r.name = names.get(m) ?? "other";
      materials.set(m, r);
    }
    const g = o.geometry.clone();
    g.deleteAttribute("tangent"); g.clearGroups?.();
    const c = new THREE.Mesh(g, r);
    const path = [];
    for (let p = o; p; p = p.parent) if (p.name) path.push(p.name);
    c.name = `m${n++}|${path.join("<")}|${r.name}`;
    c.applyMatrix4(o.matrixWorld);
    out.add(c);
  });
  const glb = (await new GLTFExporter().parseAsync(out, { binary: true, maxTextureSize: 8192 })) as ArrayBuffer;
  let s = ""; const u = new Uint8Array(glb);
  for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768));
  return btoa(s);
}

/** Numbers the renderer needs: where each eye stands, and how the light runs at each iris opening. */
function meta(openings: number[]) {
  const cosmos = engine.cosmos.group.children[0].material.uniforms;
  return {
    views: Object.fromEntries(Object.entries(VIEWS).map(([id, view]) => [id, { ...eyeOf(id as any), photo: view.photo, target: view.target }])),
    iris: openings.map((open) => ({ open, radius: engine.iris.openRadius(open) })),
    galaxy: { c: cosmos.uCentre.value.toArray(), u: cosmos.uAxisU.value.toArray(), v: cosmos.uAxisV.value.toArray(), n: cosmos.uNormal.value.toArray(), r: cosmos.uRadius.value },
  };
}

Object.assign(window, { atlas: { open, show, model, meta, engine: () => engine } });
