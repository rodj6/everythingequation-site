"""Repairs at prose/math and hyperlink boundaries, after glyph comparison.

The source ledger retains the measured fragments. Joining those fragments here
prevents line wraps, typography and overlapping PDF link boxes from creating
false mathematical operators, truncated links or split arguments.
"""
import re


def line(s):
    return dict(s=s, f="rm", up=False)


def sounding(nodes):
    out = []
    endings = {
        '25:490,644': '. The',
        '28:142,629': '. The larger eigenvalue of this two-by-two matrix gives',
        '45:291,249': '. For even',
        '49:294,530': '. An unreversed orthogonal archive makes',
        '55:472,562': ', and',
        '57:196,270': '. Using',
    }
    join = False
    for node in nodes:
        k = node.get('k')
        m = node.get('m', '')
        prev = out[-1] if out else {}
        if k in endings:
            stop = endings[k][0]
            node['m'] = m[:m.index(stop + r'\text{')]
            out.extend((node, line(endings[k])))
        elif k == '22:294,254':
            first, second = m.split(r'\operatorname{and}')
            out.extend((dict(node, m=first), line(' and '), dict(node, m=second)))
        elif k == '50:383,650':
            assert m.startswith(r'\operatorname{With}')
            out.extend((line('With '), dict(node, m=m[len(r'\operatorname{With}'):])) )
        elif k == '43:246,130':
            # Ref. 64 is on the previous line. The Hessian expression has
            # no citation in print, despite overlap with its annotation.
            node.pop('h', None)
            out.append(node)
        elif k in ('24:229,522', '45:194,237'):
            prev['s'] = prev['s'].rstrip()
            node['m'] = prev['s'][-1] + m
            prev['s'] = prev['s'][:-1]
            out.append(node)
        elif m and join and re.match(r"^(?:=|-|\\le)", m):
            prev['m'] += m
            prev['k'] += '+' + k
            join = False
        elif prev.get('k') == '28:210,75' and node.get('s') == '1 ':
            assert node['f'] == 'bf'
            prev['m'] += r'\mathbf{1}'
            join = True
        elif prev.get('m') and not node.get('h') and re.match(r'^\([01]\)', node.get('s', '')):
            prev['m'] += node['s'][:3]
            tail = node['s'][3:]
            join = not tail.strip()
            if not join:
                out.append(dict(node, s=tail))
        elif prev.get('m') in (r'\mathrm{A}',r'\mathrm{B}') and node.get('h') and node['h'] == prev.get('h'):
            assert node['s'].startswith('.')
            out[-1] = dict(node, s=prev['m'][-2]+node['s'])
        else:
            join = False
            out.append(node)
    nodes[:] = out


def bibliography(nodes):
    """Preserve one printed address and one contiguous title per type run."""
    out = []
    for node in nodes:
        prev = out[-1] if out else {}
        if node.get('s') and prev.get('s') and node.get('h') == prev.get('h') and node.get('up') == prev.get('up'):
            if node.get('h') and prev['s'].strip().lower() in ('doi', 'arxiv') and node['f'] == 'tt':
                prev['s'] = prev['s'].rstrip() + ' ' + node['s'].lstrip()
                continue
            if node['f'] == 'tt' and prev.get('h') and isinstance(node['h'], str):
                prev['s'] = prev['s'].rstrip() + node['s'].lstrip()
                continue
            if prev['f'] == node['f'] == 'it':
                prev['s'] += node['s']
                continue
        out.append(node)
    nodes[:] = out


REL = re.compile(r'^(?:[=<>+*/^\-]|\\(?:le|ge|ne|neq|to|leq|geq|times|in|sim|mapsto|mid|cdot)\b)')
OP = re.compile(r'(?:[=<>+/(*\-]|\\(?:le|ge|ne|neq|to|leq|geq|times|in|sim|mapsto|mid|cdot))$')
CHECKS = {1310: r'\nu', 2181: 'H', 2183: 'H', 2184: 'b', 2188: 'H', 2189: 'b', 2191: ('B', 'H')}


def continuous_math(nodes):
    """Recombine detached upright digits, operators and checked letters.

    Never cross an annotation, source-page marker or prose word. Keep the
    original keys in order so a combined expression can be traced back to
    the individually measured pieces of print.
    """
    out = []
    for i, n in enumerate(nodes):
        if not n.get('s') or n.get('up') or n.get('h'):
            out.append(n)
            continue
        a = out[-1] if out and out[-1].get('m') and not out[-1].get('h') else {}
        z = nodes[i+1] if i+1 < len(nodes) and nodes[i+1].get('m') and not nodes[i+1].get('h') else {}
        s, u, v = n['s'], a.get('m',''), z.get('m','')
        if not (u or v):
            out.append(n)
            continue
        bridge = None
        # The caron is painted by a text font above a math-italic base.
        if s.endswith('ˇ'):
            page = int(z['k'].split(':')[0])
            assert v.startswith(CHECKS[page])
            base = r'\nu' if page == 1310 else v[0]
            z['m'] = r'\check{' + base + '}' + v[len(base):]
            if u:
                bridge = s[:-1].strip()
                assert bridge in ('[', '')
            else:
                s = s[:-1]
        elif n['f'] == 'bf' and s.strip() == '1' and u and s.startswith('1'):
            bridge = r'\mathbf{1}'
        elif n['f'] == 'rm':
            if u and (not s.startswith(' ') or OP.search(u)) and (hit := re.match(r'^ *((?:\(\d+\))+)', s)):
                u = a['m'] = u + hit[1]
                s = s[hit.end():]
                # Some falling-factorial subscripts follow a parenthesis.
                if v and (not s or not s.strip() and (REL.match(v) or v.startswith(('_','\\|',r'\le',r'\ge')))):
                    bridge = ''
            elif u and s.strip() == '#' and (v.startswith(r'\{') or OP.search(u)):
                bridge = r'\#'
            elif u and OP.search(u):
                if s.strip() in ('min','max','sin','cos','ln','log') and v:
                    bridge = '\\' + s.strip() + ' '
                elif s.strip() in (':','[2]','[8]') and v.startswith('='):
                    bridge = s.strip()
                elif hit := re.match(r'^ *((?:\[\d+\]|\d+(?:\.\d+)?))(?=[,. ]|$)',s):
                    a['m'] = u + hit[1]
                    s = s[hit.end():]
                    if not s.strip() and REL.match(v):
                        bridge = ''
            if bridge is None and REL.match(v) and (hit := re.search(r'(?<![\w.])(\(?\d+) *$',s)):
                s = s[:hit.start()]
                if u and (not s or not s.strip() and OP.search(u)):
                    bridge = hit[1]
                else:
                    z['m'] = hit[1] + v
        if not s and bridge is None and u and z:
            bridge = ''
        if bridge is not None:
            assert a
            if z:
                z['m'] = a['m'] + bridge + z['m']
                z['k'] = a['k'] + '+' + z['k']
                out.pop()
            else:
                a['m'] += bridge
        elif s:
            n['s'] = s
            out.append(n)
    nodes[:] = out


def captions_and_references(doc, texts):
    """A centred caption is occasionally painted like a display. Two short
    cross-references on their own line have the same property. Preserve all
    earlier display and table URLs, including old links from outside the site.
    """
    if doc['id'] == 'heat-ratio-law':
        captions = {
            'section-10': (28, 'display', '1', 'An unlabelled signed law, displayed by symmetry.'),
        }
    elif doc['book']:
        captions = {
            'section-2-2': (46, 'display-4', '2.1', 'Three worlds and a supplementary reading'),
            'section-10-9': (394, 'display-12', '10.1', 'Search on every annihilator'),
            'section-10-10': (396, 'display-3', '10.2', 'Exhaustion of the graph menu'),
            'section-12-8': (464, 'display', '12.2', 'An unlabelled signed law, displayed by symmetry.'),
        }
    else:
        return
    refs = {
        'section-8-7': ('315:67,126', ' ', '(2.11)–(2.12)', '].', None),
        'section-11-3': ('408:58,510', ' (', '11.4', ').', ['section-11-3', 'eq-11.4']),
        'section-12-7': ('464:58,180', ' (', '12.11', ').', ['section-12-3', 'eq-12.11']),
        'section-16-36': ('729:67,695', ' (§', '16.13', '', ['section-16-13', '']),
        'section-39-15': ('2353:94,639', ' of §', '39.4.1', '.', ['section-39-4', 'sub-39.4.1']),
    } if doc['book'] else {}
    aliases = {}
    # Each page starts with a frequency count. The caption *below* that
    # count introduces the following table, which gives eigenvalues by spin.
    spin = {1361: '26.1', 2605: 'D.2'} if doc['book'] else {}
    def tables_on(page,blocks):
        for b in blocks:
            if b['type']=='table' and b['page']==page:yield b
            for key in ('items','blocks'):
                if isinstance(b.get(key),list):yield from tables_on(page,b[key])
    def amend(slug, blocks):
        for i,b in enumerate(blocks):
            if slug=='section-7-2' and b.get('id')=='display-8':
                assert r'\text{map }(7.1)' in b['tex']
                b['mapRef']=['section-7-2','eq-7.1']
            if b['type']=='eq' and slug in captions and b['id']==captions[slug][1]:
                page,anchor,number,title=captions.pop(slug)
                assert b['page']==page and b['tex'].startswith(r'\text{Table }'+number)
                plain=re.sub(r'\\(?:text|mathrm)|[{} ]','',b['tex']).replace(':','')
                assert plain == ('Table'+number+title).replace(' ','')
                t=next(v for v in blocks if v.get('id')=='table-p'+str(page))
                old=t['id']
                t.update(number=number,id='table-'+number,caption=[line(title)],aliases=[old,anchor])
                aliases[slug,old]=aliases[slug,anchor]=t['id']
                blocks.pop(i)
                break
            if b['type']=='eq' and slug in refs and b['keys'][0]==refs[slug][0]:
                _,start,text,stop,link=refs.pop(slug)
                assert i>0 and blocks[i-1]['type']=='p'
                assert b['page']==blocks[i-1]['page'] or any(n.get('page')==b['page'] for n in blocks[i-1]['nodes'])
                tag=dict(line(text),alias=b['id'])
                if link:tag['h']=link
                blocks[i-1]['nodes'].extend([line(start),tag])
                if slug=='section-16-36':
                    blocks[i-1]['nodes'].extend([line(' and §'), dict(line('16.9'),h=['section-16-9','']),line(').')])
                else:blocks[i-1]['nodes'].append(line(stop))
                blocks.pop(i)
                break
            for k in ('blocks','items'):
                if b.get(k):amend(slug,b[k])
    for u in doc['units']:
        if u['slug'] in captions or u['slug'] in refs:amend(u['slug'],u['blocks'])
        if u['slug']=='section-7-2' and doc['book']:amend(u['slug'],u['blocks'])
        for page in list(spin):
            if not (u['first'] <= page <= u['last']):continue
            tables=list(tables_on(page,u['blocks']))
            if not tables:continue
            counts,values=tables
            number=spin.pop(page)
            assert counts['number']==number and values['id']=='table-p'+str(page)
            assert counts['table']['rows'][0][0][0]['m']=='n'
            assert 'Even' in str(values['table']['rows'][0]) and 'Odd' in str(values['table']['rows'][0])
            old=values['id']
            values.update({k:counts.pop(k) for k in ('id','number','caption','dest')})
            counts['id']=old+'-frequencies'
            values['aliases']=[old]
            aliases[u['slug'],old]=values['id']
            if page==2605:
                # A page break joined the last line before the unlabelled
                # frequency count to the commentary that follows that count.
                start,first,second=u['blocks'][:3]
                assert first is counts and second is values
                nodes=start['nodes']
                cut=next(i for i,n in enumerate(nodes) if n.get('page')==2605)
                assert nodes[cut-1]['s'].endswith('needed. ') and nodes[cut+1]['s']=='On reversal sign '
                u['blocks'].insert(2,dict(type='p',page=2605,y=190,nodes=nodes[cut+1:]))
                nodes[cut-1]['s']=nodes[cut-1]['s'].rstrip()
                del nodes[cut:]
    assert not spin, spin
    assert not captions and not refs, (captions,refs)
    for nodes in texts(doc['units']):
        for n in nodes:
            h=n.get('h')
            # The PDF annotation of the preceding line touches the top of
            # a radical or summation sign. Keep the actual citation alone.
            if n.get('k') in ('531:337,434','1166:241,608','1993:90,213','2185:150,245'):
                n.pop('h',None)
            if isinstance(h,list) and tuple(h) in aliases:
                n['h']=[h[0],aliases[tuple(h)]]
            if n.get('m') and isinstance(h,list) and re.fullmatch(r'\\mathrm\{[BCDE]\}',n['m']) and h[1].startswith('eq-'):
                i=nodes.index(n)
                if i+1<len(nodes) and nodes[i+1].get('h')==h and nodes[i+1].get('s','').startswith('.'):
                    nodes[i+1]['s']=n['m'][-2]+nodes[i+1]['s']
                    nodes[i]=line('')


def numbered_items(units):
    """Match the exceptional Item destinations against the printed lists.

    Four short conditions occupy whole lines by themselves. Their display
    anchors predate this repair. Keep them on the mathematics, with the
    enumeration outside the expression, as on the original page.
    """
    sections = {u['slug']: u['blocks'] for u in units}
    def entry(no, label, body):
        return dict(type='item', id='at-item-' + str(no), label=label,
                    page=body['page'], y=body['y'], blocks=[body])
    def statement(section, number):
        return next(b['blocks'] for b in sections['section-' + section]
                    if b['type'] == 'result' and b['number'] == number)

    # The paragraph containing both options has the first anchor. The second
    # anchor landed on the paragraph explaining both options.
    blocks = sections['section-3-6']
    j = next(i for i, b in enumerate(blocks) if b.get('id') == 'at-item-11')
    a, following = blocks[j:j+2]
    assert following['id'] == 'at-item-12'
    assert following['nodes'][0]['s'].startswith('The cross identifications')
    del following['id'], a['id']
    ns = a['nodes']
    assert ns[0]['s'] == '(A) Merge ' and ns[9]['k'] == '93:74,484' and ns[9]['m'] == r'(\mathrm{B})'
    ns[0]['s'] = 'Merge '
    ns[8]['s'] = ns[8]['s'].rstrip()
    ns[10]['s'] = ns[10]['s'].lstrip()
    b = dict(a, nodes=ns[10:], y=484.)
    a['nodes'] = ns[:9]
    blocks[j] = dict(type='list', items=[entry(11, '(A)', a), entry(12, '(B)', b)])

    blocks = statement('16-11', '16.14')
    first = blocks.pop(0)
    assert first['nodes'][0]['s'].startswith('1. Recognize objects')
    assert blocks[0]['items'][0]['id'] == 'at-item-91'
    first['nodes'][0]['s'] = first['nodes'][0]['s'][3:]
    blocks[0]['items'].insert(0, entry(90, '1.', first))

    for section, number, index, no, label, key, prefix, value in (
        ('25-21','25.33',0,220,'1.','1313:81,493',r'1\text{\textit{.}}',r'4\mid r'),
        ('27-10','27.27',2,231,'3.','1405:81,687',r'3\text{\textit{.}}',r'\mathbb{E}\langle w,z\rangle=a^{2}'),
        ('37-3','37.4',1,321,'(b)','2264:67,274',r'(\mathrm{b})',r'\rho>1/3'),
        ('46-8','46.19',0,381,'(i)','2527:78,272',r'(\mathrm{i})',r"\mathcal{T}(A)\subseteq\mathcal{T}(A')"),
    ):
        blocks = statement(section, number)
        if index:
            eq = blocks[1]['items'][index-1]['blocks'].pop()
        else:
            eq = blocks.pop(1)
        stop = r'\text{\textit{.}}'
        assert eq['type'] == 'eq' and eq['keys'] == [key] and eq['tex'] == prefix + value + stop
        eq['tex'] = value + stop
        blocks[1]['items'].insert(index, entry(no, label, eq))

    # The destination for the second condition is level with the baseline
    # of the first. Both originally resolved to item 313.
    lst = next(b for b in sections['section-36-2'] if b.get('type') == 'list'
               and b['items'][0].get('id') == 'at-item-313')
    second = lst['items'][1]
    assert not second.get('id') and second['page'] == 2233 and second['label'] == '2.'
    second['id'] = 'at-item-314'

    blocks = sections['section-46-6']
    j = next(i for i, b in enumerate(blocks) if b.get('id') == 'at-item-374')
    ns = blocks[j]['nodes']
    assert len(ns) == 49 and ns[46]['s'].startswith('U4. Each square')
    assert [ns[k]['m'] for k in (0,5,22)] == [r'\mathrm{U}1.S', r'\mathrm{U}2', r'\mathrm{U}3']
    ns[0]['m'] = 'S'
    ns[46]['s'] = ns[46]['s'][4:]
    for k in (6,23):
        assert ns[k]['s'].startswith('. ')
        ns[k]['s'] = ns[k]['s'][2:]
    options = []
    for i, (a, z, y) in enumerate(((0,5,282.), (6,22,309.), (23,46,364.), (46,49,431.))):
        ns[z-1]['s'] = ns[z-1]['s'].rstrip()
        paragraph = dict(type='p', page=2517, y=y, nodes=ns[a:z], cont=False)
        options.append(entry(374+i, 'U' + str(1+i) + '.', paragraph))
    blocks[j] = dict(type='list', items=options)


def review(doc, texts):
    if doc['book']:
        # The cover, half-title and title leaf share a single reading unit.
        title = doc['units'][0]
        assert title['slug'] == 'title-page'
        title['last'] = 3
    if doc['id'] == 'sounding-the-source':
        for nodes in texts(doc['units']):
            sounding(nodes)
    else:
        if doc['id']=='heat-ratio-law':
            guide=next(b for b in doc['units'][0]['blocks'] if b.get('id')=='table-p2')
            assert len(guide['table']['rows'])==9
            guide['table']['rowhead']=True
        from seams import stitch
        for nodes in texts(doc['units']):
            continuous_math(nodes)
            stitch(nodes)
        captions_and_references(doc, texts)
        from reflow import move_displays
        move_displays(doc,line)
        if doc['book']:
            numbered_items(doc['units'])
    for unit in doc['units']:
        if unit['slug'] == 'references':
            for block in unit['blocks']:
                for entry in block.get('entries', []):
                    bibliography(entry['nodes'])
