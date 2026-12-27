A controlled decoder can reveal memory in the apparatus. To infer structure in free motion we need evidence about the tested algebra itself. A single frequency band gives a quantitative version of Theorem [3.2](/research/sounding-the-source/section-3#theorem-3.2).

### 7.1 A spectral condition in place of a capacity bound

Assume a faithful normal representation of $M$ on a Hilbert space $\mathcal{H}$ with a strongly continuous implementing group

$$
\alpha_{t}(X)=e^{itG}Xe^{-itG},\qquad G=(H-E_{0}I)/\hbar\ge0.
$$

Subtracting a scalar floor leaves the conjugation unchanged. The lower bound concerns the generator of the implementing group. A classical energy function bounded below need not give such a bound for the generator of translations of observables.

**Theorem 7.1 (Positive energy and the center).**

Every invariant abelian von Neumann subalgebra is fixed pointwise. In particular, the center of $S(F)$ is fixed pointwise, and change forces $S(F)$ to be noncommutative. The result requires no finite capacity, ground eigenvector or finite mean energy.

The Borchers–Arveson implementation theorem [[40](/research/sounding-the-source/references#ref-40)] applied to the invariant subalgebra proves this assertion. The direct argument below also gives an estimate.

*Proof.*

For a projection $P$ in the subalgebra write $P_{t}=\alpha_{t}(P)$. Choose $f\in L^{1}(\mathbb{R})$ with $g(x)=\int f(t)e^{ixt}dt$ supported in $[a,b]$, $0<a<b$. The weak integral $A=\int f(t)P_{t}dt$ belongs to the subalgebra. It raises spectral frequencies of $G$ by at least $a$. Indeed, a matrix element from a bounded spectral interval $J$ to another $K$ vanishes if $g$ vanishes on $K-J$. Approximate the exponentials on the two intervals by spectral step sums with tags in the respective intervals. Integration gives each term a factor $g(x-y)$, $x\in K,\ y\in J$. For each $t$ the sums converge, and their uniform norm bound permits dominated convergence against $f$. Increasing spectral cutoffs extend the argument to unbounded intervals.

Set $Q_{n}=\mathbf{1}_{[0,na)}(G)$, $n\ge0$, and $\delta=\|[A^{*},A]\|$. The transfer property gives $A^{*}Q_{n}=Q_{n-1}A^{*}Q_{n}$ for $n\ge1$. Thus

$$
\|AQ_{n}\|^{2}\le\|A^{*}Q_{n}\|^{2}+\delta\le\|AQ_{n-1}\|^{2}+\delta\le n\delta.\tag{7.1}
$$

In the abelian case $A$ is normal, so $\delta=0$. Since $Q_{n}\uparrow I$, we get $A=0$. Taking adjoints handles negative bands.

To prove that the orbit is constant, let $k$ be the inverse Fourier transform of a smooth compactly supported function equal to one near zero. Put $k_{R}(t)=Rk(Rt)$. For $R>r>0$, the transform of $k_{R}-k_{r}$ vanishes near zero and splits into smooth positive and negative bands. Applying the preceding argument to $P_{s}$ shows that the integral of $k_{R}-k_{r}$ against $P_{s+t}$ vanishes for every $s$. As $R\to\infty$ the approximate identity gives $P_{s}=\int k_{r}(t)P_{s+t}dt$ weakly. Consequently $\|P_{s}-P_{0}\|\le\int|k(u-rs)-k(u)|du\to0$ as $r\downarrow$ 0. Projections generate the algebra, and the center of any invariant algebra is itself invariant.

□

**Corollary 7.2 (A commutator from a measured band).**

For any effect $P\in M$, put $P_{t}=\alpha_{t}(P)$, $A=\int f(t)P_{t}dt$ and $\delta=\|[A^{*},A]\|$, with $\|f\|_{1}=1$ and $g$ supported in $[a,b]$ as above. Suppose a density operator representing the state is supported in the spectral interval $[0,E]$ of $G$. For $p(t)=\omega(P_{t})$ and $c=\int f(t)p(t)dt$,

$$
\sup_{s,t}\|[P_{s},P_{t}]\|\ \ge\ \delta\ \ge\quad \dfrac{|c|^{2}}{\lfloor E/a\rfloor+1}.
$$

If $a>E/2$, the second lower bound can be replaced by $4|c|^{2}$.

*Proof.*

The spectral transfer argument through ([7.1](/research/sounding-the-source/section-7#eq-7.1)) applies to any effect without assuming commutativity. Expanding $[A^{*},A]$ as a double integral gives the first inequality. For the second use $|c|\le\|AQ_{n}\|$ with $n=\lfloor E/a\rfloor+1$. If $E<a$, then $c=0$. If $E/2<a\le E$, only the block from $[0,E-a]$ to $[a,E]$ contributes. Its norm is at most $\sqrt{\delta}$ by ([7.1](/research/sounding-the-source/section-7#eq-7.1)) with $n=1$. Project a purification onto these two disjoint bands. The product of the two projected norms is at most $1/2$, so $|c|\le\sqrt{\delta}/2$.

□

### 7.2 From a stationary center to fixed mixtures

The time tests allow any number of static classical alternatives. We therefore count the largest matrix size in the tested algebra $S$, for example $S(F)$ or $W^{*}(P_{t}:t\in\mathbb{R})$.

**Definition 7.3 (Coherent width of an algebra).**

An algebra has width at most $q$ if it is a von Neumann direct sum

$$
S\simeq\bigoplus_{r=1}^{q}L^{\infty}(X_{r},\mu_{r})\bar{\otimes}M_{r}(\mathbb{C})
$$

with empty summands allowed. We use standard $\sigma$-finite measure spaces and separable representations, with no further restriction on multiplicities. Such an algebra is subhomogeneous of degree at most $q$.

**Lemma 7.4 (Mixtures of matrix trajectories).**

Suppose $S$ has width at most $q$, $\omega$ is a normal state and $\beta$ is a normal automorphism of $S$ fixing its center pointwise. For every effect $P\in S$, the probabilities $\omega(\beta^{j}(P))$ are a fixed probability mixture of

$$
\langle U^{j}\psi,P_{x}U^{j}\psi\rangle,\qquad j\in\mathbb{Z},
$$

where each component has a unitary $U$, a unit vector $\psi$ and an effect $P_{x}$ on $\mathbb{C}^{r}$, $r\le q$. The states, weights and dynamics are common to all effects. For a strongly continuous spatial implementation fixing the center pointwise at all times, we can replace $U^{j}$ by $e^{-itG_{x}}$ with $G_{x}$ a Hermitian matrix.

*Proof.*

The automorphism fixes the central projections onto the strata of each matrix size. On each stratum take constant matrix units $e_{ij}$. Their images under $\beta$ are measurable fields of matrix units satisfying all relations on a common conull set. Project the coordinate vectors in order onto the range of $\beta(e_{11})$. Normalizing the first nonzero projection gives a measurable unit vector. Applying the images of $e_{i1}$ to it gives a measurable orthonormal basis. Since $\beta$ fixes the scalar coefficient functions, this basis change implements the automorphism on each matrix fiber. Choose $U$ so that $\beta(P)_{x}=U^{*}P_{x}U$.

A normal state integrates against a positive matrix density $D_{x}$ with integrated trace one. To see this take the $L^{1}$ densities of its matrix entries and test positivity on a countable dense set of vectors. Normalize the nonzero columns of $D_{x}^{1/2}$ and weight them by their squared lengths to obtain the mixture.

In continuous time the implementing unitaries in the central direct integral commute with all scalar multipliers. The spectral theorem and the direct integral description of that commutant [[57](/research/sounding-the-source/references#ref-57)] give strongly continuous groups on the representation fibers. Indeed, decompose the spectral projections of the generator on half-lines with rational endpoints. Monotonicity, right continuity at rational endpoints and both limits at infinity hold off a single null set by countability and monotone strong convergence. Right limits extend the spectral families and give the fiber generators. At rational times apply conjugation and its inverse to the finite systems of matrix units. Outside a single null set the groups normalize the represented matrix factors, with their multiplicities, at every rational time. Strong continuity and strong operator closedness extend this to all real times.

On each matrix factor the induced continuous linear group is differentiable. Its integral over a short interval from zero is invertible, since the normalized integral is close to the identity. Multiplication by the group translates the interval differentiably. The derivative of the group at zero is a $*$-derivation $D$. For $L=\sum_{i}D(e_{i1})e_{1i}$, differentiating $e_{kl}e_{i1}=\delta_{li}e_{k1}$ gives $D(e_{kl})=[L,e_{kl}]$. The $*$-property permits replacing $L$ by $(L-L^{*})/2=iG_{x}$. Exponentiation proves the claim. Taking derivatives along rational sequences preserves measurability.

□

The center to check is that of the *tested* algebra. A factor can contain an invariant subalgebra with a moving center. Under Theorem [7.1](/research/sounding-the-source/section-7#theorem-7.1) the spectral hypothesis holds for each invariant algebra in the same representation.

### 7.3 A sharp test with one frequency band

At frequency $\Omega>0$ use $w=\Omega/4$ and

$$
g(x)=\biggl( 1-\dfrac{|x-\Omega|}{w}\biggr) _{+},\qquad f(t)=\dfrac{w}{2\pi}e^{-i\Omega t}\biggl( \dfrac{\sin(wt/2)}{wt/2}\biggr) ^{2}.\tag{7.2}
$$

Use the continuous value at $t=0$. Convolving two interval indicators of length $w$ gives the triangle after normalization and verifies the transform pair. Thus $\|f\|_{1}=g(\Omega)=1$. The support $[a,b]=[\Omega-w,\Omega+w]$ satisfies $b<2a$.

**Proposition 7.5 (One filtered binary signal).**

Under the continuous group hypotheses of Lemma [7.4](/research/sounding-the-source/section-7#lemma-7.4), take $p(t)=\omega(\alpha_{t}(P))$ for one fixed effect $P\in S$. With ([7.2](/research/sounding-the-source/section-7#eq-7.2)), the sharp bounds on $|c|=|\int f(t)p(t)dt|$ for widths at most $q=1,2,3,4$ are respectively

$$
0,\qquad 1/4,\qquad 1/4,\qquad 1/(2\sqrt{3}).
$$

*Proof.*

Work in one pure component in an eigenbasis of $G_{x}$ with angular frequencies $\lambda_{i}$. Then

$$
c=\sum_{i,j}\overline{\psi_{i}}P_{ij}\psi_{j}g(\lambda_{i}-\lambda_{j}).
$$

Draw $j\to i$ when the filter passes the gap and give the edge weight $g(\lambda_{i}-\lambda_{j})$. A triangle would have longest gap at least $2a>b$. With at most four vertices the graph is therefore bipartite. Every simple cycle has length four and traverses two edges uphill and two downhill since $3a>b$. Thus signed increments from a root in each component give well-defined integer heights increasing by one along each arrow.

Rephasing the amplitudes by an angle times height rotates every term through the same angle, so take $c$ real and nonnegative. In the real part we may conjugate reversed products to orient all terms across the bipartition in the same direction. Let $B$ be the matrix of cross weights. The cross block of $P$ has norm at most $1/2$ since $2P-I$ is a contraction. The norms of the two parts of the state have product at most $1/2$. If both are nonzero, normalize the absolute amplitudes on each side to unit vectors $u,v$ and absorb their phases into the cross block. Duality of operator norm and trace norm gives

$$
|c|\le\tfrac{1}{4}\|\operatorname{diag}(u)B\operatorname{diag}(v)\|_{1}.
$$

By convexity it suffices to bound this norm for binary $B$. One row or column gives trace norm at most one, settling sizes two and three. At size one there is no edge. In a two-by-two array a rectangle of ones gives the same bound by rank one, and a matching by Cauchy–Schwarz. Only the case of three ones remains. Let $x,y$ be the squared amplitudes in $u,v$ of the row and column of the missing entry, and set $z=\sqrt{xy}$. The squared trace norm is the sum of squared entries plus twice the absolute determinant,

$$
1-xy+2\sqrt{xy(1-x)(1-y)}\le1+2z-3z^{2}\le4/3,
$$

where $x+y\ge2z$. Integration gives the same bounds for fixed mixtures.

At size two take frequencies $0,\Omega$, their equal superposition and the projection onto it. This gives $c=1/4$ and $\delta=1/4$, attaining the stronger bound in Corollary [7.2](/research/sounding-the-source/section-7#corollary-7.2) at $E=\Omega$. At size four take $G=\Omega\operatorname{diag}(0,1,2,3)$ and $\psi=(1,\sqrt{2},\sqrt{2},1)^{\mathsf{T}}/\sqrt{6}$. In the reordered basis $0,2,1,3$ let

$$
Q=\dfrac{1}{\sqrt{3}}\begin{pmatrix} \sqrt{2} & -1 \\ 1 & \sqrt{2} \end{pmatrix},\qquad P=\dfrac{1}{2}\begin{pmatrix} I & Q \\ Q^{*} & I \end{pmatrix}.
$$

Since $Q$ is orthogonal, $P$ is a projection. The three adjacent gaps and the extreme gap give

$$
p(t)=\tfrac{1}{2}+\dfrac{\cos(\Omega t)}{\sqrt{3}}-\dfrac{\cos(3\Omega t)}{6\sqrt{3}}.
$$

The filter selects the positive fundamental, giving $c=1/(2\sqrt{3})$.

□

**From samples to an integral.** Finite sampling introduces tail and interpolation errors. Assume the spectral cutoff of Corollary [7.2](/research/sounding-the-source/section-7#corollary-7.2). Partition $[-T,T]$ into cells of lengths $h_{j}\le h$. At each midpoint $t_{j}$ take an estimate $\widehat{p}_{j}$ with simultaneous absolute error at most $\epsilon_{j}$. Then

$$
\left\vert c-\sum_{j}h_{j}f(t_{j})\widehat{p}_{j}\right\vert \le\dfrac{4}{\pi wT}+\dfrac{Thw(E+b)}{2\pi}+\sum_{j}h_{j}|f(t_{j})|\epsilon_{j}.
$$

Indeed $|f(t)|\le2/(\pi wt^{2})$ away from zero. Inversion gives $|f|\le w/(2\pi)$, $|f'|\le bw/(2\pi)$. On the occupied subspace, centering $G$ at $E/2$ bounds the commutator with the compressed effect by $E$, so $|p'|\le E$. Multiply the derivative bound for $fp$ by the maximum midpoint distance $h/2$ and integrate.

For forward runs center the window at time $T$ after preparation. The state $\omega\circ\alpha_{T}$ has unchanged spectral support. The samples estimate $c_{T}=\int f(t)p(t+T)dt$. Its modulus can differ from $|c|$ when several frequencies pass. Both bounds apply directly to $c_{T}$.

If the spectral weight outside $[0,E]$ is at most $\eta<1$, increase each $\epsilon_{j}$ by $\sqrt{\eta}$ to estimate the coefficient of the normalized projected state. A purification and its normalized projection have squared overlap at least $1-\eta$. Diagonalizing the difference of their pure densities on their span gives trace distance at most $\sqrt{\eta}$, bounding the change in every effect probability. The projected state suffices for the width and commutator tests on the same orbit. For the unprojected coefficient add a further $\sqrt{\eta}$ to the total error since $\|f\|_{1}=1$. In each case subtract the relevant error from the estimated modulus and take the positive part. Without an interpolation bound the finite sum alone cannot certify the continuous coefficient.
