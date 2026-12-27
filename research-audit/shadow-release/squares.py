"""Independent pass over the literal proof endings of the printed editions.
Use individual PDF strokes grouped by endpoint geometry rather than the
transcription engine's path boxes. Count right-margin square glyphs too.
"""
from printed import *

def locate(id):
    stamps=[]
    src=source(id)
    with fitz.open(src) as pdf:
        for p in pdf:
            n=p.number+1
            right=p.rect.width*.70
            for span in p.get_texttrace():
                for car in span['chars']:
                    if chr(car[0])=='□':
                        x,y=car[2]
                        stamps.append([n,round(y,2),round(x,2),'character'])
            rules=[q['rect'] for q in p.get_cdrawings() if q['type']=='s' and q['rect'][0]>right]
            vs=[(x,a,b)for x,a,w,b in rules if abs(w-x)<.1 and 6<=b-a<=8]
            # The ten-point edition of Sounding has 5.98 pt horizontal
            # strokes that terminate inside two 6.73 pt vertical strokes.
            hs=[(a,x,w)for x,a,w,b in rules if abs(a-b)<.1 and 5.6<=w-x<=8]
            for x,a,b in vs:
                mates=[y for y,c,d in vs if 6<=y-x<=8 and abs(a-c)<.15 and abs(b-d)<.15]
                for y in mates:
                    if all(any(max(abs(px-x),abs(qx-y),abs(py-z))<.34 for py,px,qx in hs)for z in (a,b)):
                        stamps.append([n,round(b,2),round(x,2),'four strokes'])
    stamps.sort()
    put(WORK/(id+'.squares.json'),dict(source=H(src.read_bytes()),marks=stamps))
    print(id,len(stamps),Counter((t,round(x))for n,y,x,t in stamps).most_common(12),flush=True)
if __name__=='__main__':
    for id in sys.argv[1:] or PAPERS:locate(id)
