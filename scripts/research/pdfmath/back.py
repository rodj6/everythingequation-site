"""References, subject index and the guide to principal results."""
import re
import assemble as A


def rows(page, x0=0, x1=10000):
    """Printed lines between two vertical bounds, as (baseline, items in paint order)."""
    items = [i for i in page.items if i.id not in {g.id for g in page.gone} and x0 <= i.x0 < x1]
    ys = []
    for y in sorted(i.y for i in items if i.kind == 'g' and i.size > 8.6 and i.cls not in ('ex', 'sy')):
        if not ys or y - ys[-1] > 4: ys.append(y)
    out = {y: [] for y in ys}
    for i in items: out[min(ys, key=lambda y: abs(y - i.y))].append(i)
    return sorted(out.items())


def plain(nodes): return ''.join(n.get('s', '') for n in nodes)


def references(asm, first, last):
    asm.prose = True
    entries = []
    begun = False
    for n in range(first, last + 1):
        page = A.Page(asm.source, n)
        cites = {}
        for y, x, name in asm.dests.get(n, []):
            if name.startswith('cite.'): cites[name] = y
        for y, row in rows(page):
            asm.used.setdefault(n, []).extend(k for i in row for k in i.ids)
            words = ''.join(i.name for i in row if i.kind == 'g')
            if row[0].cls == 'bf' and row[0].size > 11.5:
                begun = words == 'References'
                continue
            if not begun: continue
            m = re.match(r'\[(\d+)\]', words)
            if m and row[0].x0 < page.margin + 16:
                near = min(cites, key=lambda c: abs(cites[c] - y + 9)) if cites else None
                entries.append(dict(number=int(m[1]), page=n, y=round(y), cite=near, nodes=[]))
                row = row[len([1 for k in range(len(row)) if len(''.join(i.name for i in row[:k + 1])) <= len(m[0])]):]
            nodes, _ = split(asm.inline(row, page))
            asm.extend(entries[-1]['nodes'], nodes)
    asm.prose = False
    return entries


def split(value): return value if isinstance(value, tuple) else (value, None)


def index(asm, first, last):
    """Two printed columns of entries, one or two levels deep, with linked pages."""
    asm.prose = True
    entries = []
    for n in range(first, last + 1):
        page = A.Page(asm.source, n)
        left = 59.5 if n % 2 == 0 else 68
        middle = left + 214
        for a, b in ((0, middle), (middle, 1000)):
            lines = rows(page, a, b)
            if not lines: continue
            edge = left if a == 0 else middle + 1
            edge = min(i.x0 for y, r in lines for i in r if i.size < 11.5)
            for y, row in lines:
                asm.used.setdefault(n, []).extend(k for i in row for k in i.ids)
                if row[0].size > 11.5: continue
                shift = min(i.x0 for i in row) - edge
                nodes, _ = split(asm.inline(row, page))
                if shift > 22: asm.extend(entries[-1]['nodes'], nodes)
                else: entries.append(dict(level=1 if shift < 6 else 2, page=n, nodes=list(nodes)))
    asm.prose = False
    return entries


def guide(asm, first, last):
    """Chapter heads and dotted lines: number, title, page."""
    out, intro = [], []
    for n in range(first, last + 1):
        page = A.Page(asm.source, n)
        for y, row in rows(page):
            asm.used.setdefault(n, []).extend(k for i in row for k in i.ids)
            if row[0].size > 15: continue
            dots = [i for i in row if i.name in ('.', 'period')]
            leader = len(dots) > 3 and any(b.x0 - a.x0 > 3 and abs((b.x0 - a.x0) - (c.x0 - b.x0)) < .3 for a, b, c in zip(dots, dots[1:], dots[2:]))
            if leader:
                run = [i for a, i in enumerate(row)]
                k = next(k for k in range(len(row) - 3) if row[k].name in ('.', 'period') and row[k + 1].name == row[k].name == row[k + 2].name)
                head = row[:k]
                tail = [i for i in row[k:] if i.name not in ('.', 'period')]
                nodes, _ = split(asm.inline(head, page))
                out.append(dict(kind='entry', page=n, nodes=nodes, to=next((i.href for i in head if i.href), None), at=''.join(i.name for i in tail)))
            elif row[0].cls == 'bf':
                out.append(dict(kind='head', page=n, nodes=split(asm.inline(row, page))[0]))
            elif not out:
                asm.extend(intro, split(asm.inline(row, page))[0])
            else:
                # The title of a long entry begins on the line above its dots.
                out.append(dict(kind='wrap', page=n, nodes=split(asm.inline(row, page))[0]))
    return intro, out


def contents(asm, first, last):
    """Contents, lists of figures and lists of tables. An entry ends at its page number."""
    out, open_ = [], None
    for n in range(first, last + 1):
        page = A.Page(asm.source, n)
        right = max(i.x1 for i in page.items if i.kind == 'g' and i not in page.gone)
        for y, row in rows(page):
            asm.used.setdefault(n, []).extend(k for i in row for k in i.ids)
            if row[0].size > 13.5: continue
            tail = []
            line = [i for i in row if i.kind == 'g']
            def leader(seq): return len(seq) > 2 and seq[-1].name == seq[-2].name in ('.', 'period') and seq[-1].x0 - seq[-2].x1 > .9
            for ok in (str.isdigit, lambda c: set(c) <= set('ivxl')):
                if tail: break
                line = [i for i in row if i.kind == 'g']
                while line and ok(line[-1].name) and (not tail or tail[0].x0 - line[-1].x1 < 1): tail.insert(0, line.pop())
                if tail and (abs(tail[-1].x1 - right) > 3 or not line or tail[0].x0 - line[-1].x1 < 2.2 and not leader(line)): tail = []
            ids = {id(i) for i in tail}
            rest = [i for i in row if id(i) not in ids]
            while tail and leader(rest): rest.pop()
            if len(rest) > 1 and tail and rest[-1].name in ('.', 'period') and rest[-1].x0 - rest[-2].x1 > .9: rest.pop()
            if not tail and row[0].cls == 'bf' and row[-1].x1 < right - 60 and open_ is None and n < 12:
                out.append(dict(page=n, x=0, bold=True, size=row[0].size, nodes=split(asm.inline(row, page))[0], to=None, at='', head=True))
                continue
            nodes, _ = split(asm.inline(rest, page)) if rest else ([], None)
            if open_ is None: open_ = dict(page=n, x=round(min(i.x0 for i in row) - page.margin), bold=row[0].cls == 'bf', size=row[0].size, nodes=[], to=next((i.href for i in row if i.kind == 'g' and i.href), None))
            asm.extend(open_['nodes'], nodes)
            if tail:
                open_['at'] = ''.join(i.name for i in tail)
                out.append(open_)
                open_ = None
    if open_: out.append(open_)
    return out
