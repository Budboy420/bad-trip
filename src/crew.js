/* ---------- Mates: one scoreboard, and their wrecks on your road ---------- */
/* only the website has the scoreboard. Everywhere else this keeps quiet and the game plays the same */
const SITE=window.BT_SITE||null,HOME=window.BT_HOME||'';
let crew=[],crewUp=0;
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(v=>'abcdefghijkmnpqrstuvwxyz23456789'[v%32]||'2').join('');
const me=()=>save.me&&save.me.id?save.me:(save.me={id:rid(10),key:rid(24),n:''});
const tidy=s=>String(s||'').replace(/[^\p{L}\p{N} .'!?&-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14);
const others=()=>SITE?crew.filter(q=>q.id!==me().id):[];
function gotCrew(L){if(!Array.isArray(L))return;crew=L.filter(q=>q&&q.n&&q.km>0).map(q=>({...q,mate:1,k:CARS[q.k]?q.k:'ss',g:{g:0,b:0,w:0,...q.g}}));crewUp=Date.now();try{localStorage.setItem('badtrip-crew',JSON.stringify(crew))}catch(e){}if(S.mode==='board')openBoard();else if(S.mode==='title')titleLine();else if(S.mode==='dead'&&deadLine)deadLine()}
/* send the best run that hasn't gone up yet, and bring everybody else's back */
async function sync(q){if(!SITE)return;if(q&&q.km>=.3&&!(save.unsent&&save.unsent.km>=q.km)){save.unsent=q;store()}const m=me(),u=m.n?save.unsent:null;
  try{const r=u?await fetch(SITE.api,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:m.id,key:m.key,n:m.n,run:u})}):await fetch(SITE.api);if(!r.ok)return;const d=await r.json();if(u&&save.unsent===u){delete save.unsent;store()}gotCrew(d.list)}catch(e){/* no signal. It goes up next time */}}
/* where you are on the big board */
const crewSpot=()=>{const b=save.board[0];return b?others().filter(q=>q.km>b.km).length+1:0};
function titleLine(){const o=others();if(!o.length||S.mode!=='title')return;const top=[...o].sort((a,b)=>b.km-a.km)[0],b=save.board[0],t=b&&b.km>=top.km?'You\u2019re winning. '+top.n+' is on '+kmText(top.km)+'.':top.n+' is winning on '+kmText(top.km)+'.';$('best').lastElementChild.textContent=t;$('best').hidden=false}

/* a name for the wreck. Asked once, after the first run worth writing down */
let nameThen=null;
function askName(then){nameThen=then;S.mode='name';$('nmIn').value=save.me&&save.me.n||'';$('nmGo').disabled=!tidy($('nmIn').value);$('nmNo').textContent=save.me&&save.me.n?'Leave it':'No name';show('name');$('hud').hidden=true;if(!touchy)$('nmIn').focus()}
$('nmIn').oninput=()=>{$('nmGo').disabled=!tidy($('nmIn').value)};
$('nmGo').onclick=()=>{const n=tidy($('nmIn').value);if(!n)return;const m=me(),was=m.n;m.n=n;if(was!==n&&!save.unsent&&save.board[0])save.unsent=save.board[0];store();$('nmIn').blur();sync();const f=nameThen;nameThen=null;f?f():openBoard()};
$('nmNo').onclick=()=>{if(!(save.me&&save.me.n)){save.noName=1;store()}$('nmIn').blur();const f=nameThen;nameThen=null;f?f():openBoard()};
$('nmIn').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'&&!$('nmGo').disabled)$('nmGo').click()});
const needName=()=>SITE&&!(save.me&&save.me.n)&&!save.noName&&save.board.length>0;

/* bragging */
async function brag(b){const q=save.board[0],t=q?'I got '+kmText(q.km)+' in '+CARS[q.k].n+(q.pie?' and ate the pie':q.by?' before '+q.by+' got me':'')+'. Beat that.':'Get in. There\u2019s a pie at the end of it.',url=SITE?SITE.url:HOME;try{if(navigator.share)await navigator.share({title:'Bad Trip',text:t,url});else{await navigator.clipboard.writeText(t+' '+url);b.textContent='Copied'}}catch(e){}}
$('oTell').onclick=e=>brag(e.currentTarget);$('oName').onclick=()=>askName(()=>openBoard());

/* ---------- Taking your progress to the website ---------- */
const b64=a=>btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const pipe=async(a,T,k)=>new Uint8Array(await new Response(new Blob([a]).stream().pipeThrough(new T(k))).arrayBuffer());
async function packSave(){const o={...save};for(const k of['me','unsent','live','noName'])delete o[k];const a=new TextEncoder().encode(JSON.stringify(o));try{return'z'+b64(await pipe(a,CompressionStream,'deflate-raw'))}catch(e){return'j'+b64(a)}}
async function openSave(t){const a=un64(t.slice(1)),o=JSON.parse(new TextDecoder().decode(t[0]==='z'?await pipe(a,DecompressionStream,'deflate-raw'):a));if(!o||typeof o!=='object'||!Array.isArray(o.own)||!o.own.every(k=>CARS[k])||!(o.clone>0))throw 0;return o}
/* the button to go over is a real link, so the phone treats it like one */
async function moveLink(){const a=$('oMove');a.hidden=!HOME||!!SITE;if(a.hidden)return;a.href=HOME+'/#p='+await packSave()}
/* turning up with progress in the link */
async function takeOver(){const m=/^#p=(.+)$/.exec(location.hash);if(!m||!SITE)return;history.replaceState(null,'',location.pathname);let o;try{o=await openSave(m[1])}catch(e){return}
  const use=()=>{const keep={me:save.me,unsent:save.unsent};for(const k in save)delete save[k];Object.assign(save,DEF(),o,keep);if(save.board[0]&&!(save.unsent&&save.unsent.km>save.board[0].km))save.unsent=save.board[0];store();sync();const then=()=>{toTitle();$('tLine').textContent='You made it. Your stuff came with you.'};needName()?askName(then):then()};
  if(save.clone<2&&!save.board.length&&!save.seen)use();else{S.mode='carry';$('cyT').textContent='The link has clone '+o.clone+', '+(o.board[0]?kmText(o.board[0].km)+' best':'no distance yet')+' and '+o.coins+' coins. This phone has clone '+save.clone+', '+(save.board[0]?kmText(save.board[0].km)+' best':'no distance yet')+' and '+(save.coins||0)+' coins.';$('cyGo').onclick=use;$('cyNo').onclick=toTitle;show('carry');$('hud').hidden=true}}
