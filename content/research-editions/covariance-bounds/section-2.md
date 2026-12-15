Split the drift into visible and hidden blocks. The same hidden block that changes the equilibrium stiffness also sets the timescale of the force that comes back later.
 We use $*$ for transpose, $\|\cdot\|_2$ for the spectral norm of a matrix and $\|\cdot\|_F$ for its Frobenius norm. The inverse temperature $\beta$ is fixed throughout.
Let $A=A^*>0$ on $\R^N$, $\beta>0$, and let $W$ be standard Brownian motion independent of the initial state. Write
$dq_t=-Aq_t\,dt+\sigma\,dW_t,\qquad \sigma=\sqrt{2/\beta}.$
Let $\Phi$ have $n<N$ orthonormal rows. Complete it with $\Psi$ to an orthogonal matrix. In these coordinates write
$\binom{\xi}{\zeta}=\binom{\Phi}{\Psi}q,\qquad
 \begin{pmatrix}A_0&\alpha\\ \alpha^*&A_1\end{pmatrix}
 =\binom{\Phi}{\Psi} A\begin{pmatrix}\Phi^*&\Psi^*\end{pmatrix},
 \qquad
 \begin{cases}
 B=A_0-\alpha A_1^{-1}\alpha^*,\\
 C=(I+\alpha A_1^{-2}\alpha^*)^{-1}.
 \end{cases}$
Block inversion gives
$\Phi A^{-1}\Phi^*=B^{-1},\qquad
 \Phi A^{-2}\Phi^*=B^{-1}C^{-1}B^{-1}.$(2.1)
Indeed, the first block row of the inverse is $(B^{-1},-B^{-1}\alpha A_1^{-1})$. Thus $B>0$ and $0<C\preceq I$.
2.1 Stationary covariances
Following [1], we call the two choices of mobility $M=I$ and $M=C$ Approaches 1 and 2, respectively. Their equations on the observed space are
$dZ^{(i)}_t=-M B Z^{(i)}_t\,dt+\sigma M^{1/2}dW'_t,
 \qquad (i,M)=(1,I),\ (2,C),$
with $W'$ standard in $\R^n$. The drift $MB$ is similar to the positive definite $M^{1/2}BM^{1/2}$. The Lyapunov equation gives the unique invariant covariance $\beta^{-1}B^{-1}$ since ${MB B^{-1}+B^{-1}BM=2M}$. Exponential stability and the Gaussian stochastic convolution give convergence to the corresponding centered Gaussian. The full equation similarly has invariant covariance $\beta^{-1}A^{-1}$. In particular both reduced equations give the equilibrium law of $\xi$ by (2.1).
For the earlier time in the first argument of the stationary covariance, conditioning on that state gives, for $\tau\geq0$,
$\begin{aligned}
 \beta R(\tau)&=\Phi A^{-1}e^{-\tau A}\Phi^*,\\
 \beta R_1(\tau)&=B^{-1}e^{-\tau B},\\
 \beta R_2(\tau)&=B^{-1}e^{-\tau BC}
 =B^{-1/2}e^{-\tau B^{1/2}CB^{1/2}}B^{-1/2}.
 \end{aligned}$(2.2)
No commutation of $B,C$ is assumed. In particular $R_1'(0)=R'(0)=-I/\beta$, whereas $R_2'(0)=-C/\beta$. For $\alpha\ne0$ the first error is quadratic and the second linear at zero in Frobenius norm. This also holds for relative errors since $\|R(0)\|_F>0$.
2.2 Memory of the eliminated coordinates
The distinction between the two mobilities can be read directly from the equation for $\xi$. Put $W_0=\Phi W$, $W_1=\Psi W$ and $\eta=\zeta+A_1^{-1}\alpha^*\xi$. Then
$d\xi=-B\xi\,dt-\alpha\eta\,dt+\sigma dW_0,\quad
 d\eta=-A_1\eta\,dt+A_1^{-1}\alpha^*d\xi+\sigma dW_1 .$
Variation of constants, with the integral against $\xi$ understood in the semimartingale sense, gives
$\begin{aligned}d\xi_t&=-\left[B\xi_t+\int_0^t G(t-u)\,d\xi_u\right]dt
          +F_t\,dt+\sigma\,dW_{0,t},\\
 G(t)&=\alpha e^{-tA_1} A_1^{-1}\alpha^*,\qquad
 F_t=-\alpha\left[e^{-tA_1}\eta_0+
 \sigma\int_0^t e^{-(t-u)A_1}\,dW_{1,u}\right].\end{aligned}$(2.3)
At equilibrium, completing the square in $q^*Aq$ shows that $\eta_0$ is independent of $\xi_0$ with covariance $\beta^{-1}A_1^{-1}$. The process in brackets is a stationary Ornstein–Uhlenbeck process, so $\mathbb E F_t F_u^*=\beta^{-1}G(|t-u|)$. The integrated memory is $\int_0^\infty G(t)\,dt=C^{-1}-I$. Thus the first model discards the memory term, while the second uses its integral as an additional friction. The next section gives an exact comparison of the resulting autocovariances.
