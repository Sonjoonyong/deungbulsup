/* ===== 다 함께 처음부터 =====
   둘이 하다가 친구가 더 왔을 때처럼, 하던 판을 저장해 두고 모두 큰 나무로 돌아가 새 판을 시작해요.
   한 사람이 메뉴에서 제안하면 화면 위에 작은 띠로 물어요. 싸우면서 답할 수 있고, 과반수(halfUp)가 동의하면 돌아가요.
   끝난 것이 아니라서 정산도 시상식도 없어요. 방 소식의 end가 3이면 이것이에요(enterRoom). 하던 판은 '이어하기'에서 골라 열어요 */
const ANEW={wait:30,cool:30,go:2.5,guest:3}; // wait=답을 기다리는 시간, cool=안 된 뒤 다시 제안할 때까지, go=정해진 뒤 떠날 때까지, guest=깬 방이 이보다 적으면 막 온 손님
Object.assign(S,{anew:null,anewLast:null,anewOff:0,left:null});
const anewShut=new Set(),anewCrew=()=>nearby().filter(o=>o.anS===R.seed);
/* 물음마다 번호(id)가 있고, 저마다 [번호, 1 동의 / 2 반대]를 알려요. 닫힌 뒤에도 3초는 알려서 모두가 같은 결과를 봐요 */
const anewNews=()=>{const q=S.anew?.v?S.anew:S.anewLast&&now()<S.anewLast.till?S.anewLast:null;return q&&q.seed===ROOM.seed&&!camp()?[q.id,q.v]:undefined};
function hearAnew(o,p){o.anS=Array.isArray(p.rn)&&p.rn[3]!=='camp'?p.rn[1]:0;const a=p.ra;o.anV=Array.isArray(a)&&Number.isInteger(a[0])&&a[0]>0&&(a[1]===1||a[1]===2)?[a[0],a[1]]:null}
function anewShutNow(say){const q=S.anew;if(!q)return;anewShut.add(q.id);S.anewLast={...q,till:now()+3};S.anew=null;S.anewOff=now()+ANEW.cool;me.acted=1;if(say)toast('하던 모험을 계속합니다')}
function anewVote(v){if(!S.anew||S.anew.go)return;S.anew.v=v;me.acted=1;chime(v===1?4:1,.6);anewTick()}
function askAnew(){
  if(!me.in||camp())return;if(S.anew){anewVote(1);return}
  if(now()<S.anewOff){toast('잠시 뒤에 다시 제안할 수 있습니다');return}
  S.anew={id:1+Math.random()*1e6|0,v:1,seed:R.seed,t0:now(),go:0,by:me.name};me.acted=1;anewTick()}
const goAnew=ep=>enterRoom([ep,0,0,'camp',headN(),3,0,0,'',0],true);
function anewTick(){
  const q=S.anew;if(!me.in||camp()||NET.kind==='test'){if(q)S.anew=null;$('anew').hidden=true;return}
  if(q&&q.seed!==R.seed)S.anew=null;
  const P=anewCrew(),n=P.length+1,ids=[S.anew?.v===1?S.anew.id:0,...P.map(o=>o.anV?.[1]===1?o.anV[0]:0)].filter(i=>i&&!anewShut.has(i));
  if(n<2||R.clear&&R.d>=lastOf()){anewShutNow(1);return anewShow()} // 혼자 남았거나, 이미 끝까지 깼어요
  if(!ids.length){if(S.anew)anewShutNow(1);return anewShow()}
  const id=Math.min(...ids); // 둘이 함께 제안했으면 하나로 모아요
  if(S.anew?.id!==id){const yes=S.anew?.v===1;S.anew={id,v:yes?1:0,seed:R.seed,t0:now(),go:0,by:P.find(o=>o.anV?.[0]===id)?.name||me.name};me.acted=1;if(!yes)chime(2,.7)}
  const a=S.anew,V=[a.v,...P.map(o=>o.anV?.[0]===id?o.anV[1]:0)],yes=V.filter(v=>v===1).length,no=V.filter(v=>v===2).length,need=halfUp(n);a.yes=yes;a.need=need;a.n=n;
  if(yes>=need){a.go||=now();if(now()-a.go>=ANEW.go&&leads())goAnew(R.ep+1)}
  else{a.go=0;if(n-no<need||now()-a.t0>ANEW.wait)anewShutNow(1)}
  anewShow()}
function anewShow(){
  const e=$('anew'),q=S.anew;if(!q){e.hidden=true;return}const[b,s,yes,no]=e.children,put=(z,t)=>{if(z.textContent!==t)z.textContent=t};
  put(b,q.go?'처음부터 다시 합니다':q.v?'처음부터 다시':`${q.by} · 처음부터 다시 할까요?`);put(s,q.go?'하던 모험은 저장됩니다':`동의 ${q.yes}/${q.need} · ${Math.max(0,Math.ceil(ANEW.wait-(now()-q.t0)))}초`);yes.hidden=no.hidden=!!(q.go||q.v);e.hidden=false}
setInterval(anewTick,250);
$('anewY').onclick=()=>anewVote(1);$('anewN').onclick=()=>anewVote(2);
/* 메뉴의 버튼. 혼자면 묻지 않고 한 번 더 누르는 것으로 확인해요 */
function anewMenu(){const b=$('anewB');b.hidden=camp()||R.clear&&R.d>=lastOf();b.dataset.sure='';b.textContent=anewCrew().length?'다 함께 처음부터':'처음부터 다시'}
$('anewB').onclick=()=>{const b=$('anewB');if(anewCrew().length){menu(false);askAnew();return}if(!b.dataset.sure){b.dataset.sure=1;b.textContent='저장 후 처음부터 · 한 번 더 누르기';return}menu(false);if(!camp())goAnew(R.ep+1)};

/* ----- 떠날 때와 돌아온 뒤 ----- */
/* 하던 판을 저장해요. 막 온 손님은 옛 판에 남기지 않아요. 나중에 그 판을 열 때 손님을 기다리지 않게 */
function leaveRun(){
  if(!me.in||camp())return;const guest=z=>z.tally.late&&z.tally.rooms<ANEW.guest,L=[...S.crew.values()].filter(z=>z.pid!==me.pid);S.left={seed:R.seed,at:now(),guest:0};
  if(L.some(z=>!guest(z))&&guest({tally})){S.left.guest=1;dropRun();return}
  for(const z of L)if(guest(z))S.crew.delete(z.pid);stash()}
function afresh(){
  clearBless();tally={...run0};Object.assign(S,{cp:null,rk:null,ask:null,anew:null,anewLast:null,anewOff:0,crew:new Map});$('end').hidden=true;
  if(me.in){const g=S.left?.guest;soon(1,()=>toast(g?'나무 앞에 모두 모이면 처음부터 함께 출발합니다':'하던 모험을 저장했습니다. 나무 앞에 모두 모이면 새로 출발합니다'))}}
/* 연결이 끊겨 옛 판에 남아 있던 친구의 소식은 따르지 않고 우리 쪽으로 데려와요. 나무에서 20초가 지났으면, 일부러 옛 판을 이어 연 것으로 보고 함께 가요 */
function leftBehind(v){
  const L=S.left;if(!L||v[1]!==L.seed||v[3]==='camp'||R.seed===L.seed)return false;if(camp()&&now()-L.at>20){S.left=null;return false}
  const T=performance.now();if(v[0]>=R.ep&&me.in&&![...S.others.values()].some(o=>o.r&&T-o.at<3000&&o.ep===R.ep&&o.u<uid)){if(camp())goAnew(v[0]+1);else enterRoom([v[0]+1,...tellRoom().slice(1)],true)}
  return true}
