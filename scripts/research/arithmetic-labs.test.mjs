// Independent finite checks of the two integral-image papers' interactive models.
// Run with Node 24 alongside arithmetic.test.mjs (dial and Papers I and III).
import test from 'node:test'
import assert from 'node:assert/strict'
import {
  fourDimMod8Table,inspectLatticePoint,literalImageLattice,preparations,
  primeReturnIterate,planeTableCounts,globalTwinsM5,smithProfileSeries,
  readoutLossModel,neighborDecodingExamples
} from '../../src/app/arithmetic/calculations.ts'

const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-12, a+' differs from '+b)
const gcd=(a,b)=>b?gcd(b,a%b):a<0?-a:a
const det=m=>m.length===1?m[0][0]:m[0].reduce((s,x,j)=>{
  if (!x) return s
  const t=x*det(m.slice(1).map(r=>r.filter((_,i)=>i!==j)))
  return j%2?s-t:s+t
},typeof m[0][0]==='bigint'?0n:0)
const combinations=(n,k,start=0)=>{
  if (!k) return [[]]
  const out=[]
  for(let i=start;i<=n-k;i++)
    for (const rest of combinations(n,k-1,i+1)) out.push([i,...rest])
  return out
}
const multiplicity=(n,p)=>{
  let t=0
  while(n && n%p===0n){t++; n/=p}
  return t
}
const dot=(a,b)=>a.map((x,i)=>x*b[i]).reduce((x,y)=>x+y)
const transpose=m=>m[0].map((_,i)=>m.map(row=>row[i]))
const product=(a,b)=>a.map(row=>transpose(b).map(col=>dot(row,col)))

test('IV §1.1, all 756 quotient points and reduced lifts',()=>{
  for(let m=1;m<=12;m++){
    const grid=literalImageLattice(m)
    assert.equal(new Set(grid.points.map(pt=>[pt.x,pt.y].join())).size,63)
    let count=0
    for(let x=-4;x<=4;x++)for(let y=-3;y<=3;y++){
      const pt=grid.points.find(a=>a.x===x&&a.y===y)
      assert.deepEqual(pt,inspectLatticePoint(x,y,m))
      assert.equal((x+y)*pt.liftW3Den+m*pt.liftW3Num,0)
      assert.equal(gcd(pt.liftW3Den,pt.liftW3Num),1)
      assert.ok(pt.liftW3Den>0)
      assert.equal(pt.coset,x+y-m*Math.floor((x+y)/m))
      const possible=Array.from({length:15},(_,i)=>i-7).some(z=>x+y+m*z===0)
      assert.equal(pt.literal,possible)
      if(possible)count++
    }
    assert.deepEqual([grid.literalCount,grid.saturationAdded],[count,63-count])
  }
})

// Rebuild grouped maximal minors without executing archived code. Columns below
// form integral bases for each kernel and carry the designated slot directions.
const H=[[1,0,0],[0,1,0],[0,0,1]]
const U=[[0,1,0],[0,0,1]], V=[[1,0,0],[0,0,1]]
const e=[1,0], f=[0,1], ef=[1,1]
function table(slots){
  const columns=slots.flatMap(([d,v],i)=>v.map(col=>({i,a:d.flatMap(q=>col.map(x=>q*x))})))
  const divisors={}
  const trial=combinations(columns.length,columns[0].a.length)
  for(const choice of trial){
    const count=Array(slots.length).fill(0)
    const determinant=det(choice.map(j=>{
      const {a,i}=columns[j]
      count[i]++
      return a
    }))
    if(determinant) divisors[count]=gcd(divisors[count]??0,determinant)
  }
  return {divisors,trials:trial.length}
}

test('IV §§2–4, grouped minors for each plane setting, calibrated lines, and the distinct seven-slot twins',()=>{
  for(const m of [1,2,3,6,12]){
    const W=[[1,-1,0],[0,-m,1]]
    const one=table([[ [1],U ],[ [1],V ],[ [1],W ],[ [1],H ]])
    assert.equal(one.trials,preparations['one-row'].oneRowBases)
    assert.equal(Object.keys(one.divisors).length,preparations['one-row'].countsP)
    assert.ok(Object.values(one.divisors).every(n=>n===1))
    for(const id of ['d5','d6']){
      const prep=preparations[id]
      const t=table(prep.slots.map(({direction,label})=>[direction,{U,V,W,H}[label]]))
      assert.equal(Object.keys(t.divisors).length,prep.countsP)
      const minors=prep.slots.flatMap(a=>prep.slots.map(b=>Math.abs(det([a.direction,b.direction]))))
      assert.equal(Math.max(...minors),prep.maxMinor)
      const D=id==='d6'?t.divisors['2,2,2,0,0,0']:t.divisors['2,2,2,0,0']
      assert.equal(D,m)
      if(id==='d6'){
        const {d6At222000:row}=planeTableCounts(m)
        assert.equal(D,row.D)
        // The unit neighbour makes the clipped cost explicit at each prime.
        assert.equal(t.divisors['2,2,1,0,1,0'],1)
        assert.equal(row.G2,D);assert.equal(row.G3,D*row.G2)
      }
      const lines={U:[H[0]],V:[H[1]],W:[[1,1,m]],H}
      const tl=table(prep.slots.map(({direction,label})=>[direction,lines[label]]))
      assert.equal(Object.keys(tl.divisors).length,prep.countsL)
      if(id==='d5'&&m===2)assert.equal(tl.divisors['1,1,1,3,0'],planeTableCounts(m).d5CalibrationL2.rawD)
    }
  }
  const twins=globalTwinsM5()
  const tables=[1,2].map(b=>{
    const u=[H[0]],v=[H[1]],w=[[1,b,5]]
    return table([[e,u],[f,v],[ef,w],[e,v],[e,w],[e,H],[f,H]]).divisors
  })
  assert.equal(Object.keys(tables[0]).length,twins.twoRowCount)
  assert.deepEqual(tables[0],tables[1])
  assert.equal([1,4].includes(2),twins.globallyIsomorphicOverZ)
  for(const [i,powers] of [[0,2,3],[2,2,3],[0,2,4]].entries()){
    const [x,y,a]=powers
    assert.equal(neighborDecodingExamples().lastExponents[i],Math.ceil((3*a+Math.min(x,y))/2)-1)
  }
})

test('IV §3, profile numerators from counting solutions mod prime powers',()=>{
  for(const m of [1,2,3,5,6,12])for(const p of [2,3,5])for(const k of [0,1,2,3,4]){
    const n=p**k
    // Plane intersection requires x=y=0 and mz=0. For lines the first
    // two coordinates are free, so only the third-coordinate index remains.
    const z=Array.from({length:n},(_,i)=>(i*m)%n)
    near(smithProfileSeries('P',m,p)[k].alphaNum,Math.log(z.filter(x=>!x).length)/Math.log(p))
    near(smithProfileSeries('L',m,p)[k].zetaNum,Math.log(n/new Set(z).size)/Math.log(p))
  }
})


// Direct Smith calculation by all minor sizes, independent of the rotation's
// special symmetry and the implementation's simplified orders.
function smith(matrix,p,k){
  let previous=0
  return [1,2,3,4,5].map(size=>{
    const pos=combinations(5,size)
    let d=0n
    for(const rows of pos)for(const cols of pos){
      d=gcd(d,det(rows.map(i=>cols.map(j=>matrix[i][j]))))
    }
    assert.ok(d>0n)
    const cumulative=multiplicity(d,p)
    const order=cumulative-previous-k
    previous=cumulative
    return order
  })
}
test('VI §11, direct matrix products and all determinantal divisors, every obstruction, map and depth',()=>{
  for(const p of [2,3,5,7]) for(const mode of ['valid','drop-p','odd-p-at-2']){
    const b=BigInt(mode==='odd-p-at-2'?2:p)
    const I=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>BigInt(i===j)))
    const {w}=primeReturnIterate(p,0,'plane-q4',mode).meta
    assert.equal(dot(w,w),Number(2n*b))
    const R=I.map((row,i)=>row.map((v,j)=>b*v-BigInt(w[i]*w[j])))
    const P=I.map(row=>row.slice())
    if(mode!=='drop-p'){
      if(mode==='valid'&&b===2n) [P[3],P[4]]=[P[4],P[3]]
      else P[0][0]=-1n
    }
    const M=product(R,P)
    assert.equal(det(M),(mode==='drop-p'?-1n:1n)*b**5n)
    let power=I
    for(let k=0;k<=8;k++){
      const orders=smith(power,b,k)
      const vector=power.map(row=>row[0])
      const content=vector.reduce(gcd,0n)
      const q=b**BigInt(k)/content
      for(const id of ['p2-u1','p2-u05','plane-q4']){
        const {meta,step,series}=primeReturnIterate(p,k,id,mode)
        assert.deepEqual(meta.matrix,M)
        assert.equal(meta.pUsed,Number(b))
        assert.deepEqual(step.vector,vector.map(String))
        assert.equal(BigInt(step.content),content)
        assert.equal(BigInt(step.norm2),dot(vector,vector))
        assert.deepEqual(step.smithOrders.map(v=>v||0),orders)
        const image=q/gcd(q,id==='plane-q4'?2n:b*b)
        const mass=id==='p2-u05'?0.5:1
        const length=mass*multiplicity(image,b)
        assert.equal(step.npk,length)
        assert.equal(series[k].npk,length)
        assert.equal(step.shortfall,k*mass-length)
        if(id==='plane-q4') assert.equal(BigInt(step.covolumeSq),5n*image*image)
      }
      power=product(M,power)
    }
  }
})

test('VI §11, full mod-8 obstruction by all 4096 residue vectors',()=>{
  const groups=Array.from({length:5},()=>new Set())
  for(let x=0;x<4096;x++){
    const v=[0,3,6,9].map(offset=>(x>>offset)&7)
    groups[v.filter(n=>n%2).length].add(dot(v,v)%8)
  }
  for (const row of fourDimMod8Table()){
    assert.deepEqual(row.possibleSumsMod8,[...groups[row.oddCount]].sort())
    assert.equal(row.primitiveAllowed,false)
  }
})

test('VI §5, all 31 readout settings against the four Smith orders and row norms',()=>{
  const H4=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]
  const limit=Math.log(Math.abs(det(H4)))/4
  const finite=-Math.log([0,1,1,2].map(e=>Math.exp(-e)/4).reduce((x,y)=>x+y))*Math.log(2)
  for(let i=10;i<=40;i++){
    const q=i/10, model=readoutLossModel(q)
    const proposed=Math.log(H4[0].map(a=>Math.abs(a)**q).reduce((x,y)=>x+y)**(1/q))
    near(model.h4FiniteLoss,finite); near(model.h4LimitLoss,limit)
    near(model.h4Bound,proposed)
    near(model.h2GibbsBound,2*Math.log(2**(1/q)))
    near(model.v3Bound,Math.log(3**(1/q)))
    assert.equal(model.refutedAtFiniteS1,proposed<finite)
    assert.equal(model.status,i<20?'unsigned-excess':i>20?'violated':'sharp')
  }
})

