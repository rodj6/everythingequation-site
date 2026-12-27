We can now compare a carrier that survives an interruption with a record that changes of its own accord. In both cases the possible responses to a finite list of tests form a convex set. Its elementary responses depend on the apparatus. In particular, a delayed reading of a fixed sharp pointer can require more coherent levels than a measurement chosen by the receiver.

### 8.1 A common reconstruction principle

Record $m$ real linear statistics $b$, including the left sides of all calibration equations. Write $y$ for their prescribed values. Let $t$ be the unconditional probability of one further event at the same interface. Conditioning on an event whose probability depends on the model could destroy linearity.

For the controlled experiment take a finite menu of second commands with the ports of Section [6](/research/sounding-the-source/section-6). For the autonomous experiment use single readings of one fixed effect at finitely many integer multiples of a common delay. Assume a normal state and a normal step automorphism fixing the center of the tested algebra pointwise, as in Lemma [7.4](/research/sounding-the-source/section-7#lemma-7.4). In both experiments leave the number of classical labels unrestricted.

**Theorem 8.1 (Finite responses and sharp forecasts).**

At width at most $q$ use the following compact families of elementary choices $\lambda$.

1. For the cut use a pure state on $RC\otimes\mathbb{C}^{r}$ and one channel from $B\otimes\mathbb{C}^{r}$ to $O$ per command, $r\le q$. Count the independent real entries of the $R$ marginal among the $m$ statistics, with required average $I/2$.
2. For the autonomous experiment use a unit vector, a unitary step and a single effect on $\mathbb{C}^{r}$, $r\le q$. Restrict the effect to projections if sharpness is stipulated.

Write $b_{\lambda},t_{\lambda}$ for the elementary responses. In the first case evaluate testers by linear contraction even on terms that individually fail the marginal condition. The feasible values of $t$ are precisely those for which $(y,t)$ belongs to

$$
K_{q}=\operatorname{conv}\{(b_{\lambda},t_{\lambda})\}.
$$

At most $m+2$ terms suffice. The data are infeasible exactly when $a\cdot y>\max_{\lambda}a\cdot b_{\lambda}$ for some $a$. Otherwise the forecast is a closed interval with upper endpoint

$$
h_{q}(y)=\inf_{a\in\mathbb{R}^{m}}\biggl\{ a\cdot y+\max_{\lambda}(t_{\lambda}-a\cdot b_{\lambda})\biggr\} .\tag{8.1}
$$

Apply the same formula to $-t$ and change the sign of the result to obtain the lower endpoint.

*Proof.*

For the cut resolve the state after the first Bell input by sector and then into pure states, keeping the channels fixed. Conversely, tag each term with a classical flag. The resulting positive unit-trace operator $J$ has the required reference marginal and hence is a normalized channel matrix [[58](/research/sounding-the-source/references#ref-58)]. Explicitly, the encoder acts by $\rho\mapsto2\operatorname{tr}_{R}[(\rho^{\mathsf{T}}\otimes I)J]$. Reshaping the vectors of a rank-one decomposition gives a Kraus sum. The marginal ensures trace preservation. Decoding conditionally on the flag implements the list.

For autonomous readings apply Lemma [7.4](/research/sounding-the-source/section-7#lemma-7.4). Conversely, realize any finite list by a direct sum with the indicated weights. Each unitary step has a Hermitian logarithmic generator with dimensionless energies in $[0,2\pi)$, so the realization even admits continuous time with a lower energy bound. The resulting orbit algebra has width at most $q$. Each simple summand must act nontrivially on some original block and hence fits in that block. The continuous flow fixes its center.

Unit vectors, unitary matrices, effects, projections and normalized channel matrices of the indicated sizes range over compact sets. The response maps are continuous. Any list of more than $m+2$ points in $\mathbb{R}^{m+1}$ is affinely dependent. Vary the weights along a dependence until one vanishes and iterate. The hull is therefore compact as the image of a compact parameter space times a simplex. Arbitrary probability mixtures lie in the same hull by approximation.

If $y$ lies outside the projection of $K_{q}$ onto the first $m$ coordinates, the vector from the nearest point to $y$ strictly separates them. Otherwise the slice at $y$ is a nonempty compact interval. Each affine bound on the right of ([8.1](/research/sounding-the-source/section-8#eq-8.1)) dominates every feasible $t$. Conversely, let $h$ be the largest feasible value. Strictly separate $(y,h+\epsilon)$ from $K_{q}$ for $\epsilon>0$. The separating functional has positive last coefficient because $(y,h)$ belongs to the hull. Normalize it to $(-a,1)$ and let $\epsilon$ decrease to zero.

□

The first hull containing the calibrated data gives the least compatible width. An additional scalar is identified exactly when the two endpoints agree. The distinction is particularly clear in the relative interior of the full projection. There *every* elementary response can occur with positive weight. Extend the segment from its projected value through $y$ slightly within the projection and decompose the endpoint. On a supporting face every term of positive weight must saturate the supporting bound.

A related estimate concerns two classes of components with upper scores $b_{0}<b_{1}$. A measured score $s>b_{0}$ requires weight at least $(s-b_{0})/(b_{1}-b_{0})$ on the second class by averaging. The upper bounds must hold for each component before calibration by mixing.

### 8.2 A sharp pointer has a different cost

Use the trusted four-dimensional system $L$ and the two bases of Section [6](/research/sounding-the-source/section-6). Prepare a single joint state of $L$ and the target before choosing the setting. In each stationary sector read one sharp pointer, either immediately or after one step of the fixed free evolution. The result may be relabeled according to the setting and the sector flag. Independent randomization of these relabelings can be sampled in advance for both settings.

For each fixed relabeling, grouping the pointer projections in the two time frames gives two projection-valued measurements (PVMs). Both must belong to the tested algebra, with arbitrary multiplicities allowed in its representation. The distinction between PVMs and general positive operator-valued measurements (POVMs) concerns the effects pulled back to this algebra.

**Theorem 8.2 (Sharp-pointer tradeoff).**

For widths one through four put

$$
(c_{1},c_{2},c_{3},c_{4})=\Bigl( \tfrac{1}{2},\ \tfrac{1}{\sqrt{2}},\ \tfrac{5}{6},\ 1\Bigr) .
$$

For any $\alpha,\gamma\ge0$, the maximum of $\alpha p_{Z}+\gamma p_{X}$ at width at most $q$ is

$$
\dfrac{\alpha+\gamma+\sqrt{(\alpha-\gamma)^{2}+4\alpha\gamma c_{q}^{2}}}{2}.\tag{8.2}
$$

It is attained even with marginal $I/4$ on $L$. In particular, at $p_{Z}=1$ the largest possible $p_{X}$ is $c_{q}^{2}$.

*Proof.*

Use the matrix field of Definition [7.3](/research/sounding-the-source/section-7#definition-7.3), keeping $L$ as a tensor factor. On a block of size $r$ let $E_{i},F_{x}$ be the two PVMs and write the matching projections as

$$
A=\sum_{i}|i\rangle\langle i|\otimes E_{i},\qquad B=\sum_{x}|\widetilde{x}\rangle\langle\widetilde{x}|\otimes F_{x}.
$$

Since $\|AB\|_{\mathrm{F}}^{2}=\operatorname{tr}(AB)=\sum_{i,x}\operatorname{tr}(E_{i}F_{x})/4=r/4$, we have $\|AB\|\le\sqrt{r/4}$. At $r=3$ we can improve this bound. Each PVM has at most three nonzero projections. Pad each list of their labels to length three and denote the overlap matrix of the corresponding trusted vectors by $H$. It is obtained by deleting a row and column of the normalized Walsh matrix. Thus $HH^{*}=I-aa^{*}$ where each $|a_{i}|=1/2$, and similarly for $H^{*}H$. The positive square root $I-\tfrac{2}{3}aa^{*}$ has constant diagonal $5/6$. Split the singular values equally between the two singular-vector matrices to factor $H_{ix}=\langle u_{i},v_{x}\rangle$. All six squared norms are $5/6$.

Unit vectors in the two matching ranges have the forms $\sum_{i}|i\rangle\otimes a_{i}'$ and $\sum_{x}|\widetilde{x}\rangle\otimes b_{x}'$, with mutually orthogonal memory vectors on each side. Their inner product equals that of $\sum_{i}u_{i}\otimes a_{i}'$ and $\sum_{x}v_{x}\otimes b_{x}'$, each of norm

$$
\sqrt{5/6}.\text{ Hence }\|AB\|\le5/6.
$$

The map $\xi\mapsto(\sqrt{\alpha}A\xi,\sqrt{\gamma}B\xi)$ has squared norm $\|\alpha A+\gamma B\|$. Multiply it by its adjoint in the other order. On the two ranges the diagonal blocks are scalar and the off-diagonal block has norm at most $\sqrt{\alpha\gamma}c_{q}$. A two-by-two eigenvalue calculation gives ([8.2](/research/sounding-the-source/section-8#eq-8.2)). The algebra norm is the essential supremum of the block norms, so the inequality holds in every state and survives randomized relabeling. For $p_{Z}=1$ put $\gamma=1$, subtract $\alpha$ and let $\alpha$ tend to infinity.

For attainment in dimension three write $H=W|H|$ with $W$ real orthogonal. Take two orthonormal memory bases $e_{i},f_{x}$ with $\langle e_{i},f_{x}\rangle=W_{ix}$ and form

$$
u=3^{-1/2}\sum_{i}|i\rangle\otimes e_{i},\qquad z=3^{-1/2}\sum_{x}|\widetilde{x}\rangle\otimes f_{x}.
$$

The diagonal entries of $HW^{*}$ and $W^{*}H$ give $Az=c_{3}u$ and $Bu=c_{3}z$. In dimensions one and two use the lists in the proof of Theorem [6.7](/research/sounding-the-source/section-6#theorem-6.7), and in dimension four use the full Walsh transition. On the span of $u,z$ the matching projections act as ray projections of overlap $c_{q}$. A top eigenvector of their weighted sum attains ([8.2](/research/sounding-the-source/section-8#eq-8.2)). At width four take the common ray. The state $u$ attains the endpoint with $p_{Z}=1$.

Order the two memory bases and choose a unitary step whose adjoint takes the first basis to the second. The second PVM is then the free translate of the first, up to the indicated relabelings. Randomize the trusted factor and store the label permutations as in Theorem [6.7](/research/sounding-the-source/section-6#theorem-6.7). This gives marginal $I/4$ without intervention during the wait. The stationary flag may be included in the pointer. The construction uses only finite direct sums.

□

**Corollary 8.3 (A separation invisible to the balanced optimum).**

For $G(v)$ the largest reproducible $v$ at each width is

| $q$ | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| *sharp delayed pointer* | 0 | $1/3$ | $16/27$ | 1 |
| *arbitrary receiver* | 0 | $1/3$ | $2/3$ | 1 |

These thresholds apply to the two scores and also to the full process when the receiver may use the classical guess to choose a Bell correction. In the pointer model only the stipulated reading and relabeling may supply the guess. Supply $B$ after the delay or isolate it until the correction. At every width the two receivers have the same optimal balanced score.

*Proof.*

The target requires $p_{Z}=1$, $p_{X}=(1+3v)/4$. For the pointer use Theorem [8.2](/research/sounding-the-source/section-8#theorem-8.2). Its randomized optimizers have the full symmetric joint tables ([6.12](/research/sounding-the-source/section-6#eq-6.12)). In the $Z$ basis, certainty forces each conditional $L$ state to be the corresponding ray. In the $X$ basis, label translations on $L$ act by diagonal signs, removing all off-diagonal entries of each conditional state. Bell corrections therefore give both Choi matrices ([6.5](/research/sounding-the-source/section-6#eq-6.5)) and ([6.7](/research/sounding-the-source/section-6#eq-6.7)). Mixing with an independent uniform second guess lowers $v$ to any intermediate value.

For general receivers Proposition [6.5](/research/sounding-the-source/section-6#proposition-6.5) gives $p_{X}\le q/4$. The subset construction in Corollary [6.4](/research/sounding-the-source/section-6#corollary-6.4) attains this for the whole process. At equal weights ([8.2](/research/sounding-the-source/section-8#eq-8.2)) gives precisely the balanced optima of Theorem [6.7](/research/sounding-the-source/section-6#theorem-6.7).

□

Figure [3](/research/sounding-the-source/section-8#figure-3) illustrates the separation at $v=5/8$. The sharp pointer requires four levels, while three suffice with arbitrary decoding. Failure of the pointer model can therefore diagnose the measurement assumption itself. A fixed unsharp terminal instrument can have four nonzero effects on three levels. A larger apparatus can also implement a POVM by a sharp measurement on an extension [[59](/research/sounding-the-source/references#ref-59)]. The width of that extension can exceed the width before coupling.

### 8.3 A consequence for measurement compression

An average of two observed probabilities gives an exact threshold for simulating a pair of measurements on *every* input. Use the measurement simulability model of Ioannou et al. [[29](/research/sounding-the-source/references#ref-29)]. Before the measurement choice apply a single channel retaining only a classical flag and a register of dimension at most $q$ per flag. After the choice measure this memory to produce the label. The two target measurements have effects

$$
D_{i}^{b}(\eta)=\eta Q_{i}^{b}+(1-\eta)I/4,\qquad 0\le\eta\le1,
$$

where $Q_{i}^{b}$ are the label and Walsh projections on four dimensions.

![The best balanced score rises from 3/4 to 1 as coherent width grows from one to four. With width three and a perfect Z score, visibility reaches 2/3 for a general receiver and 16/27 for a sharp pointer.](/publications/research-editions/sounding-the-source/figure-3.svg)

**Figure 3.** Optimal balanced scores for both receivers (left, baseline $0.70$) and attainable visibilities at a perfect first score (right). At $v=5/8$ an unrestricted receiver succeeds at width three, whereas a sharp pointer requires width four.

**Corollary 8.4 (Common white noise).**

The largest simulable common visibility in this model at $q=1,2,3,4$ is, respectively,

$$
2/3,\qquad (1+\sqrt{2})/3,\qquad 8/9,\qquad 1.
$$

The same values hold if decoding is restricted to the delayed sharp pointers of Theorem [8.2](/research/sounding-the-source/section-8#theorem-8.2).

*Proof.*

Feed one half of $\Phi_{4}$ to the compression channel. The other half is the trusted system. Expanding the entangled vector gives the required subnormalized conditional reference states $D_{i}^{b}(\eta)^{\mathsf{T}}/4$. Each score is therefore $(1+3\eta)/4$. Theorem [6.7](/research/sounding-the-source/section-6#theorem-6.7) bounds their mean.

Conversely take the balanced sharp-pointer maximizer with the stored symmetries of Theorem [8.2](/research/sounding-the-source/section-8#theorem-8.2). Its reference marginal is $I/4$, so the joint state defines a channel on the other half of $\Phi_{4}$. For *each* guess the signs diagonal in the corresponding basis remove off-diagonal entries of the conditional reference state. The stabilizer of that label permutes the other three transitively. The guess is uniform, so the conditional matrices are exactly $D_{i}^{b}(\eta)^{\mathsf{T}}/4$ at $\eta=(4m_{q}-1)/3$, where $m_{q}$ is the optimal balanced score. Matrix equality fixes the effect on every input. Mixing with a uniform output gives the rest of the interval.

□

At width one this is the familiar joint-measurability problem for two mutually unbiased bases [[60](/research/sounding-the-source/references#ref-60)]. The width-two construction uses the specified pair. In Corollary [8.3](/research/sounding-the-source/section-8#corollary-8.3) only the second measurement carries noise. Interchanging these two noise conventions changes the inference from a given visibility.

### 8.4 Deleting one level for arbitrary unbiased bases

A pair of mutually unbiased bases need not admit the permutations used in Corollary [8.4](/research/sounding-the-source/section-8#corollary-8.4). At width $D-1$ we can instead average over the two labels omitted from the decoder. We use the correspondence between assemblages of conditional states and measurement simulation [[61](/research/sounding-the-source/references#ref-61), Theorem 2], with a sharp pointer imposed on the decoder.

**Theorem 8.5 (One omitted level).**

Let $D\ge2$ and take any two mutually unbiased bases of $\mathbb{C}^{D}$. Allow width at most $D-1$. Put

$$
t=\sqrt{D},\qquad k=1-\dfrac{1}{t(t+1)}.
$$

For a delayed sharp pointer the optimal weighted score is ([8.2](/research/sounding-the-source/section-8#eq-8.2)) with $c_{q}=k$. For each nonnegative weighting there is an optimizer with marginal $I/D$ and white noise in each basis, possibly at different visibilities. In particular the largest simulable common visibility for the pointer is

$$
\eta_{*}=1-\dfrac{\sqrt{D}}{2(D-1)(\sqrt{D}+1)}.
$$

This value is optimal even among arbitrary receivers for $D=4$. If the first basis must be reproduced exactly, the sharp pointer and general receiver have respective optimal second scores $k^{2}$ and $(D-1)/D$. Both are attainable with white noise in the second basis. They differ for every $D>2$.

*Proof.*

Write $H_{ij}=\langle i|x_{j}\rangle$ for the transition matrix of the trusted bases. As in Theorem [8.2](/research/sounding-the-source/section-8#theorem-8.2), pad the two lists of labels with nonzero projections in each block to length $D-1$. For omitted indices $l,m$ the remaining matrix $H_{0}$ has $H_{0}H_{0}^{*}=I-ww^{*}$, with $w$ the restricted column $m$. Since $\|w\|^{2}=1-1/D$, the positive square root is $I-tww^{*}/(t+1)$. Its diagonal is constant at $k$, as is that of the right modulus. The same factorization and Cauchy–Schwarz argument therefore give $\|AB\|\le k$ for the two matching projections. This proves the weighted bound.

Let $Q$ be the unitary polar factor of $H_{0}$. By inversion of the left modulus and row orthogonality,

$$
Q_{ij}=H_{ij}-\dfrac{D}{t+1}H_{im}\overline{H_{lm}}H_{lj}\qquad (i\neq l,\ j\neq m).
$$

Take memory bases $e_{i},f_{j}$ with $\langle e_{i},f_{j}\rangle=\overline{Q_{ij}}$ and form

$$
u=\dfrac{\sum\nolimits_{i\neq l}|i\rangle\otimes e_{i}}{\sqrt{D-1}},\qquad z=\dfrac{\sum\nolimits_{j\neq m}|x_{j}\rangle\otimes f_{j}}{\sqrt{D-1}}.
$$

The row and column sums of $H_{ij}\overline{Q_{ij}}$ are $k$, by the diagonal entries of $H_{0}Q^{*}$ and $Q^{*}H_{0}$. Thus $Az=ku$ and $Bu=kz$. The restriction to their span again gives a normalized optimizer $au+bz$ with $a,b\ge0$. Its coefficients can be chosen using only $k$ and the weights. The scores are $(a+bk)^{2},(b+ak)^{2}$. For equal weights they both equal $(1+k)/2$, while $u$ gives scores $1,k^{2}$. As in Theorem [8.2](/research/sounding-the-source/section-8#theorem-8.2), a single unitary step relates the two ordered memory bases.

Store a uniform pair $(l,m)$ as a classical flag. For a first-basis guess $i\neq l$, the unnormalized conditional reference vector times $\sqrt{D-1}$ is $a|i\rangle+b\sum_{j\neq m}\overline{Q_{ij}}|x_{j}\rangle$. Its $i$ coordinate is $a+bk$. Substitution of the formula for $Q$ and row orthogonality of $H$ give the following coordinate at $r\neq i$,

$$
-\dfrac{bt}{t+1}\overline{H_{im}}H_{rm}(1+t\mathbf{1}_{\{r=l\}}).
$$

Averaging the outer product over $m$ removes all off-diagonal entries by row orthogonality and $|H_{im}|^{2}=1/D$. Averaging over $l\neq i$ then equalizes the wrong diagonal entries by flatness. The vector before scaling has squared norm $1/(D-1)$, and the missing case $l=i$ contributes zero. Each guess thus has probability $1/D$. Interchanging the bases replaces $H,Q$ by $H^{*},Q^{*}$ and exchanges $a,b$, giving the same conclusion there. The reference marginal is consequently $I/D$.

Taking the conjugates of the desired bases on the reference accounts for the transpose in Corollary [8.4](/research/sounding-the-source/section-8#corollary-8.4). The conversion from score $p$ to visibility is $(Dp-1)/(D-1)$. Equal scores at the balanced maximum therefore give $\eta_{*}$. For $D=4$ the upper bound in Lemma [A.1](/research/sounding-the-source/appendix-a#lemma-A.1) applies also to complex $H$. Its argument through ([A.6](/research/sounding-the-source/appendix-a#eq-A.6)) uses only unitarity and constant entry modulus. In particular the within-list and cross-list squared inner products in the polar estimate are unchanged. This proves optimality for general receivers in that case.

Finally, at first score one the general receiver bound follows from $\operatorname{tr}(A_{Z}A_{X})=r/D$ in the proof of ([6.9](/research/sounding-the-source/section-6#eq-6.9)), valid for every unbiased pair. To attain it, specialize the subset construction of [[29](/research/sounding-the-source/references#ref-29), Eqs. (3)–(6)]. Use the compression instrument with one Kraus operator $(I-|l\rangle\langle l|)/\sqrt{D-1}$ per flag $l$, identifying its range with $\mathbb{C}^{D-1}$. Measure the compressions of the desired projectors there. Summing over $l$ preserves the first basis and multiplies off-diagonal entries in that basis by $(D-2)/(D-1)$. The second basis has constant diagonal, giving the stated score. Subtraction gives $(D-1)/D-k^{2}=(D-2)/(D(t+1)^{2})$.

□

**Proposition 8.6 (A qutrit and a two-level receiver).**

For $D=3$ the common visibility in Theorem [8.5](/research/sounding-the-source/section-8#theorem-8.5) is optimal even with unrestricted receiver POVMs. For any two mutually unbiased bases and Schmidt number at most two, the largest balanced score is $(3+1/\sqrt{3})/4$.

*Proof.*

Theorem [8.5](/research/sounding-the-source/section-8#theorem-8.5) gives attainment. Put $k=(1+1/\sqrt{3})/2$. To bound the sum of the two scores by $1+k$, repeat the initial Gram matrix argument of Lemma [A.1](/research/sounding-the-source/appendix-a#lemma-A.1) with two rows, three labels and $|H_{ij}|=1/\sqrt{3}$. Rank one already gives a stricter bound by ([6.9](/research/sounding-the-source/section-6#eq-6.9)). At rank two the same optimality argument gives effects $e_{i}e_{i}^{*},f_{j}f_{j}^{*}$, possibly zero, with orthonormal rows in each frame. A violation requires unit vectors $x,y\in\mathbb{C}^{3}$ satisfying

$$
K>\sqrt{(k+g_{x})(k+g_{y})},\qquad K=\left\vert \sum_{ij}\bar{x}_{i}y_{j}H_{ij}e_{i}^{*}f_{j}\right\vert ,\qquad g_{x}=\sum_{i}|x_{i}|^{2}(1-\|e_{i}\|^{2}),
$$

with $g_{y}$ defined using $f_{j}$. As before, $K$ is at most the sum of the two largest singular values of $W= \operatorname{diag}(\bar{x})H\operatorname{diag}(y)$. Since $\|W\|_{\mathrm{F}}^{2}=1/3$, each loss is less than $2/(3k)-k<0.06$. Concavity in the smaller loss, with $1/(1+\sqrt{1+0.06/k})>0.49$, gives $K>k+0.49(g_{x}+g_{y})$.

On either side let $p\le r$ be the two smallest squared coefficient moduli, $s=p+r$ and $t$ the squared frame column norm at $p$. As the column deficits sum to one, $g\ge p+(r-p)t$. If $s\le1/2$, the largest squared singular value of $W$ is at least $(1-s)/3$ by the largest row or column. Distributing the remaining squared mass to the second singular value gives

$$
k+0.49g<K\le\dfrac{\sqrt{1-s}+\sqrt{s}}{\sqrt{3}}\le k+\dfrac{1-1/\sqrt{3}}{\sqrt{3}}(s-1/4),
$$

where the last inequality uses the tangent at $1/4$. Its slope is less than $0.245$, so $s-1/4>2g\ge2p$, giving $r-p>1/4$. If $s>1/2$ the same conclusion follows from $p\le g<0.06$.

Delete a smallest coefficient on each side. The retained sum has modulus at most $k\sqrt{(1-p_{x})(1-p_{y})}$. Indeed, in the polar factorization of Theorem [8.5](/research/sounding-the-source/section-8#theorem-8.5) the vectors with $H_{ij}=\langle u_{i},v_{j}\rangle$ have squared norms $k$. The retained sum is the inner product of

$$
\sum_{i}x_{i}e_{i}\otimes u_{i},\qquad \sum_{j}y_{j}f_{j}\otimes v_{j}
$$

over the retained indices. The first vector is obtained by applying the contraction $[e_{i}]$ on the first factor of $\sum_{i}x_{i}|i\rangle\otimes u_{i}$. Its norm is thus at most $\sqrt{k(1-p_{x})}$, and similarly for the second. The omitted row and the omitted column on the remaining rows each contribute at most $\sqrt{pt/3}$, using the opposite frame contraction. But

$$
\sqrt{pt/3}\le(k/2+0.49)p+(0.49/4)t\le kp/2+0.49g
$$

by the arithmetic–geometric mean inequality, since $0.49(k/2+0.49)>1/3$. Summing and bounding the geometric mean by the arithmetic mean contradicts the strict lower bound on $K$.

□

These visibilities can be compared with earlier numerical bounds. For two bases in dimension four, the semidefinite relaxations of D’Alessandro, Roch i Carceller and Tavakoli [[62](/research/sounding-the-source/references#ref-62), preprint, Fig. 2] give upper estimates $0.8091$ and $0.9057$ at Schmidt numbers at most two and three, respectively. D’Alessandro, Tavakoli and Designolle [[63](/research/sounding-the-source/references#ref-63), Eq. (37) and Fig. 2] report numerical lower estimates $0.8047$ and $0.8889$ for the corresponding two-setting steering correlations. These correlations also include cross-basis probabilities, which are uniform by mutual unbiasedness.

For the label and Walsh bases our score bound and explicit conditional matrices give matching analytic bounds, even for simulation on every input. At width three the conclusion holds for every mutually unbiased pair in dimension four. In dimension three at width two the same figures give upper and lower estimates $0.8416$ and $0.8415$. Proposition [8.6](/research/sounding-the-source/section-8#proposition-8.6) gives $1-\sqrt{3}/[4(\sqrt{3}+1)]$ exactly.

### 8.5 Identifying a matrix summand

An isometry extracts a logical register. When the guessed effects themselves belong to the algebra of interest, the matches also locate a matrix algebra there. This requires neither a dimension bound nor a choice of finite decomposition.

**Theorem 8.7 (Location of exact matches).**

Let a normal state $\varphi$ on $M_{D}(\mathbb{C})\bar{\otimes}S$ give probability one of matching each of two mutually unbiased rank-one reference PVMs $Q_{i}^{b}$ to target POVMs $B_{i}^{b}\in S$. Let $\omega$ be its target marginal, $e$ the support of $\omega$, and $H=W^{*}(B_{i}^{b})$. Then $e$ commutes with $H$ and the compressed guesses are the images of the reference tests under a unital injective $*$-antihomomorphism into $eSe$. Moreover,

$$
Hz\simeq M_{D}(\mathbb{C}),\qquad \omega(z)=1
$$

for a projection $z$ central in $H$. The reference marginal is tracial.

*Proof.*

Work in the cyclic representation of the state with vector $\xi$ and suppress tensor identities. For a matched pair $Q,B$ the positive operators $Q(1-B)$ and $(1-Q)B$ have zero expectation by summing the mismatches. Their sum dominates $(Q-B)^{2}$, since $B-B^{2}\ge0$. Thus $Q\xi=B\xi$. Commuting $Q$ through any target $X$ gives $\omega(BX)=\omega(XB)$. In particular, $\omega(B(1-e)B)=\omega((1-e)B^{2})=0$. Faithfulness on $eSe$ then gives $(1-e)Be=0$. Taking adjoints proves commutation with $e$.

The same transfer on the reference side shows that each $Q$ commutes with the marginal density matrix. These projections generate the full matrix algebra, since for any fixed $k$ the products $Q_{i}^{0}Q_{k}^{1}Q_{j}^{0}$ are nonzero multiples of all the matrix units in the first basis. Hence the marginal is tracial.

Map a word in the $Q$’s to the reversed word in the corresponding $eBe$’s, with unit $e$, and extend complex linearly. Since $e\xi=\xi$, repeated transfer across the two factors shows that the image and the original word agree on $\xi$. Every zero relation therefore maps to an element of $eSe$ annihilating $\xi$, which is zero by faithfulness. This defines the claimed antihomomorphism. It is injective by simplicity. Composing with transpose gives matrix units in the usual order.

Compression $a\mapsto ae$ on $H$ is a normal homomorphism. Its image is the matrix algebra just obtained, by generation and finite dimensionality. Its kernel is a weakly closed ideal. The supremum of the support projections of positive elements of the ideal belongs to it by spectral approximation and increasing finite joins. Unitary conjugation preserves this supremum, making it central. It is the unit of the ideal. Calling it $1-z$ gives $Hz\simeq M_{D}(\mathbb{C})$ and $\omega(z)=1$ since $(1-z)e=0$.

□

The projection $z$ need only be central in $H$. To apply the result to $S(F)$ one must locate both tests there on one common state. If the preparation varies with the experiment, the common-state hypothesis fails. If the effects refer to the controller together with the sample, the conclusion concerns their joint algebra.
