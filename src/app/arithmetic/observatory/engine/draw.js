// Orthographic rendering on a calibrated plate. Layout positions are schematic.
const gold='#f8c77c',teal='#6ce4d2',ice='#ddeff2',muted='#90adb8',indigo='#a6afff',rose='#f38f82',ink='#07151c',faint='#415c65',white='#fff2d7';
const spectrum=[teal,gold,indigo,rose,'#9bdd8c','#e99cd2','#7abbff','#d4d785','#e3b998'];
let drawingLabels=[],footnotes=[],keyItems=[],collect=false;
let ctx, hits=[], smallScreen=false;
const serif='Georgia,"Times New Roman",serif',mono='Consolas,"Liberation Mono","DejaVu Sans Mono",monospace',sans='Arial,sans-serif';
const at=(x,y,r,t,h=r)=>[x+r*cos(t),y+h*sin(t)];
function line(x,y,X,Y,c=muted,w=1,alpha=1,dash=[]){ctx.beginPath();ctx.setLineDash(dash);ctx.moveTo(x,y);ctx.lineTo(X,Y);stroke(c,w,alpha);ctx.setLineDash([])}
function stroke(c,w=1,alpha=1){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=alpha;ctx.stroke();ctx.globalAlpha=1}
function fill(c,alpha=1){ctx.fillStyle=c;ctx.globalAlpha=alpha;ctx.fill();ctx.globalAlpha=1}
function poly(pts,c,w=1,a=1,bg=null){ctx.beginPath();for(let i=0;i<pts.length;i++)ctx[i?'lineTo':'moveTo'](...pts[i]);if(bg)fill(bg);if(w)stroke(c,w,a)}
function disk(x,y,r,c,a=1){ctx.beginPath();ctx.arc(x,y,r,0,TAU);fill(c,a)}
function ring(x,y,r,c=gold,w=1,a=1,h=r,start=0,end=TAU){ctx.beginPath();ctx.ellipse(x,y,r,max(h,.1),0,start,end);stroke(c,w,a)}
function rect(x,y,w,h,c,alpha=1){ctx.beginPath();ctx.rect(x,y,w,h);fill(c,alpha)}
function haze(x,y,r,c,opacity=.2,H=r){
 ctx.save();ctx.translate(x,y);ctx.scale(1,H/r);const g=ctx.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,c);g.addColorStop(1,c+'00');disk(0,0,r,g,opacity);ctx.restore()
}
function txt(v,x,y,size=14,c=ice,font=mono,align='center',alpha=1,bold='',maxW=1200){
 if(collect)drawingLabels.push(String(v))
 ctx.fillStyle=c;ctx.font=bold+' '+(smallScreen&&size<19?size*1.22:size)+'px '+font;
 ctx.textAlign=align;ctx.textBaseline='middle';ctx.globalAlpha=alpha;ctx.fillText(v,x,y,maxW);ctx.globalAlpha=1
}
function tag(v,x,y,c=teal,size=13){txt(v,x,y,size,c,mono)}
function note(v,x,y,maxW=830){if(collect)footnotes.push(v);txt(v,x,y,17,'#bed0d6',sans,'center',1,'',maxW)}
function dot(x,y,r,c){haze(x,y,4*r,c,.27);disk(x,y,r,c);disk(x-r*.14,y-r*.17,r*.48,white,.85)}
function hit(x,y,r,info,action,w=0){hits.push({x,y,r,info,action,w})}
function ticks(x,y,w,h,n,offset=0,col=muted,al=.7){
 for(let i=0;i<n;i++){const j=TAU*i/n+offset,z=i%10===0?9:i%5===0?6:3;line(...at(x,y,w,j,h),...at(x,y,w+z,j,h*(w+z)/w),col,i%5===0?1.3:.8,al*(i%5===0?1:.5))}
}
function dial(x,y,r,h=r,n=120,rot=0){
 ring(x,y,r,muted,1,.4,h);ring(x,y,r+15,muted,.7,.35,h*(r+15)/r);
 ticks(x,y,r+2,(r+2)*h/r,n,rot)
}
function back(W,H){
 let g=ctx.createRadialGradient(W*.52,H*.48,5,W*.52,H*.48,max(W,H)*.61);
 g.addColorStop(0,'#122e38');g.addColorStop(.56,'#0a1b23');g.addColorStop(1,'#050e13');
 rect(0,0,W,H,g);
 for(let i=1;i<19;i++){let a=W*i/19;line(a,0,a,H,'#305367',.6,.14)}
 for(let j=1;j<13;j++)line(0,H*j/13,W,H*j/13,'#305367',.6,.14);
}
const rad=(i,n)=>i*TAU/n-PI/2;
function arrow(x,y,X,Y,c,w=1.2){line(x,y,X,Y,c,w);let a=Math.atan2(Y-y,X-x);poly([at(X,Y,9,a+2.75),[X,Y],at(X,Y,9,a-2.75)],c,w)}
function badge(x,y,t,c,r=19,active=false,fs=16){
 if(active){haze(x,y,r*2.3,c,.36);ring(x,y,r+5,c,1,.6)}
 disk(x,y,r,ink);const g=ctx.createRadialGradient(x-r*.25,y-r*.54,r*.1,x,y,r);g.addColorStop(0,c+(active?'77':'38'));g.addColorStop(1,c+'0a');disk(x,y,r,g);
 ring(x,y,r,c,active?1.9:1.3,.88);ring(x,y,r-3,c,1,.16);
 txt(t,x,y+.5,fs,active?white:ice,serif,'center',1,'',r*1.72)
}
function legend(items,y=610){
 if(collect)keyItems=items
 let widths=items.map(t=>t[0].length*(smallScreen?10:8.65)+42),x=460-widths.reduce((a,b)=>a+b,0)/2;
 items.forEach(([t,c],i)=>{disk(x+12,y,4,c);txt(t,x+25,y,14,c,mono,'left');x+=widths[i]})
}
function render(canvas,W,H,ratio,s,d,cam,time,progress,active=true){
 collect=active
 if(active){drawingLabels=[];footnotes=[];keyItems=[]}
 ctx=canvas.getContext('2d');let cw=round(W*ratio),ch=round(H*ratio);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.lineCap='round';ctx.lineJoin='round';hits=[];
 smallScreen=W<600;back(W,H);
 let scale=min(W/910,H/634)*cam.zoom;
 ctx.translate(W/2+cam.panX*W,H/2+cam.panY*H);ctx.scale(scale,scale);ctx.translate(-460,-320);
 const funcs=[drawFactors,drawResidues,drawImage,drawScale,drawFlags,drawReturn,drawMotion,drawMarks,drawSigns,drawTensor];
 funcs[s.scene](s,d,cam,time,progress);
 if(active)cam.scale=scale;
}
