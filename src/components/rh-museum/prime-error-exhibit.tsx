"use client";
/** Room 1: the prime count against the logarithmic integral, with the square-root band the hypothesis promises. */
import { useMemo, useState } from "react";
import LineChart, { type Probe, type Series } from "./line-chart";
import { logIntegral, sievePrimes } from "@/lib/rh-museum/numerics";
import { formatNumber, useNearViewport } from "./canvas";

const LIMITS = [1e4, 1e5, 1e6];
/** Schoenfeld (1976): if the Riemann Hypothesis holds then |pi(x) - li(x)| < sqrt(x) log(x) / (8 pi) for x >= 2657. */
const SCHOENFELD_FROM = 2657;

export default function PrimeErrorExhibit() {
  const { ref, near } = useNearViewport<HTMLDivElement>();
  const [limit, setLimit] = useState(1e5);
  const [probe, setProbe] = useState<Probe | null>(null);

  const data = useMemo(() => {
    if (!near) return null;
    const primes = sievePrimes(limit);
    const samples = 1400;
    const xs = new Float64Array(samples), diff = new Float64Array(samples), upper = new Float64Array(samples), lower = new Float64Array(samples);
    let index = 0, worst = 0;
    for (let i = 0; i < samples; i++) {
      const x = Math.pow(10, 1 + ((Math.log10(limit) - 1) * i) / (samples - 1));
      while (index < primes.length && primes[index] <= x) index++;
      xs[i] = x;
      diff[i] = index - logIntegral(x);
      const band = x >= SCHOENFELD_FROM ? (Math.sqrt(x) * Math.log(x)) / (8 * Math.PI) : NaN;
      upper[i] = band; lower[i] = -band;
      if (x >= SCHOENFELD_FROM) worst = Math.max(worst, Math.abs(diff[i]) / band);
    }
    const band = (Math.sqrt(limit) * Math.log(limit)) / (8 * Math.PI);
    const span = Math.max(8, band) * 1.08;
    return { xs, diff, upper, lower, span, worst, band, last: primes.length - logIntegral(limit), count: primes.length };
  }, [near, limit]);

  const series: Series[] = data ? [
    { xs: data.xs, ys: data.upper, colour: "amber", width: 1.5 },
    { xs: data.xs, ys: data.lower, colour: "amber", width: 1.5 },
    { xs: data.xs, ys: data.diff, colour: "cyan", width: 1.6, glow: true },
  ] : [];
  const summary = data
    ? `There are ${data.count.toLocaleString("en-GB")} primes below ${limit.toLocaleString("en-GB")}. At ${limit.toLocaleString("en-GB")} the smooth guess is off by ${Math.round(Math.abs(data.last))}. The band allows ${Math.round(data.band)}.`
    : "The chart is drawn when it comes into view.";

  return (
    <div className="rhm-stage" ref={ref}>
      <div className="rhm-stage-head">
        <div className="rhm-legend" aria-hidden="true">
          <span className="is-approx"><i />π(x) − li(x): how far the true count strays</span>
          <span className="is-exact"><i />the square-root band, ±√x · log x / 8π</span>
        </div>
        <p className="rhm-readout" aria-hidden="true">{probe && Number.isFinite(probe.values[2]) ? <>x = {Math.round(probe.x).toLocaleString("en-GB")} · strays by <b>{formatNumber(probe.values[2], 1)}</b>{Number.isFinite(probe.values[0]) ? <> · band <em>±{formatNumber(probe.values[0], 1)}</em></> : null}</> : <>move over or touch the chart to read values</>}</p>
      </div>
      <div className="rhm-stage-canvas" style={{ height: "clamp(16rem, 40vw, 24rem)" }}>
        {data && <LineChart series={series} xRange={[10, limit]} yRange={[-data.span, data.span]} logX label={`The difference between the number of primes up to x and the logarithmic integral of x, for x up to ${limit.toLocaleString("en-GB")}, drawn inside the band plus or minus the square root of x times log x over 8 pi. ${summary}`} xLabel="x (each step is ten times further)" onProbe={setProbe} />}
      </div>
      <div className="rhm-stage-bar">
        <div className="rhm-controls">
          <div className="rhm-control is-fit">
            <span className="rhm-control-name">Count primes up to</span>
            <div className="rhm-seg" role="group" aria-label="Upper limit of the prime count">
              {LIMITS.map((value) => <button key={value} type="button" aria-pressed={limit === value} onClick={() => setLimit(value)}>{value.toLocaleString("en-GB")}</button>)}
            </div>
          </div>
        </div>
        <p className="rhm-caption" role="status" aria-live="polite">{summary}</p>
      </div>
      <p className="rhm-numeric-note"><strong>Numerical illustration</strong><span>Primes are counted exactly with a sieve in your browser. The band is drawn from x = 2,657, where Schoenfeld&rsquo;s inequality starts to apply. A picture of the first million numbers proves nothing about the rest.</span></p>
    </div>
  );
}
