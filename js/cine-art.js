/* ===== 시네마틱의 배우와 물건 =====
   큰 등불과 등불대, 꼬마 등불지기들(우리), 등불지기(보스), 커다란 그림자와 그 안의 작은 아이(밤), 숲 전체가 보이는 언덕.
   모두 땅이 0이고 위가 음수예요. 빛나는 것은 lamp1로 빛의 지도에도 알려요. */
/* ----- 등불대: 돌 받침 위로 감아 오른 나무 갈고리. 등불을 잃으면 빈 갈고리만 남아요. 고리 자리는 (HOOK) ----- */
const HOOK=[62,-262];
const standArt=art2(300,350,130,322,q=>{const L='#0c171b',w=grad(q,-320,0,'#a08262','#6d5140','#33262a');
  for(let i=0;i<4;i++){const W2=96-i*17,y=8-i*13;ink(q,`M${-W2} ${y}L${-W2+5} ${y-14}H${W2-6}L${W2} ${y}Z`,grad(q,y-14,y,'#a9b8aa','#66807a','#33494a'),L,2.4);for(let j=-2;j<3;j++)ink(q,`M${j*W2*.36+i%2*9} ${y-13}v12`,null,'#22363a88',1.6)}
  const D='M-30 -38C-54 -120 -30 -190 -18 -238C-4 -300 70 -322 88 -282C98 -258 78 -248 66 -264';ink(q,D,null,L,25);ink(q,D,null,'#4b372f',20);ink(q,'M-34 -42C-58 -120 -34 -190 -22 -238C-9 -298 66 -322 86 -284',null,'#8d6f55',9);ink(q,'M-37 -50C-60 -122 -38 -192 -26 -238C-14 -290 40 -312 70 -302',null,'#d7b48655',3);
  ink(q,'M16 -40C6 -96 -44 -120 -36 -176C-32 -206 -8 -214 -14 -240',null,L,12);ink(q,'M16 -40C6 -96 -44 -120 -36 -176C-32 -206 -8 -214 -14 -240',null,'#6f5443',8);
  ink(q,'M-60 -30Q-46 -58 -30 -60M44 -30Q30 -62 8 -58',null,L,13);ink(q,'M-60 -30Q-46 -58 -30 -60M44 -30Q30 -62 8 -58',null,'#5d463a',8);
  for(const[x,y,h,a]of[[-40,-96,30,-1],[-46,-150,26,-1.2],[-22,-226,30,-.9],[10,-296,26,.2],[48,-306,24,.6],[-16,-118,22,1]])sprig(q,x,y,h,a,'#2c7a5e','#a8e0a0');
  mossOn(q,-54,-32,34);mossOn(q,40,-34,26);mossOn(q,-2,-46,22);ink(q,'M66 -264v8',null,L,3);
  ink(q,'M0 -20l9 9-9 9-9-9Z','#ffd98a',L,1.6)});
/* ----- 큰 등불: 고리가 (0,0), 유리의 가운데는 (0,68). 불꽃은 따로 움직여요 ----- */
const greatArt=art2(150,190,75,14,q=>{const L='#1b0f0e',G=(a,b)=>grad(q,a,b,'#ffe0a0','#c08a44','#5e3a1c');q.strokeStyle='#d9a650';q.lineWidth=4;q.beginPath();q.arc(0,3,8,0,TAU);q.stroke();q.strokeStyle=L;q.lineWidth=1;q.stroke();
  oval(q,0,72,43,49,'#20120f');const d=q.createRadialGradient(0,80,4,0,72,48);d.addColorStop(0,'#fff0b8');d.addColorStop(.4,'#ffb44e');d.addColorStop(1,'#a4501e');oval(q,0,72,40,46,d);
  ink(q,'M-54 40Q-22 24 -8 8H8Q22 24 54 40Q46 46 40 44Q0 30 -40 44Q-46 46 -54 40Z',G(8,46),L,2.4);for(const s of[-1,1])ink(q,`M${s*50} 40q${s*14} -2 ${s*13} -15`,null,'#c08a44',4);
  ink(q,'M-36 106Q0 124 36 106L30 124Q0 136 -30 124Z',G(104,132),L,2.2);ink(q,'M-16 130H16L8 142 0 158 -8 142Z',G(130,158),L,2);oval(q,0,161,3.4,4.4,'#ffe2a0');
  for(const x of[-1,1])ink(q,`M${x*17} 34Q${x*52} 72 ${x*17} 112`,null,L,6);for(const x of[-1,1])ink(q,`M${x*17} 34Q${x*52} 72 ${x*17} 112`,null,'#d9a650',3);ink(q,'M0 30V116',null,'#d9a65066',2);
  ink(q,'M-38 58Q0 68 38 58M-38 90Q0 100 38 90',null,'#7a4a22',2)},{gray:.06,dark:'#9a8a90'});
/* 불꽃 */
const flame1=(x,y,h,t,c='#ff9a3c')=>{for(const[z,col]of[[1,c],[.7,'#ffd27a'],[.4,'#fffbe6']]){const s=wob(t,3.1)*h*.09*z,H=h*z*(1+.07*wob(t,7.3));path(g,`M${x} ${y}C${x-h*.44*z} ${y-H*.12} ${x-h*.3*z} ${y-H*.56} ${x+s} ${y-H}C${x+h*.3*z} ${y-H*.52} ${x+h*.44*z} ${y-H*.12} ${x} ${y}Z`,col)}};
/* on=켜진 정도 0~1. 꺼지면 어두운 유리만 남아요 */
function great(x,y,s,on,t,o={}){g.save();g.translate(x,y);g.rotate(o.rot??wob(t,1.05,x)*.045);g.scale(s,s);if(on>0){g.save();g.globalCompositeOperation='lighter';shine(g,'#ff9c30',0,70,170*(.5+.5*on),.5*on);g.restore()}put2(greatArt);if(on<1){g.globalAlpha=(1-on)*.86;oval(g,0,72,40,46,'#0b1118');g.globalAlpha=1}
  if(on>.02){flame1(0,104,54*(.35+.65*on),t);g.save();g.globalCompositeOperation='lighter';shine(g,'#ffcf7a',0,76,74,.75*on);g.restore()}g.restore();lamp1(x,y+70*s,(330+wob(t,5)*8)*s*on,'#ffb85e',on);lamp1(x,y+70*s,130*s*on,'#ffe2a0',on)}
/* 등불대와 등불을 함께. on이 음수면 등불이 없어요 */
function stand1(x,s,on,t,f=1,y=6){g.save();g.translate(x,y);g.scale(s*f,s);put2(standArt);g.restore();if(on>=0)great(x+HOOK[0]*s*f,y+HOOK[1]*s,s*.92,on,t)}

/* ----- 우리: 꼬마 등불지기들. 저마다 작은 빛을 들었어요 ----- */
const CREW=()=>{const L=Object.keys(JOBS).filter(r=>r!==me.r&&r!=='sword').slice(0,5);return[{r:me.r,c:me.c,hat:me.hat,me:1},...L.map((r,i)=>({r,c:(me.c+1+i)%6}))]};
/* o={n:몇 명, gap, s, f, walk:걷는 빠르기 0~1, gw:모습, y(x), an:들어 올리는 몸짓의 정도, order} */
function kids(x,t,o={}){const L=CREW().slice(0,o.n??6),s=o.s??1.15,gap=(o.gap??84)*s,n=L.length;L.map((q,i)=>[q,i,(o.order||[2,0,4,1,3,5].filter(v=>v<n)).indexOf(i)]).sort((a,b)=>b[1]-a[1]).forEach(([q,i,p])=>{const X=x+(p-(n-1)/2)*gap+Math.sin(i*2.4)*gap*.12,Y=(o.y?o.y(X):0)+(i%2?0:5),v=(o.walk??0)*(calm?.001:1);
    if(o.lift)q.an={id:4,t0:now()-.5*o.lift*1.2,d:1.2};g.save();g.translate(X,Y);oval(g,0,1,22*s,4*s,'#02080caa');g.scale(s,s);hero(g,{seed:i,vx:150*v,vy:0,f:o.f||1,g:true,walk:(o.at??t)*7.4*(v>0?1:0)+i*1.3,...(o.gw!=null?{gw:o.gw}:{}),...q},t);g.restore();lamp1(X,Y-46*s,(o.r??105)*s*.9,COLORS[q.c],(o.a??.6)*.42);lamp1(X,Y-30*s,(o.r??105)*s*1.25,'#ffd9a0',(o.a??.6)*.5,1)})}

/* ----- 등불지기(보스). o={s,f,y,act:몸짓 이름,p:몸짓의 자리 0~1, dark:어둠에 물든 정도, lit:빛} ----- */
function keep1(k,x,t,o={}){const m=MOBS[k],s=o.s??1,y=(o.y??0)-(m.fly?(o.fly??60)*s:0),n=now(),A=o.act&&ACT[o.act];g.save();g.translate(x,y+4);if(!o.air)oval(g,0,0,m.w*1.25*s,m.w*.16*s,'#02080cb0');g.scale(s,s);
  drawMob({id:3,k,el:0,x:0,y:0,vx:0,vy:0,f:o.f||1,g:true,s:1,w:m.w,h:m.h,hit:-9,stun:0,root:0,act:A?{k:o.act,t0:n-A.w*(o.p??.8),x:0,y:0,f:o.f||1,tx:0,ty:0,n:1,seen:new Set()}:null,burn:null,max:1,mine:0,by:new Map(),trait:0},calm?0:n);g.restore();
  if(o.dark>0){const h=m.h*s;g.save();g.globalAlpha=o.dark;shine(g,'#03040c',x,y-h*.5,h*1.05,o.dark*.9);shine(g,'#03040c',x,y-h*.45,h*.8,o.dark*.8);g.restore()}
  if(o.lit)lamp1(x,y-m.h*s*.5,m.h*s*1.5,o.lc||'#ffcf8a',o.lit)}
/* 품속으로 빨려 들어가거나 나오는 등불의 자리 */
const CHEST={oldroot:[0,-74],turtle:[24,-190],queen:[0,-70],king:[0,-60],angler:[96,-190],knight:[0,-124],spider:[-56,-110],bear:[-20,-170],moth:[0,-86],stag:[-16,-112],owl:[0,-60]};

/* ----- 밤: 별이 비치는 어둠으로 된 작은 아이. 키 78쯤 ----- */
const KIDB='M-25 0Q-34 -22 -27 -44Q-36 -58 -28 -74Q-26 -96 -15 -84Q0 -91 15 -84Q26 -96 28 -74Q36 -58 27 -44Q34 -22 25 0Q18 -7 11 1Q4 -7 -3 1Q-11 -7 -17 1Q-21 -4 -25 0Z';
const kidArt=art2(120,130,60,112,q=>{ink(q,KIDB,grad(q,-92,2,'#2b3478','#171c4c','#0a0d2a'),'#050718',1.4);q.save();q.clip(new Path2D(KIDB));const r=rngOf(12);shine(q,'#6b7cff',-12,-70,36,.4);for(let i=0;i<34;i++){const x=(r()-.5)*58,y=-r()*88;if(Math.abs(y+58)<13&&Math.abs(x)<20)continue;shine(q,'#cfd8ff',x,y,2+r()*4,.9);oval(q,x,y,.5+r()*.7,.5+r()*.7,'#ffffff')}
  ink(q,'M-27 -44Q0 -34 27 -44L25 -38Q0 -28 -26 -38Z','#4854b8');ink(q,'M-30 -4Q0 -26 30 -4V6H-30Z','#05071c66');q.restore();oval(q,0,-60,21,16,'#05061a')},{gray:0,dark:'#8d92c8',lit:'#b9c6ff',brush:.35});
/* o={s,f,eye:눈의 크기 1이 보통,look:눈길 -1~1,arm:앞으로 뻗은 손 0~1,sit,walk,tear,happy,a} */
function kid(x,y,t,o={}){const s=o.s??1,f=o.f||1,a=o.a??1,b=o.walk?Math.abs(wob(t,7))*4:wob(t,1.8)*1.2;if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);oval(g,0,1,24*s,4*s,'#010208aa');g.scale(s*f,s);
  for(let i=0;i<5;i++){const u=((calm?.4:t*.32)+i/5)%1;shine(g,'#39459e',-16-u*26+Math.sin(i*3)*8,-14-u*52,15*(1-u)+5,.34*Math.sin(u*Math.PI)*a)}
  shine(g,'#7f8dff',0,-46,76,.42*a);g.globalAlpha=a;g.translate(0,-b);if(o.sit)g.scale(1.06,.86);if(o.walk)g.rotate(wob(t,7)*.05);
  const A=o.arm||0,hand=(sx,X,Y)=>{g.lineCap='round';g.strokeStyle='#0a0d2a';g.lineWidth=9;g.beginPath();g.moveTo(sx,-32);g.quadraticCurveTo(lerp(sx,X,.5),lerp(-28,Y,.4)+4,X,Y);g.stroke();g.strokeStyle='#2a337a';g.lineWidth=6;g.stroke();oval(g,X,Y,4.6,4.6,'#5a68cc')};
  hand(-12,lerp(-22,20,A),lerp(-16,-44,A));put2(kidArt);
  const bl=!calm&&t%3.7<.14?.12:1,e=(o.eye??1),lx=(o.look??.25)*5;for(const k of[-1,1]){const X=k*8.500+lx,Y=-60-(o.up||0)*3;if(o.happy){ink(g,`M${X-5} ${Y+2}Q${X} ${Y-6} ${X+5} ${Y+2}`,null,'#fff0c0',3)}else{shine(g,'#ffe9b0',X,Y,13,.6*a);g.globalAlpha=a;oval(g,X,Y,4.3*e,6.4*bl*e,'#fff4cf')}if(o.tear){const u=(t*.55+(k>0?.4:0))%1;g.globalAlpha=(1-u)*a;oval(g,X+k*2,Y+8+u*16,2,3,'#bcd8ff');g.globalAlpha=a}}
  hand(14,lerp(23,38,A),lerp(-15,-46,A));g.restore();lamp1(x,y-46*s,110*s,'#8f9dff',.5*a)}

/* ----- 커다란 그림자: 아이의 그림자가 부풀어 오른 것. 작게 구워 키워서 가장자리가 연기처럼 번져요. h=키 ----- */
/* 머리의 두 뿔과 좁은 어깨가 멀리서도 읽히도록, 뒤에 달빛 같은 안개를 먼저 깔고 그 위에 어둠을 얹어요 */
const SHADEB='M-52 6Q-56 -18 -45 -34Q-36 -44 -27 -50Q-34 -62 -31 -80Q-34 -100 -29 -114Q-17 -106 -12 -99Q0 -103 12 -99Q17 -106 29 -114Q34 -100 31 -80Q34 -62 27 -50Q36 -44 45 -34Q56 -18 52 6Z';
const shadeArt=()=>cinePic('shade',220,210,q=>{q.translate(110,196);for(let i=0;i<7;i++){q.save();q.globalAlpha=[.05,.08,.13,.22,.38,.7,1][i];const k=1.24-i*.04;q.translate(0,(k-1)*52);q.scale(k,k);ink(q,SHADEB,'#02030c');q.restore()}
  const r=rngOf(3);for(let i=0;i<30;i++){const x=(r()-.5)*120,y=-r()*46;shine(q,'#02030c',x,y,14+r()*20,.5)}},.5);
const shadeFog=()=>cinePic('shadefog',240,240,q=>{q.translate(120,130);const r=rngOf(8);for(let i=0;i<60;i++){const a=r()*TAU,R=Math.sqrt(r())*78;shine(q,i%3?'#7f9fe0':'#b9d0ff',Math.cos(a)*R*.95,Math.sin(a)*R,18+r()*26,.2)}},.25);
function shade(x,y,h,t,o={}){const a=o.a??1;if(a<=0)return;const s=h/114,c=shadeArt(),W2=220*s,H2=210*s;g.save();g.translate(x,y);g.scale(o.f||1,1);g.imageSmoothingQuality='high';
  g.globalAlpha=(o.fog??.85)*a;g.drawImage(shadeFog(),-132*s,-196*s,264*s,264*s*.86);
  for(let i=0;i<6;i++){const u=((calm?.3:t*.14)+i/6)%1,X=Math.sin(i*2.3)*44*s;shine(g,'#050714',X+Math.sin(u*4+i)*12*s,-26*s-u*96*s,(26-u*10)*s,.75*a*Math.sin(u*Math.PI))}
  for(let i=0;i<2;i++){g.globalAlpha=a*[1,.35][i];const j=wob(t,.9+i*.4,i*2)*.025*i;g.drawImage(c,-W2/2*(1+j+i*.05),-H2*.934*(1+i*.035+j),W2*(1+j+i*.05),H2*(1+i*.035+j))}
  const e=o.eye??1,bl=!calm&&t%4.3<.16?.1:1;if(e>0)for(const k of[-1,1]){const X=k*11*s+(o.look??0)*4*s,Y=-79*s;g.globalCompositeOperation='lighter';shine(g,'#8f9dff',X,Y,15*s*e,.6*a*e);g.globalCompositeOperation='source-over';g.globalAlpha=a*Math.min(1,e);ink(g,`M${X-5*s} ${Y+k*1.4*s}Q${X} ${Y-5*s*bl} ${X+5*s} ${Y-k*1.4*s}Q${X} ${Y+4.6*s*bl} ${X-5*s} ${Y+k*1.4*s}Z`,'#e6e9ff')}g.restore();lamp1(x,y-h*.7,h*1.2,'#8fa9e8',.95*a,1);if(e>0)lamp1(x,y-h*.69,h*.26,'#cfd8ff',.8*a*e,1)}
/* 등불에서 나온 불씨가 흘러가는 길: (x0,y0)에서 (x1,y1)로 u만큼 */
function sparkLine(x0,y0,x1,y1,u,t,o={}){const n=o.n??16;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const d=i/n*.45,v=clamp((u-d)/.55,0,1);if(v<=0||v>=1)continue;const e=v*v*(3-2*v),X=lerp(x0,x1,e)+Math.sin(v*5+i*2)*(o.w??26)*Math.sin(v*Math.PI),Y=lerp(y0,y1,e)-Math.sin(v*Math.PI)*(o.h??60)*(.5+(i*.37%1));shine(g,o.c||'#ffc25a',X,Y,(8+i%4*4)*(o.s??1),.9*Math.sin(v*Math.PI));oval(g,X,Y,1.7,1.7,'#fff6d8')}g.restore()}
/* 작은 발자국: 하나씩 찍히고 은은하게 빛나요 */
function steps(x0,x1,n,t,o={}){for(let i=0;i<n;i++){const a=clamp((o.v??3)*t-i*.55,0,1);if(!a)continue;const x=lerp(x0,x1,i/(n-1)),y=(o.y??10)+(i%2?8:-3);g.save();g.translate(x,y);g.scale(o.s??1,(o.s??1)*.62);if(x1<x0)g.scale(-1,1);g.globalAlpha=.8*a;oval(g,1.5,2.5,13,9,'#01040a');shine(g,'#7f8dff',0,0,34,.55*a);g.globalAlpha=a;oval(g,0,0,11,7.4,'#a9b4ff');for(let k=-1;k<2;k++)oval(g,12-Math.abs(k)*2,k*5.6,3,2.7,'#dfe4ff');g.restore();if(i%3===0)lamp1(x,y,60,'#7f8dff',.4*a)}}
/* 쪽지: 구겨진 종이에 서툰 그림. 글은 자막으로 읽어요. y는 종이의 가운데 */
const noteArt=art2(330,250,165,125,q=>{ink(q,'M-146 -92L-96 -102 -40 -98 16 -106 84 -100 140 -106 148 -40 140 18 148 88 60 100 6 92 -60 102 -142 94 -150 20 -142 -36Z',grad(q,-106,102,'#f7ecd0','#e6d3a8','#c0a272'),'#3e2c1c',2.4);ink(q,'M-96 -102L-88 100M16 -106L10 94M84 -100L66 98M-150 20L140 14',null,'#8a6c4040',2);
  for(let i=0;i<3;i++)ink(q,`M-122 ${-58+i*26}q12 -9 24 0t24 0t24 0t${i===2?'10 0':'24 0'}`,null,'#5b4a3a',3);
  /* 아이가 그린 등불과 저 자신 */
  ink(q,'M56 -50L74 -70H100L118 -50 106 24H68Z','#ffd98a55','#5b4a3a',3.4);ink(q,'M87 -38q-20 24 0 42q20 -18 0 -42M87 -70v-18',null,'#c26a24',4);for(let i=0;i<7;i++){const a=-2.8+i*.42;ink(q,`M${87+Math.cos(a)*48} ${-22+Math.sin(a)*58}l${Math.cos(a)*13} ${Math.sin(a)*13}`,null,'#d98a34',3)}
  q.save();q.translate(6,74);q.scale(.62,.62);ink(q,KIDB,'#342c52','#1c1734',3);for(const k of[-1,1])oval(q,k*9,-58,4,6,'#f8ecd0');ink(q,'M24 -34L54 -52',null,'#342c52',9);q.restore();oval(q,-98,70,20,8,'#8a6c4022')},{gray:.05,dark:'#a89a94',brush:.5});
function note(x,y,s,t,o={}){const u=span(t,o.at??.2,(o.at??.2)+1),e=1-(1-u)**3;if(!u)return;g.save();g.globalAlpha=Math.min(1,u*2);g.translate(x+wob(t,.8)*3,y+90*(1-e)+wob(t,1.2)*4);g.rotate(-.05+.16*(1-e)+wob(t,.7)*.012);g.scale(s,s);g.save();g.globalAlpha=.5*u;oval(g,8,14,152,104,'#01040a88');g.restore();g.globalAlpha=Math.min(1,u*2);put2(noteArt);g.restore();lamp1(x,y,260*s,'#ffe2b0',.9*u)}

/* ----- 숲 전체가 보이는 언덕(vista): 여덟 등불이 점점이 켜진 골짜기. 처음과 끝에 같은 자리에서 봐요 ----- */
/* 여덟 등불의 자리: 지역 차례(LONG)대로 [가로 -1~1, 세로] */
const VLAMP=[[-.80,-26],[-.55,-74],[-.29,-40],[-.05,-104],[.18,-62],[.40,-132],[.62,-84],[.83,-128]],VW=1500,VH=640;
/* 숲의 지붕 한 줄: 뾰족한 나무와 둥근 나무가 빽빽이. top은 달빛을 받는 꼭대기의 색 */
const canopy=(q,y,h,seed,c,top,n=70)=>{const r=rngOf(seed),L=Array.from({length:n},(_,i)=>[(i+r())*VW/n,h*(.55+r()*.75),r()<.6,r()]);q.fillStyle=c;q.beginPath();q.moveTo(-20,VH+20);for(let x=-20;x<=VW+20;x+=10)q.lineTo(x,y(x));q.lineTo(VW+20,VH+20);q.fill();
  for(const[x,H,f,u]of L){const b=y(x)+8,d=q.createLinearGradient(0,b-H*1.2,0,b-H*.2);d.addColorStop(0,top);d.addColorStop(1,c);if(f){let p=`M${x} ${b-H*1.25}`;for(let i=1;i<6;i++){const w=H*.075*i*(1+u*.2);p+=`L${x+w} ${b-H*(1.25-i*.22)}L${x+w*.55} ${b-H*(1.27-i*.22)}`}p+=`L${x+4} ${b+4}H${x-4}`;for(let i=5;i>0;i--){const w=H*.075*i*(1+u*.2);p+=`L${x-w*.55} ${b-H*(1.27-i*.22)}L${x-w} ${b-H*(1.25-i*.22)}`}ink(q,p+'Z',d)}
    else{q.fillStyle=d;q.beginPath();for(let j=0;j<8;j++){const X=x+Math.cos(j*2.1+u*6)*H*.3,Y=b-H*(.42+.3*Math.sin(j*1.7+u*4)),R=H*(.2+.1*((j*.37+u)%1));q.moveTo(X+R,Y);q.ellipse(X,Y,R,R*.8,0,0,TAU)}q.fill()}}};
const VART={
  /* 하늘과 먼 산 */
  sky:()=>cinePic('vsky',VW,VH,q=>{const d=q.createLinearGradient(0,0,0,430);[[0,'#050a1e'],[.34,'#0d2444'],[.66,'#1f5068'],[.88,'#5a9a96'],[1,'#a9d0b0']].forEach(a=>d.addColorStop(...a));q.fillStyle=d;q.fillRect(0,0,VW,VH);const r=rngOf(77);for(let i=0;i<260;i++){const x=r()*VW,y=r()*r()*330,s=r();shine(q,s>.8?'#ffe9c0':'#cfe4ff',x,y,2+s*5,.35+.6*s);if(s>.6)oval(q,x,y,.8+s*.5,.8+s*.5,'#ffffff')}
    for(let i=0;i<90;i++){const u=r(),x=u*VW,y=250-u*210+(r()-.5)*90;shine(q,'#7fa8e0',x,y,26+r()*50,.07)}
    shine(q,'#dff0ff',1130,170,210,.55);const m=q.createRadialGradient(1118,158,6,1130,170,46);m.addColorStop(0,'#fffdf0');m.addColorStop(1,'#cfe0ea');oval(q,1130,170,42,42,m);for(const[x,y,s]of[[1118,182,9],[1142,156,7],[1146,184,5],[1112,154,5]])oval(q,x,y,s,s*.85,'#a9c0cc66');
    for(let i=0;i<16;i++){const x=r()*VW,y=210+r()*130;q.globalAlpha=.12;oval(q,x,y,90+r()*170,5+r()*9,'#cfe6ea');q.globalAlpha=1}
    const mt=(b,h,s,c0,c1,snow)=>{const R2=rngOf(s),P=[];for(let i=0;i<=16;i++)P.push([i*VW/16,b-h*(.35+R2()*.65)*(i%2?1:.55)]);ink(q,`M0 ${VH}L`+P.map(p=>p.join(' ')).join('L')+`L${VW} ${VH}Z`,grad(q,b-h,b+60,c0,c1));for(let i=1;i<16;i+=2){const[x,y]=P[i],k=(b-y)/110*(snow?1:.5);ink(q,`M${x} ${y}L${x-46*k} ${y+40*k} ${x-26*k} ${y+35*k} ${x-12*k} ${y+52*k} ${x+4*k} ${y+33*k} ${x+20*k} ${y+46*k} ${x+30*k} ${y+28*k} ${x+52*k} ${y+38*k}Z`,snow?'#c6dfe6aa':'#a9ccd055');ink(q,`M${x} ${y}L${x+94} ${b+10} ${x+20} ${b+10} ${x+12*k} ${y+50*k}Z`,'#123a4a33')}};mt(404,170,5,'#4a7f90','#86bab0',1);mt(424,96,8,'#356a7c','#66a29e')},.9),
  /* 가운데 골짜기: 호수, 버섯, 성, 수정, 눈 덮인 숲, 별 언덕, 탄 숲이 자리마다 */
  mid:()=>cinePic('vmid',VW,VH,(q,c)=>{const y1=x=>412-26*Math.sin(x/VW*TAU*1.3+.6)-14*Math.sin(x/VW*TAU*3.1);canopy(q,y1,30,21,'#2a5c6a','#57989a',130);
    const X=u=>VW/2+u*560,C={wall:'#24465a',shade:'#1a3446',line:'#1a3446',lit:'#6fa8b0',roof:'#1c3a4e',top:'#2f5a6c',hole:'#0d2030',flag:'#4a7a86'};late.length=0;
    ink(q,`M${X(-.29)-120} 436Q${X(-.29)} 414 ${X(-.29)+130} 434Q${X(-.29)} 456 ${X(-.29)-120} 436Z`,'#9fd0d0');ink(q,`M${X(-.29)-70} 434h60M${X(-.29)+10} 440h70`,null,'#e6fbf4',1.6);
    for(const[d,h,w]of[[-44,78,34],[-8,110,46],[34,66,30],[58,44,20]])giant(q,X(-.55)+d,430,h,w,rngOf(h),{stem:'#3f5a80',lit:'#8f9fd0',cap:'#3a3f78',top:'#5f5a9c',under:'#7f8fd0'});
    for(const[d,h,w,f]of[[-40,84,11,1],[-12,120,14,1],[22,92,12,0],[46,64,10,1]])tower(q,X(-.05)+d,424,h,w,f,rngOf(3),C);ink(q,`M${X(-.05)-52} 430V388H${X(-.05)+58}V430Z`,C.wall);
    for(const[d,h,a]of[[-34,58,-.3],[-14,92,-.1],[10,74,.12],[32,50,.34]])ink(q,`M${X(.18)+d-9} 430L${X(.18)+d-11+a*h} ${430-h*.7} ${X(.18)+d+a*h*1.3} ${430-h} ${X(.18)+d+11+a*h} ${430-h*.66} ${X(.18)+d+9} 430Z`,grad(q,430-h,430,'#9fe6ee','#3a86a8'),'#1c4a66',1.4);
    ink(q,`M${X(.40)-120} 440Q${X(.40)-20} 330 ${X(.40)+10} 326Q${X(.40)+60} 330 ${X(.40)+130} 440Z`,grad(q,326,430,'#e2f0f4','#6f9cb0'));for(let i=0;i<13;i++){const x=X(.40)-84+i*14,h=20+(i*7%14),y=434-Math.max(0,96-Math.abs(i-6.500)*16);ink(q,`M${x-7} ${y}L${x} ${y-h} ${x+7} ${y}Z`,i%2?'#5f8aa0':'#c9dfe8')}
    ink(q,`M${X(.62)-110} 440Q${X(.62)-10} 366 ${X(.62)+110} 440Z`,'#3f5f78');for(const[d,l]of[[-30,120],[24,160],[64,96]])ink(q,`M${X(.62)+d+l*.5} ${372-l}L${X(.62)+d} ${384} ${X(.62)+d-3} ${380}Z`,'#ffe9a866');
    ink(q,`M${X(.83)-120} 440Q${X(.83)} 336 ${X(.83)+190} 440Z`,'#2a2f42');for(let i=0;i<9;i++)limb(q,X(.83)-62+i*18,430-Math.max(0,70-Math.abs(i-4)*15),(i%3-1)*.14,34+i%4*9,3.4,2,rngOf(i),{fill:'#141826'})
    ;canopy(q,x=>440-14*Math.sin(x/VW*TAU*2+1),34,33,'#1b4a56','#3a7a80',120);canopy(q,x=>470-18*Math.sin(x/VW*TAU*1.6+2),44,35,'#123743','#27606a',90);brush(q,c.width,c.height,.7,.5)},.9),
  /* 가까운 숲과 큰 나무 */
  near:()=>cinePic('vnear',VW,VH,(q,c)=>{canopy(q,x=>500-24*Math.sin(x/VW*TAU*1.5+2),64,44,'#0b2832','#1b4a54',66);canopy(q,x=>560-30*Math.sin(x/VW*TAU+4),96,55,'#041218','#0c2c36',44);brush(q,c.width,c.height,.6,.5)},.8),
  /* 우리가 선 벼랑 */
  cliff:()=>cinePic('vcliff',900,300,(q,c)=>{ink(q,'M0 300V96Q60 70 150 74T330 60Q430 52 520 66Q566 74 560 96Q530 112 540 140Q500 160 512 200Q470 220 480 300Z',grad(q,50,300,'#1c4a48','#0b2228','#04090d'),'#02070a',3);const r=rngOf(6);for(let i=0;i<120;i++){const x=r()*540,y=(x<150?lerp(96,74,x/150):x<330?lerp(74,60,(x-150)/180):lerp(58,74,(x-330)/220))+4,h=8+r()*20;ink(q,`M${x-2} ${y}Q${x+(r()-.5)*8} ${y-h*.6} ${x+(r()-.5)*18} ${y-h}`,null,r()<.4?'#5fae90':'#1f5a54',1.8)}for(let i=0;i<26;i++){const x=20+r()*500,y=100+r()*150;ink(q,`M${x} ${y}q14 -8 30 0`,null,'#2f6a6a66',2)}relief(c,c.width/900,{gray:.1})},1)};
const mist=(y0,y1,c,a)=>{const d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,c+'00');d.addColorStop(.6,c);d.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=d;g.fillRect(-9,y0,CN.w+18,y1-y0);g.globalAlpha=1};
/* o={cam, on:i=>켜진 정도, sky:어둠 0~1, cliff, main(t), amb} */
function vista(t,w,o){shot(t,w,{z:o.z??CN.z,cam:o.cam,floor:0,near:0,edge:.8,dust:{n:18,c:['#cfe8ff','#fff2c4'],a:.6},amb:o.amb||'#9fb4c4',over:o.over,
  back(){const U=i=>[VLAMP[i][0]*Math.min(560,w*.46),VLAMP[i][1]],im=(f,k,y=0)=>lay(f,()=>g.drawImage(VART[k](),-VW/2,-CG+y,VW,VH));im(.06,'sky');
    im(.3,'mid');lay(.3,()=>{g.globalCompositeOperation='lighter';VLAMP.forEach((_,i)=>{const a=o.on(i);if(a<=0)return;const[x,y]=U(i),s=.7+.5*(1-(-y-26)/110),p=1+.05*wob(t,3+i*.3,i);g.globalAlpha=.34*a;g.drawImage(glow('#ffb04a'),x-150*s,y+8-34*s,300*s,74*s);shine(g,'#ff9c30',x,y,120*s*p,.62*a);shine(g,'#ffd68a',x,y,46*s*p,.95*a);shine(g,'#fffbe6',x,y,15*s,a);const m=g.createLinearGradient(0,y-190*s,0,y);m.addColorStop(0,'#ffcf7a00');m.addColorStop(1,'#ffcf7a');g.globalAlpha=.16*a;g.fillStyle=m;g.beginPath();g.moveTo(x-3,y);g.lineTo(x-26*s,y-190*s);g.lineTo(x+26*s,y-190*s);g.lineTo(x+3,y);g.fill();g.globalAlpha=1});g.globalCompositeOperation='source-over'});
    mist(330,470,'#7fb4b4',.3);if(o.gap)o.gap(t);im(.62,'near',o.nearY||0);mist(430,560,'#3f7f8a',.22);if(o.dim)dusk(w,o.dim)},
  main(){if(o.cliff)g.drawImage(VART.cliff(),o.cliff[0],o.cliff[1]-70,900,300);o.main?.(t)},glowing:o.glowing})}
