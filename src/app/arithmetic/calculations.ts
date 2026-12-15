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
