"use client";

/**
 * THE MISSING TURN, on the readout plate.
 *
 * The plate keeps the last stop of a dial. Two runs could have left it. The
 * exhibit lets a visitor run the dial forwards, reason backwards from what was
 * kept, add a second reading, and decide whether both readings came from the
 * same run. Every answer on show comes from `infer`, which sees only the
 * readings (src/atlas/exhibits/turn.ts).
 */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  flagAt, HEAD_VALUES, infer, lastStop, pairShares, preparedRun, readHead, repeatDisagreement, RUNS, tickAt, wheelAt,
  type Head, type Run, type Stop, type TurnInference, type TurnState,
} from "@/atlas/exhibits/turn";
import { DialRing, GlassPoint, GlassSheet, dialArc, onDial } from "./glass";
import { Choice, Dial, EntryLink, LabPanel, useTicker, type LabProps } from "./parts";

const TABS = [{ id: "mark", label: "The mark" }, { id: "forwards", label: "Try it forwards" }, { id: "clamp", label: "The clamp" }, { id: "closer", label: "Closer look" }] as const;
type Tab = (typeof TABS)[number]["id"];

const OUTER = 0.64, INNER = 0.47;
const list = (runs: readonly number[]) => runs.join(" or ");
const odd = (run: number) => run % 2 === 1;

function clarityWords(clarity: number): string {
  return clarity < 0.22 ? "Neighbouring marks are sharp." : clarity < 0.62 ? "The edges are soft." : "Neighbouring spots blur together.";
}

function answerText({ ask }: TurnState, { firsts, compatible }: TurnInference): string {
  if (!compatible) return "No match";
  if (ask === "length") return list(firsts);
  const word = odd(firsts[0]) ? "odd" : "even";
  return `${odd(firsts[0]) ? "Yes" : "No"}. ${firsts.length > 1 ? `Both are ${word}` : `${firsts[0]} is ${word}`}.`;
}

function reason(state: TurnState, found: TurnInference, clarity: number): string {
  const { stop, head, value, link, ask } = state;
  if (!found.compatible) return "No single run gives both readings. Check the records or try separate runs.";
  if (head !== "off" && link === "fresh") return `${found.histories.length} ordered pairs fit. The second reading speaks about the second run.`;
  if (head === "wheel") return `Both ${list(found.firsts).replace(" or ", " and ")} leave this wheel at ${value}. Two readings, still two possible runs.`;
  if (head === "flag") return `${value === 1 ? "One full turn" : "No full turn"}. Only ${found.firsts[0]} clicks fit both readings.`;
  if (ask === "odd") return "We know the answer even while two runs still fit.";
  if (clarity < 0.22) return "The spot is sharp. The missing turn is still missing.";
  return stop === 13 ? "Thirteen clicks reach this spot. Another sixteen make a full turn and land on exactly the same spot." : "Both runs end at 12. The longer one went all the way round once more.";
}

/** The path a run takes round the dial after `clicks` clicks: a full first turn on its own inner track, then the arc to the stop. */
function RunPath({ run, clicks = run, className }: { run: number; clicks?: number; className: string }) {
  const long = run >= 16;
  const first = long ? Math.min(clicks, 16) : 0;
  const rest = long ? Math.max(0, clicks - 16) : clicks;
  return (
    <g className={`run-path ${className}`}>
      {first > 0 ? <path d={dialArc(0, first, INNER)} className="run-turn" /> : null}
      {long && clicks >= 16 ? <line x1={0} y1={-INNER} x2={0} y2={-OUTER} /> : null}
      {rest > 0 ? <path d={dialArc(0, rest, OUTER)} /> : null}
    </g>
  );
}

/** A small flat dial, for the cards and slips beside the text. */
function MiniDial({ run, className = "" }: { run: number; className?: string }) {
  const end = onDial(lastStop(run), OUTER);
  return (
    <svg viewBox="-1 -1 2 2" className={`mini-dial ${className}`} aria-hidden="true">
      <circle r={0.92} className="dial-line" />
      {Array.from({ length: 16 }, (_, i) => { const a = onDial(i, 0.92), b = onDial(i, 0.8); return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="dial-line" />; })}
      <RunPath run={run} className="is-open" />
      <circle cx={end.x} cy={end.y} r={0.09} className="mark-saved" />
    </svg>
  );
}

function Cards({ lit }: { lit?: (run: Run) => boolean }) {
  return (
    <table className="lab-table">
      <caption>The four runs allowed in this example</caption>
      <thead><tr><th scope="col">Clicks</th><th scope="col">Last stop</th><th scope="col">Odd?</th><th scope="col">Eight-stop wheel</th><th scope="col">Full turn?</th></tr></thead>
      <tbody>
        {RUNS.map((run) => (
          <tr key={run} data-lit={lit ? String(lit(run)) : undefined}><th scope="row">{run}</th><td>{lastStop(run)}</td><td>{odd(run) ? "Yes" : "No"}</td><td>{wheelAt(run)}</td><td>{flagAt(run) ? "Yes" : "No"}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function TurnLab(props: LabProps<"turn">) {
  const { state, onChange, look, onLook, bus, slots, reducedMotion, onEntry } = props;
  const [tab, setTab] = useState<Tab>("mark");
  const [forward, setForward] = useState<{ run: Run; clicks: number; saved: boolean } | null>(null);
  const [running, setRunning] = useState(false);
  const [pins, setPins] = useState<Run[]>([]);
  const [pair, setPair] = useState<readonly [Run, Run] | null>(null);
  const [test, setTest] = useState<"reports" | "repeat">("reports");
  const [canRepeat, setCanRepeat] = useState(false);
  /** The run the pickups actually sample. Used to make a reading when one is asked for, and nowhere in the reasoning. */
  const sampled = useRef<Run>(preparedRun(state.stop));

  const found = infer(state);
  const { stop, head, value, link, ask } = state;
  const onTrack = tab === "forwards";
  const fits = (run: Run) => found.firsts.includes(run);
  const short = stop as Run, long = (stop + 16) as Run;
  const pairs = head !== "off" && link === "fresh" ? (found.histories as Array<readonly [Run, Run]>) : [];

  useEffect(() => { if (pair && !pairs.some(([a, b]) => a === pair[0] && b === pair[1])) setPair(null); });

  useTicker(running && Boolean(forward) && forward!.clicks < forward!.run, reducedMotion ? 60 : 190, () => setForward((now) => (now ? { ...now, clicks: Math.min(now.run, now.clicks + 1) } : now)));
  useEffect(() => { if (forward && forward.clicks >= forward.run) setRunning(false); }, [forward]);

  const showTab = (next: string) => {
    setTab(next as Tab);
    if (next === "forwards") { onLook({ side: false }); setForward((now) => now ?? { run: 29, clicks: 0, saved: false }); }
    else if (next !== "closer") { onLook({ side: true }); setRunning(false); }
  };
  const pickStop = (next: Stop) => {
    if (next === stop && head === "off" && !onTrack) return;
    sampled.current = preparedRun(next);
    onChange({ stop: next, head: "off", value: null, link: "held", ask });
    setPair(null);
    if (onTrack) showTab("mark");
  };
  const pickHead = (next: Head) => {
    onChange({ ...state, head: next, value: next === "off" ? null : readHead(sampled.current, next), link: next === "off" ? "held" : link });
    if (onTrack) showTab("mark");
  };
  const setLink = (next: TurnState["link"]) => {
    const withFlag = head === "off" ? { head: "flag" as const, value: 1 } : {};
    onChange({ ...state, ...withFlag, link: next });
    setPair(next === "fresh" ? (stop === 13 ? [13, 28] : [12, 28]) : null);
  };
  const choose = (run: Run) => { setRunning(false); setForward({ run, clicks: 0, saved: false }); };
  const keepStop = () => {
    if (!forward) return;
    sampled.current = forward.run;
    onChange({ stop: lastStop(forward.run) as Stop, head: "off", value: null, link: "held", ask });
    setForward({ ...forward, saved: true });
  };
  const reset = () => {
    sampled.current = 29;
    onChange({ stop: 13, head: "off", value: null, link: "held", ask: "length" });
    onLook({ side: true, clarity: 0.38 });
    setTab("mark"); setForward(null); setRunning(false); setPins([]); setPair(null); setCanRepeat(false);
  };

  const tick = forward ? tickAt(forward.clicks) : null;
  const done = forward ? forward.clicks >= forward.run : false;
  const answer = answerText(state, found);
  const why = reason(state, found, look.clarity);
  const spoken = !found.compatible
    ? "No run fits the two readings under this rule."
    : link === "fresh" && head !== "off"
      ? `Separate runs: ${found.histories.length} ordered pairs fit. Possible first runs: ${found.firsts.join(" and ")}.`
      : `Selected mark: stop ${stop}. Possible first runs: ${found.firsts.join(" and ")} clicks. ${ask === "odd" ? answer : found.settled ? "The number of clicks is settled." : "The number of clicks is still open."}`;

  const spot = 0.028 + 0.2 * look.clarity;
  const hand = forward ? onDial(tick!.stop, 0.93) : null;
  const stopHere = onDial(stop, 0.93);

  const glass = (
    <>
      <GlassSheet bus={bus} on="plate" label={onTrack && forward ? `The dial after ${forward.clicks} of ${forward.run} clicks, at stop ${tick!.stop}.` : `The dial, with its saved mark at stop ${stop}.`}>
        <defs>
          <radialGradient id="turn-spot"><stop offset="0" stopColor="#fffaf0" stopOpacity="1" /><stop offset={Math.max(0.25, 1 - look.clarity * 1.1)} stopColor="#fff3dc" stopOpacity={0.95 - look.clarity * 0.45} /><stop offset="1" stopColor="#ffe9c4" stopOpacity="0" /></radialGradient>
          <pattern id="turn-hatch" width="0.05" height="0.05" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="0.05" stroke="#91D7DF" strokeWidth="0.008" opacity="0.5" /></pattern>
        </defs>
        <circle r={1} className="glass-ground" />
        <DialRing />
        {onTrack && forward ? (
          <>
            <circle r={INNER} className="track" /><circle r={OUTER} className="track" />
            {pins.map((run) => <RunPath key={run} run={run} className="is-pinned" />)}
            <RunPath run={forward.run} clicks={forward.clicks} className="is-running" />
            <line x1={0} y1={0} x2={hand!.x * 0.97} y2={hand!.y * 0.97} className="dial-hand" /><circle r={0.035} className="dial-hub" />
            <g transform="translate(0.16 -0.99)" className={`turn-catch ${tick!.flag ? "is-up" : ""}`}><path d="M0 0.05V-0.02l0.09 0.03l-0.09 0.03" transform={tick!.flag ? "rotate(-10)" : "rotate(78)"} /></g>
          </>
        ) : (
          <>
            {([12, 13] as const).map((mark) => { const at = onDial(mark, 0.93); return <circle key={mark} cx={at.x} cy={at.y} r={spot} fill="url(#turn-spot)" opacity={mark === stop ? 1 : 0.42} />; })}
            <line x1={onDial(stop, 0.72).x} y1={onDial(stop, 0.72).y} x2={stopHere.x} y2={stopHere.y} className="saved-notch" />
          </>
        )}
      </GlassSheet>
      {onTrack ? null : ([["near", short], ["far", long]] as const).map(([leaf, run]) => {
        const end = onDial(stop, 0.72), start = onDial(stop, OUTER);
        return (
          <GlassSheet key={leaf} bus={bus} on={leaf}>
            {fits(run) ? null : <circle r={0.97} fill="url(#turn-hatch)" opacity={0.35} />}
            <RunPath run={run} className={fits(run) ? (pair && pair[0] !== run ? "is-open is-quiet" : "is-open") : "is-out"} />
            <circle cx={0} cy={-OUTER} r={0.018} className="run-start" />
            <line x1={start.x} y1={start.y} x2={end.x} y2={end.y} className={fits(run) ? "run-notch" : "run-notch is-out"} />
          </GlassSheet>
        );
      })}
      {onTrack ? null : ([12, 13] as const).map((mark) => {
        const at = onDial(mark, 0.795);
        return (
          <GlassPoint key={mark} bus={bus} on="plate" x={at.x} y={at.y} className="turn-mark" >
            <button type="button" data-on={mark === stop ? "true" : "false"} aria-pressed={mark === stop} aria-label={`Mark ${mark}`} onClick={() => pickStop(mark)}>{mark}</button>
          </GlassPoint>
        );
      })}
      {!onTrack && look.side ? ([["near", short, 1.2, "below"], ["far", long, 15.1, "above"]] as const).map(([leaf, run, at, anchor]) => {
        const p = onDial(at, leaf === "near" ? 0.93 : 0.95);
        return (
          <GlassPoint key={leaf} bus={bus} on={leaf} x={p.x} y={p.y} anchor={anchor} className="turn-leaf">
            <span data-out={fits(run) ? undefined : "true"}>{run} clicks{fits(run) ? "" : " · excluded"}</span>
          </GlassPoint>
        );
      }) : null}
      <GlassPoint bus={bus} on="plate" x={look.side ? 0.14 : 0} y={look.side ? 0.1 : onTrack ? 0.2 : 0} className="turn-answer">
        {onTrack && forward ? (
          <p><strong>{forward.clicks}</strong><span>{forward.clicks === 1 ? "click" : "clicks"} · stop {tick!.stop}</span></p>
        ) : (
          <p data-short={ask === "odd" || !found.compatible ? "true" : undefined}><strong>{answer}</strong><span>{ask === "length" && found.compatible ? "clicks" : ""}</span></p>
        )}
      </GlassPoint>
    </>
  );

  const bay = (
    <div className="bay bay-turn" data-link={link} data-second={head === "off" ? "out" : "in"}>
      <section className="bay-slot" aria-label="Saved stop">
        <h3>Saved stop</h3>
        <Choice label="Pick a mark" hideLabel value={stop} options={[{ value: 12 as Stop, label: "12" }, { value: 13 as Stop, label: "13" }]} onChange={pickStop} />
        <p className="bay-serial">Run A</p>
      </section>
      <button type="button" className="bay-clamp" role="switch" aria-checked={link === "held"} disabled={head === "off"} onClick={() => setLink(link === "held" ? "fresh" : "held")}>
        <svg viewBox="0 0 64 28" aria-hidden="true"><path d={link === "held" ? "M4 24V8h56v16" : "M4 24V8h20M60 24V8H40"} /><circle cx="4" cy="24" r="3" /><circle cx="60" cy="24" r="3" />{link === "held" ? <circle cx="32" cy="8" r="5" className="clamp-screw" /> : <path d="M28 4l3 8M36 4l-3 8" />}</svg>
        <span>{head === "off" ? "Clamp" : link === "held" ? "Same run" : "Separate runs"}</span>
      </button>
      <section className="bay-slot" aria-label="Second reading">
        <h3>Second reading{head === "off" ? null : <strong>{head === "wheel" ? `Wheel ${value}` : value ? "Flag up" : "Flag down"}</strong>}</h3>
        <Choice label="Second probe" hideLabel value={head} options={[{ value: "off" as Head, label: "Out", hint: "Use the plate alone." }, { value: "wheel" as Head, label: "Eight-stop wheel", hint: "It turns one place per click and starts at zero too." }, { value: "flag" as Head, label: "Turn flag", hint: "This little catch remembers whether the dial passed through zero again." }]} onChange={pickHead} />
        <p className="bay-serial">{head === "off" ? "No second reading" : link === "held" ? "Run A" : "Run B"}</p>
      </section>
      <section className="bay-slot is-known" aria-label="What we know">
        <h3>What we know</h3>
        <Choice label="Question" hideLabel value={ask} options={[{ value: "length" as const, label: "How many clicks?" }, { value: "odd" as const, label: "Was the number odd?" }]} onChange={(next) => onChange({ ...state, ask: next })} />
        <p className="bay-answer">{answer}</p>
      </section>
    </div>
  );

  const panel = (
    <LabPanel props={props} place="On the plate" title="One mark. How many journeys?" tabs={TABS} tab={tab} onTab={showTab}
      foot={
        <p className="lab-foot">
          This is the finite case of <EntryLink id="foundation-target-necessity" onEntry={onEntry}>what a reading can settle</EntryLink>,{" "}
          <EntryLink id="foundation-minimal-completion" onEntry={onEntry}>the least addition that settles it</EntryLink> and{" "}
          <EntryLink id="foundation-non-equivalence" onEntry={onEntry}>why one mark can have several sources</EntryLink>.
        </p>
      }>
      <p className="sr-only" aria-live="polite">{onTrack ? (done ? `${forward!.run} clicks. The dial stands at ${tick!.stop}.` : "") : spoken}</p>
      {tab === "mark" ? (
        <>
          <p className="lab-text">This dial has sixteen stops, numbered 0 to 15. It starts at zero. Each click moves it one place clockwise. We have four possible runs: 12, 13, 28 or 29 clicks. The plate kept the last position.</p>
          <div className="lab-result" data-settled={found.settled && found.compatible}>
            <p className="lab-result-main">{answer}</p>
            <p>{why}</p>
            {head === "off" ? null : <p className="lab-count">{found.firsts.length} possible first {found.firsts.length === 1 ? "run" : "runs"}{link === "fresh" ? ` · ${found.histories.length} ordered pairs` : ""}</p>}
          </div>
          <div className="atlas-actions">
            {head === "off" ? (
              <><button type="button" className="atlas-button is-primary" onClick={() => pickHead("flag")}>Read the turn flag</button><button type="button" className="atlas-button" onClick={() => pickHead("wheel")}>Try the eight-stop wheel</button></>
            ) : (
              <>
                {head === "flag" ? <button type="button" className="atlas-button" onClick={() => onChange({ ...state, value: HEAD_VALUES.flag.find((item) => item !== value)! })}>Try the other flag</button> : <button type="button" className="atlas-button is-primary" onClick={() => pickHead("flag")}>Read the turn flag</button>}
                <button type="button" className="atlas-button" onClick={() => pickHead("off")}>Use plate only</button>
              </>
            )}
          </div>
          {head === "off" ? null : <p className="lab-text"><strong>What changed?</strong> {head === "wheel" ? "The wheel measured something already given by the stop." : "The flag kept the one difference we needed."}</p>}
          <div className="lab-look">
            <Dial label="Iris · image clarity" words={clarityWords(look.clarity)} value={look.clarity} min={0} max={1} step={0.01} onChange={(clarity) => onLook({ clarity })} />
            <p className="lab-hint">Close the iris to sharpen neighbouring marks. The saved stop stays the same.</p>
            <Choice label="View" value={look.side ? "side" : "face"} options={[{ value: "face", label: "Face the plate" }, { value: "side", label: "Look from the side" }]} onChange={(next) => onLook({ side: next === "side" })} columns={2} />
          </div>
        </>
      ) : null}

      {tab === "forwards" && forward && tick ? (
        <>
          <p className="lab-text">Choose a run. Watch the counter cross each stop. Then decide what to keep.</p>
          <Choice label="Try this run" value={forward.run} columns={4} options={RUNS.map((run) => ({ value: run, label: String(run) }))} onChange={choose} />
          <div className="lab-result">
            <p className="lab-result-main">Click {forward.clicks} <small>of {forward.run}</small></p>
            <p>{forward.saved ? `You saw the run. The plate kept only ${lastStop(forward.run)}.` : done ? (forward.run === 29 ? "One turn and thirteen more clicks." : forward.run === 28 ? "One turn and twelve more clicks." : `Stop ${forward.run}, without a full turn.`) : tick.clicks === 16 ? "Back at zero. The catch stays up." : tick.flag ? "The catch is up. The count goes on." : forward.clicks === 0 ? "The dial stands at zero." : `The dial stands at ${tick.stop}.`}</p>
          </div>
          <div className="atlas-actions">
            {done ? (
              <><button type="button" className="atlas-button is-primary" onClick={keepStop} disabled={forward.saved}>Keep just the stop</button><button type="button" className="atlas-button" onClick={() => choose(forward.run)}>Run it again</button></>
            ) : (
              <><button type="button" className="atlas-button is-primary" onClick={() => setRunning(!running)}>{running ? "Pause" : "Run the dial"}</button><button type="button" className="atlas-button" onClick={() => { setRunning(false); setForward({ ...forward, clicks: forward.clicks + 1 }); }}>Step one click</button></>
            )}
            <button type="button" className="atlas-button" disabled={pins.includes(forward.run)} onClick={() => setPins([...pins, forward.run].sort((a, b) => a - b))}>Pin this run</button>
          </div>
          {forward.saved ? <div className="lab-callout"><p>What could have left {lastStop(forward.run)}?</p><button type="button" className="atlas-button is-primary" onClick={() => showTab("mark")}>See all the runs that fit</button></div> : null}
          {pins.length ? (
            <div className="lab-pins">
              <ul>{pins.map((run) => <li key={run}><MiniDial run={run} /><span><strong>{run} clicks</strong> stop {lastStop(run)}</span></li>)}</ul>
              {pins.some((run) => pins.some((other) => other !== run && lastStop(other) === lastStop(run))) ? <p className="lab-text">The paths differ. The last mark agrees.</p> : null}
              <button type="button" className="atlas-stepper-exit" onClick={() => setPins([])}>Clear pins</button>
            </div>
          ) : null}
        </>
      ) : null}

      {tab === "clamp" ? (
        <>
          <h3 className="lab-subhead">Did both readings come from the same run?</h3>
          <p className="lab-text">{head === "flag" && value === 1 ? `The plate says ${stop}. The flag says there was a full turn.` : head === "off" ? `The plate says ${stop}. There is no second reading yet: choose a rule below to take the flag.` : `The plate says ${stop}. The second reading is ${head === "wheel" ? `${value} on the wheel` : "flag down"}.`} Keep those readings on the glass and change how you think they were made.</p>
          <Choice label="How the second reading was taken" value={head === "off" ? null : link} columns={2} options={[{ value: "held" as const, label: "Hold this run" }, { value: "fresh" as const, label: "Draw again" }]} onChange={setLink} />
          {head === "off" ? null : (
            <>
              <div className="lab-result" data-settled={found.settled && found.compatible && ask === "length"}>
                <p className="lab-result-main">{found.compatible ? list(found.firsts) : "No match"}</p>
                <p>{link === "held" ? (found.compatible ? `Both pickups read the same run. ${found.firsts.length === 1 ? `Only ${found.firsts[0]} clicks fit.` : "Two runs still fit."}` : "No single run gives both readings.") : `The plate reads the first run. The second pickup reads another, independently chosen run. Now the first could have been ${list(found.firsts)} clicks.`}</p>
              </div>
              {link === "fresh" ? (
                <>
                  <h4 className="lab-minor">{pairs.length === 4 ? "Four" : pairs.length} possible pairs</h4>
                  <div className="lab-pairs" role="group" aria-label="Possible pairs">
                    {pairs.map(([a, b]) => { const on = pair?.[0] === a && pair[1] === b; return <button key={`${a}-${b}`} type="button" aria-pressed={on} onClick={() => setPair([a, b])}>{a}, then {b}</button>; })}
                  </div>
                  {pair ? (
                    <div className="lab-story">
                      <figure><MiniDial run={pair[0]} /><figcaption>First run <strong>{pair[0]}</strong><br />left the stop {stop}</figcaption></figure>
                      <figure><MiniDial run={pair[1]} /><figcaption>Second run <strong>{pair[1]}</strong><br />{head === "flag" ? (value ? "raised the flag" : "left the flag down") : `left the wheel at ${value}`}</figcaption></figure>
                      <p className="lab-text">{pair[0] === pair[1] ? `Both runs were ${pair[0]} clicks long. They are still two runs.` : "Both readings are right. Combining them into a single journey would give us the wrong story."}</p>
                    </div>
                  ) : null}
                </>
              ) : null}
              <p className="lab-caption">Same readings. Different rules for taking them.</p>
            </>
          )}
          <h3 className="lab-subhead">Can the totals give it away?</h3>
          <Choice label="Test" hideLabel value={test} columns={2} options={[{ value: "reports" as const, label: "Count the reports" }, { value: "repeat" as const, label: "Read the stop twice" }]} onChange={setTest} />
          {test === "reports" ? (
            <>
              <div className="lab-shares">
                {(["held", "fresh"] as const).map((rule) => (
                  <table key={rule} className="lab-table"><caption>{rule === "held" ? "One run" : "A fresh draw"}</caption><thead><tr><th scope="col">Stop, flag</th><th scope="col">Share</th></tr></thead>
                    <tbody>{pairShares(rule).map((cell) => <tr key={`${cell.stop}${cell.flag}`}><th scope="row">{cell.stop}, {cell.flag ? "up" : "down"}</th><td><span className="share-bar" style={{ width: `${(cell.count / cell.total) * 200}%` }} />{cell.count} of {cell.total}</td></tr>)}</tbody></table>
                ))}
              </div>
              <p className="lab-text">Give each card an equal chance. With one run, each report pair occurs once among four possibilities. With a fresh draw for the second reading, each occurs four times among sixteen. Both displays give every pair a one-in-four chance.</p>
            </>
          ) : (
            <>
              <label className="lab-check"><input type="checkbox" checked={canRepeat} onChange={(event) => setCanRepeat(event.target.checked)} /><span>Let this instrument read the last stop twice</span></label>
              {canRepeat ? (
                <>
                  <Drawer />
                  <p className="lab-text">Holding one run gives the same stop both times ({repeatDisagreement("held").count} of {repeatDisagreement("held").total} differ). Drawing afresh gives different stops half the time ({repeatDisagreement("fresh").count} of {repeatDisagreement("fresh").total}). A mismatch rules out a hold in this example. One match leaves both explanations open.</p>
                </>
              ) : <p className="lab-hint">This instrument has no permission to repeat the reading.</p>}
            </>
          )}
        </>
      ) : null}

      {tab === "closer" ? (
        <>
          <h3 className="lab-subhead">Read the four cards</h3>
          <Cards lit={fits} />
          <p className="lab-text"><strong>Why four cards?</strong> These are the runs allowed in this example. Add a 45-click run and it too would stop at 13 with the flag up. We would need to know how many times the dial went round.</p>
          <h3 className="lab-subhead">When does a reading answer a question?</h3>
          <p className="lab-text">Collect all the possible runs behind the same reading. Mathematicians call that set a <em>fibre</em>. If every member gives the same answer, the reading settles the question. If even two disagree, the reading alone leaves it open.</p>
          <p className="lab-text">For a run of <var>n</var> clicks the plate keeps <var>p</var> = <var>n</var> mod 16, the remainder after division by 16. The small wheel reads <var>p</var> mod 8. On our four cards the turn flag gives <var>f</var> = 0 or 1, and <var>n</var> = <var>p</var> + 16<var>f</var>. We have recovered the number of clicks. We still have no record of a pause between clicks.</p>
          <h3 className="lab-subhead">Try the same two numbers in the Arithmetic Observatory</h3>
          <p className="lab-text">Open <a className="atlas-link" href="/arithmetic/observatory/residues">Residues</a> with 13 and 29 at prime 2. At depth four they agree. At depth five they separate. The fifth binary digit carries the extra turn in this example.</p>
        </>
      ) : null}
      <button type="button" className="atlas-stepper-exit lab-reset" onClick={reset} title="Start again at mark 13 with the plate alone.">Reset example</button>
    </LabPanel>
  );

  return <>{createPortal(glass, slots.glass)}{createPortal(bay, slots.bay)}{createPortal(panel, slots.panel)}</>;
}

/** All sixteen ordered pairs. Held runs lie on the diagonal; the hatched pairs would show two different stops. */
function Drawer() {
  return (
    <table className="lab-table lab-drawer">
      <caption>First run down the side, second run across. Pairs with two different stops are hatched; one held run lies on the diagonal.</caption>
      <thead><tr><td />{RUNS.map((run) => <th key={run} scope="col">{run}</th>)}</tr></thead>
      <tbody>{RUNS.map((a) => <tr key={a}><th scope="row">{a}</th>{RUNS.map((b) => <td key={b} data-differ={lastStop(a) !== lastStop(b)} data-held={a === b}>{lastStop(a)}, {lastStop(b)}</td>)}</tr>)}</tbody>
    </table>
  );
}
