### 8.1 Errors in masses with locations fixed

**Proposition 8.1 (Uniform mass tolerance).**

Let $2\le n\le B$ for a known integer $B$, and put $L=B(B-1)$. Assume the key comparisons of Proposition [6.1](/research/heat-ratio-law/section-6#proposition-6.1) and comparison of reported masses with rational thresholds. Suppose a finite reported table $\widetilde{\nu}$ uses exact locations and on the union of the true and reported supports, with missing values set to zero, satisfies

$$
\sup_{x}|\widetilde{\nu}(\{x\})-\nu(\{x\})|<\dfrac{1}{2B^{2}(B-1)^{2}}.\tag{32}
$$

Then all true masses and the model can be recovered. If one rounds only to fractions with the admissible unreduced denominators, the larger strict bound $1/L^{2}$ also suffices. More precisely let $L_{i}=i(i-1)$ and $J_{B}=\max_{2\le i,j\le B}\operatorname{lcm}(L_{i},L_{j})$. The minimum spacing in the union of these grids is $1/J_{B}$, so strict error below $1/(2J_{B})$ suffices.

*Proof.*

Two distinct rational numbers in $[0,1]$ of denominators at most $L$ differ by at least $1/L^{2}$, since their cross difference is a nonzero integer. Thus ([32](/research/heat-ratio-law/section-8#eq-32)) makes the true mass the unique nearest element of this finite list. For the second assertion use instead

$$
\mathcal{A}_{B}=\bigcup_{m=2}^{B}\biggl\{ \dfrac{i}{m(m-1)}:0\le i\le m(m-1),\ i\in\mathbb{Z}\biggr\} .
$$

With these denominators the cross difference of two distinct values is a nonzero *even* integer, so the separation is at least $2/L^{2}$. Strict error below half this separation suffices.

For the minimum spacing, write the two denominators as $gA,gC$ with $\gcd(A,C)=1$. A nonzero difference has magnitude at least $1/(gAC)$. For $A>1$ choose $0<r<A$ with $rC=1+sA$, so $0\le s<C$. The two fractions $r/(gA)$ and $s/(gC)$ attain this distance. For $A=1$ use $0,1/(gC)$. Minimize over the denominator pair. Since $L\le J_{B}\le L^{2}/2$, the exact spacing gives at least the second radius.

In every case a missing true atom would cost at least $1/L$ in error and is impossible. Spurious keys round to zero. Round the reported table first, remove zero weights, and then compute $h$ and apply Proposition [6.1](/research/heat-ratio-law/section-6#proposition-6.1).

□

For $B=6$ the denominators $2,6,12,20,30$ give $J_{B}=60$. The neighboring grid points $1/30,1/20$ tie at their midpoint, illustrating the strict radius $1/120$. Sharpness for the scalar grid says nothing about attainment by two whole laws.

### 8.2 Movement with splitting and merging

Now the mass itself is conserved, but every part of it may move. A probability measure $\lambda$ is an $\epsilon$-report of $\nu$ if there exists a probability measure on $\mathbb{R}^{2}$ with marginals $\nu,\lambda$ supported on $|x-y|\le\epsilon$. This is the coupling formulation of a bound in the $\infty$-Wasserstein distance $W_{\infty}$ on the signed log axis [[26](/research/heat-ratio-law/references#ref-26), Section 1]. The report may be diffuse. No matching between the original and reported sites is supplied.

**Theorem 8.2 (Group type under bounded movement).**

Consider two sources as in Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1), with orders at most $B$ and every increment of each at least $\rho>0$. If they admit a common $\epsilon$-report and

$$
2\epsilon B^{2}<\rho,
$$

their orders and group types agree, and $\max_{p|n}|c_{p}-c_{p}'|\le4\epsilon B^{2}$.

*Proof.*

*Match ordered pairs.* For the first source of order $n$, split the submeasure sent from any atom to the report equally among its contributing ordered pairs. Each submeasure then has mass $1/[n(n-1)]$. Their sum is $\lambda$, so their Radon–Nikodym densities $f_{i}$ relative to $\lambda$ are nonnegative and sum to one almost everywhere. Do the same for the other source of order $m$, obtaining densities $g_{j}$. The matrix

$$
P_{ij}=\int f_{i}g_{j}\mathrm{d}\lambda
$$

has the required uniform pair marginals by summation. A positive entry links two true gaps at distance at most $2\epsilon$, since some common reported positions lie within $\epsilon$ of both. This construction includes all preimages of a tie. For finite reports the integral is just a sum of conditional products weighted by the masses of the reported atoms.

*Correct the increments.* For each positive entry write the two gaps as $u\cdot c$ and $v\cdot c'$, with integer coordinates the differences of primary order levels. Form a matrix $A$ with these rows $(u,-v)$. Each column has entries bounded in modulus by the largest exponent index $a_{i}$ of its primary group. Keep separate columns even for the same prime in the two models. For $x=(c,c')$ we have $\|Ax\|_{\infty}\le2\epsilon$.

Let $k=\operatorname{rank}A$. If $k=0$ no correction is needed. Otherwise choose $k$ independent rows and a nonsingular minor on those rows, using columns $I$. Alter just those coordinates of $x$ so the selected residuals vanish. All other rows are linear combinations of these and vanish too. The determinant of the minor has modulus at least one by integrality. In Cramer’s rule the replacing column has Euclidean norm at most $2\epsilon\sqrt{k}$, and the others have norms at most $\sqrt{k}a_{i}$. Hadamard’s inequality gives

$$
|\Delta x_{j}|\le2\epsilon k^{k/2}\prod_{i\in I\backslash\{j\}}a_{i}\qquad (j\in I).
$$

*Control the minor uniformly.* Sort the selected primes as $p_{1}\le\cdots\le p_{k}$, carrying their exponent indices along. Each prime occurs at most twice, so $p_{i}\ge\max(2,1+i/2)$. For $k\ge2$ the product $p_{i}p_{k+1-i}$ is at least $k$. At the two ends it is at least $k+2$. For $2\le i\le k-1$ the concave quadratic $(1+i/2)(1+(k+1-i)/2)$ has endpoint value $k+1$. Multiplying the $k$ inequalities, including the middle self-pair for odd $k$, gives $k^{k/2}\le\prod_{i}p_{i}$, also true at $k=1$. Since $a_{i}\le2^{a_{i}-1}\le p_{i}^{a_{i}-1}$,

$$
k^{k/2}\prod_{i}a_{i}\le\prod_{i}p_{i}^{a_{i}}\le nm\le B^{2}.
$$

The strict hypothesis keeps both corrected vectors positive. They need no longer satisfy the original floor. The same matrix of pair masses now matches equal gaps on every positive entry, so the corrected laws agree. Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) identifies the two groups and the corrected rates prime by prime. Undoing two changes of at most $2\epsilon B^{2}$ proves the claim.

□

For a finite report this gives a finite recovery procedure. Enumerate types up to $B$ and possible edge sets between ordered pairs and reported atoms. On the selected edges require nonnegative flows with the prescribed row and column sums. Separately impose the linear inequalities that each selected gap lies within $\epsilon$ of the indicated atom, and that all rates meet the floor. A true coupling supplies one such graph. Conversely feasible flows and rates realize the report. With rational inputs these are exact linear feasibility tests. This procedure makes no efficiency claim.

**A merger with a certified type.** Use $C_{2}\oplus C_{3}$ at increments $1,1001/1000$. The counts at $0,1/1000,1,1001/1000,2001/1000$ are $4,2,5,4,2$ per sign out of 30. Rounding each gap to the nearest integer gives $8,9,2$ at $0,1,2$, exactly the opening law. With $B=6$, $\rho=1$ and $\epsilon=1/1000$, $2\epsilon B^{2}=9/125$ and the rate diameter is at most $18/125$. The type is forced even though the exact rates differ. The mass at zero alone has changed by $4/30$. This illustrates why an atom-by-atom rounding guarantee at fixed sites and a transport guarantee answer different questions.

### 8.3 Information lost by changing the experiment

**No order bound.** An elementary abelian group $C_{p}^{d}$ of size $n=p^{d}$ and rate $c$ has one bottom and $n-1$ top characters. Its law is

$$
\dfrac{1}{n}(\delta_{-c}+\delta_{c})+\biggl( 1-\dfrac{2}{n}\biggr) \delta_{0}.\tag{33}
$$

Its total variation distance from $\delta_{0}$, half the sum of absolute mass differences, is $2/n$. Two such groups of sizes $2^{k},2^{k+1}$ at the same rate are at distance $2^{-k}$. Distinct group types therefore have no positive uniform separation over all orders. A finite sample may omit rare atoms. For $n>2$ even a sequence of $m$ independent observed gaps all equal to zero has probability $(1-2/n)^{m}>0$ under many different models.

**Deleting a reference or conditioning away ties.** After deletion of the trivial mode the remaining $n-1$ modes in ([33](/research/heat-ratio-law/section-8#eq-33)) are tied. If $n\ge3$ all $(n-1)(n-2)$ admissible ordered pairs now give zero. For $n=2$ there is no pair. Keeping every mode but conditioning on a positive gap divides the positive mass by $1/n$, giving $\delta_{c}$ for every such group. Conditioning on any nonzero gap gives the two signs with equal probabilities. Retaining the original unconditional masses prevents this loss.

**Changing the spectrum.** If the sole increment is allowed to be zero, every pair gives a tie on every primary group. A different failure occurs for a schedule with zero at level zero and value $c>0$ at all positive levels. Then $C_{p^{2}}$ and $C_{p}^{2}$ both have counts $1,p^{2}-1$ at $0,c$, so their laws with denominator $p^{2}(p^{2}-1)$ agree. This example violates strict increase. Now consider the multiplicities in Paper I [[1](/research/heat-ratio-law/references#ref-1), Example 7.3] at energies $0,1$. The profile $(1,2)$ comes from $C_{3}$, while $(2,2)$ has two bottom modes. They give the same three probabilities $1/3$ at $-1,0,1$, with respective denominators 6 and 12. A simple bottom mode matters in ([11](/research/heat-ratio-law/section-3#eq-11)).

**Perturbing or merging locations.** Two distinct $C_{2}$ increments can be arbitrarily close. Moving both pairs of atoms to the signed midpoints makes the reported laws coincide with arbitrarily small location errors. On $C_{2}\oplus C_{3}$, rates $1,1+\epsilon$ with $\epsilon>0$ give a positive gap $\epsilon$ approaching zero. Even a fixed order thus admits arbitrarily small separation of different gaps.

Binning can lose the group itself. Use $C_{4}\oplus C_{3}$ and $C_{2}^{2}\oplus C_{3}$, with $0<c_{2}<1/4$ and $c_{3}=1$. Rounding each gap to its nearest integer erases the entire 2-part, whose absolute contribution is at most $2c_{2}<1/2$. The remaining two classes have sizes 4 and 8. Both rounded laws give $32/132$ at each sign of one and $68/132$ at zero. Truncation to $[-T,T]$ also loses information. Two different $C_{3}$ increments bigger than $T\ge0$ leave just mass $1/3$ at zero in that window, even without renormalization.

Unrestricted contamination allows some mass to travel any distance. A sample records random multiplicities and can omit sites altogether. Neither experiment satisfies the bounded movement hypothesis in general. The preceding guarantees are deterministic and assume the stated errors.
