"""Compare the words of the web edition with an independent text extraction (pdftotext).

python coverage.py ID PDF [first last]
Every run of three words on a printed page must occur in the edition.
"""
import gzip, json, re, subprocess, sys, unicodedata
from collections import Counter
from pathlib import Path

LIG = str.maketrans({'ﬁ': 'fi', 'ﬂ': 'fl', 'ﬀ': 'ff', 'ﬃ': 'ffi', 'ﬄ': 'ffl', '’': "'", '‘': "'"})


def words(text, math=False):
    text = text.translate(LIG)
    return re.findall(r"[A-Za-zÀ-ž]{3,}(?:'[a-z]+)?", text)


def edition(id):
    root = Path('content/research-editions') / id
    out = []
    for c in json.loads((root / 'chapters.json').read_text('utf8')):
        gz = root / 'text' / (c['slug'] + '.txt.gz')
        if gz.exists(): text = json.loads(gzip.decompress(gz.read_bytes()))['text']
        else: text = re.sub(r'!\[[^\]]*\]\([^)]*\)', ' ', (root / (c['slug'] + '.md')).read_text('utf8'))
        out.append((c['slug'], c['title'] + '\n' + text))
    return out


def heads(line):
    """Running heads repeat on many pages."""
    return HEADS[re.sub(r'\d+', '', line).strip()] > 2


HEADS = Counter()


def main(id, pdf, *span):
    units = edition(id)
    grams, single = set(), Counter()
    for slug, text in units:
        # Words inside formulas are kept: the printed page does not separate them.
        text = re.sub(r'\]\([^)]*\)', ' ', text)
        text = re.sub(r'\\(?:operatorname\*?|text(?:it|bf|rm)?|mathrm|mathbf|mathtt|mathsf)\b', ' ', text)
        text = re.sub(r'\\[A-Za-z]+', ' ', text)
        w = [x.lower() for x in words(text)]
        single.update(w)
        grams.update(zip(w, w[1:], w[2:]))
        grams.update(zip(w, w[1:]))
    raw = subprocess.run(['pdftotext', '-enc', 'UTF-8', pdf, '-'], capture_output=True).stdout.decode('utf8', 'replace').split('\f')
    for page in raw:
        top = next((l for l in page.split('\n') if l.strip()), '')
        HEADS[re.sub(r'\d+', '', top).strip()] += 1
    first, last = map(int, span) if span else (1, len(raw) - 1)
    report, total, missing = [], 0, 0
    printed = Counter()
    for n in range(first, last + 1):
        text = raw[n - 1]
        lines = [l for l in text.split('\n') if l.strip()]
        if len(lines) > 3 and n > 2 and heads(lines[0]): lines = lines[1:]
        text = '\n'.join(lines)
        joined = re.sub(r'([a-zà-ž])-\n([a-zà-ž])', r'\1\2', text)
        w = [x.lower() for x in words(joined)]
        printed.update(w)
        lost = [x for x in w if x not in single]
        pairs = [(a, b) for a, b in zip(w, w[1:]) if (a, b) not in grams]
        total += len(w); missing += len(lost)
        report.append((n, len(w), lost, pairs))
    print(id, 'words', total, 'not found', missing, 'pairs broken', sum(len(p) for _, _, _, p in report))
    # Runs of ordinary words that the edition does not contain in this order.
    for n, count, lost, pairs in report:
        w = [x.lower() for x in words(re.sub(r'([a-zà-ž])-\n([a-zà-ž])', r'\1\2', '\n'.join([l for l in raw[n - 1].split('\n') if l.strip()][1:])))]
        run = []
        for a, b in zip(w, w[1:] + ['']):
            if b and (a, b) not in grams and single[a] > 2 and single[b] > 2 and len(a) > 3: run.append(a + ' ' + b)
            else:
                if len(run) >= 2: print('  page', n, run[:6])
                run = []
    log = lambda k: not re.search(r'[aeiou]', k)
    short = [(k, v, single[k]) for k, v in printed.items() if single[k] < v and len(k) > 3 and not log(k)]
    short.sort(key=lambda t: t[2] - t[1])
    print('used less often than printed', len(short), sum(b - c for a, b, c in short), short[:150])
    worst = sorted(report, key=lambda r: -len(r[3]) / (r[1] + 20))[:25]
    for n, count, lost, pairs in worst: print(n, count, len(pairs), lost[:8], [' '.join(p) for p in pairs[:7]])
    Path('tmp/pdfmath-cache/build/' + id + '.coverage.json').write_text(json.dumps(report), 'utf8')


main(*sys.argv[1:])
