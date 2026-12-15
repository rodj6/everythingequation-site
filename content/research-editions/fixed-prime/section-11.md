<!-- Source PDF page 47 -->

## 11 Ordinary caps, residue lines and Gaussian measurements

This section gives concrete comparisons with ordinary lattice pairs. The finite optimization, the marked-line argument and the degree experiments come from the research note [5]. We include their proofs in our notation. They serve two purposes here. The finite estimates identify a polygon even when the maximizing expression varies with the index. The Gaussian measurements test whether the resulting geometry retains information beyond ordinary scalar sizes.

## 11.1 An estimate uniform in the competing subspace

For a rational plane T ⊆ Q^{n} of dimension r let T[W]=BW^{r} for any basis matrix B of T . The image is independent of the basis. For a full lattice Γ=BZ^{r} in T , let C be any rational left inverse of B. Write w_{j}(s) =min(1,max(0,s−j+1)). The finite degree is measured in coordinates on T[W] with real size taken in the ambient coordinates.

Lemma 11.1 (Ordinary finite comparison, [5, Theorem A]). Let r>0. Choose a basis of Γ with increasing lengths ℓ_{j} (ties allowed) and ∏_{j}ℓ_{j}≤D_{r} covol Γ, where D_{r}=(2/√3)^{r(r−1)/2}. Put L(s) =−∑_{j}w_{j}(s) logℓ_{j}. Then, uniformly on 0≤s≤r,

```text
−log2−2f(n+r)≤ sup^{(}d(Y)+a_{0}(C,Y)^{)}−L(s)≤rlogD_{r}+2rf(n+1). (11.1)
^{Y⊆T[W}µY^{]}=^{generated}s
```

Proof. Projection along a shortest primitive vector of length l gives a quotient lattice whose shortest length is at least √3l/2. Indeed one lifts with longitudinal error at most l/2. Induction, using the factor l in the covolume, gives the stated basis bound as in [12, Lemma 2.3]. A unimodular change of basis multiplies C on T by an integral automorphism of zero finite loss. By (9.2) this leaves a_{0}(C,Y ) unchanged. Use the reduced basis as B, and C= (B^{t}B)^{−1}B^{t}. Each row c_{j} has norm at most D_{r}/ℓ_{j}, by bounding the complementary volume by the product of the other lengths.

Put Y_{r}=Y, Y_{j−1}=Y_{j}∩kerc_{j}, m_{j}=µ(c_{j}Y_{j}) in descending order. Thus Y_{0}=0, 0≤m_{j}≤1, ∑m_{j}=s. With π_{j} the coordinate projection, (9.2) gives

```text
a_{0}(c_{j},Y_{j})+a_{0}(C,Y_{j−1})=a_{0}(C,Y_{j})+Λ(π_{j},CY_{j}).
```

<!-- Source PDF page 48 -->

Only the last term is dropped using its sign. The rational matrix estimate for c_{j}, with d(c_{j}Y_{j}) ≤0, now gives on summation

```text
d(Y)+a_{0}(C,Y)≤−∑m_{j}logℓ_{j}+rlogD_{r}+2rf(n+1).
j
```

Filling the first slots maximizes the displayed sum with the minus sign. More precisely the difference from this optimum in the linear part is

```text
∑log(ℓ_{j+1}/ℓ_{j})^{(}min(s,j)−µ(Y ∩B_{≤j}[W])^{)}, (11.2)
j<r
```

by partial summation. Here B_{≤j}[W] is the span of the first j columns on full components.

For the other direction take X=^{⊕}U_{j} with the first ⌊s⌋ slots full, at most one further generating step of the required fractional mass and the others zero. A single nondegenerate Gaussian path has every intermediate mass. Thus d(X) ≥−log2. With Y =BX the objective equals d(X) +b_{0}(B,X) by CB=1. Divide the columns of B by positive rational q_{j}≥ℓ_{j} tending to ℓ_{j}. The diagonal rescaling preserves X and contributes −∑w_{j}(s) logq_{j} to b_{0}. The remaining matrix has entries of size at most one. Apply (9.3) in its rational form and pass to the limit.

Theorem 11.2 (Recovery of the ordinary polygon). Let M= (M_{A},M_{O}) be a pair of free lattices of rankr in one K-space. Let B∈ GL_{r}(K) have columns an A-basis in O-coordinates, and take the corresponding pair X on full components. If b_{1}≥···≥b_{r} are the caps of [12, Lemma 2.3], then

```text
∑r ∑r
C_{X}(s)= b_{j}w_{j}(s), P_{X}(t)= (b_{j}−t)_{+}. (11.3)
j=1 j=1
```

The finite supremum in (11.1) for B_{i}Z^{r}, divided by H_{i}, tends uniformly along 𝒰 to C_{X}. At a strict gap b_{j}>b_{j+1}, any trials of mass j with o_{𝒰}(H_{i}) loss from the finite supremum approach the prefix in dimension distance. These assertions hold for any choices of the degrees d_{i}.

Proof. The rank zero case is immediate. For r > 0 the finite trial of (9.8) in target coordinates Y has value exactly d(Y ) +a_{0}(B_{i}^{−1},Y ), by the graph parametrization and (9.2). Indeed the two projections of the parametrized graph are the identity and the indicated inverse in the reverse orientation. The cost of the parametrization cancels in the index.

The entries of B_{i},B_{i}^{−1} have size at most exp(O(H_{i})). The inverse bounds every nonzero length below by exp(−O(H_{i})). The product bound gives an exponential upper bound as well. Both unimodular changes between the reduced and initial bases have entries of that size by multiplication and cofactors, so give changes over A. Dividing each reduced column by its largest absolute coordinate gives a matrix over O whose determinant has normalized log zero. This is an O-basis. In the reduced A-basis membership in M_{O} therefore reads λ(x_{j}) ≤b_{j}, with b_{j}=−lim_{𝒰}H_{i}^{−1}logℓ_{j,i}. The uniformity now follows from (11.1) and the finite number of slots. Lemma 10.1 takes the supremum after subtracting ts, yielding the second formula. Its concave transform returns the first, also at the endpoints by filling all or none of the slots. Finally (11.2) at mass j bounds half of the distance µY+µF−2µ(Y∩F ) to the prefix F , multiplied by the positive log gap. This proves the stability assertion.

In particular, C_{X}(r) =degM. For r>0 we have 2(C_{X}(r) −C_{X}(r−1/2))=b_{r}. The slopes classify the ordinary unmarked pair, by splitting and the classification of lines in [12, §2]. In general the total degree alone does less. For instance the lists (a,−a) and (0,0) have equal sum but differ at mass 3/2 when a>0.

## 11.2 One marked line at each retained prime

We spell out the specialization of [5, Theorem B]. For a finite list f_{1},...,f_{n}∈K^{×}, let T⊆K^{n} be the space of values (Df_{j}/f_{j})_{j} as D ranges over all k-derivations of K. Choose rational representative planes T_{i}, of the same rankr on a large set, and L_{i}=T_{i}∩ Z^{n}. A visit at p means that the column of orders of the f_{j,i} is nonzero. Retain the visit when its reduction u_{ip} is nonzero and belongs to L_{i}modp. Write ℓ_{ip} for the line through u_{ip}, P_{i} for the product of the retained primes. At retained primes enlarge L_{i} to allow the pole p^{−1}ℓ_{ip}. Precisely, let Γ_{i}⊆T_{i} consist of the vectors integral at all other primes and satisfying

```text
pv∈L_{i}⊗Z_{p}, pvmodp∈ℓ_{ip} (p|P_{i}).
```

<!-- Source PDF page 49 -->

Let ρ_{p} be the residue comparison of the measured object, W_{p} its residue carrier, and µ_{p} its residue dimension. For the Euler pair M of [12, §6.1] set C_{M} equal to the ordinary polygon in (11.3).

Proposition 11.3 (Residue formula and separation). For 0≤s≤r we have

```text
⎛ ⎞
C_{M}(s)=lim_{𝒰} (1)/(H_{i}) sup^{⎝}d_{i}(Y)+∑(logp)µ_{p}^{(}ρ_{p}Y ∩ℓ_{ip}[W_{p}]^{)⎠}. (11.4)
^{Y⊆Ti[W}µi^{i}Y^{]}=^{generated}s^{p|Pi}
```

The separation property (R) of [12], that the integral nonexpanding relative derivations separate the relative differentials, is equivalent to C_{M} (r−1/2)≤C_{M} (r) for every such list of positive rank.

Proof. For r=0 the sole trial is zero and the formula is immediate. Assume r>0. By [12, Lemma 6.3] the order column divided by its positive gcd lifts into the tangent lattice modulo p outside a set of total weight o_{𝒰}(H_{i}). Primes dividing a nonzero order at their own visit have total log weight at most ∑_{p≤m}logp+O(H_{i}/m), since the sum of absolute orders weighted by logp is O(H_{i}). First take the normalized limit and then let m grow. Thus the discarded visits have negligible weight. Each retained enlargement has index p and the Chinese remainder theorem realizes all line digits by one coefficient modulo P_{i}. These are exactly the principal parts of the Euler pair modulo A^{n}. Clearing the omitted squarefree poles and negligible denominators costs o_{𝒰}(H_{i}). Conversely one may choose the common coefficient between 0 and P_{i}. The norm lattice is T∩O^{n}.

For clarity the lattice basis argument also works in this rectangular presentation. Clearing the initial rational plane basis gives r independent integral columns of exp(O(H_{i})) size, bounding the covolume of L_{i} from above. From L_{i}⊆Γ_{i}⊆P_{i}^{−1}L_{i} and logP_{i}=O(H_{i}) we get the lower length bound and the upper bound on reduced lengths. The reduced columns have denominators dividing P_{i}. A nonzero maximal minor and Cramer’s rule bound the heights of coordinates. After the individual column normalizations used in Theorem 11.2, a maximal absolute minor gives a left inverse over O, by the exterior norm bound. This proves that Γ_{i} gives the stated caps.

Suppress i. Let t have rows a basis of the integral row lattice annihilating ℓ_{p} modulo p for each retained prime. Its absolute determinant is P by the Chinese remainder theorem. At p|P the reduction has kernel precisely ℓ_{p}. Locally the inverse image of the integral lattice has just the specified single pole, so Γ=T∩t^{−1}Z^{n}. For a basis B of Γ, tB is a basis of tT∩ Z^{n}, hence admits an integral left inverse. Thus for Y ⊆T[W], Λ(t,Y ) =a_{0}(C,Y ) with CB=1, by composition and vanishing of the loss of tB. The residue kernel has dimension exactly the intersection in (11.4). Since t is injective over Q, rank preservation and [13, Definition 2.16(v)] bound this dimension by the corresponding local loss. This proves the upper bound using Lemma 11.1.

For the lower trial BX of that lemma, choose a basis F of L adapted to the rational prefixes of B, then a saturated basis Q of tT∩Z^{n} adapted to the prefixes of tF . Both choices exist by successive primitive extensions. Since the slots of X are nested, rational invertible upper triangular changes preserve X, so BX=FX. Write tF=QR with R integral upper triangular. The quotient of the saturation by tL injects into Z^{n}/tZ^{n}, since L was saturated. Hence |detR| is squarefree. The finite cost of t on FX is the cost of R on X. On upper triangular automorphisms of these slots the rational cost is a character by (9.2). Each elementary shear is conjugate to its square by a diagonal matrix, so contributes zero. Consequently the integral cost equals ∑_{j}µ(U_{j}) log|R_{jj}|. For a prime dividing detR precisely one diagonal entry vanishes modulo p, say the j-th. Solving from the bottom leaves one free entry in ρ_{p}U_{j}, and all preceding entries are allowed by nesting. At other primes the kernel vanishes. The reductions of the two saturated embeddings act on these spaces by their actual matrices by the image inclusion and rank equality, using their integral left inverses. Thus the residue sum equals the integral cost on the lower trial. Dividing by the scale proves (11.4).

Finally, by [12, Lemma 2.3 and Proposition 6.4], for all lists the vanishing of T/(M_{A}+M_{O}) is equivalent to (R), and for each positive rank this vanishing is equivalent to b_{r}≥0. Apply the last half-unit formula following

Theorem 11.2.

The residue formula detects the required sign. Proving that sign for all lists requires an arithmetic argument, such as the frame input in [12, §§5,14].

<!-- Source PDF page 50 -->

11.3 Two rational planes

We need a finite comparison independent of the heights of the planes. Write h_{Pl}(T ) for the logarithm of the largest absolute primitive Plücker coordinate of T , with value zero at zero. For unary D, let T[D] be the image under a basis matrix of T on copies of D. Its definition is independent of the basis.

Proposition 11.4 (Two-plane formula, [5, Appendix]). Let U,V be generating steps of masses u,v, and w=µ(U∩V ). For rational planes T,T^{′}⊆ Q^{n}, put S=T+T^{′}. Uniformly in the steps, planes and admissible degree,

```text
−d(T[U]+T^{′}[V])=(u−w)h_{Pl}(T)+(v−w)h_{Pl}(T^{′})+wh_{Pl}(S)+O_{n}(1). (11.5)
```

Proof. We will use the finite inequality

```text
d(A^{′})+d(B^{′})≤d(A^{′}+B^{′})+d(A^{′}∩B^{′})+4m (11.6)
```

in arity m. Apply the injection law to the unimodular shear (x,y) ↦→ (x+y,y) on A^{′}⊕B^{′}, then cut to the first component. The price is at most m(log3+3log2). In particular for J=U∩V, Z=U+V we have

```text
h_{0}(J)+h_{0}(Z)≤2log2+4.
```

First consider A^{′}⊆B^{′} rational planes of ranks a,b and unary generated D⊇E of masses x,y. Take a saturated integral basis F of B^{′} adapted to A^{′} and set X=D^{a}⊕E^{b−a}. Rational Gram–Schmidt, with rational rescalings of the orthogonal columns to lengths in [1,2], gives F=QR with R upper triangular. Both Q and its rational left inverse have bounded entries, so b_{0}(Q,X) =O_{n}(1) by (9.3) in both directions. On the slots of X the triangular group acts by automorphisms. As in the preceding proof its signed cost only sees the diagonal. The two prefix determinants of R agree in log absolute value with the Euclidean log covolumes to O_{n}(1), and replacing the exterior norm by the maximum changes these by O_{n}(1). Since F has an integral left inverse,

```text
d(FX)=ad(D)+(b−a)d(E)−(x−y)h_{Pl}(A^{′})−yh_{Pl}(B^{′})+O_{n}(1).
```

In particular this proves the single-plane estimate.

For the lower bound on d(Y ), Y =T[U]+T^{′}[V], add T[U],S[J],T^{′}[V] in that order. The intermediate intersections are T[J] and T^{′}[J]. For the second, the earlier sum lies in S[U] and contains S[J]. The total is Y . Apply (11.6) twice and the single-plane estimate. For the upper bound meet and join Y with S[U]. The meet is T[U]+S[J] and the join is T^{′}[Z]+S[U], by modularity and linearity. Both expressions are nested cases. Substituting the formula above in (11.6) gives the same three coefficients, with all remaining terms O_{n}(1).

## 11.4 A graph reads both directions of disagreement

Proposition 11.5 (The graph and the row). For generated U,V ⊆W^{n}, put J=U∩V, Z=U+V, (u,v,w) = (µU,µV,µJ). For positive integral N define

$$
B_N=\begin{pmatrix}1&1\\N&2N\end{pmatrix}\otimes I_n,\qquad Y_N=B_N(U\oplus V),\qquad f_N(x,y)=x+Ny.
$$

Then

$$
-d(Y_N)=(u+v-2w)\log N+O\left(n+h_0(U)+h_0(V)\right),\tag{11.7}
\delta_p(f_N,U\oplus V)=\delta_p(f_1,U\oplus V)+(v-w)\operatorname{ord}_p(N),\tag{11.8}
$$

where δ_{p}(t,S) =r_{p}(L_{p}(tS),tL_{p}S). The first calculation is the degree test of [5, Theorem D].

Proof. For A^{′}⊇B^{′} in W^{n}, let G_{a}(A^{′},B^{′}) ={(x,ax+y) : x∈A^{′},y∈B^{′}}, L_{a}(A^{′}) =G_{a}(A^{′},0), where a≥1 is integral. The second projection of the graph L_{a}(A^{′}) has finite loss µ(A^{′}) loga. The graph injection has an integral left inverse. The injection and cut bounds give d(L_{a}(A^{′})) = d(A^{′}) −µ(A^{′}) loga+O(n). For G_{a}(A^{′},B^{′}) the second projection has loss (µA^{′}−µB^{′}) loga. Indeed the defining shear is unimodular and aL_{p}A^{′}∩L_{p}B^{′}=aL_{p}B^{′} by purity. Equivalently apply the composition law to the row (a,1) factored through diag(a,1), whose restriction to the kernel costs µ(B^{′}) loga after summation. The cut gives

```text
d(G_{a}(A^{′},B^{′}))≤d(A^{′})+d(B^{′})−(µA^{′}−µB^{′})loga+2nlog2.
```

For the lower bound on d(Y_{N} ), add L_{N} (U),J^{2},L_{2N} (V ) in order. The middle space is contained in the sum of the two graphs because the two columns are independent on J. The successive intersections are L_{N} (J) and L_{2N} (J),

<!-- Source PDF page 51 -->

as seen from the first coordinates. Equation (11.6) gives the bound d(U) +d(V ) − (u+v−2w) logN−O(n). For the reverse bound use (11.6) on Y_{N},U^{2}. Their meet is G_{N} (U,J) and their join is G_{2N} (Z,U). The upper estimates give d(Y_{N} ) ≤d(J) +d(Z) − (u+v−2w) logN+O(n). This proves (11.7). For unary generating steps (11.5) also gives the result directly on the lines (1,N),(1,2N).

Finally factor f_{N} = f_{1}diag(1,N). The diagonal loss at p is vord_{p}N. The kernel is parametrized by (−Ny,y), y ∈J. The two graph columns before and after applying the diagonal, after factoring out the multiplier N on the latter, are split integral injections. Thus the correction on the kernel is word_{p}N. Local composition gives (11.8).

The same matrix also distinguishes integral depth from reduction. For S_{0} =U⊕V write Λ_{res} for the weighted sum of the residue-image defects in [13, Definition 2.16(v)]. Then

$$
\begin{aligned}0&\le\Lambda(B_N,S_0)-w\log N\le\Lambda(f_1,S_0),\\0&\le\Lambda_{\mathrm{res}}(B_N,S_0)-w\log\operatorname{rad}N\le\Lambda(f_1,S_0).\end{aligned}\tag{11.9}
$$

Indeed project Y_{N} onto its first component. The correction on the kernel of addition has cost wlogN. The projected integral image contains L_{p}U+L_{p}V by the two columns, so the projection loss lies between zero and the addition loss. This proves the first line by composition. The residue matrix is invertible off N. At p|N only addition survives, with deficit w plus the residue defect of addition. The latter is bounded by the local addition loss. The error in both lines is bounded by h_{0}(U) +h_{0}(V ) +O_{n}(1) by (9.3).

Example 11.6 (Two angular factors). Choose two unary steps with a centered bivariate Gaussian law, nonzero variances, thresholds zero and correlation ρ. Use actual joint masses given by [13, Proposition 8.1]. Then u=v=1/2. If α= arccos ρ, the two signs are those of projections of a rotationally invariant normal onto unit vectors making angle α. The event of different signs consists of two sectors of angle α. Hence

$$
u+v-2w=\alpha/\pi,\qquad v-w=\alpha/(2\pi).
$$

This includes the degenerate joint laws at ρ=±1 by direct inspection. The graph degree divided by −logN tends to the first quantity. The row loss divided by logN tends to the second. At independent steps the respective answers are 1/2 and 1/4. The mass of each step alone is 1/2 for all these laws.

The row also defines a measured pair. At the sequence level take N_{i}≥1 of logarithmic growth β=λ([N_{i}]), and fixed generating steps as in Example 11.6. Use (U⊕V )/ker(f_{N}|_{U⊕V} ) and Z as the two charts with transition induced by f_{N} . Here the kernel and all spaces are taken on the represented sequence. On the full relation graph the source projection has zero finite cost. The target projection has finite loss a(f_{N},U⊕V ) by its split graph parametrization. The heights of U,V,J,Z vanish after scaling. Equations (9.6) and (11.8) give degree −(v−w)β. The first piece of an induced flag is U in the target, represented on the source by U⊕J modulo the kernel. The row and x↦→ (x,0) identify the source piece integrally with U in the finite chart. The quotient transition identifies with multiplication by N on V/J, since the natural bijection V/J→Z/U is integral on both sides and its two copies with identity transitions have degree zero. Proposition 9.1 therefore supplies its integral inverse. Identity pairs on charts with both heights zero have every subdegree nonpositive by (9.6). A scalar transition shifts all subdegrees by −β times rank by Proposition 9.3. It follows from Lemma 10.1, with equality supplied by the flag prefixes, that the cap measure has mass u at zero and v−w at −β, adding the masses if β=0.
