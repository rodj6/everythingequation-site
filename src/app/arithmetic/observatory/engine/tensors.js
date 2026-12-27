// VI, Theorem 13.1, step 1. Zero-based block coordinates, with disjoint tags.
function anchor(pairs){
 let l=0,r=0,triples=[];
 for(const [a,b] of pairs){
  for(let h=0;h<4/(a*b);h++)for(let i=0;i<a;i++)for(let j=0;j<b;j++)
    triples.push([l+b*h+j,r+a*h+i,triples.length]);
  l+=4/a;r+=4/b
 }
 const flat=[6,6,8].map((n,k)=>{
  const counts=seq(n,()=>0);
  for(let t of triples)counts[t[k]]++;
  return {counts:counts.sort(),cols:288/n}
 });
 return {triples,flat}
}
function tensorData(s){
 let a=s.a,b=s.b,deg=30+s.turn*15,theta=deg*PI/180,
 c=Math.hypot(a-b*cos(theta),b*sin(theta)),g=(a+b+c)/2,x=2**(a/g),y=2**(b/g);
 return {deg,theta,c,g,x,y,left:4+x*y,right:2*x+2*y,delta:(2-x)*(2-y),
 arrays:[anchor([[1,1],[2,2]]),anchor([[1,2],[2,1]])]}
}
function drawTensor(s,d,cam,T,z){
 tag('MATCHED RELATIONS    /    6 × 6 × 8',460,40,ice,16);
 for(let j=0;j<2;j++){
  const C=248+j*424,col=j?teal:gold,rec=d.arrays[j],Y=t=>146+48*t;
  tag(j?'RIGHT    /    U12 + U21':'LEFT    /    U11 + U22',C,88,col,16);
  if(!s.cut){
   for(let [a,b,k] of rec.triples){
    let X=C-104,x=C+104,h=Y(a),v=Y(b),t=.5+(k===5?-.22:k===6?.22:0);
    line(X,h,x,v,col,8,.08);line(X,h,x,v,'#02080c',4.4,.5);line(X,h,x,v,col,2.4,.9);
    let u=X+(x-X)*t,w=h+(v-h)*t;
    badge(u,w,k+1,col,11,false,14);
    hit(u,w,15,(j?'Right':'Left')+' · nonzero entry ('+(a+1)+', '+(b+1)+', '+(k+1)+')')
   }
   for(let i=0;i<6;i++)for(let k of [0,1])badge(C+(k?104:-104),Y(i),i+1,ice,14,false,16);
   tag('site 1',C-104,418,muted);tag('site 3',C,418,col);tag('site 2',C+104,418,muted)
  }else{
   const {counts,cols}=rec.flat[s.cut-1],h=32,x0=C-112,y0=266-(counts.length-1)*16;
   let x=0;
   for(let [i,count] of counts.entries()){
     txt(i+1,x0-34,y0+h*i,13,muted);
     for(let u=0;u<8;u++){
       let X=x0+u*h,Y=y0+h*i;
       rect(X-14,Y-14,28,28,col,.08);
       if(u>=x&&u<x+count){
         dot(X,Y,6,col)
         hit(X,Y,14,(j?'Right':'Left')+' · sorted cut '+s.cut+' · row '+(i+1)+', column '+(u+1)+' = 1')
       }
     }
     x+=count
   }
   tag('+ '+(cols-8)+' zero columns',C,421,col,15)
  }
  txt('value  '+fmt(j?d.right:d.left,6),C,465,20,col);
 }
 const q=99/max(s.a,s.b),base=[338,576],u=[338+q*s.a,576],v=[338+q*s.b*cos(d.theta),576-q*s.b*sin(d.theta)];
 poly([base,u,v,base],muted,1.5,.95);line(...base,...u,gold,2);line(...base,...v,teal,2);
 for(let l of [base,u,v])disk(...l,3,ice);
 txt(d.deg+'°',216,535,21,ice);
 tag('VALUE GAP',629,512,muted);txt(d.delta.toPrecision(6),629,555,26,white,serif);
 note(s.cut?'Same matrix on this cut after sorting rows and columns separately on each side.':'Each numbered link is one triple. A crossing without a numbered dot is not a new link.',460,616)
}
