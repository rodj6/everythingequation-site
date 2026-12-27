Suppose we can count the distinct outputs of an integral map modulo successive powers of a prime. Can we tell which outputs occur? Can we tell which input produced each of them? This first paper gives a self-contained answer for finite presentations. It asks how the answer changes when we can choose what to count, and how many counts we need.

Fix a prime $p$. For the map

$$
(x,y,z)\longmapsto(x,p^{2}y,p^{2}z)
$$

the numbers of distinct outputs modulo $p,p^{2},p^{3},p^{4}$ are $p,p^{2},p^{5},p^{8}$. Take their logarithms to base $p$, prepend zero and difference. The successive increases are $1,1,3,3$. One direction is visible immediately and two more first appear when passing from $p^{2}$ to $p^{3}$. Their polynomial is $1+2z^{2}$. At $z=1/2$ it has value $3/2$, the heat trace at time $\log2$ of an operator with eigenvalues $0,2,2$.

The three targets already differ here. Permuting the first two output coordinates preserves the *type*, the list of local Smith orders. It moves the *image* modulo $p$ from the first axis to the second. Instead interchange the last two inputs. The image stays fixed at every precision, but the *map* changes modulo $p^{3}$. Counting becomes more informative when a chosen row is applied before the count. Rows on outputs locate the image. Rows on input and output together test a proposed relation between them. Theorems [9.1](/research/arithmetic-spectral-bridge/section-9#theorem-9.1), [9.3](/research/arithmetic-spectral-bridge/section-9#theorem-9.3) and [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2) give the exact costs with and without feedback.

There is a second way to vary the observation. Keep only the ratios of the averaged heat responses, with their frequencies. At two distinct durations even the separate histograms determine the depth distribution on three or more levels (Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7)). Taking logarithms converts ratios to differences. A longer duration changes that coordinate by a strictly concave function. We use this to resolve repeated differences without matching pairs.

### 1.1 The correspondence

Let $A:\mathbb{Z}^{m}\to\mathbb{Z}^{n}$ be integral, with $m,n$ finite and allowed to vary, including zero. Put

$$
M=A\mathbb{Z}^{m},\quad W=(\mathbb{Q}M)\cap\mathbb{Z}^{n},\quad r=\dim_{\mathbb{Q}}\mathbb{Q}M,\quad N_{k}=\log_{p}|\operatorname{im}(A\text{ mod }p^{k})|\quad (k\ge1).
$$

Call $N_{k}$ the *return* at precision $k$. A subscript $p$ on a lattice denotes extension to $\mathbb{Z}_{p}$, the ring of $p$-adic integers. At this prime the *type* is the pair $M_{p}\subset W_{p}$ up to an isomorphism of the larger lattices carrying one smaller lattice onto the other. This forgets the surrounding free module, the original generators and the frame. The *arithmetic–spectral bridge* will mean the following correspondence, with the specified operations on its classes.

**Theorem 1.1 (Finite arithmetic–spectral correspondence).**

Fix $p$ and a field $F$. There are mutually inverse identifications among the following sets.

1. Local types of integral presentations, equivalently full sublattices of finite free $\mathbb{Z}_{p}$-modules up to isomorphism of pairs.
2. Complete return sequences with $N_{-1}=N_{0}=0$ and bounded, nonnegative, nondecreasing integer slopes $N_{j+1}-N_{j}$, $j\ge0$.
3. Filtered isomorphism classes of finite-dimensional $F$-spaces with exhaustive increasing integer filtration, zero in negative degrees.
4. Polynomials $P\in\mathbb{N}_{0}[z]$, with $\mathbb{N}_{0}=\{0,1,\ldots\}$.
5. Unitary classes of nonnegative self-adjoint operators $E$ with integer spectrum on finite-dimensional complex Hilbert spaces.

For each $j\ge0$ the same integer $m_{j}$ counts the Smith pivots of order $j$, the new dimensions at step $j$ and the eigenvalues equal to $j$, with multiplicity. With $e_{i}$ listing these orders,

$$
N_{k}=\sum_{i=1}^{r}(k-e_{i})_{+},\qquad m_{j}=N_{j+1}-2N_{j}+N_{j-1},\tag{1}
$$

$$
P(z)=\sum_{j\ge0}m_{j}z^{j}=\operatorname{Tr}(z^{E})=(1-z)^{2}\sum_{k\ge1}N_{k}z^{k-1}.\tag{2}
$$

The last equality holds formally and for $|z|<1$. The eventual slope and $P(1)$ are both $r$. Direct sum becomes addition. Tensor product becomes multiplication, with the sum filtration on a tensor product and $E\otimes I+I\otimes E'$ on operators.

Here $u_{+}=\max(u,0)$. We prove the identifications in Section [2](/research/arithmetic-spectral-bridge/section-2) and their compatibility with operations in Section [3](/research/arithmetic-spectral-bridge/section-3). The field in (3) is fixed before comparing objects. For a natural reduction on maps we use the residue field. The Smith reduction and the filtration dimensions are classical [[21](/research/arithmetic-spectral-bridge/references#ref-21), [20](/research/arithmetic-spectral-bridge/references#ref-20)]. The spectrum of $E$ is specified by these dimensions. It supplies no independent data about $A$. The advantage of the representation is that it lets us change the response or the algebra of observations while keeping the same arithmetic target. Throughout, log without a subscript is natural.

![Diagram of the maps between descriptions of an integral map A. Taking the image gives S_K inside R_K^n, and retaining the input while reducing modulo p^K gives a graph that projects to the same image. Saturating the span and forgetting the frame leads down to a local pair up to isomorphism. That class is joined by two-way arrows to all return counts N_k, which are joined in turn to height increments on marked graphs. Below, the filtered class, the polynomial P equal to the sum of m_j z^j and the unitary class of E are joined by two-way arrows, and vertical two-way arrows link the filtered class to the local pair and P to the counts N_k.](/publications/research-editions/arithmetic-spectral-bridge/figure-1.svg)

**Figure 1.** Single arrows forget information. Double arrows are invertible on the indicated classes or numerical records. Here $R_{K}=\mathbb{Z}/p^{K}\mathbb{Z}$. The labelled graph determines $A$ mod $p^{K}$ exactly. The height comparison uses the Euclidean graph and isometry of Theorem [4.3](/research/arithmetic-spectral-bridge/section-4#theorem-4.3). A single $S_{K}$ supplies only a prefix of the returns.

### 1.2 Which inverse is being taken?

Return to the three modes in the opening example. For any strictly positive, strictly decreasing response, the nine ordered ratios give five ties and two copies each of a number and its reciprocal. Interchange the multiplicities, giving $0,0,2$. All nine ratios are unchanged, even if we repeat the experiment for every such response. Yet the heat trace at log 2 is now $9/4$. Section [11.4](/research/arithmetic-spectral-bridge/section-11#sub-11.4) gives two ways to tell the lists apart without fixing an absolute origin for depth.

For a set $\mathcal{X}$ of sources and a reading $B:\mathcal{X}\to Y$, a target $C$ can be recovered precisely when

$$
B(x)=B(x')\ \Longrightarrow\ C(x)=C(x').
$$

Necessity follows by applying the recovery function. For sufficiency, send an attained reading to $C$ on any representative. This defines a unique function there. A partially defined operation on sources descends to readings when its domain is a union of fibres and its output reading agrees throughout each such fibre. Apply the argument first to the domain indicator and then to the output. A modulus of continuity or an algorithm requires a separate proof.

In this sense the finitely supported list $(m_{j})$, with its origin and unit of depth fixed, is the minimum information for all returns. Every sufficient record must distinguish distinct lists. Sections [3](/research/arithmetic-spectral-bridge/section-3)–[5](/research/arithmetic-spectral-bridge/section-5) examine what survives changes of presentation. Theorem [3.4](/research/arithmetic-spectral-bridge/section-3#theorem-3.4) identifies the maps lost under reduction. Theorems [4.3](/research/arithmetic-spectral-bridge/section-4#theorem-4.3) and [5.1](/research/arithmetic-spectral-bridge/section-5#theorem-5.1) realize the same data in graph heights and two-site prices. Each requires its own normalization.

**Recovering type from ratios.** For heat averaged from time zero to $T$, depth $x$ gives $f_{T}(x)=\int_{0}^{1}e^{-Txu}du$. Measuring all ordered ratios of these numbers gives a difference histogram in the coordinate $-\log f_{T}(x)$. We discard the pair labels but retain multiplicities and ties. For integer depths at a known positive rational $T$, even one unequal ratio identifies its two depths (Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1)). For arbitrary nonnegative real depths one histogram can lose the origin in this coordinate. At two known distinct positive durations Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7) recovers all locations and weights on three or more levels. Counts recover multiplicities. Probabilities from independent uniform draws recover only fractions. Deleting self-pairs before normalization changes even the information about rank (Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2)).

Exact recovery need not be stable. For integer depths between 0 and $D\ge2$, independent draws with replacement and exact weights, the optimal order of tolerable absolute log error is $D^{-2}$ with two durations, up to the stated ambiguities. No single duration attains that order. With fresh sampled pairs at the two durations, the optimal trial counts at fixed confidence are of order $r^{4}$ for known rank $r\ge3$ and $B^{6}$ for unknown positive rank bounded by $B\ge5$. Section [8](/research/arithmetic-spectral-bridge/section-8) and Appendix [C](/research/arithmetic-spectral-bridge/appendix-c) give error thresholds, confidence dependence and the different costs when known modes may be added.

**Recovering position and the map.** Fix $R_{K}=\mathbb{Z}/p^{K}\mathbb{Z}$ and positive $m,n,K$. Each question asks for the length of the image of one chosen scalar row on the same unknown object. Set $\Pi_{n}=(p^{n}-1)/(p-1)$ and $Q=p^{m}$. The sharp deterministic worst-case costs are

| Target and access | Fixed rows | Adaptive rows |
| --- | --- | --- |
| $S\subseteq R_{K}^{n},$ output only | $\Pi_{n}p^{(n-1)(K-1)}$ | $\Pi_{n}+(K-1)(p^{n-1}-1)$ |
| $A:R_{K}^{m}\to R_{K}^{n},$ whole graph | $nQ^{K-1}(Q-1)$ | $nK(Q-1).$ |

The first row ranges over all submodules. The second ranges over all matrices and permits input offsets. In particular, increasing $K$ can cost exponentially many fixed rows even when the adaptive cost grows only linearly. Section [11](/research/arithmetic-spectral-bridge/section-11) follows one matrix through all three targets.

### 1.3 Antecedents and the question isolated here

The choice of source, permitted readings and requested target comes from Rodgers’ development of Reflective Mathematics in Shadow Theory and the Everything Equation programme [[7](/research/arithmetic-spectral-bridge/references#ref-7), §1.3]. The criterion above occurs already in the arithmetic sequence-field paper [[1](/research/arithmetic-spectral-bridge/references#ref-1), Appendix H.1]. Its use here is to require an actual pair of indistinguishable inputs whenever a proposed recovery fails, and to price the extra observations that remove the ambiguity.

The reconstruction of the Alpöge–Anonymous–Claude development [[2](/research/arithmetic-spectral-bridge/references#ref-2), Thm. 6.25] treats measured subspaces, and the fixed-prime criterion [[3](/research/arithmetic-spectral-bridge/references#ref-3), Thm. 2.2] treats congruence loss in adelic tensor comparison. The two-row result for triples [[4](/research/arithmetic-spectral-bridge/references#ref-4), Thm. 4.1] reconstructs a simultaneous local class under pairwise saturation. That indexed family differs from the single-image scalar observations here. In [[5](/research/arithmetic-spectral-bridge/references#ref-5), Prop. 5.2 and Thm. A214.2] one finds a law of clipped exponents and, on a Gaussian grid, expected sums of the very ramps in ([1](/research/arithmetic-spectral-bridge/section-1#eq-1)). A single ordinary matrix supplies integer counts. Averages over cells can instead have fractional mass. The direct two-site price and fixed prime motion in [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thms. 5.2 and 11.1] are the two arithmetic measurements used below. We give the arguments for the ordinary finite setting without any simultaneous adelic comparison hypothesis.

On the spectral side, the earlier search for ratios in chosen windows [[9](/research/arithmetic-spectral-bridge/references#ref-9)] and the functional calculus of the Canonical Spectral-Curvature Field [[8](/research/arithmetic-spectral-bridge/references#ref-8)] motivate distinct questions. A window total omits the exact locations used by the inverse. A prescribed bounded coherence function can give a useful response without respecting tensor products at all times. The operator studied here measures arithmetic depth. Its spectrum need not be the spectrum of the presenting matrix, which may even be rectangular.

The elementary divisor theorem, determinantal ideals and the use of ranks at successive powers are classical. See Stanley [[21](/research/arithmetic-spectral-bridge/references#ref-21), Thm. 2.4] and Dumas, Saunders and Villard [[16](/research/arithmetic-spectral-bridge/references#ref-16), Definitions 2.2]. In the latter terminology the number of nonzero factors modulo $p^{k}$ is our $N_{k}-N_{k-1}$. For the related descending filtration on the source see Pantangi and Sin [[19](/research/arithmetic-spectral-bridge/references#ref-19), §4, Lemma 6]. The Gibbs identity used for prices is log-sum-exp duality [[12](/research/arithmetic-spectral-bridge/references#ref-12), Example 3.25]. The ascending target filtration in ([3](/research/arithmetic-spectral-bridge/section-2#eq-3)) is Sin’s construction [[20](/research/arithmetic-spectral-bridge/references#ref-20), §2.1]. No identification of vector spaces over different fields is needed.

Each direction contributes a ramp $k\mapsto(k-e_{i})_{+}$. Summing a geometric series then gives ([2](/research/arithmetic-spectral-bridge/section-1#eq-2)). The inverse problems start when we restrict the observations. For example, taking ratios removes a common scale, while the passage from a graph to its image removes the association with an input. The arguments below identify which distinctions survive each restriction and the cost of recovering them. Appendix [A](/research/arithmetic-spectral-bridge/appendix-a) asks the converse question for the algebra of maps. When do scalar compositions themselves force the category of inclusions, up to observational equality?
