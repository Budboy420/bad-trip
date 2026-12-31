"""Puts every picture in out/ into src/armsart.js, for the game to load"""
import json,base64,io,os,sys
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__)); O=os.path.join(H,'out',''); m=json.load(open(O+'meta.json')); R={}; tot=0
for n,(w,h,cx,cy) in sorted(m.items()):
    i=Image.open(O+n+'.png'); b=io.BytesIO(); i.save(b,'WEBP',quality=86,alpha_quality=92,method=6); tot+=b.tell(); R[n]=[w,h,cx,cy,'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()]
open(os.path.join(H,'..','src','armsart.js'),'w').write('// Bad Trip weapons: every part modelled in 3D and photographed from above\nwindow.ARMS='+json.dumps(R,separators=(',',':'))+';\n'); print(len(R),'parts',tot//1024,'KB')
