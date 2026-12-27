"use client";
/**
 * Shared canvas plumbing for the museum's exhibits: device-pixel-ratio sizing,
 * redraw on resize, the palette read from the CSS variables on .rhm, the
 * reduced-motion preference, and a few axis helpers.
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export interface Palette {
  cyan: string; cyanPale: string; amber: string; amberPale: string; amberDeep: string;
  stone: string; stoneDim: string; paper: string; edge: string; edgeSoft: string; night: string; rose: string;
  mono: string; sans: string;
  alpha(name: "cyan" | "amber" | "paper" | "stone" | "rose" | "night", a: number): string;
}

export function readPalette(element: Element): Palette {
  const style = getComputedStyle(element);
  const v = (name: string, fallback: string) => (style.getPropertyValue(name).trim() || fallback);
  const raw = {
    cyan: v("--rhm-cyan", "191 94% 64%"), amber: v("--rhm-amber", "33 90% 64%"), paper: v("--rhm-paper", "40 26% 92%"),
    stone: v("--rhm-stone", "32 16% 74%"), rose: v("--rhm-rose", "4 78% 68%"), night: v("--rhm-night", "222 46% 7%"),
  };
  const hsl = (value: string) => `hsl(${value})`;
  return {
    cyan: hsl(raw.cyan), cyanPale: hsl(v("--rhm-cyan-pale", "190 88% 82%")), amber: hsl(raw.amber), amberPale: hsl(v("--rhm-amber-pale", "38 92% 82%")),
    amberDeep: hsl(v("--rhm-amber-deep", "27 82% 52%")), stone: hsl(raw.stone), stoneDim: hsl(v("--rhm-stone-dim", "30 8% 58%")), paper: hsl(raw.paper),
    edge: hsl(v("--rhm-edge", "30 9% 24%")), edgeSoft: hsl(v("--rhm-edge-soft", "222 9% 19%")), night: hsl(raw.night), rose: hsl(raw.rose),
    mono: v("--font-mono", "ui-monospace, monospace"), sans: v("--font-sans", "system-ui, sans-serif"),
    alpha: (name, a) => `hsl(${raw[name]} / ${a})`,
  };
}

export interface Frame {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  palette: Palette;
}

/**
 * Draw a path as a line of light: a wide faint halo, a closer one, the line itself and a white-hot core.
 * The light adds to whatever is under it. Only the look changes; the path is the caller's.
 */
export function strokeLight(ctx: CanvasRenderingContext2D, path: Path2D, colour: (alpha: number) => string, width: number, strength = 1) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const [w, a] of [[width * 9, 0.05], [width * 5, 0.09], [width * 2.6, 0.2]]) { ctx.lineWidth = w; ctx.strokeStyle = colour(a * strength); ctx.stroke(path); }
  ctx.globalCompositeOperation = "source-over";
  ctx.lineWidth = width; ctx.strokeStyle = colour(1); ctx.stroke(path);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineWidth = Math.max(0.6, width * 0.38); ctx.strokeStyle = `rgb(255 255 255 / ${0.44 * strength})`; ctx.stroke(path);
  ctx.restore();
}

/** A small lamp: a halo, a coloured body and a white point. */
export function drawLamp(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, colour: (alpha: number) => string, reach = 5) {
  ctx.save(); ctx.globalCompositeOperation = "lighter";
  const halo = ctx.createRadialGradient(x, y, 0, x, y, radius * reach);
  halo.addColorStop(0, colour(0.75)); halo.addColorStop(0.25, colour(0.24)); halo.addColorStop(1, colour(0));
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(x, y, radius * reach, 0, 7); ctx.fill();
  ctx.restore();
  ctx.fillStyle = colour(1); ctx.beginPath(); ctx.arc(x, y, radius, 0, 7); ctx.fill();
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, radius * 0.48, 0, 7); ctx.fill();
}

/**
 * A canvas that keeps itself sharp and redraws when its box changes.
 * `draw` is called with CSS-pixel dimensions; call the returned `redraw` after changing whatever `draw` reads.
 */
export function useCanvas(draw: (frame: Frame) => void) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const drawRef = useRef(draw);
  drawRef.current = draw;
  const redrawRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let palette = readPalette(canvas);
    let width = 0, height = 0, raf = 0;
    const paint = () => {
      raf = 0;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = Math.round(width * dpr), h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      drawRef.current({ ctx, width, height, palette });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(paint); };
    redrawRef.current = schedule;
    const observer = new ResizeObserver((entries) => {
      const box = entries[0].contentRect;
      width = box.width; height = box.height;
      palette = readPalette(canvas);
      schedule();
    });
    observer.observe(canvas);
    return () => { observer.disconnect(); if (raf) cancelAnimationFrame(raf); redrawRef.current = () => {}; };
  }, []);

  return { ref, redraw: () => redrawRef.current() };
}

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
/** True when the visitor has asked for reduced motion. Exhibits then jump to their final state and animate nothing on their own. */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches, () => false);
}

/** True once the element has come near the viewport. Heavy exhibits wait for this before doing any work. */
export function useNearViewport<T extends Element>(margin = "300px") {
  const ref = useRef<T | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    const observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) { setNear(true); observer.disconnect(); } }, { rootMargin: margin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [near, margin]);
  return { ref, near };
}

export function niceTicks(min: number, max: number, target = 6): number[] {
  const span = max - min;
  if (!(span > 0)) return [min];
  const raw = span / target;
  const power = Math.pow(10, Math.floor(Math.log10(raw)));
  const unit = [1, 2, 2.5, 5, 10].map((m) => m * power).find((step) => span / step <= target + 1) ?? 10 * power;
  const ticks: number[] = [];
  for (let value = Math.ceil(min / unit - 1e-9) * unit; value <= max + 1e-9; value += unit) ticks.push(Math.abs(value) < unit * 1e-9 ? 0 : value);
  return ticks;
}

export const formatNumber = (value: number, digits = 2) =>
  Math.abs(value) >= 1000 ? value.toLocaleString("en-GB", { maximumFractionDigits: 0 }) : value.toLocaleString("en-GB", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/** Keep a range input's filled track in step with its value (WebKit has no ::-moz-range-progress). */
export function rangeFill(value: number, min: number, max: number) {
  return { "--fill": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties;
}
