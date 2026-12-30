/* ---------- Drawing the scene ---------- */
const carImg=new Image();
/* each clone's paint comes back a slightly different colour */
function paintCar(){const k=save.car in CARS?save.car:'ss';carPic=carArt(k,(S.mode==='title'?0:save.clone-1)%9,save.paint[k])}
const whiteOf=s=>{if(!s.w0){const c=mk(s.width,s.height),x=c.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);c.ww=s.ww;c.wh=s.wh;s.w0=c}return s.w0};
const shade=(x,y,rx,ry,a=.36)=>{g.fillStyle=`rgba(6,4,16,${a})`;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
/* a see-through copy of a picture in one colour */
const tinted=(s,c,a=.72)=>{s.tc=s.tc||{};if(!s.tc[c]){const k=mk(s.width,s.height),x=k.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-atop';x.globalAlpha=a;x.fillStyle=c;x.fillRect(0,0,k.width,k.height);k.ww=s.ww;k.wh=s.wh;s.tc[c]=k}return s.tc[c]};
/* a cooked weapon takes on the colour of the last thing that went in */
const dyed=(k,s)=>fuse[k]?tinted(s,FC[fuse[k][fuse[k].length-1].k],.42):s,dye=(s,hc)=>hc?tinted(s,hc[hc.length-1],.42):s;
const halo=(c,x,y,r,a=1)=>{g.globalAlpha=a;g.drawImage(glow(c),x-r,y-r,r*2,r*2);g.globalAlpha=1};
const flick=L=>L[(S.vt*14|0)%L.length];
const stroke=(x0,y0,x1,y1,w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()};
/* draw a sprite hung from one point, such as a wing from its shoulder */
const hang=(s,ax,ay,rot,sx,sy)=>{g.save();g.rotate(rot);g.scale(sx,sy);g.drawImage(s,-ax,-ay,s.ww,s.wh);g.restore()};

function tentacle(q,big,W=1,hc){if(!q.b)return;const[bx,by]=q.b,dx=q.x-bx,dy=q.y-by,k=Math.sin(q.ph)*.34*q.s,mx=(bx+q.x)/2-dy*k,my=(by+q.y)/2+dx*k,P=[];for(let i=0;i<=10;i++){const t=i/10,u=1-t;P.push([u*u*bx+2*u*t*mx+t*t*q.x,u*u*by+2*u*t*my+t*t*q.y,lerp(big?23:17,big?7:5,t)*W])}
  for(const[o,c]of[[9,CREAM],[5.4,INK],[0,big?'#9a5be6':PINK]])for(let i=0;i<10;i++)stroke(P[i][0],P[i][1],P[i+1][0],P[i+1][1],P[i][2]+o,!o&&hc&&(i+(S.vt*9|0))%3===0?hc[i%hc.length]:c);
  g.fillStyle=big?'#dcc2ff':'#ffc4d6';for(let i=1;i<10;i+=2){g.beginPath();g.arc(P[i][0]+q.s*2,P[i][1]+1,P[i][2]*.17,0,TAU);g.fill()}}
/* the car, with everything that is bolted to it. geo says where each spot is on this car */
function drawCar(){
  const c=car,G=geo,sz=mods.size||1,z=c.lift*sz,lift=(c.lift-1)*80,F=k=>up[k]>3;
  if(c.dead&&S.mode!=='title')return;const live=S.mode!=='title',rg=rig(),W=wide;perkUnder(z,sz,live);
  g.save();g.translate(c.x+5+lift*.5,c.y+9+lift);g.rotate(c.a);g.fillStyle='rgba(6,4,16,.45)';g.beginPath();g.ellipse(0,0,G.w*.52*sz,G.l*.57*sz,0,0,TAU);g.fill();g.restore();
  if(save.car==='van'&&S.mode!=='title'&&c.lift<1.2){g.lineWidth=3;g.strokeStyle='rgba(200,240,255,.75)';g.fillStyle='rgba(170,225,255,.13)';g.setLineDash([4,15]);g.lineDashOffset=S.vt*14;g.beginPath();g.arc(c.x,c.y,chill(),0,TAU);g.fill();g.stroke();g.setLineDash([]);if(S.jing>0){const k=1-S.jing%1;g.lineWidth=6*(1-k)+1;g.strokeStyle='#f78fb1';g.beginPath();g.arc(c.x,c.y,60+k*240,0,TAU);g.stroke()}}
  if(c.lift<1.25)for(let i=0;i<[0,4,5,6,8][up.tent];i++)tentacle(c.tents[i],F('tent'),W('tent'),cols('tent'));
  if(up.ball&&c.wb&&c.wb.h&&S.mode!=='title'){const b=c.wb,h=b.h,a=Math.atan2(h[1]-b.y,h[0]-b.x);shade(b.x+5,b.y+12,b.r*1.05,b.r*.6);stroke(h[0],h[1],b.x,b.y,8,INK);g.setLineDash([7,4]);stroke(h[0],h[1],b.x,b.y,3.6,CHROME);g.setLineDash([]);if(fuse.ball)halo(flick(cols('ball')),b.x,b.y,b.r*2.3,.7);F('ball')?put(g,dyed('ball',SP.caravan),b.x,b.y,a,.92*W('ball')):put(g,dyed('ball',SP.wball),b.x,b.y,0,b.r/25)}
  cookedUnder(z,live);g.save();if(S.spook>0)g.globalAlpha=.5+.2*Math.sin(S.vt*20);g.translate(c.x,c.y);g.rotate(c.a);g.scale(z,z);if(rg.w>3)drawAura(save.car,G,S.vt,S.send>0?1.5:1);
  const fl=Math.sin(S.vt*7)*.12,gas=c.thr>0&&S.phase!=='beam',T=G.tail+3,hl=G.l/2;
  /* tail */
  if(c.boost>0||up.jet&&gas){const hot=c.boost>0||F('jet'),n=(hot?34+R()*22:9+R()*8)*(F('jet')?2.1:1),w=F('jet')?15:11;shp(g,`M${T} ${-w} Q${T-6-n} ${-w*.64} ${T-10-n*1.4} 0 Q${T-6-n} ${w*.64} ${T} ${w} Z`,F('jet')?'#8a45ff':c.boost>0?'#ff7a1f':'#2f8fff',3);shp(g,`M${T} ${-w*.55} Q${T-4-n*.6} 0 ${T} ${w*.55} Z`,F('jet')?'#d9c8ff':'#fff1a8',0)}
  if(c.boost>0||c.drifting||up.fire){const k=(F('fire')?1.9:1)*(c.boost>0?17:c.drifting?11:gas?6:3);if(G.pipes)for(const s of[-1,1])for(let i=0;i<4;i++){const n=k*(.6+R()*.7);shp(g,`M${-6+i*4.6} ${s*18} L${-9+i*4.6-n*.6} ${s*(21+n)} L${-2+i*4.6} ${s*19} Z`,i%2?'#ffd84a':'#ff7a2a',1.6)}
    else for(const s of[-1,1])for(let i=0;i<2;i++){const n=k*(.8+R()*.8);shp(g,`M${T+3} ${s*(hl-9-i*5)} L${T-6-n} ${s*(hl-6-i*5)} L${T+3} ${s*(hl-4-i*5)} Z`,i%2?'#ffd84a':'#ff7a2a',1.6)}}
  if(rg.g>0&&(gas||c.boost>0||!live)){const n=c.boost>0?22+R()*14:7+R()*8;for(const s of[-1,1])for(const o of[0,3.6])shp(g,`M${G.ax[1]+1-o} ${s*(hl+5+o)} L${G.ax[1]-6-n-o} ${s*(hl+10+o)} L${G.ax[1]-1-o} ${s*(hl+9+o)} Z`,o?'#ffd84a':'#ff7a2a',1.5)}
  if(F('fire'))for(const s of[-1,1])put(g,SP.flame[(S.vt*10+s|0)%3|0],T-7,s*(hl-5),-Math.PI/2,.62);
  /* saws sit under the arches */
  if(up.blades)for(const x of G.ax)for(const s of[-1,1])put(g,dyed('blades',SP.saw),x,s*(G.sy+7),S.vt*22*s,(c.saw||22)/19/z*1.02);
  if(up.bins)for(const s of[-1,1])put(g,dyed('bins',SP.wbin),-6,s*(G.sy+11),s*.1,(.5+.05*up.bins)*W('bins'));
  if(up.jandal)for(const s of[-1,1])put(g,dyed('jandal',SP.jandal),G.ax[0]-6,s*(G.sy+7),s*.25,(.62+.07*up.jandal)*W('jandal'));
  if(up.wing){g.save();g.translate(G.wing,5-hl);hang(SP.goldWing,7.7,16.6,-1.95-fl,1,-1);g.restore()}
  if(up.fire>1||up.horns>1){g.save();g.translate(G.wing,hl-5);hang(SP.bat,7,19.2,1.95+fl,1,1);g.restore()}
  if(up.jet){if(F('jet'))for(const s of[-1,1])put(g,dyed('jet',SP.jet),G.tail,s*10,0,1.1*W('jet'));else put(g,dyed('jet',SP.jet),G.tail,0,0,(.94+up.jet*.06)*W('jet'))}
  /* nose */
  if(up.teeth){const big=(F('teeth')?1.75:1)*W('teeth'),k=big*(G.l/42),e=c.maw>0?Math.sin(clamp(1-c.maw/.46,0,1)*Math.PI)*62:0;if(e>4){stroke(G.nose-6,0,G.nose+e,0,29,INK);stroke(G.nose-6,0,G.nose+e,0,21,'#b8356a')}put(g,dyed('teeth',SP.jaw[Math.min(3,up.teeth)]),G.nose+e+c.chomp*7+(big>1?7:0),0,0,k*(1+c.chomp*.35),k*(1+c.chomp*.12))}
  if(up.vac){if(c.suck){const A=reach(),l=nm('vac','a')*A*W('vac')/z;g.lineWidth=3;for(let i=0;i<5;i++){const k=1-(S.vt*1.8+i/5)%1,r=30+k*(l-30);g.globalAlpha=.5*(1-k)+.12;g.strokeStyle='#fff';g.beginPath();g.arc(G.nose,0,r,-.72,.72);g.stroke()}g.globalAlpha=1}put(g,dyed('vac',SP.vac),G.nose+6,0,0,(.8+up.vac*.1)*W('vac'))}
  {const q=S.spook>0?tinted(carPic,'#5dff9c'):S.send>0&&S.vt*12%2<1?tinted(carPic,'#fff3b0',.6):carPic;g.drawImage(q,-q.ww/2,-q.wh/2,q.ww,q.wh)}
  /* parts */
  if(up.cage){const x=G.roof;for(const[w,o]of[[4.6,INK],[2.2,CHROME]]){g.lineWidth=w;g.strokeStyle=o;g.beginPath();g.moveTo(x-17,-hl+8);g.lineTo(x+17,hl-8);g.moveTo(x-17,hl-8);g.lineTo(x+17,-hl+8);g.rect(x-17,8-hl,34,G.l-16);g.stroke()}}
  if(up.blower)put(g,SP.part.blower,G.bon,0,Math.PI/2,.95+up.blower*.14);
  if(up.battery)put(g,SP.part.battery,G.tail+15,-(hl-9),-Math.PI/2,.62);if(up.fuel)put(g,SP.part.fuel,G.tail+15,hl-9,Math.PI/2,.62);if(up.nitro)put(g,SP.part.nitro,G.tail+29,0,-Math.PI/2,.72);if(up.magnet)put(g,SP.part.magnet,G.bon-15,0,-Math.PI/2,.62);if(up.lucky)put(g,SP.part.lucky,G.tail+6,0,-Math.PI/2,.8+Math.sin(S.vt*9)*.05);
  if(up.tramp)put(g,dyed('tramp',SP.tramp),G.roof,0,0,(.42+up.tramp*.05)*W('tramp'));if(up.doof)put(g,dyed('doof',SP.speaker),G.bon,0,0,(.82+up.doof*.09)*(1+c.pump*.16)*W('doof'));
  if(up.horns){const n=F('horns')?2.1:.95+up.horns*.2;for(const s of[-1,1]){if(F('horns'))put(g,SP.flame[(S.vt*11+s|0)%3|0],G.nose+17,s*(G.nw+15),Math.PI/2,.5);put(g,dyed('horns',SP.horn),G.nose-3,s*(G.nw-.5+up.horns*2),s*.25,n*W('horns'),n*s*W('horns'))}}
  const la=c.ga-c.a;
  if(up.eyes){const q=G.roof,E=[[G.eye,-G.nw,1.12],[G.eye,G.nw,1.12],[q-19,0,1],[q-23,-10,.78],[q-23,10,.78],[G.bon-6,-12,.9],[G.bon-6,12,.9],[q+9,-12,.7],[q+9,12,.7]].slice(0,[0,2,3,5,9][up.eyes]);for(const[a,b,k]of E){const bl=Math.sin(S.vt*1.3+a+b*3)>.985;put(g,SP.ball8,a,b,0,k,bl?.16:k);if(!bl){const px=a+Math.cos(la)*3.1*k,py=b+Math.sin(la)*3.1*k;g.fillStyle=F('eyes')?'#8a45ff':'#d8322f';g.beginPath();g.arc(px,py,4.4*k,0,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.arc(px,py,2.5*k,0,TAU);g.fill()}}}
  /* bonnet */
  if(up.tesla&&!F('tesla')){put(g,SP.cables,G.bon,0,0,.9+up.tesla*.08);if(R()<.3)zig(G.bon,0,G.bon+rnd(-22,22),rnd(-24,24),1.4)}
  if(c.hitT>0){g.globalAlpha=.75;const w=whiteOf(carPic);g.drawImage(w,-w.ww/2,-w.wh/2,w.ww,w.wh);g.globalAlpha=1}
  const gun=(s,x,o,k)=>{g.save();g.translate(x,0);g.rotate(la);g.drawImage(s,-9*k,-s.wh*k/2+o,s.ww*k,s.wh*k);g.restore()};
  if(up.guns)F('guns')?gun(dyed('guns',SP.gat),G.bon-4,0,1.12*W('guns')):gun(dyed('guns',SP.gun[0]),G.bon-2,0,(.92+up.guns*.08)*W('guns'));
  if(up.rail){if(F('rail')){const q=dyed('rail',SP.gun[1]);gun(q,G.roof,-7,1.12);gun(q,G.roof,7,1.12)}gun(dyed('rail',SP.gun[1]),G.roof,0,(.92+up.rail*.09)*W('rail'))}
  g.restore();g.globalAlpha=1;
  const roof=[c.x+Math.cos(c.a)*(G.roof-9)*z,c.y+Math.sin(c.a)*(G.roof-9)*z];
  if(up.pies&&S.mode!=='dying'){const p=[c.x+Math.cos(c.a)*(G.tail+9)*z,c.y+Math.sin(c.a)*(G.tail+9)*z];for(let i=0;i<(F('pies')?3:1);i++)put(g,dyed('pies',SP.bomb),p[0]+(i-(F('pies')?1:0))*9,p[1]-6-(i===1?9:0),0,(.4+up.pies*.05)*z*W('pies'))}
  if(F('tesla')){const p=[c.x+Math.cos(c.a)*G.bon*z,c.y+Math.sin(c.a)*G.bon*z-27*z];if(R()<.4)zig(p[0]+rnd(-16,16),p[1]+8,p[0]+rnd(-26,26),p[1]+44,1.8);put(g,SP.cloud,p[0],p[1]+Math.sin(S.vt*2.2)*3,0,z)}
  if(up.llama){const m=F('llama'),x=roof[0],y=roof[1]-17*z;if(m&&S.mode==='play'&&(S.phase==='run'||S.phase==='boss')){const w=(5+Math.sin(S.vt*50)*1.2)*W('llama'),l=410*reach()*W('llama'),lc=fuse.llama?flick(cols('llama')):'#ff3b30';for(const a of[c.ll,c.ll+Math.PI])for(const o of[-5,5]){const X=x-Math.sin(a)*o,Y=y-7*z+Math.cos(a)*o;for(const[q,k]of[[w+4,INK],[w,lc],[w*.35,'#ffe0d8']])stroke(X,Y,X+Math.cos(a)*l,Y+Math.sin(a)*l,q,k)}}
    put(g,dyed('llama',SP.roofLlama),x+(m?rnd(-1.6,1.6):0),y,m?Math.sin(S.vt*23)*.13:Math.sin(S.vt*5)*.05,(m?(Math.cos(c.ll)<0?-1:1)*1.3:c.lf||1)*z,(m?1.3:1)*z)}
  if(up.cat)put(g,dyed('cat',SP.cat[paws.some(p=>p.src==='cat')?1:0]),roof[0],roof[1]-13*z,Math.sin(S.vt*2)*.04,(F('cat')?1.25:.9)*z*W('cat'));
  if(up.ufo&&c.ufo&&S.mode!=='title'){const u=c.ufo,k=(F('ufo')?1.75:.9+up.ufo*.05)*W('ufo');if(fuse.ufo)halo(flick(cols('ufo')),u.x,u.y,58*k,.6);shade(u.x,u.y+130,30*k,9*k,.25);put(g,dyed('ufo',SP.ufo),u.x,u.y,Math.sin(u.t*2.4)*.1,k)}
  if(up.halo){const b=Math.sin(S.vt*2.4)*2.5;put(g,SP.halo,c.x,c.y-30*z+b,Math.sin(S.vt*1.7)*.07,z*(F('halo')?1.05:.8));if(S.mode!=='title')c.orbs.forEach(([x,y],i)=>{if(fuse.halo)halo(cols('halo')[i%fuse.halo.length],x,y,40,.75);put(g,dyed('halo',F('halo')?SP.eyeOrb:SP.orb),x,y,F('halo')?0:S.vt*7,(F('halo')&&i>4?1.12:1)*W('halo'))})}
  cookedOver(z,live);
  const rr=(G.w*.5+20)*sz;
  if(up.wing&&c.shield>=1&&S.mode!=='title'){g.lineWidth=2.4;g.strokeStyle='rgba(255,224,110,.8)';g.setLineDash([12,9]);g.lineDashOffset=-S.vt*26;g.beginPath();g.arc(c.x,c.y,rr-6,0,TAU);g.stroke();g.setLineDash([])}
  if(c.charge>.1){const k=clamp(c.charge/2,0,1);g.lineWidth=8;g.strokeStyle=INK;g.beginPath();g.arc(c.x,c.y,rr,-Math.PI/2,-Math.PI/2+TAU*k);g.stroke();g.lineWidth=4.4;g.strokeStyle=k>.75?'#ff5a9a':k>.4?'#ffa52b':'#7fd0ff';g.stroke()}}
function zig(x0,y0,x1,y1,w=3,col='#a8e81e'){const P=[[x0,y0]],n=6,d=hyp(x1-x0,y1-y0)*.13;for(let i=1;i<n;i++)P.push([lerp(x0,x1,i/n)+rnd(-d,d),lerp(y0,y1,i/n)+rnd(-d,d)]);P.push([x1,y1]);for(const[k,c]of[[w+4,INK],[w,col],[w*.4,'#fff']]){g.lineWidth=k;g.strokeStyle=c;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}}
function text(t,x,y,s,c,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.font=`900 ${s}px "Londrina Solid",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=s*.3;g.strokeStyle=INK;g.strokeText(t,0,0);g.fillStyle=c;g.fillText(t,0,0);g.restore()}
const flake=(x,y,r,rot,c)=>{for(const[w,k]of[[r*.55+2.4,INK],[r*.3+.8,c]])for(let i=0;i<3;i++){const a=rot+i*Math.PI/3,p=Math.cos(a)*r,q=Math.sin(a)*r;stroke(x-p,y-q,x+p,y+q,w,k)}};
const stars=(x,y,r)=>{for(let i=0;i<4;i++){const a=S.vt*4+i*TAU/4;text('\u2605',x+Math.cos(a)*r,y+Math.sin(a)*r*.32,26,'#ffe14a')}};

function drawFoe(e){
  const up0=e.air>0?1:0;if(up0){const q=clamp(1-e.air/e.airT,0,1),z=Math.sin(q*Math.PI)*(e.ufo?150:115);shade(e.x,e.y+22,26*(1-z*.003),9);if(e.ufo&&q<.55&&(e.ufo>1||car.ufo)){const x=e.ufo>1?e.x:car.ufo.x,y=e.ufo>1?e.y-420:car.ufo.y+12;g.fillStyle='rgba(170,255,120,.34)';g.beginPath();g.moveTo(x-12,y);g.lineTo(x+12,y);g.lineTo(e.x+34,e.y-z+20);g.lineTo(e.x-34,e.y-z+20);g.fill()}g.save();g.translate(0,-z)}
  drawBody(e,up0);if(up0)g.restore()}
function drawBody(e,up0){const dance=odd('dance')&&e.k!=='llama'?Math.sin(S.vt*12+e.s):0;if(up0)e.spin=(e.spin||0);
  if(e.wool){if(!up0)shade(e.x,e.y+18,24,8);put(g,SP.sheep[(e.t*10|0)%2],e.x,e.y-Math.abs(Math.sin(e.t*9))*6,up0?S.t*9:0,e.f*1.12,1.12);return}
  if(DRAWN[e.k])return drawBeing(e,up0,dance);
  if(e.k==='llama'){shade(e.x,e.y+27,34,11);put(g,SP.llama[(e.t*1.4|0)%2],e.x,e.y-22,0,e.f,1);return}
  const w=e.hit>.04,v=hyp(e.vx,e.vy)||1,rot=up0?S.t*9*e.f:e.th>S.t?S.t*15:e.f*clamp(e.vy/v,-1,1)*.36+dance*.4;let s;const sh=up0?()=>{}:shade;
  if(e.k==='pigeon'){s=SP.pigeon[(e.t*(e.st===1?22:12)|0)%4];sh(e.x,e.y+28,22,8);const j=e.st===1?rnd(-2.5,2.5):0;put(g,w?whiteOf(s):s,e.x+j,e.y-8,rot*(e.st===2?1.6:.6),e.f*(e.st===2?1.12:1),1);if(e.st===1)text('!',e.x,e.y-48,30,'#ff8a4a');return}
  const G=e.k==='gold';s=(G?SP.gold:e.k==='lob'?SP.lob:SP.mower)[(e.t*11|0)%4];sh(e.x,e.y+(G?37:23),G?46:30,G?15:10);put(g,w?whiteOf(s):s,e.x,e.y-4-Math.abs(dance)*9,rot,e.f,1);
  if(e.cold<1){g.globalAlpha=.8;for(let i=0;i<2;i++)flake(e.x-13+i*25,e.y-31-i*7,5,S.vt+i,'#d8f3ff');g.globalAlpha=1}
  if(G){const q=clamp(e.hp/e.max,0,1);g.fillStyle=INK;g.fillRect(e.x-34,e.y-72,68,11);g.fillStyle='#ffc93a';g.fillRect(e.x-31,e.y-69,62*q,5)}}

function drawAngel(b){const t=b.t,st=b.stun>0,hot=b.st==='aim'||b.st==='fire',y=b.y-26+(st?6:Math.sin(t*1.6)*8);shade(b.x,b.y+92,92,24,.34);
  g.save();g.translate(b.x,y);if(st)g.rotate(Math.sin(S.vt*16)*.05);
  for(const s of[-1,1])for(const[i,a]of[[2,.62],[0,-.62],[1,0]]){g.save();g.scale(s,1);g.translate(34,[-24,4,26][i]);hang(SP.wing,24*.95*.66,50*.95*.66,a+Math.sin(t*(hot?7:3)+i*.7)*(st?.04:.17),.66,.66);g.restore()}
  const rim=SP.rim[st||Math.sin(t*2.2)>.93?1:0],k=hot?1:st?.55:null;
  put(g,rim,0,0,t*.5,k||Math.max(.2,Math.abs(Math.cos(t*.9))),1);put(g,rim,0,0,-t*.8+1,.76,(k||Math.max(.24,Math.abs(Math.sin(t*1.1))))*.76);
  const p=hot?1+Math.sin(S.vt*30)*.05:1;g.fillStyle='#fff3b0';for(let i=0;i<10;i++){const a=i/10*TAU+t*.6,r=(i%2?50:66)*p;g.beginPath();g.moveTo(Math.cos(a-.16)*20,Math.sin(a-.16)*20);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);g.lineTo(Math.cos(a+.16)*20,Math.sin(a+.16)*20);g.fill()}
  put(g,rim,0,0,t*1.6,.5);const la=b.st==='aim'||b.st==='fire'?b.aa:Math.atan2(car.y-y,car.x-b.x);if(st)shp(g,oval(0,0,25),'#f5b52b',4),stroke(-20,0,20,0,5,INK);else{eyeball(g,0,0,26,'#2f8fd0',Math.cos(la)*8,Math.sin(la)*8,4.5)}
  put(g,SP.halo,0,-112,Math.sin(t)*.06,1.5);if(b.hit>.03){g.globalAlpha=.45;g.fillStyle='#fff';g.beginPath();g.arc(0,0,78,0,TAU);g.fill();g.globalAlpha=1}
  g.restore();if(st)stars(b.x,y-118,58)}
function drawDemon(b){const t=b.t,st=b.stun>0,dash=b.st==='dash',aim=b.st==='aim',y=b.y-10+(st?8:Math.sin(t*2)*5),S0=.84;shade(b.x,b.y+96,104,26,.38);
  g.save();g.translate(b.x+(aim?rnd(-3,3):0),y);g.scale(S0,S0);g.rotate(dash?Math.cos(b.aa)*.22:st?Math.sin(S.vt*14)*.07:Math.sin(t*1.3)*.03);
  const H=-66+(st?14:Math.sin(t*2+.6)*4);
  for(const[k,c,w]of[[1,'#ff5a1f',4.5],[.66,'#ffd84a',0]]){g.beginPath();g.moveTo(-70*k,H+10);for(let i=0;i<6;i++){const u=(i+.5)/6*2-1,h=(64+26*Math.sin(S.vt*8+i*2.1)+(dash?26:0))*k*(1-.3*u*u),tx=(u*.98+Math.sin(S.vt*5+i)*.09)*76*k,ty=H-40-h,vx=(u+.167)*84*k,vy=H-34-h*.12;g.bezierCurveTo((u-.2)*96*k,H-30-h*.45,(u-.02)*84*k,H-34-h*.6,tx,ty);g.bezierCurveTo((u+.10)*84*k,H-34-h*.6,(u+.20)*92*k,H-34-h*.35,vx,vy)}g.lineTo(70*k,H+10);g.closePath();g.fillStyle=c;g.fill();if(w){g.lineWidth=w;g.strokeStyle=INK;g.stroke()}}
  if(dash||aim)for(const s of[-1,1])for(const a of[98,120])shp(g,`M${s*(a-7)*.74} ${-60} Q${s*a*.74+rnd(-7,7)} ${-96-R()*26} ${s*(a+9)*.74} ${-60} Z`,'#ffd84a',3);
  put(g,SP.dBody,0,36);
  for(const s of[-1,1]){let hx=s*132,hy=52+Math.sin(t*2.4+s)*9,ro=s>0?Math.sin(t*2)*.12:Math.PI-Math.sin(t*2)*.12,fy=s>0?1:-1;if(aim){hx=s*146;hy=20;ro+=s*-.5}if(dash){hx=Math.cos(b.aa)*118+s*54*Math.abs(Math.sin(b.aa));hy=Math.sin(b.aa)*96+40+s*46*Math.abs(Math.cos(b.aa));ro=b.aa;fy=s>0?1:-1}
    const sh=[s*94,-2];for(const[w,c]of[[25,INK],[17,CHROME],[5,'#fff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.moveTo(sh[0],sh[1]);g.quadraticCurveTo(sh[0]+s*36,sh[1]+30,hx,hy);g.stroke()}
    put(g,SP.dHand,hx,hy,ro,1,fy)}
  put(g,SP.dHead[b.open>0||st?1:0],0,H-2,Math.sin(t*1.1)*.05);
  if(b.hit>.03){g.globalAlpha=.4;const w=whiteOf(SP.dHead[0]);g.drawImage(w,-w.ww/2,H-2-w.wh/2,w.ww,w.wh);const q=whiteOf(SP.dBody);g.drawImage(q,-q.ww/2,36-q.wh/2,q.ww,q.wh);g.globalAlpha=1}
  g.restore();if(st)stars(b.x,y-150,62)}

/* everything that lies about on the ground */
function drawGround(){
  drawMarks();
  for(const h of holes)if(seen(h.x,h.y,h.r)){const k=Math.min(1,(h.m-h.l)*5+.1,h.l*4+.15);g.fillStyle='rgba(28,8,60,.38)';g.beginPath();g.arc(h.x,h.y,h.r*k,0,TAU);g.fill();for(let i=0;i<4;i++){g.lineWidth=7-i;g.strokeStyle=(h.hc&&i%2?h.hc[0]:['#5a2aa8','#8a45ff','#c98aff','#fff'][i]);g.beginPath();g.arc(h.x,h.y,h.r*k*(.9-i*.17),S.vt*(5+i)+i*1.7,S.vt*(5+i)+i*1.7+2.1);g.stroke()}g.fillStyle='#07040e';g.beginPath();g.arc(h.x,h.y,h.r*.24*k,0,TAU);g.fill();g.lineWidth=4;g.strokeStyle='#e0c2ff';g.stroke()}
  for(const p of paws){const k=clamp(p.t/p.w,0,1),r=p.r*(.35+.65*k);if(p.hc)halo(p.hc[0],p.x,p.y,r*1.5,.55*k);g.fillStyle=`rgba(6,4,16,${.18+.3*k})`;g.beginPath();g.ellipse(p.x,p.y,r,r*.8,0,0,TAU);g.fill();if(p.hurts&&!p.hit){g.lineWidth=5;g.strokeStyle='#ff5a4a';g.setLineDash([14,10]);g.lineDashOffset=-S.vt*50;g.stroke();g.setLineDash([])}}
  for(const q of cones)if(seen(q.x,q.y,40)){shade(q.x,q.y+9,14,5);put(g,SP.cone,q.x,q.y-6-q.z,q.rot,1.12)}
  for(const q of cams)if(seen(q.x,q.y,90)){shade(q.x,q.y+4,16,6);put(g,SP.cam,q.x,q.y-34,0,1.05);if(q.f>0){const k=q.f*2;g.fillStyle=`rgba(255,255,255,${k})`;g.beginPath();for(let i=0;i<16;i++){const a=i/16*TAU,r=(i%2?22:90)*k+8;g.lineTo(q.x-5+Math.cos(a)*r,q.y-49+Math.sin(a)*r)}g.fill()}}
  for(const q of falls)if(seen(q.x,q.y,60)){const k=1-clamp(q.z/700,0,1);g.fillStyle=`rgba(6,4,16,${.16+.34*k})`;g.beginPath();g.ellipse(q.x,q.y+8,14+16*k,6+6*k,0,0,TAU);g.fill();if(q.k==='bomb'){g.lineWidth=3.4;g.strokeStyle='rgba(255,90,74,.8)';g.setLineDash([9,7]);g.beginPath();g.arc(q.x,q.y,72,0,TAU);g.stroke();g.setLineDash([])}}
  for(const q of tramps)if(seen(q.x,q.y,60)){const k=q.r/38,s=Math.max(0,q.sq||0)*1.4;if(q.hc)halo(flick(q.hc),q.x,q.y-q.z,q.r*2,.7);shade(q.x,q.y+18,36*k,12*k);put(g,dye(SP.tramp,q.hc),q.x,q.y-q.z,Math.sin(q.t*5)*.12,k*(1+s),k*(1-s))}
  for(const b of rolls)if(seen(b.x,b.y,60)){const k=b.r/21;if(b.hc)halo(flick(b.hc),b.x,b.y,b.r*2.4,.7);shade(b.x,b.y+b.r,b.r*1.1,b.r*.4);put(g,dye(SP.wbin,b.hc),b.x,b.y-3,b.a,k*Math.min(1,b.l*4+.2))}
  for(const q of items){if(!seen(q.x,q.y,900))continue;const o=q.k==='oven',G=q.k==='gbin',k=q.z>0?1-q.z/780:1,bob=q.z>0?0:Math.sin(q.t*4)*3;if(q.z<=0){g.fillStyle=o||G?'rgba(255,200,80,.24)':'rgba(255,255,255,.14)';g.beginPath();g.moveTo(q.x-30,q.y-560);g.lineTo(q.x+30,q.y-560);g.lineTo(q.x+58,q.y+14);g.lineTo(q.x-58,q.y+14);g.fill()}shade(q.x,q.y+24,16+30*k,6+9*k);if(q.z<=0&&q.life<8&&q.life%.5<.2)continue;if(G)halo('#ffd84a',q.x,q.y-10-q.z,74,.8);put(g,o?SP.oven:G?SP.gcrate:SP.crate[0],q.x+(o&&q.z<=0?Math.sin(S.vt*60)*1.2:0),q.y-8-q.z+bob,q.z>0?Math.sin(q.z*.02)*.3:0,1)}}
/* and everything in the air above it */
function drawPaws(){
  for(const q of herd)if(seen(q.x,q.y,80)){shade(q.x,q.y+27,34,11);put(g,SP.llama[(q.t*9|0)%2],q.x,q.y-22-Math.abs(Math.sin(q.t*11))*14,Math.sin(q.t*11)*.09,Math.sign(q.vx)*1.08,1.08)}
  for(const q of falls)if(seen(q.x,q.y-q.z,60))put(g,q.k==='bomb'?SP.bomb:SP.pie,q.x,q.y-q.z,q.r,1.15);
  for(const p of paws){const a=clamp(p.t/p.w,0,1),b=clamp((p.t-p.w-.12)/.4,0,1);if(p.kind==='jandal'){const k=p.r*2/SP.bigJandal.ww*(1.5-.5*a);g.globalAlpha=a*(1-b);put(g,SP.bigJandal,p.x,p.y-(1-a*a)*420,p.rot-.5*(1-a),k);g.globalAlpha=1;continue}
    const k=p.r/88,o=(1-a*a*a)*560+b*b*620;if(o>540)continue;g.save();g.translate(p.x,p.y-o);g.rotate(p.rot);g.scale(k*p.s,k);g.globalAlpha=p.hurts?1:.94;const P=SP.paw,top=(p.y-o-cam.y+vh()/2+80)/k;for(let i=1,y=-383-273;y+273>-top&&i<9;i++,y-=273)g.drawImage(P,0,26,P.width,546,-P.ww/2,y+13,P.ww,273.5);g.drawImage(P,-P.ww/2,-383,P.ww,P.wh);g.restore();g.globalAlpha=1}}

/* ---------- The dragon ---------- */
function firePath(h,k,o=0){const L=REACH*h.b*k;g.beginPath();g.moveTo(40,-9*k-o);for(let i=0;i<=10;i++){const a=(-1+i/5)*(CONE*(.72+.28*k)+o*.004),r=L*(.93+.07*Math.sin(S.vt*24+i*2.3))+o;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.lineTo(40,9*k+o);g.closePath()}
function drawDragon(){const B=boss,h=B.head,L=B.segs.filter(s=>!s.dead);
  for(const s of L)shade(s.x+6,s.y+22,s.r*1.15,s.r*.7,.3);if(!h.dead)shade(h.x+6,h.y+24,70,42,.34);
  if(L.length){const s=L[L.length-1];put(g,SP.dtail,s.x-Math.cos(s.a)*(s.r+22),s.y-Math.sin(s.a)*(s.r+22),s.a+Math.sin(S.vt*6)*.25,s.r/34)}
  for(let i=L.length-1;i>=0;i--){const s=L[i],p=s.i===0?SP.dseg[1]:s.i>B.segs.length-3?SP.dseg[2]:SP.dseg[0],k=s.r/36*(1+.04*Math.sin(S.vt*5+s.i));put(g,s.hit>.03?whiteOf(p):p,s.x,s.y,s.a,k)}
  if(h.dead)return;if(h.st==='breathe'){g.save();g.translate(h.x,h.y);g.rotate(h.aa);for(const[k,c,o]of[[1,INK,7],[1,'#ff4a1f',0],[.86,'#ff9d2b',0],[.66,'#ffe14a',0],[.4,'#fffbe0',0]]){firePath(h,k,o);g.fillStyle=c;g.fill()}g.restore()}
  const open=h.st==='breathe'||h.st==='breathe0'&&h.tm<.9||h.st==='charge',j=h.st==='breathe0'||h.st==='charge0'?2.4:0,p=SP.dhd[open?1:0],k=1+(h.st==='breathe0'?(1.15-h.tm)*.12:0);put(g,h.hit>.03?whiteOf(p):p,h.x+rnd(-j,j),h.y+rnd(-j,j),h.a,k)}
function warnDragon(){const h=boss.head;if(h.dead)return;
  if(h.st==='breathe0'){const lock=h.tm<.32,k=lock?1:1-clamp((h.tm-.32)/.83,0,1);g.save();g.translate(h.x,h.y);g.rotate(h.aa);g.fillStyle=lock?'rgba(255,90,40,.55)':'rgba(255,150,60,.26)';g.beginPath();g.moveTo(30,0);g.arc(0,0,REACH*(.4+.6*k),-CONE,CONE);g.closePath();g.fill();g.lineWidth=4;g.strokeStyle=INK;g.setLineDash(lock?[]:[18,12]);g.stroke();g.setLineDash([]);g.restore()}
  if(h.st==='charge0'){const lock=h.tm<.28,l=820;g.save();g.translate(h.x,h.y);g.rotate(h.aa);g.fillStyle=lock?'rgba(176,107,255,.6)':'rgba(176,107,255,.3)';g.beginPath();g.moveTo(50,-34);g.lineTo(l-80,-34);g.lineTo(l-80,-66);g.lineTo(l,0);g.lineTo(l-80,66);g.lineTo(l-80,34);g.lineTo(50,34);g.closePath();g.fill();g.lineWidth=4;g.strokeStyle=INK;g.stroke();g.restore()}}

/* warnings you can dodge */
function warnings(){
  warnBeings();
  for(const e of foes)if(e.k==='llama'&&e.st===1){const lock=e.tm<.36,x=e.x+e.f*21,y=e.y-46;g.setLineDash(lock?[]:[16,12]);stroke(x,y,x+Math.cos(e.aa)*1500,y+Math.sin(e.aa)*1500,lock?5:3,lock?'#ff3b30':'rgba(255,90,80,.75)');g.setLineDash([])}
  if(!boss)return;if(boss.warn)return boss.warn();if(!boss.ang&&boss.kind!=='dragon')return;if(boss.kind==='dragon')return warnDragon();const{ang,dem}=boss;
  if(!ang.dead&&ang.st==='aim'){const lock=ang.tm<.4,w=lock?56:56*(1-clamp((ang.tm-.4)/.7,0,1))+10;g.save();g.translate(ang.x,ang.y-20);g.rotate(ang.aa);g.fillStyle=lock?'rgba(255,240,170,.62)':'rgba(255,214,80,.34)';g.fillRect(40,-w/2,1900,w);g.fillStyle=INK;g.fillRect(40,-w/2-3,1900,3);g.fillRect(40,w/2,1900,3);g.restore()}
  if(!dem.dead&&dem.st==='aim'){const lock=dem.tm<.32,L=1010;g.save();g.translate(dem.x,dem.y);g.rotate(dem.aa);g.fillStyle=lock?'rgba(255,60,30,.55)':'rgba(255,90,40,.30)';g.beginPath();g.moveTo(50,-46);g.lineTo(L-90,-46);g.lineTo(L-90,-84);g.lineTo(L,0);g.lineTo(L-90,84);g.lineTo(L-90,46);g.lineTo(50,46);g.closePath();g.fill();g.lineWidth=4;g.strokeStyle=INK;g.stroke();g.fillStyle=lock?'#ffd84a':'rgba(255,216,74,.6)';for(let i=0;i<7;i++){const x=110+((i*130+S.vt*420)%860);g.beginPath();g.moveTo(x,-26);g.lineTo(x+30,0);g.lineTo(x,26);g.lineTo(x+14,0);g.fill()}g.restore()}}
function drawBeam(b){const k=clamp(b.l/b.m,0,1),x1=b.x+Math.cos(b.a)*b.len,y1=b.y+Math.sin(b.a)*b.len;
  if(b.k==='rail'){const Z=b.z||1,hc=b.hc&&flick(b.hc);for(const[w,c]of[[26*k*Z+4,INK],[20*k*Z,hc||(b.v?'#b06bff':'#a8e81e')],[8*k*Z,'#fff']])if(w>1)stroke(b.x,b.y,x1,y1,w,c);if(hc)for(let i=1;i<7;i++){const t=i/7;halo(b.hc[i%b.hc.length],lerp(b.x,x1,t),lerp(b.y,y1,t),34*k*Z,.7)}}
  else if(b.k==='holy'){const w=62*Math.min(1,k*3.4,(1-k)*9+.2)+Math.sin(S.vt*60)*4,y0=b.y-20,yy=y1-20;for(const[q,c]of[[1.28,INK],[1.14,'#ffb52b'],[.8,'#fff0a8'],[.42,'#fff']])stroke(b.x,y0,x1,yy,Math.max(1,w*q),c)}
  else{const nx=-Math.sin(b.a)*5,ny=Math.cos(b.a)*5,w=(b.k==='llama'?8:5)*Math.min(1,k*2)*(b.z||1),hc=b.hc&&flick(b.hc);for(const s of[-1,1])for(const[q,c]of[[w+4,INK],[w,hc||'#ff3b30'],[w*.35,'#ffe0d8']])stroke(b.x+nx*s,b.y+ny*s,x1+nx*s,y1+ny*s,q,c)}}
const seen=(x,y,m)=>Math.abs(x-cam.x)<vw()/2+m&&Math.abs(y-cam.y)<vh()/2+m;
function arrow(x,y,c){const z=cam.z,sx=(x-cam.x)*z,sy=(y-cam.y)*z,hw=cw/2-26,hh=ch/2-(tall()?96:46);if(Math.abs(sx)<hw&&Math.abs(sy)<hh)return;const k=Math.min(hw/Math.abs(sx||.01),hh/Math.abs(sy||.01));g.save();g.setTransform(dpr,0,0,dpr,W/2+sx*k*dpr,H/2+sy*k*dpr);g.rotate(Math.atan2(sy,sx));shp(g,'M15 0 L-10 -13 L-4 0 L-10 13 Z',c,4);g.restore()}

function render(){
  const z=cam.z*dpr,sk=calm?0:S.shake,cx=cam.x+rnd(-sk,sk)*.7,cy=cam.y+rnd(-sk,sk)*.7,ew=W/z,eh=H/z;
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(z,0,0,z,W/2-cx*z,H/2-cy*z);g.lineCap=g.lineJoin='round';
  /* what the mower has cut */
  if(mown.length)for(const[w,q]of[[46,'rgba(12,10,20,.30)'],[40,'rgba(178,240,96,.50)']]){g.lineWidth=w;g.strokeStyle=q;g.beginPath();for(const m of mown)if(seen(m[0],m[1],60)){g.moveTo(m[0],m[1]);g.lineTo(m[2],m[3])}g.stroke()}
  /* rubber */
  g.lineWidth=7;for(let b=0;b<3;b++){g.strokeStyle=`rgba(8,6,16,${[.16,.32,.5][b]})`;g.beginPath();for(const m of marks){const a=S.t-m[4],q=a<3?2:a<6?1:0;if(q===b&&a<9&&seen(m[0],m[1],40)){g.moveTo(m[0],m[1]);g.lineTo(m[2],m[3])}}g.stroke()}
  /* crops: swedes that open their eyes */
  for(const v of cells.values())for(const p of v.pl)if(!p.pop&&seen(p.x,p.y,30)){const o=S.melt>p.o,s=SP.crop[S.world][o?1:0];g.drawImage(s,p.x-s.ww/2,p.y-s.wh/2,s.ww,s.wh);if(o){const bl=Math.sin(S.vt*.9+p.ph*7)>.97;if(bl){g.fillStyle='#e58fa6';g.beginPath();g.arc(p.x,p.y+4.6,8,0,TAU);g.fill();stroke(p.x-7,p.y+5,p.x+7,p.y+5,2.4,INK)}else{const a=Math.atan2(car.y-p.y,car.x-p.x),px=p.x+Math.cos(a)*3,py=p.y+4.4+Math.sin(a)*3;g.fillStyle='#2f8fd0';g.beginPath();g.arc(px,py,4.4,0,TAU);g.fill();g.fillStyle=INK;g.beginPath();g.arc(px,py,2.3,0,TAU);g.fill()}}}
  for(const f of fires)if(seen(f.x,f.y,30)){const k=Math.min(1,f.l*2.2);if(f.hc)halo(f.hc,f.x,f.y-8,30*(f.z||1),.5*k);put(g,SP.flame[(S.vt*9+f.ph|0)%3],f.x,f.y-6*k,0,(.5+.45*k)*(Math.sin(f.ph)>0?1:-1)*(f.big?1.3:1)*(f.z||1),(.4+.6*k)*(f.big?1.3:1)*(f.z||1))}
  if(boss&&S.phase==='boss'){for(const[w,c]of[[20,INK],[12,'#ffc93a']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(boss.x,boss.y,boss.r+14,0,TAU);g.stroke()}g.lineWidth=12;g.strokeStyle='#ff4a2a';g.setLineDash([62,62]);g.lineDashOffset=-S.vt*50;g.beginPath();g.arc(boss.x,boss.y,boss.r+14,0,TAU);g.stroke();g.setLineDash([])}
  drawGround();drawThumbs();drawMoveUnder();
  for(const p of shrooms)if(!p.got&&seen(p.x,p.y,50)){shade(p.x,p.y+24,24,8);const w=Math.sin(S.vt*3+p.x)*.05;put(g,SP.shroom,p.x,p.y-4,w,1+w,1-w)}
  for(const p of pies)if(seen(p.x,p.y,40)){shade(p.x,p.y+20,22,7);put(g,SP.pie,p.x,p.y-6+Math.sin(S.vt*4+p.x)*3)}
  for(const q of coins)if(seen(q.x,q.y,20)){const w=Math.cos(S.vt*5+q.t);put(g,SP.coin,q.x,q.y+Math.sin(q.t*4)*2,0,Math.abs(w)<.2?.2:w,1)}
  for(const b of bombs)if(seen(b.x,b.y,40)){const k=b.k*(1+Math.sin(b.t*9)*.06)*Math.min(1,b.t*5+.2);shade(b.x,b.y+13*b.k,15*b.k,5*b.k);if(b.hc)halo(flick(b.hc),b.x,b.y,36*b.k,.75);put(g,b.toad?SP.crop[1][b.t>1?1:0]:dye(SP.bomb,b.hc),b.x,b.y-4,Math.sin(b.t*7)*.1,b.toad?k*1.35:k)}
  for(const q of goos)if(seen(q.x,q.y,20))put(g,SP.goo,q.x,q.y+Math.sin(q.t*5)*2);
  warnings();
  const L=[];for(const s of sheep)if(seen(s.x,s.y,50))L.push([s.y,0,s]);for(const e of foes)if(seen(e.x,e.y,90))L.push([e.y,1,e]);L.sort((a,b)=>a[0]-b[0]);
  for(const[,k,o]of L)if(k)drawFoe(o);else{const h=o.fly>0?Math.sin(Math.min(1,o.fly/.9)*Math.PI)*30:S.melt>.7?8+Math.sin(S.vt*2+o.t)*5:0;shade(o.x,o.y+16,22,7);put(g,SP.sheep[(o.t*(hyp(o.vx,o.vy)>40?10:1.5)|0)%2],o.x,o.y-h,o.rot,o.f,1)}
  if(boss&&S.mode!=='title'){if(boss.draw)boss.draw();else if(boss.kind==='dragon')drawDragon();else{if(!boss.ang.dead)drawAngel(boss.ang);if(!boss.dem.dead)drawDemon(boss.dem)}}
  if(S.twin){const q=S.twin;g.save();g.translate(q.x+5,q.y+9);g.rotate(q.a);g.fillStyle='rgba(6,4,16,.45)';g.beginPath();g.ellipse(0,0,geo.w*.52,geo.l*.57,0,0,TAU);g.fill();g.restore();put(g,carPic,q.x,q.y,q.a,spec.size);text('Clone',q.x,q.y-46,20,'#c8ff6a')}
  for(const q of ghosts){const a=clamp(q.l*1.4,0,1)*(.72+.14*Math.sin(S.vt*6+q.s));g.globalAlpha=a;put(g,SP.ghost[(q.t*9|0)%4],q.x,q.y-8+Math.sin(q.t*4)*4,q.f*clamp(q.vy/400,-.4,.4),q.f*.92,.92);g.globalAlpha=1}
  drawCar();drawSeat();
  for(const m of mates){shade(m.x,m.y+24,18,6);if(m.k){if(m.k>1)g.globalAlpha=.8;put(g,m.k>1?SP.gcat:SP.cat[1],m.x,m.y-8-Math.abs(Math.sin(m.t*11))*(m.k>1?0:8),clamp(m.vx/900,-.3,.3),-.95*m.f,.95);g.globalAlpha=1}else{const q=wide('pigeon');put(g,dyed('pigeon',SP.pigeon[(m.t*13|0)%4]),m.x,m.y-8,0,.92*m.f*q,.92*q)}}
  if(arch){const m=arch;shade(m.x,m.y+44,46-m.z*.16,15-m.z*.05);const y=m.y-14-m.z,j=m.jump>0&&m.jump<.25;put(g,SP.arch[(m.t*(j?2:9)|0)%4],m.x,y,j?m.f*.5:0,m.f,1);put(g,SP.halo,m.x+m.f*36,y-62+Math.sin(S.vt*3)*2,0,.95)}
  for(const s of shots){const sz=s.z||1,hc=s.hc&&flick(s.hc);if(hc)halo(hc,s.x,s.y,Math.max(22,s.r*2.6),.8);if(s.k==='s'){put(g,dye(SP.saw,s.hc),s.x,s.y,S.vt*30,s.r/18);continue}if(s.k==='n'){put(g,s.sp==='spade'?SP.spade:dye(SP.jandal,s.hc),s.x,s.y,S.vt*24,1.05*sz);continue}if(s.k==='j'){g.save();g.translate(s.x,s.y);g.rotate(s.w+S.vt*14);g.scale(sz,sz);g.fillStyle=INK;g.fillRect(-9,-8,18,16);g.fillStyle=['#8790a5','#b8743a','#e8382f'][s.w*3|0?(s.w*3|0)%3:0];g.fillRect(-6,-5,12,10);g.restore();continue}if(s.k==='t'){g.fillStyle=INK;g.beginPath();g.arc(s.x,s.y,8.4*sz,0,TAU);g.fill();g.fillStyle=hc||'#7fd0ff';g.beginPath();g.arc(s.x,s.y,5.6*sz,0,TAU);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(s.x-1.6*sz,s.y-1.8*sz,1.8*sz,0,TAU);g.fill()}else{const c=Math.cos(s.a),d=Math.sin(s.a);if(hc)stroke(s.x-c*46*sz,s.y-d*46*sz,s.x,s.y,5*sz,hc);stroke(s.x-c*10*sz,s.y-d*10*sz,s.x+c*5*sz,s.y+d*5*sz,9*sz,INK);stroke(s.x-c*9*sz,s.y-d*9*sz,s.x+c*4*sz,s.y+d*4*sz,5*sz,s.c||(hc?'#fff':'#ffe14a'))}}
  drawHexes();
  for(const b of beams)drawBeam(b);for(const b of bolts)zig(b.x0,b.y0,b.x1,b.y1,b.c?6:4,b.c);
  if(lastPie){const p=lastPie,y=p.y-p.z;g.fillStyle='rgba(255,240,160,.30)';g.beginPath();g.moveTo(p.x-34,p.y-1500);g.lineTo(p.x+34,p.y-1500);g.lineTo(p.x+92,p.y+18);g.lineTo(p.x-92,p.y+18);g.fill();shade(p.x,p.y+40,62,18);put(g,SP.bigPie[p.t%5>4.6?1:0],p.x,y-10+Math.sin(S.vt*3)*4)}
  drawPaws();drawFalling();drawMoveOver();drawLeap();
  for(const p of parts){const k=p.l/p.m;if(p.k==='streak'){for(const[w,c]of[[13*k+4,INK],[13*k,p.c],[5*k,'#fff']])stroke(p.x,p.y,lerp(p.x,p.x1,Math.min(1,(1-k)*3)),lerp(p.y,p.y1,Math.min(1,(1-k)*3)),w,c);continue}if(p.k==='spr'){const z=p.z*Math.min(1,(1-k)*7+.35);g.globalAlpha=Math.min(1,k*3);put(g,p.s,p.x,p.y-(p.dive?k*60:0),p.rot,z*(p.fx||1),z*(p.snap?(k>.55?1.25:.62):1));g.globalAlpha=1;continue}if(p.k==='puff'){const r=p.r*Math.min(1,k*1.7)*(1.25-k*.35);if(r<1)continue;g.beginPath();g.arc(p.x,p.y,r,0,TAU);g.fillStyle=p.c;g.fill();g.lineWidth=2.6;g.strokeStyle=INK;g.stroke()}
    else if(p.k==='spark')stroke(p.x,p.y,p.x-p.vx*.045,p.y-p.vy*.045,4*k+1,p.c);
    else if(p.k==='flake'){g.globalAlpha=k;flake(p.x,p.y,p.r,p.l*2,p.c);g.globalAlpha=1}
    else if(p.k==='ring'){g.lineWidth=9*k+1;g.strokeStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r*(1.25-k),0,TAU);g.stroke()}
    else{g.beginPath();g.arc(p.x,p.y,p.r*Math.min(1,k*2),0,TAU);g.fillStyle=p.c;g.fill();g.lineWidth=2.2;g.strokeStyle=INK;g.stroke()}}
  drawNums();
  for(const p of pops){const k=1-p.l/.95;text(p.t,p.x,p.y,p.s*(k<.12?.6+k*4.2:1.1-(k-.12)*.12),p.c,p.r)}
  if(S.mode==='play'){for(const e of foes)if(e.k==='llama')arrow(e.x,e.y,'#fff1d0');else if(e.k==='gold')arrow(e.x,e.y,'#ffc93a');else if(e.mini)arrow(e.x,e.y,'#ff5ad8');else if(e.k==='mimic'&&e.hide)arrow(e.x,e.y,'#ff6a5a');if(boss&&S.phase==='boss'){if(boss.eye){const q=boss.eye();if(!q.dead)arrow(q.x,q.y,'#ff5a9a');if(boss.cones)for(const c of boss.cones)arrow(c.x,c.y,'#fffaf0')}else if(boss.kind==='dragon')arrow(boss.head.x,boss.head.y,'#b06bff');else{if(!boss.ang.dead)arrow(boss.ang.x,boss.ang.y,'#ffd84a');if(!boss.dem.dead)arrow(boss.dem.x,boss.dem.y,'#ff4a2a')}}
    for(const q of items)arrow(q.x,q.y,q.k==='oven'?(S.vt*4%2<1?'#fff':'#ffd84a'):q.k==='gbin'?'#ffd84a':'#ff6a5a');for(const w of wrecks)if(!w.past)arrow(w.x,w.y,'#c8ff6a');for(const q of thumbs)if(!(q.fly>0))arrow(q.x,q.y,RIDERS[q.id].c);const c0=cones.find(q=>!q.down);if(c0&&!c0.g.got)arrow(c0.x,c0.y,'#ff8a2a');if(has('nav'))for(const p of shrooms)if(!p.got&&hyp(p.x-car.x,p.y-car.y)<1900)arrow(p.x,p.y,'#ff9ac0');if(lastPie)arrow(lastPie.x,lastPie.y,'#ffc93a');if(boss)for(const p of pies.filter(p=>hyp(p.x-boss.x,p.y-boss.y)<boss.r).sort((a,b)=>hyp(a.x-car.x,a.y-car.y)-hyp(b.x-car.x,b.y-car.y)).slice(0,2))arrow(p.x,p.y,'#f0a83a')}
  const wv=new Float32Array(12);waves.forEach((w,i)=>wv.set([w.x,w.y,w.r,w.w],i*4));
  const wa=[[.6,.62],[.84,.3],[.93,.12],[.66,.4],[.74,.4]][S.world],amb=S.mode==='title'?.96:S.phase==='road'||S.phase==='beam'?.54:clamp(wa[0]+S.melt*wa[1]+(boss?.2:0),0,1),bk=S.phase==='beam'?clamp(S.bt*1.2,0,1):0,sp=boss&&boss.kind==='duel'?(S.phase==='boss'?clamp(boss.t*.8,0,1):0):0;
  const bp=boss&&boss.kind==='duel'?[boss.ang.dead?boss.dem.x-9000:boss.ang.x,boss.ang.y,boss.dem.dead?boss.ang.x-9000:boss.dem.x,boss.dem.y]:[0,0,1,1];
  present({cx,cy,ew,eh,t:S.vt,melt:S.melt*(calm?.55:1),world:S.world,amb,split:sp,car:[car.x,car.y,Math.cos(car.a),Math.sin(car.a)],beam:[car.x,car.y,lerp(30,150,clamp(S.bt/1.6,0,1)),bk],bosses:bp,flash:S.flash,wave:wv})}
