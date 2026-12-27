"use client";

/**
 * The two drawings on the Consciousness page: a brain and an artificial
 * network, side by side, with deliberately nothing joining them. Finished
 * still pictures are always there; the live drawing (src/shadow/minds.ts)
 * covers them when it can run. Dragging turns whichever one is held.
 */
import { useEffect, useRef, useState } from "react";
import type { Mind, Minds } from "@/shadow/minds";

export default function ConsciousnessMinds() {
  const ref = useRef<HTMLElement>(null), art = useRef<HTMLDivElement>(null), biological = useRef<HTMLDivElement>(null), artificial = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false); const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false); const [activeTab, setActiveTab] = useState(true);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReady(true); setReduced(media.matches); setPaused(media.matches);
    const preference = () => { setReduced(media.matches); setPaused(media.matches); };
    const visibility = () => setActiveTab(document.visibilityState === "visible");
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: .05});
    if (ref.current) observer.observe(ref.current); visibility();
    media.addEventListener("change", preference); document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); media.removeEventListener("change", preference); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  const running = ready && !paused && visible && activeTab;

  const live = useRef<{ engine: Minds; minds: Mind[] } | null>(null), failed = useRef(false);
  useEffect(() => () => { live.current?.engine.destroy(); live.current = null; }, []);
  useEffect(() => {
    const stage = art.current; if (!running || !stage || !biological.current || !artificial.current || failed.current) return;
    let raf = 0, last = 0, stopped = false, ratio = Math.min(window.devicePixelRatio || 1, 1.75), slow = 0, seen = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }; let drag: { mind: Mind; x: number; y: number } | null = null;
    const boxes = [biological.current, artificial.current];
    const frame = (now: number) => {
      const kept = live.current; if (stopped || !kept) return; const gap = now - last, dt = Math.min(0.05, gap / 1000); last = now;
      if (gap < 250) { seen++; if (gap > 22) slow++; if (seen > 60) { if (slow > 26 && ratio > 0.8) ratio *= 0.82; seen = slow = 0; } }
      kept.engine.time += dt; pointer.x += (pointer.tx - pointer.x) * 0.06; pointer.y += (pointer.ty - pointer.y) * 0.06;
      const t = kept.engine.time;
      kept.minds.forEach((m, i) => {
        if (drag?.mind !== m) { if (i) m.turn[0] += dt * 0.09 + m.spin * dt; m.spin *= 1 - Math.min(1, dt * 1.6); }
        const home = i ? 0.24 : 0.16; if (drag?.mind !== m) m.turn[1] += (home + pointer.y * 0.12 - m.turn[1]) * Math.min(1, dt * 2.4);
        if (!i && drag?.mind !== m) m.turn[0] += (-1.05 + Math.sin(t * 0.17) * 0.42 + pointer.x * 0.25 - m.turn[0]) * Math.min(1, dt * 1.2);
      });
      kept.engine.draw(kept.minds, ratio); raf = requestAnimationFrame(frame);
    };
    const begin = async () => {
      if (!live.current) {
        try {
          const { Minds: Engine } = await import("@/shadow/minds"); if (stopped) return;
          const canvas = document.createElement("canvas"); canvas.className = "c-minds-canvas"; const engine = new Engine(canvas);
          await engine.load(["/shadow/v1/brain.bin", "/shadow/v1/lattice.bin"]); if (stopped) { engine.destroy(); return; }
          canvas.addEventListener("webglcontextlost", () => { failed.current = true; stage.classList.remove("is-live"); canvas.remove(); live.current = null; stopped = true; });
          live.current = { engine, minds: [
            { box: boxes[0], kind: 0, turn: [-1.05, 0.16], spin: 0, scale: 1.02, lift: [0, 0.02, -0.12], cold: [0.23, 0.72, 0.86], hot: [1, 0.72, 0.42] },
            { box: boxes[1], kind: 1, turn: [0.4, 0.24], spin: 0, scale: 0.98, lift: [0, 0, 0], cold: [0.5, 0.42, 0.95], hot: [0.92, 0.86, 1] },
          ] };
          stage.append(canvas); stage.classList.add("is-live");
        } catch { failed.current = true; return; }
      }
      last = performance.now(); raf = requestAnimationFrame(frame);
    };
    const move = (event: PointerEvent) => {
      const b = stage.getBoundingClientRect(); if (event.pointerType !== "touch") { pointer.tx = ((event.clientX - b.left) / b.width) * 2 - 1; pointer.ty = ((event.clientY - b.top) / b.height) * 2 - 1; }
      if (drag) { const dx = event.clientX - drag.x, dy = event.clientY - drag.y; drag.x = event.clientX; drag.y = event.clientY; drag.mind.turn[0] += dx * 0.008; drag.mind.turn[1] = Math.max(-0.9, Math.min(1.2, drag.mind.turn[1] + dy * 0.006)); drag.mind.spin = dx * 0.12; }
    };
    const down = (event: PointerEvent) => { const i = boxes.findIndex((box) => box.contains(event.target as Node)); if (i < 0 || !live.current) return; drag = { mind: live.current.minds[i], x: event.clientX, y: event.clientY }; if (event.pointerType === "mouse") event.preventDefault(); };
    const up = () => { drag = null; };
    stage.addEventListener("pointermove", move, { passive: true }); stage.addEventListener("pointerdown", down); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); void begin();
    return () => { stopped = true; cancelAnimationFrame(raf); stage.removeEventListener("pointermove", move); stage.removeEventListener("pointerdown", down); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
  }, [running]);

  return <figure ref={ref} className="c-network c-minds" data-motion={running ? "running" : "paused"} aria-label="Conceptual comparison of a biological brain and an artificial network">
    <div className="c-minds-art" ref={art} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div ref={biological} className="c-mind"><img src="/shadow/v1/brain.webp" alt="" width={720} height={600} loading="lazy" decoding="async" /></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div ref={artificial} className="c-mind"><img src="/shadow/v1/lattice.webp" alt="" width={720} height={600} loading="lazy" decoding="async" /></div>
    </div>
    <div className="c-network-labels"><div><span>01 / Biological organization</span><strong>Human consciousness</strong></div><div><span>02 / Artificial organization</span><strong>Artificial consciousness</strong></div></div>
    <figcaption><div><p>Different vessels. What makes a perspective?</p><span>A conceptual illustration—not measured activity or a consciousness score.</span></div><button type="button" disabled={!ready} onClick={()=>setPaused(value=>!value)} aria-pressed={!paused} aria-label={paused ? "Play network animation" : "Pause network animation"}><span aria-hidden="true">{paused?"▷":"Ⅱ"}</span> {paused ? "Play" : "Pause"} motion{reduced && paused ? " · reduced" : ""}</button></figcaption>
  </figure>;
}
