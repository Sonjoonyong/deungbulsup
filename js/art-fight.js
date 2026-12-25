/* ===== 골렘, 허수아비, 스킬 그림 ===== */
const rock=(g,x,y,rx,ry,a,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()};
/* 관절마다 고정된 암석 조각을 따로 캐시한다. */
function facet(q,d,x,y,w){
  const m=q.createLinearGradient(x,y,x+w*.61,y+w);
  m.addColorStop(0,'#e6e9bc');m.addColorStop(.35,'#91b2a3');m.addColorStop(.78,'#517879');m.addColorStop(1,'#234752');
  ink(q,d,m,'#183d47',2.2)
}
const stoneBody=relief(tile(164,144,q=>{
  q.translate(82,135);
  facet(q,'M-54 -18L-67 -47-66 -88-45 -117-15 -126 34 -121 59 -101 68 -60 57 -24 30 -12-20 -9Z',-54,-127,109);
  ink(q,'M-66 -88L-54 -56-30 -32 25 -26 66 -61 56 -23 30 -12-20 -10-54 -18-66 -47Z','#24444d66');
  ink(q,'M-66 -79L-54 -102-38 -104-18 -75-31 -47-54 -43ZM67 -69L55 -99 28 -106 21 -73 36 -43 58 -50Z','#a5c9b54a');
  ink(q,'M-56 -102L-38 -107-18 -75-31 -47M58 -98L35 -106 18 -75 34 -49M-13 -15L-7 -33 26 -25',null,'#355a59',3.7);
  ink(q,'M-31 -91L-20 -75-32 -53M29 -91L20 -75 33 -53M-8 -38L4 -33 16 -38',null,'#a9e0bd',1.6);
  ink(q,'M0 -102L21 -74 0 -42-21 -74Z','#153942','#ebcf84',2.6);
  ink(q,'M-11 -72L0 -53 11 -72 0 -93Z','#347466','#94dbbb',2);
  for(const s of [-1,1]){
    q.save();q.scale(s,1);q.translate(43,-111);q.rotate(.36);
    oval(q,0,0,24,10,'#216451');moss(q,0,-7,43,rngOf(s+7));
    sprig(q,5,-4,19,.62,'#56bd78','#b4ec99');q.restore()
  }
},1.6),1.6,{gray:.42});
const stoneHead=relief(tile(112,106,q=>{
  q.translate(56,69);
  facet(q,'M-36 -4L-26 -25-5 -32 23 -27 37 -12 36 10 23 24-12 25-30 17Z',-26,-28,58);
  ink(q,'M-34 -4L-23 -14 27 -13 36 -3 30 13 16 19-16 17-30 10Z','#254247');
  ink(q,'M-30 -2Q0 -16 32 -4L26 10Q0 20 -24 9Z','#082632','#639998',1.5);
  oval(q,-2,-24,33,11,'#246c52');moss(q,-2,-30,63,rngOf(66));
  sprig(q,-8,-29,27,-.75,'#74bc64','#b8ef95');sprig(q,7,-27,21,.48,'#438e56','#d3f4a0');
  q.drawImage(herbArt,-42,-58,34,28);
  ink(q,'M0 -26L4 -20 0 -14-4 -20Z','#fff2b8')
},1.75),1.75,{gray:.42});
const fistArt=relief(tile(74,80,q=>{
  q.translate(37,39);
  facet(q,'M-25 -25L-8 -32 16 -30 28 -17 30 8 22 25 9 30-18 25-29 9Z',-23,-27,52);
  ink(q,'M-26 -12L-12 -22 23 -14 26 -3-9 -9Z','#dfefca88');
  ink(q,'M-28 4L-12 16 26 8M-7 14L-10 25M7 12L5 26M-23 -14L-10 -19 21 -12',null,'#375d5a',2.5);
  ink(q,'M-19 0L-3 6 18 1',null,'#a5e2be',2.6)
},1.6),1.6,{gray:.42});
const jointArt=relief(tile(60,72,q=>{
  facet(q,'M4 21L18 5 44 7 54 20 50 49 34 64 16 56 4 43Z',9,5,53);
  ink(q,'M7 21L18 8 38 10 48 18 29 15 12 33Z','#edf8cc77')
},1.5),1.5,{gray:.42});
// 골렘의 공격 지점은 고정이므로 지형을 따른 경고 띠도 한 번만 그린다.
const groundAlert=tile(414,188,q=>{
  q.translate(207,94);const h=x=>ground(G.x+x)-ground(G.x);
  for(const [dy,w,c] of [[-8,17,'#e83d3266'],[-5,10,'#ff623c8f'],[-2,2.3,'#ffe3b1']]){
    q.lineWidth=w;q.strokeStyle=c;q.beginPath();
    q.moveTo(-185,h(-185)+dy);
    for(let x=-183;x<=185;x+=2)q.lineTo(x,h(x)+dy);
    q.stroke()
  }
  for(let x=-160;x<=160;x+=40){
    q.save();q.translate(x,h(x)-9);
    q.rotate(Math.atan((h(x+4)-h(x-4))/8));ink(q,'M-6 0L0 -5 6 0',null,'#ffecbb',2.5);q.restore()
  }
  for(const s of [-1,1]){
    q.save();q.translate(s*185,h(s*185));q.scale(s,1);
    ink(q,'M0 2V-31L-12 -25 0 -19','#ff7044','#ffdeb9',1.8);q.restore()
  }
},1.5);
function warnSlam(x,p){
  g.save();g.globalAlpha=.62+.38*p;
  g.drawImage(groundAlert,x-207,ground(x)-94,414,188);
  for(const side of [-1,1]){
    const edge=x+side*p*185;
    shine(g,'#ff7042',edge,ground(edge)-7,53,.85)
  }
  g.restore()
}
function drawGolem(t){
  const gy=ground(G.x),hit=!calm&&t-G.hit<.16?Math.sin(t*90)*2:0,stun=t<G.stun,p=G.act?clamp((t-G.act.t0)/.75,0,1):0,br=Math.sin(t*1.7)*2;g.save();g.translate(G.x+hit,gy);
  if(G.dead){for(const[x,y,a,b]of[[-58,-12,30,20],[0,-18,44,28],[56,-11,28,18],[-20,-40,24,17],[26,-38,20,14]])rock(g,x,y,a,b,x*.01,'#5d7a73');for(const x of[-40,6,44])rock(g,x,-34,18,6,.1,'#5fb893');g.restore();return}
  const up=G.act?(G.act.kind?Math.sin(p*1.57)*74:Math.sin(p*1.57)*56):0,face=G.act?.tx<G.x?-1:1;
  const pulse=calm?0:clamp(1-(t-G.hit)/.16,0,1),tint=stun?'#85aeac':G.act?'#ff7046':'#97fadf';
  rock(g,0,0,90,10,0,'#041f2f55');
  for(const s of [-1,1]){
    g.save();g.translate(34*s,-11);g.scale(s*1.1,.58);g.drawImage(fistArt,-37,-39,74,80);g.restore()
  }
  g.translate(0,br+stun*4);g.scale(1+pulse*.026,1-pulse*.029);
  g.drawImage(stoneBody,-82,-135,164,144);
  shine(g,tint,0,-73,50+p*32,.53+p*.3);
  ink(g,'M0 -88L7 -73 0 -58-7 -73Z',tint,'#ffffd6',1.5);
  for(const s of [-1,1]){
    const reach=G.act&&!G.act.kind&&s!==face?.33:1;
    const lift=up*reach;
    g.save();g.translate(s*(66+lift*.21),-83-lift*.43);g.rotate(-s*(.21+p*.58));
    g.drawImage(jointArt,-30,-36,60,72);g.restore();
    g.save();g.translate(s*(85+lift*.27),-43-lift*1.46);g.scale(s,1);g.rotate(-lift*.009);
    g.drawImage(fistArt,-37,-39,74,80);
    if(G.act){shine(g,'#ff965d',0,3,53,.75*p);ink(g,'M-19 0L-3 6 18 1',null,'#ffe1ad',2.8)}
    g.restore()
  }
  g.save();g.translate(face*3,-141+br+stun*5);g.rotate(stun?.12:-face*p*.09);
  g.drawImage(stoneHead,-56,-69,112,106);
  for(const x of [-10,10]){
    shine(g,tint,x+face*2,2,17,.6);
    rock(g,x+face*2,2,4.1,stun?1.3:5.1+p*1.2,x*.02*p,stun?tint:'#fffadd')
  }
  g.restore();
  if(stun)for(let i=0;i<3;i++){const a=t*5+i*2.1;rock(g,Math.cos(a)*38,-178+Math.sin(a)*8,5,5,0,'#ffe2a0')}
  if(G.act&&!G.act.kind)rock(g,0,-196,19*p,17*p,t,'#8a6a5c');
  g.restore();
  if(G.act?.kind)warnSlam(G.x,p);
  if(G.act&&!G.act.kind){
    g.save();g.translate(G.act.tx,G.act.ty);
    g.strokeStyle='#ff8555';g.lineWidth=3;
    g.beginPath();g.ellipse(0,2,38,9,0,0,TAU);g.stroke();
    g.strokeStyle='#ffe6b2';g.beginPath();g.ellipse(0,2,38-30*p,9-6*p,0,0,TAU);g.stroke();
    for(const s of [-1,1]){g.scale(-1,1);ink(g,'M42 -12L33 -18 33 -6Z','#ff7c51','#ffe8c2',1.3)}
    g.restore()
  }
}
/* 허수아비: 자루를 뒤집어쓴 수련용 인형 */
const dollArt=art2(120,130,60,118,q=>{const L='#17100e';ink(q,'M0 4L-2 -72M-44 -62L42 -68',null,L,8);ink(q,'M0 4L-2 -72M-44 -62L42 -68',null,'#5c4632',5);for(const[x,y,s]of[[-44,-62,-1],[42,-68,1]])for(const d of[-9,-3,4,10])ink(q,`M${x} ${y}l${s*(12+d%4)} ${d}`,null,'#a08a58',1.8);
  ink(q,'M-20 -20L-24 -44 -15 -72 14 -74 23 -46 19 -18 10 -24 4 -14 -5 -23 -12 -13Z',grad(q,-74,-14,'#8a7352','#54432f','#2a2018'),L,2.6);ink(q,'M-22 -44Q0 -38 22 -46M-20 -40Q0 -33 22 -42',null,'#3a2a1c',3);ink(q,'M-9 -66L-12 -50M6 -68L10 -52M4 -34L-3 -24',null,'#2a1c14',1.6);
  ink(q,'M-16 -76C-22 -92 -12 -108 1 -108C15 -108 21 -92 15 -76Q0 -68 -16 -76Z',grad(q,-108,-72,'#a48c62','#6a5439'),L,2.4);ink(q,'M-11 -92L-3 -89M12 -93L5 -89',null,L,3);ink(q,'M-8 -80L8 -81M-5 -83V-78M0 -83V-78M5 -84V-78',null,L,1.5);
  ink(q,'M-28 -98Q-12 -106 -8 -120L6 -128 9 -106Q18 -103 27 -99Q0 -92 -28 -98Z',grad(q,-128,-94,'#4d4036','#2a221f'),L,2)});
function drawDoll(q,t){const a=t-q.hit,s=a<.8?Math.sin(a*26)*Math.exp(-a*5)*.32:Math.sin(t*1.2+q.x)*.012;g.save();g.translate(q.x,ground(q.x)+3);g.rotate(s);put2(dollArt);g.restore()}
function drawEmber(e,t){const s=1+Math.sin(t*9)*.12;g.save();g.translate(e.x,e.y-8);g.scale(s,1/s);path(g,'M0 8Q-13 6 -10 -6Q-8 -12 -3 -14Q-4 -22 3 -28Q3 -18 9 -12Q14 2 0 8Z',COLORS[e.c]);path(g,'M0 6Q-6 4 -5 -3Q-2 -8 1 -13Q7 -2 0 6Z','#fffdf2');g.restore()}
/* 스킬용 작은 그림. 입자 하나마다 경로나 그라데이션을 만들지 않는다. */
const starArt=tile(56,56,q=>{shine(q,'#ffe9b8',28,28,24,.8);const w=q.createRadialGradient(28,28,0,28,28,26);w.addColorStop(0,'#fffaf0');w.addColorStop(1,'#ffe9b800');for(const[a,b]of[[26,.9],[.9,14]])oval(q,28,28,a,b,w);oval(q,28,28,3.4,3.4,'#fffaf0')
});
const glint=(q,x,y,r)=>q.drawImage(starArt,x-r,y-r,2*r,2*r);
const trails={};
function streak(color){
  if(!trails[color])trails[color]=tile(160,40,q=>{
    const m=q.createLinearGradient(0,0,160,0);
    m.addColorStop(0,color+'00');m.addColorStop(.83,color+'99');m.addColorStop(1,'#fffde6');
    ink(q,'M0 20Q80 16 142 8L160 20 142 32Q80 24 0 20Z',m);
    ink(q,'M28 20L147 17 160 20 147 23Z',m);
    shine(q,color,139,20,20,.7)
  });
  return trails[color]
}
const sigilArt=tile(290,290,q=>{
  q.translate(145,145);
  for(const r of [98,108,134]){
    q.strokeStyle=r===108?'#fff6caff':'#ffe296a8';q.lineWidth=r===108?2:1;
    q.beginPath();q.arc(0,0,r,0,TAU);q.stroke()
  }
  for(let k=0;k<12;k++){
    q.rotate(TAU/12);
    ink(q,'M0 -136L6 -121 0 -107-6 -121Z',k%3?'#fff2be69':'#fff1c8','#ffeda2',1.4);
    ink(q,'M7 -120Q30 -115 48 -103M15 -98Q58 -67 85 -90',null,'#ffe9ab9c',1.45);
    oval(q,31,-114,2.4,2.4,'#fff8cd')
  }
});
function sigil(x,y,r,angle,alpha){
  g.save();g.globalAlpha=alpha;g.translate(x,y);g.scale(1,.26);g.rotate(calm?0:angle);
  g.drawImage(sigilArt,-r,-r,r*2,r*2);g.restore()
}
const crystalArt=tile(48,102,q=>{
  ink(q,'M1 90L9 30 29 2 44 37 47 96 16 101Z','#467c72','#ffd99b',1.6);
  ink(q,'M9 30L29 2 24 44 1 90Z','#ffe89a');
  ink(q,'M24 44L29 2 44 37 42 81Z','#ffb674');
  ink(q,'M24 44L47 96 16 101Z','#264b50');
  ink(q,'M29 2L24 44 14 79',null,'#fff6d4',2.4)
});
const moonArt=tile(440,440,q=>{
  q.translate(220,220);
  const m=q.createRadialGradient(-42,-56,1,0,0,169);
  m.addColorStop(0,'#fffcef');m.addColorStop(.68,'#e2e6ff');m.addColorStop(1,'#a994df');
  oval(q,0,0,168,168,m);
  const r=rngOf(42);
  for(let i=0;i<32;i++){
    const a=r()*TAU,d=145*Math.sqrt(r()),s=4+r()*17;
    oval(q,d*Math.cos(a),d*Math.sin(a),s,s*.91,'#7869bf18',a)
  }
  ink(q,'M-114 -125A167 167 0 1 0 144 85A174 174 0 0 1 -114 -125','#fffbdc');
  q.globalAlpha=.76;q.drawImage(sigilArt,-211,-211,422,422)
});
const worldTree=tile(480,390,q=>{
  q.translate(240,383);const rand=rngOf(7);
  const leaf=q.createLinearGradient(0,-365,0,-170);
  leaf.addColorStop(0,'#eaffe1');leaf.addColorStop(.55,'#8fdb82');leaf.addColorStop(1,'#36a987');
  for(let i=0;i<43;i++){
    const a=i*2.4,d=Math.sqrt(rand()),x=Math.cos(a)*d*163,y=-254+Math.sin(a)*d*76;
    oval(q,x,y,31+rand()*38,18+rand()*21,leaf,rand()*.55-.28)
  }
  for(const s of [-1,1]){
    q.save();q.scale(s,1);
    ink(q,'M-4 0Q27 -66-8 -183Q50 -218 87 -294Q46 -202 15 -177Q80 -185 140 -248Q114 -200 27 -157Q4 -44 92 0Z','#fffed1','#ffffed',3);
    ink(q,'M0 -133Q27 -229 -15 -313Q32 -271 14 -188Q41 -240 126 -262Q53 -232 34 -179Z','#fff8c9');
    for(let j=0;j<4;j++){
      const x=51+j*35,Y=-121-rand()*85;ink(q,'M'+x+' -244V'+Y,null,'#fff2aabb',1.5);
      q.drawImage(lanternArt,x-9,Y-9,18,26)
    }
    q.restore()
  }
  for(let i=0;i<140;i++){
    const a=i*2.4,d=Math.sqrt(rand()),x=Math.cos(a)*d*188,y=-260+Math.sin(a)*d*92;
    oval(q,x,y,5+rand()*10,3+rand()*4,i%3?'#f1ffbb':'#fff2ca',a);
    if(i%7===0)glint(q,x,y,16)
  }
});
const stave=tile(390,122,q=>{
  for(let i=0;i<5;i++){
    const y=32+i*14;ink(q,'M0 '+y+'q88 -48 195 0t195 0',null,i%2?'#ffdd8acc':'#fffcdeaa',1.6)
  }
  for(let i=0;i<7;i++){
    const x=28+52*i,y=59-25*Math.sin(i*1.2)+9*Math.cos(4*i);
    oval(q,x,y,7,5,'#fff3c1',-.3);ink(q,'M'+(x+6)+' '+y+'v-24q10 4 8 11',null,'#fff3c1',2.5)
  }
});
function impactSpark(t){
  if(G.dead||calm)return;
  const p=(t-G.hit)/.2;
  if(p<0||p>=1)return;
  g.save();g.translate(G.x,ground(G.x)-73);g.globalAlpha=(1-p)*.8;
  const r=18+Math.sqrt(p)*41;
  for(let i=0;i<6;i++){g.rotate(TAU/6);g.drawImage(streak('#ffe19e'),r,0,(1-p)*19+2,3)}
  glint(g,0,0,35*(1-p));g.restore()
}
function drawShots(t){for(const s of shots){const a=Math.atan2(s.vy,s.vx);g.save();g.translate(s.x,s.y);
  const len=s.k==='beam'?173:s.k==='star'?152:s.k==='rock'?72:s.k==='arrow'?112:78;
  g.save();g.rotate(a);g.globalAlpha=s.foe?.9:s.own?.79:.48;
  const tint=s.foe?HOT:s.k==='seed'?'#8cf09a':s.k==='note'?'#ffdc8a':s.k==='star'?'#ffce62':'#a3edff';
  const h=s.k==='beam'?32:s.k==='star'?25:s.foe?31:s.k==='arrow'?23:20;
  g.drawImage(streak(tint),-len,-h*.5,len,h);
  if(s.k==='star'||s.k==='beam'){glint(g,0,0,20);glint(g,-len*.52,6,9)}
  g.restore();if(s.foe)foeCollar(s,t);
  if(s.k==='orb'||s.k==='pod'||s.k==='ash'||SHOT2[s.k])drawFoeShot(s,t,a);
  else if(s.k==='windblade')relBlade(s,a);
  else if(s.k==='rock'){g.rotate(t*7);g.drawImage(fistArt,-21,-23,42,46);ink(g,'M-10 0L-2 4 10 1',null,'#ffb17a',1.8)}
  else if(s.k==='star'){g.rotate(a);g.drawImage(streak('#ffce62'),-190,-17,206,34);shine(g,'#fff2c4',0,0,34,.9);g.scale(1.7,1.7);path(g,'M-107 -2Q-67 -17 -17 0Q-48 15 -90 3',null,'#ffe39aa1',1.45);path(g,'M-74 0L4 -5V5Z','rgba(255,226,160,.38)');path(g,'M-6 -9L4 -4L18 0L4 4L-6 9L-1 0Z','#fffdf2','#ffd569',2)}
  else if(s.k==='shield'){g.rotate(calm?0:t*17);shine(g,'#7fdcff',0,0,46,.7);path(g,'M0 -22Q19 -18 20 0Q15 18 0 24Q-15 18 -20 0Q-19 -18 0 -22Z','#a9ecd9','#f3fff9',3);path(g,'M0 -11l6 11-6 11-6-11Z','#ffd569')}
  else if(s.k==='seed'){shine(g,'#a6f08e',0,0,30,.75);g.rotate(t*12);g.scale(1.45,1.45);oval(g,5,-7,6,2.6,'#fff9c7',-.6);path(g,'M0 10Q-10 2 0 -11Q10 2 0 10Z','#b9f29a','#f1fff0',1.4)}
  else if(s.k==='note'){shine(g,'#ffdc8a',0,0,34,.7);g.scale(s.f*1.4,1.4);oval(g,-8,0,6,4,'#ffdb99',-.3);path(g,'M-3 0v-15l6 3',null,'#fff0cd',2);g.lineCap='round';for(let i=0;i<3;i++){g.strokeStyle=`rgba(255,226,160,${.95-i*.28})`;g.lineWidth=5-i;g.beginPath();g.arc(-i*13-14,0,20+(.6-s.life)*26-i*3,-1,1);g.stroke()}}
  else if(s.k==='beam'){g.rotate(a);path(g,'M-87 0Q-66 -20 -38 0T10 0M-87 0Q-66 20 -38 0T10 0',null,'#87e4ff',2.5);path(g,'M-120 -5Q-20 -13 34 0Q-20 13 -120 5Z','#fff2c4');path(g,'M12 -17L48 0L12 17L22 0Z','#ffd569')}
  else{g.rotate(a);g.scale(1.25,1.25);path(g,'M-26 0H16',null,'#1c3a44',5.6);path(g,'M-26 0H16',null,'#f4e3c4',2.8);path(g,'M12 -7L29 0L12 7L16 0Z','#fffdf2','#1c3a44',1.6);path(g,'M-18 0l-6 -6h-10l5 6 -5 6h10Z','#7fdcff','#1c3a44',1.4)}
  g.restore()}}
/* 부드러운 연기 한 덩이. 색마다 한 번만 그려 두고 크기만 바꿔 써요 */
const puffs={};
const puffOf=c=>puffs[c]??=tile(96,96,q=>{const r=rngOf(9),[R,G,B]=hex(c);for(let i=0;i<13;i++){const v=i*2.4,d=i?13+r()*13:0,x=48+Math.cos(v)*d,y=48+Math.sin(v)*d,k=12+r()*9,m=q.createRadialGradient(x-3,y-5,0,x,y,k);m.addColorStop(0,`rgba(${R},${G},${B},.5)`);m.addColorStop(.6,`rgba(${R},${G},${B},.24)`);m.addColorStop(1,`rgba(${R},${G},${B},0)`);q.fillStyle=m;q.fillRect(0,0,96,96)}});
const puff=(c,x,y,r,a=1)=>{if(a<=0)return;g.globalAlpha=a;g.drawImage(puffOf(c),x-r,y-r,r*2,r*2);g.globalAlpha=1};
/* 땅 충격: 누가 쳤는지에 따라 솟는 것이 달라요. by는 처음 그릴 때 알아내요 */
const SHARD={hero:['#fff0b8','#e8a85a','#57483f','#ffd98a','#d9b98a'],root:['#c9c69a','#7f8a66','#2b4a48','#ff9a5a','#8fae8a'],turtle:['#eafff8','#74cdb8','#24565a','#ff9a6a','#9fc4b4'],king:['#ffd6f4','#c45fc0','#4a2370','#ff7ab8','#e0a0e8'],stag:['#ffb27a','#7a3a44','#1a1020','#ff7a35','#a87a78']};
const shardArt={};
const shardOf=k=>shardArt[k]??=[0,1,2].map(v=>tile(60,100,q=>{const[c0,c1,c2]=SHARD[k];if(k==='root'){ink(q,'M14 98Q8 52 26 26Q32 12 46 4Q42 22 40 40Q40 70 50 98Z',c1,'#1a2f30',2.4);ink(q,'M22 92Q18 54 32 30',null,c0,3);ink(q,'M36 90Q32 64 37 44',null,c2,3);if(v)ink(q,'M20 60Q6 52 4 38Q16 42 24 48Z',c1,'#1a2f30',2)}
  else if(k==='king'){ink(q,'M25 98Q22 60 26 40H36Q38 62 38 98Z','#e3c8f4','#30153f',2.2);ink(q,`M4 46Q6 ${10-v*4} 31 ${8-v*3}Q56 ${10-v*4} 58 46Q31 36 4 46Z`,c1,'#30153f',2.4);oval(q,22,26,6,4.5,c0);oval(q,42,30,4,3.4,c0)}
  else{const x=[30,22,38][v];ink(q,`M6 98L10 46 ${x} 3 ${50-v*3} 40 56 98Z`,c2,'#14242a',2.4);ink(q,`M10 46L${x} 3 ${x-2} 52 14 98H6Z`,c1);ink(q,`M${x} 3L${x-2} 52 ${x+14} 98`,null,c0,2.6);ink(q,`M10 46L${x} 3 ${50-v*3} 40`,null,c0,1.6)}},1.4));
function drawCrack(s,p,a,t){
  const foe=s.by??=(()=>{const q=mobs.find(q=>q.act&&/slam|leap|bounce/.test(q.act.k)&&Math.abs(q.x-s.x)<30);return q?{oldroot:'root',turtle:'turtle',king:'king'}[q.k]||'stag':s.foe||camp()&&Math.abs(s.x-G.x)<4?'turtle':'hero'})();
  const heavy=s.r>135,C=s.foe?SHARD[foe].with(3,HOT):SHARD[foe],n=heavy?s.r>300?11:9:4,rise=Math.min(1,p*9)*(p>.55?Math.max(0,1-((p-.55)/.45)**2):1),L=shardOf(foe),S=heavy?s.r>300?92:66:32;
  const y=x=>heavy?ground(clamp(x,0,W)):s.y;
  // 갈라진 틈의 빛
  g.save();g.globalAlpha=a;for(const[c,w]of[...s.foe?[[HOTD,heavy?16:10]]:[],[C[3],heavy?9:5],['#fff6dc',heavy?3:2]]){g.strokeStyle=c;g.lineWidth=w*a+.5;g.beginPath();const R=s.r*Math.min(1,p*6);for(const d of[-1,1])for(let i=0;i<=6;i++){const X=s.x+d*R*i/6,Y=y(X)+(i%2?5:-1);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}g.restore();
  for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,j=(i*7+3)%5/5,x=s.x+u*s.r*.93+(j-.5)*14,h=S*(1.12-Math.abs(u)*.5)*(.72+j*.5)*rise;if(h<2)continue;
    g.save();g.translate(x,y(x)+5);g.rotate(u*.62+(j-.5)*.24);g.drawImage(L[i%3],-h*.3,-h,h*.6,h);g.restore()}
  if(!calm||heavy)for(let i=0;i<(heavy?touch?7:11:3);i++){const u=((i*.618)%1)*2-1,o=1-(1-p)**2,x=s.x+u*s.r*(.75+.45*o);puff(C[4],x,y(x)-8-o*(heavy?34:14)*(1+i%3*.5),(heavy?26:14)*(.6+o),a*.62)}
  if(heavy&&!calm)for(let i=0;i<8;i++){const u=i/7*2-1,q=p*s.d*1.5,x=s.x+u*s.r*(.3+q*1.05),Y=s.y-(210+i*37%90)*q+430*q*q;if(Y<y(x)){g.save();g.translate(x,Y);g.rotate(q*9+i);ink(g,'M-6 3L-3 -5 5 -4 7 3 0 6Z',C[1],C[2],1.4);g.restore()}}}
/* 터지는 순간의 테두리: 맞으면 다치는 넓이를 붉게 한 번 더 둘러요 */
const HAZFX={spore:(s,o,a)=>hazArc(s.x,s.y,s.r*o,a,5,.9),nebula:(s,o,a)=>hazArc(s.x,s.y,s.r*(.4+.6*o),a,5),pillar:(s,o,a)=>!s.own&&hazCol(s.x,40,a),quill:(s,o,a)=>hazCol(s.x,LANE/2-5,a),icefall:(s,o,a)=>hazArc(s.x,ground(s.x)-2,58*o,a,4,.24),lance:(s,o,a)=>hazArc(s.x,ground(s.x)-2,LANCE.r*o,a,4,.2),jaw:(s,o,a)=>hazArc(s.x,ground(clamp(s.x,0,W))-2,96*o,a,4,.18),splash:(s,o,a)=>hazArc(s.x,ground(clamp(s.x,0,W))-2,s.r*o,a,5,.16),comet:(s,o,a)=>s.foe&&hazArc(s.x,s.y-14,60*o,a,4)};
const hazCol=(x,w,a)=>{const y=ground(clamp(x,0,W));for(const s of[-1,1])hazLine(x+s*w,y-900,x+s*w,y,a*.9,3);hazArc(x,y-2,w,a,4,.24)};
const hazFx=(s,o,a)=>HAZFX[s.k]?.(s,o,Math.min(1,a*1.5));
/* 층: 0=인물 뒤(달, 세계수), 1=빛 효과, 2=글자 */
const LAYER={moon:0,tree:0,crack:0,title:2};
function drawFx(t,layer){g.lineCap='round';for(let i=fx.length;i--;){const s=fx[i],p=(t-s.t0)/s.d;if(p>=1){fx.splice(i,1);continue}if((LAYER[s.k]??1)!==layer)continue;const o=1-(1-p)**3,a=1-p;g.save();g.globalAlpha=a;
  if(s.k==='ring'){
    // 땅을 친 것은 땅에 붙어 퍼지고, 몸에서 나온 것은 둥글게 퍼진다.
    const R=s.r*o,low=s.r>110&&Math.abs(ground(s.x)-s.y)<26,ky=low?.13:.62,Y=low?ground(s.x)+1:s.y,W0=s.w*a*.61+1;
    g.strokeStyle=s.c;g.beginPath();g.ellipse(s.x,Y,R,R*ky,0,0,TAU);
    g.globalAlpha=a*.055;g.fillStyle=s.c;g.fill();
    g.globalAlpha=a*.2;g.lineWidth=W0*4.2;g.stroke();
    g.globalAlpha=a*.95;g.lineWidth=W0;g.stroke();
    if(s.r>150){g.globalAlpha=a*.4;g.lineWidth=1.4;g.beginPath();g.ellipse(s.x,Y,R*.84,R*.84*ky,0,0,TAU);g.stroke()}
    if(s.r>300||s.r===170||s.r===230)sigil(s.x,low?Y:s.y+22,R,t*.8,a*.54);
    g.globalAlpha=a*.86;
    for(let i=0;i<(touch?6:10);i++){
      const v=i*2.4+(calm?0:p*.36);
      glint(g,s.x+Math.cos(v)*R,Y+Math.sin(v)*R*ky-(low?14*o*(i%3):0),7+5*(i%3))
    }
  }
  if(s.k==='slash')drawSlash(s,p);
  if(s.k==='spin'){g.translate(s.e.x,s.e.y-34);const b=s.a+o*4.4;for(let q=0;q<2;q++){g.strokeStyle=q?'#ffffff':'#d0acff';g.lineWidth=q?3:9*a+3;g.beginPath();g.ellipse(0,0,104,33,0,b-2.3*a-.5,b);g.stroke()}}
  if(s.k==='title'){
    // 피해 수치, 도발 표시와 겹치지 않도록 시전자 위에서 살짝 떠오른다.
    const rise=calm?1:ease(Math.min(1,p*6)),side=s.e.x<G.x?-1:1;
    const gap=Math.max(172,fz(15)*5.1+fz(24)*(s.s.length*.52+.9));
    const dx=side*(camp()?Math.max(0,gap-Math.abs(G.x-s.e.x)):0);
    const scale=fz(24)/24*(.91+.09*rise);
    g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,a*3.6);
    g.translate(s.e.x+dx,s.e.y-227-16*rise);g.scale(scale,scale);
    g.textAlign='center';g.font='700 24px "Gowun Batang",serif';g.lineJoin='round';
    g.lineWidth=6;g.strokeStyle='#032331eb';g.strokeText(s.s,0,0);
    g.fillStyle='#ffedb3';g.fillText(s.s,0,0);
    const edge=g.measureText(s.s).width*.5+15;
    glint(g,-edge,-9,14);glint(g,edge,-9,14)
  }
  if(s.k==='moon'){
    g.globalAlpha=Math.min(1,p*5,a*3)*.78;g.translate(s.x,s.y-99);
    const r=calm?215:177+38*o;g.drawImage(moonArt,-r,-r,2*r,2*r);
    for(let j=0;j<8;j++){
      const v=j*TAU/8+(calm?0:p*1.6);
      glint(g,r*.92*Math.cos(v),r*.92*Math.sin(v),17)
    }
  }
  if(s.k==='cut'){g.translate(s.x,s.y);g.rotate(s.a);g.scale(o*1.05,1);g.drawImage(streak('#cfadff'),-192,-17,344,34);glint(g,85,1,27);path(g,'M-165 0Q0 -11 165 0Q0 11 -165 0Z','#ffffff','#d0acff',2.5)}
  if(s.k==='tree'){
    const u=calm?1:ease(Math.min(1,p*3.4));
    g.globalAlpha=Math.min(1,p*7,a*3.2)*.85;
    g.drawImage(worldTree,s.x-240,s.y-383*u,480,390*u);
    for(let k=0;k<(touch?13:23);k++){
      const f=(p*1.07+k*.618)%1,x=s.x+Math.sin(k*2.1+f)*216;
      oval(g,x,s.y-271*u+f*264,8,3.5,k%2?'#ffe29f':'#d9ffa2',k+f*8)
    }
  }
  if(s.k==='crack'){g.globalAlpha=1;drawCrack(s,p,a,t)}
  if(s.k==='trail')drawDash(s,p,a,t);
  if(s.k==='charge')drawCharge(s,p,t);
  if(s.k==='vine'){const x=s.e.x,y=s.e.y-46,X=s.z.x,Y=s.z.y-40,mx=(x+X)/2,my=Math.min(y,Y)-60;g.strokeStyle='#9cf0c4';g.lineWidth=5*a+1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx,my,X,Y);g.stroke();for(let k=0;k<7;k++){const u=clamp(o*1.1-k*.03,0,1),z=1-u,q=k*.9+t*4;rock(g,z*z*x+2*z*u*mx+u*u*X+Math.cos(q)*24*p,z*z*y+2*z*u*my+u*u*Y+Math.sin(q)*24*p,7,3.4,q,'#b9f29a')}}
  if(s.k==='notes'&&s.d>1.5&&s.c==='#ffd569'){
    g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,p*5,a*2)*.79;
    const y=s.y-85-(calm?0:Math.sin(p*3)*46);
    g.drawImage(stave,s.x-195,y,390,122);
    sigil(s.x,s.y,184,t*.7,a*.8)
  }
  if(s.k==='notes')for(let k=0;k<(s.few?3:9);k++){const x=s.x+Math.sin(k*2.4)*(40+k*13)*(.5+o*.6),y=s.y-50-o*(50+k*9)+Math.sin(t*6+k)*5;rock(g,x,y,5.5,4.2,-.3,s.c);path(g,`M${x+5} ${y-1}V${y-18}q6 2 6 8`,null,s.c,2)}
  (MOBFX[s.k]||SPELLFX[s.k])?.(s,p,o,a,t);
  g.restore();hazFx(s,o,a)}}
/* 회복: 체력이 눈에 띄게 오른 순간 발밑에서 빛과 잎이 올라와요. 체력 숫자만 보고 그리므로 친구에게도 보여요 */
const drawMend=(s,p,o,a)=>{const e=s.e;if(e.down)return;g.globalCompositeOperation='lighter';g.globalAlpha=a*.55;const w=34+14*o;g.drawImage(mendArt,e.x-w,e.y-128*Math.min(1,p*3.4)-4,w*2,132*Math.min(1,p*3.4));g.globalCompositeOperation='source-over';g.globalAlpha=a;g.strokeStyle='#d9ffb8';g.lineWidth=3*a+.6;g.beginPath();g.ellipse(e.x,e.y+1,20+34*o,4+6*o,0,0,TAU);g.stroke();for(let i=0;i<6;i++){const u=Math.min(1,p*1.25+i*.07),x=e.x+Math.sin(i*2.4+p*3)*(20+i*3),y=e.y-6-u*(74+i*9);g.globalAlpha=Math.sin(Math.PI*Math.min(1,u))*.95;oval(g,x,y,7,3.2,i%2?'#b9f29a':'#f2ffd0',Math.sin(i+p*9))}};
const mendArt=tile(64,128,q=>{const m=q.createLinearGradient(0,0,0,128);m.addColorStop(0,'#b9f29a00');m.addColorStop(1,'#d9ffb8');q.fillStyle=m;q.fillRect(0,0,64,128);q.globalCompositeOperation='destination-in';const h=q.createLinearGradient(0,0,64,0);h.addColorStop(0,'#0000');h.addColorStop(.5,'#000');h.addColorStop(1,'#0000');q.fillStyle=h;q.fillRect(0,0,64,128)});
function sawHeal(e,t){const d=e.hp-(e.hp0??e.hp);e.hp0=e.hp;if(d>=9&&e.hp0>0&&!(t-e.mendT<.45)){e.mendT=t;fx.push({k:'mend',e,d:.8,t0:t})}}
/* 치유 꽃밭: 큰 꽃과 잎이 한꺼번에 피어나고 꽃잎이 떠올라요 */
const BLOOMS=[['#a9d4ff','#e6f4ff','#ffd569'],['#fff0b8','#ffffff','#ffc46b'],['#cfa6ff','#f0e0ff','#ffe98a']].map(([c,l,m])=>tile(60,78,q=>{q.translate(30,28);ink(q,'M0 4Q-3 26 1 50',null,'#2f8f6a',4);ink(q,'M0 26Q14 14 20 22Q14 32 0 32ZM0 36Q-14 24 -20 32Q-14 42 1 42Z','#5cc48a','#1f6a55',1.2);for(let i=0;i<6;i++){q.save();q.rotate(i*TAU/6);ink(q,'M0 -3C-11 -9 -9 -24 0 -25C9 -24 11 -9 0 -3Z',c,'#00000022',1);ink(q,'M0 -8Q-4 -14 0 -21',null,l,2.4);q.restore()}oval(q,0,0,6.5,6.5,m);oval(q,-1.5,-2,2.4,2,'#fffbe8')},1.6));
function drawBed(q,n,a,on){const t=calm?0:n;g.save();g.globalAlpha=.5*a;g.globalCompositeOperation='lighter';g.drawImage(mendArt,q.x-150,q.y-104*a,300,110*a);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  for(let i=0;i<15;i++){const u=i/14*2-1,x=q.x+u*126,y=(on?q.y:ground(x))+4,k=clamp(a*1.5-Math.abs(u)*.5,0,1),h=(34+(i*37%5)*7)*(1-Math.abs(u)*.28)*k*(1+.04*Math.sin(t*3+i));if(h<2)continue;g.save();g.translate(x,y);g.rotate(Math.sin(t*1.7+i)*.07+u*.12);g.drawImage(BLOOMS[i%3],-h*.385,-h,h*.77,h);g.restore()}
  if(!calm)for(let i=0;i<7;i++){const u=(n*.32+i/7)%1;g.globalAlpha=Math.sin(u*Math.PI)*.9*a;const r=7;g.drawImage(petal[['#fff2c4','#fff2c4','#e3c8ff'][i%3]],q.x+Math.sin(i*2.6+u*3)*120-r,q.y-14-u*92-r,r*2,r*2)}g.restore()}
function drawAura(e,t){sawHeal(e,t); // 보호막, 돌갑옷, 응원, 도발 표시
  const y=e.y-38;if(e.sh>0&&e.shT>t){g.fillStyle='rgba(127,220,255,.17)';g.strokeStyle='rgba(197,246,255,.85)';g.lineWidth=2.4;g.beginPath();g.ellipse(e.x,y-4,40,50,0,0,TAU);g.fill();g.stroke();g.save();g.translate(e.x,y-4);g.strokeStyle='#ceffff';g.lineWidth=1;g.beginPath();g.ellipse(0,0,35,45,0,3.58,4.84);g.stroke();glint(g,-21,-37,14);g.restore()}
  if((e.armor||0)>t)drawArmor(e,t);
  if(cheerOn(e))for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;g.globalAlpha=1-u;path(g,`M${e.x-20+i*20} ${e.y-14-u*70}l-6 8h12Z`,'#ffd569');g.globalAlpha=1}
  if((e.chorus||0)>t)for(let i=0;i<4;i++){const a=t*2.2+i*1.57,x=e.x+Math.cos(a)*42,Y=y-6+Math.sin(a)*14;rock(g,x,Y,5,3.8,-.3,['#9fe8ff','#ffe2a0','#b9f29a','#d0acff'][i]);path(g,`M${x+4.5} ${Y-1}V${Y-16}`,null,'#fff2c4',2)}
  if((e.mark||0)>t)path(g,`M${e.x-5} ${e.y-148}h10l-2 17h-6ZM${e.x-3.5} ${e.y-127}h7v6h-7Z`,'#ffc46b','#4a2a10',1.5)}
const domeArt=tile(500,256,q=>{
  q.translate(250,246);
  const m=q.createRadialGradient(0,0,90,0,0,240);
  m.addColorStop(0,'#fff6ca04');m.addColorStop(.78,'#ffe49e29');m.addColorStop(1,'#ffe49e87');
  q.beginPath();q.arc(0,0,240,Math.PI,TAU);q.closePath();q.fillStyle=m;q.fill();
  q.lineWidth=3;q.strokeStyle='#ffe5a1';q.stroke();
  for(let i=1;i<4;i++){
    q.beginPath();q.ellipse(0,0,60*i,240,0,Math.PI,TAU);
    q.strokeStyle='#ffeac06b';q.lineWidth=1.6;q.stroke()
  }
  for(let j=0;j<12;j++){
    ink(q,'M234 0L222 -7 211 0 222 7Z','#ffeda0','#fffcd2');
    ink(q,'M232 1Q193 22 225 59',null,'#fff3b9',1.8);q.rotate(-Math.PI/12)
  }
  q.rotate(Math.PI);q.drawImage(shieldArt,-20,-244,40,58)
});
function drawDome(q,n){
  const a=clamp(Math.min((n-q.t0)*4,(q.till-n)*2.5),0,1),r=q.dome/240*(calm?1:.8+.2*a);
  g.save();g.translate(q.x,q.y+4);g.globalAlpha=a;g.scale(r,r);
  g.drawImage(domeArt,-250,-246,500,256);
  for(let i=0;i<5;i++){
    const v=Math.PI*(i+(calm?.5:(n*.54)%1))/5;glint(g,234*Math.cos(v),-234*Math.sin(v),13)
  }
  g.restore()
}
const fz=s=>Math.max(s,s*.88/sc);
/* 머리 위 체력: 가늘고 각진 막대. 방패는 그 위의 푸른 선 */
function bar(x,y,w,p,sh,c){g.fillStyle='#04060ad9';g.fillRect(x-w/2-1.5,y,w+3,6);g.fillStyle=c;g.fillRect(x-w/2,y+1.5,Math.max(0,w*p),3);if(sh>0){g.fillStyle='#9fd8ee';g.fillRect(x-w/2,y-2.5,w*Math.min(1,sh),2)}}
/* 상태 이름표: 어두운 띠 위에 색 글자. 가운데 x, 아래 끝 Y */
function tags(L,x,Y,z){const h=fz(z)+7,ws=L.map(q=>g.measureText(q[0]).width+16);let X=x-(ws.reduce((a,b)=>a+b,0)+(L.length-1)*4)/2;L.forEach(([s,c],i)=>{g.fillStyle='#07090ddd';g.fillRect(X,Y-h,ws[i],h);g.fillStyle=c;g.fillRect(X,Y-2,ws[i],2);g.fillText(s,X+ws[i]/2,Y-h/2+fz(z)*.33);X+=ws[i]+4})}

