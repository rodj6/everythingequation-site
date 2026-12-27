"""Compare a clean second source run with the frozen first pass.
Argument is a scratch directory with fresh/ and saved/ inside it.
"""
from printed import *
scratch=Path(sys.argv[1])
assert scratch.is_dir() and (scratch/'saved').is_dir()
files={};changes=[];summaries={}
def match(name):
    previous=(scratch/'saved'/name).read_bytes()
    current=(OUT/name).read_bytes()
    files[name]=dict(before=H(previous),after=H(current))
    if previous!=current:changes.append(name)
for k in PAPERS:
    scan=read(scratch/(k+'.printed.json.gz'))
    assert scan['pdf']==H(source(k).read_bytes())==H((PUB/k/'paper.pdf').read_bytes())
    assert len(scan['pages'])==PAPERS[k][1]
    old=(WORK/(k+'.printed.json.gz'))
    a=gzip.decompress(old.read_bytes());b=gzip.decompress((scratch/(k+'.printed.json.gz')).read_bytes())
    assert a==b,k
    report=dict(pdf=scan['pdf'],sheets=len(scan['pages']),positionAndTextSHA=H(b))
    del a,b,scan
    for kind in ['pages','blocks','proofs','order','destinations','tables','parity']:
        match(k+'.'+kind+'.json')
    if k!='two-geometries':
        file=AUD/k/'edition.json.gz'
        original=read(file)
        fresh=read(scratch/'fresh'/file)
        assert original==fresh,k
        report['units']=len(fresh['units'])
        report['sourceToEdition']=H(json.dumps(fresh,ensure_ascii=False).encode())
        assert report['sourceToEdition']==read(OUT/(k+'.replay.json'))['fresh'],k
        for kind in ['placement','delimiters']:match(k+'.'+kind+'.json')
        del original,fresh
    else:
        report['units']=len(read(ED/k/'chapters.json'))
        report['independentCheck']='See the compiler and the separate glyph, page and table comparison in research-audit/two-geometries.'
    summaries[k]=report
for f in ['argument-review.json','proof-endings.json','book-ledger.json','BOOK.md','enumeration.json','placement-review.json']:
    match(f)
result=dict(scope='Two independent runs from supplied PDFs with separate source caches. Tests reproducibility of the reviewed transcriptions, physical text traces and comparison ledgers. Mathematical validity requires separate review.',papers=summaries,compared=len(files),different=changes,ledgers=files)
put(OUT/'clean-comparison.json',result)
print('Compared',len(files),'ledgers, differences',changes)
assert not changes
