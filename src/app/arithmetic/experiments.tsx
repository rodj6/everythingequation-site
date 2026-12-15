"use client"
import { useState } from "react"
import { angular,choices,congruence,costs,primes,representatives,spectrum,type Matrix } from "./calculations"

const fmt=(x:number)=>String(+x.toFixed(4)).replace("-","−")
function MatrixView({data,title}:{data:Matrix,title:string}){
 return <div className="ar-matrix"><span>{title}</span>
  <table aria-label={title}><tbody>{data.map((row,i)=><tr key={i}>{row.map((n,j)=><td key={j}>{fmt(n)}</td>)}</tr>)}</tbody></table>
 </div>
}
function Control({title,items,value,change}:{title:string,items:string[],value:number,change:(i:number)=>void}){
 return <fieldset className="ar-control"><legend>{title}</legend><div>
 {items.map((label,i)=><button key={label} type="button" aria-pressed={value===i} onClick={()=>change(i)}>{label}</button>)}
 </div></fieldset>
}
function Stat({name,value}:{name:string,value:number|string}){
 return <div><dt>{name}</dt><dd>{typeof value==="number"?fmt(value):value}</dd></div>
}
export function Prime(){
 const [index,setPrime]=useState(0),[depth,setDepth]=useState(1),[choice,setChoice]=useState(0)
 const {x,b,q,n,residue,rx,rb,norm2,delta,tensor}=congruence(primes[index],depth+1,choice)
 return <section className="ar-lab" id="congruence" aria-label="Congruent matrix calculation">
  <div className="ar-tools">
   <Control title="Prime p" items={primes.map(String)} value={index} change={setPrime}/>
   <Control title="Depth J" items={["2","4"]} value={depth} change={setDepth}/>
   <Control title="Representative B" items={representatives} value={choice} change={setChoice}/>
  </div>
  <div aria-live="polite" aria-atomic="true">
   <div className="ar-matrices">
    <MatrixView title={"X  ·  Rank "+rx} data={x}/>
    <MatrixView title={"B  ·  Rank "+rb} data={b}/>
    <MatrixView title={"Both mod "+q} data={residue}/>
   </div>
   <dl className="ar-stats">
    <Stat name="Modulus Q" value={q}/><Stat name="Norm of X" value={"√"+norm2}/>
    <Stat name="Rank fraction" value={rb/rx}/><Stat name="Matrix floor δ" value={delta}/>
    <Stat name="Tensor floor" value={tensor}/>
   </dl>
  </div>
  <p>Set N = {n} and Q = N². The nonzero minor in the bottom left of X equals Q. Its rank is two. {choice===0?"The columns of B are successive multiples by N, so its rank is one.":choice===1?"Adding Q to the first entry breaks proportionality. The remainders do not change.":"Keeping X itself retains all the rank."} The last grid shows the common remainders in the range 0 to {q-1}.</p>
  <small>Paper III, §1.1 and Proposition 2.6 · The opening example uses p = 2, J = 4 and the rank-one lift. Values are rounded to four decimal places.</small>
 </section>
}

function Area({geometry}:{geometry:ReturnType<typeof costs>["geometry"]}){
 const {base,side,height,projection}=geometry
 const scale=Math.min(254/(base+Math.abs(projection)),165/side)
 const a=base*scale,b=side*scale,h=height*scale,d=projection*scale
 const x=(300-a-d)/2,y=104+b/2
 return <div className="ar-area">
  <svg viewBox="0 0 300 210" role="img" aria-label={"Row parallelogram, base "+fmt(base)+", height "+fmt(height)+", second side "+fmt(side)}>
   <defs><pattern id="ar-plane" width="15" height="15" patternUnits="userSpaceOnUse">
     <path d="M15 0H0V15" fill="none" stroke="#28353a" strokeWidth="1"/>
   </pattern></defs>
   <rect width="300" height="210" fill="url(#ar-plane)"/>
   <g transform={"translate("+x+","+y+")"}>
    <rect x="0" y={-b} width={a} height={b} stroke="#80cbcc" fill="#74c4ca" fillOpacity=".12" strokeDasharray="5 3"/>
    <polygon key={[a,b,h,d].join(",")} points={"0,0 "+a+",0 "+(a+d)+","+(-h)+" "+d+","+(-h)} fill="#d7ad6b" fillOpacity=".32" stroke="#f2cd8f" strokeWidth="1.7"/>
    {Math.abs(d)>.01&&<path d={"M"+(d<0?a+d:d)+" 0v"+(-h)} stroke="white" strokeDasharray="3 3"/>}
    <circle r="3.5" fill="#f8e2c2"/>
   </g>
  </svg>
  <div className="ar-key"><span>Length product</span><span>Determinant area</span></div>
 </div>
}
export function Entropy(){
 const [ix,select]=useState(0),[power,setPower]=useState(0)
 const {matrix}=choices[ix]
 const scale=2**power
 const {entry,entropy,original,sharp,det,weights,l1,l2,scaled,geometry}=costs(matrix,scale)
 return <section className="ar-lab" aria-label="Cost and determinant calculation">
  <Control title="Square matrix B" items={choices.map(c=>c.name)} value={ix} change={select}/>
  <div className="ar-cost" aria-live="polite">
   <div className="ar-matrices">
    <MatrixView title="Entries B" data={matrix}/><MatrixView title="Weights w" data={weights}/>
   </div>
   <div className="ar-bars">
    {[[original,1],[sharp,.5]].map(([sum,k])=><div key={k}>
     <div><span>{k===1?"Original  ·  A + Ent":"Sharp  ·  A + ½ Ent"}</span><b>{fmt(sum)}</b></div>
     <svg viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">
      <rect width="400" height="18" fill="#203138"/>
      <rect width={400*entry/original} height="18" fill="#72c4c6"/>
      <rect x={400*entry/original} width={400*entropy*k/original} height="18" fill="#eac488"/>
     </svg>
    </div>)}
    <div className="ar-key"><span>Entry A = {fmt(entry)}</span><span>Entropy = {fmt(entropy)}</span></div>
   </div>
  </div>
  <p>Both bars use the same test and weights. Each row and column sums to one. Here the squared entries divided by their row sums of squares give admissible weights. {ix===0?"All entries have absolute value one, so the entire cost comes from entropy.":entropy===0?"The diagonal leaves no choice within a row. Entropy vanishes and both costs agree.":"The blue entry cost stays fixed. Halving the gold contribution saves "+fmt(entropy/2)+" in natural log units."}</p>
  <hr/>
  <h4>Hadamard’s inequality in ordinary units</h4>
  <p>Multiply the first column by a positive number. Compare the absolute determinant with the product of row lengths. The controls here change the rescaling in the dual inequality only.</p>
  <div className="ar-comparison">
  <Area geometry={geometry}/>
  <div>
  <Control title="First column multiplier" items={["¼","½","1","2","4"]} value={power+2} change={i=>setPower(i-2)}/>
  <dl className="ar-stats" aria-live="polite">
   <Stat name="Original |det B|" value={det}/><Stat name="Scaled |det|" value={scaled}/>
   <Stat name="Euclidean product" value={l2}/><Stat name="Row-sum product" value={l1}/>
  </dl>
  <p>{Math.abs(l2-scaled)<1e-8?"Equality. The scaled rows are perpendicular.":"The scaled rows are not perpendicular. Their Euclidean product exceeds the area of the parallelogram they span."} The row-sum product uses absolute entries.</p>
  </div></div>
  <small>Paper III, Proposition 8.1 and §8.1 · The rectangle uses both row lengths. The parallelogram uses the perpendicular height instead. Each view fits the two shapes to a common scale. The products come from optimising the row weights for each norm. The bars above compare one fixed matrix of weights.</small>
 </section>
}

const ray=(degrees:number,r=126)=>[+(152+r*Math.cos(degrees*Math.PI/180)).toFixed(4),+(152-r*Math.sin(degrees*Math.PI/180)).toFixed(4)]
function Sector({from,to,color}:{from:number;to:number;color:string}){
 if(from===to)return null
 return <path d={"M152 152 L"+ray(from)+" A126 126 0 0 0 "+ray(to)+" Z"} fill={color}/>
}
export function Gaussian(){
 const [angle,set]=useState(90)
 const {rho,w,row,graph}=angular(angle)
 return <section className="ar-lab ar-split" aria-label="Two Gaussian measurements">
  <div>
   <svg role="img" viewBox="0 0 304 304" aria-label={"Angular sectors. Joint positive mass "+fmt(w)+", disagreement "+fmt(graph)}>
    <circle cx="152" cy="152" r="126" fill="#1b2e38"/>
    <Sector from={angle-90} to={90} color="#498e90"/>
    <Sector from={-90} to={angle-90} color="#d7ac69"/>
    <Sector from={90} to={angle+90} color="#d7ac69"/>
    {[42,84,126,140].map(r=><circle key={r} cx="152" cy="152" r={r} fill="none" stroke="#f6e4bf" opacity=".35"/>)}
    {Array.from({length:72},(_,i)=><path key={i} d={"M"+ray(i*5,140)+"L"+ray(i*5,i%3?136:130)} stroke="#d3bd92"/>)}
    {[0,angle].map((a,i)=><g key={i} transform={"rotate("+(-a)+" 152 152)"}>
     <path d="M152 26V278" stroke="#fff" opacity=".65" strokeDasharray="3 3"/>
     <path d="M152 152H253" stroke="#08090b" strokeWidth="4"/><path d="M152 152H253" stroke="#fff" strokeWidth="2"/>
     <path d="M260 152L247 146V158Z" fill="#fff"/>
    </g>)}
    <circle cx="152" cy="152" r="4" fill="white"/>
   </svg>
   <div className="ar-key"><span>Both positive</span><span>Different signs</span></div>
  </div>
  <div>
   <h4>Two halves, many intersections</h4>
   <p>Each arrow sets a direction. Project a circular Gaussian onto both. Each reading is positive half the time. Turn the second arrow to change how often they agree.</p>
   <label className="ar-slider">Angle α <b>{angle}°</b>
    <input type="range" min="0" max="180" step="1" value={angle} onChange={e=>set(+e.target.value)}/>
   </label>
   <Control title="Compare joint laws" items={["Identical","Independent","Opposite"]} value={angle/90} change={i=>set(i*90)}/>
   <dl className="ar-stats" aria-live="polite">
    <Stat name="Correlation ρ" value={rho}/><Stat name="Intersection w" value={w}/>
    <Stat name="Graph α/π" value={graph}/><Stat name="Row α/(2π)" value={row}/>
   </dl>
   <small>Example 11.6 · Marginals u = v = ½ throughout. This diagram models the Gaussian law. Realising a given pair of steps in the arithmetic system is a separate requirement.</small>
  </div>
 </section>
}
export function Shift(){
 const [s,set]=useState(7)
 const {gap,pairs}=spectrum(s)
 return <section className="ar-lab ar-split" aria-label="Translated spectra modulo 49">
  <div>
   <svg viewBox="-12 -12 266 266" role="img" aria-label={"Pairs of squared distances. Minimum separation "+gap}>
    {[0,60,120,180,240].map(d=><path key={d} d={"M0 "+d+"H240M"+d+" 0V240"} stroke="#385054" strokeWidth=".6"/>)}
    {pairs.map(([x,y],i)=><circle key={i} cx={x/2.4} cy={240-y/2.4} r={i===7||i===42?5:2.35} fill={i===7?"#ffd59b":i===42?"white":"#73c6cc"}/>)}
   </svg>
   <small>Each dot is one residue. Horizontal and vertical positions are squared distances before and after translation, from 0 to 576.</small>
  </div>
  <div>
   <h4>Resolving a sign on a cycle</h4>
   <p>7 and −7 have the same distance to zero modulo 49. Translate both by s and take a second reading. How far apart can we keep the closest pair among all 49 answers?</p>
   <label className="ar-slider">Shift s <b>{s}</b><input type="range" min="0" max="24" value={s} onChange={e=>set(+e.target.value)}/></label>
   <dl className="ar-stats" aria-live="polite">
    <Stat name="7 · gold" value={pairs[7].join(", ")}/><Stat name="−7 · white" value={pairs[42].join(", ")}/><Stat name="Smallest gap" value={gap}/>
   </dl>
   <p>{s===0?"Opposite residues still overlap.":s===7?"Reduce both answers modulo 49 and each becomes (0, 0). The exact squared distances distinguish them.":s===16?"The optimum. A worst-case error strictly below 8.5 per coordinate is tolerable in these units.":"Every pair now differs. The size of the smallest gap determines robustness to error."}</p>
   <small>Appendix H.4 · Gap in the maximum norm. Try s = 1, 7 and 16. The plot uses squared distances before conversion to least eigenvalues.</small>
  </div>
 </section>
}
export function CopyCitation({bib}:{bib:string}){
 const [message,set]=useState("Copy BibTeX")
 return <button type="button" aria-live="polite" onClick={async()=>{
  try{await navigator.clipboard.writeText(bib);set("Copied")}
  catch{set("Select the citation above to copy it manually")}
 }}>{message}</button>
}
