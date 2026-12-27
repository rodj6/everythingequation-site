// Exact labels and Euclidean feasibility for the four-point test in Findings, p. 5.
// n must be one of the two displayed squarefree cases.
function signs(n){
 n=Number(n);
 if(n!==210&&n!==330)throw RangeError('Use modulus 210 or 330.');
 const p=n/30,primes=[3,5,p],lengths=primes.map(Math.log);
 const factor=(x,y)=>n/Math.max(gcd(n,x-y),gcd(n,x+y));
 // For these n, u²=1 means an independent sign of 1 at each prime.
 // Pick min(u,−u mod n) to divide out the simultaneous sign.
 const classes=[];
 for(let u=1;2*u<n;u++)if((u*u-1)%n===0)classes.push(u);
 classes.sort((x,y)=>factor(x,1)-factor(y,1));
 const edges=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const prime=factor(classes[i],classes[j]),k=primes.indexOf(prime);
   edges.push({i,j,k,prime,length:lengths[k]})
 }
 const [a,b,c]=lengths,delta=a*a+b*b-c*c,ok=delta>=0;
 const X=Math.sqrt((b*b+c*c-a*a)/8),Y=Math.sqrt((a*a+c*c-b*b)/8);
 let points=null;
 if(ok){
   const Z=Math.sqrt(delta/8);
   points=[[X,Y,Z],[X,-Y,-Z],[-X,Y,-Z],[-X,-Y,Z]]
 }
 return {n,p,classes,lengths,primes,edges,delta,ok,points}
}
function drawSigns(s,d,cam,T,z=3){
 const {n,p,classes,lengths,primes,edges,delta,ok,points}=d;
 const C=298,H=310,R=215,colors=[teal,gold,ok?indigo:rose],accent=ok?teal:rose;
 const yaw=cam.yaw-.52,pitch=(cam.pitch-.28)*1.13;
 const project=([x,y,h])=>{
   const u=x*cos(yaw)-y*sin(yaw),v=x*sin(yaw)+y*cos(yaw);
   return [C+R*u,H-R*(v*sin(pitch)+h*cos(pitch)),v*cos(pitch)-h*sin(pitch)]
 };
 const pos=ok?points.map(project):[[159,174,0],[159,-174,0],[-159,174,0],[-159,-174,0]].map(([x,y])=>[C+x,H-y,0]);
 tag(ok?'210   /   ORTHOGRAPHIC PROJECTION':'330   /   SCHEMATIC ONLY',C,43,accent,15);
 haze(C,H,261,accent,.069);dial(C,H,232,232,144);
 if(ok){
  // A glass globe around the four points. Shading only.
  const g=ctx.createRadialGradient(C-232*.42,H-232*.5,9,C,H,232);g.addColorStop(0,'rgba(226,246,250,.20)');g.addColorStop(.35,'rgba(120,180,195,.06)');g.addColorStop(.86,'rgba(20,60,74,.05)');g.addColorStop(1,'rgba(150,214,226,.24)');disk(C,H,231,g)
 }
 if(ok){
   // z = 0 is the central plane. Ellipse and meridians are reference only.
   let ry=R*sin(pitch);
   ring(C,H,R,teal,.9,.41,ry);
   for(let a of [0,PI/2]){
     const u=cos(yaw+a),v=sin(yaw+a);
     line(...project([u,v,0]).slice(0,2),...project([-u,-v,0]).slice(0,2),muted,.9,.53,[3,5]);
   }
   if(z>1){
     for(let tri of [[0,1,2],[0,1,3],[0,2,3],[1,2,3]]){
       const t=tri.map(i=>pos[i]);ctx.beginPath();
       ctx.moveTo(t[0][0],t[0][1]);for(let a of t.slice(1))ctx.lineTo(a[0],a[1]);ctx.closePath();
       fill(tri.includes(3)?teal:gold,.046*clamp(z-1,0,1));
     }
   }
 }else{
   // Deliberate equal-spaced schematic. No imaginary or clipped coordinate.
   for(let i=0;i<12;i++){
     let a=TAU*i/12;
     line(...at(C,H,211,a),...at(C,H,223,a),rose,1.4,.45)
   }

 }
 // Draw far edges first. The two edges carrying one color have equal log length.
 const depth=e=>pos[e.i][2]+pos[e.j][2];
 for(const e of edges.slice().sort((a,b)=>depth(b)-depth(a))){
   const [x,y]=pos[e.i],[u,v]=pos[e.j],c=colors[e.k],t=clamp(z-e.k,0,1);
   line(x,y,u,v,muted,1,.35,[2,6]);
   if(t>0){
     const X=x+(u-x)*t,Y=y+(v-y)*t;
     line(x,y,X,Y,c,12,.07);line(x,y,X,Y,'#02080c',5.4,.5);
     line(x,y,X,Y,c,3.1,1-.10*depth(e),ok?[]:[8,5]);
     for(let l=1;l<10;l++){
       let a=l/10;
       if(a<t)disk(x+(u-x)*a,y+(v-y)*a,l===5?3:1.4,c,.93)
     }
     if(t<1)dot(X,Y,4,c);
     for(let a of [.22,.35,.65,.78])hit(x+(u-x)*a,y+(v-y)*a,15,
       classes[e.i]+' ↔ '+classes[e.j]+'   ·   ln '+e.prime+' = '+fmt(e.length,6));
   }
 }
 const crowded=ok&&(Math.abs(pitch)<.16||edges.some(({i,j})=>Math.hypot(pos[i][0]-pos[j][0],pos[i][1]-pos[j][1])<52));
 // An edge-on view can hide one or two vertices. Separate the labels, never the data.
 const target=pos.map(q=>q.slice(0,2));
 if(crowded){
   const order=[0,1,2,3].sort((a,b)=>pos[a][0]-pos[b][0]);
   order.forEach((i,k)=>{target[i]=[C+(k-1.5)*122,H+(points[i][2]>0?-141:141)]});
   for(let i of order)line(pos[i][0],pos[i][1],...target[i],muted,1,.84,[2,4]);
   if(Math.abs(pitch)<.025)tag('THICKNESS  '+fmt(2*points[0][2],5),C,116,teal,14)
 }
 for(let i of [0,1,2,3].sort((a,b)=>pos[b][2]-pos[a][2])){
   const [x,y]=pos[i],b=classes[i],c=i===0?white:colors[i-1];
   if(crowded)dot(x,y,4,c);
   badge(...target[i],''+b,c,23,i===0||z===i,20);
   hit(...target[i],27,'Class ±'+b+' mod '+n+'\n'+primes.map(q=>'mod '+q+': '+(b%q===1?'+1':'−1')).join('  '))
 }
 // Keep the length key outside the rotating figure. Bars use a common log scale.
 const L=580,U=879;
 line(559,64,559,546,muted,.8,.39);
 tag('OPPOSITE EDGE PAIRS',730,68,muted,14);
 for(let k=0;k<3;k++){
   let c=colors[k],y=122+k*97,active=z>k;
   let pair=edges.filter(e=>e.k===k).map(e=>classes[e.i]+' ↔ '+classes[e.j]).join('     ');
   txt('ln '+primes[k],L,y,24,active?c:muted,serif,'left');
   txt(fmt(lengths[k],5),U,y,17,active?ice:muted,mono,'right');
   txt(pair,L,y+27,14,active?ice:muted,mono,'left',1,'',U-L);
   line(L,y+50,U,y+50,muted,2,.22);
   let end=L+(U-L)*lengths[k]/log(11);
   line(L,y+50,end,y+50,c,2.6,active?.98:.24);
   if(active)dot(end,y+50,3,c)
 }
 line(L,405,U,405,muted,1,.36);
 tag('EUCLIDEAN TEST',730,436,muted,14);
 txt('(ln 3)² + (ln 5)² − (ln '+p+')²',730,472,19,ice,serif);
 txt((ok?'+':'−')+fmt(abs(delta),6),730,513,31,accent,serif);
 txt(ok?'REAL TETRAHEDRON  ·  DRAG TO TURN':'NO EUCLIDEAN FIT IN ANY DIMENSION',460,574,17,accent,mono);
 note(ok?'True 3D lengths. The projection can shorten edges as you turn it.':'Dashed segments show connections only. The bars preserve the six lengths.',460,611)
}
