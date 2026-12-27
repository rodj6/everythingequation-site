'use client'
import { useEffect, useMemo, useRef } from 'react'
import { domainKey, leadsUrl, workOf, type Work } from './model'

/** Positions are indexes into the catalogue's list of works. */
export type Sky = {
  /** Links between two different works that the published connections record, and how many. */
  links:[from:number,to:number,count:number][]
  /** One entry for every source of every published research lead. All of these are proposals. */
  leads:[from:number,to:number,lead:string][]
}
type Hot = {works?:number[]; pair?:[number[],number]; lead?:string}
type Star = {a:number; x:number; y:number; r:number; light:number}
type Chord = {from:number; to:number; lead?:string; weight:number; path:Float32Array; light:number; strong?:boolean}
const TAU = Math.PI*2, STEPS = 28
const COOL = '172,226,236', WARM = '236,190,108', LAMP = '255,236,204'

/** Every work sits on the ring beside others of its field. A thread is drawn only where the data has a link. */
function survey(works:Work[],sky:Sky){
  const degree = works.map(()=>0)
  for(const [a,b] of [...sky.links,...sky.leads]){degree[a]++;degree[b]++}
  const order = works.map((_,i)=>i).sort((a,b)=>domainKey(works[a].domain).localeCompare(domainKey(works[b].domain),'en')||a-b)
  const most = Math.max(...works.map(w=>w.recordCount))
  const size = (i:number)=>1+1.5*Math.sqrt(degree[i]), gap = 2.6
  const breaks = order.filter((w,i)=>i&&domainKey(works[w].domain)!==domainKey(works[order[i-1]].domain)).length+1
  const unit = TAU/(order.reduce((s,i)=>s+size(i),0)+breaks*gap)
  const stars:Star[] = [], fields:[number,number,number[]][] = []
  let a = -Math.PI/2
  order.forEach((w,i)=>{
    if(!i||domainKey(works[w].domain)!==domainKey(works[order[i-1]].domain)){a+=gap*unit;fields.push([a,a,[]])}
    const mid = a+size(w)*unit/2
    stars[w] = {a:mid,x:Math.cos(mid),y:Math.sin(mid),r:0.9+3.1*Math.sqrt(works[w].recordCount/most),light:0}
    a += size(w)*unit
    const field = fields[fields.length-1]
    field[1] = a; field[2].push(w)
  })
  const chord = (from:number,to:number,weight:number,lead?:string):Chord=>{
    const s = stars[from], t = stars[to], path = new Float32Array((STEPS+1)*2)
    // Two results inside one work make a small petal that leaves and returns.
    const lean = from===to?0.2:0, pull = from===to?0.42:0.24, end = 0.845
    const c = [Math.cos(s.a-lean)*pull,Math.sin(s.a-lean)*pull,Math.cos(t.a+lean)*pull,Math.sin(t.a+lean)*pull]
    for(let i=0;i<=STEPS;i++){
      const u = i/STEPS, v = 1-u, k0 = v*v*v*end, k1 = 3*v*v*u, k2 = 3*v*u*u, k3 = u*u*u*end
      path[i*2] = s.x*k0+c[0]*k1+c[2]*k2+t.x*k3
      path[i*2+1] = s.y*k0+c[1]*k1+c[3]*k2+t.y*k3
    }
    return {from,to,lead,weight,path,light:0}
  }
  return {stars,fields,chords:[
    ...sky.links.map(([f,t,n])=>chord(f,t,Math.min(1,0.45+Math.log2(n)/9))),
    ...sky.leads.map(([f,t,id])=>chord(f,t,0.62,id)),
  ]}
}

/**
 * A picture of the published links, beside the lists and never in place of them.
 * It is drawn on a canvas and hidden from assistive technology: everything it shows is in the page as text.
 */
export default function Dial({works,sky,view,lit,chosen}:{
  works:Work[]; sky:Sky; view:'works'|'leads'; lit:string[]; chosen?:string
}){
  const box = useRef<HTMLDivElement>(null), face = useRef<HTMLCanvasElement>(null), name = useRef<HTMLDivElement>(null)
  const map = useMemo(()=>survey(works,sky),[works,sky])
  const show = useRef<(lit:string[],chosen?:string)=>void>(undefined)
  useEffect(()=>{
    const canvas = face.current, host = box.current, desk = host?.closest('section'), g = canvas?.getContext('2d')
    if(!canvas||!host||!desk||!g)return
    const {stars,fields,chords} = map, at = new Map(works.map((w,i)=>[w.id,i]))
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    let told = '', on = new Set<string>(), pick:Hot|undefined, hot:Hot|undefined, R = 0, side = 0, dpr = 1
    let seen = false, frame = 0, last = 0, grown = 0, clock = 0, mix = 1, stale = true, skip = false, pause:ReturnType<typeof setTimeout>|undefined, bezel:HTMLCanvasElement|undefined
    // The threads are painted once for each state and then only copied, so the loop costs next to nothing while someone types.
    let front = document.createElement('canvas'), back = document.createElement('canvas')

    const active = ()=>hot??pick
    const touches = (c:Chord,h:Hot)=>h.lead?c.lead===h.lead
      :h.pair?!c.lead&&c.to===h.pair[1]&&h.pair[0].includes(c.from)
      :!!h.works&&(h.works.includes(c.from)||h.works.includes(c.to))
    function aim(wait=0){
      const h = active(), named = new Set(h?.works)
      // A crowd of threads is drawn softer, so that each can still be told apart.
      const crowd = h?Math.max(0.42,Math.min(1,1.25-chords.filter(c=>touches(c,h)).length*0.045)):1
      if(h?.pair){h.pair[0].forEach(i=>named.add(i));named.add(h.pair[1])}
      for(const c of chords){
        const main = view==='leads'?!!c.lead:!c.lead
        const open = view==='leads'?!c.lead||on.has(c.lead):on.has(works[c.from].id)||on.has(works[c.to].id)
        const rest = (open?main?0.5:view==='leads'?0.09:0.24:0.035)*c.weight*1.4
        c.strong = !!h&&touches(c,h)
        c.light = h?c.strong?crowd:rest*0.22:rest
        if(h&&c.strong&&!h.works){named.add(c.from);named.add(c.to)}
      }
      const met = new Set<number>()
      for(const c of chords)if(h?touches(c,h):view==='leads'&&!!c.lead&&on.has(c.lead)){met.add(c.from);met.add(c.to)}
      stars.forEach((s,i)=>{
        const open = view==='leads'?met.has(i):on.has(works[i].id)
        s.light = named.has(i)?1.6:h?met.has(i)?0.95:open?0.34:0.13:open?0.85:0.16
      })
      if(name.current){
        const title = (i:number)=>works[i].title, lead = h?.lead&&chords.filter(c=>c.lead===h.lead)
        name.current.textContent = !h?'':lead?lead.length?[...new Set(lead.map(c=>title(c.from)))].join(' + ')+' → '+title(lead[0].to):''
          :h.pair?h.pair[0].map(title).join(' + ')+' → '+title(h.pair[1]):h.works?.map(title).join(' + ')??''
      }
      stale = true
      clearTimeout(pause)
      pause = setTimeout(()=>{pause=undefined;stale=true;wake()},wait)
    }
    function wake(){
      if(frame||!seen)return
      last = 0
      frame = requestAnimationFrame(tick)
    }
    function engrave(){
      bezel = document.createElement('canvas')
      bezel.width = bezel.height = side*dpr
      const b = bezel.getContext('2d')!
      b.scale(dpr,dpr);b.translate(side/2,side/2)
      const glow = b.createRadialGradient(0,0,0,0,0,R)
      glow.addColorStop(0,'rgba(255,214,150,.13)');glow.addColorStop(0.4,'rgba(120,160,190,.05)');glow.addColorStop(0.84,'rgba(6,8,13,.5)');glow.addColorStop(1,'rgba(6,8,13,.72)')
      b.fillStyle = glow;b.beginPath();b.arc(0,0,R,0,TAU);b.fill()
      // The rim is turned brass: bright where the lamp catches it, dark on the far side.
      const rim = b.createConicGradient(-2.5,0,0)
      ;[[0,'#ffe9bd'],[.05,'#d8ab62'],[.17,'#7d5a2a'],[.3,'#3b2a15'],[.43,'#5d4420'],[.51,'#c19350'],[.58,'#6b4e26'],[.74,'#33250f'],[.88,'#8a6530'],[1,'#ffe9bd']]
        .forEach(([k,c])=>rim.addColorStop(k as number,c as string))
      const ring = (r:number,w:number,style:string|CanvasGradient)=>{b.strokeStyle=style;b.lineWidth=w;b.beginPath();b.arc(0,0,R*r,0,TAU);b.stroke()}
      ring(0.957,R*0.066,rim)
      ring(0.957,R*0.05,'rgba(12,8,3,.34)')
      ring(0.989,1.2,'rgba(255,232,190,.5)');ring(0.925,1,'rgba(255,226,176,.42)');ring(0.919,2.4,'rgba(0,0,0,.7)')
      for(let i=0;i<360;i+=2){
        const a = i/360*TAU, r = i%30?i%10?0.947:0.957:0.968, x = Math.cos(a), y = Math.sin(a)
        for(const [turn,style] of [[0,'rgba(10,6,2,.85)'],[0.8/R,'rgba(255,228,180,.34)']] as [number,string][]){
          b.strokeStyle = style;b.lineWidth = i%30?0.8:1.3
          b.beginPath();b.moveTo((x-y*turn)*R*0.932,(y+x*turn)*R*0.932);b.lineTo((x-y*turn)*R*r,(y+x*turn)*R*r);b.stroke()
        }
      }
    }
    function tick(t:number){
      frame = 0
      const still = calm.matches, h = active(), dt = last?Math.min(0.05,(t-last)/1000):0.016
      last = t
      clock += dt
      if(stale&&!pause){
        [front,back] = [back,front]
        paint(front)
        mix = still||!grown?1:0
        stale = false
      }
      grown = still?1:Math.min(1,grown+dt/2.2)
      mix = still?1:Math.min(1,mix+dt/0.24)
      const idle = !h&&grown===1&&mix===1
      skip = idle&&!skip
      if(!skip||still)draw(still,h)
      // At rest a lamp goes slowly round the rim. Reduced motion keeps the drawing still.
      if(seen&&!still)frame = requestAnimationFrame(tick)
    }
    /** Threads, fields and works, as the lists stand now. */
    function paint(layer:HTMLCanvasElement){
      layer.width = layer.height = Math.round(side*dpr)
      const p = layer.getContext('2d',{willReadFrequently:true})!
      p.setTransform(dpr,0,0,dpr,side*dpr/2,side*dpr/2)
      p.lineWidth = 2
      for(const [from,to,members] of fields){
        const bright = members.reduce((m,i)=>Math.max(m,stars[i].light),0)
        p.strokeStyle = `rgba(${LAMP},${Math.min(0.75,0.12+bright*0.36)})`
        p.beginPath();p.arc(0,0,R*0.89,from,to);p.stroke()
      }
      // Threads that look alike are stroked together. That is several times faster than one at a time.
      const alike = new Map<string,Chord[]>()
      for(const c of chords){
        const light = Math.round(Math.min(1,c.light)*20)/20
        if(!light)continue
        const look = [c.lead?WARM:COOL,light,c.strong?1.7:c.weight>0.7?1.2:1].join(';')
        alike.set(look,[...(alike.get(look)??[]),c])
      }
      for(const [look,group] of alike){
        const [tint,light,width] = look.split(';'), path = new Path2D()
        for(const c of group){
          path.moveTo(c.path[0]*R,c.path[1]*R)
          for(let i=1;i<=STEPS;i++)path.lineTo(c.path[i*2]*R,c.path[i*2+1]*R)
        }
        const lead = tint===WARM, strong = !!group[0].strong
        p.setLineDash(lead?[3.4,4.2]:[])
        if(strong&&!lead){p.strokeStyle=`rgba(${tint},${+light*0.16})`;p.lineWidth=6;p.stroke(path)}
        p.strokeStyle = p.fillStyle = `rgba(${tint},${+light*0.92})`
        p.lineWidth = +width
        p.stroke(path)
        if(strong)for(const c of group){
          // The arrow runs from the source to the target.
          const i = (STEPS-2)*2, x = c.path[i]*R, y = c.path[i+1]*R, a = Math.atan2(c.path[i+3]-c.path[i+1],c.path[i+2]-c.path[i])
          p.beginPath();p.moveTo(x+Math.cos(a)*7,y+Math.sin(a)*7);p.lineTo(x+Math.cos(a+2.5)*5,y+Math.sin(a+2.5)*5);p.lineTo(x+Math.cos(a-2.5)*5,y+Math.sin(a-2.5)*5);p.fill()
        }
      }
      stars.forEach((s,i)=>{
        const x = s.x*R*0.862, y = s.y*R*0.862, r = s.r*R/250+0.5
        if(s.light>1){p.fillStyle=`rgba(${LAMP},${(s.light-1)*0.34})`;p.beginPath();p.arc(x,y,r+7,0,TAU);p.fill()}
        p.fillStyle = `rgba(${works[i].status==='current'?LAMP:'150,164,186'},${Math.min(1,s.light)})`
        p.beginPath();p.arc(x,y,r+Math.max(0,s.light-1)*2,0,TAU);p.fill()
      })
    }
    function draw(still:boolean,h?:Hot){
      if(!g||!bezel)return
      const lamp = clock/70*TAU-2.2
      g.setTransform(1,0,0,1,0,0)
      g.clearRect(0,0,side*dpr,side*dpr);g.drawImage(bezel,0,0)
      g.save()
      if(grown<1){
        // The first time, the threads are uncovered by a turn of light.
        const half = side*dpr/2
        g.beginPath();g.moveTo(half,half);g.arc(half,half,half,-Math.PI/2,-Math.PI/2+TAU*(1-(1-grown)**3));g.clip()
      }
      g.globalCompositeOperation = 'lighter'
      if(mix<1){g.globalAlpha=1-mix;g.drawImage(back,0,0)}
      g.globalAlpha = mix;g.drawImage(front,0,0)
      g.restore()
      if(still||grown<1)return
      g.setTransform(dpr,0,0,dpr,side*dpr/2,side*dpr/2)
      g.globalCompositeOperation = 'lighter'
      const near = (a:number)=>{
        const d = Math.abs(((a-lamp)%TAU+TAU+Math.PI)%TAU-Math.PI)
        return Math.exp(-d*d*42)
      }
      // Lights run from source to target: along the chosen threads, or from the works the lamp is passing.
      for(const c of chords){
        const light = h?c.strong?c.light*mix:0:c.light>0.05?near(stars[c.from].a):0
        if(light<0.08)continue
        const u = (clock*0.42+c.from*0.137+c.to*0.071)%1*STEPS, k = Math.floor(u), f = u-k, j = Math.min(STEPS,k+1)
        const x = (c.path[k*2]*(1-f)+c.path[j*2]*f)*R, y = (c.path[k*2+1]*(1-f)+c.path[j*2+1]*f)*R, fade = Math.sin(u/STEPS*Math.PI)
        for(const [r,o] of [[6,0.16],[3,0.4],[1.4,1]]){g.fillStyle=`rgba(${LAMP},${o*fade*light})`;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}
      }
      if(!h){
        for(const s of stars){
          const light = near(s.a)
          if(light<0.06)continue
          g.fillStyle = `rgba(${LAMP},${light*0.6})`
          g.beginPath();g.arc(s.x*R*0.862,s.y*R*0.862,s.r*R/250+1.4,0,TAU);g.fill()
        }
        const x = Math.cos(lamp)*R*0.955, y = Math.sin(lamp)*R*0.955, spot = g.createRadialGradient(x,y,0,x,y,R*0.17)
        spot.addColorStop(0,`rgba(${LAMP},.5)`);spot.addColorStop(0.16,`rgba(${WARM},.2)`);spot.addColorStop(1,`rgba(${WARM},0)`)
        g.fillStyle = spot;g.beginPath();g.arc(x,y,R*0.17,0,TAU);g.fill()
      }
      g.globalCompositeOperation = 'source-over'
    }
    function measure(){
      const w = canvas!.clientWidth
      if(!w)return
      dpr = Math.min(2,devicePixelRatio||1);side = w;R = side/2/1.09
      canvas!.width = canvas!.height = Math.round(side*dpr)
      engrave()
      stale = true
      wake()
    }

    /** What the row under the pointer or the keyboard is about, read from the list itself. */
    function read(target:EventTarget|null):Hot|undefined{
      if(!(target instanceof Element))return
      const lead = target.closest<HTMLElement>('.dc-lead')
      if(lead)return {lead:lead.id}
      const item = target.closest('.dc-item')?.querySelector<HTMLAnchorElement>(':scope > a')
      if(item){
        const i = at.get(new URL(item.href).searchParams.get('paper')||'')
        return i===undefined?undefined:{works:[i]}
      }
      // A link in the local graph lights a thread of its own kind only: a proposal never lights a recorded link.
      const edge = target.closest<HTMLElement>('.dc-edge'), nodes = edge?.querySelector('.dc-nodes')
      if(edge?.dataset.status==='proposed'){
        const id = edge.querySelector<HTMLAnchorElement>('a[href^="/discovery#"]')?.hash.slice(1)
        return id&&chords.some(c=>c.lead===id)?{lead:id}:undefined
      }
      if(nodes&&edge?.dataset.status==='source-reference'){
        const spot = (e:Element|null)=>at.get(workOf(e?.textContent||''))
        const from = [...(nodes.firstElementChild?.children??[])].map(spot).filter((i):i is number=>i!==undefined), to = spot(nodes.lastElementChild)
        if(to!==undefined&&from.some(i=>i!==to))return {pair:[[...new Set(from)],to]}
      }
    }
    const same = (a?:Hot,b?:Hot)=>JSON.stringify(a)===JSON.stringify(b)
    const turn = (next?:Hot)=>{if(!same(next,hot)){hot=next;aim()}}
    const over = (e:Event)=>{if(e.target!==canvas)turn(read(e.target))}
    const leave = ()=>turn()
    function star(e:PointerEvent|MouseEvent){
      const b = canvas!.getBoundingClientRect(), x = e.clientX-b.left-side/2, y = e.clientY-b.top-side/2, r = Math.hypot(x,y)/R
      if(r<0.74||r>1)return
      const a = Math.atan2(y,x)
      let best = -1, gap = 0.07
      stars.forEach((s,i)=>{
        const d = Math.abs(((s.a-a)%TAU+TAU+Math.PI)%TAU-Math.PI)
        if(s.light>0&&d<gap){gap=d;best=i}
      })
      return best<0?undefined:best
    }
    const goal = (i?:number)=>i===undefined?'':view==='works'?'/discovery?paper='+works[i].id+'#index':works[i].candidates?leadsUrl(works[i].id):''
    const move = (e:PointerEvent)=>{
      if(e.pointerType!=='mouse')return
      const i = star(e)
      canvas.style.cursor = goal(i)?'pointer':''
      turn(i===undefined?undefined:{works:[i]})
    }
    // A shortcut for the mouse to the same address as the work's own link in the list.
    const press = (e:MouseEvent)=>{
      if((e as PointerEvent).pointerType&&(e as PointerEvent).pointerType!=='mouse')return
      const url = goal(star(e))
      if(url)location.assign(url)
    }
    show.current = (ids,id)=>{
      const now = id+' '+ids.join(' ')
      if(now===told)return
      const i = id?at.get(id):undefined
      on = new Set(ids)
      pick = i===undefined?undefined:{works:[i]}
      // Typing comes first: the picture follows once the keys have been still for a moment.
      aim(told?240:0)
      told = now
    }
    const size = new ResizeObserver(measure), sight = new IntersectionObserver(([e])=>{
      seen = e.isIntersecting
      if(!seen){cancelAnimationFrame(frame);frame=0}
      else wake()
    })
    size.observe(canvas);sight.observe(canvas)
    desk.addEventListener('pointerover',over);desk.addEventListener('focusin',over);desk.addEventListener('pointerleave',leave)
    canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',leave);canvas.addEventListener('click',press)
    calm.addEventListener('change',wake)
    return ()=>{
      cancelAnimationFrame(frame);clearTimeout(pause);size.disconnect();sight.disconnect();show.current = undefined
      desk.removeEventListener('pointerover',over);desk.removeEventListener('focusin',over);desk.removeEventListener('pointerleave',leave)
      canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',leave);canvas.removeEventListener('click',press)
      calm.removeEventListener('change',wake)
    }
  },[map,view,works])
  useEffect(()=>show.current?.(lit,chosen),[lit,chosen,map])
  return <div className={'rose-dial is-'+view} aria-hidden="true" ref={box}>
    <canvas ref={face}/><div className="rose-dial-key"/><div className="rose-dial-name" ref={name}/>
  </div>
}
