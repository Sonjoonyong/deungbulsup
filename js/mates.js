/* ===== 다 같이 멈추고 다시 모이기 =====
   오늘은 여기까지: 누른 사람에게는 바로, 친구들에게는 방을 깬 뒤 창이 떠요. 저장이 됐는지 서로 보이고, 저마다 나가면 돼요.
   모닥불(halt): 싸우던 방을 이어하면 그 방 문 앞에서 모여요. 문으로 가면 온 사람 수로 방이 열려요.
   친구의 모습(crew): 저마다 자기 판의 모습을 알리고 서로 저장에 적어 둬요. 다른 기기로 오거나 저장이 지워진 친구가 골라서 이어요.
   pid는 판마다 한 사람에게 하나인 이름표예요. 기기를 바꿔도 이어하면 같아요 */
Object.assign(S,{crew:new Map,rk:null,cp:null,ask:null,met:null,wish:0,rest:0,quit:0});
const newPid=()=>'p'+Math.random().toString(36).slice(2,10).padEnd(6,'0');me.pid=newPid();
const nearby=()=>{const T=performance.now();return[...S.others.values()].filter(o=>o.r&&T-o.at<4000)};
const missing=()=>{const P=nearby();return[...S.crew.values()].filter(z=>z.pid!==me.pid&&!P.some(o=>o.pid===z.pid))},namesOf=(L,n=3)=>L.slice(0,n).map(z=>z.name||'나그네').join(', ')+(L.length>n?` 외 ${L.length-n}명`:'');
const newerOf=(a,b)=>farOf(a.bk,a.d)!==farOf(b.bk,b.d)?farOf(a.bk,a.d)>farOf(b.bk,b.d):!!a.clear!==!!b.clear?a.clear>b.clear:a.sec>b.sec+5;

/* ----- 내 모습을 알리고, 친구 모습을 적어 두기 ----- */
let mateN=0,mateKey='',mateT=-1e9;
function tellMe(z){
  if(S.ask?.fresh){S.rk=null;return}const{code,at,n,len,cp,...m}=z;if(S.ask)m.j=1;const k=JSON.stringify([m.j,m.bk,m.d,m.k,m.clear,m.r,m.name,m.bl,m.vr,m.picks,m.cut,m.fury,m.debt,m.x]),T=performance.now();
  if(k===mateKey&&T-mateT<8000)return;mateKey=k;mateT=T;S.rk=[++mateN,m]}
/* 한 번에 하나씩만 보내요. 직접 연결은 한 소식이 16KB를 넘으면 버려져요 */
const sentMate=new Map();let mateOut=-1e9,relayMate=-1e9,turnAt=0,turnI=0;
/* 방장이 전해 주기 전에 다음 소식이 오면 친구의 모습이 빠질 수 있어서, 마지막 모습(rkQ)을 다시 붙여요 */
function thinMate(p){const q=p.u!==uid&&!p.rk&&S.others.get(p.u)?.rkQ;if(q&&sentMate.get(p.u+'rk')!==q[0])p={...p,rk:q};for(const f of['rk','cr'])if(p[f]){const T=performance.now(),k=p.u+f;if(sentMate.get(k)===p[f][0]||T-mateOut<90)p={...p,[f]:undefined};else{sentMate.set(k,p[f][0]);mateOut=T}}return p}
/* 처음 온 친구(1)에게는 자리에 없는 사람들의 모습을, 저장을 가지고 온 친구(2)에게는 그 친구의 모습을 알려 줘요. 저마다 아는 것이 다를 수 있어서 자리에 있던 모두가 번갈아 보내고, 받는 쪽이 가장 새것을 골라요 */
function crewTurn(T,every){
  const P=nearby().filter(o=>o.ep===R.ep),A=P.filter(o=>o.ask);if(!A.length||S.ask?.fresh)return undefined;
  if(T-turnAt>every*Math.max(1,P.length-1)){turnAt=T;const L=[...(A.some(o=>o.ask===1)?missing():[]),...A.filter(o=>o.ask===2).map(o=>S.crew.get(o.pid)).filter((z,i)=>z&&!P.some(o=>o.u===z.u))];if(!L.length){S.cr=null;return undefined}const{crew,code,...z}=L[turnI++%L.length];S.cr=[++mateN,z]}
  return S.cr||undefined}
function matePart(light){
  if(!me.in||camp())return{};const T=performance.now();if(light)return{rk:S.rk||undefined,cr:crewTurn(T,150)};
  const cr=crewTurn(T,400),o={};if(cr&&cr!==matePart.cr)o.cr=matePart.cr=cr;else if(T-relayMate>2500&&S.rk){relayMate=T;o.rk=S.rk}return o}
/* maybe=막 돌아와서 더 새로운 모습이 있는지 알아보는 중. 다른 기기에서 적힌 모습을 덮지 않아요 */
function addMate(z,maybe,self){ // self=본인이 직접 알린 지금 모습. 갑자기 꺼졌다 돌아와서 시간이 조금 앞이어도 그대로 믿어요
  const own=z.pid===me.pid&&z.u!==uid&&S.ask?.mine,old=S.crew.get(z.pid); // 내 것을 알아보는 동안에는 열 때의 저장과 견줘요. 지금 것은 친구들의 시간이 더해져 있어요
  if(own?!newerOf(z,own):old&&(maybe?newerOf(old,z)||old.u!==z.u:!self&&newerOf(old,z)))return;z.at=Date.now();S.crew.delete(z.pid);S.crew.set(z.pid,z);
  if(own){beMate(z);toast('다른 기기에 저장된 최근 진행 상황을 불러왔습니다')}}
function hearMate(o,p){
  hearAnew(o,p);const was=o.ask;o.ask=num(p.nw,0,2)|0;o.pid=typeof p.pd==='string'?p.pd.slice(0,13):'';if(was===1&&!o.ask&&o.pid&&!camp()&&o.anS===R.seed&&!S.crew.has(o.pid)&&!S.ask)toast(`${o.name}님이 왔습니다. 메뉴의 설정에서 '다 함께 처음부터'를 고를 수 있습니다`);o.sv=p.sv?1:0;o.quit=p.qt&&p.rn?.[1]===R.seed?1:0;const by=p.by?1:0;
  if(Array.isArray(p.rk))o.rkQ=p.rk;if(camp()||p.rn?.[1]!==R.seed){o.by=by;return}
  if(by&&!o.by){S.rest=R.seed;toast(`${o.name}님이 오늘은 여기까지 하자고 합니다${R.clear?'':'. 이 방을 클리어하면 함께 멈춥니다'}`)}o.by=by;
  takeMate(o,p)}
function takeMate(o,p){
  if(camp()||p.rn?.[1]!==R.seed)return;
  for(const f of['rk','cr']){const q=p[f];if(!Array.isArray(q)||!Number.isFinite(q[0])||o[f+'N']===q[0])continue;o[f+'N']=q[0];const z=cleanRun(q[1],false);if(!z?.pid||z.seed!==R.seed)continue;addMate(z,!!q[1].j,f==='rk'&&z.pid===o.pid)}}

/* ----- 새로 들어온 사람: 하던 사람인지, 처음인지 ----- */
function newMate(own){me.pid=newPid();S.crew=new Map;S.rk=null;S.ask=!own&&R.d>1?{fresh:1,at:now()}:null}
/* 적혀 있던 모습이 돼요. 그 뒤로 친구들이 깬 방의 축복은 enterRoom이 더해 줘요 */
function beMate(z){
  const q=tellRoom();me.r=z.r;wakeRun(z);S.ask=null;enterRoom(q,false);hidePause();
  $('jobn').textContent=JOBS[me.r].n;$('pas').textContent=`패시브 · ${JOBS[me.r].p.n}`;skillButtons();me.acted=1;mateKey='';stash()}
function firstTime(){S.ask=null;hidePause();lightCheck();stash()}
/* 밀린 축복이 많으면 셋만 남기고 알아서 받아요. 하나씩 고르는 동안 모두가 문 앞에서 기다리지 않게 */
const PILE=6;
function pickFast(leave=3){
  let n=0;me.offer=null;while(me.picks>leave&&n<200){const L=offer();if(!L.length)break;const k=L.find(k=>me.bl[k]&&Math.random()<.6)||L[Math.random()*L.length|0];me.bl[k]=(me.bl[k]||0)+1;me.picks--;n++}
  if(!n)return;const h=me.hp/maxHp(me);me.mh=extraHp();me.hp=maxHp(me)*h;if(bot)bot.mh=me.mh;me.acted=1;toast(`밀린 축복 ${n}개 자동 획득. 남은 ${me.picks}개를 선택하세요`);askBless();stash()}
function askWho(){
  const L=missing().sort((a,b)=>(b.name===me.name)-(a.name===me.name)),box=$('pause').firstElementChild,key='who'+L.map(z=>z.pid+z.d).join();if(!L.length||box.dataset.k===key&&!$('pause').hidden)return L.length;
  box.dataset.k=key;box.replaceChildren(el('h2','이 모험에 참여했던 분인가요?'),el('p','자리를 비운 친구 목록입니다. 선택하면 기존 직업과 축복을 그대로 이어받습니다.'),...L.map(z=>{const b=el('button');b.type='button';b.className='run';b.append(el('b',z.name||'나그네'),el('span',`${JOBS[z.r].n} · 축복 ${Object.values(z.bl).reduce((a,v)=>a+v,0)}단계 · ${runText(z)}`));b.onclick=()=>beMate(z);return b}),btn('처음 참여하기',firstTime,1));
  $('pause').hidden=false;return L.length}

/* ----- 오늘은 여기까지 ----- */
const el=(t,s)=>{const e=document.createElement(t);if(s!==undefined)e.textContent=s;return e},btn=(s,f,no)=>{const b=el('button',s);b.type='button';if(no)b.className='no';b.onclick=()=>f(b);return b};
function hidePause(){$('pause').hidden=true;$('pause').firstElementChild.dataset.k=''}
function endPause(){S.wish=S.rest=S.quit=0;hidePause()}
function askStop(){S.wish=S.rest=R.seed;me.acted=1;mateTick()}
function crewRows(){
  const P=nearby().filter(o=>o.ep===R.ep),out=missing().filter(z=>z.d===R.d&&(R.k==='halt'||z.clear));
  return[[me.name,(savedNow()?'저장 완료':savedAt<0?'이 브라우저에는 저장할 수 없습니다':'저장 중')+` · 버전 ${PATCH}`],...P.map(o=>[o.name,(o.sv?'저장 완료':'저장 중')+` · ${verSay(o)}`]),...(R.k==='halt'?[]:out.map(z=>[z.name||'나그네','저장 후 퇴장']))]}
function showPause(){
  const box=$('pause').firstElementChild,L=crewRows(),kind='rest'+(R.clear?1:0),key=kind+JSON.stringify(L);if(box.dataset.k===key)return;const web=NET.code&&/^http/.test(location.protocol),at=runText({d:R.d,seed:R.seed});
  if(!box.dataset.k.startsWith(kind)){
    box.replaceChildren(el('h2','오늘은 여기까지'),el('p',!R.clear?`지금 나가면 다음에 ${at} 앞에서 이어집니다.${nearby().length?' 이 방을 클리어하면 친구들에게도 이 창이 표시됩니다.':''}`:R.k==='halt'?`다음에는 ${at} 앞에서 이어집니다.`:`${at}까지 클리어했습니다. 다음에는 이 갈림길에서 이어집니다.`),el('div'),el('p',NET.code?`${web?'다음에 이 링크를 열고':'다음에'} '이어하기'를 누르면 다시 모입니다. 일부만 모여도 되고, 다른 기기에서도 내 캐릭터를 선택할 수 있습니다.`:"다음에 '이어하기'를 누르면 됩니다."),
      btn('저장하고 나가기',()=>$('quit').click()),...(web?[btn('다시 모일 링크 복사',async b=>{const url=location.href.split('#')[0]+'#'+NET.code,text=`등불숲 이어하기 · ${at}`;if(touch&&navigator.share)try{await navigator.share({title:'등불숲',text,url});return}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(`${text}\n${url}`);b.textContent='복사 완료'}catch{b.textContent=url}},1)]:[]),btn('계속하기',endPause,1),btn('모험 끝내고 빛조각 받기',b=>{if(b.dataset.sure){S.quit=R.seed;me.acted=1;mateTick();return}b.dataset.sure=1;b.textContent=nearby().length?'모두의 모험이 끝납니다. 한 번 더 누르면 종료':'더는 이어할 수 없습니다. 한 번 더 누르면 종료'},1));box.children[2].className='crew'}
  box.dataset.k=key;box.children[2].replaceChildren(...L.map(([a,b])=>{const e=el('div');e.append(el('b',a),el('span',b));return e}));if(savedAt<0&&!box.querySelector('.warn')){const e=el('p','이 브라우저는 저장이 차단되어 있습니다. 친구들의 저장에 내 캐릭터가 남아 있으니, 다음에 접속해 내 이름을 선택하세요.');e.className='warn';box.children[2].after(e)}
  $('pause').hidden=false}
/* 1초에 두 번: 멈출 때가 됐는지, 새로 온 사람에게 물어볼 것이 있는지 */
function mateTick(){
  if(!me.in||camp()||NET.kind==='test')return;
  if(S.ask?.fresh){if(!askWho()&&now()-S.ask.at>4)firstTime();return}
  if(S.ask&&nearby().length&&(S.ask.t+=.5)>5){S.ask=null;stash()} // 친구가 내 더 새로운 모습을 가지고 있는지 5초쯤 기다려 봐요
  if(me.picks>PILE&&!S.ask)pickFast();
  if(leads()&&(S.quit===R.seed||nearby().some(o=>o.quit))){goRoom('camp',1);return}
  if(S.rest!==R.seed)return;if(R.k!=='halt'&&R.clear&&R.d>=lastOf()){endPause();return}if(R.clear||S.wish===R.seed)showPause()}
setInterval(mateTick,500);
$('stopB').onclick=()=>{menu(false);askStop()};

/* ----- 모닥불 ----- */
const haltTitle=()=>{const L=missing();title('모닥불',L.length?`아직 오지 않은 친구: ${namesOf(L)}`:ROOMS.halt.d,4200)};
function haltGoal(){const L=missing(),n=1+nearby().length;return R.hold>0?`모닥불 · 출발까지 ${Math.ceil(R.want-R.hold)}`:n>1||L.length?`모닥불 · ${n}명 모임${L.length&&!slimNow()?` · 대기: ${namesOf(L)}`:''}`:`모닥불 · ${slimNow()?'문으로 가서 이어하기':'오른쪽 문으로 가면 이어집니다'}`}
/* 따로따로 이어하기를 눌러 생긴 모닥불들을 하나로. 가장 멀리 간 쪽, 같으면 이미 싸우고 있는 쪽으로 모여요. true면 여기서 다 처리한 것 */
function meetHalt(v){
  if(leftBehind(v))return true;
  if(camp()||v[1]!==R.seed||v[3]==='camp')return false;const h=v[3]==='halt',mine=R.k==='halt',a=farOf(v[9],v[2]),b=farOf(R.bk,R.d);
  if(h&&(mine?a<b:a<=b))return true; // 뒤처진 모닥불은 그 친구가 우리를 따라와요
  if(mine&&(a>b||a===b&&!h)){enterRoom(v,false);return true}
  if(mine&&a<b){if(v[0]>=R.ep)enterRoom([v[0]+1,...tellRoom().slice(1)],true);return true} // 뒤에서 싸우고 있으면 데려와요
  return false}
