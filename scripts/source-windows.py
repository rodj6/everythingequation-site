"""Checked PDF crops for positions where the article separates a script or fraction."""
import html
import re

# Edition, printed page, inclusive block numbers, chapter, ink-safe PDF crop, description.
WINDOWS = [
    ('faraday', 13, 11, 13, 'section-4', [71.189, 423.37, 540.854, 502.805], 'The CCM rescaling removes the radial time drift. In the residual mass potential, the numerator is the square of v with subscript rho and superscript E.'),
    ('observable-completion', 25, 6, 10, 'section-4', [70.804, 217.001, 524.038, 273.961], 'The coefficient multiplying the square root of Tr M(τ) is √(1 + L_h²) times exp(Λτ), divided by τ.'),
    ('observable-completion', 25, 13, 14, 'section-4', [70.804, 334.416, 525.457, 405.405], 'The upper triangular carrier has first row (−0.5−i, 5) and second row (0, −0.51−i). The rate estimate misses a 3.6793-fold transient peak.'),
    ('observable-completion', 55, 21, 22, 'section-8-2', [71.349, 739.474, 525.143, 773.445], 'The sum of the Heisenberg adjoints on the identity equals the identity I_d.'),
    ('observable-completion', 61, 19, 20, 'section-8-3', [71.316, 716.443, 524.452, 773.398], 'Unitarity and the triangle inequality put the angle between V_u* e_j and ψ strictly below ϑ₀.'),
    ('observable-completion', 68, 3, 4, 'section-8-4', [71.207, 128.885, 524.494, 179.297], 'The k-fold measurement word m_j to the k has adjoint effect qᵏ times (αᵏ P_j + βᵏ (I_d − P_j)).'),
    ('observable-completion', 68, 13, 17, 'section-8-4', [70.804, 433.391, 524.464, 520.994], 'The normalized trace tends to zero along the repeated measurement word. Part (c) applies (8.38) to the word u followed by k copies of m_j.'),
    ('observable-completion', 70, 19, 22, 'section-8-4', [71.305, 468.784, 524.466, 518.375], 'The two nonzero eigenvalues are (1 ± √(1 + 4c²))/2. The smallest is strictly larger than −c².'),
    ('observable-completion', 71, 3, 4, 'section-8-4', [71.305, 155.288, 524.974, 215.506], 'Exchanging the two qubits replaces m₀₁ by m₁₀ in the repeated measurement and gives the exact twin identity.'),
    ('observable-completion', 72, 6, 7, 'section-8-4', [71.436, 219.834, 393.567, 241.187], 'D_k equals P₁ + ρ to the power −k times (I_d − P₁). The repeated outcome is m₁.'),
    ('observable-completion', 75, 8, 12, 'section-8-4', [70.803, 242.24, 524.974, 311.615], 'The suffix construction applies the adjoint for k_t copies of m₁. The base-step lower bound has the square of c prime at t₀ in the numerator.'),
    ('observable-completion', 78, 14, 15, 'section-8-5', [95.251, 427.698, 524.505, 449.147], 'The effect of u followed by k copies of m_j is independent of λ.'),
    ('observable-completion', 79, 19, 20, 'section-8-5', [71.36, 564.264, 523.638, 585.944], 'Equation (8.53) defines the rescaled superoperator by applying the adjoint for k copies of outcome m_l and dividing by (qα)ᵏ.'),
    ('observable-completion', 85, 2, 3, 'section-8-5', [71.36, 90.074, 524.378, 111.845], 'The backward recurrence defines the tilde and ordinary suffix effects. The repeated outcome is m₁.'),
    ('observable-completion', 86, 1, 4, 'section-8-5', [76.094, 73.077, 523.362, 105.632], 'The upper bound on y is (1 − γ(ζ))/3 times 1/T times ε divided by λ(1 + dε).'),
    ('observable-completion', 89, 24, 27, 'section-8-6', [71.207, 710.231, 525.465, 777.069], 'Trace preservation for k copies of m₁ and the denominator estimate of Lemma 8.13(c) give the lower bound 29/(50(1 + ρ)).'),
    ('observable-completion', 94, 3, 4, 'section-8-6', [87.014, 99.749, 525.465, 158.926], 'Removing an adjacent inverse pair preserves detection and strictly increases the weight. The isotropic term divides the trace of the shortened effect by d.'),
    ('observable-completion', 97, 1, 5, 'section-8-6', [70.651, 71.689, 524.468, 156.492], 'The trace formula gives the first weight bound for s above s star achievable. Part (b) sets ν to (s − s star achievable) divided by twice s star achievable.'),
    ('observable-completion', 107, 14, 16, 'section-8-7', [70.803, 489.644, 525.465, 641.427], 'Each readout-only word w prime has a diagonal effect. Its weight is q raised to the length of w prime times the product of its readout effects.'),
    ('observable-completion', 109, 9, 12, 'section-8-7', [71.316, 355.184, 525.465, 446.012], 'The depths T₁ and T₂ are logarithmic in the inverse gap. The numerator for T₂ is one half of log(2/δ₂).'),
    ('observable-completion', 111, 8, 11, 'section-8-7', [71.196, 365.228, 535.309, 416.684], 'The annular dephasing budget uses a three-quarter factor multiplying δ safe in the logarithm for the iteration count.'),
    ('observable-completion', 124, 3, 13, 'section-8-8', [70.804, 102.873, 524.974, 290.759], 'At fixed depth, the estimate uses τ_b and r_τ to the power 3/2. The purified words have length T₂ superscript zero and total trace at least 19/10.'),
    ('observable-completion', 133, 3, 5, 'section-8-9', [93.124, 160.435, 475.952, 222.394], 'The two identical symmetric blocks have rows (G minus 33, G minus 35) and (G minus 35, 1). The following bounds control both diagonal and determinant terms.'),
    ('observable-completion', 135, 5, 9, 'section-8-9', [71.0, 133.353, 523.869, 202.497], 'T₂ is the ceiling of (one half log(1/δ₂) + log 3) divided by log(1/θ pur). Purified words have total trace at least 2.'),
    ('observable-completion', 137, 10, 13, 'section-8-9', [71.207, 566.605, 524.461, 674.758], 'The measure transforms to dμ(ψ) divided by det(F_j) times the cube of the expectation of the inverse of F_j in ψ. The sign of the transformed expectation is unchanged.'),
    ('observable-completion', 144, 12, 13, 'section-8-10', [95.076, 554.509, 525.018, 574.268], 'Q_d averages the pairwise SU(2) projections. Its normalizing denominator is d choose 2.'),
    ('observable-completion', 146, 8, 10, 'section-8-10', [70.804, 264.54, 523.959, 302.417], 'For k at least 3, the absolute overlap is bounded by the reciprocal of d plus 1 choose 3, equal to 6/((d + 1)d(d − 1)).'),
    ('observable-completion', 153, 8, 12, 'section-8-10', [70.803, 333.517, 525.562, 412.283], 'The Weyl dimension is (2k + d − 1)/(d − 1) times the square of the binomial coefficient k + d − 2 choose k.'),
    ('observable-completion', 156, 21, 25, 'section-8-10', [71.349, 443.635, 524.974, 548.345], 'The noiseless lower bound has factor κ₀ superscript d. The perturbation bound uses the corresponding maximum noise p with superscript d.'),
    ('observable-completion', 163, 5, 9, 'section-8-11', [70.804, 159.173, 524.974, 234.044], 'The split at m prime separates the first interval from k through m prime and the second interval from m prime plus 1 through m.'),
    ('observable-completion', 165, 13, 15, 'section-8-11', [71.305, 456.41, 523.959, 495.436], 'The Haar integral has lower bound (d − 1) to the power d − 1 times τ star to the power d − 1, divided by d times (1 + (d − 1)τ star) to the power d − 1.'),
    ('observable-completion', 166, 23, 27, 'section-8-11', [70.804, 617.336, 525.467, 708.4], 'For a qubit the trace gives γ₂ superscript qb equal to 1/(1 − 2τ star). The robust gap bound is ε₀ superscript rob.'),
]

def source_windows(body, edition, slug):
    """Keep the approved article and every anchor intact under the printed lines.

    The viewport for each group ends in a verified gap between rows of ink.
    The full-page reference is the same one used in the page expansion.
    """
    for item in WINDOWS:
        key, pn, lo, hi, chapter, box, label = item
        if key != edition or chapter != slug:
            continue
        prefix = f'p-{pn:04d}-b-'
        def target(number):
            marker = f'id="{prefix}{number:02d}"'
            if body.count(marker) != 1:
                raise ValueError((chapter, marker, 'changed source block'))
            start = body.rindex('<', 0, body.index(marker))
            tag = body[start+1:].partition(' ')[0]
            if tag not in ('p', 'figure'):
                raise ValueError((prefix, number, tag))
            return start, body.index(f'</{tag}>', start) + len(tag) + 3
        start, stop = target(lo)[0], target(hi)[1]
        raw = body[start:stop]
        if re.search(r'<h\d\b|<strong>(?:Theorem|Lemma|Definition|Proposition|Corollary)\b', raw):
            raise ValueError((chapter, prefix, 'keep headings visible'))
        page = f'/publications/research-editions/{key}/notation/p-{pn:04d}.svg#source-page-{pn}'
        native = re.search(r'<use href="'+re.escape(page)+r'" width="([\d.]+)" height="([\d.]+)"/>', body)
        if not native:
            raise ValueError((chapter, page, 'missing printed page'))
        left, top, right, bottom = box
        width, height = right-left, bottom-top
        panel = (
            '<div class="rh-formula-original" tabindex="0">'
            f'<svg class="rh-source-window" role="img" aria-label="{html.escape(label,quote=True)}" '
            f'width="{width:.3f}" height="{height:.3f}" viewBox="{left:.3f} {top:.3f} {width:.3f} {height:.3f}" '
            'style="display:block;max-width:none;margin-inline:auto;zoom:1.65;overflow:hidden">'
            + native[0] + '</svg></div>'
            '<details class="rh-position-text">'
            '<summary>Selectable text and links (positional transcription, some symbols separated)</summary>'
            + raw + '</details>'
        )
        body = body[:start] + panel + body[stop:]
    return body
