/* ===== 방의 막: 첫 목표를 이루면 상황이 바뀌어요 =====
   싸우는 방은 목표를 이루면 바로 끝나지 않고, 지역마다 다른 다음 막이 이어져요. 어떤 막인지는 판의 숫자로 정해서 모두에게 같아요.
   길잡이가 진행을 셈해서 S.en으로 알려요: [몇 번째 막, 진행 0~1000, 자리 x, 방향, 표시한 것들]
   R.turn=막 번호(0은 첫 목표), R.tk=막 종류, R.tp=진행, R.tx·tf=움직이는 것의 자리와 방향, R.tb=모은 것이나 울린 횟수 */
const TURN={
  ambush:{n:'매복',d:'양쪽에서 적이 몰려옵니다. 등을 맞대고 막아 내세요',c:'#ff9477'},
  chase:{n:'밀려오는 어둠',d:'어둠보다 먼저 반대쪽 끝까지 달리세요',c:'#b48cff'},
  seal:{n:'어둠의 말뚝',d:'지키는 정예를 유인하거나 처치하고 말뚝을 부수세요',c:'#c98bff'},
  carry:{n:'흩어진 불씨',d:'불씨를 주워 가운데 등불에 넣으세요',c:'#ffc270'},
  ring:{n:'떠도는 빛',d:'움직이는 빛 안에 함께 머무르세요',c:'#9fe6ff'},
  twins:{n:'이어진 둘',d:'둘을 9초 안에 함께 처치하세요. 하나만 쓰러지면 되살아납니다',c:'#ffb7c5'},
  bells:{n:'잠든 종',d:'흩어져서 모든 종을 동시에 울리세요',c:'#ffe2a0'}};
/* 지역마다 나오는 막과, 그 지역에서만 쓰는 이름 */
const TURNS_IN=[null,['carry','ambush','bells','seal'],['ambush','ring','twins','carry'],['chase','twins','seal','ring'],['chase','ring','carry','bells'],['seal','twins','ambush','bells'],['bells','ring','seal','carry'],['chase','twins','ring','ambush'],['carry','chase','bells','twins']];
const TURN_AS={'3chase':['번지는 불길','불길보다 먼저 반대쪽 끝까지 달리세요','#ff7a3c'],'4chase':['차오르는 물','물이 차오르기 전에 반대쪽 끝까지 달리세요','#58a8e8'],'7chase':['눈보라 벽','눈보라에 갇히기 전에 반대쪽 끝까지 달리세요','#d8f0ff'],'8carry':['떨어진 별 조각','별 조각을 주워 가운데 등불에 넣으세요','#ffe98a'],'5seal':['가시 심장','지키는 정예를 유인하거나 처치하고 심장을 부수세요','#e06a8a']};
const turnInfo=(k=R.tk)=>{if(k==='mini')return miniOf();const a=TURN_AS[zoneOf(R.d)+k];return a?{n:a[0],d:a[1],c:a[2]}:TURN[k]};
function turnsOf(d=R.d,k=R.k){
  if(d<2||k==='boss'||k==='chief'||k==='horde'||k==='camp'||calmRoom(k))return[];
  const L=[...TURNS_IN[zoneOf(d)]],r=rngOf(R.seed*5+partOf(d)*613);for(let i=L.length;--i>0;){const j=r()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}
  const i=stepOf(d)-1,p=partOf(d),s=stepOf(d),n=dayOf(R.seed)?s>=5?2:1:p<2&&s<4?1:p>4&&s>4?3:2;return withMini(d,Array.from({length:n},(_,j)=>L[(i+[0,2,1][j])%L.length]))} // 다섯 번째 방의 마지막은 미니게임(mini.js)
const TWIN_BACK=9,BELL_ON=5.5,RING_R=170,LOAD_R=52,turnBase=()=>1.75*(1+.1*(rank()-1)); // 어둠과 물의 아픈 정도
const rooted=q=>!!MOBS[q.k].still,movers=()=>alive().filter(q=>!rooted(q)),crowdCap=()=>4+more()*(1.7+deepOf());
/* 방의 목표를 이뤘을 때 여기로 와요. 다음 막이 있으면 열고, 없으면 방을 깨요 */
function actDone(t){if(R.turn>=turnsOf().length)return win(t);R.turn++;setTurn();me.acted=1}
const turnOff=()=>{Object.assign(R,{turn:0,tk:'',tp:0,tx:W/2,tf:1,tb:0,tn:0,tw:0,tl:0,tAt:0,spots:[]});me.load=-1};
function setTurn(){
  const k=turnsOf()[R.turn-1];if(!k)return;turnOff2(k);if(k==='mini'){startMini();return}const q=turnInfo(k),t=now(),big=more(),L=POOL[zoneOf(R.d)];
  if(k==='carry')R.spots=carrySpots();
  if(leads()){const F=fighters().filter(e=>!e.down),mid=F.length?F.reduce((a,e)=>a+e.x,0)/F.length:W/2,gold=L.slice(0,3),one=()=>gold[(R.seed+R.d+R.turn)%gold.length][0];
    if(k==='chase'){R.tf=mid>W/2?-1:1;R.tx=R.tf>0?-200:W+200}
    if(k==='ring'){R.tx=clamp(mid,320,W-320);R.tf=mid>W/2?-1:1}
    if(k==='seal'){const n=R.n>=5?4:R.n>=3?3:2;for(let i=0;i<n;i++){const x=W*(i+.75)/(n+.5);spawnT('stake',x);if(i<n-(R.n<2?1:0))spawnT(gold[(R.seed+R.d+i)%gold.length][0],x+70,1)}}
    if(k==='bells'){const n=clamp(R.n,2,4);for(let i=0;i<n;i++)spawnT('bell',R.n<3?W/2+(i-.5)*620:W*(i+.6)/(n+.2))}
    if(k==='twins')for(const s of[-1,1])spawnT(one(),clamp(mid+s*430,200,W-200),1)}
  title(q.n,q.d,3000);sound('altar',{v:.8});quake=Math.max(quake,.3);ring(me.x,me.y-40,260,q.c,.9,8)}
const turnOff2=k=>{const n=R.turn;turnOff();R.turn=n;R.tk=k;R.tAt=R.tl=now()};
const spawnT=(k,x,el)=>{const q=spawn(k,x,el);q.awake=true;return q};
/* 불씨 자리: 가운데를 비우고 좌우로 번갈아. 셋 중 하나는 뛰어서 닿는 발판 위 */
function carrySpots(){const r=rngOf(R.seed*7+R.d*131+R.turn),n=clamp(4+R.n,5,10),up=plats.filter(p=>p.k==='b'&&ground(p.x)-p.y<=134&&Math.abs(p.x-W/2)>300&&p.x>200&&p.x<W-200),L=[];
  for(let i=0;i<n;i++){const p=i%3===2&&up.length?up.splice(r()*up.length|0,1)[0]:null;if(p){L.push([p.x,p.y-30]);continue}const s=i%2?1:-1,u=(i>>1)+.4+r()*.5,x=W/2+s*(330+(W/2-520)*Math.min(1,u/(n/2)));L.push([x,ground(x)-34])}return L}
const spotsLeft=()=>R.spots.filter((q,i)=>!(R.tb>>i&1)).length,carried=i=>me.load===i||[...S.others.values()].some(o=>o.r&&o.ep===R.ep&&o.load===i&&!o.down);

/* ----- 길잡이의 셈 ----- */
const stream=(t,k=1)=>{if(t<R.tn||movers().length>=crowdCap()*k)return;R.tn=t+Math.max(1.3,3.8-rank()*.11-more()*.45);const L=POOL[zoneOf(R.d)],e=F1();if(e)spawnT(dice(Math.random,L),clamp(e.x+(Math.random()<.5?-1:1)*(420+Math.random()*220),130,W-130),Math.random()<goldChance()*.5?1:0)};
const wave=(n,el)=>{const L=POOL[zoneOf(R.d)];for(let i=0;i<n;i++)spawnT(dice(Math.random,L),i%2?W-140-Math.random()*170:140+Math.random()*170,el&&i===0||Math.random()<goldChance()?1:0)};
function turnGoal(dt,t){
  if(R.tk==='mini'){miniGoal(dt,t);return}
  const k=R.tk,big=more(),n=movers().length,age=t-R.tAt,F=fighters().filter(e=>!e.down);if(age<1.2)return;
  if(k==='ambush'){const N=R.n>2?3:2;if(n){R.tw=0;return}if(R.tb>=N)return actDone(t);if(!R.tw)R.tw=t;if(t-R.tw>(R.tb?1.1:.2)){R.tw=0;R.tb++;R.tp=R.tb/N;wave(Math.round(3+rank()*.3+big*1.5),R.tb===N)}return}
  if(k==='chase'){const end=R.tf>0?W-430:430,left=(end-R.tx)*R.tf;R.tp=clamp(1-left/(W-230),0,1);
    if(left>0){R.tx+=R.tf*dt*(R.n<2?72:84);if(t>R.tn&&n<crowdCap()&&left>300){R.tn=t+Math.max(2.4,4.4-big*.4);const L=POOL[zoneOf(R.d)];for(let i=0;i<1+Math.round(big*.5);i++)spawnT(dice(Math.random,L),clamp(R.tx+R.tf*(640+Math.random()*420),130,W-130))}}
    else if(!n)actDone(t);return}
  if(k==='seal'){if(!alive().some(q=>q.k==='stake'))return n?0:actDone(t);R.tp=1-alive().filter(q=>q.k==='stake').length/(R.n>=5?4:R.n>=3?3:2);stream(t,.6);return}
  if(k==='carry'){R.tp=1-spotsLeft()/(R.spots.length||1);if(!spotsLeft())return actDone(t);stream(t);return}
  if(k==='ring'){const c=F.filter(inRing).length;R.tp=clamp(R.tp+dt*(c?1+.3*(c-1):-.35)/(24+13*big),0,1);R.tx+=R.tf*dt*(34+10*big);if(R.tx>W-300)R.tf=-1;if(R.tx<300)R.tf=1;if(R.tp>=1)return actDone(t);stream(t);return}
  if(k==='twins'){const E=alive().filter(q=>q.el);if(!E.length)return n?0:actDone(t);if(E.length>1){R.tw=0;R.tp=0}else{if(!R.tw)R.tw=t;R.tp=clamp((t-R.tw)/TWIN_BACK,0,1);if(R.tp>=1){R.tw=0;R.tp=0;const z=E[0],q=spawnT(z.k,clamp(z.x+(z.x<W/2?380:-380),200,W-200),1);q.mine=Math.round(q.max*.45);me.acted=1}}stream(t,.55);return}
  if(k==='bells'){const B=alive().filter(q=>q.k==='bell'),N=R.n>2?4:2;if(!R.tw){R.tw=1;wave(Math.round(3+rank()*.2+big))}
    if(B.length&&B.every(bellOn)){R.tb++;R.tp=R.tb/N;R.tl=t;me.acted=1;bellRing();if(R.tb>=N){for(const q of B)q.mine=q.max;return}wave(Math.round(3+rank()*.25+big*1.1),R.tb===N-1)}if(!B.length&&!n)actDone(t)}}
const inRing=e=>!e.down&&Math.abs(e.x-R.tx)<RING_R&&e.y>ground(R.tx)-300,bellSpan=()=>(R.n<2?BELL_ON+2:BELL_ON)+Math.max(0,now()-R.tl-45)*.12,bellOn=q=>q.hit>Math.max(R.tl,now()-bellSpan()); // 오래 못 울리면 울림이 조금씩 길어져서 막히지 않아요
/* 종이 모두 울리면 적이 잠깐 멈춰요. 각자 화면에서 */
function bellRing(){for(const q of alive())if(q.k==='bell'){ring(q.x,q.y-60,240,'#ffe2a0',.8,8)}else if(!rooted(q))stun(q,1.6);[0,2,4,5].forEach((n,i)=>soon(i*.09,()=>chime(n,.9)));quake=Math.max(quake,.25)}

/* ----- 모두의 화면에서 ----- */
const inDark=e=>R.tk==='chase'&&!R.clear&&(e.x-R.tx)*R.tf<0;
/* 어둠비: 지역 둘부터, 막이 이어지는 동안 발밑으로 어둠이 떨어져요. 뭉쳐 있으면 함께 맞아요. 각자 자기 것만 떨어뜨리고, 친구 것도 보여요 */
function gloom(t){if(partOf(R.d)<2||dayOf(R.seed)&&partOf(R.d)<3)return;if(!R.rainAt||R.rainAt>t+30)R.rainAt=t+3+Math.random()*3;if(t<R.rainAt)return;R.rainAt=t+lerp(...CURVE.rain,deepOf())*(R.n>2?1:1.6)*(.8+Math.random()*.4);
  if(!me.down&&!((me.hide||0)>t)){const n=partOf(R.d)>=6?3:partOf(R.d)>=4?2:1;for(let i=0;i<n;i++)coals.push({x:clamp(me.x+me.vx*.35*i,90,W-90),y:ground(me.x),t:t+i*.55,ep:R.ep,n:15*turnBase()*(1+deepOf())})}}
function turnTick(dt){
  if(R.tk==='mini'&&R.turn){miniTick(dt);return}
  if(!R.turn||R.clear)return;gloom(now());const t=now(),k=R.tk;
  if(k==='chase'){if(!leads()&&R.tp<1)R.tx+=R.tf*dt*(R.n<2?72:84);if(t-R.tAt>1.5){const b=(t/.5|0);if(b!==R.beat){R.beat=b;for(const e of mineL())if(!e.down&&inDark(e))hurt(e,3.4*turnBase(),null,1)}}}
  if(k==='ring'&&!leads())R.tx+=R.tf*dt*(34+10*more());
  if(k==='ring')for(const e of mineL())if(inRing(e))heal(e,1.2*dt,1);
  if(k==='carry'){
    if(me.down)me.load=-1;
    else if(me.load>=0){if(Math.abs(me.x-W/2)<86&&me.y>ground(W/2)-150){const i=me.load;me.load=-1;putIn(i);me.acted=1;charge(me,6)}}
    else R.spots.forEach((q,i)=>{if(me.load<0&&!(R.tb>>i&1)&&!carried(i)&&Math.hypot(me.x-q[0],me.y-34-q[1])<LOAD_R){me.load=i;me.acted=1;chime(2,.8);burst(q[0],q[1],'#ffc270',12);pop(me.x,me.y-176,'가운데 등불로!','#ffe2a0',1)}})}}
function putIn(i){if(R.tb>>i&1)return;R.tb|=1<<i;const x=W/2,y=ground(x)-112,k=R.spots.length-spotsLeft();ring(x,y,120,'#ffc270',.6,7);burst(x,y,'#ffd98a',18);pop(x,y-60,`${k}/${R.spots.length}`,'#ffe98a',1);chime(k%6,.9)}
const turnNews=()=>R.turn?[R.turn,Math.round(R.tp*1000),Math.round(R.tx),R.tf,R.tb]:undefined;
/* 끊긴 사이 우리만 다음 막으로 갔는데 길잡이는 아직 앞 막이면, 1.5초 지켜본 뒤 길잡이의 막으로 돌아가요. 안 그러면 없는 어둠에 쫓겨요 */
let turnLow=0;
function hearTurn(z){const n=Array.isArray(z)&&z.every(Number.isFinite)?num(z[0],0,9)|0:0;if(n<R.turn&&!R.clear){turnLow||=now();if(now()-turnLow<1.5)return;turnLow=0;if(!n){turnOff();return}R.turn=n;setTurn()}else turnLow=0;if(!n||n<R.turn||n>turnsOf().length)return;if(n>R.turn){R.turn=n;setTurn()}
  R.tp=num(z[1],0,1000)/1000;const x=num(z[2],-400,W+400);R.tf=z[3]<0?-1:1;R.tx=Math.abs(x-R.tx)>90?x:lerp(R.tx,x,.25);const b=num(z[4],0,65535)|0;
  if(R.tk==='carry'){for(let i=0;i<R.spots.length;i++)if(b>>i&1)putIn(i)}else{if(R.tk==='bells'&&b>R.tb){R.tl=now();bellRing()}R.tb=b}}
/* 내가 든 불씨와 내가 넣은 것. 친구 것과 합쳐요 */
const loadNews=()=>R.tk==='carry'&&!camp()?[R.ep,R.tb,me.load??-1]:undefined;
function hearLoad(o,z){o.load=-1;if(!Array.isArray(z)||z[0]!==R.ep||R.tk!=='carry')return;const b=num(z[1],0,65535)|0;for(let i=0;i<R.spots.length;i++)if(b>>i&1)putIn(i);o.load=num(z[2],-1,15,-1)|0}
const slowLoad=e=>(e===me?me.load>=0:e.load>=0)&&R.tk==='carry'?.86:1;
const turnGoalText=h=>{if(R.tk==='mini')return miniText(h);const p=Math.round(R.tp*100),n=turnInfo().n;return R.tk==='ambush'?`${h} · ${n} ${Math.max(1,R.tb)}/${R.n>2?3:2} · 남은 적 ${movers().length}`:R.tk==='carry'?`${h} · ${n} ${R.spots.length-spotsLeft()}/${R.spots.length}${me.load>=0&&!slimNow()?' · 가운데 등불로':''}`:R.tk==='bells'?`${h} · ${n} ${Math.min(R.tb+1,R.n>2?4:2)}/${R.n>2?4:2}번째`:R.tk==='seal'?`${h} · ${n} ${alive().filter(q=>q.k==='stake').length}개 남음`:R.tk==='twins'?`${h} · ${n}${R.tp>0?` · ${Math.ceil((1-R.tp)*TWIN_BACK)}초 뒤 부활`:''}`:R.tk==='chase'?`${h} · ${n}${R.tp>=1?` · 남은 적 ${movers().length}`:' · 달리세요!'}`:`${h} · ${n} ${p}%`};
/* 화면 밖을 가리키는 화살표가 갈 곳 */
function turnMark(seen){if(R.tk==='mini')return null;const near=L=>L.length&&!L.some(q=>seen(q.x))?L.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a):null;
  if(R.tk==='carry')return me.load>=0?seen(W/2)?null:{x:W/2}:near(R.spots.map((q,i)=>({x:q[0],i})).filter(q=>!(R.tb>>q.i&1)&&!carried(q.i)));
  if(R.tk==='ring')return seen(R.tx)?null:{x:R.tx};if(R.tk==='chase'&&R.tp<1)return{x:R.tf>0?W-300:300,far:1};
  if(R.tk==='bells')return near(alive().filter(q=>q.k==='bell'&&!bellOn(q)));if(R.tk==='seal')return near(alive().filter(q=>q.k==='stake'));return near(movers())}

/* ----- 말뚝, 종, 매듭: 움직이지 않는 것들 ----- */
/* 지키는 정예가 곁에 있는 말뚝은 거의 다치지 않아요. 종은 울리기만 해요. 매듭이 있는 동안 보스는 다치지 않아요 */
const shut=m=>m.k==='stake'&&mobs.some(q=>!q.dead&&q.el&&!rooted(q)&&q.stun<now()&&Math.abs(q.x-m.x)<300),veiled=m=>(MOBS[m.k]?.boss||m.chief)&&mobs.some(q=>q.k==='knot'&&!q.dead);
const tough=m=>m===G||!m.k?1:m.k==='bell'?0:m.k==='stake'&&shut(m)?.12:veiled(m)?0:1;
function stillThink(q,t){q.vx=0;if(q.k==='bell'||t<q.next)return;q.next=t+(q.k==='knot'?4.6:5.4)+Math.random()*2;q.an++;me.acted=1;mobDo(q,'pulse',Math.round(q.x),Math.round(q.y),q.an)}
/* 보스와 우두머리: 체력이 어느 만큼 줄면 어둠의 매듭 뒤로 숨어요. 매듭을 모두 풀면 무너져서 크게 때릴 틈이 나요 */
const KNOT_AT=q=>B2[q.k]?[]:q.chief?[.66,.33]:R.d>=lastOf()?[.5]:[.7,.35];
function knotTick(q,t){
  if(!MOBS[q.k].boss&&!q.chief)return;const v=veiled(q),s=KNOT_AT(q).filter(p=>mobHp(q)<q.max*p).length;if(v)q.kn=Math.max(q.kn|0,s); // 길잡이가 바뀌어도 같은 매듭을 또 부르지 않게 모두가 기억해요
  if(v){q.act=null;q.next=Math.max(q.next,t+1);if(!q.veilAt){q.veilAt=t;q.dropAt=t+1.6;if(Math.abs(me.x-q.x)<1600){title('어둠의 매듭','매듭을 모두 풀면 다시 공격할 수 있습니다. 발밑을 조심하세요',2600);sound('surge',{x:q.x})}}
    /* 숨어 있는 동안 어둠이 발밑에 떨어져요. 각자 자기 것만 */
    if(t>q.dropAt){q.dropAt=t+3;for(const e of mineL())if(!e.down&&coals.length<8)coals.push({x:e.x,y:ground(e.x),t,ep:R.ep})}}
  else if(q.veilAt){q.veilAt=0;if(MOBS[q.k].boss){if(leads()){crumble(q,GRIT.down);me.acted=1}}else q.stun=Math.max(q.stun,t+3)}
  if(leads()&&!v&&!q.dead&&!wiping(q)){if(s>(q.kn|0)&&alive().filter(z=>MOBS[z.k].boss).length<2){q.kn=s;const n=R.n>=5?4:R.n>=3?3:2;for(let i=0;i<n;i++)spawnT('knot',W*(i+.7)/(n+.4)).next=t+2+i*.7;if(R.n>2)wave(Math.round(1+more()*.7));me.acted=1}}}

/* ----- 막에서 어디로 갈지: 연습 친구와 자동 시험이 함께 써요 ----- */
/* 떨어지는 어둠에서 가장 가까운 빈자리 */
const coalWish=(e,late=.3)=>{const t=now(),L=coals.filter(q=>q.ep===R.ep&&t-q.t>late&&Math.abs(q.x-e.x)<420),bad=x=>L.some(q=>Math.abs(q.x-x)<108);if(!bad(e.x))return null;for(let i=1;i<13;i++)for(const s of e.vx<0?[-1,1]:[1,-1]){const x=e.x+s*i*30;if(x>90&&x<W-90&&!bad(x))return x+s*14}return null};
function turnWish(e){
  if(R.k==='nook')return nookWish(e);
  if(!R.turn||R.clear||e.down)return null;const k=R.tk;
  if(k==='chase'){const d=(e.x-R.tx)*R.tf;return R.tp<1&&d<430?{go:R.tx+R.tf*560,now:d<300}:null}
  if(k==='ring')return Math.abs(e.x-R.tx)>RING_R*.6?{go:R.tx,now:0}:null;
  if(k==='carry'&&e===me){if(me.load>=0)return{go:W/2,now:1};const L=R.spots.map((q,i)=>[q,i]).filter(([q,i])=>!(R.tb>>i&1)&&!carried(i)).sort((a,b)=>Math.abs(a[0][0]-e.x)-Math.abs(b[0][0]-e.x))[0];return L?{go:L[0][0],now:0,jump:L[0][1]<e.y-90&&Math.abs(L[0][0]-e.x)<130}:null}
  if(k==='bells'){const B=alive().filter(q=>q.k==='bell'),F=fighters().filter(o=>!o.down).sort((a,b)=>(a===bot)-(b===bot)||(a.u<b.u?-1:1));if(!B.length)return null;const q=bot&&e===bot?B.reduce((a,b)=>Math.abs(b.x-me.x)>Math.abs(a.x-me.x)?b:a):bot?B.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a):B[F.indexOf(e)%B.length];return q?{go:q.x+(e.x<q.x?-46:46),now:e===bot?1:0,hit:q}:null}
  return null}
Object.assign(ACT,{pulse:{w:1.05,d:1.5,go(q,a){fx.push({k:'spore',x:q.x,y:q.y-34,r:150,d:.6,t0:now(),c:1});ring(q.x,q.y-34,165,turnInfo()?.c||'#c98bff',.5,7);zap(q,a,e=>Math.hypot(e.x-q.x,e.y-34-(q.y-34))<160,14)}}});ACTS.push('pulse');FOE_SMALL.pulse='shroom';
for(const k of['stake','knot'])BODY[k]='dark';BODY.bell='rock';

/* ----- 숲의 도움: 같은 체크포인트에서 두 번 넘게 쓰러지면 조금씩 힘을 보태요. 다음 체크포인트에 닿으면 사라져요 -----
   받는 피해가 줄고 주는 피해가 늘어요. 각자 자기 화면에서 셈하는 것이라 서로 맞출 것이 없어요 */
const AID={step:.15,max:.75};
keepRun('aid',{get:()=>me.aid,set:v=>{me.aid=v},clean:v=>Array.isArray(v)&&v.length===2?[num(v[0]|0,0,MAXD),num(v[1]|0,0,99)]:[0,0],back:(was,v)=>v});
const aidK=()=>camp()||!me.aid||me.aid[0]!==checkOf(R.d)||R.t>4?0:clamp((me.aid[1]-1)*AID.step,0,AID.max);
function aidStep(again){if(camp()){me.aid=[0,0];return}const c=checkOf(R.d);if(me.aid[0]!==c)me.aid=[c,0];if(!again)return;me.aid=[c,me.aid[1]+1];const k=Math.round(aidK()*100);if(k&&me.in)soon(4.4,()=>{if(aidK())toast(`숲이 힘을 보탭니다! 받는 피해 ${k}% 감소, 주는 피해 ${k}% 증가`)})}
