A delay scan can constrain both mean energy and coherent width. The energy bound assumes a floor for the generator of the *implementing* evolution. The frequency bound concerns the matrix sizes in the *observed* *algebra*. Throughout, $N\ge2$ is an integer and $B(x,y)=(\sqrt{xy}+\sqrt{(1-x)(1-y)})^{2}$.

### B.1 Mean energy from imperfect returns

Consider a time-independent self-adjoint Hamiltonian $H\ge E_{0}I$, a common density operator $\rho$, delay spacing $\Delta>0$ and one effect $0\le P\le I$. Write

$$
X=(H-E_{0}I)\Delta/\hbar,\qquad p_{j}=\operatorname{tr}(\rho e^{ijX}Pe^{-ijX}).
$$

For an unbounded positive observable the expectation is its spectral integral, possibly infinite. The minimum for an isolated unit peak belongs to the theory of orthogonal state evolution [[79](/research/sounding-the-source/references#ref-79), [80](/research/sounding-the-source/references#ref-80)]. The correction for imperfect returns uses only binary probabilities.

**Theorem B.1 (Energy cost of a sampled response).**

For $1\le k<N$ put

$$
b_{k}=\dfrac{-2\pi}{N(1-e^{-2\pi ik/N})},\qquad h_{k}=\dfrac{i+(N-k)b_{k}}{N},\qquad h_{0}=\pi(1-1/N).
$$

Without any bound on width,

$$
\operatorname{tr}(\rho X)\ \ge\ \max\Biggl\{ 0,\ h_{0}-2\sum_{k=1}^{N-1}|h_{k}|\sqrt{B(p_{0},p_{k})}\Biggr\} .\tag{B.1}
$$

If $p_{0}=1$ and $p_{1}=\cdots=p_{N-1}=0$, the minimum is $h_{0}$. For these data equality holds precisely when the distribution of $X$ in $\rho$ is uniform on $2\pi j/N$, $0\le j<N$.

*Proof.*

We first construct a minorant of the ramp on the positive half-line. Set $x_{j}=2\pi j/N$, $h_{-k}=\overline{h_{k}}$, and

$$
T(x)=\sum_{|k|<N}h_{k}e^{ikx}.
$$

The normalized discrete Fourier coefficients of the values $x_{j}$ are $h_{0}$ at zero and $b_{k}$ elsewhere. Indeed, differentiating $\sum_{j=0}^{N-1}z^{j}=(1-z^{N})/(1-z)$ at a nontrivial $N$th root gives $\sum_{j}jz^{j}=-N/(1-z)$. Since $\overline{b_{N-k}}=b_{k}$, the two coefficients in each nonzero residue class satisfy

$$
h_{k}+h_{k-N}=b_{k},\qquad ikh_{k}+i(k-N)h_{k-N}=-1.
$$

Thus $T(x_{j})=x_{j}$, while $T'(x_{j})=1$ for $1\le j<N$ and $T'(0)=1-N$.

Let $D(x)=x-T(x)$. Its derivative vanishes at the $N-1$ nonzero nodes. Rolle’s theorem gives at least one further zero in each $(x_{j},x_{j+1})$, $0\le j<N-1$. These $2N-2$ zeros exhaust the degree bound in a period, counting multiplicity. Indeed $e^{i(N-1)x}D'(x)$ is a polynomial in $e^{ix}$ of degree at most $2N-2$, nonzero since $D'(0)=N$. Every zero is therefore simple. Between successive nodes $D$ increases and then decreases, with both endpoint values zero. After the last node it increases up to $2\pi$. Since $D(x+2\pi)=D(x)+2\pi$, we have $T(x)\le x$ for $x\ge0$, with equality only at the listed nodes.

Let $\xi$ purify $\rho$, extending the operators by the identity on the purifying space. Put $m_{k}=\operatorname{tr}(\rho e^{ikX})$. Split $\langle e^{-ikX}\xi,\xi\rangle$ using $P+(I-P)$ and apply Cauchy–Schwarz after taking the two positive square roots. This gives

$$
|m_{k}|\le\sqrt{p_{0}p_{k}}+\sqrt{(1-p_{0})(1-p_{k})}.
$$

Integrating the minorant against the spectral distribution gives $\operatorname{tr}(\rho X)\ge h_{0}+2\operatorname{Re}\sum_{k=1}^{N-1}h_{k}m_{k}$. This and positivity prove ([B.1](/research/sounding-the-source/appendix-b#eq-B.1)).

For the isolated peak the first $N-1$ moments vanish. Equality requires support on the contact set of the minorant. Discrete Fourier inversion then gives mass $1/N$ at each node. Conversely this distribution has mean $h_{0}$. For attainment take $X=\operatorname{diag}(x_{0},\ldots,x_{N-1})$ and let $\rho$ and $P$ both project onto the normalized constant vector. Root orthogonality gives the required probabilities.

□

Multiply ([B.1](/research/sounding-the-source/appendix-b#eq-B.1)) by $\hbar/\Delta$ for the mean energy above the specified floor. The bound includes all equipment in $H$ and leaves degeneracies and the unoccupied spectrum free. In the attaining example, raising one occupied level of $X$ by $2\pi\ell$ for a positive integer $\ell$ preserves every sampled power and increases the mean by $2\pi\ell/N$. Thus even infinitely many integer samples need not bound the mean from above. For example, replacing $\Omega$ by $\Omega+2\pi/\Delta$ preserves the return $(1+\cos\Omega t)/2$ on the grid. At $\Delta/2$ the two probabilities are complementary.

### B.2 A finite frequency witness

Return to the fixed-center hypotheses of Lemma [7.4](/research/sounding-the-source/section-7#lemma-7.4). In each pure component the step is a unitary $U$ in dimension at most $q$, with $\beta(A)=U^{*}AU$ and effect $P$. The mixture weights remain fixed. Sample $2N-1$ delays $0,\ldots,2N-2$ in units of $\Delta$, labeling the midpoint by zero. Absorb the first $N-1$ steps into the state $\omega$, so $p_{j}=\omega(\beta^{j}(P))$. Negative labels require no backward evolution. Define

$$
a_{k}=\sum_{j=1-N}^{N-1}\dfrac{N-|j|}{N^{2}}p_{j}e^{-2\pi ijk/N},\qquad L=\dfrac{1}{2}\sum_{k=1}^{N-1}|a_{k}|.\tag{B.2}
$$

The triangular weights distribute arbitrary frequencies over finitely many bins without increasing the sum of absolute coefficients.

**Theorem B.2 (Finite spectral bound and recurrence).**

Put $G_{q}=\sqrt{q-1}/4$. Take $M_{q}=G_{q}$ except that $M_{3}=1/3$. Then $L\le M_{q}$. For any integers $j,m$,

$$
|p_{j+mN}-p_{j}|\le\min\{1,\ 4|m|N\sqrt{M_{q}(M_{q}-L)}\}.\tag{B.3}
$$

For $q\ge2$ set $c=1/(2\sqrt{q-1})$. Every effect $A$ in the same algebra obeys

$$
|\omega(\beta^{N}(A)-A)|\le\min\{1,\ 4N\sqrt{(G_{q}-L)/c}\}.\tag{B.4}
$$

At $q=4$, equality $L=\sqrt{3}/4$ forces blocks of size four and a scalar $U^{N}$ almost surely under the state weights.

*Proof.*

In one component choose an eigenbasis $Ue_{a}=e^{i\theta_{a}}e_{a}$. For the state vector $\psi$ set $u_{a}=|\psi_{a}|$, $c_{ab}=\bar{\psi}_{a}P_{ab}\psi_{b}$ and $\nu_{ab}=\theta_{b}-\theta_{a}$. The response is $\sum_{a,b}c_{ab}e^{ij\nu_{ab}}$. Pad smaller blocks to size $q$ using zeros for the state and effect and arbitrary extra eigenphases. On ordered pairs $a\neq b$ put $x_{ab}=u_{a}|P_{ab}|$ and $y_{ab}=u_{b}$. Since $P^{2}\le P$,

$$
\|x\|_{2}^{2}=\sum_{a}u_{a}^{2}\bigl( (P^{2})_{aa}-P_{aa}^{2}\bigr) \le\tfrac{1}{4},\qquad \|y\|_{2}^{2}=q-1.
$$

Hence $T=\sum_{a\neq b}|c_{ab}|=\langle x,y\rangle\le2G_{q}$. In dimension three each nontrivial projection has rank one or rank-one complement. Take a unit vector $v$ spanning that ray and put $t_{a}=u_{a}|v_{a}|$. Then

$$
T=\Bigl( \sum_{a}t_{a}\Bigr) ^{2}-\sum_{a}t_{a}^{2}\le\tfrac{2}{3}\Bigl( \sum_{a}t_{a}\Bigr) ^{2}\le\tfrac{2}{3}.
$$

The trivial projections give zero. Integrate the spectral projections $\mathbf{1}_{[s,1]}(P)$ over $0<s<1$ and apply convexity to get the same bound for every effect. Thus $T\le2M_{q}$.

The triangular kernel is

$$
W(v)=\left\vert \dfrac{1}{N}\sum_{\ell=0}^{N-1}e^{i\ell v}\right\vert ^{2}=\sum_{|j|<N}\dfrac{N-|j|}{N^{2}}e^{ijv}.
$$

Its $N$ translates by $2\pi k/N$ are nonnegative and sum to one by root orthogonality. A frequency $\nu_{ab}$ contributes $c_{ab}W(\nu_{ab}-2\pi k/N)$ to bin $k$. Constants contribute only to bin zero. Set $D=\sum_{a\neq b}|c_{ab}|W(\nu_{ab})$ in each component. The triangle inequality and averaging give

$$
2L\le\mathbb{E}(T-D),\qquad \mathbb{E}(2M_{q}-T+D)\le2(M_{q}-L).\tag{B.5}
$$

In particular $L\le M_{q}$. The geometric sum identity gives

$$
|e^{iNv}-1|^{2}=4N^{2}\sin^{2}(v/2)W(v).
$$

Telescope over $|m|$ periods, then apply Cauchy–Schwarz with weights $|c_{ab}|$ over pairs and components. The response changes by at most $2|m|N\sqrt{\mathbb{E}T\mathbb{E}D}$. Using $\mathbb{E}T\le2M_{q}$ and $\mathbb{E}D\le2(M_{q}-L)$ gives ([B.3](/research/sounding-the-source/appendix-b#eq-B.3)).

To control other effects, use $G_{q}$ even in dimension three. The same norm calculation gives $\|x-cy\|_{2}^{2}\le 2c(2G_{q}-T)$. Put $z_{a}=e^{iN\theta_{a}}$, $d_{ab}=|z_{a}-z_{b}|$ and $R=\sum_{a\neq b}y_{ab}^{2}d_{ab}^{2}$. Since $d_{ab}\le2$ and $c^{2}y^{2}\le(x-cy)^{2}+2cxy$ entrywise,

$$
c^{2}R\le4\|x-cy\|_{2}^{2}+2c\sum_{a\neq b}x_{ab}y_{ab}d_{ab}^{2}\le8c(2G_{q}-T+N^{2}D).
$$

Thus $\mathbb{E}R\le16N^{2}(G_{q}-L)/c$ by ([B.5](/research/sounding-the-source/appendix-b#eq-B.5)) with $G_{q}$. For $\lambda=\sum_{b}u_{b}^{2}z_{b}$, Jensen’s inequality gives $\max_{a}|z_{a}-\lambda|^{2}\le R$. The commutator of $U^{N}$ and $A$ equals that of $U^{N}-\lambda I$ and $A-I/2$, so $\|\beta^{N}(A)-A\|\le\sqrt{R}$ on the block. The mean squared norm of the change is at most $\mathbb{E}R$, giving ([B.4](/research/sounding-the-source/appendix-b#eq-B.4)) by Cauchy–Schwarz. A sector of small weight can still have large error.

At the four-dimensional cap, $D=0$ and $x=cy$ almost surely. If any $u_{a}=0$, then $x_{ab}=0$ for all $b\neq a$, forcing all $u_{b}=0$. Thus no block was padded. Interchanging $a,b$ gives equal $u_{a}$, hence $u_{a}=1/2$ and $|P_{ab}|=1/(2\sqrt{3})$ off the diagonal. Equality in the row estimate gives $P_{aa}=1/2$. For every $a\neq b$, $W(\nu_{ab})=0$. Each gap is therefore a nonzero grid residue modulo $2\pi$, so $U^{N}$ is scalar.

□

**Corollary B.3 (Other observables at the sharp three-level cap).**

Under the hypotheses of Theorem [B.2](/research/sounding-the-source/appendix-b#theorem-B.2) at $q=3$, every effect $A$ in the same algebra satisfies

$$
|\omega(\beta^{N}(A)-A)|\le4\sqrt{3}N\sqrt{1/3-L}.
$$

At $L=1/3$ the occupied blocks have size three and $U^{N}$ is scalar almost everywhere for the state weights.

*Proof.*

The bound ([B.4](/research/sounding-the-source/appendix-b#eq-B.4)) leaves slack here. After padding to three dimensions, refine each component by drawing a threshold $\tau$ uniformly in $(0,1)$ and using the projection $\mathbf{1}_{[\tau,1]}(P)$. The original probabilities are averages over the refinement, so ([B.5](/research/sounding-the-source/appendix-b#eq-B.5)) applies with $T,D$ evaluated after refinement. Neither $U$ nor the state changes.

Put $\eta=2/3-T$. For any two distinct indices $a,b$, let $l$ denote the third index. For a nontrivial projection use the $t_{a}$ of the preceding proof, with $s=\sum_{a}t_{a}\le1$. Then

$$
\eta+2t_{a}t_{b}=2/3-2t_{l}(t_{a}+t_{b})\ge2/3-s^{2}/2\ge1/6.
$$

As $d_{ab}^{2}\le4$ and $d_{ab}^{2}\le4N^{2}W(\nu_{ab})$,

$$
d_{ab}^{2}\le24\eta+12t_{a}t_{b}d_{ab}^{2}\le24\eta+24N^{2}D,
$$

where both ordered pairs contribute to $D$. This also holds for the zero and identity projections since $\eta=2/3$ there. Subtracting $z_{a}I$ from $U^{N}$ for any one $a$ in the commutator bounds the squared change in block norm by $\max_{a,b}d_{ab}^{2}$. Its mean is at most $24N^{2}\mathbb{E}(\eta+D)\le48N^{2}(1/3-L)$, giving the claim by Cauchy–Schwarz. At the cap, $\eta=0$ almost surely. Equality in $T=s^{2}-\sum_{a}t_{a}^{2}\le2s^{2}/3\le2/3$ forces $t_{a}=1/3$ for each $a$, excluding padded blocks, and the bound on $d_{ab}^{2}$ makes every phase separation zero.

□

**Finite precision.** Suppose each probability in ([B.2](/research/sounding-the-source/appendix-b#eq-B.2)) has absolute error at most $\epsilon$. Fold the indices modulo $N$. The weights in each residue sum to $1/N$, so the $a_{k}$ are normalized Fourier coefficients of $N$ numbers with errors at most $\epsilon$. Parseval gives $\sum_{k}|\Delta a_{k}|^{2}\le\epsilon^{2}$, whence

$$
|\Delta L|\le\tfrac{1}{2}\sqrt{N-1}\epsilon.
$$

Use a simultaneous lower confidence bound for $L$ in the recurrence estimates and allow separately for future measurement errors.

### B.3 Sharp examples and limits of rigidity

Use step eigenvalues $e^{-2\pi i\ell_{a}/N}$ and a normalized constant input unless specified otherwise. Width one gives a constant. At width two take labels $0,1$ and project onto the input. Then $p_{j}=(1+\cos(2\pi j/N))/2$, giving $L=1/4$ for $N\ge3$. At width three take $N=7$, labels $0,1,3$ and again project onto the input. The ordered differences cover each nonzero residue once, each with coefficient $1/9$. Thus $L=1/3$, with $p_{0}=1$ and $p_{j}=2/9$ off the zero residue.

At width four take $N=13$, labels $0,1,4,6$, and

$$
C=\begin{pmatrix} 0 & 1 & 1 & 1 \\ -1 & 0 & 1 & -1 \\ -1 & -1 & 0 & 1 \\ -1 & 1 & -1 & 0 \end{pmatrix},\qquad P=\tfrac{1}{2}(I+iC/\sqrt{3}).
$$

Since $C^{\mathsf{T}}=-C$ and $CC^{\mathsf{T}}=3I$, $P$ is a projection. Positive differences cover $1,\ldots,6$ once each. The twelve nonconstant bins have magnitude $1/(8\sqrt{3})$, giving $L=\sqrt{3}/4$. Mixing in a constant response at fraction $1-v$ scales $L$ by $v$, still excluding width three for $v>4/(3\sqrt{3})$.

With the constant input the nonconstant coefficients are imaginary, so $p_{j}+p_{-j}=1$. Replace the input by $(1,e^{i\pi/6},e^{i\pi/6},-i)/2$. The bin magnitudes are unchanged and $p_{0}=1/2$. The three real contributions incident on label zero cancel by $2\sin(\pi/6)-1=0$, and the other three cancel in pairs or vanish. The coefficient at gap one now has a nonzero real part, ruling out complement symmetry by Fourier inversion. Equality can therefore force a period while leaving the waveform undetermined.

The square-root order in ([B.3](/research/sounding-the-source/appendix-b#eq-B.3)) is necessary. For fixed $N\ge3$ take a balanced qubit with input and measurement axes a quarter turn apart on the equator, oriented so that $p_{j}=(1+\sin((2\pi/N+\epsilon)j))/2$. At zero detuning $L=1/4$. At every grid point $W'$ vanishes, by maximality at zero and nonnegativity at the other nodes. The bins therefore change by $O(\epsilon^{2})$, yet $|p_{N}-p_{0}|=|\sin(N\epsilon)|/2$ is of first order.

**Comparison with a single band.** The trajectory attaining Proposition [7.5](/research/sounding-the-source/section-7#proposition-7.5) at width four has harmonics at $\pm\Omega$ and $\pm3\Omega$. Sampling at $N\ge7$ equal steps per period puts them in distinct nonzero bins, so the triangular weights give

$$
L=\dfrac{1}{2\sqrt{3}}+\dfrac{1}{12\sqrt{3}}=\dfrac{7}{12\sqrt{3}}>\dfrac{1}{3}.
$$

For this trajectory the finite scan excludes width three without a frequency bound on competing models.
