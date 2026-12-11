"use client";
/**
 * The entrance: The Critical Ridge, brought to life.
 *
 * Overlays drawn in code over the artwork: zeros igniting up the cyan line at
 * their true relative heights, lamp light following the pointer across the
 * granite, the carved sunburst warming as more zeros are lit. Under the ridge
 * the same control drives real mathematics: each lit zero adds one wave to
 * Riemann's formula for the prime count.
 */
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import ZerosChart, { zetaZeros, type ChartState } from "./zeros-chart";
import { formatNumber, rangeFill, useCanvas, useReducedMotion, type Frame } from "./canvas";

export interface Hotspot {
  x: number;
  y: number;
  kicker: string;
  label: string;
  href: string;
  line?: boolean;
}

interface Props {
  artwork: { src: string; srcSmall: string; width: number; height: number; alt: string };
  hotspots: Hotspot[];
  fullExhibitHref: string;
  children: ReactNode;
}

/** Where the cyan line sits in the artwork, as fractions of its width and height. */
const LINE = { x: 0.5223, top: 0.2886, bottom: 0.676 };
/** Height on the critical line that the top of the carved line stands for. Ten zeros lie below it. */
const LINE_HEIGHT = 52;
const SUNBURST = { x: 0.884, y: 0.468, r: 0.15 };
const ON_RIDGE = zetaZeros.filter((gamma) => gamma < LINE_HEIGHT).length;
const LOBBY_MAX = 120;
const OPENING = ON_RIDGE;
const X_MAX = 40;

export default function LobbyExperience({ artwork, hotspots, fullExhibitHref, children }: Props) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [state, setState] = useState<ChartState | null>(null);
  const [awake, setAwake] = useState(false);
  const [lit2, setLit] = useState(false);
  const countRef = useRef(0);
  const flare = useRef<{ index: number; start: number }>({ index: -1, start: 0 });
  const ridgeRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const touched = useRef(false);

  const draw = (frame: Frame) => {
    const { ctx, width, height, palette } = frame;
    const lineX = LINE.x * width, y0 = LINE.bottom * height, y1 = LINE.top * height;
    const onRidge = Math.min(countRef.current, ON_RIDGE);
    const now = performance.now();
    // the line gathers light as zeros are lit
    const glow = ctx.createLinearGradient(0, y0, 0, y1);
    const strength = 0.12 + 0.5 * (onRidge / ON_RIDGE);
    glow.addColorStop(0, palette.alpha("cyan", strength * 0.5));
    glow.addColorStop(1, palette.alpha("cyan", strength));
    ctx.strokeStyle = glow;
    ctx.lineWidth = Math.max(2, width * 0.0022);
    ctx.shadowColor = palette.alpha("cyan", 0.9);
    ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.moveTo(lineX, y0); ctx.lineTo(lineX, y1); ctx.stroke();
    ctx.shadowBlur = 0;
    // zeros, at their true relative heights
    const unit = Math.max(4, width * 0.0052);
    ctx.font = `${Math.max(10, Math.min(12, width * 0.009))}px ${palette.mono}`;
    ctx.textBaseline = "middle";
    for (let k = 0; k < onRidge; k++) {
      const y = y0 - (zetaZeros[k] / LINE_HEIGHT) * (y0 - y1);
      let boost = 0;
      if (flare.current.index === k) {
        const t = (now - flare.current.start) / 650;
        if (t < 1) {
          boost = 1 - t;
          ctx.strokeStyle = palette.alpha("cyan", 0.75 * (1 - t));
          ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(lineX, y, unit * (1.5 + 5.5 * t), 0, 7); ctx.stroke();
        }
      }
      const radius = unit * (2.6 + 2.4 * boost);
      const halo = ctx.createRadialGradient(lineX, y, 0, lineX, y, radius);
      halo.addColorStop(0, palette.alpha("cyan", 0.95));
      halo.addColorStop(0.35, palette.alpha("cyan", 0.4));
      halo.addColorStop(1, palette.alpha("cyan", 0));
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(lineX, y, radius, 0, 7); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(lineX, y, unit * 0.5, 0, 7); ctx.fill();
      ctx.fillStyle = palette.alpha("cyan", 0.95);
      ctx.textAlign = k % 2 ? "right" : "left";
      ctx.fillText(zetaZeros[k].toFixed(2), lineX + (k % 2 ? -1 : 1) * unit * 2.4, y);
    }
    // the sunburst warms as the zeros add up
    const warmth = 1 - Math.exp(-countRef.current / 22);
    if (warmth > 0.01) {
      const cx = SUNBURST.x * width, cy = SUNBURST.y * height, r = SUNBURST.r * width;
      const sun = ctx.createRadialGradient(cx, cy, r * 0.05, cx, cy, r);
      sun.addColorStop(0, palette.alpha("amber", 0.55 * warmth));
      sun.addColorStop(0.5, palette.alpha("amber", 0.22 * warmth));
      sun.addColorStop(1, palette.alpha("amber", 0));
      ctx.fillStyle = sun;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
    }
    if (flare.current.index >= 0 && now - flare.current.start < 650) requestAnimationFrame(() => redraw());
  };
  const { ref: overlayRef, redraw } = useCanvas(draw);

  const apply = (next: number, fromUser: boolean) => {
    const clamped = Math.max(0, Math.min(LOBBY_MAX, Math.round(next)));
    if (fromUser) { touched.current = true; setPlaying(false); }
    if (clamped > countRef.current && clamped <= ON_RIDGE && !reduced) flare.current = { index: clamped - 1, start: performance.now() };
    countRef.current = clamped;
    setCount(clamped);
    redraw();
  };

  // First visit: the ridge wakes, ten zeros ignite one after another, and the staircase starts to form.
  useEffect(() => {
    const ridge = ridgeRef.current, scroller = scrollRef.current;
    if (scroller && ridge && scroller.scrollWidth > scroller.clientWidth) scroller.scrollLeft = LINE.x * scroller.scrollWidth - scroller.clientWidth / 2;
    setAwake(true);
    if (reduced) { apply(OPENING, false); return; }
    // Ten slow ignitions on the ridge, each adding its wave to the chart beside the headline. Then it stops and waits for the visitor.
    let k = 0, timer = 0;
    const tick = () => {
      if (touched.current) return;
      k++;
      apply(k, false);
      if (k < OPENING) timer = window.setTimeout(tick, 520);
    };
    timer = window.setTimeout(tick, 700);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  // Play: sweep on from the current count.
  useEffect(() => {
    if (!playing) return;
    if (reduced) { apply(LOBBY_MAX, false); setPlaying(false); return; }
    const timer = window.setInterval(() => {
      if (countRef.current >= LOBBY_MAX) { setPlaying(false); return; }
      apply(countRef.current + 1, false);
    }, 110);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, reduced]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${((event.clientX - box.left) / box.width) * 100}%`);
    event.currentTarget.style.setProperty("--my", `${((event.clientY - box.top) / box.height) * 100}%`);
    if (!lit2) setLit(true);
  };

  const above = Math.max(0, count - ON_RIDGE);
  const summary = state
    ? `${state.applied === 0 ? "No zeros lit. The dashed curve is the smooth guess with no zeros in it." : `${state.applied} ${state.applied === 1 ? "zero" : "zeros"} lit.`} The formula now misses the true count by ${formatNumber(state.meanGap, 2)} on average.`
    : "";

  const lit = `${count} ${count === 1 ? "zero" : "zeros"}`;
  return (
    <section className="rhm-entrance" aria-label="Entrance">
      <div className="rhm-ridge-scroll" ref={scrollRef}>
        <div ref={ridgeRef} className={`rhm-ridge${awake ? " is-awake" : ""}${lit2 ? " is-lit" : ""}`} onPointerMove={onPointerMove} onPointerLeave={() => setLit(false)}>
          <img src={artwork.src} srcSet={`${artwork.srcSmall} 960w, ${artwork.src} ${artwork.width}w`} sizes="(max-width: 46em) 46rem, 100vw" width={artwork.width} height={artwork.height} alt={artwork.alt} decoding="async" fetchPriority="high" />
          <div className="rhm-ridge-sweep" aria-hidden="true" />
          <div className="rhm-ridge-light" aria-hidden="true" />
          <canvas ref={overlayRef} aria-hidden="true" />
          <div className="rhm-ridge-fade" aria-hidden="true" />
          {hotspots.map((spot) => (
            <Link key={spot.href + spot.kicker} href={spot.href} className={`rhm-hotspot${spot.line ? " is-line" : ""}`} style={{ left: `${spot.x * 100}%`, top: `${spot.y * 100}%` }}>
              <i aria-hidden="true" />
              <span><b>{spot.kicker}</b><em>{spot.label}</em></span>
            </Link>
          ))}
        </div>
      </div>
      <p className="rhm-ridge-caption">The cyan line is the critical line. Each light on it is a zero, marked with its height. The markers open rooms.<span className="rhm-pan-hint"> Slide the ridge sideways to see all five figures.</span></p>
      <div className="rhm-wrap rhm-entrance-text">
        <div className="rhm-entrance-copy">{children}</div>
        <div className="rhm-stage rhm-play" id="play" aria-labelledby="play-title">
          <div className="rhm-play-head">
            <p className="rhm-label rhm-label-cyan">Start here</p>
            <h2 id="play-title">Light a zero. Watch the primes appear.</h2>
            <p>The amber staircase goes up one step at every prime: 2, 3, 5, 7, 11. The cyan curve is Riemann&rsquo;s formula, built only from the zeros that are lit. Each zero adds one wave.</p>
          </div>
          <div className="rhm-stage-canvas" style={{ height: "clamp(11rem, 22vw, 13.5rem)" }}>
            <ZerosChart view="pi" xMax={X_MAX} count={count} compact label={`Chart of the number of primes up to ${X_MAX} as an exact staircase, with Riemann's formula using ${lit} drawn over it. ${summary}`} onState={setState} />
          </div>
          <div className="rhm-stage-bar">
            <div className="rhm-control">
              <label htmlFor="lobby-zeros">Zeros lit <output>{count}{above > 0 ? ` · ten on the ridge, ${above} higher up` : ""}</output></label>
              <input id="lobby-zeros" className="rhm-range" type="range" min={0} max={LOBBY_MAX} step={1} value={count} style={rangeFill(count, 0, LOBBY_MAX)} onChange={(event) => apply(Number(event.target.value), true)} aria-describedby="lobby-summary" />
            </div>
            <div className="rhm-control-buttons">
              <button type="button" className="rhm-btn rhm-btn-primary" onClick={() => apply(count + 1, true)} disabled={count >= LOBBY_MAX}>Light one more</button>
              <button type="button" className="rhm-btn" aria-pressed={playing} onClick={() => { touched.current = true; if (count >= LOBBY_MAX) apply(0, true); setPlaying(!playing); }}>{playing ? "Pause" : "Play"}</button>
              <button type="button" className="rhm-btn rhm-btn-ghost" onClick={() => apply(0, true)}>Put them out</button>
            </div>
            <p id="lobby-summary" className="rhm-caption" role="status" aria-live="polite">{summary}</p>
            <p className="rhm-caption" style={{ marginTop: "0.35rem" }}>Across: the numbers up to {X_MAX}. Up: how many primes so far. <Link href={fullExhibitHref}>Open the full exhibit</Link> to use a thousand zeros and see each wave on its own.</p>
          </div>
          <p className="rhm-numeric-note"><strong>Numerical illustration</strong><span>This picture shows what the zeros do. It is not the proof.</span></p>
        </div>
      </div>
    </section>
  );
}
