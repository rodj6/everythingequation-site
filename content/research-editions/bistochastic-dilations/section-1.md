A finite device starts once and then runs without a reset. Through a fixed partition it must reproduce a prescribed chain, while its own dynamics leave the uniform distribution invariant. How many internal states does that cost?
Consider a device which takes either of two symbols to zero. A single use is easy to implement without erasing any microscopic state. Exchange the input with a fresh bit set to zero. On a second use the same exchange brings back the input. How much space would allow the device to run for a specified time if nothing could be replaced between uses?
We study this question for a finite stochastic matrix $T$. The hidden dynamics is a single bistochastic matrix $S$, so the uniform hidden distribution is invariant. An observer reads the block of a partition containing the current state. The preparation $Y$ chooses a hidden state in the requested block, and $X$ sums probabilities over blocks. A one-step realization satisfies $XSY=T$. As Schmidt points out after (26) of [1], coarse graining need not respect multiplication. Iterating the one-step formula inserts $YX$ at every intervening time. An autonomous realization instead gives $XS^tY$ at time $t$. Even equality with $T^t$ for every $t$ leaves the joint laws in question.
Results
Section 2 deals with a specified device. With $D$ hidden and $n$ visible states, a discrepancy in histories can always be witnessed at some time $r$ with $\ell$ intermediate readings satisfying $r+\ell\le D-n+1$. We determine which observation patterns on this boundary are indispensable. Strictly positive bistochastic examples attain the bound. This gives a correction to a stopping estimate in the linear theory of weak lumpability.
Sections 3–6 ask when some device exists. A construction which fills successively available row capacities gives the sharp universal finite-horizon bound. For a deterministic map we obtain the exact count in each block. For an unlimited horizon the answer depends on which laws are requested (Table 1). In particular, a mixed initial state can absorb irrational stationary weights when only powers are required. We determine exactly how many points its support needs, allowing the hidden space to grow. For histories the arithmetic obstruction yields exact counts, including a finite-horizon formula for every two-state matrix. The four-state example in [1] requires $4+2h$ hidden states for $h$ steps, even for powers.

Table 1. Existence for all times. A pair means two positive times, conditional on any specified initial symbol. Different rows may use different devices.

Required laws | 
Preparation | 
Necessary and sufficient condition | 

One time | 
Randomized | 
No transient states | 

One time | 
Point mass | 
Positive rational stationary law | 

All pairs | 
Randomized | 
Positive rational stationary law | 

All histories | 
Pure or mixed | 
Positive rational stationary law | 

Section 7 takes up a second question from the same example. Which stationary laws lie on a face consisting entirely of stationary laws? We describe the smallest face containing any given point of the entropy-decrease region, characterize when the fixed set is a face, and exhibit a flat boundary segment for Maxwell's demon. Appendix A separates these results from five corrections in the Google DeepMind formalization [2] of [1].
Related work
Gregoratti [3, preprint, Thm. 1] realizes Markov evolution by an invertible interaction with an infinite environment. Bhat, De and Rakshit [4, preprint, Def. 1.8 and Thm. 1.11] study injective dilations of maps using copies of a defect set. The uniform splitting of rational stationary masses occurs in Neal [5, (7)] for rational transitions, in Schmidt [1, Thm. 1] with the qualification in Appendix A, and in Wolfer and Watanabe [6, Lemma 4.26 and Cor. 4.27] for irreducible chains. Our history-size lower bounds allow arbitrary preparations within each block. Our observation test uses the invariant spaces of Gurvits and Ledoux [7]. In the classical equivalence test for weighted automata [8], two inequivalent automata with $N$ states in total differ on a word of length at most $N-1$ by the direct-sum construction [9, Prop. 3.1]. Here we bound both elapsed time and the number of intermediate readings.
Conventions
Probabilities are columns. Positivity means strict positivity in every coordinate. The visible set is $I=\{1,\ldots,n\}$, $n\ge2$. A finite realization consists of $D$ states partitioned into nonempty blocks $B_i$ of sizes $d_i$, a nonnegative matrix $S$ with unit row and column sums, and probability columns $y_i=Ye_i$ supported on $B_i$. Thus $X_{iz}=\one_{\{z\in B_i\}}$ and $XY=I_n$. Write $P_i$ for the diagonal projection onto $B_i$. A pure preparation chooses one state in each block. In the product model the space is $I\times\{1,\ldots,m\}$, the first coordinate is read, and $y_i=e_i\otimes\rho$ with a common environment law $\rho$. Any pure construction gives a product one by padding smaller blocks with fixed points and numbering the chosen states first.
Starting with $y_i$, let $Z_t$ be the visible symbol. A schedule ending at $r$ specifies intermediate times $0<t_1<\cdots<t_\ell<r$ and asks for the joint law at these times and $r$. For specified intermediate symbols $a_j$ its column of final probabilities is
$X S^{r-t_\ell}P_{a_\ell}S^{t_\ell-t_{\ell-1}}\cdots
 P_{a_1}S^{t_1} y_i .$(1.1)
For $\ell=0$ this means $XS^ry_i$. The target is the corresponding law of $T$ from $i$. A history through $h$ asks for every successive symbol up to $h$, hence for all schedules by marginalization. Every equality of laws is required for each input $i$, equivalently for every initial distribution. Readings are passive. A step of $S$ may use randomness. The costs below count states and initial support, without charging for random transitions or for the precision of their probabilities.
