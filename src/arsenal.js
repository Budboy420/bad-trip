/* ---------- The second lot of weapons, and what happens when two of them go in the microwave ---------- */
let tramps=[],paws=[],rolls=[],holes=[];
const heavy=e=>e.boss||e.mini||e.k==='gold',cols=k=>fuse[k]&&fuse[k].map(p=>FC[p.k]);
/* what a weapon is called right now, with whatever has been cooked into it */
const noun=(id,lv=up[id])=>{const w=WEAPONS[id];return lv>3?w.fn.replace(/^The /,''):w.s||(w.n[0].toLowerCase()+w.n.slice(1))};
const cooked=(id,list,lv)=>{const a=list.map(p=>FLAVOUR[p.k][0]).join(' ');return a[0]+a.slice(1).toLowerCase()+' '+noun(id,lv)};
const wName=(id,lv=up[id])=>fuse[id]?cooked(id,fuse[id],lv):lv>3?WEAPONS[id].fn:WEAPONS[id].n;
const fusable=()=>fitted().filter(k=>up[k]>2);
/* b goes into a. a keeps its spot, b gives its spot back and is gone for the run */
function cook(a,b){const l=fuse[a]=(fuse[a]||[]).concat({k:b,v:up[b]>3?1.6:1},fuse[b]||[]).slice(0,4);for(const p of l)hostOf[p.k]=a;delete hostOf[a];over[a]=(over[a]||0)+(over[b]||0);delete over[b];delete fuse[b];car.dg[a]=1.6;up[b]=0;gone.add(b);(car.lt=car.lt||{})[a]=S.vt;{const p=seat(a);formFx(p[0],p[1],FC[b])}if(b==='pigeon'){mates=mates.filter(m=>m.k);arch=null}if(b==='ball')car.wb=null;if(b==='ufo')car.ufo=null;S.picks+=1;return l}

/* the thickest bit of the crowd */
function crowd(range){const o=foes.filter(e=>!e.dead&&e.k!=='llama'&&hyp(e.x-car.x,e.y-car.y)<range);let b=null,bs=-1;for(let i=0;i<9&&o.length;i++){const e=pick(o);let n=0;for(const q of o)if(Math.abs(q.x-e.x)<120&&Math.abs(q.y-e.y)<120)n++;if(n>bs){bs=n;b=e}}return b}
/* throw a demon into the air. It comes down on x, y and takes its mates out */
function launch(e,T,x,y,src,d){if(heavy(e)||e.dead||e.k==='llama'||e.air>0)return false;e.air=e.airT=T;e.vx=(x-e.x)/T;e.vy=(y-e.y)/T;e.asrc=src;e.ad=d;e.ufo=0;return true}
function airborne(e,dt){e.air-=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.air<=0){e.air=0;e.vx*=.15;e.vy*=.15;blast(e.x,e.y,76,e.ad,e.asrc,e);hit(e,e.ad*.85,e.asrc)}}
const paw=(x,y,r,d,src,kind='cat',w=.34,hurts=0)=>{paws.push({x,y,r,d,src,kind,w,hurts,hc:cols(src),t:0,s:x<car.x?1:-1,rot:rnd(-.14,.14)});if(paws.length>16)paws.shift()};
const throwJ=(x,y,e,d,b,src='jandal')=>{const a=Math.atan2(e.y-y,e.x-x);shots.push(trim(src,{k:'n',x,y,vx:Math.cos(a)*720,vy:Math.sin(a)*720,tg:e,b,d,l:2.4,t:0,r:15,src}))};
const hole=(x,y,r,l,d,src='vac')=>{holes.push({x,y,r,l,m:l,d,src,hc:cols(src)});if(holes.length>5)holes.shift()};
const bin=(x,y,a,d,l,pop,src='bins')=>{rolls.push({x,y,vx:Math.cos(a)*340,vy:Math.sin(a)*340,r:17*(WEAPONS[src]?wide(src):1),n:0,l,a:0,d,pop,src,hc:cols(src)});if(rolls.length>14)rolls.shift()};

function arsenal(dt,ra,A,t){
  const c=car,cd=c.cd;let L;
  /* roof */
  if((L=up.tramp)&&t&&ready('tramp',nm('tramp','t')/ra)){const n=nm('tramp','n'),W=wide('tramp'),z=local(geo.roof,0);for(let i=0;i<n;i++){const a=Math.atan2(t.y-z[1],t.x-z[0])+(n>1?(i?.5:-.5):rnd(-.2,.2));tramps.push({x:z[0],y:z[1],vx:Math.cos(a)*350+c.vx*.35,vy:Math.sin(a)*350+c.vy*.35,l:3.2,t:0,r:[0,30,30,41,41][L]*(.7+.3*A)*W,d:nm('tramp','d'),hc:cols('tramp')})}while(tramps.length>12)tramps.shift();sfx.boing()}
  if((L=up.cat)&&ready('cat',nm('cat','t')/ra)){const W=wide('cat');const o=alive().filter(e=>!e.dead&&e.k!=='llama'&&hyp(e.x-c.x,e.y-c.y)<480*A);if(o.length)for(let i=0;i<(L===3?2:1);i++){const e=i?pick(o):crowd(480*A)||pick(o);paw(e.x+e.vx*.28,e.y+e.vy*.28,[0,92,98,110,114][L]*A*W,nm('cat','d'),'cat')}else cd.cat=.2}
  /* bonnet: keeps time with the band */
  if((L=up.doof)&&ready('doof',nm('doof','t')/ra)){c.beat=(c.beat||0)+1;const drop=L>3||L>2&&c.beat%4===0,r=nm('doof','a')*A*wide('doof')*(drop&&L<4?1.4:1),d=nm('doof','d')*(drop&&L<4?2:1);let any=false;c.pump=drop?1.7:1;
    for(const e of alive()){if(e.dead||e.k==='llama')continue;const q=hyp(e.x-c.x,e.y-c.y)||1;if(q<r+e.r){any=true;hit(e,d,'doof');if(!e.boss){const v=drop?420:230;e.vx+=(e.x-c.x)/q*v;e.vy+=(e.y-c.y)/q*v;if(drop)e.daze=S.t+.5}}}
    if(drop)for(const h of hexes)if(hyp(h.x-c.x,h.y-c.y)<r)h.l=0;if(any){ring(c.x,c.y,drop?'#ff9ac0':'#c8ff6a',r);if(fuse.doof)ring(c.x,c.y,FC[fuse.doof[c.beat%fuse.doof.length].k],r*.72);sfx.bass(drop)}}
  /* nose */
  if(L=up.vac){const n=local(geo.nose+8,0),rg=nm('vac','a')*A*wide('vac'),cap=[0,5,7,12,12][L];c.ammo=c.ammo||0;c.suck=false;
    for(const e of foes){if(e.dead||e.k==='llama'||e.air>0)continue;const dx=n[0]-e.x,dy=n[1]-e.y,d=hyp(dx,dy)||1;if(d>rg||Math.abs(angd(Math.atan2(e.y-c.y,e.x-c.x),c.a))>.8)continue;c.suck=true;const k=(heavy(e)?.2:1)*(1.25-d/rg)*[0,2600,3100,3300,3400][L]*dt;e.vx+=dx/d*k;e.vy+=dy/d*k;
      if(d<e.r+18&&!(e.vc>S.t)){e.vc=S.t+.2;hit(e,[0,34,42,54,54][L],'vac');if(e.dead){c.ammo=Math.min(cap,c.ammo+1);sfx.gulp()}}}
    if(c.ammo>0&&t&&ready('vacs',(L>2?.8:.24)/ra)){const m=L>2?c.ammo:1;for(let i=0;i<m;i++){const a=c.ga+(i-(m-1)/2)*.15;shots.push(trim('vac',{k:'j',x:n[0],y:n[1],vx:Math.cos(a)*760+c.vx*.3,vy:Math.sin(a)*760+c.vy*.3,a,l:.72*(.8+.2*A),d:nm('vac','d'),p:1,r:9,src:'vac',w:R()*6}))}c.ammo-=m;sfx.thunk()}
    if(L>3&&t&&ready('hole',2.3/ra)){const e=crowd(480*A)||t;hole(e.x,e.y,205*A*wide('vac'),1.5,70)}}
  /* sides */
  if((L=up.jandal)&&t&&ready('jandal',nm('jandal','t')/ra)){const n=nm('jandal','n'),done=new Set();for(let i=0;i<n;i++){const z=local(rnd(-10,10),(i%2?1:-1)*geo.sy),e=nearest(470*A,c.x,c.y,done)||t;done.add(e);throwJ(z[0],z[1],e,nm('jandal','d'),[0,0,0,3,4][L])}sfx.whip()}
  if(up.jandal>3&&t&&ready('jj',1.5/ra)){const e=crowd(480*A)||t;paw(e.x+e.vx*.3,e.y+e.vy*.3,150*A*wide('jandal'),115,'jandal','jandal')}
  if((L=up.bins)&&ready('bins',nm('bins','t')/ra)){const n=nm('bins','n');for(let i=0;i<n;i++){const s=n>1?(i?1:-1):(c.bs=-(c.bs||1)),z=local(-4,s*(geo.sy+12));bin(z[0],z[1],c.a+s*1.1,nm('bins','d'),2.9,L>2)}sfx.roll()}
  /* tail: a heavy thing on a chain */
  if(L=up.ball){const h=local(geo.tail-6,0),b=c.wb||(c.wb={x:h[0]-Math.cos(c.a)*50,y:h[1]-Math.sin(c.a)*50,vx:0,vy:0}),W=wide('ball'),len=[0,88,92,132,142][L]*(.6+.4*W),r=[0,20,25,30,52][L]*W;b.vx*=1-.9*dt;b.vy*=1-.9*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;const dx=b.x-h[0],dy=b.y-h[1],d=hyp(dx,dy)||1;
    if(d>len){const nx=dx/d,ny=dy/d,pull=(d-len)*9;b.x=h[0]+nx*len;b.y=h[1]+ny*len;const v=(b.vx-c.vx)*nx+(b.vy-c.vy)*ny;if(v>0){b.vx-=nx*v;b.vy-=ny*v}b.vx-=nx*pull*dt*60*.12;b.vy-=ny*pull*dt*60*.12}b.h=h;b.r=r;
    const v=hyp(b.vx,b.vy);if(v>1500){b.vx*=1500/v;b.vy*=1500/v}if(v>120)for(const e of alive()){if(e.dead||e.k==='llama'||e.wc>S.t||e.air>0)continue;if(hyp(e.x-b.x,e.y-b.y)<e.r+r){e.wc=S.t+.22/haste('ball');hit(e,Math.min(900,v)*nm('ball','d')/600,'ball');if(!e.boss){e.vx+=b.vx*.7;e.vy+=b.vy*.7}sfx.clang();S.shake=Math.max(S.shake,3)}}
    if(L>3&&v>80&&ready('wbf',.09)){fires.push({x:b.x,y:b.y,l:1.6,m:2.9,d:80,ph:R()*9,big:true,src:'ball'});if(fires.length>170)fires.shift()}}
  /* sky */
  if(L=up.ufo){const u=c.ufo||(c.ufo={x:c.x,y:c.y-120,t:0});u.t+=dt;const k=Math.min(1,4*dt);u.x+=(c.x+Math.cos(u.t*.9)*70-u.x)*k;u.y+=(c.y-118+Math.sin(u.t*1.7)*14-u.y)*k;
    if(ready('ufo',nm('ufo','t')/ra)){const n=nm('ufo','n'),done=new Set(),busy={has:q=>done.has(q)||heavy(q)||q.air>0};let got=0;for(let i=0;i<n;i++){const e=nearest(430*A,u.x,u.y+60,busy);if(!e)break;done.add(e);const o=nearest(420,e.x,e.y,{has:q=>q===e||done.has(q)});if(launch(e,1,o?o.x+o.vx*.5:e.x+rnd(-90,90),o?o.y+o.vy*.5:e.y+rnd(-90,90),'ufo',nm('ufo','d'))){e.ufo=1;got++}}
      if(got)sfx.beam();else{const b=nearest(460*A);if(b){beams.push({k:'rail',x:u.x,y:u.y+6,a:Math.atan2(b.y-u.y,b.x-u.x),len:hyp(b.x-u.x,b.y-u.y),w:7,l:.22,m:.22});hit(b,[0,34,40,60,110][L],'ufo');sfx.beam()}else cd.ufo=.25}}}
  if(c.pump>0)c.pump=Math.max(0,c.pump-dt*5)}

function stepArsenal(dt){
  for(const q of tramps){q.t+=dt;q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z=Math.abs(Math.sin(q.t*5.4))*30;q.vx*=1-.18*dt;q.vy*=1-.18*dt;
    for(const e of alive()){if(e.dead||e.k==='llama'||e.air>0||e.tq>S.t||hyp(e.x-q.x,e.y-q.y)>e.r+q.r)continue;e.tq=S.t+.5;if(!launch(e,.85,e.x+q.vx*.5+rnd(-110,110),e.y+q.vy*.5+rnd(-110,110),'tramp',q.d))hit(e,q.d,'tramp');q.sq=.2;sfx.boing()}
    if(q.t>.7&&!car.dead&&car.lift<1.15&&!(car.tq>S.t)&&hyp(car.x-q.x,car.y-q.y)<q.r+22){car.tq=S.t+1.5;car.lift=1.75;car.boost=Math.max(car.boost,.5);q.sq=.3;sfx.boing();pop('Boing',car.x,car.y-50,'#7fd0ff',34)}if(q.sq>0)q.sq-=dt}
  tramps=tramps.filter(q=>q.l>0);
  for(const p of paws){p.t+=dt;if(!p.hit&&p.t>p.w){p.hit=true;S.shake=Math.max(S.shake,p.hurts?9:4);p.kind==='jandal'?sfx.slap():sfx.thud();ring(p.x,p.y,'#fff1d0',p.r);for(let i=0;i<6;i++)parts.push({k:'puff',x:p.x+rnd(-p.r,p.r)*.8,y:p.y+rnd(-p.r,p.r)*.6,vx:rnd(-90,90),vy:rnd(-90,90),r:rnd(9,17),l:.36,m:.36,c:'#e6e4ea'});
      for(const e of alive())if(!e.dead&&e.k!=='llama'&&hyp(e.x-p.x,e.y-p.y)<p.r+e.r*.6){hit(e,p.d,p.src);if(!e.boss){e.vx+=p.s*640;e.vy+=rnd(-200,200)}}if(p.hurts&&hyp(car.x-p.x,car.y-p.y)<p.r*.86)hurtCar(p.hurts,'a very large cat')}}
  paws=paws.filter(p=>p.t<p.w+.55);
  for(const b of rolls){b.l-=dt;const e0=nearest(270,b.x,b.y);if(e0){const d=hyp(e0.x-b.x,e0.y-b.y)||1;b.vx+=(e0.x-b.x)/d*950*dt;b.vy+=(e0.y-b.y)/d*950*dt}const v=hyp(b.vx,b.vy)||1,w=clamp(v,270,440);b.vx*=w/v;b.vy*=w/v;b.x+=b.vx*dt;b.y+=b.vy*dt;b.a+=w/b.r*dt*.7*(b.vx<0?-1:1);
    for(const e of alive()){if(e.dead||e.k==='llama'||e.bq>S.t||e.air>0||hyp(e.x-b.x,e.y-b.y)>e.r+b.r)continue;e.bq=S.t+.22;hit(e,b.d+b.n*3,b.src);if(e.dead){b.n++;b.r=Math.min(46,b.r+2.2)}else if(!e.boss){e.vx+=b.vx*.5;e.vy+=b.vy*.5}}
    if(b.l<=0){if(b.pop)blast(b.x,b.y,b.r*2.3+22,34+b.n*5,b.src);else parts.push({k:'puff',x:b.x,y:b.y,vx:0,vy:0,r:b.r,l:.34,m:.34,c:'#5fae3c'})}}
  rolls=rolls.filter(b=>b.l>0);
  for(const h of holes){h.l-=dt;for(const e of foes){if(e.dead||e.k==='llama'||e.air>0)continue;const dx=h.x-e.x,dy=h.y-e.y,d=hyp(dx,dy)||1;if(d>h.r)continue;const k=(heavy(e)?.2:1)*2600*dt;e.vx+=dx/d*k-dy/d*k*.35;e.vy+=dy/d*k+dx/d*k*.35;if(d<54)hit(e,h.d*dt*2.4,h.src)}if(boss)for(const b of bossParts())if(hyp(b.x-h.x,b.y-h.y)<b.r+50)hit(b,h.d*dt*1.6,h.src);if(h.l<=0)blast(h.x,h.y,h.r*.5,h.d*.7,h.src)}
  holes=holes.filter(h=>h.l>0)}

/* what each flavour does when a cooked weapon lands a hit: x, y is where, e is who, v is how strong */
const spr=(s,x,y,l=.4,k=1,rot=0,o)=>parts.push({k:'spr',s,x,y,vx:0,vy:0,l,m:l,z:k,rot,...o});
const near=(x,y,r,fn)=>{for(const e of alive())if(!e.dead&&e.k!=='llama'){const d=hyp(e.x-x,e.y-y);if(d<r+e.r)fn(e,d||1)}};
const PCD={guns:.55,tesla:.5,rail:.7,llama:.8,teeth:.45,horns:.6,eyes:.7,tent:.4,blades:.9,fire:.3,jet:.7,pies:.6,halo:.6,pigeon:.6,tramp:.45,cat:.9,doof:.55,vac:1.6,jandal:.5,bins:1.1,ball:.35,ufo:.7};
const PAY={
  guns(x,y,e,v){for(let i=0,o=R()*TAU;i<6;i++){const a=o+i*TAU/6;shots.push({k:'b',x,y,vx:Math.cos(a)*720,vy:Math.sin(a)*720,a,l:.42,d:12*v,p:0,r:5,last:e,src:'guns'})}sfx.gun()},
  tesla(x,y,e,v){const done=new Set([e]);let q=e;for(let i=0;i<3;i++){const o=nearest(190,q.x,q.y,done);if(!o)break;done.add(o);bolts.push({x0:q.x,y0:q.y,x1:o.x,y1:o.y,l:.18});hit(o,20*v,'tesla');q=o}hit(e,10*v,'tesla');sfx.zap()},
  rail(x,y,e,v){const o=nearest(420,x,y,{has:q=>q===e}),a=o?Math.atan2(o.y-y,o.x-x):R()*TAU;beams.push({k:'rail',x,y,a,len:460,w:6,l:.18,m:.18});along(x,y,a,460,9,q=>hit(q,26*v,'rail'));if(every('rail2',160))sfx.rail()},
  llama(x,y,e,v){spr(SP.roofLlama,x,y-26,.55,1.15);const done=new Set();for(let i=0;i<2;i++){const o=nearest(340,x,y,done);if(!o)break;done.add(o);const a=Math.atan2(o.y-y+30,o.x-x);beams.push({k:'eye',x,y:y-30,a,len:380,w:5,l:.26,m:.26});along(x,y-30,a,380,8,q=>hit(q,24*v,'llama'))}if(every('llz',220))sfx.laser()},
  teeth(x,y,e,v){spr(SP.bite,x,y,.32,1.1,R()*.6-.3,{snap:1});hit(e,44*v,'teeth');heal(.7);if(every('nom',240)){sfx.chomp();if(R()<.25)pop('Nom',x,y-24,'#ff9ac0',22)}},
  horns(x,y,e,v){blast(x,y,82,36*v,'horns')},
  eyes(x,y,e,v){for(let i=0;i<3;i++){const a=R()*TAU;shots.push({k:'t',x,y,vx:Math.cos(a)*260,vy:Math.sin(a)*260,a,l:1.6,d:15*v,p:0,r:7,h:1,last:e,src:'eyes'})}sfx.tear()},
  tent(x,y,e,v){if(e.boss||e.dead)near(x,y,60,q=>hit(q,26*v,'tent'));else{const o=nearest(420,x,y,{has:z=>z===e}),a=o?Math.atan2(o.y-y,o.x-x):R()*TAU;e.th=S.t+.55;e.vx=Math.cos(a)*820;e.vy=Math.sin(a)*820}spr(SP.grab,x,y,.36,1,R()*TAU)},
  blades(x,y,e,v){const a=R()*TAU;shots.push({k:'s',x,y,vx:Math.cos(a)*560,vy:Math.sin(a)*560,l:1.7,t:0,d:22*v,r:21,src:'blades'});sfx.saw()},
  fire(x,y,e,v){for(let i=0;i<3;i++)fires.push({x:x+rnd(-20,20),y:y+rnd(-20,20),l:1.7,m:2.9,d:40*v,ph:R()*9,src:'fire'});if(fires.length>170)fires.splice(0,fires.length-170)},
  jet(x,y,e,v){ring(x,y,'#bfe4ff',120);near(x,y,120,(q,d)=>{hit(q,20*v,'jet');if(!q.boss){const dx=q.x-car.x,dy=q.y-car.y,l=hyp(dx,dy)||1;q.vx+=dx/l*700;q.vy+=dy/l*700}});if(every('jet2',200))sfx.boost()},
  pies(x,y,e,v){bombs.push({x:x+rnd(-16,16),y:y+rnd(-16,16),vx:rnd(-90,90),vy:rnd(-90,90),t:0,r:84,d:36*v,k:.85,mini:true,src:'pies'});if(bombs.length>26)bombs.shift();sfx.plop()},
  halo(x,y,e,v){ring(x,y,'#ffd84a',130);near(x,y,112,q=>hit(q,22*v,'halo'));for(const h of hexes)if(hyp(h.x-x,h.y-y)<130)h.l=0;if(every('holy',300))tone(1046,1046,.4,'triangle',.05,0,true)},
  pigeon(x,y,e,v){spr(SP.mine||SP.pigeon[0],x-e.f*8,y-18,.34,.92,0,{fx:e.x<car.x?-1:1,dive:1});hit(e,50*v,'pigeon');if(!e.boss){const a=Math.atan2(y-car.y,x-car.x);e.vx+=Math.cos(a)*560;e.vy+=Math.sin(a)*560}sfx.bonk();if(R()<.1)pop('Gains',x,y-24,'#7fd0ff',20)},
  tramp(x,y,e,v){if(!launch(e,.8,x+rnd(-130,130),y+rnd(-130,130),'tramp',38*v))hit(e,34*v,'tramp');sfx.boing()},
  cat(x,y,e,v){paw(x,y,88,58*v,'cat')},
  doof(x,y,e,v){ring(x,y,'#ff9ac0',150);near(x,y,132,(q,d)=>{hit(q,18*v,'doof');if(!q.boss){q.vx+=(q.x-x)/d*330;q.vy+=(q.y-y)/d*330;q.daze=S.t+.4}});sfx.bass(true)},
  vac(x,y,e,v){hole(x,y,135,.95,46*v)},
  jandal(x,y,e,v){const o=nearest(380,x,y,{has:q=>q===e})||e;throwJ(x,y,o,24*v,1);shots[shots.length-1].last=e;sfx.whip()},
  bins(x,y,e,v){bin(x,y,Math.atan2(y-car.y,x-car.x)+rnd(-.4,.4),24*v,1.9,false);sfx.roll()},
  ball(x,y,e,v){hit(e,34*v,'ball');spr(SP.wball,x,y,.26,1);if(!e.boss){const a=Math.atan2(y-car.y,x-car.x);e.th=S.t+.4;e.vx=Math.cos(a)*760;e.vy=Math.sin(a)*760}sfx.clang()},
  ufo(x,y,e,v){const o=nearest(400,x,y,{has:q=>q===e});if(launch(e,.9,o?o.x:x+rnd(-90,90),o?o.y:y+rnd(-90,90),'ufo',44*v)){e.ufo=2;sfx.beam()}else hit(e,36*v,'ufo')}};
function infuse(list,src,e){for(const p of list){const k='z'+src+p.k;if(car.cd[k]>0)continue;car.cd[k]=PCD[p.k]/haste(src);inPay=true;payK=1+.3*(list.length-1);PAY[p.k](e.x,e.y,e,p.v);inPay=false}}
