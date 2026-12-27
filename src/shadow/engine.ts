/**
 * THE SHADOW ENGINE: draws the thread's two shadows on the plate, live.
 *
 * No 3D scene is drawn here. The plate is a set of photographs (rendered once
 * in Blender, one per light: four positions of the warm lamp, one cool light,
 * one for the sky's own glow). Light adds up, so the picture for any lamp
 * position is a weighted sum of them, minus what the thread blocks.
 *
 * Each frame is two small steps:
 *   1. the thread is laid on the plate twice, once for each light, into a
 *      two-channel picture of "how much of this light is blocked here"
 *      (the soft edge of a shadow widens with the thread's height);
 *   2. the photographs are added up with that light removed.
 *
 * A warm lamp and a cool one give the two shadows their colours: where the
 * lamp is blocked only the cool light is left, and the other way round.
 */
import { COUNT, thread } from "./threads";
import { plateFolder, type PlateMaterial, type World } from "./worlds";

export const PLATE_PATH = "/shadow/v1";
const LAYERS = ["l0", "l1", "l2", "l3", "cool", "amb"] as const;
const SIZE = 960;

/** The inverse of the camera below: from the picture back to the plate. */
function inverse(m: number[]) {
  const [a, b, c, d, e, f, g, h, i] = m, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, det = a * A + b * B + c * C;
  return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, C, b * g - a * h, a * e - b * d].map((v) => v / det);
}
/** Plate coordinates to picture coordinates, solved from the Blender camera (row-major 3 x 3). */
export const HOMOGRAPHY = [0.60126, 0.042044, 0, 0.002801, 0.647129, 0, 0.043666, -0.017004, 1];

const BACK = inverse(HOMOGRAPHY);

const THREAD_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 a0; layout(location=1) in vec3 a1;
layout(location=2) in vec3 b0; layout(location=3) in vec3 b1;
uniform mat3 uH; uniform vec3 uTurn; uniform vec3 uHome, uLamp; uniform vec2 uSway; uniform float uReveal, uRadius, uWire;
out vec2 vP; flat out vec2 vA, vB; flat out vec2 vSoft;
vec4 fall(vec3 a, vec3 b){
  vec3 q = cos(uTurn) * a + sin(uTurn) * b;           // the object, turned
  q.z = clamp(q.z, .02, .6);
  vec3 p = vec3(q.xy + (uHome.xy - q.xy) * q.z / uHome.z, q.z - .16);
  float cy = cos(uSway.x), sy = sin(uSway.x), cx = cos(uSway.y), sx = sin(uSway.y);
  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);
  p = vec3(p.x, cx * p.y - sx * p.z, sx * p.y + cx * p.z);
  p.z = max(p.z + .16, .012);
  float k = p.z / (uLamp.z - p.z);
  return vec4(p.xy + (p.xy - uLamp.xy) * k, uRadius * k, 1.);
}
void main(){
  float f = float(gl_InstanceID) / ${COUNT - 1}.;
  if (f > uReveal) { gl_Position = vec4(2.,2.,2.,1.); vP = vA = vB = vSoft = vec2(0.); return; }
  vec4 A = fall(a0, b0), B = fall(a1, b1);
  vec2 d = B.xy - A.xy; float l = length(d); vec2 t = l > 1e-6 ? d / l : vec2(1., 0.); vec2 n = vec2(-t.y, t.x);
  float w = uWire + max(A.z, B.z) * 1.7 + .004;
  vec2 c = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 p = mix(A.xy - t * w, B.xy + t * w, c.x) + n * w * (c.y * 2. - 1.);
  vP = p; vA = A.xy; vB = B.xy; vSoft = vec2(A.z, B.z);
  vec3 h = uH * vec3(p, 1.); gl_Position = vec4(h.xy, 0., h.z);
}`;
const THREAD_FS = `#version 300 es
precision highp float;
in vec2 vP; flat in vec2 vA, vB; flat in vec2 vSoft; uniform float uWire; out vec4 o;
void main(){
  vec2 ba = vB - vA; float h = clamp(dot(vP - vA, ba) / max(dot(ba, ba), 1e-9), 0., 1.);
  float d = length(vP - vA - ba * h), s = mix(vSoft.x, vSoft.y, h);
  float peak = clamp(uWire * 1.55 / (uWire * .55 + s), 0., 1.);
  float c = peak * (1. - smoothstep(max(uWire - s, 0.), uWire + s * 1.7 + .0022, d));
  o = vec4(c);
}`;
const PLATE_VS = `#version 300 es
out vec2 uv; void main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1); uv = vec2(p.x, p.y); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;
const PLATE_FS = `#version 300 es
precision highp float; precision highp sampler2DArray;
in vec2 uv; out vec4 o;
uniform sampler2DArray uA, uB; uniform sampler2D uMask, uShade; uniform float uMix, uPower, uExposure; uniform vec2 uWeight; uniform vec3 uWarm, uCool; uniform mat3 uBack; uniform float uGone;
vec3 lin(vec3 c){ return c * c; }
vec3 at(float i, vec2 p){ vec3 a = lin(texture(uA, vec3(p, i)).rgb); return uMix <= 0. ? a : mix(a, lin(texture(uB, vec3(p, i)).rgb), uMix); }
void main(){
  vec2 p = vec2(uv.x, 1. - uv.y); vec2 m = texture(uMask, p).rg; if (m.g < .004) { o = vec4(0.); return; }
  vec2 s = texture(uShade, uv).rg * m.r; vec2 w = uWeight;
  vec3 warm = mix(mix(at(2., p), at(3., p), w.x), mix(at(0., p), at(1., p), w.x), w.y);
  vec3 c = at(5., p) * .9 * (1. - .55 * max(s.r, s.g)) + (warm * uWarm * (1. - s.r) + at(4., p) * uCool * (1. - .96 * s.g)) * uPower;
  if (uGone > 0.) {                                   // how far through the work: the engraved scale is lit up to here
    vec3 q = uBack * vec3(uv * 2. - 1., 1.); vec2 g = q.xy / q.z; float r = length(g), a = fract(atan(g.x, g.y) / 6.2831853 + 1.);
    float band = smoothstep(1.094, 1.102, r) * (1. - smoothstep(1.142, 1.15, r)), on = 1. - smoothstep(uGone - .004, uGone + .004, a);
    float e = uGone * 6.2831853; float bead = length(g - 1.122 * vec2(sin(e), cos(e)));
    c += vec3(1., .66, .30) * (band * on * (.34 + .5 * fract(a * 144.) * step(.86, fract(a * 144.))) + exp(-bead * bead * 2600.) * 5. + exp(-bead * 15.) * .5);
  }
  c = 1. - exp(-c * uExposure); c = pow(max(c, 0.), vec3(1. / 2.2)); c = mix(c, c * c * (3. - 2. * c), .45);
  o = vec4(c * m.g, m.g);
}`;

/** gone: how much of a work has been read, 0..1. */
export interface EngineState { gone: number; lamp: [number, number]; near: number; sway: [number, number]; reveal: number; power: number }

export class ShadowEngine {
  private gl: WebGL2RenderingContext;
  private threadProgram: WebGLProgram; private plateProgram: WebGLProgram;
  private loc = new Map<string, WebGLUniformLocation | null>();
  private buffers = new Map<string, WebGLBuffer>();
  private plates = new Map<PlateMaterial, WebGLTexture>();
  private loading = new Map<PlateMaterial, Promise<WebGLTexture>>();
  private mask: WebGLTexture | null = null;
  private shade: WebGLTexture; private frame: WebGLFramebuffer;
  private size = 0;
  private vaos = new Map<string, WebGLVertexArrayObject>();
  from: World; to: World;
  turn = 1;
  /** The plate's own material changes separately: only once the new photographs have arrived. */
  private plateA: PlateMaterial | null = null; private plateB: PlateMaterial | null = null; plateMix = 1;
  state: EngineState = { gone: 0, lamp: [0, 0], near: 0, sway: [0, 0], reveal: 1, power: 1 };

  constructor(private canvas: HTMLCanvasElement, first: World) {
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
    if (!gl) throw new Error("no webgl2");
    this.gl = gl; this.from = this.to = first; this.state.lamp = [...first.lamp];
    this.threadProgram = this.program(THREAD_VS, THREAD_FS); this.plateProgram = this.program(PLATE_VS, PLATE_FS);
    this.shade = gl.createTexture()!; this.frame = gl.createFramebuffer()!;
  }
  private program(vs: string, fs: string) {
    const gl = this.gl, p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error((gl.getAttachedShaders(p) ?? []).map((s) => gl.getShaderInfoLog(s)).join("\n") + gl.getProgramInfoLog(p));
    return p;
  }
  private u(p: WebGLProgram, name: string) {
    const key = (p === this.plateProgram ? "p" : "t") + name;
    if (!this.loc.has(key)) this.loc.set(key, this.gl.getUniformLocation(p, name));
    return this.loc.get(key)!;
  }
  private buffer(id: World["id"]) {
    const kept = this.buffers.get(id); if (kept) return kept;
    const gl = this.gl, b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, thread(id), gl.STATIC_DRAW); this.buffers.set(id, b); return b;
  }
  private vao(a: World["id"], b: World["id"]) {
    const key = `${a}>${b}`, kept = this.vaos.get(key); if (kept) return kept;
    const gl = this.gl, A = this.buffer(a), B = this.buffer(b), v = gl.createVertexArray()!; gl.bindVertexArray(v);
    [[0, A, 0], [1, A, 12], [2, B, 0], [3, B, 12]].forEach(([i, buf, off]) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf as WebGLBuffer); gl.enableVertexAttribArray(i as number); gl.vertexAttribPointer(i as number, 3, gl.FLOAT, false, 12, off as number); gl.vertexAttribDivisor(i as number, 1); });
    gl.bindVertexArray(null); this.vaos.set(key, v); return v;
  }
  private async picture(url: string) {
    const r = await fetch(url); if (!r.ok) throw new Error(url);
    return createImageBitmap(await r.blob(), { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  }
  /** Fetch the photographs for a material. Resolves when they can be drawn. */
  load(material: PlateMaterial): Promise<WebGLTexture> {
    const kept = this.loading.get(material); if (kept) return kept;
    const job = (async () => {
      const gl = this.gl;
      const [mask, ...images] = await Promise.all([this.mask ? null : this.picture(`${PLATE_PATH}/mask.webp`), ...LAYERS.map((l) => this.picture(`${plateFolder(material)}/${material}-${l}.webp`))]);
      if (mask && !this.mask) { this.mask = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D, this.mask); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask); this.smooth(gl.TEXTURE_2D); }
      const t = gl.createTexture()!; gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA8, SIZE, SIZE, LAYERS.length);
      for (let i = 0; i < images.length; i++) { gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, SIZE, SIZE, 1, gl.RGBA, gl.UNSIGNED_BYTE, images[i]!); images[i]!.close(); if (i % 2) await new Promise((r) => setTimeout(r)); }
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); this.smooth(gl.TEXTURE_2D_ARRAY); this.plates.set(material, t); return t;
    })();
    this.loading.set(material, job); job.catch(() => this.loading.delete(material)); return job;
  }
  private smooth(target: number) { const gl = this.gl; for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(target, k, v); }
  resize(px: number) {
    px = Math.max(240, Math.min(1100, Math.round(px))); if (px === this.size) return;
    const gl = this.gl; this.size = px; this.canvas.width = this.canvas.height = px;
    gl.bindTexture(gl.TEXTURE_2D, this.shade); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG8, px, px, 0, gl.RG, gl.UNSIGNED_BYTE, null); this.smooth(gl.TEXTURE_2D);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.shade, 0);
  }
  /** Begin turning the object toward another section. */
  face(next: World) { if (next === this.to) return; this.from = this.turn > 0.5 ? this.to : this.from; if (this.from.id === next.id) { this.from = this.to = next; this.turn = 1; return; } this.to = next; this.turn = 0; }
  ready() { return !!this.mask && this.plates.size > 0; }
  /** Bring in the new section's material when it can be drawn. */
  dress(step: number) {
    const want = this.to.plate;
    if (this.plateMix >= 1 && this.plateB !== want && this.plates.has(want)) { this.plateA = this.plateB ?? want; this.plateB = want; this.plateMix = this.plateA === want ? 1 : 0; }
    if (this.plateMix < 1) this.plateMix = Math.min(1, this.plateMix + step);
  }
  draw() {
    const { gl, state } = this, B = this.plateB && this.plates.get(this.plateB), A = this.plateA && this.plates.get(this.plateA); if (!A || !B || !this.mask || !this.size) return;
    const H = HOMOGRAPHY, ease = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (6 * x - 15) + 10); };
    const q = Math.PI / 2, t = this.turn, mixLamp = ease(t);
    const home: [number, number, number] = [2.9 * (this.from.lamp[0] + (this.to.lamp[0] - this.from.lamp[0]) * mixLamp), 1.9 * (this.from.lamp[1] + (this.to.lamp[1] - this.from.lamp[1]) * mixLamp), 3.1];
    gl.disable(gl.DEPTH_TEST);
    // 1. what each light is kept from
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.frame); gl.viewport(0, 0, this.size, this.size); gl.colorMask(true, true, true, true); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const p = this.threadProgram; gl.useProgram(p); gl.bindVertexArray(this.vao(this.from.id, this.to.id)); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE);
    gl.uniformMatrix3fv(this.u(p, "uH"), true, H);
    gl.uniform3f(this.u(p, "uTurn"), q * ease(t * 1.18), q * ease(t * 1.18 - 0.18), q * ease(t)); gl.uniform3fv(this.u(p, "uHome"), home); gl.uniform2fv(this.u(p, "uSway"), state.sway); gl.uniform1f(this.u(p, "uReveal"), state.reveal); gl.uniform1f(this.u(p, "uWire"), 0.0072);
    const lamp = [2.9 * state.lamp[0], 1.9 * state.lamp[1], 3.1 - 1.7 * state.near];
    for (const [r, g, L, radius] of [[true, false, lamp, 0.075], [false, true, [1.7, 3.1, 2.3], 0.13]] as const) { gl.colorMask(r, g, false, false); gl.uniform3fv(this.u(p, "uLamp"), L); gl.uniform1f(this.u(p, "uRadius"), radius); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, COUNT - 1); }
    gl.colorMask(true, true, true, true); gl.disable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD);
    // 2. the plate in that light
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.size, this.size); const s = this.plateProgram; gl.useProgram(s); gl.bindVertexArray(null);
    [[A, "uA", gl.TEXTURE_2D_ARRAY], [B, "uB", gl.TEXTURE_2D_ARRAY], [this.mask, "uMask", gl.TEXTURE_2D], [this.shade, "uShade", gl.TEXTURE_2D]].forEach(([tex, name, target], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(target as number, tex as WebGLTexture); gl.uniform1i(this.u(s, name as string), i); }); gl.activeTexture(gl.TEXTURE0);
    const clamp = (x: number) => Math.min(1, Math.max(0, x * 0.5 + 0.5)); gl.uniform1f(this.u(s, "uMix"), A === B ? 0 : ease(this.plateMix)); gl.uniform2f(this.u(s, "uWeight"), clamp(state.lamp[0]), clamp(state.lamp[1]));
    gl.uniform1f(this.u(s, "uPower"), state.power * (1 + 0.5 * state.near)); gl.uniform1f(this.u(s, "uExposure"), 1.22); gl.uniform3f(this.u(s, "uWarm"), 1.12, 0.84, 0.55); gl.uniform3f(this.u(s, "uCool"), 0.26, 0.47, 0.68);
    gl.uniform1f(this.u(s, "uGone"), state.gone); gl.uniformMatrix3fv(this.u(s, "uBack"), true, BACK);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  destroy() { this.gl.getExtension("WEBGL_lose_context")?.loseContext(); }
}
