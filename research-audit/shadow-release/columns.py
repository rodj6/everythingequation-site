"""Read every actual table cell and compare the grid with its printed box.
The independent source for character order is the original PDF text trace.
Also check grouped cells, headers, table URLs, recognition loop and empty slots.
"""
from sequence import *
from lxml import html
from collections import Counter
SIGN={
 'table-coordinates':[148,74,464,162],
 'table-signatures':[179,204,434,254],
 'table-1':[162,421,450,501],
 'table-overlaps-2310':[155,359,457,425],
 'table-hidden-prime':[166,110,446,184],
 'table-enclosures':[164,554,448,642],
 'table-census':[122,158,490,262],
}
def extra(id,b):
    if id!='reflective-mathematics':return b.get('region')
    return b.get('region') or {2119:[135,110,430,172],2420:[160,100,388,197],2501:[177,435,385,495]}[b['page']]
def walk(tree):
    if isinstance(tree,dict):
        if tree.get('type')=='table':
            yield tree
            return
        for k in ['blocks','items','units']:yield from walk(tree.get(k))
    elif isinstance(tree,list):
        for o in tree:yield from walk(o)
def visible(v):
    name=v.get('class')
    if name in ('sr-only','katex-html') or v.tag=='annotation':return ''
    return (v.text or '')+''.join(visible(q)+(q.tail or '')for q in v)
def digest(s):return H(s.encode())
def resolve(a,x,y,table):
    p=a['page']
    lost=Counter(a['lost']); extra=Counter(a['extra'])
    tex=' '.join(table.xpath('.//annotation/text()'))
    if not a['digitSequenceMatches']:
        assert not lost and not extra
        # Both orderings checked against the ink, including the base symbol.
        pairs={151:[('e23','e32',r'e_{3}^{2}'),('e24','e42',r'e_{4}^{2}')],
               1712:[('C32','C23',r'C_{2}^{3}')],2062:[('C23','C32',r'C_{3}^{2}')]}[p]
        for old,new,latex in pairs:
            assert x.count(old)==1 and latex in tex,(p,old,tex)
            x=x.replace(old,new)
        assert x==y
        return ['PDF superscript first, MathML subscript first. Both scripts verified against the printed base.']
    why=[]
    if '-' in lost:
        assert p in [940,2553,2555,2556,2558,2572,2612,2629,2630]
        assert x.replace('-','')==y.replace('-',''),p
        lost.pop('-')
        why.append('Intraword line break removed.')
    if '√' in lost:
        assert lost['√']==len(table.xpath('.//msqrt')),(p,tex)
        lost.pop('√')
        why.append('Radical encoded by MathML msqrt.')
    for raw,word,desc in [('=','≠','Negation stroke joins the equality.'),('∆','Δ','Capital delta.'),
                          ('→','↦','Mapsto bar joins the arrow.')]:
        if raw in lost:
            assert lost.pop(raw)==extra.pop(word)
            why.append(desc)
    for glyph,command,name in [('ˉ','bar','overbar'),('∑',r'\sum','sum'),('⋃',r'\bigcup','union'),
                               ('~','tilde','tilde'),('⋅',r'\cdot','dot')]:
        if glyph in extra:
            number=extra.pop(glyph)
            assert command in tex or glyph in tex,(p,name,tex[:110])
            why.append('Typeset '+name+' ('+str(number)+') absent from the decoded PDF characters.')
    assert not lost and not extra,(a['anchor'],lost,extra)
    if 'Intraword line break removed.' in why:assert len(why)==1
    return why
def grid(root):
    slots={};blank=[];spans=[];labels=[];rows=[]
    for y,tr in enumerate(root.xpath('.//tr')):
        x=0;row=[]
        if tr.get('data-loop-depth')is not None:labels.append(int(tr.get('data-loop-depth')))
        for cell in tr.xpath('./td|./th'):
            while (y,x) in slots:x+=1
            a=int(cell.get('rowspan','1'));b=int(cell.get('colspan','1'))
            if cell.tag=='th':assert cell.get('scope') in ['col','row','rowgroup','colgroup']
            s=norm(visible(cell));row.append(s)
            if not visible(cell).strip():blank.append([y,x])
            for i in range(y,y+a):
                for j in range(x,x+b):
                    assert (i,j)not in slots
                    slots[i,j]=(y,x)
            if a*b>1:spans.append([y,x,a,b])
            x+=b
        rows.append(row)
    width=max(j for i,j in slots)+1
    assert len(slots)==width*len(rows) and max(i for i,j in slots)==len(rows)-1
    return rows,dict(height=len(rows),width=width,cells=sum(map(len,rows)),headers=len(root.xpath('.//th')),
                     spans=spans,blanks=blank,loopDepths=labels,cellSHA256=digest(json.dumps(rows,ensure_ascii=False)))
def audit(id):
    web=read(WORK/(id+'.web.json.gz'))
    pdf=fitz.open(source(id))
    raw=read(AUD/id/'edition.json.gz') if id!='two-geometries' else {}
    tables={(u['slug'],b['id']):b for u in raw.get('units',[]) for b in walk(u)}
    rows=[];notes=[]
    def digits(x):return re.sub(r'\D','',x)
    for ch in web:
        if not ch['features'].get('table'):continue
        f=ED/id/(ch['slug']+'.html')
        data=(f.read_bytes() if f.exists() else gzip.decompress(f.with_suffix('.html.gz').read_bytes())).decode()
        root=html.fragment_fromstring(data,create_parent='article',parser=html.HTMLParser(huge_tree=True))
        for table in root.xpath('.//table'):
            node=table.getparent()
            assert node.get('role')=='region' and node.get('tabindex')=='0' and node.get('aria-label')
            while node.get('id')is None:node=node.getparent()
            anchor=node.get('id');p=int(node.get('data-source-page'))
            key=ch['slug'],anchor
            rectangle=SIGN[anchor] if id=='two-geometries' else extra(id,tables[key])
            l,t,r,z=rectangle
            contents,a=grid(table)
            if anchor=='table-p481':assert a['loopDepths']==[0,0,1,1,1,1,2,1,0]
            if tables:
                semantic=tables.pop(key)['table']
                assert a['height']==len(semantic['rows']) and a['width']==max(map(len,semantic['rows'])),key
            actual=''.join(s for row in contents for s in row)
            # One PDF run often contains both the last word of the lead-in
            # and the first heading. Clip each glyph, not the enclosing run.
            def inside(c):
                x,y,u,v=c[3]
                return l-1<=(x+u)/2<=r+1 and t<=(y+v)/2<=z
            v=pdf[p-1].get_texttrace()
            expect=norm(''.join(chr(c[0]) for g in v for c in g['chars'] if inside(c)))
            if id=='reflective-mathematics' and p in [1088,1089,2187]:
                tag={1088:'23.1',1089:'23.2',2187:'34.10'}[p]
                assert expect.endswith(norm(tag)) and '('+tag+')' in ''.join(node.itertext())
                assert 'eq-'+tag in root.xpath('.//@id')
                expect=expect[:-len(norm(tag))]
                a['equationLabel']=tag
            a.update(page=p,anchor=anchor,chapter=ch['slug'],pdfRegion=rectangle,traceSHA256=digest(expect),
                     digitSequenceMatches=digits(expect)==digits(actual),digitCount=len(digits(expect)),
                     lost=dict(Counter(expect)-Counter(actual)),extra=dict(Counter(actual)-Counter(expect)))
            if not a['digitSequenceMatches'] or a['lost'] or a['extra']:
                notes.append([p,anchor,a['lost'],a['extra'],expect,actual])
                a['reading']=resolve(a,expect,actual,table)
            rows.append(a)
    assert not tables,list(tables)[:3]
    summary={k:sum(q[k]for q in rows)for k in ['height','cells','headers','digitCount','digitSequenceMatches']}
    summary.update(tables=len(rows),blanks=sum(len(q['blanks'])for q in rows),spans=sum(len(q['spans'])for q in rows))
    put(OUT/(id+'.tables.json'),dict(summary=summary,tables=rows))
    put(WORK/(id+'.grids.json'),notes)
    print(id,summary,len(notes),'symbol or digit deltas',flush=True)
if __name__=='__main__':
    for id in sys.argv[1:] or PAPERS:audit(id)
