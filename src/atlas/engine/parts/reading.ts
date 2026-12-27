/**
 * The reading glasses: round plates of smoked glass in a brass rim, each on a
 * slim arm beside its stage. They stay down until an exhibit is opened, then
 * swing up to face the visitor. What an exhibit shows is drawn on this glass
 * by the page, so the words and figures stay sharp and can be selected.
 */
import * as THREE from "three";
import { surface, type GlassId } from "../../optics/views";
import { turned } from "../geometry";
import type { MaterialKit } from "../materials";
import { enableShadows, RAIL_TOP } from "./bench";

export interface ReadingGlassPart {
  group: THREE.Group;
  /** 0 = folded away below the bench edge, 1 = up and facing the visitor. */
  setUp: (amount: number) => void;
}

export function createReadingGlass(kit: MaterialKit, id: GlassId): ReadingGlassPart {
  const place = surface(id);
  const radius = Math.hypot(...place.u);
  const right = new THREE.Vector3(...place.u).normalize();
  const up = new THREE.Vector3(...place.v).normalize();
  const toward = new THREE.Vector3().crossVectors(right, up);
  const centre = new THREE.Vector3(...place.origin);

  const group = new THREE.Group();
  group.name = `reading-glass-${id}`;
  // The turned parts lie along X, so the head is built facing +X and then turned to the eye.
  const head = new THREE.Group();
  head.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(toward, up, right.clone().negate()));
  head.position.copy(centre);
  group.add(head);

  const rim = new THREE.Mesh(
    turned(
      [
        { x: -0.03, r: radius - 0.004, bevel: 0.004 },
        { x: -0.03, r: radius + 0.052, bevel: 0.012 },
        { x: 0.034, r: radius + 0.052, bevel: 0.012 },
        { x: 0.034, r: radius + 0.012, bevel: 0.004 },
        { x: 0.012, r: radius - 0.004, bevel: 0.004 },
      ],
      144,
      true,
    ),
    kit.brass,
  );
  head.add(rim);
  const grip = new THREE.Mesh(
    turned([{ x: -0.014, r: radius + 0.05 }, { x: -0.014, r: radius + 0.064, bevel: 0.004 }, { x: 0.018, r: radius + 0.064, bevel: 0.004 }, { x: 0.018, r: radius + 0.05 }], 144, true),
    kit.brassKnurled,
  );
  head.add(grip);
  const disc = new THREE.CircleGeometry(radius, 96);
  disc.rotateY(Math.PI / 2);
  const plate = new THREE.Mesh(disc, kit.slate);
  plate.userData.noShadow = true;
  plate.name = "slate";
  head.add(plate);

  // A slim arm down to a foot on the bench.
  const top = centre.y - radius - 0.04;
  const foot = RAIL_TOP - 0.34;
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, top - foot, 28), kit.rod);
  arm.position.set(centre.x, (top + foot) / 2, centre.z);
  group.add(arm);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.13, 32), kit.brass);
  collar.position.set(centre.x, top - 0.03, centre.z);
  group.add(collar);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.07, 56), kit.anodised);
  base.position.set(centre.x, foot, centre.z);
  group.add(base);

  enableShadows(group);
  const rest = head.quaternion.clone();
  const fold = new THREE.Quaternion();
  const axis = new THREE.Vector3(0, 1, 0);
  const setUp = (amount: number) => {
    group.visible = amount > 0.002;
    // It rises from below the edge of the bench while the head turns to face the visitor.
    group.position.y = -(1 - amount) * 3.1;
    fold.setFromAxisAngle(axis, (1 - amount) * 1.5);
    head.quaternion.copy(fold).multiply(rest);
  };
  setUp(0);
  return { group, setUp };
}
