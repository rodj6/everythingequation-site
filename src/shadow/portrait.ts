/**
 * How the portrait hologram behaves on the page (the picture itself is in
 * hologram.ts, which is fetched only when the visitor comes near it).
 *
 * It swings into view as its light comes up, turns toward the pointer, sways a
 * little when left alone, and can be tilted by hand or by finger. A phone that
 * offers its tilt without asking may be tilted too, as the old cards were.
 * Nothing runs while it is out of sight or the tab is hidden. With reduced
 * motion it stands still, and moves only if the visitor drags it. Where the
 * live picture cannot be drawn, the still one is simply left in place.
 */
import type { Hologram } from "./hologram";

/** Steps down for a slower device: canvas sharpness, sharpness of the head, share of the hairs. */
const STEPS: readonly (readonly [number, number, number])[] = [[1, 1, 1], [1, 0.86, 0.8], [0.86, 0.9, 0.7], [0.72, 0.9, 0.55]];
const REST = { yaw: -0.1, pitch: 0.03 };

export function portrait(el: HTMLElement): () => void {
  const over = new AbortController(), { signal } = over, quiet = { signal, passive: true } as const;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)"), touch = window.matchMedia("(hover: none)").matches;

  // The page's lamp hangs in the same column. It is drawn up as the portrait arrives, and hangs below it as it leaves.
  const hang = document.querySelector<HTMLElement>(".lamp-hang"); let queued = 0;
  const clear = () => { hang?.style.removeProperty("--lamp-y"); hang?.style.removeProperty("--lamp-o"); };
  const lift = () => {
    queued = 0; if (!hang) return; if (window.innerWidth < 1024) { clear(); return; }
    const b = el.getBoundingClientRect(), h = hang.getBoundingClientRect(), moved = parseFloat(hang.style.getPropertyValue("--lamp-y")) || 0, tall = window.innerHeight;
    const above = (b.top + b.bottom) / 2 > tall * 0.5, y = above ? Math.min(0, b.top - 20 - (h.bottom - moved)) : Math.max(0, b.bottom + 70 - (h.top - moved));
    hang.style.setProperty("--lamp-y", `${y.toFixed(1)}px`); hang.style.setProperty("--lamp-o", Math.max(0, 1 - Math.abs(y) / (tall * (above ? 0.75 : 0.55))).toFixed(3));
  };
  const queue = () => { queued ||= requestAnimationFrame(lift); };
  window.addEventListener("scroll", queue, quiet); window.addEventListener("resize", queue, quiet); lift();

  let live: Hologram | null = null, asked = false, seen = false, raf = 0, last = 0, light = 0;
  let yaw = 0.62, pitch = 0.05, vYaw = 0, vPitch = 0, px = 0, py = 0, moved = -1e9, follow = 0;
  let drag: { x: number; y: number; yaw: number; pitch: number } | null = null, toYaw = 0, toPitch = 0;
  let step = 0, late = 0, frames = 0, since = 0;
  const settled = () => still.matches && !drag && Math.abs(yaw - REST.yaw) < 0.002;

  function frame(now: number) {
    raf = 0; if (!live || !seen || document.hidden) return;
    const dt = Math.min(0.05, (now - (last || now - 16)) / 1000), s = now / 1000; last = now;
    if (still.matches && !drag) {
      if (light === 0) yaw = REST.yaw; // the first picture is already the resting one
      yaw += (REST.yaw - yaw) * Math.min(1, dt * 6); if (Math.abs(yaw - REST.yaw) < 0.002) yaw = REST.yaw; pitch = REST.pitch; light = 1;
    } else {
      light = Math.min(1, light + dt / 1.5); follow += ((now - moved < 3200 ? 1 : 0) - follow) * Math.min(1, dt * 1.6);
      const b = el.getBoundingClientRect(), passing = ((b.top + b.bottom) / 2 - window.innerHeight / 2) / window.innerHeight;
      const aimYaw = drag ? toYaw : -px * 0.3 * follow + (1 - follow) * 0.135 * Math.sin(s * 0.46), aimPitch = drag ? toPitch : py * 0.17 * follow + (1 - follow) * 0.045 * Math.sin(s * 0.33 + 1) + passing * 0.12;
      const pull = drag ? 90 : 15, damp = drag ? 17 : 6.2; vYaw += ((aimYaw - yaw) * pull - vYaw * damp) * dt; vPitch += ((aimPitch - pitch) * pull - vPitch * damp) * dt; yaw += vYaw * dt; pitch += vPitch * dt;
    }
    const lit = light * light * (3 - 2 * light); live.draw(yaw, pitch, lit);
    el.style.setProperty("--lit", (lit * Math.max(0, 1 - Math.pow(Math.abs(yaw) / 0.42, 3))).toFixed(3)); el.style.setProperty("--turn", yaw.toFixed(3));
    if (!since) since = now;
    if (++frames === 45) { const each = (now - since) / 45; if (each <= 24) late = 0; else if (++late > 1 && step < STEPS.length - 1) { late = 0; live.ease(...STEPS[++step]); } frames = 0; since = now; }
    if (!settled()) raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (raf || !live || !seen || document.hidden) return; last = 0; frames = 0; since = 0; raf = requestAnimationFrame(frame); };

  async function load() {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (asked || nav.connection?.saveData || (nav.deviceMemory ?? 8) < 2) return; asked = true;
    try {
      const { hologram } = await import("./hologram"); if (signal.aborted) return;
      const made = await hologram(el); if (signal.aborted) { made?.dispose(); return; } if (!made) return;
      made.canvas.addEventListener("webglcontextlost", (event) => { event.preventDefault(); live = null; el.classList.remove("is-live"); made.canvas.remove(); }, { signal });
      made.draw(yaw, pitch, 0); live = made; el.classList.add("is-live"); wake();
    } catch (error) { if (process.env.NODE_ENV !== "production") console.info("The portrait stays still:", error); }
  }

  const soft = (v: number) => (v / Math.sqrt(1 + v * v)) * 1.12, limit = (v: number, most: number) => most * Math.tanh(v / most);
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch" || drag) return; const b = el.getBoundingClientRect();
    px = soft((e.clientX - (b.left + b.right) / 2) / (window.innerWidth * 0.42)); py = soft((e.clientY - (b.top + b.bottom) / 2) / (window.innerHeight * 0.42)); moved = performance.now();
  }, quiet);
  el.addEventListener("pointerdown", (e) => { if (!live || e.button) return; drag = { x: e.clientX, y: e.clientY, yaw, pitch }; toYaw = yaw; toPitch = pitch; el.setPointerCapture(e.pointerId); wake(); }, { signal });
  el.addEventListener("pointermove", (e) => { if (!drag) return; toYaw = limit(drag.yaw - (e.clientX - drag.x) * 0.0032, 0.46); toPitch = limit(drag.pitch + (e.clientY - drag.y) * (e.pointerType === "touch" ? 0.0012 : 0.0026), 0.26); moved = performance.now(); }, { signal });
  const release = () => { if (!drag) return; drag = null; moved = touch ? -1e9 : performance.now(); wake(); };
  el.addEventListener("pointerup", release, { signal }); el.addEventListener("pointercancel", release, { signal });

  const asks = typeof DeviceOrientationEvent !== "undefined" && "requestPermission" in DeviceOrientationEvent;
  if (touch && !asks) {
    let level: [number, number] | null = null; const within = (v: number, most: number) => Math.max(-most, Math.min(most, v));
    window.addEventListener("deviceorientation", (e) => {
      if (e.gamma === null || e.beta === null || drag || still.matches) return; level ??= [e.gamma, e.beta];
      level[0] += (e.gamma - level[0]) * 0.004; level[1] += (e.beta - level[1]) * 0.004; const a = e.gamma - level[0], b = e.beta - level[1];
      if (Math.abs(a) + Math.abs(b) > 1.2 || performance.now() - moved < 3000) { px = within(a / 22, 1.3); py = within(b / 24, 1.2); moved = performance.now(); }
    }, quiet);
  }

  const near = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) void load(); }, { rootMargin: "900px" }); near.observe(el);
  const inView = new IntersectionObserver(([entry]) => { seen = !!entry?.isIntersecting; wake(); }, { threshold: 0.12 }); inView.observe(el);
  document.addEventListener("visibilitychange", wake, { signal }); still.addEventListener("change", wake, { signal });

  return () => { over.abort(); near.disconnect(); inView.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(queued); clear(); el.classList.remove("is-live"); live?.dispose(); live = null; };
}
