"""Turn classified page blocks into a linear document of headings, paragraphs,
results, proofs, lists, displays, tables and figures.

Nodes inside a paragraph: {'s': text, 'f': font, 'h': link}, {'m': tex, 'h': link, 'k': key}.
Every item on a page is recorded in `used`, so omissions can be counted.
"""
import re
from collections import Counter, defaultdict
import layout as L, mathparse as M, retypeset as R

KINDS = ('Theorem', 'Proposition', 'Lemma', 'Corollary', 'Definition', 'Example', 'Remark', 'Conjecture', 'Problem', 'Question', 'Convention', 'Construction', 'Notation', 'Observation', 'Algorithm', 'Claim')
ITALIC = {'Theorem', 'Proposition', 'Lemma', 'Corollary', 'Conjecture', 'Claim'}
RESULT = re.compile(r'(' + '|'.join(KINDS) + r') ([A-Z]\.\d+|\d+\.\d+|[A-Z]\d+|\d+)\b')
LABEL = re.compile(r'(\d{1,2}\.|\([a-z]\)|\([ivx]+\)|\(\d{1,2}\)|\d{1,2}\)|[a-z]\)|[ivx]+\.|•|–|∗)')
DANGLING = {'=', '+', 'minus', 'plusminus', 'multiply', 'periodcentered', 'element', 'lessequal', 'greaterequal', 'less', 'greater', '<', '>', 'arrowright', 'mapsto', 'similar', 'equivalence', 'similarequal', 'approxequal', 'circlemultiply', 'circleplus', 'reflexsubset', 'propersubset', 'reflexsuperset', 'propersuperset', 'union', 'intersection', 'asteriskmath', 'arrowdblright', 'arrowdblleft', 'arrowdblboth', 'logicaland', 'logicalor', 'proportional', 'star', 'openbullet', 'backslash', 'slash'}


def text_of(nodes): return ''.join(n.get('s', '$' + n.get('m', '') + '$') for n in nodes)


class Page:
    def __init__(self, source, n, extra=()):
        items, drawings, rect = source.page(n)
        self.n, self.items = n, items
        body, self.gone = L.furniture(items, rect)
        self.margin = L.page_margin(body) or 0
        # A page filled by a list has its commonest left edge inside the text block.
        edge = {'reflective': (59.5, 68.0), 'sounding': (68.4, 68.4)}.get(source.name, (79.4, 79.4))[n % 2]
        if self.margin and abs(self.margin - edge) > .3: self.margin = edge
        drawings, marks = L.qed_boxes(drawings, items)
        self.drawings = drawings
        self.right = max([i.x1 for i in body if i.kind == 'g' and i.cls in L.TEXT] or [0])
        self.blocks, gone = L.segment(items, drawings, rect, self.margin, extra) if body else ([], self.gone)
        self.gone = gone
        for b in self.blocks:
            g = b[2]
            ys = [i.y for i in g if i.kind == 'g' and i.size > 7.5] or [i.y for i in g]
            b.append({'y': b[1] if b[0] == 'text' else min(ys), 'end': b[1] if b[0] == 'text' else max(ys),
                      'x0': min(i.x0 for i in g), 'x1': max(i.x1 for i in g), 'top': min(i.top for i in g)})
        self.blocks.sort(key=lambda b: b[-1]['y'])
        self.figures(drawings)

    def figures(self, drawings):
        """Everything between the first drawn mark and a figure caption is that figure."""
        def words(b): return ''.join(i.name for i in b[2] if i.cls in L.TEXT)
        for cap in [b for b in self.blocks if b[0] == 'text' and re.match(r'Figure([A-Z]\.\d+|\d+(\.\d+)?):', words(b))]:
            k = self.blocks.index(cap)
            floor = 0
            for b in self.blocks[:k]:
                if b[0] != 'text': continue
                w = [i for i in b[2] if i.cls in L.TEXT and i.name.isalpha()]
                x = b[-1]['x0'] - self.margin
                if re.match(r'(Figure|Table)[A-Z\d.]+:', words(b)) or (-3 < x < 20 and len(''.join(i.name for i in w)) > 24 and L.text_size(b[2]) > 10.5) or any(i.cls == 'bf' and i.size > 11.4 for i in b[2]) or -1.5 < x < 1.5 and len(w) > 2 and L.text_size(b[2]) > 10.5: floor = b[-1]['y'] + 3
            y = cap[-1]['y']
            marks = [(d['rect'].y0, d['rect'].y1, d['rect'].x0, d['rect'].x1) for d in drawings if floor - 2 <= d['rect'].y0 and d['rect'].y1 < y]
            # A fraction bar in a display above the drawing is not part of the drawing.
            bars = {i.id for b in self.blocks if marks and b[0] == 'display' for i in b[2]}
            marks += [(i.top, i.bot, i.x0, i.x1) for i in self.items if i.id not in bars and i.kind == 'r' and floor < i.y < y - 8 and i.x1 - i.x0 > 8]
            top = max(floor, min(m[0] for m in marks) - 24) if marks else floor
            held = [b for b in self.blocks[:k] if b[-1]['y'] > top]
            if not held: continue
            items = [i for b in held for i in b[2]]
            boxes = [(i.x0, i.top, i.x1, i.bot) for i in items] + [(m[2], m[0], m[3], m[1]) for m in marks]
            region = [min(b[0] for b in boxes) - 3, min(b[1] for b in boxes) - 3, max(b[2] for b in boxes) + 3, max(b[3] for b in boxes) + 3]
            ys = [i.y for i in items]
            new = ['figure', None, items, region, {'y': min(ys), 'end': max(ys), 'x0': region[0], 'x1': region[2], 'top': region[1]}]
            self.blocks = [b for b in self.blocks if b not in held]
            self.blocks.insert(self.blocks.index(cap), new)


class Assembler:
    def __init__(self, source, about, indent, book=False, overrides=None):
        self.source, self.about, self.indent, self.book = source, about, indent, book
        M.BODY_PT, M.SCRIPT_PT = (9.96, 6.97) if source.name == "sounding" else (10.91, 7.97)
        R.DOCUMENT_PT = 10 if source.name == 'sounding' else 11
        self.formulas, self.notes, self.used = [], [], {}
        self.overrides = overrides or {}
        self.dests = defaultdict(list)
        for name, (page, x, y) in about['destinations'].items(): self.dests[page].append((y, x, name))
        for v in self.dests.values(): v.sort()

    titled = False
    opening = False          # front matter and part pages
    leaf = None              # page of the last line of prose
    prose = False            # bibliographies set roman and italic words side by side
    cell = None              # text size inside a table

    # ---- mathematics

    def math(self, items, style, page):
        key = f'{page.n}:{round(min(i.x0 for i in items))},{round(min(i.y for i in items if i.kind == "g") if any(i.kind == "g" for i in items) else items[0].y)}'
        original = {i.id: i for i in page.items}
        # A line made entirely of mathematics may have no neighbouring
        # text from which to infer the printed body size (e.g. the D4 index).
        style = self.overrides.get(key, {}).get('style', style)
        signature = R.signature([original[n] for i in items for n in i.ids])
        entry = dict(key=key, page=page.n, style=style, signature=signature, box=[round(v) for v in M.box(items)])
        if key in self.overrides and 'tex' in self.overrides[key]: tex = self.overrides[key]['tex']; entry['override'] = True
        else:
            try: tex = M.restyle(M.compose(items), style > 0)
            except Exception as e:
                tex = None
                entry['error'] = repr(e)[:90]
            # Fractions of a table printed larger than the text.
            if tex and style == -14.35: tex = re.sub(r'\^\{\\dfrac(\{\d+\}\{\d+\})\}', r'\\tfrac\1', tex).replace('\\dfrac', '\\tfrac')
        entry['tex'] = tex
        self.formulas.append(entry)
        return tex if tex is not None else r'\text{[unread]}', key

    def display(self, group, page):
        """Rows of a display with equation numbers, split at numbered rows."""
        square = [i for n, i in enumerate(group) if i.cls == 'am' and i.name == 'square' and i.x1 > page.right - 16 and (n + 1 == len(group) or group[n + 1].y > i.y + 3)]
        group = [i for i in group if i not in square]
        rows, tags = L.take_tags(group, page.right)
        if not rows: return [], bool(square)
        try: rows = M.display_rows(rows)
        except M.Unparsed as e:
            self.note(page, min(i.y for i in rows), 'display not read: ' + str(e))
            rows = [rows]
        def size(r):
            v = [round(i.size, 2) for i in r if i.cls not in ('ex', 'rule') and i.name not in M.ACCENTS]
            return L.nominal(Counter(x for x in v if x > .84 * max(v)).most_common(1)[0][0]) if v else M.BODY_PT
        marks = self.columns(rows)
        built = []
        for r, cuts in zip(rows, marks):
            tex, key = self.math(r, size(r), page)
            y = M.base_of([i for i in r if i.cls != 'ex'] or r)[0]
            aligned = None
            if cuts and len(rows) > 1 and not self.overrides.get(key) and tex != r'\text{[unread]}':
                try: aligned = self.aligned(r, cuts)
                except Exception: aligned = None
                if aligned:
                    flat = re.sub(r'^&\\(quad|qquad) |^&\{\}', '', aligned).replace(' & ', ' ')
                    self.formulas.append(dict(self.formulas[-1], tex=flat, aligned=True))
            built.append(dict(tex=tex, key=key, y=y, aligned=aligned, x0=min(i.x0 for i in r), x1=max(i.x1 for i in r)))
        groups = []
        if len(tags) <= 1: groups = [(built, tags[0] if tags else None)]
        else:
            rest = list(built)
            for t in sorted(tags, key=lambda t: t[1]):
                near = [b for b in rest if b['y'] <= t[1] + 2.5]
                if not near and rest: near = rest[:1]
                rest = [b for b in rest if b not in near]
                groups.append((near, t))
            if rest: groups[-1][0].extend(rest)
        out = []
        for part, tag in groups:
            if not part: continue
            if len(part) == 1: tex = part[0]['tex']
            elif all(b['aligned'] for b in part): tex = r'\begin{aligned} ' + r' \\ '.join(b['aligned'] for b in part) + r' \end{aligned}'
            else: tex = r'\begin{gathered} ' + r' \\ '.join(b['tex'] for b in part) + r' \end{gathered}'
            out.append(dict(type='eq', tex=tex, tag=tag[0][1:-1] if tag else None, page=page.n, y=part[0]['y'], keys=[b['key'] for b in part]))
        return out, bool(square)

    RELATIONS = {'=', 'lessequal', 'greaterequal', 'less', 'greater', '<', '>', 'similar', 'equivalence', 'approxequal', 'element', 'arrowright', 'reflexsubset', 'propersubset', r'\cong', r'\longrightarrow', r'\longmapsto', r'\mapsto', r'\Longrightarrow', r'\Longleftrightarrow', 'similarequal', 'arrowdblright', 'arrowdblboth', 'greatermuch', 'lessmuch', 'proportional', r'\neq'}

    def columns(self, rows):
        """Printed x positions of relations shared by every row."""
        if len(rows) < 2: return [None] * len(rows)
        spots = []
        for r in rows:
            y, s = M.base_of(r)
            spots.append([(i.x0, i) for i in r if (i.name in self.RELATIONS or i.tex in self.RELATIONS) and abs(i.y - y) < .8 and i.size > s - .6])
        shared = [x for x, _ in spots[0] if all(any(abs(x - v) < .6 for v, _ in s) for s in spots[1:])] if spots[0] else []
        if shared: return [[next(i for v, i in s if abs(v - x) < .6) for x in shared] for s in spots]
        # Continuation rows start at the relation or just after it.
        first = [x for x, _ in spots[0]]
        for x in first:
            ok = []
            for r, s in zip(rows, spots):
                hit = next((i for v, i in s if abs(v - x) < .6), None)
                start = min(r, key=lambda i: i.x0)
                if hit: ok.append([hit])
                elif -1 < start.x0 - x < 45: ok.append([('start', start.x0 - x)])
                else: break
            if len(ok) == len(rows): return ok
        return [None] * len(rows)

    def aligned(self, row, cuts):
        if isinstance(cuts[0], tuple):
            return '&' + (r'\qquad ' if cuts[0][1] > 14 else r'\quad ' if cuts[0][1] > 5 else '{}') + M.restyle(M.compose(row), True)
        where = [next(k for k, i in enumerate(row) if i is c) for c in cuts]
        parts, start = [], 0
        for n, k in enumerate(where):
            left = row[start:k]
            if n:                       # the widest gap separates two aligned columns
                gaps = [(M.left(b) - M.right(a), j) for j, (a, b) in enumerate(zip(row[start:k], row[start + 1:k]), start + 1)]
                if not gaps or max(gaps)[0] < 7: continue
                cut = max(gaps)[1]
                parts += [row[start:cut], row[cut:k]]
            else: parts.append(left)
            start = k
        parts.append(row[start:])
        return ' & '.join(M.restyle(M.compose(p), True) if p else '' for p in parts)

    # ---- prose

    def inline(self, row, page):
        """Nodes for one printed line."""
        nodes, reach = [], None
        body = self.cell or L.text_size(row)
        style = -body
        square = False
        # The title of a result is upright although its statement is italic.
        found = RESULT.match(self.words(row))
        begin = size = 0
        while found and not self.titled and size < len(found[0].replace(' ', '')): size += len(row[begin].name); begin += 1
        cut = next((n for n, i in enumerate(row) if n >= begin and i.cls == 'bf' and i.name.startswith('.') and n and not row[n - 1].name.isdigit() or n >= begin and i.cls == 'bf' and i.name == '.' and n + 1 < len(row) and row[n + 1].cls != 'bf' or n >= max(begin, 1) and row[0].cls == 'it' and i.name.startswith('.') and row[n - 1].name.endswith(')')), None) if self.titled or found else None
        parts = L.runs(row, self.cell, self.prose) if cut is None else L.runs(row[:cut + 1], L.text_size(row[:cut + 1])) + (L.runs(row[cut + 1:]) if cut + 1 < len(row) else [])
        lead = RESULT.match(self.words(row)) if cut is not None and not self.titled else None
        if lead:
            n = size = 0
            while size < len(lead[0].replace(' ', '')): size += len(row[n].name); n += 1
            nodes.append(dict(s=lead[0], f='bf', h=None, up=False))
            reach = row[n - 1].x1
            parts = [] if n > cut else ([('t', row[n:cut + 1])] if row[n].name.startswith('.') else L.runs(row[n:cut + 1], L.text_size(row[:cut + 1]))) + (L.runs(row[cut + 1:]) if cut + 1 < len(row) else [])
        for kind, group in parts:
            if kind == 'q': square = True; continue
            x = group[0].x0
            if kind == 'm':
                tex, key = self.math(group, style, page)
                if reach is not None and min(i.x0 for i in group) - reach > 1.7: self.space(nodes)
                nodes.append(dict(m=tex, k=key, h=next((i.href for i in group if i.href), None), last=group[-1].name if group[-1].size > 8 else ''))
                reach = max(i.x1 for i in group)
                continue
            for i in group:
                gap = i.x0 - reach if reach is not None else 0
                font = {'bi': 'bi'}.get(i.cls, i.cls)
                s = i.name
                if i.kind == 'r': continue
                if gap > 1.7: self.space(nodes)
                if nodes and 's' in nodes[-1] and nodes[-1]['f'] == font and nodes[-1]['h'] == i.href and nodes[-1].get('up') == (i.size < 8.2): nodes[-1]['s'] += s
                else: nodes.append(dict(s=s, f=font, h=i.href, up=i.size < 8.2))
                reach = i.x1
        return nodes, square

    @staticmethod
    def space(nodes):
        if nodes and 's' in nodes[-1]: nodes[-1]['s'] += ' '
        else: nodes.append(dict(s=' ', f='rm', h=None, up=False))

    def extend(self, nodes, more):
        """Join a following line to a paragraph."""
        if not nodes: nodes.extend(more); return
        if 'page' in nodes[-1]:
            # The new page is marked beside the first complete node after the break.
            mark = nodes.pop()
            count = len(nodes)
            self.extend(nodes, more)
            nodes.insert(count, mark)
            return
        if not more: return
        a, b = nodes[-1], more[0]
        if 'm' in a and a.get('last') in DANGLING:
            if 'm' in b:
                a['m'] += ' ' + b['m']; a['last'] = b.get('last'); a['k'] += '+' + b['k']
                nodes.extend(more[1:]); return
            lead = re.match(r'[\d(]+', b['s'])
            if lead:
                a['m'] += ' ' + lead[0]; a['last'] = ''
                b['s'] = b['s'][len(lead[0]):]
                nodes.extend(more); return
        if 's' in a and a['s'].endswith('-') and 's' in b and re.match(r'\w', b['s']) and not a['up']:
            a['s'] += '\u2060'                      # resolved later against the vocabulary
        elif 's' in a and a['s'][-1:] in '–—' and re.search(r'\S[–—]$', a['s']): pass
        elif 's' in a and a['f'] == 'tt' and b.get('f') == 'tt' and a['h'] == b['h'] and a['h']: pass
        else: self.space(nodes)
        nodes.extend(more)

    # ---- page flow

    def run(self, first, last):
        """Assemble physical pages first..last. Returns the list of blocks."""
        self.out = []
        self.stack = []          # open containers: ['result'|'proof'|'list'|'item'|'quote', block, x]
        self.para = None
        self.floats = []
        self.prev = None         # (kind, y, page, x1)
        for n in range(first, last + 1):
            page = Page(self.source, n, self.overrides.get('tables', {}).get(str(n), ()))
            self.page = page
            self.opening = any(b[0] == 'text' and b[2][0].size > 20 for b in page.blocks) or self.book and n < 35
            self.used[n] = [i.id for i in page.gone]
            if page.blocks: self.flow(page)
        self.close_para()
        while self.stack: self.pop()
        return self.out

    def target(self): return self.stack[-1][1]['blocks'] if self.stack else self.out

    def put(self, block):
        self.target().append(block)
        return block

    def pop(self): return self.stack.pop()

    def close_para(self):
        self.para = None
        if self.floats:
            held, self.floats = self.floats, []
            for f in held: self.put(f)

    def open_para(self, nodes, page, y, cont=False):
        self.close_para()
        self.para = self.put(dict(type='p', nodes=nodes, page=page.n, y=y, cont=cont))

    def close_until(self, *kinds):
        """Close containers up to and including the outermost of these kinds."""
        where = [k for k, s in enumerate(self.stack) if s[0] in kinds]
        if where:
            self.close_para()
            del self.stack[where[0]:]

    def inside(self, kind): return next((s for s in reversed(self.stack) if s[0] == kind), None)

    def dest(self, page, y, prefix, up=22, down=6):
        """Named destination just above a printed line."""
        hits = [(abs(y - 12 - d), name) for d, x, name in self.dests[page.n] if name.startswith(prefix) and -down < y - d < up + 12]
        return min(hits)[1] if hits else None

    def note(self, page, y, what): self.notes.append((page.n, round(y), what))

    def flow(self, page):
        blocks = page.blocks
        k = 0
        self.top = True
        while k < len(blocks):
            b = blocks[k]
            kind, group, at = b[0], b[2], b[-1]
            self.used[page.n] += [n for i in group for n in i.ids]
            if kind == 'text':
                k = self.text(page, blocks, k)
                self.top = False
                continue
            if kind == 'display':
                eqs, square = self.display(group, page)
                self.place_display(page, at, eqs, square)
            else: self.place_float(page, kind, b)
            self.top = False
            k += 1

    def place_display(self, page, at, eqs, square):
        lst = self.inside('list')
        if eqs:
            self.para = None if not self.floats else self.para
            self.close_para()
            for e in eqs:
                if e['tex'] == r'\mathbf{Abstract}': e = dict(type='heading', level='section', nodes=[dict(s='Abstract', f='bf', h=None, up=False)], page=page.n, y=e['y'], dest=[])
                self.put(e)
            self.prev = ('display', at['end'], page.n, at['x1'])
        if square: self.end_proof(page)

    def end_proof(self, page):
        if not self.inside('proof'):
            # The proof ran through a heading or a nested result.
            self.close_para(); self.stack.clear()
            at = next((n for n in range(len(self.out) - 1, -1, -1) if self.out[n]['type'] == 'proof'), None)
            if at is not None and not self.out[at].get('qed') and not any(b['type'] == 'heading' and b['level'] in ('section', 'title') for b in self.out[at:]):
                self.out[at]['blocks'] += self.out[at + 1:]
                self.out[at]['qed'] = True
                del self.out[at + 1:]
            else:
                self.note(page, 0, 'proof mark without an open proof')
                self.out[-1]['mark'] = True
            return
        self.inside('proof')[1]['qed'] = True
        self.close_until('proof')

    def place_float(self, page, kind, b):
        region = b[3] if isinstance(b[3], list) else None
        f = dict(type=kind, page=page.n, region=region, y=b[-1]['y'], items=b[2])
        given = b[-1].get('caption')
        if given: f['type'] = given[0]; f.update(given[1])
        self.captionless = None if given else f
        # A paragraph that continues below the float stays whole.
        self.float_after = self.para is not None
        named = given or any(c[0] == 'text' and re.match(r'Table([A-Z]\.\d+|\d+(\.\d+)?):', ''.join(i.name for i in c[2] if i.cls in L.TEXT)) for c in page.blocks)
        if kind == 'table' and not named and self.para is not None and not self.floats:
            # A table without a number stands where it is printed, like a display.
            self.close_para()
            self.put(f)
            return
        if self.para is not None: self.floats.append(f)
        else: self.put(f)
        self.prev = ('float', b[-1]['end'], page.n, 0) if self.para is None else self.prev

    def words(self, row):
        """Leading text and its fonts."""
        out, reach = '', None
        for i in row:
            if i.kind != 'g': break
            if reach is not None and i.x0 - reach > 1.7: out += ' '
            out += i.name if i.cls in L.TEXT else '\ue000'
            reach = max(i.x1, reach or 0)
        return out

    def text(self, page, blocks, k):
        b = blocks[k]
        row, at = b[2], b[-1]
        y, x = at['y'], min(i.x0 for i in row if i.kind == 'g') - page.margin
        words = self.words(row)
        gap = y - self.prev[1] if self.prev and self.prev[2] == page.n else None
        last = self.prev[0] if self.prev else None
        size = L.text_size(row)
        lead = row[0]

        # Captions
        cap = re.match(r'(Figure|Table) ([A-Z]\.\d+|\d+\.\d+|\d+):', words)
        if cap and lead.cls in ('rm', 'bf'):
            nodes, _ = self.inline(row, page)
            j = k + 1
            end = y
            while j < len(blocks) and blocks[j][0] == 'text' and blocks[j][-1]['y'] - end < 15.5:
                more, _ = self.inline(blocks[j][2], page)
                self.used[page.n] += [n for i in blocks[j][2] for n in i.ids]
                self.extend(nodes, more)
                end = blocks[j][-1]['y']
                j += 1
            self.caption(page, cap[1].lower(), cap[2], nodes, y, blocks, k, j)
            if not self.para: self.prev = ('float', end, page.n, 0)
            return j

        # Headings
        bold = [i for i in row if i.cls == 'bf']
        big = bold and bold[0] is lead and lead.size > 11.4
        if big or lead.cls == 'sc' and self.book and y < 130:
            nodes, _ = self.inline(row, page)
            j, end = k + 1, y
            while big and j < len(blocks) and blocks[j][0] == 'text' and blocks[j][2][0].cls == 'bf' and abs(blocks[j][2][0].size - lead.size) < .8 and blocks[j][-1]['y'] - end < 1.6 * lead.size:
                more, _ = self.inline(blocks[j][2], page)
                self.used[page.n] += [n for i in blocks[j][2] for n in i.ids]
                self.extend(nodes, more)
                end = blocks[j][-1]['y']
                j += 1
            self.close_para(); self.stack.clear()
            level = 'label' if not big else 'title' if lead.size > 15.5 else 'section' if lead.size > 13 else 'subsection'
            self.put(dict(type='heading', level=level, nodes=nodes, page=page.n, y=y, size=lead.size,
                          dest=[n for d, _, n in self.dests[page.n] if -8 < y - d < 40 and not n.startswith(('page', 'theorem', 'equation', 'Item', 'cite'))]))
            self.prev = ('heading', end, page.n, 0)
            return j

        # Results and proofs
        head = RESULT.match(words) if (lead.cls == 'bf' or lead.cls == 'it' and words.startswith('Remark ')) and x < 3 else None
        if head:
            self.close_para(); self.stack.clear()
            nodes, square = self.inline(row, page)
            block = dict(type='result', kind=head[1], number=head[2], page=page.n, y=y, blocks=[], dest=self.dest(page, y, 'theorem'))
            j = k + 1
            title, rest, closed = self.split_head(nodes, head[0])
            while not closed and j < len(blocks) and blocks[j][0] == 'text':
                self.titled = True
                more, square = self.inline(blocks[j][2], page)
                self.titled = False
                self.used[page.n] += [n for i in blocks[j][2] for n in i.ids]
                self.extend(nodes, more)
                title, rest, closed = self.split_head(nodes, head[0])
                y = blocks[j][-1]['y']
                j += 1
            block['title'] = title
            self.put(block)
            self.stack.append(['result', block, 0])
            if rest: self.open_para(rest, page, y)
            self.prev = ('text', y, page.n, at['x1'])
            return j
        proof = re.match(r'(Proof|Proofs)\b', words) if lead.cls == 'it' and x < self.indent + 1 else None
        bold = lead.cls == 'bf' and x < 3 and not self.inside('list')
        if bold and re.match(r'Proof\b', words) and not self.inside('proof'):
            stop = next((n for n, i in enumerate(row) if i.cls == 'bf' and i.name.endswith('.')), None)
            proof = stop is not None and any(i.cls in L.TEXT for i in row[stop + 1:])
        elif bold and self.inside('proof') and self.inside('proof')[1].get('bold') and self.paragraph_head(row): self.close_until('proof')
        if not proof and lead.cls == 'it' and x < 3 and not self.inside('proof') and (gap is None or gap > 17 or last == 'heading') and not self.inside('list'):
            # A proof can carry its own title, such as "Upper bounds for Theorem 10.2."
            stop = next((n for n, i in enumerate(row) if i.cls == 'it' and i.name.endswith('.')), None)
            after = [i for i in row[stop + 1:] if i.cls in L.TEXT and i.name.isalpha()] if stop else []
            proof = bool(after) and all(i.cls != 'it' for i in after[:6]) and stop > 4
            if proof and self.inside('result') and gap is None and self.inside('result')[1]['kind'] not in ITALIC: proof = False
        if proof:
            nodes, square = self.inline(row, page)
            label = ''
            # "Proof." or "Proof of Theorem 2.1." or "Proof (upper bound)."
            head_nodes, rest = self.split_proof(nodes)
            j = k + 1
            while head_nodes is None and j < len(blocks) and j < k + 3 and blocks[j][0] == 'text':
                more, square = self.inline(blocks[j][2], page)
                self.used[page.n] += [n for i in blocks[j][2] for n in i.ids]
                self.extend(nodes, more)
                y = blocks[j][-1]['y']
                head_nodes, rest = self.split_proof(nodes)
                j += 1
            if head_nodes is not None:
                if self.inside('proof'): self.note(page, y, 'proof opens inside a proof')
                self.close_para(); self.stack.clear()
                block = dict(type='proof', titled=not words.startswith('Proof'), head=head_nodes, page=page.n, y=at['y'], blocks=[], **(dict(bold=True) if lead.cls == 'bf' else {}))
                self.put(block)
                self.stack.append(['proof', block, 0])
                if rest: self.open_para(rest, page, y)
                self.prev = ('text', y, page.n, at['x1'])
                if square: self.end_proof(page)
                return j
            self.note(page, y, 'unread proof heading')

        mark = len(self.formulas)
        nodes, square = self.inline(row, page)
        letters = [i for i in row if i.cls in L.TEXT and i.name.isalpha() and i.size > 8.2]
        roman = sum(i.cls != 'it' for i in letters) / len(letters) if letters else None
        indent = abs(x - self.indent) < 1.6
        base = 0

        # Leaving a statement
        res = self.inside('result')
        if res and not self.inside('list') and not (x > 3 and LABEL.match(words)):
            kind = res[1]['kind']
            wide = gap is not None and (gap > 17 if last == 'text' else gap > 29 and indent if last == 'display' else False)
            if kind in ITALIC:
                if roman is not None and roman > .62 and (wide or gap is None or indent or last in ('display', 'float')): self.close_until('result')
                elif wide and indent and roman and roman > .3: self.close_until('result'); self.note(page, y, f'{kind} {res[1]["number"]} closed on mixed fonts')
            elif wide: self.close_until('result')
            elif gap is None and indent:
                self.close_until('result')
                self.note(page, y, f'{kind} {res[1]["number"]} ends at a page break before an indented paragraph')

        # Lists
        lst = self.inside('list')
        label = None
        body_x = None
        if row and x > 3 or lst:
            m = LABEL.match(words)
            if m and len(words) > m.end() and words[m.end()] == ' ':
                n = 0
                size_ = 0
                while size_ < m.end(): size_ += len(row[n].name) if row[n].cls in L.TEXT else 1; n += 1
                space = row[n].x0 - row[n - 1].x1 if n < len(row) else 0
                item_dest = any(name.startswith('Item') and -8 < y - d < 26 for d, _, name in self.dests[page.n])
                near = lst and any(s[0] == 'list' and abs(x - s[2]['x0']) < 6 for s in self.stack)
                if space > (2.4 if item_dest or near or m[1] == '•' else 3.9) and not (indent and not item_dest and not near and m[1][0].isdigit()) and (x > 3 or near) and (m[1] in '•–∗' or item_dest or near):
                    label, body_x = m[1], row[n].x0 - page.margin
        if label:
            wider = lambda s: s[0] == 'list' and (abs(x - s[2]['x0']) < 6 or abs(body_x - s[2]['body']) < 1.2)
            open_ = next((n for n, s in enumerate(self.stack) if wider(s)), None)
            if open_ is None:
                # Left the previous list, or a nested one.
                while self.inside('list') and x < self.inside('list')[2]['body'] - 3: self.close_until_last('list')
                self.close_para()
                block = dict(type='list', items=[], page=page.n, y=y, blocks=[])
                self.put(block)
                self.stack.append(['list', block, dict(x0=x, body=body_x)])
            else:
                self.close_para()
                del self.stack[open_ + 1:]
                self.stack[open_][2]['x0'] = max(x, self.stack[open_][2]['x0']) if label[0].isdigit() else x
            holder = self.stack[-1]
            del self.formulas[mark:]
            rest, square = self.inline(row[n:], page)
            item = dict(type='item', label=label, blocks=[], page=page.n, y=y)
            holder[1]['items'].append(item)
            self.stack.append(['item', item, body_x])
            self.open_para(rest, page, y)
            self.prev = ('text', y, page.n, at['x1'])
            if square: self.end_proof(page)
            return k + 1
        if lst:
            while self.inside('list') and x < self.inside('list')[2]['body'] - 3 and not (x > self.inside('list')[2]['x0'] + 6): self.close_until_last('list')
            lst = self.inside('list')
            if lst: base = lst[2]['body']

        # Quotations
        quote = self.inside('quote')
        if not lst and 22 < x < 32 and at['x1'] < page.right - 18 and (quote or (gap is None or gap > 16)) and size > 9:
            if not quote:
                self.close_para()
                block = dict(type='quote', blocks=[], page=page.n, y=y)
                self.put(block)
                self.stack.append(['quote', block, x])
        elif quote:
            if x < 20: self.close_until('quote')
            else: base = quote[2]
        if self.inside('quote'): base = self.inside('quote')[2]

        # Result may still need closing after its list ended.
        res = self.inside('result')
        if res and last == 'text' and gap is not None and gap > 17 and not self.inside('list') and (indent and res[1]['kind'] not in ITALIC or res[1]['kind'] in ITALIC and roman is not None and roman > .62): self.close_until('result')
        elif res and not self.inside('list') and gap is None and res[1]['kind'] in ITALIC and roman is not None and roman > .62: self.close_until('result')

        rel = x - base
        hang = self.para is not None and self.para.get('lead') and 20 < rel < 34 and gap is not None and gap < 15.5
        # Later lines of a hanging entry share its indent.
        if self.para is not None and self.para.get('desc') and rel > 7 and abs(self.para.get('rel', -9) - rel) < .6 and gap is not None and gap < 15.5: hang = True
        if hang: self.para['desc'] = True
        # A code word on a line of its own names the indented paragraph below it.
        term = self.para is not None and self.para.get('term') and rel > 7
        told = self.para is not None and self.para.get('told') and rel > 7 and gap is not None and gap < 15.5
        flat = [i for i in row if i.kind == 'g' and i.cls != 'sy']
        allbold = bool(flat) and all(i.cls == 'bf' for i in flat)
        # A short bold line on its own is a small heading.
        minor = self.para is not None and self.para.get('allbold') and not allbold and self.prev and (self.prev[3] < page.right - 40 or self.opening) and rel < 7
        ended = self.para is not None and self.para.get('desc') and rel < 3
        headed = lead.cls == 'bf' and rel < 3 and self.para is not None and self.paragraph_head(row) and re.search(r'[.:?!)]\s*$', text_of([n for n in self.para['nodes'] if 'page' not in n]) or '.')
        headed = headed or rel < 3 and row[0].name.startswith('triangle') and len(row) > 1 and row[1].cls == 'bf'
        starts = self.para is None or headed or term or self.para.get('told') and rel < 3 or not told and (abs(rel - self.indent) < 3 or rel > 7 and not hang and (rel > 40 or gap is None or gap > 15.5) or gap is not None and last == 'text' and gap > 17.5 or minor or ended)
        if starts:
            cont = last == 'display' and rel < 7
            self.open_para(nodes, page, y, cont)
            if self.para is not None and rel > 60 and not lst: self.para['centre'] = True
            if lead.cls == 'bf' and rel < 3: self.para['lead'] = True
            if term: self.para['told'] = True
            elif rel < 3 and flat and all(i.cls == 'tt' for i in flat) and at['x1'] < 150 and not re.match(r'python\b', words): self.para['term'] = True
            if allbold: self.para['allbold'] = True
        else:
            if self.leaf != page.n: self.para['nodes'].append(dict(page=page.n))
            self.extend(self.para['nodes'], nodes)
            if not allbold: self.para.pop('allbold', None)
        if self.para is not None: self.para['rel'] = rel
        self.leaf = page.n
        self.prev = ('text', y, page.n, at['x1'])
        if square: self.end_proof(page)
        return k + 1

    @staticmethod
    def paragraph_head(row):
        """A bold phrase with its own full stop, followed by ordinary text."""
        stop = next((n for n, i in enumerate(row) if i.kind == 'g' and i.cls not in ('bf', 'bi', 'sy', 'mi')), None)
        return bool(stop) and stop > 3 and any(i.cls == 'bf' and i.name.endswith(('.', '?')) for i in row[max(0, stop - 2):stop])

    def close_until_last(self, kind):
        n = max(k for k, s in enumerate(self.stack) if s[0] == kind)
        self.close_para()
        del self.stack[n:]

    def split_head(self, nodes, head):
        """Separate "Theorem 1.1 (Title)." from the statement."""
        title, out, depth, state = [], [], 0, 'head'
        for n, node in enumerate(nodes):
            if state == 'head':
                s = node['s']
                assert s.startswith(head), s
                tail = s[len(head):]
                if tail.startswith('.'):
                    left = tail[1:].lstrip()
                    rest = ([dict(node, s=left)] if left else []) + nodes[n + 1:]
                    return title, self.trim(rest), True
                state = 'title'
                if tail.strip(): title.append(dict(node, s=tail))
                continue
            if node.get('f') in ('bf', 'it') and node['s'].startswith('.') and depth == 0 and title:
                left = node['s'][1:].lstrip()
                rest = ([dict(node, s=left)] if left else []) + nodes[n + 1:]
                title = self.trim(title)
                if title and title[0].get('s', '').startswith('('): title[0] = dict(title[0], s=title[0]['s'][1:])
                if title and title[-1].get('s', '').endswith(')'): title[-1] = dict(title[-1], s=title[-1]['s'][:-1])
                return [t for t in title if t.get('s') != ''], self.trim(rest), True
            title.append(node)
            depth += node.get('s', '').count('(') - node.get('s', '').count(')')
        return title, [], False

    def split_proof(self, nodes):
        head = []
        for n, node in enumerate(nodes):
            if 's' in node and node['f'] == (nodes[0].get('f') if nodes[0].get('f') == 'bf' else 'it') and '.' in node['s'] and not node['h']:
                cut = node['s'].index('.')
                head.append(dict(node, s=node['s'][:cut]))
                left = node['s'][cut + 1:].lstrip()
                return head, self.trim(([dict(node, s=left)] if left else []) + nodes[n + 1:])
            head.append(node)
            if len(head) > 12: break
        return None, None

    @staticmethod
    def trim(nodes):
        nodes = list(nodes)
        while nodes and 's' in nodes[0] and not nodes[0]['s'].strip(): nodes.pop(0)
        if nodes and 's' in nodes[0]: nodes[0] = dict(nodes[0], s=nodes[0]['s'].lstrip())
        while nodes and 's' in nodes[-1] and not nodes[-1]['s'].strip(): nodes.pop()
        return nodes

    def drop_label(self, nodes, label):
        nodes = list(nodes)
        left = label
        while left and nodes:
            node = nodes[0]
            if 's' not in node:
                self.notes.append((0, 0, 'list label is mathematics ' + label)); break
            take = min(len(left), len(node['s']))
            left = left[take:]
            node = dict(node, s=node['s'][take:])
            nodes = ([node] if node['s'] else []) + nodes[1:]
        return self.trim(nodes)

    def caption(self, page, kind, number, nodes, y, blocks, k, j):
        """Attach a caption to the float beside it."""
        text = nodes[0]['s'].split(':', 1)
        rest = self.trim(([dict(nodes[0], s=text[1])] if len(text) > 1 and text[1].strip() else []) + nodes[1:])
        info = dict(number=number, caption=rest, dest=self.dest(page, y, kind, 700, 700))
        f = getattr(self, 'captionless', None)
        if f and f['page'] == page.n and not f.get('number') and f['y'] < y:
            f.update(info)
            f['type'] = kind
            self.captionless = None
            return
        # The caption stands above its table.
        self.pending_caption = (page.n, kind, info)
        nxt = next((b for b in blocks[j:] if b[0] in ('table', 'figure')), None)
        if nxt is None:
            self.note(page, y, f'{kind} {number}: caption without a float')
            self.put(dict(type=kind, page=page.n, region=None, items=[], y=y, **info))
        else: nxt[-1]['caption'] = (kind, info)
