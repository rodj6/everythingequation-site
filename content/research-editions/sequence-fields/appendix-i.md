<!-- Source PDF page 99 -->

## I Dependencies, checks and research contributions

I.1 Reading the hypotheses

| Result | Required input or restriction |
| --- | --- |
| Degree kernel and trace | Algebraic differential forms, a divergent scale and both endpoint rings. No (R). |
| Rigidity and separation | An equivalence on each diagram, using bounded affine compactness. The base is specified in each statement. |
| Arithmetic existence | Theorem 5.3 uses the rational short basis in [18]. Proposition 14.3 gives a subsequent alternative using [1]. |
| Division | Pairings use fixed ends and conventions. The abelian contact and Heisenberg results need separation on the indicated loci. The odd local comparison uses the unramified enlargement. |
| Global inequalities | (R) for all needed sequence fields, including counterexample sequences. Logarithmic costs at finite places precede the sum. The constants obtained by this route are existential. |
| Residual rank and descent | The action must satisfy (13.5). The fixed field may be large. Extension of derivatives leaves a rank problem on that field. |
| Formal comparison | Rational representatives at common scale for the field and frame comparison. The defect calculation uses the determinant map on a single copy. |

I.2 Small reproducible tests

These calculations check normalizations and do not enter the general proofs. For the curve y^{2}=x^{3}−2, the slope at (3,5) is 27/10, so (27/10)^{2}−6=129/100. For the residue example in Section 11, start at (1,0) and iterate (P,Q) ↦→(3P+4Q,2P+3Q). The first three pairs are (3,2),(17,12),(99,70) and each has norm one. For the determinant comparison take t=2^{4}=16. The common denominator of the three columns is 272, with primitive row (17,16,−1). The eligible maximum has real value 1/16 and unit finite values. The unrestricted projective height is log 17. The two subtractions are log 272 and log 34 before normalization. For the two local quotient tests in Proposition 4.5, taking p=3 in the quadratic tame trait makes the primitive row (1,0) and the Euler row (0,π/2) modulo 3 on the stated example. Reduction modulo π would erase the second reading.

## I.3 Formal evidence and attribution

The paper uses the short logarithmic tangent theorem and the tame Euler rule of the December preprint [18] as paper results. In the Lean namespace OAI.NumberTheory the related solutions include the scalar state-ment Vojta.truncated_height_inequality and the two results solve_correct and prescribed_correct in EffectiveVojta.Solvers. The verification record [19] concerns the challenge solutions. For all three it reports successful kernel checks and a separate failure of lake comparator on an auxiliary proof term. The earlier source audit found no matching checked intermediate declaration for Lemma 10.1 or Theorem 10.2 of that paper. In particular a residue test in characteristic zero does not verify the mixed-characteristic assertion modulo p.

Scientific direction and origins. Jeremy Rodgers conceived and directed the investigation. Drawing on his work on Shadow Theory, he asked which arithmetic operations could account for several measurements and which data would suffice to recover the source. He connected the height, division and analytic questions by bringing the Poincaré pairing and signed theta calculation into the study of division towers. In particular, he asked whether root extraction and division on elliptic curves could be understood as instances of one operation.

<!-- Source PDF page 100 -->

His earlier work on the Dirac–Λ system and the Osterwalder–Schrader boundary operator [48, 49] suggested a spectral approach. In an early arithmetic model a weighted heat trace on the circle, with the constant mode omitted, recovered the logarithm of the base formal group. It was unchanged on splitting the marked extension or reversing its sign. This prompted a search for measurements sensitive to sign. The role of labels and orientation in the present paper is developed in Sections 8.1, 9.4 and H.2–H.4.

Rodgers directed parallel investigations, assessed competing constructions against the announced targets and challenged the assumption that a preferred construction had to be indispensable. He redirected attention to what alternative constructions preserved and to the converse implications of integrality. He called for the use of independently checked external results, including OpenAI’s abc bounds, and for an explicit accounting of the tangent basis already present in OpenAI’s work. He directed the audit, preservation of the research record, comparison with the released proofs, preparation of the manuscript and successive checks. He takes responsibility for the manuscript.

AI assistance and review. AI systems contributed substantially to the exploration of conjectures, mathematical derivations, proof construction, computation, criticism, verification and writing. The work included the Astra, Neon, OpenCode and Codex investigations. Codex agents reconstructed and checked arguments, traced the qualitative and finite dependencies in Section 14 and prepared the text. Claude (Fable) provided separate critiques and referee readings.

After two readings of the first manuscript, seventeen statements still required examination. A third AI reading addressed all seventeen, including the repaired separation of interval sums in Proposition E.1. Across those readings the referee classified 63 of the original 94 statements as rederived, 30 as substantially checked and one (A.2) as split between the two grades. Some grades concern earlier arguments whose expanded exposition was not reread line by line. The integral extension in 8.2 received limited scrutiny. The proofs of 12.2 and 12.5 use 12.1, the latter through D.1. The application of 13.9 to F_{ω1} uses the structural part of 13.7.

Two AI assessments of the second manuscript proposed the developments in Sections H.4 and H.6–H.9. AI agents derived and checked the arguments. A fourth, targeted AI referee reading rederived Proposition H.3, Corollaries H.4 and H.5 and Proposition H.6. It substantially checked Proposition H.7, whose assessment is limited by that of Theorem 13.1. The manuscript has received neither independent human peer review nor formal verification.

The investigation used the announced targets and the earlier mathematics credited here. On 14 December 2026 local extraction of the released projects was under way at about 21:20 UTC. Following notification, the research archive was written at 21:23–21:24 UTC, excluding the source directory. The process record places consultation of the proof source for comparison after preservation. The hashes document local integrity and provide no trusted timestamp. The public posting time is unresolved. The finite-extension results at the end of Section 13 were written up after notification and are treated as post-release for attribution.

The short-span argument in Appendix D is a manuscript reconstruction from rank. Section 14, Appendix F and the application of exterior projection to the released tests in Appendix G, together with the graph comparison in Proposition H.2, are subsequent work. This chronology makes no claim that every calculation preceded public availability or establishes priority.
