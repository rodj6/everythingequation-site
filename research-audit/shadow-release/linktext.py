"""Locate valid-looking links to a different mathematical statement."""
from printed import *
from html import unescape
def scan(id):
    base='/research/'+id+'/'
    links=[];issues=[]
    for c in read(ED/id/'chapters.json'):
        f=ED/id/(c['slug']+'.html')
        raw=(f.read_text('utf8') if f.exists() else gzip.decompress(Path(str(f)+'.gz').read_bytes()).decode())
        for m in re.finditer(r'<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)</a>',raw):
            dest=unescape(m[1])
            if not dest.startswith(base):continue
            target=dest[len(base):]
            visible=clean(unescape(re.sub('<[^>]+>','',m[2].replace('</span>',' ')))).strip()
            start,_,anchor=target.partition('#')
            if not anchor and c['slug'] in ('contents','at-a-glance'):continue
            if not re.match('^(eq|theorem|claim|example|proposition|corollary|definition|lemma|remark|ref|figure|table|sub|p|section|appendix|chapter)-',anchor or start):continue
            prefix,n=(anchor or start).split('-',1)
            if id=='two-geometries' and prefix=='p':continue
            key=n.replace('-','.') if not anchor else n
            key=key.upper()
            if not re.fullmatch(r'(?:[A-Z]\.?)?\d+(?:\.\d+)*|[A-Z]',key):continue
            token=visible.strip('()[]§ ').upper()
            if not token or not re.match(r'^(?:[A-Z]\.?)?\d+[\d.]*\b|^[A-Z]$',token):continue
            actual=re.match('^(?:[A-Z]\\.?|[0-9])[.0-9]*',token)[0].rstrip('.')
            links.append([c['slug'],target,actual])
            if actual!=key:
                issues.append([c['slug'],target,visible[:77],unescape(re.sub('<[^>]+>','',raw[max(0,m.start()-71):m.start()]))[-37:]])
    print(id,len(links),len(issues),str(issues[:3])[:290],flush=True)
    put(WORK/(id+'.linktext.json'),issues)
if __name__=='__main__':
    for i in sys.argv[1:] or PAPERS:scan(i)
