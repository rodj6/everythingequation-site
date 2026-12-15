import test from 'node:test'
import assert from 'node:assert/strict'
import { angular,choices,congruence,costs,primes,representatives,residues,spectrum } from '../../src/app/arithmetic/calculations.ts'

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10, a+' differs from '+b)
test('The residue tree preserves exactly the indicated low bits',()=>{
 for(let x=0;x<32;x++){
  assert.deepEqual(residues(x),[x&1,x&3,x&7,x&15])
  assert.deepEqual(residues(x+16),residues(x))
 }
})
test('Paper III, p. 1 and Proposition 2.6, all 24 lifts',()=>{
 const example=congruence(2,2,0)
 assert.deepEqual(example.x,[[0,0,0],[-4,0,0],[-1,-4,0]])
 assert.deepEqual(example.b,[[-16,-64,-256],[-4,-16,-64],[-1,-4,-16]])
 assert.equal(example.norm2,33)
 for(const p of primes)for(const t of [1,2])for(const k of representatives.keys()){
  const {x,b,q,n,norm2,residue,delta,tensor,rx,rb}=congruence(p,t,k)
  assert.equal(q,p**(2*t))
  assert.ok(norm2>=1&&norm2<q*q)
  assert.equal(norm2,2*q+1)
  for(const m of [x,b])m.forEach((r,j)=>r.forEach((v,i)=>{
   assert.ok(Number.isSafeInteger(v)&&Number.isInteger((v-residue[j][i])/q))
   assert.ok(residue[j][i]>=0&&residue[j][i]<q)
   if(m===b&&k===0) assert.equal(v,-(n**(2+i-j)))
  }))
  assert.equal(rx,2)
  assert.equal(rb,k===0?1:2)
  near(delta,1-Math.log(norm2)/(2*Math.log(q)))
  assert.ok(rb/rx>=delta&&delta>=tensor&&tensor>0)
  near(1+3*tensor,Math.pow(2,delta))
 }
})
test('Paper III, Theorem 6.1 and Proposition 8.1, all weights and rescalings',()=>{
 for(const {matrix} of choices){
  const initial=costs(matrix,1)
  const {entry,entropy,weights,sharp,original,det}=initial
  assert.ok(det>0)
  for(let i=0;i<2;i++){
   near(weights[0][i]+weights[1][i],1)
   near(weights[i][0]+weights[i][1],1)
   for(let j=0;j<2;j++)assert.equal(weights[i][j]===0,matrix[i][j]===0)
  }
  near(sharp,Math.log(initial.l2))
  near(sharp-entry,entropy/2)
  near(original-sharp,entropy/2)
  assert.ok(Math.log(initial.l1)+1e-10>=original)
  for(const c of [.25,.5,1,2,4]){
   const {scaled,l1,l2,geometry}=costs(matrix,c)
   near(geometry.base*geometry.height,scaled)
   near(geometry.base*geometry.side,l2)
   near(Math.hypot(geometry.projection,geometry.height),geometry.side)
   near(scaled,c*det)
   const [[a,b],[d,e]]=matrix
   near(l2*l2-scaled*scaled,(a*d*c*c+b*e)**2)
   assert.ok(l2>=scaled-1e-10&&l1>=l2-1e-10)
  }
 }
 const h=costs(choices[0].matrix,1)
 near(h.det,2); near(h.l1,4); near(h.l2,2); near(h.entry,0);near(h.entropy,2*Math.log(2))
})
test('Paper III, Example 11.6, Gaussian quadrant law for all 181 angles',()=>{
 for(let a=0;a<=180;a++){
  const {rho,graph,row,w}=angular(a)
  near(w,.25+Math.asin(rho)/(2*Math.PI))
  near(1-2*w,graph);near(.5-w,row);near(2*row,graph)
 }
 near(angular(90).w,.25);near(angular(0).w,.5);near(angular(180).w,0)
})
test('Paper I, H.3, brute-force decoding distance agrees with the separation theorem',()=>{
 for(let s=0;s<=24;s++){
  const {gap,pairs}=spectrum(s)
  assert.equal(gap,s===0?0:Math.min(s+Number(s%2===0),49-2*s))
  assert.equal(new Set(pairs.map(String)).size,s===0?25:49)
 }
 assert.deepEqual(spectrum(7).pairs[7],[49,196])
 assert.deepEqual(spectrum(7).pairs[42],[49,0])
 assert.equal(spectrum(16).gap,17)
})
