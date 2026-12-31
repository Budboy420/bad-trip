/* ---------- State ---------- */
const STEP=1/60,S={mode:'title',phase:'road',t:0,vt:0,clock:0,slow:1,melt:.6,trip:0,shake:0,flash:[0,0,0,0],kills:0,coins:0,xp:0,need:4,pend:0,picks:0,shuffles:0,jing:0,dieT:0,road:0,bt:0,cap:0,spawn:0,script:0,defect:null,bossGo:false};
const car={x:0,y:0,vx:0,vy:0,a:-Math.PI/2,w:0,hp:100,max:100,cd:{},tents:[]},cam={x:0,y:0,z:1};
let up={},mods={},foes=[],shots=[],hexes=[],goos=[],pies=[],shrooms=[],sheep=[],parts=[],pops=[],marks=[],fires=[],beams=[],bolts=[],waves=[],mates=[],coins=[],bombs=[],ghosts=[],mown=[],arch=null,boss=null,lastPie=null,spec=CARS.ss,geo=CARS.ss.geo;
const cells=new Map(),CELL=520;
let W=1,H=1,dpr=1,Q=1,cw=1,ch=1,unit=1,carPic=null,carHit=null;
const in_={l:0,r:0,u:0,d:0,drift:0},stick={on:false,x:0,y:0,m:0};
const vw=()=>cw/cam.z,vh=()=>ch/cam.z,tall=()=>ch>cw;

function resetRun(){
  Object.assign(S,{rushT:0,frz:0,lvT:0,slowT:0,kn:0,trips:0,t:0,clock:0,slow:1,melt:0,trip:0,shake:0,flash:[0,0,0,0],kills:0,coins:0,xp:0,need:5,pend:0,picks:0,shuffles:2+shed('shuffle'),jing:0,road:0,bt:0,spawn:1.2,script:0,phase:'road',depth:1,past:0,chain:0,chainT:0,rows:[],tally:{},frac:0,odd:null,deck:[],grow:1,twin:null,ovenT:0,ovens:0,camT:9,spared:false,egg:false,clean:0,sec:0,nextAct:6,lv:carLv(save.car),rig:rigOf(save.car),pw:0,pwT:0,send:0,sug:0,rush:0,crash:0,spook:0,second:false,tr:[],tr2:[],arm:null,hook:0,km:0,marks:[],markI:0,near:null,saidP:0,topP:0,dealt:{},by:'',mini:0,exit:null,pwr:0,power:0,raw:0,acts:null,oddT:8,ending:0,got:false,last:null,r:null,bye:null,thN:0,mv:0,mo:null,mvS:0,kr:0,saidT:-9,lift:null});circles=[];thumbs=[];
  fuse={};gone=new Set();over={};hostOf={};blooms=[];nums=[];wrecks=[];runes=[];tramps=[];paws=[];rolls=[];holes=[];cones=[];cams=[];items=[];falls=[];herd=[];
  foes=[];shots=[];hexes=[];goos=[];pies=[];shrooms=[];sheep=[];parts=[];pops=[];marks=[];fires=[];beams=[];bolts=[];waves=[];mates=[];coins=[];bombs=[];ghosts=[];mown=[];arch=null;boss=null;lastPie=null;cells.clear();
  spec=CARS[save.car]||CARS.ss;geo=spec.geo;S.trk=spec.trip;S.world=TRIPS[S.trk].w;up={};for(const k in WEAPONS)up[k]=0;for(const k in PARTS)up[k]=0;mods={grip:1,hp:0,top:1,spawn:1,goo:1,boost:1,size:spec.size,dmg:1,ram:(spec.ram||1)*(S.rig.b>0?1.3:1)*(S.rig.b>3?1.3:1),coin:1};
  const y=300;Object.assign(car,{x:wobX(y),y,vx:0,vy:0,a:-Math.PI/2,w:0,ga:-Math.PI/2,lift:1,inv:0,hitT:0,boost:0,charge:0,drifting:false,slip:0,shield:1,chomp:0,maw:0,ll:0,mow:0,dead:false,thr:0,cd:{},od:{},dg:{},spk:0,orb:0,orbs:[],wb:null,ufo:null,ammo:0,pump:0,beat:0,holdT:0,hs:0,tq:0});
  car.kt={};car.lt={};car.gs=car.gh=0;car.tents=[...Array(8)].map((_,i)=>({s:i%2?1:-1,bx:[geo.ax[0],geo.ax[0],geo.ax[1],geo.ax[1],2,2,geo.ax[0]*.5,geo.ax[0]*.5][i],x:car.x,y:car.y,ph:i*1.7,cd:0,slap:0,tx:0,ty:0}));
  cam.x=car.x;cam.y=car.y-60;cam.z=unit}
/* what is fitted, and what the next card can be */
const fitted=()=>Object.keys(WEAPONS).filter(k=>up[k]>0),kitted=()=>Object.keys(PARTS).filter(k=>up[k]>0);
const unlocked=k=>!WEAPONS[k].lock||save.open.includes(k);
const onSpot=m=>Object.keys(WEAPONS).find(k=>WEAPONS[k].m===m&&up[k]>0),ripe=k=>up[k]===3&&up[WEAPONS[k].k]>0;
function give(id,free,quiet){if(id[0]==='+'){const k=id.slice(1);over[k]=(over[k]||0)+1;S.picks+=.6;return true}const w=WEAPONS[id];if(up[id]>=(w?4:3)||w&&!up[id]&&(onSpot(w.m)||gone.has(id)))return false;up[id]++;const fin=up[id]===4;if(w){(car.lt=car.lt||{})[id]=S.vt;if(S.mode!=='title'&&!quiet&&S.phase!=='road'){const p=seat(id);formFx(p[0],p[1],fin?'#ffd84a':FC[id],fin?1:.45)}}if(!free)S.picks+=fin?1.5:1;
  if(fin&&!free&&!quiet){if(!save.found.includes(id)){save.found.push(id);store()}ev('final');ev('finals',fitted().filter(k=>up[k]>3).length)}
  if(id==='cage'){car.max+=25;car.hp+=25}if(id==='wing')car.shield=1;
  if(id==='pigeon'){if(fin){mates=mates.filter(m=>m.k);arch={x:car.x,y:car.y-60,vx:0,vy:0,z:0,t:0,cd:1,f:1}}else mates.push({x:car.x,y:car.y-40,vx:0,vy:0,cd:0,t:R()*9,f:1})}
  return true}
function offers(n=3+shed('card')){
  const out=[],fin=Object.keys(WEAPONS).filter(ripe),bag=[],full=kitted().length>=partSpots(),room={},open=k=>!up[k]&&!gone.has(k)&&unlocked(k)&&!onSpot(WEAPONS[k].m);if(fin.length)out.push(pick(fin));
  for(const k in WEAPONS)if(open(k))room[WEAPONS[k].m]=(room[WEAPONS[k].m]||0)+1;
  for(const k in WEAPONS){if(up[k]>=3)continue;if(up[k])bag.push([k,up[k]>1?4.4:3.4]);else if(open(k))bag.push([k,(S.picks<4?2.7:1.6)/room[WEAPONS[k].m]])}
  for(const k in PARTS){if(up[k]>=3||!up[k]&&full)continue;const w=fitted().filter(q=>WEAPONS[q].k===k&&up[q]<4);bag.push([k,up[k]?.7:w.some(q=>up[q]===3)?5:w.length?1.9:.45])}
  /* finished weapons can always be turned up a bit more */
  const done=k=>up[k]>3||up[k]===3&&(hot(k)>0||!bag.some(b=>b[0]===WEAPONS[k].k)&&!up[WEAPONS[k].k]);for(const k of fitted())if(done(k)&&!ripe(k))bag.push(['+'+k,S.picks>16?1.5:.55]);
  while(out.length<n&&bag.length){let t=0;for(const b of bag)t+=b[1];t*=R();let i=0;while(i<bag.length-1&&(t-=bag[i][1])>0)i++;const k=bag.splice(i,1)[0][0];
    if(PARTS[k]&&out.filter(q=>PARTS[q]).length>1&&bag.some(b=>WEAPONS[b[0]]))continue;out.push(k)}
  return out}
/* a sensible random build, for skipping ahead */
function autoPick(quiet){const o=offers();if(!o.length)return;give(o.find(ripe)||o.find(k=>PARTS[k]&&!up[k]&&fitted().some(w=>up[w]===3&&WEAPONS[w].k===k))||pick(o),false,quiet)}
function startRun(skip){
  delete save.news;resetRun();for(let i=0;i<(spec.lv||1)+shed('start');i++)give(spec.start,true);
  if(save.boost&&!skip){const k=pick(Object.keys(WEAPONS).filter(k=>unlocked(k)&&!onSpot(WEAPONS[k].m)));give(k,true);give(k,true);save.boost--}
  if(save.clone>1){const ok=d=>!d.spot||!onSpot(d.spot);if(!S.defect||!ok(S.defect))S.defect=pick(DEFECTS.filter(ok));S.defect.f();S.picks=0}else S.defect=null;
  const G=S.rig;mods.base=mods.size;mods.hp+=25*(save.ends&&save.ends.home||0)+10*shed('panels')+(has('nana')?30:0)+3*(S.lv-1)+(G.b>0?15:0)+(G.b>2?15:0);mods.top*=(1+.04*shed('tyres'))*(has('rego')?1.12:1)*(G.g>1?1.06:1);mods.grip*=(1+.08*shed('tyres'))*(G.b>2?1.1:1);mods.boost*=G.g>1?1.15:1;if(has('rego'))mods.spawn*=1.15;if(has('bumper'))ghosts.push({x:car.x,y:car.y+80,vx:0,vy:0,t:0,l:1e9,cd:.3,f:1,s:R()*6});
  S.bossK=save.slices.length>4?'pie':TRIPS[S.trk].boss;S.deckM=[];S.mods0={spawn:mods.spawn,goo:mods.goo,top:mods.top,coin:mods.coin};plantWrecks();topUp();
  car.max+=spec.hp-car.max+mods.hp+25*up.cage;car.hp=car.max;paintCar();
  if(skip){for(let i=0;i<10;i++)autoPick(true);const f=fusable();if(f.length>1)cook(f[0],f[1]);car.hp=car.max;S.melt=.6;S.phase='run';S.clock=BOSS_AT-3.5;S.script=99;S.ovens=99}
  else if(save.clone>1||save.seen){S.phase='run';S.flash=[.85,1,.5,.9];car.lift=1.8;S.landed=false}
  S.mode='play';Snd.play=true;Snd.boss=false}
const earn=v=>{S.frac+=v*(1+.1*shed('change'))*mods.coin*(1+.25*(save.thurs-1))*(1+.15*(save.ends&&save.ends.street||0));const n=Math.floor(S.frac+1e-6);S.frac-=n;S.coins+=n;save.coins+=n;if(n)ev('coin',n);if(every('bank',1500))store()};

/* ---------- Driving ---------- */
function drive(dt,auto){
  const c=car,sp0=hyp(c.vx,c.vy);let st=0,th=0,dr=false;
  if(auto){const ty=c.y-240,d=angd(Math.atan2(ty-c.y,wobX(ty)-c.x),c.a);st=clamp(d*2.2,-1,1);th=.72}
  else if(c.dead||S.phase==='beam'){th=0}
  else if(stick.on&&stick.m>.16){const d=angd(Math.atan2(stick.y,stick.x),c.a);st=clamp(d*2.5,-1,1);th=1;dr=!!in_.drift||Math.abs(d)>1.75&&sp0>300}
  else{st=in_.r-in_.l;th=in_.u-in_.d;dr=!!in_.drift}
  const fx=Math.cos(c.a),fy=Math.sin(c.a),off=roadD(c.x,c.y)>ROAD+6,tb=up.jet;
  let vf=c.vx*fx+c.vy*fy,vl=c.vy*fx-c.vx*fy;
  const top=spec.top*mods.top*(1+[0,.08,.15,.22,.26][tb])*(off?.9:1)*(S.rush>0?1.2:S.crash>0?.8:1)*(S.send>0?1.15:1)*(S.hook>0?.86:1)*(S.mo&&S.mo.k==='mower'?1.22:1),drag=c.boost>0?2.1:1.75;
  if(th>0)vf+=top*1.75*th*dt;else if(th<0)vf+=(vf>20?-1250:-520)*dt;
  if(c.boost>0){vf+=(900+tb*110)*dt;c.boost-=dt}
  vf*=Math.exp(-(S.phase==='beam'?3:drag)*dt);
  const grip=(dr?spec.slide:spec.grip)*mods.grip*(off?.72:1);vl*=Math.exp(-grip*dt);
  if(vf<-15&&th<0)st=-st;
  const tr=(dr?spec.spin:spec.turn)*clamp(sp0/150,.34,1);c.w+=(st*tr-c.w)*Math.min(1,(dr?7:11)*dt);
  c.vx=fx*vf-fy*vl;c.vy=fy*vf+fx*vl;c.a+=c.w*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.thr=th;c.slip=Math.abs(vl);
  /* hold a slide to charge a boost, let go to spend it */
  if(dr&&c.slip>80)c.charge=Math.min(2,c.charge+dt*clamp(c.slip/230,.5,1.5)*(1+.2*up.nitro));
  else if(!dr){if(c.charge>.38&&!c.dead){if(c.charge>.9&&has('ticket')&&!auto)spill(c.x-fx*60,c.y-fy*60,1);c.boost=(.3+c.charge*.55)*(1+[0,.3,.45,.6,.7][tb]+.22*up.nitro)*mods.boost;sfx.boost();if(!auto){perkBoost();bet('boost')}S.shake=Math.max(S.shake,3)}c.charge=0}
  c.drifting=dr&&c.slip>80;if(!auto&&!c.dead){const k=sp0*dt*.000045;save.km[save.car]=(save.km[save.car]||0)+k;if(S.phase==='run')S.km+=k;if(c.drifting){c.holdT+=dt;if(has('hula'))heal(1.8*dt);if(Math.floor(c.holdT)>c.hs){c.hs=Math.floor(c.holdT);ev('slide',c.hs)}}else c.holdT=c.hs=0}
  c.inv=Math.max(0,c.inv-dt);c.hitT=Math.max(0,c.hitT-dt);c.chomp=Math.max(0,c.chomp-dt*4);
  const target=S.phase==='beam'?1+S.bt*.42:1;c.lift+=(target-c.lift)*Math.min(1,5*dt);
  /* rubber and smoke */
  const skid=c.slip>105&&c.lift<1.1;
  for(const s of[-1,1]){const wx=c.x+geo.ax[1]*fx-s*(geo.sy-2)*fy,wy=c.y+geo.ax[1]*fy+s*(geo.sy-2)*fx,k=s<0?'ma':'mb';if(skid){if(c[k]&&hyp(wx-c[k][0],wy-c[k][1])<60)marks.push([c[k][0],c[k][1],wx,wy,S.t]);c[k]=[wx,wy];
      if(R()<dt*(26+c.slip*.05)){const hue=S.melt>.22;parts.push({k:'puff',x:wx+rnd(-6,6),y:wy+rnd(-6,6),vx:c.vx*.18+rnd(-26,26),vy:c.vy*.18+rnd(-26,26),r:rnd(9,16),l:.62,m:.62,c:hue?rain(S.t*230+rnd(0,70)):pick(['#c9cbd6','#e6e4ea','#a9adbd'])})}}else c[k]=null}
  if(marks.length>420)marks.splice(0,marks.length-420);
  if(c.boost>0&&R()<dt*46)parts.push({k:'spark',x:c.x+geo.tail*fx+rnd(-9,9)*fy,y:c.y+geo.tail*fy+rnd(-9,9)*fx,vx:-fx*rnd(120,380)+c.vx*.3,vy:-fy*rnd(120,380)+c.vy*.3,l:.3,m:.3,c:pick(['#ffd84a','#ff7a2a','#fff1d0'])});
  stepTents(dt)}
const local=(x,y)=>{const f=Math.cos(car.a),s=Math.sin(car.a),z=mods.size||1;return[car.x+(x*f-y*s)*z,car.y+(x*s+y*f)*z]};
/* nearest point of the car's body, treated as a fat line */
function carGap(x,y){const f=Math.cos(car.a),s=Math.sin(car.a),h=geo.h*mods.size,t=clamp((x-car.x)*f+(y-car.y)*s,-h,h),px=car.x+f*t,py=car.y+s*t,dx=x-px,dy=y-py,d=hyp(dx,dy)||.01;return{d:d-geo.r*mods.size,nx:dx/d,ny:dy/d,front:t>h*.6}}

/* ---------- Getting hurt ---------- */
function hurtCar(d,by){const c=car;if(S.mode!=='play'||c.dead||c.inv>0||S.phase!=='run'&&S.phase!=='boss')return false;
  if(S.rig.b>3&&!(c.spk>0)){c.spk=12;c.inv=.5;sfx.clang();ring(c.x,c.y,'#fff3b0',96);return false}
  if(up.horns&&c.boost>0)return false;if(rideDodge())return false;
  if(up.wing&&c.shield>=1){c.shield=0;c.inv=.6;sfx.bonk();ring(c.x,c.y,'#ffd84a',90);for(let i=0;i<9;i++)parts.push({k:'bit',x:c.x,y:c.y,vx:rnd(-260,260),vy:rnd(-260,260),r:5,l:.6,m:.6,c:'#ffe58a'});return false}
  d*=1.18**(S.depth-1)*(S.phase==='boss'?1.3:1)*(S.rig.b>1?.88:1)*(1+.12*(save.thurs-1));/* a tougher car gets hit a bit harder, but never for more than a quarter of what it has */d=Math.min(d*Math.max(1,c.max/110)**.45,c.max*.25);if(by)S.by=by;perkHurt();rideHurt();c.hp-=d;if(c.hp>0&&c.hp<c.max*.1&&rideReap()){c.hp=0;S.by=RIDERS.tall.by;pop('Time',c.x,c.y-60,'#9fd8e8',40)}c.inv=.75;c.hitT=.16;S.clean=0;S.shake=Math.max(S.shake,5+d*.35);sfx.hurt();try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}
  if(c.hp<=0&&shed('spare')&&!S.spared){S.spared=true;c.hp=c.max*.5;c.inv=2.6;blast(c.x,c.y,230,160,'other');wave(c.x,c.y,40);S.flash=[.7,1,.4,.8];sfx.trip();banner('Spare clone','Straight back in');return true}
  if(c.hp<=0&&notToday())return true;
  if(c.hp<=0){c.hp=0;c.dead=true;S.mode='dying';S.slow=.3;S.dieT=1.7;Snd.play=false;sfx.dead();burst(c.x,c.y,1.8);pop('Oh no',c.x,c.y-40,'#fff1d0',34)}
  return true}
const heal=n=>{car.hp=Math.min(car.max,car.hp+n)};
const alive=()=>boss?foes.concat(bossParts()):foes;
function nearest(range,x=car.x,y=car.y,skip){let b=null,bd=range;for(const e of alive()){if(e.k==='llama'||e.dead||e.hide||skip&&skip.has(e))continue;const d=hyp(e.x-x,e.y-y)-e.r*.6;if(d<bd){bd=d;b=e}}return b}
const crit=()=>[0,1/12,1/6,1/4][up.lucky]+(has('dice')?.1:0);
function hit(e,d,src){if(e.dead||e.k==='llama'||e.hide)return;let lucky=0;if(src!=='other'){d*=power()*heat(src)*(inPay?payK:1);const q=crit();if(q&&d>2&&R()<q){d*=3;lucky=1;parts.push({k:'ring',x:e.x,y:e.y,vx:0,vy:0,r:26,l:.2,m:.2,c:'#ffe14a'})}}
  if(e.boss)d=hitBoss(e,d,src)||0;else{if(e.soft>S.t)d*=1.5;e.hp-=d;if(S.r&&e.hp>0&&!e.mini){const q=rideReap();if(q&&e.hp<e.max*q){e.hp=0;if(every('reap',70))parts.push({k:'ring',x:e.x,y:e.y,vx:0,vy:0,r:e.r*1.5,l:.24,m:.24,c:'#9fd8e8'})}}if(!(e.fl>S.t)){e.hit=.09;e.fl=S.t+(e.mini?.36:.15)}sfx.hit()}
  if(src!=='other'){const h=hostOf[src]||src;S.dealt[h]=(S.dealt[h]||0)+(e.boss?d:Math.max(0,Math.min(d,e.hp+d)));e.dn=(e.dn||0)+d;if(lucky)e.dl=1;if(fuse[h])e.dh=h;if(!(e.dt>S.t)||e.hp<=0){e.dt=S.t+.17;tally(e)}}
  if(!e.boss&&e.hp<=0){if(e.k==='possum'&&!e.pd&&src!=='ram')playDead(e);else kill(e,src)}
  if(!inPay&&fuse[src])infuse(fuse[src],src,e)}
function kill(e,src){e.dead=true;S.kills++;S.kn=(S.kn||0)+1;sfx.splat();ev('kill');if(e.k==='pigeon')ev('pigeon');streak();rideKill(e);moveKill();perkKill(e);if(FELL[e.k])FELL[e.k](e,src);
  const cash=e.k==='gold'?12:R()<(e.wool?.3:.1)?1:0;if(e.k==='gold'){ev('gold');dropIn('bin',e.x,e.y,90)}for(let i=0;i<cash;i++)coins.push({x:e.x+rnd(-20,20),y:e.y+rnd(-20,20),vx:rnd(-220,220),vy:rnd(-220,220),v:1,t:R()*6});
  if(up.horns>3&&car.boost>0)car.boost=Math.min(2.4,car.boost+.08);
 const n=Math.round(Math.max(1,Math.round(e.goo*mods.goo*(odd('dance')?2:1)+R()*.35))*(S.mo?.4+R()*.45:1));for(let i=0;i<n;i++)goos.push({x:e.x+rnd(-14,14),y:e.y+rnd(-14,14),vx:rnd(-90,90),vy:rnd(-90,90),t:R()*6,v:GOOV});
  if(e.k==='gold'||R()<(car.hp<car.max*.45?.06:.018)*pieOdds())pies.push({x:e.x,y:e.y,t:0});
  const cs=e.wool?['#fff','#fdf8ec','#c9c3b6']:e.k==='gummy'?GUM[e.v]:BITS[e.k]?BITS[e.k]:e.k==='pigeon'?['#8790a5','#c4cbd8','#4b5166']:e.k==='lob'?['#a565ea','#6a35a8','#5a6178']:e.k==='gold'?['#f5b52b','#c93a7a','#fff']:['#e0312f','#94142a','#ff8a4a'];
  for(let i=0;i<(e.k==='gold'?26:8);i++)parts.push({k:'bit',x:e.x,y:e.y,vx:rnd(-230,230)+e.vx*.3,vy:rnd(-230,230)+e.vy*.3,r:rnd(3,8),l:.55,m:.55,c:pick(cs)});
  parts.push({k:'puff',x:e.x,y:e.y,vx:0,vy:0,r:e.r*.9,l:.34,m:.34,c:cs[0]});
  if(e.k==='gold'){sfx.boom();wave(e.x,e.y,26);S.shake=9;freeze(.08);pop('Fired!',e.x,e.y-30,'#ffd84a',34)}else if(src==='ram'&&R()<.4&&!e.mini)pop(e.k==='pigeon'?pick(['Plucked','Clipped']):pick(['Mowed','Splat','Trimmed','Mulched']),e.x,e.y-22,'#fff1d0',22)}
/* line attacks */
function along(x,y,a,len,w,fn){const f=Math.cos(a),s=Math.sin(a);for(const e of alive()){if(e.dead||e.hide)continue;const dx=e.x-x,dy=e.y-y,t=dx*f+dy*s;if(t>-10&&t<len+e.r&&Math.abs(dy*f-dx*s)<w+e.r*.8)fn(e)}}

/* ---------- Enemies ---------- */
const KIND={mower:{hp:18,r:24,dmg:9,goo:1},lob:{hp:26,r:24,dmg:9,goo:2},gold:{hp:330,r:38,dmg:17,goo:14},pigeon:{hp:28,r:21,dmg:12,goo:2},llama:{hp:1,r:32,dmg:0,goo:0}};
/* fewer of them than there used to be, so each one takes more stopping and leaves more goo */
const GOOV=2.4;
/* how strong a car usually is by now, and how this one compares */
const usual=()=>S.depth<2?100+580*(S.clock/60)**2.75:8000*1.75**Math.min(3,S.depth-2)*1.25**Math.max(0,S.depth-5)*(1+S.clock/95);
const pace=(p,a,b)=>{const q=(S.raw||usual())/usual();return clamp(q**(q>1?p*1.8:p),a,b)};
/* how tough things are by now. The first leg is gentle. After that it climbs faster than your weapons do */
const tough=()=>(S.depth<2?1+1.6*(S.clock/60)**2.18:18*2.6**(S.depth-2)*(1+S.clock/100))*pace(.45,.6,5)*(1+.45*(save.thurs-1));
/* bosses are sized to the car that turns up */
const bossM=()=>1.98*clamp((carPower()/3000)**.75,.6,400)*1.2**(S.depth-1)*(1+.4*(save.thurs-1));
/* how many can be after you at once */
const busy=()=>(S.depth<2?5+S.clock*.085:Math.min(30,17+S.depth*2+S.clock*.03))*mods.spawn;
function addFoe(k,x,y){const b=KIND[k],e={k,x,y,vx:0,vy:0,a:Math.atan2(car.y-y,car.x-x),t:R()*9,s:R()*9,cool:0,hit:0,hc:0,st:0,tm:0,cd:rnd(1.2,2.6),f:1,...b,sp:k==='gold'?235:rnd(205,275),turn:k==='gold'?1.7:rnd(1.9,2.8)};e.hp*=tough()*(MINI[k]?.8:1)*(S.exit&&S.exit.hp||1);e.dmg*=S.depth<2?.9+S.clock/320:1.85*1.16**(S.depth-2);e.sp*=S.depth<2?1+S.clock/900:Math.min(1.4,1.17+.05*(S.depth-2));e.max=e.hp;if(odd('sheep')&&(k==='mower'||k==='lob'))e.wool=1;if(BORN[k])BORN[k](e);foes.push(e);return e}
function edge(spread=2){const sp=hyp(car.vx,car.vy),a=sp>120&&R()<.82?Math.atan2(car.vy,car.vx)+rnd(-spread,spread):R()*TAU,x=Math.cos(a),y=Math.sin(a),k=Math.min((vw()/2+70)/Math.max(.01,Math.abs(x)),(vh()/2+70)/Math.max(.01,Math.abs(y)));return[cam.x+x*k,cam.y+y*k,a]}
const gang=n=>squad('mower',Math.round(n*.65),'wedge');
function llamaIn(){const v=tall()?[.3,.32]:[.32,.3],a=pick([[1,1],[1,-1],[-1,1],[-1,-1]]),x=cam.x+a[0]*vw()*v[0]+car.vx*.8,y=cam.y+a[1]*vh()*v[1]+car.vy*.8,e=addFoe('llama',x,y);e.cd=1.5;e.shots=5;parts.push({k:'puff',x,y,vx:0,vy:0,r:44,l:.5,m:.5,c:'#fff1d0'});sfx.trip()}
const pack=(k,n)=>squad(k,Math.max(2,Math.round(n*.65)),'pincer');
/* past the first pie nobody has a plan any more */
const DEEP=[()=>{gang(10);gang(8)},()=>{pack('pigeon',5);gang(8)},()=>{pack('lob',6);gang(8)},llamaIn,()=>dropIn('bin'),()=>dropIn('bin'),()=>coneRun(),()=>weird(),()=>weird(),()=>addFoe('gold',...edge()),()=>elfRing(),()=>elfRing(8),()=>pack('wheel',4),()=>addFoe('mimic',...ahead(430,.8))];
const bossAt=()=>S.exit&&S.exit.at||(S.depth>1?110:BOSS_AT);
function director(dt){
  S.clock+=dt;if(S.depth<2){const A=S.acts||(S.acts=acts());while(S.script<A.length&&S.clock>=A[S.script][0])A[S.script++][1]()}else if((S.nextAct-=dt)<0&&S.clock<bossAt()-6){S.nextAct=rnd(9,14);pick(DEEP)()}
  if(S.depth>1&&S.mini<(S.exit&&S.exit.minis||1)&&S.clock>38+S.mini*34){S.mini++;miniIn()}
  if(S.exit&&(S.exit.works||S.exit.odd)&&S.clock<bossAt()-8&&(S.oddT-=dt)<0){if(S.exit.odd){S.oddT=20;weird()}else{S.oddT=11;S.wk=!S.wk;S.wk?coneRun():dropIn('bin')}}
  stepKm(dt);
  /* somebody at the side of the road, twice a leg at most */
  if(!thumbs.length&&S.thN<2&&S.clock>(S.depth>1?[9,62]:[18,86])[S.thN]&&S.clock<bossAt()-26&&!items.some(q=>q.k==='oven')){S.thN++;if(S.thN<2||!S.r||R()<.6)hitch()}
  if(S.clock>=bossAt()){callBoss();return}
  if((S.sec+=dt)>=1){S.sec-=1;ev('clean',++S.clean);
    /* the microwave turns up once there are two things worth putting in it */
    if(S.t>S.ovenT&&S.clock>12&&S.clock<bossAt()-7&&S.ovens<(S.depth>1?2:3)&&fusable().length>1&&!items.some(q=>q.k==='oven')){S.ovens++;dropIn('oven');say(S.ovens<2?'Something warm is falling out of the sky.':'Ding.')}
    if(has('egg')&&!S.egg&&S.clock>70){S.egg=true;const o=[...fitted(),...kitted()].filter(k=>up[k]<3);if(o.length){const k=pick(o);give(k);pop('Crack',car.x,car.y-50,'#fff1d0',36);say('The egg hatched. '+(WEAPONS[k]?wName(k):PARTS[k].n)+' went up a level.');sfx.level()}}
    const l=carLv(save.car);if(l>S.lv){S.lv=l;ev('level',l);car.max+=3;car.hp+=3;banner(spec.n+', level '+l,'There\u2019s a new spanner waiting in the garage');sfx.level()}}
  /* squads, with a breather between pushes */
  S.spawn-=dt;if(foes.length<3&&S.spawn>.35&&S.clock>8)S.spawn=.35;if(S.spawn<=0){const t=S.clock+(S.depth>1?99:0),n=foes.length,B=busy(),u=clamp(t/150,0,1),w=1+.4*Math.sin(S.clock*.31);/* nobody has laid a finger on you for a while: they come from two sides at once. Nearly dead: they ease off */
    if(S.clean>(S.depth<2?12:9)&&S.t>S.rushT&&S.clock>26&&n<B*1.25){S.rushT=S.t+(S.clean>24?7:9);squad(pick(['pigeon','lob','mower']),0,'pincer',t);squad(null,0,'wall',t);if(S.clean>24)squad(null,0,'wedge',t);S.spawn=2.4}
    else if(n<B){squad(null,0,null,t);S.spawn=lerp(3.4,2.3,u)/w/mods.spawn*rnd(.8,1.2)*(n<B*.4?.55:1)*(car.hp<car.max*.3?1.5:1)}else S.spawn=.4}}
function stepFoes(dt){
  const van=save.car==='van'&&S.mode!=='title',cr=van?chill():0,cs=rig().w>1?.38:.52,keen=(S.jing>0?1.45:1)*(save.car==='mower'?1.1:1)*(S.exit&&S.exit.v||1);
  for(const e of foes){e.t+=dt;e.cool-=dt;e.hit-=dt;if(e.dead)continue;const dx=car.x-e.x,dy=car.y-e.y,d=hyp(dx,dy)||1,near0=e.cold=van&&d<cr&&e.k!=='llama'?cs:1,cold=near0*(d<185&&has('pine')?.72:1)*(e.k!=='llama'&&(e.daze>S.t||S.odd&&S.odd.k==='dance')?.05:1);
    if(e.air>0){airborne(e,dt);continue}if(e.th>S.t){flung(e,dt);continue}
    if(e.k==='llama'){stepLlama(e,dt,dx,dy,d);continue}
    if(AI[e.k]){if(AI[e.k](e,dt,dx,dy,d,cold,keen))continue}
    else if(e.k==='pigeon'){
      if(e.st===0){const a=e.t*.9+e.s,tx=car.x+Math.cos(a)*215,ty=car.y+Math.sin(a)*215,q=Math.atan2(ty-e.y,tx-e.x),v=Math.min(360,hyp(tx-e.x,ty-e.y)*3)*cold;e.vx+=(Math.cos(q)*v-e.vx)*4*dt;e.vy+=(Math.sin(q)*v-e.vy)*4*dt;e.cd-=dt;if(e.cd<0&&d<340){e.st=1;e.tm=.48;sfx.coo()}}
      else if(e.st===1){e.vx*=1-5*dt;e.vy*=1-5*dt;e.tm-=dt;if(e.tm<=0){e.st=2;e.tm=.46;const a=Math.atan2(dy+car.vy*.2,dx+car.vx*.2);e.vx=Math.cos(a)*760;e.vy=Math.sin(a)*760}}
      else{e.tm-=dt;if(e.tm<=0){e.st=0;e.cd=rnd(1.8,3.2)}}}
    else{const mt=e.mt>S.t&&!e.wool,far=e.k==='lob'&&d<250&&!mt?1.5*(e.s>4.5?1:-1):0,want=(e.wool?Math.atan2(-dy,-dx):Math.atan2(dy,dx))+far+(mt?0:Math.sin(e.t*1.7+e.s)*.38);e.a+=clamp(angd(want,e.a),-e.turn*dt*(mt?.3:1),e.turn*dt*(mt?.3:1));const v=(mt?370:e.sp*(e.wool?.55:d>520?1.55:1))*cold*keen;e.vx+=(Math.cos(e.a)*v-e.vx)*3.2*dt;e.vy+=(Math.sin(e.a)*v-e.vy)*3.2*dt;
      if(e.k==='lob'&&!e.wool&&!odd('dance')){e.cd-=dt;if(e.cd<0&&d<460){e.cd=rnd(2,3.1);const a=Math.atan2(dy+car.vy*.4,dx+car.vx*.4)+rnd(-.1,.1);hexes.push({k:'ball',x:e.x,y:e.y-14,vx:Math.cos(a)*290,vy:Math.sin(a)*290,a,l:2.6,d:8*(e.dmg/9),r:10,own:e,by:'a purple one'});hiss(.14,.08,'lowpass',900,240)}}}
    e.x+=e.vx*dt;e.y+=e.vy*dt;if(Math.abs(e.vx)>14)e.f=e.vx<0?-1:1;
    /* shake one off and it comes at you again from the front */
    if(d>Math.max(760,hyp(vw(),vh())*.5+300)&&!e.mini&&!e.g){const p=edge(1.2);e.x=p[0];e.y=p[1];e.a=Math.atan2(car.y-e.y,car.x-e.x);e.mt=S.t+1.6;e.vx=Math.cos(e.a)*200;e.vy=Math.sin(e.a)*200}
    contact(e,dt)}
  /* keep them from stacking up */
  for(let i=0;i<foes.length;i++){const a=foes[i];if(a.k==='llama'||a.hide)continue;for(let j=i+1;j<foes.length;j++){const b=foes[j];if(b.k==='llama'||b.hide)continue;const x=b.x-a.x,y=b.y-a.y,m=(a.r+b.r)*.86;if(x<m&&x>-m&&y<m&&y>-m){const d=hyp(x,y)||1;if(d<m){const p=(m-d)*.5/d;a.x-=x*p;a.y-=y*p;b.x+=x*p;b.y+=y*p}}}}
  foes=foes.filter(e=>!e.dead)}
function contact(e){const c=car;if(c.dead||S.phase==='beam'||c.lift>1.4)return;const q=carGap(e.x,e.y);if(q.d>e.r)return;
  if(e.hide){if(e.st===9){if(hyp(c.vx,c.vy)>70){e.hide=0;kill(e,'ram');spill(e.x,e.y,1);pop(pick(['Nice try','Really dead','Gotcha']),e.x,e.y-26,'#fff1d0',22)}}return}
  if(S.spook>0){if(!(e.rc>S.t)){e.rc=S.t+.3;hit(e,190,'perk')}return}
  if(S.grow>1.3||e.wool){if(e.rc>S.t)return;e.rc=S.t+.2;hit(e,e.k==='gold'?150:900,'ram');if(!e.dead){e.vx+=q.nx*500;e.vy+=q.ny*500}else if(S.grow>1.3)S.shake=Math.max(S.shake,3);return}
  const into=c.vx*q.nx+c.vy*q.ny,boost=c.boost>0;
  if((into>165||boost&&into>60)&&!((e.k==='pigeon'||e.k==='wheel'||e.k==='mantis')&&e.st===2&&into<330)){
    if(e.rc>S.t)return;e.rc=S.t+.22;const bite=up.teeth&&q.front;let d=(9+into*.075)*mods.ram+(bite?nm('teeth','d'):0);if(bite){c.chomp=1;parts.push({k:'bit',x:e.x,y:e.y,vx:rnd(-90,90),vy:rnd(-90,90),r:6,l:.4,m:.4,c:'#fff1d0'})}
    hit(e,d,bite?'teeth':'ram');if(e.dead&&bite)heal([0,1,1.6,2.2,2.2][up.teeth]);
    if(boost&&up.horns)blast(e.x,e.y,nm('horns','a')*reach()*wide('horns'),nm('horns','d'),'horns',e);
    e.vx+=q.nx*into*.95;e.vy+=q.ny*into*.95;S.shake=Math.max(S.shake,e.dead?3.5:6);if(!e.dead){const h=(S.rig.b>2&&!e.mini?.1:.35)/(spec.ram||1);c.vx-=q.nx*into*h;c.vy-=q.ny*into*h;sfx.bonk()}
    for(let i=0;i<5;i++)parts.push({k:'spark',x:e.x-q.nx*e.r,y:e.y-q.ny*e.r,vx:rnd(-300,300),vy:rnd(-300,300),l:.22,m:.22,c:'#ffd84a'})}
  else if(e.cool<=0&&!odd('dance')&&!(up.vac&&q.front&&e.k!=='gold')){e.cool=.75;const punch=e.k==='pigeon'&&e.st===2;if(S.rig.b>3)hit(e,64,'perk');if(hurtCar(e.dmg,KIND[e.k].n)&&punch){pop('Bonk',e.x,e.y-24,'#7fd0ff',28);sfx.bonk()}if(punch){c.vx-=q.nx*330;c.vy-=q.ny*330;c.w+=rnd(-4,4);e.st=0;e.cd=rnd(2,3.4)}if(!e.mini){e.vx=q.nx*260;e.vy=q.ny*260}}
  e.x+=q.nx*Math.max(0,e.r-q.d)*.6;e.y+=q.ny*Math.max(0,e.r-q.d)*.6}
function stepLlama(e,dt,dx,dy,d){
  const q=carGap(e.x,e.y);if(q.d<e.r&&car.lift<1.4){const v=car.vx*q.nx+car.vy*q.ny;if(v>0){car.vx-=q.nx*v*1.5;car.vy-=q.ny*v*1.5;if(v>150){sfx.bonk();S.shake=Math.max(S.shake,6);pop(pick(['No.','He did not notice','...']),e.x,e.y-52,'#fff1d0',22)}}car.x-=q.nx*(e.r-q.d);car.y-=q.ny*(e.r-q.d)}
  e.f=dx<0?-1:1;const ox=e.x+e.f*21,oy=e.y-46;e.cd-=dt;
  if(e.st===0){if(e.cd<=0){if(e.shots--<=0){e.dead=true;parts.push({k:'puff',x:e.x,y:e.y,vx:0,vy:0,r:46,l:.5,m:.5,c:'#fff1d0'});return}e.st=1;e.tm=1.05;e.aa=Math.atan2(car.y-oy,car.x-ox);sfx.aim()}}
  else if(e.st===1){e.tm-=dt;if(e.tm>.36)e.aa+=angd(Math.atan2(car.y-oy,car.x-ox),e.aa)*Math.min(1,7*dt);if(e.tm<=0){e.st=2;e.tm=.5;beams.push({k:'llama',x:ox,y:oy,a:e.aa,len:1500,w:9,l:.5,m:.5});sfx.laser()}}
  else{e.tm-=dt;if(e.tm<=0){e.st=0;e.cd=1.5}}}

/* ---------- Custody Battle ---------- */
function callBoss(){S.phase='boss';S.mo=null;for(const e of foes){e.dead=true;parts.push({k:'puff',x:e.x,y:e.y,vx:0,vy:0,r:e.r,l:.5,m:.5,c:'#fff1d0'})}foes=[];hexes=[];beams=[];runes=[];circles=[];endWeird();S.twin=null;cones=[];cams=[];falls=[];herd=[];paws=[];holes=[];items=items.filter(q=>q.k!=='oven'&&hyp(q.x-car.x,q.y-car.y)<640);ev('boss');save.boss=true;stick.on=false;S.mode='bossCard';Snd.play=false;bossCard(S.bossK);sfx.choir();sfx.growl();show('bossCard')}
function beginBoss(){hideAll();S.mode='play';Snd.play=true;Snd.boss=true;rideBoss();if(S.bossK!=='duel')return({dragon:dragonIn,possum:possumIn,fossil:fossilIn,ego:egoIn,pie:pieIn})[S.bossK]();const m=bossM(),v=tall(),d=Math.min(440,(v?vh():vw())*.36),o=v?[0,-d]:[-d,0],mk=(k,n,s)=>({boss:1,k,n,x:car.x+o[0]*s*1.5,y:car.y+o[1]*s*1.5,vx:0,vy:0,hp:1900*m,max:1900*m,r:78,cd:s>0?2.4:4.2,st:'idle',tm:0,t:R()*9,aa:0,stun:0,hit:0,hc:0,f:1,open:0});
  boss={kind:'duel',m,x:car.x,y:car.y,r:790,t:0,d,ang:mk('ang','Angel',1),dem:mk('dem','Demon',-1),sole:null,pie:14,add:9};heal(35);say('Your weapons only tickle them. Get them to hit each other.',6)}
function hitBoss(b,d,src){if(b.dead)return 0;if(boss.soak)d=boss.soak(b,d,src);else if(src!=='other')d*=b.k==='seg'?.32:b.k==='head'?(boss.segs.every(s=>s.dead)?.34:.06):b.stun>0?.55:boss.sole?.3:.075;b.hp-=d;if(!(b.fl>S.t)){b.hit=.09;b.fl=S.t+.42}if(src!=='jet')sfx.hit();if(b.hp<=0)downBoss(b);return d}
function clash(b,x,y){hitBoss(b,300*boss.m,'other');if(b.dead)return;b.stun=2.1;b.st='idle';b.cd=2.2;pop(pick(RULINGS),x,y-60,'#ffd84a',46);sfx.bonk();sfx.boom();wave(x,y,34);S.shake=13;freeze(.08);for(let i=0;i<16;i++)parts.push({k:'spark',x,y,vx:rnd(-600,600),vy:rnd(-600,600),l:.4,m:.4,c:pick(['#ffd84a','#fff','#ff7a2a'])})}
function pieTime(){S.phase='pie';Snd.boss=false;hexes=[];beams=[];const a=Math.atan2(car.vy,car.vx)||0,r=Math.min(vw(),vh())*.36;lastPie={x:car.x+Math.cos(a)*r,y:car.y+Math.sin(a)*r,z:900,t:0};banner('Is that a pie?','')}
function downBoss(b){if(boss.down){b.hp=0;return boss.down(b)}if(b.k==='seg')return downSeg(b);b.dead=true;b.hp=0;for(let i=0;i<5;i++)burst(b.x+rnd(-60,60),b.y+rnd(-60,60),1.7);wave(b.x,b.y,50);S.shake=18;freeze(.16);S.slow=.35;S.slowT=.9;const o=b===boss.ang?boss.dem:boss.ang;hexes=hexes.filter(h=>h.own!==b);beams=beams.filter(q=>q.own!==b);
  for(let i=0;i<15;i++)coins.push({x:b.x,y:b.y,vx:rnd(-420,420),vy:rnd(-420,420),v:1,t:R()*6});
  if(boss.kind==='dragon'){for(const s of boss.segs)if(!s.dead)downSeg(s);ev('dragon');pieTime();return}
  if(!o.dead){boss.sole=o;o.stun=0;banner(o.n+' wins sole custody','Your weapons work properly now')}
  else pieTime()}
function stepBoss(dt){const B=boss,{ang,dem}=B;B.t+=dt;if(S.phase!=='boss')return;
  /* the ring */
  let dx=car.x-B.x,dy=car.y-B.y,d=hyp(dx,dy);if(d>B.r-22){const nx=dx/d,ny=dy/d,v=car.vx*nx+car.vy*ny;car.x=B.x+nx*(B.r-22);car.y=B.y+ny*(B.r-22);if(v>0){car.vx-=nx*v*1.6;car.vy-=ny*v*1.6;if(v>160){sfx.bonk();S.shake=Math.max(S.shake,5)}}}
  if(B.step)return B.step(dt);if(B.kind==='dragon')return stepDragon(dt);
  /* a little help between rounds */
  B.pie-=dt;if(B.pie<0){B.pie=17;if(car.hp<car.max*.7){const a=R()*TAU;pies.push({x:B.x+Math.cos(a)*rnd(100,500),y:B.y+Math.sin(a)*rnd(100,500),t:0})}}
  B.add-=dt;if(B.add<0){B.add=B.sole?8:11;for(let i=0;i<3&&foes.length<7;i++)addFoe('mower',...edge())}
  const side=tall()?-Math.PI/2:Math.PI;
  for(const b of[ang,dem]){if(b.dead)continue;b.t+=dt;b.hit-=dt;b.open=Math.max(0,b.open-dt);const other=b===ang?dem:ang,rage=B.sole===b;
    if(b.stun>0){b.stun-=dt;b.vx*=1-3*dt;b.vy*=1-3*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;continue}
    const ca=Math.atan2(car.y-b.y,car.x-b.x),cdist=hyp(car.x-b.x,car.y-b.y);
    if(b.st!=='dash'){const q=side+(b===dem?Math.PI:0)+Math.sin(B.t*(b===ang?.43:.51)+(b===dem?2:0))*.75;let tx=car.x+Math.cos(q)*B.d,ty=car.y+Math.sin(q)*B.d;const ex=tx-B.x,ey=ty-B.y,ed=hyp(ex,ey),lim=B.r-90;if(ed>lim){tx=B.x+ex/ed*lim;ty=B.y+ey/ed*lim}
      const slow=b.st==='idle'||b.st==='spit'?1:.25,mv=250*slow,sx=clamp((tx-b.x)*1.7,-mv,mv),sy=clamp((ty-b.y)*1.7,-mv,mv);b.vx+=(sx-b.vx)*2.6*dt;b.vy+=(sy-b.vy)*2.6*dt;
      const od=hyp(other.x-b.x,other.y-b.y);if(!other.dead&&od<230){b.vx-=(other.x-b.x)/od*300*dt;b.vy-=(other.y-b.y)/od*300*dt}}
    b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.st==='idle'){b.cd-=dt}
    if(b===ang){
      if(b.st==='idle'&&b.cd<=0){if(b.lastB&&R()<.45){b.st='cast';b.tm=.45;b.lastB=false}else{b.st='aim';b.tm=rage?.8:1.1;b.aa=ca;b.lastB=true;sfx.aim()}}
      else if(b.st==='aim'){b.tm-=dt;if(b.tm>.4)b.aa+=angd(ca,b.aa)*Math.min(1,6*dt);if(b.tm<=0){b.st='fire';b.tm=.62;beams.push({k:'holy',x:b.x,y:b.y,a:b.aa,len:1900,w:28,l:.62,m:.62,own:b});sfx.choir();S.shake=Math.max(S.shake,7)}}
      else if(b.st==='fire'){b.tm-=dt;if(b.tm<=0){b.st='idle';b.cd=rage?1.1:rnd(2.2,3)}}
      else if(b.st==='cast'){b.tm-=dt;if(b.tm<=0){const n=rage?18:13,o=R();for(let i=0;i<n;i++){const a=(i+o)/n*TAU;hexes.push({k:'feather',x:b.x+Math.cos(a)*60,y:b.y+Math.sin(a)*60,vx:Math.cos(a)*225,vy:Math.sin(a)*225,a,l:4.5,d:9,r:9,own:b,by:'an angel'})}b.st='idle';b.cd=rage?1.2:rnd(2,2.8)}}}
    else{
      if(b.st==='idle'&&b.cd<=0){if(b.lastC&&R()<.45){b.st='spit';b.tm=0;b.n=rage?5:3;b.lastC=false}else{b.st='aim';b.tm=rage?.68:.95;b.aa=ca;b.lastC=true;sfx.growl()}}
      else if(b.st==='aim'){b.tm-=dt;b.open=.2;if(b.tm>.32)b.aa+=angd(Math.atan2(car.y+car.vy*.12-b.y,car.x+car.vx*.12-b.x),b.aa)*Math.min(1,7*dt);if(b.tm<=0){b.st='dash';b.tm=.86;b.vx=Math.cos(b.aa)*1180;b.vy=Math.sin(b.aa)*1180;sfx.rev();S.shake=Math.max(S.shake,6)}}
      else if(b.st==='dash'){b.tm-=dt;b.open=.2;if(R()<.7)parts.push({k:'puff',x:b.x+rnd(-40,40),y:b.y+rnd(-40,40),vx:0,vy:0,r:rnd(14,26),l:.4,m:.4,c:pick(['#ff7a2a','#ffd84a','#e0312f'])});
        if(!ang.dead&&hyp(ang.x-b.x,ang.y-b.y)<ang.r+b.r-34){clash(ang,(ang.x+b.x)/2,(ang.y+b.y)/2);ang.vx=b.vx*.35;ang.vy=b.vy*.35;b.vx*=-.22;b.vy*=-.22;b.st='rest';b.tm=.9}
        else if(b.tm<=0||hyp(b.x-B.x,b.y-B.y)>B.r+10&&(b.x-B.x)*b.vx+(b.y-B.y)*b.vy>0){b.st='rest';b.tm=rage?.4:.75}}
      else if(b.st==='rest'){b.vx*=1-5*dt;b.vy*=1-5*dt;b.tm-=dt;if(b.tm<=0){b.st='idle';b.cd=rage?1:rnd(2,2.9)}}
      else if(b.st==='spit'){b.tm-=dt;b.open=.2;if(b.tm<=0){b.tm=.26;for(let i=-1.5;i<=1.5;i++){const a=ca+i*.24;hexes.push({k:'ball',x:b.x+Math.cos(a)*50,y:b.y-20+Math.sin(a)*50,vx:Math.cos(a)*345,vy:Math.sin(a)*345,a,l:3.2,d:9,r:11,own:b,by:'a demon with horns'})}sfx.gun();hiss(.2,.12,'lowpass',900,200);if(--b.n<=0){b.st='idle';b.cd=rage?1.1:rnd(2,2.8)}}}}
    /* bumping into them */
    const q=carGap(b.x,b.y);if(q.d<b.r*.72&&!car.dead){if(b.st==='dash'){if(hurtCar(20,'a demon with horns'))pop('Bonk',car.x,car.y-40,'#ff8a4a',34);car.vx+=b.vx*.5;car.vy+=b.vy*.5;car.w+=rnd(-6,6)}else{const v=car.vx*q.nx+car.vy*q.ny;if(v>0){if(v>170&&!(b.rc>S.t)){b.rc=S.t+.4;hit(b,20+v*.1+[0,60,110,190,190][up.teeth],up.teeth?'teeth':'ram');sfx.bonk();S.shake=Math.max(S.shake,6)}car.vx-=q.nx*v*1.3;car.vy-=q.ny*v*1.3}}}}}

/* ---------- Shots, beams, pickups, animals ---------- */
function stepShots(dt){
  const all=alive();
  for(const s of shots){s.l-=dt;
    if(s.k==='s'){s.t+=dt;if(s.t>.42){const dx=car.x-s.x,dy=car.y-s.y,d=hyp(dx,dy)||1,q=Math.min(1,6*dt);s.vx+=(dx/d*920-s.vx)*q;s.vy+=(dy/d*920-s.vy)*q;if(d<44)s.l=0}
      s.x+=s.vx*dt;s.y+=s.vy*dt;for(const e of all)if(!e.dead&&e.k!=='llama'&&!(e.sf>S.t)&&hyp(e.x-s.x,e.y-s.y)<e.r+s.r){e.sf=S.t+.16;hit(e,s.d,s.src||'blades')}continue}
    if(s.k==='n'){if(s.tg&&s.tg.dead){s.tg=s.back?null:nearest(340,s.x,s.y,{has:q=>q===s.last});if(!s.tg)s.back=true}const g=s.tg||car,dx=g.x-s.x,dy=g.y-s.y,d=hyp(dx,dy)||1,q=Math.min(1,9*dt);s.vx+=(dx/d*840-s.vx)*q;s.vy+=(dy/d*840-s.vy)*q;s.x+=s.vx*dt;s.y+=s.vy*dt;s.t+=dt;
      if(s.tg&&d<s.tg.r+s.r){const e=s.tg;s.last=e;hit(e,s.d,s.src);if(!e.boss){e.vx+=dx/d*280;e.vy+=dy/d*280}sfx.slap();s.tg=s.b-->0?nearest(340,s.x,s.y,{has:q=>q===e}):null;if(!s.tg)s.back=true}else if(!s.tg&&d<46)s.l=0;continue}
    if(s.h){const e=nearest(420,s.x,s.y,s.last&&{has:q=>q===s.last});if(e){const a=Math.atan2(e.y-s.y,e.x-s.x),v=Math.min(520,hyp(s.vx,s.vy)+500*dt);s.vx+=(Math.cos(a)*v-s.vx)*5.5*dt;s.vy+=(Math.sin(a)*v-s.vy)*5.5*dt}s.a=Math.atan2(s.vy,s.vx)}
    s.x+=s.vx*dt;s.y+=s.vy*dt;for(const e of all){if(e.dead||e===s.last)continue;if(hyp(e.x-s.x,e.y-s.y)<e.r+s.r){if(e.k==='llama'){s.l=0;break}hit(e,s.d,s.src||(s.k==='t'?'eyes':'guns'));if(!e.boss){e.vx+=s.vx*.05;e.vy+=s.vy*.05}s.last=e;if(s.p>0)s.p--;else s.l=0;parts.push({k:'spark',x:s.x,y:s.y,vx:rnd(-160,160),vy:rnd(-160,160),l:.14,m:.14,c:s.k==='t'?'#8fd9ff':'#ffd84a'});break}}}
  shots=shots.filter(s=>s.l>0);
  for(const h of hexes){h.l-=dt;if(h.home){const v=hyp(h.vx,h.vy),a=h.a+clamp(angd(Math.atan2(car.y-h.y,car.x-h.x),h.a),-h.home*dt,h.home*dt);h.a=a;h.vx=Math.cos(a)*v;h.vy=Math.sin(a)*v}h.x+=h.vx*dt;h.y+=h.vy*dt;if(h.l>0){const q=carGap(h.x,h.y);if(q.d<h.r&&!car.dead){hurtCar(h.d,h.by);h.l=0}else if(boss&&boss.kind==='duel')for(const b of bossParts())if(b!==h.own&&hyp(b.x-h.x,b.y-h.y)<b.r*.8){hitBoss(b,h.k==='ball'?10:13,'other');h.l=0}}}
  hexes=hexes.filter(h=>h.l>0);
  for(const b of beams){b.l-=dt;if(b.k!=='holy'&&b.k!=='llama')continue;const f=Math.cos(b.a),s=Math.sin(b.a);
    for(const o of[-26,0,26]){const p=local(o,0),dx=p[0]-b.x,dy=p[1]-b.y,t=dx*f+dy*s;if(t>0&&t<b.len&&Math.abs(dy*f-dx*s)<b.w+14&&!b.hc){if(hurtCar(b.k==='holy'?20:14,b.by||(b.k==='holy'?'an angel':'a llama')))b.hc=true}}
    along(b.x,b.y,b.a,b.len,b.w,e=>{if(e.boss){if(boss.kind==='duel'&&e!==b.own&&!b.ho){b.ho=true;clash(e,e.x,e.y)}}else if(e.k!=='llama')hit(e,(b.k==='holy'?260:130)*dt,'other')})}
  beams=beams.filter(b=>b.l>0);for(const b of bolts)b.l-=dt;bolts=bolts.filter(b=>b.l>0);
  S.fk=(S.fk||0)+1;fires.forEach((f,i)=>{f.l-=dt;if((i+S.fk)%3===0)for(const e of all)if(!e.dead&&e.k!=='llama'&&hyp(e.x-f.x,e.y-f.y)<e.r+20)hit(e,f.d*dt*3,f.src||'fire')});fires=fires.filter(f=>f.l>0);stepBombs(dt,all)}
function stepStuff(dt){
  const c=car,mag=(S.trip>0?420:120)*(1+.65*up.magnet)*(1+.2*shed('scoop'));
  for(const q of goos){q.t+=dt;const dx=c.x-q.x,dy=c.y-q.y,d=hyp(dx,dy)||1;q.vx*=1-4*dt;q.vy*=1-4*dt;if(d<mag&&!c.dead){const v=1500*dt*(1.3-d/mag);q.vx+=dx/d*v*2;q.vy+=dy/d*v*2}q.x+=q.vx*dt+(d<mag?c.vx*dt*.5:0);q.y+=q.vy*dt+(d<mag?c.vy*dt*.5:0);if(d<34&&!c.dead){q.got=true;S.xp+=q.v||1;bet('goo');S.combo=(S.comboT>S.t?S.combo||0:0)+1;S.comboT=S.t+.7;sfx.goo(S.combo);perkGoo();if(S.xp>=S.need){S.xp-=S.need;S.need+=S.need<30?7:13;S.pend++;S.lvT=.26;S.slowT=Math.max(S.slowT||0,.26);ring(c.x,c.y,'#c8ff6a',150)}}}
  goos=goos.filter(q=>!q.got&&hyp(q.x-c.x,q.y-c.y)<1700);
  for(const q of coins){q.t+=dt;const dx=c.x-q.x,dy=c.y-q.y,d=hyp(dx,dy)||1,m=mag*1.25;q.vx*=1-4*dt;q.vy*=1-4*dt;if(d<m&&!c.dead){const v=1500*dt*(1.3-d/m);q.vx+=dx/d*v*2;q.vy+=dy/d*v*2}q.x+=q.vx*dt+(d<m?c.vx*dt*.5:0);q.y+=q.vy*dt+(d<m?c.vy*dt*.5:0);if(d<36&&!c.dead){q.got=true;earn(q.v);sfx.coin()}}
  coins=coins.filter(q=>!q.got&&hyp(q.x-c.x,q.y-c.y)<2400);
  for(const p of pies){p.t+=dt;if(hyp(p.x-c.x,p.y-c.y)<46&&!c.dead){p.got=true;const n=ridePie((p.v||24)*(has('half')?2:1));ev('pie');sfx.pie();if(n){heal(n);pop('+'+n,p.x,p.y-20,'#ffd84a',24)}}}pies=pies.filter(p=>!p.got&&hyp(p.x-c.x,p.y-c.y)<2200);
  for(const p of shrooms)if(!p.got&&hyp(p.x-c.x,p.y-c.y)<48&&S.phase!=='beam'&&S.phase!=='road'){p.got=true;S.trip=has('crystal')?18:9;ev('shroom');sfx.trip();wave(p.x,p.y,30);S.trips=(S.trips||0)+1;if(S.trips===1)banner('Whoa','Double damage for a bit');else pop('Whoa',c.x,c.y-46,'#ff9ac0',36)}
  S.trip=Math.max(0,S.trip-dt);
  /* paddocks */
  const x0=Math.floor((cam.x-vw()*.7)/CELL),x1=Math.floor((cam.x+vw()*.7)/CELL),y0=Math.floor((cam.y-vh()*.7)/CELL),y1=Math.floor((cam.y+vh()*.7)/CELL);
  for(let i=x0;i<=x1;i++)for(let j=y0;j<=y1;j++){const k=i+','+j;if(!cells.has(k))cells.set(k,plant(i,j))}
  if(cells.size>90)for(const[k,v]of cells)if(Math.abs(v.i-(x0+x1)/2)>5||Math.abs(v.j-(y0+y1)/2)>5){cells.delete(k);if(v.sh)shrooms=shrooms.filter(s=>s!==v.sh)}
  for(let i=Math.floor((c.x-60)/CELL)-1;i<=Math.floor((c.x+60)/CELL)+1;i++)for(let j=Math.floor((c.y-60)/CELL)-1;j<=Math.floor((c.y+60)/CELL)+1;j++){const v=cells.get(i+','+j);if(v)for(const p of v.pl)if(!p.pop&&Math.abs(p.x-c.x)<54&&Math.abs(p.y-c.y)<54&&carGap(p.x,p.y).d<13&&c.lift<1.2){p.pop=true;sfx.splat();const eye=S.melt>p.o;for(let n=0;n<5;n++)parts.push({k:'bit',x:p.x,y:p.y,vx:rnd(-150,150)+c.vx*.3,vy:rnd(-150,150)+c.vy*.3,r:rnd(3,6),l:.45,m:.45,c:eye?pick(['#fffaf0','#f0648f','#2f8fd0']):pick(['#5fae3c','#8c3f86','#f0dcae'])});if(S.phase==='run'&&R()<.3)goos.push({x:p.x,y:p.y,vx:0,vy:0,t:0})}}
  /* sheep: scared of the car, excellent ammunition */
  for(const s of sheep){const dx=s.x-c.x,dy=s.y-c.y,d=hyp(dx,dy)||1,v=hyp(s.vx,s.vy);s.t+=dt;if(s.fly>0){s.fly-=dt;s.rot+=s.spin*dt;for(const e of foes)if(!e.dead&&e.k!=='llama'&&hyp(e.x-s.x,e.y-s.y)<e.r+24&&!(e.sc>S.t)){e.sc=S.t+.4;hit(e,46,'sheep');ev('sheep');e.vx+=s.vx*.5;e.vy+=s.vy*.5;if(R()<.4)pop('Baa-llistic',e.x,e.y-26,'#fff',22)}}else{s.rot*=1-6*dt;if(d<170&&hyp(c.vx,c.vy)>90){s.vx+=dx/d*620*dt;s.vy+=dy/d*620*dt}else if(R()<dt*.5){const a=R()*TAU;s.vx+=Math.cos(a)*60;s.vy+=Math.sin(a)*60}}
    s.vx*=1-(s.fly>0?.9:2.6)*dt;s.vy*=1-(s.fly>0?.9:2.6)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.abs(s.vx)>12)s.f=s.vx<0?-1:1;
    if(d<70&&c.lift<1.3&&!c.dead){const q=carGap(s.x,s.y);if(q.d<20){const n=c.vx*q.nx+c.vy*q.ny;if(n>60){s.vx=q.nx*n*1.7+c.vx*.3;s.vy=q.ny*n*1.7+c.vy*.3;if(n>150){s.fly=.9;s.spin=rnd(-16,16);sfx.baa()}}else{s.x+=q.nx*3;s.y+=q.ny*3}}}}
  sheep=sheep.filter(s=>hyp(s.x-c.x,s.y-c.y)<1900);
  if(lastPie){lastPie.t+=dt;lastPie.z=Math.max(0,lastPie.z-430*dt);if(lastPie.z<=0&&!lastPie.down){lastPie.down=true;wave(lastPie.x,lastPie.y,30);sfx.pie();S.shake=6}if(lastPie.down&&S.mode==='play'&&hyp(lastPie.x-c.x,lastPie.y-c.y)<74)win()}}
const h2=(a,b,c)=>{const n=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return n-Math.floor(n)};
function plant(i,j){const o={i,j,pl:[]},q=n=>h2(i,j,n),bx=(i+.22+.5*q(1))*CELL,by=(j+.22+.5*q(2))*CELL,free=(x,y,m)=>roadD(x,y)>ROAD+m;
  if(q(3)<.62){const a=q(4)*.7-.35,rows=3+(q(5)*2|0),cols=4+(q(6)*3|0),ca=Math.cos(a),sa=Math.sin(a);for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const u=(c-cols/2)*46,w=(r-rows/2)*50,x=bx+u*ca-w*sa,y=by+u*sa+w*ca;if(free(x,y,56))o.pl.push({x,y,o:.13+.32*h2(x,y,3),ph:h2(y,x,5)*9})}}
  if(q(9)<.12){const x=(i+q(10))*CELL,y=(j+q(11))*CELL;if(free(x,y,60)){o.sh={x,y};shrooms.push(o.sh)}}
  if(q(12)<.42&&sheep.length<22)for(let n=0;n<1+q(13)*3;n++){const x=(i+h2(i,j,20+n))*CELL,y=(j+h2(i,j,30+n))*CELL;if(free(x,y,50)&&hyp(x-car.x,y-car.y)>150)sheep.push({x,y,vx:0,vy:0,rot:0,spin:0,fly:0,t:R()*9,f:R()<.5?-1:1})}
  return o}

/* ---------- Little effects ---------- */
const freeze=t=>{if(!calm&&S.mode==='play')S.frz=Math.max(S.frz||0,t)};
const ring=(x,y,c,r)=>parts.push({k:'ring',x,y,vx:0,vy:0,r,l:.4,m:.4,c});
const wave=(x,y,w)=>{if(calm)w*=.3;waves.push({x,y,r:10,w});if(waves.length>3)waves.shift()};
/* damage numbers. Each demon saves up a few hits and shows them together */
function tally(e){if(!save.nums||S.mode!=='play'){e.dn=0;return}const v=e.dn;e.dn=0;if(v<1)return;const y=e.y-(e.z||0)-e.r*.8-(e.mini||e.boss?40:8),c=e.dl?1:e.dh?2:0,q=nums.find(n=>n.l>.3&&(n.e===e||hyp(n.x-e.x,n.y-y)<54));if(q){q.v+=v;q.l=.7;if(c)q.c=c}else{nums.push({e,x:e.x+rnd(-7,7),y,v,l:.7,c,dx:rnd(-12,12)});if(nums.length>14)nums.shift()}e.dl=0;e.dh=0}
function stepNums(dt){for(const n of nums){n.l-=dt;n.y-=(20+n.l*60)*dt;n.x+=n.dx*dt}nums=nums.filter(n=>n.l>0)}
const pop=(t,x,y,c,s=24)=>{/* one word at a time, unless it matters */if(s<30&&pops.length||pops.some(p=>p.s>=s&&hyp(p.x-x,p.y-y)<90))return;pops=pops.filter(p=>hyp(p.x-x,p.y-y)>90);pops.push({t,x,y,c,s:Math.min(38,s),l:.95,r:rnd(-.1,.1)});if(pops.length>3)pops.shift()};
function burst(x,y,k=1){sfx.boom();S.shake=Math.max(S.shake,6*k);boom(x,y,Math.min(86,64*k))}
function stepParts(dt){for(const p of parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-3*dt;p.vy*=1-3*dt}parts=parts.filter(p=>p.l>0);if(parts.length>260)parts.splice(0,parts.length-260);
  for(const p of pops){p.l-=dt;p.y-=30*dt}pops=pops.filter(p=>p.l>0);for(const w of waves){w.r+=760*dt;w.w*=1-2.6*dt}waves=waves.filter(w=>w.r<900);S.shake*=Math.exp(-7*dt)}

/* ---------- One tick ---------- */
function step(dt){
  S.t+=dt;const title=S.mode==='title';drive(dt,title);
  if(!title){
    if(S.phase==='road'){S.road+=dt;if(S.road>1&&S.cap<1){S.cap=1;say('Thursday, 11:52 pm. Nipping out for a pie.',3.6)}else if(S.road>4.9&&S.cap<2){S.cap=2;say(save.thurs>1?'Mum yells something. You\u2019ve heard it before.':'Mum yelled something as you left. You said yeah, yeah.',4.4)}
      if(S.road>9.5||S.road>6&&hyp(car.x-wobX(300),car.y-300)>2300){S.phase='beam';S.bt=0;sfx.ufo();stick.on=false;hint('')}}
    else if(S.phase==='beam'){S.bt+=dt;car.w+=(S.bt*3.4-car.w)*dt*3;if(S.bt>2.5){S.phase='run';S.flash=[.85,1,.5,1];save.seen=true;store();car.w=0;S.spawn=3;wave(car.x,car.y,40);S.landed=false;say('They didn\u2019t want you. They wanted the car.',4.5);setTimeout(()=>{if(S.mode==='play')banner('Welcome back to Earth','Rebuilt by aliens, from your internet')},1500)}}
    else if(S.phase==='run')director(dt);
    if(S.phase==='run'&&car.lift<1.06&&S.landed===false){S.landed=true;S.shake=10;sfx.boom();wave(car.x,car.y,24)}
    weapons(dt)}
  if(!title){quirk(dt);stepWeird(dt);stepToys(dt);stepArsenal(dt);stepCircles(dt);stepRunes(dt);S.hook=Math.max(0,S.hook-dt);if((S.pwr-=dt)<0){S.pwr=.3;S.raw=carPower();S.power=S.raw*(1+.5*S.pw)*(S.trip>0?2:1)*(S.send>0?2:1)*(S.rush>0?1.6:1);S.topP=Math.max(S.topP,S.power)}}
  stepNums(dt);stepFoes(dt);if(boss)stepBoss(dt);stepShots(dt);stepStuff(dt);if(!title){stepRiders(dt);stepMove(dt)}stepParts(dt);
  /* five or more at once */
  if(S.kn>4&&!title&&every('multi',1300))freeze(.05);S.kn=0;
  const goal=title?.66:S.phase==='road'||S.phase==='beam'?0:clamp(.05+S.picks/12.5*.84+(S.trip>0?.5:0)+(boss?.12:0),0,1);S.melt+=(goal-S.melt)*(1-Math.exp(-(S.trip>0?2.2:.8)*dt));Snd.mood=S.melt;
  S.flash[3]*=Math.exp(-2.6*dt);
  /* camera */
  const sp=hyp(car.vx,car.vy);let z=unit*1.2*lerp(1.05,.88,clamp(sp/900,0,1)),tx=car.x+clamp(car.vx*.33,-vw()*.17,vw()*.17),ty=car.y+clamp(car.vy*.33,-vh()*.17,vh()*.17);
  if(boss&&S.phase==='boss'){z*=boss.zoom||.86;const l=boss.eye?[boss.eye()].filter(b=>!b.dead):boss.kind==='dragon'?[boss.head].filter(b=>!b.dead):bossParts();let mx=0,my=0;for(const b of l){mx+=b.x-car.x;my+=b.y-car.y}if(l.length){tx=car.x+clamp(mx/l.length*.4,-vw()*.2,vw()*.2);ty=car.y+clamp(my/l.length*.4,-vh()*.2,vh()*.2)}}
  if(title)ty+=vh()*.06;
  cam.z+=(z-cam.z)*Math.min(1,2.4*dt);cam.x+=(tx-cam.x)*Math.min(1,4.4*dt);cam.y+=(ty-cam.y)*Math.min(1,4.4*dt)}
