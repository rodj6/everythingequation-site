"""Export the four original vector diagrams. No alteration to the deposited PDF."""
from pathlib import Path
import hashlib
import re
import pymupdf as fitz

base = Path("public/publications/research-editions/two-geometries")
paper = base / "paper.pdf"
assert hashlib.sha256(paper.read_bytes()).hexdigest() == "c758d760d15f960c012b7b26a4a2e8ac171bc8ec5cc2de57979dcc83459b6658"
boxes = [(2, 162, 253, 450, 374), (5, 147, 334, 465, 422),
         (11, 176, 70, 436, 167), (19, 91, 70, 521, 203)]
with fitz.open(paper) as doc:
    for i, (n, *box) in enumerate(boxes, 1):
        page = doc[n-1]
        left, top, right, bottom = box
        for area in [(0, 0, 612, top), (0, bottom, 612, 792),
                     (0, top, left, bottom), (right, top, 612, bottom)]:
            page.add_redact_annot(fitz.Rect(area), fill=False)
        page.apply_redactions()
        page.set_cropbox(fitz.Rect(box))
        svg = page.get_svg_image(text_as_path=True)
        assert not re.search(r"<(?:script|image|foreignObject|text)\b|href=\x22(?!#)", svg)
        (base / f"figure-{i}.svg").write_text(svg, encoding="utf8", newline="\n")
