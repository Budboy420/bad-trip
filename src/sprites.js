/* ---------- Sprites: everything except the car is drawn here in ink ---------- */
const INK='#0c0a14',CREAM='#fff1d0',RED='#e0312f',DRED='#94142a',PINK='#f0648f',DPINK='#b8356a',TEAL='#11a39c',GOLD='#f5b52b',DGOLD='#b87412',
      GREEN='#a8e81e',GREY='#8790a5',DGREY='#4b5166',SKIN='#eba884',DSKIN='#bd6f50',CHROME='#cfd8e3',DCHROME='#6f7c92',STEEL='#2a2836';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const shp=(x,d,fill,lw=4)=>{const p=typeof d==='string'?new Path2D(d):d;if(fill){x.fillStyle=fill;x.fill(p)}if(lw){x.lineWidth=lw;x.strokeStyle=INK;x.stroke(p)}return p};
const inside=(x,p,f)=>{x.save();x.clip(p);f(x);x.restore()};
const oval=(cx,cy,rx,ry=rx,rot=0)=>{const p=new Path2D();p.ellipse(cx,cy,rx,ry,rot,0,Math.PI*2);return p};
const line=(x,pts,w,c=INK)=>{x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.stroke()};
const hatch=(x,p,x0,y0,n,dx,dy,lx,ly,w=1.6,c=INK)=>inside(x,p,()=>{for(let i=0;i<n;i++)line(x,[x0+dx*i,y0+dy*i,x0+dx*i+lx,y0+dy*i+ly],w,c)});
/* fluffy outline for sheep and llama */
const fluff=(cx,cy,rx,ry,n,b=1.22,rot=0)=>{const p=new Path2D(),a=i=>rot+i/n*Math.PI*2;p.moveTo(cx+Math.cos(a(0))*rx,cy+Math.sin(a(0))*ry);for(let i=0;i<n;i++){const m=a(i+.5),e=a(i+1);p.quadraticCurveTo(cx+Math.cos(m)*rx*b*1.08,cy+Math.sin(m)*ry*b*1.08,cx+Math.cos(e)*rx,cy+Math.sin(e)*ry)}p.closePath();return p};
const eyeball=(x,cx,cy,r,iris='#2f8fd0',lx=0,ly=0,lw=3)=>{const b=shp(x,oval(cx,cy,r),'#fffaf0',lw);inside(x,b,()=>{x.fillStyle='rgba(214,60,70,.28)';x.beginPath();x.arc(cx,cy+r*.55,r,0,7);x.arc(cx,cy-r*.2,r*1.05,0,7,true);x.fill();x.fillStyle=iris;x.beginPath();x.arc(cx+lx,cy+ly,r*.56,0,7);x.fill();x.fillStyle=INK;x.beginPath();x.arc(cx+lx,cy+ly,r*.3,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+lx-r*.2,cy+ly-r*.22,r*.15,0,7);x.fill()})};
/* limb: a fat inked sausage, used for the pigeon's arms */
const limb=(x,pts,w,fill)=>{x.lineCap='round';x.lineJoin='round';line(x,pts,w+7,INK);line(x,pts,w,fill)};

/* sticker border keeps things readable when the ground goes psychedelic */
function sticker(c,r,col=CREAM){const m=mk(c.width,c.height),y=m.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.fillStyle=col;y.fillRect(0,0,m.width,m.height);
  const o=mk(c.width,c.height),x=o.getContext('2d');for(let i=0;i<20;i++)x.drawImage(m,Math.cos(i*Math.PI/10)*r,Math.sin(i*Math.PI/10)*r);x.drawImage(c,0,0);return o}
/* design box w x h, k = world units per design unit; drawn at 2 pixels per world unit */
function sprite(w,h,k,draw,edge=2.2){const s=2*k,p=10,c=mk((w+p*2)*s,(h+p*2)*s),x=c.getContext('2d');x.scale(s,s);x.translate(p,p);x.lineJoin=x.lineCap='round';draw(x);const o=edge?sticker(c,edge*2):c;o.ww=(w+p*2)*k;o.wh=(h+p*2)*k;return o}
const at=(dx,dy,f)=>x=>{x.save();x.translate(dx,dy);f(x);x.restore()};
const put=(g,s,x,y,rot=0,sx=1,sy=sx)=>{g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(sx,sy);g.drawImage(s,-s.ww/2,-s.wh/2,s.ww,s.wh);g.restore()};

/* --- demon on a ride-on mower, side-on from above, facing right --- */
function drawMower(x,f,v=0){const gold=v===1,body=[RED,GOLD,'#5a6178'][v],dark=[DRED,DGOLD,'#363b4e'][v],skin=['#f0453c','#c93a7a','#a565ea'][v],sd=['#a81a2e','#7f1d55','#6a35a8'][v],by=[0,-2,0,1][f];
  x.save();x.translate(0,20);
  shp(x,`M34 ${74+by} C10 ${76+f*2} 2 ${58-f*3} 12 ${40+f*2}`,null,9);line(x,[13,42+f*2,12,40+f*2],1);x.strokeStyle=skin;x.lineWidth=4;x.stroke(new Path2D(`M34 ${74+by} C10 ${76+f*2} 2 ${58-f*3} 12 ${40+f*2}`));
  shp(x,`M12 ${28+f*2} L22 ${42+f*2} L12 ${46+f*2} L3 ${42+f*2} Z`,skin,3.5);
  shp(x,'M22 82 Q14 50 26 46 Q37 45 40 68 L58 72 L56 84 Z',STEEL);
  const deck=shp(x,'M46 94 L104 94 L114 108 L40 108 Z',DGREY);line(x,f%2?[48,110,108,110]:[58,112,98,108],3,CHROME);
  const ch=shp(x,'M18 90 Q18 72 38 74 L68 76 Q72 58 88 56 L116 57 Q134 60 133 82 L130 98 L22 98 Z',body);
  inside(x,ch,()=>{x.fillStyle=dark;x.fill(new Path2D('M10 92 Q70 82 140 90 L140 104 L10 104 Z'));x.fillStyle='rgba(255,255,255,.35)';x.fill(new Path2D('M78 64 Q90 59 118 61 L124 67 Q96 65 76 73 Z'))});
  for(let i=0;i<4;i++)line(x,[104+i*6,74,105+i*6,86],2.4);
  shp(x,oval(130,74,6,7),'#ffe88a',3.5);
  for(const[a,b,r]of[[36,96,20],[112,102,13]]){shp(x,oval(a,b,r),STEEL,4.5);shp(x,oval(a,b,r*.45),gold?'#fff':body,3);for(let i=0;i<8;i++){const t=i*.785+f*.39;line(x,[a+Math.cos(t)*r*.72,b+Math.sin(t)*r*.72,a+Math.cos(t)*r*.92,b+Math.sin(t)*r*.92],2.6,'#5d5a70')}}
  line(x,[94,62,82,46],7);line(x,[94,62,82,46],3,CHROME);shp(x,oval(81,45,5,13,-.55),null,7);x.strokeStyle='#55506a';x.lineWidth=3;x.stroke(oval(81,45,5,13,-.55));
  x.translate(0,by);
  const t=shp(x,'M38 76 Q32 50 48 42 Q64 38 68 56 L66 78 Z',skin);inside(x,t,()=>{x.fillStyle=sd;x.fill(new Path2D('M34 80 Q34 56 46 46 Q42 66 56 80 Z'))});
  limb(x,[54,54,66,62,80,50],8,skin);
  shp(x,'M40 26 L20 16 L36 38 Z',skin);
  shp(x,'M46 12 Q34 0 38 -14 Q46 -2 58 6 Z',CREAM);shp(x,'M72 8 Q84 0 86 -14 Q94 4 80 18 Z',CREAM);
  const h=shp(x,'M38 26 Q36 4 60 4 Q86 4 88 26 Q88 40 76 46 L68 56 L60 48 Q42 46 38 26 Z',skin,4.5);inside(x,h,()=>{x.fillStyle=sd;x.fill(new Path2D('M34 20 Q40 46 62 48 L60 60 L30 50 Z'))});
  for(const[a,b]of[[60,22],[78,22]]){shp(x,oval(a,b,7,6.4),'#ffe14a',3);x.fillStyle=INK;x.fillRect(a+.6,b-5,2.8,10)}
  line(x,[50,11,65,17],4.6);line(x,[87,12,74,17],4.6);
  const o=f%2?5:0,m=shp(x,`M50 33 Q66 40 86 30 Q84 ${44+o} 68 ${45+o} Q54 ${45+o} 50 33 Z`,'#3a0714',3);inside(x,m,()=>{x.fillStyle=CREAM;for(let i=0;i<6;i++){x.beginPath();x.moveTo(51+i*6,31+(i<3?i*1.6:4.8-(i-3)*1.6));x.lineTo(57+i*6,31+(i<3?i*1.6:4.8-(i-3)*1.6));x.lineTo(54+i*6,40);x.fill()}});
  if(gold){shp(x,'M44 5 Q62 -6 84 5 L86 -2 Q62 -14 42 -2 Z',STEEL,3)}
  x.restore()}

/* --- pigeon who lifts --- */
function drawPigeon(x,f){const w=[-1,0,1][f];
  x.save();x.translate(4,18);
  shp(x,'M34 70 L8 56 L10 68 L0 72 L10 80 L4 88 L38 88 Z',DGREY);
  shp(x,w<0?'M74 56 Q62 14 30 -10 Q36 8 26 4 Q32 20 20 18 Q32 42 58 66 Z':w>0?'M74 62 Q50 84 22 104 Q26 90 16 90 Q22 80 14 74 Q36 62 60 54 Z':'M74 58 Q46 40 10 44 Q22 52 14 58 Q24 62 18 70 Q42 74 62 68 Z','#5d657c');
  limb(x,[66,84,50,100,72,108],17,DSKIN);shp(x,oval(76,107,12,11),DSKIN,4);line(x,[80,100,86,104],2.4);line(x,[78,108,87,110],2.4);
  const b=shp(x,'M28 78 Q38 50 74 48 Q106 48 114 70 Q110 98 74 100 Q42 100 28 78 Z',GREY,4.5);inside(x,b,()=>{x.fillStyle='#c4cbd8';x.fill(new Path2D('M40 90 Q70 78 112 84 L110 108 L40 108 Z'));line(x,[46,66,58,60],2);line(x,[52,74,66,67],2)});
  const n=shp(x,'M92 54 Q100 34 118 34 L130 58 Q120 80 98 80 Z','#3b8f7c');inside(x,n,()=>{x.fillStyle='#8a4fa6';x.fill(new Path2D('M90 66 Q110 58 134 60 L130 90 L90 90 Z'))});
  const h=shp(x,oval(118,34,18,17),'#69728b',4.5);shp(x,'M134 30 L152 38 L133 42 Z','#2f2b3a',3.4);shp(x,oval(134,31,4.5,3.6),'#fff',2.6);
  shp(x,oval(121,30,7),'#ff8a1f',3);x.fillStyle=INK;x.beginPath();x.arc(123,30,3,0,7);x.fill();line(x,[110,20,129,26],4.8);
  limb(x,[92,82,112,96,132,78],19,SKIN);line(x,[104,84,112,86],2.2,DSKIN);line(x,[108,100,118,97],2.4,DSKIN);
  const fi=shp(x,oval(138,72,14,13),SKIN,4.5);for(let i=0;i<3;i++)line(x,[143,64+i*6,151,65+i*6],2.6);line(x,[128,70,138,76],2.6);
  shp(x,w<0?'M84 58 Q78 22 50 -2 Q54 14 44 12 Q50 28 38 28 Q50 50 68 68 Z':w>0?'M86 62 Q70 90 42 114 Q44 100 34 100 Q40 88 32 84 Q50 70 68 58 Z':'M86 60 Q60 40 26 50 Q38 56 30 64 Q42 66 36 76 Q58 78 74 70 Z','#a9b2c4');
  x.restore()}

/* --- the llama nobody will explain --- */
function drawLlama(x,f){const c='#f3e6c4',d='#d3bd8f',j=f?2:0;
  for(const[a,b]of[[34,0],[74,1]]){shp(x,`M${a} 104 L${a+2} 136 L${a+14} 136 L${a+14} 104 Z`,d)}
  for(const a of[24,64]){shp(x,`M${a} 104 L${a+1} 140 L${a+14} 140 L${a+14} 104 Z`,c);shp(x,`M${a+1} 134 L${a} 142 L${a+15} 142 L${a+14} 134 Z`,STEEL,3)}
  shp(x,fluff(16,76,10,10,7),c);
  const b=shp(x,fluff(52,88,38,25,13,1.16,.2),c,4.5);hatch(x,b,24,104,8,8,0,5,-7,2,d);hatch(x,b,30,78,5,9,2,6,-5,2,d);
  const n=shp(x,'M66 96 Q58 88 66 80 Q58 72 68 64 Q62 56 72 48 Q68 38 78 32 L102 34 Q106 44 100 52 Q104 62 98 70 Q102 80 96 90 Q90 104 66 96 Z',c,4.5);hatch(x,n,72,60,5,0,8,8,-4,2,d);
  shp(x,'M76 22 Q70 2 78 -8 Q88 0 87 18 Z',c);shp(x,'M92 18 Q92 -2 101 -9 Q108 4 101 20 Z',c);
  const h=shp(x,'M70 34 Q68 14 90 12 Q104 12 108 22 L124 28 Q132 34 126 44 Q118 50 106 47 Q92 54 78 48 Q70 44 70 34 Z',c,4.5);
  shp(x,fluff(86,13,12,7,7),c,3.5);
  shp(x,`M112 ${40+j} Q120 ${43+j} 127 ${40+j}`,null,3);line(x,[122,31,123,33],3);
  shp(x,'M82 22 L118 25 L115 36 Q108 39 103 35 L101 29 L98 35 Q90 38 84 34 Z','#15131d',3);line(x,[87,26,91,31],2.4,'#8fd9ff');line(x,[107,27,110,32],2.4,'#8fd9ff')}

/* --- sheep --- */
function drawSheep(x,f){const l=[[24,3],[34,-3],[56,3],[66,-3]];for(const[a,s]of l)line(x,[a,44,a+(f?s:-s)*1.5,62],8,'#1d1a26');
  const b=shp(x,fluff(44,32,31,19,12,1.2,.3),'#fdf8ec',4);hatch(x,b,24,44,7,8,0,4,-6,2,'#c9c3b6');
  shp(x,'M66 26 Q58 34 62 40 L70 34 Z','#1d1a26',2);const h=shp(x,'M66 20 Q78 10 90 22 Q96 36 88 44 Q76 48 70 38 Z','#262232',4);
  for(const[a,c]of[[77,25],[88,26]]){x.fillStyle='#fff';x.beginPath();x.arc(a,c,4.6,0,7);x.fill();x.fillStyle=INK;x.beginPath();x.arc(a+1,c,2,0,7);x.fill()}
  shp(x,fluff(76,15,9,5,6),'#fdf8ec',3)}

/* --- the pie --- */
function drawPie(x,eye){shp(x,'M8 34 L15 54 Q34 62 53 54 L60 34 Z',CHROME,4);for(let i=0;i<7;i++)line(x,[13+i*7,40,16+i*6,55],2,DCHROME);
  shp(x,fluff(34,30,28,14,15,1.12),DGOLD,4);const t=shp(x,oval(34,28,21,10),'#f0a83a',3);inside(x,t,()=>{x.fillStyle='rgba(255,240,190,.55)';x.beginPath();x.ellipse(28,24,13,4.5,-.15,0,7);x.fill()});
  if(eye)eyeball(x,34,28,9,'#a8e81e',0,1,2.6);else{line(x,[26,27,31,31],2.6);line(x,[34,25,34,31],2.6);line(x,[42,27,37,31],2.6)}
  for(const a of[22,34,46]){x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=3;x.stroke(new Path2D(`M${a} 12 q-5 -6 0 -11 q4 -5 0 -9`))}}

function drawShroom(x){const s=shp(x,'M34 54 Q34 72 26 88 Q46 98 68 88 Q60 72 60 54 Z','#fbe9c2',4.5);hatch(x,s,30,90,5,8,0,4,-9,2,'#cfae77');
  line(x,[41,70,41,74],3.4);line(x,[53,70,53,74],3.4);shp(x,'M42 80 Q47 84 52 80',null,2.8);
  const c=shp(x,'M4 52 Q4 8 47 5 Q90 8 90 52 Q70 64 47 63 Q24 64 4 52 Z','#ee3f86',4.5);
  inside(x,c,()=>{x.fillStyle='#a81f63';x.fill(new Path2D('M0 46 Q46 60 94 46 L94 70 L0 70 Z'));for(const[a,b,r]of[[30,26,9],[58,18,7],[70,38,9],[44,46,6],[14,44,6]]){x.fillStyle='#ffd83d';x.beginPath();x.ellipse(a,b,r,r*.85,0,0,7);x.fill();x.lineWidth=2.6;x.strokeStyle=INK;x.stroke()}})}

/* swedes: a Southland paddock crop. Later on they open their eyes. */
function drawSwede(x,open){for(const[a,b]of[[-13,-20],[0,-26],[13,-20]])shp(x,`M24 26 Q${24+a*1.5+(a?0:7)} ${22+b*.4} ${24+a} ${26+b} Q${24+a*.2-(a?0:7)} ${24+b*.5} 24 26 Z`,'#5fae3c',3);
  if(open){eyeball(x,24,34,15,'#fffaf0',0,0,3.4);return}
  const b=shp(x,'M9 32 Q9 19 24 19 Q39 19 39 32 Q38 45 24 52 Q10 45 9 32 Z','#f0dcae',3.4);inside(x,b,()=>{x.fillStyle='#8c3f86';x.fill(new Path2D('M4 16 H44 V32 Q24 38 4 32 Z'));x.fillStyle='rgba(255,255,255,.3)';x.fillRect(13,22,5,7)})}

/* feathered wing, shoulder at left; bat wing likewise */
function drawWing(x,c,tip,sh){const L=[[196,34],[190,56],[176,74],[158,88],[138,98],[116,104],[94,106],[72,104]];
  for(let i=0;i<L.length;i++){const[a,b]=L[i];shp(x,`M20 40 Q${a*.55} ${b*.35+4} ${a} ${b-6} Q${a+6} ${b+8} ${a-14} ${b+7} Q${a*.5} ${b*.85+8} 20 52 Z`,c,3.6);inside(x,oval(a,b,26,22),()=>{x.fillStyle=tip;x.globalAlpha=.9;x.fill(new Path2D(`M${a-18} ${b-4} Q${a} ${b-8} ${a+4} ${b} Q${a} ${b+7} ${a-14} ${b+5} Z`));x.globalAlpha=1})}
  for(let i=0;i<6;i++){const a=132-i*19,b=30+i*5;shp(x,`M18 34 Q${a*.6} ${b*.4+8} ${a} ${b} Q${a+4} ${b+12} ${a-12} ${b+12} Q${a*.5} ${b+16} 18 50 Z`,sh,3)}
  shp(x,'M6 40 Q10 22 34 22 Q92 6 140 16 Q170 20 190 32 Q140 24 104 32 Q60 38 34 54 Q12 58 6 40 Z',c,4.4)}
function drawBat(x){const m=shp(x,'M10 40 Q40 2 96 6 Q150 6 188 34 Q170 40 166 64 Q146 50 130 80 Q110 58 88 92 Q74 64 46 84 Q44 58 10 40 Z','#7c2f96',4.5);
  inside(x,m,()=>{x.fillStyle='#4f1766';x.fill(new Path2D('M10 44 Q70 50 188 38 L170 100 L30 100 Z'))});
  for(const[a,b]of[[166,62],[130,78],[88,90],[46,82]])line(x,[92,10,a,b],4);line(x,[10,40,40,16,92,8,186,33],7);line(x,[12,38,41,17,92,9,184,32],2.6,'#b98bd0');shp(x,'M92 8 L98 -8 L104 9 Z',CREAM,3)}

/* angel: one golden alloy wheel with eyes all over it */
function drawRim(x,shut){const g=(r0,r1)=>{const p=new Path2D();p.arc(120,120,r1,0,Math.PI*2);p.moveTo(120+r0,120);p.arc(120,120,r0,0,Math.PI*2,true);return p};
  for(let i=0;i<22;i++){const a=i/22*Math.PI*2,r=i%2?122:114;x.save();x.translate(120,120);x.rotate(a);shp(x,`M100 -13 Q${r-4} -8 ${r} ${i%2?6:-5} Q${r-8} 8 100 13 Z`,i%2?'#ff9d2b':'#ffd84a',3);x.restore()}
  for(let i=0;i<6;i++){x.save();x.translate(120,120);x.rotate(i*Math.PI/3);shp(x,'M20 -11 L80 -7 L80 7 L20 11 Z',GOLD,4);x.fillStyle=DGOLD;x.fillRect(24,2,54,5);x.restore()}
  const p=g(76,106);x.fillStyle=GOLD;x.fill(p,'evenodd');x.save();x.clip(p,'evenodd');x.fillStyle=DGOLD;x.beginPath();x.arc(120,132,108,0,7);x.arc(120,118,100,0,7,true);x.fill('evenodd');x.restore();x.lineWidth=4.5;x.strokeStyle=INK;x.stroke(oval(120,120,106));x.stroke(oval(120,120,76));
  shp(x,oval(120,120,25),GOLD,4);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2+.1,ex=120+Math.cos(a)*91,ey=120+Math.sin(a)*91,r=i%2?9.5:7.5;if(shut&&(i%3===0)){shp(x,oval(ex,ey,r),DGOLD,3);line(x,[ex-r+1,ey,ex+r-1,ey],3)}else eyeball(x,ex,ey,r,i%3?'#2f8fd0':'#7a4fd0',Math.cos(i*2.1)*r*.25,Math.sin(i*2.1)*r*.25,3)}}

/* demon boss: head, engine-block chest, piston hands */
function drawDemonHead(x,open){const c='#e8402c',d='#9c1526';
  for(const s of[1,-1]){x.save();x.translate(110,0);x.scale(s,1);const h=shp(x,'M36 62 Q58 40 84 44 Q112 50 108 16 Q104 -2 92 -10 Q124 -6 130 26 Q134 74 92 80 Q66 82 50 92 Z','#2b2434',5);for(let i=0;i<6;i++)inside(x,h,()=>line(x,[58+i*13,34-i*3,64+i*14,92-i*8],3,'#5d516e'));shp(x,'M58 92 L104 74 L66 118 Z',c,4.5);x.restore()}
  const h=shp(x,'M46 92 Q40 40 110 38 Q180 40 174 92 Q174 120 156 138 L140 168 Q110 188 80 168 L64 138 Q46 120 46 92 Z',c,6);
  inside(x,h,()=>{x.fillStyle=d;x.fill(new Path2D('M40 96 Q60 130 78 140 Q92 176 110 178 L110 196 L30 190 Z'));x.fillStyle='rgba(255,190,90,.5)';x.fill(new Path2D('M116 46 Q160 48 166 88 Q150 60 116 58 Z'))});
  hatch(x,h,52,104,6,3,7,12,4,2.4);hatch(x,h,168,104,6,-3,7,-12,4,2.4);
  for(const s of[1,-1]){x.save();x.translate(110,0);x.scale(s,1);shp(x,'M14 100 Q30 80 56 84 Q52 106 30 108 Q18 108 14 100 Z','#ffe94a',4);x.fillStyle='#ff5a1f';x.beginPath();x.arc(32,96,7,0,7);x.fill();x.fillStyle=INK;x.fillRect(29.5,87,5,18);line(x,[6,96,24,82,60,70],8);x.restore()}
  shp(x,'M100 112 L104 122 M120 112 L116 122',null,4);
  const m=shp(x,open?'M62 126 Q110 142 158 126 Q156 172 110 176 Q64 172 62 126 Z':'M62 128 Q110 146 158 128 Q150 160 110 162 Q70 160 62 128 Z','#3a0612',5);
  inside(x,m,()=>{for(let i=0;i<9;i++){const a=62+i*10.8,y=126+Math.sin((i+.5)/9*Math.PI)*8;shp(x,`M${a} ${y-6} L${a+11} ${y-6} L${a+5.5} ${y+13} Z`,i%4===1?'#fff':GOLD,2.6);const yb=open?174:160;shp(x,`M${a+2} ${yb+6} L${a+13} ${yb+6} L${a+7.5} ${yb-13} Z`,i%4===2?'#fff':GOLD,2.6)}});
  shp(x,'M98 172 L110 200 L122 172',STEEL,4)}
function drawDemonBody(x){const c='#c92a26',d='#7d0f22';
  for(const s of[1,-1]){x.save();x.translate(160,0);x.scale(s,1);for(const[a,b]of[[92,8],[114,20]]){shp(x,`M${a} ${b} L${a+18} ${b-3} L${a+20} 78 L${a+2} 80 Z`,CHROME,4.5);x.fillStyle=DCHROME;x.fillRect(a+12,b+5,6,66);shp(x,oval(a+9,b,10,5),'#2b2434',4)}
    shp(x,'M66 64 Q130 36 146 92 Q148 124 118 134 Q84 122 62 100 Z',c,6);x.restore()}
  const t=shp(x,'M62 74 Q160 40 258 74 Q262 150 214 206 Q160 236 106 206 Q58 150 62 74 Z',d,6);
  for(const s of[1,-1]){x.save();x.translate(160,0);x.scale(s,1);for(let i=0;i<4;i++){const y=92+i*27,w=88-i*11;const p=`M10 ${y+10} Q${w*.6} ${y+14} ${w} ${y-14}`;x.lineCap='butt';shp(x,p,null,20);x.strokeStyle=CHROME;x.lineWidth=13;x.stroke(new Path2D(p));x.strokeStyle='#fff';x.lineWidth=3.4;x.stroke(new Path2D(`M14 ${y+6} Q${w*.6} ${y+10} ${w-3} ${y-17}`));x.lineCap='round'}x.restore()}
  shp(x,'M124 100 L196 100 L202 168 L118 168 Z','#8d97aa',5);for(let i=0;i<6;i++)line(x,[128+i*12.8,108,126+i*13.6,162],3.4);
  shp(x,'M116 74 Q160 60 204 74 L200 104 L120 104 Z',CHROME,5);for(const a of[141,179]){shp(x,oval(a,86,15,13),'#2b2434',4);shp(x,oval(a,86,10,8.6),'#ff3b30',3);line(x,[a-9,86,a+9,86],3)}}
function drawDemonHand(x){shp(x,'M34 60 Q28 28 60 24 L96 28 Q112 36 110 66 Q108 96 78 100 Q44 100 34 60 Z','#e8402c',5.5);
  for(let i=0;i<4;i++){const a=-34+i*22;x.save();x.translate(98,34+i*17);x.rotate((a-4)*Math.PI/180*.8);shp(x,'M0 -8 L28 -7 L28 7 L0 8 Z',CHROME,4);line(x,[6,-3,24,-3],2.4,'#fff');shp(x,'M26 -11 L42 -11 L42 11 L26 11 Z',DCHROME,4);shp(x,'M42 -8 L60 1 L42 9 Z',GOLD,3.6);x.restore()}
  x.save();x.translate(56,30);x.rotate(-1.2);shp(x,'M0 -8 L20 -7 L20 7 L0 8 Z',CHROME,4);shp(x,'M20 -10 L32 -10 L32 10 L20 10 Z',DCHROME,4);shp(x,'M32 -7 L48 1 L32 8 Z',GOLD,3.6);x.restore();
  for(let i=0;i<3;i++)line(x,[48,52+i*13,66,50+i*13],3)}


/* --- bits that bolt onto the car, seen from above with the nose pointing right --- */
function drawHorn(x){const h=shp(x,'M4 12 Q26 0 48 8 Q66 16 62 34 Q58 48 44 46 Q54 38 48 28 Q40 20 26 24 Q12 28 4 24 Z','#2b2434',4);for(let i=0;i<5;i++)inside(x,h,()=>line(x,[14+i*10,2+i*2,17+i*8,32+i*2],2.6,'#6a5c7e'))}
function drawJet(x){for(const y of[2,34])shp(x,`M22 ${y} L40 ${y} L40 ${y+8} L22 ${y+8} Z`,DGREY,3.5);const b=shp(x,'M16 8 L58 6 Q66 22 58 38 L16 36 Q10 22 16 8 Z',CHROME,4.5);inside(x,b,()=>{x.fillStyle=DCHROME;x.fillRect(8,26,60,16);x.fillStyle='#fff';x.fillRect(20,11,34,3)});for(let i=0;i<3;i++)line(x,[26+i*10,8,26+i*10,36],2.6);shp(x,oval(12,22,7,14),'#2f8fff',4);shp(x,oval(11,22,3.4,8),'#bfe4ff',0)}
function drawJaw(x,n){shp(x,'M6 4 Q26 6 30 34 Q26 62 6 64 Q16 34 6 4 Z','#5a0a1c',4);const k=[0,9,13,17][n];for(let i=0;i<7;i++){const t=(i-3)/3,cx=27-Math.abs(t)*9,cy=34+t*25;shp(x,`M${cx-4} ${cy-5} L${cx+k} ${cy+t*4} L${cx-4} ${cy+5} Z`,i%3===1?'#fff':'#ffe9b0',3)}}
function drawCables(x){for(const[a,b]of[[4,14],[10,22],[34,46],[40,54]]){const d=`M${a} 30 Q${(a+b)/2} ${a<30?-8:68} ${b+8} 30`;shp(x,d,null,9);x.strokeStyle='#8be32a';x.lineWidth=4.6;x.stroke(new Path2D(d));x.strokeStyle='#e8ffb0';x.lineWidth=1.6;x.stroke(new Path2D(d))}shp(x,oval(30,30,9),'#c8ff4a',3.6)}
function drawGun(x,rail){if(rail){shp(x,'M6 6 L44 4 L50 10 L96 11 L96 19 L50 20 L44 26 L6 24 Z','#1f7f8c',4);line(x,[52,15,92,15],3,'#9fe7ef');shp(x,'M92 7 L104 9 L104 21 L92 23 Z',STEEL,3.6);shp(x,oval(106,15,4.6),'#b8ff3a',3);line(x,[14,11,38,10],3,'#59c3cf')}
  else{shp(x,'M8 6 L30 6 L34 15 L30 24 L8 24 Z',DGREY,4);for(const y of[10,20]){line(x,[30,y,60,y],8);line(x,[32,y,58,y],3.6,CHROME)}}}
function drawHalo(x){for(let i=0;i<18;i++){const a=i/18*Math.PI*2;x.save();x.translate(70+Math.cos(a)*54,32+Math.sin(a)*19);x.rotate(Math.atan2(Math.sin(a)*19,Math.cos(a)*54));shp(x,'M-2 -7 Q8 -4 13 2 Q6 3 -2 7 Z',i%2?'#ff9d2b':'#ffd84a',2.6);x.restore()}x.lineWidth=16;x.strokeStyle=INK;x.stroke(oval(70,32,52,17));x.lineWidth=9;x.strokeStyle='#ffc93a';x.stroke(oval(70,32,52,17));x.lineWidth=2.6;x.strokeStyle='#fff6cf';x.stroke(oval(70,30,51,15))}
function drawOrb(x){for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.save();x.translate(30,30);x.rotate(a);shp(x,'M16 -6 Q28 -4 31 4 Q24 3 16 6 Z',i%2?'#ff9d2b':'#ffe06a',2.6);x.restore()}x.lineWidth=12;x.strokeStyle=INK;x.stroke(oval(30,30,15));x.lineWidth=6.5;x.strokeStyle='#ffc93a';x.stroke(oval(30,30,15))}
function drawFlame(x,f){const k=[0,5,-4][f];shp(x,`M8 44 Q0 26 14 ${18+k} Q14 28 20 28 Q18 10 ${32+k} 2 Q32 16 42 ${20-k} Q56 34 46 48 Q28 58 8 44 Z`,'#ff6a1f',4);shp(x,`M17 44 Q14 32 24 ${28+k} Q28 34 32 24 Q44 34 38 46 Q28 52 17 44 Z`,'#ffd84a',0)}
function drawGoo(x){const b=shp(x,'M16 3 Q29 16 28 24 Q26 35 16 35 Q6 35 4 24 Q4 15 16 3 Z','#9be21d',4);inside(x,b,()=>{x.fillStyle='#5f9d0a';x.fill(new Path2D('M0 30 Q16 38 32 26 L32 40 L0 40 Z'))});shp(x,oval(11,20,3,5,.3),'#efffc0',0)}
function drawFireball(x){shp(x,'M4 24 Q20 2 40 8 Q58 12 58 28 Q56 46 38 46 Q18 48 4 24 Z','#ff5a1f',4.4);shp(x,oval(40,27,13,12),'#ffd84a',0);shp(x,oval(44,27,6,6),'#fff6cf',0)}
function drawFeather(x){shp(x,'M2 14 Q18 0 44 8 Q58 12 62 14 Q48 24 30 25 Q14 24 2 14 Z','#fffaf0',3.6);line(x,[6,14,56,14],2.4,'#e0a92a')}

const SP={};
function buildSprites(){
  SP.mower=[0,1,2,3].map(f=>sprite(142,136,.5,x=>drawMower(x,f)));SP.gold=[0,1,2,3].map(f=>sprite(142,136,.78,x=>drawMower(x,f,1)));SP.lob=[0,1,2,3].map(f=>sprite(142,136,.5,x=>drawMower(x,f,2)));
  SP.pigeon=[0,1,2,1].map(f=>sprite(160,142,.44,x=>drawPigeon(x,f)));
  SP.llama=[0,1].map(f=>sprite(132,162,.62,at(0,14,x=>drawLlama(x,f))));SP.roofLlama=sprite(132,162,.26,at(0,14,x=>drawLlama(x,0)),3);
  SP.sheep=[0,1].map(f=>sprite(98,68,.56,x=>drawSheep(x,f)));
  SP.pie=sprite(68,78,.62,at(0,14,x=>drawPie(x)));SP.bigPie=[0,1].map(e=>sprite(68,78,1.9,at(0,14,x=>drawPie(x,e))));
  SP.shroom=sprite(94,96,.62,drawShroom);SP.swede=[0,1].map(e=>sprite(48,54,.62,x=>drawSwede(x,e),1.6));
  SP.wing=sprite(204,112,.95,x=>drawWing(x,'#fffaf0','#ffd35a','#ece3d2'));SP.goldWing=sprite(204,112,.32,x=>drawWing(x,'#ffd24a','#fff3b8','#e79a24'),3);SP.bat=sprite(196,106,.32,at(0,10,drawBat),3);
  SP.rim=[0,1].map(s=>sprite(240,240,.86,x=>drawRim(x,s),0));
  SP.dHead=[0,1].map(o=>sprite(276,226,.74,at(28,18,x=>drawDemonHead(x,o)),0));SP.dBody=sprite(320,230,.74,drawDemonBody,0);SP.dHand=sprite(168,128,.78,at(0,18,drawDemonHand),0);
  SP.horn=sprite(68,52,.42,drawHorn,2);SP.jet=sprite(68,44,.56,drawJet,2);SP.jaw=[0,1,2,3].map(n=>sprite(46,68,.58,x=>drawJaw(x,n||1),2));SP.cables=sprite(66,60,.42,drawCables,0);
  SP.gun=[0,1].map(r=>sprite(112,30,.52,x=>drawGun(x,r),1.6));SP.halo=sprite(140,64,.5,drawHalo,0);SP.orb=sprite(60,60,.72,drawOrb,2);SP.flame=[0,1,2].map(f=>sprite(56,58,.7,x=>drawFlame(x,f),0));
  SP.goo=sprite(32,38,.5,drawGoo,2);SP.ball=sprite(62,54,.52,drawFireball,2);SP.feather=sprite(64,28,.6,drawFeather,2);SP.ball8=sprite(40,40,.5,x=>eyeball(x,20,20,17,'#fffaf0',0,0,3.6),1.6)
}
