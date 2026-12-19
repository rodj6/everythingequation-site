// Fixed-prime preprint §§1, 2, 6, 8, 11 and sequence-fields Appendix H.
// UI ranges keep every integer determinant and minor below 2^53.
export type Matrix = number[][]
export const primes = [2, 3, 5, 7]
export const representatives = ["Rank-one lift", "Change one entry", "Keep X"]
export const mod = (a:number,n:number) => ((a%n)+n)%n
export function rank3([[a,b,c],[d,e,f],[g,h,i]]: Matrix) {
  if (a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)) return 3
  if ([a*e-d*b,a*f-d*c,b*f-e*c,a*h-g*b,a*i-g*c,b*i-h*c,d*h-e*g,d*i-g*f,e*i-h*f].some(Boolean)) return 2
  return [a,b,c,d,e,f,g,h,i].some(Boolean) ? 1 : 0
}
export function congruence(p:number,t:number,choice:number){
  const n=p**t,q=n*n
  const x=[[0,0,0],[-n,0,0],[-1,-n,0]]
  const b=choice===2?x:[[-q+(choice===1?q:0),-q*n,-q*q],[-n,-q,-q*n],[-1,-n,-q]]
  const norm2=x.flat().reduce((s,v)=>s+v*v,0)
  const delta=1-Math.log(Math.sqrt(norm2))/Math.log(q)
  return {n,q,x,b,norm2,delta,rx:rank3(x),rb:rank3(b),tensor:(2**delta-1)/3,
    residue:x.map(row=>row.map(v=>mod(v,q)))}
}
export const choices = [
  {name:"Sign matrix",matrix:[[1,1],[1,-1]]},
  {name:"Unequal entries",matrix:[[2,1],[1,-2]]},
  {name:"Skew rows",matrix:[[3,1],[1,3]]},
  {name:"Diagonal",matrix:[[2,0],[0,3]]},
]
// For this menu, the squared entries normalised per row give unit column
// sums as well. The optimal weights for the two costs need not agree.
export function costs(matrix:Matrix,scale:number){
  const [[a,b],[c,d]]=matrix
  const det=Math.abs(a*d-b*c)
  const weights=matrix.map(row=>row.map(v=>v*v/row.reduce((s,x)=>s+x*x,0)))
  let entry=0,entropy=0
  weights.forEach((row,j)=>row.forEach((w,i)=>{
    if(!w) return
    entry+=w*Math.log(Math.abs(matrix[j][i]))
    entropy-=w*Math.log(w)
  }))
  const l1=(Math.abs(a)*scale+Math.abs(b))*(Math.abs(c)*scale+Math.abs(d))
  const l2=Math.hypot(a*scale,b)*Math.hypot(c*scale,d)
  // Express the second row in a frame along the first, reflecting if
  // necessary so that the area is positive. Keep lengths on a common scale.
  const base=Math.hypot(a*scale,b), side=Math.hypot(c*scale,d)
  const projection=(a*c*scale**2+b*d)/base
  const height=scale*det/base
  return {entry,entropy,original:entry+entropy,sharp:entry+entropy/2,det,weights,l1,l2,scaled:scale*det,
    geometry:{base,side,projection,height}}
}
export function angular(degrees:number){
  const graph=degrees/180,row=graph/2
  return {rho:Math.cos(degrees*Math.PI/180),graph,row,w:.5-row}
}
export function spectrum(shift:number){
  const d=(x:number)=>Math.min(mod(x,49),mod(-x,49))**2
  const pairs=Array.from({length:49},(_,x)=>[d(x),d(x+shift)])
  let gap=Infinity
  for(const [i,a] of pairs.entries())for(const b of pairs.slice(i+1))
    gap=Math.min(gap,Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])))
  return {pairs,gap}
}
export const ringSizes=[2,4,8,16]
export function residues(x:number){return ringSizes.map(n=>mod(x,n))}

// Paper IV (integral-images) §§1.1, 2.4, 3, 4 and Appendix B.
export function gcdInt(a:number,b:number):number{
  let x=Math.abs(a),y=Math.abs(b)
  while(y){const t=x%y;x=y;y=t}
  return x
}
export function vPrime(n:number,p:number):number{
  if(n===0)return Infinity
  let x=Math.abs(n),k=0
  while(x%p===0){x=Math.trunc(x/p);k++}
  return k
}
export function primeFactors(n:number):number[]{
  let x=Math.abs(n),f=2
  const out:number[]=[]
  while(f*f<=x){
    if(x%f===0){out.push(f);while(x%f===0)x=Math.trunc(x/f)}
    f++
  }
  if(x>1)out.push(x)
  return out
}

export interface LatticePoint{
  x:number
  y:number
  coset:number
  literal:boolean
  liftW3Num:number
  liftW3Den:number
  liftW3Text:string
}
export function inspectLatticePoint(x:number,y:number,m:number):LatticePoint{
  const sum=x+y
  const coset=mod(sum,m)
  const literal=coset===0
  const g=gcdInt(sum,m)
  const liftW3Num=-sum/g
  const liftW3Den=m/g
  const liftW3Text=liftW3Den===1?String(liftW3Num).replace("-","−"):`${String(liftW3Num).replace("-","−")}/${liftW3Den}`
  return {x,y,coset,literal,liftW3Num,liftW3Den,liftW3Text}
}
export function literalImageLattice(m:number){
  const points:LatticePoint[]=[]
  let literalCount=0
  for(let y=3;y>=-3;y--){
    for(let x=-4;x<=4;x++){
      const pt=inspectLatticePoint(x,y,m)
      if(pt.literal)literalCount++
      points.push(pt)
    }
  }
  const totalCount=points.length
  const saturationAdded=totalCount-literalCount
  return {m,points,literalCount,saturationAdded,totalCount,index:m,pairwiseSumRank:3,modPRankIndependent:true}
}

export type PrepId="one-row"|"d6"|"d5"
export type PresetId="planes"|"neighbour"|"twins"

export interface SlotSpec{
  index:number
  label:string
  direction:[number,number]
  inKernelFrame:boolean
  isContractedH:boolean
  quotientMultiplier:string
}
export interface PrepSummary{
  id:PrepId
  name:string
  rows:number
  slotsCount:number
  tu:boolean
  maxMinor:number
  summary:string
  projectionRule:string
  quotientVector:string
  slots:SlotSpec[]
  countsP:number
  countsL:number
  oneRowBases?:number
  oneRowNonunitG2?:number
}

export const preparations:Record<PrepId,PrepSummary>={
  "one-row":{
    id:"one-row",
    name:"One row",
    rows:1,
    slotsCount:4,
    tu:true,
    maxMinor:1,
    summary:"The four slots all act on a single copy of H. Every feasible count for P(m) has divisor one.",
    projectionRule:"No second row to contract; pairwise saturated sums fill Z^3 in one row.",
    quotientVector:"(1, 1, 1, 1) (blind to m)",
    slots:[
      {index:1,label:"U",direction:[1,0],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
      {index:2,label:"V",direction:[1,0],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
      {index:3,label:"W",direction:[1,0],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
      {index:4,label:"H",direction:[1,0],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
    ],
    countsP:17,
    countsL:17,
    oneRowBases:84,
    oneRowNonunitG2:0,
  },
  d6:{
    id:"d6",
    name:"D₆ · 6 slots",
    rows:2,
    slotsCount:6,
    tu:true,
    maxMinor:1,
    summary:"Every square minor is 0, 1 or −1. This totally unimodular design recovers both Smith profiles with no correction at 2.",
    projectionRule:"Contract slot 5 using (x, y) ↦ y and require zero columns in slot 1.",
    quotientVector:"(0, 1, 1, 1, -, 1)",
    slots:[
      {index:1,label:"U",direction:[1,0],inKernelFrame:true,isContractedH:false,quotientMultiplier:"0"},
      {index:2,label:"V",direction:[0,1],inKernelFrame:true,isContractedH:false,quotientMultiplier:"1"},
      {index:3,label:"W",direction:[1,1],inKernelFrame:true,isContractedH:false,quotientMultiplier:"1"},
      {index:4,label:"U",direction:[0,1],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
      {index:5,label:"H",direction:[1,0],inKernelFrame:false,isContractedH:true,quotientMultiplier:"-"},
      {index:6,label:"H",direction:[0,1],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
    ],
    countsP:108,
    countsL:24,
  },
  d5:{
    id:"d5",
    name:"D₅ · 5 slots",
    rows:2,
    slotsCount:5,
    tu:false,
    maxMinor:2,
    summary:"The minor det(e, e + 2f) = 2 saves one slot. Divide the projected divisor by a factor of 2 for each column counted in slot 1.",
    projectionRule:"Contract slot 4 using (x, y) ↦ y − 2x. Each column in slot 1 contributes a factor of 2 to remove.",
    quotientVector:"(-2, 1, -1, -, 1)",
    slots:[
      {index:1,label:"U",direction:[1,0],inKernelFrame:true,isContractedH:false,quotientMultiplier:"-2"},
      {index:2,label:"V",direction:[0,1],inKernelFrame:true,isContractedH:false,quotientMultiplier:"1"},
      {index:3,label:"W",direction:[1,1],inKernelFrame:true,isContractedH:false,quotientMultiplier:"-1"},
      {index:4,label:"H",direction:[1,2],inKernelFrame:false,isContractedH:true,quotientMultiplier:"-"},
      {index:5,label:"H",direction:[0,1],inKernelFrame:false,isContractedH:false,quotientMultiplier:"1"},
    ],
    countsP:63,
    countsL:16,
  },
}

export function smithProfileSeries(kind:"P"|"L",m:number,p:number,maxK=4){
  const vp=vPrime(m,p)
  return Array.from({length:maxK+1},(_,k)=>({
    k,
    alpha:kind==="P"?Math.min(k,vp)/3:0,
    zeta:kind==="L"?Math.min(k,vp)/3:0,
    alphaNum:kind==="P"?Math.min(k,vp):0,
    zetaNum:kind==="L"?Math.min(k,vp):0,
  }))
}

export function planeTableCounts(m:number){
  // Paper IV, Section 4 & examples.py:
  // For P(m) under D_6 at count (2,2,2,0,0,0): D = m, G2 (size 2d, s=1) = m, G3 (size 3d, s=1) = m^2.
  // For L(2) under D_5 at count (1,1,1,3,0): raw D = 4, divided by 2^{a_1}=2 -> calibrated divisor 2.
  return {
    m,
    d6At222000:{count:"(2,2,2,0,0,0)",D:m,G2:m,G3:m*m},
    d5CalibrationL2:{count:"(1,1,1,3,0)",rawD:4,factor:2,calibratedD:2},
  }
}

export function neighborDecodingExamples(){
  // Paper IV, Example 2.6 & Appendix B.1: r=d=1 slots [p^a1],[p^a2],[p^a3]
  // At size 2d=2, s=1: omega_p(2, 1, 2 e_i) = (2 a_i - (1 + (a_i - m_i)/2))_+, g2 exponent = ceil(omega_p)
  const triples:Array<{powers:[number,number,number],lastExponent:number}>=([
    [0,2,3],
    [2,2,3],
    [0,2,4],
  ] as Array<[number,number,number]>).map(powers=>{
    const minOther=Math.min(powers[0],powers[1])
    const a=powers[2]
    const k=a-minOther
    const omega=Math.max(0,2*a-(1+k/2))
    return {powers,lastExponent:Math.ceil(omega)}
  })
  // Adjoining a unit to lone [p^2]: lone has K=0 => omega=2*2-1=3; with [1] neighbour K=2 => omega=4-(1+1)=2
  const loneExp=Math.ceil(2*2-1)
  const withUnitExp=Math.ceil(2*2-(1+(2-0)/2))
  return {triples,lastExponents:triples.map(t=>t.lastExponent),loneExp,withUnitExp}
}

export function globalTwinsM5(){
  // Paper IV, Proposition 3.3 & examples.py: m=5 line triples L_{5,b} = (<e1>, <e2>, <e1 + b*e2 + 5*e3>)
  const m=5
  const units=Array.from({length:m-1},(_,i)=>i+1).filter(u=>gcdInt(u,m)===1)
  const orbits=[...new Set(units.map(u=>Math.min(u,m-u)))].sort((a,b)=>a-b)
  return {
    m,
    orbits,
    pair:[
      {b:1,thirdLine:"e1 + e2 + 5 e3"},
      {b:2,thirdLine:"e1 + 2 e2 + 5 e3"},
    ],
    twoRowCount:40,
    locallyIsomorphicAtAllPrimes:true,
    globallyIsomorphicOverZ:false,
    profileAt5:smithProfileSeries("L",5,5,4),
  }
}

// Paper VI (common-integral-images) §11 Theorem 11.1 & Fig. 3 (Prime returns) and §5 Prop. 5.1 & Thm. 5.2 (Readout loss).
export type ReturnPrime = 2 | 3 | 5 | 7
export type ReturnMapId = "p2-u1" | "p2-u05" | "plane-q4"
export type ReturnModeId = "valid" | "drop-p" | "odd-p-at-2" | "mod8-4d"

export interface PrimeReturnSpec {
  p: ReturnPrime
  w: [number, number, number, number, number]
  pAction: "swap45" | "neg1"
  pLabel: string
}

export const primeReturnSpecs: Record<ReturnPrime, PrimeReturnSpec> = {
  2: { p: 2, w: [1, 1, 1, 1, 0], pAction: "swap45", pLabel: "swap(4, 5)" },
  3: { p: 3, w: [1, 1, 2, 0, 0], pAction: "neg1", pLabel: "neg(1)" },
  5: { p: 5, w: [1, 3, 0, 0, 0], pAction: "neg1", pLabel: "neg(1)" },
  7: { p: 7, w: [1, 1, 2, 2, 2], pAction: "neg1", pLabel: "neg(1)" },
}

export const returnPrimes: ReturnPrime[] = [2, 3, 5, 7]

const ZERO = BigInt(0)
const ONE = BigInt(1)

function powBig(base: bigint, exp: number): bigint {
  let result = ONE
  for (let i = 0; i < exp; i++) result *= base
  return result
}

function gcdBig(a: bigint, b: bigint): bigint {
  let x = a < ZERO ? -a : a
  let y = b < ZERO ? -b : b
  while (y !== ZERO) {
    const t = x % y
    x = y
    y = t
  }
  return x
}

function vectorContentBig(v: bigint[]): bigint {
  return v.reduce((g, x) => gcdBig(g, x), ZERO)
}

function applySignedPerm(v: bigint[], action: "none" | "swap45" | "neg1"): bigint[] {
  const out = [...v]
  if (action === "neg1") out[0] = -out[0]
  else if (action === "swap45") {
    const t = out[3]
    out[3] = out[4]
    out[4] = t
  }
  return out
}

/** Build exact integer 5x5 matrix A = p * (I - w w^t / p) P = (p I - w w^t) P. */
export function primeReturnMatrix(
  p: ReturnPrime,
  mode: Exclude<ReturnModeId, "mod8-4d"> = "valid"
): { pUsed: ReturnPrime; w: number[]; pAction: "none" | "swap45" | "neg1"; pLabel: string; matrix: bigint[][]; wTPw: number; wTPwModP: number; gramConstant: boolean } {
  const pUsed: ReturnPrime = mode === "odd-p-at-2" ? 2 : p
  const spec = primeReturnSpecs[pUsed]
  const pAction: "none" | "swap45" | "neg1" =
    mode === "drop-p" ? "none" : mode === "odd-p-at-2" ? "neg1" : spec.pAction
  const pLabel = pAction === "none" ? "I (dropped P)" : pAction === "swap45" ? "swap(4, 5)" : "neg(1)"
  const wBig = spec.w.map(BigInt)
  const pBig = BigInt(pUsed)

  // Compute columns of A = (pI - w w^t) P by applying A to each standard basis vector e_j
  const cols: bigint[][] = []
  for (let j = 0; j < 5; j++) {
    const ej = [ZERO, ZERO, ZERO, ZERO, ZERO]
    ej[j] = ONE
    const pej = applySignedPerm(ej, pAction)
    const dot = wBig.reduce((acc, wi, idx) => acc + wi * pej[idx], ZERO)
    cols.push(pej.map((val, idx) => pBig * val - wBig[idx] * dot))
  }
  const matrix: bigint[][] = Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 5 }, (_, col) => cols[col][row])
  )
  const pw = applySignedPerm(wBig, pAction)
  const wTPw = Number(wBig.reduce((acc, wi, idx) => acc + wi * pw[idx], ZERO))
  const wTPwModP = mod(wTPw, pUsed)

  // Verify A^t A = p^2 I_5 (exact orthogonality U^t U = I_5)
  let gramConstant = true
  const p2 = pBig * pBig
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      let sum = ZERO
      for (let r = 0; r < 5; r++) sum += matrix[r][i] * matrix[r][j]
      if (sum !== (i === j ? p2 : ZERO)) gramConstant = false
    }
  }
  return { pUsed, w: spec.w, pAction, pLabel, matrix, wTPw, wTPwModP, gramConstant }
}

export interface PrimeReturnStep {
  k: number
  vector: string[]
  content: string
  primitive: boolean
  norm2: string
  expectedNorm2: string
  normMatches: boolean
  smithOrders: number[]
  npk: number
  asymptotic: number
  shortfall: number
  depth: number
  lambdaLimit: number | null
  covolumeSq: number | null
}

export function primeReturnCurve(p: ReturnPrime, mapId: ReturnMapId, maxK = 8) {
  const mass = mapId === "p2-u1" ? 1 : mapId === "p2-u05" ? 0.5 : 1
  const lambdaLimit =
    mapId === "p2-u1" ? 2 : mapId === "p2-u05" ? 1 : p === 2 ? 1 : 0
  return Array.from({ length: maxK + 1 }, (_, k) => {
    const npk =
      mapId === "p2-u1"
        ? Math.max(0, k - 2)
        : mapId === "p2-u05"
          ? 0.5 * Math.max(0, k - 2)
          : p === 2
            ? Math.max(0, k - 1)
            : k
    const asymptotic = k * mass
    const shortfall = asymptotic - npk
    const covolumeSq = mapId === "plane-q4" ? 5 * Math.pow(p, 2 * npk) : null
    return { k, npk, asymptotic, shortfall, lambdaLimit, covolumeSq }
  })
}

export function primeReturnIterate(
  p: ReturnPrime,
  k: number,
  mapId: ReturnMapId,
  mode: Exclude<ReturnModeId, "mod8-4d"> = "valid"
): {
  meta: ReturnType<typeof primeReturnMatrix>
  step: PrimeReturnStep
  series: Pick<PrimeReturnStep, "k" | "depth" | "npk" | "asymptotic" | "shortfall" | "lambdaLimit" | "covolumeSq">[]
} {
  const meta = primeReturnMatrix(p, mode)
  const prime = BigInt(meta.pUsed)
  const limit = Math.max(k, 8)
  const target = primeReturnCurve(meta.pUsed, mapId, limit)
  let v: bigint[] = [ONE, ZERO, ZERO, ZERO, ZERO]
  let selected = v
  // The graph index reads the reduced denominator of U^k e. In the
  // obstruction modes this can go backwards even though k increases.
  const series = target.map((pt,i) => {
    if (i) v = meta.matrix.map(row => row.reduce((acc, a, j) => acc + a * v[j], ZERO))
    if (i === k) selected = v
    let depth = i
    for (let g = vectorContentBig(v); g > ONE; g /= prime) depth--
    const {npk, covolumeSq} = target[depth]
    return {...pt, depth, npk, covolumeSq, shortfall:pt.asymptotic-npk,
      lambdaLimit:mode === "valid" ? pt.lambdaLimit : null}
  })
  const pt = series[k]
  const content = vectorContentBig(selected)
  const norm2 = selected.reduce((acc, x) => acc + x * x, ZERO)
  const expectedNorm2 = powBig(prime, 2 * k)
  const primitive = content === ONE
  // VI §11 gives the valid case. In the controls the bare reflection
  // squares to I, and the p=2 sign-flip product cubes to I. The remaining
  // nonidentity powers are the first power or its orthogonal inverse.
  const smithOrders = [-pt.depth, 0, 0, 0, pt.depth]
  return {
    meta,
    step: {
      ...pt,
      k,
      vector: selected.map(x => x.toString()),
      content: content.toString(),
      primitive,
      norm2: norm2.toString(),
      expectedNorm2: expectedNorm2.toString(),
      normMatches: norm2 === expectedNorm2,
      smithOrders,
    },
    series,
  }
}

export interface Mod8ObstructionRow {
  oddCount: number
  pattern: string
  possibleSumsMod8: number[]
  hitsZeroMod8: boolean
  primitiveAllowed: boolean
  verdict: string
}

/** Exhaustive mod-8 check for x1^2 + x2^2 + x3^2 + x4^2 = q^2 with 4 | q (VI §11 Thm. 11.1). */
export function fourDimMod8Table(): Mod8ObstructionRow[] {
  const rows: Mod8ObstructionRow[] = []
  for (let oddCount = 0; oddCount <= 4; oddCount++) {
    const sums = new Set<number>()
    const evenCount = 4 - oddCount
    // Each odd square is 1 mod 8; each even square is 0 or 4 mod 8
    for (let fours = 0; fours <= evenCount; fours++) {
      sums.add((oddCount * 1 + fours * 4) % 8)
    }
    const sorted = [...sums].sort((a, b) => a - b)
    const hitsZeroMod8 = sorted.includes(0)
    const primitiveAllowed = oddCount > 0 && hitsZeroMod8
    rows.push({
      oddCount,
      pattern: oddCount === 0 ? "all 4 even (0 or 4)" : `${oddCount} odd (1), ${evenCount} even (0 or 4)`,
      possibleSumsMod8: sorted,
      hitsZeroMod8,
      primitiveAllowed,
      verdict:
        oddCount === 0
          ? "Hits 0 mod 8, but every entry is even (never primitive)"
          : "Never 0 mod 8 (cannot equal q^2 for 4 | q)",
    })
  }
  return rows
}

/** Paper VI §5 Proposition 5.1 & Theorem 5.2: unsigned l^1 vs signed l^2 and exact q = 2 sharpness. */
export function readoutLossModel(q: number) {
  const clampedQ = Math.max(1, Math.min(4, q))
  const alpha = 1 / clampedQ
  const h4FiniteLoss = -2 * Math.LN2 * Math.log((1 + Math.exp(-1)) / 2) // s = 1 on H_4 (Smith 0,1,1,2)
  const h4LimitLoss = 0.5 * Math.log(4) // = log 2
  const h4Bound = Math.log(4) / clampedQ // = (1/q) log 4
  const h2TrueLoss = Math.LN2
  const h2GibbsBound = (2 / clampedQ) * Math.LN2
  const v3Bound = Math.log(3) / clampedQ // V = (1,1,1), r = 1
  const v3Signed = 0.5 * Math.log(3)
  const status: "unsigned-excess" | "sharp" | "violated" =
    Math.abs(clampedQ - 2) < 1e-9 ? "sharp" : clampedQ < 2 ? "unsigned-excess" : "violated"
  const refutedAtFiniteS1 = h4Bound < h4FiniteLoss
  return {
    q: clampedQ,
    alpha,
    h4FiniteLoss,
    h4LimitLoss,
    h4Bound,
    h4Gap: h4Bound - h4LimitLoss,
    h2TrueLoss,
    h2GibbsBound,
    v3Bound,
    v3Signed,
    status,
    refutedAtFiniteS1,
  }
}
