<!-- Source PDF page 87 -->

## F First integrals from strict contraction

As in the argument for Theorem 13.5, the filtration by orders of differentiation is used in a slope inequality

[6, 2, 7]. The application below arose in the subsequent comparison with [1]. It combines the filtration by words in the proof of Theorem 13.5 with the local estimates for logarithmic columns in the released source. In particular, see M48907, lines 50–59, for the volume and pivot conditions, and M57344, lines 32–79 and 90–157, for Cramer’s rule and the iteration of the local bound. We give the argument in full because the matrix changing the rows may depend on the entire finite test, and its entries need only belong to the ambient field.

Theorem F.1 (Qualitative first integrals). Use the rational chart P/k⊂K, admissible tests and frames of Section 14. Let v_{1},...,v_{r} be independent over P in Der_{k}(P,P ), with each [v_{a},v_{b}] in their P-span. Suppose there exist an admissible Φ and a constant τ>0 such that every admissible Ψ⊇Φ admits a frame for v of cost −τ. Then P contains s−r elements algebraically independent over k killed by all the v_{a}.

This is a paper proof of the first-integral assertion w248512 in M08593, lines 109–111, in the rational setting of Section 14. The release also proves it directly in project-05, M98403, lines 22–26, as w439130.V.w564828.w772755.w418132 and uses it in M09690, line 18 [1]. The argument here gives no bound on the complexity of the first integrals.

Proof. The matrix (v_{a}T_{j}) has rankr since a vertical derivation is determined by its values on a transcendence basis in characteristic zero. Thus r≤s. For r=0 take the given basis. Otherwise multiply the column of derivations on the left by the inverse of a nonsingular r-column submatrix, so that on the selected T_{j} the new derivations have the identity matrix. The bracket of any two new derivations is still in their span by the product rule, and vanishes on the selected T_{j}. Hence they commute. The inverse change can be absorbed into each frame, and the field of constants is unchanged. Continue to denote the normalized derivations by v.

The orders needed to span. Put Z=^{∩}_{a}kerv_{a}⊂P . If trdeg_{k}Z<s−r, additivity of transcendence degree gives r+1 elements t_{1},...,t_{r+1} of P independent over Z. For an integer ℓ≥2 form the row

```text
x=(t^{β})_{0≤βj<ℓ}, N=ℓ^{r+1}.
```

Write Y_{m} for the matrix of rows v_{a1}···v_{am}x indexed by all ordered words of length m, with Y_{0}=x. Let W_{m} be the P-span of the rows through order m and put W_{−1}=0. Commutation gives dimW_{m}≤^{(m}_{r}^{+r)}. Eventually W_{m}=P^{N} . Indeed, otherwise there is a nonzero column annihilated by every Y_{m}. Take one of minimal support

<!-- Source PDF page 88 -->

over P and normalize one of its nonzero entries to 1. Each derivative of the column is annihilated by every Y_{m} by the product rule, so vanishes by minimality. The column then gives a relation over Z on x, a contradiction.

List the orders m_{1},...,m_{N} in increasing order with multiplicities dimW_{m}−dimW_{m−1}, and put

```text
∑N ∑N
D= m_{ν}, F= (2^{mν}−1).
ν=1 ν=1
```

Both numbers are fixed before choosing any frame.

A test close to the supremum. Write V_{iw}(Ψ) for the maximum absolute determinant of eligible columns c_{f} from Ψ and put

```text
𝒱(Ψ)=limH_{i}^{−1}∑logV_{iw}(Ψ).
^{𝒰} w
```

As in Section 14, the triples for the basis supply an eligible nonsingular minor at every place simultaneously on a large set. The finitely many possible nonzero minors have height O(H_{i}), which bounds the sum of absolute log values of the maxima by O(H_{i}). If e∈ GL_{r}(K) witnesses the frame condition for Ψ, then |dete_{i}|_{w}V_{iw}(Ψ) is at most 1 at finite places and at most r!exp(−rτH_{i}) at infinity. The product formula gives 𝒱(Ψ)≤−rτ. For any δ>0 choose Ψ⊇Φ within δ of the supremum over admissible enlargements. Then for every admissible Ψ^{′}⊇Ψ,

```text
0≤𝒱(Ψ^{′})−𝒱(Ψ)≤δ.
```

Fix a witness e for this Ψ.

One determinant for all places. In each order choose rows of e^{⊗m}Y_{m} whose images form a basis of KW_{m}/KW_{m−1}, where KW_{m} denotes extension of the row space to K. This is possible since the tensor power is invertible. Stacking the rows in order gives a square matrix B over K with nonzero determinant.

For any invertible matrix M of r logarithmic columns from Ψ in P , put C=M^{−1}, u=Cv and S=eM. For a subset I⊆{1,...,r+1} set a=∏_{j∈I}t^{−}_{j}^{ℓ}. Let Y_{m}^{u}(ax) denote the word matrix formed with u on ax. We have, row by row,

```text
S^{⊗m}Y_{m}^{u}(ax)≡ae^{⊗m}Y_{m} (modKW_{m−1}).
```

Indeed, when expanding Y_{m}^{u}(ax), every derivative falling on a or a coefficient of C leaves fewer than m derivatives on x. The leading term is aC^{⊗m}Y_{m}, and SC=e. No derivative of e occurs. Replacing the selected rows of B by the corresponding left sides gives determinant a^{N}detB, since the error in each row lies in the span of earlier rows.

Local control of the replacement rows. For all choices of M,I adjoin to Ψ the nonzero entries y of Y_{m}^{u}(ax) for m<m_{N} and the nonzero members of {1+y,1+y^{−1}} for each such y. This gives one admissible finite Ψ^{′}. All the identities and nonvanishing conditions used here involve finitely many field elements. Thus they specialize correctly on one large set, uniformly for all the choices, by Proposition 14.1.

Fix such an index i satisfying also the frame bounds, and a place w. Suppress i in local absolute values. Choose M attaining V_{iw}(Ψ) on eligible columns and I={j : |t_{j}|_{w}>1}. Then ax has entries of absolute value at most 1. Put R_{iw}=V_{iw}(Ψ^{′})/V_{iw}(Ψ)≥1. For every eligible f∈Ψ^{′}, Cramer’s rule applied to Cc_{f} gives

```text
|u_{b}(f)/f|_{w}≤R_{iw}.
```

For each intermediate entry y this implies

```text
|u_{b}y|_{w}≤R_{iw}max(1,|y|_{w})^{2}.
```

This is immediate for zero or eligible y. In the remaining cases w is finite. If |y|_{w}<1, use the unit 1+y. If |y|_{w}>1, use the unit 1+y^{−1} and u_{b}y=−y^{2}u_{b}(1+y^{−1}). Starting at order zero and iterating q↦→1+2q from q=0 bounds each order-m entry of Y_{m}^{u}(ax) by R_{iw}^{2m−1} for m≤m_{N} .

The entries of S are bounded by 1 at finite places and by exp(−τH_{i}) at infinity. An order-m row after multiplication by S^{⊗m} involves r^{m} terms. Applying the determinant bound to the replacement rows and dividing by |a|^{N}_{w} gives

$$
|\det B_i|_w\le\left(\prod_{j=1}^{r+1}\max(1,|t_j|_w)^{N\ell}\right)R_{iw}^F\begin{cases}1&w\text{ finite},\\N!\,r^D\exp(-\tau H_iD)&w=\infty.\end{cases}
$$

Although M and I vary with the place, the left side uses the same nonzero rational determinant everywhere.

<!-- Source PDF page 89 -->

Order of limits. Sum logarithms over the places, apply the product formula, divide by H_{i} and take the ultralimit. Writing h_{0}=∑_{j}h^{∗}(t_{j}) gives

```text
τD≤Nℓh_{0}+F^{(}𝒱(Ψ^{′})−𝒱(Ψ)^{)}≤Nℓh_{0}+Fδ.
```

First send δ to zero for fixed ℓ. The orders defining D,F do not depend on the test or the witness. Now take b>h_{0}/τ and m=⌈bℓ⌉. Since at most ^{(m}_{r}^{+r)} orders are at most m,

```text
( ( ))
Nℓh_{0}≥τD≥τm N−^{m}_{r}^{+r} .
```

Divide by Nℓ and let ℓ tend to infinity. The binomial coefficient is O(ℓ^{r}) whereas N =ℓ^{r+1}. This yields h_{0}≥τb, a contradiction.

The argument uses strict contraction for every enlargement and does not require the mass estimate for the exceptional primes. The separate assertion w501200, bounding a difference of volumes in the presence of first integrals, requires further arithmetic input.
