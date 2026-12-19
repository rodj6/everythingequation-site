/*
 * Jeremy Rodgers, Paper VI, §11, equation (7) and Theorem 11.1.
 * BigInt is retained through every matrix and congruence calculation.
 * All public results serialize as ordinary JSON. See notes/Rotation.md.
 */
const ReturnMath = (() => {
  'use strict';
  const basis = [1, 0, 0, 0, 0];
  const five = f => Array.from({length:5}, (_,i)=>f(i));
  const array = f => five(i=>five(j=>f(i,j)));
  const I = array((i,j)=>i===j ? 1n : 0n);
  const multiply = (a,b) => array((i,j)=>
    a[i].reduce((s,entry,l)=>s+entry*b[l][j],0n));
  const cache = new Map();

  function prime(p) {
    if (!Number.isSafeInteger(p) || p<2 || p>65521)
      throw new RangeError('Choose a prime in [2,65521].');
    for (let i=2;i*i<=p;++i) if (p%i===0)
      throw new RangeError('The rotation requires a prime.');
  }
  function depth(k) {
    if (!Number.isSafeInteger(k) || k<0 || k>128)
      throw new RangeError('Choose an integer depth in [0,128].');
  }

  // Lagrange's four-square theorem ensures success. Select a small
  // maximum component, then use decreasing order to fix an orientation.
  function fourSquares(n) {
    const pairs = new Map();
    let best;
    for (let i=0;i*i<=n;i++) {
      for (let j=0;j<=i && i*i+j*j<=n;j++) {
        const a=i*i+j*j;
        if (!pairs.has(a)) pairs.set(a,[i,j]);
        const other=pairs.get(n-a);
        if (other) {
          const u=[i,j,...other].sort((a,b)=>b-a);
          if (!best || u[0]<best[0] || (u[0]===best[0] && u[3]>best[3])) best=u;
        }
      }
      if (best) break;
    }
    if (!best) throw new Error('Four-square decomposition failed.');
    return best;
  }

  function setup(p) {
    if (cache.has(p)) return cache.get(p);
    prime(p);
    const w = p===2 ? [1,1,1,1,0] : [1,...fourSquares(2*p-1)];
    // Build A = (pI − wwᵀ)P by applying P to the columns on the right.
    const A=array((i,j)=>{
      const l=p===2 && j>=3 ? 7-j : j;
      const sign=p!==2 && j===0 ? -1 : 1;
      return BigInt(sign*((i===l ? p : 0) - w[i]*w[l]));
    });

    // The product of the two reflections rotates a single real 2-plane.
    // x points from the circle's center to e, y is the positive tangent.
    const radius=p===2 ? Math.sqrt(2/7) : 1;
    const center=p===2 ? [5,-2,-2,-1,-1].map(n=>n/7) : five(()=>0);
    const x=five(i=>(basis[i]-center[i])/radius);
    const y=p===2 ? [0,0,0,-Math.SQRT1_2,Math.SQRT1_2]
                  : five(i=>i===0 ? 0 : w[i]/Math.sqrt(2*p-1));
    const theta=Math.acos(p===2 ? -3/4 : 1/p-1);
    const state={w,theta,x,y,radius,center,A,powers:[I]};
    if(cache.size>=32) cache.delete(cache.keys().next().value);
    cache.set(p,state);
    return state;
  }

  function power(p,k) {
    depth(k);
    const s=setup(p), powers=s.powers;
    while (powers.length<=k) powers.push(multiply(s.A,powers[powers.length-1]));
    return powers[k];
  }
  function ratio(value,scale) {
    if (scale <= (1n<<1000n)) return Number(value)/Number(scale);
    // Avoid infinity / infinity in very deep test frames.
    return Number((value<<60n)/scale)/2**60;
  }

  function frame(p,k) {
    const a=power(p,k), {w,theta,x,y,radius,center}=setup(p);
    const q=BigInt(p)**BigInt(k);
    const matrix=a.map(row=>row.map(n=>ratio(n,q)));
    const v=matrix.map(row=>row[0]);
    const xy=[x,y].map(axis=>axis.reduce((s,c,i)=>s+c*(v[i]-center[i]),0));
    return {
      p,k,matrix,den:String(q),numer:a.map(row=>row.map(String)),v,
      w:w.slice(),theta,xy,plane:{x:x.slice(),y:y.slice(),center:center.slice(),radius}
    };
  }

  function measure(n,p,k) {
    prime(p); depth(k);
    if (typeof n!=='bigint' && !Number.isSafeInteger(n) &&
        !(typeof n==='string' && /^[+-]?[0-9]+$/.test(n)))
      throw new TypeError('Use an integer or integer string.');
    let m=BigInt(n), N=0;
    const P=BigInt(p);
    // At n=0 the image has rank zero, so defect and gain both vanish.
    if (m===0n) return {N:0,loss:0,index:'1',gain:0};
    let loss=0;
    while(loss<k && m%P===0n) { ++loss; m/=P; }
    N=k-loss;
    return {N,loss,index:String(P**BigInt(N)),gain:N*Math.log(p)};
  }

  // Read elapsed depth from the reduced denominator of the dot product.
  // For j=k the same expressions yield 1/1 and a zero chord.
  function gap(p,j,k) {
    depth(j); depth(k);
    const d=Math.abs(j-k), dot=power(p,d)[0][0], q=BigInt(p)**BigInt(d);
    return {dotNum:String(dot),den:String(q),halfChordNum:String(q-dot)};
  }

  // Tensor product return at m. Compute the projection on the starting
  // vector without allocating all 5^s coordinates of the joint frame.
  function joint(m) {
    if (!Number.isSafeInteger(m) || m<1 || m>65521)
      throw new RangeError('Choose an integer return in [1,65521].');
    const factors=[];
    let n=m, a=1n, b=BigInt(n);
    for(let p=2;n>1;p++) {
      if (p*p>n) p=n;
      if (n%p) continue;
      let k=0;
      while(n%p===0) {n/=p;k++;}
      const term=gap(p,0,k);
      a*=BigInt(term.dotNum);
      factors.push({p,k,dotNum:term.dotNum,den:term.den});
    }
    let x=a<0n ? -a:a, y=b;
    while(y!==0n) [x,y]=[y,x%y];
    return {m,factors,dotNum:String(a/x),den:String(b/x),vectorDen:String(m),
      chord:Math.sqrt(2*(1-Number(a)/m)),unitGain:Math.log(m)};
  }

  return Object.freeze({frame,measure,gap,joint});
})();
