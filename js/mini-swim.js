/* ===== 안개 호수의 미니게임: 헤엄치기 =====
   물이 차오르면 물살이 앞으로 데려가고, 기둥과 해파리 사이를 헤엄쳐 지나가요. 뒤쪽에서는 초롱아귀가 쫓아와요.
   놀이판은 가로 -500~500, 세로 0~500의 고정된 자리예요. 코스가 왼쪽으로 흘러서 모두의 화면이 같아요.
     코스 자리 s  →  놀이판 가로 s-D (D=어디까지 왔는지)  →  숲 좌표 W/2+가로, 세로-500
   점프는 위로 한 번 젓기(누르고 있으면 이어서 저어요), 이동은 앞뒤, 아래는 잠수예요. 가만히 있으면 가라앉아요 */
const SWIM={r:17,x:-230,top:26,bot:468,run:235,acc:1150,fall:620,kick:-265,again:.3,dive:1500,down:335,sink:455,
  laps:[0,2900,6600,11200],v:[185,212,236],slow:.96,wide:.13,pill:39,jelly:29,mine:23,bite:[42,19],bitev:.72,rest:-640,reach:-178};
const swX=(e)=>e.x-W/2,swY=e=>e.y+460; // 몸 한가운데의 놀이판 좌표
/* 코스는 판의 씨앗으로 정해서 모두 같아요. 한 구간의 첫 장애물은 중간 지점에서 500 넘게 떨어져 있어서 다시 시작해도 볼 틈이 있어요 */
function swimCourse(r){
  const O=[],P=[],L=[];let c=250;const near=(a,m)=>a+(r()*2-1)*m;
  const pillar=(s,y,gap,o)=>{c=clamp(y,gap/2+42,500-gap/2-42);O.push({k:'p',s,y:c,gap,sw:0,ph:r()*TAU,v:r()*3|0,...o})},step=m=>{const d=(r()<.5?-1:1)*(m*.45+r()*m*.55);return c+d<120||c+d>380?c-d:c+d},
    pearl=(s,y)=>P.push([s,clamp(y,60,440)]),jelly=(s,y,a,o)=>O.push({k:'j',s,y,a,w:150+r()*50,ph:r()*TAU,...o}),mine=(s,y)=>O.push({k:'m',s,y,ph:r()*TAU}),bite=(s,y)=>O.push({k:'b',s,y,ph:r()*TAU});
  /* 1구간: 넓은 틈으로 배우기 */
  pillar(760,250,272);pearl(760,c);pillar(1130,step(70),255);pearl(1130,c);pearl(1310,c);pillar(1490,step(100),242);pearl(1490,c);
  jelly(1830,near(250,20),105);pearl(1990,c);pillar(2160,step(105),232);pearl(2160,c);pillar(2440,step(110),226);pearl(2440,c);
  /* 2구간: 해파리와 가시 성게, 작은 아귀 */
  const S=3450;pillar(S,near(250,60),210);pearl(S,c);const seq=['jj','p','b','pm','p','jm','b','p'];if(r()<.5)[seq[0],seq[5]]=[seq[5],seq[0]];let s=S+345;
  for(const k of seq){
    if(k==='p'||k==='pm'){pillar(s,step(120),202);pearl(s,c);if(k==='pm'){mine(s+175,c+(c>250?-105:105));pearl(s+175,c)}s+=340}
    else if(k==='jj'){jelly(s-50,150,62);jelly(s+110,355,62);pearl(s+30,c);s+=400}
    else if(k==='jm'){jelly(s-30,near(250,30),110);mine(s+130,r()<.5?95:405);pearl(s+50,c);s+=395}
    else{bite(s,c);bite(s+130,clamp(c+(c>250?-135:135),70,430));s+=330}}
  /* 3구간: 흔들리는 기둥, 그리고 초롱아귀 */
  s=7120;const T=['p','P','b','p','L','pm','P','L','p','j','L'];if(r()<.5)[T[1],T[3]]=[T[3],T[1]];
  for(const k of T){
    if(k==='L'){L.push(s-60);mine(s+130,r()<.5?110:390);pearl(s-20,c);s+=300}
    else if(k==='b'){bite(s-40,c);bite(s+70,clamp(c+(c>250?-120:120),70,430));bite(s+190,c);s+=350}
    else if(k==='j'){jelly(s,near(250,20),125);pearl(s,c);s+=320}
    else{const P1=k==='P';pillar(s,step(P1?85:125),P1?200:188,P1?{sw:34}:null);pearl(s,c);if(k==='pm')mine(s+165,c+(c>250?-105:105));s+=335}}
  return{O,P:P.slice(0,28),L,note:0}}
const swLap=s=>s<2900?0:s<6600?1:2,swGap=(o,m)=>o.gap*(1+SWIM.wide*miniEase(m,swLap(o.s)));
const swSway=(o,D)=>o.sw?o.y+Math.sin(D/95+o.ph)*o.sw:o.y,swJel=(o,D)=>o.y+Math.sin(D/o.w+o.ph)*o.a,swBiteX=(o,D)=>SWIM.x+(o.s-D+SWIM.x)*(1+SWIM.bitev);
/* 초롱아귀의 턱 끝(가로). 붉은 선이 먼저 뜨고(b<0) 덥석 물어요 */
const LUNGE={warn:250,snap:70,hold:55,back:190};
function swJaw(m,D){const S=SWIM;for(const s of m.L){const d=D-s,L=LUNGE;if(d<-L.warn||d>L.snap+L.hold+L.back)continue;
    if(d<0){const u=clamp((d+L.warn)/110,0,1);return{x:lerp(S.rest,-478,u*u*(3-2*u)),warn:u,u:(d+L.warn)/L.warn,go:0}}
    if(d<L.snap){const u=d/L.snap;return{x:lerp(-478,S.reach,1-(1-u)**3),warn:0,go:1,u}}
    if(d<L.snap+L.hold)return{x:S.reach,warn:0,go:1,u:1};const u=(d-L.snap-L.hold)/L.back;return{x:lerp(S.reach,S.rest,u*u),warn:0,go:0,u:1-u}}
  return{x:S.rest,warn:0,go:0,u:0}}
/* 놀이판의 한 자리(x,y)가 D일 때 위험한지. r=몸의 크기 */
function swimHit(m,D,x,y,r){
  if(swJaw(m,D).x+8>x-r)return'jaw';
  for(const o of m.O){const X=o.k==='b'?swBiteX(o,D):o.s-D;if(Math.abs(X-x)>70+r)continue;
    if(o.k==='p'){const w=SWIM.pill,h=swGap(o,m)/2,Y=swSway(o,D);for(const s of[-1,1]){const tip=(Y+s*(h+w)-y)*s,dy=Math.max(0,tip);if(Math.hypot(X-x,dy)<w+r)return'p'}}
    else if(o.k==='j'){if(Math.hypot(X-x,(swJel(o,D)-y)*.9)<SWIM.jelly+r)return'j'}
    else if(o.k==='m'){if(Math.hypot(X-x,o.y-y)<SWIM.mine+r)return'm'}
    else{const[a,b]=SWIM.bite;if(((X-x)/(a+r))**2+((o.y-y)/(b+r))**2<1)return'b'}}
  return''}
MINIS[4]={k:'swim',n:'물이 차오릅니다!',d:'점프로 헤엄쳐 장애물을 피하세요',c:'#8fd8e8',go:'헤엄치기',gem:'물빛 구슬',win:'호수를 헤엄쳐 건넜습니다',laps:SWIM.laps,
  /* 구간마다 조금씩 빨라져요. 다시 하는 구간은 조금 느려요 */
  pos(base,at,m){const S=SWIM;let D=base,t=at,i=0;while(i<S.v.length-1&&D>=S.laps[i+1])i++;for(let first=1;i<S.v.length;i++,first=0){const v=S.v[i]*(first?S.slow**Math.min(4,m.tries):1),e=i<S.v.length-1?S.laps[i+1]:1e9,T=(e-D)/v;if(t<=T)return D+v*t;t-=T;D=e}return D},
  set:swimCourse,
  start(e,i){e.x=W/2+SWIM.x+[0,-58,58,-30,30,-88][i%6];e.y=-460+[225,195,195,275,275,250][i%6]},
  step(e,k,dt){const S=SWIM,ph=mini.ph,want=(k.r?1:0)-(k.l?1:0),t=now();
    if(e.bub){const x=swX(e),y=swY(e),lo=Math.max(-445,swJaw(mini,mini.D).x+70);e.vx+=clamp(want*75-26-e.vx,-420*dt,420*dt);e.vy+=clamp((250-y)*.35+Math.sin(t*1.7+(e.seed||0))*26+(k.d?70:0)-(k.j?70:0)-e.vy,-420*dt,420*dt);k.jp=false;
      e.x=W/2+clamp(x+e.vx*dt,lo,455);e.y+=e.vy*dt;return swEdge(e)}
    if(ph!==1&&ph!==0){e.vx+=clamp(want*120-(ph===2?90:0)-e.vx,-900*dt,900*dt);e.vy+=clamp((250-swY(e))*.8-e.vy,-900*dt,900*dt);k.jp=false}
    else{e.vx+=clamp(want*S.run-e.vx,-S.acc*dt,S.acc*dt);e.f=1;
      /* 젓기: 누른 순간과, 누르고 있는 동안 0.3초마다 */
      e.swT=(e.swT||0)-dt;if(k.jp||k.j&&!k.d&&e.swT<=0&&e.vy>-90){e.vy=S.kick;e.swT=S.again;e.kickAt=t;if(!e.ghost){for(let i=0;i<3;i++)swimBubble(e.x-e.f*10+(Math.random()-.5)*16,e.y-14+i*3);if(e===me)sound('jump',{v:.3})}}k.jp=false;
      if(ph===0||(e.inv||0)>t&&!e.moved&&e.swT<-.3&&!k.d)e.vy+=clamp(Math.sin(t*2+(e.seed||0))*22-e.vy,-900*dt,900*dt); // 물이 막 찼을 때와 다시 시작한 직후에는 떠 있어요
      else e.vy=Math.min(e.vy+(k.d?S.dive:S.fall)*dt,k.d?S.sink:S.down)}
    e.x=W/2+clamp(swX(e)+e.vx*dt,-452,462);e.y+=e.vy*dt;swEdge(e)},
  hit:(e,m)=>swimHit(m,m.D,swX(e),swY(e),SWIM.r),
  pearls:m=>m.P.map(([s,y])=>[W/2+s-m.D,y-500]),
  tick(m,dt,t){const J=swJaw(m,m.D);if(J.warn&&!m.growl){m.growl=1;sound('bite',{v:.5});toast('초롱아귀가 덤벼듭니다! 앞으로 피하세요')}if(J.go&&m.growl===1){m.growl=2;quake=Math.max(quake,.35);sound('bite',{v:1})}if(!J.warn&&!J.go)m.growl=0;
    bubblesTick(dt)},
  /* 자동 플레이: 앞으로 1.5초를 헤아려 가장 안전한 높이로 가요 */
  wish(e,m){const S=SWIM,x=swX(e),y=swY(e),J=m.L.some(s=>m.D>s-LUNGE.warn&&m.D<s+LUNGE.snap+LUNGE.hold+30),v=S.v[miniLap(m.q,m.D)];if(e.bub)return{x:W/2+S.x,y:-460+250};
    const no=[...(e.u||(e===bot?'b':uid))].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0,own=[(no%5-2)*34,((no>>3)%5-2)*11]; // 저마다 조금 다른 길로 가야 서로 겹치지 않아요
    let tx=(J?-105:S.x-8)+own[0],ty=250,best=1e9;const nx=m.O.filter(o=>o.k==='p'&&o.s-m.D>x-50).sort((a,b)=>a.s-b.s)[0],pr=m.P.find(([s],i)=>!(m.bits>>i&1)&&s-m.D>x-10&&s-m.D<x+330),goal=(pr?pr[1]+14:nx?swSway(nx,nx.s-x):250)+own[1];
    const F=fighters().filter(o=>o!==e&&o.bub&&Math.abs(swX(o)-x)<400).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0],fx=F?clamp(swX(F),-440,250):0,fy=F?swY(F):0;
    /* 그 자리로 가려고 저었을 때의 움직임을 미리 흘려 봐요. press와 같은 버릇이에요 */
    const N={...m,q:m.q,O:m.O.filter(o=>{const X=o.k==='b'?swBiteX(o,m.D):o.s-m.D;return X>-520&&X<x+(o.k==='b'?900:520)})},cost=(X,Y)=>{let c=0,px=x,py=y,vx=e.vx,vy=e.vy,w=0;
      for(let u=.05;u<1.5;u+=.05){const d=m.D+v*u,dx=X-px,dy=Y-py;vx+=clamp((dx>16?1:dx<-16?-1:0)*S.run-vx,-S.acc*.05,S.acc*.05);w-=.05;const dn=dy>75;if(w<=0&&swKick(dy,vy)){vy=S.kick;w=.13}else vy=Math.min(vy+(dn?S.dive:S.fall)*.05,dn?S.sink:S.down);
        px+=vx*.05;py=clamp(py+vy*.05,S.top,S.bot);if(swimHit(N,d,px,py,S.r+7)){c+=900/(.2+u);if(u>.5)break}else if(swimHit(N,d,px,py,S.r+17))c+=40/(.2+u)}return c};
    for(const X of F?[tx,(tx+fx)/2,fx]:[tx,x])for(let Y=50;Y<=450;Y+=20){const c=cost(X,Y)+Math.abs(Y-goal)*(pr||nx&&nx.s-m.D-x<460?.9:.25)+Math.abs(Y-y)*.12+Math.abs(X-tx)*.1-(F?Math.max(0,420-Math.hypot(X-fx,Y-fy))*.9:0);if(c<best){best=c;tx=J?Math.max(X,-125):X;ty=Y}}
    return{x:W/2+tx,y:ty-460}},
  press(e,k,z){const dx=z.x-e.x,dy=z.y-e.y;k.l=dx<-16?1:0;k.r=dx>16?1:0;const t=now();k.d=dy>75?1:0;
    if(t-(e.pressAt||0)>.13&&swKick(dy,e.vy)){k.jp=true;e.pressAt=t}},
  draw:(t,dt)=>drawSwim(t,dt),flood:(n,L,T)=>drawFlood(n,L,T),free:()=>swFree()};
const swKick=(dy,vy)=>dy<14&&vy>-20+clamp(dy,-60,0)*2||dy<30&&vy>200; // 저을 때인지: 가려는 높이보다 낮고, 떠오르는 힘이 떨어졌을 때
function swEdge(e){const y=swY(e),S=SWIM;if(y<S.top){e.y=S.top-460;if(e.vy<0)e.vy=0}else if(y>S.bot){e.y=S.bot-460;if(e.vy>0)e.vy=0}}
/* 작은 물거품: 화면 장식이라 서로 나누지 않아요 */
const swBubs=[];const swimBubble=(x,y,r=2+Math.random()*4)=>{if(swBubs.length<60)swBubs.push({x,y,r,p:Math.random()*TAU,l:1.6})};
function bubblesTick(dt){const v=mini.ph===1?SWIM.v[mini.lap]||200:60;for(let i=swBubs.length;i--;){const b=swBubs[i];b.l-=dt;b.y-=(38+b.r*9)*dt;b.x-=v*.55*dt;if(b.l<=0||b.y<-505)swBubs.splice(i,1)}
  if(!calm)for(const e of fighters())if(Math.random()<dt*(e.bub?.6:1.6))swimBubble(e.x+(e.f||1)*12,e.y-62,1.5+Math.random()*2.5)}
