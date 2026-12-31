/* ---------- What every weapon does each tick. L is its level, 4 is the final form ---------- */
/* fuse: what has been microwaved into what. over: how many times something finished has been turned up again */
let fuse={},gone=new Set(),over={},hostOf={},inPay=false,payK=1;
const hot=k=>fuse[k]?fuse[k].length:0,HEAT=[1,1.6,2.1,2.6,3.1],HASTE=[1,1.12,1.2,1.28,1.35],WIDE=[1,1.22,1.34,1.44,1.54];
const heat=k=>HEAT[Math.min(4,hot(k))]*(1+.15*(over[k]||0)),haste=k=>HASTE[Math.min(4,hot(k))]*(car.od&&car.od[k]>0?2.2:1),wide=k=>WIDE[Math.min(4,hot(k))];
const nm=(k,f)=>NUM[k][f][up[k]-1];
/* what a shot from a cooked weapon looks like: bigger, and in the colours of whatever went in */
const trim=(k,o)=>{const L=fuse[k];if(!L)return o;o.z=wide(k);o.r=(o.r||5)*o.z;o.hc=L.map(p=>FC[p.k]);o.hk=L[0].k;return o};
const rate=()=>(1+.12*up.blower)*(rig().g>2?1.1:1)*(S.send>0?2:1)*(S.rush>0?1.6:S.crash>0?.7:1),reach=()=>1+.15*up.battery;
const base=()=>(1+.035*S.picks)*(1+.12*up.fuel)*mods.dmg*(1+.05*shed('motor'))*(1+.02*(S.lv-1))*(rig().g>0?1.08:1)*(rig().g>3?1.15:1),power=()=>base()*(1+.5*S.pw)*(S.trip>0?2:1);
function blast(x,y,r,d,src,skip){burst(x,y,r/95);for(const e of alive())if(!e.dead&&e!==skip&&e.k!=='llama'&&hyp(e.x-x,e.y-y)<r+e.r){hit(e,d,src);if(!e.boss){const q=hyp(e.x-x,e.y-y)||1;e.vx+=(e.x-x)/q*240;e.vy+=(e.y-y)/q*240}}}
const SUB={fly:'blades',ll:'llama',bull:'horns',hole:'vac',vacs:'vac',jj:'jandal'};
const ready=(k,t)=>{const cd=car.cd;if(cd[k]>0)return false;const w=SUB[k]||k;cd[k]=t/(WEAPONS[w]?haste(w):1);kick(k);return true};
/* where a weapon sits on the car, on the road */
const seat=k=>{const m=WEAPONS[k].m,p=m==='sky'?[car.x,car.y-46]:local({roof:geo.roof,bonnet:geo.bon,nose:geo.nose,sides:0,tail:geo.tail}[m],0);return p};
/* every so often a cooked weapon goes ding: everything in it goes off at once, then it runs hot for a moment */
function stepDings(dt){const c=car;for(const k in fuse){if(!(up[k]>0))continue;if(c.od[k]>0)c.od[k]-=dt;c.dg[k]=(c.dg[k]==null?3.5:c.dg[k])-dt*(S.phase==='boss'?1.15:1);if(c.dg[k]<=0&&nearest(430)){c.dg[k]=8;ding(k)}}}
function ding(k){const L=fuse[k],z=seat(k),done=new Set(),n=4+2*L.length;car.od[k]=1.7;sfx.ding();S.shake=Math.max(S.shake,7);ring(z[0],z[1],FC[k],130);setTimeout(()=>{if(S.mode==='play')ring(car.x,car.y,FC[L[0].k],210)},90);pop('Ding',z[0],z[1]-34,'#fff',30);
  inPay=true;payK=1.5*(1+.3*(L.length-1));for(let i=0;i<n;i++){const e=nearest(430*reach(),car.x,car.y,done);if(!e)break;done.add(e);const p=L[i%L.length];parts.push({k:'streak',x:z[0],y:z[1],x1:e.x,y1:e.y,vx:0,vy:0,l:.26,m:.26,c:FC[p.k]});PAY[p.k](e.x,e.y,e,p.v)}inPay=false}

function weapons(dt){
  const c=car,cd=c.cd;for(const k in cd)cd[k]-=dt;c.orbs.length=0;if(c.dead||S.phase==='road'||S.phase==='beam')return;stepArms(dt);stepDings(dt);
  const ra=rate(),A=reach(),sp=hyp(c.vx,c.vy),fx=Math.cos(c.a),fy=Math.sin(c.a),t=nearest((S.phase==='boss'?760:480)*(.8+.2*A));let L;
  if(t){const lead=hyp(t.x-c.x,t.y-c.y)/920;c.ga+=angd(Math.atan2(t.y+t.vy*lead-c.y,t.x+t.vx*lead-c.x),c.ga)*Math.min(1,20*dt)}else c.ga+=angd(c.a,c.ga)*Math.min(1,6*dt);
  /* bonnet */
  if((L=up.guns)&&t&&ready('guns',nm('guns','t')/ra)){c.side=-(c.side||1);const z=local(geo.bon,0),a=c.ga+(L>3?rnd(-.09,.09):0),f=Math.cos(a),s=Math.sin(a),o=L>3?rnd(-9,9):4*c.side;shots.push(trim('guns',{k:'b',x:z[0]+f*32-s*o,y:z[1]+s*32+f*o,vx:f*920+c.vx*.25,vy:s*920+c.vy*.25,a,l:.62*(.8+.2*A),d:nm('guns','d'),p:[0,0,0,1,2][L],r:5}));L>3?sfx.sing():sfx.gun()}
  if((L=up.tesla)&&!(cd.tesla>0)){const r=nm('tesla','a')*A*wide('tesla'),n=nm('tesla','n'),b=local(geo.bon,0),done=new Set(),hc=fuse.tesla&&FC[fuse.tesla[0].k];for(let i=0;i<n;i++){const e=nearest(r,b[0],b[1],done);if(!e)break;done.add(e);bolts.push({x0:b[0],y0:b[1]-(L>3?24:0),x1:e.x,y1:e.y,l:.16,c:hc});hit(e,nm('tesla','d'),'tesla');
      if(L>3)for(let j=0;j<2;j++){const o=nearest(150*A,e.x,e.y,done);if(!o)break;done.add(o);bolts.push({x0:e.x,y0:e.y,x1:o.x,y1:o.y,l:.16,c:hc});hit(o,26,'tesla')}}cd.tesla=done.size?nm('tesla','t')/ra/haste('tesla'):.12;if(done.size){sfx.zap();kick('tesla')}}
  /* roof */
  if((L=up.rail)&&t&&ready('rail',nm('rail','t')/ra)){const n=nm('rail','n'),z=local(geo.roof,0),len=nm('rail','a')*A,w=9*wide('rail');for(let i=0;i<n;i++){const a=c.ga+(i-(n-1)/2)*.15;beams.push(trim('rail',{k:'rail',x:z[0],y:z[1],a,len,w,l:.22,m:.22,v:L>3}));let left=5;along(z[0],z[1],a,len,w+1,e=>{hit(e,nm('rail','d'),'rail');if(L>3&&left-->0){const o=nearest(150*A,e.x,e.y,{has:q=>q===e});if(o){bolts.push({x0:e.x,y0:e.y,x1:o.x,y1:o.y,l:.18});hit(o,40,'rail')}}})}sfx.rail();S.shake=Math.max(S.shake,2.5);c.vx-=Math.cos(c.ga)*34;c.vy-=Math.sin(c.ga)*34}
  if(L=up.llama){const z=local(geo.roof-9,0),x=z[0],y=z[1]-24,W=wide('llama'),d=nm('llama','d');if(L>3){c.ll+=2.5*ra*dt*haste('llama');if(ready('ll',.09))for(const a of[c.ll,c.ll+Math.PI])along(x,y,a,nm('llama','a')*A*W,9*W,e=>hit(e,d,'llama'));if(every('llz',420))sfx.laser()}
    else if(!(cd.llama>0)){const o=alive().filter(e=>!e.dead&&e.k!=='llama'&&hyp(e.x-c.x,e.y-c.y)<nm('llama','a')*A);if(o.length){const e=pick(o),a=Math.atan2(e.y-y,e.x-x);cd.llama=nm('llama','t')/ra/haste('llama');c.lf=e.x<c.x?-1:1;kick('llama');beams.push(trim('llama',{k:'eye',x,y,a,len:620*A,w:6,l:.3,m:.3}));along(x,y,a,620*A,8*W,q=>hit(q,d,'llama'));sfx.laser()}else cd.llama=.2}}
  /* nose */
  if(up.teeth>3){if(!(cd.maw>0)){const n=local(geo.nose,0),e=nearest(230*A,n[0],n[1]);if(e&&Math.abs(angd(Math.atan2(e.y-c.y,e.x-c.x),c.a))<1.35){cd.maw=1.35/ra/haste('teeth');c.maw=.46;c.bit=false;sfx.growl()}}
    if(c.maw>0){c.maw-=dt;const bite=!c.bit&&c.maw<.2,n=local(geo.nose+44,0),W=wide('teeth');for(const e of alive()){if(e.dead||e.k==='llama')continue;const d=hyp(e.x-c.x,e.y-c.y);if(d<290*A&&Math.abs(angd(Math.atan2(e.y-c.y,e.x-c.x),c.a))<1.3){if(!e.boss){e.vx+=(n[0]-e.x)*9*dt*3;e.vy+=(n[1]-e.y)*9*dt*3}if(bite&&hyp(e.x-n[0],e.y-n[1])<135*A*W+e.r){hit(e,260,'teeth');if(e.dead)heal(1.4)}}}if(bite){c.bit=true;S.shake=Math.max(S.shake,8);sfx.chomp();pop('Nom',n[0],n[1]-26,'#ff9ac0',30)}}}
  if(up.horns>3&&c.boost>0&&ready('bull',.13)){const n=local(geo.nose+22,0);blast(n[0],n[1],125*A*wide('horns'),100,'horns')}
  if((L=up.eyes)&&t&&ready('eyes',nm('eyes','t')/ra)){const n=nm('eyes','n');for(let i=0;i<n;i++){const p=local(geo.eye,(i%2?1:-1)*geo.nw),a=c.a+(i-(n-1)/2)*(L>3?.62:.55);shots.push(trim('eyes',{k:'t',x:p[0],y:p[1],vx:Math.cos(a)*300+c.vx*.5,vy:Math.sin(a)*300+c.vy*.5,a,l:(L>3?2.8:1.9)*(.7+.3*A),d:nm('eyes','d'),p:L>3?3:0,r:7,h:1}))}sfx.tear()}
  /* sides: tentacles live in stepTents */
  if(L=up.blades){const r=c.saw=nm('blades','a')*A*wide('blades'),d=nm('blades','d')*(.5+sp/480),P=[];for(const x of geo.ax)for(const s of[-1,1])P.push(local(x,s*(geo.sy+8)));let any=false;for(const e of alive()){if(e.dead||e.k==='llama'||e.bc>S.t)continue;for(const p of P)if(hyp(e.x-p[0],e.y-p[1])<e.r+r-3){e.bc=S.t+.15/ra/haste('blades');hit(e,d,'blades');any=true;parts.push({k:'spark',x:p[0],y:p[1],vx:rnd(-260,260),vy:rnd(-260,260),l:.18,m:.18,c:'#fff1d0'});break}}if(any){sfx.saw();kick('blades')}
    if(L>3&&ready('fly',1.5/ra)){for(let i=0;i<4;i++){const p=P[i],s=i%2?1:-1,a=c.a+s*(i<2?.9:2.1);shots.push(trim('blades',{k:'s',x:p[0],y:p[1],vx:Math.cos(a)*640+c.vx,vy:Math.sin(a)*640+c.vy,l:2.2,t:0,d:46,r:28*A}))}sfx.boost()}}
  /* tail */
  if((L=up.fire)&&(c.drifting||c.boost>0||L>3&&sp>50)&&ready('fire',.055)){const W=wide('fire');for(let i=0;i<(L>3?2:1);i++){const p=local(geo.tail+9,L>3?(i?1:-1)*rnd(8,34):rnd(-10,10)*W);fires.push({x:p[0],y:p[1],l:[0,1.7,2.7,2.9,2.6][L],m:2.9,d:nm('fire','d'),ph:R()*9,big:L>3,z:W,hc:fuse.fire&&FC[fuse.fire[0].k]})}if(fires.length>170)fires.splice(0,fires.length-170)}
  if((L=up.jet)&&(c.boost>0||L>3&&c.thr>0)){const W=wide('jet'),len=nm('jet','a')*A*W,d=nm('jet','d')*dt*(c.boost>0?1:.7)*haste('jet');for(const e of alive()){if(e.dead||e.k==='llama')continue;const dx=e.x-c.x,dy=e.y-c.y,b=-(dx*fx+dy*fy);if(b>20&&b<len&&Math.abs(dy*fx-dx*fy)<(30+b*.25)*W){hit(e,d,'jet');if(!e.boss&&c.boost>0){e.vx-=fx*900*dt;e.vy-=fy*900*dt}}}}
  if((L=up.pies)&&sp>45&&ready('pies',nm('pies','t')/ra)){const p=local(geo.tail-10,0),W=wide('pies');bombs.push({x:p[0],y:p[1],vx:rnd(-30,30),vy:rnd(-30,30),t:0,r:nm('pies','a')*A*W,d:nm('pies','d'),k:(L>2?1.2:1)*W,fam:L>3,hc:fuse.pies&&fuse.pies.map(q=>FC[q.k])});sfx.plop();if(bombs.length>26)bombs.shift()}
  arsenal(dt,ra,A,t);
  /* sky */
  if(L=up.halo){c.orb+=3.3*dt*haste('halo');const ring2=L>3,n=nm('halo','n'),W=wide('halo');for(let i=0;i<n;i++){const out=ring2&&i>4,rr=(ring2?(out?158:94):98)*(.75+.25*A)*(.9+geo.w/1040)*(.6+.4*W),a=ring2?(out?-c.orb*.72:c.orb)+i%5*TAU/5:c.orb+i*TAU/n,x=c.x+Math.cos(a)*rr,y=c.y+Math.sin(a)*rr;c.orbs.push([x,y]);
      for(const e of alive())if(!e.dead&&e.k!=='llama'&&!(e.hc>S.t)&&hyp(e.x-x,e.y-y)<e.r+17*W){e.hc=S.t+.27/ra/haste('halo');sfx.holy();hit(e,nm('halo','d'),'halo')}for(const h of hexes)if(hyp(h.x-x,h.y-y)<25*W){h.l=0;sfx.hit()}}}
  stepMates(dt,ra);if(arch)stepArch(dt,ra,A);
  if(up.wing&&c.shield<1){c.shield+=dt/[1,14,9.5,6][up.wing];if(c.shield>=1){c.shield=1;ring(c.x,c.y,'#ffd84a',60)}}}

function stepTents(dt){const L=up.tent||0,n=[0,4,5,6,8][L],W=wide('tent'),rc=L?nm('tent','a')*reach()*(.6+.4*W):0,f=Math.cos(car.a),s=Math.sin(car.a);
  for(let i=0;i<8;i++){const q=car.tents[i];if(!q)continue;q.ph+=dt*(3+i*.23);const b=local(q.bx,q.s*(geo.sy+1)),out=(L>3?66:48)*W+7*Math.sin(q.ph),sw=Math.sin(q.ph*.8)*20;q.b=b;
    let tx=b[0]-f*(q.s*sw*.3+14)-s*q.s*out-car.vx*.045,ty=b[1]-s*(q.s*sw*.3+14)+f*q.s*out-car.vy*.045;
    if(i<n&&S.mode==='play'&&!car.dead){q.cd-=dt;if(q.cd<=0){const e=nearest(rc,b[0],b[1],{has:o=>o.th>S.t});if(e){q.cd=nm('tent','t')/rate()/haste('tent');q.slap=.17;q.tx=e.x;q.ty=e.y;sfx.tent();kick('tent');hit(e,nm('tent','d'),'tent');
          if(!e.boss&&!e.dead&&!e.mini){if(L>3){const o=nearest(420,e.x,e.y,{has:z=>z===e}),a=o?Math.atan2(o.y-e.y,o.x-e.x):Math.atan2(e.y-car.y,e.x-car.x);e.th=S.t+.55;e.vx=Math.cos(a)*820;e.vy=Math.sin(a)*820;if(every('yeet',900))pop('Yeet',e.x,e.y-26,'#c9a2ff',24)}else{e.vx+=(e.x-car.x)*2.4;e.vy+=(e.y-car.y)*2.4}}}else q.cd=.06}}
    if(q.slap>0){q.slap-=dt;tx=q.tx;ty=q.ty}const k=1-Math.exp(-(q.slap>0?34:13)*dt);q.x+=(tx-q.x)*k;q.y+=(ty-q.y)*k;const d=hyp(q.x-b[0],q.y-b[1]),mx=(rc||70)+40;if(d>mx){q.x=b[0]+(q.x-b[0])/d*mx;q.y=b[1]+(q.y-b[1])/d*mx}}}
/* a demon the Kraken has thrown */
function flung(e,dt){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vx*=1-1.1*dt;e.vy*=1-1.1*dt;for(const o of alive())if(o!==e&&!o.dead&&o.k!=='llama'&&!(o.tc>S.t)&&hyp(o.x-e.x,o.y-e.y)<e.r+o.r*.9){o.tc=S.t+.3;hit(o,44,'tent');if(!o.boss){o.vx+=e.vx*.4;o.vy+=e.vy*.4}hit(e,16,'tent')}}
function stepMates(dt,ra){const W=wide('pigeon');mates.forEach((m,i)=>{m.t+=dt;m.cd-=dt;const e=m.cd<=0?nearest(350):null;let tx,ty,v=300;if(e&&hyp(e.x-car.x,e.y-car.y)<420){tx=e.x;ty=e.y;v=560;if(hyp(e.x-m.x,e.y-m.y)<e.r+20){hit(e,m.k?30:nm('pigeon','d'),m.k?'ram':'pigeon');m.cd=.5/ra/(m.k?1:haste('pigeon'));if(!e.boss){const d=hyp(e.x-m.x,e.y-m.y)||1;e.vx+=(e.x-m.x)/d*420;e.vy+=(e.y-m.y)/d*420}m.vx*=-.5;m.vy*=-.5;m.k?sfx.bonk():sfx.flap();if(R()<.12)pop(m.k?pick(['Hiss','Swat','Mine']):'Gains',m.x,m.y-20,'#7fd0ff',20)}}
    else{const a=S.t*1.3+i*TAU/Math.max(1,mates.length);tx=car.x+Math.cos(a)*76;ty=car.y+Math.sin(a)*76;v=hyp(tx-m.x,ty-m.y)*4+hyp(car.vx,car.vy)*.6}
    const a=Math.atan2(ty-m.y,tx-m.x);m.vx+=(Math.cos(a)*v-m.vx)*Math.min(1,7*dt);m.vy+=(Math.sin(a)*v-m.vy)*Math.min(1,7*dt);m.x+=m.vx*dt;m.y+=m.vy*dt;if(Math.abs(m.vx)>20)m.f=m.vx<0?-1:1})}
/* the Archpigeon picks a target, goes up, comes down */
function stepArch(dt,ra,A){const m=arch,W=wide('pigeon');m.t+=dt;m.cd-=dt*haste('pigeon');const e=nearest(520);const tx=e?e.x:car.x,ty=e?e.y:car.y-90,d=hyp(tx-m.x,ty-m.y)||1;
  if(m.jump>0){m.jump-=dt;m.z=Math.sin(clamp(1-m.jump/.5,0,1)*Math.PI)*90;if(m.jump<=0){m.z=0;blast(m.x,m.y,128*A*W,nm('pigeon','d'),'pigeon');wave(m.x,m.y,18);S.shake=Math.max(S.shake,7);if(R()<.3)pop(pick(['Be not afraid','Leg day','Blessed gains']),m.x,m.y-70,'#ffd84a',26)}}
  else if(e&&m.cd<=0&&d<70){m.jump=.5;m.cd=1.15/ra;m.vx*=.2;m.vy*=.2}
  const v=m.jump>0?60:Math.min(620,d*5),q=Math.min(1,6*dt);m.vx+=((tx-m.x)/d*v-m.vx)*q;m.vy+=((ty-m.y)/d*v-m.vy)*q;m.x+=m.vx*dt;m.y+=m.vy*dt;if(Math.abs(m.vx)>20)m.f=m.vx<0?-1:1;if(hyp(m.x-car.x,m.y-car.y)>900){m.x=car.x;m.y=car.y-80}}
function stepBombs(dt,all){const more=[];for(const b of bombs){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=1-4*dt;b.vy*=1-4*dt;let go=b.t>(b.mini?.62:10);if(!go&&b.t>.25)for(const e of all)if(!e.dead&&e.k!=='llama'&&hyp(e.x-b.x,e.y-b.y)<e.r*(e.boss?.7:1)+15){go=true;break}
    if(go){b.dead=true;blast(b.x,b.y,b.r,b.d,b.src||'pies');if(b.fam)for(let i=0;i<4;i++){const a=i*TAU/4+R();more.push({x:b.x,y:b.y,vx:Math.cos(a)*420,vy:Math.sin(a)*420,t:0,r:b.r*.6,d:b.d*.5,k:b.k*.55,mini:true,hc:b.hc})}}}
  bombs=bombs.filter(b=>!b.dead).concat(more)}

/* ---------- What makes each car different on the road ---------- */
function quirk(dt){const c=car,w=rig().w;
  if(save.car==='mower'&&S.phase!=='beam'){const sp=hyp(c.vx,c.vy),off=roadD(c.x,c.y)>ROAD+26,p=[c.x,c.y];if(off&&sp>70&&c.lift<1.1){if(c.last&&hyp(p[0]-c.last[0],p[1]-c.last[1])>16){if(hyp(p[0]-c.last[0],p[1]-c.last[1])<90)mown.push([c.last[0],c.last[1],p[0],p[1],S.t]);c.last=p}else if(!c.last)c.last=p;c.mow+=sp*dt;if(R()<dt*20){const q=local(-4,(R()<.5?-1:1)*22);parts.push({k:'bit',x:q[0],y:q[1],vx:rnd(-120,120),vy:rnd(-120,120),r:rnd(2,4),l:.4,m:.4,c:pick(['#9be21d','#5fae3c','#c8ff6a'])})}
      if(w>0&&S.phase!=='road'&&(c.mow2=(c.mow2||0)+sp*dt)>300){c.mow2=0;const q=local(geo.tail-20,rnd(-22,22));bombs.push({x:q[0],y:q[1],vx:0,vy:0,t:0,r:96*reach(),d:46,k:.8,src:'perk',toad:1});if(bombs.length>26)bombs.shift()}
      if(c.mow>400&&S.phase!=='road'){c.mow=0;if(w>1)heal(2.2);const q=local(geo.tail-14,rnd(-12,12));goos.push({x:q[0],y:q[1],vx:-c.vx*.2,vy:-c.vy*.2,t:0})}}else c.last=null;while(mown.length&&S.t-mown[0][4]>16||mown.length>420)mown.shift()}
  if(save.car==='van'&&S.phase!=='road'&&S.phase!=='beam'){S.jing-=dt;S.jt=(S.jt||0)-dt;if(S.jt<=0&&!c.dead){S.jt=11;S.jing=5;sfx.jingle();if(S.phase==='run'&&S.clock>4)for(let i=0;i<2+S.clock/40;i++)addFoe('mower',...edge(3))}if(R()<dt*9){const a=R()*TAU,r=rnd(30,chill());parts.push({k:'flake',x:c.x+Math.cos(a)*r,y:c.y+Math.sin(a)*r,vx:c.vx*.6,vy:c.vy*.6+16,r:rnd(3,6),l:.8,m:.8,c:'#d8f3ff'})}}
  if(ghosts.length){for(const q of ghosts){q.t+=dt;q.l-=dt;q.cd-=dt;const e=nearest(540,q.x,q.y),tx=e?e.x:c.x+Math.cos(q.s+S.t)*95,ty=e?e.y:c.y+Math.sin(q.s+S.t)*95,d=hyp(tx-q.x,ty-q.y)||1,v=e?390:Math.min(620,d*4),k=Math.min(1,4*dt);q.vx+=((tx-q.x)/d*v-q.vx)*k;q.vy+=((ty-q.y)/d*v-q.vy)*k;q.x+=q.vx*dt;q.y+=q.vy*dt;if(Math.abs(q.vx)>14)q.f=q.vx<0?-1:1;if(e&&q.cd<=0&&d<e.r+26){q.cd=.36;hit(e,24,'perk');if(!e.boss){e.vx+=q.vx*.5;e.vy+=q.vy*.5}}}ghosts=ghosts.filter(q=>q.l>0)}
  perks(dt)}
/* how far the ice cream van's chill reaches */
const chill=()=>rig().w>1?262:188;

/* ---------- The numbers, for anyone who wants them ---------- */
/* what a weapon does at a level with this much cooked into it, counting everything on the car */
function facts(k,lv=up[k],L=fuse[k]||[]){const q=NUM[k],i=clamp(lv,1,4)-1,h=Math.min(4,L.length),B=base(),H=HEAT[h]*(1+.15*(over[k]||0)),ra=(1+.12*up.blower)*(rig().g>2?1.1:1),A=reach(),C=1+2*crit();
  let p=q.p[i]*H*HASTE[h]*(q.t?ra:1);for(const x of L)p+=PAYP[x.k]*x.v*(1+.3*(h-1));
  return{power:p*B*C*(.85+.15*A)*(h?1.18:1),dmg:q.d[i]*B*H,per:q.t?(q.n&&!q.one?q.n[i]:1)/q.t[i]*ra*HASTE[h]:0,cont:!!q.c,reach:q.a?q.a[i]*A*(q.w?WIDE[h]:1)/24:0,crit:crit()}}
const carPower=()=>{let p=30*base()*(spec.ram||1);for(const k of fitted())p+=facts(k).power;return p};
/* what picking a card would add */
function gain(k){const a=carPower();if(k[0]==='+'){const w=k.slice(1);over[w]=(over[w]||0)+1;const b=carPower();over[w]--;return b-a}const w=WEAPONS[k];S.picks+=1;up[k]++;const b=carPower();up[k]--;S.picks-=1;return b-a}
const big=v=>v>=1e6?(v/1e6).toFixed(1)+'m':v>=1e4?Math.round(v/1e3)+'k':Math.round(v).toLocaleString('en-NZ');
const fix1=v=>v>=9.95?String(Math.round(v)):v.toFixed(1);
