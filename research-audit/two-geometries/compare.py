"""Offline comparison of the 23 printed pages with the reviewed HTML.

The PDF is authoritative. This verifies ordered prose, numeral/letter and
operator inventories and target locations. The test cannot certify mathematical
meaning, the layout of a subscript or the validity of a proof.
"""
from collections import Counter, defaultdict
from pathlib import Path
from hashlib import sha256
import json
import re
import sys
import unicodedata
from urllib.parse import urlsplit

import pymupdf as fitz
from lxml import html


audit = Path("research-audit/two-geometries")
site = Path("content/research-editions/two-geometries")
pdf = Path("public/publications/research-editions/two-geometries/paper.pdf")
ledger = json.loads((audit / "pdf-comparison.json").read_text())
assert sha256(pdf.read_bytes()).hexdigest() == ledger["pdfSha256"]
doc = fitz.open(pdf)
assert len(doc) == ledger["physicalPages"] == 23
chapters = json.loads((site / "chapters.json").read_text())
base = "/research/two-geometries/"
assert [c["slug"] for c in chapters] == ["abstract"] + [f"section-{i}" for i in range(1,10)] + ["appendix-a","contributions","references"]
assert [(c["title"], c["firstPage"]) for c in chapters[1:]] == [(name, start) for _,name,start in doc.get_toc()[1:]]
assert doc.metadata["title"] == "Two Geometries of Arithmetic Sign Classes"
assert doc.metadata["author"] == "Jeremy Rodgers"
assert doc.metadata["subject"] == "Grid overlaps, sharp inertia bounds and hidden prime factors"
assert "https://doi.org/10.5281/zenodo.25431696" in [r.get("uri") for r in doc[0].get_links()]
assert [c["url"] for c in ledger["chapters"]] == [base+c["slug"] for c in chapters]
locations = {k: v["page"]+1 for k,v in doc.resolve_names().items()}
papers = {c["slug"]:html.fragment_fromstring((site/(c["slug"]+".html")).read_text(encoding="utf8"), create_parent="article") for c in chapters}

def norm(s):
    return unicodedata.normalize("NFKC",s).replace("−","-").replace("⩽","≤").replace("⩾","≥")
def digest(text):
    return sha256(text.encode()).hexdigest()

figures = {2:(162,253,450,374),5:(147,334,465,422),11:(176,70,436,167),19:(91,70,521,203)}
def printed(n):
    # Exclude page furniture, title/contents and the four vector diagrams.
    spans=[]
    for block in doc[n-1].get_text("dict")["blocks"]:
        for line in block.get("lines", []):
            for s in line["spans"]:
                x,y=s["origin"]
                if n==1 and not (180 < y < 375): continue
                if y<65 or y>735: continue
                if n in figures and (x,y) in fitz.Rect(figures[n]): continue
                spans.append((s["font"],norm(s["text"])))
    return spans

def page(el):
    return int(el.xpath("ancestor-or-self::*[@data-source-page][1]")[0].get("data-source-page"))

def source_name(fragment):
    if re.fullmatch(r"(?:theorem|lemma|proposition|definition)-\d+\.\d+",fragment):
        return "theorem."+fragment.split("-")[1]
    if re.fullmatch(r"eq-\d+\.\d+",fragment): return "equation."+fragment[3:]
    if fragment.startswith("sub-"): return "subsection."+fragment[4:]
    if fragment.startswith("figure-"): return "figure.caption."+str([0,2,3,4,6][int(fragment[-1])])
    if fragment=="table-1": return "table.caption.5"
    if fragment.startswith("ref-"): return "cite."+["","gower","khot","lenstra","mixon","observatory","wald"][int(fragment[-1])]
    return None

htmlLinks=defaultdict(list)
external=[]
named={}
pages=defaultdict(list)
metrics=Counter()
for c in chapters:
    slug=c['slug']
    paper=papers[slug]
    pages[c["firstPage"]].append(("prose",c["number"]+c["title"]))
    for el in paper.xpath("//*[@id]"):
        key=el.get("id")
        n=page(el)
        assert c["firstPage"]<=n<=c["lastPage"], (slug,n)
        src=source_name(key)
        if src:
            assert src not in named
            assert locations[src]==n, (src,n,locations[src])
            named[src]=base+slug+"#"+key
    for el in paper.xpath("//a"):
        href=el.get("href")
        u=urlsplit(href)
        if u.path.startswith(base):
            src=source_name(u.fragment) if u.fragment else u.path[len(base):].replace("section-","section.").replace("appendix-a","appendix.A")
            assert src, href
            htmlLinks[page(el)].append(src)
        else:
            external.append(("https://www.everythingequation.com" if not u.scheme else "")+href)
    metrics["displayed"]+=len(paper.xpath("//div[@class='edition-formula']"))
    metrics["inline"]+=len(paper.xpath("//annotation"))-len(paper.xpath("//div[@class='edition-formula']"))
    metrics["formal"]+=len(paper.xpath("//section[@class='edition-result']"))
    metrics["proofs"]+=len(paper.xpath("//section[@class='edition-proof']"))
    metrics["tables"]+=len(paper.xpath("//table"))
    metrics["figures"]+=len(paper.xpath("//img[@alt]"))
    metrics["references"]+=len(paper.xpath("//p[starts-with(@id,'ref-')]"))
    # Select only MathML, ignoring TeX annotations and the duplicate visual layer.
    for radical in paper.xpath("//msqrt"):
        radical.text="√"+(radical.text or "")
    for el in paper.xpath("//span[@class='katex-html']|//annotation"):
        el.drop_tree()
    for value in paper.xpath("//text()"):
        el=value.getparent()
        if value.is_tail: el=el.getparent()
        if not value.strip(): continue
        pages[page(el)].append(("math" if el.xpath("ancestor-or-self::math") else "prose",norm(value)))
assert external == [r["uri"] for r in doc[22].get_links() if "uri" in r]
expected={k for k in locations if k.startswith(("theorem.","equation.","subsection.","figure.","table.","cite."))}
assert named.keys()==expected
for n in range(2,24):
    pdfLinks=[r["nameddest"] for r in doc[n-1].get_links() if "nameddest" in r]
    assert pdfLinks==htmlLinks[n], (n,pdfLinks,htmlLinks[n])
    metrics["internalLinks"]+=len(pdfLinks)
comparisons=[]
for n in range(1,24):
    raw=printed(n)
    actual=pages[n]
    alphabet=r"[A-Za-z0-9+=<>≤≥∈⊆∅±λδΔμπσχΓ∞∩∪√∑∗∘∣∤∼∋∏⊤⋅△⨂⪯⪰≡⌊⌋⟨⟩′^↦̸-]"
    # Font codes for scalable operators and stretched bars in this particular PDF.
    def symbol(font, text):
        if font.startswith("LMMathExtension"):
            return text.replace("\x0c"*5,"∣").translate(str.maketrans("XPQYOpbc","∑∑∏∏⨂√^^"))
        if font.startswith("LMMathSymbols"):
            return text.translate(str.maketrans("7→|·◦","↦ ∣⋅∘"))
        if font.startswith("LMSans"):
            return text.replace("T","⊤")
        if font.startswith("LMMathItalic"):
            text=text.replace("i/","i̸")  # negation overlay at the second sum in Appendix A.2
        return text.replace("∆","Δ").replace("-","")
    raw=[(f,symbol(f,s)) for f,s in raw]
    actual=[(f,s.replace("≠","≠").replace("∉","∉").replace("⋯","⋅⋅⋅") if f=="math" else s.replace("-",""))for f,s in actual]
    pdfchars=Counter(re.findall(alphabet,''.join(s for _,s in raw)))
    webchars=Counter(re.findall(alphabet,''.join(s for _,s in actual)))
    prose1=''.join(re.findall('[A-Za-z]+',''.join(s for f,s in raw if f.startswith(('LMRoman','LMMono')))))
    # KaTeX writes mod as three ordinary letters in MathML.
    roman=[]
    for i,(f,s) in enumerate(actual):
        if f=='math' and actual[i:i+3]==[('math','m'),('math','o'),('math','d')]: roman.append(('math','mod'))
        else: roman.append((f,s))
    prose2=''.join(re.findall('[A-Za-z]+',''.join(s for f,s in roman if f=='prose' or s.strip() in ['log','min','max','lcm','odd','gcd','exp','Cov','rank','sgn','mod'])))
    assert pdfchars==webchars, (n, pdfchars-webchars,webchars-pdfchars)
    assert prose1==prose2,(n,prose1,prose2)
    comparisons.append(dict(page=n,proseLetters=len(prose1),orderedProseSha256=digest(prose1),glyphs=pdfchars.total(),internalLinks=len(htmlLinks[n])))
# Compare all seven tables in source order, including fractions, signs and
# rounded decimal values. Use the printed text operators within the page box.
table_boxes = [(7,73,163),(7,201,250),(17,420,501),(18,359,426),(21,110,184),(21,553,643),(22,158,263)]
tables = [el for paper in papers.values() for el in paper.xpath("//table")]
assert len(tables)==len(table_boxes)
table_checks=[]
for table, (n,y1,y2) in zip(tables,table_boxes):
    assert page(table)==n
    def cells(s):
        return re.sub(r"\s", "", norm(s).replace("∆","Δ"))
    region=fitz.Rect(70,y1,545,y2)
    source=cells(doc[n-1].get_text(clip=region))
    web=cells(table.text_content())
    assert source==web, (n,source,web)
    table_checks.append(dict(page=n,id=table.getparent().get("id"),rows=len(table.xpath(".//tr")),sha256=digest(web)))
# Reconcile the individual argument stops, including the delayed conclusions.
kinds = ("definition","theorem","proposition","lemma")
arguments=[]
for slug,paper in papers.items():
    for entry in paper.xpath("//section[@class='edition-result']"):
        key = entry.get("id")
        kind,number=key.split("-")
        assert kind in kinds
        path = base+slug+"#"
        proof = [] if kind=="definition" else ["proof-"+number]
        if number=="5.1":
            proof.insert(0,"proof-5.1-start")
        for dst in proof: assert len(paper.xpath("//*[@id='"+dst+"']")) == 1
        arguments.append(dict(page=page(entry),statement=path+key,
                            heading=entry.xpath("./h4")[0].text_content(),argument=[path+dst for dst in proof]))
assert metrics["formal"]==23 and metrics["proofs"]==21
metrics["numberedDisplays"]=sum(1 for k in named if k.startswith("equation."))
metrics["unnumberedDisplays"]=metrics["displayed"]-metrics["numberedDisplays"]
metrics["tableRows"]=sum(t["rows"] for t in table_checks)
metrics["subsections"]=sum(1 for k in named if k.startswith("subsection."))
metrics["proseLetters"]=sum(r["proseLetters"] for r in comparisons)
metrics["checkedGlyphs"]=sum(r["glyphs"] for r in comparisons)
result = dict(pdfSha256=ledger["pdfSha256"], transcriptionSha256=ledger["sourceSha256"],
              chapters=ledger["chapters"],counts=metrics,pages=comparisons,
              namedDestinations=named,tables=table_checks,bibliographyLinks=external,arguments=arguments)
out = audit/"source-coverage.json"
if "--write" in sys.argv:
    out.write_text(json.dumps(result,indent=2,ensure_ascii=False)+"\n",encoding="utf8",newline="\n")
else:
    assert result==json.loads(out.read_text(encoding="utf8")),"Comparison changed. Inspect the edition and source before refreshing."
print("All 23 pages compared.",dict(metrics))
