"""Reconcile checked LaTeX build metadata against immutable publication files.
Run manually after pdflatex + bibtex on reviewed sources in tmp/pdfs/<id>.
Never execute downloaded source during npm install or prebuild.
"""
import json, re, shutil, unicodedata
from pathlib import Path
from hashlib import sha256
import pymupdf as fitz
pub=Path('public/publications/research-editions')
figures={'paths-records':(2,69,214),'bistochastic-dilations':(4,69,166),'unsharpness':(7,293,438)}
for tex in Path('research-audit/sources').glob('*/*.tex'):
    key=tex.parent.name
    local=Path('tmp/pdfs')/key/tex.name
    if not local.with_suffix('.aux').exists(): continue
    assert local.read_bytes()==tex.read_bytes()
    pdf=pub/(key+'.pdf')
    d=fitz.open(pdf)
    repro=fitz.open(local.with_suffix('.pdf'))
    aux=local.with_suffix('.aux').read_text('utf8')
    labels={k:[n,int(p)] for k,n,p in re.findall(r'\\newlabel\{([^}]+)\}\{\{([^{}]+)\}\{(\d+)\}',aux)}
    for name,info in d.resolve_names().items():
        if name.startswith('cite.') and 'page' in info: labels[name]=[name[5:],info['page']+1]
    bbl=local.with_suffix('.bbl')
    biblio=bbl.read_text('utf8') if bbl.exists() else ''
    pages=[(s,p) for l,s,p in d.get_toc() if l==1]
    def words(doc):
        return re.findall('[a-z]{4,}',unicodedata.normalize('NFKC',' '.join(p.get_text() for p in doc)).lower())
    from collections import Counter
    original,compiled=map(lambda doc:Counter(words(doc)),[d,repro])
    diff=original-compiled
    print(key,len(d),len(repro),len(labels),sum(diff.values()),diff.most_common(8))
    if key in figures:
        page,y,bottom=figures[key]
        p=d[page-1]
        # Crop only the actual vector drawing and its axis labels.
        p.set_cropbox(fitz.Rect(68,y,544,bottom))
        (pub/(key+'.svg')).write_text(p.get_svg_image(text_as_path=True),'utf8')
    frozen={'sha256':sha256(pdf.read_bytes()).hexdigest(),'texSha256':sha256(tex.read_bytes()).hexdigest(),
            'toc':pages,'pages':len(d),'labels':labels,'bibliography':biblio,
            'pageMatches':[p.get_text()==q.get_text() for p,q in zip(d,repro)],'missingWords':dict(diff),'additionalWords':dict(compiled-original)}
    (tex.parent/'crossrefs.json').write_text(json.dumps(frozen,indent=2,ensure_ascii=False)+'\n','utf8')
    shutil.copyfile(tex,pub/(key+'.tex'))
    for bib in tex.parent.glob('*.bib'): shutil.copyfile(bib,pub/bib.name)
