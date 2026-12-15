<!-- Source PDF page 40 -->

## B Verification suite index, epistemic scope, and reproduction guide

All computational checks in this manuscript are backed by nine self-contained Python verification scripts packaged in the companion reproducibility archive. Running python reproduce_all.py from the extracted archive replays all nine scripts under Python 3.12.14 (sympy 1.14.0, mpmath 1.3.0, numpy 2.3.5, scipy 1.17.0); all nine scripts passed with all_passed = true (recorded with exact runtimes and SHA-256 digests in receipts/run_summary.json).

Table 5: Complete map of runnable verification scripts and receipts to manuscript sections, numbered results, and epistemic scope.

| Script | Manuscript Sections & Results | Epistemic Scope | Runtime |
| --- | --- | --- | --- |
| verify_00_export_shared_record.py | Sec. 5, Lemma A.4: shared physical record, \|χin⟩, Family A & B exact moments (incl. 4th and Family B 6th H^{3} moments confirming 𝒲_{3}^{+} membership), velocity match, tachyon exclusion | Exact symbolic (SymPy); exports shared_physical_record.json | 2.1s |
| verify_01_regulated_pairing_and_brst_descent.py | Prop. 3(3), Prop. 5, Thm. 8(1)–(2), Rem. 6.1, Thm. A.3, Lemma A.4: (k, t) closure, Λ=2, 4, 6 constancy, 𝒪vac/𝒪pair probes, bare U_{R}^{(0)} defect vs. U_{R}^{phys}, nonlocal KG vs. naive L^{2} projector, 4th-order symbol cancellation, line-ordering mode sum, global D± bound | Exact symbolic (SymPy); concrete checks accompanying Appendix A proofs | 25.5s |
| verify_02_orbital_leakage_and_localization_bounds.py | Prop. 6, Lemma 7, Thm. 8(3), Prop. 10: d-wave & breathing leakage, sensitivity controls, global non-asymptotic finite-width bounds, initial-slice H^{2} entire series, free spreading, individual local-chart scales | Exact symbolic (SymPy); global bounds for Thm. 8 plus individual local-chart estimates | 10.4s |
| verify_03_einstein_scheme_c_packet_comparison.py | Prop. 4, Thm. 8: independent 2-field reduced Einstein H_{E}^{(1,1)} across Λ=2, 4, 6 & all five cE, rotated circular basis, CCM remainders | Exact symbolic (SymPy); independent Einstein verification | 2.7s |
| verify_04_independent_numerical_packet_check.py | Sec. 8.2 (Table 4), Rem. 6.1: 28-mode coupled KG & Schrödinger evolution on Family A & B (Hankel transform), empirical slopes 3.00/2.67, cE spread, d-wave sensitivity, direct H^{2} quadrature, finite-width nonlocal KG vs. naive L^{2} projector comparison | Independent numerical (NumPy/SciPy) on specified 28-mode truncated model; distinct from Thm. 8 | 20.6s |
| verify_05_two_killing_action_and_vertex.py | Sec. 2 (Prop. 1): 4D EH reduction, 1-loop/2-loop dressing invariance of R+×+×, direct physical-twist equivalence, Chart A↔B inner diffeomorphism G_{ξ}, interior closure vs. boundary artifacts | Exact symbolic (SymPy) | 30.0s |
| verify_06_unfiltered_brst_and_144d_ghosts.py | Sec. 3.2 (Prop. 2): unfiltered residuals (MCUT=2, 3, 4), boundary march, (H0−2 + m)Rm=0, dropped-mode sensitivity, 144D ghost+matter cohomology (dim H^{0}=4), linear warp invariance, secular sign | Exact symbolic (SymPy) | 22.8s |
| verify_07_einstein_clocks_and_five_orderings.py | Sec. 4 (Prop. 4, Table 1): CCM radial-time friction cancellation, velocity-matched locus, O(ε^{0}) mass-shell & u˙ mismatches, zero-mode vs. oscillator anatomy, all five cE orderings | Exact symbolic (SymPy) | 3.4s |
| verify_08_four_dim_bridge_and_trace_obstruction.py | Sec. 4.1 (kσ=0 classical PDE necessity) & Sec. 7 (Thm. 9, Table 2): Schur-unique ΦE←Q, ambient P_{(1,1)} projection, trace obstruction 4i∆τε^{2}(cE+(1)/(3)), P U(4) & Heisenberg descent, O(ε^{4}) NW shift | Exact symbolic (SymPy); strictly on 4D level-(1, 1) domain | 6.0s |

<!-- Source PDF page 41 -->

Distinction between self-contained analytic proofs and replayed computational checks. The untruncated continuum statements – free Scheme C relative cohomology and null-calibration readout (Theorems A.1–A.2), covariant line-ordered vertex closure on 𝒟_{core} (Theorem A.3), and the weak/mollification 𝒲_{3}^{+} extension to Family B (Lemma A.4) – are proved analytically and self-containedly in Appendix A (originating from [27], edition 0.22, Theorems 81–82 and 101). The nine scripts in the companion ZIP do not replace those continuum proofs; rather, they independently replay every concrete algebraic, finite-cutoff (M_{CUT}= 2, 3, 4; Λ = 2, 4, 6), finite-width, and truncated-model numerical check cited in the text, including 𝔅_{ab} =0, 𝔖=−6, the fourth-order principal-symbol cancellation of Lemma A.4(2), and the circle-to-line ordering mode sum of Theorem A.3(1).
