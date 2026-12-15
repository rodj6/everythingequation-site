"""Check the arithmetic readers against native PDF paint, destinations and source ledgers.
Run after convert-arithmetic-pdfs.py and research-audit/pdf-numbers.py --write.
This script does not regenerate the publication, graph or source map.
"""
from pathlib import Path
from collections import Counter
from hashlib import sha256
from xml.etree import ElementTree as ET
import runpy, json, re
import pymupdf as fitz

ROOT=Path(__file__).resolve().parents[1]
AUDIT=ROOT/'research-audit'
ASSETS=ROOT/'public/publications/research-editions'
CONTENT=ROOT/'content/research-editions'
G=runpy.run_path(str(ROOT/'scripts/align-research-vectors.py'))
NS=G['NS']
HREF=G['HREF']
def get(path):
    return json.loads(path.read_text('utf-8'))
def digest(path):
    return sha256(path.read_text('utf8').encode('utf8')).hexdigest()
def node_signature(elem,omit=()):
    return (elem.tag,{k:v for k,v in elem.attrib.items() if k not in omit},
            [node_signature(child)for child in elem])
def inspect(key):
    meta=next(a for a in get(CONTENT/'catalog.json') if a['id']==key)
    reader=CONTENT/key
    reports=AUDIT/key
    source=get(reports/'source-map.json')
    statements=get(reports/'statements.json')
    coverage=get(reports/'coverage.json')
    numbers=get(AUDIT/'pdf-numbers.json')[key]
    pdf=ASSETS/(key+'.pdf')
    assert sha256(pdf.read_bytes()).hexdigest()==meta['sha256']==source['pdfSHA256']==coverage['sourceSha256']
    chapters=get(reader/'chapters.json')
    assert len(chapters)==len(source['chapters'])
    counts=Counter(chapters=len(chapters),statements=len(statements),labels=sum(map(len,numbers.values())))
    ink=[]
    for item,entry in zip(chapters,source['chapters']):
        slug=item['slug']
        html=(reader/(slug+'.html'))
        assert entry['url']==f'/research/{key}/{slug}'
        assert digest(html)==entry['htmlSHA256']
        assert digest(reader/(slug+'.md'))==entry['markdownSHA256']
        body=html.read_text('utf8')
        assert body.startswith('<p class="rh-intro">')
        assert not re.search('�|[\u0000-\u0008\u000b\u000c\u000e-\u001f\ue000-\uf8ff]',body)
        counts['checkedTranscripts']+=body.count('>Checked LaTeX</summary>')
        counts['positionalTranscripts']+=body.count('>Selectable notation (positional transcription)</summary>')
        for r in statements:
            if r['url'].split('#')[0]!=entry['url']:continue
            alias=r['url'].partition('#')[2]
            heading=(f'<span id="{alias}" class="rh-source-anchor" data-pdf-destination="theorem.{r["number"]}"></span>'
                     f'<p class="rh-prose" id="{r["anchor"]}" data-source-page="{r["page"]}"><strong>{r["kind"]} {r["number"]}')
            assert body.count(heading)==1,(key,slug,alias,'detached result anchor')
    assert counts['checkedTranscripts']==coverage['counts']['checkedMathBlocks']
    assert counts['positionalTranscripts']==coverage['counts']['unverifiedMathBlocks']
    with fitz.open(pdf) as d:
        assert len(d)==meta['pages']==len(coverage['pages'])
        for page in d:
            n=page.number+1
            fresh=ET.fromstring(page.get_svg_image(text_as_path=True))
            file=ASSETS/key/'notation'/f'p-{n:04d}.svg'
            svg=ET.parse(file).getroot()
            defs=svg.find(NS+'defs')
            original=fresh.find(NS+'defs')
            assert [node_signature(i) for i in original]==[node_signature(i) for i in defs if i.get('id')!='printed-ink']
            paint=defs.find(NS+'g')
            assert paint.get('id')=='printed-ink'
            assert [node_signature(i) for i in fresh if i.tag!=NS+'defs']==[node_signature(i,['id'])for i in paint]
            glyphs={i.get('id'):i for i in defs if i.tag==NS+'path'}
            bounds={i.get('id'):G['draw_bounds'](i,glyphs)for i in paint}
            touched=Counter()
            for symbol in svg.findall(NS+'symbol'):
                if symbol.get('id')==f'source-page-{n}':
                    assert [i.get(HREF) for i in symbol]==['#printed-ink']
                    counts['sourcePages']+=1
                    continue
                view=G['view'](symbol)
                assert len(symbol)>0
                for item in symbol:
                    ref=item.get(HREF)[1:]
                    bb=bounds[ref]
                    if bb:assert G['outside'](bb,view)==0,(key,n,ref)
                    touched[ref]+=1
                counts['symbols']+=1
            assert max(touched.values(),default=0)<=1
            assert len(touched)<=len(paint)
            counts['paintItems']+=len(paint)
            ink.append(dict(page=n,sha256=sha256(file.read_bytes()).hexdigest(),paintItems=len(paint),illustratedItems=len(touched)))
    assert counts['sourcePages']==len(ink)
    assert counts['symbols']+counts['sourcePages']==source['counts']['vectorSymbols']
    output=dict(id=key,doi=meta['doi'],source=meta['sha256'],counts=counts,mathCoverage=coverage['counts'],
        scope='All printed page vectors compared to source paint and SVG outline definitions. Display and inline symbol ink checked against its viewport. The transcriptions are provisional except where a display explicitly identifies checked LaTeX. The audit cannot certify the reading order of every glyph, the interpretation of a formula or mathematical correctness.',
        notation=ink)
    (reports/'ink-audit.json').write_text(json.dumps(output,indent=2,ensure_ascii=False)+'\n','utf8')
    print(key,dict(counts),flush=True)
for paper in ('fixed-prime','sequence-fields','measured-subspaces'):
    inspect(paper)

