/**
 * THE DIRECTOR: one canvas for the whole site.
 *
 * Any part of a page may ask to hold the plate (the head of a section, the
 * open menu, the homepage list). The most recent holder gets the one canvas;
 * when it lets go, the canvas goes back to the holder before it. Because the
 * canvas, the thread and the light carry over, going to another page or
 * pointing at another entry really turns the same object.
 *
 * The visitor is the lamp: the pointer, a finger, or scrolling moves the light.
 * Nothing runs when the plate is off screen or the tab is hidden. With reduced
 * motion the plate is drawn once for the page and then left alone.
 */
import type { ShadowEngine } from "./engine";
import { sections, worlds, type WorldName } from "./worlds";

/** view: how far round the thread is seen from; gone: how much of a work has been read (0 for none). */
interface Holder { host: HTMLElement; world: WorldName; view: [number, number]; gone: number }
const holders: Holder[] = [];
let engine: ShadowEngine | null = null, starting = false, failed = false, canvas: HTMLCanvasElement | null = null;
let raf = 0, last = 0, onScreen = false, born = 0, quality = 1, slow = 0, frames = 0;
let watch: IntersectionObserver | null = null, sizer: ResizeObserver | null = null;
const aim: { x: number; y: number; at: number } = { x: 0, y: 0, at: -1e9 };
let landed = 0;
const drag = { on: false, x: 0, y: 0, tx: 0, ty: 0, near: 0 };

const top = () => holders[holders.length - 1];

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Can this device draw the live plate? The still is complete without it. */
function able() {
  if (failed || typeof window === "undefined") return false;
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return !nav.connection?.saveData && (nav.deviceMemory ?? 8) >= 2;
}

async function start() {
  if (engine || starting || !able()) return;
  starting = true;
  try {
    const holder = top(); if (!holder) return;
    const probe = document.createElement("canvas").getContext("webgl2"); if (!probe) throw new Error("no webgl2");
    const info = probe.getExtension("WEBGL_debug_renderer_info"), name = info ? String(probe.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    probe.getExtension("WEBGL_lose_context")?.loseContext();
    if (/swiftshader|llvmpipe|basic render/i.test(name)) throw new Error("drawn by the processor");
    const { ShadowEngine: Engine } = await import("./engine");
    canvas = document.createElement("canvas"); canvas.className = "plate-canvas";
    const made = new Engine(canvas, worlds[(top() ?? holder).world]);
    canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); stop(); failed = true; canvas?.remove(); engine = null; for (const h of holders) h.host.classList.remove("is-live"); });
    await made.load(worlds[(top() ?? holder).world].plate);
    engine = made; engine.face(worlds[(top() ?? holder).world]); engine.turn = 1; engine.plateMix = 1; born = performance.now();
    settle();
  } catch (error) { failed = true; if (process.env.NODE_ENV !== "production") console.info("The plate stays still:", error); } finally { starting = false; }
}

/** Put the canvas where it is wanted now, and turn toward that section. */
function settle() {
  const holder = top();
  if (!holder) { stop(); return; }
  if (!engine || !canvas) return;
  const world = worlds[holder.world];
  if (canvas.parentElement !== holder.host) {
    for (const h of holders) h.host.classList.toggle("is-live", h === holder);
    holder.host.appendChild(canvas);
    watch?.disconnect(); watch = new IntersectionObserver(look, { rootMargin: "40px" }); watch.observe(holder.host);
    sizer?.disconnect(); sizer = new ResizeObserver(fit); sizer.observe(holder.host); fit();
  }
  if (engine.to !== world) { engine.face(world); if (performance.now() < landed) { engine.turn = 1; landed = 0; } }
  look();
  void engine.load(world.plate).then(go, () => undefined);
  go();
}
/** Is the plate in the window? Measured, because an opening menu is clipped while it opens and an observer would call that hidden. */
function look() {
  const box = top()?.host.getBoundingClientRect();
  onScreen = !!box && box.width > 0 && box.bottom > -40 && box.top < window.innerHeight + 40; if (onScreen) go();
}
function fit() {
  const holder = top(); if (!holder || !engine) return;
  engine.resize(holder.host.clientWidth * Math.min(window.devicePixelRatio || 1, 1.6) * quality);
  if (engine.ready()) engine.draw();
}
/** The next shadow is on the plate already (it was pressed on a card), so the thread need not turn to it. */
export function already() { landed = performance.now() + 5000; }
const rest: [number, number] = [0, 0];
/** Where the thread is being looked at from: the work's own angle, and the chapter's. */
function angle(holder: Holder): [number, number] { const v = worlds[holder.world].view ?? rest; return [v[0] + holder.view[0], v[1] + holder.view[1]]; }
/** One finished picture, for visitors who asked for no motion. */
function once() {
  const holder = top(); if (!engine || !holder || !engine.ready()) return;
  const w = engine.to; engine.turn = 1; engine.dress(0); engine.plateMix = 1;
  engine.state = { gone: holder.gone, lamp: [...w.lamp], near: 0, sway: angle(holder), reveal: 1, power: 1 }; engine.draw();
}
function go() { if (engine && calm()) { once(); return; } if (!raf && engine && onScreen && !document.hidden && able()) { last = performance.now(); raf = requestAnimationFrame(frame); } }
function stop() { cancelAnimationFrame(raf); raf = 0; }

function frame(now: number) {
  raf = 0; const holder = top();
  if (!engine || !holder || !onScreen || document.hidden || !able() || calm()) return;
  const gap = now - last, dt = Math.min(0.05, gap / 1000); last = now;
  // Keep it smooth: if this machine cannot hold the pace, draw fewer pixels.
  if (gap < 250) { frames++; if (gap > 22) slow++; if (frames >= 50) { if (slow > 22 && quality > 0.5) { quality *= 0.82; fit(); } frames = slow = 0; } }
  const s = engine.state, w = engine.to, t = (now - born) / 1000;
  engine.turn = Math.min(1, engine.turn + dt / 1.5); engine.dress(dt / 1.1);
  const box = holder.host.getBoundingClientRect(), age = (now - aim.at) / 1000, sunk = Math.max(0, Math.min(1, -box.top / Math.max(1, box.height)));
  // The lamp drifts a little by itself, comes to the pointer when there is one, and sinks as the page is read.
  const px = Math.max(-1.5, Math.min(1.5, ((aim.x - box.left) / box.width) * 2 - 1)), py = Math.max(-1.5, Math.min(1.5, 1 - ((aim.y - box.top) / box.height) * 2));
  const hold = Math.max(0, 1 - Math.max(0, age - 2.5) / 3), sweep = Math.exp(-t / 1.5) * Math.sin(t * 1.9) * 0.9;
  const gx = (w.lamp[0] + Math.sin(t * 0.31) * 0.16 + sweep) * (1 - hold) + px * hold, gy = (w.lamp[1] + Math.cos(t * 0.23) * 0.12) * (1 - hold) + py * hold - sunk * 1.6;
  const k = 1 - Math.exp(-dt * 5); s.lamp[0] += (gx - s.lamp[0]) * k; s.lamp[1] += (gy - s.lamp[1]) * k;
  const v = angle(holder), idle = drag.on ? 0 : 0.05; if (!drag.on) { const back = 1 - Math.exp(-dt * 2.6); drag.tx -= drag.tx * back; drag.ty -= drag.ty * back; }
  const j = 1 - Math.exp(-dt * 9); s.sway[0] += (v[0] + drag.tx + Math.sin(t * 0.42) * idle - s.sway[0]) * j; s.sway[1] += (v[1] + drag.ty + Math.cos(t * 0.35) * idle * 0.7 - s.sway[1]) * j; s.gone += (holder.gone - s.gone) * (1 - Math.exp(-dt * 1.8));
  s.near += ((drag.on ? 0.55 : 0) - s.near) * (1 - Math.exp(-dt * 4));
  engine.draw(); raf = requestAnimationFrame(frame);
}

if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") Object.assign(window, { __plate: () => ({ holders: holders.map((h) => h.world), to: engine?.to.id, from: engine?.from.id, turn: engine?.turn, mix: engine?.plateMix, onScreen, raf }),
  /** Used once, by hand, to make the still pictures in public/shadow/v1. */
  __bake: async (name: WorldName, size: number) => { if (!engine || !canvas) return ""; stop(); const w = worlds[name]; await engine.load(w.plate); engine.face(w); engine.turn = 1; engine.dress(0); engine.plateMix = 1; engine.resize(size); engine.state = { gone: 0, lamp: [...w.lamp], near: 0, sway: [...(w.view ?? rest)], reveal: 1, power: 1 }; engine.draw(); return canvas.toDataURL("image/png"); } });
/**
 * One object, and every section is its shadow. Whoever takes hold of the
 * thread and keeps turning finds out: past a quarter turn the next section's
 * shadow falls on the plate, then the next. Let go, and it comes home.
 */
const ring = Object.keys(sections) as (keyof typeof sections)[];
let away = 0, back = 0;
function wander(turned: number) {
  const holder = top(); if (!engine || !holder || calm()) return;
  const step = Math.trunc(turned / 1.25); if (step === away || engine.turn < 0.6) return;
  clearTimeout(back); away = step; if (!step) { settle(); return; }
  const at = Math.max(0, ring.indexOf(holder.world as (typeof ring)[number])), next = worlds[ring[(((at + step) % ring.length) + ring.length) % ring.length]];
  if (next !== engine.to) { engine.face(next); void engine.load(next.plate).then(go, () => undefined); }
}
function home() { away = 0; settle(); }
let listening = false;
function listen() {
  if (listening) return; listening = true;
  const move = (event: PointerEvent) => {
    aim.x = event.clientX; aim.y = event.clientY; aim.at = performance.now();
    if (drag.on) { wander((event.clientX - drag.x) / 240); drag.tx = Math.max(-1.1, Math.min(1.1, (event.clientX - drag.x) / 240)); drag.ty = Math.max(-0.8, Math.min(0.8, (event.clientY - drag.y) / 300)); }
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("pointerdown", (event) => {
    const holder = top(); if (!holder || !engine || event.button) return; move(event);
    const target = event.target as Element; if (target.closest("a,button,input,select,textarea,summary,label,p,h1,h2,h3,li,dd,dt,span,[tabindex]")) return;
    const b = holder.host.getBoundingClientRect(); if (Math.hypot((event.clientX - b.left) / b.width - 0.5, (event.clientY - b.top) / b.height - 0.5) > 0.42) return;
    drag.on = true; drag.x = event.clientX - drag.tx * 240; drag.y = event.clientY - drag.ty * 300; if (event.pointerType === "mouse") event.preventDefault();
  });
  const up = () => { drag.on = false; if (away) { clearTimeout(back); back = window.setTimeout(home, 2600); } }; window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); window.addEventListener("blur", up);
  document.addEventListener("visibilitychange", go);
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", (event) => { if (event.matches) { stop(); once(); } else { void start(); settle(); } });
}

/** Hold the plate. Returns the way to let it go. */
export function hold(host: HTMLElement, world: WorldName, view: [number, number] = rest, gone = 0) {
  const holder: Holder = { host, world, view, gone }; holders.push(holder); listen();
  if (engine) settle();
  else {
    const begin = () => { if (holders.length) void start(); };
    const soon = () => (typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 300));
    if (document.readyState === "complete") soon(); else window.addEventListener("load", soon, { once: true });
  }
  return {
    face(next: WorldName) { if (holder.world === next) return; holder.world = next; if (top() === holder) settle(); },
    from(next: [number, number], read = 0) { holder.view = next; holder.gone = read; if (top() === holder) go(); },
    release() { const i = holders.indexOf(holder); if (i >= 0) holders.splice(i, 1); host.classList.remove("is-live"); settle(); },
  };
}
