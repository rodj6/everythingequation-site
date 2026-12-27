import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bestPhase, echoProbabilities, fifthProbability, smallestGap} from '../../src/lib/sounding.ts'

const near = (a,b) => assert.ok(Math.abs(a-b)<2e-12, a+' differs from '+b)
const pi = Math.PI
const abs2 = ([x,y]) => x*x+y*y
const dot = (x,y) => x.reduce((s,a,i)=>s+a*y[i],0)

test('Equation 4.3 agrees with both Lüders branches over the whole phase dial', () => {
  const levels = [0,1,3]
  for (let i=0;i<=720;i++) {
    const phase = i*pi/360
    const complex = levels.map(k=>[Math.cos(k*phase), -Math.sin(k*phase)])
    const q = echoProbabilities(phase)
    levels.forEach((j,n) => {
      const probability = branch => abs2([0,1].map(c => dot(branch,complex.map(z=>z[c]))/Math.sqrt(3)))
      const yes = levels.map(()=>1/3)
      const no = levels.map(k=>Number(j===k)-1/3)
      near(q[n],probability(yes)+probability(no))
      assert.ok(q[n]>=0 && q[n]<=1)
    })
    near(q.reduce((a,b)=>a+b,0),1)
    assert.ok(smallestGap(q)<=smallestGap(echoProbabilities(bestPhase))+1e-12)
  }
  echoProbabilities(pi/3).forEach((v,i)=>near(27*v,[8,5,14][i]))
  near(smallestGap(echoProbabilities(bestPhase)),(3+5*Math.sqrt(17))/144)
  near(smallestGap(echoProbabilities(2*pi)),0)
})

test('Theorem 9.3. Fourier construction and the unused delay', () => {
  const theta = Math.acos(Math.sqrt((29-Math.sqrt(457))/16))
  const spectrum = [(4+2*Math.cos(theta))/3, (2+2*Math.sin(theta))/3, (4-2*Math.cos(theta))/3,(2-2*Math.sin(theta))/3]
  const moment = (spectrum,j) => [Math.cos,Math.sin].map(f=>spectrum.reduce((s,w,k)=>s+w*f(j*k*pi/2),0)/4)
  for (let j=0;j<4;j++) {
    near(abs2(moment(spectrum,j)),j===0?1:1/9)
    near(abs2(moment([4/3,4/3,4/3,0],j)),j===0?1:1/9)
  }
  const weight = 1/moment(spectrum.map(w=>1/w),0)[0]
  near(weight,.5)
  for(let i=0;i<=360;i++) {
    const phase = i*pi/180
    near(fifthProbability(phase),abs2([1-weight+weight*Math.cos(phase),weight*Math.sin(phase)]))
  }
  near(fifthProbability(0),1)
  near(fifthProbability(pi/2),.5)
  near(fifthProbability(pi),0)
  near(fifthProbability(2*pi),1)
})

test('Section 10.1. First counts strictly above each rejection threshold',()=>{
  const n=10000, h=Math.sqrt(Math.log(200)/(2*n))
  const caps=[.75,(1+1/Math.sqrt(2))/2,11/12]
  assert.deepEqual(caps.map(cap=>Math.floor(n*(.98*cap+.02+.01+h))+1),[7813,8828,9447])
})
