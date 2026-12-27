"use client"

import { useId, useState, type CSSProperties } from "react"
import { bestPhase, echoProbabilities, fifthProbability, smallestGap } from "@/lib/sounding"
import styles from "./sounding.module.css"

const paper = "/research/sounding-the-source"
const pi = Math.PI
const cool = "hsl(var(--accent-strong))"
const brass = "hsl(var(--brass))"
const tones = [cool, brass, "hsl(var(--violet))"]
const dashes = ["", "7 4", "2 4"]
const phases = [[0,"0"], [pi/3,"π/3"], [pi/2,"π/2"], [bestPhase,"Best gap"], [pi,"π"], [2*pi,"2π"]] as const
const display = (value: number) => value.toFixed(4)
const coord = (x: number) => Number(x.toFixed(4))
function Angle({value, onChange, echo = false}: {value: number, onChange: (x: number) => void, echo?: boolean}) {
  const text = (value / pi).toFixed(3) + "π"
  const name = echo ? "Delay phase θ" : "Hidden phase φ"
  const control = useId()
  return <fieldset className={styles.angle}>
    <legend><label htmlFor={control}>{name}</label> <span>{text}</span></legend>
    <input id={control} type="range" min="0" max="2" step="0.001"
      aria-valuetext={text} style={{"--at": value / (2*pi)} as CSSProperties} value={value / pi} onChange={e => onChange(Number(e.target.value) * pi)} />
    <div className={styles.stops}>
      {phases.filter(([v]) => echo || (v !== bestPhase && v !== pi / 3)).map(([v, label]) =>
        <button key={label} type="button" aria-pressed={Math.abs(value-v) < 1e-7} onClick={() => onChange(v)}>{label}</button>)}
    </div>
  </fieldset>
}

export function Forecast() {
  const [phase, setPhase] = useState(pi)
  const probability = fifthProbability(phase)
  const y = (p: number) => coord(160 - 130*p)
  return <figure className={`${styles.bench} lamp-bench`} id="fifth-observation">
    <figcaption><span className="section-label">Theorem 9.3 · interactive example</span>
      <h3>What will the fifth reading show?</h3>
      <p>Prepare a fresh copy for each trial. Wait zero, one, two or three steps, then ask the same binary question once. Suppose the exact yes probabilities are 1, 1/9, 1/9 and 1/9.</p>
    </figcaption>
    <svg viewBox="0 0 360 204" className={styles.plot} role="img" aria-label={"Yes probabilities by delay. First four both agree. At the fifth, width three gives one, the four-level example gives " + display(probability)}>
      <rect x="270" y="5" width="86" height="189" fill={cool} fillOpacity=".06" rx="5" />
      {[1, .5, 1/9, 0].map((v,i) => <g key={v}>
        <line x1="36" x2="344" y1={y(v)} y2={y(v)} className={styles.grid}/>
        <text x="28" y={y(v)+4} textAnchor="end">{["1","½","1/9","0"][i]}</text>
      </g>)}
      {[1,1/9,1/9,1/9].map((v,i) => <g key={i}>
        <path stroke="currentColor" strokeOpacity=".6" d={"M"+(57+61*i)+" 160V"+y(v)}/>
        <circle fill="currentColor" cx={57+61*i} cy={y(v)} r="4"/>
        <text x={57+61*i} y="181" textAnchor="middle">{["0","Δ","2Δ","3Δ"][i]}</text>
      </g>)}
      <path d="M313 30V160M307 30H319M307 160H319" stroke={cool} strokeWidth="2" fill="none"/>
      <circle cx="313" cy={y(1)} r="9" fill="none" stroke={brass} strokeWidth="2.5"/>
      <circle cx="313" cy={y(probability)} r="5" fill={cool}/>
      <text x="313" y="181" textAnchor="middle">4Δ</text>
    </svg>
    <div className={styles.results} aria-live="polite" aria-atomic="true">
      <div><span>Width ≤ 3 · ring</span><b style={{color: brass}}>1</b></div>
      <div><span>Four levels · dot</span><b style={{color: cool}}>{display(probability)}</b></div>
    </div>
    <Angle value={phase} onChange={setPhase}/>
    <p>The ring marks the only forecast at width three. The vertical line shows the entire range at width four. Move the phase to choose a different four-level source. In each source the step stays fixed throughout the experiment.</p>
    <details>
      <summary>Why can the dot move?</summary>
      <p>The fourth step returns the initial ray at width three. In the four-level construction, the first three steps miss a direction perpendicular to all three intermediate vectors. A phase on that direction first affects the return at step four. The amplitude is (1 + e<sup>iφ</sup>)/2, so the probability is cos²(φ/2).</p>
      <p>At φ = 0 both models predict 1. At π the four-level model predicts 0. A value below 1 rules out width three under these assumptions. A return to 1 alone cannot determine the width.</p>
    </details>
    <p className={styles.note}>The preparation, free evolution and detector stay the same. The evolution fixes the center of the tested algebra pointwise. A hidden clock that changes the measurement could defeat this test.</p>
    <a href={paper + "/section-9#theorem-9.3"}>Read the construction and proof →</a>
  </figure>
}

const plotY = (value: number) => coord(174 - value * 235)
const plotX = (value: number) => coord(37 + 303 * value / (2*pi))
const curves = [0,1,2].map(i => Array.from({length: 361}, (_, k) => {
  const t = k*pi/180
  return (k === 0 ? "M" : "L") + plotX(t) + " " + plotY(echoProbabilities(t)[i])
}).join(" "))

export function Echo() {
  const [theta, setTheta] = useState(pi/3)
  const values = echoProbabilities(theta)
  const gap = smallestGap(values)
  return <figure className={`${styles.bench} lamp-bench`} id="binary-echo">
    <figcaption><span className="section-label">Equation 4.3 · interactive example</span>
      <h3>Keep the disturbance. Discard the answer.</h3>
      <p>Prepare one of three energy eigenstates. A single test gives yes one third of the time for each. Now measure once, ignore the answer, wait and repeat. The final probability can distinguish all three preparations.</p>
    </figcaption>
    <svg viewBox="0 0 360 204" className={styles.plot} role="img" aria-label="Three curves for the probability of a final yes. They start together at one third, separate and meet again at a full period. Numerical values follow the graph.">
      {[0,1/3,2/3].map((v,i) => <g key={v}>
        <path d={"M37 "+plotY(v)+"H340"} className={styles.grid}/>
        <text x="27" y={plotY(v)+4} textAnchor="end">{["0","1/3","2/3"][i]}</text>
      </g>)}
      {["0","π/2","π","3π/2","2π"].map((s,i) => <text x={plotX(i*pi/2)} y="194" key={s} textAnchor="middle">{s}</text>)}
      {curves.map((d,i) => <path key={i} d={d} fill="none" stroke={tones[i]} strokeDasharray={dashes[i]} strokeLinecap="round" strokeWidth="2"/>)}
      <path d={"M"+plotX(theta)+" 10V175"} stroke="currentColor" opacity=".7" />
      {values.map((v,i) => <circle key={i} cx={plotX(theta)} cy={plotY(v)} r={6-i*1.6} fill={tones[i]}/>)}
    </svg>
    <div className={styles.results} aria-live="polite" aria-atomic="true">
      {values.map((v,i) => <div key={i}><span>Level {[0,1,3][i]}</span>
        <svg aria-hidden width="26" height="9"><path d="M1 4H25" stroke={tones[i]} strokeWidth="2" strokeLinecap="round" strokeDasharray={dashes[i]}/></svg>
        <b style={{color: tones[i]}}>{display(v)}</b></div>)}
      <p>Smallest pairwise gap <strong>{display(gap)}</strong></p>
    </div>
    <Angle value={theta} onChange={setTheta} echo/>
    <p>At π/3 the three probabilities are 8/27, 5/27 and 14/27. At 2π they coincide. Choose <strong>Best gap</strong> for one of the two delays that maximize the smallest separation.</p>
    <details><summary>What does the first test do?</summary>
      <p>In frequency units the three levels are 0, Ω and 3Ω. The detector projects onto the equal superposition (1, 1, 1)/√3. Its “no” outcome preserves coherence in the remaining plane. Resolving all three levels and merging two labels would change the calculation.</p>
      <p>For delay s, θ = Ωs. Take x = cos θ, y = cos 2θ, z = cos 3θ and m = (x + y + z)/3. Add 2/9 times (y − m, z − m, x − m) to the three single-reading probabilities.</p>
    </details>
    <p className={styles.note}>Each curve describes repeated trials with a fresh preparation. A single final bit cannot identify the state with certainty.</p>
    <a href={paper + "/section-4#sub-4.4"}>Read the derivation and optimality proof →</a>
  </figure>
}
