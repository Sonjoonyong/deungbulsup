/* ===== 끝없는 무리(horde): 약한 적이 사방에서 쉬지 않고 몰려오는 방 =====
   지역 둘부터, 지역마다 한 번쯤 두 문 가운데 하나로 나와요. 자신 있을 때 고르는 방이라 다른 문은 늘 다른 방이에요.
   정예도 보스도 없고, 정해진 시간을 버티면 끝나요. 많이 잡을수록 보상이 세 단계로 커져요.
   멀티: 길잡이가 적을 부르고 잡은 수를 셈해요. 남은 시간은 R.left, 물결 번호는 R.wave로 원래의 길을 타고, 잡은 수(R.hk)만 wayNews로 알려요. 길잡이가 바뀌면 들은 값에서 이어 가요.
   적이 많은 느낌은 한꺼번에 서 있는 수(cap)가 아니라 쓰러진 자리가 바로 다시 차는 것에서 나와요. cap을 올리면 휴대폰이 뜨거워지고, 40마리를 넘기면 친구들에게 안 보여요(net-mobs.js) */
const HORDE={
  s:100,surge:[74,48,22],swell:9,hush:2.6, // 모두 몇 초, 물결이 몰려오는 때(남은 초), 물결의 길이, 마지막 물결 앞의 고요
  cap:[9,11,13,15,17,19],                  // 한꺼번에 서 있는 적 [한 명~여섯 명]
  rate:[1.2,1.7,2.2,2.7,3.2,3.7],hot:1.6,rush:2.6,pack:[4,6], // 1초에 나오는 적 [한 명~여섯 명], 물결 때의 배수, 자리가 비었을 때의 배수, 한 무리의 수
  need:[[80,130,165],[140,215,275],[200,300,355],[260,385,460],[320,470,580],[370,560,680]], // 단계마다 모두 함께 잡아야 하는 수 [한 명~여섯 명]
  hp:[.5,.7],pow:[1.3,2.2],sp:1.35,size:.86,busy:3,    // 보통 적에 견준 체력(사람 수로는 안 늘어요)과 아픈 정도 [처음, 마지막 방], 걸음, 몸집. 한꺼번에 공격하는 수는 busy+사람 수까지예요
  cd:.35,ult:.25,                          // 이 방에서만 스킬이 더 빨리 돌아오는 몫, 궁극기 게이지가 1초에 더 차는 양의 배수
  proc:3,refill:1.6,                       // 쓰러질 때 덤으로 터지는 효과(터지는 꽃가루, 쿨타임 초기화 등)를 이어서 쓸 수 있는 수와 1초에 되차는 수
  bonus:[0,15,15,40],chain:2.4};
/* 지역마다 나오는 적. 걷거나 뛰어서 달라붙는 것만 골랐어요. 멀리서 쏘는 것과 방패를 든 것은 빼요 */
const SWARM=[null,[['moss',1]],[['bat',4],['moss',3],['shroom',2]],[['wolf',4],['bat',3]],[['eel',4],['frog',3],['wisp',1]],[['hedge',4],['thorn',2.5],['bat',1.5]],[['shard',4],['mole',2.5],['bat',2]],[['snowolf',4],['hare',3.5],['wolf',1]],[['star',3],['shadow',3],['bat',1.5]]];
const swarm=()=>R.k==='horde',hordeN=()=>clamp(R.n,1,6)-1,hordeNeed=()=>HORDE.need[hordeN()],hordeTier=()=>hordeNeed().filter(v=>(R.hk|0)>=v).length;
/* 이 지역에서 무리의 문이 나오는 방(지역의 몇 번째). 없으면 0. 체크포인트가 켜지는 방에는 안 나와서, 전멸하면 다시 고를 수 있어요 */
const hordeAt=(seed,p)=>{if(p<2)return 0;const r=rngOf(seed*11+p*977);return r()<.88?[2,3,6,7][r()*4|0]:0};
const hordeDoor=(seed,L,d)=>{if(hordeAt(seed,partOf(d))!==stepOf(d))return L;const i=stepOf(d)<6?(seed>>partOf(d))&1:0;return L.map((q,j)=>j===i?{...q,k:'horde'}:q)}; // 쉼터와 내기판은 둘째 문이라 첫째 문만 바꿔요
/* 약한 적으로: 모두의 화면에서 같은 셈 */
function weaken(q){const m=MOBS[q.k];q.max=Math.max(8,Math.round(q.max*lerp(...HORDE.hp,deepOf())/(1+.58*heft())));q.pow*=lerp(...HORDE.pow,deepOf());q.s*=HORDE.size;q.fling=[.8+(q.id*37%10)/10,(q.id*53%10)/10]}
/* 덤 효과의 몫. 이 방이 아니면 늘 돼요 */
const procs={n:0,t:0};
function procOk(){if(!swarm())return true;const t=now();procs.n=Math.min(HORDE.proc,procs.n+Math.max(0,t-procs.t)*HORDE.refill);procs.t=t;if(procs.n<1)return false;procs.n--;return true}
/* 한꺼번에 덤비는 수를 묶어요. 뛰어서 다가오는 것은 걸음이라 빼고 셈해요 */
const STEPS=new Set(['hop','bound']),swarmBusy=q=>swarm()&&!STEPS.has(MOBS[q.k].acts[0])&&alive().filter(z=>z.act&&!STEPS.has(z.act.k)).length>=HORDE.busy+R.n;

/* ----- 길잡이의 셈 ----- */
const surging=()=>HORDE.surge.some(s=>R.left<=s&&R.left>s-HORDE.swell)||R.left<=HORDE.surge.at(-1);
function hordeGoal(dt,t){
  if(!R.hOn){R.hOn=1;if(!(R.left>0)&&!R.wave)R.left=HORDE.s;R.next=t+1.6}
  if(t-R.at<1.6)return;R.left=Math.max(0,R.left-dt);if(R.left<=0)return win(t);
  const last=HORDE.surge.at(-1),w=HORDE.surge.filter(s=>R.left<=s).length;if(w>R.wave){R.wave=w;me.acted=1}
  if(R.left<last+HORDE.hush&&R.left>last)return; // 마지막 물결 앞에서 잠깐 숨을 죽여요
  const hot=surging(),u=1-R.left/HORDE.s,cap=Math.round(HORDE.cap[hordeN()]*(hot?1:lerp(.7,.9,u))),n=alive().length;if(t<R.next||n>cap-3)return; // 자리가 셋은 나야 한 무리가 와요
  const F=fighters().filter(e=>!e.down&&(e===me||e===bot||e.ep===R.ep));if(!F.length)return;
  const e=F[Math.random()*F.length|0],s=Math.random()<.5?-1:1,L=SWARM[zoneOf(R.d)],k=dice(Math.random,L),m=Math.min(cap-n,HORDE.pack[0]+(Math.random()*(HORDE.pack[1]-HORDE.pack[0]+1)|0)),x0=[s,-s].map(s=>e.x+s*(330+Math.random()*150)).find(x=>x>110&&x<W-110)??e.x-s*330; // 같은 무리가 한쪽에서 함께 와요
  R.next=t+m/(HORDE.rate[hordeN()]*(hot?HORDE.hot:lerp(.8,1.1,u))*lerp(HORDE.rush,1,clamp(n/cap*1.6,0,1))); // 빨리 비울수록 빨리 차서, 잘 싸우는 만큼 더 잡아요
  for(let i=0;i<m;i++){const q=spawn(Math.random()<.75?k:dice(Math.random,L),x0+(x0<e.x?-1:1)*(i*34+Math.random()*30));q.awake=true;q.next=t+.15+Math.random()*.7;if(!MOBS[q.k].fly){q.vy=-240-Math.random()*220;q.g=false}}}

/* ----- 모두의 화면에서 ----- */
const horde={ep:-1,wave:0,tier:0,n:0,t:-9,best:0,shown:0,punch:-9,rush:[],swept:0};
function hordeFresh(){Object.assign(horde,{ep:R.ep,wave:0,tier:0,n:0,t:-9,best:0,shown:0,punch:-9,rush:[],swept:0});procs.n=HORDE.proc}
const hordeNews=()=>swarm()?[R.hk|0]:undefined,hearHorde=z=>{if(Array.isArray(z)&&Number.isFinite(z[0]))R.hk=Math.max(R.hk|0,num(z[0],0,9999)|0)};
/* 하나 쓰러질 때마다(fall이 불러요). 함께 잡은 수는 길잡이가, 연속 처치는 내가 때린 것만 저마다 셈해요 */
function hordeKill(q){if(!swarm()||R.clear)return;const t=now();if(leads()){R.hk=(R.hk|0)+1}
  if(q.mine>0){horde.n=t-horde.t<HORDE.chain?horde.n+1:1;horde.t=t;horde.best=Math.max(horde.best,horde.n);const i=[10,25,50,75,100,150].indexOf(horde.n);if(i>=0){chime(Math.min(5,i+1),1);ring(me.x,me.y-36,110+i*22,'#ffe2a0',.5,5)}}
  /* 한꺼번에 여럿이 날아가면 크게 */
  const L=horde.rush=horde.rush.filter(z=>t-z[0]<.22);L.push([t,q.x,q.y-q.h/2,q.mine>0]);
  if(L.length>=5&&t-(horde.big||0)>.9&&L.some(z=>z[3])){horde.big=t;const x=L.reduce((a,z)=>a+z[1],0)/L.length,y=L.reduce((a,z)=>a+z[2],0)/L.length;fx.push({k:'sweepout',x,y,d:.55,t0:t});if(Math.abs(x-me.x)<620){quake=Math.max(quake,.16);sound('big',{x})}}}
function hordeTick(dt){
  if(!swarm())return;const t=now();if(horde.ep!==R.ep){hordeFresh();horde.wave=R.wave;horde.tier=hordeTier()} // 늦게 온 사람에게는 지난 물결을 알리지 않아요
  if(!R.clear){
    for(const e of mineL())if(!e.down){for(const i of[1,2])if(e.cd[i]>t)e.cd[i]-=dt*HORDE.cd;charge(e,ULT.sec*HORDE.ult*dt)}
    if(R.wave>horde.wave){horde.wave=R.wave;const end=R.wave>=HORDE.surge.length;sound('wave');toast(end?'마지막 물결입니다! 끝까지 버티세요':'더 큰 물결이 몰려옵니다');quake=Math.max(quake,end?.3:.18)}
    const k=hordeTier();if(k>horde.tier){horde.tier=k;sound('trophy',{v:.8});toast(`보상 ${k}단계 달성!`);ring(me.x,me.y-36,190,'#ffd569',.8,7)}
  }else if(!horde.swept){horde.swept=1;for(const q of mobs)if(!q.dead||q.dead>=R.clearAt-.05){q.dead=t;q.gone=true;q.act=null;q.jolt=[t,q.x<me.x?-1:1,1]}}
  if(horde.shown!==(R.hk|0)){horde.shown=R.hk|0;horde.punch=t}
  /* 오래전에 쓰러진 적은 치워서 목록이 끝없이 길어지지 않게 해요. 번호가 가장 큰 것은 남겨서 같은 번호를 다시 쓰지 않아요 */
  if(mobs.length>70){const top=mobs.reduce((a,q)=>Math.max(a,q.id),0);for(let i=mobs.length;i--;)if(mobs[i].dead&&t-mobs[i].dead>12&&mobs[i].id!==top)mobs.splice(i,1)}}
/* 방을 깬 뒤(cleared가 불러요): 축복 수를 돌려주고 나머지는 바로 줘요 */
function hordePay(){if(!swarm())return 0;const k=hordeTier(),light=HORDE.bonus.slice(0,k+1).reduce((a,b)=>a+b,0);tally.bonus+=light;if(k>2)for(const e of mineL()){e.ult=100;heal(e,maxHp(e))}
  title(`${R.hk|0}마리 처치`,k?`보상 ${k}단계 · ${[k>1?'축복 1개 추가':'',`빛조각 +${light}`,k>2?'체력과 궁극기 가득':''].filter(Boolean).join(' · ')}`:'끝까지 버텨 냈습니다',3400);return k>1?1:0}
const hordeText=h=>`${h} · ${slimNow()?'':'끝없는 무리 '}${Math.ceil(R.left||HORDE.s)}초`;
