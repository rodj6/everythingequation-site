"""Read-only SVG comparison for the two PDF-only deposits. Requires PyMuPDF and fontTools.
Run python research-audit/vector-comparison.py from the site root. The only output
is research-audit/vector-comparison.json. This tool never imports the converters.
"""
from pathlib import Path
from collections import Counter,defaultdict
import pymupdf as fitz
from fontTools.svgLib.path import parse_path
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from functools import lru_cache
import xml.etree.ElementTree as ET
import re,json,hashlib,sys,math
from bisect import bisect_left,bisect_right
import argparse

NS='{http://www.w3.org/2000/svg}'
HREF='{http://www.w3.org/1999/xlink}href'
def mat(node):
    t=node.get('transform','matrix(1,0,0,1,0,0)')
    if not t.startswith('matrix('):
        raise RuntimeError(t)
    return tuple(map(float,t[7:-1].split(',')))

@lru_cache(maxsize=20000)
def box(d,m=(1,0,0,1,0,0)):
    pen=BoundsPen(None)
    parse_path(d,TransformPen(pen,m))
    return pen.bounds

def draw_bounds(node,definitions):
    a,b,c,d,x,y=m=mat(node)
    if node.tag==NS+'use':
        glyph=definitions[node.attrib[HREF][1:]]
        data=glyph.get('d','')
        bb=box(data,(a,b,c,d,0,0)) if data else None
        if not bb:return None
        return (bb[0]+x,bb[1]+y,bb[2]+x,bb[3]+y)
    if node.tag==NS+'path':
        bb=box(node.attrib['d'],m)
        if not bb:return None
        pad=float(node.get('stroke-width','0'))*math.hypot(a,b)*.5
        return (bb[0]-pad,bb[1]-pad,bb[2]+pad,bb[3]+pad)
    raise RuntimeError(node.tag)

def outside(bb,viewport):
    l,t,r,b=bb
    x,y,w,h=viewport
    if l>=x+w or r<=x or t>=y+h or b<=y:return 1.0
    if l>=x and t>=y and r<=x+w and b<=y+h:return 0
    return 1-max(0,min(r,x+w)-max(l,x))*max(0,min(b,y+h)-max(t,y))/max(.001,(r-l)*(b-t))

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'research-audit'/'vector-comparison.json'
def assert_same(a,b,*label):
    if a!=b:raise ValueError((*label,str(a)[:115],str(b)[:115]))
def rbox(box):
    return [round(v,3) for v in box]
def view(n):
    return tuple(map(float,n.attrib['viewBox'].split()))
def add(counts,watched,kind,record):
    counts[kind]+=1
    if len(watched[kind])<100:
        watched[kind].append(record)
def html_references(key):
    located=defaultdict(lambda:defaultdict(list))
    for f in sorted((ROOT/'content'/'research-editions'/key).glob('*.html')):
        html=f.read_text('utf8')
        embeds=re.findall(r'<svg class="rh-notation-vector"[^>]*>.*?</svg>',html,re.S)
        assert_same(len(embeds),html.count('class="rh-notation-vector"'),key,f.name,'embedded SVG count')
        for fragment in embeds:
            outer=ET.fromstring(fragment)
            child=outer.find('use')
            url=child.attrib['href']
            match=re.fullmatch('/publications/research-editions/'+key+r'/notation/p-(\d+).svg#([a-z0-9-]+)',url)
            if not match:raise ValueError(url)
            num,name=match.groups()
            w,h=float(outer.get('width')),float(outer.get('height'))
            assert_same((0,0,w,h),view(outer),key,num,name,'outer viewBox')
            assert_same((w,h),(float(child.get('width')),float(child.get('height'))),key,num,name,'embed dimensions')
            located[int(num)][name].append((f.stem,w,h))
    return located


def source_windows(key):
    """Find each always-visible printed crop and its fallback block ranges."""
    regions=defaultdict(list)
    for f in sorted((ROOT/'content'/'research-editions'/key).glob('*.html')):
        src=f.read_text('utf8')
        matches=re.findall(r'(<svg class="rh-source-window"[^>]*>.*?</svg>)</div><details class="rh-position-text"><summary>[^<]*</summary>',src,re.S)
        assert_same(len(matches),src.count('class="rh-source-window"'),key,f.name,'missing fallback')
        for fragment in matches:
            outer=ET.fromstring(fragment)
            assert_same(outer.get('role'),'img',key,f.name,'missing image role')
            if not outer.get('aria-label') or 'overflow:hidden' not in outer.get('style',''):
                raise ValueError((key,f.name,'description or viewport'))
            child=outer.find('use')
            address=child.get('href')
            match=re.fullmatch('/publications/research-editions/'+key+r'/notation/p-(\d+)\.svg#source-page-(\d+)',address)
            if not match:raise ValueError(address)
            num,printed=map(int,match.groups())
            assert_same(num,printed,key,f.name,address)
            vp=view(outer)
            assert_same(vp[2:],(float(outer.get('width')),float(outer.get('height'))),key,f.name,'crop scale')
            native=(float(child.get('width')),float(child.get('height')))
            body=src.split(fragment,1)[1].split('</summary>',1)[1]
            # A positional fallback can contain nested formula disclosures.
            level=1
            for token in re.finditer(r'</?details\b',body):
                level+=-1 if token[0].startswith('</') else 1
                if not level:break
            if level:raise ValueError((key,printed,'unclosed positional text'))
            body=body[:token.start()]
            anchors=[int(n) for n in re.findall(fr'<(?:p|figure)\b[^>]* id="p-{num:04d}-b-(\d+)"',body)]
            assert_same(anchors,list(range(min(anchors),max(anchors)+1)),key,printed,'non-contiguous article blocks')
            regions[num].append((min(anchors),max(anchors),vp,native))
    assert_same(sum(map(len,regions.values())),1 if key=='faraday' else 31,key,'printed region count')
    coverage=json.loads((ROOT/'research-audit'/key/'coverage.json').read_text('utf8'))
    for pg in coverage['pages']:
        for block in pg['blocks']:
            x0,_,x1,_=block['bbox']
            if block['type']=='math' and x1-x0<15:
                n=int(block['anchor'].split('-')[-1])
                if not any(a<=n<=b for a,b,_,_ in regions[pg['page']]):
                    raise ValueError((key,block['anchor'],'isolated small notation'))
    return regions


def verify_windows(key,pn,regions,original,rows,selected,glyph_meta,counts):
    """The default reading strips must contain every owned glyph and no cut strokes."""
    for a,b,vp,native in regions:
        assert_same(native,view(original)[2:],key,pn,'original page size')
        contained=set()
        for ident,bb in rows.items():
            if not bb:continue
            off=outside(bb,vp)
            if off not in (0,1):
                raise ValueError((key,pn,a,b,'clipped source ink',ident,off))
            if off==0:contained.add(ident)
        assigned=0
        for ident,hosts in selected.items():
            if not hosts:continue
            for host in hosts:
                n=int(host.split('-b-')[1].split('-')[0])
                assert_same(ident in contained,a<=n<=b,key,pn,a,b,ident,host,'adjacent source ink')
                if a<=n<=b:assigned+=1
        if not assigned:raise ValueError((key,pn,'no source glyphs'))
        counts['sourceWindows']+=1
        counts['windowSourceGlyphs']+=sum(i in glyph_meta for i in contained)
        counts['windowSourcePaths']+=sum(i not in glyph_meta for i in contained)
        counts['windowFallbackBlocks']+=b-a+1
        counts['readerEmbeds']+=1

def inspect(meta,stage=False):
    key=meta['id']
    asset=ROOT/'public'/meta['pdf'].lstrip('/')
    digest=hashlib.sha256(asset.read_bytes()).hexdigest()
    assert_same(digest,meta['sha256'],key,'source digest')
    readers=html_references(key)
    windows=source_windows(key)
    doc=fitz.open(asset)
    assert_same(set(readers),set(range(1,len(doc)+1)),key,'reader pages')
    totals=Counter()
    watched=defaultdict(list)
    pages=[]
    fonts=Counter()
    clipped_chars=Counter()
    unclaimed_fonts=Counter()
    for page in doc:
        pn=page.number+1
        counts=Counter()
        original=ET.fromstring(page.get_svg_image(text_as_path=True))
        folder=ROOT/'tmp/vector-review'/key if stage else asset.with_suffix('')/'notation'
        file=folder/f'p-{pn:04d}.svg'
        published=file.read_bytes()
        tree=ET.fromstring(published)
        defs=tree.find(NS+'defs')
        original_defs=original.find(NS+'defs')
        definitions={n.attrib['id']:n for n in defs if n.tag==NS+'path'}
        drawn=defs.find(NS+'g')
        assert_same(drawn.attrib,{'id':'printed-ink'},key,pn,'page container')
        assert_same([(n.tag,n.attrib) for n in defs if n is not drawn],
                    [(n.tag,n.attrib) for n in original_defs],key,pn,'font paths or definitions differ')
        counts['matchedDefinitionPaths']=len(definitions)
        source=[x for x in original if x.tag!=NS+'defs']
        assert_same(len(drawn),len(source),key,pn,'paint operation count')
        glyphs=[]
        traces=[(r['font'],ch) for r in page.get_texttrace() for ch in r['chars'] if ch[1]!=-1]
        rows={}
        shape_refs=set()
        glyph_meta={}
        for j,(web,ref) in enumerate(zip(drawn,source)):
            ident=web.attrib['id']
            assert_same(ident,'ink-'+str(j),key,pn,'paint index')
            assert_same(web.tag,ref.tag,key,pn,ident,'paint type')
            assert_same({k:v for k,v in web.attrib.items() if k!='id'},
                        {k:v for k,v in ref.attrib.items() if k!='id'},key,pn,ident,'path or transform')
            bb=draw_bounds(web,definitions)
            rows[ident]=bb
            if web.tag==NS+'use':
                font,trace=traces[len(glyphs)]
                glyphs.append(ident)
                fx,fy=mat(web)[-2:]
                if max(abs(fx-trace[2][0]),abs(fy-trace[2][1]))>.01:
                    raise ValueError((key,pn,ident,'native trace differs',font,trace,(fx,fy)))
                fonts[font]+=1
                glyph_meta[ident]=(font,web.get('data-text',''),fx,fy)
                counts['matchedPositionedGlyphs']+=1
                if bb:counts['glyphsWithInk']+=1
            else:
                counts['matchedIndependentPaths']+=1
                shape_refs.add(ident)
        assert_same(len(glyphs),len(traces),key,pn,'native traced glyphs')
        symbols={n.attrib['id']:n for n in tree.findall(NS+'symbol')}
        assert_same(set(symbols),set(readers[pn]),key,pn,'HTML uses all symbols')
        selected=defaultdict(set)
        rules=set()
        for name,n in symbols.items():
            vp=view(n)
            for slug,w,h in readers[pn][name]:
                if vp[2:]!=(w,h):
                    assert_same(n.get('preserveAspectRatio'),'xMidYMid meet',key,pn,name,'uniform scale')
                    counts['uniformlyScaledEmbeds']+=1
                counts['readerEmbeds']+=1
            refs=[]
            for u in n:
                assert_same(u.tag,NS+'use',key,pn,name,'non-use reference')
                if len(u.attrib)!=1 or not u.attrib[HREF].startswith('#'):raise ValueError((key,pn,name,'unexpected transformation'))
                refs.append(u.attrib[HREF][1:])
            if name==f'source-page-{pn}':
                assert_same(refs,['printed-ink'],key,pn,'source-page content')
                assert_same(vp,view(original),key,pn,'native viewport')
                counts['matchedPrintedPages']+=1
                continue
            kind='inline' if '-l-' in name else 'panel'
            counts[kind+'Symbols']+=1
            assert_same(len(refs),len(set(refs)),key,pn,name,'duplicate symbol reference')
            active=False
            cuts=set()
            for ref in refs:
                bb=rows[ref]
                if not bb:continue
                over=outside(bb,vp)
                if over<1:active=True
                if ref in shape_refs:
                    if over<1:
                        rules.add(ref)
                        counts[kind+'VisiblePathCitations']+=1
                    continue
                counts[kind+'GlyphCitations']+=1
                selected[ref].add(name)
                if over<.02:continue
                font,text,fx,fy=glyph_meta[ref]
                math=font.startswith(('CM','MS','LMData','LMMath'))
                cat='Math' if math else 'Narrative'
                stat=kind+cat+('Outside' if over>.9999 else 'Overhang')
                cuts.add(stat)
                clipped_chars[(stat,text)]+=1
                detail=[pn,name,ref,font,text,round(over,3),rbox(bb),rbox(vp)]
                add(counts,watched,stat,detail)
                if math and over>.2:add(counts,watched,kind+'MathOver20Percent',detail)
            for stat in cuts:counts[stat+'Symbols']+=1
            if not active:add(counts,watched,'blankSymbols',[pn,name,rbox(vp)])
        verify_windows(key,pn,windows.get(pn,[]),original,rows,selected,glyph_meta,counts)
        for ident,(font,text,x,y) in glyph_meta.items():
            bb=rows[ident]
            if not bb:continue
            if len(selected[ident])>1:
                add(counts,watched,'repeatedGlyphs',[pn,ident,font,text,sorted(selected[ident])])
            if not font.startswith(('CM','MS','LMData','LMMath')):continue
            counts['mathGlyphsWithInk']+=1
            if selected[ident]:
                counts['mathGlyphsInAdditionalCrops']+=1
            else:
                unclaimed_fonts[font]+=1
                add(counts,watched,'mathFontInPrintedPageOnly',[pn,ident,font,text,rbox(bb)])
        for ident in sorted(shape_refs):
            bb=rows[ident]
            if not bb or ident in rules:continue
            if bb[2]-bb[0]<1 or bb[3]-bb[1]>1 or (bb[1]<52 and bb[2]-bb[0]>200):
                counts['otherPathPrintedPageOnly']+=1
            else:
                add(counts,watched,'horizontalRulePrintedPageOnly',[pn,ident,rbox(bb)])
        totals.update(counts)
        pages.append(dict(page=pn,svgSHA256=hashlib.sha256(published).hexdigest(),counts=dict(counts)))
        if pn%40==0:print(key,pn,len(doc),flush=True)
    result=dict(id=key,sourceSHA256=digest,counts=dict(totals),fontUses=dict(fonts),
        unclaimedMathFonts=dict(unclaimed_fonts),overhangCharacters={s:Counter({k:v for (kind,k),v in clipped_chars.items() if kind==s}) for s in sorted({a for a,_ in clipped_chars})},
        samples=watched,pages=pages)
    print(key,totals,flush=True)
    return result

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--stage',action='store_true',help='Verify private staging sprites before applying them')
    args=parser.parse_args()
    catalog=json.loads((ROOT/'content/research-editions/catalog.json').read_text('utf8'))
    result={'pymupdf':fitz.VersionBind,'description':'Exact font paths, path operations, child transformations, use coordinates and glyph traces compared to independent PDF extraction. Additional crop tests measure bounding boxes. Area fractions refer to the glyph bounding box outside the crop viewport, not to coloured pixel area. First 100 cases per category retained. Font class is a detection aid, not semantic ground truth.',
            'editions':[inspect(m,args.stage) for m in catalog if m['id'] in ('faraday','observable-completion')]}
    dest=ROOT/'tmp/vector-review/vector-comparison.json' if args.stage else OUT
    dest.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n','utf8')

