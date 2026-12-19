Two parallel branches extend the signed square estimate: the coupled field-tower selection supplies algebraic tensor expectations, while direct slice envelopes build marked systems with a single signed determinant budget across all contexts.

For a positive binary path on a finite block $I$, let $\Omega_{I,j}$ consist of lists of $2^j$ words in which each word occurs equally often, $j\ge|I|$. Use endpoints $(0,0),(0,L)$, class sites $(b_j e,0)$ for the finite break levels $e$, and put $b_j=\sqrt{2/2^j}, h_I=\log|\Omega_{I,j}|$. Given integral column directions $v_i=(V_{ai})_a$ on $r>0$ rows, paths $x_i$ and offsets $\beta_i$, use the nonzero coefficient rule

$T_{(i,u),(a,u),\,((i,[u]_{x_i(e)}))_e}=V_{ai}X_i,\qquad
 \operatorname{ord}(X_i)=\frac{b_j}{2}\int_0^\infty
     \log|\{[u]_{x_i(t)}:u\in\Omega_{I,j}\}|\,dt-\beta_i .$

Use full unit axes first. Evaluate the weighted price by coefficient types in powers: for degree $D$ in $l$ variables the error after division by $n$ is at most $G\log\binom{nD+l}{l}/n$ [7, Prop. 2.5]. A row-count projection adds at most $Gr\log(n+1)/n$. The geometric value $Y$ and the mean local value $Z_p$ at $1/\log p$ are centred by $r(Y-L(h_I+\log r)),\ r(Z_p-L(h_I+\log r))$. Keep one sample on each finite calculation. Take expectations first, then $j$, then $L$, then cofinal supports and levels. On one basis column transitivity gives successive fibres of sizes $d_\nu$ retained to $\xi_\nu$. The linear term of the half perimeter cancels the weight correction, leaving

$Lh_I+\beta_i+
 \tfrac12\sum_\nu(\sqrt{L^2+b_j^2\xi_\nu^2}-L)\log d_\nu
 =Lh_I+\beta_i+O_{I,e}(L^{-1}).$

All sites see the tag on a block sum. Its soft sum tends after centring to ordinary addition, uniformly between this basis lower bound and the geometric upper bound.

Theorem 6.1 (One signed budget)

On one system, the limiting quantities are precisely

$\begin{aligned}
J &=\int_\R\big(\mu\sum_i v_iF_{x_i}(a-\beta_i)-r1_{a<0}\big)\,da,\\
\Delta_p&=\val_p\sum_i v_i\tau_{-\beta_i}j_p(F_{x_i}).
\end{aligned}$

There is one nonnegative array $w$, supported on $V_{ai}\ne0$, of row sums one and column sums in $\partial_\beta J$, such that

$0\le(\log p)(J-\Delta_p)\le b_p^{\rm der},\qquad
 \sum_p b_p^{\rm der}\le C_2(V,w)
 :=\sum_{w_{ai}>0}w_{ai}\log(|V_{ai}|/\sqrt{w_{ai}}).$

The majorants are first losses of the coupled arrays. Disjoint spanning lists on $r,s$ rows satisfy $M(AB)=sM(A)+rM(B)$ for $M=J,\Delta_p$, with every column pair present. On horizontal lists of operators the same assertion includes the two mixed products with floors and their floor–floor product.

Proof

Use the geometric ranks of [2, Props. 5.14, 5.17–18]. In a geometrically near-maximal power type keep its row and column counts. In a fixed upper word the sum of squares is bounded by the sum over compatible contingency tables of the product of the squared entries, times the conditional multinomial count of lower words. Taking logs per letter, with frequencies $\theta_{ai}$ and row marginal $\theta_a$, gives $\sum\theta_{ai}\log|V_{ai}|+
\frac12\sum\theta_{ai}\log(\theta_a/\theta_{ai})$. The polynomial number of contingency tables disappears at fixed alphabets. Apply the slice inequality to the whole retained row/column type; the maximizing contingency is only a bound on its square norm. At fixed positive price let the type order grow before taking the right derivative at zero. The nonnegative secants are bounded by these first losses. The geometric centring forces $\theta_a\to1/r$ (an entropy deficit in the row law costs order $L$). Testing the same types at changed offsets gives a supporting column marginal, since the change is their frequency times the offset increment. Compactness gives $w=\lim r\theta$, the same for every finite prime sum and hence the entire nonnegative series. The first-loss construction and the limiting inequalities with this order of expectations are [5, Thm. A, §6].

For realization, decode each finite alphabet by long binary blocks with nearly equal fibres. Use the same decoding in every occurrence. Lift to positive paths before taking their common limit, then copy with the divisor schedule $d\mid(N!)^N$; the unmatched squared mass for a fixed replication $q$ is at most $\sum_{\ell\mid q}v_\ell(q)/N$. Adding a neutral identity at offset $c$ gives $rc+\int_c^\infty R(a)\,da$. Differences from the left recover the closed rank tail $R(c)$, including its atoms. Stacking equations recovers every rational formula. At $p$, adjoining the axis floor at depth $k$ gives the literal join length $\Delta_p([V,I])+rk$ with the new offsets $-k$. The grading, strictification and compatible truncation theorems [2, Lems. 5.3–4, §6.2–6.25] give actual comparison spaces on the full domain. Decreasing tilts intersected with the origin give pure steps; projected deeper kernels and division recover the marks of their rational images. No prime value is chosen again. The pair-sum and mixed-window copy calculation of [5, Thm. A, §3] uses these same joins, yielding literal clean pairs and canonical residue extension as in Definition 2.2. For a product the joint and separately balanced lists differ by a subexponential fraction whose correction cancels the centring. The next proof gives the estimates also for the direct selection.

On an initial product of steps of masses $u_a$, insert unrestricted columns $v_i$ successively, ending at the whole target. The ordered sum of the gaps between each new mark and the sum of the preceding mark and $v_io_p$ obeys $C_2([I,V],w)$, with column masses exactly $(u_a,\mu S_i-\mu S_{i-1})$; see Section 8. The initial axes cost zero length but can contribute entropy. In a universal bound $a\sum w\log|V_{ai}|+b\sum w\log(1/w)$, the scalar $n>1$ forces $a\ge1$; the two-column Hadamard basis on two empty initial steps has index two, every entry a unit and row entropy at most $2\log2$, forcing $b\ge1/2$.

[Figure: Flowchart showing two branches from the minimal arithmetic flat through the signed square estimate: the upper branch passes through the field tower and expectations, and the lower branch passes through slice envelopes in all contexts, both converging into marked systems with a common bound.]

Figure 2. The two selections. Only the upper branch supplies an evaluation law on all algebraic tensors as part of its witness.
