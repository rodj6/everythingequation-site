"""Print-position corrections checked against the physical pages.

An isolated tall glyph at the right margin can be assigned a line of its
own, before the line it actually ends. Verify both neighboring phrases, keep
the measured piece keys, and leave the original public display ID in place.
"""
def move_displays(doc, line):
    if not doc['book']: return
    right_end = {
        '787:476,680': (' all ', 'subset sums', False),
        '1147:488,479': (', by testing all ', 'triples.', True),
        '1597:452,627': (' derivatives but only ', 'coefficients.', False),
        '2503:484,510': (' for variables or ', 'for sharing.', False),
    }
    tail = {'201:67,683': ('0\\le\\alpha<','1/3'), '2597:67,571': ('d\\ge','(4s-1)/(3(1-s))')}
    join = {'893:68,577','1291:68,471','1491:452,650','2175:479,457'}
    split = {'408:59,673','2106:87,262'}
    expected=set(right_end)|set(tail)|join|split|{'534:121,687'}
    def attach(n,other,tex,prepend=False):
        assert 'm' in n and 'h' not in n and not n.get('alias')
        parts=[n['k'],other['keys'][0]]
        if prepend:parts.reverse()
        n.update(k='+'.join(parts),m=tex,alias=other['id'])
    def amend(blocks):
        for b in list(blocks):
            for k in ('blocks','items'):
                if b.get(k):amend(b[k])
            if b.get('type')!='eq':continue
            key=b['keys'][0]
            if key not in expected:continue
            expected.remove(key)
            pos=blocks.index(b)
            assert pos>0 and not b.get('tag')
            left=blocks[pos-1]['nodes']
            if key in split:
                # The last few words of the first sentence and the subsequent
                # display were typeset as a single two-line equation.
                assert len(b['keys'])==2 and left[-1].get('m') in ('P(z)=','D=')
                first,real=b['tex'].split(r' \\ ')
                assert (key.startswith('408:') and '1+z+2z^{2}' in first and 'Z(' in first and r'\text{ and}' in first) or (
                        key.startswith('2106:') and 'b_{1}-f>0' in first and r'\text{ have}' in first)
                left[-1]['m']+=('1+z+2z^{2},\\ Z(\\log 2)=2' if key.startswith('408:') else 'b_{1}-f>0,\\ X=b_{1}+f,\\ Y=2m,')
                left[-1]['k']+='+'+b['keys'].pop(0)
                left.append(line(' and' if key.startswith('408:') else ' have'))
                b['tex']=real.removeprefix(r'&\qquad ').split(r'\end{')[0].strip()
                continue
            if key=='534:121,687':
                assert b['keys']==['534:121,687','534:89,681'] and 'W_{j}^{100}' in b['tex']
                assert blocks[pos+1]['tex'].startswith('E_{B}=')
                a=blocks[pos+2]['nodes']
                assert [a[0]['m'],a[1]['s'].strip(),a[2]['m']]==['0,','otherwise',',']
                b['tex']=r'e_{j}=\begin{cases}(2-1/W_{j})/j^{2},&j\ge W_{j}^{100},\\0,&\text{otherwise},\end{cases}'
                b['keys']=['534:89,681','534:121,687',a[0]['k'],a[2]['k']]
                del a[:3]
                continue
            if key in tail:
                start,end=tail[key]
                assert left[-1].get('m')==start and b['tex'].startswith(end)
                attach(left[-1],b,start+end)
                left.append(line('.'))
                blocks.pop(pos)
                continue
            right=blocks[pos+1]['nodes']
            if key in right_end:
                before,after,separate=right_end[key]
                index=next(i for i,n in enumerate(right) if n.get('s')==before)
                assert right[index+1]['s'].startswith(after) and b['tex'].startswith(r'\tbinom')
                right[index+1]['s']=' '+right[index+1]['s']
                right.insert(index+1,dict(k=key,m=b['tex'],alias=b['id']))
                if separate:
                    blocks.pop(pos)
                    continue
            elif key=='893:68,577':
                assert left[-1]['m']==r'G(r)\ =' and right[0]['m']==r'e^{-\pi n^{2}r^{2}}'
                attach(left[-1],b,r'G(r)=\sum_{n\in\mathbb{Z}}'+right[0]['m'])
                left[-1]['k']+='+'+right.pop(0)['k']
                left.extend(right)
                del blocks[pos:pos+2]
                continue
            elif key=='1291:68,471':
                assert right[0]['m'].startswith('=E_{12}') and '-1/t' in b['tex']
                attach(right[0],b,b['tex'].strip()+right[0]['m'],True)
            elif key=='1491:452,650':
                n=next(v for v in right if v.get('k')=='1491:430,650')
                assert n['m']=='S=' and '2+x' in b['tex']
                attach(n,b,'S='+b['tex'].strip())
            elif key=='2175:479,457':
                assert right[1]['m'].endswith('/(2)') and b['tex']==r'\mathop{\textstyle \sum\nolimits_{i}}d_{i}'
                attach(right[1],b,right[1]['m']+r'_{\sum_{i}d_{i}}')
            # Keep the restored formula at its true place in the paragraph.
            left.extend([line(' '),*right])
            del blocks[pos:pos+2]
    for u in doc['units']:amend(u['blocks'])
    assert not expected,expected
    restore_floats(doc)
    restore_arrays(doc)
    restore_tables(doc)
    restore_statements(doc)
    restore_centered_rows(doc)
    restore_openings(doc)

def restore_openings(doc):
    """At a physical break, indentation and spacing can disappear.

    Keep the existing IDs on the same text. A leading page marker moves
    to the new block's page field, so each sheet is still marked once.
    """
    headings={156,561,647,668,676,702,706,715,745,840,846,847,855,
              860,883,903,1017,1154,1171,1175,1249,1258,1286,1319}
    leadins={1615,1907,1910,1954,1982,2015,2034}
    italics={381,2436}
    bullets={1569,1648,1697,1699,1756}
    pending=headings|leadins|italics|bullets
    def split(blocks):
        for j,b in reversed(list(enumerate(blocks))):
            for name in ('blocks','items'):
                if b.get(name):split(b[name])
            if b['type']!='p':continue
            nodes=b['nodes']
            for i,n in reversed(list(enumerate(nodes))):
                page=n.get('page')
                if page not in pending or page<=b['page']:continue
                assert i>0 and set(n)=={'page'} and not b.get('mark')
                right=nodes[i+1:]
                if page in bullets:assert right[0]['m']==r'\triangleright'
                else:
                    assert right[0]['f']==('it' if page in italics else 'bf')
                    assert (page in headings)==(len(right)==1)
                if nodes[i-1].get('s'):nodes[i-1]['s']=nodes[i-1]['s'].rstrip()
                del nodes[i:]
                blocks.insert(j+1,dict(type='p',nodes=right,page=page,y=85.63,cont=False))
                pending.remove(page)
    for u in doc['units']:split(u['blocks'])
    assert not pending,pending

    # In these passages the author closes the reasoning without a square.
    # The bold heading starts a separate example, extension or application.
    # Keep it adjacent to the proof without attributing it to the statement.
    tails=[
        ('16-24','proof','Exact extension criterion',690),
        ('16-30','proof','A countable-module point',705),
        ('16-36','proof','A test at the first limit.',729),
        ('16-38','proof-2','What this rules out.',737),
        ('18-2','proof','Finite certificates.',801),
        ('18-3','proof','What remains common.',803),
        ('18-6','proof','Sharp scope.',822),
        ('18-7','proof','Related results.',827),
        ('18-8','proof-3','Stability and operations.',830),
        ('18-19','proof','A stronger error bound',855),
        ('18-19','proof-2','Consequence for a projected circuit',856),
    ]
    units={u['slug']:u for u in doc['units']}
    # The first proof paragraph on sheet 1304 inherits the italic face of
    # Theorem 25.31. The continuation on the new sheet is upright again.
    commuting=units['section-25-19']['blocks']
    position,=(i for i,x in enumerate(commuting) if x.get('id')=='theorem-25.31')
    claim=commuting[position]['blocks']
    assert claim[-2].get('id')=='display-6' and claim[-1]['page']==1304
    assert claim[-1]['nodes'][0]['s']=='Proof. '
    assert commuting[position+1]['nodes'][0]['s'].startswith('Thus the product of the signs')
    commuting.insert(position+1,claim.pop())
    for slug,anchor,label,page in tails:
        blocks=units['section-'+slug]['blocks']
        j,=(j for j,b in enumerate(blocks)if b.get('id')==anchor)
        proof=blocks[j]
        assert proof['type']=='proof' and not proof.get('qed')
        parts=proof['blocks']
        i,=(i for i,b in enumerate(parts)if b.get('page')==page and b.get('nodes')
            and b['nodes'][0].get('f')=='bf' and b['nodes'][0]['s'].startswith(label))
        assert i>0
        blocks[j+1:j+1]=parts[i:]
        del parts[i:]

def restore_centered_rows(doc):
    """Recover the centred conditions split by ordinary printed words.

    These locations were checked against the original baselines, margins
    and type. Retain the measured keys and all earlier display anchors.
    New anchors follow the highest existing display number in each unit.
    """
    import re
    positions={
        158:707,219:200,249:220,259:226,289:124,433:596,585:367,634:671,
        681:332,686:403,763:446,767:137,810:181,925:210,927:262,1037:479,
        1178:201,1182:194,1213:592,1262:522,1313:275,1442:124,1494:656,
        1503:330,1517:417,1579:512,1613:577,1615:621,1693:381,1787:318,
        1858:561,1888:654,1894:313,1919:327,1924:175,1926:586,1936:160,
        2025:683,2030:590,2037:528,2045:461,2053:272,2469:552,2569:671
    }
    remaining=set(positions.items())|{(1986,187),(1986,374),(2488,213)}
    indented={249,634,925,1787,1894,1926,2030,2045,2469}
    def text(nodes):
        out=[]
        for n in nodes:
            assert not n.get('h') and not n.get('alias')
            if n.get('m'):
                out.append(n['m'])
                continue
            s=n['s']
            assert not any(t in s for t in ('\\','{','}','$')),s
            if s.strip() in ('',':','.',',','(',')'):
                out.append(s.strip())
            elif n['f']=='sf':
                out.append(r'\mathsf{'+s+'}')
            elif n['f']=='it':
                out.append(r'\text{ \textit{'+s.strip()+'} }')
            else:
                out.append(r'\text{ '+s.strip()+' }')
        # Do not let a trailing command swallow the following variable.
        return ' '.join(t for t in out if t)
    def replace(arr):
        nonlocal counter
        for j in reversed(range(len(arr))):
            b=arr[j]
            for name in ('blocks','items'):
                if b.get(name):replace(b[name])
            # Margins alone made nine centred rows look like quotations.
            # Unwrap just the verified solitary displays, after recursion.
            if b.get('type')=='quote' and b.get('page') in indented:
                q,=b['blocks']
                assert q['type']=='eq' and q['page']==b['page'] and q['y']==b['y']
                assert set(b)=={'type','blocks','page','y'}
                arr[j]=q
                indented.remove(b['page'])
                continue
            if b.get('type')!='p':continue
            page=b.get('page')
            loc=page,round(b.get('y',0))
            if loc not in remaining:continue
            remaining.remove(loc)
            assert not any(b.get(k)for k in ('id','mark','cont','aliases'))
            if page==2488:
                # The four changes of quantifier order form a comparison.
                cells=[];keys=[]
                for i,t in enumerate(arr[j:j+4]):
                    assert t['type']=='p' and t['page']==page and round(t['y'])==[213,227,240,254][i]
                    nodes=t['nodes']
                    assert nodes[0]['s'].strip()==['Worst specified case','One universal question','Two predetermined','Known period'][i]
                    keys.extend(n['k'] for n in nodes if n.get('k'))
                    cells.append([[nodes[0]],[dict(m=text(nodes[1:]))]])
                arr[j:j+4]=[dict(type='table',page=page,y=b['y'],id='table-p2488',
                                sourceKeys=keys,region=[100,202,455,258],
                                table=dict(rows=cells,head=0,aligns=['l','l'],rowhead=True,spans=[],doubtful=[]))]
                continue
            nodes=b['nodes']
            keys=[k for n in nodes if n.get('k') for k in n['k'].split('+')]
            assert keys and all(k.startswith(str(page)+':')for k in keys),loc
            if page==1888:
                assert nodes[-1]['s'].strip()=='(2)'
                nodes=nodes[:-1]
            tex=text(nodes)
            if page==763:
                # The survival probability and visible masses form (17.1).
                q=arr[j+1]
                assert q.get('eq')=='eq-17.1' and tex.startswith('S_{r}(f)')
                q['tex']=(r'\begin{aligned} '+tex.replace('=',' & =',1)+r' \\ '+
                          q['tex'].replace('=',' & =',1)+r' \end{aligned}')
                q['keys']=keys+q['keys']
                q['y']=b['y']
                del arr[j]
                continue
            # The isolated word inside the second modular equality is a
            # string of letters. Keep the exact sequence from the page.
            if page==1503:
                tex=tex.replace(r', \text{ aaataaatataataatat }',r',\qquad\mathrm{aaataaatataataatat}')
            if page==2045:
                tex=tex.replace(r' to ( }',r' to }(').replace(r'\text{ 0) }','0)')
            counter+=1
            arr[j]=dict(type='eq',id='display-'+str(counter),page=page,y=b['y'],
                        keys=keys,tex=tex,tag='2' if page==1888 else None)
            if page==1888:arr[j]['eq']='eq-2'
    for u in doc['units']:
        ids=[b.get('id')or '' for b in nested(u['blocks'])]
        counter=max([1]+[int(k[8:])for k in ids if re.fullmatch(r'display-\d+',k)])
        replace(u['blocks'])
    assert not remaining,remaining
    assert not indented,indented

def restore_statements(doc):
    """Keep the condition, its qualification and the answer in one result.

    Bold italics, emphasized upright text inside italics and formula-only
    lines confuse the font-change heuristic. All IDs have been assigned
    before this pass. Preserve them when moving a paragraph across an edge.
    """
    lengths={'theorem-18.5':(811,1),'theorem-19.11':(895,2),
             'proposition-22.14':(1024,1),'theorem-32.2':(2053,4)}
    handled=set()
    for u in doc['units']:
        a=u['blocks']
        for i,b in list(enumerate(a))[::-1]:
            k=b.get('id')
            if k=='proposition-16.11':
                # Normal roman face resumes after the two conditions. The
                # example belongs with the discussion of the two branches.
                q=b['blocks'][-1]
                assert q['page']==645 and q['nodes'][0]['s']=='In particular '
                assert ''.join(n.get('s','') for n in q['nodes']).endswith('is observed separately.')
                assert b['blocks'][-2]['type']=='list'
                a.insert(i+1,b['blocks'].pop())
                handled.add(k)
            if k not in lengths:continue
            page,n=lengths[k]
            more=a[i+1:i+1+n]
            assert all(q['page']==page for q in more)
            if k=='theorem-18.5':
                assert more[0]['nodes'][0]['s'].startswith('In particular')
                assert a[i+2]['type']=='heading'
            elif k=='theorem-19.11':
                assert ''.join(t['s']for t in more[0]['nodes'])=='holds if and only if'
                assert more[1]['tex'].startswith('q=2,') and a[i+3]['type']=='proof'
            elif k=='proposition-22.14':
                assert more[0]['nodes'][1]['s'].startswith('no plane circle')
                assert a[i+2]['type']=='proof'
            elif k=='theorem-32.2':
                # The last of the three aligned fixed-class equations starts
                # farther left because its left side contains an intersection.
                m=more.pop(0)['nodes'][0]
                assert m['k']=='2053:118,613' and more[1]['eq']=='eq-32.1'
                assert more[-1]['nodes'][0]['s'].startswith('Thus ')
                d=b['blocks'][-1]
                assert d['id']=='display-4' and d['tex'].endswith(r'\end{aligned}')
                d['tex']=d['tex'].removesuffix(r'\end{aligned}')+r'\\ '+m['m'].replace('=',' & =')+r' \end{aligned}'
                d['keys'].append(m['k'])
            b['blocks'].extend(more)
            del a[i+1:i+1+n]
            handled.add(k)
    assert handled==set(lengths)|{'proposition-16.11'}

def restore_tables(doc):
    index={b['id']:b for u in doc['units'] for b in nested(u['blocks']) if b.get('type')=='table'}
    # In A3 the printed product continues on the following line. The
    # low dimensions and both factors refer to the same representation.
    t=index['table-p1011']['table']
    top,tail=t['rows'][-2:]
    assert top[0][0]['m']=='A_{3}' and not tail[0] and not top[2] and tail[2][0]['m']=='4,6'
    a=top[1][0]; b=tail[1][0]
    assert a['m'].endswith('(a+b+2)') and b['m'].startswith(r'\times(b+c+2)')
    a.update(m=a['m']+b['m'],k=a['k']+'+'+b['k'],last=b['last'])
    top[2]=tail[2]
    t['rows'].pop()
    t['rowhead']=True
    # These labels apply to several rows. Keep the continuing rows
    # below the same row header in HTML, and the printed blanks in Markdown.
    for name,runs in [
        ('table-5.2',[(4,2),(6,4),(10,8)]),
        ('table-p2256',[(3,2)]),('table-p2497',[(1,2),(3,2)])
    ]:
        t=index[name]['table']
        for start,count in runs:
            assert t['rows'][start][0] and all(not t['rows'][y][0] for y in range(start+1,start+count))
        t.update(rowhead=True,rowspans=[list(r) for r in runs])
    assert index['table-5.3']['table']['spans']==[[4,2,4]]
    index['table-5.3']['table']['spans']=[[4,2,5]]
    index['table-p987-2']['table']['rowhead']=True
    index['table-p2633']['table']['sideColumns']=[0,2]
    procedure=index['table-p481']['table']
    assert len(procedure['rows'])==10 and 'Recognize' in str(procedure['rows'][0]) and 'inadmissible' in str(procedure['rows'][-1])
    procedure.update(head=1,depths=[0,0,0,1,1,1,1,2,1,0])

def nested(blocks):
    for b in blocks:
        yield b
        for k in ('blocks','items'):
            if b.get(k):yield from nested(b[k])

def restore_arrays(doc):
    """Rows at different heights can belong to a common construction.
    Retain measured keys and replace spacing with the actual cell structure.
    Each branch is bound to the print coordinates and neighbouring text."""
    import re
    targets={93:224,176:215,218:166,220:209,227:82,1091:211,1369:167,1920:129,
             2004:73,2119:142,2156:94,2420:166,2501:188,2568:193,2597:211}
    pending=set(targets)
    def paragraph(b,nodes,i):
        return dict(type='p',page=b['page'],y=int(b['keys'][i].split(',')[1]),nodes=nodes,
                    sourceKeys=[b['keys'][i]])
    def words(s,italic=False):
        return dict(s=s,f='it' if italic else 'rm',up=False)
    def formula(s):return dict(m=s)
    def table(b,rows,aligns,head):
        assert all(len(r)==len(aligns) for r in rows) and len(rows)==len(b['keys'])
        return dict(type='table',page=b['page'],y=b['y'],id='table-p'+str(b['page']),
                    aliases=[b['id']],sourceKeys=b['keys'],
                    table=dict(rows=rows,head=head,aligns=list(aligns),rowhead=True,
                               spans=[],doubtful=[]))
    def replace(b,p):
        tex=b['tex'];assert tex.startswith(r'\begin{gathered} ') and tex.endswith(r' \end{gathered}')
        lines=tex[len(r'\begin{gathered} '):-len(r' \end{gathered}')].rsplit(r' \\ ',len(b['keys'])-1)
        assert len(lines)==len(b['keys']) and not b.get('tag') and not b.get('mark'), (p,lines)
        def display(i,suffix=''):
            return {**b,'tex':lines[i],'id':b['id']+suffix,'keys':[b['keys'][i]],'y':int(b['keys'][i].split(',')[1])}
        if p in (93,1091,2597):
            size=3 if p==93 else 6
            rows=[re.split(r'\\q?quad ',t) for t in lines]
            assert len(rows)==size and all(len(r)==size for r in rows)
            if size==6:
                assert [int(v) for r in rows for v in r]==[
                    116,42,128,31,46,63,170,98,111,21,132,125,287,60,335,74,94,153,
                    67,7,246,291,6,413,165,32,36,13,322,327,72,242,8,286,396,7]
            spec='ccc' if size==3 else 'rrrrrr'
            b['tex']=r'\begin{array}{'+spec+'} '+r' \\ '.join(' & '.join(row)for row in rows)+r' \end{array}'
        elif p==176:
            top,interval,bottom=lines
            assert interval==r'10^{-9}[n_{k},n_{k}+1],' and '154508497' in top and '12699112' in bottom
            b['tex']=interval+r'\qquad \begin{gathered} '+top+r' \\ '+bottom+r' \end{gathered}'
        elif p==1920:
            first,label,second=lines
            assert label=='(1)' and first.startswith(r'\mathrm{L}') and second.startswith(r'\mathrm{R}')
            b.update(eq='eq-1',tag='1',tex=r'\begin{array}{ll} '+first.replace(r'\quad ',' & ',1)
                     +r' \\ '+second.replace(r'\quad ',' & ',1)+r' \end{array}')
        elif p==2568:
            top,frame,bottom=lines
            assert frame==r'\Biggl\langle i,j,s\Bigg\vert \qquad \Biggr\rangle .'
            b['tex']=frame.replace(r'\qquad',r'\,\begin{gathered} '+top+r' \\ '+bottom+r' \end{gathered}\,')
        elif p in (218,220):
            tail=re.fullmatch(r'\\text\{\\textit\{Then \}\}(.+)\\text\{\\textit\{\.\}\}',lines[1])
            assert tail and len(lines)==2
            return [display(0),paragraph(b,[words('Then ',True),formula(tail[1]),words('.',True)],1)]
        elif p in (227,2004):
            assert len(lines)==2 and lines[0].startswith(r'\text{For }') and lines[0].endswith(',')
            return [paragraph(b,[words('For '),formula(lines[0][len(r'\text{For }'):-1]),words(',')],0),display(1)]
        elif p in (1369,2156):
            assert len(lines)==3
            pattern=r'\\text\{\\textit\{([^{}]+)\}\}'
            nodes=[words(t,True) if i%2 else formula(t) for i,t in enumerate(re.split(pattern,lines[1])) if t]
            assert nodes[0]['s']=='For ' and nodes[-1]['s']==(' let' if p==1369 else ',')
            return [display(0),paragraph(b,nodes,1),display(2,'-conclusion')]
        elif p in (2119,2420,2501):
            rows=[]
            for i,t in enumerate(lines):
                parts=re.split(r'\\q?quad ',t)
                if p==2119:
                    label,law=parts
                    name=['simple','split','scalar'][i]
                    assert name in label
                    rows.append([[words(name,True)],[formula(law)]])
                elif p==2420:
                    label,number=parts
                    assert number==['29','20','8','10','4','2','2'][i]
                    label=re.sub(r'\\text\{([^{}]+)\}',r'\1',label).strip()
                    assert '\\' not in label
                    rows.append([[words(label)],[words(number)]])
                elif not i:
                    assert all(v in t for v in ('budget','questions','index sets'))
                    rows.append([[words(s,True)] for s in ('budget','questions','index sets')])
                else:
                    label,questions,sets=parts
                    name=['','occurrences','variables','shared variables'][i]
                    assert label[0]==' tvs'[i] and name in label
                    rows.append([[formula(label[0]),words(' '+name,True)],[formula(questions)],[formula(sets)]])
            return [table(b,rows,{2119:'ll',2420:'lr',2501:'lll'}[p],int(p==2501))]
        else:raise AssertionError(p)
        return [b]
    def apply(blocks):
        for b in list(blocks):
            for k in ('blocks','items'):
                if b.get(k):apply(b[k])
            p=b.get('page')
            if b.get('type')!='eq' or p not in pending:continue
            if not b['keys'][0].startswith(f'{p}:{targets[p]},') or len(b['keys'])<2:continue
            i=blocks.index(b)
            blocks[i:i+1]=replace(b,p)
            pending.remove(p)
    for unit in doc['units']:apply(unit['blocks'])
    assert not pending,pending

def restore_floats(doc):
    """Four undivided paragraphs ran across a printed float. Preserve a
    complete sentence at each boundary and keep the discussion after it."""
    units={u['slug']:u for u in doc['units']}
    for slug,anchor,page,before,after,y in (
        ('section-34-14','figure-34.1',2197,'its normalization.','The discriminant calculation',85),
        ('section-42-2','figure-42.1',2416,'on the second.','The fraction of discriminating',364),
        ('section-42-5','figure-42.2',2422,'by inversion.','Only the last row',85),
        ('section-46-11','figure-46.2',2544,'in the next.','1–2 ',514),
    ):
        blocks=units[slug]['blocks']
        if slug=='section-42-5':
            proof=next(b for b in blocks if b['type']=='proof')
            assert proof['qed'] and proof['blocks'][-1]['id']=='table-p2421'
            blocks=proof['blocks']
        index=next(i for i,b in enumerate(blocks)if b.get('id')==anchor)
        p=blocks[index-1]
        assert p['type']=='p'
        ns=p['nodes']
        cut=next(i for i,v in enumerate(ns) if v.get('page')==page)
        assert ns[cut-1]['s'].rstrip().endswith(before) and ns[cut+1]['s'].startswith(after)
        tail=ns[cut+1:]
        ns[cut-1]['s']=ns[cut-1]['s'].rstrip()
        del ns[cut:]
        at=index+(2 if page==2422 else 1)
        # Five distinct numbered instructions below Figure 46.2.
        rows=[(0,y)]
        if page==2544:
            rows=[(next(i for i,n in enumerate(tail) if n.get('s')==s+' '),h)
                  for s,h in zip(['1–2','3–4','5–6','7–9','10–11'],[514,540,580,607,647])]
        for j,(i,h) in enumerate(rows):
            nodes=tail[i:rows[j+1][0] if j+1<len(rows) else len(tail)]
            nodes[-1]['s']=nodes[-1]['s'].rstrip()
            blocks.insert(at+j,dict(type='p',page=page,y=h,nodes=nodes))
