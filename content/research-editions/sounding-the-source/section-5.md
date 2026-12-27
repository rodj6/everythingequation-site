The translates of a record generate an algebra under multiplication. The probabilities available to an observer determine a linear functional on a space of effects. To find that space we must account for the disturbance caused by each reading.

### 5.1 The observable subspace

In finite dimension allow all nonnegative waiting times, including the time before the first reading, and retain the outcomes of ideal Lüders measurements. Let the record projections $P_{a}$ sum to $I$, put $F=\operatorname{span}\{P_{a}\}$ and define

$$
V_{0}=\mathbb{C}I,\qquad V_{n+1}=V_{n}+\operatorname{span}_{a,t\ge0,X\in V_{n}}\{\alpha_{t}(P_{a}XP_{a})\}.\tag{5.1}
$$

Here $a$ ranges over the outcome labels and $n$ counts readings, including the last. Write $S=S(F)$ and $V_{\infty}=\bigcup_{n}V_{n}$.

**Theorem 5.1 (Generation and observation).**

The space $V_{n}$ is the span of the effects of all histories of at most $n$ readings, including histories with feedback. The sequence stabilizes by depth $\dim_{\mathbb{C}}S-1$. For every $n\ge1$,

$$
V_{n}\subseteq S,\qquad V_{n}''=S.
$$

Two states on $S$ are indistinguishable at depth $n$ precisely when they are positive normalized extensions of the same functional on $V_{n}$. Thus the histories distinguish all states on $S$ exactly when $V_{n}=S$. Over all depths, the invisible state differences span the largest real subspace of traceless Hermitian matrices in $S$ invariant under the Hilbert–Schmidt adjoints of the maps in ([5.1](/research/sounding-the-source/section-5#eq-5.1)).

*Proof.*

On any branch, adding a first reading with outcome $a$ after a wait $t$ replaces the subsequent effect $X$ by $\alpha_{t}(P_{a}XP_{a})$. Along that branch a feedback rule specifies a list of times that could equally be fixed in advance for that event. Coarse reports and randomization only sum or average effects. This proves the recursion. All effects belong to $S$. The single readings already generate $S$ as an algebra, since frequency separation recovers the translates at negative times as well. Equality at successive stages propagates, and each strict inclusion increases the dimension by at least one from $\dim V_{0}=1$. This proves the depth bound.

Equality of all observed probabilities is equality of restrictions. Use the ambient trace on $S$. If $V_{n}$ is proper, its orthogonal complement in $S$ contains a nonzero Hermitian matrix, since $V_{n}$ is self-adjoint. That matrix is traceless because $I\in V_{n}$. Perturbing $I/d$ by small multiples of opposite signs produces two states with the same restriction. Thus the invisible differences span the Hermitian part of the orthogonal complement. At stabilization this complement is invariant under each adjoint. Conversely, any traceless Hermitian subspace invariant under the adjoints annihilates all successive images of $I$ by duality.

□

Calibrated effects therefore determine the concrete algebra $S$. Probabilities from a single preparation need not determine the effects themselves. If $S$ is proper, full recovery on $S$ still leaves ambient state differences orthogonal to $S$ unresolved. The same orthogonality argument shows that the expectation of a specified observable, such as a known Hamiltonian, can be inferred for every state exactly when the observable lies in the available span.

For a binary record, frequency separation gives an exact test even with degenerate energies. Let $\Pi_{\omega}$ retain the entries with gap $\omega$ in an energy basis. In the next display subscripts $\omega,\nu$ denote gap components, so that $P_{\omega}=\Pi_{\omega}P$. At depth two, $\Pi_{\omega}V_{2}$ is the span of

$$
\Pi_{\omega}I,\quad P_{\omega},\quad \Pi_{\omega}(PP_{\nu}P),\quad \Pi_{\omega}(QP_{\nu}Q)\qquad (\nu\text{ any gap}).
$$

For last answers with singles available, replace the last two families by their sum at each $\nu$. These tests follow by separate interpolation in the first time $t$ and delay $s$. At each further step project both compressions of a basis of $V_{n}$ onto the gap spaces.

Each $V_{n}$ is invariant under all translations $\alpha_{t}$ by frequency separation in ([5.1](/research/sounding-the-source/section-5#eq-5.1)). For fixed $t$, as $X$ ranges over $V_{n}$ so does $\alpha_{t}(X)$. Hence the recursion can equally use $P_{t}XP_{t}$ and $Q_{t}XQ_{t}$ at independently chosen absolute times, with $Q_{t}=I-P_{t}$. This is an identity of spans and requires no backward evolution. If $P$ has rank one and the evolution is known, retaining only the last answer of each sequence gives the same span at every depth, provided shorter sequences are available. Indeed, at the inductive step $P_{t}XP_{t}$ is a known multiple of $P_{t}$ and can be subtracted from the sum of the two compressions.

At a fixed depth one can test a proposed number of settings and delays by a finite calculation. Enumerate the possible patterns of shared delays and branches. For each pattern form a matrix of vectorized effects, including $I$, and expand its minors of the required size as exponential polynomials in the free times. Group equal frequency vectors before testing the coefficients. A minor that is not identically zero is nonzero on a dense open set of positive times with a null exceptional set, by real analyticity. Thus exact comparison of frequencies and coefficients decides feasibility, although the calculation can be expensive. Whenever full recovery is possible at that depth, selecting a basis modulo $I$ requires at most $d^{2}-1$ settings.

**Example 5.2 (When forgetting loses information).**

For higher rank the intermediate answers can carry information that no sequence of final answers recovers. Consider

$$
H=\operatorname{diag}(1,4,-1,-4),\qquad R=5P=\begin{pmatrix} 3 & -1 & -1 & 2 \\ -1 & 2 & 2 & 1 \\ -1 & 2 & 2 & 1 \\ 2 & 1 & 1 & 3 \end{pmatrix},\qquad T=5I-R.
$$

Here $R^{2}=5R$ and $\operatorname{tr}R=10$, so $P$ is a rank-two projection. Despite the repeated gaps, the joint laws of pairs determine every state. To apply the frequency test, put $R_{h}=\Pi_{h}R$. For each $\omega$, restrict each listed matrix to its gap-$\omega$ entries in row-major order and use these entries as one row. The last column gives the determinant of the resulting array.

| $\omega$ | matrices | det |
| --- | --- | --- |
| 0 | $I,\ R,\ RR_{-8}R,\ TR_{-8}T$ | 25 |
| 2 | $R$ | $-1$ |
| 3 | $R,\ RR_{-5}R$ | $-10$ |
| 5 | $R,\ RR_{-3}R$ | 10 |
| 8 | $R$ | 1 |

Negative gaps follow by adjunction.

Now discard all intermediate answers and choose the times independently of those answers. On two blocks of dimension two, the antiunitary $J(x,y)=(\bar{y},-\bar{x})$ sends $H$ to $-H$ and $P$ to $I-P$ by conjugation. Because $J$ also reverses the sign of $i$, it commutes with $e^{itH}$ and exchanges the projections at every time. Each discarded reading therefore acts by a unital map commuting with conjugation by $J$. Pulling back the final yes effect through any number of such readings gives an effect $E$ with $JEJ^{-1}=I-E$. For $\Delta=\operatorname{diag}(1,-1,1,-1)$ we have $J\Delta J^{-1}=\Delta$, so

$$
\overline{\operatorname{tr}(\Delta E)}=\operatorname{tr}(\Delta(I-E))=-\operatorname{tr}(\Delta E).
$$

The trace is real, hence zero.

Exactly five independent real directions remain invisible. The Hermitian matrices fixed by conjugation by $J$ have block form $\bigl( \begin{smallmatrix} A & B \\ B^{*} & \bar{A} \end{smallmatrix}\bigr)$ with $A=A^{*}$ and $B^{T}=-B$, giving six real parameters. The same trace argument applies to their five-dimensional traceless subspace. Conversely, the nine frequency components of $R$ together with $I$ are independent. The zero-frequency part of $RR_{-8}R+TR_{-8}T$ has diagonal $(-4,-1,4,1)$, independent of $I$ and $\operatorname{diag}R$. Thus the last answers already attain the maximum dimension $16-5=11$ at depth two.

### 5.2 Distance in the support graph

Suppose the spectrum is simple and all nonzero ordered gaps are distinct. Join energy indices $i\neq j$ by an edge when $P_{ij}\neq0$. Assume this graph is connected and $d\ge2$. Call a bipartite graph *balanced for* $P$ if every $P_{ii}=1/2$. In the bipartite case let $Z$ have diagonal entries $+1,-1$ on the two parts.

**Theorem 5.3 (Distance and depth).**

Under these hypotheses $S=M_{d}(\mathbb{C})$. For $n\ge2$ the off-diagonal part of $V_{n}$ is spanned by the units $e_{ij}$ with $i\neq j$ at graph distance at most $2n-1$. The diagonal part is full except when the graph is bipartite and balanced for $P$. In that case it is the hyperplane orthogonal to $Z$, which remains invisible at every depth. For $d\ge3$ outside this exception the minimum sufficient depth is

$$
\max\{2,\lceil(\operatorname{diam}+1)/2\rceil\}.
$$

Disconnected support prevents ambient tomography. In dimension two with connected support, singles suffice off the equator $P_{11}=P_{22}=1/2$. On the equator the exception applies.

*Proof.*

Frequency separation puts each oriented edge unit in $V_{1}$, so multiplication along paths gives all matrix units in $S$. For a disconnected graph every component reduces every effect. A branch effect at depth $n$ is a product of at most $2n-1$ factors supported on the edges and the diagonal. This gives the distance bound.

Conversely, take a shortest path of length at most $2n-1$. Length one is covered by $V_{1}$. On a path $i,j,k$ of length two, $Pe_{ij}+e_{ij}P$ has $(i,k)$ entry $P_{jk}\neq0$. Equation ([4.2](/research/sounding-the-source/section-4#eq-4.2)) gives this anticommutator at depth two and the gap isolates the entry. On a shortest path of length at least three, remove the two endpoints. The remaining path has positive length at most $2(n-1)-1$. By induction its endpoint unit $e_{ij}$ belongs to $V_{n-1}$. The compression $Pe_{ij}P$ has a nonzero entry between the original endpoints, again isolated by its gap.

At depth two, ([4.2](/research/sounding-the-source/section-4#eq-4.2)) gives $Pe_{ij}+e_{ij}P$ on each edge, with diagonal $P_{ji}(e_{ii}+e_{jj})$. An orthogonal diagonal must therefore take opposite values across each edge. Connectivity leaves only multiples of $Z$ in the bipartite case and forces zero if there is an odd cycle.

In the bipartite case the edge entries of $P^{2}=P$ give $P_{ii}+P_{jj}=1$, so the two parts have constant diagonals $a,1-a$, with $0<a<1$ by connectivity. The cross block $C$ satisfies $CC^{*}=a(1-a)I$ and $C^{*}C=a(1-a)I$ on the respective parts, so the parts have equal size. The diagonal of $P$ resolves the remaining ambiguity unless $a=1/2$. In that case $2P_{t}-I$ anticommutes with $Z$. Thus $A_{t}ZA_{t}=0$ for either outcome $A_{t}=P_{t},Q_{t}$, and $\operatorname{tr}(ZA_{t}XA_{t})=0$ for every $X$. Since $\operatorname{tr}Z=0$, the direction $Z$ is invisible at every depth. The passive dimension bound rules out depth one for $d\ge3$. In dimension two the singles already give both diagonal directions exactly when the diagonal of $P$ is nonconstant.

□

The required depth can be arbitrarily large. On $2m$ vertices take a projection with diagonal blocks $aI,(1-a)I$, where $0<a<1$ and $a\neq1/2$, and cross block $\sqrt{a(1-a)}U$. Form $U$ by plane rotations through $\pi/4$ first on the disjoint pairs $(1,2),(3,4),\ldots$ and then on $(2,3),(4,5),\ldots$, fixing unused indices. Each entry on the main diagonal or either adjacent diagonal of $U$ has a unique nonzero intermediate term, and the bandwidth is at most two. Thus the graph is connected. Numbering each part from 1 to $m$, every step changes the index by at most two. The diameter is at least $(m-1)/2$. Energies $2^{j}$ have distinct ordered gaps, since the largest power of two dividing a difference determines the smaller index. At $a=1/2$ the same graph still generates all matrices and the population difference between the two parts remains invisible.

### 5.3 One ray with arbitrary energy gaps

For a rank-one question the relevant symmetry is a property of the weighted energy spectrum. In finite dimension let $P=|v\rangle\langle v|$ for a unit vector $v$. Put $v_{t}=e^{itH}v$ and write

$$
K=\operatorname{span}\{v_{t}:t\in\mathbb{R}\},\qquad f(t)=\langle v,v_{t}\rangle=\int e^{itx}d\mu(x),\qquad \mu=\sum_{\lambda}\|\mathbf{1}_{\{\lambda\}}(H)v\|^{2}\delta_{\lambda}.
$$

Call $\mu$ symmetric if reflection about some point preserves this measure, including the masses. The center must be its mean. The vector $v$ is cyclic when $K$ is the whole space.

**Theorem 5.4 (Three readings and reflection).**

The source is the full matrix algebra on $K$, with a separate scalar summand on $K^{\perp}$ if that space is nonzero. Without any condition on the gaps, the observable spaces satisfy the following alternatives.

1. If $\mu$ is asymmetric, $V_{3}=S$.
2. If $\mu$ is symmetric, subtracting its mean from $H$ makes all orbit vectors real in a suitable orthonormal basis of $K$. In that basis the Hermitian part of $V_{2}$ on $K$ is the space of real symmetric matrices and remains so at every greater depth. The invisible Hermitian directions on $K$ are precisely the purely imaginary skew-symmetric matrices.

In both cases the weight on $K^{\perp}$ is recoverable. Thus for $d\ge2$ full state recovery at some finite depth is equivalent to cyclicity and asymmetry. When these hold, three readings suffice.

*Proof.*

By frequency separation each occupied energy contributes one basis vector to $K$, the normalized projection of $v$ onto its eigenspace. The orbit on any open interval spans $K$. On a sufficiently short interval all overlaps are nonzero by continuity at $f(0)=1$. Choose a basis of orbit vectors there. Each product of two corresponding projections gives a nonzero multiple of the dyad between the two vectors. These dyads span the full matrix algebra on $K$ and vanish on $K^{\perp}$. Subtracting the identity on $K$ from $I$ gives the projection onto $K^{\perp}$, where all orbit projections vanish.

Write $\{X,Y\}=XY+YX$. Equation ([4.2](/research/sounding-the-source/section-4#eq-4.2)) supplies $\{P_{t},X\}$ at the cost of one additional reading for each available $X$. Translation invariance of the spaces allows the absolute times to occur in any order in this calculation. For three orbit projections $A,B,C$, the identity

$$
2(ABC+CBA)=\{A,\{B,C\}\}+\{C,\{A,B\}\}-\{B,\{A,C\}\}
$$

therefore gives the Hermitian part of the ordered product at depth three.

Subtract the mean of $\mu$ from $H$, leaving all projections unchanged. Near zero write $f(s)=|f(s)|e^{i\theta(s)}$ with a real analytic phase satisfying $\theta(0)=\theta'(0)=0$. The function

$$
\Im\bigl( f(s)f(u)\overline{f(s+u)}\bigr)\tag{5.2}
$$

vanishes identically exactly when $\mu$ is symmetric. Indeed, vanishing forces $\theta(s)+\theta(u)-\theta(s+u)$ to be a multiple of $\pi$ near zero. Continuity fixes this multiple at zero. Differentiating in $u$ at zero yields $\theta'(s)=\theta'(0)=0$. Thus $f$ is real near zero and hence everywhere by analyticity. Uniqueness of finite exponential sums identifies the centered measure with its reflection. Conversely, a symmetric centered measure has real $f$.

In the asymmetric case let $k=\dim K$. Choose $k$ times $t_{i}$ in a short open interval so that the $v_{t_{i}}$ form a basis and for each $i<j$ some intermediate factor $P_{r}$ gives

$$
\Im\bigl( f(r-t_{i})f(t_{j}-r)\overline{f(t_{j}-t_{i})}\bigr) \neq0.
$$

For existence, introduce a separate variable $r$ for each pair. The squared modulus of the basis determinant and each triangle expression are real analytic functions of the times. None vanishes identically, by the spanning property and ([5.2](/research/sounding-the-source/section-5#eq-5.2)). Their nonvanishing sets therefore have dense open intersection. For each pair, $P_{t_{i}}P_{t_{j}}$ and $P_{t_{i}}P_{r}P_{t_{j}}$ multiply the same dyad by $f(t_{j}-t_{i})$ and $f(r-t_{i})f(t_{j}-r)$, respectively. The ratio is nonreal, so their Hermitian parts span the two Hermitian directions for that pair. Together with the individual projections these give all Hermitian matrices on $K$ by invertible congruence.

In the symmetric case the centered orbit vectors have real inner products. Orthogonalizing a basis chosen from the orbit therefore gives real coordinates for every orbit vector. Pair anticommutators recover the symmetric dyads of a basis on a short interval. Every history effect remains real symmetric in these coordinates, since each compression preserves this property. The orthogonal complement among Hermitian matrices consists of purely imaginary skew-symmetric matrices. In either case we have recovered the identity on $K$, and subtraction from $I$ gives the effect measuring the weight on $K^{\perp}$. When $K^{\perp}\neq0$, every effect is block diagonal and therefore misses the coherences between the two summands.

□

**Example 5.5 (Two can be insufficient).**

Take two factors with energies $(0,1)$ and $(0,3)$, add their Hamiltonians on the tensor product and choose a product ray with respective weights $(1,1)/2$ and $(1,2)/3$. The measure is asymmetric and all four levels are occupied. Set $Z=\operatorname{diag}(1,-1)$. The trace of $Z\otimes I$ against any single projection is zero. Against $P_{t}P_{u}$ it is purely imaginary, since the first factor gives a real multiple of $i\sin(t-u)$ and the second gives a squared overlap. For rank one, singles and pair anticommutators together with $I$ span $V_{2}$ by ([4.2](/research/sounding-the-source/section-4#eq-4.2)) and $P_{t}P_{u}P_{t}=\operatorname{tr}(P_{t}P_{u})P_{t}$. Thus $Z\otimes I$ is invisible through two readings. The universal bound of three is sharp even for a cyclic ray.

### 5.4 An unknown clock and an unknown state

Assume autonomous unitary motion in finite dimension, a rank-one yes outcome, the Lüders rule and a common unit of elapsed time. The Hamiltonian, the ray and the state are all unknown. The observer has fresh copies of the state and records the full tables, including the first answer. No test states are needed.

**Theorem 5.6 (Identification from histories of length three).**

Within the class of cyclic rays, the laws through three readings determine the dimension and the weighted energy spectrum up to translation and reflection. They determine $(H,P,\rho)$ up to the following transformations.

- Apply a simultaneous unitary change of coordinates and add a scalar to $H$.
- In a fixed basis replace $(H,P,\rho)$ by $(-\overline{H},\overline{P},\overline{\rho})$.
- For a symmetric measure, vary the invisible part of the aligned state in Theorem [5.4](/research/sounding-the-source/section-5#theorem-5.4), subject to positivity.

These are exactly the ambiguities even with unlimited readings. A known upper bound on dimension gives a finite universal schedule for exact identification without an energy bound.

*Proof.*

Some first time gives positive yes probability. Otherwise $\rho^{1/2}$ would annihilate the spanning orbit, contradicting $\operatorname{tr}\rho=1$. A first yes prepares the ray. Given that answer and subsequent waits $s,u$, the probabilities of yes at the next reading and of no followed by yes are, respectively,

$$
|f(s)|^{2},\qquad |f(s+u)-f(s)f(u)|^{2}.\tag{5.3}
$$

Inserting $I-P$ in the return amplitude gives the second expression. Reversing the sign in the exponent conjugates the amplitude and preserves its modulus. Single returns at $s,u,s+u$ give the three moduli. Expanding the second square therefore determines the real part of $f(s)f(u)\overline{f(s+u)}$.

Center two candidate measures and choose local analytic phases $\theta,\psi$ as above. Put $\partial\theta=\theta(s)+\theta(u)-\theta(s+u)$ and define $\partial\psi$ likewise. Near zero the moduli are positive, so equality of the laws gives $\cos\partial\theta=\cos\partial\psi$. The product of the sines of the half-sum and half-difference vanishes. The identity extends from positive waits to a neighbourhood of zero by real analyticity. If one factor is nonzero somewhere, the other vanishes on an open set and hence throughout the connected neighbourhood. Continuity at zero fixes the multiple of $\pi$. Thus one common sign works for all small $s,u$. The difference or sum of the phases is locally additive with derivative zero at the origin, giving $\theta=\pm\psi$. The centered functions agree or are conjugates, first locally and then globally by analyticity. Zeros away from the origin introduce no further sign choices.

Independence of exponentials with distinct real frequencies determines the centered measure up to reflection. By cyclicity the occupied energy vectors form a basis, in which the ray has coordinates equal to the positive square roots of the masses. This determines the dimension and aligns $H$ and $P$ up to the stated transformations. Theorem [5.4](/research/sounding-the-source/section-5#theorem-5.4) now determines the visible part of the state. Direct conjugation preserves the probabilities of every history, as do changes in the invisible part in the symmetric case.

For the finite schedule let the dimension bound be $D$. In each waiting variable, including the time before the first reading, a branch probability is an exponential polynomial with at most $D^{2}$ frequencies, since each interval acts once by conjugation. Fix $\tau,\sigma>0$ with irrational ratio. Use in each variable independently the times

$$
\{j\tau+k\sigma:0\le j,k<2D^{2},\ j,k\operatorname{integers}\}.
$$

For the difference of two models, group the at most $2D^{2}$ frequencies by their $\tau$ phases. Vandermonde inversion in $j$ separates the groups. Inversion in $k$ separates each group, since distinct frequencies cannot share both phases. Applying this argument in each variable successively shows that equal joint data on the grids imply equal probability functions. Conditioning can then proceed as above.

□

This argument connects monitored return amplitudes [[50](/research/sounding-the-source/references#ref-50)], projective invariants [[51](/research/sounding-the-source/references#ref-51)] and the real triple correlations used in optical phase recovery [[52](/research/sounding-the-source/references#ref-52)]. In temporal spectroscopy Gamo identified the loss of mean frequency and the reflection ambiguity in triple photocurrent correlations [[53](/research/sounding-the-source/references#ref-53)]. Wood and Walker recovered an asymmetric spectral profile experimentally with limited resolution [[54](/research/sounding-the-source/references#ref-54)]. Here an interrupted return supplies the phase constraint and the same histories constrain the unknown preparation.

With continuous exact data, choose either consistent analytic phase branch near zero. Differentiating $\partial\theta$ in $u$ at zero gives $-\theta'(s)$, from which integration recovers $\theta$. The moments $i^{-\ell}f^{(\ell)}(0)$ then determine the centered atoms. For $k$ atoms the moment matrix on degrees $0,\ldots,k-1$ is positive definite by Vandermonde factorization. The first dependence gives the monic polynomial vanishing on those atoms, and a linear system gives their masses. The finite grid establishes uniqueness up to the stated ambiguities. Stability of differentiation and efficient frequency recovery are separate questions.

To see why a third reading can be necessary, keep the energies of Example [5.5](/research/sounding-the-source/section-5#example-5.5) and use the unequal weight pairs $(1,2)/3$ and $(1,3)/4$. In a second model reverse only the latter pair. At $\rho=I/4$ the two-reading laws depend only on $|f|^{2}$, unchanged by reversing one factor. Neither translation nor a common reflection relates the two measures.

Without cyclicity an unseen summand can carry arbitrary dynamics. If a yes has positive probability at some time, the proof still recovers $\mu$ and the visible part of the state on $K$, as well as the total weight on $K^{\perp}$, up to the stated transformations. If no yes ever has positive probability, the state is supported on $K^{\perp}$.

**Corollary 5.7 (A fixed ratio of waiting times).**

In Theorems [5.4](/research/sounding-the-source/section-5#theorem-5.4) and [5.6](/research/sounding-the-source/section-5#theorem-5.6) it suffices to use triples of times $t,t+s,t+(1+c)s$, varying $t,s\ge0$ independently with any one fixed $c>0$. In particular the waits may be equal. With a known dimension bound $D$, use the grid of Theorem [5.6](/research/sounding-the-source/section-5#theorem-5.6) for $t$ and the same construction with index bound $2D^{4}$ for $s$.

*Proof.*

The initial marginals supply all singles and pairs as $t,s$ vary. In particular the symmetric case of Theorem [5.4](/research/sounding-the-source/section-5#theorem-5.4) already follows. Write $v=(1+c)s$ for the total delay. For the unknown cyclic model, conditioning on a first yes as in ([5.3](/research/sounding-the-source/section-5#eq-5.3)) gives the cosine of $\theta(s)+\theta(cs)-\theta(v)$ near zero, since the pair data give all three moduli. For two candidate centered phases the analytic sign argument again leaves a difference or sum $h$ satisfying $h(v)=h(s)+h(cs)$. We have $h(0)=h'(0)=0$. Comparing Taylor coefficients and using $(1+c)^{n}>1+c^{n}$ for every integer $n\ge2$ gives $h=0$ near zero. This proves spectral identification. In the asymmetric case the same calculation for a single phase shows that the imaginary part of $\tau(s)=f(s)f(cs)\overline{f(v)}$ cannot vanish identically near zero. Analyticity therefore gives $\Im\tau(s)\neq0$ for all sufficiently small positive $s$.

Now suppose the measure is asymmetric and the model is known or has been aligned. Let $\Delta$ be the difference of two states with the same data. The pair anticommutators give $\Re\operatorname{tr}(\Delta P_{t}P_{t+s})=0$. Near zero write $\operatorname{tr}(\Delta P_{t}P_{t+s})=ib_{t}(s)|f(s)|^{2}$, where $b_{t}$ is real and continuous with $b_{t}(0)=0$. Set $A=P_{t},B=P_{t+s},C=P_{t+v}$. To obtain $\{A,\{B,C\}\}$ from the restricted schedule, first use ([4.2](/research/sounding-the-source/section-4#eq-4.2)) in the form $\{B,C\}=BCB-(I-B)C(I- B)+C$. The triple supplies both compressions by $A$ and $I-A$ of the first two terms. The pair with delay $v$ supplies both compressions of $C$. The pair at $t+s,t+v$ and the single at $t+v$ give $\{B,C\}$ itself. A second application of ([4.2](/research/sounding-the-source/section-4#eq-4.2)) now gives the required anticommutator. Hence

$$
0=\Re\operatorname{tr}\bigl( \Delta(ABC+ACB)\bigr) =\Im\tau(s)\bigl( b_{t}(s)-b_{t}(v)\bigr) ,
$$

since $ABC=\tau(s)AC/|f(v)|^{2}$ and $ACB=\overline{\tau(s)}AB/|f(s)|^{2}$. Thus $b_{t}(s)=b_{t}((1+c)s)$ for all small positive $s$. Applying this relation at $s/(1+c),s/(1+c)^{2},\ldots$ and using continuity at zero gives $b_{t}(s)=0$. Products $P_{t}P_{t+s}$ and their adjoints on a short interval span all dyads on $K$, as in Theorem [5.4](/research/sounding-the-source/section-5#theorem-5.4). Thus the states agree on $K$ and have the same weight on $K^{\perp}$.

Finally, the shared parameter $s$ contributes a gap plus $c$ times another gap, giving at most $D^{4}$ frequencies per model. The two Vandermonde inversions of Theorem [5.6](/research/sounding-the-source/section-5#theorem-5.6) therefore apply with the stated index bounds. Interpolate the joint laws before conditioning on a first yes.

□

### 5.5 Sign measurements on the harmonic oscillator

Consider the oscillator $H=(-d^{2}/dx^{2}+x^{2})/2$ on $L^{2}(\mathbb{R})$ in natural units. Its eigenvalues are $n+1/2$, $n\ge0$. We measure only the sign of position. Parity gives each sign probability $1/2$ in every energy eigenstate at every time. The gaps have infinite multiplicity. Mawby and Halliwell [[55](/research/sounding-the-source/references#ref-55)] studied this measurement in tests of temporal correlations. Here we use its sequential statistics to recover the initial state.

**Theorem 5.8 (Oscillator tomography by the sign of position).**

Let $P=\mathbf{1}_{(0,\infty)}(x)$ and $F=W^{*}(P)$. The source $S(F)$ is $B(L^{2}(\mathbb{R}))$. On fresh preparations of an unknown normal state, the joint laws of all finite sequences of ideal Lüders readings of $P$ at freely chosen nonnegative times determine that state. If the initial state is supported on the lowest $d$ levels, at most $2d$ readings per sequence and finitely many settings suffice. There is no truncation during a sequence.

*Proof.*

Write $E_{mn}=|m\rangle\langle n|$, $B=2P-I$ and $B_{t}=e^{itH}Be^{-itH}$. The first Fourier coefficient is a unilateral weighted shift

$$
A=\dfrac{1}{2\pi}\int_{0}^{2\pi}e^{-it}B_{t}dt=\sum_{n\ge0}w_{n}E_{n+1,n},\qquad w_{n}=\langle n+1|B|n\rangle.
$$

For $b_{j}=4^{-j}\binom{2j}{j}$, the weights satisfy

$$
|w_{2j}|^{2}=\dfrac{2}{\pi}(2j+1)b_{j}^{2},\qquad |w_{2j+1}|^{2}=\dfrac{2}{\pi}(2j+1)b_{j}b_{j+1}.\tag{5.4}
$$

To see this, use the normalized real Hermite functions $\varphi_{0}(x)=\pi^{-1/4}e^{-x^{2}/2}$ and $\sqrt{n+1}\varphi_{n+1}=(x-d/dx)\varphi_{n}/\sqrt{2}$. The ladder relations at zero give $\varphi_{2j}(0)^{2}=b_{j}/\sqrt{\pi}$ and $\varphi_{2j+1}'(0)^{2}=2(2j+1)b_{j}/\sqrt{\pi}$. In particular, addition of the raising and lowering relations gives $\sqrt{n+1}\varphi_{n+1}(0)=-\sqrt{n}\varphi_{n-1}(0)$. For adjacent indices $m=n+1$, integration of $(\varphi_{m}\varphi_{n}'-\varphi_{m}'\varphi_{n})'=2\varphi_{m}\varphi_{n}$ on the positive half-line now gives ([5.4](/research/sounding-the-source/section-5#eq-5.4)) by parity (cf. [[55](/research/sounding-the-source/references#ref-55), Appendix A]). Since $\ker A^{*}=\mathbb{C}|0\rangle$, its projection belongs to $S(F)$ by spectral calculus. Then $A^{m}E_{00}(A^{*})^{n}$ gives a nonzero multiple of every matrix unit, so $S(F)$ contains every finite matrix corner. Strong closure gives $B(L^{2}(\mathbb{R}))$.

To prove separation, put $\mathcal{L}_{X}(Y)=XY+YX$. The difference of the two outcome maps on a later effect $Y$ is

$$
\dfrac{I+B_{t}}{2}Y\dfrac{I+B_{t}}{2}-\dfrac{I-B_{t}}{2}Y\dfrac{I-B_{t}}{2}=\tfrac{1}{2}\mathcal{L}_{B_{t}}(Y).
$$

Thus a product of $l$ such anticommutator maps applied to $I$ is a linear combination of history effects. The phases can be chosen independently, since adding whole periods puts any list in chronological order. The scalar $e^{2\pi iH}=-I$ disappears in conjugation. Fourier integration in each variable gives the same conclusion in the ultraweakly closed complex span with any word of length $l$ in $\mathcal{L}_{A},\mathcal{L}_{A^{*}}$. Indeed $t\mapsto B_{t}$ is strongly continuous and uniformly bounded, so the multiple Fourier integrals are strong limits of uniformly bounded Riemann sums and hence are ultraweak limits.

Set $D=[A^{*},A]$ and $\operatorname{ad}_{D}(Y)=[D,Y]$. Expansion of the two compositions gives

$$
[\mathcal{L}_{A^{*}},\mathcal{L}_{A}]=\text{ ad}_{D }.
$$

The diagonal entries of $D$ are $e_{n}=|w_{n}|^{2}-|w_{n-1}|^{2}=(-1)^{n}c_{n}$, where $w_{-1}=0$ and

$$
c_{2j}=\dfrac{2}{\pi}b_{j}^{2},\qquad c_{2j+1}=\dfrac{2}{\pi}b_{j}b_{j+1}.
$$

The ratios $c_{n+1}/c_{n}$ take each value $(2j+1)/(2j+2)$ twice in increasing order. Thus $c_{n}$ and $c_{n}-c_{n+1}$ both decrease strictly. For the differences, use $c_{n}-c_{n+1}=c_{n}(1-c_{n+1}/c_{n})$. For each $k\ge1$ the numbers $\lambda_{n,k}=e_{n+k}-e_{n}$ have strictly decreasing nonzero magnitudes. For odd $k$ the magnitude is a sum of two $c$’s, and for even $k$ it is a sum of $k$ successive first differences.

As $\mathcal{L}_{A}^{k}(I)=2^{k}A^{k}$, histories of length $k+2m$ give access, in the preceding sense, to

$$
(\operatorname{ad}_{D})^{m}A^{k}=\sum_{n\ge0}\lambda_{n,k}^{m}\left( \prod_{j=0}^{k-1}w_{n+j}\right) E_{n+k,n}.\tag{5.5}
$$

Divide by $\lambda_{0,k}^{m}$ and let $m$ tend to infinity. The tail tends to zero in norm, bounded by $|\lambda_{1,k}/\lambda_{0,k}|^{m}$, since this is a weighted shift and $|w_{j}|\le1$. After subtracting the terms indexed below $j$, divide instead by $\lambda_{j,k}^{m}$. The same tail estimate with indices $j,j+1$ isolates $E_{j+k,j}$, since all the weights are nonzero. Taking adjoints supplies the other half. The closed span over all depths is preserved by $\mathcal{L}_{A^{*}}$, by normality and the same Fourier argument. Applying it to $E_{n+1,n}$ gives $\overline{w}_{n}(E_{nn}+E_{n+1,n+1})$. Alternating sums starting at $n$ yield $E_{nn}$ up to one signed projection receding to infinity, which tends strongly to zero. All normal states are separated.

Finally compress only the resulting effects to the first $d$ levels. For $1\le k<d$, the $d-k$ values $0\le m<d-k$ in ([5.5](/research/sounding-the-source/section-5#eq-5.5)) separate the surviving terms by Vandermonde inversion. For the diagonal, apply $\mathcal{L}_{A^{*}}$ to ([5.5](/research/sounding-the-source/section-5#eq-5.5)) with $k=1$ *before* compressing. Exactly the indices $0\le n<d$ contribute, with diagonal factors $|w_{n}|^{2}(E_{nn}+E_{n+1,n+1})$. The pair at $n=d-1$ involves the level $d$ outside the initial subspace. It leaves only $E_{d-1,d-1}$ after compression. The $d$ equations $0\le m<d$ therefore recover all diagonal units at depth $2+2m\le2d$. On this finite space the linear span is closed, so a finite subfamily of actual histories suffices.

□

**Corollary 5.9 (A uniform depth bound on finite input spaces).**

For every finite initial cutoff $d$ in Theorem [5.8](/research/sounding-the-source/section-5#theorem-5.8), finitely many settings of at most six readings each suffice. The settings may depend on $d$.

*Proof.*

Use the positive odd Fourier coefficients $A_{r}=\sum_{n}w_{r,n}E_{n+r,n}$ of $B_{t}$, with $A_{1}=A$. The same Wronskian calculation divides the boundary product by $r$. For $r=2l+1$, the signs of $w_{r,n}$ are all $(-1)^{l}$ in the standard real Hermite basis. Indeed $\varphi_{2j}(0)$ and $\varphi_{2j+1}'(0)$ have sign $(-1)^{j}$, and the Wronskian interchanges its terms on changing the parity of $n$. Hence a $k$-step shift $T$ with every weight nonzero is available at depth one for odd $k$ and depth two for even $k$. Use $A_{k}$ in the first case and $\mathcal{L}_{A}(A_{k-1})$ in the second, where the two products have the same sign.

Let $D_{r}=[A_{r}^{*},A_{r}]$. As before, applying its commutator costs two more readings. For $r>d$ and $0\le n\le d$, only the upward transition contributes to the $n$-th diagonal of $D_{r}$. Scale that diagonal by $\pi r^{2}/(2b_{l})$. By the boundary formula the resulting entries are the rational functions

$$
F_{2j}(l)=b_{j}(2l+2j+1)R_{j}(l),\qquad F_{2j+1}(l)=(2j+1)b_{j}R_{j+1}(l),\qquad R_{j}(l)=\prod_{a=1}^{j}\dfrac{l+a-1/2}{l+a},
$$

since $R_{j}(l)=b_{l+j}/b_{l}$. An empty product equals one.

Fix $1\le k\le d$, keeping entries $E_{n+k,n}$ for $0\le n\le d-k$, temporarily including the level $d$. After division by the nonzero weights of $T$, the scaled commutators $[D_{r},T]$ and $[D,[D_{r},T]]$ give the two lists

$$
f_{n}(l)=F_{n+k}(l)-F_{n}(l),\qquad \lambda_{n,k}f_{n}(l).
$$

As $l$ varies, these vectors span $\mathbb{C}^{d-k+1}$. Indeed $f_{n}$ has a simple pole at $-q$, where $q=\lceil(n+k)/2\rceil$, and no pole farther left. The only possible cancellation there is $k=1,n=2q-1$. But $F_{2q}/F_{2q-1}=(2l+2q+1)/(2q)$, whose value at $-q$ is $1/(2q)$. The pole therefore survives.

If a linear functional kills both lists for all large integers $l$, it gives two rational identities. At the leftmost pole represented by its nonzero coefficients, at most two indices contribute, since $n+k$ must equal $2q-1$ or $2q$. The residues in the two identities force both coefficients to vanish, since the corresponding $\lambda_{n,k}$ are distinct. This contradiction proves spanning. In fact $\lceil d/2\rceil+2$ distinct integers $l\ge d$ suffice. Clearing the common denominator $\prod_{a=1}^{\lceil d/2\rceil}(l+a)$ leaves degree at most $\lceil d/2\rceil+1$.

This recovers every required off-diagonal entry at depth at most $2+2+2=6$. For $k=1$ the cost is at most five. Apply $\mathcal{L}_{A^{*}}$ to these combinations before compression, as in Theorem [5.8](/research/sounding-the-source/section-5#theorem-5.8). Terms beyond $E_{d,d-1}$ cannot affect the compressed diagonal. The same triangular recovery thus costs at most six. Closedness after compression again permits finite selection.

□

The proof uses signed products of outcomes and ideal sharp interventions. Closely spaced interpolation nodes can amplify error. Moreover, multiplying the oscillator ground state by a half-line indicator introduces a jump, taking it outside the finite kinetic energy form domain. Finite resolution changes the instrument, so using the ideal separation theorem in an experiment would require an independent analysis of resolution, energy cost and noise.

### 5.6 Reconstruction with calibrated errors

For a chosen schedule, compute the history effects $E_{i}$ by pulling each event back to time zero. In a Hilbert–Schmidt orthonormal basis $B_{j}$ of traceless Hermitian matrices, set $A_{ij}=\operatorname{tr}(E_{i}B_{j})$ and $c_{i}=\operatorname{tr}(E_{i})/d$. If $\rho=I/d+\sum_{j}x_{j}B_{j}$, the ideal probability vector is $p=c+Ax$. From the observed frequencies $\widehat{p}$ form the least-squares estimate $\widehat{x}=A^{\dagger}(\widehat{p}-c)$, where $\dagger$ denotes the Moore–Penrose inverse. Project $I/d+\sum_{j}\widehat{x}_{j}B_{j}$ onto the positive trace-one matrices in Hilbert–Schmidt distance to obtain $\widehat{\rho}$. The projection inequality for closed convex sets ensures that this step cannot increase the distance to $\rho$. If $A$ is rank deficient, the linear inversion estimates only the component of $x$ in the row space of $A$. One can also bound a desired expectation by optimizing over positive trace-one matrices consistent with the error intervals.

**Proposition 5.10 (A certificate for a given schedule).**

Suppose $A$ has full column rank with least singular value $\sigma>0$. Let $\widetilde{p}_{i}$ be the actual probability of event $i$. If $|\widetilde{p}_{i}-p_{i}|\le b_{i}$ and $|\widehat{p}_{i}-\widetilde{p}_{i}|\le h_{i}$ for each $i$, then

$$
\|\widehat{\rho}-\rho\|_{\operatorname{HS}}\le\dfrac{(\sum\nolimits_{i}(h_{i}+b_{i})^{2})^{1/2}}{\sigma}.
$$

For a specified branch, each interval of nominal length $s$ and timing error at most $\delta$ contributes at most

$$
\delta\operatorname{diam}(\operatorname{spec}H)+2(s+\delta)\min_{c\in\mathbb{R}}\|\widetilde{H}-H-cI\|
$$

to $b_{i}$, where $\widetilde{H}$ is the actual generator. Add the preparation trace distance and the errors of the outcome maps. Measure each map error by the supremum of the operator norm of the output difference over Hermitian contractions. A displacement of a projection by $\eta$ in operator norm costs at most $2\eta$ per occurrence on the branch.

*Proof.*

Before projection the coordinate error is $A^{\dagger}(\widehat{p}-p)$. Its Euclidean norm is at most $\|\widehat{p}-p\|_{2}/\sigma$, proving the first bound.

For the calibration bound, replace the maps along the branch one at a time. Positive subunital maps contract the operator norm on Hermitian matrices by order, so later errors add without amplification. Replacing the two sides of a compression costs at most $\eta$ each. For the timing error integrate the commutator with $H$ after subtracting the spectral midpoint. Its norm on Hermitian contractions is bounded by diam$(\operatorname{spec}H)$. For the generator error write $\widetilde{\alpha}$ for the actual evolution and $a\le s+\delta$ for the actual interval. Differentiate $\widetilde{\alpha}_{a-u}(\alpha_{u}(X))$ for $0\le u\le a$. The norm of the derivative is bounded by $2\|\widetilde{H}-H-cI\|\|X\|$ for every real $c$, since a scalar commutes with $X$. Integration gives the second term. The preparation error is at most the trace distance $\tfrac{1}{2}\|\widetilde{\rho}-\rho\|_{1}$ because the pulled-back observable is an effect. For a discarded result use the error of the summed map, bounded by the sum of the corresponding branch errors.

□

For $m$ selected events, Hoeffding’s inequality [[49](/research/sounding-the-source/references#ref-49)] and a union bound give simultaneous coverage of at least $1-\alpha$ with $h_{i}=\sqrt{\log(2m/\alpha)/(2N_{i})}$ for $N_{i}$ independent trials at the relevant setting. Events counted on the same trials may be correlated. Conditional probabilities with small denominators require separate treatment. When several schedules are available, one can compute $\sigma$ before acquisition and choose the smallest certified error bound. A nonzero determinant alone gives little guidance on the number of repetitions required.

**Known open dynamics.** For a time-homogeneous Markov model, replace $\alpha_{t}$ in ([5.1](/research/sounding-the-source/section-5#eq-5.1)) by the unital completely positive evolution $T_{t}$ and compression by the known Heisenberg outcome map. The branch recursion and orthogonality test still apply on the ambient matrices. For $T_{t}=\exp(t\mathcal{L})$ the span of translates of an effect $X$ equals the span of $\mathcal{L}^{k}(X)$ for $0\le k<d^{2}$. Differentiation at zero and closedness in finite dimension give the iterates, and Cayley–Hamilton puts the translates in their span. This observability calculation [[11](/research/sounding-the-source/references#ref-11), [6](/research/sounding-the-source/references#ref-6), [10](/research/sounding-the-source/references#ref-10)] stabilizes by $d^{2}-1$ readings. The argument for invariant algebras requires separate analysis because $T_{t}(XY)=T_{t}(X)T_{t}(Y)$ can fail.

For example, let $T_{t}(X)=e^{-\gamma t}\alpha_{t}(X)+(1-e^{-\gamma t})\operatorname{tr}(X)I/d$ with known $\gamma\ge0$. For projective histories the observable spaces at every depth are unchanged. Indeed each translate of a compression is a nonzero multiple of the original translate plus a scalar matrix. Since the identity belongs to every space, induction gives equality of the two spans. Large delays can still impair precision.

More generally, a finite schedule of full column rank remains complete if the perturbation of its coefficient matrix has operator norm less than $\sigma$, by the triangle inequality on unit vectors. Other dissipative models can yield passive completeness with one binary observable [[8](/research/sounding-the-source/references#ref-8), [9](/research/sounding-the-source/references#ref-9)]. If a bath retains unmodeled memory between readings, composing the reduced maps need not give the joint law.
