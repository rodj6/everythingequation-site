/**
 * Camera rig. The visitor travels along the bench from one fixed eye point to
 * the next (see src/atlas/optics/views.ts). At rest the eye stands exactly at
 * the view's own point, so the photograph of that view can take over; while the
 * visitor turns the instrument, the live drawing carries the picture.
 */
import * as THREE from "three";
import { compactness, eyeAt, eyePosition, VIEWS, windowRect, type Cover, type Eye, type Projection, type Rect, type Vec3, type ViewId } from "../optics/views";

/** Seconds for a move between neighbouring stations, and for the longest move. */
const TRAVEL = { short: 1.15, long: 1.75 } as const;
/** Limits of the visitor's own turn around the current subject (radians). */
const ORBIT_LIMIT = { yaw: 0.5, pitchUp: 0.3, pitchDown: 0.14 };

const ease = (x: number) => x * x * x * (x * (6 * x - 15) + 10);

export class CameraRig {
  view: ViewId = "overview";
  private aspect = 1.6;
  private compact = 0;
  private readonly position = new THREE.Vector3();
  private readonly target = new THREE.Vector3();
  private readonly startPosition = new THREE.Vector3();
  private readonly startTarget = new THREE.Vector3();
  private readonly goalPosition = new THREE.Vector3();
  private readonly goalTarget = new THREE.Vector3();
  private rect: Rect = { l: -0.3, r: 0.3, b: -0.2, t: 0.2 };
  private startRect: Rect = this.rect;
  private goalRect: Rect = this.rect;
  private progress = 1;
  private duration = 1;
  private yaw = 0;
  private pitch = 0;
  private zoom = 1;
  private goalYaw = 0;
  private goalPitch = 0;
  private goalZoom = 1;
  private cover: Cover = {};
  private settled = false;
  private eye: Eye = eyeAt([0, 0, 10], [0, 0, 0]);

  constructor(private readonly camera: THREE.PerspectiveCamera, private reducedMotion: boolean) {}

  setReducedMotion(value: boolean): void {
    this.reducedMotion = value;
  }

  setWindow(width: number, height: number): void {
    const aspect = width / Math.max(1, height);
    this.aspect = aspect;
    this.compact = compactness(width);
    this.goalRect = windowRect(this.view, aspect, this.cover, this.goalZoom, this.compact);
    this.rect = this.goalRect;
    this.settled = false;
  }

  /** Travel to a view. A move that is interrupted continues smoothly from wherever the eye is. */
  setView(view: ViewId, immediate = false): void {
    if (this.view === view && !immediate) {
      // Coming back to rest at the same place: undo the visitor's own turn.
      this.goalYaw = this.goalPitch = 0;
      this.setZoom(1);
      this.settled = false;
      return;
    }
    this.view = view;
    this.startPosition.copy(this.position);
    this.startTarget.copy(this.target);
    this.startRect = this.rect;
    this.goalPosition.set(...eyePosition(VIEWS[view]));
    this.goalTarget.set(...VIEWS[view].target);
    this.goalYaw = this.goalPitch = 0;
    this.goalZoom = 1;
    this.goalRect = windowRect(view, this.aspect, this.cover, 1, this.compact);
    const travel = this.startPosition.distanceTo(this.goalPosition);
    this.duration = THREE.MathUtils.lerp(TRAVEL.short, TRAVEL.long, THREE.MathUtils.clamp(travel / 14, 0, 1));
    this.progress = 0;
    this.settled = false;
    if (immediate || this.reducedMotion) this.finish();
  }

  private finish(): void {
    this.progress = 1;
    this.position.copy(this.goalPosition);
    this.target.copy(this.goalTarget);
    this.rect = this.goalRect;
    this.yaw = this.goalYaw;
    this.pitch = this.goalPitch;
    this.zoom = this.goalZoom;
    this.write();
  }

  /** Visitor drag: turn around the current subject, within limits. */
  orbitBy(deltaYaw: number, deltaPitch: number): void {
    this.goalYaw = THREE.MathUtils.clamp(this.goalYaw + deltaYaw, -ORBIT_LIMIT.yaw, ORBIT_LIMIT.yaw);
    this.goalPitch = THREE.MathUtils.clamp(this.goalPitch + deltaPitch, -ORBIT_LIMIT.pitchDown, ORBIT_LIMIT.pitchUp);
    this.settled = false;
  }

  /** Let the instrument swing back to the view's own angle. */
  releaseOrbit(): void {
    this.goalYaw = this.goalPitch = 0;
    this.settled = false;
  }

  zoomBy(factor: number): void {
    this.setZoom(THREE.MathUtils.clamp(this.goalZoom * factor, 0.55, 1.35));
  }

  private setZoom(zoom: number): void {
    this.goalZoom = zoom;
    this.goalRect = windowRect(this.view, this.aspect, this.cover, zoom, this.compact);
    this.settled = false;
  }

  setCover(cover: Cover): void {
    this.cover = cover;
    this.goalRect = windowRect(this.view, this.aspect, cover, this.goalZoom, this.compact);
    this.settled = false;
  }

  get isSettled(): boolean {
    return this.settled;
  }

  /** True when the eye stands exactly at the view's own point (zoom allowed): the photograph fits. */
  get atRest(): boolean {
    return this.progress >= 1 && Math.abs(this.yaw) + Math.abs(this.pitch) < 0.0004 && Math.abs(this.goalYaw) + Math.abs(this.goalPitch) < 0.0004;
  }

  /** How near the end of a move the eye is (0..1). */
  get arrival(): number {
    return this.progress;
  }

  projection(width: number, height: number): Projection {
    return { eye: this.eye, rect: this.rect, width, height };
  }

  update(delta: number): void {
    const fast = this.reducedMotion ? 1 : 1 - Math.exp(-7 * delta);
    if (this.progress < 1) {
      this.progress = Math.min(1, this.progress + delta / this.duration);
      const e = ease(this.progress);
      this.position.lerpVectors(this.startPosition, this.goalPosition, e);
      // The gaze leads the feet a little, as it does when walking up to something.
      this.target.lerpVectors(this.startTarget, this.goalTarget, ease(Math.min(1, this.progress * 1.08)));
      const mix = (a: number, b: number) => a + (b - a) * e;
      const s = this.startRect, g = this.goalRect;
      this.rect = { l: mix(s.l, g.l), r: mix(s.r, g.r), b: mix(s.b, g.b), t: mix(s.t, g.t) };
    } else {
      const step = (a: number, b: number) => (Math.abs(b - a) < 0.00002 ? b : a + (b - a) * fast);
      const s = this.rect, g = this.goalRect;
      this.rect = { l: step(s.l, g.l), r: step(s.r, g.r), b: step(s.b, g.b), t: step(s.t, g.t) };
    }
    const approach = (a: number, b: number) => (Math.abs(b - a) < 0.0003 ? b : a + (b - a) * fast);
    this.yaw = approach(this.yaw, this.goalYaw);
    this.pitch = approach(this.pitch, this.goalPitch);
    this.zoom = approach(this.zoom, this.goalZoom);
    const r = this.rect, g = this.goalRect;
    this.settled = this.progress >= 1 && this.yaw === this.goalYaw && this.pitch === this.goalPitch && r.l === g.l && r.r === g.r && r.b === g.b && r.t === g.t;
    this.write();
  }

  private write(): void {
    const position = this.position.clone();
    if (this.yaw || this.pitch) {
      const spherical = new THREE.Spherical().setFromVector3(position.clone().sub(this.target));
      spherical.theta += this.yaw;
      spherical.phi = THREE.MathUtils.clamp(spherical.phi - this.pitch, 0.35, 1.52);
      position.setFromSpherical(spherical).add(this.target);
    }
    this.eye = eyeAt(position.toArray() as Vec3, this.target.toArray() as Vec3);
    this.camera.position.copy(position);
    this.camera.lookAt(this.target);
    const { l, r, b, t } = this.rect;
    const n = this.camera.near;
    // The camera's own numbers, for anything that reads them; the picture uses the exact rectangle.
    this.camera.fov = THREE.MathUtils.radToDeg(Math.atan(t) - Math.atan(b));
    this.camera.aspect = (r - l) / (t - b);
    this.camera.projectionMatrix.makePerspective(l * n, r * n, t * n, b * n, n, this.camera.far, this.camera.coordinateSystem);
    this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert();
    this.camera.updateMatrixWorld();
  }
}
