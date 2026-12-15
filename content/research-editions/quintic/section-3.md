Every rational point has to carry one of six possible squareclasses. The signs distinguish covers that would otherwise look alike.

Write $F(X)=1+X^2(X-3)(X-1)(X-4)$, and write $O$ for the point above $x=\infty$. For a finite rational point, take $x=u/v$ with $\gcd(u,v)=1$ and $v>0$. If a prime $\ell$ divides $v$, the leading term of the monic quintic has strictly smaller valuation than every other term. Thus $2v_\ell(y)=-5v_\ell(v)$, and $v=b^2$ for a unique integer $b>0$. Then
$z=b^5y\in\Z,\qquad
 z^2=b^{10}+u^2(u-3b^2)(u-b^2)(u-4b^2),\qquad
 \gcd(u,b)=\gcd(z,b)=1.$(1)
In particular $[x-\alpha]=[u-b^2\alpha]$ in $k^\times/k^{\times2}$. The point $O$ has class $1$, by the normalized Kummer evaluation. There is no rational branch abscissa, since $F$ is irreducible.
Use the unit generators and binary masks of Section 2, with the generators $e_1=-\alpha,\ e_2=1-\alpha,\ e_3=3-\alpha$ assigned weights $1,2,4$. The global and dyadic Kummer conditions (Propositions 2.2 and 2.3) restrict the mask to $0,\ldots,7$. The signs of $e_1,e_2,e_3$ at the roots in increasing order are $+----,\ +++--,\ +++--$. The signs of $x-\alpha_i$ must be an initial string of pluses followed by minuses, with an even number of minuses since $F(x)=y^2>0$. The only possibilities are $+++++,\ +++--,\ +----$. Masks $3,5$ instead have signs $+--++$ and are excluded.
Use the following marks, with $d=h-k_0\alpha$ at $m=h/k_0$ in lowest terms and $d=1$ at infinity. Put $b_m=\sqrt{k_0}$ at the finite marks and $b_\infty=1$. Write $c>0$ for the square root of $N_{k/\Q}(d)$, so $c=b_m^5y(m)$ with the positive ordinate at a finite mark. The dyadic domains are necessary conditions, as shown below.

Mask | 
$m$ | 
$d$ | 
$c$ | 
finite dyadic domain | 

0 | 
$\infty$ | 
$1$ | 
$1$ | 
$2\mid b,\ u\equiv1\pmod8$ | 

1 | 
$0$ | 
$-\alpha$ | 
$1$ | 
$x\equiv0,4\pmod8$ | 

2 | 
$1$ | 
$1-\alpha$ | 
$1$ | 
$x\equiv1,5\pmod8$ | 

4 | 
$3$ | 
$3-\alpha$ | 
$1$ | 
$x\equiv2,3,6,7\pmod8$ | 

6 | 
$4$ | 
$4-\alpha$ | 
$1$ | 
$x\equiv0,4\pmod8$ | 

7 | 
$1/4$ | 
$1-4\alpha$ | 
$23$ | 
$2\mid b,\ u\equiv1\pmod8$ | 

Table 1. Signed classes and dyadic domains. In each of the four integral dyadic rows $b$ is odd.

For the marks $0,1,3$ the indicated mask is the defining unit. The class of $4-\alpha$ has dyadic masks $1,6$ by Proposition 2.3. At the degree-one prime $(3,\alpha-2)$, its reduction is a nonsquare, while the mask $1$ has square reduction. Thus the mask is $6$. The class of $1-4\alpha$ has dyadic masks $0,7$. Its real signs are $+----$: $1/4$ lies between the first and third roots by the isolations of Section 2, and the positive value $F(1/4)=(23/32)^2$ puts it below the second root. Thus its mask is $7$. These points and $O$ realize all six classes.
For $b$ odd the class of $u-b^2\alpha$ is locally represented by $u-\alpha\bmod 8$. The corresponding representative can match $d$ only if their quotient in $\bigl(\Z/8\Z\bigr)[\alpha]$ is a unit square. For $b$ even, (1) gives $u\equiv1\bmod 8$, as an odd square is $1\bmod8$ and $z^2\equiv u^5\bmod8$. The two possible reductions are $1-4\alpha$ and $1$. The unit-square comparison in Proposition 2.3 now gives Table 1, checked directly from the marks in check_mordell_height_output.py. The dyadic ring is unramified of degree five. In it, a unit is a square if and only if its reduction modulo $8$ is a unit square, since $1+8\mathcal O$ consists of squares by Hensel's lemma. In the even-denominator rows take
$x=1/t^2,\qquad t=b/\sqrt u\in2\Z_2\setminus\{0\}.$(2)
Both choices of $\sqrt u$ are allowed. The value $t=0$ is a local parameter value above the geometric infinity, not a finite rational abscissa.
