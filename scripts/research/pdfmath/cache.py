"""Extract page glyphs once and keep them for later passes.

python cache.py PDF NAME [workers]     writes tmp/pdfmath-cache/pages/NAME/*.pkl
"""
import pickle, sys, time
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
from extract import Source, Item

ROOT = Path('tmp/pdfmath-cache/pages')
STEP = 96


def build(job):
    path, name, first, last = job
    s = Source(path)
    pages = {}
    for n in range(first, last + 1):
        items, drawings, rect = s.page(n)
        kept = [dict(type=d['type'], rect=tuple(d['rect']), color=d.get('color'), fill=d.get('fill')) for d in drawings]
        pages[n] = ([tuple(getattr(i, f) for f in ('kind', 'cls', 'name', 'size', 'x0', 'x1', 'y', 'top', 'bot', 'href')) + (i.tag.get('ink'),) for i in items], kept, tuple(rect))
    (ROOT / name / f'{first:04d}.pkl').write_bytes(pickle.dumps(pages, 5))


class Pages:
    def __init__(self, name):
        self.name = name
        self.folder, self.held = ROOT / name, {}

    def page(self, n):
        import pymupdf
        first = (n - 1) // STEP * STEP + 1
        if first not in self.held:
            self.held[first] = pickle.loads((self.folder / f'{first:04d}.pkl').read_bytes())
        raw, drawings, rect = self.held[first][n]
        items = []
        for k, (kind, cls, name, size, x0, x1, y, top, bot, href, ink) in enumerate(raw):
            i = Item(k, kind, cls, name, size, x0, x1, y, top, bot, n, href=href)
            i.ids = [k]
            if ink: i.tag['ink'] = ink
            items.append(i)
        return items, [dict(d, rect=pymupdf.Rect(d['rect'])) for d in drawings], pymupdf.Rect(rect)


if __name__ == '__main__':
    path, name = sys.argv[1:3]
    t = time.time()
    s = Source(path)
    (ROOT / name).mkdir(parents=True, exist_ok=True)
    count = len(s.doc)
    dests = {k: (v['page'] + 1, v['to'][0], s.doc[v['page']].rect.height - v['to'][1]) for k, v in s.destinations.items() if v.get('page', -1) >= 0}
    (ROOT / name / 'about.pkl').write_bytes(pickle.dumps(dict(pages=count, destinations=dests, toc=s.doc.get_toc(simple=False)), 5))
    jobs = [(path, name, a, min(a + STEP - 1, count)) for a in range(1, count + 1, STEP)]
    with ProcessPoolExecutor(int(sys.argv[3]) if len(sys.argv) > 3 else 6) as pool: list(pool.map(build, jobs))
    print(name, count, 'pages', len(dests), 'destinations', round(time.time() - t, 1), 's')
