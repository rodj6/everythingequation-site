"use client"

import {useState, type CSSProperties, type ReactNode} from "react"
import {geometry, grid, overlaps, signOrbit, tolerance, transform, visibleComponents, weightTest} from "./sign-geometry"
import "./sign-exhibits.css"
import "../instrument.css"

const reader = "/research/two-geometries/"
const signs = "/arithmetic/observatory/signs"
const findings = "/observatory/Research_Findings.pdf#page="
const digits = (x:number, places=6) => Math.abs(x) < tolerance ? "0" : x.toFixed(places).replace("-", "−")
const fraction = (q:number) => q === 1 ? "1" : "1/" + q
const subset = (mask:number) => {
  const primes = [3,5,7].filter((_,i) => mask & (1 << i))
  return primes.length ? "{" + primes.join(",") + "}" : "∅"
}

function Jump({section, to, children}:{section:number, to:string, children:ReactNode}) {
  return <a href={reader+"section-"+section+"#"+to}>{children} ↗</a>
}

function Choices({name, labels, value, change}:{
  name:string, labels:string[], value:number, change:(index:number) => void
}) {
  return <fieldset className="sg-choices"><legend>{name}</legend><div>
    {labels.map((label,i) => <button key={label} type="button" aria-pressed={value===i}
      onClick={()=>change(i)}>{label}</button>)}
  </div></fieldset>
}

function Matrix({title, labels, rows, i, j}:{
  title:string, labels:string[], rows:string[][], i:number, j:number
}) {
  return <><p className="sg-hint">Scroll across for all eight columns.</p>
  <div className="sg-scroll" role="region" aria-label={title} tabIndex={0}>
    <table className="sg-matrix">
      <caption>{title}</caption>
      <thead><tr><th scope="col">Pair</th>{labels.map((x,col)=>
        <th scope="col" key={x} data-pick={col===j}>{x}</th>)}</tr></thead>
      <tbody>{rows.map((row,r)=><tr key={r}>
        <th scope="row" data-pick={r===i}>{labels[r]}</th>
        {row.map((v,c)=><td key={c} data-pick={r===i && c===j}
          data-band={r===i || c===j}>{v}</td>)}
      </tr>)}</tbody>
    </table>
  </div></>
}

function Reflection() {
  const [example, choose] = useState(0)
  const [orientation, flip] = useState(0)
  const n = example ? 15 : 210
  const c = example ? 11 : 29
  const slope = orientation ? -c : c
  const data = grid(n, slope)
  const {direct, reflected, qPlus} = overlaps(n, 1, c)
  const count = orientation ? reflected : direct
  const stride = n/count
  const scale = (v:number) => 22 + v * 296/(n-1)
  const radius = example ? 3.8 : 1.2
  return <section id="one-reflection">
    <div className="sg-kicker">01 · Congruence grids</div>
    <h2>One reflection</h2>
    <p className="sg-lead">In each row y, the grid of slope b has one point at x ≡ −by (mod n).
      Flip the second grid across y = 0. Which orientation shares more points with slope 1?</p>
    <div className="sg-grid">
      <figure className="sg-tile">
        <svg viewBox="0 0 340 340" role="img"
          aria-label={"Slopes 1 and "+slope+" modulo "+n+" coincide in "+count+" rows, starting at 0, every "+stride+" rows."}>
          <path d="M14 14V326H326V14Z" fill="none" stroke="#43616b"/>
          {example===1 && data.map(({y}) =>
            <path key={y} d={"M14 "+scale(y)+"H326M"+scale(y)+" 14V326"} stroke="#19313b"/>)}
          {data.map(({y,first,second}) => first!==second && <g key={y}>
            <circle cx={scale(first)} cy={340-scale(y)} r={radius} fill="#f1cc8e"/>
            <circle cx={scale(second)} cy={340-scale(y)} r={radius} stroke="#f0f2f3" strokeWidth={example?1.5:.85} fill="none"/>
          </g>)}
          {data.map(({y,first,second}) => first===second &&
            <circle key={y} cx={scale(first)} cy={340-scale(y)} r={example?6:3.6}
              fill="#7ee0e6" stroke="#0b171c" strokeWidth=".8"/>)}
        </svg>
        <figcaption>From bottom left, x runs right and y runs up from 0 to {n-1}.
          Small solid dots mark slope 1, rings mark {slope} and large dots mark shared points.</figcaption>
      </figure>
      <div>
        <div className="sg-tools">
          <Choices name="Modulus n" value={example} labels={["210","15"]} change={choose}/>
          <Choices name="Second slope" value={orientation} labels={[String(c),"−"+c+" · reflected"]} change={flip}/>
        </div>
        <div role="status">
          <p className="sg-reading">{count} of {n} points coincide</p>
          <p>Here {Math.abs(1-slope)}y ≡ 0 (mod {n}). The count is gcd({n}, {Math.abs(1-slope)}) = {count}.
            The common rows are the multiples of {stride}.</p>
          <dl className="sg-stats">
            <div><dt>Original</dt><dd>{direct}/{n}</dd></div>
            <div><dt>Reflected</dt><dd>{reflected}/{n}</dd></div>
            <div><dt>Larger K₊</dt><dd>{fraction(qPlus)}</dd></div>
          </dl>
          <p>{example ? "At 5 the slope 11 agrees with 1. At 3 it agrees with −1." :
            "At 3 and 5 the slope 29 agrees with −1. At 7 it agrees with 1. At 2 the signs coincide."} Each prime allows a perfect local match.
            A single reflection has to serve them all.</p>
        </div>
        <details><summary>List the common points (x, y)</summary>
          <p className="sg-mono">{data.filter(d=>d.first===d.second).map(d=>"("+d.first+", "+d.y+")").join(" · ")}</p>
        </details>
      </div>
    </div>
    <div className="sg-links">
      <a href={findings+"4"}>Original sign comparison · Findings p. 4 ↗</a>
      <Jump section={1} to="figure-1">Figure 1</Jump>
      <Jump section={2} to="eq-2.1">Equation (2.1)</Jump>
      <Jump section={2} to="definition-2.1">Definition 2.1</Jump>
    </div>
  </section>
}


const eight = signOrbit(2310)
const classLabels = eight.classes.map(c=>"["+c.label+"]")
const chordNumerators = transform(eight.matrix[0].map(c => eight.adjusted / c.qPlus))
const models = [geometry(eight,"log"), geometry(eight,"chord")]

function TwoGeometries() {
  const [mode, setMode] = useState(0)
  const [view, setView] = useState(0)
  const [i, setFirst] = useState(0)
  const [j, setSecond] = useState(7)
  const {distance, gram, axes, positive, negative} = models[mode]
  const {qPlus, qMinus} = eight.matrix[i][j]
  const scale = Math.max(...axes.map(a=>Math.abs(a.coordinates[0])))
  const contribution = axes.map(({coordinates:x,lambda}) => Math.sign(lambda)*(x[i]-x[j])**2)
  const symbol = mode ? "d" : "D"
  const rows = view===0 ? eight.matrix.map(row=>row.map(c=>fraction(c.qPlus))) :
    (view===1 ? distance : gram).map(row=>row.map(x=>digits(x,4)))
  const title = ["K₊ · exact maximum overlaps",symbol+" · distances (rounded)", "G"+(mode?"d":"D")+" · centred Gram matrix (rounded)"][view]
  const selector = (label:string, value:number, change:(v:number)=>void) =>
    <label>{label}<select value={value} onChange={e=>change(Number(e.target.value))}>
      {eight.classes.map((c,r)=><option key={r} value={r}>{classLabels[r]} · {subset(r)}</option>)}
    </select></label>
  return <section id="two-geometries">
    <div className="sg-kicker">02 · Modulus 2310</div>
    <h2>Two geometries, one arithmetic record</h2>
    <p className="sg-lead">Choose signs independently at 3, 5, 7 and 11. Reversing all four gives the same class.
      Fix + at 11 and list the negative signs among the other three primes. This gives eight classes from the 1,156 in the full quotient.</p>
    <div className="sg-tools">
      <Choices name="Distance" value={mode} labels={["Logarithmic D","Chord d"]} change={setMode}/>
      {selector("First class",i,setFirst)}
      {selector("Second class",j,setSecond)}
    </div>
    <div className="sg-grid sg-main">
      <div>
        <div role="status">
          <div className="sg-kicker">{mode ? "d = √(2 − 2K₊)" : "D = −log K₊"}</div>
          <p className="sg-reading">Signature ({positive}, {negative})</p>
          <p>{negative ? "Six positive axes and one negative axis. No Euclidean space realises these distances." :
            "Seven positive axes. The eight points form a Euclidean simplex of dimension seven."}</p>
          <p>{classLabels[i]} and {classLabels[j]} differ at {i===j?"no primes":subset(i^j)}.
            The orientations give {fraction(qMinus)} and <strong>{fraction(qPlus)}</strong>.
            With the larger overlap, {symbol} ≈ {digits(distance[i][j])}.</p>
        </div>
        <p>Each length recovers the same fraction, K₊ = exp(−D) = 1 − d²/2.
          The change of scale changes the sign of the last axis.</p>
      </div>
      <figure>
        <div className="sg-kicker">Sign product · Coordinates · Eigenvalue</div>
        <div className="sg-spectrum">
          {[...axes].sort((a,b)=>a.primes.length-b.primes.length ||
            a.primes[0]-b.primes[0] || a.primes[1]-b.primes[1]).map(({mask,primes,lambda,coordinates:x}) => {
            const position = (r:number) => 50+42*x[r]/scale
            return <div key={mask} data-negative={lambda<0}>
              <span>{"{"+primes.join(",")+"}"}</span>
              <span className="sg-track" role="img" aria-label={"Coordinates "+digits(x[i],4)+" and "+digits(x[j],4)}>
                <i style={{width:Math.abs(position(i)-position(j))+"%",left:Math.min(position(i),position(j))+"%"}}/>
                <i style={{left:position(i)+"%"}}/>
                <i style={{left:position(j)+"%"}}/>
              </span>
              <span>{mode ? chordNumerators[mask]+"/"+eight.adjusted : digits(lambda)}</span>
            </div>
          })}
        </div>
        <figcaption>Each row is one axis, with zero at centre. Compare {classLabels[i]} (dot) with {classLabels[j]} (ring).
          A dashed interval subtracts from the squared distance. The right column gives the centred Gram eigenvalues
          as exact chord fractions or rounded logarithmic values. Centring removes the constant axis.</figcaption>
      </figure>
    </div>
    <Choices name="Inspect all 64 comparisons" value={view} change={setView}
      labels={["Overlap K₊","Distances "+symbol,"Centred Gram"]}/>
    <Matrix title={title} labels={classLabels} rows={rows} i={i} j={j}/>
    <p>The highlighted cell follows your pair. Labels use the smaller residue up to global reversal.
      To form G, square each entry of the distance matrix, centre rows and columns, then multiply by −½.</p>
    <details>
      <summary>See the eight points in all seven signed coordinates</summary>
      <p>Each column T gives √(|λ<sub>T</sub>|/8) times its sign product. Square each coordinate difference,
        applying the axis sign shown in the heading, then add to obtain the squared distance. A minus axis subtracts its term.
        The table keeps every axis and rounds the coordinates to four places.</p>
      <div className="sg-scroll" tabIndex={0} role="region" aria-label="Coordinates of all eight classes">
        <table className="sg-matrix">
          <caption>{mode?"Euclidean coordinates":"Coordinates for the signed form"} · {symbol}</caption>
          <thead><tr><th scope="col">Class</th><th scope="col">Negative at</th>
            {axes.map(a=><th scope="col" key={a.mask}>{a.lambda<0?"−":"+"}{"{"+a.primes.join(",")+"}"}</th>)}</tr></thead>
          <tbody>{classLabels.map((label,r)=><tr key={label}>
            <th scope="row">{label}</th><td>{subset(r)}</td>
            {axes.map(a=><td key={a.mask} data-band={r===i || r===j}>{digits(a.coordinates[r],4)}</td>)}
          </tr>)}</tbody>
        </table>
      </div>
      <p>In column order the signed contributions are {contribution.map(x=>digits(x,4)).join(", ")}.
        Their sum before rounding gives {symbol}² ≈ {digits(contribution.reduce((a,b)=>a+b,0))}.</p>
    </details>
    <div className="sg-links">
      <Jump section={1} to="eq-1.1">Both distances</Jump>
      <Jump section={2} to="proposition-2.3">Sign orbit</Jump>
      <Jump section={3} to="eq-3.2">Centring</Jump>
      <Jump section={3} to="lemma-3.2">Signed axes</Jump>
      <Jump section={3} to="lemma-3.3">Characters</Jump>
      <Jump section={7} to="theorem-7.1">Euclidean simplex</Jump>
      <Jump section={8} to="eq-8.1">Equation (8.1)</Jump>
      <Jump section={8} to="figure-4">Figure 4</Jump>
    </div>
  </section>
}


const presets = [
  ...[2, 6, 12, 30, 210, 330, 2310, 4830, 8610, 9870, 22470, 30030, 510510].map(n => {
    const {factors} = signOrbit(n)
    return {label:"n = "+n, factors, weights:factors.map(Math.log)}
  }),
  {label:"Weights 3, 4, 5", factors:null, weights:[3,4,5]},
  {label:"Weights 1, 1, 1, √5", factors:null, weights:[1,1,1,Math.sqrt(5)]},
  {label:"Weights 1, 1, 1, 3", factors:null, weights:[1,1,1,3]},
]

function Failure() {
  const [index, select] = useState(presets.findIndex(r=>r.label==="n = 210"))
  const [power, setPower] = useState(10)
  const {weights, factors} = presets[index]
  const {k,size,positive,negative,zero,allPowers,leastKernel,delta} = weightTest(weights,power/100)
  const [r,s] = weights
  return <section id="euclidean-test">
    <div className="sg-kicker">03 · Testing Euclidean distances</div>
    <h2>When a Euclidean picture fails</h2>
    <p className="sg-lead">Replace 7 by 11, then try a fourth active prime. Compare the logarithmic distance test with a separate question about positive powers of the overlap.</p>
    <div className="sg-tools">
      <label>Orbit of 1 or general weights<select value={index} onChange={e=>select(Number(e.target.value))}>
        {presets.map((p,i)=><option key={p.label} value={i}>{p.label}</option>)}
      </select></label>
      <Choices name="Quick examples" value={[4,5,6].indexOf(index)} labels={["210","330","2310"]} change={i=>select(i+4)}/>
    </div>
    <div className="sg-grid">
      <div role="status">
        <h3>Logarithmic distance D</h3>
        <p>{factors ? (k ? "Take natural logs of the active factors "+factors.join(", ")+" of m = n/gcd(n, 2)." :
          "No factors remain after dividing 2 by gcd(2, 2).") : "These are general positive weights in (2.2). They need no underlying modulus."}</p>
        <dl className="sg-stats">
          <div><dt>Active k</dt><dd>{k}</dd></div>
          <div><dt>Classes</dt><dd>{size}</dd></div>
          <div><dt>Signature</dt><dd>({positive}, {negative})</dd></div>
        </dl>
        <p>{negative ? "A negative direction rules out every Euclidean dimension." :
          "The least Euclidean dimension is "+positive+"."} The extra nullity is {zero}, excluding the constant mode.</p>
        {k<3 ? <p>Up to two active coordinates give at most two classes after global reversal.</p>
          : delta!==undefined ? <p>Write the weights in increasing order as r, s, t. The longest length is z = min(t, r + s).
            The squared interval between opposite longest-edge midpoints is Δ/2 = (r² + s² − z²)/2 ≈ <strong>{digits(delta/2,8)}</strong>.</p>
          : <>
            <p>Theorem 5.1 guarantees at least <strong>{k-1} positive</strong> and <strong>{(k-2)*(k-3)/2} negative</strong> directions.
              Separate constructions attain each bound.</p>
            <p>Flip the two lightest signs separately and together. With r ≈ {digits(r,3)} and s ≈ {digits(s,3)},
              both diagonals must have length r + s ≈ {digits(r+s,3)}.
              The contrast (1, −1, −1, 1) gives 8rs ≈ {digits(8*r*s,3)} &gt; 0 in (3.1).
              Every Euclidean configuration would give at most zero.</p>
          </>}
      </div>
      <div className="sg-inset">
        <h3>Entrywise powers</h3>
        <p>Raise each overlap exp(−D) to a positive exponent a. Examine the kernel itself before centring.</p>
        <label>Exponent a = {(power/100).toFixed(2)}
          <input type="range" style={{"--at":(power-1)/199} as CSSProperties} value={power} min={1} max={200} aria-label="Exponent a" aria-valuetext={(power/100).toFixed(2)}
            onChange={e=>setPower(Number(e.target.value))}/>
        </label>
        <div className="sg-buttons">
          {[10,100,200].map(p=><button type="button" key={p} onClick={()=>setPower(p)}>a = {p/100}</button>)}
        </div>
        <div role="status">
          <p>Least eigenvalue ≈ <strong>{digits(leastKernel,8)}</strong>. {leastKernel > tolerance ?
            "Strictly positive definite at this setting." : leastKernel < -tolerance ?
              "A negative eigenvalue rules out positive semidefiniteness." : "Within numerical tolerance of zero."}</p>
          <p>{allPowers ? "Here every a > 0 works. Either k ≤ 3 or the largest weight is at least the sum of all the others." :
            "Here k ≥ 4 and the largest weight is less than the sum of the others. All sufficiently small positive a give a negative eigenvalue."}</p>
        </div>
        <p>That classification concerns one sign orbit. For the full arithmetic quotient, Theorem 7.1 guarantees strict positivity for every a ≥ 1.</p>
      </div>
    </div>
    <p className="sg-note">The controls sample up to six weights and powers from 0.01 to 2. They count numerical eigenvalues within 10⁻¹⁰ of zero as zero. The proofs cover the stated general cases.</p>
    <div className="sg-links">
      <a href={signs+"?plate=17"}>Signs at 210 ↗</a><a href={signs+"?plate=18"}>Signs at 330 ↗</a>
      <a href={findings+"5"}>Findings p. 5 ↗</a>
      <Jump section={3} to="proposition-3.1">Four-point obstruction</Jump>
      <Jump section={4} to="eq-4.1">Midpoint test</Jump>
      <Jump section={4} to="theorem-4.1">Four coordinates</Jump>
      <Jump section={5} to="theorem-5.1">Inertia bounds</Jump>
      <Jump section={5} to="proposition-5.5">Sharpness</Jump>
      <Jump section={6} to="theorem-6.1">Arithmetic rank</Jump>
      <Jump section={7} to="theorem-7.1">Full quotient</Jump>
      <Jump section={8} to="proposition-8.1">All powers on one orbit</Jump>
      <a href={reader+"appendix-a#sub-A.1"}>Exact checks ↗</a>
    </div>
  </section>
}


const hidden = [signOrbit(22470), signOrbit(22890)]
const same = hidden[0].matrix.flatMap((row,i) => row.filter((entry,j)=>
  entry.qPlus === hidden[1].matrix[i][j].qPlus)).length
const visible = visibleComponents(hidden[0].matrix[0].map(x=>x.qPlus))

function HiddenPrime() {
  const [j, setPair] = useState(3)
  const [which, setWhich] = useState(0)
  const q = hidden[0].matrix[0][j].qPlus
  return <section id="hidden-prime">
    <div className="sg-kicker">04 · A second measurement</div>
    <h2>The hidden prime</h2>
    <p className="sg-lead">You have the complete matrix of maximum overlaps on one orbit, with the residue labels and raw counts removed. Can you tell which of two moduli produced it?</p>
    <p>Compare two members of the family n = 210p with p prime and p &gt; 105, on the orbit of 1.
      Fix the sign at p and label the remaining choices by their negative signs at 3, 5 and 7.</p>
    <div className="sg-tools">
      <Choices name="Matrix to inspect" labels={["Source A","Source B"]} value={which} change={setWhich}/>
      <label>Compare ∅ with<select value={j} onChange={e=>setPair(Number(e.target.value))}>
        {classLabels.map((_,i)=><option key={i} value={i}>{subset(i)}</option>)}
      </select></label>
    </div>
    <Matrix title={"Source "+(which?"B":"A")+" · K₊"} labels={classLabels.map((_,i)=>subset(i))}
      rows={hidden[which].matrix.map(row=>row.map(c=>fraction(c.qPlus)))} i={0} j={j}/>
    <div className="sg-grid">
      <div role="status">
        <p className="sg-reading">{same} of 64 entries agree</p>
        <p>Eight entries in one row mean four active factors. The nontrivial prime powers among its reciprocals
          are {visible.join(", ")}. Their product is {visible.reduce((a,b)=>a*b,1)}. Every candidate p is larger.</p>
        <p>The selected mismatches give a product t = {q}. Both sources have K₊ = {fraction(q)} here.
          Taking the logarithmic or chord distance processes that same number. Neither can distinguish the sources.</p>
      </div>
      <div className="sg-inset">
        <h3>Request the other orientation</h3>
        <p>Keep the pair fixed. Both fractions must be normalised by the grid size.</p>
        <details>
          <summary>Reveal the minimum overlap K₋</summary>
          <div role="status">
            {hidden.map((record,index)=>{
              const {qPlus,qMinus} = record.matrix[0][j]
              const modulus = 2*qPlus*qMinus
              return <p key={index}><strong>Source {index?"B":"A"}</strong> · K₋ = {fraction(qMinus)}<br/>
                n = {modulus.toLocaleString("en-US")} = 210 × {modulus/210}</p>
            })}
          </div>
          <p>Since the modulus is even and the orbit is that of 1, n = 2/(K₊K₋).
            On a general sign orbit the product determines the adjusted modulus m.
            It can vary across the full quotient.</p>
        </details>
      </div>
    </div>
    <div className="sg-links">
      <Jump section={2} to="eq-2.3">Orbit product</Jump>
      <Jump section={9} to="proposition-9.1">Visible prime powers</Jump>
      <Jump section={9} to="proposition-9.2">Supplementary fraction</Jump>
      <Jump section={9} to="eq-9.1">Equation (9.1)</Jump>
    </div>
  </section>
}

export default function SignExhibits() {
  return <div className="sg-lab">
    <noscript><p>These are the opening measurements. To change the inputs, enable JavaScript.
      At 15, the slopes 1 and 11 share five points before reflection and three after it.
      The logarithmic test passes at 210 and fails at 330.
      At 2310 the logarithmic signature (6, 1) becomes (7, 0) under the chord distance, giving a seven-dimensional Euclidean simplex.
      The <a href={reader+"section-8#figure-4"}>complete comparison</a> is available in the reader.</p></noscript>
    <Reflection/>
    <TwoGeometries/>
    <Failure/>
    <HiddenPrime/>
  </div>
}

