Comparing full-entropy and half-entropy inequalities on the same minimal flat reveals that the gap comes from unsigned versus signed boundary readout rather than a stronger arithmetic input. Proposition 5.1 proves the cross-polytope ceiling, and Theorem 5.2 establishes exact two-leg Smith sharpness at q = 2.

For a rational tensor put

$c_v(T)=\lim_{\eta\downarrow0}\liminf_{m\to\infty}
  \inf_{H(Z)\le m(H(T)-\eta)}
              m^{-1}\log F_v(T^{\otimes m}-Z),$

with coefficient maximum at finite places and Euclidean norm at infinity. Apply (2) to $X^{\otimes m}$, with all letters first and conditional probabilities obtained by disintegrating normalized squares. Thus $R=1,\ c=0,\ A=m\log\|X\|_2$. For $X^{\otimes m}\equiv Y_{p,m}\bmod p^{b_{p,m}}$ on a fixed finite set, $H(Y_{p,m})\le ms$ off zero and $s<H(X)$, the gap grows linearly. Fix $\alpha$, take the common limsup, then send $\alpha\downarrow0$. This proves the rate bound $\limsup_m\sum b_{p,m}\log p/m\le\log\|X\|_2$ for this $H$ without a height hypothesis on the approximants [3, Thm. 7.1].

For any prescribed geometry, [3, Thm. 2.2] identifies the singleton rate bound with $\sum_v c_v(T)\ge0$ on all rational tensors and with this finite test at one fixed prime: for all positive-width formats, all $j\ge1$, $X,B$ integral, if $X\equiv B\bmod p^j$ and $1\le\|X\|_2<p^j$, then

$2^{1-\log\|X\|_2/(j\log p)}
       \le 1+3\exp((H(B)-H(X))/G).$

Synchronizing powers and clearing residual denominators by Chinese remaindering are part of that equivalence. It is universal in the alphabets. It gives the prescribed-$H$ entry to our theorem.

Coupled evaluations.

Apply the compatible extension theorem [3, Def. 3.2, Thm. 3.3] to the product inequality. It chooses one extension $\mathcal H$ over $\overline{\Q}$, and, over each number field, laws of local functionals, exact on products and shared labels. For $F\subset K$ the law at $v$ is a mixture of restrictions at $w\mid v$ with weights $n_w/n_v,\ n_w=[K_w:\Q_{v_0}]/[K:\Q]$. Use unsquared complex absolute values. The soft-sum width is $G+\xi/2$ at infinity and $G$ at a finite place at price $\xi$. At one rational prime take the disjoint union of the compact supports tagged by places of $K$, with masses $n_w$. Restriction is onto the lower support: its compact image has full measure and each neighbourhood of an image point has positive preimage measure. Composita give the finite intersection property with any one prescribed coordinate. Rational placements determine a functional by the wire bound, hence each support embeds in a countable product of compact intervals. Countably many fields suffice. On the inverse limit use the prescribed integral on continuous cylinder functions; surjectivity makes it well defined and positivity gives norm one. Stone–Weierstrass and Riesz give the Radon law. Every finite tensor operation is over one field, so it holds on the limiting pair (place, functional).

Scale the unit-price sample by $P_\xi(T;y)=\xi P_1(T;y/\xi)$. The price of a scalar is $+\xi\log|a|_v$, the negative of its valuation in this convention. Integral domination and the global mean inequality, followed by the infinite-place support estimate, give

$0\le\sum_p\mathbb E_p(\mathcal H(T)-P_\xi(T))\le
\frac{\xi}{[K:\Q]}\sum_{\sigma:K\hookrightarrow\mathbb C}
                  \log\|\sigma T\|_2$(3)

for nonzero algebraic integral arrays. Each finite summand is nonnegative even before expectation. This recovers the existence assertion of OpenAI [7, Thm. 1.3]; its placement convexity, first-price and Gauss extension arguments in §2 remain inputs.

Direct evaluations.

Alternatively infimize $G\log\sum_i\exp((H(T_i)-v_p(T_i))/G)$ over rational decompositions, regularize on powers and stabilize by adjoining equality labels on all subsets and subtracting their values. Write $q_p$ for the result. For a distinguished $D$-letter leg with gain at least $\log D-j_0$ on the specified near-maximal flats, [3, Prop. 6.6] gives

$\sum_{p\in P}\log p\,(H(T)-q_p(T))
       \le \log\max_a\|T_a\|_2+j_0/2 .$

Here the slice letters go second in (2). A single product of stabilizing labels suffices on finite $P$; separate terms of high joint valuation before clearing remaining denominators by a multiplier congruent to one. The minimal-flat proof uses the arithmetic input directly; the prescribed-geometry version uses the residual inequality already obtained. The resulting envelope need only be subadditive on distinct products.

5.1 Readout loss, cross-polytope ceilings, and exact two-leg sharpness

The original measured-subspace argument of [6, 2] obtains a full-entropy $\ell^1$ bound, whereas (2) recovers the half-entropy $\ell^2$ bound on the same minimal flat. The two proofs share the entrywise maximum arithmetic input of Theorem 4.1 (each also uses geometric extraction and approximant bounds); the entropy gap arises from the unsigned-versus-signed boundary readout rather than a stronger arithmetic input.

Proposition 5.1 (Unsigned readout loss and cross-polytope ceiling)

On the minimal homogeneous flat $H$ of Theorem 4.1, write $C_\alpha(V,w)=\sum_{w_{ai}>0}w_{ai}(\log|V_{ai}|-\alpha\log w_{ai})$ for $\alpha\in(0,1]$. (i) For the unsigned full-retention contraction and the indicated Gibbs bound, the arithmetic input of Theorem 4.1 constrains only the entrywise maximum $\|X^{\otimes k}\|_{\max}$ (while geometric extraction and rational span recovery supply the remaining analytic steps). On any nonnegative product family $A_z=\prod_{b=1}^B t_b(z_b)$ ($t_b\ge0$), full retention in an unsigned binary-mask contraction gives $|S|=\prod_{b=1}^B\|t_b\|_1$ (an $\ell^1$ ceiling with zero cancellation, noting that an $\ell^1$ upper bound exceeding the sharp bound is not a lower bound on all unsigned algorithms), whereas the signed masks of Section 4 (using rational coefficients only in the geometric span recovery) yield integral pieces with $\sum_{\mathbf j}\|C_{\mathbf j}\|_2^2\le 2^B\prod_b\|t_b\|_2^2$ and pass through $\|X^{\otimes k}\|_{\max}\le\|X\|_2^k$ directly to the Euclidean $\ell^2$ bound. On a balanced-array row–column type class $\mathcal C_\pi$ of size $N_\pi$ and entry modulus $M_\pi$, $\|X|_{\mathcal C_\pi}\|_q=N_\pi^{1/q}M_\pi$ has normalized limit $C_{1/q}(V,w)$, whose free-column Gibbs maximum is $\sum_a\log\|V_a\|_q$; hence $\alpha=1/q$ is the Gibbs dual of the Archimedean norm exponent. (ii) Under the full-entropy comparison $\sum_p(\log p)L_p(V)\le C_1(V,w)$ (with supporting $w$), every full-row-rank integral $A\in M_{r\times m}(\Z)$ obeys the cross-polytope $\ell^1$-Arakelov bound

$\sum_p(\log p)L_p(A)\ \le\ B_1(A)
 :=\inf_{S\in GL_r(\R)}
  \Bigl[\sum_{a=1}^r\log\|(SA)_a\|_1-\log|\det S|\Bigr],$(4)

satisfying $B_2(A):=\tfrac12\log\det(AA^t)\le B_1(A)\le B_2(A)+\tfrac r2\log m$. For $r=1$, $B_q(A)=\log\|A\|_q$ and $B_q(A^{\otimes n})/n=\log\|A\|_q$ is invariant under disjoint tensor powers: neither whitening nor amplification shrinks $B_1$ to $B_2$.

Proof

In Theorem 4.1 (cf. [6, project 02, M82827]), entry sizes enter only via $\|X^{\otimes k}\|_{\max}$. Nonnegative summands do not cancel, giving $\sum_z\prod_b t_b(z_b)=\prod_b\|t_b\|_1$, whereas Section 4 bounds $\sum_{\mathbf j}\|C_{\mathbf j}\|_2^2\le 2^B\prod_b\|t_b\|_2^2$ and uses $\|X^{\otimes k}\|_{\max}\le\|X\|_2^k$. On row words of length $n$ with letter counts $m_a=n/r+o(n)$ and incidence table $\pi$ ($r\pi/n\to w$), $N_\pi=\prod_a\binom{m_a}{(\pi_{ai})_i}$ and $M_\pi=\prod_{a,i}|V_{ai}|^{\pi_{ai}}$, so Stirling gives $(r/n)\log(N_\pi^{1/q}M_\pi)\to C_{1/q}(V,w)$; Gibbs' inequality $\sum_i w_i\log(|v_i|^q/w_i)\le\log\sum_i|v_i|^q$ (attained at $w_i\propto|v_i|^q$) yields $\max_w C_\alpha(V,w)=\sum_a\log\|V_a\|_{1/\alpha}$.

For (ii), fix $S\in GL_r(\R)$ and round $MS$ to nonsingular $T_M\in M_{r\times r}(\Z)$. At dilation $t>0$ on a finite prime set $P$ containing all divisors of $\det T_M$, appending neutral axes at $-K\to-\infty$ gives $F_{p,[T_M A,I_r]}(t)\to F_{p,A}(t)+v_p(\det T_M)$ (Section 8) with identity weights vanishing. Applying $C_1$ to the limit cluster point $w$ on $T_M A$ and Gibbs at $\alpha=1$ gives $\sum_{p\in P}(\log p)F_{p,A}(t)+\log|\det T_M|\le\sum_a\log\|(T_M A)_a\|_1$. Subtracting $r\log M$, letting $M\to\infty$, taking $\inf_S$, $t\to\infty$, and exhausting $P$ proves (4). Hadamard with $\|x\|_1\ge\|x\|_2$ gives $B_1(A)\ge B_2(A)$; setting $S=(AA^t)^{-1/2}$ with Cauchy–Schwarz gives $B_1(A)\le B_2(A)+\frac r2\log m$. At $r=1$, $S$ cancels, leaving $B_q(A^{\otimes n})/n=\log\|A\|_q$ (e.g. $\log 3$ vs.\ $\frac12\log 3$ on $V=(1,1,1)$).

Theorem 5.2 (Exact two-leg Smith price and sharpness at $q=2$)

Let $T\ne0$ be an integral matrix of rank $r>0$ placed at two sites at distance $s>0$, with $p$-adic Smith exponents $e_1,\dots,e_r\in\Z_{\ge0}$ and $r\times r$ minor gcd $d_r(T)$. For every homogeneous flat in the minimal-flat family (in particular $H$): (i) $H(T)=s\log r$ and the direct evaluation $q_p$ of Section 5 satisfies $q_p(T)=p_p^\infty(T)=p_p(T)=s\log\sum_{j=1}^r e^{-e_j/s}$. The loss $d_p(T;s):=H(T)-q_p(T)=-s\log(r^{-1}\sum_j e^{-e_j/s})$ increases in $s$ to $\bar e_p:=r^{-1}\sum_j e_j$, and for every finite $P$, every $s>0$, and any $r$ independent rows $R$,

$\sum_{p\in P}(\log p)\,d_p(T;s)
 \le\frac1r\log d_r(T)
 \le\frac1{2r}\log\det(T_R T_R^t)
 \le\log\max_a\|T_a\|_2,$

with $\sup_{s,P}\sum_{p\in P}(\log p)\,d_p(T;s)=r^{-1}\log d_r(T)$; thus the slice bound holds on all two-leg matrices with $j_0=0$ and no gain hypothesis. (ii) On every Sylvester Hadamard matrix $H_n$ ($n=2^k$), $d_n(H_n)^2=n^n$, so the supremum equals $\frac12\log n=\log\max_a\|(H_n)_a\|_2$, whereas the $\ell^1$ bound $\log n$ is exactly twice the truth. (iii) For every $q>2$, the $j_0$-free bound $\sum_{p\in P}(\log p)\,d_p(T;s)\le\log\max_a\|T_a\|_q$ fails on $H$ itself: at finite scale $s=1$ on $H_4$ ($2$-adic Smith exponents $0,1,1,2$),

$(\log 2)\,d_2(H_4;1)=-2(\log 2)\log\!\left(\frac{1+e^{-1}}{2}\right)
 =0.5266\ldots>0.3466\ldots=\log\max_a\|(H_4)_a\|_4,$

which refutes $q=4$ at $s=1$, while letting $s\to\infty$ on $H_4$ refutes every $q>2$ via $\frac12\log 4>\frac1q\log 4$. Moreover, any general $\ell^q$ slice bound ($q>2$) with arbitrary linear $j_0$-allowance contradicts the balanced-array transfer of Section 6, where $j_0\to0$ while the zero-step $H_2$ test forces loss $\log 2>C_{1/q}(H_2,\mathrm{unif})=(2/q)\log 2$.

Proof

Invertible rational site maps reduce $T$ to $I_r$, giving $H(T)=s\log r$. Write $T=P\operatorname{diag}(p^{e_j})Q$ with $P,Q\in GL(\Z_{(p)})$. For any rational decomposition $T=\sum_i T_i$ ($r_i=\rank T_i$, $v_i=v_p(T_i)\in\Z$, possibly negative) and any $k\in\Z$, $X_k:=\sum_{v_i<k}T_i=T-\sum_{v_i\ge k}T_i$ is $p$-integral and $\equiv T\bmod p^k$ for $k\ge1$. On the $N_k:=\#\{j:e_j<k\}$ indices below $k$, the principal block of $P^{-1}X_k Q^{-1}$ is $D_{\rm sub}(I+D_{\rm sub}^{-1}p^k E_{\rm sub})$ with second factor $\equiv I\bmod p$, hence invertible; thus $\sum_{v_i<k}r_i\ge\rank X_k\ge N_k$ for all $k\in\Z$. By Tonelli's theorem,

$\sum_i r_i e^{-v_i/s}
 =\int_\R s^{-1}e^{-u/s}\Bigl(\sum_{v_i\le u}r_i\Bigr)\,du
 \ge\int_\R s^{-1}e^{-u/s}\#\{j:e_j\le u\}\,du
 =\sum_{j=1}^r e^{-e_j/s},$

giving $p_p(T)\ge s\log\sum_j e^{-e_j/s}$, attained by the rank-one Smith summands $T=\sum_j p^{e_j}p_j q_j^t$. Kronecker products add Smith exponents, so $p_p^\infty(T)=p_p(T)$; two-leg stabilizers are singletons (value $0$, Smith form $(1)$) or identities $I_m$ (value $s\log m$, repeating exponents $m$ times), so $q_p(T)=p_p(T)$. With $X$ uniform on $\{e_j\}$, convexity of $\kappa(\theta)=\log\mathbb E e^{-\theta X}$ gives monotonicity and limit $\bar e_p$ for $d_p(T;s)=-\kappa(1/s)/(1/s)$. Summing over $p$ gives $\log d_r(T)$, and Cauchy–Binet plus Hadamard give $d_r(T)^2\le\det(T_R T_R^t)\le\prod_{a\in R}\|T_a\|_2^2$, proving (i). Sylvester $H_n$ has $|\det H_n|=n^{n/2}$ and row $\ell^q$-norm $n^{1/q}$, proving (ii); on $H_4$, $\frac14(1+2e^{-1}+e^{-2})=(\frac{1+e^{-1}}{2})^2$ gives the $s=1$ violation in (iii) (exact values $0.526633\ldots>0.346574\ldots$), and combining Proposition 5.1(i) with the $H_2$ test at the end of Section 6 rules out any general $\ell^q$ bound for $q>2$.

At general local scale $\xi>0$ in a coupled witness, the same Smith reduction on every sample gives the deterministic two-site price $P_\xi(T)=s\log\sum_{j=1}^r p^{-\xi e_j/s}$; thus the direct normalization $e^{-e_j/s}$ in Theorem 5.2(i) sits at $\xi=1/\log p$, whereas the coupled unit-price aggregate of Section 13.2 sits at $\xi=1$. In particular, all one-site prices (logarithms of coefficient maxima) and all two-site prices are completely forced independently of the witness, while two-site sharpness in Theorem 5.2 does not by itself classify multi-leg prices (which require genuine three-site tests, as proved in Section 13.2 and Appendix E).
