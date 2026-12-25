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
    {n:'등불을 건져요',d:'각자 축복 하나. 최대 체력이 10 줄어요',r:'물이 뼛속까지 차가웠어요. 그래도 등불은 따뜻해요',go(){grow(-10);me.picks++}},
    {n:'배를 밀어 보내요',d:'이 지역에서는 방마다 체력을 15% 회복해요',r:'배가 불을 싣고 안개 속으로 떠나요. 누군가 받겠지요',kind:1,warm:.15}]},
  bell:{n:'물속의 종',s:'물 밑의 종에 줄이 매여 있어요. 당기면 무언가 듣겠지요',o:[
    {n:'줄을 당겨요',d:'다음 싸움에 정예가 와요. 이기면 축복 하나 더',r:'종소리가 멀리 퍼졌어요. 다음 싸움에 손님이 와요',due:'guest',gift:1},
    {n:'종을 잠재워요',d:'다음 싸움의 적이 체력 25%를 잃은 채 나와요',r:'물속이 조용해졌어요. 다음 싸움의 적은 잠이 덜 깼을 거예요',due:'weak'}]},
  feast:{n:'차려진 식탁',s:'주인 없는 식탁에 아직 김이 나요',o:[
    {n:'앉아서 먹어요',d:'최대 체력이 25 늘고, 밥값으로 빛조각 20을 내요',r:'배가 든든해요. 빛조각은 접시 옆에 두고 왔어요',go(){grow(25);coins(-20)}},
    {n:'은그릇을 챙겨요',d:'각자 빛조각 45. 다음 싸움에 정예가 쫓아와요',r:'짐이 묵직해요. 뒤에서 발소리가 나요',due:'guest',go(){coins(45)}},
    {n:'한 자리를 비워 둬요',d:'조금만 먹고 체력을 모두 회복해요',r:'빈 의자 앞에 따뜻한 접시를 하나 두고 가요',kind:1,go(){gainHp(1e4)}}]},
  captive:{n:'덩굴에 묶인 창병',s:'"나도 갇혔어. 풀어 주면 이 성의 주인 이야기를 해 줄게"',o:[
    {n:'덩굴을 뜯어내요',d:'각자 체력 40%를 잃어요. 이 지역 보스가 12% 약해져요',r:'창병이 보스의 다친 곳을 알려 줬어요',kind:1,due:'boss',go(){lose(.4)}},
    {n:'창을 넘겨받아요',d:'이번 판 동안 주는 피해 8%, 받는 피해 5% 증가',r:'창병은 창을 내주고 눈을 감았어요',go(){sharp(.08)}}]},
  crack:{n:'빛이 갇힌 틈',s:'한 사람이 겨우 들어갈 틈 안쪽에 빛이 갇혀 있어요',o:[
    {n:'한 명이 들어가요',d:'들어간 사람은 최대 체력이 20 줄고, 모두 축복 하나',r:'틈에서 빛을 안고 나왔어요. 모두 나눠 가져요',one:1,go(mine){if(mine)grow(-20);me.picks++}},
    {n:'벽을 똑똑 두드려요',d:'모두 궁극기 게이지가 가득 차요',r:'안쪽에서 누가 똑똑 대답했어요',kind:1,go(){me.ult=100}}]},
  mirror:{n:'깨진 거울',s:'조각마다 우리가 받은 축복이 비쳐요',o:[
    {n:'조각을 맞춰요',d:'각자 받은 축복 하나가 한 단계 자라요',r:'거울 속의 우리가 조금 더 커 보여요',go(){const L=owned(),k=L.sort((a,b)=>me.bl[b]-me.bl[a])[0];if(!k){me.picks++;return}me.bl[k]++;me.mh=extraHp();soon(2.7,()=>toast(`${BLESS[k].n}: ${me.bl[k]}단계가 됐어요`))}},
    {n:'조각을 내려놓아요',d:'가장 낮은 축복 하나가 사라지고, 축복 둘을 골라요',r:'가벼워진 손으로 새 빛을 집어요',go(){const k=Object.keys(me.bl).filter(k=>BLESS[k]&&me.bl[k]>0).sort((a,b)=>me.bl[a]-me.bl[b])[0];if(k){delete me.bl[k];me.offer=null;me.mh=extraHp();me.hp=Math.min(me.hp,maxHp(me));if(k==='ring'&&bot)bot.mh=me.mh}me.picks+=k?2:1}}]},
  fire:{n:'꺼져 가는 모닥불',s:'땔감이 없어요. 불이라고는 우리 등불뿐이에요',o:[
    {n:'우리 불을 나눠요',d:'궁극기 게이지를 비워요. 이 지역에서는 방마다 20% 회복',r:'모닥불이 살아났어요. 다음에 올 손님도 춥지 않겠어요',kind:1,warm:.2,go(){me.ult=0}},
    {n:'불씨를 챙겨요',d:'이번 판 동안 주는 피해 8%, 받는 피해 5% 증가',r:'손에 쥔 불씨가 뜨거워요. 모닥불은 꺼졌어요',go(){sharp(.08)}},
    {n:'떠내려온 등불을 써요',d:'밀어 보낸 배의 등불이에요. 방마다 20% 회복해요',r:'호수에서 보낸 등불이 여기까지 왔어요',kind:1,warm:.2,need:()=>chose('ferry',2)}]},
  frozen:{n:'얼음 속의 나그네',s:'등에 자루를 멘 채 얼어 있어요. 아직 숨을 쉬어요',o:[
    {n:'품에 안아 녹여요',d:'각자 체력 45%를 잃어요. 나그네가 축복 하나를 줘요',r:'나그네가 고맙다며 자루를 풀었어요',kind:1,go(){lose(.45);me.picks++}},
    {n:'자루만 꺼내요',d:'각자 빛조각 50. 다음 싸움에 정예가 따라와요',r:'자루는 가벼웠어요. 뒤에서 얼음 깨지는 소리가 나요',due:'guest',go(){coins(50)}}]},
  wish:{n:'식지 않은 별',s:'아직 따뜻한 별이 하나 있어요. 소원은 하나만 들어준대요',o:[
    {n:'강해지게 해 줘',d:'각자 축복 하나',r:'별이 천천히 식으면서 빛을 나눠 줬어요',go(){me.picks++}},
    {n:'함께 돌아가게 해 줘',d:'체크포인트로 돌아갈 수 있는 횟수를 하나 더 받아요',r:'별이 등불 심지에 앉았어요. 한 번 더 돌아올 수 있어요',relit:1,need:()=>counted(),ok:()=>relits()<relitMax(R.t),no:'돌아갈 횟수가 이미 가득해요'},
    {n:'그 아이에게 남겨 둘게',d:'우리는 받지 않아요. 발자국의 주인 몫으로 둬요',r:'별을 발자국 옆에 두고 가요. 뒤에서 누가 작게 웃었어요',kind:2},
    {n:'함께 돌아가게 해 줘',d:'모두 최대 체력이 25 늘어요',r:'별이 등불 심지에 앉았어요. 돌아가는 길까지 환해요',need:()=>!counted(),go(){grow(25)}}]},
  burden:{n:'너무 뜨거운 별',s:'지고 가면 힘이 되지만, 한 사람밖에 못 들어요',o:[
    {n:'한 명이 지고 가요',d:'그 사람만 이번 판 동안 주는 피해 30%, 받는 피해 18% 증가',r:'별을 진 사람의 발밑이 환해요',one:1,go(mine){if(mine){sharp(.3);ring(me.x,me.y-36,190,'#ffd569',.8,9)}}},
    {n:'보스 앞에 묻어 둬요',d:'이 지역 보스가 12% 다친 채로 시작해요',r:'별을 묻었어요. 이 지역의 보스가 밟을 거예요',due:'boss'}]}};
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
keepRun('fate',{get:()=>({ch:packFates(),fd:me.fd}),back:(was,cur)=>({ch:was.ch,fd:[...was.fd.slice(0,4),cur.fd[4]]}),set:v=>{fates={seed:R.seed,m:{},b:{}};mergeFates(v.ch);me.fd=v.fd},clean:v=>{v=v&&typeof v==='object'?v:{};return{ch:Array.isArray(v.ch)?v.ch:null,fd:[0,1,2,3,4].map(i=>num(Math.floor(v.fd?.[i]),0,i===4?MAXD*4+8:MAXD))}}});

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
  if(!c.say&&me.picks<=0&&t-R.clearAt>2){c.say=1;toast(`${CHOICES[k].n}: 어떻게 할지 함께 정해요`)}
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
  if(R.clear){if(R.clear===1&&R.paid&&me.fd[1]<R.d){me.fd[1]=R.d;const n=fateDays().filter(d=>fates.m[d][2]===R.d&&optAt(d).gift).length;if(n&&R.d<lastOf()){me.picks+=n;soon(.5,()=>toast('종소리를 듣고 온 손님을 이겼어요. 축복을 하나 더 받아요'));soon(1.3,askBless)}}return}
  if(age<1.6)return;const fresh=d=>dueDone[d]!==R.ep&&(dueDone[d]=R.ep,true);
  for(const d of fateDays()){const o=optAt(d),f=fates.m[d];if(!o?.due||d>=R.d||f[2]&&f[2]!==R.d||!dueRoom(o,d))continue;
    if(!f[2]){if(!leads())continue;f[2]=R.d;me.acted=1}
    const first=fresh(d);if(o.due==='guest'){if(first){if(leads()){const L=POOL[zoneOf(R.d)],F=F1(),x=F?F.x<W/2?Math.min(W-200,F.x+560):Math.max(200,F.x-560):W/2;spawn(L[(R.seed+R.d)%3][0],x,1).awake=true}toast(o.gift?'종소리를 들은 정예가 왔어요. 이기면 축복을 하나 더 받아요':'정예가 뒤따라왔어요')}}
    else{for(const q of alive())if(o.due==='weak'||MOBS[q.k].boss)dented(q,MOBS[q.k].boss?HARM.boss:HARM.weak,d);if(first)toast(o.due==='weak'?'적들이 아직 잠이 덜 깼어요':choiceKey(d)==='burden'?'묻어 둔 별이 보스 발밑에서 터졌어요':'창병이 말한 곳이에요. 보스가 비틀거려요')}}
  if(R.k==='boss'&&age>2&&taskDent()){for(const q of alive())if(MOBS[q.k].boss)dented(q,HARM.boss,'task');if(fresh('task'))toast('부탁을 들어준 덕분이에요. 보스가 머뭇거려요')}
  /* 발자국의 주인을 생각해 준 만큼, 마지막 보스 앞에서 어둠이 거들어요 */
  if(R.k==='boss'&&R.d>=lastOf()&&age>2.6){const n=kindness();endKind=n;if(n>=2){const p=Math.min(.2,.04*n);for(const q of alive())if(MOBS[q.k].boss)dented(q,p,'end');if(fresh('end'))toast('등 뒤의 어둠이 보스의 눈을 가려 줘요')}}}

/* ----- 이름표 ----- */
const wrapText=(s,w)=>{const L=[''];for(const v of s.split(' ')){const z=L.at(-1)?L.at(-1)+' '+v:v;if(g.measureText(z).width>w&&L.at(-1))L.push(v);else L[L.length-1]=z}return L};
const choiceSeen=()=>me.in&&choiceOpen()&&Math.abs(me.x-evX())<560;
function labelChoice(vis,F){
  if(!choiceOpen())return;const k=choiceKey(),x=evX();if(!vis(x,460))return;const C=CHOICES[k],L=shownOpts(k),X=spotsX(k),c=pick2,near=Math.abs(me.x-x)<560,h=fz(13)+5,text=(s,x,y,col)=>{g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};g.textAlign='center';g.lineWidth=4;g.strokeStyle='#04060ad9';
  const top=quizLow()?Math.max(ground(x)-232,yOf(80)):ground(x)-232;g.font=`700 ${fz(21)}px "Gowun Batang",serif`;text(C.n,x,top,'#f3cf86');g.font=F(14);wrapText(C.s,460).forEach((s,i)=>text(s,x,top+(i+1)*(fz(14)+6),'#efe6d0'));if(!near)return;
  L.forEach((o,i)=>{const on=c.i===i,y=ground(X[i])+30,ok=canPick(o),mine=me.spot===i&&choiceOpen();g.globalAlpha=ok?1:.55;g.font=F(16);text(o.n,X[i],y+fz(16),on||mine?'#ffe2a0':'#f1fbf5');g.font=F(13);let Y=y+fz(16)+h;for(const s of wrapText(ok?o.d:o.no,gapOf(L.length)-22)){text(s,X[i],Y,'#c9d6cf');Y+=h}
    const n=c.at[i]|0,s=!n||c.of<2?'':o.one?n>1?'한 명만 서요':'':`${n}/${c.of}명`;if(s)text(s,X[i],Y,'#ffd98a');g.globalAlpha=1;if(on&&c.want)bar(X[i],ground(X[i])-94,96,Math.min(1,c.h/c.want),0,'#ffd569')})}
