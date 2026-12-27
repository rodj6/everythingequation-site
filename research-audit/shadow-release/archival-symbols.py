"""Independent font and page inventory for byte 36, legacy RH reconstruction.
The archive and PDF retain their original checksums. Only the derived index
uses the glyph names. CMEX floors must stay distinct from CMMI pi1.
"""
from printed import *
from fontTools.cffLib import CFFFontSet
from io import BytesIO
paper=read(Path('content/research-archive/24433884.json'))
src=Path('public'+paper['pdfUrl'])
assert H(src.read_bytes())==paper['pdfSha256']=='bae1f777817c69c9a3ca7eac08543538547315c640a31ff24d13ac02666c3fb3'
assert paper['textSha256']=='c05f8a433bca3a582aa4de401f64714e62c72fc6e4943ad65628857b22db8ae7'
out=[]
# Exact reviewed page texts for the four CMEX pages. The display order
# is part of the correction, so a character substitution alone is unsafe.
floors={
    503:'53140befa222d837c23c02f148ac24c8c57ffbd8653ce885a120baabbcc98fa0',
    526:'7cf1462941fef0ed40d18bc96a91cae07d96e7ff99892e64fefc41398febefa2',
    527:'5edd8c24d54a2afc5478528ec0bc894f6b3378a8be6f4a3630fb14dc2c500384',
    528:'9a62c25ebd72573b2d2479c4ba1f362162736a22a52344dc9f87b9318db103ea',
}
fonts={}
with fitz.open(src) as pdf:
    assert len(pdf)==len(paper['pages'])==980
    for n,(p,raw)in enumerate(zip(pdf,paper['pages']),1):
        text=[]
        for s in p.get_texttrace():
            name=s['font']
            if not name.startswith(('CMMI','CMEX')):continue
            for c in s['chars']:
                if c[0]!=ord('ϖ')and not(name=='CMEX10'and c[1]in [30,31]):continue
                if name not in fonts:
                    x,=set(x[0] for x in p.get_fonts()if x[3].split('+')[-1]==name)
                    f=CFFFontSet()
                    f.decompile(BytesIO(pdf.extract_font(x)[3]),None)
                    fonts[name]=f[f.fontNames[0]]
                f=fonts[name]
                glyph=f.charset[c[1]]
                assert f.Encoding[37 if glyph=='floorrightBigg'else 36]==glyph
                char={'pi1':'ϖ','floorleftBigg':'⌊','floorrightBigg':'⌋'}[glyph]
                text.append([char,name,c[1],*[round(v,2)for v in c[2]]])
        if not text and not any(x in raw for x in '$%ϖ'):continue
        expected=raw.replace('$','⌊'if n in [503,526,527,528]else 'ϖ').replace('%','⌋')
        assert Counter(x[0]for x in text)==Counter(x for x in expected if x in 'ϖ⌊⌋'),n
        assert len(raw)==len(expected)
        out.append(dict(page=n,count=raw.count('$'),transcribed=floors.get(n,H(expected.encode())),positions=text))
totals=Counter(x[0]for r in out for x in r['positions'])
assert totals=={'ϖ':186,'⌊':6,'⌋':6} and sum(r['count']for r in out)==191
if '--public' in sys.argv:
    pub=Path('public/research-data')
    work=read(pub/'work/riemann-hypothesis-v1.json')
    check={q['page']:q['transcribed']for q in out}
    for part in work['textParts']:
        path=part['path']
        for s in read(Path('public'+path)if path.startswith('/')else pub/path):
            if s['page']in check:assert check.pop(s['page'])==H(s['text'].encode())
    assert not check
put(OUT/'archival-symbols.json',dict(source=paper['pdfSha256'],archive=paper['textSha256'],pages=980,totals=totals,affected=out,public='--public'in sys.argv))
print(len(out),'pages with symbols, 980 checked.',totals)
