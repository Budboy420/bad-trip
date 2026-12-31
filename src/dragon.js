/* ---------- Breath Test: a space dragon running a checkpoint ---------- */
const bossParts=()=>!boss?[]:boss.parts?boss.parts():boss.kind==='dragon'?[...boss.segs,boss.head].filter(b=>!b.dead):[boss.ang,boss.dem].filter(b=>!b.dead);
const GAP=62,CONE=.4,REACH=640;
function dragonIn(){const n=9,d=Math.min(520,Math.max(vw(),vh())*.42),x=car.x,y=car.y-d,m=bossM(),mk=(hp,r,o)=>({boss:1,x,y,vx:0,vy:0,hp:hp*m,max:hp*m,r,t:R()*9,stun:0,hit:0,hc:0,f:1,...o});
  boss={kind:'dragon',x:car.x,y:car.y,r:790,t:0,add:10,pie:13,m,trail:[],head:mk(2500,54,{n:'Dragon',k:'head',a:Math.PI/2,st:'cruise',cd:2.6,tm:0,aa:0,sd:1,open:0}),segs:[...Array(n)].map((_,i)=>mk(400,i>n-3?27:36,{k:'seg',i,d:(i+1)*GAP,a:Math.PI/2}))};
  for(let i=0;i<(n+3)*GAP/6;i++)boss.trail.push([x,y-i*6]);heal(35);say('He is flammable. Get him to breathe on his own tail.',6)}
/* is a point inside the fire? */
const inFire=(h,x,y,k=1)=>{const dx=x-h.x,dy=y-h.y,d=hyp(dx,dy);return d<REACH*k&&Math.abs(angd(Math.atan2(dy,dx),h.aa))<CONE+18/Math.max(60,d)};
function stepDragon(dt){const B=boss,h=B.head,live=B.segs.filter(s=>!s.dead),bare=!live.length,rage=1+(1-live.length/B.segs.length)*.55;
  B.pie-=dt;if(B.pie<0){B.pie=16;if(car.hp<car.max*.7){const a=R()*TAU;pies.push({x:B.x+Math.cos(a)*rnd(100,500),y:B.y+Math.sin(a)*rnd(100,500),t:0})}}
  B.add-=dt;if(B.add<0){B.add=9;for(let i=0;i<4&&foes.length<8;i++)addFoe('mower',...edge())}
  h.t+=dt;h.hit-=dt;h.open=Math.max(0,h.open-dt);
  if(!h.dead){const dx=car.x-h.x,dy=car.y-h.y,d=hyp(dx,dy)||1,ca=Math.atan2(dy,dx);let v=0,tn=0,want=h.a;
    if(h.st==='cruise'){/* swims round you, then has a go */
      const q=Math.atan2(h.y-car.y,h.x-car.x)+h.sd*.75,rr=bare?250:330;let tx=car.x+Math.cos(q)*Math.min(rr,vw()*.36),ty=car.y+Math.sin(q)*Math.min(rr,vh()*.36);const ed=hyp(tx-B.x,ty-B.y),lim=B.r-70;if(ed>lim){tx=B.x+(tx-B.x)/ed*lim;ty=B.y+(ty-B.y)/ed*lim}want=Math.atan2(ty-h.y,tx-h.x)+Math.sin(h.t*2.3)*.35;v=350*rage;tn=2.7;h.cd-=dt;
      if(h.cd<0){const r=R();h.st=r<.52||!h.last?'breathe0':r<.8?'charge0':'spit';if(h.st===h.was)h.st=h.st==='breathe0'?'charge0':'breathe0';h.was=h.st;h.last=1;h.tm=h.st==='breathe0'?1.15:h.st==='charge0'?.8:.5;h.aa=ca;h.st==='spit'?0:h.st==='breathe0'?sfx.inhale():sfx.growl()}}
    else if(h.st==='breathe0'){h.tm-=dt;v=70;if(h.tm>.32)h.aa+=angd(ca,h.aa)*Math.min(1,6*dt);want=h.aa;tn=7;h.open=.2;if(h.tm<=0){h.st='breathe';h.tm=1.7;h.b=0;sfx.fire()}}
    else if(h.st==='breathe'){h.tm-=dt;h.b=Math.min(1,h.b+dt*4);v=50;h.open=.2;h.aa+=clamp(angd(ca,h.aa),-1,1)*.95*rage*dt;want=h.aa;tn=9;if(every('fire2',420))sfx.fire();S.shake=Math.max(S.shake,4);
      if(!car.dead)for(const o of[-24,24]){const p=local(o,0);if(inFire(h,p[0],p[1],h.b)){hurtCar(11,'a breath test');break}}
      for(const e of foes)if(!e.dead&&e.k!=='llama'&&inFire(h,e.x,e.y,h.b))hit(e,280*dt,'other');
      for(const s of live)if(inFire(h,s.x,s.y,h.b)&&s.i>1){hitBoss(s,430*B.m*dt,'other');if(every('ow',650)){pop(pick(['Over the limit!','Ow!','That\u2019s me!','Hot!']),s.x,s.y-50,'#ffd84a',38);sfx.bonk()}if(R()<dt*14)parts.push({k:'puff',x:s.x+rnd(-24,24),y:s.y+rnd(-24,24),vx:0,vy:-60,r:rnd(10,20),l:.4,m:.4,c:pick(['#ff7a2a','#ffd84a'])})}
      if(h.tm<=0){h.st='cruise';h.cd=rnd(1.8,2.6)/rage;h.sd=R()<.5?-1:1}}
    else if(h.st==='charge0'){h.tm-=dt;v=90;if(h.tm>.28)h.aa+=angd(Math.atan2(car.y+car.vy*.15-h.y,car.x+car.vx*.15-h.x),h.aa)*Math.min(1,8*dt);want=h.aa;tn=8;if(h.tm<=0){h.st='charge';h.tm=.85;sfx.rev()}}
    else if(h.st==='charge'){h.tm-=dt;v=980;want=h.aa;tn=12;if(h.tm<=0||hyp(h.x-B.x,h.y-B.y)>B.r-30&&(h.x-B.x)*h.vx+(h.y-B.y)*h.vy>0){h.st='cruise';h.cd=rnd(1.5,2.3)/rage;h.sd=R()<.5?-1:1}}
    else if(h.st==='spit'){h.tm-=dt;v=160;want=ca;tn=2;if(h.tm<=0){const src=live.length?live:[h];src.forEach((s,i)=>{for(const o of live.length?[0]:[-.6,-.3,0,.3,.6]){const a=Math.atan2(car.y-s.y,car.x-s.x)+o+rnd(-.16,.16);hexes.push({k:'ball',x:s.x,y:s.y,vx:Math.cos(a)*270,vy:Math.sin(a)*270,a,l:3.2,d:8,r:10,own:h,by:'a dragon in uniform'})}});sfx.gun();hiss(.2,.12,'lowpass',900,200);h.st='cruise';h.cd=rnd(1.6,2.4)/rage}}
    h.a+=clamp(angd(want,h.a),-tn*dt,tn*dt);const k=Math.min(1,(h.st==='charge'?14:5)*dt);h.vx+=(Math.cos(h.a)*v-h.vx)*k;h.vy+=(Math.sin(h.a)*v-h.vy)*k;h.x+=h.vx*dt;h.y+=h.vy*dt;h.f=Math.cos(h.a)<0?-1:1;
    const T=B.trail,l=T[0];if(hyp(h.x-l[0],h.y-l[1])>5)T.unshift([h.x,h.y]);if(T.length>260)T.length=260}
  /* the rest of him follows, and closes up when a bit goes missing */
  let i=0,acc=0,j=0;const T=B.trail;for(const s of B.segs){if(s.dead)continue;s.t+=dt;s.hit-=dt;s.d+=((i+1)*GAP+8-s.d)*Math.min(1,3*dt);i++;while(j<T.length-1){const q=hyp(T[j+1][0]-T[j][0],T[j+1][1]-T[j][1]);if(acc+q>=s.d)break;acc+=q;j++}const p=T[j],q=T[Math.min(T.length-1,j+1)],w=hyp(q[0]-p[0],q[1]-p[1])||1,f=clamp((s.d-acc)/w,0,1);s.x=lerp(p[0],q[0],f);s.y=lerp(p[1],q[1],f);s.a+=angd(Math.atan2(p[1]-q[1],p[0]-q[0]),s.a)*Math.min(1,14*dt)}
  /* running into him */
  for(const b of bossParts()){const q=carGap(b.x,b.y);if(q.d>=b.r*.8||car.dead)continue;const charge=b===h&&h.st==='charge';if(charge){if(hurtCar(18,'a dragon in uniform'))pop('Bonk',car.x,car.y-40,'#c9a2ff',34);car.vx+=h.vx*.6;car.vy+=h.vy*.6;car.w+=rnd(-6,6);continue}
    const v=car.vx*q.nx+car.vy*q.ny;if(v>0){if(v>170&&!(b.rc>S.t)){b.rc=S.t+.4;hit(b,26+v*.12+[0,60,110,190,190][up.teeth],up.teeth?'teeth':'ram');sfx.bonk();S.shake=Math.max(S.shake,6)}car.vx-=q.nx*v*1.35;car.vy-=q.ny*v*1.35}else{car.x-=q.nx*2;car.y-=q.ny*2}}}
function downSeg(b){b.dead=true;freeze(.05);burst(b.x,b.y,1.1);spill(b.x,b.y,2);for(let i=0;i<5;i++)goos.push({x:b.x,y:b.y,vx:rnd(-240,240),vy:rnd(-240,240),t:0});S.shake=Math.max(S.shake,9);const n=boss.segs.filter(s=>!s.dead).length;if(!n){banner('Just the head left','Your weapons work properly now')}}
