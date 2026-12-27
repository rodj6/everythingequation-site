function drawReturn(s,d,cam,T,z){
 const {p,k,a,b}=s;
 if(s.rot){
  const [l,r]=d.joint,wd=181;
  const same=l.dotNum===r.dotNum&&l.den===r.den;
  for(let j=0;j<2;j++){
    const c=j?teal:gold,m=d.joint[j],x=j?680:240,y=268,angle=Math.acos(+m.dotNum/+m.den);
    haze(x,y,225,c,.09);dial(x,y,wd,wd,120,0);ring(x,y,wd*.72,c,.5,.3);
    const start=[x,y-wd],end=at(x,y,wd,angle-PI/2);
    line(x,y,...start,ice,1,.65);line(x,y,...end,c,1,.8);line(...start,...end,c,2.1);
    ring(x,y,54,c,2,.8,54,-PI/2,-PI/2+angle);
    dot(...start,5,ice);dot(...end,8,c);
    tag('m = '+m.m,x,36,c,19);
    txt(m.dotNum+' / '+m.den,x,y+46,27,c,serif);
    tag('projection onto start',x,y+74,muted,13);
    if(!z){tag('OBSERVE THE ANGLE',x,516,muted,15);continue}
    txt('denominator  '+m.vectorDen,x,506,18,c);
    txt('height gain  '+fmt(m.unitGain),x,537,15,ice)
  }
  note(!z?'Advance one step to reveal the integral measurements.':same?(a===b?'Same input, same projection.':'Equal projected angle. The integral denominators differ.'):'Two separate plane drawings compare the angle to the starting vector.',460,596);return
 }
 const X=292,Y=303,R=209,rot=cam.yaw-PI/2,f=d.frame;
 for(let i=1;i<=4;i++){ring(X,Y,R*i/4,teal,1,.19);line(...at(X,Y,R,rot+i*PI/2),...at(X,Y,R,rot+(i+2)*PI/2),teal,.6,.23)}
 dial(X,Y,R,R,180,rot);haze(X,Y,R*1.3,teal,.08);
 let last;
 for(let i=0;i<=k;i++){
  let t=rot+i*f.theta,u=at(X,Y,R,t);
  if(last){
   line(...last,...u,'#02080c',i===k?5.5:3,.42);line(...last,...u,i===k?gold:teal, i===k?3.2:1.6,i===k?.97:.66);
   if(i===k)ring(X,Y,R-15,gold,2.6,.6,R-15,t-f.theta,t)
  }
  last=u
 }
 for(let i=0;i<=k;i++){
   let t=rot+i*f.theta,u=at(X,Y,R,t);
   if(i===k||i===0)badge(...u,i,i===k?gold:ice,15,i===k,16);
   else dot(...u,4,teal);
   hit(...u,12,'step '+i+'  ·  denominator '+pn(p,i),()=>setDepth(i))
 }
 tag('U'+String(p).split('').map(x=>'₀₁₂₃₄₅₆₇₈₉'[x]).join('')+'   /   REAL ORBIT',X,34,gold,14);
 tag('FIVE COORDINATES',715,84,muted,15);
 for(let i=0;i<5;i++){
   let y=133+i*41,v=f.v[i],col=v<0?rose:teal;
   txt('v'+'₁₂₃₄₅'[i],581,y,16,muted);line(615,y,772,y,faint,1,.5);rect(695,y-6,77*v,12,col,.84);
   line(695,y-10,695,y+10,muted,.8);txt(fmt(v,4),866,y,15,ice,mono,'right')
 }
 tag('IMAGE LENGTH  /  DEPTH',716,363,muted,14);
 const H=148/12,ax=(i,j)=>[598+20*i,532-j*H];
 for(let i=0;i<=12;i+=3){line(...ax(i,0),...ax(i,12),faint,.7);line(...ax(0,i),...ax(12,i),faint,.7);txt(i,...ax(i,-1.7),12,muted)}
 line(...ax(0,0),...ax(12,12),gold,1.25,.7,[5,6]);
 const pts=seq(13,i=>ax(i,max(0,i-val(a,p))));poly(pts,teal,2.2,.92);
 pts.forEach((u,i)=>{disk(...u,2.5,teal);hit(...u,9,'Depth '+i+' · length '+max(0,i-val(a,p)),()=>setDepth(i))});
 line(...ax(k,k),...pts[k],gold,2);dot(...pts[k],6,gold);
 note('Orbit radius '+fmt(f.plane.radius,4)+'    ·    angle per step '+fmt(f.theta*180/PI,2)+'°    ·    circle enlarged to fit',460,610)
}
function drawMotion(s,d,cam,T,z){
 if(s.vel===2)return drawABC(s,d,cam,T,z);
 const {a,b,p}=s,P=d.digits.slice(0,z),A=P.filter(x=>x.i||x.j),M=A.reduce((v,t)=>v*t.p,1);
 // choose a single cyclic generator by CRT. Its reduction at each p is a unit multiple of the local contact.
 let gx=0,gy=0;
 for(const {i,j,p} of A){gx=mod(gx+i*(M/p),M);gy=mod(gy+j*(M/p),M)}
 const N=16,side=432,x0=233,y0=90,h=side/N;
 if(s.dual){
  let loc=(i,j)=>[460+i*h/2,305-j*h/2];
  slab(230,75,460,460);
  for(let i=-N;i<=N;i++){
    line(...loc(i,-N),...loc(i,N),muted,.65,i===0?.74:.21);
    line(...loc(-N,i),...loc(N,i),muted,.65,i===0?.74:.21)
  }
  for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){
   const ok=A.every(t=>(i*t.i+j*t.j)%t.p===0),u=loc(i,j);
   if(ok&&M>2)dot(...u,3.2,gold);else disk(...u,ok?2.6:1.5,ok?gold:faint);
   hit(...u,6,'('+i+', '+j+')  '+(ok?'allowed':'excluded'))
  }
  tag('DUAL INDEX   '+M,460,37,gold,17);
  tag('−16',214,305);tag('+16',706,305)
 }else{
  const loc=(i,j)=>[244+i*side,521-j*side],count=min(M,1500);
  slab(244,89,432,432);
  tag('Γ / Z²    ·    '+M+' CLASSES',460,37,teal,16);
  for(let i=0;i<=10;i++){
    line(...loc(i/10,0),...loc(i/10,1),teal,i%10?1:1.6,i%10?.15:.52);
    line(...loc(0,i/10),...loc(1,i/10),teal,i%10?1:1.6,i%10?.15:.52)
  }
  txt('0',220,527,16);txt('1',676,544,16);txt('1',220,90,16);
  let generator=(j)=>loc(mod(gx*j,M)/M,mod(gy*j,M)/M);
  for(let j=0;j<count;j++){
    let pt=generator(j);
    if(count<100)dot(...pt,4.6,teal);else disk(...pt,2,teal,.82);
    hit(...pt,count<100?8:3,'('+mod(gx*j,M)+' / '+M+', '+mod(gy*j,M)+' / '+M+')')
  }
  dot(...loc(0,0),5,white);
  if(M>1){let v=generator(1);arrow(...loc(0,0),...v,gold,2);dot(...v,5,gold)}
 }
 const n=d.digits.length;
 if(n>0)d.digits.forEach(({i,j,p},l)=>{
   const x=460+(l-(n-1)/2)*min(118,818/n);
   txt('p = '+p,x,569,14,l<z?gold:muted);
   txt('('+i+', '+j+')',x,591,16,l<z?(i||j?teal:rose):muted,mono,'center',1,'',810/n-7)
 });
 note(s.dual?'Gold covectors pair integrally with every selected direction.':M>1500?'First 1,500 multiples shown. Gold is one generator in the unit tile.':'One unit tile, opposite edges identified. Gold shows a generator if active.',460,622)
}
function drawMarks(s,d,cam,T,z){
 let {a,b,curve:t}=s,prof=d.profile;
 if(s.read){
  const {modulus:M,candidates:arr,distinct}=prof,S=new Set(arr),cols=t?37:51,rows=M/cols,spacing=min(15.4,421/rows),X=460-(cols-1)*spacing/2,Y=291-(rows-1)*spacing/2;
  tag('POSSIBLE EXPONENTS   /   '+arr.length+' OF '+M,460,37,gold,16);
  for(let r=0;r<M;r++){
   let x=X+(r%cols)*spacing,y=Y+floor(r/cols)*spacing;
   if(r===a%M){dot(x,y,5,gold);ring(x,y,8,gold,1.3)}
   else disk(x,y,S.has(r)?spacing*.244:1.65,S.has(r)?teal:faint,S.has(r)?1:.73);
   hit(x,y,spacing*.45,'a ≡ '+r+' mod '+M+'\n'+(S.has(r)?'matches':'excluded'))
  }
  legend([['chosen exponent',gold],['consistent',teal],['excluded',faint]],550);
  note('Read left to right from 0. Each reference tests both reductions.',460,596);return
 }
 d.orders.forEach(({N,order,delta},j)=>{
   const x=245+430*j,y=293,r=169,q=j?5:3,clr=j?teal:gold,T0=cam.yaw-PI/2,loc=i=>at(x,y,r,T0+TAU*i/N);
   tag('q = '+q+'   /   '+N+' CLASSES',x,37,clr,16);
   haze(x,y,r*1.35,clr,.07);dial(x,y,r+17,r+17,N*3,T0);ring(x,y,r,clr,1,.52);
   const vertices=seq(order+1,i=>loc(i*delta%N));
   poly(vertices,clr,1.05,.42);
   for(let i=0;i<=min(z,order)-1;i++)line(...vertices[i],...vertices[i+1],clr,1.7,.88);
   for(let i=0;i<N;i++){
    const pos=loc(i);
    disk(...pos,i%(N/order)===0?4:2.8,i%(N/order)===0?clr:muted);
    let m=MarkMath.orbit(t,q)[i];hit(...pos,10,'['+i+']P on C'+t+'   mod '+q+'\nu = ['+m.u+']\nv = ['+(m.v.length?m.v:'0')+']  ·  low first')
   }
   ring(...loc(0),9,ice,1);dot(...loc(z*delta%N),6,white);
   txt('0',...at(x,y,r+43,T0),14,ice);txt('step +'+delta,x,522,17,clr);txt('order  '+order,x,555,26,white,serif);
 });
 note('Coloured beads form the subgroup. White marks the current sum.',460,612)
}
function drawABC(s,d,cam,T,z){
 const {g,x,y,c,digits}=d;
 let R=1,F=1,n=digits.length,span=min(139,740/n);
 tag('PRIMITIVE TRIPLE     /     DIVIDE BY '+g,460,38,teal,15);
 txt(x+'  +  '+y+'  =  '+c,460,91,38,white,serif);
 const colors=[gold,teal,indigo];
 digits.forEach(({p,e,live,i},j)=>{
  let X=460+span*(j-(n-1)/2),on=j<z;
  if(on){R*=p;if(live)F*=p}
  let co=on?colors[i]:faint,r=min(span*.31,29);
  txt(['a','b','c'][i],X,157,19,co,serif);line(X,177,X,312,co,1.2,.56);
  badge(X,227,pn(p,e),co,r,false,20);
  if(on)dot(X,290,4,gold);
  disk(X,339,4,ink);ring(X,339,6,on?(live?teal:rose):faint,1.35,.95);
  if(on&&live)dot(X,339,4,teal);
  if(on&&!live){line(X-7,332,X+7,346,rose,1.8);line(X+7,332,X-7,346,rose,1.8)}
  hit(X,227,r+8,'Prime '+p+' in '+['a','b','c'][i]+'\nOrder '+e+' ≡ '+e%p+' mod '+p+(live?' · active':' · omitted'))
 });
 line(65,290,856,290,gold,1,.48);line(65,339,856,339,teal,1,.48);
 legend([['full radical',gold],['active',teal],['omitted',rose]],382);
 for(let [i,r,col] of [[0,R,gold],[1,F,teal]]){
  let Y=464+i*92;
  txt((i?'Euler':'Full')+'   '+c+' / '+r,73,Y-18,18,col,mono,'left');
  txt((c/r).toPrecision(5),842,Y-18,18,col,mono,'right');
  // c >= 2, so the full radical is always > 1, including 1 + 1 = 2.
  let u=73+769*(1-log(r)/log(d.radical));
  line(73,Y+8,842,Y+8,muted,6,.15);line(73,Y+8,u,Y+8,col,4);dot(u,Y+8,5,col);
 }
 note((z===n?'Shortest log motions':'Primes so far')+'   ·   bar positions use a common log scale from c / rad(abc) to c.',460,617)
}
