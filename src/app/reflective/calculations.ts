/** Exact arithmetic for the four experiments on /reflective. All counts are integers. */

const mod = (a: number, n: number) => ((a % n) + n) % n
export function gcd(a: number, b: number): number {
  let x = Math.abs(a), y = Math.abs(b)
  while (y) [x, y] = [y, x % y]
  return x
}
const valuation = (n: number, p: number) => {
  if (!n) return Infinity
  let k = 0
  for (let x = Math.abs(n); x % p === 0; x /= p) k++
  return k
}

// 1. Returns of an integral map. Paper I, equation (1).
export type Matrix2 = [[number, number], [number, number]]

/** Orders of p in the Smith pivots of a 2 × 2 integer matrix. Zero pivots are omitted. */
export function smithDepths([[a, b], [c, d]]: Matrix2, p: number): number[] {
  const g = gcd(gcd(a, b), gcd(c, d))
  if (!g) return []
  const first = valuation(g, p), det = a * d - b * c
  return det ? [first, valuation(det, p) - first] : [first]
}
export const returnAt = (depths: number[], k: number) =>
  depths.reduce((s, e) => s + Math.max(0, k - e), 0)

/** Second differences of the returns, m_j = N_{j+1} − 2N_j + N_{j−1}. */
export function multiplicities(returns: number[]): number[] {
  const N = (j: number) => (j <= 0 ? 0 : returns[j - 1])
  return Array.from({ length: returns.length }, (_, j) => N(j + 1) - 2 * N(j) + N(j - 1))
}

/** Occupied positions modulo n, by listing every input. */
export function occupied([[a, b], [c, d]]: Matrix2, n: number): boolean[][] {
  const grid = Array.from({ length: n }, () => Array<boolean>(n).fill(false))
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) grid[mod(c * x + d * y, n)][mod(a * x + b * y, n)] = true
  return grid
}

// 2. The heat-ratio law. Paper II, equations (1) and (2).
export interface Primary { p: number; parts: number[]; rate: number }

/** Number of characters at each order level p^j of one primary component. */
export function shells(p: number, parts: number[]): number[] {
  const upto = (j: number) => p ** parts.reduce((s, a) => s + Math.min(a, j), 0)
  return Array.from({ length: Math.max(...parts) + 1 }, (_, j) => (j ? upto(j) - upto(j - 1) : 1))
}

/** Characters at each energy. Integer rates keep every key exact. */
export function energies(group: Primary[]): Map<number, number> {
  let list = new Map([[0, 1]])
  for (const { p, parts, rate } of group) {
    const next = new Map<number, number>()
    for (const [e, w] of list) shells(p, parts).forEach((m, j) => {
      const key = e + rate * j
      next.set(key, (next.get(key) ?? 0) + w * m)
    })
    list = next
  }
  return new Map([...list].sort(([a], [b]) => a - b))
}
export const order = (group: Primary[]) => group.reduce((s, g) => s * g.p ** g.parts.reduce((x, y) => x + y, 0), 1)

export interface Law { n: number; pairs: number; counts: number[] }
/** counts[s] is the number of ordered pairs of different characters at gap +s. */
export function heatLaw(group: Primary[]): Law {
  const w = energies(group), n = order(group), top = Math.max(...w.keys())
  const counts = Array.from({ length: top + 1 }, (_, s) => {
    let sum = s ? 0 : -n
    for (const [e, m] of w) sum += m * (w.get(e + s) ?? 0)
    return sum
  })
  return { n, pairs: n * (n - 1), counts }
}
export function fraction(a: number, b: number): [number, number] {
  const g = gcd(a, b) || 1
  return [a / g, b / g]
}
/** The table an observer receives: reduced masses, with the order removed. */
export const observed = (law: Law) => law.counts.map((c) => fraction(c, law.pairs))

function partitions(n: number, max = n): number[][] {
  if (!n) return [[]]
  const out: number[][] = []
  for (let k = Math.min(n, max); k; k--) for (const rest of partitions(n - k, k)) out.push([k, ...rest])
  return out
}
function factor(n: number): [number, number][] {
  const out: [number, number][] = []
  for (let p = 2; n > 1; p++) {
    let k = 0
    while (n % p === 0) { n /= p; k++ }
    if (k) out.push([p, k])
  }
  return out
}

/** Orders compatible with the common denominator and with the largest gap. */
export function candidateOrders(masses: [number, number][]): number[] {
  const q = masses.reduce((m, [, d]) => (m / gcd(m, d)) * d, 1)
  const [a, b] = masses[masses.length - 1]
  const out: number[] = []
  for (let n = 2; n * a <= b; n++) if ((n * (n - 1)) % q === 0) out.push(n)
  return out
}
/** Every model with positive integer rates giving this table. The theorem says there is at most one. */
export function reconstruct(masses: [number, number][]): Primary[][] {
  const top = masses.length - 1, found: Primary[][] = []
  const same = (law: Law) => law.counts.length === masses.length &&
    law.counts.every((c, s) => c * masses[s][1] === masses[s][0] * law.pairs)
  for (const n of candidateOrders(masses)) {
    let types: Primary[][] = [[]]
    for (const [p, k] of factor(n))
      types = types.flatMap((t) => partitions(k).flatMap((parts) =>
        Array.from({ length: Math.floor(top / parts[0]) }, (_, i) => [...t, { p, parts, rate: i + 1 }])))
    for (const t of types)
      if (t.reduce((s, g) => s + g.parts[0] * g.rate, 0) === top && same(heatLaw(t))) found.push(t)
  }
  return found
}

// 3. Marked frames. Monograph, equations (22.2), (22.5) and (22.6).
export type Quaternion = [number, number, number, number]
export const norm = (q: Quaternion) => q.reduce((s, x) => s + x * x, 0)
export function rotation([a, b, c, d]: Quaternion): number[][] {
  return [
    [a * a + b * b - c * c - d * d, 2 * (b * c - a * d), 2 * (b * d + a * c)],
    [2 * (b * c + a * d), a * a - b * b + c * c - d * d, 2 * (c * d - a * b)],
    [2 * (b * d - a * c), 2 * (c * d + a * b), a * a - b * b - c * c + d * d],
  ]
}
const cycles = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [1, 0, 2], [0, 2, 1], [2, 1, 0]]
export const permanent = (m: number[][]) =>
  cycles.reduce((s, c) => s + m[0][c[0]] * m[1][c[1]] * m[2][c[2]], 0)
/** The signed comparison of the standard frame with its image under q, as an exact fraction. */
export const comparison = (q: Quaternion): [number, number] => fraction(permanent(rotation(q)), norm(q) ** 3)

/** The part of the visible hemisphere on which the harmonic cubic is positive, as horizontal strokes.
 *  Each stroke ends where the row crosses the sphere's outline or one of the three nodal planes. */
export function positiveOctants(axes: number[][], radius: number, step = 1): string {
  let path = ""
  for (let y = -radius + step / 2; y < radius; y += step) {
    const half = Math.sqrt(radius * radius - y * y)
    const height = (x: number) => Math.sqrt(Math.max(0, half * half - x * x))
    const ends = [-half, half]
    for (const [a, b, c] of axes) {
      // a x + c z = b y with z² = half² − x². The screen's y runs down.
      const l = a * a + c * c, root = l * half * half - b * b * y * y
      if (l < 1e-12 || root < 0) continue
      for (const sign of [-1, 1]) {
        const x = (a * b * y + sign * c * Math.sqrt(root)) / l
        if (Math.abs(x) < half && Math.abs(a * x + c * height(x) - b * y) < 1e-7 * radius) ends.push(x)
      }
    }
    ends.sort((u, v) => u - v)
    for (let k = 1; k < ends.length; k++) {
      const x = (ends[k - 1] + ends[k]) / 2
      if (ends[k] - ends[k - 1] > .05 && axes.reduce((t, [a, b, c]) => t * (a * x - b * y + c * height(x)), 1) > 0)
        path += `M${ends[k - 1].toFixed(1)} ${y.toFixed(1)}H${ends[k].toFixed(1)}`
    }
  }
  return path
}
/** The visible stretches of an axis outside the unit ball, as [from, to] multiples of the unit vector. */
export function visibleAxis([x, y, z]: number[], reach = 1.32): [number, number][] {
  const s = z < 0 ? -1 : 1, across = Math.hypot(x, y)
  return [[s, s * reach], ...(across * reach > 1 ? [[-s / across, -s * reach] as [number, number]] : [])] as [number, number][]
}

// 4. Persistent settings. Monograph, Definition 46.1 and Proposition 46.3.
/** Each report compares settings i and i + 1 around a ring. True means that they differ. */
export function assignments(reports: boolean[]): { values: number[]; failures: number[] }[] {
  const n = reports.length
  return Array.from({ length: 2 ** n }, (_, bits) => {
    const values = Array.from({ length: n }, (_, i) => (bits >> (n - 1 - i)) & 1)
    const failures = reports.flatMap((differ, i) => ((values[i] !== values[(i + 1) % n]) === differ ? [] : [i]))
    return { values, failures }
  })
}
