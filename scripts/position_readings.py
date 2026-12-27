"""Rejoin split vector readings in the older PDF-only editions.

Apply after page assembly and anchor restoration. The PDF and SVG paint
lists are immutable. Refer to the original symbols in their own physical
coordinates. A checked transcription is attached to that same reading.
Use --stage before --write. The normal converters also use apply_readings.
"""
import collections, hashlib, html, json, re, sys
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT=Path(__file__).resolve().parents[1]
LEDGER=ROOT/'research-audit/shadow-release/position-readings.json'
CONTENT=ROOT/'content/research-editions'
ASSETS=ROOT/'public/publications/research-editions'
STAGE=ROOT/'tmp/position-preview'

def sha(s):
    return hashlib.sha256(s.encode('utf8') if isinstance(s,str) else s).hexdigest()

def load(file):return json.loads(file.read_bytes())
def unique(s,old,new):
    if s.count(old)!=1:raise ValueError(('Ambiguous location',s.count(old),old[:120]))
    return s.replace(old,new)
def fragment(s,anchor):
    pat=r'<figure class="rh-formula" id="'+re.escape(anchor)+r'"[^>]*>.*?</figure>'
    [block]=re.findall(pat,s,re.S)
    value=html.unescape(re.search(r'<pre [^>]+>(.*?)</pre>',block,re.S)[1])
    return block,value
def inline(s,key):
    [block]=re.findall(r'<span class="rh-inline-math" id="'+re.escape(key)+r'"[^>]*>.*?</code></span></span>',s,re.S)
    value=html.unescape(re.search(r'aria-label="([^"]*)"',block)[1])
    return block,value
def find_md(s,item):
    """Recover the exact covered block, even when the same short line
    occurs twice in the chapter. Bound the candidate by physical page."""
    head='<!-- Source PDF page '+str(int(item['anchor'][2:6]))+' -->'
    page=s.split(head)[1].split('<!-- Source PDF page ')[0].strip('\n')
    parts=page.split('\n\n')
    hits=[p for p in parts if sha(p)==item['transcriptSha256']]
    if not hits:raise ValueError(('Review page block',item['anchor']))
    return hits[0]
def amend_md(s,item,old,new,record):
    assert sha(old)==item['transcriptSha256'],item['anchor']
    head='<!-- Source PDF page '+str(int(item['anchor'][2:6]))+' -->'
    pre,body=s.split(head)
    page,mark,tail=body.partition('<!-- Source PDF page ')
    # Several raised or lowered letters on one page can have the same
    # transcript. Identify this occurrence by the ordered block hashes.
    occurrences=[b['anchor'] for b in record['blocks'] if b['transcriptSha256']==item['transcriptSha256']]
    spots=list(re.finditer(r'(?:^|(?<=\n\n))'+re.escape(old)+r'(?=\n\n|\n?$)',page))
    assert len(spots)==len(occurrences),(item['anchor'],occurrences,len(spots))
    hit=spots[occurrences.index(item['anchor'])]
    a,b=hit.span()
    if new:
        page=page[:a]+new+page[b:]
        item['transcriptSha256']=sha(new)
    elif page[b:b+2]=='\n\n':page=page[:a]+page[b+2:]
    else:
        assert page[a-2:a]=='\n\n'
        page=page[:a-2]+page[b:]
    return pre+head+page+mark+tail
def pos(raw,anchor,block,x):
    before,old=fragment(raw,anchor)
    assert sha(old)==block['notationSha256'],anchor
    assert old.strip()==x['positional'],(anchor,old,x['positional'])
    return before,old
def box_union(a,b):return [min(a[0],b[0]),min(a[1],b[1]),max(a[2],b[2]),max(a[3],b[3])]
def layered(work,pn,keys,region,inline_mode,clip=None):
    f='p-%04d.svg'%pn
    tree=ET.parse(ASSETS/work/'notation'/f)
    symbols={n.get('id'):n for n in tree.getroot() if n.tag.endswith('symbol')}
    boxes=[]
    for k in keys:
        x,y,w,h=map(float,symbols[k].get('viewBox').split())
        boxes.append([x,y,x+w,y+h])
    if region:assert max(abs(u-v) for u,v in zip(region,boxes[0]))<.001,keys
    frame=boxes[0]
    for b in boxes[1:]:frame=box_union(frame,b)
    if clip:
        frame=clip
    x0,y0,x1,y1=frame
    w,h=x1-x0,y1-y0
    assert w<650 and h<150,keys
    scale=f' style="width:{w/10.75:.3f}em;height:{h/10.75:.3f}em"' if inline_mode else ''
    src=(f'<svg class="rh-notation-vector" aria-hidden="true" focusable="false" '
         f'width="{w:.4f}" height="{h:.4f}" viewBox="0 0 {w:.4f} {h:.4f}" data-assembled="true"{scale}>')
    # With a split across three blocks the subscript can also include
    # ordinary text. Preserve the component identity for graph consumers
    # in the SVG definitions and display the continuous original ink.
    if clip:src+='<defs>'
    for k,(l,t,r,b) in zip(keys,boxes):
        src+=(f'<use href="/publications/research-editions/{work}/notation/{f}#{k}" '
              f'width="{r-l:.4f}" height="{b-t:.4f}" x="{l-x0:.4f}" y="{t-y0:.4f}"/>')
    if clip:
        full=symbols['source-page-'+str(pn)]
        a,b,w0,h0=map(float,full.get('viewBox').split())
        assert a==b==0 and 0<=x0<x1<w0 and 0<=y0<y1<h0
        src+=(f'</defs><use href="/publications/research-editions/{work}/notation/{f}#source-page-{pn}" '
              f'width="{w0:.3f}" height="{h0:.3f}" x="{-x0:.4f}" y="{-y0:.4f}"/>')
    return src+'</svg>'
def fold(page,keeper,old):
    """Preserve the removed fragment's attribution and every source span."""
    keeper.setdefault('joinedFrom',[]).append(old.copy())
    keeper['sourceSpans']+=old['sourceSpans']
    keeper['bbox']=box_union(keeper['bbox'],old['bbox'])
    page['blocks'].remove(old)
def mark(key,pn):
    return f'<span class="rh-source-anchor" id="{key}" data-source-page="{pn}"></span>'
def apply_readings(work,stage=False):
    data=load(LEDGER).get(work)
    if not data:return
    ledger=ROOT/'research-audit'/work/'coverage.json'
    audit=load(ledger)
    assert data['sourceSha256']==audit['sourceSha256']==sha((ASSETS/(work+'.pdf')).read_bytes())
    digest=sha(json.dumps(data,sort_keys=True))
    if audit.get('positionReview')==digest:return
    if 'positionReview' in audit:raise ValueError('Rebuild the edition from its pinned PDF before changing the reviewed readings')
    counts=audit['counts']
    index={b['anchor']:b for p in audit['pages'] for b in p['blocks']}
    by_chapter=collections.defaultdict(list)
    for key,x in data['readings'].items():by_chapter[x['chapter']].append((key,x))
    out={}
    for slug,items in by_chapter.items():
        src=CONTENT/work/(slug+'.html')
        txt=src.with_suffix('.md')
        raw=src.read_text('utf8')
        md=txt.read_text('utf8')
        existing=collections.Counter(re.findall(r'\bid="([^"]+)"',raw))
        for key,x in items:
            pn=x['page']
            block=index[key]
            page=audit['pages'][pn-1]
            assert block in page['blocks'] and block['chapter']==slug and block['transcription']=='unverified-positional'
            value=x['tex']
            before,old=pos(raw,key,block,x)
            after=before
            references=[key]
            old_md='```text\n'+old+'\n```'
            if x.get('between'):
                k=x['between']
                prose=index[k]
                chunk=re.search(r'<p class="rh-prose" id="'+k+r'"[^>]*>.*?</p>',raw,re.S)[0]
                subkeys=re.findall(r'<span class="rh-inline-math" id="([^"]+)"',chunk)
                assert subkeys and x.get('clip')
                references.extend(subkeys)
                raw=unique(raw,chunk,''.join(mark(b,pn) for b in [k,*subkeys]))
                md=amend_md(md,prose,find_md(md,prose),'',page)
                fold(page,block,prose)
                counts['unverifiedInlineRuns']-=len(subkeys)
                counts['blocks']-=1
                counts['proseBlocks']-=1
            if x.get('peer'):
                k=x['peer']
                mate=index[k]
                peer,former=fragment(raw,k)
                assert sha(former)==mate['notationSha256']
                raw=unique(raw,peer,mark(k,pn)+f'<span id="{k}-notation"></span>')
                md=amend_md(md,mate,find_md(md,mate),'',page)
                fold(page,block,mate)
                counts['blocks']-=1
                counts['unverifiedMathBlocks']-=1
                references.append(k)
            for partner in filter(bool,[x.get('join') or x.get('bring'),x.get('extra')]):
                references.append(partner)
                span,original=inline(raw,partner)
                part=index[partner.split('-l-')[0]]
                assert part['chapter']==slug and part in page['blocks']
                prose=find_md(md,part)
                other=next(c for c in part['inlineUnresolved'] if c['anchor']==partner)
                part['inlineUnresolved'].remove(other)
                part.setdefault('inlineChecked',[]).append(dict(other,status='checked with '+key,notationSha256=sha(value)))
                counts['unverifiedInlineRuns']-=1
                counts['checkedInlineRuns']=counts.get('checkedInlineRuns',0)+1
                if x.get('join'):
                    svg=layered(work,pn,references,x['region'],True,x.get('clip'))
                    assembled=(mark(key,pn)+f'<span class="rh-inline-math" id="{partner}" data-joined-reading="{key}" '
                         f'tabindex="0" aria-label="{html.escape("$"+value+"$")}">'+svg+
                         f'<span class="rh-inline-transcript"><code id="{key}-notation">{html.escape(value)}</code></span></span>')
                    raw=unique(unique(raw,before,''),span,assembled)
                    md=amend_md(md,block,old_md,'',page)
                    fold(page,part,block)
                    md=amend_md(md,part,prose,unique(prose,original,'$'+value+'$'),page)
                    counts['blocks']-=1
                    counts['unverifiedMathBlocks']-=1
                    break
                raw=unique(raw,span,mark(partner,pn))
                md=amend_md(md,part,prose,unique(prose,original,'').rstrip(),page)
            corrections=x.get('inlineCorrections',[])+([x['following']] if x.get('following') else [])
            for partner,clip,new in corrections:
                span,original=inline(raw,partner)
                part=index[partner.split('-l-')[0]]
                prose=find_md(md,part)
                other=next(c for c in part['inlineUnresolved'] if c['anchor']==partner)
                part['inlineUnresolved'].remove(other)
                part.setdefault('inlineChecked',[]).append(dict(other,status='checked against print',notationSha256=sha(new)))
                counts['unverifiedInlineRuns']-=1
                counts['checkedInlineRuns']=counts.get('checkedInlineRuns',0)+1
                svg=layered(work,pn,[partner],None,True,clip)
                assembled=(f'<span class="rh-inline-math" id="{partner}" tabindex="0" aria-label="{html.escape("$"+new+"$")}">'+svg+
                           f'<span class="rh-inline-transcript"><code>{html.escape(new)}</code></span></span>')
                raw=unique(raw,span,assembled)
                md=amend_md(md,part,prose,unique(prose,original,'$'+new+'$'),page)
            if x.get('join'):continue
            if len(references)>1 or x.get('clip'):
                svg=layered(work,pn,references,x['region'],False,x.get('clip'))
                after=re.sub(r'<svg\b.*?</svg>',lambda _:svg,after,count=1,flags=re.S)
            after=unique(after,'<summary>Selectable notation (positional transcription)</summary>','<summary>Checked LaTeX</summary>')
            start=after.index('>',after.index('<pre '))+1
            end=after.index('</pre>',start)
            after=after[:start]+html.escape(value)+after[end:]
            if x.get('ending'):after=after.replace('data-source-page=', 'data-continuation="true" data-source-page=',1)
            if x.get('part'):
                n=x['part']
                pair=x['mate']
                label=x['label']
                assert data['readings'][pair]['mate']==key
                after=after.replace('data-source-page=', f'data-equation-part="{n}" data-equation-pair="{pair}" data-equation-label="{label}" data-source-page=',1)
                # Keep the exact checked-transcript marker consumed by the
                # reader, Markdown extraction and source-map inspectors.
                after=after.replace('data-equation-part=',f'aria-label="Equation ({label}), part {n} of 2" data-equation-part=',1)
            raw=unique(raw,before,after)
            md=amend_md(md,block,old_md,'$$\n'+value+'\n$$',page)
            block.update(transcription='checked-latex',notationSha256=sha(value))
            counts['unverifiedMathBlocks']-=1
            counts['checkedMathBlocks']=counts.get('checkedMathBlocks',0)+1
        assert existing==collections.Counter(re.findall(r'\bid="([^"]+)"',raw)),slug
        out[src]=raw
        out[txt]=md
    final=[b for p in audit['pages'] for b in p['blocks']]
    assert len(final)==counts['blocks']
    assert sum(b['sourceSpans']for b in final)==counts['sourceSpans']
    audit['positionReview']=digest
    out[ledger]=json.dumps(audit,ensure_ascii=False,indent=2)+'\n'
    for file,s in out.items():
        target=STAGE/file.relative_to(ROOT) if stage else file
        target.parent.mkdir(exist_ok=True,parents=True)
        target.write_text(s,encoding='utf8')
    print(work,'reviewed',len(data['readings']),'in',len(by_chapter),'chapters')
if __name__=='__main__':
    if len(sys.argv)!=2 or sys.argv[1] not in ['--stage','--write']:raise SystemExit('Choose --stage or --write')
    for work in load(LEDGER):apply_readings(work,sys.argv[1]=='--stage')
