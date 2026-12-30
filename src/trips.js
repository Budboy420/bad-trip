/* ---------- What makes each car its own trip, and what the upgrades on it do ---------- */
const rig=()=>S.rig||rigOf(save.car);
let blooms=[],nums=[],wrecks=[],runes=[];
/* called on every kill */
function perkKill(e){const k=save.car,w=rig().w;
  if(k==='ss'&&!(S.send>0)){S.pw=Math.min(1,S.pw+(w>0?.034:.017));S.pwT=S.t+3}
  if(k==='hearse'&&ghosts.length<(w>1?12:6)&&e.k!=='pigeon'&&e.k!=='ghost'&&hyp(e.x-car.x,e.y-car.y)<330&&R()<(w>1?.28:.15)){ghosts.push({x:e.x,y:e.y,vx:0,vy:0,t:0,l:w>0?18:9,cd:.3,f:e.f,s:R()*6});sfx.ghost()}
  if(k==='van'&&w>3&&e.cold<1&&!e.shat){e.shat=1;for(let i=0;i<7;i++)parts.push({k:'flake',x:e.x,y:e.y,vx:rnd(-260,260),vy:rnd(-260,260),r:rnd(5,10),l:.5,m:.5,c:'#d8f3ff'});ring(e.x,e.y,'#d8f3ff',90);near(e.x,e.y,92,q=>{if(q!==e)hit(q,34,'perk')})}
  if(k==='mower'&&w>3&&R()<.24&&blooms.length<9&&hyp(e.x-car.x,e.y-car.y)<460)blooms.push({x:e.x,y:e.y,l:4.5,m:4.5,s:R()*6,c:pick(['#ff9ac0','#ffb01f','#d85aff','#fffaf0'])})}
/* a mouthful of goo: the van runs on sugar */
function perkGoo(){if(save.car!=='van'||S.rush>0||S.crash>0)return;S.sug+=.03;if(S.sug>=1){S.sug=0;S.rush=rig().w>0?9:4.5;S.rushM=S.rush;sfx.rush();wave(car.x,car.y,30);pop('Sugar rush',car.x,car.y-60,'#ff9ac0',38)}}
/* getting hurt lets the air out */
function perkHurt(){if(save.car==='ss'&&!(S.send>0))S.pw*=rig().w>1?.5:0}
function perkBoost(){const c=car,r=rig();if(r.g>3){const p=local(geo.tail-10,0);blast(p[0],p[1],125*reach(),52,'perk')}
  if(save.car==='racer'&&r.w>3)for(const q of S.tr2||[]){blast(q[0],q[1],115,64,'perk');wave(q[0],q[1],12)}}
/* the second chance in the back of the hearse */
function notToday(){const c=car;if(save.car!=='hearse'||rig().w<4||S.second)return false;S.second=true;c.hp=c.max*.4;c.inv=4.5;S.spook=4.5;S.flash=[.4,1,.6,.8];wave(c.x,c.y,40);sfx.ghost();sfx.trip();banner('Not today','You are a ghost for a bit. Go through things');return true}
function perks(dt){const c=car,k=save.car,w=rig().w;if(c.dead||S.phase==='road'||S.phase==='beam')return;
  if(S.spook>0)S.spook-=dt;if(c.spk>0)c.spk-=dt;
  if(k==='ss'){if(S.send>0){S.send-=dt;c.inv=Math.max(c.inv,.15);if(R()<dt*40){const a=R()*TAU;parts.push({k:'spark',x:c.x+Math.cos(a)*50,y:c.y+Math.sin(a)*50,vx:Math.cos(a)*260,vy:Math.sin(a)*260,l:.3,m:.3,c:pick(['#ffd84a','#ff7a1f','#fff'])})}if(S.send<=0)S.pw=.35}
    else{if(S.t>S.pwT)S.pw=Math.max(0,S.pw-.05*dt);if(w>3&&S.pw>=1){S.send=6;S.flash=[1,.8,.2,.6];S.shake=14;wave(c.x,c.y,46);sfx.final();banner('Full send','Nothing can hurt you')}}
    if(w>2&&S.pw>.5&&ready('eye3',S.send>0?.3:.95)){const e=nearest(560);if(e){const a=Math.atan2(e.y-c.y,e.x-c.x);beams.push({k:'rail',x:c.x,y:c.y,a,len:620,w:8,l:.22,m:.22,v:1});along(c.x,c.y,a,620,10,q=>hit(q,58,'perk'));sfx.rail()}}}
  if(k==='van'){if(S.rush>0){S.rush-=dt;if(R()<dt*34)parts.push({k:'puff',x:c.x-Math.cos(c.a)*50,y:c.y-Math.sin(c.a)*50,vx:rnd(-40,40),vy:rnd(-40,40),r:rnd(7,13),l:.6,m:.6,c:`hsl(${(S.t*420)%360|0} 95% 72%)`});if(S.rush<=0&&w<3){S.crash=2.6;sfx.lose();pop('Sugar crash',c.x,c.y-60,'#9aa3b8',32)}}if(S.crash>0)S.crash-=dt}
  if(k==='mower'){if(w>2){const e=nearest(460);if(e&&ready('gnome',1.15)){throwJ(c.x,c.y,e,46,0,'perk');shots[shots.length-1].sp='spade';sfx.whip()}}
    for(const b of blooms){b.l-=dt;if((S.fk+b.s*3|0)%2===0)near(b.x,b.y,58,e=>hit(e,72*dt,'perk'));if(R()<dt*2.2&&nearest(80,b.x,b.y)){b.ch=.2;if(every('blm',140))sfx.chomp()}if(b.ch>0)b.ch-=dt}blooms=blooms.filter(b=>b.l>0)}
  if(k==='hearse'&&w>2){const e=nearest(215*reach());if(e&&ready('arm',1.9)){S.arm={x:e.x,y:e.y,t:.3};hit(e,120,'perk');if(!e.boss&&!e.dead){e.vx+=(c.x-e.x)*3;e.vy+=(c.y-e.y)*3}sfx.slap()}if(S.arm){S.arm.t-=dt;if(S.arm.t<=0)S.arm=null}}
  if(k==='racer'){S.tr.unshift([c.x,c.y,c.a]);if(S.tr.length>100)S.tr.length=100;const n=w>0?3:2,L=S.tr2=[];for(let i=0;i<n;i++){const q=S.tr[(i+1)*24];if(q)L.push(q)}
    if(hyp(c.vx,c.vy)>90)L.forEach((q,i)=>{for(const e of alive())if(!e.dead&&e.k!=='llama'&&!(e['z'+i]>S.t)&&hyp(e.x-q[0],e.y-q[1])<e.r+34){e['z'+i]=S.t+.34;hit(e,(w>1?42:26),'perk');if(!e.boss){e.vx+=(e.x-q[0])*5;e.vy+=(e.y-q[1])*5}parts.push({k:'spark',x:e.x,y:e.y,vx:rnd(-240,240),vy:rnd(-240,240),l:.2,m:.2,c:['#25f4ee','#ff5ad8','#ffe14a'][i]})}
      if(w>2&&ready('ec'+i,.42+i*.05)){const e=nearest(400,q[0],q[1]);if(e){const a=Math.atan2(e.y-q[1],e.x-q[0]);shots.push({k:'b',x:q[0],y:q[1],vx:Math.cos(a)*880,vy:Math.sin(a)*880,a,l:.5,d:11,p:1,r:6,src:'perk',c:['#25f4ee','#ff5ad8','#ffe14a'][i]})}}})}}

/* ---------- How far ---------- */
/* where people got to. Names with a prize pay out the first time you go past */
const RIVALS=[{id:'darren',n:'Darren',km:1.5,w:'Stopped for a vape.',r:{c:10}},{id:'nana',n:'Nana',km:3.2,w:'Turned back. Left the oven on.',r:{t:1}},{id:'nigel',n:'Nigel next door',km:5.5,w:'Says he was winning.',r:{c:30}},{id:'llama',n:'The llama',km:8,w:'Wasn\u2019t trying.',r:{b:1}},
  {id:'gavin',n:'Gavin',km:11.5,w:'Had to open the shop.',r:{t:3}},{id:'mum',n:'Mum',km:16,w:'In her slippers.',r:{c:80,p:1}},{id:'pie',n:'The pie',km:24,w:'Still warm.',r:{c:150,j:1}}];
const kmText=v=>(v<100?v.toFixed(1):Math.round(v))+' km';
/* everyone on the board, furthest first */
const ladder=()=>[...RIVALS.map(q=>({...q,rival:1})),...others(),...save.board].sort((a,b)=>b.km-a.km);
/* wrecks and parked cars wait at the distance where somebody stopped */
function plantWrecks(){const mine=save.board.slice(0,5).map(q=>({km:q.km,n:'Clone '+q.c,k:q.k,mine:1,g:q.g})),L=[...RIVALS.map(q=>({km:q.km,n:q.n,id:q.id})),...others().map(q=>({km:q.km,n:q.n,mid:q.id,k:q.k,mate:1,g:q.g,by:q.pie?'Ate the pie':q.by||'Went home'})),...mine].filter(q=>q.km>.4).sort((a,b)=>a.km-b.km);S.marks=L;S.markI=0;wrecks=[]}
function stepKm(dt){const c=car;S.near=null;
  for(;;){const q=S.marks[S.markI];if(!q)break;const left=q.km-S.km;if(left>.09){S.near=left<.8?q:null;break}
    /* close enough to put it on the road ahead */
    const p=ahead(520,.35);wrecks.push({x:p[0],y:p[1],q,t:0,a:R()*TAU,km:q.km});S.markI++}
  for(const w of wrecks){w.t+=dt;if(!w.past&&S.km>=w.km){w.past=true;const q=w.q,place=ladder().filter(o=>o.km>S.km).length+1;sfx.pie();pop('Past '+q.n,c.x,c.y-70,q.mine?'#c8ff6a':q.mate?'#7fd0ff':'#ffd84a',34);if(q.mate&&!(save.passM[q.mid]>=q.km)){save.passM[q.mid]=q.km;save.coins+=10;S.coins+=10;store();banner('You passed '+q.n,'10 coins. Make sure they know');sfx.win()}
        if(q.id&&!save.passed.includes(q.id)){save.passed.push(q.id);const r=RIVALS.find(o=>o.id===q.id).r;pay(r);ev('pass');store();banner('You passed '+q.n,prizeText(r));sfx.win()}else if(place<4&&S.saidP!==place){S.saidP=place;say(place===1?'Nobody has ever been this far.':place===2?'Second furthest ever.':'Third furthest ever.')}}
    if(!w.got&&c.lift<1.3&&!c.dead&&hyp(w.x-c.x,w.y-c.y)<62){w.got=true;if(w.q.mate){spill(w.x,w.y,4);heal(8);burst(w.x,w.y,.8);pop(pick(['Cheers, ','Sorry, ','Nice parking, ']).concat(w.q.n),w.x,w.y-46,'#7fd0ff',26)}else if(w.q.mine){spill(w.x,w.y,6);heal(12);burst(w.x,w.y,.8);pop(pick(['Sorry, me','You won\u2019t need these','Good effort']),w.x,w.y-46,'#fff1d0',26)}else{sfx.bonk();pop(pick(['Beep','Oi','Mind the paint']),w.x,w.y-46,'#fff1d0',24)}}}
  wrecks=wrecks.filter(w=>hyp(w.x-c.x,w.y-c.y)<2200)}
const prizeText=r=>[r.c&&r.c+' coins',r.t&&(r.t>1?r.t+' scratchies':'A scratchie'),r.b&&'A chilly bin',r.p&&'A paint job',r.j&&'Some dash junk'].filter(Boolean).join(' and ');
/* the end of a run, one way or the other */
const runCard=(by,pie)=>{const km=Math.round(S.km*10)/10,top=Object.entries(S.dealt).filter(e=>WEAPONS[e[0]]).sort((a,b)=>b[1]-a[1])[0],all=Object.values(S.dealt).reduce((a,b)=>a+b,0)||1;
  return{c:save.clone,k:save.car,km,t:S.depth,n:S.kills,by,pie:pie?1:0,g:{...rigOf(save.car)},w:top?up[top[0]]>0?wName(top[0]):WEAPONS[top[0]].n:'',s:top?Math.round(top[1]/all*100):0,p:Math.round(S.topP||0)}};
function logRun(by,pie,q=runCard(by,pie)){S.last=q;delete save.live;if(q.km>=.3){save.board.push(q);save.board.sort((a,b)=>b.km-a.km);save.board.length=Math.min(save.board.length,12)}save.bestKm=Math.max(save.bestKm||0,q.km);store();sync(q);return q}
