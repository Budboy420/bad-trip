from lib import *
import sys
def base(r,z=.2,n=8):
    cyl(r,.42,(0,0,z),'gun','z',.07); tor(r*.93,.075,(0,0,z+.2),'steel'); bolts(r*.76,n,z+.24,.07)
def twin():
    reset(); base(1.12)
    box((1.0,.62,.7),(-.35,0,.8),'steel',.12); box((.55,.34,.2),(-.4,0,1.2),'red',.07)
    for s in(-1,1):
        box((2.1,.66,.72),(.15,s*.56,.92),'gunl',.13); box((.62,.5,.16),(-.45,s*.56,1.30),'yellow',.05)
        for i in range(4): box((.09,.40,.12),(.22+i*.2,s*.56,1.27),'black',.02)
        cyl(.52,.52,(-.35,s*1.18,.85),'gun','y',.07); cyl(.36,.56,(-.35,s*1.18,.85),'brass','y',.05); cyl(.13,.60,(-.35,s*1.18,.85),'steel','y',.03)
        bolt((-.78,s*.36,1.28),.06); bolt((-.78,s*.76,1.28),.06)
    shot('twin',36,38,0,0)
def barrel():
    reset(); cyl(.17,2.9,(1.45,0,.9),'steel','x',.03); cyl(.29,1.5,(.75,0,.9),'gun','x',.05)
    for i in range(4): cyl(.095,.2,(.28+i*.3,0,1.16),'black','z',0)
    for x in(.05,1.45): cyl(.33,.12,(x,0,.9),'steel','x',.03)
    cyl(.30,.62,(2.85,0,.9),'gunl','x',.06)
    for i in range(2): box((.10,.46,.3),(2.72+i*.2,0,1.12),'black',.02)
    shot('barrel',36,12,15,0)
def gat(frames=5):
    reset(); base(1.42,.2,10)
    box((2.0,1.9,.9),(-.45,0,.85),'gunl',.22); cyl(.92,1.0,(-.95,0,1.1),'red','x',.14); cyl(.70,.24,(-1.52,0,1.1),'chrome','x',.07); cyl(.34,.3,(-1.62,0,1.1),'gun','x',.05)
    cyl(.86,.9,(.15,0,1.1),'gun','x',.08); tor(.88,.075,(-.32,0,1.1),'gold','x'); tor(.88,.075,(.55,0,1.1),'gold','x')
    box((.95,.55,.16),(-.42,0,2.02),'yellow',.05); 
    for i in range(3): box((.12,.62,.17),(-.72+i*.3,0,2.03),'black',.02,(0,0,.5))
    # the belt that feeds it
    for i in range(7): a=i/6; y=-.95-a*1.15; x=-.15-.35*math.sin(a*1.7); cyl(.115,.62,(x,y,1.25-a*.55),'brass','x',.03); cyl(.105,.26,(x+.42,y,1.25-a*.55),'copper','x',.03,r2=.02)
    box((1.3,.75,.8),(-.35,1.35,.75),'gun',.12); box((.8,.4,.1),(-.35,1.35,1.17),'gunl',.04); 
    shot('gat',50,52,-4,0)
    reset(); L=[]
    for i in range(6): a=i/6*math.tau; y,z=math.cos(a)*.47,math.sin(a)*.47; L.append(cyl(.185,3.7,(1.9,y,1.1+z),'steel','x',.03)); L.append(cyl(.12,.1,(3.76,y,1.1+z),'black','x',0))
    for x,r,d,m in((.35,.80,.26,'gun'),(1.55,.74,.20,'gold'),(3.0,.74,.24,'gold'),(3.45,.70,.12,'gunl')): L.append(cyl(r,d,(x,0,1.1),m,'x',.05))
    L.append(cyl(.16,3.7,(1.95,0,1.1),'gun','x',.03)); e=par(L,(1.9,0,1.1))
    for f in range(frames): e.rotation_euler=(f/frames*math.tau/6,0,0); shot(f'gatb{f}',46,22,20,0)
def rail():
    reset(); base(1.15,.2,8)
    box((2.3,1.7,.75),(-.75,0,.85),'white',.24); box((1.5,.62,.3),(-.75,0,1.28),'gun',.10); box((1.1,.18,.14),(-.75,0,1.46),'cyan',.05)
    for s in(-1,1):
        for i in range(3): cyl(.25,.55,(-1.45+i*.62,s*.98,.95),'gun','z',.05); cyl(.16,.6,(-1.45+i*.62,s*.98,.98),'cyan','z',.03)
        box((5.0,.30,.42),(2.35,s*.44,1.0),'gunl',.07); box((4.9,.07,.30),(2.35,s*.27,1.06),'cyan',.02); box((.55,.42,.5),(4.75,s*.46,1.0),'steel',.10)
        box((.9,.2,.2),(.15,s*.92,1.0),'orange',.06)
    for i in range(4): box((.24,1.42,.62),(.75+i*.98,0,.96),'copper',.09); box((.12,1.2,.1),(.75+i*.98,0,1.30),'gun',.03)
    shot('rail',76,30,14,0)
def saw(R=2.15,n=20,nm='saw'):
    reset(); P=[]
    for i in range(n):
        a=i/n*math.tau; d=math.tau/n
        P+=[(math.cos(a)*R*.86,math.sin(a)*R*.86),(math.cos(a+d*.10)*R*1.0,math.sin(a+d*.10)*R*1.0),(math.cos(a+d*.30)*R*.985,math.sin(a+d*.30)*R*.985),(math.cos(a+d*.72)*R*.87,math.sin(a+d*.72)*R*.87)]
    poly(P,.16,(0,0,.5),'steel',.03); cyl(R*.70,.20,(0,0,.52),'gunl','z',.05); cyl(R*.62,.22,(0,0,.54),'steel','z',.05)
    for i in range(5): a=i/5*math.tau; cyl(R*.115,.3,(math.cos(a)*R*.42,math.sin(a)*R*.42,.54),'black','z',.02)
    for i in range(n): a=i/n*math.tau+math.tau/n*.17; box((.20,.13,.2),(math.cos(a)*R*.955,math.sin(a)*R*.955,.52),'gold',.03,(0,0,a))
    cyl(R*.24,.5,(0,0,.62),'red','z',.08); cyl(R*.13,.6,(0,0,.66),'chrome','z',.05); bolts(R*.185,5,.9,.045)
    w=int(R*20+8); i=shot(nm,w,w,0,0)
    def spin(im):
        a=np.zeros((im.height,im.width,4))
        for k in range(28): q=np.asarray(im.rotate((k-14)*.75,Image.BICUBIC)).astype(float)/255; q[...,:3]*=q[...,3:]; a+=q
        a/=28; a[...,:3]/=np.maximum(a[...,3:],1e-4); return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'),'RGBA')
    spin(Image.open(OUT+nm+'.png')).save(OUT+nm+'_b.png'); SH[nm+'_b']=SH[nm]
def jet(nm='jet',two=False):
    reset()
    for y in((-1.05,1.05) if two else(0,)):
        cyl(1.0,1.9,(.1,y,1.0),'white','x',.12); cyl(1.06,.5,(1.05,y,1.0),'gun','x',.14); cyl(1.04,.26,(.42,y,1.0),'orange','x',.05); cyl(1.02,.14,(-.45,y,1.0),'gun','x',.03)
        cyl(.98,.75,(-1.18,y,1.0),'gunl','x',.05,r2=.98); cyl(.92,.95,(-1.95,y,1.0),'steel','x',.04,rot=(0,-math.pi/2,0),r2=.70)
        for i in range(9): a=(i-4)*.36; box((.92,.07,.10),(-1.95,y+math.sin(a)*.84,1.0+math.cos(a)*.84),'gun',.01,(a*-1,-.23,0))
        cyl(.60,.06,(-2.43,y,1.0),'hot','x',0)
        box((.95,.42,.18),(.15,y,2.0),'gun',.07); box((.5,.2,.1),(.15,y,2.12),'yellow',.03); bolts(.0,1,2.16,.05,(.15,y))
        for s in(-1,1): tube([(.7,y+s*.75,1.55),(0,y+s*.95,1.45),(-.9,y+s*.85,1.5)],[.07,.07,.07],'copper')
    box((.9,1.3,.5),(.9,0,.5),'gun',.1); shot(nm,48,48 if two else 28,-4,0)
def horn(nm='horn',k=1.0):
    reset(); P=[(0,0,.9),(.75,.75,1.05),(1.9,1.0,1.15),(2.9,.45,1.2),(3.35,-.45,1.2)]; R=[.60,.55,.42,.24,.02]; tube(P,R,'horn',24)
    cu=bpy.context.collection.objects[-1]; 
    # rings growing up the horn
    from mathutils.geometry import interpolate_bezier
    sp=cu.data.splines[0].bezier_points; pts=[]
    for a,b in zip(sp,sp[1:]): bpy.context.view_layer.update(); pts+= [(p,a.radius+(b.radius-a.radius)*i/11) for i,p in enumerate(interpolate_bezier(a.co,a.handle_right,b.handle_left,b.co,12))][:-1]
    for i in range(3,30,3):
        p,r=pts[i]; t=(pts[i+1][0]-pts[i-1][0]).normalized(); tor(r*1.0,.07*max(.5,r/.5),p,'hornl',rot=t.to_track_quat('Z','Y').to_euler())
    for i,w in((1,.16),(20,.10)): p,r=pts[i]; t=(pts[i+1][0]-pts[i][0]).normalized(); cyl(r*1.16,w*2,p,'gold',bev=.05,rot=t.to_track_quat('Z','Y').to_euler())
    cyl(.8,.5,(-.1,0,.7),'gunl','z',.12); bolts(.6,6,.98,.07,(-.1,0)); shot(nm,54,32,14,4)
def doof():
    reset(); box((3.5,3.9,1.2),(0,0,.6),'carpet',.16)
    for x in(-1,1):
        for y in(-1,1): box((.62,.62,1.28),(x*1.55,y*1.75,.6),'steel',.14); bolt((x*1.62,y*1.82,1.28),.08,'gun')
    for y in(-.95,.95): tor(.80,.11,(.18,y,1.22),'chrome'); tor(.66,.06,(.18,y,1.24),'mag'); bolts(.80,8,1.30,.045,(.18,y),'gun')
    for y in(-.62,0,.62): cyl(.17,.2,(-1.32,y*1.6,1.22),'chrome','z',.04); cyl(.09,.24,(-1.32,y*1.6,1.24),'gold_e','z',.02)
    shot('doof',42,46,0,0)
    reset(); cyl(.62,.16,(0,0,.45),'cone','z',.05); tor(.50,.09,(0,0,.52),'rubber'); tor(.36,.05,(0,0,.56),'cone'); sph(.24,(0,0,.50),'chrome',(1,1,.6)); shot('conep',16,16,0,0,edge=0)
if __name__=='__main__':
    t=time.time(); import json
    for n in sys.argv[1:]: eval(n) if '(' in n else globals()[n](); print(n,round(time.time()-t,1),flush=True)
    f=OUT+'meta.json'; m=json.load(open(f)) if os.path.exists(f) else {}; m.update(SH); json.dump(m,open(f,'w'))
