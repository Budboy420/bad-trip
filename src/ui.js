/* ---------- Screens, controls and the main loop ---------- */
const SCR=['title','cards','bossCard','dead','win','pause','garage','book','shed','dairy','scratch','bin','mum','dash','oven','story','bench','board','fork','lift','name','carry'];
const show=id=>{$('drift').hidden=$('stick').hidden=$('move').hidden=true;for(const s of SCR)$(s).hidden=s!==id;$('hud').hidden=id==='title';$('say').hidden=true;$('banner').hidden=true;hint('')};
const hideAll=()=>{$('drift').hidden=!touchy;for(const s of SCR)$(s).hidden=true;$('hud').hidden=false};
let sayT,banT;
function pulse(e){e.hidden=false;e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}
function say(t,s=4.2){const e=$('say');e.classList.remove('who');e.textContent=t;pulse(e);clearTimeout(sayT);sayT=setTimeout(()=>e.hidden=true,s*1000)}
function banner(a,b){const e=$('banner');e.classList.toggle('lower',!$('say').hidden);e.children[0].textContent=a;e.children[0].dataset.t=a;e.children[1].textContent=b;e.children[1].hidden=!b;pulse(e);clearTimeout(banT);banT=setTimeout(()=>e.hidden=true,2900)}
function hint(t){$('hint').textContent=t;$('hint').hidden=!t}
const mmss=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

/* little pictures for cards, slots and the garage */
function icon(id,o={}){const c=mk(168,168),x=c.getContext('2d'),fin=!o.plain&&up[id]>3||id.fin;if(id.fin)id=id.fin;const mix=o.mix||(!o.plain&&fuse[id]||[]).map(p=>p.k);x.scale(2,2);x.lineJoin=x.lineCap='round';
  if(o.bare);else if(mix.length){/* cooked: rays in the colours of everything that went in */const Q=[FC[id],...mix.map(k=>FC[k])];x.fillStyle=INK;x.fillRect(0,0,84,84);for(let i=0;i<16;i++){x.fillStyle=i%2?'#1c1030':Q[(i/2|0)%Q.length];x.beginPath();x.moveTo(42,42);x.arc(42,42,66,i*TAU/16,(i+1)*TAU/16);x.fill()}x.drawImage(glow('#ffffff'),2,2,80,80)}
  else if(fin){x.fillStyle='#ffd84a';x.fillRect(0,0,84,84);x.fillStyle='#ff9d2b';for(let i=0;i<12;i++){x.beginPath();x.moveTo(42,42);x.arc(42,42,66,i*TAU/12,i*TAU/12+TAU/24);x.fill()}}
  else{x.fillStyle=WEAPONS[id]?FAM[WEAPONS[id].f]:FAM.part;x.fillRect(0,0,84,84)}
  const spr=(s,k,rot=0,dx=0,dy=0,fx=1)=>{x.save();x.translate(42+dx,42+dy);x.rotate(rot);x.scale(fx,1);const m=k/Math.max(s.width,s.height);x.drawImage(s,-s.width*m/2,-s.height*m/2,s.width*m,s.height*m);x.restore()};
  if(PARTS[id]){x.translate(10,10);drawPart(x,id);return c}
  const D={guns:()=>fin?spr(SP.gat,80,-.6):(spr(SP.gun[0],136,-.6,-7,-10),spr(SP.gun[0],136,-.6,8,9)),rail:()=>{if(fin)spr(SP.gun[1],74,-.6,-9,-9);spr(SP.gun[1],82,-.6,fin?7:0,fin?7:0)},
    tesla:()=>{if(fin){spr(SP.cloud,78,0,0,-9);x.save();x.translate(42,60);x.lineWidth=9;x.strokeStyle=INK;const z=new Path2D('M4 -10 L-7 4 L4 4 L-5 19');x.stroke(z);x.lineWidth=4.4;x.strokeStyle='#e8ff7a';x.stroke(z);x.restore();return}spr(SP.cables,62,0,0,4);x.save();x.translate(42,42);for(const[w,k]of[[9,INK],[4.4,'#fffbe0']]){x.lineWidth=w;x.strokeStyle=k;x.stroke(new Path2D('M-30 -30 L-14 -20 L-20 -8 L-2 2 M30 -30 L16 -16 L26 -8 L8 4'))}x.restore()},
    jet:()=>{shp(x,'M54 26 Q74 34 82 42 Q74 52 54 58 Z',fin?'#8a45ff':'#ff7a1f',4);shp(x,'M54 34 Q66 40 70 42 Q64 46 54 50 Z',fin?'#d9c8ff':'#ffe58a',0);spr(SP.jet,62,0,-8)},
    tent:()=>{for(const[p,w]of[['M18 78 Q10 40 34 30 Q56 22 52 42 Q46 54 36 46',13],['M50 80 Q80 66 70 38 Q62 16 78 12',11]]){x.strokeStyle=INK;x.lineWidth=w+7;x.stroke(new Path2D(p));x.strokeStyle=fin?'#9a5be6':PINK;x.lineWidth=w;x.stroke(new Path2D(p));x.strokeStyle=fin?'#dcc2ff':'#ffc4d6';x.lineWidth=3;x.setLineDash([.1,9]);x.stroke(new Path2D(p));x.setLineDash([])}},
    teeth:()=>{x.save();x.translate(42,40);x.rotate(Math.PI/2);x.translate(-24,-42);x.scale(1.24,1.24);drawJaw(x,3);x.restore()},eyes:()=>{eyeball(x,28,34,19,fin?'#8a45ff':'#d8322f',4,3,4.5);eyeball(x,59,46,16,fin?'#8a45ff':'#d8322f',-3,-2,4.5);eyeball(x,38,65,11,fin?'#8a45ff':'#d8322f',1,-3,4)},
    halo:()=>fin?spr(SP.eyeOrb,74):spr(SP.halo,80),fire:()=>{if(fin){spr(SP.flame[0],46,0,-20,10);spr(SP.flame[2],46,0,20,10)}spr(SP.flame[1],70)},horns:()=>{spr(SP.horn,44,-1.35,16,0);spr(SP.horn,44,1.35,-16,0,-1);if(fin)spr(SP.flame[1],34,0,0,18)},
    pigeon:()=>{spr(SP.pigeon[0],82);if(fin)spr(SP.halo,40,.1,14,-25)},llama:()=>{if(fin)for(const a of[-.5,.35]){x.save();x.translate(56,26);x.rotate(a);x.lineWidth=7;x.strokeStyle=INK;x.beginPath();x.moveTo(-70,0);x.lineTo(60,0);x.stroke();x.lineWidth=3.4;x.strokeStyle='#ff3b30';x.stroke();x.restore()}spr(SP.llama[0],78)},
    blades:()=>{if(fin)spr(SP.saw,44,0,-20,-18);spr(SP.saw,fin?62:74,.2,fin?9:0,fin?9:0)},pies:()=>{if(fin){spr(SP.bomb,42,-.2,-20,12);spr(SP.bomb,42,.2,21,12);spr(SP.bomb,48,0,0,-13)}else spr(SP.bomb,72)}};
  Object.assign(D,{tramp:()=>{if(fin){spr(SP.tramp,46,-.35,-18,-17);spr(SP.tramp,46,.35,18,-13)}spr(SP.tramp,fin?58:78,0,0,fin?15:0)},cat:()=>{if(fin){spr(SP.cat[1],44,0,-20,-18);spr(SP.cat[1],44,0,21,-18,-1)}spr(SP.cat[fin?1:0],fin?58:76,0,0,fin?13:0)},
    doof:()=>{for(let i=0;i<3;i++){x.lineWidth=5-i;x.strokeStyle=fin?['#ff5a9a','#fff','#ff5a9a'][i]:INK;x.beginPath();x.arc(42,42,(fin?31:33)+i*7,0,TAU);x.stroke()}spr(SP.speaker,60)},vac:()=>{if(fin){x.fillStyle='#1a0a34';x.beginPath();x.arc(42,42,36,0,TAU);x.fill();for(let i=0;i<4;i++){x.lineWidth=5;x.strokeStyle=['#5a2aa8','#8a45ff','#c98aff','#fff'][i];x.beginPath();x.arc(42,42,33-i*7,i*1.7,i*1.7+3.4);x.stroke()}}spr(SP.vac,fin?62:76)},
    jandal:()=>fin?spr(SP.bigJandal,92,-.62):spr(SP.jandal,82,-.62),bins:()=>{if(fin){spr(SP.wbin,44,-.2,-23,4);spr(SP.wbin,44,.2,23,4)}spr(SP.wbin,fin?56:74)},ball:()=>{if(fin)return spr(SP.caravan,84,-.12);path(x,'M12 8 L36 32',10,INK);x.setLineDash([7,5]);path(x,'M12 8 L36 32',5,CHROME);x.setLineDash([]);spr(SP.wball,62,0,7,9)},
    ufo:()=>{x.fillStyle='rgba(200,255,120,.8)';x.beginPath();x.moveTo(30,34);x.lineTo(54,34);x.lineTo(72,86);x.lineTo(12,86);x.fill();if(fin)for(const a of[-19,0,19])spr(SP.mower[0],24,a*.02,a,24);else spr(SP.mower[0],30,.3,0,20);spr(SP.ufo,fin?88:76,0,0,-14)}});
  D[id]();
  /* little badges for whatever has been microwaved into it */
  mix.slice(0,4).forEach((k,i)=>{const z=i?25:36,[u,v]=[[62,60],[17,64],[66,18],[16,18]][i];x.drawImage(sticker(icon(k,{plain:1,bare:1}),7,i%2?'#fff1d0':'#fff'),u-z/2,v-z/2,z,z)});if(mix.length){x.lineWidth=5;x.strokeStyle='#ffe14a';x.strokeRect(2.5,2.5,79,79)}
  return c}
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* the build sheet: weapon spots on one row, part spots on the next */
function sheet(box,tap){box.textContent='';box.style.setProperty('--n',6+partSpots());const add=(id,lab)=>{const lv=id?up[id]:0,d=el(tap&&id?'button':'div','slot'+(id?'':' none')+(lv>3?' fin':'')+(fuse[id]?' hot':''));if(id){if(tap){d.dataset.id=id;d.onclick=()=>tap(id)}d.append(icon(id));const p=el('i');for(let i=0;i<3;i++)p.append(el('u',i<lv?'on':''));d.append(p);d.setAttribute('aria-label',(WEAPONS[id]?wName(id):PARTS[id].n)+', level '+lv)}else d.append(el('em'));d.append(el('small','',lab));box.append(d)};
  for(const m in SPOTS)add(onSpot(m),SPOTS[m]);const k=kitted();for(let i=0;i<partSpots();i++)add(k[i],'Part')}
function deal(){const out=offers(),box=$('deal');box.textContent='';box.classList.toggle('four',out.length>3);S.dealT=performance.now();
  for(const q of out){const plus=q[0]==='+',k=plus?q.slice(1):q,w=WEAPONS[k],p=PARTS[k],lv=up[k],fin=w&&!plus&&lv===3,b=el('button','card'+(fin?' fin':plus?' plus':'')),t=el('span');const ic=icon(fin?{fin:k}:k);ic.setAttribute('aria-hidden','true');
    const hd=el('b','',w?wName(k,fin?4:lv):p.n),gn=gain(q);if(gn>=1)hd.append(el('i','gain','+'+big(gn)));
    t.append(hd,el('em','',fin?'Final form of '+w.n:plus?'Turn it up':w?SPOTS[w.m]+(lv?', level '+(lv+1):', new weapon'):lv?'Part, level '+(lv+1):'New part'),el('span','',plus?'Everything it does hits 15% harder.':fin?w.fd:(w||p).d[lv]));
    if(w)t.append(el('span','fig',lv?figText(facts(k),plus?turned(k):facts(k,lv+1)):figText(facts(k,1))));
    if(w&&!lv)t.append(el('small',up[w.k]?'has':'','+ '+PARTS[w.k].n+' = final form'+(up[w.k]?'. Got it':'')));
    if(p){const own=fitted().filter(q=>WEAPONS[q].k===k&&up[q]<4);if(own.length&&!lv)t.append(el('small','has','Final form for your '+own.map(q=>WEAPONS[q].n).join(' and ')))}
    b.append(ic,t);b.onclick=()=>take(q);box.append(b)}
  $('bShuf').hidden=S.shuffles<1;$('bShuf').textContent='Shuffle, '+S.shuffles+' left';return out.length}
function openCards(){
  S.mode='cards';stick.on=false;in_.drift=0;sfx.level();sheet($('fit'));$('cHelp').hidden=S.picks>=3;
  if(!deal()){heal(60);S.pend=0;S.mode='play';return}show('cards')}
$('bShuf').onclick=()=>{if(S.mode!=='cards'||S.shuffles<1||performance.now()-S.dealT<300)return;S.shuffles--;sfx.shuffle();deal()};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const turned=k=>{over[k]=(over[k]||0)+1;const f=facts(k);over[k]--;return f};
function take(k){if(S.mode!=='cards'||performance.now()-S.dealT<400)return;const w=WEAPONS[k];give(k);S.pend--;const fin=up[k]>3;fin?sfx.final():sfx.pick();
  if(S.pend>0&&!fin){openCards();return}hideAll();S.mode='play';car.inv=Math.max(car.inv,1.1);wave(car.x,car.y,fin?44:16);S.flash=[...rgb(w?FAM[w.f]:FAM.part),fin?.8:.35];if(fin){S.shake=12;banner(wName(k),w.fd)}}

let deadLine=null;
function showDead(){const walk=rideDied();
  const q=logRun(S.by),A=ladder(),i=A.indexOf(q),t=S.past+S.clock;if(t>save.best)save.best=t;endWeird();save.clone++;save.seen=true;store();
  S.mode='dead';const old=S.defect;const at=WEAPONS[CARS[save.car].start].m;do S.defect=pick(DEFECTS);while(S.defect===old||S.defect.spot===at);paintCar();
  $('dN').textContent='Clone '+save.clone;$('dN').dataset.t='Clone '+save.clone;$('dStory').textContent=save.clone>8&&R()<.8?pick(LATER):CLONES[Math.min(8,save.clone)];$('dDef').textContent=S.defect.n+'.';$('dDefT').textContent=S.defect.d;
  $('dStat').textContent=`${kmText(q.km)}${i<0?'':i?', '+nth(i+1)+' furthest ever':', further than anyone has ever been'}.${i>0&&save.board[0]===q&&save.board.length>1?' Your best yet.':''}${S.by?' Killed by '+S.by+'.':''}`;deadLine=()=>{const B=ladder().reverse(),mine=o=>who(o.nm)===who(q.nm),up1=B.find(o=>o.mate&&o.km>q.km)||B.find(o=>o!==q&&o.km>q.km);$('dNext').textContent=(up1?kmText(Math.max(.1,up1.km-q.km))+' short of '+(up1.rival||up1.mate?up1.n:up1.nm&&!mine(up1)?up1.nm:'clone '+up1.c)+'. ':'')+S.kills+' flattened, '+S.coins+' coin'+(S.coins===1?'':'s')+'.'+(q.s?' '+q.w+' did '+q.s+'% of the damage.':'')+(walk?' '+walk:'')};$('dBoss').hidden=!save.boss;vat($('vat'),carPic);hub();endRun(q,()=>{S.mode='dead';deadLine();show('dead');$('hud').hidden=true})}
const want=()=>Object.keys(CARS).filter(k=>!save.own.includes(k)&&CARS[k].price<=save.coins).pop();
function vat(c,pic,locked){const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.scale(2,2);x.lineJoin=x.lineCap='round';const A=locked?['#1d2140','#3d4a86','#6675c4','#b9c4ff']:['#1c3a12','#78c21a','#a8e81e','#dcff9a'];
  const t=shp(x,'M34 12 H266 Q292 12 292 62 Q292 112 266 112 H34 Q8 112 8 62 Q8 12 34 12 Z',A[0],5);inside(x,t,()=>{x.fillStyle=A[1];x.fill(new Path2D('M0 26 Q75 18 150 26 T300 26 V130 H0 Z'));x.fillStyle=A[2];x.fill(new Path2D('M0 26 Q75 18 150 26 T300 26 V34 Q225 42 150 34 T0 34 Z'));for(let i=0;i<15;i++){x.beginPath();x.arc(24+i*18.5,96-h2(i,2,4)*58,2+h2(i,5,1)*5,0,7);x.lineWidth=2;x.strokeStyle=A[3];x.stroke()}
    x.save();x.translate(150,68);x.rotate(-.06);const w=pic.ww*1.36,h=pic.wh*1.36;x.drawImage(pic,-w/2,-h/2,w,h);x.restore();x.fillStyle='rgba(255,255,255,.28)';x.fill(new Path2D('M22 20 H278 Q284 28 285 38 H15 Q16 28 22 20 Z'))});x.lineWidth=5;x.strokeStyle=INK;x.stroke(t);
  for(const s of[2,276])shp(x,`M${s} 4 h22 v116 h-22 Z`,DGREY,4);
  if(locked){x.save();x.translate(262,86);x.lineWidth=11;x.strokeStyle=INK;x.stroke(new Path2D('M-9 0 V-9 Q-9 -20 0 -20 Q9 -20 9 -9 V0'));x.lineWidth=5;x.strokeStyle=CHROME;x.stroke(new Path2D('M-9 0 V-9 Q-9 -20 0 -20 Q9 -20 9 -9 V0'));shp(x,'M-16 -2 H16 V22 H-16 Z','#ffc93a',4);x.fillStyle=INK;x.beginPath();x.arc(0,8,4,0,7);x.fill();x.fillRect(-1.8,8,3.6,8);x.restore()}}
function pause(v){if(v&&S.mode==='play'){S.mode='pause';Snd.play=false;/* if the app gets closed from here, the distance still counts */if(S.km>=.3)save.live=runCard('');store();sheet($('pFit'),showFact);$('pPow').textContent='Power '+big(carPower())+'.';$('pPow').append(el('span','',' That\u2019s roughly the damage it does every second in a crowd.'));const o=fitted().sort((a,b)=>(S.dealt[b]||0)-(S.dealt[a]||0))[0];showFact(o||kitted()[0]);$('pKick').hidden=!S.r||!!S.r.out;if(S.r)$('pKick').textContent=S.r.id==='elf'?'Put the elf out':S.r.id==='tall'?'Ask him to get out':S.r.id==='you'?'Kick yourself out':'Kick '+RIDERS[S.r.id].n+' out';show('pause')}else if(!v&&S.mode==='pause'){hideAll();S.mode='play';Snd.play=true}}
const showFact=id=>{$('pFact').textContent='';if(!id)return;$('pFact').append(factCard(id));for(const b of $('pFit').children)b.classList.toggle('sel',b.dataset.id===id)};
function toTitle(){home='title';if(save.live)logRun('',0,save.live);store();resetRun();topUp();for(const k of[spec.start,'horns','horns','tent','tent','fire','fire','halo','llama','wing','cage'])give(k,true);mates=[];S.mode='title';S.phase='run';S.melt=.66;Snd.play=false;Snd.boss=false;paintCar();
  const n=save.slices.length,bt=S.pay?`Back pay for your clones: ${S.pay} coins.`:n>4?'All five slices. The pie is out there.':n?`${n} of 5 slices.${save.bestKm?' Furthest '+kmText(save.bestKm)+'.':''}`:save.bestKm?`Furthest ${kmText(save.bestKm)}. You are on clone ${save.clone}.`:save.best?`Longest trip so far ${mmss(save.best)}. You are on clone ${save.clone}.`:'';$('best').lastElementChild.textContent=bt;$('best').hidden=!bt;$('tPie').hidden=!n;if(n){const x=$('tPie').getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,96,96);x.lineJoin=x.lineCap='round';drawSlices(x,48,46,40,n)}$('tLine').textContent=save.thurs>1?'It\u2019s Thursday again. You want a pie.':'All you wanted was a pie.';$('bReplay').hidden=!(save.seen||save.clone>1);$('how').hidden=save.clone>2||save.wins>0;titleLine();hub();show('title')}

/* ---------- Garage ---------- */
let home='title';
function garage(from){sndStart();if(from)home=from;S.mode='garage';store();kitty();const lot=$('lot');lot.textContent='';
  for(const k in CARS){const C=CARS[k],own=save.own.includes(k),d=el('article','spec'+(k===save.car?' now':'')),cv=el('canvas');cv.width=600;cv.height=248;cv.setAttribute('role','img');cv.setAttribute('aria-label',C.n+(own?'':', locked')+', in a tank');vat(cv,carArt(k,own?(save.clone-1)%9:0,own&&save.paint[k]),!own);
    const bars=el('dl');for(const[n,v]of[['Speed',(C.top-400)/250],['Health',C.hp/180],['Grip',(C.grip-4.2)/3.4]]){const i=el('i');i.style.transform=`scaleX(${clamp(v,.06,1)})`;const q=el('dd');q.append(i);bars.append(el('dt','',n),q)}
    const st=el('p','with');st.append(icon(C.start,{plain:1}),el('span','','Starts with '+WEAPONS[C.start].n.toLowerCase()+(C.lv?' at level '+C.lv:'')+'. '+C.q+' Big move: '+MOVES[k].n.toLowerCase()+'.'));
    const b=el('button','big'),left=C.price-save.coins;if(own){b.textContent='Drive it';b.onclick=()=>{save.car=k;store();begin(false)}}else if(left<=0){b.textContent='Bust it out, '+C.price;b.className='big buy';b.onclick=()=>{if(save.coins<C.price)return;save.coins-=C.price;save.own.push(k);save.car=k;store();sfx.cash();garage();toCar(k)}}else{b.textContent=left+' more coin'+(left===1?'':'s');b.disabled=true}
    const km=save.km[k]||0,l=carLv(k),nx=LEVELS[l-1],sp=spanners(k),od=el('button','odo'+(sp?' go2':''));if(own){od.append(el('b','','Level '+l),el('span','',sp?sp+(sp>1?' spanners':' spanner')+' to spend':nx?kmText(nx-km)+' to the next upgrade':km.toFixed(0)+' km'),pic('spanner',64));od.onclick=()=>openBench(k)}
    const pb=el('button','coat');if(own&&save.paints.length){const q=save.paint[k];pb.append(pic('paint',64),el('span','',q?PAINTS[q]:'Clone colours'));pb.setAttribute('aria-label','Change the paint. Now: '+(q?PAINTS[q]:'clone colours'));pb.onclick=()=>{const o=['',...save.paints],i=(o.indexOf(q||'')+1)%o.length;save.paint[k]=o[i];if(k===save.car)paintCar();sfx.shuffle();store();const x=$('lot').scrollLeft;garage();$('lot').scrollLeft=x}}
    d.dataset.k=k;const tx=el('div','info');const h=el('h3','',C.n),tr=el('small','trip',TRIPS[C.trip].n);tr.style.background=TRIPS[C.trip].c;h.append(tr);tx.append(h,el('p','',C.d),bars,st);if(own){tx.append(od);if(save.paints.length)tx.append(pb)}tx.append(b);d.append(cv,tx);lot.append(d)}
  show('garage');$('hud').hidden=true}
const toCar=(k,quick)=>{const c=[...$('lot').children].find(e=>e.dataset.k===k);if(c)$('lot').scrollTo({left:c.offsetLeft-($('lot').clientWidth-c.clientWidth)/2,behavior:quick||calm?'auto':'smooth'})};
const nudge=d=>{const l=$('lot'),c=[...l.children],m=l.scrollLeft+l.clientWidth/2;let i=c.reduce((b,e,j)=>Math.abs(e.offsetLeft+e.clientWidth/2-m)<Math.abs(c[b].offsetLeft+c[b].clientWidth/2-m)?j:b,0);i=clamp(i+d,0,c.length-1);toCar(c[i].dataset.k)};
const openGarage=from=>{S.pay=0;garage(from);toCar(want()||save.car,true)};
$('gPrev').onclick=()=>nudge(-1);$('gNext').onclick=()=>nudge(1);$('gBack').onclick=()=>goHome();$('gShed').onclick=()=>openShed();
/* the book: final forms keep their name secret until you make one, and everything that has been in the microwave gets written down */
let bFrom='garage',bTab=0;function book(from,tab=bTab){if(from)bFrom=from;bTab=tab;S.mode='book';const L=$('recipes');L.textContent='';for(const i of[0,1,2])$('bT'+i).setAttribute('aria-pressed',i===tab);if(tab>1)bookRiders(L);else if(tab)bookMix(L);else for(const m in SPOTS)for(const k in WEAPONS){const w=WEAPONS[k];if(w.m!==m)continue;const f=save.found.includes(k),lock=!unlocked(k),d=el('div','rec'+(f?' got':'')),t=el('p');const a=lock?pic('phone',128,'#c3ccda'):icon(k,{plain:1});t.append(el('b','',f?w.fn:'???'),el('span','',lock?w.n+'. Mum has this one, so check her list':w.n+' at level 3, plus '+PARTS[w.k].n.toLowerCase()+(f?'. '+w.fd:'')));d.append(a,icon(w.k,{plain:1}),t);L.append(d)}
  const W0=Object.keys(WEAPONS).length;$('bCount').textContent=tab>1?Object.values(save.riders).filter(q=>q.n).length+' of '+Object.keys(RIDERS).length+' met':tab?save.fused.length+' of '+W0*(W0-1)+' made':save.found.length+' of '+W0+' found';show('book');$('hud').hidden=true;L.scrollTop=0}
$('gBook').onclick=()=>book('garage');$('pBook').onclick=()=>book('pause');$('bT0').onclick=()=>book(null,0);$('bT1').onclick=()=>book(null,1);$('bT2').onclick=()=>book(null,2);$('bkBack').onclick=()=>{if(bFrom==='pause'){S.mode='pause';show('pause')}else if(bFrom==='garage')garage();else goHome()};
function begin(skip){sndStart();hideAll();startRun(skip);if(S.phase==='road'){S.cap=0;hint(touchy?'Left thumb steers. Hold the right side to slide, let go to boost.':'Arrows or WASD to drive. Hold space to slide, let go to boost.')}else if(!skip&&S.defect)banner('Clone '+save.clone,S.defect.n);}
$('bStart').onclick=()=>begin(false);$('bSkip').onclick=()=>begin(true);$('bReplay').onclick=()=>{save.clone=1;save.seen=false;S.defect=null;store();begin(false)};
$('dGo').onclick=()=>begin(false);$('dBoss').onclick=()=>begin(true);$('wDeep').onclick=()=>fork();$('wTitle').onclick=()=>endRun(logRun('',true),toTitle);$('pTitle').onclick=()=>endRun(logRun(''),toTitle);$('bcGo').onclick=beginBoss;
$('pKick').onclick=()=>{kickOut();$('pKick').hidden=true;sfx.thunk()};$('pGo').onclick=()=>pause(false);$('pAgain').onclick=()=>endRun(logRun(''),()=>begin(false));$('pNum').onclick=()=>{save.nums=!save.nums;store();numLbl()};$('bPause').onclick=()=>pause(true);
const numLbl=()=>{$('pNum').textContent=save.nums?'Numbers are on':'Numbers are off';$('pNum').setAttribute('aria-pressed',save.nums)};numLbl();
const sndLbl=()=>{for(const b of document.querySelectorAll('.snd')){b.setAttribute('aria-pressed',Snd.on);b.classList.toggle('off',!Snd.on)}$('pSnd').textContent=Snd.on?'Sound is on':'Sound is off'};
for(const b of document.querySelectorAll('.snd'))b.onclick=()=>{sndStart();sndOn(!Snd.on);sndLbl()};sndLbl();
$('how').textContent=touchy?'Left thumb steers. Hold the right side to slide, let go to boost. Kills charge up your big move.':'Arrow keys or WASD to drive. Hold space to slide, let go to boost. Kills charge up your big move, and E sets it off.';

/* thumbs: left side steers, right side slides, a drag anywhere steers */
const pad=$('pad'),fing={};let sid=null,did=null;
function setStick(p){let dx=p.x-p.ox,dy=p.y-p.oy;const d=hyp(dx,dy),m=54;if(d>m){p.ox=p.x-dx/d*m;p.oy=p.y-dy/d*m;dx=dx/d*m;dy=dy/d*m}stick.x=dx;stick.y=dy;stick.m=Math.min(1,d/m);const e=$('stick');e.style.transform=`translate(${p.ox}px,${p.oy}px)`;e.firstElementChild.style.transform=`translate(${dx}px,${dy}px)`}
/* stops an iPhone treating a thumb near the edge as a swipe back */
pad.addEventListener('touchstart',e=>{if(e.cancelable&&S.mode==='play')e.preventDefault()},{passive:false});
pad.addEventListener('pointerdown',e=>{if(S.mode!=='play')return;e.preventDefault();try{pad.setPointerCapture(e.pointerId)}catch(_){}
  const p=fing[e.pointerId]={x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY};if(sid===null&&(e.clientX<cw*.56||e.pointerType==='mouse')){sid=e.pointerId;stick.on=true;$('stick').hidden=false;setStick(p)}else if(did===null){did=e.pointerId;in_.drift=1}});
pad.addEventListener('pointermove',e=>{const p=fing[e.pointerId];if(!p)return;p.x=e.clientX;p.y=e.clientY;if(e.pointerId===sid){stick.on=true;setStick(p)}else if(e.pointerId===did&&sid===null&&hyp(p.x-p.ox,p.y-p.oy)>26){did=null;in_.drift=0;sid=e.pointerId;stick.on=true;$('stick').hidden=false;setStick(p)}});
const lift=e=>{if(!fing[e.pointerId])return;delete fing[e.pointerId];if(e.pointerId===sid){sid=null;stick.on=false;stick.m=0;$('stick').hidden=true}if(e.pointerId===did){did=null;in_.drift=0}};
for(const n of['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(n,lift);
for(const n of['touchmove','contextmenu','selectstart','gesturestart'])document.addEventListener(n,e=>{if(S.mode==='play'||n!=='touchmove')e.preventDefault()},{passive:false});
const KEYS={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',Space:'drift',ShiftLeft:'drift',ShiftRight:'drift'};
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k=KEYS[e.code];if(S.mode==='play'){if(k){in_[k]=1;e.preventDefault()}if((e.code==='KeyE'||e.code==='Enter')&&!e.repeat)useMove();if(e.code==='KeyP'||e.code==='Escape')pause(true);return}
  if(S.mode==='garage'&&(k==='l'||k==='r')){nudge(k==='l'?-1:1);e.preventDefault();return}
  if(S.mode==='cards'&&e.code==='KeyS'){$('bShuf').click();return}
  if(S.mode==='cards'||S.mode==='fork'){const n=+e.key;if(n>=1&&n<=4){const b=$(S.mode==='fork'?'fGo':'deal').children[n-1];if(b)b.click()}}
  else if(e.code==='Escape'&&BACKS[S.mode])$(BACKS[S.mode]).click();else if(e.code==='Escape'||e.code==='KeyP')pause(false);else if((e.code==='Enter'||e.code==='Space')&&!e.repeat&&!(document.activeElement&&document.activeElement.tagName==='BUTTON')){const m={title:'bStart',dead:'dGo',win:'wDeep',bossCard:'bcGo',pause:'pGo',bin:'binGo',lift:'ltIn',name:'nmGo'}[S.mode];if(m){e.preventDefault();$(m).click()}else if(S.mode==='story'){e.preventDefault();$('stGo').firstElementChild.click()}}});
addEventListener('keyup',e=>{const k=KEYS[e.code];if(k)in_[k]=0});
const letGo=()=>{for(const k in in_)in_[k]=0;stick.on=false;sid=did=null;$('stick').hidden=true;pause(true)};addEventListener('blur',letGo);document.addEventListener('visibilitychange',()=>{if(document.hidden)letGo()});

function size(){cw=innerWidth;ch=innerHeight;dpr=Math.min(devicePixelRatio||1,2)*Q;W=Math.max(2,Math.round(cw*dpr));H=Math.max(2,Math.round(ch*dpr));view.width=scene.width=W;view.height=scene.height=H;unit=clamp(Math.min(cw/540,ch/540),.46,1.04);if(S.mode==='title')cam.z=unit}
addEventListener('resize',size);

let hudK='';function hud(){
  if(S.mode!=='play'&&S.mode!=='dying')return;seatHud();moveHud();const h=clamp(car.hp/car.max,0,1);$('hp').firstElementChild.style.transform=`scaleX(${h})`;$('goo').firstElementChild.style.transform=`scaleX(${clamp(S.xp/S.need,0,1)})`;
  const left=Math.max(0,Math.ceil(bossAt()-S.clock)),ch=S.chainT>S.t&&S.chain>9?S.chain:0,k=[Math.ceil(car.hp),left,S.phase,S.picks,S.coins,ch,Math.round(S.km*10),big(S.power||0)].join();if(k!==hudK){hudK=k;$('hp').lastElementChild.textContent=Math.ceil(car.hp);$('hp').classList.toggle('low',h<.3);$('hud').classList.toggle('quiet',S.phase==='road'||S.phase==='beam');$('clock').textContent=S.phase==='run'?BOSSES[S.bossK].soon+mmss(left):S.phase==='pie'?'Get the pie':'';const nx=S.marks.find(q=>q.km>S.km+.01);$('km').hidden=S.phase==='boss';$('km').firstChild.nodeValue=kmText(S.km);$('km').lastElementChild.textContent=nx?nx.km-S.km<.05?nx.n+', right there':nx.n+' in '+(nx.km-S.km).toFixed(1):'Nobody has been here';$('pwr').textContent='Power '+big(S.power);const cx=$('chain');cx.hidden=!ch;if(ch&&cx.firstChild.nodeValue!=ch){cx.firstChild.nodeValue=ch;cx.style.fontSize=Math.min(64,30+ch*.12)+'px';cx.classList.remove('in');void cx.offsetWidth;cx.classList.add('in')}$('duel').hidden=S.phase!=='boss';$('cash').lastElementChild.textContent=S.coins}
  const pk=perkBar(),pe=$('perk');pe.hidden=!pk;if(pk){pe.firstElementChild.style.transform=`scaleX(${clamp(pk[0],0,1)})`;if(pe.lastElementChild.textContent!==pk[1]){pe.lastElementChild.textContent=pk[1];pe.style.setProperty('--p',TRIPS[CARS[save.car].trip].c)}pe.classList.toggle('full',!!pk[2])}
  if(boss)bossBars().forEach(([v,o],i)=>{const e=$(i?'dD':'dA');e.lastElementChild.firstElementChild.style.transform=`scaleX(${clamp(v,0,1)})`;e.classList.toggle('out',!!o)})}
/* the bar under the goo is whatever this car runs on */
const perkBar=()=>{const k=save.car;return k==='ss'?S.send>0?[S.send/6,'Full send',1]:[S.pw,'Wound up',S.pw>.95]:k==='van'?S.rush>0?[S.rush/(S.rushM||1),'Sugar rush',1]:S.crash>0?[0,'Sugar crash']:[S.sug,'Sugar']:k==='hearse'?[ghosts.filter(q=>q.l<1e6).length/(rig().w>1?12:6),'Helpers']:null};
let lt=0,acc=0,ft=16,qt=0;const q0={ft:0,Q:1,stop:false};
function frame(t){requestAnimationFrame(frame);const raw=Math.min(.25,(t-lt)/1000||0),dt=Math.min(raw,.05);lt=t;S.vt+=dt;
  if(S.slowT>0){S.slowT-=dt}
  if(S.mode==='play'||S.mode==='title'||S.mode==='dying'){acc+=dt*(S.mode==='dying'?.3:S.slowT>0?.35:1);let n=0;while(acc>=STEP&&n++<4){step(STEP);acc-=STEP;if(S.mode!=='play'&&S.mode!=='title'&&S.mode!=='dying')break}if(n>4)acc=0;
    if(S.mode==='dying'){S.dieT-=dt;if(S.dieT<=0)showDead()}
    if(S.mode==='play'&&S.pend>0&&!S.mo&&!(S.r&&S.r.leap)&&(S.phase==='run'||S.phase==='boss'))openCards()}
  if(S.mode!=='play'&&S.mode!=='dying'&&S.mode!=='title')S.flash[3]*=Math.exp(-3*dt);engine(hyp(car.vx,car.vy),car.thr||0,car.slip||0,car.boost>0);hud();shopTick(dt);render();
  /* slower phones get fewer pixels, not fewer frames */
  ft+=(raw*1000-ft)*.05;if(!window.BT_KEEP&&!q0.stop&&S.mode==='play'&&ft>23&&t-qt>2200){qt=t;if(q0.ft&&ft>q0.ft*.88){Q=q0.Q;q0.stop=true}else if(Q>.5){q0.ft=ft;q0.Q=Q;Q=Math.max(.5,Q-.17)}size()}}

const load=(i,s)=>new Promise(r=>{i.onload=r;i.onerror=r;i.src=s});
function boot(d){if(d&&d.save)Object.assign(save,d.save);window.claude?.hot?.snapshot?.(()=>({save}));
  $('mutant').src=ART.mutant;$('bossArt').src=ART.boss;
  Promise.all([load(carImg,ART.car),...['900 30px "Londrina Solid"','30px "Rubik Wet Paint"'].map(f=>document.fonts?document.fonts.load(f).catch(()=>{}):0)]).then(()=>{buildSprites();buildGear();buildMore();buildBeings();buildTitans();buildDraw2();buildRiders();if(save.coins===null){S.pay=Math.min(150,save.wins*45+(save.clone-1)*10+Math.floor(save.best/6));save.coins=S.pay;store()}
    for(const c of document.querySelectorAll('.coinpic')){c.width=c.height=56;c.getContext('2d').drawImage(SP.coin,0,0,56,56)}{const c=document.querySelector('.sp'),x=c.getContext('2d');x.lineJoin=x.lineCap='round';PIC.spanner(x)}buildHubs();size();try{crew=JSON.parse(localStorage.getItem('badtrip-crew')||'[]')}catch(e){}toTitle();catchUp();requestAnimationFrame(frame);if(SITE){sync();takeOver()}if(location.hash==='#dev')window.BT={S,car,cam,in_,stick,save,get up(){return up},get mods(){return mods},get foes(){return foes},get boss(){return boss},get beams(){return beams},get hexes(){return hexes},get pies(){return pies},get goos(){return goos},get shrooms(){return shrooms},get lastPie(){return lastPie},give,begin,take,step,openCards,offers,autoPick,garage,openGarage,book,WEAPONS,PARTS,CARS,get coins(){return coins},get bombs(){return bombs},get ghosts(){return ghosts},beginBoss,addFoe,weird,dropIn,coneRun,hitch,getIn,useMove,openLift,get thumbs(){return thumbs},camUp,cook,fusable,wName,openBin,openOven,openShed,openDairy,openMum,openDash,openTicket,deeper,bossParts,bossCard,topUp,ev,toTitle,FLAVOUR,JUNK,PAINTS,SHED,ERRANDS,paint:()=>paintCar(),get fuse(){return fuse},get items(){return items},get cones(){return cones},get paws(){return paws},get shots(){return shots},hit,PAY,autoOven,autoBin,llamaIn,win,showDead,callBoss,roadD,angd,render,size,unitOf:()=>unit};/*DEV*/})}
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
