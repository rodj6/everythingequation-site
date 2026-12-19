"use client"

import {useEffect, useRef, useState} from "react"

type Exhibit = {
  id:string
  state:Record<string,number>
  view:object
  clock:number
  step:number
}

type Props = {
  index:number
  links:{name:string,href:string}[]
  exhibits:Exhibit[]
  poster:string
  description:string
}

export default function Instrument({index,links,exhibits,poster,description}:Props) {
  const ref=useRef<HTMLDivElement>(null)
  const [failed,setFailed]=useState(false)
  useEffect(()=>{
    const root=ref.current!
    let live=true,cleanup:(()=>void)|undefined
    void import("@/generated/observatory").then(({mount})=>{
      if(live)cleanup=mount(root,index,exhibits)
    }).catch(error=>{
      if(live){console.error("Observatory instrument",error);setFailed(true)}
    })
    return ()=>{ live=false;cleanup?.() }
  },[index,exhibits])
  return <div ref={ref} className="ao-engine">
    <nav id="chapters" aria-label="Carry inputs to another instrument">
      {links.map(({name,href},i)=><a key={href} data-scene={i} data-path={href} href={href} aria-current={i===index?"page":undefined}>
        <b>{String(i+1).padStart(2,"0")}</b>{name}
      </a>)}
    </nav>
    <div className="ao-still">
      <img width="660" height="495" src={poster} alt={description}/>
      <p>{failed?"This instrument could not load. The opening plate and mathematical guide are available here.":"Interactive controls require JavaScript. The opening plate and reading guide work independently."}</p>
    </div>
    <section hidden className="ao-workspace" aria-label={links[index].name+" instrument"}>
      <div className="ao-tools">
        <div className="ao-pair">
          <label>A <input id="A" type="number" aria-label="Integer A" min="1" max="9999" inputMode="numeric"/></label>
          <button id="swap" title="Exchange A and B" aria-label="Exchange A and B">⇄</button>
          <label>B <input id="B" type="number" aria-label="Integer B" min="1" max="9999" inputMode="numeric"/></label>
        </div>
        <button id="trace">Follow A</button>
        <button id="help">Field notes</button>
        <div className="ao-utils">
          <button id="restart">Restart</button><button id="share">Copy link</button>
          <button id="save">Save PNG</button><button id="full">Full screen</button>
        </div>
      </div>
      <div className="ao-deck">
        <div id="text"/>
        <div id="settings"/>
        <div className="ao-stage">
          <div className="ao-caption"><span id="plate"/><span id="rightLabel"/></div>
          <div id="viz">
            <canvas id="scene" tabIndex={0} aria-describedby="result dragMode shortcuts"/>
            <div id="tip" hidden/>
          </div>
          <div id="result"/>
          <div className="ao-bar">
            <button id="play"/>
            <button aria-label="Previous step" id="prev">‹</button>
            <button aria-label="Next step" id="step">›</button>
            <input id="scrub" aria-label="Observation step" type="range" min={0} max={10}/>
            <output id="stepName"/>
            <select id="speed" aria-label="Playback speed" defaultValue="1">
              {[.5,1,2,4].map(v=><option value={v} key={v}>{v}×</option>)}
            </select>
          </div>
          <div className="ao-camera">
            <span id="dragMode"/>
            <button id="pan" aria-pressed="false" title="Switch between turning and moving">Pan</button>
            <button aria-label="Zoom out" id="out">−</button><button aria-label="Zoom in" id="in">+</button>
            <button id="reset">Reset view</button>
          </div>
          <div className="ao-mobile-key"><div id="keyItems"/><p id="footnotes"/></div>
          <details id="inspector">
            <summary>Read the drawing &amp; inspect points</summary>
            <p id="labels"/>
            <div id="browse">
              <label>Find a point <input id="find" type="search" maxLength={80} autoComplete="off"/></label>
              <div><button id="backPoint">Previous</button> <button id="nextPoint">Next</button> <button id="usePoint">Select point</button></div>
              <output id="point"/>
            </div>
          </details>
        </div>
        <div className="ao-data">
          <div id="stats" aria-live="polite" aria-atomic="true"/>
          <button id="example"/><a id="ref" href="#reading"/>
        </div>
      </div>
      <details className="ao-help">
        <summary>Using the controls</summary>
        <p id="shortcuts">Enter whole numbers from 1 to 9,999 and press Enter. Follow A compares measurements across primes.
          The numbered links carry A, B, prime and depth where available. Restart restores this instrument’s opening example.</p>
        <p>Focus the drawing to step with ← and → or play with Space. Use + and − to zoom, Shift and the arrow keys to move, and W A S D to rotate spatial views.
          On a touch screen, drag inside the drawing and scroll the page outside it. Pan switches from rotation to moving the view.</p>
        <p>Tap a point for its value or open the text view for labels and keyboard selection. Copy link saves the current measurement and viewpoint. Save PNG makes a 2,400 × 1,800 plate.</p>
      </details>
    </section>
    <dialog id="info" aria-label="Observation notes">
      <div className="modalBar"><span>Arithmetic Observatory</span><button id="close" aria-label="Close">×</button></div>
      <article id="story"/>
    </dialog>
    <div id="toast" role="status" hidden/>
  </div>
}
