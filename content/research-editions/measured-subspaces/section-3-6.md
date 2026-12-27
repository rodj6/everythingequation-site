<!-- Source PDF page 35 -->

## 3.6 Two finite dyadic simulations

Definition 3.14 (Dyadic simulation). For a finite directed multigraph and nonnegative integer edge lengths l_{e}, a sign contraction is the integer array

```text
U(x)= ∑ ∏A_{v}(x_{v},(z_{e})_{eincidenttov})
z∈∏_{e}[2^{l}e]^{v}
```

<!-- Source PDF page 36 -->

on finite vertex alphabets, with all tables taking values in {−1,0,1}. Repeated edges have separate labels. A loop has just one label.

A dyadic simulation of an integer array B with parameters (J,L,H,A,b) ∈ℕ^{5} means an identity

```text
B= ∑2^{hj}U_{j}+2^{−L}E+2^{H}Z, −L≤h_{j}<H, h_{j}∈ℤ, ‖2^{−L}E‖_{∞}≤2^{−A}, ‖Z‖_{∞}≤2^{b},
j∈[J]
```

with E,Z integral and U_{j} chosen from the designated contractions. We use two assertions.

(i) Cycle. For each integer ρ≥1 there exist n_{0},β∈ℕ such that for integers C,C^{′}≥1 and n≥n_{0}(C+C^{′})^{3},

the array D_{n} has a simulation with

$$
\left(2^{\lfloor n/\rho\rfloor},(C+\beta)n,C'n,Cn,\beta n\right).
$$

Each contraction uses the four side wires of Definition 3.1, with its own split.

(ii) Permutation. There is K∈ℕ such that for any ν,k_{0}∈ℕ one can choose k≥k_{0}, D>0, β,l∈ℕ and a

spanning list (g_{i})_{i∈[D]} of 𝔽^{k}_{2} with D^{ν}≤2^{k}, D≤β, lD≤Kβ. There are n_{0},b∈ℕ such that for integers C,C^{′}≥1 and n≥n_{0}(C+C^{′})^{3}, every permutation π of 𝔽^{k}_{2} admits a simulation of

```text
B_{π}(x)=1_{{∀v,x}+_{v=x}−_{πv}}, x_{v}=(x^{−}_{v},x^{+}_{v})∈[2^{βn}]^{2}
```

with parameters ^{(}(C+C^{′}+b)n, (C+b)n,C^{′}n,Cn,bn^{)}. The edges are (v,v+g_{i}) indexed by (v,i) and all lengths are ln.

Proposition 3.15 (Consequences of abundance). Abundance implies both assertions of Definition 3.14. One can take β=5 in the cycle assertion and K=5 in the permutation assertion.

Proof. By Proposition 3.13 and Theorem 3.12(i), strict four-point existence fails for 𝒪_{3}. We first describe the rounding used in both cases. Suppose |B|≤1 entrywise and 2^{−H}B is approximated modulo integers to 2^{−H−A−1} by ∑_{j}2^{−ej}U_{j}, with e_{j}≥0, ∑_{j}‖U_{j}‖_{∞}≤2^{q}, H≥1. Multiply by 2^{H}. Any terms with e_{j}=0 join the multiple of 2^{H}, and terms with H−e_{j}<−L cost at most 2^{q−L−1}≤2^{−A−1} if L≥A+q. The residual is integral after scaling by 2^{L}. The new integer multiple has coefficient bounded by 2^{q}+2≤2^{q+2} by using just the retained terms in the identity.

For the cycle apply Theorem 3.12(iii) with η = (log2)/(2ρ), exponent 2(C+C^{′}) and θ =2^{−C′n}. By increasing n_{0} require n≥ρ, so e^{ηn} ≤2^{⌊n/ρ⌋}. The error is at most 2^{−(C+C′)n−1}. Use q =3n since each contraction is bounded by 2^{2n} and there are at most 2^{n} of them. The indicated β suffices, with zero terms as padding.

For the permutation assertion every cubic-monotone value on a finite nonempty set has a distance that is a nonnegative combination of cut distances δ_{S}(v,w) =|1_{S}(v) − 1_{S}(w)|. Indeed pull back to every four positions, allowing repetitions. With a root o, the symmetric kernel K(v,w) = (d(v,o) +d(w,o) −d(v,w))/2 satisfies 0≤K(v,w) ≤min(K(v,v),K(w,w)) by the triangle inequality, and K(v,w) ≥min(K(v,u),K(u,w)) by the four-point bound. For t>0, on the active set K(v,v) ≥t the condition K(v,w) ≥t is an equivalence relation. Sum δ_{S} over its classes and integrate in t. This gives K(v,v) +K(w,w) −2K(v,w) =d(v,w), a finite combination since only finitely many thresholds occur.

Put a=2ν+k_{0}+1, k =a^{2}, D =β =4^{a}. Take all outer products g_{i} =uv^{T} of pairs in (𝔽^{a}_{2})^{2}, with multiplicities. They include the matrix units, and 2aν≤a^{2}. For a nonzero binary matrix ξ, the character (−1)^{⟨ξ,gi⟩} has mean at most 1/2, since the average over v is zero unless ξ^{T}u=0. Here the pairing is entrywise over 𝔽_{2}. Thus for any subset S of the M=2^{k} vertices,

```text
∑δ_{S}(v,v+g_{i}) ≥ D|S|(1−|S|/M) ≥ (D/2)min(|S|,M−|S|).
v,i
```

Indeed with f= 1_{S} the left side is the sum of the squared differences of f. The characters form an orthogonal basis since summing a nontrivial character over the group gives zero by translation. On the orthogonal complement of constants the averaging operator has eigenvalues at most 1/2. Apply twice D times the quadratic form of identity minus that operator to f.

<!-- Source PDF page 37 -->

A permutation crosses any cut at most 2min(|S|,M −|S|) times. Consequently β∑_{v}d(v,πv) ≤ 4∑_{v,i}d(v,v+g_{i}). The permutation indicator with β bits per symbol is a restriction of the permutation edge equalities, using a local equality at a fixed point. The supply tensor consists of the edge equalities of four bits each, with separate incident registers at each vertex. Loops can be summed over a single free register. The cut bound and Lemma 3.3 and Proposition 3.6 give comparison of demand to supply. At rate log 2, exponent 2(C+C^{′}) and multiplier 2^{−C′n} this gives at most 2^{n} sign contractions with lengths 4n. Take the maximum onset coefficient over the finitely many permutations. With q=(4MD+1)n the preceding rounding works for b=4MD+3. For each fixed exponent combine all its contractions by appending n bits to every edge label. Require their equality at each vertex. The graph is connected since the list spans, and the common extra label selects a summand, with unused labels contributing zero. Thus one contraction per exponent suffices and l=5, as asserted.

## 3.7 Truncation and rank in the finite obstruction

The two simulations have different roles. Permuting wires will let a fixed family of tables describe many computations. A four-cycle replacement will be used inside the computation of those same tables. For the contradiction we need control of the error even in a product of many replacements. A small real error multiplied by a large multiple of a power of two need no longer be small modulo integers.

Definition 3.16 (Successive truncations). In the remainder of this section work in the Laurent ring ℛ= ℤ[t^{±}_{j}^{1} : j∈ℕ]. Use a positive integer D, caps H_{j}∈ℕ and two precision parameters s,∆∈ℕ. Throughout the finite construction, widths, lengths, bit counts, sizes, caps, error precisions, count cutoffs and the parameters in the norm and divisibility bounds are nonnegative integers unless otherwise specified. Context rank bounds λ may be arbitrary nonnegative reals. For f=∑_{e}c_{e}t^{e}, write S_{j}(e) =∑_{ℓ≤j}e_{ℓ}, S(e) =∑_{ℓ}e_{ℓ}, and put

```text
∑ ∑ ∑
‖f‖_{D}= |c_{e}|2 ℓ^{|eℓ|/D}, [f]_{i}= c_{e}2^{−S(e)}.
^{e} 0<Sj(e)≤^{e}Hj(j<i)
```

Thus [f]_{0}= ev(f) is evaluation at all t_{j}=1/2. Say f has width at most i when it uses only t_{0},...,t_{i−1}. Use these operations entrywise on arrays. Write a≃_{η}b if dist(a−b,ℤ) ≤η, also entrywise. The separation rank of a matrix over ℛ is the least length of a decomposition ∑_{ℓ}u_{ℓ}(x)v_{ℓ}(y) over that ring.

The norm is subadditive and submultiplicative by the triangle inequality on coefficients and on exponents. For width at most i, i≥1, we have |[f]_{i}|≤‖f‖_{D} and 2^{Hi−1}[f]_{i}∈ℤ. If f has width at most i+1 we have

```text
[f]_{i}≃_{2}−H_{i‖f‖D}[f]_{i+1}.
```

Indeed the terms newly dropped with S_{i}≤0 are integral, and those with S_{i}>H_{i} contribute at most the stated error. For i≥1, width at most i and H_{i−1}≤H_{i} the extra truncation does nothing. Also [fg]_{i}=[f]_{i} ev(g) whenever g uses only t_{j} with j≥i.

Lemma 3.17 (Interpolation). For h,i∈ℕ and a matrix F over ℛ of width at most i, separation rank at most a, and entry norms at most 2^{h}, we have rk_{ℚ}[F]_{i}≤(2Dh+1)^{i}a.

Proof. Any nonzero coefficient has absolute value at least one. Hence each of its exponents lies in [−Dh,Dh]. Specialize the unused variables to one, including in the separation factors. In each of the first i variables choose 2Dh+1 distinct nonzero rationals. Evaluations on the product grid determine any entry linearly, by ordinary polynomial interpolation after multiplication by ∏_{j<i}t^{Dh}_{j}. Consequently the linear functional [·]_{i} on this space is a linear combination of the grid evaluations with the same coefficients for all entries. Each evaluation preserves a decomposition of length at most a. Add the ranks.

Definition 3.18 (Replacement inside a contraction). A cell F (z,a,b) has a control z∈Z and two face labels a,b∈U, all finite. A context L_{xy}(z,a,b) has arbitrary finite outer row and column sets. Write L∗F for the matrix obtained by summing LF over z,a,b. The context has bounds (i,c,λ) if its width is at most i, if ∑_{z,a,b}‖L_{xy}(z,a,b)‖_{D}≤2^{c} for each x,y, and if both matrices with groupings

```text
(x,a)|(y,z,b) and (x,z,a)|(y,b)
```

<!-- Source PDF page 38 -->

have separation rank at most λ. A replacement F→F^{′} at (h,i,k,c) means that for every such context and every λ there is a rational matrix A satisfying

```text
[L∗F]_{i}≃_{2k2}−s[L∗F^{′}]_{i+k}+A, ‖A‖_{∞}≤k2^{h+1},
rkA≤kρ(h,i+k)λ|U|2^{−∆}, ρ(h,j)=2(2Dh+1)^{j}.
```

In the scalar case |U|=1 we suppress the face labels.

Lemma 3.19 (Local replacement rules). Take i≥1.

(i) Suppose a cell is a sum over y of terms L_{y}∏_{v∈V}I_{yv}, where |V|≤u, each I_{yv} is an indicator, the L_{y} have

width at most i and ∑_{y}‖L_{y}‖_{D}≤2^{m} at each cell entry. For each indicator there are three polynomials P_{0},P_{−},P_{+} in t^{±}_{i}^{1} with norms at most 2^{d} whose evaluations p_{0},p_{−},p_{+} satisfy

```text
p_{0}+p_{−}+p_{+}=I_{yv}, |p_{−}|≤2^{−e}, p_{−}∈2^{−b}ℤ, p_{+}∈2^{ζ}ℤ.
```

Expand the product of the three-term sums of polynomials. Retain words with at most σ minus signs and at most σ plus signs. Using that sum in place of the indicator product gives a replacement at (h,i,1,c) with A=0 if, for some H∈ℕ,

```text
H_{i−1}≤H≤H_{i}, c+m+u(d+2)+s≤H,
H+2u≤eσ, H+bu≤ζσ.
```

(ii) Suppose H_{i−1}≤H_{i}=h and F=F^{′}+E_{1}+E_{2} with all terms of width at most i. Suppose each E_{j} has

entry norms at most 2^{h−c} and separation rank at most |U|2^{−∆}, using a| (z,b) for E_{1} and (z,a) |b for E_{2}. Then F→F^{′} is a replacement at (h,i,1,c).

(iii) Consecutive replacements with fixed h,c compose by adding their lengths k. One may reindex controls by

an arbitrary map. These operations preserve the option of zero correction if all initial replacements have this option. One may also multiply the two sides of a scalar replacement by 1_{{a=b}} to give it a pair of faces.

Proof. For (i) fix the outer row and column. Combine the context with the weights L_{y}, including the cell indices in y. The resulting weights W_{y} have ∑_{y}‖W_{y}‖_{D}≤2^{c+m}. Put ℓ_{y}=[W_{y}]_{i}, so ∑_{y}|ℓ_{y}|≤2^{c+m} and 2^{H}ℓ_{y} is integral.

First discard the evaluated words with more than σ minus signs, regardless of plus count. Group by the exact subset of minus positions. In every other position the two remaining terms sum to I_{yv}−p_{−}, of absolute value at most two. Thus the whole discarded sum before weighting, for each y, has absolute value at most 2^{2u−eσ}≤2^{−H}. This grouping avoids any size estimate on p_{+}. Of the remaining words, discard those with more than σ plus signs. Since p_{0}=I_{yv}−p_{−}−p_{+} also lies in 2^{−b}ℤ, each of these products lies in 2^{ζσ−bu}ℤ⊆2^{H}ℤ. After weighting, the latter discard contributes an integer and the former at most 2^{−s}. The retained polynomial sum with weights W_{y} has norm at most 2^{c+m}(3·2^{d})^{u}. Its ith evaluation is the retained weighted sum since t_{i} is fresh. The extra truncation costs another 2^{−s} modulo integers.

For (ii), expand the first context factorization together with the factorization of E_{1}. Each product of a pair of rank-one terms separates into a sum over a on the row side and a sum over z,b on the column side. Thus L∗E_{1} has separation rank at most λ|U|2^{−∆}. The other cut works for E_{2}. Both contracted matrices have entry norms at most 2^{h}. Take A=[L∗E_{1}]_{i}+[L∗E_{2}]_{i} and use Lemma 3.17. The extra truncation on L∗F^{′} is exact.

For (iii) the original context qualifies at every later width. Add the correction matrices, using monotonicity of ρ and the triangle inequality modulo integers. For a control map, sum the context over each fibre, which is a linear operation on one side of each cut. For the identity on faces, the scalar context becomes ∑_{a∈U}L_{xy}(z,a,a). Its rank on either cut is at most |U|λ by fixing a first. Its norm budget is unchanged.

The simulations in Definition 3.14 give exactly the three kinds of terms in (i). For a single binary-valued entry of a simulated tensor take

```text
P_{0}=∑U_{j}t^{−}_{i}^{hj}, P_{−}=Et^{L}_{i}, P_{+}=Zt^{−}_{i}^{H}.
j
```

<!-- Source PDF page 39 -->

One can take (e,b,ζ) = (A,L,H) in that rule. If ∑_{j}|U_{j}|≤2^{q}, respective bounds on the three norms are 2^{q+max(L,H)/D}, 2^{L−A+L/D} and 2^{b′+H/D}, where 2^{b′} bounds |Z|. These estimates use a single monomial for each error. Writing its integer coefficient in binary instead gives a sum of signed monomials, because replacing 2^{j}t^{p}_{i} by t^{p}_{i}^{−j} preserves evaluation. Such a change must be made before the new truncation, and with its own norm bound.

Lemma 3.20 (Replacing a line of cells). Fix finite sets Γ,Ω,O,U with |Γ|,|Ω|≤2^{g} and bijections e_{j} : Ω→O×U for j∈[B]. Form a matrix

```text
ℒ(F)_{xy}=∑ ∑ L_{γ}(x,ω_{0})R_{γ}(y,ω_{B})∏F_{j}(γ,o_{j},o^{′}_{j},a_{j},b_{j})
γ∈Γ ω0,...,ωB∈Ω j<B
```

where (o_{j},a_{j}) =e_{j}(ω_{j}) and (o^{′}_{j},b_{j}) =e_{j}(ω_{j+1}). The first three arguments of F_{j} form its control. The two boundary tables and the old cells have width at most i. New cells F_{j}^{′} have width at most i+ (j+1)k. All table entries have norm at most 2^{m}. If each F_{j}→F_{j}^{′} is a replacement at (h,i+jk,k,c) and (B+2)(g+m) ≤c, then for r≥i+Bk

```text
[ℒ(F)]_{i}≃_{2Bk2}−s[ℒ(F^{′})]_{i+Bk}+A, ‖A‖_{∞}≤Bk2^{h+1},
rkA≤Bkρ(h,r)|Γ||Ω|2^{−∆}.
```

Proof. Replace from left to right. The context at j has the required width since the cells further right are still old. Summing all its entry norms over the control and the two faces, with x,y fixed, costs at most |Γ||Ω|^{B+1}2^{(B+1)m}≤2^{c}. The partial sums to the left and right have the form P_{γ}(x,o_{j},a_{j}) and Q_{γ}(y,o^{′}_{j},b_{j}), with context their product. For the first cut in Definition 3.18 sum over a copy of (γ,o_{j}), testing equality on the side with the control. For the second use (γ,o^{′}_{j}). Both ranks are therefore at most |Γ||O|. The face cost supplies the remaining factor |U|. Add the successive error and rank bounds. Also, for any complete line with entry norms bounded by 2^{m} the same count, now with B+2 factors, gives a norm bound 2^{(B+2)(g+m)}.

## 3.8 Encoding the truncated answer

The next step lets the computation itself supply the function to which the first simulation is applied. We specify exactly what it costs to remove the Laurent variables. All circuit sizes below count both auxiliary bits and constraints, using the larger of the two counts.

Definition 3.21 (Networks on translates). Take G=𝔽^{T}_{2} and a finite set I of input slots. A pure network of size at most Y uses at most Y auxiliary slots and Y factor templates. At each g∈G each template reads three bits in specified slots, input or auxiliary, at sites g+v with fixed offsets v. Its value is a sign in {−1,0,1} given by its table. Multiply all factors at all sites and sum over all assignments of the auxiliary bits. Repeated arguments are permitted.

A Laurent network additionally allows the following type of template. There is a common collection of tables indexed by ℓ, each reading a bits and returning ξt^{p}_{j(ℓ)} with ξ∈{−1,0,1}, |p|≤D and j(ℓ) <r. A template chooses its table, may apply a unary Boolean function to each argument, and may use one further bit, also with a unary function, to select the constant 1 in place of the table. Slots and offsets are again fixed.

A family indexed by P has a representation with α advice slots if a single network with these extra input slots gives the family on substituting a prescribed array of advice bits for each P . The array may depend on P and the site, independently of the ordinary inputs.

Lemma 3.22 (Putting the computation on the diagonal). An auxiliary bound used below is that 2^{j} records can be sorted with 2^{j}j(j+1)/4 comparison switches, each costing O(b^{′}+1) gates on records of b^{′} bits with binary keys. There are j(j+1)/2 parallel layers. In each layer the partners differ in one fixed address bit, with predetermined comparison directions.

Let b,w,h_{0},T ∈ ℕ. Suppose r ≥ 1, H_{0} = H_{r−1} = h = h_{0}2^{T} +1, and F_{P} has a Laurent network representation of size at most S with α advice slots. Suppose the total number of entries of all its Laurent tables is at most 2^{b} and 2D<2^{b}. Set

```text
S^{′}=10^{5}(S+2^{b})(b+1)^{3}, Z_{0}=S^{′}(b+1)+r(T+r+1)(w+r+1)+h_{0}.
```

<!-- Source PDF page 40 -->

Assume H_{j}<2^{w} for j<r and (S^{′}+1)2^{b+T}+D<2^{w}.

Use α+T or more of the ordinary input slots for freely prescribed bits d. Suppose the remaining input bits are filled from x,y∈Ω by a fixed rule so that on the resulting input ι(d,x,y) equality x=y is equivalent to invariance of these remaining slots under one fixed translation. If

```text
10(10^{5}Z_{0}+h_{0}+|I|)+T+1≤Y,
```

there is a single pure network U_{∗} of size at most Y such that for each P some d works for every x,y, giving, at u=ι(d,x,y),

```text
2^{−h}U_{∗}(u)=(1)/(2)1_{{x=y}}+[t^{h}_{0}F_{P}(u)]_{r}.
```

Proof. A two-input Boolean gate with specified Boolean output is a ternary indicator constraint. Summing over the output bit of each such gate introduces no multiplicity in a deterministic circuit. Constants, copies and unary gates also take at most one factor and one new bit. Thus all operations described below may be made inside a network. Temporary wires computed at a site can subsequently be read at a translate by changing the fixed offset.

Simultaneous lookup. Encode a table argument by its a bits together with its table index in b−a bits. If the collection is empty no lookup is needed. Encode its answer by two bits for the sign and b bits for p+D. The variable index is fixed by the template. We show that one can supply all answers, together with their enable bits, within size S^{′} per site, including the original network. Evaluating each table separately by listing all entries for every query would give the wrong product of sizes.

Divide the at most S queries at a site into batches of at most 2^{b}. For each nonempty batch place the 2^{b} constant answers, one per key with arbitrary values at unused keys, alongside the queries. Pad with copies of some query to 2^{b+1} records. Sort by key with constant records before requests at equal keys. Copy the last constant answer seen so far down the list using a chain of Boolean selectors, and undo the permutation on the answers by reversing all the switches with their previously computed settings. This gives precisely the requested answers, including at repeated keys.

For completeness a sorting circuit on 2^{d} records needs at most 2^{d}d(d+1)/4 comparison switches. Sort halves in opposite directions, then merge by comparing opposite positions, sending the smaller to the first half and recursively merging each half. To check the merge, threshold all keys at any cut, which commutes with comparisons. The ones in the resulting circular list occupy an interval. After comparing opposite entries the first half is all zeros if there are at most half ones, and otherwise the second half is all ones. The nonconstant half again has its ones in a circular interval, by projecting the shorter interval of ones or zeros onto the half circle. Induction proves merging at every cut and hence sorting. At depth zero no switches are needed. A merge at depth d>0 uses d parallel layers, first the highest address bit and then each lower bit in descending order. Both half sorts run in parallel. Thus sorting takes ∑^{d}_{i=1}i layers of 2^{d−1} switches with the asserted fixed partners.

Each record has at most 2b+3 bits. A comparison is obtained by tracking equality and strict order from the most significant bit, using at most ten gates per bit. Selecting between two bits takes at most four gates. Thus comparing, exchanging both records and routing answers back takes at most 100(b+1) gates per switch. The forward answer copy, key preparation and selection of the neutral answer (1,D) when disabled cost at most 100(b+1) more per record. The total list length over batches is at most 2(S+2^{b}). These bounds, including the original auxiliary slots and sign constraints, are within S^{′}. Equivalently we now have at most S^{′} templates, each giving a ternary sign and, where needed, a specified variable with an unsigned b-bit contribution minus D. A sign alone can have zero contribution.

Exponent sums. Append T advice bits giving the binary address of each site. For each variable add the unsigned contributions at that site. A full adder replacing three bits of the same weight by a sum bit and a carry bit takes at most seven Boolean gates. Compress each column to at most two bits this way, passing carries to the next column. Each such operation reduces the total bit count by one, so at most S^{′}b are needed over all variables. Add the two remaining words per variable with carry, using w bits. Now, for coordinate j=1,...,T , replace each sum by itself plus the sum at its translate by the jth unit vector. After j rounds this is the sum on a coset of the first j coordinate directions, so the final answers are identical at every site. The hypothesis on 2^{w} bounds all the unsigned partial sums. Subtract the known total offsets D times the number of contributions to each variable, also counting all sites. The resulting integers are the exponents of a term of F_{P} .

Add h at variable zero, accumulate the successive signed sums and test every cap and strict lower bound of

Definition 3.16. Use w+r+3 signed bits, sufficient since the magnitude of every sum is bounded by (r+1)2^{w}.

<!-- Source PDF page 41 -->

A failed test gives a zero factor. On success let q denote h minus the final sum. Then 0≤q≤h_{0}2^{T} . It remains to give this term multiplicity 2^{q}, as its sign has already been included.

Multiplicity. At the site of address v∈[2^{T}] let

```text
q_{v}=⌊q/2^{T}⌋+1_{{v<qmod2}T_{}}.
```

The first q_{v} of h_{0} additional bits are free and the others are forced to zero. Their total free count is q. For h_{0}>0 decode q_{v} into one indicator per possible value by splitting on successive bits in a binary tree with fewer than 2(h_{0}+1) leaves. A suffix disjunction supplies all the tests j<q_{v}. For h_{0}=0 no such bits are needed. The quotient and remainder are a split of the binary word. One comparison and an increment suffice. To check the size estimate, addition, subtraction or comparison on L bits uses at most 20(L+1) gates by carrying or borrowing one bit at a time. Apart from column compression there are at most r(T+10)+10 such operations of length at most w+r+T+3, with T≤w. The decoder, constraints and free slots cost at most 50(h_{0}+1). Including the original signs, copies, compression and all slots gives a bound 10^{5}Z_{0} on each count. For each assignment in the original sum this computes precisely the multiplicity of its monomial in 2^{h}[t^{h}_{0}F_{P}]_{r}, since the truncation is linear even when terms later cancel. All constraints are translates of fixed templates. Only the advice breaks the symmetry of the addresses.

Feeding in the program. Connect the α+T advice inputs to distinct slots of d, leaving the ordinary inputs of the computation, including those same slots of d, connected as before. A second pure computation tests the equality translation with at most |I| factors per site and has h_{0} free slots per site. Its value on the specified inputs is 2^{h−1}1_{{x=y}}.

To add the computations, use a selector bit at every site and enforce its equality along the T coordinate directions. There are exactly two choices for this common bit. Force every auxiliary bit of the inactive computation to zero. To switch off a ternary factor choose a triple where it takes a nonzero sign. Feed the factor three new bits, each constrained by one ternary test to equal the original argument when active and the chosen constant otherwise. Multiply by a unary sign, one when active and the chosen sign otherwise. An identically zero factor is just an indicator of inactivity. Thus the inactive branch contributes exactly one. Each original factor costs at most five factors and three new bits, and each original auxiliary bit at most one additional test. The bound on Y covers both branches and the selector. The resulting network is fixed before P is chosen. For each P fill the designated slots of d with its advice and the site addresses. Dividing the resulting identity by 2^{h} gives the claim.
