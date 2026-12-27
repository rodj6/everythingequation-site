"""Check the native articles served at request time as well as static pages.
The saved pre-work build contains no .html for the compressed chapters.
Use the actual reader HTML on both sides, independently of chapter hashes.
"""
from rendered import *
from zipfile import ZipFile
import difflib
def unbox(raw,name):return gzip.decompress(raw) if name.endswith('.gz') else raw
def units(x):return {v['slug']:v for v in x}
def summary(x):
    keys=['firstPage','lastPage','title','number','slug','partGroup']
    return {k:x.get(k) for k in keys}
def snip(a,b):
    if a==b:return []
    return [[s,i,j,k,l,a[i:j],b[k:l]]for s,i,j,k,l in difflib.SequenceMatcher(None,a,b).get_opcodes()if s!='equal']
def norm(t):
    return re.sub(r'\s+','',clean(t).replace('\u2061','').replace('\u2062',''))
def delta(a,b):
    row={}
    for key in ['links','images','marks','math']:
        left,right=a[key],b[key]
        if key=='links' or key=='marks':left,right=([q[1] for q in c]for c in (left,right))
        if key=='math':left,right=([norm(q[2]) for q in c]for c in (left,right))
        if key=='images':left,right=([(q[1],q[2])for q in c]for c in (left,right))
        if left==right:continue
        before=list((Counter(left)-Counter(right)).elements())
        after=list((Counter(right)-Counter(left)).elements())
        row[key]=[before,after] if before or after else 'order'
    f=Counter(a['features']);f.subtract(b['features'])
    if any(f.values()):row['features']={k:v for k,v in f.items()if v}
    x,y=[norm(''.join(q['text'].values()))for q in (a,b)]
    if x!=y:
        # Store every unequal span in scratch. Long runs of mathematics
        # can have repeated digits. Use small word differences as a second signal.
        row['text']=snip(x,y)
        words=lambda q: Counter(re.findall(r'[^\W\d_]{2,}',clean(' '.join(q['text'].values())).lower()))
        row['words']=[dict(words(a)-words(b)),dict(words(b)-words(a))]
    return row
def scan():
    z=ZipFile(WORK/'before.zip')
    prefix=ED.as_posix()+'/'
    paths=[n for n in z.namelist()if n.startswith(prefix)and n.endswith(('.html','.html.gz'))]
    grouped=defaultdict(list)
    for path in paths:grouped[path[len(prefix):].split('/')[0]].append(path)
    report={};changes={}
    for id,files in sorted(grouped.items()):
        folder=prefix+id+'/'
        cp=folder+'chapters.json'
        a,b=units(json.loads(z.read(cp))),units(read(Path(cp)))
        assert list(a)==list(b),(id,a.keys()-b.keys())
        rd={};new={}
        for i,path in enumerate(files):
            slug=path[len(folder):].split('.html')[0]
            old=unbox(z.read(path),path);now=unbox(Path(path).read_bytes(),path)
            left,right=summary(a[slug]),summary(b[slug])
            if old==now and left==right:continue
            if id in PAPERS:
                x=extract(id,a[slug],old)
                y=extract(id,b[slug],now)
                d=delta(x,y)
            else:
                t=lambda data:html.fragment_fromstring(data.decode('utf8'),create_parent='article',parser=html.HTMLParser(huge_tree=True))
                x,y=t(old),t(now)
                d={}
                for attr in ['id','href','src','alt']:
                    c,e=x.xpath('//@'+attr),y.xpath('//@'+attr)
                    if c!=e:d[attr]=[list((Counter(c)-Counter(e)).elements()),list((Counter(e)-Counter(c)).elements())]
                if x.text_content()!=y.text_content():d['text']=snip(norm(x.text_content()),norm(y.text_content()))
            if left!=right:d['header']=[left,right]
            changes[id+'/'+slug]=d
            rd[slug]={'before':H(old),'after':H(now),'changes':list(d)}
        report[id]={'units':len(files),'order':len(a),'changed':len(rd),'review':rd}
        print(id,len(files),len(rd),Counter(q for r in rd.values()for q in r['changes']),flush=True)
    put(WORK/'reader-delta.json',changes)
    put(OUT/'reader-baseline.json',report)
    print(len(paths),'existing reader HTML files compared.')
if __name__=='__main__':scan()
