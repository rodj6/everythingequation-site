Several probes can close one another’s blind spots. Their supports determine whether they cover the channel and whether the individual unitary descriptions agree where they overlap.
 Let $\HH$ have dimension $n\ge2$. Consider a nonempty finite family of pure probes $\psi_i$, with supports $S_i\subset\HH$ at a designated party. The channel $\Phi$ there is the same for all tests. At the other parties we allow arbitrary product channels, even ones depending on $i$. Let
$R_{\mathcal S}(\ep)=
 \sup\{\Delta_\HH(\Phi): F_{\psi_i}\ge1-\ep\ \text{for every }i\},$
where the supremum includes the other channels and $\mathcal S$ denotes the fixed probes. Constants in asymptotic estimates can depend on the probes. We call the supports spanning if $\sum_i S_i=\HH$ and connected if the graph joining $i,j$ when $S_i\not\perp S_j$ is connected. A spanning family is indecomposable if
$\left(\sum_{i\in I}S_i\right)\cap\left(\sum_{i\notin I}S_i\right)
 \ne\{0\}$(4.1)
for every nonempty proper set of indices $I$. Thus even an oblique direct sum is excluded. A single spanning support satisfies this condition.
For rank-one supports the scalar criterion for process infidelity in [7] already distinguishes the two vanishing rates. Here the constraints come from entire Schmidt supports, the other channels may compensate for the one under test, and we bound half diamond distance to the nearest unitary without specifying it in advance. This distinction also leads to the two probe counts in Corollary 4.2.
Theorem 4.1 (Three stability regimes)
 Exact certification, $R_{\mathcal S}(0)=0$, holds precisely for spanning, connected families. As $\ep\downarrow0$,
$R_{\mathcal S}(\ep)=
 \begin{cases}
 \Theta(1),&\text{if spanning or connectivity fails},\\
 \Theta(\sqrt\ep),&\text{if spanning and connected but decomposable},\\
 \Theta(\ep),&\text{if spanning and indecomposable}.
 \end{cases}$
On common spaces the same conclusions hold if the supremum chooses one channel per other party and reuses it for all probes.

Proof
Use a single isometry $V$ for $\Phi$. For all sufficiently small $\ep$, the angle estimates in Section 3, including the one-dimensional case, give bath unit vectors $e_i$ and unitaries $U_i$ of $S_i$ such that for the inclusion $J_i:S_i\to\HH$,
$\|VJ_i-(J_iU_i)\otimes e_i\|\le C\sqrt\ep .$(4.2)
Here $C$ can be taken as $\max_i\sqrt{2/p_i}$ with $p_i$ the least positive marginal eigenvalue. Compare the cross products $(VJ_i)^*VJ_j=J_i^*J_j$ with those of the approximants. The latter have norm $|\langle e_i,e_j\rangle|\,\|J_i^*J_j\|$, whence
$(1-|\langle e_i,e_j\rangle|)\,\|J_i^*J_j\|\le 2C\sqrt\ep.$
On an edge the second factor is positive. Align phases along a spanning tree rooted at $o$, absorbing inverse phases in the $U_i$. It follows that $\|e_i-e_o\|=O(\ep^{1/4})$ for a connected family.
Write $Vx=Ax\otimes e_o+Dx$, with $Dx\in\HH\otimes e_o^\perp$. Then $\|DJ_i\|=O(\ep^{1/4})$. When the supports span, $\sum_i J_iJ_i^*\ge fI$ for some $f>0$, so $f\|D\|^2\le\sum_i\|DJ_i\|^2$. Applying Lemma 3.2 to the entire local space gives
$\Delta_\HH(\Phi)\le\|I-A^*A\|=\|D\|^2=O(\sqrt\ep).$(4.3)
We used equality of the spectra of $AA^*$ and $A^*A$. In particular at zero error the bath ray is common and the channel is unitary. If the supports fail to span, dephase between their span and its orthogonal complement. If the graph is disconnected and the supports span, dephase between a component span and its orthogonal complement. With identities elsewhere all tests pass exactly, but an equal superposition across the split gives an equal mixture, at half trace distance at least $1/2$ from every pure state.
Improvement under (4.1). Indecomposability implies connectivity. The finite-dimensional linear map
$(L,(z_i)_{i\ne o})\longmapsto (LJ_i-z_iJ_i)_i,\qquad z_o=0,
 \qquad L\in\operatorname{End}(\HH),\quad z_i\in\CC$(4.4)
is injective. Indeed each $S_i$ in a kernel element lies in a single eigenspace of $L$. Distinct eigenvalues give a direct sum and hence a forbidden partition. With a common eigenvalue the anchor forces it to be zero, and spanning gives $L=0$. Conversely a splitting gives a nonzero kernel element by projection along the summand containing $S_o$. For lines this is the scalar-operator condition recorded in [7].
For small enough $\ep$, $\|A^{-1}\|\le2$ by (4.3) and the tree estimate gives $|\langle e_o,e_i\rangle|\ge1/2$. Write $e_i=\langle e_o,e_i\rangle(e_o+w_i)$ with $w_i\perp e_o$, so $w_o=0$. With $B=(A^{-1}\otimes I)D$ we have
$\|BJ_i-J_i\otimes w_i\|\le4C\sqrt\ep .$
In fact, apply $A^{-1}\otimes(\Pi_{e_o^\perp}-w_i\bra{e_o})$ to (4.2). The bath factor kills $e_i$ and has norm at most $\sqrt{1+\|w_i\|^2}\le2$. Equip (4.4) with the direct-sum Hilbert–Schmidt and Euclidean norms, and denote its least singular value by $\sigma>0$. Apply it separately to the components of $B$ and $w_i$ in an orthonormal bath basis and sum the squared inequalities. This yields
$\|D\|^2\le\|B\|_{\HS}^2
 \le 16 C^2\ep\,\sigma^{-2}\sum_i\dim S_i .$
This proves the linear upper bound. For a matching lower bound mix the identity channel with weight $1-\ep$ and a unitary channel of weight $\ep$ taking some unit vector to an orthogonal vector. Every test passes with probability at least $1-\ep$. On this input the largest output eigenvalue is $1-\ep$ for $\ep\le1/2$, so comparison with any pure output costs at least $\ep$.
Oblique splitting. Suppose the supports span and split across an algebraic direct sum $\HH=M_0\dotplus M_1$ with each $S_i$ contained in one summand. Let $P$ project onto $M_1$ along $M_0$, and take a two-dimensional bath. For small $\delta>0$ define
$W_\delta x=(I-P)x\otimes\ket0+
 Px\otimes(\cos\delta\,\ket0+\sin\delta\,\ket1),\qquad
 V_\delta=W_\delta(W_\delta^*W_\delta)^{-1/2}.$
The cross terms of $W_\delta^*W_\delta$ change from their values at zero by the factor $\cos\delta-1$, so $W_\delta^*W_\delta=I+O(\delta^2)$ and $\|V_\delta-W_\delta\|=O(\delta^2)$. On each probe $W_\delta$ reproduces the input tensored with a unit bath vector. After the normalization the component orthogonal to the probe therefore has squared norm at most $C_0\delta^4$ with some fixed $C_0>0$. Use identities on all other parties.
Choose a unit $x$ with $x,Px$ independent, and use the normalized input $(W_\delta^*W_\delta)^{1/2}x/\|W_\delta x\|$. The output has two positive eigenvalues whose product is the determinant of the normalized bath Gram matrix,
$\frac{\sin^2\delta\,\|(I-\pr x)Px\|^2}{\|W_\delta x\|^4}.$
Indeed the two system columns before normalization are $x+(\cos\delta-1)Px$ and $\sin\delta\,Px$. The smaller eigenvalue is at least the product and lower bounds the distance to every pure state by measuring its comparison ray. Taking $\delta=(\ep/C_0)^{1/4}$ proves the required square-root lower bound.

Corollary 4.2 (Minimum number of probes)
 In dimension $n\ge2$ with allowed marginal ranks at most $r<n$, the minimum numbers of pure probes for exact certification and for $R_{\mathcal S}(\ep)=O(\ep)$ are respectively
$\left\lceil\frac{n}{r}\right\rceil,\qquad
 \left\lfloor\frac{n}{r}\right\rfloor+1 .$
This assumes access to a partner of dimension at least $r$. If $r=n$, one full-rank probe suffices for both.

Proof
Spanning needs $kr\ge n$ for $k$ tests. At equality every spanning family is an algebraic direct sum if $k>1$. For sufficiency take $kr$ distinct positive numbers $t$ and group their columns $(1,t,\ldots,t^{n-1})^\mathsf T$ in sets of size $r$. Each group spans one support, realized by choosing a Schmidt basis there. The Vandermonde determinant gives dimension $\min(n,jr)$ for every $j$ groups, and the original columns from different groups have positive inner products. When $kr>n$ the dimensions on the two sides of every proper partition sum to more than $n$, proving (4.1).

For an explicit four-dimensional example take $\HH=\CC^2\otimes\CC^2$ and let the second qubit share a Bell state with the partner. Prepare the first qubit in one of the three states
$\ket0,\qquad (3\ket0+4\ket1)/5,\qquad \ket1 .$
The first two supports are nonorthogonal complementary planes. They certify unitarity at zero error, with square-root stability. Any two of the three planes span $\HH$, so the three together satisfy (4.1) and give linear stability even though every pair has zero intersection. Using just the first and last would allow complete dephasing of the first qubit.
