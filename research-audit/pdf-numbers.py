"""Check printed equation numbers in the vector editions using PyMuPDF.

Run python research-audit/pdf-numbers.py --write after rendering the chapters.
Without --write this only checks the reviewed mapping. It does not alter the
index, manuscript, converters or rendered editions.
"""
import argparse
import hashlib
import html
import json
import re
from pathlib import Path

import pymupdf

AUDIT = Path(__file__).resolve().parent
ROOT = AUDIT.parent
MAP = AUDIT / 'pdf-numbers.json'
PAPERS = ('faraday', 'observable-completion', 'sequence-fields', 'measured-subspaces', 'fixed-prime')
# The arithmetic deposits use explicit AMS tags in addition to numbers.
# Sequence fields equation.12.1 and AMS.9 are both the printed (J).
AMS = {'sequence-fields': {'AMS.8':'N', 'AMS.9':'J'},
       'measured-subspaces': {'AMS.17':'A','AMS.18':'B','AMS.19':'C','AMS.20':'D'}}


def read_blocks(name):
    chapters = ROOT / 'content' / 'research-editions' / name
    items = {}
    for chapter in json.loads((chapters / 'chapters.json').read_text('utf-8')):
        text = (chapters / (chapter['slug'] + '.html')).read_text('utf-8')
        for m in re.finditer(r'<(figure|p)\b[^>]*?\bid="(p-\d+-b-\d+)"[^>]*>(.*?)</\1>', text, re.S):
            tag, anchor, body = m.groups()
            if anchor in items:
                raise ValueError(f'Duplicate anchor {name} {anchor}')
            if tag == 'figure':
                if 'rh-table-source' in m[0].partition('>')[0]:
                    continue
                code = re.search(r'<pre\b[^>]*>(.*?)</pre>', body, re.S)
                if not code:
                    raise ValueError(f'Missing transcript {name} {anchor}')
                body = code[1]
            items[anchor] = (chapter['slug'], tag, html.unescape(re.sub(r'<[^>]+>', '', body)).strip())
    return items


def map_labels(name):
    pdf = ROOT / 'public' / 'publications' / 'research-editions' / (name + '.pdf')
    coverage = json.loads((AUDIT / name / 'coverage.json').read_text('utf-8'))
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != coverage['sourceSha256']:
        raise ValueError(f'Different PDF from coverage report for {name}')
    pages = {p['page']: p['blocks'] for p in coverage['pages']}
    items = read_blocks(name)
    output, errors, prose, isolated = {}, [], [], []
    with pymupdf.open(pdf) as document:
        named = {k.removeprefix('equation.'): v for k, v in document.resolve_names().items()
                 if k.startswith('equation.')}
        if name == 'sequence-fields':
            assert named.pop('12.1')['page'] == 41
        for anchor, label in AMS.get(name, {}).items():
            named[label] = document.resolve_names()[anchor]
        if not named:
            raise ValueError(f'No named equations for {name}')
        for number, page in enumerate(document, 1):
            # A reference in running text can repeat the same number. Require
            # a printed right-margin label on the destination page and an
            # enclosing fragment that itself contains this equation number.
            printed = {}
            for x0, y0, x1, y1, word, *_ in page.get_text('words', sort=False):
                if x1 < page.rect.width - 85 or not re.fullmatch(r'\((?:[A-Z0-9]+\.\d+[a-z]?|[A-Z])\)', word):
                    continue
                key = word[1:-1]
                if named.get(key, {}).get('page') == number - 1:
                    printed.setdefault(key, []).append(((x0 + x1)/2, (y0 + y1)/2))
            for key, points in printed.items():
                candidates = []
                for block in pages[number]:
                    anchor = block['anchor']
                    if anchor not in items:
                        continue
                    chapter, tag, body = items[anchor]
                    if chapter != block['chapter'] or int(anchor.split('-')[1]) != number:
                        raise ValueError(f'Incorrect location {name} {anchor}')
                    left, top, right, bottom = block['bbox']
                    if not any(left-.6 <= x <= right+.6 and top-.6 <= y <= bottom+.6 for x, y in points):
                        continue
                    if '(' + key + ')' in body or r'\tag{' + key + '}' in body:
                        candidates.append((anchor, tag, body))
                figures = [item for item in candidates if item[1] == 'figure']
                candidates = figures or candidates
                if len(candidates) != 1:
                    errors.append((number, key, 'ambiguous or absent fragment', [c[0] for c in candidates]))
                    continue
                anchor, tag, body = candidates[0]
                if tag == 'p':
                    prose.append((key, anchor))
                if body in ('(' + key + ')', r'\tag{' + key + '}'):
                    isolated.append((key, anchor))
                output.setdefault(anchor, []).append(key)
    mapped = {key for group in output.values() for key in group}
    missing = sorted(set(named) - mapped)
    review = dict(printed=len(named), mapped=len(mapped), fragments=len(output),
                  shared={k: v for k, v in output.items() if len(v) > 1},
                  prose=prose, labelOnly=isolated, unresolved=missing, errors=errors)
    return output, review


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--write', action='store_true', help='replace the verified equation index')
    args = parser.parse_args()
    mappings, reports = {}, {}
    for paper in PAPERS:
        mappings[paper], reports[paper] = map_labels(paper)
    print(json.dumps(reports, ensure_ascii=False, indent=2))
    if any(r['errors'] or r['unresolved'] for r in reports.values()):
        raise SystemExit('Unresolved equation anchors. Review the reported labels before publishing.')
    if args.write:
        MAP.write_bytes((json.dumps(mappings, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    elif not MAP.is_file() or json.loads(MAP.read_text('utf-8')) != mappings:
        raise SystemExit('Equation index needs review. Compare the report and use --write to refresh it.')
