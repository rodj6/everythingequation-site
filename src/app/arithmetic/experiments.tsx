"use client"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import {
  angular,choices,congruence,costs,fourDimMod8Table,globalTwinsM5,inspectLatticePoint,literalImageLattice,
  neighborDecodingExamples,planeTableCounts,preparations,primeFactors,primeReturnIterate,primes,
  readoutLossModel,representatives,returnPrimes,smithProfileSeries,spectrum,
  type Matrix,type PrepId,type PresetId,type ReturnMapId,type ReturnModeId,type ReturnPrime
} from "./calculations"

// Where a slide's knob stands, from 0 to 1. The stylesheet lights the track up to it.
const at=(value:number,min:number,max:number)=>({"--at":(value-min)/(max-min)}) as CSSProperties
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
  <svg className="ar-bezel" viewBox="0 0 300 210" role="img" aria-label={"Row parallelogram, base "+fmt(base)+", height "+fmt(height)+", second side "+fmt(side)}>
   <defs><pattern id="ar-plane" width="15" height="15" patternUnits="userSpaceOnUse">
     <path d="M15 0H0V15" fill="none" stroke="#a9d3dc" strokeOpacity=".09" strokeWidth="1"/>
   </pattern></defs>
   <rect width="300" height="210" fill="url(#ar-plane)"/>
   <g className="lit-ink" transform={"translate("+x+","+y+")"}>
    <rect x="0" y={-b} width={a} height={b} stroke="#80cbcc" fill="#74c4ca" fillOpacity=".12" strokeDasharray="5 3"/>
    <polygon key={[a,b,h,d].join(",")} points={"0,0 "+a+",0 "+(a+d)+","+(-h)+" "+d+","+(-h)} fill="#e9b868" fillOpacity=".42" stroke="#ffe0a6" strokeWidth="2"/>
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
 return <section className="ar-lab ar-split" id="gaussian" aria-label="Two Gaussian measurements">
  <div>
   <svg className="ar-compass" role="img" viewBox="0 0 304 304" aria-label={"Angular sectors. Joint positive mass "+fmt(w)+", disagreement "+fmt(graph)}>
    <defs>
     <linearGradient id="ar-ring" x1=".1" y1="0" x2=".9" y2="1"><stop stopColor="#fff0cb"/><stop offset=".2" stopColor="#c99a58"/><stop offset=".42" stopColor="#5a3d1e"/><stop offset=".6" stopColor="#d9ab67"/><stop offset=".8" stopColor="#6b4a24"/><stop offset="1" stopColor="#2f2011"/></linearGradient>
     <radialGradient id="ar-under"><stop offset=".76" stopColor="#000" stopOpacity=".8"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
     <radialGradient id="ar-bowl" cx=".34" cy=".28" r=".85"><stop stopColor="#fff" stopOpacity=".30"/><stop offset=".45" stopColor="#fff" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".55"/></radialGradient>
    </defs>
    <circle cx="164" cy="172" r="172" fill="url(#ar-under)"/>
    <circle cx="152" cy="152" r="138" fill="none" stroke="url(#ar-ring)" strokeWidth="24"/>
    <circle cx="152" cy="152" r="126" fill="#1b2e38"/>
    <Sector from={angle-90} to={90} color="#3f9296"/>
    <Sector from={-90} to={angle-90} color="#dca957"/>
    <Sector from={90} to={angle+90} color="#dca957"/>
    <circle cx="152" cy="152" r="126" fill="url(#ar-bowl)"/>
    {[42,84,126,149].map(r=><circle key={r} cx="152" cy="152" r={r} fill="none" stroke="#fff3d6" opacity=".35"/>)}
    {Array.from({length:72},(_,i)=><path key={i} d={"M"+ray(i*5,i%3?142:146)+"L"+ray(i*5,i%3?135:130)} stroke="#1c1006" strokeWidth={i%3?.9:1.6}/>)}
    {[0,angle].map((a,i)=><g key={i} className="ar-needle" style={{transform:"rotate("+(-a)+"deg)"}}>
     <path d="M152 26V278" stroke="#fff" opacity=".65" strokeDasharray="3 3"/>
     <path d="M152 152H253" stroke="#08090b" strokeWidth="4"/><path d="M152 152H253" stroke="#fff" strokeWidth="2"/>
     <path d="M260 152L247 146V158Z" fill="#fff"/>
    </g>)}
    <circle cx="152" cy="152" r="9" fill="url(#ar-ring)" stroke="#1a0f05"/><circle cx="152" cy="152" r="2.4" fill="#1a0f05"/>
   </svg>
   <div className="ar-key"><span>Both positive</span><span>Different signs</span></div>
  </div>
  <div>
   <h4>Two halves, many intersections</h4>
   <p>Each arrow sets a direction. Project a circular Gaussian onto both. Each reading is positive half the time. Turn the second arrow to change how often they agree.</p>
   <label className="ar-slider">Angle α <b>{angle}°</b>
    <input type="range" min="0" max="180" step="1" style={at(angle,0,180)} value={angle} onChange={e=>set(+e.target.value)}/>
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
 return <section className="ar-lab ar-split" id="shift" aria-label="Translated spectra modulo 49">
  <div>
   <svg className="ar-bezel" viewBox="-12 -12 266 266" role="img" aria-label={"Pairs of squared distances. Minimum separation "+gap}>
    {[0,60,120,180,240].map(d=><path key={d} d={"M0 "+d+"H240M"+d+" 0V240"} stroke="#8cc3cc" strokeOpacity=".2" strokeWidth=".6"/>)}
    <g className="lit-ink">{pairs.map(([x,y],i)=><circle key={i} cx={x/2.4} cy={240-y/2.4} r={i===7||i===42?5.4:2.9} fill={i===7?"#ffd59b":i===42?"white":"#7ee0e6"}/>)}</g>
   </svg>
   <small>Each of the 49 residues contributes a dot. Some dots overlap at shift zero. Horizontal and vertical positions are squared distances before and after translation, from 0 to 576.</small>
  </div>
  <div>
   <h4>Resolving a sign on a cycle</h4>
   <p>7 and −7 have the same distance to zero modulo 49. Translate both by s and take a second reading. How far apart can we keep the closest pair among all 49 answers?</p>
   <label className="ar-slider">Shift s <b>{s}</b><input type="range" min="0" max="24" style={at(s,0,24)} value={s} onChange={e=>set(+e.target.value)}/></label>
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

const COSET_COLORS=["#dfbd87","#6bc6cc","#e88d67","#9cb0ba","#8cc99e","#c9a0dc","#e5c97b","#7ea8d8","#d98a9a","#8fb8b8","#b9b478","#a398d4"]
const LATTICE_MODES=["Literal integral image","Rational saturation (Q)","Coset split"]

export function LiteralImageLab(){
 const [m,setM]=useState(3)
 const [mode,setMode]=useState(0)
 const [selected,setSelected]=useState<[number,number]>([1,0])
 const lattice=useRef<SVGSVGElement>(null)
 useEffect(()=>{
  const svg=lattice.current
  if(svg?.contains(document.activeElement)){
   svg.querySelector<SVGGElement>('[aria-pressed="true"]')?.focus({preventScroll:true})
  }
 },[selected])
 const grid=literalImageLattice(m)
 const pt=inspectLatticePoint(selected[0],selected[1],m)

 const toSvgX=(x:number)=>180+x*34
 const toSvgY=(y:number)=>126-y*32

 // Diagonal lines x + y = m * j within [-4, 4] x [-3, 3]
 const diagLines:Array<{j:number,x1:number,y1:number,x2:number,y2:number}>=[]
 for(let c=-7;c<=7;c++){
  if(c%m!==0)continue
  // Intersect x + y = c with [-4.4, 4.4] x [-3.4, 3.4]
  const pts:Array<[number,number]>=[]
  const yAtLeft=c-(-4.4)
  if(yAtLeft>=-3.4&&yAtLeft<=3.4)pts.push([-4.4,yAtLeft])
  const yAtRight=c-4.4
  if(yAtRight>=-3.4&&yAtRight<=3.4)pts.push([4.4,yAtRight])
  const xAtTop=c-3.4
  if(xAtTop>-4.4&&xAtTop<4.4)pts.push([xAtTop,3.4])
  const xAtBot=c-(-3.4)
  if(xAtBot>-4.4&&xAtBot<4.4)pts.push([xAtBot,-3.4])
  if(pts.length>=2){
   diagLines.push({j:c/m,x1:toSvgX(pts[0][0]),y1:toSvgY(pts[0][1]),x2:toSvgX(pts[1][0]),y2:toSvgY(pts[1][1])})
  }
 }

 const moveSelected=(dx:number,dy:number)=>{
  setSelected(([x,y])=>[Math.max(-4,Math.min(4,x+dx)),Math.max(-3,Math.min(3,y+dy))])
 }

 return <section className="ar-lab" id="literal-image" aria-label="Literal integral image versus rational saturation">
  <div className="ar-tools">
   <label className="ar-slider ar-slider-compact">Index parameter m <b>{m}</b>
    <input type="range" min="1" max="12" step="1" style={at(m,1,12)} value={m} onChange={e=>setM(+e.target.value)}/>
   </label>
   <Control title="Observation view" items={LATTICE_MODES} value={mode} change={setMode}/>
  </div>
  <div className="ar-split ar-lattice-split">
   <div>
    <svg
     ref={lattice} viewBox="16 4 328 244"
     role="group"
     aria-label={"Quotient lattice grid on [-4, 4] by [-3, 3] for m = "+m+". "+grid.literalCount+" literal points, "+grid.saturationAdded+" added by saturation, "+grid.totalCount+" total. Use arrow keys on a selected point to move."}
     className="ar-lattice-svg ar-bezel"
    >
          {Array.from({length:9},(_,i)=>i-4).map(x=><line key={"gx"+x} x1={toSvgX(x)} y1="22" x2={toSvgX(x)} y2="230" stroke={x===0?"#7f9aa6":"#2b3d46"} strokeWidth={x===0?1.1:.7}/>)}
     {Array.from({length:7},(_,i)=>i-3).map(y=><line key={"gy"+y} x1="36" y1={toSvgY(y)} x2="324" y2={toSvgY(y)} stroke={y===0?"#7f9aa6":"#2b3d46"} strokeWidth={y===0?1.1:.7}/>)}
     {mode!==1&&diagLines.map(ln=><line key={"d"+ln.j} x1={ln.x1} y1={ln.y1} x2={ln.x2} y2={ln.y2} stroke="#7ee0e6" strokeWidth="1.8" className="lit-ink" opacity={mode===0?.85:.5}/>)}
     {grid.points.map(p=>{
      const cx=toSvgX(p.x),cy=toSvgY(p.y)
      const isSel=p.x===selected[0]&&p.y===selected[1]
      let fill="#0f1418",stroke="#889ba4",r=4.2
      if(mode===1){
       fill="#dfbd87";stroke="#dfbd87";r=4.6
      }else if(mode===0){
       if(p.literal){fill="#dfbd87";stroke="#f7e2b9";r=5.2}
       else{fill="#0f1418";stroke="#7f939d";r=3.6}
      }else{
       const col=COSET_COLORS[p.coset%COSET_COLORS.length]
       fill=p.literal?col:"#0f1418";stroke=col;r=p.literal?5.2:4.1
      }
      return <g
       key={p.x+","+p.y}
       role="button"
       tabIndex={isSel?0:-1}
       aria-label={`Point (${p.x}, ${p.y}), coset ${p.coset} mod ${m}, ${p.literal?"in literal integral image":"rational saturation only"}`}
       aria-pressed={isSel}
       className="ar-lattice-pt"
       onClick={()=>setSelected([p.x,p.y])}
       onKeyDown={e=>{
        if(e.key==="ArrowRight"){e.preventDefault();moveSelected(1,0)}
        else if(e.key==="ArrowLeft"){e.preventDefault();moveSelected(-1,0)}
        else if(e.key==="ArrowUp"){e.preventDefault();moveSelected(0,1)}
        else if(e.key==="ArrowDown"){e.preventDefault();moveSelected(0,-1)}
        else if(e.key==="Home"){e.preventDefault();setSelected([0,0])}
        else if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelected([p.x,p.y])}
       }}
      >
       <rect x={cx-16.5} y={cy-15.9} width="33" height="31.8" fill="transparent"/>
       <circle cx={cx} cy={cy} r="12" fill="none" className="ar-focus-ring"/>
       {isSel&&<circle cx={cx} cy={cy} r="8.8" fill="none" stroke="#6bc6cc" strokeWidth="1.8"/>}
       <circle cx={cx+1.6} cy={cy+2.8} r={r+.9} fill="#000" fillOpacity=".55"/>
       <circle className="ar-pin" cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.4"/>
      </g>
     })}
     <text x="331" y="130" fill="#dfbd87" fontSize="15" fontFamily="monospace">x</text>
     <text x="192" y="21" fill="#dfbd87" fontSize="15" fontFamily="monospace">y</text>
    </svg>
    <div className="ar-key ar-key-lattice">
     <span>{mode===1?"All 63 points filled over Q":"Literal image (x + y = 0 mod m)"}</span>
     {mode!==1&&<span>{mode===2?"Coloured rings show nonzero cosets":"Added by rational saturation"}</span>}
    </div>
   </div>
   <div aria-live="polite" aria-atomic="true">
    <h4>Inspect lattice point ({pt.x}, {pt.y})</h4>
    <dl className="ar-stats">
     <Stat name="Literal points" value={grid.literalCount}/>
     <Stat name="Added by saturation" value={grid.saturationAdded}/>
     <Stat name="Index [H² : im]" value={m}/>
     <Stat name="Coset (x + y) mod m" value={pt.coset}/>
    </dl>
    <div className="ar-inspect-box">
     <p><strong>One lift</strong> takes u = v = (0, 0, 0) and w = ({String(pt.x).replace("-","−")}, {String(pt.y).replace("-","−")}, <strong>{pt.liftW3Text}</strong>)</p>
     <p>{pt.literal
      ? `Here x + y = ${String(pt.x+pt.y).replace("-","−")} is divisible by ${m}, so w lies in the integer plane W.`
      : `The third coordinate −(x + y)/m has denominator ${pt.liftW3Den}. This point enters the grid only after saturation.`}</p>
     <p className="ar-prime-readout"><strong>Each pair spans ℤ³.</strong> Reducing modulo any prime gives the same ranks for U, V, W and every sum, whatever the value of m.</p>
    </div>
    <div className="ar-quick-pts">
     <span>Sample points</span>
     {([[0,0],[2,1],[1,0],[-2,-1]] as Array<[number,number]>).map(([qx,qy])=>
      <button key={qx+","+qy} type="button" aria-pressed={selected[0]===qx&&selected[1]===qy} onClick={()=>setSelected([qx,qy])}>
       ({String(qx).replace("-","−")}, {String(qy).replace("-","−")})
      </button>
     )}
    </div>
   </div>
  </div>
  <small>Paper IV, §1.1 and Figure 1 · At m = 3 there are 21 literal points and 42 more after saturation. Select a point or use the arrow keys on the grid. Home returns to the origin.</small>
 </section>
}

const PRESET_LABELS=["Three planes P(m)","Neighbour triple","Global m = 5 twins"]
const PRESET_IDS:PresetId[]=["planes","neighbour","twins"]
const PREP_IDS:PrepId[]=["one-row","d6","d5"]
const PLANE_MS=[1,2,3,6,12]

export function LocalReconstructionLab(){
 const [presetIdx,setPresetIdx]=useState(0)
 const [mIdx,setMIdx]=useState(2) // default m = 3
 const [prepIdx,setPrepIdx]=useState(1) // default D_6
 const [contracted,setContracted]=useState(false)

 const preset=PRESET_IDS[presetIdx]
 const m=PLANE_MS[mIdx]
 const prep=preparations[PREP_IDS[prepIdx]]
 const tables=planeTableCounts(m)
 const neighbour=neighborDecodingExamples()
 const twins=globalTwinsM5()
 const activePrimes=preset==="twins"?[5]:primeFactors(m)
 const [profilePrime,setProfilePrime]=useState(2)
 const primaryPrime=activePrimes.includes(profilePrime)?profilePrime:(activePrimes[0]??2)
 const profileKind=preset==="twins"?"L":"P"
 const profileM=preset==="twins"?5:m
 const profileRows=smithProfileSeries(profileKind,profileM,primaryPrime,4)

 return <section className="ar-lab" id="local-reconstruction" aria-label="Three-subspace local reconstruction">
  <div className="ar-tools">
   <Control title="Input preset" items={PRESET_LABELS} value={presetIdx} change={setPresetIdx}/>
   {preset==="planes"&&<Control title="Parameter m" items={PLANE_MS.map(String)} value={mIdx} change={setMIdx}/>}
   {preset==="planes"&&<Control title="Preparation" items={PREP_IDS.map(id=>preparations[id].name)} value={prepIdx} change={i=>{setPrepIdx(i);setContracted(false)}}/>}
   {preset==="planes"&&prep.rows===2&&<fieldset className="ar-control">
    <legend>Quotient contraction</legend>
    <div>
     <button type="button" aria-pressed={contracted} onClick={()=>setContracted(v=>!v)}>
      {contracted?"Dashed H-slot contracted":"Contract dashed H-slot"}
     </button>
    </div>
   </fieldset>}
  </div>

  <div aria-live="polite" aria-atomic="true">
   {preset==="planes"&&<>
   <div className="ar-slot-strip" role="region" aria-label={"Slot layout for "+prep.name}>
    {prep.slots.map(slot=>{
     const cls=[
      "ar-slot",
      slot.inKernelFrame?"is-kernel":"",
      slot.isContractedH?"is-contract":"",
      slot.isContractedH&&contracted?"is-contracted":""
     ].filter(Boolean).join(" ")
     return <div key={slot.index} className={cls}>
      <span className="ar-slot-idx">Slot {slot.index}</span>
      <strong>{slot.label}</strong>
      <span className="ar-slot-dir">{prep.rows===1?"(1)":`(${slot.direction.join(", ")})ᵀ`}</span>
      {contracted&&<span className="ar-slot-mult">{slot.isContractedH?"removed":"× "+slot.quotientMultiplier.replace("-","−")}</span>}
     </div>
    })}
   </div>
   <p className="ar-slot-caption">
    <strong>{prep.name}</strong> · {contracted
      ? `${prep.projectionRule} The quotient multipliers are ${prep.quotientVector}.`
      : prep.summary}
   </p>

    <dl className="ar-stats ar-compare-stats">
     <Stat name="Preparation counts P(m)" value={prep.countsP}/>
     <Stat name={prep.rows===1?"Max |entry|":"Max |2×2 minor|"} value={prep.maxMinor}/>
     <Stat name={prep.rows===1?"One-row table":"D₆ at 222000 (D / G₂ / G₃)"} value={prep.id==="one-row"?"All G₂ = 1":`${tables.d6At222000.D} / ${tables.d6At222000.G2} / ${tables.d6At222000.G3}`}/>
     <Stat name="Reference · D₅ on L(2) at 11130" value="D = 4 ÷ 2 = 2"/>
    </dl>
    <p>{prep.id==="one-row"
     ? "Testing 84 choices of three columns gives 17 feasible counts. Every G₂ entry is one. The profile below is computed from the input planes and cannot be recovered from this table."
     : prep.id==="d6"
      ? `At count (2, 2, 2, 0, 0, 0), the six-slot design reads D = ${m}, G₂ = ${m} and G₃ = ${m*m}. The five-slot reference uses the fixed line triple L(2).`
      : `Both designs give divisor ${m} for the selected planes by taking two columns from each of the first three slots. The five-slot reference uses the fixed line triple L(2). Contracting slot 4 leaves one factor of 2 to remove, taking the divisor from 4 to 2.`}</p>
   </>}

   {preset==="neighbour"&&<>
    <dl className="ar-stats">
     <Stat name="Last exponents" value={neighbour.lastExponents.join(", ")}/>
     <Stat name="Adjoining a unit" value={`${neighbour.loneExp} → ${neighbour.withUnitExp}`}/>
     <Stat name="Decoding size" value="n = 2d, s = 1"/>
     <Stat name="Decoded valuations" value="2, 2, 3 (from 3, 3, 5)"/>
    </dl>
    <div className="ar-table-scroll" tabIndex={0} role="region" aria-label="Scrollable table">
     <table className="ar-mini-table" aria-label="Neighbour-dependent rounded exponents">
      <thead><tr><th>Triple powers (a₁, a₂, a₃)</th><th>Cheapest neighbour m<sub>p</sub></th><th>Rounded last exponent g₂</th></tr></thead>
      <tbody>
       {neighbour.triples.map(row=><tr key={row.powers.join(",")}>
        <td>({row.powers.join(", ")})</td>
        <td>{Math.min(row.powers[0],row.powers[1])}</td>
        <td>{row.lastExponent}</td>
       </tr>)}
      </tbody>
     </table>
    </div>
    <p>In <a href="/research/integral-images/section-2#ex-neighbour">Example 2.6</a> both of the last two triples give a final reading of 5. Compare the middle row with the bottom one. Only the neighbouring counts tell us whether the last valuation is 3 or 4. Adding a unit slot [1] to [p²] changes the rounded exponent from 3 to 2.</p>
   </>}

   {preset==="twins"&&<>
    <dl className="ar-stats">
     <Stat name="Two-row table counts" value={twins.twoRowCount}/>
     <Stat name="Unit sign orbits mod 5" value={twins.orbits.map(u=>`±${u}`).join(", ")}/>
     <Stat name="Locally isomorphic (all p)" value="Yes"/>
     <Stat name="Globally isomorphic over Z" value="No"/>
    </dl>
    <p>Fix the first two lines at ⟨e₁⟩ and ⟨e₂⟩. Take the third to be ⟨e₁ + b e₂ + 5e₃⟩. For b = 1 and b = 2, the supplementary seven-slot experiment gives identical 40-count tables.</p>
    <p>At 5, multiplying the second coordinate by 2 carries one triple to the other. At every other prime both triples are bases. Over ℤ the first two generators must stay fixed up to sign. The third would then require 2 ≡ ±1 modulo 5, which fails. See <a href="/research/integral-images/section-3#prop-global">Proposition 3.3</a>.</p>
   </>}

   {preset==="planes"&&activePrimes.length>1&&<Control title="Prime for the Smith profile" items={activePrimes.map(String)} value={activePrimes.indexOf(primaryPrime)} change={i=>setProfilePrime(activePrimes[i])}/>}
   {preset!=="neighbour"&&<div className="ar-table-scroll" tabIndex={0} role="region" aria-label="Scrollable table">
    <table className="ar-mini-table ar-profile" aria-label={"Smith profiles at prime "+primaryPrime}>
     <caption>Smith profiles at p = {primaryPrime}</caption>
     <thead>
      <tr><th scope="col">Depth k</th><th scope="col">Excess meet α<sub>p</sub>(k)</th><th scope="col">Sum deficit ζ<sub>p</sub>(k)</th></tr>
     </thead>
     <tbody>
      {profileRows.map(r=><tr key={r.k}>
       <th scope="row">{r.k}</th>
       <td>{r.alphaNum===0?"0":`${r.alphaNum}/3`}</td>
       <td>{r.zetaNum===0?"0":`${r.zetaNum}/3`}</td>
      </tr>)}
     </tbody>
    </table>
   </div>}
  </div>
  <small>Paper IV · {preset==="planes"?(prep.rows===2?"§4, Figure 2. Teal marks the kernel test. Contract the dashed H-slot to see the multiplier on each remaining slot.":"§4. Every pair of planes already spans ℤ³.") :preset==="twins"?"§3 and the supplementary two-row test in labelled_tables.py.":"§2 and Appendix B.1. All slots here are single columns in one dimension."}</small>
 </section>
}

const RETURN_MAP_IDS:ReturnMapId[]=["p2-u1","p2-u05","plane-q4"]
const RETURN_MAP_LABELS=["Multiply by p² (u = 1)","Multiply by p² (u = ½)","Plane t = (2, 0)"]
const RETURN_MODE_IDS:ReturnModeId[]=["valid","drop-p","odd-p-at-2","mod8-4d"]
const RETURN_MODE_LABELS=["Valid rotation","Drop P","Odd-prime P at p = 2","4D mod-8 obstruction"]

function formatVecCoord(raw:string){
 return raw.replace("-","−")
}

export function PrimeReturnLab(){
 const [pIdx,setPIdx]=useState(0)
 const [k,setK]=useState(2)
 const [mapIdx,setMapIdx]=useState(0)
 const [modeIdx,setModeIdx]=useState(0)
 const [playing,setPlaying]=useState(false)
 const [reducedMotion,setReducedMotion]=useState(false)

 useEffect(()=>{
  if(typeof window==="undefined"||!window.matchMedia)return
  const mq=window.matchMedia("(prefers-reduced-motion: reduce)")
  const sync=()=>{
   setReducedMotion(mq.matches)
   if(mq.matches)setPlaying(false)
  }
  sync()
  mq.addEventListener?.("change",sync)
  return ()=>mq.removeEventListener?.("change",sync)
 },[])

 useEffect(()=>{
  if(!playing||reducedMotion)return
  const id=window.setInterval(()=>{
   setK(prev=>(prev>=8?0:prev+1))
  },950)
  return ()=>window.clearInterval(id)
 },[playing,reducedMotion])

 const p:ReturnPrime=returnPrimes[pIdx]
 const mapId:ReturnMapId=RETURN_MAP_IDS[mapIdx]
 const mode:ReturnModeId=RETURN_MODE_IDS[modeIdx]
 const isMod8=mode==="mod8-4d"
 const calcMode:Exclude<ReturnModeId,"mod8-4d">=isMod8?"valid":mode
 const {meta,step,series}=primeReturnIterate(p,k,mapId,calcMode)
 const mod8Rows=fourDimMod8Table()

 // SVG coordinates for (k, N_{p,k}) plot: k in [0..8], y in [0..8]
 const px=(kv:number)=>38+kv*33
 const py=(yv:number)=>182-yv*19
 const rampPath=series.map((pt,i)=>`${i===0?"M":"L"}${px(pt.k)} ${py(pt.npk)}`).join(" ")
 const asymEnd=series[series.length-1]

 return <section className="ar-lab" id="prime-returns" aria-label="Five-coordinate prime return rotation">
  <div className="ar-tools">
   {!isMod8&&<>
    <Control title="Prime p" items={returnPrimes.map(String)} value={pIdx} change={i=>{setPIdx(i);if(mode==="odd-p-at-2"&&i!==0)setModeIdx(0)}}/>
    <Control title="Test map" items={RETURN_MAP_LABELS} value={mapIdx} change={i=>{
      setMapIdx(i)
      if(i===2&&mode==="valid"){setPIdx(0);setK(2);setPlaying(false)}
    }}/>
   </>}
   <Control title="Sharpness / obstruction" items={RETURN_MODE_LABELS} value={modeIdx} change={i=>{
    setModeIdx(i)
    if(i===2)setPIdx(0)
    if(i===3)setPlaying(false)
   }}/>
  </div>

  {!isMod8&&<div className="ar-tools ar-return-step-row">
   <label className="ar-slider ar-slider-compact">Iterate step k <b>k = {k}</b>
    <input type="range" min="0" max="8" step="1" style={at(k,0,8)} value={k} onChange={e=>{setPlaying(false);setK(+e.target.value)}}/>
   </label>
   <fieldset className="ar-control">
    <legend>Step playback</legend>
    <div>
     <button type="button" onClick={()=>{setPlaying(false);setK(v=>Math.max(0,v-1))}} aria-label="Previous step k">−1</button>
     <button
      type="button"
      aria-pressed={playing}
      disabled={reducedMotion}
      onClick={()=>setPlaying(v=>!v)}
     >{reducedMotion?"Auto-play off (reduced motion)":playing?"Pause":"Play k = 0..8"}</button>
     <button type="button" onClick={()=>{setPlaying(false);setK(v=>Math.min(8,v+1))}} aria-label="Next step k">+1</button>
    </div>
   </fieldset>
  </div>}

  <div aria-live={playing?"off":"polite"} aria-atomic="true">
   {isMod8?<>
    <dl className="ar-stats">
     <Stat name="Target modulus" value="4 | q ⇒ q² ≡ 0 (mod 16)"/>
     <Stat name="Squares mod 8" value="0, 1, 4"/>
     <Stat name="4D primitive solutions" value="0 (all entries forced even)"/>
     <Stat name="Minimum dimension" value="d = 5"/>
    </dl>
    <div className="ar-table-scroll" tabIndex={0} role="region" aria-label="Scrollable table">
     <table className="ar-mini-table" aria-label="Four-dimensional mod-8 obstruction table">
      <thead>
       <tr>
        <th>Odd entries</th>
        <th>Residue pattern mod 8</th>
        <th>Possible sums mod 8</th>
        <th>Verdict</th>
       </tr>
      </thead>
      <tbody>
       {mod8Rows.map(row=><tr key={row.oddCount}>
        <td>{row.oddCount}</td>
        <td>{row.pattern}</td>
        <td>{row.possibleSumsMod8.join(", ")}</td>
        <td>{row.verdict}</td>
       </tr>)}
      </tbody>
     </table>
    </div>
    <p>Four Euclidean squares cannot form a primitive integer vector of squared norm q² whenever 4 divides q: any odd coordinate leaves the sum nonzero modulo 8, while four even coordinates share factor 2. Passing to five coordinates admits w = (1, 1, 1, 1, 0)ᵀ with swap(4, 5) at p = 2, making every iterate primitive.</p>
   </>:<>
    <dl className="ar-stats">
     <Stat name="Content of vector" value={step.primitive?"1 (primitive)":`${step.content} (fails)`}/>
     <Stat name="Squared norm" value={`${meta.pUsed}${String(2*k).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)])} = ${step.norm2}`}/>
     <Stat name="Smith orders" value={`(${step.smithOrders.map(v=>String(v).replace("-","−")).join(", ")})`}/>
     <Stat name={mode==="valid"?"Shortfall → limit":"Gap from k × mass"} value={step.lambdaLimit===null?step.shortfall:`${fmt(step.shortfall)} → ${step.lambdaLimit}`}/>
    </dl>

    <div className="ar-inspect-box">
     <p><strong>U = (I − wwᵀ/{meta.pUsed})P</strong> with w = ({meta.w.join(", ")})ᵀ and P = {meta.pLabel}. Here wᵀPw = {meta.wTPw} (≡ {meta.wTPwModP} mod {meta.pUsed}) and UᵀU = I₅.</p>
     <p><strong>Exact iterate</strong> a<sub>{k}</sub> = ({meta.pUsed}U)<sup>{k}</sup>e = ({step.vector.map(formatVecCoord).join(", ")})ᵀ.</p>
     <p>Reducing by the content gives denominator {meta.pUsed}<sup>{step.depth}</sup> = {meta.pUsed**step.depth}. The image length at depth {step.depth} is <strong>{fmt(step.npk)}</strong>. The height gain is {fmt(step.npk)} × log {meta.pUsed} ≈ {fmt(step.npk*Math.log(meta.pUsed))}.</p>
     {mapId==="plane-q4"&&<p><strong>Plane benchmark.</strong> With t = (2, 0), Gₑ has squared covolume 5. The primitive example at q = 4 has squared covolume 20 and gain log 2. For this iterate the squared covolume is {step.covolumeSq}.</p>}
     {mode==="drop-p"&&<p><strong>Reflection bounce.</strong> Without P, the reflection squares to I₅. Every even step returns to e. Odd steps reach only depth 1. The expected growth at depth k no longer applies.</p>}
     {mode==="odd-p-at-2"&&<p><strong>Mod-2 collapse.</strong> With the sign flip, wᵀPw = 2. The second numerator has content 2, and U³ = I₅. The effective depths repeat 0, 1, 1. Choose another prime to restore the valid construction.</p>}
    </div>

    <div className="ar-split ar-return-visuals">
     <div>
      <svg className="ar-bezel" viewBox="0 0 340 215" role="img" aria-label={`Image length at the reduced denominator versus step k for ${RETURN_MAP_LABELS[mapIdx]}. At k = ${k}, N = ${fmt(step.npk)}, reference line = ${fmt(step.asymptotic)}, gold gap = ${fmt(step.shortfall)}.`}>
       {[0,2,4,6,8].map(g=><g key={"g"+g}>
        <line x1="38" y1={py(g)} x2="310" y2={py(g)} stroke="#1f2c33" strokeWidth=".8"/>
        <text x="16" y={py(g)+4} fill="#9cb0ba" fontSize="10" fontFamily="monospace">{g}</text>
       </g>)}
       <line x1="38" y1="182" x2="314" y2="182" stroke="#6d818b" strokeWidth="1.2"/>
       <line x1="38" y1="182" x2="38" y2="20" stroke="#6d818b" strokeWidth="1.2"/>
       <line x1={px(0)} y1={py(0)} x2={px(asymEnd.k)} y2={py(asymEnd.asymptotic)} stroke="#738792" strokeDasharray="3 3" strokeWidth="1.2"/>
       {series.map(pt=>{
        if(pt.shortfall<=0)return null
        const active=pt.k===k
        return <rect
         key={"bar"+pt.k}
         x={px(pt.k)-4.5}
         y={py(pt.asymptotic)}
         width="9"
         height={Math.max(1,py(pt.npk)-py(pt.asymptotic))}
         fill="#dfbd87"
         fillOpacity={active?0.85:0.35}
         stroke={active?"#fff3d6":"none"}
         strokeWidth={active?1:0}
        />
       })}
       <path d={rampPath} className="lit-ink" fill="none" stroke="#7ee0e6" strokeWidth="2.8" strokeLinejoin="round"/>
       {series.map(pt=><g key={"pt"+pt.k}>
        <circle cx={px(pt.k)} cy={py(pt.npk)} r={pt.k===k?6.4:3.2} fill={pt.k===k?"#ffd793":"#7ee0e6"} stroke={pt.k===k?"#0f1418":"none"} strokeWidth="1.4"/>
        <text textAnchor="middle" x={px(pt.k)} y="201" fill={pt.k===k?"#dfbd87":"#9cb0ba"} fontSize="10" fontFamily="monospace">{pt.k}</text>
       </g>)}
       <text x="319" y="201" fill="#dfbd87" fontSize="10" fontFamily="monospace">k</text>
       <text x="44" y="29" fill="#6bc6cc" fontSize="10" fontFamily="monospace">N</text>
      </svg>
      <div className="ar-key"><span>Image length</span><span>Gap to k × mass</span></div>
      <small>{mode==="valid"?"The reduced denominator reaches the full depth at each step.":"Only the reduced depth contributes to the height. The dashed line shows the full-depth reference."}</small>
     </div>

     <div className="ar-diamond-panel">
      <svg className="ar-bezel" viewBox="0 0 260 215" role="img" aria-label="Denominator lattice diamond: L_1 at top, L_2 and L_3 in middle, L_6 at bottom. Intersection takes lcm(2, 3) = 6; sum takes gcd(2, 3) = 1.">
       <line x1="130" y1="54" x2="72" y2="104" stroke="#6bc6cc" strokeWidth="1.6"/>
       <line x1="130" y1="54" x2="188" y2="104" stroke="#6bc6cc" strokeWidth="1.6"/>
       <line x1="72" y1="104" x2="130" y2="154" stroke="#dfbd87" strokeWidth="1.6"/>
       <line x1="188" y1="104" x2="130" y2="154" stroke="#dfbd87" strokeWidth="1.6"/>
       {([
        [130,44,"L₁","sum = gcd(2,3) = 1"],
        [68,104,"L₂","mod 2"],
        [192,104,"L₃","mod 3"],
        [130,164,"L₆","meet = lcm(2,3) = 6"],
       ] as Array<[number,number,string,string]>).map(([cx,cy,lbl,sub])=><g key={lbl}>
        <circle className="lit-ink" cx={cx} cy={cy} r="17" fill="#101c22" stroke={lbl==="L₆"||lbl==="L₁"?"#dfbd87":"#6bc6cc"} strokeWidth="1.5"/>
        <text x={cx} y={cy+4} textAnchor="middle" fill="#f3f5f6" fontSize="12" fontFamily="monospace">{lbl}</text>
        <text x={cx} y={cy+(lbl==="L₁"?-23:32)} textAnchor="middle" fill="#a8bbc4" fontSize="9.5" fontFamily="monospace">{sub}</text>
       </g>)}
      </svg>
      <small>For the domains L<sub>m</sub> = &#123;x ∈ Ŝ ∣ tx ∈ mEʳ&#125;, the sum L₂ + L₃ is L₁ and the intersection L₂ ∩ L₃ is L₆.</small>
     </div>
    </div>
   </>}
  </div>
  <p className="ar-lab-link"><a href="/research/common-integral-images/section-11#thm-return">Read Theorem 11.1 (Fixed prime isometry) and Figure 3 →</a></p>
  <small>Paper VI, §11 · The valid rotation U lies in SO₅(ℤ[1/p]). The lab computes powers of the integer matrix pU exactly. Only the valid mode gives primitive numerators at every depth.</small>
 </section>
}

export function ReadoutLossLab(){
 const [q,setQ]=useState(2)
 const model=readoutLossModel(q)
 const toggleIdx=Math.abs(q-1)<1e-6?0:Math.abs(q-2)<1e-6?1:-1

 const qToX=(qv:number)=>38+((qv-1)/3)*268
 const yToY=(yv:number)=>178-(yv/1.5)*150
 const curvePts=Array.from({length:61},(_,i)=>{
  const qv=1+i*0.05
  const yv=Math.log(4)/qv
  return `${i===0?"M":"L"}${qToX(qv).toFixed(2)} ${yToY(yv).toFixed(2)}`
 }).join(" ")

 return <section className="ar-lab" id="readout-loss" aria-label="Unsigned versus signed readout loss">
  <div className="ar-tools">
   <Control title="Boundary readout" items={["Unsigned ℓ¹ (α = 1)","Signed ℓ² (α = ½)"]} value={toggleIdx} change={i=>setQ(i===0?1:2)}/>
   <label className="ar-slider ar-slider-compact">Norm exponent q <b>q = {q.toFixed(1)}</b>
    <input type="range" min="1" max="4" step="0.1" style={at(q,1,4)} value={q} onChange={e=>setQ(+e.target.value)}/>
   </label>
  </div>

  <div className="ar-split ar-return-visuals" aria-live="polite" aria-atomic="true">
   <div>
    <svg className="ar-bezel" viewBox="0 0 340 205" role="img" aria-label={`Proposed bound (1/q) log 4 on H_4 across q from 1 to 4. At q = ${q.toFixed(1)}, ceiling = ${fmt(model.h4Bound)}, true limit = ${fmt(model.h4LimitLoss)}, finite s = 1 loss = ${fmt(model.h4FiniteLoss)}.`}>
     <rect x={qToX(2)} y="14" width={qToX(4)-qToX(2)} height="164" fill="#e88d67" fillOpacity="0.09"/>
     <line x1="38" y1="178" x2="310" y2="178" stroke="#6d818b" strokeWidth="1.1"/>
     <line x1="38" y1="178" x2="38" y2="20" stroke="#6d818b" strokeWidth="1.1"/>
     <line x1={qToX(2)} y1="18" x2={qToX(2)} y2="178" stroke="#dfbd87" strokeDasharray="4 3" strokeWidth="1.3"/>
     <line x1="38" y1={yToY(model.h4LimitLoss)} x2="310" y2={yToY(model.h4LimitLoss)} stroke="#6bc6cc" strokeDasharray="4 3" strokeWidth="1.3"/>
     <line x1="38" y1={yToY(model.h4FiniteLoss)} x2="310" y2={yToY(model.h4FiniteLoss)} stroke="#e88d67" strokeDasharray="2 3" strokeWidth="1.2"/>
     <path d={curvePts} className="lit-ink" fill="none" stroke="#ffd793" strokeWidth="2.8"/>
     <circle cx={qToX(q)} cy={yToY(model.h4Bound)} r="6.6" fill={model.status==="violated"?"#e88d67":model.status==="sharp"?"#6bc6cc":"#dfbd87"} stroke="#0f1418" strokeWidth="1.4"/>
     {[1,2,3,4].map(tick=><text key={tick} x={qToX(tick)-4} y="196" fill={tick===2?"#dfbd87":"#9cb0ba"} fontSize="10" fontFamily="monospace">{tick}</text>)}
     <text x={qToX(2)+5} y="30" fill="#dfbd87" fontSize="9.5" fontFamily="monospace">exact q = 2</text>
     </svg>
    <div className="ar-key ar-loss-key"><span>Limit at log 2</span><span>Proposed (log 4)/q</span><span>Loss at s = 1</span></div>
   </div>

   <div>
    <dl className="ar-stats">
     <Stat name="Gibbs dual α = 1/q" value={model.alpha}/>
     <Stat name="Proposed bound on H₄" value={model.h4Bound}/>
     <Stat name="True H₄ limit (log 2)" value={model.h4LimitLoss}/>
     <Stat name="Finite s = 1 loss" value={model.h4FiniteLoss}/>
    </dl>
    <p>{model.status==="sharp"
     ? "At q = 2 the signed Euclidean bound is sharp. Half of log 4 equals log 2, matching the H₄ supremum and the zero-step H₂ loss."
     : model.status==="unsigned-excess"
      ? `At q = ${q.toFixed(1)}, the bound exceeds the H₄ supremum by ${fmt(model.h4Gap)}. At q = 1, full retention with unsigned masks gives log 4, twice the supremum.`
      : model.refutedAtFiniteS1
       ? `At q = ${q.toFixed(1)}, the proposed bound of ${fmt(model.h4Bound)} already fails at s = 1. The H₄ loss at that scale is ${fmt(model.h4FiniteLoss)}.`
       : `At q = ${q.toFixed(1)}, the proposed bound of ${fmt(model.h4Bound)} fails as the scale increases. It falls below both the H₄ limit and the zero-step H₂ loss of log 2.`}</p>
    <p className="ar-lab-link">
     <a href="/research/common-integral-images/section-5#prop-readout">Proposition 5.1 →</a>{" · "}
     <a href="/research/common-integral-images/section-5#thm-twoleg">Theorem 5.2 (sharpness at q = 2) →</a>
    </p>
   </div>
  </div>
  <small>Paper VI, §5 · The unsigned ℓ¹ and signed ℓ² comparisons use the same minimal arithmetic flat. The slider tests other exponents against the same H₄ example. The unsigned bound concerns full retention and places no lower bound on all unsigned algorithms.</small>
 </section>
}
