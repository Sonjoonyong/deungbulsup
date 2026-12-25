/* ===== 밤의 기운과 오늘의 숲 문 그림 =====
   밤의 기운은 하늘과 공기에서 보여요. 땅과 적보다 뒤에 그려서 싸움을 가리지 않아요.
   오늘의 숲 문에는 기운마다 보석이 하나씩 박혀 있고, 그날의 둘만 빛나요 */
const NIGHTHUE={moon:'#cfe0ff',wind:'#9ff0cf',dewy:'#7fdcff',gold:'#ffd25a',rush:'#c9f56a',seed:'#ffb066',storm:'#a9a4ff'};
/* ----- 기운마다 하나씩, 문에 다는 문양 ----- */
const NIGHTMARK={
  moon:q=>{oval(q,0,0,15,15,'#f6f8ff');for(const[x,y,r]of[[-5,-4,4],[5,3,5],[-3,8,2.6],[6,-7,2.2]])oval(q,x,y,r,r,'#b9c8ee')},
  wind:q=>{for(const d of['M-17 -5H5Q13 -5 12 -11Q10 -16 5 -13','M-15 2H12Q19 3 17 9Q14 13 10 10','M-12 9H1Q7 10 5 15Q2 18 -1 15'])ink(q,d,null,'#e6fff4',3.4)},
  dewy:q=>{ink(q,'M0 -18C8 -7 13 -1 13 5A13 12 0 0 1 -13 5C-13 -1 -8 -7 0 -18Z','#d8f6ff');ink(q,'M-6 4q1 7 7 8',null,'#5cb8e0',3)},
  gold:q=>{ink(q,'M-14 -6L-8 -14H8L14 -6 0 16Z','#fff0b0');ink(q,'M-14 -6H14M-8 -14L-4 -6 0 16 4 -6 8 -14',null,'#d6952a',1.8)},
  rush:q=>{for(const x of[-12,-1,10])ink(q,`M${x-3} -11L${x+7} 0L${x-3} 11`,null,'#fbffe0',4.2)},
  seed:q=>{ink(q,'M0 16V-2',null,'#fff2d8',3.4);ink(q,'M0 0Q-15 1 -15 -13Q0 -13 0 0ZM0 4Q14 4 15 -9Q1 -9 0 4Z','#fff2d8')},
  storm:q=>{q.save();q.translate(-3,4);q.rotate(.2);ink(q,star(5,12,5.2),'#f3f0ff');q.restore();for(const[x,y]of[[5,-5],[9,1],[1,-9]])ink(q,`M${x} ${y}l8 -8`,null,'#d8d4ff',2.6)}};
const markArt={};for(const k in NIGHTMARK)markArt[k]=fxArt(44,44,22,22,q=>{q.lineCap=q.lineJoin='round';NIGHTMARK[k](q)});
/* ----- 하늘과 공기 ----- */
let fullMoon;const moonTile=()=>fullMoon??=tile(320,320,q=>{q.translate(160,160);shine(q,'#dfe9ff',0,0,150,1);const d=q.createRadialGradient(-24,-28,8,0,0,86);d.addColorStop(0,'#ffffff');d.addColorStop(.6,'#e6eeff');d.addColorStop(1,'#a9bff0');oval(q,0,0,92,92,'#cfe0ff44');oval(q,0,0,82,82,d);const r=rngOf(12);for(let i=0;i<14;i++){const a=r()*TAU,e=62*Math.sqrt(r()),s=5+r()*14;oval(q,Math.cos(a)*e,Math.sin(a)*e,s,s*.86,'#8fa8dc3c')}q.strokeStyle='#e6eeff66';q.lineWidth=2;for(const R of[106,128]){q.beginPath();q.arc(0,0,R,0,TAU);q.stroke()}});
/* 하늘의 달은 screen.js가 orbArt에서 꺼내 그려요. 보름달 밤에는 어느 지역에서나 큰 보름달이 떠요 */
for(const z of[1,2,3]){const o=orbArt[z];Object.defineProperty(orbArt,z,{get:()=>omen('moon')?moonTile():o})}
const gustArt=fxArt(260,70,130,35,q=>{q.lineCap='round';for(const[d,w]of[['M-120 6Q-40 -14 40 2T96 -4Q118 -10 112 -22Q104 -32 94 -22',3.4],['M-80 20Q-10 4 60 16T104 18',2.2],['M-100 -10Q-50 -24 10 -14',1.8]]){const m=q.createLinearGradient(-120,0,120,0);m.addColorStop(0,'#dffff000');m.addColorStop(.5,'#dffff0');m.addColorStop(1,'#ffffff');q.strokeStyle=m;q.lineWidth=w;q.stroke(new Path2D(d))}});
const leafBit=fxArt(26,16,13,8,q=>{ink(q,'M-11 0Q-3 -9 11 0Q-2 8 -11 0Z','#bff2a0','#2c7a5c',1.4);ink(q,'M-9 0H8',null,'#2c7a5c',1)});
const dewBit=fxArt(20,26,10,14,q=>{shine(q,'#9fe8ff',0,2,10,.9);ink(q,'M0 -10C4 -4 6 0 6 3A6 5.6 0 0 1 -6 3C-6 0 -4 -4 0 -10Z','#c9f4ff','#4aa8d0',1);oval(q,-2,3,1.5,2,'#fff')});
const goldBit=fxArt(28,28,14,14,q=>{shine(q,'#ffb020',0,0,14,1);shine(q,'#ffb020',0,0,11,1);ink(q,'M0 -7.5L5 0 0 7.5 -5 0Z','#ffe06a','#fff8d0',1)});
/* 분홍과 빨강은 적의 공격 색이라 쓰지 않아요 */
const dashBit=fxArt(84,20,70,10,q=>{const m=q.createLinearGradient(-68,0,4,0);m.addColorStop(0,'#9be04000');m.addColorStop(1,'#d6f58a');ink(q,'M-68 0Q-20 -6 2 -4.4V4.4Q-20 6 -68 0Z',m);shine(q,'#a8e04a',0,0,10,1);shine(q,'#a8e04a',0,0,10,1);oval(q,0,0,3,3,'#fff')});
const wishArt=fxArt(64,72,32,38,q=>{shine(q,'#ffa84a',0,2,32,.9);ink(q,'M-13 14Q-19 -8 -11 -19Q0 -25 11 -19Q19 -8 13 14Q0 18 -13 14Z',grad(q,-22,16,'#ff9a5a','#ffc46a','#fff2b8'),'#8a4a2a',1.4);ink(q,'M-5 15Q-8 -6 -4 -21M5 15Q8 -6 4 -21',null,'#c9743a88',1.2);oval(q,0,15,10,2.6,'#fffbe0')});
const farStar=fxArt(120,16,112,8,q=>{const m=q.createLinearGradient(-110,0,0,0);m.addColorStop(0,'#c9c4ff00');m.addColorStop(1,'#ffffff');ink(q,'M-110 0Q-30 -2.4 0 -1.8V1.8Q-30 2.4 -110 0Z',m);shine(q,'#d8d4ff',0,0,7,1)});
/* 빛나는 것은 숲에 어둠이 깔린 다음(late)에 그려야 또렷해요. 그때는 땅에 가려지지 않으니 땅속은 건너뛰어요 */
const aloft=(x,y,L,T)=>y+T<ground(clamp(x+L,0,W))-8;
/* 화면 너비 안에서 끝없이 도는 자리. p는 멀수록 작아요 */
const drift=(N,seed,L,p,v,f)=>{const r=rngOf(seed),span=vw+300;for(let i=0;i<N;i++){const s=r(),a=r(),b=r(),x=a*span-L*(p+s*.15)+v*(.7+s*.6);f(((x%span)+span)%span-150,b,s,i)}};
const nightPut=(a,x,y,s,r,al)=>{g.save();g.globalAlpha=al;g.translate(x,y);if(r)g.rotate(r);g.scale(s,s);put2(a);g.restore()};
const wrap1=v=>v-Math.floor(v),fade1=(u,e)=>Math.min(1,u/e,(1-u)/e);
const NIGHTAIR={},NIGHTGLOW={};
Object.assign(NIGHTGLOW,{
  moon(n,L,T,m){const x=vw*.5-(cam.x-W/2)*.06+vw*.12,y=land.zone>1?-T*.36:-T-250;g.globalCompositeOperation='lighter';shine(g,'#a9c4ff',x,y,230,.42);
    if(quality>=.6)for(const[o,a,w]of[[-52,-210,46],[-4,-20,70],[50,200,40]]){const d=g.createLinearGradient(0,y,0,vh*.7);d.addColorStop(0,'#dce8ff00');d.addColorStop(.45,'#dce8ff');d.addColorStop(1,'#dce8ff00');g.globalAlpha=.2+(calm?0:.03*Math.sin(n*.6+a));g.fillStyle=d;g.beginPath();g.moveTo(x+o-20,y);g.lineTo(x+o+20,y);g.lineTo(x+a+w,vh*.7);g.lineTo(x+a-w,vh*.7);g.fill()}
    g.globalCompositeOperation='source-over'},
  dewy(n,L,T,m){const t=calm?n*.2:n;
    drift(22*m,47,L,.6,0,(x,b,s)=>{const u=wrap1(b+t*(.07+s*.05));if(aloft(x,u*vh*.85,L,T))nightPut(dewBit,x,u*vh*.85,.7+s*.7,0,.95*fade1(u,.12))})},
  gold(n,L,T,m){const t=calm?n*.2:n;drift(32*m,53,L,.5,0,(x,b,s,i)=>{const u=wrap1(b+t*(.035+s*.03)),k=calm?.8:.55+.45*Math.sin(t*3+i*2);if(aloft(x,u*vh*.85,L,T))nightPut(goldBit,x+Math.sin(t*.9+i)*24,u*vh*.85,.8+s*.9,Math.sin(t+i)*.6,k*fade1(u,.1))})},
  rush(n,L,T,m){const t=calm?n*.12:n;drift(15*m,59,L,.5,0,(x,b,s,i)=>{const w=1.6+s*1.4,u=wrap1(b+t/w),f=i%2?1:-1,a=-.5+Math.cos(u*7+i)*.55;g.save();g.translate(x+f*(u-.5)*420,vh*(.52-.42*wrap1(b*7))-u*70-Math.sin(u*7+i)*26);g.scale(f,1);nightPut(dashBit,0,0,.75+s*.6,a,.95*fade1(u,.25));g.restore()})},
  storm(n,L,T,m){const t=calm?0:n;drift(16*m,67,L,.05,0,(x,b,s,i)=>{g.globalAlpha=.55+.4*Math.sin(t*2+i*2.1);glint(g,x,b*vh*.46,6+s*8)});
    if(!calm)for(let i=0;i<2;i++){const v=n/2.6+i*.5,k=Math.floor(v),u=(v-k)*2.6;if(u>.8)continue;const r=rngOf(k*13+i*7+1);nightPut(farStar,r()*vw+u*230,vh*(.02+r()*.22)+u*90,.7,.37,Math.sin(u/.8*Math.PI)*.9)}
    g.globalAlpha=1}});
const wishes=(n,L,m,f)=>{const t=calm?n*.2:n;drift(9*m,61,L,.25,t*5,(x,b,s,i)=>{const u=wrap1(b+t*(.012+s*.012));f(x+Math.sin(t*.5+i)*10,vh*(.78-u*.86),.45+s*.6,calm?0:Math.sin(t*.8+i)*.08,.95*fade1(u,.12))})};
NIGHTGLOW.seed=(n,L,T,m)=>{g.globalCompositeOperation='lighter';wishes(n,L,m,(x,y,s,a,k)=>shine(g,'#ff9a3c',x,y,46*s,.6*k));g.globalCompositeOperation='source-over'};
Object.assign(NIGHTAIR,{
  wind(n,L,T,m){const t=calm?n*.1:n;drift(4*m,41,L,.4,t*300,(x,b,s,i)=>nightPut(gustArt,x,vh*(.08+.56*wrap1(b+i*.27)),.8+s*.7,-.04,.62*fade1(clamp((x+150)/(vw+300),0,1),.25)));
    drift(11*m,43,L,.55,t*230,(x,b,s,i)=>nightPut(leafBit,x,vh*(.05+.68*b)+Math.sin(t*2.2+i*1.7)*26,.7+s*.6,t*3*(.5+s)+i,.95))},
  seed(n,L,T,m){wishes(n,L,m,(...q)=>nightPut(wishArt,...q))}});
/* 방의 빛이 따로 없는 방은 두 기운의 색으로 물들여요. 화면을 채우는 그림은 방마다 하나까지만 */
function drawOmens(n,late){
  if(camp()||!(R.seed>0))return;const O=omensOf(R.seed),M=g.getTransform(),K=M.a,L=-M.e/K,T=-M.f/K,m=(R.k==='boss'?.6:1)*(quality<.6?.6:1);
  g.save();g.setTransform(K,0,0,K,0,0);
  if(!late&&!ROOMLIGHT[land.zone]?.[(stepOf(R.d)-1)%3]&&R.k!=='boss'){const a=NIGHTHUE[O[0].k],b=NIGHTHUE[(O[1]||O[0]).k],d=g.createLinearGradient(0,0,0,vh*.7);d.addColorStop(0,a);d.addColorStop(.45,b+'80');d.addColorStop(1,b+'00');g.globalCompositeOperation='lighter';g.globalAlpha=.2;g.fillStyle=d;g.fillRect(0,0,vw,vh*.7);g.globalCompositeOperation='source-over'}
  for(const o of O)(late?NIGHTGLOW:NIGHTAIR)[o.k]?.(n,L,T,m);
  g.restore()}
/* ----- 오늘의 숲 문: 해와 달이 만나는 둥근 돌문 ----- */
const RINGY=-80,gemAt=i=>{const a=Math.PI*(1.06+i*.147);return[Math.cos(a)*68,RINGY+Math.sin(a)*68]};
const dayDoor=art2(210,200,105,184,q=>{
  /* 돌계단 */
  for(const[w,y,h]of[[88,6,12],[66,-5,11]])ink(q,`M${-w} ${y}L${-w+5} ${y-h}H${w-5}L${w} ${y}Q0 ${y+5} ${-w} ${y}Z`,grad(q,y-h,y+3,'#8f9dc0','#4a527e'),'#141735',2.4);
  /* 바깥 고리: 왼쪽은 해, 오른쪽은 달 */
  const c=q.createLinearGradient(-80,0,80,0);c.addColorStop(0,'#ffcf6a');c.addColorStop(.42,'#e8964a');c.addColorStop(.58,'#6a66c4');c.addColorStop(1,'#b9ccff');
  const ring=(R,w,s)=>{q.beginPath();q.arc(0,RINGY,R,0,TAU);q.lineWidth=w;q.strokeStyle=s;q.stroke()};
  for(let i=0;i<9;i++){const a=Math.PI*(.62+i*.095);q.save();q.translate(Math.cos(a)*82,RINGY+Math.sin(a)*82);q.rotate(a+Math.PI/2);ink(q,`M-7 3Q-2 ${i%2?-9:-15} 0 ${i%2?-12:-19}Q2 ${i%2?-9:-15} 7 3Z`,'#ffdf8a','#7a4218',1.8);q.restore()}
  ink(q,`M8 ${RINGY-87}A87 87 0 0 1 40 ${RINGY+79}A98 98 0 0 0 8 ${RINGY-87}Z`,'#dfe8ff','#2a2c68',1.8);
  ring(68,30,'#141735');ring(68,25,c);ring(78,2,'#fff6d855');ring(57.5,3,'#14173599');
  /* 돌이 이어진 금 */
  for(let i=0;i<14;i++){const a=i/14*TAU+.1;if(Math.sin(a)<-.12)continue;ink(q,`M${Math.cos(a)*58} ${RINGY+Math.sin(a)*58}L${Math.cos(a)*79} ${RINGY+Math.sin(a)*79}`,null,'#14173566',1.6)}
  /* 아직 잠든 보석 일곱 */
  OMENS.forEach((o,i)=>{const[x,y]=gemAt(i);oval(q,x,y,11.5,11.5,'#141735');oval(q,x,y,9.4,9.4,'#39406e');q.save();q.translate(x,y);q.scale(.4,.4);q.globalAlpha=.4;q.lineCap=q.lineJoin='round';NIGHTMARK[o.k](q);q.restore()});
  /* 발치 */
  for(const e of[-1,1]){rockAt(q,e*74,8,17,17,'#7a86b0','#3c4270');mossOn(q,e*74,-7,9)}
  for(const[x,h,a]of[[-84,22,-.5],[-66,18,.4],[66,19,-.4],[85,23,.5]])sprig(q,x,6,h,a,'#2c8a6c','#a8eca0')});
function drawDayDoor(q,n,here){
  const y=ground(q.x),t=calm?0:n,O=omensOf(DAY0+today()),C=O.map(o=>NIGHTHUE[o.k]);g.save();g.translate(q.x,y+4);
  shine(g,C[0],-34,RINGY,(here?140:112)+6*Math.sin(t*2.2),here?.95:.7);shine(g,C[1],34,RINGY,(here?140:112)+6*Math.sin(t*2.2+2),here?.95:.7);
  /* 문 너머: 두 기운이 반씩 맞물려 돌아요 */
  g.save();g.beginPath();g.arc(0,RINGY,56,0,TAU);g.clip();g.fillStyle='#0c1034';g.fillRect(-58,RINGY-58,116,116);g.save();g.translate(0,RINGY);g.rotate(Math.sin(t*.35)*.22-.32);
  for(const s of[0,1]){g.save();g.rotate(s*Math.PI);g.globalAlpha=.5;g.fillStyle=C[s];g.beginPath();g.arc(0,0,57,Math.PI*.5,Math.PI*1.5);g.arc(0,-28.5,28.5,-Math.PI/2,Math.PI/2);g.arc(0,28.5,28.5,-Math.PI/2,Math.PI/2,true);g.fill();g.restore()}
  g.restore();for(let i=0;i<8;i++){const u=wrap1(n*.16+i/8);g.globalAlpha=calm?.6:Math.sin(u*Math.PI)*.9;glint(g,Math.sin(i*2.4+u*2)*46,RINGY+48-u*100,3+i%3*2)}g.globalAlpha=1;g.restore();
  put2(dayDoor);
  /* 그날의 두 보석과 큰 문양 */
  O.forEach((o,i)=>{const[x,Y]=gemAt(OMENS.indexOf(o)),f=.85+.15*Math.sin(t*3+i*2);shine(g,C[i],x,Y,30*f,1);oval(g,x,Y,10,10,mix(C[i],'#141735',.35));nightPut(markArt[o.k],x,Y,.46,0,1);
    const X=i?25:-25,V=RINGY+(i?10:-10)+Math.sin(t*1.6+i*2.4)*3,s=(here?1.22:1.08)+(here?.05*Math.sin(t*5):0);oval(g,X,V,22*s,22*s,'#0c1034b0');shine(g,C[i],X,V,34*s,.75);nightPut(markArt[o.k],X,V,s*.98,0,1)});
  g.restore();return[q.x,y+RINGY,200,mix(C[0],'#ffffff',.2).replace(/rgb\((.*)\)/,(m,v)=>'#'+v.split(',').map(k=>(+k).toString(16).padStart(2,'0')).join('')),.85]}
