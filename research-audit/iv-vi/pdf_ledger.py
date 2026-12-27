"""Build a physical-page map from the supplied manuscripts, independent of TeX AUX.
Requires PyMuPDF and lxml. Run from the site with ../New Papers mounted.
Only --write-map writes the converter input, after checking each reported exception.
"""
from pathlib import Path
from collections import Counter, defaultdict
from hashlib import sha256
from unicodedata import normalize
import argparse
import gzip
import json
import re
import tempfile
import zipfile

import pymupdf as fitz
from lxml import html

OUT = Path(__file__).resolve().parent
ROOT = OUT.parents[1]
ASSETS = ROOT / 'public/publications/research-editions'
READERS = ROOT / 'content/research-editions'
BOOKS = {
    'integral-images': ('Integral_Images_of_Three_Subspaces', 52),
    'common-arithmetic-integers': ('A_Common_Arithmetic_Geometry_over_the_Integers', 3480),
    'common-integral-images': ('A_Common_Arithmetic_Geometry_of_Integral_Images', 117)
}

def read(path):
    return json.loads(path.read_bytes())

def write(path, obj):
    path.write_text(json.dumps(obj, indent=2, ensure_ascii=False)+'\n', encoding='utf-8', newline='\n')

def scrape(doc, slug):
    toc = [item for item in doc.get_toc() if item[0] >= (1 if slug == 'common-integral-images' else 2)]
    pages = []
    for page in doc:
        lines = []
        for block in page.get_text('dict', flags=fitz.TEXTFLAGS_DICT & ~fitz.TEXT_PRESERVE_IMAGES)['blocks']:
            for line in block.get('lines', []):
                x, y, x2, _ = line['bbox']
                spans = line['spans']
                val = normalize('NFKC', ''.join(s['text'] for s in spans)).strip()
                if val:
                    lines.append([round(x),round(y),round(x2),spans[0]['font'].split('-')[-1],val])
        pages.append(lines)
        if len(pages) % 500 == 0:
            print(len(pages), 'pages inspected', flush=True)
    return {'pages':pages, 'toc':toc}

def manuscript(key, cache=False):
    name, n = BOOKS[key]
    original = ROOT.parent/'New Papers'/(name+'_Jeremy_Rodgers.pdf')
    if not original.is_file():
        original = original.parent/'Done - already on site'/original.name
    raw = original.read_bytes()
    digest = sha256(raw).hexdigest()
    assert raw == (ASSETS/(key+'.pdf')).read_bytes(), key
    assert next(i['sha256'] for i in read(READERS/'catalog.json') if i['id']==key) == digest, key
    tmp = Path(tempfile.gettempdir())/f'ee-pdf-lines-v1-{digest}-{fitz.VersionBind}.json'
    if cache and tmp.is_file():
        return read(tmp),digest
    with fitz.open(stream=raw) as pdf:
        assert len(pdf)==n, key
        data = scrape(pdf,key)
    if cache:
        tmp.write_text(json.dumps(data,ensure_ascii=False),encoding='utf-8')
    return data,digest

def chapter(key, slug):
    f = READERS/key/(slug+'.html')
    raw = gzip.decompress(f.with_suffix('.html.gz').read_bytes()) if key=='common-arithmetic-integers' else f.read_bytes()
    return raw.decode('utf-8')

def split_chapters(key, data, chapters):
    base = 1 if key=='common-integral-images' else 2
    toc = data['toc']
    sections = [x for x in toc if x[0]==base]
    assert len(sections)==len(chapters)-1
    abstract = next((i,j) for i,page in enumerate(data['pages'][:2]) for j,l in enumerate(page) if l[-1]=='Abstract')
    entries = [(abstract[0],abstract[1])]
    for (_,title,n),ch in zip(sections,chapters[1:]):
        token = ch['number'] or title
        page = data['pages'][n-1]
        start = [i for i,l in enumerate(page) if l[0]<85 and l[3]=='Bold' and l[-1]==token and l[1]>60]
        if len(start)!=1:
            raise ValueError((key,ch['slug'],title,n,start,[l for l in page if l[0]<85 and l[3]=='Bold']))
        entries.append((n-1,start[0]))
    assert sorted(set(entries))==entries
    entries.append((len(data['pages']),0))
    for i,ch in enumerate(chapters):
        pn,ln = entries[i]
        stop,end = entries[i+1]
        if i==0:
            first = data['pages'][pn]
            stop,end=pn,next((j for j,l in enumerate(first) if j>ln and l[-1]=='Contents'),len(first))
        lines = []
        for page in range(pn,min(stop+1,len(data['pages']))):
            lines.extend((page+1,*l) for l in data['pages'][page][ln if page==pn else 0:end if page==stop else None] if l[1]>60 and not (l[1]>700 and l[-1].isdigit() and 286<l[0]<315))
        yield ch,lines

def heads(src):
    # Only remove the generated KaTeX spans, never manuscript prose.
    small = re.sub(r'<span class="katex"><span class="katex-mathml">.*?</math></span>','',src)
    return [(i,pg,re.sub('<.*?>','',label).strip()) for i,pg,label in re.findall(
        r'<section class="edition-[^"]+" id="([^"]+)" data-source-page="(\d+)"[^>]*>(?:<span[^>]*></span>)*\s*<h4>(.*?)</h4>',small,re.S)]

def markers(lines):
    for i,(n,x,y,x2,font,s) in enumerate(lines):
        if x<85 and (font=='Bold' or (font=='Italic' and s.startswith('Remark '))):
            if s=='Theorem':
                s+=' '+lines[i+1][-1]
            hit=re.match(r'((?:Main )?(?:Theorem|Proposition|Lemma|Corollary|Example|Definition|Remark)) ([\w.]+)',s)
            if hit:
                yield (n,hit[1]+' '+hit[2].rstrip('.'),s)
        if font=='Italic' and x<110:
            if s.startswith(('Proof.', 'Proof ', 'Computer-assisted proof.', 'Completion of the proof of ')):
                yield (n,'Proof',s)
            elif s.startswith(('Theorem.','Theorem with ')):
                yield (n,'Theorem',s)
            elif s.startswith('Proposition.'):
                yield (n,'Proposition',s)
        for match in re.finditer(r'\bClaim(?:[.,]| under )',s):
            yield (n,'Claim',s[match.start():])


def get_map(key,data):
    targets = {}
    diagrams = [(n,int(hit[1])) for n,page in enumerate(data['pages'],1) for x,y,x2,f,t in page if (hit:=re.match(r'Figure (\d+):',t))]
    assert [n for _,n in diagrams]==list(range(1,len(diagrams)+1))
    diagrams = iter(diagrams)
    for ch,lines in split_chapters(key,data,read(READERS/key/'chapters.json')):
        slug=ch['slug']
        src=chapter(key,slug)
        page_map={}
        h=heads(src)
        s=list(markers(lines))
        assert len(h)==src.count('<section class="edition-'), (key,slug)
        assert len(h)==len(s), (key,slug,len(h),len(s))
        for (aid,pg,title),(n,marker,_) in zip(h,s):
            canonical = 'Proof' if aid.startswith('proof-') else title
            assert canonical.startswith(marker), (key,slug,aid,canonical,n,marker)
            page_map[aid]=n
        for fig in re.findall(r'<figure id="([^"]+)"',src):
            page_map[fig]=next(diagrams)[0]
        targets[slug]={'firstPage':lines[0][0],'lastPage':lines[-1][0],'pages':page_map}
    assert not list(diagrams)
    return targets

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache',action='store_true',help='reuse or save local temporary line extractions for iterative checks')
    parser.add_argument('--write-map',action='store_true',help='update converter input after verifying a new PDF')
    args=parser.parse_args()
    pages={}
    for key in BOOKS:
        data,digest=manuscript(key,args.cache)
        pages[key]=get_map(key,data)
        print(key,len(pages[key]),sum(len(i['pages']) for i in pages[key].values()))
    if args.write_map:
        write(OUT/'pdf-map.json',pages)
    else:
        assert pages==read(OUT/'pdf-map.json'), 'Page mapping drift. Review printed positions.'
