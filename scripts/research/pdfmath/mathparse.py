"""Rebuild TeX from an ordered run of glyphs and rules. See extract.py."""
import re
from extract import Item

GREEK = {k: '\\' + k for k in 'alpha beta gamma delta zeta eta theta iota kappa lambda nu xi pi rho sigma tau upsilon chi psi omega'.split()}
MI = {**GREEK, 'mu': r'\mu', 'epsilon1': r'\epsilon', 'epsilon': r'\varepsilon', 'phi': r'\phi', 'phi1': r'\varphi', 'theta1': r'\vartheta',
      'rho1': r'\varrho', 'pi1': r'\varpi', 'sigma1': r'\varsigma', 'lscript': r'\ell', 'partialdiff': r'\partial', 'comma': ',', 'period': '.', 'slash': '/',
      'less': '<', 'greater': '>', 'triangleright': r'\triangleright', 'triangleleft': r'\triangleleft', 'star': r'\star', 'sharp': r'\sharp',
      'natural': r'\natural', 'flat': r'\flat', 'arrowrighttophalf': r'\rightharpoonup', 'dotlessi': r'\imath', 'dotlessj': r'\jmath'}
SY = {'minus': '-', 'bar': '|', 'lessequal': r'\le', 'greaterequal': r'\ge', 'element': r'\in', 'arrowright': r'\to', 'periodcentered': r'\cdot',
      'braceright': r'\}', 'braceleft': r'\{', 'bardbl': r'\|', 'plusminus': r'\pm', 'equivalence': r'\equiv', 'angbracketright': r'\rangle',
      'angbracketleft': r'\langle', 'intersection': r'\cap', 'reflexsubset': r'\subseteq', 'multiply': r'\times', 'circlemultiply': r'\otimes',
      'infinity': r'\infty', 'circleplus': r'\oplus', 'propersubset': r'\subset', 'floorright': r'\rfloor', 'floorleft': r'\lfloor', 'similar': r'\sim',
      'Rfractur': r'\Re', 'Ifractur': r'\Im', 'logicaland': r'\land', 'logicalor': r'\lor', 'union': r'\cup', 'backslash': r'\backslash',
      'ceilingright': r'\rceil', 'ceilingleft': r'\lceil', 'similarequal': r'\simeq', 'arrowdblright': r'\Rightarrow', 'arrowdblleft': r'\Leftarrow',
      'asteriskmath': '*', 'arrowdown': r'\downarrow', 'arrowup': r'\uparrow', 'openbullet': r'\circ', 'perpendicular': r'\perp', 'existential': r'\exists',
      'universal': r'\forall', 'equivasymptotic': r'\asymp', 'arrowleft': r'\leftarrow', 'propersuperset': r'\supset', 'reflexsuperset': r'\supseteq',
      'greatermuch': r'\gg', 'lessmuch': r'\ll', 'nabla': r'\nabla', 'minusplus': r'\mp', 'circledot': r'\odot', 'followsequal': r'\succeq',
      'precedesequal': r'\preceq', 'precedes': r'\prec', 'follows': r'\succ', 'arrowboth': r'\leftrightarrow', 'prime': r'\prime', 'unionsq': r'\sqcup',
      'dagger': r'\dagger', 'daggerdbl': r'\ddagger', 'triangle': r'\triangle', 'aleph': r'\aleph', 'owner': r'\ni', 'approxequal': r'\approx',
      'latticetop': r'\top', 'emptyset': r'\emptyset', 'arrowdblboth': r'\Leftrightarrow', 'negationslash': r'\not', 'mapsto': r'\mapstochar',
      'bullet': r'\bullet', 'divide': r'\div', 'proportional': r'\propto', 'turnstileleft': r'\vdash', 'turnstileright': r'\dashv', 'circleminus': r'\ominus'}
AM = {'square': r'\square', 'squareplus': r'\boxplus', 'squaremultiply': r'\boxtimes', 'dblarrowheadright': r'\twoheadrightarrow',
      'squiggleright': r'\rightsquigarrow', 'axisshort': r'\dabar', 'arrowaxisright': r'\dabararrow'}
BB = {'notbar': r'\nmid', 'multicloseright': r'\rtimes', 'multicloseleft': r'\ltimes', 'emptyset': r'\varnothing', 'subsetnoteql': r'\subsetneq',
      'supersetnoteql': r'\supsetneq', 'archrightdown': r'\curvearrowright'}
ROMAN = {'\u0394': r'\Delta', '\u0393': r'\Gamma', '\u039b': r'\Lambda', '\u03a0': r'\Pi', '\u03a6': r'\Phi', '\u03a9': r'\Omega', '\u0398': r'\Theta',
         '\u03a3': r'\Sigma', '\u03a8': r'\Psi', '\u039e': r'\Xi', '\u03a5': r'\Upsilon', '#': r'\#', '%': r'\%', '&': r'\&', '§': r'\S', '•': r'\bullet',
         '_': r'\_', '$': r'\$'}
OPS = {}
for n, t in dict(summation='sum', product='prod', integral='int', intersection='bigcap', union='bigcup', circleplus='bigoplus', circlemultiply='bigotimes',
                 logicaland='bigwedge', logicalor='bigvee', coproduct='coprod', unionsq='bigsqcup', contintegral='oint', circledot='bigodot').items():
    OPS[n + 'display'] = OPS[n + 'text'] = '\\' + t
NAMES = set('arccos arcsin arctan arg cos cosh cot coth csc deg det dim exp gcd hom inf ker lg lim ln log max min Pr sec sin sinh sup tan tanh'.split())
LIMIT_NAMES = {'lim', 'max', 'min', 'sup', 'inf', 'det', 'gcd', 'Pr', 'liminf', 'limsup'}
ACCENTS = {'macron': r'\bar', '¯': r'\bar', 'ˆ': r'\hat', '˙': r'\dot', '¨': r'\ddot', '˜': r'\tilde', 'ˇ': r'\check', '˘': r'\breve', '´': r'\acute', '`': r'\grave',
           'hatwide': r'\widehat', 'hatwider': r'\widehat', 'hatwidest': r'\widehat', 'tildewide': r'\widetilde', 'tildewider': r'\widetilde',
           'tildewidest': r'\widetilde', 'vector': r'\vec'}
DELIMS = {'parenleft': '(', 'parenright': ')', 'bracketleft': '[', 'bracketright': ']', 'braceleft': r'\{', 'braceright': r'\}', 'floorleft': r'\lfloor',
          'floorright': r'\rfloor', 'ceilingleft': r'\lceil', 'ceilingright': r'\rceil', 'angbracketleft': r'\langle', 'angbracketright': r'\rangle',
          'vextendsingle': r'\vert', 'vextenddouble': r'\Vert', 'slash': '/', 'backslash': r'\backslash'}
SIZES = {'big': r'\big', 'Big': r'\Big', 'bigg': r'\bigg', 'Bigg': r'\Bigg'}
PIECE = {'parenleft': '(', 'parenright': ')', 'bracketleft': '[', 'bracketright': ']', 'braceleft': r'\{', 'braceright': r'\}'}
OPENERS = {'(', '[', r'\{', r'\lfloor', r'\lceil', r'\langle'}
CLOSERS = {')', ']', r'\}', r'\rfloor', r'\rceil', r'\rangle'}
RELS = {'=', '<', '>', r'\le', r'\ge', r'\in', r'\to', r'\equiv', r'\subseteq', r'\subset', r'\sim', r'\simeq', r'\asymp', r'\gg', r'\ll', r'\mapsto', r'\neq',
        r'\notin', r'\cong', r'\approx', r'\Longrightarrow', r'\Longleftrightarrow', r'\longrightarrow', r'\Rightarrow', r'\supseteq', r'\supset', r'\succeq',
        r'\preceq', ':=', r'\hookrightarrow', r'\leftrightarrow', r'\Leftrightarrow', r'\mid', r'\nmid', r'\perp', r'\propto', r'\longmapsto', r'\leftarrow'}


class Unparsed(Exception):
    pass


def left(i): return i.tag['ink'][0] if 'ink' in i.tag else i.x0
def right(i): return i.tag['ink'][1] if 'ink' in i.tag else i.x1
def mid(i): return (left(i) + right(i)) / 2


def box(items):
    return min(map(left, items)), min(i.top for i in items), max(map(right, items)), max(i.bot for i in items)


def composite(items, tex, y, size, **tag):
    x0, top, x1, bot = box(items)
    ids = [n for i in items for n in i.ids]
    c = Item(items[0].id, 'c', 'c', tag.pop('name', 'composite'), size, min(i.x0 for i in items), max(i.x1 for i in items), y, top, bot, items[0].page, tex, ids)
    c.tag = {'ink': (x0, x1), **tag}
    return c


def group(tex):
    return tex if len(tex) == 1 else '{' + tex + '}'


# Size of the body and its first-level scripts in PDF points. A
# publication is processed in its own process, including its nested boxes.
BODY_PT, SCRIPT_PT = 10.91, 7.97

def base_of(items):
    """Baseline and size of the first full-size symbol."""
    plain = [i for i in items if i.cls not in ('ex', 'rule') and i.name not in ACCENTS and not i.tag.get('free')]
    if not plain:
        i = items[0]
        return (i.top + i.bot) / 2 + .25 * BODY_PT, BODY_PT
    size = max(i.size for i in plain)
    first = next(i for i in plain if i.size > size - .6)
    return first.y, first.size


def pieces(items):
    """Join extensible delimiter segments and repeated bars."""
    out, k = [], 0
    while k < len(items):
        i = items[k]
        stem = i.name[:-2] if i.cls == 'ex' and i.name[-2:] in ('tp', 'bt', 'ex') else None
        if stem and i.cls == 'ex':
            j = k + 1
            while j < len(items) and items[j].cls == 'ex' and abs(items[j].x0 - i.x0) < .1 and (items[j].name[-2:] in ('tp', 'bt', 'ex') or items[j].name.endswith('mid')):
                j += 1
            run = items[k:j]
            named = next((r.name[:-2] for r in run if r.name[:-2] in PIECE), None)
            if not named: raise Unparsed('delimiter ' + i.name)
            out.append(composite(run, PIECE[named], (box(run)[1] + box(run)[3]) / 2 + 2.7, BODY_PT, name='delim', free=True, tall=True))
            k = j
            continue
        if i.cls == 'ex' and i.name in ('vextendsingle', 'vextenddouble'):
            j = k + 1
            while j < len(items) and items[j].name == i.name and abs(items[j].x0 - i.x0) < .1: j += 1
            run = items[k:j]
            out.append(composite(run, DELIMS[i.name], (box(run)[1] + box(run)[3]) / 2 + 2.7, BODY_PT, name='delim', free=True, tall=True, count=len(run)))
            k = j
            continue
        if i.cls == 'ex' and i.name.startswith('bracehtip'):
            j = k
            while j < len(items) and (items[j].name.startswith('bracehtip') or items[j].kind == 'r' and abs(items[j].y - i.y) < 7 and items[j].bot - items[j].top < 2.5): j += 1
            run = items[k:j]
            if sum(r.name.startswith('bracehtip') for r in run) != 4: raise Unparsed('brace')
            out.append(composite(run, '', i.y, BODY_PT, name='hbrace', free=True, over='down' in run[0].name))
            k = j
            continue
        out.append(i)
        k += 1
    return out


def inside(i, a, b, slack=.8):
    return left(i) >= a - slack and right(i) <= b + slack


def big(items):
    return r'\displaystyle ' if any(i.cls == 'ex' and i.name.endswith('display') for i in items) else ''


def rules(items):
    """Fractions, radicals and bars, narrowest rule first."""
    items = list(items)
    while True:
        todo = [(i.x1 - i.x0, k) for k, i in enumerate(items) if i.kind == 'r' and not i.tag.get('done')]
        if not todo: return items
        _, k = min(todo)
        r = items[k]
        if k and items[k - 1].name.startswith('radical') and abs(right(items[k - 1]) - r.x0) < 2.5:
            j = k + 1
            while j < len(items) and inside(items[j], r.x0, r.x1, 1.2) and (items[j].top > r.y - 1 or items[j].name in ACCENTS and items[j].top > r.y - 6) and items[j].bot < items[k - 1].bot + 4: j += 1
            if j == k + 1: raise Unparsed('empty radical')
            body = items[k + 1:j]
            y, s = base_of(body)
            start = k - 1
            degree = ''
            q = start
            while q and 0 < items[q - 1].size < s * .72 and items[q - 1].cls != 'ex' and right(items[q - 1]) > left(items[k - 1]) + 1 and items[q - 1].y < y: q -= 1
            if q < start:
                degree = '[' + compose(items[q:start]) + ']'
                start = q
            c = composite(items[start:j], r'\sqrt' + degree + '{' + compose(body) + '}', y, s)
            items[start:j] = [c]
            continue
        a = k
        while a and inside(items[a - 1], r.x0, r.x1) and items[a - 1].bot <= r.y + 1 and r.y - items[a - 1].bot < 60: a -= 1
        b = k + 1
        while b < len(items) and inside(items[b], r.x0, r.x1) and items[b].top >= r.y - 1 and items[b].top - r.y < 60: b += 1
        num, den = items[a:k], items[k + 1:b]
        if num and r.y - max(i.bot for i in num) > 9: num = []
        if den and min(i.top for i in den) - r.y > 9: den = []
        if num and den:
            _, s = base_of(num)
            s2 = base_of(den)[1]
            s = max(s, s2)
            if any(i.cls == 'ex' and i.name in ('parenleftbig', 'parenleftBig', 'parenleftbigg') for i in num + den): s = max(s, BODY_PT)
            outer = BODY_PT if s > BODY_PT * .64 else SCRIPT_PT
            style = r'\dfrac' if s > 9.5 else r'\tfrac' if s > BODY_PT * .64 else r'\frac'
            c = composite(num + [r] + den, style + '{' + big(num) + compose(num) + '}{' + big(den) + compose(den) + '}', r.y + .25 * outer, outer, fraction=True)
            items[a:b] = [c]
        elif den:
            y, s = base_of(den)
            items[k:b] = [composite([r] + den, r'\overline{' + compose(den) + '}', y, s)]
        elif num:
            y, s = base_of(num)
            items[a:k + 1] = [composite(num + [r], r'\underline{' + compose(num) + '}', y, s)]
        else:
            raise Unparsed('stray rule')


def braces(items):
    """Underbrace and overbrace with their labels."""
    items = list(items)
    k = 0
    while k < len(items):
        i = items[k]
        if i.name != 'hbrace': k += 1; continue
        a, b = left(i), right(i)
        if i.tag['over']:
            j = k + 1
            while j < len(items) and inside(items[j], a, b, 1.5) and items[j].top > i.top - 1: j += 1
            q = k
            while q and items[q - 1].size < 9 and items[q - 1].bot < i.bot and (items[q - 1].x0 >= a - 40): q -= 1
            body, label = items[k + 1:j], items[q:k]
            if not body: raise Unparsed('brace body')
            y, s = base_of(body)
            c = composite(items[q:j], r'\overbrace{' + compose(body) + '}' + ('^{' + compose(label) + '}' if label else ''), y, s)
            items[q:j] = [c]
            k = q + 1
            continue
        q = k
        while q and inside(items[q - 1], a, b, 1.5) and items[q - 1].bot < i.bot + 1: q -= 1
        body = items[q:k]
        if not body: raise Unparsed('brace body')
        j = k + 1
        while j < len(items) and items[j].cls not in ('ex',) and items[j].size < 9 and items[j].top > i.top: j += 1
        label = items[k + 1:j]
        while label and abs((min(map(left, label)) + max(map(right, label))) / 2 - (a + b) / 2) > 3: label.pop()
        y, s = base_of(body)
        n = k + 1 + len(label)
        items[q:n] = [composite(items[q:n], r'\underbrace{' + compose(body) + '}' + ('_{' + compose(label) + '}' if label else ''), y, s)]
        k = q + 1
    return items


def accents(items):
    out, k = [], 0
    while k < len(items):
        i = items[k]
        cmd = ACCENTS.get(i.name) if i.cls in ('rm', 'it', 'bf', 'ex', 'bb', 'mi') else None
        if cmd and k + 1 < len(items):
            wide = i.cls in ('ex', 'bb')
            j = k + 1
            if i.name in ('hatwide', 'hatwider', 'hatwidest', 'tildewide', 'tildewider', 'tildewidest'):
                # TeX centres a wide accent over its body, which may be wider than the largest accent.
                # It picks the largest accent that is no wider than the body.
                span = right(i) - left(i)
                a, b = left(items[j]), right(items[j])
                best = None
                for n in range(j, min(len(items), j + 24)):
                    a, b = min(a, left(items[n])), max(b, right(items[n]))
                    off = abs((a + b) / 2 - mid(i))
                    if off < 3.2 and (b - a > span - 1.2 or n == j and i.name in ('hatwide', 'tildewide')):
                        best = n + 1
                        break
                if best: j = best
            elif abs(mid(items[j]) - mid(i)) < 5: j += 1
            if j > k + 1:
                body = accents(items[k + 1:j])
                y, s = base_of(body)
                out.append(composite([i] + body, cmd + '{' + compose(body) + '}', y, s))
                k = j
                continue
        out.append(i)
        k += 1
    return out


def joined(items):
    """Symbols LaTeX paints from two overlapping glyphs."""
    out, k = [], 0
    def take(n, tex):
        run = items[k:k + n]
        out.append(composite(run, tex, run[-1].y, run[-1].size, name=tex))
    while k < len(items):
        a = items[k]
        b = items[k + 1] if k + 1 < len(items) else None
        c = items[k + 2] if k + 2 < len(items) else None
        over = lambda p, q: q is not None and abs(p.y - q.y) < .1 and q.x0 < p.x1 - .8 and abs(p.size - q.size) < .1
        if a.name == 'mapsto' and b is not None:
            if b.name == 'minus' and c is not None and c.name == 'arrowright': take(3, r'\longmapsto'); k += 3; continue
            if b.name == 'arrowright': take(2, r'\mapsto'); k += 2; continue
        if a.name == 'negationslash' and b is not None and b.x0 - a.x0 < 3:
            t = symbol(b)
            take(2, {'=': r'\neq', r'\in': r'\notin'}.get(t, r'\not' + (t if t[0] == '\\' else t))); k += 2; continue
        if a.name == 'slash' and b is not None and b.name == 'element' and b.x0 < a.x1: take(2, r'\notin'); k += 2; continue
        if a.name == 'arrowhookleft' and b is not None and b.name == 'arrowright': take(2, r'\hookrightarrow'); k += 2; continue
        if a.name == 'similar' and b is not None and b.name == '=' and abs(a.x0 - b.x0) < 1.5 and a.y < b.y: take(2, r'\cong'); k += 2; continue
        if a.name in ('minus', 'arrowleft', '=', 'arrowdblleft') and over(a, b):
            bar = 'minus' if a.name in ('minus', 'arrowleft') else '='
            heads = {'arrowright': r'\longrightarrow', 'arrowdblright': r'\Longrightarrow'}
            j = k + 1
            while j < len(items) and items[j].name == bar and over(items[j - 1], items[j]): j += 1
            if j < len(items) and items[j].name in heads and over(items[j - 1], items[j]):
                tex = heads[items[j].name]
                if a.name in ('arrowleft', 'arrowdblleft'): tex = r'\longleftrightarrow' if bar == 'minus' else r'\Longleftrightarrow'
                take(j - k + 1, tex); out[-1].tag['arrow'] = j - k; k = j + 1; continue
            if a.name in ('arrowleft', 'arrowdblleft') and j > k + 1:
                take(j - k, r'\longleftarrow' if bar == 'minus' else r'\Longleftarrow'); out[-1].tag['arrow'] = j - k; k = j; continue
        if a.name == 'arrowleft' and over(a, b) and b.name == 'arrowright': take(2, r'\longleftrightarrow'); k += 2; continue
        if a.name == 'arrowleft' and over(a, b) and b.name == 'minus': take(2, r'\longleftarrow'); k += 2; continue
        if a.name == '=' and over(a, b) and b.name == 'arrowdblright': take(2, r'\Longrightarrow'); k += 2; continue
        if a.name == 'arrowdblleft' and over(a, b) and b.name == 'arrowdblright': take(2, r'\Longleftrightarrow'); k += 2; continue
        if a.name == 'arrowdblleft' and over(a, b) and b.name == '=': take(2, r'\Longleftarrow'); k += 2; continue
        if a.name == 'bar' and over(a, b) and b.name == '=': take(2, r'\models'); k += 2; continue
        if a.name in ('.', 'period', 'periodcentered') and b is not None and c is not None and a.name == b.name == c.name and a.cls == c.cls:
            dx, dy = b.x0 - a.x0, b.y - a.y
            if abs((c.x0 - b.x0) - dx) < .3 and abs((c.y - b.y) - dy) < .3:
                if abs(dy) < .1 and a.x1 - .1 < b.x0 < a.x1 + 3.2 and a.cls != 'it' and (a.name != '.' or b.x0 - a.x1 > .8):
                    take(3, r'\cdots' if a.name == 'periodcentered' else r'\ldots'); k += 3; continue
                if dy > 2:
                    run = [a, b, c]
                    out.append(composite(run, r'\vdots' if abs(dx) < .3 else r'\ddots', c.y, c.size, name='dots')); k += 3; continue
        if a.name == 'axisshort' and b is not None and b.name == 'axisshort' and c is not None: take(3, r'\dashrightarrow'); k += 3; continue
        out.append(a)
        k += 1
    return out


def symbol(i):
    if i.kind == 'c':
        if i.name == 'delim':
            side = i.tag.get('side')
            if side: return side + i.tex + ' '
            h = i.bot - i.top
            return (r'\big' if h < 13.5 else r'\Big' if h < 19.5 else r'\bigg' if h < 25.5 else r'\Bigg') + ('l' if i.tex in OPENERS else 'r' if i.tex in CLOSERS else '') + i.tex + ' '
        return i.tex
    if i.cls in ('mi', 'mb'):
        t = MI.get(i.name, i.name if len(i.name) == 1 else None)
        if t is None: raise Unparsed('mi ' + i.name)
        return r'\boldsymbol{' + t + '}' if i.cls == 'mb' else t
    if i.cls == 'sy':
        if len(i.name) == 1: return r'\mathcal{' + i.name + '}'
        if i.name in SY: return SY[i.name]
        raise Unparsed('sy ' + i.name)
    if i.cls == 'bb':
        if i.name == 'planckover2pi1': return r'\hbar'
        if len(i.name) == 1: return r'\mathbb{' + i.name + '}'
        if i.name in BB: return BB[i.name]
    if i.cls == 'am' and i.name in AM: return AM[i.name]
    if i.cls == 'fr': return r'\mathfrak{' + i.name + '}'
    if i.cls == 'rs': return r'\mathscr{' + i.name + '}'
    if i.cls == 'ex':
        if i.name in OPS: return OPS[i.name]
        for s in ('Bigg', 'bigg', 'Big', 'big'):
            if i.name.endswith(s) and i.name[:-len(s)] in DELIMS:
                d = DELIMS[i.name[:-len(s)]]
                return SIZES[s] + ('l' if d in OPENERS else 'r' if d in CLOSERS else '') + d + ' '
    if i.cls in ('rm', 'it', 'bf', 'bi', 'sf', 'tt', 'sc'):
        if i.name in '-–—’': return r'\text{' + i.name + '}'
        return ROMAN.get(i.name, i.name)
    raise Unparsed(i.cls + ' ' + i.name)


def baselines(items):
    """Distinct full-size baselines in a two-dimensional block."""
    plain = [i for i in items if i.cls not in ('ex', 'rule') and i.name not in ACCENTS and not i.tag.get('free')]
    if not plain: return []
    size = max(i.size for i in plain)
    ys = []
    for i in sorted((i for i in plain if i.size > size - .6), key=lambda i: i.y):
        if not ys or i.y - ys[-1] > 6: ys.append(i.y)
    return ys


def split_rows(items, ys):
    """Rows arrive one after another. Scripts stay beside the symbol they follow."""
    rows, current = [[] for _ in ys], 0
    size = max((i.size for i in items if i.cls not in ('ex', 'rule')), default=BODY_PT)
    def level(i):
        if i.cls == 'ex' or i.tag.get('free'):
            c = (i.top + i.bot) / 2 + 2.7
            return min(range(len(ys)), key=lambda n: abs(ys[n] - c))
        if i.size > size - .6 and i.name not in ACCENTS:
            n = min(range(len(ys)), key=lambda n: abs(ys[n] - i.y))
            return n if abs(ys[n] - i.y) < 1 else None
        return None
    levels = [level(i) for i in items]
    for k, i in enumerate(items):
        n = levels[k]
        if n is None:
            before = next((levels[j] for j in range(k - 1, -1, -1) if levels[j] is not None), None)
            after = next((levels[j] for j in range(k + 1, len(items)) if levels[j] is not None), None)
            if before is None: n = after
            elif after is None or after == before: n = before
            else:
                prev, nxt = items[k - 1], next(items[j] for j in range(k + 1, len(items)) if levels[j] is not None)
                near_next = abs(mid(i) - mid(nxt)) < 25 and left(i) < right(prev) - 8
                n = after if near_next or k and items[k - 1].tag.get('row') == after else before
        i.tag['row'] = n
        rows[n].append(i)
    return rows


def columns(rows, gap=4.6):
    spans = sorted((left(i), right(i)) for r in rows for i in r)
    cuts, reach = [], spans[0][1]
    for a, b in spans[1:]:
        if a - reach > gap: cuts.append((a + reach) / 2)
        reach = max(reach, b)
    return cuts


def cells(row, cuts):
    out = [[] for _ in range(len(cuts) + 1)]
    for i in row: out[sum(mid(i) > c for c in cuts)].append(i)
    return out


def delimiter(i):
    """(tex, tall) for a big delimiter, otherwise None."""
    if i.name == 'delim': return i.tex, True
    if i.cls == 'ex':
        for s in ('Bigg', 'bigg', 'Big', 'big'):
            if i.name.endswith(s) and i.name[:-len(s)] in DELIMS: return DELIMS[i.name[:-len(s)]], False
    return None


ENV = {('(', ')'): 'pmatrix', ('[', ']'): 'bmatrix', (r'\{', r'\}'): 'Bmatrix', (r'\vert', r'\vert'): 'vmatrix', (r'\Vert', r'\Vert'): 'Vmatrix'}


def grid(items, ys, gap=4.6):
    rows = split_rows(items, ys)
    if max((i.size for i in items if i.cls not in ('ex', 'rule')), default=11) < 9: gap = min(gap, 2.4)
    cuts = columns(rows, gap)
    return ' \\\\ '.join(' & '.join(compose(c) if c else '' for c in cells(r, cuts)) for r in rows), len(cuts) + 1


def matrices(items):
    """Replace delimited blocks with several rows, innermost first."""
    items = list(items)
    k = len(items) - 1
    while k >= 0:
        d = delimiter(items[k])
        if d and d[0] in OPENERS | {r'\vert', r'\Vert'} and not items[k].tag.get('closed'):
            want = {'(': ')', '[': ']', r'\{': r'\}', r'\lfloor': r'\rfloor', r'\lceil': r'\rceil', r'\langle': r'\rangle'}.get(d[0], d[0])
            top, bot = items[k].top, items[k].bot
            j = k + 1
            while j < len(items) and not ((e := delimiter(items[j])) and e[0] in CLOSERS | {r'\vert', r'\Vert'} and abs(items[j].top - top) < 2.5 and abs(items[j].bot - bot) < 2.5): j += 1
            closed = j < len(items) and (delimiter(items[j])[0] == want or d[0] not in (r'\vert', r'\Vert'))
            if not closed:
                j = k + 1
                while j < len(items) and items[j].top > top - 4 and items[j].bot < bot + 4 and left(items[j]) > right(items[k]) - 1: j += 1
            body = items[k + 1:j]
            ys = baselines(body)
            if not closed and d[0] == r'\{' and len(ys) > 2:
                main = (top + bot) / 2 + 2.7
                for n in range(1, len(body)):
                    b = body[n]
                    if b.cls != 'ex' and b.size > 9 and abs(b.y - main) < .8 and body[n - 1].y > main + 3 and b.x0 > max(right(q) for q in body[:n]) - 1:
                        body, j = body[:n], k + 1 + n
                        ys = baselines(body)
                        break
            if body and len(ys) > 1 and (closed or d[0] == r'\{'):
                centre = (top + bot) / 2 + 2.7
                close = delimiter(items[j])[0] if closed else None
                if closed:
                    env = ENV.get((d[0], close))
                    text, n = grid(body, ys)
                    if max(b.size for b in body if b.cls != 'ex') < 9 and (n > 1 or len(ys) > 2) and not d[1]:
                        a, z = symbol(items[k]), symbol(items[j])
                        items[k:j + 1] = [composite(items[k:j + 1], a + r'\begin{smallmatrix} ' + text + r' \end{smallmatrix}' + z, centre, BODY_PT)]
                        k -= 1
                        continue
                    if n == 1 and len(ys) == 2 and env == 'pmatrix' and ys[1] - ys[0] < 16.5 and not d[1] and not any(delimiter(b) for b in body):
                        s = max(b.size for b in body if b.cls != 'ex')
                        tex = (r'\dbinom{' if s > 9 else r'\tbinom{' if s > 7.5 else r'\binom{') + compose(split_rows(body, ys)[0]) + '}{' + compose(split_rows(body, ys)[1]) + '}'
                    elif env: tex = r'\begin{' + env + '} ' + text + r' \end{' + env + '}'
                    else: tex = r'\left' + d[0] + r'\begin{matrix} ' + text + r' \end{matrix}\right' + close
                    items[k:j + 1] = [composite(items[k:j + 1], tex, centre, BODY_PT)]
                else:
                    text, n = grid(body, ys, 7)
                    items[k:j] = [composite(items[k:j], r'\begin{cases} ' + text + r' \end{cases}', centre, BODY_PT)]
        k -= 1
    return items


def boxed(items):
    items = list(items)
    for k in range(len(items) - 1, -1, -1):
        f = items[k]
        if f.name != 'frame': continue
        j = k + 1
        while j < len(items) and inside(items[j], f.x0, f.x1) and f.top - 1 < items[j].y < f.bot + 1: j += 1
        a = k
        while a and inside(items[a - 1], f.x0, f.x1) and f.top - 1 < items[a - 1].y < f.bot + 1: a -= 1
        body = items[a:k] + items[k + 1:j]
        rows = display_rows(body)
        tex = compose(rows[0]) if len(rows) == 1 else r'\begin{gathered}' + r' \\ '.join(map(compose, rows)) + r'\end{gathered}'
        c = composite([f] + body, r'\boxed{\displaystyle ' + tex + '}', base_of(rows[0])[0], BODY_PT)
        c.ids = [n for i in body for n in i.ids]
        items[a:j] = [c]
        return boxed(items)
    return items


def prepare(items):
    items = boxed(items)
    return matrices(accents(joined(braces(rules(pieces(items))))))


def display_rows(items):
    """Top-level lines of a display: [(items, alignment x or None)]."""
    items = prepare(items)
    ys = baselines(items)
    rows = split_rows(items, ys) if len(ys) > 1 else [items]
    return [r for r in rows if r]


def compose(items):
    """TeX for one horizontal list, or for stacked rows inside a larger object."""
    if not items: return ''
    items = prepare(items)
    ys = baselines(items)
    if len(ys) > 1:
        text, n = grid(items, ys)
        if max((i.size for i in items if i.cls not in ('ex', 'rule')), default=11) < 9 and not any(delimiter(i) for i in items):
            return r'\substack{' + ' \\\\ '.join(compose(r) for r in split_rows(items, ys)) + '}'
        return r'\begin{matrix} ' + text + r' \end{matrix}'
    return hlist(items)


def is_word(i): return i.cls in ('rm', 'it', 'bf', 'bi', 'tt', 'sf', 'sc') and i.name.isalpha() and i.name not in ROMAN and i.kind == 'g'


def fences(items):
    """Pair extensible delimiters of equal height."""
    stack = []
    for i in items:
        if i.name != 'delim': continue
        mate = next((q for q in reversed(stack) if abs(q.top - i.top) < .6 and abs(q.bot - i.bot) < .6 and q.tex not in CLOSERS), None)
        if i.tex in OPENERS or not mate: stack.append(i)
        else:
            del stack[stack.index(mate):]
            if i.bot - i.top > 26 or i.tex not in (r'\vert', r'\Vert'): mate.tag['side'], i.tag['side'] = r'\left', r'\right'


ARROWS = {r'\to': r'\xrightarrow', r'\longrightarrow': r'\xrightarrow', r'\leftarrow': r'\xleftarrow', r'\longleftarrow': r'\xleftarrow'}


def hlist(items):
    fences(items)
    y0, size = base_of(items)
    axis = y0 - .25 * size
    def is_base(i):
        if i.cls == 'ex' or i.tag.get('free'): return abs((i.top + i.bot) / 2 - axis) < max(3.4, .12 * (i.bot - i.top))
        return abs(i.y - y0) < (.7 if i.tex == r'\cong' else .45) and i.size > size - .6
    if not any(map(is_base, items)): raise Unparsed('no base symbol')
    atoms = []                    # [tex, x0, x1, kind, item]
    k = 0
    pending = []
    def words(k):
        """A run of upright letters: operator name or text."""
        j = k
        while j + 1 < len(items) and is_word(items[j + 1]) and items[j + 1].cls == items[k].cls and is_base(items[j + 1]) and items[j + 1].x0 - items[j].x1 < .9: j += 1
        return j + 1
    while k < len(items):
        i = items[k]
        if not is_base(i):
            pending.append(i)
            k += 1
            continue
        j = k + 1
        if i.name == 'hbrace': raise Unparsed('horizontal brace')
        if is_word(i):
            j = words(k)
            word = ''.join(q.name for q in items[k:j])
            if word == 'lim' and i.cls == 'rm' and j + 2 < len(items) and items[j].x0 - items[j - 1].x1 < 2.8 and ''.join(q.name for q in items[j:j + 3]) in ('inf', 'sup'):
                word += ''.join(q.name for q in items[j:j + 3])
                j += 3
            if i.cls == 'rm' and (word in NAMES or word in ('liminf', 'limsup')): atom = ['\\' + word, 'op']
            elif i.cls == 'rm' and len(word) == 1: atom = [r'\mathrm{' + word + '}', 'ord']
            elif i.cls == 'bf': atom = [r'\mathbf{' + word + '}', 'ord']
            elif i.cls == 'tt': atom = [r'\mathtt{' + word + '}', 'ord']
            elif i.cls == 'it': atom = [r'\mathit{' + word + '}', 'word']
            elif i.cls == 'sf': atom = [r'\mathsf{' + word + '}', 'ord']
            else: atom = [r'\operatorname{' + word + '}', 'word']
        else:
            t = symbol(i)
            if i.cls == 'bf' and i.name.isdigit(): t = r'\mathbf{' + t + '}'
            if i.cls == 'it' and not i.name.isalnum(): t = r'\text{\textit{' + t + '}}' if t in '.,;:' else t
            atom = [t, 'op' if i.cls == 'ex' and i.name in OPS else 'arrow' if t in ARROWS else 'rel' if t in ('=', r'\sim', r'\simeq', r'\equiv', r'\le') else 'sym']
        run = items[k:j]
        x0, x1 = min(map(left, run)), max(map(right, run))
        centre = (run[0].x0 + run[-1].x1) / 2
        # An upper limit precedes its operator in paint order.
        upper = []
        if pending:
            best = None
            for cut in range(len(pending)):
                g = pending[cut:]
                gx = (min(q.x0 for q in g) + max(q.x1 for q in g)) / 2
                off = abs(gx - centre)
                if (atom[1] in ('op', 'word', 'arrow') or atom[1] == 'rel' and max(q.y for q in g) < y0 - 6.5) and all(q.y < y0 for q in g if q.cls != 'ex') and off < (5.5 if atom[1] == 'arrow' else 4) and (atom[1] != 'arrow' or g[0].x0 > x0 - 1) and (atoms or cut == 0) and (cut == 0 or g[0].x0 > pending[cut - 1].x1 - .2):
                    if best is None or off < best - .3: best, upper = off, g
            attach(atoms, pending[:len(pending) - len(upper)], y0)
        pending = []
        k = j
        lower = []
        if atom[1] in ('op', 'word', 'arrow'):
            q = k
            while q < len(items) and not is_base(items[q]) and items[q].y > y0 + 2 and (q > k or items[q].x0 < x1 + 14): q += 1
            g = items[k:q]
            if g:
                gx = (min(v.x0 for v in g) + max(v.x1 for v in g)) / 2
                if (abs(gx - centre) < (5.5 if atom[1] == 'arrow' else 4) or min(v.x0 for v in g) < centre - 2) and g[0].x0 < run[-1].x1 - 1.2:
                    lower = g
                    k = q
        tex = atom[0]
        if upper and atom[1] == 'rel':
            tex = r'\overset{' + compose(upper) + '}{' + tex + '}'
        elif (upper or lower) and atom[1] == 'arrow':
            tex = ARROWS[atom[0]] + ('[' + compose(lower) + ']' if lower else '') + '{' + (compose(upper) if upper else '') + '}'
        elif upper or lower:
            if atom[1] == 'word': tex = tex.replace(r'\operatorname{', r'\operatorname*{')
            else: tex += r'\limits'
            under = lower and next((q for q in lower if q.name in ('arrowleft', 'arrowright', 'minus') and q.size > 9 or q.tag.get('arrow')), None)
            if under and atom[0] == r'\lim':
                rest = [q for q in lower if q.size < 9]
                bar = [q for q in lower if q.size > 9]
                tex = (r'\varprojlim' if bar[0].name == 'arrowleft' or 'left' in (bar[0].tex or '') else r'\varinjlim')
                lower = rest
                if rest: tex += r'\limits' if min(q.x0 for q in rest) < x1 - 2 else ''
            if lower: tex += '_{' + compose(lower) + '}'
            if upper: tex += '^{' + compose(upper) + '}'
        elif atom[1] == 'op' and 'integral' not in i.name and (i.cls == 'ex' or tex[1:] in LIMIT_NAMES) and k < len(items) and not is_base(items[k]): tex += r'\nolimits'
        reach = run + upper + lower
        atoms.append([tex, min(x0, min(q.x0 for q in reach)), max(x1, max(q.x1 for q in reach)), atom[1], run])
    if pending: attach(atoms, pending, y0)
    return assemble(atoms, size)


def attach(atoms, run, y0):
    """Superscript is painted before subscript."""
    if not run: return
    cut = len(run)
    y1, s1 = base_of(run)
    if y1 < y0:
        reach = run[0].x1
        for n in range(1, len(run)):
            if run[n].y > y0 + .4 and run[n].x0 < reach - .5 or run[n].y > y0 + .8 and run[n].x0 <= run[0].x0 + 1:
                cut = n
                break
            reach = max(reach, run[n].x1)
        else:
            low = [n for n in range(1, len(run)) if run[n].y > y0 + .8 and run[n].size > s1 - .6]
            if low: cut = low[0]
        sup, sub = run[:cut], run[cut:]
    else: sup, sub = [], run
    if not atoms: atoms.append(['{}', run[0].x0, run[0].x0, 'sym', []])
    a = atoms[-1]
    for part, mark in ((sub, '_'), (sup, '^')):
        if not part: continue
        if mark == '^' and all(p.name == 'prime' for p in part): a[0] += "'" * len(part)
        else:
            t = compose(part)
            a[0] += mark + ('{' + t + '}')
    a[2] = max(a[2], max(i.x1 for i in run))


def restyle(tex, display):
    """Resolve operator size marks against the TeX style at each position."""
    if '\u27e6' not in tex: return tex
    out, stack, style, k = [], [], 'D' if display else 'T', 0
    pending = None
    while k < len(tex):
        c = tex[k]
        if c == '\u27e6':
            want = tex[k + 1]
            stack.append(('mark', style, want != style and style in 'DT'))
            if stack[-1][2]: out.append(r'\mathop{' + (r'\displaystyle ' if want == 'D' else r'\textstyle ')); style = want
            k += 2
            continue
        if c == '\u27e7':
            _, style, open_ = stack.pop()
            if open_: out.append('}')
            elif k + 1 < len(tex) and tex[k + 1].isalpha() and re.search(r'\\[A-Za-z]+$', ''.join(out[-2:])): out.append(' ')
            k += 1
            continue
        if c == '\\':
            j = k + 1
            while j < len(tex) and tex[j].isalpha(): j += 1
            word = tex[k:max(j, k + 2)]
            if word == r'\begin' and tex.startswith(('{cases}', '{pmatrix}', '{matrix}', '{bmatrix}', '{vmatrix}', '{Bmatrix}', '{Vmatrix}', '{smallmatrix}', '{gathered}'), j): stack.append(('env', style, 0)); style = 'D' if tex.startswith('{gathered}', j) else 'T'; e = tex.index('}', j) + 1; out.append(tex[k:e]); k = e; continue
            if word == r'\end': _, style, _ = stack.pop(); e = tex.index('}', j) + 1; out.append(tex[k:e]); k = e; continue
            if word in (r'\dfrac', r'\tfrac', r'\frac', r'\dbinom', r'\tbinom', r'\binom'): pending = ['T' if word[1] == 'd' else 'S'] * 2
            elif word == r'\displaystyle': style = 'D'
            elif word == r'\substack': pending = ['S']
            out.append(word); k += len(word)
            continue
        if c in '_^' and k + 1 < len(tex) and tex[k + 1] == '{': pending = ['S']
        elif c == '{':
            stack.append(('brace', style, 0))
            if pending: style = pending.pop(0)
        elif c == '}':
            _, style, _ = stack.pop()
        out.append(c)
        k += 1
    return ''.join(out)


def assemble(atoms, size):
    for a in atoms:
        if a[3] == 'op' and a[4] and a[4][0].cls == 'ex' and 'integral' not in a[4][0].name:
            a[0] = '\u27e6' + ('D' if a[4][0].name.endswith('display') else 'T') + a[0] + '\u27e7'
    out, prev = '', None
    em = size
    n = 0
    # Join spaced words into one text run.
    merged = []
    for a in atoms:
        plain = a[3] == 'word' and a[0].startswith((r'\operatorname{', r'\mathit{')) and a[0].endswith('}')
        a = a + [plain]
        merged.append(a)
    while n < len(merged):
        a = merged[n]
        gap = a[1] - prev[2] if prev else 0
        if a[5]:
            m = n
            text = a[0][a[0].index('{') + 1:-1]
            style = a[0][:a[0].index('{')]
            while m + 1 < len(merged) and merged[m + 1][5] and merged[m + 1][0].startswith(style) and merged[m + 1][1] - merged[m][2] < .8 * em:
                m += 1
                text += ' ' + merged[m][0][merged[m][0].index('{') + 1:-1]
            nxt = merged[m + 1] if m + 1 < len(merged) else None
            after = nxt[1] - merged[m][2] if nxt else 0
            # An operator name is followed by at most a thin space.
            operator = m == n and style != r'\mathit' and nxt and after < .24 * em and nxt[0][:1] not in ',.;:' and gap < .5 * em
            spaced = not operator and (m > n or gap > .24 * em or after > .24 * em)
            if spaced or style == r'\mathit':
                t = (' ' if .2 * em < gap else '') + text + (' ' if .2 * em < after else '')
                tex = (r'\text{\textit{' + t + '}}') if style == r'\mathit' else r'\text{' + t + '}'
                if gap > .8 * em: out += r'\quad ' if gap < 1.7 * em else r'\qquad '
                out += tex
                prev = merged[m]
                n = m + 1
                continue
        if prev and gap > .75 * em: out += r'\quad ' if gap < 1.75 * em else r'\qquad '
        t = a[0]
        if t == '|' and prev is not None:
            nxt = merged[n + 1] if n + 1 < len(merged) else None
            if nxt and gap > .2 * em and nxt[1] - a[2] > .2 * em: t = r'\mid'
        if prev and (prev[0][-1:] == ',' and .32 * em < gap <= .75 * em or .6 * em < gap <= .75 * em): out += r'\ '
        if out and out[-1].isalpha() and t[:1].isalpha() and trailing_command(out): out += ' '
        out += t
        prev = a
        n += 1
    return out


def trailing_command(s):
    k = len(s)
    while k and s[k - 1].isalpha(): k -= 1
    return k > 0 and s[k - 1] == '\\'
