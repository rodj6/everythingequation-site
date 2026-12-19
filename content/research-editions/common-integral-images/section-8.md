Filtered matrices assign independent local prices at each prime subject to a single supporting column margin. Theorems 8.1 and 8.2 prove the determinant comparison across all primes and determine the unaugmented power limit.

For a full-row-rank $V$ put $X_i(u)=F_{x_i}(-u-\beta_i)$, $Y_u=\sum v_iX_i(u)$, $D_u=L_pY_u$. For a partition of the extended line and $z_i\ge0$ define

$f_{p,\Pi}(z)=\sum_{(a,b]\in\Pi}
 r_p(D_b,D_a+\textstyle\sum_i v_i\tau_{z_i}L_pX_i(b)),\quad
 f_p(z)=\sup_\Pi f_{p,\Pi}(z),\quad L_p(V)=f_p(0).$

In this notation $L_p(V)$ is a number; $L_pS$ is a submodule. On a full single stage with default axes, instead use $f_p(z)=\ell_p(o_p^r/\sum_i v_i\tau_{z_i}L_pX_i)$. Common translation adds $r$ times the shift. Let $P$ be the subdifferential $\partial_\beta J$ in the first case, the base polytope of $I\mapsto\mu\sum_{i\in I}v_i X_i$ in the second.

Theorem 8.1 (Determinant and independent local optimizations)

Write $B(V)=\frac12\log\det(VV^t)$, $b_p(x)=\sup_z(f_p(z)-x\cdot z)$. For $x\in P$,

$\begin{aligned}
\sum_p(\log p)L_p(V)&\le B(V),\\
\sum_p(\log p)b_p(x)&\le c_\infty(x)
 =\inf_z\{B(V\operatorname{diag}(e^{z_i}))-x\cdot z\}\\
 &=\max_{\mathbb E_\nu 1_B=x}
    \{\mathbb E_\nu\log|\det V_B|+\tfrac12\Ent(\nu)\}
 \le\max_{w:\,\mathrm{margins}\ (1,x)} C_2(V,w).
\end{aligned}$

Here $\nu$ is a probability on ordinary column bases. The single-cut bound uses the mark of the actual rational output, even when its rank is deficient.

Proof

On an interval of a partition insert columns in order. Write $H_i$ for the pure mark of the $i$-th prefix including $Y_a$, $d_i$ for its rank increment, $l_i=r_p(H_i,H_{i-1}+v_iL_pX_i(b))$. Between $H_i$ and the shifted denominator insert $H_{i-1}+\tau_{z_i}H_i$. Purity gives $z_id_i+l_i$. Telescoping with the common final denominator bounds the cost above by their sum. Taking $z_i=(i-1)M$ gives a matching lower bound with $l_i$ clipped at $M$: all later columns meet the prefix below that floor. Thus at a greedy margin its intercept is exactly the ordered sum of losses. Componentwise minimum of shifts gives the sum of the denominators; maximum is contained in their meet. The price is supermodular and its common-translation rule gives concavity: smooth it and use nonnegative off-diagonal second derivatives with zero row sums. Greedy optimization gives its recession $\min_{x\in P}x\cdot z$. For filtered lists, refinement increases prices and decreases the partition polytopes. Group increments along ordered levels of an offset direction; averaged mesh sums tend to its directional derivative. It is the support function of the intersection of these polytopes, including at ties [5, Prop. 5.4, Thm. 5.5]. Hence the relevant $P$ is $\partial_\beta J$. Prices recover as $\inf_x(b_p(x)+x\cdot z)$. For unrestricted coefficient columns only, a minimizing shifted basis contains every other shifted column by Cramer's rule and one basis exchange. This gives the lower comparison $\min_{\mathbb E1_B=x}\mathbb E v_p(\det V_B)\le b_p(x)$.

For any dilation $t>0$ write $F_p(t)=tJ-\Delta_p(V,tx,t\beta)$. We claim $F_p(t)\uparrow L_p(V)$ also without unit columns. For a basis $V_0$, intersect its full unary lattices at this dilation to obtain $B_*$. If $N$ is the literal join and $T$ a nonsingular integral target change then $(\det TV_0)B_*^r\subseteq TN$, by its adjugate acting on the same lattice in all slots. This proves fullness by finite relative length. For unequal lattices the adjugate need not preserve their product: the shear with upper-right entry 1 sends the second axis of $o\oplus p^{-1}o$ outside it. Smith form and contraction through the adjugate give $F_{p,TV}(t)=F_{p,V}(t)+v_p(\det T)$. Append neutral axes at $-K$ before dilation. Their excess length $r_p(o^r(tK),N)\to0$; the rational error is bounded by the integrated lower tails on the chosen basis. For the augmented list the chain identity [5, Thm. 5.1] compares its two joins at dilation $t$ and increases to its partition variation. Both joins for a smaller $K$ add the same floor, so discrepancy increases in $K$ too. Only intervals strictly before $K$ contribute. The omitted terminal interval after $b$ costs at most $(r-\mu Y_b)v_p(\det V_0)$ by purity. Refine by $b\to\infty$ and interchange the two increasing suprema. This proves the claim. It also extends the product to spanning lists: added columns recede under the floor, with excess bounded by the upper unary tail plus the lower tail of the full target join.

Row log-sum bounds $C_2$ by $\frac r2\log(\|V\|_F^2/r)$. Apply this to $MTV$ with late identity axes and pass to the ray. Subtract $r\log M+\log|\det T|$, then send $M\to\infty$. Rational approximation to $T=(VV^t)^{-1/2}$ after clearing denominators gives $B(V)$. The first interval ending at any cut has exactly the stated raw loss. Expose a vertex $x$ by a positive direction $w'$. At $\beta+\epsilon w'$ all supporting margins tend to $x$: compactness and the subgradient inequalities force any limit onto the exposed face. Fixed clipped partitions give lower semicontinuity from these offsets. The recession slope bounds then imply $b_p(x)\le\liminf_{\epsilon\downarrow0}f_p^\epsilon(0)$. Multiply columns by fixed positive integers $n_i$ before using Fatou; the change in the bound is at least $\min_{y\in P_\epsilon}\sum_i y_i v_p(n_i)$, on a fixed finite set of primes. Thus $\sum\log p\, b_p(x)+x\cdot\log n\le B(V\operatorname{diag}n)$. Approximate $Me^{z_i}$ by integers and cancel $r\log M$. For a stage separate entry times by $\epsilon^i$, sample between successive entries, and pass first at fixed depth to the prescribed greedy prefixes, treating the neutral cut exactly. This proves the same bound on its own vertices. Convexity of intercepts and concavity of capacity give the other margins. Cauchy–Binet expands the Gram determinant into $\sum_B(\det V_B)^2 e^{2z(B)}$; log-sum duality gives the entropy formula also on its closed faces. Hadamard followed by rowwise log-sum gives the last comparison. For derivative intercepts the stronger bound in [5, Thm. 6.3] is only at some common supporting margin.

Theorem 8.2 (Unaugmented power limit)

For $V_n=V^{\otimes n}$ on disjoint copies put $R=r^n$, $Q_n=nr^{n-1}$. At cuts $a_n/n\to J/r$ with missing mass fraction $\delta_n\to0$, and integer $k_n/n\to\infty$, the clipped loss at $k_n$ and the full loss of that single image, each divided by $Q_n$, tend to $L_p(V)$. This holds for weighted totals and, at finite total, in weighted $\ell^1$.

Proof

Disjoint convolution and finite second moments allow $a_n=\lfloor nJ/r-n^{2/3}\rfloor$ by Chebyshev. Product followed by the ray gives $Q_n L_p(V)$ for the whole variation, hence an upper bound for both losses. For a lower bound fix integer $t\ge1$; place a temporary output floor at score $-tCn$ and keep the literal image at $ta_n$. The discrepancy of these two levels is the loss clipped at $t(a_n+Cn)$, by purity, and the rational reading is $tR[a_n-(a_n+Cn)\delta_n]$. Its difference from the full rational reading is $o(Q_n)$ at fixed $t,C$. To bound the possible increase of the local value, $(\operatorname{adj}V_0)^{\otimes n}$ clears the inverse on the basis words by $|\det V_0|^n$. Take the meet over the $R$ basis words, with $R$ coordinates. For a variance bound $v>0$ the integrated tail error is at most $R^2tv\,e^{-nc^2/(2v)}/c$, where $c=C-\max|\beta_i|-\log_2|\det V_0|>0$. Choose $C>|J/r|+1$ with $c^2/(2v)>2\log r$; at zero variance the tail vanishes. Since $k_n\ge t(a_n+Cn)$ eventually, the lower limit is at least $F_p(t)$. Send $t\to\infty$ last. Fatou on finite sets and the upper bound give convergence of totals; the errors have one sign, giving the norm assertion. For $V=(p^a)$ the full power loss is $na$, an elementary check on both the normalization and the nonunit terminal floor.

The proof of this recovery uses structural products and tails before any determinant sign. Consequently a universal one-cut determinant test recovers the filtered sign by applying it on powers, even with $o(nr^n)$ errors along an unbounded subsequence (for each fixed finite prime set). This is the converse used for the full catalogue of lines below. A vertical, injection-side product has an additional pure-sum error and is not a consequence of the horizontal calculation.
