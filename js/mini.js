/* ===== 미니게임: 지역마다 한 번, 싸움 대신 몸으로 하는 짧은 놀이 =====
   지역의 다섯 번째 방(STEP)에서 막(js/turn.js)의 마지막 차례로 나와요. 방의 수와 문, 보스, 쉼터, 퀴즈, 숨은 방은 그대로예요.
   놀이 하나는 MINIS[지역]에 넣는 덩어리 하나예요(js/mini-swim.js가 본보기). 아래 틀이 나머지를 맡아요:
     때(ph)    0 시작 알림 → 1 놀이 → 2 모두 갇혀서 중간 지점으로 → 3 끝나고 땅으로. 길잡이만 바꾸고 mn으로 알려요
     갇힘      닿으면 물방울(e.bub)에 갇혀요. 갇히지 않은 친구가 건드리면 풀려요. 다음 중간 지점에 닿아도 모두 풀려요
     전멸 없음 체력, 체크포인트, 축복은 건드리지 않아요. 모두 갇히면 중간 지점부터 다시 해요
     막힘 없음 같은 자리에서 다시 할수록 조금씩 쉬워지고(ease), MINI.skip번을 넘기면 다음 중간 지점으로 데려다줘요
     보상      빛조각과 회복만. 축복은 주지 않아서 난이도가 흔들리지 않아요
   직업, 축복, 유물은 힘을 쓰지 못해요. 놀이 동안 fight()는 miniFight만 돌려서 싸움의 셈은 쉬어요.
   그림     js/art-mini.js의 miniRoom이 원래 그 방의 배경, 땅, 발판, 빛을 그대로 그려요. 놀이는 사물의 자리만 정해요
   어디까지 왔는지(D)는 때가 시작한 자리(base)와 흐른 시간(at)으로만 정해서 모두의 화면이 같아요. 닿았는지는 각자 자기 화면에서 정해요 */
const MINIS={};
/* 놀이 하나: {k 이름표, n 제목, d 설명, c 색, laps 중간 지점들(마지막은 끝), v 구간마다의 빠르기, set(r) 처음 값,
     start(e,i) 서는 자리, step(e,k,dt) 움직임, hit(e,m) 닿았는지, tick(m,dt,t), pearls(m) 빛 구슬 [[x,y]...], draw(t,dt), flood(n,L,T) 땅에서 보이는 물,
     wish(e,m)·press 자동 플레이,
     solid(m,D) 땅과 발판이 있으면 이것을 쓰고 step·hit·wish 대신 bad(m,D,x,y,r) 위험한 자리, goal(m,D,x,y) 자동 플레이가 갈 자리, v 구간마다의 빠르기, wide 자동 플레이가 벌려 서는 너비, free() 방을 나갈 때, win 끝났을 때의 제목, gem 모으는 것, go 하는 일} */
const MINI={step:5,in:3.5,swap:2.6,back:1.9,out:3.3,land:1.2,near:64,grace:.35,safe:1.6,skip:4,all:.5,light:[8,16,26],heal:[.15,.25,.35]};
const miniOf=(d=R.d)=>d>0?MINIS[zoneOf(d)]:null,miniAt=d=>stepOf(d)===MINI.step&&!!miniOf(d);
const gemsOf=b=>{let n=0;for(;b;b&=b-1)n++;return n}; // 모은 구슬의 수
let mini=null; // {ep,q,ph,at,base,D,lap,tries,seq,bits,by,...놀이가 넣은 값}
S.fr=[]; // 내가 터뜨린 물방울 [누구, 몇 번째로 갇힌 것]
const miniHere=()=>!!mini&&mini.ep===R.ep&&R.tk==='mini'&&R.turn>0;
/* 놀이 화면이 떠 있는 동안. 앞뒤로 물이 차고 빠지는 동안은 땅에 있어요 */
const miniPlay=()=>miniHere()&&!mini.landed&&(mini.ph===0?mini.at>=MINI.swap:mini.ph<3||mini.at<MINI.land);
/* 막 목록의 마지막을 놀이로 바꿔요. 앞에 남는 막은 비슷한 것(밀려오는 물)을 빼요 */
const withMini=(d,L)=>miniAt(d)&&L.length?[...L.slice(0,-1).map(k=>k==='chase'?'carry':k),'mini']:L;
/* 구간마다 정한 빠르기로 나아가요. 다시 하는 구간은 조금 느려요 */
function miniPos(q,base,at,m){const w=q.soft||0;let D=base,t=at<w?at*at/w/2:at-w/2,i=0;const n=q.v.length;while(i<n-1&&D>=q.laps[i+1])i++;for(let first=1;;i++,first=0){const v=q.v[i]*(first?.96**Math.min(4,m.tries):1),e=i<n-1?q.laps[i+1]:1e9,T=(e-D)/v;if(t<=T)return D+v*t;t-=T;D=e}}
const miniLap=(q,D)=>{let i=0;while(i<q.laps.length-2&&D>=q.laps[i+1])i++;return i};
const miniEase=(m,lap)=>lap===miniLap(m.q,m.base)?m.tries:0; // 다시 하는 구간만 쉬워져요

/* ----- 시작 ----- */
function startMini(){ // setTurn이 불러요. 모두의 화면에서
  const q=miniOf(),t=now();if(!q)return;
  mini={ep:R.ep,q,ph:0,at:0,t0:performance.now(),base:0,D:0,lap:0,tries:0,seq:0,bits:0,wipes:0,by:new Map(),low:0,put:0,landed:0,paid:0,stuck:0,...q.set?.(rngOf(R.seed*13+R.d*71))};S.fr=[];
  for(const e of fighters())e.bub=0,e.trapN=0;
  for(const z of mobs)if(!z.dead){z.dead=t;burst(z.x,z.y-z.h/2,'#a9ecd9',10)}
  for(const e of mineL())if(e.down){e.down=0;e.hp=Math.max(e.hp,maxHp(e)*.35);e.inv=t+1.5}
  title(q.n,q.d,3600);sound('wave',{v:.9});sound('sip');quake=Math.max(quake,.3);me.acted=1;
  if(soundOn())mix1().kiln.want(['sip','dim','lit','bite','gas'].filter(k=>SFX[k]).flatMap(shapesOf))}
/* 놀이의 자리에 세워요. 늦게 온 사람도 여기로 와요 */
function putMini(){const m=mini,L=mineL();m.put=1;shots.length=fields.length=coals.length=fx.length=0;
  for(const e of L){const i=standAt()+(e===bot?1:0);m.q.start(e,i);e.vx=e.vy=0;e.g=false;e.on=null;e.an=null;e.dash=e.slam=0;e.bub=0;e.f=1;e.inv=now()+1.8}me.acted=1}
/* 끝나고 문 가까이에 내려놓아요 */
function landMini(){const m=mini;m.landed=1;for(const e of mineL()){const i=standAt()+(e===bot?1:0);e.bub=0;e.x=clamp(W-760+i*46,120,W-300);e.y=ground(e.x)-150;e.vx=0;e.vy=60;e.g=false;e.on=null;e.dj=0;e.inv=now()+1.5}
  cam.x=clamp(me.x,Math.min(vw/2,W/2),Math.max(W-vw/2,W/2));cam.y=me.y-70;S.fr=[];me.acted=1}

/* ----- 때를 바꾸기: 길잡이만 ----- */
function miniPhase(ph,base,tries){const m=mini;m.ph=ph;m.at=0;m.t0=performance.now();m.base=base;m.tries=tries;m.seq++;m.stuck=0;me.acted=1;enterPhase()}
/* 모두의 화면에서 때가 바뀔 때 한 번 */
function enterPhase(){const m=mini,q=m.q;if(m.ph>0&&!m.put)putMini();
  if(m.ph===2){m.from=m.D;m.wipes++;sound('dim');title('물살에 떠밀렸습니다',m.tries>MINI.skip?'물살이 다음 지점까지 데려다줍니다':'중간 지점에서 다시 시작합니다',1700)}
  if(m.ph===1){m.D=m.base;m.lap=miniLap(q,m.D);for(const e of mineL())if(e.bub)freeMini(e,1);if(m.wipes&&m.from!==undefined)for(const e of mineL()){q.start(e,standAt()+(e===bot?1:0));e.vx=e.vy=0;e.inv=now()+1.6}}
  if(m.ph===3)payMini()}
const miniDest=m=>m.q.laps[miniLap(m.q,m.base)+(m.tries>MINI.skip?1:0)];
function miniGoal(dt,t){ // turnGoal이 불러요
  const m=mini;if(!miniHere())return;const q=m.q,end=q.laps.at(-1);
  if(m.ph===0){if(m.at>=MINI.in)miniPhase(1,0,0);return}
  if(m.ph===1){if(m.D>=end)return miniPhase(3,end,0);
    const F=fighters().filter(e=>e===me||e===bot||e.mnEp===R.ep);m.stuck=F.length&&F.every(e=>e.bub)?m.stuck+dt:0;
    if(m.stuck>MINI.all)miniPhase(2,m.D,miniEase(m,miniLap(q,m.D))+1);return}
  if(m.ph===2){if(m.at>=MINI.back){const D=miniDest(m);if(D>=end)miniPhase(3,end,0);else miniPhase(1,D,m.tries>MINI.skip?0:m.tries)}return}
  if(m.at>=MINI.out)actDone(t)}

/* ----- 갇히기와 구하기 ----- */
function trapMini(e,fell){if(e.bub||(e.inv||0)>now()&&!fell||mini.ph!==1)return;if(fell)e.y=-70;e.bub=1;e.bubAt=now();e.trapN=(e.trapN|0)+1;e.vx*=.2;e.vy*=.2;bubFx(e,0);if(e===me){quake=Math.max(quake,.25);buzz(30);sound('sip');me.acted=1}}
function freeMini(e,quiet){if(!e.bub)return;e.bub=0;e.inv=now()+MINI.safe;e.vy=mini.q.solid?-560:-150;e.hop=0;e.coy=.35;e.cold=0;if(e===me)me.acted=1;if(!quiet)bubFx(e,1)}
const bubFx=(e,free)=>{const y=e.y-40;burst(e.x,y,'#d8f6ff',free?18:10);ring(e.x,y,free?96:60,free?'#ffe2a0':'#bfeaff',.5,5);if(free){miniFreeFx(e.x,y);sound('pop',{x:e===me?null:e.x});chime(4,.8);pop(e.x,y-70,'구조!','#ffe2a0',1)}else if(e!==me)sound('gas',{x:e.x,v:.5})};
const miniNear=()=>MINI.near+(mini.q.solid?14:0); // 땅 위에서는 뛰어서 닿아야 하니 조금 넉넉하게
function rescueMini(t){const F=fighters();for(const e of mineL()){if(e.bub){ // 내 화면에서 친구가 나에게 닿았으면 바로 풀려요
      if(t-e.bubAt>MINI.grace&&F.some(o=>o!==e&&!o.bub&&Math.hypot(o.x-e.x,o.y-e.y)<miniNear()))freeMini(e);continue}
    for(const o of F)if(o!==e&&o.bub&&o!==me&&o!==bot&&t-(o.bubAt||0)>MINI.grace&&Math.hypot(o.x-e.x,o.y-e.y)<miniNear()){o.freed=o.trapN;o.bub=0;S.fr=[...S.fr,[o.u,o.trapN]].slice(-6);me.acted=1;bubFx(o,1)}}}

/* ----- 매 순간: 모두의 화면에서 ----- */
function miniTick(dt){
  if(!miniHere())return;const m=mini,q=m.q,t=now();
  if(R.clear){if(!m.landed)landMini();return}
  m.at+=dt;if(leads()){const T=performance.now()-m.at*1000;if(Math.abs(T-m.t0)>70)m.t0=T}
  if(m.ph===0&&m.at>=MINI.swap&&!m.put)putMini();
  if(m.ph===3&&m.at>=MINI.land&&!m.landed)landMini();
  if(m.landed)return;
  if(m.ph===1){m.D=Math.min(q.laps.at(-1),miniPos(q,m.base,m.at,m));const L=miniLap(q,m.D);
    if(L>m.lap){m.lap=L;for(const e of mineL())freeMini(e,1);sound('lit');for(const i of[0,2,4])soon(i*.07,()=>chime(i,.8));toast(`중간 지점 도착! ${L}/${q.laps.length-1}`)}
    for(const e of mineL())if(!e.bub&&(q.solid?mnY(e)>545?'fall':q.reach?.(e,m,dt)||miniBody(q,m,m.D,mnX(e),mnY(e)):q.hit(e,m)))trapMini(e,mnY(e)>545);rescueMini(t);
    q.pearls(m).forEach(([x,y],i)=>{if(!(m.bits>>i&1)&&mineL().some(e=>!e.bub&&Math.hypot(e.x-x,e.y-40-y)<50))pearlMini(i,x,y,1)})}
  if(m.ph===2){const u=clamp(m.at/MINI.back,0,1);m.D=lerp(m.from??m.base,miniDest(m),u*u*(3-2*u))}
  if(m.ph===3)m.D=q.laps.at(-1)+m.at*120;
  q.tick?.(m,dt,t)}
function pearlMini(i,x,y,own){const m=mini;if(m.bits>>i&1)return;m.bits|=1<<i;if(own)me.acted=1;burst(x,y,'#ffe9a8',9);ring(x,y,42,'#ffe2a0',.4,3);sound('dew',{v:.7,x:own?null:x});chime(gemsOf(m.bits)%6,.5)}
/* 놀이 동안의 싸움 셈: 예약한 일과 방의 진행만 */
function miniFight(dt){if(!miniPlay())return false;const t=now();K.a=0;me.an=null;for(let i=tasks.length;i--;)if(t>=tasks[i][0]){const f=tasks[i][1];tasks.splice(i,1);f()}
  runTick(dt);if(R.tk==='mini')turnTick(dt);return true}
function miniStep(e,k,dt){const q=mini.q;
  if(q.solid){if(e.bub)miniFloat(e,k,dt);else miniRun(e,k,dt);e.dash=0;return}
  q.step(e,k,dt);e.g=false;e.on=null;e.dash=0;e.walk=(e.walk||0)+(3+Math.abs(e.vx)*.02)*dt}
/* ----- 놀이들이 함께 쓰는 움직임 -----
   놀이판은 어느 놀이나 가로 -500~500, 세로 0~500이에요. 숲 좌표로는 W/2+가로, 세로-500(발끝 기준) */
const mnX=e=>e.x-W/2,mnY=e=>e.y+500;
/* 물방울 속에서 떠다니기. 가까운 친구 쪽으로 천천히 흘러가요. 놀이가 막는 왼쪽 끝(q.lo)보다는 오른쪽에 있어요 */
function miniFloat(e,k,dt){const m=mini,t=now(),x=mnX(e),y=mnY(e)-40,lo=Math.max(-445,m.q.lo?.(m)??-445);const f=fighters().filter(o=>o!==e&&!o.bub).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0],go=k.r||k.l;e.g=false;e.on=null;e.pf=-1;e.vx+=clamp(((k.r?1:0)-(k.l?1:0))*85+(f?go?0:clamp(f.x-e.x,-1,1)*46:clamp(-x,-1,1)*14)-e.vx,-420*dt,420*dt);e.vy+=clamp(((f?clamp(mnY(f)-40,90,390):250)-y)*(f?.6:.35)+Math.sin(t*1.7+(e.seed||0))*26+(k.d?70:0)-(k.j?70:0)-e.vy,-420*dt,420*dt);k.jp=false;
  e.x=W/2+clamp(x+e.vx*dt,lo,455);e.y=clamp(e.y+e.vy*dt,-420,-60)}
/* 땅과 발판이 있는 놀이의 걷기와 점프. 보통 숲과 같은 빠르기와 높이예요(직업, 축복, 유물의 힘은 빼고).
   q.solid(m,D)=[[가로, 윗면, 너비, 종류]...] 차례가 늘 같아야 해요. 종류 'm'은 튀는 버섯. 발판이 움직이면 위에 선 사람도 함께 가요 */
function runSim(e,k,dt,P,P0){const R0=RULE,want=(k.r?1:0)-(k.l?1:0),ac=e.g?2600:1900;e.vx+=clamp(want*R0.speed-e.vx,-ac*dt,ac*dt);if(want)e.f=want;
  e.coy=e.g?.1:(e.coy||0)-dt;e.buf=k.jp?.12:(e.buf||0)-dt;k.jp=false;let up=0;
  if(e.buf>0&&e.coy>0){e.vy=-R0.jump;e.g=false;e.coy=e.buf=0;e.hop=1;e.pf=-1;up=1}if(!k.j&&e.vy<-260&&e.hop)e.vy+=2600*dt;
  e.vy=Math.min(e.vy+R0.gravity*dt,1000);let x=e.x-W/2,y=e.y+500;const oy=y,on=e.g?e.pf:-1;
  if(on>=0&&P[on]&&P0[on]&&!P[on][4])x+=P[on][0]-P0[on][0]; // 다섯째 값이 1이면 흘러가는 땅이라 함께 가지 않아요(제자리에서 달리는 놀이)
  x=clamp(x+e.vx*dt,-470,470);y+=e.vy*dt;if(y<64){y=64;e.vy=Math.max(0,e.vy)}e.g=false;
  if(k.d&&on>=0&&P[on]&&P[on][3]!=='f')y=Math.max(y,P[on][1]+4); // 내려가기: 윗면을 확실히 벗어나야 다음 순간에 다시 서지 않아요
  if(on>=0&&P[on]&&e.vy>=0&&!k.d&&Math.abs(x-P[on][0])<P[on][2]/2+6){y=P[on][1];e.g=true;e.pf=on;e.vy=0}
  else if(e.vy>=0)for(let i=0;i<P.length;i++){const q=P[i],p=P0[i]||q;if(k.d&&q[3]!=='f'&&i===on||Math.abs(x-q[0])>q[2]/2+6||oy>p[1]+3||y<q[1])continue;
    if(q[3]==='m'){y=q[1];e.vy=-1000;e.hop=0;up=2;break}y=q[1];e.vy=0;e.g=true;e.pf=i;break}
  if(!e.g)e.pf=-1;e.x=W/2+x;e.y=y-500;return up}
function miniRun(e,k,dt){const m=mini,q=m.q,D=m.D;if(e.pD===undefined||e.pEp!==m.ep||Math.abs(D-e.pD)>90){e.pD=D;e.pEp=m.ep}
  const fell=e.vy,wasG=e.g,up=runSim(e,k,dt,q.solid(m,D),q.solid(m,e.pD));e.pD=D;e.on=null;
  if(up===2){sound('boing',{v:e===me?1:.4,x:e===me?null:e.x})}else if(up&&e===me)hopSound(1);else if(e.g&&!wasG&&fell>380&&e===me)hopSound(0);
  if(m.ph!==1&&e.y>-20){e.y=-300;e.vy=0} // 놀이 앞뒤에는 떨어져도 바로 돌아와요
  e.walk=(e.walk||0)+(Math.abs(e.vx+(e.g&&q.run?q.run(m):0)))*dt*.052}
/* 몸에 닿았는지: 발에서 가슴까지 두 군데 */
const miniBody=(q,m,D,x,y,r=15)=>q.bad(m,D,x,y-20,r)||q.bad(m,D,x,y-46,r);
/* 땅이 있는 놀이의 자동 플레이: 몇 가지 움직임을 미리 흘려 보고 가장 덜 위험한 것을 골라요 */
function miniPlan(e,m){const q=m.q,v=q.v[miniLap(q,m.D)],st=.05,n=26,S=[];for(let i=0;i<=n;i++)S.push(q.solid(m,m.D+v*st*i));
  const F=fighters().filter(o=>o!==e&&o.bub).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0],no=[...(e.u||(e===bot?'b':uid))].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0,off=(no%5-2)*q.wide;
  let best=1e9,out={d:0,j:0};const end=q.goal(m,m.D+v*st*n,mnX(e),mnY(e)),gx=F?mnX(F):end[0]+off,gy=F?mnY(F)-10:end[1];
  for(const d of[0,1,-1])for(const hold of[.35,1.3])for(const J of[9,0,.12,.25,.4,.6]){if(!d&&hold<1)continue;const s={x:e.x,y:e.y,vx:e.vx,vy:e.vy,g:e.g,pf:e.pf,coy:e.coy,buf:0,hop:e.hop};let c=J<9?6:0,first=0;
    for(let i=1;i<=n;i++){const u=i*st,D=m.D+v*u,x=s.x-W/2,dir=u<=hold?d:Math.abs(gx-x)<22?0:gx>x?1:-1;runSim(s,{l:dir<0,r:dir>0,j:1,jp:J<9&&Math.abs(u-st-J)<st*.55,d:0},st,S[i],S[i-1]);
      const X=s.x-W/2,Y=s.y+500;if(Y>560||miniBody(q,m,D,X,Y,20)){c+=900/(.15+u);break}if(miniBody(q,m,D,X,Y,32))c+=26/(.2+u);if(q.keep)c+=q.keep(m,D,X,Y)*st*60}
    const X=s.x-W/2,Y=s.y+500;c+=Math.abs(X-gx)*.16+Math.abs(Y-gy)*(q.tall??.1)+(q.need?.(m,X,Y,s)??0);if(c<best){best=c;out={d,j:J===0?1:0}}}
  return out}

/* 자동 플레이. 연습 친구와 시험(test/pilot.js)이 함께 써요. skill=실력 0~1 */
function miniPress(e,k,skill,dt){const m=mini,z=e.mw??={t:0,x:e.x,y:e.y};k.l=k.r=k.j=k.d=0;k.jp=false;if(m.ph===0||m.ph===3)return;
  if(m.q.solid){z.t-=dt;if(e.bub){const x=mnX(e);k.r=x<-40?1:0;k.l=x>40?1:0;return}if(z.t<=0){z.t=.08+(1-skill)*.3*Math.random();const w=miniPlan(e,m);z.d=Math.random()<(1-skill)*.12?0:w.d;z.j=w.j}k.r=z.d>0?1:0;k.l=z.d<0?1:0;k.j=1;if(z.j){k.jp=true;z.j=0}return}
  z.t-=dt;if(z.t<=0){z.t=.1+(1-skill)*.6*Math.random();const w=m.q.wish(e,m),s=(1-skill)*150*(Math.random()+Math.random()-1);z.x=w.x;z.y=w.y+s}
  m.q.press(e,k,z)}
function miniBot(dt){miniPress(bot,bk,.62,dt);miniStep(bot,bk,dt)}

/* ----- 끝: 모은 구슬과 갇힌 횟수로 보상이 달라져요. 못해도 하나는 받아요 ----- */
function payMini(){const m=mini,q=m.q;if(m.paid)return;m.paid=1;const all=q.pearls(m).length,got=gemsOf(m.bits),n=Math.max(1,fighters().filter(e=>e!==bot).length);let falls=0;for(const e of fighters())falls+=e.trapN|0;
  const g=(got>=all*.5?1:0)+(!m.wipes&&falls<=n?1:0),light=MINI.light[g];m.grade=g;tally.bonus+=light;for(const e of mineL()){e.bub=0;heal(e,maxHp(e)*MINI.heal[g],1)}
  cntAdd('mini_'+q.k);title(g>1&&!falls?`한 번도 갇히지 않고 ${q.win}`:q.win,`${q.gem} ${got}/${all} · 빛조각 ${light}개, 체력 ${MINI.heal[g]*100}% 회복`,3400);sound('gate');[0,2,4,5].forEach((k,i)=>soon(i*.1,()=>chime(k,.9)));me.acted=1}

/* ----- 멀티: mn=[방, 갇힌 횟수, 지금 갇혔는지, 터뜨린 물방울들, 모은 구슬, 길잡이의 셈] -----
   길잡이의 셈=[번호, 때, 시작한 자리, 다시 한 횟수, 시작한 시각(보낸 사람의 시계), 모두 갇힌 횟수] */
SLOW.push('mn');
const miniNews=()=>!miniHere()||R.clear?undefined:[mini.ep,me.trapN|0,me.bub?1:0,S.fr,mini.bits,leads()?[mini.seq,mini.ph,Math.round(mini.base),mini.tries,Math.round(mini.t0),mini.wipes]:0];
function hearMini(o,z,sent){
  if(!Array.isArray(z)||z[0]!==R.ep||!miniHere()||R.clear){o.bub=0;if(o.sd)o.sd.bub=0;return}
  const m=mini,n=num(z[1],0,9999)|0,was=o.bub;if(o.mnEp!==R.ep){o.mnEp=R.ep;o.freed=0;o.trapN=n}
  const bub=z[2]&&o.freed!==n?1:0;if(bub&&(!was||n!==o.trapN)){o.bubAt=now();if(miniPlay()&&m.ph===1)bubFx(o,0)}else if(was&&!bub&&m.ph===1&&miniPlay()&&o.freed!==n&&n===o.trapN)bubFx(o,1);
  o.trapN=n;o.bub=bub;if(o.sd)o.sd.bub=bub;
  if(Array.isArray(z[3]))for(const q of z[3].slice(0,6))if(Array.isArray(q)&&q[0]===uid&&q[1]===me.trapN&&me.bub)freeMini(me);
  const b=num(z[4],0,2**30-1)|0,P=m.q.pearls(m);if(b&~m.bits)for(let i=0;i<P.length;i++)if(b>>i&1&&!(m.bits>>i&1)){if(miniPlay())pearlMini(i,P[i][0],P[i][1],0);else m.bits|=1<<i}
  const L=z[5];if(!Array.isArray(L)||leader()!==o.u||!L.slice(0,6).every(Number.isFinite))return;
  const seq=num(L[0],0,9999)|0,ph=num(L[1],0,3)|0;if(seq<m.seq){m.low||=now();if(now()-m.low<1.5)return}m.low=0;
  const at=clamp((num(sent,0,1e12)-num(L[4],-1e7,1e12))/1000+clamp((o.rtt??60)/2000,0,.25),0,999);
  if(seq!==m.seq||ph!==m.ph){m.seq=seq;m.ph=ph;m.base=num(L[2],0,m.q.laps.at(-1));m.tries=num(L[3],0,99)|0;m.at=at;const w=num(L[5],0,99)|0;if(ph!==2)m.wipes=w;enterPhase();m.wipes=w}
  else{const d=at-m.at;if(Math.abs(d)>.5){m.at=at;if(ph===1&&d>0)me.inv=Math.max(me.inv||0,now()+1)}else m.at+=d*.12}}

/* ----- 안내 ----- */
const miniText=h=>{const m=mini;if(!miniHere())return h;const q=m.q,P=q.pearls(m).length,p=Math.min(100,Math.round(m.D/q.laps.at(-1)*100));
  return m.ph===0?`${h} · ${q.n}`:me.bub&&m.ph===1?`${h} · ${allies().some(o=>!o.bub)?'친구가 건드리면 풀려납니다':'물방울에 갇혔습니다'}`:`${h} · ${q.go} ${p}%${slimNow()?'':` · ${q.gem}`} ${gemsOf(m.bits)}/${P}`};
let miniOn=false;
/* 놀이에 안 쓰는 버튼과 막대를 치워요 */
const miniHud=()=>{const on=miniPlay();if(mini&&mini.ep!==R.ep){mini.q.free?.();mini=null} // 방을 나가면 그림을 버려요
  if(on!==miniOn){miniOn=on;$('hud').classList.toggle('mini',on);if(!on)K.a=0}};
