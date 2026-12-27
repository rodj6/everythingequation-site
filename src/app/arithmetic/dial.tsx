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
    <radialGradient id="ar-lit" cx=".34" cy=".26" r=".85"><stop stopColor="#fffdf4"/><stop offset=".3" stopColor="#ffe0a4"/><stop offset=".72" stopColor="#d69c4e"/><stop offset="1" stopColor="#8a5a25"/></radialGradient>
    <radialGradient id="ar-lens" cx=".34" cy=".24" r=".9"><stop stopColor="#5d8f9b"/><stop offset=".3" stopColor="#1c3a45"/><stop offset="1" stopColor="#071015"/></radialGradient>
    <radialGradient id="ar-sheen" cx=".32" cy=".22" r=".8"><stop stopColor="#fff" stopOpacity=".20"/><stop offset=".42" stopColor="#bfe9f2" stopOpacity=".05"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
    <radialGradient id="ar-cast"><stop offset=".78" stopColor="#000" stopOpacity=".85"/><stop offset=".9" stopColor="#000" stopOpacity=".42"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
    <radialGradient id="ar-cool"><stop offset=".74" stopColor="#4aa3bd" stopOpacity=".34"/><stop offset="1" stopColor="#4aa3bd" stopOpacity="0"/></radialGradient>
    <radialGradient id="ar-star"><stop stopColor="#ffe8b1" stopOpacity=".55"/><stop offset="1" stopColor="#e4a652" stopOpacity="0"/></radialGradient>
    <pattern id="ar-grid" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M0 0H12V12" fill="none" stroke="#a0ebff" strokeOpacity=".06"/></pattern>
    <g id="ar-minute">{series(16).map(i=><path key={i} transform={"rotate("+i*360/256+")"} d={"M0 -300V-"+(i===0?278:i%4?294:287)} stroke={i%4?"#907454":"#dfc594"} strokeWidth={i%4?1:1.65}/>)}</g>
   </defs>
   <circle cx="-22" cy="26" r="396" fill="url(#ar-cool)"/>
   <circle cx="28" cy="46" r="368" fill="url(#ar-cast)"/>
   <circle r="315" fill="none" stroke="url(#ar-metal)" strokeWidth="26"/>
   <circle r="327.4" fill="none" stroke="#fff0cb" strokeOpacity=".55"/>
   <circle r="303" fill="url(#ar-disc)" stroke="#120a04" strokeWidth="3"/>
   <circle r="286" fill="url(#ar-grid)"/>
   {[36,41,47,80,88,137,147,196,206,253,265,277,301].map(r=><circle key={r} r={r} fill="none" stroke="url(#ar-metal)" opacity={r>270||r<50?.9:.33}/>)}
   {series(16).map(i=><g key={i} transform={"rotate("+i*22.5+")"}>
     <use href="#ar-minute"/>
     <path d="M0 -275V-51" stroke="#d7bb88" strokeDasharray="2 5" opacity=".31"/>
     <path d="M0 -321L4 -315L0 -309L-4 -315Z" fill="#241407" stroke="#ffe8ba" strokeOpacity=".5" strokeWidth=".6"/>
   </g>)}
   {ringSizes.map((n,k)=><g key={n}>
    <circle r={radii[k]} fill="none" stroke="#75afbd" strokeDasharray="1 5" opacity=".6"/>
    {series(n).map(r=><path key={r} d={segment(n,r,k)} fill="none" stroke="#6fb4c1" strokeWidth="1.9" opacity=".8"/>)}
   </g>)}
   <g key={x}>
   {path.map((r,k)=><path key={"cast"+k} d={segment(ringSizes[k],r,k)} transform="translate(5 9)" fill="none" pathLength="1" className={"ar-path ar-delay"+k} stroke="#000" strokeOpacity=".55" strokeWidth="7" strokeLinecap="round"/>)}
   {path.map((r,k)=><path key={k} d={segment(ringSizes[k],r,k)} fill="none" pathLength="1" className={"ar-path ar-delay"+k} stroke="#ffd58d" strokeWidth="5" strokeLinecap="round"/>)}
   {ringSizes.map((n,k)=>series(n).map(r=>{
    const lit=path[k]===r
    const [cx,cy]=point(radii[k],bearing(n,r))
    return <g key={n+"-"+r} transform={"translate("+cx+" "+cy+")"}>
     {lit&&<circle r="51" fill="url(#ar-star)" className={"ar-spark ar-delay"+k}/>}
     <circle r="18" fill={lit?"url(#ar-lit)":"url(#ar-lens)"} stroke={lit?"#fff1cd":"#6aa3b1"} strokeWidth="1.5"/>
     <text textAnchor="middle" y="7" fontSize="20" fill={lit?"#1c1206":"#dff3f5"}>{r}</text>
    </g>
   }))}
   </g>
   <circle r="286" fill="url(#ar-sheen)" pointerEvents="none"/>
   <circle r="36" fill="#0b1115" stroke="url(#ar-metal)" strokeWidth="2"/>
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
