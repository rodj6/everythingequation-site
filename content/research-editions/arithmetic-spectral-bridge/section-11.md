We return to Example [7.4](/research/arithmetic-spectral-bridge/section-7#example-7.4), this time without placing the matrix in Smith coordinates in advance. At $p=2$ take

$$
A=\begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 0 & 4 & 0 \\ 0 & 0 & 4 & 4 \end{pmatrix},\qquad U=\begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{pmatrix}.
$$

Subtract row one from row two, and row three from row four. This gives $U^{-1}A\ = \operatorname{diag}(1,2,4,4)$, so $W=\mathbb{Z}^{4}$ and the image has index 32. The local basis consists of the columns $w_{i}$ of $U$. At every odd prime all four orders vanish.

### 11.1 Counting and measuring

The two-adic filtration begins with $\langle\bar{w}_{1}\rangle$, adds $\bar{w}_{2}$, and then adds both remaining vectors. Its first line in the given coordinates is spanned by $(1,1,0,0)^{t}$. Let $L_{2^{k}}$ be the inverse image of $2^{k}\mathbb{Z}^{4}$ under $A$. The four coordinates in it are divisible by $2^{k},2^{(k-1)_{+}},2^{(k-2)_{+}},2^{(k-2)_{+}}$ respectively. The product gives the index in the first numerical row below.

| $k$ | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| $[\mathbb{Z}^{4}:L_{2^{k}}]$ | 1 | 2 | 8 | 128 | 2048 |
| $N_{k}$ | 0 | 1 | 3 | 7 | 11 |
| $4k-N_{k}$ | 0 | 3 | 5 | 5 | 5 |
| $N_{k+1}-N_{k}$ | 1 | 2 | 4 | 4 | 4 |

For the five-coordinate orbit use the transposition at two. Here $2U_{2}u=(1,-1,-1,-1,0)^{t}$ in the notation of Theorem [4.3](/research/arithmetic-spectral-bridge/section-4#theorem-4.3). The Gram determinant on the original graph is $\det(I+A^{t}A)= 11\cdot305=3355$. Indeed the two blocks after adding the identity have diagonal entries $3,5$ and $33,17$ and off-diagonal entries 2 and 16. On the $k$-th graph the squared covolume is $3355\cdot2^{2N_{k}}$. Thus, for example, the third height increment relative to the initial graph is $7\log2$. The successive differences of the normalized heights give the bottom row, including the initial contribution one.

### 11.2 Transforming the record and inverting it

Differencing that bottom row from zero gives $1,1,2,0,\ldots$. The integral formula and the spectral readings give the following identities.

$$
\begin{aligned} P(z) & =1+z+2z^{2},\qquad E=\operatorname{diag}(0,1,2,2), \\ Z(t+i\theta) & =1+e^{-t-i\theta}+2e^{-2t-2i\theta}, \\ Z(\log2) & =2,\qquad Z(i\pi/2)=-1-i,\qquad Z'(0)=-5, \\ q_{2}(A;1/\log2) & =1,\qquad d_{2}(1/\log2)=1, \\ \operatorname{Tr}f_{1}(E) & =3-e^{-1}-e^{-2}. \end{aligned}
$$

At this distance the maximizing probabilities are $1/2,1/4,1/8,1/8$. In contrast the normalized counting measure has weights $1/4,1/4,1/2$ on its three occupied depths. For the ratio experiment discard the individual values of $f_{1}(E)$. The upper half of the resulting histogram and its exact inverse are those of Example [7.4](/research/arithmetic-spectral-bridge/section-7#example-7.4). In particular the three recovered edge counts give back the coefficients $1,1,2$. The inverse can form a diagonal matrix and predict all the rows of the numerical table. It has no way to select $U$.

### 11.3 Restoring position and then the input

At $K=3$, in $R=\mathbb{Z}/8\mathbb{Z}$, the four rows of $U^{-1}$ give lengths $3,2,1,1$. They impose exactly

$$
y_{2}-y_{1}\in2R,\qquad y_{3}\in4R,\qquad y_{4}-y_{3}\in4R.
$$

The set so defined has $8\cdot4\cdot2\cdot2=128$ points and contains $S=\operatorname{im}(A\text{ mod }8)$, hence equals it. These four useful rows are identified here with knowledge of the example. They are not a universal design. The single row $(-1,1,0,0)$ gives length 3 on the diagonal representative, so already separates its position from the position just recovered.

Put $A'=A\operatorname{diag}(1,3,1,1)$. The new right factor is invertible at two, so *every* output row on the two images agrees at every two-adic precision. Retain the input. The scalar $x_{1}+2x_{2}-y_{2}$ vanishes on the first graph and has image $4R$ on the second. To recover all four rows, compare each output coordinate with a proposed input row. Among the offsets, the one giving exact cancellation supplies the row. The prefix procedure of Theorem [10.2](/research/arithmetic-spectral-bridge/section-10#theorem-10.2) can infer a last untried digit. Applied here it recovers successively the rows $(1,0,0,0),(1,2,0,0),(0,0,4,0)$ and $(0,0,4,4)$ modulo eight. In the second row the successive four-bit digits of the true input coefficient vector are $(1,0,0,0),(0,1,0,0),(0,0,0,0)$. For $A'$ the last becomes $(0,1,0,0)$.

For the unrestricted families of these dimensions the image costs are 960 fixed and 29 with feedback. The corresponding graph costs are 15360 and 180. With the additional direct sum of a unit and nonself counting of Proposition [8.5](/research/arithmetic-spectral-bridge/section-8#proposition-8.5), each scalar answer can itself be read spectrally. Use duration $1/3$ and absolute log error strictly below $1/24$. The vanishing composite has no nonself pairs after augmentation, while the composite of image $4R$ gives the two signed logarithms $\pm G(2/3)$. This last experiment uses both a chosen scalar row on the graph and the appended unit.

### 11.4 Two measurements that separate the populations

Let the low and high depths be $a,a+\Delta$, with probabilities $v=1-u,u$, where $0<u<1$ and $\Delta>0$. All ordered ratio histograms in Section [7](/research/arithmetic-spectral-bridge/section-7) are unchanged by exchanging the two populations at fixed rank. The same is true of Fourier magnitude. With the positive sign convention $\chi(t)=Z(-it)/r$,

$$
|\chi(t)|^{2}=u^{2}+v^{2}+2uv\cos(t\Delta).
$$

We give two translation-invariant readings that break the symmetry. Each uses information unavailable in those histograms.

**A positive heat statistic.** Take the normalized trace $H(t)=Z(t)/r$ at $t>0$ and at $2t$. Put $z=e^{-t\Delta}$. Since $H(t)=e^{-at}(v+uz)$, we have

$$
\dfrac{H(2t)}{H(t)^{2}}=\dfrac{v+uz^{2}}{(v+uz)^{2}}=1+\dfrac{uv(1-z)^{2}}{(v+uz)^{2}}.
$$

The shift factor cancels. For unequal weights the two denominators $v+uz$ and $u+vz$ are distinct and positive, while the excess numerator $uv(1-z)^{2}$ is unchanged. For $(0,2,2)$ and $(0,0,2)$ at $t=\log 2$, respectively, $z=1/4$ and

$$
\dfrac{3/8}{(1/2)^{2}}=\dfrac{3}{2},\qquad \dfrac{11/16}{(3/4)^{2}}=\dfrac{11}{9}.
$$

Thus two positive normalized heat readings suffice. With ordinary traces one also needs the rank for this normalization. These are traces of the instantaneous heat responses, taken before forming any ratios of individual modes.

**An oriented bispectral statistic.** Another choice uses the imaginary part of

$$
C(t)=\chi(2t)\overline{\chi(t)}^{2}.
$$

Compare the use of the bispectrum to recover Fourier phases in multireference alignment [[10](/research/arithmetic-spectral-bridge/references#ref-10)]. Here one product suffices for this binary decision. Translating the depths by $a$ multiplies the first factor by $e^{2ita}$ and each conjugate factor by $e^{-ita}$. Put $x=\Delta t$. Multiplying $(v+ue^{2ix})(v+ue^{-ix})^{2}$ gives

$$
\Im C(t)=uv(u-v)(2\sin x-\sin2x).
$$

The sign reverses on exchange. For $u=2/3,1/3$ and $\Delta=2$ the respective readings $C(\pi/4)$ are $(3+4i)/27,(3-4i)/27$. The best separating tolerance for an additive error in the imaginary part is strictly below $\sqrt{3}/9$, achieved at $t=\pi/3$. Indeed the derivative of $2\sin x-\sin2x$ vanishes at $\cos x=1,-1/2$, and its largest absolute value is $3\sqrt{3}/2$. At the closed threshold the midpoint zero is allowed for both, even at the best time.

The experiment can use three independent draws $J_{1},J_{2},J_{3}$ from the depth law and take the expectation of $\exp(it(2J_{1}-J_{2}-J_{3}))$. Both positive occurrences use the same index. Replacing them by independent indices gives $|\chi(t)|^{4}$ and loses the sign again. Reversing the orientation conjugates $C$. This calculation specifies the extra observation and its calibration. A ratio histogram alone supplies neither.
