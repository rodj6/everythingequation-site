<!-- Source PDF page 92 -->

## H Arithmetic Manifestations of Shadow Theory

## H.1 Sources, targets and observation fibres

We use Shadow Theory here in the sense of a question about reconstruction. Which distinctions between inputs survive a given measurement? For instance, assume (R) and use the split elliptic curve and prime support of Section H.7. The total logarithmic weight gives a height. The identities of the primes can distinguish points of equal height. For a nonconstant point, a second reading after translation by a fixed rational point U with 2U≠0 even distinguishes the point from its negative.

By a source we mean a set S of possible inputs, with the identifications in the problem already made. An observation of s is the value of a specified measurement p : S→P . Its fibre is the set of all inputs giving that value. A target f : S→F specifies what we want to recover. The observation is sufficient for f if its value determines f(s) for every s. Information about this target is lost precisely when some fibre contains inputs with different target values. A refinement must also retain the original observation. Minimality of a sufficient refinement here means coarseness in the order of factorization, with no cost assigned.

The universal property of a quotient set gives the elementary factorization criterion used here. Rodgers’s source–readout viewpoint in Shadow Theory [22, 47] motivates the choice of arithmetic measurements and the question of which additional data recover a given target. A measurement p : S→P determines a target f : S →F precisely when f is constant on its fibres. Indeed the induced map on p(S) must send p(s) to f(s), and constancy makes that assignment well defined. For several targets the image of (p,f_{1},...,f_{n}) is the coarsest refinement of p determining all of them. Every other sufficient surjection factors uniquely onto this image by the same argument. In Proposition 4.5 the two readings are the arithmetic evaluation and the primitive residue. Their joint image has a computable length and need not split naturally. In Theorem 10.1 the measurement is passage from ordinary diagram cohomology to field cohomology. Two classes have the same image precisely when their difference is a k-linear combination of signed degree classes. The factorization criterion alone gives neither of these calculations.

Joint observations and changes of preparation. The fibres of a joint measurement are intersections of the individual fibres [45, Definition 6.1 and Theorem 6.2]. Suppose a known operation u : S→S is allowed before a further observation. The value of p(u(s)) can be computed from p(s) alone exactly when u carries each p-fibre into a single p-fibre [44, Theorem 12.3]. Indeed this is the criterion above applied to f=p∘u. When the condition fails, measuring again after the operation can distinguish inputs which no function of the first reading separates.

For a menu of operations on the same input, two inputs giving equal answers for every operation remain indistinguishable when the next operation is chosen from earlier answers. Induction on the number of queries proves this for every fixed decision rule. What matters is which operations are available and which labels are retained.

H.2 Measuring an integer power

Here is a second application, with hypotheses chosen to separate the information in a field, a spectrum and a character. Fix the polarization, labels and reference element Y of Section 8. Vary only the integer power a. Suppose at n=7^{j} over a field containing the n-torsion that the translation image for Y is all of (Z/n)^{d}, d>0. Choose a labelled character with primitive unit-power value ζ_{n} and a compatible oriented period of pairing one. This is a conditional calculation on these data, with no assertion that every Y realizes them.

Proposition H.1. The field of division and its degree at this level give the same partition of the powers, indexed by min(v_{7}(a),j). The spectrum of the scalar covariant Laplacian on the corresponding unit circle determines {±amodn}, and the oriented character determines amodn. At all levels together, assuming the hypotheses at every level, the three measurements recover respectively v_{7}(a), |a| and a, with v_{7}(0)=∞.

Proof. The translation homomorphism is multiplied by a. Its kernel is the inverse image of the subgroup killed by a, and its image has size 7^{d(j−min(v7(a),j))}. This proves the first assertion. By Proposition 9.5 the oriented holonomy is exp(2πia/n) with the chosen orientation. A section written in a parallel frame has coefficient f satisfying f(1)=exp(−2πia/n)f(0). The Fourier frequencies are m−a/n in turns, so the eigenvalues are 4π^{2}(m−a/n)^{2}, m∈ Z. Reindexing by m↦→−m gives the same multiset with m+a/n. The least recovers

<!-- Source PDF page 93 -->

distance to the nearest integer and inversion preserves the multiset. For all levels, equality of spectra gives 7^{j}| (a−a^{′})(a+a^{′}) for every j, hence one factor is zero. The character assertion uses 7^{j}|a−a^{′} instead. The examples 1,2 and 1,−1 distinguish the consecutive partitions.

On this family alone, translating a by a known power can therefore alter what is observable from a field degree. This operation changes the source. The field degree of a+1 cannot be computed from that of a, as 1,−1 show. The arithmetic assertions above use the pairings and the specified labels. No interpretation outside mathematics is assumed.

## H.3 A subsequent comparison using integer graphs

One can test this distinction in the integral model of Proposition 14.6. This application is post-release. In the notation of w357961.v746865 let o_{p} be its integral module on one full copy. Write r_{p}(U,V ) for the relative size assigned to V ⊆U there. For an integer a let G_{a}⊂o^{2}_{p} be the integral realization of the image of the column (1,a)^{t} on a full copy. Here v_{p}(0)=+∞.

Proposition H.2. For integers a,b and j≥1,

```text
r_{p}(o^{2}_{p},G_{a}+G_{b}+p^{j}o^{2}_{p})=min(v_{p}(a−b),j).
```

The images of G_{a},G_{b} in (o_{p}/p^{j}o_{p})^{2} coincide precisely for a≡bmodp^{j}. Thus at p=7 the graph modulo 7^{j} and the oriented character of Proposition H.1 give bijective images of the integer parameter. The displayed size at b=0 gives the partition by division-field degree.

Proof. The first projection is an integral left inverse. Thus G_{a} is exactly the graph of multiplication by a on o_{p} by M50779, w557385 and w104988. Put m = min(v_{p}(a−b),j). By the integer Bézout identity (b−a)o_{p}+p^{j}o_{p}=p^{m}o_{p}. The sum in the formula is therefore the image of o^{2}_{p} by the matrix with columns (1,a)^{t},(0,p^{m})^{t}. The determinant formula w128237 with w299091 assigns it relative size m. The same formula on a single copy gives r_{p}(o_{p},p^{h}o_{p}) =h. If the reduced graphs agree then (b−a)o_{p}⊂p^{j}o_{p}, so p^{m}o_{p}=p^{j}o_{p} and m=j. The converse is direct. The last statements now follow by comparing fibres. This argument uses only the labelled quotients. It gives no identification of a division field with a submodule.

For completeness, consider the number of queries of this size with p=7 required to recover amod7^{j}. With references b fixed in advance the sharp number is 6·7^{j−1}. In each class modulo 7^{j−1} at most one of its seven children may be untested, since two untested children give identical answers. Testing six suffices since the answer j−1 also identifies the parent. With adaptive references the sharp worst-case number is 6j. Test six next digits successively at each known prefix. A value larger than the prefix length selects the tested child, and six failures determine the seventh. For the lower bound an adversary can retain all untested children of the current prefix, answering with the prefix length on each new child until six have been eliminated. All digits in the last child remain free. References outside the surviving choices have forced answers. Induction gives the bound.

## H.4 Two translated spectra and their separation

The single spectrum in Proposition H.1 gives the inversion quotient of [44, Theorem 11.2 and Corollary 11.3] at circumference one and phase 2πa/n. Retain the period and character of Proposition H.1. Assume in addition that one can query the power a+t for a chosen integer t. Use addition of [t]Y to [a]Y with the pullback labels of Proposition 8.1 retained, or tensor the circle line with the calibrated line of holonomy ζ_{n}^{t}, where ζ_{n}=exp(2πi/n) in the chosen orientation. It is an operation on the source. For 2t̸≡0 (modn), the powers 1,−1 give the same initial spectrum and different translated spectra. Write d_{n}(x) =min_{m∈Z}|x−mn|. The least eigenvalue is λ_{n}(x) =4π^{2}d_{n}(x)^{2}/n^{2} on the circle of length one.

The following circle calculation makes sense for any n≥3. The full translation image in Proposition H.1 is used only in the comparison with division fields. The exact readings at x=a+t_{1} and x+s=a+t_{2}, where s=t_{2}−t_{1}, recover amodn if and only if 2s̸≡0 (modn). This is the resolving-pair criterion for a cycle [46,

Lemma 8.1]. Indeed, the first reading identifies {±x}. If these are distinct, equality of the second readings requires x+s≡−(−x+s) (modn), equivalently 2s≡0 (modn). In that case x=±1 witnesses failure. Thus for n=7^{j}, j≥1, two readings are necessary and any two references distinct modulo n suffice, even when 7|s. If 2s is a unit, one may also use

```text
x≡(2s)^{−1(}d_{n}(x+s)^{2}−d_{n}(x)^{2}−s^{2)} (modn),
```

<!-- Source PDF page 94 -->

since d_{n}(z)^{2}≡z^{2}modn. For odd n and g=gcd(s,n) >1, even the pair of squares reduced modulo n coincides at the distinct residues ±n/g, since n|4sn/g. For example, at n=49, s=7, the squared-distance pairs at 7,−7 before reduction are (49,196) and (49,0). Both pairs reduce to (0,0).

With the hypotheses at all levels, two entire families at a and a+s for a fixed integer s≠ 0 give |a|,|a+s| by Proposition H.1. The difference of their squares |a+s|^{2}−|a|^{2}=2sa+s^{2} then recovers the integer a.

Proposition H.3. Let n=2h+1≥3. By reflection take 1≤s≤h. Put R_{s}(x) = (d_{n}(x)^{2},d_{n}(x+s)^{2}), A=s+ 1_{2|s} and B=n−2s. Then

```text
δ_{s}=_{x≠y}min_{inZ/n}‖R_{s}(x)−R_{s}(y)‖_{∞}=min(A,B).
```

The minimizing unordered pairs are precisely the following, including both lists when A=B.

• If A≤B, take {−r,−r−1} for r∈{⌊(s−1)/2⌋,⌊s/2⌋}.

• If B≤A, take {h,−h} and {h−s,−h−s}.

Proof. Reflection uses R_{−s}(−x) = R_{s}(x). For i = 0,s let C_{i},D_{i} be the sum and absolute difference of d_{n}(x+i),d_{n}(y+i). The coordinate gaps are C_{i}D_{i}. The triangle inequality on the cycle gives C_{0}+C_{s}≥2s by adding d_{n}(z) +d_{n}(z+s) ≥s for z=x,y.

If neither coordinate ties, both D_{i}≥1, so the maximum gap is at least s. Equality forces C_{0}=C_{s}=s and D_{0}=D_{s}=1. As C_{i},D_{i} have the same parity, the lower bound is A. The first list has gaps 2r+1,2s−2r−1 with maximum A.

For a minimizer with neither coordinate tied, the first list gives an upper bound A, and the pair {h,−h} gives B by direct substitution. Hence A≤B and 2s−A≤C_{i}≤A. Both D_{i}=1 by the equality argument for odd s, by 2(s−1)>s+1 for even s≥4, and by D_{i}^{2}≤3 for s=2. For odd s equality in both triangle inequalities puts x,y on the unique short arc from −s to 0. For even s we have n≥3s+1 and each distance is at most (s+2)/2≤s. An interior point of the other arc, of length n−s>2s, has distance greater than s to at least one endpoint, since the alternative path to it traverses the whole short arc and more. Thus again both points lie on the short arc. They are adjacent by D_{0}=1, and the displayed gaps force exactly the listed r.

If the first coordinate ties, y=−x and D_{s}≥1. Then C_{s}≥d_{n}(2s) =min(2s,B), since the shifted residues sum to 2s. As 2s>A, a minimizing tie requires B≤A, C_{s}=B and D_{s}=1. The centred representatives of the shifted residues have sum congruent to −B and absolute values summing to B<n/2. Their sum is therefore −B, and the two representatives are −(h−s),−(h+1−s) in some order. This gives {h,−h}, whose gaps are 0,B. The involution x↦→−s−x interchanges coordinates and gives the other tie and its converse.

For n=7^{j}=6q+1, the unique optimal shift up to reflection is s_{j}=2q= (n−1)/3, with δ_{sj}=2q+1= (n+2)/3. For smaller s one has A≤2q−1, and for larger s one has B≤2q−1. Also s_{j+1}=s_{j}+2·7^{j}. Thus the shifts are compatible under reduction, though a single integer s giving these residues at every level would satisfy 3s=−1. For two fixed references, allow arbitrary real errors of absolute value at most ε in each least eigenvalue. Uniform decoding is possible exactly when

```text
ε<2π^{2}δ_{s}/n^{2}.
```

Indeed, the separation of the eigenvalue pairs is 4π^{2}δ_{s}/n^{2}. Nearest-point decoding in the maximum norm works below half this gap, and at equality the midpoint of a closest pair is ambiguous.

At the optimum the strict bound is ε<2π^{2}(n+2)/(3n^{2}). For instance, at n=49 the shift 16 gives a squared-distance gap of 17, compared with 1 for the shift 1.

At level 7^{j} a relative size, a least eigenvalue and an oriented character have respectively j+1, (7^{j}+1)/2 and 7^{j} possible exact answers. Thus the two spectral queries and the single oriented query recover the same residue as the 6·7^{j−1} fixed or 6j adaptive size queries above, with different information per query and different requirements for access to the source.

<!-- Source PDF page 95 -->

## H.5 Recovery, rigidity and the cost of observation

We now return to the diagram A→K←O. Here the input can be a differential form, a derivation or the field itself. The change of input changes the meaning of recovery.

A minimal joint measurement. In the local module B of Proposition 4.5, take the arithmetic evaluation ρ and the primitive residue c¯. With the zero convention away from visits, L=kerρ and B_{1}=kerc¯, a fibre of the joint map is a coset of L∩B_{1}. The quotient therefore has the universal property described above. The proposition computes the extra length required beyond ℓ_{R}(imρ) as j=dim_{κ}c¯(L) ∈{0,1}. Even this small addition need not admit a splitting natural under pullback. If j =0 the joint image is a graph over imρ. If j =1 it contains {0}×κ and hence is imρ×κ. The example s=p^{p}, t=π, π^{2}=p>2 following the proof has r=j=1, where r=ℓ_{R}(imρ). It needs two module generators. By contrast the three partitions in

Proposition H.1 are nested. Adjoining the finer reading there already gives the joint partition.

Recovering a derivation. For D∈𝔤_{Q} measure the entire labelled family (Dx/xmodA)_{x∈K}×. Theorem 5.1 identifies its image by the homomorphism and membership conditions of Section 5 and the compatibility test (5.1) at x and 1−x. Each admissible family has exactly one preimage. The test couples readings at different arguments, and the assertion uses the full family.

Which directions suffice? For B=k or Q, take a form η∈Ω^{1}_{K/B} as input and measure (η(D))_{D∈𝔤B} . Its kernel is zero exactly when the directions separate forms. By Theorem 6.2 this is equivalent to triviality of the flat deformations of the diagram over the dual numbers, and to compatible triviality along each of the stated towers over B[t]/(t^{l+1}). The special fibres are identified and the algebras are commutative and unital. Here flatness is required at all three vertices. For B=k the separation condition is precisely arithmetic rank (R) of

Definition 3.3. The theorem does not assert uniqueness of a trivialization.

Restrict instead to any commuting family in 𝔤=𝔤_{k}. Theorem A.2 gives a common fixed b∈A with 1/2≤λ(b) ≤2. Thus b∈/k and db≠ 0 by Proposition 2.1 and characteristic zero. The restricted readings identify db with zero. This obstruction is independent of (R), which is needed for the further 𝔰𝔩_{2}(k) quotient. The element b may depend on the family.

The price of exact values. Let V ⊆𝔤 be defined by homogeneous linear constraints on derivative values. For a finite tuple w in K take the target D↦→Dw on V . A finite tuple Y of linear observations suffices exactly when ker(Y|_{V} ) ⊆ker(dw|_{V} ), by subtraction. Corollary 13.2 and Theorem 13.3 give

```text
e_{V}(dw)= inf ∑u_{j}= inf ∑λ(a_{j}).
^{Ysufficient} j^{(daj)jsufficient} j
```

In the first infimum the readings have values in A with respective log bounds u_{j}≥0 on V . In the second they are exact derivatives of a_{j} ∈A\{0}, charged at the bounds on their arguments. The rate counts distinct outputs of internal lists at scale H_{i}. Neither equality needs (R). The last example of this appendix distinguishes the two classes of readings even when the cost is zero.

## H.6 Comparing two lifts of a field class

No rank hypothesis is needed here. Use the ordinary complex G, the logarithmic complex L and C={α∈L^{1} : dα∈G^{2}} of Sections 10 and 11. Put

```text
N=R⊗_{Q}k, T:k^{′}⊗_{Q}R−→N, a⊗s↦−→s⊗tr(a).
```

Here k^{′} is the relative algebraic closure of k in the residue field and tr is normalized trace. Write π : H^{2}(G) → H_{dR}^{2}(K/k) for the comparison.

Corollary H.4. We have

```text
ker^{(}H^{2}(G)−→H^{2}(L)^{)}=kerπ=c(N).
```

For π(x) =π(y) and closed representatives ξ,η of x,y in G^{2}, there exists α∈C with dα=ξ−η. Every such choice gives

```text
∆(x,y)=T(resα)=c^{−1}(x−y).
```

<!-- Source PDF page 96 -->

Proof. Since du=udlogu for nonzero u∈O, we have G⊆L⊆Ω^{•}_{K/k}. Thus the first kernel lies in the second, which is c(N) by Theorem 10.1. The map T is onto since the normalized trace fixes k. Theorem 11.1 identifies C/G^{1} with the residue space and gives [dα]=c(T (res α)) in H^{2}(G). This realizes every class in c(N) by a boundary in L. For x−y choose such a primitive. Its differential differs from ξ−η by a boundary in G, so adding an ordinary one-form achieves the requested equality. Injectivity of c gives the formula independently of both choices.

Products of any two classes in this kernel vanish by Theorem 10.1. For a line with m=te put s=λ(t). Since α_{A}−α_{O}=dlogt, the residue of α_{A} is 1⊗s. The signed class in (10.1) is [−dα_{A}]=c((−s) ⊗1). Thus the primitive for this class relative to zero is −α_{A}.

On each nonempty fibre the action x↦→x+c(u), u∈N, is simply transitive. In particular ∆(x,z) = ∆(x,y) +∆(y,z), and choosing one lift gives coordinates on its fibre. This comparison requires extra data and supplies no general choice of lift or surjectivity of π.

For the target [dα], the coarsest quotient of the residues is exactly T , since two residues give the same class precisely when their traces agree. In Example 11.2 the closed form PdQ−QdP has nonzero residue of trace zero. Thus even a primitive of zero need not have zero residue. Theorem B.1 concerns isomorphisms of the full fields in this class. These preserve the endpoint rings and small field and rescale logarithmic norms and normalized heights by one common positive factor. Passing to a field cohomology class instead permits field primitives, identifying exactly the translates by c(N).

## H.7 Weights and individual primes on a split elliptic curve

Assume (R) throughout this subsection. It implies the separation required in Theorem 8.5 for each point or pair below, by extending a transcendence basis of the locus field to one of K/k. Use the fixed curve E : Y^{2}=∏^{3}_{j=1}(X−e_{j}) with distinct integral roots and the support S of Theorem 8.8, omitting 2 and the primes dividing the root differences. For each representative the set S_{i}(P ) records the primes with nontrivial inertia on a fourth root of at least one of (X−e_{1})/(X−e_{2}) and (X−e_{1})/(X−e_{3}) at that point. Use the empty set at the four two-torsion labels. Put h=h^{∗}_{0} and M(P ) =µ(S(P))=3h(P ). An admissible report B= (B_{i}) consists of finite sets of the allowed primes, with ∑_{p∈Bi}logp=O(H_{i}). Put

```text
µ(B)=limH_{i}^{−1} ∑logp, d(B,C)=µ(B△C).
^{𝒰} p∈Bi
```

This is a metric after identifying families at distance zero. Indeed, finite additivity and the triangle inequality pass from the finite weighted sets to the limit.

Corollary H.5. For P∈E(K), each fixed m∈ Z and V ∈E(Q) give

```text
M([m]P+V)=3m^{2}h(P).
```

The complete family of weights determines precisely h(P ). On E(K) \E(k) the two supports S(P ),S(P+U) for fixed U∈E(Q) with 2U≠0_{E} determine P . They give the same partition as all S(P+[r]U), r≥0.

Proof. The cubic embedding gives 3h as a normalized projective height by Proposition 2.2. It is nonnegative and vanishes exactly on E(k) by taking coordinate ratios. Apply the quadratic and bilinear laws preceding

Theorem 8.6 to 𝒪(3[0_{E}]) and divide by three. For V ∈E(k) the height of X+[r]V is affine in r and nonnegative for every integer r, so its slope vanishes. Taking X=[m]P proves the formula by Theorem 8.8, including m=0. The choice (1,0_{E}) recovers h(P ). Equal heights give identical transcripts even when the next query depends on earlier answers, by induction.

Theorem 8.8 gives the sign orbit from the first support and separates its two members by the second. All future readings then follow, while points of E(k) always give empty support modulo negligible sets. If 4U≠ 0_{E}, use the same representative of P in both translates. A common prime of S_{i}(P+U) and S_{i}(−P+U) forces 4U to reduce to the origin, since both reductions are two-torsion. Only finitely many good primes do so for this fixed rational point. Thus the overlap has weight zero.

For example, on Y^{2}=X(X−5)(X+5) use U= (−4,6) from Example 8.9 as the translation. The doubling slope is 23/12, so X(2U) =1681/144 is not a root and 4U≠ 0_{E}. One needs access to the translated point. For nonconstant P the first support takes equal values at P,−P and the second takes different values.

<!-- Source PDF page 97 -->

The same curve supplies nonconstant inputs. The formula

```text
X(2R)=((x^{2}+25)^{2})/(4x(x^{2}−25)), x=X(R),
```

decreases v_{2}(x) by two whenever v_{2}(x) <0. Starting with v_{2}(X(2U))=−4, successive doubles are distinct, so U has infinite order. At each scale take the first of these doubles whose logarithmic x-height reaches H_{i}. The denominators ensure that this occurs. The homogeneous coordinates of the doubling map on the x-line have degree four, so this height is at most 4H_{i}+O(1). The cubic bounds the y-height by O(H_{i}). The resulting point of E(K) lies outside E(k).

## H.8 A sharp one-third error threshold

Continue to assume (R) and retain the curve, good primes, supports and metric of Section H.7. For each query charge the total logarithmic weight of omitted and falsely included primes, normalized as in d, against the mass of its true support. The report may be any admissible family. A query of mass zero is reported exactly in the metric.

Proposition H.6 (Sharp relative error for prime supports). Let P ∈E(K) \E(k), Q∈E(K) and M_{∗}= max{M(P ),M(Q)}. If Q≠±P , then

```text
d(S(P),S(Q))≥2M_{∗}/3,
```

with equality exactly for Q=±P+T , 0_{E}≠T∈E[2]. For distinct nonconstant P,Q and U as in Corollary H.5,

```text
_{V∈{}max_{0E,U}}d(S(P+V),S(Q+V))≥2M_{∗}/3.
```

Thus among nonconstant points the two reports determine the point uniquely if each distance from the true support is strictly less than one third of its mass. Whenever nonconstant points exist, allowing equality destroys this guarantee even for the full family of fixed [m]P+V , with errors measured separately against each true output mass.

Proof. For nonconstant X, each label in E[2], including 0_{E}, has visit weight h(X) by Theorem 8.5 and 2[W]∼2[0_{E}] for W∈E[2]. The difference between the two counts in (8.2) makes the set of visits of depth at least two negligible. Hence S(X) is the union of the visits to the three nonzero labels modulo negligible sets, by the local calculation in Theorem 8.8.

Write I =µ(S(P ) ∩S(Q)). The distance is M(P ) +M(Q) −2I. If I =0 it is at least M_{∗}, which also handles constant Q. Otherwise both points are nonconstant. Their locus cannot be E^{2}, since the nine label pairs have codimension two and hence negligible visit weight by Theorem 8.5. By that theorem the locus is geometrically a translate of an elliptic subgroup C. The difference image defines C over k, and both projections p_{i} : C→E are isogenies since neither coordinate is constant.

As in Theorem 8.8, End_{k}E= Z. Indeed an endomorphism has differential scalar in k integral over Z by the period matrix after embedding finite defining data in C. A fixed nonzero polynomial over Q has only finitely many rational roots, so an algebraic element of k over Q is rational. The differential is faithful in characteristic zero. Thus p_{2}p̂_{1}=[r] for some r≠0, giving [degp_{1}]p_{2}=[r]p_{1}. Cancelling the common factor is legitimate since a connected group has trivial image in finite torsion. The resulting primitive combination is constant on the translate, so by descent

```text
[a]P+[b]Q=T∈E(k), ab≠0, (a,b)=1.
```

At common visits 2T reduces to 0_{E} by good reduction. If 2T≠0_{E}, this requires a prime in the denominator of X(2T ) ∈k, of total log weight o(H_{i}). Hence T∈E[2]. No equality of heights has been used.

Choose ac_{0}+bd_{0}=1 and set Z=[d_{0}]P−[c_{0}]Q. Then

```text
P=[b]Z+[c_{0}]T, Q=[−a]Z+[d_{0}]T, M(P)=3b^{2}h(Z), M(Q)=3a^{2}h(Z).
```

The mass identities follow from Corollary H.5, since all four labels are rational. In particular Z is nonconstant. At good primes the unimodular change from (P,Q) to (T,Z) bijects the pairs of two-torsion labels. Thus I is h(Z) times the number of pairs of nonzero labels (W_{1},W_{2}) with [a]W_{1}+[b]W_{2}=T . Indeed each pair corresponds to a distinct visit label for Z, and the inverse change gives the converse modulo the negligible higher contacts. At least one coefficient is odd, so there are at most three pairs. For L=max(|a|,|b|) ≥2 we get I≤M_{∗}/L^{2}. Since I is at most the smaller mass, d(S(P ),S(Q))≥M_{∗}−I≥3M_{∗}/4.

<!-- Source PDF page 98 -->

For L=1 we have Q=±P+T with T≠0_{E}. Conversely in any such case translation by T leaves exactly two of the three nonzero labels nonzero, and sign fixes each label. Thus I=2h(P ) and d(S(P ),S(Q))=2M_{∗}/3.

For Q=−P the translates Q+U,P+U are neither equal nor opposites since 2P ≠0_{E} and 2U ≠ 0_{E}. Translation preserves the masses, giving the paired bound. Two candidates fitting the same reports with the indicated strict errors would give both distances strictly below (M(P ) +M(Q))/3≤2M_{∗}/3 by the triangle inequality.

Finally take Q=P+T for any nonzero T∈E[2]. For each query report the indexwise intersection of the two supports. For odd m the queried points still differ by T , so each loses exactly a third of its mass. For even m they coincide, with exact reporting also at m=0. These admissible reports give a common answer for every query.

In particular, if 4U=0_{E} but 2U≠0_{E}, the two shifted sign alternatives are negatives of one another up to the nonzero two-torsion point 2U. Their overlap has weight 2h(P ) for nonconstant P , yet the two readings still separate the signs.

The inverse on compatible reports is set-theoretic. The distances count the combined log weight of omissions and false inclusions in the ultralimit. No finite-height decoding procedure follows.

## H.9 Growth and the central coordinate

Assume (R) and fix the elliptic model, point P = (x,y) ∈E(K) \E(k) and normalized coordinates z,q of

Proposition 9.4. Write F_{0}=k(P,z) and F=F_{0}(q). On 𝔤 put

```text
v(D)=(Dx)/(2y), c(D)=Dz+xv(D), h(D)=(Dq)/(q)−zv(D), ρ=(v,c,h).
```

For t∈k let 𝔥_{t}=ρ^{−1}(k(1,0,t)) and put N_{0}=kerρ.

Proposition H.7. The 𝔥_{t} are pairwise distinct Lie subalgebras with the same set of restrictions to F_{0}. For every finite tuple X of linear differential observations as in Section 13,

```text
e_{N0}(X)=e_{𝔥t}(X)=e_{𝔤}(X).
```

Nevertheless, for each t there exists D∈𝔥_{t} with v(D) =1, and every such D gives Dq/q−z=t.

Proof. Here yq ≠ 0 by genericity and the choice of denominator. Proposition 9.4 identifies the image of restriction to F with all of k^{3} through the k-linear map ρ, with bracket (0,0,v^{′}c−vc^{′}). Thus N_{0} annihilates F , and the distinct lines have distinct inverse images closed under brackets. On each line v ranges over k, c=0, and (9.4) determines the action on F_{0} from v alone. On q one has Dq/q=v(D)(z+t). This gives the claimed reading independently of the normalized lift.

The quotient rule expresses each coordinate of ρ as a finite K-linear combination of slots Da for a∈A. Imposing ρ=0, or c=h−tv=0, adds homogeneous equations to the system of Section 13. Since ρ(𝔤) =k^{3}, e_{𝔤}(ρ) =0 by the small-height count there. As in Proposition 13.6, the two orders of (13.2) give

```text
e_{N0}(X)=e_{𝔤}(ρ,X)=e_{𝔤}(X)+e_{𝔤∩kerX}(ρ)=e_{𝔤}(X),
```

the last term involving ρ again having rate zero. Inclusion of output sets gives the intermediate equality by monotonicity.

It is the central coordinate at fixed velocity that distinguishes these actions. Its range alone is k for every t≠ 0. The calibrated reading specifies the member of this family and the normalized restriction to F . It leaves the lift undetermined modulo N_{0}. The line in the quotient is abelian, which alone does not imply commutativity of its inverse image. In fact N_{0}≠ 0, since (R) and the infinite transcendence degree in Section 2 give four k-independent derivations, whereas ρ has rank three over k.

This frame also illustrates the limitation of the commuting-family test of Section H.5. Three lifts of the coordinate basis do not commute, by the bracket formula. Their three evaluations nevertheless cannot separate Ω^{1}_{K/k}, since this space has infinite dimension over K.

A zero infimum that is not attained. Return to the two costs in Section H.5. In the example above, v has bound zero and determines Dx=2yv, which is nonzero for some D. Hence e_{𝔤}(dx) =0. A finite derivative list of total cost zero would have every argument in k^{×} by Proposition 2.1, so all its readings would vanish. Thus the linear class attains the infimum in this example and the class of exact derivatives does not.

<!-- Source PDF page 99 -->

Scope. The arithmetic content of the source–readout viewpoint lies in the identification of the fibres and the proof that specified further measurements suffice. Passage to field cohomology loses the degree classes. A spectrum with no orientation loses a sign. A table of growth rates can be constant on a family of different actions. In each case the additional data and the target have been specified separately. The conclusions concern these arithmetic models alone.
