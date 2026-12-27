"""Check references in the audit locally using the served route inventory and files."""
from pathlib import Path
from urllib.parse import urlsplit, unquote
from collections import Counter
from baseline import OUT,H
import re,json,pymupdf as fitz
j=lambda file: json.loads(file.read_bytes())
routes={x['path']:x for x in j(OUT/'final.routes.json')}
live=set()
totals=Counter()
issues=[]
for doc in sorted(OUT.glob('*.md')):
    text=doc.read_text('utf-8-sig')
    links=re.findall(r'\[[^\]\n]*\]\(([^)\n]+)\)',text)
    for literal in links:
        u=urlsplit(literal)
        if u.hostname:
            if u.hostname not in ('everythingequation.com','www.everythingequation.com'):
                totals['external-unchecked']+=1
                continue
            if u.path not in routes or routes[u.path]['hops'] is None:issues.append([doc.name,literal])
            live.add(u.path)
            totals['on-site']+=1
            continue
        p=doc.parent/unquote(u.path) if u.path else doc
        if not p.is_file():
            issues.append([doc.name,literal])
            continue
        totals['local']+=1
        if not u.fragment:continue
        if p.suffix=='.pdf':
            with fitz.open(p) as pdf:assert 1<=int(u.fragment.split('=')[1])<=len(pdf)
        elif p.suffix=='.md':
            assert 'id="'+u.fragment+'"' in p.read_text('utf8'),(p,u.fragment)
        else:raise ValueError(literal)
        totals['fragments']+=1
print(totals, len(live),'site routes',len(issues),'missing',issues[:3])
assert not issues
assert live=={x['route'] for x in j(OUT.parent/'chapter-browser.json')['checks']if x['route'].startswith('/research/reflective-mathematics/')}
if (OUT/'checks.json').is_file():
    data=j(OUT/'checks.json')
    assert data['build']==j(OUT/'final.http.json')['build']==Path('.next/BUILD_ID').read_text().strip()
    assert data['manifest']==H(Path('public/research-data/manifest.json').read_bytes())
    for name,want in data['files'].items():
        assert H(Path(name).read_bytes())==want,name
    print(len(data['files']),'matching evidence files',data['build'])
