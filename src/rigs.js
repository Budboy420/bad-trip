/* ---------- The boy racer, and everything you can bolt onto a car for good ---------- */
function drawRacer(x){const M=66;
  mirror(x,M,x=>{tyre(x,72,7,48,18);tyre(x,238,7,46,18)});
  const b=shp(x,'M12 30 Q14 14 40 14 L52 6 Q72 -1 96 6 L110 13 L204 14 L216 7 Q238 0 262 8 Q284 18 293 42 Q298 54 298 66 Q298 78 293 90 Q284 114 262 124 Q238 132 216 125 L204 118 L110 119 L96 126 Q72 133 52 126 L40 118 Q14 118 12 102 Q7 66 12 30 Z','#7b34dc',5);
  inside(x,b,()=>{x.fillStyle='#4a1a9c';x.fill(new Path2D('M0 106 Q60 114 130 110 Q230 120 300 94 V140 H0 Z'));mirror(x,M,x=>{x.fillStyle='#17e0d0';x.fill(new Path2D('M18 27 L122 19 L110 27 L212 16 L198 26 L292 40 L200 34 L207 28 L104 35 L112 28 L18 35 Z'));x.fillStyle='#d9b8ff';x.fill(new Path2D('M50 9 Q72 2 94 9 L92 12 Q70 6 52 13 Z M218 10 Q240 4 262 12 L258 15 Q238 9 220 14 Z'))})});
  const h=shp(x,'M212 32 Q262 30 284 46 Q290 66 284 86 Q262 102 212 100 Q220 66 212 32 Z','#8d45ee',3.4);inside(x,h,()=>{x.fillStyle='#5b22b4';x.fill(new Path2D('M206 84 Q250 94 290 78 V110 H206 Z'))});mirror(x,M,x=>{for(let i=0;i<3;i++)line(x,[232+i*9,42+i*1.5,238+i*9,52+i*1.2],4)});shp(x,'M228 57 L262 60 L262 72 L228 75 Z','#14101f',3);line(x,[232,62,258,63.5],2,'#5d586f');
  mirror(x,M,x=>{shp(x,'M270 18 L292 38 L285 43 L262 27 Z','#e8fbff',3.4);shp(x,'M12 36 L22 36 L22 50 L10 50 Z','#ff3b5a',3)});
  const w=shp(x,'M172 28 Q202 31 211 40 Q217 66 211 92 Q202 101 172 104 Q182 66 172 28 Z','#2c4562',4);inside(x,w,()=>{x.fillStyle='#8fd0ea';x.fill(new Path2D('M184 24 L196 26 L193 66 L185 66 Z M199 26 L204 28 L200 62 L197 62 Z'))});
  const r=shp(x,'M92 30 L174 28 Q184 66 174 104 L92 102 Q84 66 92 30 Z','#6a28c4',4.4);inside(x,r,()=>{x.fillStyle='#481694';x.fillRect(84,92,100,16)});word(x,'ME',134,66,54,'#ffe14a',Math.PI/2,.24);
  const q=shp(x,'M56 38 Q74 33 92 32 L87 66 L92 100 Q74 99 56 94 Q51 66 56 38 Z','#2c4562',3.6);for(let i=0;i<5;i++)inside(x,q,()=>line(x,[60+i*7,30,56+i*7,104],2,'#14101f'));
  /* a wing off something much bigger */
  mirror(x,M,x=>line(x,[40,44,6,44],8));const v=shp(x,'M-6 0 H20 Q25 66 20 132 H-6 Q-1 66 -6 0 Z','#2a2836',4.6);inside(x,v,()=>{x.fillStyle='#ff4fa0';x.fillRect(11,-4,5,140);x.fillStyle='#5d586f';x.fillRect(-3,-4,3,140)});mirror(x,M,x=>shp(x,'M-11 -6 H27 V4 H-11 Z','#ff4fa0',4))}

/* ---------- Car upgrades ----------
   Drawn in car units, nose to the right, 0,0 in the middle. g: engine, b: body, w: weird */
const sym=(x,f)=>{f(x);x.save();x.scale(1,-1);f(x);x.restore()};
const BONE='#fff3d6';
function toad(x,u,v,r,c='#e8302e'){shp(x,oval(u,v,r,r),c,1.4);x.fillStyle='#fff';for(const[a,b,q]of[[-.35,-.3,.26],[.4,.05,.22],[-.1,.45,.2]]){x.beginPath();x.arc(u+a*r,v+b*r,q*r,0,7);x.fill()}}
function petal(x,u,v,r,c,m='#ffd84a'){for(let i=0;i<6;i++){const a=i/6*TAU;shp(x,oval(u+Math.cos(a)*r*.62,v+Math.sin(a)*r*.62,r*.46,r*.46),c,1)}shp(x,oval(u,v,r*.36,r*.36),m,1)}
const vein=(x,d)=>{path(x,d,3,INK);path(x,d,1.5,'#ff3f7a')};
const WARP={
  ss:{u(x,G,h,n){if(n>3)sym(x,x=>{for(let i=0;i<7;i++){const a=-44+i*13;shp(x,`M${a-6} ${-h+3} Q${a-12} ${-h-5} ${a-15} ${-h-13-(i%2)*4} Q${a-3} ${-h-9} ${a+7} ${-h+3} Z`,i%2?'#ffd84a':'#ff7a1f',1.5)}})},
    o(x,G,h,n){if(n>1)sym(x,x=>{vein(x,'M-47 -4 Q-38 -9 -30 -7 T-12 -13 T6 -12 T24 -15 T44 -9');vein(x,'M-30 -7 Q-27 -13 -33 -17');vein(x,'M6 -12 Q9 -6 17 -5');vein(x,'M24 -15 Q30 -10 36 -4')});
      sym(x,x=>{eyeball(x,G.ax[1]+3,-h+5.4,4.8,'#ffb01f',1.2,0,1.4);eyeball(x,G.ax[0]+7,-h+5,3.6,'#ffb01f',1,0,1.3)});
      if(n>2){for(let i=0;i<12;i++){const a=i/12*TAU;shp(x,`M${3+Math.cos(a-.16)*8} ${Math.sin(a-.16)*8} L${3+Math.cos(a)*14} ${Math.sin(a)*14} L${3+Math.cos(a+.16)*8} ${Math.sin(a+.16)*8} Z`,'#ffd84a',1.2)}eyeball(x,3,0,8.6,'#b04bff',1.4,0,1.7)}}},
  mower:{u(x,G,h,n){if(n>1){const t=G.tail;const b=shp(x,`M${t+7} -12 Q${t-6} -16 ${t-17} -12 Q${t-23} 0 ${t-17} 12 Q${t-6} 16 ${t+7} 12 Z`,'#6b8a3a',1.7);inside(x,b,()=>{x.fillStyle='#4c6626';x.fillRect(t-24,3,34,16);for(let i=0;i<5;i++)line(x,[t-18+i*5,-15,t-16+i*5,15],1,'#3a5220')})}
      if(n>3)sym(x,x=>{path(x,`M-34 -14 Q-20 ${-h-7} 0 ${-h-3} T30 -12`,4,INK);path(x,`M-34 -14 Q-20 ${-h-7} 0 ${-h-3} T30 -12`,2,'#4fae3a')})},
    o(x,G,h,n){toad(x,G.bon+3,-8,5);toad(x,G.bon-5,8.500,4,'#ff8a1f');toad(x,G.ax[1]+4,h-3,4.2,'#d85aff');
      if(n>1){const t=G.tail;for(const s of[-1,1])eyeball(x,t-9,s*6,3.6,'#a8e81e',-1,0,1.2);path(x,`M${t-16} -7 Q${t-19} 0 ${t-16} 7`,2.4,INK)}
      if(n>2){const u=G.ax[1]+2,v=-h+4;shp(x,oval(u-3,v,5,6),'#2f7fff',1.5);shp(x,oval(u+3.500,v,3.6,4.2),'#fffaf0',1.3);shp(x,`M${u-4} ${v-5} L${u+3} ${v-4} L${u-13} ${v} L${u+3} ${v+4} L${u-4} ${v+5} Z`,'#e8302e',1.5)}
      if(n>3){for(const[a,b,c]of[[-31,-15,'#ff9ac0'],[-14,-h-5,'#fff'],[6,-h-3,'#ffb01f'],[27,-13,'#d85aff'],[-25,h+1,'#fff'],[1,h+4,'#ff9ac0'],[25,14,'#ffb01f']])petal(x,a,b,5.4,c,'#ffd84a')}}},
  van:{u(x,G,h,n){if(n>2)sym(x,x=>{const L=[6,11,4,9,13,5,8,12,4];let d=`M-46 ${-h+3} `;L.forEach((v,i)=>d+=`L${-46+i*10} ${-h-v+2} q5 -5 10 0 `);const p=shp(x,d+`L44 ${-h+3} Z`,'#fffaf0',1.6);inside(x,p,()=>{x.fillStyle='#ff9ac0';for(let i=0;i<5;i++)x.fillRect(-46+i*20,-60,10,80)});x.lineWidth=1.6;x.strokeStyle=INK;x.stroke(p)})},
    o(x,G,h,n){const c=['#ff3f7a','#2fd0ff','#ffd84a','#8a45ff','#7de03a','#fff'];for(let i=0;i<30;i++){const u=-46+h2(i,3,1)*90,v=(h2(i,5,2)-.5)*(G.l-10),a=h2(i,7,3)*3.1;line(x,[u,v,u+Math.cos(a)*3.4,v+Math.sin(a)*3.4],3.2);line(x,[u,v,u+Math.cos(a)*3.4,v+Math.sin(a)*3.4],1.7,c[i%6])}
      if(n>1)for(const[s,q,z]of[[-1,'#9cf0cf','#5fbf98'],[1,'#c9a2ff','#8f62d8']]){const p=shp(x,fluff(16,s*13,9,9,9,1.16),q,1.6);inside(x,p,()=>{x.fillStyle=z;x.beginPath();x.arc(14,s*13+5,8,0,7);x.fill()});shp(x,oval(16,s*13,2.8,2.8),'#e3262f',1.2)}
      if(n>3){const t=G.nose;sym(x,x=>{for(let i=0;i<4;i++)shp(x,`M${t-1} ${-19+i*4.6} l9 1 l-9 3.400 Z`,i%2?'#fff':'#ffd0e2',1.2)});const p=shp(x,`M${t-6} -7 L${t+27} 0 L${t-6} 7 Z`,'#e2a14b',1.7);inside(x,p,()=>{for(let i=0;i<7;i++){line(x,[t-8+i*5,-9,t-2+i*5,9],1.3,'#a8632a');line(x,[t-8+i*5,9,t-2+i*5,-9],1.3,'#a8632a')}});x.lineWidth=1.7;x.strokeStyle=INK;x.stroke(p)}}},
  hearse:{u(x,G,h,n){if(n>1)sym(x,x=>{for(let i=0;i<6;i++){const a=-48+i*17,d=`M${a+3} ${-h+6} Q${a+1} ${-h-6} ${a-7} ${-h-7}`;path(x,d,6,INK);path(x,d,3.2,BONE)}})},
    o(x,G,h,n){if(n>1)sym(x,x=>{for(let i=0;i<6;i++){const a=-48+i*17,d=`M${a+2} -4 Q${a+7} ${-h+7} ${a+3} ${-h+3}`;path(x,d,5,INK);path(x,d,2.6,BONE)}});
      sym(x,x=>{for(let i=0;i<4;i++){const a=-46+i*18;shp(x,oval(a,-h+3.6,2.7,2.7),'#fff6e2',1.3);shp(x,`M${a-2} ${-h+3} Q${a} ${-h-4} ${a+3.4} ${-h+1} Q${a+3} ${-h+5} ${a-2} ${-h+3} Z`,'#ffb01f',1)}});
      if(n>2){shp(x,'M-37 -8 L4 -12 L15 -7 L15 7 L4 12 L-37 8 Z','#120a1c',1.8);for(const s of[-1,1]){const d=`M-6 ${s*3} Q2 ${s*15} 15 ${s*13} L25 ${s*9}`;path(x,d,6,INK);path(x,d,3.2,BONE);for(let i=0;i<4;i++){const q=`M25 ${s*9} l${8-Math.abs(i-1.5)} ${-5+i*3.2}`;path(x,q,4,INK);path(x,q,1.9,BONE)}}shp(x,oval(-20,0,7,6.4),BONE,1.5);x.fillStyle=INK;for(const s of[-1,1]){x.beginPath();x.arc(-17,s*2.5,1.8,0,7);x.fill()}}
      if(n>3)sym(x,x=>{for(const d of['M-60 -5 L-50 -9 L-46 -4 L-36 -13','M20 -4 L30 -9 L36 -5 L52 -12','M40 -13 L46 -6 L58 -7'])path(x,d,3.6,INK),path(x,d,1.8,'#5dff9c')})}},
  racer:{u(x,G,h,n){const p=new Path2D(`M${-G.w/2} ${-h-3} Q0 ${-h-9} ${G.w/2-4} ${-h-3} Q${G.w/2+9} 0 ${G.w/2-4} ${h+3} Q0 ${h+9} ${-G.w/2} ${h+3} Q${-G.w/2-9} 0 ${-G.w/2} ${-h-3} Z`);for(const[w,c]of[[9,INK],[6,'#25f4ee'],[2.4,'#fff']]){x.lineWidth=w;x.strokeStyle=c;x.stroke(p)}},
    o(x,G,h,n){if(n>1){const t=G.tail;const v=shp(x,`M${t-11} ${-h-9} h10 Q${t+3} 0 ${t-1} ${h+9} h-10 Q${t-7} 0 ${t-11} ${-h-9} Z`,'#ffc93a',1.8);inside(x,v,()=>{x.fillStyle='#fff3b0';x.fillRect(t-10,-40,2.500,80)});sym(x,x=>shp(x,`M${t-14} ${-h-12} h17 v5 h-17 Z`,'#25f4ee',1.6))}
      if(n>2)for(const[u,v,k,c]of[[-28,-15,1,'#ff5ad8'],[-24,-11,.7,'#7ff5ff'],[-29,14,.95,'#7ff5ff'],[-22,17,.7,'#ffe14a'],[31,-14,.75,'#7ff5ff'],[35,13,.85,'#ff5ad8']]){x.save();x.translate(u,v);x.scale(k,k);shp(x,'M-7 3 L-3 -9 L4 -11 L8 -1 L4 7 L-3 7 Z',c,1.6);x.fillStyle='rgba(255,255,255,.65)';x.fill(new Path2D('M-3 -9 L4 -11 L1 2 L-3 7 Z'));x.restore()}
      if(n>3){const u=G.bon+2;for(let i=0;i<14;i++){const a=i/14*TAU;line(x,[u+Math.cos(a)*9,Math.sin(a)*9,u+Math.cos(a)*15,Math.sin(a)*15],1.6,i%2?'#ffe14a':'#ff5ad8')}shp(x,`M${u-9} -10 L${u+11} 0 L${u-9} 10 Z`,'#ffe14a',1.7);eyeball(x,u-3,0,4.6,'#17b3ab',.8,0,1.3)}}}};
function rigUnder(x,k,G,r){const h=G.l/2,[a0,a1]=G.ax;
  if(r.w)WARP[k].u(x,G,h,r.w);
  if(r.b>2)sym(x,x=>{for(const a of[a0,a1]){const y=-(G.sy+5);shp(x,`M${a-14} ${y-7} h28 q3 0 3 3 v9 q0 3 -3 3 h-28 q-3 0 -3 -3 v-9 q0 -3 3 -3 Z`,'#25222e',1.7);for(let i=0;i<7;i++)shp(x,`M${a-15.500+i*4.6} ${y-9.4} h2.900 v4.200 h-2.900 Z`,'#4b465c',1)}});
  if(r.g)sym(x,x=>{for(const o of[3.6,0]){const d=`M${a0-9-o} ${-h+3} Q${a0-13-o} ${-h-3-o} ${a0-20} ${-h-3-o} L${a1+10} ${-h-3-o} L${a1-1} ${-h-7-o}`;path(x,d,5,INK);path(x,d,2.6,o?'#ffcf8a':CHROME)}})}
function rigOver(x,k,G,r){const h=G.l/2,[a0,a1]=G.ax;
  if(r.b>1)sym(x,x=>{const L=a0-a1-26;for(let i=0;i<2;i++){const a=a1+13+i*L/2,w=L/2-1.5,p=shp(x,`M${a} ${-h-2} h${w} v7 h${-w} Z`,'#7a869e',1.6);inside(x,p,()=>{x.fillStyle='#9a5a34';x.beginPath();x.arc(a+w*(i?.2:.8),-h+4,4,0,7);x.fill();x.fillStyle='#c3ccda';x.fillRect(a,-h-1.4,w,1.4)});x.fillStyle=INK;for(const[u,v]of[[2,0],[w-2,0],[2,3.4],[w-2,3.4]]){x.beginPath();x.arc(a+u,-h+v,.8,0,7);x.fill()}}});
  if(r.b>3)sym(x,x=>{for(let i=0;i<5;i++){const a=a1+2+i*(a0-a1-4)/4;shp(x,`M${a-4} ${-h+2} L${a-1} ${-h-11} L${a+4} ${-h+2} Z`,i%2?'#ffc93a':'#fff3b0',1.6)}});
  if(r.g>3){const e=G.eng||G.tail+19;sym(x,x=>{for(let i=0;i<3;i++){const d=`M${e-7+i*7} -8 Q${e-8+i*7} ${-h-2} ${e-14+i*7} ${-h-4}`;path(x,d,4.6,INK);path(x,d,2.4,'#ffb86b')}});shp(x,`M${e-12} -9.500 H${e+12} V9.500 H${e-12} Z`,'#3a3f52',1.9);sym(x,x=>{shp(x,`M${e-11} -9 h22 v5.500 h-22 Z`,'#e8382f',1.5);line(x,[e-8,-7.4,e+8,-7.4],1,'#ff9a8a')});for(let i=0;i<4;i++){shp(x,oval(e-7.8+i*5.2,0,2.7,2.9),CHROME,1.2);shp(x,oval(e-7.8+i*5.2,0,1.3,1.4),'#1a1724',.6)}}
  if(r.g>2)sym(x,x=>{const u=(G.bon+G.roof)/2+4,v=-h+5;shp(x,`M${u+4} ${v-2.4} h8 v4.800 h-8 Z`,DCHROME,1.3);shp(x,oval(u,v,6.6,6.6),CHROME,1.7);shp(x,oval(u,v,4,4),'#1a1724',1.2);for(let i=0;i<6;i++){const a=i/6*TAU;line(x,[u,v,u+Math.cos(a)*3.4,v+Math.sin(a)*3.4],1,'#7fd0ff')}});
  if(r.g>1){const b=G.bon-1;shp(x,`M${b-10} -6.500 Q${b} -9.500 ${b+8} -8.500 L${b+11} 0 L${b+8} 8.500 Q${b} 9.500 ${b-10} 6.500 Z`,CHROME,1.7);shp(x,`M${b+2} -6.400 L${b+8.500} -5.600 V5.600 L${b+2} 6.400 Z`,'#1a1724',1.3);for(const y of[-2.900,2.900])shp(x,oval(b+5.300,y,2.1,1.900),'#ff3b30',1);line(x,[b-7,-4,b,-5],1.2,'#fff')}
  if(r.b){const n=G.nose,w=G.nw+5,d=`M${n-7} ${-w} Q${n+6} ${-w} ${n+7} ${-w*.5} L${n+8} 0 L${n+7} ${w*.5} Q${n+6} ${w} ${n-7} ${w}`;for(const q of[-.6,-.2,.2,.6])shp(x,`M${n+6} ${q*w-2.500} L${n+15} ${q*w} L${n+6} ${q*w+2.500} Z`,'#fffaf0',1.4);path(x,d,6.400,INK);path(x,d,3.400,CHROME)}
  if(r.w)WARP[k].o(x,G,h,r.w)}
/* the fourth weird upgrade gives the whole car a glow of its own. Drawn live, under the car */
function drawAura(k,G,t,hot=1){const R0=G.w*.62;for(let i=0;i<14;i++){const a=i/14*TAU+t*(k==='racer'?.9:.5)*(i%2?1:k==='racer'?-1:1),r=R0+Math.sin(t*5+i*1.7)*5;g.save();g.rotate(a);g.translate(r,0);g.scale(hot,hot);
    if(k==='ss')shp(g,'M-9 -8 Q6 -9 18 0 Q6 9 -9 8 Q-3 0 -9 -8 Z',i%2?'#ffd84a':'#ff7a1f',2);
    else if(k==='mower')shp(g,oval(4,0,12,7),i%2?'#ff9ac0':'#fffaf0',2);
    else if(k==='van')shp(g,'M-6 0 Q-6 -9 3 -8 Q9 -6 14 0 Q9 6 3 8 Q-6 9 -6 0 Z',['#ff9ac0','#9cf0cf','#ffe58a'][i%3],2);
    else if(k==='hearse')shp(g,'M-8 -6 Q4 -10 8 -3 Q14 -4 18 2 Q8 10 -8 6 Z',i%2?'#5dff9c':'#b9ffd6',2);
    else shp(g,i%2?'M-7 -8 L10 0 L-7 8 Z':'M-8 0 L0 -8 L8 0 L0 8 Z',['#25f4ee','#ff5ad8','#ffe14a'][i%3],2);g.restore()}}
