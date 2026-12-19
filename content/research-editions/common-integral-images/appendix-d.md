Appendix D maps each imported mathematical input to its locator in the original Lean projects and contrasts the native target paths with the common-basis route developed here.

The references in the next two tables are to the original Lean source of Alpöge, Anonymous and Claude [6]. A module number denotes src/P/Mnumber.lean in the indicated project. The short declaration names are read in that module's namespace: in module 37779 the theorem is w439130.w041746, of type w439130.w109773 w439130.E.w858269. The full motion export in module 48078 is w439130.v917244.v940478. Reused numeric suffixes in other modules need not denote the same package.

Mathematical input | 
Original project 02 locator | 
Use |

Crossing, minimum, mask | 
91195:10–11; 82827:34–51; 01965:14–19 | 
Entry-maximum bound and separate geometric extraction. |

Measured and degree types | 
32461:26–63; 33392:45–58 | 
Parent plus 21 fields; ordered insertion is w626813. Degree has nine fields. |

Actual substitution | 
19687:35–95, 105–117 (shared); 79333:9–15 (BMY-only) | 
w319698 in M19687 accepts arbitrary $A,d$ and supports the shared argument (in 70092:82 the residue is A.res P); M79333 is a separate substitution site on the BMY side outside the dependency closure of M37779.w041746 in both projects. |

Section and rule | 
40518:43–93; 55206:28–70; 50632:283–406 | 
First-depth jump; join/meet allowance and clipped congruences. |

Nine estimates and sizes | 
69642:76–157; 62081:13–17; 41443:25–26; 70776:79–81, 136–157 | 
w339979 at 2000; scale chosen before list. |

Rank and propagation | 
99170:13–15; 79067:22–28; 20729:302ff.; 44421:169–223; 89925:40–46 | 
Gaussian rank comparison, Witt rule, thickened nonzero evaluation contradiction ($\theta_*=\texttt{w864701}\ k\ s$, $E_{\rm prop}=\texttt{w769371}\ k\ s\ s$, $N_{\rm prec}=\texttt{w468242}\ k$). |

Vanishing and norm | 
37779:18–23; 56484:97–138; 62478:28–30 | 
w041746, then the independent field implication w054233. |

Two downstream exits | 
32890:161–207; 82343:12–27; 12374:145–227; 53953:60–165; 48078:22–27 | 
Frame polynomial and elimination before the extra rank induction, specialization and local extension. |

In the first measured type the fields in order give: the rational base; disjoint product and density; place, full designated domain and scalar action; marks, unary agreement and purity; external sum, restricted inverse image and forward inclusion; action and mark naturality; the all-prime insertion array; residue system and map; its dimensions, steps, equivariance and sums; and its image drop. Thus a proof using only the scalar inequality would not supply the parameter required here. The degree is totalized away from the generated domain as in [2, Def. 2.17].

For the threshold in Theorem 14.2, in the original size recursion put $D(k)=\texttt{w472919}(k^2,k,k)$, $H(k)=P(2kD(20k^4)),\ U(k)=2^{2^{2^{k+4}}}$, $L(k)=(H(U(k))+1)U(k)$ and $B(k)=(10^4 k^8(L(1000k^8)+1))^2$. The inner integer recursion and compositions are in modules 24403:41, 35199:9, 44363:7–11 and 70548:10. The assertion is evaluation at one selected prime of the whole space in the displayed recurrence, not a polynomial identity.

Target | 
Native path following simultaneous vanishing | 
Path in this paper |

07: Polynomial Values | 
35572:214–227 supplies the Jacobian estimate; 69451, 56113, 68452 supply the exceptional-curve estimate. 05948, 00790, 03983, 06320 lead to PolynomialValuesProvedA,B. | 
Theorem 15.1 gives one common basis, (J) gives the strip estimate, then moving curves, chart descent and terminal counting give Theorem 18.1. |

02: arithmetic BMY | 
92107:32–37 uses computability and motion from 48078 and a plane bound from 78841, 35885, 01366. 04449, 78609, 29900, 09252 lead to BogomolovMiyaokaYauProved. | 
(X) on the original bounded-degree field, the model and metric tests, the joint certificate (29), then the finite search in Section 19.1. |

The public MIT record reports kernel checking of the original target statements with standard axioms; ancillary checkers had resource limits, including on project 02. Sutherland's separately identified readable edition reports 448 target checks and 50 closure replays after 12 edits. OpenAI's solver and tensor declarations are located at revision 0a7d702ba75d; the later MIT verification runs are different artifacts. Neither comparison compiles the substituted witnesses or the present theorems.

For this manuscript seventeen bounded mathematical control programs were executed and their full output lines matched the recorded transcripts. They include exact Smith ideals of 96 prime powers, 72 residue-row comparisons, 341 projector reconstructions, 265 quotient determinants, finite bitonic merges, partial integer tables, contextual extrema, moduli-rank optimizations, ray/norm-form examples, the genus-two pencil resultants and counts at $t=0,1$, 2,821 primitive residue triples, ramified Euler unit images, 132 exterior determinantal divisors, depth $N+1$ jet separation, 7,186 unimodular ternary stabilizations, 229 adapted product-metric quotient determinants, 36 Smith-tag matched anchor controls, 90 squarefree quadratic-lattice cases, 3,053 active-radical rational triples, the conductor-7 order minimum, Pell controls at $m=47,p=13$ and coprime braid–Pell pairs, deep-class ideal patterns, marked-line precision checks, 3,104 nonzero length-4 Witt decodings, exact jet-rank class orders $29,51,20,37$ on $C_0,C_1$ at $q=3,5$, and $U_p$ orthogonality, determinant, and primitivity checks across 15 primes $p\le 47$ (180 iterates). Some real spectral and moment checks use floating-point arithmetic. Separately the released target-definition files match respectively 15,809 and 2,123 bytes of the frozen statements after deleting exactly their single challenge theorem placeholder. Neither type of check certifies a uniform arithmetic assertion.
