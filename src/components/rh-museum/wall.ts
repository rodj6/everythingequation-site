/**
 * THE WALL: granite that is really lit.
 *
 * One canvas lies behind every museum page. It draws the wall from a baked
 * tile of real surface directions (public/shadow/v1/museum/granite.webp), the
 * room's carved relief, and the plaques, frames and doorways of the page,
 * whose places are read from the page itself. Lamps over the exhibits light it, and one more
 * lamp follows the visitor. So the carving, the bevels and every cast shadow
 * answer to where the light is.
 *
 * It draws only when something changes (a pointer, a scroll, a new layout),
 * covers a little more than the window, and scrolls with the page, so stone
 * and text never slide against each other. Without WebGL the still granite in
 * museum.css is the wall.
 */
const PATH = "/shadow/v1/museum/";
const MARGIN = 220, MAX = 22, SPOTS = 5, SEAMS = 6;

const VS = `#version 300 es
void main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1); gl_Position = vec4(p * 2. - 1., 0., 1.); }`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D uStone, uRelief; uniform vec2 uSize; uniform float uScale, uTop, uFloor; uniform vec4 uReliefBox; uniform float uReliefOn;
uniform vec4 uLamp; uniform vec3 uTint; uniform int uN, uS; uniform vec4 uBox[${MAX}]; uniform vec4 uKind[${MAX}]; uniform vec4 uSpot[${SPOTS}]; uniform float uSeam[${SEAMS}];
out vec4 o;
const vec3 BRASS = vec3(1., .66, .29), WARM = vec3(1., .76, .5);
float box(vec2 p, vec4 b, float r){ vec2 q = abs(p - b.xy) - b.zw + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
vec2 away(vec2 p, vec4 b, float r){ vec2 q = abs(p - b.xy) - b.zw + r; vec2 g = max(q.x, q.y) > 0. ? normalize(max(q, 0.) + 1e-4) : (q.x > q.y ? vec2(1., 0.) : vec2(0., 1.)); return g * sign(p - b.xy); }
vec3 light(vec3 n, vec3 a, float gloss, vec3 l, vec3 c, float r){
  float d = length(l); l /= d; float f = 1. / (1. + d * d / (r * r)); f *= f; vec3 h = normalize(l + vec3(0., 0., 1.));
  return c * f * (a * max(dot(n, l), 0.) + mix(vec3(1.), a * 1.3, .6) * pow(max(dot(n, h), 0.), mix(18., 46., gloss)) * gloss);
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y) / uScale; p.y += uTop;
  vec2 q = p; float floorOn = 0., depth = 0.;
  if (p.y > uFloor) { depth = p.y - uFloor; floorOn = 1.; q = vec2((p.x - uSize.x / uScale * .5) * 260. / (depth + 130.), 52000. / (depth + 130.)); }
  vec3 s = texture(uStone, q / 660.).rgb, s2 = textureLod(uStone, q.yx / 2350. + .37, 4.).rgb;
  vec2 n = (s.xy * 2. - 1.) * .8 + (s2.xy * 2. - 1.) * .9; float alb = .54 + s.z * .28;
  vec3 base = vec3(.52, .515, .56) * alb, extra = vec3(0.); float gloss = .10, cap = 9., metal = 0., edge = 0.;
  if (floorOn > .5) { n *= .10; gloss = .75; vec2 t = abs(fract(q / 210. + vec2(.5, 0.)) - .5); float joint = smoothstep(.012, .0, .5 - max(t.x, t.y)); base *= .42 + .16 * mod(floor(q.x / 210. + .5) + floor(q.y / 210.), 2.); base *= 1. - joint * .7; }
  // the room's carving, with its brass and its one cyan light
  if (uReliefOn > 0.) { vec2 r = (p - uReliefBox.xy) / uReliefBox.zw; if (r.x > 0. && r.y > 0. && r.x < 1. && r.y < 1.) {
    vec4 t = texture(uRelief, r); float e = min(min(r.x, 1. - r.x), min(r.y, 1. - r.y)); e = smoothstep(0., .22, e); n = n * mix(1., .8, e) + (t.xy * 2. - 1.) * 1.7; cap = mix(cap, 2.2, e); metal = smoothstep(.2, .75, t.z); base = mix(base, BRASS * .8, metal); gloss = mix(gloss, 1., metal);
    float c = smoothstep(.1, .8, t.w); extra += vec3(.10, .72, .95) * c * 1.25; base *= 1. - c; } }
  // brass strips where one room ends and the next begins
  for (int i = 0; i < ${SEAMS}; i++) { float d = abs(p.y - uSeam[i]); if (d < 9.) { if (d < 1.6) { metal = 1.; base = BRASS * .5; gloss = 1.; n *= .25; } else { n.y += sign(p.y - uSeam[i]) * smoothstep(9., 4., d) * .55; } } }
  float lampShade = 1., keyShade = 1.; vec2 toLamp = uLamp.xy - p;
  for (int i = 0; i < uN; i++) {
    vec4 b = uBox[i]; vec4 k = uKind[i]; if (k.x == 1.) b.zw += 13.; if (k.x == 2.) b.zw += 18.;
    float d = box(p, b, k.w); if (d > 150.) continue;
    float up = (k.x == 3. ? 0. : (k.x == 1. ? 24. : 13.) + k.y * 24.);
    if (d > 0. && up > 0. && floorOn < .5) {
      lampShade *= 1. - .92 * smoothstep(up * .75, -up * .5, box(p + toLamp * up / uLamp.z, b, k.w));
      keyShade *= 1. - .85 * smoothstep(up * .95, -up * .55, box(p + vec2(-.42, -1.25) * up, b, k.w));
      if (k.x == 2.) extra += vec3(1., .60, .26) * exp(-d / (40. + 22. * k.y)) * smoothstep(148., 60., d) * (.10 + .20 * k.y) * k.z;
    } else if (d <= 0.) {
      vec2 g = away(p, b, k.w); metal = 0.;
      if (k.x == 0.) { float e = smoothstep(-7., -1., d); n = n * .10 + g * e * 1.5; base = mix(vec3(.17, .17, .20), vec3(.27, .205, .15), k.z) * (.72 + .4 * s.z); gloss = .42 + e * .5; cap = 15. - e * 13.; edge = smoothstep(-5.5, -2., d); float ln = smoothstep(1.6, .4, abs(d + 11.)); base = mix(base, BRASS * .42, ln * (.75 + .25 * k.y)); metal = ln; gloss += ln * .5; }
      else if (k.x == 1.) { float t = clamp(-d / 13., 0., 1.); n = n * .06 + g * cos(t * 9.42) * .95; base = BRASS * .34; gloss = 1.; metal = 1.; if (t >= 1.) { base = vec3(0.); gloss = 0.; } }
      else if (k.x == 2.) { float t = clamp(-d / 18., 0., 1.); n = n * .4 + g * cos(t * 6.283) * .9; base *= 1.15; gloss = .3; cap = 7.; if (t >= 1.) { base = vec3(0.); gloss = 0.; } }
      else { float e = smoothstep(-5., 0., d); n = n * .5 - g * e * 1.1; base *= .62; keyShade *= mix(1., .35, smoothstep(9., 0., p.y - b.y + b.w)); }
      lampShade = 1.; if (k.x != 3.) keyShade = 1.;
    }
    if (floorOn > .5 && k.x == 2.) { vec2 m = vec2(p.x + (s.x - .5) * 26., uFloor - depth * 1.25 + (s.y - .5) * 30.); extra += vec3(1., .62, .30) * smoothstep(26. + depth * .3, -30., box(m, b, k.w)) * (.10 + .16 * k.y) * k.z * exp(-depth / 150.) * smoothstep(300., 60., depth); }
  }
  vec3 N = normalize(vec3(n, 1.));
  vec3 c = base * vec3(.026, .032, .050) * (.55 + .45 * N.z - .5 * N.y);
  c += base * vec3(1., .86, .70) * uTint * (.05 + .10 * metal + .85 * edge) * max(dot(N, vec3(-.50, -.72, .48)), 0.);
  for (int i = 0; i < uS; i++) { vec4 l = uSpot[i]; c += light(N, base, gloss, vec3(l.xy - p, 120.), WARM * uTint * l.w, l.z) * keyShade; }
  c += light(N, base, gloss, vec3(toLamp, uLamp.z), vec3(1., .82, .60) * uLamp.w, 390.) * lampShade;
  float L = dot(c, vec3(.3, .55, .15)); c /= 1. + L * mix(cap, 1.6, metal); c += extra;
  c = pow(1. - exp(-c * 1.35), vec3(1. / 2.2)); c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  o = vec4(c, 1.);
}`;

/** What stands on the wall. 0 slab, 1 framed exhibit, 2 doorway, 3 cut into the stone. */
const THINGS: Array<[string, number]> = [
  [".rhm-plaque, .rhm-room, .rhm-route a, .rhm-onepage > li, .rhm-axiom-card, .rhm-scope > article, .rhm-moves > li, .rhm-version-band > div", 0],
  [".rhm-stage, .rhm-figure, .rhm-film-frame, .rhm-portrait", 1], [".rhm-pager a", 2], [".rhm-precise, .rhm-statement-card, .rhm-cancel, .rhm-axiom-credit, .rhm-part-note", 3],
];
interface Thing { el: HTMLElement; kind: number; x: number; y: number; w: number; h: number; lift: number; aim: number; warm: number }

async function panels(name: string, count: number) {
  const blob = await (await fetch(`${PATH}${name}.webp`)).blob(), image = await createImageBitmap(blob, { colorSpaceConversion: "none" });
  const size = image.height, canvas = document.createElement("canvas"); canvas.width = image.width; canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!; ctx.drawImage(image, 0, 0); image.close();
  const from = ctx.getImageData(0, 0, canvas.width, size).data, to = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) for (let k = 0; k < 4; k++) to[(y * size + x) * 4 + k] = k < count ? from[(y * canvas.width + k * size + x) * 4] : 255;
  return { size, data: to };
}

export function lightWall(root: HTMLElement, host: HTMLElement): (() => void) | null {
  const canvas = document.createElement("canvas"), gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const lose = () => gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (info && /swiftshader|llvmpipe|basic render/i.test(String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)))) { lose(); return null; }
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]] as const) { const shader = gl.createShader(type)!; gl.shaderSource(shader, source); gl.compileShader(shader); gl.attachShader(program, shader); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { if (process.env.NODE_ENV !== "production") console.info("The wall stays still:", (gl.getAttachedShaders(program) ?? []).map((s) => gl.getShaderInfoLog(s)).join("\n")); lose(); return null; }
  gl.useProgram(program); gl.bindVertexArray(gl.createVertexArray());
  const at = new Map<string, WebGLUniformLocation | null>(), u = (name: string) => { if (!at.has(name)) at.set(name, gl.getUniformLocation(program, name)); return at.get(name)!; };
  gl.uniform1i(u("uStone"), 0); gl.uniform1i(u("uRelief"), 1);

  const still = window.matchMedia("(prefers-reduced-motion: reduce)"), mouse = window.matchMedia("(hover: hover)").matches;
  let things: Thing[] = [], spots: Array<{ x: number; y: number; r: number; p: number }> = [], seams: number[] = [], floor = 1e7, relief: [number, number, number, number] | null = null;
  let carved = "", carvedReady = false, ready = false, gone = false, dirty = true, raf = 0, quality = mouse ? 0.8 : 0.9, slow = 0, last = 0, top = -1e6, width = 0, height = 0;
  const lamp = { x: -1, y: -1, tx: -1, ty: -1, w: 0, aim: 1 }; let over: Thing | null = null, tint: [number, number, number] = [1, 1, 1];

  const texture = (unit: number, t: { size: number; data: Uint8Array }, repeat: boolean) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, t.size, t.size, 0, gl.RGBA, gl.UNSIGNED_BYTE, t.data); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const wrap = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
  };

  /** Read from the page where everything stands. */
  const survey = () => {
    dirty = false; const o = root.getBoundingClientRect(), old = new Map(things.map((t) => [t.el, t])); things = []; spots = []; floor = 1e7;
    const place = (el: Element) => { const b = el.getBoundingClientRect(); return { x: b.left - o.left, y: b.top - o.top, w: b.width, h: b.height }; };
    for (const [selector, kind] of THINGS) for (const el of root.querySelectorAll<HTMLElement>(selector)) {
      if (el.parentElement?.closest(".rhm-stage, .rhm-figure, .rhm-table-scroll")) continue;
      const b = place(el); if (b.w < 8 || b.h < 8) continue; const was = old.get(el);
      things.push({ el, kind, ...b, lift: was?.lift ?? 0, aim: was?.aim ?? 0, warm: el.matches(".is-heart, [rel=next]") ? 1 : el.matches(".rhm-pager a") ? 0.55 : 0 });
      if (kind === 1 && b.w > 260) spots.push({ x: b.x + b.w * 0.5, y: b.y - 64, r: Math.max(210, Math.min(430, b.w * 0.42)), p: 0.62 });
    }
    for (const el of root.querySelectorAll(".rhm-section-head, .rhm-station-head, .rhm-pillar-head, .rhm-entrance-copy")) { const b = place(el); if (b.w) spots.push({ x: b.x + Math.min(b.w, 520) * 0.4, y: b.y - 70, r: 330, p: 0.34 }); }
    const carving = root.querySelector<HTMLElement>(".rhm-relief"); relief = null;
    if (carving) {
      const b = place(carving); relief = [b.x, b.y, b.w, b.h]; spots.unshift({ x: b.x - b.w * 0.04, y: b.y - b.h * 0.02, r: b.w * 0.86, p: 0.95 });
      const name = carving.dataset.relief ?? ""; if (name !== carved) { carved = name; carvedReady = false; panels(name, 4).then((t) => { if (gone || carved !== name) return; texture(1, t, false); carvedReady = true; ask(); }, () => undefined); }
    }
    seams = [...root.querySelectorAll(".rhm-section, .rhm-exhibit-foot, .rhm-pillar")].map((el) => place(el).y).filter((y) => y > 40);
    const pager = root.querySelector(".rhm-pager"); if (pager) { const b = place(pager); floor = b.y + b.h + 18; }
    tint = root.querySelector(".rhm-openai") ? [0.88, 0.86, 1.22] : root.querySelector(".rhm-axiom") ? [0.86, 1.06, 0.98] : [1, 1, 1];
  };

  const draw = (now: number) => {
    raf = 0; if (gone || !ready || document.hidden) return; if (dirty) survey();
    const dt = Math.min(0.05, (now - last) / 1000), gap = now - last; last = now;
    if (gap < 120) { slow = gap > 24 ? slow + 1 : Math.max(0, slow - 0.4); if (slow > 14 && quality > 0.45) { quality *= 0.84; slow = 0; } }
    const o = root.getBoundingClientRect(), seen = -o.top, view = window.innerHeight, want = Math.max(0, Math.min(Math.max(0, root.scrollHeight - view), seen));
    const w = root.clientWidth, h = view + 2 * MARGIN;
    if (Math.abs(top - (want - MARGIN)) > MARGIN * 0.55 || w !== width || h !== height) { top = want - MARGIN; width = w; height = h; canvas.style.cssText = `position:absolute;left:0;top:${top}px;width:${w}px;height:${h}px`; }
    const scale = quality, W = Math.round(width * scale), H = Math.round(height * scale); if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    // The visitor's lamp. On a touch screen it hangs in the window and swings a little as the page moves, so shadows turn while you scroll.
    if (lamp.tx < 0 || !mouse || still.matches) { lamp.tx = width * (0.5 + 0.34 * Math.sin(seen / 520)); lamp.ty = view * 0.3; }
    if (lamp.x < 0) { lamp.x = lamp.tx; lamp.y = lamp.ty; }
    const k = still.matches ? 1 : 1 - Math.exp(-dt * 9); lamp.x += (lamp.tx - lamp.x) * k; lamp.y += (lamp.ty - lamp.y) * k; lamp.w += (lamp.aim - lamp.w) * k;
    let moving = Math.abs(lamp.tx - lamp.x) + Math.abs(lamp.ty - lamp.y) > 0.6 || Math.abs(lamp.aim - lamp.w) > 0.01;
    const middle = seen + view / 2, near = things.filter((t) => t.y < top + height && t.y + t.h > top).sort((a, b) => Math.abs(a.y + a.h / 2 - middle) - Math.abs(b.y + b.h / 2 - middle)).slice(0, MAX);
    const boxes = new Float32Array(MAX * 4), kinds = new Float32Array(MAX * 4);
    near.forEach((t, i) => { t.lift += (t.aim - t.lift) * (still.matches ? 1 : 1 - Math.exp(-dt * 11)); if (Math.abs(t.aim - t.lift) > 0.01) moving = true; boxes.set([t.x + t.w / 2, t.y + t.h / 2, t.w / 2, t.h / 2], i * 4); kinds.set([t.kind, t.lift, t.warm, t.kind === 2 ? 30 : t.kind === 1 ? 18 : 5], i * 4); });
    const lit = spots.filter((s) => s.y > top - 500 && s.y < top + height + 200).sort((a, b) => Math.abs(a.y - middle + 100) - Math.abs(b.y - middle + 100)).slice(0, SPOTS), light = new Float32Array(SPOTS * 4); lit.forEach((s, i) => light.set([s.x, s.y, s.r, s.p], i * 4));
    const lines = new Float32Array(SEAMS).fill(-1e4); seams.filter((y) => y > top && y < top + height).slice(0, SEAMS).forEach((y, i) => { lines[i] = y; });
    gl.viewport(0, 0, W, H); gl.uniform2f(u("uSize"), W, H); gl.uniform1f(u("uScale"), scale); gl.uniform1f(u("uTop"), top); gl.uniform1f(u("uFloor"), floor);
    gl.uniform1f(u("uReliefOn"), relief && carvedReady ? 1 : 0); if (relief) gl.uniform4f(u("uReliefBox"), ...relief);
    gl.uniform4f(u("uLamp"), lamp.x, lamp.y + seen, 185, lamp.w * 0.42); gl.uniform3f(u("uTint"), ...tint);
    gl.uniform1i(u("uN"), near.length); gl.uniform4fv(u("uBox"), boxes); gl.uniform4fv(u("uKind"), kinds); gl.uniform1i(u("uS"), lit.length); gl.uniform4fv(u("uSpot"), light); gl.uniform1fv(u("uSeam"), lines);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (moving) ask();
  };
  const ask = () => { if (!raf && !gone) { raf = requestAnimationFrame(draw); } };
  const again = () => { dirty = true; ask(); };

  const move = (event: PointerEvent) => {
    if (still.matches || event.pointerType === "touch") return;
    const o = root.getBoundingClientRect(); lamp.tx = event.clientX - o.left; lamp.ty = event.clientY; lamp.aim = 1;
    const target = event.target as Element, el = target.closest?.("a, .rhm-stage, .rhm-figure, .rhm-plaque"); const next = things.find((t) => t.el === el) ?? null;
    if (next !== over) { if (over) over.aim = 0; over = next; if (next) next.aim = 1; }
    const name = root.querySelector<HTMLElement>("h1"); if (name) { const b = name.getBoundingClientRect(); if (b.bottom > 0) { name.style.setProperty("--lx", `${Math.round(event.clientX - b.left)}px`); name.style.setProperty("--ly", `${Math.round(event.clientY - b.top)}px`); } }
    const face = target.closest?.<HTMLElement>(".rhm-btn, .rhm-seg button, .rhm-pager a, .rhm-status"); if (face) { const b = face.getBoundingClientRect(); face.style.setProperty("--mx", `${Math.round(event.clientX - b.left)}px`); face.style.setProperty("--my", `${Math.round(event.clientY - b.top)}px`); }
    ask();
  };
  const focus = (event: Event) => { const t = things.find((x) => x.el === event.target); if (t) { t.aim = event.type === "focusin" ? 1 : 0; ask(); } };
  const lost = (event: Event) => { event.preventDefault(); gone = true; root.classList.remove("has-wall"); canvas.remove(); };
  const size = new ResizeObserver(again), change = new MutationObserver(again);
  void panels("granite", 3).then((t) => {
    if (gone) return; texture(0, t, true); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([128, 128, 0, 0]));
    ready = true; survey(); draw(performance.now()); host.append(canvas); root.classList.add("has-wall");
  }, () => undefined);
  size.observe(root); change.observe(root, { childList: true, subtree: false });
  window.addEventListener("scroll", ask, { passive: true }); window.addEventListener("resize", again); window.addEventListener("pointermove", move, { passive: true }); document.addEventListener("visibilitychange", ask);
  root.addEventListener("focusin", focus); root.addEventListener("focusout", focus); root.addEventListener("load", again, true); canvas.addEventListener("webglcontextlost", lost); document.fonts?.ready.then(again);
  return () => {
    gone = true; cancelAnimationFrame(raf); size.disconnect(); change.disconnect(); window.removeEventListener("scroll", ask); window.removeEventListener("resize", again); window.removeEventListener("pointermove", move); document.removeEventListener("visibilitychange", ask);
    root.removeEventListener("focusin", focus); root.removeEventListener("focusout", focus); root.removeEventListener("load", again, true); root.classList.remove("has-wall"); canvas.removeEventListener("webglcontextlost", lost); lose(); canvas.remove();
  };
}
