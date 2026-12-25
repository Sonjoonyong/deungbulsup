/* ===== 서리 숲의 미니게임: 눈사태를 피해 썰매 타기 =====
   썰매가 저절로 비탈을 내려가요. 점프로 바위와 갈라진 틈을 넘고, 아래를 눌러 숙여서 쓰러진 나무 밑을 지나요. 이동은 앞뒤로 조금.
   놀이판의 땅은 기울기 slope의 비탈에 잔물결을 더한 것이에요. 코스의 자리 s는 놀이판 가로 s-D에 있어요.
   눈사태는 왼쪽 끝에서 따라오다가 마지막 구간에서 덮쳐요. 선의 오른쪽으로 가면 피해요 */
const SLED={slope:.13,base:372,x:-215,laps:[0,6200,13500,22300],v:[330,382,430],wide:.12,run:250,tall:72,low:36,half:13,rest:-590,reach:-185,air:1950};
const SURGE={warn:360,snap:110,hold:90,back:330};
/* 땅의 잔물결: 굽는 그림과 셈이 같은 식을 써요 */
const SLWAVE=[[13,3,1.1],[5,7,2.4]],slWave=s=>SLWAVE.reduce((a,[h,n,p])=>a+h*Math.sin(s/(CH*2)*TAU*n+p),0);
const slY=(X,D)=>SLED.base+X*SLED.slope+slWave(D+X);
function sledCourse(r){
  const O=[],P=[],L=[],G=[];let s=0;const pearl=(s,h)=>P.push([s,h]),rock=s=>{O.push({k:'r',s,w:25,h:38,v:r()*3|0})},stump=s=>{O.push({k:'l',s,w:28,h:60,v:0})},log=s=>{O.push({k:'b',s,w:30,h:50,v:r()*2|0})},gap=(s,w)=>{G.push([s-w/2,s+w/2])},ball=s=>O.push({k:'s',s,w:26,h:52,ph:r()*TAU});
  /* 1구간: 뛰기, 숙이기, 틈을 하나씩 넉넉한 사이로 배워요 */
  s=880;rock(s);pearl(s,120);rock(s+=720);pearl(s,125);log(s+=760);pearl(s,24);rock(s+=640);log(s+=660);pearl(s,24);gap(s+=760,140);pearl(s,140);
  const A=r()<.5?['b','r']:['r','b'];for(const k of A){s+=640;k==='b'?log(s):rock(s);pearl(s,k==='b'?24:124)}
  /* 2구간: 이어지는 장애물과 뒤에서 굴러오는 눈덩이 */
  const mixUp=L=>{for(let i=L.length;--i>0;){const j=r()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L};
  s=SLED.laps[1]+520;for(const k of['r',...mixUp(['rb','g','l','br','s','gb','b','rr','l'])]){
    if(k==='r'){rock(s);pearl(s,124);s+=560}else if(k==='l'){stump(s);pearl(s,138);s+=590}else if(k==='b'){log(s);pearl(s,24);s+=560}
    else if(k==='g'){gap(s,180);pearl(s,146);s+=600}else if(k==='rb'){rock(s);log(s+440);pearl(s+440,24);s+=980}else if(k==='br'){log(s);rock(s+400);pearl(s+400,124);s+=960}
    else if(k==='gb'){gap(s,170);log(s+500);pearl(s,146);s+=1060}else if(k==='rr'){rock(s);rock(s+470);pearl(s+235,40);s+=1020}else{ball(s-60);pearl(s+240,120);s+=760}}
  /* 3구간: 더 빠르고, 눈사태가 세 번 덮쳐요 */
  s=SLED.laps[2]+560;for(const k of['rb',...mixUp(['g','L','br','sl','L','gb','rr','L','lb','g'])]){
    if(k==='L'){L.push(s+260);rock(s+90);pearl(s+90,124);s+=900}else if(k==='g'){gap(s,215);pearl(s,146);s+=640}
    else if(k==='rb'){rock(s);log(s+440);pearl(s+440,24);s+=980}else if(k==='br'){log(s);stump(s+430);pearl(s+430,138);s+=1010}
    else if(k==='gb'){gap(s,205);log(s+520);pearl(s,146);s+=1090}else if(k==='rr'){rock(s);stump(s+500);pearl(s+250,40);s+=1090}
    else if(k==='lb'){stump(s);log(s+470);pearl(s+470,24);s+=1040}else{ball(s-60);log(s+640);pearl(s+640,24);s+=1160}}
  const seed=r()*1e6|0,far=SLED.laps[3]-260;return{O:O.filter(o=>o.s<far),P:P.filter(p=>p[0]<far).slice(0,28),L:L.filter(s=>s<far-400),G:G.filter(q=>q[1]<far),seed}}
const slLap=s=>s<SLED.laps[1]?0:s<SLED.laps[2]?1:2,slBall=(o,D)=>-640+(D-o.s)*.92;
const slGap=(m,s)=>{for(const[a,b]of m.G)if(s>a&&s<b)return[a,b];return null};
/* 눈사태의 앞(가로)과 예고. warn=0~1이면 붉은 선, go=덮치는 중 */
function slFront(m,D){const S=SLED,Q=SURGE;for(const s of m.L){const d=D-s;if(d<-Q.warn||d>Q.snap+Q.hold+Q.back)continue;
    if(d<0){const u=(d+Q.warn)/Q.warn;return{x:lerp(S.rest,-480,u*u*(3-2*u)),warn:u,go:0}}
    if(d<Q.snap)return{x:lerp(-480,S.reach,1-(1-d/Q.snap)**2),warn:0,go:1};if(d<Q.snap+Q.hold)return{x:S.reach,warn:0,go:1};
    const u=(d-Q.snap-Q.hold)/Q.back;return{x:lerp(S.reach,S.rest,u*u),warn:0,go:0}}return{x:S.rest,warn:0,go:0}}
/* 가로 X, 땅에서 h만큼 뜬 키 H의 몸이 닿았는지. pad=여유 */
function slHit(m,D,X,h,H,pad=0){const S=SLED;
  if(slFront(m,D).x>X-14-pad)return'snow';const ez=1-S.wide*.6*miniEase(m,slLap(D));
  for(const o of m.O){const x=o.k==='s'?slBall(o,D):o.s-D,w=o.w*ez+S.half+pad;if(x<X-w||x>X+w)continue;
    if(o.k==='b'){if(h+H>o.h-pad*.3&&h<230)return'b'}else if(o.k==='s'){if(Math.hypot(x-X,(h-26)*.9)<o.w*ez+S.half+pad*.5&&h<54)return's'}else if(h<o.h*ez+pad*.4)return o.k}
  if(h<-26)return'g';return''}
MINIS[7]={k:'sled',n:'눈사태가 밀려옵니다!',d:'점프로 뛰어넘고, 아래로 숙이세요',c:'#dff2ff',go:'썰매 타기',gem:'눈꽃 불씨',win:'눈사태를 따돌렸습니다',laps:SLED.laps,
  v:SLED.v,back:['눈사태에 휩쓸렸습니다','중간 지점에서 다시 시작합니다','눈이 다음 지점까지 데려다줍니다'],
  set:sledCourse,
  start(e,i){const X=SLED.x+[0,-62,62,124,-118,180][i%6];e.x=W/2+X;e.y=slY(X,mini.D)-500;e.mg=1;e.cv=0;e.duck=0;e.mh2=0;e.mbuf=0},
  step(e,k,dt){const S=SLED,m=mini,D=m.D,X0=mnX(e),want=(k.r?1:0)-(k.l?1:0);
    if(e.bub){e.cv=(e.cv||0)+clamp(want*60-24-(e.cv||0),-300*dt,300*dt);const lo=Math.max(-452,slFront(m,D).x+62),X=clamp(X0+e.cv*dt,lo,440);e.x=W/2+X;e.y=slY(X,D)-500;e.vx=e.cv;e.vy=0;e.mh2=0;e.mg=1;k.jp=false;e.roll=(e.roll||0)+S.v[slLap(D)]*dt/38;return}
    /* 땅에서 뜬 높이(mh2)로 셈해서 비탈과 물결을 그대로 타요 */
    const x=clamp(X0+(e.cv=(e.cv||0)+clamp(want*S.run-(e.cv||0),-1500*dt,1500*dt))*dt,-452,440),over=slGap(m,D+x);let h=clamp(slY(X0,D)-mnY(e),-80,320);if(e.mg&&!over)h=0;
    e.mcoy=e.mg?.09:(e.mcoy||0)-dt;e.mbuf=k.jp?.13:(e.mbuf||0)-dt;k.jp=false;if(m.ph!==1)e.mbuf=0;
    if(e.mbuf>0&&e.mcoy>0){e.vy=-RULE.jump;e.mg=0;e.mbuf=e.mcoy=0;e.mhop=1;if(e===me)hopSound(1)}
    if(e.mg&&over&&m.ph===1&&(e.inv||0)<now()){e.mg=0;e.vy=60}
    if(!e.mg){if(!k.j&&e.vy<-260&&e.mhop)e.vy+=2600*dt;e.vy=Math.min(e.vy+(S.air+(k.d?2600:0))*dt,1000);h-=e.vy*dt;const safe=(e.inv||0)>now()||m.ph!==1;if(h<=0&&(safe||!over&&h>-24)){if(e.vy>300){slSpray(e.x,slY(x,D)-500,9);if(e===me)hopSound(0)}h=0;e.vy=0;e.mg=1;e.mhop=0}else h=Math.max(h,-70)}
    e.duck=(e.duck||0)+clamp((k.d?1:0)-(e.duck||0),-9*dt,14*dt);e.x=W/2+x;e.y=slY(x,D)-h-500;e.vx=e.cv;e.f=1;e.mh2=h;if(e.mg&&!calm&&Math.random()<dt*16)slSpray(e.x-26,e.y+2,1)},
  hit:(e,m)=>slHit(m,m.D,mnX(e),slY(mnX(e),m.D)-mnY(e),lerp(SLED.tall,SLED.low,e.duck||0)),
  pearls:m=>m.P.map(([s,h])=>[W/2+s-m.D,slY(s-m.D,m.D)-h-500]),
  tick(m,dt,t){const J=slFront(m,m.D);
    if(J.warn&&!m.growl){m.growl=1;sound('boom',{v:.6});toast('눈사태가 덮쳐 옵니다! 앞으로 피하세요')}if(J.go){if(m.growl===1){m.growl=2;quake=Math.max(quake,.5);sound('crumble')}quake=Math.max(quake,.18)}if(!J.warn&&!J.go)m.growl=0;
    for(const o of m.O)if(o.k==='s'&&!o.told&&m.D>o.s-330&&m.D<o.s){o.told=1;sound('roll',{v:.8})}
    slTick(m,dt)},
  /* 자동 플레이: 그대로 갈 때, 뛸 때, 숙일 때를 1.1초 앞까지 흘려 보고 가장 늦게 닿는 것을 골라요 */
  aim(e,m){const S=SLED,no=mgNo(e);let x=S.x+(no%7-3)*46;const J=slFront(m,m.D+120);if(J.warn||J.go)x=Math.max(x,-60+(no%4)*40);
    const F=fighters().filter(o=>o!==e&&o.bub).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];if(F&&!J.warn&&!J.go)x=mnX(F);return x},
  pilot(e,k,skill,dt){const S=SLED,m=mini,X=mnX(e),v=S.v[slLap(m.D)],z=e.slz??={t:0,x:X,late:0};z.t-=dt;if(z.t<=0){z.t=.12+(1-skill)*.5*Math.random();z.x=this.aim(e,m);z.late=(1-skill)*.42*(Math.random()+Math.random()-1)}const dx=z.x-X,late=z.late;k.l=dx<-14?1:0;k.r=dx>14?1:0;if(e.bub)return;if(!e.mg&&e.vy<0)k.j=1;
    const run=a=>{let h=e.mh2||0,vy=e.vy||0,on=e.mg;if(a==='j'&&on){vy=-RULE.jump;on=0}for(let u=.04;u<1.1;u+=.04){const D=m.D+v*u,over=slGap(m,D+X);if(on&&over){on=0;vy=60}if(!on){vy+=(S.air+(a==='d'?2600:0))*.04;h-=vy*.04;if(h<=0&&!over&&h>-30){h=0;on=1;vy=0}}if(slHit(m,D,X,h,a==='d'?S.low:S.tall,5))return u}return 9};
    const a=run('');if(a>.36+late){k.d=0;return}const j=e.mg?run('j'):-1,d=run('d');if(d>=j&&d>a)k.d=1;else if(j>a){k.jp=true;k.j=1}else if(d>a)k.d=1},
  draw:(t,dt)=>drawSled(t,dt),flood:(n,L,T)=>floodSled(n,L,T),free:()=>{slFree();miniFree()},rider:(e,n,t,lights)=>lights.push([e.x,e.y-44,e===me?200:150,COLORS[e.c]||COLORS[0],e===me?.7:.45])};
/* 눈보라: 화면 장식이라 서로 나누지 않아요 */
const slBits=[];const slSpray=(x,y,n)=>{for(let i=0;i<n&&slBits.length<70;i++)slBits.push({x:x+(Math.random()-.5)*20,y,vx:-60-Math.random()*150,vy:-40-Math.random()*(n>1?190:80),r:5+Math.random()*9,l:.7})};
function slTick(m,dt){for(let i=slBits.length;i--;){const b=slBits[i];b.l-=dt;if(b.l<=0){slBits.splice(i,1);continue}b.x+=(b.vx-120)*dt;b.y+=b.vy*dt;b.vy+=520*dt}}
