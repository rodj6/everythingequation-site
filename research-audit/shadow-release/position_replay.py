"""Replay only approved edits on the pre-work HTML, Markdown and block ledgers.
Work in a temporary tree, then compare with the actual installed chapters.
Require the same attribute values and compare order separately. The only
new href values are source-page layers within the already published SVGs.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile
from importlib import util
from collections import Counter
from lxml import html
from baseline import H,WORK,OUT,put,norm
import json

def replay():
    spec=util.spec_from_file_location('pos',Path('scripts/position_readings.py').resolve())
    mod=util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    manual=mod.load(mod.LEDGER)
    units={}
    ed=Path('content/research-editions')
    with TemporaryDirectory(dir=WORK) as temp,ZipFile(WORK/'before.zip') as z:
        root=Path(temp)
        mod.ROOT=root
        mod.CONTENT=root/ed
        def copy(path):
            src=z.read(path.as_posix())
            (root/path).parent.mkdir(parents=True,exist_ok=True)
            (root/path).write_bytes(src)
            return src
        def verify(path):
            a=norm((root/path).read_bytes())
            b=norm(path.read_bytes())
            assert a==b,path
            return H(a)
        def tree(data):
            return html.fragment_fromstring(data.decode('utf8'),create_parent='article',parser=html.HTMLParser(huge_tree=True))
        for work,edition in manual.items():
            cov=Path('research-audit')/work/'coverage.json'
            copy(cov)
            chapters=sorted({v['chapter'] for v in edition['readings'].values()})
            for slug in chapters:
                for suffix in ['html','md']:copy(ed/work/(slug+'.'+suffix))
            mod.apply_readings(work)
            verify(cov)
            for slug in chapters:
                path=ed/work/(slug+'.html')
                old=z.read(path.as_posix())
                x=tree(old)
                y=tree(path.read_bytes())
                assert all(Counter(x.xpath('//@'+k))==Counter(y.xpath('//@'+k))for k in ['id','src','alt'])
                anchors=lambda t:t.xpath('.//a/@href')
                assert anchors(x)==anchors(y)
                before,after=[Counter(t.xpath('//@href'))for t in [x,y]]
                assert not before-after
                clips=sorted((after-before).elements())
                keys={k:v for k,v in edition['readings'].items()if v['chapter']==slug}
                expected=[]
                for k,r in keys.items():
                    no=r['page']
                    page='/publications/research-editions/'+work+f'/notation/p-{no:04d}.svg#source-page-'+str(no)
                    expected.extend([page]*(int('clip'in r)+int('following'in r)+len(r.get('inlineCorrections',[]))))
                    assert y.xpath('.//*[@id=$key]',key=k)
                    if 'peer'in r:assert y.xpath('.//*[@id=$key]',key=r['peer'])
                assert sorted(expected)==clips
                units[work+'/'+slug]=dict(readings=list(keys),addedPageWindows=clips,
                        before=H(old),html=verify(path),markdown=verify(path.with_suffix('.md')),
                        idOrderChanged=x.xpath('//@id')!=y.xpath('//@id'),
                        maintainedAnchors=len(y.xpath('//@id')),maintainedLinks=len(anchors(y)))
    assert sum(len(u['readings'])for u in units.values())==314 and len(units)==50
    assert sum(len(u['addedPageWindows'])for u in units.values())==35
    put(OUT/'position-replay.json',units)
    return units

if __name__=='__main__':print('Replayed',len(replay()),'chapters')
