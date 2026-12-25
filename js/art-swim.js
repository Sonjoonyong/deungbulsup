/* ===== 헤엄치기의 그림 =====
   놀이판(가로 1000, 세로 500)을 화면에 꽉 차게 맞춰 그려요. 먼 그림은 이어지는 띠로, 기둥과 생물은 조각으로 한 번만 구워 둬요.
   보통 방보다 덮어 칠하는 넓이가 적어서(빛 지도와 땅 조각이 없어요) 휴대폰에서도 가벼워요. 방을 나가면 모두 버려요 */
const SWC={top:'#4f9aa0',mid:'#1f5f70',low:'#0a2a3a',deep:'#061c29',far:'#2b6d7b',farLit:'#5fa6aa',farDark:'#1d5564',near:'#0e3a49',nearLit:'#2c6c78',ink:'#06141d',stone:['#8fa9a6','#4f6c70','#243f49'],lamp:'#ffd48a'};
let swArt=null; // {S, 이름:캔버스}
const swScale=()=>Math.min(cv.width/1000,cv.height/500);
/* 이름 → [너비, 높이, 그리기, 입체감, 해상도의 몫]. 필요할 때나 물이 차는 동안 한 장씩 구워요 */
const SWART={
  back:[250,125,q=>{const d=q.createLinearGradient(0,0,0,125);[[0,'#79bdb8'],[.12,SWC.top],[.5,SWC.mid],[.86,SWC.low],[1,SWC.deep]].forEach(([s,c])=>d.addColorStop(s,c));q.fillStyle=d;q.fillRect(0,0,250,125);
    /* 물 위의 달빛 */
    q.globalCompositeOperation='lighter';shine(q,'#cfeee0',150,-6,105,.5);shine(q,'#8fd8d0',60,-10,70,.3);
    /* 물속으로 드는 빛줄기 */
    const r=rngOf(41);for(let i=0;i<9;i++){const x=20+i*26+r()*16,w=5+r()*13,L=60+r()*60,g2=q.createLinearGradient(0,0,0,L);g2.addColorStop(0,`rgba(190,238,222,${.1+r()*.12})`);g2.addColorStop(1,'rgba(150,220,215,0)');q.fillStyle=g2;q.beginPath();q.moveTo(x,0);q.lineTo(x+w*.7,0);q.lineTo(x+w*1.8-L*.32,L);q.lineTo(x-w*.5-L*.32,L);q.fill()}q.globalCompositeOperation='source-over'},0,2],
  /* 멀리: 물에 잠긴 마을과 종탑, 물풀 숲 */
  far:[1400,420,q=>{const r=rngOf(12),W2=1400,c={wall:SWC.farDark,roof:SWC.far,line:'#2f7381',lit:SWC.farLit},lap=(x,f)=>{for(const o of[-W2,0,W2])f(x+o)};
    q.fillStyle='#25677699';q.beginPath();q.moveTo(0,420);for(let x=0;x<=W2;x+=20)q.lineTo(x,318-Math.sin(x/W2*TAU*2+1)*22-Math.sin(x/W2*TAU*5)*9);q.lineTo(W2,420);q.fill();
    const home=(x,y,s,a,lamp)=>lap(x,X=>{q.save();q.translate(X,y);q.rotate(a);q.scale(s,s);ink(q,'M-46 70V-22H46V70Z',grad(q,-22,70,'#2a6877','#1a4c5b'));ink(q,'M-62 -18Q-44 -30 -32 -66H32Q44 -30 62 -18Q0 -26 -62 -18Z',grad(q,-66,-18,'#3a7f8b','#235d6c'));for(let i=1;i<5;i++)ink(q,`M${-58+i*6} ${-22-i*9}Q0 ${-30-i*9} ${58-i*6} ${-22-i*9}`,null,'#1d5362',1.6);ink(q,'M-34 -66H34',null,'#74b9b8',3);ink(q,'M-62 -18Q-44 -30 -32 -66',null,'#5fa6aa',1.8);
      ink(q,'M-30 -2H-10V22H-30ZM10 -2H30V22H10Z',lamp?'#f0c98a':'#143f4d');ink(q,'M-20 -2V22M-30 10H-10M20 -2V22M10 10H30',null,'#1a4c5b',2);q.restore();if(lamp){q.globalCompositeOperation='lighter';shine(q,'#ffcf86',X,y+8*s,64*s,.42);q.globalCompositeOperation='source-over'}});
    home(210,300,1.05,-.05,1);home(390,322,.8,.07,0);home(930,304,1.2,.05,1);home(1130,326,.78,-.08,0);
    lap(620,X=>{q.save();q.translate(X,330);q.rotate(.045);ink(q,'M-24 60V-120H24V60Z',grad(q,-120,60,'#33747f','#1c505f'));ink(q,'M-32 -118L0 -214 32 -118Z',grad(q,-214,-118,'#4b929a','#28636f'));ink(q,'M-32 -118L0 -214V-236',null,'#7cc0be',2);ink(q,'M-11 -58V-88Q0 -104 11 -88V-58Z','#f0c98a');ink(q,'M-24 -34H24M-24 6H24',null,'#1a4a58',2);q.restore();q.globalCompositeOperation='lighter';shine(q,'#ffcf86',X-3,256,56,.5);q.globalCompositeOperation='source-over'});
    for(let i=0;i<46;i++){const x=r()*W2,h=60+r()*170,b=(r()-.5)*46,w=3+r()*5;lap(x,X=>{ink(q,`M${X-w} 420Q${X+b*.2} ${420-h*.5} ${X+b} ${420-h}Q${X+b*.5+w*1.6} ${420-h*.5} ${X+w} 420Z`,r()<.5?'#1f5b69cc':'#256876cc')})}
    /* 아래로 갈수록 물빛에 잠겨요 */
    q.globalCompositeOperation='source-atop';q.fillStyle=grad(q,180,420,'rgba(18,70,86,0)','rgba(10,44,58,.82)');q.fillRect(0,0,W2,420);q.globalCompositeOperation='source-over'},0,.62],
  /* 가운데: 부서진 다리 기둥과 큰 물풀의 그림자 */
  mid:[1100,500,q=>{const r=rngOf(30),W2=1100,lap=(x,f)=>{for(const o of[-W2,0,W2])f(x+o)},kelp=(x,h,n,c,lit)=>{for(let k=0;k<n;k++){const X=x+(k-n/2)*15+r()*9,H=h*(.6+r()*.4),b=(r()-.5)*70;lap(X,X=>{q.strokeStyle=c;q.lineWidth=4;q.beginPath();q.moveTo(X,505);q.bezierCurveTo(X-b*.5,505-H*.4,X+b,505-H*.7,X+b*.6,505-H);q.stroke();
        for(let i=1;i<11;i++){const u=i/11,a=1-u,px=a*a*a*X+3*a*a*u*(X-b*.5)+3*a*u*u*(X+b)+u*u*u*(X+b*.6),py=505-H*(3*a*a*u*.4+3*a*u*u*.7+u*u*u),s=i%2?1:-1;oval(q,px+s*9,py-3,12*(1.1-u*.6),4*(1.1-u*.5),i%5?c:lit,-s*.6)}})}};
    for(const[x,h,w,a]of[[150,250,20,-.05],[218,190,18,.04],[700,300,22,.03],[776,220,18,-.06]])lap(x,X=>{q.save();q.translate(X,510);q.rotate(a);ink(q,`M${-w} 0V${-h}L${-w*.4} ${-h-12} ${w*.3} ${-h-4} ${w} ${-h-16}V0Z`,grad(q,-h,0,'#19505e',SWC.near));ink(q,`M${-w} 0V${-h}`,null,'#3d8089',2);for(let y=60;y<h;y+=74)ink(q,`M${-w-3} ${-y}H${w+3}M${-w-3} ${-y-8}H${w+3}`,null,'#0b303e',3);q.restore()});
    lap(184,X=>ink(q,`M${X-56} 296Q${X} 306 ${X+62} 332L${X+60} 344Q${X} 318 ${X-58} 308Z`,'#154958','#3d8089',1.4));
    kelp(330,210,5,'#0f4150','#1c5c68');kelp(520,300,6,'#0f4150','#1f6470');kelp(960,260,6,'#0f4150','#1c5c68');kelp(20,150,4,'#0f4150','#1c5c68');
    q.globalCompositeOperation='source-atop';q.fillStyle=grad(q,250,500,'rgba(8,36,48,0)','rgba(6,28,39,.9)');q.fillRect(0,0,W2,500);q.globalCompositeOperation='source-over'},0,.75],
  /* 바닥: 자갈과 조개, 짧은 물풀 */
  bed:[900,84,q=>{const r=rngOf(8),W2=900,lap=(x,f)=>{for(const o of[-W2,0,W2])f(x+o)},top=x=>30-Math.sin(x/W2*TAU*3)*8-Math.sin(x/W2*TAU*7+2)*4;
    for(let i=0;i<60;i++){const x=r()*W2,h=14+r()*26,b=(r()-.5)*14;lap(x,X=>ink(q,`M${X-2} ${top(x)+6}Q${X+b*.3} ${top(x)-h*.5} ${X+b} ${top(x)-h+12}Q${X+b*.6+3} ${top(x)-h*.4} ${X+3} ${top(x)+6}Z`,r()<.6?'#1e6a68':'#2f8a7c'))}
    q.fillStyle=grad(q,16,84,'#2c5a63','#0a2734','#05161f');q.beginPath();q.moveTo(0,84);for(let x=0;x<=W2;x+=10)q.lineTo(x,top(x));q.lineTo(W2,84);q.fill();q.strokeStyle='#8cc7bd99';q.lineWidth=2;q.beginPath();for(let x=0;x<=W2;x+=10)q.lineTo(x,top(x)+1);q.stroke();
    for(let i=0;i<42;i++){const x=r()*W2,y=top(x)+6+r()*22,s=3+r()*8;lap(x,X=>{oval(q,X,y,s,s*.6,'#0f3441');oval(q,X-1,y-1.4,s*.86,s*.42,'#3f727a')})}},0,1],
  /* 물낯: 연잎 밑면과 늘어진 뿌리 */
  roof:[900,92,q=>{const r=rngOf(19),W2=900,lap=(x,f)=>{for(const o of[-W2,0,W2])f(x+o)};
    for(let i=0;i<34;i++){const x=r()*W2,h=20+r()*58,b=(r()-.5)*24;lap(x,X=>{ink(q,`M${X} 0Q${X+b} ${h*.5} ${X+b*.5} ${h}`,null,r()<.5?'#17515c':'#22666c',1.4+r()*2);if(r()<.5)oval(q,X+b*.5,h,2.4,4,'#4f9c8e')})}
    for(let i=0;i<11;i++){const x=(i+.2+r()*.6)*W2/11,w=30+r()*44;lap(x,X=>{ink(q,`M${X-w} 3Q${X} ${13+w*.12} ${X+w} 3Q${X} -8 ${X-w} 3Z`,'#1c5a58');ink(q,`M${X-w} 3Q${X} ${13+w*.12} ${X+w} 3`,null,'#6fc0a4aa',1.6);ink(q,`M${X} 6L${X-w*.6} 4M${X} 7L${X+w*.6} 4M${X} 8V2`,null,'#12433f',1.4)})}},0,1],
  /* 해파리: 속이 비치는 갓. 안쪽 빛과 결을 겹쳐서 종이처럼 보이지 않게 해요 */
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
  mine:[76,76,q=>{q.translate(38,38);const r=rngOf(3);for(let i=0;i<26;i++){const a=i/26*TAU+(r()-.5)*.12,l=i%2?31:26,x=Math.cos(a),y=Math.sin(a);ink(q,`M${x*12-y*2.6} ${y*12+x*2.6}L${x*l} ${y*l} ${x*12+y*2.6} ${y*12-x*2.6}Z`,i%2?'#2c3f63':'#1d2b4a');ink(q,`M${x*(l-8)} ${y*(l-8)}L${x*l} ${y*l}`,null,DNG,1.4)}oval(q,0,0,16.5,16.5,'#142138');oval(q,-1,-1,14.5,14.5,'#33486f');oval(q,-5,-6,6.5,5,'#6f8bb2',-.5);for(let i=0;i<9;i++){const a=i*2.4,d=3+i*1.1;oval(q,Math.cos(a)*d,Math.sin(a)*d+1,1.4,1.4,'#0f1a30')}},0,1.15],
  /* 작은 아귀: 왼쪽을 보고 헤엄쳐요. 큰 초롱아귀의 새끼처럼 같은 살결, 같은 눈, 테두리 없이 */
  bite:[118,84,q=>{q.translate(56,50);const skin=grad(q,-24,22,'#8ba7aa','#4c6872','#263f4b','#101f2a');
    q.lineCap='round';q.strokeStyle='#4a6870';q.lineWidth=3;q.beginPath();q.moveTo(-4,-18);q.quadraticCurveTo(-13,-40,-37,-36);q.stroke();q.strokeStyle='#a9c4c4';q.lineWidth=1;q.stroke();
    ink(q,'M4 -18Q10 -31 20 -30Q24 -36 35 -30Q30 -20 33 -10Z',grad(q,-34,-10,'#6c8f98cc','#2f4d5a'));ink(q,'M-6 14Q-1 30 9 26Q14 32 23 26Q18 19 20 11Z',grad(q,12,30,'#35525e','#6c8f98bb'));
    for(const[a,b,c,d]of[[10,-17,19,-29],[18,-15,28,-29],[26,-12,34,-27],[0,16,6,26],[8,16,14,28],[14,15,21,25]])ink(q,`M${a} ${b}L${c} ${d}`,null,'#a9c8cc77',.9);
    /* 입속 → 아래턱 → 몸 */
    ink(q,'M-42 -4C-30 -8 -10 -6 -6 3C-10 12 -28 16 -38 12Z','#1a070f');ink(q,'M-34 5Q-20 1 -9 4Q-18 11 -32 10Z','#4a1a28');
    ink(q,'M-41 11C-31 9 -18 9 -8 3Q8 -2 26 4Q20 16 2 20C-18 23 -36 20 -41 11Z',skin);
    ink(q,'M-44 -3C-36 -22 -4 -27 24 -12Q38 -5 46 0Q36 7 24 10Q6 13 -5 4Q-14 -5 -44 -3Z',skin);
    for(let i=0;i<8;i++){const x=-41+i*4.4,l=5.4+(i*2%3)*1.7,y=-3.4+i*.55;ink(q,`M${x-1.2} ${y}Q${x-.2} ${y+l*.6} ${x+1} ${y+l}Q${x+1.8} ${y+l*.4} ${x+1.6} ${y}Z`,'#d8d2b8')}
    for(let i=0;i<7;i++){const x=-38+i*4.6,l=5+(i%3)*1.8,y=11-i*.75;ink(q,`M${x-1.2} ${y}Q${x} ${y-l*.6} ${x+.6} ${y-l}Q${x+1.8} ${y-l*.4} ${x+1.6} ${y}Z`,'#c9c4ac')}
    /* 주름, 옆줄의 빛점, 얼룩 */
    ink(q,'M-2 6Q8 13 22 9M2 -9Q12 -4 12 5',null,'#0f1e2966',1.3);const r=rngOf(14);for(let i=0;i<12;i++)oval(q,-6+r()*38,-13+r()*20,1+r()*2,.8+r()*1.4,'#0f1e2966');for(let i=0;i<6;i++)oval(q,4+i*6,-3+Math.sin(i)*1.4,1.1,.9,'#bfeef2');
    /* 눈: 큰 초롱아귀처럼 둥글고 흐린 눈 */
    oval(q,-19,-12,8,6.2,'#1f343f',-.12);oval(q,-19,-12,5.6,4.6,'#0a161e',-.1);oval(q,-19,-12,4.7,4,'#e6e9c6');oval(q,-19.8,-11.8,1.5,3,'#12202a');oval(q,-17.6,-13.6,.9,.8,'#ffffff')},
    {lit:'#cfeceb',dark:'#5f7c92',gray:.12,brush:.75,after:q=>{q.translate(56,50);for(const[w,al]of[[2.4,.1],[.7,.62]]){q.globalAlpha=al;ink(q,'M-44 -3Q-14 -5 -5 4Q-18 9 -41 11',null,DNG,w)}q.globalAlpha=1;q.globalCompositeOperation='lighter';shine(q,'#ffcf7a',-38,-34,15,.9);q.globalCompositeOperation='source-over';oval(q,-38,-34,4,4.8,'#ffe9b4');oval(q,-38.6,-35,2,2.4,'#fffbe6');shine(q,'#f4ffd8',-19,-12,11,.28)}},1.3],
  biteT:[44,56,q=>{q.translate(4,28);ink(q,'M0 -5Q16 -8 35 -23Q31 -13 32 -7Q27 -3 28 0Q27 3 32 7Q31 13 35 23Q16 8 0 5Z',(()=>{const d=q.createLinearGradient(0,0,36,0);d.addColorStop(0,'#33505c');d.addColorStop(.6,'#55767f');d.addColorStop(1,'#7fa2a8bb');return d})());for(const y of[-19,-12,-6,0,6,12,19])ink(q,`M5 ${y*.14}Q16 ${y*.42} ${31-Math.abs(y)*.05} ${y}`,null,'#b5d2d466',.9)},{lit:'#cfeceb',dark:'#5f7c92',gray:.12,brush:.7},1.3],
  gem:[56,56,q=>{q.translate(28,28);q.globalCompositeOperation='lighter';shine(q,'#ffe2a0',0,0,28,.8);q.globalCompositeOperation='source-over';oval(q,0,0,9,9,'#ffd98a');oval(q,0,0,8,8,grad(q,-8,8,'#fffdf0','#ffe6a4','#f0b65a'));oval(q,-2.6,-3,2.8,2,'#ffffff',-.5)},0,1.15],
  /* 갇히는 물방울 */
  bub:[124,124,q=>{q.translate(62,62);const d=q.createRadialGradient(-10,-14,14,0,0,56);d.addColorStop(0,'rgba(220,248,255,.02)');d.addColorStop(.74,'rgba(170,228,240,.13)');d.addColorStop(.94,'rgba(214,247,255,.5)');d.addColorStop(1,'rgba(240,253,255,.95)');q.fillStyle=d;q.beginPath();q.arc(0,0,56,0,TAU);q.fill();q.lineCap='round';ink(q,'M-41 -18Q-34 -38 -14 -43',null,'#ffffffe0',5);ink(q,'M-45 -4L-45 0',null,'#ffffffc0',5);ink(q,'M40 22Q32 38 14 43',null,'#ffffff66',4)},0,1.15],
  dot:[24,24,q=>{q.translate(12,12);q.strokeStyle='#e4fbffd0';q.lineWidth=1.5;q.fillStyle='#bff0f822';q.beginPath();q.arc(0,0,9.5,0,TAU);q.fill();q.stroke();oval(q,-3.4,-3.8,2.6,1.7,'#ffffffd0',-.6)},0,1]};
/* 기둥 세 가지, 아래에서 솟은 것(u0~2)과 위에서 내려온 것(d0~2). 끝은 반지름 39의 둥근 머리예요(닿는 자리와 같아요) */
const tileOn2=(c,K)=>{const q=c.getContext('2d');q.setTransform(K,0,0,K,0,0);q.lineCap=q.lineJoin='round';return q};
const swPillar=(v,up)=>[104,480,q=>{q.translate(52,up?6:474);q.save();q.scale(1,up?1:-1);const r=rngOf(60+v),H=470,[A,B,C]=SWC.stone,side=q.createLinearGradient(-38,0,38,0);
  if(v===1){ /* 밧줄로 묶은 통나무 말뚝 */
    for(const[x,w,t]of[[-24,15,11],[24,15,9],[0,18,0]]){const k=q.createLinearGradient(x-w,0,x+w,0);k.addColorStop(0,'#a58f76');k.addColorStop(.35,'#6f5d50');k.addColorStop(1,'#2d2a30');q.fillStyle=k;q.beginPath();q.moveTo(x-w,H);q.lineTo(x-w,t+w*.8);q.quadraticCurveTo(x-w*.8,t,x,t);q.quadraticCurveTo(x+w*.8,t,x+w,t+w*.8);q.lineTo(x+w,H);q.fill();for(let i=0;i<9;i++){const X=x-w*.7+r()*w*1.4,y=t+24+r()*380;ink(q,`M${X} ${y}q${r()*3} ${14+r()*20} 0 ${30+r()*40}`,null,'#2a242877',1.6)}oval(q,x-w*.2,t+7,w*.55,5,'#c7b294')}
    for(const y of[58,196,334]){for(let i=0;i<3;i++)ink(q,`M-39 ${y+i*8}Q0 ${y+9+i*8} 39 ${y+i*8}`,null,i%2?'#b7a27c':'#93815f',6);ink(q,`M8 ${y+20}q8 14 3 30M13 ${y+20}q12 10 11 22`,null,'#a8946e',3)}}
  else{side.addColorStop(0,A);side.addColorStop(.32,B);side.addColorStop(1,C);
    q.fillStyle=side;q.beginPath();q.moveTo(-33,H);q.lineTo(-33,46);q.lineTo(33,46);q.lineTo(33,H);q.fill();
    /* 둥근 머리와 띠 */
    q.beginPath();q.moveTo(-39,40);q.arc(0,39,39,Math.PI,0);q.lineTo(39,54);q.lineTo(-39,54);q.fill();ink(q,'M-39 42H39',null,'#1c343d',2.4);ink(q,'M-36 58H36',null,'#152b34',5);ink(q,'M-38 46H-6',null,'#c6dad0aa',2);
    if(v===0){ink(q,'M0 7Q15 22 0 34Q-15 22 0 7Z','#39565c','#a9c2ba99',1.4);for(const s of[-1,1])ink(q,`M${s*24} 34Q${s*24} 20 ${s*13} 14`,null,'#39565c',2.4)}
    else{ /* 등불을 품은 돌등 */
      ink(q,'M-17 104V78Q0 62 17 78V104Z','#122a33');ink(q,'M-13 101V80Q0 68 13 80V101Z',SWC.lamp);ink(q,'M0 70V101M-13 88H13',null,'#4a3a30',2.6);ink(q,'M-39 112H39',null,'#152b34',5);ink(q,'M-38 107H-4',null,'#c6dad0aa',2)}
    for(let y=v?168:118;y<H;y+=62){ink(q,`M-33 ${y}H33`,null,'#182f38',2.6);ink(q,`M-32 ${y+2.6}H20`,null,'#b4cbc355',1.4);const x=(r()-.5)*30;ink(q,`M${x} ${y}V${y+62}`,null,'#182f3899',2);if(r()<.6)ink(q,`M${-30+r()*40} ${y+8}l6 14 -4 10 7 12`,null,'#152b3499',1.6)}}
  q.restore();
  /* 이끼와 물풀은 언제나 위쪽에 앉아요 */
  if(up){for(let i=0;i<26;i++){const a=Math.PI*(1.08+r()*.84),x=Math.cos(a)*37,y=39+Math.sin(a)*37;if(v!==1||y<22)oval(q,x,y+2,4+r()*6,2.6+r()*3,r()<.45?'#2b7f70':'#1d625e',a+1.57)}for(let i=0;i<5;i++){const x=-24+i*12;ink(q,`M${x} ${v===1?14:9+Math.abs(x)*.3}q${(r()-.5)*12} -9 ${(r()-.5)*8} -13`,null,'#4fae8f',2)}}
  else for(let i=0;i<9;i++){const x=-34+i*8.4,h=14+r()*30,y=-52-r()*4;ink(q,`M${x} ${y}q${(r()-.5)*10} ${h*.5} ${(r()-.5)*8} ${h}`,null,i%2?'#1d625e':'#2f8a78',2.6)}
  },{lit:'#d8f4e6',dark:'#4c6a80',gray:.1,brush:.7,tip:1},1];
for(let v=0;v<3;v++){SWART['u'+v]=swPillar(v,1);SWART['d'+v]=swPillar(v,0)}
function swPic(k){if(!swArt||swArt.S!==swScale()||swArt.ep!==R.ep){swFree();swArt={S:swScale(),ep:R.ep}}
  return swArt[k]??=(()=>{const[w,h,f,rel,res]=SWART[k],K=Math.min(2,Math.max(.6,swArt.S))*(touch?.86:1)*res,c=tile(w,h,q=>{q.save();f(q);q.restore();if(rel){q.save()}},K);if(rel){c.getContext('2d').setTransform(1,0,0,1,0,0);relief(c,K,rel);if(rel.tip){swSoak(c,k);swEdgeLine(c,K,k)}rel.after?.(tileOn2(c,K))}return c})()}
/* 물빛에 살짝 잠기게. 끝에서 멀수록 어두워져서 닿는 끝이 먼저 보여요 */
function swSoak(c,k){const q=c.getContext('2d'),up=k[0]==='u',d=q.createLinearGradient(0,up?0:c.height,0,up?c.height:0);d.addColorStop(0,'rgba(34,104,116,.2)');d.addColorStop(.3,'rgba(16,70,86,.34)');d.addColorStop(1,'rgba(8,42,56,.74)');q.save();q.globalCompositeOperation='source-atop';q.fillStyle=d;q.fillRect(0,0,c.width,c.height);q.restore()}
/* 기둥 끝의 가는 붉은 선 */
function swEdgeLine(c,K,k){const q=c.getContext('2d'),up=k[0]==='u';q.save();q.setTransform(K,0,0,K,52*K,(up?45:435)*K);q.lineCap='round';for(const[w,col,a]of[[4,DNG,.12],[1.15,DNG,.85]]){q.globalAlpha=a;q.strokeStyle=col;q.lineWidth=w;q.beginPath();if(up)q.arc(0,0,39.4,Math.PI*1.1,-Math.PI*.1);else q.arc(0,0,39.4,Math.PI*.1,Math.PI*.9);q.stroke()}q.restore()}
function swFree(){if(swArt)for(const k in SWART)freeArt(swArt[k]);swArt=null}
/* 물이 차는 동안 한 장에 하나씩 구워 둬요 */
function swBakeOne(){for(const k in SWART)if(!swArt?.[k]||swArt.ep!==R.ep)return swPic(k)}
const swPut=(k,x,y,w=SWART[k][0],h=SWART[k][1])=>g.drawImage(swPic(k),x,y,w,h);

/* ----- 땅에서 보는 물: 차오를 때와 빠질 때 ----- */
function drawFlood(n,L,T){const m=mini,B=T+vh;if(m.ph===0)swBakeOne();const u=m.ph===0?clamp((m.at-.25)/(MINI.swap-.25),0,1):m.ph===3?1-clamp((m.at-MINI.land)/(MINI.out-MINI.land-.25),0,1):0;if(u<=0)return;
  const Y=lerp(B+30,T-40,u*u*(3-2*u)),A=.62+.38*clamp((u-.8)/.2,0,1),t=now(),wave=(x,k)=>Y+Math.sin(x*.012+t*2.2+k)*9*(calm?.4:1)+Math.sin(x*.031-t*3.1+k*2)*4;
  g.save();for(const[k,c,a]of[[1.4,'#7fc8c6',.3*A],[0,null,A]]){g.globalAlpha=a;g.fillStyle=c||grad(g,Y,Math.max(Y+vh*.9,B),'#2f7f8a','#1a5564','#0b3040');g.beginPath();g.moveTo(L-10,B+20);for(let x=L-10;x<=L+vw+20;x+=22)g.lineTo(x,wave(x,k)-(k?9:0));g.lineTo(L+vw+20,B+20);g.fill()}
  g.globalAlpha=.85;g.strokeStyle='#d8f6ee';g.lineWidth=2;g.beginPath();for(let x=L-10;x<=L+vw+20;x+=22)g.lineTo(x,wave(x,0));g.stroke();
  const r=rngOf(9);g.globalAlpha=.7;for(let i=0;i<(calm?6:16);i++){const x=L+r()*vw,s=3+r()*6,h=Math.max(40,B-Y),y=B-((t*(60+r()*70)+r()*900)%h);if(y>wave(x,0)+8)swPut('dot',x-s+Math.sin(t*2+i)*6,y-s,s*2,s*2)}g.restore()}

/* ----- 물속 ----- */
function drawSwim(t,dt){const m=mini,n=now(),D=m.D,S=swScale(),K=S,ox=(cv.width-1000*S)/2,oy=(cv.height-500*S)/2,shake=calm?0:quake*9*S;
  dipTick(dt);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality='medium';g.drawImage(swPic('back'),0,0,cv.width,cv.height);
  /* 보이는 놀이판의 끝: 왼쪽 x0, 오른쪽 x1, 위 y0, 아래 y1 */
  const x0=-500-ox/S,x1=500+ox/S,y0=-oy/S,y1=500+oy/S;g.setTransform(K,0,0,K,ox+500*S+Math.sin(t*83)*shake,oy+Math.sin(t*71)*shake);
  const strip=(k,sp,y,h)=>{const w=SWART[k][0]*h/SWART[k][1];for(let x=x0-((D*sp+x0+w*40)%w+w)%w;x<x1;x+=w)swPut(k,x,y,w+.7,h)};
  strip('far',.14,y1-(y1-y0)*.86,(y1-y0)*.86);strip('mid',.4,y1-520,520);
  /* 흔들리는 빛 */
  if(!calm){g.globalCompositeOperation='lighter';shine(g,'#a8e6da',120+Math.sin(t*.23)*160,y0+20,330,.1+.03*Math.sin(t*.7));g.globalCompositeOperation='source-over'}
  swBuoys(m,D,t,x0,x1,y0,y1);strip('roof',1,y0-4,92);
  const seen=(X,w)=>X>x0-w&&X<x1+w,late=[];
  for(const o of m.O){const X=o.k==='b'?swBiteX(o,D):o.s-D;
    if(o.k==='p'){if(!seen(X,54))continue;const h=swGap(o,m)/2,Y=swSway(o,D);swPut('u'+o.v,X-52,Y+h-6);swPut('d'+(o.v+1)%3,X-52,Y-h-474);if(o.v===2)late.push([X,Y+h+88]);if((o.v+1)%3===2)late.push([X,Y-h-88])}
    else if(o.k==='j'){if(!seen(X,50))continue;const Y=swJel(o,D),p=Math.sin(t*3.2+o.ph)*.07;g.lineCap='round';for(let i=0;i<7;i++){const a=(i-3)*7.6,fat=i%2,w=Math.sin(t*2.3+i*.9+o.ph)*8,l=fat?34:50+i%3*5;for(const[lw,c]of fat?[[5,'rgba(120,180,196,.2)'],[2.4,'rgba(196,232,232,.42)']]:[[1.3,'rgba(176,220,226,.5)']]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();g.moveTo(X+a,Y+7);g.bezierCurveTo(X+a+w,Y+7+l*.35,X+a*.8-w,Y+7+l*.65,X+a*.7+w*.8,Y+7+l);g.stroke()}}
      g.globalCompositeOperation='lighter';shine(g,'#9fdcff',X,Y-6,62,.34);g.globalCompositeOperation='source-over';g.save();g.translate(X,Y);g.scale(1+p,1-p);swPut('jelly',-42,-40);g.restore()}
    else if(o.k==='m'){if(!seen(X,40))continue;const y=o.y+Math.sin(t*1.4+o.ph)*2;g.save();g.translate(X,y);g.rotate(Math.sin(t*.5+o.ph)*.3);swPut('mine',-38,-38);g.restore()}
    else if(seen(X,70)&&X<x1+60){g.save();g.translate(X,o.y);g.rotate(Math.sin(t*5+o.ph)*.04);g.save();g.translate(40,0);g.scale(.72+.28*Math.sin(t*13+o.ph),1);swPut('biteT',-4,-28);g.restore();swPut('bite',-56,-50);g.restore();late.push([X-39,o.y-34])}
    else if(X>=x1&&X<x1+560)swWarn(x1,o.y,1-(X-x1)/560,t)}
  /* 물빛 구슬 */
  m.P.forEach(([s,y],i)=>{const X=s-D;if(m.bits>>i&1||!seen(X,30))return;const b=1+.06*Math.sin(t*4+i);swPut('gem',X-28*b,y-28*b+Math.sin(t*2+i)*3,56*b,56*b)});
  if(late.length&&trim<2){g.globalCompositeOperation='lighter';for(const[x,y]of late)shine(g,'#ffcf86',x,y,46,.5);g.globalCompositeOperation='source-over'}
  strip('bed',1,Math.max(y1-78,y1-84),84);
  swChase(m,D,t,n,dt);
  /* 사람들. 숲 좌표로 옮겨서 이펙트도 함께 그려요 */
  g.translate(-W/2,500);const F=fighters(),V=(x,w)=>x-W/2>x0-w&&x-W/2<x1+w;
  for(const b of swBubs)if(V(b.x,8)){g.globalAlpha=Math.min(1,b.l*1.6);swPut('dot',b.x-b.r+Math.sin(t*4+b.p)*2,b.y-b.r,b.r*2,b.r*2)}g.globalAlpha=1;
  drawFx(n,-1);drawFx(n,0);
  for(const e of F)if(e!==me)swimmer(e,n,t);swimmer(me,n,t);
  drawFx(n,1);drawFx(n,2);
  g.globalCompositeOperation='lighter';for(let i=bits.length;i--;){const b=bits[i];b.l-=dt;if(b.l<=0){bits.splice(i,1);continue}b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=(b.vy>0?-60:40)*dt;if(V(b.x,10)&&b.y<40)shine(g,b.c,b.x,b.y,10,Math.min(1,b.l*2))}g.globalCompositeOperation='source-over';
  swNames(F,n);g.setTransform(1,0,0,1,0,0);
  /* 물이 다 찬 순간, 되돌아갈 때, 물이 빠지기 직전에는 물빛이 덮어요 */
  const a=m.ph===0?1-(m.at-MINI.swap)/.55:m.ph===2?Math.sin(clamp(m.at/MINI.back,0,1)*Math.PI)*.5:m.ph===3?(m.at-MINI.land+.45)/.45:0;if(a>0){g.globalAlpha=Math.min(1,a);g.fillStyle='#1c5968';g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1}}
/* 중간 지점: 물속에 드리운 등불 줄. 지나가면 켜져요 */
function swBuoys(m,D,t,x0,x1,y0,y1){m.q.laps.forEach((s,i)=>{if(!i)return;const X=s-D+SWIM.x;if(X<x0-60||X>x1+60)return;const lit=D>=s-6,w=k=>Math.sin(t*1.1+k*.7)*5;g.strokeStyle='#d6e4cf88';g.lineWidth=1.6;g.beginPath();for(let k=0;k<=12;k++)g.lineTo(X+w(k),lerp(y0,y1-30,k/12));g.stroke();
    for(let k=1;k<6;k++){const y=lerp(y0,y1-30,k/6),x=X+w(k*2);if(lit){g.globalCompositeOperation='lighter';shine(g,'#ffcf7a',x,y+4,58,.75);g.globalCompositeOperation='source-over'}g.globalAlpha=lit?1:.62;g.drawImage(lanternArt,x-12,y-14,24,35);g.globalAlpha=1}})}
/* 작은 아귀가 올 자리: 화면 오른쪽 끝의 가는 붉은 표시 */
function swWarn(x1,y,u,t){const a=(.35+.65*u)*(calm?1:.75+.25*Math.sin(t*16));g.save();g.lineCap='round';g.lineJoin='round';for(const[c,w,k]of[[DNGD,5.5,.6],[DNG,2,1]]){g.globalAlpha=a*k;g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const o of[0,11]){g.moveTo(x1-20-o,y-11);g.lineTo(x1-31-o,y);g.lineTo(x1-20-o,y+11)}g.stroke()}g.restore()}
/* 뒤쫓는 초롱아귀. 셋째 구간에서만 불빛이 보이고, 덤빌 때 몸이 나와요 */
const SWANG={k:'angler',vx:150,vy:0,g:true,stun:0,max:1,hp:1,x:0,y:0,f:1,sl0:0};
function swChase(m,D,t,n,dt){if(D<SWIM.laps[2]-500||mini.ph===3)return;const J=swJaw(m,D);
  if(J.warn){const X=SWIM.reach+26,a=J.warn*(calm?.9:.72+.28*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,46,X,454,a,2.6);g.setLineDash([]);const d=g.createLinearGradient(X-150,0,X,0);d.addColorStop(0,'rgba(255,51,71,0)');d.addColorStop(1,'rgba(255,51,71,.12)');g.globalAlpha=a;g.fillStyle=d;g.fillRect(X-150,46,150,408);g.restore()}
  if(J.x<=SWIM.rest+4){g.globalCompositeOperation='lighter';shine(g,'#ffca78',-505,235+Math.sin(t*.9)*70,95,.4+.12*Math.sin(t*2.4));g.globalCompositeOperation='source-over';return}
  const k=2.05,p=J.go?.36+J.u*.3:J.warn?.36*J.u:.9;g.save();g.translate(J.x-143*k,452+Math.sin(t*2)*4);g.scale(k,k);SWANG.x=0;drawAngler(SWANG,n,{k:'bite',t0:n-p,n:0,seen:SWANG.s??=new Set()},J.warn?J.u:0,!!J.go,p,0,'#ffe7a8',J.go);g.restore()}
/* 헤엄치는 사람: 몸을 앞으로 눕히고, 저을 때 머리를 들어요. 갇히면 물방울 안에 웅크려요 */
const swShade=Object.create(null);
function swimmer(e,n,t){const c=COLORS[e.c]||COLORS[0],y=e.y-40,f=1,own=e===me,safe=!e.bub&&own&&(e.inv||0)>n;
  g.globalCompositeOperation='lighter';shine(g,own?myHue():c,e.x,y,own?92:66,own?.5:.3);g.globalCompositeOperation='source-over';
  const z=swShade[e.u||'me']??={a:1.1},vy=clamp((e.vy||0)/520,-1,1),aim=e.bub?.22*Math.sin(t*1.3+(e.seed||0)):f*(1.12+vy*.5);z.a+=clamp(aim-z.a,-.16,.16);
  const o=Object.create(e,{vx:{value:e.bub?0:260},g:{value:!e.bub},on:{value:null},an:{value:null},x:{value:e.x},y:{value:e.y},f:{value:1}});
  g.save();g.translate(e.x,y);if(e.bub)g.scale(.8,.8);g.rotate(z.a);g.translate(0,46);if(safe&&Math.sin(t*22)<-.2)g.globalAlpha=.55;hero(g,o,t);g.restore();g.globalAlpha=1;
  if(e.bub){const p=1+Math.sin(t*2.6)*.025,s=64*p;swPut('bub',e.x-s,y-s,s*2,s*2);g.strokeStyle='#ffe2a0';g.lineWidth=2;g.globalAlpha=.5+.35*Math.sin(t*4);g.beginPath();g.arc(e.x,y,66+3*Math.sin(t*4),-.9+t*.8,.5+t*.8);g.moveTo(e.x+Math.cos(2.24+t*.8)*66,y+Math.sin(2.24+t*.8)*66);g.arc(e.x,y,66,2.24+t*.8,3.64+t*.8);g.stroke();g.globalAlpha=1}}
function swNames(F,n){g.textAlign='center';g.lineJoin='round';const fs=s=>Math.max(s,s*.82*dpr/(swScale())*1); // 작은 화면에서도 읽히게
  const put=[];for(const e of[me,...F.filter(o=>o!==me)]){let y=e.y-40-(e.bub?74:52);const w=e===me?14:fs(12.5)*e.name.length*.5+4,h=fs(14);for(let i=0;i<6&&put.some(q=>Math.abs(q[0]-e.x)<q[2]+w&&Math.abs(q[1]-y)<h);i++)y-=h;put.push([e.x,y,w]);if(e===me){const Y=y-4+Math.sin(n*3)*2;g.beginPath();g.moveTo(e.x-9,Y-12);g.lineTo(e.x+9,Y-12);g.lineTo(e.x,Y);g.closePath();g.lineWidth=5;g.strokeStyle='#04121ccc';g.stroke();g.fillStyle='#ffffff';g.fill();continue}
    g.font=`${fs(12.5)}px "Forest Sans",sans-serif`;g.lineWidth=3;g.strokeStyle='#04121cb8';g.globalAlpha=.85;g.strokeText(e.name,e.x,y);g.fillStyle=mix(COLORS[e.c]||COLORS[0],'#ffffff',.5);g.fillText(e.name,e.x,y);g.globalAlpha=1}
  for(let i=nums.length;i--;){const q=nums[i],p=(n-q.t0)/.95;if(p>=1){nums.splice(i,1);continue}if(p<0)continue;g.globalAlpha=p<.6?1:(1-p)/.4;g.font=`700 ${fs(17)}px "Gowun Batang",serif`;g.lineWidth=3.5;g.strokeStyle='#04121cd0';const y=q.y-34*(1-(1-p)**3);g.strokeText(q.s,q.x,y);g.fillStyle=q.c;g.fillText(q.s,q.x,y)}g.globalAlpha=1}
