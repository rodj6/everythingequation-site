Certification depends on which state the experiment must preserve. The distinction becomes operational when the same channels must pass several tests.
 The return test is coherent. Its conclusions depend on which state or measurement statistics have been specified. Two examples in [2] illustrate the distinction.
7.1 Conditional preparation
Let $\psi=d^{-1/2}\sum_k\ket{s_k,e_k}$ on two $d$-dimensional systems and let $T$ be the target system unitary at the time of interest. A product channel giving exactly $(T\otimes I)\psi$ as a ray can be followed by $\Ad_{T^*}$ on the first system. Theorem 2.1 then forces two unitary channels with unitaries $U$ and $\overline{T^*U}$ in the paired bases, up to phase. This proves the coherent restriction. If the task specifies only the probabilities and conditional states for the measurement in the $e_k$ basis, one can instead apply $\Ad_T$ and dephase the second system in that basis. The resulting mixture
$d^{-1}\sum_k \pr{T s_k}\otimes\pr{e_k}$
has exactly the required measurement data. Its return probability after undoing $T$ is $1/d$. Thus a restriction on exact coherent shortcuts cannot by itself rule out dissipative conditional preparation.
7.2 Thermal stationarity
Independent energy-basis dephasings leave both Gibbs marginals fixed but give joint return $\sum_j p_j^2$. All observables on either side alone are then unchanged. Conversely, if the two devices share a classical random variable, a mixture of the channels $\Ad_{U\otimes\bar U}$ with $U\in\UU_H$ preserves the entire pure thermofield double. For instance equal random choices of identity and a sign change on a chosen level dephase each local channel across the split. This shared-randomness channel falls outside the product hypothesis. For finite dimension at $\beta=0$ every paired unitary preserves the maximally entangled state regardless of energy, as also noted in [3].
Consequently a channel statement about the pure thermofield double requires both the joint test and the independence assumption. Inferring stationarity of a bulk geometry from a specified set of boundary observables would require a separate identification theorem. The results here concern type-I tensor factors with genuine density operators. Equation (1.1) takes the quantum probability rule as given.
7.3 Precision of repeated return tests
On the number ladder the two constants have a direct experimental interpretation. Consider independent repetitions with the same product channels and just the binary measurement in (1.1). Let $D_a(\Phi,\Psi)$ denote the inner infimum in (5.1) or (5.2) for $a=\loc,\pair$, at fixed $E>0$.
Corollary 7.1 (All-pass rule)
 Fix $0<\eta<1$. Let $N_a(r,\eta)$ be the smallest number of repetitions such that every pair with $D_a(\Phi,\Psi)\ge r$ passes all repetitions with probability at most $\eta$. Then
$\lim_{r\downarrow0} r^2\log N_{\loc}(r,\eta)=\beta E,\qquad
 \lim_{r\downarrow0} r^2\log N_{\pair}(r,\eta)=4\beta E .$

Proof
Write $C$ for the corresponding constant in (5.3) and $\ell(r)$ for the infimum of $1-F_{\psi_\beta}$ over pairs at distance at least $r$. For $0<\delta<C$ take $\ep_\pm=\exp(-(C\pm\delta)^2/r^2)$. For sufficiently small $r$, $R_a(\ep_+,E)<r<R_a(\ep_-,E)$. Thus $\ep_+\le\ell(r)\le\ep_-$ even if the extrema are not attained. Hence $r^2\log(1/\ell(r))\to C^2$. The supremal probability of passing $N$ times is $(1-\ell(r))^N$, so $N_a(r,\eta)\sim\log(1/\eta)/\ell(r)$.

Scope of the certificate
Every exact stabilizing pair passes with certainty. A failure alone cannot certify local noise, since two incompatible unitaries may fail. The repetition cost concerns this fixed probe and decision rule. Changing the probes or making other measurements is a different experimental design problem.
