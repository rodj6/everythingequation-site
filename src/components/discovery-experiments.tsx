"use client"

import { useState, type CSSProperties } from "react"
import { energies, imageExperiment, rayExperiment } from "@/lib/discovery-experiments"
import styles from "./sounding.module.css"

const pi = Math.PI
const cool = "hsl(var(--accent-strong))"
const brass = "hsl(var(--brass))"
const ink = [cool,brass]
const x = (t: number) => Number((34 + 306*t/pi).toFixed(3))
const y = (v: number) => Number((157 - 144*v).toFixed(3))
const times = ["0","π/4","π/2","3π/4","π"]
const samples = energies.map(list => Array.from({length:481},(_,i) => {
  const t = pi*i/480
  return { x:x(t), ...rayExperiment(list,t) }
}))
const curves = samples.map(points=>{
  function trace(key: "single" | "joint") {
    return points.map((p,i)=>(i===0?"M":"L")+p.x+" "+y(p[key])).join("")
  }
  return { single:trace("single"), joint:trace("joint") }
})
const format = (value: number) => value.toFixed(4)
const first = "/research/arithmetic-spectral-bridge"
const second = "/research/heat-ratio-law"

export function Spectra({question}: {question?: string}) {
  const [delay, setDelay] = useState(120)
  const [mode, choose] = useState<"single"|"joint">("joint")
  const t = delay*pi/480
  const values = energies.map(list=>rayExperiment(list,t)[mode])
  const reading = mode==="joint"?"No at t, yes at 2t":"Yes at t"
  const phase = delay%120===0?times[delay/120]:(delay/480).toFixed(4)+"π"
  return <figure className={`${styles.bench} lamp-bench`} id="six-levels">
    <figcaption>
      <span className="section-label">Quantum records · calculation for author review</span>
      <h3>Two spectra, one return curve</h3>
      <p>Take six energy levels. Give each level equal amplitude in the initial state and use a sharp yes or no test for a return to that state. The two lists below have exactly the same gaps, counted with multiplicity.</p>
    </figcaption>
    <svg viewBox="0 0 360 89" className={styles.levels} aria-hidden="true">
      {energies.map((list,i)=><g key={i} transform={"translate(0 "+(i*44+10)+")"}>
        <path d="M32 7H344" className={styles.grid}/>
        <text x="9" y="11">{i===0?"A":"B"}</text>
        {list.map(E=><g key={E} transform={"translate("+(34+E*18)+" 0)"}>
          <path d="M0 0V14" stroke={ink[i]} strokeWidth="3"/>
          <text y="29" textAnchor="middle">{E}</text>
        </g>)}
      </g>)}
    </svg>
    <p className="sr-only">List A has levels 0, 1, 4, 10, 12, 17. List B has levels 0, 1, 8, 11, 13, 17.</p>
    <div className={styles.stops} role="group" aria-label="Reading protocol">
      <button type="button" aria-pressed={mode==="single"} onClick={()=>choose("single")}>One reading</button>
      <button type="button" aria-pressed={mode==="joint"} onClick={()=>choose("joint")}>No then yes</button>
    </div>
    <svg viewBox="0 0 360 187" className={styles.plot} role="img" aria-label={reading+" probability over delays from zero to π. "+(mode==="single"?"Both curves coincide.":"The two joint probabilities differ at many delays.")}>
      {[0,.25,.5,.75,1].map((v,i)=><g key={v}>
        <line x1={34} y1={y(v)} x2={340} y2={y(v)} className={styles.grid}/>
        <text x="26" y={y(v)+4} textAnchor="end">{["0","¼","½","¾","1"][i]}</text>
      </g>)}
      {times.map((label,i)=><text key={label} x={x(i*pi/4)} y="177" textAnchor="middle">{label}</text>)}
      {curves.map((curve,i)=><path key={i} d={curve[mode]} stroke={ink[i]} fill="none" strokeWidth={i?2:2.3} strokeDasharray={i?"5 4":undefined}/>)}
      <line x1={x(t)} y1="10" x2={x(t)} y2="157" stroke="currentColor" opacity=".6"/>
      <circle cx={x(t)} cy={y(values[0])} r="6" stroke={cool} strokeWidth="2.5" fill="none"/>
      <rect x={x(t)-3} y={y(values[1])-3} width="6" height="6" fill={brass}/>
    </svg>
    <div className={styles.results} aria-live="polite" aria-atomic="true">
      <p>{reading} · t = {phase}</p>
      {values.map((v,i)=><div key={i}><span>{i?"B · dashed":"A · solid"}</span><b style={{color:ink[i]}}>{format(v)}</b></div>)}
    </div>
    <fieldset className={styles.angle}><legend><label htmlFor="six-levels-delay">Delay t</label> <span>{phase}</span></legend>
      <input id="six-levels-delay" type="range" min="0" max="480" step="1" value={delay} aria-valuetext={phase} style={{"--at": delay/480} as CSSProperties}
        onChange={e=>setDelay(Number(e.target.value))}/>
      <div className={styles.stops}>{times.map((label,i)=><button key={label} type="button"
        aria-pressed={delay===120*i} onClick={()=>setDelay(120*i)}>{label}</button>)}</div>
    </fieldset>
    <p>Choose <strong>One reading</strong>. Even a perfect record of the entire curve cannot separate A and B. Now choose <strong>No then yes</strong> at π/4. In each trial test the same copy twice. The two lists give different probabilities for that pair of outcomes.</p>
    <details><summary>Check the two probabilities</summary>
      <p>In units with ℏ = 1, let a(t) be the mean of e<sup>−iEt</sup> over the six levels E. The single return probability |a(t)|² depends only on the ordered differences. The positive differences are 1 through 13, then 16 and 17, each once in both lists.</p>
      <p>Projecting away the initial ray at t removes its contribution a(t)² from the amplitude at 2t. Squaring the magnitude of a(2t) − a(t)² gives the joint probability. At π/4 the values are (23 + 8√2)/108 for A and (23 − 8√2)/108 for B.</p>
    </details>
    <p className={styles.note}>This calculation combines two published examples of what observations can tell us. It assumes a fresh ray preparation for each trial and Lüders projection. Distinguishing one pair of spectra is weaker than identifying an unknown spectrum.</p>
    <nav className={styles.read} aria-label="Sources for the two spectra">
      <a href={first+"/section-7#example-7.5"}>The two lists · Example 7.5</a>
      <a href="/research/sounding-the-source/section-5#theorem-5.6">Identification · Theorem 5.6</a>
      {question&&<a href={question}>Explore the proposed link →</a>}
    </nav>
  </figure>
}

export function UnitDirection({question}: {question?: string}) {
  const [unit, setUnit] = useState(true)
  const [k, setK] = useState(4)
  const { rank, directions, characters, shifts, counts, returns, length, value } = imageExperiment(unit,k)
  return <figure className={`${styles.bench} lamp-bench`} id="unit-direction">
    <figcaption>
      <span className="section-label">Arithmetic · Paper II, Section 11</span>
      <h3>A direction the defect cannot see</h3>
      <p>Count the outputs of a diagonal matrix modulo a power of two. A diagonal entry of 1 passes every input in its direction. It contributes to the output count. It leaves no missing residue classes there.</p>
    </figcaption>
    <div className={styles.stops} role="group" aria-label="Diagonal matrix">
      <button type="button" aria-pressed={unit} onClick={()=>setUnit(true)}>diag(1, 2, 4, 4)</button>
      <button type="button" aria-pressed={!unit} onClick={()=>setUnit(false)}>diag(2, 4, 4)</button>
    </div>
    <svg viewBox="0 0 360 160" className={styles.plot} role="img" aria-label={"At depths zero, one and two the Smith direction counts are "+directions.join(", ")+". The character counts remain 1, 7 and 24."}>
      <text x="91" y="17" textAnchor="middle">Directions</text>
      <text x="180" y="17" textAnchor="middle">Depth</text>
      <text x="269" y="17" textAnchor="middle">Characters</text>
      {[0,1,2].map(i=><g key={i} transform={"translate(0 "+(45+i*43)+")"}>
        <text x="180" y="4" textAnchor="middle">{i}</text>
        <text x="18" y="4" textAnchor="middle">{directions[i]}</text>
        <text x="342" y="4" textAnchor="middle">{characters[i]}</text>
        {[0,1].map(n=><rect key={n} x={127-n*24} y="-10" width="18" height="20" rx="3" stroke={cool}
          strokeDasharray={n>=directions[i]?"2 3":undefined} opacity={n>=directions[i] ? 0.45 : 1} fill={n<directions[i]?cool:"none"}/>)}
        {Array.from({length:characters[i]},(_,j)=><circle key={j} cx={220+j%8*14} cy={(Math.floor(j/8)-(i===2?1:0))*11} r="4" fill={brass}/>)}
      </g>)}
    </svg>
    <p>The two matrices leave the same defect group C₂ ⊕ C₄ ⊕ C₄. The squares count Smith directions by depth. The dots group its 32 characters by the exponent of two in their order.</p>
    <fieldset className={styles.angle}>
      <legend>Precision k <span>mod {2**k}</span></legend>
      <div className={styles.stops}>{[0,1,2,3,4,5].map(i=><button key={i} type="button" onClick={()=>setK(i)}
        aria-pressed={i===k}>{i}</button>)}</div>
    </fieldset>
    <div className={styles.results} aria-live="polite" aria-atomic="true">
      <div><span>Rank r</span><b>{rank}</b></div>
      <div><span>Return</span><b style={{color:cool}}>{value}</b></div>
      <div><span>Outputs</span><b>{(2**value).toLocaleString("en-US")}</b></div>
      <p>Return at k = {k} &nbsp; <strong>{k} × {rank} − {length} = {value}</strong></p>
      <p>From precision 0 through {k} &nbsp; <strong>{returns.join(", ")}</strong></p>
    </div>
    <p>The return is the base-two logarithm of the output count. Switch between matrices at precision {k}. Removing the unit lowers the return by {k}. The entire character law stays fixed.</p>
    <details><summary>Count all 992 ordered pairs</summary>
      <p>Give each depth step unit increment. Choose two distinct characters in order and subtract their depths. For zero, count 7 × 6 + 24 × 23 ties. For a shift of one, count 1 × 7 + 7 × 24 pairs.</p>
      <table className={styles.counts}>
        <caption>Signed shifts, one count per sign</caption>
        <thead><tr><th scope="col">Shift</th>{shifts.map(n=><th key={n} scope="col">{n>0?"+"+n:n}</th>)}</tr></thead>
        <tbody><tr><th scope="row">Pairs</th>{counts.map((v,i)=><td key={i}>{v}</td>)}</tr></tbody>
      </table>
      <p>At precision k the defect contributes min(k, 1) + 2 min(k, 2). Subtract that from kr to recover the return. The rank r has to come from outside the law.</p>
    </details>
    <nav className={styles.read} aria-label="Sources for the defect calculation">
      <a href={first+"/section-11#sub-11.2"}>Counting directions · Paper I</a>
      <a href={second+"/section-11#at-section-132"}>Counting characters · Paper II</a>
      <a href={second+"/section-11#proposition-11.2"}>Recovering the return · Proposition 11.2</a>
      {question&&<a href={question}>Explore the proposed link →</a>}
    </nav>
  </figure>
}
