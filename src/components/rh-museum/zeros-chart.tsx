"use client";
/**
 * The explicit-formula chart: an exact prime staircase and the curve that
 * a chosen number of zeta zeros add up to. Used large in "Zeros make the
 * primes" and small at the entrance.
 *
 * The sum is kept incrementally: moving from N to N+1 zeros adds one wave to
 * every sample, so sweeping the slider costs one wave per step and the curve
 * is seen to sharpen. A numerical illustration, not part of the proof.
 */
import { useEffect, useMemo, useRef } from "react";
import zerosData from "@/data/rh-museum/zeros.json";
import { evalStaircase, piSmooth, piStaircase, piWave, psiSmooth, psiStaircase, psiWave, type Staircase } from "@/lib/rh-museum/numerics";
import { formatNumber, niceTicks, useCanvas, useReducedMotion, type Frame } from "./canvas";

export const zetaZeros: number[] = zerosData.zeros;
export type ChartView = "psi" | "pi";

export interface ChartState {
  applied: number;
  meanGap: number;
  sampleX: number;
  sampleApprox: number;
  sampleExact: number;
}
export interface ChartProbe {
  x: number;
  approx: number;
  exact: number;
}

interface Props {
  view: ChartView;
  xMax: number;
  count: number;
  showWave?: boolean;
  compact?: boolean;
  label: string;
  onState?: (state: ChartState) => void;
  onProbe?: (probe: ChartProbe | null) => void;
}

interface Model {
  key: string;
  xs: Float64Array;
  smooth: Float64Array;
  sum: Float64Array;
  wave: Float64Array;
  applied: number;
  stairs: Staircase;
  yMax: number;
}

const viewMath = {
  psi: { smooth: psiSmooth, wave: (x: number, g: number) => psiWave(x, g), stairs: psiStaircase },
  pi: { smooth: piSmooth, wave: piWave, stairs: piStaircase },
};

function buildModel(view: ChartView, xMax: number, samples: number): Model {
  const math = viewMath[view];
  const xs = new Float64Array(samples);
  const smooth = new Float64Array(samples);
  const x0 = 1.6;
  for (let i = 0; i < samples; i++) {
    xs[i] = x0 + ((xMax - x0) * i) / (samples - 1);
    smooth[i] = math.smooth(xs[i]);
  }
  const stairs = math.stairs(xMax);
  return { key: `${view}:${xMax}:${samples}`, xs, smooth, sum: new Float64Array(samples), wave: new Float64Array(samples), applied: 0, stairs, yMax: Math.max(evalStaircase(stairs, xMax), view === "psi" ? xMax : 2) * 1.06 };
}

export default function ZerosChart({ view, xMax, count, showWave = false, compact = false, label, onState, onProbe }: Props) {
  const reduced = useReducedMotion();
  const modelRef = useRef<Model | null>(null);
  const targetRef = useRef(count);
  const probeRef = useRef<number | null>(null);
  const loopRef = useRef(0);
  const sizeRef = useRef(0);
  const callbacks = useRef({ onState, onProbe });
  callbacks.current = { onState, onProbe };
  const mathRef = useRef(viewMath[view]);
  mathRef.current = viewMath[view];
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const report = () => {
    const model = modelRef.current;
    if (!model || !callbacks.current.onState) return;
    let total = 0;
    for (let i = 0; i < model.xs.length; i++) total += Math.abs(model.smooth[i] + model.sum[i] - evalStaircase(model.stairs, model.xs[i]));
    const sampleIndex = Math.round(model.xs.length * 0.62);
    callbacks.current.onState({
      applied: model.applied, meanGap: total / model.xs.length, sampleX: model.xs[sampleIndex],
      sampleApprox: model.smooth[sampleIndex] + model.sum[sampleIndex], sampleExact: evalStaircase(model.stairs, model.xs[sampleIndex]),
    });
  };

  const draw = useMemo(() => (frame: Frame) => {
    const { ctx, width, height, palette } = frame;
    const samples = Math.max(280, Math.min(1400, Math.round(width * 1.6)));
    let model = modelRef.current;
    const key = `${view}:${xMax}:${samples}`;
    if (!model || model.key !== key) {
      model = buildModel(view, xMax, samples);
      modelRef.current = model;
      sizeRef.current = samples;
      kick();
    }
    const left = compact ? 34 : 46, right = compact ? 12 : 20, top = 12;
    const waveBand = showWave ? Math.min(74, height * 0.2) : 0;
    const bottom = (compact ? 22 : 28) + waveBand;
    const plotW = width - left - right, plotH = height - top - bottom;
    const sx = (x: number) => left + (x / xMax) * plotW;
    const sy = (y: number) => top + plotH - (y / model!.yMax) * plotH;

    // grid
    ctx.font = `11px ${palette.mono}`;
    ctx.lineWidth = 1;
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    for (const tick of niceTicks(0, model.yMax, compact ? 4 : 6)) {
      const y = Math.round(sy(tick)) + 0.5;
      ctx.strokeStyle = palette.alpha("stone", tick === 0 ? 0.35 : 0.09);
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(width - right, y); ctx.stroke();
      ctx.fillStyle = palette.stoneDim;
      ctx.fillText(String(tick), left - 7, y);
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (const tick of niceTicks(0, xMax, compact ? 5 : 9)) {
      const x = Math.round(sx(tick)) + 0.5;
      ctx.strokeStyle = palette.alpha("stone", 0.07);
      ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top + plotH); ctx.stroke();
      ctx.fillStyle = palette.stoneDim;
      ctx.fillText(String(tick), x, top + plotH + 6);
    }

    ctx.save();
    ctx.beginPath(); ctx.rect(left, top - 4, plotW, plotH + 8); ctx.clip();
    // the trend with no zeros
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = palette.alpha("stone", 0.45);
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < model.xs.length; i += 2) { const X = sx(model.xs[i]), Y = sy(model.smooth[i]); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke();
    ctx.setLineDash([]);
    // exact staircase
    ctx.strokeStyle = palette.amber;
    ctx.lineWidth = compact ? 1.5 : 1.8;
    ctx.lineJoin = "miter";
    ctx.beginPath();
    const { xs: jx, ys: jy } = model.stairs;
    ctx.moveTo(sx(0), sy(0));
    for (let i = 1; i < jx.length; i++) { ctx.lineTo(sx(jx[i]), sy(jy[i - 1])); ctx.lineTo(sx(jx[i]), sy(jy[i])); }
    ctx.lineTo(sx(xMax), sy(jy[jy.length - 1]));
    ctx.stroke();
    // the sum over zeros
    ctx.strokeStyle = palette.cyan;
    ctx.lineWidth = compact ? 1.6 : 1.9;
    ctx.lineJoin = "round";
    ctx.shadowColor = palette.alpha("cyan", 0.7);
    ctx.shadowBlur = 7;
    ctx.beginPath();
    for (let i = 0; i < model.xs.length; i++) { const X = sx(model.xs[i]), Y = sy(model.smooth[i] + model.sum[i]); if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    // the latest wave, on its own strip
    if (showWave && waveBand > 0) {
      const mid = height - waveBand / 2 - 2, amp = waveBand / 2 - 12;
      ctx.strokeStyle = palette.alpha("stone", 0.14);
      ctx.beginPath(); ctx.moveTo(left, mid + 0.5); ctx.lineTo(width - right, mid + 0.5); ctx.stroke();
      ctx.fillStyle = palette.stoneDim;
      ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.font = `10px ${palette.mono}`;
      if (model.applied > 0) {
        const gammaLast = zetaZeros[model.applied - 1];
        const ripples = (gammaLast * Math.log(xMax / model.xs[0])) / (2 * Math.PI);
        if (ripples > plotW / 5) {
          // Too many ripples to draw honestly at this width: show the envelope the wave lives in.
          const edge = Math.sqrt(xMax);
          ctx.fillStyle = palette.alpha("cyan", 0.28);
          ctx.beginPath();
          for (let i = 0; i < model.xs.length; i += 4) { const X = sx(model.xs[i]), a = (Math.sqrt(model.xs[i]) / edge) * amp; if (i === 0) ctx.moveTo(X, mid - a); else ctx.lineTo(X, mid - a); }
          for (let i = model.xs.length - 1; i >= 0; i -= 4) ctx.lineTo(sx(model.xs[i]), mid + (Math.sqrt(model.xs[i]) / edge) * amp);
          ctx.closePath(); ctx.fill();
          ctx.fillStyle = palette.stoneDim;
          ctx.fillText(`WAVE FROM ZERO ${model.applied}, HEIGHT ${gammaLast.toFixed(6)}: ${Math.round(ripples)} RIPPLES ACROSS THIS CHART, TOO FINE TO DRAW. THE BAND IS ITS ENVELOPE.`, left + 4, height - waveBand + 2);
        } else {
          let peak = 1e-9;
          for (let i = 0; i < model.wave.length; i++) peak = Math.max(peak, Math.abs(model.wave[i]));
          ctx.strokeStyle = palette.cyanPale;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (let i = 0; i < model.xs.length; i++) { const X = sx(model.xs[i]), Y = mid - (model.wave[i] / peak) * amp; if (i === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); }
          ctx.stroke();
          ctx.fillStyle = palette.stoneDim;
          ctx.fillText(`WAVE FROM ZERO ${model.applied}, HEIGHT ${gammaLast.toFixed(6)}`, left + 4, height - waveBand + 2);
        }
      } else {
        ctx.fillText("NO ZEROS YET: ADD ONE TO SEE ITS WAVE", left + 4, height - waveBand + 2);
      }
    }

    // probe
    const probe = probeRef.current;
    if (probe !== null && probe >= left && probe <= width - right) {
      const x = ((probe - left) / plotW) * xMax;
      const index = Math.max(0, Math.min(model.xs.length - 1, Math.round(((x - model.xs[0]) / (xMax - model.xs[0])) * (model.xs.length - 1))));
      const approx = model.smooth[index] + model.sum[index], exact = evalStaircase(model.stairs, model.xs[index]);
      ctx.strokeStyle = palette.alpha("paper", 0.4);
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(Math.round(probe) + 0.5, top); ctx.lineTo(Math.round(probe) + 0.5, top + plotH); ctx.stroke();
      ctx.fillStyle = palette.cyanPale; ctx.beginPath(); ctx.arc(probe, sy(approx), 3.5, 0, 7); ctx.fill();
      ctx.fillStyle = palette.amberPale; ctx.beginPath(); ctx.arc(probe, sy(exact), 3.5, 0, 7); ctx.fill();
      callbacks.current.onProbe?.({ x: model.xs[index], approx, exact });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, xMax, showWave, compact]);

  const { ref, redraw } = useCanvas(draw);

  function kick() {
    if (loopRef.current) return;
    const step = () => {
      loopRef.current = 0;
      const model = modelRef.current;
      if (!model) return;
      const target = Math.max(0, Math.min(zetaZeros.length, targetRef.current));
      if (model.applied !== target) {
        const start = performance.now();
        const budget = reducedRef.current ? 40 : 7;
        let guard = 0, removed = false;
        const wave = mathRef.current.wave;
        // far jumps move faster so a long sweep still finishes promptly
        const distance = Math.abs(target - model.applied);
        const perFrame = reducedRef.current ? Infinity : Math.max(1, Math.ceil(distance / 28));
        while (model.applied !== target && guard < perFrame && performance.now() - start < budget) {
          const adding = target > model.applied;
          const gamma = zetaZeros[adding ? model.applied : model.applied - 1];
          for (let i = 0; i < model.xs.length; i++) {
            const w = wave(model.xs[i], gamma);
            model.sum[i] += adding ? w : -w;
            if (adding) model.wave[i] = w;
          }
          model.applied += adding ? 1 : -1;
          if (!adding) removed = true;
          guard++;
        }
        if (model.applied === 0) { model.sum.fill(0); model.wave.fill(0); }
        else if (removed) {
          // keep the strip showing the wave of the last zero still in use
          const gamma = zetaZeros[model.applied - 1];
          for (let i = 0; i < model.xs.length; i++) model.wave[i] = wave(model.xs[i], gamma);
        }
        redraw();
        if (model.applied !== target) loopRef.current = requestAnimationFrame(step);
        else report();
      } else {
        report();
      }
    };
    loopRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    targetRef.current = count;
    kick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  useEffect(() => {
    redraw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, xMax, showWave]);

  useEffect(() => () => { if (loopRef.current) cancelAnimationFrame(loopRef.current); loopRef.current = 0; }, []);

  const moveProbe = (clientX: number | null, target: HTMLCanvasElement) => {
    if (clientX === null) { probeRef.current = null; callbacks.current.onProbe?.(null); }
    else probeRef.current = clientX - target.getBoundingClientRect().left;
    redraw();
  };

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={label}
      onPointerMove={(event) => moveProbe(event.clientX, event.currentTarget)}
      onPointerDown={(event) => moveProbe(event.clientX, event.currentTarget)}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") moveProbe(null, event.currentTarget); }}
    />
  );
}

export const chartNumber = formatNumber;
