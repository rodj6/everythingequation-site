"use client";

/** BETWEEN THE LAW LENSES: a small closure worked by hand, and the Everything Equation worked once. */
import { createPortal } from "react-dom";
import { admissible, EQUATION_EXAMPLES, INITIAL_LAW, MOVES, readLaw, rounds, STOPS, workEquation, type LawState } from "@/atlas/exhibits/law";
import type { EquationState } from "@/atlas/labs";
import { DialRing, GlassPoint, GlassSheet, onDial } from "./glass";
import { Choice, EntryLink, LabPanel, type LabProps } from "./parts";

const ALL = Array.from({ length: STOPS }, (_, stop) => stop);
const names = (stops: readonly number[]) => (stops.length ? stops.join(", ") : "none");

/** The stops on the law glass: solid when admitted, ringed when new, crossed when set aside. */
function Beads({ solid, fresh = [], out = [], odd = null }: { solid: readonly number[]; fresh?: readonly number[]; out?: readonly number[]; odd?: number | null }) {
  return (
    <>
      {ALL.map((stop) => {
        const at = onDial(stop, 0.6);
        const on = solid.includes(stop), away = out.includes(stop);
        return (
          <g key={stop} transform={`translate(${at.x} ${at.y})`} className="bead" data-on={on} data-new={fresh.includes(stop)} data-out={away} data-odd={odd === stop}>
            <circle r={0.055} className="bead-seat" />
            {on ? <circle r={0.045} className="bead-body" /> : null}
            {fresh.includes(stop) ? <circle r={0.085} className="bead-ring" /> : null}
            {away ? <path d="M-0.06 -0.06L0.06 0.06M0.06 -0.06L-0.06 0.06" className="bead-cross" /> : null}
          </g>
        );
      })}
    </>
  );
}

/** The moves used in the latest round, as double strokes with a hollow head: built by this rule. */
function Strokes({ from, moves }: { from: readonly number[]; moves: readonly string[] }) {
  return (
    <>
      {from.flatMap((stop) => MOVES.filter((move) => moves.includes(move.id)).map((move) => {
        const to = move.apply(stop);
        if (to === stop) return null;
        const a = onDial(stop, 0.52), b = onDial(to, 0.52);
        const cx = (a.x + b.x) * 0.55, cy = (a.y + b.y) * 0.55;
        const d = `M${a.x} ${a.y}Q${cx} ${cy} ${b.x} ${b.y}`;
        const angle = (Math.atan2(b.y - cy, b.x - cx) * 180) / Math.PI;
        return <g key={`${move.id}${stop}`} className="built"><path d={d} className="built-outer" /><path d={d} className="built-inner" /><path d="M0 0L-0.07 0.034L-0.07 -0.034Z" transform={`translate(${b.x} ${b.y}) rotate(${angle})`} className="built-head" /></g>;
      }))}
    </>
  );
}

export function LawLab(props: LabProps<"law">) {
  const { state, onChange, onLab, bus, slots, onEntry } = props;
  const read = readLaw(state);
  const all = rounds(state.given, state.moves);
  const at = Math.min(state.round, all.length - 1);
  const set = (next: Partial<LawState>) => onChange({ ...state, round: 0, extra: null, ...next });
  const missing = ALL.find((stop) => !read.least.includes(stop));
  const extra = state.extra !== null && read.withExtra ? state.extra : null;
  const toggleGiven = (stop: number) => {
    const next = state.given.includes(stop) ? state.given.filter((item) => item !== stop) : [...state.given, stop].sort((a, b) => a - b);
    set({ given: next });
  };

  const result = extra !== null ? `${read.withExtra!.length} stops`
    : state.given.length === 0 ? "Nothing yet"
    : `${read.admitted.length} ${read.admitted.length === 1 ? "stop" : "stops"}`;
  const line = extra !== null ? `Put ${extra} in by hand and the rules drag ${read.withExtra!.length - read.least.length - 1 > 0 ? `${read.withExtra!.length - read.least.length - 1} more after it` : "nothing more after it"}. That collection is closed too, and it is larger than the start calls for.`
    : state.given.length === 0 ? "With no starting piece the rules have nothing to work on. Give a stop to begin."
    : read.closed ? (state.moves.length ? "Another round adds nothing. This is the smallest collection that holds the start and is closed under these moves." : "With no moves allowed, the start is all there is.")
    : at === 0 ? "These are the pieces given at the start." : `Round ${at} added ${names(read.fresh)}.`;

  const glass = (
    <>
      <GlassSheet bus={bus} on="law" label={`Sixteen stops. Admitted so far: ${names(read.admitted)}.`}>
        <circle r={1} className="glass-ground" />
        <DialRing dim numbers={false} />
        {at > 0 && extra === null ? <Strokes from={all[at - 1]} moves={state.moves} /> : null}
        <Beads solid={extra !== null ? read.withExtra! : read.admitted} fresh={extra !== null ? read.withExtra!.filter((stop) => !read.least.includes(stop)) : read.fresh} odd={extra} />
      </GlassSheet>
      {ALL.map((stop) => { const p = onDial(stop, 0.8); return (
        <GlassPoint key={stop} bus={bus} on="law" x={p.x} y={p.y} className="law-stop">
          <button type="button" tabIndex={-1} aria-hidden="true" data-on={state.given.includes(stop)} onClick={() => toggleGiven(stop)}>{stop}</button>
        </GlassPoint>
      ); })}
      <GlassPoint bus={bus} on="law" x={0} y={0} className="law-count"><p><strong>{result}</strong><span>{extra !== null ? "with a stowaway" : read.closed && state.given.length ? "closed" : at ? `round ${at}` : "at the start"}</span></p></GlassPoint>
    </>
  );

  const bay = (
    <div className="bay bay-law">
      <section className="bay-slot is-wide">
        <h3>Allowed moves</h3>
        <div className="lab-toggles" role="group" aria-label="Allowed moves">
          {MOVES.map((move) => { const on = state.moves.includes(move.id); return <button key={move.id} type="button" aria-pressed={on} onClick={() => set({ moves: MOVES.filter((item) => (item.id === move.id ? !on : state.moves.includes(item.id))).map((item) => item.id) })}>{move.label}</button>; })}
        </div>
      </section>
      <section className="bay-slot is-wide">
        <h3>{read.closed ? "Closed" : `Round ${at}`}</h3>
        <div className="bay-row">
          <button type="button" className="is-main" disabled={read.closed} onClick={() => onChange({ ...state, round: at + 1, extra: null })}>Apply the moves</button>
          <button type="button" disabled={read.closed} onClick={() => onChange({ ...state, round: all.length - 1, extra: null })}>Until nothing new</button>
          <button type="button" disabled={at === 0 && extra === null} onClick={() => set({})}>Back to the start</button>
        </div>
      </section>
    </div>
  );

  const panel = (
    <LabPanel props={props} place="Tier 0 · Law" title="What do the starting rules admit?"
      foot={<p className="lab-foot"><EntryLink id="tier0-law" onEntry={onEntry}>The Tier 0 statement</EntryLink> · <button type="button" className="atlas-link" onClick={() => onLab({ id: "equation", state: { example: "steady", step: 0 }, valid: true })}>The Everything Equation</button></p>}>
      <p className="lab-text">Begin with the permitted pieces. Keep everything the rules let us form from them. This fixes the scope of the law. More than one arrangement can belong to it.</p>
      <div className="lab-result" data-settled={read.closed && extra === null}><p className="lab-result-main">{result}</p><p aria-live="polite">{line}</p><p className="lab-count">{names(extra !== null ? read.withExtra! : read.admitted)}</p></div>
      <div className="atlas-actions">
        {!read.closed ? <button type="button" className="atlas-button is-primary" onClick={() => onChange({ ...state, round: at + 1, extra: null })}>Apply the moves</button> : null}
        {read.closed && state.given.length && missing !== undefined ? (extra === null
          ? <button type="button" className="atlas-button is-primary" onClick={() => onChange({ ...state, extra: missing })}>Slip {missing} in by hand</button>
          : <button type="button" className="atlas-button is-primary" onClick={() => onChange({ ...state, extra: null })}>Take {extra} out again</button>) : null}
      </div>
      {read.closed && state.given.length && missing === undefined ? <p className="lab-text">Every stop is admitted. Try fewer moves and see what the rules leave out.</p> : null}
      <Choice label="Starting pieces" value={state.given.join("-")} columns={3} options={[{ value: "0", label: "Only 0" }, { value: "1", label: "Only 1" }, { value: "0-3", label: "0 and 3" }]} onChange={(given) => set({ given: given.split("-").map(Number) })} />
      <details className="atlas-group lab-more"><summary><span className="atlas-group-label">Choose the pieces one by one</span></summary>
        <div className="lab-stops" role="group" aria-label="Stops given at the start">{ALL.map((stop) => <button key={stop} type="button" aria-pressed={state.given.includes(stop)} onClick={() => toggleGiven(stop)}>{stop}</button>)}</div>
      </details>
      <h3 className="lab-subhead">Why stop there?</h3>
      <p className="lab-text">Many collections are closed under the same moves. All sixteen stops together always are. The one the start calls for is the smallest: everything in it was either given or built, and nothing was let in from outside. Tier 0 is defined in that way, as the least class closed under the source’s own operations.</p>
      <p className="lab-hint">The dial and its moves are an ordinary example. Each round is a step of reasoning; no time passes on the bench.</p>
    </LabPanel>
  );
  return <>{createPortal(glass, slots.glass)}{createPortal(bay, slots.bay)}{createPortal(panel, slots.panel)}</>;
}

const STEPS = [
  { symbol: "L", name: "Start with the law as written" },
  { symbol: "∂", name: "Remove differences of presentation" },
  { symbol: "Δ", name: "Retain what is admissible" },
  { symbol: "Ω", name: "Complete it under the chosen rules" },
  { symbol: "=", name: "Compare with the start" },
] as const;

export function EquationLab(props: LabProps<"equation">) {
  const { state, onChange, onLab, bus, slots, onEntry } = props;
  const example = EQUATION_EXAMPLES.find((item) => item.id === state.example)!;
  const work = workEquation(example.written);
  const { step } = state;
  const set = (next: Partial<EquationState>) => onChange({ ...state, ...next });
  const now = [work.collapsed, work.collapsed, work.kept, work.completed, work.completed][step];
  const removed = work.collapsed.filter((stop) => !admissible(stop));
  const added = work.completed.filter((stop) => !work.kept.includes(stop));
  const lines = [
    `The proposed law is a list of clicks: ${example.label}.`,
    work.proposed.length === work.collapsed.length ? `Order, repeats and extra whole turns are only ways of writing it. Here there are none to remove: ${names(work.collapsed)}.` : `Order, repeats and extra whole turns are only ways of writing it. What remains is ${names(work.collapsed)}.`,
    removed.length ? `The test in this example admits even stops. ${names(removed)} is set aside.` : "The test in this example admits even stops. All of them pass.",
    added.length ? `The rule “go on four” calls for ${names(added)} as well.` : "The rule “go on four” calls for nothing more.",
    work.fixed ? "The same law comes back. It is a fixed point of the three operations." : `What comes back is ${names(work.completed)}. That differs from ${names(work.collapsed)}, so this proposal is not a fixed point.`,
  ];

  const glass = (
    <>
      <GlassSheet bus={bus} on="law" label={`${STEPS[step].name}. ${lines[step]}`}>
        <circle r={1} className="glass-ground" />
        <DialRing />
        {step === 3 ? <Strokes from={work.kept} moves={["on4"]} /> : null}
        <Beads solid={now} fresh={step === 3 ? added : []} out={step === 2 ? removed : []} />
        {step === 4 ? <circle r={0.44} className={work.fixed ? "match-ring" : "match-ring is-open"} /> : null}
      </GlassSheet>
      <GlassPoint bus={bus} on="law" x={0} y={0} className="law-count"><p><strong>{step === 4 ? (work.fixed ? "Fixed" : "Changed") : STEPS[step].symbol}</strong></p></GlassPoint>
    </>
  );
  const bay = (
    <div className="bay bay-equation">
      <p className="equation-line" aria-label="L equals Omega of Delta of boundary of L">
        <span data-on={step === 4}>L</span><i>=</i><span data-on={step === 3}>Ω</span><i>(</i><span data-on={step === 2}>Δ</span><i>(</i><span data-on={step === 1}>∂</span><i>(</i><span data-on={step === 0}>L</span><i>)))</i>
      </p>
      <div className="bay-row"><button type="button" disabled={step === 0} onClick={() => set({ step: step - 1 })}>Back</button><button type="button" className="is-main" onClick={() => set({ step: step === 4 ? 0 : step + 1 })}>{step === 4 ? "Work it again" : `Next: ${STEPS[step + 1].symbol === "=" ? "compare" : STEPS[step + 1].symbol}`}</button></div>
    </div>
  );
  const panel = (
    <LabPanel props={props} place="Where the name began" title="The Everything Equation"
      foot={<p className="lab-foot"><a className="atlas-link" href="/source-readout/origins">From the Everything Equation to Source–Readout Theory</a> · <EntryLink id="everything-equation-schema" onEntry={onEntry}>Explore the original forms</EntryLink></p>}>
      <p className="lab-text">Jeremy Rodgers asked how a world could arise from a common source and what makes a proposed law hold together through changes of description. The Everything Equation gives the second question a compact form.</p>
      <div className="lab-result" data-settled={step === 4 && work.fixed}><p className="lab-result-main">{step === 4 ? (work.fixed ? "A fixed point" : "Not a fixed point") : <>{STEPS[step].symbol} <small>{STEPS[step].name}</small></>}</p><p aria-live="polite">{lines[step]}</p></div>
      <Choice label="A proposed law" value={state.example} columns={3} options={EQUATION_EXAMPLES.map((item) => ({ value: item.id, label: item.label }))} onChange={(id) => set({ example: id, step: 0 })} />
      <ol className="lab-parts is-steps">{STEPS.map((item, index) => <li key={item.symbol} data-on={index === step}><button type="button" onClick={() => set({ step: index })}><strong>{item.symbol}</strong> {item.name}</button></li>)}</ol>
      <p className="lab-text">Start inside the brackets. In one historical formulation, remove differences of presentation, retain what is admissible, then complete it under the chosen rules. If the result agrees with the law you started with, the law is a <em>fixed point</em>.</p>
      <h3 className="lab-subhead">Read the symbols</h3>
      <p className="lab-text">Here Ω names the final operation. On the bench Ω labels the starting source description. The equation tells you how to test for stability once the operations are defined. The bench shows what depends on what.</p>
      <p className="lab-text"><button type="button" className="atlas-link" onClick={() => onLab({ id: "law", state: INITIAL_LAW, valid: true })}>Work the closing step for yourself</button></p>
    </LabPanel>
  );
  return <>{createPortal(glass, slots.glass)}{createPortal(bay, slots.bay)}{createPortal(panel, slots.panel)}</>;
}
