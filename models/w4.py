from lib import *
from w1 import base
import sys,json,random
def tes():
    """supercharger with two little Tesla coils where the trumpets should be"""
    reset(); box((3.0,2.5,.7),(0,0,.4),'gun',.16)
    for i in range(7): box((.16,2.3,.2),(-1.2+i*.4,0,.80),'gunl',.05)
    for s in(-1,1):
        y=s*.62; cyl(.52,.9,(.1,y,1.1),'copper','z',.04)
        for i in range(4): tor(.53,.05,(.1,y,.85+i*.2),'brass')
        tor(.60,.17,(.1,y,1.62),'chrome'); sph(.26,(.1,y,1.72),'cyan'); 
    for s in(-1,1): tube([(-1.35,s*1.05,.7),(-.9,s*1.25,1.1),(-.2,s*1.0,1.3)],[.07,.07,.07],'red')
    box((.5,1.0,.5),(1.35,0,.8),'chrome',.12); bolts(0,1,1.08,.08,(1.35,.3)); bolts(0,1,1.08,.08,(1.35,-.3)); shot('tes',38,32,0,0)
def cloud():
    """he is not happy about it"""
    reset(); random.seed(4); mat('stormc'); 
    for x,y,z,r in((-1.6,0,0,1.0),(-.7,.35,.3,1.25),(.5,.4,.35,1.3),(1.6,.05,0,1.05),(0,-.35,.2,1.2),(-1.0,-.5,0,.95),(1.0,-.5,.05,1.0),(2.2,-.15,-.2,.7),(-2.2,-.1,-.2,.7)): sph(r,(x,y,z),'stormc',(1,.86,.9))
    for s in(-1,1): sph(.34,(s*.72,-.75,1.25),'lime',(1.05,.95,.5)); box((.85,.20,.22),(s*.72,-.42,1.48),'stormd',.08,(0,0,s*.38)); sph(.13,(s*.66,-.80,1.47),'black',(1,1,.4))
    shot('cloud',66,44,0,0)
def jaw():
    """one side of a steel trap. It hinges by the headlight"""
    reset(); cyl(.42,.6,(0,0,.5),'gun','z',.08); bolts(.24,4,.82,.06)
    P=[(0,.25),(.8,.72),(1.7,.86),(2.5,.62),(2.95,.12),(2.62,.02),(2.2,.30),(1.6,.46),(.9,.36),(.1,-.12)]; poly(P,.5,(0,0,.6),'steel',.08); 
    for i in range(5): t=i/4; x=.55+t*1.95; y=.30+.17*math.sin(t*math.pi)-.22*t; cyl(.21,.72,(x,y-.30,.62),'bonel' if 0 else 'chrome',bev=.01,r2=.015,v=14,rot=(math.pi/2,0,0))
    tube([(.1,.5,.95),(1.1,.95,.95),(2.2,.85,.95)],[.09,.09,.05],'red'); shot('jaw',42,20,14,2)
def maw():
    reset(); P=[(-.3,.4),(.9,1.35),(2.2,1.65),(3.5,1.25),(4.25,.35),(3.85,-.05),(3.1,.55),(2.2,.86),(1.1,.62),(-.1,-.25)]; poly(P,.9,(0,0,.6),'gum',.26); 
    tube([(0,.55,1.0),(1.4,1.42,1.12),(2.7,1.45,1.1),(4.0,.5,.95)],[.34,.36,.32,.14],'gum'); 
    for i in range(6): t=i/5; x=.55+t*3.05; y=.55+.42*math.sin(t*math.pi)-.45*t*t; L=(.95,1.15,1.05,1.15,1.0,.85)[i]; cyl(.31,L,(x,y-L*.42,.85),'bonel',bev=.01,r2=.02,v=18,rot=(math.pi/2+.0,0,(.25-.5*t)))
    for x,y in((.6,1.0),(1.7,1.52),(2.9,1.42)): sph(.16,(x,y,1.36),'pink')
    shot('maw',58,34,18,5)
    reset(); sph(1.5,(0,0,.1),'black',(1.25,.95,.3)); tube([(-1.1,0,.4),(.3,.12,.55),(1.5,-.1,.5),(2.6,.1,.42)],[.62,.66,.5,.16],'pink'); shot('tongue',52,28,6,0,edge=.8)
def eye():
    reset(); sph(1,(0,0,0),'eyew'); 
    for i in range(7): a=i/7*math.tau+.3; tube([(math.cos(a)*.96,math.sin(a)*.96,.2),(math.cos(a+.12)*.80,math.sin(a+.12)*.80,.60),(math.cos(a-.05)*.58,math.sin(a-.05)*.58,.82)],[.035,.024,.008],'gum')
    shot('eye',24,24,0,0,edge=1.2)
    for n,m in(('iris','irisr'),('irisv','irisv')): 
        reset(); cyl(.52,.1,(0,0,.5),m,'z',.04); tor(.50,.05,(0,0,.54),'black'); cyl(.25,.12,(0,0,.52),'black','z',.02); sph(.13,(-.18,.2,.62),'white_e'); sph(.06,(.16,-.16,.62),'white_e')
        for i in range(12): a=i/12*math.tau; box((.20,.025,.02),(math.cos(a)*.37,math.sin(a)*.37,.555),'orange' if n=='iris' else 'pink',.004,(0,0,a))
        shot(n,12,12,0,0,edge=0)
    reset(); sph(1,(0,0,0),'lid'); tube([(-.98,0,.1),(-.4,-.12,.95),(.4,-.12,.95),(.98,0,.1)],[.05,.07,.07,.05],'black'); shot('lid',24,24,0,0,edge=1.2)
def exh():
    reset(); 
    for s in(-1,1):
        tube([(1.5,s*.5,.6),(.6,s*.72,.7),(-.4,s*.85,.75)],[.30,.33,.36],'chrome'); cyl(.40,1.6,(-1.1,s*.92,.8),'chrome','x',.04,r2=.62,rot=(0,-math.pi/2,0)); cyl(.62,.34,(-2.0,s*.92,.8),'copper','x',.05); cyl(.50,.06,(-2.18,s*.92,.8),'hot','x',0); tor(.44,.06,(-.3,s*.85,.77),'gun','x')
    box((.7,1.7,.6),(1.5,0,.55),'gun',.12); shot('exh',46,34,-3,0)
def furn():
    reset(); box((2.6,3.6,1.3),(.4,0,.7),'iron',.24); 
    for i in range(4): box((1.5,.30,.2),(.35,-1.12+i*.75,1.34),'hot',.06)
    for i in range(5): box((1.75,.16,.24),(.35,-1.50+i*.75,1.42),'iron',.05)
    for x in(-.75,1.45): box((.2,3.3,.26),(x,0,1.42),'iron',.05)
    bolts(0,1,1.4,.09,(-.75,1.6)); bolts(0,1,1.4,.09,(1.45,1.6)); bolts(0,1,1.4,.09,(-.75,-1.6)); bolts(0,1,1.4,.09,(1.45,-1.6))
    for s in(-1.25,-.42,.42,1.25): cyl(.30,1.5,(-1.35,s,.8),'iron','x',.05); cyl(.38,.3,(-2.05,s,.8),'rust','x',.05); cyl(.27,.06,(-2.21,s,.8),'hot','x',0)
    shot('furn',52,46,-2,0)
def pie(x=0,y=0,z=.4,k=1,ob=None):
    L=[cyl(1.0*k,.5*k,(x,y,z-.2*k),'foil','z',.06,r2=1.12*k)]
    for i in range(20): a=i/20*math.tau; L.append(sph(.20*k,(x+math.cos(a)*1.06*k,y+math.sin(a)*1.06*k,z+.10*k),'crust',(1,1,.8)))
    L.append(sph(1.0*k,(x,y,z+.02*k),'crustl',(1,1,.36)))
    for a,b,r in((-.34,.26,.5),(.34,.26,-.5)): L.append(box((.50*k,.13*k,.12*k),(x+a*k,y+b*k,z+.33*k),'black',.03,(0,0,-r))); 
    for a in(-.32,.32): L.append(sph(.12*k,(x+a*k,y-.02*k,z+.36*k),'hot'))
    L.append(tube([(x-.36*k,y-.42*k,z+.30*k),(x,y-.28*k,z+.37*k),(x+.36*k,y-.42*k,z+.30*k)],[.055*k]*3,'black'))
    return L
def pies():
    reset(); pie(); tube([(.6,.7,.5),(1.0,1.2,.7),(1.4,1.1,.7)],[.07,.06,.05],'bonel'); shot('pie',32,32,1,1,edge=1.2)
    reset(); box((2.5,2.5,.5),(0,0,.3),'gun',.14); box((2.1,2.1,.5),(0,0,.42),'orange',.10); box((1.8,1.8,.5),(0,0,.50),'black',.06)
    for s in(-1,1): box((2.7,.22,.8),(0,s*1.22,.55),'steel',.07); cyl(.10,2.5,(0,s*1.22,1.0),'hot','x',.03)
    pie(0,0,.95,.82); box((.6,1.2,.4),(-1.45,0,.4),'steel',.08); shot('prack',38,34,-1,0)
    reset(); box((3.6,4.2,.7),(0,0,.35),'white',.22); box((3.1,3.7,.5),(0,0,.55),'black',.10); 
    for x in(-.78,.78):
        for y in(-.95,.95): pie(x,y,1.0,.70)
    for s in(-1,1): cyl(.13,3.5,(0,s*2.0,.95),'hot','x',.03); 
    for y in(-1.2,0,1.2): cyl(.20,.3,(1.72,y,.85),'chrome','z',.05)
    shot('poven',50,50,0,0)
def tramp():
    reset(); tor(1.75,.12,(0,0,.3),'steel'); cyl(1.42,.06,(0,0,.32),'mesh','z',.01)
    for i in range(26): a=i/26*math.tau; box((.26,.05,.06),(math.cos(a)*1.50,math.sin(a)*1.50,.36),'chrome',.01,(0,0,a))
    for i in range(12): a=(i+.5)/12*math.tau; o=box((.36,.86,.16),(math.cos(a)*1.78,math.sin(a)*1.78,.44),'blueb' if i%2 else 'yellow',.07,(0,0,a))
    for r in(math.pi/4,-math.pi/4): box((1.1,.17,.05),(0,0,.40),'red',.01,(0,0,r))
    shot('tramp',46,46,0,0)
if __name__=='__main__':
    P=dict(stormc=((.12,.13,.22),0,.75),stormd=((.02,.02,.05),0,.6))
    for n in sys.argv[1:]: eval(n) if '(' in n else globals()[n](); print(n,flush=True)
    f=OUT+'meta.json'; m=json.load(open(f)); m.update(SH); json.dump(m,open(f,'w'))
