"use client";
/**
 * Room 3: walk up the critical line and watch zeta pass through zero.
 * Left, the height of the function along the line. Right, the path its value
 * traces in the complex plane, which runs through the origin at every zero.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import LineChart, { type Series } from "./line-chart";
import { riemannSiegelTheta, zeta } from "@/lib/rh-museum/numerics";
import zerosData from "@/data/rh-museum/zeros.json";
import { drawLamp, formatNumber, rangeFill, strokeLight, useCanvas, useNearViewport, useReducedMotion, type Frame } from "./canvas";

const T_MAX = 100, DT = 0.02, WINDOW = 36, TRAIL = 9;
const SIGMAS = [0.5, 0.6, 0.75, 1];
const zeros = zerosData.zeros.filter((gamma) => gamma < T_MAX);

interface Track { ts: Float64Array; re: Float64Array; im: Float64Array; abs: Float64Array; z: Float64Array }
function computeTrack(sigma: number): Track {
  const n = Math.round(T_MAX / DT) + 1;
  const track: Track = { ts: new Float64Array(n), re: new Float64Array(n), im: new Float64Array(n), abs: new Float64Array(n), z: new Float64Array(n) };
  for (let i = 0; i < n; i++) {
    const t = i * DT;
    const [re, im] = zeta(sigma, t);
    track.ts[i] = t; track.re[i] = re; track.im[i] = im; track.abs[i] = Math.hypot(re, im);
    if (sigma === 0.5) { const theta = riemannSiegelTheta(t); track.z[i] = re * Math.cos(theta) - im * Math.sin(theta); }
  }
  return track;
}

export default function LandscapeExhibit() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [t, setT] = useState(9);
  const [sigma, setSigma] = useState(0.5);
  const [walking, setWalking] = useState(false);
  const tRef = useRef(t);
  tRef.current = t;

  const tracks = useMemo(() => (near ? new Map<number, Track>() : null), [near]);
  const track = useMemo(() => {
    if (!tracks) return null;
    if (!tracks.has(sigma)) tracks.set(sigma, computeTrack(sigma));
    return tracks.get(sigma)!;
  }, [tracks, sigma]);
  const line = useMemo(() => {
    if (!tracks) return null;
    if (!tracks.has(0.5)) tracks.set(0.5, computeTrack(0.5));
    return tracks.get(0.5)!;
  }, [tracks]);

  useEffect(() => {
    if (!walking) return;
    if (reduced) { setWalking(false); return; }
    let last = performance.now(), frame = 0;
    const step = (now: number) => {
      const next = tRef.current + ((now - last) / 1000) * 2.2;
      last = now;
      if (next >= T_MAX) { setT(T_MAX); setWalking(false); return; }
      setT(next);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [walking, reduced]);

  const index = Math.max(0, Math.min(Math.round(t / DT), Math.round(T_MAX / DT)));
  const value = track ? { re: track.re[index], im: track.im[index], abs: track.abs[index] } : null;
  const passed = zeros.filter((gamma) => gamma <= t + 1e-9).length;
  const nextZero = zeros.find((gamma) => gamma > t + 1e-6);
  const previousZero = [...zeros].reverse().find((gamma) => gamma < t - 1e-6);
  const atZero = zeros.some((gamma) => Math.abs(gamma - t) < 0.011);

  const drawSpiral = (frame: Frame) => {
    const { ctx, width, height, palette } = frame;
    if (!track) return;
    const scale = Math.min(width / 9.5, height / 8.2);
    const ox = width * 0.36, oy = height / 2;
    const px = (x: number) => ox + x * scale, py = (y: number) => oy - y * scale;
    ctx.lineWidth = 1;
    ctx.strokeStyle = palette.alpha("stone", 0.22);
    ctx.beginPath(); ctx.moveTo(0, oy + 0.5); ctx.lineTo(width, oy + 0.5); ctx.moveTo(ox + 0.5, 0); ctx.lineTo(ox + 0.5, height); ctx.stroke();
    ctx.strokeStyle = palette.alpha("stone", 0.1);
    const well = ctx.createRadialGradient(ox, oy, 0, ox, oy, 4.4 * scale);
    well.addColorStop(0, palette.alpha("cyan", 0.13)); well.addColorStop(0.35, palette.alpha("cyan", 0.035)); well.addColorStop(1, palette.alpha("cyan", 0));
    ctx.fillStyle = well; ctx.fillRect(0, 0, width, height);
    for (const r of [1, 2, 3, 4]) { ctx.beginPath(); ctx.arc(ox, oy, r * scale, 0, 7); ctx.stroke(); }
    ctx.font = `11px ${palette.mono}`; ctx.fillStyle = palette.stoneDim; ctx.textBaseline = "top";
    ctx.fillText("1", px(1) + 3, oy + 4); ctx.fillText("2", px(2) + 3, oy + 4); ctx.fillText("3", px(3) + 3, oy + 4);
    ctx.fillText("0", ox + 4, oy + 4);
    const from = Math.max(0, index - Math.round(TRAIL / DT));
    const colour = sigma === 0.5 ? "cyan" : "rose";
    // the path, brightest where it has just been
    const piece = 9; ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (let i = from; i < index; i += piece) {
      const end = Math.min(index, i + piece), age = (index - end) / (index - from || 1), light = (1 - age) ** 1.4;
      const path = new Path2D(); path.moveTo(px(track.re[i]), py(track.im[i]));
      for (let j = i + 1; j <= end; j++) path.lineTo(px(track.re[j]), py(track.im[j]));
      strokeLight(ctx, path, (a) => palette.alpha(colour, a * (0.95 * light + 0.04)), 2.6 - 1.4 * age, light);
    }
    ctx.lineCap = "butt";
    // the origin: where a zero is
    if (atZero && sigma === 0.5) drawLamp(ctx, ox, oy, 6, (a) => palette.alpha("amber", a), 11);
    ctx.strokeStyle = atZero && sigma === 0.5 ? palette.amberPale : palette.amber; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(ox, oy, atZero && sigma === 0.5 ? 9 : 5, 0, 7); ctx.stroke();
    drawLamp(ctx, px(track.re[index]), py(track.im[index]), 5, (a) => palette.alpha(colour, a), 7);
    ctx.fillStyle = palette.stoneDim; ctx.font = `12px ${palette.sans}`; ctx.textBaseline = "bottom";
    ctx.fillText("the value of ζ, drawn in the complex plane", 10, height - 8);
  };
  const { ref: spiralRef, redraw } = useCanvas(drawSpiral);
  useEffect(() => { redraw(); });

  const windowStart = Math.max(0, Math.min(T_MAX - WINDOW, t - WINDOW * 0.6));
  const series: Series[] = line ? [
    { xs: line.ts, ys: line.z, colour: "cyan", glow: true, width: 1.8 },
    ...(sigma !== 0.5 && track ? [{ xs: track.ts, ys: track.abs, colour: "rose" as const, width: 1.8 }] : []),
  ] : [];
  const complex = value ? (atZero && sigma === 0.5 ? "0, to the accuracy drawn" : `${value.re < 0 ? "−" : ""}${formatNumber(Math.abs(value.re), 3)} ${value.im < 0 ? "−" : "+"} ${formatNumber(Math.abs(value.im), 3)}i`) : "";
  const status = !value ? "The walk is prepared when it comes into view."
    : sigma === 0.5
      ? `Height ${formatNumber(t, 2)} on the critical line. ${atZero ? `The function is zero here: this is zero number ${passed}.` : `The function is ${complex}, at distance ${formatNumber(value.abs, 3)} from zero.`} ${atZero ? "" : `${passed} ${passed === 1 ? "zero" : "zeros"} passed so far${nextZero ? `, the next at height ${nextZero.toFixed(4)}` : ""}.`}`
      : `Height ${formatNumber(t, 2)} on the line with real part ${sigma}. The function is ${complex}, at distance ${formatNumber(value.abs, 3)} from zero. Off the critical line it does not reach zero.`;
  const go = (value: number) => { setWalking(false); setT(Math.max(0, Math.min(T_MAX, value))); };

  return (
    <div className="rhm-stage" ref={ref}>
      <div className="rhm-stage-head">
        <div className="rhm-legend" aria-hidden="true">
          <span className="is-approx"><i />ζ on the critical line, turned so it can be drawn as one curve (Hardy&rsquo;s Z)</span>
          {sigma !== 0.5 && <span className="is-false"><i />size of ζ on the line with real part {sigma}</span>}
        </div>
        <p className="rhm-readout" aria-hidden="true">t = <b>{formatNumber(t, 2)}</b> · ζ = <b>{complex}</b></p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 22rem), 1fr))" }}>
        <div className="rhm-stage-canvas" style={{ height: "clamp(15rem, 34vw, 22rem)" }}>
          {line && <LineChart series={series} xRange={[windowStart, windowStart + WINDOW]} yRange={[-4.6, 4.6]} marks={zeros.map((x) => ({ x, colour: "cyan" as const }))} cursor={t} label={`Graph of the zeta function along the critical line between heights ${Math.round(windowStart)} and ${Math.round(windowStart + WINDOW)}. It crosses zero at each marked zero. ${status}`} xLabel="height t on the line" />}
        </div>
        <div className="rhm-stage-canvas" style={{ height: "clamp(15rem, 34vw, 22rem)", borderLeft: "1px solid hsl(var(--rhm-edge-soft))" }}>
          <canvas ref={spiralRef} role="img" aria-label={`The path traced by the value of zeta in the complex plane over the last ${TRAIL} units of height. On the critical line the path runs through the origin at each zero. ${status}`} />
        </div>
      </div>
      <div className="rhm-stage-bar">
        <div className="rhm-controls">
          <div className="rhm-control is-full">
            <label htmlFor="landscape-t">Height on the line <output>{formatNumber(t, 2)} · {sigma === 0.5 ? `${passed} of ${zeros.length} zeros passed` : `level with ${passed} of the ${zeros.length} zeros on the critical line`}</output></label>
            <input id="landscape-t" className="rhm-range" type="range" min={0} max={T_MAX} step={0.01} value={t} style={rangeFill(t, 0, T_MAX)} onChange={(event) => go(Number(event.target.value))} aria-describedby="landscape-status" />
          </div>
          <div className="rhm-control-buttons">
            <button type="button" className="rhm-btn" onClick={() => previousZero !== undefined && go(previousZero)} disabled={previousZero === undefined}>{sigma === 0.5 ? "Previous zero" : "Previous zero height"}</button>
            <button type="button" className="rhm-btn" onClick={() => nextZero !== undefined && go(nextZero)} disabled={nextZero === undefined}>{sigma === 0.5 ? "Next zero" : "Next zero height"}</button>
            <button type="button" className="rhm-btn rhm-btn-primary" aria-pressed={walking} onClick={() => { if (t >= T_MAX) setT(0); setWalking(!walking); }} disabled={reduced}>{reduced ? "Walking is off (reduced motion)" : walking ? "Stop" : "Walk up the line"}</button>
          </div>
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">Which vertical line to walk</span>
            <div className="rhm-seg" role="group" aria-label="Real part of the line being walked">
              {SIGMAS.map((value) => <button key={value} type="button" aria-pressed={sigma === value} onClick={() => setSigma(value)}>{value === 0.5 ? "½, the critical line" : `real part ${value}`}</button>)}
            </div>
          </div>
        </div>
        <p id="landscape-status" className="rhm-caption" role="status" aria-live={walking ? "off" : "polite"}>{status}{reduced ? " Automatic walking is switched off because your device asks for reduced motion. Use the slider or the zero buttons." : ""}</p>
      </div>
      <p className="rhm-numeric-note"><strong>Numerical illustration</strong><span>The function is computed in your browser by Euler–Maclaurin summation and checked in the site&rsquo;s tests against independently computed zeros. Watching twenty-nine zeros proves nothing about the rest.</span></p>
    </div>
  );
}
