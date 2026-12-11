"use client";
/**
 * Interactive figures for "Why it is true".
 * Each one is a picture of a single idea, works by pointer, touch and keyboard,
 * moves only when the visitor moves it, and carries its own text alternative.
 */
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { rangeFill } from "./canvas";

/* ------------------------------------------------------------ the lattice */

type Vec = [number, number];
const L = { size: 340, cell: 34, range: 4 };

/** Pillar C by analogy: two independent whole-number vectors always enclose at least one whole cell. */
export function LatticeFigure() {
  const [a, setA] = useState<Vec>([3, 1]);
  const [b, setB] = useState<Vec>([1, 2]);
  const drag = useRef<0 | 1 | null>(null);
  const svg = useRef<SVGSVGElement | null>(null);
  const cx = L.size / 2, cy = L.size / 2;
  const px = (v: Vec): Vec => [cx + v[0] * L.cell, cy - v[1] * L.cell];
  const det = a[0] * b[1] - a[1] * b[0];
  const area = Math.abs(det);
  const clampV = (v: Vec): Vec => [Math.max(-L.range, Math.min(L.range, v[0])), Math.max(-L.range, Math.min(L.range, v[1]))];

  const fromPointer = (event: PointerEvent): Vec => {
    const box = svg.current!.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * L.size, y = ((event.clientY - box.top) / box.height) * L.size;
    return clampV([Math.round((x - cx) / L.cell), Math.round((cy - y) / L.cell)]);
  };
  const onMove = (event: PointerEvent) => {
    if (drag.current === null) return;
    const v = fromPointer(event);
    (drag.current === 0 ? setA : setB)(v);
  };
  const onKey = (which: 0 | 1) => (event: KeyboardEvent) => {
    const step: Record<string, Vec> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    const d = step[event.key];
    if (!d) return;
    event.preventDefault();
    const current = which === 0 ? a : b;
    (which === 0 ? setA : setB)(clampV([current[0] + d[0], current[1] + d[1]]));
  };

  const A = px(a), B = px(b), S = px([a[0] + b[0], a[1] + b[1]]);
  const dots: ReactNode[] = [];
  for (let i = -L.range; i <= L.range; i++) for (let j = -L.range; j <= L.range; j++) {
    const [x, y] = px([i, j]);
    dots.push(<circle key={`${i},${j}`} cx={x} cy={y} r={i === 0 && j === 0 ? 3 : 1.8} fill={i === 0 && j === 0 ? "hsl(var(--rhm-paper))" : "hsl(var(--rhm-stone-dim))"} />);
  }
  const verdict = area === 0
    ? "The two vectors lie along one line, so they are not independent and span no area at all."
    : area === 1
      ? "Area exactly 1: the smallest an independent pair can enclose. This is the floor."
      : `Area ${area}: the parallelogram holds ${area} grid cells' worth. Still at least 1.`;

  return (
    <figure className="rhm-figure">
      <svg ref={svg} viewBox={`0 0 ${L.size} ${L.size}`} role="group" aria-label="A square grid of whole-number points with two movable vectors and the parallelogram they span" style={{ touchAction: "none", maxHeight: "26rem", margin: "0 auto" }} onPointerMove={onMove} onPointerUp={() => { drag.current = null; }} onPointerLeave={() => { drag.current = null; }}>
        <rect width={L.size} height={L.size} fill="transparent" />
        {dots}
        <polygon points={`${cx},${cy} ${A[0]},${A[1]} ${S[0]},${S[1]} ${B[0]},${B[1]}`} fill={area === 0 ? "hsl(var(--rhm-rose) / 0.25)" : "hsl(var(--rhm-amber) / 0.22)"} stroke="hsl(var(--rhm-amber) / 0.7)" strokeWidth="1" strokeDasharray="4 4" />
        <line x1={cx} y1={cy} x2={A[0]} y2={A[1]} stroke="hsl(var(--rhm-cyan))" strokeWidth="2.4" />
        <line x1={cx} y1={cy} x2={B[0]} y2={B[1]} stroke="hsl(var(--rhm-amber))" strokeWidth="2.4" />
        {([[A, 0, a, "hsl(var(--rhm-cyan))"], [B, 1, b, "hsl(var(--rhm-amber))"]] as Array<[Vec, 0 | 1, Vec, string]>).map(([point, which, vector, colour]) => (
          <g key={which} tabIndex={0} role="slider" aria-label={`Tip of vector ${which + 1}. Arrow keys move it one grid step.`} aria-valuetext={`at ${vector[0]}, ${vector[1]}. ${verdict}`} aria-valuenow={vector[0]} aria-valuemin={-L.range} aria-valuemax={L.range} onKeyDown={onKey(which)} onPointerDown={(event) => { drag.current = which; (event.target as Element).setPointerCapture?.(event.pointerId); }} style={{ cursor: "grab" }}>
            <circle cx={point[0]} cy={point[1]} r={17} fill="transparent" />
            <circle cx={point[0]} cy={point[1]} r={7} fill={colour} stroke="hsl(var(--rhm-night))" strokeWidth="2.5" />
          </g>
        ))}
        <text x={12} y={22} fontSize="13" fill="hsl(var(--rhm-paper))" style={{ fontFamily: "var(--font-mono)" }}>area = |det| = {area}</text>
      </svg>
      <figcaption role="status" aria-live="polite">
        <strong style={{ color: "hsl(var(--rhm-amber-pale))" }}>An analogy, not the theorem.</strong> Drag the two tips, or focus one and use the arrow keys. Try to make the parallelogram smaller than one grid cell without flattening it. {verdict}
      </figcaption>
    </figure>
  );
}

/* ----------------------------------------------------------- the collision */

export interface CollisionStep {
  title: string;
  /** Caption, typeset on the server. */
  html: string;
}

/** The main inequality: one quantity bounded from above and from below, with the main height on both sides. */
export function CollisionFigure({ steps }: { steps: CollisionStep[] }) {
  const [step, setStep] = useState(0);
  const id = useId();
  const W = 560, H = 250;
  const x0 = 120, full = 400;
  const main = 300, rem = 46, budget = 20, lowBudget = 34;
  const cancel = step >= 2;
  const only = step >= 3;
  const fade = { transition: "opacity 500ms, transform 600ms, width 600ms, x 600ms" } as const;
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t`}>
        <title id={`${id}-t`}>{`Step ${step + 1} of ${steps.length}: ${steps[step].title}`}</title>
        {/* from above */}
        <g opacity={step === 1 ? 0.28 : 1} style={fade}>
          <text x={x0 - 12} y={64} textAnchor="end" fontSize="12" fill="hsl(var(--rhm-amber-pale))" style={{ fontFamily: "var(--font-mono)" }}>FROM ABOVE</text>
          <text x={x0 - 12} y={80} textAnchor="end" fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>Pillars A and B</text>
          <rect x={x0} y={48} width={main} height={40} fill="hsl(var(--rhm-amber) / 0.5)" stroke="hsl(var(--rhm-amber))" opacity={cancel ? 0.12 : 1} style={fade} />
          <text x={x0 + main / 2} y={73} textAnchor="middle" fontSize="14" fill="hsl(var(--rhm-paper))" opacity={cancel ? 0.25 : 1} style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", ...fade }}>h main</text>
          <rect x={x0 + main - rem} y={48} width={rem} height={40} fill="hsl(var(--rhm-night))" stroke="hsl(var(--rhm-rose))" strokeDasharray="4 3" />
          <text x={x0 + main - rem / 2} y={73} textAnchor="middle" fontSize="11" fill="hsl(var(--rhm-rose))" style={{ fontFamily: "var(--font-sans)" }}>− m·rem</text>
          <rect x={x0 + main} y={48} width={budget} height={40} fill="hsl(var(--rhm-stone) / 0.3)" stroke="hsl(var(--rhm-stone))" />
          <text x={x0 + main + budget + 8} y={73} fontSize="11" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-sans)" }}>+ ℬ log b</text>
          {/* The two further terms of the five-term right-hand side: the missing dimensions and twice the index. */}
          <text x={W - 8} y={103} textAnchor="end" fontSize="10.5" fill="hsl(var(--rhm-stone))" opacity={cancel ? 1 : 0} style={{ fontFamily: "var(--font-sans)", ...fade }}>+ 4x⁹⁹ + 10 log(1+b²) ℬ</text>
        </g>
        {/* from below */}
        <g opacity={step === 0 ? 0.28 : 1} style={fade}>
          <text x={x0 - 12} y={144} textAnchor="end" fontSize="12" fill="hsl(var(--rhm-cyan-pale))" style={{ fontFamily: "var(--font-mono)" }}>FROM BELOW</text>
          <text x={x0 - 12} y={160} textAnchor="end" fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>Pillar C</text>
          <rect x={x0} y={128} width={main} height={40} fill="hsl(var(--rhm-cyan) / 0.4)" stroke="hsl(var(--rhm-cyan))" opacity={cancel ? 0.12 : 1} style={fade} />
          <text x={x0 + main / 2} y={153} textAnchor="middle" fontSize="14" fill="hsl(var(--rhm-paper))" opacity={cancel ? 0.25 : 1} style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", ...fade }}>h main</text>
          <rect x={x0 + main - lowBudget} y={128} width={lowBudget} height={40} fill="hsl(var(--rhm-night))" stroke="hsl(var(--rhm-stone))" strokeDasharray="4 3" />
          <text x={x0 + main + 8} y={153} fontSize="11" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-sans)" }}>− 3ℬ log b</text>
        </g>
        {/* the comparison */}
        <g opacity={step >= 2 ? 1 : 0} style={fade}>
          <line x1={x0} y1={40} x2={x0} y2={176} stroke="hsl(var(--rhm-stone-dim))" strokeDasharray="2 4" />
          <line x1={x0 + main} y1={40} x2={x0 + main} y2={176} stroke="hsl(var(--rhm-stone-dim))" strokeDasharray="2 4" />
          <text x={x0 + main / 2} y={112} textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-sans)" }}>the same number on both sides: it cancels</text>
        </g>
        <g opacity={only ? 1 : 0} style={fade}>
          <rect x={x0} y={196} width={full} height={36} rx={3} fill="hsl(var(--rhm-granite-3))" stroke="hsl(var(--rhm-amber))" />
          <text x={x0 + full / 2} y={219} textAnchor="middle" fontSize="15" fill="hsl(var(--rhm-amber-pale))" style={{ fontFamily: "var(--font-serif)" }}>m · rem  ≤  (log b)² · ℬ   (⋆)</text>
        </g>
      </svg>
      <div className="rhm-figure-controls">
        <div className="rhm-control">
          <label htmlFor={`${id}-s`}>Step <output>{step + 1} of {steps.length} · {steps[step].title}</output></label>
          <input id={`${id}-s`} className="rhm-range rhm-range-amber" type="range" min={0} max={steps.length - 1} step={1} value={step} style={rangeFill(step, 0, steps.length - 1)} onChange={(event) => setStep(Number(event.target.value))} />
        </div>
        <div className="rhm-control-buttons" style={{ paddingBottom: "0.6rem" }}>
          <button type="button" className="rhm-btn rhm-btn-small" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Back</button>
          <button type="button" className="rhm-btn rhm-btn-small rhm-btn-primary" onClick={() => setStep(Math.min(steps.length - 1, step + 1))} disabled={step === steps.length - 1}>Next</button>
        </div>
      </div>
      <figcaption role="status" aria-live="polite"><span className="rhm-math-text" style={{ fontSize: "0.9375rem" }} dangerouslySetInnerHTML={{ __html: steps[step].html }} /></figcaption>
    </figure>
  );
}

/* ----------------------------------------------------- one side is enough */

/** A wave from a zero at real part sigma, against a ceiling that falls like x^(beta - 1). */
export function OneSidedFigure() {
  const [sigma, setSigma] = useState(0.8);
  const beta = 0.6;
  const id = useId();
  const W = 560, H = 260, left = 44, right = 14, top = 18, bottom = 34;
  const plotW = W - left - right, plotH = H - top - bottom;
  const vMax = 14;
  // Everything is divided by the ceiling x^(beta-1), so the ceiling is the level line 1.
  const yMax = 3.2, yMin = -3.2;
  const sx = (v: number) => left + (v / vMax) * plotW;
  const sy = (y: number) => top + ((yMax - y) / (yMax - yMin)) * plotH;
  let path = "";
  let breaks = false;
  for (let i = 0; i <= 420; i++) {
    const v = (vMax * i) / 420;
    const value = 0.45 * Math.exp((sigma - beta) * v) * Math.cos(4.2 * v + 0.6);
    if (value > 1.0001) breaks = true;
    const y = Math.max(yMin - 0.5, Math.min(yMax + 0.5, value));
    path += `${i === 0 ? "M" : "L"}${sx(v).toFixed(1)},${sy(y).toFixed(1)}`;
  }
  const verdict = sigma > beta
    ? `A zero at real part ${sigma.toFixed(2)} lies to the right of ${beta.toFixed(2)}. Its wave grows faster than the ceiling allows and breaks through it${breaks ? "" : " further along than this picture reaches"}. The one-sided bound forbids this zero.`
    : `A zero at real part ${sigma.toFixed(2)} is not to the right of ${beta.toFixed(2)}. Its wave stays under this ceiling, so this ceiling cannot rule it out. The proof lowers the ceiling until its exponent is as close to one half as it likes, and then this zero is ruled out too.`;
  return (
    <figure className="rhm-figure is-wide">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t`}>
        <title id={`${id}-t`}>{verdict}</title>
        <defs><clipPath id={`${id}-c`}><rect x={left} y={top} width={plotW} height={plotH} /></clipPath></defs>
        <rect x={left} y={top} width={plotW} height={sy(1) - top} fill="hsl(var(--rhm-rose) / 0.1)" />
        <line x1={left} y1={sy(1)} x2={W - right} y2={sy(1)} stroke="hsl(var(--rhm-amber))" strokeWidth="1.6" />
        <text x={left + 6} y={top + 13} fontSize="12" fill="hsl(var(--rhm-amber-pale))" style={{ fontFamily: "var(--font-sans)" }}>above the amber line: forbidden</text>
        <line x1={left} y1={sy(0)} x2={W - right} y2={sy(0)} stroke="hsl(var(--rhm-stone) / 0.3)" />
        <text x={left + 4} y={H - bottom - 6} fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>no floor: the remainder may fall as far as it likes</text>
        <path d={path} fill="none" stroke={sigma > beta ? "hsl(var(--rhm-rose))" : "hsl(var(--rhm-cyan))"} strokeWidth="2" clipPath={`url(#${id}-c)`} />
        <text x={left + plotW / 2} y={H - 9} textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>further along the number line (log x) →</text>
        <text x={12} y={sy(1) + 4} fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-mono)" }}>1</text>
        <text x={12} y={sy(0) + 4} fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-mono)" }}>0</text>
      </svg>
      <div className="rhm-figure-controls">
        <div className="rhm-control">
          <label htmlFor={`${id}-s`}>Real part of a hypothetical zero <output>{sigma.toFixed(2)} {sigma > beta ? "· ruled out by this ceiling" : "· not ruled out by this ceiling"}</output></label>
          <input id={`${id}-s`} className={`rhm-range${sigma > beta ? " rhm-range-amber" : ""}`} type="range" min={0.5} max={0.95} step={0.01} value={sigma} style={rangeFill(sigma, 0.5, 0.95)} onChange={(event) => setSigma(Number(event.target.value))} />
        </div>
      </div>
      <figcaption role="status" aria-live="polite">
        <strong style={{ color: "hsl(var(--rhm-amber-pale))" }}>A sketch of one wave.</strong> The remainder is drawn divided by its ceiling, with the ceiling&rsquo;s exponent set to {beta.toFixed(2)} for the picture. {verdict}
      </figcaption>
    </figure>
  );
}

/* --------------------------------------------------------------- the mirror */

/** The functional equation as a mirror in the critical line. */
export function MirrorFigure() {
  const [re, setRe] = useState(0.78);
  const [im, setIm] = useState(0.55);
  const drag = useRef(false);
  const svg = useRef<SVGSVGElement | null>(null);
  const id = useId();
  const W = 420, H = 300, x0 = 60, x1 = 360, top = 30, bottom = 258;
  const sx = (r: number) => x0 + r * (x1 - x0);
  const sy = (i: number) => bottom - i * (bottom - top);
  const mirrorRe = 1 - re;
  const onLine = Math.abs(re - 0.5) < 0.006;
  const move = (event: PointerEvent) => {
    if (!drag.current) return;
    const box = svg.current!.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * W, y = ((event.clientY - box.top) / box.height) * H;
    let r = Math.max(0.03, Math.min(0.97, (x - x0) / (x1 - x0)));
    if (Math.abs(r - 0.5) < 0.025) r = 0.5;
    setRe(r);
    setIm(Math.max(0.08, Math.min(0.92, (bottom - y) / (bottom - top))));
  };
  const verdict = onLine
    ? "On the line the point is its own mirror image. Nothing forbids a zero here, and this is where every zero is."
    : re > 0.5
      ? "This point is to the right of the line. The theorem says no zero can be here."
      : "This point is to the left, so its mirror image is to the right, where no zero can be. So no zero can be here either.";
  return (
    <figure className="rhm-figure">
      <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="The critical strip with a movable point and its mirror image in the critical line" style={{ touchAction: "none" }} onPointerMove={move} onPointerUp={() => { drag.current = false; }} onPointerLeave={() => { drag.current = false; }}>
        <rect x={sx(0.5)} y={top} width={sx(1) - sx(0.5)} height={bottom - top} fill="hsl(var(--rhm-amber) / 0.1)" />
        <rect x={sx(0)} y={top} width={sx(0.5) - sx(0)} height={bottom - top} fill="hsl(var(--rhm-stone) / 0.05)" />
        <line x1={sx(0)} y1={top} x2={sx(0)} y2={bottom} stroke="hsl(var(--rhm-edge))" />
        <line x1={sx(1)} y1={top} x2={sx(1)} y2={bottom} stroke="hsl(var(--rhm-edge))" />
        <line x1={sx(0.5)} y1={top - 8} x2={sx(0.5)} y2={bottom + 8} stroke="hsl(var(--rhm-cyan))" strokeWidth="2" />
        <text x={sx(0.75)} y={top + 18} textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-amber-pale))" style={{ fontFamily: "var(--font-sans)" }}>cleared by the theorem</text>
        <text x={sx(0.25)} y={top + 18} textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-sans)" }}>cleared by the mirror</text>
        {[[0, "0"], [0.5, "1/2"], [1, "1"]].map(([r, label]) => <text key={label as string} x={sx(r as number)} y={bottom + 24} textAnchor="middle" fontSize="13" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-mono)" }}>{label}</text>)}
        <text x={sx(0.75)} y={bottom + 24} textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }}>real part</text>
        <line x1={sx(re)} y1={sy(im)} x2={sx(mirrorRe)} y2={sy(im)} stroke="hsl(var(--rhm-stone))" strokeDasharray="3 4" />
        <circle cx={sx(mirrorRe)} cy={sy(im)} r={7} fill="none" stroke={onLine ? "hsl(var(--rhm-cyan))" : "hsl(var(--rhm-rose))"} strokeWidth="2" />
        <text x={sx(mirrorRe)} y={sy(im) - 14} textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-sans)" }}>{onLine ? "" : "mirror image"}</text>
        <g tabIndex={0} role="slider" aria-label="A point in the critical strip. Left and right arrow keys move it across the strip." aria-valuemin={0.03} aria-valuemax={0.97} aria-valuenow={Number(re.toFixed(2))} aria-valuetext={`real part ${re.toFixed(2)}. ${verdict}`}
          onPointerDown={(event) => { drag.current = true; (event.target as Element).setPointerCapture?.(event.pointerId); }}
          onKeyDown={(event) => {
            const d = event.key === "ArrowLeft" ? -0.02 : event.key === "ArrowRight" ? 0.02 : 0;
            const e = event.key === "ArrowUp" ? 0.04 : event.key === "ArrowDown" ? -0.04 : 0;
            if (!d && !e) return;
            event.preventDefault();
            const next = Math.max(0.03, Math.min(0.97, Math.round((re + d) * 100) / 100));
            setRe(next);
            setIm(Math.max(0.08, Math.min(0.92, im + e)));
          }} style={{ cursor: "grab" }}>
          <circle cx={sx(re)} cy={sy(im)} r={18} fill="transparent" />
          <circle cx={sx(re)} cy={sy(im)} r={8} fill={onLine ? "hsl(var(--rhm-cyan))" : "hsl(var(--rhm-rose))"} stroke="hsl(var(--rhm-night))" strokeWidth="2.5" />
        </g>
        <text x={8} y={16} fontSize="12" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-mono)" }}>{`Re s = ${re.toFixed(2)}`}</text>
      </svg>
      <div className="rhm-figure-controls">
        <div className="rhm-control">
          <label htmlFor={`${id}-r`}>Real part of the point <output>{re.toFixed(2)} · mirror image at {mirrorRe.toFixed(2)}</output></label>
          <input id={`${id}-r`} className="rhm-range" type="range" min={0.03} max={0.97} step={0.01} value={re} style={rangeFill(re, 0.03, 0.97)} onChange={(event) => setRe(Number(event.target.value))} />
        </div>
      </div>
      <figcaption role="status" aria-live="polite">Drag the point across the strip, or use the slider. {verdict}</figcaption>
    </figure>
  );
}
