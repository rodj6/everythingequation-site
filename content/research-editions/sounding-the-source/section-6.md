A laboratory sends a qubit to a device and receives a completely mixed qubit in return. Sending it straight back restores the input exactly. Where could the input be recovered *between* these events? Even the answers to every experiment on the exposed qubit can leave this question open. We now allow the device to hide its implementation and ask what every equivalent device must retain. One extra choice of command at the second stage changes the answer.

### 6.1 The interface and its complete response

Write $M$ for the device memory. The first channel takes a qubit $A$ to a qubit $C$ and a private memory $M$. The laboratory receives $C$ and supplies a qubit $B$ to the second channel, which acts on $B,M$ and returns a qubit $O$. The laboratory may prepare an arbitrary reference, apply any instrument to its systems including $C$, retain quantum information, choose the second command $b$ classically on each outcome branch, and perform an arbitrary final measurement. A channel is completely positive and trace preserving. An instrument has completely positive branches summing to a channel. All commands share one encoder, which receives no advance information about $b$.

Every device resource shared across this cut belongs to $M$, including correlated apparatus, prearranged random keys and retained parts of entangled pairs. We account separately for the exposed laboratory wire. The finite memory has mutually exclusive classical sectors $a$ with a complex register of dimension $m_{a}$ in sector $a$. Its states are block diagonal. We charge

$$
N=\sum_{a}m_{a},\qquad q=\max_{a}m_{a}
$$

for the total distinguishable dimension and the largest coherent dimension, respectively. We call $q$ the *width*. An arbitrarily long finite classical message still has width one. The sector probabilities may depend on the input.

Set $d=2$, $D=d^{2}=4$, and $|\Phi_{n}\rangle=n^{-1/2}\sum_{j=0}^{n-1}|j\rangle|j\rangle$. In the *break experiment* the laboratory sends the $A$ half of $\Phi_{d}$ on $RA$, keeps $C$, and supplies $B$ from a second $\Phi_{d}$ on $SB$. The input pairs are initially independent of each other and of the device. The state $T_{b}$ on $L=RC$ and $Y=SO$ obeys

$$
\operatorname{tr}_{O}T_{b}=\rho_{L}\otimes I_{S}/d,\qquad \text{ tr}_{C }\rho_{L}=I_{R}/d,\tag{6.1}
$$

with $\rho_{L}$ independent of $b$. These normalized two-stage Choi matrices [[19](/research/sounding-the-source/references#ref-19)] specify the response even when the break is *not* made. Their $R,S$ entries give the outputs on input matrix units of $A,B$ divided by $d^{2}$, with the $C$ indices open. Inserting a laboratory operation contracts its matrix entries against the $C$ and $B$ indices. Expanding ancillary systems in matrix units gives the same identity for an instrument branch with arbitrary laboratory memory. Use the $T_{b}$ for the command selected on that branch before summing probabilities. Conversely, tomography after the break recovers each $T_{b}$. Equality of these matrices is therefore equivalent to agreement under the entire menu.

**Lemma 6.1 (Memory decomposition [[21](/research/sounding-the-source/references#ref-21)]).**

Positive tables satisfying ([6.1](/research/sounding-the-source/section-6#eq-6.1)) admit a realization of width at most $q$ with unlimited finite classical storage if and only if they have finite positive decompositions

$$
T_{b}=\sum_{a}T_{b}^{a},\qquad \text{ tr}_{O }T_{b}^{a}=\rho_{L}^{a}\otimes I_{S}/d,\qquad \text{ rank}\rho_{L}^{a}\le q\tag{6.2}
$$

with $\rho_{L}^{a}$ common to all settings.

*Proof.*

Resolve each encoder sector into pure Kraus branches, retaining the refinement as classical information. The Schmidt rank of each branch across $L$ and the surviving register is at most the register dimension. Applying the decoder for each command gives ([6.2](/research/sounding-the-source/section-6#eq-6.2)).

Conversely, purify $\rho_{L}^{a}$ in a memory of its rank as $\sum_{i}\sqrt{\lambda_{i}}|i\rangle_{L}|i\rangle_{M}$ in an eigenbasis on its support, omitting zero pieces. These subnormalized vectors are the Choi vectors of an encoder instrument by ([6.1](/research/sounding-the-source/section-6#eq-6.1)). Positivity and the marginal in ([6.2](/research/sounding-the-source/section-6#eq-6.2)) confine $T_{b}^{a}$ to this support on $L$. Divide its $ij$ blocks in this basis by $\sqrt{\lambda_{i}\lambda_{j}}$. The resulting positive matrix has output trace $\delta_{ij}I_{S}/d$ in block $ij$. It is the decoder Choi matrix, normalized on $B$ only.

Indeed, decompose the positive matrix into vector outer products. Reshape each vector into a matrix from $M\otimes B$ to $O$ and multiply by $\sqrt{d}$ to account for the normalized $B$ input. The partial trace identity makes the sum of the adjoint products of these Kraus operators the identity. Applying this channel to the purification and the independent $SB$ pair restores $T_{b}^{a}$.

□

Taking a single piece proves realizability for every positive family satisfying ([6.1](/research/sounding-the-source/section-6#eq-6.1)). The refinement in the necessity proof may increase $N$. For example, discarding $A$, sending maximally mixed $C$ and later producing an independent output requires only $N=1$ although $\operatorname{rank}\rho_{L}=D$.

### 6.2 Equal memory costs and different recovery properties

Index labels by two-bit strings $j=(u,w)$. Put $U_{j}=X^{u}Z^{w}$, where $X$ flips the bit and $Z$ flips the phase. The conventions

$$
|j\rangle_{L}=(I\otimes U_{j})|\Phi_{d}\rangle,\qquad |j\rangle_{Y}=(I\otimes U_{j}^{\dagger})|\Phi_{d}\rangle
$$

give orthonormal Bell bases by trace orthogonality. In the following family the encoder is

$$
|\psi\rangle\longmapsto D^{-1/2}\sum_{j}U_{j}|\psi\rangle_{C}|j\rangle_{M}|e_{j}\rangle,\qquad G_{ij}=\langle e_{j}|e_{i}\rangle.\tag{6.3}
$$

Discard the last register. Every positive semidefinite $G$ with diagonal one arises by Gram factorization. The $C$ channel is completely depolarizing, since averaging the phase removes off-diagonal entries and averaging the shift equalizes the diagonal. The first Bell input leaves

$$
\sigma_{LM}=\dfrac{1}{D}\sum_{i,j}G_{ij}|i\rangle\langle j|_{L}\otimes|i\rangle\langle j|_{M}.\tag{6.4}
$$

The sole original command, $Z$, reads $j$ from memory and applies $U_{j}^{\dagger}$ to $B$. Sending $C$ straight back restores the input. For *every* $G$ the complete table is

$$
T_{Z}=\dfrac{1}{D}\sum_{j}|j\rangle\langle j|_{L}\otimes|j\rangle\langle j|_{Y}.\tag{6.5}
$$

**Proposition 6.2.**

The least total dimension implementing ([6.5](/research/sounding-the-source/section-6#eq-6.5)) is $D$. At that dimension the channel from $A$ to the private memory alone can be constant or perfectly reversible, even on entangled inputs.

*Proof.*

After the break the $Y$ Bell test pulls back through the decoder with the independent $SB$ pair to a positive operator-valued measure (POVM) on $M$. Conditional on each $L$ label $j$, the memory must predict that label with certainty. A positive contraction with expectation one is the identity on the state’s support. Expectation zero forces it to annihilate the support. Thus the $D$ nonempty conditional supports are orthogonal, proving the lower bound.

For $G=I$ the device may sample a uniform label, apply its Pauli and store just the label. The memory channel is constant. For the all-ones matrix $G=J$, take identical environment vectors. Expand the remaining isometry as $d^{-1/2}\sum_{c}|c\rangle_{C}V_{c}$. Depolarization on every input matrix unit gives $V_{c}^{\dagger}V_{e}=\delta_{ce}I$. Their orthogonal ranges fill $M$. Under the unitary identification $V_{c}|\psi\rangle\mapsto|\psi\rangle|c\rangle$, the memory channel returns the input tensored with $I/d$. Both devices use $N=D$.

□

Here one can count the original sectors without Kraus refinement. Let $w_{aj}$ be the joint probability of sector $a$ and $L$ label $j$, and put $J_{a}=\{j:w_{aj}>0\}$. Orthogonality within each sector gives $|J_{a}|\le m_{a}$. By Cauchy–Schwarz for the positive joint state, its $ij$ block on memory maps the support for $j$ into the support for $i$ and vanishes on the orthogonal complement of the former. Taking the memory trace therefore removes every off-diagonal block. Thus ([6.2](/research/sounding-the-source/section-6#eq-6.2)) holds for the original sectors with

$$
\rho_{L}^{a}=\sum_{j\in J_{a}}w_{aj}|j\rangle\langle j|,\qquad \sum_{a}w_{aj}=1/D.\tag{6.6}
$$

Conversely, for pieces with these marginals the purification in Lemma [6.1](/research/sounding-the-source/section-6#lemma-6.1) has cost $\sum_{a}|J_{a}|$.

At $N=D$ every label occurs in just one sector on a one-dimensional support. Choosing unit vectors there gives ([6.4](/research/sounding-the-source/section-6#eq-6.4)) for a positive $G$ with diagonal one and zeros between sectors. The pure conditional Choi state forces the specified correction for each label. In an isometric dilation, purity and linearity give the action $|\psi\rangle|j\rangle\mapsto U_{j}^{\dagger}|\psi\rangle|f_{j}\rangle$. The $f_{j}$ are orthogonal because different label spaces are orthogonal and the unitaries have full range. Tracing out this environment removes all cross terms. Thus the original command fixes the correction on the occupied space and leaves the encoder ambiguity intact.

### 6.3 Exact simulation with a second command

Put $h_{xj}=(-1)^{x\cdot j}$, $H_{x}=\operatorname{diag}(h_{xj})_{j}$, and $|\widetilde{x}\rangle=D^{-1/2}\sum_{j}h_{xj}|j\rangle$. In the proposed device a new command $X$ measures $M$ in this Walsh basis and applies $U_{x}^{\dagger}$ to $B$. It predicts, in the $L$ label coordinates,

$$
T_{X}(G)=D^{-2}\sum_{x}H_{x}GH_{x}\otimes|x\rangle\langle x|_{Y}.\tag{6.7}
$$

In both settings measure $Y$ in the original correction basis. On $L$ measure the original label for $Z$ and the Walsh transform of the Bell labels for $X$. Write $p_{Z},p_{X}$ for the respective probabilities of matching labels, and define the balanced score by

$$
m=\tfrac{1}{2}(p_{Z}+p_{X}),\qquad p_{Z}=1,\quad p_{X}=D^{-2}\sum_{ij}G_{ij}\quad \text{ for }(6.5)\text{ and }(6.7).\tag{6.8}
$$

The $x=0$ block of ([6.7](/research/sounding-the-source/section-6#eq-6.7)) is $G/D^{2}$. Recovering it requires repeated preparations and informationally complete measurements on $L$.

In the calibrated family a measurement with effects $F_{x}$ followed by distinct Bell corrections exposes the entries $G_{ij}(F_{x})_{ji}/D$ of the subnormalized conditional $L$ matrices. An off-diagonal entry is identifiable uniformly over admissible $G$ exactly when some effect has a nonzero entry there. For necessity, perturb $I$ by a small Hermitian matrix supported on an unobserved pair. At boundary data positivity can determine further entries, as when two Gram overlaps of modulus one force a third.

With an unknown decoder, any admissible extension of ([6.5](/research/sounding-the-source/section-6#eq-6.5)) can use the pure $J$ encoder. Indeed it gives a purification of $\rho_{L}=I/D$, so the construction in Lemma [6.1](/research/sounding-the-source/section-6#lemma-6.1) applies. In particular the decoder can absorb the dephasing.

Even the two fixed probability tables can miss a recoverable input. For $z=(-1,1,1,1)^{\mathsf{T}}$ take $G=zz^{*}$. The private channel differs from the reversible one by a diagonal unitary. Yet every Walsh coefficient $\sum_{i}h_{xi}z_{i}$ has modulus two. Thus all sixteen joint $X$ cells equal $1/16$, just as for $G=I$. Reversing the first sign on $L$ before the Walsh test gives $p_{X}=1$ in the first device and $1/4$ in the second.

**Theorem 6.3 (Exact sector cost).**

For the full process ([6.5](/research/sounding-the-source/section-6#eq-6.5)), ([6.7](/research/sounding-the-source/section-6#eq-6.7)) the least total dimension at width at most $q$, with no calibration of the decoder, is

$$
N_{\min}(q)=\min\Biggl\{ \sum_{a}|\operatorname{supp}G_{a}|:\ G=\sum_{a}G_{a},\quad G_{a}\ge0,\quad |\operatorname{supp}G_{a}|\le q\Biggr\} .
$$

Support here means the indices of positive diagonal entries. The minimum of the empty set is infinity.

*Proof.*

Using the actual sectors in ([6.6](/research/sounding-the-source/section-6#eq-6.6)), set $G_{a}=D\sum_{x}H_{x}\langle x|_{Y}T_{X}^{a}|x\rangle_{Y}H_{x}$. These matrices are positive. Their diagonals are $Dw_{aj}$ by the $L$ marginal, and their sum is $G$ by ([6.7](/research/sounding-the-source/section-6#eq-6.7)). Hence $\sum_{a}|\operatorname{supp}G_{a}|=\sum_{a}|J_{a}|\le N$. Conversely use ([6.7](/research/sounding-the-source/section-6#eq-6.7)) with $G_{a}$ in each sector and replace the weight $1/D$ of label $j$ in ([6.5](/research/sounding-the-source/section-6#eq-6.5)) by $(G_{a})_{jj}/D$. Summing signs over $x$ eliminates unequal indices. Each $Y$ Bell state has $S$ marginal $I/d$, so ([6.2](/research/sounding-the-source/section-6#eq-6.2)) and ([6.6](/research/sounding-the-source/section-6#eq-6.6)) hold. Purification attains the stated cost.

□

At $N=D$ there is a simple rule for *any* extra commands. Join $i,j$ if some table has a nonzero $ij$ block on $L$. The least width at this cost equals the size of the largest connected component. Each label occurs just once, so an edge forces a shared sector. Conversely, compress the tables to the components. The pieces sum to the original tables and satisfy ([6.2](/research/sounding-the-source/section-6#eq-6.2)). The rule can fail with extra classical storage, as the next calculation shows.

**Corollary 6.4.**

Write $G(v)=(1-v)I+vJ$ for $0\le v\le1$. At $v=0$ the cost is four at every width. For positive $v$ the finite minima are

| $q$ | *range of* $v$ | $N_{\min}(q)$ |
| --- | --- | --- |
| 2 | $(0,1/3]$ | 12 |
| 3 | $(0,1/\sqrt{5}]$ | 8 |
| 3 | $(1/\sqrt{5},1/2]$ | 9 |
| 3 | $(1/2,2/3]$ | 12 |
| $\ge4$ | $(0,1]$ | 4 |

All omitted cases for $v>0$ are impossible.

*Proof.*

For each positive block, $\mathbf{1}^{*}G_{a}\mathbf{1}\le|\operatorname{supp}G_{a}|\operatorname{tr}G_{a}$. Summation gives $1+3v\le q$. For $q\le D$ attain equality by placing an all-ones block on each $q$-subset, divided by the number of subsets through a label. Attenuating the off-diagonal entries gives all smaller nonnegative $v$. For $v>0$ every pair must be covered, so width two requires all six pairs. At width four one full block suffices.

At width three merge repeated supports and absorb contained ones. With zero or one triple, covering the six edges costs at least twelve or nine, respectively. Two distinct triples cover five edges. Thus the only cost-eight cover up to permutation is $123,124,34$. Average a feasible decomposition over swaps of $1,2$, swaps of $3,4$, and complex conjugation. Each triple has diagonals $1/2$ and off-diagonal $v/2$ on the shared indices, with last diagonal $x$ and both remaining links $v$. The pair has diagonal $1-x$ and link $v$. Testing positivity on the constant and difference directions of the shared block and on the pair gives exactly

$$
4v^{2}/(1+v)\le x\le1-v.
$$

This interval is nonempty precisely through $1/\sqrt{5}$.

To test feasibility with at most three distinct triples, extend the list to three and absorb every smaller support into one of them. Any three distinct triples cover all pairs and have one common center. Average over permutations of the three leaves and complex conjugation. Each triple has center diagonal $1/3$, leaf diagonals $1/2$, leaf link $v$ and center links $v/2$. Positivity is equivalent to $v\le1/2$ and $(1/2+v)/3\ge v^{2}/2$. The latter holds throughout $[0,1/2]$. Above $1/2$ all four triples are necessary, and the subset construction suffices through $2/3$.

□

### 6.4 Memory bounds from two scores

Trust the two mutually unbiased measurements on $L$ [[23](/research/sounding-the-source/references#ref-23)]. Choose the setting independently of the prepared state, only after the cut. With the independent replacement pair, the future apparatus induces POVMs $E_{j},F_{x}$ on $M$. Count every trial. If a failure counts as a miss, completing it by a guess can only increase the scores. The upper bounds below still apply. In a random access code [[24](/research/sounding-the-source/references#ref-24)] a sender receives classical symbols. Here the two variables to be guessed are outcomes of alternative measurements on one retained system.

**Proposition 6.5.**

Suppose $\sigma_{LM}$ has Schmidt number at most $q$, that is, it is a mixture of pure states of Schmidt rank at most $q$. Then for $\alpha,\beta\ge0$,

$$
\alpha p_{Z}+\beta p_{X}\le\dfrac{\alpha+\beta+\sqrt{(\alpha-\beta)^{2}+4\alpha\beta\min(q/D,1)}}{2}.\tag{6.9}
$$

In particular $p_{Z}=1$ implies $p_{X}\le q/D$. The premise holds for every hybrid memory of width at most $q$.

*Proof.*

For each pure component compress the receiver effects to its Schmidt support of dimension $r\le q$. The success effects are positive contractions

$$
A_{Z}=\sum_{j}|j\rangle\langle j|\otimes E_{j},\qquad A_{X}=\sum_{x}|\widetilde{x}\rangle\langle\widetilde{x}|\otimes F_{x}.
$$

Mutual unbiasedness and completeness of the two POVMs give

$$
\|\sqrt{A_{Z}}\sqrt{A_{X}}\|_{\mathrm{F}}^{2}=\operatorname{tr}(A_{Z}A_{X})=D^{-1}\sum_{j,x}\operatorname{tr}(E_{j}F_{x})=r/D.
$$

Thus $\|\sqrt{A_{Z}}\sqrt{A_{X}}\|\le\sqrt{r/D}$. Form the block row $V=[\sqrt{\alpha A_{Z}},\sqrt{\beta A_{X}}]$. The norm of $VV^{*}$ equals that of $V^{*}V$. On a pair of vectors the latter quadratic form is bounded by the form on their norms with diagonal $\alpha,\beta$ and off-diagonal $\sqrt{\alpha\beta r/D}$. The larger eigenvalue of this two-by-two matrix gives ([6.9](/research/sounding-the-source/section-6#eq-6.9)) after averaging, since $r\le\min(q,D)$. For the endpoint $p_{Z}=1$ set $\beta=1$, subtract $\alpha$ and let it tend to infinity. Decomposing each classical sector into pure states proves the last assertion.

□

**Theorem 6.6 (Logical register recovery).**

A single isometry on the memory, with clean ancillas allowed, extracts a $D$-level register $K$ for which

$$
\langle\Phi_{D}|\sigma_{LK}|\Phi_{D}\rangle\ \ge\ \max\biggl\{ 0,1-\Bigl( \sqrt{2(1-p_{Z})}+\sqrt{1-p_{X}}\Bigr) ^{2}\biggr\} .\tag{6.10}
$$

The Bell vector uses the specified label basis of $L$. At perfect scores the extracted encoder is ([6.3](/research/sounding-the-source/section-6#eq-6.3)) with identical environment vectors, up to an input-independent extra state.

*Proof.*

Purify the state as $\sum_{j}|j\rangle_{L}|v_{j}\rangle$ and leave the purifier untouched. Copy the first guess coherently by the isometry $|v\rangle\mapsto\sum_{j}|j\rangle_{K}\sqrt{E_{j}}|v\rangle$. Its output has overlap $\sum_{j}\langle v_{j}|\sqrt{E_{j}}|v_{j}\rangle\ge p_{Z}$ with the ideal vector $\sum_{j}|j\rangle_{L}|j\rangle_{K}|v_{j}\rangle$, since $\sqrt{E_{j}}\ge E_{j}$. The norm distance is therefore at most $\sqrt{2(1-p_{Z})}$. On both vectors apply the second isometry $|v\rangle\mapsto\sum_{x}|x\rangle\sqrt{F_{x}}|v\rangle$ to the original memory. Controlled by $x$, multiply $|j\rangle_{K}$ by $h_{xj}$. For the ideal vector the squared norm of the projection onto $\Phi_{D}$ on $LK$ is

$$
\sum_{x}\left\Vert D^{-1/2}\sum_{j}h_{xj}\sqrt{F_{x}}|v_{j}\rangle\right\Vert ^{2}=p_{X}.
$$

The orthogonal complement therefore has norm $\sqrt{1-p_{X}}$ on this vector. On the actual vector the norm increases by at most $\sqrt{2(1-p_{Z})}$, proving ([6.10](/research/sounding-the-source/section-6#eq-6.10)). At perfect scores the $LK$ pair is pure and factors from the rest. With the trusted $RA$ preparation and physical output $C$, the joint state after tracing out the purifier is the normalized Choi state of the extracted encoder. Expanding $\Phi_{D}$ in the $L$ Bell labels gives ([6.3](/research/sounding-the-source/section-6#eq-6.3)) on every input matrix unit, tensored with the same extra state.

□

The use of complementary guesses to recover entanglement goes back to [[31](/research/sounding-the-source/references#ref-31)]. Here both POVMs act on the original receiver alone. The copied label enters the phase correction coherently. As in isometric self-testing [[56](/research/sounding-the-source/references#ref-56)], the assertion concerns the occupied part of the realization. At perfect scores each conditional support is a label or Walsh ray tensored with the support of the extra state. The transported matching effect fixes its own conditional support and annihilates the others. This determines both sharp tests on the occupied space.

The extraction depends on the actual POVMs. The interface need not grant the laboratory coherent access to either of them. With noise, ([6.10](/research/sounding-the-source/section-6#eq-6.10)) bounds an overlap for the tested state. A bound for arbitrary histories of the device would require further assumptions.

### 6.5 Sharp scores and single-use discrimination

Define the distance between two processes as the supremum, over allowed single-use strategies, of the total variation distance between the resulting transcript laws. In particular a strategy may perform any joint measurement of $L,Y$ after the break. Write $\Delta_{q}(v)$ for the least distance from the target ([6.5](/research/sounding-the-source/section-6#eq-6.5)), ([6.7](/research/sounding-the-source/section-6#eq-6.7)) with $G(v)$ to a process of width at most $q$. The rival may refit *both* commands.

**Theorem 6.7 (Sharp balanced scores and distances).**

With arbitrary finite classical assistance, the following bounds are attained.

| $q$ | 1 | 2 | 3 | $\ge4$ |
| --- | --- | --- | --- | --- |
| $\max m$ | $3/4$ | $(2+\sqrt{2})/4$ | $11/12$ | 1 |
| $\Delta_{q}(1)$ | $1/4$ | $(2-\sqrt{2})/4$ | $1/12$ | 0 |

The score bounds also hold at Schmidt number at most $q$. For $q=1,2$ put $s=(1+3v)/4$, $c=\sqrt{q/D}$ and $\phi=\arccos c$. If $s\le q/D$, then $\Delta_{q}(v)=0$. Otherwise

$$
\Delta_{q}(v)=\sin^{2}\theta,\qquad \theta=\tfrac{1}{2}\biggl( \phi-\arcsin\dfrac{1-s}{\sin\phi}\biggr) .\tag{6.11}
$$

*Proof.*

*Separating strategies.* The balanced score bounds follow from ([6.9](/research/sounding-the-source/section-6#eq-6.9)) at widths one and two, from Lemma [A.1](/research/sounding-the-source/appendix-a#lemma-A.1) in Appendix [A](/research/sounding-the-source/appendix-a) at width three, and from normalization thereafter. The ideal target always matches. Thus the match event with equally likely settings gives a lower bound on $\Delta_{q}(1)$ of one minus the corresponding score bound.

For $q=1,2$ the zero case follows from Corollary [6.4](/research/sounding-the-source/section-6#corollary-6.4). Otherwise $0<\theta\le\phi/2$. Put

$$
a=\cos^{2}\theta,\quad b=\cos^{2}(\phi-\theta),\quad \lambda=\dfrac{\sin(2(\phi-\theta))}{\sin(2\theta)+\sin(2(\phi-\theta))}.
$$

Since $a-b=\sin\phi\sin(\phi-2\theta)=1-s$, the two deficits $1-a$ and $s-b$ both equal $\sin^{2}\theta$. Choose $Z$ with probability $\lambda$ and $X$ otherwise. Accept on a match. The bound ([6.9](/research/sounding-the-source/section-6#eq-6.9)) at weights $\lambda,1-\lambda$ is $\lambda a+(1-\lambda)b$. To see this, take two real rays at angle $\phi$. The weighted sum of their projections has top eigenvalue given by the right side of ([6.9](/research/sounding-the-source/section-6#eq-6.9)). By the formula for $\lambda$, its quadratic form on the unit circle has derivative zero at angle $\theta$ from the first ray towards the second. This eigenvector has positive coordinates in the basis of the first ray and the perpendicular towards the second. It therefore gives the larger eigenvalue, since the off-diagonal entry is positive. The target acceptance probability $\lambda+(1-\lambda)s$ exceeds the bound by $\sin^{2}\theta$.

*Attaining states.* For $q=1,2$ take the labels supported on the last $\log_{2}q$ bits, using only the zero string for $q=1$. In a $q$-level register use the computational and order-$q$ Walsh bases with these labels. Assign the other labels zero effects. Define

$$
u=q^{-1/2}\sum_{j\text{ in list}}|j\rangle_{L}|j\rangle_{M},\qquad z=q^{-1/2}\sum_{x\text{ in list}}|\widetilde{x}\rangle_{L}|\widetilde{x}\rangle_{M}.
$$

On these lists the $L$ overlaps are $c$ times the receiver overlaps. Thus the two match projections send $z$ to $cu$ and $u$ to $cz$, respectively, and $\langle u,z\rangle=c$. The unit vector

$$
\dfrac{\sin(\phi-\theta)u+\sin\theta z}{\sin\phi}
$$

has scores $a,b$. At $v=1$ these are equal. For width three at $v=1$ use the state in Lemma [A.1](/research/sounding-the-source/appendix-a#lemma-A.1). At width four the ideal device itself is available.

*Turning a state into a process.* Randomize each of these states uniformly over the finite group on $L$ generated by label translations, diagonal Walsh signs and invertible linear permutations of the two-bit strings, ignoring scalar phases. Store the group element in a classical flag. In each basis relabel the receiver guesses by the induced permutation. This preserves both scores. The signs and translations give average $L$ state $I/D$, hence $R$ marginal $I/d$. The flagged ensemble therefore defines an encoder by the Choi construction. On guessing $j$, apply $U_{j}^{\dagger}$ to $B$.

For a fixed $Z$ guess, invariance under signs removes all off-diagonal entries of the conditional $L$ state. Translations give uniform guesses and the stabilizer of a guess acts transitively on the other labels. In the $X$ basis translations supply the signs, signs act as translations and linear permutations act by inverse transpose. Thus each Choi matrix is diagonal in the corresponding $L$ basis and the original $Y$ basis, with entries

$$
\dfrac{1}{D}\biggl[ p\mathbf{1}_{\{j=k\}}+\dfrac{1-p}{D-1}\mathbf{1}_{\{j\neq k\}}\biggr] \quad (L=k,\ Y=j),\tag{6.12}
$$

where $p$ is the corresponding score. Equations ([6.5](/research/sounding-the-source/section-6#eq-6.5)) and ([6.7](/research/sounding-the-source/section-6#eq-6.7)) have exactly this form at $p=1,s$, respectively.

*Uniformity against adaptive strategies.* To compare the two laws, realize both with the same $J$ encoder and the sharp memory measurement for the chosen setting. Given its label $k$, substitute $j=k$ with probability $p$ and each $j\neq k$ with probability $(1-p)/(D-1)$, then apply the correction for $j$. This gives precisely ([6.12](/research/sounding-the-source/section-6#eq-6.12)), including the factor $1/D$ from the label distribution in the break experiment. Equality of the Choi matrices preserves all transcript laws.

Even with adaptive choices, the two realizations agree up to the choice of setting, the sharp label and the remaining conditional state. At each such label couple the two substitutions by matching their common probability mass. The disagreement probability is the absolute difference between the two scores for that setting. It equals the asserted distance in either setting. On agreement all subsequent operations coincide. This proves the upper bound. The flagged ensemble supplies the required width. The common realization with the $J$ encoder serves only to compare the laws.

□

### 6.6 Two, four and sixteen classical messages

**Theorem 6.8.**

Fix $0<v\le1$. Among processes with classical memory the one nearest to the target is unique. Its least number of messages depends on what must be reproduced. The two scores require two messages, the two same-basis joint probability tables require four, and the full process requires sixteen. At $v=1$ two messages are necessary and sufficient even if only the optimal mean $3/4$ is prescribed. The original command $Z$ on its own requires four.

*Proof.*

*Equality in the score bound.* For any nearest process, each deficit $1-p_{Z},s-p_{X}$ is at most $\Delta_{1}(v)$, by the corresponding match test. Their average with weights $\lambda,1-\lambda$ is at least $\Delta_{1}(v)$ by the separating strategy in Theorem [6.7](/research/sounding-the-source/section-6#theorem-6.7). Both weights are positive. Hence both deficits equal $\Delta_{1}(v)$ and equality holds in ([6.9](/research/sounding-the-source/section-6#eq-6.9)).

Conditional on a classical message, the two stations have a product state in the break experiment. Split the two guess distributions of the receiver into deterministic pairs $(j,x)$, for instance with their product weights. This step only decomposes the two marginal laws. The conditional $L$ state stays the same for all pairs arising from a given message. Thus for each pair of positive weight it must attain the largest eigenvalue of $\lambda|j\rangle\langle j|+(1-\lambda)|\widetilde{x}\rangle\langle\widetilde{x}|$ on the conditional $L$ state. The top eigenspace is the ray

$$
\psi_{jx}=A|j\rangle+Bh_{xj}|\widetilde{x}\rangle,\qquad A=\dfrac{\sin(\phi-\theta)}{\sin\phi},\qquad B=\dfrac{\sin\theta}{\sin\phi},
$$

with $q=1$ and $c=1/2$. Both coefficients are positive. The amplitude at $j$ in the first basis has modulus $A+Bc$, against $Bc$ elsewhere. In the other basis the moduli are $B+Ac$ at $x$ and $Ac$ elsewhere. The ray therefore determines both guesses. Each actual message specifies one pair with certainty. Its conditional $Y$ states are the two pure Bell labels, since each gives a deterministic outcome for a rank-one measurement. Write $r_{jx}$ for the aggregate probabilities of these pairs.

*The full process.* In each mode the trace distance between the two Choi states is at most $\Delta_{1}(v)$, since any joint terminal measurement is allowed. The match projector attains that distance. By spectral decomposition, a maximizing projector for a traceless Hermitian difference contains its positive support and annihilates its negative support. Thus the difference has no entries between the match and mismatch spaces. The target is already diagonal there. In the $Y=j$ block of the rival’s $Z$ matrix, the $L$ entries linking $j$ to $k\neq j$ must therefore vanish. Dividing by $(A+Bc)Bc$ gives

$$
\sum_{x}r_{jx}h_{xj}h_{xk}=0\qquad (k\neq j).
$$

Every nonconstant Walsh coefficient of row $j$ vanishes. Applying the same argument to $X$ gives constant columns. Hence $r_{jx}=1/16$. The sixteen pairs, their weights and their conditional states determine both Choi matrices. Conversely the sixteen equally weighted rays average to $I/D$ by Walsh orthogonality. With the indicated corrections they give ([6.12](/research/sounding-the-source/section-6#eq-6.12)), so sixteen messages suffice. Proposition [6.2](/research/sounding-the-source/section-6#proposition-6.2) gives the cost of $Z$ alone.

*The scores.* Prescribing just the two scores still forces the same rays by equality in the weighted bound. At $v=1$ the supporting weights are both $1/2$, so even the mean suffices. Write a ray as $(I\otimes K)|\Phi_{2}\rangle$. With a single message the reference marginal would require $K^{*}K=I$. Yet

$$
K=U_{j}(AI+BT),\qquad T=h_{xj}U_{j}^{*}\sum_{k}h_{xk}U_{k}/2
$$

satisfies $|\det K|=A^{2}+AB=1-B^{2}<1$. Indeed $T$ has trace one by Pauli orthogonality and rank one by the factorization of the sum into $(I\pm X)(I\pm Z)$. For a realization with two messages, keep $j=00$ and take $x=00,11$ with equal weights. The matrices

$$
\begin{pmatrix} A+B & 0 \\ B & A \end{pmatrix},\qquad \begin{pmatrix} A & -B \\ 0 & A+B \end{pmatrix}
$$

give $I$ on averaging $K^{*}K$. This is exactly the marginal condition for a flagged channel. The two rays give the same success probabilities in each setting.

*The joint probability tables.* Each setting has uniform guesses. Since each message fixes its guesses, four are necessary. Take $x=T_{0}j$ over the binary field, with $T_{0}=(\begin{smallmatrix}1 & 1 \\ 0 & 1\end{smallmatrix})$, and assign weight $1/4$ to each $j$. The four rays are orthogonal. For distinct $j,k$ the cross terms cancel because $(j-k)\cdot T_{0}(j-k)=1$ modulo two. Thus even the full $L$ marginal is correct. On each ray every wrong label has squared amplitude $B^{2}/4$ in the first basis and $A^{2}/4$ in the second. This gives both joint tables. The preceding uniqueness argument shows that a test of the full process can still distinguish this realization from the optimum.

□

Can a finite tolerance still force sixteen messages? Add trials with the $Z$ decoder in which the earlier station measures $X$ on $L$. Keep this extra choice hidden from the decoder. Write $C_{jx}$ for the probability of $Y=j,L=x$ on these trials and put $P_{j}=\sum_{x}C_{jx}$.

**Corollary 6.9.**

Suppose a common classical-memory model gives a guess on every trial and $m\ge3/4-\epsilon$ with $\epsilon\ge0$. If for every $j,x$

$$
C_{jx}-P_{j}/12>8\epsilon+\sqrt{2\epsilon P_{j}},
$$

at least sixteen messages are occupied.

*Proof.*

Split the guess distributions as above. Write $w_{ajx}$ for the joint weights of message $a$ and pair $(j,x)$, and $\rho_{a}$ for the conditional state on $L$. The score operator with equal weights for a pair has spectrum $3/4,1/4,0,0$ and top ray $\psi_{jx}=(|j\rangle+h_{xj}|\widetilde{x}\rangle)/\sqrt{3}$. The gap gives $\sum w_{ajx}(1-\langle\psi_{jx}|\rho_{a}|\psi_{jx}\rangle)\le2\epsilon$. Assign each actual message to a ray of greatest overlap with $\rho_{a}$, breaking ties arbitrarily. Distinct rays have inner product of modulus at most $2/3$ by expansion, so the sum of their projectors has norm at most $5/3$. For any pair other than the one assigned to $a$, the overlap probability is at most half this bound. Such terms in the sum consequently have total weight at most $12\epsilon$.

Replace $\rho_{a}$ in each term by the ray for its pair. Since the decoder cannot see the extra choice, row $j$ has weight $P_{j}=\sum_{a,x}w_{ajx}$. Any cell in that row changes by at most $\sqrt{2\epsilon P_{j}}$ by weighted Cauchy–Schwarz and the trace-distance bound to a pure state. The latter follows by diagonalizing the difference for two pure states and averaging a pure decomposition using concavity of the square root. The new cell is $P_{j}/12+(2/3)\sum_{a}w_{ajx}$ by the Walsh probabilities on the rays. If no message were assigned to $(j,x)$, the last sum would be at most $12\epsilon$, contradicting the strict inequality.

□

This criterion concerns the true probabilities. An inference from data requires simultaneous confidence bounds and a check that the classical model is compatible with the observations.

### 6.7 A test using separated stations

With both measurements on $L$ untrusted, two independent labels shared in advance suffice to imitate perfect matching. A larger measurement menu permits a different test. After the break, isolate the stations $L$ and $Y$, with the decoder at $Y$. Each station chooses its setting independently of the other station and of the shared past. Neither receives the other’s current setting or outcome.

**Proposition 6.10.**

Assume the family satisfies ([6.1](/research/sounding-the-source/section-6#eq-6.1)) and contains the exact reference command ([6.5](/research/sounding-the-source/section-6#eq-6.5)). It admits a classical memory if and only if all its tables are block diagonal in the $L$ labels. Equivalently, no CHSH value exceeds two in the following tests. The first setting at $Y$ reads a sign of the $Z$ label. The second uses any command and binary $Y$ observable. The station at $L$ can choose any two binary measurements.

*Proof.*

For block diagonal tables, sample $j$ uniformly, apply $U_{j}$ and use the channel with normalized Choi matrix $D\langle j|_{L}T_{b}|j\rangle_{L}$ for the chosen command. Its marginal is correct by ([6.1](/research/sounding-the-source/section-6#eq-6.1)). Conversely every classical memory gives a mixture of product responses at the break. For deterministic signs the expression $(A_{0}+A_{1})B_{0}+(A_{0}-A_{1})B_{1}$ equals $\pm2$, which proves the CHSH bound by averaging.

Suppose $T_{ij}^{b}=\langle i|_{L}T_{b}|j\rangle_{L}\neq0$ for $i\neq j$. Choose a Hermitian sign $B_{1}$ on $Y$ with $t=\operatorname{tr}(B_{1}T_{ij}^{b})\neq0$. It suffices to take the sign of a nonzero Hermitian real or imaginary part, assigning $+1$ to its kernel. Let $Z_{0}$ be a diagonal sign taking opposite values at $i,j$, and $B_{0}$ the same sign on the reference labels at $Y$. On the range of $P=|i\rangle\langle i|+|j\rangle\langle j|$ choose an off-diagonal Pauli matrix $F$, extended by zero elsewhere. Choose its phase so that $F\otimes B_{1}$ has expectation $2|t|$ in $T_{b}$. The two observables

$$
A_{0,1}=(I-P)Z_{0}+\cos\gamma PZ_{0}\ \pm\sin\gamma F
$$

square to identity by anticommutation on $P$. With $w=2/D$ the CHSH value is $2(1-w+w\cos\gamma+2|t|\sin\gamma)$. Its maximum $2(1-w+\sqrt{w^{2}+4|t|^{2}})$ exceeds two. No trial is removed.

□

The reference command predicts every label of a rank-one measurement. A coarser reference could leave a quantum degree of freedom within a single cell. In that case block diagonality alone would give no classical realization of the responses within the cell.
