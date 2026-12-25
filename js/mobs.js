/* ===== 움직이는 적 =====
   MOBS: n=이름, hp=체력, w·h=크기, sp=걸음, fly=떠 있는 높이, acts=쓰는 공격, far=서고 싶은 거리, see=공격을 시작하는 거리, gap=공격 사이 쉬는 시간 */
const MOBS={
  moss:{n:'이끼통통',hp:44,w:24,h:40,sp:0,acts:['hop'],far:0,see:430,gap:[.9,1.7]},
  thorn:{n:'가시멧돌',hp:78,w:34,h:48,sp:80,acts:['dash'],far:190,see:330,gap:[1.7,2.7]},
  wisp:{n:'도깨비불',hp:36,w:20,h:44,sp:115,fly:46,acts:['orb'],far:240,see:400,gap:[1.8,2.8]},
  shroom:{n:'포자버섯',hp:92,w:29,h:64,sp:48,acts:['puff'],far:60,see:120,gap:[1.4,2.2]},
  bat:{n:'밤나방',hp:46,w:26,h:34,sp:150,fly:200,acts:['dive'],far:90,see:260,gap:[1.7,2.8]},
  bloom:{n:'꽃사수',hp:70,w:26,h:70,sp:0,acts:['lob'],far:0,see:560,gap:[2,3]},
  wolf:{n:'재늑대',hp:74,w:36,h:46,sp:190,acts:['bite'],far:130,see:210,gap:[1.2,2]},
  guardian:{n:'그림자 등지기',hp:120,w:30,h:74,sp:66,acts:['cleave'],far:60,see:105,gap:[1.2,1.9],shield:1},
  ember:{n:'불씨꾼',hp:48,w:22,h:42,sp:185,acts:['boom'],far:0,see:74,gap:[.2,.3]},
  oldroot:{n:'오래뿌리',hp:1750,w:72,h:206,sp:46,boss:1,acts:['slam','roots','acorn'],far:120,see:900,gap:[1.1,1.8]},
  queen:{n:'달나방 여왕',hp:1650,w:58,h:120,sp:130,fly:54,boss:1,acts:['dust','swoop','pillar'],far:230,see:900,gap:[1,1.7]},
  stag:{n:'등불을 삼킨 자',hp:3100,w:80,h:190,sp:88,boss:1,acts:['charge','spikes','rain','nova'],far:170,see:1200,gap:[.9,1.5]},
  turtle:{n:'돌등거북',hp:1800,w:84,h:122,sp:52,boss:1,acts:['roll','leap','burst'],far:150,see:900,gap:[1.1,1.8]},
  king:{n:'포자 임금',hp:1950,w:60,h:176,sp:60,boss:1,acts:['clouds','bounce','ringshot'],far:170,see:900,gap:[1,1.7]},
  owl:{n:'그믐 부엉이',hp:2350,w:62,h:132,sp:140,fly:58,boss:1,acts:['swoop','sweep','dust','eclipse'],far:220,see:1200,gap:[.9,1.5]},
  /* 새 지역의 보스. 공격과 장면은 bosses2.js에 있어요. 그 아래 다섯은 장면에서 부수거나 돌보는 것 */
  angler:{n:'초롱아귀',as:'turtle',hp:7600,w:80,h:118,sp:56,boss:1,acts:['tide','lamps','bubble','breach'],far:190,see:1300,gap:[.9,1.5]},
  knight:{n:'가시 기사',as:'oldroot',hp:10800,w:54,h:166,sp:92,boss:1,acts:['joust','lances','guardup','whip'],far:150,see:1300,gap:[.9,1.4]},
  spider:{n:'수정 거미',as:'king',hp:13000,w:70,h:104,sp:96,boss:1,acts:['zig','web','drops','glass'],far:200,see:1300,gap:[.8,1.3]},
  bear:{n:'서리 곰',as:'stag',hp:12000,w:84,h:130,sp:88,boss:1,acts:['maul','belly','snow','breath'],far:130,see:1300,gap:[.8,1.3]},
  moth:{n:'별 먹는 나방',as:'queen',hp:23000,w:60,h:122,sp:130,fly:56,boss:1,acts:['seed','floaty','stare','gale'],far:210,see:1300,gap:[.35,.7]},
  gem:{n:'빛나는 수정',hp:150,w:30,h:70,sp:0,fly:30,acts:[],far:0,see:0,gap:[9,9]},pyre:{n:'얼어붙은 모닥불',hp:100,w:34,h:50,sp:0,acts:[],far:0,see:0,gap:[9,9]},starlet:{n:'떨어지는 별빛',hp:150,w:24,h:44,sp:80,acts:[],far:0,see:0,gap:[9,9]},
  bulb:{n:'매달린 초롱',hp:170,w:26,h:62,sp:0,fly:66,acts:[],far:0,see:0,gap:[9,9]},rose:{n:'가시 장미',hp:190,w:34,h:92,sp:0,acts:[],far:0,see:0,gap:[9,9]},
  /* 새 지역의 적. as=그림이 생기기 전까지 빌려 쓰는 모습(art가 MART에 같은 이름을 넣으면 저절로 바뀌어요) */
  frog:{n:'등불개구리',as:'moss',hp:62,w:28,h:42,sp:0,acts:['tongue','hop'],far:0,see:430,gap:[1,1.8]},
  lily:{n:'떠도는 연꽃',as:'bloom',hp:74,w:30,h:56,sp:34,acts:['lob'],far:260,see:520,gap:[2,3]},
  eel:{n:'물그림자',as:'thorn',hp:70,w:34,h:34,sp:120,acts:['sink'],far:150,see:420,gap:[1.8,2.8]},
  hedge:{n:'밤송이쥐',as:'thorn',hp:86,w:30,h:42,sp:90,acts:['spin'],far:170,see:360,gap:[1.7,2.7]},
  vine:{n:'붙잡는 덩굴',as:'bloom',hp:84,w:26,h:78,sp:0,acts:['snare'],far:0,see:560,gap:[2,3]},
  page:{n:'가시 창병',as:'guardian',hp:118,w:30,h:74,sp:74,acts:['thrust'],far:150,see:260,gap:[1.3,2.1],shield:1},
  shard:{n:'수정박쥐',as:'bat',hp:58,w:26,h:34,sp:150,fly:190,acts:['shards'],far:200,see:420,gap:[1.8,2.8]},
  mole:{n:'등불 캐는 두더지',as:'shroom',hp:96,w:32,h:50,sp:60,acts:['burrow'],far:90,see:460,gap:[1.8,2.8]},
  prism:{n:'프리즘',as:'wisp',hp:80,w:24,h:52,sp:60,fly:60,acts:['ray'],far:320,see:560,gap:[2.2,3.2]},
  hare:{n:'눈토끼',as:'moss',hp:60,w:24,h:40,sp:0,acts:['bound'],far:0,see:460,gap:[.9,1.6]},
  snowolf:{n:'서리늑대',as:'wolf',hp:90,w:36,h:46,sp:200,acts:['bite','howl'],far:130,see:230,gap:[1.2,2]},
  icicle:{n:'고드름귀',as:'wisp',hp:66,w:22,h:50,sp:95,fly:150,acts:['drip'],far:60,see:300,gap:[1.8,2.8]},
  star:{n:'떨어진 별',as:'ember',hp:64,w:24,h:42,sp:150,acts:['twinkle'],far:120,see:320,gap:[1.6,2.4]},
  scarab:{n:'별 굴리는 풍뎅이',as:'thorn',hp:112,w:34,h:46,sp:70,acts:['ball'],far:260,see:520,gap:[2,3]},
  shadow:{n:'따라쟁이 그림자',as:'guardian',hp:100,w:26,h:66,sp:170,acts:['mimic'],far:70,see:200,gap:[1.3,2]},
  goldy:{n:'금빛 통통이',hp:52,w:24,h:40,sp:0,acts:[],far:0,see:0,gap:[9,9]},
  nest:{n:'적의 둥지',hp:165,w:42,h:66,sp:0,acts:[],far:0,see:0,gap:[9,9]},
  /* 막(turn.js)에 나오는 움직이지 않는 것들 */
  stake:{n:'어둠의 말뚝',hp:190,w:30,h:104,sp:0,still:1,acts:[],far:0,see:0,gap:[9,9]},bell:{n:'잠든 종',hp:9999,w:34,h:120,sp:0,still:1,acts:[],far:0,see:0,gap:[9,9]},knot:{n:'어둠의 매듭',hp:120,w:30,h:70,sp:0,still:1,acts:[],far:0,see:0,gap:[9,9]}};
const KIND=Object.keys(MOBS),BOSSES={1:['oldroot','turtle'],2:['queen','king'],3:['stag','owl'],4:['angler'],5:['knight'],6:['spider'],7:['bear'],8:['moth']},bossesIn=z=>BOSSES[z].length?BOSSES[z]:BOSSES[1+z%2],bossOf=d=>{const L=bossesIn(zoneOf(d));return L[(R.seed>>partOf(d))%L.length]}; // 지역의 보스. 여럿이면 판마다 하나
const POOL=[null,[['moss',5],['thorn',3],['wisp',3]],[['shroom',4],['bat',4],['bloom',2.5],['moss',2],['wisp',1]],[['wolf',4],['guardian',3],['ember',3],['bloom',1],['bat',1.5]]];
POOL.push([['frog',4],['lily',2.5],['eel',3],['wisp',1.5]],[['hedge',4],['vine',2.5],['page',3],['thorn',1]],[['shard',4],['mole',3],['prism',2.5],['bat',1]],[['hare',4],['snowolf',3.5],['icicle',2.5],['wolf',1]],[['star',4],['scarab',2.5],['shadow',3],['ember',1.5]]);
const mobs=[];
const mobHp=q=>{let s=q.max-q.mine;for(const v of q.by.values())s-=v;return Math.max(0,s)};
const flyY=q=>ground(q.x)-(q.lift??MOBS[q.k].fly??0);
/* el: 1=정예, 2=갈라진 조각, 3=우두머리(성질 둘과 큰 공격 둘을 가진 큰 정예) */
const CHIEF={s:1.8,hp:9,pow:1.3,ground:['leap','spikes','burst','roots'],air:['ringshot','dust','pillar']};
/* 깊이의 셈: 처음 방은 0, 64번째 방은 1. 축복이 쌓이는 만큼 적도 자라요. 오늘의 숲은 짧아서 덜 자라고, 둘과 혼자는 덜 세져요
   hp=[보통, 우두머리, 옛 보스, 마지막 보스, 새 보스]의 [처음, 깊어질수록 더하는 만큼], pow는 아픈 정도. 쓰러지면 일어나는 데 걸리는 시간도 깊을수록 길어요 */
const CURVE={hp:[[1.35,3],[3.2,9.6],[2.4,4.8],[5.2,7],[1.3,.5]],pow:[[1,5.2],[1,7.4],[1.4,6],[2.8,10],[1.5,4]],up:26,few:{hp:[.5,.7],pow:[1.35,.95]},haste:.6,gold:.4,rain:[13,4.5],
  rough:{by:[.15,.3,.7,.8,.85,.9,.95,1],dmg:[0,0,.2,.25,.6,.65],gap:[0,0,.05,.06,.15,.16],fall:[0,0,.3,.35,.5,.5]}};
const deepOf=(d=R.d)=>clamp((d-1)/(MAXD-1),0,1),crewK=(w='pow')=>R.n>2?1:CURVE.few[w][R.n-1]??1;
/* 셋부터는 서로 일으킬 수 있어서 공격이 더 아프고 잦아요. [한 명~여섯 명]의 값에 지역마다의 몫(by)을 곱해요. 처음 두 지역은 배우는 곳이라 조금만
   dmg 받는 피해, gap 적이 쉬는 시간을 줄이는 몫, fall 한 방에서 거듭 쓰러질수록 일으키기 힘들어지는 몫 */
const rough=w=>camp()||dayOf(R.seed)?0:CURVE.rough[w][clamp(R.n,1,6)-1]*CURVE.rough.by[clamp(partOf(R.d),1,8)-1]*(R.d===56?.5:1)*(R.k==='boss'||R.k==='chief'?.85:1); // 56번째 방의 보스는 본래 가장 자주 막히는 곳이라 절반만
/* 버전 9에서 쉬워진 몫. 처음 두 지역은 그대로 두고, 셋째 지역부터 단계마다 되돌려요. 칸은 지역
   hit 적이 주는 피해에 곱하는 수, blow 중간 보스의 공격에 한 번 더 곱하는 수, boss·chief·mob 보스, 중간 보스와 정예, 나머지가 닳는 빠르기(1보다 작으면 더 버텨요)
   적의 체력(max)은 저마다 자기 화면에서 셈하므로, 버전이 섞여도 어긋나지 않게 준 피해 쪽에서 늘리고 줄여요 */
const EASE={hit:[.8,.8,.88,.92,.92,.93,.93,1],blow:[1,1,1.1,1.25,1.35,1.8,1.9,1.9],boss:[1.25,1.25,1,1,1,1,1,1],chief:[1.4,1.4,1.05,1.1,1.1,1.1,1.1,1.15],mob:[1.2,1.2,1.15,1.1,1.05,1,1,1]};
const TUNE={owl:1.9,stag:1.9,moth:1.5,spider:1.05,ember:.55,guardian:1.5,mole:1.2}; // 셋째 지역부터 보스와 중간 보스마다 따로 맞춘 빠르기
const STING={spider:.82,glass:.82}; // 보스마다 아픈 정도. 갑자기 전멸하는 것만 눌러요
/* 둘은 뒤쪽에서 거의 안 쓰러져서 15% 더 아파요(mild) */
/* 버티기(brace), 중간 보스의 내성(numb), 폭발(harm), 겹치기의 끝(skills.js). 난이도에 쓰는 수는 CURVE부터 여기까지 모아 둬요 */
const BRACE={from:3,k:.25,boss:26,last:50,chief:26};
const NUMB={from:3,full:4.5,fade:.22,least:.3};
const BURST={min:30,boss:.65,gap:.5,again:.5};
/* 겹쳐도 넘지 않는 끝: guard 막는 힘을 모두 겹쳐도 받는 피해가 남는 몫, cool 스킬 쿨타임이 남는 몫, ult 궁극기 게이지 배율, feast 준 피해로 1초에 회복하는 몫, own과 all: 내 힘, 그리고 내 힘과 함께 만든 힘을 곱한 값은 이 배율을 넘으면 넘은 만큼의 절반만 */
const STACK={own:3,all:4.5,guard:.25,cool:.45,ult:2.5,feast:.06};
/* 셋째 지역부터 보스 방에 들어선 첫 s초는 hit만큼만 아프다가 서서히 제 세기로. 공격을 익히기도 전에 전멸하지 않게요 */
const CALM={s:28,hit:.6},calmK=()=>R.k==='boss'&&partOf(R.d)>2?lerp(CALM.hit,1,clamp((now()-R.at)/CALM.s,0,1)):1;
const easeK=w=>EASE[w][camp()?0:clamp(partOf(R.d),1,8)-1],mild=q=>easeK('hit')*calmK()*(R.n===2&&partOf(R.d)>3?1.15:1)*(q?.chief?easeK('blow'):1)*(partOf(R.d)>2&&STING[q?.k]||1);
/* 버티기: 셋째 지역부터 보스는 체력 2/3와 1/3, 중간 보스는 절반에서, 너무 일찍 몰리면 그때가 될 때까지 받는 피해가 줄어요. 공격을 보여 주기도 전에 쓰러지지 않게요
   sec 구간 하나에 적어도 걸리는 초. 무력화되거나 기절한 동안에는 버티지 못해요 */
function brace(q){const B=MOBS[q.k]?.boss;if(!B&&!q.chief||partOf(R.d)<BRACE.from||dayOf(R.seed))return 1;const t=now();q.foughtAt??=t;if(q.stun>t)return 1;
  const p=mobHp(q)/q.max,n=B?p<=1/3?2:p<=2/3?1:0:p<=.5?1:0;if(!n||t-q.foughtAt>=n*(finale(q)?BRACE.last:B?BRACE.boss:BRACE.chief))return 1;
  if(!(t-(q.braceSay||-9)<2.5)){q.braceSay=t;pop(q.x,q.y-Math.min(q.h,150)-30,'버티기','#c3dcd6',1);ring(q.x,q.y-q.h*.5,q.w+70,'#c3dcd6',.5,8)}return BRACE.k}
const frail=q=>brace(q)*(MOBS[q.k]?.boss?easeK('boss')*(partOf(R.d)>2?TUNE[q.k]||1:1):q.chief?easeK('chief')*(partOf(R.d)>2?TUNE[q.k]||1:1)*(R.n<3?1.3:1):q.el===1?Math.max(1,easeK('chief')):easeK('mob'));
const fellHere=e=>{if(e.fellIn!==R.ep){e.fellIn=R.ep;e.fellN=0}return e.fellN},hardLift=e=>1/(1+rough('fall')*Math.min(4,Math.max(0,fellHere(e)-1)));
/* 축복, 유물, 진화가 다 모이는 마지막 두 지역에서 한 번 더 가팔라져요. 저마다 따로 맞춘 새 보스는 lateK만 곱해요 */
const steep=()=>deepOf()+.6*deepOf()**5,lateK=k=>1+k*deepOf()**5*crewK();
const curve=(w,i)=>{const[a,b]=CURVE[w][i];return 1+(a+b*steep()-1)*crewK(w)},kindNo=(m,chief)=>m.boss?R.k==='boss'&&R.d>=lastOf()?3:2:chief?1:0;
/* 깊을수록 적이 덜 쉬고, 무리에 정예가 섞이고, 어둠비가 자주 와요 */
const eager=()=>1-CURVE.haste*deepOf()*Math.min(1,crewK()),goldChance=()=>CURVE.gold*deepOf()*Math.min(1,crewK());
const downTime=()=>R.n===2?8:12+(R.n>2?CURVE.up*deepOf():0);
/* 혼자 일어나는 빠르기. 셋이 넘으면 깊을수록 거의 못 일어나서, 살아 있는 사람이 곁에 가서 일으켜야 해요 */
const aloneUp=()=>R.n>2?lerp(.6,.1,clamp(deepOf()*2.2,0,1)):.6;
function addMob(id,k,x,el){
  const chief=el===3;if(chief)el=1;
  const m=MOBS[k],d=rank(),n=heft(),q={id,k,el:el===1?1:0,half:el===2?1:0,x,y:0,vx:0,vy:0,f:-1,g:true,ex:0,ey:0,hit:-9,stun:0,root:0,taunt:null,act:null,an:0,next:now()+1+(id*37%10)/9,mine:0,by:new Map(),dead:0,at:now(),bindAt:-9,burn:null,s:chief?CHIEF.s:el===1?1.32:1,chief:chief?1:0,
    max:Math.round(m.hp*(m.boss?1.12:1.22)*(1+(m.boss?.065:.145)*(d-1))*(1+(m.boss?.92:.58)*n)*(chief?CHIEF.hp:el===1?2.7:el===2?.7:1)*(1+.14*R.t)),pow:(1.75+.34*n)*(omen('gold')?1.1:1)*(1+(m.boss?.09:.1)*(d-1))*(1+(.02+.013*R.t+.05*n)*R.t)*(chief?CHIEF.pow:el===1?1.25:1)};
  if(k!=='moth'&&!B2[k]?.tough&&!/^(bulb|rose|gem|pyre)$/.test(k)){const i=B2[k]?4:kindNo(m,chief);q.max=Math.round(q.max*curve('hp',i));q.pow*=curve('pow',i)}else if(k==='moth'||B2[k]?.tough){q.max=Math.round(q.max*lateK(.6));q.pow*=lateK(.25)} // 나방은 moth.js에서, tough인 보스와 그 장면의 물건은 bosses2.js와 bosses3.js에서 따로 맞췄어요
  q.max=Math.round(q.max*relicHeft(q));
  if(chief){const L=m.fly?CHIEF.air:CHIEF.ground,i=R.seed+R.d;q.extra=L[i%L.length];q.extra2=L[(i+1)%L.length]}
  if(m.boss){q.extra=extraOf(k);if(R.t>=2)q.extra2=extraOf(k,1);if(R.k==='boss'&&R.d>=lastOf()&&R.t>=6)q.max=Math.round(q.max*.6)}if(finale(q)){const two=R.t>=6;q.max=Math.round(q.max*(two?1+(LASTB[k].hp-1)*.4:LASTB[k].hp));q.pow*=(two?1:LASTB[k].pow)*(1+.2*more())}if(B2[k]){q.pow*=B2[k].pow*(B2[k].tough?lone2(.52)*few2(k):1);if(dayOf(R.seed))q.max=Math.round(q.max*(B2[k].day||1))}if(swarm())weaken(q);q.w=m.w*q.s;q.h=m.h*q.s;if(k==='gem')q.lift=id%2?34:158;q.y=flyY(q);mobs.push(q);return q}
const dice=(r,L)=>{let s=r()*L.reduce((a,q)=>a+q[1],0);for(const q of L)if((s-=q[1])<=0)return q[0];return L[0][0]};
/* 정예는 저마다 성질이 하나 있어요 */
const TRAITS=[null,{n:'재빠른',c:'#7fdcff',d:'이동과 공격이 빠릅니다'},{n:'단단한',c:'#c3dcd6',d:'받는 피해 35% 감소'},{n:'불타는',c:'#ff9477',d:'가까이 있으면 화상을 입습니다'},{n:'되살아나는',c:'#b9f29a',d:'쓰러져도 한 번 되살아납니다'},
  {n:'지키는',c:'#9fc2ff',d:'주변 적이 받는 피해 50% 감소'},{n:'갈라지는',c:'#ffb7c5',d:'처치하면 작은 둘로 갈라집니다'},{n:'터지는',c:'#ffa04a',d:'처치하면 폭발합니다. 물러나세요'},{n:'서늘한',c:'#bfeaff',d:'가까이 가면 이동 속도 감소'}];
const traitNo=q=>1+(q.id+R.seed)%(R.t>0||R.d>4?8:4); // 처음에는 쉬운 넷만 나와요
const traitOf=q=>q.el?TRAITS[traitNo(q)]:null,trait2=q=>q.chief?1+(traitNo(q)+2)%8:0,isT=(q,n)=>q.el&&(traitNo(q)===n||trait2(q)===n);
function fillRoom(){ // 방에 처음 서 있는 적. 모두의 화면에서 똑같이 나와요
  if(R.k==='nook'){fillNook();return}
  mobs.length=0;R.fire=0;R.flies=R.k==='glow'?fliesFor():[];if(camp()||calmRoom()||R.k==='wave'||R.k==='guard'||R.k==='twin'||R.k==='horde'){if(R.k==='twin')R.lit=twinX().map(()=>0);if(R.k==='guard')R.lamp=R.lampMax=100+30*more();return}
  if(R.k==='walk'){R.wx=WALK.x0;R.wxT=undefined;R.go=false;R.lamp=R.lampMax=110+32*more();return}if(R.k==='nest'){fillNests();return}
  if(R.k==='chief'){const L=POOL[zoneOf(R.d)];addMob(1,L[(R.seed+R.d)%Math.min(4,L.length)][0],W*.66,3);return}
  if(R.k==='boss'){addMob(1,bossOf(R.d),W*.64);if(R.d>=lastOf()&&R.t>=6)addMob(2,BOSSES[3].find(k=>k!==bossOf(R.d)),W*.82);return}
  const r=rngOf(R.seed+R.d*71),L=POOL[zoneOf(R.d)],n=Math.round((8+rank()*.45+more()*1.7)*(R.k==='glow'?.5:1)),groups=Math.ceil(n/3);let id=1;
  for(let i=0;i<n;i++){const g=i%groups,x=640+(W-1060)*(g+.35)/groups+(r()-.5)*150;addMob(id++,dice(r,R.d===1&&i<3?[['moss',1]]:L),x)}
  const gold=R.k==='elite'?R.d>6?2:1:R.t>=3&&R.d>2?1:0;if(gold){const L2=L.slice(0,3);for(let i=0;i<gold;i++)addMob(id++,L2[(R.seed+i)%L2.length][0],W-620-i*420,1)}}

/* 길잡이만: 파도, 등불 지키기, 끝났는지 */
const freeId=()=>mobs.reduce((a,q)=>Math.max(a,q.id),0)+1;
function spawn(k,x,el){const q=addMob(freeId(),k,clamp(x,120,W-120),el);q.next=now()+.9;arrive(q);return q}
const arrive=q=>{if(swarm()){burst(q.x,q.y-10,'#c9d8e6',4);return}for(let i=0;i<2;i++)burst(q.x,q.y-20,'#ff9477',8);ring(q.x,q.y-q.h*.4,60,'#ff9477',.45,4)};
function goal(dt,t){
  if(R.k==='nook'){nookGoal(dt,t);return}
  if(R.turn){turnGoal(dt,t);return}if(R.k==='horde'){hordeGoal(dt,t);return}
  const L=POOL[zoneOf(R.d)],n=alive().length,big=more(),age=t-R.at,side=i=>i%2?W-140-Math.random()*170:140+Math.random()*170;
  if(R.k==='wave'){if(!n&&age>1.2){if(!R.quiet)R.quiet=t;if(t-R.quiet>(R.wave?1.3:.3)){R.quiet=0;if(R.wave>=3)return actDone(t);R.wave++;const c=Math.round(4+R.wave+rank()*.25+big*1.1);for(let i=0;i<c;i++)spawn(dice(Math.random,L),side(i))}}return}
  if(R.k==='guard'){if(!R.wave){R.wave=1;R.left=38;R.next=t+.8}R.left=Math.max(0,R.left-dt);
    if(t>R.next&&R.left>5&&n<6+big*2){R.next=t+Math.max(2.1,4.2-rank()*.1-big*.45);spawn(dice(Math.random,L.filter(q=>q[0]!=='bloom')),side(R.wave++))}
    for(const q of alive())if(Math.abs(q.x-W/2)<95&&!(q.stun>t))R.lamp-=dt*2.2*q.pow;
    if(R.lamp<=0){R.lamp=0;win(t,2)}else if(R.left<=0)actDone(t);return}
  if(R.k==='twin'){twinGoal(dt,t);return}if(R.k==='walk'){walkGoal(dt,t);return}
  if(R.k==='nest'){if(!nests().length&&age>.6)actDone(t);return}
  if(R.k==='glow'){if(fliesLeft()<1)return actDone(t);if(!R.next)R.next=t+7;if(t>R.next&&n<5+big*2){R.next=t+Math.max(2.6,5.2-rank()*.12-big*.5);const e=F1();if(e)spawn(dice(Math.random,L.filter(q=>q[0]!=='bloom')),e.x+(Math.random()<.5?-1:1)*(330+Math.random()*160))}return}
  /* 우두머리: 쓰러뜨리면 끝. 그때까지 부하가 조금씩 나와요 */
  if(R.k==='chief'){if(!alive().some(q=>q.chief))return age>.6&&win(t);if(!R.next)R.next=t+9;if(t>R.next&&n<4+big*1.5){R.next=t+Math.max(5,8-big*.5);for(let i=0;i<2+(big>1?1:0);i++)spawn(dice(Math.random,L),side(R.wave++))}return}
  if(!n&&age>.6)actDone(t)}
/* 반딧불 찾기: 발판과 땅 위에 흩어진 불빛을 모두 모아요. 누가 모았는지는 상관없고, 모은 표시는 늘어나기만 해요 */
function fliesFor(){const r=rngOf(R.seed+R.d*13),A=upable().filter(p=>p.k==='b'&&p.x>380&&p.x<W-330).map(p=>[p.x,p.y-46]),L=[];while(A.length&&L.length<9)L.push(A.splice(r()*A.length|0,1)[0]);const k=11+Math.min(3,more())-L.length;for(let i=0;i<k;i++){const x=480+(W-900)*(i+.5)/k;L.push([x,ground(x)-(i%2?128:52)])}return L}
/* 뛰어서 갈 수 있는 발판만 골라요 */
function upable(){const ok=new Set(plats.filter(p=>ground(p.x)-p.y<=134));for(let i=0;i<3;i++)for(const p of plats)if(!ok.has(p)&&[...ok].some(o=>Math.abs(o.x-p.x)<(o.w+p.w)/2+110&&o.y-p.y<=(o.k==='m'?230:130)))ok.add(p);return[...ok]}
/* 1분이 지나면 남은 불빛이 땅 가까이 내려와서, 막히는 일이 없어요 */
const flyLow=q=>lerp(q[1],Math.max(q[1],ground(q[0])-50),clamp((now()-R.at-60)/8,0,1));
const fliesLeft=()=>R.flies.reduce((a,q,i)=>a+(R.fire>>i&1?0:1),0),F1=()=>{const L=fighters().filter(e=>!e.down);return L[Math.random()*L.length|0]};
function takeFlies(){if(R.k!=='glow'||R.clear)return;R.flies.forEach((q,i)=>{if(!(R.fire>>i&1)&&mineL().some(e=>!e.down&&Math.hypot(e.x-q[0],e.y-34-flyLow(q))<54)){gotFly(i);me.acted=1}})}
function gotFly(i){R.fire|=1<<i;const[x,y]=R.flies[i],k=R.flies.length-fliesLeft();ring(x,y,70,'#ffe98a',.5,5);burst(x,y,'#ffe98a',14);pop(x,y-20,`${k}/${R.flies.length}`,'#ffe98a',1);chime(k%6,.8)}
function win(t,how=1){R.clear=how;R.clearAt=t;for(const q of mobs)if(!q.dead){q.dead=t;burst(q.x,q.y-q.h/2,'#a9ecd9',12)}me.acted=1}

/* 보스 공격마다 피하는 법. 처음 여덟 번만 보스 체력 아래에 나와요 */
const DODGE={slam:'좌우로 크게 피하기',roots:'뿌리가 다가오면 점프',acorn:'원 밖으로 피하기',dust:'가루 사이로 피하기',swoop:'날아오면 점프하거나 발판 위로 이동',pillar:'빛줄기 사이에 서기',charge:'돌진하면 점프',spikes:'가시가 다가오면 점프',rain:'원을 피해 이동',
  roll:'굴러오면 점프',leap:'착지 지점에서 벗어나기',bounce:'연속 도약 세 번. 멀리 피하기',burst:'원 사이에 서기',clouds:'안개 밖으로 피하기',ringshot:'불씨 사이로 피하기',sweep:'기둥이 지나간 자리로 이동',call:'작은 적 소환'};
let dodged={},dodgeT=0;try{dodged=JSON.parse(localStorage.dbs_dodge||'{}')||{}}catch{}
function teach(k){const e=$('bossH');clearTimeout(dodgeT);if(!DODGE[k]||(dodged[k]|0)>=8){e.classList.remove('on');return}dodged[k]=(dodged[k]|0)+1;try{localStorage.dbs_dodge=JSON.stringify(dodged)}catch{}e.textContent=DODGE[k];e.classList.add('on');dodgeT=setTimeout(()=>e.classList.remove('on'),2300)}
function mobDo(q,k,tx,ty,n,age=0){if(MOBS[q.k].boss&&me.in)teach(k);const T=now()-age;q.act={k,tx,ty,n,t0:T,on:0,seen:new Set()};if(k==='eclipse'&&Math.abs(me.x-q.x)<1400&&me.in)toast('어둠이 덮쳐 옵니다! 달빛 안으로 피하세요');if(k!=='nova')q.f=tx>q.x?1:-1;else if(Math.abs(me.x-q.x)<1400&&me.in)toast('어둠 파동! 발판 위로 피하세요')}
/* 맞는 느낌: 모두의 화면에서 움찔하고, 길잡이 화면에서는 실제로 조금 밀려나요 */
function jolt(q,from,n){const s=q.x>=from?1:-1,b=MOBS[q.k].boss;q.jolt=[now(),s,clamp(n/18,.5,1.6)*(b?.35:1)];if(!b&&!q.act&&leads()&&now()>q.root)q.vx+=s*Math.min(340,70+n*8)*(q.el?.4:1)}
function fall(q,quiet){ // 쓰러짐
  if(q.dead)return;q.dead=now();q.gone=!quiet||MOBS[q.k].boss;q.act=null;const m=MOBS[q.k],c=['#a9ecd9','#a9ecd9','#d0acff','#ffb09a'][likeOf(zoneOf(R.d))]||COOL[likeOf(zoneOf(R.d))];const herd=swarm(),rich=quiet||procOk();for(let i=0;i<(m.boss?7:herd?1:2);i++)burst(q.x+(Math.random()-.5)*q.w*1.6,q.y-Math.random()*q.h,q.el?'#ffd569':c,m.boss?14:herd?5:8);
  if(q.burn&&resoAny('불꽃')&&!quiet&&rich)for(const z of alive())if(Math.hypot(z.x-q.x,z.y-q.y)<190&&!z.burn){z.burn={till:now()+3,tick:now()+.4,n:q.burn.n};burst(z.x,z.y-z.h/2,'#ff9477',6)}
  if(quiet)return;hordeKill(q);dropBlue(q);if(rich){teamPop(q);leaveCoal(q)}eliteFall(q);if(q.mine>0)tally.kills++;if(q.k==='goldy'){tally.bonus+=20;cntAdd('gold');toast('금빛 통통이 처치! 빛조각 +20')}if(q.mine>0)gain('kill');sfx(m.boss?'boom':'pop',Math.abs(q.x-me.x)<900?1:.3);if(m.boss){quake=.8;toast(`${MOBS[q.k].n}에게서 어둠이 걷혔습니다`)}
  if(!rich)return; // 끝없는 무리에서는 덤 효과가 끝없이 이어지지 않게 묶어요(horde.js)
  relFall(q);pwFall(q);
  if(q.mine>0&&JOBS[me.r].t==='dealer')heal(me,6,1);
  for(const e of mineL())if(bl(e,'dew'))heal(e,6*bl(e,'dew'),1);
  luckKill();if(bl(me,'hRhythm'))for(const i of[1,2])me.cd[i]-=.8*me.bl.hRhythm;if(bl(me,'aChain')&&q.mine>0){me.cd[1]=me.twice=0;if(me.re)me.re[1]=null}
  const b=me.bl.blast,B=me.bl.xBoom?195:130;if(b&&q.mine>0&&(!q.popped||swarm())){ring(q.x,q.y-q.h*.5,B-10,'#ffd569',.4,6);const x=q.x,y=q.y;soon(.12,()=>{for(const z of alive())if(Math.hypot(z.x-x,z.y-y)<B){harm(z,24*b,'#ffd569');if(me.bl.xBoom)z.burn={till:now()+3,tick:now()+.4,n:5*(me.bl.burn||1)}}})}}
/* 축복처럼 덤으로 주는 피해. 주는 피해를 늘리는 힘은 여기에 다시 곱하지 않아요
   폭발(min 이상): 보스와 중간 보스에게는 boss만큼만, 같은 적에게 gap초 안에 또 터지면 again만큼만. 잡몹은 시원하게 그대로 쓸려요
   폭발로 쓰러진 적은 다시 폭발을 부르지 않아요(popped) */
function harm(d,n,c='#ffe2a0'){if(d.dead)return;if(n>=BURST.min&&(MOBS[d.k]?.boss||d.chief)){const t=now();n*=BURST.boss*(t-(d.popAt??-9)<BURST.gap?BURST.again:1);d.popAt=t}n=Math.round(n*tough(d)*sceneWard(d));if(n<1)return;d.hit=now();pop(d.x,(d.y??ground(d.x))-(d.h||120)-6,n,c,-1);if('mine'in d){const was=mobHp(d);d.mine+=Math.round(n*frail(d));if(was>0&&mobHp(d)<=0)d.popped=1}tally.dmg+=n;me.acted=1}

/* ===== 매 순간 ===== */
/* 체력이 절반 아래인 보스는 두 공격을 이어서 쓰고, 그 뒤에는 오래 숨을 골라요 */
const COMBO={oldroot:['slam','roots'],queen:['swoop','pillar'],stag:['charge','spikes'],turtle:['leap','burst'],king:['bounce','clouds'],owl:['swoop','sweep']};
/* 정예와 깊은 곳의 적은 공격을 하나 더 할 줄 알아요. [공격, 가까운 끝, 먼 끝] */
const MORE={moss:['puff',0,110],thorn:['lob',150,430],shroom:['lob',150,460],bat:['orb',90,360],guardian:['dash',120,330],wolf:['hop',60,220],wisp:['puff',0,110]};
const taught=q=>MORE[q.k]&&(q.el&&rank()>4||rank()>9||R.t>2);
function think(q,t,dt){ // 길잡이 화면에서만: 누구에게 가고 무엇을 할지
  if(q.k==='coin'){flee(q,t,dt);return}
  if(q.k==='goldy'){flee(q,t,dt);return}if(q.k==='nest'){nestThink(q,t);return}if(PROP2[q.k]){propThink(q,t);return}if(MOBS[q.k].still){stillThink(q,t);return}
  const m=MOBS[q.k];let F=fighters().filter(e=>!e.down&&(e===me||e===bot||e.ep===R.ep));if(F.length>1||!m.boss)F=F.filter(e=>!((e.hide||0)>t));if(!F.length){q.vx=0;return}
  let z=q.taunt&&q.taunt[1]>t&&F.find(e=>e.u===q.taunt[0]);if(!z)z=F.reduce((a,b)=>Math.abs(b.x-q.x)<Math.abs(a.x-q.x)?b:a);
  let tx=z.x,ty=z.y;const D=Math.abs(tx-q.x);
  if(!q.awake){if(D<(m.boss?700:560)||mobHp(q)<q.max||R.k==='wave'||R.k==='guard'||R.k==='twin'||R.k==='walk'||R.turn){q.awake=true;q.next=Math.max(q.next,t+.35+Math.random()*.5)}else{stroll(q,t,dt,tx-q.x,D);return}}
  {const s=pwDecoy(q);if(s){tx=s.x;ty=s.y}}
  if(lampRoom()&&D>190&&!(q.taunt?.[1]>t)){tx=lampX();ty=ground(tx)} // 가까이에 막는 사람이 없으면 등불로 가요
  if(m.boss&&t>q.next&&F.length>1&&!(q.taunt?.[1]>t)&&Math.random()<.45){const L=F.filter(e=>Math.abs(e.x-q.x)<760),v=L[Math.random()*L.length|0];if(v){tx=v.x;ty=v.y}} // 보스는 가끔 뒤에 있는 사람도 노려요
  const dx=tx-q.x,dist=Math.abs(dx),lamp=lampRoom()&&tx===lampX();
  if(t>q.next&&!swarmBusy(q)&&dist<(q.chief?Math.max(620,m.see):m.see)&&!(lamp&&dist<70)&&!(m.acts[0]==='dash'&&Math.abs(ty-q.y)>150)){
    let L=[...m.acts];const p=mobHp(q)/q.max;if(q.extra&&(p<.85||q.extra2))L.push(q.extra);if(q.extra2)L.push(q.extra2);if(m.boss&&p<(q.k==='oldroot'?.6:.55)&&alive().length<4)L.push('call');lastPicks(q,L);
    if(p>.66)L=L.filter(k=>k!=='nova'&&k!=='rain'&&k!=='eclipse');if(m.boss&&dist>300)L=L.filter(k=>k!=='slam');
    L=L.filter(k=>L.length<2||k!==q.last);let k=nextAct(q,L);if(q.sig){q.chain=[q.sig];q.sig=''}const tail=q.chain?.shift();if(tail)k=tail;else if(m.boss&&p<.2&&!q.fin){q.fin=1;q.chain=[...COMBO[q.k]];k=m.acts.at(-1)}q.last=k;
    const rush=m.boss?(p<.33?.62:p<.66?.8:1):q.el?(isT(q,1)?.45:.75):1;q.next=t+ACT[k].d+(q.chief&&m.gap[1]<1?1.1:0)+lerp(...m.gap,Math.random())*(m.boss?1:eager())*(1-rough('gap'))*rush*(finale(q)?LASTB[q.k].rest:1)*(B2[q.k]?.rest||1)*(B2[q.k]?.tough?lone2(1.7):1)*(R.t?.8:1)*(1-.08*more())*(m.boss&&alive().filter(z=>MOBS[z.k].boss).length>1?1.5:1);if(!q.chain?.length&&m.boss&&p<.5&&!tail&&COMBO[q.k][0]===k)q.chain=[COMBO[q.k][1]];if(q.chain?.length)q.next=t+ACT[k].d+.4;else if(tail)q.next+=q.fin===1?(q.fin=2,2.6):1.3;q.an++;me.acted=1;mobDo(q,k,Math.round(tx+(HOPPER.has(q.k)?(q.id%5-2)*13:0)),Math.round(ty),q.an);return}
  if(taught(q)&&!swarm()&&t>q.next&&t>(q.next2||0)){const[k,a,b]=MORE[q.k];if(dist>=a&&dist<=b&&!lamp&&Math.abs(ty-q.y)<260){q.next2=t+7+Math.random()*4;q.next=t+ACT[k].d+m.gap[0];q.an++;me.acted=1;mobDo(q,k,Math.round(tx),Math.round(ty),q.an);return}}
  const lured=q.taunt?.[1]>t&&z.u===q.taunt[0],want=lamp?40:lured?46+q.w*.6:m.boss?m.far+(q.id%3)*14:spotOf(q,m),go=dist>want+18?Math.sign(dx):dist<want-40&&m.far>100&&!lured?-Math.sign(dx):0;
  if(ROOTED.has(q.k)&&!lamp&&comer(q)){if(D>m.see+30){if(!q.lone)q.lone=t;else if(t-q.lone>ADV.alone){q.lone=0;q.moveAt=0;resprout(q,t,z.x-q.x,D);return}}else q.lone=0}
  let sp=(omen('rush')?1.12:1)*(swarm()?HORDE.sp:1)*strideOf(q,m,dist)*(q.el?isT(q,1)?1.6:1.12:1);if(mobs.some(o=>o!==q&&!o.dead&&o.k===q.k&&Math.abs(o.x-q.x)<26&&o.id<q.id))sp*=.45; // 겹친 수만큼 곱하면 한데 뭉친 무리가 멈춰 버려요
  if(!m.sp&&lamp&&dist>60&&q.g)sp=70;const push=ROOTED.has(q.k)&&!lamp?0:shove(q,m);
  q.vx+=(stepBy(sp?go:0,sp,push)-q.vx)*Math.min(1,dt*7);if(Math.abs(dx)>8)q.f=dx>0?1:-1;
}
function mobTick(dt){
  takeFlies();hordeTick(dt);terrainTick(dt);brandTick(now());feel2();ground2(now());field3(now(),dt);
  const t=now(),lead=leads();if(lead)advTick(t);
  for(const q of mobs){if(q.dead)continue;const m=MOBS[q.k];
    knotTick(q,t);if(m.boss){lastStand(q);lastTick(q,t);boss2Tick(q,t);if(lead)gritTick(q,t,dt)}
    if(q.burn){if(t>q.burn.till)q.burn=null;else if(t>q.burn.tick){q.burn.tick=t+.5;harm(q,q.burn.n/2*(q.root>t&&me.bl.xVine?4:1),'#ff9477')}}
    if(isT(q,3)&&q.awake!==undefined&&t>(q.fireAt||0)){q.fireAt=t+.7;for(const e of mineL())if(!e.down&&Math.hypot(e.x-q.x,e.y-30-(q.y-q.h/2))<q.w+58)hurt(e,5*q.pow,null,1)}
    if(mobHp(q)<=0){if(isT(q,4)&&!q.again){q.again=1;q.popped=0;q.max=Math.round(q.max*1.4);q.stun=0;ring(q.x,q.y-q.h/2,110,'#b9f29a',.6,7);mark(q,'되살아남','#b9f29a',0)}else{fall(q);continue}}
    const stun=t<q.stun,root=t<q.root;if(q.hid&&(!q.act||stun))q.hid=false;
    if(stun){q.act=null;q.vx=0}
    const a=q.act;let free=0;
    if(a){const A=ACT[a.k],p=t-a.t0;free=A.free;if(p<A.w){if(A.prep)A.prep(q,a,p);else q.vx*=.8}else{if(!a.on){a.on=1;A.go?.(q,a)}if(q.dead)continue;A.run?.(q,a,p)}if(p>=A.d){q.act=null;if(q.g)q.vx=0}}
    else if(!stun){if(lead)think(q,t,dt);else if(!m.sp&&q.g&&!HOPPER.has(q.k))q.vx=0;strideHop(q,t)}
    if(root&&!free){q.vx=0;if(q.vy<0&&!m.fly)q.vy=0}
    const x0=q.x;q.x=clamp(q.x+q.vx*dt*((q.slow||0)>t&&!m.boss?.5:1),80,W-80);
    if(!m.boss&&!m.fly)for(const z of fields)if(z.form==='wall'&&q.y>z.y-175&&Math.abs(q.x-z.x)<q.w+12){q.x=z.x+(x0<z.x?-1:1)*(q.w+13);q.vx=0}
    if(m.fly&&!stun){if(free&&q.act)q.y+=q.vy*dt;else q.y+=(flyY(q)+Math.sin(t*1.8+q.id)*12-q.y)*Math.min(1,dt*3.5)}
    else{q.vy+=(m.fly?900:1700)*dt;q.y+=q.vy*dt;const gy=ground(q.x);if(q.y>=gy||(q.g&&q.vy>=0)){q.y=gy;q.vy=0;q.g=true}else q.g=false}
    if(!lead&&(q.ex||q.ey)){const k=1-Math.exp(-9*dt);q.x+=q.ex*k;q.ex*=1-k;if(m.fly){q.y+=q.ey*k;q.ey*=1-k}}}
}

/* ===== 상태: 기절, 도발, 속박 ===== */
const targets=()=>[...(camp()&&!G.dead?[G]:[]),...alive()];
const topOf=q=>q===G?ground(G.x)-292:q.y-q.h-52;
const mark=(q,s,c,up)=>pop(q.x+up*46,topOf(q),s,c,1);
function stun(q,s){if(MOBS[q.k]?.boss){wedge(q,s*GRIT.sec,1);return}s=numb(q,s);if(!s)return;q.stun=Math.max(q.stun,now()+s);q.act=null}
const lureOne=(q,e,say=1)=>{q.taunt=[e.u,now()+5];if(say&&MOBS[q.k]?.boss)mark(q,'도발','#ffc46b',1)};
function lure(e,x,r){let n=0;for(const q of targets())if(Math.abs(q.x-x)<r+(q.w||0)){lureOne(q,e,n<2);n++}e.mark=now()+(n?5:1)}
function stunAll(x,r,s){for(const q of targets())if(Math.abs(q.x-x)<r+(q.w||0)&&(q===G||q.y>ground(q.x)-160))stun(q,s)}
/* 내 축복이 건 속박은 따로 알려서 모두의 화면에서 멈추게 해요 */
S.st=[];S.stN=0;
function bindMob(q,s,own){wedge(q,GRIT.bind);q.root=now()+(MOBS[q.k].boss?s*.5:s);fx.push({k:'bind',q,d:Math.max(.4,s),t0:now()});if(own){S.st=[...S.st,[++S.stN,q.id,Math.round(s*10)]].slice(-5);me.acted=1}}
