"""Version 3 to v14 Museum section and fragment comparison. No backup content copied."""
from baseline import OUT, put, H, load, Path, re, html, tarfile, json

folder=Path("content/rh-museum/reader")
manifest=json.loads((OUT/"archives.json").read_bytes())
def scope(raw):
    t=html.fragment_fromstring(raw.decode("utf-8"),create_parent=True)
    return {"ids":set(t.xpath(".//@id")), "characters":len(" ".join(t.text_content().split())),
            "math":len(t.xpath(".//rh-d|.//rh-m")), "sha256":H(raw)}
def describe(v):
    return {**v, "ids":len(v["ids"])}
def main():
    files={x.stem:scope(x.read_bytes()) for x in folder.glob("*.html")}
    moves={}
    totals={}
    for f in sorted(k for k in manifest["exceptions"] if k.startswith("museum-sync-")):
        data=totals[f]={"chapters":0,"identical":0,"anchors":0,"kept":0,"missing":{}}
        with tarfile.open("../_museum_transfer/"+f,"r|*") as t:
            for m in t:
                n=m.name.removeprefix("./")
                if not n.startswith("content/rh-museum/reader/") or not n.endswith(".html"):continue
                old=scope(t.extractfile(m).read())
                k=Path(n).stem
                target=k
                if k not in files:
                    assert re.match(r"^b-[2-7]-",k)
                    target="b-"+str(int(k[2])+1)+k[3:]
                new=files[target]
                d=sorted(old["ids"]-new["ids"])
                if d:data["missing"][k]=d
                data["chapters"]+=1
                data["identical"]+=int(old["sha256"]==new["sha256"])
                data["anchors"]+=len(old["ids"])
                data["kept"]+=len(old["ids"])-len(d)
                if k!=target:
                    item={"target":target,"v3":describe(old),"v14":describe(new),"lostAnchors":d}
                    if k in moves:assert moves[k]==item
                    moves[k]=item
        print(f,data)
    assert len(moves)==6 and set(v for t in totals.values()for names in t["missing"].values()for v in names)=={"eq-appB-laplace"}
    put(OUT/"museum-moves.json",dict(scope="Version changes. The six redirects preserve chapter routes. The obsolete equation label leads to an edition notice.",moves=moves,totals=totals))
if __name__=="__main__":main()
