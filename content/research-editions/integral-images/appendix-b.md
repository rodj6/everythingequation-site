Worked examples illustrate the five-slot contraction at prime two and neighbour dependence during divisor decoding, followed by a guide to the six deterministic Python scripts in the reproducibility archive.

B.1 Two small calculations

For the five-slot design, take $L(2)$ in rank three and require counts $(1,1,1,3,0)$. In the quotient by the fourth slot the first three columns become

$-2 e_1,\qquad e_2,\qquad -(e_1+e_2+2e_3).$

The absolute determinant is $4$. The factor $2$ coming from the first direction leaves the divisor $2$ of the sum of the three labels. The factor and the defect occur at the same prime.

For an example in which neighbours matter during reconstruction, take $r=d=1$ with slots $[p^2],[p^2],[p^3]$. All three counts are adjacent. The size-two table has exponents $3,3,5$ by (2.7). At trial level one the predicted exponent is one. At level two it is three, so assign the first two entries. At level three the minimum among the already decoded neighbours is two, giving $\lceil(9+2)/2\rceil-1=5$ for the third entry. The reconstructed valuations are $2,2,3$. Using a zero minimum throughout would give a wrong answer.

B.2 Finite controls

The accompanying reproducibility package uses integer arithmetic, rational arithmetic and deterministic finite loops or fixed seeds. With Python 3.10 or later, from the directory containing the scripts, run

python -I -B run.py

The instructions there give the expected outputs and the scope of each check. The following are useful ways to compare the calculations with the proofs.

finite_check.py constructs grouped minor tables by enumeration, tests exchange and supporting prices, and compares the reconstruction with the original divisors.

labelled_checks.py computes indices using integer elimination. It compares insertion indices with the projected quotient formula, tests the augmented columns used to recover clipped costs, and checks the cycle and single replacement for $2\le N\le18$.

labelled_tables.py compares one-row and two-row observations by direct enumeration. The two-row control there uses a redundant seven-slot list, with the third through fifth slots $(e+f,W),(e,V),(e,W)$, the first two and last two as in $\mathcal D_6$. This gives a separate way to take the sum in the first row.

optimal_tables.py treats the two shorter lists (4.1), including contraction at the prime two and examples for the lower bounds.

examples.py verifies the displayed design entries, the two orders of insertion and the signed replacement ratio.

surface.py checks prime exponents, the polygon calculation for three ideals, the period-twelve volume and both return indices.

These computations test examples and the implementation of the formulas. The arguments for arbitrary rank, depth, period and number of components are independent of enumeration.
