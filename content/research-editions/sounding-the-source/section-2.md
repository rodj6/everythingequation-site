A *source* specifies an underlying description and a law for the results of permitted probes. A *physical realization* specifies the systems, their dynamics and the resources that can connect successive operations. A *readout* maps the results to records. A *report* may compress the full record available to an observer. For instance, the displayed outcome may omit the setting, a clock reading, a failed preparation or a stopping flag relevant to a later experiment.

We compare sources at a common interface. It specifies the preparations, admissible controls, their back-action, possible continuations and recorded outcomes. A policy may use earlier outcomes and independent randomness. A reset clears exactly the systems named. If the observer can retain an ancilla coherently, the menu includes the resulting strategy as a whole. Substituting a classical outcome for that ancilla can change the response law.

**Definition 2.1 (Mathematical Echolocation).**

*Mathematical Echolocation* is the inference of structure, resource requirements and predictions by varying the permitted probes and comparing the resulting response laws. For a class $\mathcal{R}$ of realizations, write $\mathcal{O}(R)$ for the family of transcript laws indexed by admissible policies. Two realizations are *observationally equivalent* if these families agree. Data constraints $I$ determine the compatible set

$$
\mathcal{C}(I)=\{R\in\mathcal{R}:\mathcal{O}(R)\text{ satisfies }I\}.
$$

When $\mathcal{C}(I)$ is nonempty, the sharp lower bound on a resource of cost $c$ is $\inf_{R\in\mathcal{C}(I)}c(R)$. The possible values of a property $g$ form $g(\mathcal{C}(I))$, modulo any stated equivalence. The property is identified when this set is a singleton. Taking $g$ to be the probability of an unmeasured event gives a forecast.

An empty compatible set rejects the joint assumptions. For a bounded scalar target under absolute loss, the midpoint of the infimum and supremum minimizes worst-case error, which equals half their difference. Every estimate is at least that far from one endpoint, and compatible values approach both endpoints even if neither is attained. Figure [1](/research/sounding-the-source/section-2#figure-1) illustrates how one response can leave many forecasts possible.

For linear tests on a vector space of process coordinates, an added list of tests resolves the remaining alternatives precisely when its common kernel contains no nonzero difference of still-compatible processes. This follows by subtraction. The tests need only separate attainable differences, and the interface must permit the proposed functionals.

Suppose a monoid of linear transformations preserves the set of unresolved differences. A functional applied after these transformations separates every remaining pair if and only if it is nonzero somewhere on the orbit of each nonzero difference. If every functional on the span of the differences is available up to affine rescaling, every nonzero functional works in this sense precisely when each such orbit spans the space. Indeed, a proper orbit span has a nonzero annihilator.

![Permitted probes map several realizations to the same response y. Their forecasts span a range bounded by inf g and sup g.](/publications/research-editions/sounding-the-source/figure-1.svg)

**Figure 1.** An observed response $y$ selects a set of compatible realizations. The segment joins the extreme limits of the forecast $g$ on that set. Identification occurs when these limits coincide.

### 2.1 Predictive information in a record

Consider a finitely branching experiment with a countable list of preparations and finite histories $h$ of commands and outcomes. Write $K(y\mid h,\operatorname{do}a)$ for the probability of outcome $y$ when the observer issues command $a$ after $h$. We require consistency under restriction to prefixes, independence of later choices and the same kernel for all policies implementing that command after $h$. If controller memory affects the kernel, include it in the description. We consider only histories reachable with positive probability. The intervention symbol distinguishes a commanded operation from conditioning on a passive observation.

**Proposition 2.2 (Predictive quotient and autonomous rival).**

Identify histories with the same available continuation tree and the same future record law under every continuation. The resulting classes update deterministically after each realized command and outcome. Every sufficient deterministic history summary maps onto these classes. If the current report must also be displayed, require equality of that report and include later reports among the predicted records. If $r$ predictive classes occur over one report, a sufficient deterministic supplement to that report needs at least $r$ values, and $r$ suffice.

An autonomous stochastic law on histories agrees with the original law under every permitted policy. No transcript test can distinguish the two descriptions.

*Proof.*

Equivalent histories have the same next law. Append a command and a positive-probability outcome. Combine any continuation on that branch with arbitrary permitted continuations elsewhere. Dividing each joint probability by the common branch probability gives the same future laws at the two successors. Their trees also agree. This defines the update on classes. Sufficiency prevents a summary from merging inequivalent histories. Indexing the classes over each report attains the bound.

For the autonomous rival, take the kernels themselves as primitive. Multiply successive kernels and the policy’s conditional command probabilities along each path. The chain rule gives the original cylinder probabilities. Summing disjoint stopped paths handles stopping rules. The consistent cylinders determine the sequence law on a countable tree. A randomized decision integrates the same function against the two laws, so the minimum error with equal prior probabilities is $1/2$.

□

A report alone suffices exactly when equal reports imply equal predictions and availability. If the report updates deterministically from each new symbol, induction reduces the test to one-step laws and available commands on each report fibre. For coherent strategies an unrestricted rival can take the compatible causal process functional as primitive. It gives each instrument’s probabilities, including terminal joint measurements. This construction requires neither simultaneous outcomes for incompatible commands nor a bound on implementation cost.

**Example 2.3 (A bit and an unbounded counter).**

A fair latent bit is held fixed. Each probe independently returns one with conditional probability $3/4$ or $1/4$ according to the bit. After $u$ ones and $v$ zeros the posterior odds are $3^{u-v}$. The next probability is strictly increasing in $u-v$, which also fixes all future laws. At time $T$ there are $T+1$ predictive classes, of which $T$ are possible with last symbol one. With no horizon the signed counter takes infinitely many values. Yet a stochastic generator with two private states suffices. A one-state generator without feedback cannot give distinct conditional probabilities. Refreshing the bit at every probe preserves each marginal but changes the probability of two successive ones from $5/16$ to $1/4$.

### 2.2 Reconstruction up to linear coordinates

For a homogeneous process with a common finite menu closed under concatenation, let $P(w)$ be the probability of the outputs of a word of command–outcome pairs under its prescribed commands. Fix an initial preparation, take $P(\varnothing)=1$ and give impossible words probability zero. These path probabilities determine the law under each policy. Form the Hankel matrix $H[u,v]=P(uv)$.

**Proposition 2.4 (Reachable and observable part).**

The reachable and observable linear realization is unique up to invertible linear coordinates and has dimension $\operatorname{rank}H$. With no additional archive this rank is at most $m$ for an $m$-state classical memory and at most $d^{2}$ for a $d$-dimensional quantum memory with fixed linear outcome maps. Two finite linear models of dimensions $m,n$ that differ on any word differ on one of length at most $m+n-1$.

*Proof.*

On the real row span, the shift $S_{\ell}f(v)=f(\ell v)$ takes row $u$ to row $u\ell$. Start at the empty row and evaluate at the empty suffix. In any realization, mapping each reachable vector to its future weights intertwines the shifts and maps the reachable span onto this row space. Its kernel is the unobservable subspace. Thus reachability and observability give the asserted isomorphism, and at finite rank characterize least dimension. Factoring through probability vectors or Hermitian matrices gives the dimension bounds. To compare two models, propagate their initial pair by block-diagonal maps and subtract their final evaluations. The reachable span starts in dimension one and becomes invariant whenever a length adds nothing. It has therefore stabilized by length $m+n-1$.

□

At finite rank $r$, select $r$ prefixes and suffixes with invertible intersection $H_{0}$. In coordinates given by the selected suffixes, the update of a row vector is right multiplication by $H_{0}^{-1}H_{\ell}$, where $H_{\ell}[u,v]=P(u\ell v)$ on the selected indices. The empty prefix gives the initial row, and $H_{0}^{-1}$ times the empty suffix column on the selected prefixes gives the evaluation vector. An observed minor rules out smaller linear realizations when its least singular value exceeds the operator-norm error bound. Extrapolation to all lengths requires a rank or model bound. Positive and completely positive realizations impose further constraints [[18](/research/sounding-the-source/references#ref-18)].
