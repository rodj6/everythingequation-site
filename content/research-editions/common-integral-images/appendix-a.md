This appendix compares single-step and matrix cut allowances across the balanced-array limits, calibrated box degrees and spectral bounds used in the main construction.

In a polynomial array with integral coefficients, of degree $D$ in $d$ weights, choose a coefficient $Y_n$ of its $n$-th tensor power attaining the geometric Gauss maximum. At every prime in a finite set $P$ use that same coefficient as competitor. The total nonnegative empty-chain loss is bounded by

$\xi h_\infty(Y_n)/n+2|P|G\log{\tbinom{nD+d}{d}}/n .$

Cauchy integration on the unit tori bounds the first term by $\xi$ times the embedding mean of log supremum Frobenius norms: that norm multiplies on powers. Take $n$ to infinity before enlarging $P$. This specialization follows from Gauss extension; the analytic placement, profile and local sensor calculus of [7, §§2–9] is still used. With auxiliary coordinate variables fix residue precision before rescaling, $b\xi_b$ bounded. For linear-window equality the coordinate variables must be independently placed, with their own taps and alphabet powers at least the required window ratio. The geometric limit instead uses $\xi_b=b^{-4}$: log norms $O(b^2)$ give summable expected loss $O(b^{-2})$ on a fixed finite list, hence one sample with vanishing error.

For a two-site integral matrix $A$ of rank $q>0$, site distance $d>0$, allow row and column monomial weights. Let $K_i(\xi)$ be the minimum tag weight plus $\xi\log p$ times minor order among nonzero $i$-minors, $s_i=K_i-K_{i-1}$, $K_0=0$. The ordered pivots have nondecreasing $s_i$. Write $F_p(\xi)=d\log\sum_i
e^{-s_i/d},\ C=F_p(0)$; normalize $e^{-s_i(0)/d}$ to probabilities $\alpha_i$, with $\alpha_{q+1}=0$. Let $g_i$ be the gcd on the minimum tag face of size $i$. Then

$\begin{aligned}0\le\sum_p (C-F_p(\xi))/\xi
 &\le\sum_i(\alpha_i-\alpha_{i+1})\log g_i\\
 &\le\sum_i\alpha_i\log\sigma_i(A)
 \le\log\|A\|_{\rm F}-\tfrac12\Ent(\alpha).\end{aligned}$

The soft sum maximizes $d\Ent(\alpha)-\sum(\alpha_i-\alpha_{i+1})K_i$ on ordered probabilities. Each minimum is concave with right derivative $(\log p)v_p(g_i)$ at zero. Keep the initial probabilities for the secant bound. Every minor is bounded by the exterior norm; use relative entropy against $\sigma_i^2/\|A\|_{\rm F}^2$ for the last sign. Equal diagonal magnitudes attain it at equal tags. This does not replace three-site signed extraction. For a choice-relative version minimize successive rational-placement coordinates in the compact class of [5, Thm. A178.7]; the nested minimizers have one table by wire continuity. Select feasible expected losses by [5, Thm. A187.3]. Padded inversion and the prescribed-law existence of [5, Thm. A180.5] then specify the invariant algebraic law over a fixed extension. Enumerations and filters remain part of this construction.

A.1 What survives a change of coefficient field

In integral-basis blocks over a number field $K$ of degree $d$, use invariant spaces and $\mu_K=\mu/d$; keep $\ell_p$ below in its undivided units. For $B=L_pS$,

$\ell_p(B/\mathfrak a B)=\mu_K S\sum_{\mathfrak p\mid p}
             f_{\mathfrak p}v_{\mathfrak p}(\mathfrak a).$

Choose a local generator of $\mathfrak p$ unit at its siblings. Each successive quotient has the same size by injectivity. A box of side $1+\lfloor p^{nf_{\mathfrak p}/d}\rfloor$ contains two basis-coordinate tuples equal modulo $\mathfrak p^n$. Their nonzero difference acts invertibly on $S$ with entries $O_K(p^{nf_{\mathfrak p}/d})$. The injection inequality divided by $n\log p$ bounds the first size by $\mu_K S f_{\mathfrak p}$. Summing with weights $e_{\mathfrak p}$ gives equality by the scalar $p$ law. Approximate invariant spaces by sums of basis multiples of their approximants; use contraction in the first band. For $C=L_p(tS)/tL_pS$, splitting $O_K/\mathfrak p$ into its $f_{\mathfrak p}$ residue evaluations after field extension identifies the sum of their image drops with $\ell_p(C/\mathfrak p C)$. The idempotents preserve the source and Frobenius permutes the evaluations transitively [5, Lem. 29.2, Thm. 29.3]. The remainder after summing over $\mathfrak p\mid p$ is exactly $\ell_p((\prod_{\mathfrak p\mid p}\mathfrak p)C)$. For multiplication by $p$ on the extended unit it is $\sum(e_{\mathfrak p}-1)f_{\mathfrak p}$.

The recognition theorems [5, Thms. A13.1, A205.1, A206.2] use a common slope for field ranks, stacked differences for integral equations and the translated adjacent-band test for real floors. In a fixed band the error from projecting a deeper kernel is a difference of clipped defects; it tends to zero at fixed output precision before the output is saturated. The horizontal law includes both mixed floor blocks. For the other operator product the full defect is $v\delta(A)+u\delta(B)$ plus the pure-sum gap of the two image constraints, $u,v$ their image ranks. Vertical stacking tests its disappearance. Abstract local systems pass any fixed finite clipping range without forcing this law [5, App. A1]; whether it follows on the attained class is open.

A.2 Projection costs and observation error

For a unit projection at rank $1/2$ the allowances refer to different constructions. Each must also pay the signed image index.

Construction | 
Single step | 
Matrix or cut allowance |

[5, Thm. A9.4] | 
zero | 
$\frac12\log2$ for one unit singular value at rank $1/2$ |

[5, Thm. A209.1] | 
calibrated box degree | 
exact cut; optimized row cost |

[10], CP111-D/R | 
full initial entropy in D at parameter two | 
exact cut, row prices; R relaxes replicated heights |

Theorem 9.1 | 
$\frac12\log2$ | 
zero spectral cut allowance |

For a fixed height, the two partial singular sums bound the metric response from both sides, without any irrational action on the carrier. At a single block $T$, the lower convex envelope in the spectral catalogue is $h(K)$. A zero step cost and the bare spectral allowance would require the axis test without its entropy.

For the probabilistic inverse all limits use one countable catalogue. Many fresh copies at finite width identify joint derivatives before the width increases. The clipping error in isolating a floor $\phi$ at a step $a$ by tilt $t$ is at most $\int_0^\phi\Pr(a-s/t\le X<a)\,ds$ per input. This vanishes even at an atom and is at most $M\phi^2/(2t)$ for density bounded by $M$. First choose the depth needed for the outer saturation, then the finer precision for the inner kernel. No convergence uniform in the raw matrix is used. Polynomial approximation on finite lists identifies the joint law; countability gives common conull sets. Before balancing, the two-cap procedure instead tolerates sublinear error in the number of copies. Neither result determines a coupling between primes from separately observed marginals.
