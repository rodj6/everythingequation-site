// Direct enumeration against the closed forms used by the experiments on /reflective.
import assert from 'node:assert/strict'
import test from 'node:test'
import {assignments,candidateOrders,comparison,energies,heatLaw,multiplicities,observed,occupied,order,reconstruct,returnAt,shells,smithDepths} from '../../src/app/reflective/calculations.ts'

test('Paper I (1): returns count the image, and second differences count the pivots',()=>{
 for(let a=-3;a<=4;a++)for(let b=-2;b<=3;b++)for(let c=-2;c<=2;c++)for(const d of [-4,0,1,2,6])for(const p of [2,3]){
  const m=[[a,b],[c,d]],depths=smithDepths(m,p)
  for(let k=1;p**k<=9;k++)
   assert.equal(occupied(m,p**k).flat().filter(Boolean).length,p**returnAt(depths,k),JSON.stringify([m,p,k]))
  const returns=Array.from({length:12},(_,i)=>returnAt(depths,i+1)),seen=multiplicities(returns)
  for(let j=0;j<11;j++)assert.equal(seen[j],depths.filter(e=>e===j).length)
 }
})
test('Monograph (1.1): the two axes give one table',()=>{
 const A=[[2,0],[0,0]],B=[[0,0],[2,0]]
 for(const p of [2,3,5])assert.deepEqual(smithDepths(A,p),smithDepths(B,p))
 assert.deepEqual([1,2,3].map(k=>2**returnAt(smithDepths(A,2),k)),[1,2,4])
 assert.notDeepEqual(occupied(A,5),occupied(B,5))
})
// Characters of a product of cyclic groups, one by one.
function direct(group){
 const cyclic=group.flatMap(g=>g.parts.map(a=>({p:g.p,q:g.p**a,rate:g.rate})))
 let chars=[[]]
 for(const c of cyclic)chars=chars.flatMap(x=>Array.from({length:c.q},(_,k)=>[...x,k]))
 const level=(k,p,q)=>{let v=0;for(let r=q;r>1&&k*(q/r)%1===0;r/=p){if(k%q===0)return 0;if(k%r===0)break;v++}
  let o=1;while(k*o%q)o*=p;return Math.round(Math.log(o)/Math.log(p))}
 const E=chars.map(x=>group.reduce((s,g)=>s+g.rate*Math.max(0,...cyclic.map((c,i)=>c.p===g.p?level(x[i],c.p,c.q):0)),0))
 const counts=[]
 for(let i=0;i<E.length;i++)for(let j=0;j<E.length;j++)if(i!==j&&E[j]>=E[i])counts[E[j]-E[i]]=(counts[E[j]-E[i]]??0)+1
 return Array.from(counts,x=>x??0)
}
const g=(...rows)=>rows.map(([p,parts,rate])=>({p,parts,rate}))
test('Paper II (2): laws agree with a list of every pair of characters',()=>{
 for(const x of [g([2,[1],1],[3,[1],1]),g([2,[2],1]),g([2,[1,1],1]),g([2,[2,1],1],[3,[1],2]),g([2,[3],2],[3,[1],1]),g([3,[1,1],2],[5,[1],3]),g([2,[2,2],1])])
  assert.deepEqual(heatLaw(x).counts,direct(x))
 assert.deepEqual(shells(2,[2,1]),[1,3,4])
})
test('Paper II Section 10: the printed tables and their unique inverses',()=>{
 const small=heatLaw(g([2,[1],1],[3,[1],1]))
 assert.deepEqual(small.counts,[8,9,2]);assert.equal(small.pairs,30)
 assert.deepEqual(candidateOrders(observed(small)),[6,10,15])
 const large=heatLaw(g([2,[2,1],1],[3,[1],2]))
 assert.deepEqual(large.counts,[122,105,72,30,8]);assert.equal(large.pairs,552)
 assert.deepEqual(observed(large),[[61,276],[35,184],[3,23],[5,92],[1,69]])
 assert.deepEqual(candidateOrders(observed(large)),[24])
 for(const x of [g([2,[1],1],[3,[1],1]),g([2,[2,1],1],[3,[1],2]),g([2,[1,1,1],1]),g([2,[3],1],[3,[1],1]),g([2,[2],2],[3,[1],1],[5,[1],1])]){
  const back=reconstruct(observed(heatLaw(x)))
  assert.deepEqual(back,[x]);assert.equal(order(back[0]),order(x))
 }
 assert.equal([...energies(g([2,[2,1],1],[3,[1],2])).values()].reduce((a,b)=>a+b),24)
})
test('Monograph Example 22.2: signed comparisons',()=>{
 // The printed fraction is 2737/4913. The site reduces it.
 assert.deepEqual(comparison([4,1,0,0]),[2737/17,4913/17])
 assert.deepEqual(comparison([3,2,2,0]),[-143,4913])
 assert.deepEqual(comparison([1,2,3,4]),comparison([1,2,3,-4]))
 assert.deepEqual(comparison([1,0,0,0]),[1,1])
 // The twelve lifts of the mark change nothing. A quarter turn about an axis reverses the cycle.
 for(const q of [[0,1,0,0],[0,0,1,0],[1,1,1,1],[1,-1,1,-1]])assert.deepEqual(comparison(q),[1,1])
 for(const q of [[1,1,0,0],[0,1,1,0]])assert.deepEqual(comparison(q),[-1,1])
 // (22.5): H = 5N³ − 20 N P₄ + 16 P₆ for every small integral quaternion.
 for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let d=0;d<=3;d++){
  const q=[a,b,c,d],P=j=>q.reduce((s,x)=>s+x**j,0),N=P(2);if(!N)continue
  const [x,y]=comparison(q);assert.equal(x*N**3,y*(5*N**3-20*N*P(4)+16*P(6)))
 }
})
test('Monograph Proposition 46.3: a ring of reports has a common witness exactly when an even number differ',()=>{
 for(const n of [3,4,5])for(let bits=0;bits<2**n;bits++){
  const reports=Array.from({length:n},(_,i)=>Boolean(bits>>i&1))
  const solutions=assignments(reports).filter(a=>!a.failures.length).length
  assert.equal(solutions,reports.filter(Boolean).length%2?0:2)
  // Any proper part of the ring still has a witness.
  for(let i=0;i<n;i++)assert.ok(assignments(reports).some(a=>a.failures.every(x=>x===i)))
 }
})
