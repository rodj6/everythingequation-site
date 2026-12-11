/**
 * Numerical checks for the Riemann Hypothesis Museum.
 *   npm run test:rh-museum
 * Every curve the exhibits draw is compared here against exact arithmetic.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as N from "../src/lib/rh-museum/numerics.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { zeros } = JSON.parse(readFileSync(join(root, "src/data/rh-museum/zeros.json"), "utf8"));
const close = (actual, expected, tolerance, message) => assert.ok(Math.abs(actual - expected) <= tolerance, `${message}: got ${actual}, expected ${expected} (tolerance ${tolerance})`);

test("the first five zeros sit at the published heights", () => {
  const published = [14.134725, 21.02204, 25.010858, 30.424876, 32.935062];
  published.forEach((height, index) => close(zeros[index], height, 5e-7, `zero ${index + 1}`));
});

test("the zero file is increasing and has no gaps against the Riemann-von Mangoldt count", () => {
  for (let i = 1; i < zeros.length; i++) assert.ok(zeros[i] > zeros[i - 1]);
  // N(T) = theta(T)/pi + 1 + S(T), with |S(T)| small: the count up to the midpoint after the k-th zero must be k.
  for (const k of [10, 100, 400, 999]) {
    const T = (zeros[k - 1] + zeros[k]) / 2;
    close(N.riemannSiegelTheta(T) / Math.PI + 1, k, 1.2, `count of zeros below ${T.toFixed(2)}`);
  }
});

test("our own zeta function vanishes exactly where the data file says", () => {
  const found = N.findCriticalZeros(10, 80, 0.05);
  const expected = zeros.filter((g) => g < 80);
  assert.equal(found.length, expected.length);
  found.forEach((g, i) => close(g, expected[i], 2e-6, `independently located zero ${i + 1}`));
  for (const g of zeros.slice(0, 60)) {
    const [re, im] = N.zeta(0.5, g);
    close(Math.hypot(re, im), 0, 2e-6, `|zeta(1/2 + ${g}i)|`);
  }
});

test("zeta matches known values", () => {
  close(N.zeta(2, 0)[0], Math.PI ** 2 / 6, 1e-10, "zeta(2)");
  close(N.zeta(4, 0)[0], Math.PI ** 4 / 90, 1e-10, "zeta(4)");
  close(N.zeta(0, 0)[0], -0.5, 1e-9, "zeta(0)");
  close(N.zeta(-1, 0)[0], -1 / 12, 1e-8, "zeta(-1)");
  close(N.zeta(0.5, 0)[0], -1.4603545088095868, 1e-9, "zeta(1/2)");
  // zeta(1/2 + 10i) = 1.5448952202 - 0.1153364652 i ; zeta(2 + 3i) = 0.7980219851 - 0.1137443081 i
  const a = N.zeta(0.5, 10);
  close(a[0], 1.5448952202, 1e-7, "Re zeta(1/2+10i)");
  close(a[1], -0.1153364652, 1e-7, "Im zeta(1/2+10i)");
  const b = N.zeta(2, 3);
  close(b[0], 0.7980219851, 1e-7, "Re zeta(2+3i)");
  close(b[1], -0.1137443081, 1e-7, "Im zeta(2+3i)");
});

test("the exact staircases count primes correctly", () => {
  const pi = N.piStaircase(100000);
  const known = [[10, 4], [100, 25], [1000, 168], [10000, 1229], [100000, 9592]];
  for (const [x, count] of known) assert.equal(N.evalStaircase(pi, x + 0.5), count);
  const psi = N.psiStaircase(1000);
  // psi(x) = log lcm(1..x)
  let lcm = 1n;
  const gcd = (a, b) => (b === 0n ? a : gcd(b, a % b));
  for (let n = 1n; n <= 60n; n++) lcm = (lcm * n) / gcd(lcm, n);
  close(N.evalStaircase(psi, 60.5), Math.log(Number(lcm)), 1e-9, "psi(60)");
  const J = N.riemannJStaircase(100);
  // J(10.5) = pi(10) + pi(sqrt 10)/2 + pi(10^(1/3))/3 = 4 + 2/2 + 1/3
  close(N.evalStaircase(J, 10.5), 4 + 1 + 1 / 3, 1e-12, "J(10.5)");
});

test("the explicit formula for psi(x) converges to the exact staircase", () => {
  const psi = N.psiStaircase(2000);
  // Test points sit well away from prime powers: next to a jump the truncated sum is still mid-climb.
  for (const x of [10.5, 20.5, 50.5, 94.5, 247, 1000.5]) {
    close(N.psiExplicit(x, zeros, 1000), N.evalStaircase(psi, x), 0.12, `psi(${x}) with 1000 zeros`);
  }
  // At a jump the formula converges to the midpoint.
  close(N.psiExplicit(23, zeros, 1000), N.evalStaircase(psi, 23), 0.2, "psi at the prime 23");
  // More zeros means a smaller average error.
  const error = (count) => {
    let total = 0, points = 0;
    for (let x = 5.25; x < 100; x += 0.5) { total += Math.abs(N.psiExplicit(x, zeros, count) - N.evalStaircase(psi, x)); points++; }
    return total / points;
  };
  const e10 = error(10), e100 = error(100), e1000 = error(1000);
  assert.ok(e10 > e100 && e100 > e1000, `average error should fall: ${e10}, ${e100}, ${e1000}`);
  assert.ok(e1000 < 0.05, `average error with 1000 zeros: ${e1000}`);
});

test("Riemann's formula for pi(x) converges to the exact prime count", () => {
  const pi = N.piStaircase(2000);
  const J = N.riemannJStaircase(2000);
  for (const x of [10.5, 20.5, 50.5, 94.5, 247, 1000.5]) {
    let j = N.riemannJSmooth(x);
    for (const g of zeros) j += N.riemannJWave(x, g);
    close(j, N.evalStaircase(J, x), 0.06, `J(${x}) with 1000 zeros`);
    close(N.piExplicit(x, zeros, 1000), N.evalStaircase(pi, x), 0.06, `pi(${x}) with 1000 zeros`);
  }
  // With no zeros at all the smooth term already lands within one prime of the truth here.
  close(N.piSmooth(100), 25, 1, "smooth approximation at 100");
  close(N.piSmooth(1000), 168, 1, "smooth approximation at 1000");
  close(N.logIntegral(1000), 177.6096579, 1e-6, "li(1000)");
});

test("Dirichlet characters are multiplicative and orthogonal", () => {
  for (const q of [1, 3, 4, 5, 7, 8, 12, 15, 16, 24, 30]) {
    const characters = N.dirichletCharacters(q);
    const units = [];
    for (let a = 0; a < q; a++) if (characters[0].phases[a] !== null) units.push(a);
    assert.equal(characters.length, units.length, `number of characters modulo ${q}`);
    assert.equal(characters.filter((c) => c.principal).length, 1);
    for (const chi of characters) {
      for (const a of units) for (const b of units) {
        const product = chi.phases[(a * b) % q], sum = chi.phases[a] + chi.phases[b];
        close(Math.cos(2 * Math.PI * product), Math.cos(2 * Math.PI * sum), 1e-9, `chi(ab) = chi(a)chi(b) mod ${q}`);
        close(Math.sin(2 * Math.PI * product), Math.sin(2 * Math.PI * sum), 1e-9, `chi(ab) = chi(a)chi(b) mod ${q}`);
      }
    }
    for (const chi of characters) for (const psi of characters) {
      let re = 0, im = 0;
      for (const a of units) { const angle = 2 * Math.PI * (chi.phases[a] - psi.phases[a]); re += Math.cos(angle); im += Math.sin(angle); }
      close(re, chi === psi ? units.length : 0, 1e-8, `orthogonality mod ${q}`);
      close(im, 0, 1e-8, `orthogonality mod ${q}`);
    }
  }
});

test("the Legendre symbol and Moebius function agree with small tables", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6].map((n) => N.legendreSymbol(n, 7)), [1, 1, -1, 1, -1, -1]);
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 30].map(N.mobius), [1, -1, -1, 0, -1, 1, -1, 0, 0, 1, -1]);
});
