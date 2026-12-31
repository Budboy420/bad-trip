/* ---------- Weapon sounds, each one worked out sample by sample while the title is up ----------
   Layers: a crack at the front, a body with some weight, and a tail. Three takes of each, so nothing repeats exactly */
const FX={};
const fxMake=(d,f)=>{const r=26000,n=Math.ceil(d*r),b=window.AudioBuffer?new AudioBuffer({numberOfChannels:1,length:n,sampleRate:r}):Snd.c.createBuffer(1,n,r),o=b.getChannelData(0),st={r,ph:{},lp:{},n:()=>Math.random()*2-1};
  /* tiny building blocks: a sine that remembers its phase, one-pole filters, a falling envelope and a soft clip */
  st.osc=(k,hz)=>{const p=st.ph[k]=(st.ph[k]||0)+hz/r;return Math.sin(p*TAU)};st.saw=(k,hz)=>{const p=st.ph[k]=(st.ph[k]||0)+hz/r;return 2*(p-Math.floor(p))-1};
  st.low=(k,x,hz)=>{const a=1-Math.exp(-TAU*Math.min(hz,r*.45)/r);return st.lp[k]=(st.lp[k]||0)+a*(x-(st.lp[k]||0))};st.high=(k,x,hz)=>x-st.low(k,x,hz);st.band=(k,x,a,b)=>st.high(k+'h',st.low(k+'l',st.low(k+'m',x,b),b),a);
  let pk=0;for(let i=0;i<n;i++){const t=i/r,v=f(t,st);o[i]=v;pk=Math.max(pk,Math.abs(v))}
  const fade=Math.min(n,r*.012|0);for(let i=0;i<n;i++)o[i]=o[i]/pk*(i>n-fade?(n-i)/fade:1)*Math.min(1,(i+1)/(r*.0006));return b};
const fall=(t,k)=>Math.exp(-t/k),sweep=(t,a,b,k)=>b+(a-b)*Math.exp(-t/k),clip=x=>Math.tanh(x);
/* seconds, then what the air does */
const VOICE={
  gun:[.13,(t,s)=>clip(2.2*(s.high('a',s.n(),1800)*fall(t,.006)+.9*s.osc('b',sweep(t,430,95,.018))*fall(t,.030)+.45*s.low('c',s.n(),1900)*fall(t,.030)))],
  gat:[.10,(t,s)=>clip(2*(s.high('a',s.n(),2600)*fall(t,.005)+.7*s.osc('b',sweep(t,520,140,.012))*fall(t,.020)+.22*(s.osc('m',2140)+s.osc('m2',3370))*fall(t,.022)))],
  zap:[.20,(t,s)=>{if(s.gt==null||t>s.gt){s.gt=t+.0008+Math.random()*.0055;s.gv=.3+Math.random()*.7}return clip(2.4*fall(t,.055)*(s.band('a',s.n(),2300,7600)*(s.gt-t<.0016?1.6:.25)*s.gv+.34*s.saw('b',116)*s.osc('c',2900+500*s.osc('d',61))))}],
  rail:[.46,(t,s)=>clip(1.9*(1.1*s.high('a',s.n(),3600)*fall(t,.007)+1.1*s.osc('b',sweep(t,240,38,.035))*fall(t,.11)+.42*s.osc('c',sweep(t,3800,420,.055)+90*s.osc('v',47))*fall(t,.075)+.3*s.band('d',s.n(),500,2600)*fall(t,.12)))],
  pew:[.24,(t,s)=>clip(1.9*fall(t,.075)*(s.osc('a',sweep(t,2500,330,.055)+sweep(t,900,90,.05)*s.osc('m',sweep(t,1250,165,.055)))+.25*s.high('n',s.n(),3000)*fall(t,.010)))],
  chomp:[.148,(t,s)=>{const q=t%.075,k=t<.15?1:0,h=t<.075?1:.75;return clip(2.3*k*h*(s.band('a',s.n(),1100,3600)*fall(q,.007)+.8*s.osc('b',sweep(q,760,250,.010))*fall(q,.014)+.8*s.osc('c',sweep(q,190,62,.02))*fall(q,.032)))}],
  boom:[.75,(t,s)=>clip(2.5*(s.low('a',s.low('a2',s.n(),sweep(t,3600,140,.10)),sweep(t,3600,140,.10))*1.7*fall(t,.17)+.95*s.osc('b',sweep(t,130,29,.055))*fall(t,.21)+.5*s.high('c',s.n(),2500)*fall(t,.012)+s.low('k',Math.random()<.0022*fall(t,.3)?9*s.n():0,3200)*.5))],
  tear:[.13,(t,s)=>s.osc('a',t<.05?sweep(t,1050,470,.022):470+(t-.05)*5200)*fall(t,.034)+.10*s.high('n',s.n(),3500)*fall(t,.004)],
  slapw:[.17,(t,s)=>clip(2.1*(s.band('a',s.n(),500,2300)*fall(t,.016)*(1+.7*s.osc('m',95))+.8*s.osc('b',sweep(t,310,95,.022))*fall(t,.035)+.5*s.band('c',s.n(),sweep(t,400,1300,.05),1900)*fall(Math.abs(t-.06),.022)))],
  saw:[.15,(t,s)=>clip(1.9*fall(t,.055)*(s.band('a',s.n(),2500,5600)*(.55+.45*s.osc('m',128))+.28*s.osc('r',3140+60*s.osc('w',128))+.18*s.osc('r2',4730)))],
  whoosh:[.42,(t,s)=>s.band('a',s.n(),260+900*Math.sin(Math.min(1,t/.4)*Math.PI),900+2300*Math.sin(Math.min(1,t/.4)*Math.PI))*Math.sin(Math.min(1,t/.42)*Math.PI)],
  boost:[.80,(t,s)=>clip(1.8*Math.min(1,t/.035)*(s.band('a',s.n(),300,sweep(t,4200,900,.28))*1.1*fall(t,.26)+.5*s.saw('b',sweep(t,58,118,.2))*fall(t,.24)+.3*s.low('c',s.n(),180)*2*fall(t,.4)))],
  plop:[.16,(t,s)=>s.osc('a',170+520*Math.min(1,t/.075)**2)*fall(t,.045)+.18*s.band('b',s.n(),700,2000)*fall(t,.006)],
  boing:[.46,(t,s)=>clip(1.4*fall(t,.15)*(s.osc('a',sweep(t,170,300,.05)*(1+.34*Math.sin(t*TAU*13)*fall(t,.18)))+.35*s.osc('b',sweep(t,340,600,.05)*(1+.34*Math.sin(t*TAU*13)*fall(t,.18)))+.18*s.osc('c',1310)*fall(t,.05)))],
  thud:[.42,(t,s)=>clip(2.3*(1.1*s.osc('a',sweep(t,150,36,.035))*fall(t,.13)+.8*s.low('b',s.n(),sweep(t,1500,180,.05))*fall(t,.055)+.35*s.high('c',s.n(),2200)*fall(t,.006)))],
  bass:[.38,(t,s)=>clip(2.2*(s.osc('a',sweep(t,175,46,.030))*fall(t,.14)+.35*s.high('b',s.n(),1500)*fall(t,.004)+.16*s.low('sl',s.saw('c',46),700)*fall(t,.10)))],
  gulp:[.20,(t,s)=>s.osc('a',t<.09?sweep(t,360,110,.03):110+(t-.09)*2300)*(t<.09?fall(t,.05)*Math.min(1,(.09-t)/.008):.8*fall(t-.09,.035)*Math.min(1,(t-.09)/.006))+.12*s.band('n',s.n(),500,1500)*fall(t,.02)],
  slap:[.14,(t,s)=>clip(2.6*(s.band('a',s.n(),900,4600)*fall(t,.010)+.6*s.osc('b',sweep(t,620,170,.012))*fall(t,.022)+.3*s.band('c',s.n(),600,2000)*fall(Math.abs(t-.045),.010)))],
  roll:[.44,(t,s)=>clip(2*(s.low('a',s.low('b',s.n(),420),420)*2.6*(.5+.5*s.osc('m',15))+.4*s.osc('c',72+6*s.osc('m2',15)))*Math.sin(Math.min(1,t/.44)*Math.PI))],
  clang:[.60,(t,s)=>clip(1.5*(.6*s.osc('a',412)*fall(t,.20)+.45*s.osc('b',1137)*fall(t,.12)+.32*s.osc('c',2226)*fall(t,.075)+.22*s.osc('d',3680)*fall(t,.045)+.7*s.high('n',s.n(),1800)*fall(t,.006)+.5*s.osc('e',sweep(t,170,70,.02))*fall(t,.05)))],
  beam:[.52,(t,s)=>Math.sin(Math.min(1,t/.52)*Math.PI)*(.7*s.osc('a',520+190*Math.sin(t*TAU*6.5)+t*420)+.3*s.osc('b',1048+380*Math.sin(t*TAU*6.5)+t*840))],
  holy:[.55,(t,s)=>fall(t,.17)*(.55*s.osc('a',1318)+.35*s.osc('b',1976)+.22*s.osc('c',2637+4*s.osc('v',5))+.12*s.osc('d',3951))],
  flap:[.147,(t,s)=>s.band('a',s.n(),260,1300)*(fall(t%.075,.016)+.2*fall(t%.075,.05))],
  hit:[.075,(t,s)=>clip(1.8*(s.osc('a',sweep(t,340,120,.012))*fall(t,.020)+.5*s.band('b',s.n(),900,3000)*fall(t,.007)))],
  splat:[.26,(t,s)=>clip(2.1*(s.band('a',s.n(),260,sweep(t,3200,700,.04))*fall(t,.040)*(1+.5*s.osc('m',58))+.85*s.osc('b',sweep(t,240,58,.030))*fall(t,.055)+.4*s.high('c',s.n(),2600)*fall(t,.005)))],
  hurt:[.34,(t,s)=>clip(2.6*(s.low('sl',s.saw('a',sweep(t,230,62,.07)),1700)*.9*fall(t,.09)+s.low('b',s.n(),sweep(t,3000,300,.05))*fall(t,.045)+.6*s.osc('c',sweep(t,120,40,.05))*fall(t,.12)))]};
/* v: how loud, p: how much the pitch wanders */
function fxPlay(k,v=.2,p=.06,rate=1,wet=0,at=0){const c=Snd.c;if(!c||!Snd.on)return;const L=FX[k]||(FX[k]=[]);if(!L.length)L.push(fxMake(...VOICE[k]));const i=Math.random()*L.length|0;if(!Snd.fx){/* effects share a limiter of their own, so a big fight does not push the music about */const q=Snd.fx=c.createDynamicsCompressor();q.threshold.value=-9;q.knee.value=4;q.ratio.value=6;q.attack.value=.003;q.release.value=.11;const l=c.createGain();l.gain.value=.66;q.connect(l);l.connect(Snd.out)}
  const s=c.createBufferSource(),a=c.createGain();s.buffer=L[i];s.playbackRate.value=rate*(1+(Math.random()*2-1)*p);a.gain.value=v;s.connect(a);a.connect(Snd.fx);if(wet)a.connect(Snd.echo);s.start(c.currentTime+at)}
/* made in the gaps while a menu is up: one of everything first, then the spares. Never in the middle of a fight, where it could cost you a frame */
function fxWarm(){const busyNow=S.mode==='play'||S.mode==='dying',n=[0,1,2].find(q=>Object.keys(VOICE).some(k=>(FX[k]||[]).length<=q));if(n==null)return;
  if(!busyNow){const k=Object.keys(VOICE).find(k=>(FX[k]||[]).length<=n);try{(FX[k]=FX[k]||[]).push(fxMake(...VOICE[k]))}catch(e){return}}setTimeout(fxWarm,busyNow?500:45)}
Object.assign(sfx,{
  gun(){if(every('gun',60))fxPlay('gun',.115,.07)},
  hit(){if(every('hit',50))fxPlay('hit',.14,.16)},
  splat(){if(every('splat',55))fxPlay('splat',.24,.16)},
  boom(){if(every('boom',80))fxPlay('boom',.4,.10)},
  rail(){fxPlay('rail',.135,.05,1,1)},
  zap(){if(every('zap',90))fxPlay('zap',.15,.14)},
  tear(){if(every('tear',85))fxPlay('tear',.15,.12)},
  laser(){fxPlay('pew',.11,.06)},
  saw(){if(every('saw',95))fxPlay('saw',.08,.10)},
  plop(){fxPlay('plop',.17,.10)},
  chomp(){fxPlay('chomp',.24,.07)},
  boing(){if(every('boing',90))fxPlay('boing',.15,.08)},
  thud(){if(every('thud',70))fxPlay('thud',.35,.08)},
  slap(){if(every('slap',60))fxPlay('slap',.26,.12)},
  bass(big){if(every('bass',big?200:300))fxPlay('bass',big?.34:.18,.02,big?1:.9)},
  gulp(){if(every('gulp',80))fxPlay('gulp',.19,.12)},
  whip(){if(every('whip',90))fxPlay('whoosh',.055,.12,1.7)},
  roll(){if(every('roll',160))fxPlay('roll',.08,.08)},
  clang(){if(every('clang',90))fxPlay('clang',.155,.09)},
  beam(){if(every('beam',160))fxPlay('beam',.055,.05)},
  fire(){fxPlay('boost',.20,.06,.72)},
  boost(){fxPlay('boost',.155,.05)},
  hurt(){fxPlay('hurt',.2,.05)},
  tent(){if(every('tent',80))fxPlay('slapw',.15,.13)},
  flap(){if(every('flap',120))fxPlay('flap',.15,.12)},
  holy(){if(every('holy2',240))fxPlay('holy',.07,.02,pick([1,1.122,1.335,1.498]),1)},
  sing(){if(every('gun',50))fxPlay('gat',.11,.06);if(every('sing',150))tone(523*Math.pow(2,pick([0,4,7,9,12])/12),523*Math.pow(2,pick([0,4,7,9,12])/12),.3,'triangle',.06,0,true)}});
