'use strict';
const {sqrt,cos,sin,PI,abs,log,min,max,round,floor,ceil,exp}=Math,TAU=2*PI;
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const clamp=(a,l,h)=>max(l,min(a,h)),mod=(x,p)=>(x%p+p)%p;
const sup=n=>String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]??d).join('');
const pn=(p,k)=>p+(k===1?'':sup(k));
function fmt(n,k=4){
  const rounded=n.toFixed(k);
  // Tiny nonzero rates and coordinates still carry a sign.
  return n!==0&&Number(rounded)===0?n.toExponential(2):rounded;
}
function gcd(x,y){x=abs(x);y=abs(y);while(y)[x,y]=[y,x%y];return x}
function val(n,p){
  if(!Number.isSafeInteger(n)||!Number.isSafeInteger(p)||p<2)throw RangeError('Expected an integer and a base greater than one.');
  if(n===0)return Infinity;
  let a=0;
  while(n%p===0){n/=p;a++}
  return a;
}
function factors(n){let f=[];for(let p=2;p*p<=n;p++)if(n%p===0){let k=val(n,p);f.push([p,k]);n/=p**k}if(n>1)f.push([n,1]);return f}
const facText=n=>factors(n).map(([p,k])=>pn(p,k)).join(' × ')||'1';
function divisors(n){
  const F=factors(n),nodes=[{d:1,r:0}],edges=[];
  for(const [p,k] of F){const old=nodes.slice();for(let t=1;t<=k;t++)for(const {d,r} of old)nodes.push({d:d*p**t,r:r+t})}
  const levels=[],highest=nodes[nodes.length-1].r;
  nodes.sort((a,b)=>a.d-b.d);
  for(const v of nodes){
    (levels[v.r]||(levels[v.r]=[])).push(v);
    for(const [p] of F) if(v.d%p===0)edges.push({from:v.d/p,to:v.d,p,r:v.r})
  }
  return {F,nodes,levels,edges,highest}
}
function operation(a,b,op){return [a,b,a+b,a*b,gcd(a,b),a*b/gcd(a,b)][op]}
function rational(a,b){
  const g=gcd(a,b),x=a/g,y=b/g,terms=[...factors(x),...factors(y).map(([p,k])=>[p,-k])].sort((a,b)=>a[0]-b[0]);
  return {x,y,terms,cost:log(y),rate:log(x/y),h:log(max(x,y))}
}
// Direct Gaussian tail via integrating the Taylor series on [-2.5,2.5].
function tail(t){let z=t/sqrt(log(2)),u=z,r=0;for(let i=0;i<36;i++){r+=u/(2*i+1);u*=-z*z/(2*(i+1))}return .5-r/sqrt(2*PI)}
function matrixExample(p,h,alt){
  if(![2,3,5,7].includes(p)||![1,2].includes(h))throw RangeError('Use a displayed prime and matrix exponent.');
  let t=p**h,Q=t*t,X=[0,0,0,-t,0,0,-1,-t,0],Y=[alt?0:-Q,-Q*t,-Q*Q,-t,-Q,-t*Q,-1,-t,-Q];
  return {Q,t,X,Y,rank:alt?2:1,norm:sqrt(2*Q+1),bound:1-log(2*Q+1)/2/log(Q)}
}
function motion(n,b,isPower){
  const primes=[...new Set([...factors(n),...factors(isPower?1:b)].map(x=>x[0]))].sort((x,y)=>x-y);
  const digits=primes.map(p=>({p,i:val(n,p)%p,j:(isPower?b*val(n,p):val(b,p))%p}));
  const active=digits.filter(d=>d.i||d.j),index=active.reduce((t,d)=>t*d.p,1);
  return {digits,active,index}
}
function signData(n,b,c){const plus=n/gcd(n,b-c),minus=n/gcd(n,b+c);
 const local=factors(n).map(([p,k])=>{let q=p**k,A=q/gcd(q,b-c),B=q/gcd(q,b+c);return{p,q,A,B}});
 return {plus,minus,local,best:local.reduce((v,x)=>v*min(x.A,x.B),1)}
}
const small=[2,3,5,7,11,13,17,19,23,29,31],primesFor=(a,b)=>[...new Set([...small,...factors(a).map(x=>x[0]),...factors(b).map(x=>x[0])])].sort((x,y)=>x-y);
const init=()=>({a:210,b:12,p:2,k:4,scene:0,op:0,lift:0,metric:0,res:0,alt:0,h:2,stripe:0,visible:0,scale:0,flag:0,u:0,v:0,rot:0,vel:0,dual:0,curve:0,read:0,count:1,modulus:210,block:0,turn:2,cut:0});
function domain(s){
 const {a,b,p,k}=s,n=operation(a,b,s.op);
 switch(s.scene){
 case 0:return {n,...divisors(n)};
 case 1:if(s.res===2)return tower(s);return {m:s.res===1?matrixExample(p,s.h,s.alt):null,q:BigInt(p)**BigInt(k),equal:val(a-b,p),va:val(a,p),vb:val(b,p)};
 case 2:{const D=signData(a,1,b),M=motion(a,b,true),d=p**min(k,val(a,p));return{D,M,d,idx:[a,d,M.index,1][s.stripe]}}
 case 3:return rational(a,b);
 case 4:{let x=tail(s.u),y=tail(s.v);return{x,y,mu:x*y}}
 case 5:return{frame:ReturnMath.frame(p,k),gain:ReturnMath.measure(a,p,k),gap:ReturnMath.gap(p,0,k),joint:[a,b].map(ReturnMath.joint)};
 case 6:return s.vel===2?abc(a,b):motion(a,b,s.vel);
 case 9:return tensorData(s);
 case 8:return signs(s.modulus);
 case 7:return{orders:[3,5].map(q=>MarkMath.compare(s.curve,q,a,b)),profile:MarkMath.profile(s.curve,a,s.count)}
 }
}
// VI, Corollary 17.7 and (23). Restrict to primitive positive triples.
function abc(a,b){
  const g=gcd(a,b),x=a/g,y=b/g,c=x+y,digits=[];
  [x,y,c].forEach((n,i)=>factors(n).forEach(([p,e])=>digits.push({i,p,e,live:e%p!==0})));
  digits.sort((u,v)=>u.p-v.p);
  const radical=digits.reduce((r,t)=>r*t.p,1),active=digits.reduce((r,t)=>t.live?r*t.p:r,1);
  return {g,x,y,c,digits,radical,active}
}
