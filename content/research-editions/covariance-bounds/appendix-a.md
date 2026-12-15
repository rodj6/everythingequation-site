Here is how the bounds relate to the earlier coarse-graining results. The hypotheses matter especially when a scalar comparison is extended to matrices.

We compare with Hudson and Li, arXiv:2302.06535v2 [1]. Their Theorems 3 and 4 and Corollary 5 also appear in the accepted manuscript.

Hudson and Li | 
Results in this article | 

Proposition 1, Lemma 2 | 
Stationary laws (Section 2 and the initial data discussion below). | 

Theorem 3 | 
Compression counterexample (Proposition 5.1) and valid Jensen inequalities (Section 6). | 

Theorem 4 | 
Short-lag signs (Theorem 5.2), directional and norm bounds (Theorems 6.1 and 6.3). | 

Corollary 5 and Section 6 | 
Counterexample (Proposition 5.3), nested transform bounds (Theorem 3.1) and chains (Theorem 7.1). | 

Theorems 6 and 7 | 
Lag ranges and error expansions (Proposition 8.1), with crossings in Theorem 8.2. | 

Memory approximation | 
Attainable transforms and minimum hidden dimension (Theorems 4.1 and 4.2). | 

Attribution
The Formal Papers entry [2] uses the labels 4.1, 4.2 and Corollary 1 for Theorems 3, 4 and Corollary 5 of the PDF. We credit it for the three-site example, the slow-mode mechanism behind the progressive counterexample, scalar and trace comparisons, and the asymptotic corrections below. Our progressive example uses a different spectrum. The four-site example separates the two short-lag bounds. The project cautions that its autonomously generated AI notes can contain translation errors. We checked the claims directly against v2.
Initial data and displacement
Approach 0 in [1] uses $M=I$ and $A_0$ in place of $B$. Its equilibrium covariance is $\beta^{-1}A_0^{-1}$ by the calculation in Section 2. It agrees with the observed covariance precisely when $\alpha A_1^{-1}\alpha^*=0$, equivalently $\alpha=0$, or equivalently $\ran\Phi^*$ is $A$-invariant.
With $W_1$ fixed as in (2.6) of [1], substitution of (2.7) in (2.8) gives a minus sign on the coloured noise in (2.9). Changing $W_1$ to $-W_1$ preserves its law. Retaining the hidden initial forcing when approximating the convolutions gives $-M\alpha e^{-tA_1}\zeta_0\,dt$ in (3.3)–(3.6) after multiplication by the mobility. Its response for Approaches 1 and 2 is
$H_M(t)=-\int_0^t e^{-(t-u)MB}M\alpha e^{-uA_1}\,du .$
Even with the sign printed in (3.6), the Approach 2 mean in Section 4.4 requires $C$ before $\alpha$. The response decays to zero even at coincident rates. For finite second moments this forcing preserves the limiting law. Stationarity in Section 2 refers to the homogeneous equation.
For a deterministic full zero start the mean-squared displacement is $\tr[R(0)-R(2t)]$, with the same substitution for each reduced model. Indeed the finite-time noise covariance follows by subtracting the propagated equilibrium covariance from the stationary one. At stationarity the displacement is $2\tr[R(0)-R(t)]$. For $\xi_0=0$ and random hidden start add $\mathbb E\|H(t)\zeta_0\|^2$ to the zero-start result, with $H(t)=\Phi e^{-tA}\Psi^*$ or $H_M(t)$, respectively. In general a raw second moment must be centered to give a covariance, and squared mean displacement contributes to the scalar displacement. These distinctions matter for (2.3) and Table 1. The traces in that table are necessary in Section 4.4, and $\mathbb E\zeta_0=0$ alone does not remove the extra term.
Lag dependence
The fixed-lag conclusions of (5.7)–(5.10) hold, including the modulus in (5.9). Its capped linear relative approximation is not uniform on $\tau\gg\lambda^{-1}$, as the choice $\tau=\lambda$ after Proposition 8.1 shows. The short-lag estimates retain the leading terms of (5.11)–(5.14). With nonzero coupling, the linear and quadratic short-lag errors in Section 2 limit the comparison favouring Approach 2 in Section 6.3 of [1] to the sampled lags. The chain results use the structure of the examples without requiring reproduction of the plots.
As recorded in [2, items 4–6], the second-order coefficient of $\beta R_2$ in Appendix A.4 of [1] should be $b\tau e^{-\tau}[1+(\tau/2-1)h]$. The absolute value leaves (5.10) valid. The summary (5.16) requires the $O(\lambda^{-3})$ remainder of (5.10). The reciprocal in Appendix A.5 requires an $O(\lambda^{-1})$ term even at zero lag.
