"""Compare the arithmetic index with printed environment headings, independent of HTML generation.

Run at the site root with PyMuPDF. An optional private --draft path accepts
one JSON array of extracted rows. That mode does not write a release report.
"""
import argparse
import collections
import hashlib
import json
from pathlib import Path
import re

import pymupdf

ROOT = Path('research-audit')
DATA = Path('public/research-data')
BOOKS = ('sequence-fields', 'measured-subspaces', 'fixed-prime', 'integral-images')
KIND = r'(Theorem|Lemma|Proposition|Corollary|Definition|Example|Construction|Claim|Conjecture)'
LABEL = re.compile('^' + KIND + r'\s+([A-Z\d]+\.\d+)\b')
PROOF = re.compile(r'^(?:Proof\b|Completion of the proof)')
EXPECTED = (99, 190, 53, 42)


def load(name):
    return json.loads(Path(name).read_text(encoding='utf8'))


def headings(file):
    labels, proofs = {}, []
    with pymupdf.open(file) as pdf:
        for page in pdf:
            for block in page.get_text('dict', flags=pymupdf.TEXTFLAGS_DICT & ~pymupdf.TEXT_PRESERVE_IMAGES)['blocks']:
                for line in block.get('lines', []):
                    spans = line['spans']
                    if not spans:
                        continue
                    font = spans[0]['font'].split('+')[-1]
                    text = ''.join(s['text'] for s in spans).strip()
                    match = LABEL.match(text)
                    if font.startswith('LMRoman') and font.endswith('-Bold') and match:
                        label = match[1].lower() + ':' + match[2]
                        assert label not in labels, (file, label)
                        labels[label] = page.number + 1
                    if font.startswith('LMRoman') and font.endswith('-Italic') and PROOF.match(text):
                        proofs.append(page.number + 1)
    return labels, proofs


def compare(book, path, record_list):
    labels, proofs = headings(path)
    assert len(labels) == EXPECTED[BOOKS.index(book)], (book, len(labels))
    entries, observed, diffs, locations = [], [], [], set()
    kinds = set(key.split(':')[0] for key in labels)
    for r in record_list:
        if r['paper'] != book:
            continue
        if r['kind'] == 'proof':
            if r['origin'] != 'editorial-argument-locator':
                observed.append(r['page'])
        elif r['kind'] in kinds and r.get('number'):
            key = r['id'].removeprefix(book + ':')
            locations.add(key)
            if labels.get(key) != r['page']:
                diffs.append([key, 'wrong page or extra record', r['page'], labels.get(key)])
            if r.get('annotation') and r['annotation']['source']['page'] != r['page']:
                diffs.append([key, 'annotation locator'])
        else:
            continue
        if '#' not in r['url']:
            diffs.append([r['id'], 'no individual anchor'])
        entries.append({'id': r['id'], 'page': r['page'], 'url': r['url']})
    for key in sorted(labels.keys() - locations):
        diffs.append([key, 'missing', labels[key]])
    if collections.Counter(proofs) != collections.Counter(observed):
        diffs.append(['missing proof pages', list((collections.Counter(proofs)-collections.Counter(observed)).elements())])
        diffs.append(['extra proof pages', list((collections.Counter(observed)-collections.Counter(proofs)).elements())])
    return dict(book=book, sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
                printedLabels=len(labels), proofOpenings=len(proofs), issues=diffs, entries=entries)


if __name__ == '__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--draft', type=Path)
    draft = args.parse_args().draft
    catalog = {p['id']: p for p in load('content/research-editions/catalog.json')}
    reports = []
    for book in BOOKS:
        file = Path('public' + catalog[book]['pdf'])
        if draft:
            rows = load(draft)
        else:
            work = load(DATA / 'work' / (book + '.json'))
            rows = [r for part in work['parts'] for r in load('public' + part)]
        report = compare(book, file, rows)
        assert report['sha256'] == catalog[book]['sha256']
        reports.append(report)
        print({k: v for k, v in report.items() if k != 'entries'})
    assert not any(r['issues'] for r in reports)
    if not draft:
        scope = 'Numbered statement identity, printed page, anchored location and proof opening counts by page. No proof certification or inferred proof boundary guarantee.'
        result = dict(scope=scope, revision=load(DATA / 'manifest.json')['revision'], books=reports)
        (ROOT/'arithmetic-headings.json').write_text(json.dumps(result, indent=2, ensure_ascii=False)+'\n', encoding='utf8')

