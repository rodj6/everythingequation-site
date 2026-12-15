The comparisons below separate statements about a chosen entangled state from statements about the channels on their full input spaces.
 We refer to the v3 PDF of Sone et al. [2]. We credit the Google DeepMind entry [3] for identifying all five discrepancies below and for the finite support repair. The entry describes an automated formalization whose correspondence with the source requires mathematical checking. Our proofs are independent. The comparison is with v3, without assuming that every detail of the journal text is identical.
Theorem 1 and Corollary 1
The direct sums in (20) and (C15) impose invariance of the complement. Our block form (2.1) gives the criterion without that extra assumption. The qutrit example in Section 2 works for $m=2$ and $m=4$, the two witnesses in [3]. A complement at just one party suffices. The unitary conclusion on the occupied subspace survives. In particular Lemma 1 follows from Theorem 2.1 by applying one of the support unitaries.
Appendix C
The step from (C9)–(C10) to (C11) equates coefficients of operators that need not be independent after restriction. In fact
$\tr(\rho K_\mu^*K_\nu)=\bar c_\mu c_\nu$
by (2.1). This is a rank-one Gram matrix. The example of Section V of [2] at parameter $1/2$ has both support coefficients $1/\sqrt2$ and hence all four entries $1/2$. Its two operators are independent on the full space, as the damping blocks show, so its ambient Kraus rank is two. Equations (C11)–(C14) do not give ambient rank one. The subsequent statement concerning the effective rank on the support is correct.
Equations (35) and (A7)
In the notation of (35) the entry of the compensating unitary is $e^{-i\theta_m(t)}\langle s_n(0)|U_S(t)^*|s_m(t)\rangle$, with no sum over the free indices. With the sum, the two-dimensional identity example gives the constant matrix of twos. In (A7), for $p_a>0$ the state on the second system is
$\rho_{\mathcal E|A_a}=
 \frac{\tr_{\mathcal S}[(A_a\otimes I)\rho(A_a^*\otimes I)]}{p_a}.$
The partial trace matters even for the single measurement operator $I$ on a Bell pair, where the joint state is pure and the conditional marginal has entropy $\log2$.
