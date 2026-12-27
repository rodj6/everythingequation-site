/**
 * Behind the iris: the structural part of Tier 0.5. Three collars carry the
 * work done on a prepared case (set aside, compare, complete) and a turret
 * carries the four routes. The turret turns so that the route the case supports
 * stands on the axis; the other three stop there. It is worked by the case, not
 * by the visitor's preference.
 *
 * Together they sit close behind the iris. In the Routes exhibit they draw
 * apart along four guide rods.
 */
import * as THREE from "three";
import { LEVEL, STATION_X } from "../config";
import { turned } from "../geometry";
import type { MaterialKit } from "../materials";
import { enableShadows, engravedPlane, type EngravingFonts } from "./bench";

export type RouteName = "full" | "effective" | "residue" | "null";
export const ROUTE_ORDER: readonly RouteName[] = ["full", "effective", "residue", "null"];

export interface RouterPart {
  group: THREE.Group;
  setApart: (amount: number) => void;
  /** Turn of the turret, in quarter turns: 0 full, 1 effective, 2 residue, 3 null. */
  setTurn: (quarters: number) => void;
}

/** Distance of each piece behind the iris: closed, and drawn apart. */
export const ROUTER_X = { aside: [0.1, 0.36], compare: [0.125, 0.68], complete: [0.15, 1.0], turret: [0.2, 1.32] } as const;
const TURRET_OFFSET = 0.54;
const TURRET_RADIUS = 0.9;
const SOCKET = 0.29;

function ringPlate(outline: THREE.Shape, bore: number, thickness: number): THREE.BufferGeometry {
  const hole = new THREE.Path();
  hole.absarc(0, 0, bore, 0, Math.PI * 2, true);
  outline.holes.push(hole);
  const geometry = new THREE.ExtrudeGeometry(outline, { depth: thickness - 0.012, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 2, curveSegments: 72 });
  geometry.translate(0, 0, -(thickness - 0.012) / 2);
  geometry.rotateY(-Math.PI / 2);
  return geometry;
}

/** A round outline whose edge steps in and out `count` times. */
function toothed(radius: number, depth: number, count: number, duty: number): THREE.Shape {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / count;
  for (let i = 0; i < count; i++) {
    const a = i * step;
    if (i === 0) shape.moveTo(Math.cos(a) * radius, Math.sin(a) * radius);
    shape.absarc(0, 0, radius, a, a + step * duty, false);
    shape.absarc(0, 0, radius - depth, a + step * (duty + 0.06), a + step * 0.94, false);
  }
  shape.closePath();
  return shape;
}

export function createRouter(kit: MaterialKit, fonts: EngravingFonts): RouterPart {
  const group = new THREE.Group();
  group.name = "router";

  // Set aside: a collar with its spare sectors cut away.
  const aside = new THREE.Group();
  aside.add(new THREE.Mesh(ringPlate(toothed(0.66, 0.11, 6, 0.55), 0.43, 0.042), kit.anodisedSatin));
  // Compare: a brass collar holding a ruled reticle.
  const compare = new THREE.Group();
  const round = new THREE.Shape();
  round.absarc(0, 0, 0.64, 0, Math.PI * 2, false);
  compare.add(new THREE.Mesh(ringPlate(round, 0.47, 0.04), kit.brass));
  const reticle = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.012, 72), kit.glass);
  reticle.rotation.z = Math.PI / 2;
  reticle.userData.noShadow = true;
  compare.add(reticle);
  for (const turn of [0, Math.PI / 2]) {
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 0.94, 8), kit.brass);
    wire.rotation.x = turn;
    compare.add(wire);
  }
  // Complete: a fine-toothed collar that closes the set.
  const complete = new THREE.Group();
  complete.add(new THREE.Mesh(ringPlate(toothed(0.66, 0.04, 36, 0.5), 0.43, 0.042), kit.rod));

  // The turret and its four sockets.
  const turret = new THREE.Group();
  const wheel = new THREE.Group();
  wheel.position.y = -TURRET_OFFSET;
  turret.add(wheel);
  const plate = new THREE.Shape();
  plate.absarc(0, 0, TURRET_RADIUS, 0, Math.PI * 2, false);
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 2;
    const bore = new THREE.Path();
    bore.absarc(Math.cos(a) * TURRET_OFFSET, Math.sin(a) * TURRET_OFFSET, SOCKET, 0, Math.PI * 2, true);
    plate.holes.push(bore);
  }
  wheel.add(new THREE.Mesh(ringPlate(plate, 0.055, 0.06), kit.anodised));
  const edge = new THREE.Mesh(turned([{ x: -0.024, r: TURRET_RADIUS - 0.004 }, { x: -0.024, r: TURRET_RADIUS + 0.018, bevel: 0.005 }, { x: 0.024, r: TURRET_RADIUS + 0.018, bevel: 0.005 }, { x: 0.024, r: TURRET_RADIUS - 0.004 }], 160, true), kit.brassKnurled);
  wheel.add(edge);
  const hub = new THREE.Mesh(turned([{ x: -0.07, r: 0 }, { x: -0.07, r: 0.085, bevel: 0.014 }, { x: 0.07, r: 0.085, bevel: 0.014 }, { x: 0.07, r: 0 }], 48), kit.brass);
  wheel.add(hub);
  ROUTE_ORDER.forEach((route, i) => {
    // Quarter turn i brings socket i to the top, where the light passes. Angles run so that the turret turns forward.
    const a = Math.PI / 2 + (i * Math.PI) / 2;
    const z = -Math.cos(a) * TURRET_OFFSET, y = Math.sin(a) * TURRET_OFFSET;
    const socket = new THREE.Group();
    socket.position.set(0, y, z);
    const bezel = new THREE.Mesh(turned([{ x: -0.042, r: SOCKET - 0.022, bevel: 0.004 }, { x: -0.042, r: SOCKET + 0.026, bevel: 0.007 }, { x: 0.042, r: SOCKET + 0.026, bevel: 0.007 }, { x: 0.042, r: SOCKET - 0.022, bevel: 0.004 }], 88, true), kit.brass);
    socket.add(bezel);
    if (route === "full") {
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(SOCKET - 0.02, SOCKET - 0.02, 0.02, 64), kit.glass);
      lens.rotation.z = Math.PI / 2;
      lens.userData.noShadow = true;
      socket.add(lens);
    } else if (route === "effective") {
      // A narrower throat behind frosted glass: a response passes, without all the detail.
      const throat = new THREE.Shape();
      throat.absarc(0, 0, SOCKET - 0.02, 0, Math.PI * 2, false);
      socket.add(new THREE.Mesh(ringPlate(throat, 0.15, 0.03), kit.anodisedSatin));
      const frost = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.014, 48), kit.frosted);
      frost.rotation.z = Math.PI / 2;
      frost.userData.noShadow = true;
      socket.add(frost);
    } else if (route === "residue") {
      // A ring with one piece missing, and the outline of the piece on the plate behind it.
      const back = new THREE.Mesh(turned([{ x: 0.0, r: 0 }, { x: 0.0, r: SOCKET - 0.02 }, { x: 0.02, r: SOCKET - 0.02 }, { x: 0.02, r: 0 }], 64), kit.anodisedSatin);
      socket.add(back);
      const broken = new THREE.Shape();
      broken.absarc(0, 0, 0.2, 0.5, Math.PI * 2 - 0.5, false);
      broken.absarc(0, 0, 0.145, Math.PI * 2 - 0.5, 0.5, true);
      broken.closePath();
      const piece = new THREE.ExtrudeGeometry(broken, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.004, bevelSegments: 2, curveSegments: 48 });
      piece.rotateY(-Math.PI / 2);
      const mesh = new THREE.Mesh(piece, kit.brass);
      mesh.position.x = -0.004;
      socket.add(mesh);
    } else {
      // A plain cap: nothing passes and nothing is hidden behind it.
      const cap = new THREE.Mesh(turned([{ x: -0.012, r: 0 }, { x: -0.012, r: SOCKET - 0.02, bevel: 0.006 }, { x: 0.02, r: SOCKET - 0.02 }, { x: 0.02, r: 0 }], 64), kit.anodised);
      socket.add(cap);
    }
    // The name runs along the rim beside its socket, upright when the socket stands on the axis.
    const name = engravedPlane(0.5, 0.075, [640, 96], (ctx, w, h) => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 52px ${fonts.sans}`;
      ctx.fillText(route.toUpperCase().split("").join("\u200a"), w / 2, h / 2 + 2);
    });
    const holder = new THREE.Group();
    holder.rotation.x = (i * Math.PI) / 2;
    name.rotation.y = -Math.PI / 2;
    name.position.set(-0.032, 0.178, 0);
    name.scale.setScalar(0.6);
    holder.add(name);
    wheel.add(holder, socket);
  });

  const rods = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + (i * Math.PI) / 2;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 18), kit.rod);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(0.5, Math.sin(a) * 0.53, Math.cos(a) * 0.53);
    rods.add(rod);
  }
  group.add(aside, compare, complete, turret, rods);
  group.position.set(STATION_X.iris, LEVEL.axis, 0);
  enableShadows(group);

  const setApart = (amount: number) => {
    const at = ([from, to]: readonly [number, number]) => THREE.MathUtils.lerp(from, to, amount);
    aside.position.x = at(ROUTER_X.aside);
    compare.position.x = at(ROUTER_X.compare);
    complete.position.x = at(ROUTER_X.complete);
    turret.position.x = at(ROUTER_X.turret);
    const reach = turret.position.x - 0.06;
    rods.scale.x = Math.max(reach, 0.01);
    rods.position.x = 0.06;
  };
  const setTurn = (quarters: number) => {
    wheel.rotation.x = -(quarters * Math.PI) / 2;
  };
  setApart(0);
  setTurn(0);
  return { group, setApart, setTurn };
}
