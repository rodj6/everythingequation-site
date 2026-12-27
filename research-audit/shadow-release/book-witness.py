"""Show an original print passage beside a traceable edition passage.
Print resolution is independent of the HTML styles. Direct review notes are
entered by hand and bound to the digest of the unit inspected.
"""
from printed import *
from pathlib import Path
import argparse
ID='reflective-mathematics'
def workdata():
    root=Path('public/research-data')
    data=read(root/'work'/(ID+'.json'))
    rr=[r for p in data['parts']for r in read(Path('public'+p))]
    return {r['kind'].title()+' '+r.get('number',''):r for r in rr
            if r['kind'] in ['theorem','lemma','proposition','corollary','example','definition','remark'] and r.get('number')}
def inspect(tokens,h,scale):
    doc=fitz.open(source(ID));r=workdata()
    out=fitz.open()
    canvas=out.new_page(width=501,height=(h+3)*len(tokens))
    entries=[]
    for i,token in enumerate(tokens):
        matches=[k for k in r if k.endswith(' '+token)]
        if not matches:
            page,top=token.split(',')
            entries.append([int(page),'','',token])
            start=int(top);pn=int(page)
        else:
            assert len(matches)==1,matches
            label=matches[0];x=r[label];pn=x['page'];pg=doc[pn-1]
            # Heading uses the bold roman face. Ignore references to the same
            # theorem in the text above or below it.
            rects=pg.search_for(label)
            spans=[s for b in pg.get_text('dict',flags=0)['blocks']for line in b.get('lines',[])for s in line['spans']if 'Bold' in s['font']]
            rc=[q for q in rects if any(fitz.Rect(s['bbox']).intersects(q) and s['text'].strip() for s in spans)]
            if not rc:
                print('CHECK HEADING',label,pn,len(rects))
                rc=rects
            start=rc[0].y0-4 if rc else 61
            entries.append([pn,x['section'],x['url'],label])
            print(str(pn),x['section'],' '.join(x['text'].split())[5:])
        pg=doc[pn-1];top=min(start,pg.rect.height-h-20)
        box=fitz.Rect(51,top,pg.rect.width-51,top+h)
        fit=fitz.Rect(5,i*(h+3),496,i*(h+3)+h)
        canvas.show_pdf_page(fit,doc,pn-1,clip=box)
        canvas.draw_line((1,fit.y1+1),(500,fit.y1+1),width=.55,color=(.5,.5,.5))
    dest=Path('tmp/pdfs/sounding')
    name='witness-'+tokens[0].replace(',','-')
    canvas.get_pixmap(matrix=fitz.Matrix(scale,scale)).save(dest/(name+'.png'))
    put(WORK/(name+'.json'),entries)
if __name__=='__main__':
    s=argparse.ArgumentParser()
    s.add_argument('tokens',nargs='+')
    s.add_argument('--scale',type=float,default=1.56)
    s.add_argument('--height',type=int,default=148)
    a=s.parse_args()
    inspect(a.tokens,a.height,a.scale)
