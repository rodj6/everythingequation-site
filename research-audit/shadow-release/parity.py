"""Verify DOM mathematics, native chapter JSON and single-file Markdown.
Run after records.mjs. With --public read every exported text shard too.
"""
from printed import *
import difflib
split=re.compile(r'^\[Web edition\]\(/research/[^/]+/([a-z0-9-]+)\) · PDF .+$',re.M)
math=re.compile(r'\$\$(.*?)\$\$|\$([^\n$]+)\$',re.S)
def tex(s):
    return [(bool(m[1]),(m[1] or m[2]).strip()) for m in math.finditer(s)]
def compatible(d,rendered,candidate):
    if rendered==candidate:return True
    if not d and rendered.replace('|',r'\|')==candidate:return True
    candidate=re.sub(r'\\tag\{[^}]*\}$','',candidate).strip()
    return (rendered==candidate or rendered==re.sub(r'(?m)^ *> *','',candidate))
def words(s):
    # Keep accents and alphabetic words. Strip formatting, fence and URL noise.
    s=math.sub(' ',clean(s))
    s=re.sub(r'\]\((?:https?://|mailto:|/)(?:[^()\s]|\([^()\s]*\))*\)',']',s)
    s=re.sub(r'</?sup>','',s)
    return re.findall(r'[^\W\d_]{2,}',s.casefold())
def verify(id):
    web=read(WORK/(id+'.web.json.gz'))
    source=read(WORK/(id+'.graph.local.json'))
    chapters=source['sections']
    if '--public' in sys.argv:
        w=read(Path('public/research-data/work')/(id+'.json'))
        shares=[q for rec in w['textParts'] for q in read(Path('public'+rec['path']))]
        assert [(c['id'],c['text']) for c in chapters]==[(c['id'],c['text']) for c in shares]
    article=(PUB/id/'article.md').read_text('utf8')
    chunks=split.split(article)
    assert chunks[1::2]==[c['slug'] for c in web]==[c['id'] for c in chapters]
    patches=[];notes=[];rows=[];summary=Counter()
    for i,(u,s,md) in enumerate(zip(web,chapters,chunks[2::2])):
        slug=u['slug'];sheet=s['text']
        md=md.strip()
        if i<len(web)-1:md=md.rsplit('\n## ',1)[0]
        f=ED/id/(slug+'.md')
        if f.exists():assert f.read_text('utf8').strip() in md,(id,slug)
        want=[(d,t) for _,d,t,_ in u['math']]
        report=dict(slug=slug,unitDigest=u['html'],textDigest=H(sheet.encode()),markdownDigest=H(md.encode()),expressions=len(want))
        for label,value in [('json',sheet),('markdown',md)]:
            got=tex(value)
            bad=[]
            if len(want)!=len(got):
                key=lambda a:(a[0],re.sub(r'\\tag\{[^}]*\}$','',a[1]).strip().replace(r'\|','|'))
                for how,x,y,z,w in difflib.SequenceMatcher(None,list(map(key,want)),list(map(key,got)),autojunk=False).get_opcodes():
                    if how=='equal':continue
                    bad.append([how,x,z,str(want[x:y])[:200],str(got[z:w])[:200]])
            else:
                for j,((d,t),(d2,t2)) in enumerate(zip(want,got)):
                    if d!=d2 or not compatible(d,t,t2):bad.append([j,t[:148],t2[:148]])
            if bad:patches.append([slug,label,len(want),len(got),bad[:4]])
            report[label]=dict(count=len(got),differences=len(bad))
            summary[label+' mismatches']+=len(bad)
            summary[label]+=len(got)
        wc,mc=words(sheet),words(md)
        omitted=Counter(wc)-Counter(mc)
        if omitted:notes.append([slug,dict(omitted.most_common(14))])
        report['missingTokens']=sum(omitted.values())
        summary['web']+=len(want);summary['proseTokens']+=len(wc);summary['checkProse']+=sum(omitted.values())
        rows.append(report)
    put(OUT/(id+'.parity.json'),dict(paper=id,summary=summary,markdownSHA256=H(article.encode()),public='--public' in sys.argv,chapters=rows))
    put(WORK/(id+'.parity.flags.json'),dict(math=patches,words=notes))
    print(id,dict(summary),str(patches[:1])[:205],str(notes[:1])[:120],flush=True)
    assert not patches and not notes, 'Investigate formula or text differences for '+id
if __name__=='__main__':
    for i in [p for p in sys.argv[1:] if p in PAPERS] or PAPERS:verify(i)
