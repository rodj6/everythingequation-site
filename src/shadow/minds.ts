/**
 * TWO MINDS: the pair of drawings on the Consciousness page. A brain made of
 * its own folds, and a lattice of joined points. Each is a set of lines in
 * space (public/shadow/v1/brain.bin and lattice.bin). They are drawn into two
 * separate boxes and nothing ever passes between them.
 *
 * An illustration only: the impulses are not measurements.
 */
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 a; layout(location=1) in vec3 b; layout(location=2) in vec3 n; layout(location=3) in vec3 s;
uniform vec2 uView; uniform vec2 uTurn; uniform float uScale, uPx, uTime, uKind; uniform vec3 uLift;
out vec2 q; flat out float len; out float vFace, vDepth, vPulse, vWarm;
vec3 turn(vec3 p){ float c=cos(uTurn.x),d=sin(uTurn.x); p=vec3(c*p.x+d*p.y,-d*p.x+c*p.y,p.z); float e=cos(uTurn.y),f=sin(uTurn.y); return vec3(p.x, e*p.z+f*p.y, f*p.z-e*p.y); }
void main(){
  vec3 A=turn(a-uLift), B=turn(b-uLift), N=turn(n); float k=float(gl_VertexID&1), h=float(gl_VertexID>>1)*2.-1.;
  float za=3.4/(3.4-A.z), zb=3.4/(3.4-B.z); vec2 P=A.xy*za*uScale, Q=B.xy*zb*uScale; vec2 d=Q-P; len=length(d); d=len>1e-4?d/len:vec2(1.,0.);
  float w=uPx*5.5; vec2 p=mix(P-d*w,Q+d*w,k)+vec2(-d.y,d.x)*h*w; q=vec2(mix(-w,len+w,k),h*w)/uPx; len/=uPx;
  float arc=mix(s.x,s.y,k), run=uKind<.5?.26:.8;
  float x=fract(arc*run*.55-uTime*(.05+.05*s.z)+s.z*7.); vPulse=exp(-(1.-x)*(uKind<.5?15.:6.))*step(uKind<.5?.45:.62,fract(s.z*13.7));
  vFace=uKind<.5?N.z:mix(.35,1.,A.z*.6+.5); vDepth=(A.z+B.z)*.5; vWarm=clamp(dot(N,normalize(vec3(-.75,.55,.35))),0.,1.);
  gl_Position=vec4(p/uView,0.,1.);
}`;
const FS = `#version 300 es
precision highp float;
in vec2 q; flat in float len; in float vFace,vDepth,vPulse,vWarm; uniform vec3 uCold,uHot; uniform float uKind; out vec4 o;
void main(){
  float d=length(vec2(q.x-clamp(q.x,0.,len),q.y)); float front=uKind<.5?smoothstep(-.12,.5,vFace):vFace*vFace; float near=smoothstep(-1.1,1.,vDepth);
  float light=mix(.05,1.,front)*mix(.45,1.15,near); float core=1.-smoothstep(.35,1.25,d); float halo=exp(-d*d*.16)*.17;
  vec3 c=mix(uCold,uHot,vWarm*vWarm*.9)*(core*.82+halo)*light; float hot=vPulse*mix(.12,1.,front);
  c+=mix(uCold,vec3(1.),.72)*(core*1.3+exp(-d*d*.075)*.62)*hot; c=1.-exp(-c*1.5); o=vec4(c,max(c.r,max(c.g,c.b)));
}`;

interface Shape { vao: WebGLVertexArrayObject; count: number }
export interface Mind { box: HTMLElement; kind: 0 | 1; turn: [number, number]; spin: number; scale: number; lift: [number, number, number]; cold: [number, number, number]; hot: [number, number, number] }

export class Minds {
  private gl: WebGL2RenderingContext; private p: WebGLProgram; private shapes: Shape[] = []; time = 12;
  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" }); if (!gl) throw new Error("no webgl2");
    const info = gl.getExtension("WEBGL_debug_renderer_info"); if (info && /swiftshader|llvmpipe|basic render/i.test(String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))) throw new Error("drawn by the processor");
    this.gl = gl; const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(String(gl.getProgramInfoLog(p))); this.p = p;
  }
  async load(urls: string[]) { this.shapes = await Promise.all(urls.map(async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(url); return this.shape(await r.arrayBuffer()); })); }
  private shape(data: ArrayBuffer): Shape {
    const gl = this.gl, head = new Uint16Array(data, 0, 1)[0], counts = new Uint16Array(data, 2, head), start = Math.ceil((2 + head * 2) / 4) * 4, view = new DataView(data, start);
    const total = counts.reduce((n, c) => n + c - 1, 0), out = new Float32Array(total * 12); let at = 0, k = 0;
    const point = (i: number) => [0, 2, 4].map((o) => (view.getInt16(i * 10 + o, true) / 32767) * 1.3).concat([6, 7, 8].map((o) => view.getInt8(i * 10 + o) / 127));
    counts.forEach((count, line) => {
      let arc = 0, a = point(at); const seed = (line * 0.61803) % 1;
      for (let i = 1; i < count; i++) { const b = point(at + i), l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); out.set([a[0], a[1], a[2], b[0], b[1], b[2], a[3], a[4], a[5], arc, arc + l, seed], k); k += 12; arc += l; a = b; }
      at += count;
    });
    const vao = gl.createVertexArray()!; gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, out, gl.STATIC_DRAW);
    for (let i = 0; i < 4; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 48, i * 12); gl.vertexAttribDivisor(i, 1); }
    gl.bindVertexArray(null); return { vao, count: total };
  }
  draw(minds: Mind[], ratio: number) {
    const { gl, p, canvas } = this, frame = canvas.getBoundingClientRect(), w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.useProgram(p);
    const u = (n: string) => gl.getUniformLocation(p, n);
    minds.forEach((m, i) => {
      const shape = this.shapes[i]; if (!shape) return; const b = m.box.getBoundingClientRect(), x = Math.round((b.left - frame.left) * ratio), y = Math.round((frame.bottom - b.bottom) * ratio), bw = Math.round(b.width * ratio), bh = Math.round(b.height * ratio);
      gl.viewport(x, y, bw, bh); gl.scissor(x, y, bw, bh); gl.uniform2f(u("uView"), bw / 2, bh / 2); gl.uniform2f(u("uTurn"), m.turn[0], m.turn[1]); gl.uniform1f(u("uScale"), Math.min(bw / 2.35, bh / 1.95) * m.scale);
      gl.uniform1f(u("uPx"), Math.max(0.8, ratio) * (bw / ratio < 260 ? 0.72 : 1)); gl.uniform1f(u("uTime"), this.time); gl.uniform1f(u("uKind"), m.kind); gl.uniform3fv(u("uLift"), m.lift); gl.uniform3fv(u("uCold"), m.cold); gl.uniform3fv(u("uHot"), m.hot);
      gl.bindVertexArray(shape.vao); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, shape.count);
    });
    gl.bindVertexArray(null);
  }
  destroy() { this.gl.getExtension("WEBGL_lose_context")?.loseContext(); }
}
