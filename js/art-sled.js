/* ===== 썰매 타기의 그림 =====
   하늘과 숲은 서리 숲 방의 것 그대로(js/art-mini.js의 miniRoom), 땅은 방의 눈 덮인 땅(SOILS[7])을 되풀이되게 구운 것이에요.
   장애물은 방의 풍경과 같은 붓(rockAt, drift1, icicles, prism)으로 그리고 relief로 질감을 입혀요 */
let slSoil=null;
const slGround=()=>{if(slSoil&&slSoil.ep!==R.ep)slFree();return slSoil??=Object.assign(bdSoil(7,2,SLWAVE,mini.seed%997),{ep:R.ep})};
function slFree(){slSoil?.free();slSoil=null;slBits.length=0}
const SLC=['#f2fbff','#a9d4f0','#6f9fd0','#ffffff'],SLO={gray:.12,dark:'#6f82ac',lit:'#ffffff'};
/* 썰매: 휜 날과 널빤지, 앞에 매단 등불 */
const sledArt=art2(128,70,58,44,q=>{const L='#141d30',w=grad(q,-16,8,'#b08d68','#7a5a44','#3c2e30');
  ink(q,'M-50 12Q-10 16 34 12Q52 10 55 -6',null,L,6);ink(q,'M-50 12Q-10 16 34 12Q52 10 55 -6',null,'#8fa2bc',3);for(const x of[-34,-4,26])ink(q,`M${x-2} 12L${x} -4H${x+5}L${x+4} 12Z`,'#5a4438',L,1.6);
  for(const y of[-9,-4])ink(q,`M-48 ${y}H40Q46 ${y} 46 ${y+5}H-48Z`,w,L,1.8);ink(q,'M-46 -8.500H38',null,'#e2c49a',1.4);ink(q,'M44 -6Q54 -20 46 -30',null,L,4);ink(q,'M44 -6Q54 -20 46 -30',null,'#8a6a50',2.2);drift1(q,-36,-7,12,5,'#ffffff','#cfdeee')},SLO);
/* 눈 덮인 바위 셋 */
const slRocks=[0,1,2].map(v=>art2(110,84,55,70,q=>{const r=rngOf(40+v);if(v===1){prism(q,-13,6,44,9,-.3,SLC);prism(q,15,6,38,8,.34,SLC)}rockAt(q,-4,8,28,v===1?32:40,'#7f94b0','#33456a');rockAt(q,15,9,17,22,'#8fa4be','#3a4c6a');ink(q,'M-22 -8L-12 -20 -2 -14M4 -4L12 -14',null,'#22334e88',1.6);drift1(q,-5,v===1?-20:-25,21,10,'#ffffff','#c3d5e8');drift1(q,17,-9,11,6,'#ffffff','#c3d5e8');drift1(q,2,12,46,11,'#ffffff','#b3c8de')},SLO));
/* 부러진 그루터기 */
const slStump=art2(120,110,60,96,q=>{const L='#16202f';ink(q,'M-34 8Q-22 0 -21 -24L-23 -52 -15 -46 -11 -64 -3 -50 5 -60 12 -46 21 -52 20 -22Q22 0 36 8Z',grad(q,-60,8,'#6f6a72','#443f50','#1f2438'),L,2.4);ink(q,'M-12 -42Q-9 -20 -16 2M2 -44Q5 -20 2 4M13 -40Q13 -18 20 2',null,'#1a2236aa',2.2);ink(q,'M-19 -44Q-16 -20 -26 4',null,'#c9d6e6aa',2);oval(q,-3,-22,5,7,'#1a2236');ink(q,'M18 -26Q36 -30 42 -44',null,L,6);ink(q,'M18 -26Q36 -30 42 -44',null,'#544f60',3.4);
  drift1(q,-1,-46,22,12,'#ffffff','#c3d5e8');drift1(q,-2,12,48,14,'#ffffff','#b3c8de');icicles(q,-20,20,-42,rngOf(5),13)},SLO);
/* 부러져 길 위로 기운 큰 나무: 위는 숲에 걸려 있고 밑동에 고드름이 달려요. 숙여서 지나가요. 끝은 땅에서 50 위 */
const slLogs=[0,1].map(v=>art2(300,520,v?96:204,488,q=>{const r=rngOf(70+v),L='#0f1829';q.save();if(v)q.scale(-1,1);
  /* 줄기 */
  ink(q,'M-190 -488H-128Q-92 -330 -46 -220Q-12 -140 27 -74L20 -60 12 -70 4 -52 -5 -66 -14 -51 -22 -68 -30 -62Q-52 -130 -86 -216Q-140 -340 -190 -488Z',grad(q,-488,-50,'#1d2a42','#2c3b58','#24324c'),L,2.6);
  ink(q,'M-150 -470Q-112 -330 -62 -214Q-30 -142 2 -84M-166 -440Q-128 -320 -78 -206Q-48 -138 -20 -84M-132 -450Q-94 -320 -40 -206',null,'#10192b99',2.6);
  ink(q,'M-187 -484Q-138 -340 -84 -216Q-52 -134 -31 -74',null,'#c9d9ea',5);ink(q,'M-183 -484Q-134 -340 -80 -216Q-48 -134 -27 -78',null,'#ffffff',2);
  /* 눈 얹힌 가지 */
  for(const[u,l,s]of[[.2,86,1],[.4,70,-1],[.6,64,1],[.78,46,-1]]){const x=lerp(-160,-14,u**1.1),y=lerp(-470,-90,u);ink(q,`M${x} ${y+9}Q${x+s*l*.5} ${y-4} ${x+s*l} ${y+15}Q${x+s*l*.5} ${y-15} ${x} ${y-9}Z`,'#24324c',L,1.8);ink(q,`M${x+s*8} ${y-8}Q${x+s*l*.5} ${y-20} ${x+s*l} ${y+13}Q${x+s*l*.5} ${y-8} ${x+s*8} ${y-1}Z`,'#f2f7fc');icicles(q,Math.min(x+s*14,x+s*l*.95),Math.max(x+s*14,x+s*l*.95),y+4,r,30)}
  q.restore();drift1(q,v?4:-4,-64,30,9,'#ffffff','#c3d5e8');icicles(q,-26,28,-62,r,15)},SLO));
/* 굴러오는 눈덩이, 갇히는 눈덩이 */
const slBallArt=art2(84,84,42,42,q=>{const d=q.createRadialGradient(-9,-11,3,0,0,32);d.addColorStop(0,'#ffffff');d.addColorStop(.55,'#dbe7f2');d.addColorStop(1,'#7f9dc4');oval(q,0,0,31,31,d);const r=rngOf(6);for(let i=0;i<16;i++){const a=r()*TAU,l=r()*25;oval(q,Math.cos(a)*l,Math.sin(a)*l,2+r()*6,1.6+r()*3.4,i%3?'#8fabcc66':'#ffffffcc',a)}ink(q,'M-20 6q8 5 14 -2M4 16q8 0 11 -8',null,'#5f7fa899',2);ink(q,'M12 -20l9 -7M-14 20l-6 8',null,'#4a4050',2.6)},{gray:.06,dark:'#7f94c0',lit:'#ffffff'});
const slShell=fxArt(130,130,65,65,q=>{const d=q.createRadialGradient(-12,-16,12,0,0,58);d.addColorStop(0,'rgba(236,246,255,.1)');d.addColorStop(.62,'rgba(206,226,244,.3)');d.addColorStop(.88,'rgba(236,246,255,.82)');d.addColorStop(1,'rgba(150,180,214,.95)');oval(q,0,0,54,54,d);const r=rngOf(12);for(let i=0;i<30;i++){const a=r()*TAU,l=36+r()*15;oval(q,Math.cos(a)*l,Math.sin(a)*l,4+r()*8,3+r()*4,r()<.5?'#ffffffaa':'#a9c4e077',a+1.57)}brush(q,130*1.7,130*1.7,.5,.7)});
/* 눈사태: 무너져 내리는 눈보라의 벽. 윤곽선 없이 빛과 그늘로만 뭉게뭉게 쌓고, 휩쓸린 전나무가 어둡게 비쳐요. 원점은 맨 앞 아래 */
const slSnow=fxArt(660,800,590,700,q=>{const r=rngOf(91),front=u=>lerp(30,-250,u**1.25)+Math.sin(u*17)*20;
  const puffAt=(x,y,s,a,k)=>{const d=q.createRadialGradient(x+s*.2,y-s*.42,s*.06,x,y,s),C=[['#6f8cb4','#4f6c96','#3f5a80'],['#c3d3e4','#8fa9c8','#5f7fa8'],['#ffffff','#d3e0ec','#8fabcc']][k];d.addColorStop(0,C[0]);d.addColorStop(.42,C[1]);d.addColorStop(.8,C[2]+'d8');d.addColorStop(1,C[2]+'00');q.globalAlpha=a;q.fillStyle=d;q.fillRect(x-s,y-s,s*2,s*2)};
  q.fillStyle=(()=>{const d=q.createLinearGradient(-420,0,-60,0);d.addColorStop(0,'#33486c');d.addColorStop(1,'#4f6c9600');return d})();q.beginPath();q.moveTo(-590,100);q.lineTo(-590,-700);q.lineTo(-250,-700);q.quadraticCurveTo(-170,-260,0,40);q.lineTo(-20,100);q.fill();
  for(let i=0;i<46;i++){const u=r();puffAt(front(u)-60-r()*330,lerp(60,-700,u),70+r()*70,.8,0)}
  for(const[x,y,a,h]of[[-150,-190,1.2,190],[-270,-400,.7,210],[-90,-40,1.55,150]]){q.globalAlpha=.9;q.save();q.translate(x,y);q.rotate(a);fir(q,0,0,h,h*.42,rngOf(h),['#1d3350','#24425f','#a9c0d8','#5f7fa8']);q.restore()}
  for(let i=0;i<64;i++){const u=i/63;puffAt(front(u)-40-r()*150,lerp(64,-690,u)+r()*30,46+r()*50,.86,1)}
  for(let i=0;i<58;i++){const u=i/57;puffAt(front(u)-22-r()*52,lerp(56,-690,u)+r()*24,38+r()*44,1,2)}
  for(let i=0;i<40;i++){const u=r();q.globalAlpha=.8;oval(q,front(u)+10+r()*44,lerp(50,-660,u),1.4+r()*3.4,1.2+r()*2.6,'#ffffff')}q.globalAlpha=1;
  brush(q,660*1.7,800*1.7,.5,.72);q.globalCompositeOperation='destination-in';const d=q.createLinearGradient(0,10,0,96);d.addColorStop(0,'#000');d.addColorStop(1,'#0000');q.fillStyle=d;q.fillRect(-590,-700,660,800);q.globalCompositeOperation='source-over'});
/* 갈라진 틈의 얼음 벽: 오른쪽을 보는 것. 왼쪽 벽은 뒤집어 써요 */
const slCliff=art2(74,330,20,16,q=>{const r=rngOf(18);ink(q,'M-20 0H6Q16 6 10 30L16 70 6 120 12 180 2 240 4 310H-20Z',grad(q,0,310,'#dff0fb','#8fb8dc','#3a5a86','#0f1b30'),'#14223a',1.8);ink(q,'M-4 10L0 60 -8 110 0 170 -8 230M6 40L-2 84M8 130L-6 150',null,'#ffffff66',2);for(let i=0;i<7;i++){const y=30+i*38;ink(q,`M${-12+r()*10} ${y}l${10+r()*8} ${8+r()*10}`,null,'#24406a88',2)}icicles(q,-16,8,16,r,34)},{gray:.06,dark:'#5f78ac',lit:'#ffffff'});
/* 중간 지점: 눈 얹은 두 기둥에 건 등불 줄 */
const slPost=art2(70,250,35,238,q=>{const L='#141d30';ink(q,'M-9 8L-6 -210H7L10 8Z',grad(q,-210,8,'#7a6a62','#4c4452','#22283c'),L,2.4);ink(q,'M-2 -196L-3 -8M4 -180L5 -30',null,'#1a223699',2);ink(q,'M-5 -204L-7 0',null,'#cfdcec99',1.8);ink(q,'M-14 -196H18V-188H-14Z','#5f5258',L,1.8);drift1(q,1,-208,14,11,'#ffffff','#c3d5e8');drift1(q,2,-194,17,6,'#ffffff','#c3d5e8');drift1(q,0,10,32,16,'#ffffff','#b3c8de');icicles(q,-12,16,-188,rngOf(3),14)},SLO);
/* 땅에서 볼 때: 눈보라가 덮어요. 그동안 한 장에 하나씩 구워 둬요 */
const SLBAKE=()=>[...slRocks,slStump,...slLogs,slBallArt,slShell,slSnow,slCliff,slPost,sledArt];
function floodSled(n,L,T){const m=mini,u=bdFlood(m);if(m.ph===0&&!slGround().one())SLBAKE().find(a=>!a.used&&a.c);if(u<=0)return;const t=now(),B=T+vh;g.save();
  g.globalAlpha=u*u*.9;g.fillStyle='#e9f1f8';g.fillRect(L-10,T-10,vw+20,vh+20);const x=lerp(L-160,L+vw+640,u);g.globalAlpha=1;for(let X=x;X>L-60;X-=290)putAt(slSnow,X,B-40,Math.max(1,vh/560));for(let i=0;i<(trim?8:16);i++)shine(g,'#ffffff',x+20+Math.sin(t*3+i)*30-(i*37%60),B-(i*97%Math.max(200,vh)),70+i%4*26,.8);g.restore()}
function drawSled(t,dt){const m=mini,D=m.D,S=SLED,soil=slGround(),at=X=>slY(X,D),tilt=Math.atan(S.slope),J=slFront(m,D);t=calm?0:t;
  const gaps=m.G.map(([a,b])=>[a-D,b-D]).filter(([a,b])=>onView((a+b)/2,(b-a)/2+20));
  miniRoom(t,dt,{way:D*.9,gy:S.base,veil:'#e9f1f8',
    back:(n,lights)=>onBoard(lights,lit=>{const{x0,x1,y1}=MV;
      /* 뒤쪽 풍경: 등불을 단 전나무와 얼음 기둥, 방에 있는 것 그대로 */
      for(let i=Math.floor((D+x0-200)/470);i*470<D+x1+200;i++){const h=(i*7919+m.seed)%1000,X=i*470+h*.22-D,a=PROPS[7][h%5<2?0:1];if(gaps.some(([p,q])=>X>p-90&&X<q+90)||!onView(X,120))continue;const s=.82+h%30/100,y=at(X)+6;putAt(a,X,y,s);if(h%5<2){for(const[x,z,r]of[[-34,-60,46],[36,-107,40],[-14,-147,36]])shine(g,'#ffcf85',X+x*s,y+z*s,r*s,.7);lit(X,y-100*s,130,'#ffcf85',.5)}}
      /* 갈라진 틈의 깊은 곳 */
      for(const[a,b]of gaps){const y=Math.min(at(a),at(b));g.fillStyle=grad(g,y+10,y+190,'#2c426400','#13213acc','#070e1c');g.fillRect(a-14,y-4,b-a+28,y1-y+40)}
      g.save();g.transform(1,S.slope,0,1,0,S.base);let s=D+x0;for(const[a,b]of[...gaps,[x1+9,0]]){const e=Math.min(D+x1,D+a);if(e>s)soil.draw(D,s,e);s=D+b}g.restore();
      for(const[a,b]of gaps){putAt(slCliff,a-3,at(a));g.save();g.translate(b+3,at(b));g.scale(-1,1);putAt(slCliff,0,0);g.restore()}
      /* 썰매가 지나간 자국 */
      g.strokeStyle='#8fabcc88';g.lineWidth=1.6;g.beginPath();for(const e of fighters())if((e.mh2||0)<3&&!e.bub){const X=mnX(e)-30;for(const o of[3,7]){let on=0;for(let x=X;x>Math.max(x0,X-190);x-=24){if(slGap(m,D+x))break;on++?g.lineTo(x,at(x)+o):g.moveTo(x,at(x)+o)}}}g.stroke();
      /* 중간 지점의 등불 문 */
      m.q.laps.forEach((l,i)=>{if(!i)return;const X=l-D+S.x;if(!onView(X,170))return;const on=D>=l-6,A=X-105,B=X+105,ya=at(A)-196,yb=at(B)-196;putAt(slPost,A,at(A)+4);putAt(slPost,B,at(B)+4);g.strokeStyle='#22283c';g.lineWidth=2.2;g.beginPath();g.moveTo(A,ya);g.quadraticCurveTo(X,ya+66,B,yb);g.stroke();
        for(let k=1;k<6;k++){const u=k/6,x=lerp(A,B,u),y=(1-u)**2*ya+2*u*(1-u)*(ya+66)+u*u*yb+Math.sin(t*1.7+k)*1.5;if(on)shine(g,'#ffcf7a',x,y+16,46,.8);g.globalAlpha=on?1:.6;g.drawImage(lanternArt,x-10,y-2,20,29);g.globalAlpha=1;if(on)lit(x,y+14,105,'#ffcf7a',.7)}})}),
    body(n,lights){onBoard(lights,lit=>{
        for(const o of m.O){if(o.k==='s')continue;const X=o.s-D;if(!onView(X,130))continue;const y=at(X);g.save();g.translate(X,y+3);if(o.k!=='b')g.rotate(tilt*.7);putAt(o.k==='r'?slRocks[o.v]:o.k==='l'?slStump:slLogs[o.v],0,0);g.restore()}
        slWall(m,J,at,t,0)});
      miniGems(m,lights);const F=fighters();for(const e of[...F.filter(o=>o!==me),me])slRider(e,n,t,D,tilt);
      for(const b of slBits)shine(g,'#ffffff',b.x,b.y,b.r,Math.min(1,b.l*2)*.8);
      onBoard(lights,()=>{for(const o of m.O)if(o.k==='s'){const X=slBall(o,D);if(onView(X,50)&&!slGap(m,D+X)){g.save();g.translate(X,at(X)-27);g.rotate(D*.034+X*.034);put2(slBallArt);g.restore()}}slWall(m,J,at,t,1)})},
    /* 위험의 가는 붉은 선은 빛 지도보다 위에 */
    over:(n,lights)=>onBoard(lights,()=>{const{x0,x1,y0,y1}=MV;
      for(const o of m.O){const X=o.k==='s'?slBall(o,D):o.s-D;if(!onView(X,40)||X<J.x+40)continue;const y=at(X);
        if(o.k==='b')miniEdgeRed(()=>{g.moveTo(X-25,y-49);g.quadraticCurveTo(X,y-43,X+25,y-49)},.5,1.2);else if(o.k==='s'){if(!slGap(m,D+X))miniEdgeRed(()=>g.arc(X,y-27,32,-1.2,1.1),.55,1.2)}
        else miniEdgeRed(()=>{const h=o.h+4,w=20;g.moveTo(X-w,y-h*.72);g.quadraticCurveTo(X-w*.5,y-h-3,X,y-h-2);g.quadraticCurveTo(X+w*.6,y-h-1,X+w,y-h*.7)},.45,1.2)}
      for(const[a,b]of gaps)miniEdgeRed(()=>{g.moveTo(a-26,at(a-26));g.lineTo(a-1,at(a));g.moveTo(b+1,at(b));g.lineTo(b+26,at(b+26))},.55,1.3);
      for(const o of m.O)if(o.k==='s'&&D>o.s-330&&slBall(o,D)<x0+30)bdArrow(x0+24,at(x0+24)-40,(D-o.s+330)/330,t);
      if(J.warn){const X=S.reach+10,a=J.warn*(calm?.9:.75+.25*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,y0+20,X,at(X)-4,a,2);g.restore();for(const y of[150,230])bdArrow(X-120,y,J.warn,t)}
      /* 바람에 날리는 눈발 */
      if(!calm&&trim<2){g.strokeStyle='#ffffff';g.lineCap='round';g.lineWidth=1.5;g.globalAlpha=.36;g.beginPath();for(let i=0;i<14;i++){const w=x1-x0+300,x=x1+150-((D*1.5+t*160+i*211)%w),y=y0+((i*137+t*70)%(y1-y0)),l=26+i%4*12;g.moveTo(x,y);g.lineTo(x+l,y-l*.12)}g.stroke();g.globalAlpha=1}})})}
/* 덮쳐 오는 눈사태. front=0은 사람 뒤의 그늘진 겹, 1은 앞의 눈보라와 벽 */
function slWall(m,J,at,t,front){if(m.ph===3&&m.at>1)return;const X=J.x,x0=MV.x0;if(X<x0-90)return;const y=at(X)-4;
  if(!front){g.globalAlpha=.9;putAt(slSnow,X+34+Math.sin(t*2.3)*7,y-16+Math.cos(t*1.9)*6,1.06);g.globalAlpha=1;return}
  putAt(slSnow,X-40+Math.sin(t*3.1+1)*9,y+20+Math.sin(t*2.6)*8);
  for(let i=0;i<(trim?9:18);i++){const v=(t*(.7+i%3*.2)+i*.137)%1,h=(i*83%560);shine(g,'#ffffff',X+14-h*.34+v*70,y-20-h-v*26,(34+i%4*16)*(.6+v*.6),.62*(1-v)*Math.min(1,v*6))}}
function slRider(e,n,t,D,tilt){const X=mnX(e),h=e.bub?0:Math.max(-60,slY(X,D)-mnY(e)),on=h<3,k=clamp(e.duck||0,0,1),up=clamp((e.vy||0)/900,-1,1);
  const him=(o,x,y)=>hero(g,Object.create(e,{vx:{value:0},vy:{value:0},g:{value:true},on:{value:null},an:{value:null},dash:{value:0},f:{value:1}}),t);
  if(!e.bub&&h>4&&!slGap(mini,D+X))oval(g,e.x,slY(X,D)-498,Math.max(8,26-h*.05),4,'#0a142455');
  if(e.bub){g.save();g.translate(e.x,e.y-40);g.save();g.rotate(Math.sin(t*3+(e.seed||0))*.3);g.scale(.72,.72);g.translate(0,46);him();g.restore();g.rotate(e.roll||0);put2(slShell);g.restore();return}
  const rot=(on?tilt+(slWave(D+X+14)-slWave(D+X-14))/28:tilt*.3+up*.24);g.save();g.translate(e.x,e.y);g.rotate(rot);if(e===me&&(e.inv||0)>n&&Math.sin(n*22)<-.2)g.globalAlpha=.55;
  g.save();g.translate(-4,-9);g.rotate(.05+k*.2);g.scale(1+k*.1,1-k*.42);him();g.restore();putAt(sledArt,0,-9,.94);g.drawImage(lanternArt,37,-38,15,22);shine(g,'#ffcf7a',44,-26,26,.8);g.restore();g.globalAlpha=1}
