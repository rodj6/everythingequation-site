<!-- Source PDF page 4 -->

1 Introduction

Take a nonzero rational number x=X/Y in lowest terms. The primes in XY govern extraction of roots, while the magnitudes of X and Y govern height. Neither datum on its own specifies how x and 1−x can vary together. The question studied here is whether one can retain both controls in a geometry in which differentiation is genuine. At a single rational point there is a basic difficulty. Every derivation of Q into a Q-vector space vanishes. Passing to a field of sequences introduces transcendence, but a choice of partial derivatives on a transcendence basis gives no control of denominators or size.

We retain two subrings of the field K of sequences of height O(H_{i}) at an unbounded scale. The ring A allows denominators of logarithmic size o(H_{i}). The ring O bounds the absolute value obtained by taking the ultralimit of the H_{i}-th roots of real absolute values. The intersection k is a field. A line with a lattice over each ring has a real degree. The diagram specifies which forms are regular on both sides and whether two choices of generators can be made to coincide. The field complex alone allows primitives with poles at either end. We compute exactly which degree classes disappear for this reason.

## 1.1 Principal results and their dependencies

Degree. Let G^{j} be the intersection in Ω^{j}_{K/k} of the ordinary forms from the two rings. Our first result is exactness at the left and middle in

```text
0−→R⊗_{Q}k−→H^{2}(G)−→H_{dR}^{2} (K/k).
```

The first map is signed curvature. Theorem 10.1 gives both inclusions and proves injectivity even for k-linear combinations of degrees. The existence proof realizes every positive degree on the single elliptic curve y^{2}=x^{3}−2. The converse identifies the residues of a field primitive and descends the corresponding lines using geometry of numbers. Theorem 11.1 computes the change when logarithmic forms are allowed at O. The trace-zero part has closed representatives. A Pell equation gives a nonzero example. No global Diophantine inequality enters these proofs.

Motion. Write (R) for separation of Ω^{1}_{K/k} by the k-derivations of K preserving both rings. We prove

separation ⇐⇒ noncontraction of integral one-forms ⇐⇒ formal rigidity of the diagram.

For the precise deformation category see Theorems 3.4 and 6.2. The difference between the existence of a basis on each finite test and derivations on the whole original field is addressed by bounded affine compactness (Theorem 3.1). The pointwise arithmetic input is already present in the rational case of OpenAI’s internal basis theorem [18, Theorem 10.2(1)]. We express its separating content on the diagram by eliminating small coordinates and passing to simultaneous derivations of K. Theorem 5.3 uses the corresponding pointwise estimate in part (2). Theorem 5.1 reconstructs each derivation by imposing a linear condition on x and 1−x. There is no choice of a single direction in this construction. Indeed even an arbitrary commuting family of relative directions misses a common nonconstant element. The same construction gives a surjection onto 𝔰𝔩_{2}(k) under (R) (Theorem A.2).

Division. A Poincaré line gives a finite character by comparing two splitting laws. Translation of its connection torsor gives a second measurement, the signed infinitesimal commutator. On the locus and under the separation assumption of Theorem 9.3, a line of polarization rankr>0 on a d-dimensional abelian torsor gives a Lie quotient which is the direct product of a Heisenberg algebra of dimension 2r+1 and an abelian algebra of dimension d−r. The elliptic case has a central coordinate from an integral generator. The period comparison in Proposition 9.5 fixes the sign relative to the finite character. The construction keeps the integer tensor power, a varying affine argument and the chosen origin separate.

Arithmetic strength. The implication from (R) to the logarithmic Jacobian bound (J) uses the hypothesis on every prospective counterexample sequence. One common pole direction accounts for the coefficient one. The global bound requires enough bounded rows. Curvature recovers the sum of the individual lattice degrees, while separation requires a simultaneous sign condition on all of them. The rigidity theorem characterizes that condition. Deriving the signs without the global arithmetic input remains a separate problem. We also give the finite local comparison with the different, two distinct prescriptions for quotients, and a joint bound on elliptic

<!-- Source PDF page 5 -->

invariants. These applications retain the global input. Independently of that input, Section 13 measures the growth of attainable velocities, proves rank over a fixed field when no nonzero scalar observation is available and reduces the remaining problem to intrinsic rank on residual fields. A strict inequality there is relative to that fixed field.

Comparison. The initial impetus was the question of a common structure behind the Diophantine results announced in December 2026 in connection with absolute shtukas over Spec Z. Our object here is a compatible integral realization system. Section 14 gives the precise subsequent comparison with the released source [1]. It identifies a rational field pair, a quantified rank assertion and a determinant line. The release proves the qualitative assertion equivalent to (R) here and uses a separate quantitative version in an effective argument. On the same chart the eligible determinant counts the full local index depth d_{p}, while a selector with one penalty counts min(1,d_{p}). At t_{i}=2^{i} with H_{i}=i the first score is −log2 and the second is nonnegative. No identification with an announced absolute shtuka is asserted.

## 1.2 Relation to earlier mathematics

The normalized height field is an ultraproduct of globally valued fields in the sense of Ben Yaacov, Destic, Hrushovski and Szachniewicz [3]. Its line degrees use the normalization of Arakelov geometry over adelic curves [13]. OpenAI [18, §§2,6] already uses the height cuts o(H) ⊂O(H) on internal rationals, distinguishes genericity over Q from genericity over the small field and subtracts one from the sum of contact orders at a shared prime. Here we retain two subrings with different conditions on a primitive. Their intersection on differential forms, their simultaneous motions and their deformations are the objects of study.

The prime sum underlying our reconstruction is the unit-weight specialization of arithmetic derivatives in the sense of Pasten [20]. The passage from height inequalities to logarithmic differentials and simultaneous rational maps belongs to Vojta’s framework [30]. The determinant line with one reduced visit and one different already occurs in the work of Brox and collaborators [11]. We examine the unit lattice before taking its determinant, including the case where the characteristic divides all contact orders. We use the tame Euler rule, common multiplier and short field basis of OpenAI [18, §§10–11]. Its theorem and its machine-checked challenge results have different verification records, specified in Appendix I. The Poincaré biextension, height pairing, Tate uniformization and connection torsors are classical inputs. The questions here concern the simultaneous integral normalizations, the part of the resulting action visible in a given measurement and the exact cohomological kernel. We make no priority claim for overlap with other work.

The author’s earlier work on source and readout [22, 47] led us to compare several measurements of the same arithmetic object. In Appendix H, division fields, scalar spectra and oriented characters retain different information about a tensor power. Theorem 10.1 asks the same question of curvature and identifies exactly the degree classes lost on passing to field cohomology.

A reader interested primarily in degree may pass from Section 2 to Proposition 9.1 and Sections 10–11, using the valuation argument in Lemma 6.3. For rigidity one can instead read Sections 3, 5 and 6. The longer proofs of local interpolation, division deformations and the residual results are in the appendices.
