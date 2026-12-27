<!-- Source PDF page 80 -->

3.16 The rank contradiction

Lemma 3.57 (Packing the row sums). Let A be a rational square matrix of order M=2^{n} with ‖A‖_{∞}≤2^{h+1+r} and A≃_{1/(16M)} (1)/(2)I_{M} . Then

```text
M≤(h+r+n+9)rkA.
```

Proof. Take the sums of all subsets of rows. Two distinct subsets differ in some index j. The difference of the corresponding sums in coordinate j is within 1/16 of a half-integer, by adding the entrywise estimates. Hence the 2^{M} sums have pairwise distance at least 7/16 in the supremum norm. They lie in the real row space, of dimension a= rk A by the minor criterion, inside the ball of radius R=M2^{h+1+r}. This already rules out a=0. The open balls of radius 1/8 about them in that space are disjoint and contained in the ball of radius R+1/8. Use any linear coordinates on the row space. The unit ball has finite positive volume by equivalence of norms, and dilation multiplies volume by the ath power of the dilation factor. Thus 2^{M}≤(1+8R)^{a}. Taking binary logarithms gives the claim.

Proposition 3.58 (Impossibility of the finite data). No family can satisfy the simultaneous conditions (i)–(iv) of Proposition 3.56 with the parameters and bounds given there.

Proof. Use (iii) and Lemma 3.22 to form U_{∗}, then (i) to select a program P for U_{∗}. Finally take the single d given by Lemma 3.22 for this P . The order of these choices is essential. For each x,y, apply (i) with the weight t^{h}_{0} at u=ι(d,x,y) and zero elsewhere. Its norm is 2^{h/D}, and [t^{h}_{0}U_{∗}(u)]_{1}=2^{−h}U_{∗}(u). Thus, suppressing P,d on the line and putting L(C) =t^{h}_{0}ℒ_{P,d}(C), we have by Lemma 3.24

```text
(1)/(2)I_{2}n+[L(F)]_{r}≃_{2k02}−s[L(E^{∘})]_{i}.
```

The whole factor t^{h}_{0} goes in the left boundary and is covered by both norm budgets. Apply Lemma 3.20 with (ii) to pass from [L(E^{∘})]_{i} to [L(M)]_{j∗}. The matrix L(M) has width at most j_{∗}. Its entry norms are at most

$$
|\Gamma||\Omega|^{B+1}2^{(B+2)m_2}\le2^{(B+2)(g+m_2)}=2^{c_2},
$$

by the triangle inequality for the displayed line sum, counting both boundaries among the B+2 factors. Since H_{j∗}=h≥c_{2}+s we obtain

```text
[L(M)]_{j∗}≃_{2}−s[L(M)]_{j∗+1}.
```

Apply Lemma 3.20 with (iii) to pass to [L(F)]_{r}. Subtract this common final matrix. The sum A of the two rank corrections satisfies

```text
(1)/(2)I_{2}n≃_{2r2}−sA, ‖A‖_{∞}≤B(k_{1}+k_{2})2^{h+1}≤2^{h+1+r},
rkA≤B(k_{1}+k_{2})ρ(h,r)|Γ|2^{n−∆}≤4r(2Dh+1)^{r}|Γ|2^{n−∆}.
```

The first inequality in (iv) allows Lemma 3.57 to be applied to A. Combining its conclusion with the last rank bound and cancelling 2^{n} contradicts the strict inequality of (iv).

Theorem 3.59 (Four-cycle obstruction). There exist δ>0 and C∈ℕ such that for arbitrarily large N∈ℕ, for every J∈ℕ with J≤2^{δN} ,

```text
¬𝒜(N,J,2^{−CN},2^{−2CN}).
```

<!-- Source PDF page 81 -->

Proof. Suppose the conclusion fails. This is the abundance hypothesis, so Proposition 3.15 gives both dyadic simulations. By Proposition 3.56 they supply a family of programs satisfying all four simultaneous conditions. This contradicts Proposition 3.58.
