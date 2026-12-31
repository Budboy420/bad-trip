/* ---------- The soundtrack: songs that follow what is going on ---------- */
/* A song sits in 15 second files, each with a bit extra on both ends so they join up. Places in it are counted in eighth notes: 0 is the bar the riff starts in, 8 to a bar.
   zero and e: when that bar starts and how long an eighth note is. map: only for a song that drifts, [eighth, second] pairs from where it stops being steady.
   parts: what plays for what, bit by bit. The first number is the bit to go round again from, or -1 to stop after the last. -1 and 1e4 are the very start and the very end of the song.
   alt: where every second go comes in, so they do not all start the same.
   hold: how long the big finish is left alone before the next screen's piano can come in.
   A trip gets its own song by having an entry under its name in music/songs.json and its files in music/<name>/. Until then it gets the pie song. The Pie's own song is called thepie */
const SONGS={},BITE=15,LAP=.25;
function addSong(k,q){const m=q.map||[],T=e=>{if(!m.length||e<=m[0][0])return q.zero+e*q.e;let i=1;while(i<m.length-1&&e>m[i][0])i++;const[a,x]=m[i-1],[b,y]=m[i];return x+(e-a)*(y-x)/(b-a)},
  E=t=>{if(!m.length||t<=m[0][1])return(t-q.zero)/q.e;let i=1;while(i<m.length-1&&t>m[i][1])i++;const[a,x]=m[i-1],[b,y]=m[i];return a+(t-x)*(b-a)/(y-x)},parts={};
  /* every cut lands a hair before a beat */for(const p in q.parts){const[l,...c]=q.parts[p];parts[p]={l,p:c.map(([a,b])=>[a<0?q.from:T(a)-.03,b>9e3?q.to:T(b)-.03])}}
  SONGS[k]={k,dir:'music/'+k+'/',n:q.n,vol:q.vol||1,alt:q.alt==null?null:T(q.alt)-.03,hold:q.hold||0,T,E,parts,bad:0,goes:0}}
addSong('pie',{n:18,zero:12.6365,e:60/148,from:.6365,to:268.72,alt:233,map:[[436,189.387],[495,213.278],[520,223.377],[525,225.346],[533,228.578],[538,230.566],[563,240.608],[585,249.413],[589,251.021],[592,252.201],[597,254.224],[600,255.402],[631,267.825]],parts:{
  menu:[0,[.5,72.5]],                                  // the riff on its own
  open:[1,[-1,393],[225,249],[49,393]],                // the quiet start, for the drive to the dairy
  road:[1,[.5,393],[225,249],[49,393]],                // riff, verse, chorus, verse, chorus, then from the louder riff again
  card:[1,[401,429],[405,429]],                        // one hit from the band, then the piano while the boss introduces itself
  boss:[1,[429.5,585],[433,585]],                      // the drop, the bridge and the last chorus
  end:[-1,[585,1e4]],                                  // the last line and the big finish, for when a boss goes down
  calm:[0,[405,429]]}});                               // just the piano
const HOME={title:.8,dead:.45,garage:.4,book:.4,shed:.4,dairy:.4,scratch:.4,mum:.4,dash:.4,bench:.4,board:.4,name:.45,carry:.4},VOL={boss:.5,end:.5,card:.6};
const Tune={g:null,q:SONGS.pie,part:null,i:0,p:0,t:0,soft:0,segs:[],box:{},got:0,bad:0,vol:-1,at:0,rest:0,late:0,list:0,cold:null,see:null};
/* the trip's own song for the road and its boss, and The Pie's when it is The Pie. The menus and the piano are always the pie song */
const songOf=(part,trk=S.trk)=>{const q=SONGS[S.bossK==='pie'&&(part==='card'||part==='boss'||part==='end')?'thepie':trk];return q&&q.bad<4&&q.parts[part]&&part!=='menu'&&part!=='calm'?q:SONGS.pie};
/* the list of trip songs, asked for once */
function songList(){if(Tune.list)return;Tune.list=1;fetch('music/songs.json').then(x=>x.ok?x.json():{}).then(d=>{for(const k in d)try{addSong(k,d[k])}catch(e){}},()=>{Tune.list=0;Tune.bad++})}
/* one file of a song: fetched once and kept, but only unpacked while it is needed */
function piece(s,k,open=true){const id=s.k+'/'+k,q=Tune.box[id]||(Tune.box[id]={});if(q.busy)return null;const no=()=>{s.bad++;Tune.bad++};
  if(!q.raw){if(!(q.wait>performance.now())){q.busy=1;fetch(s.dir+String(k).padStart(2,'0')+'.mp3').then(x=>x.ok?x.arrayBuffer():Promise.reject(x.status)).then(x=>{q.raw=x;q.busy=0},()=>{q.busy=0;q.wait=performance.now()+3000;no()})}return null}
  if(open&&!q.buf&&!q.no&&Snd.c){q.busy=1;new Promise((ok,no)=>{const p=Snd.c.decodeAudioData(q.raw.slice(0),ok,no);if(p&&p.catch)p.catch(no)}).then(x=>{q.buf=x;q.busy=0;Tune.got++},()=>{q.no=1;q.busy=0;no()})}
  return q.buf||null}
const pieceAt=(s,t)=>Math.max(0,Math.min(s.n-1,Math.floor((t+1e-3)/BITE)));
/* every file the next few seconds will need */
function needs(s,part,i,p,sec,set){const C=s.parts[part];for(let n=0;n<9&&sec>0;n++){const z=C.p[i][1],d=Math.min(sec,z-p);for(let k=pieceAt(s,p);k<=pieceAt(s,p+d-.01);k++)set.set(s.k+'/'+k,[s,k]);sec-=d;if(++i===C.p.length){if(C.l<0)return;i=C.l}p=C.p[i][0]}}
/* line up whatever comes next, about a second early */
function lineUp(){const c=Snd.c,now=c.currentTime,s=Tune.q;Tune.segs=Tune.segs.filter(q=>q.t1+.4>now);
  while(Tune.part&&Tune.t<now+1.1){const C=s.parts[Tune.part];if(Tune.p>=C.p[Tune.i][1]-1e-3){if(Tune.i+1<C.p.length)Tune.i++;else if(C.l<0){if(Tune.t<now)Tune.part=null;return}else Tune.i=C.l;Tune.p=C.p[Tune.i][0]}
    const k=pieceAt(s,Tune.p),z=Math.min((k+1)*BITE,C.p[Tune.i][1]),b=piece(s,k),h=Tune.soft||.02;if(!b)return;
    if(Tune.t<now+.03)Tune.t=now+.05;const o=c.createBufferSource(),g=c.createGain(),t0=Tune.t,t1=t0+z-Tune.p,a=Math.max(t0-h,now),v=s.vol;o.buffer=b;o.connect(g);g.connect(Tune.g);
    g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,t0+h);g.gain.setValueAtTime(v,t1-.02);g.gain.linearRampToValueAtTime(0,t1+.02);o.start(a,Math.max(0,LAP+Tune.p-k*BITE-(t0-a)));o.stop(t1+.04);
    Tune.segs.push({o,g,t0,t1,p0:Tune.p,s});Tune.t=t1;Tune.p=z;Tune.soft=0}}
const segAt=t=>Tune.segs.find(q=>q.t0<=t&&t<q.t1),songAt=t=>{const q=segAt(t);return q?q.p0+t-q.t0:-1};
/* go to another part. when: the moment it happens. out, soft: how long the old bit takes to go and the new one to come in */
function cutTo(s,part,when,out=.02,soft=0){for(const q of Tune.segs){if(q.t0>=when-.001){try{q.o.stop()}catch(e){}q.g.disconnect();q.t1=0}else if(q.t1>when-.03){const a=Math.max(when-out,Snd.c.currentTime);q.g.gain.cancelScheduledValues(a);q.g.gain.setValueAtTime(q.s.vol,a);q.g.gain.linearRampToValueAtTime(0,when+out);try{q.o.stop(when+out+.02)}catch(e){}q.t1=when}}
  Tune.q=s;Tune.part=part;Tune.t=Tune.at=when;Tune.i=0;Tune.p=startOf(s,part);Tune.soft=soft;Tune.late=0;if(part==='road')s.goes++}
/* the pie song comes in at verse two on every second trip, a trip's own song on every second go */
const startOf=(s,part)=>part==='road'&&s.alt!=null&&(s===SONGS.pie?S.depth%2===0:s.goes%2===1)?s.alt:s.parts[part].p[0][0];
/* the next moment that sits in the beat the same way the start of the new part does, so the pulse never trips */
const onBeat=(s,part)=>{const t=Snd.c.currentTime+.06,q=segAt(t);if(!q)return t;const p=q.p0+t-q.t0,f=s.E(startOf(s,part)+.03)%1;return t+q.s.T(Math.ceil(q.s.E(p+.03)-f-.02)+f)-.03-p};
/* what goes with what is on the screen, and how loud */
function mood(){const m=S.mode;
  if(m==='play'||m==='cards'||m==='pause'||m==='bin'||m==='oven'||m==='lift'||m==='dying'||m==='bossCard'||m==='book'&&bFrom==='pause'){
    const part=S.ending>0||S.phase==='pie'?'end':S.phase==='boss'?Snd.boss||m==='dying'?'boss':'card':S.phase==='road'||S.phase==='beam'?'open':'road';
    return[part,m==='dying'?0:m==='pause'||m==='book'?.17:m==='cards'||m==='bin'||m==='oven'||m==='lift'?.38:VOL[part]||.52]}
  if(m==='win'||m==='fork')return Tune.part==='end'?['end',.45]:['calm',.55];
  if(m==='story')return['calm',.55];
  return['menu',HOME[m]||.4]}                              // any other screen gets the riff, turned down
const songOk=()=>Tune.got>0||Tune.bad<4;                // the made-up band only fills in if the songs can not be loaded
/* runs every frame */
function tune(){const c=Snd.c,live=!!c&&c.state==='running',cold=Snd.on&&!live,see=S.mode==='title'?1:S.mode==='dead'?2:0,pie=SONGS.pie;
  if(see!==Tune.see){Tune.see=see;$('tSnd').hidden=!see;if(see>1)roomy()}
  if(cold!==Tune.cold){Tune.cold=cold;$('tSnd').classList.toggle('cold',cold)}
  if(!songOk())return;
  if(!Snd.on){if(Tune.part&&live){cutTo(pie,'menu',c.currentTime+.05,.04);Tune.part=null}return}
  if(!live){piece(pie,0,false);piece(pie,1,false);songList();return}
  songList();if(!Tune.g){Tune.g=c.createGain();Tune.g.gain.value=0;Tune.g.connect(Snd.out)}
  const now=c.currentTime,[want,vol]=mood(),had=Tune.part,s=want?songOf(want):Tune.q,riff=q=>q==='menu'||q==='road';
  if(want&&(want!==had||s!==Tune.q)&&S.mode!=='dying'){const p=songAt(now);
    if(want==='calm'&&had==='end'&&now<Tune.at+Tune.q.hold);      // let him finish the line
    else if(s===Tune.q&&riff(want)&&(riff(had)||had==='open')&&p>=s.parts.road.p[0][0]-1.3&&(had==='open'||p<s.parts.menu.p[0][1]-.2)){Tune.part=want;if(had!=='open')Tune.i=0}      // same riff, so it just carries on
    else if(had&&Tune.vol>.05&&!piece(s,pieceAt(s,startOf(s,want)))&&now<(Tune.late||(Tune.late=now+4)));      // not here yet, so what is playing hangs on a moment
    else if(!had){/* a breath after the big finish, then on with it */if(Tune.rest<now)cutTo(s,want,now+.06)}
    else if(want==='open')cutTo(s,'open',now+.3,.22,.2);
    else if(want==='calm')cutTo(s,'calm',now+.3,.25,.2);
    else cutTo(s,want,Tune.vol<.05?now+.08:onBeat(s,want))}
  if(vol!==Tune.vol){Tune.g.gain.cancelScheduledValues(now);Tune.g.gain.setTargetAtTime(vol,now,vol?vol<Tune.vol?.1:.06:.22);Tune.vol=vol}
  lineUp();if(had&&!Tune.part)Tune.rest=now+1.5;
  /* have what is next ready before it is needed, and pack away what is not */
  const keep=new Map(),near=(q,part)=>{needs(q,part,0,startOf(q,part),3,keep)};for(const q of Tune.segs)keep.set(q.s.k+'/'+pieceAt(q.s,q.p0),[q.s,pieceAt(q.s,q.p0)]);if(Tune.part)needs(Tune.q,Tune.part,Tune.i,Math.min(Tune.p,Tune.q.parts[Tune.part].p[Tune.i][1]-.02),18,keep);
  if(want==='menu'){const k=(CARS[save.car]||CARS.ss).trip;near(pie,'menu');near(songOf('open',k),'open');near(songOf('road',k),'road')}
  if(want==='road'&&S.clock>bossAt()-40)near(songOf('card'),'card');if(want==='card')near(songOf('boss'),'boss');if(want==='boss')near(songOf('end'),'end');if(want==='end')near(pie,'calm');
  if(want==='calm'&&S.mode==='fork')for(const e of S.exits||[])near(songOf('road',e.trk),'road');if(S.mode==='dying'||S.mode==='pause')near(pie,'menu');
  for(const[q,k]of keep.values())piece(q,k);for(const k in Tune.box)if(!keep.has(k)&&Tune.box[k].buf)Tune.box[k].buf=null}
/* a long clone number shrinks rather than sliding under the sound button */
function roomy(){const n=$('dN'),g=document.createRange();n.style.fontSize='';g.selectNodeContents(n);const a=g.getBoundingClientRect(),b=$('tSnd').getBoundingClientRect(),m=innerWidth/2;if(a.right>b.left-8&&a.top<b.bottom&&a.bottom>b.top)n.style.fontSize=parseFloat(getComputedStyle(n).fontSize)*(b.left-8-m)/(a.right-m)+'px'}
/* phones stay silent until you touch something, so any touch on these screens will do */
const wake=e=>{if(!Snd.on||!HOME[S.mode]||Snd.c&&Snd.c.state==='running'||e.type==='touchend'&&e.target.closest&&e.target.closest('button'))return;sndStart()};for(const n of['touchend','click','keydown'])addEventListener(n,wake);addEventListener('resize',()=>{if(S.mode==='dead')roomy()});
