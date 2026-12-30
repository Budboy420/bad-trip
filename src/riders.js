/* ---------- Hitchhikers: one seat, and everybody wants something ---------- */
/* does and wants go on the card, hud is the short version while you drive. first to left: what they say when you pull over, which depends on how
   the last ride ended. later: once they know you. chat: on the way. help, turn, sorry: at the boss. bye, huff: getting out. walk: if you die with them in the car */
const RIDERS={
  nana:{n:'Nana',c:'#cdb8ff',m:.8,gift:{t:1},hud:'No boosting',does:'Heals you the whole way.',wants:'No boosting. It gives her a turn.',
    first:'You\u2019ll do. Drop me at bingo. It\u2019s just past the end of the world.',ok:'There\u2019s my driver. You\u2019ve got a new head. It suits you.',cross:'I\u2019ve forgiven you. I\u2019ve also told everybody.',died:'You died on me last time. I had to get the bus.',
    past:'You drove straight past me last Thursday. It\u2019s always last Thursday.',hit:'You ran me over. I was wearing white.',left:'You put me out by a swamp. I made friends.',later:['I\u2019ve been dead since 2009, love. I just like the bingo.','I won the meat raffle. It blinked.'],
    chat:['Your grandad had a car like this. It had fewer eyes.','That pigeon has lovely arms.','Is that a demon? He needs a cardigan.','Don\u2019t hit that sheep. Hit that one.','In my day a pie stayed on the ground.','Your mother never drove like this. She drove worse.','Is it still Thursday? It feels like a Thursday.'],
    oi:['Slow down!','I felt that in my hip.','You\u2019ll have someone\u2019s eye out. Look, there\u2019s one.'],mad:'Right. That\u2019s it.',help:'Hold my bag. Actually, no.',whack:'Handbag!',turn:'What a lovely young man. I\u2019ll go with him.',sorry:'All right, all right. I\u2019m getting back in.',
    bye:'This is me, love. Here\u2019s something for petrol.',huff:'I\u2019ll walk. I\u2019ve had worse drivers. No I haven\u2019t.',walk:'Nana got the bus.',by:'Nana\u2019s handbag'},
  darren:{n:'Darren',c:'#ff8a4a',m:.7,gift:{c:25},hud:'Thinking of a bet',does:'Bets you coins that you can\u2019t do things.',wants:'To win one now and then.',
    first:'Cuz! Mean ride. Bet you can\u2019t get me to the boss.',ok:'There he is. I\u2019ve got a new vape. It\u2019s lamb flavour.',cross:'I\u2019m not even mad, cuz. I\u2019m telling everyone, but I\u2019m not mad.',died:'You owe me for the dry cleaning. It\u2019s a singlet, but still.',
    past:'Nah nah nah. I saw you. You saw me. I had my arm out and everything.',hit:'Mean hit, cuz. Nine out of ten.',left:'That was cold, cuz. It was also raining.',later:['The aliens gave me a job. I press a button when you die.','I got a pay rise. You\u2019ve been dying heaps.'],
    chat:['Bet I could drive this with my knees.','That dragon did me for a hundred and forty. In a paddock.','I\u2019ve been here before. I parked here. Long story.','Do you reckon the demons know it\u2019s Thursday?','Smell that? That\u2019s mango and gravy.','I nearly bought a llama once.'],
    lose:['Pay up, cuz.','Easy money.','Every single time.'],win:['Jammy.','I let you have that.','Whatever, cuz.'],mad:'I\u2019m not betting with you. You cheat.',help:'Fifty says I can drop him.',whack:'Have some!',turn:'I\u2019ve got money on him. Sorry, cuz.',sorry:'Good hit, cuz. No hard feelings.',
    bye:'Here\u2019ll do. I\u2019m going to stand in this paddock and vape till I\u2019m a cloud.',huff:'You\u2019ve cleaned me out. I\u2019m walking home in my jandals.',walk:'Darren has already told everyone.',by:'Darren'},
  kevin:{n:'Kevin',c:'#ff5a4a',m:.15,gift:{t:1},hud:'Logbook',does:'Sets fire to whatever you flatten.',wants:'His logbook signed. He needs {n} demons before the boss sees it.',
    first:'Are you going past hell? It\u2019s my first day. I\u2019m the apprentice.',ok:'I told my boss about you. He\u2019s got you down for Thursday.',cross:'No hard feelings about before. It\u2019s in my contract.',died:'Sorry about last time. I had to fill in a form about you.',
    past:'I was late because of you. They made me sweep the fire.',hit:'That\u2019s all right. I\u2019ve got a helmet.',left:'I walked the rest. It\u2019s uphill to hell. Nobody tells you that.',later:['I passed! I\u2019m a qualified demon now. Refrigeration.','They\u2019ve given me my own apprentice. He\u2019s nine hundred.'],
    chat:['Is this your job, or more of a hobby?','They said there\u2019d be pitchforks. It\u2019s mostly sweeping.','Sorry about my uncle back there.','My supervisor has nine heads and none of them say well done.','Do I write down the llama?','Mum packed me a lunch. It\u2019s screaming.'],
    done:'That\u2019s my logbook full! I\u2019m on your side now.',help:'Um. I quit.',whack:'I quit!',turn:'That\u2019s my boss. I\u2019m really sorry about this.',sorry:'Can I get back in? It\u2019s really hot out here.',
    bye:'You\u2019re the nicest person I\u2019ve ever been sent to get.',huff:'I\u2019ve got to go in for a meeting now.',walk:'Kevin is filling in a form about it.',by:'an apprentice'},
  elf:{n:'A machine elf',c:'#ff5ad8',m:.7,gift:{b:1},hud:'Slide for him',does:'Swaps one of your weapons every {n} seconds. It comes back a level higher.',wants:'You to slide about. He gets bored.',
    first:'We sang this road. You are parked on the chorus. Is there room for one of us?',ok:'It\u2019s you! You were taller, and a lamp.',cross:'We were so bored we folded the afternoon in half.',died:'You stopped. We kept going. It was awkward.',
    past:'You went past us. And through us. Twice.',hit:'Thank you for the hit. We were round. Now we are interesting.',left:'You put us down. We were never up.',later:['We made you this morning. Sorry about the knees.','We know what the pie is. It knows what you are.'],
    chat:['Do you like your hands? We can do more hands.','That tree is our cousin. Don\u2019t wave.','Everything out here is made of Thursday.','Sing it smaller.','We have unscrewed something. You won\u2019t need it.','Your car is telling us about you.'],
    mad:'Bored now.',help:'We will unmake him a bit.',whack:'Unmade',turn:'We like him better. He is louder.',sorry:'We felt that. Do it again.',bye:'Stop here. We are already there.',huff:'That was very straight. We don\u2019t like straight.',walk:'The elf is still in there somewhere.',by:'a machine elf'},
  barry:{n:'Barry',c:'#f3b04a',m:.75,gift:{c:20},hud:'Don\u2019t eat any pies',does:'Pies turn up three times as often.',wants:'You not to eat them in front of him.',
    first:'Have you seen my brother? He\u2019s a pie. Steak and mushroom.',ok:'Any sign of him? You\u2019d tell me, wouldn\u2019t you.',cross:'I know what you did. I could smell it.',died:'You died and I went soggy. It was a bad night for both of us.',
    past:'You slowed down, you looked at me, and you licked your lips.',hit:'Look at this. Flakes everywhere. That\u2019s my skin.',left:'You left me on a fence post. In the sun. Do you know what that does to pastry?',later:['He left a note. It\u2019s in biro. It says hello, and then your name.','You\u2019ve got something on your chin.'],
    chat:['It\u2019s warm in here. Is it warm in here?','Don\u2019t put me by the window. I\u2019ll go crispy.','We were in the same warmer, him and me. Top shelf.','That one looked like my aunty.','What do you mean, nipping out for a pie?','People see a sausage roll. They never ask what it wants.'],
    ate:['That was Colin.','He had kids.','I can hear you chewing.','That was Janine.','He was going to be a chef.'],mad:'You animal!',help:'Let me at him. I\u2019m two hundred degrees in the middle.',whack:'Hot!',turn:'You ate my whole family.',sorry:'I\u2019ve lost about a third of my pastry.',
    bye:'I\u2019ll look round here. If you see him, tell him I\u2019m not angry.',huff:'I hope you get heartburn.',walk:'Barry has gone soggy.',by:'a sausage roll'},
  you:{n:'You, earlier',c:'#ff9d3a',m:.6,gift:{c:20},hud:'Find him pies',does:'Knows what\u2019s coming. One hit in {n} misses.',wants:'Every pie you find. He eats them, not you.',
    first:'Don\u2019t look at me like that. I got out. No, I\u2019m not telling you how.',ok:'Still going, eh? I gave up round about here.',cross:'I\u2019d be angrier, but I remember doing it.',died:'I felt that, you know. When you died. Bit of a tickle.',
    past:'I saw you see me.',hit:'You hit me. Again. Same jacket and everything.',left:'Kicked out of my own car. By me.',later:['Want a tip? Don\u2019t talk with your mouth full.','All right. The trick is to finish your mouthful.'],
    chat:['Left here. No, the other left. It\u2019s the same left.','I had that gun. It ends badly, then well, then badly.','You\u2019re going to hit that. Told you.','I used to think it was about the pie as well.','Has Mum texted? Don\u2019t tell her I\u2019m here. Don\u2019t tell her you\u2019re here.','You\u2019ve got my jacket on. I\u2019ve got my jacket on.'],
    dodge:['Duck','Told you','Not that one','Lean'],mad:'Give me that wheel.',help:'I remember this one. He cries if you hit him here.',whack:'Right there',turn:'I\u2019ve done this fight from your side. Fancy a change.',sorry:'Yeah, I remember losing that one.',
    bye:'This is where I get out. You\u2019ll see.',huff:'You owe me about nine pies.',walk:'You, earlier, just nodded.',by:'yourself, earlier'},
  barbara:{n:'Barbara',c:'#fdf3dc',m:.8,gift:{b:1},hud:'Don\u2019t get hit',does:'Things keep falling out of her suitcase.',wants:'A smooth ride. She glares at you for every hit.',quiet:1,
    first:'A sheep with a suitcase. She isn\u2019t saying where she\u2019s going. The suitcase is ticking, but only a bit.',ok:'Barbara again. She gets in without asking and puts the seat back.',cross:'Barbara again. She looks at your driving, then at you.',died:'You died last time. Barbara took your sunglasses.',
    past:'You drove past Barbara once. She hasn\u2019t blinked since.',hit:'There\u2019s a tyre mark on Barbara\u2019s suitcase. She taps it with one hoof.',left:'You left Barbara at a roundabout. She went round it until you came back.',later:['Barbara\u2019s suitcase has a smaller suitcase in it now. That one is ticking as well.','Barbara has brought you a cardigan. It has your name on it. She won\u2019t say who told her.'],
    chat:['Barbara changes the radio station. You don\u2019t have a radio.','Barbara is doing the crossword. In pen.','Barbara looks out the window. A whole paddock looks down.','The suitcase coughs.','Barbara sighs.','Barbara puts her seatbelt on, looks at you, and tightens it.'],
    mad:'The suitcase has had enough.',help:'Barbara opens the suitcase.',whack:'Boom',turn:'Barbara gets out and stands next to him.',sorry:'Barbara gets back in as if nothing happened.',bye:'Barbara gets out. She\u2019s left you something from the suitcase.',huff:'Barbara gets out and walks back the way you came.',walk:'Barbara took your sunglasses.',by:'a suitcase'},
  tall:{n:'A tall fella',c:'#9fd8e8',m:.65,gift:{t:2},hud:'Keep a row going',does:'Finishes off anything that\u2019s nearly dead. That includes you.',wants:'You to keep a row going. He\u2019s paid per soul.',
    first:'Relax. It\u2019s not you I\u2019m after. What\u2019s your name, just quickly?',ok:'You again. I had you down for twenty past.',cross:'I don\u2019t get angry. I get a pen.',died:'No hard feelings about last time. It\u2019s only admin.',
    past:'You can\u2019t drive past me. Not really.',hit:'Nobody\u2019s ever done that before. I had to look up what to do.',left:'You can\u2019t kick me out. I just get in again further along.',later:['It\u2019s been 11:52 for ages. I can\u2019t knock off till midnight.','I\u2019ve got your whole shelf on my list. Clone by clone.'],
    chat:['I did a sheep this morning. Lovely attitude.','People ask if it hurts. It\u2019s mostly queueing.','Is this your car, or are you borrowing it for a bit? Everyone\u2019s borrowing it for a bit.','I don\u2019t play chess. I\u2019m more of a snap man.','That llama isn\u2019t on any list. I\u2019ve checked.','Nice evening for it.'],
    mad:'He taps his watch.',help:'I\u2019ll bring the paperwork forward.',whack:'Next',turn:'Conflict of interest, sorry. He booked first.',sorry:'Well. First time for everything.',bye:'This is me. See you later. Not much later.',huff:'I\u2019ll see you Thursday.',walk:'A tall fella wrote something down.',by:'a tall fella'}};
const KNOWN=['You\u2019ve met','First name terms','Good mates','Basically family'];
save.riders=save.riders||{};
const memo=id=>save.riders[id]||(save.riders[id]={n:0,ok:0,how:'',i:0});
const ridLv=id=>{const k=(save.riders[id]||{}).ok||0;return k>5?3:k>2?2:k>0?1:0};
/* what they say when you pull over */
function hello(id){const r=RIDERS[id],q=save.riders[id];if(!q||!q.n)return r.first;if(q.how==='ok'||!r[q.how]){if(id==='barry'&&save.thurs>1&&q.ok%2)return r.later[1];if(q.ok===2||q.ok===3)return r.later[0];if(q.ok>4&&q.ok%2)return r.later[1]}return r[q.how]||r.ok}
/* the figures that go in the gaps on the card */
const ridNum=(id,lv=ridLv(id))=>id==='elf'?[40,35,30,25][lv]:id==='you'?[5,4,3,3][lv]:id==='kevin'?logbook():0;
const ridText=(id,k)=>RIDERS[id][k].replace('{n}',ridNum(id));
/* how many demons Kevin has to get signed off, going by how long there is left */
const logbook=()=>{const L=Math.max(20,bossAt()-S.clock),v=S.depth>1?clamp(S.kr*.9,2,5):1.45+S.clock/90;return Math.max(25,Math.round(L*v/5)*5)};
/* a line from whoever is in the passenger seat */
function tell(id,t,s=4.6){const e=$('say'),c=el('canvas','face'),p=el('span');c.width=c.height=96;face(c,id,S.r&&S.r.id===id&&S.r.m<.34);p.append(el('b','',RIDERS[id].n),t);e.textContent='';e.append(c,p);e.classList.add('who');pulse(e);clearTimeout(sayT);sayT=setTimeout(()=>e.hidden=true,s*1000);S.saidT=S.t}
function face(c,id,m){const x=c.getContext('2d'),s=riderPic(id,m?1:0,2),k=c.width*.96/Math.max(s.width,s.height);x.clearRect(0,0,c.width,c.height);x.drawImage(s,c.width/2-s.width*k/2,c.height/2-s.height*k/2,s.width*k,s.height*k)}

/* ---------- Standing at the side of the road ---------- */
let thumbs=[];
const INTRO=['nana','darren','barry','kevin','elf','you','barbara','tall'];
/* who is out there next. You meet everybody once before anyone comes round again */
function nextRider(){let d=save.ridQ=(save.ridQ||[]).filter(k=>RIDERS[k]);const new1=INTRO.find(k=>!save.riders[k]||!save.riders[k].n);if(new1&&!d.length)return new1;if(!d.length)d=save.ridQ=mixUp(Object.keys(RIDERS));if(d[d.length-1]===S.lastR&&d.length>1)d.unshift(d.pop());return d.pop()}
function hitch(id){id=id||nextRider();S.lastR=id;const sp=hyp(car.vx,car.vy),a=sp>90?Math.atan2(car.vy,car.vx):car.a;let x,y;
  for(let i=0;i<6;i++){const tx=car.x+Math.cos(a+rnd(-.3,.3)*(i+1)*.5)*rnd(760,900),ty=car.y+Math.sin(a+rnd(-.3,.3)*(i+1)*.5)*rnd(760,900),n=Math.round((tx-wobX(ty))/RL),m=Math.round((ty-wobY(tx))/RM),dv=Math.abs(tx-wobX(ty)-n*RL),dh=Math.abs(ty-wobY(tx)-m*RM);
    if(dv<dh){y=ty;x=wobX(y)+n*RL;x+=(car.x<x?-1:1)*(ROAD+36)}else{x=tx;y=wobY(x)+m*RM;y+=(car.y<y?-1:1)*(ROAD+36)}const d=hyp(x-car.x,y-car.y);if(d>480&&d<1300)break}
  thumbs.push({id,x,y,t:0,l:46,r:0,hop:0,f:1});const met=(save.riders[id]||{}).n;say(met?RIDERS[id].n+(id==='elf'?' wants a lift.':' again. Thumb out.'):save.lifts?'Somebody\u2019s thumbing a lift.':'Somebody\u2019s thumbing a lift. Slow right down next to them to stop.',5)}
function stepThumbs(dt){const c=car,sp=hyp(c.vx,c.vy);for(const q of thumbs){if(q.gone)continue;q.t+=dt;q.l-=dt;const d=hyp(q.x-c.x,q.y-c.y);if(d<620)q.seen=1;
    if(q.fly>0){q.fly-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z=Math.sin(Math.min(1,q.fly/1.1)*Math.PI)*150;q.rot+=11*dt;if(q.fly<=0)q.gone=1;continue}
    if(q.hop>0)q.hop-=dt;
    if(d>2600||q.l<0||S.phase!=='run'){q.gone=1;if(q.seen&&q.l<0){memo(q.id).how='past';if(!S.r)say(RIDERS[q.id].quiet?'You drove past Barbara. She saw.':'You drove past '+(q.id==='elf'?'a machine elf':q.id==='tall'?'the tall fella':RIDERS[q.id].n)+'. They won\u2019t forget.');store()}continue}
    /* flat out and straight at them is a different kind of stopping */
    if(d<54&&sp>300&&c.lift<1.3&&!c.dead){if(c.boost>0){q.fly=1.1;q.rot=0;q.vx=c.vx*1.1;q.vy=c.vy*1.1;const m=memo(q.id);m.how='hit';m.n++;store();sfx.bonk();sfx.thud();S.shake=9;pop(pick(['Sorry!','Oh no','They\u2019ll be fine']),q.x,q.y-70,'#fff1d0',34);continue}
      if(q.hop<=0){q.hop=.6;const s=(q.x-c.x)*c.vy-(q.y-c.y)*c.vx>0?-1:1;q.x+=-c.vy/sp*-s*76;q.y+=c.vx/sp*-s*76;pop(pick(['Oi','Watch it','Steady']),q.x,q.y-90,'#fff1d0',26);sfx.squeak()}}
    const on=d<150&&!c.dead&&c.lift<1.3;q.r=clamp(q.r+(on?dt/.72:-dt*.7),0,1);if(on&&every('hum',260))sfx.tick(q.r*12);if(q.r>=1&&S.mode==='play'){openLift(q);break}}
  thumbs=thumbs.filter(q=>!q.gone)}

/* ---------- Pulling over ---------- */
function openLift(q){sndStart();S.mode='lift';S.liftT=performance.now();stick.on=false;in_.drift=0;Snd.play=false;const id=q.id,r=RIDERS[id],lv=ridLv(id),met=(save.riders[id]||{}).n>0;S.lift=q;liftPic(id);
  $('ltN').textContent=r.n;$('ltK').firstChild.nodeValue=met?KNOWN[lv]:'You\u2019ve never met';const P=$('ltK').lastElementChild;P.textContent='';for(let i=0;i<3;i++)P.append(el('u',i<lv?'on':''));P.hidden=!met;
  $('ltQ').textContent=r.quiet?hello(id):'\u201c'+hello(id)+'\u201d';$('ltD').lastElementChild.textContent=ridText(id,'does');$('ltW').lastElementChild.textContent=ridText(id,'wants');
  $('ltIn').textContent=S.r?'Swap':'Get in';$('ltOut').hidden=!S.r;$('ltOut').textContent=S.r?RIDERS[S.r.id].n+' would have to get out. There\u2019s one seat.':'';$('ltNo').textContent=S.r?'Keep '+(S.r.id==='elf'?'the elf':S.r.id==='tall'?'the tall fella':S.r.id==='you'?'yourself':RIDERS[S.r.id].n):'Drive on';show('lift');$('hud').hidden=true;sfx.lid()}
const liftOk=()=>S.mode==='lift'&&S.lift&&performance.now()-S.liftT>420;
$('ltIn').onclick=()=>{if(!liftOk())return;const q=S.lift;q.gone=1;S.lift=null;getIn(q.id);resume()};
$('ltNo').onclick=()=>{if(!liftOk())return;const q=S.lift,m=memo(q.id);q.gone=1;S.lift=null;m.how='past';m.n++;store();resume();parts.push({k:'puff',x:q.x,y:q.y-30,vx:0,vy:0,r:40,l:.5,m:.5,c:'#fff1d0'})};
function getIn(id){if(S.r)kickOut();const m=memo(id),r=RIDERS[id],bad=m.how==='cross'||m.how==='hit'||m.how==='left';S.r={id,lv:ridLv(id),m:r.m-(bad&&id!=='kevin'?.15:0),t:0,c:rnd(9,13),k:id==='elf'?14:id==='barbara'?6:5,n:0,need:id==='kevin'?logbook():0,bt:0,cd:0};m.n++;save.lifts=(save.lifts||0)+1;S.rides=(S.rides||0)+1;thumbs=thumbs.filter(q=>q.id!==id);store();sfx.lid();sfx.thunk();
  for(let i=0;i<8;i++)parts.push({k:'bit',x:car.x,y:car.y,vx:rnd(-200,200),vy:rnd(-200,200),r:rnd(3,7),l:.5,m:.5,c:r.c})}
function kickOut(){const r=S.r;if(!r)return;memo(r.id).how='left';S.r=null;foes=foes.filter(e=>e.k!=='hh');store()}
/* the picture: them, big, at the side of whatever road this is */
function liftPic(id){const c=$('ltPic'),x=c.getContext('2d'),w=S.world||0,Q=[['#ff7a2a','#ff9d2b','#5a3a2a'],['#7fcf4a','#a8e060','#2f7a34'],['#f58fc0','#ffb0d6','#7fd8b8'],['#24124e','#3b1f78','#1d5a4c'],['#1f1a5a','#3a2f9a','#17b3ab']][w],r=RIDERS[id];x.setTransform(1,0,0,1,0,0);x.lineJoin=x.lineCap='round';x.save();night(x,Q[0],Q[1],250,230,24);if(w>2)starry(x,200);
  shp(x,'M-10 330 Q300 300 810 326 V430 H-10 Z',Q[2],6);shp(x,'M-10 372 Q400 350 810 366 V430 H-10 Z','#2a2a48',6);for(let i=0;i<7;i++)shp(x,`M${10+i*130} 398 h72 v10 h-72 Z`,'#fff1d0',0);
  x.drawImage(glow(r.c),-10,-60,520,520);x.fillStyle='rgba(12,10,20,.35)';x.beginPath();x.ellipse(262,376,104,16,0,0,7);x.fill();inAt(x,250,376,1.62,FIG[id]);
  /* your car, door open */
  const p=carPic;x.save();x.translate(662,330);x.rotate(-.16);x.fillStyle='rgba(12,10,20,.4)';x.beginPath();x.ellipse(6,22,p.ww*.98,p.wh*.8,0,0,7);x.fill();const k=2.35;x.drawImage(p,-p.ww*k/2,-p.wh*k/2,p.ww*k,p.wh*k);x.restore();
  if(S.r){const h=riderPic(S.r.id,0,2);x.drawImage(h,600,190,h.ww*1.5,h.wh*1.5)}x.restore();c.setAttribute('aria-label',r.n+', with a thumb out at the side of the road')}

/* ---------- Along for the ride ---------- */
const cheer=v=>{const r=S.r;if(r&&r.id!=='kevin')r.m=clamp(r.m+v,0,1)};
/* the part each one plays, a tick at a time */
const FEEL={
  nana(r,dt){if(car.boost>0){cheer(-.19*dt);if(r.m<.55&&every('oi',5200))tell('nana',pick(RIDERS.nana.oi),2.4)}else{cheer(.038*dt);heal(car.max*(.0075+.003*r.lv)*dt)}},
  darren(r,dt){const b=r.bet;if(!b){r.k-=dt;if(r.k<=0&&r.m>.02&&S.phase==='run'&&bossAt()-S.clock>20)newBet(r);return}b.l-=dt;if(b.k==='slide')b.p=Math.max(b.p,car.holdT);if(b.p>=b.n&&b.k!=='clean')return betOver(r,1);if(b.l<=0)betOver(r,b.k==='clean')},
  kevin(){},
  elf(r,dt){cheer((car.drifting?.16:-.03)*dt);r.k-=dt;if(r.k<=0){r.k=swapGun()?ridNum('elf',r.lv):8}},
  barry(r,dt){cheer(.007*dt)},
  you(r,dt){cheer(-.012*dt)},
  barbara(r,dt){cheer(.013*dt);r.k-=dt;if(r.k<=0){r.k=[13,11.5,10,8.5][r.lv]*rnd(.85,1.15);suitcase()}},
  tall(r,dt){cheer((S.chainT>S.t?.022:-.05)*dt)}};
/* what happens when they have had enough of you */
const MAD={
  nana(){car.boost=0;car.charge=0;car.vx*=.35;car.vy*=.35;hurtCar(6,RIDERS.nana.by);pop('Handbag!',car.x,car.y-60,'#cdb8ff',40);sfx.slap()},
  darren(r){r.bet=null},elf(){weird()},
  barry(){for(let i=0;i<10;i++){const a=i/10*TAU;hexes.push({k:'crust',x:car.x+Math.cos(a)*150,y:car.y+Math.sin(a)*150,vx:-Math.cos(a)*170,vy:-Math.sin(a)*170,a,l:1.4,d:5,r:10,own:null,by:'flaky pastry'})}sfx.squeak()},
  you(){car.w+=pick([-9,9]);car.a+=pick([-1.2,1.2]);S.shake=8;sfx.rev()},
  barbara(){burst(car.x,car.y,1.4);for(const e of foes)if(hyp(e.x-car.x,e.y-car.y)<240)smash(e,.7);hurtCar(7,RIDERS.barbara.by)},
  tall(){hurtCar(8,RIDERS.tall.by);sfx.ghost()}};
/* Darren will bet on anything */
const BETS=[{k:'kill',s:18,n:()=>Math.max(8,Math.round(S.kr*18*1.25)),t:n=>'Bet you can\u2019t flatten '+n+' in 18 seconds.',h:b=>`${b.p} of ${b.n} flattened`},{k:'slide',s:13,n:()=>2,t:()=>'Bet you can\u2019t hold a slide for 2 seconds.',h:()=>'Slide for 2 seconds'},
  {k:'clean',s:14,n:()=>1,t:()=>'Bet you can\u2019t go 14 seconds without getting hit.',h:()=>'Don\u2019t get hit'},{k:'boost',s:15,n:()=>4,t:()=>'Bet you can\u2019t boost 4 times in 15 seconds.',h:b=>`${b.p} of 4 boosts`},{k:'goo',s:13,n:()=>Math.max(14,Math.round(S.kr*17)),t:n=>'Bet you can\u2019t grab '+n+' bits of goo in 13 seconds.',h:b=>`${b.p} of ${b.n} goo`}];
function newBet(r){let B=pick(BETS);if(B.k===r.lk)B=pick(BETS);r.lk=B.k;const n=B.n();r.bet={k:B.k,n,p:0,l:B.s,s:B.s,h:B.h};tell('darren',B.t(n),5);sfx.msg()}
function betOver(r,won){const v=6+4*r.lv+3*S.depth;r.bet=null;r.k=rnd(7,11);if(won){spill(car.x,car.y-20,Math.min(24,v));cheer(-.2);sfx.cash();pop('Darren owes you '+v,car.x,car.y-70,'#ffd84a',32)}else{const c=Math.min(save.coins,4+S.depth);save.coins-=c;S.coins=Math.max(0,S.coins-c);cheer(.26);sfx.lose();pop(c?'You owe Darren '+c:'You owe Darren',car.x,car.y-70,'#ff8a4a',30)}tell('darren',pick(RIDERS.darren[won?'win':'lose']),2.6)}
const bet=(k,n=1)=>{const r=S.r;if(!r||!r.bet||r.bet.k!==k)return;if(k==='clean')betOver(r,0);else r.bet.p+=n};
/* take a weapon off the car without a trace */
function unbolt(k){up[k]=0;delete over[k];if(k==='pigeon'){mates=mates.filter(m=>m.k);arch=null}if(k==='ball')car.wb=null;if(k==='ufo')car.ufo=null}
function swapGun(){const L=mixUp(fitted().filter(k=>up[k]<4&&!fuse[k]&&!ripe(k)));for(const a of L){const m=WEAPONS[a].m,O=Object.keys(WEAPONS).filter(k=>WEAPONS[k].m===m&&k!==a&&!up[k]&&!gone.has(k)&&unlocked(k));if(!O.length)continue;const b=pick(O),was=up[a],o=over[a]||0,p=seat(a);unbolt(a);for(let i=0;i<Math.min(3,was+1);i++)give(b,true,true);if(was>2)over[b]=o+1;else if(o)over[b]=o;S.picks+=.5;ring(p[0],p[1],'#ff5ad8',90);for(let i=0;i<9;i++)parts.push({k:'spark',x:p[0],y:p[1],vx:rnd(-280,280),vy:rnd(-280,280),l:.35,m:.35,c:pick(ELF)});sfx.blink();pop(WEAPONS[b].n+', level '+up[b],car.x,car.y-66,'#ff9ae8',30);return b}return false}
function suitcase(){const p=local(geo.tail-26,0),q=R();for(let i=0;i<6;i++)parts.push({k:'bit',x:p[0],y:p[1],vx:rnd(-160,160),vy:rnd(-160,160),r:rnd(4,8),l:.5,m:.5,c:pick(['#a8632a','#fdf8ec','#ff5a9a','#7fd0ff'])});let t;
  if(q<.27){pies.push({x:p[0],y:p[1],t:0});t='Somebody\u2019s lunch'}else if(q<.55){spill(p[0],p[1],4+S.depth);t='Loose change'}else if(q<.8){for(let i=0;i<9;i++)goos.push({x:p[0],y:p[1],vx:rnd(-220,220),vy:rnd(-220,220),t:0});t='Jam'}else{burst(p[0],p[1],1.5);for(const e of foes)if(hyp(e.x-p[0],e.y-p[1])<190)smash(e,1.1);t='Fireworks'}pop(t,p[0],p[1]-34,'#fff1d0',26);sfx.plop()}
/* hooks: a kill, a hit, a pie. The last one says how much good the pie did you */
function rideKill(e){S.kr+=1/12;const r=S.r;if(!r||e.k==='hh')return;bet('kill');if(r.id==='kevin'){if(r.n<r.need&&++r.n>=r.need){r.m=1;tell('kevin',RIDERS.kevin.done);sfx.win()}else r.m=Math.max(r.m,.12+.36*r.n/r.need);if(R()<.3+.12*r.lv){fires.push({x:e.x,y:e.y,l:2.2,m:2.9,d:Math.max(18,e.max*.42),ph:R()*9,src:'perk'});if(fires.length>170)fires.shift()}}}
function rideHurt(){bet('clean');const r=S.r;if(r&&r.id==='barbara'){cheer(-.25);if(r.m>0&&every('glare',3500))pop('Barbara saw that',car.x,car.y-62,'#fdf3dc',26)}}
/* true if he pulled you out of the way */
function rideDodge(){const r=S.r;if(!r||r.id!=='you'||r.out||R()>1/ridNum('you',r.lv))return false;const c=car,s=pick([-1,1]);c.vx+=-Math.sin(c.a)*s*380;c.vy+=Math.cos(c.a)*s*380;c.inv=.55;sfx.whip();pop(pick(RIDERS.you.dodge),c.x,c.y-52,'#ffb05a',30);return true}
function ridePie(n){const r=S.r;if(!r||r.out)return n;if(r.id==='you'){cheer(.34);sfx.chomp();pop(pick(['Mine','Ta','That one\u2019s his']),car.x,car.y-52,'#ffb05a',28);return 0}if(r.id==='barry'){cheer(-.2);tell('barry',pick(RIDERS.barry.ate),2.6)}return n}
const pieOdds=()=>S.r&&S.r.id==='barry'&&!S.r.out?3+.7*S.r.lv:1;
/* nearly dead counts as dead */
const rideReap=()=>S.r&&S.r.id==='tall'&&!S.r.out?.22+.05*S.r.lv:0;
function stepRiders(dt){S.kr*=1-dt/12;stepThumbs(dt);const r=S.r;if(!r||car.dead)return;r.t+=dt;if(r.cd>0)r.cd-=dt;if(!r.out)FEEL[r.id](r,dt);
  if(r.m<=0&&r.id!=='kevin'&&!r.out&&r.cd<=0){r.m=.24;r.cd=9;tell(r.id,RIDERS[r.id].mad,2.6);MAD[r.id](r)}
  if(S.phase==='run'){r.c-=dt;if(r.c<=0&&S.t-(S.saidT||-9)>4&&$('say').hidden&&$('banner').hidden){r.c=rnd(19,27);const q=RIDERS[r.id].chat,m=memo(r.id);tell(r.id,q[m.i++%q.length])}}
  if(S.phase==='boss'&&boss){if(r.bt>0&&!r.out&&!r.leap&&(r.bt-=dt)<=0)takeSides(r);if(r.leap)stepLeap(r,dt)}}

/* ---------- At the boss ---------- */
function rideBoss(){const r=S.r;if(!r)return;r.bet=null;r.bt=3.6;r.leap=null}
function takeSides(r){const D=RIDERS[r.id];if(r.m>=.5){tell(r.id,D.help);const b=mainPart();r.leap={t:0,x0:car.x,y0:car.y,b};sfx.whip();r.bt=27}
  else if(r.m<.34&&!r.turned){tell(r.id,D.turn);r.out=r.turned=1;KIND.hh.n=D.by;const p=mainPart(),a=p?Math.atan2(p.y-car.y,p.x-car.x):0,e=addFoe('hh',car.x+Math.cos(a)*170,car.y+Math.sin(a)*170);e.id=r.id;e.mini=1;e.nm=D.n;e.cd=1.4;ring(e.x,e.y,D.c,120);sfx.growl();banner('Traitor',D.n+' has changed sides')}
  else if(!r.turned){tell(r.id,D.quiet?'Barbara is staying in the car.':D.n+' is staying in the car.');r.bt=14}}
/* the bit of the boss that matters */
const mainPart=()=>{if(!boss)return null;const L=bossParts().filter(b=>b.k!=='seg'&&b.k!=='comp');return L.length?pick(L):bossParts()[0]};
/* knock a share off a boss. Leaves the last bit for you */
function bossHurt(f,all){if(!boss||S.phase!=='boss')return;const L=all?bossParts():[mainPart()].filter(Boolean);for(const b of L){if(b.k==='comp'){hitBoss(b,b.max*f*3,'other');continue}const d=Math.min(b.max*f,b.hp-b.max*.02);if(d>0){hitBoss(b,d,'other');b.dn=(b.dn||0)+d;b.dt=0;tally(b)}}}
function stepLeap(r,dt){const L=r.leap,D=RIDERS[r.id];L.t+=dt;const b=L.b&&!L.b.dead?L.b:L.b=mainPart();if(!b){r.leap=null;return}const by=b.y-(b.z||0);if(L.t<.7){const k=L.t/.7;L.x=lerp(L.x0,b.x,k);L.y=lerp(L.y0,by,k)-Math.sin(k*Math.PI)*170;L.rot=k*TAU}
  else if(!L.hit){L.hit=1;L.x=b.x;L.y=by;bossHurt(.09+.025*r.lv);burst(b.x,by,1.6);wave(b.x,by,34);S.shake=15;S.slowT=.35;sfx.bonk();sfx.boom();pop(D.whack,b.x,by-80,D.c,52)}
  else if(L.t<1.5){const k=(L.t-.8)/.7;if(k>0){L.x=lerp(b.x,car.x,k);L.y=lerp(by,car.y,k)-Math.sin(k*Math.PI)*130;L.rot=-k*TAU}}else r.leap=null}
KIND.hh={hp:300,r:30,dmg:9,goo:6,n:'a hitchhiker'};BITS.hh=['#fff1d0','#ffd84a','#ff5a9a'];
/* somebody you gave a lift to, throwing things at you */
AI.hh=(e,dt,dx,dy,d)=>{e.cd-=dt;if(!e.st){const a=Math.atan2(-dy,-dx)+.75*Math.sin(e.t*.9+1);glide(e,car.x+Math.cos(a)*270,car.y+Math.sin(a)*240,330,3.6,dt);if(e.cd<0){e.st=1;e.tm=.45;sfx.aim()}}else{calmDown(e,dt);e.tm-=dt;if(e.tm<=0){const a=Math.atan2(dy+car.vy*.3,dx+car.vx*.3);for(const o of[-.26,0,.26])hexes.push({k:'prop',id:e.id,x:e.x+Math.cos(a)*34,y:e.y-20+Math.sin(a)*34,vx:Math.cos(a+o)*330,vy:Math.sin(a+o)*330,a:a+o,l:2.6,d:9,r:13,own:e,by:RIDERS[e.id].by});e.st=0;e.cd=rnd(1.1,1.9);sfx.whip()}}};
FELL.hh=e=>{const r=S.r;burst(e.x,e.y,1);wave(e.x,e.y,26);spill(e.x,e.y,6);hexes=hexes.filter(h=>h.own!==e);if(r){r.out=0;r.m=.45;r.bt=0;if(S.phase==='boss'&&!car.dead)tell(r.id,RIDERS[r.id].sorry)}};

/* ---------- Getting out ---------- */
/* after the boss, on the win page. What they thought of the drive decides how they greet you next time */
function rideOver(){const r=S.r;S.bye=null;if(!r)return;const D=RIDERS[r.id],m=memo(r.id),good=!r.turned&&r.m>=.4||r.id==='kevin'&&r.n>=r.need;S.r=null;const was=ridLv(r.id);m.how=good?'ok':'cross';if(good)m.ok++;const lv=ridLv(r.id),up1=good&&lv>was,g0=good?{...D.gift}:null;if(g0&&g0.c)g0.c+=10*(S.depth-1);if(up1&&lv>1)g0.j=1;if(g0){pay(g0);S.coins+=g0.c||0}ev('lift');store();S.bye={id:r.id,t:good?D.bye:D.huff,g:g0?prizeText(g0):'',lv:up1?KNOWN[lv]:'',bad:!good}}
function rideDied(){const r=S.r;if(!r)return'';memo(r.id).how='died';S.r=null;return RIDERS[r.id].walk}
function byeCard(o){const D=RIDERS[o.id],c=mk(120,120),x=c.getContext('2d'),d=el('div','loot bye'),t=el('p');x.fillStyle=D.c;x.fillRect(0,0,120,120);const f=mk(116,116);face(f,o.id,o.bad);x.drawImage(f,2,2);t.append(el('b','',D.n+(o.lv?'. '+o.lv+' now':'')),el('span','',D.quiet?o.t:'\u201c'+o.t+'\u201d'));if(o.g)t.append(el('span','has',o.g));d.append(c,t);return d}
/* the page in the book */
function bookRiders(L){for(const id in RIDERS){const D=RIDERS[id],q=save.riders[id],met=q&&q.n,lv=ridLv(id),d=el('div','rec rid'+(lv>2?' got':'')),c=mk(104,104),x=c.getContext('2d'),t=el('p');x.fillStyle=met?D.c:'#3b3a58';x.fillRect(0,0,104,104);const f=mk(100,100);if(met)face(f,id,q.how==='cross'||q.how==='left'||q.how==='hit');else{face(f,id,0);const y=f.getContext('2d');y.globalCompositeOperation='source-in';y.fillStyle='#14162a';y.fillRect(0,0,100,100)}x.drawImage(f,2,2);
    t.append(el('b','',met?D.n:'???'),el('span','',met?ridText(id,'does').replace(/\{n\}/,'a few'):'Still out there somewhere with a thumb out.'));if(met){const p=el('span','pips');for(let i=0;i<3;i++)p.append(el('u',i<lv?'on':''));p.append(el('em','',KNOWN[lv]+', '+(q.ok===1?'1 good ride':q.ok+' good rides')));t.append(p)}d.append(c,t);L.append(d)}}

/* the bottom of the left column: who is in the seat and how they are finding it */
let seatK='';
function seatHud(){const r=S.r,e=$('seat'),on=!!r&&S.phase!=='road'&&S.phase!=='beam';e.hidden=!on;if(!on){seatK='';return}const D=RIDERS[r.id],b=r.bet,cross=r.m<.34&&r.id!=='kevin'?1:0,t=r.out?'Has changed sides':b?b.h(b)+', '+Math.ceil(b.l)+' s':r.id==='kevin'?r.n>=r.need?'Logbook full':'Logbook '+r.n+' of '+r.need:S.phase==='boss'&&r.id==='darren'?'Watching':D.hud,k=[r.id,cross,r.out?1:0,t].join('|');
  if(k!==seatK){seatK=k;face($('seatC'),r.id,cross);$('seatT').textContent=t;e.classList.toggle('mad',!!cross);e.classList.toggle('out',!!r.out)}const v=r.id==='kevin'?clamp(r.n/r.need,0,1):b?b.k==='clean'?1-b.l/b.s:clamp(b.p/b.n,0,1):r.m,h=$('seatB').firstElementChild;h.style.transform=`scaleX(${v})`;h.style.background=b?'#ffd84a':v>=.5?'#a8e81e':v>.33?'#ffc93a':'#ff4a2a'}
