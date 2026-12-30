/* ---------- Helpers, saved progress and everything you might want to tweak ---------- */
const TAU=Math.PI*2,R=Math.random,hyp=Math.hypot,$=id=>document.getElementById(id);
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+R()*(b-a),pick=a=>a[R()*a.length|0];
const angd=(a,b)=>{let d=(a-b)%TAU;return d>Math.PI?d-TAU:d<-Math.PI?d+TAU:d};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,touchy=matchMedia('(pointer: coarse)').matches;
const DEF=()=>({clone:1,best:0,wins:0,mute:false,seen:false,coins:null,own:['ss'],car:'ss',found:[],
  rig:{},board:[],passed:[],slices:[],thurs:1,nums:true,bestKm:0,shed:{},riders:{},ridQ:[],lifts:0,moves:0,junk:[],dash:[],paints:[],paint:{},km:{},list:[],did:[],n:0,fused:[],tix:1,bins:0,stubs:0,depth:0,boost:0,open:[],met:false,passM:{},up:[],sent:{}}),save=DEF();
try{Object.assign(save,JSON.parse(localStorage.getItem('badtrip')||'{}'))}catch(e){}
const store=()=>{try{localStorage.setItem('badtrip',JSON.stringify(save))}catch(e){}};

const BOSS_AT=150;            // seconds of driving before Custody Battle
const FAM={tech:'#a8e81e',flesh:'#f0648f',holy:'#f5b52b',hell:'#ff6a3a',net:'#7fd0ff',part:'#c3ccda'};
/* Weapons bolt onto one of six spots, one weapon per spot. m: spot, f: flavour, d: what levels 1 to 3 do,
   k: the part that unlocks the final form, fn and fd: the final form's name and what it does */
const SPOTS={roof:'Roof',bonnet:'Bonnet',nose:'Nose',sides:'Sides',tail:'Tail',sky:'Sky'};
const WEAPONS={
  guns:{m:'bonnet',f:'tech',n:'Twin guns',d:['Two barrels that pick their own targets.','They fire faster.','Shots punch through one demon into the next.'],k:'blower',fn:'Gatling choir',fd:'Six barrels. It sings while it fires.'},
  tesla:{m:'bonnet',f:'tech',n:'Tesla blower',d:['The supercharger zaps anything that gets close.','Zaps twice as many.','Zaps further and harder.'],k:'battery',fn:'Thunderhead',fd:'Your own storm cloud. Every zap jumps to two more demons.'},
  rail:{m:'roof',f:'tech',n:'Railgun',d:['Fires straight through everything in a line.','Fires a lot faster.','Fires two at once.'],k:'battery',fn:'Storm rail',fd:'Three beams, with lightning wherever they land.'},
  llama:{m:'roof',f:'net',n:'Support llama',d:['Shoots lasers from his eyes. Offers no support.','Shoots more often.','Will not stop shooting.'],k:'blower',fn:'Llama breakdown',fd:'He has stopped coping. The lasers never switch off.'},
  teeth:{m:'nose',f:'flesh',n:'Teeth',d:['The bumper bites. Ramming hits harder and heals you.','Bigger teeth, bigger feed.','It is always hungry.'],k:'cage',fn:'The Maw',fd:'Lunges by itself, drags them in and eats them.'},
  horns:{m:'nose',f:'hell',n:'Horns',d:['Nothing hurts you mid-boost, and whatever you hit explodes.','Bigger explosions.','Enormous explosions.'],k:'nitro',fn:'Hell bull',fd:'Boosts blow up everything on the way, and every kill keeps the boost going.'},
  eyes:{m:'nose',f:'flesh',n:'Extra eyes',d:['Your headlights blink, then start spitting homing tears.','One more eye.','Far too many eyes.'],k:'magnet',fn:'All-seeing',fd:'Nine eyes. The tears go through things and keep hunting.'},
  tent:{m:'sides',f:'flesh',n:'Tentacles',d:['They slap anything near the car.','Another tentacle, and they hit harder.','Much longer tentacles.'],k:'magnet',fn:'Kraken',fd:'Grabs demons and throws them at other demons.'},
  blades:{m:'sides',f:'tech',n:'Wheel blades',d:['A saw on every wheel. The faster you go, the harder they cut.','Bigger saws.','Sharper saws.'],k:'cage',fn:'The Mulcher',fd:'The saws fly off, cut everything up and come back.'},
  fire:{m:'tail',f:'hell',n:'Hellfire exhaust',d:['Sliding and boosting leave a trail of fire.','Burns for longer.','Burns much hotter.'],k:'fuel',fn:'Lake of fire',fd:'The fire never stops, and it spreads.'},
  jet:{m:'tail',f:'tech',n:'Jet turbine',d:['Faster car, longer boosts, and boosting cooks whatever is behind you.','Faster again.','Stupidly fast.'],k:'nitro',fn:'Afterlife burner',fd:'The flame is always on, and twice as long.'},
  pies:{m:'tail',f:'net',n:'Hot pies',d:['Drops pies behind you. They explode. Not for eating.','Drops them faster.','Bigger pies, bigger bang.'],k:'fuel',fn:'Family pack',fd:'Every pie bursts into four more pies.'},
  tramp:{m:'roof',f:'net',n:'Runaway trampoline',s:'trampoline',d:['Bounces across the paddock and fires demons into the sky. They land on each other.','Two trampolines.','Bigger trampolines, higher demons.'],k:'wing',fn:'Gale warning',fd:'Every trampoline in the street is loose.'},
  cat:{m:'roof',f:'net',n:'A cat',s:'cat',lock:'bin2',d:['A British blue. She does nothing, then a giant paw comes out of the sky.','She does it more often.','Both paws.'],k:'lucky',fn:'Nine lives',fd:'Paw after paw after paw. Nothing stays on the table.'},
  doof:{m:'bonnet',f:'tech',n:'Doof box',d:['Every beat hurts demons and shoves them back.','Louder.','Every fourth beat is the drop.'],k:'battery',fn:'Noise complaint',fd:'Every beat is the drop, and it flattens anything they throw at you.'},
  vac:{m:'nose',f:'tech',n:'Shop vac',s:'vac',d:['Sucks up whatever is in front, then fires it back out.','Sucks harder, from further away.','Fires the whole bag at once.'],k:'magnet',fn:'Event horizon',fd:'There is a black hole in the bag, and it gets out.'},
  jandal:{m:'sides',f:'net',n:'Jandals',lock:'errand3',d:['Slaps a demon and comes back, like Mum\u2019s used to.','Two at a time.','They bounce between demons on the way.'],k:'lucky',fn:'Jandal of judgement',fd:'One enormous jandal, from above. You can hear it coming.'},
  bins:{m:'sides',f:'net',n:'Wheelie bins',d:['They roll off, swallow demons and get bigger.','Two bins.','They burst when they stop.'],k:'blower',fn:'Bin day',fd:'The whole street\u2019s bins, twice as often.'},
  ball:{m:'tail',f:'hell',n:'Wrecking ball',lock:'cone12',d:['It hangs off a chain behind you. Slide to swing it.','Heavier.','Longer chain.'],k:'cage',fn:'Caravan of doom',fd:'You are towing a caravan. It is on fire.'},
  ufo:{m:'sky',f:'tech',n:'Rental UFO',s:'UFO',lock:'shroom3',d:['Beams demons up, then drops them on their mates.','Takes two at once.','Drops them much harder.'],k:'nitro',fn:'Mothership',fd:'Takes a whole crowd at a time.'},
  halo:{m:'sky',f:'holy',n:'Halo',d:['A burning halo circles the car and blocks shots.','A second halo.','A third halo.'],k:'wing',fn:'Ophanim',fd:'Two rings of burning eyes, turning opposite ways.'},
  pigeon:{m:'sky',f:'net',n:'Gym pigeon',d:['A pigeon with arms takes your side.','He brought a mate.','They brought the whole gym.'],k:'wing',fn:'Archpigeon',fd:'They have become one very large, very holy pigeon.'}};
/* What a weapon brings to the microwave: the word it puts on the front, and what every hit does as well */
const FLAVOUR={guns:['Loaded','sprays bullets everywhere'],tesla:['Electric','zaps three more demons'],rail:['Hypersonic','fires a beam through the lot'],llama:['Supportive','summons a small llama with lasers'],
  teeth:['Toothy','takes a bite and heals you'],horns:['Furious','explodes'],eyes:['Weepy','cries homing tears'],tent:['Clingy','grabs the demon and throws it'],blades:['Serrated','throws out a saw'],
  fire:['Flaming','leaves a fire behind'],jet:['Turbo','blasts everything backwards'],pies:['Half-baked','drops an exploding pie'],halo:['Holy','lets off a ring of light'],pigeon:['Swole','calls in a pigeon to punch it'],
  tramp:['Bouncy','bounces the demon into the sky'],cat:['Unbothered','brings down a giant paw'],doof:['Bassy','drops the bass'],vac:['Greedy','opens a small black hole'],jandal:['Slappy','throws a jandal'],
  bins:['Rubbish','rolls out a wheelie bin'],ball:['Heavy','lands like a wrecking ball'],ufo:['Alien','gets the demon beamed up and dropped']};
/* the figures behind every weapon at levels 1, 2, 3 and final. d: damage each hit, t: seconds between goes, n: how many at once, a: reach,
   c: it hurts all the time, so d is damage a second, w: cooking it makes it reach further, p: measured damage a second in a crowd */
const NUM={
  guns:{d:[12,13.5,15.5,17],t:[.21,.17,.145,.06],a:[570,570,570,570],p:[55,70,165,505]},
  tesla:{d:[24,26,30,34],t:[.85,.85,.85,.85],n:[3,5,7,9],a:[200,215,260,315],w:1,p:[45,80,150,500]},
  rail:{d:[36,36,40,46],t:[1.55,1.05,1.05,.95],n:[1,1,2,3],a:[1000,1000,1000,1000],p:[125,180,350,675]},
  llama:{d:[32,32,34,32],t:[2,1.3,.7,.09],n:[1,1,1,2],a:[540,540,540,520],w:1,p:[85,140,250,395]},
  teeth:{d:[64,110,190,210],a:[60,60,60,290],p:[55,85,105,575]},
  horns:{d:[36,58,92,104],a:[85,115,155,155],w:1,p:[150,200,305,465]},
  eyes:{d:[20,22,26,17],t:[.8,.8,.8,.8],n:[2,3,5,9],a:[420,420,420,480],p:[50,80,150,570]},
  tent:{d:[22,24,30,26],t:[.42,.42,.42,.5],n:[4,5,6,8],a:[112,122,168,205],w:1,p:[70,100,215,1040]},
  blades:{d:[18,22,38,46],t:[.15,.15,.15,.15],a:[21,27,28,31],one:1,w:1,p:[50,80,155,635]},
  fire:{d:[18,22,40,46],c:1,p:[165,235,390,920]},
  jet:{d:[220,280,340,460],c:1,a:[230,245,260,430],w:1,p:[105,130,160,425]},
  pies:{d:[38,46,70,78],t:[1.3,.98,.92,.95],a:[86,92,120,120],w:1,p:[135,200,405,750]},
  tramp:{d:[14,18,32,48],t:[3,2.5,2.4,.95],n:[1,2,2,2],a:[380,380,380,380],p:[140,235,450,715]},
  cat:{d:[32,36,46,72],t:[2.4,1.65,1.65,.42],n:[1,1,2,1],a:[480,480,480,480],p:[155,280,525,1175]},
  doof:{d:[14,18,20,54],t:[.53,.53,.53,.53],a:[136,160,170,268],one:1,w:1,p:[70,125,335,885]},
  vac:{d:[40,42,52,40],t:[.24,.24,.8,.8],n:[1,1,4,6],a:[185,225,245,255],w:1,p:[65,125,190,925]},
  jandal:{d:[46,46,32,27],t:[.98,.94,.94,.9],n:[1,2,2,3],a:[470,470,470,470],p:[50,90,250,1150]},
  bins:{d:[24,26,30,42],t:[2.4,2.3,2.2,1.1],n:[1,2,2,2],a:[400,400,400,400],p:[100,250,320,670]},
  ball:{d:[75,100,150,300],t:[.4,.4,.4,.4],a:[106,115,156,153],w:1,p:[100,145,175,395]},
  ufo:{d:[30,30,48,72],t:[1.55,1.45,1.35,1.6],n:[1,2,2,9],a:[430,430,430,430],p:[130,280,425,1060]},
  halo:{d:[38,38,52,52],t:[.27,.27,.27,.27],n:[1,2,3,10],a:[98,98,98,158],one:1,w:1,p:[45,110,190,520]},
  pigeon:{d:[50,52,74,100],t:[.5,.5,.5,1.15],n:[1,2,3,1],a:[350,350,350,520],p:[45,95,175,745]}};
/* the colour each one turns a cooked weapon, and what it is worth as an ingredient */
const FC={guns:'#ffe14a',tesla:'#a8ff3e',rail:'#c98aff',llama:'#ff3b30',teeth:'#ff9ac0',horns:'#ff6a3a',eyes:'#7fd0ff',tent:'#f0648f',blades:'#e9eef5',fire:'#ff7a2a',jet:'#8a6bff',pies:'#f0a83a',tramp:'#4f9aff',cat:'#a8b8d3',doof:'#ff5a9a',vac:'#b06bff',jandal:'#3fc2ff',bins:'#5fd06a',ball:'#c3ccda',ufo:'#c8ff5a',halo:'#ffd84a',pigeon:'#d8dfea'};
const PAYP={guns:235,tesla:270,rail:360,llama:425,teeth:225,horns:505,eyes:235,tent:410,blades:305,fire:695,jet:340,pies:495,tramp:380,cat:550,doof:410,vac:635,jandal:215,bins:335,ball:360,ufo:390,halo:545,pigeon:210};
/* Parts make everything else better. Four fit on a car, or five with the right thing from the shed. */
const PARTS={
  blower:{n:'Bigger blower',d:['Weapons fire 12% faster.','Weapons fire 24% faster.','Weapons fire 36% faster.']},
  battery:{n:'Truck battery',d:['Weapons reach 15% further.','Weapons reach 30% further.','Weapons reach 45% further.']},
  cage:{n:'Roll cage',d:['25 more health.','Another 25 health.','Another 25 health.']},
  nitro:{n:'Nitrous',d:['Slides charge faster and boosts last longer.','Faster charge, longer boost.','Even faster, even longer.']},
  fuel:{n:'Dodgy fuel',d:['Weapons hit 12% harder.','Weapons hit 24% harder.','Weapons hit 36% harder.']},
  magnet:{n:'Big magnet',d:['Goo and coins come to you from further away.','Further again.','You barely have to steer.']},
  wing:{n:'One good wing',d:['Blocks one hit completely, then grows back.','Grows back faster.','Grows back almost straight away.']},
  lucky:{n:'Lucky undies',d:['One hit in twelve does triple damage.','One hit in six does triple damage.','One hit in four does triple damage.']}};

/* ---------- Between runs ---------- */
/* The shed: bought with coins, kept for good. c: what each level costs */
const SHED={
  panels:{n:'Thicker panels',d:'10 more health each time.',c:[15,35,70,120,200]},
  motor:{n:'Hotter tune',d:'Weapons hit 5% harder each time.',c:[20,50,100,170,260]},
  tyres:{n:'New tyres',d:'Faster, and they grip better.',c:[25,70,150]},
  scoop:{n:'Bigger scoop',d:'Goo and coins come to you from further away.',c:[15,45,100]},
  change:{n:'Loose change',d:'10% more coins each time.',c:[30,80,160,280]},
  shuffle:{n:'Sticky fingers',d:'One more shuffle every run.',c:[30,110]},
  bins:{n:'Bigger chilly bins',d:'Better odds of extra stuff inside.',c:[40,120,240]},
  dash:{n:'Longer dash',d:'Room for a third bit of junk.',c:[150]},
  start:{n:'Head start',d:'Your first weapon starts a level higher.',c:[160]},
  part:{n:'Fifth part spot',d:'Room for one more part.',c:[220]},
  card:{n:'Fourth card',d:'One more card to pick from.',c:[320]},
  spare:{n:'Spare clone',d:'Once a run, the next clone steps straight in.',c:[380]}};
const shed=k=>save.shed[k]||0,partSpots=()=>4+shed('part');
/* Dash junk: found in chilly bins, scratchies and Mum's list. Two fit on the dash, or three */
const JUNK={
  dice:{n:'Fuzzy dice',d:'One hit in ten does triple damage.'},
  nod:{n:'Nodding llama',d:'Llamas can\u2019t hurt you. He put a word in.'},
  pine:{n:'Air freshener',d:'Demons slow down when they get close. So would you.'},
  hula:{n:'Hula demon',d:'Sliding slowly heals you.'},
  nana:{n:'Nana\u2019s seat cover',d:'30 more health. Itchy.'},
  rego:{n:'Expired rego',d:'You go 12% faster, but more demons turn up.'},
  ticket:{n:'Unpaid ticket',d:'Every big boost pays you a coin.'},
  boot:{n:'Lucky gumboot',d:'Chilly bins always have one more thing in them.'},
  half:{n:'Half a pie',d:'Pies heal twice as much. Don\u2019t ask who had the other half.'},
  bumper:{n:'Bumper sticker',d:'\u201cMy other car is also haunted.\u201d A ghost drives with you.'},
  crystal:{n:'Nana\u2019s crystal',d:'Mushrooms last twice as long.'},
  nav:{n:'Confused sat nav',d:'Shows you where the mushrooms are. Goes via Gore.'},
  egg:{n:'Old egg',d:'Hatches partway through the run and upgrades something.'}};
const has=k=>save.dash.includes(k);
const PAINTS={cow:'Cow print',tiger:'Tiger',flame:'Hot rod flames',tartan:'Tartan',melon:'Watermelon',galaxy:'Galaxy',gold:'Solid gold'};
/* ---------- Car levels ---------- */
/* km on the clock for level 2 and up. Every level hands you a spanner, and a spanner bolts one thing on for good */
const LEVELS=[1.5,4,7.5,12,17,23,30,38,47,57,68,80];
const carLv=k=>1+LEVELS.filter(v=>(save.km[k]||0)>=v).length,spanners=k=>{const r=rigOf(k);return Math.max(0,carLv(k)-1-r.g-r.b-r.w)};
const RIG={
  g:{n:'Engine',u:[['Side pipes','Weapons hit 8% harder. They spit fire.'],['Shaker scoop','Faster car, longer boosts.'],['Twin turbos','Weapons fire 10% faster.'],['A second engine','Weapons hit 15% harder, and every boost starts with a bang.']]},
  b:{n:'Body',u:[['Bullbar','15 more health, and ramming hits 30% harder.'],['Armour plates','Everything hurts you 12% less.'],['Monster tyres','Better grip, 15 more health, and ramming barely slows you down.'],['Spikes','Whatever touches you gets hurt back. Once every 12 seconds a hit bounces off.']]},
  w:{ss:[['It can see','You wind up twice as fast.'],['Veins','Getting hit only lets half of it out.'],['Third eye','Past halfway, the car starts picking its own targets.'],['Full send','At full power, six seconds of double speed and nothing can hurt you.']],
    mower:[['Toadstools','Mushrooms come up where you have mown. They explode.'],['The catcher','Mowing heals you. The catcher is hungry too.'],['A gnome','He came with the mower. He throws spades.'],['Compost','Flowers grow out of whatever you flatten. They bite.']],
    van:[['Sprinkles','Sugar rushes last twice as long.'],['Two more scoops','Brain freeze reaches further and bites harder.'],['Icing','No more crash after a sugar rush.'],['Unicorn','Frozen things shatter, and the bits hurt.']],
    hearse:[['Candles','The dead stay up twice as long.'],['Ribs','Twice as many of them can work for you.'],['The passenger','He\u2019s awake. He grabs anything that gets close.'],['Not today','Once a run, dying doesn\u2019t take.']],
    racer:[['Underglow','One more copy of you.'],['A bigger wing','Your copies hit 60% harder.'],['Crystals','Your copies can shoot.'],['Main character','Boost, and every copy blows up and comes straight back.']]}};
const rigList=k=>[['g','Engine',RIG.g.u],['b','Body',RIG.b.u],['w','Weird',RIG.w[k]]];
/* Mum's list. k: what is counted, n: how many, one: has to happen in a single run, best: a high score rather than a total.
   r: the reward. c coins, t scratchies, b chilly bins, j dash junk, p paint, w a new weapon */
const ERRANDS=[
  {id:'kill60',t:'Hi love since your out can you run over 60 of those demons. Ta x',k:'kill',n:60,one:1,r:{c:15,t:1}},
  {id:'move2',t:'Do that big thing your car does. Twice. I want to hear it from here',k:'move',n:2,r:{c:20,t:1}},
  {id:'ride1',t:'Theres someone thumbing a lift by the paddock love. Dont be rude',k:'ride',n:1,r:{c:20,b:1}},
  {id:'cone12',t:'Council left cones everywhere again. Knock over 12 for me',k:'cone',n:12,r:{w:'ball'}},
  {id:'bin2',t:'Someones left chilly bins out in the sun. Open 2 and check on the milk',k:'bin',n:2,r:{w:'cat'}},
  {id:'errand3',t:'Your doing so well. Get 3 things done off my list and Ill post you something',k:'errand',n:3,r:{w:'jandal'}},
  {id:'shroom3',t:'Pick me up 3 mushrooms. Not the normal ones',k:'shroom',n:3,r:{w:'ufo'}},
  {id:'slide3',t:'Nigel next door reckons you cant hold a slide for 3 seconds',k:'slide',n:3,best:1,r:{c:20,t:1}},
  {id:'fuse1',t:'Put two things in the microwave. NOT the cat',k:'fuse',n:1,r:{j:1}},
  {id:'cam2',t:'Smile for the speed camera twice. I want one for the fridge',k:'cam',n:2,r:{t:2}},
  {id:'final1',t:'You never finish anything. Make a final form',k:'final',n:1,r:{b:1}},
  {id:'pie4',t:'Your skin and bone. Eat 4 pies',k:'pie',n:4,r:{c:25}},
  {id:'streak60',t:'60 demons in a row please. No stopping for a breather',k:'streak',n:60,best:1,r:{p:1}},
  {id:'pass2',t:'Darren AND your nana got further than you. No pressure love',k:'pass',n:2,r:{c:30,t:1}},
  {id:'mini1',t:'Theres a wizard by the letterbox cheating at rock paper scissors. Have a word',k:'mini',n:1,r:{b:1}},
  {id:'sheep6',t:'Kick some sheep at them. Gently. 6 will do',k:'sheep',n:6,r:{c:25,t:1}},
  {id:'boss1',t:'Someones waiting for you at the end of the road. Dont be late',k:'boss',n:1,r:{c:30}},
  {id:'lift3',t:'Drop 3 people off happy. Happy love, not just alive',k:'lift',n:3,r:{j:1}},
  {id:'pigeon14',t:'Them pigeons went on my washing. 14 of them please',k:'pigeon',n:14,r:{b:1}},
  {id:'scratch3',t:'Do 3 scratchies for me I havent got my glasses',k:'scratch',n:3,r:{b:1}},
  {id:'cones2',t:'Do 2 of those cone runs start to finish',k:'conerun',n:2,r:{c:35}},
  {id:'coin60',t:'Your cousin Darren made 60 coins in one go. Just saying',k:'coin',n:60,one:1,r:{p:1}},
  {id:'level3',t:'Uncle Ray says that car just needs a good run. Get one to level 3',k:'level',n:3,best:1,r:{p:1}},
  {id:'win1',t:'Where is this pie. I put the jug on an hour ago',k:'win',n:1,r:{c:50,j:1}},
  {id:'gold2',t:'Always be polite to the manager. Joking. Flatten 2',k:'gold',n:2,r:{b:1}},
  {id:'clean30',t:'30 seconds without a scratch on that car. I believe in you',k:'clean',n:30,best:1,r:{c:30}},
  {id:'fuse5',t:'Make 5 different things in the microwave and write them down',k:'newfuse',n:5,r:{j:1}},
  {id:'dragon1',t:'Theres a dragon doing breath tests by the shops. Sort him out',k:'dragon',n:1,r:{p:1,c:40}},
  {id:'slice3',t:'Dont fill up on pie before your tea. 3 slices is plenty',k:'slice',n:3,r:{c:60,j:1}},
  {id:'deep2',t:'Dont eat the pie straight away. Keep driving and see what happens',k:'deep',n:2,best:1,r:{j:1}},
  {id:'kill500',t:'500 demons in one go. Make a day of it',k:'kill',n:500,one:1,r:{c:60,b:1}},
  {id:'final3',t:'3 final forms on the one car. Show off',k:'finals',n:3,best:1,r:{c:50,t:2}}];
/* when that lot is done she just keeps texting */
const MORE=[['kill','{n} more demons love. They keep coming back',[300,450,600]],['cone','{n} cones. Honestly the council',[30,45,60]],['bin','Check {n} more chilly bins',[4,6,8]],['pigeon','{n} pigeons. My sheets were white',[25,35,50]],['fuse','Microwave {n} things. Its your turn to cook',[3,4,5]],['sheep','{n} sheep. They like it',[12,18,24]]];
/* Cars. top: speed, grip and slide: how it holds the road, turn and spin: steering normally and mid-slide.
   geo says where things bolt on, measured from the middle of the car with the nose pointing right */
const CARS={
  ss:{n:'The 402',trip:'power',price:0,start:'guns',d:'Big blower, terrible economy, good at everything.',q:'Every kill winds you up and you hit harder. Getting hit lets it all out.',top:560,grip:6.4,slide:1.45,turn:3.05,spin:4.3,hp:100,size:1.12,
    geo:{w:104,l:40,h:31,r:17,nose:50,nw:13.5,eye:44,bon:27,roof:-11,ax:[27,-28],sy:17,tail:-53,wing:-10,pipes:1}},
  mower:{n:'Stolen mower',trip:'field',price:50,start:'blades',d:'Tiny and quick. The demons want it back.',q:'Cutting through paddocks gives you goo.',top:640,grip:7.4,slide:1.7,turn:3.9,spin:5.1,hp:70,size:1.15,
    geo:{w:66,l:42,h:15,r:17,nose:32,nw:10,eye:30,bon:14,roof:-13,ax:[19,-20],sy:18,tail:-34,wing:-12}},
  van:{n:'Ice cream van',trip:'sugar',price:90,start:'pies',d:'The jingle drags every demon nearby straight at you.',q:'Anything close gets brain freeze. Enough goo sets off a sugar rush.',top:505,grip:5.7,slide:1.35,turn:2.85,spin:3.9,hp:135,size:1.12,
    geo:{w:100,l:50,h:27,r:22,nose:49,nw:17,eye:46,bon:38,roof:-4,ax:[29,-30],sy:22,tail:-51,wing:-8}},
  hearse:{n:'Hearse',trip:'guilt',price:140,start:'halo',lv:2,ram:1.3,d:'Slow, heavy and very hard to kill. Goes through demons, not around them.',q:'Some of the demons you flatten get back up and work for you.',top:480,grip:5.3,slide:1.3,turn:2.65,spin:3.7,hp:140,size:1.08,
    geo:{w:128,l:43,h:43,r:18,nose:62,nw:14,eye:58,bon:40,roof:-16,ax:[37,-36],sy:18,tail:-65,wing:-12}},
  racer:{n:'Boy racer',trip:'ego',price:220,start:'doof',d:'Extremely fast. He will tell you about it.',q:'Copies of you follow behind and run things over.',top:625,grip:6.9,slide:1.65,turn:3.3,spin:4.7,hp:95,size:1.1,
    geo:{w:100,l:44,h:30,r:17.5,nose:49,nw:15,eye:45,bon:29,roof:-6,ax:[29,-26],sy:19,tail:-51,wing:-22}}};
/* ---------- Every car is a different kind of trip ---------- */
/* w: which world gets painted. foes: who else turns up, how many seconds in, and how often. boss: who is waiting at the end */
const TRIPS={
  power:{w:0,c:'#ffc93a',n:'Power trip',d:'Everything is melting and you are in charge of it.',boss:'duel',foes:[['pigeon',45,.12],['lob',56,.14],['wiz',36,.10],['wheel',92,.05]]},
  field:{w:1,c:'#a8e81e',n:'Field trip',d:'The grass is enormous. So is whatever lives in it.',boss:'possum',foes:[['possum',8,.28],['gnome',32,.12],['pigeon',60,.05],['lob',70,.08]]},
  sugar:{w:2,c:'#ff9ac0',n:'Sugar trip',d:'It all tastes amazing. Whatever you do, keep moving.',boss:'fossil',foes:[['gummy',7,.30],['mimic',40,.035],['lob',58,.10],['wiz',80,.05]]},
  guilt:{w:3,c:'#b9a2ff',n:'Guilt trip',d:'Everyone you ever ran over is out here somewhere.',boss:'dragon',foes:[['ghost',8,.28],['possum',40,.12],['lob',56,.10],['wheel',90,.05]]},
  ego:{w:4,c:'#7ff5ff',n:'Ego trip',d:'The beings have been expecting you. They love your work.',boss:'ego',foes:[['wheel',14,.09],['wiz',28,.12],['mimic',60,.03],['pigeon',70,.05]]}};
const DEFECTS=[ // each clone after the first comes back a bit wrong
  {n:'Bread wheels',d:'Less grip, more health. Smells amazing.',f:()=>{mods.grip=.7;mods.hp=25}},
  {n:'Engine in upside down',d:'Faster, but you dent easier.',f:()=>{mods.top=1.14;mods.hp=-15}},
  {n:'Eyes in early',d:'You start with Extra eyes. They start with opinions.',spot:'nose',f:()=>give('eyes')},
  {n:'Horn stuck on',d:'More demons turn up, and they drop more goo.',f:()=>{mods.spawn=1.25;mods.goo=1.35}},
  {n:'Wrong fluids',d:'Boosts last longer. So does the smell.',f:()=>{mods.boost=1.45}},
  {n:'Shrunk in the wash',d:'Smaller car. Harder to hit, hits softer.',f:()=>{mods.size*=.8;mods.dmg=.88}},
  {n:'Someone else\u2019s pigeon',d:'You start with a gym pigeon. He thinks you are Darren.',spot:'sky',f:()=>give('pigeon')}];
const CLONES={2:'They think the car is the animal and you are a parasite living in it. They put you back in to be polite.',3:'The other specimens are starting to recognise you.',4:'You remember the pie. You no longer remember your name.',5:'The llama nodded at you this time.',6:'There is a shelf of you. You have seen it.',7:'What if the first one was a clone too?',8:'They have stopped writing these down.'};
/* and after that */
const LATER=['This one came out holding a mushroom.','They asked what the car wanted. They did not ask you.','The jacket doesn\u2019t come off any more.','You can taste pie. You haven\u2019t had any pie.','It is still Thursday. You checked.','They say you\u2019ve been standing in the queue for a while. What queue?','One of the others waved. He was wearing your face.','Somebody in the next tank keeps asking for an ice cream.'];
/* who is waiting at the end of each trip. warn: what you hear just before, tip: how to beat them */
const BOSSES={
  duel:{n:'Custody Battle',q:'She wants your soul. He wants your diff.',a:'Angel',b:'Demon',soon:'Custody hearing in ',warn:'Two people would like a word about the car.',tip:'Your weapons only tickle them. Get them to hit each other.'},
  dragon:{n:'Breath Test',q:'Evening. Had anything to drink tonight? Count to ten for me. I\u2019ll be breathing out.',a:'Body',b:'Head',soon:'Checkpoint in ',warn:'Flashing lights up ahead.',tip:'He is flammable. Get him to breathe on his own tail.'},
  possum:{n:'Pest Control',q:'You ran over his cousin. You ran over all of his cousins.',a:'Possum',b:'Grip',soon:'Pest control in ',warn:'Something heavy is climbing a power pylon.',tip:'He is out of reach up there. Boost into the pylon and shake him out of it.'},
  fossil:{n:'Living Fossil',q:'Two hundred million years old. Never once had an ice cream.',a:'Tuatara',b:'Brain',soon:'Something very old in ',warn:'The ground is shaking. Slowly.',tip:'He is too tough to hurt. Lead him over an ice cream and give him brain freeze.'},
  ego:{n:'Ego Death',q:'He has your car, your guns and better hair.',a:'You',b:'Compliments',soon:'You in ',warn:'Somebody up ahead looks fantastic.',tip:'Nothing gets through while he is feeling good about himself. Pop his compliments.'},
  pie:{n:'The Pie',q:'It has been in the warmer for twelve hours. It will be thermonuclear.',a:'Pie',b:'Heat',soon:'The pie in ',warn:'You can smell it.',tip:'It is too hot to hurt. Always blow on it first. Boost right past it.'}};
const RULINGS=['Objection!','Overruled!','Sustained!','Hearsay!','Order!'];
