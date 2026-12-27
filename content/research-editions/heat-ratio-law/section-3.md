The largest positive gap is the top energy because there is a unique mode at zero. Its mass involves both the top multiplicity and the unknown order. There is no general way to read the order from that one fraction alone. For instance $C_{16}$ at increment 1 has counts $1,1,2,4,8$, while $C_{25}$ at increment 2 has counts $1,4,20$ placed at $0,2,4$. In both cases the largest gap is 4, with probability $8/240=20/600=1/30$. At gap 1 the first law has mass $43/240$ and the second has none. The argument below uses the extreme mass together with the entire law.

### 3.1 A common integer comparison

**Lemma 3.1 (Simultaneous specialization).**

Given two candidate models, let $S_{*}$ consist of zero, all increments, all energies and all signed gaps of both. There is a $\mathbb{Q}$-linear map $\pi$ from their common rational span into $\mathbb{Q}$ taking integer values on $S_{*}$ and preserving the strict order on $S_{*}$. Replacing every $c_{p}$ in both models by $\pi(c_{p})$ carries their energy multisets and gap laws to their images under the same map. Equality of the images is equivalent to equality of the original multisets or laws, respectively.

*Proof.*

Choose a basis $b_{1},\ldots,b_{l}$ over $\mathbb{Q}$ of the span of the union of the two increment lists and write $x=q(x)\cdot b$, with $q(x)\in\mathbb{Q}^{l}$. For each $x<y$ in $S_{*}$, the strict half-space

$$
(q(y)-q(x))\cdot t>0
$$

contains $b$. There are finitely many conditions. Their intersection contains a box about $b$, so one can choose a rational vector $t\in\mathbb{Q}^{l}$ inside by approximating its coordinates. Let $L$ be a positive common denominator of all $q(x)\cdot t$ for $x\in S_{*}$. Define $\pi(x)=Lq(x)\cdot t$ on the span. It preserves all rational linear identities, including the expressions for energies and gaps. It is injective on $S_{*}$ and preserves positivity there. Hence the same indices contribute to each relabelled atom with the same masses, and no two different keys in the comparison have merged. Injectivity on the union gives the reverse implication.

□

The map need not be injective on the whole span. It is chosen for two hypothetical sources, even when they have different primes. The observer never has to find this map or a basis of hidden rates.

**Corollary 3.2 (A grid from the reported sites).**

Let $S=\{0\}\cup\operatorname{supp}\nu$. There exists a strictly increasing map $y:S\to\mathbb{Z}$ fixing zero and satisfying $y_{x}+y_{z}=y_{w}$ whenever $x+z=w$ in $S$. Any such map carries every compatible energy multiset, translated to minimum zero, to a multiset whose law is $y_{*}\nu$. For the group model this is exactly the model with increments $y_{c_{p}}$.

*Proof.*

Impose the stated equations and strict inequalities on variables $y_{s}$. The actual sites are one real solution. The equality space has a rational basis by elimination. Approximate the coordinates in this basis by rationals closely enough to retain each strict inequality and clear denominators. Alternatively enumerate integer vectors in expanding boxes until the finite tests succeed.

Every positive energy occurs as a gap against zero. For two energy values $x,w$, the triple $x+(w-x)=w$ therefore occurs in $S$, even when the difference is zero. Each ordered pair moves to the required difference with its weight unchanged. In the group model every partial sum formed by adding the increments up to the specified levels is itself an energy. Following these additions proves the last assertion.

□

The grid can have a very large numerical span. We use it to establish identifiability. The efficient inverse will need only short paths inside $S$.

### 3.2 The polynomial and its zeros

After this comparison write $u_{p}=\pi(c_{p})>0$. Let $P$ count projected energies and let $H$ record their gap probabilities. In the integer comparison we use $\nu$ for the projected law and $D$ for its largest gap. In particular $D$ is now a degree, while the mass at that gap is unchanged. We have

$$
P(X)=\sum_{\chi}X^{\pi(E(\chi))}=\prod_{p|n}M_{p}(X^{u_{p}}),\qquad H(X)=\sum_{s\in\operatorname{supp}\nu}\nu(\{s\})X^{s}.\tag{8}
$$

The first identity uses the independent primary choices even when several tuples produce the same monomial. In particular $P(0)=1$, $P(1)=n$, and $D=\deg P=\sum_{p}a_{p}u_{p}$ is the largest positive exponent of the Laurent polynomial $H$.

**Lemma 3.3 (Location of zeros).**

All zeros of $P$ are in $|X|\le1$. In the model ([1](/research/heat-ratio-law/section-1#eq-1)) its only possible zeros on $|X|=1$ are the zeros of $1+X^{u_{2}}$ when $G_{2}\simeq C_{2}$. These zeros are simple.

*Proof.*

If $|z|>1$, Lemma [2.1](/research/heat-ratio-law/section-2#lemma-2.1) gives

$$
\left\vert \sum_{j<a}m_{j}z^{j}\right\vert \le\sum_{j<a}m_{j}|z|^{j}<m_{a}|z|^{a}.
$$

For a zero on the unit circle the leading coefficient must equal the preceding sum and every term of the latter sum must have the same argument. Indeed equality in the triangle inequality forces this by expanding the square of the modulus. If $a\ge2$, the constant and linear terms force $z=1$, where $M_{p}$ is positive. For $a=1$ equality requires $p^{d}-1=1$, hence $G_{p}=C_{2}$. Apply these facts at $z=X^{u_{p}}$. There is at most one such primary component and $1+X^{u_{2}}$ has nonzero derivative at every root.

□

The dominant coefficient inequality applies to the separate polynomials. The product need not have it. For the opening example the product has leading coefficient 2 and the other coefficients sum to 4.

Counting all ordered pairs, including the diagonal, gives

$$
P(X)P(X^{-1})=n+n(n-1)H(X).\tag{9}
$$

The added $n$ is a constant polynomial. All ties of distinct indices already occur in $H$. On the unit circle $H(z)$ is real by symmetry and $H(z)\le1$ by the triangle inequality. With $F=P/n$ and $h=\nu(\{D\})$ we get

$$
|F(z)|^{2}=H(z)+\dfrac{1-H(z)}{n}=\dfrac{1}{n}+\biggl( 1-\dfrac{1}{n}\biggr) H(z),\quad |z|=1,\tag{10}
$$

$$
[X^{D}]F=h(n-1).\tag{11}
$$

Here $[X^{D}]$ extracts a coefficient. For ([11](/research/heat-ratio-law/section-3#eq-11)) each top character pairs with the unique bottom character in precisely one order for the positive extreme. Equivalently compare the coefficient of $X^{D}$ in ([9](/research/heat-ratio-law/section-3#eq-9)) using $P(0)=1$.

### 3.3 A boundary comparison including equality

We record the elementary analytic step in a form allowing repeated zeros at the same point, even though the boundary zeros in Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) are simple.

**Lemma 3.4 (Comparison at infinity).**

Let $F_{1},F_{2}$ be complex polynomials of the same degree $D$. Suppose $F_{1}$ has no zero outside the closed unit disk and $|F_{2}|\le|F_{1}|$ on its boundary. For leading coefficients $b_{1},b_{2}$ we have $|b_{2}|\le|b_{1}|$. Equality implies $F_{2}=(b_{2}/b_{1})F_{1}$.

*Proof.*

Set $U_{i}(w)=w^{D}F_{i}(1/w)$, completing the polynomials by $U_{i}(0)=b_{i}$. The denominator of $\Phi=U_{2}/U_{1}$ has no zero in $|w|<1$. In these coordinates $\Phi(0)=b_{2}/b_{1}$ is the value of $F_{2}/F_{1}$ at infinity.

At each boundary zero $\zeta$ of $U_{1}$ write $U_{i}(w)=(w-\zeta)^{k_{i}}B_{i}(w)$, $B_{i}(\zeta)\neq0$, allowing $k_{2}=0$. The inequality holds for the $U_{i}$ on the circle. If $k_{2}<k_{1}$, division by $|w-\zeta|^{k_{2}}$ and passage to $\zeta$ along the circle would give $|B_{2}(\zeta)|\le0$. Thus $k_{2}\ge k_{1}$. Cancel these powers at every boundary zero, using the total multiplicity at that point. The quotient is continuous on the closed disk and the bound $|\Phi|\le1$ on the circle extends to the cancelled points by continuity.

For completeness the reduced denominator is a nonzero constant times a product of $1-w/\alpha$ with $|\alpha|>1$, by factorization over $\mathbb{C}$. Each reciprocal has a geometric series converging absolutely and uniformly on $|w|\le1$, since its terms are bounded by $|\alpha|^{-k}$. Finite products and multiplication by the numerator preserve these properties. Integration term by term kills every positive power of $w$, giving

$$
\Phi(0)=\dfrac{1}{2\pi}\int_{0}^{2\pi}\Phi(e^{it})\mathrm{d}t.
$$

This proves the bound. If $\eta=\Phi(0)$ has modulus one, the continuous nonnegative function $1-\Re(\overline{\eta}\Phi)$ on the circle has mean zero. It vanishes everywhere, so $\Phi=\eta$ there by $|\Phi|\le1$. The polynomial $U_{2}-\eta U_{1}$ has infinitely many zeros and is identically zero. Reversal gives the assertion.

□

### 3.4 Restoring the missing pairs

**Theorem 3.5 (Restoration of the diagonal).**

Equal laws in ([2](/research/heat-ratio-law/section-1#eq-2)) imply equal cardinalities and equal energy multisets with their zero fixed at the stationary mode.

*Proof.*

Use Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1). The two integer models have common $H,D,h$. Indeed each ordered pair is pushed forward with its probability unchanged. On each side the largest positive exponent of this common $H$ is the degree of the energy polynomial, by pairing a maximum with the minimum. The diagonal correction changes only the constant term. Thus both degrees equal $D$. Order them so that $n_{2}\ge n_{1}$. By ([10](/research/heat-ratio-law/section-3#eq-10)),

$$
|F_{1}(z)|^{2}-|F_{2}(z)|^{2}=(1-H(z))(1/n_{1}-1/n_{2})\ge0\qquad (|z|=1).
$$

Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) permits the use of Lemma [3.4](/research/heat-ratio-law/section-3#lemma-3.4). Since $h>0$, ([11](/research/heat-ratio-law/section-3#eq-11)) gives

$$
1\ge\dfrac{h(n_{2}-1)}{h(n_{1}-1)}\ge1.
$$

Consequently $n_{1}=n_{2}$. Equality in the comparison gives $F_{2}=F_{1}$, also fixed by $F_{i}(1)=1$. Multiplication by the common order recovers equality of $P_{1},P_{2}$. Their coefficients are the projected energy multiplicities. The same specialization is injective on both energy lists taken together, giving equality in the original units.

□

**Proposition 3.6 (Maximal size from one admissible grid).**

Consider arbitrary finite multisets of real energies with at least two levels and a simple minimum, translated to minimum zero. Use the same nonself experiment. Suppose that for one realization of a given law some grid of Corollary [3.2](/research/heat-ratio-law/section-3#corollary-3.2) puts all zeros of its forward count polynomial in the closed unit disk. It has the largest cardinality of *all* such simple-minimum realizations and is unique at that cardinality. In particular the law identifies a realization within the class admitting such a grid.

*Proof.*

Take this realization as the first and any rival of at least its size as the second. Use the first grid on both. The identities ([9](/research/heat-ratio-law/section-3#eq-9))–([11](/research/heat-ratio-law/section-3#eq-11)) use only pair counting and the simple minimum. In Lemma [3.4](/research/heat-ratio-law/section-3#lemma-3.4) only $F_{1}$ needs a zero restriction. The proof of Theorem [3.5](/research/heat-ratio-law/section-3#theorem-3.5) therefore forces equality, and the common grid is injective. Two realizations admitting possibly different grids must each be maximal, proving the final assertion.

□

**Exactly three possible sizes.** For arbitrary profiles at $0,1,2$ the following counts illustrate the distinction between maximality and unrestricted uniqueness. The columns on the right count ordered distinct pairs at one sign.

| $(w_{0},w_{1},w_{2})$ | $n$ | 0 | $+1$ | $+2$ | $n(n-1)$ |
| --- | --- | --- | --- | --- | --- |
| $(1,4,1)$ | 6 | 12 | 8 | 1 | 30 |
| $(1,6,3)$ | 10 | 36 | 24 | 3 | 90 |
| $(1,7,7)$ | 15 | 84 | 56 | 7 | 210 |

All give $2/5,4/15,1/30$ at those sites, with the last two probabilities repeated at the negatives. These exhaust the simple-minimum possibilities. Every energy belongs to $\{0,1,2\}$, so write the profile as $(1,A,B)$, allowing a missing middle. Then $B=n(n-1)/30$, $A=n-1-B$ and $A(1+B)=4n(n-1)/15$. Cancelling $n-1$ and expanding gives $(n-6)(n-10)(n-15)=0$. The roots of $1+7X+7X^{2}$ are $(-7\pm\sqrt{21})/14$, both inside the disk. None of the three is a group model. Each order has two distinct prime factors of exponent one. Their positive increments must both be one to give maximum two on this support. The corresponding top counts would be $2,4,8$, respectively.

### 3.5 An equation for the missing order

For a function on the circle write $\langle f\rangle=(2\pi)^{-1}\int_{0}^{2\pi}f(e^{it})\mathrm{d}t$. For a nonzero polynomial $A$ with leading coefficient $b$, write $\mathcal{M}(A)=|b|\prod_{\alpha}\max(1,|\alpha|)$ for its Mahler measure, with all roots repeated according to multiplicity.

**Lemma 3.7 (Logarithmic mean).**

The logarithm of $|A|$ is integrable on the circle and $\langle\log|A|\rangle=\log\mathcal{M}(A)$.

*Proof.*

This polynomial case of Jensen’s formula [[17](/research/heat-ratio-law/references#ref-17)] follows factor by factor. For $|\alpha|<1$, average the real part of $-\sum_{k\ge1}\alpha^{k}e^{-ikt}/k$, uniformly convergent with mean zero. This is $\log|e^{it}-\alpha|$. For $|\alpha|>1$ factor out $|\alpha|$ and apply the same series to the remaining term. At a boundary root a translation gives $\log(2|\sin(t/2)|)$, integrable since near each zero it differs from a translated $\log|t|$ by a bounded function. If $I=\int_{0}^{\pi/2}\log\sin u\mathrm{d}u$, reflection replaces sine by cosine. Adding the two integrals and using double angle gives $2I=I-(\pi/2)\log2$. Thus the boundary contribution also has mean zero. Summing includes all multiplicities.

□

**Corollary 3.8 (Scalar order equation).**

On a grid satisfying the disk hypothesis of Proposition [3.6](/research/heat-ratio-law/section-3#proposition-3.6) for the source, $n$ is the unique real $m>1$ satisfying both conditions

$$
T_{m}=H+(1-H)/m\ge0\quad \text{\textit{ on the circle}},\qquad \tfrac{1}{2}\langle\log T_{m}\rangle=\log\bigl( h(m-1)\bigr) .\tag{12}
$$

Every grid of Corollary [3.2](/research/heat-ratio-law/section-3#corollary-3.2) works for group data. With replacement and corresponding transform $H_{\operatorname{iid}}$ and one-sided extreme mass $h_{\operatorname{iid}}$, the formula on such a grid is $n= \exp(\tfrac{1}{2}\langle\log H_{\operatorname{iid}}\rangle)/h_{\operatorname{iid}}$.

*Proof.*

By ([10](/research/heat-ratio-law/section-3#eq-10)), $T_{n}=|F|^{2}$. All roots lie in the closed disk, so Lemma [3.7](/research/heat-ratio-law/section-3#lemma-3.7) leaves only the log of the leading coefficient ([11](/research/heat-ratio-law/section-3#eq-11)). On the admissible domain $T_{m}(1)=1$, so $X^{D}T_{m}$ is a nonzero polynomial and the mean exists even at boundary zeros. As $H\le1$, the left side is nonincreasing and the right side strictly increasing. If $\min H<0$ this domain ends at $1-1/\min H$, inclusively. Otherwise it includes every $m>1$. The group claim follows from the product and Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3). With replacement $H_{\operatorname{iid}}=|F|^{2}$ and the leading coefficient of $F$ is $h_{\operatorname{iid}}n$.

□

The scalar test alone does not certify membership. For instance masses $2/5$ at each of $\pm1$ and $1/5$ at zero pass at $m=5/2$, since $T_{m}=|(2+3X)/5|^{2}$ on the circle. An integer test with certified error margins is given in Appendix [A](/research/heat-ratio-law/appendix-a).

For $C_{2}$ at unit increment one has $H(e^{it})=\cos t$ and $P=1+X$. The nonself transform can even be negative. The example of a symmetric two-point log ratio in Cacoullos and Papadatos [[18](/research/heat-ratio-law/references#ref-18), Section 3] exhibits this obstruction to independent sampling. Restoring the diagonal turns the transform here into $(1+\cos t)/2$, which vanishes at $t=\pi$.

**Corollary 3.9 (Two variants).**

For the with-replacement law the order and energy multiset are also determined. For either sampling convention the multiset conclusion, including its cardinality, still holds if each $jc_{p}$ is replaced by a strictly increasing list $0=t_{p,0}<\cdots<t_{p,a_{p}}$, with energies added across primes.

*Proof.*

For independent pairs the normalized polynomials already have equal boundary moduli and equal degrees, since the top gap still occurs. Apply Lemma [3.4](/research/heat-ratio-law/section-3#lemma-3.4) in both directions. The proportionality constant is one by evaluation at one, and $F(0)=1/n$. For the schedule variant include all the $t_{p,j}$ in the common finite comparison. After projection each local factor is $\sum_{j}m_{j}X^{\pi(t_{p,j})}$. Its top exponent is strictly larger than all earlier exponents, so the strict exterior estimate in Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) still holds. This is the only zero restriction used by the comparison. The unique bottom and the pair counts are unchanged, so both arguments apply.

□

The sampling convention must be known. At unit increment the independent law of $C_{2}$ and the nonself law of $C_{2}^{2}$ both give $1/4$ at each of $\pm1$ and $1/2$ at zero. We return to constant increments and nonself pairs. The next step uses equal spacing within each prime.
