/* ---------- The other cars, drawn from above at 3 pixels per unit, nose to the right ---------- */
const tyre=(x,cx,cy,w,h)=>{const p=shp(x,`M${cx-w/2+4} ${cy-h/2} H${cx+w/2-4} Q${cx+w/2} ${cy-h/2} ${cx+w/2} ${cy-h/2+4} V${cy+h/2-4} Q${cx+w/2} ${cy+h/2} ${cx+w/2-4} ${cy+h/2} H${cx-w/2+4} Q${cx-w/2} ${cy+h/2} ${cx-w/2} ${cy+h/2-4} V${cy-h/2+4} Q${cx-w/2} ${cy-h/2} ${cx-w/2+4} ${cy-h/2} Z`,'#25222e',4);inside(x,p,()=>{for(let i=0;i<w;i+=7)line(x,[cx-w/2+i,cy-h/2,cx-w/2+i,cy+h/2],2,'#55516a')})};
const both=(f,mid)=>{f(1);f(-1)};
/* mirror a half-drawing about the car's centre line */
const mirror=(x,mid,f)=>{f(x);x.save();x.translate(0,mid*2);x.scale(1,-1);f(x);x.restore()};

function drawHearse(x){const M=65;
  mirror(x,M,x=>{tyre(x,86,7,54,16);tyre(x,300,9,50,15)});
  /* tail fins */
  mirror(x,M,x=>{const f=shp(x,'M58 18 L4 4 Q-3 4 0 10 L20 30 Z','#2a2340',4);inside(x,f,()=>{x.fillStyle='#7a5fd0';x.fill(new Path2D('M58 16 L2 2 L10 12 L58 24 Z'))});shp(x,oval(7,9,5,4),'#ff4a3a',3)});
  const b=shp(x,'M18 22 Q40 9 80 11 L300 11 Q350 12 372 32 Q381 46 381 65 Q381 84 372 98 Q350 118 300 119 L80 119 Q40 121 18 108 Q9 88 9 65 Q9 42 18 22 Z','#1a1626',5);
  inside(x,b,()=>{mirror(x,M,x=>{x.fillStyle='#3b3160';x.fill(new Path2D('M30 14 L300 12 Q350 13 370 34 L360 36 Q340 20 298 19 L40 21 Z'));x.fillStyle='#9b86ea';x.fill(new Path2D('M90 14 L230 13 L226 16 L94 17 Z M276 14 Q330 14 350 25 L344 27 Q322 18 276 17 Z'))})});
  /* long bonnet */
  const h=shp(x,'M268 30 Q330 28 362 44 Q370 65 362 86 Q330 102 268 100 Z','#231d35',3.6);inside(x,h,()=>{x.fillStyle='#46396f';x.fill(new Path2D('M268 58 L372 61 L372 69 L268 72 Z'));x.fillStyle='#120f1c';x.fill(new Path2D('M268 88 Q330 92 366 80 L366 104 L268 104 Z'))});
  hatch(x,h,280,88,9,9,-.6,5,-7,2,'#0c0a14');line(x,[276,65,358,65],3);
  /* winged skull on the nose */
  mirror(x,M,x=>shp(x,'M366 60 Q352 44 336 42 Q346 50 344 56 Q354 58 362 66 Z',CHROME,3));shp(x,'M358 56 Q374 54 377 65 Q374 76 358 74 Q352 70 352 65 Q352 60 358 56 Z','#fff6e2',3.2);for(const y of[60.5,69.5]){x.fillStyle=INK;x.beginPath();x.arc(364,y,2.9,0,7);x.fill()}
  mirror(x,M,x=>{shp(x,oval(371,40,5,7,.35),'#ffe88a',3.4)});
  /* glass */
  const w=shp(x,'M234 27 Q258 27 266 34 Q272 65 266 96 Q258 103 234 103 Q242 65 234 27 Z','#33506b',4);inside(x,w,()=>{x.fillStyle='#7fb0cf';x.fill(new Path2D('M246 24 L256 24 L250 62 L242 62 Z M258 24 L262 24 L257 58 L253 58 Z'))});
  const rg=shp(x,'M22 40 Q30 36 36 38 L36 92 Q30 94 22 90 Q18 65 22 40 Z','#33506b',3.6);
  /* roof, rails, landau bars */
  const r=shp(x,'M36 25 L236 24 Q245 65 236 106 L36 105 Q29 65 36 25 Z','#282140',4.4);inside(x,r,()=>{x.fillStyle='#3a3060';x.fill(new Path2D('M30 22 H242 V36 H30 Z'));x.fillStyle='#1a1529';x.fill(new Path2D('M30 94 H242 V110 H30 Z'))});hatch(x,r,44,97,21,9.3,0,-5,8,1.8,'#0c0a14');
  mirror(x,M,x=>{x.lineWidth=7;x.strokeStyle=INK;const p=new Path2D('M42 21 Q54 13 66 19 Q78 25 90 17');x.stroke(p);x.lineWidth=3.2;x.strokeStyle='#ffc93a';x.stroke(p);line(x,[46,37,226,36],7);line(x,[46,37,226,36],3.4,CHROME)});
  for(const a of[62,136,212]){line(x,[a,34,a,96],8);line(x,[a,34,a,96],3.8,CHROME)}
  /* the passenger */
  const c=shp(x,'M52 55 L168 41 L208 53 L208 77 L168 89 L52 75 Z','#8a4c22',4.6);inside(x,c,()=>{x.fillStyle='#5d2f12';x.fill(new Path2D('M46 70 L168 84 L212 72 L212 96 L46 90 Z'))});
  const l=shp(x,'M59 58 L167 47 L200 57 L200 73 L167 83 L59 72 Z','#c07c3f',3.2);inside(x,l,()=>{x.fillStyle='#e0a868';x.fill(new Path2D('M59 56 L167 46 L200 56 L200 60 L166 53 L59 62 Z'))});for(let i=0;i<4;i++)line(x,[72+i*26,68+i*1.4,90+i*26,69+i*1.6],1.8,'#8a4c22');
  line(x,[96,65,186,65],9);line(x,[158,53,158,77],9);line(x,[96,65,186,65],4.6,'#ffd84a');line(x,[158,53,158,77],4.6,'#ffd84a');
  const F=['#f0648f','#fff6e2','#ffd84a','#f0648f','#a565ea','#fff6e2','#ff7a5a','#ffd84a'];for(let i=0;i<8;i++){const a=i/8*Math.PI*2;shp(x,oval(76+Math.cos(a)*13,65+Math.sin(a)*13,7,7),F[i],2.8)}shp(x,oval(76,65,7,7),'#4f9a3a',2.8)}

function drawVan(x){const M=75;
  mirror(x,M,x=>{tyre(x,62,8,44,16);tyre(x,238,8,42,16)});
  /* serving hatch awning */
  const aw=shp(x,'M66 20 L172 20 L182 -6 L56 -6 Z','#fff6e2',4);inside(x,aw,()=>{x.fillStyle='#ff4f6d';for(let i=0;i<5;i++)x.fill(new Path2D(`M${70+i*22} 22 L${81+i*22} 22 L${82.5+i*25-3} -8 L${69.5+i*25-3} -8 Z`))});
  const b=shp(x,'M20 13 L246 13 Q276 14 290 36 Q297 56 297 75 Q297 94 290 114 Q276 136 246 137 L20 137 Q8 136 7 122 L7 28 Q8 14 20 13 Z','#fff1d0',5);
  inside(x,b,()=>{x.fillStyle='#e0c99a';x.fill(new Path2D('M0 122 H262 Q290 116 298 96 V150 H0 Z'));x.fillStyle='#f0648f';x.fill(new Path2D('M0 19 H250 Q272 20 284 38 L276 42 Q266 28 246 27 H0 Z M0 131 H250 Q272 130 284 112 L276 108 Q266 122 246 123 H0 Z'))});
  mirror(x,M,x=>{shp(x,oval(287,40,6,8,.4),'#ffe88a',3.6)});shp(x,'M290 58 H300 V92 H290 Z',CHROME,3.6);
  const w=shp(x,'M236 28 Q262 30 270 42 Q277 75 270 108 Q262 120 236 122 Q246 75 236 28 Z','#3c6f8c',4.4);inside(x,w,()=>{x.fillStyle='#9fd4ea';x.fill(new Path2D('M246 24 L258 26 L254 72 L246 72 Z M261 26 L265 28 L261 66 L258 66 Z'))});
  /* striped roof */
  const r=shp(x,'M20 29 L234 29 Q243 75 234 121 L20 121 Q15 75 20 29 Z','#fff6e2',4.4);inside(x,r,()=>{x.fillStyle='#f78fb1';for(let i=0;i<6;i++)x.fillRect(16+i*40,20,20,112);x.fillStyle='rgba(160,60,100,.25)';x.fillRect(10,108,240,20)});hatch(x,r,30,111,20,10,0,-5,8,1.8,'#b8577d');
  /* jingle horns */
  mirror(x,M,x=>{const h=shp(x,'M196 40 L212 36 L228 29 Q234 41 228 53 L212 46 L196 44 Z','#ffc93a',3.6);shp(x,oval(229,41,4,11),'#7a4a08',3)});
  /* a very large ice cream */
  const c=shp(x,'M22 75 L124 40 Q132 75 124 110 Z','#e2a14b',4.8);inside(x,c,()=>{for(let i=0;i<13;i++){line(x,[14+i*12,28,66+i*12,128],2.6,'#a8632a');line(x,[14+i*12,122,66+i*12,22],2.6,'#a8632a')}});x.lineWidth=4.8;x.strokeStyle=INK;x.stroke(c);
  const s0=shp(x,fluff(130,75,20,40,11,1.12),'#fff6e2',4.6);const s1=shp(x,fluff(155,75,24,33,11,1.14,.2),'#f7a1c0',4.6);hatch(x,s1,140,98,5,7,-1.2,4,-9,2.2,'#c65a86');const s2=shp(x,fluff(180,75,20,24,9,1.15,.1),'#fffaf0',4.4);hatch(x,s2,172,92,4,7,-1.5,3,-8,2.2,'#d8c9a8');
  shp(x,'M158 48 L188 32 L193 41 L164 58 Z','#6b3a1c',3.8);line(x,[166,51,186,40],2,'#a8683c');
  shp(x,oval(195,76,10,10),'#e3262f',4);shp(x,oval(192,72,3,2.4),'#ff9a9a',0);x.lineWidth=3;x.strokeStyle='#3f7a2a';x.stroke(new Path2D('M202 71 Q212 66 214 58'));
  for(const[a,b2,c2]of[[146,60,'#7fd0ff'],[154,88,'#ffd84a'],[166,66,'#a8e81e'],[160,76,'#ff4f6d'],[178,64,'#7fd0ff'],[177,84,'#f0648f']])line(x,[a,b2,a+5,b2+3],3.4,c2)}

function drawRideOn(x){const M=63;
  /* cutting deck and what is under it */
  mirror(x,M,x=>{const d=shp(x,oval(100,24,24,22),'#383c4e',4.4);x.save();x.translate(100,24);x.rotate(.5);shp(x,'M-21 -4 L21 -4 L17 4 L-17 4 Z',CHROME,2.8);x.restore();shp(x,oval(100,24,5,5),DGREY,2.6)});
  const dk=shp(x,'M66 12 H132 Q142 12 142 22 V104 Q142 114 132 114 H66 Q56 114 56 104 V22 Q56 12 66 12 Z','#565d74',4.4);
  mirror(x,M,x=>{const z=shp(x,'M64 14 H134 V24 H64 Z','#ffc93a',3);inside(x,z,()=>{for(let i=0;i<7;i++)shp(x,`M${60+i*13} 27 L${70+i*13} 11 L${76+i*13} 11 L${66+i*13} 27 Z`,INK,0)});tyre(x,32,16,46,25);tyre(x,162,28,27,15)});
  line(x,[162,30,162,96],7);line(x,[162,30,162,96],3,DCHROME);
  /* body */
  const r=shp(x,'M16 34 Q11 63 16 92 L78 90 L78 36 Z','#d8302e',4.6);inside(x,r,()=>{x.fillStyle='#8f1526';x.fill(new Path2D('M8 80 L80 78 L80 96 L8 96 Z'));x.fillStyle='#ff7a6a';x.fill(new Path2D('M18 38 L74 39 L74 43 L18 43 Z'))});
  const h=shp(x,'M104 38 L172 41 Q190 45 190 63 Q190 81 172 85 L104 88 Q98 63 104 38 Z','#e8382f',4.8);inside(x,h,()=>{x.fillStyle='#96172a';x.fill(new Path2D('M98 76 L176 76 Q190 72 192 62 L196 92 L98 94 Z'));x.fillStyle='#ff8a78';x.fill(new Path2D('M106 42 L170 45 Q180 47 183 54 L176 52 Q170 49 106 48 Z'))});hatch(x,h,112,86,7,9,-.6,5,-7,2);
  for(let i=0;i<4;i++)line(x,[176+i*3.4,52+i*1.5,176+i*3.4,74-i*1.5],1.8);mirror(x,M,x=>shp(x,oval(184,50,4.4,6,.4),'#ffe88a',3.2));
  /* somebody has fitted a blower */
  const bl=shp(x,'M116 47 H162 V79 H116 Z',CHROME,4);inside(x,bl,()=>{x.fillStyle=DCHROME;x.fillRect(112,69,54,14);for(let i=0;i<6;i++)line(x,[121+i*7.4,47,121+i*7.4,79],2)});for(const y of[56,70]){shp(x,oval(140,y,10,6),'#231f2c',3.2);shp(x,oval(140,y,6.4,3.6),'#ff3b30',2);line(x,[134,y,146,y],2)}
  mirror(x,M,x=>{x.lineCap='round';line(x,[122,43,112,33,98,31],7);line(x,[122,43,112,33,98,31],3.4,CHROME)});
  /* you */
  shp(x,'M20 40 Q14 63 20 86 L48 84 L48 42 Z',STEEL,4);
  x.lineWidth=8.5;x.strokeStyle=INK;x.stroke(oval(93,63,8,15));x.lineWidth=3.8;x.strokeStyle='#77728c';x.stroke(oval(93,63,8,15));
  mirror(x,M,x=>{limb(x,[52,42,70,40,90,51],10,'#ff8a1f');shp(x,oval(91,52,6,6),SKIN,3)});
  const t=shp(x,'M40 38 Q64 34 66 50 L66 76 Q64 92 40 88 Q32 63 40 38 Z','#ff8a1f',4.4);inside(x,t,()=>{x.fillStyle='#e8f0d0';x.fillRect(46,30,6,70);x.fillStyle='#c25f0c';x.fill(new Path2D('M30 80 Q50 88 70 78 L70 96 L30 96 Z'))});
  const m=shp(x,'M60 49 Q44 47 30 54 Q24 63 30 72 Q44 79 60 77 Z','#6b3f1f',4);hatch(x,m,34,57,4,1,4,14,1,2,'#3c200e');shp(x,oval(60,63,14,14.5),'#7a4a26',4.2);mirror(x,M,x=>shp(x,oval(62,49.5,4,3.4),SKIN,2.6));shp(x,'M66 52 Q80 54 80 63 Q80 72 66 74 Q72 63 66 52 Z','#1f1c28',3.4);shp(x,oval(61,63,10.5,11),'#2b2738',3);line(x,[56,56,60,54],2.4,'#6d6885')}

/* finished picture of a car: tinted for this clone, with a sticker border */
const TINT={ss:(r,g,b)=>g>r*1.25+.03&&b>r*1.25+.03,mower:(r,g,b)=>r>g*1.9&&r>b*1.7,van:(r,g,b)=>r>g*1.35&&b>g*1.02,hearse:(r,g,b)=>b>r*1.12&&b>g*1.18,racer:(r,g,b)=>b>r*1.15&&r>g*1.35};
const carPics={};
/* paint jobs: only the painted panels change. u, v are in car units */
const nz=(u,v,q=0)=>{const i=Math.floor(u),j=Math.floor(v),f=u-i,h=v-j,s=t=>t*t*(3-2*t),n=(a,b)=>{const z=Math.sin(a*127.1+b*311.7+q*74.7)*43758.5453;return z-Math.floor(z)};return lerp(lerp(n(i,j),n(i+1,j),s(f)),lerp(n(i,j+1),n(i+1,j+1),s(f)),s(h))};
const COAT={cow:(u,v)=>nz(u*.085,v*.085,3)>.54?[34,28,40]:[255,250,238],tiger:(u,v)=>Math.sin(u*.34+Math.sin(v*.22)*2.1+nz(u*.1,v*.1,5)*2.5)>.42?[38,24,24]:[255,150,30],
  flame:(u,v,w,h)=>{const e=u/w+.13*Math.sin(v*.62)+.07*Math.sin(v*1.35+1);return e>.93?[255,238,120]:e>.72?[255,190,40]:e>.5?[255,96,30]:e>.44?[210,30,30]:[40,34,58]},
  tartan:(u,v)=>{const a=((u%22)+22)%22,b=((v%22)+22)%22,l=a<2||b<2,x=a<11,y=b<11;return l?[255,226,90]:x&&y?[170,20,36]:x||y?[110,16,40]:[24,84,52]},
  melon:(u,v,w,h)=>{const d=Math.abs(v-h/2)/(h/2);return d>.8?[40,130,60]:d>.68?[190,240,150]:nz(u*.42,v*.42,9)>.82?[40,20,34]:[255,86,104]},
  galaxy:(u,v)=>{const n=nz(u*.05,v*.07,2),m=nz(u*.09+7,v*.09,4);if(nz(u*1.1,v*1.1,8)>.93)return[255,255,255];return[40+150*n*m*1.6,24+60*m,110+140*n]},gold:(u,v)=>{const q=.5+.5*Math.sin((u+v*1.6)*.12);return[255,186+50*q,40+110*q]}};
const rigOf=k=>save.rig[k]||(save.rig[k]={g:0,b:0,w:0});
function carArt(k,shift,coat,r=rigOf(k)){const id=[k,shift,coat||'',r.g,r.b,r.w].join();if(carPics[id])return carPics[id];if(Object.keys(carPics).length>26)for(const q in carPics)if(carPics[q]!==carPic)delete carPics[q];const G=CARS[k].geo,s=3,p=32,w=G.w,h=G.l,c=mk((w+p*2)*s,(h+p*2)*s),x=c.getContext('2d');x.lineJoin=x.lineCap='round';
  if(k==='ss'){x.imageSmoothingQuality='high';x.drawImage(carImg,p*s,p*s,w*s,h*s)}else{x.translate(p*s,p*s);({mower:drawRideOn,van:drawVan,hearse:drawHearse,racer:drawRacer})[k](x);x.setTransform(1,0,0,1,0,0)}
  if(coat&&COAT[coat]){const d=x.getImageData(0,0,c.width,c.height),a=d.data,T=TINT[k],P=COAT[coat];for(let i=0;i<a.length;i+=4){if(a[i+3]<8)continue;const r=a[i]/255,q=a[i+1]/255,b=a[i+2]/255;if(!T(r,q,b))continue;const n=i/4,u=(n%c.width)/s-p,v=Math.floor(n/c.width)/s-p,mx=Math.max(r,q,b),l=Math.min(1.25,mx*1.28+.12),z=P(u,v,w,h);a[i]=Math.min(255,z[0]*l);a[i+1]=Math.min(255,z[1]*l);a[i+2]=Math.min(255,z[2]*l)}x.putImageData(d,0,0)}
  else if(shift){const d=x.getImageData(0,0,c.width,c.height),a=d.data,sh=shift*41/360,T=TINT[k];for(let i=0;i<a.length;i+=4){const r=a[i]/255,q=a[i+1]/255,b=a[i+2]/255;if(a[i+3]<8||!T(r,q,b))continue;
      const mx=Math.max(r,q,b),mn=Math.min(r,q,b),D=mx-mn;if(D<.02)continue;const l=(mx+mn)/2,sa=Math.min(1,D/(1-Math.abs(2*l-1)+1e-6));let u=mx===r?((q-b)/D+6)%6:mx===q?(b-r)/D+2:(r-q)/D+4;u=(u/6+sh)%1;const f=n=>{const t=(n+u*12)%12;return l-sa*Math.min(l,1-l)*Math.max(-1,Math.min(t-3,9-t,1))};a[i]=f(0)*255;a[i+1]=f(8)*255;a[i+2]=f(4)*255}x.putImageData(d,0,0)}
  const m=mk(c.width,c.height),y=m.getContext('2d'),mid=f=>{y.setTransform(s,0,0,s,m.width/2,m.height/2);y.lineJoin=y.lineCap='round';f();y.setTransform(1,0,0,1,0,0)};mid(()=>rigUnder(y,k,G,r));y.drawImage(c,0,0);mid(()=>rigOver(y,k,G,r));
  const o=sticker(m,2*s);o.ww=w+p*2;o.wh=h+p*2;return carPics[id]=o}

/* ---------- Gear ---------- */
function drawGat(x){shp(x,'M8 8 H34 Q42 22 34 36 H8 Q2 22 8 8 Z',DGREY,4.4);for(let i=0;i<5;i++){const y=8+i*7;line(x,[36,y,84,y],8.4);line(x,[38,y,82,y],4,i%2?CHROME:'#fff')}shp(x,'M56 3 H64 V41 H56 Z','#ffc93a',3.4);shp(x,'M78 3 H86 V41 H78 Z','#ffc93a',3.4);shp(x,oval(20,22,8,8),'#ff4a2a',3.4)}
function drawSaw(x){const p=new Path2D();for(let i=0;i<14;i++){const a=i/14*Math.PI*2,b=a+.30;p[i?'lineTo':'moveTo'](30+Math.cos(a)*20,30+Math.sin(a)*20);p.lineTo(30+Math.cos(b)*28,30+Math.sin(b)*28)}p.closePath();shp(x,p,CHROME,3.4);const c=shp(x,oval(30,30,17,17),'#e9eef5',2.4);inside(x,c,()=>{x.fillStyle=DCHROME;x.fill(new Path2D('M10 34 Q30 44 50 34 V52 H10 Z'))});shp(x,oval(30,30,6.4,6.4),'#ff4a2a',3);line(x,[30,14,34,22],2.4,DCHROME)}
function drawBomb(x){x.lineWidth=7;x.strokeStyle=INK;const f=new Path2D('M34 16 Q34 2 46 4 Q54 6 56 -2');x.stroke(f);x.lineWidth=3;x.strokeStyle='#e8d6a8';x.stroke(f);shp(x,'M56 -12 L60 -5 L68 -6 L62 0 L66 7 L57 4 L51 9 L52 1 L45 -3 L53 -5 Z','#ffd84a',2.8);
  shp(x,'M8 34 L15 54 Q34 62 53 54 L60 34 Z','#ff6a5a',4);for(let i=0;i<7;i++)line(x,[13+i*7,40,16+i*6,55],2,'#a82a2a');shp(x,fluff(34,30,28,14,15,1.12),DGOLD,4);shp(x,oval(34,28,21,10),'#f0a83a',3);line(x,[21,22,31,26],3.6);line(x,[47,22,37,26],3.6);x.fillStyle=INK;for(const a of[27,41]){x.beginPath();x.arc(a,29,2.7,0,7);x.fill()}x.lineWidth=2.8;x.strokeStyle=INK;x.stroke(new Path2D('M29 35 Q34 32 39 35'))}
function drawCloud(x){const c=shp(x,fluff(48,34,36,20,10,1.24,.3),'#4b5170',4.6);inside(x,c,()=>{x.fillStyle='#2f3350';x.fill(new Path2D('M0 40 Q48 56 100 38 V70 H0 Z'));x.fillStyle='#7f88ad';x.fill(new Path2D('M20 20 Q36 8 56 14 Q40 16 26 26 Z'))});line(x,[33,27,44,32],4);line(x,[63,27,52,32],4);for(const a of[40,56]){shp(x,oval(a,36,4.6,4.6),'#e8ff7a',2.6)}}
function drawEyeOrb(x){drawOrb(x);eyeball(x,30,30,13,'#2f8fd0',0,0,3)}
function drawPart(x,k){({
  blower(){shp(x,'M10 34 L54 34 L60 56 L4 56 Z','#8d97aa',4.2);for(let i=0;i<5;i++)line(x,[14+i*9,40,12+i*10,52],2.6);const s=shp(x,'M6 12 Q32 2 58 12 L54 36 L10 36 Z',CHROME,4.4);inside(x,s,()=>{x.fillStyle='#fff';x.fillRect(12,12,40,4)});for(const a of[21,43]){shp(x,oval(a,23,9.4,8),'#231f2c',3.4);shp(x,oval(a,23,6,5),'#ff3b30',2.4);line(x,[a-6,23,a+6,23],2.4)}},
  battery(){shp(x,'M12 6 H22 V16 H12 Z','#ff4a3a',3.6);shp(x,'M42 6 H52 V16 H42 Z','#2f8fff',3.6);const b=shp(x,'M4 16 H60 V56 H4 Z','#34384c',4.6);inside(x,b,()=>{x.fillStyle='#a8e81e';x.fillRect(2,42,62,16)});shp(x,'M34 18 L20 38 H30 L27 53 L44 31 H34 Z','#ffe14a',3.4)},
  cage(){for(const p of['M8 56 V20 Q8 8 20 8 H44 Q56 8 56 20 V56','M8 34 H56','M10 54 L54 14','M54 54 L10 14']){x.lineWidth=11;x.strokeStyle=INK;x.stroke(new Path2D(p));x.lineWidth=5.4;x.strokeStyle=CHROME;x.stroke(new Path2D(p))}},
  nitro(){shp(x,'M26 2 H38 V12 H26 Z',CHROME,3.6);const b=shp(x,'M18 18 Q18 10 32 10 Q46 10 46 18 V54 Q46 62 32 62 Q18 62 18 54 Z','#2f7fff',4.6);inside(x,b,()=>{x.fillStyle='#1b4fb0';x.fillRect(36,6,14,60);x.fillStyle='#bfe0ff';x.fillRect(22,14,4,44)});shp(x,'M18 28 H46 V44 H18 Z','#fff6e2',3);line(x,[25,40,25,32,33,40,33,32],3.2,'#ff4a2a');line(x,[38,33,42,33],2.6,'#ff4a2a')},
  fuel(){shp(x,'M42 4 L56 10 L52 18 L40 12 Z',DGREY,3.6);const b=shp(x,'M8 14 H42 L56 28 V60 H8 Z','#8a45d0',4.6);inside(x,b,()=>{x.fillStyle='#5a2596';x.fillRect(4,48,56,16)});line(x,[16,24,46,54],4.4,'#5a2596');line(x,[46,26,16,54],4.4,'#5a2596');shp(x,'M14 14 V6 H34 V14',null,4.4);shp(x,'M50 40 Q60 50 56 58 Q50 62 46 56 Q44 50 50 40 Z','#a8e81e',3)},
  magnet(){x.lineCap='butt';for(const[w,c]of[[25,INK],[17,'#e8302e']]){x.lineWidth=w;x.strokeStyle=c;x.stroke(new Path2D('M14 '+(w>20?8:12)+' V32 Q14 52 32 52 Q50 52 50 32 V'+(w>20?8:12)))}for(const a of[14,50]){shp(x,`M${a-8.5} 6 H${a+8.5} V20 H${a-8.5} Z`,CHROME,4)}x.lineCap='round';line(x,[24,4,28,10],3,'#7fd0ff');line(x,[40,4,36,10],3,'#7fd0ff')},
  wing(){x.save();x.translate(-6,8);x.scale(.34,.42);drawWing(x,'#ffd24a','#fff3b8','#e79a24');x.restore()},
  lucky(){const b=shp(x,'M4 12 H60 L58 30 Q44 32 40 52 H24 Q20 32 6 30 Z','#ff5a9a',4.6);inside(x,b,()=>{x.fillStyle='#fffaf0';x.fillRect(0,10,64,8);x.fillStyle='#c9307a';x.fill(new Path2D('M34 18 H64 V54 H38 Z'))});for(const[a,c]of[[18,24],[46,24],[32,36]])shp(x,`M${a} ${c+5} Q${a-7} ${c-1} ${a-3} ${c-4} Q${a} ${c-4} ${a} ${c-1} Q${a} ${c-4} ${a+3} ${c-4} Q${a+7} ${c-1} ${a} ${c+5} Z`,'#a8e81e',2.2)}})[k]()}
function drawCoin(x){shp(x,oval(22,22,19,19),'#ffb52b',4);shp(x,oval(22,22,13.5,13.5),'#ffd84a',2.6);eyeball(x,22,22,7,'#a8e81e',0,0,2.4);line(x,[9,16,13,11],2.6,'#fff6cf')}

function buildGear(){
  SP.gat=sprite(92,44,.56,drawGat,1.8);SP.saw=sprite(60,60,.62,drawSaw,1.8);SP.bomb=sprite(68,78,.56,at(0,14,drawBomb),2);SP.cloud=sprite(98,66,.62,drawCloud,2);SP.eyeOrb=sprite(60,60,.7,drawEyeOrb,2);SP.coin=sprite(44,44,.5,drawCoin,1.8);
  SP.arch=[0,1,2,1].map(f=>sprite(160,142,1.02,x=>drawPigeon(x,f),3));
  SP.part={};for(const k in PARTS)SP.part[k]=sprite(64,64,.34,x=>drawPart(x,k),1.6);
  SP.ghost=SP.mower.map(s=>{const c=mk(s.width,s.height),x=c.getContext('2d');x.globalAlpha=.9;x.drawImage(s,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-atop';x.fillStyle='rgba(150,205,255,.62)';x.fillRect(0,0,c.width,c.height);c.ww=s.ww;c.wh=s.wh;return c})}
