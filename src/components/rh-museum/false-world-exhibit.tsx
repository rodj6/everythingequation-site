"use client";
/** Room 4: a hypothetical zero off the critical line, and what it would do to the prime count. */
import { useMemo, useRef, useState, type PointerEvent } from "react";
import LineChart, { type Series } from "./line-chart";
import { psiWave } from "@/lib/rh-museum/numerics";
import zerosData from "@/data/rh-museum/zeros.json";
import { formatNumber, rangeFill, useNearViewport } from "./canvas";

const TRUE_ZEROS = zerosData.zeros.slice(0, 30);
const RANGES = [4, 8, 12];
const RANGE_NAMES: Record<number, string> = { 4: "ten thousand", 8: "a hundred million", 12: "a trillion" };
const SAMPLES = 4200;
const B_MIN = 0.5, B_MAX = 0.95, G_MIN = 8, G_MAX = 60;

export default function FalseWorldExhibit() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const [beta, setBeta] = useState(0.5);
  const [gamma, setGamma] = useState(17.5);
  const [power, setPower] = useState(8);
  const drag = useRef(false);
  const svg = useRef<SVGSVGElement | null>(null);

  const real = useMemo(() => {
    if (!near) return null;
    const xs = new Float64Array(SAMPLES), ys = new Float64Array(SAMPLES);
    for (let i = 0; i < SAMPLES; i++) {
      const x = Math.pow(10, 1 + ((power - 1) * i) / (SAMPLES - 1));
      let total = 0;
      for (const g of TRUE_ZEROS) total += psiWave(x, g);
      xs[i] = x; ys[i] = total / Math.sqrt(x);
    }
    return { xs, ys };
  }, [near, power]);

  const off = beta > 0.5005;
  const world = useMemo(() => {
    if (!real) return null;
    const ys = new Float64Array(SAMPLES);
    let peak = 2.4;
    for (let i = 0; i < SAMPLES; i++) {
      const x = real.xs[i];
      // A zero off the line comes with its mirror image at 1 - beta, by the functional equation.
      const stray = off ? (psiWave(x, gamma, beta) + psiWave(x, gamma, 1 - beta)) / Math.sqrt(x) : 0;
      ys[i] = real.ys[i] + stray;
      peak = Math.max(peak, Math.abs(ys[i]));
    }
    return { ys, peak };
  }, [real, beta, gamma, off]);

  const X = Math.pow(10, power);
  const strayAtEnd = off ? (2 * Math.pow(X, beta - 0.5)) / Math.hypot(beta, gamma) : 0;
  const series: Series[] = real && world ? [
    ...(off ? [{ xs: real.xs, ys: world.ys, colour: "rose" as const, width: 1.1 }] : []),
    { xs: real.xs, ys: real.ys, colour: "cyan", width: 1.1 },
  ] : [];
  const span = world ? world.peak * 1.1 : 3;

  // the strip in which the zero is dragged
  const W = 300, H = 230, x0 = 46, x1 = 276, top = 16, bottom = 196;
  const sx = (b: number) => x0 + b * (x1 - x0), sy = (g: number) => bottom - ((g - G_MIN) / (G_MAX - G_MIN)) * (bottom - top);
  const move = (event: PointerEvent) => {
    if (!drag.current) return;
    const box = svg.current!.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W, py = ((event.clientY - box.top) / box.height) * H;
    let b = Math.max(B_MIN, Math.min(B_MAX, (px - x0) / (x1 - x0)));
    if (b < 0.52) b = 0.5;
    setBeta(Math.round(b * 100) / 100);
    setGamma(Math.max(G_MIN, Math.min(G_MAX, Math.round((G_MIN + ((bottom - py) / (bottom - top)) * (G_MAX - G_MIN)) * 2) / 2)));
  };
  const status = !off
    ? "The stray zero is on the line, so this is the real world, drawn with its first 30 zeros. Measured in units of the square root of x, their contribution stays inside a narrow band on every range shown here."
    : `A zero at real part ${beta.toFixed(2)} and height ${gamma.toFixed(1)}, with its mirror twin on the other side of the line. Its wave grows like x to the power ${beta.toFixed(2)}. By ${RANGE_NAMES[power]} it is about ${formatNumber(strayAtEnd, strayAtEnd < 10 ? 1 : 0)} times the square root of x, against a band of about 1 for the 30 true zeros.`;

  return (
    <div className="rhm-stage" ref={ref}>
      <div className="rhm-stage-head">
        <div className="rhm-legend" aria-hidden="true">
          <span className="is-approx"><i />the real world: the first 30 true zeros</span>
          {off && <span className="is-false"><i />a world with one stray zero</span>}
        </div>
        <p className="rhm-readout" aria-hidden="true">{off ? <>stray wave at {RANGE_NAMES[power]}: <b>{formatNumber(strayAtEnd, strayAtEnd < 10 ? 1 : 0)} × √x</b></> : <>drag the amber point to the right</>}</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 17rem), 1fr))", alignItems: "stretch" }}>
        <div style={{ borderRight: "1px solid hsl(var(--rhm-edge-soft))", padding: "0.5rem 0.25rem 0" }}>
          <svg ref={svg} viewBox={`0 0 ${W} ${H}`} role="group" aria-label="The upper part of the critical strip, with a movable hypothetical zero" style={{ touchAction: "none", width: "100%", maxHeight: "20rem" }} onPointerMove={move} onPointerUp={() => { drag.current = false; }} onPointerLeave={() => { drag.current = false; }}>
            <rect x={sx(0)} y={top} width={sx(1) - sx(0)} height={bottom - top} fill="hsl(var(--rhm-stone) / 0.05)" stroke="hsl(var(--rhm-edge))" />
            <rect x={sx(0.5)} y={top} width={sx(1) - sx(0.5)} height={bottom - top} fill="hsl(var(--rhm-rose) / 0.07)" />
            <line x1={sx(0.5)} y1={top - 6} x2={sx(0.5)} y2={bottom + 6} stroke="hsl(var(--rhm-cyan))" strokeWidth="1.8" />
            {TRUE_ZEROS.filter((g) => g < G_MAX).map((g) => <circle key={g} cx={sx(0.5)} cy={sy(g)} r="3.2" fill="hsl(var(--rhm-cyan))" />)}
            {[[0, "0"], [0.5, "1/2"], [1, "1"]].map(([b, label]) => <text key={label as string} x={sx(b as number)} y={bottom + 20} textAnchor="middle" fontSize="12" fill="hsl(var(--rhm-stone))" style={{ fontFamily: "var(--font-mono)" }}>{label}</text>)}
            <text x={sx(0.75)} y={top + 14} textAnchor="middle" fontSize="11" fill="hsl(var(--rhm-rose))" style={{ fontFamily: "var(--font-sans)" }}>forbidden</text>
            <text x={10} y={(top + bottom) / 2} fontSize="11" fill="hsl(var(--rhm-stone-dim))" style={{ fontFamily: "var(--font-sans)" }} transform={`rotate(-90 10 ${(top + bottom) / 2})`} textAnchor="middle">height</text>
            {off && <><line x1={sx(beta)} y1={sy(gamma)} x2={sx(1 - beta)} y2={sy(gamma)} stroke="hsl(var(--rhm-stone))" strokeDasharray="3 4" /><circle cx={sx(1 - beta)} cy={sy(gamma)} r="6" fill="none" stroke="hsl(var(--rhm-rose))" strokeWidth="1.8" /></>}
            <g tabIndex={0} role="slider" aria-label="Hypothetical zero. Left and right arrows change its real part, up and down its height." aria-valuemin={B_MIN} aria-valuemax={B_MAX} aria-valuenow={beta} aria-valuetext={status} style={{ cursor: "grab" }}
              onPointerDown={(event) => { drag.current = true; (event.target as Element).setPointerCapture?.(event.pointerId); }}
              onKeyDown={(event) => {
                const db = event.key === "ArrowRight" ? 0.01 : event.key === "ArrowLeft" ? -0.01 : 0, dg = event.key === "ArrowUp" ? 0.5 : event.key === "ArrowDown" ? -0.5 : 0;
                if (!db && !dg) return;
                event.preventDefault();
                setBeta(Math.max(B_MIN, Math.min(B_MAX, Math.round((beta + db) * 100) / 100)));
                setGamma(Math.max(G_MIN, Math.min(G_MAX, gamma + dg)));
              }}>
              <circle cx={sx(beta)} cy={sy(gamma)} r="18" fill="transparent" />
              <circle cx={sx(beta)} cy={sy(gamma)} r="7.5" fill={off ? "hsl(var(--rhm-rose))" : "hsl(var(--rhm-amber))"} stroke="hsl(var(--rhm-night))" strokeWidth="2.5" />
            </g>
          </svg>
        </div>
        <div className="rhm-stage-canvas" style={{ height: "clamp(15rem, 36vw, 22rem)", gridColumn: "span 2" }}>
          {real && <LineChart series={series} xRange={[10, X]} yRange={[-span, span]} logX label={`The error in the prime count psi of x minus x, divided by the square root of x, for x up to ${RANGE_NAMES[power]}. ${status}`} xLabel="x, on a logarithmic scale · error measured in units of √x" />}
        </div>
      </div>
      <div className="rhm-stage-bar">
        <div className="rhm-controls">
          <div className="rhm-control">
            <label htmlFor="false-beta">Real part of the stray zero <output>{beta.toFixed(2)}{off ? "" : " · on the line"}</output></label>
            <input id="false-beta" className="rhm-range rhm-range-amber" type="range" min={B_MIN} max={B_MAX} step={0.01} value={beta} style={rangeFill(beta, B_MIN, B_MAX)} onChange={(event) => setBeta(Number(event.target.value))} aria-describedby="false-status" />
          </div>
          <div className="rhm-control">
            <label htmlFor="false-gamma">Its height <output>{gamma.toFixed(1)}</output></label>
            <input id="false-gamma" className="rhm-range rhm-range-amber" type="range" min={G_MIN} max={G_MAX} step={0.5} value={gamma} style={rangeFill(gamma, G_MIN, G_MAX)} onChange={(event) => setGamma(Number(event.target.value))} />
          </div>
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">How far to look</span>
            <div className="rhm-seg" role="group" aria-label="Range of x">
              {RANGES.map((value) => <button key={value} type="button" aria-pressed={power === value} onClick={() => setPower(value)}>to {RANGE_NAMES[value]}</button>)}
            </div>
          </div>
          <div className="rhm-control-buttons"><button type="button" className="rhm-btn rhm-btn-ghost" onClick={() => setBeta(0.5)} disabled={!off}>Put it back on the line</button></div>
        </div>
        <p id="false-status" className="rhm-caption" role="status" aria-live="polite">{status}</p>
      </div>
      <p className="rhm-numeric-note"><strong>Hypothetical</strong><span>The rose curve belongs to a world that does not exist. The theorem says no zero has real part greater than ½. The cyan curve uses the first 30 true zeros in the explicit formula.</span></p>
    </div>
  );
}
