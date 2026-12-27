"""Read a printed table: rows, columns, wrapped cells and header rows."""
from collections import Counter
import layout as L


def lines_of(items):
    """Baselines, with scripts attached to the symbol they follow in paint order."""
    main = [i for i in items if i.kind == 'g' and i.cls != 'ex' and i.name != 'radical' and i.size > 7.4]
    if not main: main = [i for i in items if i.kind == 'g']
    top = max(i.size for i in main)
    ys = []
    for y in sorted(i.y for i in main if i.size > top - 1.6):
        if not ys or y - ys[-1][-1] > 3.2: ys.append([y])
        else: ys[-1].append(y)
    ys = [sum(g) / len(g) for g in ys]
    near = lambda y: min(range(len(ys)), key=lambda n: abs(ys[n] - y))
    owner = []
    for k, i in enumerate(items):
        if i.kind == 'g' and i.cls != 'ex' and i.name != 'radical' and i.size > top - 1.6 and abs(ys[near(i.y)] - i.y) < 3: owner.append(near(i.y))
        else: owner.append(None)
    for k, i in enumerate(items):
        if owner[k] is None:
            before = next((owner[j] for j in range(k - 1, -1, -1) if owner[j] is not None), None)
            after = next((owner[j] for j in range(k + 1, len(items)) if owner[j] is not None), None)
            c = (i.top + i.bot) / 2 + 2.7 if i.cls == 'ex' or i.kind == 'r' or i.name == 'radical' else i.y
            picks = [n for n in (before, after) if n is not None] or [0]
            owner[k] = min(picks, key=lambda n: abs(ys[n] - c) + (0 if n == before else .5))
    return ys, owner


def read(asm, page, group, region):
    wide = max(40, .55 * (region[2] - region[0]))
    rules = sorted((i for i in group if i.kind == 'r' and i.x1 - i.x0 >= wide), key=lambda r: r.y)
    items = [i for i in group if i not in rules]
    # Short rules below a heading that spans several columns.
    for r in [i for i in items if i.kind == 'r' and i.x1 - i.x0 > 40]:
        over = [i for i in items if i.kind == 'g' and 2 < r.y - i.y < 14 and r.x0 - 2 < i.x0 < r.x1]
        if sum(i.name.isalpha() for i in over) > 2 and all(i.cls in ('rm', 'it', 'bf') for i in over): items.remove(r)
    posts = sorted({round(d['rect'].x0, 1) for d in page.drawings if d['rect'].width < 1 and d['rect'].height > 6 and region[1] - 4 < d['rect'].y0 < region[3] + 4 and region[0] - 3 < d['rect'].x0 < region[2] + 3})
    if not items: return None
    ys, owner = lines_of(items)
    sizes = Counter(L.nominal(i.size) for i in items if i.kind == 'g' and i.cls != 'ex' and i.size > 7.4)
    asm.cell = max(sizes, key=lambda s: sizes[s] * (s > .84 * max(sizes))) if sizes else None
    # Lines visited out of order belong to one row of wrapped cells.
    parent = list(range(len(ys)))
    def find(n):
        while parent[n] != n: n = parent[n]
        return n
    seen = owner[0]
    for n in owner[1:]:
        if n < seen:
            for m in range(n, seen): parent[find(m + 1)] = find(m)
        seen = max(seen, n)
    # Columns are the vertical strips no line crosses. Rare spanning lines are ignored.
    extents = []
    for n in range(len(ys)):
        part = sorted((M_left(i), M_right(i)) for i, o in zip(items, owner) if o == n)
        merged = []
        for a, b in part:
            if merged and a - merged[-1][1] < 5.2: merged[-1][1] = max(merged[-1][1], b)
            else: merged.append([a, b])
        extents.append(merged)
    most = max(len(e) for e in extents)
    cuts = []
    left, right = min(e[0][0] for e in extents if e), max(e[-1][1] for e in extents if e)
    x = left
    step = .5
    clear = []
    while x < right:
        cross = [n for n, e in enumerate(extents) if any(a - .1 < x < b + .1 for a, b in e)]
        clear.append((x, len(cross)))
        x += step
    allow = 0
    rows = len(ys)
    def strips(limit):
        out, run = [], []
        for x, c in clear:
            if c <= limit: run.append(x)
            elif run: out.append((run[0], run[-1])); run = []
        return [(a, b) for a, b in out if b - a > 3.4 and a > left + 1]
    cuts = strips(0)
    # A caption-like header line can span several columns.
    for limit in (1, 2):
        more = strips(limit)
        if rows > limit * 3 and len(more) > len(cuts) and len(more) + 1 <= most: cuts = more
    def middle(a, b):
        # The part of the strip that the fewest lines cross.
        inside = [(x, c) for x, c in clear if a <= x <= b]
        least = min(c for _, c in inside)
        runs, run = [], []
        for x, c in inside + [(b + 1, least + 1)]:
            if c == least: run.append(x)
            elif run: runs.append((run[0], run[-1])); run = []
        lo, hi = max(runs, key=lambda r: r[1] - r[0])
        return (lo + hi) / 2
    marks = [middle(a, b) for a, b in cuts]
    for p in posts:
        if left + 2 < p < right - 2 and not any(abs(p - m) < 9 or a - 1 < p < b + 1 for m, (a, b) in zip(marks, cuts)): marks.append(p)
    marks.sort()
    # A gap inside one long entry can line up with empty space in the other rows.
    # A column that would hold a single entry belongs to its left neighbour.
    while len(ys) > 2:
        held = [set() for _ in range(len(marks) + 1)]
        for n, e in enumerate(extents):
            for a, b in e:
                if not any(a < m < b for m in marks): held[sum((a + b) / 2 > m for m in marks)].add(find(n))
        ruled = lambda m: any(abs(p - m) < 9 for p in posts)
        def continued(c):
            # Every entry follows a comma, and the column has no heading of its own.
            if not c or not held[c] or find(0) in held[c]: return False
            for n, o in enumerate(extents):
                start = next((a for a, b in o if sum((a + b) / 2 > m for m in marks) == c and not any(a < m < b for m in marks)), None)
                if start is None: continue
                before = [i for i, w in zip(items, owner) if w == n and M_right(i) < start]
                if not before or max(before, key=M_right).name not in ('comma', ','): return False
            return True
        def opened():
            # A single first entry that ends with a comma runs on into the next column.
            if len(held[0]) != 1: return False
            n = next(iter(held[0]))
            part = [i for i, w in zip(items, owner) if w == n and M_right(i) < marks[0]]
            return bool(part) and max(part, key=M_right).name in ('comma', ',')
        gone = [k for c in range(len(marks), -1, -1) if len(held[c]) <= 1 or continued(c) for k in ((c - 1, c) if c else (0,) if opened() else ()) if 0 <= k < len(marks) and not ruled(marks[k])]
        lone = gone[0] if gone else None
        if lone is None or len({find(n) for n in range(len(ys))}) < 3: break
        del marks[lone]
    table, spans = [], []
    for root in sorted({find(n) for n in range(len(ys))}):
        members = [n for n in range(len(ys)) if find(n) == root]
        cells = [[] for _ in range(len(marks) + 1)]
        for n in members:
            line = [i for i, o in zip(items, owner) if o == n]
            here = [[] for _ in cells]
            for a, b in extents[n]:
                piece = [i for i in line if a - .1 <= M_left(i) and M_right(i) <= b + .1]
                inner = [m for m in marks if a < m < b]
                c = sum((a + b) / 2 > m for m in marks) if len(inner) == 0 else sum(a > m for m in marks)
                here[c] += piece
                if inner: spans.append((len(table), c, len(inner) + 1))
            order = {id(i): k for k, i in enumerate(line)}
            for c, piece in enumerate(here):
                if not piece: continue
                piece.sort(key=lambda i: order[id(i)])
                nodes, _ = asm.inline(piece, page)
                if cells[c]: asm.extend(cells[c], nodes)
                else: cells[c] = nodes
        table.append((ys[members[0]], cells, ys[members[-1]]))
    asm.cell = None
    # A line holding one cell whose first word did not fit above continues that cell.
    limit = []
    for c in range(len(marks) + 1):
        limit.append(max([b for n, e in enumerate(extents) for a, b in e if sum((a + b) / 2 > m for m in marks) == c and not any(a < m < b for m in marks)] or [0]))
    def first_word(n):
        line = [i for i, o in zip(items, owner) if o == n]
        x = min(M_left(i) for i in line)
        reach = x
        for i in sorted(line, key=M_left):
            if M_left(i) - reach > 1.9: break
            reach = max(reach, M_right(i))
        return reach - x
    k = 1
    starts = {t[0]: n for n, t in zip([m for m in range(len(ys)) if find(m) == m], table)}
    ends = [max(m for m in range(len(ys)) if find(m) == r) for r in sorted({find(n) for n in range(len(ys))})]
    heads = [r for r in sorted({find(n) for n in range(len(ys))})]
    lead = [r.y for r in rules]
    while k < len(table):
        filled = [c for c, v in enumerate(table[k][1]) if v]
        prior = table[k - 1][1]
        if len(filled) == 1 and len(prior) > 1 and prior[filled[0]] and not any(table[k - 1][2] < y < table[k][0] for y in lead) and table[k][0] - table[k - 1][2] < 14.2:
            c = filled[0]
            above = [b for a, b in extents[ends[k - 1]] if sum((a + b) / 2 > m for m in marks) == c]
            if above and max(above) + 3 + first_word(heads[k]) > limit[c] - .5:
                asm.extend(prior[c], table[k][1][c])
                table[k - 1] = (table[k - 1][0], prior, table[k][2])
                ends[k - 1] = ends[k]
                del table[k], ends[k], heads[k]
                spans = [(r - (r > k - 1), c_, n) for r, c_, n in spans]
                continue
        k += 1
    # Header rows stand above the first inner rule.
    inner = [r.y for r in rules if table[0][0] < r.y < table[-1][0]]
    head = sum(y < inner[0] for y, _, _ in table) if inner else 0
    if head >= len(table) or head > 3: head = 0
    # A line holding only one wrapped last cell continues the row above.
    doubtful = [n for n, (y, c, _) in enumerate(table) if n and n != head and sum(bool(v) for v in c) == 1 and len(c) > 1 and not c[0]]
    aligns = []
    for c in range(len(marks) + 1):
        spans_x = []
        for (n, e) in enumerate(extents):
            for a, b in e:
                if sum((a + b) / 2 > m for m in marks) == c and not any(a < m < b for m in marks): spans_x.append((a, b))
        def spread(v): return max(v) - min(v) if v else 0
        s = [spread([a for a, b in spans_x]), spread([(a + b) / 2 for a, b in spans_x]), spread([b for a, b in spans_x])]
        aligns.append('lcr'[s.index(min(s))] if spans_x else 'l')
    return dict(rows=[c for _, c, _ in table], head=head, aligns=aligns, spans=spans, doubtful=doubtful,
                rowhead=bool(posts) and any(abs(p - marks[0]) < 14 for p in posts) if marks else False)


def M_left(i): return i.tag['ink'][0] if 'ink' in i.tag else i.x0
def M_right(i): return i.tag['ink'][1] if 'ink' in i.tag else i.x1
