"""Parse and re-typeset a range of pages. Writes one JSON report per range.

python survey.py PDF FIRST LAST REPORT [workers]
"""
import collections, json, sys, time
from extract import Source
import layout as L, mathparse as M, retypeset as R


def formulas(source, number):
    items, drawings, rect = source.page(number)
    original = {i.id: i for i in items}
    body = L.furniture(items, rect)[0]
    if not body: return [], [], collections.Counter()
    margin, right = L.page_margin(body), max(i.x1 for i in body)
    drawings, _ = L.qed_boxes(drawings, items)
    out, bad, kinds = [], [], collections.Counter()
    for block in L.segment(items, drawings, rect, margin)[0]:
        kind, _, group = block[:3]
        kinds[kind] += 1
        try:
            if kind == 'text': jobs = [(q, -L.text_size(group)) for k, q in L.runs(group) if k == 'm']
            elif kind == 'display':
                rows, _ = L.take_tags(group, right)
                jobs = [(q, L.nominal(max([i.size for i in q if i.cls != 'ex'] or [10.91]))) for q in M.display_rows(rows)] if rows else []
            else: continue
        except Exception as e:
            bad.append((number, kind, repr(e)[:90], [round(v) for v in M.box(group)]))
            continue
        for q, style in jobs:
            try: out.append((M.restyle(M.compose(q), style > 0), style, R.signature([original[n] for i in q for n in i.ids if n >= 0]), number, [round(v) for v in M.box(q)]))
            except Exception as e: bad.append((number, kind, repr(e)[:90], [round(v) for v in M.box(q)]))
    return out, bad, kinds


if __name__ == '__main__':
    path, first, last, report = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
    t, s = time.time(), Source(path)
    found, bad, kinds = [], [], collections.Counter()
    for n in range(first, last + 1):
        a, b, c = formulas(s, n)
        found += a; bad += b; kinds += c
    problems = R.check([f[:3] for f in found], workers=int(sys.argv[5]) if len(sys.argv) > 5 else 2)
    wrong = [(f[3], f[4], f[1], p, f[0]) for f, p in zip(found, problems) if p]
    json.dump(dict(first=first, last=last, formulas=len(found), kinds=kinds, unparsed=bad, mismatched=wrong), open(report, 'w', encoding='utf8'), ensure_ascii=False)
    print(first, last, 'formulas', len(found), 'unparsed', len(bad), 'mismatched', len(wrong), dict(kinds), round(time.time() - t, 1), 's')
