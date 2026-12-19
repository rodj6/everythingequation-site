import test from 'node:test'
import assert from 'node:assert/strict'
import {
  angular,choices,congruence,costs,fourDimMod8Table,globalTwinsM5,inspectLatticePoint,literalImageLattice,
  neighborDecodingExamples,planeTableCounts,preparations,primeReturnIterate,primeReturnMatrix,primes,
  readoutLossModel,representatives,residues,returnPrimes,smithProfileSeries,spectrum
} from '../../src/app/arithmetic/calculations.ts'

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
test('Paper IV, §1.1 Fig. 1, literal integral image vs rational saturation on [-4,4]x[-3,3]',()=>{
 const g3=literalImageLattice(3)
 assert.equal(g3.totalCount,63)
 assert.equal(g3.literalCount,21)
 assert.equal(g3.saturationAdded,42)
 const lit=inspectLatticePoint(2,1,3)
 assert.equal(lit.literal,true)
 assert.equal(lit.liftW3Num,-1)
 assert.equal(lit.liftW3Den,1)
 const off=inspectLatticePoint(1,0,3)
 assert.equal(off.literal,false)
 assert.equal(off.liftW3Num,-1)
 assert.equal(off.liftW3Den,3)
 for(let m=1;m<=12;m++){
  const gm=literalImageLattice(m)
  assert.equal(gm.literalCount+gm.saturationAdded,63)
  assert.equal(gm.index,m)
 }
})
test('Paper IV, §§2.4, 3.3, 4.1-4.2, optimal designs, neighbour decoding and m=5 twins',()=>{
 const nb=neighborDecodingExamples()
 assert.deepEqual(nb.lastExponents,[4,5,5])
 assert.equal(nb.loneExp,3)
 assert.equal(nb.withUnitExp,2)
 const t12=planeTableCounts(12)
 assert.deepEqual(t12.d6At222000,{count:'(2,2,2,0,0,0)',D:12,G2:12,G3:144})
 assert.equal(t12.d5CalibrationL2.rawD,4)
 assert.equal(t12.d5CalibrationL2.calibratedD,2)
 assert.equal(preparations['one-row'].oneRowBases,84)
 assert.equal(preparations['one-row'].oneRowNonunitG2,0)
 assert.equal(preparations.d6.quotientVector,'(0, 1, 1, 1, -, 1)')
 assert.equal(preparations.d5.quotientVector,'(-2, 1, -1, -, 1)')
 const twins=globalTwinsM5()
 assert.equal(twins.twoRowCount,40)
 assert.deepEqual(twins.orbits,[1,2])
 assert.equal(twins.locallyIsomorphicAtAllPrimes,true)
 assert.equal(twins.globallyIsomorphicOverZ,false)
 const prof=smithProfileSeries('P',12,2,4)
 assert.deepEqual(prof.map(r=>r.alphaNum),[0,1,2,2,2])
 assert.deepEqual(prof.map(r=>r.zetaNum),[0,0,0,0,0])
})
test('Paper VI, §11 Theorem 11.1, five-coordinate prime return rotations and obstructions',()=>{
 for(const p of returnPrimes){
  const m=primeReturnMatrix(p,'valid')
  assert.equal(m.gramConstant,true)
  assert.equal(m.wTPw,p===2?3:2*p-2)
  assert.notEqual(m.wTPwModP,0)
  for(let k=0;k<=8;k++){
   const res=primeReturnIterate(p,k,'p2-u1','valid')
   assert.equal(res.step.primitive,true,`p=${p}, k=${k} must be primitive`)
   assert.equal(res.step.normMatches,true,`p=${p}, k=${k} norm2 must equal p^(2k)`)
   assert.deepEqual(res.step.smithOrders,[-k,0,0,0,k])
   assert.equal(res.step.npk,Math.max(0,k-2))
   assert.equal(res.step.shortfall,Math.min(k,2))
  }
  // Drop P: pure reflection squares to identity -> bounces at k = 2
  const bounced=primeReturnIterate(p,2,'p2-u1','drop-p')
  assert.equal(bounced.step.primitive,false)
  assert.equal(bounced.step.content,String(p*p))
  assert.deepEqual(bounced.step.vector,[String(p*p),'0','0','0','0'])
 }
 // Odd-prime P at p=2 kills rank-1 square mod 2 (w^t P w = 2)
 const bad2=primeReturnIterate(2,2,'p2-u1','odd-p-at-2')
 assert.equal(bad2.meta.wTPw,2)
 assert.equal(bad2.meta.wTPwModP,0)
 assert.equal(bad2.step.primitive,false)
 // Plane t=(2,0), q=4 (p=2, k=2): squared covolumes 5 vs 20, gain log 2
 const q4=primeReturnIterate(2,2,'plane-q4','valid')
 assert.equal(q4.series[0].covolumeSq,5)
 assert.equal(q4.step.covolumeSq,20)
 assert.equal(q4.step.npk,1)
 // 4D mod-8 obstruction: no primitive tuple sums to 0 mod 8
 const mod8=fourDimMod8Table()
 assert.equal(mod8.length,5)
 assert.equal(mod8.every(r=>!r.primitiveAllowed),true)
 assert.equal(mod8[0].hitsZeroMod8,true)
 assert.equal(mod8.slice(1).every(r=>!r.hitsZeroMod8),true)
})
test('Paper VI, §5 Prop. 5.1 & Thm. 5.2, unsigned vs signed readout loss and exact q=2 sharpness',()=>{
 const r1=readoutLossModel(1)
 assert.equal(r1.status,'unsigned-excess')
 near(r1.alpha,1)
 near(r1.h4Bound,Math.log(4))
 near(r1.h4Bound,2*r1.h4LimitLoss)
 const r2=readoutLossModel(2)
 assert.equal(r2.status,'sharp')
 near(r2.alpha,0.5)
 near(r2.h4Bound,r2.h4LimitLoss)
 near(r2.h4Gap,0)
 near(r2.h2GibbsBound,r2.h2TrueLoss)
 const r4=readoutLossModel(4)
 assert.equal(r4.status,'violated')
 assert.equal(r4.refutedAtFiniteS1,true)
 assert.ok(r4.h4FiniteLoss>0.526&&r4.h4FiniteLoss<0.527)
 assert.ok(r4.h4Bound>0.346&&r4.h4Bound<0.347)
})
