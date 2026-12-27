At a fixed heat time the common part of two depths cancels in a ratio. If the heat is first averaged over an interval of known positive rational length, both integer depths can be read in a single unequal ratio. We specify the averaging and the algebra before proving this assertion.

### 6.1 Characters and generators

Write $E$ for a representative of the depth class, with list $e_{1},\ldots,e_{r}$. For $s=t+i\theta$ the complex trace is

$$
Z(s)=\operatorname{Tr}e^{-sE}=P(e^{-s})=\sum_{j}m_{j}e^{-sj}.
$$

It is entire. The positive real axis gives heat, the imaginary axis gives the trace of the linear coherent group, and $Z(0)=r$. The limit on the positive real axis at infinity is $m_{0}$. For example $Z(t)$ for all $t>0$ determines $P$ since distinct polynomials agree at only finitely many arguments. Alternatively

$$
m_{j}=\dfrac{1}{2\pi}\int_{0}^{2\pi}Z(i\theta)e^{ij\theta}d\theta
$$

by integration term by term. For $r>0$ either entire record divided by $r$ determines exactly the fractions $m_{j}/r$. The integral lists in this case are all the positive integer multiples of the list of multiplicities with common divisor one.

**Proposition 6.1 (Choice of scale).**

Suppose that at each $t\ge0$ a complex scalar trace on classes is additive under direct sum, multiplicative under tensor product and unital. Write $g_{t}(j)$ for its value on a single depth $j$. Suppose also that $g_{0}(j)=1$, that $t\mapsto g_{t}(j)$ is continuous and that $g_{s+t}(j)=g_{s}(j)g_{t}(j)$. Then

$$
g_{t}(j)=e^{\lambda tj}
$$

for one $\lambda\in\mathbb{C}$. The positive contractive choices on single depths are precisely the real $\lambda\le0$. The choices of modulus one there have $\operatorname{Re}\lambda=0$.

*Proof.*

Expansion into monomials gives evaluation at $c_{t}=g_{t}(1)$ and $g_{t}(j)=c_{t}^{j}$. A zero of $c_{t}$ would give zeros at $2^{-n}t$, contrary to $c_{0}=1$. Near zero take a continuous logarithm with value zero at zero. Its additive defect on a small triangle $s,t\ge0,\ s+t\le b$ is continuous with values in $2\pi i\mathbb{Z}$ and vanishes at the origin. Subdivision at rational fractions of $b$, then continuity, give the logarithm $\lambda t$ there. Subdivision of any longer interval proves the formula globally. Testing depth one gives both restrictions and the formula gives the converses.

□

A calibration such as $g_{1}(1)=e^{-1}$ in the positive case fixes the heat scale. A phase observed at one time has a further ambiguity.

**Proposition 6.2 (The bounded phase obstruction).**

Let $h$ be real on the nonnegative integers. If the phases $e^{-ith(j)}$ respect addition of depths by multiplication at all times, or at two positive times with irrational ratio, then $h(j)=jh(1)$. A bounded such symbol vanishes. More generally a bounded $h$ with $|h(a+b)-h(a)-h(b)|\le\epsilon$ for all $a,b$ has $\sup_{j}|h(j)|\le\epsilon$, sharply.

*Proof.*

At time $t>0$ every additive defect belongs to $(2\pi/t)\mathbb{Z}$. Two indicated lattices intersect in zero. Induction now gives the linear formula, including $h(0)=0$. With additive error, induction gives $|h(nj)-nh(j)|\le(n-1)\epsilon$. Divide by $n$ and let $n$ tend to infinity. Equality is attained by $h(0)=0$ and $h(j)=\epsilon$ for $j>0$.

□

In particular a nondecreasing step of height $2\pi/t$ off zero gives the identity phase at the specified time $t$. On a fixed finite list one can cap a linear symbol above the largest depth. A uniform cap over all tensor powers of a positive depth is a different condition. In the bounded convention of [[8](/research/arithmetic-spectral-bridge/references#ref-8), Definition 6.1 and Example 6.2] the function $2\arctan(x)/\pi$ is an admissible choice. For instance $x/(1+x)$ is another. Either is nontrivial on every nonzero nonnegative carrier. The resulting coherent group is fixed once the symbol is chosen [[8](/research/arithmetic-spectral-bridge/references#ref-8), Corollary 8.5]. Commutation alone permits an arbitrary Hermitian block in a repeated eigenspace. Invariance under all unitaries of that block would force a scalar there, by diagonal phases followed by permutations, and would still leave its value to be chosen. Requiring the coherent trace to be the continuation of the calibrated heat trace to imaginary time selects the linear trace above.

### 6.2 Integrating before taking ratios

For $T>0$ put

$$
f_{T}(x)=\int_{0}^{1}e^{-Txu}du=\begin{cases} (1-e^{-Tx})/(Tx) & x>0, \\ 1 & x=0, \end{cases}\qquad G(u)=-\log f_{1}(u).\tag{9}
$$

The integral gives both the continuous value at zero and the limit $f_{0}(x)=1$. For each $T>0$, $f_{T}$ decreases strictly on the nonnegative ray. Thus $G$ increases strictly from zero to infinity. For $V=f_{T}(E)$ the trace is

$$
\operatorname{Tr}V=\sum_{j}m_{j}f_{T}(j)=\dfrac{1}{T}\int_{0}^{T}Z(t)dt.
$$

It is additive. On the tensor of two depth-one lines the excess over the product of the averages is $f_{T}(2)-f_{T}(1)^{2}=\operatorname{Var}(e^{-TU})>0$ for a uniform $U$ on $[0,1]$. Both factors use the same time. Independent times would give the product.

**Lemma 6.3 (Concatenation of intervals).**

At each depth $j$, a total reading $B_{T}(j)$ with $B_{0}(j)=0$ and initial right derivative one satisfies

$$
B_{S+T}(j)=B_{S}(j)+e^{-Sj}B_{T}(j)\qquad (S,T\ge0)
$$

if and only if $B_{T}(j)=Tf_{T}(j)$.

*Proof.*

An increment of length $v>0$ ending or starting at $S>0$ gives the one-sided quotients $e^{-(S-v)j}B_{v}(j)/v$ and $e^{-Sj}B_{v}(j)/v$. Both tend to $e^{-Sj}$. Integration gives the result, and splitting the integral verifies the law.

□

For example $Te^{-Tj/2}$ has the same initial derivative and samples only the midpoint. It differs at positive depths by strict convexity of the heat response as a function of time.

**Proposition 6.4 (The full matrix experiment).**

Take $r>0$ and a positive definite readout $V$ on the whole depth space with eigenvalues $v_{i}$. On its complex matrix algebra with inner product $\langle X,Y\rangle=\operatorname{Tr}(X^{*}Y)$ set

$$
\rho=V/\operatorname{Tr}V,\qquad \Delta_{\rho}X=\rho X\rho^{-1}.
$$

This operator is positive definite and self-adjoint, with ordered list $v_{i}/v_{l}$ for $1\le i,l\le r$. Its logarithm acts by $X\mapsto(\log V)X-X(\log V)$.

*Proof.*

In an orthonormal eigenbasis $u_{i}$, the matrices $u_{i}u_{l}^{*}$ form an orthonormal basis. Left and right multiplication give the indicated positive real eigenvalue on each matrix unit. Taking logarithms in this basis gives the difference formula.

□

With both density matrices equal to $\rho$, this is the standard relative modular operator on Hilbert–Schmidt space [[32](/research/arithmetic-spectral-bridge/references#ref-32), p. 526, after (1)]. The finite matrix calculation of [[8](/research/arithmetic-spectral-bridge/references#ref-8), Theorem 9.1] extends here to rank one before deleting any pairs. A positive scalar multiplying $V$ cancels. Restriction to the diagonal algebra in this basis gives only ones. With $V=e^{-TE}$ the logarithms are $T(e_{l}-e_{i})$, unchanged by a common translation of the list. With $V=f_{T}(E)$ they are

$$
L_{T}(e_{i},e_{l})=G(Te_{l})-G(Te_{i}).\tag{10}
$$

An entire calibrated matrix $f_{T}(E)$ in a given frame would recover $E$ in that frame by applying $f_{T}^{-1}$ to its eigenvalues. We next discard the frame and even the individual $v_{i}$, retaining only a histogram of the ratios.
