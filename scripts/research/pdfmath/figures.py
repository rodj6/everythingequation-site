"""Cut the drawings of one publication out of its PDF as vector images.

python figures.py ID        reads research-audit/ID/edition.json.gz and figure-text.json
"""
import gzip, hashlib, json, re, sys
from pathlib import Path
import pymupdf as fitz
from build import SOURCES, walk

NAMES = {'arithmetic-spectral-bridge': 'Arithmetic_Spectral_Bridge_Paper_I_Rev01.pdf',
         'sounding-the-source': 'Sounding_the_Source.pdf',
         'heat-ratio-law': 'Recovering_Finite_Abelian_Groups_Paper_II_Rev02.pdf',
         'reflective-mathematics': 'Reflective_Mathematics_Edition_1_0.pdf.pdf'}


def slim(svg, width, height):
    """Leave out the letters of the page that lie outside the drawing, and unused outlines."""
    def near(m):
        t = re.search(r'transform="matrix\(([^)]*)\)"', m[0])
        if not t: return m[0]
        e, f = [float(v) for v in t[1].split(',')][4:]
        return m[0] if -30 < e < width + 30 and -30 < f < height + 30 else ''
    svg = re.sub(r'<use\b[^>]*/>\n?', near, svg)
    used = set(re.findall(r'(?:xlink:)?href="#([^"]+)"|url\(#([^)]+)\)', svg))
    used = {a or b for a, b in used}
    svg = re.sub(r'<path id="([^"]+)"[^>]*/>\n?', lambda m: m[0] if m[1] in used else '', svg)
    svg = re.sub(r'(<path id="font[^"]*" d=")([^"]*)', lambda m: m[1] + re.sub(r'(\.\d{4})\d+', r'\1', m[2]), svg)
    return svg


def main(id):
    home = Path('research-audit') / id
    doc = json.loads(gzip.decompress((home / 'edition.json.gz').read_bytes()))
    described = home / 'figure-text.json'
    words = json.loads(described.read_text('utf8')) if described.exists() else {}
    pdf = fitz.open(Path('../New Papers') / NAMES[id])
    out = Path('public/publications/research-editions') / id
    out.mkdir(parents=True, exist_ok=True)
    found = {b['id']: (b['page'], b['region']) for u in doc['units'] for b in walk(u['blocks']) if b['type'] == 'figure'}
    if doc['book']: found['cover'] = (1, None)
    record = {}
    for key, (page, region) in found.items():
        source = pdf[page - 1]
        clip = fitz.Rect(region) + (-9, -4, 9, 4) if region else source.rect
        clip &= source.rect
        one = fitz.open()
        leaf = one.new_page(width=clip.width, height=clip.height)
        leaf.show_pdf_page(leaf.rect, pdf, page - 1, clip=clip)
        svg = leaf.get_svg_image(text_as_path=True)
        svg = slim(svg, clip.width, clip.height)
        assert '<script' not in svg and 'href="http' not in svg
        (out / (key + '.svg')).write_text(svg, 'utf8', newline='\n')
        record[key] = dict(src=f'/publications/research-editions/{id}/{key}.svg', page=page, region=[round(v, 1) for v in clip],
                           width=round(clip.width), height=round(clip.height), sha256=hashlib.sha256(svg.encode('utf8')).hexdigest(),
                           alt=words.get(key, ''))
    (home / 'figures.json').write_text(json.dumps(record, indent=1, ensure_ascii=False) + '\n', 'utf8', newline='\n')
    print(id, len(record), 'figures', round(sum((out / (k + '.svg')).stat().st_size for k in record) / 1e6, 2), 'MB, without a description', [k for k, v in record.items() if not v['alt']][:80])


main(sys.argv[1])
