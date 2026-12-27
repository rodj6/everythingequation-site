"use client";

/** INSIDE THE GLASS CELL: one mode of the field, read on a compass and on a length scale. */
import { Fragment, useState } from "react";
import { createPortal } from "react-dom";
import { INITIAL_CELL, lengthAt, MODES, phaseAt, readCell, rulesThatFit, strip, T_MAX, type CellState, type Mode } from "@/atlas/exhibits/cell";
import { GlassPoint, GlassSheet } from "./glass";
import { Choice, Dial, EntryLink, LabPanel, useEased, useTicker, type LabProps } from "./parts";

const TABS = [{ id: "mode", label: "One mode" }, { id: "pair", label: "Put them back together" }, { id: "closer", label: "Closer look" }] as const;
const percent = (length: number) => `${Math.round(length * 100)}%`;
const signed = (phase: number) => (phase === 0 ? "0" : `−${Math.abs(phase).toFixed(phase % 1 === 0 ? 0 : 2).replace(/0$/, "")}`);

/** An arrow of unit length at an angle, with the arc it has turned through. Angles are signed; the picture's y runs downward. */
function Needle({ phase, className = "" }: { phase: number; className?: string }) {
  const r = 0.72, x = Math.cos(phase) * r, y = -Math.sin(phase) * r;
  const arc = 0.3;
  const turned = Math.min(Math.abs(phase), Math.PI * 2 - 0.001);
  return (
    <g className={`needle ${className}`}>
      {turned > 0.01 ? <path className="needle-arc" d={`M${arc} 0A${arc} ${arc} 0 ${turned > Math.PI ? 1 : 0} 1 ${Math.cos(turned) * arc} ${Math.sin(turned) * arc}`} /> : null}
      <line x1={0} y1={0} x2={x} y2={y} />
      <path className="needle-head" d="M0 0L-0.12 0.05L-0.12 -0.05Z" transform={`translate(${x} ${y}) rotate(${(-phase * 180) / Math.PI})`} />
    </g>
  );
}

const BAR = { left: -0.66, width: 1.32 };
/** The fading curve above, the length kept below: one horizontal scale each, both with a marked start. */
function Curve({ mode }: { mode: number }) {
  const points = Array.from({ length: 49 }, (_, i) => { const t = (i / 48) * T_MAX; return `${(BAR.left + (t / T_MAX) * BAR.width).toFixed(3)},${(0.02 - lengthAt(mode, t) * 0.56).toFixed(3)}`; });
  return <polyline points={points.join(" ")} className="fade-curve" />;
}

export default function CellLab(props: LabProps<"cell">) {
  const { state, onChange, bus, slots, reducedMotion, onEntry } = props;
  const [tab, setTab] = useState<string>("mode");
  const [running, setRunning] = useState(false);
  const { mode, t, rule, keep, tags } = state;
  const set = (next: Partial<CellState>) => onChange({ ...state, ...next });
  useTicker(running && t < T_MAX, 80, () => set({ t: Math.min(T_MAX, Math.round((t + 0.02) * 100) / 100) }));
  if (running && t >= T_MAX) setRunning(false);

  const now = readCell(state);
  const phase = useEased(now.phase, reducedMotion || running), length = useEased(now.length, reducedMotion || running);
  const fits = rulesThatFit(state);
  const rows = strip(tags);
  const pairing = tab === "pair";
  const whole = rows.every((row) => row.fits);

  const line = mode === 0 ? "This mode neither turns nor fades under either rule."
    : t === 0 ? "Both scales begin at one unit of length. The compass points right."
    : `About ${percent(now.length)} of the amplitude remains on the fading scale. The compass has turned ${Math.abs(now.phase).toFixed(2).replace(/\.?0+$/, "")} ${Math.abs(now.phase) === 1 ? "radian" : "radians"} clockwise under the ${rule === "standard" ? "standard rule" : "half-turn rule"}.`;
  const kept = keep === "length"
    ? "Which phase rule was used? The saved length fits both."
    : fits.length === 1 ? "The compass tells the two rules apart." : "Both rules give this very reading, so direction cannot tell them apart here.";

  const glass = (
    <>
      <GlassSheet bus={bus} on="compass" label={pairing ? `Compass with the two directions ${rows.map((row) => `${signed(row.phase)} radians`).join(" and ")}.` : keep === "length" ? "Compass: the direction was not kept. Both rules are drawn dotted." : `Compass: ${signed(now.phase)} radians.`}>
        <circle r={1} className="glass-ground" />
        <circle r={0.72} className="dial-line" />
        {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, inner = i % 6 === 0 ? 0.79 : 0.76; return <line key={i} x1={Math.cos(a) * 0.72} y1={Math.sin(a) * 0.72} x2={Math.cos(a) * inner} y2={Math.sin(a) * inner} className="dial-line" />; })}
        <line x1={-0.72} x2={0.72} y1={0} y2={0} className="axis" /><line y1={-0.72} y2={0.72} x1={0} x2={0} className="axis" />
        {pairing ? rows.map((row) => <Needle key={row.lengthMode} phase={row.phase} className={row.lengthMode === 1 ? "is-first" : "is-second"} />)
          : keep === "length" ? (["standard", "half"] as const).map((item) => <Needle key={item} phase={phaseAt(mode, t, item)} className="is-possible" />)
          : <Needle phase={phase} />}
        <circle r={0.03} className="dial-hub" />
      </GlassSheet>
      <GlassSheet bus={bus} on="scale" label={pairing ? `Length scale with two bars: ${rows.map((row) => row.length.toFixed(3)).join(" and ")}.` : `Length scale: ${percent(now.length)} of the start remains.`}>
        <circle r={1} className="glass-ground" />
        {pairing ? rows.map((row, i) => (
          <g key={row.lengthMode} transform={`translate(0 ${i ? 0.26 : -0.26})`}>
            <rect x={BAR.left} y={-0.07} width={BAR.width} height={0.14} className="bar-frame" />
            <rect x={BAR.left} y={-0.07} width={BAR.width * row.length} height={0.14} className={`bar-fill ${i ? "is-second" : "is-first"}`} />
          </g>
        )) : (
          <>
            <Curve mode={mode} />
            <line x1={BAR.left} x2={BAR.left + BAR.width} y1={0.02} y2={0.02} className="axis" />
            <line x1={BAR.left + (t / T_MAX) * BAR.width} x2={BAR.left + (t / T_MAX) * BAR.width} y1={0.02} y2={0.02 - length * 0.56} className="fade-now" />
            <circle cx={BAR.left + (t / T_MAX) * BAR.width} cy={0.02 - length * 0.56} r={0.032} className="mark-saved" />
            <rect x={BAR.left} y={0.24} width={BAR.width} height={0.16} className="bar-frame" />
            <rect x={BAR.left} y={0.24} width={BAR.width * length} height={0.16} className="bar-fill" />
            {[0, 0.25, 0.5, 0.75, 1].map((at) => <line key={at} x1={BAR.left + at * BAR.width} x2={BAR.left + at * BAR.width} y1={0.4} y2={0.45} className="dial-line" />)}
          </>
        )}
      </GlassSheet>
      <GlassPoint bus={bus} on="compass" x={0} y={-0.9} className="cell-name"><span>What turns</span></GlassPoint>
      <GlassPoint bus={bus} on="scale" x={0} y={-0.84} className="cell-name"><span>What fades</span></GlassPoint>
      {pairing ? rows.map((row, i) => (
        <Fragment key={row.lengthMode}>
          <GlassPoint bus={bus} on="compass" x={Math.cos(row.phase) * 0.9} y={-Math.sin(row.phase) * 0.9} className={row.lengthMode === 1 ? "cell-value is-first" : "cell-value"}><span>{signed(row.phase)}</span></GlassPoint>
          <GlassPoint bus={bus} on="scale" x={0} y={i ? 0.08 : -0.44} className={i ? "cell-value" : "cell-value is-first"}><span>{row.length.toFixed(3)}</span></GlassPoint>
        </Fragment>
      )) : (
        <>
          <GlassPoint bus={bus} on="compass" x={0} y={0.88} className="cell-value"><span>{keep === "length" ? "Direction not kept" : `${signed(now.phase)} rad`}</span></GlassPoint>
          <GlassPoint bus={bus} on="scale" x={0} y={0.62} className="cell-value"><span>{percent(now.length)} left</span></GlassPoint>
          <GlassPoint bus={bus} on="scale" x={0} y={0.13} className="cell-small"><span>time {t.toFixed(2).replace(/\.?0+$/, "")}</span></GlassPoint>
        </>
      )}
    </>
  );

  const bay = pairing ? (
    <div className="bay bay-cell">
      <section className="bay-slot"><h3>Direction labels</h3><button type="button" className="atlas-button is-primary" onClick={() => set({ tags: tags === "aligned" ? "crossed" : "aligned" })}>{tags === "aligned" ? "Exchange directions" : "Line up the modes"}</button></section>
      <section className="bay-slot is-known"><h3>The two rows</h3><p className="bay-answer">{whole ? "Aligned" : "Crossed"}</p></section>
    </div>
  ) : (
    <div className="bay bay-cell">
      <section className="bay-slot"><h3>Mode</h3><Choice label="Mode" hideLabel value={mode} options={MODES.map((value) => ({ value, label: String(value) }))} onChange={(next: Mode) => set({ mode: next })} /></section>
      <section className="bay-slot is-wide">
        <Dial label="Elapsed time" words={t.toFixed(2).replace(/\.?0+$/, "")} value={t} min={0} max={T_MAX} step={0.05} onChange={(next) => { setRunning(false); set({ t: next }); }} />
        <div className="bay-row"><button type="button" onClick={() => { if (t >= T_MAX) set({ t: 0 }); setRunning(!running); }}>{running ? "Pause" : t >= T_MAX ? "Run again" : "Run"}</button><button type="button" disabled={t >= T_MAX} onClick={() => { setRunning(false); set({ t: Math.min(T_MAX, Math.round((t + 0.25) * 100) / 100) }); }}>Step</button><button type="button" onClick={() => { setRunning(false); set({ t: 0 }); }}>Start</button></div>
      </section>
      <section className="bay-slot"><h3>Phase rule</h3><Choice label="Phase rule" hideLabel value={rule} options={[{ value: "standard" as const, label: "Standard turn" }, { value: "half" as const, label: "Half the turn" }]} onChange={(next) => set({ rule: next })} /></section>
    </div>
  );

  const panel = (
    <LabPanel props={props} place="Inside the glass cell" title="What turns? What fades?" tabs={TABS} tab={tab} onTab={(next) => { setRunning(false); setTab(next); }}
      foot={<p className="lab-foot"><EntryLink id="canonical-field" onEntry={onEntry}>Canonical field</EntryLink> · <EntryLink id="cscf-operator-origin" onEntry={onEntry}>The operator result</EntryLink> · <EntryLink id="field-fingerprint" onEntry={onEntry}>The common-carrier test</EntryLink></p>}>
      {tab === "mode" ? (
        <>
          <p className="lab-text">Pick one pattern in the glass. The compass shows its change of direction, called phase. The bar shows how much of its starting amplitude remains. Follow the same engraved number on both scales.</p>
          <div className="lab-result"><p className="lab-result-main">{percent(now.length)} · {signed(now.phase)} rad</p><p aria-live={running ? "off" : "polite"}>{line}</p></div>
          {rule === "half" && mode > 0 && t > 0 ? <p className="lab-text">The compass has moved half as far. The fading scale reads exactly as before.</p> : null}
          <Choice label="What the instrument saves" value={keep} columns={2} options={[{ value: "length" as const, label: "Keep length" }, { value: "both" as const, label: "Keep direction too" }]} onChange={(next) => set({ keep: next })} />
          <div className="lab-callout" data-settled={fits.length === 1}><p><strong>{fits.length === 1 ? `Only the ${rule === "standard" ? "standard turn" : "half turn"} fits.` : "Both phase rules fit."}</strong> {kept}</p></div>
        </>
      ) : null}
      {tab === "pair" ? (
        <>
          <h3 className="lab-subhead">Can you put the readings back together?</h3>
          <p className="lab-text">Two modes. Two lengths. Two turns. Exchange the direction labels. Every number is still here. Can each row come from one mode under the rule we chose?</p>
          <table className="lab-table"><caption>Standard rule, time 1</caption><thead><tr><th scope="col">Row</th><th scope="col">Length</th><th scope="col">Turn</th><th scope="col">One mode?</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.lengthMode}><th scope="row">{row.lengthMode}</th><td>{row.length.toFixed(3)}</td><td>{signed(row.phase)} rad</td><td data-fit={row.fits}>{row.fits ? `Yes, mode ${row.lengthMode}` : "No"}</td></tr>)}</tbody></table>
          <div className="lab-callout" data-settled={whole}><p aria-live="polite">{whole ? <><strong>Aligned.</strong> Each turn and each length now belong to the same mode in their row.</> : <><strong>Crossed.</strong> The lists match. The pairs fail. Under this rule the faster turn belongs with the shorter bar.</>}</p></div>
          <div className="atlas-actions"><button type="button" className="atlas-button is-primary" onClick={() => set({ tags: whole ? "crossed" : "aligned" })}>{whole ? "Exchange directions" : "Line up the modes"}</button></div>
        </>
      ) : null}
      {tab === "closer" ? (
        <>
          <h3 className="lab-subhead">One carrier, two responses</h3>
          <p className="lab-text">In this fixed example a nonnegative operator <var>K</var> supplies the modes. Choose an eigenvalue λ = 0, 1, 2 and start with unit amplitude. With the rate set to one, the dissipative scale reads <var>e</var><sup>−<var>t</var>λ</sup>. The coherent response is <var>e</var><sup>−<var>it h</var>(λ)</sup>, of length one. The standard rule here is <var>h</var>(λ) = min(λ, 2); the other halves it. Both use the same modes. The response rule, the clock and what the instrument saves are separate choices.</p>
          <table className="lab-table"><caption>Every mode at time {t.toFixed(2).replace(/\.?0+$/, "")}</caption><thead><tr><th scope="col">Mode λ</th><th scope="col">Length</th><th scope="col">Standard turn</th><th scope="col">Half the turn</th></tr></thead>
            <tbody>{MODES.map((m) => <tr key={m} data-lit={m === mode}><th scope="row">{m}</th><td>{lengthAt(m, t).toFixed(3)}</td><td>{signed(phaseAt(m, t, "standard"))}</td><td>{signed(phaseAt(m, t, "half"))}</td></tr>)}</tbody></table>
        </>
      ) : null}
      <button type="button" className="atlas-stepper-exit lab-reset" onClick={() => { setRunning(false); setTab("mode"); onChange(INITIAL_CELL); }}>Reset the cell</button>
    </LabPanel>
  );
  return <>{createPortal(glass, slots.glass)}{createPortal(bay, slots.bay)}{createPortal(panel, slots.panel)}</>;
}
