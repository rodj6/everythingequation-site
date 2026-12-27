The two coordinate projections $R^{2}\to R$ have the same image. On the image of $\operatorname{diag}(p,1)$ they give $pR$ and $R$. A list of embedded images at the vertices therefore leaves open even the length at the end of a path. We now change what is measured.

Fix a persistent $A:R^{m}\to R^{n}$ in given frames and allow the same input $x$ to occur in both terms of $ax+bAx$. In one experiment $x$ ranges over *all* of $R^{m}$. Only the scalar image length is returned. Thus we have the labelled graph experiment

$$
\Gamma_{A}=\{(x,Ax):x\in R^{m}\},\qquad K-d_{\Gamma_{A}}(a,b)=v(a+bA),\tag{15}
$$

where the two rows $a,b$ are arbitrary and $v(y)=\max\{0\le j\le K:y\equiv0\text{ mod }p^{j}\}$. Indeed the entries of $a+bA$ generate its image ideal, and $v(0)=K$. Each offset $a$ costs a separate question. We may neither restrict $x$ to a chosen subspace nor ask for several output rows at once.

The graph embedding itself has a left inverse, hence only unit pivots. The information comes from its placement. For each coordinate row $b$ the unique offset giving $K$ in ([15](/research/arithmetic-spectral-bridge/section-10#eq-15)) is $-bA$. This proves recovery already, by a fixed list independent of $A$. In particular every record sufficient for all graph questions determines $A$, and $A$ suffices. By comparison all image measurements are invariant under replacing $A$ by $Ag$ with $g$ invertible on the input.

**Example 10.1 (An offset modulo eight).**

Both $x\mapsto2x$ and $x\mapsto6x$ have image $2R$. The row $(2,-1)$ on the graph gives the ideals 0 and $4R$, of cardinalities one and two. Their lengths are 0 and 1, and their orders are 3 and 2. The retained input already matters in one dimension.

### 10.1 How many graph measurements?

**Theorem 10.2 (Exact cost for a map).**

For $m,n\ge1$, put $Q=p^{m}$. The least worst-case counts for ([15](/research/arithmetic-spectral-bridge/section-10#eq-15)) on all $n$-by-$m$ matrices are

$$
\begin{gathered} \text{\textit{fixed }}\qquad \text{\textit{ with feedback}} \\ nQ^{K-1}(Q-1)\qquad nK(Q-1). \end{gathered}
$$

Primitive joint rows suffice. Arbitrary joint rows cannot improve the counts. If either dimension is zero the cost is zero.

*Upper bounds for Theorem [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2).*

Take $b$ a coordinate row. Write the corresponding unknown row in $K$ digits, least significant first, each in $\mathbb{F}_{p}^{m}$. With $a$ the negative of a proposed row, the answer is the length of the common initial segment. Given a prefix, try all but one of the $Q$ possible next digits with arbitrary higher digits. A match or elimination gives the next digit. This uses at most $K(Q-1)$ questions per row. In a fixed design try all but one last digit at *every* prefix of length $K-1$. Two different prefixes are distinguished by any trial over the first, with answer at least $K-1$ there and less on the second. Within a prefix at least one of two distinct words is tried and detected by equality. This proves both upper bounds by primitive joint rows.

□

The common-prefix score also occurs in the guessing game of Afshani et al. [[23](/research/arithmetic-spectral-bridge/references#ref-23)], where one must learn both a binary word and a hidden permutation of the positions. Here the digit order is known, each digit has $Q$ possible values and a question may use a linear combination of the unknown words.

For the converse it is essential to allow $b$ to mix the outputs. At the first uncertain digit the condition for a higher answer is an affine hyperplane condition. The point indicator calculation below is classical. Multiplying the affine forms of hyperplanes which cover all but one point of $\mathbb{F}_{Q}^{d}$ and avoid that point gives a polynomial supported there. By the lemma below its degree is at least $d(Q-1)$. This is the hyperplane case of Jamison’s covering bound, dual to the affine blocking theorem of Brouwer and Schrijver [[18](/research/arithmetic-spectral-bridge/references#ref-18), [13](/research/arithmetic-spectral-bridge/references#ref-13)]. Indeed, translate the omitted point to zero and write the hyperplanes as $\lambda(x)=1$. Their forms $\lambda$ meet every dual hyperplane avoiding zero, and adding zero meets the others. Conversely translate a blocking set to contain zero and use its remaining forms. The grid bound of Alon and Füredi [[25](/research/arithmetic-spectral-bridge/references#ref-25), Theorem 5] also yields the degree threshold for support at one point by taking all $d$ grid sizes equal to $Q$.

For $K=1$ this covering argument already handles feedback. Identify each row with an element of $\mathbb{F}_{Q}$ by a vector space isomorphism $\mathbb{F}_{p}^{m}\simeq\mathbb{F}_{Q}$. For $b\neq0$ the answer is one exactly on the hyperplane $bA=-a$ in $\mathbb{F}_{Q}^{n}$. A zero $b$ gives a constant. Answer outside the proposed hyperplane whenever possible. Otherwise every remaining point is inside it, so the answer removes no point. At a singleton the rejected hyperplanes cover its complement and avoid it. The allowable normals here come from $\mathbb{F}_{p}^{n}$ even when the points are written over $\mathbb{F}_{Q}$, and the covering lower bound allows all normals. For $K>1$, a forced digit may expose another digit in the same question. We need to track what the earlier exclusions imply on each successive residue space.

**Lemma 10.3 (Degree on a hyperplane).**

A function $\mathbb{F}_{Q}^{d}\to\mathbb{F}_{Q}$ has a unique polynomial representative of individual degrees less than $Q$. Use the total degree of this representative for a nonzero function. Invertible affine changes preserve degree. A function supported on just one point has degree $d(Q-1)$. If a nonzero function is supported in an affine hyperplane, its restriction in affine coordinates on that hyperplane has degree exactly $Q-1$ less.

*Proof.*

For completeness one can form the field by splitting $X^{Q}-X$ over $\mathbb{F}_{p}$, successively adjoining roots by quotienting by irreducible factors. Its derivative is $-1$, and its $Q$ distinct roots form a field by the Frobenius identity and closure under inversion of nonzero roots. This field has dimension $m$ over $\mathbb{F}_{p}$.

At a point $c$ the indicator is $\prod_{i=1}^{d}(1-(X_{i}-c_{i})^{Q-1})$, giving existence by taking linear combinations. Uniqueness follows from the univariate root bound in one variable at a time. The displayed product has a nonzero term of degree $d(Q-1)$. Affine substitution followed by reduction using $X_{i}^{Q}=X_{i}$ cannot increase total degree, and applying the inverse gives equality for a change of coordinates. Straighten the hyperplane to $X_{1}=0$. By uniqueness the representative is ($1-X_{1}^{Q-1}$)$G(X_{2},\ldots,X_{d})$, where $G$ represents the restriction. This proves the last assertion.

□

*Lower bounds for Theorem [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2).*

Write $\ell(C)=\log_{p}|C|$ for a submodule $C\le R^{n}$. We describe answers consistent throughout with at least one fixed matrix. After each answer the set of compatible matrices will be exactly

$$
\mathcal{S}(B_{0},C,F)=\{B_{0}+X:X\in C^{m},\ F(\bar{X})\neq0\},\qquad \bar{X}\in(C/pC)^{m},
$$

where $C^{m}$ refers to $m$ columns and $F$ is a function that is not identically zero. In particular a permitted residue retains *all* its lifts within this coset. To specify the variables of $F$, choose a basis of $C/pC$ over $\mathbb{F}_{p}$ of size $d$ and a basis $\beta_{1},\ldots,\beta_{m}$ of $\mathbb{F}_{Q}$ over $\mathbb{F}_{p}$. Combine the $m$ residues on the $i$-th basis vector into $z_{i}=\sum_{\nu=1}^{m}\beta_{\nu}\bar{X}_{i\nu}$. Thus $F$ is a function of $d$ variables over $\mathbb{F}_{Q}$. A linear map on residues applied identically in every column acts linearly over $\mathbb{F}_{Q}$ on these variables, since its matrix has entries in $\mathbb{F}_{p}$.

Start with $C=R^{n}$, $B_{0}=0$, $F=1$. Keep track of the number

$$
\Phi=(Q-1)\ell(C)-\deg F.\tag{16}
$$

It is nonnegative since $\deg F\le d(Q-1)$ and $d\le\ell(C)$. For a proposed question let $bC=p^{j}R$ and $y=a+bB_{0}$. If $j=K$ or $v(y)<j$, the answer $v(y)$ is common to all possibilities and nothing changes. Otherwise the test for an answer greater than $j$ is

$$
L(z)=0,\qquad L(z)=\sum_{\nu=1}^{m}\beta_{\nu}(y_{\nu}/p^{j}\text{ mod }p)+\sum_{i=1}^{d}u_{i}z_{i}.
$$

Here $u$ represents the functional $\bar{c}\mapsto(bc)/p^{j}\text{ mod }p$ on $C/pC$, which is nonzero because $bC=p^{j}R$. Division of a multiple of $p^{j}$ is well defined modulo $p$ since $j<K$, and $pC$ maps to zero. The same functional occurs in every column, which is why a single equation over $\mathbb{F}_{Q}$ suffices. *A miss is possible.* If any remaining matrix has $L(z)\neq0$, give the answer $j$ and replace $F$ by the reduced representative of $FL$. The nonzero set is exactly the intersection of the old nonzero set with $L\neq0$. Degree rises by at most one, so $\Phi$ falls by at most one. The question ends at this first miss. *The next digit is forced.* Otherwise $F$ is supported in $L=0$. Choose a surviving matrix as new centre $B_{1}$ and put

$$
C'=\{c\in C:bc\in p^{j+1}R\}.
$$

The nonzero functional above has this kernel in $C$, so $\ell(C')=\ell(C)-1$. For each surviving $A$, both $a+bA$ and $a+bB_{1}$ vanish modulo $p^{j+1}$, hence each column of $A-B_{1}$ lies in $C'$. The inclusion induces $C'/pC'\to C/pC$ with image $\ker u$ and kernel $pC/pC'$, since $pC\subseteq C'$. In the combined coordinates this gives an affine surjection

$$
\pi:(C'/pC')^{m}\longrightarrow\{L=0\},\qquad [X']_{pC'}\longmapsto[B_{1}-B_{0}+X']_{pC}.
$$

Indeed $B_{1}-B_{0}$ supplies a point of the hyperplane, and the linear part maps onto its direction space column by column. Put $F'=(F|_{L=0})\circ\pi$. For every $X'\in(C')^{m}$ this tests precisely the old residue of $B_{1}+X'$. Consequently $\mathcal{S}(B_{1},C',F')=\mathcal{S}(B_{0},C,F)$. Lemma [10.3](/research/arithmetic-spectral-bridge/section-10#lemma-10.3) gives the exact drop on restriction, and substitution followed by reduction cannot raise the degree. Thus

$$
\deg F'\le\deg F-(Q-1),\qquad \Phi'-\Phi=-(Q-1)+\deg F-\deg F'\ge0.
$$

Continue evaluating the *same* question at the new centre. This step recomputes the offset in $R$ before looking at the higher digit and so includes all carries. Since $bC'=p^{j+1}R$, the new order is $j+1$.

One question has at most $K$ forced steps and at most one miss, so it reduces $\Phi$ by at most one. At a singleton we must have $pC=0$, since otherwise even one permitted residue has multiple column lifts. Now $d=\ell(C)$, and $F$ is supported on one point. Lemma [10.3](/research/arithmetic-spectral-bridge/section-10#lemma-10.3) gives $\Phi=0$, also when $d=0$. Starting from $\Phi=nK(Q-1)$ proves the feedback bound. A policy stopping earlier on this history cannot distinguish all the remaining matrices. *Counting the prefixes for a fixed list.* Freeze $A_{0}\text{ mod }p^{K-1}$, taking the unique empty prefix if $K=1$. Write $A=A_{0}+p^{K-1}Y$ with the entries of $Y$ in $\mathbb{F}_{p}$. Only questions with $b$ primitive and $a+bA_{0}=0\text{ mod }p^{K-1}$ can vary on this block. After division by $p^{K-1}$ these are exactly field tests on the final digit. The bound just proved at precision one requires at least $n(Q-1)$ such questions on each block. A given primitive $b$ maps each column of a prefix onto all residues modulo $p^{K-1}$, with equal fibres. The fraction of prefixes on which cancellation holds is therefore $p^{-(K-1)}$ per column, or $p^{-m(K-1)}=Q^{1-K}$ for all columns. Counting incidences between $N$ questions and the $Q^{n(K-1)}$ blocks in both orders gives

$$
n(Q-1)Q^{n(K-1)}\ \le\ \#\text{incidences }\ \le\ NQ^{(n-1)(K-1)}.
$$

This yields the fixed bound. If either dimension vanishes there is only one map.

□

**Corollary 10.4 (A known constraint on each column).**

Suppose the columns range independently over prescribed translates of the same known submodule $C\le R^{n}$. Let $d_{i}=K-e_{i}$ for its padded Smith orders $e_{i}$. For $m\ge1$ the respective costs are

$$
(Q-1)\sum_{d_{i}>0}Q^{d_{i}-1}\quad \text{\textit{ and }}\quad (Q-1)\sum_{i}d_{i}.
$$

*Proof.*

Subtract the known offsets by adjusting $a$, and choose the known Smith frame by adjusting $b$. Row $i$ now has $d_{i}$ free digits, starting at position $e_{i}$ when positions begin at zero. Testing a proposed row $p^{e_{i}}w$ gives $e_{i}$ plus the matched prefix length in the free digits. Rows with $d_{i}=0$ require no tests. Starting ([16](/research/arithmetic-spectral-bridge/section-10#eq-16)) at this $C$ with $F=1$ proves the feedback lower bound.

For the fixed bound put $I_{h}=\{i:d_{i}\ge h\}$, $1\le h\le K$. Freeze all digits except the last digit in each row of $I_{h}$. On every such block the field bound requires at least $|I_{h}|(Q-1)$ questions that can vary. For question $l$ with output row $b_{l}$ put

$$
D_{l}=\max\bigl( \{d_{i}:b_{li}\in R^{\times}\}\cup\{0\}\bigr) ,\qquad t_{l}=\ell(b_{l}C)\ge D_{l}.
$$

Changing a last digit by $p^{K-1}$ is invisible through any nonunit coefficient. Variation therefore requires $D_{l}\ge h$ and cancellation modulo $p^{K-1}$. The two lengths can differ. For instance on $C=R\oplus p^{2}R$ at $K=3$, the row $(p,1)$ has $D_{l}=1$ but $t_{l}=2$. Cancellation is constant as a condition on each block. Under the uniform distribution on the allowed matrices the residual row is uniform on a translate of $(b_{l}C)^{m}$. When $D_{l}\ge h$, the fraction giving that cancellation is at most $(p/p^{t_{l}})^{m}=Q^{1-t_{l}}$, since each column permits at most $p$ values in $p^{K-1}R$. As all blocks for this $h$ have equal size,

$$
\sum_{l:D_{l}\ge h}Q^{1-t_{l}}\ge|I_{h}|(Q-1).
$$

Put $w_{1}=1$ and $w_{h}=Q^{h-1}-Q^{h-2}$ for $h>1$. Weight the inequalities by $w_{h}$ and sum. A question with $D_{l}>0$ contributes on the left at most

$$
Q^{1-t_{l}}\sum_{h=1}^{D_{l}}w_{h}=Q^{1-t_{l}}Q^{D_{l}-1}=Q^{D_{l}-t_{l}}\le1.
$$

Questions with $D_{l}=0$ contribute zero. On the right, row $i$ with $d_{i}>0$ contributes $(Q-1)Q^{d_{i}-1}$. Summation proves the claim.

□

For the maps in Example [10.1](/research/arithmetic-spectral-bridge/section-10#example-10.1), now allowing all eight residues as candidates, try the four rows $(c,-1)$ with $c=0,1,2,3$ in advance. The unique answer at least two gives the residue modulo four, and equality to three decides the final digit. Three sequential questions suffice by trying one continuation at each step. Both counts are sharp for the eight candidates. *Comparison with the information bound.* Each question has at most $K+1$ answers. A decision tree of depth $t$ therefore has at most $(K+1)^{t}$ leaves. Distinguishing $M$ possible targets costs at least $\lceil\log_{K+1}M\rceil$ questions even with feedback (for general background see [[24](/research/arithmetic-spectral-bridge/references#ref-24)]). There are $\tbinom{n+K}{n}$ padded types, by counting multisets of size $n$ on $0,\ldots,K$. For the embedded image, $M$ counts all submodules of $R^{n}$. For the map it is $Q^{nK}$, or $Q^{\sum\nolimits_{i}d_{i}}$ under the column constraint.

For example, take $p=2,\ K=3,\ n=2$. There are ten types and $\sum_{d,e=0}^{3}2^{\min(d,e)}=37$ images. Indeed, fix the first projection of an image to be the ideal of length $d$, and its intersection with the second axis to be $2^{e}R$ on that axis. The second coordinate modulo $2^{e}R$ is then an arbitrary linear function of the first. The image of a generator has $2^{\min(d,e)}$ choices, and each function specifies the whole submodule. The information bounds are two for the type and three for the image, whose exact fixed and adaptive costs are twelve and five. With $m=1$ the 64 maps give a bound of three against costs eight and six. Restricting the column to $R\oplus4R$ leaves 16 maps and gives a bound of two against costs five and four.

### 10.2 Frames, errors and diagrams

A change of frames $g_{s},g_{t}$ at source and target carries $A$ to $g_{t}Ag_{s}^{-1}$ and the test to ($ag_{s}^{-1},bg_{t}^{-1}$). This preserves the scalar ideal by substitution. In a diagram one frame at each vertex must be used on all incident edges. With these frames and the matrices recovered, one computes each path by multiplication, compares parallel paths by subtraction, and forms sums and tensor products in the specified sum and factor bases. In particular a permutation of tensor indices needs the identification of the indices with the factors. Independently forgetting frames at the ends of each edge can erase a composite, as the projections show.

For independent unknown edges and questions confined to one edge at a time, costs for recovering all maps add. The upper bound uses separate designs. For a fixed list vary one edge at a time. With feedback run the preceding consistent answer strategy separately on each edge. The possible tuples remain a product, so all factors must be singletons before stopping. Shared unknowns and tests of a whole path need separate analysis. Even allowing restriction to a chosen input coordinate changes the available design. Applying the scalar algorithm entry by entry then costs at most $mnK(p-1)$ with feedback, strictly below the full-input cost for $m>1,\ n>0$, since $p^{m}-1>m(p-1)$.

Finally, errors strictly below half a unit in the reported length or order admit exact rounding. For adversarial errors of size at most one half, the omitted-class pair of Theorem [9.1](/research/arithmetic-spectral-bridge/section-9#theorem-9.1) admits the midpoint answer to every question in both cases. So do two different maps congruent modulo $p^{K-1}$, since their answers agree below order $K-1$ and otherwise differ by at most one. Thus even a sequential design cannot guarantee recovery at the closed threshold in these unrestricted models of positive dimensions.
