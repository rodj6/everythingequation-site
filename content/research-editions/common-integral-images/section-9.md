Theorem 9.1 upgrades the filtered price estimates into one additive nonnegative height on generated spaces and an axis test for a spectral degree valid on every generated matrix without extra cut allowances.

Let $\Phi(M)=\log\max_{j\ge0}\|\bigwedge^j M\|_2$, with the empty power of norm one. Thus $\Phi=\sum\log^+\sigma_i$. Define $\mathcal S_b(t)=\inf_{q>0}(\Phi(t/q)+b\log q)$. Sorting the singular values and minimizing a piecewise affine function of $\log q$ gives the interpolated prefix in Theorem 1.1, zero at $b=0$. Let $E(X)$ be the sum of signed projection indices when the first coordinate is deleted successively on the current image. For a tuple of steps $U=(U_i)$ put $c(U)=\frac12\sum_iH_2(\mu U_i)$.

Theorem 9.1 (Axis test for a spectral degree)

Assume generation, pure marks, finite weighted losses, the matrix laws and locally finite simultaneous renamings of Section 2. The condition

$\lambda(M,\prod U_i)+E(M\prod U_i)\le\Phi(M)+c(U)
               \quad(M\in GL_n(\Q))$

is equivalent to existence of a finite invariant height $h\ge0$, additive on external sums, $h(U_i)\le H_2(\mu U_i)/2$, with

$h(tS)+h(S\cap\ker t)+\lambda(t,S)\le h(S)+\mathcal S_{\mu(tS)}(t)$(5)

for every rational $t$. Each arithmetic selection above passes the axis test.

Proof

First, for an integral basis matrix (nonsingular over $\Q$) $C$ write $I_C(X)$ for the successive weighted costs of filling with its columns after $X$. In the original coordinates $I_I(X)=E(X)$: after filling the prefix its coordinates are free and project away integrally. For integral nonsingular $B$ insert the intermediate subgroup $L_p(BT_{i-1})+B L_pT_i$ in each changed prefix interval. The lower interval identifies with the original one by injectivity and the inverse-image law; the upper contributes the difference of the two endpoint defects. Thus

$I_{BC}(BX)=I_C(X)+\lambda(B,\top)-\lambda(B,X).$

Clearing $C$ scales its cost by $(n-\mu X)\log a$. Taking $B=bM,\ C=aM^{-1}$ integral gives

$A_M(X):=\lambda(M,X)+E(MX)=I_{M^{-1}}(X)+\log|\det M|.$

For $X=\prod U_i,\ u_i=\mu U_i$, the ordered stage on $[I,C]$ has initial masses $u_i$. Adjoin default axes last with zero gains, then send their real scales to zero. Theorem 8.1 gives $I_C(X)\le\frac12\log\det(D^2+CC^t)-u\cdot\log D$, where the last term uses the diagonal entries of any positive diagonal $D$. Conjugating with $M$ bounds $A_M(X)$ by $\frac12\log\det(I+MD^2M^t)-u\cdot\log D$. Each coefficient in the determinant expansion is a squared wedge norm, at most $e^{2\Phi(M)}$. Minimize the resulting sum of $\frac12\log(1+e^{2z_i})-u_i z_i$ to obtain $c(U)$.

It remains to turn the axis tests into one function. On each generated $S$ set

$F(S)=\sup_{U,M}\{A_M(S\oplus\prod U_i)-\Phi(M)-c(U)\}.$

Block tests show superadditivity; the identity gives nonnegativity. The empty object has value zero by the axis test. Adjoining steps costs at most $c(U)$, even in a context. For an injection $B$ one has

$F(S\oplus V)\ge F(BS\oplus V)+\lambda(B,S)-\Phi(B).$

For invertible $B$ this is composition in (1) and submultiplicativity of exterior norms. Complete a rectangular injection by a rational basis of its ordinary orthogonal complement scaled to norm at most one and append zero steps. Now cut $S$ into a projection $P$ and vertical kernel $K$. Delete the kernel coordinates first: (1) telescopes to $E(S)=E(K)+E(P)+\lambda(\pi,S)$ in that order. After independent transforms $B_1,B_2$ on the two outputs the additional losses are $\lambda(B_1,P)+\lambda(B_2,K)$: apply the cocycle to their block sum and the projection. Optimizing both tests gives

$F(S\oplus V\oplus V')\ge F(P\oplus V)+F(K\oplus V')+\lambda(\pi,S).$

These are inequalities of individual finite tests before taking suprema. Induction by steps, sums, injections and either cut output gives finite $c_B\ge0$ with $F(V\oplus nB)\le F(V)+nc_B$ for every spectator $V$; here and below $nB$ means external copies. This proves finiteness.

Set $f(S)=\lim_n F(nS)/n=\sup_n F(nS)/n$. To keep both outputs together, for a cut of $Z$ into $A,B$ put $g_i=F(A\oplus iZ)$. Assign $iZ$ to the projected side and $A$ to the kernel side. The cut inequality gives $g_{i+1}\ge g_i+F(A\oplus B)+\lambda$. A last cut gives $F(LZ)\ge (L-1)F(A\oplus B)+L\lambda$. Use this with $Z=n(S\oplus V)$, projecting $V$ unchanged; divide by $Ln$, take $L$ then $n$ large. Thus $f(S\oplus V)\ge f(P\oplus K\oplus V)+\lambda(\pi,S)$. Average $f$ on $\bigoplus_{g\in H}gS$ divided by $|H|$ over increasing finite subgroups $H$. Cosets and superadditivity give a directed increasing limit $f_G$, bounded by $c_S$. Replacing summands one at a time preserves every context inequality. With $H$ containing a given $g$, a permutation of summands gives $f_G(gS\oplus V)=f_G(S\oplus V)$, even for overlapping labels.

Write a constraint for $d=-h$ as an arrow $X\to Y$ with cost $c$ meaning $d(Y)-d(X)\ge c$. Use deletion to the empty object at zero, adjoining a step at minus its allowance, sums and renamings both ways at zero, injections at $\lambda-\Phi$, cuts to the pair at $\lambda$. Each arrow is already valid for $f_G(X\oplus V)-
f_G(Y\oplus V)$ for all spectators. In a formal sum of arrows of zero total difference replace inputs successively starting with their sum. The sum of costs is nonpositive. The difference monoid projects onto the free group on the names: deletion gives each negative generator, generation gives each positive one. Additive separation [2, Lem. 7.18] gives a real additive $d$ obeying every constraint.

For arbitrary $t$ use the rational orthogonal projector $P_0$ onto its ordinary kernel and the injection $B=(t/q,P_0)^t_{\rm stack}$, meaning $x\mapsto(tx/q,P_0x)$, for rational $q>0$. Its Gram matrix is $t^tt/q^2+P_0$, so $\Phi(B)=\Phi(t/q)$. Cut onto the first block. On $S\cap\ker t$ the second block is the identity, with index zero; the sum of the two indices is $\lambda(t/q,S)$. This gives (5) by optimizing over $q$. Conversely apply (5) successively to deletions: all cut matrix costs are zero but their indices are paid, so $E(X)\le h(X)$. Apply it to $M$ and then the step bound to recover the axis test. For an integral injection of maximum entry $B\ge1$, Hadamard gives $\Phi(t/B)\le\frac12\log\det(I+tt^t/B^2)
\le\frac12\sum_j\log(1+\#\{i:t_{ji}\ne0\})$. Thus the spectral bound implies the original injection, step and cut requirements on this same system; extending $d=-h$ by zero off generated spaces gives the admissible degree of [2, Def. 2.17].

Choice and calibration.

The family is compact convex in the product of the individual closed intervals given by generation. Its least height on $S$ is $f_G(S)$. Indeed all feasible $h$ dominate $F$ by telescoping, hence dominate $f_G$. Add the arrow $\varnothing\to S$ of cost $-f_G(S)$. If $k$ such arrows completed a positive cycle, the old arrows would take $B+kS$ to $B$ at cost $c>kf_G(S)$. Iteration would force $nc\le nk f_G(S)+c_B$, a contradiction. The minima for finitely many $S_i$ are simultaneous exactly when $f_G(\bigoplus S_i)=\sum f_G(S_i)$. The greatest height is minus the supremum of $c/k$ for old lists of difference $+k[S]$; adjoining the reverse arrow proves attainment in the same way. Pointwise envelopes need not be additive.

If $B\subseteq\Q^n$ has dimension $m$, take a saturated integral basis matrix $g$. Its index on copies of any generated $Y$ is zero by its integral left inverse. For $R\in GL_m(\Q)$ on these copies the signed loss is $\mu(Y)\log|\det R|$ by Smith reduction. Approximate $(g^tg)^{-1/2}$ by rational $R$. All positive singular values of $gR$ and its rational left pseudoinverse tend to one; their signed indices on the image are opposite. Squeezing gives

$h(B\odot Y)=m h(Y)+\mu(Y)\log\covol(B\cap\Z^n).$(6)

In particular every spectral height on ordinary coefficient space is logarithmic primitive covolume. For comparison, on a projection of rank $1/2$ with one unit singular value, the matrix allowance in [5, Thm. A9.4] is $\log2/2$ with zero step height. Here the matrix allowance is zero and a half-mass step has allowance $\log2/2$. The box-calibrated degree [5, Thm. A209.1, Cor. A209.2] uses a row estimate. Brox and collaborators [10] obtain exact cuts with row prices and full initial entropy at their parameter two. These normalizations cannot be combined by choosing a different degree in the middle of a proof.

9.1 Replication on the finite-height domain

For fixed $a$, changing $S$ to $S'$ changes a marked image length in an $a$-window by at most $a\partial(S,S')$, by their marked meet. A clipped defect thus changes by at most $2a\partial(S,S')$; full weighted losses, suprema over finite primes and depths, are lower semicontinuous. Copies preserve these windows even after marking a rational formula: if $N_j$ is the literal image length at depth $j$ of a map of output rank $b$, division of its last $a$ layers misses $ab-N_{j+a}+N_j\to0$ by the clipped formula. Projecting the kernel from $j+a$ to $a$ leaves this same excess. In computing an image of a kernel, first refine the kernel at fixed deeper output precision, then saturate the image. Each finite calculation is a difference of two stacked ranks.

For nonnegative amplitudes $w_i^2=m_i/M,\ \sum w_i^2=1$, further copy the $i$-th block $m_i$ times to compare it to uniform $M$-fold replication. Disjoint convolution and the flag triangle inequality bound the error of changing weights by $\|F_x\|\sum_i|w_i-w'_i|$, independently of inner multiplicities. At a nonconstant Gaussian cut, remove a small interval about the cut and bound the remaining discrepancy by squared flag distance divided by its squared width. A zero variance score is exactly neutral. Thus real weights follow by approximation. For $D_N=\{d:d\mid(N!)^N\}$ let $E_N$ use $d$ copies of weight $(d|D_N|)^{-1/2}$ for each $d$. Following a $q$-fold uniform replacement, match the $d$-group to the $qd$-group; unmatched squared mass tends to zero by the bound in Section 6. Match every occurrence on its block at once.

Following the relaxation method of [10], choose any spectral $h_0$ and a free ultrafilter $\mathcal V$ and put

$h_*(S)=\inf_{\partial(X_N,E_NS)\to_{\mathcal V}0}
                     \lim_{\mathcal V} h_0(X_N)$

over generated $X_N$ of the indicated arity. Equivalently use the supremum over $j$ of ultralimits of the infima on $1/j$-balls: pick approximants on the largest successful one of the first $N$ balls. This ball formula gives lower semicontinuity by shrinking radii. Generated formulas have uniformly bounded canonical copies by induction using (5). Apply that inequality on an approximating sequence, first keep finite prime clips, pass to the ultralimit and then take their supremum. The signed denominator term is continuous in the rank. Infimizing on the input proves the same inequality on the finite domain. Separate approximants and the split cut give the two directions of additivity. The matching permutation takes recovering sequences to recovering sequences, proving invariance under every stated replication. The completion may have height $+\infty$; its finite domain contains the generated system and is closed under its linear operations.
