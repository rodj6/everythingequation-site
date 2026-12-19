# What the discovery index turned up

See [Arithmetic research and the discovery queue](arithmetic-findings.md) for the three connected preprints, their statement audit and the Gaussian and spectral comparisons.

This is an internal research reading of the approved web editions. The [snapshot](discovery-checks.json) records the actual candidate IDs, source locations, methods and one dependency trace. The scores prioritise reading. All matches discussed below remain proposed. The statements attributed to the original papers retain their own hypotheses and status. The calculations check narrow claims and examples. No independent proof certification or new resolution of an open problem is claimed.

After updating the data, run `npm run research:discover -- spectral-profiles`, `npm run research:discover -- observable-completion` and `npm run research:discover -- quintic` to inspect the live queue. Run `node research-audit/discovery-examples.mjs` for four exact arithmetic checks against the snapshot. The [method guide](../AI_DISCOVERY_INFRASTRUCTURE.md) includes the executable trace query. Links beginning with a slash refer to website paths. The snapshot preserves the record IDs if an anchor later moves.

Run `node research-audit/discovery-audit.mjs` to extract all source records afresh, check the cited locations and compare this reading with the current candidates. Review any changes to the claims, counterexamples and methods before replacing the private snapshot with `node research-audit/discovery-audit.mjs --refresh`. This command never updates source pins or public data.

The snapshot records the raw output of the matching methods so that even a failed proposal can be reproduced. For the current disposition of any match, consult the generated `discoveries.jsonl` and `connections.jsonl` and read its decision history. Keep prior decisions when updating this report. The [decision workflow](../AI_DISCOVERY_INFRASTRUCTURE.md#recording-a-decision) describes the evidence required to reopen a question.

## Can a spectral method identify a quantum measurement?

**Editorial comparison `discovery-c69922feb9dac5d1`.** [Spectral Profiles, Theorem 7.2](/source-readout/spectral-profiles/06-inverse-response#theorem-7-2) treats equal known modal weights, a known count \(m\) and a known positive clock step \(\tau\). Multiply the response at \(k\tau\) by \(m\). This gives the power sum of \(x_i=\exp(-\tau\lambda_i)\). [Unsharpness, Theorem 7.1](/research/unsharpness/section-7#theorem-7.1) uses fresh preparations. At a fixed probe \(\rho\) the unnamed coincidence probabilities give the power sums of \(x_i=\operatorname{tr}(\rho A_i)\).

For an exact example take \(x=(4,2,1,1)/8\). These are both admissible scalar probabilities and exponential samples of positive rates. After scaling the roots by 8 the power sums are \(8,22,74,274\). Newton's recursion
\[
 k e_k=\sum_{j=1}^{k}(-1)^{j-1} e_{k-j}p_j,\qquad e_0=1
\]
gives the polynomial \(t^4-8t^3+21t^2-22t+8\). The script checks its roots and the double root at 1. Thus the same scalar reconstruction handles repeated roots in this example.

A single probe still leaves the operators undetermined. The quantum proof needs a common permutation across all probes, obtained by factorisation over affine state coordinates. On the spectral side taking logarithms recovers rates only with the calibrated clock. Eigenvectors remain undetermined. A useful next test would bound how root collisions and small exponential samples degrade each recovery.

## Can one rank calculation serve two hidden-state problems?

**Editorial comparison `discovery-70cc350ca4b1f628`.** Compare [Observable Quotients, Proposition 7.7](/source-readout/observable-quotients-and-exact-projected-dynamics/minimal-dynamical-completion#prop:observability) with [Covariance Bounds, Theorem 4.2](/research/covariance-bounds/section-4#theorem-4.2). Under the proposed substitution \(PLQ=Z^*\) and \(QLQ=T=T^*\), let the \(j\)-th block row of \(O_k\) be \(Z^*T^j\), starting at zero. The product \(O_k O_k^*\) has blocks \(Z^*T^{i+j}Z\). Its rank is precisely the rank of \(O_k\).

For \(T=\operatorname{diag}(2,5,7)\) and \(Z=(1,1,0)^\top\), the first four moments are \(2,7,29,133\). The two-row Gram matrix has rows \((2,7)\) and \((7,29)\) and determinant 9. Its rank is two. The next row of \(O_k\) equals seven times the second row minus ten times the first, and the third hidden coordinate stays invisible. At \(k=1\) the rank was only one.

The distinction matters. The moment problem minimises dimension for a finite target. Full trajectory observability requires a stabilised span. A general projected generator may lack selfadjointness and the specified adjoint coupling. Before carrying over an optimality statement, identify the metric, generator sign convention and admissible covariance completions.

## Which proposed shortcuts fail?

### Pooled spectral ratios

**Editorial comparison `discovery-331593dc56c95571`.** [Spectral Profiles, Proposition 7.1](/source-readout/spectral-profiles/06-inverse-response#proposition-7-1) supplies a precise test for the [spectral fingerprint programme](/problems/universal-spectral-fingerprint). The sets \(A=\{0,1,4,10,12,17\}\) and \(B=\{0,1,8,11,13,17\}\) have the same positive differences, each of 1 through 13, 16 and 17 occurring once. With the negatives added, all ordered nonself differences agree. The integer check rules out translation and reflected translation. Exponentiating after division by 100 yields identical ordered nonself ratio statistics despite inequivalence under scaling and reciprocal scaling.

This rules out separation by those pooled statistics for a class containing both examples and those equivalences. A restricted physical model could exclude one example. Test admissibility and the intended equivalence group first. [Canonical Minimal Source Completion, Proposition 8.1](/source-readout/canonical-minimal-source-completion/completion-determined-by-a-family-of-target-answers#prop:target-completion) motivates asking which extra observations separate the desired answers. Recoverability from calibrated samples alone does not establish minimum acquisition cost.

### Inferring an instrument from one-step effects

**Editorial comparison `discovery-0d9d65a93dfabf12`.** [Unsharpness, Theorem 7.1](/research/unsharpness/section-7#theorem-7.1) identifies effects. [Observable Completion, Proposition 8.2](/research/observable-completion/section-8-1#p-0054-b-09) distinguishes updates having the same effects in its specified noisy instrument.

A simple separate example demonstrates the obstruction. Let \(F_0=\operatorname{diag}(3/4,1/4)\), \(F_1=I-F_0\). Use the same two effects for two measure-and-prepare instruments. After either outcome, the first instrument prepares \(|0\rangle\) and the second prepares \(|1\rangle\). The first-step probabilities agree for every input. The next probability of 0 is respectively \(3/4\) and \(1/4\). With fresh preparations the difference disappears. Any proposed inference of history laws needs an update rule or additional sequential data.

### Finite tests for an infinite cone

**Editorial comparison `discovery-0f75bdb63e3170b1`.** [Bistochastic Dilations, Theorem 2.1](/research/bistochastic-dilations/section-2#theorem-2.1) bounds a first schedule detecting discrepancy from a specified target chain. [Observable Completion, OP4](/research/observable-completion/section-10#p-0177-b-09) asks about deciding exact cone realisability for all words. [Proposition 7.5](/research/observable-completion/section-7#p-0045-b-14) says that, for a finite alphabet and quantum dimension at least two, nonpositive trace-one candidates survive every finite horizon, even if the all-word test excludes them.

Stabilisation of the linear span cannot justify replacing the closed positive cone by one finite list of tests. This defeats a direct finite-horizon substitution. It leaves open a terminating symbolic cone test or a separate undecidability reduction.

## Which earlier results deserve another look?

**Editorial comparison `discovery-2583efdf22c6e2b3`.** [Sustained Carriers, Theorem 4.2](/source-readout/sustained-carriers/02-global-attraction-and-gain#theorem-4-2) uses a strict positive margin. [Sharp Uniqueness, Theorem 3.1](/source-readout/sharp-uniqueness/02-endpoint-and-stability#theorem-3-1) gives global asymptotic stability at equality \(\mu=\chi\lVert L\rVert\) with \(\mu>0\), a finite incidence network, the stated positive coefficients and constant input. It uses strict convexity at the endpoint. The source explicitly withholds a general positive exponential rate. Check the network, mobility and elimination conventions before using this result in the earlier setting. Time-dependent forcing lies outside the stated implication.

**Source reference `reading-481d2a02864bb3c3` and editorial comparison `discovery-4e50bf632f24cd84`.** [Observable Completion, Theorem 5.1](/research/observable-completion/section-5#p-0028-b-21) cites [SPC-2 Assumption 16.4](/consciousness/monograph/endogenous-predictive-structure-across-horizons#ass:spc2-congruence) and tests invariance of the point-class subspace for every symbol of a finite stochastic instrument. [Theorem 5.2](/research/observable-completion/section-5#p-0029-b-12) has equivalent states 2 and 3 with unequal symbol-0 masses, 0 and \(5/32\), into the common class \(\{2,3\}\). The counterexample explains why equality of trace laws alone is insufficient. A transfer to a different native action model requires a concrete embedding. The author's direct citation and the proposed generalisation have separate records.

For a direct arithmetic check let \(A_b=S_b/64\), \(\bar A_b=R_b/32\) and \(\pi=P/2\), using the integer matrices from (5.2) and part (c). The example script checks \(S_bP=2PR_b\) for each symbol and \(P\mathbf 1=2\mathbf 1\). Iteration preserves the all-word linear law. Rows 2 and 3 of \(P\) coincide, but their symbol-0 masses into the common class are respectively 0 and \(10/64\). This checks the specific failure of congruence. The positivity claim for a signed state in part (d) requires a separate argument.

## Where might two open questions share a missing ingredient?

[Bistochastic Dilations, section 8](/research/bistochastic-dilations/section-8) asks for the minimum hidden size under conditional averages. The [mixed-support quantum source problem](/source-readout/quantum-source-completions/a-mixed-support-qutrit-source-with-lower-complete-history-cost#display-92) asks for an instrument realising the remaining mixed profile or a stronger obstruction. Both require a compatibility test between local allocations and a global history law. The classical problem needs to allow averaging over reachable states. A statewise recursion could overstate the cost. The quantum problem needs a stationary positive instrument matching all histories. Integer rank feasibility alone is insufficient.

Candidates `discovery-3847aafa53ed1530` and `discovery-da013c812ae2f76c` respectively suggest [priced separation, Theorem 2.4](/source-readout/certified-readout-design/constructive-obstruction-and-minimum-cost-predictive-completion#display-6) and [positive block rank, Lemma 3.2](/research/outcome-counts/section-3#lemma-3.2). The research test is to produce a relaxation respected by every realisation, then find a lift attaining its bound or construct a strict gap. Neither comparison supplies that lemma.

## What does an automatic multi-result trace establish?

**Ground predicates `discovery-ea5eae8c8e5d9d78`.** The [quintic rank argument](/research/quintic/section-2#corollary-2.4) yields a five-step dependency trace. Proposition 2.1 feeds the unit calculation in 2.2 and the local analysis in 2.3. The unit masks from 2.2 feed both 2.3 and Corollary 2.4. The local restriction in 2.3 supplies the other ingredient for 2.4. The masks 0 through 7 give at most eight possibilities. With the Kummer embedding and absence of rational two-torsion this gives rank at most three. Equality needs three independent realised classes. The trace retains those classes, the specified polynomial, the descent map and the torsion condition as residual inputs. Check the manuscript proof for these. This is an indexing boundary in an existing argument.

**Ground predicates `discovery-97d5a1bfa70be25d`.** [Envariance, section 3](/research/envariance/section-3#theorem-3.1) supplies another example. Lemma 3.3 feeds the finite-support isometry and bath vector into Lemma 3.2. The resulting channel estimate and the return-angle envelope from 3.3 both enter Theorem 3.1. The trace keeps the higher-rank branch and small-error restrictions visible. Check the separate rank-one case and the distinction between invariant support and leakage. Dropping the support condition would conflate two different bounds.

**Historical formula comparison.** The [cross-domain audit](cross-domain-discovery/RETRIEVAL_BENCHMARK.md) retains its identifier. The matcher now excludes a verbatim expression with the same result caption. The [pilot-medium lemma](/quantum-measurement/pilot-medium#kin:existence) and the [measurement monograph lemma](/quantum-measurement/monograph/binary-reactions-and-the-physical-time-bell-limit#kin:existence) both contain \(\lambda^B_{qr}=[J_{qr}]_+/w_r\). The token matcher preserves the division, positive-part operation and coincidence of indices. Reuse of a formula can indicate a repeated construction. Check the sign convention, time parameter, handling of zero weight and attribution before inferring any equivalence or independent corroboration.

