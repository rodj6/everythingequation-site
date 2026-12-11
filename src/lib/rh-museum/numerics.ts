/**
 * Riemann Hypothesis Museum: the numerics behind every exhibit.
 *
 * Plain functions, no imports, no DOM. The same file runs in the browser and
 * under `node --test` (see scripts/rh-museum-numerics.test.mjs), so every
 * curve a visitor sees is a curve the tests have checked against exact counts.
 *
 * Everything here is a numerical illustration. None of it is the proof.
 */

export type Complex = [number, number];

const TWO_PI = 2 * Math.PI;
const EULER_GAMMA = 0.5772156649015329;

/* ------------------------------------------------------------------ primes */

export function sievePrimes(limit: number): number[] {
  const n = Math.max(2, Math.floor(limit));
  const composite = new Uint8Array(n + 1);
  const primes: number[] = [];
  for (let i = 2; i <= n; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= n; j += i) composite[j] = 1;
  }
  return primes;
}

export function mobius(n: number): number {
  let m = n, result = 1;
  for (let p = 2; p * p <= m; p++) {
    if (m % p === 0) {
      m /= p;
      if (m % p === 0) return 0;
      result = -result;
    }
  }
  return m > 1 ? -result : result;
}

/** A right-continuous step function: value ys[i] on [xs[i], xs[i+1]). ys[0] holds on [xs[0], xs[1]). */
export interface Staircase {
  xs: number[];
  ys: number[];
}

function buildStaircase(limit: number, weight: (p: number, k: number) => number): Staircase {
  const jumps = new Map<number, number>();
  for (const p of sievePrimes(limit)) {
    let power = p, k = 1;
    while (power <= limit) {
      const w = weight(p, k);
      if (w !== 0) jumps.set(power, (jumps.get(power) ?? 0) + w);
      power *= p;
      k++;
    }
  }
  const xs = [0], ys = [0];
  let total = 0;
  for (const x of [...jumps.keys()].sort((a, b) => a - b)) {
    total += jumps.get(x)!;
    xs.push(x);
    ys.push(total);
  }
  return { xs, ys };
}

/** Chebyshev's psi: jumps by log p at every prime power p^k. */
export const psiStaircase = (limit: number) => buildStaircase(limit, (p) => Math.log(p));
/** The prime count pi: jumps by 1 at every prime. */
export const piStaircase = (limit: number) => buildStaircase(limit, (_p, k) => (k === 1 ? 1 : 0));
/** Riemann's J (often written Pi): jumps by 1/k at every prime power p^k. */
export const riemannJStaircase = (limit: number) => buildStaircase(limit, (_p, k) => 1 / k);

/** Value of a staircase at x. At a jump it returns the midpoint, the convention the explicit formulas converge to. */
export function evalStaircase(stairs: Staircase, x: number): number {
  const { xs, ys } = stairs;
  let lo = 0, hi = xs.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (xs[mid] <= x) lo = mid;
    else hi = mid - 1;
  }
  if (xs[lo] === x && lo > 0) return (ys[lo] + ys[lo - 1]) / 2;
  return ys[lo];
}

/* ---------------------------------------------- explicit formula for psi(x) */

/** psi(x) with the zeros left out: x - log(2 pi) - (1/2) log(1 - x^-2). */
export function psiSmooth(x: number): number {
  return x - Math.log(TWO_PI) - 0.5 * Math.log(1 - 1 / (x * x));
}

/**
 * The wave one conjugate pair of zeros 1/2 +- i gamma adds to psi(x):
 * -(x^rho / rho + x^conj(rho) / conj(rho)) = -2 Re(x^rho / rho).
 * `beta` is the real part of the zero. It is 1/2 for every real zero; other values are for the hypothetical exhibit only.
 */
export function psiWave(x: number, gamma: number, beta = 0.5): number {
  const u = Math.log(x);
  const phase = gamma * u;
  return (-2 * Math.pow(x, beta) * (beta * Math.cos(phase) + gamma * Math.sin(phase))) / (beta * beta + gamma * gamma);
}

/** The explicit formula for psi(x) using the first `count` pairs of zeros. */
export function psiExplicit(x: number, zeros: ArrayLike<number>, count: number): number {
  let total = psiSmooth(x);
  const n = Math.min(count, zeros.length);
  for (let k = 0; k < n; k++) total += psiWave(x, zeros[k]);
  return total;
}

/* ------------------------------------------ Riemann's formula for J and pi */

/** Ei(u) for real u > 0, by its power series. Accurate for the range the museum uses (u below about 40). */
export function expIntegralEi(u: number): number {
  let sum = EULER_GAMMA + Math.log(u);
  let term = 1;
  for (let k = 1; k < 200; k++) {
    term *= u / k;
    const add = term / k;
    sum += add;
    if (add < 1e-17 * Math.abs(sum)) break;
  }
  return sum;
}

/** The logarithmic integral li(x) = Ei(log x), x > 1. */
export const logIntegral = (x: number) => expIntegralEi(Math.log(x));

/** Real part of Ei(z) for z = (beta + i gamma) u with |z| at least about 9, by the asymptotic series e^z/z (1 + 1!/z + 2!/z^2 + ...). */
function realEiAsymptotic(zr: number, zi: number): number {
  const norm = zr * zr + zi * zi;
  const invR = zr / norm, invI = -zi / norm; // 1/z
  let termR = 1, termI = 0, sumR = 1, sumI = 0;
  let previous = 1;
  const limit = Math.min(18, Math.floor(Math.sqrt(norm)));
  for (let k = 1; k <= limit; k++) {
    const r = (termR * invR - termI * invI) * k;
    const i = (termR * invI + termI * invR) * k;
    const size = Math.hypot(r, i);
    if (size > previous) break;
    termR = r; termI = i; previous = size;
    sumR += r; sumI += i;
  }
  const scale = Math.exp(zr);
  const er = scale * Math.cos(zi), ei = scale * Math.sin(zi);
  // (e^z / z) * sum
  const qr = er * invR - ei * invI, qi = er * invI + ei * invR;
  return qr * sumR - qi * sumI;
}

/** The small integral in Riemann's formula: the integral from x to infinity of dt / (t (t^2 - 1) log t). */
export function riemannTail(x: number): number {
  const a = Math.log(x);
  const f = (v: number) => 1 / (v * Math.expm1(2 * v));
  const steps = 200, h = 12 / steps;
  let sum = f(a) + f(a + 12);
  for (let k = 1; k < steps; k++) sum += f(a + k * h) * (k % 2 ? 4 : 2);
  return (sum * h) / 3;
}

/** Riemann's J(x) with the zeros left out: li(x) - log 2 + tail. */
export function riemannJSmooth(x: number): number {
  return x < 2 ? 0 : logIntegral(x) - Math.LN2 + riemannTail(x);
}

/** The wave one conjugate pair adds to J(x): -(li(x^rho) + li(x^conj(rho))) = -2 Re Ei(rho log x). */
export function riemannJWave(x: number, gamma: number): number {
  if (x < 2) return 0;
  const u = Math.log(x);
  return -2 * realEiAsymptotic(0.5 * u, gamma * u);
}

function mobiusSum(x: number, f: (y: number) => number): number {
  let total = 0;
  for (let n = 1; ; n++) {
    const y = Math.pow(x, 1 / n);
    if (y < 2) break;
    const mu = mobius(n);
    if (mu !== 0) total += (mu / n) * f(y);
  }
  return total;
}

/** pi(x) with the zeros left out, by Moebius inversion of J: the sum of mu(n)/n J(x^(1/n)). */
export const piSmooth = (x: number) => mobiusSum(x, riemannJSmooth);
/** The wave one conjugate pair of zeros adds to pi(x). */
export const piWave = (x: number, gamma: number) => mobiusSum(x, (y) => riemannJWave(y, gamma));

export function piExplicit(x: number, zeros: ArrayLike<number>, count: number): number {
  let total = piSmooth(x);
  const n = Math.min(count, zeros.length);
  for (let k = 0; k < n; k++) total += piWave(x, zeros[k]);
  return total;
}

/* ------------------------------------------------------ the zeta function */

const BERNOULLI_OVER_FACTORIAL = [1 / 12, -1 / 720, 1 / 30240, -1 / 1209600, 1 / 47900160, -691 / 1307674368000, 1 / 74724249600];

/** zeta(s) for s = sr + i si (s != 1), by Euler-Maclaurin summation. Good to about 1e-7 for |si| up to a few hundred and sr above about -2. */
export function zeta(sr: number, si: number): Complex {
  const N = Math.max(14, Math.ceil(Math.abs(si) / 2) + 14);
  let re = 0, im = 0;
  for (let n = 1; n < N; n++) {
    const ln = Math.log(n);
    const mag = Math.exp(-sr * ln);
    re += mag * Math.cos(si * ln);
    im -= mag * Math.sin(si * ln);
  }
  const lnN = Math.log(N);
  const magN = Math.exp(-sr * lnN);
  const nr = magN * Math.cos(si * lnN), ni = -magN * Math.sin(si * lnN); // N^-s
  // N^(1-s) / (s - 1)
  const dr = sr - 1, di = si, dn = dr * dr + di * di;
  const pr = N * nr, pi = N * ni;
  re += (pr * dr + pi * di) / dn;
  im += (pi * dr - pr * di) / dn;
  re += nr / 2;
  im += ni / 2;
  // Bernoulli corrections: B_2k/(2k)! * s(s+1)...(s+2k-2) * N^(-s-2k+1)
  let fr = sr, fi = si; // falling product
  let scale = 1 / N;
  for (let k = 1; k <= BERNOULLI_OVER_FACTORIAL.length; k++) {
    const tr = fr * nr - fi * ni, ti = fr * ni + fi * nr;
    re += BERNOULLI_OVER_FACTORIAL[k - 1] * tr * scale;
    im += BERNOULLI_OVER_FACTORIAL[k - 1] * ti * scale;
    // extend the product by (s + 2k - 1)(s + 2k)
    const a = sr + 2 * k - 1, b = sr + 2 * k;
    let xr = fr * a - fi * si, xi = fr * si + fi * a;
    fr = xr * b - xi * si; fi = xr * si + xi * b;
    xr = 0; xi = 0;
    scale /= N * N;
  }
  return [re, im];
}

/** log Gamma(z) for Re z > 0, by Stirling's series after shifting z to the right. */
function logGamma(zr: number, zi: number): Complex {
  let shiftR = 0, shiftI = 0;
  let wr = zr;
  while (wr < 9) {
    shiftR += 0.5 * Math.log(wr * wr + zi * zi);
    shiftI += Math.atan2(zi, wr);
    wr += 1;
  }
  const lr = 0.5 * Math.log(wr * wr + zi * zi), li = Math.atan2(zi, wr);
  let re = (wr - 0.5) * lr - zi * li - wr + 0.5 * Math.log(TWO_PI);
  let im = (wr - 0.5) * li + zi * lr - zi;
  const n2 = wr * wr + zi * zi;
  let ir = wr / n2, ii = -zi / n2; // 1/w
  const i2r = ir * ir - ii * ii, i2i = 2 * ir * ii;
  const coefficients = [1 / 12, -1 / 360, 1 / 1260, -1 / 1680];
  for (const c of coefficients) {
    re += c * ir;
    im += c * ii;
    const nr = ir * i2r - ii * i2i, ni = ir * i2i + ii * i2r;
    ir = nr; ii = ni;
  }
  return [re - shiftR, im - shiftI];
}

/** The Riemann-Siegel theta function. */
export function riemannSiegelTheta(t: number): number {
  return logGamma(0.25, t / 2)[1] - (t / 2) * Math.log(Math.PI);
}

/** Hardy's Z(t): real for real t, with |Z(t)| = |zeta(1/2 + it)|. Its sign changes are the zeros on the critical line. */
export function hardyZ(t: number): number {
  const [re, im] = zeta(0.5, t);
  const theta = riemannSiegelTheta(t);
  return re * Math.cos(theta) - im * Math.sin(theta);
}

/** Zeros of Z between a and b, found by sign changes on a grid and refined by bisection. */
export function findCriticalZeros(a: number, b: number, step = 0.05): number[] {
  const found: number[] = [];
  let previousT = a, previous = hardyZ(a);
  for (let t = a + step; t <= b + 1e-9; t += step) {
    const value = hardyZ(t);
    if (previous === 0 || previous * value < 0) {
      let lo = previousT, hi = t, flo = previous;
      for (let i = 0; i < 50; i++) {
        const mid = (lo + hi) / 2, fm = hardyZ(mid);
        if (flo * fm <= 0) hi = mid;
        else { lo = mid; flo = fm; }
      }
      found.push((lo + hi) / 2);
    }
    previousT = t;
    previous = value;
  }
  return found;
}

/* ---------------------------------------------------- Dirichlet characters */

export interface DirichletCharacter {
  /** Phase of chi(a) as a fraction of a full turn, or null where chi(a) = 0. Indexed by a = 0 .. q-1. */
  phases: Array<number | null>;
  order: number;
  principal: boolean;
  real: boolean;
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const fracClean = (v: number) => { const f = v - Math.floor(v + 1e-12); return Math.abs(f) < 1e-9 || Math.abs(f - 1) < 1e-9 ? 0 : f; };

/** Every Dirichlet character modulo q, built by extending characters one generator at a time. */
export function dirichletCharacters(q: number): DirichletCharacter[] {
  const units: number[] = [];
  for (let a = 1; a <= Math.max(1, q); a++) if (gcd(a, q) === 1) units.push(a % q);
  if (q === 1) return [{ phases: [0], order: 1, principal: true, real: true }];
  // characters as maps unit -> phase (fraction of a turn)
  let subgroup = new Set<number>([1]);
  let characters: Array<Map<number, number>> = [new Map([[1, 0]])];
  for (const g of units) {
    if (subgroup.has(g)) continue;
    let r = 1, power = g;
    while (!subgroup.has(power)) { power = (power * g) % q; r++; }
    const next: Array<Map<number, number>> = [];
    for (const chi of characters) {
      const base = chi.get(power)!; // chi(g^r)
      for (let m = 0; m < r; m++) {
        const phaseG = (base + m) / r;
        const extended = new Map<number, number>();
        let gj = 1;
        for (let j = 0; j < r; j++) {
          for (const [h, phase] of chi) extended.set((gj * h) % q, fracClean(phase + j * phaseG));
          gj = (gj * g) % q;
        }
        next.push(extended);
      }
    }
    characters = next;
    const grown = new Set<number>();
    let gj = 1;
    for (let j = 0; j < r; j++) { for (const h of subgroup) grown.add((gj * h) % q); gj = (gj * g) % q; }
    subgroup = grown;
  }
  const result = characters.map((chi) => {
    const phases: Array<number | null> = [];
    for (let a = 0; a < q; a++) phases.push(chi.has(a) ? chi.get(a)! : null);
    let order = 1;
    for (const phase of chi.values()) {
      let k = 1;
      while (fracClean(phase * k) !== 0 && k < 1000) k++;
      order = (order * k) / gcd(order, k);
    }
    const principal = [...chi.values()].every((phase) => phase === 0);
    return { phases, order, principal, real: order <= 2 };
  });
  return result.sort((a, b) => Number(b.principal) - Number(a.principal) || a.order - b.order);
}

/** Counts of primes up to each x in xs, split by residue class modulo q. Returns one array per residue a coprime to q. */
export function primesInProgressions(q: number, limit: number): { residues: number[]; primes: number[] } {
  const residues: number[] = [];
  for (let a = 1; a <= q; a++) if (gcd(a, q) === 1) residues.push(a % q);
  return { residues, primes: sievePrimes(limit) };
}

/** The Legendre symbol (n/d) for an odd prime d: 1, -1 or 0. */
export function legendreSymbol(n: number, d: number): number {
  let a = ((n % d) + d) % d;
  if (a === 0) return 0;
  let result = 1, exponent = (d - 1) / 2, base = a;
  a = 1;
  while (exponent > 0) {
    if (exponent & 1) a = (a * base) % d;
    base = (base * base) % d;
    exponent >>= 1;
  }
  result = a === 1 ? 1 : -1;
  return result;
}
