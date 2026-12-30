/* ---------- The new beings, drawn in ink. Side-on, facing right unless it says otherwise ---------- */
const star=(x,cx,cy,r,c,lw=2,k=.45,rot=-Math.PI/2)=>{const p=new Path2D();for(let i=0;i<10;i++){const a=rot+i*Math.PI/5,q=i%2?r*k:r;p[i?'lineTo':'moveTo'](cx+Math.cos(a)*q,cy+Math.sin(a)*q)}p.closePath();return shp(x,p,c,lw)};
/* a wizard, but with a helmet, because of space */
function drawWiz(x,f,big=0){const c=big?'#5b2bd6':'#2f49c9',d=big?'#371590':'#1b2a86',w=[0,3,-3][f];
  path(x,`M66 96 Q${78+w} 60 82 22`,8,INK);path(x,`M66 96 Q${78+w} 60 82 22`,3.6,'#a8683c');shp(x,oval(83,16,9,9),f===1?'#fff':'#7ff5ff',3.4);star(x,83,16,5,'#ffe14a',1.4);
  const b=shp(x,`M28 52 Q44 44 60 52 Q72 78 ${78+w} 104 Q68 98 ${60-w} 108 Q52 98 ${42+w} 108 Q34 98 ${24-w} 106 Q14 100 ${8+w} 104 Q18 76 28 52 Z`,c,4.4);
  inside(x,b,()=>{x.fillStyle=d;x.fill(new Path2D('M46 40 L90 40 V120 H52 Q62 80 46 40 Z'));for(const[u,v,r]of[[24,78,5],[42,92,4],[36,66,3.4],[58,84,5],[66,98,3.4],[18,96,3]])star(x,u,v,r,'#ffe14a',0)});
  shp(x,'M54 60 Q70 58 76 66 L74 76 Q62 72 52 74 Z',c,3.8);shp(x,oval(75,71,6.4,6),SKIN,3.2);
  /* beard and bowl */
  const bd=shp(x,`M28 38 Q26 66 ${34+w*.5} 82 Q40 74 44 ${88+w*.4} Q50 74 56 80 Q62 62 60 38 Z`,'#f4f0ff',4);inside(x,bd,()=>{x.fillStyle='#c9bff0';x.fill(new Path2D('M46 36 Q60 60 50 90 L70 80 V36 Z'))});
  shp(x,'M24 26 Q44 20 64 26 L63 34 Q44 28 25 34 Z',d,3.4);shp(x,`M29 25 Q38 6 ${54+w} -16 Q${58+w} 6 60 25 Q44 20 29 25 Z`,c,4.2);star(x,44,14,6.4,'#ffe14a',1.6);shp(x,oval(54+w,-16,5,5),'#ffe14a',2.8);
  shp(x,oval(44,37,17,9),SKIN,0);for(const a of[39,52]){shp(x,oval(a,37,4.4,4.8),'#fff',2.2);x.fillStyle=INK;x.beginPath();x.arc(a+1.4,38,2,0,7);x.fill()}line(x,[33,30,43,33],3.6,'#f4f0ff');line(x,[58,30,49,33],3.6,'#f4f0ff');shp(x,oval(49,43,4,3.2),'#f2a08a',2);
  const h=oval(44,37,29,25);x.fillStyle='rgba(160,225,255,.24)';x.fill(h);x.lineWidth=3.4;x.strokeStyle=INK;x.stroke(h);path(x,'M22 34 Q24 20 36 16',3,'rgba(255,255,255,.9)');shp(x,'M22 56 Q44 66 66 56 L64 63 Q44 72 24 63 Z',CHROME,3)}
/* brushtail possum. k 0 and 1 run, 2 is playing dead */
function drawPossum(x,k){const c='#8b7f86',d='#5f545e',l='#d9ccc4';
  if(k===2){path(x,'M22 60 Q4 62 2 44',15,INK);path(x,'M22 60 Q4 62 2 44',9,'#3a323c');const b=shp(x,oval(46,54,28,15),c,4);inside(x,b,()=>{x.fillStyle=l;x.beginPath();x.ellipse(46,48,20,9,0,0,7);x.fill()});for(const a of[30,40,54,63])rope(x,`M${a} 44 Q${a-2} 32 ${a+2} 26`,4.4,d);shp(x,oval(80,57,14,12),c,4);shp(x,oval(74,69,7,6),'#f0a8b8',3);for(const a of[78,88]){line(x,[a-3,52,a+3,58],2.8);line(x,[a+3,52,a-3,58],2.8)}shp(x,'M90 62 Q98 62 98 72 Q92 74 88 68 Z','#ff7a9a',2.6);return}
  const j=k?4:0;path(x,`M22 48 Q-2 ${54-j} 2 ${22+j}`,25,INK);path(x,`M22 48 Q-2 ${54-j} 2 ${22+j}`,18,'#3a323c');path(x,`M20 44 Q2 ${46-j} 3 ${22+j}`,4,'#5d525f');for(const[a,s]of[[28,1],[40,-1],[58,1],[68,-1]])rope(x,`M${a} 56 L${a+(k?s*7:-s*6)} 70`,5,s>0?c:d);
  const b=shp(x,`M14 50 Q14 ${26-j*.5} 44 ${26-j*.5} Q74 28 76 46 Q74 64 46 64 Q18 66 14 50 Z`,c,4.2);inside(x,b,()=>{x.fillStyle=d;x.fill(new Path2D('M8 34 Q40 18 80 34 L78 22 H8 Z'));x.fillStyle=l;x.beginPath();x.ellipse(48,64,30,9,0,0,7);x.fill()});
  shp(x,oval(66,15,9.500,14,-.45),c,3.6);shp(x,oval(66,17,5,9,-.45),'#f0a8b8',0);shp(x,oval(86,12,8.500,13,.25),c,3.6);shp(x,oval(86,14,4.600,8.500,.25),'#f0a8b8',0);const h=shp(x,'M56 34 Q58 18 76 18 Q92 20 104 36 Q100 48 84 50 Q58 52 56 34 Z',c,4.2);inside(x,h,()=>{x.fillStyle=l;x.beginPath();x.ellipse(94,46,16,9,-.2,0,7);x.fill();x.fillStyle=d;x.fill(new Path2D('M66 14 Q84 24 102 34 L92 26 Q84 16 74 12 Z'))});
  shp(x,oval(80,32,9,9),INK,0);x.fillStyle='#fff';x.beginPath();x.arc(83,29,2.8,0,7);x.fill();x.fillStyle='#ff5a4a';x.beginPath();x.arc(78,35,1.8,0,7);x.fill();shp(x,oval(103,37,4.6,4),'#f0648f',2.8);for(const v of[42,46])line(x,[94,v,108,v+3],1.5);line(x,[88,47,98,46],2.4)}
function drawGnome(x,f){const s=f?2:-2;for(const a of[26,42])shp(x,`M${a-7} 72 Q${a-8} 84 ${a+(a>30?s:-s)} 84 L${a+12+(a>30?s:-s)} 84 Q${a+10} 74 ${a+4} 72 Z`,'#5d2f12',3.4);const b=shp(x,'M16 46 Q34 36 52 46 Q58 66 52 76 L16 76 Q10 64 16 46 Z','#2f7fff',4.2);inside(x,b,()=>{x.fillStyle='#1b4fb0';x.fillRect(40,30,30,50);x.fillStyle='#2b2434';x.fillRect(8,62,60,6);x.fillStyle='#ffc93a';x.fillRect(29,60,10,10)});
  path(x,'M52 56 Q66 44 82 10',6.6,INK);path(x,'M52 56 Q66 44 82 10',2.8,'#c07c3f');limb(x,[44,54,56,58],7,'#2f7fff');shp(x,oval(57,58,5.4,5),SKIN,3);
  shp(x,'M20 32 Q18 62 34 66 Q52 62 48 32 Z','#fffaf0',4);shp(x,oval(37,31,14,10),SKIN,3.4);for(const a of[33,44]){x.fillStyle=INK;x.beginPath();x.arc(a,30,2.6,0,7);x.fill()}line(x,[28,24,36,27],3);line(x,[50,24,42,27],3);shp(x,oval(42,36,5.4,4.4),'#f2907a',2.6);
  const h=shp(x,`M16 26 Q22 0 ${40+s} -22 Q46 2 56 26 Q36 18 16 26 Z`,'#e8302e',4.2);inside(x,h,()=>{x.fillStyle='#a81a2e';x.fill(new Path2D('M40 -26 Q42 6 38 30 L70 30 V-26 Z'))})}
const GUM=[['#ff4a5a','#b01535'],['#ffb01f','#c86a00'],['#5fd63a','#2b8a1f'],['#c86bff','#7a2ac8'],['#3fc2ff','#1a70c0']];
function drawGummy(x,i){const[c,d]=GUM[i];x.globalAlpha=.93;for(const a of[24,56])shp(x,oval(a,86,13,11),c,4);for(const s of[-1,1])shp(x,oval(40+s*32,60,10,13,s*-.5),c,4);const b=shp(x,'M14 62 Q14 40 40 38 Q66 40 66 62 Q66 90 40 92 Q14 90 14 62 Z',c,4.4);inside(x,b,()=>{x.fillStyle=d;x.fill(new Path2D('M46 34 Q60 60 44 98 L80 98 V34 Z'));x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.ellipse(28,56,5,12,.3,0,7);x.fill()});
  for(const s of[-1,1])shp(x,`M${40+s*14} 12 Q${40+s*30} 6 ${40+s*26} -10 Q${40+s*36} 6 ${40+s*26} 22 Z`,'#fff1d0',3.4);const h=shp(x,'M12 24 Q14 4 40 4 Q66 4 68 24 Q68 44 40 45 Q12 44 12 24 Z',c,4.4);inside(x,h,()=>{x.fillStyle=d;x.fill(new Path2D('M46 0 Q62 26 46 50 L80 50 V0 Z'));x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.ellipse(26,14,10,4.4,-.4,0,7);x.fill()});x.globalAlpha=1;
  for(const a of[31,52]){shp(x,oval(a,23,6,6.4),'#fff',2.8);x.fillStyle=INK;x.beginPath();x.arc(a+1.8,24,2.8,0,7);x.fill()}line(x,[22,13,34,18],3.6);line(x,[62,13,50,18],3.6);const m=shp(x,'M28 33 Q42 38 56 32 Q52 43 42 43 Q32 42 28 33 Z','#3a0714',2.6);inside(x,m,()=>{x.fillStyle='#fff';for(let k=0;k<4;k++)x.fill(new Path2D(`M${30+k*7} 32 l6 0 l-3 7 Z`))})}
/* somebody you ran over. The tyre marks are yours */
function drawSpook(x,f){const w=[0,4,-4][f],p=shp(x,`M10 40 Q8 4 38 3 Q68 4 66 40 L${70+w} 82 Q${60+w} 72 ${54+w*.5} 84 Q46 72 ${38-w*.4} 85 Q30 73 ${22+w*.5} 84 Q16 72 ${5+w} 82 Z`,'#dfeaff',4.4);inside(x,p,()=>{x.fillStyle='#a9bbe6';x.fill(new Path2D('M46 0 Q66 40 52 96 L90 96 V0 Z'));x.save();x.translate(38,46);x.rotate(-.62);x.fillStyle='rgba(18,14,30,.62)';for(let i=-7;i<8;i++){x.fillRect(-15,i*8,12,5);x.fillRect(3,i*8+3,12,5)}x.restore()});
  for(const a of[27,50]){shp(x,oval(a,30,7.4,9.4),INK,0);x.fillStyle='#ff5a6a';x.beginPath();x.arc(a+2,32,2.8,0,7);x.fill()}line(x,[17,17,31,21],3.4);line(x,[60,17,46,21],3.4);shp(x,`M31 48 Q39 ${42+w*.4} 47 48 Q46 ${61+w} 39 ${61+w} Q32 ${61+w} 31 48 Z`,INK,0);for(const s of[-1,1])shp(x,`M${38+s*27} 52 Q${38+s*42} ${48+w} ${38+s*40} ${62+w} Q${38+s*34} 66 ${38+s*26} 64 Z`,'#dfeaff',3.6)}
/* machine elves are mostly furniture. f is the shape they are being */
const ELF=['#ff5ad8','#25f4ee','#ffe14a','#8dff5a','#ff7a2a','#a98bff'];
function drawElf(x,f,i){const c=ELF[i%6],d=ELF[(i+2)%6],e=ELF[(i+4)%6],n=[3,4,6][f],P=(r,o)=>{const p=new Path2D();for(let k=0;k<n;k++){const a=o+k/n*TAU;p[k?'lineTo':'moveTo'](36+Math.cos(a)*r,38+Math.sin(a)*r)}p.closePath();return p},o=-Math.PI/2+(f===1?Math.PI/4:0);
  for(let k=0;k<n;k++){const a=o+(k+.5)/n*TAU;shp(x,oval(36+Math.cos(a)*(f?31:26),38+Math.sin(a)*(f?31:26),6,6),k%2?d:e,2.8)}shp(x,P(36,o),c,4);shp(x,P(27,o+Math.PI/n),d,2.8);shp(x,P(20,o),'#1a0f3a',2.4);
  for(const s of[-1,1]){shp(x,oval(36+s*8,33,5.4,6.4),'#fff',2.2);x.fillStyle=INK;x.beginPath();x.arc(36+s*8+1.4,34,2.5,0,7);x.fill()}shp(x,'M26 43 Q36 48 46 43 Q44 54 36 54 Q28 54 26 43 Z',e,2.4)}
function drawMimic(x,f){const o=f?10:0;if(f){const t=shp(x,'M34 40 Q50 36 64 42 Q82 52 98 46 Q104 56 92 60 Q66 66 36 54 Z','#ff5a7a',3.8);inside(x,t,()=>line(x,[40,46,92,53],3,'#b01f4a'))}const b=shp(x,'M8 34 H84 L79 72 H13 Z','#e8382f',4.8);inside(x,b,()=>{x.fillStyle='#a81f2a';x.fillRect(4,58,90,18)});for(const a of[18,68])shp(x,`M${a-5} 70 L${a-9} 84 L${a+9} 84 L${a+5} 70 Z`,'#a81f2a',3.6);shp(x,'M26 46 H66 V60 H26 Z','#fffaf0',3);word(x,f?'NO':'CHILLY',46,53.6,f?15:12,f?'#e0312f':'#2f7fff',0,0);
  if(f){for(let i=0;i<8;i++)shp(x,`M${10+i*9.2} 36 L${19+i*9.2} 36 L${14.6+i*9.2} ${22-(i%2)*4} Z`,'#fff6e2',2.6)}
  x.save();x.translate(46,34);x.rotate(f?-.24:0);x.translate(-46,-34-o);if(f)for(let i=0;i<8;i++)shp(x,`M${10+i*9.2} 32 L${19+i*9.2} 32 L${14.6+i*9.2} ${46+(i%2)*4} Z`,'#fff6e2',2.6);const l=shp(x,'M3 18 Q46 10 89 18 L87 33 H5 Z','#fffaf0',4.6);inside(x,l,()=>{x.fillStyle='#cfd8e3';x.fillRect(0,26,100,10)});path(x,'M20 16 Q22 2 46 2 Q70 2 72 16',9,INK);path(x,'M20 16 Q22 2 46 2 Q70 2 72 16',4,'#fffaf0');
  if(f)for(const a of[30,58]){eyeball(x,a,15,9,'#ffd23a',2,1,3.4)}x.restore()}

/* ---------- Mini bosses ---------- */
/* Warlock Paper Scissors */
function drawWarlock(x,f){x.save();x.translate(14,34);x.scale(1.5,1.5);drawWiz(x,f,1);x.restore()}
/* the head of human resources. h: which way the arms are */
function drawMantis(x,h){const c='#5fc23a',d='#2f7a24',k='#a8e85a';
  for(const[a,b]of[[44,-26],[60,-8],[96,10],[112,28]])rope(x,`M80 150 Q${a+b*.3} 160 ${a+b*.2} 192`,5.4,d);
  const ab=shp(x,'M76 118 Q40 122 14 164 Q34 178 66 164 Q92 154 96 128 Z',c,5);inside(x,ab,()=>{for(let i=0;i<5;i++)line(x,[24+i*14,190,40+i*12,110],4,d)});shp(x,'M70 122 Q30 100 4 132 Q34 140 72 138 Z','rgba(210,255,190,.75)',3.6);
  /* shirt and tie */
  const t=shp(x,'M72 80 Q92 70 112 80 L110 146 Q92 154 74 146 Z','#fffaf0',5);inside(x,t,()=>{x.fillStyle='#cfd8e3';x.fillRect(98,70,20,84)});shp(x,'M88 82 H98 L96 92 L101 124 L93 132 L85 124 L90 92 Z','#e0312f',3);path(x,'M76 82 Q84 104 104 112',2.6,INK);shp(x,'M100 106 h15 v19 h-15 Z','#ffd84a',2.8);word(x,'HR',107.500,116,11,INK,0,0);
  /* arms that fold up like knives */
  for(const s of[1,0]){const oy=s?0:12,ox=s?0:-14,X=h?[128,66,170,96]:[126,92,146,40];rope(x,`M${104+ox} ${92+oy} L${X[0]+ox} ${X[1]+oy}`,8,s?c:d);x.save();x.translate(ox,oy);const p=shp(x,h?'M124 62 Q150 60 190 104 Q158 92 126 78 Z':'M120 96 Q124 60 150 22 Q152 70 134 98 Z',s?k:c,4.4);inside(x,p,()=>{x.fillStyle='rgba(255,255,255,.45)';x.fill(new Path2D(h?'M130 64 Q152 66 184 100 L150 84 Z':'M126 92 Q132 60 148 30 L138 70 Z'))});for(let i=0;i<4;i++)shp(x,h?`M${134+i*12} ${80+i*5} l5 9 l3 -6 Z`:`M${122+i*5} ${84-i*14} l-9 -4 l7 -6 Z`,'#fff6e2',2);x.restore()}
  /* head */
  for(const s of[-1,1])path(x,`M${92+s*6} 34 Q${92+s*14} 8 ${92+s*40} -4`,4.4,INK);const q=shp(x,'M58 34 Q74 20 92 24 Q112 20 128 34 Q118 66 94 80 Q70 66 58 34 Z',c,5);inside(x,q,()=>{x.fillStyle=d;x.fill(new Path2D('M94 20 Q120 40 94 86 L140 70 V20 Z'))});
  for(const s of[-1,1]){const e=shp(x,oval(93+s*26,38,15,19,s*.42),'#8a2be2',4.4);inside(x,e,()=>{x.fillStyle='#c98aff';x.beginPath();x.ellipse(93+s*26-4,30,7,8,0,0,7);x.fill();for(let i=0;i<9;i++)line(x,[93+s*26-18+i*5,14,93+s*26-14+i*5,62],1,'rgba(20,5,40,.4)')});x.fillStyle='#fff';x.beginPath();x.arc(93+s*24,31,3,0,7);x.fill()}path(x,'M84 68 L93 73 L102 68',3.4,INK);
  /* reading glasses on a chain, because it is that kind of meeting */
  path(x,'M66 48 Q92 56 120 48',3,INK)}
/* the Trip Adviser. m 1 is when he is about to be rude about you */
function drawJester(x,m){const a='#e0312f',b='#ffd84a',c='#17b3ab';
  for(const s of[-1,1]){rope(x,`M${66+s*10} 140 L${66+s*16} 174`,9,s>0?a:c);shp(x,`M${66+s*8} 170 Q${66+s*30} 166 ${66+s*38} 154 Q${66+s*42} 182 ${66+s*10} 182 Z`,b,4);shp(x,oval(66+s*38,153,5,5),'#fff',2.8)}
  const t=shp(x,'M42 82 Q66 74 90 82 L98 140 Q66 156 34 140 Z',a,5);inside(x,t,()=>{x.fillStyle=c;x.fillRect(66,70,50,90);for(let i=0;i<4;i++)for(let j=0;j<4;j++)shp(x,`M${36+i*20+(j%2)*10} ${84+j*18} l8 11 l-8 11 l-8 -11 Z`,(i+j)%2?b:'#1d1a26',0)});x.lineWidth=5;x.strokeStyle=INK;x.stroke(t);
  for(let i=0;i<7;i++)shp(x,`M${36+i*9} 78 L${46+i*9} 78 L${41+i*9} 95 Z`,i%2?b:'#fffaf0',3);for(const s of[-1,1]){rope(x,`M${66+s*26} 90 Q${66+s*54} ${m?70:104} ${66+s*52} ${m?42:122}`,9,s>0?c:a);shp(x,oval(66+s*52,m?38:127,9,9),'#fffaf0',3.8)}
  for(const[q,k]of[[-1,a],[0,b],[1,c]]){const p=shp(x,q?`M${66+q*6} 34 Q${66+q*30} -6 ${66+q*62} 22 Q${66+q*44} 26 ${66+q*30} 48 Z`:'M46 34 Q54 -4 74 -22 Q82 6 88 34 Z',k,4.6);shp(x,q?oval(66+q*63,25,6.4,6.4):oval(74,-24,6.4,6.4),'#fff',3);if(!q)inside(x,p,()=>{x.fillStyle='#d9982a';x.fill(new Path2D('M72 -26 Q78 10 74 40 H96 V-26 Z'))})}
  shp(x,'M38 52 Q40 30 66 28 Q92 30 94 52 Q92 80 66 86 Q40 80 38 52 Z','#fffaf0',5);for(const s of[-1,1]){shp(x,`M${66+s*14} 40 L${66+s*20} 51 L${66+s*14} 64 L${66+s*8} 51 Z`,s>0?a:c,0);shp(x,oval(66+s*14,51,6,m?7:5),'#fff',2.6);x.fillStyle=INK;x.beginPath();x.arc(66+s*14+1.6,52,3,0,7);x.fill();line(x,[66+s*5,m?44:41,66+s*23,m?37:42],3.4)}
  const g0=shp(x,m?'M46 64 Q66 72 86 64 Q82 84 66 84 Q50 84 46 64 Z':'M44 62 Q66 78 88 62 Q80 80 66 80 Q52 80 44 62 Z','#3a0714',3);inside(x,g0,()=>{x.fillStyle='#fff';for(let i=0;i<7;i++)x.fillRect(45+i*6.4,60,5,9)})}
/* what he and the warlock throw */
function drawPlane(x){shp(x,'M2 20 L58 4 L30 34 L24 24 Z','#fffaf0',3.6);line(x,[24,24,58,4],2.6,'#a9b4c4')}
function drawScissors(x,o){for(const s of[1,-1]){x.save();x.translate(40,40);x.rotate(s*(o?.42:.1));shp(x,'M-4 -5 L58 -7 Q66 0 58 3 L-4 5 Z',CHROME,3.6);x.lineWidth=13;x.strokeStyle=INK;x.stroke(oval(-24,-s*8,13,10));x.lineWidth=6.4;x.strokeStyle=s>0?'#ff5a4a':'#ffb01f';x.stroke(oval(-24,-s*8,13,10));x.restore()}shp(x,oval(40,40,4.6,4.6),DCHROME,2.6)}
function drawRock(x){const p=shp(x,'M8 40 L16 14 L40 4 L64 12 L74 38 L62 62 L30 68 L10 56 Z','#8f8894',4.6);inside(x,p,()=>{x.fillStyle='#625b6b';x.fill(new Path2D('M40 72 L54 36 L80 30 V76 Z'));x.fillStyle='#bdb7c4';x.fill(new Path2D('M16 14 L40 4 L44 16 L24 28 Z'))});line(x,[30,34,42,42,38,54],3);line(x,[58,20,52,30],3)}
function drawSpade(x){rope(x,'M4 14 H40',4.6,'#c07c3f');shp(x,'M0 6 h8 v16 h-8 Z','#c07c3f',3);shp(x,'M38 4 H54 Q70 8 72 14 Q70 20 54 24 H38 Z',CHROME,3.6)}

/* ---------- What grows in the paddocks on each trip. The second one of each has opened its eye ---------- */
const CROPS=[drawSwede,
  (x,o)=>{shp(x,'M18 34 Q18 46 14 54 Q24 58 34 54 Q30 46 30 34 Z','#fbe9c2',3.2);const c=shp(x,'M4 34 Q6 12 24 11 Q42 12 44 34 Q24 41 4 34 Z','#e8302e',3.6);inside(x,c,()=>{x.fillStyle='#fff';for(const[a,b,r]of[[14,22,4],[34,24,4.6],[24,15,3],[24,33,3]]){x.beginPath();x.arc(a,b,r,0,7);x.fill()}});if(o)eyeball(x,24,34,14,'#fffaf0',0,0,3.4)},
  (x,o)=>{shp(x,'M10 36 L14 54 H34 L38 36 Z','#7fd0ff',3.4);for(let i=0;i<3;i++)line(x,[17+i*7,40,18+i*6,53],2,'#2f7fc0');shp(x,fluff(24,28,16,9,7,1.16),'#ff9ac0',3.4);shp(x,fluff(24,18,10,6,6,1.18,.3),'#ffc4dc',3);shp(x,oval(25,9,4,4),'#e3262f',2.4);if(o)eyeball(x,24,34,14,'#fffaf0',0,0,3.4)},
  (x,o)=>{const s=shp(x,'M8 54 V22 Q8 6 24 6 Q40 6 40 22 V54 Z','#8f8aa6',3.8);inside(x,s,()=>{x.fillStyle='#625d7c';x.fillRect(29,0,20,60)});word(x,'OOPS',24,19,11,INK,0,0);line(x,[14,46,22,49,20,54],2);if(o)eyeball(x,24,34,13,'#fffaf0',0,0,3.4)},
  (x,o)=>{const s=shp(x,'M24 2 L46 52 H2 Z','#25d8e8',3.8);inside(x,s,()=>{x.fillStyle='#7a3cff';x.fill(new Path2D('M24 0 L48 54 H26 Z'));x.fillStyle='rgba(255,255,255,.5)';x.fill(new Path2D('M22 8 L8 44 L14 44 Z'))});for(let i=0;i<3;i++)line(x,[14-i*3.4,26+i*9,34+i*3.4,26+i*9],2);if(o)eyeball(x,24,34,14,'#fffaf0',0,0,3.4)}];

function buildBeings(){
  SP.wiz=[0,1,2,0].map(f=>sprite(96,132,.62,at(4,22,x=>drawWiz(x,f))));SP.poss=[0,1,2].map(k=>sprite(112,82,.62,at(0,2,x=>drawPossum(x,k))));SP.gnome=[0,1].map(f=>sprite(92,112,.56,at(0,24,x=>drawGnome(x,f))));
  SP.gummy=GUM.map((_,i)=>sprite(82,112,.78,at(0,14,x=>drawGummy(x,i))));SP.spook=[0,1,2,0].map(f=>sprite(82,90,.62,at(3,2,x=>drawSpook(x,f))));SP.elf=[0,1,2].map(f=>ELF.map((_,i)=>sprite(76,76,.62,at(2,0,x=>drawElf(x,f,i)))));
  SP.mimic=[0,1].map(f=>sprite(106,104,.78,at(0,16,x=>drawMimic(x,f)),2.4));SP.warlock=[0,1,2,0].map(f=>sprite(160,210,.84,at(0,18,x=>drawWarlock(x,f)),2.6));SP.mantis=[0,1].map(h=>sprite(200,206,.8,at(0,8,x=>drawMantis(x,h)),2.6));SP.jester=[0,1].map(m=>sprite(140,220,.72,at(3,32,x=>drawJester(x,m)),2.6));
  SP.plane=sprite(62,38,.6,drawPlane,2);SP.scis=[0,1].map(o=>sprite(108,80,.9,x=>drawScissors(x,o),2.2));SP.rock=sprite(82,74,1.2,drawRock,2.2);SP.spade=sprite(76,28,.6,drawSpade,2);SP.star=sprite(44,44,.6,x=>star(x,22,23,20,'#ffe14a',3.6),2);
  SP.crop=CROPS.map(d=>[0,1].map(o=>sprite(48,56,.62,x=>d(x,o),1.6)))}
