// Finite models for the Signs research exhibits. Fractions stay as exact integer
// denominators until a distance, spectrum or display decimal is requested.
export const tolerance = 1e-10

function gcd(a: number, b: number) {
  b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a
}

const mod = (a: number, n: number) => (a % n + n) % n

function primePowers(n: number) {
  const result: number[] = []
  for (let p = 2; p*p <= n; p++) {
    if (n % p) continue
    let q = 1
    while (n % p === 0) { n /= p; q *= p }
    result.push(q)
  }
  if (n > 1) result.push(n)
  return result
}

export function overlaps(n: number, b: number, c: number) {
  const direct = gcd(n, b-c)
  const reflected = gcd(n, b+c)
  return {direct, reflected, qPlus: n / Math.max(direct, reflected), qMinus: n / Math.min(direct, reflected)}
}

export function grid(n: number, slope: number) {
  if (![15, 210].includes(n) || !Number.isInteger(slope) || Math.abs(slope) >= n)
    throw RangeError("Choose a slope in the displayed residue range")
  return Array.from({length:n}, (_, y) => ({y, first:mod(-y,n), second:mod(-slope*y,n)}))
}

// Moduli through 1,000,000 have at most seven different prime divisors.
// Construct one representative at a time, adjoining coprime factors by CRT.
export function signOrbit(n: number, base = 1) {
  if (!Number.isInteger(n) || n < 1 || n > 1_000_000 || !Number.isSafeInteger(base))
    throw RangeError("Use an integral base and a modulus from 1 to 1,000,000")
  base = mod(base, n)
  const parts = primePowers(n).map(q => ({q, r: q/gcd(q, 2*base)}))
  const factors = parts.map(p => p.r).filter(r => r > 1)
  const adjusted = n/gcd(n, 2*base)
  const size = 2 ** Math.max(0, factors.length-1)
  const classes = Array.from({length:size}, (_, mask) => {
    let step = 1, residue = 0, active = 0
    const signs: number[] = []
    for (const {q, r} of parts) {
      const sign = r > 1 && (mask & (1 << active)) ? -1 : 1
      if (r > 1) { signs.push(sign); active++ }
      const target = mod(sign*base,q)
      while (residue % q !== target) residue += step
      step *= q
    }
    return {mask, signs, residue, label: Math.min(residue, n-residue)}
  })
  const matrix = classes.map(b => classes.map(c => overlaps(n, b.residue, c.residue)))
  return {n, adjusted, classes, factors, matrix}
}

export function visibleComponents(reciprocals: number[]) {
  return reciprocals.filter(q => q > 1 && primePowers(q).length === 1)
}

export function distances(record: ReturnType<typeof signOrbit>, mode: "log" | "chord") {
  return record.matrix.map(row => row.map(({qPlus:q}) =>
    mode === "log" ? Math.log(q) : Math.sqrt(2-2/q)))
}

// Plate coordinates label the changing signs with a bit mask. On the sign
// quotient, exactly the even products descend. The fixed last sign completes
// every odd mask to an even one. Each character has entries ±1.
export function character(mask: number, column: number) {
  let parity = 1
  for (let v = mask & column; v; v &= v-1) parity = -parity
  return parity
}

export function transform(firstRow: number[]) {
  return firstRow.map((_, mask) => firstRow.reduce((s, x, j) => s + character(mask, j)*x, 0))
}

export function inertia(values: number[]) {
  const positive = values.filter(x => x > tolerance).length
  const negative = values.filter(x => x < -tolerance).length
  return {positive, negative, zero:values.length-positive-negative}
}

const mean = (row: number[]) => row.reduce((a,b) => a+b,0)/row.length

// Compute the full centred matrix before diagonalising on the characters.
// The constant mode has eigenvalue zero, excluded from the reported signature.
export function geometry(record: ReturnType<typeof signOrbit>, mode: "log" | "chord") {
  const distance = distances(record, mode)
  const rowMeans = distance.map(row => mean(row.map(d => d*d)))
  const grand = mean(rowMeans)
  const gram = distance.map((row,i) =>
    row.map((d,j) => -.5*(d*d - rowMeans[i] - rowMeans[j] + grand)))
  const eigen = transform(gram[0])
  const axes = eigen.map((lambda, mask) => {
    const primes = record.factors.filter((_,i) => !!(mask & (1 << i)))
    if (primes.length % 2) primes.push(record.factors[record.factors.length-1])
    // A signed coordinate from Lemma 3.2. Its squared difference must carry
    // the eigenvalue sign when summing over axes.
    const coordinates = distance.map((_,i) =>
      Math.sqrt(Math.abs(lambda)/distance.length)*character(mask, i))
    return {mask, lambda, primes, coordinates}
  }).slice(1)
  return {distance, gram, axes, ...inertia(eigen.slice(1))}
}

// Use (2.2) directly for arbitrary positive weights, including ties. Display
// limits bound both the quotient size and the kernel exponent.
export function weightTest(input: number[], exponent: number) {
  if (input.length > 6 || input.some(w => !Number.isFinite(w) || w <= 0 || w > 20)
    || !Number.isFinite(exponent) || exponent <= 0 || exponent > 2)
    throw RangeError("Use at most six weights in (0,20] and a power in (0,2]")
  const weights = [...input].sort((a,b) => a-b)
  const k = weights.length
  const size = 2 ** Math.max(k-1,0)
  const length = Array.from({length:size}, (_, mask) => {
    let same = 0, changed = 0
    weights.forEach((w,i) => {
      if (mask & (1 << i)) changed += w
      else same += w
    })
    return Math.min(same, changed)
  })
  const eigen = transform(length.map(x => -.5*x*x)).slice(1)
  const kernel = transform(length.map(x => Math.exp(-exponent*x)))
  const [r,s,t] = weights
  const delta = k === 3 ? r*r + s*s - Math.min(t,r+s)**2 : undefined
  const allPowers = k <= 3 || weights[k-1] >= weights.slice(0,-1).reduce((a,b) => a+b, 0)
  return {size, k, length, eigen, delta, allPowers, leastKernel:Math.min(...kernel), ...inertia(eigen)}
}

