## A.1 Rational enclosures

Here is one way to verify the numerical signs without assuming any accuracy for a library logarithm. For $1\le x\le 2$, put $z=(x-1)/(x+1)$ and

$$
L_h(x)=2\sum_{j=0}^{h-1}\frac{z^{2j+1}}{2j+1},\qquad 0\le\log x-L_h(x)\le\frac{2z^{2h+1}}{(2h+1)(1-z^2)}.
$$

Integrate the geometric series for $2/(1-z^2)$ from $0$ to $z$, then bound the remaining denominators by the first one omitted. For a positive integer $q=2^e x$, $1\le x<2$, apply this rule to $x$ and $2$ in $\log q=e\log 2+\log x$. Both bounds are nonnegative, so they may be squared. In linear combinations of squares exchange the endpoints for each negative coefficient.

For example, with $h=32$, the following are outward enclosures. The first two use (4.1), and the last two use (8.1).

| $n$ | Quantity | Lower bound | Upper bound |
| --- | --- | --- | --- |
| $210$ | $\Delta$ | $0.010673046596$ | $0.010673046597$ |
| $330$ | $\Delta$ | $-1.952662384516$ | $-1.952662384515$ |
| $2310$ | $\lambda_{\{5,7\}}(D)$ | $1.898546820077$ | $1.898546820078$ |
| $2310$ | $\lambda_{\{3,5,7,11\}}(D)$ | $-7.747255245293$ | $-7.747255245292$ |

The same bounds give $\log^2 5+\log^2 7-\log^2 11>0.62$. The file check_examples.py enumerates the residues on each of the five orbits, computes both gcds for every ordered pair and compares them with Proposition 2.3. It also evaluates the character sums for $210,330,2310$. In particular the comparison between $22\,470$ and $22\,890$ uses two complete eight-by-eight matrices.

## A.2 A finite four-prime census

For comparison with Theorem 4.1, take the $77$ odd primes below $400$. For each of the $\binom{77}4=1\,353\,275$ quadruples we counted signs on the seven nonconstant characters. The table describes this finite set alone. In particular the all-four character need not account for every negative direction in a balanced example.

| Case | $(n_+,n_-,n_0)$ | Count | First quadruple in lexicographic order |
| --- | --- | --- | --- |
| Balanced | $(6,1,0)$ | $1\,335\,474$ | $3,5,7,11$ |
| Balanced | $(5,2,0)$ | $15\,134$ | $3,5,7,23$ |
| Balanced | $(4,3,0)$ | $1\,566$ | $3,5,7,41$ |
| Balanced | $(3,4,0)$ | $868$ | $3,5,7,47$ |
| Dominated | $(3,3,1)$ | $233$ | $3,5,7,107$ |

For reproducibility, four_prime_check.py uses the following integer bounds. With $B=2^{128}$, enclose each $B\log p_i$ using $h=60$ above and check that both endpoints have the same floor $b_i$. Write $W_b=\sum_i b_i$. For a subset $S$ put $v_S=\min\{\sum_{i\in S}b_i,\sum_{i\notin S}b_i\}$. Then $0\le BD(S)-v_S<k$. For each nonconstant character the signed sum of the $v_S^2$, using one representative per class, differs from $-2B^2\lambda_T$ by at most

$$
Nk(2W_b+k).
$$

Indeed the difference of the squares in each summand is bounded by $k(2v_S+k)$. The test accepts a nonzero sign only outside the error interval. Every pair passed. For the remaining all-four zeros the code also checks the exact cancellations of Lemma 6.2, certifying the signs of the linear sums before taking their character sums. These are exactly the dominated quadruples. No floating-point diagnostic enters the counts.

## A.3 A check of the joint moments

The file check_moments.py expands the squared absolute products in Lemma 7.4 before taking expectations. After clearing denominators, every term is an integer multiple of $u^zv^{\bar z}$, with $u,v$ monomials in the two bases. If $x=p^a$, $y=q^a$, the ordering of such monomials is the ordering of the corresponding integer products at $a=1$, since the same positive power is used throughout. Replacing each term by its minimum according to (7.3) gives a polynomial identity on each of the two curves. The script checks all eight polynomials and the four shifted differences in Table 1. The inequalities for all depths and real powers follow analytically in Section 7.

## A.4 A finite test of the inertia argument

As a check that includes ties, check_inertia.py tests every nonincreasing list of $k$ weights from $\{1,\ldots,7\}$ for $4\le k\le 10$, and from $\{1,\ldots,4\}$ for $k=11,12$. All $20\,147$ lists passed both index bounds. Equality at the boundary of (5.1) occurred in $1717$ lists. In the strict case the program also checked $30\,831$ quartet signs in Lemma 5.3 and $11\,534$ binary projection ranks in Lemma 5.4. This enumeration uses integer character sums. The proof for arbitrary real weights in Section 5 does not depend on the enumeration.
