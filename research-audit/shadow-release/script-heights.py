"""Read single-symbol subscripts and superscripts from native MathML and from
the relative heights of PDF characters. This check supplements the complete
order and source replay. Counts describe only unambiguous local comparisons.
"""
from sequence import *
from lxml import html
from bisect import bisect_left,bisect_right
def one(t):
    if len(t)!=1:return ''
    c=symbol(t)
    return c if len(c)==1 and (c.isalnum()or c in '+-∗') else ''
def physical(page,paper,n,read_symbol=one):
    stop={'reflective-mathematics':727,'two-geometries':733,'sounding-the-source':737}.get(paper,779)
    chars=[]
    for span in page.get_texttrace():
        size=span['size']
        if size<=0 or tuple(span['dir'])!=(1,0):continue
        for raw,_,(x,y),box in span['chars']:
            if box[1]<58 and n>1 or box[1]>=stop:continue
            token=read_symbol(chr(raw))
            if token:chars.append((x,y,token,size,box[2]))
    chars.sort()
    xs=[c[0]for c in chars]
    pairs=defaultdict(list)
    for x,y,base,h,r in chars:
        if not base.isalnum():continue
        lo=bisect_left(xs,max(x+.09*h,r-.18*h))
        hi=bisect_right(xs,r+.27*h)
        for a,b,s,size,end in chars[lo:hi]:
            if .50*h<size<.91*h and .075*h<abs(b-y)<.77*h:
                pairs[(base,s)].append([round(x,2),round(y,2),round(a,2),round(b,2),'sub' if b>y else 'sup'])
    return pairs
def mathml(k,web):
    layout=defaultdict(lambda:defaultdict(list))
    if k!='two-geometries':
        doc=read(WORK/'fresh/tmp/pdfmath-cache/build'/(k+'.ledger.json'))
        for f in doc['formulas']:layout[f['page']][f['tex']].append(f['box'])
    items=defaultdict(lambda:defaultdict(list))
    stats=Counter()
    for u in web:
        stem=ED/k/(u['slug']+'.html')
        raw=stem.read_bytes() if stem.exists() else gzip.decompress(Path(str(stem)+'.gz').read_bytes())
        assert H(raw)==u['html']
        partial=re.findall(rb'<math(?: [^>]*)?>.*?</math>',raw,re.S)
        assert len(partial)==len(u['math']),(k,u['slug'],len(partial),len(u['math']))
        for j,(s,(n,_,tex,_v)) in enumerate(zip(partial,u['math'])):
            stats['expressions']+=1
            if b'<msu' not in s:continue
            tree=html.fromstring(s.decode())
            ann=tree.find('.//annotation')
            assert ann is not None and ann.text==tex,(k,u['slug'],j,tex)
            for pair in tree.iter('msub','msup','msubsup'):
                base=one(''.join(pair[0].itertext()).strip())
                for i,node in enumerate(list(pair)[1:]):
                    name='sup'if pair.tag=='msup' or i else 'sub'
                    stats[name]+=1
                    sub=one(''.join(node.itertext()).strip())
                    if not base.isalnum() or not sub:continue
                    stats['single']+=1
                    boxes=layout[n].get(tex,[])
                    items[n][base,sub].append([u['slug'],j,name,boxes[0]if len(boxes)==1 else None])
    return stats,items
def inside(box,row):
    l,t,r,b=box
    return all(l-1<=x<=r+1 and t-1<=y<=b+1 for x,y in [row[:2],row[2:4]])
def inspect(k):
    web=read(WORK/(k+'.web.json.gz'))
    stats,items=mathml(k,web)
    doc=fitz.open(source(k))
    summary=[];questions=[];details=[]
    for n,groups in sorted(items.items()):
        physical_pairs=physical(doc[n-1],k,n)
        local=Counter()
        def compare(key,targets,candidates,kind):
            want,got=Counter(row[2]for row in targets),Counter(row[-1]for row in candidates)
            if want!=got:
                questions.append([n,key,targets,candidates,kind])
                return
            local[kind]+=len(targets)
            details.append([n,key,[row[:3]for row in targets],candidates,kind])
        for key,targets in groups.items():
            glyphs=physical_pairs[key]
            by_box=defaultdict(list)
            for row in targets:
                if row[-1]:by_box[tuple(row[-1])].append(row)
            # Resolve local boxes before aggregating a page. Otherwise a
            # lower and upper index on two copies of the same base could
            # trade places and still leave the correct page frequencies.
            used=set();matched=set()
            for box,block in by_box.items():
                candidates=[g for g in glyphs if inside(box,g)]
                if len(candidates)!=len(block) or any(id(g)in used for g in candidates):continue
                compare(key,block,candidates,'box')
                used.update(map(id,candidates))
                matched.update(map(id,block))
            rest=[g for g in glyphs if id(g)not in used]
            pending=[item for item in targets if id(item)not in matched]
            if pending and len(rest)==len(pending):compare(key,pending,rest,'page')
        stats.update(local)
        summary.append([n,local['page'],local['box']])
    print(k,dict(stats),'questions',len(questions),str(questions[:1])[:222],flush=True)
    put(WORK/(k+'.script-heights.json'),dict(measurements=details,questions=questions))
    return dict(pdf=H(source(k).read_bytes()),stats=stats,sheets=summary,questions=questions,localMeasurementSHA=H((WORK/(k+'.script-heights.json')).read_bytes()))
if __name__=='__main__':
    if '--summarize' not in sys.argv:
        for k in sys.argv[1:] or PAPERS:
            row=inspect(k)
            put(WORK/(k+'.script-review.json'),row)
    if len(sys.argv)==1 or '--summarize'in sys.argv:
        summary={k:read(WORK/(k+'.script-review.json'))for k in PAPERS}
        combined=Counter()
        for k,row in summary.items():
            assert row['pdf']==H(source(k).read_bytes())
            assert row['localMeasurementSHA']==H((WORK/(k+'.script-heights.json')).read_bytes())
            combined.update(row['stats'])
        print('All editions',combined,flush=True)
        assert combined['expressions']==103656
        put(OUT/'script-heights.json',dict(
            scope='Single alphanumeric base with a one-symbol index in MathML. Compare the direction using relative font size and printed baselines. A box comparison groups identical pairs within a formula rectangle. The remaining page comparisons group by sheet and symbol pair when candidate counts match. These tests cannot rule out permutation within a group. Composite scripts, large operators and ambiguous matches need separate evidence.',
            columns=['sheet','pageComparisons','boxComparisons'],stats=combined,papers=summary))
        assert not any(v['questions'] for v in summary.values())
