## 1.1 What does one reflection change?

Take the two grids

$$
x+y=0,\qquad x+29y=0\pmod{210}.
$$

Each contains $210$ points. In the given orientation they have fourteen points in common, since $28y=0\pmod{210}$. Reflect the second grid by replacing $y$ by $-y$. The equation for a common point becomes $30y=0\pmod{210}$, and now there are thirty. The larger fraction of common points is $1/7$.

There is a reason why even the better orientation misses six points in seven. Modulo $3$ and $5$ the slope $29$ agrees with $-1$, whereas modulo $7$ it agrees with $1$. At $2$ the signs coincide. Each local grid can be matched exactly, but one reflection must serve all the primes.

![Modulo 15, S₁ and S₁₁ meet in 5 points (1/3 of each grid). After reflection S₁ and S₋₁₁ meet in 3 points (1/5).](/publications/research-editions/two-geometries/figure-1.svg)

Figure 1: Both orientations at the smaller modulus $15$. Solid and open dots show the two grids. A larger teal dot marks a coincidence. The grid of slope $11$ agrees with slope $1$ at $5$ and with slope $-1$ at $3$.

Suppose the larger fraction $K_+$ is known for every pair. How much of the geometry is determined before we specify what a length is? Two natural answers come from the index of an intersection and the inner product of normalised indicators. They give

$$
D=-\log K_+,\qquad d=\sqrt{2-2K_+},\qquad K_+=e^{-D}=1-\tfrac12 d^2.\tag{1.1}
$$

Each length determines the other, entry by entry. At modulus $2310$ the same eight sign classes need one negative direction for $D$, while $d$ gives a Euclidean simplex of dimension seven. We will determine where the obstruction arises and why the second construction works for every modulus.

## 1.2 The two domains and the main results

Write $X_n=(\mathbb Z/n\mathbb Z)/\{b\sim -b\}$. Within $X_n$, the local-sign orbit $\mathcal O_n(b_0)$ consists of the classes obtained by choosing $b_0$ or $-b_0$ separately at each exact prime-power factor of $n$. The number $k$ of effective choices before making the global identification is the number of distinct primes dividing $n/\gcd(n,2b_0)$. We count the positive and negative eigenvalues of the centred Gram matrix of a distance, and call the ordered pair its signature.

Throughout, $\log$ is the natural logarithm. Powers of an overlap are taken entry by entry. In particular $d_a=\sqrt{2-2K_+^a}$ retains the same record for each known $a>0$, since $K_+=(1-d_a^2/2)^{1/a}$.

**Theorem 1.1 (Two geometries).**

Let $n\ge 1$.

(i) On $\mathcal O_n(b_0)$ with $k\ge 4$, the signature of $D$ satisfies

$$
n_+\ge k-1,\qquad n_-\ge\binom{k-2}{2}.
$$

Each minimum is attained for every $k\ge 4$, already with $b_0=1$ and $n$ a product of distinct odd primes.

(ii) On $X_n$, the matrix with entries $K_+([b],[c])^a$ is strictly positive definite for every real $a\ge 1$. On any $m$ distinct classes, $d_a=\sqrt{2-2K_+^a}$ has least Euclidean dimension $m-1$.

Theorem 1.1(i) follows from Theorem 5.1 and Proposition 5.5. The two minima have different constructions. Theorem 1.1(ii) follows from Theorem 7.1. Proposition 8.1 determines exactly which sign orbits admit every positive power. The proof of Theorem 7.1 bounds the *smaller* overlap relative to a single orientation. The same smaller overlap reappears in Section 9, where it separates two moduli which the larger overlap fails to distinguish.

## 1.3 Relation to earlier work

The Signs instrument of the Arithmetic Observatory [5, pp. 2, 4–5] gives the grid comparison, the weighted local choices under global reversal and the examples at $210$ and $330$. Before reversal, the logarithmic length divided by $\log n$ for $n>1$ is Lenstra’s $n$-adic metric [3, pp. 175–176]. He gives its weighted Hamming description for squarefree $n$. We retain the unnormalised logarithm, so that coprime factors contribute additively.

The passage to opposite sign classes gives a quotient of a weighted Hamming cube. Fourier analysis of cube quotients is well established, for instance in [2, §3]. We use it to count the signs of the centred squared-distance form. The distance-matrix interpretation of these counts is classical [1]. We recall its short proof below.

Maximising an inner product over a group can destroy positivity. Mixon and Qaddura [4, §5, Theorem 38] characterise positivity of max filtering on an entire orthogonal orbit space with closed orbits. Here the vectors are a finite family of congruence-grid indicators. What permits the maximum on this family is a decomposition by local orders and congruences, including a separate treatment at $2$.
