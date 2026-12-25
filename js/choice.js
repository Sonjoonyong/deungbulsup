/* ===== 함께 고르는 일 =====
   새 지역 다섯(호수, 성, 동굴, 서리 숲, 언덕)에서 지역마다 둘씩, 2번째와 5번째 방을 깬 뒤에 나와요. 방 종류와 상관없어요.
   바닥의 자리 둘이나 셋 가운데 하나에 모여 서면 정해져요. 모두 모이면 금방, 절반 넘게 모이면 조금 기다려요. 고르지 않고 지나가도 돼요.
   어느 쪽도 운으로 정하지 않아요. 무엇을 주고 무엇을 받는지 다 적혀 있어서, 서로 이야기해서 골라요.

   o=고를 것들: n=이름, d=무엇이 일어나는지, r=고른 뒤 한마디
     go(mine)=각자에게 바로 일어나는 일. one이면 그 자리에 선 한 사람에게만 mine이 참이에요
     one=한 사람만 서야 해요, kind=발자국의 주인을 생각해 준 만큼(끝에서 돌려받아요), ok=고를 수 있는지, need=이 일이 있었을 때만 보여요
     warm=이 지역 끝까지 방에 들어갈 때마다 회복하는 만큼, relit=체크포인트로 돌아갈 횟수 하나(깊이 5부터 세요)
     due=나중에 일어나는 일: guest(다음 싸움에 정예. gift면 이기고 축복 하나), weak(다음 싸움의 적이 다친 채 시작), boss(이 지역 보스가 다친 채 시작) */
const lose=p=>{const n=Math.round(Math.min(me.hp-1,maxHp(me)*p));if(n>0){me.hp-=n;pop(me.x,me.y-158,'-'+n,'#ff9477',1)}},gainHp=n=>{const v=Math.min(n,maxHp(me)-me.hp);if(v>=1){me.hp+=v;pop(me.x,me.y-158,'+'+Math.round(v),'#b9f29a',1)}};
const grow=n=>{me.cut=(me.cut||0)-n;me.mh=extraHp();if(bot)bot.mh=me.mh;me.hp=n>0?me.hp+n:Math.min(me.hp,maxHp(me));pop(me.x,me.y-176,`최대 체력 ${n>0?'+':''}${n}`,n>0?'#b9f29a':'#ff9477',1)};
const coins=n=>{me.debt=(me.debt||0)-n;pop(me.x,me.y-176,`빛조각 ${n>0?'+':''}${n}`,'#ffd569',1)},sharp=v=>{me.fury=(me.fury||0)+v};
const CHOICES={
  ferry:{n:'빈 나룻배',s:'등불 하나를 실은 배가 물가에 묶여 있어요',o:[
    {n:'등불 건지기',d:'각자 축복 1개 획득, 최대 체력 -10',r:'물이 뼛속까지 차가웠어요. 그래도 등불은 따뜻해요',go(){grow(-10);me.picks++}},
    {n:'배 밀어 보내기',d:'이 지역에서 방마다 체력 15% 회복',r:'배가 불을 싣고 안개 속으로 떠나요. 누군가 받겠지요',kind:1,warm:.15}]},
  bell:{n:'물속의 종',s:'물 밑의 종에 줄이 매여 있어요. 당기면 누군가 듣겠지요',o:[
    {n:'줄 당기기',d:'다음 전투에 정예 등장. 이기면 축복 1개 추가',r:'종소리가 멀리 퍼졌어요. 다음 전투에 손님이 와요',due:'guest',gift:1},
    {n:'종 잠재우기',d:'다음 전투의 적이 체력 25%를 잃고 등장',r:'물속이 조용해졌어요. 다음에 만날 적은 잠이 덜 깼을 거예요',due:'weak'}]},
  feast:{n:'차려진 식탁',s:'주인 없는 식탁에 아직 김이 나요',o:[
    {n:'앉아서 먹기',d:'최대 체력 +25, 밥값으로 빛조각 -20',r:'배가 든든해요. 빛조각은 접시 옆에 두고 왔어요',go(){grow(25);coins(-20)}},
    {n:'은그릇 챙기기',d:'각자 빛조각 +45, 다음 전투에 정예 등장',r:'짐이 묵직해요. 뒤에서 발소리가 나요',due:'guest',go(){coins(45)}},
    {n:'한 자리 비워 두기',d:'조금만 먹고 체력 모두 회복',r:'빈 의자 앞에 따뜻한 접시를 하나 두고 가요',kind:1,go(){gainHp(1e4)}}]},
  captive:{n:'덩굴에 묶인 창병',s:'"나도 갇혔어. 풀어 주면 이 성의 주인 이야기를 해 줄게"',o:[
    {n:'덩굴 뜯어내기',d:'각자 체력 40% 소모, 이 지역 보스 12% 약화',r:'창병이 보스의 약점을 알려 줬어요',kind:1,due:'boss',go(){lose(.4)}},
    {n:'창 넘겨받기',d:'이번 모험 동안 주는 피해 +8%, 받는 피해 +5%',r:'창병은 창을 내주고 눈을 감았어요',go(){sharp(.08)}}]},
  crack:{n:'빛이 갇힌 틈',s:'한 사람이 겨우 들어갈 틈 안쪽에 빛이 갇혀 있어요',o:[
    {n:'한 명이 들어가기',d:'들어간 사람은 최대 체력 -20, 모두 축복 1개 획득',r:'틈에서 빛을 안고 나왔어요. 모두 나눠 가져요',one:1,go(mine){if(mine)grow(-20);me.picks++}},
    {n:'벽 두드리기',d:'모두 궁극기 게이지 100%',r:'안쪽에서 누군가 똑똑 대답했어요',kind:1,go(){me.ult=100}}]},
  mirror:{n:'깨진 거울',s:'조각마다 우리가 받은 축복이 비쳐요',o:[
    {n:'조각 맞추기',d:'각자 보유한 축복 1개를 한 단계 강화',r:'거울 속의 우리가 조금 더 커 보여요',go(){const L=owned(),k=L.sort((a,b)=>me.bl[b]-me.bl[a])[0];if(!k){me.picks++;return}me.bl[k]++;me.mh=extraHp();soon(2.7,()=>toast(`${BLESS[k].n}: ${me.bl[k]}단계로 강화`))}},
    {n:'조각 내려놓기',d:'가장 낮은 축복 1개를 잃고 새 축복 2개 선택',r:'가벼워진 손으로 새 빛을 집어요',go(){const k=Object.keys(me.bl).filter(k=>BLESS[k]&&me.bl[k]>0).sort((a,b)=>me.bl[a]-me.bl[b])[0];if(k){delete me.bl[k];me.offer=null;me.mh=extraHp();me.hp=Math.min(me.hp,maxHp(me));if(k==='ring'&&bot)bot.mh=me.mh}me.picks+=k?2:1}}]},
  fire:{n:'꺼져 가는 모닥불',s:'땔감이 없어요. 불이라고는 우리 등불뿐이에요',o:[
    {n:'우리 불 나눠 주기',d:'궁극기 게이지 모두 소모, 이 지역에서 방마다 체력 20% 회복',r:'모닥불이 살아났어요. 다음에 올 손님도 춥지 않겠어요',kind:1,warm:.2,go(){me.ult=0}},
    {n:'불씨 챙기기',d:'이번 모험 동안 주는 피해 +8%, 받는 피해 +5%',r:'손에 쥔 불씨가 뜨거워요. 모닥불은 꺼졌어요',go(){sharp(.08)}},
    {n:'떠내려온 등불 쓰기',d:'밀어 보낸 배의 등불. 방마다 체력 20% 회복',r:'호수에서 보낸 등불이 여기까지 왔어요',kind:1,warm:.2,need:()=>chose('ferry',2)}]},
  frozen:{n:'얼음 속의 나그네',s:'등에 자루를 멘 채 얼어 있어요. 아직 숨을 쉬어요',o:[
    {n:'품에 안아 녹이기',d:'각자 체력 45% 소모, 나그네가 축복 1개 선물',r:'나그네가 고맙다며 자루를 풀었어요',kind:1,go(){lose(.45);me.picks++}},
    {n:'자루만 꺼내기',d:'각자 빛조각 +50, 다음 전투에 정예 등장',r:'자루는 가벼웠어요. 뒤에서 얼음 깨지는 소리가 나요',due:'guest',go(){coins(50)}}]},
  wish:{n:'식지 않은 별',s:'아직 따뜻한 별이 하나 있어요. 소원은 하나만 들어준대요',o:[
    {n:'강해지게 해 줘',d:'각자 축복 1개 획득',r:'별이 천천히 식으면서 빛을 나눠 줬어요',go(){me.picks++}},
    {n:'함께 돌아가게 해 줘',d:'재도전 횟수 +1',r:'별이 등불 심지에 앉았어요. 한 번 더 돌아올 수 있어요',relit:1,need:()=>counted(),ok:()=>relits()<relitMax(R.t),no:'재도전 횟수가 이미 최대입니다'},
    {n:'그 아이에게 남겨 둘게',d:'아무것도 받지 않고 발자국의 주인 몫으로 남기기',r:'별을 발자국 옆에 두고 가요. 뒤에서 누가 작게 웃었어요',kind:2},
    {n:'함께 돌아가게 해 줘',d:'모두 최대 체력 +25',r:'별이 등불 심지에 앉았어요. 돌아가는 길까지 환해요',need:()=>!counted(),go(){grow(25)}}]},
  burden:{n:'너무 뜨거운 별',s:'지고 가면 힘이 되지만, 한 사람밖에 못 들어요',o:[
    {n:'한 명이 지고 가기',d:'그 사람만 이번 모험 동안 주는 피해 +30%, 받는 피해 +18%',r:'별을 진 사람의 발밑이 환해요',one:1,go(mine){if(mine){sharp(.3);ring(me.x,me.y-36,190,'#ffd569',.8,9)}}},
    {n:'보스 앞에 묻어 두기',d:'이 지역 보스가 체력 12%를 잃고 등장',r:'별을 묻었어요. 이 지역의 보스가 밟을 거예요',due:'boss'}]}};
const PAIRS={4:['ferry','bell'],5:['feast','captive'],6:['crack','mirror'],7:['fire','frozen'],8:['wish','burden']};
/* 어느 방에 무엇이 있는지는 판의 씨앗 숫자와 방 번호로만 정해서 모두에게 같아요 */
/* 지역의 1번째 방에서는 길에서 만난 사람에게 대답해요(folk.js의 'n'+지역). 오늘의 숲에는 없어요 */
const choiceKey=(d=R.d,s=R.seed)=>{if(d>0&&stepOf(d)===1&&!dayOf(s)&&CHOICES['n'+zoneOf(d,s)])return'n'+zoneOf(d,s);const L=d>0&&PAIRS[zoneOf(d,s)],i=[0,0,1,0,0,2][stepOf(d)];return L&&i?L[(i+(s>>3)+partOf(d))%2]:''};
const optsOf=k=>CHOICES[k].o,shownOpts=k=>optsOf(k).map((o,i)=>({...o,i})).filter(o=>!o.need||o.need());

/* 이번 판에서 고른 것: m[방 번호]=[몇 번째, 고른 사람, 나중 일이 일어난 방]. 서로 가진 것을 합쳐서 모두 같아져요 */
let fates={seed:0,m:{},b:{}},pick2={i:-1,h:0,want:0,at:[],of:0,ep:-1,met:0,say:0};me.fd=[0,0,0,0,0]; // fd=이미 받은 것: 방에 들어올 때, 방을 깼을 때, 골랐을 때, 부탁 값(지역), 퀴즈
const fateAt=d=>fates.seed===R.seed?fates.m[d]:undefined,optAt=d=>{const f=fateAt(d);return f?optsOf(choiceKey(d))?.[f[0]]:undefined};
const fateDays=()=>fates.seed===R.seed?Object.keys(fates.m).map(Number):[];
const chose=(k,i)=>fateDays().some(d=>choiceKey(d)===k&&fates.m[d][0]+1===i),kindness=()=>fateDays().reduce((a,d)=>a+(optAt(d)?.kind||0),0);
const relitGift=()=>optAt(R.d)?.relit?1:0; // run.js의 relits가 더해요
let endKind=0;const warmEnd=()=>endKind>=4; // 마지막 이야기의 한 줄이 달라져요
const packFates=()=>fates.seed===R.seed&&(fateDays().length||Object.keys(fates.b).length)?[fates.seed,fateDays().map(d=>[d,...fates.m[d]]),Object.entries(fates.b).map(([p,b])=>[+p,b])]:undefined;
/* 친구나 저장에서 온 것은 범위를 확인하고 합쳐요 */
function mergeFates(q,lead){if(!Array.isArray(q)||q[0]!==R.seed||!Array.isArray(q[1]))return;if(fates.seed!==R.seed)fates={seed:R.seed,m:{},b:{}};
  for(const v of q[1].slice(0,32)){if(!Array.isArray(v))continue;const d=num(v[0],0,MAXD)|0,k=choiceKey(d);if(!k||d>R.d||!optsOf(k)[v[1]|0])continue;const who=/^u[a-z0-9]{1,9}$/.test(v[2])?v[2]:'',used=num(v[3],0,MAXD)|0,f=fates.m[d];
    if(!f)fates.m[d]=[v[1]|0,who,used];else if(f[0]!==(v[1]|0)){if(lead)fates.m[d]=[v[1]|0,who,used]}else if(used>f[2])f[2]=used}
  if(Array.isArray(q[2]))for(const v of q[2].slice(0,8))if(Array.isArray(v)&&v[0]>=1&&v[0]<=8){const p=v[0]|0;fates.b[p]=fates.b[p]|num(v[1],0,2**21-1)|0}}
/* 판에 남는 값. 체크포인트로 돌아가면 그때의 선택과 받은 표시로 돌아가요. 푼 퀴즈(fd[4])만 그대로 남아요 */
keepRun('fate',{get:()=>({ch:packFates(),fd:me.fd}),back:(was,cur)=>({ch:quizKeep(was.ch,cur.ch),fd:[...was.fd.slice(0,4),cur.fd[4]]}),set:v=>{fates={seed:R.seed,m:{},b:{}};mergeFates(v.ch);me.fd=v.fd},clean:v=>{v=v&&typeof v==='object'?v:{};return{ch:Array.isArray(v.ch)?v.ch:null,fd:[0,1,2,3,4].map(i=>num(Math.floor(v.fd?.[i]),0,i===4?MAXD*4+8:MAXD))}}});

/* ----- 자리 ----- */
const choiceOpen=()=>!camp()&&R.k!=='halt'&&!!R.clear&&!!choiceKey()&&!fateAt(R.d)&&now()-R.clearAt>.9;
/* 등불, 문, 길 끝의 큰 등불과 겹치지 않는 곳에 놓아요 */
const evX=()=>{if(evX.ep===R.ep)return evX.x;const busy=[...R.gates.map(q=>q.x),...(R.k==='guard'?[W/2]:[]),...(R.k==='twin'?twinX():[]),...(R.k==='walk'?[walkEnd()]:[]),...(calmRoom()?[W/2]:[]),...(R.ev==='altar'?[altarX()]:[])],room=x=>Math.min(...busy.map(b=>Math.abs(b-x)),900);evX.ep=R.ep;
  return evX.x=[W-1040,W-1180,W-1320,W*.36,W*.3].reduce((a,b)=>room(b)>Math.max(room(a),a===W-1040&&room(a)>540?9e9:0)?b:a)};
const SPOT=66,gapOf=n=>n>2?236:270,spotsX=k=>{const L=shownOpts(k),n=L.length;return L.map((o,i)=>evX()+(i-(n-1)/2)*gapOf(n))};
const canPick=o=>!o.ok||o.ok();
function choiceTick(dt){
  if(camp()){if(fates.seed||me.fd[0]||me.fd[2]){fates={seed:0,m:{},b:{}};me.fd=[0,0,0,0,0]}return}
  if(fates.seed!==R.seed){fates={seed:R.seed,m:{},b:{}};me.fd=[0,0,0,0,0]}
  for(const o of S.others.values())if(o.ch&&o.ep===R.ep){mergeFates(o.ch,leader()===o.u);o.ch=null}
  const t=now(),age=t-R.at,c=pick2;if(c.ep!==R.ep)pick2={i:-1,h:0,want:0,at:[],of:0,ep:R.ep,met:0,say:0};
  if(!me.in||R.k==='halt')return;fateTick(t,age);rewardTick();
  /* 이 방에서 고른 것을 각자 한 번씩 받아요 */
  if(fateAt(R.d)&&me.fd[2]<R.d){me.fd[2]=R.d;takeFate(R.d)}
  if(!choiceOpen())return;const k=choiceKey(),L=shownOpts(k),X=spotsX(k),T=performance.now();
  if(!c.say&&me.picks<=0&&t-R.clearAt>2){c.say=1;toast(`${CHOICES[k].n}: 함께 선택하세요`)}
  if(Math.abs(me.x-evX())<420)c.met=1;
  const P=[me,...[...S.others.values()].filter(o=>o.r&&T-o.at<3000&&o.ld>0&&o.ep===R.ep)].filter(e=>!e.down),at=X.map(()=>0);let last=null;
  for(const e of P){const i=X.findIndex(x=>Math.abs(x-e.x)<SPOT&&e.y>ground(x)-70);e.spot=i;if(i>=0)at[i]++}
  let go=-1,want=0;L.forEach((o,i)=>{if(!canPick(o)||!at[i])return;const w=o.one?at[i]===1?P.length>1?4:2.4:0:at[i]===P.length?2:at[i]*2>P.length?7:0;if(w&&(go<0||w<want)){go=i;want=w}});
  c.at=at;c.of=P.length;if(go!==c.i){c.i=go;c.h=0}c.want=want;if(go<0)return;c.h+=dt;
  if(leads()&&c.h>=want){const o=L[go],who=o.one?P.find(e=>e.spot===go)?.u||'':'';fates.m[R.d]=[o.i,who,0];me.acted=1}}
function takeFate(d){const f=fateAt(d),o=optAt(d),x=evX(),y=ground(x);if(!o)return;o.go?.(!o.one||f[1]===me.u);
  me.acted=1;ring(x,y-50,240,o.kind?'#aab4ff':'#ffd569',.9,8);burst(x,y-60,o.kind?'#aab4ff':'#ffe2a0',26);sound('ready',{x});[0,2,4,5].forEach((n,i)=>soon(i*.1,()=>chime(n,.7)));
  toast(o.r);if(o.kind)soon(2.8,()=>toast('작은 발자국이 한 걸음 가까워졌어요'));soon(o.kind?1.6:1.1,askBless);skillButtons();stash()}

/* ----- 나중에 일어나는 일 -----
   방이 열리고 1.6초 뒤에 일어나요. 어느 방에서 일어났는지(f[2])를 길잡이가 적으면 모두 알고, 다시 켜면 그 방에서 또 일어나요 */
const HARM={weak:.25,boss:.12},dueRoom=(o,d)=>o.due==='boss'?R.k==='boss'&&partOf(d)===partOf(R.d):!calmRoom();
const dented=(q,part,id)=>{q.dents??=new Set();if(q.dents.has(id))return;q.dents.add(id);if(leads())q.mine+=Math.round(q.max*part);burst(q.x,q.y-q.h/2,'#ffe98a',MOBS[q.k].boss?24:8);ring(q.x,q.y-q.h/2,q.w+60,'#ffd569',.5,5);me.acted=1};
let dueDone={};
function fateTick(t,age){
  if(age>.7&&me.fd[0]<R.d){me.fd[0]=R.d;const w=Math.max(0,...fateDays().filter(d=>d<R.d&&partOf(d)===partOf(R.d)).map(d=>optAt(d)?.warm||0));if(w&&!me.down){gainHp(maxHp(me)*w);ring(me.x,me.y-34,110,'#ffd98a',.6,5)}}
  if(R.clear){if(R.clear===1&&R.paid&&me.fd[1]<R.d){me.fd[1]=R.d;const n=fateDays().filter(d=>fates.m[d][2]===R.d&&optAt(d).gift).length;if(n&&R.d<lastOf()){me.picks+=n;soon(.5,()=>toast('종소리를 듣고 온 손님을 이겼습니다! 축복 1개 추가'));soon(1.3,askBless)}}return}
  if(age<1.6)return;const fresh=d=>dueDone[d]!==R.ep&&(dueDone[d]=R.ep,true);
  for(const d of fateDays()){const o=optAt(d),f=fates.m[d];if(!o?.due||d>=R.d||f[2]&&f[2]!==R.d||!dueRoom(o,d))continue;
    if(!f[2]){if(!leads())continue;f[2]=R.d;me.acted=1}
    const first=fresh(d);if(o.due==='guest'){if(first){if(leads()){const L=POOL[zoneOf(R.d)],F=F1(),x=F?F.x<W/2?Math.min(W-200,F.x+560):Math.max(200,F.x-560):W/2;spawn(L[(R.seed+R.d)%3][0],x,1).awake=true}toast(o.gift?'종소리를 들은 정예 등장! 이기면 축복 1개 추가':'뒤쫓아 온 정예 등장!')}}
    else{for(const q of alive())if(o.due==='weak'||MOBS[q.k].boss)dented(q,MOBS[q.k].boss?HARM.boss:HARM.weak,d);if(first)toast(o.due==='weak'?'적들이 아직 잠에서 덜 깼습니다':choiceKey(d)==='burden'?'묻어 둔 별이 보스 발밑에서 폭발!':'창병이 알려 준 약점입니다. 보스가 비틀거립니다')}}
  if(R.k==='boss'&&age>2&&taskDent()){for(const q of alive())if(MOBS[q.k].boss)dented(q,HARM.boss,'task');if(fresh('task'))toast('부탁을 들어준 덕분에 보스가 머뭇거립니다')}
  /* 발자국의 주인을 생각해 준 만큼, 마지막 보스 앞에서 어둠이 거들어요 */
  if(R.k==='boss'&&R.d>=lastOf()&&age>2.6){const n=kindness();endKind=n;if(n>=2){const p=Math.min(.2,.04*n);for(const q of alive())if(MOBS[q.k].boss)dented(q,p,'end');if(fresh('end'))toast('등 뒤의 어둠이 보스의 눈을 가립니다')}}}

/* ----- 이름표 ----- */
const wrapText=(s,w)=>{const L=[''];for(const v of s.split(' ')){const z=L.at(-1)?L.at(-1)+' '+v:v;if(g.measureText(z).width>w&&L.at(-1))L.push(v);else L[L.length-1]=z}return L};
const choiceSeen=()=>me.in&&choiceOpen()&&Math.abs(me.x-evX())<560;
/* 고르는 자리가 모두 보이게: 다가갈수록 자리의 가운데를 비추고, 바닥의 번호가 버튼에 가리지 않게 땅을 조금 올리거나 내려요. 보는 자리만 옮기고 판정은 그대로예요 */
const boxOn=()=>choiceSeen()&&!sceneOn()&&!(quizLow()&&chat.id); // 휴대폰에서는 말풍선이 먼저. 자리로 걸어가면 상자가 나와요
const choiceCam=x=>{if(!choiceSeen())return x;const d=Math.abs(me.x-evX());return clamp(lerp(x,evX(),clamp((560-d)/220,0,1)),me.x-vw*.42,me.x+vw*.42)};
let dip=0;const pickSpots=()=>boxOn()?spotsX(choiceKey()):quizSeen()?[0,1,2,3].map(ansX):null;
function dipTick(dt){const X=me.in?pickSpots():null,low=Math.min(cam.y+vh*.5,touch?175:Math.max(118,126/sc));let to=0;if(X){const y=Math.max(...X.map(ground))+42;if(touch||quizLow())to=boxOn()?Math.max(0,low-y-16/sc):Math.min(0,low-y-(touch?72:0)/sc);else if(!touch&&((X[0]+X.at(-1))/2-X[0]>vw/2-350/sc))to=Math.min(0,low-y-134/sc)}dip+=(to-dip)*(1-Math.exp(-4*dt))}
/* 화면 맨 아래의 숲 좌표 */
const lowEdge=()=>Math.min(cam.y+vh*.5,touch?175:me.in?Math.max(118,126/sc):150)-dip;
/* 글이 화면 옆으로 잘리지 않는 자리: x에 두되 폭의 반(h)만큼 안쪽으로 */
const inX=(x,h,l=0)=>clamp(x,cam.x-vw/2+h+8+l,cam.x+vw/2-h-8),partyW=()=>quizLow()?164/sc:0,inView=x=>Math.abs(x-cam.x)<vw/2-6;
/* 고리의 번호와 앞쪽 반: 불꽃과 이펙트보다 위에 그려요. 땅 아래는 화면이 끝날 수 있어서 번호만 두고, 긴 글은 위쪽 상자에 적어요 */
function spotMark(x,no,on,dim,F,more){if(!vw||Math.abs(x-cam.x)>vw/2+SPOT)return;const y=ground(x);g.save();g.globalAlpha=dim?.4:1;g.lineCap='butt';for(const[w,c]of[[5,'#04060acc'],[2.4,on?'#ffd569':'#c9dcff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.ellipse(x,y+2,SPOT-8,11,0,.12,Math.PI-.12);g.stroke()}
  if(Math.abs(x-cam.x)>vw/2-24){g.restore();return}g.globalAlpha=dim?.5:1;g.textAlign='center';g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#04060ad9';g.font=`700 ${Math.min(fz(16),20)}px "Gowun Batang",serif`;const s=no+(more?` · ${more}`:'');g.strokeText(s,x,y+33);g.fillStyle=on?'#ffe2a0':'#f1fbf5';g.fillText(s,x,y+33);g.restore()}
/* 고르는 상자: 칸마다 바닥의 자리 바로 위에 와요. 화면 끝이나 윗줄 버튼에 닿으면 안쪽으로 비켜요 */
function labelChoice(vis,F){
  if(!choiceOpen()||sceneOn())return;const k=choiceKey(),x=evX(),C=CHOICES[k],L=shownOpts(k),X=spotsX(k),c=pick2,low=quizLow(),serif=s=>`700 ${fz(s)}px "Gowun Batang",serif`;g.textAlign='center';
  const text=(s,x,y,col)=>{g.lineWidth=4;g.strokeStyle='#04060ad9';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};
  if(boxOn())L.forEach((o,i)=>spotMark(X[i],i+1,c.i===i||me.spot===i,!canPick(o),F));
  if(!choiceSeen()){if(!inView(x))return;const y=low?Math.max(ground(x)-232,yOf(80)):ground(x)-232;g.font=serif(21);text(C.n,inX(x,g.measureText(C.n).width/2,partyW()),y,'#f3cf86');g.font=F(14);wrapText(C.s,460).forEach((s,i)=>text(s,inX(x,g.measureText(s).width/2,partyW()),y+(i+1)*(fz(14)+6),'#efe6d0'));return}
  if(!boxOn())return;
  const n=L.length,side=partyW(),most=vw-(low?side+16/sc:24),gap=Math.min(gapOf(n),(most-20)/n),w=gap*n+20,f=fz(16),d=fz(13),lh=d+5;
  g.font=F(16);const N=L.map(o=>wrapText(o.n,gap-34)),nl=Math.max(...N.map(a=>a.length));g.font=F(13);const D=L.map(o=>wrapText(canPick(o)?o.d:o.no,gap-26)),dl=Math.max(...D.map(a=>a.length)),tw=(g.font=serif(19),g.measureText(C.n).width),sw=(g.font=F(13),g.measureText(C.s).width),row=(low||touch)&&tw+sw+50<w,S=row?[]:wrapText(C.s,w-40),many=c.of>1;
  const head=12+fz(19)+S.length*lh+9,h=head+12+nl*(f+4)+4+dl*lh+(many?lh+2:0)+8,px=clamp(x,cam.x-vw/2+w/2+8+side,cam.x+vw/2-w/2-8);
  const py=Math.max(ground(x)-262-h,yOf(low?56:touch?64:84)),x0=px-w/2,by=py+head;
  g.fillStyle='#07090df0';g.fillRect(x0,py,w,h);g.strokeStyle='#c9a96a99';g.lineWidth=1.4;g.strokeRect(x0,py,w,h);
  g.font=serif(19);g.fillStyle='#f3cf86';g.fillText(C.n,row?px-sw/2-6:px,py+10+fz(19)*.9);g.font=F(13);g.fillStyle='#d8d2c2';if(row)g.fillText(C.s,px+tw/2+6,py+9+fz(19)*.9);S.forEach((s,i)=>g.fillText(s,px,py+12+fz(19)+(i+1)*lh-2));
  g.fillStyle='#c9a96a4d';g.fillRect(x0+12,by,w-24,1);
  L.forEach((o,i)=>{const on=c.i===i,mine=me.spot===i,ok=canPick(o),X0=x0+10+i*gap,X1=X0+gap/2;
    if(on||mine){g.fillStyle=on?'#ffd5691f':'#ffd56912';g.fillRect(X0,by+1,gap,h-head-1)}if(i){g.fillStyle='#c9a96a33';g.fillRect(X0,by+12,1,h-head-24)}
    if(on&&c.want){g.fillStyle='#ffd569';g.fillRect(X0,py+h-3,gap*Math.min(1,c.h/c.want),3)}
    g.globalAlpha=ok?1:.55;let Y=by+12;g.font=F(16);g.fillStyle=on||mine?'#ffe2a0':'#f1fbf5';N[i].forEach((s,j)=>{g.fillText(j?s:`${i+1}. ${s}`,X1,Y+f*.86);Y+=f+4});Y+=4;g.font=F(13);g.fillStyle='#c9d6cf';for(const s of D[i]){g.fillText(s,X1,Y+d*.86);Y+=lh}
    const m=c.at[i]|0,s=!m||!many?'':o.one?m>1?'한 명만 가능':'한 명 서 있음':`${m}/${c.of}명`;if(s){g.fillStyle='#ffd98a';g.fillText(s,X1,by+12+nl*(f+4)+4+dl*lh+2+d*.86)}g.globalAlpha=1})}
