/* ===== 대기방: 방 코드로 모여서 준비하고, 방장이 시작해요 =====
   아직 숲에 들어가지 않은 사람들이에요. 소식의 길(net-link.js)은 게임과 같고, 소식에 lb를 실어요. S.others에는 '아직 안 들어옴(aw)'으로 있어요.
   자리(seat): 이 창의 이름표. 새로고침해도 같아요(sessionStorage). 기기(d): 방마다 다른 값이라 다른 방에서는 알아볼 수 없어요.
   방장(own)=[몇 번째 방장, 자리, 맡은 때]. 번호가 큰 쪽, 같으면 먼저 맡은 쪽이 맞아요. 방장이 나가거나 끊기면 먼저 온 사람이 번호를 하나 올려 이어받아요.
   준비(r)는 방장의 고르기 번호(n)와 같을 때만 준비예요. 방장이 모험을 바꾸면 번호가 올라가서 모두 다시 준비해요.
   시작과 내보내기는 지금 방장의 자리에서 온 것만 따라요. 시작한 방장은 게임 안의 소식에 g=[몇 번째 방장, 고르기 번호, 고른 모험]을 계속 실어서, 늦게 들은 사람도 따라가요.
   ph: find=방을 찾는 중(하던 사람이 보이면 바로 들어가요), room=방장이 정해짐 */
const LOBR={max:6,quiet:5e3,gone:1e4,hid:45e3,hidOut:75e3,ban:6e5,fresh:3e5}; // quiet=이만큼 조용하면 끊긴 듯, gone=나간 것으로, hid=화면을 끈 방장을 기다리는 시간, ban=내보낸 뒤 못 들어오는 시간, fresh=이보다 최근에 하던 판은 대기방 없이 바로
const lobStore=w=>w==='l'?localStorage:sessionStorage,lobGet=(w,k)=>{try{return JSON.parse(lobStore(w)[k]||'null')}catch{return null}},lobPut=(w,k,v)=>{try{if(v==null)lobStore(w).removeItem(k);else lobStore(w)[k]=JSON.stringify(v)}catch{}};
const FULL='방에 빈 자리가 없습니다. 6명까지 함께할 수 있습니다';
const isKey=s=>typeof s==='string'&&/^[a-z0-9]{4,14}$/.test(s),newKey=()=>Math.random().toString(36).slice(2,10).padEnd(8,'0'),myKey=(w,k)=>{let v=lobGet(w,k);if(!isKey(v)){v=newKey();lobPut(w,k,v)}return v};
const mixKey=s=>{let a=0xdeadbeef,b=0x41c6ce57;for(const c of s){const v=c.charCodeAt(0);a=Math.imul(a^v,2654435761);b=Math.imul(b^v,1597334677)}a^=b>>>15;b^=a>>>13;return((a>>>0).toString(36)+(b>>>0).toString(36)).slice(0,12)};
LOB.seat=myKey('s','dbs_seat');LOB.born=Date.now();
const lobbyOk=()=>!inClaude&&(!window.PEER_OPTS||!!window.__lobby); // 시험(PEER_OPTS)은 __lobby를 켤 때만 대기방을 거쳐요

/* ----- 소식 ----- */
const lobPickOf=p=>p==='day'?'day':Number.isInteger(p)&&p>0&&p<1e7?p:'new';
/* 남의 소식은 믿지 않고, 아는 모양과 범위만 남겨요 */
function cleanLb(b){
  if(!b||typeof b!=='object'||!isKey(b.s))return null;const L=(v,n)=>Array.isArray(v)?v.slice(0,n):[],I=(v,z=1e6)=>num(v,0,z)|0;
  return{s:b.s,d:isKey(b.d)?b.d:'',i:b.i?1:0,g:Array.isArray(b.g)?[I(b.g[0]),I(b.g[1]),lobPickOf(b.g[2])]:null,b:num(b.b,0,9e15),j:num(b.j,0,9e15),f:b.f?1:0,h:b.h?1:0,x:b.x?1:0,r:I(b.r),n:I(b.n),p:lobPickOf(b.p),
    o:Array.isArray(b.o)&&isKey(b.o[1])?[num(b.o[0],1,1e6,1)|0,b.o[1],num(b.o[2],0,9e15)]:null,k:L(b.k,16).filter(isKey),
    v:L(b.v,3).filter(q=>Array.isArray(q)&&Number.isInteger(q[0])&&q[0]>0&&q[0]<1e7).map(q=>[q[0],num(q[1],1,lastOf(q[0]),1)|0,I(q[2],999),I(q[3],2),num(q[4],0,1e14)])}}
const lobNews=()=>!LOB.on?LOB.tell||={s:LOB.seat,d:LOB.d,i:1,g:LOB.g||undefined}:{s:LOB.seat,d:LOB.d,b:LOB.born,j:me.jt,f:LOB.ph==='find'?1:undefined,h:document.hidden?1:undefined,x:LOB.bye||undefined,r:LOB.rd,o:LOB.own||undefined,
  ...(lobMine()?{n:LOB.seq,p:LOB.pick,k:LOB.ban.size?[...LOB.ban.keys()].slice(-16):undefined}:{}),v:LOB.runs.length?LOB.runs.map(z=>[z.seed,z.d,z.bk,z.clear,z.at]):undefined};
const lobCore=()=>({u:uid,name:me.name,r:me.r,c:me.c,x:TX,y:0,vx:0,vy:0,f:1,g:1,k:0,ld:0,aw:1,tr:clamp(save.tier|0,0,save.deep),ht:me.hat|0,...meNews(),mq:NET.mq,lb:lobNews()});
const lobMine=()=>!!LOB.own&&LOB.own[1]===LOB.seat;
/* 바뀐 것이 있으면 바로, 없으면 1초에 한 번만 보내요. 우회로는 꼭 필요할 때만 1초, 아니면 2초에 한 번 */
function lobSend(hurry){
  const T=performance.now();LOB.sent=T;LOB.dirty=0;packed.clear();NET.put();if(!NET.relay)return;const L=[...S.others.values()],need=!L.length||L.some(o=>T-(o.relay??-1e9)<6000&&T-(o.p2p??-1e9)>1500);
  if(hurry||T-(LOB.rel||0)>(need?900:1900)){LOB.rel=T;NET.relay().catch(()=>{})}}
function lobPoke(){LOB.dirty=1;clearTimeout(LOB.poke);LOB.poke=setTimeout(lobTick,50)}
const lobBanned=b=>{if(!LOB.ban.size||!b)return false;const T=performance.now();for(const[k,t]of LOB.ban)if(t<T)LOB.ban.delete(k);return LOB.ban.has(b.s)||!!b.d&&LOB.ban.has(b.d)};
const lobBetter=(a,b)=>!b||a[0]>b[0]&&a[0]<=b[0]+50||a[0]===b[0]&&a[1]!==b[1]&&(a[2]<b[2]||a[2]===b[2]&&a[1]<b[1]);
/* net-state.js의 hear가 불러요. 참을 돌려주면 나머지 소식(방, 적)은 읽지 않아요 */
function hearLob(o,p){
  const b=cleanLb(p.lb),T=performance.now();o.lob=b&&!b.i?1:0;if(!LOB.on)return false;o.hi=1;
  if(b&&b.s===LOB.seat){lobTwin(o,b,T);return true}
  if(!o.lob){ // 게임 안에 있는 사람
    if(b)LOB.ppl.delete(b.s);
    if(LOB.ph==='find'){LOB.game||=T;return false}
    if(b?.g&&LOB.own&&b.s===LOB.own[1]&&b.g[0]===LOB.own[0]){lobEnter(b.g);return false}
    LOB.game=T;return true}
  if(LOB.gone.get(o.u)>T)return true; // 나간다고 한 사람의 늦은 소식
  const was=LOB.ppl.get(b.s);if(was&&was.u!==o.u){if(b.b<was.b)return true;S.others.delete(was.u);NET.drop?.(was.u)} // 새로고침한 사람의 옛 연결
  if(b.x){LOB.gone.set(o.u,T+15e3);if(LOB.own?.[1]===b.s)LOB.ownAt=-1e9;LOB.ppl.delete(b.s);if(was)lobNote(`${o.name}님이 나갔습니다`);lobPoke();return true}
  const e={...b,u:o.u,name:o.name,job:o.r,c:o.c,hat:o.hat,pv:o.pv,at:T};LOB.ppl.set(b.s,e);
  const k=[e.name,e.job,e.c,e.hat,e.r,e.h,e.f,e.pv,b.o,b.n,b.p,b.k,b.v].join();if(k!==was?.key&&(NET.role==='host'||NET.mq===1&&bridge()))lobPoke();e.key=k; // 방장 화면을 거쳐 가는 소식은 바뀌자마자 전해요
  if(!was&&LOB.ph==='room'){lobNote(`${e.name}님이 들어왔습니다`);chime(4)}
  if(b.o&&(b.o[1]===b.s||LOB.ph==='find')&&b.o[1]!==LOB.seat&&lobBetter(b.o,LOB.own))lobAdopt(b.o);
  if(LOB.own&&b.o&&b.s===LOB.own[1]&&b.o[1]===b.s&&b.o[0]===LOB.own[0]){ // 지금 방장의 말
    LOB.ownAt=T;LOB.found||=T;
    if(b.k.length){lobBan(b.k);if(b.k.includes(LOB.seat)||b.k.includes(LOB.d)){lobKicked(b.k.includes(LOB.d));return true}}
    if(b.n!==LOB.seq||b.p!==LOB.pick){const on=LOB.rd&&LOB.rd===LOB.seq;LOB.seq=b.n;LOB.pick=b.p;LOB.rd=0;if(on)lobNote('방장이 모험을 변경했습니다. 다시 준비해 주세요');lobWear()}}
  lobDraw();return true}
/* 탭을 복사하면 자리 이름표까지 같아져요. 새로고침하기 전의 메아리가 아니라 정말 둘이면(5초 넘게 들리면) 나중 창이 새 이름표를 받아요 */
function lobTwin(o,b,T){if(b.x||b.b>LOB.born||b.b===LOB.born&&o.u>uid)return;LOB.twin||=T;if(T-LOB.twin<5000)return;LOB.twin=0;LOB.seat=newKey();lobPut('s','dbs_seat',LOB.seat);LOB.ownAt=T;LOB.rd=0;lobPoke()}
function lobAdopt(o){
  const had=LOB.own,mine=lobMine();LOB.own=o;LOB.ownAt=performance.now();LOB.lost=0;
  if(LOB.ph==='room'&&had&&had[1]!==o[1]){const e=LOB.ppl.get(o[1]);if(mine)LOB.rd=0;lobNote(`방장이 ${e?.name||'다른 친구'}님으로 바뀌었습니다`)}}
function lobClaim(){
  const had=LOB.own;LOB.own=[(had?.[0]|0)+1,LOB.seat,Date.now()];LOB.ph='room';LOB.lost=0;LOB.rd=0;if(!LOB.seq)LOB.seq=1;
  if(had){lobNote('방장이 되었습니다');chime(2,.7)}lobPoke()}

/* ----- 때맞춰 살피기: 1초에 네 번, 그리는 것은 달라졌을 때만 ----- */
const lobLive=e=>performance.now()-e.at<LOBR.quiet&&!e.h,lobOk=e=>lobLive(e)&&!e.f&&e.r===LOB.seq,lobRank=(j,s)=>[...LOB.ppl.values()].filter(e=>lobLive(e)&&(e.j<j||e.j===j&&e.s<s)).length;
function lobTick(){
  if(!LOB.on)return;const T=performance.now();
  if(T-LOB.tickAt>3000){for(const e of LOB.ppl.values())e.at=T;for(const o of S.others.values())o.at=T;if(LOB.ownAt>0)LOB.ownAt=T}LOB.tickAt=T; // 화면이 꺼져 있던 동안의 일로 나간 사람을 정하지 않아요
  for(const[id,o]of[...S.others])if(T-o.at>8000){S.others.delete(id);NET.drop?.(id)}
  for(const[s,e]of[...LOB.ppl])if(T-e.at>(e.h?LOBR.hidOut:LOBR.gone)){LOB.ppl.delete(s);lobNote(`${e.name}님의 연결이 끊겼습니다`)}
  if(LOB.ph==='find')lobFind(T);else lobOwner(T);if(!LOB.on)return;
  lobColor();if(LOB.dirty||T-LOB.sent>=990)lobSend(LOB.dirty);if(T-LOB.kept>5000)lobKeep();lobDraw()}
function lobFind(T){
  const L=[...LOB.ppl.values()].filter(lobLive),up=NET.role==='host'&&NET.put.on,age=T-LOB.t0;LOB.up=up?LOB.up||T:0;
  if(LOB.game&&T-LOB.game>500){lobEnter();return}
  if(L.filter(e=>!e.f).length>=LOBR.max||NET.full&&age>8000){lobLeave(FULL);return}
  if(lobMine()&&L.length&&age>1200||LOB.found&&T-LOB.found>1200){LOB.ph='room';lobPoke();return} // 새로고침한 방장, 또는 방장의 말을 듣고 모두의 소식을 기다린 사람
  if(age<1e4&&!(LOB.up&&T-LOB.up>(NET.mq===1?3000:4500)))return;
  if(lobMine()){LOB.ph='room';return}if(LOB.own){if(T-LOB.ownAt>LOBR.gone)lobClaim();return}
  if(!lobRank(me.jt,LOB.seat)||age>14e3)lobClaim()}
function lobOwner(T){
  if(!lobMine()&&[...LOB.ppl.values()].filter(e=>!e.f&&(e.s===LOB.own[1]||e.j<me.jt||e.j===me.jt&&e.s<LOB.seat)).length>=LOBR.max){lobLeave(FULL);return} // 마지막 자리에 둘이 함께 들어왔으면 나중 사람이 돌아가요
  if(lobMine()){const L=lobRuns();if(typeof LOB.pick==='number'&&!L.some(q=>q.seed===LOB.pick))lobChoose(L[0]?.seed||'new');return} // 저장을 가진 친구가 나갔으면 고를 수 있는 것으로
  const e=LOB.ppl.get(LOB.own[1]);if(T-LOB.ownAt<(e?.h?LOBR.hid:LOBR.gone)){LOB.lost=0;return}
  LOB.lost||=T;if(T-LOB.lost>=(lobRank(me.jt,LOB.seat)+(document.hidden?6:0))*2500)lobClaim()}
/* 빛 색이 겹치면 나중에 온 사람의 것만 바꿔요(me.js의 whoTick과 같은 셈) */
function lobColor(){const L=[...LOB.ppl.values()];if(LOB.ph!=='room'||!L.some(e=>e.c===me.c&&(e.j<me.jt||e.j===me.jt&&e.u<uid)))return;const c=[1,4,3,5,0,2].find(c=>!L.some(e=>e.c===c));if(c===undefined)return;me.c=c;lobPoke()}
/* 새로고침해도 같은 자리로 돌아오게 적어 둬요 */
function lobKeep(){LOB.kept=performance.now();lobPut('s','dbs_lob',{code:LOB.code,t:Date.now(),jt:me.jt,own:LOB.own,seq:LOB.seq,pick:LOB.pick,ban:[...LOB.ban.keys()]})}
const lobWas=()=>{const q=lobGet('s','dbs_lob');return lobbyOk()&&q&&/^[a-z0-9]{1,5}$/.test(q.code)&&q.code===location.hash.slice(1)&&Date.now()-q.t<9e5?q:null};

/* ----- 들어오고 나가기 ----- */
const lobBlocked=code=>{const n=Math.max(lobGet('l','dbs_out')?.[code]||0,lobGet('s','dbs_out')?.[code]||0)-Date.now();return n>0&&n<=LOBR.ban?Math.ceil(n/6e4):0};
function lobSay(s){const e=$('lobSay');e.textContent=s;e.hidden=!s;clearTimeout(lobSay.t);lobSay.t=setTimeout(()=>{e.hidden=true},7000)}
function lobOpen(code,{made=0,back=null,run=null}={}){
  const left=lobBlocked(code),T=performance.now();if(left){lobSay(`방장이 내보낸 방입니다. ${left}분 뒤에 다시 들어올 수 있습니다`);return false}
  me.name=$('name').value.trim().slice(0,10)||'나그네';try{localStorage.dbs_me=JSON.stringify({name:me.name,r:me.r,c:me.c})}catch{}
  LOB.ppl.clear();LOB.ban.clear();LOB.gone=new Map;Object.assign(LOB,{on:1,code,made,ph:made?'room':'find',d:mixKey(myKey('l','dbs_dev')+code),t0:run?T-9000:T,tickAt:T,up:0,own:made?[1,LOB.seat,Date.now()]:null,ownAt:T,lost:0,found:0,seq:1,rd:0,twin:0,game:0,sent:-1e9,rel:0,kept:-1e9,bye:0,g:null,tell:null,note:'',noteAt:-1e9,ask:'',was:'',paint:1,
    runs:runsNow().filter(z=>!z.over&&z.code===code).slice(0,3)});NET.full=0;S.met=null;waking=false;me.jt=back?.jt||Date.now();LOB.pick=run?.seed||LOB.runs[0]?.seed||'new';LOB.wore=0;
  if(back){if(Array.isArray(back.own)&&isKey(back.own[1]))LOB.own=back.own;LOB.seq=back.seq|0||1;LOB.pick=lobPickOf(back.pick);lobBan((back.ban||[]).filter(isKey))}
  lobWear();clearIntro();opening.hidden=true;$('start').hidden=false;$('card').hidden=true;$('lobby').hidden=false;$('start').scrollTop=0;contButtons();
  if(NET.kind!=='code'){freshRoom();viaCode(code);relay(code)}try{history.replaceState(null,'','#'+code)}catch{}
  clearInterval(LOB.id);LOB.id=setInterval(lobTick,250);lobKeep();lobTick();return true}
/* 저장된 판을 고르면 그 판의 직업으로 갈아입어요. 직접 바꾼 뒤에는 그대로 둬요 */
function lobWear(){const z=LOB.runs.find(z=>z.seed===LOB.pick);if(z&&!LOB.wore&&me.r!==z.r){me.r=z.r;LOB.dirty=1}}
/* 창을 새로 열어서 연결을 깨끗이 끊고 모험 준비로 돌아가요 */
function lobLeave(say){
  if(LOB.bye)return;LOB.bye=1;lobSend(1);setTimeout(()=>lobSend(1),120);lobPut('s','dbs_lob',null);lobPut('s','dbs_at',{say:say||''});
  setTimeout(()=>{LOB.on=0;clearInterval(LOB.id);try{history.replaceState(null,'',location.pathname+location.search)}catch{}location.reload()},320)}
function lobKicked(dev){const w=dev?'l':'s',q=lobGet(w,'dbs_out')||{},t=Date.now();for(const k in q)if(!(q[k]>t))delete q[k];q[LOB.code]=t+LOBR.ban;lobPut(w,'dbs_out',q);lobLeave('방장이 내보냈습니다. 10분 뒤에 다시 들어올 수 있습니다')}
function lobBan(L){const T=performance.now();for(const k of L){if(LOB.ban.has(k)||k===LOB.seat||k===LOB.d)continue;LOB.ban.set(k,T+LOBR.ban);for(const[s,e]of[...LOB.ppl])if(s===k||e.d===k){LOB.ppl.delete(s);S.others.delete(e.u);setTimeout(()=>NET.drop?.(e.u),1500)}}} // 내보낸다는 말이 닿은 뒤에 끊어요
function lobKick(s){const e=LOB.ppl.get(s);LOB.ask='';if(!lobMine()||!e)return;const L=[...LOB.ppl.values()];lobBan([s,...(e.d&&e.d!==LOB.d&&!L.some(q=>q!==e&&q.d===e.d)?[e.d]:[])]);lobNote(`${e.name}님을 내보냈습니다`);lobPoke();lobDraw()}

/* ----- 시작 ----- */
/* 시작할 수 없는 까닭. 비어 있으면 시작할 수 있어요 */
const lobWhy=()=>{const L=[...LOB.ppl.values()],no=L.filter(e=>!lobOk(e));return!L.length?'친구를 기다리는 중입니다':no.length?`준비를 기다리는 중: ${namesOf(no)}`:''};
function lobStart(alone){
  if(!LOB.on||!lobMine()||LOB.ph!=='room'||(alone?LOB.ppl.size:lobWhy()))return;const p=LOB.pick,n=Math.min(LOBR.max,1+LOB.ppl.size),g=[LOB.own[0],LOB.seq,p];lobEnter(g);
  if(typeof p!=='number'){const t=tierPick();enterRoom([R.ep+1,p==='day'?DAY0+today():1+Math.random()*1e6|0,1,'hunt',n,0,t,relitStart(t)],true)}
  packed.clear();lastPut=0;share(performance.now()/1000);NET.relay?.().catch(()=>{})}
/* 숲으로. g가 있으면 방장의 시작을 따라, 없으면 하던 친구들에게 바로 */
function lobEnter(g){
  const L=[...LOB.ppl.values()],p=g?.[2];LOB.on=0;clearInterval(LOB.id);LOB.tell=null;LOB.g=g&&lobMine()?g:null;LOB.went=now();lobPut('s','dbs_lob',null);lobGift(false);$('lobby').hidden=true;$('card').hidden=false;
  if(!g){const v=S.met,z=v&&camp()?savedOf(v[1]):null;S.met=null;enter();if(z){openRun(z,v[0]+1);toast('내 진행이 더 앞서 있어 친구들을 불러왔습니다')}return}
  S.met=null;enter(true);[0,2,4].forEach((n,i)=>soon(i*.1,()=>chime(n,.7)));if(typeof p!=='number')return;
  /* 가장 멀리 간 저장을 가진 사람이 열어요. 그 사람이 안 열면 다음 사람이 이어서 */
  title('모험을 불러오는 중','저장된 곳에서 함께 이어집니다');const z=savedOf(p);if(!z)return;const far=farOf(z.bk,z.d),n=L.filter(e=>e.v.some(q=>q[0]===p&&(farOf(q[2],q[1])>far||farOf(q[2],q[1])===far&&e.s<LOB.seat))).length,go=()=>{if(me.in&&camp()&&savedOf(p))openRun(z)};
  if(n)setTimeout(go,n*2500);else go()}

/* ----- 고르기 ----- */
/* 여기 모인 사람들의 저장. 같은 판이면 가장 멀리 간 것 */
function lobRuns(){const M=new Map;for(const[seed,d,bk,clear,at]of[...LOB.runs.map(z=>[z.seed,z.d,z.bk,z.clear,z.at]),...[...LOB.ppl.values()].flatMap(e=>e.v)]){const w=M.get(seed);if(!w||farOf(bk,d)>farOf(w.bk,w.d))M.set(seed,{seed,d,bk,clear,at:Math.max(at,w?.at||0)})}return[...M.values()].sort((a,b)=>b.at-a.at).slice(0,2)}
function lobChoose(p){if(!lobMine()||p===LOB.pick)return;LOB.pick=p;LOB.seq++;lobWear();lobPoke();lobDraw()}
function lobSet(r,c){if(r&&jobShut(r)){lobNote(SHUT_TEXT);lobDraw();return}if(r&&r!==me.r){me.r=r;LOB.wore=1}else if(c!==undefined&&c!==me.c){if([...LOB.ppl.values()].some(e=>e.c===c))return;me.c=c}else return;LOB.rd=0;try{localStorage.dbs_me=JSON.stringify({name:me.name,r:me.r,c:me.c})}catch{}lobPoke();lobDraw()}
function lobReadyGo(){enableAudio();wide();if(lobMine()){lobStart();return}if(LOB.ph!=='room')return;LOB.rd=LOB.rd===LOB.seq?0:LOB.seq;chime(LOB.rd?4:1,.6);lobPoke();lobDraw()}
const lobNote=s=>{LOB.note=s;LOB.noteAt=performance.now()};
async function lobShare(){
  const url=location.href.split('#')[0]+'#'+LOB.code;if(touch&&navigator.share)try{await navigator.share({title:'등불숲',text:`등불숲 대기방에서 기다릴게. 방 코드 ${LOB.code}`,url});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);lobNote('초대 링크 복사 완료! 친구에게 보내 주세요')}catch{lobNote(`방 코드 ${LOB.code}`)}lobDraw()}
/* 나무의 선물은 게임 화면의 창을 빌려요. 다른 것은 숨겨 두고 이 창만 띄워요 */
function lobGift(on){const h=$('hud');if(on){showPage('gift');$('gift').hidden=false;$('start').hidden=true;h.hidden=false;h.classList.add('gifting')}else if(h.classList.contains('gifting')){h.classList.remove('gifting');$('gift').hidden=true;if(LOB.on){h.hidden=true;$('start').hidden=false;lobPoke();lobDraw()}}}
$('giftX').addEventListener('click',()=>lobGift(false));

/* ----- 화면 ----- */
const lobEl=(t,c,s)=>{const e=el(t,s);if(c)e.className=c;return e},lobRow=[];
{const J=$('lobJ'),K=$('lobK'),S0=$('lobS'),col={tank:[],dealer:[],healer:[]};for(const[k,v]of Object.entries(JOBS))col[v.t].push(k);
  const C=Object.values(col);for(let i=0;C.some(c=>c[i]);i++)C.forEach((c,x)=>{if(!c[i])return;const b=lobEl('button');jobText(b,c[i]);b.type='button';b.dataset.r=c[i];b.style.gridColumn=x+1;b.onclick=()=>lobSet(c[i]);J.append(b)}); // 세로줄이 역할이에요. 직업이 늘면 그 줄 아래에 붙어요
  COLORS.forEach((c,i)=>{const b=lobEl('button');b.type='button';b.style.background=c;b.setAttribute('aria-label',LIGHTS[i]);b.onclick=()=>lobSet('',i);K.append(b)});
  for(let i=0;i<LOBR.max;i++){const e=lobEl('div','seat'),c=lobEl('canvas'),t=lobEl('div','who'),n=lobEl('b'),j=lobEl('span'),s=lobEl('i'),x=lobEl('button','out','×'),a=lobEl('div','ask'),q=lobEl('p');c.width=220;c.height=168;x.type='button';t.append(n,j,s);
    const y=btn('내보내기',()=>lobKick(e.dataset.s)),z=btn('취소',()=>{LOB.ask='';lobDraw()},1);x.onclick=()=>{LOB.ask=e.dataset.s;lobDraw()};a.append(q,y,z);a.hidden=true;e.append(c,t,x,a);S0.append(e);lobRow.push({e,c,n,j,s,x,a,q,key:''})}}
$('lobX').onclick=()=>lobLeave();$('lobC').onclick=lobShare;$('lobY').onclick=lobReadyGo;$('lobA').onclick=()=>{enableAudio();wide();lobStart(1)};$('lobG').onclick=()=>lobGift(true);$('lobH').onclick=()=>{enableAudio();wide();lobEnterNow()};
const lobEnterNow=()=>{LOB.ph='find';LOB.found=0;LOB.game=LOB.t0=performance.now()}; // 하던 친구들의 방 소식을 들은 뒤에 들어가요
const lobState=(e,mine)=>mine?LOB.ph==='find'?'들어가는 중':lobMine()?'방장':LOB.rd===LOB.seq?'준비 완료':'준비 전':LOB.own?.[1]===e.s?e.h?'방장 · 자리 비움':'방장':e.h?'자리 비움':!lobLive(e)?'연결 확인 중':e.f?'들어오는 중':e.r===LOB.seq?'준비 완료':'준비 전';
const lobVer=e=>e.pv===MYPATCH?'':verSay(e);
const lobLink=()=>{const T=performance.now(),L=[...S.others.values()];return/^인터넷/.test(NET.msg)?'인터넷에 연결할 수 없습니다':NET.role==='host'&&NET.put.on||L.some(o=>T-(o.p2p??-1e9)<3000)?'연결 양호':NET.mq===1&&L.length?'우회 연결':tries>=3?'연결이 어렵습니다. 와이파이와 데이터를 바꿔 보세요':'연결 중'};
const lobRunText=q=>`${ZONES[zoneOf(q.d,q.seed)].n} ${stepOf(q.d)}번째 방`,lobPickText=p=>{if(p==='new')return'새로 시작';if(p==='day')return'오늘의 숲';const q=lobRuns().find(q=>q.seed===p);return q?`이어하기 · ${lobRunText(q)}`:'이어하기'};
const put1=(e,s)=>{if(e.textContent!==s)e.textContent=s},hide1=(e,v)=>{if(e.hidden!==!!v)e.hidden=!!v};
function lobDraw(){
  if(!LOB.on)return;const T=performance.now(),mine=lobMine(),L=[...LOB.ppl.values(),{s:LOB.seat,me:1,u:uid,name:me.name,job:me.r,c:me.c,hat:me.hat,pv:MYPATCH,j:me.jt}].sort((a,b)=>a.j-b.j||(a.s<b.s?-1:1)).slice(0,LOBR.max);
  if(!L.some(e=>e.me))L[L.length-1]={s:LOB.seat,me:1,u:uid,name:me.name,job:me.r,c:me.c,hat:me.hat,pv:MYPATCH,j:me.jt};
  if(LOB.ask&&(!mine||!LOB.ppl.has(LOB.ask)))LOB.ask='';
  lobRow.forEach((q,i)=>{const e=L[i],st=e?lobState(e,e.me):'',on=!!e&&(st==='준비 완료'||/^방장$/.test(st)),v=e?lobVer(e):'';
    q.e.dataset.s=e?.s||'';const cls='seat'+(e?'':' empty')+(e?.me?' mine':'')+(on?' on':'');if(q.e.className!==cls)q.e.className=cls;
    put1(q.n,e?e.name:'빈 자리');put1(q.j,e?`${JOBS[e.job].n} · ${TYPES[JOBS[e.job].t]}`:'');put1(q.s,e?v||st+(e.me?' · 나':''):'');const sc=v?'old':/^방장/.test(st)?'own':'';if(q.s.className!==sc)q.s.className=sc;hide1(q.x,!mine||!e||e.me);if(!q.x.hidden)q.x.setAttribute('aria-label',`${e.name} 내보내기`);
    const ask=!!e&&LOB.ask===e.s;hide1(q.a,!ask);if(ask)put1(q.q,`${e.name}님을 내보낼까요?`);
    const k=e?[e.job,e.c,e.hat|0].join():'';if(k!==q.key){q.key=k;const g=q.c.getContext('2d');q.c.width=220;q.c.height=168;q.e.style.setProperty('--c',e?COLORS[e.c]:'transparent');if(e){g.translate(105,160);g.scale(1.42,1.42);hero(g,{r:e.job,c:e.c,hat:e.hat|0,vx:0,vy:0,f:1,g:true,seed:1},.5)}}});
  for(const b of $('lobJ').children){jobText(b,b.dataset.r);const v=String(b.dataset.r===me.r);if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v)}
  [...$('lobK').children].forEach((b,i)=>{const v=String(i===me.c),off=i!==me.c&&[...LOB.ppl.values()].some(e=>e.c===i);if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v);if(b.disabled!==off)b.disabled=off});
  /* 모험: 방장은 고르고, 친구는 무엇을 고른지 봐요 */
  const P=mine?[...lobRuns().map(q=>q.seed),'new',...(LOB.runs.length||lobRuns().length>1?[]:['day'])]:[LOB.pick],pk=mine+'|'+LOB.pick+'|'+P.map(lobPickText).join('|');
  if(LOB.was!==pk){LOB.was=pk;$('lobP').className=mine?'':'only';$('lobP').replaceChildren(...P.map(p=>{const s=lobPickText(p);if(!mine)return lobEl('p','',`모험 · ${s}`);const b=btn(s,()=>lobChoose(p));b.setAttribute('aria-pressed',String(p===LOB.pick));if(typeof p==='number')b.className='run';return b}))}
  const t=tierPick();put1($('lobG'),`나무의 선물 · 빛조각 ${save.light}${t?` · 숲의 깊이 ${t}`:''}`);
  const why=lobWhy(),alone=!LOB.ppl.size,y=$('lobY'),ready=LOB.rd===LOB.seq,find=LOB.ph==='find',game=!find&&LOB.game&&T-LOB.game<4000;
  put1(y,mine?'시작':ready?'준비 취소':'준비');const off=find||mine&&!!why;if(y.disabled!==off)y.disabled=off;y.classList.toggle('did',!mine&&ready);hide1($('lobA'),!mine||!alone||find);hide1($('lobH'),!game);
  const team=[me.r,...[...LOB.ppl.values()].map(e=>e.job)],miss=team.length>1?Object.keys(TYPES).filter(k=>!team.some(r=>JOBS[r].t===k)).map(k=>TYPES[k]):[],saved=LOB.runs.find(z=>z.seed===LOB.pick);
  put1($('lobW'),game?'이 방에서 모험이 진행 중입니다':find?T-LOB.t0<4000?'방에 들어가는 중입니다':'친구를 찾는 중입니다':mine?why?alone&&!LOB.made&&!LOB.runs.length?'아직 아무도 없습니다. 방 코드를 확인해 주세요':why:'모두 준비했습니다':ready?'방장이 시작하기를 기다리는 중입니다':'준비를 누르면 방장이 시작할 수 있습니다');
  const old=[...LOB.ppl.values()].filter(e=>e.pv<MYPATCH);
  put1($('lobR'),old.length?`${namesOf(old)}님은 이전 버전입니다. 새로고침이 필요합니다`:saved&&saved.r!==me.r?`저장된 직업은 ${JOBS[saved.r].n}입니다. 바꾸면 스킬 변형이 초기화됩니다`:miss.length?`${miss.join('와 ')} 자리가 비어 있습니다`:'');
  const news=T-LOB.noteAt<4000,link=lobLink();put1($('lobN'),news?LOB.note:link);$('lobN').classList.toggle('new',news);put1($('lobC').children[1],LOB.code)}
/* 대기방에서는 배경을 한 번만 그리고 쉬어요. main.js의 tick이 불러요 */
function lobRest(ms){prev=ms/1000;if(LOB.paint){LOB.paint=0;drawTitle(0)}setTimeout(()=>requestAnimationFrame(tick),300)}
addEventListener('resize',()=>{LOB.paint=1});
document.addEventListener('visibilitychange',()=>{if(LOB.on)lobSend(1)});
