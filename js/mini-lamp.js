/* ===== 꺼진 숲의 미니게임: 등불 곁에서 =====
   하늘이 어두워지고, 떠가는 등불 하나만 길을 밝혀요. 빛 밖에 오래 있으면 어둠에 갇혀요. 재가 떨어지고 재늑대가 달려와요 */
const LMP={floor:420,y:214,grace:.95};
const lmAmp=D=>lerp(70,232,clamp(D/3600,0,1)),lmX=(m,D)=>lmAmp(D)*(.6*Math.sin(D/250+m.a0)+.4*Math.sin(D/139+m.a1)),lmR=(m,D)=>lerp(232,178,clamp(D/5200,0,1))+16*Math.sin(D/120+m.a0);
/* 재늑대: s에서 가운데를 지나요. dir -1=오른쪽에서, 1=왼쪽에서 */
const wfX=(o,D)=>-o.dir*(o.s-D)*o.v,wfOn=(o,D)=>Math.abs(wfX(o,D))<620;
/* 떨어지는 불씨: at에 땅에 닿고, 그 자리에서 잠깐 타요. 땅과 함께 흘러요 */
const EMB={warn:150,drop:84,burn:70},emX=(o,D)=>o.x-(D-o.at),emY=(o,D)=>{const u=(D-(o.at-EMB.drop))/EMB.drop;return u<0?-99:u<1?lerp(-60,LMP.floor-8,u*u):LMP.floor-8};
function lampCourse(r){const O=[],P=[],G=[],m={a0:r()*TAU,a1:r()*TAU};const wolf=(s,dir,v=2.35)=>O.push({k:'w',s,dir,v}),ember=(at,x)=>O.push({k:'e',at,x:clamp(x,-430,430)}),gap=(s,w)=>G.push([s,w]),gem=(D,dx,y)=>P.push([D,clamp(lmX(m,D)+dx,-400,400),y]);
  let s=520;const put=(k,hard)=>{const X=lmX(m,s);if(k==='w'){wolf(s,r()<.5?1:-1,hard?2.6:2.2);gem(s,0,286);s+=250}else if(k==='g'){gap(s+X,112+r()*18);gem(s,0,290);s+=270}
    else if(k==='e'){for(let i=0;i<(hard?4:3);i++)ember(s+i*42,X+(i%2?-1:1)*(30+r()*120));gem(s+60,60*(r()<.5?-1:1),372);s+=270}else if(k==='W'){wolf(s,1,2.4);wolf(s+150,-1,2.4);gem(s+75,0,286);s+=360}
    else if(k==='ew'){ember(s-30,X-60);ember(s+10,X+70);wolf(s+110,r()<.5?1:-1,2.4);gem(s+110,0,290);s+=340}else if(k==='gw'){gap(s+X,110);wolf(s+190,-1,2.3);gem(s,0,290);s+=400}};
  const sh=(...b)=>{for(let i=b.length;--i>0;){const j=r()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}return b};
  for(const k of['w',...sh('g','e','w','g')])if(s<1650)put(k,0);s=2560;for(const k of['e',...sh('W','g','ew','w','gw')])if(s<4050)put(k,0);s=4960;for(const k of['w',...sh('W','ew','e','gw','W','g')])if(s<6750)put(k,1);
  return{...m,O,G,P:P.slice(0,28)}}
MINIS[3]={k:'lamp',n:'빛이 사라집니다!',d:'떠가는 등불 곁에서 떨어지지 마세요',c:'#ffce85',go:'등불 따라가기',gem:'불씨',win:'어둠을 빠져나왔습니다',laps:[0,2050,4450,7100],v:[150,165,178],wide:20,tall:.1,
  set:lampCourse,run:m=>m.ph===1?m.q.v[m.lap]:0,
  start(e,i){e.x=W/2+clamp(lmX(mini,mini.D||0)+[0,-44,44,-88,88,0][i%6],-420,420);e.y=LMP.floor-500;e.g=true;e.pf=0;e.cold=0},
  solid(m,D){const L=[];let a=-700;for(const[s,w]of m.G){const l=s-w/2-D,r=s+w/2-D;L.push(l-a>0?[(a+l)/2,LMP.floor,l-a,'f',1]:[a,9e3,0,'f',1]);a=r}L.push([(a+9e3)/2,LMP.floor,9e3-a,'f',1]);return L},
  bad(m,D,x,y,r){for(const o of m.O){if(o.k==='w'){const X=wfX(o,D);if(Math.abs(X)<620&&((X-x)/(38+r))**2+((LMP.floor-26-y)/(20+r))**2<1)return'wolf'}else{const Y=emY(o,D);if(Y<-90||D>o.at+EMB.burn)continue;if(Math.hypot(emX(o,D)-x,Y-y)<(D>o.at?14:17)+r)return'ember'}}return''},
  /* 빛 밖에 있으면 어둠이 차올라요. 돌아오면 두 배로 빨리 풀려요 */
  reach(e,m,dt){const out=(e.inv||0)<now()&&Math.abs(mnX(e)-lmX(m,m.D))>lmR(m,m.D);e.cold=clamp((e.cold||0)+(out?dt:-dt*2),0,9);return e.cold>LMP.grace?'dark':''},
  keep:(m,D,X)=>{const d=Math.abs(X-lmX(m,D)),R=lmR(m,D);return d>R?3:d>R-45?.5:0},
  goal(m,D,x){const p=m.P.find(([d],i)=>!(m.bits>>i&1)&&Math.abs(d-D)<70);return[p?p[1]:lmX(m,D+40),p?p[2]+36:LMP.floor]},
  /* 구슬은 등불이 지나가는 때에만 그 자리에 있어요 */
  pearls:m=>m.P.map(([d,x,y])=>[Math.abs(d-m.D)<230?W/2+x-(m.D-d)*.55:-9e4,y-500]),
  tick(m,dt,t){if(me.cold>.3&&!me.bub&&!m.chill){m.chill=1;sound('dim',{v:.6})}if(!(me.cold>0))m.chill=0;for(const o of m.O)if(o.k==='w'&&!o.cry&&wfX(o,m.D)*-o.dir<760&&wfX(o,m.D)*-o.dir>0){o.cry=1;sound('w_wolf',{v:.55,x:W/2-o.dir*400})}else if(o.k==='e'&&!o.hit&&m.D>=o.at&&m.D<o.at+40){o.hit=1;burst(W/2+emX(o,m.D),LMP.floor-508,'#ff9a5a',7);sound('ember_stop',{v:.4,x:W/2+emX(o,m.D)})}},
  draw:(t,dt)=>drawLampRun(t,dt),flood:(n,L,T)=>{if(mini.ph===0&&miniBakeOne()===0)LMBAKE().find(a=>!a.used&&a.c);miniVeil(n,L,T,'#a8482c','#0d0507')},free:()=>miniFree()};
