"""Reattach upright material embedded in measured formulae.
Leave references and page positions intact. The audit checks letter, digit,
symbol, link and measured-key order across every changed run.
"""
import re
def excess(s):
    return s.count('(')+s.count('[')-s.count(')')-s.count(']')

def stitch(a):
    if not any('m' in x for x in a):return
    i=0
    while i<len(a):
        n=a[i]
        if not n.get('m') or n.get('h'):
            i+=1
            continue
        m=n['m']
        key=n['k'].split('+')[0]
        def plain(x):
            return x.get('s','') if not x.get('h') and not x.get('up') and not x.get('alias') else ''
        def following(skip=1):
            return a[i+skip] if i+skip<len(a) else {}
        def prefix(length,tex):
            s=a[i-1]
            n['m']=tex+n['m']
            s['s']=s['s'][:-length]
        def suffix(length,tex):
            s=a[i+1]
            n['m']+=tex
            s['s']=s['s'][length:]
            if not s['s']:del a[i+1]
        def merge(skip,between):
            z=following(skip)
            assert z.get('m') and not z.get('h')
            n['m']+=between+z['m']
            n['k']+='+'+z['k']
            del a[i+1:i+skip+1]
        # On p. 1833 the line begins partway through a product. Keep its
        # page marker attached to the start of the restored expression.
        if key=='1833:483,86' and following().get('page')==1833:
            a[i:i+2]=[following(),n]
            i+=1
        x=plain(a[i-1]) if i else ''
        y=plain(following())
        z=following(2)
        v=z.get('m','') if not z.get('h') else ''
        if key=='1629:83,545' and x=='1':
            assert plain(a[i-2]).endswith('(7')
            a[i-2]['s']=a[i-2]['s'][:-2]
            prefix(1,r'(7\mathbf{1}')
            continue
        if key=='2434:474,678' and x=='ij ':
            prefix(3,r'\mathbf{ij}')
            continue
        if key=='2434:85,562' and x.endswith('and ('):
            prefix(1,'(')
            continue
        if key=='1603:164,589' and x.endswith('at ('):
            prefix(1,'(')
            continue
        if m.startswith(')') and x.endswith('2(4!'):
            prefix(4,'2(4!')
            continue
        if excess(m)<0:
            if key=='1578:176,177' and x=='(generator or inverse':
                prefix(len(x),r'(\text{generator or inverse}')
                continue
            if key=='1596:365,122' and x.endswith('(inverse '):
                prefix(9,r'(\text{inverse }')
                continue
            match=re.search(r'(?<![a-zA-Z])(\d*[\(\[]) *$',x)
            if match:
                prefix(len(x)-match.start(),match[1])
                continue
        if key=='767:104,137' and y==' ' and plain(z)=='any finite arithmetic lottery':
            merge(3,r'\text{ any finite arithmetic lottery}')
            continue
        if key=='1936:73,155' and y.strip()=='is a square modulo every odd prime dividing':
            merge(2,r'\text{ is a square modulo every odd prime dividing }')
            continue
        if key=='2030:91,586' and y==' (mod ' and v:
            merge(2,r'(\text{mod }')
            assert plain(following())==' mod ' and following(2).get('m')==r'\ell'
            merge(2,r'\text{ mod }')
            continue
        if key in ('2176:182,666','2178:124,86','2181:346,636') and y==':':
            merge(2,':')
            assert plain(following()).lstrip().startswith(':')
            if key=='2181:346,636':merge(2,':')
            else:
                count=plain(following()).index(':')+1
                suffix(count,':')
            continue
        if key=='1658:266,337' and y==' [ 1 ':
            merge(2,r'[1\ \ ')
            assert plain(following()).startswith(' ]')
            suffix(2,']')
            continue
        if key=='2563:475,122' and y==' ' and plain(z)=='#':
            merge(3,r'\#')
            continue
        if key=='2209:403,639' and y==' adjacency ':
            suffix(len(y)-1,r'\text{adjacency}')
            continue
        if key in ('70:120,230','768:60,438','768:134,438') and y.startswith(' id'):
            suffix(3,r'\operatorname{id}')
            continue
        if key=='41:130,678' and y.startswith(' log 2'):
            suffix(6,r'\log 2')
            continue
        if key in ('191:292,530','191:366,535') and y.startswith('(2i)'):
            suffix(4,r'(2\mathrm{i})')
            continue
        if key in ('1037:102,599','1166:94,604') and y==' i ':
            merge(2,r'\mathrm{i}')
            assert plain(following()).startswith(' j')
            suffix(2,r'\mathrm{j}')
            continue
        if key=='1697:68,573' and y.startswith('-1 '):
            suffix(2,'-1')
            continue
        if key=='1603:164,589' and y=='i)' and v=='/78':
            merge(2,r'\mathrm{i})')
            continue
        if key=='2323:68,229' and y==' ' and plain(z)=='x':
            del a[i+1]
            suffix(1,r'\mathbf{x}')
            continue
        if key=='1135:137,99' and y==' :]':
            suffix(3,':]')
            continue
        if m.endswith(('=','+','-',r'\to',r'\ge',r'\pm')) and y==' ' and z.get('f')=='bf' and plain(z).strip() in ('1','5','i','j','k'):
            token=plain(z).strip()
            del a[i+1]
            suffix(1,r'\mathbf{'+token+'}')
            continue
        if m.endswith(('=',r'\to','-','+')) and v and y.strip() in ('sup','inf','Sat','lim','Re','B',':'):
            token=y.strip()
            if token in ('sup','inf','lim'):part='\\'+token+' '
            elif token==':':part=':'
            else:part=r'\operatorname{'+token+'}'
            merge(2,part)
            continue
        if m.endswith(r'\mathbf{1}') and v and not y.strip() and v.startswith(('/',r'\{',r'\mathbf{1}')):
            merge(2,'')
            continue
        if key=='2434:85,562' and ((y==' ' and v in ('+',r'\pm')) or (y==')' and v=='/2')):
            merge(2,y)
            continue
        if excess(m)>0:
            if y.strip() in (';',':','mod','log','available','i') and v:
                token=y.strip()
                part={'mod':r'\text{ mod }','log':r'\log ','available':r'\text{ available}','i':r'\mathrm{i}'}.get(token,token)
                merge(2,part)
                continue
            if key=='2453:446,460' and y==' ' and v.startswith('-g'):
                merge(2,'')
                continue
            if key=='1833:483,86' and ((y==' ' and v=='-u') or (y==')' and v.startswith('(1-u'))):
                merge(2,y)
                continue
            if y.startswith(' mod 3)'):
                suffix(7,r'\text{ mod }3)')
                continue
            if key=='2005:385,569' and y==')' and v=='d':
                merge(2,')')
                continue
            closed=False
            for label in ('counts','chosen sign','survives','first i bits','past','bounded below here','even in the last family','prime','lies outside it'):
                hit=re.match(r'^ *'+label+r'([\]\)])',y)
                if hit:
                    suffix(hit.end(),r'\text{ '+label+'}'+hit[1]);closed=True;break
            if closed:continue
            hit=re.match(r'^ *([)\]])',y)
            if hit:
                suffix(hit.end(),hit[1])
                continue
        if following().get('m') and not following().get('h') and (
            key in ('191:183,530','191:292,530','336:358,325','905:235,684','906:372,86','1901:412,183','857:326,208','1833:483,86') or
            m.endswith(r'\mathbf{1}') and following()['m'].startswith(('/',r'\{',r'\mathbf{1}'))):
            merge(1,'')
            continue
        i+=1
    a[:]=[x for x in a if x.get('s')!='']
