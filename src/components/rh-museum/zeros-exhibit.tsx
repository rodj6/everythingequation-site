"use client";
/** Room 2, the signature exhibit: add zeta zeros one at a time and watch the prime staircase form. */
import { useEffect, useMemo, useRef, useState } from "react";
import ZerosChart, { zetaZeros, type ChartProbe, type ChartState, type ChartView } from "./zeros-chart";
import { evalStaircase, piExplicit, piStaircase, psiExplicit, psiStaircase } from "@/lib/rh-museum/numerics";
import { formatNumber, rangeFill, useReducedMotion } from "./canvas";

const RANGES = [30, 100, 300, 1000];
const MAX = zetaZeros.length;
const viewNames: Record<ChartView, { short: string; exact: string; formula: string }> = {
  psi: { short: "ψ(x)", exact: "the primes, counted exactly with weights (ψ)", formula: "the formula" },
  pi: { short: "π(x)", exact: "the primes, counted exactly (π)", formula: "Riemann's formula" },
};

export default function ZerosExhibit() {
  const reduced = useReducedMotion();
  const [view, setView] = useState<ChartView>("psi");
  const [xMax, setXMax] = useState(100);
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [state, setState] = useState<ChartState | null>(null);
  const [probe, setProbe] = useState<ChartProbe | null>(null);
  const countRef = useRef(0);
  countRef.current = count;

  useEffect(() => {
    if (!playing) return;
    if (reduced) { setCount(MAX); setPlaying(false); return; }
    const timer = window.setInterval(() => {
      const current = countRef.current;
      if (current >= MAX) { setPlaying(false); return; }
      // slow at first, so the first waves can be seen one by one
      setCount(Math.min(MAX, current + (current < 12 ? 1 : current < 60 ? 2 : current < 250 ? 6 : 15)));
    }, countRef.current < 12 ? 420 : 90);
    return () => window.clearInterval(timer);
  }, [playing, reduced, count < 12]); // eslint-disable-line react-hooks/exhaustive-deps

  const change = (next: number) => { setPlaying(false); setCount(Math.max(0, Math.min(MAX, Math.round(next)))); };
  const names = viewNames[view];
  const gamma = count > 0 ? zetaZeros[count - 1] : null;

  const table = useMemo(() => {
    const stairs = (view === "psi" ? psiStaircase : piStaircase)(xMax);
    const explicit = view === "psi" ? psiExplicit : piExplicit;
    return [0.105, 0.205, 0.355, 0.505, 0.705, 0.905].map((fraction) => {
      const x = Math.max(2.5, Math.round(fraction * xMax) + 0.5);
      return { x, exact: evalStaircase(stairs, x), formula: explicit(x, zetaZeros, count) };
    });
  }, [view, xMax, count]);

  const summary = state && state.applied !== count
    ? `Adding waves: ${state.applied.toLocaleString("en-GB")} of ${count.toLocaleString("en-GB")} zeros so far.`
    : state
    ? `${state.applied === 0 ? "No zeros in use: the cyan curve is the smooth trend alone." : `Using ${state.applied.toLocaleString("en-GB")} ${state.applied === 1 ? "zero" : "zeros"}, up to height ${zetaZeros[state.applied - 1].toFixed(2)}.`} Average gap between ${names.formula} and the exact count on this range: ${formatNumber(state.meanGap, 3)}.`
    : "Loading the first thousand zeros.";

  return (
    <div className="rhm-stage">
      <div className="rhm-stage-head">
        <div className="rhm-legend" aria-hidden="true">
          <span className="is-exact"><i />{names.exact}</span>
          <span className="is-approx"><i />{names.formula}, {count.toLocaleString("en-GB")} {count === 1 ? "zero" : "zeros"}</span>
          <span className="is-smooth"><i />no zeros</span>
        </div>
        <p className="rhm-readout" aria-hidden="true">
          {probe ? <>x = {formatNumber(probe.x, 1)} · formula <b>{formatNumber(probe.approx, 3)}</b> · exact <em>{formatNumber(probe.exact, 3)}</em></> : <>move over or touch the chart to read values</>}
        </p>
      </div>
      <div className="rhm-stage-canvas" style={{ height: "clamp(20rem, 52vw, 34rem)" }}>
        <ZerosChart view={view} xMax={xMax} count={count} showWave label={`${names.exact} for x up to ${xMax}, drawn as a staircase, with ${names.formula} using ${count} zeros drawn over it. ${summary}`} onState={setState} onProbe={setProbe} />
      </div>
      <div className="rhm-stage-bar">
        <div className="rhm-controls">
          <div className="rhm-control is-full">
            <label htmlFor="zeros-count">Zeros in the sum <output>{count.toLocaleString("en-GB")}{gamma ? ` · the last one at height ${gamma.toFixed(6)}` : ""}</output></label>
            <input id="zeros-count" className="rhm-range" type="range" min={0} max={MAX} step={1} value={count} style={rangeFill(count, 0, MAX)} onChange={(event) => change(Number(event.target.value))} aria-describedby="zeros-summary" />
          </div>
          <div className="rhm-control-buttons">
            <button type="button" className="rhm-btn" onClick={() => change(count - 1)} disabled={count <= 0} aria-label="Remove one zero">− 1</button>
            <button type="button" className="rhm-btn" onClick={() => change(count + 1)} disabled={count >= MAX} aria-label="Add one zero">+ 1 zero</button>
            <button type="button" className="rhm-btn rhm-btn-primary" aria-pressed={playing} onClick={() => { if (count >= MAX) setCount(0); setPlaying(!playing); }}>{playing ? "Pause" : count >= MAX ? "Play again" : "Play"}</button>
            <button type="button" className="rhm-btn rhm-btn-ghost" onClick={() => change(0)}>Reset</button>
          </div>
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">Jump to</span>
            <div className="rhm-seg" role="group" aria-label="Jump to a number of zeros">
              {[1, 10, 100, 1000].map((value) => <button key={value} type="button" aria-pressed={count === value} onClick={() => change(value)}>{value.toLocaleString("en-GB")}</button>)}
            </div>
          </div>
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">What is counted</span>
            <div className="rhm-seg" role="group" aria-label="What is counted">
              <button type="button" aria-pressed={view === "psi"} onClick={() => setView("psi")}>primes, weighted (ψ)</button>
              <button type="button" aria-pressed={view === "pi"} onClick={() => setView("pi")}>primes, counted (π)</button>
            </div>
          </div>
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">How far along the number line</span>
            <div className="rhm-seg" role="group" aria-label="Range of x">
              {RANGES.map((value) => <button key={value} type="button" aria-pressed={xMax === value} onClick={() => setXMax(value)}>to {value.toLocaleString("en-GB")}</button>)}
            </div>
          </div>
        </div>
        <p id="zeros-summary" className="rhm-caption" role="status" aria-live="polite">{summary}</p>
        <details className="rhm-alt-table">
          <summary>The same picture as a table of numbers</summary>
          <div className="rhm-table-scroll">
            <table className="rhm-table">
              <caption className="rhm-visually-hidden">{names.short} at six sample points: exact value, and {names.formula} with {count} zeros</caption>
              <thead><tr><th scope="col" className="num">x</th><th scope="col" className="num">Exact</th><th scope="col" className="num">Formula, {count.toLocaleString("en-GB")} zeros</th><th scope="col" className="num">Gap</th></tr></thead>
              <tbody>
                {table.map((row) => (
                  <tr key={row.x}><td className="num">{row.x}</td><td className="num">{formatNumber(row.exact, 4)}</td><td className="num">{formatNumber(row.formula, 4)}</td><td className="num">{formatNumber(row.formula - row.exact, 4)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
      <p className="rhm-numeric-note"><strong>Numerical illustration</strong><span>The zeros were computed numerically and the sums are checked against exact prime counts in the site&rsquo;s tests. The picture is not the proof and the proof does not use it.</span></p>
    </div>
  );
}
