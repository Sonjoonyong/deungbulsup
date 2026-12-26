/* ===== 한 판: 큰 나무 → 방 → 갈림길 → 다음 방 =====
   방 번호 ep는 커지기만 해요. 더 큰 번호를 들으면 그 방으로 따라가요. */
const ROOMS={camp:{n:'큰 나무'},hunt:{n:'섬멸',d:'길 위의 적을 모두 처치하세요',w:5},wave:{n:'습격',d:'몰려오는 적을 세 번 막아 내세요',w:3},guard:{n:'등불 지키기',d:'등불이 꺼지지 않게 지키세요',w:3},glow:{n:'반딧불 찾기',d:'흩어진 불빛을 모두 모으세요',w:3},twin:{n:'떨어진 등불',d:'등불마다 나눠 서서 함께 밝히세요',w:3},walk:{n:'길 잃은 불씨',d:'작은 불씨를 길 끝의 꺼진 등불까지 호위하세요',w:3},nest:{n:'적의 둥지',d:'적이 나오는 둥지를 모두 부수세요',w:3},
  horde:{n:'끝없는 무리',d:'적이 아주 많고 보상도 커집니다',go:'쓸어버리며 버티세요. 많이 잡을수록 보상이 커집니다',w:0},elite:{n:'정예',d:'금빛 정예가 기다립니다. 축복 2번',w:2.4},chief:{n:'중간 보스',d:'이 지역을 다스리는 강적입니다. 이기면 큰 축복',w:0},halt:{n:'모닥불',d:'모두 모이면 문으로 이동해 모험을 이어 가세요',w:0},rest:{n:'쉼터',d:'회복이나 축복 중 하나를 선택하세요',w:0},spring:{n:'속삭이는 샘',d:'무언가를 바치고 힘을 얻습니다',w:1.5},trade:{n:'떠돌이 상인',d:'빛조각으로 물건을 살 수 있습니다',w:1.5},dice:{n:'도깨비 내기판',d:'가진 것을 걸고 더 좋은 것을 노리세요',w:0},boss:{n:'보스',d:'깊은 숲의 주인',w:0}};
const TIERS=6,DICE=.35; // 지역의 여섯 번째 방에서 도깨비 내기판 문이 나올 확률. 긴 모험 한 판에 두세 번이에요
const calmRoom=(k=R.k)=>k==='nook'||k==='halt'||k==='rest'||k==='spring'||k==='trade'||k==='dice';
/* 체크포인트: 지역마다 셋. 첫 방, 우두머리를 이긴 다음 방(5번째), 보스 방(8번째)에 들어설 때 켜져요.
   모두 쓰러지면 함께 마지막 체크포인트로 돌아가요. 축복과 판마다 남는 값은 저마다 그때의 것으로 되돌아가고(S.cp), 체력은 가득 차요.
   횟수는 세지 않아요(free). 깊이 from부터만 start번으로 시작해 보스를 이길 때마다 하나씩, max번까지예요 */
const CHECK=[1,5,PER],checkOf=d=>d-stepOf(d)+CHECK.findLast(s=>s<=stepOf(d)),isCheck=d=>checkOf(d)===d;
const RELIT={from:5,start:2,max:3,free:9},relitMax=t=>t>=RELIT.from?RELIT.max:RELIT.free,relitStart=t=>t>=RELIT.from?RELIT.start:RELIT.free,counted=()=>R.t>=RELIT.from;
const relits=()=>camp()?0:Math.min(relitMax(R.t),(R.fl|0)+(R.k==='boss'&&R.clear===1?1:0)+relitGift()); // 지금 이긴 보스의 몫과, 이 방에서 별에게 빈 몫까지
const R={after:'',bk:0,again:0,fl:0,lit:[],fire:0,flies:[],t:0,ep:0,seed:0,d:0,k:'camp',n:2,end:0,at:0,own:true,clear:0,wave:0,left:0,lamp:0,gates:[{x:TX,k:'hunt'}],hold:0,holdAt:0,next:0,wipe:0};
const run0={oath:0,bets:0,lost:0,rolls:0,just:0,t0:0,dmg:0,kills:0,heal:0,rooms:0,downs:0,seed:0,spare:0,bonus:0,hitHere:0,pals:0,got:0,relit:0,top:0};let tally={...run0};
const ROOM=R; // net-state의 core 안에서는 R이 반올림이라 다른 이름이 필요해요
const camp=()=>R.k==='camp';
const tellRoom=()=>[R.ep,R.seed,R.d,R.k,R.n,R.end,R.t,R.fl|0,R.k==='halt'?R.after:'',R.bk]; // after=모닥불의 문 너머가 어떤 방인지, bk=체크포인트로 돌아간 횟수
/* 길잡이: 적을 움직이고 다음 방을 정하는 한 사람. 막 들어온 사람은 상황을 다 들은 뒤에만 맡아요 */
const readyLead=()=>!document.hidden&&(R.own||now()-R.at>2.5);
function leader(minPatch=0){const T=performance.now(),L=[...S.others.values()].filter(o=>o.r&&T-o.at<3000&&o.ld>0&&(!minPatch||o.pv>=minPatch)).map(o=>[o.ld,o.u]);if(me.in)L.push([readyLead()?2:1,uid]);
  L.sort((a,b)=>b[0]-a[0]||(a[1]<b[1]?-1:1));return L[0]?.[1]}
const leads=()=>me.in&&leader()===uid;
/* 아직 대기방에 있는 사람은 세지 않아요. 막 함께 시작한 8초 동안은 들어오는 중이니 세요 */
const partyN=()=>{const T=performance.now(),went=now()-(LOB.went??-99)<8;return 1+[...S.others.values()].filter(o=>o.r&&T-o.at<4000&&(!o.lob||went)).length+(bot?1:0)};
/* R.n은 사람 수. 연습 친구와 하는 혼자는 1이에요. more=둘보다 많은 만큼, heft=적이 얼마나 세지는지 */
const more=()=>Math.max(0,R.n-2),heft=()=>R.n===2?Math.min(.6,.1+.11*R.t):more(); // 둘이면 얕은 곳은 혼자와 비슷하고 깊을수록 세져요
/* 모자란 역할은 숲이 조금 거들어요. 힐러가 없으면 조금씩 회복하고, 딜러가 없으면 피해가 늘어요 */
const LACK={healer:'숲이 체력을 서서히 회복시켜 줍니다',tank:'숲이 받는 피해를 줄여 줍니다',dealer:'숲이 주는 피해를 늘려 줍니다'},lackSay=()=>{const L=Object.keys(LACK).filter(lack);return L.length>1?`${L.map(t=>TYPES[t]).join('와 ')}가 없어 숲이 대신 도와줍니다`:L.length?`${TYPES[L[0]]}가 없어 ${LACK[L[0]]}`:''};
const lack=t=>R.n>1&&!camp()&&!fighters().some(e=>JOBS[e.r].t===t);
function gatesFor(seed,d){const x=W-215,n=d+1,s=stepOf(n);if(d>=lastOf(seed))return[];if(s===PER)return[{x,k:'boss'}];if(s===4)return[{x,k:'chief'}];
  const r=rngOf(seed+d*101),pool=['hunt','wave','guard',...(n>1?['glow','twin','walk','nest']:[]),...(n>2?['elite']:[]),...(s===3||s===6?[r()<.5?'spring':'trade']:[])],pick=()=>{let s=r()*pool.reduce((a,k)=>a+ROOMS[k].w,0),i=0;for(;i<pool.length-1;i++){s-=ROOMS[pool[i]].w;if(s<=0)break}return pool.splice(i,1)[0]};
  return hordeDoor(seed,[{x:x-250,k:pick()},{x,k:s===7?'rest':s===6&&r()<DICE?'dice':pick()}],n)}
/* 방장이 나가 모두의 연결이 잠깐 끊긴 사이에 다음 방으로 가면, 서로 혼자인 줄 알고 다른 방을 열지 않게 둘로 셈해요 */
const headN=()=>{const n=Math.max(1,partyN()-(bot?1:0));return n<2&&now()-palAt<15?2:n};
const campGates=()=>[{x:TX,k:'hunt'},{x:DAYX,k:'day'}];
function goRoom(k,end=0){ // 길잡이만 불러요
  if(k==='nook'){openNook();return}
  const fl=k==='camp'?0:camp()?relitStart(tierPick()):relits(),start=camp(),d=k==='camp'?0:R.d+(R.k==='halt'?0:1),day=k==='day';if(day)k='hunt';enterRoom([R.ep+1,start&&k!=='camp'?day?DAY0+today():1+Math.random()*1e6|0:R.seed,d,k,headN(),end,start&&k!=='camp'?tierPick():R.t,fl],true)}
/* 모두 쓰러졌을 때. 길잡이만 */
function relight(){const d=checkOf(R.d),k=d===R.d?R.k:S.cp?.d===d?S.cp.k:gatesFor(R.seed,d-1)[0].k;enterRoom([R.ep+1,R.seed,d,k,headN(),0,R.t,R.fl-(counted()?1:0),'',R.bk+1],true)}
/* 방 종류와 번호로 정해지는 숲길의 모양. 미리 그려 둘 때도 써요 */
const pathOf=(k,d)=>{if(k==='nook')return nookPath();const small=['boss','chief','wave','guard','twin','horde'].includes(k),quiet=calmRoom(k);return[R.seed+d*37,quiet?1800:small?2100:2700+(R.seed+d*53)%5*120,likeOf(zoneOf(d)),small||quiet]};
function enterRoom(q,own){
  if(q[3]==='camp'&&q[5]===3)leaveRun(); // 다 함께 처음부터(again.js)
  const z=myRun(q,own);if(z)wakeRun(z); // 창을 닫았다가 친구들에게 돌아온 사람은 하던 모습 그대로
  const wasHalt=R.k==='halt';if(wasHalt){R.k=R.after;R.clear=R.paid=0}R.t0=R.t;const was=R.d,sameRun=R.seed===q[1]&&was>0,bk=q[9]??(sameRun?R.bk:0),again=sameRun&&bk>R.bk,shown=again&&!me.back;
  nookMend(q);
  if(sameRun&&R.paid&&q[2]>was+1){tally.rooms+=q[2]-was-1;me.picks+=picksTo(q[2]-1)-picksTo(was)}
  /* 연결이 끊긴 사이에 방이 깨졌으면 못 받은 보상을 지금 받아요 */
  if(sameRun&&!R.paid&&(q[2]>was||q[5]===2)){tally.rooms+=q[2]>was?q[2]-was:1;if(R.k==='boss'&&R.clear!==2)bossFeats();if(q[2]>was)me.picks+=(R.clear===2?0:picksOf(R.k,was))+picksTo(q[2]-1)-picksTo(was)}
  Object.assign(R,{hk:0,hOn:0,ep:q[0],seed:q[1],d:q[2],k:q[3],n:q[4],end:q[5],t:q[6]|0,fl:q[7]|0,downAt:-9,own:!!own,at:now(),clear:0,wave:0,left:0,lamp:0,lampMax:0,hold:0,holdAt:0,next:0,wipe:0,quiet:0,paid:0,after:q[8]||'',bk});turnOff();if(again)backToCheck(shown);aidStep(again);if(R.k==='halt'){R.clear=R.paid=1;R.clearAt=now()}if(R.d!==was||camp()||wasHalt)endPause();if(!me.back)tally.got=0;R.again=!camp()&&sameRun&&R.d<=(tally.top|0)?1:0;
  if(camp())shapeCamp();else shapePath(...pathOf(R.k,R.d));
  paintLand();plantFlowers();fillRoom();lampIn();setTerrain();setLands();setSurprise();landSay();
  duetPending=lastUlt=null;
  tasks.length=shots.length=fx.length=fields.length=nums.length=bits.length=0;G.act=null;G.next=now()+3;
  R.gates=camp()?campGates():R.k==='halt'?[{x:W-215,k:R.after}]:gatesFor(R.seed,R.d);
  if(camp()&&was>0){if(R.end===3)afresh();else finish(R.end,was)}
  if(!camp()&&!sameRun){S.cp=null;tally={...run0,t0:now(),seed:R.seed,late:R.d>1};clearBless();me.picks=picksTo(R.d-1)+gift('first')+(omen('seed')?1:0);news=[];me.ult=0;me.cut=me.fury=me.debt=0;me.deals=null;putExtras();newMate(own)}
  if(camp()||!calmRoom())me.deals=null;if(!camp())$('end').hidden=true;
  for(const e of me.in?mineL():[me]){const h=!me.in&&me.maxWas||maxHp(e);if(again){e.down=0;e.hp=h;e.cd=[0,0,0]}else if(e.down||camp()){e.down=0;e.hp=camp()?h:h*.5}if(!camp()&&R.d!==was&&stepOf(R.d)===1&&R.d>1)e.hp=Math.min(h,e.hp+h*.5);
    e.x=camp()?TX-260+(e===bot?-70:standAt()*52):(R.k==='halt'?W*.36:120)+(e===bot?0:standAt()*50)+Math.random()*16;e.y=ground(e.x);e.vx=e.vy=0;e.g=true;e.on=null;e.an=null;e.dash=0;e.slam=0;e.inv=now()+(R.k==='boss'?3:1.5);e.saved=0;
    if(bl(e,'veil')&&!camp()){e.sh=30*bl(e,'veil');e.shT=now()+25}}
  if(me.in&&me.back)wearBack();cam.x=clamp(me.x,Math.min(vw/2,W/2),Math.max(W-vw/2,W/2));cam.y=me.y-70;me.acted=1;lastStr='';
  if(me.in){veil();const z=zoneOf(R.d);if(!camp())tally.hitHere=0,(R.d===1&&R.n>1&&soon(3.4,()=>{const s=lackSay();if(s)toast(s)})),shown?againTitle():R.k==='halt'?haltTitle():title(R.k==='boss'?bossName(mobs[0]):`${ZONES[z].n} · ${ROOMS[R.k].n}`,R.k==='boss'?LORE[mobs[0].k].who:R.d===1&&!novice()?omenSay(R.seed):stepOf(R.d)===1?ZONES[z].d:EVENTS[R.ev]?`${ROOMS[R.k].d} · ${EVENTS[R.ev]}`:ROOMS[R.k].go||ROOMS[R.k].d);askBless();if(!own&&!z&&!was&&R.d>1)soon(3.2,()=>toast('친구의 모험에 합류했습니다'))}
  if(!camp()){if(R.k!=='halt')tally.top=Math.max(tally.top|0,R.d);lightCheck()}
  stash()
}
function againTitle(){title('체크포인트에서 재시작',counted()?R.fl?`${R.fl}번 더 재도전할 수 있습니다`:'마지막 기회입니다':`${stepOf(R.d)}번째 방부터 · 축복은 그때의 상태로`,3200);[0,2,4].forEach((n,i)=>soon(.2+i*.12,()=>chime(n,.8)));ring(me.x,me.y-36,190,'#ffd569',.8,8)}
/* 화면을 잠깐 덮고 방 이름을 보여 줘요 */
function veil(){const v=$('veil');v.style.transition='none';v.style.opacity=1;void v.offsetWidth;v.style.transition='opacity .7s .12s';v.style.opacity=0}
/* 보스가 쓰러지면 화면이 하얗게 번쩍여요 */
function flash(){if(calm)return;const v=$('veil');v.style.transition='none';v.style.background='#fff6dc';v.style.opacity=.85;void v.offsetWidth;v.style.transition='opacity 1.1s';v.style.opacity=0;setTimeout(()=>{v.style.background=''},1200)}
/* 보스 방에 들어가면 잠깐 보스를 비춰요 */
const introBoss=()=>R.k==='boss'&&!R.clear&&now()-R.at<(R.again?.7:2.4)?mobs.find(q=>MOBS[q.k].boss):null;
let titleT=0;function title(a,b,ms=2600){const e=$('zone');e.replaceChildren(Object.assign(document.createElement('b'),{textContent:a}),Object.assign(document.createElement('span'),{textContent:b||''}));e.classList.add('on');clearTimeout(titleT);titleT=setTimeout(()=>e.classList.remove('on'),ms)}

/* 방의 목표를 살피고, 깨지면 문을 열어요 */
const alive=()=>mobs.filter(q=>!q.dead);
/* 친구들과 연결이 막 끊겨 혼자 남았으면, 혼자 쓰러져도 바로 끝내지 않고 다시 이어지기를 기다려요 */
let palAt=-99;
const cutOff=()=>{const T=performance.now();if([...S.others.values()].some(o=>o.r&&T-o.at<3000))palAt=now();else if(now()-palAt<15)return true;return false};
/* 다른 방으로 들어갈 때는 처음부터. 하던 판의 번호가 남아 있으면 친구들이 끌려와요 */
function freshRoom(){if(!R.ep)return;for(const id of['end','bless'])$(id).hidden=true;clearBless();me.picks=0;R.d=0;R.seed=0;enterRoom([0,0,0,'camp',2,0,0],true)}
function runTick(dt){
  const t=now(),lead=leads(),F=fighters(),cut=cutOff();tossTick(t);
  if(R.woke&&(camp()||allies().some(o=>o!==bot)))R.woke=0;
  if(!camp()){
    if(F.length&&F.every(e=>e.down))R.downAt=t;
    if(lead&&!R.clear){goal(dt,t);if(F.length&&F.every(e=>e.down&&!e.spare)){R.wipe+=dt;if(R.wipe>1.6&&!cut){if(R.fl>0)relight();else goRoom('camp',1);return}}else R.wipe=0}
    if(R.clear&&!R.paid){R.paid=1;cleared()}else if(!R.clear)R.paid=0;
    if(lead&&R.clear&&R.k!=='halt'&&R.d>=lastOf()&&t>R.clearAt+7){goRoom('camp',2);return}}
  /* 갈림길: 모두 모이면 잠깐 뒤, 절반 넘게 모이면 조금 더 기다렸다가 떠나요 */
  if(camp()||R.clear){
    const T=performance.now(),P=[me,...[...S.others.values()].filter(o=>o.r&&T-o.at<3000&&o.ld>0&&o.ep===R.ep)].filter(e=>!e.down),at=R.gates.map(()=>0);let busy=0;
    for(const e of P){const i=R.gates.findIndex(q=>Math.abs(q.x-e.x)<62&&e.y>ground(q.x)-(camp()?60:320));e.gate=i;if(i>=0)at[i]++;if(e===me?choosing():e.pk)busy++}
    const sum=at.reduce((a,b)=>a+b,0),all=sum===P.length&&!busy&&!voteDue()&&(!camp()||Math.max(...at)===sum),want=all?(camp()?2.6:R.k==='halt'&&missing().length?5:1.3):sum*2>P.length?9:0;R.sum=sum;R.of=P.length;
    if(want&&sum){R.hold+=dt;R.want=want;if(lead&&R.hold>=want)goRoom(R.gates[at.indexOf(Math.max(...at))].k)}else R.hold=0}
}
function cleared(){
  if(R.k==='nook'){nookDone();return}
  if(tally.got===R.d){soon(.6,askBless);return}tally.got=R.d; // 깬 뒤에 닫았다가 돌아온 방은 두 번 받지 않아요
  dareEnd();tally.rooms++;const n=R.clear===2?0:picksOf(R.k,R.d)+(R.altar?1:0)+hordePay();if(R.altar)gain('altar');if(R.k==='boss')bossFeats();if(R.d<lastOf())me.picks+=n;if(calmRoom())me.deals=dealsFor();
  if(R.k!=='boss'&&(R.d<3||R.clear===2))toast(R.clear===2?'등불이 꺼졌습니다. 이 방의 축복은 없습니다':R.k==='rest'?'쉼터에 도착했습니다. 잠시 쉬어 가세요':R.k==='spring'?'샘이 무언가를 속삭입니다':R.k==='trade'?'상인이 짐을 풀었습니다':R.k==='dice'?'도깨비가 동전을 굴리고 있습니다':'길이 열렸습니다! 오른쪽에서 다음 방을 선택하세요');
  if(R.k!=='boss'){sfx(R.clear===2?'dim':'gate');if(R.clear!==2)[0,2,3,5].forEach((i,k)=>soon(k*.1,()=>chime(i,.6)))}for(const e of mineL()){if(e.down){e.down=0;e.hp=maxHp(e)*.35;e.inv=now()+1}else heal(e,maxHp(e)*((lack('healer')?.35:.12)+lampHeal()))}
  if(R.k==='boss'){flash();const n=partOf(R.d),b=mobs.find(q=>MOBS[q.k].boss),x=b?b.x:W/2;title(R.d>=lastOf()?'숲이 깨어납니다':`${['첫','두','세','네','다섯','여섯','일곱','여덟'][n-1]} 번째 큰 등불을 되찾았습니다`,b?`${MOBS[b.k].n}: ${LORE[b.k].bye}`:'어둠이 한 겹 걷혔습니다',3300);fx.push({k:'dawn',x,y:ground(x),d:4.5,t0:now()})}
  soon(calmRoom()?.6:R.k==='boss'?3.6:1.1,()=>{$('toast').classList.remove('on');askBless()});stash()}
const timeText=m=>`${m>=3600?`${m/3600|0}시간 `:''}${(m/60|0)%60}분 ${m%60|0}초`;
function finish(end,d){ // 결과 화면
  const here=me.in||waking,m=Math.max(0,now()-tally.t0),got=reward(end,d);dayPanel(here?dayEnd(end,d,m,tally.seed,R.t0):null);dropRun();if(here)runFeats(end,d,m);endFeats();$('endT').textContent=end===2?'숲에 불이 돌아왔습니다':'등불이 꺼졌습니다';
  $('endS').textContent=end===2?`큰 등불 ${routeOf(tally.seed).length}개를 모두 되찾았습니다.`:`${ZONES[zoneOf(d,tally.seed)].n} ${d}번째 방까지 도달했습니다.`;$('endS').textContent+=` ${omensOf(tally.seed).map(o=>o.n).join('과 ')}이었습니다.`;
  $('endL').innerHTML=[['플레이 시간',timeText(m)],['클리어한 방',tally.rooms],['처치한 적',tally.kills],['준 피해',Math.round(tally.dmg)],R.n>1?['스킬 연계',tally.links|0]:['저스트 회피',tally.just|0],...(tally.relit?[['체크포인트 재시작',tally.relit]]:[]),['획득한 빛조각',got]].map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
  const crew=[...S.others.values()].filter(o=>o.r&&o.ty),row=(n,r,c,t)=>{const e=document.createElement('div');for(const s of[n,JOBS[r].n,...t.map((v,i)=>`${['피해','처치','회복'][i]} ${Math.round(v)}`)])e.append(Object.assign(document.createElement('span'),{textContent:s}));e.firstChild.style.color=mix(COLORS[c],'#ffffff',.35);return e};
  $('crew').hidden=!crew.length;$('crew').replaceChildren(row(me.name,me.r,me.c,[tally.dmg,tally.kills,tally.heal]),...crew.map(o=>row(o.name,o.r,o.c,o.ty.slice(0,3))));[...$('crew').children].forEach((r,i,A)=>{for(let j=2;j<5;j++){const v=q=>+q.children[j].textContent.split(' ').at(-1);if(v(r)>0&&A.every(q=>v(q)<=v(r)))r.children[j].className='top'}});for(const o of crew)o.ty=null;
  $('endB').textContent=[1,2,4].map(id=>formOf(me.r,id,me.vr[id])?.n).filter(Boolean).concat(pathNames(),Object.entries(me.bl).map(([k,l])=>BLESS[k].n+(l>1?` ${l}`:''))).join(' · ')||'획득한 축복 없음';if(lampLine())$('endB').textContent+=` / 큰 등불: ${lampLine()}`;
  relicEnd();
  clearBless();if(waking)$('end').hidden=false;else if(me.in)awardNight(end,d,()=>{$('end').hidden=!camp()})} // 시상식이 끝나면 결과(awards.js)
/* 판 사이에 남는 것 */
let save={lamps:0,deep:0,tier:0,light:0,best:0,wins:0,up:{},n:{},job:{},feats:{},hat:0};try{save={...save,...JSON.parse(localStorage.dbs_save||'{}')}}catch{}
for(const k of['up','n','job','feats'])if(!save[k]||typeof save[k]!=='object'||Array.isArray(save[k]))save[k]={};
for(const k of['lamps','deep','tier','light','best','wins','hat']){const v=Math.floor(+save[k]);save[k]=Number.isFinite(v)?Math.max(0,v):0} // 깨진 기록이 있어도 열려요
save.deep=Math.min(save.deep,TIERS);save.tier=Math.min(save.tier,save.deep);
const keep=()=>{if(!frozen)try{localStorage.dbs_save=JSON.stringify(save)}catch{}};
function reward(end,d,len=lastOf(tally.seed),per=PER){let got=Math.round((tally.rooms*5+Math.min(150,tally.kills*.4)+Math.floor((end===2?len:d-1)/per)*30+(end===2?60:0))*(1+.2*gift('hoard'))*oathLight()*(1+.2*R.t0)*(omensOf(tally.seed).some(o=>o.k==='gold')?1.4:1))+tally.bonus-(me.debt||0);got=Math.max(0,got);save.light+=got;save.lamps=Math.max(save.lamps|0,Math.min(3,Math.floor((end===2?len:d-1)/per)));save.best=Math.max(save.best,end===2?len:d);if(end===2){save.wins++;if(R.t0>=save.deep&&save.deep<TIERS){save.deep++;save.tier=save.deep;soon(1.5,()=>toast(`숲의 깊이 ${save.deep} 해금! ${DEPTH[save.deep]}`))}}keep();return got}

const tierPick=()=>{let t=clamp(save.tier|0,0,save.deep);const T=performance.now();for(const o of S.others.values())if(o.r&&T-o.at<4000)t=Math.max(t,o.tr|0);return t};

/* 화면 위쪽 안내 */
{const e=document.createElement('span');e.id='bits';$('goal').after(e)}
function runHud(){miniHud();
  $('giftB').hidden=$('pas').hidden=!camp();const a=alive(),el=$('goal');let s='';
  const flat=document.body.classList.contains('flat'),lean=flat&&(!R.clear||vw*sc<760);let bit=''; // 휴대폰에서는 싸우는 동안 꼭 필요한 것만 한 줄로 보여요
  if(camp()){s=R.hold>0?`출발까지 ${Math.ceil(R.want-R.hold)}`:R.sum?`${me.gate===1?'오늘의 숲':'큰 나무'} 앞에 ${R.sum}/${R.of}명 모임`:touch?'나무 앞에 모여 출발':'큰 나무 앞에 모두 모이면 출발합니다';const t=tierPick();if(t&&!slimNow())s+=touch?` · 깊이 ${t}`:` · 숲의 깊이 ${t}`}
  else{const h=`${partOf(R.d)}-${stepOf(R.d)}`+(R.t&&!slimNow()&&!lean?` · 깊이 ${R.t}`:'');s=R.k==='halt'?haltGoal():R.clear?(R.hold>0?`${h} · 출발까지 ${Math.ceil(R.want-R.hold)}`:R.sum?`${h} · 갈림길 ${R.sum}/${R.of}명`:R.d>=lastOf()?`${h} · 숲이 깨어납니다`:`${h} · ${slimNow()?'오른쪽 문으로':'오른쪽 갈림길로 이동'}`)
    :R.turn?turnGoalText(h):R.k==='horde'?hordeText(h):R.k==='wave'?`${h} · 웨이브 ${Math.max(1,R.wave)}/3 · 남은 적 ${a.length}`:R.k==='guard'?`${h} · 등불 지키기 ${Math.ceil(R.left)}초`:R.k==='glow'?`${h} · 반딧불 ${R.flies.length-fliesLeft()}/${R.flies.length}`:R.k==='twin'?`${h} · 밝힌 등불 ${R.lit.filter(v=>v>=1).length}/${R.lit.length}${R.lit.filter(v=>v<1).length>1&&!slimNow()?' · 나눠 서면 더 빠름':''}`:R.k==='walk'||R.k==='nest'?wayGoal(h):R.k==='boss'?h:`${h} · 남은 적 ${movers().length}`}
  if(voteDue()&&TL.woke&&!(R.hold>0))s=voteText();else if(!camp()&&!flat&&blueN())s+=` · 푸른 불씨 ${blueN()}`;
  if(!camp()&&!flat&&!R.clear&&counted())s+=` · 재도전 ${relits()}`;
  if(!flat||R.k==='boss'&&!slimNow())s+=dareSay();else bit=R.clear&&!camp()?[blueN()&&`푸른 불씨 ${blueN()}`,counted()&&`재도전 ${relits()}`].filter(Boolean).join(' · '):dareSay().slice(3); // 휴대폰에서 나머지는 아랫줄에. 불씨와 돌아가기는 방을 깬 뒤에 보여요
  if(R.k==='nook'&&!R.clear&&R.ns)s=nookGoalText();
  if(el.textContent!==s)el.textContent=s;if($('bits').textContent!==bit)$('bits').textContent=bit;
  $('hud').classList.toggle('pick',quizSeen()||choiceSeen());$('hud').classList.toggle('talk',!!chat.id);$('hud').classList.toggle('choose',boxOn());
  $('hud').classList.toggle('doors',!camp()&&!!R.clear&&R.gates.some(q=>Math.abs(q.x-me.x)<460));
  const B=a.filter(q=>MOBS[q.k].boss||q.chief),b=B.reduce((u,q)=>!u||Math.abs(q.x-me.x)<Math.abs(u.x-me.x)?q:u,null),lamp=lampRoom()&&!R.clear;$('boss').hidden=!b&&!lamp;
  if(b||lamp){const p=b?mobHp(b)/b.max:R.lamp/(R.lampMax||1),n=b?b.chief?`중간 보스 ${traitOf(b).n} ${MOBS[b.k].n}`:bossName(b):R.k==='walk'?'길 잃은 불씨':'지킬 등불';$('bossN').textContent=n;$('bossF').style.transform=`scaleX(${clamp(p,0,1)})`;$('boss').classList.toggle('lamp',!b);gritHud(b?.chief?null:b)}}
