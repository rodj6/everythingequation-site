Fix a realization with ambient von Neumann algebra $M$, including any clocks, instruments and memories in the model. A unital abelian von Neumann subalgebra $F$ describes simultaneous physical records. Let $\alpha_{t}$, $t\in\mathbb{R}$, be a group of normal $*$-automorphisms of $M$, continuous against normal functionals unless stated otherwise. Define the *dynamical source*

$$
S=S(F)=\Biggl( \bigcup_{t\in\mathbb{R}}\alpha_{t}(F)\Biggr) ''.\tag{3.1}
$$

The double prime denotes the bicommutant in a faithful normal representation on $\mathcal{H}$. Normality and time translation make $S$ the smallest invariant von Neumann algebra containing $F$. The record *changes* if $P_{t}=\alpha_{t}(P)\neq P$ for some projection $P\in F$ and time $t$. Variation of $\omega(P_{t})$ in one fixed state suffices to detect change. Constancy in one state can conceal it.

### 3.1 Strict inclusion and noncommutativity

**Proposition 3.1 (Changing atomic records).**

Suppose the record changes. If $F$ is atomic, every neighborhood of zero contains a time $t$ with $\alpha_{t}(F)\not\subseteq F$. Consequently $F\subsetneq S\subseteq M$. If $S$ has a finite upper bound on the number of orthogonal nonzero projections, then $S$ is noncommutative even without continuity, for any divisible time group.

*Proof.*

Suppose $\alpha_{t}(F)\subseteq F$ on an interval about zero. For each atom $e$ and each projection $P\in F$, write $eP_{t}=\lambda_{e}(t)e$. A unit vector in the range of $e$ expresses $\lambda_{e}$ as a normal matrix coefficient. It is continuous and takes only the values zero and one, hence is constant. The atoms sum strongly to $I$, so every projection is fixed on the interval. Subdivision of time and spectral resolution give $\alpha_{t}|_{F}=\text{ id}$ for all $t$, a contradiction. For the second assertion, splitting projections would terminate in a finite partition into atoms if $S$ were abelian. With $n$ atoms, every time acts by the $n!$-th power of a permutation, hence trivially. The same argument fixes any finite-dimensional center.

□

For diffuse records a change can occur within $F$ itself (Example [3.3](/research/sounding-the-source/section-3#example-3.3)). A lower bound on the implementing energy rules out this possibility. We measure generators in angular frequency units. An *internal* implementation on $S$ means a strongly continuous unitary group $V_{t}\in S$ with $\alpha_{t}(X)=V_{t}XV_{t}^{*}$ on $S$. Its self-adjoint generator may be unbounded, with spectral projections in $S$. We call an implementation positive when its generator is nonnegative.

**Theorem 3.2 (Source and generator).**

Suppose the restriction to $S$ has a strongly continuous spatial implementation $U_{t}=e^{itG}$ with $G$ bounded below. If the record changes, then

$$
F\subsetneq S\subseteq M,\qquad S\text{\textit{ is noncommutative}}.
$$

No invariant abelian von Neumann algebra between $F$ and $M$ exists. There is a distinguished minimal positive implementation $V_{t}=e^{itG_{S}}$ internal to $S$, and

$$
S=\bigl( F\cup\{e^{itG_{S}}:t\in\mathbb{R}\}\bigr) ''.\tag{3.2}
$$

The strongly continuous unitary groups $W$ on $\mathcal{H}$ satisfying $W_{t}fW_{t}^{*}=\alpha_{t}(f)$ for all $f\in F$ and all $t$ are exactly

$$
W_{t}=V_{t}C_{t},\qquad C_{t}\in S',
$$

where $C$ is any strongly continuous unitary group in the commutant. Internal groups correspond exactly to $C_{t}\in Z(S)$, the center. Positive generators for $W$ correspond exactly to positive generators for $C$.

*Proof.*

Shift $G$ by a scalar to make it nonnegative. Apply Borchers–Arveson to $S$ [[39](/research/sounding-the-source/references#ref-39), [40](/research/sounding-the-source/references#ref-40)]. In the convention $e^{itG}$ the construction and minimality are given in [[41](/research/sounding-the-source/references#ref-41), Theorem 3.1 and pp. 234–236]. The theorem supplies $V$ with every upper spectral projection $\mathbf{1}_{[a,\infty)}(G_{S})$ dominated by the corresponding projection for every positive implementation on $\mathcal{H}$. This specifies $G_{S}$ uniquely. If $S$ were abelian this inner flow would be trivial. Every invariant von Neumann algebra containing $F$ contains $S$. The right side of ([3.2](/research/sounding-the-source/section-3#eq-3.2)) lies in $S$ and contains every translate of $F$, proving equality.

By the group law, $W_{s}$ takes $\alpha_{t}(f)$ by conjugation to $\alpha_{s+t}(f)$. Thus $W$ implements the entire flow on $S$. Consequently $C_{t}=V_{t}^{*}W_{t}$ belongs to $S'$, so it commutes with every $V_{s}$ and forms a group. The converse is immediate. The two factors have commuting spectral measures. In their joint spectral calculus the generator of $W$ is the sum of their generators. Write $x,y$ for their joint spectral coordinates. If $W$ is positive, the spectral comparison excludes $x+y<a\le x$ for each rational $a$, up to a spectral null set. Their countable union is exactly $y<0$. Thus the generator of $C$ is nonnegative. The converse follows by addition.

□

There is also an exact criterion without choosing an ambient implementation. Let $S^{\alpha}[a,\infty)$ consist of $X\in S$ for which $t\mapsto\phi(\alpha_{t}(X))$ has distributional frequency support in $[a,\infty)$ for every normal functional $\phi$ on $S$, assigning $e^{itx}$ frequency $x$. Put $\mathcal H_a=\overline{\operatorname{span}}\,S^\alpha[a,\infty)\mathcal H$. Arveson’s theorem [[41](/research/sounding-the-source/references#ref-41), Theorem 3.1] gives

$$
\mathrm{a}\text{ positive implementation exists }\quad \Longleftrightarrow\quad \bigcap_{a\in\mathbb{R}}\mathcal{H}_{a}=\{0\}.
$$

When this holds, $\mathbf{1}_{[b,\infty)}(G_{S})\mathcal{H}=\bigcap_{a<b}\mathcal{H}_{a}$. Thus the canonical energy is intrinsic to the represented flow. The flow is known if all time-labeled record operators are known, because it shifts their labels and is normal. One state’s probabilities need not specify these operators.

The proof of ([3.2](/research/sounding-the-source/section-3#eq-3.2)) works for any internal implementing group, independently of its spectrum. More generally, every von Neumann algebra containing $F$ and unitaries transporting its elements to their prescribed translates contains $S$, even if the unitaries do not form a group. The spectral bound gives existence and a canonical normalization. A lower bound on a classical energy function alone gives no such bound on an implementing generator.

No implementing group can commute with all the changing records. This leaves considerable freedom in the physical energy. On $\mathcal{H}_{0}\otimes\mathcal{K}$, generators $H_{0}\otimes I+I\otimes K$ with different ancillary spectra induce the same flow on the entire first factor and agree on all experiments confined to it. Even on a direct sum of matrix blocks, independent scalar shifts of the block energies are invisible. None of these ambiguities requires an exterior to the physical realization.

**Example 3.3 (A moving classical clock).**

Translation on $L^{\infty}$ of a circle with Lebesgue measure is continuous against $L^{1}$ densities. The indicator of a semicircle generates a two-dimensional record with a strictly larger abelian source. Taking the full diffuse algebra as $F$ gives change with $F=S$. Any finite list of yes probabilities at distinct times fits such a translating model. Choose the circumference large and the initial arc short so its translates are disjoint. Start uniformly on the arc and let a fixed yes-set cover the prescribed fraction of each translate. With discrete time a permutation can flip a complete bit. Without reversibility the symmetric jump process of rate $k>0$ has $p(t)=1/2+(p(0)-1/2)e^{-2kt}$ for $t\ge0$. The bit suffices for this Markov law, whose inverse fails positivity.

### 3.2 Equilibrium and a two-time test

**Proposition 3.4 (Thermal obstruction).**

Suppose a normal state $\omega$ on $S$ satisfies the Kubo–Martin–Schwinger (KMS) condition for the restricted flow at finite inverse temperature $\beta\neq0$. If $\omega((P_{t}-P)^{2})>0$ for some record projection and time, then $S$ is noncommutative. Faithfulness makes any change sufficient.

*Proof.*

For $a,b\in S$, the KMS strip function [[42](/research/sounding-the-source/references#ref-42)] is bounded, continuous up to the boundary and holomorphic between the lines with values $\omega(a\alpha_{t}(b))$ and $\omega(\alpha_{t}(b)a)$ at $t$ and $t+i\beta$, respectively. If $S$ is abelian the boundary values coincide. Periodic continuation is entire by Morera’s theorem across the joins and constant by Liouville’s theorem. With $b=P$ and $a=P_{t}-P$ fixed, equality of the values at $t$ and zero would give $\omega((P_{t}-P)^{2})=0$. The argument applies on every invariant abelian subalgebra, so with a faithful KMS state the flow fixes the center pointwise.

□

The strip condition passes to invariant subalgebras. For a faithful normal state the uniqueness of modular dynamics [[43](/research/sounding-the-source/references#ref-43)] determines the flow at the specified $\beta$. The flow is trivial exactly when the state is tracial. Identifying this flow with physical time is the additional thermal time hypothesis [[44](/research/sounding-the-source/references#ref-44)]. Even a faithful equilibrium state need not supply an internal implementation.

**Example 3.5 (Equilibrium without an internal generator).**

Take countably many qubits in the product state with single-site density $\rho$ proportional to $e^{-h}$, $h=\operatorname{diag}(0,1)$. Write $\omega$ for this state. Represent the local matrices by left multiplication in the completion for $\|a\|_{\omega}^{2}=\omega(a^{*}a)$, with vector $\Omega=I$. Let $M$ be their von Neumann closure. Right multiplication by any local matrix is bounded by finite-dimensionality on its support, commutes with $M$, and these right multiples of $\Omega$ are dense. Thus the vector state is faithful. Sitewise conjugation by $e^{ith}$ preserves it and acts by a strongly continuous group on the completion, first on local vectors and then by density. It is KMS at $\beta=1$ by cyclicity of the finite matrix trace. To pass to $M$, approximate both arguments strongly with their adjoints by uniformly bounded local matrices using Kaplansky density. Cauchy–Schwarz and invariance give uniform convergence on both boundary lines, hence on the strip by the three-lines theorem.

Let $F$ be generated by all single-site Pauli $X_{j}$. Quarter-period translates give the Pauli $Y_{j}$ up to sign, so $S=M$. At time $\pi$ every $X_{j}$ changes sign. Yet $\|[W,X_{j}]\Omega\|\to0$ for every $W\in M$. Indeed right multiplication by $X_{j}$ has a common norm bound $\sqrt{e}$ since $X_{j}\rho X_{j}\le e\rho$ on its site. Choose a local $a$ with $a\Omega$ close to $W\Omega$. Then $[a,X_{j}]=0$ for large $j$. The error is at most $(1+\sqrt{e})\|(W-a)\Omega\|$. An implementing unitary in $M$ would give norm two, a contradiction.

**A test without a spectral or equilibrium assumption.** Use independent copies of one preparation $\omega$. The probability of disagreement in a pair of sharp Lüders readings at $s<t$ is

$$
q(s,t)=\omega\bigl( P_{s}(I-P_{t})P_{s}+(I-P_{s})P_{t}(I-P_{s})\bigr) =\omega((P_{s}-P_{t})^{2}).
$$

With $p(t)=\omega(P_{t})$, every partition $0=t_{0}<\cdots<t_{n}=T$ satisfies

$$
\max_{j}\|[P_{t_{j}},P_{t_{j+1}}]\|\ \ge\ \dfrac{|p(T)-p(0)|-\sum\nolimits_{j=0}^{n-1}q(t_{j},t_{j+1})}{n}.\tag{3.3}
$$

Indeed the change between the two marginals of a joint pair is at most its disagreement probability. Removing the first reading changes the second marginal by at most $\|[P_{s},P_{t}]\|$, since the removed off-diagonal part is $(2P_{s}-I)[P_{s},P_{t}]$. Sum over adjacent pairs. Thus a varying probability and uniformly $o(t-s)$ disagreement at short separations force a nonzero commutator on a sufficiently fine partition. For stationary marginals one can use $q(0,T)>\sum_{j}q(t_{j},t_{j+1})$, which excludes commuting translates by the union bound on their joint law. These tests require the stated instrument model. An uncontrolled invasive probe can also violate a classical consistency condition.

### 3.3 Generator identification with calibrated preparations

Assume dimension $d$, $\alpha_{t}(X)=e^{itH}Xe^{-itH}$ with unknown Hermitian $H$, and let $F$ be generated by $r$ labeled nonzero orthogonal record projections summing to $I$. One time sample consists of all their probabilities at that time on a calibrated set of fresh preparations spanning the Hermitian matrices over $\mathbb{R}$. By linear inversion this gives the translated projections as matrices. For instance, $d$ basis states and the normalized sums of each pair with relative phases $1,i$ suffice. This is a stronger preparation interface than repeated access to one unknown state.

Time-delayed process tomography has been studied in [[15](/research/sounding-the-source/references#ref-15), [16](/research/sounding-the-source/references#ref-16)]. We allow the record to generate a possibly proper subalgebra and ask for the entire equivalence class of generators in the given representation. In ([3.1](/research/sounding-the-source/section-3#eq-3.1)) write $S\simeq\bigoplus_{i}M_{n_{i}}(\mathbb{C})$, ignoring multiplicities, and put

$$
h(S)=\sum_{i}(2n_{i}-1),\qquad R=h(S)-r+1\le2d-r.
$$

**Theorem 3.6 (Finite identification of the source).**

Exact calibrated samples determine the algebra $S$, its flow and the generator class

$$
\{H+K:K=K^{*}\in S'\}
$$

under any of the following schedules, counting time zero. In the band-limited case intersect this class with the prescribed band.

1. Without a spectral bound, at most $2R+1$ adaptively chosen times suffice, using two fixed positive increments of irrational ratio.
2. For each fixed $H$, with probability one a nonadaptive schedule of $2d-r+2$ times suffices. Take $0,\tau,\ldots,(2d-r)\tau$ and $\sqrt{2}\tau$, drawing $\tau>0$ from a density.
3. If the spectral diameter of every candidate is less than $\pi/\tau$, at most $R+1$ consecutive times starting at zero with step $\tau$ suffice.

*Proof.*

We use the chain bound for matrix algebras underlying the multiplicative index estimate of Jaques and Rahaman [[45](/research/sounding-the-source/references#ref-45)]. If $\bigoplus_{i}M_{a_{i}}$ embeds unitally in $\bigoplus_{j}M_{b_{j}}$, write $b_{j}=\sum_{i}m_{ji}a_{i}$ using the multiplicities of the defining representations. Each row and column is nonempty. For $u_{j}=\sum_{i}m_{ji}$,

$$
2b_{j}-1=\sum_{i}m_{ji}(2a_{i}-1)+u_{j}-1.
$$

Thus $h$ strictly increases under every proper inclusion, since equality requires a permutation of identical blocks. It starts at $r$ and ends at most at $2d-1$.

For the first schedule retain time zero. For each retained time $s$, sample $s+\tau$ and $s+\sigma$, where $\sigma/\tau$ is irrational. Process these proposals in turn, retaining a time exactly when its record strictly enlarges the unital $*$-algebra generated so far. Process each retained time once. At most $R$ times are retained, giving the stated count. On termination both shifts take all retained generators into the final algebra, hence map it onto itself by injectivity and finite dimension. Their action is known on products and sums. The two shifts and their inverses generate a dense group of time translations. Continuity now gives exactly $S$ and its flow. Equivalently, diagonalize the two commuting unitary maps on $S$ in the Hilbert–Schmidt inner product. Each joint phase pair $(e^{i\tau\lambda},e^{i\sigma\lambda})$ singles out one real frequency $\lambda$, since a common period would contradict irrationality. This argument applies to every compatible generator.

For consecutive samples retain the initial segment up to the first step that fails to enlarge the algebra. The same argument then gives the discrete orbit algebra and the action of $\alpha_{\tau}$ there after at most $R+1$ samples. For the true generator, if distinct frequencies of $X\mapsto[H,X]$ have distinct phases at $\tau$, every $\alpha_{t}$ is a polynomial in $\alpha_{\tau}$ by finite interpolation. Hence the discrete orbit algebra is $S$. The bandwidth condition guarantees this for every candidate and the principal logarithm gives the infinitesimal law on $S$. For a random step, phase collisions for the true generator occur on a countable set. Off that set we know $S$ from the grid and have sampled $\alpha_{\sqrt{2}\tau}(F)$ inside $S$. Commuting this extra shift past the known grid action gives its action on every retained generator, hence on $S$. Even a rival with phase collisions must have these same two actions on the sampled algebra. The first argument then gives equality of the continuous flows.

Finally differentiate on a basis of the recovered algebra and solve $i[H,X]=\dot{\alpha}_{0}(X)$ as a real linear system. The homogeneous solutions are exactly the Hermitian elements of $S'$. Every such addition leaves the restricted differential equation unchanged, hence leaves all record translates unchanged. To recover $G_{S}$ itself one can solve inside $S$ and set the lowest eigenvalue in each matrix block to zero, as follows from Theorem [3.2](/research/sounding-the-source/section-3#theorem-3.2).

□

**Corollary 3.7 (A cyclic rank-one question).**

For $d\ge2$, take the binary record $P=|v\rangle\langle v|,\ I-P$ with $v$ cyclic for $H$, meaning the vectors $H^{j}v$ span $\mathbb{C}^{d}$. Under the strict diameter bound in Theorem [3.6](/research/sounding-the-source/section-3#theorem-3.6), exactly $d+1$ consecutive time samples starting at zero are needed to identify $H$ up to a scalar.

*Proof.*

This is the orbit version of the pure-state process criterion in [[16](/research/sounding-the-source/references#ref-16), Fig. 4 and Appendix B]. Cyclicity gives distinct eigenvalues and nonzero components in every eigendirection. For $U=e^{i\tau H}$, the first $d$ vectors $U^{j}v$, starting at $j=0$, form a basis by Vandermonde inversion. Consecutive vectors have nonzero overlap because the eigenphases lie in an open semicircle. Multiplying consecutive projections gives all outer products along paths up to nonzero factors, generating $M_{d}(\mathbb{C})$. One more time sample fixes conjugation by $U$ on this algebra.

With only the first $d$ samples, replace $U$ by $UV$, where $V$ fixes $v,\ldots,U^{d-2}v$ and applies a small nontrivial phase on their orthogonal complement. The observed rays agree, while the actions differ. The new eigenphases remain on an arc of length less than $\pi$ by continuity, so a Hermitian logarithm with the required bound exists. The same basis proves cyclicity.

□

Exact identifiability need not give a stable procedure. For example $H=\operatorname{diag}(0,\lambda)$ and a balanced rank-one question give arbitrarily close data at any finite fixed list of times for arbitrarily different $\lambda$. Indeed integer multiples of the time vector modulo $2\pi$ have arbitrarily large approximate periods, by taking differences along a converging subsequence on the torus. Even under a bandwidth bound, the dimension of the exact generated algebra can jump as a small coupling tends to zero. The next certificate uses quantities available after calibration.

**Proposition 3.8 (Conditioning of generator recovery).**

Suppose $\tau\operatorname{diam}(\operatorname{spec}H)\le b<\pi$ for every candidate, with $b>0$. Estimate translated record projections and their one-step translates by contractions, each within Hilbert–Schmidt error $\epsilon$ of each candidate’s values. Form $m$ words of length at most $L$ in the first estimates. Let $s>0$ be the smallest of the $d^{2}$ singular values of the matrix with their vectorizations as columns, requiring full row rank. For any two compatible generators $H,H'$,

$$
\min_{c\in\mathbb{R}}\|H-H'-cI\|_{\operatorname{HS}}\le\dfrac{4b\sqrt{m}L\epsilon}{\tau\sqrt{2d}s\sin b}.
$$

If $s>\sqrt{m}L\epsilon$, every compatible source is the full matrix algebra.

*Proof.*

Each estimated word and its shifted version have error at most $L\epsilon$ by telescoping contractions. Thus conjugation at time $\tau$ for a compatible model carries each estimated column to within $2L\epsilon$ of its estimated shift. The two conjugation maps consequently differ in Hilbert–Schmidt norm as superoperators by at most $4\sqrt{m}L\epsilon/s$, by right inversion. The true column matrix differs from the estimated one by at most $\sqrt{m}L\epsilon$ in operator norm, giving the rank assertion.

On phases $x,y\in[-b,b]$, $|x-y|\le(b/\sin b)|e^{ix}-e^{iy}|$. Apply this to the eigenvalues of $\tau[H,\cdot]$ and $\tau[H',\cdot]$, squaring and weighting by the squared overlaps of their orthonormal eigenbases. The sums give the squared Hilbert–Schmidt distances before and after exponentiation, as seen by taking matrix elements between the two bases. For Hermitian $K$, $\|[K,\cdot]\|_{\operatorname{HS}}^{2}=2d\min_{c}\|K-cI\|_{\operatorname{HS}}^{2}$ by summing squared eigenvalue differences. Combining the estimates proves the claim.

□

A timing error bounded by $\delta$ costs at most $(b/\tau)\sqrt{\operatorname{rank}P}\delta$ in the calibrated projection error, by integrating the commutator in an energy basis. Errors from preparation and probability inversion must also be included in $\epsilon$. The certificate bounds the diameter of a nonempty compatible set. The number of sample times alone says nothing about the repetitions needed to resolve a weak coupling.

**Two comparisons with field theory.** If an accessible von Neumann algebra $N\subseteq M$ contains a unitary group implementing $\alpha_{t}$ on $M$, conjugation gives $\alpha_{t}(N)=N$. Its translates therefore generate only $N$. This elementary implication is related to boundary unitarity in gravitational models [[46](/research/sounding-the-source/references#ref-46)]. It does not imply that $N=M$. The timelike tube theorem concerns a different equality. In the field theory on an analytic spacetime of Strohmaier and Witten [[47](/research/sounding-the-source/references#ref-47), Theorem 5.3], assume there is an analytic vector whose polynomial field orbit is dense in the common domain for its graph topology. The local algebra of an open set then equals that of its timelike tube envelope, obtained by deforming timelike curves with fixed endpoints. These statements concern whole algebras. To determine which of their observables can be measured with a given record we must also specify the instrument.
