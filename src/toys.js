/* ---------- Mum's list: anything worth counting goes through ev ---------- */
const task=q=>q.g?{t:MORE[q.g[0]][1].replace('{n}',q.g[1]),k:MORE[q.g[0]][0],n:q.g[1],r:q.r}:ERRANDS.find(e=>e.id===q.id);
function topUp(){save.list=save.list.filter(task);save.later=save.later||[];while(save.list.length<3){const free=e=>!save.did.includes(e.id)&&!save.list.some(q=>q.id===e.id),e=ERRANDS.find(e=>free(e)&&!save.later.includes(e.id))||ERRANDS.find(free);
    if(e){save.later=save.later.filter(i=>i!==e.id);save.list.push({id:e.id,p:0})}else{const used=save.list.map(q=>q.g&&q.g[0]),i=pick(MORE.map((_,i)=>i).filter(i=>!used.includes(i))),z=Math.min(2,save.n/6|0);save.n++;save.list.push({id:'more'+save.n,g:[i,MORE[i][2][z]],p:0,r:save.n%2?{c:25+15*z,t:1}:{c:15+10*z,b:1}})}}}
const THANKS=['Mum: ta love x','Mum: knew you could x','Mum: good one love x','Mum: thats my favourite clone x'];
function ev(k,n=1){if(S.mode==='title')return;const run=S.tally[k]=(S.tally[k]||0)+n;for(const q of save.list){if(q.ok)continue;const e=task(q);if(!e||e.k!==k)continue;q.p=e.best?Math.max(q.p,n):e.one?Math.max(q.p,run):q.p+n;
    if(q.p>=e.n){q.p=e.n;q.ok=1;store();sfx.msg();if(S.mode==='play')say(pick(THANKS))}}}

/* kills in a row */
const ROWS={25:3,50:5,150:10,250:15,400:20,600:30};
function streak(){S.chain=S.chainT>S.t?S.chain+1:1;S.chainT=S.t+2.3;ev('streak',S.chain);const n=S.chain;if(ROWS[n]&&!S.rows.includes(n)){S.rows.push(n);spill(car.x,car.y-30,ROWS[n]);pop(n+' in a row',car.x,car.y-64,'#ffd84a',34);sfx.pie()}
  if((n===100||n===300)&&!S.rows.includes(n)){S.rows.push(n);pop(n+' in a row',car.x,car.y-64,'#ffd84a',38);dropIn('bin')}}
const spill=(x,y,n)=>{for(let i=0;i<n;i++)coins.push({x,y,vx:rnd(-330,330),vy:rnd(-330,330),v:1,t:R()*6})};

/* ---------- Things to find on the road ---------- */
let cones=[],cams=[],items=[],falls=[],herd=[];
/* somewhere just off to the side of where the car is heading */
const ahead=(d,w=0)=>{const sp=hyp(car.vx,car.vy),a=(sp>90?Math.atan2(car.vy,car.vx):car.a)+rnd(-w,w);return[car.x+Math.cos(a)*d,car.y+Math.sin(a)*d,a]};
function dropIn(k,x,y,z=780){if(x==null){const p=ahead(rnd(380,500),1.1);x=p[0];y=p[1]}items.push({k,x,y,z,t:0,life:k==='gbin'?999:k==='oven'?70:60,s:R()*9})}
function coneRun(){const[x0,y0,a]=ahead(520),b=pick([.13,-.13,.17,-.17]),g={n:9,got:0,t:0,l:26};let x=x0,y=y0,q=a-b*2;for(let i=0;i<9;i++){cones.push({x,y,g,vx:0,vy:0,z:0,vz:0,rot:0,sp:0,i});q+=b;x+=Math.cos(q)*86;y+=Math.sin(q)*86}}
function camUp(){const sp=hyp(car.vx,car.vy);if(sp<200)return;const n=Math.round((car.x-wobX(car.y))/RL),dv=Math.abs(car.x-wobX(car.y)-n*RL),m=Math.round((car.y-wobY(car.x))/RM),dh=Math.abs(car.y-wobY(car.x)-m*RM),s=R()<.5?-1:1;let x,y;
  if(dv<dh){y=car.y+Math.sign(car.vy||-1)*rnd(950,1250);x=wobX(y)+n*RL+s*(ROAD+52)}else{x=car.x+Math.sign(car.vx||1)*rnd(950,1250);y=wobY(x)+m*RM+s*(ROAD+52)}cams.push({x,y,t:0,f:0})}
const KMH=.162,LIMIT=100;

function stepToys(dt){const c=car,sp=hyp(c.vx,c.vy);
  /* what falls out of the sky, lands, and waits for you */
  for(const q of items){q.t+=dt;if(q.z>0){q.z-=1000*dt;if(q.z<=0){q.z=0;q.t=0;S.shake=Math.max(S.shake,8);sfx.thud();if(q.k==='oven')sfx.hum();wave(q.x,q.y,22);near(q.x,q.y,130,e=>hit(e,55,'ram'));for(let i=0;i<8;i++)parts.push({k:'puff',x:q.x+rnd(-40,40),y:q.y+20+rnd(-14,14),vx:rnd(-150,150),vy:rnd(-60,20),r:rnd(10,20),l:.45,m:.45,c:'#c9cbd6'})}continue}
    q.life-=dt;if(q.life<0){q.gone=true;parts.push({k:'puff',x:q.x,y:q.y,vx:0,vy:0,r:34,l:.4,m:.4,c:'#fff1d0'});continue}
    if(S.mode==='play'&&!c.dead&&c.lift<1.3&&carGap(q.x,q.y).d<36){q.gone=true;q.k==='oven'?openOven():openBin(q.k==='gbin'?'gold':'run');break}}
  items=items.filter(q=>!q.gone&&hyp(q.x-c.x,q.y-c.y)<3400);
  /* road cones */
  const G=new Set();for(const q of cones){G.add(q.g);if(q.down){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=1-1.1*dt;q.vy*=1-1.1*dt;q.vz-=900*dt;q.z+=q.vz*dt;q.rot+=q.sp*dt;if(q.z<0){q.z=0;q.vz*=-.4;q.sp*=.6;q.vx*=.7;q.vy*=.7}q.l-=dt;if(q.z<50&&hyp(q.vx,q.vy)>160)for(const e of foes)if(!e.dead&&e.k!=='llama'&&!(e.cq>S.t)&&hyp(e.x-q.x,e.y-q.y)<e.r+18){e.cq=S.t+.4;hit(e,34,'ram');q.vx*=.6;q.vy*=.6}continue}
    if(!c.dead&&c.lift<1.3&&Math.abs(q.x-c.x)<90&&Math.abs(q.y-c.y)<90&&carGap(q.x,q.y).d<17){const g=q.g;q.down=true;q.l=1.6;q.vx=c.vx*1.15+rnd(-90,90);q.vy=c.vy*1.15+rnd(-90,90);q.vz=rnd(230,330);q.sp=rnd(-14,14);if(!g.got)g.t=6.5;g.got++;sfx.cone(g.got);ev('cone');
      if(g.got===g.n){spill(q.x,q.y,8);for(let i=0;i<14;i++)goos.push({x:q.x,y:q.y,vx:rnd(-240,240),vy:rnd(-240,240),t:0});pop('The lot!',c.x,c.y-56,'#ffd84a',42);sfx.win();ev('conerun');if(R()<.35)dropIn('bin')}else pop(g.got+' of '+g.n,c.x,c.y-50,'#ff9d4a',24+g.got)}}
  for(const g of G){g.l-=dt;if(g.got&&g.got<g.n){g.t-=dt;if(g.t<=0)g.off=true}if(g.l<0&&!g.got)g.off=true}
  cones=cones.filter(q=>{if(q.down)return q.l>0;if(q.g.off){parts.push({k:'puff',x:q.x,y:q.y,vx:0,vy:0,r:15,l:.3,m:.3,c:'#ff7a2a'});return false}return true});
  /* speed cameras: they pay you */
  for(const q of cams){q.t+=dt;if(q.f>0)q.f-=dt;const d=hyp(q.x-c.x,q.y-c.y);if(d>2600)q.gone=true;if(!q.done&&d<250&&!c.dead&&sp*KMH>LIMIT){q.done=true;q.f=.5;sfx.snap();S.flash=[1,1,1,calm?.25:.6];spill(q.x,q.y,3);ev('cam');pop(Math.round(sp*KMH)+' km/h. Lovely',c.x,c.y-54,'#fff',28)}}
  cams=cams.filter(q=>!q.gone);
  if(S.phase==='run'){S.camT-=dt;if(S.camT<0){S.camT=rnd(16,24);if(cams.length<2)camUp()}}
  /* pies and other things coming down */
  for(const q of falls){q.z-=560*dt;q.r+=dt*5;if(q.z<=0){q.gone=true;if(q.k==='bomb'){blast(q.x,q.y,92,70,'other');if(hyp(q.x-c.x,q.y-c.y)<74)hurtCar(11,'a pie')}else{pies.push({x:q.x,y:q.y,t:0,v:10});sfx.plop()}}}falls=falls.filter(q=>!q.gone);
  for(const q of herd){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x*Math.sign(q.vx)>q.end*Math.sign(q.vx))q.gone=true;for(const e of foes)if(!e.dead&&e.k!=='llama'&&!(e.lq>S.t)&&hyp(e.x-q.x,e.y-q.y)<e.r+30){e.lq=S.t+.5;hit(e,90,'other');launch(e,.7,e.x+q.vx*.4,e.y+rnd(-90,90),'ram',30)}
    if(!q.hq&&!c.dead&&carGap(q.x,q.y).d<24){q.hq=true;if(!has('nod')&&hurtCar(9,'a llama crossing'))pop('Oi',c.x,c.y-44,'#fff1d0',30);c.vx+=q.vx*.6;c.w+=rnd(-4,4)}}herd=herd.filter(q=>!q.gone)}

/* ---------- Weird things that happen to everyone ---------- */
const WEIRD={
  big:{n:'You are massive',d:'Go and stand on something',T:9,tick(){car.inv=Math.max(car.inv,.3)}},
  sheep:{n:'Everyone is a sheep',d:'Run them over. They pay',T:10,on(){for(const e of foes)if(e.k==='mower'||e.k==='lob'){e.wool=1;parts.push({k:'puff',x:e.x,y:e.y,vx:0,vy:0,r:26,l:.4,m:.4,c:'#fff'})}sfx.baa()},off(){for(const e of foes)e.wool=0}},
  herd:{n:'Llama crossing',d:'They have right of way',T:8.5,on(o){o.s=R()<.5?-1:1;o.n=0;sfx.growl()},tick(dt,o){if(o.t>1.5&&o.t<7&&(o.n-=dt)<0){o.n=.2;const x=vw()/2+90;herd.push({x:cam.x-o.s*x,y:cam.y+rnd(-.5,.5)*vh(),vx:o.s*rnd(430,560),vy:rnd(-30,30),end:cam.x+o.s*(x+260),t:R()*9})}if(o.t<7.5)S.shake=Math.max(S.shake,2)}},
  rain:{n:'It is raining pies',d:'Some of them are ticking',T:9,on(o){o.n=0},tick(dt,o){if(o.t<8&&(o.n-=dt)<0){o.n=.2;const p=ahead(rnd(0,330),2.6);falls.push({k:R()<.42?'bomb':'pie',x:p[0]+rnd(-60,60),y:p[1]+rnd(-60,60),z:700,r:R()*6})}}},
  paw:{n:'Something woke up',d:'It has seen you move',T:10,on(o){o.n=.9;sfx.meow()},tick(dt,o){if(o.t<9&&(o.n-=dt)<0){o.n=.95;paw(car.x+car.vx*.6,car.y+car.vy*.6,132,150,'other','cat',.85,13)}}},
  dance:{n:'Disco emergency',d:'They can\u2019t help themselves',T:9,on(o){o.n=0},tick(dt,o){S.melt+=(1-S.melt)*dt*2;if((o.n-=dt)<0){o.n=.526;o.c=(o.c||0)+1;sfx.bass(true);if(!calm){const q=[[1,.3,.6],[.3,.9,.9],[1,.85,.3],[.6,.4,1]][o.c%4];S.flash=[...q,.17]}}}},
  twin:{n:'Another clone got out',d:'He is driving the same car',T:14,on(){S.twin={x:car.x-90,y:car.y+90,a:car.a,v:300,c:0};sfx.ufo()},off(){const q=S.twin;if(q)parts.push({k:'puff',x:q.x,y:q.y,vx:0,vy:0,r:50,l:.5,m:.5,c:'#c8ff6a'});S.twin=null}}};
function weird(k){if(S.odd||S.phase!=='run')return;if(!S.deck.length)S.deck=Object.keys(WEIRD).sort(()=>R()-.5);k=k||S.deck.pop();const w=WEIRD[k];S.odd={k,t:0};w.on&&w.on(S.odd);banner(w.n,w.d);sfx.trip();wave(car.x,car.y,34)}
const odd=k=>!!S.odd&&S.odd.k===k;
function endWeird(){if(!S.odd)return;const w=WEIRD[S.odd.k];w.off&&w.off(S.odd);S.odd=null}
function stepWeird(dt){const o=S.odd;if(o){const w=WEIRD[o.k];o.t+=dt;w.tick&&w.tick(dt,o);if(o.t>w.T||S.phase!=='run')endWeird()}
  const g=odd('big')?1.95:1;if(Math.abs(S.grow-g)>.002){S.grow+=(g-S.grow)*Math.min(1,5*dt);mods.size=mods.base*S.grow}
  const q=S.twin;if(q){const e=nearest(430),tx=e?e.x:car.x-80,ty=e?e.y:car.y+80,d=hyp(tx-q.x,ty-q.y);q.a+=clamp(angd(Math.atan2(ty-q.y,tx-q.x),q.a),-4.4*dt,4.4*dt);const v=Math.min(e?600:d*4,600);q.v+=(v-q.v)*3*dt;q.x+=Math.cos(q.a)*q.v*dt;q.y+=Math.sin(q.a)*q.v*dt;if(hyp(q.x-car.x,q.y-car.y)>900){q.x=car.x-120;q.y=car.y+120}
    if(R()<dt*30)parts.push({k:'puff',x:q.x-Math.cos(q.a)*46,y:q.y-Math.sin(q.a)*46,vx:0,vy:0,r:rnd(6,11),l:.4,m:.4,c:'#a9adbd'});for(const e of alive())if(!e.dead&&e.k!=='llama'&&!(e.nq>S.t)&&hyp(e.x-q.x,e.y-q.y)<e.r+42){e.nq=S.t+.25;hit(e,58,'ram');if(!e.boss){e.vx+=Math.cos(q.a)*500;e.vy+=Math.sin(q.a)*500}}}}
