import {test} from 'node:test'
import assert from 'node:assert/strict'
import {energies, rayExperiment, imageExperiment} from '../../src/lib/discovery-experiments.ts'

const near=(a,b)=>assert.ok(Math.abs(a-b)<2e-12,a+' differs from '+b)
const norm=([a,b])=>a*a+b*b
const sum = a => a.reduce((s,v)=>s+v,0)
const total = a => [0,1].map(i=>sum(a.map(v=>v[i])))
const times = ([x,y],[a,b])=>[x*a-y*b,x*b+y*a]

test('Six levels. Forward projection of the whole ray at each slider position',()=>{
  const positive = a=>a.flatMap((x,i)=>a.slice(0,i).map(y=>x-y)).sort((a,b)=>a-b)
  assert.deepEqual(positive(energies[0]),[1,2,3,4,5,6,7,8,9,10,11,12,13,16,17])
  assert.deepEqual(positive(energies[1]),positive(energies[0]))
  assert.notDeepEqual(energies[0],energies[1].map(k=>17-k).reverse())
  for(let j=0;j<=480;j++){
    const t=j*Math.PI/480
    const experiments=energies.map(list=>{
      const u=list.map(e=>[Math.cos(e*t),-Math.sin(e*t)])
      const a=1/Math.sqrt(list.length)
      const state=u.map(z=>z.map(v=>a*v))
      const projection=total(state).map(v=>a*v)
      const complement=state.map(z=>z.map((v,i)=>v-a*projection[i]))
      const projected=total(complement.map((z,i)=>times(z,u[i]))).map(v=>a*v)
      const {single,joint}=rayExperiment(list,t)
      near(single,norm(projection))
      near(joint,norm(projected))
      near(single+sum(complement.map(norm)),1)
      assert.ok(joint>=0 && single+joint<=1+1e-12)
      return single
    })
    near(...experiments)
  }
})

test('Exact joint probabilities at π/4 using integer coefficients modulo z⁸−1',()=>{
  // z = exp(−iπ/4). Coefficients of the joint amplitude times 36.
  for(const [j,E] of energies.entries()){
    const amplitude=Array(8).fill(0)
    for(const e of E){
      amplitude[(2*e)%8]+=6
      for(const f of E)amplitude[(e+f)%8]--
    }
    const power=amplitude.map((_,k)=>sum(amplitude.map((v,i)=>v*amplitude[(i+k)%8])))
    const rational=power[0]-power[4]
    const radical=(power[1]+power[7]-power[3]-power[5])/2
    assert.deepEqual([rational,radical],[276,j?-96:96])
    near(rayExperiment(E,Math.PI/4).joint,(23+(j?-8:8)*Math.SQRT2)/108)
  }
})

test('Heat-Ratio Law §11. Enumerate all characters, ordered pairs and image sizes',()=>{
  // Dual of C₂ ⊕ C₄ ⊕ C₄. A character is indexed by three residues.
  const depth=[]
  for(let a=0;a<2;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++){
    const order=[1,2,4].find(n=>!(a*n%2||b*n%4||c*n%4))
    depth.push(Math.log2(order))
  }
  const differences=depth.flatMap((x,i)=>depth.flatMap((y,j)=>i===j?[]:[x-y]))
  assert.equal(differences.length,992)
  const frequencies=[-2,-1,0,1,2].map(s=>differences.filter(z=>z===s).length)
  assert.deepEqual(frequencies,[24,175,594,175,24])
  for(const unit of [true,false]){
    const diagonal=unit?[1,2,4,4]:[2,4,4]
    assert.deepEqual(imageExperiment(unit,4).returns,unit?[0,1,3,7,11]:[0,0,1,4,7])
    for(let k=0;k<=5;k++){
      const r=imageExperiment(unit,k)
      assert.deepEqual(r.characters,[1,7,24])
      assert.deepEqual(r.directions,[+unit,1,2])
      assert.deepEqual(r.counts,frequencies)
      const outputs=diagonal.reduce((n,d)=>n*new Set(Array.from({length:2**k},(_,i)=>(i*d)%2**k)).size,1)
      assert.equal(2**r.value,outputs)
      assert.equal(imageExperiment(true,k).value-imageExperiment(false,k).value,k)
    }
  }
})
