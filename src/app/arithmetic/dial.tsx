"use client"

import {useState} from "react"
import {mod, residues, ringSizes} from "./calculations"

const series=(n:number)=>Array.from({length:n},(_,i)=>i)
const point=(r:number,angle:number)=>[+(r*Math.sin(angle)).toFixed(3),+(-r*Math.cos(angle)).toFixed(3)]
// Least significant bit first keeps both lifts of each class adjacent.
function bearing(n:number,r:number){
  let index=0
  for(let size=n;size>1;size/=2){index=index*2+(r%2);r=Math.floor(r/2)}
  return 2*Math.PI*(index+.5)/n
}
const radii=[84,142,201,259]
function segment(n:number,r:number,k:number){
  const start=k===0?bearing(n,r):bearing(n/2,r%(n/2))
  const end=bearing(n,r)
  const d=k===0?44:radii[k-1]
  return "M"+point(d,start)+" C"+point(d+30,start)+" "+point(radii[k]-30,end)+" "+point(radii[k],end)
}

export function Dial(){
 const [x,setX]=useState(13)
 const path=residues(x)
 // The Observatory takes positive integers. At zero, use the same class modulo 32.
 const a=x||32
 return <figure className="ar-instrument">
  <svg viewBox="-330 -330 660 660" role="img" aria-label={"Residue tree. From the centre out, "+x+" gives "+path.join(", ")+" modulo 2, 4, 8 and 16."}>
   <defs>
    <radialGradient id="ar-disc"><stop stopColor="#1f333b"/><stop offset=".67" stopColor="#102027"/><stop offset=".94" stopColor="#0b141a"/><stop offset="1" stopColor="#19242a"/></radialGradient>
    <linearGradient id="ar-metal" x1="0" y1="0" x2=".92" y2=".85"><stop stopColor="#59412b"/><stop offset=".24" stopColor="#ffdfa5"/><stop offset=".5" stopColor="#77542b"/><stop offset=".83" stopColor="#e6c795"/><stop offset="1" stopColor="#78582e"/></linearGradient>
    <radialGradient id="ar-star"><stop stopColor="#ffe8b1" stopOpacity=".55"/><stop offset="1" stopColor="#e4a652" stopOpacity="0"/></radialGradient>
    <pattern id="ar-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H12V12" fill="none" stroke="#a0ebff" strokeOpacity=".06"/></pattern>
    <g id="ar-minute">{series(16).map(i=><path key={i} transform={"rotate("+i*360/256+")"} d={"M0 -300V-"+(i===0?278:i%4?294:287)} stroke={i%4?"#907454":"#dfc594"} strokeWidth={i%4?1:1.65}/>)}</g>
   </defs>
   <circle r="305" fill="url(#ar-disc)" stroke="url(#ar-metal)" strokeWidth="3"/>
   <circle r="286" fill="url(#ar-grid)"/>
   {[36,41,47,80,88,137,147,196,206,253,265,277,301,311,316].map(r=><circle key={r} r={r} fill="none" stroke="url(#ar-metal)" opacity={r>270||r<50?.9:.33}/>)}
   {series(16).map(i=><g key={i} transform={"rotate("+i*22.5+")"}>
     <use href="#ar-minute"/>
     <path d="M0 -275V-51" stroke="#d7bb88" strokeDasharray="2 5" opacity=".31"/>
     <path d="M0 -321L4 -315L0 -309L-4 -315Z" fill="#d0a46a"/>
   </g>)}
   {ringSizes.map((n,k)=><g key={n}>
    <circle r={radii[k]} fill="none" stroke="#75afbd" strokeDasharray="1 5" opacity=".6"/>
    {series(n).map(r=><path key={r} d={segment(n,r,k)} fill="none" stroke="#548c97" strokeWidth="1.8" opacity=".76"/>)}
   </g>)}
   <g key={x}>
   {path.map((r,k)=><path key={k} d={segment(ringSizes[k],r,k)} fill="none" pathLength="1" className={"ar-path ar-delay"+k} stroke="#ffd58d" strokeWidth="3.2"/>)}
   {ringSizes.map((n,k)=>series(n).map(r=>{
    const lit=path[k]===r
    const [cx,cy]=point(radii[k],bearing(n,r))
    return <g key={n+"-"+r} transform={"translate("+cx+" "+cy+")"}>
     {lit&&<circle r="51" fill="url(#ar-star)" className={"ar-spark ar-delay"+k}/>}
     <circle r="18" fill={lit?"#f3d39d":"#0c1c23"} stroke={lit?"#fff1cd":"#487784"} strokeWidth="1.4"/>
     <text textAnchor="middle" y="7" fontSize="20" fill={lit?"#181612":"#b5d5d8"}>{r}</text>
    </g>
   }))}
   </g>
   <circle r="36" fill="#0d1416" stroke="url(#ar-metal)" strokeWidth="2"/>
   <text textAnchor="middle" y="11" fontSize="32" fill="#ffe2ac">{x}</text>
  </svg>
  <figcaption>
   <button type="button" aria-label="Previous integer" onClick={()=>setX(mod(x-1,32))}>−</button>
   <div aria-live="polite"><strong>{x} → {path.join(" · ")}</strong><span>Remainders mod 2, 4, 8, 16</span></div>
   <button type="button" aria-label="Next integer" onClick={()=>setX(mod(x+1,32))}>+</button>
  </figcaption>
  <a className="ar-next-layer" href={`/arithmetic/observatory/residues?a=${a}&b=${a+16}&p=2&k=4`}>
   Compare {a} and {a+16} in Residues →
  </a>
 </figure>
}
