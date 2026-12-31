from lib import *
from w1 import base
import sys,json,random
def cat(nm='cat0',mad=False):
    """a British blue in a loaf, looking at you"""
    reset(56); F='furl'
    sph(1.35,(0,.55,.95),F,(1.12,.95,.90)); sph(1.05,(0,-.35,.85),F,(1.12,.8,.85))
    sph(1.0,(0,-.85,1.95),F,(1.16,.98,.98))                                             # the big round head
    for s in(-1,1):
        sph(.44,(s*.48,-1.55,1.66),F,(1.1,.8,.85)); cyl(.42,.62,(s*.74,-.80,2.78),F,'z',.05,r2=.06,v=24,rot=(.10,s*.34,0)); cyl(.25,.42,(s*.73,-.99,2.74),'lid','z',.03,r2=.03,v=24,rot=(.16,s*.34,0))
        sph(.31,(s*.43,-1.62,2.12),'copperi',(1,.6,1.0 if mad else .92)); sph(.31,(s*.43,-1.60,2.14),'black',(1.10,.55,1.05)); sph(.155,(s*.43,-1.775,2.12),'black',(.95 if mad else .55,.5,1.15)); sph(.055,(s*.43-.09,-1.86,2.24),'white_e')
        if not mad: sph(.34,(s*.43,-1.60,2.30),F,(1.06,.72,.60),(0,s*.16,0))
        else: box((.44,.16,.13),(s*.45,-1.80,2.47),'fur',.06,(0,-s*.42,0))
        sph(.36,(s*.42,-1.30,.30),F,(.85,1.2,.62)); 
        for i in range(3): tube([(s*.55,-1.78,1.60+i*.07),(s*1.1,-1.80,1.62+i*.16),(s*1.55,-1.62,1.52+i*.24)],[.014,.012,.004],'white')
    sph(.105,(0,-1.90,1.84),'lid',(1.25,.8,.8)); tube([(-.18,-1.88,1.60),(0,-1.93,1.68),(.18,-1.88,1.60)],[.022]*3,'black')
    if mad: sph(.17,(0,-1.86,1.52),'black',(1.1,.5,.9)); [cyl(.045,.15,(s*.09,-1.98,1.58),'white',bev=0,r2=.005,v=10,rot=(math.pi,0,0)) for s in(-1,1)]
    tube([(1.1,.75,.4),(1.75,.1,.35),(1.6,-.85,.32),(.95,-1.30,.30)],[.30,.30,.29,.24],F)
    shot(nm,46,52,0,0,tilt=66,cz=17,edge=1.2)
def paw():
    """comes down out of the sky"""
    reset(48); F='furl'; tube([(0,9.5,.9),(0,6,.9),(0,2.6,.9),(0,.9,.85)],[1.70,1.68,1.60,1.50],F); sph(1.62,(0,1.5,.88),F,(1,1.5,1)); sph(1.86,(0,.2,.82),F,(1,1.15,.94)); sph(2.05,(0,-.7,.7),F,(1.06,.98,.88))
    for i,(x,y,r) in enumerate(((-1.45,-1.95,.80),(-.50,-2.55,.86),(.50,-2.55,.86),(1.45,-1.95,.80))): sph(r,(x,y,.75),F,(1,1.12,.82)); cyl(.17,.75,(x*1.05,y-.95,.62),'bonel',bev=.01,r2=.01,v=14,rot=(math.pi/2+.1,0,-x*.12))
    for x in(-.95,0,.95): tube([(x,-2.35,1.35),(x*.98,-1.75,1.62),(x*.95,-1.25,1.70)],[.05,.06,.02],'fur')
    shot('paw',54,140,0,25,edge=1.1,px=6)
def vac():
    reset(); cyl(1.35,1.1,(-.9,0,.6),'yellow','z',.16); cyl(1.38,.3,(-.9,0,.5),'black','z',.06); cyl(1.05,.5,(-.9,0,1.3),'gun','z',.14); box((1.5,.30,.24),(-.9,0,1.72),'black',.10); cyl(.20,.2,(-.9,.62,1.6),'red_e','z',.03)
    for i in range(9): t=i/8; tor(.36,.11,(.42+t*1.35,.10*math.sin(t*5),.62),'gunl','x'); 
    cyl(.32,1.5,(1.1,0,.62),'black','x',.02); shot('vac',50,34,-2,0)
    reset(); cyl(.42,.7,(.2,0,.55),'gun','x',.06); poly([(.4,-.5),(1.3,-1.5),(2.0,-1.5),(2.0,1.5),(1.3,1.5),(.4,.5)],.7,(0,0,.5),'yellow',.14); box((.32,2.9,.62),(1.98,0,.5),'black',.10); 
    for i in range(7): box((.24,.10,.3),(2.18,-1.2+i*.4,.5),'gunl',.02)
    shot('vacn',30,38,10,0)
def vach():
    """the bag has a black hole in it"""
    reset(); tor(1.70,.34,(0,0,.6),'gunl'); tor(1.70,.10,(0,0,.92),'violet'); tor(1.24,.09,(0,0,.62),'gold'); cyl(1.2,.1,(0,0,.4),'black','z',.01); sph(.78,(0,0,.5),'black'); tor(.84,.05,(0,0,.86),'violet'); tor(1.02,.03,(0,0,.78),'mag')
    for i in range(6): a=i/6*math.tau; box((.62,.46,.5),(math.cos(a)*1.86,math.sin(a)*1.86,.72),'yellow',.10,(0,0,a)); bolt((math.cos(a)*1.90,math.sin(a)*1.90,1.0),.09)
    shot('vach',50,50,0,0)
def jandal():
    def one(px,nm,edge):
        reset(56 if px>4 else 40); out=[(-2.30,0),(-2.18,.52),(-1.7,.78),(-.9,.70),(-.1,.62),(.8,.86),(1.7,.98),(2.35,.70),(2.62,.10),(2.45,-.55),(1.8,-.92),(.9,-.86),(0,-.62),(-.9,-.66),(-1.7,-.78),(-2.18,-.52)]
        q=[]                                   # round it off
        for i in range(len(out)):
            p0,p1,p2,p3=[out[(i+k)%len(out)] for k in(-1,0,1,2)]
            for u in(0,.25,.5,.75): q.append(tuple(.5*((2*p1[k])+(-p0[k]+p2[k])*u+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*u*u+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*u**3) for k in(0,1)))
        out=q
        poly(out,.22,(0,0,.12),'blueb',.09); poly([(x*.95,y*.90) for x,y in out],.16,(0,0,.26),'white',.06); poly([(x*.90,y*.82) for x,y in out],.12,(0,0,.33),'blue',.04)
        for i in range(9):
            for j in(-1,0,1): cyl(.055,.03,(-1.8+i*.45,j*.32,.395),'blueb','z',0)
        for s in(-1,1): tube([(1.72,0,.36),(1.0,s*.42,.86),(-.05,s*.60,.40)],[.12,.17,.13],'red')
        sph(.14,(1.74,0,.44),'red'); shot(nm,58,26,1.5,0,edge=edge,px=px)
    one(3,'jandal',1.2); one(7,'jandalb',.8)
def binn(lid='binl',nm='bin',mouth=.0):
    """a wheelie bin from above, with opinions"""
    reset(); box((2.1,1.85,1.2),(-.1,0,.6),'bing',.14); box((2.45,2.15,.26),(0,0,1.34+mouth*.2),lid,.12); box((.24,2.3,.3),(-1.30,0,1.3),'gun',.08)
    for s in(-1,1): cyl(.36,.26,(-1.25,s*1.12,.5),'rubber','y',.06); sph(.38,(.18,s*.50,1.62),'eyew'); sph(.18,(.36,s*.44,1.90),'black',(1,1,.6)); box((.62,.20,.18),(.10,s*.64,1.92),lid,.06,(0,0,-s*.42))
    for i in range(6): cyl(.15,.46,(1.38,-.82+i*.33,1.20),'bonel',bev=.01,r2=.01,v=12,rot=(0,math.pi/2,0))
    box((.6,1.0,.05),(-.70,0,1.49+mouth*.2),'white',.03); 
    for i,(x,w) in enumerate(((-.3,.12),(0,.12),(.3,.12))): box((.34,.10,.05),(-.70,x,1.52),'black',.01)
    shot(nm,40,34,1,0)
def ball():
    reset(); sph(1.5,(0,0,0),'iron'); 
    for i in range(18):
        ph=math.acos(1-2*(i+.5)/18); th=math.pi*(1+5**.5)*i; v=Vector((math.cos(th)*math.sin(ph),math.sin(th)*math.sin(ph),math.cos(ph)))
        if v.z>-.25: cyl(.24,.62,v*1.62,'steel',bev=.02,r2=.02,v=14,rot=v.to_track_quat('Z','Y').to_euler())
    tor(.36,.11,(0,0,1.62),'gunl','x'); shot('ball',46,46,0,0,edge=1.4)
    reset(); tor(.42,.13,(0,0,.2),'steel'); o=bpy.context.object; o.scale=(1.35,.85,1); shot('link',16,12,0,0,edge=.9)
def cvan():
    """someone's holiday"""
    reset(); box((5.4,3.2,1.4),(0,0,.8),'cream',.42); box((5.0,2.7,.2),(0,0,1.52),'white',.10); box((5.46,3.26,.34),(0,0,.62),'teal',.14)
    box((1.5,1.2,.2),(-.7,0,1.66),'gun',.10); box((1.25,.95,.2),(-.7,0,1.70),'glassd',.06); box((.95,.75,.24),(1.35,.45,1.68),'steel',.08); 
    for i in range(4): box((.7,.05,.05),(1.35,.24+i*.14,1.82),'gun',.01)
    cyl(.17,.4,(1.5,-.75,1.75),'gunl','z',.04); box((.5,.8,.5),(3.0,0,.7),'gun',.12); 
    for s in(-1,1): tube([(2.7,s*.75,.5),(3.5,s*.25,.45),(4.0,0,.45)],[.11]*3,'steel'); box((.9,.24,.5),(-.2,s*1.66,.35),'rubber',.10)
    sph(.24,(4.1,0,.5),'chrome')
    for i in range(6): box((.42,.14,.08),(-2.3+i*.92,1.42,1.60),'red' if i%2 else 'white',.02); box((.42,.14,.08),(-2.3+i*.92,-1.42,1.60),'red' if i%2 else 'white',.02)
    shot('cvan',84,44,6,0,edge=1.4)
def ufo():
    reset(); cyl(2.1,.35,(0,0,.4),'steel','z',.16,r2=2.1); cyl(2.05,.42,(0,0,.72),'chrome','z',.08,r2=1.25); tor(2.08,.12,(0,0,.45),'gun'); tor(1.24,.09,(0,0,.95),'gold'); sph(1.12,(0,0,.92),'glass',(1,1,.75)); sph(.42,(0,-.05,1.45),'green',(1,1.1,.6))
    for s in(-1,1): sph(.15,(s*.17,.05,1.70),'black',(1,1.4,.6),(0,0,s*.4))
    shot('ufo',50,50,0,0)
    reset(); cyl(3.1,.4,(0,0,.4),'gunl','z',.18); cyl(3.0,.5,(0,0,.76),'chrome','z',.10,r2=1.9); tor(3.08,.15,(0,0,.5),'gold'); tor(2.45,.09,(0,0,.98),'lime'); tor(1.85,.12,(0,0,1.06),'gold'); sph(1.62,(0,0,1.0),'glass',(1,1,.7))
    for i in range(3): a=i/3*math.tau+.5; sph(.42,(math.cos(a)*.75,math.sin(a)*.75,1.85),'green',(1,1.1,.6)); [sph(.13,(math.cos(a)*.75+s*.17,math.sin(a)*.75+.08,2.10),'black',(1,1.4,.6),(0,0,s*.4)) for s in(-1,1)]
    for i in range(16): a=i/16*math.tau; box((.62,.14,.08),(math.cos(a)*2.72,math.sin(a)*2.72,.80),'gun',.03,(0,0,a))
    shot('mship',72,72,0,0,edge=1.4)
def orbe():
    reset(); tor(1.05,.22,(0,0,.4),'gold'); tor(1.05,.08,(0,0,.62),'gold_e'); sph(.86,(0,0,.35),'eyew')
    for i in range(12): a=i/12*math.tau; cyl(.26,1.05 if i%2 else .70,(math.cos(a)*(1.68 if i%2 else 1.52),math.sin(a)*(1.68 if i%2 else 1.52),.4),'gold' if i%2 else 'hot','x',.02,r2=.01,v=12,rot=(0,math.pi/2,a))
    shot('orbe',48,48,0,0,edge=1.1)
if __name__=='__main__':
    for n in sys.argv[1:]: eval(n) if '(' in n else globals()[n](); print(n,flush=True)
    f=OUT+'meta.json'; m=json.load(open(f)); m.update(SH); json.dump(m,open(f,'w'))
