// Private reproducibility checks for discovery-findings.md. Exact integer
// witnesses test a step of the proposed comparison, never its whole transfer.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const snapshot=JSON.parse(readFileSync(new URL('./discovery-checks.json',import.meta.url)))
const candidate=(id,source,target)=>{
  const row=snapshot.examples.find(x=>x.id==='discovery-'+id)
  assert.equal(row?.status,'proposed')
  assert.ok(row.sources.includes(source))
  assert.equal(row.target,target)
  return row.id
}

const recovery=candidate('c69922feb9dac5d1','spectral-profiles:theorem:7.2','unsharpness:theorem:7.1')
// Work at scale 8 so that neither roots nor the polynomial need floating point.
const roots=[4n,2n,1n,1n]
const sums=roots.map((_,i)=>roots.reduce((s,r)=>s+r**BigInt(i+1),0n))
assert.deepEqual(sums,[8n,22n,74n,274n])
const elementary=[1n]
for (let k=1;k<=roots.length;k++){
  let numerator=0n
  for(let j=1;j<=k;j++)numerator+=(j%2?1n:-1n)*elementary[k-j]*sums[j-1]
  assert.equal(numerator%BigInt(k),0n)
  elementary.push(numerator/BigInt(k))
}
assert.deepEqual(elementary,[1n,8n,21n,22n,8n])
const poly=x=>elementary.reduce((s,c,i)=>s*x+(i%2?-c:c),0n)
for(const x of roots)assert.equal(poly(x),0n)
assert.equal(4n-3n*elementary[1]+2n*elementary[2]-elementary[3],0n)
console.log(recovery,'Newton coefficients',elementary)

const rank=candidate('70cc350ca4b1f628','observable-quotients-and-exact-projected-dynamics:proposition:7.7','covariance-bounds:theorem:4.2')
const diagonal=[2n,5n,7n], z=[1n,1n,0n]
const row=i=>diagonal.map((x,j)=>x**BigInt(i)*z[j])
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n)
const h=[0,1,2,3].map(i=>dot(row(i),z))
const gram=[0,1].map(i=>[0,1].map(j=>dot(row(i),row(j))))
assert.deepEqual(h,[2n,7n,29n,133n])
assert.deepEqual(gram,[[h[0],h[1]],[h[1],h[2]]])
assert.equal(h[0]*h[2]-h[1]**2n,9n)
assert.deepEqual(row(2),row(1).map((x,j)=>7n*x-10n*z[j]))
console.log(rank,'Gram matrix',gram,'moments',h)

const obstruction=candidate('331593dc56c95571','spectral-profiles:proposition:7.1','problem-universal-spectral-fingerprint:ingredient:spectral-identification')
const a=[0,1,4,10,12,17], b=[0,1,8,11,13,17]
const differences=xs=>xs.flatMap((x,i)=>xs.slice(i+1).map(y=>y-x)).sort((x,y)=>x-y)
const normal=xs=>xs.map(x=>x-xs[0])
const reflected=xs=>xs.map(x=>xs.at(-1)-x).reverse()
assert.deepEqual(differences(a),differences(b))
assert.deepEqual(differences(a),[1,2,3,4,5,6,7,8,9,10,11,12,13,16,17])
assert.notDeepEqual(normal(a),normal(b))
assert.notDeepEqual(reflected(a),normal(b))
console.log(obstruction,'same positive differences',differences(b))

// Check the linear quotient against the actual symbol matrices in (5.2).
// Write A_b=S_b/64, its two-state quotient as R_b/32, and pi=P/2.
const four=candidate('4e50bf632f24cd84','observable-completion:theorem:5.2','shadow-theory-and-consciousness:assumption:16.4')
const S=[[[6,42,0,0],[4,12,0,0],[5,27,0,0],[0,22,10,0]],
         [[12,4,0,0],[42,6,0,0],[27,5,0,0],[22,0,10,0]]]
const R=[[[3,21],[2,6]],[[6,2],[21,3]]]
const P=[[2,0],[0,2],[1,1],[1,1]]
const product=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((v,x,k)=>v+x*b[k][j],0)))
const sum=xs=>xs.reduce((v,x)=>v+x,0)
assert.deepEqual(P.map(sum),[2,2,2,2])
for(const i of [0,1,2,3])assert.equal(sum(S[0][i])+sum(S[1][i]),64)
for(const i of [0,1])assert.deepEqual(product(S[i],P),product(P,R[i]).map(row=>row.map(x=>2*x)))
assert.deepEqual(P[2],P[3])
assert.deepEqual(S[0].slice(2).map(row=>sum(row.slice(2))),[0,10])
console.log(four,'two exact intertwining identities, class numerators 0 and 10 over 64')

