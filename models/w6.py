from lib import *
import sys,json,random
def llama(nm='lla0',mad=False):
    """offers no support"""
    reset(56); random.seed(7); W='wooll'
    for i in range(34):   # the fleece
        a=random.random()*math.tau; b=random.random()*2-1; x=b*1.25; r=.50+.16*random.random(); sph(r,(x-.35,math.cos(a)*.50*(1-b*b*.4),1.75+math.sin(a)*.46),W)
    for x in(-1.35,-.55,.05,.75):
        s=1 if x in(-1.35,.05) else -1; cyl(.20,1.5,(x,s*.38,.75),'wool','z',.05,r2=.24); cyl(.23,.3,(x,s*.38,.12),'black','z',.06)
    for i in range(12): t=i/11; sph(.46-.10*t,(.95+t*.42+random.uniform(-.05,.05),random.uniform(-.07,.07),2.0+t*1.75),W)          # neck
    sph(.52,(1.52,0,4.05),W,(1.12,.92,.92)); sph(.33,(2.02,0,3.92),'cream',(1.25,.9,.80)); sph(.075,(2.38,-.12,4.02),'black'); sph(.075,(2.38,.12,4.02),'black'); tube([(2.38,-.20,3.80),(2.10,-.30,3.76),(1.86,-.36,3.84)],[.025]*3,'black')
    for i in range(7): sph(.20,(1.28+random.uniform(-.22,.32),random.uniform(-.22,.22),4.52+random.uniform(-.06,.12)),W)
    for s in(-1,1): cyl(.17,.85,(1.18-.06*s,s*.30,4.86),W,bev=.03,r2=.05,v=18,rot=(-s*.12,-.10,0)); 
    if mad:
        for s in(-1,1): sph(.20,(1.78,s*.34,4.14),'red_e'); sph(.09,(1.90,s*.42,4.16),'white_e')
        box((.40,.12,.12),(1.72,-.50,4.40),'black',.04,(0,.5,0))
        for i in range(5): tube([(1.2+i*.12,-.1,4.7),(1.1+i*.16,-.1,5.1+.1*(i%2))],[.05,.01],W)
    else:
        box((.56,.12,.34),(1.70,-.44,4.12),'glassd',.08); box((.56,.12,.34),(1.70,.44,4.12),'glassd',.08); box((.12,.92,.30),(1.98,0,4.14),'glassd',.05); tube([(1.46,-.46,4.20),(1.1,-.42,4.26)],[.04,.04],'black')
    for i in range(6): sph(.24,(-1.75-i*.05+random.uniform(-.1,.1),random.uniform(-.1,.1),2.15+i*.10),W)
    shot(nm,52,66,2,0,tilt=80,cz=26,edge=1.2)
def pig(f,arch=False):
    """does more reps than you"""
    reset(48); up=(.95,.10,-.70)[f]; W='goldw' if arch else 'featherl'; W2='gold' if arch else 'feather'
    sph(1.0,(0,0,0),'featherl',(1.65,.95,.92)); sph(.62,(1.35,0,.42),'neckg',(1,.95,1.1)); sph(.60,(1.12,0,.10),'neckp',(.9,1,.9)); sph(.50,(1.72,0,.95),'featherl',(1.1,.92,.95)); cyl(.17,.48,(2.32,0,.86),'black',bev=.02,r2=.03,v=16,rot=(0,math.pi/2+.16,0)); sph(.13,(2.14,0,1.04),'white',(1,1.1,.7))
    for s in(-1,1): sph(.15,(1.90,s*.38,1.06),'orange'); sph(.075,(1.95,s*.46,1.08),'black'); box((.34,.10,.09),(1.88,s*.42,1.25),'black',.03,(0,.35,0))
    tor(.50,.085,(1.66,0,1.16),'gold' if arch else 'red',rot=(0,.28,0)); 
    for i in range(5): box((1.25,.30,.07),(-1.95,(i-2)*.23,.02-abs(i-2)*.03),'feather',.03,(0,0,-(i-2)*.16))
    for s in(-1,1):
        c,q=math.cos(up),math.sin(up)
        for i in range(7):   # wing: a fan of long feathers
            t=i/6; L=1.9+.75*math.sin(t*2.6); y=.55+t*1.75; bx=.50-t*.55; box((L,.36,.07),(bx-L*.35,s*(.35+y*c),.35+y*q),W if i%2 else W2,.05,(s*up,0,-s*(.10+t*.42)))
        for i in range(4): t=i/3; y=.45+t*1.35; sph(.34-.05*t,(.42-t*.20,s*(.35+y*c),.40+y*q),W,(1.35,1.1,.55))
        tube([(.70,s*.66,-.20),(1.10,s*1.22,-.42),(1.95,s*.98,-.34)],[.30,.36,.24],'skin'); sph(.34,(1.02,s*1.10,-.24),'skin',(1.1,1,1)); sph(.33,(2.15,s*.94,-.30),'skin',(1,.9,.9)); tor(.245,.06,(1.90,s*1.0,-.34),'gold' if arch else 'white','x')
    shot(('arch' if arch else 'pig')+str(f),66,82,1,2,tilt=38,edge=1.2 if not arch else .9,px=3 if not arch else 5)
if __name__=='__main__':
    for n in sys.argv[1:]: eval(n) if '(' in n else globals()[n](); print(n,flush=True)
    f=OUT+'meta.json'; m=json.load(open(f)); m.update(SH); json.dump(m,open(f,'w'))
