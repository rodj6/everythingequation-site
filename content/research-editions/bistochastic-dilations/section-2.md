Two devices can agree at the times we inspect and disagree on a longer history. The dimensions of the hidden blocks determine how far the tests must reach.

Put $b_i=d_i-1$, $b=D-n=\sum_i b_i$, and $b_*=\max_i b_i$. These count the independent directions invisible to the block sums. Testing every word is unnecessary, even in the time interval in which failure first becomes possible.
Theorem 2.1 (Observation bound)
 If any history differs, let $r$ be the first length at which this happens. Some schedule ending at $r$ detects it with
$r+\ell\le b+1,\qquad \ell\le b-b_* .$(2.1)
Consequently all histories are certified by testing the schedules in (2.1). At most $M=\min(\lfloor b/2\rfloor,b-b_*)$ intermediate observations are needed. One-time laws alone are certified for all times by checking the first $b+1$ powers. The upper bounds hold for any column-stochastic $S$.

Proof
Let $\mathcal L_0=\operatorname{im}Y$ and recursively set
$\mathcal L_j=\mathcal L_{j-1}+\sum_i P_i S \mathcal L_{j-1},\qquad
 g_j=\dim \mathcal L_j-\dim \mathcal L_{j-1}.$
The spaces are invariant under all $P_i$. They are spanned by the unnormalized hidden columns after reading complete words of lengths at most $j$, including the final symbol. This follows by induction, with $P_i y_k=\delta_{ik} y_k$. Let $F=XS-TX$. Given agreement through $j$, the next step agrees exactly when $F \mathcal L_j=0$. Indeed, on a column belonging to a word ending in $i$, the predicted next law is the word mass times $Te_i$. This argument includes zero-probability words.
A zero increment implies stabilization. Thus $g_j\ge1$ for $1\le j<r$, and $F$ vanishes on $\mathcal L_{r-2}$ if $r>1$, but does not vanish on $\mathcal L_{r-1}$. To count the readings required, fix a largest block $B_*$ and denote its projection by $P_*$. At stage $j$ the smaller sum $\mathcal L_{j-1}+S \mathcal L_{j-1}$ suffices whenever $g_j=1$. In fact, it lies in $\mathcal L_j$ and must strictly enlarge $\mathcal L_{j-1}$, or projection invariance would force $g_j=0$. It also suffices whenever $(I_D-P_*)\mathcal L_j=(I_D-P_*)\mathcal L_{j-1}$. All contributions off $B_*$ then already belong to $\mathcal L_{j-1}$, and subtraction supplies the contribution in $B_*$.
At every other stage use the full recursion, costing at most one projection on each spanning word. Each such stage uses at least one dimension beyond the mandatory increment and at least one new dimension outside $B_*$. Since $\dim \mathcal L_0=n$ and its dimension outside $B_*$ is $n-1$, the number of these stages through $r-1$ is at most
$\min\{r-1,\ b-(r-1),\ b-b_*\}.$
Some spanning column of elapsed length $r-1$ must be detected by $F$. Its intermediate projections give the claimed schedule, since its current block masses already agree with the target by minimality of $r$. For $r=1$ use $\mathcal L_0$ directly. Adding $\ell\le r-1$ to (2.1) gives the stated cap.
For powers use $\mathcal K_j=\sum_{a=0}^j S^a \mathcal L_0$. These spaces stabilize by $j=b$. Equality of the first $b+1$ powers gives $F\mathcal K_b=0$ by subtraction, which propagates the equality forever.

Theorem 2.2 (Sharpness for prescribed block sizes)
 Fix any schedule with $r+\ell=b+1$ and $\ell\le b-b_*$. There is a strictly positive bistochastic $S$, with preparation uniform in each block, and a positive $T$ for which that schedule is the only failing schedule of cost $r'+\ell'\le b+1$. All shorter histories agree. If $\ell>0$, every schedule with fewer than $\ell$ intermediate observations agrees at arbitrary times.

Proof
Write $u_i=\one_{B_i}/d_i$, $u=\one/D$, and take $y_i=u_i$, $T=(Xu)\one\trp$. The target draws independent symbols with law $Xu$ at all positive times. A basis for $\ker X$ consists of $b_i$ zero-sum contrasts in each block, for instance differences of two coordinate vectors with one coordinate fixed. Allocate $\ell$ disjoint pairs of contrasts, the two members of each pair in distinct blocks. This is possible since $2\ell\le b$ and $\ell\le b-b_*$. Indeed, if the largest group contains at least half the contrasts, pair its members with all outsiders. Otherwise remove a member from each of the two largest groups repeatedly. For $2k$ or $2k+1$ objects with largest count at most $k$ or $k+1$, respectively, the remaining largest count is at most $k-1$ or $k$, respectively. This yields the required matching.
Put the pairs at the scheduled intermediate times and put one unused contrast at each other time $1,\ldots,r-1$. The count is exact since $(r-1)+\ell=b$. At a single position set $a_t=c_t$ equal to its contrast. At a paired position with members $v,v'$ set $a_t=v+v'$ and $c_t=v-v'$. A block projection of $a_t$ there is zero or $(a_t\pm c_t)/2$. Set $w=u_1-u_2$, $c_0=a_r=w$. On the direct sum of $\operatorname{im}Y$ and $\ker X$ define $C$ by
$C c_{t-1}=a_t\quad(1\le t\le r),\qquad
 C a_t=0\quad\text{at paired positions}.$
On $\operatorname{im}Y$ use $Cx=(\one_{B_1}\trp x-(d_1/D)\one\trp x)a_1$, consistent with $Cw=a_1$. This also covers $r=1$. Since $Cu=0$ and $\one\trp C=0$,
$S=u\one\trp+\eps C$
is strictly positive and bistochastic for sufficiently small $\eps>0$.
Expand a schedule into terms choosing $u\one\trp$ or $\eps C$ at each step. The term using the former throughout gives the target. A run of $C$ starting from the visible subspace enters the indicated sequence of contrasts. Before it returns to that subspace, its block sums vanish, with or without projections. A uniform step or a final read therefore kills an incomplete run. To return requires $r$ successive $C$ steps and a projection at every paired position relative to the start of the run, since $Ca_t=0$ there. A surviving correction thus requires at least $r$ steps and $\ell$ intermediate readings. At the given cost limit both counts must be exact, fixing the whole schedule. Starting at $1$ and selecting the block of $v$ at each pair gives the nonzero final correction $\eps^r(1-d_1/D)2^{-\ell}Xw$.

Figure 1. Two blocks of four states. Each point stands for every choice of $\ell$ intermediate times. Each boundary schedule can be the only failure within the displayed family.

Stopping the subspace iteration
For the initial law $\sum_i y_i/n$, conditioning on the initial symbol gives precisely these preparations. The spaces above are the direct sums in [7, (2.14)]. The estimate following that display on p. 99 uses $\max_i d_i-1$ as a stabilization time, leading to the step count in Proposition 13 on p. 100. A single block can pause while another grows. For example, take $n\ge3$ blocks of size two and $\ell=0$ in Theorem 2.2. The first discrepancy is at $n+1$, forcing strict growth through depth $n$, although the largest block has size two. In this example even the hidden starting law $\sum_i y_i/n$ is uniform and stationary. The invariant-space criterion and its polynomial implementation remain valid with global stabilization. Figure 1 illustrates the test family. The schedule count concerns the information in tests of joint laws. One can instead compute bases when the matrices are available.
