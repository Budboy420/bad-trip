/* ---------- The scoreboard: a name on every run, and your mates on the same board ---------- */
/* only the website has the shared board. Everywhere else the names stay on this phone */
const SITE=window.BT_SITE||null,WEB=window.BT_HOME||'',RULES=2;
let crew=[],crewUp=0,sending=false,resend=false,crewOld=[];
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(v=>'abcdefghijkmnpqrstuvwxyz23456789'[v%32]||'2').join('');
const me=()=>{const m=save.me||(save.me={n:''});if(!m.id){m.id=rid(10);m.key=rid(24)}return m};
const tidy=s=>String(s||'').replace(/[^\p{L}\p{N} .'!?&-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14);
/* the same person however they type it. The website goes by the same rule */
const who=n=>{const s=String(n||'').toLowerCase();return s.replace(/[^\p{L}\p{N}]/gu,'')||s};
const bestAs=n=>save.board.find(q=>q.nm&&who(q.nm)===who(n));
/* the website's rows are the phone's id, then the name. Yours are already on this phone */
const others=()=>SITE?crew.filter(q=>{const[p,w]=q.id.split('~');return p!==me().id||!!w&&!bestAs(w)}):[];
/* everybody with a name, furthest first: mates, and anyone who has played on this phone */
function people(){const P=others().map(q=>({n:q.n,km:q.km})),seen={};for(const q of save.board){const k=q.nm&&who(q.nm);if(k&&!seen[k]){seen[k]=1;P.push({n:q.nm,km:q.km,k})}}return P.sort((a,b)=>b.km-a.km)}
const asMate=L=>L.filter(q=>q&&q.n&&q.km>0).map(q=>({...q,mate:1,k:CARS[q.k]?q.k:'ss',g:{g:0,b:0,w:0,...q.g}}));
function gotCrew(L,O){if(!Array.isArray(L))return;crew=asMate(L);if(Array.isArray(O)){crewOld=asMate(O);try{localStorage.setItem('badtrip-old',JSON.stringify(crewOld))}catch(e){}}crewUp=Date.now();try{localStorage.setItem('badtrip-crew',JSON.stringify(crew))}catch(e){}if(S.mode==='board')openBoard(null,S.oldB);else if(S.mode==='title')titleLine();else if(S.mode==='dead'&&deadLine)deadLine()}

/* this phone keeps the furthest 25, and the best one from anybody who didn't make it */
function cutBoard(){const seen={};save.board=save.board.sort((a,b)=>b.km-a.km).filter((q,i)=>{const k=q.nm?who(q.nm):'',first=k&&!seen[k];if(k)seen[k]=1;return i<25||first||q===S.last})}
/* the best run under each name waits here until it's on the board */
function toSend(n,q,from,v=RULES){if(!SITE)return;const u=save.up.find(o=>who(o.n)===who(n)&&(o.v||1)===v);if(!u){save.up.push({n,run:q,v,...(from?{from}:{})});return}if(q.km>u.run.km)u.run=q;u.n=n;if(from)u.from=from}
function nameRun(q,n){q.nm=n;me().n=n;cutBoard();if(!(save.sent[who(n)]>=q.km))toSend(n,q)}
/* runs nobody claimed belong to whoever played last, and any best the website hasn't had goes up */
function catchUp(){const n=save.me&&save.me.n,B={};for(const q of save.board){if(q.nm===undefined&&n)q.nm=n;if(q.nm&&!B[who(q.nm)])B[who(q.nm)]=q}for(const k in B)if(!(save.sent[k]>=B[k].km))toSend(B[k].nm,B[k]);delete save.unsent;delete save.noName;store()}
/* puts a spelling mistake right, on every run that has it */
function rename(n){const old=me().n;if(old===n)return;for(const q of save.board)if(q.nm&&who(q.nm)===who(old))q.nm=n;me().n=n;const b=bestAs(n),mine=o=>who(o.n)===who(old),u=save.up.find(o=>mine(o)&&o.v===RULES),u1=save.up.find(o=>mine(o)&&o.v===1),z=(save.old||[]).filter(q=>q.nm&&who(q.nm)===who(old));for(const q of z)q.nm=n;save.up=save.up.filter(o=>!mine(o));delete save.sent[who(old)];if(b)toSend(n,b,u&&u.from||old);if(z[0])toSend(n,z[0],u1&&u1.from||old,1);store()}
/* The game got a lot harder at 2. Distances from before that move to a page of their own, and the board starts again.
   Coins, cars and everything you've unlocked stay where they are */
function newRules(){if(save.rules===RULES)return;save.up=save.up||[];save.sent=save.sent||{};if(save.live){save.board.push({...save.live});delete save.live}
  const had=save.board.length||save.bestKm||save.best;for(const u of save.up)u.v=u.v||1;const n=save.me&&save.me.n,seen={},B=save.board.sort((a,b)=>b.km-a.km);
  for(const q of B){if(q.nm===undefined&&n)q.nm=n;const k=q.nm&&who(q.nm);if(k&&!seen[k]){seen[k]=1;/* anything the old board never got still goes there */if(!(save.sent[k]>=q.km))toSend(q.nm,q,null,1)}}
  save.old=[...(save.old||[]),...B].sort((a,b)=>b.km-a.km).slice(0,25);save.board=[];save.sent={};save.passed=[];save.best=save.bestKm=0;save.rules=RULES;if(had)save.news=1;store()}
/* send whatever is waiting, and bring everybody else's back */
async function sync(){if(!SITE)return;if(sending){resend=true;return}sending=true;let d=null;const m=me();
  try{for(let i=0;i<20&&save.up.length;i++){const u=save.up[0],q=u.run,n=u.n,r=await fetch(SITE.api,{method:'POST',keepalive:true,headers:{'content-type':'application/json'},body:JSON.stringify({id:m.id,key:m.key,n,run:q,from:u.from,v:u.v>1?u.v:undefined})});
      if(r.status===429||r.status>=500)break;if(r.ok){const j=await r.json();if(u.v===RULES){d=j;save.sent[who(n)]=Math.max(save.sent[who(n)]||0,q.km)}}
      if(u.run===q&&u.n===n)save.up=save.up.filter(o=>o!==u);store()}
    if(!d||!d.old&&!crewOld.length){const r=await fetch(SITE.api+'?v='+RULES);if(r.ok)d=await r.json()}}catch(e){/* no signal. It goes up next time */}
  sending=false;if(d)gotCrew(d.list,d.old);if(resend){resend=false;sync()}}
addEventListener('online',()=>sync());
function titleLine(){const o=others();if(!o.length||S.mode!=='title')return;const top=[...o].sort((a,b)=>b.km-a.km)[0],b=save.board[0],t=b&&b.km>=top.km?'You\u2019re winning. '+top.n+' is on '+kmText(top.km)+'.':top.n+' is winning on '+kmText(top.km)+'.';$('best').lastElementChild.textContent=t;$('best').hidden=false}

/* ---------- Whose run was that? Asked at the end of every one, with the last name already in ---------- */
let nmQ=null;
const nmOk=()=>{$('nmGo').disabled=!tidy($('nmIn').value)};
function askName(then,q,fix){nmQ={then,q,fix,t:performance.now(),quiet:0};S.mode='name';Snd.play=false;stick.on=false;in_.drift=0;$('nmIn').value=save.me&&save.me.n||'';nmOk();const i=q?ladder().indexOf(q):-1;
  $('nmT').textContent=fix?'This changes it on every run you\u2019ve put it on.':(i>0?nth(i+1)+' furthest ever. ':i?'':'Further than anyone has ever been. ')+(SITE?'Your mates will drive past this.':'This goes on your wreck.');
  $('nmNo').textContent=fix?'Leave it':'Don\u2019t save';$('nmPic').hidden=!q;nmDraw();show('name');$('hud').hidden=true;if(!touchy){$('nmIn').focus();$('nmIn').select()}}
/* the end of a run, whichever way it went. Under 300 metres isn't worth a sign */
const endRun=(q,then)=>q&&q.km>=.3?askName(then,q):then();
/* the wreck, with the sign it's going to have */
function nmDraw(){const q=nmQ&&nmQ.q;if(!q)return;const c=$('nmPic'),x=c.getContext('2d'),w=TRIPS[CARS[q.k].trip].w,Q=[['#ff7a2a','#ff9d2b','#5a3a2a'],['#7fcf4a','#a8e060','#2f7a34'],['#f58fc0','#ffb0d6','#7fd8b8'],['#24124e','#3b1f78','#1d5a4c'],['#1f1a5a','#3a2f9a','#17b3ab']][w],n=tidy($('nmIn').value)||'Your name',by=q.pie?'Ate the pie':q.by?'Killed by '+q.by:'Went home';
  x.setTransform(1,0,0,1,0,0);x.lineJoin=x.lineCap='round';x.save();night(x,Q[0],Q[1],190,170,24);if(w>2)starry(x,150);shp(x,'M-10 214 Q220 192 650 212 V310 H-10 Z',Q[2],6);shp(x,'M-10 268 Q320 254 650 264 V330 H-10 Z','#2a2a48',6);for(let i=0;i<6;i++)shp(x,`M${14+i*118} 284 h64 v8 h-64 Z`,'#fff1d0',0);
  const p=tinted(carArt(q.k,(q.c-1)%9,'',q.g||{g:0,b:0,w:0}),'#241a30',.38),k=Math.min(262/p.ww,150/p.wh);x.save();x.translate(158,212);x.rotate(-.3);x.fillStyle='rgba(12,10,20,.42)';x.beginPath();x.ellipse(4,16,p.ww*k*.47,p.wh*k*.44,0,0,7);x.fill();x.drawImage(p,-p.ww*k/2,-p.wh*k/2,p.ww*k,p.wh*k);x.restore();
  for(const[u,v,r,a]of[[212,150,15,.8],[228,118,22,.6],[214,80,29,.4],[236,34,37,.24]]){x.globalAlpha=a;x.fillStyle='#8a8498';x.beginPath();x.arc(u,v,r,0,7);x.fill()}x.globalAlpha=1;
  /* long names and long deaths get smaller letters */
  const fit=(t,s,m)=>{x.font='900 '+s+'px "Londrina Solid",sans-serif';const l=x.measureText(t).width;if(l>m)x.font='900 '+Math.floor(s*m/l)+'px "Londrina Solid",sans-serif'};
  line(x,[462,244,462,120],18,INK);line(x,[462,244,462,120],9,'#c07c3f');x.save();x.translate(462,94);x.rotate(-.025);shp(x,'M-158 -76 H158 V72 H-158 Z','#7fd0ff',7);x.fillStyle=INK;x.textAlign='center';x.textBaseline='middle';fit(n,54,290);x.globalAlpha=tidy($('nmIn').value)?1:.4;x.fillText(n,0,-40);x.globalAlpha=1;fit(kmText(q.km),38,290);x.fillText(kmText(q.km),0,8);fit(by,27,290);x.fillText(by,0,46);x.restore();x.restore();c.setAttribute('aria-label',CARS[q.k].n+', wrecked, with a sign: '+n+', '+kmText(q.km)+', '+by)}
/* taps in the first half second are thumbs still driving */
function nmDone(n){const o=nmQ;if(!o||performance.now()-o.t<450)return;nmQ=null;$('nmIn').blur();if(n&&o.fix)rename(n);else if(n)nameRun(o.q,n);else if(!o.fix&&o.q===S.last)o.q.nm='';catchUp();sync();o.then()}
$('nmIn').oninput=()=>{nmOk();nmDraw()};$('nmGo').onclick=()=>{const n=tidy($('nmIn').value);if(n)nmDone(n)};$('nmNo').onclick=()=>nmDone('');
/* so are keys, until you let go of the driving ones for a moment */
$('nmIn').addEventListener('keydown',e=>{e.stopPropagation();const now=performance.now(),d=KEYS[e.code]||e.code==='KeyE';if(nmQ&&(now-nmQ.t<700||d&&now<nmQ.quiet)||e.repeat&&e.key.length===1){e.preventDefault();if(d&&nmQ)nmQ.quiet=now+400;return}if(e.key==='Enter')$('nmGo').click();else if(e.key==='Escape')$('nmNo').click()});

/* bragging */
async function brag(b){const q=save.me&&save.me.n&&bestAs(save.me.n)||save.board[0],t=q?'I got '+kmText(q.km)+' in '+CARS[q.k].n+(q.pie?' and ate the pie':q.by?' before '+q.by+' got me':'')+'. Beat that.':'Get in. There\u2019s a pie at the end of it.',url=SITE?SITE.url:WEB;try{if(navigator.share)await navigator.share({title:'Bad Trip',text:t,url});else{await navigator.clipboard.writeText(t+' '+url);b.textContent='Copied'}}catch(e){}}
$('oTell').onclick=e=>brag(e.currentTarget);$('oName').onclick=()=>askName(()=>openBoard(),bestAs(me().n),true);

/* ---------- Taking your progress to the website ---------- */
const b64=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(a,T,k)=>new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new T(k))).arrayBuffer());
async function packSave(){const o={...save,board:save.board.slice(0,12),old:(save.old||[]).slice(0,12),nick:save.me&&save.me.n||''};for(const k of['me','up','sent','unsent','live','noName'])delete o[k];const a=new TextEncoder().encode(JSON.stringify(o));try{return'z'+b64(await pipe(a,CompressionStream,'deflate-raw'))}catch(e){return'j'+b64(a)}}
async function openSave(t){const a=un64(t.slice(1)),o=JSON.parse(new TextDecoder().decode(t[0]==='z'?await pipe(a,DecompressionStream,'deflate-raw'):a));if(!o||typeof o!=='object'||!Array.isArray(o.own)||!o.own.every(k=>CARS[k])||!(o.clone>0))throw 0;return o}
/* the button to go over is a real link, so the phone treats it like one */
async function moveLink(){const a=$('oMove');a.hidden=!WEB||!!SITE;if(a.hidden)return;a.href=WEB+'/#p='+await packSave()}
/* turning up with progress in the link */
async function takeOver(){const m=/^#p=(.+)$/.exec(location.hash);if(!m||!SITE)return;history.replaceState(null,'',location.pathname);let o;try{o=await openSave(m[1])}catch(e){return}
  const use=()=>{const keep={me:save.me,up:save.up,sent:save.sent};for(const k in save)delete save[k];Object.assign(save,DEF(),o,keep);if(!me().n)me().n=tidy(o.nick);delete save.nick;newRules();const then=()=>{toTitle();$('tLine').textContent='You made it. Your stuff came with you.'};if(save.board[0]&&!me().n)askName(then,save.board[0]);else{catchUp();sync();then()}};
  if(save.clone<2&&!save.board.length&&!save.seen)use();else{S.mode='carry';$('cyT').textContent='The link has clone '+o.clone+', '+(o.board[0]?kmText(o.board[0].km)+' best':'no distance yet')+' and '+o.coins+' coins. This phone has clone '+save.clone+', '+(save.board[0]?kmText(save.board[0].km)+' best':'no distance yet')+' and '+(save.coins||0)+' coins.';$('cyGo').onclick=use;$('cyNo').onclick=toTitle;show('carry');$('hud').hidden=true}}
