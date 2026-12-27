"""Adjudicate pre-edit reader differences after reader-baseline.py.
For changes that conserve the flattened symbol stream this test makes no
claim about typography. Positional formula and table reviews are separate.
"""
from baseline import *
from collections import Counter
from zipfile import ZipFile
from position_replay import replay
memo={
 'title-page':'Restore the first three physical leaves, the cover credit and the edition line. The earlier editorial cue to the cover drawing leads to Edition and authorship.',
 'section-14-4':'Recover both cases of the definition of e_j with the conditions in their rows.',
 'section-17-10':'Move the binomial on page 787 back into its sentence.',
 'section-24-3':'Move the binomial on page 1147 back into its sentence.',
 'section-29-37':'Move the derivative count on page 1597 back into its sentence.',
 'section-45-7':'Move the binomial on page 2503 back into its sentence. Restore the budget table as cells.',
 'section-26-8':'Keep Table 26.1 with the spin table, after the first unnumbered table.',
 'section-31-5':'Preserve (1) as an equation label beside its aligned rows.',
 'section-34-14':'Resume the qualification about normalization after Figure 34.1.',
 'section-34-9':'The denominator belongs under the moment numerator on page 2175.',
 'section-42-2':'Resume the pair count after Figure 42.1 on page 2416.',
 'section-42-5':'Keep the last-row restriction beside the table on page 2421.',
 'section-46-11':'Respect the position of Figure 46.2 before continuing the text.',
 'section-5-5':'Keep the column of intervals with its multiplier.',
 'section-7-2':'Give the map cited in the display a working text link to (7.1).',
 'section-b-6':'Restore the boundaries of the displayed bracketed argument.',
 'section-d-9':'Keep Table D.2 with the spin table, after the first unnumbered table.',
}
def explain(key,row):
    d=row['text'];slug=key.split('/')[-1]
    a,b=[Counter(''.join(r[i]for r in d))for i in [5,6]]
    if slug in memo:label=memo[slug]
    elif slug in ['section-10','section-12-8','section-10-9','section-10-10','section-2-2']:
        assert row['features'].get('figcaption')==-1
        label='Read the caption as ordinary text attached to the table. Preserve its number and use house punctuation.'
    elif 'smallmatrix' in str(row.get('math',[None,[]])[1]):
        label='Read the small matrices by row with explicit cell boundaries.'
    elif slug in ['section-25-20','section-34-11','section-34-12','section-34-13']:
        assert '\\check{' in str(row['math'][1])
        label='Place the caron above the intended symbol in the mathematical annotation.'
    else:raise AssertionError(key)
    return dict(finding=label,conservesNormalizedCharacterCounts=a==b)
def main():
    prior=readfile(OUT/'reader-baseline.json')
    work=readfile(WORK/'reader-delta.json')
    replayed=replay()
    assert set(replayed)<=set(work)
    names={};notes={};totals=Counter();dest=[];observed=[]
    for key,row in work.items():
        if key in replayed:
            q=replayed[key]
            assert set(row)<={'id','href','text'} and 'text' in row
            assert row.get('id',[[],[]])==[[],[]]
            a,b=row.get('href',[[],[]])
            assert not a and sorted(b)==q['addedPageWindows']
            edition,slug=key.split('/')
            original=prior[edition]['review'][slug]
            assert original['before']==q['before']
            notes[key]=dict(finding='Replayed the reviewed mathematical transcription from the prior chapter. Preserved all reader links and anchor IDs. See position-replay.json and position-integrity.json.',readings=q['readings'])
            totals['positionUnits']+=1
            totals['checkedReadings']+=len(q['readings'])
            totals['sourcePageWindows']+=len(b)
            continue
        if 'marks' in row and row['marks']!='order':
            a,b=row['marks'];assert not a,(key,a)
            totals['newIDs']+=len(b)
        assert not set(row)&{'images','id','href','src','alt'}
        if 'math' in row:
            totals['mathUnits']+=1
            if 'text' not in row:totals['stableFlattenedText']+=1
        if 'text' in row:
            notes[key]=explain(key,row)
            totals['textUnits']+=1
            totals['sameCharacterCounts']+=notes[key]['conservesNormalizedCharacterCounts']
        if 'links' in row:
            old,new=row['links'];path=Path('content/research-editions/'+key+'.html')
            raw=path.read_bytes() if path.exists()else gzip.decompress(path.with_suffix('.html.gz').read_bytes())
            root=html.fragment_fromstring(raw.decode(),create_parent='article',parser=html.HTMLParser(huge_tree=True))
            for url,count in Counter(old).items():
                present=root.xpath('.//a[@href=$u]',u=url)
                if new:
                    assert '#display' in url and len(set(new))==1 and '#table-' in new[0]
                    assert root.xpath('.//a[@href=$u]',u=new[0]) or key.endswith('/list-of-tables')
                    note='The same table now has a named caption link. Retain the earlier display anchor.'
                    totals['namedTables']+=count
                else:
                    assert present,url
                    if re.search(r'#eq-[B-E]\.\d+$',url):
                        label=url.split('#eq-')[-1]
                        assert len([e for e in present if e.text_content()==label])>=count
                        note='A split appendix reference is one link with its complete label.'
                        totals['joinedAppendixLinks']+=count
                    elif url.endswith('92188'):
                        assert 'functions' in present[0].text_content()
                        note='The title and its last word share one link.'
                        totals['joinedTitles']+=count
                    else:
                        assert key.split('/')[-1] in {'section-14-3','section-24-7','section-31-11','section-34-12'}
                        note='Keep the numbered or named target. Remove a second clickable area from an unrelated neighbouring formula.'
                        totals['trimmedFormulaLinks']+=count
                dest.append(dict(unit=key,previous=url,count=count,current=new[0]if new else url,reason=note))
            if new and not old:observed.extend([[key,url]for url in new])
    totals.update(existing=sum(q['units']for q in prior.values()),changed=len(work),newCrossLinks=len(observed))
    assert totals['textUnits']==44 and totals['sameCharacterCounts']==37
    assert totals['positionUnits']==50 and totals['checkedReadings']==314
    totals['allUnitsWithTextChanges']=totals['textUnits']+totals['positionUnits']
    print(totals)
    put(OUT/'reader-review.json',dict(totals=totals,findings=notes,changedLinks=dest,restoredLinks=observed))
def readfile(p):return json.loads(p.read_bytes())
if __name__=='__main__':main()
