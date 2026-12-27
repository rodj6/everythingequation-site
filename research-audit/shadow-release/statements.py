"""Check the extent of each individual public result and argument.
Run after export. The literal citation and proof body must travel together.
"""
from parity import *
from lxml import html
from collections import defaultdict
from urllib.parse import unquote
def visible(node):
    if node.tag=='img':return node.get('alt','')
    if node.get('class') in ('katex','ed-page','sr-only','ed-qed') or node.get('aria-hidden')=='true':return ' '
    return (node.text or '')+' '.join(' '+visible(v)+' '+(v.tail or '') for v in node)
def texts(s):return ''.join(c for c in clean(s) if c.isalpha())
def calc(id):
    g=read(Path('public/research-data/work')/(id+'.json'))
    records=[r for p in g['parts']for r in read(Path('public'+p))]
    byurl=defaultdict(list)
    kinds={'proof','theorem','claim','conjecture','corollary','definition','lemma','remark','proposition','example'}
    for r in records:
        if r['kind']in kinds:byurl[unquote(r['url'])].append(r)
    web=ED/id
    issues=[];result=[];counts=Counter()
    for unit in read(web/'chapters.json'):
        slug=unit['slug']
        f=web/(slug+'.html')
        data=(f.read_bytes() if f.exists() else gzip.decompress(f.with_suffix('.html.gz').read_bytes())).decode()
        root=html.fragment_fromstring(data,create_parent='article',parser=html.HTMLParser(huge_tree=True))
        for b in root.xpath('.//*[@id]'):
            addr='/research/'+id+'/'+slug+'#'+b.get('id')
            cls=b.get('class','')
            direct=[r for r in byurl.get(addr,[]) if r['origin']!='passage-match']
            if cls not in ('edition-result','edition-proof') and not (id=='two-geometries' and direct):continue
            if len(direct)!=1:issues.append((addr,'matches',len(direct),cls));continue
            r=direct[0]
            t=r['text'];norm=math.sub(' ',clean(t))
            norm=re.sub(r'\]\((?:https?://|mailto:|/)(?:[^()\s]|\([^()\s]*\))*\)',']',norm)
            a=texts(visible(b));c=texts(norm)
            latex=b.xpath('.//annotation/text()')
            v=tex(t)
            if id=='two-geometries' and r.get('scope')=='source-passage':
                # The original Signs edition also locates sections by the
                # first paragraph. Compare only whole consecutive siblings.
                q=b
                while a!=c and c.startswith(a) and q.getnext() is not None:
                    q=q.getnext()
                    a+=texts(visible(q))
                    latex+=q.xpath('.//annotation/text()')
            where=[n for n,(u,(d,y))in enumerate(zip(latex,v))if not compatible(d,u,y)]
            if len(v)!=len(latex) or where:issues.append((addr,'tex',len(latex),len(v),where[:4]))
            if a!=c:
                delta=next((i for i,(x,y) in enumerate(zip(a,c)) if x!=y),min(len(a),len(c)))
                issues.append((addr,'words',len(a),len(c),a[max(0,delta-14):delta+28],c[max(0,delta-14):delta+28]))
            p=int(b.get('data-source-page','0'))
            if p!=r['page']:issues.append((addr,'page',p,r['page']))
            counts[r['kind']]+=1
            result.append([r['id'],p,addr,len(latex),len(a),H(t.encode('utf8'))])
    seen={r[0]for r in result}
    other=[[r['id'],r['page'],r['url']]for q in byurl.values()for r in q if r['id']not in seen]
    print(id,len(result),dict(counts),len(other),'outside formal blocks',len(issues),'differences',flush=True)
    put(WORK/(id+'.block-issues.json'),dict(issues=issues,other=other))
    put(OUT/(id+'.blocks.json'),dict(scope='Each printed statement and proof in its own native block. The checks compare alphabetic prose order and TeX, separately. The graph also contains interpretive passages.',columns=['record','page','url','expressions','letters','publicTextSHA256'],blocks=result,others=other,differences=issues))
    return len(issues)
if __name__=='__main__':
    if sum(calc(id)for id in sys.argv[1:] or PAPERS):sys.exit(1)
