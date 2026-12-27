// Replay the finite examples proposed in comparisons.mjs with no renderer,
// solver or instrument code. Run from the site root under Node 24.
import assert from 'node:assert/strict'

const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a)
const larger=(n,b,c)=>Math.max(gcd(n,b-c),gcd(n,b+c))
const signs=[-1,1],indices=[0,1,2,3,4,5,6,7]
const sum=x=>x.reduce((a,b)=>a+b,0)
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-11,x+' ≠ '+y)
const parity=i=>i?(-1)**(i%2)*parity(i>>1):1
const report={}

// Ordered unit slopes on one fixed integral family. Count grid intersections
// without using the closed formula. Compare one marked reference with two.
const slopes=[1,2,4,7]
const count=(b,c)=>Math.max(...signs.map(s=>Array.from({length:15},(_,y)=>y)
  .filter(y=>(b-s*c)*y%15===0).length))
const readings=slopes.map(b=>[count(b,1),count(b,2)])
assert.deepEqual(readings,[[15,3],[3,15],[5,3],[3,5]])
assert.equal(new Set(readings.map(([a])=>a)).size,3)
assert.equal(new Set(readings.map(r=>r.join(','))).size,4)
for(const p of [5,7,11,13]){
  for(let i=1;i<p/2;i++)for(let j=1;j<p/2;j++)
    assert.equal(larger(p,i,j),i===j?p:1)
}
report.orderedLines={modulus:15,slopes,references:[1,2],counts:readings}

// Generate the eight representatives by exhaustive congruence tests. Each
// row and column will subsequently be permuted by the same relabelling.
const visible=[3,5,7]
function reciprocalTable(p){
  const n=210*p,rows=[]
  for(let r=1;r<n;r+=2){
    if(r%p!==1||!visible.every(v=>r%v===1||r%v===v-1))continue
    const i=sum(visible.map((v,j)=>r%v===1?0:1<<j))
    assert.equal(rows[i],undefined)
    rows[i]=r
  }
  assert.equal(rows.filter(Boolean).length,8)
  return rows.map(b=>rows.map(c=>{
    const A=gcd(n,b-c),B=gcd(n,b+c)
    const hi=n/Math.max(A,B),lo=n/Math.min(A,B)
    assert.equal(hi*lo,n/2)
    return {hi,lo}
  }))
}
const matrix=(p,key)=>reciprocalTable(p).map(row=>row.map(cell=>cell[key]))
const Q=matrix(107,'hi'),R=matrix(109,'hi')
assert.deepEqual(Q,R)
for(const [a,b] of [[107,11235],[109,11445]]){
  const small=matrix(a,'lo')
  assert.equal(small[0][0],b)
  assert.equal(small[0][3],b/15)
  assert.notEqual(Q[0][0]*small[0][3],b)
  assert.notEqual(Q[0][3]*small[0][0],b)
}
report.matchedPair={largerRowsCoincide:true,adjusted:[11235,11445],swapped:[749,763]}

// A uniformly centred positive response table. Recover the cube graph
// from the observed row space by Gram–Schmidt in a scrambled labelling.
function centred(rows){
  return rows.map(y=>{
    const m=sum(y.map(v=>1/v))
    const logs=y.map(v=>Math.log(1/v/m))
    return logs.map(l=>l-sum(logs)/logs.length)
  })
}
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i]))
function basis(rows){
  const B=[]
  for(const row of rows){
    let v=row
    for(const e of B){
      const c=dot(v,e)
      v=v.map((x,i)=>x-c*e[i])
    }
    const norm=Math.hypot(...v)
    if(norm>1e-10)B.push(v.map(x=>x/norm))
  }
  return B
}
const perm=[3,7,6,4,0,1,2,5]
for(const table of [Q,R]){
  for(const i of indices)for(const j of indices){
    const probs=visible.map((v,k)=>((i^j)&(1<<k))?1/(1+v):v/(1+v))
    close(1/table[i][j]/sum(table[i].map(v=>1/v)),probs.reduce((a,b)=>a*b,1))
  }
  const B=basis(centred(perm.map(i=>perm.map(j=>table[i][j]))))
  assert.equal(B.length,3)
  for(const i of indices)for(const j of indices){
    const projector=sum(B.map(v=>v[i]*v[j]))
    const distance=visible.filter((_,k)=>(perm[i]^perm[j])&(1<<k)).length
    close(projector,(3-2*distance)/8)
  }
}
const balanced=matrix(11,'hi')
assert.equal(basis(centred(balanced)).length,7)
report.chart={dominantRank:3,balancedRank:7,adjacentProjector:1/8}

// Compare the fair-sign probabilities against the exact pair parameter,
// then test simultaneous covariance by all nonconstant characters.
const modes=a=>indices.slice(1).map(k=>{
  const v=indices.map(i=>parity(i&k))
  const M=balanced.map(r=>r.map(q=>q**(-a)))
  for(const row of M)for(const rho of row){
    const g=Math.acos(rho)/Math.PI,C=1-2*g
    close(Math.sin(Math.PI*C/2),rho)
    const p=signs.flatMap(x=>signs.map(y=>(1+C*x*y)/4))
    assert.ok(p.every(x=>x>=0))
    close(sum(p),1)
    close(p[1]+p[2],g)
  }
  const h=dot(M[0],v)
  for(const i of indices)close(dot(M[i],v),h*v[i])
  return h
})
// Walsh support of the exact rational response, clearing the denominator
// and avoiding logarithms and numerical rank decisions altogether.
const F=balanced[0].map(q=>1155/q)
assert.ok(F.every(Number.isInteger))
const transform=f=>indices.map(k=>sum(f.map((v,i)=>v*parity(i&k))))
const all=transform(F)
assert.ok(all.every(v=>v>0))
for(const S of indices.slice(1)){
  const fair=transform(F.map((v,i)=>v+F[i^S]))
  const asymmetric=transform(F.map((v,i)=>2*v+F[i^S]))
  const even=indices.filter(i=>parity(i&S)===1)
  assert.equal(even.length,4)
  assert.deepEqual(indices.filter(i=>fair[i]!==0),even)
  assert.ok(asymmetric.every(v=>v>0))
}
report.parity={commonDenominator:1155,all,flipAt3Doubled:transform(F.map((v,i)=>v+F[i^1]))}

const small=modes(0.1),large=modes(1)
assert.ok(small[6]<-0.15&&small.slice(0,6).every(x=>x>0))
assert.ok(large.every(x=>x>0))
close(large[6],436/1155)
report.gaussian={small,large}

// VI, Theorem E.2(ii), in units of log 2. Compare with the exact contrast
// on the folded square of Proposition 3.1 at two integer weights.
const quadratic=(z,M)=>dot(z,M.map(r=>dot(r,z)))
const flags=indices.slice(0,4).map(i=>indices.slice(0,4).map(j=>i===j?0:i===3||j===3?0.5:2))
assert.equal(quadratic([1,1,1,-3],flags),3)
const square=[0,2,3,5]
assert.equal(quadratic([1,-1,-1,1],square.map((_,i)=>square.map((__,j)=>square[i^j]**2))),8*2*3)
report.contrasts={xorInLog2Units:3,foldedSquare:48}

// Equal-height cost in II, Lemma 5.10, compared with a length. The
// all-four derivative is strictly negative on the balanced example.
const [a,b,c]=[3,5,11].map(Math.log)
assert.ok(a+b>c&&a*a+b*b<c*c)
const derivative=sum(balanced[0].map((v,i)=>-Math.log(v)*parity(i)))
close(derivative,-2*a)
report.cost={twiceMidpointInterval:a*a+b*b-c*c,costMode:a+b-c,derivative}

// With G diagonal in the character basis, coupling a positive mode to
// a negative one by a skew term preserves the sign of the determinant.
const logModes=indices.slice(1).map(k=>-0.5*sum(balanced[0].map((q,i)=>Math.log(q)**2*parity(i&k))))
assert.ok(logModes[6]<0&&logModes.slice(0,6).every(x=>x>0))
for(const t of [0,1,4]){
  for(const [h,g] of [[logModes[0],logModes[6]],[large[0],large[6]]]){
    const A=[[-h,-t*g],[t*h,-g]]
    const determinant=A[0][0]*A[1][1]-A[1][0]*A[0][1]
    close(determinant,(1+t*t)*h*g)
    if(g<0)assert.ok(determinant<0)
    else assert.ok(determinant>0&&A[0][0]+A[1][1]<0)
  }
}
report.linearSystem={logModes,skewCouplings:[0,1,4],rightHalfPlane:[1,0]}
console.log(JSON.stringify({scope:'Finite examples only. Double precision for transcendental functions and row-space checks.',...report},null,2))
