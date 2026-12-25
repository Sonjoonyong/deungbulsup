/* 땅과 발판: 한 번만 그려 두고 옮겨 써요 */
const CH=1200,GT=60,GD=420,PX=touch?1:1.5;
const chunks=[],platArt=[];
/* 땅속은 몇 뼘만 보이고 그 아래는 어둠이에요. 화면의 눈길이 땅 위에 머물러요 */
const DARK=['#020a0e','#020a0e','#05030f','#070406'];
function bury(g,x0){const c=DARK[land.zone];g.save();g.globalCompositeOperation='source-atop';for(let x=x0;x<x0+CH;x+=12){const y=ground(x),d=g.createLinearGradient(0,y+6,0,y+165);d.addColorStop(0,c+'00');d.addColorStop(.35,c+'90');d.addColorStop(1,c+'f6');g.fillStyle=d;g.fillRect(x,Math.floor(y),12,GD)}g.restore()}
const paintChunk=i=>{const c=mk(CH*PX,(GT+GD)*PX),g=c.getContext('2d'),r=rngOf(50+i+land.seed%9973),x0=i*CH;g.scale(PX,PX);g.translate(-x0,GT);if(SOIL[land.zone]||SOILS[land.zone]){g.lineCap=g.lineJoin='round';(SOILS[land.zone]||soilChunk)(g,x0,land.zone,50+i+land.seed%9973);return c}
  g.beginPath();g.moveTo(x0-10,GD);for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x));g.lineTo(x0+CH+10,GD);g.closePath();
  const d=g.createLinearGradient(0,-40,0,300);d.addColorStop(0,'#1c6a62');d.addColorStop(.16,'#0d4148');d.addColorStop(1,'#052028');g.fillStyle=d;g.fill();
  g.save();g.clip();for(let k=0;k<60;k++){const x=x0+r()*CH,y=ground(x)+30+r()*240;g.fillStyle=r()<.5?'#0a343d':'#11505266';g.beginPath();g.ellipse(x,y,14+r()*46,6+r()*15,(r()-.5)*.5,0,TAU);g.fill()}
  for(let k=0;k<9;k++){const x=x0+r()*CH;g.strokeStyle='#07282f';g.lineWidth=5+r()*8;g.beginPath();g.moveTo(x,ground(x)+8);g.bezierCurveTo(x+30,ground(x)+60,x-40,120,x+(r()-.5)*160,240);g.stroke()}buried(g,x0,land.camp?0:1,50+i+land.seed%9973);g.restore();
  // 불규칙한 암반과 뿌리 사이로 비치는 작은 광맥
  const stoneR=rngOf(501+i+land.seed%9973);
  for(let k=0;k<50;k++){
    const x=x0+29+stoneR()*(CH-58),s=8+stoneR()*18,y=ground(x)+24+stoneR()*115;
    g.save();g.translate(x,y);g.scale(s,s*.48);
    ink(g,'M-1 0L-.64 -.67 .2 -.85 1 -.2 .73 .55-.1 .8-.9 .38Z','#06263283');
    ink(g,'M-1 0L-.64 -.67 .2 -.85 1 -.2 .05 -.34Z','#44837b4a');g.restore()
  }
  for(let k=0;k<48;k++){
    const x=x0+16+stoneR()*(CH-32),y=ground(x);
    moss(g,x,y+5,26,stoneR);
    if(k%4===0)sprig(g,x,y+2,Math.min(32,Math.max(8,GT+y-8)),stoneR()*1.8-.9,'#187767','#4ebf91');
    if(k%3===0){const Y=y+16+stoneR()*21;shine(g,'#56decb',x,Y,17,.38);oval(g,x,Y,1.6,2.8,'#95dbbb',.42)}
  }
  bury(g,x0);g.strokeStyle='#8fe6bd90';g.lineWidth=1.8;g.beginPath();for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x)+1);g.stroke();
  for(let x=x0;x<x0+CH;x+=5){const h=5+r()*15,l=(r()-.5)*12;g.strokeStyle=r()<.35?'#9cf0c4':r()<.5?'#3aa889':'#1f7f74';g.lineWidth=1.8;g.beginPath();g.moveTo(x,ground(x)+3);g.quadraticCurveTo(x+l*.3,ground(x)-h*.6,x+l,ground(x)-h);g.stroke()}
  for(let k=0;k<13;k++){const x=x0+r()*CH,y=ground(x)+3,s=16+r()*24;if(land.camp&&Math.abs(x-TX)<230)continue;g.strokeStyle='#2c9583';g.lineWidth=2;for(let j=-3;j<=3;j++){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+j*s*.24,y-s,x+j*s*.52,y-s*(.8-Math.abs(j)*.14));g.stroke()}}
  return c};
const paintPlat=(p,i)=>{const c=mk((p.w+80)*PX,150*PX),g=c.getContext('2d'),r=rngOf(90+i),w=p.w;g.scale(PX,PX);g.translate(40+w/2,40);if(PLATS[land.zone]){g.lineCap=g.lineJoin='round';PLATS[land.zone](g,w,p.k,r,i);return relief(c,PX,LANDS[land.zone].plat)}
  if(p.k==='m'){g.fillStyle='#22363a';g.beginPath();g.moveTo(-13,6);g.quadraticCurveTo(-9,60,-20,108);g.lineTo(20,108);g.quadraticCurveTo(9,60,13,6);g.fill();
    const d=g.createLinearGradient(0,-16,0,34);d.addColorStop(0,'#a8604e');d.addColorStop(.5,'#5e2c38');d.addColorStop(1,'#2a1420');g.fillStyle=d;g.beginPath();g.moveTo(-w/2,26);g.bezierCurveTo(-w/2,-12,w/2,-12,w/2,26);g.quadraticCurveTo(0,40,-w/2,26);g.fill();
    g.fillStyle='#e8b89066';for(let k=0;k<17;k++){const u=(r()-.5)*.8;g.beginPath();g.ellipse(u*w,6+Math.abs(u)*20+r()*8,1.4+r()*3.4,.8+r()*1.7,0,0,TAU);g.fill()}g.strokeStyle='#ffd9b0aa';g.lineWidth=1.3;g.beginPath();g.moveTo(-w/2+4,20);g.bezierCurveTo(-w*.42,-10,w*.2,-12,w*.34,2);g.stroke()}
  else{const d=g.createLinearGradient(0,0,0,40);d.addColorStop(0,'#1f6e64');d.addColorStop(1,'#07303a');g.fillStyle=d;g.beginPath();g.moveTo(-w/2-8,2);g.quadraticCurveTo(0,-4,w/2+8,2);g.bezierCurveTo(w/2,24,w*.2,30,0,34);g.bezierCurveTo(-w*.25,32,-w/2,22,-w/2-8,2);g.fill();
    g.strokeStyle='#8fe6bd';g.lineWidth=3;g.beginPath();g.moveTo(-w/2-7,2);g.quadraticCurveTo(0,-4,w/2+7,2);g.stroke();
    for(let x=-w/2;x<w/2;x+=5){const h=4+r()*10;g.strokeStyle=r()<.4?'#9cf0c4':'#2f9c83';g.lineWidth=1.7;g.beginPath();g.moveTo(x,1);g.lineTo(x+(r()-.5)*8,-h);g.stroke()}
    for(let k=0;k<6;k++){const x=(r()-.5)*w*.9,L=20+r()*62;g.strokeStyle='#1f7b72';g.lineWidth=2;g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+6,20+L*.5,x-2,20+L);g.stroke();g.fillStyle='#2f9c83';for(let q=.35;q<=1;q+=.22){g.beginPath();g.ellipse(x+3,20+L*q,5,2.4,.7,0,TAU);g.fill()}}}
  if(p.k==='m'){
    const base=g.createLinearGradient(-13,0,14,0);
    base.addColorStop(0,'#1c2c30');base.addColorStop(.42,'#7d7058');base.addColorStop(1,'#1f2a2c');
    ink(g,'M-12 32Q-7 59 -19 105H19Q7 59 12 32Z',base);
    ink(g,'M-26 42Q-16 28 -14 26H14Q16 28 26 42Q0 36 -26 42','#8a5a48');
    g.beginPath();g.ellipse(0,26,w*.48,7.6,0,0,Math.PI);g.strokeStyle='#ffd294';g.lineWidth=2.2;g.stroke();
    for(let k=-4;k<=4;k++){g.beginPath();g.moveTo(k*w*.104,27);g.lineTo(k*3,32);g.lineWidth=1;g.stroke()}
    shine(g,'#ffb070',0,28,60,.8);brush(g,c.width,c.height,.7,PX*.5)
  }else{
    for(const s of [-1,1])sprig(g,s*(w*.5-13),1,24,s*.68,'#368874','#92e2b1');
    moss(g,0,3,w,r);
    ink(g,'M-20 18Q0 32 20 18M-27 15L-24 16M24 16L27 15',null,'#80d7bc',1.4);
    ink(g,'M0 8L5 16 0 24-5 16Z','#ffe1a0','#285558',1);
    shine(g,'#ffe2a0',0,16,23,.6)
  }
  return dye(c,land.zone)};
/* 맵이 바뀔 때 땅과 발판을 다시 그려요. 큰 나무 숲은 늘 같으니 그려 둔 것을 다시 써요 */
let campArt=null;
/* 떠나기 직전에 미리 그려 둔 다음 방의 땅 */
let ahead=null;
const landKey=()=>[land.seed,land.w,land.zone,land.arena]+'';
function takeAhead(){const a=ahead;ahead=null;if(!a)return;const ok=a.key===landKey();for(const[to,from]of[[chunks,a.chunks],[platArt,a.plats]])from.forEach((c,i)=>{if(!c)return;if(ok)to[i]=c;else c.width=0})}
const chunkAt=i=>chunks[i]??=paintChunk(i),platAt=i=>platArt[i]??=paintPlat(plats[i],i);
function paintLand(first){
  if(!land.camp)bakeUp(0); // 지역 배경은 큰 나무의 숲 위에 그려요
  zoneForest(land.zone);
  if(campArt&&chunks[0]!==campArt[0][0])for(const c of[...chunks,...platArt])if(c)c.width=0; // 지난 방의 그림은 메모리를 바로 비워요. 휴대폰 브라우저는 늦게 치워요
  if(land.camp&&campArt){chunks.splice(0,9,...campArt[0]);platArt.splice(0,99,...campArt[1]);return}
  /* 싸우는 방은 자리만 비워 두고, 화면에 보이는 것부터 그려요. 나머지는 js/warm.js가 한 장에 하나씩 채워요 */
  chunks.splice(0,9,...Array(Math.ceil(W/CH)).fill(null));platArt.splice(0,99,...plats.map(()=>null));takeAhead();if(!land.camp)return;
  /* 처음 켤 때는 인트로 동안 한 조각씩. 그 사이에 다른 숲으로 갔으면 돌아올 때 한꺼번에 그려요 */
  const all=[...chunks.map((_,i)=>()=>chunkAt(i)),...plats.map((_,i)=>()=>platAt(i)),()=>{campArt=[[...chunks],[...platArt]]}];
  for(const f of all)if(first)bakeSoon(0,()=>{if(land.camp&&!campArt)f()});else f();
}
paintLand(true);

/* 등불 나무 */
const lamps=(()=>{const r=rngOf(77),o=[];while(o.length<40){const a=r()*TAU,d=Math.sqrt(r()),x=Math.cos(a)*d*330,y=-560+Math.sin(a)*d*190;if(o.every(q=>Math.hypot(q.x-x,q.y-y)>46)&&!(Math.abs(x)<40&&y>-470))o.push({x,y,on:0})}
  return o.sort((a,b)=>Math.hypot(a.x,a.y+430)-Math.hypot(b.x,b.y+430))})();
const treeArt=mk(960*PX,900*PX);
bakeSoon(0,function*(){const c=treeArt,g=c.getContext('2d'),r=rngOf(12);g.scale(PX,PX);g.translate(480,860);
  const tuft=(n,dark)=>{for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r()),x=Math.cos(a)*d*400,y=-565+Math.sin(a)*d*225,up=clamp((-y-380)/400,0,1);g.fillStyle=dark?mix('#08303a','#114c4e',up):mix('#1c6660','#7fc49a',up*r()+up*.1);
    g.beginPath();g.ellipse(x,y,dark?34+r()*30:9+r()*13,dark?20+r()*16:4+r()*6,(r()-.5)*1.4,0,TAU);g.fill()}};
  tuft(150,1);
  const wood=g.createLinearGradient(-90,0,100,0);wood.addColorStop(0,'#6fae94');wood.addColorStop(.22,'#2c6660');wood.addColorStop(1,'#082a33');
  g.strokeStyle=wood;g.lineCap='round';
  [[-20,-330,-190,-430,-300,-560,34],[10,-350,60,-480,20,-690,38],[30,-320,190,-420,290,-540,32],[-10,-380,-90,-520,-150,-680,24],[20,-380,130,-520,180,-690,22]].forEach(([a,b,cx,cy,x,y,w])=>{for(let t=0;t<1;t+=.03){const q=1-t;g.lineWidth=w*(1-t*.8);g.beginPath();const P=u=>[(1-u)**2*a+2*(1-u)*u*cx+u*u*x,(1-u)**2*b+2*(1-u)*u*cy+u*u*y];g.moveTo(...P(t));g.lineTo(...P(t+.035));g.stroke()}});
  g.fillStyle=wood;g.beginPath();g.moveTo(-210,26);g.bezierCurveTo(-110,0,-86,-70,-72,-190);g.bezierCurveTo(-64,-270,-62,-330,-40,-400);g.lineTo(52,-400);g.bezierCurveTo(66,-320,64,-250,78,-180);g.bezierCurveTo(92,-70,120,-4,230,26);g.closePath();g.fill();
  g.strokeStyle='#0b3a4488';g.lineWidth=4;for(let i=0;i<9;i++){const x=-60+i*15;g.beginPath();g.moveTo(x*1.7,16);g.bezierCurveTo(x,-80,x*1.1,-200,x*.6,-380);g.stroke()}
  g.fillStyle='#06262f';g.beginPath();g.moveTo(-34,-70);g.bezierCurveTo(-46,-150,-20,-196,4,-200);g.bezierCurveTo(34,-190,48,-140,36,-70);g.quadraticCurveTo(0,-52,-34,-70);g.fill();
  // 나무 속 등불과 뿌리. 좌우 반전으로 문양을 한 번만 그린다.
  const bark=rngOf(747);
  for(const s of [-1,1]){
    g.save();g.scale(s,1);
    ink(g,'M8 -8Q82 -45 68 -177Q98 -59 208 8Q100 -18 8 -8','#18464a','#53877a',2);
    ink(g,'M57 -46Q110 -65 156 -9Q133 -20 42 -10Z','#165550','#75bb91',2.5);
    ink(g,'M0 -220C70 -182 74 -36 0 -40M0 -233Q74 -177 50 -95',null,'#163c40',8);
    ink(g,'M0 -215C62 -168 62 -43 0 -43M0 -231Q69 -185 53 -124',null,'#d8c47a',2);
    ink(g,'M5 -57Q72 -103 4 -201',null,'#87be90',2);
    for(let j=0;j<6;j++)sprig(g,77+j*16,-24+j*4,19+bark()*28,.36+bark()*.9,'#317b63','#86cc91');
    for(let j=0;j<5;j++)oval(g,52-j*2,-97-j*15,8,3,'#dbd69a',-.76);
    g.restore()
  }
  ink(g,'M0 -215V-169M-11 -162L0 -184 11 -162',null,'#f8d484',2);
  shine(g,'#ffb34c',0,-131,112,.75);
  g.drawImage(lanternArt,-24,-166,48,70);
  ink(g,'M0 -255L7 -239 0 -224-7 -239Z M0 -63L6 -52 0 -39-6 -52Z','#ffdb8d','#875c38');
  for(const q of lamps){
    g.strokeStyle='#0a3736b0';g.lineWidth=1.6;g.beginPath();g.moveTo(q.x,q.y-76);g.lineTo(q.x,q.y-8);g.stroke()
  }
  yield;tuft(305,0);yield;g.setTransform(1,0,0,1,0,0);relief(c,PX,{gray:.3,dark:'#7d86a4'});g.setTransform(PX,0,0,PX,480*PX,860*PX);shine(g,'#ffb34c',0,-131,112,.75);g.drawImage(lanternArt,-24,-166,48,70)});

