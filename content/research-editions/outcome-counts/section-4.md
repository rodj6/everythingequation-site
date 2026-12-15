Three models share the same dimension data. Their different measurement requirements expose the information that the dimension count discards.
 The dimension bounds in [2] use a real subspace $\mathcal V$ of Hermitian matrices. In the present notation this is the span of
$\mathrm i(A_i B A_j^*-A_j B A_i^*)\qquad
 (0\le i<j\le s,\ B=B^*\in\C^{r\times r}).$
Indeed $\sqrt\sigma B\sqrt\sigma$ ranges over all Hermitian matrices, and reversing the order of a commutator does not change a span. Set $n=d^2-1-\dim_\R\mathcal V$. The proposed threshold in [2, Eq. (15)], for $d\ge4$, is
$n\ \ge\ \max_{\mu=1,\ldots,d-2}
 \{2\mu(d+\tfrac12-\mu)+d-2\}
 =d(d+1)/2+d-2 .$(4.1)
The maximum follows by testing the nearest integer to $(2d+1)/4$. A failure of the count could be attributed to directions never used by the statistical model. The following comparison removes this possibility.
Theorem 4.1 (Three models with identical dimension data)
 For each $r\ge6$, put $d=3r$, $s=2$, $m_\star=r(r+1)/2$. There are three models with any common prescribed positive support spectrum of rank $r$, $Q=I_2$, PCC, $k=d$ and $n=6r^2-1$. All satisfy (4.1).

(1) One has an attaining rank-one projective measurement.

(2) One requires precisely $m_\star>d$ outcomes, achieved with rank-one effects, and incurs positive infimal loss with any smaller budget.

(3) One has positive infimal loss even with unrestricted finite outcome count.

In all three, the vectors satisfying the rank-one hollowization equations span the physical space.

Proof
We construct positive definite block matrices before applying Lemma 3.2. For such matrices $A$ is square invertible. The map $C\mapsto ACA^*$ preserves linear independence. Before congruence the three upper off-diagonal blocks in the definition of $\mathcal V$ are independent copies of a real $r^2$-dimensional space. Hence $\dim\mathcal V=3r^2$. The margin in (4.1) is $1+3r(r-3)/2$. Product vectors with real first factor and nonzero first coordinate span the tensor space, so their inverse images under $A^*$ span $\HH$.
For the first model use $I_3\otimes I_r$. Take a real orthonormal basis of $\R^3$ in which every vector has nonzero first coordinate and tensor it with a support basis. This gives $d$ regular rank-one terms.
For the second, start with the full edge sum $H=\sum_e w_e w_e^*$ on $\C^3\otimes Y$ from Section 3, with $N=r+1$. We proved $H\notin\G_{m_\star-1}$, even allowing zero first coordinates. We perturb its $m_\star$ product vectors to span the entire tensor space. Index the vertices $2,\ldots,N$ cyclically, taking additions to $h$ within this cycle. For each such $h$, group the three edges
$\{1,h\},\qquad\{h+1,h+2\},\qquad\{h+1,h+3\}.$
All $3r$ edges are distinct, since cyclic distances one and two are distinct and neither is half the cycle length. The three coefficient triples $(1,c_e)$ in a group are independent. The last two share a root $t_{h+1}$ absent from the first. In this group replace $b_e$ by $b_e+\ep(e_h-e_1)$, keeping each $c_e$ fixed. The determinant of the selected $3r$ columns has nonzero leading coefficient since the $e_h-e_1$ form a basis of $Y$. Thus for all sufficiently small positive $\ep$ the sum of outer products is positive definite. Closedness of $\G_{m_\star-1}$ keeps it outside that set. The $m_\star$ displayed regular terms still suffice.
For the third, use just the edges incident with 1 or 2 to form $H_0$, and choose an omitted edge $e$. The matrix
$H_- = H_0-\eta w_e w_e^*$
is positive on $\ran H_0$ and zero on its orthogonal complement for small $\eta>0$, because $w_e\in\ran H_0$. Its range is the same as in Lemma 3.1. Any positive product decomposition could therefore use only the edge rays. Yet the $(i,j)$ entry of the zeroth block for $e=\{i,j\}$ is now positive, impossible for a nonnegative combination of those rays. Here operators on $Y$ are extended by zero on the constants. Thus $H_-\notin\G_\infty$. Adding a sufficiently small positive multiple of the full identity gives a positive definite matrix still outside that closed cone.
Lemma 3.2 preserves the three distinctions. Theorem 2.1 and (2.7) give the asserted losses, using closedness of $\G_\infty$ for the last one.

For instance, take $r=8$ and the same eight distinct positive probabilities in all three models. Each has $d=k=24$, $n=383$ and $Q=I_2$. In the first model a basis with 24 vectors suffices. In the second model even 35 outcomes leave a gap, while 36 suffice. In the third model no sequence of finite measurements closes the gap.
These models separate three questions. A collection of locally admissible rays can span. Positive multiples of their projectors may or may not sum to the identity. When they do, the shortest positive decomposition can still require more than a basis.
4.1 A sufficient condition in low rank
Proposition 4.2
 For two parameters and rank two, PCC is equivalent to vanishing infimal loss over rank-one projective measurements. If the augmented Gram matrix is positive definite, PCC also implies exact attainment by a finite POVM.

Proof
Necessity follows from the block symmetry of (2.4). Under PCC the $3$-by-$2$ bipartite Gram matrix equals its first partial transpose. The low-dimensional separability theorem [13] and the averaging argument in Section 2 give a real-first product decomposition. Take one nonzero product $z$ in this decomposition. With $G^+$ the Moore–Penrose inverse,
$G-\frac{zz^*}{z^*G^+z}$
is positive semidefinite of rank one less by congruence on the range, and still invariant under first transpose. Repeat until zero. This gives $k$ rank-one terms, enough for projective closure.
In the real space of block-symmetric Hermitian matrices the positive definite matrices are interior points of the positive cone. Here that cone equals $\G_\infty$ by the same separability argument. Regular products generate a dense convex subcone by perturbing zero first coordinates. Every interior point lies inside a small simplex in the cone and remains inside after sufficiently small perturbations of its vertices into the subcone. This proves exact finite attainment in the stated case.
