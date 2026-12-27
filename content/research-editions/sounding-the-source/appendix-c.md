A simpler inverse problem connects a geometric construction with published detector data. The four coordinates of a Hurwitz quaternion are either all integers or all half-odd-integers. In pure coordinates the shortest nonzero differences $a-\bar{a}$ are precisely $(\pm1,\pm1,\pm1)$. With integer coordinates, any nonzero difference has even entries and length at least two. Half-odd-integers give three odd entries. Identifying antipodes leaves four lines. Choose the representatives with positive coordinate product and normalize. The four unit vectors $n_{i}$ have pairwise inner product $-1/3$.

**Proposition C.1 (An independent physical optimization).**

Among four-outcome qubit measurements, the largest attainable minimum eigenvalue of the classical Fisher information matrix for the three Bloch coordinates at the maximally mixed state is $1/3$. Equality forces equal weights and tetrahedral directions up to an orthogonal transformation and permutation.

*Proof.*

Write the effects as $w_{i}(I+n_{i}\cdot\sigma)$ using the Pauli matrices $\sigma$. Then $w_{i}\ge0$, $\|n_{i}\|\le1$, $\sum w_{i}=1$ and $\sum w_{i}n_{i}=0$. At Bloch vector $r$ the probabilities are $w_{i}(1+n_{i}\cdot r)$. Omitting null outcomes, the Fisher matrix at zero is $\sum w_{i}n_{i}n_{i}^{\mathsf{T}}$. Its trace is at most one, so its least eigenvalue is at most $1/3$. Equality forces the matrix to be $I/3$ and every positive-weight direction to be a unit vector. The four rows $\sqrt{w_{i}}(1,\sqrt{3}n_{i}^{\mathsf{T}})$ then form a square matrix with orthonormal columns. Row norms give $w_{i}=1/4$ and row orthogonality gives the stated inner products. Reversing the calculation proves attainment.

□

This is minimal qubit tomography [[81](/research/sounding-the-source/references#ref-81), [82](/research/sounding-the-source/references#ref-82)]. For isotropic contrast $\eta\neq0$, the response $p_{i}=(1+\eta n_{i}\cdot r)/4$ gives $r=3\sum_{i}p_{i}n_{i}/\eta$. In the nominal coordinates of [[83](/research/sounding-the-source/references#ref-83), Appendix C] the directions in order are the north pole, $(2\sqrt{2}/3,0,-1/3)$ and $(-\sqrt{2}/3,\pm\sqrt{2/3},-1/3)$.

Suppose only the ideal constant, $X$ and $Z$ columns are given. Positivity forces the first two missing $Y$ coefficients to vanish. The last two sum to zero by normalization and each has magnitude at most $\sqrt{2/3}/4$ by positivity. Every intermediate choice is feasible. On input $+Y$ the difference $p_{3}-p_{4}$ thus ranges from $-1/\sqrt{6}$ to $1/\sqrt{6}$. Both endpoints use rank-one effects.

For comparison use the detector estimates in Eqs. (C2)–(C5) of Oszmaniec, Maciejewski and Puchała [[83](/research/sounding-the-source/references#ref-83)]. Diagonal entries $a,d$ and upper off-diagonal entry $b+ic$ give coefficients $((a+d)/2,b,-c,(a-d)/2)$ in the order $I,X,Y,Z$. Estimate $\eta$ as twice the difference of the north outcome probabilities on $+Z$ and $-Z$. The model predicts $p_{3}-p_{4}=\eta/\sqrt{6}$ on $+Y$. The final two columns give half the raw $\ell^{1}$ discrepancies between the four model probabilities and the reconstructed values.

| Implementation | $\eta$ | Predicted | Reconstructed | $+Y$ error | $-Y$ error |
| --- | --- | --- | --- | --- | --- |
| Postselection | .946 | .38620 | .38450 | .00450 | .00950 |
| Auxiliary qubit | .820 | .33476 | .31800 | .02213 | .05137 |

For the auxiliary qubit the reconstructed probabilities sum to $0.9995$ on each input at the printed precision. We used them without renormalization. Both sides of the comparison use the same fitted matrices, with no independent test shots or error covariances. The devices targeted a tetrahedron. The comparison illustrates the effect of apparatus choice, while the arithmetic origin of the geometry remains undetermined by both optimization and experiment.
