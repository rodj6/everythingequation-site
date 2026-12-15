Use the same schedule for both experiments. The difference between the two joint laws can then be optimised over the observation times.

A schedule $\mathbf t=(t_1,\ldots,t_n)$ specifies one time for each particle. Let $P_{\pa}$ be the joint law of $(S_i(t_i))_i$ in Theorem 2.1. For the record experiment, write $S$ for multiplication by $\sgn x$ in a single trap and put
$B_i(t)=e^{\ii H_it}S e^{-\ii H_it},\qquad
 P_{\reco}(\boldsymbol\eps)=
 \left\langle\Psi_0,\bigotimes_i\frac{1+\eps_i B_i(t_i)}{2}\Psi_0\right\rangle .$
These projectors act on distinct tensor factors. No repeated measurement rule on one particle is assumed.
Theorem 3.1 (Two laws for a schedule)
 For $\alpha=\pa,\reco$ and $\eps_i=\pm1$,
$\begin{aligned}P_\alpha(\boldsymbol\eps)
   &=2^{-n}\left(1+C_\alpha(\mathbf t)\prod_i\eps_i\right),
     \\
 C_{\pa}(\mathbf t)&=-A\sum_i w_i\cos(\Omega t_i),
 & C_{\reco}(\mathbf t)&=-A\cos\left(\sum_i\Delta_i t_i\right).\end{aligned}$(3.1)
(3.2)
Consequently $\TV(P_{\pa},P_{\reco})=|C_{\pa}-C_{\reco}|/2$.

Proof
The moving part of (2.3) has parity $\sgn(\xi-\cos\Omega t_J)$, and the frozen part has zero mean parity. All nonempty proper products have mean zero by even sign symmetry. For the records the compression of $B_i(t)$ in the ordered pair $(g_i,e_i)$ is
$c_i\begin{pmatrix}0&e^{-\ii\Delta_i t}\\e^{\ii\Delta_i t}&0\end{pmatrix}.$(3.3)
The diagonal vanishes by spatial parity. In a proper nonempty product, the cross terms vanish by orthogonality in an omitted trap. The full product gives the second expression in (3.2). Expanding the binary indicators proves (3.1). Sum half the absolute differences to obtain the distance.

For the box on $(-\pi/2,\pi/2)$ we have $g=\sqrt{2/\pi}\cos x$, $e=\sqrt{2/\pi}\sin 2x$, and integration gives $c=8/(3\pi)$. Substitution proves (1.1). At equal times both laws always coincide. The discrepancy for a small spread of times can be bounded without assuming equal gaps. With $\bar t=\sum_iw_i t_i$, Taylor's formula gives
$\TV(P_{\pa},P_{\reco})\le
   \frac{A\Omega^2}{4}\sum_i w_i(t_i-\bar t)^2.$
The linear terms cancel and the coefficient is attained to leading order near a common phase zero.
Theorem 3.2 (Sharp separation over schedules)
 Take the supremum of the total variation distance over nonnegative times. If all weights are rational, write $w_i=p_i/N$ in common lowest terms, so $\sum_i p_i=N$ and $\gcd_i p_i=1$. The maximum is
$\begin{cases}
 A,&N\text{ even},\\
 A\cos(\pi/(2N)),&N\text{ odd}.
 \end{cases}$(3.4)
If some weight is irrational, the supremum is $A$. It is attained exactly when there exist integers $k_i$ with $\sum_i w_i k_i\equiv 1/2\pmod 1$. In the rational case an optimal schedule can always be chosen with all sample times congruent modulo the period of the undisturbed flow.

Proof
Set $x_i=\Omega t_i$. In the rational case repeat each $x_i$ exactly $p_i$ times, giving $y_1,\ldots,y_N$. We first maximize the absolute value of
$F=\cos\mu-N^{-1}\sum_j\cos y_j,\qquad \mu=N^{-1}\sum_j y_j,$
allowing these $N$ entries to vary freely. Each has period $2\pi N$ in $F$. At a nonzero extremum $\sin y_j=\sin\mu$ for every $j$. If $\ell$ entries equal $\pi-\mu$ modulo $2\pi$ and the rest equal $\mu$ modulo $2\pi$, then
$\ell(\pi-2\mu)\equiv0\pmod{2\pi},\qquad
 |F|=(2\ell/N)|\cos\mu|.$
For $\ell=N$ this gives the bound in (3.4) after multiplying by $A/2$. Smaller $\ell$ cannot improve it since $N\cos(\pi/(2N))>N-1$ for $N\ge2$ by $\cos u\ge1-u^2/2$.
To respect the repetitions take $x_i=\beta+2\pi k_i$, with $\beta=0$ for even $N$ and $\beta=\pi/(2N)$ for odd $N$. Choose nonnegative $k_i$ satisfying $\sum_i p_i k_i\equiv\lfloor N/2\rfloor\pmod N$, possible by Bézout's identity. The two cosines being compared are then $\cos\beta$ and $-\cos\beta$.
For an irrational weight, vary its time through integer periods with all other times zero. Density of the irrational rotation gives the asserted supremum. Equality requires all individual cosines to be the same extreme sign and the cosine of the mean to be opposite. Removing a common phase of zero or $\pi$ gives the congruence. Conversely a solution can be made nonnegative by a common integer shift and used with $x_i=2\pi k_i$.

For three identical boxes the maximum is $\sqrt3\,c^3/2$. For example take $\Omega t_i=\pi/6$ at two sites and $13\pi/6$ at the third. The free configuration has returned exactly between the two times. The recorded correlation has the opposite sign. For any coupling of the two outcome vectors, their probability of differing is at least the distance just computed, since every event probability difference is bounded by that mismatch probability. This is a constraint on matching output laws, without a preferred coupling of the two experiments.
3.1 How much of the discrepancy is forced by common signs?
The distance between the laws in Figure 1 concerns a specific flow. One can separate the cost of assigning signs in advance from the additional restrictions of the guidance equation.
Proposition 3.3
 For the balanced three-box experiment let $v=c^3$. Give each site the choices $X$ at time zero and $Y$ at $\pi/(2\Delta)$. Among all joint laws of six signs reproducing both equal-time record laws, the smallest worst-case total variation error from the record laws over the eight schedules is
$\frac{2v-1}{3}\simeq 0.0744 .$
For the undisturbed Bohmian law that worst-case error is $2v/3\simeq0.4077$.

Proof
The records have parity means $-v,0,v,0$ according to whether zero, one, two or three sites are late. For common signs let $Z_i=X_i\prod_{j\ne i}Y_j$. Since $\prod Z_i=\prod X_i$, the pointwise Mermin inequality $\sum Z_i-\prod Z_i\le2$ gives $\sum\E Z_i\le2-v$. At least one of the three means therefore falls short of $v$ by $(4v-2)/3$ or more. Half that shortfall bounds the distance below by considering the positive parity event.
Take the all-positive $Z$ triple with probability $(1-v)/2$ and each single-minus triple with probability $(1+v)/6$. Independently draw three fair $Y_i$ and set $X_i=Z_i\prod_{j\ne i}Y_j$. Then the two-early and all-late parity means vanish, the all-early mean is $-v$, and each $\E Z_i=(2-v)/3$. Each nonempty proper product within a schedule contains a fair sign to an odd power. Thus these means determine the eight laws as in (3.1) and attain the lower bound. Finally (3.2) gives the four path means $-v,-2v/3,-v/3,0$, proving the comparison.
