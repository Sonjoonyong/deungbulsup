/* ===== 저장과 이어하기 =====
   서버와 로그인은 없어요. 기록(dbs_save)과 하던 판(dbs_run, 다른 판은 dbs_park)이 각자 브라우저에 남아요.
   하던 판은 방에 들어갈 때, 방을 깰 때, 3초마다, 화면을 떠날 때 적어요. 이어하면 깬 방은 갈림길 앞에서, 싸우던 방은 그 방 문 앞의 모닥불(halt)에서 시작해요.
   방 코드로 하던 판이면 친구가 있는지 먼저 봐요. 친구들이 아직 하고 있으면 그 자리로, 아무도 없거나 큰 나무에 있으면 내가 적어 둔 판을 열어요.
   친구들의 모습도 내 저장에 함께 적어 둬요(crew). 저장이 없는 기기로 온 친구가 하던 모습을 골라 이어요(mates.js) */
let frozen=false,waking=false; // frozen=기록을 바꿔 넣는 중, waking=친구가 있는지 보는 중
const nat=(v,b=1e7)=>num(Math.floor(+v),0,b),obj=q=>q&&typeof q==='object'&&!Array.isArray(q)?q:{};
const pack1=(q,ok,b)=>Object.fromEntries(Object.entries(obj(q)).filter(([k])=>ok(k)).map(([k,v])=>[k,nat(v,b)]));
/* 저장의 모양 번호. 길이나 방 종류가 바뀌어 옛 저장을 옮겨야 하면 올리고 아래 fitRun에 옮기는 법을 적어요. 번호가 없으면 1(방 12개짜리 때부터) */
const RUNV=2,TEAMS=3,SOLOS=2; // 친구들과 하던 판, 혼자 하던 판을 몇 개까지 남겨 두는지
/* 옛 판을 지금 길에 맞춰요. 보스 자리가 바뀌었으면 그 자리의 방으로, 없어진 방은 섬멸로, 길이 짧아졌으면 마지막 방으로 */
function fitRun(q){
  const v=nat(q.v)||1,end=lastOf(nat(q.seed));let{k}=q,d=nat(q.d),fl=nat(q.fl,9),clear=nat(q.clear,2);
  const was=v<2&&k==='boss'&&stepOf(d)!==PER?12:nat(q.len)||end; // 이 판이 적힐 때의 길이
  if(k==='boss'&&d>=was&&clear===1&&was!==end)return{over:was,d,k,fl,clear}; // 그때의 마지막 보스를 이미 이겼어요. 이어하지 않고 그때 셈으로 정산해요
  if(d>end){d=end;clear=0}
  const at=stepOf(d)===PER?'boss':stepOf(d)===4?'chief':'';if(at?k!==at:!Object.hasOwn(ROOMS,k)||k==='boss'||k==='chief'||k==='halt'){if(k==='boss'&&clear===1&&at!=='boss')fl++;k=at||'hunt'}
  return{over:0,d,k,fl,clear}}
/* 적어 둔 판이 깨졌거나 옛 버전에서 온 것이어도 열리게, 아는 값만 골라요 */
function cleanRun(q,mates=true){
  q=obj(q);if(typeof q.k!=='string'||q.k==='camp'||!Object.hasOwn(JOBS,q.r)||!(q.seed>0)||!(q.d>=1))return null;
  const seed=nat(q.seed),F=fitRun(q),bl=pack1(q.bl,k=>Object.hasOwn(BLESS,k),9),known=(L,T)=>Array.isArray(L)&&L.length&&L.every(k=>Object.hasOwn(T,k))?L.slice(0,4):null;for(const k in bl)if(!(bl[k]=Math.min(bl[k],BLESS[k].m+(BLESS[k].m===3?1:0))))delete bl[k];
  const lost=q.v>=2?Object.entries(obj(q.bl)).reduce((a,[k,l])=>a+(Object.hasOwn(BLESS,k)?0:nat(l,9)),0):0; // 새 버전에서 없어진 축복은 다시 고를 수 있게 돌려줘요
  const T=obj(q.tally),tal={...run0};for(const k of[...Object.keys(run0),'links','got'])if(Number.isFinite(T[k]))tal[k]=T[k];tal.late=!!T.late;tal.kept=1;
  const x=obj(q.x),z={v:RUNV,len:lastOf(seed),over:F.over,code:/^[a-z0-9]{1,5}$/.test(q.code)?q.code:'',u:/^u[a-z0-9]{1,9}$/.test(q.u)?q.u:'',pid:/^p[a-z0-9]{4,12}$/.test(q.pid)?q.pid:'',name:String(q.name||'').slice(0,10),c:nat(q.c,5),ep:Math.max(1,nat(q.ep,1e6)),seed,d:F.d,k:F.k,n:Math.max(1,nat(q.n,8)),t:nat(q.t,TIERS),fl:q.v>=2?Math.min(9,F.fl):Math.max(F.fl,relitStart(nat(q.t,TIERS))),bk:nat(q.bk,999),clear:F.clear,r:q.r,
    hp:num(q.hp,1,9999,9999),ult:num(q.ult,0,100),bl,vr:pack1(q.vr,k=>k==='1'||k==='2'||k==='4',5),picks:nat(nat(q.picks)+lost,3+3*lastOf(seed)),offer:known(q.offer,BLESS),deals:known(q.deals,DEALS),luck:nat(q.luck,2147483646),bet:cleanBet(q.bet),pot:cleanPot(q.pot),dare:cleanDare(q.dare),oath:q.oath===0||OATHS.includes(q.oath)?q.oath:null,cut:num(q.cut,-600,600),fury:num(q.fury,0,5),debt:num(q.debt,-2000,2000),x:Object.fromEntries(Object.keys(RUNKEEP).map(k=>[k,RUNKEEP[k].clean(x[k])])),tally:tal,sec:num(q.sec,0,1e6),at:num(q.at,0,1e14)};
  if(!tal.top)tal.top=z.d;if(mates){const p=q.cp?cleanRun(q.cp,false):null;z.cp=p&&p.seed===seed&&p.d<=z.d?p:null}
  if(mates)z.crew=(Array.isArray(q.crew)?q.crew:[]).slice(0,8).map(m=>cleanRun(m,false)).filter(m=>m&&m.pid&&m.seed===seed);
  return z}
const heldOf=k=>{try{return JSON.parse(localStorage[k]||'null')}catch{return null}};
function readRun(){return cleanRun(heldOf('dbs_run'))}
/* 오늘의 숲은 날마다 숫자가 같아서 방 코드까지 봐요 */
const runKey=z=>dayOf(z.seed)?`${z.seed}/${z.code}`:`${z.seed}`,kindOf=z=>z.code?'team':dayOf(z.seed)?'day':'solo',hereCode=()=>NET.kind==='code'?NET.code:'';
/* 하던 판 모두, 최근 것부터 */
function runsNow(){const seen=new Set(),P=heldOf('dbs_park');return[readRun(),...(Array.isArray(P)?P:[]).slice(0,9).map(q=>cleanRun(q))].filter(z=>z&&!seen.has(runKey(z))&&seen.add(runKey(z))).sort((a,b)=>b.at-a.at)}
const savedOf=seed=>runsNow().find(z=>z.seed===seed&&!z.over&&(!dayOf(seed)||z.code===hereCode()))||null;
/* 끝난 판은 어디에 있든 지워요 */
const dropRun=(key=runKey({seed:tally.seed||R.seed,code:hereCode()}))=>{if(frozen)return;const L=runsNow(),K=L.filter(z=>runKey(z)!==key);try{localStorage.removeItem('dbs_run');if(K.length)localStorage.dbs_park=JSON.stringify(K);else localStorage.removeItem('dbs_park')}catch{}};
/* 다른 판을 시작하면 하던 판은 옆에 둬요. 혼자 하던 판은 SOLOS개, 오늘의 숲은 하나, 친구들과 하던 판은 TEAMS개까지. 넘치면 오래된 것부터 접고 빛조각을 받아요 */
function parkOthers(mine){
  const key=runKey(mine),n={team:TEAMS,day:1,solo:SOLOS},K=[],out=[];n[kindOf(mine)]--;for(const z of runsNow())if(runKey(z)!==key)n[kindOf(z)]-->0?K.push(z):out.push(z);
  try{if(K.length)localStorage.dbs_park=JSON.stringify(K);else localStorage.removeItem('dbs_park')}catch{}return out}
/* 지금의 나. 싸우는 중이면 이 방에 들어올 때의 체력과 셈을 적어요(걸린 시간은 지금까지). 모닥불이면 문 너머의 방으로 적어요 */
let atDoor=null,savedAt=-1; // savedAt=마지막으로 잘 적힌 방 번호. 저장이 막힌 브라우저면 바뀌지 않아요
function snapRun(){
  if(atDoor?.ep!==R.ep)atDoor={ep:R.ep,hp:me.hp,ult:me.ult||0,tally:{...tally},x:extras(1)};
  const halt=R.k==='halt',q=R.clear?{hp:me.down?1:me.hp,ult:me.ult||0,tally:{...tally},x:extras(1)}:atDoor;
  return{v:RUNV,len:lastOf(),code:hereCode(),u:uid,pid:me.pid,name:me.name,c:me.c,ep:R.ep,seed:R.seed,d:R.d,k:halt?R.after:R.k,n:R.n,t:R.t,fl:R.fl|0,bk:R.bk,clear:halt?0:R.clear,r:me.r,hp:q.hp,ult:q.ult,tally:q.tally,bl:me.bl,vr:me.vr,picks:me.picks,offer:me.offer,deals:me.deals,luck:me.luck,bet:me.bet,pot:me.pot,dare:me.dare,oath:me.oath,cut:me.cut,fury:me.fury,debt:me.debt,x:{...q.x,...extras(0)},sec:now()-tally.t0,at:Date.now()}}
function stash(){
  if(!me.in||camp()||frozen||waking||S.ask?.fresh||NET.kind==='test')return; // fresh=하던 사람인지 처음인지 고르는 중
  const z=snapRun();let out=[];
  if(!tally.kept){tally.kept=1;const w=dayOf(R.seed)?readRun():null;if(w&&runKey(w)===runKey(z)&&w.d>z.d)out.push(w)} // 오늘의 숲을 처음부터 다시 떠났으면 앞의 것은 여기서 접어요
  if(stash.key!==runKey(z)){stash.key=runKey(z);out.push(...parkOthers(z))}
  try{localStorage.dbs_run=JSON.stringify({...z,cp:S.cp,crew:[...S.crew.values()].filter(m=>m.pid!==me.pid).slice(-8)});savedAt=localStorage.dbs_run?R.ep*2+(R.clear?1:0):-1}catch{savedAt=-1}
  tellMe(z);for(const w of out)closeRun(w)}
const savedNow=()=>savedAt===R.ep*2+(R.clear?1:0);
setInterval(stash,3000);addEventListener('pagehide',stash);document.addEventListener('visibilitychange',()=>{if(document.hidden)stash()});
/* 접은 판도 거기까지의 빛조각과 기록은 받아요. over=그때의 마지막 보스를 이긴 옛 판의 길이 */
function closeRun(z){
  const was=[tally,R.t0,me.debt,me.r],won=!!z.over||z.d>=lastOf(z.seed)&&z.clear===1,end=won?2:1,len=z.over||lastOf(z.seed),d=Math.min(len,z.d+(z.clear?1:0)),light=save.light;
  tally=z.tally;R.t0=z.t;me.debt=z.debt;me.r=z.r;try{reward(end,d,len,z.over?4:PER);dayEnd(end,d,z.sec,z.seed,z.t,len);runFeats(end,d,z.sec,len)}finally{[tally,R.t0,me.debt,me.r]=was}
  const got=save.light-light;if(got>0&&!z.over)soon(5,()=>toast(`이어하지 않은 모험의 보상: 빛조각 ${got}개`));return got}
/* 옛 길의 마지막 보스를 이긴 판은 한 번 정산하고 지워요 */
let settled=0;function settleOld(){for(const z of runsNow())if(z.over){dropRun(runKey(z));settled+=closeRun(z)}}
const settledSay=()=>{const n=settled;settled=0;if(n)soon(5,()=>toast(`이전 버전에서 클리어한 모험의 보상: 빛조각 ${n}개`))};
/* 들은 방이 내가 하던 그 판인지 */
function myRun(q,own){if(own||R.seed===q[1])return null;const z=savedOf(q[1]);return z&&(!dayOf(z.seed)||q[0]>=z.ep&&(q[3]==='camp'||q[2]>=z.d||q[9]>z.bk))?z:null}
/* 얼마나 온 판인지. 체크포인트로 돌아간 뒤가 돌아가기 전보다 나중이에요 */
const farOf=(bk,d)=>(bk|0)*1e3+d;
/* 내 저장이 들은 방보다 더 멀리 갔는지. 그러면 친구들을 내 쪽으로 데려와요. 뒤처진 저장이 먼저 열려도 잃는 것이 없게 */
const farther=(z,v)=>!dayOf(z.seed)&&v[3]!=='camp'&&(farOf(z.bk,z.d)>farOf(v[9],v[2])||farOf(z.bk,z.d)===farOf(v[9],v[2])&&(z.clear&&v[3]==='halt'||z.ep>v[0]));
/* 하던 판의 나로 되돌려요. 방은 enterRoom이 열어요 */
function wakeRun(z){
  Object.assign(R,{seed:z.seed,d:z.d,k:z.k,after:'',n:z.n,t:z.t,fl:z.fl,bk:z.bk,clear:z.clear,paid:z.clear?1:0});tally={...z.tally,t0:now()-z.sec,seed:z.seed};
  Object.assign(me,{bl:z.bl,vr:z.r===me.r?z.vr:{},vrOf:me.r,picks:z.picks,offer:z.r===me.r?z.offer:null,deals:z.deals,luck:z.luck||newLuck(),bet:z.bet,pot:z.pot,dare:z.dare,oath:z.oath,cut:z.cut,fury:z.fury,debt:z.debt,pid:z.pid||newPid(),back:{hp:z.hp,ult:z.ult,d:z.d}});putExtras(z.x);S.cp=z.cp||null;if(z.crew)S.crew=new Map(z.crew.map(m=>[m.pid,m]));S.rk=null;S.ask={mine:z,t:0};me.mh=extraHp();news=[];if(me.in)skillButtons()}
/* 체크포인트에 들어서면 그때의 나를 적어 둬요 */
function lightCheck(){
  if(R.k==='halt'||!isCheck(R.d)||S.cp?.d===R.d||S.ask?.fresh)return;const{cp,crew,...z}=snapRun();S.cp=JSON.parse(JSON.stringify(z));
  if(R.d>1&&me.in){soon(3.1,()=>{if(R.clear)return;toast('체크포인트 활성화! 전멸하면 여기서 재시작합니다');chime(4);chime(5,.7);ring(CHECKX,ground(CHECKX)-30,130,'#ffb45e',.9,8)})}}
const CHECKX=235;
/* 모두 쓰러져 돌아왔어요. 축복과 판마다 남는 값은 그때로, 걸린 시간과 싸운 기록은 그대로. 중간에 들어와 그때의 모습이 없으면 지금 모습으로 해요 */
function backToCheck(shown){
  const z=S.cp?.d===checkOf(R.d)&&S.cp.seed===R.seed?S.cp:null,t=tally;if(shown)t.relit++;if(!z)return;const c=JSON.parse(JSON.stringify(z)),same=c.r===me.r;
  tally={...t,rooms:c.tally.rooms,bonus:c.tally.bonus,spare:c.tally.spare,got:0};Object.assign(me,{bl:c.bl,vr:same?c.vr:{},vrOf:me.r,picks:c.picks,offer:same?c.offer:null,deals:null,bet:null,pot:null,oath:null,dare:null,cut:c.cut,fury:c.fury,debt:c.debt,ult:c.ult});if(me.back)Object.assign(me.back,{hp:9999,ult:c.ult,d:R.d});
  for(const k in RUNKEEP){const q=RUNKEEP[k],was=q.clean((c.x||{})[k]);q.set(q.back?q.clean(q.back(was,q.get())):was)}
  me.mh=extraHp();if(bot)bot.mh=me.mh;if(me.in)skillButtons()}
function wearBack(){const b=me.back;me.back=null;if(!b)return;me.hp=b.d===R.d&&!camp()?clamp(b.hp,1,maxHp(me)):maxHp(me);me.ult=b.ult}
/* 적어 둔 판을 내가 열어요. 싸우던 방이면 문 앞의 모닥불에서 친구를 기다렸다가 함께 들어가요. 사람 수는 문을 지날 때 다시 세요 */
function openRun(z,ep=0){
  const alone=![...S.others.values()].some(o=>o.r);ep=Math.max(z.ep,R.ep+1,ep);wakeRun(z);
  enterRoom(z.clear?[ep,z.seed,z.d,z.k,z.n,0,z.t,z.fl,'',z.bk]:[ep,z.seed,z.d,'halt',headN(),0,z.t,z.fl,z.k,z.bk],true);R.woke=alone?1:0;
  if(z.clear){R.clear=z.clear;R.clearAt=now();R.paid=1;mobs.length=0;me.x=Math.max(170,W-640);me.y=ground(me.x);cam.x=me.x;stash();askBless()}
  skillButtons()}

/* ----- 이어하기 버튼: 타이틀과 모험 준비에 하나씩 ----- */
const agoText=t=>{const d=Math.floor((Date.now()+9*36e5)/864e5)-Math.floor((t+9*36e5)/864e5);return!t||d<0?'':d===0?'오늘':d===1?'어제':`${d}일 전`};
const runText=z=>`${ZONES[zoneOf(z.d,z.seed)].n} ${stepOf(z.d)}번째 방`,runMore=z=>[JOBS[z.r].n,z.t?`깊이 ${z.t}`:'',dayOf(z.seed)?'오늘의 숲':'',z.code?z.crew?.length?`${z.crew.length+1}명 · 방 코드 ${z.code}`:`방 코드 ${z.code}`:'혼자',agoText(z.at)].filter(Boolean).join(' · ');
/* 링크로 왔으면 그 방 코드의 판이 먼저예요 */
const byLink=z=>!!z.code&&z.code===location.hash.slice(1),runsFor=()=>{const L=runsNow().filter(z=>!z.over),H=L.filter(byLink);return[...H,...L.filter(z=>!H.includes(z))]};
/* 한 링크로 하던 판이 하나뿐일 때만 바로 열어요. 처음부터 다시 한 판과 그 전의 판이 같은 방 코드에 함께 있을 수 있어요 */
const oneOf=L=>L.length<2||byLink(L[0])&&!byLink(L[1]);
function contButtons(){const L=me.in||R.d>0?[]:runsFor(),z=L[0],many=!oneOf(L);for(const id of['cont','cont2']){const b=$(id);b.hidden=!z;b.disabled=waking;if(z)b.innerHTML=waking?'<b>친구 접속 확인 중</b>':many?`<b>이어하기<i> · 진행 중인 모험 ${L.length}개</i></b><span>${runText(z)} 외 ${L.length-1}개 중에서 선택</span>`:`<b>이어하기<i> · ${runText(z)}</i></b><span>${runMore(z)}</span>`}$('play').classList.toggle('second',!!z);$('go').disabled=waking;goText()}
/* 하던 판이 여럿이면 고르는 창을 띄워요 */
function askRuns(L){
  $('carry')?.remove();const e=document.createElement('div'),box=document.createElement('div');e.id='carry';e.setAttribute('role','dialog');box.append(Object.assign(document.createElement('h2'),{textContent:'어떤 모험을 이어서 할까요?'}));
  for(const z of L){const b=document.createElement('button');b.type='button';b.className='run';b.innerHTML=`<b>${runText(z)}</b><span>${runMore(z)}</span>`;b.onclick=()=>{e.remove();resumeRun(z)};box.append(b)}
  const x=Object.assign(document.createElement('button'),{type:'button',className:'no',textContent:'닫기'});x.onclick=()=>e.remove();box.append(x);e.append(box);document.body.append(e)}
function resumeRun(z){
  if(waking||me.in)return;const L=runsFor();if(!L.length)return;if(!z?.seed){if(!oneOf(L)){askRuns(L);return}z=L[0]}enableAudio();wide();
  if(NET.kind==='code'&&NET.code!==z.code){try{sessionStorage.dbs_go=runKey(z);history.replaceState(null,'',z.code?'#'+z.code:location.pathname+location.search)}catch{}location.reload();return}
  me.r=z.r;me.name=$('name').value.trim().slice(0,10)||z.name||'나그네';pick();S.met=null;
  if(!z.code&&!inClaude){backIn(z);return}
  waking=true;contButtons();if(z.code&&NET.kind!=='code'){$('code').value=z.code;freshRoom();viaCode(z.code);relay(z.code);try{history.replaceState(null,'','#'+z.code)}catch{}}
  /* 친구가 보이면 방 소식까지 듣고, 내가 방장인데 조용하면 혼자인 것으로 봐요 */
  const t0=performance.now();let heard=0,host=0,seen=0;const go=setInterval(()=>{const T=performance.now();
    if([...S.others.values()].some(o=>o.r&&o.ep!==undefined))heard||=T;if(NET.role==='host'&&NET.put.on)host||=T;else host=0;
    /* 오래전에 하던 판이거나 친구들이 대기방에 있으면 대기방에서 만나요. 막 새로고침한 판은 바로 이어요 */
    const pals=!heard&&lobbyOk()&&z.code&&[...S.others.values()].some(o=>o.lob);if(pals)seen||=T;else seen=0;if(seen&&T-seen>1200){clearInterval(go);lobOpen(z.code,{run:z});return}
    if(heard&&T-heard>900||host&&T-host>(Date.now()-z.at<6e4?6000:3000)||T-t0>(z.code?10000:1500)){clearInterval(go);if(!heard&&lobbyOk()&&z.code&&Date.now()-z.at>LOBR.fresh)lobOpen(z.code,{run:z});else backIn(z)}},150)}
function backIn(z){
  waking=false;opening.hidden=true;clearIntro();
  if(!camp()){const mine=R.seed===z.seed;enter();toast(mine?'친구들과 다시 합류했습니다':'친구들은 다른 모험을 진행 중입니다. 내 모험은 그대로 저장되어 있습니다');return}
  if(!savedOf(z.seed)){enter();return} // 그 판이 이미 끝났어요
  const v=S.met;S.met=null;enter();openRun(z,v?v[0]+1:0);if(v)toast('내 진행이 더 앞서 있어 친구들을 불러왔습니다')}
for(const id of['cont','cont2'])$(id).onclick=()=>resumeRun();
$('quit').onclick=()=>{stash();location.reload()};
/* 다른 창에서 기록이 바뀌면, 아직 들어가지 않은 이 창도 따라가요 */
addEventListener('storage',e=>{if(me.in||frozen)return;if(e.key==='dbs_save'&&e.newValue)try{save=cleanSave(JSON.parse(e.newValue))}catch{}if(e.key==='dbs_run'||e.key==='dbs_park')contButtons()});
/* 오래 안 와도 브라우저가 기록을 지우지 않게 부탁해요. 파이어폭스는 창을 띄워 물어서 빼요 */
const askKeep=()=>{if(!/Firefox/.test(navigator.userAgent))try{navigator.storage?.persist?.()?.catch(()=>{})}catch{}};

/* ----- 기록 옮기기: 기록을 링크 하나에 담아 다른 기기에서 열어요 ----- */
function cleanSave(q){
  q=obj(q);const s={lamps:nat(q.lamps,3),deep:nat(q.deep,TIERS),tier:0,light:nat(q.light),best:nat(q.best,MAXD),wins:nat(q.wins),hat:nat(q.hat,HATS.length-1),up:pack1(q.up,k=>Object.hasOwn(GIFT,k),9),n:pack1(q.n,k=>/^\w{1,24}$/.test(k)&&k!=='__proto__'),feats:pack1(q.feats,k=>Object.hasOwn(FEATS,k),1),job:{},day:{d:0,s:0,r:0,t:0,n:0,last:0,row:0}};
  s.tier=Math.min(nat(q.tier,TIERS),s.deep);for(const r in JOBS)if(obj(q.job)[r])s.job[r]=pack1(q.job[r],k=>['run','win','best','boss','fast'].includes(k));for(const k in s.day)s.day[k]=nat(obj(q.day)[k]);return s}
const cleanAll=q=>{q=obj(q);if(!q.s||typeof q.s!=='object')return null;const m=obj(q.m);return{s:cleanSave(q.s),m:{name:String(m.name||'').slice(0,10),r:Object.hasOwn(JOBS,m.r)?m.r:'hunter',c:nat(m.c,5)},p:(Array.isArray(q.p)?q.p:[]).filter(k=>/^\w{1,12}$/.test(k)).slice(0,40),r:cleanRun(q.r),k:(Array.isArray(q.k)?q.k:[]).slice(0,5).map(z=>cleanRun(z)).filter(Boolean)}};
const allNow=()=>{const[r,...k]=runsNow().map(z=>({...z,crew:undefined}));return{s:save,m:heldOf('dbs_me')||{},p:tipped,r,k}}; // 친구들의 모습은 친구들에게도 있어서 링크에서는 빼요
const squeeze=async(b,S)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
async function carryCode(q=allNow()){let b=new TextEncoder().encode(JSON.stringify(q)),k='a';if(window.CompressionStream)try{b=await squeeze(b,CompressionStream);k='b'}catch{}
  let s='';for(const v of b)s+=String.fromCharCode(v);return k+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function readCarry(text){const m=/(?:save\.|^\s*)([ab][\w-]{20,20000})/.exec(String(text));if(!m)return null;
  try{let b=Uint8Array.from(atob(m[1].slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));if(m[1][0]==='b')b=await squeeze(b,DecompressionStream);return cleanAll(JSON.parse(new TextDecoder().decode(b)))}catch{return null}}
function putAll(q,old){frozen=true;try{if(old)localStorage.dbs_old=JSON.stringify(old);else localStorage.removeItem('dbs_old');localStorage.dbs_save=JSON.stringify(q.s);localStorage.dbs_me=JSON.stringify(q.m);localStorage.dbs_tip=JSON.stringify(q.p);if(q.r)localStorage.dbs_run=JSON.stringify(q.r);else localStorage.removeItem('dbs_run');if(q.k?.length)localStorage.dbs_park=JSON.stringify(q.k);else localStorage.removeItem('dbs_park')}catch{}
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}location.reload()}
const sumUp=q=>[`빛조각 ${q.s.light}개`,`모험 클리어 ${q.s.wins|0}번`,`도전 과제 ${Object.keys(q.s.feats||{}).length}개`,q.r?`진행 중인 모험: ${runText(q.r)}${q.k?.length?` 외 ${q.k.length}개`:''}`:'진행 중인 모험 없음'];
function askCarry(q){
  $('carry')?.remove();const e=document.createElement('div'),clear=()=>{e.remove();if(/^#save\./.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch{}};e.id='carry';e.setAttribute('role','dialog');
  if(!q){e.innerHTML='<div><h2>기록을 읽을 수 없습니다</h2><p>링크가 중간에 잘렸을 수 있습니다. 이전 기기에서 링크를 다시 보내 주세요.</p><button type="button">닫기</button></div>';e.querySelector('button').onclick=clear;document.body.append(e);return}
  const mine=allNow(),col=(n,z)=>`<section><h3>${n}</h3>${sumUp(z).map(s=>`<p>${s}</p>`).join('')}</section>`;
  e.innerHTML=`<div><h2>이 기록을 가져올까요?</h2><div>${col('현재 기기',mine)}${col('가져올 기록',q)}</div><p>현재 기록이 가져올 기록으로 바뀝니다. 큰 나무의 '나무의 선물 → 기록'에서 되돌릴 수 있습니다.</p><button type="button">가져오기</button><button type="button" class="no">취소</button></div>`;
  const[a,b]=e.querySelectorAll('button');a.onclick=()=>putAll(q,mine);b.onclick=clear;document.body.append(e)}
async function carryLink(){if(!/^#save\./.test(location.hash))return false;const h=location.hash;askCarry(await readCarry(h));return true}
addEventListener('hashchange',carryLink);
/* 수첩의 기록 쪽 아래 */
function carryBox(){
  const e=document.createElement('div'),web=/^http/.test(location.protocol)&&!inClaude;let old=null,code='';try{old=cleanAll(JSON.parse(localStorage.dbs_old||'null'))}catch{}
  e.innerHTML=`<h3>다른 기기에서 이어 하기</h3><p>기록은 이 기기의 현재 브라우저에만 저장됩니다. 옮기려면 링크를 나에게 보내 새 기기에서 여세요.${/KAKAOTALK/i.test(navigator.userAgent)?' 지금은 카카오톡 안에서 열려 있어, 크롬이나 사파리로 열면 기록이 따로 저장됩니다.':''}</p><div class="replay"><button type="button">기록 ${web?'링크':'코드'} 보내기</button>${old?'<button type="button">가져오기 취소</button>':''}</div><form class="replay"><input aria-label="받은 링크나 코드" placeholder="받은 링크나 코드 붙여넣기" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done"><button>가져오기</button></form>`;
  const[a,b]=e.querySelectorAll('.replay button[type]'),f=e.querySelector('form');carryCode().then(c=>code=c);
  a.onclick=async()=>{const s=web?`${location.href.split('#')[0]}#save.${code}`:code;if(web&&touch&&navigator.share)try{await navigator.share({title:'등불숲 내 기록',url:s});return}catch(x){if(x.name==='AbortError')return}
    try{await navigator.clipboard.writeText(s);a.textContent='복사 완료! 새 기기에서 여세요'}catch{const i=f.querySelector('input');i.value=s;i.select();a.textContent='아래 글자를 복사하세요'}};
  if(b&&old)b.onclick=()=>{if(b.dataset.sure)putAll(old,null);else{b.dataset.sure=1;b.textContent='한 번 더 누르면 되돌립니다'}};
  f.onsubmit=async x=>{x.preventDefault();askCarry(await readCarry(f.querySelector('input').value))};return e}
