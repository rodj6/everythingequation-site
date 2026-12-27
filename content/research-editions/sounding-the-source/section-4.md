Prepare fresh copies of a state $\rho$ at time zero. Unless stated otherwise, the Hamiltonian $H$ and the instrument are known. We absorb $\hbar$ into $H$ and write $\alpha_{t}(X)=e^{itH}Xe^{-itH}$. The time before the first reading and the delays between readings can be chosen independently.

### 4.1 A passive obstruction

Suppose a single reading has effects $F_{1},\ldots,F_{r}$ summing to $I$. If $H$ has $r+1$ orthonormal eigenvectors, even the probabilities $\operatorname{tr}(\rho\alpha_{t}(F_{j}))$ at all real times fail to distinguish some orthogonal stationary states. To see this, form the real matrix whose $j$th row lists the diagonal entries of $F_{j}$ on those eigenvectors. Each column sums to one. The kernel contains a nonzero real vector, and its entries sum to zero. Normalizing the positive and negative parts separately gives the populations of the two states.

The eigenvalues need not be distinct. In dimension $d$, if the energy multiplicities are $m_{\lambda}$, the stationary Hermitian matrices have real dimension $\sum_{\lambda}m_{\lambda}^{2}$. At least $\sum_{\lambda}m_{\lambda}^{2}-r$ independent directions in this space annihilate every reading. Each such direction is traceless, so a small perturbation of $I/d$ in either direction gives indistinguishable states.

For a binary reading the span of the orbit, including $I$, therefore has dimension at most $d^{2}-d+2$. This obstruction is familiar from the work of Merkel et al. [[7](/research/sounding-the-source/references#ref-7)] and Kech [[8](/research/sounding-the-source/references#ref-8), Proposition III.1]. Suppose the spectrum is simple and all nonzero ordered gaps $E_{i}-E_{j}$ are distinct. For an effect $F_{1}$ the dimension is then

$$
2\#\{i<j:(F_{1})_{ij}\neq0\}+\dim\operatorname{span}\{I,\operatorname{diag}F_{1}\}.
$$

Indeed, one can separate the frequencies by linear combinations of readings. For $N$ distinct frequencies $\omega$, choose a small step $h>0$ such that the phases $e^{ih\omega}$ are distinct. Sampling at $0,h,\ldots,(N-1)h$ gives an invertible Vandermonde matrix. Any open interval also suffices, by analyticity of exponential polynomials. Throughout, the complex span of Hermitian effects is the complexification of their real span.

### 4.2 A second reading

Let $P$ represent a sharp binary question, put $Q=I-P$ and write $P_{t}=\alpha_{t}(P)$. In the measurement frame the unnormalized Lüders update for outcome $A\in\{P,Q\}$ is $\rho\mapsto A\rho A$. For first time $t$ and delay $s$, the first yes and the two joint events ending in yes have effects

$$
P_{t},\qquad \alpha_{t}(PP_{s}P),\qquad \alpha_{t}(QP_{s}Q).\tag{4.1}
$$

These probabilities determine the full table. With $X=P_{s}$ we have

$$
PXP-QXQ=PX+XP-X,\qquad D_{P}(X):=PXP+QXQ=X-[P,[P,X]].\tag{4.2}
$$

The sum $D_{P}(X)$ describes a first reading whose answer is discarded. Omitting the reading gives $X$. The difference is self-adjoint and changes sign under conjugation by $2P-I$, so its expectation can have either sign whenever it is nonzero. Since $[P,X]=(2P-I)[P,[P,X]]$, the supremum of the absolute probability change over all states is $\|[P,X]\|$. Indeed vector states suffice to compute the norm of a self-adjoint operator. Thus for $F=\operatorname{span}\{I,P\}$ the source is abelian exactly when the probability is unchanged for every state and every nonnegative delay. Translating the earlier of any two times to zero reduces their commutator to this test. The calibration of the first operation matters here. Other interventions can also disturb a later answer, as in tests of no signalling in time [[48](/research/sounding-the-source/references#ref-48)].

**Theorem 4.1 (Two readings).**

In dimension $d\ge3$, suppose $H$ has simple spectrum and distinct nonzero ordered gaps, and $P_{ij}\neq0$ for all $i\neq j$ in the energy basis. Then the joint laws ([4.1](/research/sounding-the-source/section-4#eq-4.1)) determine every state. These hypotheses hold almost surely when the law of $H$ is absolutely continuous on the Hermitian matrices and $P$ is independently drawn from the invariant distribution on projections of any fixed rank from $1$ to $d-1$. Almost surely, the last answers alone also suffice if one allows zero delay or single readings.

*Proof.*

Frequency separation in the first marginal supplies every off-diagonal matrix unit $e_{ij}$. Add the single effect $P_{t+s}$ to the difference of the two joint effects in ([4.1](/research/sounding-the-source/section-4#eq-4.1)). By ([4.2](/research/sounding-the-source/section-4#eq-4.2)) this gives $\alpha_{t}(PP_{s}+P_{s}P)$. Select frequency zero in $t$ and then frequency $E_{i}-E_{j}$ in $s$ to obtain

$$
|P_{ij}|^{2}(e_{ii}+e_{jj}).
$$

Adding two pair sums on a triangle and subtracting the third isolates twice a diagonal unit. This gives every diagonal.

Coincidences between eigenvalues or between distinct ordered gaps occur on null sets, since the ordered eigenvalues have a density. On the connected manifold of fixed-rank projections, the squared modulus of each off-diagonal entry is real analytic and nonzero somewhere. Indeed, rotate an occupied coordinate of a diagonal projection towards an unoccupied one. Thus all off-diagonal entries are nonzero almost surely.

When the first answer is discarded, zero delay gives the single effects. It remains to recover the traceless diagonal subspace. The same frequency analysis of $\alpha_{t}(D_{P}(P_{s}))$ gives $P_{ij}\operatorname{diag}D_{P}(e_{ij})$ for $i\neq j$. To test the rank of the diagonals alone, start from a coordinate projection $P_{0}'$ of the chosen rank and put $P=e^{\epsilon K}P_{0}'e^{-\epsilon K}$, where $K$ is skew-Hermitian with all entries between the two groups nonzero. For $i$ occupied and $j$ unoccupied at zero,

$$
\operatorname{diag}D_{P}(e_{ij})=P_{ji}(e_{ii}-e_{jj})+O(\epsilon^{2}).
$$

Indeed, in $D_{P}(e_{ij})=e_{ij}+2Pe_{ij}P-Pe_{ij}-e_{ij}P$, the second term contributes at first order only to diagonal entry $i$. The last two terms contribute at $j$ and $i$, respectively. Each $P_{ji}$ has a nonzero linear term. Along the edges of a spanning tree of the complete bipartite graph the diagonal differences form a basis of the traceless diagonals. The corresponding minor of size $d-1$ therefore has a nonzero leading coefficient in $\epsilon$. Real analyticity gives the required rank almost surely, simultaneously with nonvanishing of every $P_{ij}$ for $i\neq j$.

□

If the first time is fixed, every history effect is block diagonal relative to the first projection, even with arbitrary subsequent operations and classical feedback. This is the obstruction behind the sharp-instrument result of Zhuravlev and Filippov [[12](/research/sounding-the-source/references#ref-12), Theorem 1 and Propositions 1–2]. Theorem [4.1](/research/sounding-the-source/section-4#theorem-4.1) uses variation of the first time to overcome it. Keeping the first answer can also halve the number of settings.

### 4.3 Minimum numbers of settings and delays

A setting is a fixed ordered pair of times or a single reading at a fixed time, repeated on fresh preparations. We count only positive inter-reading intervals as delays. The aim is to distinguish all states by their exact probabilities.

**Theorem 4.2 (Optimal counts for one ray).**

Under the hypotheses of Theorem [4.1](/research/sounding-the-source/section-4#theorem-4.1), suppose $P$ has rank one, interchanging the two labels if necessary. Write $r_{0}=\dim\operatorname{span}\{I,\operatorname{diag}P\}$. With free choice of the first time and access to single readings, the minimum number of distinct delays is $d-r_{0}$, whether or not the first answers are kept. With unrestricted delays the minimum number of settings is $\lceil(d^{2}-1)/2\rceil$ for full tables and $d^{2}-1$ for last answers only.

*Proof.*

Write $A=P_{t}$, $B=P_{u}$ for the two absolute times $t<u$. Since $ABA=\operatorname{tr}(AB)A$, the table is equivalent to the two marginals $A$ and $D_{A}(B)$ together with $I$. The state space has affine dimension $d^{2}-1$ and nonempty relative interior, giving both lower bounds on the number of settings. With singles available, the last answers therefore span all the joint effects. By Theorem [4.1](/research/sounding-the-source/section-4#theorem-4.1) these span the full matrix space, so selecting a basis modulo $I$ attains the last-answer bound.

The singles supply every off-diagonal direction and leave a deficit of $m=d-r_{0}$ diagonal directions. For each fixed delay $u-t$ the diagonal of $D_{A}(B)$ is independent of $t$. Thus at least $m$ delays are needed, and selecting a basis of the missing diagonal directions gives $m$ that suffice.

For full tables take one setting per selected delay. Their second marginals are independent modulo the span of singles for any choice of first times. Choose those times to supply $m$ independent first effects modulo $I$, possible since the singles span $d^{2}-1-m\ge m$ dimensions modulo $I$. Now quotient the Hermitian matrices by the real span of $I$ and the effects collected so far. The images $a(t)$ of $P_{t}$ span the quotient. Whenever its dimension is at least two, we claim that one more table can supply two independent images.

Otherwise the images of $P_{t}$ and $(P_{t}-P_{u})^{2}$ are linearly dependent for every $0<t<u$, since

$$
D_{A}(B)=(A-B)^{2}+(2\operatorname{tr}(AB)-1)A.
$$

By analyticity the two-row minors vanish for all real $t,u$. Interchanging $t,u$ leaves the square unchanged. On the nonempty open set where $a(t),a(u)$ are independent, the image of the square must therefore vanish. Analyticity makes it vanish everywhere.

This contradicts the fact that these squares span all Hermitian matrices. Polarizing the differences $P_{t}-P$ and $P_{u}-P$ gives their anticommutator as a linear combination of three such squares. The complex span of the differences contains every off-diagonal unit by frequency separation. Their anticommutators give all diagonal pair sums and, via a third index, every off-diagonal unit. This proves the claim. Repeating the construction and taking one final single reading if needed attains the stated count.

□

For general rank the two joint effects in ([4.1](/research/sounding-the-source/section-4#eq-4.1)) supply at most two new diagonal directions per delay, and a table gives at most three directions modulo normalization. Choosing a delay according to the first answer combines branches from two schedules and leaves the span over all schedules unchanged. For rank one the yes branch still contributes only a multiple of the first effect. The proof optimizes the two counts separately. Section [4.4](/research/sounding-the-source/section-4#sub-4.4) gives a design attaining both minima.

### 4.4 Three levels and a clock of unknown rate

Let $H=\Omega\operatorname{diag}(0,1,3)$ in frequency units, with $\Omega>0$, and let $P$ project onto $(1,1,1)/\sqrt{3}$. Index the levels by $0,1,3$. Every energy eigenstate gives a yes probability of $1/3$ at every single reading. We now calculate the probability $q_{j}$ of a final yes on level $j$ when the first answer is discarded. For a delay $s$, put $\theta=\Omega s$ and set

$$
x=\cos\theta,\qquad y=\cos2\theta,\qquad z=\cos3\theta,\qquad m=(x+y+z)/3.
$$

The return probability following a first yes is $r(\theta)=|1+e^{i\theta}+e^{3i\theta}|^{2}/9=(1+2m)/3$. Since $PP_{s}P=r(\theta)P$, the diagonal of $D_{P}(P_{s})$ gives

$$
(q_{0},q_{1},q_{3})=\tfrac{1}{3}(1,1,1)+\tfrac{2}{9}(y-m,z-m,x-m).\tag{4.3}
$$

The first time drops out for stationary inputs. Figure [2](/research/sounding-the-source/section-4#figure-2) shows how the separation between the three probabilities varies with the delay. Three useful values are

| $\theta$ | $27q_{0}$ | $27q_{1}$ | $27q_{3}$ |
| --- | --- | --- | --- |
| $\pi$ | 17 | 5 | 5 |
| $\pi/3$ | 8 | 5 | 14 |
| $2\pi$ | 9 | 9 | 9 |

At $\pi/3$ the three levels give distinct distributions, so repeated trials at one setting suffice to distinguish them statistically. For arbitrary diagonal populations $p_{j}$, the first two rows suffice. Writing $b_{\theta}$ for the final yes probability, we obtain

$$
p_{0}=(27b_{\pi}-5)/12,\qquad p_{3}=(27b_{\pi/3}-5-3p_{0})/9,\qquad p_{1}=1-p_{0}-p_{3}.
$$

For these populations two delays are necessary in a two-reading experiment even if both answers are retained. At a given delay the first yes probability is $1/3$ and the probability of two yes answers is $r(\theta)/3$. This leaves just one free number for two independent populations. A full period supplies a check on the apparatus, although agreement there cannot exclude all disturbances.

![Three final yes probabilities against phase Ωs. At π/3 the levels give 8/27, 5/27 and 14/27. The closest pair is furthest apart at θ*.](/publications/research-editions/sounding-the-source/figure-2.svg)

**Figure 2.** Final yes probabilities for the three energy eigenstates after a first reading with its answer discarded. The phases $\pi/3$ and $\theta_{*}$ each distinguish the three levels. The minimum pairwise separation is largest at $\theta_{*}$. The second half-period retraces these curves.

**Proposition 4.3 (Best separation at one delay).**

Suppose the input is one of the three energy eigenstates. For a given delay take the smallest pairwise total variation distance between their outcome laws. For either the final bit or the joint pair, the maximum $g_{*}$ and all maximizing phases satisfy

$$
g_{*}=\dfrac{3+5\sqrt{17}}{144},\qquad \cos\theta=-\dfrac{3+\sqrt{17}}{8}.
$$

*Proof.*

Only the joint probabilities of no–yes and no–no depend on the level, and their changes are opposite. Thus for either observation the minimum distance is $2/9$ times the smallest spacing among $x,y=2x^{2}-1,z=4x^{3}-3x$. Split $[-1,0]$ at $-(1+\sqrt{5})/4$ and $-1/2$. In the three successive intervals the increasing orders are $(x,z,y)$, $(x,y,z)$ and $(y,x,z)$. Differentiation shows that one adjacent spacing increases and the other decreases. The increasing spacings are $z-x,z-y,x-y$, respectively. Equating the adjacent spacings on each interval gives the three maxima

$$
(3+5\sqrt{17})/32,\qquad 1/\sqrt{2},\qquad \sqrt{5}-3/2
$$

in that order. The first and largest occurs at the stated cosine. For $x\ge0$ both $y,z\le x$. If $y\le z$, the smaller spacing is at most $(x-y)/2\le9/16$. Otherwise it is at most $y-z$, whose maximum on $[0,1]$ occurs at $(1+\sqrt{10})/6$ and is less than $0.71$. Both bounds are strictly below the first maximum.

□

The earliest optimum is $\theta_{*}\simeq2.669$. On $N$ independent, identically prepared copies, choose the level whose ideal final yes probability is nearest the observed frequency. An error requires a deviation of at least $g_{*}/2$, so Hoeffding’s inequality [[49](/research/sounding-the-source/references#ref-49)] bounds its probability by $2\exp[-Ng_{*}^{2}/2]$. In the ideal model 395 trials give a bound of one per cent. A uniform systematic probability error $\epsilon<g_{*}/2$ replaces $g_{*}$ in the bound by $g_{*}-2\epsilon$. Optimality here concerns pairwise separation. Other losses or priors may favor different delays.

**Theorem 4.4 (Sharp schedules and joint identification).**

A setting specifies a fixed sequence of reading times, repeated on fresh copies with the same sharp question and no other controls.

1. For known $\Omega$ the minimum number of two-reading settings for arbitrary state tomography is eight if only the final bit is kept and four if both answers are kept. Both minima are attainable with two delays.
2. For known $\Omega$, allowing longer histories with all answers retained reduces the minimum to three settings. Three readings per copy with a common delay suffice. For diagonal states one such setting suffices.
3. For unknown $\Omega$, choose a time unit $\tau$ such that $0<\Omega\tau<2\pi/5$. An upper bound on $\Omega$ suffices to choose $\tau$. With all answers retained, either of the following designs identifies both the state and $\Omega$ throughout this interval. Times are in units of $\tau$.
  
  | pairs (start, delay) | $(0,1),\ (1,1),\ (2,1),\ (4,2)$ |
  | --- | --- |
  | *triples of reading times* | $(0,1,2),\ (1,2,3),\ (2,3,4)$ |

*Proof.*

For known $\Omega$ the probability of two yes answers is the first yes probability times $r(\Omega s)$. Thus each pair gives at most two independent linear measurements, and each final bit gives one. The state space has real affine dimension eight and nonempty relative interior, proving the lower bounds in part 1.

For any continuation, every history effect with first question $A$ commutes with $A$. If two first questions $A,B$ fail to commute, the nonzero Hermitian matrix $i[A,B]$ is off diagonal in both block decompositions and hence invisible to both families. If the rank-one projections commute, take a Hermitian coherence between their ranges when orthogonal, or between the common range and its complement when equal. Perturbing $I/3$ by small multiples of opposite signs along the invisible direction gives two indistinguishable states. Thus even with adaptive continuations at least three distinct first questions are necessary.

For diagonal states take two successive delays of $\pi/(3\Omega)$. The probabilities of the prefixes no–yes and no–no–yes on the three levels are

$$
(7,4,13)/27,\qquad (25,76,31)/243.
$$

Successive compression by the no projections gives these rows. Together with normalization they have full rank.

The triple schedule in part 3 also proves sufficiency in part 2. Write $a=\Omega\tau$, $u=e^{ia}$ and $w=u+u^{-1}$. For starts $0,1,2$, sum the probabilities that the first two answers are yes and divide by the sum of the first yes probabilities. The denominator is positive for every state. Indeed the vectors $(1,v,v^{3})$ for $v=1,u,u^{2}$ have determinant equal up to sign to the Vandermonde product times $1+u+u^{2}$, which is nonzero on the stated interval. The ratio is $r(a)$. As $a$ increases, $x=\cos a$ decreases and $dr/dx=2(12x^{2}+4x-2)/9>0$. Thus the ratio determines $\Omega$ uniquely.

A regular grid of times can lose information, so we verify the ranks of both designs explicitly. For integer start $t$ and spacing $s$ in units of $\tau$, put $v_{j}=(1,u^{j},u^{3j})^{\mathsf{T}}$ and

$$
b_{t,s,k}=\Biggl( \prod_{\ell=0}^{k-1}(3I-v_{t+\ell s}v_{t+\ell s}^{*})\Biggr) v_{t+ks},\qquad X_{t,s,k}=b_{t,s,k}b_{t,s,k}^{*}.
$$

The factors appear from left to right in increasing order of $\ell$. The effect for $k$ initial no answers followed by yes is $3^{-2k-1}X_{t,s,k}$. For each $X$ form the row

$$
(X_{00}-X_{33},X_{11}-X_{33},X_{01},X_{03},X_{10},X_{13},X_{30},X_{31}).
$$

These coordinates test independence modulo $I$ over $\mathbb{C}$, equivalent here to real independence of the Hermitian effects modulo $I$. For the pairs use $k=0,1$ at each start. For the triples use $s=1$, $k=0,1,2$, omitting only $(t,k)=(0,2)$. Ordering rows first by $t$, then by $k$, gives determinants $324L$ and $-69984L$, respectively, where

$$
L=(u-u^{-1})w^{3}(w+1)^{4}(w+2)^{3}(w-2)^{10}(w^{2}+w-1)^{3}.\tag{4.4}
$$

For a direct expansion, start with the column $v_{t+ks}$. At each preceding time $j$ in reverse order replace its entries simultaneously by $b_{i}\leftarrow3b_{i}-u^{ij}\sum_{h}u^{-hj}b_{h}$ for $i,h\in\{0,1,3\}$. Take the outer product with the transpose of the column evaluated at $u^{-1}$. For the resulting row array $R$, let $d(J)$ be the minor on the first $|J|$ rows and the columns in $J$ in increasing order. Starting with $d(\varnothing)=1$, expand along the last row to get

$$
d(J)=\sum_{j\in J}(-1)^{|\{h\in J:h>j\}|}R_{|J|,j}d(J\backslash\{j\}).
$$

Collecting powers gives ([4.4](/research/sounding-the-source/section-4#eq-4.4)) with the indicated multipliers. The supplement verifies the identities using integer Laurent polynomials. Since $(\sqrt{5}-1)/2<w<2$, both determinants are nonzero. Together with the trace constraint, either system determines the state.

For the calibrated clock we give explicit designs attaining both minima in part 1 and bound their sensitivity to errors. In units of $\pi/(6\Omega)$ use the following pairs of starts and delays.

$$
\begin{gathered} \text{joint pairs }\quad (0,2),\ (1,6),\ (4,2),\ (7,2), \\ \text{final bit }\quad (t,s)\in\{0,3,6,9\}\times\{2,6\}. \end{gathered}
$$

For each joint setting take the first and final marginals in that order. In the other design take only final marginals, ordered by delay then start. In Hilbert–Schmidt orthonormal coordinates on traceless Hermitian matrices the least singular values exceed $1/4$ and $1/3$, respectively. Indeed, the eight unit-trace effects $E_{i}$ give the row Gram matrix $G_{ij}=\operatorname{tr}(E_{i}E_{j})-1/3$ after removal of the scalar part. In elimination without pivoting on $G-\delta I$, the floors of 1000 times the successive pivots are

| $\delta=1/16$ | 604 | 324 | 380 | 309 | 353 | 161 | 32 | 13 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\delta=1/9$ | 358 | 347 | 300 | 260 | 109 | 39 | 23 | 22 |

To compute them, substitute $u=e^{i\pi/6}$ in the vector formula above and use $E=X_{t,s,0}/3$ for the first reading and $X_{t,s,1}/27+r(s\pi/6)E$ for the final one. The pivots are ratios of successive leading principal minors, with $u^{4}=u^{2}-1$. Their positivity gives $G>\delta I$ in each case and proves the singular value bounds.

□

Shifting all start times by the same amount conjugates the effects by a common unitary and preserves the singular values. With calibrated timing, marginal errors bounded by $\epsilon$ give Hilbert–Schmidt errors at most $4\sqrt{8}\epsilon$ and $3\sqrt{8}\epsilon$ in the two linear inversions. With $N$ independent runs per setting, a union bound over the eight marginals gives simultaneous error at most $\sqrt{\log(16/\alpha)/(2N)}$ with probability at least $1-\alpha$, even when marginals from the same runs are correlated.

For joint identification, restrict $a$ to a closed subinterval of the specified open interval. On the compact product of this subinterval and the state space, the denominator, $|dr/da|$ and the absolute determinants are bounded away from zero. The calibration and linear inversion then have uniformly bounded local sensitivities. There is no such uniform guarantee as $a$ approaches zero, since all the questions approach the same projection.
