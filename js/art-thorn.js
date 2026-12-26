/* ===== 가시벽의 그림 =====
   가시덤불 성의 안뜰. 뒤에는 깨진 큰 창과 깃발, 발판은 성의 난간이에요. 벽은 두 겹의 덩굴이 서로 엇갈려 기어오르고, 밑동의 뿌리가 땅을 짚으며 와요.
   막힌 곳과 빈 곳의 높이는 셈(THL, THN.w)과 같아요. 빈 곳의 끝은 가시 매듭(knot)이 정확히 그 자리에서 끝나요 */
const THC={ink:'#12180f',d:'#161c14',m:'#232c1f',lit:'#8a8f5c',st:['#bdb691','#8b8d6c','#4a5240']},thRel={lit:'#efe6b4',dark:'#6a7066',gray:.12,brush:.9},TV=280;
/* 세로로 이어지는 덩굴 한 겹. L=[굵기, 폭, 바퀴 수, 시작, 바탕, 빛, 가시 크기]... */
const thVineP=(sd,L,leaf)=>q=>{for(const o of[-TV,0,TV]){const r=rngOf(sd);for(const[wd,am,k,ph,c,l,th]of L){const P=[];for(let i=-1;i<=11;i++){const y=i*28;P.push([Math.sin(y/TV*TAU*k+ph)*am+Math.sin(y/TV*TAU*3+ph*2)*3,y+o])}stem(q,P,wd,wd,c,l,thorns(q,c,r,th),1.3)}
    for(let i=0;i<leaf;i++){const y=r()*TV+o,x=(r()-.5)*66;oval(q,x,y,5+r()*6,2.6+r()*2.6,['#5f7440','#3f4f30','#7f9150'][r()*3|0],r()*3)}}};
/* 빈 곳의 가장자리: 덩굴이 말려 묶인 매듭. y=0이 닿으면 갇히는 끝 */
const thKnotP=q=>{const r=rngOf(21),V=(P,w0,w1,c,l,k)=>stem(q,P,w0,w1,c,l,thorns(q,c,r,k),1.25);
  V([[30,-84],[4,-62],[-30,-44],[-38,-26],[-16,-16],[14,-18]],13,8,THC.d,'#5a6042',.8);V([[-34,-84],[-6,-66],[28,-50],[40,-30],[22,-15],[-10,-14]],12,8,THC.d,'#5a6042',.8);
  V([[-6,-88],[-26,-58],[-6,-34],[30,-26],[48,-34]],9,5,THC.m,'#9da068',.9);V([[14,-88],[32,-60],[8,-38],[-28,-22],[-46,-32]],9,4.5,'#2c3726','#b0b276',.9);V([[-46,-20],[-24,-10],[4,-13],[28,-9],[46,-22]],7,5,THC.m,'#a9ab70',.5);
  for(const[x,l]of[[-34,12],[-21,8],[-6,12],[9,8],[22,12],[36,9]])ink(q,`M${x-4} -13Q${x-1} -7 ${x+(x>0?3:-3)} ${l-12}Q${x+3} -8 ${x+5} -13Z`,'#2c3726','#b0b276',1.2);
  for(const[x,y,s]of[[-29,-30,1.2],[24,-44,1.05],[41,-20,.7],[-2,-20,.75]])rose(q,x,y,s,x);for(let i=0;i<6;i++)oval(q,(r()-.5)*70,-18-r()*50,6.5,3,i%2?'#6f8a4a':'#5d7a44',r()*3)};
/* 기어오는 뿌리 발 */
const thFootP=q=>{const r=rngOf(5);stem(q,[[0,-48],[-9,-34],[-13,-16],[-24,-3]],8,3,THC.d,'#6b704a',thorns(q,THC.d,r,.8),1.5);for(const[x,y,w]of[[-38,3,2.6],[-30,6,2.8],[-15,6,2.6]])ink(q,`M-22 -7Q${(x-22)/2} ${y-9} ${x} ${y}Q${(x-22)/2+3} ${y-3} -18 -2Z`,THC.m,THC.ink,1.4)};
/* 난간: 돌 바닥, 받침, 가운데의 깃발, 양쪽에 매단 등불 자리 */
const thTerraceP=q=>{const r=rngOf(44),w=270,h=w/2,L=THC.ink;
  ink(q,`M${-h+14} 20L${-h+40} 52H${h-40}L${h-14} 20Z`,grad(q,20,54,'#6b7054','#1f261a'),L,2.4);for(let i=0;i<7;i++){const x=-96+i*32;ink(q,`M${x-9} 20H${x+9}V33Q${x} 45 ${x-9} 33Z`,grad(q,20,42,'#9a9a78','#4a5240'),L,1.8)}
  let x=-h-5;while(x<h+3){const l=Math.min(24+r()*24,h+5-x);ink(q,`M${x} -1H${x+l-1}V19H${x}Z`,grad(q,-1,20,['#c4bc96','#a9a987','#b5ad86'][r()*3|0],'#5c6349'),L,2);if(r()<.4)ink(q,`M${x+l*.5} 3l${4-r()*8} 7 4 6`,null,'#3a4430',1.3);x+=l}
  ink(q,`M${-h-7} 19H${h+7}V25H${-h-7}Z`,'#7b7d5e',L,1.8);ink(q,`M${-h-4} .5H${h+4}`,null,'#fff4c9',1.8);
  /* 가운데 깃발: 성의 등불 문장 */
  ink(q,'M-31 25H31V29H-31Z','#8f7a3e',L,1.6);ink(q,'M-27 29H27L25 92 13 84 1 98 -12 86 -25 94Z',grad(q,29,98,'#6f6a34','#4c4a28','#262a18'),L,2.2);ink(q,'M-22 32L-21 84M22 32L21 82',null,'#c9ac5a',1.6);ink(q,'M0 40L10 51V63Q0 74 -10 63V51Z',null,'#e0c878',2);ink(q,'M0 48Q6 56 0 65Q-6 56 0 48Z','#ffe6a0');
  for(const s of[-1,1])ink(q,`M${s*92} 45V58`,null,L,2);
  for(const s of[-1,1]){stem(q,[[s*(h-6),16],[s*(h-26),40],[s*(h-2),62],[s*(h-20),92]],4.6,1.6,THC.m,'#8a8f5c88',thorns(q,THC.m,r,1.2));rose(q,s*(h-24),41,.9,s)}
  stem(q,[[-h+6,9],[-70,-8],[-36,3],[-14,11]],3.4,1.3,THC.m,'#8a8f5c88',thorns(q,THC.m,r,1));rose(q,-72,-6,.7,2);for(let i=0;i<12;i++)oval(q,(r()-.5)*w,1+r()*2,3+r()*7,2,i%2?'#6f8a4a':'#8fa35c')};
/* 난간을 받친 뾰족한 문 */
const thPierP=q=>{const r=rngOf(71),L='#0e130d';q.beginPath();const p=new Path2D('M-112 0V-122H112V0H74V-34Q70 -84 0 -108Q-70 -84 -74 -34V0Z');q.fillStyle=grad(q,-122,0,'#555c42','#3a4231','#1d241a');q.fill(p);q.strokeStyle=L;q.lineWidth=2;q.stroke(p);courses(q,-108,-118,34,112,r,'#23291d',7);courses(q,76,-118,34,112,r,'#23291d',7);ink(q,'M-74 0V-34Q-70 -84 0 -108Q70 -84 74 -34V0',null,'#a9a272',2.4);
  for(const s of[-1,1]){ink(q,`M${s*93-23} 2V-9H${s*93+23}V2Z`,'#6b7054',L,1.8);ink(q,`M${s*93-21} -112H${s*93+21}`,null,'#8d8c62',3)}stem(q,[[-100,2],[-84,-40],[-104,-76],[-70,-104]],5,2,THC.m,'#6b704a',thorns(q,THC.m,r));rose(q,-88,-42,.8);rose(q,-98,-78,.65,1)};
/* 뒤의 깨진 큰 창. 남은 유리에 촛불 빛이 고여 있어요 */
const thWindowP=q=>{const r=rngOf(15),W0=112,arch='M-112 0V-170Q-108 -262 0 -322Q108 -262 112 -170V0Z';ink(q,'M-136 8V-172Q-132 -282 0 -350Q132 -282 136 -172V8Z',grad(q,-350,8,'#3f4831','#262e20','#141a12'),'#0c110b',2.4);q.save();q.clip(new Path2D(arch));q.fillStyle=grad(q,-322,0,'#5f5c34','#4a4a2c','#1c2217','#141a12');q.fillRect(-W0,-330,W0*2,330);
  const C=['#a8924a','#7f7f45','#c2a758','#5f6a42','#8f7a3e','#4f5a44'];for(let y=-316;y<0;y+=27)for(let x=-W0;x<W0;x+=26){if(r()<.28)continue;const j=()=>(r()-.5)*5;q.globalAlpha=(.2+r()*.4)*clamp(1.15+y/300,.1,1);ink(q,`M${x+13+j()} ${y}L${x+26} ${y+13+j()}L${x+13+j()} ${y+27}L${x} ${y+13+j()}Z`,C[r()*6|0])}q.globalAlpha=1;
  /* 깨져 나간 자리 */
  ink(q,'M26 -250L58 -262 74 -206 50 -172 66 -132 30 -146 14 -196Z','#1b2218');ink(q,'M-86 -92L-58 -124 -40 -88 -54 -46 -92 -40Z','#1b2218');shine(q,'#ffdf8a',0,-236,130,.75);
  q.restore();
  const m='#20281b';for(const x of[-56,0,56])ink(q,`M${x} 0V${x?-206:-190}`,null,m,7);ink(q,'M-112 -178Q-84 -236 -56 -178Q-28 -236 0 -178Q28 -236 56 -178Q84 -236 112 -178',null,m,7);q.lineWidth=8;q.strokeStyle=m;q.beginPath();q.arc(0,-252,34,0,TAU);q.stroke();for(let i=0;i<6;i++){const a=i*TAU/6;ink(q,`M0 -252L${Math.cos(a)*32} ${-252+Math.sin(a)*32}`,null,m,4)}ink(q,'M-112 -88H112',null,m,5);ink(q,arch,null,'#b8b27a',2.4);
  stem(q,[[-140,10],[-116,-70],[-134,-150],[-104,-236],[-40,-300],[30,-322]],9,3,'#171e15','#5f654a',thorns(q,'#171e15',r));stem(q,[[132,10],[112,-60],[134,-140],[96,-210]],8,3,'#171e15','#5f654a',thorns(q,'#171e15',r));for(const[x,y,s]of[[-134,-150,1.2],[-60,-292,1.1],[122,-96,1.1],[98,-208,.9],[-118,-64,.9]])rose(q,x,y,s,x);};
/* 천장에서 늘어진 긴 깃발 */
const thBannerP=q=>{ink(q,'M-34 0H34V5H-34Z','#8f7a3e',THC.ink,1.6);ink(q,'M-30 5H30L29 176 15 164 4 190 -12 168 -28 182Z',grad(q,5,190,'#5a5630','#403f26','#1f2316'),THC.ink,2.2);ink(q,'M-24 8L-23 162M24 8L23 160',null,'#a98f4a',1.6);ink(q,'M0 50L17 70V92Q0 112 -17 92V70Z',null,'#c9ac5a',2.4);ink(q,'M0 64Q10 78 0 94Q-10 78 0 64Z','#e6cc80');ink(q,'M-14 128L0 120 14 128M-14 138L0 130 14 138',null,'#8f7a3e',2)};
/* 사슬 */
const thChainP=q=>{for(let i=0;i<14;i++){q.lineWidth=i%2?2.2:1.8;q.strokeStyle=i%2?'#8a8a6a':'#5f644a';q.beginPath();q.ellipse(0,7+i*14,i%2?3.6:1.4,8.4,0,0,TAU);q.stroke()}};
/* 땅을 뚫고 나온 자리의 흙과 판석 */
const thMoundP=q=>{const r=rngOf(8);for(let i=0;i<15;i++){const u=i/14*2-1,h=9+(1-u*u)*13;ink(q,`M${u*92-13} 6L${u*92-9+r()*5} ${-h*.6}L${u*92+(r()-.5)*10} ${-h-r()*4}L${u*92+12} ${-h*.4}L${u*92+15} 6Z`,['#4a5038','#363f2c','#69694c','#8f8d6c'][r()*4|0],THC.ink,1.8)}for(let i=0;i<12;i++)oval(q,(r()-.5)*180,3-r()*5,5+r()*8,3+r()*2,i%2?'#2a3122':'#4d5a34')};
const thRose=art2(40,40,20,20,q=>rose(q,0,0,1.25,0),thRel),thPetal=fxArt(20,16,10,8,q=>ink(q,'M-7 1C-4 -6 5 -6 7 0C4 5 -3 6 -7 1Z',grad(q,-5,5,'#fffbe8','#cdb67e'),'#6a603a',1)),
  thPuff=fxArt(84,64,42,34,q=>{const r=rngOf(6);for(let i=0;i<8;i++){const a=i*2.4,l=i?13+r()*11:0,x=Math.cos(a)*l*1.3,y=Math.sin(a)*l*.7,R=12+r()*7,d=q.createRadialGradient(x-R*.2,y-R*.4,1,x,y,R);d.addColorStop(0,'rgba(206,196,150,.5)');d.addColorStop(.6,'rgba(120,118,84,.3)');d.addColorStop(1,'rgba(60,64,44,0)');q.fillStyle=d;q.beginPath();q.arc(x,y,R,0,TAU);q.fill()}});
/* 이름:[너비, 높이, 원점 x, y, 크기, 그리기, 입체감] */
const THART={vineA:[130,TV+80,65,40,1,thVineP(31,[[14,22,1,0,'#1b2318','#6b704a',1.05],[13,20,1,2.2,THC.d,'#5a6042',1.05],[11,16,2,4.1,'#20291c','#7d8252',1]],4),{...thRel,brush:1}],vineB:[130,TV+80,65,40,1,thVineP(47,[[9,26,1,1.1,'#33402b','#c2c284',1.4],[8,23,1,4.3,'#3a4730','#d0cd90',1.4]],7),thRel],
  knot:[136,96,68,80,1.1,thKnotP,thRel],foot:[64,66,46,52,1,thFootP,thRel],terrace:[310,122,155,20,1.05,thTerraceP,thRel],pier:[236,130,118,124,.8,thPierP,thRel],window:[300,370,150,356,.62,thWindowP,{...thRel,brush:.6}],banner:[80,200,40,2,.75,thBannerP,thRel],chain:[14,212,7,0,.8,thChainP,thRel],mound:[214,38,107,28,1,thMoundP,thRel]};
const thPic=k=>miniPic('th_'+k,S=>{const q=THART[k],K=S*q[4],c=tile(q[0],q[1],p=>{p.translate(q[2],q[3]);q[5](p)},K);const z=c.getContext('2d');z.setTransform(1,0,0,1,0,0);relief(c,K,q[6]);if(k==='knot'){z.globalCompositeOperation='destination-in';z.fillStyle=grad(z,2*K,44*K,'#0000','#000');z.fillRect(0,0,c.width,c.height)}
  /* 큰 창의 아래는 뚫린 문 셋이라 뒤뜰이 비쳐요. 막힌 벽으로 보이면 안 돼요 */
  if(k==='window'){z.globalCompositeOperation='destination-out';z.fillStyle=grad(z,160*K,206*K,'#0000','#000e');for(const X of[78,150,222]){const m=(x,y)=>[(X+x)*K,(356+y)*K];z.beginPath();z.moveTo(...m(-31,3));z.lineTo(...m(-31,-118));z.quadraticCurveTo(...m(-28,-152),...m(0,-172));z.quadraticCurveTo(...m(28,-152),...m(31,-118));z.lineTo(...m(31,3));z.fill()}}return c}),thPut=(k,x,y,s=1)=>{const q=THART[k];g.drawImage(thPic(k),x-q[2]*s,y-q[3]*s,q[0]*s,q[1]*s)};
/* 놀이가 시작되기 전, 먼지가 덮는 동안 한 장에 하나씩 구워 둬요 */
function thBakeOne(){if(!miniArt?.strip||miniArt.ep!==R.ep)return miniStrip();for(const k in THART)if(!miniArt['th_'+k])return thPic(k);[thRose,thPetal,thPuff,thornyArt,trapArt,beadArt].find(a=>!a.used&&a.c)}
/* 덩굴 한 겹을 a~b에 이어 그려요. off=기어오른 거리 */
function thVine(k,x,a,b,off){const c=thPic(k),K=c.width/130,o=((off%TV)+TV)%TV;for(let y=a;y<b-.3;){const u=(y-a+o)%TV,h=Math.min(TV-u,b-y);g.drawImage(c,0,(40+u)*K,c.width,h*K,x-65,y-500,130,h+.7);y+=h}}
/* 벽의 한 토막. up=1이면 위 끝, down=1이면 아래 끝이 빈 곳에 닿아요 */
function thornBar(X,a,b,v,up,down,t){if(b-a<6)return;const x=W/2+X,A=up?a+10:a,B=down?b-10:b,z=Math.sin(t*1.7+v)*1.6;thVine('vineA',x-z,A,B,t*9+v*31);
  for(let y=Math.ceil((A+20)/92)*92-46+(v%5)*9;y<B-14;y+=92){const s=y/92+v|0;g.save();g.translate(x+(s%2?-1:1)*(13+v%3*4),y-500);g.rotate(Math.sin(t*1.2+y)*.16+y);const k=.72+(s*7%4)*.1;g.scale(k,k);put2(thRose);g.restore()}
  thVine('vineB',x+z,A,B,-t*13+v*47);
  if(down){g.save();g.translate(x,b-500);g.transform(1,0,Math.sin(t*1.9+v)*.05,1,0,0);thPut('knot',0,0);g.restore()}if(up){g.save();g.translate(x,a-500);g.scale(v%2?1:-1,-1);g.transform(1,0,Math.sin(t*1.6+v+2)*.05,1,0,0);thPut('knot',0,0);g.restore()}}
/* 벽의 밑동: 뿌리가 번갈아 땅을 짚고, 그 앞에 그림자와 흙먼지가 깔려요 */
function thFeet2(o,X,F,t){const x=W/2+X,m=-o.dir,q=-X*o.dir,L=52,Y=F-497;oval(g,x+m*16,Y-1,74,7,'#070b06b0');
  for(let i=0;i<5;i++){const p=(((q/L+i*.2)%1)+1)%1,st=p<.6,off=st?22-p*L:22-.6*L+(p-.6)/.4*.6*L,up=st?0:Math.sin((p-.6)/.4*Math.PI)*13;g.save();g.translate(x+(i-2)*15+m*off,Y+3-up);g.scale(-m,1);g.rotate(st?0:-.2);thPut('foot',0,0,.82+i%3*.12);g.restore();
    if(st&&p<.32&&trim<2){const u=p/.32,R=(10+u*20);g.globalAlpha=(1-u)*.8;g.drawImage(thPuff.c,x+(i-2)*15+m*20-R*1.3-m*u*16,Y-R*1.1-u*7,R*2.6,R*2);g.globalAlpha=1}}
  if(!calm&&trim<2)for(let i=0;i<4;i++){const u=(t*.8+i*.25)%1,R=16+u*24;g.globalAlpha=Math.sin(u*Math.PI)*.42;g.drawImage(thPuff.c,x-m*(24+u*70)-R*1.3,Y-R*.9-u*14,R*2.6,R*2);g.globalAlpha=1}}
/* 흩날리는 꽃잎. 벽을 따라 떨어져요 */
function thPetals(X,v,y0,y1,t,m){if(trim>1)return;for(let i=0;i<5;i++){const u=calm?(i+.5)/5:(t*(.2+i%3*.04)+i*.21+v*.13)%1,y=lerp(y0,y1,u);g.save();g.translate(W/2+X-m*(u*46)+Math.sin(u*9+i*2+v)*24,y-500);g.rotate(u*7+i);g.globalAlpha=Math.min(1,Math.sin(u*Math.PI)*2);g.scale(.8,.8*Math.cos(u*11+i));put2(thPetal);g.restore()}g.globalAlpha=1}
/* 빈 곳: 따뜻한 빛이 새어 나와요 */
function thOpen(X,a,b,t,lights){const x=W/2+X,y=(a+b)/2-500;shine(g,'#ffe08a',x,y,96,.14+.03*Math.sin(t*2));if(trim<2)for(let i=0;i<4;i++){const u=(t*.4+i*.25)%1;shine(g,'#fff0b8',x+Math.sin(i*2.6+u*3)*30,y+38-u*76,5,Math.sin(u*Math.PI)*.9)}lights.push([x,y,165,'#ffe6a0',.62])}
/* 안뜰의 배경. 벽보다 어둡게 */
function thYard(F,t,lights){const x=W/2;g.globalAlpha=.95;thPut('window',x,F-500+4);g.globalAlpha=1;lights.push([x,F-740,190,'#ffdf90',.6]);
  for(const[X,k]of[[-404,0],[-176,1],[176,2],[404,3]]){const y=MV.y0-500-(k%3?46:16);g.save();g.translate(x+X,y);g.transform(1,0,Math.sin(t*.9+k*1.8)*.035,1,0,0);thPut('banner',0,0);g.restore()}
  for(const s of[-1,1]){const S=PROPS[5];g.save();g.translate(x+s*452,F-496);g.scale(-s*.92,.92);put2(S[0]);PROPGLOW[5]({x:s},t,1);g.restore();lights.push([x+s*406,F-694,125,'#ffcf6a',.6])}}
function thStage(F,t,lights){for(const[X,y]of THP)if(y>200)thPut('pier',W/2+X,F-496);miniGround(F,700);
  for(const[X,y]of THP){const x=W/2+X;if(y<200)for(const s of[-1,1]){const c=thPic('chain'),h=y-MV.y0+20;for(let k=0;k<h;k+=196){const z=Math.min(196,h-k);g.drawImage(c,0,(196-z)/212*c.height,c.width,z/212*c.height,x+s*112-7,y-500-k-z+4,14,z)}}thPut('terrace',x,y-500);
    for(const s of[-1,1]){g.save();g.translate(x+s*92,y-442);g.rotate(Math.sin(t*1.3+s+X)*.08);shine(g,'#ffc870',0,16,36,.6);g.drawImage(lanternArt,-11,-2,22,32);g.restore();lights.push([x+s*92,y-426,95,'#ffcf7a',.62])}lights.push([x,y-512,165,'#ffe0a0',.4])}}
function drawThorn(t,dt){const m=mini,D=m.D,F=THN.floor,way=700+D*.05,T=calm?0:t;miniRoom(t,dt,{way,gy:F,veil:'#0d120c',
  back(n,lights){thYard(F,T,lights);thStage(F,T,lights)},
  body(n,lights){miniGems(m,lights);
    for(const o of m.O){if(o.k==='t'){thPatch(o,(D-o.s)/200,F,T,lights);continue}
      const X=thX(o,D);if(Math.abs(X)>MV.x1+100)continue;if(o.k==='r'){if(o.l===2&&Math.abs(X)>135)continue;const Y=thFeet[o.l]-500;
        if(trim<2)for(let i=0;i<4;i++){const u=(((T*2.4+i*.25)%1)+1)%1,R=11+u*20;g.globalAlpha=1-u;g.drawImage(thPuff.c,W/2+X+o.dir*(14+u*44)-R*1.3,Y-R*1.1-u*9,R*2.6,R*2);g.globalAlpha=1}
        miniMob('hedge'+Math.round(o.s),'hedge',X,thFeet[o.l],-o.dir,{act:null});lights.push([W/2+X,thFeet[o.l]-530,120,'#e6d08a',.65]);continue}
      const low=o.k==='l',[a,b]=low?[0,352]:THL[o.o];if(!low)thOpen(X,a,Math.min(b,F),T,lights);
      if(low||o.o){thFeet2(o,X,F,T);thornBar(X,b,F-8,o.seed+1,1,0,T)}if(!low)thornBar(X,Math.max(-130,MV.y0-20),a,o.seed,0,1,T);
      thPetals(X,o.seed,low?330:Math.max(30,a-70),F-6,T,-o.dir);lights.push([W/2+X,-390,150,'#efe6b0',.55],[W/2+X,-250,140,'#efe6b0',.5],[W/2+X,-120,150,'#efe6b0',.55])}},
  over(n){for(const o of m.O){if(o.k==='t'){const u=(D-o.s)/200;if(u>0&&u<1.2)miniEdgeRed(()=>g.ellipse(W/2+o.x,F-499,84,6,0,0,TAU),u<.45?.35+u:.75,1.7);continue}const X=thX(o,D),x=W/2+X;if(Math.abs(X)<MV.x1+40){if(o.k==='r')continue;
        const e=(y,s)=>miniEdgeRed(()=>{g.moveTo(x-34,y-500-s*10);g.quadraticCurveTo(x,y-500+s*5,x+34,y-500-s*10)},.6,1.5);if(o.k==='l')e(352,-1);else{const[a,b]=THL[o.o];e(a,1);if(o.o)e(b,-1)}}
      else if(X*o.dir>0&&Math.abs(X)<MV.x1+520){const u=1-(Math.abs(X)-MV.x1)/520;if(o.k==='r')climbWarn(-o.dir,thFeet[o.l]-20,u,t);else thornSign(o,u,t)}}}})}
/* 땅에서 솟는 가시: 금이 가고, 흙이 튀고, 다시 가라앉아요. 솟아 있는 때(.45~1.2)는 셈과 같아요 */
function thPatch(o,u,F,t,lights){if(u<=0||u>1.5)return;const x=W/2+o.x,y=F-497,k=u<.3?0:u<.45?ease((u-.3)/.15):u<1.2?1:clamp(1-ease((u-1.2)/.2),0,1);
  if(u<.45){const a=clamp(u/.3,0,1),j=calm?0:Math.sin(t*48)*1.4*a;g.strokeStyle='#0b0f09';g.lineCap='round';for(let i=0;i<7;i++){const b=(i-3)*24*a;g.lineWidth=3.4-Math.abs(i-3)*.6;g.beginPath();g.moveTo(x+b,y);g.lineTo(x+b*1.12+(i%2?5:-4),y+6+i%3*3);g.lineTo(x+b*1.2,y+14+i%2*6);g.stroke()}if(!calm)for(let i=0;i<5;i++){const v=(t*2.2+i*.2)%1;oval(g,x+(i-2)*32+j,y-2-Math.sin(v*Math.PI)*12*a,2.6,2,'#8f8d6c')}}
  if(k>0){g.save();g.beginPath();g.rect(x-124,y-130,248,134);g.clip();for(const[dx,s,z]of[[-38,-.58,.8],[37,.56,.84],[0,.9,1.06]]){g.save();g.translate(x+dx,y+4+(1-k)*92);g.scale(s,z);put2(thornyArt);g.restore()}g.restore();g.save();g.translate(x,y+4);g.scale(.9,.4+.6*k);thPut('mound',0,0);g.restore();lights.push([x,y-30,130,'#d8b08a',.4*k])}
  const p=clamp((u-.32)/.42,0,1);if(p>0&&p<1&&!calm){for(let i=0;i<9;i++){const a=(i-4)/4,h=Math.sin(p*Math.PI)*(56+i*29%40)+4,r=5.5-i%3*1.3;g.save();g.translate(x+a*(46+p*66),y-h);g.rotate(p*7+i);g.fillStyle=i%2?'#59593f':'#33392a';g.fillRect(-r,-r*.7,r*2,r*1.4);g.restore()}
    for(let i=0;i<5;i++){const R=22+p*30;g.globalAlpha=(1-p)*.85;g.drawImage(thPuff.c,x+(i-2)*(30+p*22)-R*1.3,y-R*1.2-p*26,R*2.6,R*2);g.globalAlpha=1}}}
/* 다가오는 벽의 모양: 화면 끝에 덩굴의 그림자와 가는 선으로 막힌 곳을 먼저 보여 줘요. 비어 있는 데가 지나갈 층이에요 */
function thornSign(o,u,t){const F=THN.floor,x=W/2+o.dir*(MV.x1-12),a=(.3+.55*u)*(calm?1:.8+.2*Math.sin(t*9)),L=o.k==='l'?[[356,F]]:(([a,b])=>[[70,a],[b,F]])(THL[o.o]);
  g.globalAlpha=clamp(u*1.6,0,.9);for(const[y0,y1]of L)if(y1-y0>12)thVine('vineA',W/2+o.dir*(MV.x1+46-u*30+(calm?0:Math.sin(t*3+o.seed)*2)),y0>80?y0+4:MV.y0,y1-4,(calm?0:t*20));g.globalAlpha=1;
  if(u>.25&&o.k!=='l'){const[p,q]=THL[o.o];shine(g,'#ffe08a',x+o.dir*8,(p+Math.min(q,F))/2-500,46,.6*u)}
  miniEdgeRed(()=>{for(const[y0,y1]of L)if(y1-y0>12){g.moveTo(x,y0-500);g.lineTo(x,y1-500);for(let y=y0+12;y<y1-6;y+=24){g.moveTo(x,y-500);g.lineTo(x-o.dir*8,y-494)}}},a,1.8)}
