/* ===== 새 방 둘: 길 잃은 불씨(walk), 적의 둥지(nest) ===== */
const lampX=()=>R.k==='walk'?R.wx:W/2,lampRoom=()=>!R.turn&&(R.k==='guard'||R.k==='walk');

/* ----- 길 잃은 불씨: 곁에 있으면 길 끝까지 걸어가요. 길잡이가 움직이고 S.en으로 알려요 ----- */
const WALK={x0:330,near:215,sp:62},walkEnd=()=>W-580,byEmber=e=>!e.down&&Math.abs(e.x-R.wx)<WALK.near&&e.y>ground(R.wx)-260;
const walkP=()=>clamp((R.wx-WALK.x0)/(walkEnd()-WALK.x0),0,1);
function walkGoal(dt,t){
  const near=fighters().filter(byEmber).length,big=more(),A=alive(),close=A.filter(q=>Math.abs(q.x-R.wx)<105&&!(q.stun>t));
  R.go=near>0;if(near)R.wx=Math.min(walkEnd(),R.wx+dt*(WALK.sp+14*Math.min(3,near-1))*(close.length?.3:1)); // 적이 곁에 있으면 무서워서 천천히 걸어요
  for(const q of close)R.lamp-=dt*2*q.pow;
  if(!R.next)R.next=t+2.2;
  if(t>R.next&&A.length<5+big*1.8&&walkP()<.93){R.next=t+Math.max(1.9,3.9-rank()*.1-big*.4);const L=POOL[zoneOf(R.d)].filter(q=>q[0]!=='bloom'),f=Math.random()<.72?1:-1;spawn(dice(Math.random,L),clamp(R.wx+f*(400+Math.random()*180),130,W-130))}
  if(R.lamp<=0){R.lamp=0;win(t,2)}else if(R.wx>=walkEnd()-1){R.go=false;actDone(t)}}

/* 닿은 뒤: 불씨가 길 끝의 꺼진 등불로 뛰어들어 등불이 켜져요(1.5초). 다음 막 동안에도 켜져 있고 곁에 서면 조금씩 나아요.
   새 소식 없이 막 번호로만 정해서 모두에게 같아요. 늦게 들어온 사람에게는 처음부터 켜져 있어요 */
const EMBER={d:1.5,in:.66},emberIn=()=>R.k==='walk'&&(R.turn>0||R.clear===1);
let emberAt={ep:-1,t:0,x:0,lit:0};
const emberP=()=>emberIn()&&emberAt.ep===R.ep?clamp((now()-emberAt.t)/EMBER.d,0,1):0,emberLit=()=>emberP()>=EMBER.in;
function emberTick(){const a=emberAt,t=now();if(!emberIn()){a.ep=-1;return}if(a.ep!==R.ep){const late=t-R.at<4;Object.assign(a,{ep:R.ep,t:late?t-9:t,x:late?walkEnd():R.wx,lit:late?1:0})}
  if(!a.lit&&emberLit()){a.lit=1;const x=walkEnd(),y=ground(x)-144;ring(x,y,210,'#ffc270',.8,8);ring(x,y,110,'#fff2c4',.5,5);burst(x,y,'#ffd98a',26);sound('lit',{x})}}
/* 다 켠 등불을 다음 막에서도 보여 줄 때: 앞 막에서 채운 가운데 등불 */
const carryLit=()=>R.turn>1&&R.tk!=='carry'&&turnsOf().slice(0,R.turn-1).includes('carry');

/* ----- 적의 둥지: 부수기 전에는 적이 계속 나와요. 나눠서 부수면 빨라요 ----- */
const nests=()=>alive().filter(q=>q.k==='nest'),nestSpots=()=>(R.n>=4?[.24,.42,.6,.78]:[.3,.53,.76]).map(k=>Math.round(W*k));
function fillNests(){let id=1;const r=rngOf(R.seed+R.d*71),L=POOL[zoneOf(R.d)];for(const x of nestSpots()){addMob(id++,'nest',x);for(const s of[-1,1])addMob(id++,dice(r,L),x+s*(95+r()*50))}R.nests=nestSpots().length}
function nestThink(q,t){ // 길잡이만. 남은 둥지가 적을수록 서두르고, 낳을 때마다 제 힘이 8%씩 빠져요
  q.vx=0;if(!q.awake){if(fighters().some(e=>!e.down&&Math.abs(e.x-q.x)<620)||mobHp(q)<q.max){q.awake=true;q.next=t+1.4}else return}
  if(t<q.next)return;const n=alive().length-nests().length;q.next=t+Math.max(3.4,6.4-rank()*.14-more()*.45)*(nests().length<2?.75:1);
  if(n<5+more()*1.7){const L=POOL[zoneOf(R.d)].filter(z=>z[0]!=='bloom');q.an++;q.mine+=Math.round(q.max*.08);spawn(dice(Math.random,L),q.x+(Math.random()<.5?-1:1)*(50+Math.random()*30)).vy=-420;me.acted=1}}

/* 모두의 화면에서: 불씨가 부드럽게 따라오고, 곁의 아군을 조금씩 낫게 해요 */
function wayTick(dt){if(R.k!=='walk')return;emberTick();if(!leads()&&R.wxT!==undefined)R.wx+=(R.wxT+(R.go?WALK.sp*.08:0)-R.wx)*Math.min(1,dt*6);
  if(!R.clear)for(const e of mineL())if(emberIn()?!e.down&&Math.abs(e.x-walkEnd())<WALK.near&&e.y>ground(walkEnd())-260:byEmber(e))heal(e,1.6*dt,1)}
const wayNews=()=>R.k==='walk'?[Math.round(R.wx),R.go?1:0]:hordeNews();
function hearWay(z){if(R.k==='horde')hearHorde(z);if(R.k!=='walk'||!Array.isArray(z)||!z.every(Number.isFinite))return;R.wxT=num(z[0],0,W);R.go=!!z[1];if(Math.abs(R.wxT-R.wx)>200)R.wx=R.wxT}
const wayGoal=h=>R.k==='walk'?`${h} · ${R.go?`${slimNow()?'불씨 호위':'길 끝 등불까지'} ${Math.round(walkP()*100)}%`:slimNow()?'곁에 서면 이동':'불씨 곁에 서면 이동합니다'}`:`${h} · 남은 둥지 ${nests().length}/${R.nests}`;
/* 화면 밖을 가리키는 화살표 */
const wayMark=seen=>{if(R.clear)return null;if(R.k==='walk')return seen(R.wx)?null:{x:R.wx};if(R.k==='nest'){const L=nests();return!L.length||L.some(q=>seen(q.x))?null:L.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a)}return null};
/* 그림은 art-ways.js */
