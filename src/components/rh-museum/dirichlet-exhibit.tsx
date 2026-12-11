"use client";
/** Room 6: Dirichlet characters, and the race between primes in the residue classes they sort. */
import { useMemo, useState } from "react";
import LineChart, { type Probe, type Series, type SeriesColour } from "./line-chart";
import { dirichletCharacters, sievePrimes } from "@/lib/rh-museum/numerics";
import { formatNumber, useNearViewport } from "./canvas";

const MODULI = [3, 4, 5, 8, 10, 12];
const LIMITS = [1e4, 1e5, 1e6];
const COLOURS: SeriesColour[] = ["cyan", "amber", "rose", "paper"];
const colourName: Record<SeriesColour, string> = { cyan: "cyan", amber: "amber", rose: "rose", paper: "white", stone: "grey" };
const colourVar: Record<SeriesColour, string> = { cyan: "--rhm-cyan", amber: "--rhm-amber", rose: "--rhm-rose", paper: "--rhm-paper", stone: "--rhm-stone" };

function valueText(phase: number | null): string {
  if (phase === null) return "0";
  const table: Array<[number, string]> = [[0, "1"], [0.5, "−1"], [0.25, "i"], [0.75, "−i"]];
  for (const [p, text] of table) if (Math.abs(phase - p) < 1e-9) return text;
  for (const n of [3, 6, 8, 12]) { const k = phase * n; if (Math.abs(k - Math.round(k)) < 1e-9) return `e(${Math.round(k)}/${n})`; }
  return `e(${phase.toFixed(3)})`;
}

function Clock({ phase }: { phase: number | null }) {
  if (phase === null) return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="2" fill="hsl(var(--rhm-stone-dim))" /></svg>;
  const angle = -2 * Math.PI * phase;
  const x = 12 + 8.5 * Math.cos(angle), y = 12 + 8.5 * Math.sin(angle);
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" fill="none" stroke="hsl(var(--rhm-edge))" />
      <line x1="12" y1="12" x2={x} y2={y} stroke="hsl(var(--rhm-cyan))" strokeWidth="1.4" />
      <circle cx={x} cy={y} r="2.6" fill="hsl(var(--rhm-cyan))" />
    </svg>
  );
}

export default function DirichletExhibit() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const [q, setQ] = useState(4);
  const [limit, setLimit] = useState(1e5);
  const [probe, setProbe] = useState<Probe | null>(null);

  const characters = useMemo(() => dirichletCharacters(q), [q]);
  const units = useMemo(() => characters[0].phases.map((phase, a) => (phase === null ? -1 : a)).filter((a) => a >= 0), [characters]);

  const race = useMemo(() => {
    if (!near) return null;
    const primes = sievePrimes(limit).filter((p) => q % p !== 0);
    const samples = 1200;
    const xs = new Float64Array(samples);
    const lines = units.map(() => new Float64Array(samples));
    const counts = units.map(() => 0);
    let index = 0, peak = 4;
    for (let i = 0; i < samples; i++) {
      const x = Math.pow(10, 1 + ((Math.log10(limit) - 1) * i) / (samples - 1));
      while (index < primes.length && primes[index] <= x) { counts[units.indexOf(primes[index] % q)]++; index++; }
      xs[i] = x;
      const mean = index / units.length;
      units.forEach((_, k) => { lines[k][i] = counts[k] - mean; peak = Math.max(peak, Math.abs(counts[k] - mean)); });
    }
    return { xs, lines, peak, totals: counts.slice(), total: primes.length };
  }, [near, q, limit, units]);

  const series: Series[] = race ? race.lines.map((ys, k) => ({ xs: race.xs, ys, colour: COLOURS[k], width: 1.6 })) : [];
  const summary = race
    ? `Up to ${limit.toLocaleString("en-GB")} there are ${race.total.toLocaleString("en-GB")} primes that do not divide ${q}. ${units.map((a, k) => `Remainder ${a} has ${race.totals[k].toLocaleString("en-GB")}`).join(". ")}. A fair share would be ${formatNumber(race.total / units.length, 1)} each.`
    : "";

  return (
    <div className="rhm-stage" ref={ref}>
      <div className="rhm-stage-head">
        <div className="rhm-control is-fit">
          <span className="rhm-control-name">Modulus q</span>
          <div className="rhm-seg" role="group" aria-label="Modulus">
            {MODULI.map((value) => <button key={value} type="button" aria-pressed={q === value} onClick={() => setQ(value)}>{value}</button>)}
          </div>
        </div>
        <p className="rhm-readout">divide each prime by {q} and sort by the remainder</p>
      </div>
      <div className="rhm-stage-head" style={{ borderTop: "1px solid hsl(var(--rhm-edge-soft))" }}>
        <div className="rhm-legend">
          {units.map((a, k) => <span key={a}><i style={{ borderColor: `hsl(var(${colourVar[COLOURS[k]]}))` }} />remainder {a} ({colourName[COLOURS[k]]})</span>)}
        </div>
        <p className="rhm-readout" aria-hidden="true">{probe ? <>x = {Math.round(probe.x).toLocaleString("en-GB")} · {units.map((a, k) => `${a}: ${probe.values[k] >= 0 ? "+" : "−"}${formatNumber(Math.abs(probe.values[k]), 1)}`).join(" · ")}</> : <>lead or deficit against a fair share</>}</p>
      </div>
      <div className="rhm-stage-canvas" style={{ height: "clamp(15rem, 36vw, 22rem)" }}>
        {race && <LineChart series={series} xRange={[10, limit]} yRange={[-race.peak * 1.15, race.peak * 1.15]} logX label={`The prime race modulo ${q}: for each class of residues, how far its count of primes is ahead of or behind a fair share, for x up to ${limit.toLocaleString("en-GB")}. ${summary}`} xLabel="x, on a logarithmic scale" onProbe={setProbe} />}
      </div>
      <div className="rhm-stage-bar">
        <div className="rhm-controls">
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">Race up to</span>
            <div className="rhm-seg" role="group" aria-label="Upper limit of the race">
              {LIMITS.map((value) => <button key={value} type="button" aria-pressed={limit === value} onClick={() => setLimit(value)}>{value.toLocaleString("en-GB")}</button>)}
            </div>
          </div>
        </div>
        <p className="rhm-caption" role="status" aria-live="polite">{summary}</p>
      </div>
      <div className="rhm-stage-head" style={{ borderTop: "1px solid hsl(var(--rhm-edge-soft))" }}><p className="rhm-readout">The tool Dirichlet used: the {characters.length} characters modulo {q}. Each value is a point on a circle, shown as a dial, or 0.</p></div>
      <div className="rhm-table-scroll" style={{ padding: "0.4rem 1rem 1rem" }}>
        <table className="rhm-table">
          <caption className="rhm-visually-hidden">Values of every Dirichlet character modulo {q}. Each value is a point on the unit circle, or zero.</caption>
          <thead>
            <tr><th scope="col">Character</th>{characters[0].phases.map((_, a) => <th key={a} scope="col" className="is-symbol" style={{ textAlign: "center" }}>χ({a})</th>)}<th scope="col">Kind</th></tr>
          </thead>
          <tbody>
            {characters.map((chi, index) => (
              <tr key={index}>
                <th scope="row" className="is-symbol" style={{ whiteSpace: "nowrap" }}>χ<sub>{index}</sub></th>
                {chi.phases.map((phase, a) => (
                  <td key={a} style={{ textAlign: "center" }}>
                    <span style={{ display: "inline-grid", justifyItems: "center", gap: "0.1rem" }}><Clock phase={phase} /><span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: phase === null ? "hsl(var(--rhm-stone-dim))" : "hsl(var(--rhm-paper))" }}>{valueText(phase)}</span></span>
                  </td>
                ))}
                <td style={{ color: "hsl(var(--rhm-stone))", whiteSpace: "nowrap" }}>{chi.principal ? "principal" : chi.real ? "real (quadratic)" : `complex, order ${chi.order}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="rhm-numeric-note"><strong>Numerical illustration</strong><span>Exact counts from a sieve in your browser. The race shows the square-root scale of the differences. It proves nothing about larger x.</span></p>
    </div>
  );
}
