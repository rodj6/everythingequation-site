"""Read pdfTeX pages as named glyphs and rules in paint order.

pdfTeX paints boxes in the order TeX built them, so scripts, limits, numerators
and denominators arrive in a fixed sequence. The parser relies on that order.
"""
from dataclasses import dataclass, field
import functools
import pymupdf
from fontTools.t1Lib import T1Font
from fontTools.pens.boundsPen import BoundsPen

CLASSES = (('LMMathItalic', 'mi'), ('LMMathSymbols', 'sy'), ('LMMathExtension', 'ex'), ('MSBM', 'bb'),
           ('MSAM', 'am'), ('EUFM', 'fr'), ('rsfs', 'rs'), ('LMRomanCaps', 'sc'), ('LMMono', 'tt'),
           ('LMSans', 'sf'), ('TeXGyre', 'sf'), ('LMRoman', 'rm'))
CANONICAL = {'\u2126': '\u03a9', '\u2206': '\u0394', '\u00b5': '\u03bc', '\u00ad': '-'}


def font_class(name):
    for prefix, cls in CLASSES:
        if name.startswith(prefix):
            if cls == 'rm':
                if 'BoldItalic' in name: return 'bi'
                if 'Bold' in name: return 'bf'
                if 'Italic' in name: return 'it'
            if cls == 'mi' and 'Bold' in name: return 'mb'
            return cls
    raise ValueError('Unknown font ' + name)


@dataclass(eq=False)
class Item:
    id: int
    kind: str            # g glyph, r rule, c composite
    cls: str
    name: str            # glyph name, or the characters for text fonts
    size: float
    x0: float
    x1: float
    y: float             # baseline
    top: float
    bot: float
    page: int
    tex: str = ''
    ids: list = field(default_factory=list)
    href: str = None
    tag: dict = field(default_factory=dict)


def frames(out, drawings, number):
    """Four strokes around content: a proof mark, or a boxed formula."""
    posts = [d for d in drawings if d['type'] == 's' and d['rect'].width < .01 and d['rect'].height > 4]
    bars = [p for p in out if p[1].kind == 'r']
    used, dead = set(), set()
    for a in posts:
        for b in posts:
            ra, rb = a['rect'], b['rect']
            if id(a) in used or id(b) in used or not ra.x0 + 4 < rb.x0 or abs(ra.y0 - rb.y0) > .1 or abs(ra.y1 - rb.y1) > .1: continue
            hit = [p for p in bars if id(p) not in dead and abs(p[1].x0 - ra.x0) < .6 and abs(p[1].x1 - rb.x0) < .6 and (abs(p[1].y - ra.y0) < .6 or abs(p[1].y - ra.y1) < .6)]
            inner = [d for d in posts if d is not a and d is not b and ra.x0 < d['rect'].x0 < rb.x0 and d['rect'].y0 >= ra.y0 - .1 and d['rect'].y1 <= ra.y1 + .1]
            if len(hit) != 2 or inner: continue
            used |= {id(a), id(b)}
            dead |= {id(p) for p in hit}
            small = rb.x0 - ra.x0 < 9
            y = ra.y1 if small else (ra.y0 + ra.y1) / 2
            item = Item(0, 'g' if small else 'f', 'am' if small else 'frame', 'square' if small else 'frame', 10.91 if small else 0, ra.x0, rb.x0, y, ra.y0, ra.y1, number)
            out.append((min(p[0] for p in hit), item))
    return [p for p in out if id(p) not in dead], [d for d in drawings if id(d) not in used]


class Source:
    def __init__(self, path):
        self.doc = pymupdf.open(path)
        self.fonts = {}
        self.metrics = {}
        self.destinations = self.doc.resolve_names()

    def load_fonts(self, page):
        for xref, _, _, base, *_ in page.get_fonts():
            name = base.split('+')[-1][:24]
            cls = font_class(name)
            if cls not in ('mi', 'mb', 'sy', 'ex', 'bb', 'am', 'fr', 'rs') or name in self.fonts:
                continue
            t = T1Font.__new__(T1Font)
            t.data, t.encoding = self.doc.extract_font(xref)[3], 'ascii'
            t.parse()
            glyphs, order = t.getGlyphSet(), list(t['CharStrings'])
            self.fonts[name] = (order, glyphs)

    def ink(self, font, glyph):
        key = font, glyph
        if key not in self.metrics:
            glyphs = self.fonts[font][1]
            pen = BoundsPen(glyphs)
            glyphs[glyph].draw(pen)
            self.metrics[key] = pen.bounds or (0, 0, 0, 0)
        return self.metrics[key]

    def page(self, number):
        """Items of a 1-based physical page in paint order, with drawings kept apart."""
        page = self.doc[number - 1]
        self.load_fonts(page)
        out = []
        for trace in page.get_texttrace():
            font = trace['font'][:24]
            cls = font_class(font)
            size = round(trace['size'], 2)
            for code, gid, (x, y), box in trace['chars']:
                if gid == -1:              # later letters of a ligature
                    out[-1][1].name += chr(code)
                    continue
                if cls in ('mi', 'mb', 'sy', 'ex', 'bb', 'am', 'fr', 'rs'):
                    name = self.fonts[font][0][gid]
                    b = self.ink(font, name)
                    s = size / 1000
                    top, bot, left, right = y - b[3] * s, y - b[1] * s, x + b[0] * s, x + b[2] * s
                    item = Item(0, 'g', cls, name, size, x, max(box[2], x), y, top, bot, number)
                    item.tag['ink'] = left, right
                else:
                    name = CANONICAL.get(chr(code), chr(code))
                    item = Item(0, 'g', cls, name, size, x, box[2], y, y - .7 * size, y + .2 * size, number)
                out.append(((trace['seqno'], len(out)), item))
        drawings = []
        for path in page.get_drawings():
            r = path['rect']
            rule = None
            if r.height <= 1.3 and r.width > 1.5 and len(path['items']) == 1 and path['items'][0][0] in 'lr' + 're':
                w = path.get('width') or 0
                rule = Item(0, 'r', 'rule', 'h', 0, r.x0, r.x1, (r.y0 + r.y1) / 2, r.y0 - (w / 2 if r.height < .01 else 0), r.y1 + (w / 2 if r.height < .01 else 0), number)
            if rule:
                out.append(((path['seqno'], 0), rule))
            else:
                drawings.append(path)
        out, drawings = frames(out, drawings, number)
        out.sort(key=lambda p: p[0])
        items = [i for _, i in out]
        for n, item in enumerate(items):
            item.id = n
            item.ids = [n]
        links = []
        for link in page.get_links():
            target = link.get('nameddest') or link.get('name') or link.get('uri')
            if target:
                links.append((link['from'], target))
        for item in items:
            cx, cy = (item.x0 + item.x1) / 2, item.y - .25 * item.size
            for rect, target in links:
                if rect.x0 - .3 <= cx <= rect.x1 + .3 and rect.y0 - 1 <= cy <= rect.y1 + 1:
                    item.href = target
                    break
        return items, drawings, page.rect
