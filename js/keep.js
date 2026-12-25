/* ===== 저장과 이어하기 =====
   서버와 로그인은 없어요. 기록(dbs_save)과 하던 판(dbs_run)이 각자 브라우저에 남아요.
   하던 판은 방에 들어갈 때, 방을 깰 때, 3초마다, 화면을 떠날 때 적어요. 깬 방이면 갈림길 앞에서, 싸우던 방이면 그 방의 처음부터 이어요.
   방 코드로 하던 판이면 친구가 있는지 먼저 봐요. 친구들이 아직 하고 있으면 그 자리로, 아무도 없거나 큰 나무에 있으면 내가 적어 둔 방으로 가요. */
let frozen=false,waking=false; // frozen=기록을 바꿔 넣는 중, waking=친구가 있는지 보는 중
const nat=(v,b=1e7)=>num(Math.floor(+v),0,b),obj=q=>q&&typeof q==='object'&&!Array.isArray(q)?q:{};
const pack1=(q,ok,b)=>Object.fromEntries(Object.entries(obj(q)).filter(([k])=>ok(k)).map(([k,v])=>[k,nat(v,b)]));
/* 적어 둔 판이 깨졌거나 옛 버전에서 온 것이어도 열리게, 아는 값만 골라요 */
function cleanRun(q){
  q=obj(q);if(!Object.hasOwn(ROOMS,q.k)||q.k==='camp'||!Object.hasOwn(JOBS,q.r)||!(q.seed>0)||!(q.d>=1&&q.d<=lastOf(q.seed)))return null;
  const bl=pack1(q.bl,k=>Object.hasOwn(BLESS,k),9),known=(L,T)=>Array.isArray(L)&&L.length&&L.every(k=>Object.hasOwn(T,k))?L.slice(0,4):null;for(const k in bl)if(!(bl[k]=Math.min(bl[k],BLESS[k].m)))delete bl[k];
  const T=obj(q.tally),tal={...run0};for(const k of[...Object.keys(run0),'links','got'])if(Number.isFinite(T[k]))tal[k]=T[k];tal.late=!!T.late;tal.kept=1;
  return{code:/^[a-z0-9]{1,5}$/.test(q.code)?q.code:'',ep:Math.max(1,nat(q.ep,1e6)),seed:nat(q.seed),d:nat(q.d,MAXD),k:q.k,n:Math.max(1,nat(q.n,8)),t:nat(q.t,TIERS),fl:nat(q.fl,9),clear:nat(q.clear,2),r:q.r,
    hp:num(q.hp,1,9999,9999),ult:num(q.ult,0,100),bl,vr:pack1(q.vr,k=>k==='1'||k==='2',2),picks:nat(q.picks,40),offer:known(q.offer,BLESS),deals:known(q.deals,DEALS),luck:nat(q.luck,2147483646),bet:cleanBet(q.bet),pot:cleanPot(q.pot),dare:cleanDare(q.dare),oath:q.oath===0||OATHS.includes(q.oath)?q.oath:null,cut:num(q.cut,-600,600),fury:num(q.fury,0,5),debt:num(q.debt,-2000,2000),tally:tal,sec:num(q.sec,0,1e6),at:num(q.at,0,1e14)}}
function readRun(){try{return cleanRun(JSON.parse(localStorage.dbs_run||'null'))}catch{return null}}
const dropRun=()=>{if(!frozen)try{localStorage.removeItem('dbs_run')}catch{}};
/* 적기. 싸우는 중이면 이 방에 들어올 때의 체력과 셈을 적어요(걸린 시간은 지금까지) */
let atDoor=null;
function stash(){
  if(!me.in||camp()||frozen||waking||NET.kind==='test')return;
  if(!tally.kept){tally.kept=1;const z=readRun();if(z&&(z.seed!==R.seed||z.d>R.d))closeRun(z)} // 이어하지 않고 새로 떠났으면 옛 판은 여기서 접어요
  if(atDoor?.ep!==R.ep)atDoor={ep:R.ep,hp:me.hp,ult:me.ult||0,tally:{...tally}};
  const q=R.clear?{hp:me.down?1:me.hp,ult:me.ult||0,tally:{...tally}}:atDoor;
  try{localStorage.dbs_run=JSON.stringify({code:NET.kind==='code'?NET.code:'',ep:R.ep,seed:R.seed,d:R.d,k:R.k,n:R.n,t:R.t,fl:R.fl|0,clear:R.clear,r:me.r,hp:q.hp,ult:q.ult,tally:q.tally,bl:me.bl,vr:me.vr,picks:me.picks,offer:me.offer,deals:me.deals,luck:me.luck,bet:me.bet,pot:me.pot,dare:me.dare,oath:me.oath,cut:me.cut,fury:me.fury,debt:me.debt,sec:now()-tally.t0,at:Date.now()})}catch{}}
setInterval(stash,3000);addEventListener('pagehide',stash);document.addEventListener('visibilitychange',()=>{if(document.hidden)stash()});
/* 접은 판도 거기까지의 빛조각과 기록은 받아요 */
function closeRun(z){
  const was=[tally,R.t0,me.debt,me.r],won=z.d>=lastOf(z.seed)&&z.clear===1,end=won?2:1,d=Math.min(lastOf(z.seed),z.d+(z.clear?1:0)),light=save.light;
  tally=z.tally;R.t0=z.t;me.debt=z.debt;me.r=z.r;try{reward(end,d);dayEnd(end,d,z.sec,z.seed,z.t);runFeats(end,d,z.sec)}finally{[tally,R.t0,me.debt,me.r]=was}
  const got=save.light-light;if(got>0)soon(5,()=>toast(`이어하지 않은 판에서 빛조각 ${got}개를 받았어요`))}
/* 들은 방이 내가 하던 그 판인지 */
function myRun(q,own){if(own||R.seed===q[1])return null;const z=readRun();return z&&z.seed===q[1]&&z.code===(NET.kind==='code'?NET.code:'')&&q[0]>=z.ep&&(q[3]==='camp'||q[2]>=z.d)?z:null}
/* 하던 판의 나로 되돌려요. 방은 enterRoom이 열어요 */
function wakeRun(z){
  Object.assign(R,{seed:z.seed,d:z.d,k:z.k,n:z.n,t:z.t,fl:z.fl,clear:z.clear,paid:z.clear?1:0});tally={...z.tally,t0:now()-z.sec,seed:z.seed};
  Object.assign(me,{bl:z.bl,vr:z.r===me.r?z.vr:{},vrOf:me.r,picks:z.picks,offer:z.offer,deals:z.deals,luck:z.luck||newLuck(),bet:z.bet,pot:z.pot,dare:z.dare,oath:z.oath,cut:z.cut,fury:z.fury,debt:z.debt,back:{hp:z.hp,ult:z.ult,d:z.d}});me.mh=extraHp();news=[];if(me.in)skillButtons()}
function wearBack(){const b=me.back;me.back=null;if(!b)return;me.hp=b.d===R.d&&!camp()?clamp(b.hp,1,maxHp(me)):maxHp(me);me.ult=b.ult}

/* ----- 이어하기 버튼: 타이틀과 모험 준비에 하나씩 ----- */
const runText=z=>`${ZONES[zoneOf(z.d,z.seed)].n} ${stepOf(z.d)}번째 방`,runMore=z=>[JOBS[z.r].n,z.t?`깊이 ${z.t}`:'',dayOf(z.seed)?'오늘의 숲':'',z.code?`방 코드 ${z.code}`:'혼자'].filter(Boolean).join(' · ');
function contButtons(){const z=me.in||R.d>0?null:readRun();for(const id of['cont','cont2']){const b=$(id);b.hidden=!z;b.disabled=waking;if(z)b.innerHTML=waking?'<b>친구가 있는지 보는 중이에요</b>':`<b>이어하기<i> · ${runText(z)}</i></b><span>${runMore(z)}</span>`}$('play').classList.toggle('second',!!z);$('go').disabled=waking;$('go').textContent=z?'새로 시작하기':'숲으로 들어가기'}
function resumeRun(){
  const z=readRun();if(!z||waking||me.in)return;enableAudio();wide();
  if(NET.kind==='code'&&NET.code!==z.code){try{sessionStorage.dbs_go='1';history.replaceState(null,'',z.code?'#'+z.code:location.pathname+location.search)}catch{}location.reload();return}
  me.r=z.r;me.name=$('name').value.trim().slice(0,10)||'나그네';pick();
  if(!z.code&&!inClaude){backIn();return}
  waking=true;contButtons();if(z.code&&NET.kind!=='code'){$('code').value=z.code;freshRoom();viaCode(z.code);relay(z.code);try{history.replaceState(null,'','#'+z.code)}catch{}}
  /* 친구가 보이면 방 소식까지 듣고, 내가 방장인데 조용하면 혼자인 것으로 봐요 */
  const t0=performance.now();let heard=0,host=0;const go=setInterval(()=>{const T=performance.now();
    if([...S.others.values()].some(o=>o.r&&o.ep!==undefined))heard||=T;if(NET.role==='host'&&NET.put.on)host||=T;else host=0;
    if(heard&&T-heard>900||host&&T-host>(Date.now()-z.at<6e4?6000:3000)||T-t0>(z.code?10000:1500)){clearInterval(go);backIn()}},150)}
function backIn(){
  waking=false;opening.hidden=true;clearIntro();const z=readRun();
  if(!camp()||!z){enter();if(!camp())toast('친구들이 있는 곳으로 돌아왔어요');return} // 친구들이 아직 하고 있거나, 그 판이 이미 끝났어요
  const alone=![...S.others.values()].some(o=>o.r),ep=Math.max(z.ep,R.ep+1);enter();wakeRun(z);
  enterRoom([ep,z.seed,z.d,z.k,z.clear?z.n:alone?1:headN(),0,z.t,z.fl],true);R.woke=alone?1:0;
  if(z.clear){R.clear=z.clear;R.clearAt=now();R.paid=1;mobs.length=0;me.x=Math.max(170,W-640);me.y=ground(me.x);cam.x=me.x;skillButtons();stash();askBless()}
  else skillButtons()}
for(const id of['cont','cont2'])$(id).onclick=resumeRun;
$('quit').onclick=()=>{stash();location.reload()};
/* 다른 창에서 기록이 바뀌면, 아직 들어가지 않은 이 창도 따라가요 */
addEventListener('storage',e=>{if(me.in||frozen)return;if(e.key==='dbs_save'&&e.newValue)try{save=cleanSave(JSON.parse(e.newValue))}catch{}if(e.key==='dbs_run')contButtons()});
/* 오래 안 와도 브라우저가 기록을 지우지 않게 부탁해요. 파이어폭스는 창을 띄워 물어서 빼요 */
const askKeep=()=>{if(!/Firefox/.test(navigator.userAgent))try{navigator.storage?.persist?.()?.catch(()=>{})}catch{}};

/* ----- 기록 옮기기: 기록을 링크 하나에 담아 다른 기기에서 열어요 ----- */
function cleanSave(q){
  q=obj(q);const s={lamps:nat(q.lamps,3),deep:nat(q.deep,TIERS),tier:0,light:nat(q.light),best:nat(q.best,MAXD),wins:nat(q.wins),hat:nat(q.hat,HATS.length-1),up:pack1(q.up,k=>Object.hasOwn(GIFT,k),9),n:pack1(q.n,k=>/^\w{1,24}$/.test(k)&&k!=='__proto__'),feats:pack1(q.feats,k=>Object.hasOwn(FEATS,k),1),job:{},day:{d:0,s:0,r:0,t:0,n:0,last:0,row:0}};
  s.tier=Math.min(nat(q.tier,TIERS),s.deep);for(const r in JOBS)if(obj(q.job)[r])s.job[r]=pack1(q.job[r],k=>['run','win','best','boss','fast'].includes(k));for(const k in s.day)s.day[k]=nat(obj(q.day)[k]);return s}
const cleanAll=q=>{q=obj(q);if(!q.s||typeof q.s!=='object')return null;const m=obj(q.m);return{s:cleanSave(q.s),m:{name:String(m.name||'').slice(0,10),r:Object.hasOwn(JOBS,m.r)?m.r:'hunter',c:nat(m.c,5)},p:(Array.isArray(q.p)?q.p:[]).filter(k=>/^\w{1,12}$/.test(k)).slice(0,40),r:cleanRun(q.r)}};
const allNow=()=>{let m={},r=null;try{m=JSON.parse(localStorage.dbs_me||'{}');r=JSON.parse(localStorage.dbs_run||'null')}catch{}return{s:save,m,p:tipped,r}};
const squeeze=async(b,S)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
async function carryCode(q=allNow()){let b=new TextEncoder().encode(JSON.stringify(q)),k='a';if(window.CompressionStream)try{b=await squeeze(b,CompressionStream);k='b'}catch{}
  let s='';for(const v of b)s+=String.fromCharCode(v);return k+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function readCarry(text){const m=/(?:save\.|^\s*)([ab][\w-]{20,20000})/.exec(String(text));if(!m)return null;
  try{let b=Uint8Array.from(atob(m[1].slice(1).replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));if(m[1][0]==='b')b=await squeeze(b,DecompressionStream);return cleanAll(JSON.parse(new TextDecoder().decode(b)))}catch{return null}}
function putAll(q,old){frozen=true;try{if(old)localStorage.dbs_old=JSON.stringify(old);else localStorage.removeItem('dbs_old');localStorage.dbs_save=JSON.stringify(q.s);localStorage.dbs_me=JSON.stringify(q.m);localStorage.dbs_tip=JSON.stringify(q.p);if(q.r)localStorage.dbs_run=JSON.stringify(q.r);else localStorage.removeItem('dbs_run')}catch{}
  try{history.replaceState(null,'',location.pathname+location.search)}catch{}location.reload()}
const sumUp=q=>[`빛조각 ${q.s.light}개`,`끝까지 깬 판 ${q.s.wins|0}번`,`도전 과제 ${Object.keys(q.s.feats||{}).length}개`,q.r?`하던 판: ${runText(q.r)}`:'하던 판 없음'];
function askCarry(q){
  $('carry')?.remove();const e=document.createElement('div'),clear=()=>{e.remove();if(/^#save\./.test(location.hash))try{history.replaceState(null,'',location.pathname+location.search)}catch{}};e.id='carry';e.setAttribute('role','dialog');
  if(!q){e.innerHTML='<div><h2>기록을 읽지 못했어요</h2><p>링크가 중간에 잘렸을 수 있어요. 옛 기기에서 링크를 다시 보내 주세요.</p><button type="button">닫기</button></div>';e.querySelector('button').onclick=clear;document.body.append(e);return}
  const mine=allNow();mine.r=cleanRun(mine.r);const col=(n,z)=>`<section><h3>${n}</h3>${sumUp(z).map(s=>`<p>${s}</p>`).join('')}</section>`;
  e.innerHTML=`<div><h2>이 기록을 가져올까요?</h2><div>${col('지금 이 기기',mine)}${col('가져올 기록',q)}</div><p>지금 기록은 가져올 기록으로 바뀌어요. 큰 나무의 '나무의 선물 → 기록'에서 되돌릴 수 있어요.</p><button type="button">가져오기</button><button type="button" class="no">그대로 두기</button></div>`;
  const[a,b]=e.querySelectorAll('button');a.onclick=()=>putAll(q,mine);b.onclick=clear;document.body.append(e)}
async function carryLink(){if(!/^#save\./.test(location.hash))return false;const h=location.hash;askCarry(await readCarry(h));return true}
addEventListener('hashchange',carryLink);
/* 수첩의 기록 쪽 아래 */
function carryBox(){
  const e=document.createElement('div'),web=/^http/.test(location.protocol)&&!inClaude;let old=null,code='';try{old=cleanAll(JSON.parse(localStorage.dbs_old||'null'))}catch{}
  e.innerHTML=`<h3>다른 기기에서 이어 하기</h3><p>기록은 이 기기의 지금 브라우저에만 저장돼요. 옮기려면 링크를 나에게 보내서 새 기기에서 열어요.${/KAKAOTALK/i.test(navigator.userAgent)?' 지금은 카카오톡 안에서 열려 있어서, 크롬이나 사파리로 열면 기록이 따로 쌓여요.':''}</p><div class="replay"><button type="button">옮기기 ${web?'링크':'코드'} 보내기</button>${old?'<button type="button">가져오기 전으로 되돌리기</button>':''}</div><form class="replay"><input aria-label="받은 링크나 코드" placeholder="받은 링크나 코드 붙여넣기" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done"><button>가져오기</button></form>`;
  const[a,b]=e.querySelectorAll('.replay button[type]'),f=e.querySelector('form');carryCode().then(c=>code=c);
  a.onclick=async()=>{const s=web?`${location.href.split('#')[0]}#save.${code}`:code;if(web&&touch&&navigator.share)try{await navigator.share({title:'등불숲 내 기록',url:s});return}catch(x){if(x.name==='AbortError')return}
    try{await navigator.clipboard.writeText(s);a.textContent='복사했어요. 새 기기에서 열어요'}catch{const i=f.querySelector('input');i.value=s;i.select();a.textContent='아래 글자를 복사해요'}};
  if(b&&old)b.onclick=()=>{if(b.dataset.sure)putAll(old,null);else{b.dataset.sure=1;b.textContent='정말 되돌릴까요? 한 번 더 눌러요'}};
  f.onsubmit=async x=>{x.preventDefault();askCarry(await readCarry(f.querySelector('input').value))};return e}
