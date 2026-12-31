/* ---------- The new beings, and how they behave ---------- */
Object.assign(KIND,{wiz:{hp:30,r:22,dmg:8,goo:3,n:'a space wizard'},wheel:{hp:64,r:30,dmg:14,goo:4,n:'a wheel with eyes'},possum:{hp:19,r:20,dmg:9,goo:2,n:'a possum'},gnome:{hp:26,r:18,dmg:6,goo:2,n:'a gnome'},
  gummy:{hp:46,r:33,dmg:11,goo:1,n:'a gummy'},ghost:{hp:24,r:22,dmg:10,goo:2,n:'someone you ran over'},elf:{hp:24,r:19,dmg:8,goo:2,n:'machine elves'},mimic:{hp:130,r:30,dmg:15,goo:7,n:'a chilly bin'},
  warlock:{hp:520,r:48,dmg:14,goo:20,n:'Warlock Paper Scissors'},mantis:{hp:470,r:46,dmg:15,goo:20,n:'human resources'},jester:{hp:500,r:44,dmg:13,goo:20,n:'the Trip Adviser'}});
Object.entries({mower:'a demon on a mower',lob:'a purple one',gold:'the manager',pigeon:'a pigeon with arms',llama:'a llama'}).forEach(([k,n])=>KIND[k].n=n);
const BITS={wiz:['#2f49c9','#ffe14a','#f4f0ff'],wheel:['#f5b52b','#fffaf0','#2f8fd0'],possum:['#8b7f86','#d9ccc4','#f0a8b8'],gnome:['#e8302e','#2f7fff','#fffaf0'],ghost:['#dfeaff','#a9bbe6','#5dff9c'],elf:ELF,mimic:['#e8382f','#fffaf0','#ff5a7a'],warlock:['#5b2bd6','#ffe14a','#f4f0ff'],mantis:['#5fc23a','#a8e85a','#fffaf0'],jester:['#e0312f','#ffd84a','#17b3ab']};
const BORN={gummy(e){e.v=R()*5|0;e.z=1},wiz(e){e.cd=rnd(1,2)},wheel(e){e.cd=rnd(1,2.2)},gnome(e){e.cd=rnd(.4,1.4)},ghost(e){e.ph=R()*4.4},mimic(e){e.hide=1},elf(e){e.v=R()*6|0}};
const HAND=['Rock','Paper','Scissors'];
const rune=(x,y,r,w,d,by,k='rune',o)=>runes.push({x,y,r,w,d,by,k,t:0,...o});
function stepRunes(dt){for(const q of runes){q.t+=dt;if(q.on||q.t<q.w)continue;q.on=true;const c=hyp(q.x-car.x,q.y-car.y);if(q.k==='rune'){ring(q.x,q.y,'#c98aff',q.r*1.2);for(let i=0;i<8;i++)parts.push({k:'spr',s:SP.star,x:q.x,y:q.y,vx:rnd(-260,260),vy:rnd(-260,260),l:.45,m:.45,z:.6,rot:R()*6});sfx.zap()}
    else{S.shake=Math.max(S.shake,q.k==='stomp'?9:6);sfx.thud();if(c<1100)burst(q.x,q.y,q.r/110);if(q.k!=='slam')near(q.x,q.y,q.r*.8,e=>{if(!e.boss&&!e.mini)hit(e,70,'other')})}
    if(c<q.r+6&&!car.dead&&hurtCar(q.d,q.by)){const l=c||1;car.vx+=(car.x-q.x)/l*330;car.vy+=(car.y-q.y)/l*330}}runes=runes.filter(q=>q.t<q.w+.3)}
const blink=(e,x,y,c='#c98aff')=>{for(let i=0;i<2;i++){parts.push({k:'puff',x:e.x,y:e.y,vx:0,vy:0,r:e.r*1.1,l:.4,m:.4,c});e.x=x;e.y=y}ring(x,y,c,e.r*2);sfx.blink()};
/* somewhere a fair way from the car, on the screen */
const about=(a,b)=>{const q=R()*TAU,r=rnd(a,b);return[car.x+Math.cos(q)*Math.min(r,vw()*.42),car.y+Math.sin(q)*Math.min(r,vh()*.38)]};
const glide=(e,tx,ty,v,k,dt)=>{const x=tx-e.x,y=ty-e.y,d=hyp(x,y)||1,s=Math.min(v,d*3);e.vx+=(x/d*s-e.vx)*Math.min(1,k*dt);e.vy+=(y/d*s-e.vy)*Math.min(1,k*dt);return d};
const calmDown=(e,dt,k=5)=>{e.vx*=1-Math.min(1,k*dt);e.vy*=1-Math.min(1,k*dt)};
const throwStar=(e,a,v=300,d=8,r=11,o)=>hexes.push({k:'star',x:e.x+Math.cos(a)*e.r,y:e.y+Math.sin(a)*e.r,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a,l:3.4,d,r,own:e,by:KIND[e.k].n,...o});
let circles=[];
/* a ring of machine elves closes in, singing. Break the ring */
function elfRing(n=7){const g0={n,r:360,rot:R()*TAU,x:car.x,y:car.y,t:0,L:[]};for(let i=0;i<n;i++){const a=g0.rot+i*TAU/n,e=addFoe('elf',car.x+Math.cos(a)*560,car.y+Math.sin(a)*560);e.g=g0;e.v=i%6;g0.L.push(e)}circles.push(g0);sfx.choir()}
function stepCircles(dt){for(const q of circles){q.t+=dt;q.rot+=dt*.75;const k=Math.min(1,1.5*dt);q.x+=(car.x-q.x)*k;q.y+=(car.y-q.y)*k;q.r=lerp(Math.min(360,vw()*.62),96,clamp((q.t-1.4)/6.5,0,1));const live=q.L.filter(e=>!e.dead);
    if(!live.length){q.off=true;spill(q.x,q.y,5);pop('They liked that',car.x,car.y-60,'#ff5ad8',32);sfx.pie();continue}if(q.t>9.5||live.length<3||S.phase!=='run'){q.off=true;for(const e of live)e.g=null;continue}
    if(q.t>1.4&&!car.dead)for(let i=0;i<q.n;i++){const a=q.L[i],b=q.L[(i+1)%q.n];if(a.dead||b.dead)continue;const x=b.x-a.x,y=b.y-a.y,t=clamp(((car.x-a.x)*x+(car.y-a.y)*y)/(x*x+y*y||1),0,1),px=a.x+x*t,py=a.y+y*t,l=hyp(car.x-px,car.y-py);if(l<20){if(hurtCar(9,'machine elves'))sfx.zap();const c=hyp(q.x-car.x,q.y-car.y)||1;car.vx+=(q.x-car.x)/c*160;car.vy+=(q.y-car.y)/c*160;break}}}
  circles=circles.filter(q=>!q.off)}
function playDead(e){e.st=9;e.hide=1;e.tm=rnd(1.9,2.7);e.vx*=.2;e.vy*=.2;e.hp=1;sfx.squeak();parts.push({k:'puff',x:e.x,y:e.y,vx:0,vy:0,r:22,l:.3,m:.3,c:'#d9ccc4'});if(every('pdead',5000))pop('Dead?',e.x,e.y-26,'#fff1d0',24)}

/* each returns true when there is nothing more to do this tick */
const AI={
  wiz(e,dt,dx,dy,d,cold){e.cd-=dt*cold;if(e.st===0){const a=Math.atan2(-dy,-dx)+.5*(e.s>4.5?1:-1);glide(e,car.x+Math.cos(a)*265,car.y+Math.sin(a)*265,235*cold,3,dt);if(e.cd<0&&d<440){e.st=1;e.tm=.8;e.q=R()<.55;if(e.q)rune(car.x+car.vx*.55,car.y+car.vy*.55,72,1.0,10,KIND.wiz.n);sfx.cast()}}
    else{calmDown(e,dt);e.tm-=dt;if(e.tm<=0){if(!e.q){const a=Math.atan2(dy+car.vy*.3,dx+car.vx*.3);for(const o of[-.24,0,.24])throwStar(e,a+o)}e.st=0;e.cd=rnd(2.2,3.6);if(R()<.7)blink(e,...about(220,310))}}},
  wheel(e,dt,dx,dy,d,cold){e.ro=(e.ro||0)+hyp(e.vx,e.vy)*dt/30*(e.vx<0?-1:1);if(e.st===0){const a=Math.atan2(-dy,-dx)+.35*(e.s>4.5?1:-1);glide(e,car.x+Math.cos(a)*300,car.y+Math.sin(a)*300,270*cold,3,dt);e.cd-=dt;if(e.cd<0&&d<520){e.st=1;e.tm=.9;e.aa=Math.atan2(dy,dx);sfx.aim()}}
    else if(e.st===1){calmDown(e,dt);e.tm-=dt;e.ro+=dt*(14-e.tm*10);if(e.tm>.34)e.aa+=angd(Math.atan2(dy+car.vy*.25,dx+car.vx*.25),e.aa)*Math.min(1,7*dt);if(e.tm<=0){e.st=2;e.tm=1.2;e.vx=Math.cos(e.aa)*800;e.vy=Math.sin(e.aa)*800;sfx.rev()}}
    else{e.tm-=dt;if(R()<dt*30)parts.push({k:'spark',x:e.x,y:e.y+20,vx:-e.vx*.3+rnd(-80,80),vy:-e.vy*.3+rnd(-80,80),l:.25,m:.25,c:'#ffd84a'});if(e.tm<=0){e.st=0;e.cd=rnd(1.5,2.8)}}},
  possum(e,dt,dx,dy,d,cold,keen){if(e.st===9){e.tm-=dt;calmDown(e,dt);e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.tm<=0){e.st=0;e.hide=0;e.pd=1;e.hp=e.max*.6;e.sp*=1.3;sfx.squeak();if(every('ndead',2600))pop('Not dead',e.x,e.y-26,'#ffb01f',24)}else contact(e,dt);return !e.dead&&e.st===9}
    const a=Math.atan2(dy,dx)+Math.sin(e.t*5.5+e.s)*.85,v=e.sp*1.14*(d>520?1.4:1)*cold*keen;e.vx+=(Math.cos(a)*v-e.vx)*4*dt;e.vy+=(Math.sin(a)*v-e.vy)*4*dt},
  gnome(e,dt,dx,dy,d,cold){if(e.st<2){glide(e,car.x,car.y,(e.st?20:125)*cold,3,dt);e.cd-=dt;if(e.st===0&&e.cd<0&&d<Math.min(320,vw()*.6)&&foes.filter(o=>o.k==='gnome'&&o.st===2).length<2){e.st=1;e.tm=.34;sfx.whip()}else if(e.st===1&&(e.tm-=dt)<=0){if(d<360){e.st=2;e.l=6;sfx.thunk();if(every('hook',9000))pop('Hooked',car.x,car.y-46,'#fff1d0',28)}else{e.st=0;e.cd=1}}return false}
    /* he has you on the line, so now he is water-skiing */
    e.l-=dt;S.hook=.1;if(car.hp>car.max*.12)car.hp-=1.6*dt;const L=168;if(d>L){const k=(d-L)*11;e.vx+=dx/d*k*dt*9;e.vy+=dy/d*k*dt*9;if(d>L+60){e.x=car.x-dx/d*(L+60);e.y=car.y-dy/d*(L+60)}}e.vx*=1-1.5*dt;e.vy*=1-1.5*dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.f=dx<0?-1:1;const v=hyp(e.vx,e.vy);
    if(v>170)for(const o of foes)if(o!==e&&!o.dead&&!o.hide&&o.k!=='llama'&&!(o.gq>S.t)&&hyp(o.x-e.x,o.y-e.y)<o.r+20){o.gq=S.t+.4;hit(o,62,'perk');if(!o.mini){o.vx+=e.vx*.6;o.vy+=e.vy*.6}sfx.bonk()}
    if(e.l<=0||d>420){pop(pick(['Worth it','The one that got away','Snapped']),e.x,e.y-30,'#fff1d0',24);kill(e,'other')}return true},
  gummy(e,dt,dx,dy,d,cold,keen){const p=(e.t*1.55+e.s)%1,go=p<.58,a=Math.atan2(dy,dx)+Math.sin(e.s*3+e.t*.6)*.4,v=go?(330+(1-e.z)*150)*cold*keen:0;e.hop=go?Math.sin(p/.58*Math.PI):0;e.vx+=(Math.cos(a)*v-e.vx)*(go?6:10)*dt;e.vy+=(Math.sin(a)*v-e.vy)*(go?6:10)*dt},
  ghost(e,dt,dx,dy,d,cold){const p=(e.t+e.ph)%4.4,was=e.hide;e.hide=p>2.5?1:0;if(was&&!e.hide&&every('boo',700))sfx.ghost();e.fd=clamp((e.fd==null?1:e.fd)+(e.hide?-1:1)*dt*3.2,.16,1);const a=Math.atan2(dy,dx)+Math.sin(e.t*2+e.s)*.3,v=(e.hide?330:205)*(d>520?1.5:1)*cold;e.vx+=(Math.cos(a)*v-e.vx)*2.6*dt;e.vy+=(Math.sin(a)*v-e.vy)*2.6*dt},
  elf(e,dt,dx,dy,d,cold,keen){const q=e.g;if(q){const i=q.L.indexOf(e),a=q.rot+i*TAU/q.n;e.vx=(q.x+Math.cos(a)*q.r-e.x)*7;e.vy=(q.y+Math.sin(a)*q.r-e.y)*7;const v=hyp(e.vx,e.vy);if(v>900){e.vx*=900/v;e.vy*=900/v}return false}const a=Math.atan2(dy,dx)+Math.sin(e.t*3+e.s)*.9,v=250*cold*keen;e.vx+=(Math.cos(a)*v-e.vx)*3*dt;e.vy+=(Math.sin(a)*v-e.vy)*3*dt},
  mimic(e,dt,dx,dy,d,cold){if(e.hide){if(d<155&&!car.dead&&S.mode==='play'){e.hide=0;e.st=1;e.tm=.45;sfx.chomp();sfx.growl();S.shake=8;pop('Surprise',e.x,e.y-54,'#ff5a7a',36);for(let i=0;i<8;i++)parts.push({k:'flake',x:e.x,y:e.y-20,vx:rnd(-200,200),vy:rnd(-260,40),r:rnd(4,8),l:.5,m:.5,c:'#d8f3ff'})}return true}
    if(e.tm>0){e.tm-=dt;calmDown(e,dt);return false}const p=(e.t*2.1+e.s)%1,go=p<.62;e.hop=go?Math.sin(p/.62*Math.PI):0;const a=Math.atan2(dy+car.vy*.2,dx+car.vx*.2),v=go?500*cold:0;e.vx+=(Math.cos(a)*v-e.vx)*(go?7:11)*dt;e.vy+=(Math.sin(a)*v-e.vy)*(go?7:11)*dt},

  /* he plays rock, paper, scissors. You do not get a turn */
  warlock(e,dt,dx,dy,d){e.cd-=dt;if(e.st===0){const a=Math.atan2(-dy,-dx)+.6*Math.sin(e.t*.7);glide(e,car.x+Math.cos(a)*290,car.y+Math.sin(a)*250,250,2.6,dt);if(e.cd<0){e.st=1;e.tm=.85;let q=R()*3|0;if(q===e.q)q=(q+1)%3;e.q=q;e.aa=Math.atan2(dy,dx);pop(HAND[q],e.x,e.y-118,'#ffe14a',44);sfx.cast();if(q===0)for(let i=0;i<4;i++){const k=.35+i*.32;rune(car.x+car.vx*k+rnd(-46,46)*i,car.y+car.vy*k+rnd(-46,46)*i,82,.95+i*.24,13,KIND.warlock.n,'rock')}}}
    else if(e.st===1){calmDown(e,dt);e.tm-=dt;if(e.q===2&&e.tm>.3)e.aa+=angd(Math.atan2(dy+car.vy*.3,dx+car.vx*.3),e.aa)*Math.min(1,7*dt);if(e.tm<=0){if(e.q===1){for(let i=0;i<7;i++){const a=Math.atan2(dy,dx)+(i-3)*.34;hexes.push({k:'plane',x:e.x,y:e.y-30,vx:Math.cos(a)*255,vy:Math.sin(a)*255,a,l:4,d:9,r:13,home:.95,own:e,by:KIND.warlock.n})}sfx.whip()}if(e.q===2){hexes.push({k:'scis',x:e.x,y:e.y-10,vx:Math.cos(e.aa)*760,vy:Math.sin(e.aa)*760,a:e.aa,l:1.7,d:15,r:34,own:e,by:KIND.warlock.n});sfx.snip()}e.st=2;e.tm=.6}}
    else{calmDown(e,dt);e.tm-=dt;if(e.tm<=0){e.st=0;e.cd=rnd(1.1,1.9);blink(e,...about(250,340))}}},
  /* she only wants a quick chat */
  mantis(e,dt,dx,dy,d){e.cd-=dt;if(e.st===0){const a=Math.atan2(-dy,-dx)+.9*Math.sin(e.t*1.1);glide(e,car.x+Math.cos(a)*250,car.y+Math.sin(a)*230,330,3.4,dt);if(e.cd<0){e.bk=(e.bk||0)+1;if(e.bk%3===0){e.st=4;e.tm=.7;pop('Paperwork',e.x,e.y-110,'#ffe14a',38);sfx.cast()}else{e.st=1;e.tm=.55;e.n=2+(S.depth>1?1:0);e.aa=Math.atan2(dy,dx);sfx.hiss2()}}}
    else if(e.st===1){calmDown(e,dt,9);e.tm-=dt;if(e.tm>.2)e.aa+=angd(Math.atan2(dy+car.vy*.18,dx+car.vx*.18),e.aa)*Math.min(1,10*dt);if(e.tm<=0){e.st=2;e.tm=.36;e.vx=Math.cos(e.aa)*1180;e.vy=Math.sin(e.aa)*1180;sfx.whip()}}
    else if(e.st===2){e.tm-=dt;if(R()<dt*40)parts.push({k:'spr',s:SP.mantis[1],x:e.x,y:e.y-20,vx:0,vy:0,l:.2,m:.5,z:.9,rot:0,fx:e.f});if(e.tm<=0){if(--e.n>0){e.st=1;e.tm=.42;e.aa=Math.atan2(dy,dx)}else{e.st=3;e.tm=1.5;e.soft=S.t+1.5}}}
    else if(e.st===3){calmDown(e,dt,7);e.tm-=dt;if(e.tm<=0){e.st=0;e.cd=rnd(.9,1.6)}}
    else{calmDown(e,dt);e.tm-=dt;if(e.tm<=0){const o=R();for(let i=0;i<14;i++){const a=(i+o)/14*TAU;hexes.push({k:'form',x:e.x+Math.cos(a)*50,y:e.y+Math.sin(a)*50,vx:Math.cos(a)*200,vy:Math.sin(a)*200,a,l:4,d:9,r:12,own:e,by:KIND.mantis.n})}sfx.shuffle();e.st=0;e.cd=rnd(1.2,2)}}},
  /* one star. Would not be run over again */
  jester(e,dt,dx,dy,d){e.cd-=dt;const p=(e.t*1.3)%1;e.hop=e.st===0?Math.sin(p*Math.PI):0;if(e.st===0){const a=Math.atan2(-dy,-dx)+.7*Math.sin(e.t*.9+1);glide(e,car.x+Math.cos(a)*270,car.y+Math.sin(a)*240,p<.7?380:60,4,dt);if(e.cd<0){e.st=1;e.tm=.9;e.q=1+(R()*5|0);pop(['One star','Two stars','Three stars','Four stars','Five stars'][e.q-1],e.x,e.y-104,'#ffe14a',40);sfx.jest()}}
    else if(e.st===1){calmDown(e,dt);e.tm-=dt;if(e.tm<=0){const a=Math.atan2(dy+car.vy*.3,dx+car.vx*.3),q=e.q;e.st=0;e.cd=rnd(1.3,2.1);if(q===1)throwStar(e,a,520,16,24,{big:1});else if(q<4)for(let i=0;i<q*2+1;i++)throwStar(e,a+(i-q)*.19,300);
          else if(q===4)for(let i=0;i<4;i++)for(let j=0;j<5;j++)setTimeout(()=>{if(S.mode==='play'&&!e.dead)throwStar(e,i*Math.PI/2+j*.2+a,280)},j*110);
          else for(let i=0;i<30;i++){const s=i/30*TAU,v=230/(.62+.38*Math.abs(Math.cos(s*2.5)));throwStar(e,s+a,Math.min(360,v),8)}
          sfx.whip();if(R()<.35){const m=addFoe('mimic',...about(200,300));m.hide=0;m.st=1;m.tm=.6}if(R()<.5)blink(e,...about(240,330),'#ffe14a')}}}};
const MINI={warlock:['Warlock Paper Scissors','He always goes first'],mantis:['Human Resources','She just wants a quick chat'],jester:['The Trip Adviser','He has some feedback']};
function miniIn(k){if(S.phase!=='run'||foes.some(e=>e.mini))return;if(!k){if(!S.deckM.length)S.deckM=Object.keys(MINI).sort(()=>R()-.5);k=S.deckM.pop()}const p=about(300,360),e=addFoe(k,p[0],p[1]);e.mini=1;e.cd=1.6;e.f=1;ring(e.x,e.y,'#fff1d0',150);for(let i=0;i<6;i++)parts.push({k:'puff',x:e.x+rnd(-50,50),y:e.y+rnd(-50,50),vx:0,vy:0,r:rnd(20,34),l:.5,m:.5,c:pick(BITS[k])});banner(...MINI[k]);sfx.growl();sfx.choir();S.shake=10}
function miniDown(e){for(let i=0;i<4;i++)burst(e.x+rnd(-40,40),e.y+rnd(-40,40),1.2);wave(e.x,e.y,38);S.shake=14;freeze(.13);S.slowT=.5;spill(e.x,e.y,10);dropIn('gbin',e.x,e.y,120);ev('mini');sfx.win();pop({warlock:'You win',mantis:'You\u2019re fired',jester:'No stars'}[e.k],e.x,e.y-60,'#ffd84a',44);hexes=hexes.filter(h=>h.own!==e)}
const FELL={gummy(e,src){if(e.z<.5||foes.length>92)return;for(const s of[-1,1]){const q=addFoe('gummy',e.x+s*18,e.y+rnd(-10,10));q.z=e.z*.68;q.v=e.v;q.max=q.hp=Math.max(6,e.max*.4);q.r=33*q.z;q.dmg=e.dmg*.72;q.vx=s*rnd(160,300);q.vy=rnd(-200,200);q.goo=e.z>.8?1:.4}sfx.plop()},
  mimic(e){dropIn('bin',e.x,e.y,90)},warlock:miniDown,mantis:miniDown,jester:miniDown};

/* ---------- What happens when, on each trip ---------- */
const TALES={
  power:[[4.8,()=>say('Demons. On mowers. Run them over.')],[24,()=>{gang(8);say('A mower gang. They meet on Thursdays.')}],[40,()=>{pack('wiz',2);say('Space wizards. They are licensed for this.')}],[52,()=>{pack('pigeon',3);say('Those pigeons lift.')}],[78,()=>miniIn('warlock')],[104,()=>{addFoe('gold',...edge());gang(6);say('That one is the manager.')}],[124,()=>{llamaIn();gang(10);say('You can\u2019t hurt the llama. His lasers aren\u2019t fussy though.')}]],
  field:[[4.8,()=>say('Everything out here is bigger than you.')],[22,()=>{pack('possum',6);say('Possums. Check that they are actually dead.')}],[44,()=>{pack('gnome',3);say('The gnomes are fishing. You are the fish.')}],[78,()=>miniIn()],[104,()=>{addFoe('gold',...edge());gang(6);say('That one is the manager.')}],[124,()=>{pack('possum',9);llamaIn()}]],
  sugar:[[4.8,()=>say('Smells like a birthday. Somebody else\u2019s.')],[20,()=>{pack('gummy',3);say('Cut a gummy in half and you get two gummies.')}],[46,()=>{const p=ahead(430,.8),q=ahead(430,.8);dropIn('bin',p[0]-120,p[1]);addFoe('mimic',q[0]+130,q[1]);say('Two chilly bins. One of them is a chilly bin.')}],[78,()=>miniIn('jester')],[104,()=>{addFoe('gold',...edge());pack('gummy',2);say('That one is the manager.')}],[124,()=>{pack('gummy',5);llamaIn()}]],
  guilt:[[4.8,()=>say('It\u2019s quiet. You know what you did.')],[22,()=>{pack('ghost',6);say('They remember your number plate.')}],[46,()=>{pack('possum',6);say('That one was Tuesday.')}],[78,()=>miniIn('mantis')],[104,()=>{addFoe('gold',...edge());pack('ghost',4);say('That one is the manager.')}],[124,()=>{pack('ghost',9);llamaIn()}]],
  ego:[[4.8,()=>say('They have been waiting for you. They made a sign.')],[20,()=>{elfRing();say('Machine elves. They want to hold hands.')}],[46,()=>{pack('wheel',3);say('Be not afraid. Be a bit afraid.')}],[78,()=>miniIn(pick(['mantis','jester']))],[104,()=>elfRing(8)],[124,()=>{elfRing(7);pack('wiz',2)}]]};
const EVERYONE=[[13,()=>coneRun()],[34,()=>{dropIn('bin');say('Someone left a chilly bin out.')}],[63,()=>weird()],[90,()=>coneRun()],[113,()=>weird()],[BOSS_AT-11,()=>say(BOSSES[S.bossK].warn)]];
const acts=()=>[...TALES[S.trk],...EVERYONE].sort((a,b)=>a[0]-b[0]);
const CAP={wiz:4,wheel:3,mimic:1,gnome:3};
/* ---------- They come in groups, and every group has a plan ----------
   wedge: a V, pointed at you. wall: side by side across your path, with a gap. pincer: from both sides at once. file: one after another */
const BULK={lob:1.3,pigeon:1.3,possum:.8,gummy:1.7,ghost:1,gnome:2,wiz:2.2,wheel:2.4,elf:1};
function squad(k,n,how,t=S.clock+(S.depth>1?99:0)){k=k||nextFoe(t);if(k==='mimic'){addFoe(k,...ahead(430,.8));return}
  n=n||clamp(Math.round((2.6+Math.min(5,t/38)+(S.depth>2?1:0))/(BULK[k]||1)*rnd(.8,1.2)),1,8);if(CAP[k])n=Math.min(n,CAP[k]);
  how=how||(n<3?'file':pick(t<30?['file','wedge']:['wedge','wedge','wall','pincer','file']));const L=[],go=(j,u,v,x,y,a)=>{const e=addFoe(k,x-Math.cos(a)*u-Math.sin(a)*v,y-Math.sin(a)*u+Math.cos(a)*v);e.a=a;e.mt=S.t+2.4;e.vx=Math.cos(a)*220;e.vy=Math.sin(a)*220;if(k==='pigeon')e.cd=.5+j*.38;if(k==='lob')e.cd=1+j*.26;L.push(e)};
  const at=(x,y)=>Math.atan2(car.y+car.vy*.7-y,car.x+car.vx*.7-x);
  if(how==='pincer'){const h=hyp(car.vx,car.vy)>120?Math.atan2(car.vy,car.vx):R()*TAU;for(const s of[-1,1]){const q=h+s*1.35,c=Math.cos(q),d=Math.sin(q),r=Math.min((vw()/2+70)/Math.max(.01,Math.abs(c)),(vh()/2+70)/Math.max(.01,Math.abs(d))),x=cam.x+c*r,y=cam.y+d*r,m=s<0?n>>1:n-(n>>1);for(let i=0;i<m;i++)go(i,i*54,0,x,y,at(x,y))}return L}
  const[x,y]=edge(how==='wall'?.35:1.1),a=at(x,y);for(let i=0;i<n;i++){const s=i%2?1:-1,j=(i+1)>>1;if(how==='wedge')go(i,j*46,j*s*44,x,y,a);else if(how==='wall'){const q=(i>>1)+1;go(i,0,(q*62)*s,x,y,a)}else go(i,i*54,0,x,y,a)}return L}
/* who comes through the hedge next */
function nextFoe(q){let r=R();for(const[k,from,w]of TRIPS[S.trk].foes)if(q>from&&(r-=w)<0)return CAP[k]&&foes.filter(e=>e.k===k).length>=CAP[k]?'mower':k;if(S.depth>1&&(r-=.07)<0)return pick(['wiz','possum','gummy','ghost','lob','pigeon']);return'mower'}
