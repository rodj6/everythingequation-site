"""Build the intermediate document of one publication.

python build.py chunk ID FIRST LAST     assemble, check and store one page range
python build.py join ID                 split into units and resolve links

The stored document is the input of scripts/research/pdf-editions.mjs.
"""
import gzip, hashlib, json, pickle, re, sys, time
from collections import Counter, defaultdict
from pathlib import Path
from cache import Pages, ROOT
import assemble as A, tables as T, retypeset as R, layout as L, mathparse as M

SOURCES = {
    'sounding-the-source': dict(name='sounding', indent=14.94, body=(3, 59), refs=(60, 64), book=False, offset=0),
    'arithmetic-spectral-bridge': dict(name='bridge', indent=16.9, body=(3, 56), refs=(56, 58), book=False),
    'heat-ratio-law': dict(name='groups', indent=16.9, body=(3, 41), refs=(41, 42), book=False),
    'reflective-mathematics': dict(name='reflective', indent=13.6, body=(35, 2636), refs=(2637, 2650), book=True),
}
WORK = Path('tmp/pdfmath-cache/build')


def audit(id): return Path('research-audit') / id


def overrides(id):
    f = audit(id) / 'formula-overrides.json'
    return json.loads(f.read_text('utf8')) if f.exists() else {}


def tidy(value):
    """Plain data without glyph objects."""
    if isinstance(value, dict): return {k: tidy(v) for k, v in value.items() if k not in ('signature', 'lead', 'allbold', 'desc', 'rel', 'term', 'told') and not (k == 'items' and value.get('type') in ('figure', 'table'))}
    if isinstance(value, (list, tuple)): return [tidy(v) for v in value]
    return value


def walk(blocks):
    for b in blocks:
        yield b
        for k in ('blocks', 'items'):
            if isinstance(b.get(k), list): yield from walk(b[k])


def chunk(id, first, last):
    t = time.time()
    info = SOURCES[id]
    about = pickle.loads((ROOT / info['name'] / 'about.pkl').read_bytes())
    asm = A.Assembler(Pages(info['name']), about, info['indent'], info['book'], overrides(id))
    out = asm.run(first, last)
    order = {}
    for b in list(walk_raw(out)):
        if b['type'] != 'table' or not b.get('items'): continue
        page = A.Page(asm.source, b['page'], asm.overrides.get('tables', {}).get(str(b['page']), ()))
        rows, tags = L.take_tags(b['items'], page.right)
        if tags: b['tag'], b['items'] = tags[0][0], rows
        b['table'] = T.read(asm, page, b['items'], b['region'])
        if info['name'] == 'sounding' and b['page'] in (13, 14, 16, 17, 27, 29, 38, 47, 59):
            b['table']['rowhead'] = True
            if b['page'] == 14:
                b['table']['rows'][0][0] = [dict(s='pairs (start, delay)', f='rm')]
        order[b['page']] = order.get(b['page'], -1) + 1
        for n, row in asm.overrides.get('joined', {}).get(str(b['page']), ()):
            # Continuation lines that were read as a row of their own, checked by eye.
            if n != order[b['page']]: continue
            rows = b['table']['rows']
            rest = rows.pop(row)
            for above, cell in zip(rows[row], rest):
                if cell: asm.extend(above, cell)
            b['table']['doubtful'] = []
    found = [f for f in asm.formulas if f['tex'] is not None]
    problems = R.check([(f['tex'], f['style'], f['signature']) for f in found], workers=2)
    # Layout exceptions are tied to exact reconstructed notation and a
    # specific measured row displacement. A symbol error must never pass.
    for i, (formula, mismatch) in enumerate(zip(found, problems)):
        review = asm.overrides.get('rowSpacing', {}).get(formula['key'])
        if review and mismatch == review['height'] and hashlib.sha256(formula['tex'].encode()).hexdigest() == review['sha256']:
            problems[i] = None
    enlarged = asm.overrides.get('enlarged', {})
    accepted = lambda key: asm.overrides.get(key, {}).get('accept')
    problems = [None if p and (accepted(f['key']) or p.startswith('size') and str(f['page']) in enlarged) else p for f, p in zip(found, problems)]
    ledger = [dict(key=f['key'], page=f['page'], box=f['box'], style=f['style'], tex=f['tex'], aligned=f.get('aligned', False), override=f.get('override', False), problem=None if p and p.startswith('space') and f.get('aligned') else p) for f, p in zip(found, problems)]
    ledger += [dict(key=f['key'], page=f['page'], box=f['box'], style=f['style'], tex=None, problem='unread: ' + f['error']) for f in asm.formulas if f['tex'] is None]
    # Every painted item must belong to exactly one block.
    lost = {}
    for n in range(first, last + 1):
        items = asm.source.page(n)[0]
        have = Counter(asm.used.get(n, []))
        missing = [i for i in items if i.id not in have and not (i.name == 'square' and i.cls == 'am')]
        if missing: lost[n] = ''.join(i.name if len(i.name) < 3 else '~' for i in missing)[:80]
    WORK.mkdir(parents=True, exist_ok=True)
    (WORK / f'{id}-{first:04d}-{last:04d}.pkl').write_bytes(pickle.dumps(dict(first=first, last=last, blocks=tidy(out), ledger=ledger, notes=asm.notes, lost=lost), 5))
    bad = [l for l in ledger if l['problem']]
    print(id, first, last, 'blocks', len(out), 'formulas', len(ledger), 'to review', len(bad), 'pages with unassigned glyphs', len(lost), 'notes', len(asm.notes), round(time.time() - t, 1), 's')


def walk_raw(blocks):
    for b in blocks:
        yield b
        for k in ('blocks',):
            if isinstance(b.get(k), list): yield from walk_raw(b[k])
        if b['type'] == 'list': yield from walk_raw(b['items'])



# ---- joining the ranges into one document

WORD = re.compile(r"[^\W\d_]+(?:['’][^\W\d_]+)?")


def texts(value):
    """Every list of inline nodes in a block tree."""
    if isinstance(value, dict):
        for v in value.values(): yield from texts(v)
    elif isinstance(value, list):
        if value and isinstance(value[0], dict) and ('s' in value[0] or 'm' in value[0]): yield value
        for v in value: yield from texts(v)


def vocabulary(trees):
    """Counts of words and hyphenated words that no line end has split."""
    count = Counter()
    for tree in trees:
        for nodes in texts(tree):
            line = ''.join(n.get('s', ' ') if 'm' not in n else ' ' for n in nodes)
            line = re.sub(r'\S*-\u2060\S*', ' ', line)
            count.update(w.lower() for w in re.findall(r"[^\W\d_]+(?:-[^\W\d_]+)*", line))
    return count


def dehyphenate(tree, count, log):
    for nodes in texts(tree):
        for n, node in enumerate(nodes):
            if '\u2060' not in node.get('s', ''): continue
            def settle(m):
                a, b = m[1], m[2]
                last, first = re.split(r'-', a)[-1], re.split(r'-', b)[0]
                closed, open_ = count[(last + first).lower()], count[(last + '-' + first).lower()]
                whole = count[(a + '-' + b).lower()]
                if whole > open_: open_ = whole
                keep = open_ > closed or not closed and not open_ and (last[:1].isupper() and first[:1].isupper() or min(count[last.lower()], count[first.lower()]) > 3 and len(first) > 3)
                if not closed and not open_ or closed and open_: log.append((a + '|' + b, closed, open_, 'kept' if keep else 'joined'))
                return a + ('-' if keep else '') + b
            text = node['s']
            if text.endswith('-\u2060'):
                # The second half carries another font, a link or a page mark.
                k = next((j for j in range(n + 1, len(nodes)) if nodes[j].get('s')), None)
                if k is not None:
                    tail = re.match(r"[\w’'-]+", nodes[k]['s'])
                    head = re.search(r"([\w’'-]+)-\u2060$", text)
                    if tail and head:
                        joined = settle(re.match(r'(.*)\|(.*)$', head[1] + '|' + tail[0]))
                        node['s'] = text[:head.start()] + (head[1] + '-' if joined.startswith(head[1] + '-') else head[1])
                        text = node['s']
                node['s'] = node['s'].replace('\u2060', '')
            node['s'] = re.sub(r"([\w’'-]+)-\u2060([\w’'-]+)", settle, node['s']).replace('\u2060', '')



def flat(nodes): return ''.join(n.get('s', '') if 'm' not in n else '$' + n['m'] + '$' for n in nodes).strip()


def slugify(text):
    text = re.sub(r'\$[^$]*\$', ' ', text).lower().replace('’', '').replace('é', 'e')
    return re.sub(r'[^a-z0-9]+', '-', text).strip('-')


def strip_number(nodes):
    nodes = [dict(n) for n in nodes]
    m = re.match(r'((?:\d+|[A-Z])(?:\.\d+)*)\s+', nodes[0].get('s', '')) if nodes else None
    if not m: return '', nodes
    nodes[0]['s'] = nodes[0]['s'][m.end():]
    return m[1], [n for n in nodes if n.get('s') != '']


def merge(files):
    """Ranges in order. A paragraph, proof or list cut by a range end does not occur: ranges begin at chapters."""
    blocks, ledger, notes = [], [], []
    for f in files:
        d = pickle.loads(f.read_bytes())
        assert not d['lost'], d['lost']
        blocks += d['blocks']; ledger += d['ledger']; notes += d['notes']
    return blocks, ledger, notes


def join(id):
    info = SOURCES[id]
    about = pickle.loads((ROOT / info['name'] / 'about.pkl').read_bytes())
    files = sorted(WORK.glob(id + '-????-????.pkl'))
    spans = [tuple(map(int, f.stem.split('-')[-2:])) for f in files]
    assert spans[0][0] == info['body'][0] and spans[-1][1] == info['body'][1] and all(b[0] == a[1] + 1 for a, b in zip(spans, spans[1:])), spans
    body, ledger, notes = merge(files)
    import back as K
    asm = A.Assembler(Pages(info['name']), about, info['indent'], info['book'], overrides(id))
    units = []
    def unit(slug, title, number='', group='', page=None, kind='section', dest=()):
        assert slug not in {u['slug'] for u in units}, slug
        u = dict(slug=slug, title=title, number=number, group=group, first=page, last=page, kind=kind, dest=list(dest), blocks=[])
        units.append(u)
        return u
    word = lambda s, f='rm': [dict(s=s, f=f, h=None, up=False)]
    # ---- front matter
    if info['book']:
        FRONT = 'Front matter'
        u = unit('title-page', word('Title page'), group=FRONT, page=1, dest=['cover.0', 'title.0', 'Doc-Start'])
        u['blocks'] = [dict(type='cover', page=1)]
        asm.prose = True
        front = asm.run(4, 4)
        asm.prose = False
        front += asm.run(5, 8) + asm.run(11, 11)
        for b in front:
            if b['type'] == 'heading' and b['level'] in ('title', 'section'):
                name = flat(b['nodes'])
                if name == 'Using the technical appendices':
                    g = unit('at-a-glance', word('At a glance'), group=FRONT, page=9, dest=['chapter*.5', 'chapter*.6'])
                    g['blocks'] = [dict(type='entries', style='glance', page=9, entries=K.contents(asm, 9, 10))]
                    g['last'] = 10
                unit(slugify(name), b['nodes'], group=FRONT, page=b['page'], dest=b['dest'])
            else: units[-1]['blocks'].append(b)
        for slug, title, a, z, style, dest in (('contents', 'Contents', 12, 31, 'contents', ['contents.0', 'chapter*.8']), ('list-of-figures', 'List of figures', 32, 33, 'figures', ['figlist.0', 'chapter*.9']), ('list-of-tables', 'List of tables', 34, 34, 'tables', ['tablist.0', 'chapter*.10'])):
            u = unit(slug, word(title), group=FRONT, page=a, dest=dest)
            u['last'] = z
            u['blocks'] = [dict(type='entries', style=style, page=a, entries=K.contents(asm, a, z))]
    elif info['name'] == 'sounding':
        # The title, author and DOI are in the reader header. The abstract
        # shares the opening sheet with the first part of the printed TOC.
        p = A.Page(asm.source, 1)
        u = unit('abstract', word('Abstract'), page=1, dest=['abstract.1', 'Doc-Start'])
        for b in p.blocks:
            if not 260 < b[-1]['y'] < 446: continue
            assert b[0] == 'text'
            if b[-1]['x0'] > 100:
                u['blocks'].append(dict(type='p', nodes=[], page=1))
            asm.extend(u['blocks'][-1]['nodes'], asm.inline(b[2], p)[0])
        assert len(u['blocks']) == 3
        u = unit('contents', word('Contents'), page=1, dest=['section*.1'])
        entries = [dict(page=1 if at <= 13 else 2, nodes=word(name), at=at, bold=depth==1,
                        to=link['nameddest']) for depth, name, at, link in about['toc'][1:]]
        u['blocks'] = [dict(type='entries', style='contents', entries=entries, page=1)]
        u['last'] = 2
    else:
        front = asm.run(2, 2)
        u = unit('abstract', word('Abstract'), page=2)
        skip = False
        for b in front:
            if b['type'] == 'heading' and flat(b['nodes']) in ('Abstract', 'Contents'): skip = flat(b['nodes']) == 'Contents'; continue
            if skip and b['type'] == 'p' and '. . .' in flat(b['nodes']): continue
            if b['type'] == 'table': b['table'] = T.read(asm, A.Page(asm.source, 2), b['items'], b['region'])
            u['blocks'].append(b)
    # ---- body
    group, label = '', None
    chapter = None
    for b in body:
        if b['type'] == 'heading' and b['level'] == 'label': label = b; continue
        if b['type'] == 'heading' and b['level'] == 'title':
            assert label, b
            words, dest = flat(label['nodes']), label['dest'] + b['dest']
            key = next(d for d in dest if d.split('.')[0] in ('part', 'chapter', 'appendix'))
            kind, number = key.split('.')
            if kind == 'part':
                part = 'Part ' + ['', 'I', 'II', 'III', 'IV'][int(number)] + '. ' + flat(b['nodes'])
                group, chapter = part, None
                unit('part-' + number, b['nodes'], ['', 'I', 'II', 'III', 'IV'][int(number)], part, b['page'], 'part', dest)
            else:
                chapter = number
                name = ('Appendix ' if kind == 'appendix' else 'Chapter ') + number
                group = name + '. ' + flat(b['nodes'])
                unit(slugify(name), b['nodes'], number, group, label['page'], kind, dest)
            units[-1]['label'] = words
            label = None
            continue
        if b['type'] == 'heading' and b['level'] == 'section':
            number, nodes = strip_number(b['nodes'])
            appendix = any(d.startswith('appendix.') for d in b['dest'])
            if number: slug = ('appendix-' if appendix else 'section-') + slugify(number)
            elif chapter: slug = ('appendix-' if chapter.isalpha() else 'chapter-') + chapter.lower() + '-' + slugify(flat(nodes))
            else: slug = {'contributions-and-verification': 'contributions'}.get(slugify(flat(nodes)), slugify(flat(nodes)))
            if slug == 'references': break
            unit(slug, nodes, number, group, b['page'], 'section' if number else 'extra', b['dest'])
            continue
        units[-1]['blocks'].append(b)
    # ---- back matter
    BACK = 'References and indexes' if info['book'] else ''
    refs = K.references(asm, *info['refs'])
    at = [d for d in about['destinations'] if d.startswith(('appendix*', 'section*')) and about['destinations'][d][0] == info['refs'][0]]
    u = unit('references', word('References'), group=BACK, page=info['refs'][0], dest=[max(at, key=lambda d: about['destinations'][d][2])])
    if info['name'] == 'sounding': u['dest'] = at
    u['last'] = info['refs'][1]
    u['blocks'] = [dict(type='references', page=info['refs'][0], entries=refs)]
    if info['book']:
        u = unit('notation-index', word('Notation index'), group=BACK, page=2651, dest=['appendix*.646'])
        for b in asm.run(2651, 2657):
            if b['type'] == 'heading' and b['level'] == 'title': continue
            if b['type'] == 'table': b['table'] = T.read(asm, A.Page(asm.source, b['page']), b['items'], b['region'])
            u['blocks'].append(b)
        intro, entries = K.guide(asm, 2658, 2671)
        u = unit('principal-results', word('Guide to principal results'), group=BACK, page=2658, dest=['appendix*.659'])
        u['last'] = 2671
        u['blocks'] = [dict(type='p', nodes=intro, page=2658), dict(type='entries', style='guide', page=2658, entries=entries)]
        u = unit('subject-index', word('Subject index'), group=BACK, page=2672, dest=['section*.661'])
        u['last'] = about['pages'] if isinstance(about['pages'], int) else 2688
        u['blocks'] = [dict(type='index', page=2672, entries=K.index(asm, 2672, 2688))]
    # ---- check the formulas read here
    found = [f for f in asm.formulas if f['tex'] is not None]
    problems = R.check([(f['tex'], f['style'], f['signature']) for f in found], workers=4)
    for f, p in zip(found, problems):
        if p and p.startswith('space') and f.get('aligned'): p = None
        if p and not asm.overrides.get(f['key'], {}).get('accept'): print('front or back formula', f['key'], p, f['tex'][:80])
        ledger.append(dict(key=f['key'], page=f['page'], box=f['box'], style=f['style'], tex=f['tex'], aligned=f.get('aligned', False), override=f.get('override', False), problem=p))
    for f in asm.formulas:
        if f['tex'] is None: print('unread', f['key'], f['error'])
    units = tidy(units)
    log = []
    # The earlier three publications share a vocabulary. A later paper in
    # the cache must not change their printed line-end decisions.
    vocab_files = files if info['name'] == 'sounding' else (f for f in WORK.glob('*-????-????.pkl') if not f.name.startswith('sounding-the-source-'))
    count = vocabulary([pickle.loads(f.read_bytes())['blocks'] for f in vocab_files])
    for a, b in FIXED.items(): count[a] = b
    dehyphenate(units, count, log)
    for u in units:
        pages = [b['page'] for b in walk(u['blocks']) if b.get('page')] + [n['page'] for ns in texts(u['blocks']) for n in ns if 'page' in n and 's' not in n]
        if pages: u['last'] = max(pages + [u['last']]); u['first'] = u['first'] or min(pages)
    # ---- where each named destination lives
    where = {}
    offset = info.get('offset', 34 if info['book'] else 1)
    page_anchor = {}
    eqs, items, seen = [], [], set()
    for u in units:
        for d in u['dest']: where[d] = (u['slug'], '')
        if u['number'] and u['kind'] == 'section' and info['book']: where['section.' + u['number']] = (u['slug'], '')
        used = Counter()
        def name(base):
            used[base] += 1
            return base if used[base] == 1 else f'{base}-{used[base]}'
        def visit(blocks):
            for b in blocks:
                t = b['type']
                if t == 'heading':
                    number, nodes = strip_number(b['nodes'])
                    b['number'], b['nodes'] = number, nodes
                    b['id'] = name('sub-' + (number or slugify(flat(nodes)) or 'part'))
                    for d in b.get('dest') or []: where.setdefault(d, (u['slug'], b['id']))
                    if number and info['book']: where['subsection.' + number] = (u['slug'], b['id'])
                elif t == 'result':
                    b['id'] = name(b['kind'].lower() + '-' + b['number'])
                    if b.get('dest'): where[b['dest']] = (u['slug'], b['id'])
                elif t == 'proof': b['id'] = name('proof')
                elif t in ('figure', 'table'):
                    b['id'] = name(t + '-' + (b.get('number') or 'p' + str(b['page'])))
                    if b.get('dest'): where[b['dest']] = (u['slug'], b['id'])
                    if b.get('tag'):
                        b['eq'] = name('eq-' + b['tag'].strip('()')); eqs.append((b['page'], b['y'], b['tag'], u['slug'], b['eq']))
                elif t == 'eq':
                    b['id'] = name('display')
                    if b.get('tag'):
                        b['eq'] = name('eq-' + b['tag'].strip('()').replace('*', 'star')); eqs.append((b['page'], b['y'], b['tag'], u['slug'], b['eq']))
                elif t == 'item':
                    b['id'] = None; items.append((b['page'], b['y'], u['slug'], b))
                elif t == 'references':
                    for e in b['entries']: where[e['cite']] = (u['slug'], 'ref-' + str(e['number']))
                for k in ('blocks', 'items'):
                    if isinstance(b.get(k), list): visit(b[k])
        visit(u['blocks'])
    for d, (page, x, y) in about['destinations'].items():
        kind = d.split('.')[0]
        if kind in ('equation', 'AMS'):
            near = [e for e in eqs if e[0] == page and e[1] > y - 4]
            # Papers I and II use serial PDF object names. The book and
            # Sounding encode the printed number in the destination. A
            # coordinate match can pick a neighbour in stacked displays.
            named = [e for e in eqs if kind == 'equation' and e[2].strip('()') == d.split('.', 1)[1] and (info['book'] or info['name']=='sounding')]
            hit = named[0] if named else min(near, key=lambda e: e[1] - y) if near else None
            if hit: where[d] = (hit[3], hit[4])
        elif kind == 'page' and info['book'] and d.split('.')[1].isdigit():
            where[d] = ('@page', int(d.split('.')[1]) + offset)
        elif info['book'] and d=='section*.660':
            # This guide heading is inside an entries block. Its exact
            # physical page marker is a child of the heading in the reader.
            guide=next(u for u in units if u['slug']=='principal-results')
            assert page==2671 and any(e['page']==page and e['kind']=='head' and
                flat(e['nodes'])=='Results in the appendices' for b in guide['blocks']
                for e in b.get('entries',[]))
            where[d]=(guide['slug'],'p-'+str(page-offset))
        elif not info['book'] and kind=='section*' and d not in where and page==info['refs'][0]:
            # A typeset heading and its contents entry may be two separate
            # internal PDF destinations at the same lines of the same page.
            ref=next(u for u in units if u['slug']=='references')
            if any(abs(about['destinations'][name][2]-y)<16 for name in ref['dest']):
                where[d]=('references','')
    # Run-in headings and other marked places point to the block printed there.
    places = [(b['page'], b['y'], u['slug'], b) for u in units for b in walk(u['blocks']) if b.get('page') and b.get('y') is not None and b['type'] in ('p', 'heading', 'result', 'proof', 'eq', 'table', 'figure', 'item')]
    for d, (page, x, y) in about['destinations'].items():
        kind = d.split('.')[0]
        if d in where or kind in ('page', 'contents', 'edition', 'cite', 'equation', 'AMS') or kind == 'theorem': continue
        near = [q for q in places if q[0] == page and q[1] > y - 2] or [q for q in places if q[0] == page + 1]
        if not near: continue
        q = min(near, key=lambda q: (q[0], q[1]))
        if not q[3].get('id'): q[3]['id'] = 'at-' + slugify(d)
        where[d] = (q[2], q[3]['id'])
    # pages: the unit in which a physical page begins
    for u in units:
        for n in range(u['first'], u['last'] + 1): page_anchor.setdefault(n, u['slug'])
    for u in units:
        if u['first'] in page_anchor and page_anchor[u['first']] != u['slug']: pass
    lost = Counter()
    used_targets = set()
    for u in units:
        def lists():
            yield from texts(u['blocks']); yield u['title']
        for ns in lists():
            for n in ns:
                h = n.get('h')
                if not h: n.pop('h', None); continue
                if re.match(r'(https?|mailto):', h): n['h'] = h; continue
                if h in where:
                    s, a = where[h]
                    n['h'] = ['page', a] if s == '@page' else [s, a]
                else: lost[h] += 1; n.pop('h')
        for b in walk(u['blocks']):
            for e in b.get('entries', []):
                to = e.pop('to', None)
                if to:
                    if to in where and where[to][0] != '@page': e['go'] = list(where[to])
                    else: lost[to] += 1
    doc = dict(id=id, pages=(about['pages'] if isinstance(about['pages'], int) else len(about['pages'])), offset=offset, book=info['book'], units=units)
    from proofread import review
    review(doc, texts)
    audit(id).mkdir(parents=True, exist_ok=True)
    (audit(id) / 'edition.json.gz').write_bytes(gzip.compress(json.dumps(doc, ensure_ascii=False, separators=(',', ':')).encode('utf8'), 9, mtime=0))
    (WORK / (id + '.ledger.json')).write_text(json.dumps(dict(formulas=ledger, hyphens=log, notes=notes), ensure_ascii=False), 'utf8')
    print(id, 'units', len(units), 'formulas', len(ledger), 'open', sum(bool(l['problem']) for l in ledger), 'hyphens to review', len(log), 'links without a target', dict(lost.most_common(12)), 'equations', len(eqs))
    named = [d for d in about['destinations'] if d.split('.')[0] in ('theorem', 'section', 'subsection', 'subsection*', 'section*', 'chapter', 'part', 'appendix', 'figure', 'table', 'equation', 'cite') and d not in where]
    print('destinations without an anchor', len(named), named[:30])


# Line-end words that occur nowhere else in the three publications.
FIXED = {'2-component': 9, 'finite-per-prime': 9, 'bare-set': 9, 'size-144': 9, 'two-headed': 9, '24-element': 9, 'author-approved': 9, 'a1-realizable': 9, 'pre-and': 9}


if __name__ == '__main__':
    if sys.argv[1] == 'chunk': chunk(sys.argv[2], int(sys.argv[3]), int(sys.argv[4]))
    if sys.argv[1] == 'join': join(sys.argv[2])
