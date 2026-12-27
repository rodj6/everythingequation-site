## 9.1 Reconstruction on one sign orbit

The map from a modulus and an orbit to a matrix is a different step from the map $K_+\mapsto D$ or $K_+\mapsto d$. We now assume the entire local-sign orbit is given by its exact matrix as in Definition 2.1. Neither the ambient quotient nor the original residue labels are supplied.

**Proposition 9.1 (The visible prime powers).**

For an orbit with more than one point, the multiset of entries in one row of $K_+$ determines $k$. It determines either all prime-power components of $m=n/\gcd(n,2b_0)$, or exactly $k-1$ of them. In the second case, if their product is $P$, the possible remaining components are precisely the prime powers $Q>P$ coprime to $P$. Even the full matrix cannot distinguish these choices.

**Proof.**

The row has $2^{k-1}$ entries. By Proposition 2.3 its reciprocals are

$$
\{t:t\mid m,\ \gcd(t,m/t)=1,\ t<\sqrt m\}.
$$

Each occurs once. Indeed division into whole prime-power components gives complementary coprime divisors. Equality of the two would force $m=1$, and distinct subsets have different products.

The prime powers greater than one in this set are exactly the individual components below $\sqrt m$. At most one component can be larger. If one is missing, it satisfies $Q>\sqrt{PQ}$, or $Q>P$. Conversely, fix its sign positive. Every mismatch product $t$ of visible components is at most $P$, whereas its complement is at least $Q$. Thus every pair has $K_+=1/t$, independently of $Q$. All such choices occur, for instance with $b_0=1$, $n=2PQ$.

A singleton alone cannot distinguish zero active factors from one. Even when $m$ is known, one needs further information to infer $n$. For a unit $b_0$, $m=n/\gcd(n,2)$, so $105$ and $210$ give the same orbit record. For nonunits there are more possibilities.

## 9.2 The moduli 22,470 and 22,890

**Proposition 9.2 (One supplementary fraction).**

Let $n=210p$ with $p>105$ prime and take $\mathcal O_n(1)$. The maximum-overlap matrices are identical under the labelling by the three signs at $3,5,7$ relative to the sign at $p$. On this family, one additional normalised minimum overlap at a known pair recovers $n$.

**Proof.**

Choose representatives $b,c$ with sign $+$ at $p$. Let $t\mid 105$ be the product of the smaller odd primes where they differ. At each odd prime the difference vanishes exactly on agreement and the sum exactly on disagreement, since the two signs are distinct. At $2$ both vanish. Thus

$$
\gcd(n,b-c)=n/t,\qquad \gcd(n,b+c)=2t.
$$

Since $t\le105<p\le 105p/t$, the fractions in decreasing order are

$$
K_+=1/t,\qquad K_-=t/(105p),\qquad K_+K_-=2/n.\tag{9.1}
$$

This proves the assertion for every pair, including the diagonal.

For a concrete comparison take $p=107,109$. The eight possible reciprocals of the maximum are $1,3,5,7,15,21,35,105$ in either case. The three selected comparisons below exhibit what is lost.

| Mismatches | Common $K_+$ | $K_-$ at $22\,470$ | $K_-$ at $22\,890$ |
| --- | --- | --- | --- |
| None | $1$ | $1/11235$ | $1/11445$ |
| $3,5$ | $1/15$ | $1/749$ | $1/763$ |
| $3,5,7$ | $1/105$ | $1/107$ | $1/109$ |

An observer who can request the other orientation at the marked self-comparison $b=c=1$ obtains $K_-=2/n$, hence $n=2/K_-$. No mark is needed if the two fractions can be read for the same arbitrary pair, since then $n=2/(K_+K_-)$. The observer must know that fractions are normalised by the grid size, and that the source is an even modulus on the orbit of $1$. Access to the other comparison is an extra assumption. Nothing in a change of scale of $K_+$ supplies it.

More generally (2.3) recovers the adjusted modulus $m$ on a fixed local-sign orbit. In fact one matched pair then fixes the entire minimum-overlap matrix, since $K_-(u,v)=1/(mK_+(u,v))$ on that orbit. The product need not be constant on $X_n$. For example $[0],[1]$ give $1/n^2$, while $[0],[0]$ give $1$. No optimality among measurement procedures is asserted.
