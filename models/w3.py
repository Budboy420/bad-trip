from lib import *
from w1 import *
import sys,json
def mulch():
    """two blades, one on top of the other, turning opposite ways"""
    def blade(R,n,m,tip,z,hook):
        P=[]
        for i in range(n):
            a=i/n*math.tau; d=math.tau/n; P+=[(math.cos(a)*R*.80,math.sin(a)*R*.80),(math.cos(a+d*hook)*R,math.sin(a+d*hook)*R),(math.cos(a+d*(hook+.16))*R*.97,math.sin(a+d*(hook+.16))*R*.97),(math.cos(a+d*.80)*R*.80,math.sin(a+d*.80)*R*.80)]
        poly(P,.16,(0,0,z),m,.03)
        for i in range(n): a=i/n*math.tau+math.tau/n*(hook+.05); box((.30,.15,.2),(math.cos(a)*R*.93,math.sin(a)*R*.93,z+.02),tip,.04,(0,0,a+.25))
    reset(); blade(2.75,16,'steel','gold',.45,.12); cyl(1.95,.2,(0,0,.50),'gunl','z',.05); tor(1.80,.07,(0,0,.62),'hot'); shot('mulA',62,62,0,0)
    reset(); blade(1.62,11,'gunl','hot',.5,.12); cyl(1.0,.24,(0,0,.60),'steel','z',.06); cyl(.62,.4,(0,0,.72),'red','z',.10); cyl(.34,.5,(0,0,.80),'chrome','z',.08); bolts(.48,6,.96,.05); shot('mulB',40,40,0,0)
def storm():
    reset(); base(1.5,.2,10); box((2.6,2.7,.8),(-.85,0,.85),'white',.28); box((1.7,1.5,.3),(-.85,0,1.32),'gun',.12)
    for y in(-.45,0,.45): box((1.3,.16,.14),(-.85,y,1.50),'violet',.05)
    for s in(-1,1):
        for i in range(3): cyl(.30,.7,(-1.75+i*.78,s*1.52,1.0),'gun','z',.06); cyl(.19,.76,(-1.75+i*.78,s*1.52,1.03),'violet','z',.03)
        box((.9,.24,.3),(.45,s*1.45,.95),'orange',.07)
    for y in(-.92,0,.92):
        for s in(-1,1): box((5.2,.20,.44),(2.75,y+s*.26,1.05),'gunl',.06); box((5.1,.05,.32),(2.75,y+s*.14,1.12),'violet',.015)
        box((.5,.86,.5),(5.25,y,1.02),'steel',.12); box((.3,.16,.56),(5.36,y,1.04),'violet',.03)
    for i in range(4): box((.28,2.95,.66),(1.05+i*1.05,0,.98),'copper',.10); box((.13,2.7,.1),(1.05+i*1.05,0,1.35),'gun',.03)
    shot('storm',92,46,16,0)
if __name__=='__main__':
    for n in sys.argv[1:]: eval(n) if '(' in n else globals()[n](); print(n,flush=True)
    f=OUT+'meta.json'; m=json.load(open(f)); m.update(SH); json.dump(m,open(f,'w'))
