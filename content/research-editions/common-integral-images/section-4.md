The construction starts from the minimal homogeneous arithmetic flat on placed tensors, combining entrywise maximum bounds with geometric extraction and rational span recovery to supply local prime evaluations across all finite placements.

Group the legs at coincident sites of the plane. Tensor corresponding legs after padding missing sites by a unit. Put $G(S)$ equal to half the perimeter of the convex hull of the sites (the length for a segment). A rational geometry $H$ is nonnegative on nonzero arrays, invariant under scalar multiplication, trivial factors and regrouping, additive on products and monotone under pointwise linear restrictions. It scales with the positions, vanishes at width zero and takes the value $G(S)\log d$ on the tensor imposing equality of a shared $d$-letter index on $S$. At positive width $e^{H/G}$ is subadditive for sums, additive for sums tagged at every site; in these rules $H(0)=-\infty$. Moving an $r$-letter leg a distance $u$ costs at most $u\log r$, by an equality tensor joining its two positions. These are functional laws, not consequences of matrix rank.

Theorem 4.1 (Arithmetic flat and geometric extraction, imported inputs)

The crossing and minimal-flat theorems of Alpöge, Anonymous and Claude [6], in the form of [2, Thm. 4.12, Lem. 5.26] and [3, Prop. 6.2], supply a compact family of homogeneous flats with a minimal $H$. Fix finitely many tests in the unit disc, an upper tolerance about $H$ on them, and $\kappa>0$. There is $C$ such that the following holds. If $X\ne0$ is integral in the disc, its logarithmic alphabet box size is at most $N\ge1$, and all passing flats give it value at least $v_*$, suppose at arbitrarily large common $k$, on a fixed finite prime set,

$\begin{gathered}
 Z_{p,k}\equiv X^{\otimes k}\bmod p^{e_p},\qquad
 \|Z_{p,k}\|_{\max}\le e^{A'k},\\
 H(Z_{p,k})\le sk\ (Z_{p,k}\ne0),\qquad
 \|X^{\otimes k}\|_{\max} e^{CNk}\le\prod_p p^{e_p}.
 \end{gathered}$

Then $v_*-\kappa N\le\max(s,0)$. The entry norm is the maximum.

Separately, for one homogeneous flat and an array with nonempty exterior, group internal legs in pairs of first and second letters with common second alphabet $W$. If arbitrary joint repetitions of the internal pairs at lists $B_r$ have value at least $s+\log|W|\sum_r G(B_r)$, at some positive power an exterior contraction has value per power at least $s-\zeta$, for each $\zeta>0$. A contraction selects a second word as a function of the first at each node and sums over a retained subset of the first words.

4.1 Where the square enters

For translated repetitions let $T[K]$ repeat every leg at the translates $K$ with its letter held equal. Gain $c$ means $\Psi(T[K])\ge\Psi(T)+cG(K)$ on every nonempty list. Let $T\ne0$ be integral with $q$ legs at $y_i$, alphabets $Z_i\times W_i$, gain $c$ on the flats within $\gamma>0$ below $H(T)$, and $\sum\log|W_i|\le c+\log R,\ R\ge1$ integral. Assume the conditional square bound $\lvert T(z,w)\rvert^2\le e^{2A}\prod_i P_i(z_i\mid(z,w)_{<i})$ with probability kernels. For $Y_p\equiv T\bmod p^{b_p}$ of value at most $H(T)-\eta$ off zero, the signed cube lemma [3, Lems. 6.3–6.5] gives

$(1-\alpha)\sum b_p\log p\le A+\tfrac12\log R,\qquad
 0<\alpha<1,\quad \alpha\eta>G\log4 .$(2)

Here are the counts behind the application of that lemma. Put $M=(m+1)^q,\ B=m^q$; translate the copies by $\sum t_i y_i$, $0\le t_i\le m$. At an inner node group the legs from $t-e_i$. There are at most $q^2M/(m+1)$ exterior legs. Insert an independent $R$-letter dummy among first letters at each inner node. On averaging the placements over the copies the common offsets have width $M^{-1}\sum G(B_r)$ by addition of support functions. Gain and dummy equality pay for all second letters. The geometric extraction, compactness and repetition give a finite list of contractions of a common power $\nu$, retaining the required geometric lower bound simultaneously over the family.

To bound their size without losing their span, let a node have at most $2^s$ letters. Independently on each letter take fair bits, $a_0=1,\ a_j=\xi_1\cdots\xi_j,\ a_{s+1}=0$. Masks $e_j=a_{j-1}-2a_j$ have values $0,\pm1$ and $\sum2^{j-1}e_j=1$. The sum of their expected Gram matrices has diagonal $2-2^{-s}$ and off-diagonal $4^{-s}$, hence norm at most two. Over $B$ nodes the norm bound is $2^B$. Some assignment therefore has sum of squared contraction norms at most $2^B$ times the original sum of squares and still recovers the geometric contraction over $\Q$. Exposing first letters in the translated order sums their conditional probabilities to one; dummy choices account for $R$. There are only polynomially many masks in $\nu$ at fixed grid. Tag the retained blocks, adding their squares. The rational recovery coefficients are never applied to a congruence.

In a power of this tagged array expand $T=Y_p+(T-Y_p)$, grouping counts at each translate before applying its contraction. Terms with too few $Y_p$'s carry $p^{b_p\lceil(1-\alpha)k\nu M\rceil}$; the other words lose at least $\alpha\eta-G\log4$ per original factor after the two sum bounds. For the arithmetic branch take $0<\varepsilon\le\gamma,\ 8\varepsilon\le\alpha\eta-G\log4$, $A_0=1+\sum\|y_i\|,\ C_1=q^2(1+\max\log|Z_i\times W_i|)$. Choose $C$ at $\kappa=\varepsilon/(C_1 A_0)$ first. Under a violation of (2) choose $m$ so $A+\frac12\log R+(C+1)C_1/(m+1)<(1-\alpha)\sum b_p\log p$. Then choose a common repetition so the tag count $J_0$ satisfies

$\log J_0\le\nu,\quad G_\partial\log J_0\le\varepsilon\nu M,\quad
(B\log2+\log J_0)/(2\nu M)\le C_1/(2(m+1)).$

Here $G_\partial$ is exterior width. The box is $N=C_1\nu M/(m+1)\ge1$; dilate into the disc by $((m+1)A_0)^{-1}$. In the original units survival gives $H(T)-2\varepsilon$, while the retained low-value terms give at most $H(T)-6\varepsilon$, contradicting Theorem 4.1 after its allowance. If every approximant is zero, use a nonzero divisible entry. This is an application of the translated-cube theorem, not an entrywise product formula for a tensor.
