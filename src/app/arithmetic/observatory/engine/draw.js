// Orthographic rendering on a calibrated plate. Layout positions are schematic.
//
// Two stages. paintScene draws the measurement on a clear sheet, exactly in the
// plate's coordinates. lightScene then hangs that sheet over a dark steel ground
// and lights it: a warm lamp (the visitor's pointer) and a fixed cool light each
// cast their own soft shadow of everything drawn, and bright lines glow a little.
// Moving the lamp repeats only the second stage, so it stays cheap.
const gold='#f8c77c',teal='#6ce4d2',ice='#ddeff2',muted='#90adb8',indigo='#a6afff',rose='#f38f82',ink='#07151c',faint='#415c65',white='#fff2d7';
const spectrum=[teal,gold,indigo,rose,'#9bdd8c','#e99cd2','#7abbff','#d4d785','#e3b998'];
let drawingLabels=[],footnotes=[],keyItems=[],collect=false;
let ctx, hits=[], smallScreen=false;
const face=(name,fallback)=>(getComputedStyle(root).getPropertyValue(name).trim()||fallback).replace(/\s+/g,' ');
const serif=face('--font-serif','Georgia,serif'),mono=face('--font-mono','Consolas,monospace'),sans=face('--font-sans','Arial,sans-serif');
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const tone=(c,k)=>{const to=k>0?255:0,f=abs(k);return 'rgb('+rgb(c).map(v=>round(v+(to-v)*f)).join(',')+')'};
const at=(x,y,r,t,h=r)=>[x+r*cos(t),y+h*sin(t)];
function line(x,y,X,Y,c=muted,w=1,alpha=1,dash=[]){ctx.beginPath();ctx.setLineDash(dash);ctx.moveTo(x,y);ctx.lineTo(X,Y);stroke(c,w,alpha);if(!moving&&w>=1.6&&alpha>.5)stroke('#fffaf0',w*.32,alpha*.62);ctx.setLineDash([])}
function stroke(c,w=1,alpha=1){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=alpha;ctx.stroke();ctx.globalAlpha=1}
function fill(c,alpha=1){ctx.fillStyle=c;ctx.globalAlpha=alpha;ctx.fill();ctx.globalAlpha=1}
function poly(pts,c,w=1,a=1,bg=null){ctx.beginPath();for(let i=0;i<pts.length;i++)ctx[i?'lineTo':'moveTo'](...pts[i]);if(bg)fill(bg);if(w){stroke(c,w,a);if(!moving&&w>=1.6&&a>.5)stroke('#fffaf0',w*.32,a*.6)}}
function disk(x,y,r,c,a=1){ctx.beginPath();ctx.arc(x,y,r,0,TAU);fill(c,a)}
function ring(x,y,r,c=gold,w=1,a=1,h=r,start=0,end=TAU){ctx.beginPath();ctx.ellipse(x,y,r,max(h,.1),0,start,end);stroke(c,w,a)}
// A bar or cell is a block of glass: rounded along its narrow side, with the lamp on its upper edge.
function rect(x,y,w,h,c,alpha=1){
 if(w<0){x+=w;w=-w}
 ctx.beginPath();ctx.rect(x,y,w,h);fill(c,alpha);
 if(alpha<.05||min(w,h)<4||w>700&&h>300)return;
 const wide=w>=h,g=wide?ctx.createLinearGradient(0,y,0,y+h):ctx.createLinearGradient(x,0,x+w,0),k=min(1,alpha+.25);
 g.addColorStop(0,'rgba(255,250,238,.34)');g.addColorStop(.28,'rgba(255,250,238,.10)');g.addColorStop(.62,'rgba(0,8,14,.06)');g.addColorStop(1,'rgba(0,8,14,.46)');
 fill(g,k);
 ctx.beginPath();ctx.moveTo(x+.5,y+.6);ctx.lineTo(x+w-.5,y+.6);stroke('#fff6e2',.9,.5*k);
 ctx.beginPath();ctx.moveTo(x+.5,y+h-.5);ctx.lineTo(x+w-.5,y+h-.5);stroke('#000',1,.4*k)
}
// Glows, beads and lenses are drawn once and stamped, so many of them cost little more than one.
const stamps=new Map();
// While a view is moving, glows and highlights along the lines are left out. They return when it rests.
let moving=false;
function stamp(key,size,draw){
 let e=stamps.get(key);
 if(!e){e=document.createElement('canvas');e.width=e.height=size;draw(e.getContext('2d',{willReadFrequently:true}),size/2);stamps.set(key,e)}
 return e
}
function haze(x,y,r,c,opacity=.2,H=r){
 const e=stamp('haze'+c,128,(g,R)=>{const q=g.createRadialGradient(R,R,0,R,R,R);q.addColorStop(0,c);q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,2*R,2*R)});
 ctx.globalAlpha=opacity;ctx.drawImage(e,x-r,y-H,2*r,2*H);ctx.globalAlpha=1
}
function txt(v,x,y,size=14,c=ice,font=mono,align='center',alpha=1,bold='',maxW=1200){
 if(collect)drawingLabels.push(String(v))
 ctx.fillStyle=c;ctx.font=bold+' '+(smallScreen&&size<19?size*1.22:size)+'px '+font;
 ctx.textAlign=align;ctx.textBaseline='middle';ctx.globalAlpha=alpha;ctx.fillText(v,x,y,maxW);ctx.globalAlpha=1
}
function tag(v,x,y,c=teal,size=13){txt(v,x,y,size,c,mono)}
function note(v,x,y,maxW=830){if(collect)footnotes.push(v);txt(v,x,y,17,'#bed0d6',sans,'center',1,'',maxW)}
const bead=c=>stamp('bead'+c,192,(g,half)=>{
 const R=half/2;
 const glow=g.createRadialGradient(R*2,R*2,R*.7,R*2,R*2,R*2),[u,v,w]=rgb(c);
 glow.addColorStop(0,'rgba('+u+','+v+','+w+',.42)');glow.addColorStop(.4,'rgba('+u+','+v+','+w+',.12)');glow.addColorStop(1,'rgba('+u+','+v+','+w+',0)');
 g.fillStyle=glow;g.fillRect(0,0,R*4,R*4);
 const body=g.createRadialGradient(R*1.66,R*1.55,R*.04,R*2,R*2,R*1.02);
 body.addColorStop(0,'#fffdf6');body.addColorStop(.2,tone(c,.62));body.addColorStop(.55,c);body.addColorStop(.86,tone(c,-.42));body.addColorStop(1,tone(c,-.12));
 g.fillStyle=body;g.beginPath();g.arc(R*2,R*2,R,0,TAU);g.fill()
});
function dot(x,y,r,c){ctx.drawImage(bead(c),x-r*2.1,y-r*2.1,r*4.2,r*4.2)}
function hit(x,y,r,info,action,w=0){hits.push({x,y,r,info,action,w})}
function ticks(x,y,w,h,n,offset=0,col=muted,al=.7){
 for(let i=0;i<n;i++){const j=TAU*i/n+offset,z=i%10===0?9:i%5===0?6:3;line(...at(x,y,w,j,h),...at(x,y,w+z,j,h*(w+z)/w),col,i%5===0?1.3:.8,al*(i%5===0?1:.5))}
}
// A turned brass ring, fifteen units wide, with its scale cut into it.
const brass=['#3b2814','#c99a58','#ffe9bd','#a9773a','#4a3218','#8f6631','#f3cf93','#7d5729','#2f2011','#a87a3f','#ffdfa6','#6b4a24','#3b2814'];
function metal(x,y,turn=0){
 if(!ctx.createConicGradient)return '#a87f4a';
 const g=ctx.createConicGradient(turn-2.2,x,y);brass.forEach((c,i)=>g.addColorStop(i/(brass.length-1),c));return g
}
function dial(x,y,r,h=r,n=120,rot=0){
 const R=r+15,q=h/r;
 ctx.save();ctx.translate(x,y);ctx.scale(1,q);
 ctx.beginPath();ctx.arc(0,0,r-1,0,TAU);
 const bowl=ctx.createRadialGradient(-r*.3,-r*.38,r*.1,0,0,r);bowl.addColorStop(0,'rgba(96,138,152,.17)');bowl.addColorStop(.7,'rgba(10,22,30,.30)');bowl.addColorStop(1,'rgba(2,7,11,.66)');fill(bowl);
 ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.arc(0,0,r,0,TAU,true);fill(metal(0,0),.94);
 ctx.beginPath();ctx.arc(0,0,R-1,0,TAU);stroke('#fff0cf',.9,.55);
 ctx.beginPath();ctx.arc(0,0,r+1,0,TAU);stroke('#1a0f05',1.6,.75);
 ctx.beginPath();ctx.arc(0,0,r-1.4,0,TAU);stroke('#ffe3ae',.8,.5);
 ctx.restore();
 for(let i=0;i<n;i++){const j=TAU*i/n+rot,z=i%10===0?11:i%5===0?8:4.5,w=r+2;
  ctx.beginPath();ctx.moveTo(...at(x,y,w,j,h*w/r));ctx.lineTo(...at(x,y,w+z,j,h*(w+z)/r));stroke('#1c1006',i%5===0?1.5:.9,i%5===0?.92:.62)}
}
// A sheet of glass seen from the side: one level of a stack.
function tray(x,y,R,ry,lit){
 ctx.save();ctx.translate(x,y);ctx.scale(1,ry/R);
 const g=ctx.createRadialGradient(-R*.35,-R*.5,R*.08,0,0,R);
 g.addColorStop(0,lit?'rgba(255,220,160,.17)':'rgba(150,220,230,.12)');g.addColorStop(.6,'rgba(70,130,145,.055)');g.addColorStop(1,'rgba(130,205,215,.13)');
 ctx.beginPath();ctx.arc(0,0,R,0,TAU);fill(g);ctx.restore();
 ctx.beginPath();ctx.ellipse(x,y+3.2,R,ry,0,.08,PI-.08);stroke('#0b2028',3.4,.85);
 ctx.beginPath();ctx.ellipse(x,y+4.6,R,ry,0,.1,PI-.1);stroke(lit?gold:'#5fa5ac',.9,.5);
 ctx.beginPath();ctx.ellipse(x,y,R,ry,0,0,TAU);stroke(lit?metal(x,y):'#8fc6cc',lit?1.9:1,lit?.95:.5)
}
// A square pane in a brass frame.
function slab(x,y,w,h){
 const g=ctx.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'rgba(120,180,195,.13)');g.addColorStop(.5,'rgba(20,48,60,.20)');g.addColorStop(1,'rgba(70,120,140,.10)');
 ctx.beginPath();ctx.rect(x,y,w,h);fill(g);
 const m=ctx.createLinearGradient(x,y,x+w,y+h);['#ffe9bd','#a9773a','#4a3218','#e3b26c','#7d5729','#2f2011'].forEach((c,i)=>m.addColorStop(i/5,c));
 ctx.beginPath();ctx.rect(x-7,y-7,w+14,h+14);stroke('#04080b',9,.8);ctx.beginPath();ctx.rect(x-7,y-7,w+14,h+14);stroke(m,6,.95);
 for(const [u,v] of [[x-7,y-7],[x+w+7,y-7],[x-7,y+h+7],[x+w+7,y+h+7]])dot(u,v,4.6,gold)
}
// The steel ground under the sheet. Drawn once for each size.
let bench=null;
function ground(cw,ch,ratio){
 if(bench&&bench.width===cw&&bench.height===ch)return bench;
 const e=bench=document.createElement('canvas'),g=e.getContext('2d');e.width=cw;e.height=ch;
 const base=g.createLinearGradient(0,0,cw*.2,ch);base.addColorStop(0,'#141d25');base.addColorStop(.55,'#0e161d');base.addColorStop(1,'#090e13');
 g.fillStyle=base;g.fillRect(0,0,cw,ch);
 const u=ratio,cx=cw/2,cy=ch*.48;
 // Turned steel: the faint rings a lathe leaves. The pattern repeats, so it has no meaning to read.
 g.lineWidth=u*.7;
 for(let r=9*u,i=0;r<Math.hypot(cx,cy)*1.1;r+=(2.2+(i*7%5)*.55)*u,i++){g.strokeStyle='rgba('+(i%2?'190,220,235,':'0,0,0,')+(i%2?.018+(i*13%7)*.0035:.09)+')';g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke()}
 const grid=(step,a)=>{for(let i=1;i*step<cw;i++){g.fillStyle='rgba(0,0,0,'+a*2.4+')';g.fillRect(round(i*step),0,u,ch);g.fillStyle='rgba(170,215,230,'+a+')';g.fillRect(round(i*step)+u,0,u,ch)}
  for(let i=1;i*step<ch;i++){g.fillStyle='rgba(0,0,0,'+a*2.4+')';g.fillRect(0,round(i*step),cw,u);g.fillStyle='rgba(170,215,230,'+a+')';g.fillRect(0,round(i*step)+u,cw,u)}};
 grid(cw/20,.045);
 const v=g.createRadialGradient(cx,cy,ch*.3,cx,cy,cw*.66);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=v;g.fillRect(0,0,cw,ch);
 return e
}
const rad=(i,n)=>i*TAU/n-PI/2;
function arrow(x,y,X,Y,c,w=1.2){line(x,y,X,Y,c,w);let a=Math.atan2(Y-y,X-x);poly([at(X,Y,9,a+2.75),[X,Y],at(X,Y,9,a-2.75)],c,w)}
// A numbered lens in a metal collar.
function lens(c,active){return stamp('lens'+c+active,232,(g,o)=>{
 const r=88,ring=(R,style,w,a=1)=>{g.globalAlpha=a;g.strokeStyle=style;g.lineWidth=w;g.beginPath();g.arc(o,o,R,0,TAU);g.stroke();g.globalAlpha=1};
 g.globalAlpha=.85;g.fillStyle='#05090c';g.beginPath();g.arc(o,o,r*1.085,0,TAU);g.fill();g.globalAlpha=1;
 // Pale lenses are cut darker, so the white numeral stays easy to read.
 const [u,v,w]=rgb(c),pale=clamp((u*.3+v*.59+w*.11-150)/90,0,1),q=g.createRadialGradient(o-r*.34,o-r*.5,r*.06,o,o,r);
 q.addColorStop(0,tone(c,(active?.42:.16)-.35*pale));q.addColorStop(.4,tone(c,(active?-.46:-.66)-.2*pale));q.addColorStop(1,tone(c,-.88));
 g.fillStyle=q;g.beginPath();g.arc(o,o,r,0,TAU);g.fill();
 const m=g.createLinearGradient(o-r*.7,o-r,o+r*.7,o+r);m.addColorStop(0,tone(c,.66));m.addColorStop(.42,c);m.addColorStop(.62,tone(c,-.58));m.addColorStop(1,tone(c,.1));
 ring(r,m,active?12.5:9.2);ring(r-11,'#000',4.6,.38);
 g.globalAlpha=active?.17:.10;g.fillStyle='#fff';g.beginPath();g.ellipse(o-r*.12,o-r*.5,r*.58,r*.3,-.25,0,TAU);g.fill()
})}
function badge(x,y,t,c,r=19,active=false,fs=16){
 if(active){haze(x,y,r*2.4,c,.34);ring(x,y,r+5.5,c,1.1,.6)}
 const w=r*116/88;ctx.drawImage(lens(c,active),x-w,y-w,2*w,2*w);
 txt(t,x,y+.5,fs,active?white:'#f1fafb',serif,'center',1,'600',r*1.72)
}
function legend(items,y=610){
 if(collect)keyItems=items
 let widths=items.map(t=>t[0].length*(smallScreen?10:8.65)+42),x=460-widths.reduce((a,b)=>a+b,0)/2;
 items.forEach(([t,c],i)=>{dot(x+12,y,4.6,c);txt(t,x+25,y,14,c,mono,'left');x+=widths[i]})
}
function paintScene(canvas,W,H,ratio,s,d,cam,time,progress,active=true){
 collect=active
 if(active){drawingLabels=[];footnotes=[];keyItems=[]}
 // The sheet is many small strokes on a small canvas: the processor draws it sooner than a busy graphics chip.
 ctx=canvas.getContext('2d',{willReadFrequently:true});let cw=round(W*ratio),ch=round(H*ratio);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cw,ch);
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.lineCap='round';ctx.lineJoin='round';hits=[];
 smallScreen=W<600;
 let scale=min(W/910,H/634)*cam.zoom;
 ctx.translate(W/2+cam.panX*W,H/2+cam.panY*H);ctx.scale(scale,scale);ctx.translate(-460,-320);
 const funcs=[drawFactors,drawResidues,drawImage,drawScale,drawFlags,drawReturn,drawMotion,drawMarks,drawSigns,drawTensor];
 funcs[s.scene](s,d,cam,time,progress);
 return scale
}
const rest={x:.30,y:.16};
// Quarter-size copies of the sheet: two shadows and the glow. Refreshed only when the sheet changes.
const cast={warm:null,cool:null,glow:null};
function castScene(scene){
 const w=max(1,round(scene.width/4)),h=max(1,round(scene.height/4));
 for(const [key,tint,soft] of [['glow',null,2.6],['warm','#010409',1.1],['cool','#0a0502',1.9]]){
  const e=cast[key]||(cast[key]=document.createElement('canvas'));if(e.width!==w||e.height!==h){e.width=w;e.height=h}
  const g=e.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);
  if('filter' in g)g.filter='blur('+soft+'px)';
  g.drawImage(scene,0,0,w,h);if('filter' in g)g.filter='none';
  if(tint){g.globalCompositeOperation='source-in';g.fillStyle=tint;g.fillRect(0,0,w,h)}
 }
}
function lightScene(canvas,ratio,scene,lamp=rest,power=1){
 const g=canvas.getContext('2d'),w=scene.width,h=scene.height;
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(ground(w,h,ratio),0,0);
 const x=w*lamp.x,y=h*lamp.y,pool=(px,py,r,stops)=>{const q=g.createRadialGradient(px,py,0,px,py,r);stops.forEach(([a,c])=>q.addColorStop(a,c));g.fillStyle=q;g.fillRect(0,0,w,h)};
 g.globalCompositeOperation='lighter';g.globalAlpha=power;
 pool(x,y,w*.72,[[0,'rgba(196,140,76,.42)'],[.3,'rgba(150,102,56,.22)'],[.7,'rgba(70,48,30,.07)'],[1,'rgba(0,0,0,0)']]);
 pool(w*.86,h*1.02,w*.62,[[0,'rgba(38,98,126,.44)'],[.5,'rgba(20,58,80,.18)'],[1,'rgba(0,0,0,0)']]);
 g.globalCompositeOperation='source-over';
 // The lamp stands close, so its shadow spreads away from it. The cool light is far off, so its shadow only slides.
 const k=.026;
 g.globalAlpha=.55*power;g.drawImage(cast.cool,-w*.013,-h*.024,w,h);
 g.globalAlpha=.74*power;g.drawImage(cast.warm,-x*k+w*.004,-y*k+h*.011,w*(1+k),h*(1+k));
 g.globalAlpha=power;g.drawImage(scene,0,0);
 g.globalCompositeOperation='lighter';g.globalAlpha=.36*power;g.drawImage(cast.glow,0,0,w,h);
 // The front glass catches the lamp.
 g.globalAlpha=power;const sheen=g.createLinearGradient(x-w*.5,0,x+w*.34,h);
 sheen.addColorStop(.30,'rgba(255,255,255,0)');sheen.addColorStop(.42,'rgba(255,244,222,.030)');sheen.addColorStop(.455,'rgba(255,244,222,.008)');sheen.addColorStop(.49,'rgba(255,244,222,.040)');sheen.addColorStop(.60,'rgba(255,255,255,0)');
 g.fillStyle=sheen;g.fillRect(0,0,w,h);
 g.globalCompositeOperation='source-over';g.globalAlpha=1
}
// The finished plate in one call, for saving a picture.
function render(canvas,W,H,ratio,s,d,cam,time,progress,active=true){
 const sheet=document.createElement('canvas'),kept={...cast},bank=bench;cast.warm=cast.cool=cast.glow=null;moving=false;
 paintScene(sheet,W,H,ratio,s,d,cam,time,progress,active);castScene(sheet);lightScene(canvas,ratio,sheet);
 Object.assign(cast,kept);bench=bank
}
