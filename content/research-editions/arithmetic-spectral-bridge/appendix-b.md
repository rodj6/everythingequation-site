**Lemma B.1 (Hermite).**

The number $e=\exp(1)$ is transcendental. In particular $e^{-T}$ is transcendental at every positive rational $T$.

*Proof.*

We give the integral argument for completeness, cf. [[15](/research/arithmetic-spectral-bridge/references#ref-15)]. Suppose $\sum_{j=0}^{n}a_{j}e^{j}=0$ for integers $a_{j}$ with $a_{0}\neq0$, $n\ge1$, removing any initial zero coefficients. For a prime $l>\max(n,|a_{0}|)$ set

$$
f(x)=\dfrac{x^{l-1}\prod\nolimits_{i=1}^{n}(x-i)^{l}}{(l-1)!},\qquad H(x)=\sum_{k=0}^{\deg f}f^{(k)}(x).
$$

Then $H-H'=f$ and integration gives $e^{j}H(0)-H(j)=\int_{0}^{j}e^{j-x}f(x)dx$. At each integer $j$ from 0 to $n$, the numerator of $f$ has integral coefficients in powers of $x-j$. All derivatives of order below $l-1$ vanish there. For $k\ge l$ the factor $k!/(l-1)!$ is an integer divisible by $l$. The derivative at order $l-1$ vanishes except at zero where it equals $((-1)^{n}n!)^{l}$. Hence $\sum_{j}a_{j}H(j)$ is an integer nonzero modulo $l$. Yet by the assumed relation its absolute value is at most

$$
ne^{n}\sum_{j}|a_{j}|\dfrac{(1+n)^{(n+1)l}}{(l-1)!},
$$

which tends to zero along arbitrarily large primes by the ratio of successive terms for integer $l$. Such primes exist by taking a prime factor of one plus a product of all primes below a bound. This contradiction proves the first assertion. If $T=a/b$ with positive integers $a,b$, algebraicity of $e^{-T}$ would imply that of $e^{a}=(e^{-T})^{-b}$, hence of $e$ by substituting $X^{a}$ in its polynomial.

□
