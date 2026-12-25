/* ===== 보스 넷: 돌등거북, 포자 임금, 달나방 여왕, 그믐 부엉이 =====
   몸, 머리, 날개를 한 번씩만 그려 두고 공격마다 다르게 움직여요. art-mobs.js의 SELF가 불러요. */
/* 무너진 정도 0~1: 털썩 주저앉고, 끝나기 직전에 일어나요 */
const slumpOf=(q,n)=>{if(q.stun>n)q.sl0||=n;else q.sl0=0;return q.sl0?clamp(Math.min((n-q.sl0)*5,(q.stun-n)*3),0,1):0};
const dizzy=(x,y,r,n,s)=>{if(s>.5)for(let i=0;i<4;i++){const a=(calm?0:n*3)+i*TAU/4;glint(g,x+Math.cos(a)*r,y+Math.sin(a)*r*.3,Math.sin(a)>0?14:9)}};
const flashOn=(a,h)=>{if(h&&!calm){g.globalAlpha=h*.6;g.drawImage(whiteOf(a),-a.ax,-a.ay,a.w,a.h);g.globalAlpha=1}};
/* 축(x,y)을 잡고 돌려 그리기 */
const turn=(x,y,r,f,sx=1,sy=1)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(sx,sy);g.translate(-x,-y);f();g.restore()};
const eye1=(q,x,y,r,c,hot,n)=>{shine(g,hot?'#ffd0a0':c,x,y,r*(hot?7:5),hot?1:.75);oval(g,x,y,r,q.stun>n?r*.25:hot?r*.75:r,'#fffbe6',.15)};

/* 돌등거북: 등에 바위산을 진 거북. 산에는 수정과 굽은 소나무, 오래된 석등이 있어요 */
const GEMS=[[-88,-92,52,-.72],[-62,-120,60,-.4],[66,-118,58,.42],[90,-88,48,.76],[34,-140,44,.16]];
const gemArt=art2(52,86,26,76,q=>{ink(q,'M-15 8L-13 -40L-1 -68L11 -44L15 8Z',grad(q,-68,8,'#f2fffb','#79e6d2','#237a80'),'#114a52',2.4);ink(q,'M-13 -40L-2 -30 -1 -68M-2 -30L-1 8M-2 -30L11 -44',null,'#ffffffb0',1.6);ink(q,'M-2 -30L11 -44 15 8H-1Z','#0d5f6a55')});
function paintHill(q){const L='#122c33',rock=grad(q,-162,-14,'#c3cfbd','#7d9489','#3d5c60','#223d47');
  ink(q,'M-112 -34Q0 -8 104 -34L94 -14Q0 8 -100 -14Z','#c9cfa4',L,2.6);
  ink(q,'M-118 -30C-128 -58 -114 -82 -98 -92L-88 -118 -62 -126 -44 -150 -12 -160 20 -150 46 -146 62 -124 88 -108 98 -80Q114 -56 108 -30Q0 -2 -118 -30Z',rock,L,3.4);
  for(const[d,c]of[['M-44 -150L-12 -160 -20 -124 -54 -104Z','#e2ead0'],['M-88 -118L-62 -126 -44 -150 -54 -104 -80 -84Z','#a9bba9'],['M-12 -160L20 -150 46 -146 30 -112 -20 -124Z','#cdd9c2'],['M46 -146L62 -124 88 -108 62 -78 30 -112Z','#6f8a83'],['M-98 -92L-80 -84 -72 -46 -118 -34C-126 -58 -114 -82 -98 -92Z','#5d7a77'],['M62 -78L88 -108 98 -80Q112 -58 108 -32L70 -40Z','#466669'],['M-20 -124L30 -112 38 -62 -10 -48 -54 -104Z','#8ba195']])ink(q,d,c+'cc','#1c3c44',2.2);
  for(let i=0;i<8;i++){const x=-104+i*29.5,y=-34+Math.sin((i+.5)/8*Math.PI)*17;ink(q,`M${x-14} ${y-8}Q${x} ${y-20} ${x+15} ${y-8}L${x+12} ${y+10}Q${x} ${y+15} ${x-11} ${y+10}Z`,grad(q,y-18,y+14,'#8fa593','#38565b'),L,2.2)}
  moss(q,-28,-150,52,rngOf(3));moss(q,-84,-94,36,rngOf(4));moss(q,70,-108,36,rngOf(9));moss(q,6,-108,60,rngOf(17));moss(q,-44,-62,44,rngOf(19));sprig(q,-98,-74,22,-.9,'#2c8a6c','#a8ecA0');sprig(q,96,-66,20,.9,'#2c8a6c','#a8ecA0');
  ink(q,'M-34 -148C-28 -166 -46 -172 -36 -190',null,L,9);ink(q,'M-34 -148C-28 -166 -46 -172 -36 -190M-38 -174L-54 -182',null,'#7d5d4a',5);for(const[x,y,w]of[[-58,-184,20],[-34,-196,27],[-20,-180,18]]){oval(q,x,y+3,w,9,'#1b5a50');oval(q,x-1,y-1,w*.86,6.5,'#4aa573');oval(q,x-4,y-4,w*.5,3.4,'#a5e08c')}
  ink(q,'M2 -150H28L25 -158H5Z','#93a593',L,2);ink(q,'M10 -158V-168H20V-158Z','#6f867f',L,1.8);ink(q,'M4 -168H26V-182H4Z','#203a40',L,1.8);ink(q,'M9 -170V-180H21V-170Z','#ffe6a0');ink(q,'M-4 -182Q8 -188 11 -196H19Q22 -188 34 -182Z','#a9b9a4',L,2);oval(q,15,-198,3.6,4,'#a9b9a4')}
const VEIN='M-62 -92L-48 -78 -56 -60 -36 -44M2 -106L14 -90 4 -74 22 -58M70 -86L62 -68 78 -54';
const veinArt=art2(190,90,90,120,q=>{ink(q,VEIN,null,'#35d6c0',5);ink(q,VEIN,null,'#f0fffa',1.8)});
const skinOf=q=>grad(q,-112,-20,'#c1d79a','#6b9a72','#2d5a55');
function paintTortoise(q){const L='#122c33',s=skinOf(q);
  ink(q,'M58 -22Q76 -66 104 -80L128 -56Q116 -26 86 -8Z',s,L,3);for(const[x,y]of[[82,-46],[92,-34],[80,-30],[98,-54]])oval(q,x,y,5,3.6,'#3f7362',.5);
  ink(q,'M92 -74C94 -104 126 -116 154 -102C174 -94 188 -78 186 -62L176 -44 168 -54C152 -46 120 -44 104 -52Q92 -60 92 -74Z',s,L,3);
  ink(q,'M176 -44L168 -54Q150 -48 128 -52Q134 -62 158 -62 176 -66 184 -74Q188 -60 176 -44Z','#e3d9a8',L,2.2);
  ink(q,'M104 -92L112 -110 130 -106 146 -114 164 -92 156 -84Q132 -96 106 -82Z',grad(q,-114,-82,'#b7c4b2','#5f7b77'),L,2.4);ink(q,'M124 -106L130 -130 140 -110Z','#8ff0dc','#114a52',2);ink(q,'M100 -72Q108 -58 122 -60M172 -80l5 3',null,L,2.4);oval(q,144,-79,13,10,'#0e2429',.2)}
const headT=art2(150,140,-50,136,paintTortoise),jawT=art2(84,56,8,14,q=>{ink(q,'M0 -8Q34 0 62 -6L54 10Q26 20 4 10Z',skinOf(q),'#122c33',2.6);ink(q,'M6 -6Q34 2 58 -5L52 1Q26 6 8 1Z','#5a2438');for(let i=0;i<6;i++)ink(q,`M${8+i*7} 13Q${7+i*8} ${24+i%3*6} ${3+i*7} ${30+i%2*8}`,null,i%2?'#8fd98d':'#4aa573',4)});
const hillArt=art2(260,220,130,206,paintHill);
/* 기둥 같은 다리: 바위 비늘과 닳은 발톱. 한 번만 그려 두고 어깨에서 흔들어요 */
const legT=art2(74,76,36,20,q=>{const L='#0c1c20';ink(q,'M-25 -16C-30 10 -31 30 -29 46Q-28 52 -20 52H24Q31 52 30 45C28 28 29 8 25 -16Z',grad(q,-16,52,'#8a9f78','#55745f','#24403c'),L,3);
  for(const[x,y,w]of[[-14,2,15],[5,-3,18],[17,12,12],[-18,20,12],[-1,16,17],[14,28,14],[-10,33,14]])ink(q,`M${x-w*.6} ${y}L${x-w*.2} ${y-w*.46} ${x+w*.45} ${y-w*.36} ${x+w*.62} ${y+w*.12} ${x+w*.15} ${y+w*.5} ${x-w*.42} ${y+w*.42}Z`,'#7f9288','#22383a',1.6);
  for(const x of[-22,-8,7,21])ink(q,`M${x-7} 52Q${x-5} 38 ${x+2} 39Q${x+7} 43 ${x+6} 53Z`,'#cfc8a4',L,1.8)});
function tLeg(q,x,k,far,dy=0,out=0,lift=0){q.save();q.translate(x+out*.4,-50+dy-Math.max(0,k)*10+lift);q.rotate(-k*.26-out*.012);if(far){q.scale(.92,.96);q.drawImage(legFar(),-36,-20,74,76)}else put2(legT);q.restore()}
const legFar=()=>legT.far??(artWait?(artWait.push(()=>legT.c,legFar),BLANK):legT.far=(()=>{const c=mk(legT.c.width,legT.c.height),q=c.getContext('2d');q.drawImage(legT.c,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=.6;q.fillStyle='#07151a';q.fillRect(0,0,c.width,c.height);return c})());
function drawTurtle(q,n,a,wind,go,p,h,tint,hot){
  const k=a?.k,t=calm?0:n,s=slumpOf(q,n),u=go?p-ACT[k].w:0,air=!q.g,run=air?0:Math.min(1,Math.abs(q.vx)/40);
  if(k==='roll'&&go&&p<2.75){if(!calm)for(let i=1;i<4;i++){g.globalAlpha=.2/i;oval(g,-i*34,-80,80-i*8,78-i*8,'#a9f5e2')}g.globalAlpha=1;g.save();g.translate(0,-82);g.rotate(calm?0:q.x*q.f/80);put2(shellArt);flashOn(shellArt,h);g.restore();return}
  const tuck=k==='roll'?(go?clamp((3.1-p)*3,0,1):wind):0,push=k==='burst'?(go?Math.max(0,1-u*3):wind):0;
  let dy=Math.sin(t*1.6)*1.5+tuck*24+s*22+run*Math.abs(Math.sin(q.x*.05))*-3,tilt=Math.sin(q.x*.05)*.02*run+push*.07-s*.05,head=Math.sin(t*1.2)*.04-(k==='leap'&&!go?.12*wind:0),jaw=.05;
  if(k==='leap'){dy+=go?0:20*wind;if(air)tilt=clamp(-q.vy/5200,-.16,.2);if(go&&!air)dy+=Math.max(0,1-u%1.3*4)*10}
  if(k==='burst')head-=.3*push;if(k==='call')head-=.35*(go?Math.max(0,1-u*3):wind);if(a&&!tuck)jaw=.3*wind;if(s){head=.2*s;jaw=.2*s}
  const L=[[-74,3.1,1],[-50,0,0],[46,.4,1],[70,2.7,0]],leg=f=>{for(const[x,o,far]of L)if(!!far===f&&tuck<.9)tLeg(g,x*(1-tuck*.25),run*Math.sin(q.x*.05+o),far,dy,air?Math.sign(x)*16:Math.sign(x)*26*s,air?16:0)};
  leg(true);g.save();g.translate(0,dy);g.rotate(tilt);
  ink(g,`M-92 -26Q-124 -34 -150 ${-8-Math.sin(t*2)*4+s*8}Q-120 -8 -90 -10Z`,'#5f8d6b','#122c33',2.6);
  g.save();g.translate(-62*tuck,12*tuck+s*8);turn(78,-34,head,()=>{turn(108,-52,jaw,()=>{g.translate(108,-52);put2(jawT)});put2(rimOf(headT,RIM.turtle));put2(headT);flashOn(headT,h);eye1(q,146,-79,5,tint,hot,n)});g.restore();
  const pow=(k==='burst'?wind*(go?Math.max(0,1-u*2):1):a?wind*.35:0),glow=(.45+.15*Math.sin(t*2)+pow*.6)*(1-s*.85);
  for(const[i,[x,y,H,r]]of GEMS.entries()){g.save();g.translate(x*.93,y*.93+8);g.rotate(r+(pow>.5&&!calm?Math.sin(n*50+i)*.03:0));const z=H/60*(1+pow*.32);g.scale(z,z);put2(gemArt);g.restore();shine(g,'#6fffe0',x*1.16,y*1.16-8,46+44*pow,glow)}
  put2(rimOf(hillArt,RIM.turtle));put2(hillArt);g.globalAlpha=clamp(glow*1.4,.12,1);put2(veinArt);g.globalAlpha=1;shine(g,'#ffcf70',15,-175,34,.8*(1-s*.7));flashOn(hillArt,h);g.restore();leg(false);dizzy(118,-104,44,n,s)}
/* 구르는 등딱지 */
const shellArt=art2(212,212,106,106,q=>{for(let i=0;i<7;i++){q.save();q.rotate(i*TAU/7+.2);q.translate(0,-66);q.scale(.62,.6);q.drawImage(gemArt.c,-26,-76,52,86);q.restore()}ink(q,'M0 -84L38 -76 66 -52 84 -14 78 30 52 66 12 84 -34 78 -68 48 -84 6 -74 -38 -42 -74Z',grad(q,-84,84,'#c3cfbd','#7d9489','#2f5058'),'#122c33',3.4);
  for(const[d,c]of[['M-42 -74L0 -84 38 -76 28 -34 -30 -34Z','#dbe4cb'],['M38 -76L66 -52 84 -14 52 12 28 -34Z','#96aa9c'],['M-42 -74L-74 -38 -84 6 -52 12 -30 -34Z','#a9bba9'],['M-30 -34H28L52 12 0 48 -52 12Z','#8ba195'],['M52 12L84 -14 78 30 52 66 0 48Z','#4d6d70'],['M-52 12L0 48 12 84 -34 78 -68 48 -84 6Z','#5d7a77']])ink(q,d,c+'cc','#1c3c44',3);ink(q,'M-18 -24L-4 -6 -16 12 4 30M20 -18L14 2',null,'#35d6c0',5);ink(q,'M-18 -24L-4 -6 -16 12 4 30M20 -18L14 2',null,'#f0fffa',1.8);moss(q,-16,-62,50,rngOf(3));moss(q,-54,30,34,rngOf(6))});

/* 포자 임금: 갓을 모자처럼 쓴 늙은 임금. 갓과 관과 팔이 따로 움직여요 */
const KL='#2a1140';
function paintRobe(q){ink(q,'M-50 -108C-56 -72 -88 -44 -86 2Q-70 14 -54 3Q-38 14 -20 4Q0 14 20 4Q38 14 54 3Q70 14 86 2C88 -44 56 -72 50 -108Z',grad(q,-108,8,'#6a3478','#3c1c54','#170a28'),KL,3.2);
  ink(q,'M-66 -34Q-72 -14 -70 2M66 -34Q72 -14 70 2M-48 -30Q-46 -12 -48 0M48 -30Q46 -12 48 0',null,'#d98be088',2.4);
  ink(q,'M-30 -108C-34 -70 -46 -36 -40 2Q0 14 40 2C46 -36 34 -70 30 -108Z',grad(q,-108,4,'#b9a6a8','#7a6480','#33203f'),KL,2.6);
  for(const s of[-1,1]){for(let i=0;i<6;i++)oval(q,s*(33+i*2.7),-94+i*17,7.5,9.5,'#a898a4');for(let i=0;i<6;i++)oval(q,s*(34+i*2.7),-92+i*17,2,3.4,'#5a2f74');oval(q,s*22,5,20,8,'#6a4a80')}
  ink(q,'M-16 -76Q3 -66 22 -76Q24 -62 3 -60Q-18 -62 -16 -76Z','#6a4052',KL,2);
  ink(q,'M-38 -64Q-24 -78 -4 -66Q3 -62 10 -66Q30 -78 44 -64Q46 -42 34 -30Q34 -18 24 -8L20 -20Q16 -6 6 6Q-2 -4 -4 -16Q-10 -8 -18 -4Q-20 -18 -30 -28Q-40 -44 -38 -64Z',grad(q,-74,4,'#d8ccc6','#9c8a9c','#4d3a5c'),'#6a4590',2.2);ink(q,'M-20 -50Q-16 -34 -18 -20M2 -48Q6 -30 4 -10M24 -50Q24 -36 20 -26',null,'#b996d6',2);
  for(const s of[-1,1])ink(q,`M${3+s*5} -98Q${3+s*20} -110 ${3+s*32} -96Q${3+s*20} -98 ${3+s*7} -90Z`,'#fff6ff','#6a4590',1.6)}
function paintCap(q){ink(q,'M-116 -112Q0 -58 116 -112Q0 -140 -116 -112Z','#4a1c5e',KL,2.6);for(let i=-9;i<=9;i++)ink(q,`M${i*11.5} ${-106+Math.abs(i)*-.6}Q${i*7} -96 ${i*4} -90`,null,i%2?'#ff9ae0':'#b85cc8',2.4);
  ink(q,'M-130 -110C-144 -152 -112 -200 -62 -218C-28 -232 34 -232 70 -214C114 -194 142 -150 128 -108C112 -94 96 -112 74 -102C52 -92 34 -110 10 -102C-14 -94 -36 -112 -58 -102C-80 -94 -108 -92 -130 -110Z',grad(q,-230,-98,'#c88098','#8c3464','#551f5a','#240d38'),KL,3.6);
  ink(q,'M-116 -140C-110 -176 -78 -202 -44 -212',null,'#f0c8cc88',3);ink(q,'M-112 -124Q-60 -112 -8 -116T112 -124',null,'#ffffff22',7);
  for(const[x,y,r]of[[-74,-164,19],[-18,-196,17],[38,-162,21],[92,-150,13],[-104,-130,9],[-24,-138,13],[68,-196,10],[74,-124,8]]){oval(q,x+1,y+3,r*1.08,r*.86,'#5f1f6e88');oval(q,x,y,r,r*.8,'#c9b2ac');oval(q,x-r*.1,y+r*.1,r*.6,r*.4,'#8f7480')}
  for(const[x,l]of[[-120,18],[-96,11],[104,13],[122,21],[-58,8],[58,8]]){ink(q,`M${x} -104v${l}`,null,'#ffc4ea99',1.6);oval(q,x,-102+l,3.6,4.6,'#fff0b8')}}
const robeArt=art2(200,130,100,114,paintRobe),capArt=art2(290,190,145,242,paintCap),crownK=art2(120,90,60,76,q=>{ink(q,'M-42 0L-54 -44 -26 -22 -16 -58 0 -28 16 -58 26 -22 54 -44 42 0Q0 14 -42 0Z',grad(q,-60,8,'#e8d49a','#a87c34','#4c2c14'),'#54290c',2.8);ink(q,'M-40 -6Q0 8 40 -6',null,'#fff6c4',2.4);for(const[x,y,c]of[[-54,-46,'#6fb0c0'],[-16,-60,'#8a3a5c'],[16,-60,'#8a3a5c'],[54,-46,'#6fb0c0'],[0,-6,'#8a2f4a']]){oval(q,x,y,6,6,'#54290c');oval(q,x,y,4.4,4.4,c);oval(q,x-1.4,y-1.6,1.5,1.5,'#fff')}}),
  wandArt=art2(60,130,30,60,q=>{ink(q,'M0 -34Q-4 4 2 36',null,KL,10);ink(q,'M0 -34Q-4 4 2 36',null,'#c89a6a',5.5);ink(q,'M-22 -30C-22 -52 -10 -58 0 -58C10 -58 22 -52 22 -30Q0 -22 -22 -30Z',grad(q,-58,-28,'#e8fff2','#7fe8d0','#3a8fa0'),KL,2.6);for(const[x,y,r]of[[-9,-42,4],[6,-46,5],[12,-35,3]])oval(q,x,y,r,r*.8,'#ffffffdd')});
/* 어깨, 손 자리만 주면 소매와 손을 그려요 */
function kArm(q,s,X,Y){const mx=s*76,my=(Y-92)/2-4;for(const[c,w]of[[KL,33],['#351d48',27]])ink(q,`M${s*42} -88Q${mx} ${my} ${s*42+(X-s*42)*.72} ${-88+(Y+88)*.72}`,null,c,w);ink(q,`M${s*42} -96Q${mx} ${my-8} ${s*42+(X-s*42)*.66} ${-96+(Y+88)*.66}`,null,'#7b5986aa',2.6);
  /* 소매 끝동과 마디진 긴 손가락 */
  const d=Math.atan2(Y+88,X-s*42);q.save();q.translate(X,Y);q.rotate(d);ink(q,'M-26 -17Q-8 -20 -6 -13V13Q-8 20 -26 17Z','#5c4a5a',KL,2);
  for(const[a,l]of[[-.62,20],[-.2,27],[.18,27],[.56,21]]){const x=Math.cos(a)*l,y=Math.sin(a)*l;for(const[c,w]of[[KL,7],['#8a7a80',4.6]])ink(q,`M-6 ${a*13}Q${x*.6} ${y*.5-3*Math.sign(a)} ${x} ${y+4}`,null,c,w)}
  oval(q,-3,0,9,11,'#7a6a74');q.restore()}
function drawKing(q,n,a,wind,go,p,h,tint,hot){
  const k=a?.k,t=calm?0:n,s=slumpOf(q,n),u=go?p-ACT[k].w:0,air=!q.g,E=go?Math.max(0,1-u*2):wind,run=air?0:Math.min(1,Math.abs(q.vx)/40);
  let sy=1+Math.sin(t*2)*.016,puffUp=0,tip=Math.sin(t*1.3)*.025,up=Math.sin(t*2)*4,capY=Math.sin(t*2-.6)*2-15;
  if(k==='clouds'){puffUp=E*.13;up=86*E;capY-=10*E;if(!go&&!calm)tip+=Math.sin(n*34)*.02*wind}
  if(k==='bounce'){if(!go)sy-=.17*wind;else if(air){sy=1.08;up=70;capY=-15-clamp(q.vy/-34,-6,22);tip+=.05}else sy-=.12;}
  if(k==='ringshot'){puffUp=E*.07;up=44*E;tip+=(go?Math.sin(u*9)*.12*Math.max(0,1-u):-.12*wind)}if(k==='call')up=80*E;
  if(s){sy=1-.16*s;tip=.3*s;capY=14*s-13;up=-26*s}
  g.save();g.scale(2-sy,sy);g.rotate(Math.sin(q.x*.05)*.045*run+s*-.05);
  const L=[-1,-(92+s*14),-22-up*(k==='bounce'?1.5:.5)],R=[1,94+s*10,-34-up*1.35];
  put2(rimOf(robeArt,RIM.king));put2(robeArt);flashOn(robeArt,h);
  for(const e of[-1,1]){ink(g,`M${3+e*4} -76Q${3+e*12} -90 ${3+e*30} -92Q${3+e*28} -74 ${3+e*12} -71Z`,'#0c0414');shine(g,hot?'#ffd0a0':tint,3+e*16,-81,hot?34:24,.75);oval(g,3+e*16,-81,7,q.stun>n?1:hot?3.4:2.5,'#fff4d8',e*-.34)}
  kArm(g,...L);g.save();g.translate(R[1],R[2]);g.rotate(.12+up*.004+s*1.2);put2(wandArt);shine(g,'#9ffff0',0,-42,38+34*E,.65+.3*E);g.restore();kArm(g,...R);
  turn(0,-118,tip,()=>{g.translate(0,capY);if(E)shine(g,'#ff8ad8',0,-100,170,.5*E*(puffUp>0));put2(rimOf(capArt,RIM.king));put2(capArt);flashOn(capArt,h);
    if(puffUp&&!calm)for(let i=0;i<8;i++){const v=(n*.9+i*.37)%1;g.globalAlpha=(1-v)*E;puff(i%2?'#ff9ae0':'#ffe6a8',-104+i*30,-200+Math.abs(i-3.5)*16-v*46,16+20*v,1)}g.globalAlpha=1;
    turn(6,-222,.1+Math.sin(t*1.3-.8)*.04+s*.22-tip*.4,()=>{g.translate(6,-219+(air?-capY*.25:0));put2(crownK)})},1+puffUp,1+puffUp*1.2);
  g.restore();dizzy(30,-232,60,n,s)}

/* 달나방 여왕: 앞날개와 꼬리 달린 뒷날개가 따로 접혀요 */
function paintFore(q){const L='#2b1c56';ink(q,'M4 -30C24 -92 84 -142 172 -138C186 -136 180 -122 172 -112C160 -94 160 -78 152 -58C112 -30 58 -12 4 -14Z',grad(q,-140,-14,'#c4d4cc','#7fa6a8','#4d5f94','#2f2560'),L,2.8);
  ink(q,'M4 -30C24 -92 84 -142 172 -138Q176 -130 166 -126C96 -126 44 -88 8 -26Z','#4a2a58',L,2);ink(q,'M20 -48C50 -98 100 -126 160 -131',null,'#c8b8d0',1.6);
  for(const[a,b]of[[158,-92],[148,-68],[112,-42]])ink(q,`M12 -24Q${a*.5} ${b*.86-8} ${a} ${b}`,null,'#ffffff50',1.4);
  for(let i=0;i<6;i++)oval(q,161-i*4,-106+i*11,3.6,4.6,i%2?'#7a5cc8':'#fff6c4');
  oval(q,106,-88,21,19,'#5b3c9c');oval(q,106,-88,17.5,15.5,'#ffe08a');oval(q,106,-88,13,12,'#33205f');ink(q,'M112 -98A12 12 0 1 0 114 -80A10 10 0 1 1 112 -98Z','#fffbe0')}
function paintHind(q){const L='#2b1c56';ink(q,'M4 -26C48 -38 112 -40 124 -10C130 14 104 22 98 36C94 48 116 52 134 58C144 62 138 72 126 72C96 72 74 62 62 44C36 30 12 10 4 -8Z',grad(q,-38,72,'#8fb0ac','#51688f','#40306e','#a07894'),L,2.6);ink(q,'M10 -18Q64 -26 104 -6M8 -12Q50 0 72 36Q92 60 126 65',null,'#ffffff80',2);oval(q,80,4,13,12,'#5b3c9c');oval(q,80,4,10,9,'#ffe08a');oval(q,81,4,6,6,'#33205f');oval(q,78,2,2.4,2.4,'#fff')}
function paintQueen(q){const L='#2b1c56';ink(q,'M-15 -34C-26 -8 -20 22 0 48C20 22 26 -8 15 -34Z',grad(q,-34,48,'#a090a8','#5c4478','#1f1440'),L,2.6);for(let i=0;i<5;i++)ink(q,`M${-19+i*2.6} ${-16+i*12}Q0 ${-5+i*12} ${19-i*2.6} ${-16+i*12}`,null,i%2?'#b89858':'#33204f',2.4);
  for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M7 -92Q14 -122 46 -132',null,L,5);for(let i=0;i<8;i++)for(const e of[-1,1])ink(q,`M${9+i*4.8} ${-104-i*3.8+(i<3?-i*2:-5)}l${7+e*3} ${e*(9-i*.7)+2}`,null,'#ffe6ff',2);ink(q,'M7 -92Q14 -122 46 -132',null,'#fff6ff',2.6);q.restore()}
  for(let r=0;r<3;r++)for(let i=0;i<12;i++){const v=i/11*2-1;oval(q,v*(32-r*5),-46+r*-7+Math.abs(v)*-6+(1-Math.abs(v))*8,7.5,13,['#6a5a80','#9a8ca6','#c8bcc4'][r],-v*.55)}
  ink(q,'M-21 -72C-24 -96 -12 -104 0 -104C12 -104 24 -96 21 -72C16 -60 6 -56 0 -56C-6 -56 -16 -60 -21 -72Z',grad(q,-104,-56,'#ece4dc','#b4a4b4','#5a4a70'),L,2.6);ink(q,'M0 -76V-63M-12 -66L-9 -58M12 -66L9 -58',null,'#4a3658',1.4);for(const s of[-1,1])ink(q,`M${s*2.5} -76Q${s*8} -86 ${s*19} -89Q${s*18} -74 ${s*9} -71Q${s*4} -71 ${s*2.5} -76Z`,'#0c0618');
  ink(q,'M-18 -98L-22 -116 -10 -108 0 -128 10 -108 22 -116 18 -98Q0 -90 -18 -98Z',grad(q,-128,-94,'#fffbd6','#ffcf62','#b87a2c'),'#54290c',2.2);oval(q,0,-103,4,4.6,'#7fe0ff')}
const foreArt=art2(196,146,6,146,paintFore),hindArt=art2(152,122,6,42,paintHind),queenArt=art2(110,196,55,142,paintQueen);
function drawQueen(q,n,a,wind,go,p,h,tint,hot){
  const k=a?.k,t=calm?0:n,s=slumpOf(q,n),u=go?p-ACT[k].w:0,E=go?Math.max(0,1-u*1.8):wind,b=calm?.3:Math.sin(n*(k==='swoop'&&go?16:5));
  let open=.86+.15*b,rot=-.05+.1*b,lag=.86+.15*Math.sin(t*5-.9),lean=clamp(q.vx*q.f/1500,-.5,.5),y=s*clamp(ground(q.x)-q.y-52,-10,70);
  if(k==='dust'){rot=go?.5*E:-.42*wind;open=go?1.08:.9-.2*wind}if(k==='swoop'){if(go&&p<2.15){open=.62;rot=.34+.06*b;lag=.5;lean=.4}else{rot-=.4*wind;open-=.2*wind}}if(k==='pillar'||k==='call'){open=1.12;lag=1.08;rot=-.24*E;y-=12*E}
  if(s){open=.9-.16*s;rot=.52*s;lag=.94;lean=.16*s}
  g.save();g.translate(0,y);
  if(E&&(k==='pillar'||k==='call')){shine(g,'#fff2c4',0,-64,210,.55*E);g.globalAlpha=E*.9;g.strokeStyle='#fff2c4';g.lineWidth=3;g.beginPath();g.arc(0,-64,108,0,TAU);g.stroke();g.lineWidth=1.4;g.beginPath();g.arc(0,-64,122+4*b,0,TAU);g.stroke();g.globalAlpha=1}
  turn(0,-30,lean,()=>{
    for(const e of[-1,1]){g.save();g.scale(e,1);turn(4,-18,rot*.55+s*.1,()=>{put2(rimOf(hindArt,RIM.queen));put2(hindArt);flashOn(hindArt,h)},lag);turn(4,-24,rot,()=>{put2(rimOf(foreArt,RIM.queen));put2(foreArt);shine(g,hot?'#ff9a70':'#ffe08a',106,-88,hot?60:36,hot?.9:.4*(1-s));flashOn(foreArt,h)},open);g.restore()}
    put2(rimOf(queenArt,RIM.queen));put2(queenArt);flashOn(queenArt,h);for(const e of[-1,1]){shine(g,hot?'#ffb080':tint,e*10.5,-79,22,.7);oval(g,e*10.5,-79,4.6,q.stun>n?.8:hot?2.6:1.9,'#fff6e0',e*-.4)}});
  if(!calm&&!s)for(let i=0;i<9;i++){const v=(n*.3+i/9)%1;shine(g,'#ffe6b0',Math.sin(i*2.4+n*.6)*120,-60+v*110,8*Math.sin(v*Math.PI),.9)}g.restore();dizzy(0,-118+y,44,n,s)}

/* 그믐 부엉이: 밤하늘을 두른 큰 부엉이. 머리는 몸과 따로 돌아가요 */
const OL='#0d0920';
function feather(q,h,w,c,tip){ink(q,`M${-w*.8} 0C${-w*1.3} ${-h*.4} ${-w*1.1} ${-h*.86} 0 ${-h}C${w*1.1} ${-h*.86} ${w*1.2} ${-h*.4} ${w*.8} 0Z`,c,OL,2);ink(q,`M${-w*.72} ${-h*.84}Q0 ${-h*.7} ${w*.72} ${-h*.84}Q${w*.4} ${-h*.96} 0 ${-h}Q${-w*.4} ${-h*.96} ${-w*.72} ${-h*.84}Z`,tip);ink(q,`M0 -8V${-h*.9}`,null,'#a994dc88',1.4);ink(q,`M${-w*.8} ${-h*.62}Q0 ${-h*.5} ${w*.8} ${-h*.62}`,null,'#a994dc66',2.4)}
function paintWingO(q){for(let i=8;i>=0;i--){q.save();q.translate(66-i*6,-4+i*1.2);q.rotate(1.02+i*.205);feather(q,126-i*7.5,12.5,i%2?'#2c2354':'#3b2f6c',i%2?'#ffc870':'#ffe2a0');q.restore()}
  for(let i=6;i>=0;i--){q.save();q.translate(56-i*8,-4+i);q.rotate(1.2+i*.2);feather(q,74-i*3,11,i%2?'#4d3f86':'#5d4e9a','#8f7fd0');q.restore()}
  ink(q,'M-8 12Q-10 -14 24 -20Q58 -26 84 -14Q92 -4 78 4Q40 18 -8 12Z',grad(q,-24,14,'#9384cc','#4d3f86'),OL,2.6);for(let i=0;i<5;i++)ink(q,`M${6+i*14} ${-6-i*.8}q7 9 14 0`,null,'#cbbcf4',2);
  const r=rngOf(5);for(let i=0;i<22;i++){const A=r()*1.7-.35,R=40+r()*110;oval(q,44+Math.cos(A)*R*.8,Math.sin(A)*R*.7,1.2+r()*1.2,1.2+r(),'#fff6d0cc')}}
function paintOwl(q){ink(q,'M0 20C-54 18 -64 -44 -48 -92Q0 -118 48 -92C64 -44 54 18 0 20Z',grad(q,-110,20,'#6a5aa6','#372c68','#17112f'),OL,3.2);ink(q,'M0 12C-34 10 -40 -38 -30 -74Q0 -58 30 -74C40 -38 34 10 0 12Z',grad(q,-74,12,'#d8c8f4','#8674bc','#453878'));
  for(let r=0;r<5;r++)for(let i=-2;i<=2;i++){const x=i*13+(r%2?6.5:0),y=-54+r*14;if(Math.abs(x)<31-r*2.6)ink(q,`M${x-6} ${y}A7 7 0 0 0 ${x+6} ${y}A8 5 0 0 1 ${x-6} ${y}Z`,r%2?'#fff0c0':'#4b3d86')}
  for(let r=0;r<2;r++)for(let i=0;i<9;i++){const v=i/8*2-1;q.save();q.translate(v*(50-r*8),-92+(1-v*v)*18-r*9);q.rotate(Math.PI-v*.6);feather(q,28,8,r?'#7a6abc':'#54468e',r?'#b8a8ec':'#8f7fd0');q.restore()}}
function paintOwlHead(q){ink(q,'M-56 -96Q-66 -134 -70 -168Q-44 -156 -26 -144Q0 -152 26 -144Q44 -156 70 -168Q66 -134 56 -96Q42 -62 0 -58Q-42 -62 -56 -96Z',grad(q,-168,-58,'#8f80c8','#53458c','#2b2154'),OL,3.2);
  for(const s of[-1,1]){ink(q,`M${s*60} -156Q${s*52} -140 ${s*50} -124M${s*50} -150Q${s*44} -138 ${s*42} -130`,null,'#c9bbf4',2.6);
    ink(q,`M0 -72Q${s*8} -118 ${s*30} -128Q${s*54} -124 ${s*52} -98Q${s*44} -72 0 -68Z`,grad(q,-128,-68,'#f4eaff','#b9a6e0','#7464ac'),OL,2);for(let i=0;i<7;i++){const A=-1.5+i*.42;ink(q,`M${s*(26+Math.cos(A)*19)} ${-100+Math.sin(A)*18}L${s*(26+Math.cos(A)*24)} ${-100+Math.sin(A)*23}`,null,'#7464ac',2)}oval(q,s*25,-100,17.5,18,OL);oval(q,s*25,-100,15,15.5,'#2a1f52');
    ink(q,`M${s*2} -112Q${s*22} -132 ${s*58} -134Q${s*36} -120 ${s*10} -104Z`,'#3b2f6c',OL,2)}
  ink(q,'M-8 -90L0 -66 8 -90Q0 -98 -8 -90Z',grad(q,-94,-66,'#ffe6a8','#d98a3a'),'#54290c',2);ink(q,'M12 -158A19 19 0 1 0 12 -124A14.500 14.500 0 1 1 12 -158Z',grad(q,-160,-122,'#fffdf0','#ffd880'),'#8a5a24',2)}
const wingO=art2(236,190,30,84,paintWingO),owlBody=art2(136,146,68,122,paintOwl),owlHead=art2(156,130,78,178,paintOwlHead);
function drawOwl(q,n,a,wind,go,p,h,tint,hot){
  const k=POSE[a?.k]||a?.k,t=calm?0:n,s=slumpOf(q,n),u=go?p-ACT[k].w:0,E=go?Math.max(0,1-u*1.8):wind,diving=k==='swoop'&&go&&p<2.15,b=calm?.2:Math.sin(n*4.5);
  let rot=.05+.3*b,sx=.98,lean=clamp(q.vx*q.f/1800,-.35,.35),y=s*clamp(ground(q.x)-q.y-20,0,70)+b*4,nod=Math.sin(t*.9)*.09,claw=0,wrap=0;
  if(k==='swoop'){if(diving){rot=-.62+.05*Math.sin(n*20);sx=.86;lean=.42;claw=1}else rot=-.55*wind+.1*b}
  if(k==='sweep'){rot=go?-.35+.12*b:-.5*wind;sx=1.06;nod=.12*Math.sin(t*3)}if(k==='dust'){rot=go?.55*E:-.55*wind}if(k==='call')rot=-.4*E;
  if(k==='eclipse'){wrap=go?E:Math.min(1,wind*3);nod=(calm?.3:Math.sin(n*1.6)*.5)*wrap;y-=10*wrap}
  if(s){rot=.62*s;sx=.9;lean=.12*s;nod=.3*s}
  g.save();g.translate(0,y);if(wrap)shine(g,'#8a5cff',0,-70,230,.6*wrap);
  const wings=front=>{for(const e of[-1,1]){g.save();g.scale(e,1);g.translate(30,-70);g.rotate(front?1.02-.05*b:rot);g.scale(front?.62:sx,front?.86:1);put2(rimOf(wingO,RIM.owl));put2(wingO);flashOn(wingO,h);g.restore()}};
  turn(0,-60,lean,()=>{if(wrap<.5)wings();
    for(const e of[-1,1]){const x=e*18+claw*26,Y=20+claw*8;for(const[c,w]of[[OL,9],['#8e6f4f',5]])for(const d of[-9,1,11])ink(g,`M${e*18} 8L${x} ${Y-6}L${x+d+claw*8} ${Y+7+claw*3}`,null,c,w)}
    put2(rimOf(owlBody,RIM.owl));put2(owlBody);flashOn(owlBody,h);if(wrap>=.5)wings(1);
    turn(0,-82,nod,()=>{g.translate(0,s*10);put2(rimOf(owlHead,RIM.owl));put2(owlHead);flashOn(owlHead,h);shine(g,'#fff0b8',-4,-141,34+60*wrap,(.5+.5*wrap)*(1-s*.8));for(const e of[-1,1]){shine(g,hot?'#ff9a60':'#ffd880',e*25,-100,hot?52:36,.8*(1-s*.6));oval(g,e*25,-100,11.5,q.stun>n?1.6:hot?8:11.5,hot?'#ffcf70':'#ffe9a0');if(q.stun<=n){oval(g,e*25+2,-100,4.6,hot?6:5.4,'#241a48');ink(g,`M${e*8} -104Q${e*24} -119 ${e*42} -117L${e*38} -106Q${e*24} -106 ${e*12} -98Z`,'#1c1636')}}})});
  g.restore();dizzy(0,-158+y,52,n,s)}
