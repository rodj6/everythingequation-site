<!-- Source PDF page 28 -->

## 7 Finite-dimensional ordered-product comparison and scalar-phase trace obstruction

Keeping the comparison strictly within its established four-dimensional level-(1, 1) domain (the narrow-packet s-wave limit k_{⊥} =0 on the velocity-matched clock locus v_{ρ}^{E} =v_{ρ}^{Q}), we next test whether a static Bridge intertwiner Φ_{E←Q}: ℋ_{Q}^{phys}→ℋ_{E}^{(1,1)} matches not only phase-independent expectation values, but also unquotiented ordered products Q_{R}U_{rel} and U_{rel}Q_{R} of the non-commuting Stokes and evolution operators.

Rather than assuming Φ=I_{4} in a pre-aligned basis, we derive Φ_{E←Q} purely from the independently obtained data on the two sides (verify_08):

• Scheme C data (raw initial-value linear basis): the non-identity conserved Klein–Gordon Gram matrix

G^{raw}_{Q} = I_{4}+ (1)/(α^{′}ω_{0}^{2})K_{pol}^{(1,1)}+O(ε^{4}) of (3.11), the four G^{raw}_{Q} -self-adjoint Klein–Gordon Stokes operators

{Q̂^{raw}_{R} ,Û^{ raw}_{R} ,Q̂^{raw}_{L} ,Û^{ raw}_{L} } of Proposition 3(3) (generating an irreducible representation of End(ℂ^{4})), and

$$
U_Q(\Delta\tau)=I_4-i\Delta\tau K_{\mathrm{pol}}^{(1,1)}+O(\varepsilon^4).
$$

• Reduced Einstein data (in an independently chosen unitary basis B_{E} =R_{basis} ≠I_{4}, tested concretely

in the circular-helicity basis): G_{E} =I_{4}, O^{E} =R_{basis}O^{(0)}R_{basis}^{†}, and U_{E}(∆τ; c_{E})=I_{4}−i∆τε^{2}(c_{E}I_{4}−

```text
4Ŝ_{R}^{E}Ŝ_{L}^{E}) + O(ε^{4}).
```

Theorem 9 (Schur-unique Bridge map, scalar-phase trace obstruction, and projective descent). On the four-dimensional level-(1, 1) velocity-matched domain (v_{ρ}^{E} =v_{ρ}^{Q}, k_{⊥} =0), let ℋ_{Q}^{phys} and ℋ_{E}^{(1,1)} carry the independent pairings and Stokes algebras above. Then through order ε^{2} (verified symbolically in verify_08):

(1) Schur-unique construction of Φ_{E←Q}. Imposing pairing preservation Φ^{†}G_{E}Φ = G^{raw}_{Q} and initial-slice

Stokes intertwining Φ O^{Q}=O^{E}Φ (O∈{Q_{R}, U_{R}, Q_{L}, U_{L}}) fixes Φ_{E←Q} uniquely up to a single global U(1) phase e^{iγ}:

$$
\Phi_{E\leftarrow Q}=e^{i\gamma}R_{\mathrm{basis}}\left(G_Q^{\mathrm{raw}}\right)^{1/2}=e^{i\gamma}R_{\mathrm{basis}}\left(I_4+\frac{\varepsilon^2}{2\alpha'\omega_0^2}\left(-\frac13I_4-4\widehat S_R\widehat S_L\right)\right)+O(\varepsilon^4).\tag{7.1}
$$

Moreover, because [Q^{(0)}_{R} , P_{(1,1)}] = 0, ambient multi-level ordered products P_{(1,1)}Q_{R}U_{amb}P_{(1,1)} and P_{(1,1)}U_{amb}Q_{R}P_{(1,1)} agree identically with the reduced 4 × 4 products through O(ε^{2}) despite the 47 non-resonant N≠ 1 terms in K_{full}|++⟩ at M_{CUT}= 2.

(2) Static-intertwiner-irremovable scalar-phase trace obstruction in U(4) ordered products. In both operator

orders,

$$
\Phi_{E\leftarrow Q}(\widehat Q_R^{\mathrm{raw}}U_Q)\Phi_{E\leftarrow Q}^{-1}-Q_R^E U_E(c_E)=\Phi_{E\leftarrow Q}(U_Q\widehat Q_R^{\mathrm{raw}})\Phi_{E\leftarrow Q}^{-1}-U_E(c_E)Q_R^E=+i\Delta\tau\varepsilon^2\left(c_E+\frac13\right)Q_R^E.\tag{7.2}
$$

Because (Q̂^{raw}_{R} )^{2}= (Q_{R}^{E})^{2}= I_{4} + O(ε^{4}), the similarity-invariant trace discrepancy

$$
\operatorname{Tr}\big((\hat Q_R^{\mathrm{raw}})^2U_Q\big)-\operatorname{Tr}\big((Q_R^E)^2U_E(c_E)\big)=\operatorname{Tr}(U_Q)-\operatorname{Tr}\big(U_E(c_E)\big)=4i\Delta\tau\varepsilon^2\left(c_E+\frac13\right)\tag{7.3}
$$

<!-- Source PDF page 29 -->

cannot be removed by any time-independent invertible intertwiner S∈GL(4, ℂ) in a fixed phase convention. Strict unquotiented U(4) ordered-product equality holds if and only if one selects the single non-covariant flat-measure RNC zero-mode Weyl prescription c_{E} = −(1)/(3) (Prescription 1 of Table 1), whereas the other four tested prescriptions (c_{E}∈{0, +(1)/(6), +(2)/(3), −(2)/(3)}) fail by (7.3) (Table 2).

(3) Unconditional projective PU(4) and Heisenberg Faraday correspondence. For every c_{E} ∈ℝ (all five

prescriptions), Φ_{E←Q} preserves through O(ε^{2}): (a) physical pairings, adjoints, and unitarity; (b) projective PU(4) ordered products in both orders, Φ(Q̂^{raw}_{R} U_{Q})Φ^{−1} = e^{i∆τε2(cE+1/3)}Q_{R}^{E}U_{E}(c_{E}) and Φ(U_{Q}Q̂^{raw}_{R} )Φ^{−1} =e^{i∆τε2(cE+1/3)}U_{E}(c_{E})Q_{R}^{E} (and identically for U_{R}); (c) non-vanishing commutators Φ[Q̂^{raw}_{R} , U_{Q}]Φ^{−1}=[Q^{E}_{R}, U_{E}(c_{E})]=−8ε^{2}∆τ U^{ E}_{R}Ŝ_{L}^{E}; and (d) the phase-independent Heisenberg gravitational Faraday rotation

```text
Φ(U_{Q}^{†GQ}Q̂^{raw}_{R} U_{Q})Φ^{−1}= U_{E}(c_{E})^{†}Q^{E}_{R}U_{E}(c_{E}) = Q^{E}_{R}−8(α^{′}∆τ)/(R_{0}^{2})U_{R}^{E}Ŝ_{L}^{E}+ O(ε^{4}), (7.4)
```

matching Scheme C, all five reduced Einstein quantizations, and classical four-dimensional vacuum general relativity.

(4) Fourth-order Newton–Wigner Stokes boundary. Passing to the KG-orthonormal Newton–Wigner basis

|ϕ̃⟩ = (G_{Q}^{raw})^{1/2}|ϕ⟩ cancels the O(ε^{2}) shift in Q̂^{raw}_{R} identically but produces a genuine fourth-order deformation Q̂^{NW}_{R} = Q^{(0)}_{R} + 0 · ε^{2} +(8ε^{4})/(α^{′2}ω_{0}^{4})Q^{(0)}_{R} + O(ε^{6}).

Table 2: Four-dimensional ordered-product scorecard across the five reduced Einstein zero-mode quantization prescriptions (Theorem 9; verified in verify_08).

| Einstein Prescription | c_{E} | Strict U(4) | Defect (×i∆τε^{2}Q^{E}_{R}) | Tr(U_{Q}) −Tr(U_{E}) | PU(4) | Heisenberg |
| --- | --- | --- | --- | --- | --- | --- |
| 1. RNC flat zero-mode Weyl | −(1)/(3) | Pass (cond.) | 0 | 0 | Exact | Exact |
| 2. Oscillator-only (Wick/Weyl) | 0 | Fail | +(1)/(3) | +(4)/(3)i∆τε^{2} | Exact | Exact |
| 3. Horocyclic Weyl → RNC | +(1)/(6) | Fail | +(1)/(2) | +2i∆τε^{2} | Exact | Exact |
| 4. Covariant LB → flat RNC | +(2)/(3) | Fail | +1 | +4i∆τε^{2} | Exact | Exact |
| 5. RNC two-term symmetric | −(2)/(3) | Fail | −(1)/(3) | −(4)/(3)i∆τε^{2} | Exact | Exact |

Proof. Because {Q^{(0)}_{R} , U^{ (0)}_{R} , Q^{(0)}_{L} , U^{ (0)}_{L} } generates End(ℂ^{4}) irreducibly, Schur’s lemma forces the zeroth-order intertwiner to be e^{iγ}R_{basis}. At order ε^{2}, substituting Φ = e^{iγ}R_{basis}(I_{4} +ε^{2}A) into Φ^{†}Φ = G^{raw}_{Q} and ΦÔ^{raw}= O^{E}Φ uniquely determines A= (1)/(2α^{′}ω_{0}^{2})K_{pol}^{(1,1)} (verify_08). Because Q̂^{NW}_{R} =ΦQ̂^{raw}_{R} Φ^{−1}=Q_{R}^{E}+ O(ε^{4}) and ΦU_{Q}Φ^{−1} = U_{E}(−(1)/(3))+O(ε^{4}), subtracting U_{E}(c_{E}) = U_{E}(−(1)/(3))−i∆τε^{2}(c_{E}+ (1)/(3))I_{4} yields (7.2) and (7.3). Since Tr(SMS^{−1})=Tr(M) for every invertible S ∈GL(4, ℂ), (7.3) is strictly invariant under any static basis change; removing it requires absorbing the time-dependent global phase e^{i∆τε2(cE+1/3)}, i.e. passing to PU(4), under which both commutators and Heisenberg conjugation (7.4) cancel the scalar phase identically. Expanding Q̂^{NW}_{R} =(1)/(2)(Ω^{−1/2}Q^{(0)}_{R} Ω^{1/2} + Ω^{1/2}Q_{R}^{(0)}Ω^{−1/2}) to O(ε^{4}) gives part (4).
