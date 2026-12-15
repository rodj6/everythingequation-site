Compare the preparations, time horizons and observations permitted in each formulation before comparing their state counts.

All references to equations in this appendix are to [1], version 1. The following five items correspond in order to the counterexamples and amended statements in the autonomous AI-generated Formal Papers notes [2]. We give elementary checks to clarify their scope. The boundary segment in Section 7 is an additional issue.
A.1 Coarse-graining entropy
For a hidden law $\mu$, writing $p=X\mu$, the chain rule gives
$H(\mu)-H(p)=\sum_{i:p_i>0}p_i H(\mu(\,\cdot\mid B_i)).$
Thus the strict inequality in Proposition 1, (16), requires two positive atoms in some common block, and that condition suffices. A partition into $\{1,2\}$ and $\{3\}$ and the law $(1/2,0,1/2)\trp$ give equality with positive visible probabilities. This qualification also applies to the final marginalization in Section IV of the preprint.
A.2 Uniform preparation
With $y_i$ uniform on $B_i$, the visible law $d/D$ lifts to the uniform hidden law and so must be stationary. Theorem 1 requires a strictly positive rational fixed point. The map taking both symbols to the first has a rational stationary law but none with full support. Sufficiency is (4.2), which in fact works for all histories.
A.3 Quantum realization
For (48)–(50), trace preservation (41) gives unit column sums. Trace nonincrease alone gives only the upper bound one. For (51) let $\widetilde A_i|j\rangle=\sqrt{T_{ij}}|i\rangle$. The off-diagonal entries of $\sum_i\widetilde A_i^*\widetilde A_i$ are $\sum_i\sqrt{T_{ij}T_{ik}}$ for $j\ne k$. With all entries of a two-state matrix equal to $1/2$, the state $(|0\rangle+|1\rangle)/\sqrt2$ has output trace two. The composite with input and output dephasing still realizes a channel, since it maps a density matrix with diagonal $p$ to $\diag(Tp)$. The problem concerns the intermediate map.
The cyclic construction of [2, Note 3] uses $A_k|j\rangle=\sqrt{T_{j+k,j}}\,|j+k\rangle$, indices modulo $n$. For each $k$ the outputs for distinct inputs are orthogonal. Summing the squared norms over $k$ gives one, so $\sum_k A_k^*A_k=I_n$. The map $|j\rangle\mapsto\sum_k A_k|j\rangle\otimes|k\rangle$ is an isometry. Extend it from the input subspace with environment state $|0\rangle$ to a unitary. Its squared entry moduli give the unistochastic dilation claimed in Theorem 2. Our multi-step classical size bounds impose no unistochasticity requirement.
A.4 The stationary face
For the two-state swap, $\Dec$ is the whole simplex while $\Fp$ is its midpoint. The face assertion in Section IV therefore fails in general. Note 4 of [2] gives the sufficient positive-diagonal hypothesis. Corollary 7.2 treats the unrestricted case.
A.5 Two-state scaling
For $T=\left(\begin{smallmatrix}1-b&a\\ b&1-a\end{smallmatrix}\right)$ with $0<a,b<1$, put $\alpha=\sqrt{(1-a)(1-b)}$, $\beta=\sqrt{ab}$ and $\theta=\sqrt{(1-b)b/((1-a)a)}$. Using (82)–(83) gives
$D^{(1)}T=\begin{pmatrix}\alpha&\beta/\theta\\
                             \beta&\alpha/\theta\end{pmatrix}.$
Normalizing the columns requires $D^{(2)}=\diag(1,\theta)/(\alpha+\beta)$. This removes the extra factor $\sqrt{(1-a)/(1-b)}$ in (84) and leaves (85) unchanged. The resulting columns are $(\alpha,\beta)\trp/(\alpha+\beta)$ and $(\beta,\alpha)\trp/(\alpha+\beta)$, giving (86)–(87).
