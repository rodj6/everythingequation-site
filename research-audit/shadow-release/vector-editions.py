"""Retrofit the five older vector readers without rasterizing or replacing historical drawings.

Use from the site root. --bind is the once-only migration from the saved
before archive. --write checks the file hashes before applying a new edition.
The default checks the live assets against the evidence and needs no archive.
"""
import json, re, sys, zipfile, html, subprocess, collections
from pathlib import Path
from lxml import etree
from baseline import WORK,OUT,put,H
CAPTURES=OUT/'vector-bindings.json'
AUDIT=OUT/'vector-editions.json'
ROOTS=[Path('public/publications')/group/name for group,works in [
 ('source-lift',['yang-mills-companion','yang-mills-reconstruction']),
 ('source-readout/constructive',['detector-interfaces-companion','quantum-source-technical-companion','reader-methods-companion']),
]for name in works]
FIG=re.compile(r'<figure\b[^>]*>[\s\S]*?</figure>')
IMG=re.compile(r'<img [^>]*src="([^"]+)"[^>]*>')
ESCAPE=re.compile(r'[\0-\x09\x0b-\x1f\uf8eb-\uf8fe]')
GLYPHS=dict(zip((0,1,2,3,8,9,12,13,16,17,18,19,20,21,22,23,24,25,26,27,28,29),'()[]{}|‖(())[]⌊⌋⌈⌉{}⟨⟩'))
GLYPHS.update({16:'(',17:')',18:'(',19:')'})
# Adobe Symbol private-use pieces in the same font. Keep the column
# position in the raw, linear inventory. The TeX below has the full shape.
PIECES='⎛⎜⎝⎡⎢⎣⎧⎨⎩⎪⏐⎞⎟⎠⎤⎥⎦⎫⎬⎭'
GLYPHS.update({0xf8eb+i:c for i,c in enumerate(PIECES)})
def linear(t):
    return re.sub('\x0c+|\x0d+',lambda m:m[0][0],t).translate(GLYPHS)
def rd(p):
    return json.loads(p.read_bytes())
def original(p):
    return z.read(p.as_posix())
def original_text(p):return original(p).decode('utf8')
def source(folder):return Path('content')/folder.relative_to('public/publications')
def sign(s):return H(s.encode('utf8'))
def asset(s):return Path('public'+s)
def drawing(b):
    # Title and extracted data-text are metadata. The geometry and even
    # the original ordering of drawing instructions must be unchanged.
    return H(re.sub(rb'(?s)<title>.*?</title>|data-text="[^"]*"|data-text=\'[^\']*\'',b'',b))
def encode_json(value,folder):
    wide=folder.parent.name=='constructive'
    return (json.dumps(value,indent=2 if wide else None,ensure_ascii=False)+('' if wide else '\n')).encode('utf8')
def vector(r,caption):
    svg=original_text(asset(r))
    sub,count=re.subn(r'(?s)<title>.*?</title>',lambda m:'<title>'+html.escape(caption,quote=False)+'</title>',svg)
    assert count==1,r
    # Metadata on an individual glyph should still name exactly that glyph.
    new=ESCAPE.sub(lambda m:GLYPHS[ord(m[0])],sub).encode('utf8')
    etree.fromstring(new,etree.XMLParser(huge_tree=True,no_network=True,resolve_entities=False))
    assert drawing(new)==drawing(svg.encode('utf8')),r
    return new
def bind():
    panels=rd(WORK/'vector-panels.json')
    keys={u:r['sheet']for r in panels for u in [r['asset'],*r['also']]}
    assert len(keys)==346
    pairs={41:(40,),126:(132,),128:(127,257),129:(131,),151:(150,),256:(255,)}
    also=rd(WORK/'more-panels.json')
    for n,(u,v,_) in enumerate(also,296):
        assert u not in keys and v not in keys
        keys[u]=n;keys[v]=-n
    # The denominator, an index or a subscript occurs in its own image.
    lines={3:'j=0',134:'l=0',135:'h',136:'i',137:'i,j',86:'8',87:'j=0',143:'j=0',144:'U',202:'j=0',273:'n'}
    found={}
    for folder in ROOTS:
        inv={r['asset']:r for r in json.loads(original(folder/'formula-inventory.json'))}
        for path in sorted(source(folder).glob('*.html')):
            previous=None
            text=original_text(path)
            for match in FIG.finditer(text):
                images=IMG.findall(match[0])
                if len(images)!=1 or images[0]not in inv:continue
                u=images[0];r=inv[u];n=keys.get(u)
                prior=found.get(previous)
                if prior and prior['page']==r['sourcePage'] and lines.get(prior['number'])==r['text']:
                    assert not n
                    n=-prior['number']
                if not n:
                    previous=None
                    continue
                if n in pairs:
                    assert prior and prior['number']in pairs[n],(n,previous)
                    n=-prior['number']
                if n<0:
                    assert prior and prior['number']==-n and prior['page']==r['sourcePage']
                assert u not in found,u
                assert '<a 'not in match[0] and '<pre>'in match[0]
                found[u]={'number':n,'page':r['sourcePage'],'chapter':path.as_posix(),
                          'figure':sign(match[0]),'paper':folder.name,'paths':drawing(original(asset(u)))}
                previous=u
    assert not set(keys)-set(found)
    assert not set(n[0][6:] for n in rd(WORK/'svg-errors.json'))-set(found)
    put(CAPTURES,found)
    print('Bindings',len(found),'including',sum(d['number']<0 for d in found.values()),'additional parts')
def transcripts():
    t=OUT/'vector-transcripts.txt'
    result={int(v.split(' ',1)[0]):v.split(' ',1)[1]for v in t.read_text('utf8').splitlines()}
    assert set(result)==set(range(1,305))
    return result
def convert():
    values=transcripts()
    mappings=rd(CAPTURES)
    output=WORK/'vector-katex.json'
    subprocess.run(['node',str(OUT/'vector-math.mjs'),str(output)],check=True)
    math=rd(output)
    generated={}
    seen=collections.Counter()
    for folder in ROOTS:
        inventory=folder/'formula-inventory.json'
        blocks=folder/'source-block-inventory.json'
        md=folder/'complete.md'
        chapter_md=collections.defaultdict(list)
        for chap in sorted(source(folder).glob('*.html')):
            before=original_text(chap)
            def native(m):
                urls=IMG.findall(m[0])
                if len(urls)!=1 or urls[0]not in mappings:return m[0]
                u=urls[0]; rec=mappings[u]
                n=rec['number'];page=rec['page'];v=values[abs(n)]
                assert rec['chapter']==chap.as_posix() and rec['figure']==sign(m[0]),(u,chap)
                self=IMG.search(m[0])
                caption=v if n>0 else 'Continuation of the preceding expression, source page '+str(page)+'.'
                orig=re.sub(r'(?s)alt="[^"]*"',lambda _: 'alt="'+html.escape(caption)+'"',self[0])
                seen[u]+=1
                opening=m[0].split('>',1)[0]+' data-vector-part="'+str(n)+'">'
                label='Source image' if n>0 else 'Further source fragment'
                fallback='<details class="sr-vector-archive"><summary>'+label+' · p. '+str(page)+'</summary><div class="sr-formula-scroll" tabindex="0" role="group" aria-label="Original vector">'+orig+'</div></details>'
                captions=re.findall(r'(?s)<figcaption.*?</figcaption>',m[0])
                main=''
                if n>0:
                    main='<div class="sr-checked-body">'+math[str(n)]+'</div>'
                    main+='<details class="sr-formula-transcript"><summary>Searchable transcription and TeX</summary><pre>'+html.escape(v,quote=False)+'</pre></details>'
                    chapter_md[page].append((u,v))
                return opening+main+fallback+''.join(captions)+'</figure>'
            updated=FIG.sub(native,before)
            assert not ESCAPE.search(updated),(chap,repr(ESCAPE.search(updated)))
            if before!=updated:
                assert re.findall(' id="([^"]+)"',updated)==re.findall(' id="([^"]+)"',before),chap
                assert IMG.findall(updated)==IMG.findall(before),chap
                generated[chap]=updated.encode('utf8')
        items=json.loads(original(inventory))
        for r in items:
            u=r['asset']
            if u not in mappings:continue
            n=mappings[u]['number']
            assert mappings[u]['page']==r['sourcePage'] and seen[u]==1
            label=values[n] if n>0 else 'Continuation of the preceding expression, source page '+str(r['sourcePage'])+'.'
            r['text']=label
            generated[asset(u)]=vector(u,label)
        generated[inventory]=encode_json(items,folder)
        items=json.loads(original(blocks))
        for r in items:
            if 'text'in r:r['text']=linear(r['text'])
        generated[blocks]=encode_json(items,folder)
        supplement=['## Mathematical transcriptions by source page',
                    'The original linear extraction above records PDF reading order. The following passages restore two-dimensional notation in TeX. A formula can span several source images.']
        for page,sections in sorted(chapter_md.items()):
            supplement.append('### Page '+str(page))
            for u,v in sections:supplement.append(v+'\n\n[Vector source]('+u+')')
        generated[md]=(linear(original_text(md)).rstrip()+'\n\n'+'\n\n'.join(supplement)+'\n').encode('utf8')
    assert set(seen)==set(mappings)
    pending={}
    old=rd(AUDIT)['files'] if AUDIT.exists()else{}
    for path,data in generated.items():
        src=path.as_posix();current=path.read_bytes()
        # No source, including any uncommitted original, may change under us.
        assert current in (original(path),data)or old.get(src,{}).get('after')==H(current),src
        assert not ESCAPE.search(data.decode('utf8')),src
        pending[src]=dict(before=H(original(path)),after=H(data))
    print('Validated material',len(pending),'files')
    if '--write' in sys.argv:
        for path,data in generated.items():
            if path.read_bytes()!=data:path.write_bytes(data)
        put(AUDIT,dict(input=H((OUT/'vector-transcripts.txt').read_bytes()),files=pending))
def verify():
    manifest=rd(AUDIT);mappings=rd(CAPTURES);values=transcripts()
    assert manifest['input']==H((OUT/'vector-transcripts.txt').read_bytes())
    for path,digests in manifest['files'].items():
        assert H(Path(path).read_bytes())==digests['after'],path
    for u,r in mappings.items():
        payload=asset(u).read_bytes()
        dom=etree.fromstring(payload,etree.XMLParser(huge_tree=True,no_network=True,resolve_entities=False))
        assert drawing(payload)==r['paths'],u
        if r['number']>0:
            assert dom.find('{http://www.w3.org/2000/svg}title').text==values[r['number']],u
    for folder in ROOTS:
        assert H((folder/'paper.pdf').read_bytes())==rd(OUT/'vector-glyphs.json')['works'][folder.name]['pdf']
        for name in ['formula-inventory.json','source-block-inventory.json']:
            for row in rd(folder/name):
                assert not ESCAPE.search(row.get('text','')),row
    print('Verified',len(mappings),'assets and the original drawing instructions. All files agree.')
if __name__=='__main__':
    if any(s in sys.argv for s in ['--bind','--trial','--write']):
        with zipfile.ZipFile(WORK/'before.zip')as z:
            if '--bind'in sys.argv:bind()
            convert()
    if '--trial' not in sys.argv:verify()
