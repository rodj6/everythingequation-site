/**
 * The worked mark, written out: the same dial, the same four runs and the same
 * reasoning as the exhibit on the plate, as an ordinary part of the page. It
 * needs no script, and every count in it comes from the exhibit's own model.
 */
import Link from "next/link";
import { flagAt, infer, INITIAL_TURN, lastStop, RUNS, wheelAt } from "@/atlas/exhibits/turn";
import { LABS } from "@/atlas/labs";
import { dialArc, onDial } from "@/components/atlas/labs/dial-geometry";

const OUTER = 0.62, INNER = 0.44;

function Dial({ run }: { run: number | null }) {
  const long = run !== null && run >= 16;
  const mark = onDial(13, 0.9);
  return (
    <svg viewBox="-1.08 -1.08 2.16 2.16" role="img" aria-label={run === null ? "A sixteen-stop dial with one mark at stop 13." : `The path of ${run} clicks, ending at stop ${lastStop(run)}${long ? " after one full turn" : ""}.`}>
      <circle r={0.9} className="dial-line" />
      {Array.from({ length: 16 }, (_, stop) => { const a = onDial(stop, 0.9), b = onDial(stop, 0.83), n = onDial(stop, 1.01); return <g key={stop}><line x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="dial-line" /><text x={n.x} y={n.y} className="dial-number">{stop}</text></g>; })}
      {run !== null ? (
        <g className="run-path is-open">
          {long ? <><path d={dialArc(0, 16, INNER)} /><line x1={0} y1={-INNER} x2={0} y2={-OUTER} /></> : null}
          <path d={dialArc(0, run % 16, OUTER)} />
        </g>
      ) : null}
      <circle cx={mark.x} cy={mark.y} r={0.055} className="mark-saved" />
    </svg>
  );
}

export default function AtlasWorkedMark() {
  const plate = infer(INITIAL_TURN);
  const wheel = infer({ ...INITIAL_TURN, head: "wheel", value: 5 });
  const flag = infer({ ...INITIAL_TURN, head: "flag", value: 1 });
  const fresh = infer({ ...INITIAL_TURN, head: "flag", value: 1, link: "fresh" });
  return (
    <section id="worked-mark" className="atlas-worked" aria-labelledby="atlas-worked-heading">
      <div className="atlas-worked-text">
        <p className="section-label">On the plate</p>
        <h2 id="atlas-worked-heading">One mark. How many journeys?</h2>
        <p className="atlas-reading-lead">
          This dial has sixteen stops, numbered 0 to 15. It starts at zero. Each click moves it one place clockwise. We have
          four possible runs: {RUNS.slice(0, -1).join(", ")} or {RUNS.at(-1)} clicks. The plate kept the last position: 13.
        </p>
        <ol className="atlas-worked-steps">
          <li><strong>{plate.firsts.join(" or ")} clicks.</strong> Thirteen clicks reach this spot. Another sixteen make a full turn and land on exactly the same spot. Both numbers are odd, so that much is known already.</li>
          <li><strong>A sharper picture changes nothing.</strong> The spot can be made as fine as we like. The missing turn is still missing.</li>
          <li><strong>An eight-stop wheel reads 5.</strong> Both {wheel.firsts.join(" and ")} leave it there. Two readings, still two possible runs.</li>
          <li><strong>A turn flag is up.</strong> It remembers whether the dial passed through zero again. Only {flag.firsts.join("")} clicks fit both readings.</li>
          <li><strong>If the flag came from a separate run,</strong> {fresh.histories.length} ordered pairs fit, and the first run could again have been {fresh.firsts.join(" or ")} clicks.</li>
        </ol>
        <p className="atlas-section-open"><a href="/atlas?mode=trace&lab=turn&v=1&stop=13" data-atlas-lab="turn">Work it on the instrument ↑</a></p>
      </div>
      <div className="atlas-worked-figures">
        <figure><Dial run={null} /><figcaption>What the plate kept</figcaption></figure>
        <figure><Dial run={13} /><figcaption>13 clicks</figcaption></figure>
        <figure><Dial run={29} /><figcaption>29 clicks</figcaption></figure>
      </div>
      <table className="lab-table">
        <caption>The four runs allowed in this example</caption>
        <thead><tr><th scope="col">Clicks</th><th scope="col">Last stop</th><th scope="col">Odd?</th><th scope="col">Eight-stop wheel</th><th scope="col">Full turn?</th></tr></thead>
        <tbody>{RUNS.map((run) => <tr key={run}><th scope="row">{run}</th><td>{lastStop(run)}</td><td>{run % 2 ? "Yes" : "No"}</td><td>{wheelAt(run)}</td><td>{flagAt(run) ? "Yes" : "No"}</td></tr>)}</tbody>
      </table>
      <div className="atlas-worked-more">
        <h3>More to work by hand</h3>
        <ul>{LABS.filter((lab) => lab.id !== "turn").map((lab) => <li key={lab.id}><a href={`/atlas?lab=${lab.id}&v=1`} data-atlas-lab={lab.id}>{lab.title}</a> {lab.line}</li>)}</ul>
        <p>
          The same two numbers can be compared in the <Link href="/arithmetic/observatory/residues">Arithmetic Observatory</Link>, under Residues, with 13 and 29 at prime 2. At depth four they agree. At depth five they separate.
        </p>
      </div>
    </section>
  );
}
