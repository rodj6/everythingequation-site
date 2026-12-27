/** Bloom's two lists in the Bridge, Example 7.5. Equal weights. */
export const energies = [[0,1,4,10,12,17], [0,1,8,11,13,17]] as const

/** Editorial example. Start in the ray, evolve for t, project onto the
 * orthogonal complement and evolve for t again. The amplitude for a final
 * yes includes the norm of the surviving branch. No renormalization. */
export function rayExperiment(levels: readonly number[], t: number) {
  function amplitude(delay: number) {
    let real = 0, imag = 0
    for (const E of levels) {
      real += Math.cos(E*delay)
      imag -= Math.sin(E*delay)
    }
    return [real/levels.length, imag/levels.length]
  }
  const [a,b] = amplitude(t), [c,d] = amplitude(2*t)
  return { single: a*a + b*b, joint: (c-a*a+b*b)**2 + (d-2*a*b)**2 }
}

/** Heat-Ratio Law §11. Logarithms are base two. An element is killed by
 * 2^k in exactly 2^min(k,d) ways in a cyclic factor of depth d. */
export function imageExperiment(unit: boolean, k: number) {
  const depths = unit ? [0,1,2,2] : [1,2,2]
  const length = (i: number) => depths.reduce((s,d)=>s+Math.min(i,d),0)
  const killed = (i: number) => i<0 ? 0 : 2**length(i)
  const indices = [0,1,2]
  const directions = indices.map(i=>depths.filter(d=>d===i).length)
  const characters = indices.map(i=>killed(i)-killed(i-1))
  const shifts = [-2,-1,0,1,2]
  const counts = shifts.map(shift=>characters.reduce((s,x,i)=>
    s+x*((characters[i+shift]??0)-Number(shift===0)),0))
  const rank = depths.length
  const returns = Array.from({length:k+1},(_,i)=>i*rank-length(i))
  return { rank, directions, characters, shifts, counts, returns, length:length(k), value:returns[k] }
}
