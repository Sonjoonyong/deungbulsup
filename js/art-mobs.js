/* ===== 움직이는 적, 갈림길, 예고 그림 =====
   몸은 한 번만 그려 두고, 눈과 움직이는 곳만 매번 그려요. 공격을 준비하면 눈이 붉어져요. */
const MOOD=[[.86,.84,.88],[.8,.8,.86],[.88,.74,.98],[1,.72,.7]]; // 지역마다 숲의 빛깔
const COOL={1:'#97fadf',2:'#e0b8ff',3:'#ffb27a'};
/* 어두운 적 둘레의 얇은 빛: 어두운 숲에서도 윤곽이 보여요 */
const RIM={moss:'#8fd6a0',thorn:'#c8b4e8',shroom:'#e0a0e8',bat:'#b8a0ff',bloom:'#ff9aa8',oldroot:'#8fe6bd',turtle:'#7dffd8',queen:'#e6ccff',king:'#ff9ae0',wolf:'#ff9a5e',guardian:'#ff8f6a',ember:'#ffb060',stag:'#ff7a4a',owl:'#b79cff'};
const rimOf=(a,c)=>a.rim??(artWait?(artWait.push(()=>a.c,()=>rimOf(a,c)),{c:BLANK,w:a.w,h:a.h,ax:a.ax,ay:a.ay}):a.rim=(()=>{const p=14,k=a.c.width/a.w,o=mk(a.c.width+p*2*k,a.c.height+p*2*k),q=o.getContext('2d');q.shadowColor=c;q.shadowBlur=7*k;q.shadowOffsetX=-1.5*k;q.shadowOffsetY=-2.5*k;q.drawImage(a.c,p*k,p*k);q.shadowBlur=2*k;q.drawImage(a.c,p*k,p*k);return{c:o,w:a.w+p*2,h:a.h+p*2,ax:a.ax+p,ay:a.ay+p}})());
const MART={
  /* 이끼 덮인 돌덩이 짐승 */
  moss:art2(76,72,38,62,q=>{ink(q,'M-31 0L-29 -16 -22 -30 -14 -33 -9 -45 1 -40 11 -47 17 -34 26 -28 29 -14 32 0Q0 5 -31 0Z',grad(q,-46,4,'#8b9a86','#4c5f58','#1c2c30'),'#081416',2);ink(q,'M-22 -30L-12 -18 -29 -14M-9 -45L-4 -28 -12 -18 2 -8M17 -34L10 -24 -4 -28M10 -24L27 -14',null,'#0a1a1caa',1.8);for(let i=0;i<13;i++){const x=-26+i*4.4;oval(q,x,-30-Math.sin((i+1)/14*Math.PI)*13+(i%3)*2.4,5.5,3+i%2,i%2?'#7fae5e':'#4c8a54',(i-6)*.07)}for(let i=0;i<6;i++)ink(q,`M${-22+i*9} -30l${i%2?2:-2} ${8+i%3*5}`,null,'#4c8a54',2.2);sprig(q,-8,-42,16,-.35,'#3a7a4c','#a8d47a')}),
  thorn:art2(124,92,60,80,q=>{for(let i=0;i<9;i++){q.save();q.translate(-4,-26);q.rotate(-1.95+i*.33);ink(q,'M-7 -20L0 -47 7 -20Z',grad(q,-47,-18,'#ffb09a','#8a4a66'),'#3a2540',1.5);q.restore()}
    ink(q,'M-40 -6C-46 -34 -22 -50 2 -48C26 -46 42 -32 44 -14Q45 -2 34 0H-32Q-39 0 -40 -6Z',grad(q,-50,2,'#8f8aa6','#565a7c','#2a3350'),'#1d2440',2.2);ink(q,'M-30 -12Q-8 -26 26 -20M-24 -28Q-6 -38 12 -34',null,'#b8b4d080',2);
    ink(q,'M36 -12Q52 -14 54 -30Q44 -26 34 -22Z','#ffe9c9','#6b4d44',1.5);}),
  wisp:art2(76,100,38,72,q=>{ink(q,'M0 20C-22 18 -29 -4 -22 -22C-18 -34 -8 -38 -12 -62C0 -54 5 -44 5 -36C11 -40 13 -48 10 -56C24 -44 28 -20 23 -4C19 10 12 20 0 20Z',grad(q,-62,20,'#dff2ff','#6fa8d8','#2c3f86'));ink(q,'M1 13C-14 11 -18 -6 -12 -17C-8 -25 -3 -27 -3 -36C8 -28 16 -14 14 -2C12 8 8 13 1 13Z','#e8f4fa');ink(q,'M-13 -8C-13 -20 -5 -24 2 -24C11 -24 17 -17 16 -7L11 2 9 11 4 6 1 13 -3 6 -7 10 -8 1Z','#101a38')},{gray:.1}),
  shroom:art2(112,104,56,96,q=>{ink(q,'M-17 2L-14 -12C-19 -24 -12 -36 -11 -42H11C15 -32 12 -22 16 -12L19 2 9 -3 3 3 -4 -3 -10 3Z',grad(q,-42,2,'#b8a8c4','#5c4a70','#2a2038'),'#150c20',2);
    ink(q,'M-49 -30L-43 -44C-40 -66 -20 -78 -8 -92C2 -84 8 -82 14 -78C32 -70 42 -58 45 -42L50 -27 38 -34 28 -25 17 -34 5 -27 -8 -34 -20 -25 -31 -35 -40 -27Z',grad(q,-90,-28,'#c86aa8','#7a3486','#2c1646'),'#38194f',2.2);for(const[x,y,r]of[[-24,-56,4],[2,-70,5],[25,-54,4],[-6,-46,3],[14,-44,2.5],[-34,-44,2.6]])shine(q,'#ff9ae0',x,y,r*3,.6),oval(q,x,y,r,r*.6,'#f0b8dc');for(let i=-3;i<=3;i++)ink(q,`M${i*10} -36L${i*3.4} -31`,null,'#e7c9ff88',1.3)}),
  bat:art2(56,56,28,34,q=>{ink(q,'M0 14C-12 12 -14 -4 -9 -14C-6 -20 6 -20 9 -14C14 -4 12 12 0 14Z',grad(q,-20,14,'#8a78c9','#3b2f73'),'#1f1a44',1.800);ink(q,'M-6 -17Q-15 -27 -17 -21M6 -17Q15 -27 17 -21',null,'#cdb8ff',2);for(let i=0;i<3;i++)ink(q,`M-8 ${-2+i*5}Q0 ${2+i*5} 8 ${-2+i*5}`,null,'#b7a6f0',1.6)}),
  bloom:art2(100,110,50,102,q=>{ink(q,'M-4 0C-9 -20 8 -34 0 -56',null,'#2c7b5b',9);ink(q,'M-4 0C-9 -20 8 -34 0 -56',null,'#69bd80',4);for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M0 -4Q18 -30 40 -12Q24 4 0 0Z',grad(q,-26,2,'#7bd390','#256b56'),'#174a45',1.6);q.restore()}
    for(let i=0;i<8;i++){q.save();q.translate(0,-70);q.rotate(i*TAU/8);ink(q,'M-8 -6Q-12 -24 0 -42Q12 -24 8 -6Z',grad(q,-42,-6,'#f0a090','#a03a58','#4a1630'),'#240a1a',1.4);ink(q,'M0 -8V-34',null,'#ffc9b866',1.2);q.restore()}oval(q,0,-70,15,14,'#240a1a')}),
  wolf:art2(150,96,72,86,q=>{for(const[x,b]of[[-32,1],[-22,0],[22,1],[32,0]])wolfLeg(q,x,0,b);paintWolf(q)}),
  guardian:art2(150,140,66,130,q=>{ink(q,'M-34 4L-30 -50Q-28 -84 0 -90Q28 -84 28 -50L34 4L22 -4 14 6 4 -4 -6 6 -16 -4 -24 6Z',grad(q,-90,6,'#6a5c84','#3a3158','#1f1a34'),'#16122a',2.4);ink(q,'M-30 -52Q-40 -72 -20 -82Q-8 -74 -10 -56Q-20 -46 -30 -52ZM28 -52Q38 -72 20 -82Q8 -74 10 -56Q20 -46 28 -52Z',grad(q,-84,-48,'#8f80aa','#4a3f68'),'#16122a',2);
    ink(q,'M-18 -80Q-22 -112 2 -116Q24 -112 21 -82Q2 -72 -18 -80Z',grad(q,-116,-76,'#85769e','#40365c'),'#16122a',2.2);ink(q,'M-12 -98Q4 -106 19 -98L17 -86Q4 -80 -10 -86Z','#120d22');ink(q,'M-14 -108Q-32 -112 -34 -128Q-20 -124 -8 -114ZM16 -110Q34 -114 34 -130Q22 -126 10 -115Z','#e58a5a','#16122a',1.8);ink(q,'M2 -116V-104M-24 -44Q0 -34 26 -44M-26 -22Q0 -12 28 -22',null,'#ff9a6a88',2.2);oval(q,0,-58,5,5,'#ffb27a')}),
  ember:art2(84,84,42,72,q=>{ink(q,'M-24 -28C-24 -46 -12 -52 0 -52C12 -52 24 -46 24 -28C24 -12 12 -5 0 -5C-12 -5 -24 -12 -24 -28Z',grad(q,-52,-5,'#6d4a4a','#2c1c26'),'#1a1019',2);ink(q,'M-18 -40L-6 -30 -12 -18 0 -10M16 -44L8 -30 18 -20M-2 -50L2 -38',null,'#ff8a3c',2.6);ink(q,'M0 -51Q-5 -60 3 -67',null,'#c9a27c',3)}),
  oldroot:art2(320,310,160,300,q=>{paintCrown(q);paintRoot(q);q.drawImage(lanternArt,-9,-80,26,38);for(const s of[-1,1]){q.save();q.translate(s*96,-66);q.scale(s,1);q.drawImage(handArt.c,-43,-34,86,84);q.restore()}}),
  stag:art2(400,390,170,370,q=>{for(const[x,b]of[[-78,1],[50,1]])stagLeg(q,x,0,b);paintStag(q);q.drawImage(lanternArt,-10,-160,33,48);paintRibs(q);for(const x of[-56,70])stagLeg(q,x,0,0);paintStagHead(q);oval(q,134,-246,4.6,4.6,'#fffbe6')})};
const side=(q,a,s=1)=>{for(const e of[-1,1]){q.save();q.scale(e,1);s!==1&&q.scale(s,1);q.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);q.restore()}},still=(q,a,x=0,y=0)=>q.drawImage(a.c,x-a.ax,y-a.ay,a.w,a.h);
Object.assign(MART,{
  turtle:art2(350,240,150,212,q=>{for(const[x,b]of[[-74,1],[46,1]])tLeg(q,x,0,b);still(q,jawT,108,-52);still(q,headT);for(const[x,y,H,r]of GEMS){q.save();q.translate(x*.93,y*.93+8);q.rotate(r);q.scale(H/60,H/60);still(q,gemArt);q.restore()}still(q,hillArt);still(q,veinArt);for(const x of[-50,70])tLeg(q,x,0,0);oval(q,146,-79,5,5,'#fffbe6')}),
  king:art2(300,332,150,318,q=>{still(q,robeArt);for(const s of[-1,1])oval(q,3+s*16,-81,6,6.4,'#fffdf0');kArm(q,-1,-92,-22);still(q,wandArt,94,-34);kArm(q,1,94,-34);still(q,capArt,0,-15);still(q,crownK,6,-234)}),
  queen:art2(380,240,190,160,q=>{side(q,hindArt);side(q,foreArt);still(q,queenArt);0}),
  owl:art2(420,230,210,190,q=>{for(const s of[-1,1]){q.save();q.scale(s,1);still(q,wingO,30,-70);q.restore()}still(q,owlBody);still(q,owlHead);for(const s of[-1,1]){oval(q,s*25,-100,11.5,11.5,'#ffe9a0');oval(q,s*25,-100,4.6,5.4,'#241a48')}})});
/* 떠돌이 상인: 제 몸보다 큰 짐을 진 두더지 */
const traderArt=art2(210,190,100,178,q=>{ink(q,'M-8 -8C-14 -60 -4 -112 40 -118C86 -112 92 -50 82 -6Q38 8 -8 -8Z',grad(q,-118,0,'#c08a5a','#7d5140','#3d2b38'),'#241a26',3);ink(q,'M-2 -76Q40 -62 86 -74M-4 -38Q40 -26 86 -36',null,'#e3bb82',4);ink(q,'M28 -66h26v22h-26Z','#8f6146','#e3bb82',2);
  ink(q,'M4 -112Q38 -150 82 -108Q42 -96 4 -112Z',grad(q,-140,-100,'#7fc9a4','#2f6f64'),'#173036',2.5);ink(q,'M84 -100L104 -118V-86',null,'#7d5140',5);q.drawImage(lanternArt,91,-90,26,38);
  ink(q,'M-62 0C-70 -40 -58 -76 -22 -78C10 -76 20 -40 12 0Q-24 10 -62 0Z',grad(q,-78,0,'#6a6f9a','#3c4270','#232748'),'#161a33',3);ink(q,'M-52 -44Q-50 -70 -22 -70Q4 -70 6 -44Q0 -30 -22 -30Q-46 -30 -52 -44Z','#171a33');ink(q,'M-66 -58Q-24 -112 18 -58Q-22 -74 -66 -58Z',grad(q,-100,-58,'#ffd98a','#c9853e'),'#5a3210',2.5);oval(q,-24,-38,6,4.500,'#ff9ab0');
  for(const s of[-1,1])oval(q,-24+s*24,0,12,6,'#ff9ab0');ink(q,'M-54 -24L-76 -16M-76 -16v-12',null,'#3c4270',7);for(const[x,c]of[[-108+18,'#7fe0ff'],[-74,'#ffd569']]){ink(q,`M${x-6} -2v-9h-3v-5h18v5h-3v9q-6 4 -12 0Z`,c,'#16324a',1.500)}});
for(const k in MART)MART[k].lit=null;
/* 맞는 순간 하얗게 보이는 그림 */
const whiteOf=a=>a.lit??(artWait?(artWait.push(()=>a.c,()=>whiteOf(a)),BLANK):a.lit=(()=>{const c=mk(a.c.width,a.c.height),q=c.getContext('2d');q.drawImage(a.c,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,c.width,c.height);return c})());
function wing(x,y,w,h,flap,c1,c2,back){for(const s of[-1,1]){g.save();g.translate(x,y);g.scale(s*flap,1);ink(g,`M4 0C${w*.3} ${-h} ${w} ${-h*.95} ${w} ${-h*.5}C${w} ${-h*.1} ${w*.7} ${h*.1} ${w*.45} ${h*.1}C${w*.7} ${h*.3} ${w*.5} ${h*.7} ${w*.25} ${h*.55}Q8 ${h*.3} 4 0Z`,c1,c2,2);oval(g,w*.68,-h*.5,w*.13,h*.13,back);oval(g,w*.68,-h*.5,w*.06,h*.06,c2);g.restore()}}
function eyes(q,x,y,gap,r,c,hot){const w=r*(hot?1.5:1.25),h=q.stun>now()?r*.18:r*(hot?.62:.72);const one=swarm();if(one)shine(g,c,x,y,gap+r*3.6,.8);for(const s of[-1,1]){if(!one)shine(g,c,x+s*gap,y,r*4.2,.8);g.save();g.translate(x+s*gap,y);g.rotate(s*.38);ink(g,`M${-w} 0Q0 ${-h*1.1} ${w} ${-h*.2}Q0 ${h*1.5} ${-w} 0Z`,hot?'#fff0e0':'#fdfff4');g.restore()}}
/* 쓰러지는 모습: 하얗게 빛나며 튕겨 나가 흩어져요 */
function drawFall(q,n){if(q.fling)return flingFall(q,n);const p=(n-q.dead)/.42;if(p>=1)return;const a=MART[q.k],s=q.jolt?.[1]||1,z=q.s*(1-p*.45);g.save();g.globalAlpha=(1-p)*.95;g.translate(q.x+s*130*p,q.y+2-95*Math.sin(p*2.6));if(!calm){g.translate(0,-q.h/2);g.rotate(s*p*1.9);g.translate(0,q.h/2)}g.scale(q.f*z,z);g.drawImage(whiteOf(a),-a.ax,-a.ay,a.w,a.h);g.restore()}
/* 몸을 여러 조각으로 스스로 그리는 보스 */
const SELF={stag:drawStag,oldroot:drawRoot,turtle:drawTurtle,king:drawKing,queen:drawQueen,owl:drawOwl};
function drawMob(q,n){
  const m=MOBS[q.k],a=ACT[q.act?.k]?.quiet?null:q.act,A=a&&ACT[a.k],p=a?n-a.t0:0,wind=a?clamp(p/A.w,0,1):0,hot=a&&p<A.w+.1,go=a&&p>=A.w,t=calm?0:n,tint=q.stun>n?'#b9c7c9':a?'#ff7046':COOL[likeOf(zoneOf(R.d))],art=MART[q.k],hurtP=clamp(1-(n-q.hit)/.12,0,1);
  if(!m.fly)oval(g,q.x,q.y+1,q.w*1.100,q.w*.17,'#042d3880');else{const y=ground(q.x);oval(g,q.x,y+1,q.w*.7,4,'#042d3866')}
  g.save();g.translate(q.x+(hot&&!calm?Math.sin(n*60)*1.6*wind:0),q.y+2);g.scale(q.s,q.s*Math.max(.02,sproutK(q,n)));if(q.stun>n)g.rotate(Math.sin(n*12)*.05);
  let sx=1,sy=1;const F=q.f,jo=q.jolt?clamp(1-(n-q.jolt[0])/.2,0,1)*q.jolt[2]:0;if(jo&&!calm){g.translate(q.jolt[1]*13*jo*jo,0);g.rotate(q.jolt[1]*.13*jo*jo);g.scale(1+.13*jo,1-.13*jo)}
  if(q.k==='moss'||q.k==='goldy'){sy=q.g?1+Math.sin(t*3+q.id)*.05-wind*.3*(go?0:1):1.18;sx=2-sy;if(a?.k==='puff'&&!go)sx=sy=1+.28*wind}
  if(q.k==='thorn'){if(go)g.rotate(F*.08);sy=1+Math.abs(Math.sin(q.x*.06))*.04-wind*.08}
  if(q.k==='shroom'){sy=1+Math.sin(t*2.4+q.id)*.03+(a&&!go?-.16*wind:0);sx=2-sy;g.rotate(Math.sin(q.x*.09)*.07)}
  if(q.k==='bloom')g.rotate(Math.sin(t*1.5+q.id)*.06-(a&&!go?F*.18*wind:0));
  if(q.k==='wolf'){sy=1-wind*(go?0:.16);g.translate(0,-Math.abs(Math.sin(q.x*.05))*5)}
  if(q.k==='ember'){const k=a?1+wind*.35*(1+Math.sin(n*40)*.12):1;sx=sy=k;g.translate(0,-Math.abs(Math.sin(q.x*.07))*6)}
  if(q.k==='guardian')g.rotate(go?F*.16:-F*.12*wind);
  if(q.k==='stag'){const run=Math.abs(q.vx)>30;g.translate(0,run?-Math.abs(Math.sin(q.x*.022))*12:0);if(a?.k==='charge')g.rotate(F*(go?.1:-.07*wind))}
  if(q.k==='bat'){if(go&&a?.k!=='orb')g.rotate(-F*.5);wing(0,-4,44,34,.75+.3*Math.sin(n*(go?30:16)+q.id),'#5a46a0','#c9b2ff','#ffd2f0')}
  if(m.boss&&mobHp(q)<q.max*.34)shine(g,'#ff4a2a',0,-q.h*.5,q.h*(1.05+.08*Math.sin(n*6)),.42);
  const P=SMALL[q.k],W=go?a&&p<A.w+.35?1:0:wind,po=P?.pose?.(q,n,a,W,go,t);if(po)[sx,sy]=po;
  g.scale(F*sx,sy);if(SELF[q.k])SELF[q.k](q,n,a,wind,go,p,hurtP,tint,hot);else{const art=P?.body?.(q,n,a,W,go)||MART[q.k];elitePart(q,n,'back');P?.back?.(q,n,a,W,go,t);if(RIM[q.k])put2(rimOf(q.k==='wolf'?wolfBody:art,RIM[q.k]));if(q.k==='wolf')drawBeast(q,n);else put2(art);P?.front?.(q,n,a,W,go,t);elitePart(q,n,'front');flashOn(art,hurtP)}
  if(q.k==='moss'||q.k==='goldy')eyes(q,6,-24,8,4,tint,hot);if(q.k==='thorn')eyes(q,30,-27,6,3.2,tint,hot);if(q.k==='wisp')eyes(q,2,-4,5,3,tint,hot);if(q.k==='shroom')eyes(q,3,-22,6,3,tint,hot);
  if(q.k==='bat')eyes(q,1,-11,4.500,2.800,tint,hot);if(q.k==='bloom')eyes(q,3,-71,6,3.4,tint,hot);if(q.k==='wolf')eyes(q,46,-47,5,2.800,tint,hot);if(q.k==='ember')eyes(q,4,-30,8,3.6,tint,hot);
  if(q.k==='guardian'){eyes(q,4,-94,6,2.800,tint,hot);g.save();g.translate(24,-48);if(go)g.translate(8,14);g.drawImage(shieldArt,-19,-28,40,58);g.restore()}
  g.restore();
  if(isT(q,3)){hazArc(q.x,q.y-q.h/2,q.w+44,.6+.1*Math.sin(n*8),2.5);shine(g,'#ff6a2a',q.x,q.y-q.h/2,q.w+60,.4)}
  if((q.el||q.k==='goldy')&&!calm)for(let i=0;i<3;i++){const u=(n*.5+i/3)%1;glint(g,q.x+Math.sin(i*2.1+n)*q.w,q.y-u*q.h*1.2,9*(1-u))}
  drawLink(q,n);
  if(q.prey>n){const r=q.w+20+(calm?0:Math.sin(n*5)*4),y=q.y-q.h/2;g.strokeStyle='#ffd569';g.lineWidth=2.6;for(let i=0;i<4;i++){const a=i*TAU/4+n*.8;g.beginPath();g.arc(q.x,y,r,a,a+.9);g.stroke()}}
  if(q.stun>n)for(let i=0;i<3;i++){const v=n*5+i*2.1;oval(g,q.x+Math.cos(v)*q.w,q.y-q.h-10+Math.sin(v)*6,4,4,'#ffe2a0')}
  if(q.burn)for(let i=0;i<3;i++){const u=(n*1.5+i/3)%1;shine(g,'#ff8a3c',q.x+Math.sin(i*2.6)*q.w*.6,q.y-q.h*.3-u*q.h*.7,13*(1-u)+4,.8*(1-u))}
}
/* ===== 다치는 것의 표시 =====
   맞으면 다치는 것은 어느 지역이든 가는 진홍 테두리(DNG)와 어두운 가장자리(DNGD)를 함께 써요. 밝은 눈밭에서도 붉은 숲에서도 떠 보여요.
   느낌은 새긴 빛이에요. 가장자리만 또렷하고 안은 옅게, 시간은 얇은 선이 차오르는 것으로 보여요. 굵은 외곽선, 평평한 칠, 톱니는 쓰지 않아요.
   색을 구분하기 어려워도 알 수 있게 가는 무늬를 둬요. 바닥은 눈금, 둥근 것은 도는 고리와 네 바늘, 날아오는 것은 초승달 날 두 개예요.
   우리 편 기술과 줍는 것은 붉은색과 분홍을 쓰지 않아요. test/danger.js가 확인해요. */
const DNG='#ff3347',DNGD='#1c0209',DNGL='#ffdcd2',hot1=()=>DNG;
/* 어두운 가장자리를 깔고 진홍 선을 긋기. f는 길만 만들어요 */
const haz2=(f,a,w)=>{for(const[c,l,k]of[[DNGD,w*.6+3.4,.62],[DNG,w*.6,1]]){g.globalAlpha=a*k;g.strokeStyle=c;g.lineWidth=l;g.beginPath();f();g.stroke()}};
const hazArc=(x,y,r,a=1,w=4,k=1)=>{g.save();haz2(()=>g.ellipse(x,y,Math.max(0,r),Math.max(0,r*k),0,0,TAU),a,w);g.restore()};
const hazLine=(x0,y0,x1,y1,a=1,w=4)=>{g.save();g.lineCap='round';haz2(()=>{g.moveTo(x0,y0);g.lineTo(x1,y1)},a,w);g.restore()};
/* 땅을 따라가는 띠. 화면에 보이는 만큼만 그려요. p=0~1 */
const band=(x0,x1,p,h=16)=>{const a=clamp(Math.max(Math.min(x0,x1),cam.x-vw/2-60),0,W),b=clamp(Math.min(Math.max(x0,x1),cam.x+vw/2+60),0,W);if(b-a<4)return;
  const line=(dy,a,b)=>{g.moveTo(a,ground(a)+dy);for(let x=a+16;x<b;x+=16)g.lineTo(x,ground(x)+dy);g.lineTo(b,ground(b)+dy)},one=(dy,w,c,k,q=b)=>{g.globalAlpha=k;g.strokeStyle=c;g.lineWidth=w;g.beginPath();line(dy,a,q);g.stroke()},H=6+h*.62;
  g.save();g.lineCap='butt';g.lineJoin='round';one(2-H*.5,H,DNGD,.16+.16*p);for(const[k,l]of[[1,.07],[.72,.1],[.48,.13],[.26,.17]])one(2-H*k*.5,H*k,DNG,l*(.7+1.1*p));
  haz2(()=>line(2,a,b),.8+.2*p,3.8);
  g.globalAlpha=.4+.5*p;g.strokeStyle=DNGL;g.lineWidth=1.1;g.beginPath();for(let x=Math.ceil(a/26)*26;x<b-3;x+=26){const y=ground(x),l=x/26%4?3.5:9;if(x>a+3){g.moveTo(x,y);g.lineTo(x,y-l)}}g.stroke();
  g.fillStyle=DNGL;g.beginPath();for(const x of[a,b]){const y=ground(x)+2;g.moveTo(x-1.8,y);g.lineTo(x+1.8,y);g.lineTo(x,y-H-8)}g.fill();
  one(2,1.8,DNGL,.95,a+(b-a)*p);g.restore()};
/* 둥근 예고: 안은 비치고 가장자리에서 빛이 번져요. 얇은 고리가 바깥에 닿으면 터져요 */
const tellDisc=tile(200,200,q=>{const d=q.createRadialGradient(100,100,0,100,100,100);[[0,'0e'],[.62,'1c'],[.84,'42'],[.96,'8c'],[1,'a6']].forEach(([k,c])=>d.addColorStop(k,DNG+c));oval(q,100,100,100,100,d)});
const circ=(x,y,r,p)=>{g.save();g.globalAlpha=.55+.45*p;g.drawImage(tellDisc,x-r,y-r,r*2,r*2);hazArc(x,y,r,.8+.2*p,3.6);const v=calm?.4:now()*.35,R=r-Math.min(9,r*.1);
  g.globalAlpha=.5+.4*p;g.strokeStyle=DNGL;g.lineWidth=1.1;g.beginPath();for(let i=0;i<4;i++){const u=v+i*TAU/4;g.moveTo(x+Math.cos(u+.22)*R,y+Math.sin(u+.22)*R);g.arc(x,y,R,u+.22,u+TAU/4-.22)}g.stroke();
  g.fillStyle=DNGL;g.beginPath();for(let i=0;i<4;i++){const u=v+i*TAU/4,c=Math.cos(u),d=Math.sin(u),l=Math.min(22,r*.2);g.moveTo(x+c*(r-2)-d*2.4,y+d*(r-2)+c*2.4);g.lineTo(x+c*(r-l),y+d*(r-l));g.lineTo(x+c*(r-2)+d*2.4,y+d*(r-2)-c*2.4)}g.fill();
  g.globalAlpha=.9;g.lineWidth=1.7;g.beginPath();g.arc(x,y,r*p,0,TAU);g.stroke();g.restore()};
/* 떨어질 자리: 땅에 누운 얇은 고리와 내려오는 바늘 */
const spot=(x,y,p)=>{g.save();g.translate(x,y);shine(g,DNG,0,0,34,.25+.35*p);haz2(()=>g.ellipse(0,0,36,9,0,0,TAU),.8+.2*p,3.4);g.globalAlpha=.55+.4*p;g.fillStyle=DNGL;const d=26*(1-p);g.beginPath();g.moveTo(-1.8,-46-d);g.lineTo(1.8,-46-d);g.lineTo(0,-6-d);for(const s of[-1,1]){g.moveTo(s*48,0);g.lineTo(s*31,-1.8);g.lineTo(s*31,1.8)}g.fill();g.globalAlpha=.9;g.lineWidth=1.6;g.strokeStyle=DNGL;g.beginPath();g.ellipse(0,0,36-30*p,9-7*p,0,0,TAU);g.stroke();g.restore()};
/* 위에서 내려오는 것: 양옆에서 빛이 번지는 기둥과 흘러내리는 가는 줄 */
const colArt=tile(128,8,q=>{const d=q.createLinearGradient(0,0,128,0);[[0,'c8'],[.1,'5c'],[.34,'1e'],[.5,'10'],[.66,'1e'],[.9,'5c'],[1,'c8']].forEach(([k,c])=>d.addColorStop(k,DNG+c));q.fillStyle=d;q.fillRect(0,0,128,8)});
const beamV=(x,w,p,c=DNG)=>{const y=ground(x);g.save();if(c!==DNG){g.globalAlpha=.12+.24*p;g.fillStyle=c;g.fillRect(x-w,y-900,w*2,900)}else{g.globalAlpha=.35+.55*p;g.drawImage(colArt,x-w,y-900,w*2,900);for(const s of[-1,1])hazLine(x+s*w,y-900,x+s*w,y,.7+.3*p,2.6);
    g.globalAlpha=.3+.45*p;g.fillStyle=DNGL;g.beginPath();for(let i=0;i<6;i++){const X=x+(i*.618%1-.5)*w*1.3,Y=y-40-((i*.37+1-p*.8)%1)*420;g.moveTo(X-1.1,Y-64);g.lineTo(X+1.1,Y-64);g.lineTo(X,Y)}g.fill()}
  g.restore();spot(x,y,p)};
/* 날아오는 것: 어두운 그늘 위에 가는 고리와 초승달 날 두 개. 몸은 그 위에 그려서 보스마다 달라도 돼요 */
const foeRing=fxArt(120,120,60,60,q=>{const d=q.createRadialGradient(0,0,14,0,0,44);d.addColorStop(0,DNGD+'c8');d.addColorStop(.55,DNGD+'96');d.addColorStop(1,DNGD+'00');oval(q,0,0,44,44,d);q.globalCompositeOperation='lighter';shine(q,DNG,0,0,50,.6);q.globalCompositeOperation='source-over';q.lineCap='butt';
  // 꼬리에서 머리로 갈수록 굵고 밝아지는 날
  for(const[c,w,o]of[[DNGD,3.2,1],[DNG,0,1]])for(const e of[0,Math.PI])for(let i=0;i<26;i++){const u=i/25,v=e+u*2.15;q.globalAlpha=(c===DNGD?.6:1)*Math.min(1,u*1.5+.05);q.strokeStyle=c;q.lineWidth=.8+3.2*u*u+w;q.beginPath();q.arc(0,0,33+3*u,v,v+.1);q.stroke()}
  q.globalAlpha=1;for(const s of[1,-1]){q.save();q.rotate(2.2+(s<0?Math.PI:0));ink(q,'M33 -2L36.5 11 39.5 -2Z',DNGL);q.restore()}});
const foeCollar=(s,t)=>{const k=Math.max(12,s.r)/20*.86;g.save();g.rotate(calm?0:t*2.6);g.scale(k,k);put2(foeRing);g.restore()};
const spike=(x,h,c1=DNG,c2='#1d2c30')=>{const y=ground(x);for(const[d,k]of[[-13,.62],[11,.74],[0,1]]){ink(g,`M${x+d-9} ${y+6}Q${x+d-4} ${y-h*k*.6} ${x+d+4} ${y-h*k}Q${x+d+7} ${y-h*k*.5} ${x+d+10} ${y+6}Z`,c2,c1,2)}};
const TELL={
  hop:(q,a,p)=>{const x=clamp(q.x+clamp((a.tx-q.x)/.5,-250,250)*940/1700,60,W-60);const f=Math.sign(x-q.x||1);band(q.x-f*(q.w+10),x+f*(q.w+10),p,10);spot(x,ground(x),p)},dash:(q,a,p)=>band(q.x-q.f*20,q.x+q.f*400,p),puff:(q,a,p)=>circ(q.x,q.y-26,128*q.s,p),dive:(q,a,p)=>spot(a.tx,a.ty,p),
  orb:(q,a,p)=>{shine(g,'#ff7046',q.x+q.f*16,q.y-24,12+26*p,.9)},lob:(q,a,p)=>{for(const i of[-1,0,1])spot(a.tx+i*95,ground(a.tx+i*95),p)},bite:(q,a,p)=>band(q.x-q.f*(q.w+10),q.x+q.f*BITE.len,p,12),cleave:(q,a,p)=>band(q.x-q.f*20,q.x+q.f*128*q.s,p,22),
  boom:(q,a,p)=>circ(q.x,q.y-20,135,p),slam:(q,a,p)=>band(q.x-245,q.x+245,p,24),acorn:(q,a,p)=>{for(let i=-2;i<=2;i++)spot(a.tx+i*118,ground(a.tx+i*118),p)},roots:(q,a,p)=>{for(const s of[-1,1])band(q.x+s*28,q.x+s*850,p,9)},spikes:(q,a,p)=>{for(const s of[-1,1])band(q.x+s*14,q.x+s*980,p,9)},
  dust:(q,a,p)=>shine(g,DNG,q.x,q.y-50,30+50*p,.9),swoop:(q,a,p)=>{const x=clamp(a.tx-q.f*520,110,W-110);band(x-q.f*50,x+q.f*1010,p,46)},pillar:(q,a,p)=>{for(let i=0;i<5;i++)beamV(pillarX(q,a,i),36,p)},charge:(q,a,p)=>band(q.x-q.f*60,q.x+q.f*840,p,40),
  call:(q,a,p)=>circ(q.x,q.y-q.h*.5,150*p+20,p),nova:(q,a,p)=>{band(0,W,p,64*p+8);shine(g,'#b04bff',q.x,q.y-120,120+120*p,.8)},rain:(q,a,p)=>shine(g,'#ff7046',q.x,q.y-q.h,50+60*p,.9),
  roll:(q,a,p)=>band(q.x-q.f*80,q.x+q.f*620,p,34),leap:(q,a,p)=>band(a.tx-215*p,a.tx+215*p,p,22),bounce:(q,a,p)=>{const x=bounceTo(q,a,0);band(x-150,x+150,p,22)},
  burst:(q,a,p)=>{for(let i=-4;i<=4;i++){const x=clamp(q.x+i*132+a.n%2*66,60,W-60);spot(x,ground(x),p)}},clouds:(q,a,p)=>{for(let i=0;i<4;i++)circ(cloudX(a,i),ground(cloudX(a,i))-34,88,p)},
  ringshot:(q,a,p)=>shine(g,DNG,q.x,q.y-q.h*.55,50+70*p,.95),sweep:(q,a,p)=>shine(g,DNG,q.x,q.y-q.h*.6,50+60*p,.95),
  eclipse:(q,a,p)=>{band(0,W,p,64*p+8);for(const i of[0,1]){const x=moonX(a,i),y=ground(x);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.3*p;const w=g.createLinearGradient(0,y-620,0,y);w.addColorStop(0,'#fff2c400');w.addColorStop(1,'#fff2c4');g.fillStyle=w;g.beginPath();g.moveTo(x-54,y-620);g.lineTo(x+54,y-620);g.lineTo(x+118,y);g.lineTo(x-118,y);g.fill();g.restore();g.save();g.lineWidth=5;g.strokeStyle='#7dffcf';g.beginPath();g.ellipse(x,y,118,15,0,0,TAU);g.stroke();g.restore()}}};
function drawMobs(n,vis,lights){
  if(R.k==='twin')drawTwin(n,lights);drawRooms(n,lights);drawWays(n,vis,lights);
  if(R.k==='trade'){const x=W/2,y=ground(x),t=calm?0:n;oval(g,x,y+2,90,9,'#042d3880');g.save();g.translate(x,y+3+Math.sin(t*2)*1.2);g.scale(1.25,1.25);put2(traderArt);const wink=t%4<.14;for(const s of[-1,1]){shine(g,'#ffe2a0',-22+s*7,-50,11,.6);oval(g,-22+s*7,-50,3.2,wink?.6:3.800,'#fff8dd')}g.restore();lights.push([x+40,y-90,300,'#ffc270',.95])}
  if(R.k==='glow'&&!R.clear&&!R.turn)R.flies.forEach((q,i)=>{if(R.fire>>i&1||!vis(q[0],80))return;const t=calm?0:n,x=q[0]+Math.sin(t*1.3+i)*7,y=flyLow(q)+Math.sin(t*2.1+i*2)*6;shine(g,'#ffe98a',x,y,46+7*Math.sin(t*4+i),.95);g.save();g.translate(x,y);g.scale(1.4,1.4);const w=.5+.5*Math.abs(Math.sin(t*16+i));for(const s of[-1,1])oval(g,s*8*w,-6,8*w,5,'#eafff4cc',s*.5);oval(g,0,0,6.5,8,'#3b4a2c');oval(g,0,4,6,6,'#fff6c0');g.restore();glint(g,x,y,9+3*Math.sin(t*5+i));lights.push([x,y,150,'#ffe98a',.95])});
  for(const q of mobs)if(q.dead&&q.gone&&vis(q.x,MOBS[q.k].boss?500:200))(MOBS[q.k].boss?bossFall:drawFall)(q,n);
  drawFoeActs(n,vis,lights);
  for(const q of mobs){if(q.dead||q.hid||!vis(q.x,MOBS[q.k].boss?460:120))continue;const a=q.act,p=a?n-a.t0:0;
    if(a?.k==='roots'||a?.k==='spikes'){const T=ACT[a.k].w,sp=a.k==='roots'?430:620,o=a.k==='roots'?60:50,L=a.k==='roots'&&mobHp(q)<q.max*.3?[T,1.5]:[T],col=a.k==='spikes'?[DNG,'#2a1b33']:[];for(const t0 of L){const r=(p-t0)*sp;if(r>0)for(let d=0;d<Math.min(r,a.k==='roots'?760:900);d+=46){const h=clamp(1-(r-d)/210,0,1);if(h>0)for(const s of[-1,1])if(q.x+s*(d+o)>20&&q.x+s*(d+o)<W-20)spike(q.x+s*(d+o),96*Math.sin(h*Math.PI*.9+.2),...col)}}}
    if(a?.k==='rain')for(let i=0;i<13;i++){const k=(p-.7-i*.14+.55)/1.300;if(k>0&&k<1)spot(rainX(a,i),ground(rainX(a,i)),k)}
    if(a?.k==='sweep')for(let i=0;i<11;i++){const k=(p-i*.16)/.95;if(k>0&&k<1&&sweepX(a,i)>20&&sweepX(a,i)<W-20)beamV(sweepX(a,i),34,k)}
    if(a?.k==='eclipse'&&p<2.5)for(const i of[0,1])lights.push([moonX(a,i),ground(moonX(a,i))-60,230,'#fff2c4',1]);
    if(!MOBS[q.k].boss||!bossEnter(q,n))drawMob(q,n);if(!swarm()||a)lights.push([q.x,q.y-q.h*.5,MOBS[q.k].boss?270:q.k==='wisp'?140:92,a?'#ff9477':q.el?'#ffd569':COOL[likeOf(zoneOf(R.d))],a?.85:.5])}
}
/* 예고는 어둠과 사람보다 위에 그려요. 붐벼도 안 가려져요 */
function drawTells(n){drawOmens(n,1);
  g.lineCap='round';drawBlows(n);drawTies(n);drawDuetCue(n);for(const s of fx)if(s.k==='dawn'&&s.d===2.2&&n>=s.t0&&n-s.t0<s.d)drawDuet(s,(n-s.t0)/s.d,n); // 큰 그림은 예고보다 아래
  for(const q of mobs)if(!q.dead&&q.act&&n-q.act.t0<ACT[q.act.k].w)TELL[q.act.k]?.(q,q.act,clamp((n-q.act.t0)/ACT[q.act.k].w,0,1));
  drawLast(n);drawB2(n);
}
function labelMobs(n,vis,F){
  for(const q of mobs){if(q.dead||q.hid||!vis(q.x,150))continue;const m=MOBS[q.k],Y0=q.y-q.h-(m.boss?(q.stun>n?{oldroot:96,stag:84,king:78,turtle:78,queen:26,owl:14,angler:104,knight:146,spider:96,bear:90}[q.k]:{oldroot:92,stag:150,king:124,turtle:92,owl:70,angler:130,knight:152,spider:130,bear:104,moth:110}[q.k]||60):(q.k==='guardian'?46:20)),y=q.el&&CROWN_AT[q.k]?Math.min(Y0,q.y+(CROWN_AT[q.k][1]-24)*q.s-12):Y0,hp=mobHp(q),L=[];
    if(!m.boss&&q.k!=='bell'&&!(q.fling&&!q.el)&&(hp<q.max||q.el||q.act))bar(q.x,y,q.el?92:50,hp/q.max,0,q.el?'#d8bd84':'#c8584a');
    if(q.el&&inView(q.x)){g.font=F(14);g.lineWidth=3;g.strokeStyle='#04060acc';const s=`${q.chief?'중간 보스 ':''}${traitOf(q).n} ${m.n}`;const X=inX(q.x,g.measureText(s).width/2);g.strokeText(s,X,y-8);g.fillStyle='#ffe2a0';g.fillText(s,X,y-8)}
    if(q.act&&!ACT[q.act.k].quiet&&n-q.act.t0<ACT[q.act.k].w&&!m.boss){const u=clamp((n-q.act.t0)/.14,0,1),z=26*(1.5-.5*u);g.font=`900 ${fz(z)}px sans-serif`;g.lineWidth=6;g.strokeStyle='#2a0d08';const Y=y-(q.el?fz(14)+16:10);g.strokeText('!',q.x,Y);g.fillStyle='#ffcf5a';g.fillText('!',q.x,Y)}
    if(q.stun>n){if(!nums.some(z=>z.grit===q&&n-z.t0<.95))L.push([m.boss?'무력화':'기절','#ffe2a0'])}else if(q.root>n)L.push(['속박','#b9f29a']);else if(q.taunt?.[1]>n&&q.taunt[0]===uid)L.push(['도발','#ffc46b']); // 가장 센 것 하나만
    if(L.length&&(!q.fling||q.el)){g.font=F(12.5);tags(L,q.x,y-(q.el?fz(14)+14:6),12.5)}}
  if(!camp()&&R.clear||camp())for(const q of R.gates){if(!inView(q.x))continue;const y=Math.max(underTop(),ground(q.x)-(q.k==='day'?208:camp()?226:q.k==='boss'?216:q.k==='elite'?208:q.k==='horde'?222:196)),r=ROOMS[q.k],here=me.gate>=0&&R.gates[me.gate]===q;g.lineWidth=3.5;g.strokeStyle='#04060acc';g.font=`700 ${fz(20)}px "Gowun Batang",serif`;const s=q.k==='day'?`오늘의 숲 ${dayText(today())}`:camp()?'숲으로 출발':r.n;const tag=(s,y)=>{const x=inX(q.x,g.measureText(s).width/2+4,partyW());g.strokeText(s,x,y);g.fillText(s,x,y)};g.fillStyle=here?'#f3cf86':'#efe6d0';tag(s,y);
    if(!camp()&&(!slimNow()||!R.gates.some(o=>Math.abs(o.x-me.x)<Math.abs(q.x-me.x)))){g.font=F(13);g.fillStyle='#c9c5b6';tag(r.d,y+fz(13)+7)}if(q.k==='day'){g.font=F(13);const l=dayLine();g.fillStyle='#c9c5b6';tag(l,y+fz(13)+7)}if(here&&R.hold>0)bar(q.x,y-fz(20)-12,90,R.hold/R.want,0,'#ffd569')}
}
/* 갈림길의 문. 그림은 art-rooms.js의 doorArt */
const GLYPH={chief:'M-17 12L-19 -10L-8 0L0 -16L8 0L19 -10L17 12ZM-14 18H14',hunt:'M-14 14L12 -14M14 14L-12 -14M-18 8l8 8M18 8l-8 8',wave:'M-18 -8q9 -10 18 0t18 0M-18 4q9 -10 18 0t18 0M-18 16q9 -10 18 0t18 0',guard:'M0 -18L15 -12V2Q13 14 0 19Q-13 14 -15 2V-12Z',twin:'M-13 -14h8v16h-8ZM5 -14h8v16h-8ZM-9 2v12M9 2v12M-16 16h14M2 16h14',glow:'M0 -5A6 7 0 1 0 0 9A6 7 0 1 0 0 -5M0 -18v6M-15 -12l5 5M15 -12l-5 5M-18 3h6M18 3h-6M-12 16l4 -4M12 16l-4 -4',elite:'M-17 12L-20 -10-9 0 0 -16 9 0 20 -10 17 12Z',trade:'M-13 -4H13L17 17H-17ZM-7 -4Q-7 -18 0 -18Q7 -18 7 -4M-5 6h10',spring:'M0 -18C9 -6 13 0 13 7A13 12 0 0 1 -13 7C-13 0 -9 -6 0 -18M-6 8q2 6 8 6',rest:'M0 17Q-22 2 -14 -10Q-6 -17 0 -7Q6 -17 14 -10Q22 2 0 17Z',boss:'M-14 -2Q-16 -18 0 -18Q16 -18 14 -2L9 5V13H-9V5ZM-6 -4v3M6 -4v3M-3 13v-5M3 13v-5'};
const GHUE={hunt:'#97fadf',chief:'#ff9a5c',wave:'#7fdcff',guard:'#ffe2a0',twin:'#ffb878',elite:'#ffd569',glow:'#ffe98a',rest:'#ffb7c5',spring:'#a9b8ff',trade:'#ffc46b',boss:'#ff7a5c'};
function drawGates(n,vis,lights){
  if(camp())drawCamp(n,vis,lights);
  for(const q of R.gates){if(!vis(q.x,140))continue;const y=ground(q.x),open=camp()||R.clear,c=GHUE[q.k];if(camp()&&q.k!=='day'){shine(g,'#ffd98a',q.x,y-60,90+12*Math.sin(n*2),.5);continue}
    const here=me.gate>=0&&R.gates[me.gate]===q,l=q.k==='day'?drawDayDoor(q,n,here):drawDoor(q,n,open,here);if(open)lights.push(l)}}
function drawFoeShot(s,t,a){
  if(SHOT2[s.k])SHOT2[s.k](s,t);else if(s.k==='orb'){shine(g,DNG,0,0,22,.8);g.rotate(t*6);ink(g,'M0 -15Q3 -3 15 0Q3 3 0 15Q-3 3 -15 0Q-3 -3 0 -15Z','#ffb0a4');oval(g,0,0,7,7,'#fff4ee')}
  else if(s.k==='pod'){shine(g,'#ff7046',0,0,26,.8);g.rotate(t*8);ink(g,'M0 -13Q14 -4 9 9Q0 16 -9 9Q-14 -4 0 -13Z','#7a4a3a','#ffc49a',2);ink(g,'M-8 -7Q0 -14 8 -7Q0 -3 -8 -7Z','#c98a5a')}
  else{g.rotate(a+Math.PI/2);ink(g,'M0 14Q-15 6 -9 -10Q-3 -4 0 -30Q5 -6 10 -10Q15 6 0 14Z','#ff4a30','#ffd9c0',1.5);ink(g,'M0 9Q-7 4 -3 -5L0 -14Q7 -2 5 4Q3 8 0 9Z','#fff2cf')}}
/* 달빛 기둥: 가장자리가 부드러운 빛 */
const beamArt=tile(128,256,q=>{const m=q.createLinearGradient(0,0,128,0);[[0,'#b58cff00'],[.24,'#b58cff66'],[.38,'#dcc6ffcc'],[.5,'#ffffff'],[.62,'#dcc6ffcc'],[.76,'#b58cff66'],[1,'#b58cff00']].forEach(a=>m.addColorStop(...a));q.fillStyle=m;q.fillRect(0,0,128,256);for(let i=0;i<7;i++){q.globalAlpha=.4;q.fillStyle='#fff';q.fillRect(40+i*8,0,1.2,256)}});
const MOBFX={mend:drawMend,
  fog(s,p,o,a,t){g.globalCompositeOperation='source-over';const k=Math.min(1,p*8,(1-p)*6);g.globalAlpha=.2*k;oval(g,s.x,s.y,s.r,s.r,'#8a2f9c');for(let i=0;i<(touch?9:13);i++){const v=i*2.4+(calm?0:t*(.3+i%3*.14)),r=s.r*.66*Math.sqrt((i+.5)/11);puff(i%3?'#e58af0':'#a54fd8',s.x+Math.cos(v)*r,s.y+Math.sin(v)*r*.8,40+6*Math.sin(t*1.6+i),.72*k)}if(!calm)for(let i=0;i<5;i++){const u=(t*.45+i/5)%1;glint(g,s.x+Math.sin(i*2.2+t)*s.r*.6,s.y+40-u*96,9*Math.sin(u*Math.PI)*k)}g.globalAlpha=.9*k;hazArc(s.x,s.y,s.r,.9*k,3.6)},
  gloom(s,p,o,a){g.globalCompositeOperation='source-over';g.globalAlpha=a*.85;g.fillStyle='#12041f';g.fillRect(0,-1400,W,2400)},
  spore(s,p,o,a){g.globalCompositeOperation='source-over';const C=s.c?['#ff7a35','#ffd08a','#6a4a4a']:['#d070e8','#ffb8e8','#9a55d0'],b=Math.min(1,p*7);if(p<.35){g.globalAlpha=(1-p/.35)*.8;oval(g,s.x,s.y,s.r*b,s.r*b*.9,C[1])}for(let i=0;i<(touch?12:17);i++){const v=i*2.4,r=s.r*Math.sqrt((i+1)/17)*o;puff(C[i%3],s.x+Math.cos(v)*r,s.y+Math.sin(v)*r*.8-o*o*16,34*(.55+o*.6),Math.min(1,a*1.5)*.85)}g.globalAlpha=a;g.strokeStyle=C[1];g.lineWidth=5*a+1;g.beginPath();g.ellipse(s.x,s.y,s.r*o,s.r*o*.9,0,0,TAU);g.stroke();if(s.c&&!calm)for(let i=0;i<9;i++){const v=i*.7+.3;g.save();g.translate(s.x+Math.cos(v)*s.r*o,s.y+Math.sin(v)*s.r*o*.9);g.rotate(v);g.drawImage(streak('#ffb35a'),-34*a,-4,40*a,8);g.restore()}},
  pillar(s,p,o,a){const y=ground(s.x),w=44*(p<.12?p/.12:1-(p-.12)*.62),k=Math.min(1,a*a*1.9);g.globalCompositeOperation='lighter';g.globalAlpha=k;g.drawImage(beamArt,s.x-w*1.9,y-900,w*3.8,905);shine(g,'#e2ccff',s.x,y-6,130,k);g.globalCompositeOperation='source-over';g.globalAlpha=k;g.strokeStyle='#fff';g.lineWidth=4*a+1;g.beginPath();g.ellipse(s.x,y,30+66*o,5+9*o,0,0,TAU);g.stroke();if(!calm)for(let i=0;i<6;i++)glint(g,s.x+Math.sin(i*2.6)*(16+30*o),y-20-((i*.618+p*.9)%1)*230,11*a+3)},
  nova(s,p,o,a){g.globalAlpha=a*.85;for(const k of[-1,1]){const x=s.x+k*o*1400;ink(g,`M${x-k*260} ${ground(clamp(x-k*260,0,W))+8}Q${x-k*40} ${ground(clamp(x,0,W))-120} ${x} ${ground(clamp(x,0,W))-84}Q${x+k*18} ${ground(clamp(x,0,W))-20} ${x} ${ground(clamp(x,0,W))+8}Z`,'#4b1d78',DNG,2.6)}g.globalAlpha=a*.5;band(0,W,1,60)},
  bind(s){const q=s.q;if(q.dead)return;g.globalAlpha=1;for(const k of[0,1,2]){g.strokeStyle=k%2?'#4aa863':'#b9f29a';g.lineWidth=4;g.beginPath();g.ellipse(q.x,q.y-10-k*q.h*.28,q.w+8,8,k*.24-.2,0,TAU);g.stroke()}},
  bolt(s,p,o,a){g.globalCompositeOperation='lighter';for(const[w,c]of[[7,'#7fdcff'],[2.5,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w*a;g.beginPath();g.moveTo(s.x,s.y);for(let i=1;i<6;i++){const u=i/6;g.lineTo(lerp(s.x,s.X,u)+Math.sin(i*7.300+s.t0*90)*16,lerp(s.y,s.Y,u)+Math.cos(i*5.100+s.t0*70)*16)}g.lineTo(s.X,s.Y);g.stroke()}}};

/* 지역마다 다른 풍경: 2지역은 커다란 빛버섯, 3지역은 타 버린 나무. 땅 뒤에 서 있어요 */
const PROPS={1:[art2(150,220,75,208,q=>{const st=grad(q,-196,6,'#a9c0ae','#5f8078','#27484c');ink(q,'M-44 8L-36 -14H36L44 8Q0 16 -44 8Z',st,'#143036',2.5);ink(q,'M-15 -14L-11 -92H11L15 -14Z',st,'#143036',2.5);ink(q,'M-34 -92H34L26 -106H-26Z',st,'#143036',2.2);ink(q,'M-24 -106V-146H24V-106Z','#0f2b30','#143036',2.2);ink(q,'M-14 -110V-134Q0 -146 14 -134V-110Z','#c9ffe0');ink(q,'M-52 -142Q-26 -156 -12 -178H12Q26 -156 52 -142Q0 -132 -52 -142Z',st,'#143036',2.5);oval(q,0,-184,8,9,'#8aa898');moss(q,-10,-150,56,rngOf(12));moss(q,14,-92,34,rngOf(14));moss(q,-20,-8,40,rngOf(15))}),
    art2(170,130,85,118,q=>{for(let i=-3;i<=3;i++){const a=i*.42,X=Math.sin(a)*70,Y=-Math.cos(a)*78+14;ink(q,`M0 4Q${X*.35} ${Y*.9} ${X} ${Y}`,null,'#1f6b58',4);for(let j=2;j<9;j++){const u=j/9,x=X*u*u*.4+X*u*.6,y=4+(Y-4)*(1-(1-u)*(1-u));for(const s of[-1,1])ink(q,`M${x} ${y}q${s*(15-j)} ${-3} ${s*(17-j)} ${7-j*.4}q${-s*8} ${1} ${-s*(17-j)} ${-3}Z`,i%2?'#3f9a78':'#5cc394')}}})],
  2:[art2(170,250,85,240,q=>{ink(q,'M-13 8C-4 -60 -26 -110 -8 -168H12C2 -110 26 -60 17 8Z',grad(q,-168,8,'#d9c2ff','#5b449c'),'#33235f',2);ink(q,'M-76 -160C-70 -216 -30 -234 2 -234C40 -234 74 -212 80 -160Q2 -140 -76 -160Z',grad(q,-234,-150,'#9ff0ff','#5a7be0','#3b3f9c'),'#241c57',2.5);for(const[x,y,r]of[[-40,-190,9],[-6,-212,7],[32,-192,11],[58,-172,5],[-60,-170,5]])oval(q,x,y,r*1.2,r,'#e4fdffcc');for(let i=-5;i<=5;i++)ink(q,`M${i*13} -156L${i*3+2} -146`,null,'#c9d6ff77',1.500)}),
    art2(120,150,60,142,q=>{for(const[x,h,w]of[[-26,62,20],[20,96,28],[44,46,15]]){ink(q,`M${x-5} 8L${x-3} ${-h}H${x+4}L${x+6} 8Z`,'#a98fe0');ink(q,`M${x-w} ${-h+5}Q${x-w} ${-h-w*1.300} ${x} ${-h-w*1.300}Q${x+w} ${-h-w*1.300} ${x+w} ${-h+5}Q${x} ${-h+12} ${x-w} ${-h+5}Z`,grad(q,-h-w*1.3,-h+8,'#b6f4ff','#4a6fd0'),'#241c57',2)}})],
  3:[art2(210,330,100,320,q=>{const b=grad(q,-310,0,'#2a1518','#120a10');ink(q,'M-30 10C-14 -40 -24 -120 -16 -190L-60 -262 -54 -268 -12 -218 -6 -306 4 -306 8 -212 52 -276 60 -270 20 -186C16 -120 24 -50 36 10Z',b,'#0a0508',2.500);ink(q,'M-6 -40L4 -84 -4 -120 6 -160M8 -20L14 -60',null,'#ff7a35',3);ink(q,'M-6 -40L4 -84 -4 -120 6 -160',null,'#ffd08a',1);ink(q,'M20 -186L84 -214 86 -208 26 -164M-18 -150L-70 -166 -70 -160 -18 -134',b)}),
    art2(120,90,60,80,q=>{ink(q,'M-38 8C-30 -20 -34 -40 -30 -58L-14 -48 -4 -66 8 -50 24 -60C24 -36 30 -16 42 8Z',grad(q,-66,6,'#3a2024','#150b11'),'#0a0508',2);ink(q,'M-20 -46L-12 -28 -18 -8M8 -44L4 -24 12 -4',null,'#ff7a35',2.5)})]};
const PROPGLOW={}; // 새 지역 풍경의 빛 (art-lands.js)
let scene=[],sceneFor=null;
function drawScenery(n,vis){
  const L=PROPS[land.zone];if(!L)return;drawMood();drawOmens(n);if(R.k==='boss')drawArena(n,vis);if(sceneFor!==land){sceneFor=land;const r=rngOf(land.seed+5);scene=[];for(let x=120;x<W-60;x+=190+r()*330)if(R.k!=='boss'||Math.abs(x-W/2)>620)scene.push({x,a:L[r()<.6?0:1],s:.75+r()*.7,f:r()<.5?-1:1})}
  for(const q of scene){if(!vis(q.x,170))continue;g.save();g.translate(q.x,ground(q.x)+4);g.scale(q.s*q.f,q.s);g.globalAlpha=.92;put2(q.a);if(PROPGLOW[land.zone])PROPGLOW[land.zone](q,n,q.a===L[0]);else if(land.zone===1)shine(g,q.a===L[0]?'#a9ffd8':'#3fd6a0',0,-q.a.ay*.58,q.a===L[0]?64:80,q.a===L[0]?.6+.12*Math.sin(n*1.7+q.x):.2);else if(land.zone===2)shine(g,'#7fb4ff',0,-q.a.ay*.78,110,.3+.1*Math.sin(n+q.x));else shine(g,'#ff6a2a',0,-q.a.ay*.3,70,.25+.12*Math.sin(n*2+q.x));g.restore()}}

/* 쓰러진 아군을 일으키는 고리, 화면 밖을 가리키는 화살표 */
function drawGuides(n,L,F){if(quizLow()&&quizSeen())return; // 휴대폰에서 퀴즈 상자와 겹치지 않게
 
  for(const e of fighters())if(e.down){const near=fighters().some(o=>o!==e&&!o.down&&Math.hypot(o.x-e.x,o.y-e.y)<110),p=e===me||e===bot?1-clamp(e.down/(camp()?RULE.getUp:12),0,1):0;g.save();g.translate(e.x,e.y-14);g.globalAlpha=near?.95:.6;g.strokeStyle='#04222b';g.lineWidth=7;g.beginPath();g.arc(0,0,30,0,TAU);g.stroke();g.strokeStyle=near?'#ffe2a0':'#8fb5ad';g.lineWidth=4;g.beginPath();if(p)g.arc(0,0,30,-1.57,-1.57+p*TAU);else g.arc(0,0,30,n*3,n*3+(near?4:2));g.stroke();g.restore();
    if(e!==me&&!me.down){const s=near?'부활 중':'곁에 서서 부활';g.font=F(14);g.lineWidth=4;g.strokeStyle='#04060acc';const y=e.y-76-fz(15);g.strokeText(s,e.x,y);g.fillStyle='#ffe2a0';g.fillText(s,e.x,y)}}
  if(camp()||introBoss())return;const seen=x=>x>L-10&&x<L+vw+10,A=alive();let T=null,c='#ff9477';
  const hurtPal=allies().find(e=>e.down&&!seen(e.x));if(hurtPal){T=hurtPal;c='#ffe2a0'}
  else if(choiceOpen()&&!pick2.met){if(!seen(evX())){T={x:evX()};c='#ffd98a'}}
  else if(R.clear){if(R.gates.length&&!R.gates.some(q=>seen(q.x))){T=R.gates[0];c='#97fadf'}}
  else if(R.k==='nook'){const z=nookMark(seen);if(z){T=z;c='#8fd8ff'}}
  else if(R.turn&&!R.clear){const z=turnMark(seen);if(z){T=z;c=turnInfo().c}}
  else if(R.k==='twin'&&!R.clear){const L2=twinX().map((x,i)=>({x,i})).filter(q=>R.lit[q.i]<1),L3=L2.filter(q=>!fighters().some(e=>e!==me&&atLamp(e,q.x)));const z=(L3.length?L3:L2)[0];if(z&&!seen(z.x)){T=z;c='#ffc270'}}
  else if((R.k==='walk'||R.k==='nest')&&!R.clear){const z=wayMark(seen);if(z){T=z;c=GHUE[R.k]}}
  else if(R.k==='glow'){const L2=R.flies.map((q,i)=>({x:q[0],i})).filter(q=>!(R.fire>>q.i&1));if(L2.length&&!L2.some(q=>seen(q.x))){T=L2.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a);c='#ffe98a'}}
  else if(A.length&&!A.some(q=>seen(q.x)))T=A.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a);
  if(!T)return;const s=T.x>me.x?1:-1,[x,y]=guideAt(s,L);g.save();g.translate(x+Math.sin(n*5)*5*s,y);g.scale(s,1);ink(g,'M-14 -18L14 0L-14 18L-6 0Z',c,'#04222b',3);g.restore();g.font=F(13);g.lineWidth=4;g.strokeStyle='#04060acc';const d=Math.round(Math.abs(T.x-me.x)/50)+'m';g.strokeText(d,x,y+36);g.fillStyle='#f1fbf5';g.fillText(d,x,y+36)}
/* 되찾은 큰 등불이 떠오르는 빛. 길이와 폭이 다른 빛줄기가 천천히 돌아요. 싸우는 중(합동 궁극기)에는 옅어요 */
MOBFX.dawn=(s,p,o,a,t)=>{const y=s.y-60-o*130,K=Math.min(1,a*2)*(s.d>3?1:.55);halo(SUNC,s.x,y,360*o,.6*K);const N=s.d>3?9:5;for(let i=0;i<N;i++){const h=(i*.618)%1,A=i/N*TAU+h*.35+(calm?0:t*(i%2?.05:.09)),L=(420+430*h)*o;fxDraw('shaft',i%3?SUNC:'#ffe2a0',0,s.x+Math.cos(A)*L*.5,y+Math.sin(A)*L*.5,70+70*((i*.37)%1),L,(.2+.16*h)*K,A+1.571,1)}motes(p,s.t0,{n:12,x:s.x,y,r:230,c:SUNC});halo('#fff2c4',s.x,y,92,.7*K);fxA(Math.min(1,a*3));g.save();g.translate(s.x,y);g.scale(2.6,2.6);g.drawImage(lanternArt,-11,-16,22,32);g.restore();g.globalAlpha=1};

MOBFX.hit=(s,p,o,a)=>{g.globalCompositeOperation='lighter';g.translate(s.x,s.y);g.rotate(s.a);g.globalAlpha=a;shine(g,'#ffe2a0',0,0,54*o,a*.8);g.globalAlpha=a;for(let i=0;i<5;i++){g.rotate(TAU/5);ink(g,`M${10*o} -3L${(i%2?66:46)*o} 0L${10*o} 3Z`,'#fffbe8')}};

/* 땅에 있는 것: 이슬꽃(진 것과 핀 것), 불구멍 */
const put2At=(a,x,y)=>g.drawImage(a.c,x-a.ax,y-a.ay,a.w,a.h);
const dewArt=[0,1].map(k=>art2(80,80,40,72,q=>{ink(q,'M0 0Q-4 -16 0 -30',null,'#2c7b5b',6);ink(q,'M0 0Q-4 -16 0 -30',null,'#79d39a',2.5);for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M0 -2Q14 -18 28 -8Q16 2 0 0Z','#4aa87c','#1c5a4a',1.5);q.restore()}
  if(k){for(let i=-2;i<=2;i++){q.save();q.translate(0,-28);q.rotate(i*.48);ink(q,'M0 0C-11 -10 -9 -26 0 -34C9 -26 11 -10 0 0Z',grad(q,-34,0,'#f2fff4','#8fe8c0'),'#2f8f78',1.4);q.restore()}oval(q,0,-42,8,9,'#e8fffa');oval(q,-2,-45,3,3,'#ffffff')}else for(const s of[-.7,0,.7]){q.save();q.translate(0,-28);q.rotate(s*1.7);ink(q,'M0 0C-6 -6 -5 -12 0 -16C5 -12 6 -6 0 0Z','#5f8f80','#2a5a50',1.2);q.restore()}}));
const ventArt=art2(120,44,60,30,q=>{ink(q,'M-46 6Q-34 -16 -20 -12Q-8 -22 6 -13Q22 -20 30 -8Q44 -6 48 6Q0 14 -46 6Z',grad(q,-20,10,'#4a2c30','#1c1015'),'#0a0508',2.5);oval(q,0,-8,24,6,'#ff7a35');oval(q,0,-8,16,3.6,'#ffd98a');ink(q,'M-34 0L-26 -6M34 -2L28 4M-12 4L-8 -2',null,'#ff7a35',2)});
