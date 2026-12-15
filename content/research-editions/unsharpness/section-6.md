A history of repeated measurements mixes information about the effects with information about how the instrument prepares the next state. Which features can that history identify?
 An outcome can be used in a comparison without ever being given a numerical value. We ask how much of the optimal repeat operator this reveals. Consider the following two experiments.

(1) In a sequential record the system starts in a chosen state. The same Lüders measurement is repeated without intervening controls or new preparations. The record gives the equality pattern of the outcomes, for example that positions one and three agree but differ from position two.

(2) In a reset record we can also compare outcomes across fresh, independent preparations within a record. Outcome identities are stable during that record.

In either case there may also be a fixed subset of named labels. Formally, a word is observed up to a common permutation of all unnamed labels. No additional label comparisons across different records are available. We study identification from the exact laws for every input state. Order counts readings in a record, irrespective of how many trials are used to estimate its law. In this section only the first type of record is used.
6.1 Indistinguishable devices
For a diagonal measurement let $p^j_i$ be the $j$th diagonal entry of $A_i$. A Lüders word $i_1,\ldots,i_\ell$ has probability
$\sum_{j=1}^d \rho_{jj}\prod_{s=1}^{\ell}p^j_{i_s}.$(6.1)
Indeed the square roots commute, and tracing the final state removes off-diagonal terms. Each row $p^j$ can therefore undergo its own permutation of unnamed outcomes without changing any record law. This remains true if the visibility varies from reading to reading, since the replacement is uniform and commutes with each permutation. The optimized repeat operator, however, uses $q_i=\max_j p^j_i$ across the different rows.
Theorem 6.1
 Whenever the corresponding score admits a strict reversal at $(d,n)$ in Table 1, two positive definite commuting POVMs exist with identical sequential record laws for every input, length and visibility schedule, but opposite strict signs of $D$. This holds even if only two labels are unnamed. For $\E$, with all labels unnamed, the pair can instead be chosen so that one member attains any positive maximum $B$ in (3.1) while the other is monotone, allowing zero effects.

Proof
For the worst input let the two unnamed labels be $1,2$. Use two nonzero orthogonal sectors summing to the full space with respective rows
$(1,0,\ldots,0),\qquad (0,1/(n-1),\ldots,1/(n-1)).$
Swap labels $1,2$ in the second row only. Before the swap $x=1/(n-1)$, afterwards $x=(2n-3)/(n-1)^2$. The margins are
$\frac{3-n}{n(n-1)}<0,\qquad
 \frac{n^2+n-4}{n(n-1)^2}>0.$
For a maximizing $k$ in Theorem 3.1, use its projection example and relabel each of the $k$ deterministic rows to point to the same one of the $m=n-k$ split labels. The companion now has $x=(2m-1)/m^2$, $\sum q_i=2-1/m$ and $D>0$ since $n\ge m$.
For the average use the threshold examples of Theorem 4.2. At $d=10,11$, swap labels one and two on the first basis vector. Two orthogonal effects merge and one vanishes, preserving $X$ while decreasing the sum of scaled norms by $dz$. Thus the new $G$ is the old $G$ plus $dz$, which is positive. For $d\ge12$ swap the first two labels on $Q$ alone, using $138Q/128$ as the second scaled effect in (4.4). Direct substitution in (4.3) gives, in order for $d=12,13,14,15,16$ and $d\ge17$,
$\frac{581117}{98304},\quad \frac{2012681}{341172},\quad
 \frac{63323}{8750},\quad \frac{4255}{512},\quad
 \frac{72737}{8192},\quad \frac{64}{9}+\frac{128}{9d}.$
Appending scaled identities as before preserves both signs. Equation (6.1) applies to every pair. For strict signs alone, a small common admixture of uniform noise gives positive definiteness without affecting indistinguishability.

With just one unnamed label, one-shot probabilities on a spanning set of states recover all effects by normalization. Thus the two-label obstruction is sharp. In the opposite direction, the next result shows how a constraint on the device can remove it.
6.2 Recovery on irreducible sectors
Write $A_i=\bigoplus_\alpha A_i^\alpha$ in any orthogonal decomposition into irreducible common reducing subspaces, of dimensions $d_\alpha$. Irreducibility means that only scalar matrices commute with every restricted effect. Define
$X_{\rm loc}=\bigoplus_\alpha\sum_i\norm{A_i^\alpha}A_i^\alpha .$(6.2)
Theorem 6.2
 Fix known $d,n$ and visibility one. If two POVMs give the same comparison laws for every input and every length up to $2nd^2$, they have the same $X_{\rm loc}$. Each comparison need only say whether a reading matches the first. This is an identifiability bound. The reconstruction below uses limits. The operator is independent of the decomposition, and $X_{\rm loc}\le X$, with equality precisely when every nonzero restriction of each effect has its full norm. For two irreducible POVMs the same hypothesis implies equality of $X$, $R$ and both noise curves.

Proof
Use Heisenberg maps $\mathcal L_i(Y)=\sqrt{A_i}Y\sqrt{A_i}$ and $T=\sum_i \mathcal L_i$. On a sector $T$ is self-adjoint and nonnegative as a Hilbert–Schmidt operator, since each quadratic form is $\norm{A_i^{1/4}Y A_i^{1/4}}_{\rm HS}^2$. Moreover
$\langle Y,(I_{\rm map}-T)Y\rangle_{\rm HS}
 =\tfrac12\sum_i\norm{[\sqrt{A_i},Y]}_{\rm HS}^2 .$
Consequently the spectrum is in $[0,1]$ and the fixed matrices are exactly the commutant, a finite-dimensional instance of the fixed-point theory of quantum operations [7]. On each irreducible sector the restriction $T_\alpha$ has a simple eigenvalue one with projection $\Pi_\alpha(Y)=\tr(Y)I/d_\alpha$. For a gap of $\ell\ge1$ readings the spectral theorem gives
$\norm{T_\alpha^\ell-\Pi_\alpha}_{\rm HS\to HS}
 =\theta_\alpha^\ell ,$
where $\theta_\alpha$ is the second largest eigenvalue on that sector, taken as zero in dimension one. All iterates from the identity stay block diagonal, so the slowest sector controls the gap limit. On the full space the eigenvalue one can be multiple.
After the first reading require $j$ more blocks of length $k$ whose readings all agree with the first. Put $\ell$ unconstrained readings before each block. Summing the unspecified outcomes gives the effect $\sum_i \mathcal L_i (T^\ell  \mathcal L_i^k)^j(I)$, determined by the probabilities for all inputs. As $\ell$ tends to infinity it gives
$M_{kj}=\bigoplus_\alpha\sum_i
 \left(\frac{\tr((A_i^\alpha)^k)}{d_\alpha}\right)^j A_i^\alpha ,
 \qquad k\ge1,\quad j\ge0,$
where at $j=0$ the coefficient is one. For fixed $k$, linear combinations in $j$ allow any polynomial of the parenthesized quantity. Approximate $t^{1/k}$ uniformly on $[0,1]$ by polynomials. The operator error is bounded by the uniform error since the effects sum to $I$. Letting $k$ tend to infinity now gives (6.2). This construction uses only the data, so no choice of sectors affects the result. The inequality and equality criterion follow by subtracting the positive terms sector by sector.
For an irreducible POVM one also recovers the multiset of numbers $p_i^0=\tr(A_i)/d$ from $\tr(M_{1j})/d=\sum_i(p_i^0)^{j+1}$ by Newton's identities. Now take $j$ single-reading blocks followed by $h$ blocks of length $k$, with a long gap before each block. In the gap limit this inserts the factor $(p_i^0)^j$ in each summand of $M_{kh}$. Applying the polynomial argument in $h$ and letting $k$ tend to infinity gives $\sum_i(p_i^0)^j q_i A_i$. Interpolate a polynomial taking value $1/t$ on the distinct positive $p_i^0$ and zero at zero. Applying it to these weights and taking normalized trace gives $\sum_i q_i$.
It remains to justify the finite assertion. Conditional on first label $i$, a later comparison uses $\mathcal L_i$ for agreement and $T-\mathcal L_i$ for disagreement. On $n$ copies of the real space of Hermitian matrices, start with $(I,\ldots,I)$, apply the corresponding block maps in reverse time order and output $\sum_i \mathcal L_i(Y_i)$. For two candidate POVMs take the direct sum of the representations and subtract their outputs. In dimension $2nd^2$ the span generated by words of length at most $l$ starts at dimension one and stabilizes by $l=2nd^2-1$, since any equality of consecutive spans makes it invariant. This is the usual linear representation argument [8]. Agreement up to this length of comparison words, plus the first reading, forces agreement at every length. The limits just used must therefore coincide.

In the regimes of Theorem 6.1 this recovery is not uniformly stable at bounded length. Irreducible POVMs are dense for $n\ge3$. Mix towards a uniform POVM perturbed on three labels by small multiples of $D_0,B_0,-D_0-B_0$, where $D_0$ is diagonal with simple spectrum and $B_0$ is Hermitian with no off-diagonal zero. A full-rank minor of the commutator map on traceless matrices is nonzero at this endpoint, hence vanishes only finitely often along the segment. Approximating the pair in Theorem 6.1 makes their bounded-length data arbitrarily close by continuity of square roots, while their margins remain separated.
