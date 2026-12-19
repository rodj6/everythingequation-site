Combining marked sections, residues and one degree with polynomial ranks and Witt propagation yields a common prime annihilating all of N_s at the point. Theorem 14.2 and Lemma 14.3 decode the finite Witt inputs from scalar division.

Until now the primes in different experiments could be specified in advance. The prime in this section is an output. It works for a whole space of polynomials, closed under specified operations, at one point. This is where the linear construction enters the arithmetic argument of Alpöge, Anonymous and Claude [6]. We use $J_0$ for the arithmetic height scale; it is unrelated to the filtration integral $J$.

14.1 Sections and their cost

Fix the measured system already constructed and $d=-h$. Its ordered insertion inequality implies the coefficient-plus-full-entropy axiom of [2, Def. 2.16] by weakening the half allowance. All the estimates below use this same system, including its reductions. For finite changes of origin $n_p$ at $\nu$ put

$d_\nu(S)=d(S)+\sum_{p\in\nu}\log p\,\lim_{t\to\infty}
 \{t\mu S-r_p(\tau_{-t}L_pS,n_p^{\,I})\},\qquad
 D_\nu(y)=-\int d_\nu(y(a))\,da .$

Here $r_p(A,B)=\ell_p(A/(A\cap B))$, $S$ has coordinates $I$, and unary origins for the flag integral have signed value zero. The limit increases and is bounded by $r_p(n_p^I,o_p^I)$, by purity. Put $D=D_\varnothing$. For two generated spaces $U,V$, set $W=U\cap V$, $Z=U+V,\ a=\mu(U/W),\ b=\mu(V/W)$, and $I_p=\ell_p(L_pZ/(L_pU+L_pV))$.

Proposition 14.1 (Retained costs)

For generated spaces $U,V$ and with $0\log0=0$ one has

$d_\nu(U)+d_\nu(V)+\sum_{p\notin\nu}\log p\,I_p
 \le d_\nu(Z)+d_\nu(W)+\psi(a,b),$

where $2\psi=(a+b)\log(a+b)-a\log a-b\log b$. For finite unary flags with generated steps and scores in $[-R,R]$, the sum flag and its literal local deficits satisfy

$D_\nu(y\boxtimes z)+\sum_{p\notin\nu}\log p\,\epsilon_p(y,z)
 \le D_\nu(y)+D_\nu(z)+\tfrac43R\log2.$

Proof

Apply the spectral inequality to $(uI,vI)$ on $U\oplus V$ for coprime positive $u,v$. The kernel is $(v,-u)W$, of degree $d(W)-\mu W\log\sqrt{u^2+v^2}$. Composing the diagonal with addition and subtracting its kernel index gives loss $\sum I_p\log p+a\log u+b\log v$, by Bézout. Optimize $u^2/(u^2+v^2)\to a/(a+b)$, including one-sided limits. For a changed origin the local inequality for addition bounds the change in the degree difference by the omitted index [2, §8, change of origin]. It applies to the pair even without the normalization needed for the integral on flags.

Round to mesh $\delta=R/r$, $r$ a power of two. Two chains admit the down-set calculus: cell masses are the mixed first differences of $\mu(U_i\cap V_j)$. They are nonnegative by modularity. Removing a maximal cell, its intersection with the remaining sum is the sum of its two predecessors (use $U_{i-1}+V_{j-1}$). Induction calculates joins and meets by union and intersection; this also works on the two chains of marks. Reverse the second list of $n=2r$ levels and sort the two lists by the bitonic merge, comparing opposite entries and recursing on each half. On a cell the ones form a cyclic interval. At half-size $h$ there are $\operatorname{dist}(j,2h\Z)$ disagreements for original interval length $j$; only one half can remain nonconstant. The costs at $h,h/2$ sum to at most $h$, since $x+\min(x,h-x)\le h$. There are at most $4n/3$ disagreements per cell. Each costs at most half its mass times $\log2$. The colength between propagated and pure outputs increases at each comparator by exactly $I_p$ by the addition exact sequence. Its integrated final value is $\epsilon_p$, the gap between the marked sum step and its literal join of pair intersections. Multiply by $\delta$. For arbitrary finite flags with generated steps the level expressions eventually agree off their finite break sets under dyadic rounding. Bounded convergence and Fatou give the assertion, including $R=0$.

At distinct node directions choose $g_v\in SL_2(\Z)$ with entries bounded by $H_0$, and finite integer flags $z_v$ of radii $R_v$. Set $m_0=\sum R_v$. The sections of length $e$ are

$P_e=\bigcap_v\rho_e(g_v)\prod_{0\le j<e}z_v(R_v-j).$

Here column $j$ of $\rho_e(g)$ is the binary form $l_0^jl_1^{e-1-j}$ in the two rows of $g$. At an off-node $(a,b)$ the kernel of evaluation on $P_e$ is $(bX-aY)P_{e-1}$: divide in ascending coefficient order in each chart, using the nonzero coefficient at its node. Thus evaluation sizes are successive differences. Truncating the chart coefficients writes the constraints $cx\in U$. For $T=[c,-I], X=\top_e\oplus U$, the kernel is the graph on $P_e$ and $Y=TX$. Projection onto $P_e$ has integral inverse there and singular cut cost zero. Hence

$\sum_{p\notin\nu}\log p\,\Lambda_p(T,X)
 \le {\cal S}_{\mu Y}(T)+d_\nu(P_e)+d_\nu(Y)-d_\nu(U).$

All positive singular values of $T$ are at least one. The first term is at most $\frac12\log\det(I+cc^t)$, at most $m_0\log(1+e(2H_0)^{2(e-1)})\le8m_0^2\log(2H_0m_0)$ for $1\le e\le3m_0$ and $2m_0$ rows. At a matching reduction the increase in section dimension is exactly $d_p(T,X;1)$: subtract the first-band image dimension from the unchanged input dimension. The full loss retains the deeper remainder. At a coalescence there is no matching configuration.

The nine joint estimates applicable to these sections are stated in Appendix B. They are a theorem with $C=2000$ for every admissible measured space and degree [2, Thm. 8.16]. In the original proof the selection of the measured space and then its degree precedes the universally quantified rule, errors and scale. The preparatory deduction takes arbitrary witnesses of just those types; the residue passed to it is the reduction of that very space. Substitution there (the shared site M19687), together with the separate BMY-only existence-of-estimates site M79333 (compare Appendix D), gives the following arithmetic use of our witnesses. It requires no equality between choices of an existential witness.

14.2 Two primes with different jobs

Use a nonempty list of at most $k\le m$ coordinates of depths $1,\ldots,n$ with positive maximum at most $k$, weights $2/k\le\tau_l\le1$, the zero reference among the small points, and the bounded rule words, depth-one marks and nonnegative gains of [6, project 02, M56484, M64596]. The comparison parameters have $A\le m,\ 0<\varepsilon\le1,\ 
1/m\le N_0\le1$. Put $P(m)=2^{2^{100000m+100000}}, Q=100m^3$. For $J_0\ge P(m)$, first choose the approximation size using the two bounds $2000$, then the finite menu between the squared log scale and $2J_0$, with $100n$ times its cardinality bounded by the cube of that scale. For $M\ne0,\log^+|M|\le mJ_0$, choose $q\nmid M,\ q\le2J_0^{10}$. For each admissible digit datum $(y,e)$, with $e_l\log q\le(\tau_l-1/k)J_0$, $P(m)(\log^+|y_l|-e_l\log q)\le J_0$, zero reference and zero exponents on small points, require each rule weight to equal $\tau_l$ or to be zero with the corresponding $y_l=0$. The positive pairwise coprime marks avoid $q$ and satisfy $2\log^+|y_l|\le(\tau_l-1/k)J_0$. The size, shift and avoidance lemmas give $p\nmid qM,\ \sigma\ge m,\ \sigma^3\le p$. The residue flags approximate the full test list for all lifts $q^{e_l}y'_l\equiv y_l\bmod p^n$. The choice of $p$ may depend on the datum.

Here is the gain that makes the rule possible. For the target and comparison words $U,V$, write $R=\mu(U+V)-\mu V$. With positive pairwise coprime $m_i$ prime to $q$ put $\phi_i=g_iN_0\sigma$, $h_\ell=\sum_i\phi_i v_\ell(m_i)$ and $S_i=\sum_{\ell\mid m_i}\log\ell\,r_\ell(L_\ell U,
L_\ell V+o_\ell(\phi_i v_\ell m_i))$. The clipped addition formula gives the identity

$\sum_i(\phi_iR\log m_i-S_i)=I_{\ne q}-\Gamma,\quad
 \Gamma=\sum_{\ell\ne q}\log\ell\,[I_\ell-d_\ell(U,V;h_\ell)]\ge0.$

Here $I_{\ne q}=\sum_{\ell\ne q}I_\ell\log\ell$, and $d_\ell$ clips the gap of the pair sum. For the upper bound compare the two translated $q$-degrees at the join and meet. The hypotheses are bounded admissible words, the coordinate ceilings on $U$, and containment in $V$ of the intersection of $U+V$ with the weighted cutoff. The centred means cancel by modularity. Above the cutoff the join contributes nothing more than $V$; below it the extra integral is bounded by the cutoff times $R$. Transport of the indicator flag through the shift costs its displacement, since its centred norm is at most one. Replacing the reference flag twice costs twice their distance. Proposition 14.1 at the reserve prime now gives the comparison of [6, project 02, M55206, M44029, M50632] with $\psi$ in place of its one additive 4. Writing $\Psi_z,\Psi_0$ for the two translated degree potentials, one obtains

$\left(\sum_i g_i\log m_i/J_0-\gamma\right)N_0R
 \le\frac{\sum_i S_i-\Psi_z(U)-\Psi_0(V)}{\sigma J_0}
       +\frac1{1200m^6}-\frac{4-\psi+\Gamma}{\sigma J_0}.$

Indeed the old additive error after division is bounded by $2/Q^2$. One cannot charge the same prime separately to several moduli. This saving is at the rule, with the old parameters; we use its weaker published version downstream.

Work over $\overline{\F}_p$ with Witt digits $X_{lj}$, $0\le j<d_l$. For a coordinate weight vector $\omega$, a monomial has $\omega$-weight $\sum a_{lj}\omega_l p^{j+1-d_l}$; write $B_{\omega,<c}$ (respectively $B_{\omega,>c}$) for the span of monomials of $\omega$-weight strictly less than $c$ (respectively strictly greater than $c$). Translate by Witt addition, so Taylor coefficients include carries. Three distinct weight vectors enter the atoms: take as ambient space the dual $A^\vee$ of $A=B_{\mathbf 1,<N}$ (strict weight $<N$ with all coordinate weights $1$); the degree atom $c(\omega,\gamma)$ annihilates $A\cap B_{\omega,<\gamma N}$; and the translated atom $t(z,T,\theta)$ uses the indicator weight $\mathbf 1_T$ to annihilate those polynomials in $A$ whose Witt-translate by $y_z$ lies in $B_{\mathbf 1_T,>\theta N}$. Write $\ell(S,K)=(\dim(S+K)-\dim K)/\dim(A^\vee)$. For $S=t(z,T,\theta)$, take $K$ the join of $c(\omega,\gamma)$ and $P_i\cap t(0,\{\varpi_i\},g_i+\theta)$, with $P_i$ the specified earlier words. For $d_i=\log^+|y_{z,\varpi_i}|/J_0$ the rule is

$(\sum_i d_i g_i-\gamma)\ell(S,K)\le
 \sum_i d_i g_i\bigl(\ell(S,P_i)+
              \ell(S,t(z,\{\varpi_i\},\theta))\bigr)+1/k .$

The shifted single-slot congruence bound and join/meet inequalities propagate the measured estimate with error $1/(1200m^6)$ per unit size; choose a common good reduction for the list including its intersections. A separate rank theorem of AAC compares every bounded word pair in the Gaussian residue at scale $\sigma^2$ to a common positive multiple of the normalized polynomial ranks at $N=N_0\sigma$, with additive error $1/k$ times that multiple. In the original contract the preparation at complexity $k$ uses a monotone computable $F(k)$: $A\le F(k),\ \varepsilon\le1,\
1/F(k)\le N_0\le1,\ F(k)\le\sigma,\ \sigma^3\le p$; the common factor is at least $1/F(k)$ for the digit system with uniform finite labels. The two valid words have combined size at most $k$. Neither the Gaussian marginal nor the section estimate proves this theorem.

Theorem 14.2 (AAC simultaneous vanishing)

In project 02, M37779.w041746 has the following content. For index sets of coordinates, equations and marks of cardinality at most $k$, $0<n\le k,\ s\le k$, take $J_0\ge B(k)$. At an integer point $z$, $\log^+|z_l|\le\tau_lJ_0,\ \tau_l\le1/4$; take integer equations $\rho_i(z)=0$ and polynomials $u_{jf}$, $j<s$, of total degree at most $k$ with log-positive coefficient sizes at most $J_0/B(k)$. At each stage the $u_{jf}(z)$ are positive pairwise coprime, $\log u_{jf}(z)\le J_0/4$, and the integers $0\le g_{jf}\le k$ satisfy $0\le\gamma_j,\ \gamma_j+1/k\le\sum_f g_{jf}\log u_{jf}(z)/J_0$. For every $M\ne0,\log^+|M|\le kJ_0$, some $p>k,\ p\nmid M$ makes every polynomial in $\mathcal N_s$ vanish at the length-$n$ Witt coordinates of $z$.

Here $B_{\omega,c}$ denotes weight $\le c$, $E_\rho$ is the image of the weight-$[1,k]$ equation-variable space under substitution of the Witt lifts of the equations, and $U_{jf}$ is the $g_{jf}$-th power of the reduction of $u_{jf}$ evaluated on $X_{l,0}^{p^{n-1}}$. Starting at $\mathcal N_0=0$, set

$\mathcal N_{j+1}=\mathcal N_j+
 \left(B_{\mathbf1,k}\cap B_{\tau,\gamma_j}\cap
 \bigcap_f(\langle U_{jf}\rangle+E_\rho+\mathcal N_j)B_{\mathbf1,k}\right).$

Products are linear spans of products. The computable $B(k)$ is the specific threshold in Appendix D.

Scalar-division decoding of finite Witt inputs.

At any proposed odd prime, the length-$n$ Witt evaluation row entering Theorem 14.2 is itself a direct readout of the scalar-torus division torsors constructed in Section 21 (contrasting with the tame Euler digit of Section 15.2, which discards unramified principal units).

Lemma 14.3 (Finite decoding of Witt inputs from scalar division)

Let $p$ be an odd prime, $n\ge 1$, and $z\in\Z_p$. Record $t=\min(v_p(z),n)$ (taking $t=n$ when $z=0$), and when $t<n$ record the angular residue $u\bmod p\in\F_p^\times$ of $u=p^{-t}z$ together with the class of the torsor $[p^{n-t-1}]^{-1}(u)$ on the oriented scalar torus $T=\mathbb G_m$ (trivial when $n-t-1=0$). Then these finite data and $z\bmod p^n$ determine each other compatibly with truncation. Consequently, at any proposed odd prime $p>k$ with $p\nmid M$, with the finite $B_{\mathbf 1,k}$ truncation and cutoff membership data $B_{\omega,c}\cap B_{\mathbf 1,k}$ fixed (exact comparisons with arbitrary real weight inputs being a separate issue), the polynomial presentations together with these scalar-division data determine the evaluation row at $z$ on $B_{\omega,c}\cap B_{\mathbf 1,k}$, the Witt lifts, and $\mathcal N_s$ in Theorem 14.2, reducing the vanishing check at $p$ to finite residue linear algebra. Form each product span on its full finite monomial support, then impose the intersection with $B_{\mathbf 1,k}$ by setting the coefficients outside it to zero.

Proof

For every $r\ge 0$ and odd $p$,

$\Z_p^\times/(\Z_p^\times)^{p^r}
 \ \simeq\ (1+p\Z_p)/(1+p^{r+1}\Z_p):$

the Teichmüller subgroup is killed in the quotient, the $p$-adic logarithm identifies the principal-unit quotient with $p\Z_p/p^{r+1}\Z_p$, and any $p^r$-th root of a unit is already a unit. Setting $r=n-t-1$ recovers the missing principal-unit factor modulo $p^{n-t}$; multiplying by the Teichmüller lift of $u\bmod p$ and by $p^t$ recovers $z\bmod p^n$ (on rational integers, $t$ is also the scalar defect of Section 11 and $u\bmod p$ is ordinary integral division and reduction). Passing through the canonical isomorphism $W_n(\F_p)=\Z/p^n$ recursively subtracts the Teichmüller lift of the residue and divides by $p$ (at length two the second Witt component is $(z-z^p)/p\bmod p$). Neither datum can be omitted: at fixed $t$, dropping angular reduction identifies $u$ with $-u$, while reducing a positive depth $r$ by $1$ identifies $1$ with $1+p^r$. (At $p=2$ one uses ordinary reduction modulo $2^n$ rather than the odd-prime logarithm.)

At a proposed odd $p>k$, $p\nmid M$, the decoded Witt coordinates give the evaluation row at $z$ across the entire polynomial space; monomial spans, intersections (imposing $B_{\mathbf 1,k}$ by zeroing coefficients outside it on each full finite product support), sums, products of finite spanning lists, and testing whether the evaluation row annihilates a spanning matrix of $\mathcal N_s$ are finite $\F_p$-linear algebra.

Lemma 14.3 shows that the test at a prime in Theorem 14.2 (and similarly the entrywise congruence test $X\equiv B\bmod p^j$ in the fixed-prime criterion of Section 5) is reversibly encoded by scalar division plus elementary reduction data. However, reversible recoding of the test inputs supplies neither the existence of a passing prime with the required threshold and avoidance in Theorem 14.2 nor the strict-size inequality in Section 5; those remain the substantive arithmetic theorems. The final implication uses AAC's polynomial propagation and multiplication bounds. Allocate part of the surplus $1/k$ to rounding and deleting negligible slots. If a first offending summand evaluates nonzero, a product of copies does too. On the truncated local Taylor algebra it is a unit (constant term nonzero, higher terms nilpotent). Multiplying by the admitted auxiliary low-weight space therefore contributes its entire dimension. AAC's monomial count bounds the normalized obstruction below by $(\theta_*(k,s)/2)^{(4k^2+2k+1)k}$ for a computable low-weight fraction $\theta_*(k,s)>0$; the propagated upper error ratio $E_{\rm prop}(k,s)/N_{\rm prec}(k)$ is strictly smaller (see Appendix D for the exact Lean identifiers). One nonzero polynomial by itself would supply no fixed fraction of a growing dimension.

Restriction of scalars is an additional implication: use $d$ conjugate copies, house weights $\le1/5$, the threshold $Q'(1+\log|\operatorname{disc}F|)\le J_0$ of the enlarged complexity, norm marks and $d$ Witt maps whose product is the norm. The earlier exit uses a tree of separable single-coordinate frame changes and a common nonzero auxiliary polynomial; the reciprocal log Jacobian transfers each frame to the root. The full exit additionally uses a short covector to cut a distribution, the alternating bracket, its involutive radical, first integrals, rank induction, specialization and pole control. It supplies the tuple theorem below. A third, one-dimensional specialization encodes a small radical in seven equations: the auxiliary monomial in conjugates of two nonzero entries cannot vanish away from their norms. For $x\in F\setminus\{0,1\}$, $[F:\Q]=d$, the AAC field $abc$ estimate is

$h(x)\le(1+1/(n+1))N^{(1)}(x)
   +\operatorname{tower}_2(9,2^{d+14}(n+2))(1+\log|\operatorname{disc}F|).$

Here $N^{(1)}$ counts visits to $0,1,\infty$ with weight $\log Nv/d$, and the tower iterates $z\mapsto2^z$. These are different exits from the same vanishing assertion; the one-dimensional exit is not used to deduce tuple motion.

[Figure: Diagram with five rounded boxes: marked sections, residues and one degree together with AAC polynomial ranks and Witt propagation feed into the central highlighted box where one prime annihilates all of N_s at the point, branching into two exits: frame polynomial elimination on the left and rank induction and descent for finite tuple motion on the right.]

Figure 5. Two exits after the common vanishing theorem and its restriction-of-scalars implication. The return from the left exit to full tuple motion needs the one-slot theorem.
