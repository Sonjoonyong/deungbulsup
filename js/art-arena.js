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
/* 무대에 결을 입히고, 위와 양옆은 어둠에, 아래는 안개에 잠기게 해요 */
const stage=c=>{const q=c.getContext('2d'),w=c.width,h=c.height,z=WASH[land.zone]||WASH[1];relief(c,touch?.8:1,{gray:.2,dark:'#6a7090'});q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';let d=q.createLinearGradient(0,0,0,h);d.addColorStop(0,z[3][0]);d.addColorStop(.55,z[2][1]);d.addColorStop(1,z[1][1]);q.globalAlpha=.3;q.fillStyle=d;q.fillRect(0,0,w,h);d=q.createLinearGradient(0,0,w,0);for(const[p,a]of[[0,'c0'],[.24,'00'],[.76,'00'],[1,'c0']])d.addColorStop(p,z[3][0]+a);q.globalAlpha=.8;q.fillStyle=d;q.fillRect(0,0,w,h);q.restore()};
const arena={k:'',next:'',at:null,c:null};
const FIRE={oldroot:['#2f8f6a','#7bd38a','#e6ffd0'],turtle:['#2f8fa8','#7fdcff','#eaffff'],king:['#a83fae','#ff9fe0','#fff0ff'],queen:['#5a5ae0','#b8a8ff','#ffffff'],stag:['#d2452e','#ff9a4a','#ffe0a0'],owl:['#d2452e','#ffb45e','#fff0c0']};
const bowlArt=art2(80,110,40,100,q=>{ink(q,'M-16 6L-9 -50H9L16 6Z',grad(q,-50,6,'#8fa6a8','#3a4a5a'),'#141a28',2.2);ink(q,'M-28 -72Q-24 -44 0 -44Q24 -44 28 -72Z',grad(q,-72,-44,'#b8c8c4','#4a5a68'),'#141a28',2.4);ink(q,'M-32 -72H32V-80H-32Z','#c8d6d0','#141a28',2);ink(q,'M0 -40l6 9-6 9-6-9Z','#ffd98a')});
const setArena=k=>{if(arena.k===k)return;arena.k=k;arena.c&&(arena.c.width=0);arena.c=tile(AW,AH,q=>{q.translate(AW/2,AH-14);ARENA[k](q)},touch?.8:1);stage(arena.c)};
/* 무대 양쪽의 불은 보스의 체력이 줄수록 커져요 */
function drawArena(n,vis){const x=W/2;if(arena.at!==land){arena.at=land;arena.next=mobs.find(q=>MOBS[q.k].boss)?.k||bossOf(R.d)}const k=arena.next;setArena(k);
  if(vis(x,AW/2)){let y=-1e9;for(const d of[-200,0,200])y=Math.max(y,ground(x+d));const z=.76;g.globalAlpha=.88;g.drawImage(arena.c,x-AW/2*z,y+6-(AH-14)*z,AW*z,AH*z);g.globalAlpha=1;
    /* 발판은 늘 무대 앞에: 가려진 것만 한 번 더 그려요 */
    plats.forEach((p,i)=>{if(Math.abs(p.x-x)>AW/2*z+p.w/2+40||!vis(p.x,p.w))return;const s=Math.sin(p.sq*Math.PI)*.22*(p.k==='m');g.save();g.translate(p.x,p.y+(p.k==='m'?-2:0));g.scale(1+s*.5,1-s);g.drawImage(platAt(i),-p.w/2-40,-40,p.w+80,150);g.restore()})}
  const B=mobs.filter(q=>MOBS[q.k].boss&&!q.dead),p=B.length?1-Math.min(...B.map(q=>clamp(mobHp(q)/q.max,0,1))):0;
  for(const s of[-1,1])for(const d of[270,560]){const X=x+s*d;if(!vis(X,120))continue;const Y=ground(X)+4,on=!R.clear;g.save();g.translate(X,Y);put2(bowlArt);if(on){shine(g,FIRE[k][1],0,-100,70+60*p,.75);flames([[-13,-80],[13,-80],[0,-79]],n+d,20+34*p,0,FIRE[k])}g.restore()}}
/* 같은 지역이라도 방마다 빛이 조금씩 달라요: 둘째 방은 따뜻한 햇무리, 셋째 방은 낮게 깔린 안개 */
const ROOMLIGHT=[null,[null,['#c98a3a',.42,0],['#0b3a7a',.62,1]],[null,['#c04a80',.4,0],['#1a5ab8',.55,1]],[null,['#a86a20',.4,0],['#6a1438',.6,1]]];
function drawMood(){const m=ROOMLIGHT[land.zone]?.[(stepOf(R.d)-1)%3];if(!m)return;const h=cv.height,[c,a,low]=m;g.save();g.setTransform(1,0,0,1,0,0);const d=g.createLinearGradient(0,low?h*.75:0,0,low?h*.1:h*.7);d.addColorStop(0,c);d.addColorStop(1,c+'00');g.globalAlpha=low?a:a*1.25;if(!low)g.globalCompositeOperation='lighter';g.fillStyle=d;g.fillRect(0,low?h*.1:0,cv.width,low?h*.9:h*.7);g.restore()}
/* ----- 보스가 나타나는 순간: 저마다 다르게. 자리와 판정은 처음부터 그대로고 보이는 것만 달라요 ----- */
const ENTER=1.35;
function bossEnter(q,n){const u=(n-R.at)/ENTER;if(calm||R.k!=='boss'||R.clear||q.act||u<0||u>=1.5)return false;const p=clamp(u,0,1),e=1-(1-p)**3,k=q.k,y=q.y+2,c=FIRE[k][1];
  if(k==='queen'||k==='owl'||k==='moth'){ // 하늘에서 빛가루를 뿌리며 내려와요
    if(p<1){g.save();g.globalCompositeOperation='lighter';const y1=ground(q.x),m=g.createLinearGradient(0,y1-620,0,y1);m.addColorStop(0,c+'00');m.addColorStop(.6,c);m.addColorStop(1,c+'00');g.globalAlpha=.4*Math.sin(p*Math.PI);g.fillStyle=m;g.beginPath();g.moveTo(q.x-50,y1-620);g.lineTo(q.x+50,y1-620);g.lineTo(q.x+190,y1);g.lineTo(q.x-190,y1);g.fill();g.restore()}
    g.save();g.translate(0,-430*(1-e));drawMob(q,n);g.restore();
    for(let i=0;i<14;i++){const v=u*1.1-i*.05;if(v<=0||v>=1)continue;g.globalAlpha=1-v;glint(g,q.x+Math.sin(i*2.4+v*3)*(60+i*9),y-440*(1-e)-20+v*150,16*(1-v)+4)}g.globalAlpha=1}
  else if(k==='stag'){ // 불길 속에서 걸어 나와요
    g.save();g.translate(-q.f*150*(1-e),0);drawMob(q,n);g.restore();const w=Math.sin(Math.min(1,u/1.3)*Math.PI);if(w>0){g.save();g.translate(q.x-q.f*70*(1-e),y);shine(g,'#ff7a3a',0,-90,260,.8*w);g.beginPath();g.moveTo(-190,-420);g.lineTo(190,-420);g.lineTo(190,-6);for(let i=19;i>=-19;i--)g.lineTo(i*10,ground(q.x-q.f*70*(1-e)+i*10)-y+(i%2?1:-9));g.lineTo(-190,-420);g.clip();g.scale(3.2,1);g.globalAlpha=.92;flames([[-52,4],[-37,8],[-21,4],[-5,9],[10,5],[26,8],[42,4]],n,24+170*w*(1-p*.55),0);g.restore()}}
  else if(k==='spider'){ // 거미줄 한 가닥에 매달려 내려와요
    const d=-560*(1-e);g.save();g.globalAlpha=clamp((1.5-u)*3,0,1);ink(g,`M${q.x} ${y-900}V${y+d-120}`,null,'#c9f4ff',2.6);shine(g,c,q.x,y+d-140,60,.7);g.restore();g.save();g.translate(0,d);drawMob(q,n);g.restore();
    if(u>.8){const v=(u-.8)/.7;for(let i=0;i<12;i++){g.globalAlpha=1-v;glint(g,q.x+(i-5.5)*46*(.6+v),y-10-Math.sin(v*Math.PI)*(40+i*7%50),14*(1-v)+3)}g.globalAlpha=1}}
  else{ // 땅을 가르고 솟아올라요
    const G=ground(q.x),H=q.h+190;g.save();if(p<1){g.beginPath();g.rect(q.x-420,G-900,840,906);g.clip()}g.translate(Math.sin(n*52)*5*(1-p),H*(1-e));drawMob(q,n);g.restore();
    const a=clamp(1.5-u,0,1)*Math.min(1,u*6);for(let i=0;i<13;i++){const s=(i-6)/6,X=q.x+s*(q.w+70);puff(k==='king'?'#b58ae0':'#8fb0a0',X,ground(clamp(X,0,W))-8-16*Math.sin(p*3+i),(26+(i*7%5)*7)*(.6+u*.6),a*.75)}
    if(p<1)for(let i=0;i<10;i++){const v=(u*1.5+i*.17)%1,s=(i%2?1:-1)*(.4+i*.07);g.save();g.translate(q.x+s*(q.w*.7+v*120),G-Math.sin(v*Math.PI)*(90+i*9));g.rotate(v*7+i);g.drawImage(jointArt,-9,-11,18,22);g.restore()}}
  return true}
/* ----- 쓰러지는 순간: 무릎을 꿇고 몸에서 빛이 새어 나오다가, 빛가루가 되어 올라가요 ----- */
const FALL=2.6;
function bossFall(q,n){const s=n-q.dead;if(s<0||s>=FALL)return;const k=q.k,c=FIRE[k]?.[1]||'#fff2c4',a=MART[k],x=q.x,y=q.y+2,my=y-q.h*.42,t=calm?0:n,A=clamp(s/.95,0,1),B=clamp((s-.85)/(FALL-.85),0,1);
  if(s<.95){q.ghost??={...q,act:null,vx:0,vy:0,hit:-9,jolt:null,mine:0,by:new Map(),sl0:0,stun:1e12,el:0};g.save();if(!calm)g.translate(Math.sin(n*64)*4*A,0);drawMob(q.ghost,n);g.restore()}
  g.save();g.globalCompositeOperation='lighter';const R1=q.h*(.6+2.1*A)*(1-B*.3);for(let i=0;i<11;i++){const on=clamp(A*13-i,0,1)*(1-B)**1.5;if(!on)continue;g.save();g.translate(x,my);g.rotate(i*2.4+t*.25);const m=g.createLinearGradient(0,0,R1,0);m.addColorStop(0,'#fffbe6');m.addColorStop(.35,c);m.addColorStop(1,c+'00');g.globalAlpha=on*.62;g.fillStyle=m;g.beginPath();g.moveTo(0,0);g.lineTo(R1,-9-i%3*9);g.lineTo(R1,9+i%3*9);g.fill();g.restore()}g.restore();
  shine(g,'#fff2c4',x,my,q.h*(.35+1.5*A*A),(.25+.75*A)*(1-B));
  if(B>0){const z=q.s;if(a&&B<.8){g.save();g.globalAlpha=(1-B/.8)**1.4*.95;g.translate(x,y-40*B*B);g.scale(q.f*z*(1+.05*B),z*(.86+.14*B));g.drawImage(whiteOf(a),-a.ax,-a.ay,a.w,a.h);g.restore()}
    const N=touch?26:42;for(let i=0;i<N;i++){const d=(i*.618)%1*.35,v=clamp((B-d*.6)/(1-d*.6),0,1);if(!v||v>=1)continue;const X=x+((i*.381)%1-.5)*q.w*2.6+Math.sin(v*5+i)*22,Y=y-((i*.733)%1)*q.h-v*v*300-v*50;g.globalAlpha=Math.sin(Math.min(1,v*1.15)*Math.PI)**.7||0;i%3?oval(g,X,Y,5.4-3*v,5.4-3*v,i%2?c:'#fffbe6'):glint(g,X,Y,20*(1-v)+6)}g.globalAlpha=1;
    const w=clamp(B*2.4,0,1);if(w<1){g.strokeStyle=c;g.globalAlpha=1-w;g.lineWidth=10*(1-w)+1;g.beginPath();g.ellipse(x,y-4,60+520*w,8+44*w,0,0,TAU);g.stroke();g.globalAlpha=1}}}
