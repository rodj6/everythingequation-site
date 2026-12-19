// Paper VI, §21.2. Compute the cyclic subgroups by adding the actual marked point.
// Browser API: MarkMath.orbit(t, q), MarkMath.compare(t, q, a, b).
const MarkMath = (() => {
  "use strict";
  const cache = new Map();
  const mod = (a, q) => ((a % q) + q) % q;

  function orbit(t, q) {
    if ((t !== 0 && t !== 1) || (q !== 3 && q !== 5))
      throw new RangeError("Choose t = 0 or 1 and q = 3 or 5.");
    const key = t * 10 + q;
    if (cache.has(key)) return cache.get(key);

    // Ascending powers of x. The zero polynomial is [].
    const m = a => mod(a, q);
    const poly = a => {
      a = a.map(m);
      while (a.length && !a[a.length - 1]) a.pop();
      return a;
    };
    const inv = a => {
      for (let b = 1; b < q; b++) if (m(a * b) === 1) return b;
      throw new Error("Cannot invert zero.");
    };
    const scale = (a, c) => poly(a.map(x => x * c));
    const sum = (a, b) => {
      const out = a.slice();
      b.forEach((x, i) => { out[i] = (out[i] || 0) + x; });
      return poly(out);
    };
    const product = (a, b) => {
      const out = new Array(a.length + b.length).fill(0);
      a.forEach((x, i) => b.forEach((y, j) => { out[i+j] += x*y; }));
      return poly(out);
    };
    function divrem(a, b) {
      const r = a.slice(), d = [], c = inv(b[b.length - 1]);
      while (r.length >= b.length) {
        const s = r.length - b.length, k = m(c * r[r.length - 1]);
        d[s] = k;
        b.forEach((x, i) => { r[i+s] = m(r[i+s] - k*x); });
        r.pop();
      }
      return [poly(d), poly(r)];
    }
    const exact = (a, b) => {
      const [d, r] = divrem(a, b);
      if (r.length) throw new Error("Inexact Mumford quotient.");
      return d;
    };
    const atOne = a => m(a.reduce((s, x) => s+x, 0));

    // Y = 2y+1. The transformed equation is Y²=f(x), P=(1,1).
    const f = poly([1, 8-4*t, 4*t, -12, 0, 4]);
    const linear = [q-1, 1];
    const gap = v => sum(f, scale(product(v, v), -1));
    function step({u, v}) {
      const U = atOne(u), V = atOne(v);
      if (!U && V === q-1) {
        // P plus its hyperelliptic conjugate is equivalent to twice infinity.
        u = exact(u, linear);
      } else {
        // Extend the interpolant v by lambda*u. Repeated points use contact
        // of one higher order, obtained by evaluating (f-v²)/u at 1.
        const lambda = U ? (1-V) * inv(U) : atOne(exact(gap(v), u)) * inv(2*V);
        v = sum(v, scale(u, lambda));
        u = product(linear, u);
        const residual = exact(gap(v), u);
        if (u.length === 4) {
          u = scale(residual, inv(residual[residual.length-1]));
          v = scale(v, -1);
        }
      }
      v = divrem(v, u)[1];
      return {u, v};
    }
    const points = [];
    let D = {u:[1], v:[]};
    do {
      Object.freeze(D.u);
      Object.freeze(D.v);
      points.push(Object.freeze(D));
      D = step(D);
      // At most sum_{i=0}^2 q^(2i) candidate reduced pairs.
      if (points.length > 1 + q*q + q**4) throw new Error("Orbit did not close.");
    } while (D.u.length !== 1);
    cache.set(key, Object.freeze(points));
    return points;
  }

  function compare(t, q, a, b = 0) {
    if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b))
      throw new RangeError("Mark powers must be safe integers.");
    const N = orbit(t,q).length;
    // Reduce before subtracting to avoid overflow for opposite large integers.
    const delta = mod(a % N - b % N, N);
    let x = N, y = delta;
    while (y) [x, y] = [y, x % y];
    const order = N / x, gain = Math.log(order), baseGain = 3 * Math.log(N);
    return {N, delta, order, gain, baseGain, augmentedGain:baseGain + gain};
  }
  // Nonadaptive reference powers b = 0,1,...,count-1. Equal readouts at
  // q=3,5 amount to the same gcd with their coprime product. Exact integers
  // label the partitions. Floating-point equality plays no role.
  const partitionCache = new Map();
  function profile(t, a, count = 1) {
    if (!Number.isSafeInteger(a) || !Number.isInteger(count) || count < 0 || count > 36)
      throw new RangeError("Choose an integer mark and 0 to 36 reference powers.");
    const modulus = orbit(t, 3).length * orbit(t, 5).length;
    if (!partitionCache.has(modulus)) {
      const gcd = Array.from({length:modulus}, (_, i) => {
        let y = modulus;
        while (i) [y, i] = [i, y % i];
        return y;
      });
      const layers = [];
      let labels = Array(modulus).fill(0);
      let minimum;
      for (let k = 0; k <= 36; k++) {
        const groups = new Map();
        labels = labels.map((id, i) => {
          const key = k ? id*(modulus+1)+gcd[mod(i-k+1,modulus)] : 0;
          if (!groups.has(key)) groups.set(key, {id:groups.size, values:[]});
          const group = groups.get(key);
          group.values.push(i);
          return group.id;
        });
        const cells = Array.from(groups.values(), group => Object.freeze(group.values));
        layers.push({labels, cells});
        if (cells.length === modulus) { minimum = k; break; }
      }
      partitionCache.set(modulus, {layers, minimum});
    }
    const {layers, minimum} = partitionCache.get(modulus);
    const {cells, labels} = layers[Math.min(count,minimum)];
    return {modulus, distinct:cells.length, candidates:cells[labels[mod(a,modulus)]], minimum};
  }
  return Object.freeze({orbit, compare, profile});
})();
