"""Prepare reviewed PDF excerpt migrations from the pre-install overlay.
Use --write only after comparing the staged excerpts and physical sources.
This is a one-time historical migration, not part of the regular generator.
"""
from pathlib import Path
from collections import Counter
import sys,json,hashlib
here=Path(__file__).resolve().parent
site=here.parents[1]
prefix=site/'tmp/position-preview'
ed=site/'content/research-editions'
read=lambda p:json.loads(p.read_bytes())
content=lambda v:json.dumps(v,indent=2,ensure_ascii=False)+'\n'
sha=lambda s:hashlib.sha256(s.encode('utf8')).hexdigest()
alias=ed/'record-aliases.json'
locations=ed/'argument-locations.json'
manual=read(here/'position-readings.json')
changes=read(prefix/'changes.json')
aliases=read(alias)
refs=read(locations)
obs='observable-completion:'
repairs={
 'p-0025-b-09':('p-0025-b-07','denominator τ of the displayed fraction'),
 'p-0086-b-04':('p-0086-b-02','denominator 3 of the displayed fraction'),
 'p-0107-b-05':('p-0107-b-03','word length restriction below the union'),
 'p-0135-b-08':('p-0135-b-06','logarithmic denominator in the ceiling'),
 'p-0153-b-11':('p-0153-b-09','denominator d−1 in the Weyl dimension formula')
}
proofs={
 'section-7-7cff16a52c900862':('section-7-82ea931e9dad63d8','direct trace evaluation'),
 'section-8-4-f4112fc9ed019784':('section-8-4-ca4e1abfee691284','pure control words'),
 'section-8-8-1ee39d993227808e':('section-8-8-11853164b1a25b1a','the action of a control letter on H'),
 'section-8-10-d32d3712efba6775':('section-8-10-a298bda28bea5ab3','the definition of the isotropic test')
}
checks={
 'faraday:proof:section-6-247aa35709bfd1c0':'Initial-slice and inclusive integrals and the selected amplitude in (6.21).',
 'faraday:theorem:8':'The response derivatives in (6.13) and the joint limit in (6.16).',
 obs+'proof:section-8-7-d34e109d118c7b25':'Expansion of the Laplacian, the S² infimum, and the T₁ and T₂ estimates with ceiling parameters.',
 obs+'theorem:8.29':'The power in (8.106), the SPRT superscript, both Sobolev constants, maximum and maximizer in (8.109).'
}
rebound=[]
redirections=[]
for work in changes['stats']:
    src=read(prefix/(work+'.review.json'))
    old,new=[{x['id']:x for x in src[side]}for side in ('original','rows')]
    delta=changes['changes'][work]
    assert set(delta['lost'])==old.keys()-new.keys()
    assert set(delta['added'])==new.keys()-old.keys()
    assert not set(new)-set(old) or work=='observable-completion'
    for id in delta['lost']:
        o=old[id]
        assert id.startswith(obs)
        q=id[len(obs):].split(':')[1]
        if o['kind']=='equation':
            anchor,part=repairs[q]
            target=obs+'equation:'+anchor
            assert manual[work]['readings'][anchor]['peer']==q
            reason='This fragment is the '+part+'. The combined reading includes the original marks on page '+str(o['page'])+'.'
        else:
            assert o['kind'] in ('proof','technique')
            [seed]=[s for s in proofs if q.startswith(s)]
            key,topic=proofs[seed]
            target=id.replace(seed,key)
            assert target in delta['added']
            assert new[target]['url']==o['url']
            assert old[id].get('proofTarget')==new[target].get('proofTarget')
            reason='The opening notation changed the identifier of the argument about '+topic+'. Its printed location is unchanged.'
        t=new[target]
        assert t['section']==o['section']and o['page']==t['page']and t['kind']==o['kind']
        redirections.append(dict(previous=id,originalUrl=o['url'],current=target,reason=reason))
    for id,pin in refs.items():
        if not id.startswith(work+':'):continue
        for k,label,url in [(id,'digest','url'),(work+':'+pin['target'],'targetDigest','targetURL')]:
            if k not in old:continue
            assert k in new
            if old[k]['text']==new[k]['text']:continue
            assert k in checks
            original=sha(old[k]['text'])
            after=sha(new[k]['text'])
            assert original==pin[label] and old[k]['url']==pin[url]==new[k]['url']
            assert old[k]['page']==new[k]['page']
            rebound.append(dict(id=id,field=label,record=k,url=pin[url],before=original,after=after,review=checks[k]))
            pin[label]=after
assert len(redirections)==12 and len(rebound)==6
assert set(x['record']for x in rebound)==set(checks)
assert not ({a['previous'] for a in redirections}&{a[k]for a in aliases for k in ('previous','current')})
for f in (locations,alias):
    assert f.read_text('utf8')==content(read(f))
report=dict(stats=changes['stats'],bindings=rebound,aliases=redirections)
print(len(redirections),'legacy URLs',len(rebound),'proof or target digests')
if '--write'in sys.argv:
    # Before moving the pins, verify that every installed chapter and
    # coverage ledger still matches the preview this review relied on.
    for name in ['content/research-editions','research-audit']:
        for f in (prefix/name).rglob('*'):
            if f.is_file():
                installed=site/f.relative_to(prefix)
                assert f.read_bytes()==installed.read_bytes(),f
    assert read(here/'position-bindings.json')==report
    locations.write_text(content(refs),encoding='utf8')
    alias.write_text(content(aliases+redirections),encoding='utf8')
else:
    (here/'position-bindings.json').write_text(content(report),encoding='utf8')
