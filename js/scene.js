/* ===== 함께 보는 장면 =====
   판 도중의 이야기는 같은 방에 있는 모두가 같은 화면을 같은 때에 봐요. 길잡이가 줄을 넘기고, 과반수가 스킵을 누르면 모두 함께 넘어가요.
   한 명이라도 처음이면 모두 같이 보고, 모두 본 장면이면 안 나와요. 보는 동안 싸움은 멈춰 있어서 아무도 다치지 않아요.
   길잡이가 나가면 다음 길잡이가 보던 줄부터 이어 가요. 3초 넘게 소식이 없는 사람은 셈에서 빼요. 나중에 들어온 사람은 보던 줄부터 같이 봐요.
   cine: seq=바뀔 때마다 커지는 번호, k=장면, i=몇째 줄, past=이 방에서 이미 나온 장면, live=이 방이 깨지는 것을 직접 봤는지 */
let cine={ep:-1,seq:0,k:'',i:0,t0:0,from:0,past:[],live:false,skip:0},endThen=null;
const sceneOn=()=>!!cine.k&&cine.ep===R.ep,SHOWN=()=>[...LONG.flatMap(z=>['in','note','free'].map(k=>k+z)),'end','night','pro']; // 차례가 소식의 자릿수라 새것은 끝에만 더해요
const seenBits=()=>SHOWN().reduce((a,k,i)=>a+(cnt('t_'+k)?2**i:0),0),sawIt=(b,k)=>{const i=SHOWN().indexOf(k);return i<0||Math.floor(b/2**i)%2===1};
const crewHere=()=>{const T=performance.now();return[{skip:cine.skip,sk:seenBits()},...[...S.others.values()].filter(o=>o.r&&!o.away&&T-o.at<3000&&o.ep===R.ep).map(o=>({skip:o.sn?.[0]===R.ep&&o.sn?.[1]===cine.k,sk:o.sk}))]};
const halfUp=n=>Math.floor(n/2)+1; // 과반수: 6명이면 4명, 2명이면 2명
/* 지금 나올 장면. 오늘의 숲은 시간을 재는 짧은 길이라 빼요 */
function dueCine(t){
  if(window.__notale)return'';const P=crewHere(),want=k=>!cine.past.includes(k)&&!!TALES[k]&&P.some(q=>q.sk!==undefined&&!sawIt(q.sk,k)),age=t-R.at;
  if(P.some(q=>q.sk===undefined)&&age<4)return''; // 친구가 무엇을 봤는지 들을 때까지
  if(camp())return endThen&&!cine.past.length&&age>.8?want('end')?'end':R.t0>=TIERS&&want('night')?'night':'':'';
  if(dayOf(R.seed)||R.k==='halt')return'';const z=zoneOf(R.d);
  if(!R.clear){const late=partyN()-(bot?1:0)>P.length&&age<2.5;return stepOf(R.d)===1&&age>.5&&!late?R.d===1&&want('pro')?'pro':want('in'+z)?'in'+z:'':''} // 대기방에서 바로 떠났으면 첫 이야기부터 함께
  if(!cine.live)return'';const k=R.k==='chief'?'note'+z:R.k==='boss'&&R.d<lastOf()?'free'+z:'';return k&&t-R.clearAt>(R.k==='boss'?3.4:1)&&want(k)?k:''}
const sayScene=()=>{cine.seq++;me.acted=1};
function openCine(k){if(cine.past.length>7)cine.past.shift();cine.past.push(k);showCine(k,0);sayScene()}
function showCine(k,i){const t=now();if(cine.k!==k){if(tale)stopTale();cine.k=k;cine.skip=0;cine.from=t;save.n['t_'+k]=1;keep();letGo();tale={k,L:TALES[k],i,t0:t,ep:R.ep,shared:1};$('tale').hidden=false;$('stage').classList.add('telling')}
  cine.i=tale.i=i;cine.t0=tale.t0=t;taleText()}
function closeCine(){
  if(!cine.k)return;const k=cine.k,t=now(),d=t-cine.from;cine.k='';cine.skip=0;if(tale?.shared)stopTale();
  /* 멈춰 있던 만큼 시계를 되돌려요 */
  if(!camp()){if(R.clear)R.clearAt+=d;else{R.at+=d;for(const q of mobs)q.next=Math.max(q.next+d,t+.8);for(const e of mineL())e.inv=t+1.5;title(`${ZONES[zoneOf(R.d)].n} · ${ROOMS[R.k].n}`,ZONES[zoneOf(R.d)].d)}}}
const lineTime=L=>clamp(1.9+String(typeof L.s==='function'?L.s():L.s).length*.085,3.4,6);
/* 매 순간. 장면이 나오는 동안 참을 돌려주고, 그동안 foes.js의 fight는 아무것도 하지 않아요 */
function cineTick(){
  const t=now();if(cine.ep!==R.ep){if(tale?.shared)stopTale();cine={ep:R.ep,seq:0,k:'',i:0,t0:t,from:t,past:[],live:camp()||!R.clear,skip:0}}
  for(const o of S.others.values())if(o.sc&&o.ep===R.ep){if(leader()===o.u)hearCine(o.sc);o.sc=null}
  if(!cine.k&&leads()){const k=dueCine(t);if(k)openCine(k)}
  if(endThen&&!cine.k&&camp()&&(window.__notale||cine.past.length||t-R.at>1.4&&!crewHere().some(q=>q.sk!==undefined&&(!sawIt(q.sk,'end')||R.t0>=TIERS&&!sawIt(q.sk,'night')))||t-R.at>6)){const f=endThen;endThen=null;f()}
  if(!cine.k)return false;if(!tale?.shared){cine.k='';return false}
  const P=crewHere(),n=P.filter(q=>q.skip).length,need=halfUp(P.length),b=$('taleX'),s=P.length<2?'건너뛰기':`스킵 ${n}/${need}`;if(b.textContent!==s)b.textContent=s;b.classList.toggle('did',!!cine.skip&&P.length>1);
  if(leads()){if(n>=need){closeCine();sayScene()}else if(t-cine.t0>lineTime(tale.L[tale.i]))stepCine()}
  return!!cine.k}
function stepCine(){if(cine.i+1>=tale.L.length)closeCine();else showCine(cine.k,cine.i+1);sayScene()}
function hearCine(v){ // 길잡이가 보내요: [방, 번호, 장면, 줄, 지나간 장면들]
  if(!Array.isArray(v)||v[0]!==R.ep||!(v[1]>cine.seq))return;cine.seq=num(v[1],0,1e6);if(Array.isArray(v[4]))cine.past=v[4].filter(k=>Object.hasOwn(TALES,k)).slice(0,8);
  const k=Object.hasOwn(TALES,v[2])?v[2]:'';if(!k)closeCine();else showCine(k,num(v[3],0,TALES[k].length-1)|0)}
/* 스킵: 한 표. 혼자면 바로 넘어가요 */
function skipScene(){if(!sceneOn()||cine.skip)return;cine.skip=1;me.acted=1;chime(2,.5)}
/* 화면을 누르면: 혼자일 때만 다음 줄 */
function tapScene(){if(sceneOn()&&crewHere().length<2&&leads()&&now()-cine.t0>.35)stepCine()}
const sceneNews=()=>cine.ep===R.ep&&cine.seq?[cine.ep,cine.seq,cine.k,cine.i,cine.past]:undefined,skipNews=()=>cine.skip&&sceneOn()?[R.ep,cine.k]:undefined;
