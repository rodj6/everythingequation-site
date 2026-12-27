"""Compare all selected caption inputs with their staged, searchable notation.
The counter test is a diagnostic only. It cannot detect reordered tokens.
Run before installation, or on originals regenerated from the source PDFs.
"""
from pathlib import Path
from collections import Counter
import re,sys,json,subprocess,unicodedata as uni,hashlib,os
from lxml import etree
here=Path(__file__).resolve().parent
root=here.parents[1]
sys.path.insert(0,str(root/'scripts'))
from position_readings import load,LEDGER,CONTENT,STAGE,sha,fragment,inline
readings=load(LEDGER)
batch=[]
for work,data in readings.items():
    src={}
    for k,r in data['readings'].items():
        slug=r['chapter']
        if slug not in src:
            src[slug]=(CONTENT/work/(slug+'.html')).read_text('utf8')
        body=src[slug]
        old=r['positional']
        if r.get('peer'):old+=' '+fragment(body,r['peer'])[1]
        if r.get('between'):
            p=re.search(r'<p class="rh-prose" id="'+r['between']+r'".*?</p>',body,re.S)[0]
            old+=' '+' '.join(inline(body,m)[1] for m in re.findall('id="(p-[^"]+-l-[^"]+)"',p))
            if 'prefix-free' in p:old+=' prefix-free'
        for p in filter(bool,(r.get('join'),r.get('bring'),r.get('extra'))):old+=' '+inline(body,p)[1]
        for p,b,t in r.get('inlineCorrections',[])+([r['following']]if r.get('following')else[]):
            batch.append((work,p,inline(body,p)[1],t))
        batch.append((work,k,old,r['tex']))

node=r"""
const katex=require('katex'),fs=require('fs')
const src=JSON.parse(fs.readFileSync(0,'utf8'))
process.stdout.write(JSON.stringify(src.map(tex=>katex.renderToString(tex,{displayMode:true,throwOnError:true,trust:false,strict:'error',output:'mathml'}))))
"""
mathml=json.loads(subprocess.run(['node','-e',node],cwd=root,input=json.dumps([row[3]for row in batch]).encode(),stdout=subprocess.PIPE,check=True).stdout)
def norm(s):
    s=s.replace('\\overline','').replace('\\frac','').replace('\\sqrt','').replace('\\pm','±')
    s=uni.normalize('NFKD',s).replace('ϕ','φ').replace('ϑ','θ').replace('ϵ','ε').replace('∆','Δ').replace('∂','∂')
    return Counter(c for c in s if c.isalnum() or c in '∂∫∏∑∞≠<>≥≤=±∈⊆⊂')
results=[]
out=[]
for (work,k,a,tex),v in zip(batch,mathml):
    m=etree.fromstring(v.encode())
    for tag in m.xpath('//*[local-name()="annotation"]'):tag.getparent().remove(tag)
    text=''.join(m.itertext())
    x,y=norm(a),norm(text)
    loss=''.join(sorted((x-y).elements()))
    gain=''.join(sorted((y-x).elements()))
    results.append(dict(work=work,anchor=k,source=sha(a),reading=sha(tex),lost=loss,gained=gain))
    if loss or gain:
        print(work[:3],k,loss,'->',gain)
        out.append([work,k,a,tex])
from baseline import WORK as scratch
(scratch/'sequences.json').write_text(json.dumps(out,ensure_ascii=False),encoding='utf8')
print(len(results),'readings',len(out),'questions')
(here/'position-sequence.json').write_text(json.dumps(results,ensure_ascii=False,indent=1)+'\n',encoding='utf8')
