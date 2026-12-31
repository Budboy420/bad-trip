import sys,json
from PIL import Image,ImageDraw
L=sys.argv[2:]; I=[Image.open('out/'+n+'.png') for n in L]; k=2; W=1500; x=y=8; rh=0; pos=[]
for i in I:
    w,h=i.width*k,i.height*k
    if x+w>W: x=8; y+=rh+26; rh=0
    pos.append((x,y)); x+=w+16; rh=max(rh,h)
o=Image.new('RGB',(W,y+rh+30),(88,92,120)); d=ImageDraw.Draw(o)
for n,i,(x,y) in zip(L,I,pos): q=i.resize((i.width*k,i.height*k),Image.LANCZOS); o.paste(q,(x,y),q); d.text((x,y+q.height+4),n,fill='white')
o.save(sys.argv[1],quality=90); print(o.size)
