/* ===== 버전: 같은 버전끼리만 만나요 =====
   번호는 여기 하나예요. 새로 올릴 때 `node tools/ver.js`를 돌리면 이 숫자와 index.html의 ?v=가 함께 하나 올라가요.
   방 이름에 번호가 들어가서 다른 버전은 다른 방에 있어요. 대신 새 버전이 옛 방을 찾아가 새로고침하라고 알려요.
   여기를 바꿀 때: 이미 올라간 버전들이 알아듣는 말(방 이름, ghost, nv)은 그대로 둬요. */
/* 작은 고침의 이름. 화면에 보여 주고 서로 견주기만 해요. 방은 나누지 않아요. `node tools/ver.js files`가 바뀐 파일의 ?v=와 함께 올려요 */
const PATCH='11.3';
const VER=11,roomOf=v=>'deungbulsup'+v,GHOST='uver';
/* 옛 버전들. 4~6은 방 이름으로 쓴 적이 없고, 여섯 번 넘게 지난 것은 찾지 않아요 */
const OLDS=[];for(let v=VER-1;v>1&&OLDS.length<6;v--)if(v<4||v>6)OLDS.push(v);
/* 버전 2와 3은 알림을 모르지만 친구는 알아봐요. 그래서 이름이 안내문인 친구로 찾아가요(이름은 10자까지) */
const ghost=()=>({u:GHOST,name:'새로고침해 주세요',r:'bard',c:1,x:TX+130,y:ground(TX+130),f:-1,g:1,k:0,ld:0});
let oldTill=0; // 이때까지는 옛 버전 친구가 있는 것으로 봐요
const oldPal=ms=>{oldTill=Math.max(oldTill,performance.now()+ms);verTick()};
const newer=v=>{if(Number.isInteger(v)&&v>VER&&v<1e5&&!(NET.nv>=v)){NET.nv=v;verTick()}};
/* 직접 연결: 방장이 옛 방의 방장에게 전화를 걸어 봐요. 나무 앞에서는 자주, 싸우는 중에는 드물게 */
function knock(code,peer){
  const on=new Map();let n=0,k=0;
  const id=setInterval(()=>{if(peer.destroyed){clearInterval(id);return}n++;
    if(n%2)for(const c of on.values())if(c.open){c.send({p:ghost(),nv:VER});oldPal(4000)}
    if(peer.disconnected||document.hidden||n>OLDS.length&&n%(camp()?5:30))return;
    const v=OLDS[k++%OLDS.length];if(on.has(v))return;
    const c=peer.connect(roomOf(v)+'-'+code,{serialization:'json',metadata:{nv:VER}});if(!c)return;on.set(v,c);
    const off=()=>{if(on.get(v)===c)on.delete(v)};c.on('close',off);c.on('error',off);
    c.on('open',()=>{c.send({p:ghost(),nv:VER});oldPal(4000)});setTimeout(()=>{if(!c.open){off();c.close()}},9000)},1000)}
/* 우회로: 옛 방의 소식을 엿듣다가, 누가 있으면 2초마다 알려요 */
function overhear(c,topic,seal,unseal){
  const pals=new Map(OLDS.map(v=>[v,new Map()]));
  setInterval(async()=>{const T=performance.now();for(const[v,m]of pals){for(const[u,t]of m)if(T-t>7000)m.delete(u);
    if(m.size&&c.connected)c.publish(topic(v)+'/'+GHOST,await seal({...ghost(),h:[...m.keys()],nv:VER}))}},2000); // h: 네 소식이 잘 들린다는 답. 없으면 옛 버전이 자꾸 다시 접속해요
  return{topics:OLDS.map(v=>topic(v)+'/+'),async hear(t,b){const v=OLDS.find(v=>t.startsWith(topic(v)+'/'));if(!v)return false;
    const o=await unseal(b);if(o.bye)pals.get(v).delete(o.bye);else if(typeof o.u==='string'&&o.u!==GHOST&&!o.nv){pals.get(v).set(o.u,performance.now());oldPal(7000)}return true}}}
/* 친구가 없어도 알 수 있게, 올라와 있는 index.html의 번호를 가끔 봐요 */
let peekAt=-1e9;
async function peek(){const T=performance.now();if(NET.nv||typeof inClaude==='undefined'||inClaude||!/^http/.test(location.protocol)||document.hidden||T-peekAt<60000)return;peekAt=T;
  try{const m=/js\/ver\.js\?v=(\d+(?:\.\d+)?)/.exec(await(await fetch(location.pathname,{cache:'no-store'})).text());if(m){newer(Math.floor(+m[1]));seePatch(m[1])}}catch{}}
setTimeout(peek,1500);document.addEventListener('visibilitychange',peek);setInterval(()=>{if(!me.in||camp())peek()},300000);
/* 작은 고침 견주기: 끝자리 숫자만 봐요. 소식에 값이 없으면 이 기능이 생기기 전의 화면이에요 */
const patchOf=s=>{const m=/^(\d+)\.(\d{1,4})$/.exec(s);return m&&+m[1]===VER?+m[2]:0},MYPATCH=patchOf(PATCH);
let topPatch=MYPATCH;const behind=()=>topPatch>MYPATCH,seePatch=s=>{const n=patchOf(s);if(n>topPatch&&n<=MYPATCH+200)topPatch=n;return n};
const verSay=o=>o.pv?`버전 ${VER}.${o.pv}`:'이전 버전',toldOld=new Set();
/* 친구 가운데 낮은 버전이 있으면 한 사람에 한 번만 알려요 */
function verPals(){
  const L=me.in?[...S.others.values()].filter(o=>o.heard&&o.u!==GHOST):[],T=performance.now();
  for(const o of L){o.verAt??=T;if(T-o.verAt>3000&&o.pv<MYPATCH&&!toldOld.has(o.u)){toldOld.add(o.u);toast(`${o.name}님은 이전 버전입니다. 새로고침이 필요합니다`);break}}
  const s=`버전 ${PATCH}`+(L.length?` · ${L.every(o=>o.pv===MYPATCH)?'모두 같은 버전입니다':L.map(o=>`${o.name} ${o.pv===MYPATCH?'같음':verSay(o)}`).join(' · ')}`:'');if($('verL').textContent!==s)$('verL').textContent=s}
/* 하던 모험은 저장하고, 다시 열리면 바로 이어 해요(start.js가 dbs_go를 읽어요) */
function freshen(){if(me.in&&!camp()){stash();try{if(savedNow()&&stash.key)sessionStorage.dbs_go=stash.key}catch{}}location.reload()}
/* 안내 띠. 싸우는 중에는 10초만 보이고 누를 것이 없어요 */
const verBar=document.createElement('div');verBar.id='ver';verBar.hidden=true;verBar.innerHTML='<span role="status"></span><button type="button">새로고침</button><button type="button">닫기</button>';
let verKey='',verShut='',verAt=0,verSure=0;
function verTick(){const T=performance.now(),k=NET.nv?'new':behind()?'patch':T<oldTill?'old':'',run=me.in&&!camp(),[s,go,no]=verBar.children;
  if(k!==verKey){verKey=k;verAt=T;if(!k)verShut=''}
  verPals();const stay=k==='patch';verBar.hidden=!k||verShut===k||run&&!stay&&T-verAt>10000;if(verBar.hidden)return;
  const home=me.in?$('stage'):document.body;if(verBar.parentNode!==home)home.append(verBar);verBar.classList.toggle('in',me.in);verBar.classList.toggle('run',run);verBar.classList.toggle('stay',stay);
  const say=stay?run?`새 버전 ${VER}.${topPatch}`:`새 버전(${VER}.${topPatch})이 나왔습니다. 새로고침하면 ${LOB.on?'이 대기방으로 돌아옵니다':'하던 모험이 이어집니다'}`:k==='old'?'이전 버전으로 접속한 친구가 있습니다. 친구가 새로고침하면 만날 수 있습니다':run?'새 버전이 나왔습니다. 이번 모험이 끝나면 새로고침해 주세요':'새 버전이 나왔습니다. 새로고침해야 친구와 만날 수 있습니다';
  if(s.textContent!==say)s.textContent=say;go.hidden=k==='old'||run&&!stay;no.hidden=run||stay;const b=run&&T<verSure?'한 번 더':'새로고침';if(go.textContent!==b)go.textContent=b}
{const[,go,no]=verBar.children;go.onclick=()=>{const T=performance.now();if(me.in&&!camp()&&T>verSure){verSure=T+3000;verTick();go.blur();return}freshen()}; // 싸우다 잘못 눌러도 괜찮게 두 번 눌러요
  no.onclick=()=>{verShut=verKey;verTick();no.blur()}}
setInterval(verTick,1000);for(const e of document.querySelectorAll('.verNo'))e.textContent=`버전 ${PATCH}`;
