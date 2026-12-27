A finite search needs no coordinates for the unknown rates. In the original units put $S_{+}=\operatorname{supp}\nu\cap(0,\infty)$, $D=\max S_{+}$ and $h=\nu(\{D\})$.

**Proposition 6.1 (Exact inverse and recognition).**

For every law in the model,

$$
2\le n\le\lfloor1/h\rfloor,\qquad c_{p}\in S_{+}\quad (p\mid n).\tag{25}
$$

Given a finite table of rational masses with exact comparisons of integer linear combinations of its real keys, the procedure below recovers the model of Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) or detects that none exists.

1. Reject negative weights. Combine equal keys and drop zero weights. Check total mass one, reflection symmetry and nonempty $S_{+}$. Reject on failure. Compute $D,h$ and the least common multiple $q$ of the reduced probability denominators.
2. For each integer $n$ in ([25](/research/heat-ratio-law/section-6#eq-25)) satisfying $q\mid n(n-1)$, find the prime powers $p^{d}$ exactly dividing $n$. For each, choose a partition of $d$ as in ([4](/research/heat-ratio-law/section-2#eq-4)). Enumerate all such tuples of choices.
3. For each type enumerate every function from its set of primes into $S_{+}$, allowing repeated values. Discard choices for which $\sum_{p}a_{p}c_{p}\neq D$. Compute the energy counts $w_{x}$ by multiplying the local shell counts for each tuple of levels and adding at equal energies.
4. At every gap $s$ compare the candidate probability
  
  $$
  \dfrac{\displaystyle \sum\limits_{y-x=s}w_{x}w_{y}-n\mathbf{1}_{\{s=0\}}}{n(n-1)}\tag{26}
  $$
  
  with the given mass, on the union of the two finite supports with zero extensions. Return the matching type and prime-labelled increments, or reject if there is no match.

*Proof.*

The maximum energy occurs at most $n-1$ times because the trivial character has energy zero and some energy is positive. Each maximum pairs with the unique minimum once in the positive direction, giving $h\le1/n$. The true denominator before reduction is $n(n-1)$ at every key. For each $p$ choose a character of order $p$ on one cyclic summand and trivial characters elsewhere. Pairing it second after **1** yields $c_{p}$, even if other pairs give the same gap. This proves ([25](/research/heat-ratio-law/section-6#eq-25)) and shows that the denominator and maximum tests preserve the true candidate.

Trial division and integer partitions suffice for the finite type list. Each assignment has finitely many levels and comparisons, and ([26](/research/heat-ratio-law/section-6#eq-26)) is exactly ([2](/research/heat-ratio-law/section-1#eq-2)). Hence the true model passes, every accepted model realizes the table, and Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) excludes inequivalent successes.

□

For an order with $k$ primes the assignment step alone may examine $|S_{+}|^{k}$ functions per type. This is a finiteness statement. Approximations alone need not permit exact equality tests. The procedure presumes that test, including for sums and differences. Only finitely many such comparisons are needed. No basis from Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1) is required.

### 6.1 What the reduced denominators remember

Write $W=\sum_{x}w_{x}\delta_{x}$ for the energy counts, $\widetilde{W}$ for their reflection, $S=\operatorname{supp}\nu\cup\{0\}$ and $\nu(s)=\nu(\{s\})$. Use $q$ for the least common multiple of the reduced mass denominators.

**Lemma 6.2 (Common denominator).**

For any finite energy profile with integer counts, $w_{0}=1$, $w_{x}=0$ for $x<0$ and at least one positive level, let $g=\gcd_{x>0,w_{x}>0}w_{x}$. Then

$$
q=\dfrac{n(n-1)}{g},\qquad n\mid q,\qquad q/n\mid n-1,\qquad q_{\operatorname{iid}}=n^{2}.\tag{27}
$$

*Proof.*

For a positive gap $s$ the integer pair count is

$$
C_{s}=w_{s}+\sum_{x>0}w_{x}w_{x+s},
$$

with unoccupied levels assigned zero. All $C_{s}$ are multiples of $g$. Conversely their gcd divides $w_{s}$ at the largest energy and then, by descending induction, at every positive energy. Each such $s$ is an observed gap, and each $x+s$ on the right lies strictly higher. Thus the gcd is exactly $g$. It divides $n-1$ and hence the tie count $n(n-1)-2\sum_{s>0}C_{s}$. Negative gaps repeat positive counts. Reducing fractions with common denominator $N$ leaves least common denominator $N/\gcd(N,\operatorname{all}\text{ counts})$, by considering each prime. This gives the nonself formula. For independent pairs the positive counts are unchanged and their gcd is coprime to $n^{2}$, proving the last assertion.

□

A candidate $m$ must therefore divide $q$ with $q/m\mid m-1$. In particular it is a unitary divisor, meaning $\gcd(m,q/m)=1$. These filters can replace the weaker denominator test of Proposition [6.1](/research/heat-ratio-law/section-6#proposition-6.1). They need not select one order. For $C_{3}\oplus C_{5}$ at rates $1,2$ the counts at successive integers are $(1,2,4,8)$. For $C_{3}\oplus C_{7}$ at rates $1,1$ they are $(1,8,12)$. Their gcds away from zero are $2,4$. Both have $q=105$, while $h$ is $4/105$ and $3/105$, respectively.

**Corollary 6.3 (Incomparable orders).**

Call an order compatible if a group source realizes the given $q$. At fixed $q$, two distinct compatible group orders cannot divide one another. A compatible prime power is the only possible order. There is also at most one order if $q$ has at most two distinct prime divisors.

*Proof.*

Suppose $n$ and $ny$, $y>1$, are compatible, and write $q=nyj$. By ([27](/research/heat-ratio-law/section-6#eq-27)), $yj\mid n-1$ and $j\mid ny-1$. Thus $n,y$ are coprime and $j\mid y-1$. In the second group

$$
g_{ny}=(ny-1)/j\ge n+(n-1)/(y-1),\qquad g_{ny}>y^{2},
$$

where the second bound uses $n\ge yj+1$. Split its primaries into parts of orders $n,y$. At the smallest positive energy only one part at a time can be active. Its count is at most $n+y-2$, even if their two minima coincide. Combining this upper bound with the lower bounds gives $n\le y^{2}-3y+3$ and $n>y^{2}-y+2$, a contradiction.

Any two compatible orders share a prime. Otherwise the larger divides the complementary divisor for the smaller and hence divides the smaller minus one. Unitary divisibility forces the full power of each shared prime to agree. With either order a prime power, or at most two available primes, this forces comparability.

□

**Proposition 6.4 (Two arithmetic filters).**

For a group source write $d_{p}=v_{p}(n)$, $r_{p}=r_{p,a_{p}}$ and $\ell_{p}=\gcd_{1\le j\le a_{p}}r_{p,j}$. With *rad* denoting the product of distinct prime factors and $\operatorname{rad}(1)=1$,

$$
hn(n-1)=\prod_{p|n}p^{d_{p}-r_{p}}(p^{r_{p}}-1),\tag{28}
$$

$$
\operatorname{rad}(g)=\operatorname{rad}\Biggl( \gcd_{p|n}(p^{\ell_{p}}-1)\Biggr) .\tag{29}
$$

*Proof.*

Positivity forces every primary level to be maximal at $D=\sum_{p}a_{p}c_{p}$, even when increments coincide. By ([6](/research/heat-ratio-law/section-2#eq-6)) the number of choices at prime $p$ is $p^{d_{p}}-p^{d_{p}-r_{p}}$, since the terminal rank $r_{p}$ counts the summands of exponent index $a_{p}$. Multiply these counts and pair each top character second with the unique trivial character first. Division by $n(n-1)$ gives ([28](/research/heat-ratio-law/section-6#eq-28)). Take an observed grid as in Corollary [3.2](/research/heat-ratio-law/section-3#corollary-3.2). For a prime $l$, all coefficients of positive degree in $P$ vanish modulo $l$ precisely when every local polynomial reduces to 1. Indeed degrees add over a field and each constant term is 1. Stretching preserves this test. At prime $p$ the cumulative sums then give $p^{d_{p,j}}\equiv1\text{ mod }l$ for all $j$, and conversely. Their exponents have gcd $\ell_{p}$ by taking consecutive differences. The Euclidean algorithm on the exponents gives $\gcd_{j}(p^{d_{p,j}}-1)=p^{\ell_{p}}-1$, proving ([29](/research/heat-ratio-law/section-6#eq-29)).

□

**What the extreme mass determines.** Dividing the product in ([28](/research/heat-ratio-law/section-6#eq-28)) by $n$ gives the fraction $\theta$ of all characters at the top. Hence

$$
\theta=\prod_{p|n}(1-p^{-r_{p}}),\qquad n-1=\dfrac{\theta}{h},\qquad n=\dfrac{\theta}{h_{\operatorname{iid}}}.
$$

With replacement the same extreme pairs are counted among $n^{2}$ ordered pairs. Each formula uses only $+D$. An absolute-gap table doubles that mass. For $C_{2}$, $\theta=h=1/2$ and $h_{\operatorname{iid}}=1/4$. Computing $\theta$ this way requires the prime support and terminal ranks in addition to $h$.

The radicals matter. In the order-21 example the gcd of the local positive counts is 2, whereas the merged gcd is 4. The two formulas are optional tests when the trial types are known.

**Proposition 6.5 (Reading the two-primary increment).**

Set $b_{s}=q\nu(s)$ for $s>0$ and count the odd $b_{s}$. The order is even exactly when $q$ is even and there is precisely one such odd entry. In that case its key is $c_{2}$, and the two-primary order is $2^{v_{2}(q)}$.

*Proof.*

For even $n$, $g$ is odd. Modulo two each odd-primary count measure is $\delta_{0}$, and the two-primary one reduces to $\delta_{0}+\delta_{c_{2}}$ by ([6](/research/heat-ratio-law/section-2#eq-6)). Convolve with the reflection. The only odd positive count is at $c_{2}$, even when other terms merge there. Division by $g$ preserves this. Equation ([27](/research/heat-ratio-law/section-6#eq-27)) gives the assertion about $q$. For odd $n$ all positive energy weights are even. Put $a_{x}=w_{x}/g$ for $x>0$. Then $b_{s}=a_{s}+g\sum_{x>0}a_{x}a_{x+s}$, so the number of odd entries is congruent to $\sum_{s>0}a_{s}=(n-1)/g\equiv q$ mod 2. It cannot be one when $q$ is even.

□

### 6.2 A finite inverse by division

For a proposed order $n$ passing the arithmetic tests restore the integer count table

$$
T=n\delta_{0}+n(n-1)\nu.\tag{30}
$$

For a trial local shell $M=\sum_{j=0}^{a}m_{j}X^{j}$ and $c\in S_{+}$ write $U=\sum_{j=0}^{a}m_{j}\delta_{jc}$ and $L=U*\widetilde{U}$. Convolution adds keys and multiplies counts, summing at coincident keys. For true data $T=W*\widetilde{W}$ is the convolution of the local $L$’s.

**Proposition 6.6 (Local division at the true order).**

For $p^{d}\|n$, $p^{d}>2$, and the correct $n$, exactly one trial primary type of order $p^{d}$ and rate $c\in S_{+}$ admits $T=L*V$ with a finite nonnegative integral measure $V$ . This is the true pair. Testing each prime separately, resolving a remaining order two by ([24](/research/heat-ratio-law/section-5#eq-24)) and verifying the entire law gives a second finite inverse.

*Proof.*

Since $L(0)>0$, a quotient has support in $S$. Visit $s\in S$ in increasing order, starting with residual $T$. The mass at $s-ac$ must be $m_{a}V(s)$ after subtracting all earlier translates, since later ones start farther right. Divide by $m_{a}$ and subtract this multiple of the translate centered at $s$. Reject fractional or negative counts, a positive contribution at a missing key, or a nonzero final residual. This finds the only possible quotient. For the true local data it is the convolution of the remaining factors.

For uniqueness specialize all trial and true keys together, including the finitely many sums used in the identity, as in Lemma [3.1](/research/heat-ratio-law/section-3#lemma-3.1). The trial $M(X^{u})$ divides $P(X)P(X^{-1})$ over the Laurent ring. It has a primitive irreducible factor $A$ with $p\mid A(1)$. Its roots are nonzero and strictly inside the unit disk by Lemma [3.3](/research/heat-ratio-law/section-3#lemma-3.3) applied to the single component. The reciprocal side has no such root. Thus $A$ divides $P$, after clearing monomials. The argument of Lemma [5.1](/research/heat-ratio-law/section-5#lemma-5.1) forces $A$ into the true $p$-component. Its size is $p^{d}$, so Proposition [5.3](/research/heat-ratio-law/section-5#proposition-5.3) and injectivity on the rates identify the trial.

For each candidate order reject absent or multiple successes at a required prime. When $2\|n$, require the residual rate to be positive and observed. Apply ([26](/research/heat-ratio-law/section-6#eq-26)) at all keys, including any additional keys of the reconstructed law. At the true order all tests pass. At any order this last step certifies membership, and Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) guarantees uniqueness. Each loop is finite.

□

If $P_{d}$ denotes the number of partitions of $d$, the number of local trials per order is at most $|S_{+}|\sum_{p^{d}\|n}P_{d}$. This replaces a product of searches by a sum. Even that sum can be expensive.
