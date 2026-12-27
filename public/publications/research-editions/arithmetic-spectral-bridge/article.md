# The Arithmetic–Spectral Bridge: Mathematical Foundations, Structure and Reconstruction

The Rodgers Programme in Reflective Mathematics · Paper I

Jeremy Rodgers · Revision 01

DOI [10.5281/zenodo.25431989](https://doi.org/10.5281/zenodo.25431989)

https://www.everythingequation.com/

## Abstract

[Web edition](/research/arithmetic-spectral-bridge/abstract) · PDF p. 2

Which observations of an integral map recover its arithmetic type, its image in given coordinates, or the map itself? At one prime the successive image lengths encode the classical Smith multiplicities, including unit pivots. We represent them as the spectrum of a depth operator. We then discard the individual responses and retain only the frequencies of their ordered ratios after averaging heat over a time interval. Two separate, unlabelled histograms at any two distinct known positive durations identify a finite probability law on three or more nonnegative real depths from independent pairs, even with repeated differences. One level loses its location and two allow exchange of weights. For nonnegative integer depths one known positive rational duration suffices for the same conclusion. With depth cap $D$, the optimal two-duration tolerance for errors in log ratios has order $D^{-2}$. For uniform draws from a list at fixed confidence, the sharp sample costs are of order $r^{4}$ for known rank $r\ge3$ and $B^{6}$ for unknown positive rank bounded by $B\ge5$. Over $\mathbb{Z}/p^{K}\mathbb{Z}$ we determine the exact worst-case numbers of scalar image lengths needed to recover an embedded image and, with the input retained, a map. Feedback reduces the dependence on $K$ from exponential to linear for images in at least two dimensions and for maps of positive dimensions.

### Contents

- [1 What does an image remember?](/research/arithmetic-spectral-bridge/section-1) · printed p. 2
- [2 From the integral image to the counting measure](/research/arithmetic-spectral-bridge/section-2) · printed p. 5
- [3 Operations on pairs and on their classes](/research/arithmetic-spectral-bridge/section-3) · printed p. 9
- [4 Reading the returns by a change of primitive domain](/research/arithmetic-spectral-bridge/section-4) · printed p. 12
- [5 The direct price and the determinant bound](/research/arithmetic-spectral-bridge/section-5) · printed p. 15
- [6 The response and its clock](/research/arithmetic-spectral-bridge/section-6) · printed p. 18
- [7 Inverting the averaged ratios](/research/arithmetic-spectral-bridge/section-7) · printed p. 21
- [8 Precision and reference modes](/research/arithmetic-spectral-bridge/section-8) · printed p. 27
- [9 The position of an image](/research/arithmetic-spectral-bridge/section-9) · printed p. 30
- [10 Retaining the input](/research/arithmetic-spectral-bridge/section-10) · printed p. 34
- [11 One matrix in the three experiments](/research/arithmetic-spectral-bridge/section-11) · printed p. 39
- [12 Recovery and its limits](/research/arithmetic-spectral-bridge/section-12) · printed p. 41
- [A Recognizing arithmetic structure from scalar observations](/research/arithmetic-spectral-bridge/appendix-a) · printed p. 43
- [B The arithmetic input to endpoint decoding](/research/arithmetic-spectral-bridge/appendix-b) · printed p. 47
- [C Separating finite histograms and sampling them](/research/arithmetic-spectral-bridge/appendix-c) · printed p. 47
- [Contributions and verification](/research/arithmetic-spectral-bridge/contributions) · printed p. 55
- [References](/research/arithmetic-spectral-bridge/references) · printed p. 55

## 1 What does an image remember?

[Web edition](/research/arithmetic-spectral-bridge/section-1) · PDF pp. 3–6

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

## 2 From the integral image to the counting measure

[Web edition](/research/arithmetic-spectral-bridge/section-2) · PDF pp. 6–10

Write $D=\mathbb{Z}_{p}=\varprojlim_{k}\mathbb{Z}/p^{k}\mathbb{Z}$. A compatible sequence is specified by its successive base-$p$ digits. A nonzero sequence with first nonzero digit in position $j$, starting at zero, is $p^{j}$ times a unit. Indeed drop the first $j$ zeros and take compatible inverses of the resulting unit modulo each power. The orders add under multiplication. Every nonzero ideal is generated by any member of least order. These properties also describe the valuation calculation over any discrete valuation ring $D$, with uniformizer $\pi$ replacing $p$, valuation $v(\pi)=1$, $v(0)=\infty$ and field of fractions $L$. We start with a matrix over that ring when using this generality. Transport to a different characteristic may kill a pivot.

### 2.1 The two lattices

The saturation $W$ consists of all $y\in\mathbb{Z}^{n}$ for which some nonzero integer multiple belongs to $M$. Clearing denominators proves this description. Over $D$ a full sublattice of a finite free module is a finitely generated submodule spanning it over $L$. We use the following reduction, including its finite precision form.

**Lemma 2.1 (Diagonal reduction).**

Over $\mathbb{Z}$ independent invertible row and column operations give positive nonzero diagonal entries $d_{1}\mid\cdots\mid d_{r}$, with all other entries zero. Over $D$ the corresponding entries are $\pi^{e_{1}},\ldots,\pi^{e_{r}}$ with $0\le e_{1}\le\cdots\le e_{r}$. In either case the ideal of all $i$-rowed minors, $1\le i\le r$, is generated by the product of the first $i$ entries. Over $D/\pi^{K}D$ the same reduction works with nonzero orders below $K$ and zero positions padded by order $K$.

*Proof.*

In the local cases choose a nonzero entry of least order, put it in the upper left corner and remove its unit factor. It divides every entry. Clear its column by row subtraction and its row by column subtraction. The remaining rectangle is still divisible by this pivot. Continue on the smaller rectangle until it is zero. This works even in the finite quotient since only a multiple of the pivot needs to be subtracted.

Over $\mathbb{Z}$, choose a smallest positive absolute value attainable among nonzero entries under invertible integral operations and put that entry first with positive sign. Division with remainder on its row and column must leave zero remainders by minimality. Clear them. If an interior entry is not divisible by the pivot, add its row to the first row and divide the new entry by the pivot using a column operation. The nonzero remainder is smaller, a contradiction. Induction again gives divisibility.

By multilinearity and alternation each minor after a row or column operation is a linear combination of original minors. Apply this to the inverse too. On a diagonal matrix every nonzero $i$-minor is divisible by the first such product, which itself occurs. In the two domains the successive quotients give uniqueness. In a finite quotient products can vanish prematurely. Uniqueness there will follow instead from the individual lengths below.

□

In the integral target basis $w_{i}$ just obtained,

$$
M=\bigoplus_{i=1}^{r}d_{i}\mathbb{Z}w_{i},\qquad W=\bigoplus_{i=1}^{r}\mathbb{Z}w_{i}.
$$

Thus $W$ is a direct summand. The same basis over $\mathbb{Z}_{p}$ proves that $W_{p}$ is the local saturation and that $e_{i}=v_{p}(d_{i})$. The input kernel occupies the remaining $m-r$ axes and there are $n-r$ unused output directions. With shape fixed, two matrices over $D$ are equivalent under independent changes of domain and target basis precisely when their lists agree. For variable shape only the full pair is classified. For instance adjoining a zero column is invisible. A pivot equal to a unit, in contrast, adds one to the rank. The quotient $W_{p}/M_{p}$ alone loses every such pivot, even for the identity in arbitrary dimension. Compare the classification of finite-length modules over a discrete valuation ring in Macdonald [[38](/research/arithmetic-spectral-bridge/references#ref-38), Ch. II, §1]. Here the quotient gives precisely the positive orders. The rank of the larger lattice restores the missing zero orders. For a related use of elementary divisors, the Hodge numbers in Katz [[36](/research/arithmetic-spectral-bridge/references#ref-36), §1.2] count their multiplicities for the image of a Frobenius map. We impose no Frobenius structure.

### 2.2 Length, slope and jumps

Use composition length for modules annihilated by a power of $\pi$. In the modules here this can be computed as the sum of the dimensions of the layers $\pi^{i}B/\pi^{i+1}B$ over the residue field. Refining each layer by a basis gives a series with simple quotients. To see independence of the series directly, intersect its terms with a submodule and project them onto the quotient. Each simple step goes to exactly one of the two series, since its intersection is either zero or the whole step. Induction on the length of one series, using the penultimate term of another as the submodule, proves that the numbers of steps agree. With residue field of order $q$, each step multiplies cardinality by $q$.

**Proposition 2.2 (Range of the returns).**

For any such presentation the length at $k$ is

$$
\ell\bigl( (M_{D}+\pi^{k}W_{D})/\pi^{k}W_{D}\bigr) =\sum_{i}(k-e_{i})_{+},\qquad kr-N_{k}=\sum_{i}\min(k,e_{i}),
$$

where $M_{D},W_{D}$ denote its local image and saturation and $N_{k}$ denotes the first length. The possible sequences are precisely those of Theorem [1.1](/research/arithmetic-spectral-bridge/section-1#theorem-1.1)(2). For shape $n\times m$ the sole further restriction is that the eventual slope be at most $\min(m,n)$.

*Proof.*

Splitting gives $W_{D}\cap\pi^{k}D^{n}=\pi^{k}W_{D}$. On a nonzero axis the image is the ideal generated by $\pi^{e_{i}}$ in the quotient. Its successive nonzero layers have indices $e_{i}$ through $k-1$ if $e_{i}<k$, and there are none otherwise. In particular the kernel in that input coordinate has length $\min(k,e_{i})$. The full kernel has in addition $k(m-r)$ from unused inputs. Over $\mathbb{Z}_{p}$ reduction agrees with integral reduction and the logarithm in the introduction is exactly this length.

Writing $s_{-1}=0$, the slopes satisfy

$$
s_{j}=N_{j+1}-N_{j}=\#\{i:e_{i}\le j\},\qquad s_{j}-s_{j-1}=\#\{i:e_{i}=j\}=m_{j}.
$$

In particular $m_{0}=N_{1}$. Conversely a bounded nondecreasing sequence of nonnegative integer slopes stabilizes. Its increments from $s_{-1}=0$ are nonnegative integers of finite support. Insert that many copies of each power in a diagonal matrix, padding with zeros as required. Its slopes agree at every index, hence so do its returns. Over $\mathbb{Z}_{p}$ this representative is integral.

□

For a finite quotient the argument through $K$ determines every multiplicity below $K$. The remaining diagonal positions are forced to be zero. This completes the uniqueness assertion for that case, including the diagonal form of a submodule presented by any set of generating columns. For the embedded submodule use $n$ output positions, padding the complement by $K$.

On full pairs the rules are particularly short. A unit gives $k$ at $k$. Delay by $j$ replaces the argument by $(k-j)_{+}$. Independent sums add. These rules force every return by diagonal reduction. Changing the unit of length changes the first rule, and removing the restriction on depth changes the inverse. For instance, two copies at real depth $j+1/2$ and one copy at each of $j,j+1$ give the same ramps at all integer arguments. Indeed the ramp is affine in depth on that interval at each such argument.

### 2.3 Filtration, measure and trace

For an exhaustive increasing filtration $(F_{j}V)_{j\in\mathbb{Z}}$ with $F_{-1}V=0$ on a finite-dimensional space, take successive basis extensions. There are only finitely many increases and, since the union is all of $V$, a last finite stage containing a basis when $V\neq0$. The list of numbers

$$
m_{j}=\dim(F_{j}V/F_{j-1}V),\qquad j\ge0,
$$

classifies these objects up to linear isomorphisms taking each stage onto its counterpart. In fact a bijection of two adapted bases respecting their first stages gives such an isomorphism. Conversely put $V=\bigoplus_{j\ge0}F^{m_{j}}$ and take the sum through $j$ at step $j$. Then $\dim F_{j}V=s_{j}$ and $N_{k}=\sum_{j=0}^{k-1}\dim F_{j}V$.

On the residue space $W_{D}/\pi W_{D}$ there is a distinguished such filtration. It does not require an adapted basis for its definition. Set, for $j\ge0$,

$$
F_{j}=\operatorname{im}\bigl( \{w\in W_{D}:\pi^{j}w\in M_{D}\}\longrightarrow W_{D}/\pi W_{D}\bigr) .\tag{3}
$$

In a diagonal frame the coordinates with $e_{i}>j$ must be divisible by $\pi^{e_{i}-j}$, and all the others are free. Thus exactly the claimed births occur. Multiplying the uniformizer by a unit makes no change. For integral maps this is the ascending filtration of Sin [[20](/research/arithmetic-spectral-bridge/references#ref-20), §2.1, equations (5)–(8)], after identifying the residue of the saturation with its image in the target by splitting. Indeed $w$ in ([3](/research/arithmetic-spectral-bridge/section-2#eq-3)) can be written as $\pi^{-j}Ax$ with $Ax$ divisible by $\pi^{j}$, precisely the condition there. The assertion about its successive dimensions is already present in that formulation. The behaviour of maps between the resulting filtered objects is considered in Theorem [3.4](/research/arithmetic-spectral-bridge/section-3#theorem-3.4).

The counting measure $\nu=\sum_{j}m_{j}\delta_{j}$ has mass $r$. On $\mathcal{H}=\bigoplus_{j}\mathbb{C}^{m_{j}}$ put $E=\bigoplus_{j}jI_{m_{j}}$. Every self-adjoint operator in the theorem has such a form. Indeed in positive dimension maximize the real quadratic form on the compact unit sphere. At a maximizing vector $u$, varying in each orthogonal direction $v$ and $iv$, with renormalization, gives $\langle Eu,v\rangle=0$. Thus $u$ is an eigenvector. Its orthogonal complement is invariant by self-adjointness, so induction supplies an orthonormal eigenbasis. Nonnegativity and the integer spectrum assumption give the required labels. Unitary conjugacy preserves the eigenspace dimensions, and matching orthonormal bases proves the converse.

For a function on the support, let $g(E)$ act by the value of $g$ on each eigenspace. Then

$$
\operatorname{Tr}g(E)=\int gd\nu,\qquad N_{k}=\operatorname{Tr}(kI-E)_{+},\qquad P(z)=\operatorname{Tr}(z^{E}).
$$

Use $0^{0}=1$, so that $0^{E}$ projects onto the zero eigenspace. No identification of vectors over the different fields occurs. On the commutative algebra of functions on the support the same integral defines a trace. The ordinary operator trace of multiplication on $L^{2}(\nu)$ would instead count each occupied point once, since its normalized indicator is a single basis vector. A probability trace divides by $r$, losing common replication. When $r=0$ the measure is empty, $P=0$, the space is zero and the empty determinant is one. There is no probability normalization.

Finally, in formal power series,

$$
\sum_{k\ge1}(k-j)_{+}z^{k-1}=z^{j}\sum_{h\ge1}hz^{h-1}=\dfrac{z^{j}}{(1-z)^{2}}.
$$

The middle series counts the coefficient pairs in the square of $\sum_{h\ge0}z^{h}$. Summing the finite list proves ([2](/research/arithmetic-spectral-bridge/section-1#eq-2)). The bound $N_{k}\le kr$ gives absolute convergence for $|z|<1$. At $z=1$ evaluate the polynomial after cancellation. These constructions prove the bijections in Theorem [1.1](/research/arithmetic-spectral-bridge/section-1#theorem-1.1).

### 2.4 Finite precision and limiting information

**Proposition 2.3 (Sharp prefix bound).**

The prefix through $K\ge0$ determines exactly $m_{0},\ldots,m_{K-1}$. Any finite multiset at depths at least $K$ can be adjoined subject to the shape and other supplied promises. Known rank fixes the missing count. With an integer upper bound $D_{0}\ge0$ on the integer depths, the sharp worst-case lengths of the prefix for unrestricted shapes are $D_{0}+1$ if the rank is unknown, even if promised positive, and $D_{0}$ with known rank $r>0$.

*Proof.*

Differences give the visible coefficients, and any omitted ramp vanishes through $K$. At $K=D_{0}+1$ all coefficients are visible. At $K=D_{0}$ a known rank gives the last one by subtraction,

$$
m_{D_{0}}=r-\sum_{0\le j<D_{0}}m_{j}.
$$

Positivity alone does not supply this number. One copy and two copies of $D_{0}$ both give zero throughout that prefix. For a prescribed $r>0$ and $D_{0}\ge1$, compare $r$ copies of $D_{0}$ with the list obtained by moving just one to $D_{0}-1$. The returns agree through $D_{0}-1$ and differ at $D_{0}$. For $D_{0}=0$ a known rank specifies the whole list immediately. Known rank zero needs no observations at any cap.

□

Length errors strictly below $1/2$ round uniquely. At $1/2$ even the first reading of a unit and that of a zero map can agree within error. Before rounding, errors bounded by $\epsilon$ change each second difference by at most $4\epsilon$ by the triangle inequality. Conversely an error $\delta_{j}$ on each coefficient changes $N_{k}$ by $\sum_{j<k}(k-j)\delta_{j}$.

In the topology of eventual agreement on each finite prefix, the returns and the coefficient record determine one another continuously. The lists consisting of a single depth $h\to\infty$ converge there to the empty list, even though their ranks are one. With ranks bounded by $R$, the tail starting at $K$ of $P(e^{-t})$ is at most $Re^{-Kt}$ for $t>0$, giving convergence for every positive heat time. Without the rank bound, $\lceil e^{ht}\rceil$ copies of $h$ show why this conclusion can fail.

## 3 Operations on pairs and on their classes

[Web edition](/research/arithmetic-spectral-bridge/section-3) · PDF pp. 10–13

Use the order $(W,M)$ for a local pair, with $M\subset W$ full. Write $L_{a}=(D,\pi^{a}D)$. A change of frame is an isomorphism of the ambient modules carrying the indicated submodules onto one another. An arrow need only carry the first submodule into the second.

### 3.1 The semiring

**Proposition 3.1 (Sum and tensor).**

Take direct sums componentwise. In the tensor of two pairs use the submodule generated by $x\otimes y$ for $x\in M,\ y\in M'$ inside $W\otimes_{D}W'$. These operations induce an isomorphism of semirings from the classes of pairs to $\mathbb{N}_{0}[z]$. They agree with the operations on presenting matrices.

*Proof.*

In Smith frames a sum concatenates bases. On the tensor basis $w_{i}\otimes w_{h}'$ the corresponding generators have factors $\pi^{e_{i}+e_{h}'}$. Thus the tensor of the two smaller free modules maps injectively in this case. It spans the tensor over $L$. For presentations the two saturations split in their targets. Tensoring the decompositions gives the tensor of the saturations as a direct summand, and the displayed generators give precisely the image there. This also handles a zero factor. In particular $L_{a}\otimes L_{b}\simeq L_{a+b}$, and every pair is a sum of these lines. Hence

$$
P_{A\oplus B}=P_{A}+P_{B},\qquad P_{A\otimes B}=P_{A}P_{B},\qquad N_{k}(A\otimes B)=\sum_{a,b}m_{a}(A)m_{b}(B)(k-a-b)_{+}.
$$

Existence and uniqueness of the list give bijectivity.

On filtered spaces put $F_{j}(V\otimes V')=\sum_{a+b\le j}F_{a}V\otimes F_{b}V'$, using nonnegative indices. A tensor of adapted basis elements born at $a,b$ first occurs at $a+b$, by linear independence of the tensor basis. On operators the same basis argument gives eigenvalues $a+b$ for $E\otimes I+I\otimes E'$. Direct sums simply concatenate in both cases. This proves the remaining assertions of Theorem [1.1](/research/arithmetic-spectral-bridge/section-1#theorem-1.1).

□

The zero is the empty inclusion. The line $L_{0}$ gives 1, the only multiplicative unit, by the degree of a product and its constant coefficient. The tensor unit is represented by the zero operator on a one-dimensional Hilbert space. Its operator rank is zero, but its zero eigenspace has dimension one. The additive zero acts on the zero-dimensional space and has polynomial 0. Every unital semiring homomorphism into $\mathbb{C}$ takes 1 to 1, hence fixes the nonnegative integers and takes $\sum m_{j}z^{j}$ to $\sum m_{j}c^{j}$ for the freely chosen image $c$ of $z$. Each choice works. At 0 the value counts unit axes. At 1 and to first order there we have

$$
r=P(1),\qquad d=P'(1)=\sum_{i}e_{i}=\ell(W/M),\qquad d(A\otimes B)=d(A)r(B)+r(A)d(B).
$$

The length follows on the axes, so $[W:M]=p^{d}$ over $\mathbb{Z}_{p}$. The product rule proves the last formula. Both $d$ and $r$ add on direct sums. The lists $(0,2)$ and $(1,1)$ have the same rank and index but different first returns.

**Proposition 3.2 (Changes of precision and of ring).**

If a map of discrete valuation rings sends $\pi$ to a unit times $(\pi')^{h}$, $h\ge1$, extension of a full pair substitutes $z^{h}$ for $z$, using length in the new ring. At precision $K\ge1$ the visible polynomial is obtained by dropping terms of degree at least $K$. Its products use the same truncation after multiplication.

*Proof.*

The change of ring carries a basis to a basis after extension and replaces each order by $he_{i}$. Over the precision ring, a tensor of two visible generators maps to the generator with their summed order in the free ambient tensor, zero if this sum reaches $K$. An already invisible exponent cannot contribute below $K$.

□

The ambient tensor matters. In $R=\mathbb{Z}/p^{2}\mathbb{Z}$, the ideal $pR$ is isomorphic to $R/pR$. Its tensor square over $R$ is again $R/pR$ by multiplication with inverse $\bar{x}\mapsto\bar{x}\otimes\bar{1}$. The map to $R\otimes_{R}R$ induced by both inclusions is zero.

### 3.2 What fails to compose

Let $A=\operatorname{diag}(p,1)$, and let $B_{1},B_{2}$ be the two coordinate projections. Both projections have polynomial 1 and the same full output image. Yet $P_{B_{1}A}=z$ and $P_{B_{2}A}=1$. The common middle space has a relative position that independent basis changes forget. Even a rule supplied with the shapes cannot compute arbitrary composites on types. In a diagram of framed maps one change $g_{v}$ at each vertex instead sends $A_{e}$ to $g_{t(e)}A_{e}g_{s(e)}^{-1}$ at an edge with source $s(e)$ and target $t(e)$. The changes cancel on a path at every interior vertex. This explains the importance of using the same frame at every occurrence of that vertex.

**Proposition 3.3 (Global alignment).**

An integral type $M\subset W$, up to integral isomorphism of pairs, amounts to a local polynomial $P_{p}$ at each prime, all of a common rank $r$, with $P_{p}=r$ except at finitely many primes. It has the unique positive invariant factors

$$
d_{i}=\prod_{p}p^{e_{p,i}},\qquad e_{p,1}\le\cdots\le e_{p,r}.
$$

*Proof.*

An integral diagonal reduction gives these conditions by divisibility. Conversely the displayed products are finite, are in divisibility order and have the prescribed localizations. Uniqueness follows from the uniqueness of the sorted orders at every prime.

□

The tensor of $\operatorname{diag}(1,2)$ and $\operatorname{diag}(1,3)$ has diagonal entries $1,3,2,6$, yet its invariant factors are $1,1,6,6$. Both nontrivial primes give $2+2z$. Aligning the two sorted lists gives the factors, without aligning the original vectors.

There is also literal gluing when the positions are supplied. Fix a lattice $W$ in a rational space. Given full sublattices $S_{p}\subset W_{p}$, equal to $W_{p}$ almost everywhere, take an integer $b>0$ with $bW_{p}\subset S_{p}$ everywhere, using a large enough power at each exceptional prime. In $W/bW$ take the product of the prescribed subgroups modulo $bW_{p}$ under the Chinese remainder isomorphism. Its inverse image in $W$ localizes to every $S_{p}$, since all residues in the specified factor lift and $bW$ is included. This lattice is unique by diagonal reduction of any candidate, which tests membership by divisibility at every prime.

Compatible matrices in all the prime-power frames instead specify entries in $\prod_{p}\mathbb{Z}_{p}$. An entry equal to zero in $\mathbb{Z}_{2}$ and one in $\mathbb{Z}_{3}$ cannot be an integer, since an integer divisible by every power of two is zero. Under an integral promise and an entry bound $B$, a product of coprime moduli exceeding $2B$ suffices. Two possible entries then differ by a multiple of that product of absolute value at most $2B$, hence agree.

### 3.3 Reduction on arrows

A bijection of classes does not tell us how two maps compare. For example 0 and $\pi$ on the unit line have the same residue. The next result identifies the ambiguity on every pair of objects and shows that one arrow generates it. The choice of field matters here. The reduction on maps uses the residue field, whereas the list of dimensions alone could be realized over any fixed field.

Let $\mathcal{L}_{D}$ be the category of full pairs with the arrows specified above and $\mathcal{F}_{\kappa}$ the category of the filtrations of Theorem [1.1](/research/arithmetic-spectral-bridge/section-1#theorem-1.1) over $\kappa=D/\pi D$, with linear maps preserving every step. An additive tensor ideal assigns a subgroup of each group of arrows, stable under composition on both sides by arbitrary maps and tensoring with arbitrary maps. Its $h$-th power consists of sums of composites of $h$ members with suitable intermediate objects.

**Theorem 3.4 (The lost arrows).**

Formula ([3](/research/arithmetic-spectral-bridge/section-2#eq-3)) and ambient reduction give a full, essentially surjective additive symmetric monoidal functor $\mathcal{L}_{D}\to\mathcal{F}_{\kappa}$. Its kernel $J$ is the additive tensor ideal generated by the arrow $\delta:L_{0}\to L_{1}$ of multiplier $\pi$. For every $h\ge1$ one has

$$
J^{h}((W,M),(W',M'))=\{f:W\to W':f(M)\subset M',\ f(W)\subset\pi^{h}W'\},
$$

where $f$ is $D$-linear. The induced functor on $\mathcal{L}_{D}/J$ is an equivalence.

*Proof.*

A preserving map carries the defining divisibility condition at each step to the same condition in the target. This proves functoriality under reduction. Direct sums are immediate. The usual identification of the tensor of residue spaces with the residue of the tensor sends the tensor filtration to ([3](/research/arithmetic-spectral-bridge/section-2#eq-3)) by the adapted tensor basis. These identifications commute with regrouping and symmetry on pure tensors, which span.

In diagonal frames an entry from $L_{a}$ to $L_{b}$ ranges over $\pi^{(b-a)_{+}}D$. Its reduction is arbitrary for $b\le a$ and zero otherwise, exactly the rule for a filtered map. Lift these entries separately. This proves fullness. A basis adapted to any filtration gives an isomorphism from the reduction of the sum of its birth lines, proving essential surjectivity.

The kernel is closed under sums, composition on either side and tensoring with arbitrary arrows, since every ambient entry in a kernel map is divisible by $\pi$. A composite of $h$ such maps has entries divisible by $\pi^{h}$. For the reverse inclusion, suppose $f=\pi^{h}B$ is allowed. The map $B$ need not preserve the original pair, but $B(\pi^{h}M)=f(M)\subset M'$. Hence

$$
(W,M)\xrightarrow{\pi}(W,\pi M)\xrightarrow{\pi}\cdots\xrightarrow{\pi}(W,\pi^{h}M)\xrightarrow{B}(W',M').
$$

Each of the first $h$ maps is an identity tensored with $\delta$, up to the canonical identifications. Since $\delta$ itself reduces to zero, composing the last of these maps with $B$ gives a factorization into $h$ members of $J$. At $h=1$ this proves generation by $\delta$. More explicitly, on a pair of lines,

$$
J^{h}(L_{a},L_{b})=\pi^{(b-a)_{+}}D\cap\pi^{h}D=\pi^{\max\{h,b-a\}}D.
$$

Quotienting the groups of arrows by $J$ gives bijections onto the filtered maps. Choose a lift of each filtered space with its isomorphism. The bijections then give the inverse functor up to isomorphism, including the tensor constraints by uniqueness of lifts in the quotient.

□

For instance, $\operatorname{Hom}(L_{0},L_{1})=\pi D$, so $\operatorname{Hom}(L_{0},L_{1})/\pi\operatorname{Hom}(L_{0},L_{1})=\pi D/\pi^{2}D$ still contains the nonzero class of $\delta$. The corresponding filtered Hom group is zero. Ambient reduction thus loses an arrow that would survive scalar reduction of the group of maps. An additive tensor functor killing $\delta$ kills all of $J$ and therefore factors through the literal quotient by sending each class of maps to the common value on that class.

There is a useful graded description of this distinction. Compare the ring used for gauges over Witt vectors by Fontaine and Jannsen [[30](/research/arithmetic-spectral-bridge/references#ref-30), §2.1, p. 8]. Here we need only an ordinary commutative graded ring, with no Frobenius structure,

$$
S=D[f,v]/(fv-\pi),\qquad \deg f=1,\quad \deg v=-1.
$$

In degree $t$, replacing each $fv$ by $\pi$ leaves a $D$-multiple of $f^{t}$ if $t\ge0$, or of $v^{-t}$ otherwise. Evaluation at $(f,v)=(\pi,1)$ is therefore injective on each component and identifies $S_{b-a}$ with $\operatorname{Hom}(L_{a},L_{b})$. Both composition and tensor of line maps multiply their representatives. Under this identification $\delta$ corresponds to $f$, and

$$
S/(f)=\kappa[v],\qquad (f^{h}S)_{b-a}\ \longleftrightarrow\ \pi^{h+(b-a-h)_{+}}D=J^{h}(L_{a},L_{b}).
$$

The intermediate depths $a+1,\ldots,a+h$ in this multiplication are all allowed. Matrices give the same description on sums.

At fixed marked objects, reduction modulo $J^{h}$ retains the image of each entry ideal in $D/\pi^{h}D$. A first difference of order $t$ is seen at $h=t+1$. Compatible entries at all levels give exactly the allowed entries over the completion, since each required divisibility is a condition on a finite prefix. For $D=\mathbb{Z}_{p}$ they recover the arrows themselves. This argument keeps the objects fixed. An unlabelled list at each level gives no such compatible entries. Appendix [A](/research/arithmetic-spectral-bridge/appendix-a) addresses the different question of recognizing a category from scalar tests.

## 4 Reading the returns by a change of primitive domain

[Web edition](/research/arithmetic-spectral-bridge/section-4) · PDF pp. 13–16

An isometry preserves the covolume of the lattice it transports. Taking the integral points of the new span in the original coordinates can change that lattice. The index of the change will measure the arithmetic return. We give the ordinary finite-dimensional form of the prime measurement of Rodgers [[6](/research/arithmetic-spectral-bridge/references#ref-6), eq. (7) and Thm. 11.1]. It requires a marking, a Euclidean structure and one specified motion for each prime.

### 4.1 Projection of the integral points

Let $S\subseteq\mathbb{Q}^{m}$ be a rational subspace and $L=S\cap\mathbb{Z}^{m}$. The mark is this full intersection. Let $t:S\to\mathbb{Q}^{n}$ be linear with $tL\subseteq\mathbb{Z}^{n}$. Write $N_{p,k}(t,L)$ for the return of its matrix on any integral basis of $L$, computed in the given target. Taking $S=\mathbb{Q}^{m}$ and $t=A$ recovers the original question. We write $h(Y)$ for the natural logarithm of the covolume of the full intersection lattice of a rational subspace $Y$ in its real span. Thus on an integral basis with column matrix $C$ the height is $\tfrac{1}{2}\log\det(C^{t}C)$, also in dimension zero with the empty determinant equal to one. A basis change of determinant $\pm1$ leaves this expression fixed.

Take $c\ge1$ coefficient coordinates with first unit column $u$. In $\mathbb{Q}^{m}\oplus(\mathbb{Q}^{c}\otimes\mathbb{Q}^{n})$, with the coordinate lattice and ordinary Euclidean metric, form

$$
G_{v}=\{(x,v\otimes tx):x\in S\},\qquad v=a/q,\quad a\in\mathbb{Z}^{c},\quad \gcd(a_{i})=1,\quad q\ge1,\quad a^{t}a=q^{2}.
$$

Here $q$ is an integer. The unit condition refers to the ordinary coefficient metric throughout.

**Proposition 4.1 (Graph increment).**

Projection of the integral points of $G_{v}$ onto the first factor identifies them with $L_{q}=\{x\in L:tx\in q\mathbb{Z}^{n}\}$. Consequently

$$
h(G_{v})-h(G_{u})=\log[L:L_{q}]=\sum_{p|q}(\log p)N_{p,v_{p}(q)}(t,L).\tag{4}
$$

*Proof.*

The output equations are $qy_{i}=a_{i}tx$. Taking an integral linear combination with coefficients $b_{i}$ such that $\sum b_{i}a_{i}=1$ gives $tx/q=\sum b_{i}y_{i}$. This proves necessity and $y_{i}=a_{i}(tx/q)$ proves sufficiency. The real pullback of the graph metric to the real span of $S$ is $I+t^{*}t$ in an orthonormal frame, independent of $v$. The common volume factor cancels. A sublattice of index $d$ has $d$ times the covolume by taking $d$ coset translates of a fundamental domain. Reduction of $t$ modulo $q$ has kernel $L_{q}$. Its image is the product of the images at the prime powers dividing $q$ exactly, since one can lift the desired inputs simultaneously in a basis of $L$ by the Chinese remainder theorem. Taking logarithms proves the claim.

□

For $t=[2]$, $v=(1,1,1,1,0)^{t}/2$ the projected domain is all of $\mathbb{Z}$. For $v=(1,1,1,2,3)^{t}/4$ it is $2\mathbb{Z}$. The squared covolumes are 5 and 20, respectively. The single new digit contributes $\log2$ to the height. Using squared volumes in the definition would double the increment. Transporting the old lattice isometrically would give zero increment. Also, the ordinary integral graph map $x\mapsto(x,tx)$ on $L$ has only unit pivots, since the input projection splits it and $L$ is primitive. The varying denominator and the renewed intersection with the mark supply the arithmetic measurement.

### 4.2 One motion per prime

For a single return, any primitive integral vector of norm $p^{k}$ will do. Divide it by $p^{k}$ in Proposition [4.1](/research/arithmetic-spectral-bridge/section-4#proposition-4.1). One can choose it separately for each $k$ by representing $p^{2k}-1$ by four squares and prepending a one. The stronger requirement in [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thm. 11.1] is to obtain every denominator by iterating a *single* isometry at $p$.

**Lemma 4.2 (Lagrange’s four squares).**

Every nonnegative integer is a sum of four integral squares.

*Proof.*

We recall a descent argument, cf. [[14](/research/arithmetic-spectral-bridge/references#ref-14), Thm. 6.6]. For $x=(a,b,c,d)^{t}$, write $Q(x)=x^{t}x$. The matrix

$$
D(x)=\begin{pmatrix} a & b & c & d \\ -b & a & d & -c \\ -c & -d & a & b \\ -d & c & -b & a \end{pmatrix}
$$

has mutually orthogonal columns of squared norm $Q(x)$, and $D(x)x=(Q(x),0,0,0)^{t}$. Thus $Q(D(x)y)=Q(x)Q(y)$. It suffices to represent primes, since $0,1$ are immediate. For 2 use $1+1$. Modulo an odd prime $l$ the sets of residues $a^{2}$ and $-1-b^{2}$ each have size $(l+1)/2$ since every nonzero square has exactly two roots. The two sets therefore intersect, so $a^{2}+b^{2}+1$ vanishes modulo $l$ for suitable $|a|,|b|\le(l-1)/2$. This positive sum is less than $l^{2}$.

Take the least positive $h<l$ with $hl=Q(x)$. If $h$ is even, pair the entries of $x$ by equal parity. Replacing each pair by its half-sum and half-difference gives an integral representation of $hl/2$, impossible. If $h>1$ is odd, choose $y\equiv x\text{ mod }h$ with all entries of absolute value less than $h/2$. Then $Q(y)=hj<h^{2}$, and $j>0$ since $h\mid x_{i}$ for all $i$ would give $h\mid l$. Now $D(x)y$ vanishes modulo $h$, so $D(x)y/h$ represents $lj$, again impossible. Hence $h=1$.

□

**Theorem 4.3 (Prime orbit in five coefficient coordinates).**

For every prime $p$ there exists $U_{p}\in\text{ SO}_{5}(\mathbb{Z}[1/p])$, independent of $t,L$, whose entire orbit $v_{k}=U_{p}^{k}u$ has the following properties for $k\ge0$. The least positive denominator of $v_{k}$ is exactly $p^{k}$, and

$$
\dfrac{h(G_{v_{k}})-h(G_{u})}{\log p}=N_{p,k}(t,L)\qquad (k\ge0).
$$

One fixed row applied to the coefficient coordinates of every output on the preceding integral graph, followed by reduction modulo $p$, gives an image of dimension $N_{p,k}-N_{p,k-1}$ for $k\ge1$.

*Proof.*

For odd $p$ choose $w\in\mathbb{Z}^{5}$ with $w_{1}=1$ and $w^{t}w=2p$ by Lemma [4.2](/research/arithmetic-spectral-bridge/section-4#lemma-4.2) applied to $2p-1$. Let $J$ negate the first coordinate. At 2 use $w=(1,1,1,1,0)^{t}$ and let $J$ swap coordinates four and five. Set

$$
U_{p}=(I-ww^{t}/p)J,\qquad B=pU_{p},\qquad b=w^{t}J.
$$

The factors of $U_{p}$ are reflections, the first reversing $w$ and fixing its orthogonal complement. Thus $U_{p}$ is an orientation-preserving isometry. On reduction $B\equiv-wb\text{ mod }p$. The two scalar products controlling the first and subsequent steps are

$$
(bu,bw)=\begin{cases} (-1,2p-2), & p\text{ odd}, \\ (1,3), & p=2. \end{cases}
$$

Both entries are units at $p$. Thus the rank-one matrix $-wb$ gives by induction

$$
a_{k}=B^{k}u\equiv(-1)^{k}w(bw)^{k-1}bu\not\equiv0\quad (\text{mod }p)\quad (k\ge1).
$$

Since $a_{k}^{t}a_{k}=p^{2k}$, no other prime can divide every entry either. Thus $v_{k}=a_{k}/p^{k}$ has primitive numerator and no cancellation is possible. Proposition [4.1](/research/arithmetic-spectral-bridge/section-4#proposition-4.1) now applies, including $a_{0}=u$.

On the integral points of $G_{v_{k-1}}$, applying the same row $b$ to the coefficient factor and reducing gives

$$
\beta_{k}:L_{p^{k-1}}\longrightarrow\mathbb{F}_{p}^{n},\qquad x\longmapsto(ba_{k-1})\dfrac{tx}{p^{k-1}}\text{ mod }p.
$$

The quotient $tx/p^{k-1}$ is integral on this domain, and $ba_{k-1}\equiv(-bw)^{k-1}bu\not\equiv0\text{ mod }p$ even at $k=1$. Hence $\ker\beta_{k}=L_{p^{k}}$. Taking indices yields

$$
\dim_{\mathbb{F}_{p}}\operatorname{im}\beta_{k}=\log_{p}[L_{p^{k-1}}:L_{p^{k}}]=N_{p,k}-N_{p,k-1}.
$$

□

The reflection in $w^{\perp}$ alone squares to the identity. Applying the odd-prime sign rule at 2 would give $bw=2$ and $B^{2}\equiv0$ mod 2. Four standard coefficient coordinates cannot work uniformly in this construction. If $4\mid q$, the sum of four squares equal to $q^{2}$ requires zero or four odd entries modulo four. Four odd entries give 4 mod 8, so all entries are even. This obstruction concerns primitive rational unit columns in the standard metric.

### 4.3 What the measurement assumes about the metric

In a general positive definite ambient metric $g$, let $J_{g}(v)$ be the volume expansion of $x\mapsto(x,v\otimes tx)$ from the fixed Euclidean domain. The right side of ([4](/research/arithmetic-spectral-bridge/section-4#eq-4)) acquires precisely $\log(J_{g}(v)/J_{g}(u))$ by the same projection. For $t=[1]$, input metric 1, output metric $\operatorname{diag}(1,2)$ and $v=(3,4)^{t}/5$ the correction is $\tfrac{1}{2}\log(33/25)$. Even agreement for every such comparison leaves some metric data undetermined.

**Proposition 4.4 (Metrics giving the same increments).**

Take $S=\mathbb{Q}^{m}$ with $m,n,c\ge1$. In input and output blocks write

$$
g=\begin{pmatrix} M_{0} & C \\ C^{t} & D \end{pmatrix},\qquad D=(D_{ij})_{1\le i,j\le c},
$$

where each $D_{ij}$ has size $n$. For a fixed positive definite $g$, formula ([4](/research/arithmetic-spectral-bridge/section-4#eq-4)) holds uncorrected for every integral $t$ and every rational unit column $v$ if and only if $C=0$, all $D_{ii}$ coincide with a common $H$, and each $D_{ij}$ for $i\neq j$ is skew-symmetric.

*Proof.*

For integral columns $y\in\mathbb{Z}^{n}$, $a\in\mathbb{Z}^{m}$ use $t=lya^{t}$, $l\in\mathbb{Z}$, and write $z=v\otimes y$. The squared expansion is the determinant of

$$
M_{0}+l(Cza^{t}+az^{t}C^{t})+l^{2}(z^{t}Dz)aa^{t}.
$$

After division by $\det M_{0}$ the linear coefficient is $2a^{t}M_{0}^{-1}Cz$, since the linear coefficient of $\det(I+lT)$ is $\operatorname{Tr}T$ by column expansion. Equality for every $l$ gives equality of coefficients. Comparing opposite unit axes forces $C=0$. The normalized determinant is then $1+ l^{2}(z^{t}Dz)a^{t}M_{0}^{-1}a$, since terms with two substituted columns vanish. Thus the quadratic form $z^{t}Dz$ in $y$ is independent of $v$. Testing coordinate columns and pair sums in $y$ determines the symmetric matrix of this form. Coordinate choices of $v$ give $D_{ii}=H$. Testing $3/5,4/5$ on each pair gives $D_{ij}+D_{ji}=0$, and $D_{ji}=D_{ij}^{t}$. Conversely the stated blocks give the common pullback $M_{0}+t^{t}Ht$ for every $t$.

□

For $c=n=2$ take $C=0$, $M_{0}=I$, $H=I$ and $D_{12}=\Bigl( \begin{smallmatrix} 0 & b \\ -b & 0 \end{smallmatrix}\Bigr)$ with $|b|<1$. The absolute cross term on two output blocks is at most $|b|$ times the sum of their squared lengths, so positivity holds. Every graph above has the same height as at $b=0$. The mixed output $((1,0),(0,1))$ has squared length $2+2b$. It tests two different output directions in the two coefficient slots, an observation absent from the prime experiment.

## 5 The direct price and the determinant bound

[Web edition](/research/arithmetic-spectral-bridge/section-5) · PDF pp. 16–19

A second measurement leads to an evaluation of $P$ at a positive real argument. We specify the choice of units because a change here alters the spectral parameter. This section proves the matrix specialization of [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thm. 5.2] directly.

### 5.1 A minimum over rational decompositions

Let $A\in\mathbb{Z}^{n\times m}$ have rank $r>0$. Fix a distance $s>0$ between two sites, the row and column sites of the matrix. The flat value assigned to a nonzero rational matrix of rank $d$ is $s\log d$. Equivalently prescribe this value on $I_{d}$ and require invariance under rational changes of basis and zero padding, since elimination reduces every such matrix to a padded identity. In a finite decomposition $A=\sum_{\nu}A_{\nu}$ into nonzero rational matrices of the same shape set

$$
r_{\nu}=\operatorname{rank}A_{\nu},\qquad v_{\nu}=\min_{i,j}v_{p}((A_{\nu})_{ij}),\qquad \mathcal{C}_{s}((A_{\nu}))=s\log\sum_{\nu}r_{\nu}\exp(-v_{\nu}/s).
$$

Use $v_{p}(0)=+\infty$ and $v_{p}(p)=1$. The entry valuations are computed in the given integral frames. Both the flat value and the aggregation rule are prescribed. The question is whether allowing cancellations between rational pieces can drive this cost below the cost of the Smith decomposition.

**Theorem 5.1 (Direct two-site price).**

The infimum $q_{p}(A;s)$ of $\mathcal{C}_{s}$ is attained and satisfies

$$
q_{p}(A;s)=s\log P_{p}(\exp(-1/s))=\max_{\alpha\in\Delta_{r-1}}\Biggl( s\operatorname{Ent}(\alpha)-\sum_{i=1}^{r}\alpha_{i}e_{i}\Biggr) ,\tag{5}
$$

where $P_{p}$ denotes the local polynomial, $e_{i}=e_{p,i}$, $\Delta_{r-1}=\{\alpha_{i}\ge0:\sum_{i}\alpha_{i}=1\}$, and $\operatorname{Ent}(\alpha)= -\sum_{i}\alpha_{i}\log\alpha_{i}$, with $0\log0=0$. The maximizing distribution is unique. A decomposition minimizes the cost precisely when its list of $v_{\nu}$, each repeated $r_{\nu}$ times, is the Smith list up to order.

*Proof.*

Use the local ring $\mathbb{Z}_{(p)}$ of rationals with denominator prime to $p$. The least-valuation elimination works here, with the same minor orders as over $\mathbb{Z}_{p}$. Thus write $A=U\Delta V$ with $U,V$ invertible over $\mathbb{Z}_{(p)}$ and $\Delta$ rectangular diagonal with pivots $p^{e_{i}}$ in increasing order of depth.

*The rank bound at each threshold.* Fix an integer $k>0$. Put $X_{k}=\sum_{v_{\nu}<k}A_{\nu}$ and $b_{k}=\#\{i:e_{i}<k\}$. The individual pieces in $X_{k}$ can have negative valuations. Their sum is $p$-integral because $A-X_{k}$ has entries in $p^{k}\mathbb{Z}_{(p)}$. Consequently

$$
U^{-1}X_{k}V^{-1}=\Delta+p^{k}C_{k},\qquad C_{k}\in\mathbb{Z}_{(p)}^{n\times m}.
$$

In the leading $b_{k}$-square block, division of row $i$ by $p^{e_{i}}$ leaves entries $\delta_{ij}+p^{k-e_{i}}(C_{k})_{ij}$. Since $k-e_{i}\ge1$ there, the determinant reduces to one modulo $p$. The block has full rank over $\mathbb{Q}$. Thus at every threshold, including $b_{k}=0$,

$$
\sum_{v_{\nu}<k}r_{\nu}\ \ge\text{ rank}X_{k}\ \ge\ b_{k}.
$$

*The minimum.* Write $w_{1}\le\cdots\le w_{l}$ for the repeated list of piece valuations, $l=\sum_{\nu}r_{\nu}$. Taking $k=e_{i}+1$ forces at least $i$ entries below $k$, so $l\ge r$ and $w_{i}\le e_{i}$ for $1\le i\le r$. Therefore

$$
\sum_{\nu}r_{\nu}e^{-v_{\nu}/s}=\sum_{i=1}^{l}e^{-w_{i}/s}\ \ge\ \sum_{i=1}^{r}e^{-w_{i}/s}\ \ge\ \sum_{i=1}^{r}e^{-e_{i}/s}.
$$

Positivity and strict decrease give equality precisely for $l=r$ and $w_{i}=e_{i}$ throughout. The rank-one summands of $U\Delta V$ attain equality. Each relevant column of $U$ and row of $V$ contains a local unit, so the corresponding summand has minimum entry order exactly $e_{i}$. All are rational, as required.

The last step is the classical entropy formula for log-sum-exp [[12](/research/arithmetic-spectral-bridge/references#ref-12), Example 3.25]. Put $Z=\sum_{i}\exp(-e_{i}/s)$ and $\pi_{i}=\exp(-e_{i}/s)/Z$. Subtracting the proposed objective from $s\log Z$ gives

$$
s\sum_{\alpha_{i}>0}\alpha_{i}\log(\alpha_{i}/\pi_{i})\ \ge\ s\left( 1-\sum_{\alpha_{i}>0}\pi_{i}\right) \ \ge\ 0.
$$

The first inequality is $\log x\le x-1$ at $x=\pi_{i}/\alpha_{i}$, with equality only at 1. Positivity of every $\pi_{i}$ proves the uniqueness assertion, including on the boundary of the simplex.

□

If probabilities $\beta_{j}$ are assigned instead to occupied depths, the maximum entropy among the corresponding axis laws is $\operatorname{Ent}(\beta)+\sum_{j}\beta_{j}\log m_{j}$. Indeed for $\beta_{j}>0$ substitute $\alpha_{i}=\beta_{j}\gamma_{i|j}$ on $e_{i}=j$. The contribution there is $-\beta_{j}\log\beta_{j}+\beta_{j}\operatorname{Ent}(\gamma_{\cdot|j})$. The conditional entropy is maximal for uniform probabilities on the $m_{j}$ copies, by the same inequality against the uniform law. In particular rank and the number of occupied levels play different roles.

Tensor products add each pair of depths, so the optimal sum inside the logarithm multiplies. Division by $a$ after pricing $A^{\otimes a}$ gives the same price for every $a\ge1$. Tensoring with $I_{b}$ repeats the list $b$ times, adding precisely $s\log b$, which is removed on subtracting the value of the identity. A single-site equality label, represented by a vector of ones, has one unit pivot and gives zero change. These facts explain the power and label normalizations in the two-site case.

Replacing $v_{\nu}$ in the cost by $\xi(\log p)v_{\nu}$, $\xi>0$, gives $s\log P_{p}(p^{-\xi/s})$ by the same proof. The direct convention has $\xi=1/\log p$. With $\xi=1$ the time in the heat trace is $(\log p)/s$. Under either fixed convention the whole price curve determines $P_{p}$ by exponentiation and polynomial uniqueness on $(0,1)$. The losses from the flat value alone are unchanged by common replication.

### 5.2 Loss, limiting slope and real volume

Write $d_{p}(s)=s\log r-q_{p}(A;s)$, and let $\bar{e}_{p}$ and $\sigma_{p}^{2}$ be the mean and variance under uniform counting on the $r$ axes. For the direct normalization,

$$
\dfrac{d}{ds}q_{p}(A;s)=\operatorname{Ent}(\pi),\qquad d_{p}'(s)=\log r-\operatorname{Ent}(\pi)\ge0,\tag{6}
$$

$$
d_{p}(s)=\bar{e}_{p}-\dfrac{\sigma_{p}^{2}}{2s}+O(s^{-2})\qquad (s\to\infty).\tag{7}
$$

Indeed differentiating $s\log Z$ gives $\log Z+\sum_{i}\pi_{i}e_{i}/s$. The inequality follows by comparison with the uniform law. For the expansion put $t=1/s$. The logarithm of $r^{-1}\sum_{i}\exp(-te_{i})$ has value zero and first two derivatives $-\bar{e}_{p},\sigma_{p}^{2}$ at zero, with bounded third derivative near zero. Multiply its Taylor expansion by $-1/t$. In particular $0\le d_{p}(s)\le\bar{e}_{p}$, the lower bound following from $Z\le r$. The upper bound is strict at every finite $s$ unless all depths coincide, by ([6](/research/arithmetic-spectral-bridge/section-5#eq-6)).

**Theorem 5.2 (Determinant bound).**

Let $D_{r}$ be the positive gcd of the nonzero $r$-minors of $A$, and $A_{I}$ any selection of $r$ independent rows. For every finite prime set $F$ and $s>0$,

$$
\sum_{p\in F}(\log p)d_{p}(s)\le\dfrac{\log D_{r}}{r}\le\dfrac{\log\det(A_{I}A_{I}^{t})}{2r}\le\log\max_{i}\|\operatorname{row}_{i}(A)\|_{2}.\tag{8}
$$

The supremum of the left side over $s,F$ equals $(\log D_{r})/r$. Equality in the middle inequality holds precisely when $A_{I}$ has just one nonzero maximal minor and its absolute value is $D_{r}$.

*Proof.*

By the minor formula $v_{p}(D_{r})=\sum_{i}e_{p,i}=r\bar{e}_{p}$. Only primes dividing $D_{r}$ can contribute. The link between the prices and the determinant is therefore

$$
\sum_{p\in F}(\log p)d_{p}(s)\le\sum_{p|D_{r}}(\log p)\bar{e}_{p}=\dfrac{\log D_{r}}{r}.
$$

Take $F$ containing these primes and let $s\to\infty$. Each term tends to its bound and the sum is finite. The remaining steps are the classical Cauchy–Binet identity and Hadamard inequality. First,

$$
\det(A_{I}A_{I}^{t})=\sum_{|J|=r}\det(A_{I,J})^{2}.
$$

In fact, expanding each column of the product in the columns of $A_{I}$ eliminates repeated choices by alternation. Grouping the permutations of each remaining subset $J$ gives the second determinant factor. Every minor in the sum is divisible by $D_{r}$ and at least one is nonzero, proving also the equality criterion. Finally orthogonalize the rows successively by subtracting projections onto earlier rows. The triangular change has determinant one, and the resulting Gram determinant is the product of squared lengths, each bounded by the corresponding original squared length.

□

**Example 5.3 (Sharpness of the Euclidean exponent).**

For $H_{2}=\bigl( \begin{smallmatrix} 1 & 1 \\ 1 & -1 \end{smallmatrix}\bigr)$ and $H=H_{2}^{\otimes a}$, $a\ge1$, put $b=2^{a}$. Then $HH^{t}=bI_{b}$ and $|\det H|=b^{b/2}$. At 2 the polynomial is $(1+z)^{a}$, since $H_{2}$ has pivots $1,2$ up to units. The supremum on the left of ([8](/research/arithmetic-spectral-bridge/section-5#eq-8)) equals $\tfrac{1}{2}\log b$. Each row has $\ell^{q}$-norm $b^{1/q}$ for $2<q<\infty$, and maximum norm one. Hence every such proposed replacement of the Euclidean norm fails already at a sufficiently large finite $s$, as in [[6](/research/arithmetic-spectral-bridge/references#ref-6), Thm. 5.2].

### 5.3 What a determinant measurement can recover

For any integral $B$ of positive rank $r$ compare

$$
[B\mid7B]\qquad \text{ and }\qquad [5B\mid5B].
$$

Both left Gram matrices equal $50BB^{t}$. Their images are $M_{B}$ and $5M_{B}$, of relative index $5^{r}$ since $M_{B}$ is free of rank $r$. At 5 every depth increases by one. A return at one more than the smallest depth of $B$ separates the two, even when the first return alone fails.

Varying labelled weights on both sides gives a stronger measurement. The inverse follows from classical determinant identities and the principal-minor criterion of Engel and Schneider [[29](/research/arithmetic-spectral-bridge/references#ref-29), Thm. 3.5]. Indeed the symmetric dilation $\Bigl( \begin{smallmatrix} 0 & A \\ A^{t} & 0 \end{smallmatrix}\Bigr)$ has vanishing principal minors on unequal numbers of row and column indices. On $k$ of each it gives $(-1)^{k}\det(A_{I,J})^{2}$ by interchanging the two blocks of columns. Such a symmetric dilation is completely reducible by its connected components. The criterion gives diagonal similarity, and symmetry forces the diagonal factors to have equal magnitude along each edge. We give the direct argument for rectangular matrices.

**Proposition 5.4 (Varying the coordinate weights).**

For any real $n\times m$ matrix $A$, the function on positive diagonal weights $X=\operatorname{diag}(x_{i})$, $Y=\operatorname{diag}(y_{j})$ given by

$$
\mathcal{D}_{A}(x,y)=\det(I_{n}+XAYA^{t})
$$

determines the absolute values of all minors with their row and column labels. Two such matrices give the same function precisely when one is obtained from the other by row and column sign changes. For integral $A$ the function determines $P_{p}$ for every prime.

*Proof.*

Expansion in the identity columns selects a principal minor on each row subset $I$. Taking out its row factors and applying the same minor expansion as above gives

$$
\mathcal{D}_{A}(x,y)=\sum_{|I|=|J|}\det(A_{I,J})^{2}\prod_{i\in I}x_{i}\prod_{j\in J}y_{j},
$$

including the empty term. The polynomial is affine in each variable separately, so the two values $1,2$ independently in every slot already determine all coefficients by repeated linear interpolation. For integral $A$, the largest nonzero minor size gives the rank. At each smaller positive size and at the rank, the minimum order of the nonzero minors gives the corresponding partial sum of depths. Successive differences recover the list.

Sign changes on rows and columns preserve all squared minors. Conversely let $A'$ give the same function. The one-entry minors give the same absolute entries. Form the bipartite graph on rows and columns, joining $i$ to $j$ when $A_{ij}\neq0$, and put $\epsilon_{ij}=A_{ij}'/A_{ij}\in\{1,-1\}$ on that edge. A chordless cycle induces a square submatrix whose only nonzero determinant terms are the two alternating perfect matchings of the cycle. Write these signed terms as $c,d\neq0$, and let $\eta,\theta$ be the respective products of the edge signs $\epsilon_{ij}$ on those matchings. Equality of squared minors gives

$$
0=(\eta c+\theta d)^{2}-(c+d)^{2}=2cd(\eta\theta-1).
$$

Thus the product of the edge signs around the cycle is one, even if the minor vanishes. Splitting any cycle at a chord gives two shorter cycles whose products multiply to the original one because the chord sign occurs twice. Induction handles every cycle.

Choose a spanning tree in each connected component and give its root sign one. Propagate signs so that the endpoint signs multiply to the edge sign on each tree edge. For each remaining edge this rule follows from the cycle it forms with the tree. Isolated vertices impose no condition. The row and column signs so obtained carry $A$ to $A'$.

□

For full row rank, varying $Y$ alone in $\det(AYA^{t})$ retains just the maximal minors in absolute value. The matrices $\operatorname{diag}(1,4)$ and $\operatorname{diag}(2,2)$ both give $16y_{1}y_{2}$, yet have different depths at 2. The two-sided record removes this ambiguity in the type. Its remaining sign freedom can still change the original map.

## 6 The response and its clock

[Web edition](/research/arithmetic-spectral-bridge/section-6) · PDF pp. 19–22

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

## 7 Inverting the averaged ratios

[Web edition](/research/arithmetic-spectral-bridge/section-7) · PDF pp. 22–28

By a histogram we mean a finite measure giving the exact weight at each distinct value. No pair labels are supplied. There are four conventions. We can count all ordered index pairs or only the ordered pairs of distinct indices, called *nonself* pairs. Dividing these counts by their totals gives respectively the law of two independent uniform draws with replacement and the law of two uniform draws without replacement. In all conventions we retain equal values contributed by distinct indices. We call every occurrence of ratio one a tie.

**Relation to distance reconstruction.** For independent draws at locations $x_{i}=G(Te_{i})$ of masses $q_{i}$, the signed log record is the autocorrelation $\sum_{i,j}q_{i}q_{j}\delta_{x_{j}-x_{i}}$. For equal masses on distinct points its positive part, rescaled, is the distance multiset of the turnpike problem [[37](/research/arithmetic-spectral-bridge/references#ref-37)]. Equal autocorrelations give homometric sets [[17](/research/arithmetic-spectral-bridge/references#ref-17)]. Rosenblatt and Seymour [[41](/research/arithmetic-spectral-bridge/references#ref-41)] also treat integer-weighted point masses and characterize homometry by factorization. One such record is invariant under translation and reflection in the chosen coordinate. Generic reconstruction up to congruence from distances [[27](/research/arithmetic-spectral-bridge/references#ref-27)] leaves exceptional configurations, and the one-dimensional sparse phase retrieval criterion in [[40](/research/arithmetic-spectral-bridge/references#ref-40), Theorem 2] assumes no collisions between nonzero differences and distinguishes the six-point case. See Example [7.5](/research/arithmetic-spectral-bridge/section-7#example-7.5).

For a fixed duration the pair function $G(Ty)-G(Tx)$ is both anti-monotone and a sum of two one-variable functions in the terminology of Chen, Huang and Kannan [[28](/research/arithmetic-spectral-bridge/references#ref-28), §2.4]. Their general reconstruction problem asks for realizations of a collection of pair values. We first exploit the special integer labels to identify a pair from one value. Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7) then uses *two* functions on the same finite nonnegative real support. Both records may have collisions. We recover the absolute positions when at least two levels occur, and also resolve the weights subject to the stated conventions.

### 7.1 A single arithmetic window

The condition on a known $T>0$ for single-edge recovery is injectivity of $(a,b)\mapsto L_{T}(a,b)$ on integer pairs $0\le a<b$. Indeed a collision gives two different binary lists, each with one copy of either endpoint, with identical histograms under all four conventions. We first give an explicit class of durations with the required injectivity.

**Lemma 7.1 (Endpoint decoding).**

For known rational $T>0$ each ratio above one in the averaged experiment determines its two nonnegative integer depths in order.

*Proof.*

The numerator has the smaller depth $a$, the denominator depth $b>a$. Put $z=e^{-T}$. Write $T=d/q$ with $d,q$ positive integers. If $z$ were algebraic, $e^{d}=z^{-q}$ and hence $e$ would be algebraic, contrary to Hermite’s theorem [[15](/research/arithmetic-spectral-bridge/references#ref-15)], proved in Lemma [B.1](/research/arithmetic-spectral-bridge/appendix-b#lemma-B.1). From ([9](/research/arithmetic-spectral-bridge/section-6#eq-9)),

$$
R_{0b}=\dfrac{Tb}{1-z^{b}},\qquad R_{ab}=\dfrac{b}{a}\dfrac{1-z^{a}}{1-z^{b}}\quad (0<a<b).
$$

Equality of two such values would give an identity of rational functions over $\mathbb{Q}$, by clearing the nonzero denominators. Only the first family has a pole at one. Its constant term at zero is $Tb$. In the second family the constant term gives $b/a$, and the first nonconstant term has degree $a$, since $1/(1-z^{b})=1+z^{b}+\cdots$. These data fix both integers.

□

The same argument about $z$ shows that even a single exact *unnormalised heat trace* $P(e^{-T})$ determines the polynomial in this arithmetic regime. This is a uniqueness statement. An additional depth $j$ changes that reading by $e^{-Tj}$. With no depth cap there is no uniform positive tolerance for this test. Ratios remain available when the readout is given only up to a positive scalar. Multiplying it by that scalar changes the trace but cancels in every ratio. The problem is to identify the type from this reduced record, even after losing the pair labels. There is no uniform separation here either. For fixed $T>0$ the binary lists $(j,j+1)$ have gaps tending to zero as $j\to\infty$, since $G(u)-\log u\to0$.

**Theorem 7.2 (Complete fibres of one averaged histogram).**

Assume nonnegative integer depths, the full matrix experiment and a specified convention above. Take a known rational $T>0$ or, more generally, any known $T>0$ with injective positive gap map on the allowed integer pairs. For each ratio above one decode $a<b$ and write $w_{ab}=w_{ba}$ for the weight of that *one* ratio, without adding its reciprocal. When there is an unequal pair, the union of all decoded endpoints is the support.

With at least three occupied depths put

$$
x_{a}=\sqrt{w_{ab}w_{ac}/w_{bc}}\qquad (a,b,c\text{\textit{ distinct and occupied}}).\tag{11}
$$

In either count convention $x_{a}=m_{a}$. For independent draws $x_{a}=m_{a}/r$, with precisely the common multiplicity scale lost. For nonself probabilities,

$$
x_{a}=\dfrac{m_{a}}{\sqrt{r(r-1)}},\qquad s=\sum_{a}x_{a},\qquad r=\dfrac{s^{2}}{s^{2}-1}.
$$

In particular even the rank is recovered in the last experiment.

With two occupied depths the counts determine the unordered multiplicities and independent draws determine the unordered fractions. For nonself probabilities, writing $w$ for the weight above one, the fibre consists of every integer $r\ge2$ for which

$$
X^{2}-rX+wr(r-1)=0\tag{12}
$$

has two positive integral roots, counted with multiplicity, in either assignment to the two depths.

A single occupied depth has arbitrary location. A nonempty count histogram gives the rank. A probability concentrated at one permits every rank in its domain. The all-pairs count is empty exactly at rank zero, the nonself count at ranks zero and one. The two probability laws require respectively $r\ge1$ and $r\ge2$.

*Proof.*

The all-pairs total and tie count are $r^{2}$ and $\sum_{a}m_{a}^{2}$. Removing the self pairs subtracts exactly $r$ from both. Every *oriented* unequal edge still has count $m_{a}m_{b}$ by Proposition [6.4](/research/arithmetic-spectral-bridge/section-6#proposition-6.4). Positive counts connect every two occupied levels. Injectivity, guaranteed at rational duration by Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1), separates different positive edges, with reciprocation giving the other orientation. Thus the edge weights are products of the factors listed in the theorem. Three vertices give ([11](/research/arithmetic-spectral-bridge/section-7#eq-11)) by cancellation and positivity. In the nonself probability case $s^{2}=r/(r-1)$, giving the asserted inverse. In the independent case rational fractions give a least integral vector by clearing denominators and removing the common divisor.

For two vertices a nonzero total count gives $r$ from $r^{2}$ or $r(r-1)$. Hence sum and product fix the unordered pair. For independent draws the sum is one and the product is $w$. In the remaining case the product of the counts at a proposed rank is $wr(r-1)$. Either assignment of the two roots gives the same positive weight, its reciprocal counterpart and remaining tie probability $1-2w$. A strictly decreasing readout has no unequal pair only when there is at most one occupied depth. The total formulas settle the empty cases.

□

This also gives a range test expressed in exact equalities. Require positive ratio locations, nonnegative weights of the stated kind, valid totals, reciprocal symmetry and decodability of every upper edge. Require completeness on the resulting vertices, consistency of all products and, after any scale choice, positive integer multiplicities. In particular independent fractions must be rational and have sum one. Check the predicted ties, including a possible zero count there. These checks suffice by forming the diagonal inclusion with entries $p^{j}$ in the recovered multiplicities and applying the forward formulas. Decodability means membership in the displayed family of Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1). Without a cap we do not assume a terminating rejection procedure for an arbitrary real input.

**Example 7.3 (Two distinct normalisations).**

On the same two depths the lists of multiplicities $(1,2)$ and $(2,2)$ give the same nonself probabilities, each oriented edge and the tie having weight $1/3$. Their independent upper weights are $2/9$ and $1/4$. At $w>1/4$ the discriminant in ([12](/research/arithmetic-spectral-bridge/section-7#eq-12)) forces $r\le4w/(4w-1)$. At $w=1/4$ the roots are $(r\pm\sqrt{r})/2$, giving precisely the square ranks $r\ge4$. After deleting ties and conditioning on an unequal pair the two orientations have probability $1/2$ each for every binary split. At three or more levels this conditioning still leaves the fractions, by normalising the common multiple returned by ([11](/research/arithmetic-spectral-bridge/section-7#eq-11)).

**Example 7.4 (Reading the inclusion back).**

At $p=2$ take $\operatorname{diag}(1,2,4,4)$. Write $u=1-e^{-1}$, $v=(1-e^{-2})/2$. Suppose we receive the following all-pairs counts at $T=1$, with only one side displayed, together with six ties and the reciprocals with equal counts.

| ratio above one | $1/u$ | $1/v$ | $u/v$ |
| --- | --- | --- | --- |
| count | 1 | 2 | 2 |

There are sixteen entries. The rational functions of $z=e^{-1}$ are $1/(1-z)$, $2/(1-z^{2})$, $2/(1+z)$. The two poles at one give the edges starting at zero and the constant terms distinguish their ends $1,2$. The third gives $(1,2)$. The three square roots in ([11](/research/arithmetic-spectral-bridge/section-7#eq-11)) are $\sqrt{1\cdot2/2},\sqrt{1\cdot2/2},\sqrt{2\cdot2/1}$, giving $1,1,2$. The tie check is $1+1+4=6$. Thus $P(z)=1+z+2z^{2}$, $Z$(log 2) $=2$ and

$$
(N_{0},N_{1},N_{2},N_{3},N_{4})=(0,1,3,7,11),\qquad N_{k}=4k-5\quad (k\ge2).
$$

The starting diagonal is one representative of the recovered type. Nonself counts would have retained just two ties. With nonself probabilities the sum in Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) is $4/\sqrt{12}$, again giving rank four.

The opening lists $(0,2,2)$ and $(0,0,2)$ have identical ratio histograms for *every* duration and each convention. At $t=\log2$ their heat traces are $3/2$ and $9/4$. More generally, once the rank is given the single additional number $-Z'(0)=\sum jm_{j}$ resolves every one- and two-level ambiguity. At one level divide by $r>0$. At levels $a<b$ subtract $ar$ and divide by $b-a$ to get $m_{b}$. A finite collection of tolerance windows cannot have the force of the full histogram on unbounded lists. Even at rank two the integer counts in finitely many fixed windows have finite range, while the pairs $(0,b)$, $b>0$, give infinitely many different histograms.

**Example 7.5 (What averaging separates).**

Even knowledge of the two extremes and all exponential ratios can fail to fix the interior. Take Bloom’s homometric sets [[11](/research/arithmetic-spectral-bridge/references#ref-11)] as lists of depths,

$$
(0,1,4,10,12,17),\qquad (0,1,8,11,13,17).
$$

Subtracting the earlier entry from the later in each of the fifteen pairs gives $1,\ldots,13,16,17$ once each in both cases. Each therefore has the same ordered differences, including six ties, and the same exponential ratios at every time. The lists are neither translates nor reflections of each other. The averaged ratio $R_{04}$ at $T=1$ occurs in the first and cannot occur in the second by Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1). Both lists occur arithmetically by using the corresponding powers of any one prime.

### 7.2 What fails when the duration changes

If time is unknown, replacing $(T,j)$ by $(T/d,dj)$ for an integer $d>1$ preserves every reading of ([9](/research/arithmetic-spectral-bridge/section-6#eq-9)). Even a known real duration can fail to distinguish integer endpoints. Since $G'(0)=1/2$ by differentiation under the integral, $L_{T}(3,5)$ initially grows twice as fast as $L_{T}(0,1)$. The former tends to $\log(5/3)$, the latter to infinity. At a positive crossing the two equal-weight binary experiments agree. The change of coordinate between two durations both controls such crossings and supplies a way to distinguish the experiments.

**Lemma 7.6 (Change of duration).**

For $c>1$ the function $F(x)=G(cG^{-1}(x))$ is strictly increasing and strictly concave on $x\ge0$.

*Proof.*

For $u>0$ put $h(u)=uG'(u)=1-u/(e^{u}-1)>0$. Then

$$
F'(G(u))=\dfrac{h(cu)}{h(u)},\qquad H(u)=\dfrac{uh'(u)}{h(u)}=\dfrac{u((u-1)e^{u}+1)}{(e^{u}-1)(e^{u}-1-u)}.
$$

Both series in the last quotient start at degree three. At degree $n\ge3$ their coefficients, multiplied by $n!$, are $n(n-2)$ and $2^{n}-n-2$. Their ratios $b_{n}$ decrease strictly. The cross difference for consecutive indices is

$$
\begin{gathered} n(n-2)(2^{n+1}-n-3)-(n^{2}-1)(2^{n}-n-2) \\ =(n^{2}-4n+1)2^{n}+n^{2}+5n-2>0, \end{gathered}
$$

by checking $n=3$ and then $n\ge4$. Give $n$ probability proportional to $(2^{n}-n-2)u^{n}/n!$. Termwise differentiation of the convergent series shows that $H$ is the mean of $b_{n}$ and $uH'(u)$ is the covariance of $n$ and $b_{n}$. It is negative since twice the covariance is the mean of $(n-m)(b_{n}-b_{m})$ for independent indices. Consequently the logarithmic derivative of $h(cu)/h(u)$ with respect to $\log u$ is $H(cu)-H(u)<0$. At zero $G'(0)=1/2$, so $F'(0)=c$ by continuity.

□

**Corollary (Exceptional durations).** *Call* $T>0$ *exceptional if two distinct pairs of* *integers* $0\le i<j$ *give the same positive log gap at* $T$. *With no bound on the depths, the* *exceptional set is countable and dense in* $(0,\infty)$ *and contains no rational number. At any* *fixed finite depth cap it is finite.*

*Proof.*

At a collision the two gaps in the coordinate $x=G(Tj)$ have the same length $L>0$ and different starting points, since $G$ is strictly increasing. At every later duration $cT$ the gap starting at $x$ becomes $F(x+L)-F(x)$, strictly decreasing in $x$ by Lemma [7.6](/research/arithmetic-spectral-bridge/section-7#lemma-7.6). Hence two fixed pairs collide at most once. Counting pairs proves the cardinality bounds, and Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1) excludes the rational durations.

Given $0<u<v$, choose positive integers $a<b$ with $G(u)<\log(b/a)<G(v)$ by density of the rationals. For each of $T=u,v$,

$$
L_{T}(ka,kb)=\log(b/a)+\log\dfrac{1-e^{-kaT}}{1-e^{-kbT}}\longrightarrow\log(b/a)\qquad (k\to\infty).
$$

For one sufficiently large integer $k$, this gap exceeds $L_{T}(0,1)=G(T)$ at $u$ and falls below it at $v$. Continuity gives a collision in $(u,v)$.

□

Thus Lemma [7.1](/research/arithmetic-spectral-bridge/section-7#lemma-7.1) supplies a simple explicit choice of duration. At any known nonexceptional duration the same fibre calculation applies by injectivity of the integer gap labels. We next remove both the integer assumption and the need to avoid exceptional durations.

**Theorem 7.7 (Two separate averaged histograms).**

Take two known durations $T,cT$ with $T>0,\ c>1$, and the same finite list of nonnegative *real* depths in each experiment. In each convention of Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) the two histograms together have exactly the fibres there, with real locations allowed. There is no identification of individual pairs between experiments. For independent draws this conclusion holds also with arbitrary positive probability weights on the finite support, the target then being the weighted law up to the listed exceptions.

*Proof.*

*Endpoints.* Use first coordinates $x=G(Tj)$, second coordinates $F(x)$. Suppose the support has endpoints $a<b$ in the first coordinate. The greatest positive log ratios are $L=b-a$ and $L'=F(a+L)-F(a)$. In each record the maximum is attained only by the two extreme levels, regardless of their multiplicities. For fixed $L>0$ the latter increment decreases strictly in $a$ by Lemma [7.6](/research/arithmetic-spectral-bridge/section-7#lemma-7.6). Thus both endpoints are known. The absence of positive gaps is already dealt with by the empty and singleton conventions.

*Deficits.* Let $q_{x}$ be the fraction or probability at $x$. For $x<y$ the contribution to the gap $y-x$ is $\kappa q_{x}q_{y}$, where $\kappa=r^{2}$ for either count, 1 for independent draws and $r/(r-1)$ for nonself probabilities. A repeated gap carries the sum of all its contributions. In the first record replace each positive gap by its deficit $L-(y-x)$ and divide its weight by the weight $\kappa q_{a}q_{b}$ of the maximum. The resulting measure on $[0,L)$ is the restriction of $A*B$, where

$$
A=\sum_{x}\dfrac{q_{x}}{q_{a}}\delta_{x-a},\qquad B=\sum_{y}\dfrac{q_{y}}{q_{b}}\delta_{b-y}.
$$

Indeed $L-(y-x)=(x-a)+(b-y)$. The restriction excludes all ties, including those between distinct indices of equal depth. Both lists begin with unit mass at zero. In the second record carry out the same division at its own maximum $L'$. The convolution on $[0,L')$ now uses the same two lists with their distances transformed by

$$
\ell(s)=F(a+s)-F(a),\qquad \rho(t)=F(b)-F(b-t)
$$

respectively. Both functions increase strictly, and $\ell(d)>\rho(d)$ for $0<d<L$ by strict concavity.

*Removing known products.* Initially only the unit entries are known. At each step form residual measures $R_{1},R_{2}$ afresh from the two deficit measures. For every known left entry at $s$ and known right entry at $t$, subtract their product at $s+t$ in the first and at $\ell(s)+\rho(t)$ in the second, when below the respective span. This subtracts each known product once, even when several occur at one atom. Both residuals consist precisely of the remaining products with at least one unknown factor.

If any entry below $L$ is unknown, it contributes with the opposite unit entry. Thus $d=\min\operatorname{supp}R_{1}$ is the least unknown distance. Write $A_{d},B_{d}$ for the masses there, taking zero for an absent entry. Then

$$
R_{1}(\{d\})=A_{d}+B_{d},\qquad R_{2}(\{\rho(d)\})=B_{d}.
$$

In the first identity a positive shift of an unknown entry would exceed $d$. In the second, unknown left distances start at $\ell(d)>\rho(d)$ or later, and only a right entry at $d$ paired with the left unit can contribute at $\rho(d)$. The two identities decide both masses even when both are positive. Each step recovers at least one new entry, so the process stops after finitely many steps. It never pairs atoms across records.

*Normalisation.* For an interior $x$ the recovered entries give

$$
\dfrac{q_{b}}{q_{a}}=\dfrac{A(\{x-a\})}{B(\{b-x\})},\qquad q_{a}=\bigl( A([0,L))+q_{b}/q_{a}\bigr) ^{-1}.
$$

This fixes all fractions. Counts give rank from their totals. In the nonself probability convention the mass at the maximum divided by $q_{a}q_{b}$ is $r/(r-1)$, fixing $r$. Without an interior point each record supplies just the two opposite gaps of equal weight and the remaining ties. The gap weight depends only on the product of the two populations and the chosen denominator, so the exchange and the rank alternatives of Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) persist at both durations. Finally invert $x=G(Tj)$ to recover the actual depths.

□

**A general change of coordinate.** Let $X,Y$ be independent with the same finitely supported probability law on an interval $I$, positive at every support point. For any known strictly increasing, strictly concave $F:I\to\mathbb{R}$, the separate laws of

$$
Y-X\qquad \text{ and }\qquad F(Y)-F(X)
$$

determine that law, allowing arbitrary singleton location and exchange of binary weights. Indeed for $x<y$ and $h>0$ with $x,y+h\in I$, both $x+h$ and $y$ lie strictly between the outer points. Their convex coefficients relative to the outer points are complementary, so

$$
F(x+h)+F(y)>F(x)+F(y+h).
$$

This gives both comparisons used in the proof, for the extreme gaps and for $\ell(d)>\rho(d)$. The rest of the reconstruction up to the final change back to depths uses only order and the product weights.

For an example with repeated differences in *both* records, return to the heat coordinate change of Lemma [7.6](/research/arithmetic-spectral-bridge/section-7#lemma-7.6). For any $t>0$ use four first coordinates

$$
0,\quad t,\quad 2t,\quad x_{3}=F^{-1}\bigl( 2F(2t)-F(t)\bigr) .
$$

Here $F$ maps the nonnegative ray onto itself and $F(3t)<2F(2t)-F(t)$, so $x_{3}>3t$. The first two adjacent gaps agree in the first coordinate. The last two agree in the second. The inverse still recovers all four positions and their individual positive probabilities.

**Stability on the real ray.** For a quantitative endpoint estimate suppose $c=2$, with $Tj\in[0,1]$ for every depth $j$. Compare two supports whose first-coordinate spans are $L_{1},L_{2}\ge\lambda>0$, with starts $a_{1},a_{2}$ and second spans $M_{1},M_{2}$. If the two first spans and the two second spans each differ by at most $\eta$, then

$$
|a_{1}-a_{2}|\le27\eta/\lambda,\qquad |(a_{1}+L_{1})-(a_{2}+L_{2})|\le\eta+27\eta/\lambda.
$$

Indeed on this interval $F'\le2$ and $-F''\ge1/9$, as proved directly at the start of Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1). Shortening the longer span to the shorter one changes its second span by at most $2\eta$. Over the common length the two increments therefore differ by at most $3\eta$, and by at least $\lambda|a_{1}-a_{2}|/9$ on integrating the curvature. In original depths multiply the estimates by $4/T$ by Lemma [8.1](/research/arithmetic-spectral-bridge/section-8#lemma-8.1). If both candidates explain the same full records with each signed log displaced by at most $\epsilon$, their maxima satisfy this premise with $\eta=2\epsilon$.

For the entire law a qualitative uniform statement holds on a compact family. Fix the durations and the number of points $s\ge3$ in a bounded closed depth interval. Require all masses and all adjacent depth separations to be bounded below by a fixed positive constant. In increasing order the locations and probability weights then form a compact set. The two independent-draw laws vary continuously under weak convergence, since integration of a bounded continuous test function is a finite sum of continuous terms. The inverse is uniformly continuous for any metric inducing weak convergence on the record space. Otherwise two sequences of parameters a fixed distance apart with records approaching one another would have subsequential limits violating Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). This allows repeated gaps. It gives no rate for the interior. If the separation condition is dropped, triples collapsing to two different singletons already have records converging to the same pair of point masses at zero.

**Limits of calibration.** If only $c$ is known, the same argument recovers the scaled depths $Tj$ whenever there are at least two levels. Under the integer-depth premise these numbers generate a subgroup $d\mathbb{Z}$ with $d>0$, since the integers $j$ have a positive greatest common divisor. The possible durations are exactly $d/k$ for positive integers $k$. Indeed every duration must divide $d$ in this sense by an integral linear combination, and each such division gives integer depths. The convention that the positive depths are relatively prime selects $T=d$.

One interval alone on the real ray allows a common positive translation of the first coordinates followed by inversion of $G$. The restriction to the nonnegative ray is also material. Extend the integral in ([9](/research/arithmetic-spectral-bridge/section-6#eq-9)) to real arguments. Then $G'$ is the mean of $v$ with density proportional to $e^{-uv}$ on $[0,1]$, and $G''$ is minus its variance. For $u<0$, $F'(G(u))= cG'(cu)/G'(u)>c$. This derivative tends to $c$ at zero and at minus infinity since $G'(u)= 1/u-1/(e^{u}-1)\to1$ at minus infinity. For sufficiently small $l>0$, $D(x)=F(x+l)-F(x)$ therefore satisfies

$$
D(-1)>D(-l)>cl=\lim_{x\to-\infty}D(x).
$$

A value strictly between the first two is taken on both sides of $-1$ with $x+l<0$. The corresponding two equal-weight pairs have identical gaps at both durations.

## 8 Precision and reference modes

[Web edition](/research/arithmetic-spectral-bridge/section-8) · PDF pp. 28–31

Assume now that the integer depths are bounded by a known integer $D\ge1$. Unless specified otherwise each signed logarithm can move independently by the stated absolute error, with all weights retained. An atom consisting of several pairs can split. There is no additional flag indicating equality of two depths. Errors in evaluating the proposed labels must be allowed for in the tolerance.

**Lemma 8.1 (Curvature estimates).**

For $u\ge0$, $0<G'(u)\le1/2$ and $0<-G''(u)\le1/4$.

$$
\text{\textit{For }}0\le u\le1\text{\textit{,}}G'(u)\ge1/4\text{\textit{ and }}-G''(u)\ge1/16\text{\textit{.}}
$$

*Proof.*

Use the tilted mean and variance above. The variance is bounded by the mean square deviation from $1/2$, at most $1/4$. Integrating from $G'(0)=1/2$ gives the derivative bounds. For $0<u\le1$ direct differentiation gives

$$
-G''(u)=\dfrac{1}{u^{2}}-\dfrac{1}{(2\sinh(u/2))^{2}}\ge\dfrac{1-(1+u^{2}/24)^{-2}}{u^{2}}\ge\dfrac{2}{24(1+1/24)^{2}}>\dfrac{1}{16}
$$

by the first two terms of the hyperbolic sine series. Use continuity at zero.

□

**Theorem 8.2 (One short interval).**

At $T=D^{-2}$ distinct signed log labels, including a single label for ties, have separation at least $1/(16D^{4})$. Thus absolute error strictly below $1/(32D^{4})$ permits the full inversion of Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2), with its exceptions. At this duration the order for individual labels is sharp.

*Proof.*

For index difference $k>0$, integration of $1/2-u/4\le G'(u)\le1/2$ gives

$$
\dfrac{kT}{2}-\dfrac{T^{2}D^{2}}{8}\le L_{T}(a,a+k)\le\dfrac{kT}{2}.
$$

The bands, including zero, are at least $3T/8$ apart. Inside one band an increase of one in $a$ decreases the reading by

$$
\int_{0}^{T}\int_{0}^{kT}[-G''(Ta+s+t)]dtds\ \ge\ kT^{2}/16
$$

whenever both pairs are available. Reflecting the bands gives the negative labels. For $D\ge2$ compare $(0,1)$ and $(1,2)$. The same integral is at most $T^{2}/4$.

□

For a measured value $y$, round $2|y|/T$ to the nearest integer. The deviation from $k$ is at most $1/4+1/16<1/2$ under the stated error. Zero gives a tie. Otherwise keep the sign and search the decreasing list in that band by bisection, comparing the neighbouring labels at the end. This uses $O(\log(D+1))$ real comparisons per entry. It says nothing about the cost of obtaining every entry. For instance the series for $f_{1}(u)$ has terms $(-u)^{n}/(n+1)!$ on $[0,1]$ and alternating remainder bounded by the first omitted magnitude. If $v=(1-f_{1}(u))/(1+f_{1}(u))$, then

$$
G(u)=2\sum_{n\ge0}\dfrac{v^{2n+1}}{2n+1},\qquad \sum_{n\ge m}\dfrac{2v^{2n+1}}{2n+1}\le\dfrac{2v^{2m+1}}{(2m+1)(1-v^{2})}.
$$

These follow by integration of the geometric series. They permit interval checks with a reserved margin.

### 8.1 Adding a known summand

In holographic phase retrieval a known part of the signal allows one to extract a cross-correlation from Fourier intensities and solve a linear inverse problem [[26](/research/arithmetic-spectral-bridge/references#ref-26)]. Here an added mode also creates identifiable cross terms. Its separation from the original support lets us count them one depth at a time. Because the experiment can be normalized, we must also recover the denominator from the observed probabilities.

**Theorem 8.3 (One separated reference).**

Adjoin a single depth $6D$ by direct sum before averaging. Take $T=1/D$. Each of the four full histograms determines the original list including rank, even with signed log errors strictly below $1/(8D)$. Keep a flag if a probability experiment is undefined. The order $D^{-1}$ is optimal under independent displacements, even allowing further fixed reference modes and adaptive choices of duration and references.

*Proof.*

All old gaps have magnitude at most $G(1)\le1/2$, whereas the positive gaps to the appended mode satisfy

$$
G(6)-G(j/D)\ge\log6-1/2.
$$

A cut at $0.9$ separates the two sets under the stated error. The same cut works at depth $5D$, since $\log5-1/2-1/8>0.9$. The crossing labels are separated by at least $1/(4D)$ by Lemma [8.1](/research/arithmetic-spectral-bridge/section-8#lemma-8.1). Nearest labels therefore recover exactly the crossing bins. Their counts are $m_{j}$. For original rank $r\ge1$ their total probabilities are

$$
\dfrac{r}{(r+1)^{2}}\quad \text{ for independent draws},\qquad \dfrac{1}{r+1}\quad \text{ for nonself draws}.
$$

Both decrease strictly on these integers. Once $r$ is known, multiply the bins by the corresponding denominator of the pair law. Absence of crossings, including an undefined nonself law for the single appended mode, gives $r=0$.

To bound the possible precision, compare the original singletons $D$ and $D-1$ for $D\ge2$. Match all pairs by index after each addition. At every duration the displacement of a crossing is at most

$$
G(TD)-G(T(D-1))\le\log(D/(D-1)),
$$

since $G'(u)=1/u-1/(e^{u}-1)<1/u$ for $u>0$. All other pairs agree. Pairwise midpoints give a common report at half this bound. With identical reports at every preceding step a choice based on the past is the same for both sources, so the construction continues. This lower bound uses the freedom to split coincident readings.

□

If the crossing total and each crossing probability are measured with errors, a rank cap $B\ge1$ gives a further simple rule. Require the total error to be less than half the minimum separation of the corresponding displayed values at $1,\ldots,B$ together with zero. After rounding the total to find $r$, require the error of each bin times the pair denominator to be strictly below $1/2$. Both conditions hold for errors below a sufficiently small absolute multiple of $B^{-2}$. Indeed adjacent independent totals differ by $(r^{2}+r-1)/((r+1)^{2}(r+2)^{2})$, and adjacent nonself totals by $1/((r+1)(r+2))$. A bound for each bin alone need not give the required bound for their sum.

**Proposition 8.4 (Unrestricted integer lists).**

For one fixed direct-sum experiment with integer reference depths at known rational $T>0$, with no depth or rank cap, three distinct appended levels are necessary and sufficient for uniform recovery with counts or nonself probabilities. With independent probabilities no fixed finite addition guarantees the rank.

*Proof.*

Three distinct levels guarantee the triangles in Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2). Subtract the known multiplicities. If the references occupy at most two levels, include them in a set of exactly two. Choose distinct total multiplicities at those levels, each larger than every reference multiplicity. Exchange them, then subtract the fixed references in both cases. This gives different admissible original lists with identical augmented reports. For independent draws one can replicate any nonempty augmented list and then subtract the same references.

□

The single-experiment hypothesis matters. For instance with all-pairs counts one can compare the readings before and after adding one depth zero. Subtract the count histograms. Every new positive log $G(Tj)$ has count $m_{j}$ for $j>0$, and the increase in ties is $2m_{0}+1$.

**Proposition 8.5 (Reading a scalar image).**

Over $\mathbb{Z}/p^{K}\mathbb{Z}$, $K\ge1$, take only the nonzero Smith axes of a map into one coordinate. Suppose one may append a unit axis and read nonself counts at $T=1/K$. The image ideal is then determined with absolute log error strictly below $1/(8K)$. The same holds if one reads an integral lift before truncation.

*Proof.*

The zero image has no axis, and after adding the unit there are no nonself pairs. Otherwise the original axis has depth $j<K$ and the two log readings are $\pm G(j/K)$, both zero for a unit. Adjacent nonnegative labels through $K$ are separated by at least $1/(4K)$ by Lemma [8.1](/research/arithmetic-spectral-bridge/section-8#lemma-8.1). Read the absolute value of either entry and round to the nearest label, giving $p^{j}$ times the ring. For an integral lift even a zero residue can have a finite depth $j\ge K$. Clip every reading in absolute value above ($G((K-1)/K)+G(1)$)$/2$ to the zero ideal. Monotonicity and the same spacing at the boundary justify this rule. A missing lift axis again gives no pairs.

□

Here the reference is available inside the ring. A depth $6K$ would vanish there. The direct sum and the choice of scalar composite are extra operations. An isolated single axis has no nonself pairs at any depth, and all its self ratios are one.

For comparison, two separate durations without any extra summand suffice at a different precision. For independent draws from a nonempty list the target is the normalised law modulo the singleton and exchange ambiguities in Theorem [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2). At $1/D,2/D$ a log tolerance strictly below $1/(4096D^{2})$ suffices for this target with exact weights. Appendix [C](/research/arithmetic-spectral-bridge/appendix-c) proves the bound, the obstruction to attaining this order with one unmarked duration, and the distinct costs when only sampled ratios are available.

## 9 The position of an image

[Web edition](/research/arithmetic-spectral-bridge/section-9) · PDF pp. 31–35

A unit axis in the first coordinate has the same returns as one in the second. A single coordinate projection distinguishes them. To quantify what the projection adds, fix $K,n\ge1$ and put $R_{j}=\mathbb{Z}/p^{j}\mathbb{Z}$, $R=R_{K}$. We give the target $R^{n}$ a frame. The unknown $S$ is any submodule of this target, kept fixed throughout the experiment. All such $S$ occur by taking generating columns and lifting their entries to integers.

One question specifies a row $a$ on the target and obtains the integer

$$
d_{S}(a)=\log_{p}|aS|,\qquad h_{S}(a)=K-d_{S}(a),\qquad aS=p^{h_{S}(a)}R.
$$

Here $h_{S}$ is the associated divisibility order. The last equality holds since a nonzero ideal is generated by an element of least order, and the zero ideal has order $K$. If $S$ is the image of $A$ at this precision, we have made the $K$-th return measurement on $aA$. In particular the new ingredient is the choice of the row before taking the return. No list of directions of $A$ is supplied by its depth polynomial.

Call $a$ *primitive* when some entry is a unit, and identify two primitive rows if one is a unit multiple of the other. Their classes are labelled in the given frame. All rows are covered by the rules

$$
d_{S}(ua)=d_{S}(a)\quad (u\in R^{\times}),\qquad d_{S}(p^{t}a)=\max\{d_{S}(a)-t,0\},\qquad d_{S}(0)=0.
$$

Every nonzero row is $p^{t}$ times a primitive one. Thus a primitive question can simulate any nonzero question, also in a sequential experiment. We count questions, allowing unrestricted computation with their answers. A fixed design chooses all questions in advance. With feedback each choice can depend on all previous answers. Costs below are the least worst-case counts for exact deterministic recovery.

### 9.1 The labelled and unlabelled records

Write $\Pi_{i}=(p^{i}-1)/(p-1)$ for $i\ge0$ and $B=p^{n-1}$.

**Theorem 9.1 (Reconstruction in a frame).**

The embedded image is given exactly by

$$
S=\bigcap_{[a]}a^{-1}\bigl( p^{K-d_{S}(a)}R\bigr) ,\tag{13}
$$

over primitive classes. The fixed cost is $\Pi_{n}B^{K-1}$. Each class is indispensable even if all nonprimitive questions are allowed. The image is the coarsest record determining all scalar lengths after known linear maps out of the target.

*Proof.*

Every element of $S$ satisfies the tests. In a Smith frame (Lemma [2.1](/research/arithmetic-spectral-bridge/section-2#lemma-2.1)) write $S$ on the axes as $p^{e_{i}}R$, with $e_{i}=K$ on absent axes. If $x\notin S$, its coordinate on some axis violates that divisibility. The corresponding coordinate row in the original frame is primitive, so it occurs in ([13](/research/arithmetic-spectral-bridge/section-9#eq-13)). These coordinates are used only in the proof. In particular for the dot product pairing between rows and columns,

$$
H=S^{\perp}=\{u:uS=\{0\}\},\qquad H^{\perp}=S.
$$

Indeed, multiplying the violated row by $p^{d_{S}(a)}$ kills $S$ and still detects $x$. The argument applies also with rows and columns interchanged. This is the elementary chain ring case of orthogonal duality over finite Frobenius rings [[22](/research/arithmetic-spectral-bridge/references#ref-22), Theorems 7.2 and 7.7]. For this ring the additive character $x\mapsto e^{2\pi ix/p^{K}}$ has trivial kernel, so its character annihilator is exactly the row annihilator used here.

Multiplication by units acts freely on primitive rows by inspection of a unit coordinate. Counting the orbits gives

$$
\dfrac{p^{Kn}-p^{(K-1)n}}{p^{K}-p^{K-1}}=\Pi_{n}B^{K-1}.
$$

Omit the class of $a$. Compare

$$
S_{0}=\ker a,\qquad S_{1}=a^{-1}(p^{K-1}R).
$$

Use a frame with $a=(1,0,\ldots,0)$, possible by pivoting on a unit. A row $(c,v)$ sees on $S_{0}$ the ideal generated by the entries of $v$. On $S_{1}$ it adds $cp^{K-1}R$. If $v\neq0$, the original ideal already contains $p^{K-1}R$. If $v=0$ and $c$ is a nonunit, the added ideal vanishes. This leaves exactly the omitted class, on which the two answers are 0 and 1. For instance modulo four the omission of $(1,0)$ on a plane hides the change from $x_{1}=0$ to $x_{1}$ even, with $x_{2}$ free.

For a known matrix $D$ one has $d_{DS}(b)=d_{S}(bD)$, including nonprimitive composites. Thus the image suffices, and every record sufficient for all these questions determines the image by taking $D$ to be the identity in ([13](/research/arithmetic-spectral-bridge/section-9#eq-13)).

□

The two modules in the omission argument may require different numbers of generators. The conclusion concerns unrestricted images. If $S$ is already known to be a sum of ideals on the given axes, the $n$ coordinate questions suffice. Each of the $n$ changes from the full module obtained by replacing one factor $R$ by $pR$ requires a different question. After a common power of $p$ is removed, a distinguishing row must have its only unit in the changed coordinate.

**Proposition 9.2 (Erasing the labels).**

The multiset of answers, one per primitive class with all repetitions, is equivalent to the Smith list padded to $n$ entries with $K$.

*Proof.*

An invertible change of frame permutes the questions. Conversely count all rows $b\in R^{1\times n}$ with $bS\subseteq p^{k}R$, for each $1\le k\le K$. Their number is

$$
1+\sum_{t=0}^{K-1}\dfrac{|R^{\times}|}{p^{nt}}\#\{[a]:h_{S}(a)+t\ge k\}.
$$

The initial 1 counts the zero row. Multiplication of primitive rows by $p^{t}$ has fibres of size $p^{nt}$ on the rows of order exactly $t$. It therefore suffices to know the multiset. In the Smith frame the fraction of all rows satisfying the test is

$$
\prod_{i=1}^{n}p^{-\max\{k-e_{i},0\}}=p^{-N_{k}},\qquad N_{k}=\log_{p}|S\text{ mod }p^{k}|.
$$

Taking second differences recovers the entries below $K$ with their multiplicities. Subtracting their number from $n$ supplies the rest.

□

Thus the unlabelled multiset gives the type of a linear code over the finite chain ring $R$. The multiplicity of $e<K$ in the recovered Smith list counts cyclic summands of length $K-e$. This multiset of lengths differs from the geometric record of Honold and Landjev [[33](/research/arithmetic-spectral-bridge/references#ref-33), Definition 5.3 and Theorem 5.1]. For codes projecting onto $R$ in every coordinate, they take the projective Hjelmslev points of the columns of a generator matrix. Equivalence of their multisets characterizes semilinear code isomorphism. Our questions range over ambient rows for an arbitrary submodule. Retaining their labels recovers the submodule in its frame.

For labelled measurements of the same integral map at all precisions, the recovered images reduce compatibly. They determine its image over $\mathbb{Z}_{p}$ as the set of vectors satisfying all their congruences. In a single $p$-adic Smith frame these are the given divisibilities on the nonzero axes and divisibility by every $p^{k}$ on the remaining axes. This also proves closedness directly. At one precision a missing axis may equally well be a deeper pivot.

### 9.2 Feedback and the choice of a lift

**Theorem 9.3 (Image recovery with feedback).**

The exact cost with feedback on the same $S$ is

$$
\Pi_{n}+(K-1)(B-1).
$$

*Proof.*

Work with the annihilator $H=S^{\perp}$. In the row spaces define

$$
H_{j}=\{u\in R_{j}^{1\times n}:p^{K-j}u\in H\},\quad V_{j}=H_{j}\text{ mod }p,\quad r_{j}=\dim_{\mathbb{F}_{p}}V_{j},\quad H_{0}=0.
$$

For $1\le j\le K$, multiplication by $p^{K-j}$ here is the additive injection from precision $j$ to precision $K$. A full question tells us $a\text{ mod }p^{j}\in H_{j}$ exactly for $j\le h_{S}(a)$. Reduction takes $H_{j+1}$ into $H_{j}$, so $V_{j+1}\subseteq V_{j}$. Moreover

$$
H_{j}\cap pR_{j}^{1\times n}=pH_{j-1},\qquad |H_{j}|=p^{r_{j}}|H_{j-1}|.\tag{14}
$$

The first equality follows by writing $u=py$ and testing $p^{K-j+1}y\in H$. The second follows by reduction modulo $p$. Lifts in $H_{j}$ of a basis of $V_{j}$ therefore generate $H_{j}$ together with $pH_{j-1}$.

Our invariant at the end of level $j$ is that $H_{j}$ is known and we have kept full rows whose reductions form an ordered basis of $V_{j}$, with the answer to each row. The answers certify that their reductions modulo $p^{j}$ lie in $H_{j}$.

In coding terminology, $V_{j}$ is the reduction modulo $p$ of $(H:p^{K-j})=\{a:p^{K-j}a\in H\}$. These are the residue codes of the tower in Norton and Sălăgean [[39](/research/arithmetic-spectral-bridge/references#ref-39), §3], in reverse order. There one can start from a generator matrix. Here even the dimensions $r_{j}$ have to be found from the scalar answers. The search will retain both the spaces and suitable lifts. *Finding a subspace.* Suppose a subspace $V$ of a $d$-dimensional space over $\mathbb{F}_{p}$ has unknown dimension $s$. Grow the flag of an ordered basis one coordinate at a time. At position $i$ the intersection with the preceding space is known, say of dimension $c$. Test the new basis vector plus a representative of each coset of this intersection in the preceding space, starting with zero added. A new vector of $V$ can be scaled to have $i$-th coordinate one if it first occurs at this step. Two successes would differ by a vector in the known intersection. Stop on the first success and adjoin the vector. There are at most $p^{i-1-c}$ trials. The exponent counts preceding steps without a gain of dimension. On the $d-s$ unsuccessful steps it therefore runs through $0,\ldots,d-s-1$. On each successful step it is at most $d-s$. The total number of membership tests is at most

$$
\sum_{t=0}^{d-s-1}p^{t}+sp^{d-s}=\Pi_{d-s}+sp^{d-s}.
$$

Apply this first to $V_{1}$ with $d=n$, using an arbitrary full-precision lift of each test vector. Save all answers and the actual rows giving the successful basis. *Passing from* $j$ *to* $j+1$. For a nonzero $v\in V_{j}$ form the set

$$
\{x\in R_{j+1}^{1\times n}:x\text{ mod }p=v,\quad x\text{ mod }p^{j}\in H_{j}\}.
$$

Take its classes modulo $pH_{j}$, available from the preceding calculation. There are

$$
L_{j}=\dfrac{p^{n}|H_{j-1}|}{|H_{j}|}=p^{n-r_{j}}
$$

classes, since the choices at precision $j$ form one fibre of $H_{j}\to V_{j}$ and each has $p^{n}$ extensions. Indeed, $pH_{j}$ preserves these two conditions and has size $|H_{j}|$. By ([14](/research/arithmetic-spectral-bridge/section-9#eq-14)) at $j+1$, membership in $H_{j+1}$ is constant on a class. Two successes reduce to the same $v$, so their difference belongs to $H_{j+1}\cap pR_{j+1}^{1\times n}=pH_{j}$. Thus at most one class succeeds. Testing one full row over each class, until success or exhaustion, decides membership in $V_{j+1}$ and on success supplies a lift.

It is important to vary the lower digits also. At $K=3$ take $H=\langle e_{1},p^{2}e_{2}\rangle$ in row coordinates. At level two both $e_{1}+pe_{2}$ and $e_{1}$ lie in $H_{2}$. The former has no extension to $H_{3}$, while the latter extends. Fixing the former would lose a direction.

Perform the flag search for $V_{j+1}$ inside $V_{j}$ in the ordered basis given by the preceding successful rows. At each position test the basis vector itself first, starting with the class of its actual saved row. That full answer is already available even when it fails at precision $j+1$. This saves at least one trial at each of the $r_{j}$ positions. A saved failure discards just its class, so the other classes still have to be considered. A success, saved or new, again supplies an actual row. With $L_{i}=p^{n-r_{i}}$ for all $i$, the additional cost is bounded by

$$
\begin{gathered} \underbrace{L_{j}}_{\text{classes per test}}\underbrace{\bigl( \Pi_{r_{j}-r_{j+1}}+r_{j+1}p^{r_{j}-r_{j+1}}\bigr) }_{\text{bound on membership tests}}-\underbrace{r_{j}}_{\text{saved trials}} \\ =\Pi_{n-r_{j+1}}-\Pi_{n-r_{j}}+r_{j+1}L_{j+1}-r_{j}. \end{gathered}
$$

Adding the initial cost $\Pi_{n-r_{1}}+r_{1}L_{1}$ gives at most

$$
\Pi_{n-r_{K}}+r_{K}L_{K}+\sum_{1\le j<K}r_{j}(L_{j}-1)\ \le\ \Pi_{n}+(K-1)(B-1).
$$

Indeed $\Pi_{t}\ge t$ gives the bound on the first two terms by splitting $\Pi_{n}$ at $n-r_{K}$. For positive $t$, $t\le p^{t-1}$ gives $t(p^{n-t}-1)\le B-1$. The contribution at $t=0$ is zero. We now have $H_{K}=H$ and hence $S$ by double annihilation. *Forcing the cost.* For $n=1$ one answer determines the ideal and two distinct ideals rule out zero questions. For $n>1$ consider just cyclic annihilators. A primitive row at precision $j$ spans a free line $\lambda_{j}$. Its reductions $\lambda_{i}$ are free lines for $1\le i\le j$. The possible annihilator $p^{K-j}\lambda_{j}$ has the following answer on a primitive query. The order $h_{S}(a)$ equals the largest $i\le j$ for which $a\text{ mod }p^{i}$ spans $\lambda_{i}$, with zero allowed for no match. Indeed for $i\le j$ we must have $p^{j-i}a\in\lambda_{j}$ modulo $p^{j}$. In a frame with $\lambda_{j}$ first this says precisely that the remaining coordinates vanish modulo $p^{i}$. For $i>j$ the order of $p^{K-i}a$ is strictly below $K-j$, which excludes membership.

Organize the lines in a tree. Its root has $\Pi_{n}$ residue lines as children. Each line at level $1\le j<K$ has $B$ children, by normalizing a unit coordinate to one and choosing the other new digits. A primitive query traces a path to level $K$.

At the current node $\lambda_{j}$ let $U$ be its untried children. After each answer the possible annihilators must still include

$$
\underbrace{p^{K-j}\lambda_{j}}_{\text{stop here}}\qquad \text{ and }\qquad \underbrace{p^{K-i}\lambda_{i}\quad (j<i\le K,\ \lambda_{j+1}\in U)}_{\text{any continuation through an untried child}}.
$$

In the second expression the lower lines are the reductions of $\lambda_{i}$. At the root the stopping choice means $H=0$. Queries diverging earlier have their common answer at the first mismatch. For a path through the current node, reject a new child while another remains, deleting it from $U$ and returning $j$. Repeating a rejected child gives $j$ again. Every displayed possibility still retained gives exactly this answer.

Even the last child must be tried, since stopping and extending to that child give distinct modules. When it is tried, commit to it. No earlier question has gone through it. If its level is $K$, return $K$. Otherwise the same question tries one of its $B$ children. Reject that child immediately and return the new level. This preserves the displayed alternatives since $B>1$, and prevents the query from testing a second new level beyond the commitment. Thus the root costs $\Pi_{n}$ questions and each subsequent branching costs at least $B-1$ further questions. Double annihilation realizes each surviving choice as a genuine image.

□

On a plane modulo eight the two costs are twelve and five. For zero target dimension the only possible image is zero and neither design needs a question. Over a field $(K=1)$ both costs are $\Pi_{n}$. Here a question tests whether a specified point of projective space lies in the unknown annihilator, which may even be zero. Héger, Patkós and Takáts [[31](/research/arithmetic-spectral-bridge/references#ref-31)] ask whether an unknown projective point lies in a chosen subspace. In dimension three over $\mathbb{F}_{p}$ their adaptive cost is $2p-1$, whereas distinguishing zero from every possible line here already costs $p^{2}+p+1$.

## 10 Retaining the input

[Web edition](/research/arithmetic-spectral-bridge/section-10) · PDF pp. 35–39

The two coordinate projections $R^{2}\to R$ have the same image. On the image of $\operatorname{diag}(p,1)$ they give $pR$ and $R$. A list of embedded images at the vertices therefore leaves open even the length at the end of a path. We now change what is measured.

Fix a persistent $A:R^{m}\to R^{n}$ in given frames and allow the same input $x$ to occur in both terms of $ax+bAx$. In one experiment $x$ ranges over *all* of $R^{m}$. Only the scalar image length is returned. Thus we have the labelled graph experiment

$$
\Gamma_{A}=\{(x,Ax):x\in R^{m}\},\qquad K-d_{\Gamma_{A}}(a,b)=v(a+bA),\tag{15}
$$

where the two rows $a,b$ are arbitrary and $v(y)=\max\{0\le j\le K:y\equiv0\text{ mod }p^{j}\}$. Indeed the entries of $a+bA$ generate its image ideal, and $v(0)=K$. Each offset $a$ costs a separate question. We may neither restrict $x$ to a chosen subspace nor ask for several output rows at once.

The graph embedding itself has a left inverse, hence only unit pivots. The information comes from its placement. For each coordinate row $b$ the unique offset giving $K$ in ([15](/research/arithmetic-spectral-bridge/section-10#eq-15)) is $-bA$. This proves recovery already, by a fixed list independent of $A$. In particular every record sufficient for all graph questions determines $A$, and $A$ suffices. By comparison all image measurements are invariant under replacing $A$ by $Ag$ with $g$ invertible on the input.

**Example 10.1 (An offset modulo eight).**

Both $x\mapsto2x$ and $x\mapsto6x$ have image $2R$. The row $(2,-1)$ on the graph gives the ideals 0 and $4R$, of cardinalities one and two. Their lengths are 0 and 1, and their orders are 3 and 2. The retained input already matters in one dimension.

### 10.1 How many graph measurements?

**Theorem 10.2 (Exact cost for a map).**

For $m,n\ge1$, put $Q=p^{m}$. The least worst-case counts for ([15](/research/arithmetic-spectral-bridge/section-10#eq-15)) on all $n$-by-$m$ matrices are

$$
\begin{gathered} \text{\textit{fixed }}\qquad \text{\textit{ with feedback}} \\ nQ^{K-1}(Q-1)\qquad nK(Q-1). \end{gathered}
$$

Primitive joint rows suffice. Arbitrary joint rows cannot improve the counts. If either dimension is zero the cost is zero.

*Upper bounds for Theorem [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2).*

Take $b$ a coordinate row. Write the corresponding unknown row in $K$ digits, least significant first, each in $\mathbb{F}_{p}^{m}$. With $a$ the negative of a proposed row, the answer is the length of the common initial segment. Given a prefix, try all but one of the $Q$ possible next digits with arbitrary higher digits. A match or elimination gives the next digit. This uses at most $K(Q-1)$ questions per row. In a fixed design try all but one last digit at *every* prefix of length $K-1$. Two different prefixes are distinguished by any trial over the first, with answer at least $K-1$ there and less on the second. Within a prefix at least one of two distinct words is tried and detected by equality. This proves both upper bounds by primitive joint rows.

□

The common-prefix score also occurs in the guessing game of Afshani et al. [[23](/research/arithmetic-spectral-bridge/references#ref-23)], where one must learn both a binary word and a hidden permutation of the positions. Here the digit order is known, each digit has $Q$ possible values and a question may use a linear combination of the unknown words.

For the converse it is essential to allow $b$ to mix the outputs. At the first uncertain digit the condition for a higher answer is an affine hyperplane condition. The point indicator calculation below is classical. Multiplying the affine forms of hyperplanes which cover all but one point of $\mathbb{F}_{Q}^{d}$ and avoid that point gives a polynomial supported there. By the lemma below its degree is at least $d(Q-1)$. This is the hyperplane case of Jamison’s covering bound, dual to the affine blocking theorem of Brouwer and Schrijver [[18](/research/arithmetic-spectral-bridge/references#ref-18), [13](/research/arithmetic-spectral-bridge/references#ref-13)]. Indeed, translate the omitted point to zero and write the hyperplanes as $\lambda(x)=1$. Their forms $\lambda$ meet every dual hyperplane avoiding zero, and adding zero meets the others. Conversely translate a blocking set to contain zero and use its remaining forms. The grid bound of Alon and Füredi [[25](/research/arithmetic-spectral-bridge/references#ref-25), Theorem 5] also yields the degree threshold for support at one point by taking all $d$ grid sizes equal to $Q$.

For $K=1$ this covering argument already handles feedback. Identify each row with an element of $\mathbb{F}_{Q}$ by a vector space isomorphism $\mathbb{F}_{p}^{m}\simeq\mathbb{F}_{Q}$. For $b\neq0$ the answer is one exactly on the hyperplane $bA=-a$ in $\mathbb{F}_{Q}^{n}$. A zero $b$ gives a constant. Answer outside the proposed hyperplane whenever possible. Otherwise every remaining point is inside it, so the answer removes no point. At a singleton the rejected hyperplanes cover its complement and avoid it. The allowable normals here come from $\mathbb{F}_{p}^{n}$ even when the points are written over $\mathbb{F}_{Q}$, and the covering lower bound allows all normals. For $K>1$, a forced digit may expose another digit in the same question. We need to track what the earlier exclusions imply on each successive residue space.

**Lemma 10.3 (Degree on a hyperplane).**

A function $\mathbb{F}_{Q}^{d}\to\mathbb{F}_{Q}$ has a unique polynomial representative of individual degrees less than $Q$. Use the total degree of this representative for a nonzero function. Invertible affine changes preserve degree. A function supported on just one point has degree $d(Q-1)$. If a nonzero function is supported in an affine hyperplane, its restriction in affine coordinates on that hyperplane has degree exactly $Q-1$ less.

*Proof.*

For completeness one can form the field by splitting $X^{Q}-X$ over $\mathbb{F}_{p}$, successively adjoining roots by quotienting by irreducible factors. Its derivative is $-1$, and its $Q$ distinct roots form a field by the Frobenius identity and closure under inversion of nonzero roots. This field has dimension $m$ over $\mathbb{F}_{p}$.

At a point $c$ the indicator is $\prod_{i=1}^{d}(1-(X_{i}-c_{i})^{Q-1})$, giving existence by taking linear combinations. Uniqueness follows from the univariate root bound in one variable at a time. The displayed product has a nonzero term of degree $d(Q-1)$. Affine substitution followed by reduction using $X_{i}^{Q}=X_{i}$ cannot increase total degree, and applying the inverse gives equality for a change of coordinates. Straighten the hyperplane to $X_{1}=0$. By uniqueness the representative is ($1-X_{1}^{Q-1}$)$G(X_{2},\ldots,X_{d})$, where $G$ represents the restriction. This proves the last assertion.

□

*Lower bounds for Theorem [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2).*

Write $\ell(C)=\log_{p}|C|$ for a submodule $C\le R^{n}$. We describe answers consistent throughout with at least one fixed matrix. After each answer the set of compatible matrices will be exactly

$$
\mathcal{S}(B_{0},C,F)=\{B_{0}+X:X\in C^{m},\ F(\bar{X})\neq0\},\qquad \bar{X}\in(C/pC)^{m},
$$

where $C^{m}$ refers to $m$ columns and $F$ is a function that is not identically zero. In particular a permitted residue retains *all* its lifts within this coset. To specify the variables of $F$, choose a basis of $C/pC$ over $\mathbb{F}_{p}$ of size $d$ and a basis $\beta_{1},\ldots,\beta_{m}$ of $\mathbb{F}_{Q}$ over $\mathbb{F}_{p}$. Combine the $m$ residues on the $i$-th basis vector into $z_{i}=\sum_{\nu=1}^{m}\beta_{\nu}\bar{X}_{i\nu}$. Thus $F$ is a function of $d$ variables over $\mathbb{F}_{Q}$. A linear map on residues applied identically in every column acts linearly over $\mathbb{F}_{Q}$ on these variables, since its matrix has entries in $\mathbb{F}_{p}$.

Start with $C=R^{n}$, $B_{0}=0$, $F=1$. Keep track of the number

$$
\Phi=(Q-1)\ell(C)-\deg F.\tag{16}
$$

It is nonnegative since $\deg F\le d(Q-1)$ and $d\le\ell(C)$. For a proposed question let $bC=p^{j}R$ and $y=a+bB_{0}$. If $j=K$ or $v(y)<j$, the answer $v(y)$ is common to all possibilities and nothing changes. Otherwise the test for an answer greater than $j$ is

$$
L(z)=0,\qquad L(z)=\sum_{\nu=1}^{m}\beta_{\nu}(y_{\nu}/p^{j}\text{ mod }p)+\sum_{i=1}^{d}u_{i}z_{i}.
$$

Here $u$ represents the functional $\bar{c}\mapsto(bc)/p^{j}\text{ mod }p$ on $C/pC$, which is nonzero because $bC=p^{j}R$. Division of a multiple of $p^{j}$ is well defined modulo $p$ since $j<K$, and $pC$ maps to zero. The same functional occurs in every column, which is why a single equation over $\mathbb{F}_{Q}$ suffices. *A miss is possible.* If any remaining matrix has $L(z)\neq0$, give the answer $j$ and replace $F$ by the reduced representative of $FL$. The nonzero set is exactly the intersection of the old nonzero set with $L\neq0$. Degree rises by at most one, so $\Phi$ falls by at most one. The question ends at this first miss. *The next digit is forced.* Otherwise $F$ is supported in $L=0$. Choose a surviving matrix as new centre $B_{1}$ and put

$$
C'=\{c\in C:bc\in p^{j+1}R\}.
$$

The nonzero functional above has this kernel in $C$, so $\ell(C')=\ell(C)-1$. For each surviving $A$, both $a+bA$ and $a+bB_{1}$ vanish modulo $p^{j+1}$, hence each column of $A-B_{1}$ lies in $C'$. The inclusion induces $C'/pC'\to C/pC$ with image $\ker u$ and kernel $pC/pC'$, since $pC\subseteq C'$. In the combined coordinates this gives an affine surjection

$$
\pi:(C'/pC')^{m}\longrightarrow\{L=0\},\qquad [X']_{pC'}\longmapsto[B_{1}-B_{0}+X']_{pC}.
$$

Indeed $B_{1}-B_{0}$ supplies a point of the hyperplane, and the linear part maps onto its direction space column by column. Put $F'=(F|_{L=0})\circ\pi$. For every $X'\in(C')^{m}$ this tests precisely the old residue of $B_{1}+X'$. Consequently $\mathcal{S}(B_{1},C',F')=\mathcal{S}(B_{0},C,F)$. Lemma [10.3](/research/arithmetic-spectral-bridge/section-10#lemma-10.3) gives the exact drop on restriction, and substitution followed by reduction cannot raise the degree. Thus

$$
\deg F'\le\deg F-(Q-1),\qquad \Phi'-\Phi=-(Q-1)+\deg F-\deg F'\ge0.
$$

Continue evaluating the *same* question at the new centre. This step recomputes the offset in $R$ before looking at the higher digit and so includes all carries. Since $bC'=p^{j+1}R$, the new order is $j+1$.

One question has at most $K$ forced steps and at most one miss, so it reduces $\Phi$ by at most one. At a singleton we must have $pC=0$, since otherwise even one permitted residue has multiple column lifts. Now $d=\ell(C)$, and $F$ is supported on one point. Lemma [10.3](/research/arithmetic-spectral-bridge/section-10#lemma-10.3) gives $\Phi=0$, also when $d=0$. Starting from $\Phi=nK(Q-1)$ proves the feedback bound. A policy stopping earlier on this history cannot distinguish all the remaining matrices. *Counting the prefixes for a fixed list.* Freeze $A_{0}\text{ mod }p^{K-1}$, taking the unique empty prefix if $K=1$. Write $A=A_{0}+p^{K-1}Y$ with the entries of $Y$ in $\mathbb{F}_{p}$. Only questions with $b$ primitive and $a+bA_{0}=0\text{ mod }p^{K-1}$ can vary on this block. After division by $p^{K-1}$ these are exactly field tests on the final digit. The bound just proved at precision one requires at least $n(Q-1)$ such questions on each block. A given primitive $b$ maps each column of a prefix onto all residues modulo $p^{K-1}$, with equal fibres. The fraction of prefixes on which cancellation holds is therefore $p^{-(K-1)}$ per column, or $p^{-m(K-1)}=Q^{1-K}$ for all columns. Counting incidences between $N$ questions and the $Q^{n(K-1)}$ blocks in both orders gives

$$
n(Q-1)Q^{n(K-1)}\ \le\ \#\text{incidences }\ \le\ NQ^{(n-1)(K-1)}.
$$

This yields the fixed bound. If either dimension vanishes there is only one map.

□

**Corollary 10.4 (A known constraint on each column).**

Suppose the columns range independently over prescribed translates of the same known submodule $C\le R^{n}$. Let $d_{i}=K-e_{i}$ for its padded Smith orders $e_{i}$. For $m\ge1$ the respective costs are

$$
(Q-1)\sum_{d_{i}>0}Q^{d_{i}-1}\quad \text{\textit{ and }}\quad (Q-1)\sum_{i}d_{i}.
$$

*Proof.*

Subtract the known offsets by adjusting $a$, and choose the known Smith frame by adjusting $b$. Row $i$ now has $d_{i}$ free digits, starting at position $e_{i}$ when positions begin at zero. Testing a proposed row $p^{e_{i}}w$ gives $e_{i}$ plus the matched prefix length in the free digits. Rows with $d_{i}=0$ require no tests. Starting ([16](/research/arithmetic-spectral-bridge/section-10#eq-16)) at this $C$ with $F=1$ proves the feedback lower bound.

For the fixed bound put $I_{h}=\{i:d_{i}\ge h\}$, $1\le h\le K$. Freeze all digits except the last digit in each row of $I_{h}$. On every such block the field bound requires at least $|I_{h}|(Q-1)$ questions that can vary. For question $l$ with output row $b_{l}$ put

$$
D_{l}=\max\bigl( \{d_{i}:b_{li}\in R^{\times}\}\cup\{0\}\bigr) ,\qquad t_{l}=\ell(b_{l}C)\ge D_{l}.
$$

Changing a last digit by $p^{K-1}$ is invisible through any nonunit coefficient. Variation therefore requires $D_{l}\ge h$ and cancellation modulo $p^{K-1}$. The two lengths can differ. For instance on $C=R\oplus p^{2}R$ at $K=3$, the row $(p,1)$ has $D_{l}=1$ but $t_{l}=2$. Cancellation is constant as a condition on each block. Under the uniform distribution on the allowed matrices the residual row is uniform on a translate of $(b_{l}C)^{m}$. When $D_{l}\ge h$, the fraction giving that cancellation is at most $(p/p^{t_{l}})^{m}=Q^{1-t_{l}}$, since each column permits at most $p$ values in $p^{K-1}R$. As all blocks for this $h$ have equal size,

$$
\sum_{l:D_{l}\ge h}Q^{1-t_{l}}\ge|I_{h}|(Q-1).
$$

Put $w_{1}=1$ and $w_{h}=Q^{h-1}-Q^{h-2}$ for $h>1$. Weight the inequalities by $w_{h}$ and sum. A question with $D_{l}>0$ contributes on the left at most

$$
Q^{1-t_{l}}\sum_{h=1}^{D_{l}}w_{h}=Q^{1-t_{l}}Q^{D_{l}-1}=Q^{D_{l}-t_{l}}\le1.
$$

Questions with $D_{l}=0$ contribute zero. On the right, row $i$ with $d_{i}>0$ contributes $(Q-1)Q^{d_{i}-1}$. Summation proves the claim.

□

For the maps in Example [10.1](/research/arithmetic-spectral-bridge/section-10#example-10.1), now allowing all eight residues as candidates, try the four rows $(c,-1)$ with $c=0,1,2,3$ in advance. The unique answer at least two gives the residue modulo four, and equality to three decides the final digit. Three sequential questions suffice by trying one continuation at each step. Both counts are sharp for the eight candidates. *Comparison with the information bound.* Each question has at most $K+1$ answers. A decision tree of depth $t$ therefore has at most $(K+1)^{t}$ leaves. Distinguishing $M$ possible targets costs at least $\lceil\log_{K+1}M\rceil$ questions even with feedback (for general background see [[24](/research/arithmetic-spectral-bridge/references#ref-24)]). There are $\tbinom{n+K}{n}$ padded types, by counting multisets of size $n$ on $0,\ldots,K$. For the embedded image, $M$ counts all submodules of $R^{n}$. For the map it is $Q^{nK}$, or $Q^{\sum\nolimits_{i}d_{i}}$ under the column constraint.

For example, take $p=2,\ K=3,\ n=2$. There are ten types and $\sum_{d,e=0}^{3}2^{\min(d,e)}=37$ images. Indeed, fix the first projection of an image to be the ideal of length $d$, and its intersection with the second axis to be $2^{e}R$ on that axis. The second coordinate modulo $2^{e}R$ is then an arbitrary linear function of the first. The image of a generator has $2^{\min(d,e)}$ choices, and each function specifies the whole submodule. The information bounds are two for the type and three for the image, whose exact fixed and adaptive costs are twelve and five. With $m=1$ the 64 maps give a bound of three against costs eight and six. Restricting the column to $R\oplus4R$ leaves 16 maps and gives a bound of two against costs five and four.

### 10.2 Frames, errors and diagrams

A change of frames $g_{s},g_{t}$ at source and target carries $A$ to $g_{t}Ag_{s}^{-1}$ and the test to ($ag_{s}^{-1},bg_{t}^{-1}$). This preserves the scalar ideal by substitution. In a diagram one frame at each vertex must be used on all incident edges. With these frames and the matrices recovered, one computes each path by multiplication, compares parallel paths by subtraction, and forms sums and tensor products in the specified sum and factor bases. In particular a permutation of tensor indices needs the identification of the indices with the factors. Independently forgetting frames at the ends of each edge can erase a composite, as the projections show.

For independent unknown edges and questions confined to one edge at a time, costs for recovering all maps add. The upper bound uses separate designs. For a fixed list vary one edge at a time. With feedback run the preceding consistent answer strategy separately on each edge. The possible tuples remain a product, so all factors must be singletons before stopping. Shared unknowns and tests of a whole path need separate analysis. Even allowing restriction to a chosen input coordinate changes the available design. Applying the scalar algorithm entry by entry then costs at most $mnK(p-1)$ with feedback, strictly below the full-input cost for $m>1,\ n>0$, since $p^{m}-1>m(p-1)$.

Finally, errors strictly below half a unit in the reported length or order admit exact rounding. For adversarial errors of size at most one half, the omitted-class pair of Theorem [9.1](/research/arithmetic-spectral-bridge/section-9#theorem-9.1) admits the midpoint answer to every question in both cases. So do two different maps congruent modulo $p^{K-1}$, since their answers agree below order $K-1$ and otherwise differ by at most one. Thus even a sequential design cannot guarantee recovery at the closed threshold in these unrestricted models of positive dimensions.

## 11 One matrix in the three experiments

[Web edition](/research/arithmetic-spectral-bridge/section-11) · PDF pp. 40–42

We return to Example [7.4](/research/arithmetic-spectral-bridge/section-7#example-7.4), this time without placing the matrix in Smith coordinates in advance. At $p=2$ take

$$
A=\begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 0 & 0 & 4 & 4 \end{pmatrix},\qquad U=\begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{pmatrix}.
$$

Subtract row one from row two, and row three from row four. This gives $U^{-1}A\ = \operatorname{diag}(1,2,4,4)$, so $W=\mathbb{Z}^{4}$ and the image has index 32. The local basis consists of the columns $w_{i}$ of $U$. At every odd prime all four orders vanish.

### 11.1 Counting and measuring

The two-adic filtration begins with $\langle\bar{w}_{1}\rangle$, adds $\bar{w}_{2}$, and then adds both remaining vectors. Its first line in the given coordinates is spanned by $(1,1,0,0)^{t}$. Let $L_{2^{k}}$ be the inverse image of $2^{k}\mathbb{Z}^{4}$ under $A$. The four coordinates in it are divisible by $2^{k},2^{(k-1)_{+}},2^{(k-2)_{+}},2^{(k-2)_{+}}$ respectively. The product gives the index in the first numerical row below.

| $k$ | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| $[\mathbb{Z}^{4}:L_{2^{k}}]$ | 1 | 2 | 8 | 128 | 2048 |
| $N_{k}$ | 0 | 1 | 3 | 7 | 11 |
| $4k-N_{k}$ | 0 | 3 | 5 | 5 | 5 |
| $N_{k+1}-N_{k}$ | 1 | 2 | 4 | 4 | 4 |

For the five-coordinate orbit use the transposition at two. Here $2U_{2}u=(1,-1,-1,-1,0)^{t}$ in the notation of Theorem [4.3](/research/arithmetic-spectral-bridge/section-4#theorem-4.3). The Gram determinant on the original graph is $\det(I+A^{t}A)= 11\cdot305=3355$. Indeed the two blocks after adding the identity have diagonal entries $3,5$ and $33,17$ and off-diagonal entries 2 and 16. On the $k$-th graph the squared covolume is $3355\cdot2^{2N_{k}}$. Thus, for example, the third height increment relative to the initial graph is $7\log2$. The successive differences of the normalized heights give the bottom row, including the initial contribution one.

### 11.2 Transforming the record and inverting it

Differencing that bottom row from zero gives $1,1,2,0,\ldots$. The integral formula and the spectral readings give the following identities.

$$
\begin{aligned} P(z) & =1+z+2z^{2},\qquad E=\operatorname{diag}(0,1,2,2), \\ Z(t+i\theta) & =1+e^{-t-i\theta}+2e^{-2t-2i\theta}, \\ Z(\log2) & =2,\qquad Z(i\pi/2)=-1-i,\qquad Z'(0)=-5, \\ q_{2}(A;1/\log2) & =1,\qquad d_{2}(1/\log2)=1, \\ \operatorname{Tr}f_{1}(E) & =3-e^{-1}-e^{-2}. \end{aligned}
$$

At this distance the maximizing probabilities are $1/2,1/4,1/8,1/8$. In contrast the normalized counting measure has weights $1/4,1/4,1/2$ on its three occupied depths. For the ratio experiment discard the individual values of $f_{1}(E)$. The upper half of the resulting histogram and its exact inverse are those of Example [7.4](/research/arithmetic-spectral-bridge/section-7#example-7.4). In particular the three recovered edge counts give back the coefficients $1,1,2$. The inverse can form a diagonal matrix and predict all the rows of the numerical table. It has no way to select $U$.

### 11.3 Restoring position and then the input

At $K=3$, in $R=\mathbb{Z}/8\mathbb{Z}$, the four rows of $U^{-1}$ give lengths $3,2,1,1$. They impose exactly

$$
y_{2}-y_{1}\in2R,\qquad y_{3}\in4R,\qquad y_{4}-y_{3}\in4R.
$$

The set so defined has $8\cdot4\cdot2\cdot2=128$ points and contains $S=\operatorname{im}(A\text{ mod }8)$, hence equals it. These four useful rows are identified here with knowledge of the example. They are not a universal design. The single row $(-1,1,0,0)$ gives length 3 on the diagonal representative, so already separates its position from the position just recovered.

Put $A'=A\operatorname{diag}(1,3,1,1)$. The new right factor is invertible at two, so *every* output row on the two images agrees at every two-adic precision. Retain the input. The scalar $x_{1}+2x_{2}-y_{2}$ vanishes on the first graph and has image $4R$ on the second. To recover all four rows, compare each output coordinate with a proposed input row. Among the offsets, the one giving exact cancellation supplies the row. The prefix procedure of Theorem [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2) can infer a last untried digit. Applied here it recovers successively the rows $(1,0,0,0),(1,2,0,0),(0,0,4,0)$ and $(0,0,4,4)$ modulo eight. In the second row the successive four-bit digits of the true input coefficient vector are $(1,0,0,0),(0,1,0,0),(0,0,0,0)$. For $A'$ the last becomes $(0,1,0,0)$.

For the unrestricted families of these dimensions the image costs are 960 fixed and 29 with feedback. The corresponding graph costs are 15360 and 180. With the additional direct sum of a unit and nonself counting of Proposition [8.5](/research/arithmetic-spectral-bridge/section-8#proposition-8.5), each scalar answer can itself be read spectrally. Use duration $1/3$ and absolute log error strictly below $1/24$. The vanishing composite has no nonself pairs after augmentation, while the composite of image $4R$ gives the two signed logarithms $\pm G(2/3)$. This last experiment uses both a chosen scalar row on the graph and the appended unit.

### 11.4 Two measurements that separate the populations

Let the low and high depths be $a,a+\Delta$, with probabilities $v=1-u,u$, where $0<u<1$ and $\Delta>0$. All ordered ratio histograms in Section [7](/research/arithmetic-spectral-bridge/section-7) are unchanged by exchanging the two populations at fixed rank. The same is true of Fourier magnitude. With the positive sign convention $\chi(t)=Z(-it)/r$,

$$
|\chi(t)|^{2}=u^{2}+v^{2}+2uv\cos(t\Delta).
$$

We give two translation-invariant readings that break the symmetry. Each uses information unavailable in those histograms.

**A positive heat statistic.** Take the normalized trace $H(t)=Z(t)/r$ at $t>0$ and at $2t$. Put $z=e^{-t\Delta}$. Since $H(t)=e^{-at}(v+uz)$, we have

$$
\dfrac{H(2t)}{H(t)^{2}}=\dfrac{v+uz^{2}}{(v+uz)^{2}}=1+\dfrac{uv(1-z)^{2}}{(v+uz)^{2}}.
$$

The shift factor cancels. For unequal weights the two denominators $v+uz$ and $u+vz$ are distinct and positive, while the excess numerator $uv(1-z)^{2}$ is unchanged. For $(0,2,2)$ and $(0,0,2)$ at $t=\log 2$, respectively, $z=1/4$ and

$$
\dfrac{3/8}{(1/2)^{2}}=\dfrac{3}{2},\qquad \dfrac{11/16}{(3/4)^{2}}=\dfrac{11}{9}.
$$

Thus two positive normalized heat readings suffice. With ordinary traces one also needs the rank for this normalization. These are traces of the instantaneous heat responses, taken before forming any ratios of individual modes.

**An oriented bispectral statistic.** Another choice uses the imaginary part of

$$
C(t)=\chi(2t)\overline{\chi(t)}^{2}.
$$

Compare the use of the bispectrum to recover Fourier phases in multireference alignment [[10](/research/arithmetic-spectral-bridge/references#ref-10)]. Here one product suffices for this binary decision. Translating the depths by $a$ multiplies the first factor by $e^{2ita}$ and each conjugate factor by $e^{-ita}$. Put $x=\Delta t$. Multiplying $(v+ue^{2ix})(v+ue^{-ix})^{2}$ gives

$$
\Im C(t)=uv(u-v)(2\sin x-\sin2x).
$$

The sign reverses on exchange. For $u=2/3,1/3$ and $\Delta=2$ the respective readings $C(\pi/4)$ are $(3+4i)/27,(3-4i)/27$. The best separating tolerance for an additive error in the imaginary part is strictly below $\sqrt{3}/9$, achieved at $t=\pi/3$. Indeed the derivative of $2\sin x-\sin2x$ vanishes at $\cos x=1,-1/2$, and its largest absolute value is $3\sqrt{3}/2$. At the closed threshold the midpoint zero is allowed for both, even at the best time.

The experiment can use three independent draws $J_{1},J_{2},J_{3}$ from the depth law and take the expectation of $\exp(it(2J_{1}-J_{2}-J_{3}))$. Both positive occurrences use the same index. Replacing them by independent indices gives $|\chi(t)|^{4}$ and loses the sign again. Reversing the orientation conjugates $C$. This calculation specifies the extra observation and its calibration. A ratio histogram alone supplies neither.

## 12 Recovery and its limits

[Web edition](/research/arithmetic-spectral-bridge/section-12) · PDF pp. 42–43

Table [1](/research/arithmetic-spectral-bridge/section-12#table-1) states the targets for the different observations. Equality in a given row means equality of the entire record specified there. The height and price rows use their own normalizations. The image and graph rows use fixed frames and positive dimensions.

The common finite structure is a counting measure with additive depth and a specified zero. It supports a calculation in either direction between prime returns and an operator class. Whether a measurement of that operator suffices is a further theorem about the chosen function, the clock and the pairs observed. The placement of an image is recovered by choosing scalar composites before forming the spectrum. The input of a map must still be connected to its output if one wants to recover the map by these observations.

The finite proofs use no completion by random operations. Extending the inverse to continuous distributions would require a substitute for the use of the first remaining atom in Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). Retaining the same pair in several measurements would give a joint law and a different inverse problem. A geometric application would have to specify the comparison of the local lattices and the compatibility of frames. Neither that comparison nor a preferred physical time or generator follows from a finite list of depths.

| Source | Observation | Target and equality | Remaining freedom or obstruction |
| --- | --- | --- | --- |
| Integral map, one prime | All image lengths, Thm. [1.1](/research/arithmetic-spectral-bridge/section-1#theorem-1.1) | Isomorphism of the full pair | Null directions, frame and generators |
| Local pair | Returns through $K$, Prop. [2.3](/research/arithmetic-spectral-bridge/section-2#proposition-2.3) | List below $K$ | Any deeper tail within promises |
| Arrow of pairs | Residue filtration map, Thm. [3.4](/research/arithmetic-spectral-bridge/section-3#theorem-3.4) | Equality modulo $J$ | All allowed ambient multiples of $\pi$ |
| Marked integral graph | All Euclidean increments, Thm. [4.3](/research/arithmetic-spectral-bridge/section-4#theorem-4.3) | Local type of $tL$ in its saturation | Unmeasured metric terms and placement |
| Positive rank matrix | Direct price curve, Thm. [5.1](/research/arithmetic-spectral-bridge/section-5#theorem-5.1) | Local type | Loss alone forgets replication |
| Integral matrix | Weighted graph determinants, Prop. [5.4](/research/arithmetic-spectral-bridge/section-5#proposition-5.4) | Absolute labelled minors | Exactly row and column sign changes |
| Depth operator | All heat times or full linear phase trace | Unitary equivalence | No preferred eigenbasis |
| Integer list | Ordered counts at rational $T>0$, Thm. [7.2](/research/arithmetic-spectral-bridge/section-7#theorem-7.2) | List, with exceptions at right | Lost singleton location, binary exchange, empty nonself case |
| Nonempty list | Independent ratio probabilities at that $T$ | Fractions subject to same support exceptions | Common replication |
| List of rank at least two | Nonself probabilities at that $T$ | List at three or more levels | Binary roots ([12](/research/arithmetic-spectral-bridge/section-7#eq-12)), or any one level at any rank here |
| Finite nonnegative real list | Two distinct calibrated intervals, Thm. [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7) | Same fibres for each convention | One interval permits translation in $G$ coordinates |
| Capped list | One separated reference, Thm. [8.3](/research/arithmetic-spectral-bridge/section-8#theorem-8.3) | Full depth list and rank | This design adds a level above the cap |
| Embedded image | All labelled primitive rows, Thm. [9.1](/research/arithmetic-spectral-bridge/section-9#theorem-9.1) | Literal submodule | Input changes act invisibly |
| Framed matrix | Whole-input graph offsets, Thm. [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2) | Literal map modulo $p^{K}$ | Higher digits, if lifted |
| Generated category | All scalar circuits with ([17](/research/arithmetic-spectral-bridge/appendix-a#eq-17)) | Equivalence after quotient, Thm. [A.3](/research/arithmetic-spectral-bridge/appendix-a#theorem-A.3) | Invisible arrows and extra objects |

**Table 1.** Which equality is determined? In the ratio rows the matrix algebra is full and ties are retained.

## A Recognizing arithmetic structure from scalar observations

[Web edition](/research/arithmetic-spectral-bridge/appendix-a) · PDF pp. 44–47

The main theorem starts with an integral presentation. What could force the coefficient system, or its category of arrows, if one started with observations? Here are two converses. Their assumptions are different. Neither starts with a bare polynomial.

### A.1 When length identifies every ideal

We first recall the classical structure of finite chain rings [[39](/research/arithmetic-spectral-bridge/references#ref-39), §2] and the elementary inverse-limit construction of a complete discrete valuation ring. In Section [9](/research/arithmetic-spectral-bridge/section-9) one scalar length specifies an entire ideal. We ask when this is possible and what compatibility across precisions adds.

**Proposition A.1 (The scalar ring).**

Let $R$ be a nonzero finite commutative ring with identity, allowing all matrices on named free coordinates. Suppose a scalar row of arbitrary finite width reports the composition length of its image ideal. Length distinguishes all such ideals if and only if they form a chain under inclusion. In this case $R$ is local with principal maximal ideal $(\pi)$, its ideals are the powers $(\pi^{j})$ through zero, and the length of every finite module is the base-$q$ logarithm of its cardinality, where $q=|R/(\pi)|$.

*Proof.*

Every ideal occurs, by listing generators. A composition series of the regular module contains an ideal of every possible length. An additional ideal would share a length with one of them. Conversely a proper inclusion strictly increases length by additivity. In a chain the largest proper ideal is the unique maximal one and the largest principal ideal contained in it exhausts it. In the field case take $\pi=0$. The powers eventually stabilize, and $\pi^{j}=a\pi^{j+1}$ implies $\pi^{j}=0$ since $1-a\pi$ is a unit. Every nonzero element has a last power containing it and is that power of $\pi$ times a unit. Taking a member of least order generates any nonzero ideal. Each simple module is generated by a nonzero member with maximal annihilator, so has cardinality $q$. Multiply along a composition series.

□

If the starting object is a finite scalar line in an additive category, the matrix premise has a simple sufficient condition. Take an object $U$ with endomorphism ring $R$ as above and the full category of its named finite sums. For injections $\iota_{i}$ and projections $q_{i}$, the equations $q_{i}\iota_{j}=\delta_{ij}$ and $\sum_{i}\iota_{i}q_{i}=1$ give the entries $q_{i}f\iota_{j}$, their ordinary matrix composition and the inverse assembly $\sum_{i,j}\iota_{i}f_{ij}q_{j}$. If $U$ is the tensor unit and tensor is biadditive, distribution on these same legs gives the Kronecker rule. The interpretation as image length in $R$ remains an observation assumption.

**Corollary A.2 (Compatible towers).**

Suppose $R_{K}$ is such a chain ring of length $K$ for each $K\ge1$, with compatible unital surjections $R_{K}\to R_{h}$ for $K\ge h$. Their inverse limit is a complete discrete valuation ring with these truncations. It is $\mathbb{Z}_{p}$ with its usual integer map if $q=p$ and the scalar $p$ has order one.

*Proof.*

The kernel to length $h$ is the unique ideal of colength $h$, the $h$-th power of the maximal ideal. Lift a generator at length two successively. Its lifts have order one because reduction to length two kills the second power. Denote the compatible element by $\pi$. A nonzero element $x$ first appears at a level $j+1$, so has order $j$ at every higher level. At each such level write $x=\pi^{j}u$ with $u$ a unit. To choose compatible units, take solutions at arbitrarily high levels, passing successively to infinite subsequences with constant projection to levels $1,2,\ldots$. The resulting values agree and their inverses agree, giving a unit of the limit. Orders add, by reducing beyond the sum of the orders. Thus the limit is a domain. Every nonzero ideal is generated by a least-order element. The kernel to level $K$ is $(\pi^{K})$ and all projections are onto by successive lifting, proving completeness. If $p$ has order one, the kernel of $\mathbb{Z}\to R_{K}$ is $p^{K}\mathbb{Z}$, since integers prime to $p$ reduce to units. When $q=p$ the cardinalities force surjectivity as well.

□

The lengths on the individual ideals in $\mathbb{F}_{p}[t]/(t^{K})$ and $\mathbb{Z}/p^{K}\mathbb{Z}$ give the same chain. For $K\ge2$ the characteristics differ. Conversely, using cardinality as an uncalibrated code for ideals could identify all four ideals of $\mathbb{F}_{2}\times\mathbb{F}_{3}$ by the sizes $1,2,3,6$ even though its two proper nonzero ideals are incomparable.

### A.2 An observable category of inclusions

Let $\mathcal{A}$ be an additive symmetric monoidal category with biadditive tensor, unit **1** and $\operatorname{End}$(**1**) $=D$ a discrete valuation ring. Take a named object $X$. In *both* the object set and all allowed experiments restrict to the full subcategory on finite sums of $X^{a}=X^{\otimes a}$, $a\ge0$, including $X^{0}=\mathbf{1}$. Use the canonical associativity and unit identifications. Scalars act on any object by tensoring with its identity. This action commutes with every arrow by functoriality, and the symmetry identifies actions on either side. Thus the groups of maps are $D$-modules and all products used below are bilinear.

For admitted objects $Y,Z$, a *scalar context* with slot $\square:Y\to Z$ is a finite expression of type **1** $\to\mathbf{1}$ built from that slot, fixed admitted arrows and structural maps by composition, tensor product, and sums and differences of parallel arrows. For example, for any admitted $T$ one may use

$$
\mathbf{1}\xrightarrow{v}T\otimes Y\xrightarrow{1_{T}\otimes\square}T\otimes Z\xrightarrow{u}\mathbf{1}.
$$

Identify $f,g:Y\to Z$ when every such context has the same value in $D$ on $f$ and $g$. Testing one occurrence at a time suffices, since all other occurrences can be held fixed in each replacement. This relation is a congruence by substitution. On scalars the context consisting of the slot alone tests equality. Write $\mathcal{A}_{\operatorname{obs}}$ for the quotient on the specified objects.

In fact the displayed contexts suffice. Expand by bilinearity and cancel terms independent of the slot. In a term with one occurrence, other tensor factors can be moved to its left by symmetry. Their arrows can be absorbed into the preceding and following maps by functoriality of tensor. This gives precisely the scalar quotient of the monoidal universal construction with identity evaluation on $D$, cf. Im, Khovanov and Ostrik [[35](/research/arithmetic-spectral-bridge/references#ref-35), §2.1, Remark 2.1 and (2.11)–(2.12)].

For each $a\ge0$ take the ideal of scalar returns and the rank of the pairing at $X^{a}$,

$$
I_{a}=(uv:\ v:\mathbf{1}\to X^{a},\ u:X^{a}\to\mathbf{1}),\quad e_{a}=v_{\pi}(I_{a}),\qquad r_{a}=\sup_{(u_{i}),(v_{j})}\operatorname{rank}_{L}(u_{i}v_{j})_{ij}.
$$

Here $L$ is the fraction field, and $v_{\pi}$ gives the least order in an ideal, with value $+\infty$ for the zero ideal. Choose any two finite lists $u_{i}:X^{a}\to\mathbf{1}$ and $v_{j}$ : **1** $\to X^{a}$. Use the *same* $u_{i}$ across row $i$ and the *same* $v_{j}$ down column $j$. Take the supremum over both lists and both sizes, allowing $r_{a}=+\infty$. This notation is local to the appendix.

There is a related use of rank growth in Schrijver’s characterization of complex edge-colouring partition functions [[42](/research/arithmetic-spectral-bridge/references#ref-42), §1]. There the entries are values on glued graph fragments and the rank bound at each size depends on the value of a loop. Here the entries are compositions through powers of $X$. A growth bound detects rank one, and the ideals supply the integral scale lost over $L$.

**Theorem A.3 (Recognition by crossed scalar paths).**

Suppose $0<d=e_{1}<\infty$. The observable category is equivalent, additively and as a symmetric monoidal category, to the full subcategory of $\mathcal{L}_{D}$ on finite sums of $L_{da}$, $a\ge0$, preserving the given scalars and sending $X$ to $L_{d}$, if and only if

$$
\limsup_{a\to\infty}e_{a}/a=d,\qquad \liminf_{a\to\infty}r_{a}^{1/a}<2.\tag{17}
$$

Equivalently $I_{a}=\pi^{da}D$ and $r_{a}=1$ at every power.

*Proof.*

A path $UV=\tau=\pi^{d}$ exists. The minimum valuation of generators of an ideal cannot be decreased by linear combinations and we may absorb a unit. Write $U_{a},V_{a}$ for its tensor powers. In particular $U_{a}V_{a}=\tau^{a}$. Tensoring paths realizing minimum orders proves $e_{a+b}\le e_{a}+e_{b}$, so $e_{a}\le ad$. A deficit $e_{b}<bd$ would, on writing $a=qb+j$ with $0\le j<b$, give

$$
e_{a}\le qe_{b}+jd,\qquad \limsup_{a\to\infty}e_{a}/a\le e_{b}/b<d.
$$

Thus the first condition forces $e_{a}=ad$ throughout.

*Rank growth.* Extend all groups of maps to $L$ by tensoring over $D$. The operations extend by bilinearity. Each finite table over the extension can be scaled on its rows and columns by nonzero denominators to come from arrows over $D$, without changing its rank. Conversely all the old scalar entries embed in $L$. Thus the suprema are unchanged, even if some arrows are lost to torsion. Form the complementary idempotents

$$
E=VU/\tau,\qquad F=1_{X}-E.
$$

No splitting of objects is required. For $S\subseteq\{1,\ldots,a\}$ let $P_{S}$ be the tensor word using $F$ in the slots of $S$ and $E$ elsewhere. Since $UV=\tau$, one has

$$
E^{2}=E,\qquad EF=FE=0,\qquad \sum_{S}P_{S}=1_{X^{a}},\qquad P_{S}P_{T}=\delta_{S,T}P_{S}.
$$

Let $h_{j}$ be the supremum of ranks of tables $(u_{i}F^{\otimes j}v_{l})_{il}$ over the extension at power $j$, with $h_{0}=1$. We claim

$$
r_{a}=\sum_{j=0}^{a}\dbinom{a}{j}h_{j}.
$$

For $|S|=j$ move the $E$ slots to the end by symmetry. As $E=V(U/\tau)$, the factors $V$ and $U/\tau$ can be absorbed into the row and column arrows, leaving $F^{\otimes j}$. Conversely append $U/\tau$ to each row and $V$ to each column in those slots, using $(U/\tau)EV=1$. The pairing via $P_{S}$ therefore has rank supremum $h_{j}$.

Expanding the identity bounds each table rank by the sum of these suprema. For the reverse bound choose lists for each $S$ separately. Concatenate the projected rows $u_{i}^{S}P_{S}$ and columns $P_{T}v_{l}^{T}$. Their entries are

$$
(u_{i}^{S}P_{S})(P_{T}v_{l}^{T})=\begin{cases} u_{i}^{S}P_{S}v_{l}^{S}, & S=T, \\ 0, & S\neq T. \end{cases}
$$

The resulting finite table has rank equal to the sum of the chosen block ranks. Each finite supremum is attained because ranks are integers. A single unbounded block already gives arbitrarily large ranks.

If $h_{m}>0$ for $m\ge1$, tensoring a nonzero scalar entry yields $h_{km}>0$ for every positive $k$. For every sufficiently large $a$, put $j=m\lfloor a/(2m)\rfloor$. Then

$$
r_{a}\ge\dbinom{a}{j},\qquad \dfrac{\tbinom{a}{j}}{\tbinom{a}{\lfloor a/2\rfloor}}\longrightarrow1.
$$

Indeed at most $m$ adjacent ratios occur and each tends to one. The central coefficient lies between $2^{a}/(a+1)$ and $2^{a}$. Hence $\liminf r_{a}^{1/a}\ge2$, contradicting the second condition. Only the term $h_{0}$ remains and $r_{a}=1$ throughout.

*Recovering the arrows.* On $f:X^{a}\to X^{b}$ define

$$
\Phi(f)=\tau^{-a}U_{b}fV_{a}.
$$

For $g:X^{b}\to X^{c}$, apply the rank-one condition to rows $U_{c}g,U_{b}$ and columns $fV_{a},V_{b}$. Its determinant gives

$$
(U_{c}gfV_{a})\tau^{b}=(U_{c}gV_{b})(U_{b}fV_{a}).
$$

Thus $\Phi$ respects composition. It preserves identities and tensor products by the definitions, sends permutations of powers to multiplier one by naturality of the symmetry, and fixes scalars. Extending entrywise to sums preserves addition, composition and the corresponding permutations of summands. One may use formal lists of powers as objects here. The functor evaluating those lists in the original category is fully faithful by the biproduct equations and essentially surjective by the restriction on objects.

Since $(U_{b}f)V_{a}=U_{b}(fV_{a})$, the numerator belongs to both path ideals. Thus

$$
\Phi(f)\in\tau^{-a}(I_{a}\cap I_{b})=\pi^{d(b-a)_{+}}D=\operatorname{Hom}_{\mathcal{L}_{D}}(L_{da},L_{db}).
$$

For $b\ge a$ tensor an identity with $V_{b-a}$ to attain its generator, and for $b<a$ contract $a-b$ copies with $U$ to attain one. Scalar multiples and biproduct assembly thus give all matrices of the required kind. Equality of matrices implies equality in every scalar circuit by functoriality and faithfulness on scalars. A differing entry is detected by selecting that entry and applying the corresponding $U_{b},V_{a}$. Hence on the observable quotient the functor is fully faithful as well as essentially surjective. Conversely the quotient changes no scalar tables or path ideals. In the proposed target the two entry ideals to and from $L_{da}$ are $\pi^{da}D,D$. Their products give $I_{a}$ and every crossed table is an outer product with rank at most one, attained. This proves necessity.

□

**Proposition A.4 (Two tests of the rank hypothesis).**

Fix $U,V,\tau$ as above. The rank condition for all powers is equivalent to vanishing of every scalar path through a power with $\tau1_{X}-VU$ inserted in one slot and identities in the others. If $e_{a}=da$ is given, testing every two-by-two minor at power $a$ modulo $\pi^{2da+k_{a}}$, $k_{a}\ge0$ integral, forces the rank condition from vanishing in all tests, for all such categories, exactly when $\sup_{a}k_{a}=\infty$.

*Proof.*

When the ranks are one the inserted map has zero image under the formula for $\Phi$ over $L$, since $\Phi(V)=\tau$ and $\Phi(U)=1$. Its multiplicativity used only the ranks. Conversely replace $\tau1_{X}$ by $VU$ successively in each slot of an arbitrary scalar path, with all other factors absorbed into the surrounding arrows. This gives $\tau^{a}uv=(uV_{a})(U_{a}v)$, the required factorization.

A nonzero minor at $b$ of order $2db+t$ gives one of order $2da+t$ at each $a\ge b$ by padding the rows and columns with the returning path. Unbounded $k_{a}$ detects it. For $k_{a}\le C$ take $X=L_{d}\oplus L_{d+C}$ in the inclusion category, $C$ an integer. All ideals have the required order. In the tensor basis at most one word uses only the first line. Every other word has depth at least $da+C$. In the expansion of a two-by-two minor the repeated-word terms cancel, and every remaining term has order at least $2da+C$. All tests vanish, yet the two coordinate paths at power one give a rank-two table.

□

**Limits of recognition.** Consider nonnegatively graded pairs with degree-preserving arrows, ordinary unsigned symmetry, and grades added under tensor. Take $X=L_{d}$[0] $\oplus L_{0}$[1], with the brackets specifying the grade. All scalar paths stay in degree zero at their endpoints, and the degree-zero word at every power is unique. Both tests in ([17](/research/arithmetic-spectral-bridge/appendix-a#eq-17)) pass. The projector onto degree one in $X$ is nonzero, even torsion free, but is sent to zero by $\Phi$. With cyclic grading of order $m\ge2$ and $X=L_{d}$[0] $\oplus L_{d}$[1], the rank is one below $m$. At $m$ both constant words have grade zero, giving rank at least two. This rules out any fixed horizon of powers. Finally, if one names $L_{2}$ in the full inclusion category, the tests on its powers hold with $d=2$. The extra object $L_{1}$ is still distinguished by the order of its scalar ideal. No nonempty sum of the even lines has least order one. This is why the restriction on the objects matters.

## B The arithmetic input to endpoint decoding

[Web edition](/research/arithmetic-spectral-bridge/appendix-b) · PDF p. 48

**Lemma B.1 (Hermite).**

The number $e=\exp(1)$ is transcendental. In particular $e^{-T}$ is transcendental at every positive rational $T$.

*Proof.*

We give the integral argument for completeness, cf. [[15](/research/arithmetic-spectral-bridge/references#ref-15)]. Suppose $\sum_{j=0}^{n}a_{j}e^{j}=0$ for integers $a_{j}$ with $a_{0}\neq0$, $n\ge1$, removing any initial zero coefficients. For a prime $l>\max(n,|a_{0}|)$ set

$$
f(x)=\dfrac{x^{l-1}\prod\nolimits_{i=1}^{n}(x-i)^{l}}{(l-1)!},\qquad H(x)=\sum_{k=0}^{\deg f}f^{(k)}(x).
$$

Then $H-H'=f$ and integration gives $e^{j}H(0)-H(j)=\int_{0}^{j}e^{j-x}f(x)dx$. At each integer $j$ from 0 to $n$, the numerator of $f$ has integral coefficients in powers of $x-j$. All derivatives of order below $l-1$ vanish there. For $k\ge l$ the factor $k!/(l-1)!$ is an integer divisible by $l$. The derivative at order $l-1$ vanishes except at zero where it equals $((-1)^{n}n!)^{l}$. Hence $\sum_{j}a_{j}H(j)$ is an integer nonzero modulo $l$. Yet by the assumed relation its absolute value is at most

$$
ne^{n}\sum_{j}|a_{j}|\dfrac{(1+n)^{(n+1)l}}{(l-1)!},
$$

which tends to zero along arbitrarily large primes by the ratio of successive terms for integer $l$. Such primes exist by taking a prime factor of one plus a product of all primes below a bound. This contradiction proves the first assertion. If $T=a/b$ with positive integers $a,b$, algebraicity of $e^{-T}$ would imply that of $e^{a}=(e^{-T})^{-b}$, hence of $e$ by substituting $X^{a}$ in its polynomial.

□

## C Separating finite histograms and sampling them

[Web edition](/research/arithmetic-spectral-bridge/appendix-c) · PDF pp. 48–55

The exact inverse used all the mass at each recorded location. Here we vary separately the precision of the locations and the precision of the masses. The experiment in this appendix is a fresh pair of independent uniform draws with replacement unless explicitly varied. The list is fixed, nonempty, of integer depths in $[0,D]$, with $D\ge2$. All caps are integers. Two lists are called equivalent here if they have the same fractions at the same depths, allowing exchange of the two fractions on a binary support and identifying all single-level laws. No labels are shared across durations.

Huang and Dokmanić [[34](/research/arithmetic-spectral-bridge/references#ref-34)] fit point sets to noisy distance distributions by optimization. Here the question is uniform separation on an integer grid. We allow adversarial displacement of individual readings and use intervals across which neither candidate can move any mass. The resulting bounds count samples, with no bound on the computation needed to search the candidates.

### C.1 A simultaneous bound for displacement and mass

**Lemma C.1 (Separation at an empty interval).**

Use the two durations $1/D,2/D$. Given inequivalent lists of ranks at most $B$, in at least one of the two signed log histograms there is an open interval of length at least $1/(2048D^{2})$, empty for both lists, on which the two cumulative probabilities differ by at least $1/(2B^{3})$. If the two ranks are the same $r$, the mass bound can be replaced by $1/r^{2}$.

*Proof.*

We work with deficits from the maximum as in Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). Two difficulties arise. Even when the first discrepancy in the normalised convolution is isolated from the next, atoms common to both laws could lie between them. Also, the two laws may have different masses at their maxima. We will find empty intervals in the union of the supports and use a second cut to control the two normalising factors.

*The two grids.* Use the coordinates of Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7) with $c=2$. For $0\le u\le1$ put $g=G'(u)$ and $v=1/(1+e^{u})$. Then $1/2\ge g\ge v\ge1/4$ since $g-v=1/u-1/\sinh u$ by continuity at zero. The identity $f_{1}(2u)=f_{1}(u)(1+e^{-u})/2$ gives

$$
F'(G(u))=1+v/g\in[1,2],\qquad -F''(G(u))=\dfrac{v}{g^{2}}\biggl( g-v+\dfrac{\mathbb{E}[U(1-U)]}{g}\biggr) \ge\dfrac{1}{9}.
$$

Indeed differentiation gives the parenthesis $1-v-\operatorname{Var}(U)/g$, with $U$ of tilted density $e^{-ux}/f_{1}(u)$ on $[0,1]$. Its density is at least $1/e$, so the last term inside the displayed parenthesis is at least $1/(3e)$. Each grid has spacing at least $h=1/(4D)$.

*Different endpoints.* If just one law has a single level, the maximum gaps differ by at least $h$. For two nonconstant laws with different starting points, let $\delta$ be the larger absolute difference of the two maxima across the two coordinates. Compare increments of $F$ at the two starts over the shorter first-coordinate span. Their difference is at most $3\delta$ since $F'\le2$. If the starts are $a<a'$ and the shorter span is $L_{0}$, this difference equals $\int_{a}^{a'}\int_{0}^{L_{0}}[-F''(x+y)]dydx\ge h^{2}/9$. For the same start and different ends the first maxima differ by at least $h$. In each case choose the coordinate with larger discrepancy. The interval of length $h^{2}/27$ just below the greater maximum is empty for both laws, since every nonzero maximum is isolated below by at least $h$. The tail discrepancy is at least $1/B^{2}$.

*Common endpoints.* For two binary laws with left weights $\alpha,\beta$ the distinct endpoint products differ by

$$
|\alpha(1-\alpha)-\beta(1-\beta)|=|\alpha-\beta||1-\alpha-\beta|\ge1/(2B^{3}).
$$

Each factor is at least $1/B^{2}$ by the rank denominators. One is at least $1/(2B)$ since at least one of $1-2\alpha$, $1-2\beta$ is nonzero. Use the interval just below the maximum.

Otherwise there is an interior atom in at least one law. Write $a<b$, $L=b-a$, $\ell,\rho$ as in Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). The endpoints are $d$ grid steps apart, $2\le d\le D$. For each law form both endpoint lists divided by their respective endpoint masses, now including the opposite endpoint. Write $s,t$ for the first distances where the two normalised left lists and the two normalised right lists respectively disagree in the first coordinate. Both exist, since an entire such list determines its law by normalisation. At least one discrepancy is interior since agreement throughout both interiors would also fix the endpoint ratio at a common interior atom. Set $w=d/(864D^{2})$. For every interior grid distance $x$ from either end,

$$
\ell(x)-\rho(x)\ge x(L-x)/9\ge(d-1)h^{2}/9\ge3w.
$$

The first estimate follows by writing the difference as $\int_{0}^{x}\int_{0}^{L-x}[-F''(a+u+v)]dvdu$. For the second, the two factors span $i$ and $d-i$ steps for some $1\le i<d$.

*Selecting two cuts.* Let $m_{1}=\min(s,t)$ and $m_{2}=\min(\ell(s),\rho(t))$. In one coordinate a discrepancy leads the other by at least $w$. Cut just after it. In the other coordinate cut just before either discrepancy. The following are open intervals for the two cuts, with the coordinate indicated by a subscript.

|  | leading side | first cut | second cut |
| --- | --- | --- | --- |
| $t\ge s+w$ | left | $(s,s+w)_{1}$ | $(m_{2}-w,m_{2})_{2}$ |
| $t<s+w$ | right | $(\rho(t),\rho(t)+w)_{2}$ | $(m_{1}-w,m_{1})_{1}$ |

The key point is that every opposite-side entry contributing at the first cut occurs with the unit atom before the second cut.

- If $t\ge s+w$, then $s$ is interior. Every right distance $v_{0}<s+w$ lies at least $h$ before $t$ by grid spacing. Thus $\rho(v_{0})\le\rho(t)-h$ and $\rho(v_{0})\le\rho(s)+2w\le\ell(s)-w$. So
  
  $$
  \rho(v_{0})\le m_{2}-w.
  $$
- If $t<s+w$, then $t$ is interior since $h>w$. Now $\ell(s)\ge\ell(t)-2w\ge\rho(t)+w$. Every left distance $\ell(v_{0})<\rho(t)+w$ is at least $h$ before $\ell(s)$ and at least $2w$ before $\ell(t)$. Since $\ell'\le2$, we have $v_{0}\le s-h/2$ and $v_{0}\le t-w$. Thus $v_{0}\le m_{1}-w$.

Here $h\ge216w$, and both intervals lie inside their corresponding spans. Inside each there are at most $d+1$ possible deficit locations even in the union of the two laws. For each left grid index at most one right index can contribute, by spacing. Place the cut at the midpoint of an empty subinterval of length at least $w/(d+2)\ge1/(1728D^{2})$. This step excludes transport through atoms common to both lists.

*Controlling the change of normalisation.* Write $p,q$ for the two vectors of fractions, $e$ for the leading endpoint, $f$ for the other, and $i$ for the leading discrepant index. Put $P_{*}=p_{e}p_{f}$, $Q_{*}=q_{e}q_{f}$. Let $A,C$ be the cumulative masses of the two normalised deficit convolutions at the first cut and $H$ their common normalised cumulative mass at the second. At the first cut the only unmatched term is the leading discrepancy times the opposite unit atom. Every positive shift or later discrepancy on the leading side costs at least $h$, and the opposite discrepancy costs at least $w$ more. Hence

$$
A-C=p_{i}/p_{e}-q_{i}/q_{e},\qquad P_{*}|A-C|=\dfrac{p_{f}}{q_{e}}|p_{i}q_{e}-q_{i}p_{e}|\ge\dfrac{1}{B^{3}q_{e}}.
$$

The determinant here is a nonzero multiple of the reciprocal product of the ranks, even if one mass at $i$ vanishes. Let $J$ index all opposite-side entries contributing to $C$. Each contributes with the unit atom to $H$. Summing over the entire leading list gives

$$
C\le\Biggl( \sum_{k}q_{k}/q_{e}\Biggr) \sum_{j\in J}q_{j}/q_{f}\le H/q_{e}.
$$

If $\eta$ is the larger absolute difference of the two *original* cumulative deficit probabilities at the two cuts,

$$
|P_{*}-Q_{*}|H\le\eta,\qquad \dfrac{1}{B^{3}q_{e}}\le|P_{*}A-Q_{*}C|+|P_{*}-Q_{*}|C\le\eta(1+1/q_{e}).
$$

This gives $\eta\ge1/(2B^{3})$. Reflection about each common maximum converts the deficit cut to a gap cut, interchanging tails and cumulatives without an atom at the cut. At equal rank every nonzero discrepancy is a multiple of $1/r^{2}$.

□

**Corollary C.2 (Optimal order without reference modes).**

With exact weights the two durations determine the class at absolute log errors strictly below $1/(4096D^{2})$, without a rank cap. The order $D^{-2}$ cannot be improved even by adaptive choices of further durations.

*Proof.*

For any two inequivalent candidates apply Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1) with the larger rank as cap. No permitted displacement can move mass across the midpoint of the chosen interval, so at most one class is feasible. For $D\ge3$ place equal weights at $(D-2,D-1)$ or $(D-1,D)$. At any duration $T>0$ the two positive gaps differ by

$$
\int_{T(D-2)}^{T(D-1)}\int_{0}^{T}[-G''(s+t)]dtds\le(D-2)^{-2}
$$

since $-G''(u)\le u^{-2}$ for $u>0$. Negative gaps have the same bound and ties agree. The midpoint argument of Theorem [8.3](/research/arithmetic-spectral-bridge/section-8#theorem-8.3) applies at every step.

□

### C.2 Why one duration cannot attain that order

**Theorem C.3.**

For $T>0$ write $s_{D}(T)$ for the least absolute difference between the log gaps of two different index pairs $0\le i<j\le D$, including zero in case of collision. Then

$$
\lim_{D\to\infty}D^{2}\sup_{T>0}s_{D}(T)=0.
$$

Consequently no choice of one duration from the cap alone gives the order of Corollary [C.2](/research/arithmetic-spectral-bridge/appendix-c#corollary-C.2), even on equal-weight binary lists.

*Proof.*

Suppose there is a sequence $D\to\infty$ with durations $T$ keeping $D^{2}s_{D}(T)$ bounded below by a positive constant. Pass to a subsequence on which $\alpha=DT$ has a limit in $[0,\infty]$. If $\alpha\to0$, comparison of $(0,1)$ and $(1,2)$ gives $D^{2}s_{D}(T)\le\alpha^{2}/4$, impossible.

*From gaps to a grid.* For a positive or infinite limit put

$$
g_{\alpha}(x)=\dfrac{d}{dx}G(\alpha x)=\dfrac{1}{x}-\dfrac{\alpha}{e^{\alpha x}-1}.
$$

On compact subintervals of $(0,1)$ this converges together with its first derivative to the corresponding $g_{a}$ for a finite limit $a>0$, or to $g_{\infty}(x)=1/x$ at infinity. The latter assertion follows by exponential decay. All these functions have strictly negative derivative. Fix an integer $l\ge1$ and compare the pairs $(i,j)$ and $(i+l,j+l+1)$. Subtract the increments at the two ends, using $Ti=\alpha(i/D)$. This gives

$$
\begin{aligned} D\bigl( L_{T}(i,j)-L_{T}(i+l,j+l+1)\bigr)  & =A_{D}(i/D)-B_{D}(j/D), \\ A_{D}(x) & =\int_{0}^{l}g_{\alpha}(x+v/D)dv, \\ B_{D}(y) & =\int_{0}^{l+1}g_{\alpha}(y+v/D)dv. \end{aligned}
$$

The limits of $A_{D},B_{D}$ are $lg_{a},(l+1)g_{a}$ respectively, including $a=\infty$.

Suppose the limiting equation has a branch $x<\psi(x)<1$ on a closed interior interval. Enclose its image in the interior of a compact interval $J\subset(0,1)$. For all large $D$, $-B_{D}'$ is bounded away from zero on $J$, and the two endpoint values of $B_{D}$ bracket the range of $A_{D}$. Hence $B_{D}(\psi_{D}(x))=A_{D}(x)$ defines a unique nearby branch. Monotone inversion gives uniform convergence and $\psi_{D}'=A_{D}'/B_{D}'(\psi_{D})$ gives convergence of derivatives. For $x=i/D$ choose $j$ nearest $D\psi_{D}(x)$. The strict margins ensure $i<j,\ j+l+1\le D$ and $j/D\in J$. Then

$$
D^{2}s_{D}(T)\le D|B_{D}(\psi_{D}(x))-B_{D}(j/D)|\le\sup_{J}|B_{D}'|\operatorname{dist}(D\psi_{D}(x),\mathbb{Z}).
$$

The supremum stays bounded. It suffices to make the distance on the right tend to zero.

*Finite positive limit* $a$. Choose $l$ so $l/(l+1)>g_{a}(1)/g_{a}(0)$, with $g_{a}(0)=a/2$. Then $g_{a}(\psi(x))=lg_{a}(x)/(l+1)$ has such a branch for small positive $x$. No subinterval is affine. Otherwise substitution of that affine expression gives an identity on the real line, since $g_{a}$ is real analytic there by its positive integral representation. Indeed a zero interval of an analytic function extends across each finite endpoint by the Taylor series. A slope different from one gives a fixed point, contradicting positivity of $g_{a}$. For a translation let $x\to-\infty$, where $g_{a}(x)\to a$. Thus at some interior $x_{0}$ the derivative is irrational by continuity. For every $\epsilon>0$ a finite initial segment of its multiples is $\epsilon$-dense modulo one. To see this, pigeonhole fractional parts to obtain a positive multiple with distance to an integer in $(0,\epsilon)$, then repeat that step around the circle. Fix the length $N+1$ of this segment before increasing $D$. With $i_{0}=\lfloor Dx_{0}\rfloor$, uniform convergence of the derivatives gives

$$
D\psi_{D}((i_{0}+k)/D)=D\psi_{D}(i_{0}/D)+k\psi'(x_{0})+o(1)\qquad (0\le k\le N).
$$

Every translate of that segment is still $\epsilon$-dense. Hence the least distance to an integer has upper limit at most every $\epsilon>0$.

*Infinite limit.* If $\alpha/\log D\to\infty$ along a subsequence, take $k=\lfloor D/4\rfloor$ and compare $(k,2k)$, $(2k,4k)$. Both gaps are $\log2+O(e^{-\alpha/5})$ for large $D$, by the doubling identity in Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1). Here $D^{2}e^{-\alpha/5}\to0$.

Otherwise pass to a subsequence with $\alpha\le C\log D$. Take $l=1$, so $\psi(x)=2x$. Its slope is integral, and we must keep the small displacement from this limiting line. Fix $0<a_{0}<b_{0}<1/2$ with $Cb_{0}<1/2$, working on a slightly larger closed interval inside $(0,1/2)$. At the grid points $x_{a},x_{b}$ nearest $a_{0},b_{0}$, respectively,

$$
B_{D}(2x)-A_{D}(x)=\dfrac{\alpha}{e^{\alpha x}-1}-\dfrac{2\alpha}{e^{2\alpha x}-1}+O(D^{-1})\sim\alpha e^{-\alpha x}.
$$

The integral error uses bounded derivatives away from zero. Rounding the endpoints changes the exponential by a factor $1+o(1)$ since $\alpha/D\to0$, and $D\alpha e^{-\alpha b_{0}}\ge\alpha D^{1-Cb_{0}}\to\infty$. Write $U_{D}(x)=D(\psi_{D}(x)-2x)$. By the mean value theorem, $B_{D}'(y)\to-2/y^{2}$ gives $U_{D}(x)\sim 2Dx^{2}\alpha e^{-\alpha x}$ at these two points. In particular

$$
U_{D}(x_{b})\longrightarrow\infty,\qquad \dfrac{U_{D}(x_{a})}{U_{D}(x_{b})}\sim\biggl( \dfrac{a_{0}}{b_{0}}\biggr) ^{2}e^{\alpha(b_{0}-a_{0})}\longrightarrow\infty.
$$

There is therefore an integer strictly between the endpoint values. Consecutive grid values differ by at most $\sup|\psi_{D}'-2|=o(1)$. At the first passage below the chosen integer a grid value is within $o(1)$ of it, without requiring monotonicity. Adding $2i$ preserves that distance. This gives the last contradiction.

For a binary list of equal weights the two signed gaps each have weight $1/4$ and the tie has weight $1/2$. Midpoint errors of size $s_{D}(T)/2$ thus suffice for ambiguity.

□

### C.3 The cost of sampling

A trial now reports just one signed log ratio. Each draw is fresh conditional on the chosen setting. The displacement can depend on the data, but must satisfy the specified bound in every trial. Write $0<\delta\le1/4$ for the allowed probability of a wrong answer. We minimise the worst-case trial budget over procedures that meet this guarantee for every admissible list and every permitted displacement. A procedure may randomise. The budget counts trials across all settings, with no charge for computation. The bounds below are up to absolute constant factors, independent of the caps, the rank and $\delta$.

**Theorem C.4 (Sampling without references).**

For recovery of the equivalence class the costs, up to absolute constant factors, are

$$
\begin{gathered} \Theta(r^{4}\log(1/\delta))\quad \text{\textit{ given rank }}r\ge3, \\ \Theta(B^{6}\log(1/\delta))\quad \text{\textit{ unknown rank }}1\le r\le B,\ B\ge5. \end{gathered}
$$

They hold both for duration $D^{-2}$ with errors strictly below $1/(32D^{4})$ and for separate durations $1/D,2/D$ with errors strictly below $1/(4096D^{2})$. The lower bounds allow adaptive durations even without displacement.

*Proof.*

*One duration.* Write $a=1/r^{2}$ or $1/(2B^{3})$ respectively. At the short duration decode each unequal pair by Theorem [8.2](/research/arithmetic-spectral-bridge/section-8#theorem-8.2). For fractions $p_{i}$, the event of first depth $i$ and unequal depths has probability $p_{i}(1-p_{i})$. Include ties in the sample size but give them no row. Equality of these row probabilities forces equivalence. Each changed coordinate is complemented and thus costs one in the sum of the two probability vectors. A single change violates normalisation, so exactly two coordinates change if any do, with no weight outside them. This is binary exchange or a change of singleton. Unequal row probabilities differ by at least $a$ by the binary calculation in Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1), valid also for zero fractions. The expected squared Euclidean error of all empirical rows is at most $1/n$ in $n$ trials, by summing their variances using disjointness. Thus with $n\ge144/a^{2}$ the probability of any error exceeding $a/3$ is at most $1/16$. Choose a candidate within that tolerance on every row whenever one exists.

*Two durations.* Choose a separating midpoint for each pair of inequivalent candidates by Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1). Reject a candidate if at any midpoint involving it the reported cumulative frequency differs by more than $a/3$ from its prediction. At cuts involving the truth no displacement can change any indicator. On the event that both original empirical cumulative functions are within $a/3$ of the truth, the truth survives and every inequivalent candidate fails. Only finitely many candidates occur.

Here is a bound independent of their number. If $F_{n}$ is an empirical cumulative function of $n$ independent draws from a law with cumulative function $F_{0}$, take an independent copy $F_{n}'$. Averaging over the copy and then interchanging the two observations in each pair with independent fair signs gives

$$
\mathbb{E}\|F_{n}-F_{0}\|_{\infty}\le\mathbb{E}\|F_{n}-F_{n}'\|_{\infty}\le\dfrac{2}{n}\mathbb{E}\max_{k\le n}|S_{k}|\le\dfrac{4}{\sqrt{n}},
$$

where $S_{k}$ is a partial sum of independent fair signs. Indeed conditional on both samples each signed cumulative sum uses prefixes of a fixed ordering, and the triangle inequality separates the two samples. If $|S_{k}|$ first reaches or exceeds $t$ at step $k$, the conditional second moment at step $n$ is at least $t^{2}$ by independence of future signs. Summing over $k$ gives probability at most $n/t^{2}$ of ever reaching $t$. Integrate the minimum of this bound and one. Markov’s inequality and a union over the two durations thus give failure at most $1/16$ for $n\ge(384/a)^{2}$ per duration.

*Amplification.* Repeat either procedure in $k$ fresh batches and use a majority class, breaking ties or resolving a failed batch arbitrarily. Failure requires at least half the original sample batches to violate their bounds, with probability at most $2^{k}16^{-k/2}$. This implication holds even if errors across batches are dependent. Taking $k$ of order $\log(1/\delta)$ proves the upper bounds.

*Lower bounds.* Use the same depths zero and one. The three categories have probabilities $w,w,1-2w$ with $w=p(1-p)$. Every duration just relabels them. For $r\ge4$ compare counts $\lfloor r/2\rfloor$ and $\lfloor r/2\rfloor-1$ at depth one. The difference in $w$ is $1/r^{2}$ or $2/r^{2}$. With unknown rank take the largest odd $b\le B$ and $b-2$, both split as equally as possible. Their weights above one differ by

$$
\dfrac{1-b^{-2}}{4}-\dfrac{1-(b-2)^{-2}}{4}=\dfrac{b-1}{b^{2}(b-2)^{2}}\le\dfrac{8}{B^{3}},
$$

since $b-2\ge B/2$. In both comparisons the smaller fraction on a level is at least $1/5$. Thus $w\ge4/25$ and $1-2w\ge1/2$.

For probability vectors $P,Q$ with $Q_{i}>0$ whenever $P_{i}>0$ the relative entropy satisfies

$$
D_{\operatorname{KL}}(P\|Q)=\sum P_{i}\log(P_{i}/Q_{i})\le\sum(P_{i}-Q_{i})^{2}/Q_{i}
$$

by $\log x\le x-1$, using $0\log0=0$ and omitting common null sets. The squared differences in the three categories sum to $6(\Delta w)^{2}$. Thus one trial costs at most a constant times $r^{-4}$ or $B^{-6}$ in relative entropy. For $r=3$ compare all ties against the split $1,2$ in that direction, giving a finite absolute bound. A protocol of budget $n$ can be simulated from $n$ independent categories and its independent random seed. The logarithm of the product likelihood ratio adds, so total relative entropy is $n$ times the one-trial value. Grouping by a decision cannot increase it, by convexity of $x\log x$ applied to the likelihood ratio under the second law on each decision event. A decision correct with error at most $\delta$ in both cases therefore requires at least

$$
(1-2\delta)\log((1-\delta)/\delta)
$$

in relative entropy. Indeed the first decision probability is at least $1-\delta$ against at most $\delta$, and the binary divergence increases in the larger probability and decreases in the smaller one by differentiation. Since $\delta\le1/4$, the displayed bound is at least $\tfrac{1}{4}\log(1/\delta)$, proving both lower bounds.

□

At rank one the target has a single class. At given rank two the upper argument gives $O(\log(1/\delta))$ trials. The singleton and the equal binary split require that order by the same decision argument, using relative entropy log 2 from all ties to the split.

**Theorem C.5 (Sampling with paid reference modes).**

Allow $0\le r\le B$, $B\ge4$. At each trial adjoin at most $A\ge1$ known modes by direct sum with the original list, before drawing one pair. The cap $D$ applies only to the original depths. The references are selected afresh for each trial and do not accumulate. Use either independent draws or ordered nonself draws, returning a flag if the experiment is undefined. With log errors strictly below $1/(8D)$, the cost of recovering the *entire* original list including rank is, up to absolute constant factors,

$$
\Theta\Biggl( \dfrac{B^{3}}{\min(A,B)}\log(1/\delta)\Biggr) .
$$

The construction uses an external reference at depth $6D$. The lower bound allows adaptive references and durations.

*Proof.*

Put $c=0$ for replacement and $c=1$ otherwise. With $b$ copies of $6D$ at time $1/D$, Theorem [8.3](/research/arithmetic-spectral-bridge/section-8#theorem-8.3) identifies positive crossings without error. Reference pairs among themselves give ties. The crossing probability and the probability in bin $j$ are

$$
p_{b}(r)=\dfrac{br}{(b+r)(b+r-c)},\qquad q_{b,j}=\dfrac{bm_{j}}{(b+r)(b+r-c)}
$$

with value zero for $r=0$, including an undefined draw. For $A=1$ take $a=1$ and use this setting alone. Otherwise take $a=\min(B,\lfloor A/2\rfloor)$ and use both $b=a,2a$. The second setting avoids an ambiguity. With two references and one occupied original depth, ranks $1,4$ with replacement give identical crossing probabilities and hence identical laws. Without replacement the same holds for ranks $1,2$.

*Rank separation.* We show that for $0\le r<s\le B$ the chosen settings satisfy

$$
\max_{b}\bigg\vert \sqrt{p_{b}(r)}-\sqrt{p_{b}(s)}\bigg\vert \ge2^{-15}\dfrac{\sqrt{a}}{B^{3/2}}.
$$

For $1\le r<s\le B$,

$$
|p_{b}(r)-p_{b}(s)|=\dfrac{b(s-r)|b(b-c)-rs|}{(b+r)(b+r-c)(b+s)(b+s-c)}.
$$

With two settings the values $b(b-c)$ differ by at least $2a^{2}$ and are at most $4a^{2}$. Thus in one setting the absolute factor is at least $\max(a^{2},rs)/8$, considering $rs\le8a^{2}$ and its complement. For the lone setting $a=1$, $rs\ge2$ gives the same bound. Set $u=r/a,\ v=s/a$. For $t\ge1$, $a\le b\le2a$ and $z=t/a$, we have $b+t-c\ge(b+t)/2$. Thus

$$
(b+t)(b+t-c)\le4a^{2}(1+z)^{2},\qquad \sqrt{p_{b}(t)}\le\dfrac{2\sqrt{z}}{1+z}.
$$

Dividing the preceding difference by the sum of the square roots therefore gives a lower bound of

$$
\dfrac{s-r}{256a}\dfrac{\max(1,uv)}{(1+u)^{2}(1+v)^{2}(\sqrt{u}/(1+u)+\sqrt{v}/(1+v))}.
$$

The second fraction is at least $1/(32(1+v)^{3/2})$. For $v\le1$ its denominator is at most 16. For $1\le u\le v$ the denominator is at most $32u^{3/2}v^{2}$ and the numerator is $uv$. For $u\le1\le v$ use $\sqrt{u}+1/\sqrt{v}\le2\max(1,uv)/\sqrt{v}$. Now $s-r\ge1$ and $a+s\le2B$. For $r=0<s$ already $\sqrt{p_{a}(s)}\ge\sqrt{as}/(a+s)\ge\sqrt{a}/(2B)$, completing the separation.

*Simultaneous estimation.* With $n$ trials per setting, the empirical frequency $\widehat{p}$ satisfies $\mathbb{E}(\sqrt{\widehat{p}}-\sqrt{p})^{2}\le1/n$ by division by $(\sqrt{\widehat{p}}+\sqrt{p})^{2}\ge p$ and the binomial variance, with $p=0$ immediate. Choose the nearest rank vector in the maximum norm. An error requires at least half the displayed separation in some coordinate. By Markov’s inequality over at most two settings its probability is at most $2^{33}B^{3}/(an)$, at most $1/32$ for $n\ge2^{38}B^{3}/a$. These constants are deliberately loose. Scaling the empirical bin vector at $a$ using the true rank would give expected squared Euclidean count error at most

$$
\dfrac{((a+r)(a+r-c))^{2}}{a^{2}n}\sum_{j}q_{a,j}=\dfrac{r(a+r)(a+r-c)}{an}\le\dfrac{4B^{3}}{an}\quad (r>0).
$$

This estimate is unconditional. On rank success the actual scaling coincides with it, or the list is empty and no rounding is needed. A further Markov bound at $1/4$ gives simultaneous rounding except with probability at most $16B^{3}/(an)\le1/32$. Repeat in batches as before. Since $a\ge\min(A,B)/3$, this gives the upper bound.

*Adaptive lower bound.* Place all originals at one depth with ranks $B,B-1$. Allow exact readings. Reveal for each slot whether it is a reference, and if so which one. This suffices to compute the requested reading. Conditional on a common history, including the first slot when appropriate, the reference probabilities are $x=b/(b+u)$, $y=b/(b+u-1)$ with $0\le b\le A$ remaining references and $B-1\le u\le B$ original slots in the larger list. With replacement both counts reset for the second slot. Without replacement the first slot removes one reference from each list or one original from each list. Given a reference, its identity has the same law in both cases. For $b>0$ the relative entropy of this binary observation is bounded by

$$
\dfrac{(x-y)^{2}}{y(1-y)}=\dfrac{b}{(b+u)^{2}(u-1)}\le4\dfrac{\min(A,B)}{B^{3}}
$$

by using $u\ge3B/4,\ u-1\ge B/2$ and either $b\le A$ or $b/(b+u)\le1$. For $b=0$ it is zero. The joint likelihood ratio factors into the conditional ones, including an identical random seed and padding a stopped procedure with empty readings. Taking logarithms and conditional expectations thus sums at most two such bounds per trial. The decision bound of Theorem [C.4](/research/arithmetic-spectral-bridge/appendix-c#theorem-C.4) proves the converse.

□

## Contributions and verification

[Web edition](/research/arithmetic-spectral-bridge/contributions) · PDF p. 56

Jeremy Rodgers conceived and developed Reflective Mathematics, Shadow Theory and the Everything Equation programme. His arithmetic geometry and spectral investigations supplied the mathematical structures and examples described in Section [1.3](/research/arithmetic-spectral-bridge/section-1#sub-1.3). He identified the recurring correspondence, set the objectives of the investigation, directed and coordinated the research and determined the scope and mathematical synthesis of this paper.

OpenAI systems used as Astra and Codex contributed substantially to the mathematics and preparation of the manuscript. Their work included autonomous exploration, formulation and testing of conjectures, construction of proofs and counterexamples, programming, computation, critical review, synthesis, writing and typesetting. The revision drew on two AI-assisted assessments. Internal checks included rederivation of arguments, finite enumeration of images and query strategies, and tests of the spectral inverses and their error bounds. The computations test particular cases. The general claims rest on the proofs given here.

## References

[Web edition](/research/arithmetic-spectral-bridge/references) · PDF pp. 56–58

[1] J. Rodgers, *Arithmetic Geometry of Rational Sequence Fields: Derivations, Formal Rigidity and Curvature*. [`10.5281/zenodo.25220335`](https://doi.org/10.5281/zenodo.25220335).

[2] J. Rodgers, *An Arithmetic System of Measured Subspaces: Gaussian Filtrations, Local Comparison and Arakelov Degree. A Mathematical Reconstruction of the Alpöge–Anonymous–Claude Lean 4 Development*. [`10.5281/zenodo.25220760`](https://doi.org/10.5281/zenodo.25220760).

[3] J. Rodgers, *A Fixed-Prime Criterion for Adelic Tensor Comparison: Sharp Entropy Bounds and Measured Lattices over Rational Sequence Fields*. [`10.5281/zenodo.25228539`](https://doi.org/10.5281/zenodo.25228539).

[4] J. Rodgers, *Integral Images of Three Subspaces: Local Reconstruction, Prime Losses and Arithmetic Surfaces*. [`10.5281/zenodo.25280512`](https://doi.org/10.5281/zenodo.25280512).

[5] J. Rodgers, *A Common Arithmetic Geometry over the Integers: Integral Images, Adelic Comparison and Diophantine Consequences*. [`10.5281/zenodo.25282862`](https://doi.org/10.5281/zenodo.25282862).

[6] J. Rodgers, *A Common Arithmetic Geometry of Integral Images: Prime Returns, Adelic Comparison and Arithmetic Motion*. [`10.5281/zenodo.25318869`](https://doi.org/10.5281/zenodo.25318869).

[7] J. Rodgers, *A Source-to-Readout Architecture for a Theory of Everything: Sector Physics as Coupled Projections from a Common Realization Carrier*. [`10.5281/zenodo.21366204`](https://doi.org/10.5281/zenodo.21366204).

[8] J. Rodgers, *The Canonical Spectral-Curvature Field: A Unified Operator Origin for Coherence, Dissipation, and Spectral Budgets*. [`10.5281/zenodo.23899458`](https://doi.org/10.5281/zenodo.23899458).

[9] J. Rodgers, *A Cross-Domain Dual-Sector Spectral Fingerprint in Curvature-Dominated Systems: Empirical Characterisation, Operator-Theoretic Framework, and Reconstruction Constraints*, March 2026, in *A Cross-Domain Dual-Sector Spectral Fingerprint: Paper, Methods, and Reproducibility Materials*. [`10.5281/zenodo.19026722`](https://doi.org/10.5281/zenodo.19026722).

[10] T. Bendory, N. Boumal, C. Ma, Z. Zhao and A. Singer, *Bispectrum inversion with application to multireference alignment*, IEEE Trans. Signal Process. **66** (2018), no. 4, 1037–1050. [`10.1109/TSP.2017.2775591`](https://doi.org/10.1109/TSP.2017.2775591).

[11] G. S. Bloom, *A counterexample to a theorem of S. Piccard*, J. Combin. Theory Ser. A **22** (1977), 378–379. [`10.1016/0097-3165(77)90013-9`](https://doi.org/10.1016/0097-3165(77)90013-9).

[12] S. Boyd and L. Vandenberghe, *Convex Optimization*, Cambridge University Press, 2004. [`10.1017/CBO9780511804441`](https://doi.org/10.1017/CBO9780511804441).

[13] A. E. Brouwer and A. Schrijver, *The blocking number of an affine space*, J. Combin. Theory Ser. A **24** (1978), 251–253. [`10.1016/0097-3165(78)90013-4`](https://doi.org/10.1016/0097-3165(78)90013-4).

[14] K. Conrad, *Proofs by descent*, §6. [`https://kconrad.math.uconn.edu/blurbs/ugradnumthy/descent.pdf`](https://kconrad.math.uconn.edu/blurbs/ugradnumthy/descent.pdf).

[15] K. Conrad, *Transcendence of* $e$. [`https://kconrad.math.uconn.edu/blurbs/analysis/transcendence-e.pdf`](https://kconrad.math.uconn.edu/blurbs/analysis/transcendence-e.pdf).

[16] J.-G. Dumas, B. D. Saunders and G. Villard, *On efficient sparse integer matrix Smith normal form computations*, J. Symbolic Comput. **32** (2001), 71–99. [`10.1006/jsco.2001.0451`](https://doi.org/10.1006/jsco.2001.0451).

[17] U. Grimm and M. Baake, *Homometric point sets and inverse problems*, Z. Kristallogr. **223** (2008), 777–781. [`10.1524/zkri.2008.1043`](https://doi.org/10.1524/zkri.2008.1043).

[18] R. E. Jamison, *Covering finite fields with cosets of subspaces*, J. Combin. Theory Ser. A **22** (1977), 253–266. [`10.1016/0097-3165(77)90001-2`](https://doi.org/10.1016/0097-3165(77)90001-2).

[19] V. R. T. Pantangi and P. Sin, *Smith and critical groups of polar graphs*, J. Combin. Theory Ser. A **167** (2019), 460–498. [`10.1016/j.jcta.2019.05.008`](https://doi.org/10.1016/j.jcta.2019.05.008). Section numbers follow [arXiv:1706.08175v3](https://arxiv.org/abs/1706.08175v3).

[20] P. Sin, *Smith normal forms of incidence matrices*, Sci. China Math. **56** (2013), 1359–1371. [`10.1007/s11425-013-4643-8`](https://doi.org/10.1007/s11425-013-4643-8). Equation numbers follow [arXiv:1401.8210](https://arxiv.org/abs/1401.8210).

[21] R. P. Stanley, *Smith normal form in combinatorics*, J. Combin. Theory Ser. A **144** (2016), 476–495. [`10.1016/j.jcta.2016.06.013`](https://doi.org/10.1016/j.jcta.2016.06.013).

[22] J. A. Wood, *Duality for modules over finite rings and applications to coding theory*, Amer. J. Math. **121** (1999), 555–575. [`10.1353/ajm.1999.0024`](https://doi.org/10.1353/ajm.1999.0024).

[23] P. Afshani, M. Agrawal, B. Doerr, C. Doerr, K. G. Larsen and K. Mehlhorn, *The query complexity of a permutation-based variant of Mastermind*, Discrete Appl. Math. **260** (2019), 28–50. [`10.1016/j.dam.2019.01.007`](https://doi.org/10.1016/j.dam.2019.01.007).

[24] M. Aigner, *Combinatorial Search*, Wiley, 1988. ISBN 978-0-471-92142-4.

[25] N. Alon and Z. Füredi, *Covering the cube by affine hyperplanes*, European J. Combin. **14** (1993), 79–83. [`10.1006/eujc.1993.1011`](https://doi.org/10.1006/eujc.1993.1011).

[26] D. A. Barmherzig, J. Sun, P.-N. Li, T. J. Lane and E. J. Candès, *Holographic phase retrieval and reference design*, Inverse Problems **35** (2019), 094001. [`10.1088/1361-6420/ab23d1`](https://doi.org/10.1088/1361-6420/ab23d1).

[27] M. Boutin and G. Kemper, *On reconstructing* $n$*-point configurations from the distribution of distances or areas*, Adv. Appl. Math. **32** (2004), 709–735. [`10.1016/S0196-8858(03)00101-5`](https://doi.org/10.1016/S0196-8858(03)00101-5).

[28] S. Chen, Z. Huang and S. Kannan, *Reconstructing numbers from pairwise function values*, in *Algorithms and Computation*, Lecture Notes in Comput. Sci. **5878**, Springer, 2009, 142–152. [`10.1007/978-3-642-10631-6_16`](https://doi.org/10.1007/978-3-642-10631-6_16).

[29] G. M. Engel and H. Schneider, *Matrices diagonally similar to a symmetric matrix*, Linear Algebra Appl. **29** (1980), 131–138. [`10.1016/0024-3795(80)90234-7`](https://doi.org/10.1016/0024-3795(80)90234-7).

[30] J.-M. Fontaine and U. Jannsen, *Frobenius gauges and a new theory of* $p$*-torsion sheaves in characteristic* $p$. *I* (2013). [arXiv:1304.3740v1](https://arxiv.org/abs/1304.3740v1).

[31] T. Héger, B. Patkós and M. Takáts, *Search problems in vector spaces*, Des. Codes Cryptogr. **76** (2015), 207–216. [`10.1007/s10623-014-9941-9`](https://doi.org/10.1007/s10623-014-9941-9). See [arXiv:1309.6731v2](https://arxiv.org/abs/1309.6731v2), Theorem 1.1.

[32] F. Hiai and D. Petz, *From quasi-entropy to various quantum information quantities*, Publ. Res. Inst. Math. Sci. **48** (2012), 525–542. [`10.2977/PRIMS/79`](https://doi.org/10.2977/PRIMS/79).

[33] T. Honold and I. Landjev, *Linear codes over finite chain rings*, Electron. J. Combin. **7** (2000), R11. [`10.37236/1489`](https://doi.org/10.37236/1489).

[34] S. Huang and I. Dokmanić, *Reconstructing point sets from distance distributions*, IEEE Trans. Signal Process. **69** (2021), 1811–1827. [`10.1109/TSP.2021.3063458`](https://doi.org/10.1109/TSP.2021.3063458).

[35] M. S. Im, M. Khovanov and V. Ostrik, *Universal construction in monoidal and non-monoidal settings, the Brauer envelope, and pseudocharacters*, Theory Appl. Categ. **44** (2025), no. 2, 15–83. [`10.70930/tac/i8lhwdbs`](https://doi.org/10.70930/tac/i8lhwdbs). Numbering follows [arXiv:2303.02696v1](https://arxiv.org/abs/2303.02696v1).

[36] N. M. Katz, *Slope filtration of* $F$*-crystals*, Astérisque **63** (1979), 113–163. [Numdam](https://www.numdam.org/item/AST_1979__63__113_0/).

[37] P. Lemke, S. S. Skiena and W. D. Smith, *Reconstructing sets from interpoint distances*, in *Discrete and Computational Geometry*, Springer, 2003, 597–631. [`10.1007/978-3-642-55566-4_27`](https://doi.org/10.1007/978-3-642-55566-4_27).

[38] I. G. Macdonald, *Symmetric Functions and Hall Polynomials*, 2nd ed., Oxford University Press, 1995. [`10.1093/oso/9780198534891.003.0002`](https://doi.org/10.1093/oso/9780198534891.003.0002).

[39] G. H. Norton and A. Sălăgean, *On the structure of linear and cyclic codes over a finite chain ring*, Appl. Algebra Engrg. Comm. Comput. **10** (2000), 489–506. [`10.1007/PL00012382`](https://doi.org/10.1007/PL00012382).

[40] J. Ranieri, A. Chebira, Y. M. Lu and M. Vetterli, *Phase retrieval for sparse signals: uniqueness conditions*, [arXiv:1308.3058](https://arxiv.org/abs/1308.3058).

[41] J. Rosenblatt and P. D. Seymour, *The structure of homometric sets*, SIAM J. Algebraic Discrete Methods **3** (1982), 343–350. [`10.1137/0603035`](https://doi.org/10.1137/0603035).

[42] A. Schrijver, *Characterizing partition functions of the edge-coloring model by rank growth*, J. Combin. Theory Ser. A **136** (2015), 164–173. [`10.1016/j.jcta.2015.06.007`](https://doi.org/10.1016/j.jcta.2015.06.007).
