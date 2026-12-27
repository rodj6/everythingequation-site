The exact inverse used all the mass at each recorded location. Here we vary separately the precision of the locations and the precision of the masses. The experiment in this appendix is a fresh pair of independent uniform draws with replacement unless explicitly varied. The list is fixed, nonempty, of integer depths in $[0,D]$, with $D\ge2$. All caps are integers. Two lists are called equivalent here if they have the same fractions at the same depths, allowing exchange of the two fractions on a binary support and identifying all single-level laws. No labels are shared across durations.

Huang and Dokmanić [[34](/research/arithmetic-spectral-bridge/references#ref-34)] fit point sets to noisy distance distributions by optimization. Here the question is uniform separation on an integer grid. We allow adversarial displacement of individual readings and use intervals across which neither candidate can move any mass. The resulting bounds count samples, with no bound on the computation needed to search the candidates.

### C.1 A simultaneous bound for displacement and mass

**Lemma C.1 (Separation at an empty interval).**

Use the two durations $1/D,2/D$. Given inequivalent lists of ranks at most $B$, in at least one of the two signed log histograms there is an open interval of length at least $1/(2048D^{2})$, empty for both lists, on which the two cumulative probabilities differ by at least $1/(2B^{3})$. If the two ranks are the same $r$, the mass bound can be replaced by $1/r^{2}$.

*Proof.*

We work with deficits from the maximum as in Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). Two difficulties arise. Even when the first discrepancy in the normalised convolution is isolated from the next, atoms common to both laws could lie between them. Also, the two laws may have different masses at their maxima. We will find empty intervals in the union of the supports and use a second cut to control the two normalising factors.

*The two grids.* Use the coordinates of Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7) with $c=2$. For $0\le u\le1$ put $g=G'(u)$ and $v=1/(1+e^{u})$. Then $1/2\ge g\ge v\ge1/4$ since $g-v=1/u-1/\sinh u$ by continuity at zero. The identity $f_{1}(2u)=f_{1}(u)(1+e^{-u})/2$ gives

$$
F'(G(u))=1+v/g\in[1,2],\qquad -F''(G(u))=\dfrac{v}{g^{2}}\biggl( g-v+\dfrac{\mathbb{E}[U(1-U)]}{g}\biggr) \ge\dfrac{1}{9}.
$$

Indeed differentiation gives the parenthesis $1-v-\operatorname{Var}(U)/g$, with $U$ of tilted density $e^{-ux}/f_{1}(u)$ on $[0,1]$. Its density is at least $1/e$, so the last term inside the displayed parenthesis is at least $1/(3e)$. Each grid has spacing at least $h=1/(4D)$.

*Different endpoints.* If just one law has a single level, the maximum gaps differ by at least $h$. For two nonconstant laws with different starting points, let $\delta$ be the larger absolute difference of the two maxima across the two coordinates. Compare increments of $F$ at the two starts over the shorter first-coordinate span. Their difference is at most $3\delta$ since $F'\le2$. If the starts are $a<a'$ and the shorter span is $L_{0}$, this difference equals $\int_{a}^{a'}\int_{0}^{L_{0}}[-F''(x+y)]dydx\ge h^{2}/9$. For the same start and different ends the first maxima differ by at least $h$. In each case choose the coordinate with larger discrepancy. The interval of length $h^{2}/27$ just below the greater maximum is empty for both laws, since every nonzero maximum is isolated below by at least $h$. The tail discrepancy is at least $1/B^{2}$.

*Common endpoints.* For two binary laws with left weights $\alpha,\beta$ the distinct endpoint products differ by

$$
|\alpha(1-\alpha)-\beta(1-\beta)|=|\alpha-\beta||1-\alpha-\beta|\ge1/(2B^{3}).
$$

Each factor is at least $1/B^{2}$ by the rank denominators. One is at least $1/(2B)$ since at least one of $1-2\alpha$, $1-2\beta$ is nonzero. Use the interval just below the maximum.

Otherwise there is an interior atom in at least one law. Write $a<b$, $L=b-a$, $\ell,\rho$ as in Theorem [7.7](/research/arithmetic-spectral-bridge/section-7#theorem-7.7). The endpoints are $d$ grid steps apart, $2\le d\le D$. For each law form both endpoint lists divided by their respective endpoint masses, now including the opposite endpoint. Write $s,t$ for the first distances where the two normalised left lists and the two normalised right lists respectively disagree in the first coordinate. Both exist, since an entire such list determines its law by normalisation. At least one discrepancy is interior since agreement throughout both interiors would also fix the endpoint ratio at a common interior atom. Set $w=d/(864D^{2})$. For every interior grid distance $x$ from either end,

$$
\ell(x)-\rho(x)\ge x(L-x)/9\ge(d-1)h^{2}/9\ge3w.
$$

The first estimate follows by writing the difference as $\int_{0}^{x}\int_{0}^{L-x}[-F''(a+u+v)]dvdu$. For the second, the two factors span $i$ and $d-i$ steps for some $1\le i<d$.

*Selecting two cuts.* Let $m_{1}=\min(s,t)$ and $m_{2}=\min(\ell(s),\rho(t))$. In one coordinate a discrepancy leads the other by at least $w$. Cut just after it. In the other coordinate cut just before either discrepancy. The following are open intervals for the two cuts, with the coordinate indicated by a subscript.

|  | leading side | first cut | second cut |
| --- | --- | --- | --- |
| $t\ge s+w$ | left | $(s,s+w)_{1}$ | $(m_{2}-w,m_{2})_{2}$ |
| $t<s+w$ | right | $(\rho(t),\rho(t)+w)_{2}$ | $(m_{1}-w,m_{1})_{1}$ |

The key point is that every opposite-side entry contributing at the first cut occurs with the unit atom before the second cut.

- If $t\ge s+w$, then $s$ is interior. Every right distance $v_{0}<s+w$ lies at least $h$ before $t$ by grid spacing. Thus $\rho(v_{0})\le\rho(t)-h$ and $\rho(v_{0})\le\rho(s)+2w\le\ell(s)-w$. So
  
  $$
  \rho(v_{0})\le m_{2}-w.
  $$
- If $t<s+w$, then $t$ is interior since $h>w$. Now $\ell(s)\ge\ell(t)-2w\ge\rho(t)+w$. Every left distance $\ell(v_{0})<\rho(t)+w$ is at least $h$ before $\ell(s)$ and at least $2w$ before $\ell(t)$. Since $\ell'\le2$, we have $v_{0}\le s-h/2$ and $v_{0}\le t-w$. Thus $v_{0}\le m_{1}-w$.

Here $h\ge216w$, and both intervals lie inside their corresponding spans. Inside each there are at most $d+1$ possible deficit locations even in the union of the two laws. For each left grid index at most one right index can contribute, by spacing. Place the cut at the midpoint of an empty subinterval of length at least $w/(d+2)\ge1/(1728D^{2})$. This step excludes transport through atoms common to both lists.

*Controlling the change of normalisation.* Write $p,q$ for the two vectors of fractions, $e$ for the leading endpoint, $f$ for the other, and $i$ for the leading discrepant index. Put $P_{*}=p_{e}p_{f}$, $Q_{*}=q_{e}q_{f}$. Let $A,C$ be the cumulative masses of the two normalised deficit convolutions at the first cut and $H$ their common normalised cumulative mass at the second. At the first cut the only unmatched term is the leading discrepancy times the opposite unit atom. Every positive shift or later discrepancy on the leading side costs at least $h$, and the opposite discrepancy costs at least $w$ more. Hence

$$
A-C=p_{i}/p_{e}-q_{i}/q_{e},\qquad P_{*}|A-C|=\dfrac{p_{f}}{q_{e}}|p_{i}q_{e}-q_{i}p_{e}|\ge\dfrac{1}{B^{3}q_{e}}.
$$

The determinant here is a nonzero multiple of the reciprocal product of the ranks, even if one mass at $i$ vanishes. Let $J$ index all opposite-side entries contributing to $C$. Each contributes with the unit atom to $H$. Summing over the entire leading list gives

$$
C\le\Biggl( \sum_{k}q_{k}/q_{e}\Biggr) \sum_{j\in J}q_{j}/q_{f}\le H/q_{e}.
$$

If $\eta$ is the larger absolute difference of the two *original* cumulative deficit probabilities at the two cuts,

$$
|P_{*}-Q_{*}|H\le\eta,\qquad \dfrac{1}{B^{3}q_{e}}\le|P_{*}A-Q_{*}C|+|P_{*}-Q_{*}|C\le\eta(1+1/q_{e}).
$$

This gives $\eta\ge1/(2B^{3})$. Reflection about each common maximum converts the deficit cut to a gap cut, interchanging tails and cumulatives without an atom at the cut. At equal rank every nonzero discrepancy is a multiple of $1/r^{2}$.

□

**Corollary C.2 (Optimal order without reference modes).**

With exact weights the two durations determine the class at absolute log errors strictly below $1/(4096D^{2})$, without a rank cap. The order $D^{-2}$ cannot be improved even by adaptive choices of further durations.

*Proof.*

For any two inequivalent candidates apply Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1) with the larger rank as cap. No permitted displacement can move mass across the midpoint of the chosen interval, so at most one class is feasible. For $D\ge3$ place equal weights at $(D-2,D-1)$ or $(D-1,D)$. At any duration $T>0$ the two positive gaps differ by

$$
\int_{T(D-2)}^{T(D-1)}\int_{0}^{T}[-G''(s+t)]dtds\le(D-2)^{-2}
$$

since $-G''(u)\le u^{-2}$ for $u>0$. Negative gaps have the same bound and ties agree. The midpoint argument of Theorem [8.3](/research/arithmetic-spectral-bridge/section-8#theorem-8.3) applies at every step.

□

### C.2 Why one duration cannot attain that order

**Theorem C.3.**

For $T>0$ write $s_{D}(T)$ for the least absolute difference between the log gaps of two different index pairs $0\le i<j\le D$, including zero in case of collision. Then

$$
\lim_{D\to\infty}D^{2}\sup_{T>0}s_{D}(T)=0.
$$

Consequently no choice of one duration from the cap alone gives the order of Corollary [C.2](/research/arithmetic-spectral-bridge/appendix-c#corollary-C.2), even on equal-weight binary lists.

*Proof.*

Suppose there is a sequence $D\to\infty$ with durations $T$ keeping $D^{2}s_{D}(T)$ bounded below by a positive constant. Pass to a subsequence on which $\alpha=DT$ has a limit in $[0,\infty]$. If $\alpha\to0$, comparison of $(0,1)$ and $(1,2)$ gives $D^{2}s_{D}(T)\le\alpha^{2}/4$, impossible.

*From gaps to a grid.* For a positive or infinite limit put

$$
g_{\alpha}(x)=\dfrac{d}{dx}G(\alpha x)=\dfrac{1}{x}-\dfrac{\alpha}{e^{\alpha x}-1}.
$$

On compact subintervals of $(0,1)$ this converges together with its first derivative to the corresponding $g_{a}$ for a finite limit $a>0$, or to $g_{\infty}(x)=1/x$ at infinity. The latter assertion follows by exponential decay. All these functions have strictly negative derivative. Fix an integer $l\ge1$ and compare the pairs $(i,j)$ and $(i+l,j+l+1)$. Subtract the increments at the two ends, using $Ti=\alpha(i/D)$. This gives

$$
\begin{aligned} D\bigl( L_{T}(i,j)-L_{T}(i+l,j+l+1)\bigr)  & =A_{D}(i/D)-B_{D}(j/D), \\ A_{D}(x) & =\int_{0}^{l}g_{\alpha}(x+v/D)dv, \\ B_{D}(y) & =\int_{0}^{l+1}g_{\alpha}(y+v/D)dv. \end{aligned}
$$

The limits of $A_{D},B_{D}$ are $lg_{a},(l+1)g_{a}$ respectively, including $a=\infty$.

Suppose the limiting equation has a branch $x<\psi(x)<1$ on a closed interior interval. Enclose its image in the interior of a compact interval $J\subset(0,1)$. For all large $D$, $-B_{D}'$ is bounded away from zero on $J$, and the two endpoint values of $B_{D}$ bracket the range of $A_{D}$. Hence $B_{D}(\psi_{D}(x))=A_{D}(x)$ defines a unique nearby branch. Monotone inversion gives uniform convergence and $\psi_{D}'=A_{D}'/B_{D}'(\psi_{D})$ gives convergence of derivatives. For $x=i/D$ choose $j$ nearest $D\psi_{D}(x)$. The strict margins ensure $i<j,\ j+l+1\le D$ and $j/D\in J$. Then

$$
D^{2}s_{D}(T)\le D|B_{D}(\psi_{D}(x))-B_{D}(j/D)|\le\sup_{J}|B_{D}'|\operatorname{dist}(D\psi_{D}(x),\mathbb{Z}).
$$

The supremum stays bounded. It suffices to make the distance on the right tend to zero.

*Finite positive limit* $a$. Choose $l$ so $l/(l+1)>g_{a}(1)/g_{a}(0)$, with $g_{a}(0)=a/2$. Then $g_{a}(\psi(x))=lg_{a}(x)/(l+1)$ has such a branch for small positive $x$. No subinterval is affine. Otherwise substitution of that affine expression gives an identity on the real line, since $g_{a}$ is real analytic there by its positive integral representation. Indeed a zero interval of an analytic function extends across each finite endpoint by the Taylor series. A slope different from one gives a fixed point, contradicting positivity of $g_{a}$. For a translation let $x\to-\infty$, where $g_{a}(x)\to a$. Thus at some interior $x_{0}$ the derivative is irrational by continuity. For every $\epsilon>0$ a finite initial segment of its multiples is $\epsilon$-dense modulo one. To see this, pigeonhole fractional parts to obtain a positive multiple with distance to an integer in $(0,\epsilon)$, then repeat that step around the circle. Fix the length $N+1$ of this segment before increasing $D$. With $i_{0}=\lfloor Dx_{0}\rfloor$, uniform convergence of the derivatives gives

$$
D\psi_{D}((i_{0}+k)/D)=D\psi_{D}(i_{0}/D)+k\psi'(x_{0})+o(1)\qquad (0\le k\le N).
$$

Every translate of that segment is still $\epsilon$-dense. Hence the least distance to an integer has upper limit at most every $\epsilon>0$.

*Infinite limit.* If $\alpha/\log D\to\infty$ along a subsequence, take $k=\lfloor D/4\rfloor$ and compare $(k,2k)$, $(2k,4k)$. Both gaps are $\log2+O(e^{-\alpha/5})$ for large $D$, by the doubling identity in Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1). Here $D^{2}e^{-\alpha/5}\to0$.

Otherwise pass to a subsequence with $\alpha\le C\log D$. Take $l=1$, so $\psi(x)=2x$. Its slope is integral, and we must keep the small displacement from this limiting line. Fix $0<a_{0}<b_{0}<1/2$ with $Cb_{0}<1/2$, working on a slightly larger closed interval inside $(0,1/2)$. At the grid points $x_{a},x_{b}$ nearest $a_{0},b_{0}$, respectively,

$$
B_{D}(2x)-A_{D}(x)=\dfrac{\alpha}{e^{\alpha x}-1}-\dfrac{2\alpha}{e^{2\alpha x}-1}+O(D^{-1})\sim\alpha e^{-\alpha x}.
$$

The integral error uses bounded derivatives away from zero. Rounding the endpoints changes the exponential by a factor $1+o(1)$ since $\alpha/D\to0$, and $D\alpha e^{-\alpha b_{0}}\ge\alpha D^{1-Cb_{0}}\to\infty$. Write $U_{D}(x)=D(\psi_{D}(x)-2x)$. By the mean value theorem, $B_{D}'(y)\to-2/y^{2}$ gives $U_{D}(x)\sim 2Dx^{2}\alpha e^{-\alpha x}$ at these two points. In particular

$$
U_{D}(x_{b})\longrightarrow\infty,\qquad \dfrac{U_{D}(x_{a})}{U_{D}(x_{b})}\sim\biggl( \dfrac{a_{0}}{b_{0}}\biggr) ^{2}e^{\alpha(b_{0}-a_{0})}\longrightarrow\infty.
$$

There is therefore an integer strictly between the endpoint values. Consecutive grid values differ by at most $\sup|\psi_{D}'-2|=o(1)$. At the first passage below the chosen integer a grid value is within $o(1)$ of it, without requiring monotonicity. Adding $2i$ preserves that distance. This gives the last contradiction.

For a binary list of equal weights the two signed gaps each have weight $1/4$ and the tie has weight $1/2$. Midpoint errors of size $s_{D}(T)/2$ thus suffice for ambiguity.

□

### C.3 The cost of sampling

A trial now reports just one signed log ratio. Each draw is fresh conditional on the chosen setting. The displacement can depend on the data, but must satisfy the specified bound in every trial. Write $0<\delta\le1/4$ for the allowed probability of a wrong answer. We minimise the worst-case trial budget over procedures that meet this guarantee for every admissible list and every permitted displacement. A procedure may randomise. The budget counts trials across all settings, with no charge for computation. The bounds below are up to absolute constant factors, independent of the caps, the rank and $\delta$.

**Theorem C.4 (Sampling without references).**

For recovery of the equivalence class the costs, up to absolute constant factors, are

$$
\begin{gathered} \Theta(r^{4}\log(1/\delta))\quad \text{\textit{ given rank }}r\ge3, \\ \Theta(B^{6}\log(1/\delta))\quad \text{\textit{ unknown rank }}1\le r\le B,\ B\ge5. \end{gathered}
$$

They hold both for duration $D^{-2}$ with errors strictly below $1/(32D^{4})$ and for separate durations $1/D,2/D$ with errors strictly below $1/(4096D^{2})$. The lower bounds allow adaptive durations even without displacement.

*Proof.*

*One duration.* Write $a=1/r^{2}$ or $1/(2B^{3})$ respectively. At the short duration decode each unequal pair by Theorem [8.2](/research/arithmetic-spectral-bridge/section-8#theorem-8.2). For fractions $p_{i}$, the event of first depth $i$ and unequal depths has probability $p_{i}(1-p_{i})$. Include ties in the sample size but give them no row. Equality of these row probabilities forces equivalence. Each changed coordinate is complemented and thus costs one in the sum of the two probability vectors. A single change violates normalisation, so exactly two coordinates change if any do, with no weight outside them. This is binary exchange or a change of singleton. Unequal row probabilities differ by at least $a$ by the binary calculation in Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1), valid also for zero fractions. The expected squared Euclidean error of all empirical rows is at most $1/n$ in $n$ trials, by summing their variances using disjointness. Thus with $n\ge144/a^{2}$ the probability of any error exceeding $a/3$ is at most $1/16$. Choose a candidate within that tolerance on every row whenever one exists.

*Two durations.* Choose a separating midpoint for each pair of inequivalent candidates by Lemma [C.1](/research/arithmetic-spectral-bridge/appendix-c#lemma-C.1). Reject a candidate if at any midpoint involving it the reported cumulative frequency differs by more than $a/3$ from its prediction. At cuts involving the truth no displacement can change any indicator. On the event that both original empirical cumulative functions are within $a/3$ of the truth, the truth survives and every inequivalent candidate fails. Only finitely many candidates occur.

Here is a bound independent of their number. If $F_{n}$ is an empirical cumulative function of $n$ independent draws from a law with cumulative function $F_{0}$, take an independent copy $F_{n}'$. Averaging over the copy and then interchanging the two observations in each pair with independent fair signs gives

$$
\mathbb{E}\|F_{n}-F_{0}\|_{\infty}\le\mathbb{E}\|F_{n}-F_{n}'\|_{\infty}\le\dfrac{2}{n}\mathbb{E}\max_{k\le n}|S_{k}|\le\dfrac{4}{\sqrt{n}},
$$

where $S_{k}$ is a partial sum of independent fair signs. Indeed conditional on both samples each signed cumulative sum uses prefixes of a fixed ordering, and the triangle inequality separates the two samples. If $|S_{k}|$ first reaches or exceeds $t$ at step $k$, the conditional second moment at step $n$ is at least $t^{2}$ by independence of future signs. Summing over $k$ gives probability at most $n/t^{2}$ of ever reaching $t$. Integrate the minimum of this bound and one. Markov’s inequality and a union over the two durations thus give failure at most $1/16$ for $n\ge(384/a)^{2}$ per duration.

*Amplification.* Repeat either procedure in $k$ fresh batches and use a majority class, breaking ties or resolving a failed batch arbitrarily. Failure requires at least half the original sample batches to violate their bounds, with probability at most $2^{k}16^{-k/2}$. This implication holds even if errors across batches are dependent. Taking $k$ of order $\log(1/\delta)$ proves the upper bounds.

*Lower bounds.* Use the same depths zero and one. The three categories have probabilities $w,w,1-2w$ with $w=p(1-p)$. Every duration just relabels them. For $r\ge4$ compare counts $\lfloor r/2\rfloor$ and $\lfloor r/2\rfloor-1$ at depth one. The difference in $w$ is $1/r^{2}$ or $2/r^{2}$. With unknown rank take the largest odd $b\le B$ and $b-2$, both split as equally as possible. Their weights above one differ by

$$
\dfrac{1-b^{-2}}{4}-\dfrac{1-(b-2)^{-2}}{4}=\dfrac{b-1}{b^{2}(b-2)^{2}}\le\dfrac{8}{B^{3}},
$$

since $b-2\ge B/2$. In both comparisons the smaller fraction on a level is at least $1/5$. Thus $w\ge4/25$ and $1-2w\ge1/2$.

For probability vectors $P,Q$ with $Q_{i}>0$ whenever $P_{i}>0$ the relative entropy satisfies

$$
D_{\operatorname{KL}}(P\|Q)=\sum P_{i}\log(P_{i}/Q_{i})\le\sum(P_{i}-Q_{i})^{2}/Q_{i}
$$

by $\log x\le x-1$, using $0\log0=0$ and omitting common null sets. The squared differences in the three categories sum to $6(\Delta w)^{2}$. Thus one trial costs at most a constant times $r^{-4}$ or $B^{-6}$ in relative entropy. For $r=3$ compare all ties against the split $1,2$ in that direction, giving a finite absolute bound. A protocol of budget $n$ can be simulated from $n$ independent categories and its independent random seed. The logarithm of the product likelihood ratio adds, so total relative entropy is $n$ times the one-trial value. Grouping by a decision cannot increase it, by convexity of $x\log x$ applied to the likelihood ratio under the second law on each decision event. A decision correct with error at most $\delta$ in both cases therefore requires at least

$$
(1-2\delta)\log((1-\delta)/\delta)
$$

in relative entropy. Indeed the first decision probability is at least $1-\delta$ against at most $\delta$, and the binary divergence increases in the larger probability and decreases in the smaller one by differentiation. Since $\delta\le1/4$, the displayed bound is at least $\tfrac{1}{4}\log(1/\delta)$, proving both lower bounds.

□

At rank one the target has a single class. At given rank two the upper argument gives $O(\log(1/\delta))$ trials. The singleton and the equal binary split require that order by the same decision argument, using relative entropy log 2 from all ties to the split.

**Theorem C.5 (Sampling with paid reference modes).**

Allow $0\le r\le B$, $B\ge4$. At each trial adjoin at most $A\ge1$ known modes by direct sum with the original list, before drawing one pair. The cap $D$ applies only to the original depths. The references are selected afresh for each trial and do not accumulate. Use either independent draws or ordered nonself draws, returning a flag if the experiment is undefined. With log errors strictly below $1/(8D)$, the cost of recovering the *entire* original list including rank is, up to absolute constant factors,

$$
\Theta\Biggl( \dfrac{B^{3}}{\min(A,B)}\log(1/\delta)\Biggr) .
$$

The construction uses an external reference at depth $6D$. The lower bound allows adaptive references and durations.

*Proof.*

Put $c=0$ for replacement and $c=1$ otherwise. With $b$ copies of $6D$ at time $1/D$, Theorem [8.3](/research/arithmetic-spectral-bridge/section-8#theorem-8.3) identifies positive crossings without error. Reference pairs among themselves give ties. The crossing probability and the probability in bin $j$ are

$$
p_{b}(r)=\dfrac{br}{(b+r)(b+r-c)},\qquad q_{b,j}=\dfrac{bm_{j}}{(b+r)(b+r-c)}
$$

with value zero for $r=0$, including an undefined draw. For $A=1$ take $a=1$ and use this setting alone. Otherwise take $a=\min(B,\lfloor A/2\rfloor)$ and use both $b=a,2a$. The second setting avoids an ambiguity. With two references and one occupied original depth, ranks $1,4$ with replacement give identical crossing probabilities and hence identical laws. Without replacement the same holds for ranks $1,2$.

*Rank separation.* We show that for $0\le r<s\le B$ the chosen settings satisfy

$$
\max_{b}\bigg\vert \sqrt{p_{b}(r)}-\sqrt{p_{b}(s)}\bigg\vert \ge2^{-15}\dfrac{\sqrt{a}}{B^{3/2}}.
$$

For $1\le r<s\le B$,

$$
|p_{b}(r)-p_{b}(s)|=\dfrac{b(s-r)|b(b-c)-rs|}{(b+r)(b+r-c)(b+s)(b+s-c)}.
$$

With two settings the values $b(b-c)$ differ by at least $2a^{2}$ and are at most $4a^{2}$. Thus in one setting the absolute factor is at least $\max(a^{2},rs)/8$, considering $rs\le8a^{2}$ and its complement. For the lone setting $a=1$, $rs\ge2$ gives the same bound. Set $u=r/a,\ v=s/a$. For $t\ge1$, $a\le b\le2a$ and $z=t/a$, we have $b+t-c\ge(b+t)/2$. Thus

$$
(b+t)(b+t-c)\le4a^{2}(1+z)^{2},\qquad \sqrt{p_{b}(t)}\le\dfrac{2\sqrt{z}}{1+z}.
$$

Dividing the preceding difference by the sum of the square roots therefore gives a lower bound of

$$
\dfrac{s-r}{256a}\dfrac{\max(1,uv)}{(1+u)^{2}(1+v)^{2}(\sqrt{u}/(1+u)+\sqrt{v}/(1+v))}.
$$

The second fraction is at least $1/(32(1+v)^{3/2})$. For $v\le1$ its denominator is at most 16. For $1\le u\le v$ the denominator is at most $32u^{3/2}v^{2}$ and the numerator is $uv$. For $u\le1\le v$ use $\sqrt{u}+1/\sqrt{v}\le2\max(1,uv)/\sqrt{v}$. Now $s-r\ge1$ and $a+s\le2B$. For $r=0<s$ already $\sqrt{p_{a}(s)}\ge\sqrt{as}/(a+s)\ge\sqrt{a}/(2B)$, completing the separation.

*Simultaneous estimation.* With $n$ trials per setting, the empirical frequency $\widehat{p}$ satisfies $\mathbb{E}(\sqrt{\widehat{p}}-\sqrt{p})^{2}\le1/n$ by division by $(\sqrt{\widehat{p}}+\sqrt{p})^{2}\ge p$ and the binomial variance, with $p=0$ immediate. Choose the nearest rank vector in the maximum norm. An error requires at least half the displayed separation in some coordinate. By Markov’s inequality over at most two settings its probability is at most $2^{33}B^{3}/(an)$, at most $1/32$ for $n\ge2^{38}B^{3}/a$. These constants are deliberately loose. Scaling the empirical bin vector at $a$ using the true rank would give expected squared Euclidean count error at most

$$
\dfrac{((a+r)(a+r-c))^{2}}{a^{2}n}\sum_{j}q_{a,j}=\dfrac{r(a+r)(a+r-c)}{an}\le\dfrac{4B^{3}}{an}\quad (r>0).
$$

This estimate is unconditional. On rank success the actual scaling coincides with it, or the list is empty and no rounding is needed. A further Markov bound at $1/4$ gives simultaneous rounding except with probability at most $16B^{3}/(an)\le1/32$. Repeat in batches as before. Since $a\ge\min(A,B)/3$, this gives the upper bound.

*Adaptive lower bound.* Place all originals at one depth with ranks $B,B-1$. Allow exact readings. Reveal for each slot whether it is a reference, and if so which one. This suffices to compute the requested reading. Conditional on a common history, including the first slot when appropriate, the reference probabilities are $x=b/(b+u)$, $y=b/(b+u-1)$ with $0\le b\le A$ remaining references and $B-1\le u\le B$ original slots in the larger list. With replacement both counts reset for the second slot. Without replacement the first slot removes one reference from each list or one original from each list. Given a reference, its identity has the same law in both cases. For $b>0$ the relative entropy of this binary observation is bounded by

$$
\dfrac{(x-y)^{2}}{y(1-y)}=\dfrac{b}{(b+u)^{2}(u-1)}\le4\dfrac{\min(A,B)}{B^{3}}
$$

by using $u\ge3B/4,\ u-1\ge B/2$ and either $b\le A$ or $b/(b+u)\le1$. For $b=0$ it is zero. The joint likelihood ratio factors into the conditional ones, including an identical random seed and padding a stopped procedure with empty readings. Taking logarithms and conditional expectations thus sums at most two such bounds per trial. The decision bound of Theorem [C.4](/research/arithmetic-spectral-bridge/appendix-c#theorem-C.4) proves the converse.

□
