"use client"

import { useMemo, useState, type ReactNode } from "react"
import {
  assignments, candidateOrders, comparison, heatLaw, multiplicities, norm, observed, occupied, positiveOctants,
  reconstruct, returnAt, rotation, smithDepths, visibleAxis, type Matrix2, type Primary, type Quaternion,
} from "./calculations"
import "../arithmetic/observatory/sign-exhibits.css"
import "../arithmetic/instrument.css"
import "./reflective.css"

const book = "/research/reflective-mathematics/"
const bridge = "/research/arithmetic-spectral-bridge/"
const groups = "/research/heat-ratio-law/"
const minus = (x: number | string) => String(x).replace("-", "−")
const gold = "#f1cc8e", cyan = "#7ee0e6", line = "#43616b", ink = "#e5eaed"

function Choices({ name, labels, value, change }: {
  name: string; labels: ReactNode[]; value: number; change: (index: number) => void
}) {
  return <fieldset className="sg-choices"><legend>{name}</legend><div>
    {labels.map((label, i) => <button key={i} type="button" aria-pressed={value === i} onClick={() => change(i)}>{label}</button>)}
  </div></fieldset>
}
function Stepper({ name, value, min, max, change }: {
  name: string; value: number; min: number; max: number; change: (value: number) => void
}) {
  return <div className="rm-stepper" role="group" aria-label={name}>
    <span>{name}</span>
    <button type="button" aria-label={"Decrease " + name} disabled={value <= min} onClick={() => change(value - 1)}>−</button>
    <output>{minus(value)}</output>
    <button type="button" aria-label={"Increase " + name} disabled={value >= max} onClick={() => change(value + 1)}>+</button>
  </div>
}

/* 01 ------------------------------------------------------------------ */
const maps: { name: string; matrix: Matrix2 }[] = [
  { name: "First axis", matrix: [[2, 0], [0, 0]] },
  { name: "Second axis", matrix: [[0, 0], [2, 0]] },
  { name: "Depths 0 and 2", matrix: [[1, 0], [1, 4]] },
  { name: "Depths 1 and 1", matrix: [[2, 0], [0, 2]] },
]
const moduli: Record<number, number[]> = { 2: [1, 2, 3, 4], 3: [1, 2], 5: [1] }

function Returns() {
  const [matrix, setMatrix] = useState<Matrix2>(maps[0].matrix)
  const [p, setPrime] = useState(2)
  const [depth, setDepth] = useState(2)
  const k = Math.min(depth, moduli[p].length)
  const n = p ** k
  const grid = useMemo(() => occupied(matrix, n), [matrix, n])
  const count = grid.flat().filter(Boolean).length
  const depths = smithDepths(matrix, p)
  const returns = Array.from({ length: 6 }, (_, i) => returnAt(depths, i + 1))
  const seen = multiplicities(returns)
  const cell = 288 / n
  const set = (r: number, c: number, v: number) =>
    setMatrix(matrix.map((row, i) => row.map((x, j) => (i === r && j === c ? v : x))) as Matrix2)
  const preset = maps.findIndex((m) => JSON.stringify(m.matrix) === JSON.stringify(matrix))
  const pivots = seen.flatMap((m, j) => (m ? [`${m} at depth ${j}`] : []))
  return <section id="returns">
    <div className="sg-kicker">01 · Integral maps</div>
    <h2>What does a count remember?</h2>
    <p className="sg-lead">Send every pair of integers through a 2 × 2 matrix and look at the outputs modulo p<sup>k</sup>.
      The observer learns only how many positions are occupied. Raise k and watch what the count records.</p>
    <div className="sg-tools">
      <Choices name="Map" value={preset} labels={maps.map((m) => m.name)} change={(i) => setMatrix(maps[i].matrix)} />
      <Choices name="Prime p" value={[2, 3, 5].indexOf(p)} labels={["2", "3", "5"]} change={(i) => setPrime([2, 3, 5][i])} />
      <Choices name="Precision k" value={k - 1} labels={moduli[p].map(String)} change={(i) => setDepth(i + 1)} />
    </div>
    <div className="sg-grid">
      <figure className="sg-tile">
        <svg viewBox="0 0 320 320" role="img" aria-label={`${count} of ${n * n} positions modulo ${n} are occupied.`}>
          <defs><radialGradient id="rm-dot" cx=".34" cy=".28" r=".8"><stop stopColor="#fff" /><stop offset=".28" stopColor="#a9f3f6" /><stop offset=".7" stopColor="#3aa3aa" /><stop offset="1" stopColor="#0f4d54" /></radialGradient></defs>
          <rect x="16" y="16" width="288" height="288" fill="none" stroke={line} />
          {n <= 16 && Array.from({ length: n - 1 }, (_, i) => <path key={i} stroke="#19313b"
            d={`M${16 + cell * (i + 1)} 16V304M16 ${16 + cell * (i + 1)}H304`} />)}
          {grid.flatMap((row, y) => row.map((on, x) => on && <circle key={y + "," + x} fill="url(#rm-dot)" className={n <= 16 ? "rm-bead" : undefined}
            cx={16 + cell * (x + .5)} cy={304 - cell * (y + .5)} r={Math.max(3.5, cell * .22)} />))}
        </svg>
        <figcaption>Outputs modulo {n}. The first coordinate runs right and the second runs up, both from 0.</figcaption>
      </figure>
      <div>
        <div className="rm-matrix" role="group" aria-label="Matrix entries">
          {matrix.map((row, r) => row.map((v, c) => <Stepper key={r + "," + c} min={-9} max={9} value={v}
            name={`row ${r + 1}, column ${c + 1}`} change={(x) => set(r, c, x)} />))}
        </div>
        <div role="status">
          <p className="sg-reading">{count} {count === 1 ? "position" : "positions"} modulo {n}</p>
          <p>log<sub>{p}</sub> {count} = {returns[k - 1]}. {depths.length
            ? <>The second differences below find {depths.length === 1 ? "one direction" : "two directions"}: {pivots.join(", ") || "beyond the levels shown"}.</>
            : "Every output is zero, so every count is one."}</p>
        </div>
        <div className="sg-scroll" role="region" tabIndex={0} aria-label="Returns and their differences">
          <table className="sg-matrix">
            <caption>N<sub>k</sub> is the base-{p} logarithm of the count modulo {p}<sup>k</sup></caption>
            <thead><tr><th scope="col">Level</th>{returns.map((_, i) => <th scope="col" key={i} data-pick={i + 1 === k}>{i + 1}</th>)}</tr></thead>
            <tbody>
              <tr><th scope="row">N<sub>k</sub></th>{returns.map((x, i) => <td key={i} data-pick={i + 1 === k}>{x}</td>)}</tr>
              <tr><th scope="row">Increase</th>{returns.map((x, i) => <td key={i}>{x - (returns[i - 1] ?? 0)}</td>)}</tr>
              <tr><th scope="row">Pivots at depth k − 1</th>{returns.map((_, i) => <td key={i}>{seen[i]}</td>)}</tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <p>Compare the first two maps. Every row of the table agrees, at every prime, while the dots lie on different axes.
      More precision cannot separate them. Asking whether an output modulo 5 has a nonzero first coordinate does.</p>
    <div className="sg-links">
      <a href={bridge + "section-1#theorem-1.1"}>Correspondence · Paper I, Theorem 1.1 ↗</a>
      <a href={book + "section-1-1#figure-1.1"}>The missing axis · §1.1 ↗</a>
      <a href={book + "section-9-1"}>Marked placement · Chapter 9 ↗</a>
    </div>
  </section>
}

/* 02 ------------------------------------------------------------------ */
const component = (p: number, parts: number[]) => ({ p, parts })
const two = [[], [1], [2], [1, 1], [3], [2, 1], [1, 1, 1]], three = [[], [1], [2], [1, 1]], five = [[], [1]]
const cyclic = (p: number, parts: number[]) => parts.map((a) => "C" + p ** a).join(" × ")
const groupName = (g: Primary[]) => g.map((x) => cyclic(x.p, x.parts)).join(" × ")
const mass = ([a, b]: [number, number]) => (a === 0 ? "0" : a + "/" + b)

function HeatRatios() {
  const [choice, setChoice] = useState([5, 1, 0])
  const [rates, setRates] = useState([1, 2, 1])
  const [open, setOpen] = useState(false)
  const menus = [two, three, five], primes = [2, 3, 5]
  const group: Primary[] = primes.flatMap((p, i) =>
    menus[i][choice[i]].length ? [{ ...component(p, menus[i][choice[i]]), rate: rates[i] }] : [])
  const key = JSON.stringify(group)
  const result = useMemo(() => {
    const g = JSON.parse(key) as Primary[]
    if (!g.length) return null
    const law = heatLaw(g), table = observed(law)
    return { law, table, orders: candidateOrders(table), found: reconstruct(table) }
  }, [key])
  const pick = (i: number, v: number) => { setOpen(false); setChoice(choice.map((x, j) => (j === i ? v : x))) }
  const rate = (i: number, v: number) => { setOpen(false); setRates(rates.map((x, j) => (j === i ? v : x))) }
  const top = result ? result.table.length - 1 : 0
  const high = result ? Math.max(...result.law.counts) : 1
  const wide = 340 / (2 * top + 1)
  return <section id="heat-ratios">
    <div className="sg-kicker">02 · Finite abelian groups</div>
    <h2>One law, no names</h2>
    <p className="sg-lead">Give each character of a finite abelian group an energy. A prime contributes its rate once for every
      power of it in the character’s order. Pick two different characters at random and record only the difference of energies.</p>
    <div className="sg-tools">
      {primes.map((p, i) => <div key={p} className="rm-prime">
        <label>Part at {p}<select value={choice[i]} onChange={(e) => pick(i, Number(e.target.value))}>
          {menus[i].map((parts, v) => <option key={v} value={v}>{parts.length ? cyclic(p, parts) : "none"}</option>)}
        </select></label>
        <Stepper name={"rate at " + p} min={1} max={4} value={rates[i]} change={(v) => rate(i, v)} />
      </div>)}
    </div>
    {result ? <div className="sg-grid sg-main">
      <figure>
        <svg className="rm-bars" viewBox="0 0 360 200" role="img"
          aria-label={"Signed law: " + result.table.map((m, s) => `mass ${mass(m)} at ${s ? "plus or minus " + s : 0}`).join(", ")}>
          <path d="M10 170H350" stroke={line} />
          {Array.from({ length: 2 * top + 1 }, (_, i) => {
            const s = i - top, h = 145 * result.law.counts[Math.abs(s)] / high
            return <g key={i}>
              <rect x={10 + wide * (i + .14)} width={wide * .72} y={170 - h} height={h} rx="2" className="lit-ink" fill={s ? cyan : gold} />
              {(top < 9 || s % 2 === 0) && <text x={10 + wide * (i + .5)} y="188" textAnchor="middle" fill={ink} fontSize="11">{minus(s)}</text>}
            </g>
          })}
        </svg>
        <figcaption>The complete law of the signed difference. The gold bar holds ties between different characters.</figcaption>
      </figure>
      <div>
        <div className="sg-kicker">The observer receives</div>
        <p className="sg-mono rm-table">{result.table.map((m, s) => <span key={s}>{s ? "±" + s : "0"}: {mass(m)}</span>)}</p>
        <p>The common denominator and the mass at ±{top} leave {result.orders.length === 1 ? "one possible order" : result.orders.length + " possible orders"}:
          {" "}{result.orders.slice(0, 14).join(", ")}{result.orders.length > 14 ? ", …" : ""}.</p>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "Hide the reconstruction" : "Reconstruct the group"}</button>
        <div role="status">{open && result.found.map((g, i) => <div key={i}>
          <p className="sg-reading">{groupName(g)}</p>
          <p>{g.map((x) => `Rate ${x.rate} at ${x.p}`).join(", ")}. Among all groups of the possible orders with positive integer rates,
            {result.found.length === 1 ? " only this one gives the table." : " these give the table."}</p>
        </div>)}</div>
      </div>
    </div> : <p role="status">Choose at least one part. The trivial group has no pair of different characters.</p>}
    <p>Set the rates at 2 and 3 to the same value. Their contributions now fall on the same positions, and the law still names both primes.
      The search here tries every finite candidate with integer rates. The theorem allows arbitrary positive real rates and proves uniqueness without a search.</p>
    <div className="sg-links">
      <a href={groups + "section-1#theorem-1.1"}>Classification · Paper II, Theorem 1.1 ↗</a>
      <a href={groups + "section-10#sub-10.1"}>The opening example here · §10.1 ↗</a>
      <a href={groups + "appendix-b"}>When torsion defeats recovery · Appendix B ↗</a>
    </div>
  </section>
}

/* 03 ------------------------------------------------------------------ */
const presets: { name: string; q: Quaternion }[] = [
  { name: "Mark", q: [1, 0, 0, 0] }, { name: "4 + i", q: [4, 1, 0, 0] }, { name: "3 + 2i + 2j", q: [3, 2, 2, 0] },
  { name: "1 + 2i + 3j + 4k", q: [1, 2, 3, 4] }, { name: "1 + 2i + 3j − 4k", q: [1, 2, 3, -4] }, { name: "Reversal", q: [1, 1, 0, 0] },
]
const view = (() => {
  // A fixed viewing rotation so that no axis points straight at the reader.
  const r = rotation([10, -4, 5, 1]), n = norm([10, -4, 5, 1])
  return r.map((row) => row.map((x) => x / n))
})()
const turn = (v: number[]) => view.map((row) => row.reduce((s, x, i) => s + x * v[i], 0))

function Frame({ q, label, suffix = "" }: { q: Quaternion; label: string; suffix?: "" | "-image" }) {
  const key = q.join()
  const { axes, fill } = useMemo(() => {
    const quat = key.split(",").map(Number) as Quaternion
    const r = rotation(quat), n = norm(quat)
    const columns = [0, 1, 2].map((j) => turn(r.map((row) => row[j] / n)))
    return { axes: columns, fill: positiveOctants(columns, 100) }
  }, [key])
  return <figure className="rm-frame">
    <svg viewBox="-150 -150 300 300" role="img" aria-label={label}>
      <defs>
        <radialGradient id={"rm-globe" + suffix} cx=".34" cy=".26" r=".86"><stop stopColor="#3d6a76" /><stop offset=".4" stopColor="#17333d" /><stop offset="1" stopColor="#060d11" /></radialGradient>
        <radialGradient id={"rm-sheen" + suffix} cx=".32" cy=".2" r=".7"><stop stopColor="#fff" stopOpacity=".30" /><stop offset=".5" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <circle r="100" fill={"url(#rm-globe" + suffix + ")"} />
      <path d={fill} stroke={gold} strokeWidth="1.2" fill="none" opacity=".72" />
      <circle r="100" fill={"url(#rm-sheen" + suffix + ")"} stroke="#9fd6df" strokeOpacity=".6" />
      {axes.map(([x, y, z], i) => {
        const s = z < 0 ? -1 : 1
        return <g key={i}>
          {visibleAxis([x, y, z]).map(([from, to]) => <path key={from} stroke={ink} strokeWidth="4" className="lit-ink" strokeLinecap="round"
            d={`M${100 * from * x} ${-100 * from * y}L${100 * to * x} ${-100 * to * y}`} />)}
          <circle cx={100 * s * x} cy={-100 * s * y} r="3.6" fill={ink} />
          <text x={140 * s * x} y={-140 * s * y + 5} fill={cyan} fontSize="16" textAnchor="middle">{i + 1}</text>
        </g>
      })}
    </svg>
    <figcaption>{label}</figcaption>
  </figure>
}

function Frames() {
  const [q, setQ] = useState<Quaternion>([4, 1, 0, 0])
  const [reversed, setReversed] = useState(false)
  const zero = norm(q) === 0
  const [a, b] = zero ? [0, 1] : comparison(q)
  const value = (reversed ? -a : a) / b
  const shown = b === 1 ? minus(reversed ? -a : a) : minus((reversed ? -a : a) + "/" + b)
  // Reversing the cycle changes the sign of the cubic. A half turn cannot do it, a quarter turn about an axis can.
  const drawn: Quaternion = reversed ? [q[0] - q[1], q[0] + q[1], q[2] + q[3], q[3] - q[2]] : q
  const preset = presets.findIndex((x) => x.q.join() === q.join())
  return <section id="frames">
    <div className="sg-kicker">03 · Marked geometry</div>
    <h2>Three axes and a direction of travel</h2>
    <p className="sg-lead">A marked frame is three perpendicular lines in a cyclic order. Its harmonic cubic is positive on alternate
      octants of the sphere. An integral quaternion turns the mark into a second frame, and one signed number compares them.</p>
    <div className="sg-tools"><Choices name="Quaternion" value={preset} labels={presets.map((x) => x.name)} change={(i) => setQ(presets[i].q)} /></div>
    <div className="rm-matrix rm-quaternion" role="group" aria-label="Quaternion coordinates">
      {["1", "i", "j", "k"].map((name, i) => <Stepper key={name} name={"coefficient of " + name} min={-5} max={5} value={q[i]}
        change={(v) => setQ(q.map((x, j) => (j === i ? v : x)) as Quaternion)} />)}
    </div>
    {zero ? <p role="status">The zero quaternion gives no rotation. Change a coordinate.</p> : <div className="rm-frames">
      <Frame q={[1, 0, 0, 0]} label="The mark" />
      <Frame q={drawn} suffix="-image" label={reversed ? "The image, with its cycle reversed" : "The image under the quaternion"} />
      <div>
        <div role="status">
          <div className="sg-kicker">Signed comparison K</div>
          <p className="sg-reading">{shown}</p>
          <p>{b === 1 ? "" : "About " + minus(value.toFixed(4)) + ". "}{value === 1 ? "The two frames are the same marked point." :
            value === -1 ? "The axes agree and the cycles run in opposite directions." :
              value === 0 ? "The two cubics are orthogonal." : value > 0 ? "The cubics agree in sign more than they differ." : "The cubics differ in sign more than they agree."}</p>
        </div>
        <button type="button" aria-pressed={reversed} onClick={() => setReversed(!reversed)}>Reverse the cycle</button>
        <p>K is the permanent of the rotation matrix. The norm of the quaternion is {norm(q)}, so the denominator divides {norm(q)}<sup>3</sup>.</p>
      </div>
    </div>}
    <p>The quaternions 4 + i and 3 + 2i + 2j both have norm 17, and left multiplication by either has the same Smith factors.
      Their comparisons with the mark have opposite signs. Now try the two presets with 4k and −4k. The frames differ and the number does not,
      so one comparison cannot place a frame. The monograph asks how many comparisons can.</p>
    <div className="sg-links">
      <a href={book + "section-22-1#proposition-22.1"}>The signed comparison · Proposition 22.1 ↗</a>
      <a href={book + "section-22-2#example-22.2"}>Equal types, opposite signs · Example 22.2 ↗</a>
      <a href={book + "section-23-2#theorem-23.2"}>Seven frames fixed by their comparisons · Theorem 23.2 ↗</a>
    </div>
  </section>
}

/* 04 ------------------------------------------------------------------ */
const letters = ["a", "b", "c", "d", "e"]
function Persistence() {
  const [reports, setReports] = useState([false, false, true])
  const [shared, setShared] = useState(true)
  const n = reports.length
  const rows = assignments(reports)
  const witnesses = rows.filter((r) => !r.failures.length)
  const resize = (size: number) => setReports(Array.from({ length: size }, (_, i) => reports[i] ?? false))
  const at = (i: number, r = 92) => [r * Math.sin(2 * Math.PI * i / n), -r * Math.cos(2 * Math.PI * i / n)]
  const sample = witnesses[0]
  return <section id="persistence">
    <div className="sg-kicker">04 · Persistent settings</div>
    <h2>Possible one at a time</h2>
    <p className="sg-lead">Each trial reads two hidden settings, each 0 or 1, and reports whether they are equal. Every report below is possible.
      Suppose the settings must keep their values from one trial to the next. Can one assignment explain them all?</p>
    <div className="sg-tools">
      <Choices name="Trials" value={n - 3} labels={["3", "4", "5"]} change={(i) => resize(i + 3)} />
      <Choices name="Settings" value={shared ? 0 : 1} labels={["Persist", "Fresh each trial"]} change={(i) => setShared(i === 0)} />
    </div>
    <div className="sg-grid">
      <figure className="sg-tile">
        <svg viewBox="-150 -140 300 280" role="img" aria-label={"A ring of " + n + " trials. " +
          reports.map((d, i) => letters[i] + (d ? " differs from " : " equals ") + letters[(i + 1) % n]).join(", ")}>
          {reports.map((d, i) => {
            const [x1, y1] = at(i), [x2, y2] = at(i + 1), [mx, my] = at(i + .5, 92 * Math.cos(Math.PI / n) + 24)
            return <g key={i} className="lit-ink">
              <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={d ? gold : cyan} strokeWidth="4.5" strokeDasharray={d ? "7 6" : undefined} />
              <text x={mx} y={my + 7} textAnchor="middle" fill={d ? gold : cyan} fontSize="20">{d ? "≠" : "="}</text>
            </g>
          })}
          {reports.map((_, i) => {
            const [x, y] = at(i)
            return <g key={i} className="lit-ink"><circle cx={x} cy={y} r="20" fill="#0c1920" stroke={ink} strokeWidth="2.4" />
              <text x={x} y={y + 6} textAnchor="middle" fill={ink} fontSize="17">{shared && sample ? sample.values[i] : letters[i]}</text></g>
          })}
        </svg>
        <figcaption>{shared && sample ? "One assignment that satisfies every report." : "Each circle is a setting. Each line is a trial."}</figcaption>
      </figure>
      <div>
        <fieldset className="sg-choices"><legend>Change a report</legend><div>
          {reports.map((d, i) => <button key={i} type="button" aria-label={`Trial ${i + 1}: ${letters[i]} ${d ? "differs from" : "equals"} ${letters[(i + 1) % n]}. Change it.`}
            onClick={() => setReports(reports.map((x, j) => (j === i ? !x : x)))}>{letters[i]} {d ? "≠" : "="} {letters[(i + 1) % n]}</button>)}
        </div></fieldset>
        <div role="status">
          <p className="sg-reading">{shared ? (witnesses.length ? witnesses.length + " assignments work" : "No assignment works") : "Every record is possible"}</p>
          <p>{!shared ? "With fresh settings each trial has its own pair of values, so no report constrains another." :
            witnesses.length ? "The number of ≠ signs around the ring is even. Reversing every value gives the second assignment." :
              "The number of ≠ signs around the ring is odd. Remove any one report and an assignment exists again."}</p>
        </div>
        {shared && <details><summary>Check all {rows.length} assignments</summary>
          <div className="sg-scroll" role="region" tabIndex={0} aria-label="All assignments">
            <table className="sg-matrix"><thead><tr><th scope="col">{letters.slice(0, n).join(" ")}</th><th scope="col">Reports broken</th></tr></thead>
              <tbody>{rows.map(({ values, failures }) => <tr key={values.join("")}><th scope="row">{values.join(" ")}</th>
                <td data-pick={!failures.length}>{failures.length ? failures.map((i) => i + 1).join(", ") : "none"}</td></tr>)}</tbody></table>
          </div></details>}
      </div>
    </div>
    <p>The last part of the monograph studies this effect when the settings are integral motions and the target is a displacement between two frames of reference.
      For the coherent partitions and positive questions specified there, nine trials suffice against a displacement named in advance. A single question against
      all of them needs ten. The binary ring is a small model of the shared constraint and does not derive those numbers.</p>
    <div className="sg-links">
      <a href={book + "section-46-1#proposition-46.3"}>Compatibility and extension · Proposition 46.3 ↗</a>
      <a href={book + "section-45-7#theorem-45.15"}>Nine trials and ten · Theorem 45.15 ↗</a>
      <a href={book + "section-45-4"}>An obstruction on eight trials · §45.4 ↗</a>
    </div>
  </section>
}

export default function ReflectiveInstruments() {
  return <div className="sg-lab rm-lab">
    <noscript><p className="sg-note">The controls need JavaScript. The settings shown are the opening example of each experiment, and every link leads to the full argument.</p></noscript>
    <Returns /><HeatRatios /><Frames /><Persistence />
  </div>
}
