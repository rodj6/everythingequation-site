<!-- Source PDF page 35 -->

7 A common arithmetic input

The congruence estimate in [13, Theorem 4.12] appears weaker than (2.5) in two respects. It allows an exponential factor depending on the size of the ambient box, and it compares to a bound on the largest entry. We now remove the first allowance, obtaining precisely the Euclidean bound required in the fixed-prime criterion. The reduction uses the signed amplification before the construction of any degree.

Theorem 7.1 (From the arithmetic flat to the two comparisons). Take the distinguished rational H of

Proposition 6.2. For every nonzero integral tensor X and finite set P of primes, let s<H(X). Along an unbounded sequence of positive integers m, suppose that for each p∈P there are integers b_{p,m}≥0 and integral tensors Y_{p,m} with

```text
X^{m}≡Y_{p,m} (modp^{bp,m}), H(Y_{p,m})≤ms ifY_{p,m}≠0.
```

Then

```text
limsup(1)/(m)∑b_{p,m}logp ≤ logF_{∞}(X). (7.1)
^{m} p∈P
```

In particular this H satisfies (2.3). For this same rational input we obtain both the adelic extension of

Theorem 3.3 and an arithmetic object with (6.3). More generally either construction can start from any H of

Definition 3.1 satisfying (2.6) universally at one fixed prime.

Proof. The assertion for no legs follows by taking a singleton leg. Write h=H(X). In Lemma 6.5 take T=X^{m}, making every letter a first letter and every second alphabet a singleton. Fix any ordering of the legs. Disintegrate the probability

```text
π(x)=|T(x)|^{2}/F_{∞}(T)^{2}
```

by successive prefixes. At prefixes of probability zero choose arbitrary conditional distributions. The product along every branch is exactly π(x), including the zero branches. Thus the logarithmic size parameter is mlogF_{∞}(X).

For every flat in the family, the gain on this tensor is at least zero. In the tensor which repeats each index over a list of offsets, keep one common offset and contract each of the other occurrences against the all-ones row. The imposed equality of occurrences leaves one term per retained index. The result is the original tensor translated by the retained offset. Restriction monotonicity and translation invariance give the assertion. Thus the gain requirement holds for any positive tolerance, with c=0 and R=1 in that lemma.

Fix 0<α<1. For all sufficiently large m on the sequence, αm(h−s) >Glog4. Apply the branch of

Lemma 6.5 based solely on Proposition 6.2, with gap m(h−s). The result is

```text
(1−α)∑b_{p,m}logp≤mlogF_{∞}(X).
p∈P
```

<!-- Source PDF page 36 -->

All auxiliary choices inside the lemma are made at this fixed m. In particular the possible size of the Y_{p,m} at infinity has placed no uniform restriction on the sequence. Divide by m, take the upper limit and then send α to zero. This proves (7.1). The singleton case gives Theorem 2.2(ii). That theorem and Theorems 3.3 and 6.1 now apply.

The upper limit in (7.1) also follows directly from (2.3). Indeed along a subsequence attaining it pass to limits of each b_{p,m}logp/m in [0,+∞]. Each finite residual is at most minus the corresponding limit. This direction does not require geometric extraction. Consequently the distinction between one prime and a simultaneous finite set disappears at the level of these universal assertions. We have not compared the individual residue spaces at different primes.

## 7.1 What is supplied by the input

The import in Proposition 6.2 includes the passage from the four-cycle tensor obstruction to the existence of a monotone flat and the selection of its minimal member [13, Sections 3–4]. Its use above is independent of the existence proof in [6]. Conversely a geometric functional from the latter comparison, when restricted to rational tensors with the stated normalization, satisfies the rational estimate by Theorem 3.3. The second branch of the signed amplification then leads to (6.3). There is no requirement that the two methods originally selected the same functional. The comparison keeps whichever rational input has been chosen throughout both constructions.

The four-cycle obstruction and the global comparison in [6] supply arithmetic information well beyond the product formula for a single rational number. In the fixed-prime formulation that information takes the form of a strictly positive infimum over unbounded alphabets and depths. A calculation in one tensor format does not establish that infimum.
