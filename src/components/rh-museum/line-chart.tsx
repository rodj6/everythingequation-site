"use client";
/** A small line chart on canvas, shared by several rooms: axes, optional log x, step series, bands and a probe. */
import { useEffect, useRef } from "react";
import { drawLamp, niceTicks, strokeLight, useCanvas, type Frame, type Palette } from "./canvas";

export type SeriesColour = "cyan" | "amber" | "stone" | "rose" | "paper";
export interface Series {
  xs: ArrayLike<number>;
  ys: ArrayLike<number>;
  colour: SeriesColour;
  width?: number;
  dash?: number[];
  /** Draw as a right-continuous staircase. */
  step?: boolean;
  glow?: boolean;
  alpha?: number;
}
export interface Probe {
  x: number;
  values: number[];
}
interface Props {
  series: Series[];
  xRange: [number, number];
  yRange: [number, number];
  logX?: boolean;
  label: string;
  xLabel?: string;
  /** Vertical markers, for example the zeros. */
  marks?: Array<{ x: number; colour: SeriesColour }>;
  /** A moving cursor. */
  cursor?: number;
  formatX?: (x: number) => string;
  onProbe?: (probe: Probe | null) => void;
}

const colourOf = (palette: Palette, colour: SeriesColour, alpha = 1) =>
  alpha < 1 ? palette.alpha(colour === "paper" ? "paper" : colour, alpha) : { cyan: palette.cyan, amber: palette.amber, stone: palette.stone, rose: palette.rose, paper: palette.paper }[colour];

const superscript = (n: number) => String(n).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)] ?? (c === "-" ? "⁻" : c)).join("");

export default function LineChart({ series, xRange, yRange, logX = false, label, xLabel, marks, cursor, formatX, onProbe }: Props) {
  const probeRef = useRef<number | null>(null);
  const layout = useRef({ left: 50, right: 14, plotW: 1, xa: 0, xb: 1, width: 0 });
  const props = useRef({ series, xRange, yRange, logX, marks, cursor, xLabel, formatX, onProbe });
  props.current = { series, xRange, yRange, logX, marks, cursor, xLabel, formatX, onProbe };

  const draw = (frame: Frame) => {
    const { ctx, width, height, palette } = frame;
    const p = props.current;
    const left = 50, right = 14, top = 12, bottom = p.xLabel ? 40 : 26;
    const plotW = width - left - right, plotH = height - top - bottom;
    const tx = (x: number) => (p.logX ? Math.log10(x) : x);
    const [xa, xb] = [tx(p.xRange[0]), tx(p.xRange[1])];
    const [ya, yb] = p.yRange;
    const sx = (x: number) => left + ((tx(x) - xa) / (xb - xa)) * plotW;
    const sy = (y: number) => top + ((yb - y) / (yb - ya)) * plotH;

    ctx.font = `11px ${palette.mono}`;
    ctx.lineWidth = 1;
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (const tick of niceTicks(ya, yb, 6)) {
      const y = Math.round(sy(tick)) + 0.5;
      ctx.strokeStyle = palette.alpha("stone", tick === 0 ? 0.4 : 0.08);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(width - right, y); ctx.stroke();
      ctx.fillStyle = palette.stoneDim;
      ctx.fillText(Math.abs(tick) >= 10000 ? tick.toExponential(0) : String(Number(tick.toFixed(6))), left - 7, y);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    const xTicks = p.logX ? Array.from({ length: Math.floor(xb) - Math.ceil(xa) + 1 }, (_, i) => Math.pow(10, Math.ceil(xa) + i)) : niceTicks(p.xRange[0], p.xRange[1], width < 520 ? 5 : 9);
    const skip = p.logX && xTicks.length > (width < 520 ? 6 : 13) ? 2 : 1;
    xTicks.forEach((tick, index) => {
      const x = Math.round(sx(tick)) + 0.5;
      ctx.strokeStyle = palette.alpha("stone", 0.07);
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + plotH); ctx.stroke();
      if (index % skip) return;
      ctx.fillStyle = palette.stoneDim;
      ctx.fillText(p.logX ? `10${superscript(Math.round(Math.log10(tick)))}` : p.formatX ? p.formatX(tick) : String(Number(tick.toFixed(6))), x, top + plotH + 6);
    });
    if (p.xLabel) { ctx.fillStyle = palette.stoneDim; ctx.font = `12px ${palette.sans}`; ctx.fillText(p.xLabel, left + plotW / 2, height - 16); }

    ctx.save();
    ctx.beginPath(); ctx.rect(left, top, plotW, plotH); ctx.clip();
    for (const mark of p.marks ?? []) {
      if (mark.x < p.xRange[0] || mark.x > p.xRange[1]) continue;
      const x = Math.round(sx(mark.x)) + 0.5;
      const beam = ctx.createLinearGradient(x - 13, 0, x + 13, 0);
      beam.addColorStop(0, colourOf(palette, mark.colour, 0.001)); beam.addColorStop(0.5, colourOf(palette, mark.colour, 0.16)); beam.addColorStop(1, colourOf(palette, mark.colour, 0.001));
      ctx.fillStyle = beam; ctx.fillRect(x - 13, top, 26, plotH);
      ctx.strokeStyle = colourOf(palette, mark.colour, 0.42);
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + plotH); ctx.stroke();
    }
    for (const s of p.series) {
      ctx.setLineDash(s.dash ?? []);
      ctx.lineJoin = s.step ? "miter" : "round";
      const path = new Path2D();
      let started = false, lastY = 0;
      for (let i = 0; i < s.xs.length; i++) {
        const x = s.xs[i], y = s.ys[i];
        if (!Number.isFinite(y) || (p.logX && x <= 0)) { started = false; continue; }
        const X = sx(x), Y = sy(Math.max(ya - (yb - ya), Math.min(yb + (yb - ya), y)));
        if (!started) { path.moveTo(X, Y); started = true; }
        else { if (s.step) path.lineTo(X, lastY); path.lineTo(X, Y); }
        lastY = Y;
      }
      const full = s.alpha ?? 1;
      strokeLight(ctx, path, (a) => colourOf(palette, s.colour, Math.min(0.999, a * full)), s.width ?? 1.7, s.dash ? 0.3 : s.glow ? 1 : 0.7);
    }
    ctx.setLineDash([]);
    // Where a marked zero is, the curve passes through a small lamp on the axis.
    if (ya < 0 && yb > 0) for (const mark of p.marks ?? []) if (mark.x >= p.xRange[0] && mark.x <= p.xRange[1]) drawLamp(ctx, sx(mark.x), sy(0), 2.6, (a) => colourOf(palette, mark.colour, Math.min(0.999, a)), 5);
    if (p.cursor !== undefined && p.cursor >= p.xRange[0] && p.cursor <= p.xRange[1]) {
      const x = Math.round(sx(p.cursor)) + 0.5;
      const wall = ctx.createLinearGradient(x - 46, 0, x, 0);
      wall.addColorStop(0, palette.alpha("amber", 0)); wall.addColorStop(1, palette.alpha("amber", 0.13));
      ctx.fillStyle = wall; ctx.fillRect(x - 46, top, 46, plotH);
      const cursorLine = new Path2D(); cursorLine.moveTo(x, top); cursorLine.lineTo(x, top + plotH);
      strokeLight(ctx, cursorLine, (a) => palette.alpha("paper", a), 1.3, 0.6);
    }
    ctx.restore();

    layout.current = { left, right, plotW, xa, xb, width };
    const probe = probeRef.current;
    if (probe !== null && probe >= left && probe <= width - right) {
      ctx.strokeStyle = palette.alpha("paper", 0.4); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(Math.round(probe) + 0.5, top); ctx.lineTo(Math.round(probe) + 0.5, top + plotH); ctx.stroke();
    }
  };
  const { ref, redraw } = useCanvas(draw);
  useEffect(() => { redraw(); });

  const move = (clientX: number | null, target: HTMLCanvasElement) => {
    const p = props.current, l = layout.current;
    if (clientX === null) { probeRef.current = null; p.onProbe?.(null); redraw(); return; }
    const at = clientX - target.getBoundingClientRect().left;
    probeRef.current = at;
    if (p.onProbe && at >= l.left && at <= l.width - l.right) {
      const u = l.xa + ((at - l.left) / l.plotW) * (l.xb - l.xa);
      const x = p.logX ? Math.pow(10, u) : u;
      p.onProbe({ x, values: p.series.map((s) => {
        let lo = 0, hi = s.xs.length - 1;
        while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (s.xs[mid] <= x) lo = mid; else hi = mid - 1; }
        return s.ys[lo];
      }) });
    }
    redraw();
  };
  return <canvas ref={ref} role="img" aria-label={label} onPointerMove={(e) => move(e.clientX, e.currentTarget)} onPointerDown={(e) => move(e.clientX, e.currentTarget)} onPointerLeave={(e) => { if (e.pointerType === "mouse") move(null, e.currentTarget); }} />;
}
