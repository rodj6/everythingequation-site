Add noise to the output of a detector and it can become easier to repeat a reading. A four-light device shows exactly where the gain comes from.
Consider a qubit detector with four lights and diagonal effects. On one basis state it always lights the first. On the other it lights one of the remaining three, uniformly at random. To make a second reading agree with the first, one can prepare a state chosen in response to the first light. For each of the last three lights the best attainable probability of agreement is only one third. Now replace each output, independently with probability $1/4$, by a uniformly chosen light. The worst input's optimal agreement probability rises from $1/3$ to $11/32$. The added chance to reach the first light more than offsets the reduction in its reliability.
This example is due to Google DeepMind's Formal Papers entry [2, Note 1]. It concerns a conjecture of Mitra [1], who proposed measures of unsharpness that do not require assigning numerical values to the outcomes. Their operational basis is repeatability. One optimizes the measurement instrument for a given observable, then evaluates the failure probability on the worst input or on the maximally mixed input. Can adding uniform noise ever reduce either failure probability? Mitra gave a test for each observable and conjectured a negative answer for both scores on qubits. The Formal Papers entry refutes the worst-input assertion and proves the averaged one. A separate trureturing dossier [3] gives a four-outcome example with distinct positive definite effects.
Results
We determine how large a reversal can be, when it is possible and which observations can reveal it. The answers distinguish three features of the experiment.
Choice of input. For the worst input, Theorem 3.1 reduces the optimization to one integer. The opening example is extremal in the four-outcome problem even with no dimension limit. Theorems 4.1 and 4.2 give a sharp normalized bound and the averaged thresholds. Commuting effects suffice throughout Table 1.

Table 1. Least number of outcomes permitting a strict decrease of unsharpness under some amount of uniform outcome noise. A dash means there is no such measurement.

Dimension | 
$1$ | 
$2$–$9$ | 
$10$ | 
$11$ | 
$12$ | 
$13$ | 
$14$ | 
$15$–$16$ | 
$\ge17$ | 

Worst input | 
, | 
4 | 
4 | 
4 | 
4 | 
4 | 
4 | 
4 | 
4 | 

Average | 
, | 
, | 
91 | 
56 | 
28 | 
10 | 
6 | 
5 | 
4 | 

Choice of score. The two numbers needed for each noise curve are the original score and the robustness of measurement. They also give a closed formula for the greatest monotone lower bound. We give a best uniform monotone approximation in Section 5.
Choice of records. Independence of the numerical values of the outcomes does not settle whether their identities can be discarded. If the detector is used repeatedly on the same system, two experiments can agree on every pattern of equalities between successive or distant readings, at every noise level, yet give opposite answers to the monotonicity test. The obstruction can persist with just two unnamed outcomes. We identify what these records recover on irreducible sectors. Comparisons across independent preparations lead instead to a sharp finite order of identification and a stability bound (Sections 6 and 7).
Relation to prior work
Mitra's Theorems 3 and 4 supply the individual tests we use. The optimization over dimensions and outcomes and the comparison of record protocols are the questions pursued here. Our noise operation is uniform classical replacement of the outcome. The resource theory of Buscemi, Kobayashi and Minagawa [4] allows more operations. Their Remarks 3 and 5 discuss a Lüders autocorrelation, whereas we optimize over compatible instruments. Skrzypczyk and Linden [5] give the norm-sum formula for measurement robustness. Ziman, Heinosaari and Sedlák [6] distinguish labeled and unlabeled detectors in unambiguous comparison. Here the target is a functional of one unknown finite measurement. Appendix B specifies source versions and the distinction between the optimized and Lüders experiments.
