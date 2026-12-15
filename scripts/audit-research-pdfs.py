#!/usr/bin/env python3
"""Compare the two PDF-derived editions against native PDF destinations and glyphs.

Run after convert-research-pdfs.py. This checks the source map and the web
rendering inputs, independently of the conversion code. It is not a proof
of mathematical equivalence or a check of all two-dimensional notation.
"""
from pathlib import Path
from collections import Counter
from hashlib import sha256
import html
import json
import re

import pymupdf as fitz

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT/'content/research-editions'
ASSETS = ROOT/'public/publications/research-editions'
REPORTS = ROOT/'research-audit'
TABLE_SHAPES = {
    'faraday': [(8,5),(5,7),(9,5),(4,7),(9,4)],
    'observable-completion': [
        (5,6),(5,5),(4,6),(4,6),(5,6),(3,7),(3,5),(4,7),(6,8),
        (4,8),(12,8),(5,8),(8,6),(7,6),(6,6),(6,6),(9,6),(17,4),
        (10,4),(8,4),(6,4),(5,4),(3,4),(2,4),(2,4),(2,4),(2,4),
    ],
}


def check(condition, *details):
    if not condition:
        raise ValueError(details)


def check_transcript(transcript, conversion, slug):
    """Verify every captured PDF block survives in order, including multiline displays."""
    pages = re.split(r'<!-- Source PDF page (\d+) -->', transcript)
    check(not pages[0].strip(), slug, 'text preceding first page')
    anchors = []
    for number, body in zip(pages[1::2], pages[2::2]):
        body = body.strip('\n')
        blocks = conversion['pages'][int(number)-1]['blocks']
        for block in blocks:
            if block['chapter'] != slug:
                continue
            cuts = [m.start() for m in re.finditer(r'\n\n',body)] + [len(body)]
            pos = next((end for end in cuts if sha256(body[:end].encode('utf-8')).hexdigest()
                        == block['transcriptSha256']),None)
            check(pos is not None,slug,number,'transcript mismatch',block['anchor'])
            anchors.append(block['anchor'])
            body = body[pos+2:]
        check(not body.strip(),slug,number,'unexpected text')
    return anchors


def inspect(edition):
    key = edition['id']
    source = ASSETS/(key+'.pdf')
    check(sha256(source.read_bytes()).hexdigest() == edition['sha256'], key, 'PDF checksum')
    output = REPORTS/key
    conversion = json.loads((output/'coverage.json').read_text('utf-8'))
    check(conversion['sourceSha256']==edition['sha256'], key, 'stale coverage')
    mapping = {}
    ids = set()
    links = set()
    refs = set()
    chapter_refs = []
    page_markers = set()
    signs = Counter()
    tables = {}
    matched = []
    for chapter in json.loads((CONTENT/key/'chapters.json').read_text('utf-8')):
        path = CONTENT/key/chapter['slug']
        route = '/research/'+key+'/'+chapter['slug']
        doc = path.with_suffix('.html').read_text('utf-8')
        transcript = path.with_suffix('.md').read_text('utf-8')
        check(transcript.strip() and doc.strip(), route)
        matched.extend(check_transcript(transcript, conversion, chapter['slug']))
        for invalid in ['\uE000', '\uFFFD', '⟦', '⟧']:
            check(invalid not in doc + transcript, route, 'unresolved glyph', repr(invalid))
        check(not re.search(r'√\^\{[^}\n]{1,12}\}_\{[^}\n]{1,12}\}',doc+transcript),
              route,'radical denominator became a subscript')
        if key=='faraday' and chapter['slug']=='section-6':
            check('null decoupling' in transcript,route,'broken section 6.1 heading')
            check('via _{′}' not in transcript and '(α^{′})/(2)' in transcript,route,'equation 6.1 prime')
        if key=='observable-completion' and chapter['slug']=='section-6':
            criterion = transcript.partition('Theorem 6.7 (Exact Measurement Criterion')[2]
            check(r'(iii) conv(\overline{ℰ})' in criterion and r'⊆\overline{ℰ} (every rank-one' in criterion
                  and r'(ii) \overline{C_{eff}}' in criterion, route, 'missing closure bars')
        if key=='observable-completion' and chapter['slug']=='section-8-6':
            check('Theorem 8.23 (Two-Sided' in transcript and r'\sqrt{\frac{d-(d-1)\eta}{\eta}}' in transcript,
                  route,'Theorem 8.23 heading or radical')
        if key=='observable-completion' and chapter['slug']=='section-10':
            check(all(re.search(r'^OP'+str(n)+r'\.',transcript,re.M) for n in range(1,6)),route,'open problem labels')
            tail = transcript.partition('OP5.')[2]
            check(all(re.search(r'^\('+letter+r'\)',tail,re.M) for letter in 'abcd'),route,'OP5 subproblems')
        chapter_refs.append({
            'url': route, 'htmlSHA256': sha256(doc.encode('utf-8')).hexdigest(),
            'markdownSHA256': sha256(transcript.encode('utf-8')).hexdigest(),
            'firstPage': chapter['firstPage'], 'lastPage': chapter['lastPage'],
        })
        for tag in re.findall(r'\bid="([^"]+)"',doc):
            address = route+'#'+tag
            check(address not in ids, 'duplicate anchor', address)
            ids.add(address)
        for tag, name in re.findall(r'id="([^"]+)" class="rh-source-anchor" data-pdf-destination="([^"]+)"',doc):
            mapping[html.unescape(name)] = {'url': route+'#'+tag}
        links.update(html.unescape(address) for address in re.findall(r'<a\b[^>]*\bhref="([^"]+)"',doc))
        for number, fragment in re.findall(r'<use href="[^"]+/notation/p-(\d+)\.svg#([^"]+)"',doc):
            refs.add((int(number),fragment))
        markers = {int(p) for p in re.findall(r'id="page-(\d+)"',doc)}
        check(min(markers)==chapter['firstPage'] and max(markers)==chapter['lastPage'],route,markers)
        page_markers.update(markers)
        signs.update(c for c in transcript if c in '≠⊈∉̸')
        signs.update('≠' for _ in re.finditer(r'\\ne(?:q)?(?![A-Za-z])',transcript))
    check(not {u for u in links if u.startswith('/') and u not in ids}, key, 'invalid HTML target')
    expected = [b['anchor'] for p in conversion['pages'] for b in p['blocks']]
    check(matched==expected, key, 'missing or reordered transcript block')
    with fitz.open(source) as pdf:
        check(len(pdf) == edition['pages'] == len(conversion['pages']), key, 'page count')
        check(page_markers==set(range(1,len(pdf)+1)), key, 'page markers')
        targets = pdf.resolve_names()
        check(set(targets)==set(mapping),key,'destination mismatch',set(targets)-set(mapping))
        for name, target in targets.items():
            mapping[name]['pdfPage'] = target['page']+1
            mapping[name]['pdfPoint'] = [round(v,3) for v in target['to']]
        native_links = set()
        glyphs = 0
        negated = 0
        for p in pdf:
            number = p.number+1
            sprite = (ASSETS/key/'notation'/f'p-{number:04}.svg').read_text('utf-8')
            symbols = set(re.findall(r'<symbol id="([^"]+)"',sprite))
            check(not re.search(r'<symbol\b[^>]*?/>',sprite),key,number,'empty formula symbol')
            check({s for n,s in refs if n==number}==symbols,key,number,'SVG symbol mismatch')
            check(not re.search(r'<(?:script|foreignObject|image)\b|(?:href|src)="(?!#)',sprite),key,number,'nonlocal vector')
            for link in p.get_links():
                dest = link.get('nameddest')
                native_links.add(mapping[dest]['url'] if dest else link['uri'])
            for run in p.get_texttrace():
                glyphs += len(run['chars'])
                negated += sum(c[0] == 0x338 for c in run['chars'])
            for group in conversion['pages'][number-1]['blocks']:
                address = '/research/'+key+'/'+group['chapter']+'#'+group['anchor']
                check(address in ids,key,number,address)
                if group['type']=='table':
                    n = group['tableNumber']
                    check(n and n not in tables,key,number,n,'unexpected table')
                    expected = TABLE_SHAPES[key][n-1]
                    check(len(group['rows'])==expected[0],key,n,'row count')
                    tables[n]=expected
                    for row in group['rows']:
                        check(len(row['columns'])==expected[1] and all(cell.strip() for cell in row['columns']),
                              key,n,'empty or misaligned cell',row['anchor'])
                        check(address.split('#')[0]+'#'+row['anchor'] in ids,key,n,'missing row link')
        check(len(tables)==len(TABLE_SHAPES[key]),key,'incomplete tables')
        check(native_links==links,key,'source annotations', native_links-links,links-native_links)
        check(sum(signs.values()) >= negated,key,'lost negation',signs,negated)
    report = dict(
        publication=key,doi=edition['doi'],pdfSHA256=edition['sha256'],
        chapterDigestBasis='UTF-8 text with LF line endings, as stored by Git. PDF digest uses original bytes.',
        chapters=chapter_refs, destinations=mapping,
        counts=dict(nativeGlyphs=glyphs,nativeNegations=negated,transcriptNegations=signs,
                    anchors=len(ids),distinctLinkTargets=len(links),vectorSymbols=len(refs),
                    tables=len(tables),tableRows=sum(r for r,c in tables.values()),matchedTranscriptBlocks=len(matched),
                    nativeDestinationsByKind=Counter(k.split('.')[0] for k in mapping)),
        review='Structural audit. All two-dimensional formula transcriptions and table columns still require mathematical comparison against the typeset notation.',
    )
    (output/'source-map.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n','utf-8')
    print(key,report['counts'],flush=True)


if __name__=='__main__':
    for paper in json.loads((CONTENT/'catalog.json').read_text('utf-8')):
        if paper['id'] in ('faraday','observable-completion'):
            inspect(paper)
