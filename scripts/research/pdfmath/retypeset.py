"""Typeset reconstructed formulas with pdfTeX and compare them with the publication.

Every formula becomes one page. The same Latin Modern fonts give the same glyph
names, so a match requires the same symbols in the same order at the same
heights, with horizontal differences limited to stretchable spaces.
"""
import hashlib, json, os, re, subprocess, tempfile, shutil
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from extract import Source

SAME = {'.': 'period', ',': 'comma', '•': 'bullet', '/': 'slash', '§': 'section', '<': 'less', '>': 'greater', '|': 'bar', '*': 'asteriskmath', '−': 'minus'}
FENCE = {'parenleft': '(', 'parenright': ')', 'bracketleft': '[', 'bracketright': ']', 'vextendsingle': 'bar', 'vextenddouble': 'bardbl'}


def names(signature):
    """Glyph names with one name for every size and construction of a fence."""
    out = []
    for n, x in enumerate(signature):
        name = SAME.get(x[0], x[0])
        stem = re.sub(r'(tp|bt|mid|ex|Bigg|bigg|Big|big)$', '', name) if re.match(r'(paren|bracket|brace|floor|ceiling|angbracket|vextend)', name) else name
        piece = name != stem and name.endswith(('tp', 'bt', 'mid', 'ex')) or name.startswith('vextend') or name == 'braceex'
        stem = FENCE.get(stem, stem)
        if piece and out and out[-1][1] and abs(out[-1][2] - x[2]) < .1: continue
        out.append((stem, piece, x[2], n))
    return out
CACHE = Path('tmp/pdfmath-cache')
DOCUMENT_PT = 11
PREAMBLE = r'''\documentclass[11pt]{article}
\usepackage[T1]{fontenc}\usepackage{lmodern,amsmath,amssymb,mathrsfs}
\newcommand\dabar{\mathrel{\vcenter{\hbox{\msam\char"39}}}}
\pagestyle{empty}\hoffset-1in\voffset-1in\paperwidth=1500pt\paperheight=700pt\pdfpagewidth=1500pt\pdfpageheight=700pt
\scrollmode
\newcommand\F[1]{\setbox0\hbox{#1}\shipout\vbox to 700pt{\vskip200pt\hbox to 1500pt{\kern20pt\box0\hss}\vss}}
'''


def format_file():
    """Preloaded packages. Building this once saves most of each run."""
    CACHE.mkdir(parents=True, exist_ok=True)
    preamble = PREAMBLE.replace('[11pt]', f'[{DOCUMENT_PT}pt]')
    key = hashlib.sha256(preamble.encode()).hexdigest()[:12]
    fmt = CACHE / f'rt{key}.fmt'
    if not fmt.exists():
        (CACHE / f'rt{key}.tex').write_text(preamble + '\\dump\n', 'utf8')
        subprocess.run(['pdflatex', '-ini', '-interaction=nonstopmode', f'-jobname=rt{key}', '&pdflatex', f'rt{key}.tex'], cwd=CACHE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
    return str((CACHE / f'rt{key}').resolve()).replace('\\', '/')


def one(job):
    """Typeset one batch. Formula n is on source line n + 2 and page n + 1."""
    folder, n, chunk = job
    name = f'c{n}'
    points = {10.91: '10.95', 9.96: '10', 8.97: '9', 11.96: '12', 14.35: '14.4', 17.22: '17.28', 7.97: '8'}
    body = ''.join('\\F{\\fontsize{' + points[abs(style)] + '}{14}\\selectfont$' + ('\\displaystyle ' if style > 0 else '') + tex.replace(r'\boxed{', '{') + '$}%\n' for tex, style in chunk)
    (folder / (name + '.tex')).write_text('\\begin{document}\n' + body + '\\end{document}\n', 'utf8')
    subprocess.run(['pdflatex', '-fmt=' + format_file(), '-interaction=nonstopmode', name + '.tex'], cwd=folder, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=170)
    pdf, log = folder / (name + '.pdf'), folder / (name + '.log')
    pages = 0
    if pdf.exists():
        s = Source(str(pdf))
        pages = len(s.doc)
    if pages != len(chunk):                    # an unrecoverable error: isolate it
        if pages: s.doc.close()
        if len(chunk) == 1: return [('error', 'no page')]
        half = len(chunk) // 2
        return one((folder, f'{n}a', chunk[:half])) + one((folder, f'{n}b', chunk[half:]))
    errors, message = {}, None
    for line in log.read_text('latin1').splitlines():
        if line.startswith('! '): message = line
        elif message and (m := re.match(r'l\.(\d+) ', line)):
            errors.setdefault(int(m[1]) - 2, message)
            message = None
    out = [('error', errors[p]) if p in errors else ('ok', signature(s.page(p + 1)[0])) for p in range(len(chunk))]
    s.doc.close()
    return out


def signature(items):
    g = [i for i in items if i.kind == 'g' or i.x1 - i.x0 > 1.5]
    # A stretched arrow repeats its bar. The number of repetitions follows the label width.
    g = [i for n, i in enumerate(g) if not (i.name in ('minus', '=') and n + 1 < len(g) and g[n + 1].name in ('minus', '=', 'arrowright', 'arrowdblright') and g[n + 1].x0 < i.x1 - .8 and abs(g[n + 1].y - i.y) < .1)]
    return [(i.name if i.kind == 'g' else 'rule', i.size, i.x0, i.y, i.x1 - i.x0) for i in g]


def difference(a, b):
    """First structural disagreement between printed and re-typeset formula."""
    fa, fb = names(a), names(b)
    na, nb = [x[0] for x in fa], [x[0] for x in fb]
    if na != nb:
        k = next((n for n, (p, q) in enumerate(zip(na, nb)) if p != q), min(len(na), len(nb)))
        return f'symbols at {k}: {na[k:k + 4]} / {nb[k:k + 4]}'
    if not a: return None
    fenced = [x[1] or a[x[3]][0].endswith(('big', 'Big', 'bigg', 'Bigg')) for x in fa]
    a, b = [a[x[3]] for x in fa], [b[x[3]] for x in fb]
    anchor = next((n for n, f in enumerate(fenced) if not f), 0)
    dy = a[anchor][3] - b[anchor][3]
    for k, (p, q) in enumerate(zip(a, b)):
        if fenced[k] or p[0].startswith(('paren', 'brace', 'bracket')) and p[1] > 9: continue
        if abs(p[1] - q[1]) > .35 and abs(p[1] - q[1]) > .052 * p[1]: return f'size at {k}: {p[0]} {p[1]} / {q[1]}'
        if abs(p[3] - q[3] - dy) > (2.4 if p[1] < 9 else 1.3): return f'height at {k}: {p[0]} {p[3] - q[3] - dy:.1f}'
        if k:
            shift = (p[2] - a[k - 1][2]) - (q[2] - b[k - 1][2])
            if min(p[2] - a[k - 1][2] - a[k - 1][4], q[2] - b[k - 1][2] - b[k - 1][4]) > 6: continue
            if abs(shift) > 4.5 + (.2 * abs(p[2] - a[k - 1][2])): return f'space at {k}: {a[k - 1][0]} {p[0]} {shift:.1f}'
    return None


def check(formulas, workers=6, size=1500):
    """formulas: list of (tex, style, printed signature). Style is the font size, negative for text style. Returns a list of problems or None.

    Typeset signatures are cached by TeX, so only new or changed formulas run."""
    format_file()
    store = CACHE / 'signatures' / os.environ.get('PDFMATH_SLICE', 'main')   # parallel runs never share files
    if DOCUMENT_PT != 11: store /= f'{DOCUMENT_PT}pt'
    store.mkdir(parents=True, exist_ok=True)
    keys = [hashlib.sha256((str(d) + ' ' + t).encode()).hexdigest() for t, d, _ in formulas]
    known = {}
    shards = {}
    for k in set(keys): shards.setdefault(k[:2], []).append(k)
    for shard, ks in shards.items():
        f = store / (shard + '.json')
        data = json.loads(f.read_text()) if f.exists() else {}
        known.update({k: data[k] for k in ks if k in data})
    todo = {k: (t, d) for k, (t, d, _) in zip(keys, formulas) if k not in known}
    if todo:
        folder = Path(tempfile.mkdtemp(prefix='retypeset-'))
        ks = list(todo)
        size = max(60, min(size, len(ks) // workers + 1))
        jobs = [(folder, n, [todo[k] for k in ks[a:a + size]]) for n, a in enumerate(range(0, len(ks), size))]
        with ThreadPoolExecutor(workers) as pool: flat = [r for p in pool.map(one, jobs) for r in p]
        shutil.rmtree(folder, ignore_errors=True)
        assert len(flat) == len(ks), (len(flat), len(ks))
        new = {k: [r[0], r[1]] for k, r in zip(ks, flat)}
        known.update(new)
        group = {}
        for k, v in new.items(): group.setdefault(k[:2], {})[k] = v
        for shard, data in group.items():
            f = store / (shard + '.json')
            old = json.loads(f.read_text()) if f.exists() else {}
            old.update(data)
            t = f.with_suffix(f'.{os.getpid()}.tmp')
            t.write_text(json.dumps(old))
            t.replace(f)
    return ['tex: ' + known[k][1] if known[k][0] == 'error' else difference(sig, known[k][1]) for k, (_, _, sig) in zip(keys, formulas)]
