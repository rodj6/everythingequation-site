"""Printed enumeration against actual list items and their destinations.
Use PDF names and page words independently of the compiler's map. A plain
bullet is not a named destination. The sign paper has labelled paragraphs.
"""
from printed import *
from lxml import html
sys.path.insert(0, 'scripts/research/pdfmath')
from build import walk

def one(id):
    pdf=fitz.open(source(id))
    dest={k:v for k,v in pdf.resolve_names().items() if k.startswith('Item.')}
    pages={}
    records=[]
    seen=set()
    def check(slug,page,key,number,label,y=None):
        if number:
            name='Item.'+str(number)
            target=dest[name]
            assert name not in seen and target['page']+1==page
            seen.add(name)
            at=pdf[page-1].rect.height-target['to'][1]
        if page not in pages:pages[page]=pdf[page-1].get_text('words')
        words=[w for w in pages[page] if w[4]==label and
               (y is None or abs(w[3]-y-2.3)<4) and
               (not number or 3 < w[3]-at < 24)]
        if len(words)>1:
            # The first word on the line with this printed label.
            words=[min(words,key=lambda w:w[0])]
        assert len(words)==1,(id,page,number,label,y,words)
        q=words[0]
        row={'page':page,'label':label,'printed':[round(c,2) for c in q[:4]],'unit':slug}
        if number:row.update(destination=name,route='/research/'+id+'/'+slug+'#'+key)
        records.append(row)
    def tree(slug):
        f=Path('content/research-editions')/id/(slug+'.html')
        b=f.read_bytes() if f.exists() else gzip.decompress(f.with_suffix('.html.gz').read_bytes())
        return html.fragment_fromstring(b.decode('utf8'),create_parent='article',parser=html.HTMLParser(huge_tree=True))
    if id=='two-geometries':
        for i,(slug,key,label) in enumerate([
            ('section-1','p-9','(i)'),('section-1','p-11','(ii)'),
            ('section-4','p-15','(i)'),('section-4','p-16','(ii)')],1):
            q,=tree(slug).xpath('.//section[@class="edition-result"]/p[@id="'+key+'"]')
            assert q.text.startswith(label+' ')
            check(slug,int(q.get('data-source-page')),key,i,label)
    else:
        doc=read(AUD/id/'edition.json.gz')
        for u in doc['units']:
            items=[t for t in walk(u['blocks']) if t['type']=='item']
            if not items:continue
            slug=u['slug']
            parsed=tree(slug)
            lis=parsed.xpath('.//ol[@class="explicit-steps"]/li|.//ul[@class="ed-list"]/li')
            assert len(items)==len(lis),(id,slug)
            for b,li in zip(items,lis):
                key=b.get('id');label=b['label']
                number=None
                if label=='•':
                    assert li.getparent().tag=='ul'
                else:
                    assert key.startswith('at-item-') and key==li.get('id')
                    number=int(key[len('at-item-'):])
                    assert int(li.get('data-source-page'))==b['page']
                    span,=li.xpath('./span[@class="ed-label"]')
                    assert span.text==label
                    if id=='reflective-mathematics' and number in (220,231,321,381):
                        expr,=li.xpath('./div//annotation')
                        core={220:r'4\mid r',231:r'\mathbb{E}\langle w,z\rangle=a^{2}',321:r'\rho>1/3',381:r"\mathcal{T}(A)\subseteq\mathcal{T}(A')"}
                        assert expr.text==core[number]+r'\text{\textit{.}}',(number,expr.text)
                check(slug,b['page'],key,number,label,b['y'])
    assert seen==set(dest),(id,seen.symmetric_difference(dest))
    print(id,len(records),'labels,',len(dest),'named',flush=True)
    return dict(sha256=H(source(id).read_bytes()),destinations=len(dest),labels=records)

if __name__=='__main__':
    put(OUT/'enumeration.json',{id:one(id)for id in PAPERS})
