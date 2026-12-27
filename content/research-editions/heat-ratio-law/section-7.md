Consider $C_{2^{d}}$ at unit increment. The maximum gap is $d$ and the dense table has $O(d^{2})$ bits with ordinary integer coordinates. Testing every partition of $d$ costs at least $2^{\lfloor\sqrt{d}\rfloor-1}$ trials for $d\ge2$. Indeed choose any subset of $2,\ldots,\lfloor\sqrt{d}\rfloor$ and fill the remaining sum with ones. Every largest part passes the bound $d$. Even a loop to the numerical cap $\lfloor1/h\rfloor$ can be exponential in input length by ([33](/research/heat-ratio-law/section-8#eq-33)). We show how to avoid both loops.

### 7.1 Input and available operations

Use a finite list of pairs, with rationals represented by signed binary numerator and positive binary denominator, including delimiters, and specify the sampling convention. Let $L_{\operatorname{in}}$ count all these bits, including the convention. Write $t_{0}$ for the number of input rows. Reject ill-formed entries, negative weights and an unknown convention. Combine equal sites, remove zero weights, and, if the tie entry was declared implicit, supply it by subtraction from one. Reject conflicting explicit and implicit entries. Reject a negative remainder. Require total one, symmetry including the opposite site for every nonzero key, and at least one positive site. Put back a formal zero site if necessary. A zero mass can therefore occur only at zero. We write $S$ for this augmented set, $t=|S|$ and $s$ for the total input mass encoding length. Use $q$ from the given convention. For valid sources, every increment occurs as a key, so there is no distinction between a real and a rational solution to a rational-site instance.

In the oracle version the labels denote real numbers, with a distinguished zero available. Only signs and truth of $x+y=z$ on these labels are queried. Equality uses $x+0=y$, reflection uses $x+y=0$. Tabulate the relations after merging. Their consistency with the real keys is part of the oracle model. No general ordering of pairs of labels or oracle for new sums is assumed. Appendix [B](/research/heat-ratio-law/appendix-b) treats a different input in which the labels have no given numerical realization.

### 7.2 Polynomials on consecutive sites

For each $c\in S_{+}$, join $x$ to $x+c$ by a directed edge when both belong to $S$. Each vertex has at most one successor and one predecessor. Positivity of $c$ rules out directed cycles. Thus these are disjoint paths, called runs, including isolated vertices. For a run $I=(x,x+c,\ldots,x+bc)$ and table $A$ supported in $S$, set

$$
A_{I}(Y)=\sum_{j=0}^{b}A(x+jc)Y^{j},\qquad J(Y)=M(Y)R(Y),\qquad R(Y)=Y^{a}M(1/Y).
$$

Here $M$ is a proposed shell of degree $a$, and $J$ lists the counts of $L=U*\widetilde{U}$ from $-ac$ to $ac$. Each of its $2a+1$ coefficients is positive since every difference of levels from $-a$ to $a$ occurs.

**Lemma 7.1 (Division on runs).**

For nonnegative integral $A$, one has $A=L*V$ for a finite nonnegative integral measure $V$ if and only if every $A_{I}$ is $J$ times a polynomial with nonnegative integer coefficients. The zero polynomial is allowed. The quotient coefficient at $Y^{j}$ on $I$ gives the mass of $V$ at $x+(j+a)c$.

*Proof.*

Every positive $V(v)$ contributes the entire progression from $v-ac$ to $v+ac$ in steps of $c$. No site there can be absent from $S$, since all summands are nonnegative. This progression lies in a single run, producing precisely a translate of $J$ in its coordinates. Conversely a nonzero quotient has degree at most $b-2a$. Putting its coefficients at the stated centers keeps the whole progression inside that run and realizes $A_{I}$. Summing over runs proves the identity everywhere, including outside $S$. The centers are distinct and ordinary polynomial division is unique.

□

An isolated vertex with a nonzero count therefore rejects the trial. Extra zero coefficients introduced by later divisions are harmless. We can always keep the same initial paths. In particular every computed center is already a vertex and can be located by its path index.

### 7.3 Two ways to recover the order

First consider nonself sampling. For each step $c$ let $I_{0}$ be its run containing zero and let $e$ be the index of zero there, starting at zero.

**Lemma 7.2 (Order candidates from a second run).**

Suppose $c$ has a run $I\neq I_{0}$. Factor $\nu_{I}$ over $\mathbb{Q}$. For each distinct nonconstant irreducible factor $A$ there is at most one $m$ satisfying

$$
Y^{e}+(m-1)\nu_{I_{0}}(Y)\equiv0\quad (\text{mod }A).\tag{31}
$$

If $c$ is a true increment then some such factor gives $m=n$.

*Proof.*

The constant term of $\nu_{I}$ is positive, since every site off the central run has positive mass. Thus $A\nmid Y^{e}$. If the remainder of $\nu_{I_{0}}$ is zero, there is no solution. Otherwise any nonzero coefficient of this remainder supplies $m-1$ by division into the corresponding coefficient of $-Y^{e}$ mod $A$. Check all coefficients.

At a genuine increment, Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1) shows that $M$ divides both $T_{I}=n(n-1)\nu_{I}$ and $T_{I_{0}}=n(Y^{e}+(n-1)\nu_{I_{0}})$. It is irreducible by Proposition [4.3](/research/heat-ratio-law/section-4#proposition-4.3), including at size two. Thus it occurs in the first factorization and supplies the true order.

□

If every step gives two or more runs, choose one off-centre run per step. The lemma gives at most $|S_{+}|(t-1)$ candidates, counting repetitions. A constant polynomial supplies none. Keep integers $m\ge2$ with $m\mid q$ and $q/m\mid m-1$. The bound $m\le q$ suffices here. There is no need to compare arbitrary sites to find the largest.

If some step gives just one run, symmetry makes the entire support with zero adjoined a grid $S=\{jc:-b\le j\le b\}$. Read $h$ at the terminal vertex. Every true increment is then a positive integer multiple of $c$, possibly greater than $c$. Apply the certified bisection of Proposition [A.1](/research/heat-ratio-law/appendix-a#proposition-A.1) once on this grid, whose degree parameter $b$ is $(t-1)/2$. Keep its candidate only if it passes the same arithmetic tests. For independent sampling, omit both branches and take the exact integer square root of $q$ by Lemma [6.2](/research/heat-ratio-law/section-6#lemma-6.2), rejecting a nonsquare or a result below two.

### 7.4 Recovering the shells without first factoring the order

For each retained order $n$ form $T$ by ([30](/research/heat-ratio-law/section-6#eq-30)), or $T=n^{2}\nu_{\operatorname{iid}}$ with replacement. Require integral nonnegative entries. Use the following tests, starting each local trial with the full $T$.

1. For every step $c$, factor $T_{I_{0}}$ over $\mathbb{Q}$. Take each distinct nonconstant irreducible factor in primitive integral form with positive constant term. Ignore it unless the constant is 1 and all coefficients through its degree are strictly positive.
2. Call this polynomial $M$. Test whether $M(1)=p^{d}>2$ is a prime power with $p^{d}\|n$. Test whether the successive cumulative sums of its coefficients are powers of this same $p$ with exponent sequence $0=d_{0}<d_{1}<\cdots<d_{a}=d$ and nonincreasing differences. These are exactly the conditions for a shell by ([5](/research/heat-ratio-law/section-2#eq-5)) and ([6](/research/heat-ratio-law/section-2#eq-6)), since rank differences construct the cyclic summands. Keep the triple $(p,M,c)$ only if the test of Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1) succeeds on every run.
3. Remove duplicate triples. Reject this order if a prime has two different successes. Let $N$ be the product of the accepted primary sizes, with empty product one. Require either $n=N$ or $n=2N$ with $N$ odd.
4. Beginning again at $T$, divide successively by the accepted local autocorrelations in increasing prime order, using Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1). Reject on any failure. In the first size case require final quotient $\delta_{0}$. In the second require exactly
  
  $$
  2\delta_{0}+\delta_{c}+\delta_{-c}\quad \text{ for one }c\in S_{+}.
  $$
  
  This adds $G_{2}=C_{2}$ at rate $c$.

Return the first success with the multiplicities in ([23](/research/heat-ratio-law/section-5#eq-23)) and the corresponding rate keys. Reject if no order succeeds. All rejections of factors or orders are local to that trial.

*Proof of Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2).*

At the true order the central run for each true step has nonzero count polynomial, divisible by the unstretched shell according to Lemma [7.1](/research/heat-ratio-law/section-7#lemma-7.1). Every required shell of size greater than two is found, even if several primes have the same step. Proposition [6.6](/research/heat-ratio-law/section-6#proposition-6.6) excludes spurious successes of that size. Its uniqueness argument uses only the restored correlation and so works also for replacement. After each division the quotient is the convolution of the remaining autocorrelations. It stays in $S$ since all removed factors have positive mass at zero. The prescribed last quotient follows, including when $n=2$.

Conversely, the successive divisions certify an exact identity of measures. Reversing the divisions constructs the full correlation of the accepted primary groups. The size test gives order $n$, and reversing the normalization reproduces the input on the whole line. In particular neither an omitted key nor a wrong multiplicity can escape the last test. Only testing individual divisors would leave this point open. Theorem [1.1](/research/heat-ratio-law/section-1#theorem-1.1) and its replacement variant give uniqueness. The order branches are exhaustive by Lemmas [6.2](/research/heat-ratio-law/section-6#lemma-6.2) and [7.2](/research/heat-ratio-law/section-7#lemma-7.2) and Proposition [A.1](/research/heat-ratio-law/appendix-a#proposition-A.1). The latter proposition and Appendix [A.2](/research/heat-ratio-law/appendix-a#sub-A.2) establish the polynomial bit and query bounds, including termination on invalid observations.

□

The oracle assertion has an immediate interpretation. A bijection between augmented real supports preserving masses, signs, zero and the full ternary addition relation in both directions carries a successful reconstruction to the same group and the corresponding rate labels. Indeed the algorithm can follow corresponding choices of paths and factors. This is an exact assertion. Arbitrarily precise floating-point approximations without equality decisions do not supply this oracle.

**Total cost.** The second-run branch gives $O(t^{2})$ candidate orders. The grid branch instead uses one bisection with $O(1+\log B_{0})$ midpoints, where $B_{0}=\lfloor1/h\rfloor$. There are $O(t^{2})$ individual shell trials per retained order. Each factorization has degree at most $t-1$. The combined bit bound in Appendix [A.2](/research/heat-ratio-law/appendix-a#sub-A.2) includes the certified precision and the expense of failed trials. The final divisions test one list of compatible local answers per order, without searching simultaneous assignments.

**Corollary 7.3 (Rational heat ratios).**

For either specified sampling convention of Theorem [1.2](/research/heat-ratio-law/section-1#theorem-1.2), suppose the complete table gives positive rational ratios $V_{\chi}/V_{\psi}$ and rational masses, all in binary. Recognition and reconstruction take deterministic polynomial bit time in this input length. Return each rate as $\log\xi_{p}$ with $\xi_{p}>1$ a reported rational.

*Proof.*

Use the same character model and retain all ties. Reject malformed fractions, nonpositive ratios and negative masses before merging equal ratios. A tie has ratio 1. Apply the same completion, zero-weight removal and probability tests as above, with inversion of ratios for reflection. Label each remaining site by its formal logarithm and adjoin $\log1$ if necessary. For input ratios $r,s,u$, the sign of $\log r$ is the sign of $r-1$, and

$$
\log r+\log s=\log u\quad \Longleftrightarrow\quad rs=u.
$$

These implement every oracle test. Clearing denominators in the product test multiplies at most three input integers on each side. Their bit lengths add, and no iterated product of generated labels is needed. Mass arithmetic has the same bounds as before. The logarithm is injective, so recognition in these coordinates accepts exactly the required laws, including on tables with repeated entries. Every prime rate occurs against the trivial character, so its returned index gives the asserted expression.

□

At $c_{p}=\log p$ all ratios are rational, although the nonzero log gaps need not be rational. To test this calibration as well, compare each returned $\xi_{p}$ with $p$. No numerical logarithm of a ratio is used. Comparison with unity fixes the orientation of every rate. Appendix [B](/research/heat-ratio-law/appendix-b) treats addition without signs.
