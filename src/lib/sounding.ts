/** Theorem 9.3. The four-dimensional family is indexed by a hidden
 * phase. This is a parameter of the realization, not a control on a run. */
export function fifthProbability(phi: number) {
  return Math.cos(phi / 2) ** 2
}

/** Section 4.4, equation (4.3). All three entries refer to different
 * eigenstate preparations. The two operations are sharp binary Lüders
 * measurements and only the final outcome is retained. */
export function echoProbabilities(theta: number) {
  const x = Math.cos(theta), y = Math.cos(2 * theta), z = Math.cos(3 * theta)
  const mean = (x + y + z) / 3
  return [y, z, x].map(v => 1 / 3 + 2 * (v - mean) / 9)
}

export const bestPhase = Math.acos(-(3 + Math.sqrt(17)) / 8)

export function smallestGap(values: number[]) {
  const [a, b, c] = [...values].sort((x, y) => x - y)
  return Math.min(b - a, c - b)
}
