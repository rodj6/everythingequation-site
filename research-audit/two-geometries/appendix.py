"""Independent finite checks for Two Geometries, Appendix A. Python 3.11+, stdlib.

This is site audit code, distinct from the programs named in the paper.
Run without -O. No URLs, manuscripts, publisher code or floating-point logs required.
"""
import json
from collections import Counter
from fractions import Fraction
from functools import cache
from itertools import combinations, combinations_with_replacement, product
from math import comb, gcd, isqrt, prod


@cache
def logarithm(q, h):
    def bounds(x):
        z = (x-1) / (x+1)
        partial = 2 * sum(z**(2*j+1) / (2*j+1) for j in range(h))
        return partial, partial + 2 * z**(2*h+1) / ((2*h+1) * (1-z*z))

    exponent = q.bit_length()-1
    return tuple(exponent * a + b for a, b in
                 zip(bounds(Fraction(2)), bounds(Fraction(q, 2**exponent))))


def square_sum(pairs):
    low = high = 0
    for coeff, q in pairs:
        ends = [coeff * x * x for x in logarithm(q, 32)]
        low += min(ends)
        high += max(ends)
    return low, high


def examples():
    rows = {}
    comparisons = 0
    for n, p in [(210, 7), (330, 11), (2310, 11), (22470, 107), (22890, 109)]:
        primes = [3, 5] + ([7] if n > 330 else [])
        labels = {sum(1 << j for j, q in enumerate(primes) if u % q != 1): u
                  for u in range(n) if (u*u - 1) % n == 0 and u % p == 1}
        size = 1 << len(primes)
        assert len(labels) == size
        matrix = []
        for a in range(size):
            row = []
            for b in range(size):
                comparisons += 1
                u, v = labels[a], labels[b]
                r = prod(q for j, q in enumerate(primes) if ((a ^ b) >> j) & 1)
                x = n // gcd(n, u - v)
                y = n // gcd(n, u + v)
                assert x == r and x * y == n // 2, (n, a, b)
                row.append(min(x, y))
            matrix.append(row)
        assert all(q == matrix[0][a ^ b] for a, row in enumerate(matrix)
                   for b, q in enumerate(row))
        rows[n] = matrix
    assert rows[22470] == rows[22890]

    def character(n, mask):
        return [(-1)**((j & mask).bit_count()) for j in range(len(rows[n]))]

    def eigen(n, mask):
        return square_sum((Fraction(-c, 2), q) for c, q in zip(character(n, mask), rows[n][0]))

    def enclosed(result, lower, upper):
        lo, hi = result
        assert Fraction(lower) <= lo <= hi <= Fraction(upper), (lower, upper)

    enclosed(square_sum([(1, 3), (1, 5), (-1, 7)]), "0.010673046596", "0.010673046597")
    enclosed(square_sum([(1, 3), (1, 5), (-1, 11)]), "-1.952662384516", "-1.952662384515")
    enclosed(eigen(2310, 6), "1.898546820077", "1.898546820078")
    enclosed(eigen(2310, 7), "-7.747255245293", "-7.747255245292")
    assert square_sum([(1, 5), (1, 7), (-1, 11)])[0] > Fraction(62, 100)
    for n, pos, neg in [(210, 3, 0), (330, 2, 1), (2310, 6, 1)]:
        modes = [eigen(n, j) for j in range(1, len(rows[n]))]
        assert sum(lo > 0 for lo, hi in modes) == pos
        assert sum(hi < 0 for lo, hi in modes) == neg
        assert all(sum(Fraction(c, q) for c, q in zip(character(n, j), rows[n][0])) > 0
                   for j in range(len(rows[n])))

    # The order of the characters is that of Figure 4 (fixed positive sign at 11).
    for j, value, num in zip([3, 5, 1, 6, 2, 4, 7], [
            "4.210959", "3.471654", "2.478541", "1.898547", "6.818331", "9.950187", "-7.747255"
        ], [796, 884, 964, 1152, 1312, 1488, 436]):
        lo, hi = eigen(2310, j)
        assert round(lo, 6) == round(hi, 6) == Fraction(value)
        assert sum(s * (1155 // q) for s, q in zip(character(2310, j), rows[2310][0])) == num
    return {"orderedPairs": comparisons, "enclosures": 4, "figure4Characters": 7,
            "identicalMaxima": 64, "reciprocalRows": {n: v[0] for n, v in rows.items()}}


def census():
    primes = [p for p in range(3, 400, 2) if all(p % j for j in range(2, isqrt(p)+1))]
    assert len(primes) == 77
    logs = {}
    for p in primes:
        a, b = (int(x * 2**128) for x in logarithm(p, 60))
        assert a == b
        logs[p] = a
    frequencies = Counter()
    first = {}
    for ps in combinations(primes, 4):
        a, b, c, d = map(logs.__getitem__, ps)
        err = 8 * 4 * (2*(a+b+c+d) + 4)
        # One representative for each class, with the largest sign fixed.
        # Butterfly transform of squared lengths, in pairs by successive bits.
        x = a*a
        y = b*b
        z = (a+b)**2
        r = c*c
        s = min(a+c, b+d)**2
        t = min(b+c, a+d)**2
        u = min(a+b+c, d)**2
        l0, l1, l2, l3 = x+y+z, -x+y-z, x-y-z, -x-y+z
        h0, h1, h2, h3 = r+s+t+u, r-s+t-u, r+s-t-u, r-s-t+u
        pairs = (l1+h1, l2+h2, l3+h3, l0-h0, l1-h1, l2-h2)
        quartet = l3-h3
        assert min(map(abs, pairs)) > err
        dominated = ps[3] > ps[0]*ps[1]*ps[2]
        if abs(quartet) <= err:
            # Lemma 6.2: certify all four vanished coefficients on the full cube.
            # The error in each scaled signed sum has magnitude below 4.
            assert dominated
            sums = [0]*4
            for signs in product((-1, 1), repeat=4):
                value = sum(i*j for i, j in zip((a, b, c, d), signs))
                assert abs(value) > 4
                for j in range(4):
                    sums[j] += (1 if value > 0 else -1) * prod(signs) * signs[j]
            assert sums == [0]*4
        else:
            assert not dominated and quartet > err
        pos = sum(v < 0 for v in pairs)
        zero = int(dominated)
        sig = (pos, 7-pos-zero, zero)
        frequencies[sig] += 1
        first.setdefault(sig, ps)
    assert frequencies == {(6, 1, 0): 1335474, (5, 2, 0): 15134, (4, 3, 0): 1566,
                           (3, 4, 0): 868, (3, 3, 1): 233}
    assert [first[k] for k in sorted(first, reverse=True)] == [
        (3, 5, 7, p) for p in (11, 23, 41, 47, 107)]
    return {"quadruples": frequencies.total(), "classes": [
        {"signatureAndExtraNullity": k, "count": n, "first": first[k]}
        for k, n in frequencies.items()]}


def moments():
    # Coefficients of x^i y^j after integration using (7.3). Before averaging,
    # each factor contributes two powers of z and its conjugate.
    table = {(1, 1): (14, 4, 12, 32, 0), (1, -1): (18, 4, 52, 24, 32),
             (-1, 1): (18, 4, 60, 16, 16), (-1, -1): (14, 4, 36, 24, 16)}

    def factors(s):
        return [(1, 0, 1), (0, 1, s), (0, 0, -1-s)]

    for p, q in [(2, 7), (3, 5)]:
        for (s, t), (a, b, c, d, e) in table.items():
            coeff = Counter()
            for m, n, r, h in product(factors(s), factors(s), factors(t), factors(t)):
                u = (m[0]+n[1], r[0]+h[1])
                v = (m[1]+n[0], r[1]+h[0])
                smaller = min((u, v), key=lambda ij: p**ij[0] * q**ij[1])
                coeff[smaller] += m[2]*n[2]*r[2]*h[2]
            # All polynomials have degree <=2 in each variable. Equality on a
            # 3 by 3 product grid is an exact identity. Use the same branch
            # throughout a grid, as the branch is fixed by the two primes.
            for x, y in product(range(3, 6), range(5, 8)):
                N = sum(v * x**i * y**j for (i, j), v in coeff.items())
                expected = 2*(x-1)*(2*(y-1) + (2+t)*(2-s*(x-1)))
                if p*p > q:
                    expected += 4*s*(1+t)*(x*x-y)
                assert N == expected
                if (p, q) == (3, 5):
                    explicit = {(1, 1): x*x+2*x*y+10*x-6*y-7,
                                (1, -1): (x-1)*(2*y+1-x),
                                (-1, 1): (x+1)*(2*y-1-x),
                                (-1, -1): (x-1)*(x+2*y-1)}
                    assert N == 2*explicit[s, t]
                    U, V = x-3, y-5
                    common = U*U*V*V + 8*U*U*V + 4*U*V*V + 28*U*V
                    assert ((x-1)*(y-1))**2-N-common == a*U*U + b*V*V + c*U + d*V + e
    return {"jointMomentIdentities": 8, "table1Numerators": 4, "shiftedDifferences": 4}


def binary_rank(rows):
    basis = {}
    for row in rows:
        while row:
            pos = row.bit_length()
            if pos not in basis:
                basis[pos] = row
                break
            row ^= basis[pos]
    return len(basis)


def inertia():
    lists = boundary = quartets = projections = 0
    for k in range(4, 13):
        size = 1 << (k-1)
        for weights in combinations_with_replacement(range(7 if k <= 10 else 4, 0, -1), k):
            lists += 1
            W = sum(weights)
            # First sign positive here. Character bit 0 corresponds to index 2.
            sums = [0]
            for w in weights[1:]:
                sums.extend([s+w for s in sums])
            values = [min(s, W-s)**2 for s in sums]
            for i in range(k-1):
                step = 1 << i
                for start in range(0, size, 2*step):
                    for j in range(start, start+step):
                        l, r = values[j], values[j+step]
                        values[j], values[j+step] = l+r, l-r
            # Nonconstant entries are -2 times the centred eigenvalues.
            assert sum(v < 0 for v in values[1:]) >= k-1
            negative = [i for i, v in enumerate(values) if i and v > 0]
            assert len(negative) >= comb(k-2, 2)
            surplus = 2*sum(weights[2:6])-W
            if surplus == 0:
                boundary += 1
            if surplus > 0:
                for i, j in combinations(range(3, min(6, k)+1), 2):
                    assert values[1 | (1 << (i-2)) | (1 << (j-2))] > 0
                    quartets += 1
                for i in range(7, k+1):
                    mask = (1 << (i-3))-1
                    rank = binary_rank((x >> 1) & mask for x in negative if x.bit_length() == i-1)
                    assert rank == i-3
                    projections += 1
    assert (lists, boundary, quartets, projections) == (20147, 1717, 30831, 11534)
    return {"lists": lists, "boundary": boundary, "quartetSigns": quartets,
            "binaryProjectionRanks": projections}


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O. The checks rely on assertions.")
    print(json.dumps({"A.1": examples(), "A.2": census(), "A.3": moments(), "A.4": inertia()}, indent=2))

