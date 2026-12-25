/* ===== 헤엄치기의 그림 =====
   안개 호수 방의 하늘과 달, 물에 잠긴 마을, 갈대, 땅을 그대로 두고(js/art-mini.js) 그 위에 물을 채워요.
   기둥은 이 호수의 돌등과 말뚝, 지나가는 적은 물그림자와 초롱아귀 그림 그대로예요 */
const SWSTONE=['#8c9a9c','#55676e','#27363f'],SWLAMP='#ffd48a';
/* 이름 → [너비, 높이, 그리기, 입체감, 해상도의 몫] */
const SWART={
  jelly:[84,64,q=>{q.translate(42,40);const bell=new Path2D('M-31 7C-35 -43 35 -43 31 7Q25 13 18 8Q12 13.5 6 9Q0 14 -6 9Q-12 13.5 -18 8Q-25 13 -31 7Z');q.save();q.clip(bell);
    const d=q.createRadialGradient(-9,-20,3,0,-4,40);d.addColorStop(0,'rgba(232,250,250,.95)');d.addColorStop(.3,'rgba(150,205,214,.82)');d.addColorStop(.72,'rgba(70,128,150,.72)');d.addColorStop(1,'rgba(36,84,108,.86)');q.fillStyle=d;q.fillRect(-42,-40,84,64);
    /* 안쪽 갓과 결 */
    const e=q.createRadialGradient(0,2,2,0,-2,24);e.addColorStop(0,'rgba(255,232,186,.75)');e.addColorStop(.45,'rgba(214,226,206,.35)');e.addColorStop(1,'rgba(160,220,226,0)');q.fillStyle=e;q.fillRect(-42,-40,84,64);
    const r=rngOf(5);for(let i=0;i<13;i++){const x=-28+i*4.7,k=x/31;q.strokeStyle=i%2?'rgba(18,62,84,.2)':'rgba(226,250,250,.17)';q.lineWidth=1.4+r()*1.8;q.beginPath();q.moveTo(x,12);q.quadraticCurveTo(x*1.04,-16,k*9,-31);q.stroke()}
    for(let i=0;i<16;i++){const a=r()*TAU,l=r()*22;oval(q,Math.cos(a)*l*1.1,-12+Math.sin(a)*l*.7,.7+r()*1.3,.6+r(),'rgba(236,252,248,.4)')}
    q.fillStyle=grad(q,-4,14,'rgba(10,46,66,0)','rgba(10,46,66,.5)');q.fillRect(-42,-4,84,20);q.restore();
    /* 달빛을 받은 윗가장자리는 번지듯이 */
    for(const[w,al]of[[5,.1],[2.6,.2],[1.1,.5]]){q.strokeStyle=`rgba(222,248,244,${al})`;q.lineWidth=w;q.beginPath();q.moveTo(-29,-6);q.bezierCurveTo(-25,-34,4,-36,17,-25);q.stroke()}
    for(const[w,al]of[[2.6,.1],[.8,.66]]){q.globalAlpha=al;ink(q,'M-31 7Q-25 13 -18 8Q-12 13.5 -6 9Q0 14 6 9Q12 13.5 18 8Q25 13 31 7',null,DNG,w)}q.globalAlpha=1},0,1.3],
  /* 가시 성게: 이 지역 적들처럼 어두운 몸에 푸른 테두리 빛 */
  mine:[84,84,q=>{q.translate(42,42);const r=rngOf(3);for(let i=0;i<30;i++){const a=i/30*TAU+(r()-.5)*.14,l=i%2?33:26+r()*4,x=Math.cos(a),y=Math.sin(a);ink(q,`M${x*11-y*2.4} ${y*11+x*2.4}L${x*l} ${y*l} ${x*11+y*2.4} ${y*11-x*2.4}Z`,i%2?'#33445a':'#1e2b3f')}const d=q.createRadialGradient(-6,-7,2,0,0,18);d.addColorStop(0,'#6c86a0');d.addColorStop(.45,'#344a62');d.addColorStop(1,'#111c2c');q.fillStyle=d;q.beginPath();q.arc(0,0,17,0,TAU);q.fill();for(let i=0;i<14;i++){const a=i*2.4,l=3+i*.85;oval(q,Math.cos(a)*l,Math.sin(a)*l,1.5,1.5,'#0b1422')}},{lit:'#bfe0f4',dark:'#5a6a80',gray:.1,brush:.9},1.2]};
const swPillar=(v,up)=>[104,480,q=>{q.translate(52,up?6:474);q.save();q.scale(1,up?1:-1);const r=rngOf(60+v),H=470,[A,B,C]=SWSTONE,side=q.createLinearGradient(-38,0,38,0);
  if(v===1){ /* 밧줄로 묶은 통나무 말뚝 */
    for(const[x,w,t]of[[-24,15,11],[24,15,9],[0,18,0]]){const k=q.createLinearGradient(x-w,0,x+w,0);k.addColorStop(0,'#a58f76');k.addColorStop(.35,'#6f5d50');k.addColorStop(1,'#2d2a30');q.fillStyle=k;q.beginPath();q.moveTo(x-w,H);q.lineTo(x-w,t+w*.8);q.quadraticCurveTo(x-w*.8,t,x,t);q.quadraticCurveTo(x+w*.8,t,x+w,t+w*.8);q.lineTo(x+w,H);q.fill();for(let i=0;i<9;i++){const X=x-w*.7+r()*w*1.4,y=t+24+r()*380;ink(q,`M${X} ${y}q${r()*3} ${14+r()*20} 0 ${30+r()*40}`,null,'#2a242877',1.6)}oval(q,x-w*.2,t+7,w*.55,5,'#c7b294')}
    for(const y of[58,196,334]){for(let i=0;i<3;i++)ink(q,`M-39 ${y+i*8}Q0 ${y+9+i*8} 39 ${y+i*8}`,null,i%2?'#b7a27c':'#93815f',6);ink(q,`M8 ${y+20}q8 14 3 30M13 ${y+20}q12 10 11 22`,null,'#a8946e',3)}}
  else{side.addColorStop(0,A);side.addColorStop(.32,B);side.addColorStop(1,C);
    q.fillStyle=side;q.beginPath();q.moveTo(-33,H);q.lineTo(-33,46);q.lineTo(33,46);q.lineTo(33,H);q.fill();
    /* 둥근 머리와 띠 */
    q.beginPath();q.moveTo(-39,40);q.arc(0,39,39,Math.PI,0);q.lineTo(39,54);q.lineTo(-39,54);q.fill();ink(q,'M-39 42H39',null,'#1c343d',2.4);ink(q,'M-36 58H36',null,'#152b34',5);ink(q,'M-38 46H-6',null,'#c6dad0aa',2);
    if(v===0){ink(q,'M0 7Q15 22 0 34Q-15 22 0 7Z','#39565c','#a9c2ba99',1.4);for(const s of[-1,1])ink(q,`M${s*24} 34Q${s*24} 20 ${s*13} 14`,null,'#39565c',2.4)}
    else{ /* 등불을 품은 돌등 */
      ink(q,'M-17 104V78Q0 62 17 78V104Z','#122a33');ink(q,'M-13 101V80Q0 68 13 80V101Z',SWLAMP);ink(q,'M0 70V101M-13 88H13',null,'#4a3a30',2.6);ink(q,'M-39 112H39',null,'#152b34',5);ink(q,'M-38 107H-4',null,'#c6dad0aa',2)}
    for(let y=v?168:118;y<H;y+=62){ink(q,`M-33 ${y}H33`,null,'#182f38',2.6);ink(q,`M-32 ${y+2.6}H20`,null,'#b4cbc355',1.4);const x=(r()-.5)*30;ink(q,`M${x} ${y}V${y+62}`,null,'#182f3899',2);if(r()<.6)ink(q,`M${-30+r()*40} ${y+8}l6 14 -4 10 7 12`,null,'#152b3499',1.6)}}
  q.restore();
  /* 이끼와 물풀은 언제나 위쪽에 앉아요 */
  if(up){for(let i=0;i<26;i++){const a=Math.PI*(1.08+r()*.84),x=Math.cos(a)*37,y=39+Math.sin(a)*37;if(v!==1||y<22)oval(q,x,y+2,4+r()*6,2.6+r()*3,r()<.45?'#2b7f70':'#1d625e',a+1.57)}for(let i=0;i<5;i++){const x=-24+i*12;ink(q,`M${x} ${v===1?14:9+Math.abs(x)*.3}q${(r()-.5)*12} -9 ${(r()-.5)*8} -13`,null,'#4fae8f',2)}}
  else for(let i=0;i<9;i++){const x=-34+i*8.4,h=14+r()*30,y=-52-r()*4;ink(q,`M${x} ${y}q${(r()-.5)*10} ${h*.5} ${(r()-.5)*8} ${h}`,null,i%2?'#1d625e':'#2f8a78',2.6)}
  },{lit:'#dfe9e4',dark:'#5a6a80',gray:.22,brush:.95},1];
for(let v=0;v<3;v++){SWART['u'+v]=swPillar(v,1);SWART['d'+v]=swPillar(v,0)}
const swPic=k=>miniPic(k,S=>{const[w,h,f,rel,res]=SWART[k],K=S*res,c=tile(w,h,f,K);if(rel){c.getContext('2d').setTransform(1,0,0,1,0,0);relief(c,K,rel)}return c}),swPut=(k,x,y,w=SWART[k][0],h=SWART[k][1])=>g.drawImage(swPic(k),x,y,w,h);
const dotArt=fxArt(24,24,12,12,q=>{const d=q.createRadialGradient(-2,-3,2,0,0,10);d.addColorStop(0,'rgba(210,236,246,.05)');d.addColorStop(.8,'rgba(190,226,240,.22)');d.addColorStop(.95,'rgba(226,246,255,.75)');d.addColorStop(1,'rgba(226,246,255,0)');q.fillStyle=d;q.beginPath();q.arc(0,0,10,0,TAU);q.fill();oval(q,-3.4,-3.8,2,1.3,'#ffffffb0',-.6)}),swDot=(x,y,r)=>g.drawImage(dotArt.c,x-r*1.2,y-r*1.2,r*2.4,r*2.4);
/* 물이 차는 동안 한 장에 하나씩 구워 둬요 */
function swBakeOne(){for(const k of['strip',...Object.keys(SWART)])if(!miniArt?.[k]||miniArt.ep!==R.ep){k==='strip'?miniStrip():swPic(k);return}}

/* ----- 땅에서 보는 물: 차오를 때와 빠질 때 ----- */
function drawFlood(n,L,T){const m=mini,B=T+vh;if(m.ph===0)swBakeOne();const u=m.ph===0?clamp((m.at-.25)/(MINI.swap-.25),0,1):m.ph===3?1-clamp((m.at-MINI.land)/(MINI.out-MINI.land-.25),0,1):0;if(u<=0)return;
  const Y=lerp(B+30,T-40,u*u*(3-2*u)),A=.62+.38*clamp((u-.8)/.2,0,1),t=now(),wave=(x,k)=>Y+Math.sin(x*.012+t*2.2+k)*9*(calm?.4:1)+Math.sin(x*.031-t*3.1+k*2)*4;
  g.save();for(const[k,c,a]of[[1.4,'#8fb0bc',.3*A],[0,null,A]]){g.globalAlpha=a;g.fillStyle=c||grad(g,Y,Math.max(Y+vh*.9,B),'#3c5f70','#1c3a4b','#0a1a26');g.beginPath();g.moveTo(L-10,B+20);for(let x=L-10;x<=L+vw+20;x+=22)g.lineTo(x,wave(x,k)-(k?9:0));g.lineTo(L+vw+20,B+20);g.fill()}
  g.globalAlpha=.85;g.strokeStyle='#dbe8ea';g.lineWidth=2;g.beginPath();for(let x=L-10;x<=L+vw+20;x+=22)g.lineTo(x,wave(x,0));g.stroke();
  const r=rngOf(9);g.globalAlpha=.7;for(let i=0;i<(calm?6:16);i++){const x=L+r()*vw,s=3+r()*6,h=Math.max(40,B-Y),y=B-((t*(60+r()*70)+r()*900)%h);if(y>wave(x,0)+8)swDot(x+Math.sin(t*2+i)*6,y,s)}g.restore()}


/* ----- 물속 ----- */
/* 물의 깊이: 위는 달빛이 비치는 청회색, 아래는 깊은 남색 */
const waterDeep=()=>miniPic('deep',()=>{const c=mk(8,256),q=c.getContext('2d'),d=q.createLinearGradient(0,0,0,256);[[0,'rgba(120,158,172,.16)'],[.1,'rgba(52,88,106,.42)'],[.45,'rgba(24,52,70,.6)'],[1,'rgba(6,18,30,.86)']].forEach(([s,k])=>d.addColorStop(s,k));q.fillStyle=d;q.fillRect(0,0,8,256);return c});
/* 물낯에서 내려오는 어른거리는 빛 그물 */
const waterNet=()=>miniPic('net',()=>{const c=mk(512,160),q=c.getContext('2d'),r=rngOf(21);q.lineCap='round';for(let i=0;i<34;i++){const x=r()*512,y=r()*r()*r()*150,w=24+r()*60;for(const X of[x-512,x,x+512]){q.strokeStyle=`rgba(214,236,244,${(.08+r()*.12)*(1-y/160)})`;q.lineWidth=.8+r()*1.8;q.beginPath();q.moveTo(X-w,y);q.quadraticCurveTo(X-w*.4,y+7+r()*6,X,y);q.quadraticCurveTo(X+w*.45,y-6-r()*5,X+w,y+2);q.stroke()}}return c});
function drawSwim(t,dt){const m=mini,D=m.D,BED=474;miniRoom(t,dt,{way:D,gy:BED,swim:1,dim:.92,veil:'#122a38',
  back(n,lights){const{L,T}=MV;g.drawImage(waterDeep(),L,T,vw+1,vh+1);miniScenery(BED,D,lights,9);miniGround(BED,D);
    m.q.laps.forEach((s,i)=>{if(i)miniLine(s-D+SWIM.x,D>=s-6,lights,0,BED)})},
  body(n,lights){const{x0,x1}=MV,wx=X=>W/2+X,seen=(X,w)=>X>x0-w&&X<x1+w;
    for(const o of m.O){const X=o.k==='b'?swBiteX(o,D):o.s-D;if(!seen(X,80))continue;
      if(o.k==='p'){const h=swGap(o,m)/2,Y=swSway(o,D),d=(o.v+1)%3;swPut('u'+o.v,wx(X-52),Y+h-506);swPut('d'+d,wx(X-52),Y-h-974);if(o.v===2)lights.push([wx(X),Y+h-412,130,'#ffcf86',.8]);if(d===2)lights.push([wx(X),Y-h-588,130,'#ffcf86',.8])}
      else if(o.k==='j'){const Y=swJel(o,D)-500,x=wx(X),p=calm?0:Math.sin(t*3.2+o.ph)*.07;g.lineCap='round';for(let i=0;i<7;i++){const a=(i-3)*7.6,fat=i%2,w=Math.sin(t*2.3+i*.9+o.ph)*8,l=fat?34:50+i%3*5;for(const[lw,c]of fat?[[5,'rgba(120,180,196,.2)'],[2.4,'rgba(196,232,232,.42)']]:[[1.3,'rgba(176,220,226,.5)']]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x+a,Y+7);g.bezierCurveTo(x+a+w,Y+7+l*.35,x+a*.8-w,Y+7+l*.65,x+a*.7+w*.8,Y+7+l);g.stroke()}}
        g.save();g.translate(x,Y);g.scale(1+p,1-p);swPut('jelly',-42,-40);g.restore();lights.push([x,Y,135,'#a9dcf2',.75])}
      else if(o.k==='m'){g.save();g.translate(wx(X),o.y-500+(calm?0:Math.sin(t*1.4+o.ph)*2));g.rotate(Math.sin(t*.5+o.ph)*.3);swPut('mine',-42,-42);g.restore();lights.push([wx(X),o.y-500,80,'#8fb8e0',.45])}
      else{miniMob('eel'+Math.round(o.s),'eel',X,o.y+30,-1);lights.push([wx(X),o.y-500,125,'#8fd8ff',.6])}}
    miniGems(m,lights);swChase(m,D,t,n,lights);
    for(const b of swBubs)if(b.x>MV.L-9&&b.x<MV.L+vw+9){g.globalAlpha=Math.min(1,b.l*1.6);swDot(b.x+Math.sin(t*4+b.p)*2,b.y,b.r)}g.globalAlpha=1},
  /* 물빛: 모든 것 위에 옅게 깔리고, 위쪽에는 빛 그물이 어른거려요 */
  wash(n){const{L,T}=MV;g.globalAlpha=.16;g.fillStyle='#2c566e';g.fillRect(L,T,vw+1,vh+1);g.globalCompositeOperation='lighter';const net=waterNet(),w=720;for(const[k,v,a]of[[0,.35,.5],[1,.6,.34]]){g.globalAlpha=a;const off=((D*v+t*(k?16:-11)+k*300)%w+w)%w;for(let x=-off;x<vw;x+=w)g.drawImage(net,L+x,T-4-k*10,w,170+k*50)}g.globalAlpha=1;g.globalCompositeOperation='source-over'},
  /* 닿으면 안 되는 끝에만 가는 선 */
  over(n){const{x0,x1}=MV,jaw=swJaw(m,D).x;for(const o of m.O){const X=o.k==='b'?swBiteX(o,D):o.s-D;if(jaw>-480&&X<jaw+50)continue;if(o.k==='p'&&X>x0-50&&X<x1+50){const h=swGap(o,m)/2,Y=swSway(o,D)-500,r=SWIM.pill,x=W/2+X;miniEdgeRed(()=>{g.arc(x,Y+h+r,r,Math.PI*1.14,-Math.PI*.14)},.5,1.2);miniEdgeRed(()=>{g.arc(x,Y-h-r,r,Math.PI*.14,Math.PI*.86)},.5,1.2)}
      else if(o.k==='b'&&X>=x1-20&&X<x1+560)swWarn(x1,o.y,1-(X-x1)/560,t);else if((o.k==='j'||o.k==='m')&&X>x0-40&&X<x1+40)miniEdgeRed(()=>o.k==='j'?g.ellipse(W/2+X,swJel(o,D)-500-3,SWIM.jelly+5,SWIM.jelly+4,0,.15*Math.PI,.85*Math.PI):g.arc(W/2+X,o.y-500,SWIM.mine+9,0,TAU),o.k==='j'?.42:.34,1)}
    const J=swJaw(m,D);if(J.warn){const X=W/2+SWIM.reach+26,a=J.warn*(calm?.9:.72+.28*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,-454,X,-46,a,2);g.restore()}}})}
/* 작은 적이 올 자리: 화면 오른쪽 끝의 가는 붉은 표시 */
function swWarn(x1,y,u,t){const a=(.3+.6*clamp(u,0,1))*(calm?1:.75+.25*Math.sin(t*16)),x=W/2+x1;miniEdgeRed(()=>{for(const o of[0,11]){g.moveTo(x-20-o,y-511);g.lineTo(x-31-o,y-500);g.lineTo(x-20-o,y-489)}},a,2)}
/* 뒤쫓는 초롱아귀. 셋째 구간에서만 불빛이 보이고, 덤빌 때 몸이 나와요 */
const SWANG={k:'angler',vx:150,vy:0,g:true,stun:0,max:1,hp:1,x:0,y:0,f:1,sl0:0};
function swChase(m,D,t,n,lights){if(D<SWIM.laps[2]-500||mini.ph===3)return;const J=swJaw(m,D);
  if(J.x<=SWIM.rest+4){lights.push([W/2-510,-265+Math.sin(t*.9)*70,230,'#ffca78',.8+.15*Math.sin(t*2.4)]);return}
  const k=2.05,p=J.go?.36+J.u*.3:J.warn?.36*J.u:.9,x=W/2+J.x-143*k;g.save();g.translate(x,-48+Math.sin(t*2)*4);g.scale(k,k);drawAngler(SWANG,n,{k:'bite',t0:n-p,n:0,seen:SWANG.s??=new Set()},J.warn?J.u:0,!!J.go,p,0,'#ffe7a8',J.go);g.restore();
  lights.push([x+128*k,-48-165*k,330,'#ffca78',1],[x+30*k,-48-90*k,320,'#9fc4d0',.75],[x+62*k,-48-137*k,120,'#ffd9a0',.7])}
