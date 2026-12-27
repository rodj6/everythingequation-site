// Independent row counts, exact products and direct quadratic forms for Signs.
import assert from "node:assert/strict"
import test from "node:test"
import {
  geometry, grid, overlaps, signOrbit, tolerance, visibleComponents, weightTest
} from "../../src/app/arithmetic/observatory/sign-geometry.ts"

const near = (a,b) => assert.ok(Math.abs(a-b) < tolerance, a+" differs from "+b)
const sum = a => a.reduce((x,y)=>x+y,0)
const dot = (a,b) => sum(a.map((x,i)=>x*b[i]))
const mod = (x,n) => (x%n+n)%n
const pairs = rows => rows.flatMap((a,i)=>rows.map((b,j)=>({a,b,i,j})))

test("Figure 1 and §1.1, count every common grid point in both orientations",()=>{
  for (const [n,c,direct,reflected] of [[15,11,5,3],[210,29,14,30]]) {
    for (const slope of [c,-c]) {
      const matches = []
      for (let x=0;x<n;x++) for (let y=0;y<n;y++)
        if ((x+y)%n===0 && (x+slope*y)%n===0) matches.push([y,x])
      assert.equal(matches.length,slope===c?direct:reflected)
      const points = grid(n,slope)
      assert.equal(points.length,n)
      assert.deepEqual(points.filter(p=>p.first===p.second).map(p=>[p.y,p.first]),
        matches.sort(([x],[y])=>x-y))
      for (const {first,second,y} of points) {
        assert.equal(mod(first+y,n),0)
        assert.equal(mod(second+slope*y,n),0)
      }
    }
    const data = overlaps(n,1,c)
    assert.deepEqual(data,{direct,reflected,qPlus:n/Math.max(direct,reflected),qMinus:n/Math.min(direct,reflected)})
  }
  assert.throws(()=>grid(330,29),RangeError)
})

test("All bases through modulus 90, including nonunits, singleton orbits and powers of two",()=>{
  for (let n=1;n<=90;n++) for (let b=0;b<n;b++) {
    // Independently enumerate residues by the local congruence definition.
    const factors=[]
    for(let p=2, q=n;p<=q;p++) {
      let factor = 1
      while (q%p===0) { q/=p; factor*=p }
      if(factor>1) factors.push(factor)
    }
    const labels=[]
    for (let u=0;2*u<=n;u++)
      if (factors.every(q=>(u-b)%q===0 || (u+b)%q===0)) labels.push(u)
    const {classes,adjusted,matrix}=signOrbit(n,b)
    assert.deepEqual(classes.map(c=>c.label).sort((x,y)=>x-y),labels)
    assert.deepEqual(signOrbit(n,-b).classes.map(c=>c.label),classes.map(c=>c.label))
    for (const {a,b:c,i,j} of pairs(classes)) {
      const {qPlus,qMinus}=matrix[i][j]
      assert.equal(qPlus*qMinus,adjusted)
      assert.equal(qPlus===1,i===j)
      assert.equal(qPlus,overlaps(n,a.label,c.label).qPlus)
      assert.equal(qMinus,overlaps(n,-a.label,c.label).qMinus)
    }
  }
  assert.deepEqual(signOrbit(72,3).factors,[4,3])
  assert.deepEqual(signOrbit(1).factors,[])
  assert.throws(()=>signOrbit(0),RangeError)
  assert.throws(()=>signOrbit(1000001),RangeError)
})

test("Every ordered pair on all five paper orbits, exact classes, signs, counts and product rule",()=>{
  for (const [n,labels] of [[210,[1,71,41,29]],[330,[1,109,131,89]],
    [2310,[1,769,461,1079,659,881,1121,419]],[22470],[22890]]) {
    const {classes,matrix,factors,adjusted}=signOrbit(n)
    if (labels) assert.deepEqual(classes.map(c=>c.label),labels)
    const roots = []
    for(let x=1;2*x<n;x++) if ((x*x-1)%n===0) roots.push(x)
    assert.deepEqual(classes.map(c=>c.label).sort((x,y)=>x-y),roots)
    assert.equal(classes.length,2**(factors.length-1))
    for(const {a,b,i,j} of pairs(classes)) {
      for(const [h,p] of factors.entries()) assert.equal(mod(a.residue-a.signs[h],p),0)
      assert.equal(a.signs.at(-1),1)
      let direct=0, reflected=0
      for(let y=0;y<n;y++) {
        const x=mod(-a.residue*y,n)
        if ((x+b.residue*y)%n===0) direct++
        if ((x-b.residue*y)%n===0) reflected++
      }
      const mismatch=factors.reduce((d,p,h)=>a.signs[h]===b.signs[h]?d:d*p,1)
      const measured=matrix[i][j]
      assert.deepEqual(measured,{direct,reflected,qPlus:Math.min(mismatch,adjusted/mismatch),
        qMinus:Math.max(mismatch,adjusted/mismatch)})
      assert.deepEqual(measured,matrix[j][i])
    }
  }
})

test("§§3, 4, 8: double centring, eigenvectors and all signed squared separations",()=>{
  for(const [n,logSig] of [[1,[0,0]],[30,[1,0]],[210,[3,0]],[330,[2,1]],
    [2310,[6,1]],[4830,[5,2]],[8610,[4,3]],[9870,[3,4]],[22470,[3,3]],[22890,[3,3]]]) {
    const record=signOrbit(n), N=record.classes.length
    for(const mode of ["log","chord"]) {
      const {gram,axes,distance,positive,negative}=geometry(record,mode)
      assert.deepEqual([positive,negative],mode==="log"?logSig:[N-1,0])
      const vectors=axes.map(({primes})=>record.classes.map(c=>
        primes.reduce((s,p)=>s*c.signs[record.factors.indexOf(p)],1)))
      const J=gram.map((_,i)=>gram.map((_,j)=>(i===j?1:0)-1/N))
      for(const {a,b,i,j} of pairs(vectors)) near(dot(a,b),i===j?N:0)
      axes.forEach(({lambda},a)=>gram.forEach((row,k)=>near(dot(row,vectors[a]),lambda*vectors[a][k])))
      for(const {a,b,i,j} of pairs(distance)) {
        const q=record.matrix[i][j].qPlus
        near(a[j],b[i])
        near(mode==="log"?Math.exp(-a[j]):1-a[j]**2/2,1/q)
        near(gram[i][j],-.5*dot(J[i],distance.map(row=>dot(row.map(d=>d*d),J[j]))))
        near(sum(gram[i]),0)
        near(a[j]**2,sum(axes.map(({lambda,coordinates:x})=>Math.sign(lambda)*(x[i]-x[j])**2)))
      }
      if(n===2310) {
        const nums={ "3,5":796,"3,7":884,"3,11":964,"5,7":1152,"5,11":1312,"7,11":1488,"3,5,7,11":436 }
        const expected=[2.478541,6.818331,4.210959,9.950187,3.471654,1.898547,-7.747255]
        axes.forEach(({lambda,primes},k)=>mode==="chord"?near(lambda,nums[primes]/1155):
          assert.equal(+lambda.toFixed(6),expected[k]))
      }
    }
  }
})


test("§§3–6 and 8.2: midpoint, quartet, sharp bounds, degeneracies and powers",()=>{
  assert.throws(()=>weightTest([0,1],.5),RangeError)
  assert.throws(()=>weightTest([1,2,3],0),RangeError)
  for(const [weights,signature] of [[[3,4,5],[2,0,1]],[[1,1,1,Math.sqrt(5)],[3,1,3]],
    [[1,1,1,3],[3,3,1]],[[1,1,1,4],[3,3,1]]]) {
    const t=weightTest(weights,.1)
    assert.deepEqual([t.positive,t.negative,t.zero],signature)
    assert.equal(t.allPowers,weights.length===3||weights[3]>=3)
  }
  for(const n of [2,6,12,30,210,330,2310,4830,8610,9870,22470,30030,510510]) {
    const record=signOrbit(n), weights=record.factors.map(Math.log)
    const g=geometry(record,"log")
    const t=weightTest(weights,.1)
    assert.deepEqual([t.positive,t.negative,t.zero],[g.positive,g.negative,g.zero])
    if(t.k===3) near(t.delta/2,Math.min(...t.eigen))
    if(t.k>=4) {
      assert(t.positive>=t.k-1)
      assert(t.negative>=(t.k-2)*(t.k-3)/2)
      assert(t.positive+t.negative>=t.k*(t.k-1)/2)
      const coeff=[1,-1,-1,1]
      near(sum(pairs(coeff).map(({a,b,i,j})=>a*b*g.distance[i][j]**2)),8*weights[0]*weights[1])
    }
    for(let a=1;a<=200;a++) {
      const power=a/100
      const kernel=weightTest(weights,power)
      const row=record.matrix[0].map(c=>1/c.qPlus**power)
      const eigen=g.axes.map(axis=>dot(row,record.classes.map(c=>
        axis.primes.reduce((x,p)=>x*c.signs[record.factors.indexOf(p)],1))))
      near(kernel.leastKernel,Math.min(sum(row),...eigen))
      if (a>=100 || t.allPowers) assert(kernel.leastKernel>tolerance)
      if (!t.allPowers && a===1) assert(kernel.leastKernel< -tolerance)
    }
  }
})

test("§7.1: exact positive leading minors on full quotients through n = 48 at powers 1 and 2",()=>{
  // Fraction-free elimination on n^a K₊^{∘a}. Each pivot is a leading
  // principal minor of the original integer matrix (Sylvester's criterion).
  for(let n=1;n<=48;n++) for(const power of [1n,2n]) {
    const reps=Array.from({length:Math.floor(n/2)+1},(_,r)=>r)
    const data=reps.map(x=>reps.map(y=>BigInt(n/overlaps(n,x,y).qPlus)**power))
    let denominator=1n
    for(let k=0;k<data.length;k++) {
      const pivot=data[k][k]
      assert(pivot>0n,"n="+n+", a="+power+", minor "+(k+1))
      for(let i=k+1;i<data.length;i++) for(let j=k+1;j<data.length;j++) {
        const numerator=pivot*data[i][j]-data[i][k]*data[k][j]
        assert.equal(numerator%denominator,0n)
        data[i][j]=numerator/denominator
      }
      denominator=pivot
    }
  }
})

test("§9: identical maximum matrices and one matched supplementary fraction",()=>{
  const [a,b]=[22470,22890].map(n=>signOrbit(n).matrix)
  assert.deepEqual(visibleComponents(a[0].map(c=>c.qPlus)),[3,5,7])
  assert.deepEqual(a.map(row=>row.map(c=>c.qPlus)),b.map(row=>row.map(c=>c.qPlus)))
  for(const [n,matrix,denoms] of [[22470,a,[11235,749,107]],[22890,b,[11445,763,109]]]) {
    assert.deepEqual([0,3,7].map(i=>matrix[0][i].qMinus),denoms)
    for(const {qPlus,qMinus} of matrix.flat()) assert.equal(2*qPlus*qMinus,n)
  }
  // Products need not be constant outside one orbit. A singleton also
  // cannot distinguish zero active coordinates from one.
  assert.notEqual(overlaps(15,0,0).qMinus,overlaps(15,0,1).qMinus)
  assert.equal(signOrbit(2).classes.length,signOrbit(6).classes.length)
})

