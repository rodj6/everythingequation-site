<!-- Source PDF page 6 -->

## 2 Unpolarized two-Killing reduction, polarization variables, and resonant interaction

## 2.1 Four-dimensional Einstein–Hilbert ADM reduction and action-scale invariance

Consider four-dimensional vacuum spacetimes admitting two commuting, orthogonally transitive spacelike Killing vector fields (∂_{x}, ∂_{y}) (unpolarized Gowdy T^{3} and colliding-plane-wave midisuperspace [1, 2, 9]). In standard Weyl–Ernst–Gowdy coordinates with lapse N(t, σ), the four-dimensional Lorentzian metric takes the form

```text
ds^{2}_{4}= e^{2(γ−ψ)}(−N^{2}dt^{2}+ dσ^{2})+ ρ[e^{2ψ}(dx + w dy)^{2}+ e^{−2ψ}dy^{2}], (2.1)
```

where ρ(t, σ)>0 is the Killing-torus area density, γ(t, σ) is the two-dimensional conformal factor, ψ(t, σ) is the + linear gravitational-wave polarization amplitude, and w(t, σ) is the × twist field. Computing ^{√−}g^{ (4)}R directly from (2.1) and integrating out the Killing torus yields, up to total derivatives, the reduced two-dimensional Lagrangian density and Hamiltonian constraint at N= 1 (verified in verify_05):

```text
ℒ_{2K}= −2( ˙ργ˙ −ρ^{′}γ^{′}) + 2ρ(ψ^{˙2}−ψ^{′2}) +(e^{4ψ})/(2ρ)(w˙^{2} −w^{′2}), (2.2)
H_{con}^{2K}= 2(˙γ ˙ρ + γ^{′}ρ^{′}) −2ρ^{′′} −2ρ(ψ^{˙2} + ψ^{′2}) −(e^{4ψ})/(2ρ)(w˙^{2} + w^{′2}) = 0, (2.3)
```

where dots and primes denote ∂_{t} and ∂_{σ}. Introducing the areal radius r:=√2ρ (ρ=r^{2}/2) and conformal coordinate u:=γ, the classical reduced action is a four-field two-dimensional nonlinear sigma model with target-space metric and classical dilaton

$$
ds_{\mathrm{tw}}^2=-2r\,du\,dr+r^2\,d\psi^2+\frac{e^{4\psi}}{r^2}\,dw^2,\qquad \Phi_{\mathrm{cl}}=-\frac{r^2}{2\alpha'}\quad(\text{normalized with }s^a=\partial_u).\tag{2.4}
$$

Unlike spherical symmetry, the two-Killing reduction has zero classical Einstein potential (T= 0). Rescaling the four-dimensional coupling (S→→kS, equivalently changing G_{N} or the Killing-torus coordinate area L_{x}L_{y}) multiplies both G_{ab} and Φ_{cl} by k, leaving the Levi-Civita connection Γ^{c}_{ab}, the Riemann tensor R_{abcd}, the dilaton vector s^{a}= α^{′}G^{ab}∂_{b}Φ_{cl}, and the one-loop Weyl equations strictly invariant.

At fixed r = R_{0} > 0, introducing rescaled physical twist coordinates (y_{1}, y_{2}) := (R_{0}ψ, w/R_{0}) with ε = 1/R_{0} (or ε =√α^{′}/R_{0} when restoring α^{′} in quantum units) gives the horocyclic metric of the hyperbolic plane H^{2}:

```text
ds^{2}_{ﬁb}= dy_{1}^{2}+ e^{4y1/R0} dy_{2}^{2}. (2.5)
```

Direct curvature evaluation of (2.5) gives constant negative sectional curvature and Ricci scalar

```text
R_{+×+×}= −(4)/(R_{0}^{2})= −(1)/(λR_{0}^{2}) (λ =(1)/(4)), R^{(H2)}= 2 R_{+×+×}= −(8)/(R_{0}^{2}). (2.6)
```

Note that under the classical Buscher dualization [36] of the shift isometry w↔B with ∆:= e^{2ψ}, the fibre becomes the standard Ernst upper-half-plane metric [3] ds^{2}_{Ernst,ﬁb} =λr^{2}(d∆^{2}+ dB^{2})/∆^{2} (λ= (1)/(4)), which carries an isotropic radial warp r^{2}. Because our correspondence is stated directly in the physical metric-strain frame (ψ, w), we verify below that no Buscher-duality assumption is required at order ε^{2}.

## 2.2 Riemann normal coordinates, dressing invariance, and physical-twist equivalence

Around the fiducial point (u_{0}, r_{0}) = (U_{0}, R_{0}) with R_{0} = √α^{′}/ε ≫ √α^{′}, the Scheme C central-charge balance (c_{mat} =26, derived in Section 3) deforms the base metric by g_{uu} =βα^{′} with β =s^{2}/α^{′} =23/3 (c_{G} = −23ℏ/(6π)). In local flat base coordinates (X^{1}, X^{2}) (η_{base} = diag(+1, −1)), the undressed target metric and order-ε^{2} dilaton perturbation in the Ernst frame take the Chart A form (writing h_{+} = q_{+},

<!-- Source PDF page 7 -->

h_{×} = q_{×} for fibre Riemann normal coordinates and setting α^{′} = 1 with ε^{2} stripped inside local vertex formulas, restoring ε^{2}= α^{′}/R_{0}^{2} in physical observables):

$$
h^A_{++}=w_cX^2+\frac43h_\times^2,\qquad h^A_{\times\times}=w_cX^2+\frac43h_+^2,\qquad h^A_{+\times}=-\frac43h_+h_\times,\qquad\phi^A=-\sqrt\beta\,X^2,\tag{2.7}
$$

where w_{c}:= 2√β= 2√23/3 (and ϕ^{A} is the O(ε^{2}) logarithmic-dilaton perturbation around r= R_{0}, distinct from the zeroth-order linear dilaton s_{a}q^{a}). Applying the linearized target-space diffeomorphism

```text
ξ_{a}=(0, −(1)/(4)w_{c}(h^{2}_{+}+ h^{2}_{×}), (1)/(2)w_{c}X^{2}h_{+}, (1)/(2)w_{c}X^{2}h_{×}) (2.8)
```

removes the radial warp w_{c}X^{2} from the metric completely and yields Chart B (pure H^{2} Riemann normal coordinates, base-decoupled metric):

```text
h^{B}_{++}=(4)/(3)h^{2}_{×}, h^{B}_{××}=(4)/(3)h^{2}_{+}, h^{B}_{+×}= −(4)/(3)h_{+}h_{×}, ϕ^{B}= −√β X^{2}+ (h^{2}_{+}+ h^{2}_{×}). (2.9)
```

Notice that the quadratic metric perturbation h^{B}_{ij} = −(1)/(3)R_{ikjl}h^{k}h^{l} encodes the exact Riemann curvature R_{+×+×}=−4/R_{0}^{2}. Two structural questions must be settled before quantizing: whether one- and two-loop background dressings of the target metric modify the order-ε^{2} vertex, and whether working directly in the physical twist frame (ψ, w) agrees with Chart B without Buscher dualization.

Proposition 1 (Dressing invariance and physical-twist equivalence at O(ε^{2})). Consider the Scheme C two-Killing target metric with one-loop and two-loop Riem^{2} background dressings (P(η), Q(η), W(η)) in the hyperbolic scaling variable η= α^{′}U/r^{2} (|η| ≪(1)/(4)):

```text
g_{uu}= βα^{′}+(α^{′2})/(r^{2})P(η), g_{ur}= −r +(α^{′})/(r)Q(η), g_{rr}= −1 + W(η).
```

Then the following exact identities hold (verified symbolically in verify_05):

(1) One- and two-loop dressing invariance of the fibre curvature. Expanding around (U_{0}, R_{0}) with R_{0} =

√α^{′}/ε, all mixed base–fibre Riemann components R_{aibj} (a, b ∈{u, r}, i, j ∈{+, ×}) vanish through O(ε^{2}) and enter only at O(ε^{4}), while the fibre sectional curvature satisfies

```text
R_{+×+×}= −(4)/(R_{0}^{2})+(23α^{′})/(3R_{0}^{4})+ O(R_{0}^{−6}) = −(4ε^{2})/(α^{′})+(23ε^{4})/(3α^{′})+ O(ε^{6}), (2.10)
```

strictly independent of the one-loop dressing switch, the two-loop Metsaev–Tseytlin Riem^{2} switch [34], and the fiducial base coordinate U_{0} through O(ε^{4}). The one-loop and two-loop dressed backgrounds cancel the O(ε^{2}) central-charge shift identically (S=α^{′}|∇Φ|^{2}−(α^{′})/(2)□Φ= (11)/(3)+ 0 · ε^{2} + O(ε^{4})), whereas the undressed chart carries S_{anom}= −6ε^{2} compensated by δQ^{2}= +3ε^{2}.

(2) Direct physical-twist equivalence without Buscher dualization. In the original physical twist coordinates

(y_{1}, y_{2}) = (R_{0}ψ, w/R_{0}) with traceless radial warp ds^{2}_{ﬁb,tw}= dy_{1}^{2}+e^{4εy1}dy_{2}^{2}+w_{c}X^{2}(dy_{1}^{2}−dy_{2}^{2}) and shifted dilaton Φ_{tw}= Φ_{Ernst} + 2εy_{1} −(1)/(2)w_{c}X^{2}, the exact O(ε^{2}) Riemann normal coordinate map

$$
y_1=h_++\varepsilon h_\times^2-\frac43\varepsilon^2h_+h_\times^2+O(\varepsilon^3),\qquad y_2=h_\times-2\varepsilon h_+h_\times+\varepsilon^2 h_\times\left(\frac83h_+^2-\frac43h_\times^2\right)+O(\varepsilon^3)\tag{2.11}
$$

followed by the traceless-warp diffeomorphism ξ^{tw}= (0, −(1)/(4)w_{c}(h^{2}_{+}−h^{2}_{×}),(1)/(2)w_{c}X^{2}h_{+}, −(1)/(2)w_{c}X^{2}h_{×}) transforms (ds^{2}_{ﬁb,tw}, Φ_{tw}) identically into Chart B (2.9) up to the linear term +2εh_{+} in Φ_{tw}, which is an O(ε) SO(2) rotation of the spacelike dilaton axis in the (X̂^{1}, h_{+}) plane with sin φ =√12/11 ε (preserving η_{ab} identically and entering the quartic metric perturbation only at O(ε^{3})).

(3) Chart A ↔ Chart B inner worldsheet equivalence. With the Hermitian diffeomorphism generator

G_{ξ}= \frac{1}{\sqrt{2}}\int_{0}^{2\pi}(dσ)/(2π):ξ_{a}(X)(J_{+}^{a}+ J_{−}^{a}):_{W} for (2.8), the order-ε^{2} Virasoro generators satisfy the exact inner identity

```text
L^{(2)}_{m}^{,A}−L^{(2)}_{m}^{,B}= −[L^{(0)}_{m}, iG_{ξ}], L̃^{(2)}_{m}^{,A}−L̃^{(2)}_{m}^{,B}= −[L̃^{(0)}_{m}, iG_{ξ}]. (2.12)
```

<!-- Source PDF page 8 -->

Proof. Part (1) follows by direct series expansion of the warped-product Riemann tensor and dilaton central-charge functional in z =1/R_{0} around (U_{0}, R_{0}): since g_{rr} =−1 + O(η), g_{ur} =−r+ O(r^{−1}), and g_{uu} = βα^{′}+O(r^{−2}), the leading inverse metric g^{rr} = −βα^{′}/r^{2}+O(r^{−4}) produces the O(r^{−4}) extrinsic shift +23α^{′}/(3R_{0}^{4}) in R_{+×+×} solely from the bare Scheme C parameter β=23/3, while P, Q, W enter R_{+×+×} only at O(r^{−6}). Part (2) is direct substitution of (2.11) into dy_{1}^{2}+e^{4εy1}dy_{2}^{2}, reproducing g_{ij}^{B}= δ_{ij}+h^{B}_{ij}+O(ε^{3}); applying δg_{ab}= −∂_{a}ξ_{b}^{tw}−∂_{b}ξ_{a}^{tw} and δΦ = −s^{a}ξ_{a}^{tw} cancels w_{c}X^{2}(dh^{2}_{+}−dh_{×}^{2}) and converts 2ε^{2}h^{2}_{×}−s^{2}ξ_{2}^{tw}= 2ε^{2}h^{2}_{×}+ ε^{2}(h^{2}_{+}−h^{2}_{×})=ε^{2}(h^{2}_{+}+ h_{×}^{2})=ϕ^{B}|_{quad}. Part (3) follows from Theorem A.3(2)–(3) in Appendix A (Bridge Theorem 101 of [27]) and is verified directly in the oscillator algebra for m = 0, 1 in verify_05.

## 2.3 Linear polarization basis, Stokes operators, and resonant helicity coupling

At level (1, 1) (one right-moving k_{σ}= +1 graviton and one left-moving k_{σ}= −1 graviton), we fix the ordered real linear polarization basis aligned with the physical metric-strain axes (ψ, w) (equivalently Chart B fibre axes (q_{+}, q_{×})):

```text
ℬ_{pol}={|++⟩, |××⟩, |+×⟩, |×+⟩}, |ij⟩:= α_{−}^{i}_{1}α̃_{−}^{j}_{1}|0⟩ (i, j∈{+, ×}). (2.13)
```

On ℂ^{4∼}=ℂ^{2}_{R}⊗ℂ_{L}^{2} (with tensor ordering |i⟩_{R} ⊗|j⟩_{L} permuted to (2.13)), define the right- and left-moving gravitational Stokes and circular-helicity operators in terms of Pauli matrices σ_{x}, σ_{y}, σ_{z}:

$$
Q_R=\sigma_z\otimes I_2,\quad U_R=\sigma_x\otimes I_2,\quad\widehat S_R=(-\sigma_y)\otimes I_2,\qquad Q_L=I_2\otimes\sigma_z,\quad U_L=I_2\otimes\sigma_x,\quad\widehat S_L=I_2\otimes(-\sigma_y).\tag{2.14}
$$

In oscillator form, Q^{(0)}_{R} =a^{†}_{+}a_{+}−a^{†}_{×}a_{×}, U^{ (0)}_{R} =a^{†}_{+}a_{×}+ a_{×}^{†}a_{+}, and Ŝ_{R}^{(0)}=i(a^{†}_{+}a_{×}−a_{×}^{†}a_{+}) (where a^{†}_{i} := α_{−}^{i}_{1}, ã^{†}_{j} :=α̃_{−}^{j}_{1}), satisfying the 𝔰𝔲(2) commutation relations [Q_{R}, U_{R}]=−2iŜ_{R}, [U_{R},Ŝ_{R}]=−2iQ_{R}, and [Ŝ_{R}, Q_{R}] = −2iU_{R}. Right- and left-circular single-graviton helicity eigenstates are

$$
|\mathcal{R}\rangle:=\frac{1}{\sqrt{2}}(|+\rangle-i|\times\rangle),\qquad |\mathcal{L}\rangle:=\frac{1}{\sqrt{2}}(|+\rangle+i|\times\rangle),\qquad \widehat{S}|\mathcal{R}\rangle=+|\mathcal{R}\rangle,\qquad \widehat{S}|\mathcal{L}\rangle=-|\mathcal{L}\rangle.\tag{2.15}
$$

On the plane-wave level-(1, 1) sector, the resonant gravitational curvature coupling takes the universal spin– spin form

```text
( ) (−(1)/(3) 4 0 0 )
K_{pol}^{(1,1)}=(α^{′})/(R_{0}^{2}) −(1)/(3)I_{4} −4Ŝ_{R} ̂S_{L} =(α^{′})/(R_{0}^{2})(((^{4}_{0}^{−}_{0}^{(1)/(3)}_{−}^{0}_{(1)/(3)−}^{0}_{4}))). (2.16)
0 0 −4 −(1)/(3)
```

The sign +4α^{′}/R_{0}^{2}= −α^{′}R_{+×+×} in the |++⟩↔|××⟩ entry is fixed unambiguously by the negative sectional curvature of H^{2} and the sign of the worldsheet/Einstein interaction −(1)/(2)h^{B}_{ij}J_{+}^{i}J_{−}^{j}. Because [K_{pol}^{(1,1)}, Q_{R}]=

+8iε^{2}U_{R}Ŝ_{L} and [K_{pol}^{(1,1)}, U_{R}] = −8iε^{2}Q_{R} ̂S_{L}, unitary evolution U_{rel}(∆τ) = e^{−i∆τKpol(1,1)} rotates the linear polarization plane of the right-moving graviton at rate proportional to the circular helicity of the colliding left-mover:

```text
U_{rel}^{†} Q_{R}U_{rel}= Q_{R} −8ε^{2}∆τ U_{R} ̂S_{L} + O(ε^{4}), U_{rel}^{†} U_{R}U_{rel}= U_{R} + 8ε^{2}∆τ Q_{R} ̂S_{L} + O(ε^{4}). (2.17)
```

We now derive (2.16) and its full wavepacket generalization independently on the Scheme C BRST side (Section 3) and on the reduced Einstein side (Section 4).
