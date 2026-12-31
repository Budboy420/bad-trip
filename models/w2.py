from lib import *
from w1 import *
import sys,json
def halo():
    """the ring over the roof, tipped a little so you can see it is a ring"""
    reset(); tor(2.3,.17,(0,0,1),'gold'); tor(2.3,.06,(0,0,1.16),'gold_e'); 
    for i in range(16): a=i/16*math.tau; cyl(.15,.62,(math.cos(a)*2.62,math.sin(a)*2.62,1),'gold','x',.02,r2=.01,v=10,rot=(0,math.pi/2,a))
    shot('halo',66,66,0,0,edge=1.0)
def orb():
    reset(); tor(1.02,.24,(0,0,.5),'gold'); tor(1.02,.09,(0,0,.74),'gold_e'); tor(.62,.08,(0,0,.5),'brass')
    for i in range(12):
        a=i/12*math.tau; cyl(.24,.95 if i%2 else .62,(math.cos(a)*(1.62 if i%2 else 1.48),math.sin(a)*(1.62 if i%2 else 1.48),.5),'gold' if i%2 else 'hot','x',.02,r2=.01,v=12,rot=(0,math.pi/2,a))
    shot('orb',46,46,0,0,edge=1.1)
if __name__=='__main__':
    for n in sys.argv[1:]: eval(n) if '(' in n else globals()[n](); print(n,flush=True)
    f=OUT+'meta.json'; m=json.load(open(f)); m.update(SH); json.dump(m,open(f,'w'))
