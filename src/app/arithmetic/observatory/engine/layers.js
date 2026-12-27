function drawFactors(s,d,cam,T,z){
 const {n,F,levels,nodes,edges,highest:h}=d,C=460,Y=301,depth=cam.pitch,spin=cam.yaw,
  maps={},dense=nodes.length>65,phase=mod(T*.00035,1),fv=F.map(x=>x[0]),
  total=max(1,h),spacing=min(119,450/total),lift=z;
 const orb=(r,len)=>{
  let rad=(len===1?(h===0?118:62):min(335,175+len*19))*(dense?.97:1);
  let y=Y+(h*.5-r)*spacing;
  return {rad,y,ry:min(spacing*.41,rad*.24)*depth}
 };
 if(s.metric&&h)for(let i=0;i<=4;i++){
   let y=Y+spacing*h*(.5-i/4);
   line(77,y,811,y,muted,.8,.41,[5,4]);txt(fmt(log(n)*i/4,2),862,y,13,muted,mono,'right')
 }
 // Rings only fix a layout within a rank. Edges are prime multiplications.
 for(let r=h;r>=0;r--){
  const level=levels[r],len=level.length,{rad:R,y,ry}=orb(r,len);
  if(!s.metric&&(h<=9||r%2===0)){
   haze(C,y,R*1.22,r===lift?gold:teal,r===lift?.12:.05,max(24,ry*1.35));
   tray(C,y,R*1.07,ry*1.07,r===lift);
   ring(C,y,R*.94,teal,.55,.22,ry*.94);
   if(h<=6){ticks(C,y,R+3,ry*(1+3/R),120,spin,muted,.53);ring(C,y,R*1.07+13,muted,.6,.22,(R*1.07+13)*ry/R)}
   if(!smallScreen||h<7)txt(s.metric?'Ω '+r:'Ω = '+r,850,y,13,muted,mono,'right')
  }
  level.forEach(({d:v},i)=>{
    let theta=spin+TAU*i/len+.16+(r%2)*.49;
    let x=C+(len===1?0:R*cos(theta)),yy=y+(len===1?0:ry*sin(theta));
    if(s.metric&&n>1)yy=Y+spacing*(h*.5-h*log(v)/log(n));
    maps[v]={x,y:yy,r,f:sin(theta)}
  })
 }
 if(!s.metric&&h<=7){
  line(C,Y+spacing*h/2+38,C,Y-spacing*h/2-39,muted,1,.35,[2,6]);
  for(let j=0;j<=h;j++)if(j%2===0)ring(C,Y+(h*.5-j)*spacing,7,muted,.8,.38,3)
 }
 const path=new Set([1]);let m=1;for(const [p,k] of F)for(let j=0;j<k;j++)path.add(m*=p);
 const plot=(e,accent)=>{
  const {from,to,p,r}=e,{x,y}=maps[from],{x:X,y:l}=maps[to],col=spectrum[fv.indexOf(p)],high=r<=lift;
  const tx=x+(X-x)*.1,ty=y+(l-y)*.47,ux=X+(x-X)*.1,uy=l+(y-l)*.42;
  ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(tx,ty,ux,uy,X,l);
  if(!dense&&high&&(!moving||accent)){stroke(col,accent?10:5,accent?.13:.05);stroke('#02080c',accent?5.2:3.4,.5)}
  stroke(col,accent?3.3:dense?1:1.9,high?(accent?1:dense?.35:.86):.11);
  if(!dense&&high&&!moving)stroke('#fffaf0',accent?1.1:.55,accent?.85:.5);
  if(high&&!dense){
    let t=mod(phase+p*.123,1),b=1-t,interp=(v,w,u,k)=>b*b*b*v+3*b*b*t*w+3*b*t*t*u+t*t*t*k;
    dot(interp(x,tx,ux,X),interp(y,ty,uy,l),accent?3.5:2,col)
  }
 };
 for(const e of edges)plot(e,false);
 for(const e of edges)if(path.has(e.from)&&path.has(e.to))plot(e,true);
 nodes.slice().sort((a,b)=>maps[a.d].f-maps[b.d].f).forEach(({d:v,r})=>{
  let {x,y}=maps[v],sel=path.has(v),active=r<=lift;
  let big=(v===n||v===1),radius=big?min(32,spacing*.35):dense?5:min(22,spacing*.23)+String(v).length*1.1;
  ctx.globalAlpha=1;
  const color=sel?gold:teal;
  if(active&&(!dense||sel||big))badge(x,y,v,color,radius,sel,big?24:19);
  else if(active)disk(x,y,radius,color,.7);
  else {disk(x,y,radius,ink);ring(x,y,radius,muted,1,.4)}
  hit(x,y,radius+2,v+' = '+facText(v)+'\n'+(v===n?'Top of the interval':'Inspect '+v+' as A'),()=>chooseA(v))
 });
 if(!h)note('The unit has no prime factors.',C,415);
 let labels=F.map(([p],i)=>['× '+p,spectrum[i]]);
 if(labels.length)legend(labels,588);
 note(h?'Lit route  ·  multiply in ascending prime order':'The interval contains only 1.',460,619)
}
function drawResidues(s,d,cam,T,z){
 const {p,a,b,k}=s;
 if(s.res===3)return drawAddition(s,d,cam,T,z);
 if(s.res===2)return drawTower(s,d,cam,T,z);
 if(s.res){
   const {X,Y,Q,t,norm,bound,rank}=d.m;
   [X,Y].forEach((vals,j)=>{
    let C=244+j*432;tag(j?'LIFT   /   RANK '+rank:'SMALL MATRIX   /   RANK 2',C,68,j?teal:gold,16);
    vals.forEach((x,i)=>{
     let col=i%3,row=floor(i/3),u=C+(col-1)*125,v=230+(row-1)*88,rem=mod(x,Q);
     rect(u-59,v-39,118,78,rem?teal:muted,rem?.13:.04);txt(x,u,v-8,18,rem?white:ice,mono,'center',1,'',107);
     txt('≡ '+rem,u,v+19,14,teal)
    });
   });
   txt('≡',460,224,37,gold,serif);
   note('t = '+t+'     ·     Q = t² = '+Q+'     ·     residues in turquoise',460,406);
   tag('RANK RETAINED',460,453,gold);
   rect(146,510,628,10,faint);rect(146,510,628*rank/2,10,teal);
   line(146+628*bound,493,146+628*bound,535,gold,3);txt('floor  '+fmt(bound),146+628*bound,560,16,gold);
   txt(rank===2?'1':'½',146+628*rank/2,484,22,ice,serif);
   return
 }
 const L=k+1,stretch=min(106,476/k),base=312+stretch*k/2;
 const coord=(j,left)=>{let paired=j<=d.equal;let y=base-stretch*j,x=paired?460:460+(left?-1:1)*(100+86*j/k);return [x,y]};
 for(let j=0;j<L;j++){
   let y=base-stretch*j;line(95,y,838,y,muted,.6,.24,[4,5]);
   txt(j?'mod '+pn(p,j):'mod 1',30,y,14,muted,mono,'left','1','',113);
   if(j===0||j<=d.equal)tray(460,y,172,min(23,stretch*.39),j===d.equal);
   else for(const side of [-1,1])tray(coord(j,side<0)[0],y,76,min(15,stretch*.27),j===k)
 }
 for(let j=1;j<=k;j++){
  let together=j<=d.equal;
  for(let left of (together?[true]:[true,false])){
   let [x,y]=coord(j-1,left),[X,Y]=coord(j,left),c=together?ice:left?gold:teal;
   if(left||j-1>d.equal){
    let size=min(p-(j-1<=d.equal&&j>d.equal?2:1),10),rad=135;
    for(let u=0;u<size;u++){
     let tip=x+rad*(size===1?(x>460||x===460&&j%2?-0.6:0.6):u/(size-1)*2-1);
     if(abs(tip-X)<25)tip=X+(u%2?-1:1)*34;
     line(x,y,tip,Y,muted,.7,.21);ring(tip,Y,2,muted,1,.45)
    }
   }
   line(x,y,X,Y,c,11,.1);line(x,y,X,Y,'#02080c',5.6,.5);line(x,y,X,Y,c,3.2,.96);
   let t=mod(T*.00044,1);dot(x+(X-x)*t,y+(Y-y)*t,4,c)
  }
 }
 for(let j=0;j<=k;j++)for(let left of j<=d.equal?[true]:[true,false]){
  let [x,y]=coord(j,left),v=Number(BigInt(left?a:b)%(BigInt(p)**BigInt(j))),c=j<=d.equal?ice:left?gold:teal;
  let r=min(stretch*.32,25);
  badge(x,y,v,c,r,j===k,20);
  if(j===k)txt(j<=d.equal?'A & B':left?'A':'B',x,y-r-21,17,c);
  hit(x,y,r+4,'Depth '+j+'  ·  residue '+v)
 }
 note('Two selected paths  ·  fine rays suggest other lifts, up to 10 per node',460,611)
}
function drawImage(s,d,cam,T,z){
 const {a,b}=s,idx=d.idx,c=s.visible?b:1;
 let w=cam.yaw*.45,n=clamp(a+3,8,20),r=238/n,vert=clamp(cam.pitch*.90,.36,1.03),O=[460,305];
 const xy=(x,y)=>[O[0]+(x*cos(w)-y*sin(w))*r,O[1]+(x*sin(w)+y*cos(w))*r*vert];
 let cr=268;haze(...O,cr*1.7,teal,.065,cr*vert*1.7);
 dial(...O,cr,cr*vert,144,w);
 for(let j=-n;j<=n;j++){
   let l=sqrt(n*n-j*j);
   for(let v of [true,false])line(...xy(v?j:-l,v?-l:j),...xy(v?j:l,v?l:j),muted,j===0?1.3:.55,j===0?.5:.24)
 }
 for(let [x,y,l] of [[n+4,0,'x'],[0,-n-4,'y']]){
   let [u,v]=xy(x,y);txt(l,u,clamp(v,24,557),20,ice,serif)
 }
 // Points oriented upward for positive y.
 let lineset=new Map();
 for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){
   if(i*i+j*j>n*n)continue;
   let [x,y]=xy(i,-j),A=mod(i+j,idx)===0,B=mod(i+b*j,idx)===0,ok=s.visible?B:A,other=s.visible===2&&A;
   let col=ok?(other?white:s.visible?teal:gold):other?gold:muted;
   if(ok||other){
    if(idx>1)dot(x,y,r*.21,col);else disk(x,y,r*.135,col,.8);
    if(idx>1&&(s.visible!==2||B)){let g=i+c*j;if(!lineset.has(g))lineset.set(g,[]);lineset.get(g).push([x,y])}
   }else disk(x,y,r*.092,muted,.51);
   hit(x,y,r*.42,'('+i+', '+j+')   mod '+idx+'\nx + y   ≡ '+mod(i+j,idx)+'\nx + By  ≡ '+mod(i+b*j,idx))
 }
 for(let l of lineset.values())if(l.length>1)line(...l[0],...l[l.length-1],s.visible?teal:gold,1.35,.58);
 tag('INDEX  '+idx,112,71,gold,17);
 tag('B = '+b,817,71,teal,17);
 legend(s.visible===2?[['x + y',gold],['x + By',teal],['both',white],['neither',muted]]:[[s.visible?'x + By ≡ 0':'x + y ≡ 0',s.visible?teal:gold],['outside the image',muted]],586);
 note('Integer disk of radius '+n+'   ·   congruences modulo '+idx,460,619)
}
function drawScale(s,d,cam,T,z){
 let t=s.scale===1?1:z,x=d.x,y=d.y,entries=[...d.terms.map(([p,k])=>[p,-k*log(p)*t]),['∞',d.rate*t]],n=entries.length;
 let maxV=max(.1,...entries.map(a=>abs(a[1]))),w=min(135,724/n);
 tag('LOG ABSOLUTE VALUES    /    j = '+z,460,54,teal,15);
 haze(460,300,430,gold,.10,70);
 for(let j of [1,-1])for(let f of [.5,1]){
   let g=300-j*f*180;line(79,g,853,g,muted,.6,.28,[3,5]);txt(fmt(maxV*f*j,maxV<.2?2:1),66,g,13,muted,mono,'right')
 }
 entries.forEach(([p,k],i)=>{
  let u=460+w*(i-(n-1)/2),v=300-k/maxV*180,c=p==='∞'?white:k>0?teal:gold;
  // Each bar is a glass column lit from the left, filled from the beam to its value.
  const half=w*.28,low=min(v,300),tall=abs(300-v),grad=ctx.createLinearGradient(u-half,0,u+half,0);
  [[0,.34],[.16,.95],[.3,.7],[.62,.42],[.86,.62],[1,.2]].forEach(([t,a])=>grad.addColorStop(t,c+round(a*255).toString(16).padStart(2,'0')));
  ctx.beginPath();ctx.rect(u-half,low,2*half,tall);fill(grad,.86);
  const fall=ctx.createLinearGradient(0,v,0,300);fall.addColorStop(0,'rgba(3,9,14,0)');fall.addColorStop(1,'rgba(3,9,14,.68)');ctx.beginPath();ctx.rect(u-half,low,2*half,tall);fill(fall);
  if(tall>1){ctx.beginPath();ctx.ellipse(u,v,half,min(7,half*.2),0,0,TAU);fill(tone(c,.28),.92);stroke(tone(c,.7),1.1,.95)}
  txt((k>0?'+':'')+fmt(k,2),u,v+(k>0?-20:20),15,c,mono,'center',1,'',w-3);
  badge(u,530,p,c,20,p==='∞',18);hit(u,530,24,'Place '+p+'\nlog |xⱼ| = '+fmt(k,6))
 });
 {
  // The beam: turned brass with a lit upper edge, in front of the columns it carries.
  const bar=ctx.createLinearGradient(0,295,0,305);bar.addColorStop(0,'#fff0cb');bar.addColorStop(.2,'#d8a761');bar.addColorStop(.6,'#8a6230');bar.addColorStop(1,'#2f2011');
  ctx.beginPath();ctx.rect(62,295.5,796,9);fill(bar);
  for(const u of [62,858])dot(u,300,9,gold);
  for(let i=0;i<=60;i++)line(74+i*12.88,297,74+i*12.88,i%5?299.5:302.5,'#1c1006',.8,.7)
 }
 note('Finite places and the real place balance exactly. Bar heights are rounded.',460,600)
}
let relief=null;
function drawFlags(s,d,cam,T,z){
 if(s.flag){
   const r=168,pts=seq(3,i=>at(460,308,r,rad(i,3)+cam.yaw)),names=['First bit','Second bit','XOR'];
   haze(460,308,250,teal,.10);dial(460,308,r+46,r+46,120,cam.yaw);poly([...pts,pts[0]],muted,1,.48);
   for(let i=0;i<3;i++){
     let [x,y]=pts[i];line(460,308,x,y,'#02080c',7,.5);line(460,308,x,y,teal,4);dot(x,y,11,gold);
     let f=(x-460)/r,g=(y-308)/r;
     txt(names[i],x+f*68,y+g*42,22,white,serif);
     tag('D / 2',(460+x)/2+20*g,(308+y)/2-20*f,teal)
   }
   badge(460,308,'M',teal,21,true);
   tag('THREE FLAGS   /   D = √(2 log 2)',460,42);
   note('Read lengths along the turquoise branches. Each outer pair is distance D.',460,566);
   note('The straight triangle would place its edge midpoint √3 D / 2 from the third flag.',460,601);
   return
 }
 const yaw=cam.yaw-.65,ang=clamp(cam.pitch*.38,.15,.57),a=sin(ang),b=cos(ang),sd=sqrt(log(2)),bound=3.55;
 function project(x,y,h){return[460+(x*cos(yaw)-y*sin(yaw))*72,363+72*a*(x*sin(yaw)+y*cos(yaw))-h*288*b]}
 const f=(x,y)=>exp(-(x*x+y*y)/2);
 for(let i=-3;i<=3;i++){
  line(...project(-bound,i,0),...project(bound,i,0),muted,.65,.4);
  line(...project(i,-bound,0),...project(i,bound,0),muted,.65,.4)
 }
 const u=s.u/sd,v=s.v/sd,cy=cos(yaw),sy=sin(yaw);
 // The surface itself changes only with the cuts. Turning it just projects it again.
 if(!relief||relief.u!==u||relief.v!==v||relief.bound!==bound){
  const g=41,h=bound*2/g,axis=seq(g+1,i=>i*h-bound),xx=[...axis,u].sort((a,b)=>a-b),yy=[...axis,v].sort((a,b)=>a-b),tiles=[];
  for(let i=0;i<xx.length-1;i++)for(let j=0;j<yy.length-1;j++){
   const x=xx[i],y=yy[j],X=xx[i+1],Y=yy[j+1],val=f((x+X)/2,(y+Y)/2);
   tiles.push({x,y,X,Y,a:f(x,y),b:f(X,y),c:f(X,Y),d:f(x,Y),val,sel:x>=u&&y>=v,nx:(x+X)/2*val*1.35,ny:(y+Y)/2*val*1.35,z:0})
  }
  relief={u,v,bound,tiles}
 }
 const tiles=relief.tiles,paint=(h,s,l)=>'hsl('+h+' '+s+'% '+round(l*2)/2+'%)';
 for(const t of tiles)t.z=t.x*sy+t.y*cy;
 tiles.sort((l,r)=>l.z-r.z);
 // The lamp stands to the upper left of the reader: slopes that face it are brighter.
 const lx=-.66*cy+.1*sy,ly=.66*sy+.1*cy,ka=72*a,kb=288*b,quad=[0,0,0,0,0,0,0,0];
 const place=({x,y,X,Y,a:p,b:q,c:r,d:w})=>{
  quad[0]=460+(x*cy-y*sy)*72;quad[1]=363+ka*(x*sy+y*cy)-p*kb;
  quad[2]=460+(X*cy-y*sy)*72;quad[3]=363+ka*(X*sy+y*cy)-q*kb;
  quad[4]=460+(X*cy-Y*sy)*72;quad[5]=363+ka*(X*sy+Y*cy)-r*kb;
  quad[6]=460+(x*cy-Y*sy)*72;quad[7]=363+ka*(x*sy+Y*cy)-w*kb
 };
 // Two fills: the tile in its line colour, then its face a hair smaller.
 const trace=k=>{
  const mx=(quad[0]+quad[4])/2,my=(quad[1]+quad[5])/2;
  for(let n=0;n<8;n+=2){const dx=quad[n]-mx,dy=quad[n+1]-my,z=1-(k?.42:-.35)/(sqrt(dx*dx+dy*dy)||1);if(n)ctx.lineTo(mx+dx*z,my+dy*z);else ctx.moveTo(mx+dx*z,my+dy*z)}
 };
 const ink=({val,sel,nx,ny},k)=>{
  const shade=clamp((nx*lx+ny*ly+.74)/sqrt(1+nx*nx+ny*ny),0,1);
  return k?(sel?paint(35,62,5+(16+30*val)*(.35+1.25*shade)):paint(192,50,3+(11+17*val)*(.35+1.3*shade))):sel?paint(37,62,26+34*shade*(.5+val)):paint(186,46,17+30*shade*(.45+val))
 };
 for(const t of tiles){place(t);for(let k=0;k<2;k++){ctx.fillStyle=ink(t,k);ctx.beginPath();trace(k);ctx.fill()}}
 for(let [isU,col] of [[true,gold],[false,white]]){
  let atU=t=>isU?[u,t]:[t,v];
  poly(seq(140,i=>{let [x,y]=atU(-bound+2*bound*i/139);return project(x,y,f(x,y))}),col,1.8,.93);
  let [x,y]=project(...atU(bound),0);txt(isU?'s':'t',x+9,y+14,24,col,serif)
 }
 dot(...project(u,v,f(u,v)),5,white);tag('INTERSECTION MASS    '+fmt(d.mu,5),460,44,gold,16);
 legend([['joint density',teal],['both cuts pass',gold]],584);note('Independent binary flags  ·  grid spans ±3.55 standard deviations',460,616)
}
// VI, section 1. Count a local length for each diagonal axis.
function tower(s){
 const raw=s.block?[s.a,s.b]:[s.a],rank=raw.length,axes=s.block===2?[1,1]:raw;
 const ps=Array.from(new Set(raw.flatMap(x=>factors(x).map(v=>v[0])))).sort((a,b)=>a-b);
 if(!ps.length)ps.push(2,3);
 const bars=ps.map(p=>({p,ex:axes.map(n=>val(n,p))})),index=axes.reduce((a,b)=>a*b,1);
 const seen=bars.reduce((r,{p,ex})=>r*p**ex.reduce((u,e)=>u+min(s.k,e),0),1);
 return {rank,bars,index,seen,raw}
}
function drawTower(s,d,cam,T,z){
 const {bars,seen,index,rank,raw}=d,C=460,N=bars.length,span=min(230,720/N),step=min(46,(span-16)/rank),ceilK=max(5,z,...bars.flatMap(t=>t.ex)),h=358/ceilK,y0=458;
 tag(s.block===2?'SATURATED PLANE':rank===1?'SCALAR IMAGE     '+s.a+'Z':'DIAGONAL IMAGE     '+s.a+'Z  ×  '+s.b+'Z',C,37,gold,17);
 const top=y0-z*h;
 for(let j=1;j<=ceilK;j++){
   let y=y0-h*(j-.5);
   txt(j,55,y,14,j>z?muted:gold);
   line(78,y,850,y,muted,.55,.26,[3,6])
 }
 bars.forEach(({p,ex},l)=>{
   let x=C+(l-(N-1)/2)*span;
   ex.forEach((e,i)=>{
    const color=i===0?gold:teal,u=x+(i-(rank-1)/2)*step,w=step*.86;
    for(let j=1;j<=ceilK;j++){
     let y=y0-(j-.5)*h,miss=j<=e;
     rect(u-w/2,y-h*.438,w,.876*h,ink);
     rect(u-w/2,y-h*.438,w,.876*h,miss?color:muted,miss?j<=z?.78:.16:.065);
     if(miss){line(u-w/2,y-.437*h,u+w/2,y-.437*h,color,1.6,j<=z?.85:.38);if(w>=23)txt(j<=z?'×'+p:'?',u,y,15,j<=z?ink:color,mono,'center',1,'',w-4)}
     hit(u,y,min(w,h)*.52,'Axis '+(i+1)+' at '+p+' · depth '+j+'\n'+(miss?j<=z?'A factor '+p+' is missing.':'A missing factor beyond the cut.':'No extra loss at this depth.'))
    }
   });
   tag('p = '+p,x,485,ice,14);
   txt(ex.map(e=>min(z,e)).join(' + '),x,510,15,teal);
 });
 line(78,top,847,top,gold,1.8,.9);dot(847,top,4,gold);
 legend(rank===1?[['A',gold],['faint = beyond depth',muted]]:[['A',gold],['B',teal],['faint = beyond depth',muted]],562);
 note('Index seen   '+seen+'     ×     remaining factor   '+index/seen+'     =     full index   '+index,C,604)
}
// School addition in Z/p^k, from low places on the right. Never convert
// the whole modulus to a Number. The two inputs and the carries are small.
function carries(a,b,p,k){
 const rows=[];let c=0,A=a,B=b;
 for(let i=0;i<k;i++){
   const x=A%p,y=B%p,u=x+y+c;
   rows.push({x,y,incoming:c,z:u%p,out:floor(u/p)});
   c=floor(u/p);A=floor(A/p);B=floor(B/p)
 }
 return rows
}
function drawAddition(s,d,cam,T,z){
 let {a,b,p,k}=s,rows=carries(a,b,p,k),spacing=min(118,714/max(1,k)),r=min(29,spacing*.35);
 tag('BASE '+p+'    /    '+k+' DIGITS    /    LOW PLACE AT RIGHT',460,47,teal,16);
 tag('A',54,200,gold,20);tag('B',54,286,teal,20);
 tag('+',54,344,ice,22);tag('SUM',54,435,white,17);
 const axis=i=>470+spacing*((k-1)/2-i);
 if(k===0){txt('No digits visible modulo 1',460,286,29,muted,serif)}
 line(88,382,856,382,muted,1.5,.7);
 rows.forEach(({x,y,z,incoming,out},i)=>{
   let X=axis(i);
   rect(X-r-5,121,2*r+10,359,i%2===0?teal:gold,.033);
   txt(pn(p,i),X,97,15,muted,mono,'center',1,'',spacing-4);
   if(incoming)txt('+1',X,346,17,rose);
   badge(X,200,x,gold,r,false,22);badge(X,286,y,teal,r,false,22);
   badge(X,435,z,z?white:muted,r,z!==0&&i===val(a+b,p),23);
   if(out){let end=i+1<k?axis(i+1)+18:X-43;arrow(X-6,346,end,346,rose,2);
    if(i+1===k)txt('1',end-10,346,14,rose)}
   hit(X,435,r+5,x+' + '+y+' + '+incoming+' = '+z+' + '+out+' × '+p);
 });
 const modsum=(BigInt(a)+BigInt(b))%d.q;
 txt(a+' + '+b+' ≡ '+modsum+'   (mod '+pn(p,k)+')',460,526,30,white,serif);
 legend([['A',gold],['B',teal],['carry to the left',rose],['sum digit',white]],577);
 note('The first nonzero digit from the right gives the exact valuation once it is visible.',460,618)
}
