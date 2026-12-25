/* ===== 보스 방의 무대와 방마다 다른 빛 =====
   무대는 보스 뒤 먼 곳에 서 있어서 부딪히지 않아요. 보스가 잘 보이게 배경과 가까운 색으로 칠해요. */
const AW=960,AH=600,ARENA={
  /* 속이 빈 거대한 그루터기와 활처럼 휜 뿌리 */
  oldroot(q){const L='#0c3a42',c=(a,b)=>grad(q,a,b,'#4a9c8e','#2a6d6c','#174a52');
    for(const s of[-1,1])for(const[x,h,w]of[[430,250,30],[330,350,40]]){ink(q,`M${s*(x+w)} 10C${s*(x+30)} ${-h*.7} ${s*(x-90)} ${-h*1.12} ${s*150} ${-h}L${s*160} ${-h+w*1.3}C${s*(x-100)} ${-h*.98} ${s*(x-34)} ${-h*.5} ${s*(x-w)} 10Z`,c(-h,10),L,3);mossOn(q,s*(x-70),-h*.92,40)}
    ink(q,'M-250 10C-200 -70 -190 -200 -205 -330L-150 -300 -120 -372 -62 -318 -8 -392 52 -322 112 -380 146 -306 206 -336C190 -200 200 -70 250 10Z',c(-390,10),L,3.5);
    ink(q,'M-108 10C-122 -120 -96 -226 0 -240C96 -226 122 -120 108 10Z',grad(q,-240,10,'#06222c','#0e4348','#1d6a62'),L,3);for(const[x,y]of[[-165,-150],[-150,-60],[160,-170],[172,-80]])ink(q,`M${x} ${y-50}q12 40 -4 90`,null,'#0c3a4288',4);
    for(const[x,y]of[[-54,-212],[8,-232],[62,-206]]){ink(q,`M${x} ${y-4}V${y+40}`,null,L,2);shine(q,'#ffc270',x,y+60,54,.6);q.drawImage(lanternArt,x-13,y+36,26,38)}mossOn(q,0,-240,80)},
  /* 물에 잠긴 옛 사당: 계단과 돌문 */
  turtle(q){const L='#123f48',st=(a,b)=>grad(q,a,b,'#7fb8ac','#4a8a86','#2a6066');
    for(let i=0;i<5;i++)ink(q,`M${-330+i*34} ${10-i*22}H${330-i*34}V${-12-i*22}H${-330+i*34}Z`,st(-12-i*22,10-i*22),L,2.5);
    for(const s of[-1,1]){ink(q,`M${s*176} -92L${s*166} -350H${s*122}L${s*128} -92Z`,st(-350,-92),L,3);ink(q,`M${s*190} -92H${s*114}V-114H${s*190}Z`,st(-114,-92),L,2.5);for(const y of[-300,-220,-150])ink(q,`M${s*124} ${y}H${s*168}`,null,L,3)}
    ink(q,'M-252 -372Q0 -334 252 -372L238 -406Q0 -372 -238 -406Z',st(-406,-340),L,3);ink(q,'M-200 -330H200V-306H-200Z',st(-330,-306),L,2.5);ink(q,'M-34 -356H34V-300H-34Z',st(-356,-300),L,2.5);ink(q,'M0 -346l14 18-14 18-14-18Z','#c9ffe0',L,2);
    for(const s of[-1,1]){shine(q,'#a9ffd8',s*84,-262,56,.6);ink(q,`M${s*84} -306V-284`,null,L,2);q.drawImage(lanternArt,s*84-14,-286,28,40);ink(q,`M${s*300} 10V-190L${s*320} -206 ${s*348} -196V10Z`,st(-206,10),L,2.5);mossOn(q,s*324,-200,22);mossOn(q,s*236,-392,26)}mossOn(q,-60,-366,60);mossOn(q,-250,-12,60);mossOn(q,210,-56,50)},
  /* 버섯 왕좌와 휘장 */
  king(q){const L='#24185c',c=(a,b)=>grad(q,a,b,'#a678dc','#6a4ab8','#3a2a80');
    for(const s of[-1,1]){giant(q,s*385,12,300,150,rngOf(9),{stem:'#7a5cc0',lit:'#a88ae0',cap:'#6a3fae',top:'#b06ad0',under:'#d8a8ff'});ink(q,`M${s*160} -400Q${s*250} -330 ${s*330} -386L${s*318} -150 ${s*290} -186 ${s*262} -142 ${s*236} -184 ${s*206} -146Z`,grad(q,-400,-140,'#a83f8e','#6a2a78'),L,3);ink(q,`M${s*262} -318l22 30-22 30-22-30Z`,'#ffd98a',L,2)}
    ink(q,'M-180 10C-150 -60 -170 -250 -140 -330Q-80 -300 -70 -380Q-30 -340 0 -430Q30 -340 70 -380Q80 -300 140 -330C170 -250 150 -60 180 10Z',c(-430,10),L,3.5);
    ink(q,'M-104 10V-240Q0 -330 104 -240V10Z',grad(q,-300,10,'#7a2f78','#4a1f5e'),L,3);for(let y=-220;y<0;y+=52)for(let x=-66;x<=66;x+=44)oval(q,x+(y/52&1)*14,y,5,5,'#e8a0d8aa');
    for(const s of[-1,1]){ink(q,`M${s*104} -60H${s*196}Q${s*212} -84 ${s*196} -104H${s*104}Z`,c(-104,-60),L,3);shine(q,'#ffd98a',s*140,-336,50,.7)}for(const[x,y]of[[-70,-384],[0,-436],[70,-384]]){shine(q,'#ffd98a',x,y,46,.8);oval(q,x,y,10,10,'#ffe9b0')}},
  /* 커다란 달과 은빛 실 */
  queen(q){shine(q,'#c9b8ff',0,-300,300,.7);oval(q,0,-300,196,196,'#efe6ff55');oval(q,0,-300,180,180,'#f4ecff');for(const[x,y,r]of[[-80,-350,30],[60,-390,20],[90,-270,36],[-40,-220,24],[-110,-260,14]])oval(q,x,y,r,r*.86,'#d6c6f4');
    q.globalAlpha=.75;for(const s of[-1,1]){for(let i=0;i<6;i++)ink(q,`M${s*(460-i*20)} -590Q${s*(260-i*14)} ${-300+i*44} ${s*(420-i*52)} 8`,null,'#d9ccff',1.8);for(let i=0;i<5;i++)ink(q,`M${s*(330-i*16)} ${-470+i*92}Q${s*(290-i*8)} ${-440+i*92} ${s*(420-i*22)} ${-430+i*92}`,null,'#d9ccff',1.4)}q.globalAlpha=1;
    for(const s of[-1,1])for(const[x,h,w]of[[250,130,26],[300,200,34],[352,120,24]]){ink(q,`M${s*x-w} 10L${s*x-w*.7} ${-h*.7} ${s*x} ${-h} ${s*x+w*.7} ${-h*.66} ${s*x+w} 10Z`,grad(q,-h,10,'#efe4ff','#9a86e6','#4a3aa0'),'#2a1f6a',2.5);ink(q,`M${s*x} ${-h}L${s*x-3} 8M${s*x-w*.7} ${-h*.7}L${s*x-3} ${-h*.5}L${s*x+w*.7} ${-h*.66}`,null,'#ffffff88',2)}
    for(const s of[-1,1])for(const[x,y]of[[392,-250],[300,-392]]){ink(q,`M${s*x} ${y-60}V${y-26}`,null,'#d9ccff',2);ink(q,`M${s*x} ${y-30}Q${s*x-24} ${y} ${s*x} ${y+40}Q${s*x+24} ${y} ${s*x} ${y-30}Z`,grad(q,y-30,y+40,'#ffffff','#b8a4f0'),'#3a2f86',2);for(let j=0;j<3;j++)ink(q,`M${s*x-13+j} ${y-6+j*14}q13 7 ${26-j*2} 0`,null,'#8a78d0',1.6)}},
  /* 빼앗은 등불이 매달린 타 버린 거목 */
  stag(q){const L='#14080c',c=(a,b)=>grad(q,a,b,'#4a2226','#6a2f28','#35181c');
    ink(q,'M-120 10C-70 -80 -80 -220 -60 -320C-120 -380 -250 -372 -340 -450L-330 -466C-240 -410 -140 -430 -78 -392C-100 -450 -150 -500 -160 -580L-142 -584C-120 -510 -60 -470 -30 -420C-20 -480 10 -530 6 -592H26C34 -520 20 -470 34 -416C70 -470 130 -500 150 -576L168 -570C160 -500 110 -440 82 -388C150 -420 250 -400 336 -458L346 -442C250 -370 130 -376 66 -316C80 -220 74 -80 124 10Z',c(-590,10),L,3.5);
    ink(q,'M-30 -10L-6 -110 -34 -190 4 -290M26 -30L40 -150',null,'#ff7a35',6);ink(q,'M-30 -10L-6 -110 -34 -190 4 -290M26 -30L40 -150',null,'#ffd08a',2);
    for(const[x,y,l]of[[-310,-440,90],[-236,-404,150],[-160,-398,80],[-128,-530,70],[128,-522,80],[170,-396,120],[246,-406,70],[312,-438,140]]){ink(q,`M${x} ${y}V${y+l}`,null,L,2);shine(q,'#ffb45e',x,y+l+20,58,.7);q.drawImage(lanternArt,x-14,y+l-2,28,41)}
    for(const s of[-1,1])for(let i=0;i<7;i++){const x=s*(180+i*30),y=2-(i%3)*18-(i>1&&i<5?14:0);shine(q,'#ff9a4a',x,y-14,34,.45);q.save();q.translate(x,y-14);q.rotate((i%2?1:-1)*(.5+i*.1));q.drawImage(lanternArt,-13,-19,26,38);q.restore()}},
  /* 일식의 고리와 깃털이 걸린 횃대 */
  owl(q){const L='#12081a';shine(q,'#ff8a4a',0,-330,300,.8);oval(q,0,-330,176,176,'#ffb45e');oval(q,0,-330,166,166,'#ffe2a8');oval(q,8,-326,158,158,'#1c0d1e');for(let i=0;i<20;i++){q.save();q.translate(0,-330);q.rotate(i*TAU/20);ink(q,`M-7 -188L0 ${i%2?-226:-262} 7 -188Z`,i%2?'#ff9a4acc':'#ffc270cc');q.restore()}
    for(const s of[-1,1]){ink(q,`M${s*300-26} 10L${s*300-14} -330 ${s*300-60} -400 ${s*300-46} -408 ${s*300} -356 ${s*300+40} -430 ${s*300+54} -422 ${s*300+18} -330L${s*300+28} 10Z`,grad(q,-430,10,'#5a2f48','#3a1c30','#241020'),L,3);ink(q,`M${s*180} -232Q${s*300} -262 ${s*430} -226V-208Q${s*300} -240 ${s*180} -214Z`,grad(q,-262,-208,'#6a3a50','#3a1c30'),L,2.5);
      for(const[d,h,c]of[[-96,74,'#7a5ab8'],[-60,96,'#5a4096'],[66,92,'#7a5ab8'],[104,66,'#5a4096']]){const x=s*300+d,y=-226;ink(q,`M${x} ${y}Q${x-19} ${y+h*.55} ${x} ${y+h}Q${x+19} ${y+h*.55} ${x} ${y}Z`,grad(q,y,y+h,c,'#2a1a50','#ffd98a'),L,2);ink(q,`M${x} ${y}V${y+h-8}`,null,'#d9c8ff88',1.6)}}}};
const arena={k:'',next:'',at:null,c:null};
const FIRE={oldroot:['#2f8f6a','#7bd38a','#e6ffd0'],turtle:['#2f8fa8','#7fdcff','#eaffff'],king:['#a83fae','#ff9fe0','#fff0ff'],queen:['#5a5ae0','#b8a8ff','#ffffff'],stag:['#d2452e','#ff9a4a','#ffe0a0'],owl:['#d2452e','#ffb45e','#fff0c0']};
const bowlArt=art2(80,110,40,100,q=>{ink(q,'M-16 6L-9 -50H9L16 6Z',grad(q,-50,6,'#8fa6a8','#3a4a5a'),'#141a28',2.2);ink(q,'M-28 -72Q-24 -44 0 -44Q24 -44 28 -72Z',grad(q,-72,-44,'#b8c8c4','#4a5a68'),'#141a28',2.4);ink(q,'M-32 -72H32V-80H-32Z','#c8d6d0','#141a28',2);ink(q,'M0 -40l6 9-6 9-6-9Z','#ffd98a')});
/* 무대 양쪽의 불은 보스의 체력이 줄수록 커져요 */
function drawArena(n,vis){const x=W/2;if(arena.at!==land){arena.at=land;arena.next=mobs.find(q=>MOBS[q.k].boss)?.k||bossOf(R.d)}const k=arena.next;if(arena.k!==k){arena.k=k;const z=touch?.8:1;arena.c&&(arena.c.width=0);arena.c=tile(AW,AH,q=>{q.translate(AW/2,AH-14);ARENA[k](q)},z)}
  if(vis(x,AW/2)){let y=-1e9;for(const d of[-200,0,200])y=Math.max(y,ground(x+d));const z=.76;g.globalAlpha=.88;g.drawImage(arena.c,x-AW/2*z,y+6-(AH-14)*z,AW*z,AH*z);g.globalAlpha=1;
    /* 발판은 늘 무대 앞에: 가려진 것만 한 번 더 그려요 */
    plats.forEach((p,i)=>{if(Math.abs(p.x-x)>AW/2*z+p.w/2+40||!vis(p.x,p.w))return;const s=Math.sin(p.sq*Math.PI)*.22*(p.k==='m');g.save();g.translate(p.x,p.y+(p.k==='m'?-2:0));g.scale(1+s*.5,1-s);g.drawImage(platArt[i],-p.w/2-40,-40,p.w+80,150);g.restore()})}
  const B=mobs.filter(q=>MOBS[q.k].boss&&!q.dead),p=B.length?1-Math.min(...B.map(q=>clamp(mobHp(q)/q.max,0,1))):0;
  for(const s of[-1,1])for(const d of[270,560]){const X=x+s*d;if(!vis(X,120))continue;const Y=ground(X)+4,on=!R.clear;g.save();g.translate(X,Y);put2(bowlArt);if(on){shine(g,FIRE[k][1],0,-100,70+60*p,.75);flames([[-13,-80],[13,-80],[0,-79]],n+d,20+34*p,0,FIRE[k])}g.restore()}}
/* 같은 지역이라도 방마다 빛이 조금씩 달라요: 둘째 방은 따뜻한 햇무리, 셋째 방은 낮게 깔린 안개 */
const ROOMLIGHT=[null,[null,['#c98a3a',.42,0],['#0b3a7a',.62,1]],[null,['#c04a80',.4,0],['#1a5ab8',.55,1]],[null,['#a86a20',.4,0],['#6a1438',.6,1]]];
function drawMood(){const m=ROOMLIGHT[land.zone]?.[(R.d-1)%4];if(!m)return;const h=cv.height,[c,a,low]=m;g.save();g.setTransform(1,0,0,1,0,0);const d=g.createLinearGradient(0,low?h*.75:0,0,low?h*.1:h*.7);d.addColorStop(0,c);d.addColorStop(1,c+'00');g.globalAlpha=low?a:a*1.25;if(!low)g.globalCompositeOperation='lighter';g.fillStyle=d;g.fillRect(0,0,cv.width,h);g.restore()}
