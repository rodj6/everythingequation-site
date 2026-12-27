"""Turn a page of ordered glyphs into text lines, displays, tables and figures."""
import re
from collections import Counter
from extract import Item
import mathparse as M

TEXT = ('rm', 'it', 'bf', 'bi', 'sc', 'tt', 'sf')
MATH = ('mi', 'mb', 'sy', 'ex', 'bb', 'fr', 'rs', 'rule')
# Operator names that occur as upright words directly before an argument.
OPERATORS = set('diag Hom End Aut coker rank rk im tr Tr Gal Spec Sym Stab Cent gen Fix span supp sgn lcm ord vol Var Cov Ent Pic Nm Trd Nrd Ext Tor GL SL SO SU PSL PGL Sp Ker Ann Ind Res Frob Cl Disc disc lab depth val length card cost Cost per Per col row Row Col rad Rad soc Soc conv law Law med round clip pr id Id Norm Maj maj wt dist Dist Lip Isom Out Inn Orb orb Rep Irr Coker Im Bern Unif Poisson Binomial Bin Beta Gamma Exp Pr adj cof tf cap'.split())
SUFFIX = {'th', 'st', 'nd', 'rd', 's', 'fold'}


TAG = re.compile(r'\((?:[A-Z]\.)?\d+(?:\.\d+)?[a-z]?\)|\((?:[A-Z]\.)\d+\)$')
LABEL = re.compile(r'\((?:[A-Z]\d*\*?|\*+)\)')



RELATED = {'=', '+', 'minus', 'lessequal', 'greaterequal', 'less', 'greater', '<', '>', 'arrowright', 'element', 'equivalence', 'similarequal', 'approxequal', 'multiply', 'propersubset', 'reflexsubset', 'mapsto', 'periodcentered', 'circlemultiply', 'circleplus'}


def take_tags(items, right_edge):
    """Printed equation numbers at the right margin."""
    out, tags, k = [], [], 0
    while k < len(items):
        if items[k].name == '(' and items[k].cls == 'rm' and items[k].size > 8.6:
            j = k + 1
            while j < len(items) and (items[j].cls in ('rm', 'mi') or items[j].name == 'asteriskmath') and items[j].size > 8.6 and abs(items[j].y - items[k].y) < .2 and items[j].x0 - items[j - 1].x1 < .7 and items[j - 1].name != ')': j += 1
            word = ''.join({'period': '.', 'asteriskmath': '*'}.get(i.name, i.name) for i in items[k:j])
            if (TAG.fullmatch(word) or LABEL.fullmatch(word)) and abs(items[j - 1].x1 - right_edge) < 2.5 and (k == 0 or items[k].x0 - max(i.x1 for i in items if i is not items[k] and abs(i.y - items[k].y) < 9 and i.x1 < items[k].x0 + .1 or i is items[k - 1]) > 8 or items[k - 1].x0 > items[k].x0):
                tags.append((word, items[k].y, items[k:j]))
                k = j
                continue
        out.append(items[k])
        k += 1
    return out, tags


def width(items): return min(i.x0 for i in items), max(i.x1 for i in items)


def furniture(items, rect):
    """Running head and page number."""
    keep, gone = [], []
    foot = max((i.y for i in items if i.kind == 'g'), default=0)
    for i in items:
        head = i.y < 62 and i.cls in ('sc', 'rm', 'it', 'sf') or i.kind == 'r' and i.y < 62
        tail = i.kind == 'g' and abs(i.y - foot) < .3 and foot > rect.height - 75
        (gone if head or tail else keep).append(i)
    tail = ''.join(i.name for i in gone if abs(i.y - foot) < .3)
    if tail and not re.fullmatch(r'\d+|[ivxlc]+', tail):
        return [i for i in items if i not in gone or abs(i.y - foot) < .3 and not i.y < 62], [i for i in gone if i.y < 62]
    return keep, gone


def table_regions(items):
    """Regions bounded by at least two aligned horizontal rules, or a boxed array."""
    rules = [i for i in items if i.kind == 'r' and i.x1 - i.x0 > 90]
    groups = []
    for r in sorted(rules, key=lambda r: r.y):
        for g in groups:
            if abs(g[0].x0 - r.x0) < 1.5 and abs(g[0].x1 - r.x1) < 1.5:
                g.append(r)
                break
        else: groups.append([r])
    out = []
    for g in groups:
        heavy = [n for n, r in enumerate(g) if r.bot - r.top > .7]
        if len(heavy) >= 4 and len(heavy) % 2 == 0 and heavy[0] == 0 and heavy[-1] == len(g) - 1 and all(b == a + 1 for a, b in zip(heavy[1::2], heavy[2::2])):
            # Separate tables of one width on the same page.
            for a, b in zip(heavy[::2], heavy[1::2]): out.append([g[a].x0 - 3, g[a].y - 2, g[a].x1 + 3, g[b].y + 2])
            continue
        if len(g) >= 2: out.append([g[0].x0 - 3, g[0].y - 2, g[0].x1 + 3, g[-1].y + 2]); continue
        # One rule below a header row. A fraction bar has no aligned columns.
        r = g[0]
        near = [i for i in items if i.kind == 'g' and i.name != 'radical' and r.x0 - 2 <= i.x0 and i.x1 <= r.x1 + 2]
        def row_at(ys):
            line = sorted((i for i in near if i.y in ys), key=lambda i: i.x0)
            return line, [b.x0 for a, b in zip(line, line[1:]) if b.x0 - a.x1 > 8]
        above = sorted({i.y for i in near if 2 < r.y - i.y < 14 and i.size > 8.6})
        below = sorted({i.y for i in near if 5 < i.y - r.y < 420 and i.size > 8.6})
        if above and below and row_at(above)[1] and row_at(below[:1])[1]:
            def crossed(y):
                # A line of prose runs on past the end of the rule.
                line = sorted((i for i in items if i.kind == 'g' and abs(i.y - y) < .6), key=lambda i: i.x0)
                inside = [r.x0 - 2 <= i.x0 and i.x1 <= r.x1 + 2 for i in line]
                return any(p != q and b.x0 - a.x1 < 6.5 for a, b, p, q in zip(line, line[1:], inside, inside[1:]))
            if crossed(below[0]): continue
            # An equals sign or another bar level with the rule makes it a fraction.
            if any(0 < r.x0 - i.x1 < 10 and (i.name == '=' and 0 < i.y - r.y < 5 or i.kind == 'r' and abs(i.y - r.y) < .4) for i in items): continue
            end = below[0]
            for y in below:
                if crossed(y): break
                if y - end < 21 and (y == end or row_at([y])[0]): end = y
                elif y - end >= 21: break
            out.append([r.x0 - 3, above[0] - 9, r.x1 + 3, end + 4])
    return out


def figure_regions(drawings, items):
    """Clusters of drawn paths that are not table or fraction rules."""
    boxes = [list(d['rect']) for d in drawings if d['rect'].width < 520]
    out = []
    for b in sorted(boxes, key=lambda b: b[1]):
        for o in out:
            if b[1] < o[3] + 26 and b[3] > o[1] - 26:
                o[0], o[1], o[2], o[3] = min(o[0], b[0]), min(o[1], b[1]), max(o[2], b[2]), max(o[3], b[3])
                break
        else: out.append(list(b))
    return out


def words_at(items):
    """Letters set in a text font as part of a word of at least two letters, excluding operator names."""
    n, k = 0, 0
    while k < len(items):
        j = k
        while j < len(items) and M.is_word(items[j]) and (j == k or items[j].x0 - items[j - 1].x1 < .9): j += 1
        if j - k >= 2 and ''.join(i.name for i in items[k:j]) not in M.NAMES: n += sum(len(i.name) for i in items[k:j])
        k = max(j, k + 1)
    return n


def page_margin(items):
    """Left edge shared by most text lines on this page."""
    firsts = {}
    for i in items:
        if i.kind == 'g' and i.cls in TEXT and i.size > 8.6:
            y = round(i.y, 1)
            if y not in firsts or i.x0 < firsts[y]: firsts[y] = i.x0
    votes = Counter(round(x) for x in firsts.values())
    if not votes: return None
    x, _ = max(votes.items(), key=lambda v: (v[1] + votes.get(v[0] - 1, 0) * .5 + votes.get(v[0] + 1, 0) * .5, -v[0]))
    near = sorted(v for v in firsts.values() if abs(v - x) < 1.3)
    return near[len(near) // 2]


def qed_boxes(drawings, items):
    """Proof marks can be drawn as an outlined square."""
    keep, marks = [], []
    for d in drawings:
        r = d['rect']
        (marks if 4 < r.width < 9 and abs(r.width - r.height) < 1.5 else keep).append(d)
    out = []
    for d in marks:
        r = d['rect']
        out.append(Item(-1, 'g', 'am', 'square', 10.91, r.x0, r.x1, r.y1, r.y0, r.y1, items[0].page if items else 0))
    return keep, out


def numbered(row):
    """Does a line end with an equation number set apart from its text?"""
    line = sorted((i for i in row if i.kind == 'g'), key=lambda i: i.x0)
    word = ''
    while line and len(word) < 9:
        word = {'period': '.'}.get(line[-1].name, line[-1].name) + word
        last = line.pop()
        if last.name == '(': return bool((TAG.fullmatch(word) or LABEL.fullmatch(word)) and line and last.x0 - line[-1].x1 > 11)
    return False


def segment(items, drawings, rect, margin, extra=()):
    """Ordered list of (kind, items) with kind text, display, table or figure."""
    items, gone = furniture(items, rect)
    # The coloured rule below a chapter title is decoration.
    titles = [i.y for i in items if i.kind == 'g' and i.cls == 'bf' and i.size > (15 if rect.height > 0 and not any(t.name == 'Edition' and t.y < 100 or t.name == 'E' and t.size > 14 and t.y < 90 and t.x0 < 70 for t in items) else 14)]
    line = [i for i in items if i.kind == 'r' and i.x1 - i.x0 > 380 and (any(0 < i.y - y < 40 for y in titles) or i.y > 660 and any(t.kind == 'g' and t.size > 20 for t in items))]
    items = [i for i in items if i not in line]
    gone += line
    regions = [(r[4] if len(r) > 4 else 'table', list(r[:4])) for r in extra] + [('table', r) for r in table_regions(items) if not any(r[0] < e[2] and r[2] > e[0] and r[1] < e[3] and r[3] > e[1] for e in extra)]
    for f in figure_regions(drawings, items):
        if any(f[0] < e[2] and f[2] > e[0] and f[1] < e[3] and f[3] > e[1] for e in extra): continue
        if f[2] - f[0] < 1 and f[3] - f[1] < 400:
            band = [i for i in items if f[1] - 1 < (i.top + i.bot) / 2 < f[3] + 1]
            if band:
                x0, x1 = width(band)
                same = next((r for k, r in regions if k == 'table' and f[1] < r[3] and f[3] > r[1] and r[0] - 3 < f[0] < r[2] + 3), None)
                if same:
                    same[:] = [min(same[0], x0 - 2), min(same[1], f[1] - 1), max(same[2], x1 + 2), max(same[3], f[3] + 1)]
                    continue
                regions.append(('table', [x0 - 2, f[1] - 1, x1 + 2, f[3] + 1]))
                continue
        hit = next((r for k, r in regions if k == 'table' and f[1] < r[3] + 2 and f[3] > r[1] - 2), None)
        if hit: hit[1], hit[3] = min(hit[1], f[1]), max(hit[3], f[3])
        else: regions.append(('figure', f))
    owner = {}
    for n, (kind, r) in enumerate(regions):
        pad = 14 if kind == 'figure' else 0
        for i in items:
            if i.id in owner: continue
            c = (i.top + i.bot) / 2
            if r[1] - pad <= c <= r[3] + pad and (kind == 'figure' or r[0] <= M.mid(i) <= r[2]): owner[i.id] = n
    free = [i for i in items if i.id not in owner]
    # Candidate baselines of full-size symbols.
    lines = {}
    for i in free:
        if i.kind == 'g' and i.cls != 'ex' and i.size > 8.6 and i.name != 'radical' and not (i.name in M.ACCENTS and i.cls != 'mi'): lines.setdefault(round(i.y, 1), []).append(i)
    keys = sorted(lines)
    for a, b in zip(keys, keys[1:]):
        if b - a < .35 and b in lines and a in lines:
            lines[b] = lines.pop(a) + lines[b]
    text = {}
    previous = None
    edge = None
    for y in sorted(lines):
        row = lines[y]
        x0 = min(i.x0 for i in row)
        letters = words_at(sorted(row, key=lambda i: i.x0))
        base = sum(len(i.name) if i.cls in TEXT else 1 for i in row)
        flush = abs(x0 - margin) < .45
        heading = any(i.cls == 'bf' and i.size > 11.5 for i in row)
        left_ok = x0 < margin + 64 and letters >= 2 and (letters > .28 * base or letters > 9)
        follows = previous is not None and y - previous < 17
        aligned = edge is not None and abs(x0 - edge) < .5 and y - previous < 14.5 and row[0].cls in TEXT and x0 < margin + 64
        bullet = min(row, key=lambda i: i.x0).name == '•'
        tagged = x0 > margin + 14 and numbered(row)
        if bullet or not tagged and (heading or left_ok or aligned or flush and (follows or letters >= 2 or row[0].cls in TEXT)): pass
        else: continue
        if bullet or heading or left_ok or aligned or flush and (follows or letters >= 2 or row[0].cls in TEXT):
            text[y] = row
            previous, edge = y, x0
    position = {i.id: n for n, i in enumerate(items)}
    spans = []
    for y, row in text.items():
        ns = [position[i.id] for i in row]
        spans.append([min(ns), max(ns), y])
    spans.sort()
    label = {}
    for lo, hi, y in spans:
        for n in range(lo, hi + 1):
            i = items[n]
            if i.id not in owner and abs((i.top + i.bot) / 2 - y + 2.7) < 26: label[n] = y
    # Leading and trailing scripts next to a line.
    for lo, hi, y in spans:
        n = hi + 1
        while n < len(items) and n not in label and items[n].id not in owner and (items[n].kind != 'r' or items[n - 1].name.startswith('radical') and n - 1 > hi) and items[n].size < 8.6 and -12 < items[n].y - y < 7 and items[n].x0 > items[n - 1].x0 - 12 and items[n].x0 > items[hi].x0: label[n] = y; n += 1
        while n < len(items) and items[n].kind == 'r' and n not in label and 0 < items[n].y - y < 5 and items[n].x0 >= items[hi].x0 - .3 and items[n].x1 <= items[hi].x1 + .3: label[n] = y; n += 1
        while n < len(items) and items[n].kind == 'g' and n not in label and items[n].name == 'square' and items[n].cls == 'am': label[n] = y; n += 1
        n = lo - 1
        while n >= 0 and n not in label and items[n].id not in owner and abs(items[n].y - y) < 11 and items[n].x0 < items[lo].x1 + 3 and (items[n].kind == 'r' or items[n].cls in ('ex', 'rm', 'mi', 'sy', 'bf') and (items[n].size < 10.2 or items[n].name.startswith('radical') or items[n].name in M.ACCENTS)): label[n] = y; n -= 1
    out = []
    def add(kind, key, i):
        if out and out[-1][0] == kind and out[-1][1] == key: out[-1][2].append(i)
        else: out.append([kind, key, [i]])
    for n, i in enumerate(items):
        if i.id in owner: add(regions[owner[i.id]][0], owner[i.id], i)
        elif n in label: add('text', label[n], i)
        else: add('display', None, i)
    # A figure or table is one block even when its paint order is interrupted.
    merged, seen = [], {}
    for kind, key, group in out:
        if kind in ('figure', 'table', 'text') and (kind, key) in seen: seen[kind, key][2].extend(group)
        else:
            merged.append([kind, key, group])
            if kind != 'display': seen[kind, key] = merged[-1]
    for n, (kind, r) in enumerate(regions):
        if (kind, n) in seen: seen[kind, n].append(r)
    return merged, gone


NOMINAL = (10.91, 9.96, 8.97, 11.96, 14.35, 17.22, 7.97)


def nominal(size):
    return min(NOMINAL, key=lambda n: abs(n - size))


def text_size(row):
    sizes = Counter(i.size for i in row if i.cls in ('rm', 'it', 'bf') and i.name.isalpha() and i.size > 8.6)
    return nominal(sizes.most_common(1)[0][0]) if sizes else M.BODY_PT


def runs(row, body=None, prose=False):
    """Split a text line into ('t', items) and ('m', items)."""
    row = list(row)
    n = len(row)
    sizes = Counter(i.size for i in row if i.cls in ('rm', 'it') and i.name.isalpha() and i.size > 8.6)
    body = body or text_size(row)
    size = sizes.most_common(1)[0][0] if sizes else body
    italic = sum(i.cls == 'it' for i in row if i.name.isalpha()) > sum(i.cls == 'rm' for i in row if i.name.isalpha() and i.size > 8.6)
    if prose: italic, body = False, size
    small = 0 if prose else .84 * size
    kind = []
    for at, i in enumerate(row):
        if i.cls in MATH or i.kind == 'r': kind.append('m')
        elif i.cls == 'am': kind.append('q' if i.name == 'square' and at == n - 1 and (n == 1 or i.x0 - row[at - 1].x1 > 3.2 or i.y - row[at - 1].y > 5) else 'm')
        elif i.size < small: kind.append('m')
        elif i.name == '•': kind.append('t')
        elif i.name in M.ROMAN and i.name not in '#%&§•_$': kind.append('m')
        elif i.href and not i.name.isalpha(): kind.append('t')
        elif i.cls == 'rm' and i.name in '=+': kind.append('m')
        elif i.cls == 'rm' and not i.name.isalpha() and (abs(size - body) > .02 and abs(i.size - body) < .006 or italic): kind.append('m')
        elif i.cls == 'rm' and i.name in M.ACCENTS: kind.append('m')
        elif i.cls == 'rm' and not i.name.isalpha(): kind.append('?')
        elif i.cls == 'rm' and italic and i.name.isalpha() and abs(i.size - body) < .006: kind.append('w')
        else: kind.append('t')
    def gap(a, b): return row[b].x0 - row[a].x1
    # A symbol that carries a script is mathematics.
    for k in range(n - 1):
        if kind[k] in '?t' and row[k + 1].kind == 'g' and row[k + 1].size < small and gap(k, k + 1) < 1 and abs(row[k + 1].y - row[k].y) > 1 and (not row[k].name.isalpha() or row[k].cls == 'bf' or row[k].name.isalpha() and (k == 0 or gap(k - 1, k) > .8)): kind[k] = 'm'
    # Upright letters touching mathematics are operator names.
    k = 0
    while k < n:
        if kind[k] in 'tw' and row[k].cls in ('rm', 'bf', 'sf') and row[k].name.isalpha():
            j = k
            while j + 1 < n and kind[j + 1] in 'tw' and row[j + 1].cls == row[k].cls and row[j + 1].name.isalpha() and gap(j, j + 1) < .9: j += 1
            word = ''.join(r.name for r in row[k:j + 1])
            before = k > 0 and kind[k - 1] == 'm' and gap(k - 1, k) < 2.35 and row[k - 1].name not in ('comma', 'period')
            after = j + 1 < n and (kind[j + 1] == 'm' or kind[j + 1] == '?' and row[j + 1].name in '([') and gap(j, j + 1) < 2.35
            known = word in M.NAMES and len(word) > 1 and (after or before or abs(row[k].size - body) < .006 and abs(size - body) > .02)
            near = k and kind[k - 1] == 'm' and gap(k - 1, k) < 3.5 or j + 1 < n and kind[j + 1] == 'm' and gap(j, j + 1) < 3.5
            exact = near and len(word) < 7 and abs(row[k].size - body) < .006 and abs(size - body) > .02 and row[k].cls == 'rm'
            if word not in SUFFIX and (known or exact or (before or after and len(word) < 7) and (j + 1 == n or row[j + 1].name not in ('-', '’', '–')) and not (k and row[k - 1].name == '-')):
                if word in OPERATORS and after or not (row[k].cls != 'bf' and after and not before and not known and not exact and kind[j + 1] == '?'):
                    for q in range(k, j + 1): kind[q] = 'm'
            k = j + 1
        else: k += 1
    # Names such as Hölder are words wherever they stand.
    k = 0
    while k < n:
        j = k
        while row[k].kind == 'g' and row[k].name.isalpha() and j + 1 < n and row[j + 1].kind == 'g' and row[j + 1].cls == row[k].cls and row[j + 1].name.isalpha() and gap(j, j + 1) < .9: j += 1
        if row[k].cls in TEXT and any(c.name.isalpha() and not c.name.isascii() and c.name not in M.ROMAN for c in row[k:j + 1]):
            for q in range(k, j + 1): kind[q] = 't'
        k = j + 1
    # Digits, brackets and signs join adjacent mathematics.
    changed = True
    while changed:
        changed = False
        for k in range(n):
            if kind[k] != '?': continue
            name = row[k].name
            nxt = k + 1 < n and kind[k + 1] == 'm' and gap(k, k + 1) < 3.25
            prv = k > 0 and kind[k - 1] == 'm' and gap(k - 1, k) < 3.25
            tight_n = k + 1 < n and kind[k + 1] == 'm' and gap(k, k + 1) < 2.2
            tight_p = k > 0 and kind[k - 1] == 'm' and gap(k - 1, k) < 2.2
            if name.isdigit() and (nxt or prv) or name in '([' and nxt or name in ')]' and prv or name == '!' and tight_p:
                kind[k] = 'm'; changed = True
            elif name == ':' and 0 < k < n - 1 and kind[k - 1] == 'm' and kind[k + 1] == 'm' and .8 < gap(k - 1, k) < 6 and abs(gap(k - 1, k) - gap(k, k + 1)) < 1.6:
                kind[k] = 'm'; changed = True
            elif name.isdigit() and k and kind[k - 1] == 'm' and row[k - 1].name in RELATED and gap(k - 1, k) < 6:
                kind[k] = 'm'; changed = True
            elif name in ',.:;' and tight_p and k + 1 < n and kind[k + 1] == 'm' and gap(k, k + 1) < .4:
                kind[k] = 'm'; changed = True
            elif name.isdigit() and k and row[k - 1].name.isdigit() and gap(k - 1, k) < .4 and kind[k - 1] == 'm':
                kind[k] = 'm'; changed = True
    for k in range(n):
        if kind[k] == 'w': kind[k] = 't'
    out = []
    for i, k in zip(row, kind):
        k = {'?': 't', 'q': 'q'}.get(k, k)
        if out and out[-1][0] == k and k != 'q': out[-1][1].append(i)
        elif out and k == 't' and i.name in ',.' and False: pass
        else: out.append((k, [i]))
    # An upright number inside a radical can look like a year in prose.
    # Keep the material beneath the entire vinculum in the math run.
    joined = []
    right = None
    for kind, run in out:
        if right is not None and run[0].x0 < right and kind != 'q':
            joined[-1][1].extend(run)
        else:
            joined.append((kind, run))
        right = max((i.x1 for i in joined[-1][1] if i.kind == 'r'), default=None) if M.BODY_PT == 9.96 and joined[-1][0] == 'm' else None
    return balance(joined)


def balance(parts):
    """Brackets opened in the prose stay in the prose."""
    out = []
    for kind, items in parts:
        if kind != 'm' or items[0].kind == 'r':
            out.append([kind, items])
            continue
        head, tail = [], []
        items = list(items)
        def depth(seq):
            stack, bad = [], []
            for n, i in enumerate(seq):
                if i.cls == 'rm' and i.name in '([': stack.append(n)
                elif i.cls == 'rm' and i.name in ')]':
                    if stack: stack.pop()
                    else: bad.append(n)
            return stack, bad
        while items:
            opened, closed = depth(items)
            if opened and opened[0] == 0 and len(opened) > 0 and items[0].name in '([' and 0 in opened: head.append(items.pop(0)); continue
            if closed and closed[-1] == len(items) - 1: tail.insert(0, items.pop()); continue
            if items[-1].cls in ('rm', 'it') and items[-1].name in ',.;:': tail.insert(0, items.pop()); continue
            break
        for k, seq in (('t', head), ('m', items), ('t', tail)):
            if seq:
                if out and out[-1][0] == k == 't': out[-1][1].extend(seq)
                else: out.append([k, seq])
    for part in out:
        # Prose punctuation, footnote numbers and years are not formulas on their own.
        if part[0] == 'm' and all(i.cls in ('rm', 'it') and (i.name in '-–—•’,.;:[]' or i.name in ' ') for i in part[1]): part[0] = 't'
    joined = []
    for k, seq in out:
        if joined and joined[-1][0] == k == 't': joined[-1][1].extend(seq)
        else: joined.append([k, seq])
    return joined
