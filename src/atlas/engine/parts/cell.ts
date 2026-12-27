/**
 * Stage F — the field cell. One block of glass on a small stage. In the Atlas
 * this stands for the canonical spectral-curvature field: one carrier with two
 * linked responses. Inside the block the beam shows both at once, a phase
 * pattern that keeps its form (coherent) under an envelope that decays
 * (dissipative). The drawing of that pattern lives in beam.ts.
 *
 * Up close three modes stand side by side, each on its own film of light. The
 * pointer on a film turns by the mode's phase and never shortens; the disc of
 * light behind it is as wide as what is left. Both are the values worked in
 * exhibits/cell.ts.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { LEVEL, LIGHT, OPTICS, STATION_X } from "../config";
import type { MaterialKit } from "../materials";
import { enableShadows, engravedPlane, type EngravingFonts } from "./bench";

export interface CellPart {
  group: THREE.Group;
  block: THREE.Mesh;
  /** The three etched mode rings. They light when the cell is being read. */
  rings: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[];
  films: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>[];
  /** Swing the rings and films from lying across the beam (0) to facing whoever looks in (1). */
  setFacing: (amount: number) => void;
  /** Turn the block a little in its cradle (1) or square it to the light (0). */
  setApart: (amount: number) => void;
}

/** Where the three mode rings stand inside the block, and how wide they are. */
export const MODE_RINGS = [{ x: -0.34, r: 0.27 }, { x: 0, r: 0.27 }, { x: 0.34, r: 0.27 }] as const;

const FILM_VERTEX = /* glsl */ `
  varying vec2 vAt;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    // Whichever side it is seen from, angle zero points right and angles open anticlockwise.
    float side = (viewMatrix * modelMatrix * vec4(1.0, 0.0, 0.0, 0.0)).x < 0.0 ? -1.0 : 1.0;
    vAt = vec2(position.x * side, position.y);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;
const FILM_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform float uPhase;
  uniform float uLength;
  uniform float uDirected;      // 0 = the direction was not kept
  uniform float uLight;
  uniform vec3 uCool;
  uniform vec3 uWarm;
  varying vec2 vAt;
  void main() {
    float d = length(vAt);
    if (d > 1.0) discard;
    float px = fwidth(d) + 0.002;
    vec2 aim = vec2(cos(uPhase), sin(uPhase));
    // How far behind the pointer this place is: the pointer turns clockwise and leaves light where it has been.
    float behind = mod(atan(vAt.y, vAt.x) - uPhase, 6.2831853);
    float swept = min(-uPhase, 2.6);
    float trail = swept > 0.001 ? pow(max(0.0, 1.0 - behind / swept), 1.6) : 0.0;
    float inside = 1.0 - smoothstep(uLength - px, uLength + px, d);
    // Thin glass splits the light a little: bands of colour that run with the radius and the angle.
    vec3 split = 0.5 + 0.5 * cos(6.2831853 * (vec3(0.0, 0.33, 0.67) + d * 1.7 + behind * 0.16));
    vec3 sheet = mix(uCool, split * vec3(0.9, 1.0, 1.1), 0.42);
    // What fades: a disc of light whose radius is the length that is left.
    vec3 light = sheet * inside * (0.17 + uDirected * trail * 0.5);
    light += uCool * (1.0 - smoothstep(0.0, 1.6 * px + 0.008, abs(d - uLength))) * 0.8;
    // What turns: a pointer that keeps its full length, and the arc it has swept along the rim.
    float rim = smoothstep(0.86, 0.9, d) * (1.0 - smoothstep(0.96, 1.0, d));
    light += uDirected * mix(uWarm, uCool, 0.25) * rim * trail * 0.9;
    float along = dot(vAt, aim), across = abs(dot(vAt, vec2(-aim.y, aim.x)));
    float shaft = (1.0 - smoothstep(0.0, px + 0.014, across)) * step(0.0, along) * (1.0 - smoothstep(0.92, 0.94, along));
    float tip = length(vAt - aim * 0.93);
    light += uDirected * uWarm * (shaft * 1.5 + exp(-tip * tip * 420.0) * 4.0 + exp(-tip * tip * 46.0) * 0.5);
    gl_FragColor = vec4(light * uLight, 1.0);
  }
`;

export function createCell(kit: MaterialKit, fonts: EngravingFonts, postTop: number): CellPart {
  const group = new THREE.Group();
  group.name = "field-cell";
  const half = OPTICS.cellHalf;

  const block = new THREE.Mesh(new RoundedBoxGeometry(half.x * 2, half.y * 2, half.z * 2, 6, 0.028), kit.glassBlock);
  block.userData.noShadow = true;
  group.add(block);

  const rings = MODE_RINGS.map(({ x, r }) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.0048, 10, 128),
      new THREE.MeshBasicMaterial({ color: 0x000000, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false }),
    );
    ring.rotation.y = Math.PI / 2;
    ring.position.x = x;
    ring.userData.noShadow = true;
    ring.userData.light = true;
    ring.renderOrder = 4;
    block.add(ring);
    return ring;
  });

  const films = MODE_RINGS.map(({ x, r }) => {
    const film = new THREE.Mesh(
      new THREE.CircleGeometry(r, 96),
      new THREE.ShaderMaterial({
        uniforms: { uPhase: { value: 0 }, uLength: { value: 1 }, uDirected: { value: 1 }, uLight: { value: 0 }, uCool: { value: new THREE.Vector3(...LIGHT.coherent) }, uWarm: { value: new THREE.Vector3(...LIGHT.source) } },
        vertexShader: FILM_VERTEX.replace("position.x * side, position.y", `position.x / ${r} * side, position.y / ${r}`),
        fragmentShader: FILM_FRAGMENT,
        blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      }),
    );
    film.rotation.y = Math.PI / 2;
    film.position.x = x;
    film.userData.noShadow = true;
    film.userData.light = true;
    film.renderOrder = 4;
    film.visible = false;
    block.add(film);
    return film;
  });

  // The number of each mode, in light on the glass beneath its ring.
  const numbers = MODE_RINGS.map(({ x, r }, i) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    ctx.font = `600 50px ${fonts.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff";
    ctx.fillText(String(i), 32, 35);
    const texture = new THREE.CanvasTexture(canvas);
    const number = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.075), new THREE.MeshBasicMaterial({ map: texture, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
    number.position.set(x, -r - 0.055, 0);
    number.userData.noShadow = true;
    number.userData.light = true;
    number.renderOrder = 4;
    number.visible = false;
    block.add(number);
    return number;
  });

  // Stage plate under the block, with a recess lip front and back.
  const plateY = -half.y - 0.035;
  const plate = new THREE.Mesh(new RoundedBoxGeometry(half.x * 2 + 0.26, 0.07, half.z * 2 + 0.2, 3, 0.016), kit.anodised);
  plate.position.set(0, plateY, 0);
  group.add(plate);
  for (const side of [-1, 1]) {
    const lip = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.1, half.z * 2 + 0.2, 2, 0.012), kit.anodised);
    lip.position.set(side * (half.x + 0.105), plateY + 0.05, 0);
    group.add(lip);
  }

  // Low brass stops locate the block on the stage, front and back.
  for (const side of [-1, 1]) {
    const stop = new THREE.Mesh(new RoundedBoxGeometry(half.x * 1.1, 0.05, 0.035, 2, 0.008), kit.brass);
    stop.position.set(0, plateY + 0.058, side * (half.z + 0.02));
    group.add(stop);
  }

  const legend = engravedPlane(0.62, 0.05, [744, 60], (ctx, w, h) => {
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.font = `600 40px ${fonts.sans}`;
    ctx.fillText("F", 6, h / 2 + 2);
    ctx.fillRect(44, h / 2 - 16, 2, 32);
    ctx.font = `500 25px ${fonts.sans}`;
    ctx.fillText("C A N O N I C A L   F I E L D   ·   C S C F", 62, h / 2 + 2);
  });
  legend.position.set(0, plateY, half.z + 0.1005);
  group.add(legend);

  // Pillar down to the post.
  const drop = LEVEL.axis - postTop;
  const pillarLength = Math.max(drop + plateY - 0.035, 0.04);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, pillarLength, 32), kit.anodised);
  pillar.position.set(0, plateY - 0.035 - pillarLength / 2, 0);
  group.add(pillar);

  group.position.set(STATION_X.cell, LEVEL.axis, 0);
  enableShadows(group);
  const setApart = (amount: number) => {
    block.rotation.y = 0.3 * amount;
  };
  const setFacing = (amount: number) => {
    for (const part of [...rings, ...films, ...numbers]) part.rotation.y = Math.PI / 2 - 1.02 * amount;
    for (const number of numbers) {
      number.visible = amount > 0.02;
      number.material.color.setScalar(0.95 * amount);
    }
  };
  return { group, block, rings, films, setApart, setFacing };
}
