/* ===== 전멸기: 셋째 지역부터 지역 보스마다 하나 =====
   보스 체력이 정해진 만큼 줄면 큰 공격을 준비해요. 보스마다 약속이 하나씩 있고, 못 지키면 모두 쓰러져요.
   지키면 보스가 오래 무너져요. 처음 한 번은 '예행'이라서 못 지켜도 체력만 크게 줄어요.
   - 셈은 길잡이만 해요. 지켰으면 crumble(무너짐 소식), 못 지켰으면 새 공격 ruin으로 알려요. 그래서 모두의 결과가 같아요
   - 자리는 a.tx와 a.n으로만, 약한지와 처음 인원은 a.ty로 정해요: ty=-(예행이면 1)-2*인원
   - 세는 사람은 서 있고, 소식이 끊기지 않았고, 이 규칙을 아는 버전인 사람뿐이에요. 다섯부터는 한 명까지 늦어도 돼요
   여기 적힌 때(초)와 자리를 바꾸면 docs/DESIGN.md의 표도 고쳐요. */
const WIPE={
  angler:{act:'maw',n:'심연의 입',say:()=>'끝까지 켜진 초롱 아래로 모두 모이세요',of:'모인 사람'},
  knight:{act:'verdict',n:'성문 처형',say:()=>'모두 힘을 모아 기사를 무력화하세요',of:'무력화'},
  spider:{act:'thousand',n:'천 갈래 빛',say:a=>capW(a)<2?'수정 기둥 뒤로 한 사람씩 나눠 숨으세요':'수정 기둥 뒤로 숨으세요. 기둥 하나에 둘까지입니다',of:'숨은 사람'},
  bear:{act:'snowfall',n:'쌍눈사태',say:a=>crew().length<2?'눈사태가 오는 쪽을 막아서세요':'왼쪽과 오른쪽으로 반씩 나눠 막으세요',of:'막는 사람'},
  moth:{act:'starfall',n:'별자리 낙하',say:()=>'빈 별자리에 한 사람씩 서세요',of:'채운 별자리'},
  stag:{act:'heartfire',n:'꺼지지 않는 불',say:()=>'시간 안에 심장 불씨를 모두 부수세요',of:'부순 불씨'},
  owl:{act:'census',n:'등불 세기',say:()=>'서로 멀리 떨어져 서세요',of:'떨어진 사람'}};
/* at=시작하는 체력(첫 번째가 예행), last=마지막 지역의 것. half=예행 실패나 혼자 늦었을 때 줄어드는 체력, down=지켰을 때 무너지는 초 */
const WIPES={at:[.85,.5],last:[.84,.42,.15],from:3,rest:6,half:.45,down:[5.6,3.2],early:.35,grace:.4};
const WACT={maw:8.5,verdict:9,thousand:8,snowfall:8,starfall:8,heartfire:12,census:7.5};
let panelW=null; // 화면 위 알림에 잠깐 남기는 결과
const wiping=q=>!!q&&!q.dead&&!!WACT[q.act?.k],wipeBoss=()=>R.k==='boss'&&!R.clear?mobs.find(wiping):undefined;
const weakW=a=>(-a.ty)&1,bornW=a=>clamp((-a.ty)>>1,1,8);
/* 이 규칙을 모르는 옛 버전의 친구는 세지 않아요. 시험판끼리는 모두 아는 것으로 봐요 */
const knowsW=o=>o===me||o===bot||o.pv>=Math.min(1,MYPATCH);
const crew=()=>fighters().filter(e=>!e.down&&knowsW(e)&&(e===me||e===bot||performance.now()-e.at<1500));
const slackW=n=>(n>=5?1:0)+(aidK()>.2?1:0),needW=n=>Math.max(Math.min(n,2),n-slackW(n));

/* ----- 자리 ----- */
const MAW={X:[.2,.5,.8],out:[1.1,2.1],r:135},mawAt=a=>Math.round(W*MAW.X[a.tx%3]),mawOut=(a,i)=>{const g=a.tx%3;if(i===g)return 99;const L=[0,1,2].filter(j=>j!==g);return MAW.out[(L.indexOf(i)+a.n)%2]};
const PRISM={X:[[.26,.74],[.17,.37,.79]],r:88,off:92},pillarsW=a=>{const L=PRISM.X[bornW(a)>4?1:0];return L.map(v=>Math.round(W*(a.tx%2?1-v:v))).sort((x,y)=>x-y)},shadeW=x=>x+Math.sign(x-W/2)*PRISM.off,capW=a=>bornW(a)<3?1:2;
const SNOW={X:[.2,.8],r:135},snowAt=(a,n=crew().length)=>n<2?[Math.round(W*SNOW.X[a.tx%2])]:SNOW.X.map(v=>Math.round(W*v));
const PAD={r:64},padsW=a=>{const n=bornW(a),gap=Math.min(300,1560/n);return Array.from({length:n},(_,i)=>Math.round(W/2+(i-(n-1)/2)*gap))};
const HEART={n:n=>n<3?2:n<5?3:4,X:[-520,520,-250,250,0]},heartsW=a=>{const n=HEART.n(bornW(a));return n===2?[-300,300]:n===3?[-420,0,420]:[-520,-190,190,520]};
const CENSUS={gap:[0,0,420,340,290,240,210]},gapW=a=>CENSUS.gap[Math.min(6,Math.max(crew().length,1))]||0;
const hearts=()=>alive().filter(z=>z.k==='heart');

/* 지금 얼마나 지켜졌는지: have/need와, 한 사람 한 사람이 제자리에 있는지 */
function stateW(q,a){
  const F=crew(),n=F.length,need=needW(n),k=a.k,near=(x,r)=>F.filter(e=>Math.abs(e.x-x)<r).sort((u,v)=>Math.abs(u.x-x)-Math.abs(v.x-x)),sum=L=>{const s=new Set(L.flat());return{have:s.size,need,ok:e=>s.has(e)}};
  if(k==='maw')return sum([near(mawAt(a),MAW.r)]);
  if(k==='thousand')return sum(pillarsW(a).map(x=>near(shadeW(x),PRISM.r).slice(0,capW(a))));
  if(k==='snowfall')return sum(snowAt(a,n).map(x=>near(x,SNOW.r).slice(0,Math.ceil(n/2)||1)));
  if(k==='starfall'){const s=new Set();for(const x of padsW(a)){const e=near(x,PAD.r)[0];if(e)s.add(e)}return{have:s.size,need,ok:e=>s.has(e)}}
  if(k==='census'){const g0=gapW(a);return sum([F.filter(e=>F.every(o=>o===e||Math.hypot(o.x-e.x,o.y-e.y)>g0*.9))])}
  if(k==='heartfire'){const N=heartsW(a).length;return{have:a.sown?N-Math.min(N,hearts().length):0,need:Math.max(1,Math.min(N,HEART.n(n))-(aidK()>.2?1:0)),ok:()=>true}}
  return{have:Math.min(100,Math.floor((q.wg||0)*100)),need:100,ok:()=>true}}
/* 화면에 보일 셈: 길잡이의 소식이 있으면 그것을, 없으면 내 화면의 것을 */
const shownW=(q,a)=>{const s=stateW(q,a);if(!leads()&&now()-(q.wAt||-9)<1){s.have=q.wh;s.need=q.wd}return s};

/* ----- 공격으로서의 전멸기 ----- */
const calmW=(q,p)=>{q.vx=p<1.4?clamp((W/2-q.x)*3,-560,560):(W/2-q.x)*2;if(MOBS[q.k].fly)q.vy=0};
for(const k in WACT)ACT[k]={w:WACT[k],d:WACT[k]+3.6,prep(q,a,p){calmW(q,p);judgeW(q,a,p)},run(q,a,p){q.vx=0;judgeW(q,a,p)}};
/* 길잡이의 판정. 때의 early초 앞부터 grace초 뒤까지 한 번이라도 다 지켜지면 성공이에요(마지막에 구르는 버릇과, 조금 늦게 오는 친구들의 자리). 무력화와 불씨는 다 되는 순간 끝나요 */
function judgeW(q,a,p){
  if(a.k==='heartfire'&&!a.sown&&p>.5){a.sown=1;if(leads())for(const x of heartsW(a)){const z=spawn('heart',W/2+x);z.awake=true}}
  if(a.done||p<.9)return;const T=WACT[a.k],soonOk=/verdict|heartfire/.test(a.k),lead=leads();if(lead)takeW(q);if(!lead&&p<T-WIPES.early)return;const s=stateW(q,a),full=s.have>=s.need&&crew().length>0;
  if(p>T-WIPES.early){a.safe??=new Set();for(const e of mineL())if(s.ok(e))a.safe.add(e);if(full)a.held=1}
  if(!lead)return;if(full&&soonOk&&p>1.5||a.held&&p>=T){a.done=1;crumble(q,WIPES.down[weakW(a)]);q.next=q.stun+.8;me.acted=1}
  else if(p>T+WIPES.grace){a.done=1;q.an++;me.acted=1;q.next=now()+ACT.ruin.d+1.2;mobDo(q,'ruin',Math.round(clamp(q.x,0,W)),a.ty,q.an)}}
/* 준비하는 도중 길잡이가 바뀌면, 새 길잡이는 마지막으로 들은 게이지와 그 뒤에 깎인 만큼에서 이어 가요 */
const takeW=q=>{if(q.wAt>0){if(q.act.k==='verdict')q.wg=Math.max(q.wg||0,q.wh/100+Math.max(0,q.wHp-mobHp(q))/q.max/fillW(q));q.wAt=0}};
/* 못 지켰을 때: 모두의 화면에서 저마다 제 몸에. 예행이면 체력만, 진짜면 어떤 힘으로도 못 버텨요 */
ACT.ruin={w:.9,d:2.2,prep(q){q.vx=0},go(q,a){
    fx.push({k:'nova',x:q.x,y:ground(q.x),d:.9,t0:now()});quake=Math.max(quake,1);sfx('boom',1.2);
    for(const e of mineL())if(!e.down)weakW(a)?scarW(e):fellW(e);
    if(!weakW(a))for(const z of hearts())z.mine+=mobHp(z)+1},run(q){q.vx=0}};
const scarW=e=>{const n=Math.round(Math.min(e.hp-1,maxHp(e)*WIPES.half));if(n<1)return;e.hp-=n;e.hurtT=now();pop(e.x,e.y-158,'-'+n,'#ff9477',1);burst(e.x,e.y-36,'#ff9477',10);if(e===me){tally.hitHere=1;me.acted=1;sfx('hurt')}};
function fellW(e){e.hp=0;e.sh=0;e.inv=0;e.spare=false;e.an=null;e.dash=e.slam=e.armor=e.cheer=e.mark=e.bloom=e.chorus=e.hide=e.ripo=0;e.rage=false;fellHere(e);e.fellN++;e.down=Math.max(8,downTime());if(e===me){tally.downs++;tally.hitHere=1;me.acted=1;sfx('down')}if(lostW.ep!==R.ep)lostW={ep:R.ep,t:now(),bird:me.bird}}
/* 다 같이 쓰러진 순간: 스스로 일어나는 힘(유물, 불새, 큰 등불)은 3초 동안 쉬어요. 다음 방에서 돌려받아요 */
let lostW={ep:-1,t:0,bird:0};const lostNow=()=>lostW.ep===R.ep&&now()-lostW.t<3;
function tickW(){if(lostNow()){me.bird=partOf(R.d);for(const e of mineL())if(e.down){e.spare=false;e.down=Math.max(e.down,2)}}else if(lostW.ep>=0&&lostW.ep!==R.ep){me.bird=lostW.bird;lostW.ep=-1}}
{const f=mobTick;mobTick=dt=>{tickW();f(dt);paceW(dt)}}
ACTS.push(...Object.keys(WACT),'ruin');

/* 심장 불씨: 불사슴의 전멸기 동안만 있어요 */
MOBS.heart={n:'심장 불씨',hp:54,w:28,h:64,sp:0,fly:18,acts:[],far:0,see:0,gap:[9,9]};KIND.push('heart');
PROP2.heart={own(z,t){z.vx=0;if(!mobs.some(q=>q.act?.k==='heartfire'&&!q.dead)&&t-z.at>1){z.mine+=mobHp(z)+1;me.acted=1}}};BODY.heart='rock';

/* ----- 언제 시작하는지 ----- */
const stepsW=q=>finale(q)?WIPES.last:WIPES.at,firstW=q=>q===alive().find(z=>WIPE[z.k]);
const dueW=q=>!!WIPE[q.k]&&R.k==='boss'&&!R.clear&&partOf(R.d)>=WIPES.from&&stepsW(q).filter(p=>mobHp(q)<q.max*p).length>(q.wn|0)&&firstW(q)&&(leads()||(o=>!!o&&knowsW(o))(S.others.get(leader())));
/* 약속을 건너뛰고 때려눕히지 못하게, 곧 시작하거나 준비하는 동안에는 조금만 다쳐요. 기사만은 때려서 끊는 것이라 그대로 */
const wipeWard=q=>!(q.stun>now())&&(wiping(q)?q.act.k!=='verdict':q.act?.k==='ruin'||now()>(q.wEnd||0)&&dueW(q));
{const f=think;think=(q,t,dt)=>{
  const b=wipeBoss();if(b&&b!==q&&MOBS[q.k].boss){q.vx*=.9;q.next=Math.max(q.next,t+1.5);return}
  if(WIPE[q.k]&&t>(q.wEnd||0)&&t>q.next-.5&&q.awake&&!q.sig&&!q.act&&!veiled(q)&&dueW(q)&&crew().length){
    q.chain=null;q.an++;me.acted=1;const k=WIPE[q.k].act;q.next=t+ACT[k].d+1;
    mobDo(q,k,Math.random()*900|0,-((q.wn|0)?0:1)-2*crew().length,q.an);return}
  f(q,t,dt)}}
{const f=mobDo;mobDo=(q,k,...a)=>{f(q,k,...a);
  if(WACT[k]){q.wn=(q.wn|0)+1;q.wg=q.wh=q.wAt=q.wNeed=0;q.sig='';panelW=null;if(me.in){sound('altar',{v:.9});quake=Math.max(quake,.35)}}
  if(k==='ruin'){q.wEnd=now()+WIPES.rest;panelW={no:1,weak:weakW(q.act),t:now(),n:WIPE[q.k]?.n}}}}
{const f=crumble;crumble=(q,s,...r)=>{const a=wiping(q)?q.act:null,z=a&&stateW(q,a);f(q,s,...r);if(!a)return;
  q.wEnd=q.stun+WIPES.rest;panelW={ok:1,weak:weakW(a),t:now(),n:WIPE[q.k].n};for(const h of hearts())if(leads())h.mine+=mobHp(h)+1;
  for(const e of mineL())if(!e.down&&!z.ok(e)&&!a.safe?.has(e)){scarW(e);pop(e.x,e.y-186,'자리를 벗어남','#ffb09a',1)}
  if(me.in)[0,2,4,7].forEach((n,i)=>soon(.1+i*.08,()=>chime(n,.9)))}}

/* ----- 무력화 게이지(기사): 요즘 우리 편이 때리던 만큼을 그 시간 동안 더 힘껏 때려야 차요 ----- */
const VERDICT={hard:[.94,.75],min:.015,max:.17,stun:.03}; // stun: 기절이나 연계 한 번이 채우는 몫
const rateW=q=>((q.wD||0)+.028)/((q.wT||0)+8), // 갓 만나 힘을 몰아 쓴 몇 초가 그대로 기준이 되지 않게, 보통의 여덟 초를 섞어요
  fillW=q=>(q.wNeed||=clamp(rateW(q)*WACT.verdict*VERDICT.hard[weakW(q.act)]*(bornW(q.act)<3?.65:bornW(q.act)<5?.85:1)*(1-.5*aidK())*Math.sqrt(Math.min(1,bornW(q.act)/R.n)),VERDICT.min,VERDICT.max))*clamp(crew().length/bornW(q.act),.2,1)**2; // 준비하는 동안 사람이 줄면 필요한 몫도 줄어요
{const f=wedge;wedge=(q,n,big)=>{if(q.act?.k!=='verdict')return f(q,n,big);const aid=big||n>=3;
  if(aid&&now()-(q.sayAt||-9)>.6){q.sayAt=now();gritSay(q,q.x,q.y-q.h-20,'무력화 +','#ffe2a0')}if(leads())q.wg=(q.wg||0)+(aid?VERDICT.stun*n/GRIT.sec:n/GRIT.hp/fillW(q))}}
/* 우리 편이 요즘 1초에 깎는 몫. 길잡이가 바뀌어도 이어지게 모두가 재요 */
function paceW(dt){const t=now();for(const q of mobs){if(q.dead||!q.awake||!WIPE[q.k])continue;const h=mobHp(q),was=q.hpSeen??h;q.hpSeen=h;if(q.stun>t||wiping(q)||sceneWard(q)<1||guarding(q))continue;q.wT=(q.wT||0)+dt;q.wD=(q.wD||0)+clamp((was-h)/q.max,0,.02);if(q.wT>40){q.wT*=.5;q.wD*=.5}}}

/* ----- 소식: 무너짐 소식의 줄 뒤에 [전멸기 번째, 지금, 필요]를 이어요. 옛 버전은 뒤의 것을 안 읽어요 ----- */
const newsW=q=>{if(!q.wn)return[];if(!wiping(q))return[q.wn];const s=stateW(q,q.act);return[q.wn,s.have,s.need]};
{const f=hearGrit;hearGrit=(L,lag)=>{for(const r of L.slice(0,4)){if(!Array.isArray(r)||r.length<5||!r.every(Number.isFinite))continue;const q=mobs.find(z=>z.id===r[0]&&!z.dead);if(!q||!WIPE[q.k])continue;q.wn=Math.max(q.wn|0,num(r[4],0,9)|0);if(r.length>6){q.wh=num(r[5],0,100);q.wd=num(r[6],0,100);q.wAt=now();q.wHp=mobHp(q)}}f(L,lag)}}

/* ----- 어디로 갈지: 연습 친구와 자동 시험이 함께 써요. 서 있는 차례대로 자리를 나눠서 서로 부딪히지 않아요 ----- */
function wishW(e,react=0){
  const q=wipeBoss();if(!q||e.down)return null;const a=q.act,p=now()-a.t0;if(p<react)return null;const F=crew().sort((u,v)=>u.x-v.x||(u.u<v.u?-1:1)),n=F.length,i=F.indexOf(e);if(i<0)return null;
  const to=go=>({go,jump:0});
  if(a.k==='maw')return p<MAW.out[1]?null:to(mawAt(a)+(i-(n-1)/2)*24);
  if(a.k==='thousand'){const L=pillarsW(a).flatMap(x=>Array.from({length:capW(a)},(_,j)=>shadeW(x)+(j-(capW(a)-1)/2)*50));return to(L[Math.min(L.length-1,i)])}
  if(a.k==='snowfall'){const L=snowAt(a,n),s=L.length<2?0:i<Math.ceil(n/2)?0:1;return to(L[s]+(i%3-1)*34)}
  if(a.k==='starfall')return to(padsW(a)[i]);
  if(a.k==='census'){const g0=(gapW(a)||0)*1.12,h=(rimHalf()||W/2-60)-30,half=g0*(n-1)/2,m=F.reduce((s,o)=>s+o.x,0)/n,c=clamp(m,W/2-Math.max(0,h-half),W/2+Math.max(0,h-half));return to(c+(i-(n-1)/2)*Math.min(g0,2*h/Math.max(1,n-1)))}
  return{go:null,jump:0}}
{const f=lastDodge;lastDodge=(e,react=0)=>{const w=wishW(e,react>9?react:Math.min(react,.6));return w&&w.go!==null?{...w,duck:0,still:0,hold:false}:f(e,react)}}

/* ----- 소리: 시작은 울음과 제단, 끝나기 1.7초 앞에서 모이라는 예고 ----- */
for(const k in WACT){OWNCUE.add(k);TOLL[k]=()=>[[WACT[k],'gather',1.7]];FOE_WARN.gather.push(k)}OWNCUE.add('ruin');FOE_ROAR.push(...Object.keys(WACT));Object.assign(FOE_HIT,{ruin:'nova'});
CUES2.stag=CUES2.owl='gather/1.7';
Object.assign(POSE,{heartfire:'nova',census:'eclipse',ruin:'nova'});
Object.assign(GEST.angler,{maw:'gulp',ruin:'gulp'});Object.assign(GEST.knight,{verdict:'plant',ruin:'thrust'});Object.assign(GEST.spider,{thousand:'burst',ruin:'burst'});Object.assign(GEST.bear,{snowfall:'roar',ruin:'slam'});Object.assign(GEST.moth,{starfall:'stars',ruin:'dusk'});
/* 보스를 알려 주는 숲 사람도 한마디 */
const HINTW={angler:'초롱이 셋 켜졌다가 하나만 남으면, 다 같이 그 아래로 가. 하나라도 빠지면 삼켜져.',knight:'검을 높이 들면 도망치지 마. 다 같이 때려서 무력화해야 해.',spider:'사방에서 빛이 쏟아지면 수정 기둥 뒤로 숨어. 한 기둥에 둘까지야.',bear:'눈사태가 양쪽에서 오면 반씩 나눠 막아서.',moth:'바닥에 별자리가 그려지면 한 별에 한 사람씩 서.',stag:'심장 불씨가 나타나면 다른 건 두고 그것부터 다 부숴.',owl:'등불을 세기 시작하면 서로 멀리 떨어져. 겹치면 하나로 세고 꺼 버려.'};
