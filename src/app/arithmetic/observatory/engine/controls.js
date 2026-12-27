// Only the known controls, numbers and bounded camera coordinates cross the URL boundary.
// Nothing from the query string is passed to the HTML templates as text.
const opening=exhibits[0]
const routes=[...root.querySelectorAll('[data-scene]')]
const ranges={
 a:[1,9999], b:[1,9999], p:[2,9999], k:[0,12], op:[0,5], metric:[0,1],
 res:[0,3], alt:[0,1], h:[1,2], stripe:[0,3], visible:[0,2], scale:[0,1],
 flag:[0,1], u:[-2,2,.25], v:[-2,2,.25], rot:[0,1], vel:[0,2], dual:[0,1],
 curve:[0,1], read:[0,1], count:[0,36], modulus:[210,330,120], block:[0,2],
 turn:[0,8], cut:[0,3]
}
const cameraLimits={zoom:[.6,5],panX:[-2.6,2.6],panY:[-2.6,2.6],yaw:[-14,14],pitch:[.28,1.8]}
function readNumbers(params,rules) {
 const safe={}
 for(const [key,[low,high,tick]] of Object.entries(rules)){
  const raw=params.get(key)
  if(!raw || raw.length>24 || !/^-?\d+(?:\.\d+)?$/.test(raw))continue
  const value=Number(raw)
  if(value<low||value>high || tick && !Number.isInteger((value-low)/tick))continue
  if(rules===ranges && !tick && !Number.isInteger(value))continue
  if(key==='p' && factors(value)[0]?.[0]!==value)continue
  safe[key]=value
 }
 return safe
}
function destination(target,extra={}) {
 const url=new URL(routes[target].getAttribute('data-path'),location.origin)
 const data={a:S.a,b:S.b,p:S.p,k:S.k,...extra}
 for(const key of Object.keys(ranges))if(data[key]!==undefined)url.searchParams.set(key,data[key])
 return url.pathname+url.search
}
function shareURL(){
 const url=new URL(destination(scene,S),location.origin)
 url.searchParams.set('step',step)
 for(const key of Object.keys(cameraLimits)){
  const n=key==='yaw'?cam.yaw%(scene===2?TAU/.45:TAU):cam[key]
  if(n!==defaults()[key])url.searchParams.set(key,Number(n.toFixed(6)))
 }
 return url.href
}
$('share').onclick=async()=>{
 const url=shareURL()
 try{await navigator.clipboard.writeText(url);toast('Link copied with inputs, step and view.')}
 catch{
  $('story').innerHTML='<h2>Copy this view</h2><label>Link with inputs, step and view<input readonly id="address"></label>'
  $('story').onclick=null
  $('address').value=url
  stop()
  $('info').showModal()
  $('address').select()
 }
}
function start(record,params=new URLSearchParams()) {
 const overrides=readNumbers(params,ranges)
 update({...record.state,...overrides,scene},true)
 const z=params.get('step')
 if(z!==null && /^\d{1,4}$/.test(z) && +z<=info()[0])setStep(+z)
 else if(!Object.keys(overrides).length)setStep(record.step)
 Object.assign(cam,record.view,readNumbers(params,cameraLimits))
 clock=record.clock
 view.settled=false
 $('pan').setAttribute('aria-pressed','false')
 $('speed').value='1'
 invalidate()
}
function spatial(){
 return [0,2,4].includes(scene)||scene===8&&D.ok||scene===5&&!S.rot||scene===7&&!S.read
}
$('pan').onclick=()=>{const button=$('pan');button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true')}
$('restart').onclick=()=>start(opening)
$('full').onclick=async()=>{
 if(!root.requestFullscreen){
  root.classList.toggle('expanded')
  $('full').textContent=root.classList.contains('expanded')?'Exit':'Enlarge'
  return
 }
 try{
  if(document.fullscreenElement===root)await document.exitFullscreen()
  else await root.requestFullscreen()
 }catch {toast('Fullscreen is unavailable in this viewer. Use the zoom buttons instead.')}
}
const controller=new AbortController()
const options={signal:controller.signal}
document.addEventListener('fullscreenchange',()=>{
 $('full').textContent=document.fullscreenElement===root?'Exit full screen':'Full screen'
},options)
root.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('info').open&&root.classList.contains('expanded'))$('full').click()
},options)
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
let frame=0,visible=false,disposed=false
function wake(){
 if(!frame&&!disposed&&visible&&!document.hidden&&!$('info').open)frame=requestAnimationFrame(animate)
}
function invalidate(){
 dirty=true
 $('in').disabled=cam.zoom>=5
 $('out').disabled=cam.zoom<=.6
 wake()
}
function halt(){cancelAnimationFrame(frame);frame=0;now=0}
// What eases between one setting and the next: the view, the lamp and the picture itself.
// The measurement on the sheet is always the exact one for the current settings.
const sheet=document.createElement('canvas'),earlier=document.createElement('canvas'),blend=document.createElement('canvas')
const light={x:-.1,y:.05,power:0},aim={x:rest.x,y:rest.y}
const view={...defaults(),settled:false}
let fade=1,morphing=false,shown=step,soft=false,beat=false
function morph(){if(!reduce.matches&&sheet.width&&light.power>.2)morphing=true}
function copy(from,to){
 if(to.width!==from.width||to.height!==from.height){to.width=from.width;to.height=from.height}
 const g=to.getContext('2d');g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(from,0,0);return g
}
function animate(t){
 frame=0
 const elapsed=now?min(t-now,100):16
 now=t
 if(playing){
  timer+=elapsed*Number($('speed').value)
  if(timer>=info()[2]*1000){
   timer=0
   if(step>=info()[0])stop()
   else advance(1)
  }
  if(!reduce.matches&&(scene===0||scene===1&&!S.res)){clock+=elapsed;dirty=true}
 }
 if(!canvas.clientWidth||!canvas.clientHeight){now=0;return}
 const still=reduce.matches,near=(a,b,e)=>abs(a-b)<e,glide=ms=>still?1:1-exp(-elapsed/ms)
 let turning=false
 for(const key of ['yaw','pitch','zoom','panX','panY']){
  if(view[key]===cam[key])continue
  view[key]=!view.settled||near(view[key],cam[key],.0006)?cam[key]:view[key]+(cam[key]-view[key])*glide(drag?38:130)
  turning=true
 }
 view.settled=true
 // Only the edge pairs of Signs are drawn a fraction at a time.
 const goal=step
 if(shown!==goal){shown=scene!==8||near(shown,goal,.004)?goal:shown+(goal-shown)*glide(210);dirty=true}
 // A moving view is drawn at standard resolution, and sharpened the moment it rests.
 const quick=turning||!!drag,painting=dirty||turning||soft&&!quick,ratio=min(quick?1.25:2.2,devicePixelRatio)
 soft=quick
 if(painting){
  if(morphing&&sheet.width){copy(fade<1?blend:sheet,earlier);fade=0;morphing=false}
  moving=quick
  cam.scale=paintScene(sheet,canvas.clientWidth,canvas.clientHeight,ratio,S,D,view,clock,shown)
  dirty=false
  // Light each slide's track as far as its knob.
  for(const e of root.querySelectorAll('input[type=range]'))e.style.setProperty('--at',(e.value-e.min)/(e.max-e.min||1))
  updateLegend()
  syncInspector()
 }
 const fading=fade<1
 if(fading){
  fade=still||earlier.width!==sheet.width||earlier.height!==sheet.height?1:min(1,fade+elapsed/320)
  if(fade<1){
   const g=copy(earlier,blend),m=fade*fade*(3-2*fade)
   g.globalCompositeOperation='copy';g.globalAlpha=1-m;g.drawImage(earlier,0,0)
   g.globalCompositeOperation='lighter';g.globalAlpha=m;g.drawImage(sheet,0,0)
   g.globalAlpha=1
  }
 }
 const picture=fade<1?blend:sheet
 // The soft shadows need only every second frame of a moving view.
 beat=quick&&!beat
 if((painting||fading)&&(!quick||beat))castScene(picture)
 let lit=false
 for(const [key,to,ms] of [['x',aim.x,190],['y',aim.y,190],['power',1,340]]){
  if(light[key]===to)continue
  light[key]=near(light[key],to,.0015)?to:light[key]+(to-light[key])*glide(ms);lit=true
 }
 if(painting||fading||lit)lightScene(canvas,ratio,picture,light,light.power)
 if(playing||turning||fading||lit||soft||shown!==goal||dirty)wake()
 else now=0
}
// The pointer carries the lamp. It goes back to its hook when the pointer leaves.
canvas.addEventListener('pointermove',e=>{
 if(reduce.matches)return
 const box=canvas.getBoundingClientRect()
 aim.x=clamp((e.clientX-box.left)/box.width,0,1);aim.y=clamp((e.clientY-box.top)/box.height,0,1);wake()
},options)
canvas.addEventListener('pointerleave',()=>{aim.x=rest.x;aim.y=rest.y;wake()},options)
document.fonts?.ready.then(()=>{if(!disposed)invalidate()})
// Mirror the drawing in text. Large point sets are searched on demand instead
// of creating a keyboard stop or DOM element per lattice point.
let cursor=0
function syncInspector(){
 if(!$('inspector').open)return
 const counts=scene===9&&S.cut?D.arrays[0].flat[S.cut-1].counts:null
 $('labels').textContent=(counts?'Both sides have sorted row counts '+counts.join(', ')+'. ':'')+drawingLabels.join('  ·  ')
 $('browse').hidden=!hits.length
 const search=$('find').value.trim().toLowerCase()
 const subset=search?hits.filter(h=>h.info.toLowerCase().includes(search)):hits
 cursor=mod(cursor,max(1,subset.length))
 const h=subset[cursor]
 $('point').textContent=h?(cursor+1)+' / '+subset.length+'   '+h.info:'No matching points'
 $('usePoint').hidden=!h?.action
 $('usePoint').onclick=h?.action??null
 for(const id of ['backPoint','nextPoint'])$(id).disabled=subset.length<2
}
$('inspector').ontoggle=()=>{if($('inspector').open){stop();syncInspector()}}
$('find').oninput=()=>{cursor=0;syncInspector()}
$('backPoint').onclick=()=>{cursor--;syncInspector()}
$('nextPoint').onclick=()=>{cursor++;syncInspector()}
const resize=new ResizeObserver(invalidate)
const intersection=new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(visible)invalidate()
 else halt()
})
document.addEventListener('visibilitychange',()=>document.hidden?halt():invalidate(),options)
$('info').onclose=invalidate
const params=new URLSearchParams(location.search)
start(exhibits.find(ex=>ex.id===params.get('plate'))||opening,params)
resize.observe(canvas)
intersection.observe(canvas)
root.querySelector('.ao-workspace').hidden=false
root.dataset.ready='yes'
function dispose(){
 disposed=true
 controller.abort()
 resize.disconnect()
 intersection.disconnect()
 halt()
 clearTimeout(toast.t)
 if($('info').open)$('info').close()
 for(const element of root.querySelectorAll('*')){
  for(const event of ['click','change','input','keydown','pointerdown','pointermove','pointerup','pointercancel','pointerleave','wheel','close','toggle']) {
   if(element['on'+event])element['on'+event]=null
  }
 }
 hits=[]
 ctx=null
 canvas.width=canvas.height=0
 for(const e of [sheet,earlier,blend,cast.warm,cast.cool,cast.glow,bench])if(e)e.width=e.height=0
 root.querySelector('.ao-workspace').hidden=true
 delete root.dataset.ready
}
 
// Responsive readings outside the canvas track the current partial measurement.
function measurement(){
 const {a,b,k,p}=S
 switch(scene){
  case 0:return D.n+' = '+facText(D.n)+' · '+D.nodes.filter(n=>n.r<=step).length+' of '+D.nodes.length+' divisors lit'
  case 1:
   if(S.res===1)return 'Ranks 2 and '+D.m.rank+' · same residues modulo '+D.m.Q
   if(S.res===2)return 'Index seen '+D.seen+' · remaining factor '+D.index/D.seen
   if(S.res===3)return (a+b)+' ≡ '+BigInt(a+b)%D.q+' mod '+pn(p,k)
   return 'At depth '+k+' the residues are '+BigInt(a)%D.q+' and '+BigInt(b)%D.q
  case 2:return 'Index '+D.idx+' · '+(S.visible===2?'overlap 1 / '+D.idx/gcd(D.idx,b-1):'x + '+(S.visible?b:'')+'y ≡ 0 mod '+D.idx)
  case 3:return 'j = '+step+' · log real size '+fmt(D.rate*(S.scale?1:step))+' · finite sum '+fmt(-D.rate*(S.scale?1:step))
  case 4:return S.flag?'Three branches · each has length D / 2':'s = '+S.u+' · t = '+S.v+' · intersection mass '+fmt(D.mu,5)
  case 5:
   if(!S.rot)return 'Depth '+k+' · image length '+D.gain.N+' · denominator '+pn(p,k)
   return step?'Denominators '+D.joint.map(m=>m.vectorDen).join(' and '):'Cosines '+D.joint.map(m=>m.dotNum+'/'+m.den).join(' and ')
  case 6:{
   const chosen=D.digits.slice(0,step)
   const shown=chosen.filter(q=>S.vel===2?q.live:q.i||q.j)
   const M=shown.reduce((v,q)=>v*q.p,1)
   return S.vel===2?'Radical so far '+chosen.reduce((v,q)=>v*q.p,1)+' · active '+M:'Index '+M+' · active primes '+(shown.map(q=>q.p).join(', ')||'none')
  }
  case 7:return S.read?D.profile.candidates.length+' candidates after '+S.count+' probes':'Orders '+D.orders.map(d=>d.order).join(' and ')+' · addition '+step
  case 8:return step+' of 3 edge pairs · '+(D.ok?'Euclidean':'no Euclidean realisation')+' · test '+fmt(D.delta,6)
  case 9:return D.deg+'° · gap '+D.delta.toPrecision(6)+' · '+(S.cut?'matched cut '+S.cut:'eight triples per side')
 }
}

// At phone widths the painted caption is too small for comfortable reading.
// Repeat the colour key and the mathematical interpretation in reflowable text.
function updateLegend(){
 const key=$('keyItems'),description=$('footnotes')
 const current=JSON.stringify(keyItems)
 if(key.dataset.items!==current){
  key.dataset.items=current
  key.replaceChildren(...keyItems.map(([label,colour])=>{
   const item=document.createElement('span')
   item.style.borderColor=colour
   item.textContent=label
   return item
  }))
 }
 const caption=footnotes.join(' ')
 if(description.textContent!==caption)description.textContent=caption
}
