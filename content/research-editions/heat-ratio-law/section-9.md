Suppose the energy is now $\sum_{p}t_{p,v_{p}(\operatorname{ord}\chi)}$ with $0=t_{p,0}<t_{p,1}<\cdots<t_{p,a_{p}}$. The energy multiset and its size are still determined by Corollary [3.9](/research/heat-ratio-law/section-3#corollary-3.9). This includes the prime factorization of the order as a mathematical invariant. It leaves the problem of assigning the individual schedules to the primes.

**Proposition 9.1 (Two recoverable schedule classes).**

For either specified sampling convention, a group of prime-power order and its strict schedule are determined. For any number of primes, full recovery also holds within the following class. In a declared common unit each successive gap $g_{p,i}=t_{p,i}-t_{p,i-1}$ is an integer in $1,\ldots,p-1$.

*Proof.*

For a single prime sort the recovered energies. They are precisely the occupied local levels, so the multiplicities are the shell counts in order. Apply ([23](/research/heat-ratio-law/section-5#eq-23)).

For the second assertion measure all levels in the declared unit. Let $D$ be the maximum and $\mu$ the mean energy under a uniform character, computed from the restored multiplicities. For the primary order $p^{d_{p}}$, the deficit from the maximum includes $g_{p,i}$ just when the level is below $i$. Counting these characters gives

$$
D-\mu=\sum_{p|n}\dfrac{1}{p^{d_{p}}}\sum_{i=1}^{a_{p}}g_{p,i}p^{d_{p,i-1}}.
$$

Multiply by $p^{d_{p}}$ and reduce modulo $p^{d_{p}}$, using inverses for rational denominators prime to $p$. All other prime terms disappear. The displayed local sum is already the base-$p$ expansion of the least nonnegative residue. The positions $d_{p,i-1}$ are strictly increasing from zero through indices less than $d_{p}$, and the digits are nonzero and smaller than $p$. Thus the digits give all successive gaps. Append $d_{p}$ to their positions and difference twice to recover the elementary divisors as in ([23](/research/heat-ratio-law/section-5#eq-23)).

□

**A nonconstant schedule.** Suppose the recovered counts at $0,1,2,3,4$ are $1,3,2,6,6$. Then $n=18$ and $D-\mu=23/18$. The two residues are

$$
23/9\equiv1\quad (\text{mod }2),\qquad 23/2\equiv7=1+2\cdot3\quad (\text{mod }9).
$$

At two we read one step of size one. At three the nonzero digits in positions zero and one give steps one and two. Appending $d_{3}=2$ gives ranks $1,1$, hence $C_{9}$. The recovered product $(1+X)(1+2X+6X^{3})$ has the required counts.

The mean above is taken over modes. The mean signed difference would always be zero. The gap bound prevents carries. For example the residue for $C_{2}$ alone cannot distinguish gaps one and three, although their supports differ.

**The limitation of selecting factors at one.** Consider $C_{8}$ with counts $1,1,2,4$ at the schedules $(0,1,3,7)$ and $(0,3,6,7)$. Put $A=1+X+2X^{2}+2X^{3}+2X^{4}$. Direct multiplication gives

$$
\begin{aligned} 1+X+2X^{3}+4X^{7} & =A(1-2X^{2}+2X^{3}), \\ 1+X^{3}+2X^{6}+4X^{7} & =A(1-X-X^{2}+2X^{3}). \end{aligned}
$$

Since $A(1)=8$ and the cofactors have value one, even the complete collection of irreducible factors of even value at one, with multiplicities, agrees. The unit-gap counts, however, are 1 and 8 out of 56. The example defeats identification from the selected factors alone. It supplies no ambiguity of the full law. Outside the stated classes the question is whether different prime contributions can give the *same entire product* on a common injective comparison.
