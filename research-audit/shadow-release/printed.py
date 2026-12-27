"""Inventory the supplied PDFs independently of edition files and retypesetting."""
from pathlib import Path
from collections import Counter,defaultdict
import os,sys,json,subprocess,hashlib,unicodedata,re,gzip
import pymupdf as fitz
from baseline import WORK, OUT, put, H

PAPERS={
    'arithmetic-spectral-bridge':('Arithmetic_Spectral_Bridge_Paper_I_Rev01.pdf',58),
    'heat-ratio-law':('Recovering_Finite_Abelian_Groups_Paper_II_Rev02.pdf',42),
    'reflective-mathematics':('Reflective_Mathematics_Edition_1_0.pdf.pdf',2688),
    'sounding-the-source':('Sounding_the_Source.pdf',64),
    'two-geometries':('Two Geometries of Arithmetic Sign Classes.pdf',23),
}
ED=Path('content/research-editions')
PUB=Path('public/publications/research-editions')
AUD=Path('research-audit')
def read(f):
    return json.loads(gzip.decompress(f.read_bytes()) if f.suffix=='.gz' else f.read_bytes())
def source(id):
    return Path('../New Papers')/PAPERS[id][0]
def clean(s):
    return unicodedata.normalize('NFKC',s).replace('\xad','').replace('−','-').replace('⩽','≤').replace('⩾','≥').replace('\u2060','').replace('’',"'")
def gather(id):
    path=source(id)
    pdf=fitz.open(path)
    digest=H(path.read_bytes())
    assert digest==H((PUB/id/'paper.pdf').read_bytes())
    assert len(pdf)==PAPERS[id][1]
    pages=[]
    meta={k:v for k,v in pdf.metadata.items() if k in ('title','author','subject')}
    destinations=defaultdict(dict)
    for name,r in pdf.resolve_names().items():
        n=r.get('page',-1)+1
        if n:
            x,h=r['to']
            destinations[n][name]=[round(x,1),round(pdf[n-1].rect.height-h,1)]
    texts={}
    for option in ['-raw','-layout']:
        raw=subprocess.run(['pdftotext','-enc','UTF-8',option,str(path),'-'],check=True,capture_output=True).stdout.decode('utf8').replace('\r','').split('\f')
        assert len(raw)==len(pdf)+1 and not raw[-1].strip()
        texts[option]=raw
    print(id,len(pdf),'sheets. Poppler extraction ready.',flush=True)
    for n,p in enumerate(pdf,1):
        spans=[]
        for s in p.get_texttrace():
            raw=''.join(chr(c[0]) for c in s['chars'])
            if not raw.strip():continue
            spans.append([s['font'].split('+')[-1],round(s['size'],2),*[round(v,1) for v in s['bbox']],raw])
        links=[[l.get('nameddest') or l.get('uri') or l.get('page',-1),*[round(v,1) for v in l['from']]] for l in p.get_links()]
        pages.append(dict(number=n,raw=texts['-raw'][n-1],layout=texts['-layout'][n-1],glyphs=spans,links=links,dest=destinations[n]))
        if n%400==0: print(n,flush=True)
    dataset=dict(pdf=digest,meta=meta,toc=pdf.get_toc(),pages=pages)
    with gzip.open(WORK/(id+'.printed.json.gz'),'wt',encoding='utf8',compresslevel=3) as w:json.dump(dataset,w,ensure_ascii=False,separators=(',',':'))
    print(id,len(pdf),'sheets. Both extractions ready.',flush=True)
if __name__=='__main__':
    for name in sys.argv[1:] or PAPERS: gather(name)
