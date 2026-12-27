"use client";

/** IN FRONT OF THE LAMP: nothing drawn, the undivided whole, the first distinctions, and the six parts of Ω. */
import { createPortal } from "react-dom";
import { cases, MAX_DISTINCTIONS, relations, separation, type SourceState } from "@/atlas/exhibits/source";
import { INITIAL_LAW } from "@/atlas/exhibits/law";
import { GlassPoint, GlassSheet, onDial } from "./glass";
import { Choice, EntryLink, LabPanel, type LabProps } from "./parts";

const PARTS = [
  { symbol: "Σ", name: "Signature", says: "What kinds of things can enter the description, and how they can be related." },
  { symbol: "𝔊", name: "Elementary cells", says: "The primitive cells: the smallest pieces the description names." },
  { symbol: "𝒲₀", name: "Witnesses", says: "The primitive witnesses. The lawful structures of Tier 0 are generated from them." },
  { symbol: "𝒪", name: "Operations", says: "The moves that form new structure from old, with nothing unrelated let in." },
  { symbol: "ℐ", name: "Invariants", says: "What must stay the same as we build." },
  { symbol: "𝒟", name: "Deposition potential", says: "A potential only. Geometry, fields and records appear after realization." },
] as const;
const LEVELS = [{ value: "ground" as const, label: "The ground" }, { value: "whole" as const, label: "The unsplit" }, { value: "omega" as const, label: "Ω" }];
const COUNT = ["no distinction", "one distinction", "two distinctions", "three distinctions"];

/** Where each case sits: spread so that every neighbour is one line away. */
function seat(index: number, distinctions: number): { x: number; y: number } {
  if (distinctions === 0) return { x: 0, y: 0 };
  const a = index & 1 ? 1 : -1, b = index & 2 ? 1 : -1, c = index & 4 ? 1 : -1;
  if (distinctions === 1) return { x: a * 0.42, y: 0 };
  if (distinctions === 2) return { x: a * 0.4, y: b * 0.4 };
  return { x: a * 0.36 + c * 0.17, y: b * 0.36 - c * 0.17 };
}

export default function SourceLab(props: LabProps<"source">) {
  const { state, onChange, onLab, bus, slots, onEntry } = props;
  const { level, distinctions, at, part } = state;
  const set = (next: Partial<SourceState>) => onChange({ ...state, ...next });
  const go = (next: SourceState["level"]) => onChange({ level: next, distinctions: 0, at: 0, part: null });
  const here = Math.min(at, 2 ** distinctions - 1);
  const list = cases(distinctions), links = relations(distinctions);
  const near = list.filter((other) => separation(here, other) === 1).length;

  const glass = (
    <>
      <GlassSheet bus={bus} on="source" label={level === "ground" ? "An empty glass. Nothing has been drawn." : level === "omega" ? "Six parts of the source formation package, arranged around Ω." : `${COUNT[distinctions]}: ${list.length} ${list.length === 1 ? "undivided whole" : "cases"}, ${links.length} neighbouring pairs.`}>
        {level === "ground" ? null : <circle r={1} className="glass-ground" />}
        {level === "whole" ? (
          <>
            <circle r={0.9} className="whole-field" />
            {distinctions > 0 ? <line x1={0} y1={-0.9} x2={0} y2={0.9} className="cut" /> : null}
            {distinctions > 1 ? <line y1={0} x1={-0.9} y2={0} x2={0.9} className="cut" /> : null}
            {distinctions > 2 ? <circle r={0.5} className="cut" /> : null}
            {links.map(({ from, to, by }) => { const a = seat(from, distinctions), b = seat(to, distinctions); const on = from === here || to === here; return <line key={`${from}${to}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={`relation by-${by}`} data-on={on} />; })}
            {distinctions > 0 ? list.map((index) => { const p = seat(index, distinctions); return <circle key={index} cx={p.x} cy={p.y} r={0.085} className="case" data-on={index === here} data-near={separation(index, here) === 1} />; }) : null}
          </>
        ) : null}
        {level === "omega" ? (
          <>
            <circle r={0.9} className="dial-line" />
            {PARTS.map((_, index) => { const p = onDial(index, 0.62, 6); return <g key={index}><line x1={p.x * 0.34} y1={p.y * 0.34} x2={p.x * 0.72} y2={p.y * 0.72} className="relation" data-on={index === part} /><circle cx={p.x} cy={p.y} r={0.17} className="part-seat" data-on={index === part} /></g>; })}
          </>
        ) : null}
      </GlassSheet>
      {level === "whole" && distinctions === 0 ? <GlassPoint bus={bus} on="source" x={0} y={0} className="cell-value"><span>One whole</span></GlassPoint> : null}
      {level === "omega" ? (
        <>
          <GlassPoint bus={bus} on="source" x={0} y={0} className="law-count"><p><strong>Ω</strong></p></GlassPoint>
          {PARTS.map((item, index) => { const p = onDial(index, 0.62, 6); return <GlassPoint key={item.name} bus={bus} on="source" x={p.x} y={p.y} className="route-socket is-symbol"><button type="button" aria-pressed={index === part} aria-label={item.name} data-on={index === part} onClick={() => set({ part: index === part ? null : index })}>{item.symbol}</button></GlassPoint>; })}
        </>
      ) : null}
    </>
  );

  const bay = (
    <div className="bay bay-source">
      <section className="bay-slot is-wide"><h3>Where we stand</h3><Choice label="Where we stand" hideLabel value={level} columns={3} options={LEVELS} onChange={go} /></section>
      {level === "whole" ? (
        <section className="bay-slot"><h3>Distinctions drawn</h3><div className="bay-row"><button type="button" disabled={distinctions === 0} onClick={() => set({ distinctions: distinctions - 1, at: 0 })}>Remove one</button><button type="button" className="is-main" disabled={distinctions === MAX_DISTINCTIONS} onClick={() => set({ distinctions: distinctions + 1 })}>Draw one</button></div></section>
      ) : null}
    </div>
  );

  const panel = (
    <LabPanel props={props} place="Ω · Source" title="Where the description begins"
      foot={<p className="lab-foot"><EntryLink id="frame-ground" onEntry={onEntry}>The unconditioned ground</EntryLink> · <EntryLink id="frame-unsplit" onEntry={onEntry}>The unsplit</EntryLink> · <EntryLink id="omega" onEntry={onEntry}>Ω in full</EntryLink></p>}>
      {level === "ground" ? (
        <>
          <p className="lab-text">Jeremy Rodgers begins with unconditioned ground. Even giving it a shape would already draw a distinction.</p>
          <div className="lab-result"><p className="lab-result-main">Nothing is drawn</p><p>The glass stays clear on purpose. The ground has no symbol, no number and no place on the bench.</p></div>
          <div className="atlas-actions"><button type="button" className="atlas-button is-primary" onClick={() => go("whole")}>Speak of the whole</button></div>
        </>
      ) : null}
      {level === "whole" ? (
        <>
          <p className="lab-text">“The unsplit” names the whole before we distinguish what supports a world from the forms in which it appears.</p>
          <div className="lab-result">
            <p className="lab-result-main">{distinctions === 0 ? "One whole" : `${list.length} cases`}</p>
            <p aria-live="polite">{distinctions === 0 ? "There is nothing here to compare it with. Draw a distinction and there are two cases, and a first relation between them." : distinctions === 1 ? "One yes-or-no distinction. Two cases can now be told apart, and one relation joins them." : `Each new distinction doubles the cases. From where you stand, ${near} neighbours differ in just one respect.`}</p>
            {distinctions ? <p className="lab-count">{list.length} cases · {links.length} neighbouring {links.length === 1 ? "pair" : "pairs"}</p> : null}
          </div>
          {distinctions > 0 ? <Choice label="Stand on a case" value={here} columns={4} options={list.map((index) => ({ value: index, label: Array.from({ length: distinctions }, (_, bit) => (index & (1 << bit) ? "yes" : "no")).join(" ") }))} onChange={(next) => set({ at: next })} /> : null}
          {distinctions > 1 ? <table className="lab-table"><caption>How far apart, counted in distinctions</caption><thead><tr><th scope="col">Differences</th><th scope="col">Cases</th></tr></thead><tbody>{Array.from({ length: distinctions + 1 }, (_, k) => <tr key={k}><th scope="row">{k}</th><td>{list.filter((other) => separation(here, other) === k).length}</td></tr>)}</tbody></table> : null}
          <div className="atlas-actions">
            {distinctions < MAX_DISTINCTIONS ? <button type="button" className="atlas-button is-primary" onClick={() => set({ distinctions: distinctions + 1 })}>{distinctions === 0 ? "Draw the first distinction" : "Draw another"}</button> : null}
            <button type="button" className="atlas-button" onClick={() => go("omega")}>Where the mathematics begins</button>
          </div>
          <p className="lab-hint">Counting cases is an ordinary example of what a distinction does. It stands beside Ω and does not produce it.</p>
        </>
      ) : null}
      {level === "omega" ? (
        <>
          <p className="lab-text">Here we first say what kinds of things can enter the description, how they can be related and what must stay the same as we build. Space and time have yet to enter the picture.</p>
          <ol className="lab-parts is-steps">{PARTS.map((item, index) => <li key={item.name} data-on={index === part}><button type="button" aria-expanded={index === part} onClick={() => set({ part: index === part ? null : index })}><strong>{item.symbol}</strong> {item.name}</button>{index === part ? <p>{item.says}</p> : null}</li>)}</ol>
          <div className="atlas-actions"><button type="button" className="atlas-button is-primary" onClick={() => onLab({ id: "law", state: INITIAL_LAW, valid: true })}>See what the rules admit</button><button type="button" className="atlas-button" onClick={() => go("whole")}>Back to the whole</button></div>
        </>
      ) : null}
    </LabPanel>
  );
  return <>{createPortal(glass, slots.glass)}{createPortal(bay, slots.bay)}{createPortal(panel, slots.panel)}</>;
}
