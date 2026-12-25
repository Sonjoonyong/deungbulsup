/* ===== 별이 지는 언덕의 미니게임: 떨어지는 별을 밟고 하늘 건너기 =====
   하늘에서 별이 하나씩 떨어져 와 멈추면 그 별을 밟고 건너가요. 밟은 별은 조금 뒤 꺼졌다가 한참 뒤에 다시 켜져요.
   땅(별이 박힌 바위섬)은 시작한 곳과 중간 지점에만 있어요. 떨어지면 갇히고, 친구가 닿으면 풀려요.
   별은 [코스 자리, 높이, 너비, 흔들림]. 누가 언제 밟았는지(m.lit[i]=밟힌 때의 D)는 mg 소식으로 나눠요 */
const STEP8={x:-190,laps:[0,2750,6150,10250],v:[140,166,190],fade:[1.9,1.75,1.65],each:.14,back:2.6,come:300,wide:.1,rest:-640,reach:-250,moth:{warn:230,snap:60,hold:70,back:220}};
function starCourse(r){
  const O=[],P=[],C=[],L=[],S=STEP8;let s=0,y=330;const star=(s,y,w,sw=0)=>{O.push({s,y,w,sw,ph:r()*TAU,k:'s',v:r()*3|0})},pearl=(s,y)=>P.push([s,y]),isle=(s,w)=>O.push({s,y:392,w,sw:0,ph:0,k:'i',v:0});
  const go=(gap,up,w,sw)=>{const y1=clamp(y+up,205,405);s+=gap-Math.max(0,y-y1-40)*.55;y=y1;star(s,y,w,sw);return s};
  /* 1구간: 넓고 가까운 별로 배워요 */
  isle(-150,760);s=230;y=372;let d=1;for(let i=0;s<S.laps[1]-520;i++){go(i?165+r()*20:120,(r()<.6?-1:1)*(18+r()*44),116-i*1.4);if(i%2)pearl(s,y-52);if(i%4===2)star(s+60,clamp(y-104,150,300),96)}
  const mid=(l)=>{s=S.laps[l]+S.x-250;go(0,0,104);isle(S.laps[l]+S.x+90,470);s=S.laps[l]+S.x+325;y=392;go(118,-18,112)};
  /* 2구간: 오르내리는 별, 가로질러 나는 별똥별 */
  mid(1);for(let i=0;s<S.laps[2]-560;i++){const mv=i%3===1;go(158+r()*20,(r()<.55?-1:1)*(26+r()*46),mv?106:98,mv?28:0);pearl(s,y-(mv?64:52));if(i%4===3){star(s-40,clamp(y-108,140,290),88)}if(i%3===2)C.push([s+90,y-46-r()*50])}
  /* 3구간: 작은 별, 별똥별 무리, 별 먹는 나방 */
  mid(2);const moth=[3,8,14];for(let i=0;s<S.laps[3]-420;i++){const mv=i%4===2;go(158+r()*22,(r()<.5?-1:1)*(28+r()*50),mv?98:90,mv?34:0);if(i%2===0)pearl(s,y-(mv?72:52));if(i%5===4)star(s-30,clamp(y-110,130,280),84);if(moth.includes(i))L.push(s+40);else if(i%2)C.push([s+80,y-40-r()*70])}
  s=S.laps[3]+S.x-230;star(s,360,110);isle(S.laps[3]+S.x+220,640);
  return{O,P:P.slice(0,28),C,L,lit:{},mgSeq:0}}
const stLap=s=>s<STEP8.laps[1]+STEP8.x?0:s<STEP8.laps[2]+STEP8.x?1:2;
/* 여럿일수록 별이 오래 버텨요 */
const stFade=(m,o)=>{const l=stLap(o.s),v=STEP8.v[l];return(STEP8.fade[l]+STEP8.each*(Math.max(1,R.n|0)-1)+.12*miniEase(m,l))*v},stBack=o=>STEP8.back*STEP8.v[stLap(o.s)];
/* 별 하나의 지금: on=밟을 수 있는지, u=떨어져 오는 정도(1이면 멈춤), hot=밟혀서 꺼져 가는 정도 0~1, off=꺼진 뒤 다시 켜지는 정도 */
function stAt(m,o,i,D){const u=clamp((o.s-D-250)/STEP8.come,0,1),d=m.lit[i],a=d===undefined?-1:D-d,f=stFade(m,o),b=stBack(o);let hot=0,off=0;if(o.k==='s'&&a>=0){if(a<f)hot=a/f;else if(a<f+b)off=(a-f)/b||.001}
  return{x:o.s-D,y:o.y+(o.sw?Math.sin(D/88+o.ph)*o.sw:0)+hot*hot*22,on:u<=0&&!off,u:1-u,hot,off}}
const stLit=(m,i,D)=>{const o=m.O[i],d=m.lit[i];if(!o||o.k!=='s')return;if(d===undefined||D-d>stFade(m,o)+stBack(o)*.9||D<d&&d-D<stFade(m,o)){m.lit[i]=D;return 1}};
const COMET8={warn:330,v:2.9},stComet=(c,D)=>(c[0]-D)*COMET8.v+STEP8.x*(1-COMET8.v); // 만나는 자리에서 사람과 겹치게
/* 별 먹는 나방의 앞(가로) */
function stMoth(m,D){const S=STEP8,Q=S.moth;for(const s of m.L){const d=D-s-S.x;if(d<-Q.warn||d>Q.snap+Q.hold+Q.back)continue;
    if(d<0){const u=(d+Q.warn)/Q.warn;return{x:lerp(S.rest,-490,u*u*(3-2*u)),warn:u,go:0,u}}
    if(d<Q.snap)return{x:lerp(-490,S.reach,1-(1-d/Q.snap)**2),warn:0,go:1,u:d/Q.snap};if(d<Q.snap+Q.hold)return{x:S.reach,warn:0,go:1,u:1};
    const u=(d-Q.snap-Q.hold)/Q.back;return{x:lerp(S.reach,S.rest,u*u),warn:0,go:0,u:1-u}}return{x:S.rest,warn:0,go:0,u:0}}
MINIS[8]={k:'star',n:'별이 떨어집니다!',d:'별을 밟고 하늘을 건너세요. 밟은 별은 곧 꺼집니다',c:'#ffe08a',go:'별 밟고 건너기',gem:'별빛 구슬',win:'별을 밟고 하늘을 지나왔습니다',laps:STEP8.laps,v:STEP8.v,wide:30,
  back:['별빛이 모두 꺼졌습니다','중간 지점에서 다시 시작합니다','별빛이 다음 지점까지 데려다줍니다'],set:starCourse,lo:m=>stMoth(m,m.D).x+80,
  start(e,i){e.x=W/2+STEP8.x+[0,-56,56,112,-112,168][i%6];e.y=392-500;e.g=true;e.pf=-1;e.pD=undefined;e.hov=0},
  solid:(m,D)=>m.O.map((o,i)=>{if(Math.abs(o.s-D)>900+o.w)return[o.s-D,9999,0,'b'];const q=stAt(m,o,i,D);return[q.x,q.on?q.y:9999,o.w,o.k==='i'?'f':'b']}),
  bad(m,D,x,y,r){for(const c of m.C){const X=stComet(c,D);if(Math.abs(X-x)<r+15&&Math.abs(c[1]-y)<r+13)return'c'}return stMoth(m,D).x>x-r?'moth':''},
  pearls:m=>m.P.map(([s,y])=>[W/2+s-m.D,y-500]),
  news:m=>{const L=[];for(const i in m.lit)if(m.D-m.lit[i]<stFade(m,m.O[i])+stBack(m.O[i])&&L.length<12)L.push(+i,Math.round(m.lit[i]));return L.length?L:undefined},
  hear(v,m){if(!Array.isArray(v))return;for(let i=0;i+1<v.length&&i<24;i+=2){const k=num(v[i],0,m.O.length-1)|0,d=num(v[i+1],-500,99999),o=m.O[k],was=m.lit[k];if(o?.k!=='s'||Math.abs(d-m.D)>1500)continue;if(was===undefined||d-was>stFade(m,o)+stBack(o)*.8||d<was&&was-d<stFade(m,o))m.lit[k]=d}},
  tick(m,dt,t){mgFresh(m,m=>{m.lit={}});if(m.ph!==1)return;
    for(const e of mineL()){if(e.wasB&&!e.bub)e.hov=t+1.5;e.wasB=e.bub;
      /* 풀려난 뒤에는 잠깐 별빛에 떠 있어서, 다음 별을 보고 뛸 수 있어요 */
      if(e.hov>t){if(e.g||e.hop)e.hov=0;else if(e.vy>-60){e.vy=Math.min(e.vy,18);e.coy=.1}}
      if(e.g&&e.pf>=0&&m.O[e.pf]?.k==='s'&&stLit(m,e.pf,m.D)){me.acted=1;if(e===me)chime(e.pf%6,.45)}}
    m.O.forEach((o,i)=>{const d=o.s-m.D;if(o.k==='s'&&!o.told&&d<250){o.told=1;if(d>200&&Math.abs(d)<400&&i%2)sound('starhit',{v:.25,x:W/2+d})}});
    const J=stMoth(m,m.D);if(J.warn&&!m.growl){m.growl=1;sound('gas',{v:.6});toast('별 먹는 나방이 옵니다! 앞으로 피하세요')}if(J.go&&m.growl===1){m.growl=2;quake=Math.max(quake,.3);sound('bite',{v:.9})}if(!J.warn&&!J.go)m.growl=0},
  /* 자동 플레이가 갈 자리: 지금보다 앞의, 밟을 수 있는 별 */
  goal(m,D,x,y){const J=stMoth(m,D),want=J.warn||J.go?-10:-70;let best=1e9,to=[want,330];m.O.forEach((o,i)=>{const q=stAt(m,o,i,D);if(!q.on||q.hot>.6||Math.abs(q.x)>560)return;const X=clamp(want,q.x-o.w/2+12,q.x+o.w/2-12),c=Math.abs(X-want)+Math.abs(q.y-y)*.1+q.hot*190;if(c<best){best=c;to=[X,q.y]}});return to},
  /* 허공 위에 오래 있는 것을 싫어해요 */
  need(m,X,Y,s){if(s.g)return(m.O[s.pf]?.k==='i'?0:0)-60;return Y>430?240:40},
  draw:(t,dt)=>drawStars8(t,dt),flood:(n,L,T)=>floodStars(n,L,T),free:()=>miniFree()};
