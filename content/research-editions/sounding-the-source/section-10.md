These protocols are proposals. The sample sizes illustrate decisions under specified calibration bounds. Before acquisition fix the run counts, assignments, permitted controls, criteria for voiding faulty batches, error budgets and primary test. Keep all records, including failures. An invalid batch voids the decision. Conditioning on diagnostics requires justifying the sampling and mean assumptions after selection. The coverage levels below assume the stated systematic bounds. If independent calibration data establish them with error probability $\alpha_{\operatorname{cal}}$, add $\alpha_{\operatorname{cal}}$ to the sampling error probability or divide the budget in advance.

### 10.1 Experiment A. Complementary correction

**Preparation and isolation.** The circuit in Figure [5](/research/sounding-the-source/section-10#figure-5) uses six logical qubits, excluding control and reset hardware. Prepare independent Bell pairs $RA,SB$ in the phase convention of Section [6](/research/sounding-the-source/section-6). Initialize the two-qubit key $(u,w)$ in $|+\rangle|+\rangle$. On $A$ apply $Z$ controlled by $w$, then $X$ controlled by $u$. Return the qubit as $C$. The first station isolates $L=RC$. Supply $B$ from the fresh pair for correction, with no return path from $C$. Count every resource linking the device stages in the memory $M$, including pre-shared entanglement, correlated buses and retained flags.

![Bell pair RA feeds a mask on A. Across the cut only memory M connects that mask to correction of B from an independent Bell pair SB. The stations read RC and SO in bases chosen late.](/publications/research-editions/sounding-the-source/figure-5.svg)

**Figure 5.** Experiment A. The fresh Bell pair $SB$ is independent of the pair $RA$ and of the encoder. Only the device memory $M$ connects the two operations. The first station retains $R,C$ and cannot communicate its result to the correcting station.

**Choice and measurement.** After isolation draw an independent fair bit. For setting $Z$ leave the key unchanged. For $X$ apply a Hadamard to each key qubit. On $B$ apply $X$ controlled by $u$, then $Z$ controlled by $w$. Discard the key and read the inverse-Pauli Bell label of $SO$. At the first station decode the Bell labels of $RC$, apply a Hadamard to each qubit for setting $X$ only, and measure. Verify bit order and relative phases on all four Bell preparations and on superpositions. Keep both results local until both records close. Score one for valid matching labels and zero otherwise.

Use one compiled prefix and a delayed hardware trigger. Compiling the setting into the encoder defeats the causal test. Align idle times. Log preparation, shot identifier, circuit version, setting generation and latch times, labels, durations, leakage and reset flags. Interleave separate checks of pair fidelity, decryption on returning $C$, depolarization of the exposed channel, pulse phases, assignment errors and sensitivity to dummy operations after isolation. Compare control latency with coherence times. Dynamic circuits support delayed control [[67](/research/sounding-the-source/references#ref-67)]. On a shared processor the experiment also requires tests of cross-talk and shared firmware.

**Controls and hypotheses.** The ideal coherent key predicts $(p_{Z},p_{X})=(1,1)$. A uniform classical key or complete early dephasing with inaccessible phase information gives $(1,1/4)$. Replacing the late key by an independent maximally mixed key gives $(1/4,1/4)$. The dephased mean $5/8$ falls below the classical optimum $3/4$. As a control, flip the phase of the zero key label in the coherent device. Both measured tables then coincide with those of the dephased device despite recoverability, as shown after ([6.8](/research/sounding-the-source/section-6#eq-6.8)). A compensating sign on $L$ restores the match. In a separate compromised circuit, announce the basis early. Classical storage of the label of a uniformly chosen $L$ ray prepared in that basis allows both scores to reach one while leaving the average $L$ state at $I/4$.

**Decision.** Assume the trusted first station, common state and separation conditions of Theorem [6.7](/research/sounding-the-source/section-6#theorem-6.7). In independent trials suppose the average probability of a faulty trial is at most $\epsilon=0.02$. On good trials the fair choice remains independent. Allow a separately justified residual increase of at most $\delta=0.01$ in the expected overall score fraction. Classify faults without using observed scores. For a width cap $q$ let $m_{q}$ be the balanced limit. Even scoring every faulty trial as a hit gives a null mean at most $(1-\epsilon)m_{q}+\epsilon+\delta$. In $n=10000$ trials use a common two-sided 99% Hoeffding band [[49](/research/sounding-the-source/references#ref-49)] of radius

$$
h=\sqrt{\log(200)/(2n)}=0.0162762363\ldots.
$$

Reject a cap if the hit fraction strictly exceeds its null bound plus $h$. One band covers all three comparisons. Indeed, for each independent score in $[0,1]$ the centered log moment generating function is at most $t^{2}/8$. Its second derivative is a tilted variance bounded by $1/4$. Exponential Markov bounds on the centered sum with $t=\pm4h$ give a two-sided error probability at most $2e^{-2nh^{2}}$.

| Width cap | Ideal bound | Threshold (rounded) | First rejecting count |
| --- | --- | --- | --- |
| 1 | 0.750000 | 0.781276 | 7813 |
| 2 | 0.853553 | 0.882759 | 8828 |
| 3 | 0.916667 | 0.944610 | 9447 |

For a prespecified ideal prediction $m_{*}$ and two-sided systematic bounds the conservative tolerance is $\epsilon+\delta+h$. Exceeding the last threshold certifies at least four coherent levels under the premises. The channel and the presence of a larger hidden bus remain undetermined. Decoherence, basis errors and lower width can all explain failure to reject. Conclusions about full processes and message counts require tomography or additional cross-basis data.

### 10.2 Experiment B. A withheld delay

**Physical design.** Use a multilevel system or four modes restricted to one excitation. For the primary target choose $\phi=\pi$ in the four-level example of Theorem [9.3](/research/sounding-the-source/section-9#theorem-9.3). Diagonalize $U$ once. For each eigenvalue $e^{i\theta_{a}}$ use energy $\hbar(-\theta_{a}\text{ mod }2\pi)/\Delta$ and prepare the state with the corresponding amplitudes of $v_{0}$. The three-level control uses a uniform input and energies $0,1,2$ in units of $2\pi\hbar/(4\Delta)$. Calibrate frequencies independently, for example by interference fringes. Matter-wave interferometry has resolved multilevel motion in a single trapped atom in tests of two quantum speed limits [[68](/research/sounding-the-source/references#ref-68)]. The five settings and errors here require separate validation. In each apparatus use a fixed analysis rotation to project onto the preparation ray.

Randomly interleave equal numbers of fresh trials at $0,\Delta,2\Delta,3\Delta,4\Delta$. Time the free interval between identical preparation and query boundaries. Conceal the delay from the preparation and any programmable measurement. The trigger must have no effect before the terminal coupling. Allow no intermediate measurement, reset or programmed evolution. Count a failed detection as no. Log assigned and actual times, preparation checks, detection, losses and recovery interval. Record the forecast from the first four delays before unmasking the fifth.

**Calibration and rivals.** Bound trigger jitter, drift, analysis pulse variation, initial correlations and undetected leakage on separate runs. For energy range $W$, a timing error $\tau$ changes a probability by at most $W|\tau|/\hbar$. Subtract the spectral midpoint and integrate the commutator norm to see this. Use a validated bound or model the timing distribution. Dephasing and environmental memory can invalidate autonomous motion on the selected subsystem. A larger closed model may include the environment. A classical clock moving the center, a hidden delay input or a different decoder at each time can mimic the target. Exclusion requires a fixed center and common preparation, evolution and readout. Delay-dependent pulse synthesis demonstrates only the programmed responses.

**Decision and tolerance.** Use $n=500000$ trials per delay, independent conditional on the assignment schedule. At each delay assume the mean of the trial probabilities is within $0.001$ of the value predicted by one common model. Center an interval at each sample fraction with radius

$$
r=0.001+\sqrt{\log(1000)/(2n)}\simeq0.0036282609
$$

and intersect it with $[0,1]$. A union bound gives at least 99% simultaneous coverage. Propagate the intervals through $y_{N}$. On a rectangle the maximum of $B$ is one for overlapping intervals and occurs at the nearest endpoints otherwise, since $B(x,y)=\cos^{2}(\arccos\sqrt{x}-\arccos\sqrt{y})$. Reject width three if the maximum of $B(p_{0},y_{5})$ is below $1/6$. For a forecast take $A$ as the largest of the three maxima of $B(p_{0},p_{j})$ for $j=1,2,3$. If $A<1/9$ the prefix already rejects. If $1/9\le A<1/2$, compare the lower bound in Proposition [9.4](/research/sounding-the-source/section-9#proposition-9.4) with the upper bound on $B(p_{0},p_{4})$ after unmasking. Reject if the lower bound exceeds the upper. All tests use the same simultaneous region.

For the target with $p_{4}=0$, $y_{5}=1/10$ gives a width bound of $25/7$. On the coverage event every point in the confidence box lies within $e=2r$ of the target in each coordinate. Thus throughout the box

$$
B(p_{0},y_{5})\le B(1-e,1/10+e)\simeq0.1654840743<1/6.
$$

Solving for equality with $1/6$ on the small-error branch gives $(135-\sqrt{17625})/300\simeq0.0074693984$, leaving little margin. At $e=2r$ the conservative choice $A=B(1-e,1/9+e)$ gives $C\ge C_{\min}=0.067769\ldots$ by the weighted rule. Since $C_{\min}>e$, the angle formula implies that any width-three fit to the prefix has $p_{4}\ge(\sqrt{(1-e)C_{\min}}-\sqrt{e(1-C_{\min})})^{2}\simeq0.03138$.

These calculations check the design at the target. Use the measured intervals for the decision. The run count is substantial and a uniform systematic bound of one part in a thousand may dominate feasibility. If the region contains $(1,1/9,1/9,1/9,1)$, both sizes remain possible. An intermediate response can reject the three-level cap while leaving the Hamiltonian undetermined.

### 10.3 Experiment C. A binary intervention on three levels

Use levels at angular frequencies $0,\Omega,3\Omega$ and a common phase reference for preparation and analysis. Implement the test of Section [4.4](/research/sounding-the-source/section-4#sub-4.4) with a basis rotation, a coherent binary flag coupled to the selected ray, flag readout and the inverse rotation. Preserve coherence in the two-dimensional no subspace. Resolving all three levels and later merging two labels changes the operation. Verify both conditional maps on superpositions, including the relative phases in that subspace. Define delays between effective measurement times. Include pulse durations, reset, leakage and drift in the calibration.

Randomly interleave the three eigenstate preparations. Compare single readings with pairs at phases $\pi/3,\pi,2\pi$ and with matched idles. Keep both outcomes of each pair and analyze the last bit unconditionally. Use the idles only as diagnostics. For nine echo frequencies and three single-reading frequencies, $N=3000$ independent trials per cell give a simultaneous 99% sampling radius of $\sqrt{\log(2400)/(2N)}<0.037$. Even with absolute bias at most $0.01$, the tolerance is below half the smallest separation $1/9$ at $\pi/3$. The three acceptance intervals at that phase are disjoint.

For an unknown promised eigenstate use Proposition [4.3](/research/sounding-the-source/section-4#proposition-4.3) and the decision rule following it. For an unknown density matrix use the timed tables in Theorem [4.4](/research/sounding-the-source/section-4#theorem-4.4) with Proposition [5.10](/research/sounding-the-source/section-5#proposition-5.10). Independent delays can check the fitted state. A discrepancy tests the combined preparation, instrument and evolution model. The predictions follow from ordinary quantum mechanics.

### 10.4 Existing experiments and a retrospective calculation

On IBM quantum processors, Strikis, Datta and Knee [[34](/research/sounding-the-source/references#ref-34)] studied leakage with delay vectors. Białecki et al. [[69](/research/sounding-the-source/references#ref-69)] used a determinant of successive probability differences under repeated operations. Both tests address the inverse problem in Definition [2.1](/research/sounding-the-source/section-2#definition-2.1). They constrain linear dimension under assumptions on the repeated map. Stationary mixtures of many small blocks can have high linear dimension, so width requires separate bounds.

A photonic steering experiment allows a quantitative comparison. Consider two trusted bases in dimension $D$ with maximum absolute overlap $c$ and arbitrary guessing POVMs at the other station. On a Schmidt support of dimension $r$, the proof of ([6.9](/research/sounding-the-source/section-6#eq-6.9)) gives $\operatorname{tr}(A_{Z}A_{X})\le c^{2}r$, since the nonnegative terms $\operatorname{tr}(E_{i}F_{j})$ sum to $r$. For Schmidt number at most $q$ the balanced match probability therefore satisfies

$$
m\le\tfrac{1}{2}(1+c\sqrt{q}),\qquad q\ge\dfrac{\max\{0,2m-1\}^{2}}{c^{2}}.
$$

A calibrated upper bound on $c$ allows for deviations from mutual unbiasedness.

For $c=1/\sqrt{D}$ consider the two-basis linear functional of Designolle et al. [[28](/research/sounding-the-source/references#ref-28)]. Write $s=\sqrt{q}$ and $t=\sqrt{D}$. Their steering-robustness argument gives $m\le(1+1/t)s/(1+s)$. Subtracting our bound gives

$$
\dfrac{(t-s)(s-1)}{2t(1+s)},
$$

which is positive for $1<q<D$. The comparison uses only matching data. Full assemblage tomography can impose further constraints.

In the notation of Eqs. (5), (6) and (18) of the preprint [[28](/research/sounding-the-source/references#ref-28)], put $\lambda=1+1/\sqrt{D}$. The functional gives $R_{\operatorname{lin}}=2m/\lambda-1$ as a lower bound on steering robustness. On the positive branch the reported statistic and its inverse are

$$
\delta_{\operatorname{lin}}=\biggl( \dfrac{1+R_{\operatorname{lin}}}{1-R_{\operatorname{lin}}}\biggr) ^{2},\qquad m=\dfrac{\lambda\sqrt{\delta_{\operatorname{lin}}}}{1+\sqrt{\delta_{\operatorname{lin}}}}.
$$

The inversion uses the functional alone and requires no assumption that it attains the optimized robustness. For the single pair of bases at $D=31$, their Table I gives $14.1\pm0.6$, with nominal integer bound 15. Substituting $14.1$ gives $m\simeq0.93153$ and $31(2m-1)^{2}\simeq23.09$, a nominal integer bound of 24. The margin in $m$ over the threshold for excluding 23 is only $0.00085$. Substituting $13.5$ gives $22.63$ before rounding up.

These figures measure sensitivity to the printed statistic. The experiment assumes fair sampling and reconstructs full measurements from binary detections. A confidence claim requires a lower bound on the true match probability and an upper bound on the trusted overlap, both accounting for systematic errors. The calculation concerns the shared photonic state. It leaves the memory of an interrupted device untested.
