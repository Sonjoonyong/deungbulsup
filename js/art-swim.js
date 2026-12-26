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
const SWMORE={strip:()=>miniStrip(),town:()=>swTown(),weed0:()=>swWeed(0),weed1:()=>swWeed(1),net:()=>waterNet(),top:()=>waterTop(),ray:()=>waterRay()};
function swBakeOne(){for(const k of[...Object.keys(SWMORE),...Object.keys(SWART)])if(!miniArt?.[k]||miniArt.ep!==R.ep){SWMORE[k]?SWMORE[k]():swPic(k);return}}

/* ----- 땅에서 보는 물: 차오를 때와 빠질 때 ----- */
function drawFlood(n,L,T){const m=mini,B=T+vh;if(m.ph===0)swBakeOne();const u=m.ph===0?clamp((m.at-.25)/(MINI.swap-.25),0,1):m.ph===3?1-clamp((m.at-MINI.land)/(MINI.out-MINI.land-.25),0,1):0;if(u<=0)return;
  const Y=lerp(B+30,T-40,u*u*(3-2*u)),A=.62+.38*clamp((u-.8)/.2,0,1),t=now(),wave=(x,k)=>Y+Math.sin(x*.012+t*2.2+k)*9*(calm?.4:1)+Math.sin(x*.031-t*3.1+k*2)*4;
  g.save();for(const[k,c,a]of[[1.4,'#8fb0bc',.3*A],[0,null,A]]){g.globalAlpha=a;g.fillStyle=c||grad(g,Y,Math.max(Y+vh*.9,B),'#3c5f70','#1c3a4b','#0a1a26');g.beginPath();g.moveTo(L-10,B+20);for(let x=L-10;x<=L+vw+20;x+=22)g.lineTo(x,wave(x,k)-(k?9:0));g.lineTo(L+vw+20,B+20);g.fill()}
  g.globalAlpha=.85;g.strokeStyle='#dbe8ea';g.lineWidth=2;g.beginPath();for(let x=L-10;x<=L+vw+20;x+=22)g.lineTo(x,wave(x,0));g.stroke();
  const r=rngOf(9);g.globalAlpha=.7;for(let i=0;i<(calm?6:16);i++){const x=L+r()*vw,s=3+r()*6,h=Math.max(40,B-Y),y=B-((t*(60+r()*70)+r()*900)%h);if(y>wave(x,0)+8)swDot(x+Math.sin(t*2+i)*6,y,s)}g.restore()}


/* ----- 물속 ----- */
/* 물의 깊이: 위는 달빛이 스미는 청록, 아래는 깊은 남색. 물 위의 달과 연잎은 물낯 너머로 흐려져요 */
const waterDeep=()=>miniPic('deep',()=>{const c=mk(8,256),q=c.getContext('2d'),d=q.createLinearGradient(0,0,0,256);[[0,'rgba(108,168,178,.62)'],[.07,'rgba(62,116,132,.66)'],[.3,'rgba(30,74,94,.72)'],[.62,'rgba(17,48,68,.66)'],[1,'rgba(5,17,30,.88)']].forEach(([s,k])=>d.addColorStop(s,k));q.fillStyle=d;q.fillRect(0,0,8,256);return c});
/* 물속에 어른거리는 빛 그물: 이어 붙일 수 있는 무늬 */
const waterNet=()=>miniPic('net',()=>{const c=mk(384,128),q=c.getContext('2d'),r=rngOf(21),P=[];for(let j=0;j<4;j++)for(let i=0;i<8;i++)P.push([(i+.5*(j%2)+(r()-.5)*.62)*48,(j+.5+(r()-.5)*.6)*32,i,j]);q.lineCap='round';const at=(i,j)=>{const p=P[(j%4)*8+(i%8+8)%8];return[p[0]+(i>=8?384:i<0?-384:0),p[1]+(j>=4?128:0)]};
  for(let j=-1;j<4;j++)for(let i=-1;i<9;i++){const J=(j+4)%4,oy=j<0?-128:0,[x,y]=at(i,J);for(const[a,b]of[[i+1,J],[i+(J%2),J+1],[i+(J%2)-1,J+1]].filter((_,z)=>z!==((i+8)%8*5+J*3)%4)){const[X,Y]=at(a,b);if(Math.hypot(X-x,Y-y)>110)continue;const mx=(x+X)/2+Math.sin(i*3+j)*13,my=(y+Y)/2+Math.cos(i*2+j*3)*11;for(const[w,al]of[[9,.035],[4,.07],[1.1,.13]]){q.strokeStyle=`rgba(214,244,244,${al})`;q.lineWidth=w*(.7+((i+j*3)%3+3)%3*.25);q.beginPath();q.moveTo(x,y+oy);q.quadraticCurveTo(mx,my+oy,X,Y+oy);q.stroke()}}}
  /* 위아래 끝은 스며들게 */
  q.globalCompositeOperation='destination-in';const e=q.createLinearGradient(0,0,0,128);e.addColorStop(0,'#000a');e.addColorStop(.3,'#000');e.addColorStop(1,'#0000');q.fillStyle=e;q.fillRect(0,0,384,128);return c});
/* 물낯: 아래에서 올려다본 출렁이는 거울 */
const waterTop=()=>miniPic('top',()=>{const c=mk(640,84),q=c.getContext('2d'),wv=(x,k)=>Math.sin(x/640*TAU*2+k)*5+Math.sin(x/640*TAU*5+k*2)*3;for(const[y,a,k]of[[50,.16,2],[34,.26,.8],[21,.5,0]]){const d=q.createLinearGradient(0,0,0,y+9);d.addColorStop(0,`rgba(226,248,246,${a})`);d.addColorStop(.75,`rgba(150,206,212,${a*.7})`);d.addColorStop(1,`rgba(214,244,244,${a*1.1})`);q.fillStyle=d;q.beginPath();q.moveTo(0,0);for(let x=0;x<=640;x+=8)q.lineTo(x,y+wv(x,k));q.lineTo(640,0);q.fill();q.strokeStyle=`rgba(236,252,250,${a*1.5})`;q.lineWidth=1.3;q.beginPath();for(let x=0;x<=640;x+=8)q.lineTo(x,y+wv(x,k));q.stroke()}
  const r=rngOf(4);q.strokeStyle='rgba(240,254,252,.5)';for(let i=0;i<18;i++){const x=r()*600,y=3+r()*16,w=14+r()*44;q.lineWidth=.8+r()*1.6;q.beginPath();q.moveTo(x,y);q.quadraticCurveTo(x+w/2,y+3+r()*3,x+w,y);q.stroke()}return c});
/* 위에서 비껴 드는 빛기둥 하나 */
const waterRay=()=>miniPic('ray',()=>{const c=mk(128,256),q=c.getContext('2d'),r=rngOf(8);for(let i=0;i<6;i++){const x=52+i*11+r()*8,w=4+r()*9,al=.05+r()*.05;for(const k of[2.4,1.5,.8]){const d=q.createLinearGradient(0,0,0,256);d.addColorStop(0,`rgba(206,244,240,${al})`);d.addColorStop(.6,`rgba(150,214,220,${al*.35})`);d.addColorStop(1,'rgba(150,214,220,0)');q.fillStyle=d;const a=w*k/2;q.beginPath();q.moveTo(x-a,0);q.lineTo(x+a,0);q.lineTo(x+a*1.9-44,256);q.lineTo(x-a*1.9-44,256);q.fill()}}q.globalCompositeOperation='destination-in';const e=q.createLinearGradient(0,0,128,0);e.addColorStop(0,'#0000');e.addColorStop(.25,'#000');e.addColorStop(.75,'#000');e.addColorStop(1,'#0000');q.fillStyle=e;q.fillRect(0,0,128,256);return c});
/* 가라앉은 마을: 기울어진 집과 종탑, 끊어진 돌다리. 창에는 아직 불이 있어요 */
const SWTOWN={w:1240,h:330};
const swTown=()=>miniPic('town',S=>{const K=S*.62,{w,h}=SWTOWN;return tile(w,h,q=>{const r=rngOf(31),B=h-12,A={wall:'#1c4153',roof:'#143444',line:'#0f2a39',lit:'#5b98a4'},win=(x,y,s)=>{ink(q,`M${x-7*s} ${y+10*s}V${y-6*s}Q${x} ${y-16*s} ${x+7*s} ${y-6*s}V${y+10*s}Z`,'#ffd48a');ink(q,`M${x} ${y-12*s}V${y+10*s}M${x-7*s} ${y}H${x+7*s}`,null,'#143444',1.8*s);shine(q,'#ffc46a',x,y,34*s,.55)},
      house=(x,s,a,k)=>{q.save();q.translate(x,B);q.rotate(a);const W=54*s,H=84*s;ink(q,`M${-W} 40V${-H}H${W}V40Z`,A.wall);ink(q,`M${-W*1.26} ${-H+4}L${-W*.5} ${-H-58*s}H${W*.56}L${W*1.26} ${-H+4}Q0 ${-H-8*s} ${-W*1.26} ${-H+4}Z`,A.roof);ink(q,`M${-W*1.26} ${-H+4}L${-W*.5} ${-H-58*s}H${W*.56}`,null,A.lit,2.4);for(let i=1;i<4;i++)ink(q,`M${-W*(1.22-i*.18)} ${-H-i*14*s}H${W*(1.22-i*.18)}`,null,A.line,2);for(let i=0;i<7;i++){const u=r();ink(q,`M${lerp(-W,W,u)} ${-H-4}q${(r()-.5)*10} -9 ${(r()-.5)*8} ${-16-r()*12}`,null,'#2f7270',2.4)}win(-W*.42,-H*.55,s);if(k)win(W*.42,-H*.5,s);ink(q,`M${W*.2} 40V${-H*.34}H${W*.7}V40Z`,A.line);q.restore()};
    house(150,1.05,-.07,1);house(300,.78,.1,0);
    /* 종탑 */
    q.save();q.translate(520,B);q.rotate(.075);ink(q,'M-36 40V-176H36V40Z',A.wall);ink(q,'M-46 -170H46L38 -186H-38Z',A.lit);ink(q,'M-32 -186V-236H-24V-186ZM24 -186V-236H32V-186Z',A.wall);ink(q,'M-44 -232Q-18 -250 0 -306Q18 -250 44 -232Z',A.roof);ink(q,'M-44 -232Q-18 -250 0 -306',null,A.lit,2.6);ink(q,'M-15 -196Q-13 -222 0 -224Q13 -222 15 -196L19 -190H-19Z','#c9a86a','#143444',2);oval(q,0,-189,4,4,'#c9a86a');shine(q,'#ffd48a',0,-206,56,.6);win(0,-120,1.2);for(const y of[-90,-40,-146])ink(q,`M-36 ${y}H36`,null,A.line,2);for(let i=0;i<8;i++)ink(q,`M${-34+i*9} -184q${(r()-.5)*12} 14 ${(r()-.5)*8} ${20+r()*26}`,null,'#2f7270',2.4);q.restore();
    /* 무너진 돌다리 */
    ink(q,`M660 ${B+20}V${B-96}Q700 ${B-122} 760 ${B-124}L772 ${B-110} 764 ${B-98} 780 ${B-92}Q752 ${B-88} 742 ${B+20}H716Q716 ${B-66} 690 ${B-66}V${B+20}Z`,A.wall);ink(q,`M660 ${B-96}Q700 ${B-122} 760 ${B-124}`,null,A.lit,2.4);ink(q,`M890 ${B+20}Q884 ${B-60} 858 ${B-86}L866 ${B-100} 856 ${B-112}Q910 ${B-116} 950 ${B-84}V${B+20}Z`,A.wall);ink(q,`M856 ${B-112}Q910 ${B-116} 950 ${B-84}`,null,A.lit,2.4);for(let i=0;i<5;i++)ink(q,`M${782+i*15} ${B+4}l6 ${-9-r()*8} 9 3 3 9Z`,A.roof);
    house(1060,1.12,.055,1);house(1190,.66,-.12,0);
    q.globalCompositeOperation='source-atop';q.fillStyle=grad(q,h-130,h,'#0b2a3a00','#0b2a3ae0');q.fillRect(0,h-130,w,130);q.globalCompositeOperation='source-over';brush(q,w*K,h*K,.55,.8*K)},K)});
/* 흔들리는 물풀 둘: 0 넓은 잎 다시마, 1 가는 마름. 밑동이 가운데 아래 */
const swWeed=v=>miniPic('weed'+v,S=>tile(120,300,q=>{const r=rngOf(50+v);q.translate(60,296);const C=v?['#123a40','#1c5254','#377872']:['#0f323e','#1a4a55','#33706f'];
    for(let i=0;i<(v?7:5);i++){const o=(i-(v?3:2))*(v?11:15),H=(v?170:210)+r()*80,l=o*.9+(r()-.5)*26,P=[];for(let k=0;k<=5;k++){const u=k/5;P.push([o*.4+l*u+Math.sin(u*7+i*2)*8*u,-H*u])}
      if(v){stem(q,P,2.6,.8,C[i%2],C[2]);for(let k=1;k<13;k++){const u=k/13,x=o*.4+l*u+Math.sin(u*7+i*2)*8*u;for(const s of[-1,1])oval(q,x+s*8*(1.1-u),-H*u-3,9.5*(1.15-u),2.7,C[(k+i)%3],-s*.55)}}
      else{stem(q,P,8.5,2,C[i%2],C[2]);for(let k=1;k<9;k++){const u=k/9,x=o*.4+l*u+Math.sin(u*7+i*2)*8*u;ink(q,`M${x} ${-H*u}q${(k%2?1:-1)*12} -7 ${(k%2?1:-1)*(22-u*10)} 5q${(k%2?-1:1)*9} 5 ${(k%2?-1:1)*(22-u*10)} 0Z`,C[(k+i)%2+(k%3===0?1:0)])}}}},S*.62));
/* 물고기 그림자: 몸과 꼬리 */
const swFish=()=>miniPic('fish',S=>tile(34,16,q=>{q.translate(17,8);ink(q,'M15 0Q8 -6.500 -2 -4.500Q-7 -3 -10 0Q-7 3 -2 4.500Q8 6.500 15 0ZM-9 0L-16 -5.500 -14 0 -16 5.500Z','#0c2a38');ink(q,'M13 -1Q7 -5.500 -2 -3.500',null,'#7fb8c4',1.3);oval(q,10,-1,1,1,'#cfeef0')},S*1.2));
/* 더하는 빛 무늬를 화소에 맞춰 이어 붙여요(겹치면 이음매가 하얗게 보여요). S=화면 배율 */
const swTile=(q,c,off,x0,x1,W0,y,h,S)=>{const w=Math.round(W0*S)/S;for(let x=x0-((off%w)+w)%w;x<x1;x+=w)q.drawImage(c,Math.round(x*S)/S,y,w,h)};
/* 가로로 흘러가며 되풀이되는 자리. f(가로, 번호) */
const swRow=(way,gap,x0,x1,f)=>{for(let i=Math.floor((way+x0)/gap);i*gap<way+x1;i++)f(i*gap-way,i)};
/* 먼 물속: 깊이 → 빛기둥 → 마을 → 물고기 떼와 먼 물풀 → 빛 그물. 먼 배경과 함께 작은 캔버스에 모여요 */
function swFar(q,D,t){const H=vh,W0=vw;q.drawImage(waterDeep(),0,0,vw+1,vh+1);const few=trim>1,low=H*.5+206;
  if(!few){q.globalCompositeOperation='lighter';const ray=waterRay();swRow(D*.16,touch?330:260,-260,W0,(x,i)=>{q.globalAlpha=.62+.3*Math.sin(t*.55+i*2.3);const w=190+(i%3+3)%3*60,k=Math.sin(t*.21+i)*18;q.drawImage(ray,x+k,-20,w,H*.98)});q.globalAlpha=1;q.globalCompositeOperation='source-over'}
  const{w,h}=SWTOWN,town=swTown();q.globalAlpha=.86;swRow(D*.3,w+140,-w,W0,x=>q.drawImage(town,x,low-h,w,h));q.globalAlpha=1;
  if(few)return;
  /* 물고기 떼는 앞쪽을 바라보고 저마다 조금씩 처지며 헤엄쳐요 */
  const fish=swFish();for(let k=0;k<2;k++){const N=trim?6:10,span=W0+560,X=span-((D*(.42+k*.1)+t*14+k*640)%span)-160,Y=H*(.3+k*.3)+Math.sin(t*.4+k*2)*20;if(X>W0+90)continue;for(let i=0;i<N;i++){const a=i*2.4+k,x=X+Math.cos(a)*(18+i*7.5)+Math.sin(t*.8+i)*5,y=Y+Math.sin(a)*(9+i*2.7)+Math.sin(t*1.1+i*1.7)*4,s=.68+(i*7%5)*.09+k*.12,f=1+(calm?0:Math.sin(t*9+i*2)*.08);q.globalAlpha=.8;q.drawImage(fish,x-17*s*f,y-8*s,34*s*f,16*s)}}
  q.globalAlpha=.72;swRow(D*.52,210,-90,W0+60,(x,i)=>swSwayPut(q,swWeed(i&1),x+(i*37%60),low+6,.72+(i*13%7+7)%7*.05,t+i,.6));q.globalAlpha=1;
  q.globalCompositeOperation='lighter';const net=waterNet();for(const[y,k,v,a,W]of[[0,H*.36,.35,.5,640],[H*.2,H*.5,.5,.16,900]].slice(0,touch?1:2)){q.globalAlpha=a;swTile(q,net,D*v+t*(W>600?17:-12),0,W0,W,y,k,touch&&MV.S>FAR?FAR:MV.S)}q.globalAlpha=1;q.globalCompositeOperation='source-over'}
/* 물풀 하나: 밑동을 붙잡고 위쪽이 물살에 밀려요 */
const swSwayPut=(q,c,x,y,s,t,k=1)=>{q.save();q.translate(x,y);q.transform(1,0,.12+(calm?0:Math.sin(t*1.1)*.13+Math.sin(t*2.3+1)*.04)*k,1,0,0);q.scale(s,s);q.drawImage(c,-60,-296,120,300);q.restore()};
function drawSwim(t,dt){const m=mini,D=m.D,BED=474,tm=calm?0:t;miniRoom(t,dt,{way:D,gy:BED,swim:1,dim:.96,veil:'#122a38',
  hue:[.8,1,1.1],far:q=>swFar(q,D,tm),
  back(n,lights){miniScenery(BED,D,lights,9);
    /* 가까운 물풀과 바닥에서 올라오는 물방울 줄기 */
    if(trim<2)swRow(D,330,MV.x0-80,MV.x1+80,(X,i)=>{const h=(i*7919%997+997)%997,x=W/2+X+h%150;swSwayPut(g,swWeed(h&1),x,BED-496,.62+h%5*.09,tm+h);if(h%3===0&&!calm)for(let k=0;k<(trim?4:7);k++){const u=(t*.16+k/7+h*.01)%1;g.globalAlpha=Math.min(1,u*8,(1-u)*4)*.8;swDot(x+46+Math.sin(u*14+k)*7,BED-502-u*430,2+(k*5+h)%4+u*2.4)}g.globalAlpha=1});
    miniGround(BED,D);
    m.q.laps.forEach((s,i)=>{if(i)miniLine(s-D+SWIM.x,D>=s-6,lights,0,BED)})},
  body(n,lights){const{x0,x1}=MV,wx=X=>W/2+X,seen=(X,w)=>X>x0-w&&X<x1+w;
    for(const o of m.O){const X=o.k==='b'?swBiteX(o,D):o.s-D;if(!seen(X,80))continue;
      if(o.k==='p'){const h=swGap(o,m)/2,Y=swSway(o,D),d=(o.v+1)%3;swPut('u'+o.v,wx(X-52),Y+h-506);swPut('d'+d,wx(X-52),Y-h-974);lights.push([wx(X-20),Y+h-440,120,'#9fd4dc',.34],[wx(X-20),Y-h-560,120,'#bfe6ea',.4]);if(o.v===2)lights.push([wx(X),Y+h-412,130,'#ffcf86',.8]);if(d===2)lights.push([wx(X),Y-h-588,130,'#ffcf86',.8])}
      else if(o.k==='j'){const Y=swJel(o,D)-500,x=wx(X),p=calm?0:Math.sin(t*3.2+o.ph)*.09;g.lineCap='round';for(let i=0;i<7;i++){const a=(i-3)*7.6,fat=i%2,w=Math.sin(t*2.3+i*.9+o.ph)*8,l=(fat?34:50+i%3*5)*(1-p);for(const[lw,c]of fat?[[5,'rgba(120,180,196,.2)'],[2.4,'rgba(196,232,232,.42)']]:[[1.3,'rgba(176,220,226,.5)']]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(x+a,Y+7);g.bezierCurveTo(x+a+w,Y+7+l*.35,x+a*.8-w,Y+7+l*.65,x+a*.7+w*.8,Y+7+l);g.stroke()}}
        g.save();g.translate(x,Y);g.scale(1+p,1-p);swPut('jelly',-42,-40);g.restore();lights.push([x,Y,150,'#a9dcf2',.85])}
      else if(o.k==='m'){g.save();g.translate(wx(X),o.y-500+(calm?0:Math.sin(t*1.4+o.ph)*2));g.rotate(Math.sin(t*.5+o.ph)*.3);swPut('mine',-42,-42);g.restore();lights.push([wx(X),o.y-500,95,'#8fb8e0',.7])}
      else{miniMob('eel'+Math.round(o.s),'eel',X,o.y+30,-1);lights.push([wx(X),o.y-500,125,'#8fd8ff',.6]);if(!calm)for(let i=0;i<3;i++){const u=(t*1.3+i/3+o.ph)%1;g.globalAlpha=(1-u)*.7;swDot(wx(X)+44+u*70,o.y-500+Math.sin(u*9+i*2)*9-u*16,2.4+i-u*1.5)}g.globalAlpha=1}}
    miniGems(m,lights);swChase(m,D,t,n,lights);
    for(const b of swBubs)if(b.x>MV.L-9&&b.x<MV.L+vw+9){g.globalAlpha=Math.min(1,b.l*1.6);swDot(b.x+Math.sin(t*4+b.p)*2,b.y,b.r)}g.globalAlpha=1},
  /* 빛 다음에: 출렁이는 물낯, 바닥에 어른대는 빛, 앞으로 흐르는 물살 */
  wash(){const{x0,y0,x1,y1}=MV,top=waterTop(),wd=760;g.globalCompositeOperation='lighter';g.globalAlpha=.62;const Y=Math.min(-500,y0-500)-6+Math.sin(tm*.9)*3;swTile(g,top,D*.8+tm*24,W/2+x0,W/2+x1,wd,Y,74,MV.S);
    if(trim<2){const net=waterNet(),w2=520;g.globalAlpha=.7+.1*Math.sin(tm*1.3);swTile(g,net,D+tm*20,W/2+x0,W/2+x1,w2,BED-512,40,MV.S);
      if(!calm){g.strokeStyle='#cfeef0';g.lineCap='round';g.lineWidth=1.4;g.globalAlpha=.2;g.beginPath();const w=x1-x0+320;for(let i=0;i<(trim?5:9);i++){const x=W/2+x1+160-((D*1.25+t*46+i*263)%w),y=-470+(i*149%400)+Math.sin(t*.7+i)*8,l=70+i%4*34;g.moveTo(x,y);g.bezierCurveTo(x+l*.35,y-6,x+l*.65,y+6,x+l,y)}g.stroke()}}g.globalAlpha=1;g.globalCompositeOperation='source-over'},
  /* 닿으면 안 되는 끝에만 가는 선 */
  over(n){const{x0,x1}=MV,jaw=swJaw(m,D).x;for(const o of m.O){const X=o.k==='b'?swBiteX(o,D):o.s-D;if(jaw>-480&&X<jaw+50)continue;if(o.k==='p'&&X>x0-50&&X<x1+50){const h=swGap(o,m)/2,Y=swSway(o,D)-500,r=SWIM.pill,x=W/2+X;miniEdgeRed(()=>{g.arc(x,Y+h+r,r,Math.PI*1.14,-Math.PI*.14)},.5,1.2);miniEdgeRed(()=>{g.arc(x,Y-h-r,r,Math.PI*.14,Math.PI*.86)},.5,1.2)}
      else if(o.k==='b'&&X>=x1-20&&X<x1+560)swWarn(x1,o.y,1-(X-x1)/560,t);else if((o.k==='j'||o.k==='m')&&X>x0-40&&X<x1+40)miniEdgeRed(()=>o.k==='j'?g.ellipse(W/2+X,swJel(o,D)-500-3,SWIM.jelly+5,SWIM.jelly+4,0,.15*Math.PI,.85*Math.PI):g.arc(W/2+X,o.y-500,SWIM.mine+9,0,TAU),o.k==='j'?.42:.34,1)}
    const J=swJaw(m,D);if(J.warn){const X=W/2+SWIM.reach+26,a=J.warn*(calm?.9:.72+.28*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,-454,X,-46,a,2);g.restore()}}})}
/* ----- 헤엄치는 사람 -----
   몸을 물살 쪽으로 눕히고, 저을 때마다 쭉 뻗었다가 미끄러져요. 발은 저은 뒤에 세게, 쉴 때는 천천히 차요. 자리는 그대로예요 */
function swRider(e,n,t,lights){const own=e===me,z=e.swz??={a:1.1,t:n,vy:0,ph:e.seed||0,kick:-9},dt=clamp(n-z.t,0,.1),x=e.x,y=e.y-40,vy=e.vy||0;z.t=n;
  if(e.bub){const s=62*(1+Math.sin(t*2.6)*.025);z.a+=clamp(.22*Math.sin(t*1.3+(e.seed||0))-z.a,-6*dt,6*dt);g.save();g.translate(x,y);g.scale(.8,.8);g.rotate(z.a);g.translate(0,42);hero(g,swBody(e,0,0,z.ph),t);g.restore();lights.push([x,y,own?215:180,COLORS[e.c]||COLORS[0],own?.62:.34]);g.drawImage(trapArt.c,x-s,y-s,s*2,s*2);lights.push([x,y,150,'#cfeaff',.6]);return}
  if(vy<z.vy-110&&vy<-90&&n-z.kick>.12){z.kick=n;if(!own&&!calm)for(let i=0;i<2;i++)swimBubble(x-22+(Math.random()-.5)*14,y+16+i*4)}z.vy=vy;
  const k=clamp(1-(n-z.kick)/.42,0,1),pull=calm?0:Math.sin(k*Math.PI)*.9,aim=1.16+clamp(vy/420,-1,1)*.62+clamp((e.vx||0)/235,-1,1)*.1;z.a+=clamp(aim-z.a,-5*dt,5*dt);z.ph+=dt*(calm?2:5.5+k*17);
  const safe=own&&(e.inv||0)>n&&Math.sin(n*22)<-.2,roll=calm?0:Math.sin(t*1.9+(e.seed||0)*2)*.07;g.save();g.translate(x,y);if(safe)g.globalAlpha=.55;
  /* 저을 때 뒤로 밀려나는 물살 */
  if(k>.02&&!calm){g.save();g.rotate(z.a-Math.PI/2);g.strokeStyle='#dff6f6';g.lineCap='round';const u=1-k,a=g.globalAlpha;g.lineWidth=2.4*k+.4;g.globalAlpha=a*k*.6;g.beginPath();for(const s of[-1,1]){g.moveTo(-34-u*30,s*(12+u*16));g.quadraticCurveTo(-46-u*46,s*(13+u*15),-60-u*52,s*(4+u*9))}g.stroke();g.globalAlpha=a;g.restore()}
  g.rotate(z.a+roll);g.scale(1-pull*.08,1+pull*.12);g.translate(0,42);hero(g,swBody(e,240+pull*60,-90-pull*260,z.ph),t);g.restore();g.globalAlpha=1;
  lights.push([x,y,own?215:180,COLORS[e.c]||COLORS[0],own?.62:.34])}
const swBody=(e,vx,vy,ph)=>Object.create(e,{vx:{value:vx},vy:{value:vy},g:{value:true},on:{value:null},an:{value:null},f:{value:1},walk:{value:ph}});
/* 작은 적이 올 자리: 화면 오른쪽 끝의 가는 붉은 표시 */
function swWarn(x1,y,u,t){const a=(.3+.6*clamp(u,0,1))*(calm?1:.75+.25*Math.sin(t*16)),x=W/2+x1;miniEdgeRed(()=>{for(const o of[0,11]){g.moveTo(x-20-o,y-511);g.lineTo(x-31-o,y-500);g.lineTo(x-20-o,y-489)}},a,2)}
/* 뒤쫓는 초롱아귀. 셋째 구간에서만 불빛이 보이고, 덤빌 때 몸이 나와요 */
const SWANG={k:'angler',vx:150,vy:0,g:true,stun:0,max:1,hp:1,x:0,y:0,f:1,sl0:0};
function swChase(m,D,t,n,lights){if(D<SWIM.laps[2]-500||mini.ph===3)return;const J=swJaw(m,D);
  if(J.x<=SWIM.rest+4){lights.push([W/2-510,-265+Math.sin(t*.9)*70,230,'#ffca78',.8+.15*Math.sin(t*2.4)]);return}
  const k=2.05,p=J.go?.36+J.u*.3:J.warn?.36*J.u:.9,x=W/2+J.x-143*k;g.save();g.translate(x,-48+Math.sin(t*2)*4);g.scale(k,k);drawAngler(SWANG,n,{k:'bite',t0:n-p,n:0,seen:SWANG.s??=new Set()},J.warn?J.u:0,!!J.go,p,0,'#ffe7a8',J.go);g.restore();
  lights.push([x+128*k,-48-165*k,330,'#ffca78',1],[x+30*k,-48-90*k,320,'#9fc4d0',.75],[x+62*k,-48-137*k,120,'#ffd9a0',.7])}
