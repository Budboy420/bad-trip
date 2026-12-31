/* ---------- Weapons, modelled in 3D and photographed from above ----------
   ARM holds one picture for each moving part, nose to the right, measured from the point it turns about */
const ARM={};
const loadArms=()=>Promise.all(Object.entries(window.ARMS||{}).map(([n,[w,h,cx,cy,src]])=>{const i=new Image();ARM[n]={i,w,h,x:cx-w/2,y:-cy-h/2};return load(i,src)}));
const amx=(x,n,u,v,rot=0,k=1,ky=k)=>{const a=ARM[n];if(!a)return;x.save();x.translate(u,v);if(rot)x.rotate(rot);x.scale(k,ky);x.drawImage(a.i,a.x,a.y,a.w,a.h);x.restore()},am=(n,x,y,rot,k,ky)=>amx(g,n,x,y,rot,k,ky);
/* light adds up, it does not cover */
const lit=(x,y,r,c,a=1)=>{if(a<=.02)return;const o=g.globalAlpha;g.globalCompositeOperation='lighter';g.globalAlpha=o*Math.min(1,a);g.drawImage(glow(c),x-r,y-r,r*2,r*2);g.globalAlpha=o;g.globalCompositeOperation='source-over'};
const beamline=(x0,y0,x1,y1,w,c,a=1)=>{const o=g.globalAlpha;g.globalCompositeOperation='lighter';g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);for(const[k,q,s]of[[2.6,c,.28],[1.25,c,.8],[.5,'#ffffff',1]]){g.globalAlpha=o*a*s;g.lineWidth=w*k;g.strokeStyle=q;g.stroke()}g.globalAlpha=o;g.globalCompositeOperation='source-over'};
/* when each weapon last went off, so it can kick, flash and settle; and when it was last bolted on, so it can slam */
const kick=k=>{(car.kt=car.kt||{})[k]=S.vt},since=k=>S.vt-((car.kt||{})[k]??-9);
/* cooking makes a weapon look bigger, but not so big you lose the car */
const look=k=>1+(wide(k)-1)*.55;
const grown=k=>{const t=S.vt-((car.lt||{})[k]??-9);return t>.6||t<0?1:1+Math.exp(-t*8)*Math.cos(t*22)*.55};
/* a muzzle flash: four different stars, printed once */
const FLASH=[];function flashes(){for(let v=0;v<4;v++){const c=mk(128,96),x=c.getContext('2d');x.translate(20,48);for(const[k,f]of[[1,'#ff7a1a'],[.78,'#ffc22e'],[.5,'#fff6c8']]){x.beginPath();x.moveTo(-10*k,0);for(let i=-3;i<=3;i++){const a=i*.42+Math.sin(v*5+i*3)*.1,r=(i===0?100:[0,58,44,30][Math.abs(i)]*(1+.35*Math.sin(v*7+i*2)))*k,m=a-.21;x.lineTo(Math.cos(m)*20*k,Math.sin(m)*20*k);x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.lineTo(Math.cos(1.5)*18*k,Math.sin(1.5)*18*k);x.closePath();x.fillStyle=f;x.fill()}FLASH.push(c)}}
function muzzle(x,y,rot,s,a=1){if(!FLASH.length)flashes();const c=FLASH[Math.random()*4|0];g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s*(Math.random()<.5?-1:1));g.globalAlpha=a;g.drawImage(c,-10,-24,64,48);g.restore();lit(x+Math.cos(rot)*14*s,y+Math.sin(rot)*14*s,44*s,'#ff9a2a',.8*a)}
/* what the moving parts do between frames */
function stepArms(dt){const c=car;c.gs=clamp((c.gs||0)+(since('guns')<.16?3.2:-1.1)*dt,0,1);c.gp=((c.gp||0)+c.gs*dt*34)%1;c.gh=clamp((c.gh||0)+(since('guns')<.1?.8:-.5)*dt,0,1);c.sw=((c.sw||0)+dt*(14+hyp(c.vx,c.vy)*.05))%TAU}

/* flames with shock diamonds, for the back of anything that burns */
function burn(x,y,len,w,c0='#3aa0ff',c1='#ff8a2a'){const f=1+Math.sin(S.vt*46)*.05+Math.random()*.06,L=len*f;g.globalCompositeOperation='lighter';
  for(const[k,l,c,a]of[[1.25,1,c0,.42],[.85,.86,c1,.75],[.46,.62,'#ffe9a8',.95]]){const q=g.createLinearGradient(x,0,x-L*l,0);q.addColorStop(0,c);q.addColorStop(.55,c);q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=q;g.beginPath();g.moveTo(x,y-w*k);g.bezierCurveTo(x-L*l*.3,y-w*k*1.35,x-L*l*.7,y-w*k*.5,x-L*l,y);g.bezierCurveTo(x-L*l*.7,y+w*k*.5,x-L*l*.3,y+w*k*1.35,x,y+w*k);g.fill()}
  g.globalAlpha=.9;g.fillStyle='#fff';for(let i=0;i<Math.floor(len/22);i++){const u=x-14-i*19*f,z=w*(.42-.05*i);if(z<1)break;g.beginPath();g.moveTo(u-9,y);g.lineTo(u,y-z);g.lineTo(u+7,y);g.lineTo(u,y+z);g.fill()}
  g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* fire that lights up the road under it */
function flame(f,k){const z=(f.big?1.3:1)*(f.z||1),t=S.vt*9+f.ph;lit(f.x,f.y-4,30*z*(.6+.4*k),f.hc||'#ff6a1a',.5*k);g.save();g.translate(f.x,f.y+4);g.scale(z*(.6+.4*k),z*(.5+.5*k));g.globalAlpha=.5+.45*k;for(const[w,h,c]of[[9,25,'#ff4a12'],[6.5,18,'#ff9a1f'],[3.6,11,'#ffe98a']]){const a=Math.sin(t)*3,b=Math.sin(t*1.7+1)*2.4,q=h*(1+.14*Math.sin(t*2.3));g.fillStyle=c;g.beginPath();g.moveTo(-w,0);g.bezierCurveTo(-w*1.15,-q*.45,-w*.35+b,-q*.55,a,-q);g.bezierCurveTo(w*.45+b,-q*.55,w*1.15,-q*.45,w,0);g.quadraticCurveTo(0,w*.75,-w,0);g.fill()}g.restore();g.globalAlpha=1}

/* ---------- On the car ---------- */
/* one arm of a squid, fat at the bottom, with suckers */
function tentacle(q,big,W=1,hc){if(!q.b)return;const[bx,by]=q.b,dx=q.x-bx,dy=q.y-by,k=Math.sin(q.ph)*.34*q.s,mx=(bx+q.x)/2-dy*k,my=(by+q.y)/2+dx*k,P=[],N=10;for(let i=0;i<=N;i++){const t=i/N,u=1-t;P.push([u*u*bx+2*u*t*mx+t*t*q.x,u*u*by+2*u*t*my+t*t*q.y,lerp(big?23:17,big?7:5,t)*W])}
  const C=big?['#5b2aa8','#9a5be6','#cda2ff']:['#a3245c','#ee5d8e','#ffb0c8'];for(const[o,c,off]of[[5,INK,0],[0,C[0],0],[-.26,C[1],-.11],[-.72,C[2],-.22]])for(let i=0;i<N;i++){const w=P[i][2],n=o>0?w+o:w*(1+o);stroke(P[i][0],P[i][1]+w*off,P[i+1][0],P[i+1][1]+w*off,n,o===-.26&&hc&&(i+(S.vt*9|0))%3===0?hc[i%hc.length]:c)}
  for(let i=1;i<N;i+=2){const w=P[i][2],a=Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])+Math.PI/2*q.s;g.fillStyle=C[0];g.beginPath();g.arc(P[i][0]+Math.cos(a)*w*.24,P[i][1]+Math.sin(a)*w*.24,w*.21,0,TAU);g.fill();g.fillStyle='#ffe3ee';g.beginPath();g.arc(P[i][0]+Math.cos(a)*w*.24,P[i][1]+Math.sin(a)*w*.24,w*.12,0,TAU);g.fill()}}
/* a ball or a caravan on a chain */
function towed(){const b=car.wb,h=b.h,F=up.ball>3,a=Math.atan2(h[1]-b.y,h[0]-b.x),k=F?b.r/33:b.r/15.500,d=Math.max(0,hyp(h[0]-b.x,h[1]-b.y)-(F?44*k:13*k)),n=Math.max(1,Math.round(d/9.500));shade(b.x+6,b.y+12,b.r*1.1,b.r*.7);for(let i=0;i<n;i++)am('link',h[0]-Math.cos(a)*(i+.5)/n*d,h[1]-Math.sin(a)*(i+.5)/n*d,a,.86,i%2?.86:.5);
  if(fuse.ball)lit(b.x,b.y,b.r*2,flick(cols('ball')),.6);if(F){am('cvan',b.x,b.y,a,k*grown('ball'));for(let i=0;i<4;i++)flame({x:b.x-Math.cos(a)*(8+i*9)*k+Math.sin(i*4)*9,y:b.y-Math.sin(a)*(8+i*9)*k+Math.cos(i*5)*11,ph:i*2,z:.8},1)}else am('ball',b.x,b.y,(b.x+b.y)*.012,k*grown('ball'))}
/* what sticks out from under the body */
function armUnder(G,gas){const c=car,W=look,hl=G.l/2,mv=hyp(c.vx,c.vy)>60||S.mode!=='play';
  if(up.fire&&up.fire<4){const k=(.60+up.fire*.07)*W('fire')*grown('fire'),x=G.tail+5*k,h=c.boost>0||c.drifting;for(const s of[-1,1])if(h)burn(x-21*k,s*9.2*k,(c.boost>0?46:26),4.6*k,'#ff4a12','#ffa22a');am('exh',x,0,0,k);for(const s of[-1,1])lit(x-22*k,s*9.2*k,(h?17:10)*k,'#ff6a1a',h?1:.55)}
  if(up.jet){const F=up.jet>3,k=(.62+up.jet*.05)*W('jet')*grown('jet'),hot=c.boost>0||F&&gas,x=G.tail+4;for(const s of F?[-1,1]:[0]){const y=s*10.500;if(hot||gas)burn(x-26*k,y,(hot?92:20)*(F?1.35:1),(hot?8.500:5)*k*1.4);am('jet',x,y,0,k);lit(x-26*k,y,(hot?30:15)*k*1.5,'#ff8a2a',hot?.9:.45)}}
  if(up.blades){const k=(c.saw||22)/21.5*.66*grown('blades');for(const x of G.ax)for(const s of[-1,1]){const y=s*(G.sy+8);if(up.blades>3){const q=k*.80;am('mulA',x,y,c.sw*s,q);lit(x,y,26*q,'#ff8a1a',.14);am('mulB',x,y,-c.sw*s*1.4,q)}else{am('saw',x,y,c.sw*s,k);if(mv){g.globalAlpha*=.42;am('saw_b',x,y,0,k);g.globalAlpha/=.42}}if(mv&&since('blades')<.1)lit(x,y,20*k,'#ffb02a',.34)}}
  if(up.bins){const F=up.bins>3,t=since('bins'),k=(F?.98:.70+up.bins*.05)*W('bins')*grown('bins')*(t<.45?clamp(t/.45,.15,1):1);for(const s of[-1,1])am(F?'binr':'bin',-5,s*(G.sy+9)+Math.sin(S.vt*(mv?31:5)+s)*(mv?.6:.2),s*Math.PI/2,k)}
  if(up.jandal){const F=up.jandal>3,t=since('jandal'),k=(F?1.0:.60+up.jandal*.06)*W('jandal')*grown('jandal');for(const s of[-1,1])am('jandal',G.ax[0]-12,s*(G.sy+7),s*(.22+(t<.24?1.5*(1-t/.24):0)),k,s*k)}}
/* the front end */
function armNose(G,la){const c=car;
  if(up.horns){const F=up.horns>3,k=(F?1.12:.62+up.horns*.09)*look('horns')*grown('horns'),h=c.boost>0?1:0;for(const s of[-1,1])am('horn',G.nose-10,s*(G.nw-1),0,k,-s*k);if(h||F)for(const s of[-1,1])lit(G.nose-10+33*k,s*(G.nw-1)-s*4*k,(h?26:13)*k,'#ff5a1f',h?1:.6)}
  if(up.teeth){const F=up.teeth>3,k=(F?.88:.62+up.teeth*.08)*look('teeth')*grown('teeth'),t=c.maw>0?clamp(1-c.maw/.46,0,1):0,e=c.maw>0?Math.sin(t*Math.PI)*62:0,op=c.maw>0?(t<.52?.78:Math.max(-.40,.78-(t-.52)*9)):.10+.05*Math.sin(S.vt*3.1)-c.chomp*.50;
    if(e>3)for(const[w,q]of[[27,INK],[21,'#8e1436'],[12,'#d63a68']])stroke(G.nose-8,0,G.nose+e-4,0,w,q);if(F)am('tongue',G.nose-6+e+c.chomp*4,Math.sin(S.vt*5)*1.5,Math.sin(S.vt*7)*.07,k*.74);
    for(const s of[-1,1])am(F?'maw':'jaw',G.nose-(F?12:6)+e+c.chomp*5,s*(G.nw+(F?1:-1)),s*op,k,-s*k)}
  if(up.vac){const F=up.vac>3,k=(.54+up.vac*.05)*look('vac')*grown('vac');if(c.suck){const l=nm('vac','a')*reach()*wide('vac')/((mods.size||1)*c.lift);g.globalCompositeOperation='lighter';for(let i=0;i<12;i++){const u=1-(S.vt*1.7+i*.381)%1,a=((i*.618)%1-.5)*1.42,r0=26+u*(l-26),r1=r0+26*u+8;g.globalAlpha=.42*(1-u)+.05;g.lineWidth=2.4;g.strokeStyle=F?'#b98aff':'#dff4ff';g.beginPath();g.moveTo(G.nose+Math.cos(a)*r0,Math.sin(a)*r0*u);g.lineTo(G.nose+Math.cos(a)*r1,Math.sin(a)*r1*Math.min(1,u*1.1));g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
    if(F){am('vach',G.nose-7,0,S.vt*(c.suck?3.4:1.3),k*.98);lit(G.nose-7,0,22*k,'#a24bff',.45+.2*Math.sin(S.vt*8))}else{am('vac',G.nose-19,0,0,k);am('vacn',G.nose-3,0,c.suck?Math.sin(S.vt*52)*.05:0,k)}}
  if(up.eyes){const F=up.eyes>3,q=G.roof,t=since('eyes'),p=(t<.22?1+.20*(1-t/.22):1)*grown('eyes'),E=[[G.eye,-G.nw,1.12],[G.eye,G.nw,1.12],[q-19,0,1],[q-23,-10,.78],[q-23,10,.78],[G.bon-6,-12,.9],[G.bon-6,12,.9],[q+9,-12,.7],[q+9,12,.7]].slice(0,[0,2,3,5,9][up.eyes]);
    for(const[a,b,k0]of E){const k=k0*.92*p,m=S.vt*.23+(a*3+b)*.7,bl=m-Math.floor(m)>.955;if(bl)am('lid',a,b,Math.PI/2,k);else{am('eye',a,b,0,k);am(F?'irisv':'iris',a+Math.cos(la)*3.5*k,b+Math.sin(la)*3.5*k,-c.a,k)}}}}
/* on top, turning to face whatever they are shooting at */
function armOver(G,la){const c=car,W=look,roof=G.roof;
  if(up.fire>3){const k=.80*W('fire')*grown('fire'),x=G.tail+13;for(let i=0;i<4;i++)burn(x-21*k,(i-1.5)*8.300*k,(c.boost>0?52:20),4*k,'#ff4a12','#ffa22a');am('furn',x,0,0,k);lit(x+4*k,0,30*k,'#ff5a12',.32+.16*Math.sin(S.vt*7))}
  if(up.pies){const F=up.pies>3,t=since('pies'),k=(F?.74:.60+up.pies*.05)*W('pies')*grown('pies');am(F?'poven':'prack',G.tail+16,0,0,k*(t<.2?1+.18*(1-t/.2):1));lit(G.tail+16,0,22*k,'#ff8a2a',.22+.06*Math.sin(S.vt*6))}
  if(up.tramp){const t=since('tramp'),k=(F=>F?1.0:.66+up.tramp*.07)(up.tramp>3)*W('tramp')*grown('tramp')*(t<.5?1+.22*Math.exp(-t*9)*Math.cos(t*34):1);am('tramp',roof,0,S.vt*.0,k)}
  if(up.doof){const k=(.60+up.doof*.05)*W('doof')*grown('doof'),p=c.pump||0;am('doof',G.bon-1,0,0,k*(1+p*.05));for(const s of[-1,1])am('conep',G.bon-1+1.8*k,s*9.5*k,0,k*(1+p*.24));if(p>.05)for(const s of[-1,1])lit(G.bon+1,s*9.5*k,22*k,'#ff3fa8',p)}
  if(up.tesla){const k=(.64+Math.min(3,up.tesla)*.06)*W('tesla')*grown('tesla'),t=since('tesla'),x=G.bon-2;am('tes',x,0,0,k);for(const s of[-1,1])lit(x+1*k,s*6.2*k,(t<.16?26:12)*k,'#39e0ff',t<.16?1:.42+.2*Math.sin(S.vt*13+s));if(Math.random()<.22)zig(x+k,-6*k,x+k+rnd(-3,3),6*k,1.1,'#8fe8ff');if(Math.random()<.10)zig(x+k,rnd(-6,6)*k,x+rnd(-18,18)*k,rnd(-15,15)*k,.9,'#8fe8ff')}
  if(up.guns){const F=up.guns>3,t=since('guns');g.save();g.translate(F?G.bon-6:G.bon-3,0);g.rotate(la);
    if(F){const k=.98*W('guns')*grown('guns'),r=t<.05?-2.2:0;am('gatb'+((c.gp*5|0)%5),r+Math.random()*(t<.05?.8:0),0,0,k);if(c.gh>.05)lit(38*k,0,26*k,'#ff5a1a',c.gh*.9);am('gat',r*.5,0,0,k);if(t<.045)muzzle(42*k+r,0,0,.72*W('guns'))}
    else{const k=(.66+up.guns*.035)*W('guns')*grown('guns');for(const s of[-1,1]){const q=(c.side||1)===s?Math.exp(-t*20)*7:0;am('barrel',8*k-q,s*5.6*k,0,k);if(q>4.4)muzzle(38*k,s*5.6*k,0,.55*W('guns'))}am('twin',0,0,0,k)}g.restore()}
  if(up.rail){const F=up.rail>3,t=since('rail'),k=(.62+up.rail*.055)*W('rail')*grown('rail'),cd=c.cd.rail||0,ch=cd<.42?1-Math.max(0,cd)/.42:0,q=Math.exp(-t*7)*10,o=t<.3?1-t/.3:ch*(.6+.4*Math.sin(S.vt*60)),cl=F?'#a56bff':'#35d6ff';g.save();g.translate(roof+2,0);g.rotate(la);am(F?'storm':'rail',-q,0,0,F?k*.92:k);if(o>.03)for(const y of F?[-8.500,0,8.500]:[0])beamline(6*k-q,y*k,50*k-q,y*k,2.2*k,cl,o);if(t<.09)lit(54*k,0,62*k,F?'#c9a6ff':'#7fe9ff',1);g.restore()}}
/* the ones that stay the right way up, whichever way the car is pointing */
function armUp(z){const c=car,G=geo,W=look,at=u=>[c.x+Math.cos(c.a)*u*z,c.y+Math.sin(c.a)*u*z];
  if(up.tesla>3){const p=at(G.bon),t=since('tesla'),k=.98*z*W('tesla')*grown('tesla'),y=p[1]-34*z+Math.sin(S.vt*2.2)*3;if(Math.random()<.34||t<.12)zig(p[0]+rnd(-18,18)*z,y+14*z,p[0]+rnd(-24,24)*z,p[1]+rnd(4,20)*z,1.6,'#b9ff6a');if(t<.14)lit(p[0],y,52*k,'#c8ff6a',.7);am('cloud',p[0]+(t<.12?rnd(-1.500,1.500):0),y,Math.sin(S.vt*1.3)*.05,k)}
  if(up.llama){const F=up.llama>3,p=at(G.roof-6),k=(F?1.0:.70+up.llama*.05)*z*W('llama')*grown('llama'),f=F?(Math.cos(c.ll)<0?-1:1):c.lf||1,t=since('llama'),x=p[0]-f*7*k+(F?rnd(-1.4,1.4):0),y=p[1]-22*k-(t<.2?3*Math.sin(t/.2*Math.PI):0),ex=x+f*17.800*k,ey=y-14.400*k;
    if(F&&S.mode==='play'&&(S.phase==='run'||S.phase==='boss')){const w=(3.4+Math.sin(S.vt*50)*.7)*W('llama'),l=410*reach()*W('llama'),lc=fuse.llama?flick(cols('llama')):'#ff2f3f';for(const a of[c.ll,c.ll+Math.PI])for(const o of[-4,4])beamline(ex-Math.sin(a)*o,ey+Math.cos(a)*o,ex+Math.cos(a)*l,ey+Math.sin(a)*l,w,lc)}
    shade(p[0],p[1]+4*z,17*k,6*k,.3);am(F?'lla1':'lla0',x,y,F?Math.sin(S.vt*23)*.10:Math.sin(S.vt*5)*.035,f*k,k);if(F||t<.3)lit(ex,ey,(F?15:22*(1-t/.3))*k,'#ff2f3f',.95)}
  if(up.cat){const F=up.cat>3,p=at(G.roof-3),on=paws.some(q=>q.src==='cat'),k=(F?1.24:.92+up.cat*.05)*z*W('cat')*grown('cat'),b=Math.sin(S.vt*2)*.018,t=since('cat');shade(p[0],p[1]+4*z,18*k,7*k,.3);am(on?'cat1':'cat0',p[0],p[1]-13*k-(t<.25?6*Math.sin(t/.25*Math.PI):0),Math.sin(S.vt*1.7)*.03,k*(1-b),k*(1+b))}
  if(up.ufo&&c.ufo){const u=c.ufo,F=up.ufo>3,k=(F?1.12:1.02+up.ufo*.05)*W('ufo')*grown('ufo'),t=since('ufo');if(fuse.ufo)lit(u.x,u.y,52*k,flick(cols('ufo')),.5);shade(u.x,u.y+118,(F?40:27)*k,(F?13:9)*k,.25);if(t<.4)lit(u.x,u.y+8,60*k,'#b6ff4a',1-t/.4);am(F?'mship':'ufo',u.x,u.y,Math.sin(u.t*2.4)*.08,k,k*.88);const n=F?14:9,r=(F?27.200:17)*k;for(let i=0;i<n;i++){const a=i/n*TAU+S.vt*1.5,on=(i+(S.vt*9|0))%3===0;lit(u.x+Math.cos(a)*r,u.y+Math.sin(a)*r*.88,(on?9:5)*k,['#ff4a7a','#ffe14a','#5affc8'][i%3],on?1:.6)}}
  if(up.halo){const F=up.halo>3,k=z*(F?.80:.62)*grown('halo');am('halo',c.x,c.y-20*z+Math.sin(S.vt*2.4)*2.5,0,k,k*.42);
    c.orbs.forEach(([x,y],i)=>{const q=(F?(i>4?1.0:.86):.92)*wide('halo');lit(x,y,30,fuse.halo?cols('halo')[i%fuse.halo.length]:'#ffb02a',.55);if(F){am('orbe',x,y,S.vt*(i>4?-3:3),q);const e=nearest(260,x,y),a=e?Math.atan2(e.y-y,e.x-x):S.vt;am('iris',x+Math.cos(a)*2.6*q,y+Math.sin(a)*2.6*q,0,q*.92)}else am('orb',x,y,S.vt*7,q)})}}
/* the whole car */
function drawCar(){
  const c=car,G=geo,sz=mods.size||1,z=c.lift*sz,lift=(c.lift-1)*80;if(c.dead&&S.mode!=='title')return;const live=S.mode!=='title',rg=rig(),hl=G.l/2;perkUnder(z,sz,live);
  g.save();g.translate(c.x+5+lift*.5,c.y+9+lift);g.rotate(c.a);g.fillStyle='rgba(4,3,12,.5)';g.beginPath();g.ellipse(0,0,G.w*.54*sz,G.l*.62*sz,0,0,TAU);g.fill();g.restore();
  if(save.car==='van'&&live&&c.lift<1.2){g.lineWidth=2;g.strokeStyle='rgba(200,240,255,.55)';g.fillStyle='rgba(170,225,255,.09)';g.setLineDash([4,15]);g.lineDashOffset=S.vt*14;g.beginPath();g.arc(c.x,c.y,chill(),0,TAU);g.fill();g.stroke();g.setLineDash([]);if(S.jing>0){const k=1-S.jing%1;g.lineWidth=4*(1-k)+.6;g.strokeStyle='#f78fb1';g.beginPath();g.arc(c.x,c.y,60+k*240,0,TAU);g.stroke()}}
  if(c.lift<1.25)for(let i=0;i<[0,4,5,6,8][up.tent];i++)tentacle(c.tents[i],up.tent>3,wide('tent')*grown('tent'),cols('tent'));
  if(up.ball&&c.wb&&c.wb.h&&live)towed();
  cookedUnder(z,live);g.save();if(S.spook>0)g.globalAlpha=.5+.2*Math.sin(S.vt*20);g.translate(c.x,c.y);g.rotate(c.a);g.scale(z,z);if(rg.w>3)drawAura(save.car,G,S.vt,S.send>0?1.5:1);
  const gas=(c.thr>0||!live)&&S.phase!=='beam',T=G.tail+3,la=angd(c.ga,c.a);
  if(c.boost>0&&!up.jet)burn(T+1,0,74,8,'#ff5a1a','#ff9a2a');
  /* a lick of flame out of the side pipes when you put your foot down */
  if(c.boost>0||c.drifting){const n=c.boost>0?15:8;if(G.pipes)for(const s of[-1,1])for(let i=0;i<4;i++)lit(-6+i*4.6,s*(hl+2),n*(.6+Math.random()*.5),'#ff8a2a',.7);else for(const s of[-1,1])lit(T-3,s*(hl-8),n*1.2,'#ff8a2a',.8)}
  if(rg.g>0&&(gas||c.boost>0))for(const s of[-1,1])lit(G.ax[1]-6,s*(hl+7),c.boost>0?17:8,'#ff9a2a',.75);
  armUnder(G,gas);
  {const q=S.spook>0?tinted(carPic,'#5dff9c'):S.send>0&&S.vt*12%2<1?tinted(carPic,'#fff3b0',.6):carPic;g.drawImage(q,-q.ww/2,-q.wh/2,q.ww,q.wh)}
  if(c.hitT>0){g.globalAlpha=.75;const w=whiteOf(carPic);g.drawImage(w,-w.ww/2,-w.wh/2,w.ww,w.wh);g.globalAlpha=1}
  armNose(G,la);armOver(G,la);g.restore();g.globalAlpha=1;
  if(live){armUp(z);cookedOver(z,live)}
  const rr=(G.w*.5+20)*sz;
  if(up.wing&&c.shield>=1&&live){g.lineWidth=2;g.strokeStyle='rgba(255,224,110,.7)';g.setLineDash([12,9]);g.lineDashOffset=-S.vt*26;g.beginPath();g.arc(c.x,c.y,rr-6,0,TAU);g.stroke();g.setLineDash([])}
  if(c.charge>.1){const k=clamp(c.charge/2,0,1);g.lineWidth=5.500;g.strokeStyle='rgba(12,10,20,.75)';g.beginPath();g.arc(c.x,c.y,rr,-Math.PI/2,-Math.PI/2+TAU*k);g.stroke();g.lineWidth=3;g.strokeStyle=k>.75?'#ff5a9a':k>.4?'#ffa52b':'#7fd0ff';g.stroke()}}

/* ---------- Bullets, bangs and beams ---------- */
/* yours are thin and quick, so they never get in the way */
function tracer(s){const z=s.z||1,c=Math.cos(s.a),d=Math.sin(s.a),q=s.c||(s.hc?flick(s.hc):'#ffa62b');beamline(s.x-c*30*z,s.y-d*30*z,s.x+c*3,s.y+d*3,3.1*z,q,.95)}
/* theirs are round, pink, and on top of everything */
function hotShot(h,r=11){const p=1+Math.sin(S.vt*16+h.x)*.07;g.fillStyle='rgba(12,6,20,.85)';g.beginPath();g.arc(h.x,h.y,r*1.55*p,0,TAU);g.fill();g.fillStyle='#ff2f7d';g.beginPath();g.arc(h.x,h.y,r*1.25*p,0,TAU);g.fill();g.fillStyle='#ff9ac4';g.beginPath();g.arc(h.x,h.y,r*.86,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(h.x,h.y,r*.5,0,TAU);g.fill()}
/* a bang: white, then fire, then it opens up into smoke and gets out of the way */
const boom=(x,y,r,c)=>{let n=0;for(const p of parts)if(p.k==='boom')n++;if(n<14)parts.push({k:'boom',x,y,vx:0,vy:0,r,l:.42,m:.42,s:R()*TAU,c})};
function drawBoom(p){const t=1-p.l/p.m,o=1-Math.pow(1-Math.min(1,t*1.5),3),N=6;g.save();g.translate(p.x,p.y);g.rotate(p.s);
  const lobes=(d,r,c,a)=>{if(r<.6||a<=0)return;g.globalAlpha=a;g.fillStyle=c;g.beginPath();for(let i=0;i<N;i++){const q=i*TAU/N,w=1+.22*Math.sin(p.s*9+i*2.4);g.moveTo(Math.cos(q)*d+r*w,Math.sin(q)*d);g.arc(Math.cos(q)*d,Math.sin(q)*d,r*w,0,TAU)}g.fill()};
  if(t>.12){const k=clamp((t-.12)/.88,0,1);lobes(p.r*(.55+.45*k),p.r*.40*(1-k*k),'#2b1840',.62*(1-k))}
  const f=clamp(1-t*1.75,0,1);if(f>0){lobes(p.r*.5*o,p.r*.50*(.35+.65*f),p.c||'#ff4a1c',1);lobes(p.r*.42*o,p.r*.40*f,'#ff9d22',1);lobes(p.r*.30*o,p.r*.30*f,'#ffe27a',1);if(t<.2){g.fillStyle='#fff';g.beginPath();g.arc(0,0,p.r*.5*(1-t*5),0,TAU);g.fill()}}
  if(t<.62){const k=t/.62;g.globalAlpha=(1-k)*.8;g.lineWidth=p.r*.11*(1-k)+.6;g.strokeStyle='#fff0c0';g.beginPath();g.arc(0,0,p.r*(.4+.95*(1-Math.pow(1-k,3))),0,TAU);g.stroke()}
  g.restore();g.globalAlpha=1;if(t<.3)lit(p.x,p.y,p.r*1.9,'#ff9a2a',.8*(1-t/.3))}
/* the moment a weapon goes on, and the bigger moment when it turns into its final form */
const formFx=(x,y,c='#ffd84a',k=1)=>{parts.push({k:'form',x,y,vx:car.vx,vy:car.vy,r:k,l:.55,m:.55,c,s:R()*TAU});if(k>.8){S.shake=Math.max(S.shake,8);S.flash=[1,.95,.8,.26];wave(x,y,16)}};
function drawForm(p){const t=1-p.l/p.m,e=1-Math.pow(1-t,3),K=p.r;lit(p.x,p.y,120*K*(1-t*.5),'#ffffff',(1-t*1.6)*(K>.8?1:.5));lit(p.x,p.y,170*K*e,p.c,(1-t)*.9);g.save();g.translate(p.x,p.y);g.rotate(p.s+t*.7);g.scale(K,K);g.globalCompositeOperation='lighter';for(let i=0;i<14;i++){const a=i*TAU/14,r0=(26+120*e)*(i%2?1:.8),r1=r0+(i%2?70:44)*(1-t);g.globalAlpha=1-t;g.lineWidth=(i%2?6:3.4)*(1-t)+.5;g.strokeStyle=i%2?p.c:'#fff';g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);g.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);g.stroke()}g.globalAlpha=(1-t)*.9;g.lineWidth=5*(1-t)+.4;g.strokeStyle='#fff';g.beginPath();g.arc(0,0,30+130*e,0,TAU);g.stroke();g.globalCompositeOperation='source-over';g.restore();g.globalAlpha=1}
/* a hole in the road with everything going round it */
function drawHole(h){const k=Math.min(1,(h.m-h.l)*5+.1,h.l*4+.15),r=h.r*k;g.fillStyle='rgba(14,4,34,.55)';g.beginPath();g.arc(h.x,h.y,r,0,TAU);g.fill();g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const a=S.vt*(3.4+i*.5)+i*.9,q=r*(.96-i*.115);g.globalAlpha=.30+.09*i;g.lineWidth=(7-i*.7)*k;g.strokeStyle=h.hc&&i%2?h.hc[0]:['#4a1fa0','#6a34d8','#8a4bff','#a56bff','#c08aff','#d9b0ff','#fff'][i];g.beginPath();g.arc(h.x,h.y,q,a,a+1.9);g.stroke();g.beginPath();g.arc(h.x,h.y,q,a+Math.PI,a+Math.PI+1.5);g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#05020c';g.beginPath();g.arc(h.x,h.y,r*.2+4,0,TAU);g.fill();g.lineWidth=2.4;g.strokeStyle='#e9d4ff';g.stroke()}
/* a paw or a jandal, a very long way up and then not */
function drawPaw(p){const a=clamp(p.t/p.w,0,1),b=clamp((p.t-p.w-.12)/.4,0,1);
  if(p.kind==='jandal'){const k=Math.min(p.r,128)*2/58*(1.4-.4*a);g.globalAlpha=a*(1-b)*(1-b);am('jandalb',p.x,p.y-(1-a*a)*420,p.rot-.5*(1-a),k);g.globalAlpha=1;return}
  /* she can hit wider than this, but you still need to see the road */
  const k=Math.min(p.r,96)/23,o=(1-a*a*a)*560+b*b*620,A=ARM.paw;if(o>540||!A)return;const s=A.i.naturalWidth/A.w,q=1-b;g.save();g.translate(p.x,p.y-o+22*k*.72);g.rotate(p.rot);g.scale(k*p.s,k);
  /* the arm fades out on its way up to wherever the rest of her is */
  for(let i=0;i<9;i++){g.globalAlpha=q*(1-i/9);g.drawImage(A.i,0,(8+(4-i%5)*10)*s,A.w*s,10*s,A.x,A.y+8-10*(i+1),A.w,10)}g.globalAlpha=q;g.drawImage(A.i,0,8*s,A.w*s,(A.h-8)*s,A.x,A.y+8,A.w,A.h-8);g.restore();g.globalAlpha=1}

/* ---------- Microwaved ----------
   One soft glow in the colours of what went in, and a little of it coming off the top */
const STEAM={fire:'ember',horns:'ember',ball:'ember',jet:'ember',pies:'puff',tesla:'arc',rail:'arc',llama:'arc',guns:'arc',halo:'star',pigeon:'star',jandal:'star',cat:'star',tent:'goop',eyes:'goop',teeth:'goop',ufo:'goop',vac:'goop',doof:'ringlet',tramp:'ringlet',bins:'puff',blades:'arc'};
function cookFx(z,top){const dim=1/Math.sqrt(Math.max(1,Object.keys(fuse).length));for(const k in fuse){if(!(up[k]>0))continue;const p=k==='ufo'&&car.ufo?[car.ufo.x,car.ufo.y]:k==='ball'&&car.wb?[car.wb.x,car.wb.y]:seat(k),L=fuse[k],o=car.od[k]>0,b=1+Math.sin(S.vt*5+k.length)*.12;
    if(!top){/* one glow that fades from one ingredient to the next */const t=S.vt*.9+k.length,n=L.length,i=Math.floor(t)%n,q=t%1,r=(24+3*Math.min(3,n))*z*b*(o?1.4:1),a=(o?.8:.5)*dim;lit(p[0],p[1],r,FC[L[i].k],a*(1-q));lit(p[0],p[1],r,FC[L[(i+1)%n].k],a*q);continue}
    if(o)lit(p[0],p[1],34*z,'#ffffff',(.22+.14*Math.sin(S.vt*40))*dim);
    if(S.mode!=='play')continue;for(const m of L){const s=STEAM[m.k],c=FC[m.k];if(s==='arc'){if(Math.random()<.14)zig(p[0]+rnd(-12,12)*z,p[1]+rnd(-12,12)*z,p[0]+rnd(-26,26)*z,p[1]+rnd(-26,26)*z,1.1,c)}else if(Math.random()<.10)parts.push({k:'mote',v:s,x:p[0]+rnd(-13,13)*z,y:p[1]+rnd(-13,13)*z,vx:car.vx*.45+rnd(-16,16),vy:car.vy*.45-rnd(20,60),r:rnd(2,4.4),l:.6,m:.6,c})}}}
function mote(p){const k=p.l/p.m;if(p.v==='ringlet'){g.globalAlpha=k*.8;g.lineWidth=2;g.strokeStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r*(5-4*k),0,TAU);g.stroke()}else if(p.v==='star'){g.globalAlpha=k;g.fillStyle=p.c;const r=p.r*1.7*Math.sin(k*Math.PI);g.beginPath();for(let i=0;i<8;i++){const a=i*TAU/8,q=i%2?r*.3:r;g.lineTo(p.x+Math.cos(a)*q,p.y+Math.sin(a)*q)}g.fill()}else if(p.v==='puff'){g.globalAlpha=k*.45;g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,p.r*(3.2-2*k),0,TAU);g.fill()}else{lit(p.x,p.y,p.r*2.6*k+1,p.c,k);g.globalAlpha=k;g.fillStyle=p.v==='ember'?'#ffe9a8':p.c;g.beginPath();g.arc(p.x,p.y,p.r*.5*k+.4,0,TAU);g.fill()}g.globalAlpha=1}

/* ---------- The same parts, for cards and the garage, and for anything still asking for the old picture ---------- */
const POSE={ // each part: name, x, y, turn, size, height. Then how big, which way round, and what to centre on
  guns:[[['barrel',7,-4],['barrel',7,4],['twin',0,0]],1.62,-.62,10],gunsF:[[['gatb1',0,0],['gat',0,0]],1.30,-.62,11],tesla:[[['tes',0,0]],2.05,0,0],teslaF:[[['cloud',0,0]],1.18,0,0,-8],rail:[[['rail',0,0]],1.12,-.66,14],railF:[[['storm',0,0]],.96,-.66,16],
  llama:[[['lla0',0,0]],1.22,0,1],llamaF:[[['lla1',0,0]],1.22,0,1],teeth:[[['jaw',0,-9,-.12],['jaw',0,9,.12,1,-1]],1.62,0,14],teethF:[[['tongue',4,0,0,.74],['maw',0,-13,-.22],['maw',0,13,.22,1,-1]],1.10,0,17],
  horns:[[['horn',0,-9],['horn',0,9,0,1,-1]],1.42,-Math.PI/2,14],hornsF:[[['horn',0,-9],['horn',0,9,0,1,-1]],1.50,-Math.PI/2,14],eyes:[[['eye',-9,-7,0,1.05],['iris',-7,-6,0,1.05],['eye',11,2,0,.88],['iris',9,2,0,.88],['eye',-4,15,0,.62],['iris',-4,13,0,.62]],1.72,0,0,-2],eyesF:[[['eye',-9,-7,0,1.05],['irisv',-7,-6,0,1.05],['eye',11,2,0,.88],['irisv',9,2,0,.88],['eye',-4,15,0,.62],['irisv',-4,13,0,.62],['eye',11,-15,0,.5],['irisv',10,-14,0,.5]],1.66,0,0,-1],
  blades:[[['saw',0,0]],1.58,.2,0],bladesF:[[['mulA',0,0],['mulB',0,0]],1.18,0,0],fire:[[['exh',0,0]],1.50,.52,-2],fireF:[[['furn',0,0]],1.34,0,-2],jet:[[['jet',0,0]],1.52,-.5,-2],jetF:[[['jets',0,0]],1.36,-.5,-2],pies:[[['pie',0,0]],2.15,0,1,-1],piesF:[[['poven',0,0]],1.46,0,0],
  tramp:[[['tramp',0,0]],1.66,0,0],trampF:[[['tramp',-11,-11,0,.6],['tramp',12,-9,0,.6],['tramp',0,8,0,.86]],1.62,0,0],cat:[[['cat0',0,0]],1.72,0,0],catF:[[['cat1',0,0]],1.72,0,0],doof:[[['doof',0,0],['conep',1.8,-9.5],['conep',1.8,9.5]],1.58,0,0],doofF:[[['doof',0,0],['conep',1.8,-9.5,0,1.24],['conep',1.8,9.5,0,1.24]],1.66,0,0],
  vac:[[['vac',-8,0],['vacn',8,0]],1.42,-.4,4],vacF:[[['vach',0,0]],1.52,0,0],jandal:[[['jandal',0,0]],1.34,-.66,1],jandalF:[[['jandalb',0,0]],1.52,-.66,1],bins:[[['bin',0,0]],1.86,-.35,1],binsF:[[['binr',-9,8,0,.72],['binr',10,-9,0,.72]],1.78,-.35,1],
  ball:[[['link',-19,-19,.78],['link',-13,-13,.78,1,.6],['ball',3,3]],1.52,0,0],ballF:[[['cvan',0,0]],.96,-.5,6],ufo:[[['ufo',0,0]],1.52,0,0],ufoF:[[['mship',0,0]],1.06,0,0],halo:[[['orb',0,0]],1.66,0,0],haloF:[[['orbe',0,0],['iris',0,0,0,.92]],1.58,0,0],pigeon:[[['pig1',0,0]],1.10,0,1,-2],pigeonF:[[['arch1',0,0]],1.14,0,1,-2],
  blower:[[['p_blower',0,0]],1.80,-.18,0],battery:[[['p_battery',0,0]],1.86,-.08,0],cage:[[['p_cage',0,0]],1.78,.12,0],nitro:[[['p_nitro',0,0]],1.62,-.5,1],fuel:[[['p_fuel',0,0]],1.62,.06,2,-2],magnet:[[['p_magnet',0,0]],1.62,-.9,2],wing:[[['p_wing',0,0]],1.76,.12,-4],lucky:[[['p_lucky',0,0]],1.74,-.06,0]};
function posed(x,id,fin){const q=POSE[id+(fin?'F':'')]||POSE[id];if(!q)return false;const[L,s,r,cx=0,cy=0]=q;x.save();x.rotate(r);x.scale(s,s);x.translate(-cx,-cy);for(const[n,u,v,a=0,k=1,m=1]of L)amx(x,n,u,v,a,k,k*m);x.restore();return true}
const asSp=(n,k)=>{const a=ARM[n],c=mk(a.i.naturalWidth,a.i.naturalHeight);c.getContext('2d').drawImage(a.i,0,0);c.ww=a.w*k;c.wh=a.h*k;return c};
function newSprites(){if(!ARM.tramp)return;Object.assign(SP,{tramp:asSp('tramp',1.8),wbin:asSp('bin',1.66),wbinr:asSp('binr',1.5),wball:asSp('ball',1.5),caravan:asSp('cvan',1.6),ufo:asSp('ufo',1.6),jandal:asSp('jandal',.95),bigJandal:asSp('jandalb',6.6),bomb:asSp('pie',1.4),saw:asSp('saw',.84),roofLlama:asSp('lla0',.86),cat:[asSp('cat0',1.15),asSp('cat1',1.15)],vac:asSp('vac',1),speaker:asSp('doof',1),halo:asSp('halo',.9),cloud:asSp('cloud',1),mine:asSp('pig1',.8)});SP.gcat=tinted(SP.cat[1],'#96cdff',.5)}
