Three planes in three-space share every pairwise sum and every finite-field rank regardless of a parameter m. A two-row direction matrix forces one lift across both coordinates, exposing an index-m congruence that rational saturation wipes out.

1.1 What do two rows see?

Take three planes in $\QQ^3$ with equations

$x_1=0,\qquad x_2=0,\qquad x_1+x_2+m x_3=0,
                           \qquad m\in\ZZ_{>0}.$

Write $U,V,W$ for their integer points in $H=\ZZ^3$. Each pair of lattices has sum $H$. Even the ranks of all sums of the three planes after reduction at every prime are independent of $m$. How can an integer linear experiment detect $m$?

Give the first two labels separate rows and put the third into both rows at once. The matrix of directions and the resulting map are

$\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix},
     \qquad (u,v,w)\longmapsto (u+w,v+w).$

Every nonzero maximal minor of the displayed matrix is a unit. Yet the integral image of the map has index $m$ in $H^2$. Indeed, after quotienting out $U$ in the first row and $V$ in the second, the last column projects $W$ onto $\{(x,y)\in\ZZ^2:x+y\equiv0\bmod m\}$. The rational image fills both rows. Passing from the integral image to its saturation erases the congruence.

[Figure: Two-dimensional integer lattice grid on [-4, 4] by [-3, 3] for m = 3: 21 solid gold points lie on the diagonal congruence lines x + y = 3j representing the literal integral image, while 42 open rings mark the extra coset points added by rational saturation over Q.]

Figure 1. The quotient experiment for $m=3$. The three cosets become indistinguishable over $\QQ$. The diagonal direction in the two rows forces a single lift $w$ for the two observed coordinates.

There are two questions here. Which integral information can be hidden by a matrix of directions? Conversely, how few directions, with specified labels, suffice to recover enough information to predict the outcome of other experiments? We answer both for three rational subspaces with their induced lattices when each pair of lattices has saturated sum. The pair condition still permits nontrivial defects in both the sum and the intersection of the three labels after reduction.

The questions arose in the author's search for common arithmetic structure in measured systems. The choice to keep a preparation fixed, compare indistinguishable inputs and then change the question asked of those inputs comes from his Reflective Mathematics programme. Section 10 explains the connection to the source–readout distinction developed in [16, §1.3].

1.2 Results and organization

An experiment has an ordinary matrix of directions, one assigned subgroup per column, and all of its integral generators in the expanded matrix. We keep counts of columns from each group in a basis. For each feasible count we observe an integer coefficient obtained by optimizing over shifts with a tolerance, then rounding the positive excess at each prime. This measurement arises naturally when coefficients must form integral ideals and multiply across degrees. The coefficient system is specified in Definition 2.1. It makes sense for general grouped matrices and can lose information at small sizes.

Question | 
Conclusion and main reference |

What survives rounding? | 
At size $2d$ the indexed table recovers the gcd of all basis determinants at each count (Theorem 2.5). |

Which triples agree? | 
Two rows detect integral equivalence at every prime. Six slots are optimal under total unimodularity and five in general for $d\ge3$ (Theorems 4.1 and 4.3). |

What does order change? | 
Two local profiles give all positional losses. Their final values suffice for completed totals (Theorems 5.1 and 5.3). |

How large is the hidden index? | 
A family of incidence matrices realizes every cyclic period by using only the three primitive lines of a triangle (Proposition 6.2). |

What must a model resolve? | 
The distinct descending slopes of the local lower polygons give a sharp count of components (Theorem 7.5). |

Can a metric recover integers? | 
Variation of section volume recovers a chain of coefficients. Two power comparisons have different indices (Theorems 8.6 and 9.2). |

The two rows are fixed independently of the unknown triple. The table size $2d$ specifies a grading parameter. The number of entries varies with the presentation. The classification is local at all primes. In fact the number of integral isomorphism classes with the same local data is unbounded (Proposition 3.3).

The proofs separate into three steps. First we invert a numerical operation on grouped minors. Then we lift the field decomposition of three subspaces to a discrete valuation ring. Two possibly nonzero maps between multiplicity spaces compose to zero. Their Smith pivots explain precisely which defects a pair of linear tests must detect. Finally we follow the recovered coefficients onto arithmetic surfaces, where they control both a resolution problem and the variation of a section count.

1.3 Antecedents and scope

Smith normal form and determinantal divisors are classical, see [25]. In the language of arithmetic matroids [6], an expanded basis already carries a multiplicity. Matroids over rings [9, 10] retain module information associated with subsets. Our observer has a different input, one rounded coefficient for each grouped count. Valuated exchange and discrete convexity [7, 13] explain why a calculation with neighbouring counts can invert this operation. For related uses of valuations of minors as coefficients of a tropical polynomial on lattices see [8]. We use the least oscillation of a supporting shift to quantify the part lost to the tolerance.

Over a field the three inclusions into the ambient space are the classical three-subspace problem for the quiver $D_4$. A related use of this decomposition for three close lattices occurs in [12]. Integral representations of quivers have their own classification results, in particular for rigid representations [5]. Here we impose a primitivity condition on three pairs of images. We require no rigidity assumption. The proof below gives coordinates over the valuation ring, recovers their invariants from the two profiles and proves lower bounds within a specified class of measurements.

The geometry uses ordinary blowups and the convex geometry of toric metrics [24, 3, 4, 2]. Our concern is which monomial ideals arise from the linear experiments, and what can be read back from their resolved lines. We give direct proofs, including a count on the actual modifications. The local polygon will enter twice, first through its slopes and then through the distribution of its values.

The author's earlier work on rational sequence fields [21] studies integral and norm conditions together and asks what arithmetic information can be recovered after passing to a field. Here an analogous issue occurs already for a free lattice and its rational span. On the surface it is the integral lattice inside a rational line at zero that retains the index. The measured subspace system of Alpöge, Anonymous and Claude [1], reconstructed in mathematical prose by the author in [22], motivates the comparison of a literal image with its marked rational support. OpenAI's arithmetic tensor geometry and simultaneous adelic comparison [14, 15] and the author's fixed-prime criterion and entropy estimates [23] motivate the determinant and half-entropy budget of Section 8. Here the finite contribution at each prime is computed from grouped minors before summing with weights $\log p$. The finite arguments are independent of the global simultaneous inequality. The finite sign criterion can fail. Appendix A states separately the hypotheses for passing certain calculations to measured systems.

Conventions.

All logarithms without a base indicated are natural. The following choices distinguish row counts, ranks and depths.

Symbol | 
Meaning |

$d,r,R=rd$ | 
internal rank, number of ordinary rows, expanded row rank |

$V,Q$ | 
scalar direction matrix and expanded integral matrix |

$Y,P,D(y)$ | 
basis counts, normalized polytope, grouped divisor |

$p,k,v_p$ | 
prime, local depth, valuation with $v_p(p)=1$ |

$n,s,a$ in a grade | 
size, allowance, incidence vector |

$a,z,t$ for a triple | 
normalized common rank, sum rank and triangle count |

$\alpha(k),\zeta(k)$ | 
normalized excess meet and deficit of the sum at $p$ |

$\theta,j,b$ | 
grade, evaluation index and power in the geometric comparisons |

The letters in the two rows concerning grades and triples are local to those formulas. In particular $a$ is a vector in a grade and a scalar in the dimension formulas.
