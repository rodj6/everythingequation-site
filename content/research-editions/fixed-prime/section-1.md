<!-- Source PDF page 1 -->

1 Introduction

## 1.1 A small matrix and a large representative

The matrices

$$
X=-\begin{pmatrix}0&0&0\\4&0&0\\1&4&0\end{pmatrix},\qquad B=-\begin{pmatrix}16&64&256\\4&16&64\\1&4&16\end{pmatrix}
$$

are congruent modulo 16. The first has rank two and Euclidean norm √33. The second has rank one. Every nonzero two-row, two-column minor of X is divisible by 16, yet its absolute value cannot exceed 33. This limits how far the rank can fall. For integral matrices, if X≡BmodQ, 1≤‖X‖_{2}<Q, then

$$
\frac{\operatorname{rank}B}{\operatorname{rank}X}\ge 1-\frac{\log\|X\|_2}{\log Q}.
$$

Here Q≥2 is integral. The right side measures how far the small representative lies below the modulus on a logarithmic scale. There is no bound on the size of the other representative.

For tensors with several sites there is no single determinant playing this role. We ask instead for a positive retained fraction of a multiplicative measure of size, uniformly in all finite dimensions. Why should a congruence at 2 have anything to say about simultaneous approximation at all places? The key is that the modulus can be chosen after fixing a good tensor power. The denominator of a rational approximation to that power may be arbitrarily large. Its cost then grows at a fixed exponential rate under repetition, and a power of 2 can absorb it while leaving a positive relative gap.

<!-- Source PDF page 2 -->

1.2 Main results

Assign a point of the plane to each tensor leg. Write G for half the perimeter of the convex hull of the sites, using the length for a segment. This is the planar mean-width diversity of Bryant and Tupper [16, Example 10] in the normalization of [6]. A geometric value H is additive on tensor products. For G>0 write R_{H}(T ) =exp(H(T )/G) for T≠0. The rational criterion needs only the elementary laws at the beginning of Section 2. For two distinct sites the normalization of Definition 3.1 makes R_{H} the ordinary rank, by reduction to a diagonal array using linear maps at the two sites.

A criterion with a prescribed rational part. Fix the prime p in advance. Put Q=p^{J} with J≥1 and δ=1−log‖X‖_{2}/logQ. Theorem 2.2 shows that the qualitative condition just stated already gives

$$
X\equiv B\bmod Q,\quad 1\le \|X\|_2<Q\quad\Longrightarrow\quad\frac{R_H(B)}{R_H(X)}\ge\frac{2^\delta-1}3.
$$

There is a family of stronger constants. The order in δ is best possible even on matrices (Proposition 2.6). For a nonzero rational tensor T , let c_{v}(T ) be the best asymptotic log error per copy at the place v when approximating tensor powers by rational arrays with a strictly smaller geometric value per copy. The gap may tend to zero after passage to powers. The criterion is equivalent to ∑_{v}c_{v}(T ) ≥0 for every T . The modulus change, simultaneous approximation and a telescoping argument with dyadic fractions prove this equivalence without assuming any adelic comparison.

With the additional geometric laws of Definition 3.1 we prove that this condition is equivalent to availability of the comparison of OpenAI [6, Theorem A.1] with geometric part extending this very H. Theorem 3.3 gives a single extension over the algebraic numbers. Its local laws work at every positive price, the factor multiplying the log norm in the local estimate. Restriction to a smaller field averages over the places above a given one with their local degree weights. This distinction matters even when the underlying tensor is rational.

The simultaneous bound. A different consequence concerns the measured subspaces of Alpöge, Anonymous and Claude [1], in the notation of the reconstruction [13]. The cost of adjoining integer columns successively is summed over all primes. The original estimate pays for it with a weighted sum of log absolute entries and the entropy of a matrix of weights. The weights have prescribed margins determined by the initial filtration steps and the successive dimension gains. Theorem 6.1 constructs one full system in which the same entry term plus half the entropy suffices. Each test has one matrix for all primes. Both coefficients are sharp. The proof uses signed recovery on whole words, then tracks the margins through stabilization and the realization of the local systems.

Measured lattices. Choose a height scale and an ultrafilter. On the resulting rational sequence field K, a denominator condition and a norm condition give two rings A,O as in [12]. We use a degree of the measured system to define two integral structures over these rings. With fixed ambient arity we allow the complexity of the subspaces to grow without bound, subject to a height condition. Theorem 10.4 realizes every point of the upper degree polygon on a single flag. It is possible for rank to tend to zero and degree to survive.

Theorem 12.2 compares the ordered slopes on arbitrary measurable sets and accounts for these endpoint degrees.

Theorem 12.4 evaluates the finite-place contribution by integer depths. In the ordinary case one recovers the successive minima and the residue-line test for arithmetic separation (Theorem 11.2 and Proposition 11.3). For Gaussian steps, two different integral operations measure an angle divided by π and by 2π respectively (Example 11.6).

## 1.3 Dependence on arithmetic input

Fix H satisfying the geometric hypotheses. The vertical arrows give existence. We do not infer a prescribed H from a measured system.

Figure 1. For a prescribed geometric functional, the one-prime condition, rational product inequality and extending adelic comparison are equivalent. Existence of the measured system with half entropy leads to lattice pairs given a degree, scale and ultrafilter.

oneprime ⇐⇒ ∑_{v}c_{v}≥0 ⇐⇒ adeliccomparisonextendingH
⇓
measuredsystemwithhalfentropy
⇓ degree,scaleandultrafilter
latticepairsoverA−→K←−O

<!-- Source PDF page 3 -->

The original measured estimate suffices on the last line. The arithmetic force needed to exhibit an H on the first line can enter from either side. Starting from the four-cycle obstruction and geometric extraction of

[1, 13], Theorem 7.1 removes an ambient-size allowance before any degree is constructed. Starting from [6], the necessity in Theorem 3.3 applies directly. These arguments do not establish a unique choice.

Dyadic comparison, shared labels and square sums have important antecedents in [7, 6]. Sections 3–5 and 6 indicate the precise uses and give the arguments needed to keep the rational functional fixed. Section 8 identifies the resulting inputs to the field-abc and Vojta arguments. Sections 9–12 study the two integral structures. The ordinary cap comparison, the residue test, a Smith bound and the Gaussian graph calculation originate in the research note [5]. We distinguish these contributions from the measured flag and comparison theorems. For related filtration and eigenvalue questions see [3, 4]. Section 13 gives a separate interpretation in terms of the source and its measurements, following the Shadow Theory viewpoint of [12, Appendix H].

Notation. The symbols change with the base field in the second part. The main conventions are collected here.

| Symbols | Meaning |
| --- | --- |
| H, h, G, R_H | rational value, algebraic extension, width, exponential size |
| F_v, c_v, n_v | coefficient norm, residual, normalized local weight |
| L_p, r_p, μ | integral lift, directed local length, measured dimension |
| A(V,w), Ent(w) | entry cost and total row entropy |
| K, A, O, H_i, 𝒰 | sequence field, two rings, height scale, ultrafilter |
| rX, deg X, C_X, q_X | rank, degree, upper polygon and decreasing slopes |

The symbol R_{H} is unrelated to the separation property (R) in [12].

Contents

1 Introduction 1

2 One prime and the rational product inequality 4

3 The adelic comparison for a prescribed functional 8

4 Extending the geometry and descending the height estimate 14

5 Simultaneous local laws 18

6 A sharp simultaneous estimate for measured subspaces 21

7 A common arithmetic input 35

8 The arithmetic use of the two comparisons 36

9 Two integral structures on measured spaces 38

10 A single flag for the measured polygon 42

11 Ordinary caps, residue lines and Gaussian measurements 47

12 Changes of ordered measured caps 51

13 Shadow Theory and arithmetic measurements 57

14 The remaining arithmetic question 57

Contributions and acknowledgements 57

References 58
