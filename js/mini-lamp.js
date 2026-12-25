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
  draw:(t,dt)=>drawLampRun(t,dt),flood:(n,L,T)=>drawDust(n,L,T,'#3a1712'),free:()=>miniFree()};
/* ----- 그림: 꺼진 숲의 어둠을 더 짙게 하고, 떠가는 등불의 빛 지도로 밝혀요 ----- */
function drawLampRun(t,dt){const m=mini,D=m.D,F=LMP.floor,v=m.ph===1?m.q.v[m.lap]:0,lx=lmX(m,D),R=lmR(m,D),ly=LMP.y+(calm?0:Math.sin(t*1.7)*9);miniRoom(t,dt,{way:D,gy:F,run:v,dim:.3,glow:.35,veil:'#0d0507',
  back(n,lights){miniScenery(F,D,lights,6);m.q.laps.forEach((s,i)=>{if(i)miniLine(s-D+lmX(m,s),D>=s-6,lights,60,F)});miniGround(F,D,m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]))},
  body(n,lights){miniGems(m,lights);
    for(const o of m.O){if(o.k==='w'){const X=wfX(o,D);if(Math.abs(X)>MV.x1+90)continue;miniMob('wolf'+Math.round(o.s),'wolf',X,F-Math.abs(Math.sin(D*.09))*7,o.dir);lights.push([W/2+X,F-545,190,'#ff8a4a',.8])}
      else{const Y=emY(o,D),X=emX(o,D);if(Y<-90||D>o.at+EMB.burn+20)continue;const k=D>o.at?clamp(1-(D-o.at)/(EMB.burn+20),0,1):1;if(D<=o.at){for(let i=0;i<4;i++)shine(g,'#ff8a3c',W/2+X+(i?Math.sin(t*20+i)*3:0),Y-500-i*15,17-i*3,.8-i*.17);oval(g,W/2+X,Y-500,7,8,'#ffd9a0')}else for(let i=0;i<4;i++){const u=(t*1.6+i*.27)%1;shine(g,i%2?'#ff8a3c':'#ffc46a',W/2+X+(i-1.5)*9,F-508-u*26,(16-u*9)*k,.8*(1-u))}lights.push([W/2+X,Y-506,120*k,'#ff9a5a',.75*k])}}
    /* 떠가는 등불 */
    const x=W/2+lx,y=ly-500;g.save();g.translate(x,y);g.rotate(calm?0:Math.sin(t*1.3)*.09);g.drawImage(lanternArt,-26,-38,52,76);g.restore();shine(g,'#ffcf7a',x,y+2,62,.8);if(!calm&&Math.random()<dt*7)bits.push({x:x+(Math.random()-.5)*24,y:y+20,vx:-v*.4,vy:-10-Math.random()*30,c:'#ffd9a0',l:.9});
    lights.push([x,y+90,R*1.52,'#ffdca0',1],[x,y+60,R*.98,'#ffcf8a',.5],[x,y+10,120,'#fff0c8',.9]);
    /* 어둠 속의 눈 */
    for(let i=0;i<7;i++){const X=((i*173+137-D*.5)%1240+1240)%1240-620,d=Math.abs(X-lx);if(d<R+60||calm&&i%2)continue;const b=Math.sin(t*.7+i*2.1);if(b<-.55)continue;const Y=F-548-(i%3)*34,a=clamp((d-R-60)/90,0,1)*.8;for(const s of[-1,1])shine(g,'#ff7a4a',W/2+X+s*7,Y,9,a);lights.push([W/2+X,Y,34,'#ff7a4a',.5*a])}},
  over(n,lights){miniPits(m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]),F);for(const o of m.O){if(o.k==='e'){const p=(D-(o.at-EMB.warn))/EMB.warn;if(p>0&&p<1){const u=clamp(p*1.25,0,1);miniEdgeRed(()=>g.ellipse(W/2+o.x+(o.at-D),F-499,30-9*u,4.4,0,0,TAU),.35+.5*u,1.7)}}else{const X=wfX(o,D);if(Math.abs(X)>=MV.x1+20&&Math.abs(X)<MV.x1+470&&X*o.dir<0)climbWarn(o.dir,F-34,1-(Math.abs(X)-MV.x1)/470,t)}}
    /* 빛이 닿는 끝: 바닥에 옅은 금빛 자락 */
    g.save();g.globalCompositeOperation='lighter';for(const s of[-1,1])shine(g,'#ffcf7a',W/2+lx+s*R,F-499,26,.45);g.restore();g.strokeStyle='#ffdc9a';g.lineWidth=1.3;g.globalAlpha=.4;g.beginPath();g.ellipse(W/2+lx,F-498,R,9,0,0,TAU);g.stroke();g.globalAlpha=1;
    for(const e of fighters()){const c=e===me||e===bot?e.cold||0:Math.abs(mnX(e)-lx)>R?.5:0;if(c>.05&&!e.bub){const u=clamp(c/LMP.grace,0,1);g.globalAlpha=.75*u;shine(g,'#120408',e.x,e.y-40,64,.9*u);g.globalAlpha=1;if(e===me)miniEdgeRed(()=>g.arc(e.x,e.y-42,46,-Math.PI/2,-Math.PI/2+TAU*u),.8,1.8)}}}})}
