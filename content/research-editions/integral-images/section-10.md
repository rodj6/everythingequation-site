Holding a preparation fixed, inspecting the fibre of lifts and changing the downstream question casts local reconstruction directly in the source-and-readout framework. Proposition 10.1 identifies the least sufficient record for all homogeneous linear observations and for completed totals.

10.1 Which question is the observation supposed to answer?

The author conceived and developed Reflective Mathematics within his Shadow Theory programme as a framework for studying the passage from a source through a realization to its observable information. The distinction used here predates the present arithmetic work. The Reflective Mathematical Foundation of the July 2026 monograph [16, §1.3, pp. 6–9] describes the role of preparation, the possible lifts of a readout, and the difference between changing a description and losing information under projection. The larger programme is being developed separately. For the arithmetic results of this paper the required concepts have a direct formulation in terms of functions on sets.

Fix the class $\mathcal X_d$ of ordered pairwise saturated triples in rank $d$, taken up to integral isomorphism. A preparation $\mathcal D$ specifies which label occurs on each direction and which operations are performed, including any order, saturation and cut in depth. A readout $R$ associates to a triple the specified numerical results. A lift of an observed value $y$ is a member of $R^{-1}(y)$. If several experiments are run on one triple, the possible lifts of the joint answer are the intersection of the individual fibres. This common-input requirement is exactly what permits us to use the kernel test and the sum test in Theorem 4.1 together.

For a target $T$ to be computable from $R$ as a matter of exact information, it must be constant on each fibre of $R$. Conversely, choosing any lift of $y$ and evaluating $T$ defines the required function on the attained readouts. This elementary descent test [17, Theorem 4.2] depends on the target [18, Theorem 3.1]. Once two inputs have the same readout, no further operations that factor through that readout can separate them, even if chosen successively on the basis of previous answers. Indeed the successive answers agree by induction. This is the restriction on internal observations considered in [20, Assumption 7.1 and Theorem 7.2].

10.2 Least sufficient information

Call a record finer than another if the latter is a function of the former. The least extension of an existing record $R_0$ sufficient for targets $T_i$ is represented by the attained tuples $(R_0,(T_i)_i)$. Every sufficient extension maps onto this set by a unique map commuting with the named outputs, since those outputs fix every coordinate. This is the elementary set version of the joint construction in [19, Theorem 5.1]. In the present problem it has a finite arithmetic representative.

Proposition 10.1 (Sufficient record for changing experiments)

Fix $d$ and take the rational dimensions of Lemma 3.1 as $R_0$. For the family of all homogeneous linear observations, the least sufficient extension is represented, up to a bijection on attained answers, by either table in Theorem 4.1. It can also be represented by $R_0$ and the nonzero pivot multiplicities $(p,j,l_j,p_j)$ of Theorem 3.2 over all primes. If the targets are restricted to completed totals for all orders, one needs only $R_0$ and the pairs $(\alpha_p,\zeta_p)$ at all primes. This last reduction is strict in general.

Proof

A record defines a partition into fibres. Two functions define the same partition precisely when the induced functions between their images are inverse bijections. For all homogeneous observations the equality of partitions follows from Theorems 3.2 and 4.1. The list of nonzero multiplicities is finite by the two integral matrices after (3.5). For completed totals the corresponding equivalence and strictness are Theorem 5.3, applied prime by prime.

Minimality in this proposition concerns refinement of information. Theorem 4.3 asks a different question. It minimizes the number of slots among the permitted ways of acquiring that information. Although the two designs determine one another, the five-slot design pays for the saving of a slot by a coefficient of absolute value two. Knowledge of this coefficient is essential for the calibration at $2$.

10.3 Changing the preparation

Three changes illustrate the method used to choose the tests in this paper.

(1) Keep the directions and change the labels. For the cycle of Section 6 every nonzero scalar basis determinant has absolute value one. Labelling the rows by the triangle yields a contribution $v_p(N)/2$. Assigning all rows the full lattice instead makes every positional loss zero. The scalar matrix is identical. An observation of it alone cannot decide which loss will occur.

(2) Keep the labels and change the operation. The two orders in the proof of Theorem 5.3 return $\alpha_p$ and $\zeta_p$ on the same three rows. The two line-block sums in that proof agree for every completed total. Retaining the closing position in a suitable cycle distinguishes them. This places the missing information in the operation of summing over positions.

(3) Keep every local reading and change the target. The integral classes of Proposition 3.3 occupy a common fibre for the entire local observation family. The question of integral equivalence to one specified member varies within that fibre. This ambiguity persists even after passing to all the coefficient tables of these preparations.

The choice of observations was guided by these distinctions. The experimental variable in (2.3) is a shift of the generators, whereas in Theorem 8.6 it is a change of metric on a line. The two operations can recover the same marked coefficient. In each case knowing what is varied, which index it belongs to, and which quantities have been kept fixed is part of the measurement.
