<!-- Source PDF page 140 -->

## 7 Stage 7. The invariant Arakelov degree

Fix an arbitrary arithmetic object A as in Definition 2.16. We will prove that the inequalities of Definition 2.17 admit a simultaneous solution. The main issue is consistency. An integer combination of the inequalities with nonnegative coefficients might cancel every unknown and leave a strictly positive lower bound for zero. We rule this out by turning such a combination into a single matrix calculation on a direct sum. Repeating the calculation would violate the weight estimate in Definition 2.16(iv).

Throughout this section all coordinate sets are finite, possibly empty. An integral matrix acts on rational spaces by scalar extension. For S in arity I⊔J, a cut gives two spaces

```text
P=πS, K=ι^{−1}S={z:(0,z)∈S},
```

where π projects onto I and ι inserts the J-coordinates. Thus K_{π}(S) =ιK and µ(S) =µ(P ) +µ(K) by the dimension formula for π and the injectivity of ι.

## 7.1 Generation and the calculus of losses

Lemma 7.1 (Generation by injections and cuts). The generated spaces are obtained from the single steps in 𝒰 by external sums, coordinate bijections, integral matrices injective on the integral coordinate module, and taking either output of a cut.

Proof. All the listed operations preserve generation. Conversely both unary endpoints occur as steps of the neutral path. Projecting a unary space to the empty set gives the empty power. External sums and reindexing now give the two endpoints in every arity.

Given a rational matrix, multiply by a common positive integer denominator to obtain t. This leaves images and inverse images of subspaces unchanged. The image tS is the projection of the image of S under the integral injection x↦→ (tx,x). To obtain t^{−1}T , apply the integral injection (x,y) ↦→ (tx−y,x) to ⊤_{I}⊕T and take the second output of the cut. It consists of exactly the x with tx∈T . Applying (x,y) ↦→ (x−y,x) to S⊕T and taking the same output gives S∧T . The join is the image of S⊕T by addition. Thus every defining operation of generation is available.

Lemma 7.2 (Composition of losses). Fix a prime ℓ. For nested local selected spaces B≤C and an integral matrix s with the corresponding source, put r=rel_{ℓ}. Then

```text
r(C,B)=r(sC,sB)+r(C∩kers,B∩kers). (7.1)
```

For rational selected S,T and integral t from arity I to J, with S of arity I and T of arity J, one has

```text
L_{ℓ}(⊥_{I})=⊥_{I}, L_{ℓ}(⊤_{I})=o^{I}, L_{ℓ}(t^{−1}T)=o^{I}∧t^{−1}L_{ℓ}T.
```

<!-- Source PDF page 141 -->

For integral s composable with t,

```text
δ_{ℓ}(st,S)+δ_{ℓ}(t,K_{st}(S))=δ_{ℓ}(s,tS)+δ_{ℓ}(t,S). (7.2)
```

An integral left inverse of t implies δ_{ℓ}(t,S) =0. Losses add for block diagonal maps on external sums, are invariant under reindexing and under G, and satisfy

```text
Λ(qt,S)=Λ(t,S)+µ(tS)log|q| (0≠q∈ℤ).
```

The composition identity also holds for Λ. These are equalities of extended nonnegative numbers.

Proof. For (7.1) insert the intermediate space C∩s^{−1}(sB) =B∨ (C∩kers), where the equality follows by subtraction of a lift in B. The matrix law gives the first increment. The join and meet identities for r give the second.

Abbreviate L=L_{ℓ}. We have L(⊥_{I}) =⊥_{I} and L(⊤_{I}) =o^{I}. Indeed, purity implies r(LS,τ_{n}o^{I}) =nµ(S) for n∈ℕ by the local translation formula of Section 2. For ⊥_{I} all such sizes are zero. For ⊤_{I} they equal r(o^{I},τ_{n}o^{I}) =n|I|, whence L(⊤_{I}) ∨τ_{n}o^{I}=o^{I} by the chain law and strictness. Recovery from truncations gives both assertions. In particular,

```text
L(K_{t}(S))=LS∩kert, L(t^{−1}T)=o^{I}∧t^{−1}LT
```

for t with source I. If ut = 1 integrally, every z ∈ L(tS) satisfies uz ∈ LS by the image inclusion, and (1−tu)z=0 by the kernel identity since 1−tu vanishes on tS. Thus z=tuz and L(tS) =tLS.

For composition use B=tLS, C=L(tS). The second term in (7.1) is δ_{ℓ}(t,K_{st}(S)), since K_{s}(tS) =tK_{st}(S) and B∩kers=tL(K_{st}(S)). The chain sB≤sC≤L(stS) gives δ_{ℓ}(st,S) =δ_{ℓ}(s,tS) +r(sC,sB). Adding the kernel term proves (7.2).

External sums are preserved by L and add relative sizes. Permutations commute with L by the left inverse assertion, and preserve r by (7.1) for nested spaces. The global and local G-actions commute with L and the respective images, and preserve local sizes on 𝒞, which contains all the spaces in the loss. Summing with positive weights logℓ preserves the identities. For s=q1, we have K_{st}(S) =K_{t}(S) and δ_{ℓ}(t,K_{t}(S))=0. On L(tS) the scalar q acts as τ_{vℓ(q)}, giving δ_{ℓ}(q1,tS) =v_{ℓ}(q)µ(tS) by purity. Now use ∑_{ℓ}v_{ℓ}(q) logℓ=log|q| by prime factorization.

## 7.2 Coordinate elimination and the entropy estimate

We next compare the loss of a sequence of projections with the cost of its integral coefficients. Real parameters attached to the coordinates allow different blocks to use different bounds on these coefficients.

Definition 7.3 (Elimination score). Give S ∈𝒮_{I} real parameters a= (a_{j})_{j∈I}. Choose an order, written 1,...,n, of I. At stage i choose integers v_{ji} for j>i such that

```text
v_{ji}≠0 =⇒ log|v_{ji}|≤a_{i}−a_{j}.
```

The map q_{i} discards coordinate i, replacing every later coordinate x_{j} by x_{j}−v_{ji}x_{i}. Put

```text
S_{0}=S, S_{i}=q_{i}S_{i−1}, b_{i}=µ(S_{i−1})−µ(S_{i}), m_{j}=1+#{i<j:v_{ji}≠0}.
```

Such an elimination has loss ξ and real contribution y given by

```text
∑n ∑n ∑n
ξ= Λ(q_{i},S_{i−1}), y= a_{i}b_{i}− logm_{j}.
i=1 i=1 j=1
```

Its score is ξ+y, allowing +∞. For a tuple of generating steps U= (U_{j})_{j∈I} write

```text
C(U,a)=∑^{(}a_{j}µ(U_{j})+H_{bin}(µ(U_{j}))^{)}, H(U)=C(U,0).
j∈I
```

In empty arity ξ=y=C(U,a) =H(U) =0.

<!-- Source PDF page 142 -->

A common translation a_{j} ↦→ a_{j}+α preserves admissibility and ξ, and adds αµ(S) to y since S_{n} has dimension zero. It adds αµ(∏_{j}U_{j}) to C(U,a). Reindexing all data preserves the score by Lemma 7.2. The choice v_{ji}=0 for all j>i is always admissible. For parameters identically α this choice has y=αµ(S).

Lemma 7.4 (Score on a product of steps). For every elimination on S=∏_{j}U_{j} with each U_{j}∈𝒰,

```text
ξ<∞, ξ+y≤C(U,a).
```

Proof. Write p_{0}=1_{I}, p_{i}=q_{i}···q_{1}, and let c_{i}∈ℤ^{I} be the column with zeros before i, entry 1 at i and entries v_{ji} for j>i. Consider T_{i}=p^{−}_{i}^{1}S_{i} in the original power. Since p_{i} has the section obtained by inserting i zeros, its kernel has dimension i by the dimension formula for the whole power. We have

```text
T_{0}=S, T_{i}=T_{i−1}∨c_{i}⊤_{1}, T_{n}=⊤_{I}, µ(T_{i})−µ(T_{i−1})=1−b_{i}.
```

Indeed p_{i−1}c_{i} spans the kernel of q_{i} over one copy of W , so subtracting a multiple of c_{i} puts any member of T_{i} in T_{i−1}. The dimension assertion follows from µ(T_{i}) =µ(S_{i}) +i.

For one prime put L=L_{ℓ} and B_{i}=LT_{i−1}∨c_{i}o≤LT_{i}. The inclusion uses the integral image inclusion and monotonicity of L. The inverse image formula in Lemma 7.2 gives LT_{i}=o^{I}∧p^{−}_{i}^{1}LS_{i}, so p_{i}LT_{i}=LS_{i} by the zero insertion section. Also p_{i}B_{i}=q_{i}LS_{i−1}. If x∈o^{I}∩kerp_{i}, then p_{i−1}x= (z, (v_{ji}z)_{j>i}) with z∈o, since the entries of p_{i−1} are integral. Thus x−c_{i}z is in o^{I}∩kerp_{i−1}≤LT_{i−1}. This proves LT_{i}∩kerp_{i}≤B_{i}. Applying (7.1) to p_{i} now gives

```text
rel_{ℓ}(LT_{i},B_{i})=δ_{ℓ}(q_{i},S_{i−1}).
```

In particular the global loss of this column sequence is precisely ξ, by interchanging finite and nonnegative sums.

Apply Definition 2.16(iv) to these columns. We obtain ξ<∞ and a bound by the weighted logarithm and entropy of [1_{I}|c_{1} ··· c_{n}]. Write u_{j}=µ(U_{j}). The identity columns place weight u_{j} at the diagonal entry of row j. If w_{ji} are the weights on the new columns, then

```text
∑w_{ji}=1−u_{j}, ∑w_{ji}=1−b_{i}.
i j
```

The m_{j} allowed positions in row j of the new columns include its pivot. By concavity of −xlogx on [0,1] with value zero at zero, the row entropy including its identity entry is at most

```text
−u_{j}logu_{j}−(1−u_{j})log(1−u_{j})/(m_{j})=H_{bin}(u_{j})+(1−u_{j})logm_{j}≤H_{bin}(u_{j})+logm_{j}.
```

For the entry logarithms, at each positive weight the coefficient bound applies, including equality at the pivot. The identity entries contribute zero. Hence

```text
∑ w_{ji}log|(c_{i})_{j}|≤∑a_{i}(1−b_{i})−∑a_{j}(1−u_{j})=∑a_{j}u_{j}−∑a_{i}b_{i}.
j,i:wji>0 i j j i
```

Adding the bounds gives ξ≤C(U,a) −y. This also covers zero increments, endpoint weights and the empty sequence.

## 7.3 Transport through a cut or an injection

Lemma 7.5 (Joining two eliminations). Let P,K be the outputs of a cut of S. Let V,V^{′} be arbitrary selected spaces in additional finite arities. Take eliminations on P⊕V and K⊕V^{′} with any parameters on their respective coordinates, giving (ξ_{1},y_{1}) and (ξ_{2},y_{2}). There is an elimination on S⊕V⊕V^{′} with those parameters, rearranged accordingly, giving

```text
ξ=ξ_{1}+ξ_{2}+Λ(π,S), y=y_{1}+y_{2}.
```

Proof. First omit V,V^{′}. Eliminate the J-coordinates according to the elimination on K, using zero coefficients into the I-coordinates. For a step q of that elimination, the corresponding map on the two blocks is p=1_{I}⊕q. With π^{′} the new projection, π^{′}p=π. Before the step write S_{∗} for the current space and K_{∗} for its second cut

<!-- Source PDF page 143 -->

space. The new cut outputs are P,qK_{∗}. Thus the dimension drop at this step equals the drop on K_{∗}. Since K_{π}(S_{∗}) =⊥_{I}⊕K_{∗}, (7.2) and block additivity give

```text
Λ(p,S_{∗})+Λ(π^{′},pS_{∗})=Λ(π,S_{∗})+Λ(q,K_{∗}).
```

Here π denotes the projection at the current arity. At the end of these steps projection from I⊔∅ is a bijection of coordinates, with zero loss. Substituting backwards proves that the loss so far is Λ(π,S) +ξ_{2}, even if infinite. Finish with the elimination on P . No new coefficients connect the blocks, so the row counts are unchanged and the real contributions add.

For the additional spaces, reindex S⊕V⊕V^{′} to place V with I and V^{′} with J. The outputs are P⊕V and K⊕V^{′}. This projection is the direct sum, up to reindexing, of π and the projection of V ⊕V^{′} onto V . The latter has zero loss because L_{ℓ} preserves external sums. The first part therefore gives the formula as stated.

Lemma 7.6 (Pulling an elimination back). Let g∈ Mat_{J×I}(ℤ) be injective on ℤ^{I} and take real parameters a_{i},b_{j} such that log|g_{ji}| ≤ a_{i}−b_{j} for g_{ji} ≠ 0. Let S ∈ 𝒮_{I} and let V be any selected space on additional coordinates with parameters c. An elimination on gS⊕V at (b,c) giving (ξ,y) yields one on S⊕⊥_{J}⊕V at (a,b,c) giving (ξ^{′},y^{′}) with

```text
ξ^{′}≥ξ+Λ(g,S), y^{′}≥y−s(g).
```

Moreover µ(gS) =µ(S).

Proof. An integral injection is injective on rational vectors by clearing denominators. It therefore has a rational left inverse by extending a basis of its image. This inverse acts on W -valued vectors too, proving the assertion on dimension.

Prepend the elimination of all I-coordinates in any order. On deleting i take coefficients −g_{ji} into the J-coordinates and zero elsewhere. These choices obey the parameter inequalities. Their composite is

```text
(x,z,w)↦−→(gx+z,w).
```

On the given space its image is gS⊕V . The composite has loss Λ(g,S) since, at each prime, its image on L_{ℓ}S⊕⊥_{J}⊕L_{ℓ}V is gL_{ℓ}S⊕L_{ℓ}V . By (7.2) its loss is at most the sum of the individual losses. As the composite preserves dimension on the given space and each step can only decrease dimension, every prepended drop is zero. The new rows in I have count one, and each old count m_{j} in J increases by d_{j} =#{i : g_{ji}≠0}. Since m_{j}+d_{j}≤m_{j}(1+d_{j}), the total additional penalty is at most ∑_{j}log(1+d_{j}) =s(g). The V rows are unchanged.

## 7.4 Uniform bounds and summability

The next bound allows an arbitrary extra selected space, even when its coordinates are mixed with those of S by the elimination. This uniformity lets us bound scores on many copies with the same constant per copy.

Proposition 7.7 (Replacement by steps). For each generated S there are a finite tuple U of generating steps, a real parameter vector a on that tuple and B∈ℝ with the following property. For every selected V in any finite arity with parameters c, every elimination on S⊕V at (0,c) giving (ξ,y) yields an elimination on (∏_{j}U_{j}) ⊕V at (a,c) giving (ξ^{′},y^{′}) with

```text
ξ^{′}≥ξ, y^{′}≥y+C(U,a)−B. (7.3)
```

For S^{⊕n}, n∈ℕ, one can use the repeated tuple and parameters with constant nB.

Proof. Use Lemma 7.1. For a step S take the singleton tuple itself, parameter zero and B=H_{bin}(µ(S)). For the empty power take the empty tuple and B=0. Coordinate bijections preserve the property. For S⊕T , first replace S with T⊕V as the extra space, then replace T with the already substituted tuple and V as the extra space. Reindexing is allowed between operations. The constants add since C adds under concatenation. This also proves the assertion on copies.

If S has the property, so do both its cut spaces. Indeed given an elimination on one cut space with V , use the zero coefficients and zero parameters on the other cut space, with no extra coordinates there. Its real contribution is zero. By Lemma 7.5 this yields an elimination on S⊕V with unchanged real contribution and no smaller loss. Apply the replacement for S.

<!-- Source PDF page 144 -->

Finally suppose that S has data (U,a,B) and g is as in Lemma 7.6. Put r=logmax(1,M(g)). Starting on gS⊕V at (0,c), pull back to S⊕⊥_{J}⊕V at (r,0,c). Here and below a scalar on a block means the corresponding constant parameter vector. The loss has not decreased and the real contribution is at least y−s(g). Translate every parameter by −r, apply (7.3) to S with extra space ⊥_{J}⊕V , then translate all parameters back by r. With U_{∗}=∏_{j}U_{j}, the final real contribution is at least

```text
y−s(g)−r(µ(S)+µ(V))+C(U,a)−B+r(µ(U_{∗})+µ(V))
=y+C(U,a+r)−B−s(g)−rµ(S).
```

The final tuple appends |J| copies of ⊥_{1} at zero parameter to U at a+r. These are generating steps with zero cost. Thus the new constant is B+s(g) +rµ(S). This completes the induction.

Corollary 7.8 (Finiteness of all generated losses). Let S be generated, and take B from Proposition 7.7. For every n∈ℕ, tuple U of generating steps and real vector a on that tuple, an elimination on S^{⊕n}⊕∏_{j}U_{j} at (0,a) satisfies

```text
ξ<∞, ξ+y−C(U,a)≤nB.
```

In particular for every integral t the sum Λ(t,S) is finite, each δ_{ℓ}(t,S) is finite and the real series of weighted losses converges absolutely to Λ(t,S).

Proof. Replace S^{⊕n} using Proposition 7.7. The result is a product of steps, with cost equal to the replacement tuple’s cost plus C(U,a). Apply Lemma 7.4 and subtract the replacement tuple’s cost. This proves the two bounds.

For a cut on a generated space, join the two eliminations with all coefficients and parameters zero by

Lemma 7.5. The result has loss at least that of the projection. Its loss is finite by the bounds just proved with n=1 and the empty auxiliary tuple. For an arbitrary t, its graph map i : x↦→ (tx,x) has an integral left inverse. The space iS is generated and Λ(t,S) ≤Λ(π,iS) +Λ(i,S) =Λ(π,iS) by Lemma 7.2. This proves finiteness. Each logℓ is strictly positive and the terms are nonnegative, so each local size is finite and the ordinary sums of real terms increase over finite prime sets to the claimed value.

## 7.5 A bound for a balanced matrix inequality

We use the following supremum to express bounds uniform over all auxiliary tuples. No attainment is needed.

Definition 7.9 (Normalized score). For generated S set

```text
𝒫(S)=sup{ξ+y−C(U,a)},
```

where the supremum takes all finite tuples of generating steps, all real parameters a on them, and all eliminations on S⊕∏_{j}U_{j} at (0,a). We allow the empty tuple.

Lemma 7.10 (Score inequalities). The score is invariant under coordinate bijections, and with the constant of Proposition 7.7 one has 0≤𝒫(S^{⊕n}) ≤nB for n∈ℕ. For generated spaces S,V,V^{′} and any tuple U of generating steps,

$$
\begin{aligned}\mathscr P(S\oplus V)&\ge\mathscr P(S)+\mathscr P(V),\\\mathscr P\left(S\oplus\prod_j U_j\right)&\le\mathscr P(S)+H(U).\end{aligned}
$$

For a cut of S into P,K one has

```text
𝒫(S⊕V ⊕V^{′})≥𝒫(P⊕V)+𝒫(K⊕V^{′})+Λ(π,S). (7.4)
```

For g injective on the integral coordinate module and R∈ℕ, R≥max(1,M(g)), one has

```text
𝒫(S)≥𝒫(gS)+Λ(g,S)−µ(S)logR−s(g). (7.5)
```

<!-- Source PDF page 145 -->

Proof. Reindexing preserves each set of scores. Zero coefficients with no auxiliary tuple give a nonnegative score, and the upper bound is Corollary 7.8. For (7.4) choose any eliminations in the two suprema on the right. Include their respective auxiliary products in the extra spaces in Lemma 7.5, and concatenate their tuples on the left. The costs subtract additively. Taking independent suprema gives the inequality, since each supremum is finite and its values can be approached arbitrarily closely. For the first displayed inequality take the cut of S⊕V into its two factors, with empty extra spaces. For the second, move U from the given space into the auxiliary tuple, at zero parameters. The normalized value decreases by exactly H(U).

To prove (7.5), take any elimination contributing to 𝒫(gS), with auxiliary tuple U at a. Apply Lemma 7.6 with parameter r=logR on the source block and zero on the target. This adds at least Λ(g,S) to the loss and subtracts at most s(g) from the real contribution. Shift all parameters by −r to put the source at zero. The real contribution decreases by r(µ(S) +µ(∏_{j}U_{j})), while the auxiliary cost decreases by rµ(∏_{j}U_{j}). The extra zero space on the target block is a product of bottom steps, of cost zero even at parameter −r. Thus the new normalized value is at least the old value plus Λ(g,S) −s(g) −rµ(S). Take the supremum.

In (7.4) the two terms on the right are separate. For the balanced inequality we will need a bound involving the score of their external sum. We obtain it by applying cuts to successive copies.

Lemma 7.11 (Successive cuts). For generated Z with cut outputs P,K and integer L≥1,

```text
𝒫(Z^{⊕L})≥(L−1)𝒫(P⊕K)+LΛ(π,Z).
```

Proof. For q∈ℕ put f_{q}=𝒫(P⊕Z^{⊕q}). In (7.4) cut one Z with extra spaces Z^{⊕q} on the first side and P on the second. Reindexing gives

```text
f_{q+1}≥f_{q}+𝒫(K⊕P)+Λ(π,Z).
```

Starting with f_{0} = 𝒫(P ) ≥ 0 and adding the inequalities for 0 ≤ q < L−1 bounds f_{L−1} below by (L−1)(𝒫(K⊕P ) +Λ(π,Z)). One more cut, with extra spaces Z^{⊕(L−1)} and the empty power, gives 𝒫(Z^{⊕L}) ≥f_{L−1}+𝒫(K) +Λ(π,Z). Discard 𝒫(K) ≥0. For L=1 only this last cut is used.

Proposition 7.12 (Balanced inequality). Let S be generated, g integral and injective on the integral coordinate module, with two output blocks and entries of absolute value at most R∈ℕ, R≥1. Write Z=gS and cut it into P=πZ and K=ι^{−1}Z. Suppose some tuple U of generating steps and some generated T satisfy

```text
(P⊕K)⊕∏U_{j} equals S⊕T uptoacoordinatebijection.
j
```

Then

```text
v:=Λ(g,S)+Λ(π,Z)−µ(S)logR−s(g) ≤ H(U).
```

Proof. Put h=H(U) ≥0. Repeat the given bijection on N copies, N≥1. By Lemma 7.10, adjoining T^{⊕N} does not lower the score, whereas adjoining the repeated product of steps increases it by at most Nh. Thus

```text
𝒫^{(}(P⊕K)^{⊕N)}≥𝒫(S^{⊕N})−Nh.
```

Reorder the outputs of Z^{⊕N} into two blocks according to the original cut. Its cut outputs are P^{⊕N},K^{⊕N} since projection and the zero fiber act on each copy separately. Its projection loss is NΛ(π,Z) by block additivity. Applying Lemma 7.11 to that cut yields, for L≥1,

```text
𝒫(Z^{⊕NL})≥(L−1)^{(}𝒫(S^{⊕N})−Nh^{)}+NLΛ(π,Z).
```

Use (7.5) with the block diagonal matrix of NL copies of g. It is injective, with the same entry bound, with s-value NLs(g) by the row counts, and with loss NLΛ(g,S). Since µ(S^{⊕NL}) =NLµ(S), we obtain

```text
𝒫(S^{⊕NL})≥(L−1)𝒫(S^{⊕N})+NL(v−h)+Nh.
```

All block operations above also apply to zero-dimensional spaces.

Write p_{N}=𝒫(S^{⊕N} )/N. The replacement bound gives 0≤p_{N}≤B with B independent of N, whereas

```text
p_{NL}≥(1−1/L)p_{N}+v−h.
```

<!-- Source PDF page 146 -->

If v>h, choose an integer k≥1 with k(v−h) >2B and set L=2k. Iterating at N=1,L,...,L^{k−1} gives

```text
k∑−1
p_{L}k≥(v−h) (1−1/L)^{j}≥(v−h)k/2>B,
j=0
```

since (1−1/L)^{j}≥1−j/L≥1/2 by Bernoulli’s inequality. The contradiction proves the bound.

## 7.6 Combining inequalities in the Grothendieck group

Definition 7.13 (Formal lower bounds). Let ℬ be the commutative monoid of classes [S] of generated spaces modulo coordinate bijections. Addition is external sum and zero is the class in empty arity. Use representatives on [n] for n∈ℕ, so the classes form a set. Write j : ℬ→𝒦 for its map into the Grothendieck group.

Call (a,b,v) a matrix bound if some generated S, integral injection g into two blocks and integer R≥ max(1,M(g)) give

```text
a=[S], b=[πgS]+[ι^{−1}gS],
v≤Λ(g,S)+Λ(π,gS)−µ(S)logR−s(g).
```

Call (u,h) a step bound if u=[∏_{j}U_{j}] and h=H(U) for a tuple of generating steps. Let 𝒞 ⊆𝒦 ×ℝ consist of

$$
\big(j(b+u)-j(a+t),\gamma\big),\qquad t\in\mathscr B,\qquad\gamma\le v-h,
$$

for such matrix and step bounds.

The monoid operations are well defined since a pair of bijections induces a bijection on the disjoint union, and the canonical block rearrangements implement the commutative monoid laws. We recall why a stabilization is allowed in testing equality in 𝒦 . The group can be constructed from pairs in ℬ^{2}, with (a,b) equivalent to (a^{′},b^{′}) if some c satisfies a+b^{′}+c=a^{′}+b+c. This relation is reflexive and symmetric. For a second such equality between (a^{′},b^{′}) and (a^{′′},b^{′′}) with auxiliary element c^{′}, add the equalities and use a^{′}+b^{′}+c+c^{′} as auxiliary element for the outer pair. Addition of pairs respects the relation, swapping the entries gives the inverse, and j(a) is represented by (a,0). In particular

```text
j(a)=j(b) ⇐⇒ a+c=b+c forsomec∈ℬ. (7.6)
```

Lemma 7.14 (Addition of bounds). Matrix bounds and step bounds are closed under componentwise addition and include their respective zero tuples. Consequently 𝒞 is a submonoid. In particular the following are matrix bounds.

(i) For any integral injection g and generated S,

$$
\big([S],[gS],\Lambda(g,S)-\mu(S)\log M(g)-s(g)\big).
$$

(ii) For any cut of generated S in arity I⊔J,

$$
\big([S],[P]+[K],\Lambda(\pi,S)-(|I|+|J|)\log 2\big).
$$

For every c∈ℬ there is a real w with (c,c,w) a matrix bound.

Proof. The empty and concatenated tuples work for step bounds. The empty matrix on the empty power with R=1 gives the zero matrix bound. For two matrix bounds with a common R, take the block diagonal injection and reorder rows to group both first outputs together and both second outputs together. Each cut space becomes the sum of the respective two cut spaces. The two losses add by Lemma 7.2, the dimensions add and the row counts contributing to s form the concatenation of the two original lists.

To obtain a common bound on entries, replace (g,R) by (qg,qR) for any positive integer q. The rational image and cut do not change, nor does s(g). By Lemma 7.2 the first loss increases by µ(gS) logq=µ(S) logq, exactly the increase of the term subtracted for the entry bound. Thus two original bounds R_{1},R_{2} may both be replaced by R_{1}R_{2}. Addition in 𝒞 now follows by adding the witnesses, including the arbitrary t.

For (i) use the empty second block and R=max(1,M(g)). Projection merely reindexes, and logR= logM(g) also for M(g) =0 by the convention on log0. In this case injectivity forces the source to be empty. For (ii) use the identity injection with R=1. It has loss zero and each row contributes log2. Applying (i) to the identity on a representative of c gives the last assertion.

<!-- Source PDF page 147 -->

Lemma 7.15 (Exclusion of a positive bound at zero). If (0,γ) ∈𝒞 , then γ≤0.

Proof. Take witnesses as in Definition 7.13. If b+u=a+t in the monoid, a coordinate bijection identifies the corresponding representatives. The balanced inequality of Proposition 7.12 gives v≤h.

In general (7.6) gives only b+u+c=a+t+c. For every n≥1 this implies

```text
n(b+u)+c=n(a+t)+c.
```

Indeed, starting with the left side one replaces one copy of b+u at a time together with the same c, retaining that c after each replacement. Choose a fixed matrix bound (c,c,w) by Lemma 7.14. The bounds (na+c,nb+c,nv+w) and (nu,nh) now satisfy the exact monoid equality with nt on the right. The preceding case gives nv+w≤nh for every n≥1. Dividing by n and passing to the limit yields v≤h, whence γ≤0.

## 7.7 The six inequalities and renaming symmetry

Definition 7.16 (Elementary bounds). Let V =ℤ^{(ℬ)} be the free abelian group on ℬ, with basis e_{a} and map e_{a}↦→j(a) into 𝒦 . In V ×ℝ form the submonoid M_{0} generated by the following six families of pairs (z,γ). Here a,b range over ℬ, U over 𝒰, and S over generated spaces. In the fifth row g is an integral injection. In the last row P,K are the outputs of the cut of S on I⊔J.

```text
(z γ)/(−e_{a} 0)
e_{[U]} −H_{bin}(µ(U))
e_{a+b}−e_{a}−e_{b} 0
e_{a}+e_{b}−e_{a+b} 0
e_{[gS]}−e_{[S]} Λ(g,S)−µ(S)logM(g)−s(g)
e_{[P]}+e_{[K]}−e_{[S]} Λ(π,S)−(|I|+|J|)log2
```

The action of G on spaces induces h[S]=[hS] and he_{a}=e_{ha}. Enlarge M_{0} to the submonoid M by adjoining

$$
\big(\pm(e_{ha}-e_a),0\big)\qquad(h\in G,\ a\in\mathscr B).
$$

Lemma 7.17 (Full projection and consistency). The projection of M onto V is surjective, and (0,γ) ∈M implies γ≤0.

Proof. Already M_{0} projects onto every −e_{a}. To reach e_{[S]} use the induction of Lemma 7.1. The second row supplies all steps. Given e_{a},e_{b} in the projection, adding the third row to their sum gives e_{a+b}. Reindexing leaves classes unchanged. The fifth row added to e_{[S]} supplies the positive vector for an injected space. The last row added to e_{[S]} supplies e_{[P]}+e_{[K]}. Adding a negative basis vector for either summand gives the other. This includes the empty power by the cut used in Lemma 7.1. Finite sums of the two signs of basis vectors generate all of V .

The map V ×ℝ→𝒦 ×ℝ induced by e_{a}↦→j(a) and the identity on ℝ takes M_{0} into 𝒞 . Indeed, in order, the first family uses t=a with the zero bounds, the second uses the singleton step bound, and the next two map to (0,0) because j is additive. The last two use Lemma 7.14 with the empty step tuple and t=0. Thus (0,γ) ∈M_{0} implies γ≤0 by Lemma 7.15.

For h∈G and admissible x, the image of F_{x}(a) under h is F_{hx}(a). The transported path is admissible on a block containing the support of x and the block of h. The action preserves generation since it commutes with the operations on spaces. It commutes with coordinate bijections and with external sums, which are intersections of inverse images by projections. This justifies the action in Definition 7.16. Dimensions and losses are preserved, the latter by Lemma 7.2. It follows that (z,γ) ∈M_{0} implies (hz,γ) ∈M_{0}.

Suppose now that (0,γ) ∈M. There is (z,γ) ∈M_{0} with z a finite integral combination of differences e_{ha}−e_{a}. All the renamings used in these differences lie in a finite subgroup H of G, since they act on the words of the union of finitely many finite blocks. If the sum is empty take H={1}. For each such h,

```text
∑k(e_{ha}−e_{a})=0
k∈H
```

by the bijection k↦→kh of H. Hence adding the translates of (z,γ) by H gives (0,|H|γ) ∈M_{0}. Since |H|>0, the bound for M_{0} proves the result.

<!-- Source PDF page 148 -->

## 7.8 Separation and construction of the degree

We give the algebraic separation argument. It uses the order completeness of ℝ and requires no topology on the group of coefficients.

Lemma 7.18 (Separation for an additive monoid). Let V_{0} be an abelian group. Suppose M^{′}⊆V_{0}×ℝ is an additive submonoid projecting onto V_{0} such that every (0,t) ∈M^{′} satisfies t≤0. There is an additive map f : V_{0}→ℝ with t≤f(v) for every (v,t) ∈M^{′}.

Proof. Order by inclusion the submonoids containing M^{′} with the same restriction over zero. Every nonempty chain has its union as an upper bound, since each pair of members of the union is in one common submonoid of the chain. The empty chain has upper bound M^{′}. Zorn’s lemma gives a maximal such submonoid N.

For each x∈V_{0}×ℝ at least one of x,−x belongs to N. Otherwise adjoining x produces u+kx=(0,ϵ) with u∈N, k∈ℕ, ϵ>0. Here k≥1 since N already excludes (0,ϵ). Adjoining −x gives u^{′}−k^{′}x=(0,ϵ^{′}) with u^{′}∈N, k^{′}≥1 and ϵ^{′}>0. Therefore k^{′}u+ku^{′}=(0,k^{′}ϵ+kϵ^{′}) ∈N, a contradiction.

Define f(v) =sup{t : (v,t) ∈N}. Every fiber is nonempty by surjectivity, and any (−v,s) ∈N bounds the fiber at v above by −s. Hence f is finite. Addition of pairs and independent approximation of two suprema give f(v+w) ≥f(v) +f(w), and f(0)=0. In particular f(−v) ≤−f(v). For every t>f(v), the pair (v,t) is excluded, so (−v,−t) ∈N. Letting t decrease to f(v) yields f(−v) ≥−f(v). Applying superadditivity to −v,−w now gives the reverse additive inequality. Thus f is additive and dominates all pairs in N, including M^{′}.

Theorem 7.19 (Existence of an invariant Arakelov degree). Every arithmetic object A admits a degree d in the sense of Definition 2.17. More precisely there is an additive f : V →ℝ invariant under G and satisfying f(z) ≥γ for all six families in Definition 7.16. One may take d(S) =f(e_{[S]}) on generated spaces and d(S) =0 elsewhere.

Proof. Apply Lemma 7.18 to M using Lemma 7.17. Both signs of e_{ha}−e_{a} have lower bound zero, so f(e_{ha}) =f(e_{a}). Additivity extends invariance to all of V . The stated choice of d is defined for every rational selected space, and coordinate invariance on generated spaces follows from their classes. The first two families give d(S) ≤0 and d(U) ≥−H_{bin}(µ(U)). The two opposite bounds for e_{a+b}−e_{a}−e_{b} give d(S⊕T ) =d(S)+d(T ). The last two families give

```text
d(gS)−d(S)≥Λ(g,S)−µ(S)logM(g)−s(g),
d(πS)+d(ι^{−1}S)−d(S)≥Λ(π,S)−(|I|+|J|)log2.
```

All spaces in these inequalities are generated by Lemma 7.1 whenever their inputs are generated. The required summability is Corollary 7.8. This proves every degree law from the arithmetic object axioms alone.
