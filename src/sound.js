/* ---------- Sound: engine, effects and a small band, all made on the spot ---------- */
const Snd={c:null,on:!save.mute,step:0,next:0,mood:0,boss:false,play:false};
function sndStart(){
  if(Snd.c){if(Snd.c.state!=='running')Snd.c.resume().catch(()=>{});return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{const c=Snd.c=new AC(),comp=c.createDynamicsCompressor(),out=Snd.out=c.createGain();out.gain.value=Snd.on?.8:0;out.connect(comp);comp.connect(c.destination);
    const n=c.createBuffer(1,c.sampleRate,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;Snd.noise=n;
    const echo=c.createDelay(1),fb=c.createGain(),eg=c.createGain();echo.delayTime.value=.268;fb.gain.value=.42;eg.gain.value=.5;echo.connect(fb);fb.connect(echo);echo.connect(eg);eg.connect(out);Snd.echo=echo;
    /* V8: two rough oscillators with a lumpy idle */
    const e=Snd.eng={g:c.createGain(),f:c.createBiquadFilter(),a:c.createOscillator(),b:c.createOscillator(),l:c.createOscillator(),lg:c.createGain()};
    e.a.type='sawtooth';e.b.type='square';e.l.type='triangle';e.f.type='lowpass';e.f.frequency.value=300;e.f.Q.value=3;e.g.gain.value=0;e.lg.gain.value=0;
    e.a.connect(e.f);e.b.connect(e.f);e.f.connect(e.g);e.l.connect(e.lg);e.lg.connect(e.g.gain);e.g.connect(out);e.a.start();e.b.start();e.l.start();
    /* tyre squeal */
    const s=Snd.sq={g:c.createGain(),f:c.createBiquadFilter(),n:c.createBufferSource()};s.n.buffer=n;s.n.loop=true;s.f.type='bandpass';s.f.frequency.value=1500;s.f.Q.value=7;s.g.gain.value=0;s.n.connect(s.f);s.f.connect(s.g);s.g.connect(out);s.n.start();
    Snd.next=c.currentTime+.1;setInterval(band,60)}catch(e){Snd.c=null}}
function sndOn(v){Snd.on=v;save.mute=!v;store();if(Snd.c)Snd.out.gain.setTargetAtTime(v?.8:0,Snd.c.currentTime,.03)}
function tone(f0,f1,d,type='square',v=.15,at=0,wet=false){const c=Snd.c;if(!c||!Snd.on)return;const t=c.currentTime+at,o=c.createOscillator(),a=c.createGain();o.type=type;o.frequency.setValueAtTime(Math.max(20,f0),t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a);a.connect(Snd.out);if(wet)a.connect(Snd.echo);o.start(t);o.stop(t+d+.02)}
function hiss(d,v,type,f0,f1,at=0,q=1){const c=Snd.c;if(!c||!Snd.on)return;const t=c.currentTime+at,n=c.createBufferSource(),f=c.createBiquadFilter(),a=c.createGain();n.buffer=Snd.noise;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);n.connect(f);f.connect(a);a.connect(Snd.out);n.start(t,R()*.5);n.stop(t+d+.02)}
const last={};const every=(k,ms)=>{const n=performance.now();if(n-(last[k]||0)<ms)return false;last[k]=n;return true};
const sfx={
  gun(){if(every('gun',70)){tone(rnd(500,560),130,.07,'square',.045);hiss(.05,.05,'highpass',3000,1500)}},
  hit(){if(every('hit',45))tone(rnd(240,300),90,.06,'triangle',.1)},
  splat(){if(every('splat',50)){hiss(.16,.24,'lowpass',1500,160);tone(170,50,.14,'sine',.22)}},
  boom(){if(every('boom',70)){hiss(.55,.42,'lowpass',1200,60);tone(120,28,.5,'sine',.42)}},
  goo(n){if(every('goo',34))tone(420*Math.pow(1.045,n%14),620*Math.pow(1.045,n%14),.07,'sine',.09)},
  level(){[0,4,7,12,16].forEach((n,i)=>tone(330*Math.pow(2,n/12),330*Math.pow(2,n/12),.22,'triangle',.13,i*.06,true))},
  pick(){tone(110,440,.3,'sawtooth',.1,0,true);hiss(.3,.16,'bandpass',300,2600,0,3)},
  boost(){hiss(.6,.26,'bandpass',500,3200,0,1.4);tone(90,260,.35,'sawtooth',.11)},
  hurt(){tone(200,60,.22,'sawtooth',.2);hiss(.12,.2,'lowpass',2400,300)},
  bonk(){tone(330,90,.16,'triangle',.34);tone(660,180,.08,'square',.09)},
  rail(){tone(1900,120,.24,'sawtooth',.09,0,true);hiss(.14,.14,'highpass',5000,900)},
  zap(){if(every('zap',90)){hiss(.12,.17,'bandpass',4200,1800,0,5);tone(1400,300,.09,'square',.05)}},
  tear(){if(every('tear',80))tone(780,360,.1,'sine',.08)},
  laser(){tone(1250,1180,.42,'sawtooth',.06);tone(627,590,.42,'square',.05)},
  aim(){tone(520,1040,.5,'sine',.06)},
  choir(){for(const n of[0,7,12,16,19])tone(262*Math.pow(2,n/12),262*Math.pow(2,n/12),.95,'triangle',.075,0,true);hiss(.8,.12,'highpass',3500,5200)},
  growl(){tone(75,46,.65,'sawtooth',.26);tone(82,40,.6,'square',.12)},
  rev(){tone(60,230,.45,'sawtooth',.18);hiss(.4,.13,'bandpass',300,1500)},
  baa(){const c=Snd.c;if(!c||!Snd.on||!every('baa',160))return;const t=c.currentTime,o=c.createOscillator(),v=c.createOscillator(),vg=c.createGain(),f=c.createBiquadFilter(),a=c.createGain(),b=rnd(300,420);o.type='sawtooth';o.frequency.setValueAtTime(b*1.12,t);o.frequency.linearRampToValueAtTime(b*.86,t+.5);v.frequency.value=17;vg.gain.value=26;v.connect(vg);vg.connect(o.frequency);f.type='bandpass';f.frequency.value=1100;f.Q.value=2.2;a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(.24,t+.04);a.gain.exponentialRampToValueAtTime(.001,t+.52);o.connect(f);f.connect(a);a.connect(Snd.out);o.start(t);v.start(t);o.stop(t+.55);v.stop(t+.55)},
  coo(){tone(420,340,.12,'sine',.12);tone(360,430,.16,'sine',.12,.13)},
  pie(){[0,5,9,12].forEach((n,i)=>tone(523*Math.pow(2,n/12),523*Math.pow(2,n/12),.13,'triangle',.13,i*.05))},
  trip(){for(let i=0;i<7;i++)tone(300+i*90,1200-i*120,.5,'sine',.06,i*.07,true)},
  ufo(){for(let i=0;i<9;i++)tone(300+i*40,640+i*70,.24,'sine',.1,i*.16,true);tone(48,70,1.8,'sawtooth',.13)},
  dead(){tone(300,30,1.1,'sawtooth',.25);hiss(1,.34,'lowpass',900,50);[0,-3,-7,-12].forEach((n,i)=>tone(330*Math.pow(2,n/12),330*Math.pow(2,n/12),.3,'triangle',.12,.35+i*.18,true))},
  sing(){if(every('gun',55))tone(rnd(500,560),150,.05,'square',.03);if(every('sing',150))tone(523*Math.pow(2,pick([0,4,7,9,12])/12),523*Math.pow(2,pick([0,4,7,9,12])/12),.3,'triangle',.07,0,true)},
  coin(){if(every('coin',45)){tone(988,988,.06,'square',.05);tone(1319,1319,.2,'square',.05,.06)}},
  saw(){if(every('saw',90))hiss(.09,.1,'bandpass',rnd(2600,3600),1500,0,6)},
  plop(){tone(190,420,.09,'sine',.13)},
  ghost(){tone(500,900,.45,'sine',.07,0,true);tone(504,880,.45,'triangle',.04,0,true)},
  chomp(){hiss(.09,.32,'lowpass',2600,400);tone(150,60,.18,'square',.2);hiss(.08,.2,'lowpass',1800,300,.1)},
  shuffle(){for(let i=0;i<6;i++)hiss(.04,.12,'highpass',2600,1800,i*.035)},
  cash(){for(let i=0;i<9;i++)tone(700+i*95,700+i*95,.09,'square',.05,i*.045);hiss(.3,.12,'highpass',5000,3000,.36)},
  final(){[0,7,12,16,19,24].forEach((n,i)=>tone(196*Math.pow(2,n/12),196*Math.pow(2,n/12),.7,'sawtooth',.075,i*.055,true));tone(60,240,.7,'sawtooth',.17);hiss(.7,.24,'bandpass',300,4200,0,1.3)},
  cast(){for(let i=0;i<5;i++)tone(520+i*130,560+i*150,.16,'sine',.06,i*.05,true)},
  blink(){if(every('blink',80)){tone(1500,240,.16,'sine',.1,0,true);tone(300,1300,.14,'sine',.07,.1,true)}},
  squeak(){if(every('sqk',120)){tone(900,1500,.07,'triangle',.1);tone(1500,700,.1,'triangle',.08,.07)}},
  snip(){for(const t of[0,.14]){hiss(.05,.3,'highpass',5200,3000,t);tone(2100,1500,.05,'square',.05,t)}},
  hiss2(){hiss(.4,.2,'highpass',5000,7000);tone(180,120,.35,'sawtooth',.1)},
  jest(){[0,4,7,4,0].forEach((n,i)=>tone(784*Math.pow(2,n/12),784*Math.pow(2,n/12),.09,'square',.05,i*.07))},
  rush(){for(let i=0;i<8;i++)tone(440*Math.pow(2,i/6),470*Math.pow(2,i/6),.1,'square',.06,i*.045)},
  boing(){if(every('boing',90)){tone(180,620,.16,'sine',.17);tone(620,240,.18,'sine',.1,.13)}},
  thud(){if(every('thud',70)){tone(110,34,.3,'sine',.4);hiss(.2,.26,'lowpass',700,90)}},
  slap(){if(every('slap',60)){hiss(.05,.34,'bandpass',2200,900,0,1.2);tone(420,140,.06,'triangle',.12)}},
  bass(big){if(every('bass',big?200:300)){tone(big?96:78,30,big?.42:.2,'sine',big?.4:.2);if(big)tone(48,28,.5,'sawtooth',.1)}},
  gulp(){if(every('gulp',80)){tone(300,90,.1,'sine',.2);tone(140,260,.08,'sine',.12,.08)}},
  thunk(){tone(240,110,.09,'square',.09);hiss(.07,.12,'lowpass',2000,500)},
  whip(){if(every('whip',90))hiss(.13,.13,'bandpass',900,3600,0,2)},
  roll(){if(every('roll',160)){hiss(.34,.13,'lowpass',420,240);tone(90,70,.3,'triangle',.08)}},
  clang(){if(every('clang',90)){tone(520,500,.26,'triangle',.12);tone(787,770,.2,'square',.035);hiss(.05,.14,'highpass',3000,1800)}},
  beam(){if(every('beam',160))for(let i=0;i<4;i++)tone(500+i*160,900+i*190,.13,'sine',.055,i*.05)},
  cone(n=1){const f=440*Math.pow(2,[0,2,4,5,7,9,11,12,14][Math.min(8,n-1)]/12);tone(f,f,.16,'triangle',.18);hiss(.05,.12,'bandpass',1500,700)},
  snap(){hiss(.05,.4,'highpass',5000,2500);tone(2400,2300,.05,'square',.05);tone(3200,900,.5,'sine',.03,.06)},
  hum(){for(let i=0;i<3;i++)tone(118,120,.5,'sawtooth',.04,i*.45)},
  ding(){tone(1568,1568,1.1,'sine',.2,0,true);tone(3136,3130,.7,'sine',.07)},
  meow(){const c=Snd.c;if(!c||!Snd.on)return;const t=c.currentTime,o=c.createOscillator(),f=c.createBiquadFilter(),a=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(420,t);o.frequency.linearRampToValueAtTime(760,t+.16);o.frequency.linearRampToValueAtTime(390,t+.62);f.type='bandpass';f.Q.value=3;f.frequency.setValueAtTime(800,t);f.frequency.linearRampToValueAtTime(1900,t+.2);f.frequency.linearRampToValueAtTime(700,t+.62);a.gain.setValueAtTime(.001,t);a.gain.linearRampToValueAtTime(.3,t+.08);a.gain.exponentialRampToValueAtTime(.001,t+.66);o.connect(f);f.connect(a);a.connect(Snd.out);o.start(t);o.stop(t+.7)},
  inhale(){hiss(1.05,.3,'bandpass',300,2600,0,1.3)},
  fire(){hiss(.55,.34,'lowpass',1500,500);tone(70,52,.5,'sawtooth',.13)},
  msg(){tone(1175,1175,.07,'sine',.14);tone(1568,1568,.14,'sine',.14,.09)},
  scratch(){if(every('scr',55))hiss(.06,.11,'bandpass',rnd(2600,4200),rnd(1800,3000),0,1.6)},
  tick(n=0){const f=520*Math.pow(2,n/12);tone(f,f,.09,'triangle',.15)},
  lose(){tone(330,220,.3,'triangle',.14);tone(247,150,.45,'triangle',.14,.2)},
  lid(){hiss(.1,.3,'lowpass',2600,500);tone(140,420,.22,'triangle',.18,.03);for(let i=0;i<5;i++)tone(700+i*170,740+i*170,.18,'sine',.05,.12+i*.05,true)},
  /* the van plays Greensleeves, and it goes off as the world melts */
  jingle(){const T=.21,N=[[0,1],[3,2],[5,1],[7,1.5],[8,.5],[7,1],[5,2],[2,1],[-2,1.5],[0,.5],[2,1],[3,2],[0,1],[0,1.5],[-1,.5],[0,1],[2,2],[-1,1],[-5,2]];let t=0;for(const[n,l]of N){const f=880*Math.pow(2,n/12)*(1+(R()-.5)*.05*Snd.mood);tone(f,f*(1-.03*Snd.mood),T*l*1.5,'triangle',.075,t);tone(f*2,f*2,T*l*.7,'sine',.03,t);t+=T*l}},
  win(){[0,4,7,12,7,12,16,19].forEach((n,i)=>tone(392*Math.pow(2,n/12),392*Math.pow(2,n/12),.34,'triangle',.14,i*.12,true))}};
/* the band: surf-guitar scale over a fat bass, wobblier as the world melts */
const BASS2=[0,0,-9,0,1,-9,0,0,-9,0,4,-9,1,1,0,-9];let walk=4;
/* each trip has its own tune. r: root note, b: bass line, s: what the lead can play, l and o: its sound and octave, p: how chatty it is, four: a kick on every beat */
const TUNES=[{bpm:114,r:41.2,b:[0,-9,0,0,-9,4,0,-9,0,-9,0,1,-9,0,7,5],s:[0,1,4,5,7,8,11,12,13,16],l:'square',o:8,p:.1},
  {bpm:106,r:49,b:[0,-9,7,-9,0,-9,7,-9,5,-9,0,-9,7,-9,5,4],s:[0,2,4,5,7,9,11,12,14,16],l:'triangle',o:8,p:.2,v:2.4},
  {bpm:128,r:55,b:[0,0,-9,0,4,-9,4,-9,5,5,-9,5,7,-9,7,-9],s:[0,2,4,7,9,12,14,16,19,21],l:'square',o:12,p:.26,four:1},
  {bpm:94,r:36.7,b:[0,-9,-9,0,-9,-9,3,-9,0,-9,-9,0,-9,1,-9,-9],s:[0,2,3,5,7,8,11,12,14,15],l:'sine',o:8,p:.12,v:2.6,organ:1},
  {bpm:134,r:43.65,b:[0,0,0,1,0,0,0,-9,0,0,0,1,6,6,1,-9],s:[0,1,4,6,7,10,12,13,16,18],l:'sawtooth',o:16,p:.42,v:.6,four:1}];
function band(){const c=Snd.c;if(!c||c.state!=='running')return;if(!Snd.play||songOk()){Snd.next=c.currentTime+.08;return}
  if(Snd.next<c.currentTime-.3)Snd.next=c.currentTime+.05;
  while(Snd.next<c.currentTime+.17){const Z=TUNES[S.world||0],s=Snd.step%16,bar=Snd.step>>4,at=Math.max(0,Snd.next-c.currentTime),bpm=Z.bpm+(Snd.boss?22:0),root=Z.r*(bar%8>5?Math.pow(2,1/12):1);
    if(Z.four?s%4===0:s===0||s===8||s===6&&bar%2||Snd.boss&&s===14){tone(135,38,.2,'sine',.36,at)}
    if(s===4||s===12)hiss(.13,.13,'bandpass',1900,1300,at,.8);
    if(s%2===0)hiss(.035,s%4===2?.05:.025,'highpass',8000,7000,at);
    if(Z.organ&&s===0)for(const q of bar%4===3?[1,5,8]:[0,3,7])tone(root*4*Math.pow(2,q/12),root*4*Math.pow(2,q/12)*.995,1.9,'triangle',.028,at,true);
    const n=(Snd.boss&&!Z.four?BASS2:Z.b)[s];if(n>-9)tone(root*Math.pow(2,n/12),root*Math.pow(2,n/12)*(1-.03*Snd.mood),.19,'sawtooth',.12,at);
    if(R()<Z.p+.3*Snd.mood+(Snd.boss?.12:0)&&s%2===0){walk=clamp(walk+(R()*5|0)-2,0,Z.s.length-1);const f=root*Z.o*Math.pow(2,Z.s[walk]/12);tone(f*(1+.02*Snd.mood),f*(1-.05*Snd.mood),.2,Z.l,.028*(Z.v||1),at,true)}
    Snd.next+=60/bpm/4;Snd.step++}}
function engine(sp,thr,slip,boost){const c=Snd.c;if(!c)return;const t=c.currentTime,e=Snd.eng,on=Snd.play?1:0;const gear=(sp%235)/235,f=38+sp*.05+gear*46+(boost?34:0);
  e.a.frequency.setTargetAtTime(f,t,.05);e.b.frequency.setTargetAtTime(f*.5+.6,t,.05);e.l.frequency.setTargetAtTime(f*.25,t,.05);
  e.f.frequency.setTargetAtTime(190+sp*.7+(thr>0?240:0)+(boost?700:0),t,.07);const v=on*(.045+(thr>0?.03:0)+(boost?.03:0));e.g.gain.setTargetAtTime(v,t,.06);e.lg.gain.setTargetAtTime(v*.55,t,.06);
  Snd.sq.g.gain.setTargetAtTime(on*clamp((slip-130)/420,0,1)*.11,t,.05);Snd.sq.f.frequency.setTargetAtTime(1150+slip*1.1,t,.06)}
