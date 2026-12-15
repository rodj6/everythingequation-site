"""Repair SVG symbol coverage without changing the source page or HTML viewport.

Each file contains an immutable native paint list. Only symbol references,
their viewBox and aspect-ratio policy may change. The PDF hash and the
chapter anchors pin the two layouts reviewed for this update.
"""
from pathlib import Path
from collections import Counter,defaultdict
import pymupdf as fitz
from fontTools.svgLib.path import parse_path
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from functools import lru_cache
import xml.etree.ElementTree as ET
import json,hashlib,math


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
ET.register_namespace('',NS[1:-1])
ET.register_namespace('xlink',HREF[1:].split('}')[0])
ROOT=Path(__file__).resolve().parents[1]
# Source indices are the paint order of the checked PDF. These tall
# delimiters were originally assigned by their upper tip to another line.
MOVE={
 'faraday':{17:{1495:'09>10'}},
 'observable-completion': {
    17:{252:'03-l-1-m-1>04'},
    91:{2075:'19-l-1-m-1>20'},
    93:{2853:'17-l-2-m-1>18'},
    107:{2477:'17-l-2-m-2>18-l-1-m-2'},
    109:{1327:'09>10-l-1-m-1'},
    124:{553:'09-l-1-m-2>11-l-1-m-2'},
 },
}
# When two baselines overlap the exact same ink, consult the surrounding
# paint sequence. Labels refer to the checked layout, never arbitrary inputs.
TIES={
 ('faraday',5,2455):'10-l-5-m-1', ('faraday',5,2462):'10-l-5-m-1',
 ('faraday',16,2536):'17-l-1-m-1', ('faraday',27,3412):'12-l-2-m-1',
 ('faraday',35,2775):'15-l-1-m-2',
 ('observable-completion',129,415):'04', ('observable-completion',129,416):'04',
 ('observable-completion',136,1935):'18-l-1-m-3',
}

def view(p):
    return tuple(map(float,p.attrib['viewBox'].split()))
def adjust(lo,hi,s,w):
    # Shift first to retain the exact scale. A tight larger viewBox with
    # uniform meet scaling is only necessary when native ink exceeds it.
    if lo>=s and hi<=s+w:return s,w
    if hi-lo+.16>w:
        return lo-.08,hi-lo+.16
    return min(lo-.08,max(s,hi+.08-w)),w
def union(items):
    return (min(t[0] for t in items),min(t[1] for t in items),
            max(t[2] for t in items),max(t[3] for t in items))
def align(tree,page,key):
    if tree.get('data-ink-layout')=='2':return {}
    pn=page.number+1
    defs=tree.find(NS+'defs')
    gl={n.get('id'):n for n in defs if n.tag==NS+'path'}
    nodes={n.get('id'):n for n in defs.find(NS+'g')}
    traces=iter((run['font'],ch) for run in page.get_texttrace() for ch in run['chars'] if ch[1]!=-1)
    glyphs={};shapes={};metrics={};counts=Counter()
    for i,node in nodes.items():
        if node.tag==NS+'use':
            font,ch=next(traces)
            x,y=ch[2]
            if max(abs(a-b) for a,b in zip((x,y),mat(node)[-2:]))>.01:
                raise ValueError((key,pn,i,'glyph coordinate mismatch'))
            metrics[i]=(font,chr(ch[0]),x,y)
            glyphs[i]=draw_bounds(node,gl)
        else:
            shapes[i]=draw_bounds(node,gl)
    if next(traces,None) is not None:raise ValueError((key,pn,'missing trace'))
    syms={s.get('id'):s for s in tree.findall(NS+'symbol') if not s.get('id').startswith('source-')}
    vps={name:view(s) for name,s in syms.items()}
    refs={name:[u.get(HREF)[1:]for u in s] for name,s in syms.items()}
    owners=defaultdict(list)
    for name,ids in refs.items():
        for i in ids:
            if i in glyphs:owners[i].append(name)
    prefix=f'p-{pn:04d}-b-'
    for i,bb in glyphs.items():
        font,ch,x,y=metrics[i]
        if not bb:continue
        if not font.startswith(('CM','MS','LMData','LMMath')):
            for name in owners[i]:
                vp=vps[name]
                if '-l-' in name and vp[0]+vp[2]-x<1.84:
                    # The adjacent narration, typically the following comma,
                    # starts at the math span's advance and is already HTML.
                    if outside(bb,vp)<.02:raise ValueError(('unexpected prose',name,i))
                    refs[name].remove(i)
                    counts['adjacentNarrativeRemoved']+=1
            continue
        index=int(i[4:])
        if owners[i]:
            keep=min(owners[i],key=lambda name:outside(bb,vps[name]))
            for name in owners[i]:
                if name!=keep:
                    refs[name].remove(i)
                    counts['doubleAssignedRemoved']+=1
            switch=MOVE.get(key,{}).get(pn,{}).get(index)
            if switch:
                old,tgt=switch.split('>')
                if not keep.startswith(prefix+old) or not font.startswith(('CMEX','CMSY')):
                    raise ValueError(('stale correction',key,pn,i,keep))
                old_ids=refs[keep]
                if any(k!=i and k in glyphs and metrics[k][0].startswith(('CM','MS'))for k in old_ids):
                    old_ids.remove(i)
                    refs[prefix+tgt].append(i)
                    counts['tallOperatorMoved']+=1
            continue
        opts=[]
        for sid,vp in vps.items():
            score=outside(bb,vp)
            if score>=.999:continue
            l,t,w,h=vp
            penalty=max(0,l-x,t-y,x-l-w,y-t-h)
            opts.append((score+penalty*.18,sid))
        opts.sort()
        if not opts or opts[0][0]>.60:
            raise ValueError((key,pn,i,'unlocated glyph',opts))
        name=opts[0][1]
        if len(opts)>1 and opts[1][0]-opts[0][0]<.35:
            name=prefix+TIES[key,pn,index]
            if name not in {v for _,v in opts}:raise ValueError(('stale tie',key,pn,index))
        refs[name].append(i)
        counts['mathGlyphsRestored']+=1

    # A standalone closure rule may sit above a superscript and be more
    # than a point beyond the nominal font box. Keep the complete stroke.
    # Tiny paired rules at the right margin close a proof (not fractions).
    required=defaultdict(set)
    for ident,bb in shapes.items():
        if not bb:continue
        l,t,r,b=bb
        if b-t>1 or r-l<1:continue
        plausible=[]
        for sid,vp in vps.items():
            if ident in refs[sid] and outside(bb,vp)<.05:
                required[sid].add(ident)
                continue
            if '-l-' not in sid:continue
            x,y,w,h=vp
            if x-2<=l and r<=x+w+2 and y-4.5<=t and b<=y+h+1:
                adjacent=[glyphs[g] for g in refs[sid] if g in glyphs and glyphs[g] and
                          glyphs[g][0]<r and glyphs[g][2]>l and 0<=glyphs[g][1]-b<4]
                if adjacent:
                    plausible.append((min(q[1]-b for q in adjacent),sid))
        if any(ident in s for s in required.values()):continue
        if plausible:
            _,sid=min(plausible)
            if ident not in refs[sid]:
                refs[sid].append(ident)
                counts['overlineAdded']+=1
            required[sid].add(ident)

    assigned=Counter()
    scaled=[]
    for sid,ids in refs.items():
        symbol=syms[sid]
        vp=vps[sid]
        painted=[glyphs[i] for i in ids if i in glyphs and glyphs[i]]
        assigned.update(i for i in ids if i in glyphs)
        if not painted:raise ValueError((key,pn,sid,'empty'))
        ink=union(painted+[shapes[i] for i in required[sid]])
        x,y,w,h=vp
        x1,w1=adjust(ink[0],ink[2],x,w)
        y1,h1=adjust(ink[1],ink[3],y,h)
        if (x1,y1,w1,h1)!=vp:
            counts['reframed']+=1
            symbol.set('viewBox',' '.join(f'{v:.4f}' for v in (x1,y1,w1,h1)))
            symbol.set('preserveAspectRatio','xMidYMid meet')
            if w1>w+.001 or h1>h+.001:scaled.append([sid,round(min(w/w1,h/h1),4)])
        if any(outside(bb,view(symbol))>.0001 for bb in painted):
            raise ValueError((key,pn,sid,'remaining clipping'))
        if set(ids)!={u.attrib[HREF][1:]for u in symbol}:
            for item in list(symbol):symbol.remove(item)
            for ident in sorted(set(ids),key=lambda k:int(k[4:])):
                ET.SubElement(symbol,NS+'use',{HREF:'#'+ident})
    for ident,(font,_,_,_) in metrics.items():
        if glyphs[ident] and font.startswith(('CM','MS','LMData','LMMath')) and assigned[ident]!=1:
            raise ValueError((key,pn,ident,'missing or repeated glyph'))
    tree.set('data-ink-layout','2')
    return dict(counts=dict(counts),uniformScale=scaled)

def save_report(key,events):
    """Update this edition's complete conversion ledger independently of the other one."""
    file=ROOT/'research-audit/vector-alignment.json'
    data=json.loads(file.read_text('utf8')) if file.exists() else []
    entry=next((r for r in data if r['id']==key),None)
    if entry is None:
        entry={'id':key}
        data.append(entry)
    entry['pages']=events
    entry['counts']=dict(sum((Counter(e['counts']) for e in events),Counter()))
    file.write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n','utf8')

def process(key,dest):
    asset=ROOT/'public/publications/research-editions'/key
    meta=next(m for m in json.loads((ROOT/'content/research-editions/catalog.json').read_text('utf8')) if m['id']==key)
    if hashlib.sha256(asset.with_suffix('.pdf').read_bytes()).hexdigest()!=meta['sha256']:raise ValueError(key)
    pdf=fitz.open(asset.with_suffix('.pdf'))
    dest.mkdir(parents=True,exist_ok=True)
    pages=[];counts=Counter()
    for p in pdf:
        name=f'p-{p.number+1:04d}.svg'
        file=asset/'notation'/name
        tree=ET.parse(file).getroot()
        if tree.get('data-ink-layout')=='2':raise ValueError((key,name,'already aligned'))
        report=align(tree,p,key)
        pages.append(dict(page=p.number+1,**report))
        counts.update(report['counts'])
        (dest/name).write_bytes(ET.tostring(tree,encoding='utf-8',xml_declaration=True))
    print(key,counts,flush=True)
    return dict(id=key,counts=dict(counts),pages=pages)
if __name__=='__main__':
    # Independent staging for review. The complete converter invokes align
    # directly when producing each sprite from a new PDF.
    stage=ROOT/'tmp/vector-review'
    editions=('faraday','observable-completion')
    current=ROOT/'public/publications/research-editions'
    if any(ET.parse(current/key/'notation/p-0001.svg').getroot().get('data-ink-layout')=='2' for key in editions):
        print('The publication sprites include alignment. Use convert-research-pdfs.py to regenerate from PDF, or research-audit/vector-comparison.py to check them.')
        raise SystemExit(0)
    reports=[process(key,stage/key) for key in editions]
    (stage/'alignment.json').write_text(json.dumps(reports,indent=2,ensure_ascii=False)+'\n','utf8')

