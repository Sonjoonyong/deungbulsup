/* ===== 새 지역 다섯의 배경과 땅 =====
   4 안개 호수, 5 가시덤불 성, 6 수정 동굴, 7 서리 숲, 8 별이 지는 언덕.
   art-zones.js의 표에 지역마다 한 줄씩 더하고, 층(LAYERS), 땅(SOILS), 발판(PLATS), 풍경(PROPS), 맨 앞(FRONT)을 그려요.
   모두 방에 들어갈 때 한 번만 그려요. 파일을 읽을 때는 아무것도 그리지 않아요. */
const LANDS={
  4:{sun:'#eef6ff',ray:'214,236,255',fog:'#c3d3d0',fogA:1,mote:['#ffe9b8','#cfeaff'],sky:[[0,'#0c181f'],[.16,'#233f4a'],[.32,'#5d828b'],[.45,'#a9c2bf'],[.56,'#e6eadb'],[1,'#e6eadb']],
    wash:[['#8aa5ac','#dde5da',.68],['#4a6974','#97b3b4',.7],['#213b45','#50707a',.7],['#071318','#172f38',.76]],
    dark:'#030a12',mood:[.84,.86,.92],cool:'#a9dcf2',deep:{band:['#122c3c','#1d4456'],hole:'#050f18',rim:'#5f92a8',bone:'#a9c0c4',dim:'#254c60',glow:'#8fd8ff'},bury:['boat','fish','jars','shell','fish','lantern'],
    herb:['#f2fbff','#d9ecff','#6fa0e0','#a9ccff'],light:[['#9ab8d8',.34,0],['#1a4a6a',.55,1]],frame:['#0f2230','#5a6f78','#cfe6ea'],plat:{dark:'#66758c'}},
  5:{sun:'#fff0b8',ray:'255,238,176',fog:'#b8ad72',fogA:.62,mote:['#ffe6a0','#d8e0a0'],sky:[[0,'#0a0f0e'],[.16,'#1f2c26'],[.32,'#596440'],[.45,'#a89f5e'],[.57,'#e6d898'],[1,'#e6d898']],
    wash:[['#767c52','#cabd80',.6],['#3d4a39','#80805a',.68],['#1f2a24','#455040',.7],['#080d0b','#18211b',.76]],
    dark:'#060a08',mood:[.98,.88,.8],cool:'#e6e0a0',deep:{band:['#20281f','#363d2c'],hole:'#0a0e0a',rim:'#8a8a62',bone:'#b9b48c',dim:'#4a5238',glow:'#ffe08a'},bury:['sword','helm','roots','jars','sword','lantern'],
    herb:['#fffbe6','#fff0c4','#c2a24a','#ffe6a0'],light:[['#c9a03a',.34,0],['#3a4a1a',.6,1]],frame:['#12160f','#5b5f48','#d9cf9a'],plat:{dark:'#6a7066'}},
  6:{sun:'#9ff6ff',ray:'150,240,255',fog:'#4f9fc4',fogA:.7,mote:['#a9f8ff','#ffb8f0'],sky:[[0,'#03051a'],[.16,'#0a1440'],[.32,'#17407a'],[.45,'#3a97b8'],[.57,'#a9f0ea'],[1,'#a9f0ea']],
    wash:[['#3b78b0','#9fe8ee',.5],['#1d3b7c','#4596c4',.54],['#121c4e','#2a568f',.58],['#05081e','#111c46',.72]],
    dark:'#03051a',mood:[.8,.86,.98],cool:'#8ff2ff',deep:{band:['#0c1540','#1a2c66'],hole:'#040720',rim:'#4f86d0',bone:'#9fb8e0',dim:'#25407c',glow:'#7ff5ff'},bury:['geode','crystal','lantern','geode','shell','jars'],
    herb:['#f0ffff','#c9fff8','#2fc0c8','#8ff6f0'],light:[['#b04a9a',.3,0],['#0a4a8a',.6,1]],frame:['#070b2a','#2f4f98','#a9f4ff'],plat:{dark:'#5a68a0',lit:'#e6ffff',gray:.1}},
  7:{fall:3.4,sun:'#fff6e6',ray:'240,246,255',fog:'#f6e9e4',fogA:.9,mote:['#ffffff','#e6f2ff'],sky:[[0,'#5d7298'],[.16,'#93a8c6'],[.32,'#ccd3de'],[.45,'#f6dfd2'],[.57,'#ffe9d2'],[1,'#ffe9d2']],
    wash:[['#b3c1d8','#fbeee6',.62],['#8296b8','#e0e2ec',.52],['#465a82','#a9b6d0',.46],['#1c2740','#44557a',.6]],
    dark:'#0a1426',mood:[1.24,1.02,.97],cool:'#e6f4ff',deep:{band:['#1d2f4c','#304a6e'],hole:'#0a1426',rim:'#8fb0d0',bone:'#c9d6e0',dim:'#3f5a80',glow:'#bfe6ff'},bury:['ribs','icelamp','shell','den','icelamp','skull'],
    herb:['#ffffff','#e2f6ff','#7fb0dc','#cfeeff'],light:[['#e08a78',.26,0],['#4a6a9a',.5,1]],frame:['#16243c','#5a7aa0','#ffffff'],plat:{dark:'#8a9ac0',lit:'#ffffff',gray:.1}},
  8:{fall:.7,sun:'#ffdf9a',ray:'30,34,50',fog:'#b09a78',fogA:.6,mote:['#ffe6a0','#cfdcff'],sky:[[0,'#02040f'],[.18,'#081638'],[.32,'#1f3a6c'],[.42,'#6f7f94'],[.5,'#dcb878'],[.6,'#ffe2a0'],[1,'#ffe2a0']],
    wash:[['#4f5c84','#d9b67c',.6],['#26356a','#97835f',.62],['#121d48','#54496a',.64],['#040818','#1a1c36',.76]],
    dark:'#03050f',mood:[1.18,.93,.88],cool:'#ffe6a8',deep:{band:['#0d1634','#1d2a54'],hole:'#040716',rim:'#5f78b0',bone:'#a9b4d0',dim:'#2b3c6c',glow:'#ffe08a'},bury:['starbit','dial','shell','starbit','lantern','ribs'],
    herb:['#fffdf0','#fff0b8','#6f8fd8','#ffe9a8'],light:[['#d0a040',.28,0],['#24489a',.5,1]],frame:['#070c22','#3a4c84','#ffe08a'],plat:{dark:'#66749c'}}};
for(const z in LANDS){const L=LANDS[z];SCENE[z]=L;SKIES[z]=L.sky;WASH[z]=L.wash;DARK[z]=L.dark;MOOD[z]=L.mood;COOL[z]=L.cool;DEEP[z]=L.deep;BURY[z]=L.bury;ROOMLIGHT[z]=[null,...L.light];FRAME[z]=L.frame;HERB[z]=L.herb[3];herbArts[z]=herbOf(...L.herb)}
/* 하늘에 뜬 것. 처음 볼 때 그려요 */
const ORBS={},orbNow={};
for(const z of[4,5,6,7,8])Object.defineProperty(orbArt,z,{get:()=>omen('moon')?moonTile():ORBS[z]&&(orbNow[z]??=ORBS[z]())});

/* ----- 여러 지역이 함께 쓰는 붓 ----- */
/* 점들을 부드럽게 잇는 줄기. 갈수록 가늘어져요. each(x,y,각도,굵기,0~1)로 가시나 잎을 달아요 */
function stem(q,P,w0,w1,c,lit,each,gap=1.7){
  const n=P.length-1,at=u=>{const s=Math.min(n-1e-6,u*n),i=s|0,t=s-i,a=P[Math.max(0,i-1)],b=P[i],e=P[i+1],f=P[Math.min(n,i+2)];return[0,1].map(k=>.5*(2*b[k]+(e[k]-a[k])*t+(2*a[k]-5*b[k]+4*e[k]-f[k])*t*t+(3*b[k]-a[k]-3*e[k]+f[k])*t*t*t))};
  const N=n*10,A=[],B=[],H=[];let far=0,px,py;
  for(let i=0;i<=N;i++){const u=i/N,[x,y]=at(u),[X,Y]=at(Math.min(1,u+.01)),[x2,y2]=at(Math.max(0,u-.01)),a=Math.atan2(Y-y2,X-x2),w=lerp(w0,w1,u),nx=-Math.sin(a),ny=Math.cos(a);A.push([x+nx*w,y+ny*w]);B.push([x-nx*w,y-ny*w]);H.push([x-nx*w*.5,y-ny*w*.5]);
    if(i){far+=Math.hypot(x-px,y-py);if(each&&far>w*gap*2){far=0;each(x,y,a,w,u)}}px=x;py=y}
  const f=v=>v[0].toFixed(1)+' '+v[1].toFixed(1);ink(q,'M'+A.map(f).join('L')+'L'+B.reverse().map(f).join('L')+'Z',c);if(lit)ink(q,'M'+H.map(f).join('L'),null,lit,Math.max(1,w1*.4))}
/* 가시: 줄기 양쪽에 번갈아 */
const thorns=(q,c,r,k=1)=>{let s=1;return(x,y,a,w,u)=>{s=-s;const l=w*(1.5+r()*1.1)*k+3,A=a+s*(1.2+r()*.3),bx=x-Math.sin(a)*s*-w*.7,by=y+Math.cos(a)*s*w*.7;ink(q,`M${bx-Math.cos(a)*w*.5} ${by-Math.sin(a)*w*.5}Q${bx+Math.cos(A)*l*.4} ${by+Math.sin(A)*l*.4} ${bx+Math.cos(A)*l} ${by+Math.sin(A)*l}Q${bx+Math.cos(A)*l*.3+Math.cos(a)*w*.3} ${by+Math.sin(A)*l*.3+Math.sin(a)*w*.3} ${bx+Math.cos(a)*w*.6} ${by+Math.sin(a)*w*.6}Z`,c)}};
/* 새 땅의 밑칠: 모양, 덩어리, 돌, 묻힌 것 */
function soilBase(g,x0,z,seed,c,rock,deep){const r=rngOf(seed);
  g.beginPath();g.moveTo(x0-10,GD);for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x));g.lineTo(x0+CH+10,GD);g.closePath();const d=g.createLinearGradient(0,-40,0,300);d.addColorStop(0,c[0]);d.addColorStop(.2,c[1]);d.addColorStop(1,c[2]);g.fillStyle=d;g.fill();g.save();g.clip();
  for(let k=0;k<50;k++){const x=x0+62+r()*(CH-124);oval(g,x,ground(x)+30+r()*240,14+r()*46,6+r()*15,c[3+(r()<.5?1:0)],(r()-.5)*.5)}
  for(let k=0;k<34;k++){const x=x0+29+r()*(CH-58),w=8+r()*20;g.save();g.translate(x,ground(x)+26+r()*150);g.scale(w,w*.5);ink(g,'M-1 0L-.64 -.67 .2 -.85 1 -.2 .73 .55-.1 .8-.9 .38Z',rock[0]);ink(g,'M-1 0L-.64 -.67 .2 -.85 1 -.2 .05 -.34Z',rock[1]);g.restore()}
  deep?.(r);buried(g,x0,z,seed);g.restore();return r}
const rimLine=(g,x0,c,w=1.8,dy=1)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=x0-10;x<=x0+CH+10;x+=8)g.lineTo(x,ground(x)+dy);g.stroke()};
const blades=(g,x0,r,step,h0,h1,cs,lean=12)=>{for(let x=x0;x<x0+CH;x+=step){const h=h0+r()*h1,l=(r()-.5)*lean,y=ground(x);g.strokeStyle=cs[r()*cs.length|0];g.lineWidth=1.7;g.beginPath();g.moveTo(x,y+3);g.quadraticCurveTo(x+l*.3,y-h*.6,x+l,y-h);g.stroke()}};
/* 통통 튀는 버섯은 어디서나 같은 모양이에요. [갓 위, 갓 아래, 테, 기둥, 빛] */
function bouncer(g,w,r,[a,b,rim,st,gl],top){
  ink(g,'M-12 30Q-7 59 -19 105H19Q7 59 12 30Z',grad(g,30,105,st,'#10161c'),'#0a1014',2);ink(g,'M-26 42Q-16 28 -14 26H14Q16 28 26 42Q0 36 -26 42',st);
  ink(g,`M${-w/2} 26C${-w/2} -12 ${w/2} -12 ${w/2} 26Q0 40 ${-w/2} 26Z`,grad(g,-14,34,a,b),'#0a1014',2.4);for(let k=-6;k<=6;k++)ink(g,`M${k*w*.072} ${27+(36-k*k)*.12}L${k*2.6} 34`,null,rim+'88',1);
  for(let k=0;k<11;k++){const u=(r()-.5)*.76,s=1.6+r()*3.6;oval(g,u*w,4+Math.abs(u)*22+r()*6,s*1.3,s*.8,rim+'99')}ink(g,`M${-w*.46} 18C${-w*.4} -8 ${w*.16} -10 ${w*.34} 3`,null,rim,1.6);top?.();shine(g,gl,0,26,58,.7)}
Object.assign(BURIED,{
  /* 가라앉은 나룻배 */
  boat(q,c){ink(q,'M-92 -20Q-60 22 0 24Q60 22 96 -26L84 -28Q40 -8 -4 -8T-82 -22Z',c.dim,c.hole,3);ink(q,'M-84 -14Q-40 6 0 7T88 -18M-66 2Q-30 15 4 15T70 -2',null,c.hole,2);for(const x of[-52,-18,18,52])ink(q,`M${x} ${-10-Math.abs(x)*.08}V${20-Math.abs(x)*.16}`,null,c.rim,2.6);ink(q,'M10 -8L26 -66 32 -64 18 -8Z',c.bone,c.hole,2.4);ink(q,'M28 -60Q56 -50 50 -22L22 -20Z',c.dim,c.hole,2)},
  /* 물고기 뼈 */
  fish(q,c){ink(q,'M-70 0Q-10 -8 52 0',null,c.hole,8);ink(q,'M-70 0Q-10 -8 52 0',null,c.bone,4);for(let i=0;i<9;i++){const x=-52+i*11,h=8+Math.sin((i+1)/10*Math.PI)*17;ink(q,`M${x} -3L${x-7} ${-h}M${x} 0L${x-7} ${h*.9}`,null,c.bone,2.6)}ink(q,'M46 -16Q78 -16 88 2Q72 18 46 14Q54 0 46 -16Z',c.bone,c.hole,2.6);oval(q,68,-3,5,5,c.hole);ink(q,'M-68 0L-94 -18Q-84 0 -92 17Z',c.bone,c.hole,2.2)},
  /* 땅에 꽂힌 칼 */
  sword(q,c){q.rotate(.5);ink(q,'M-7 -20L-6 48 0 62 6 48 7 -20Z',c.bone,c.hole,3);ink(q,'M0 -16V50',null,c.dim,2.4);ink(q,'M-28 -28Q0 -18 28 -28L30 -18Q0 -10 -30 -18Z',c.dim,c.hole,2.6);ink(q,'M-5 -26V-54H5V-26Z',c.dim,c.hole,2.4);oval(q,0,-60,8,8,c.hole);oval(q,0,-60,5.5,5.5,c.glow)},
  /* 버려진 투구 */
  helm(q,c){ink(q,'M-34 30Q-42 -34 0 -40Q42 -34 34 30L18 36 14 6H-14L-18 36Z',c.dim,c.hole,3);ink(q,'M-34 -2Q0 -14 34 -2V10Q0 -2 -34 10Z',c.hole);ink(q,'M0 -40V-8',null,c.rim,4);ink(q,'M-28 -10Q-26 -30 -6 -34',null,c.rim,2.4);ink(q,'M4 -40Q30 -70 48 -46Q28 -46 12 -34Z',c.bone,c.hole,2.4)}});

/* ===== 4 안개 호수: 멀리 트인 물, 물에 잠긴 마을, 갈대와 연잎 ===== */
/* 물낯: 아래로 갈수록 굵어지는 가로 물결 */
function water(q,y0,c0,c1,lit,r,n){ink(q,`M0 ${y0}H${LW}V${LH}H0Z`,grad(q,y0,BASE+20,c0,c1));for(let i=0;i<n;i++){const u=r(),y=y0+3+u*u*(BASE-y0),x=r()*LW,w=(20+r()*120)*(.4+u);q.globalAlpha=.25+.5*r();wrap(x,X=>ink(q,`M${X-w} ${y}Q${X} ${y-1.6-u*2} ${X+w} ${y}Q${X} ${y+1.4+u*2} ${X-w} ${y}Z`,lit))}q.globalAlpha=1}
/* 물에 비친 모습은 뒤집어서 흐리게 */
const mirror=(q,x,y,f,a=.34)=>{q.save();q.translate(x,y);f();q.scale(1,-.62);q.globalAlpha*=a;f();q.restore()};
/* 부들 무더기 */
function reeds(q,x,y,h,n,r,c,lit,cat='#6a4a34'){
  for(let i=0;i<n;i++){const o=(i-(n-1)/2)*h*.045+(r()-.5)*h*.05,H=h*(.62+r()*.42),l=(r()-.5)*.5+o/h*1.4,X=x+o+l*H*.7,Y=y-H*(1-Math.abs(l)*.2),w=Math.max(1.2,H*.017),e=i%3===0;
    ink(q,`M${x+o-w} ${y+6}Q${x+o+l*H*.1} ${y-H*.62} ${X} ${Y}Q${x+o+l*H*.16+w} ${y-H*.55} ${x+o+w*1.4} ${y+6}Z`,i%2?c:lit);
    if(e){const a=Math.atan2(l*.9,1);q.save();q.translate(X,Y);q.rotate(a);ink(q,`M0 4V${-H*.17}`,null,c,w*.8);oval(q,0,-H*.045,w*1.5,H*.062,cat);oval(q,-w*.6,-H*.05,w*.45,H*.045,lit);q.restore()}}}
/* 물 위로 솟은 연잎과 연밥 */
function lotus(q,x,y,h,w,r,c,lit,pod){const l=(r()-.5)*h*.3,X=x+l,Y=y-h;ink(q,`M${x-2} ${y+6}Q${x+l*.1} ${y-h*.5} ${X} ${Y}`,null,c,Math.max(1.6,w*.05));
  if(pod){ink(q,`M${X-w*.24} ${Y-w*.2}Q${X-w*.16} ${Y+w*.1} ${X} ${Y+w*.14}Q${X+w*.16} ${Y+w*.1} ${X+w*.24} ${Y-w*.2}Q${X} ${Y-w*.3} ${X-w*.24} ${Y-w*.2}Z`,c);oval(q,X,Y-w*.2,w*.24,w*.07,lit);return}
  const t=(r()-.5)*.4;q.save();q.translate(X,Y);q.rotate(t);ink(q,`M${-w} ${w*.1}Q${-w*.8} ${-w*.34} ${-w*.1} ${-w*.26}Q${w*.7} ${-w*.42} ${w} ${w*.06}Q${w*.72} ${w*.2} ${w*.5} ${w*.1}Q${w*.2} ${w*.26} ${-w*.1} ${w*.12}Q${-w*.5} ${w*.28} ${-w} ${w*.1}Z`,c);ink(q,`M${-w*.94} ${w*.04}Q${-w*.7} ${-w*.3} ${-w*.1} ${-w*.22}Q${w*.6} ${-w*.36} ${w*.92} 0`,null,lit,Math.max(1.2,w*.035));for(const k of[-.7,-.36,.1,.5,.8])ink(q,`M0 ${-w*.02}Q${k*w*.5} ${-w*.12} ${k*w} ${w*(.02+(k>0?-.02:.04))}`,null,lit+'88',Math.max(.8,w*.02));q.restore()}
/* 물에 잠긴 집: 지붕과 창만 물 위에 있어요 */
function drowned(q,x,y,s,k,c){const w=52*s,h=46*s,t=k?.06:-.05;mirror(q,x,y,()=>{q.rotate(t);ink(q,`M${-w} 12V${-h*.5}H${w}V12Z`,c.wall);ink(q,`M${-w*1.24} ${-h*.42}L${-w*.62} ${-h*1.5}H${w*.62}L${w*1.24} ${-h*.42}Z`,c.roof);for(let i=1;i<4;i++)ink(q,`M${-w*(1.24-i*.155)} ${-h*(.42+i*.27)}H${w*(1.24-i*.155)}`,null,c.line,1.6*s);ink(q,`M${-w*.62} ${-h*1.5}H${w*.62}`,null,c.lit,3*s);ink(q,`M${w*.2} ${-h*1.4}V${-h*2}H${w*.44}V${-h*1.4}Z`,c.wall)})}
function steeple(q,x,y,s,c){mirror(q,x,y,()=>{q.rotate(.05);ink(q,`M${-24*s} 14V${-120*s}H${24*s}V14Z`,c.wall);ink(q,`M${-31*s} ${-118*s}L0 ${-232*s} ${31*s} ${-118*s}Z`,c.roof);ink(q,`M${-31*s} ${-118*s}L0 ${-232*s}`,null,c.lit,2.4*s);ink(q,`M${-12*s} ${-62*s}V${-92*s}Q0 ${-110*s} ${12*s} ${-92*s}V${-62*s}Z`,c.line);ink(q,`M0 ${-232*s}V${-254*s}M${-7*s} ${-246*s}H${7*s}`,null,c.roof,2.6*s)})}
/* 부서진 나루 */
function pier(q,x,y,n,c,r){const L=[];for(let i=0;i<n;i++)L.push([i*56+(r()-.5)*8,46+r()*22,(r()-.5)*.1]);for(const[d,h,a]of L){q.save();q.translate(x+d,y);q.rotate(a);ink(q,`M-5 30V${-h}H5V30Z`,c.wall);ink(q,`M-5 30V${-h}`,null,c.lit,1.8);oval(q,0,-h,5,2,c.lit);q.restore()}
  for(let i=0;i<n-1;i++){if(i===2)continue;ink(q,`M${x+i*56-6} ${y-30}L${x+i*56+60} ${y-28+(i%2)*3}V${y-21}L${x+i*56-6} ${y-22}Z`,c.roof);ink(q,`M${x+i*56-6} ${y-30}L${x+i*56+60} ${y-28+(i%2)*3}`,null,c.lit,1.8)}return L}
function lakeLayer(q,i){const r=rngOf(1204+i*31);
  if(i===0){for(const[h,s,c]of[[150,1,'#7f9fb4'],[96,4,'#a3c0cc']]){q.fillStyle=c;q.beginPath();q.moveTo(0,LH);for(let x=0;x<=LW;x+=12){const u=x/LW*TAU;q.lineTo(x,BASE-24-h*(.42+.3*Math.sin(u*2+s)+.17*Math.sin(u*5+s*2)+.06*Math.sin(u*13+s)))}q.lineTo(LW,LH);q.fill()}
    for(let k=0;k<60;k++){const x=r()*LW,h=12+r()*20;wrap(x,X=>ink(q,`M${X-h*.3} ${BASE-22}L${X} ${BASE-22-h} ${X+h*.3} ${BASE-22}Z`,'#86a9ba'))}
    water(q,BASE-26,'#e4efec','#8fb2c0','#ffffff',r,150)}
  if(i===1){const c={wall:'#3f6278',roof:'#2c4a60',line:'#223c50',lit:'#a9ccd6'};water(q,BASE-12,'#a5c4cd','#5f8a9e','#e6f3f2',r,110);
    for(const[x,y,s,k]of[[250,-6,1.05,0],[430,6,1.4,1],[1010,-4,1.1,1],[1560,8,1.45,0]]){drowned(q,x,BASE+y,s,k,c);late.push(['#ffd79a',x+(k?-1:1)*18*s,BASE+y-12*s,30*s,.85],['#ffd79a',x,BASE+y+34*s,34*s,.4])}
    steeple(q,1190,BASE+4,1.25,c);late.push(['#ffd79a',1190,BASE-94,40,.9]);for(const x of[80,640,820,1390])reeds(q,x,BASE+6,80+r()*40,9,r,'#5a8092','#86aab6','#5a7688')}
  if(i===2){const c={wall:'#34566a',roof:'#3f667a',line:'#26465a',lit:'#8fb8c4'};water(q,BASE-10,'#5f8799','#2f5266','#a9cbd2',r,90);
    const L=pier(q,430,BASE+2,7,c,r);for(const j of[1,5]){const[d,h]=L[j],x=430+d,y=BASE+2-h;ink(q,`M${x} ${y+4}V${y-46}Q${x+2} ${y-58} ${x+20} ${y-54}`,null,c.wall,4);late.push(q=>{shine(q,'#ffce85',x+20,y-30,62,.8);q.drawImage(lanternArt,x+10,y-54,20,29);shine(q,'#ffce85',x+20,BASE+26,40,.35)})}
    mirror(q,1130,BASE+8,()=>{ink(q,'M-96 -20Q-66 16 0 17Q66 16 100 -26L88 -27Q40 -8 0 -8T-86 -20Z',c.wall);ink(q,'M-96 -20Q-60 -8 0 -8T100 -26',null,c.lit,2.6);ink(q,'M-34 -8L-26 -92',null,c.line,5);ink(q,'M58 -12L64 -56Q84 -60 86 -46',null,c.line,3.4)},.4);late.push(q=>{shine(q,'#ffce85',1216,BASE-26,48,.8);q.drawImage(lanternArt,1207,BASE-42,17,25)});
    for(const x of[60,300,900,1400,1620,1740])reeds(q,x,BASE+4+r()*10,130+r()*90,13,r,'#2c4c5e','#557c8c','#3a4c54');for(let k=0;k<13;k++){const x=r()*LW,y=BASE+2+r()*30;oval(q,x,y,18+r()*22,4+r()*2,'#3d6a72');ink(q,`M${x-14} ${y-2}Q${x} ${y-5} ${x+16} ${y-1}`,null,'#8fb8b8',1.6)}
    late.push(['#bfeaff',780,BASE+24,120,.5],['#ffd79a',1500,BASE+26,90,.45])}
  if(i===3){hills(q,16,2,'#0d212d','#081722');for(const[x,h,n]of[[40,290,14],[330,210,11],[760,350,16],[1080,200,10],[1290,300,14],[1600,240,12]])wrap(x,X=>reeds(q,X,BASE-6,h,n,rngOf(x+3),'#0c1f2b','#1d3a4a','#1c1712'));
    for(const[x,h,w,p]of[[190,300,86],[250,190,60],[560,240,92],[620,330,40,1],[930,290,80],[1470,310,96],[1545,210,58],[1510,360,38,1],[1740,230,70]])wrap(x,X=>lotus(q,X,BASE-4,h,w,rngOf(x),'#0f2734','#3b6472',p))}}
LAYERS[4]=lakeLayer;
/* 물안개에 번진 낮은 달과 물에 비친 달빛 */
ORBS[4]=()=>tile(340,340,q=>{q.translate(170,170);shine(q,'#eaf5ff',0,0,170,.9);const d=q.createRadialGradient(-20,-22,8,0,0,84);d.addColorStop(0,'#ffffff');d.addColorStop(.6,'#eef6f6');d.addColorStop(1,'#bcd4dd');oval(q,0,0,80,80,d);const r=rngOf(9);for(let i=0;i<11;i++){const a=r()*TAU,e=58*Math.sqrt(r());oval(q,Math.cos(a)*e,Math.sin(a)*e,5+r()*13,4+r()*10,'#a9c4ce44')}for(const[y,w,h]of[[22,112,9],[46,96,7],[-6,86,5]])ink(q,`M${-w} ${y}Q0 ${y-h} ${w} ${y}Q0 ${y+h} ${-w} ${y}Z`,'#c4dbe2aa')});
SOILS[4]=(g,x0,z,seed)=>{
  const r=soilBase(g,x0,z,seed,['#3d5f6b','#1a3543','#07141e','#12303f','#2c566a55'],['#0a1c2899','#7fa5b044'],r=>{ // 땅속에 스민 물방울과 물길
    for(let k=0;k<7;k++){const x=x0+80+r()*(CH-160),y=ground(x)+60+r()*90,w=50+r()*70;ink(g,`M${x-w} ${y}Q${x-w*.4} ${y-9} ${x} ${y-3}T${x+w} ${y}Q${x+w*.3} ${y+11} ${x} ${y+7}T${x-w} ${y}Z`,'#4f97b83a','#9fdcf044',1.4)}
    for(let k=0;k<40;k++){const x=x0+40+r()*(CH-80),y=ground(x)+20+r()*130,s=1.4+r()*3;g.strokeStyle='#a9e2f266';g.lineWidth=1.1;g.beginPath();g.arc(x,y,s,0,TAU);g.stroke()}});
  /* 물가의 자갈, 하늘이 비친 웅덩이 */
  for(let k=0;k<9;k++){const x=x0+90+k*(CH-150)/9+r()*50,w=34+r()*42,y=(ground(x-w*.6)+ground(x+w*.6))/2+4;ink(g,`M${x-w} ${ground(x-w)+3}Q${x} ${y+15} ${x+w} ${ground(x+w)+3}Q${x} ${y-3} ${x-w} ${ground(x-w)+3}Z`,grad(g,y-3,y+12,'#cfe6ea','#5f93a8','#24485a'));ink(g,`M${x-w*.5} ${y+1}Q${x} ${y-1} ${x+w*.4} ${y+1}`,null,'#ffffffbb',1.6)}
  for(let k=0;k<150;k++){const x=x0+12+r()*(CH-24),y=ground(x)+3+r()*r()*20,s=2.4+r()*6;oval(g,x,y+1,s,s*.6,'#0f2430');oval(g,x,y,s*.9,s*.52,['#7f9aa4','#5c7a88','#a3b8b8'][k%3]);if(s>5)oval(g,x-s*.25,y-s*.16,s*.4,s*.14,'#dcebea88')}
  bury(g,x0);rimLine(g,x0,'#cfe9ee88');blades(g,x0,r,9,4,8,['#8fb8a8','#5c8a86','#3c6670']);
  for(let k=0;k<11;k++){const x=x0+30+r()*(CH-60);reeds(g,x,ground(x)+1,26+r()*28,6,r,'#4a7674','#8fb8a0','#8a6244')}};
PLATS[4]=(g,w,k,r)=>{const L='#101c26';
  if(k==='m'){bouncer(g,w,r,['#4f8f9a','#1d3f52','#cdeff2','#7f9a94','#8fdcff'],()=>{for(const s of[-1,1])ink(g,`M${s*w*.5} 26q${s*8} 6 ${s*3} 14`,null,'#8fd0c8',2)});return}
  for(const s of[-1,1]){const x=s*(w/2-16);ink(g,`M${x-6} 6V${74+r()*16}L${x} ${98+r()*8} ${x+6} ${78+r()*10}V6Z`,grad(g,0,100,'#8a7560','#4c4440','#22282e'),L,2.2);ink(g,`M${x-3} 18v44`,null,'#cbb08a66',1.6);for(let j=0;j<4;j++)ink(g,`M${x-8} ${22+j*4}q8 5 16 0`,null,'#c7b38a',2)}
  let x=-w/2-6;while(x<w/2){const l=Math.min(22+r()*18,w/2+6-x),y=(r()-.5)*2;ink(g,`M${x} ${y-1}H${x+l-1.5}V${13+y}H${x}Z`,grad(g,-1,14,'#a08a6e','#6b5a4c'),L,1.8);ink(g,`M${x+3} ${5+y}h${l*.6}M${x+6} ${9+y}h${l*.4}`,null,'#3c343066',1.4);x+=l}ink(g,`M${-w/2-2} 15H${w/2+2}V21H${-w/2-2}Z`,'#4e443e',L,1.8);ink(g,`M${-w/2-6} -.500H${w/2+6}`,null,'#efe0ba',1.8);
  const X=(r()-.5)*w*.36;ink(g,`M${X} 21V36`,null,'#22303a',2);shine(g,'#ffce85',X,52,50,.75);g.drawImage(lanternArt,X-10,31,20,29);
  for(let j=0;j<5;j++){const e=(r()-.5)*w*.8,l=14+r()*34;ink(g,`M${e} 20q${(r()-.5)*8} ${l*.5} ${(r()-.5)*6} ${l}`,null,j%2?'#4f8078':'#76a596',2.4)}};
PROPS[4]=[
  /* 등불을 건 배말뚝 */
  art2(170,270,70,258,q=>{const L='#0e1a24',c=grad(q,-240,6,'#a8977e','#665a52','#2a3038');for(const[x,h,a,w]of[[34,96,.07,9],[-30,128,-.06,10]]){q.save();q.translate(x,4);q.rotate(a);ink(q,`M${-w} 4L${-w*.9} ${-h}H${w*.9}L${w} 4Z`,c,L,2.4);oval(q,0,-h,w*.9,3.4,'#cdbb9a');for(const y of[.3,.62])ink(q,`M${-w*.4} ${-h*y}v-16`,null,'#2f2c2e',1.8);q.restore()}
    ink(q,'M-8 6L-5 -226 5 -228 9 6Z',c,L,2.6);ink(q,'M-4 -214Q30 -236 58 -218L56 -212Q30 -226 -2 -204Z',c,L,2.2);ink(q,'M54 -216V-196',null,L,2.2);ink(q,'M-34 -102Q-16 -72 -6 -96M5 -92Q20 -64 31 -78',null,L,6);ink(q,'M-34 -102Q-16 -72 -6 -96M5 -92Q20 -64 31 -78',null,'#c7b38a',3.4);for(let j=0;j<4;j++)ink(q,`M-9 ${-100+j*5}q9 5 17 0`,null,'#c7b38a',3);q.drawImage(lanternArt,40,-202,28,41);ink(q,'M-14 -168l30 -7 2 15-30 8Z','#8a775f',L,2);for(let j=0;j<9;j++)oval(q,-34+j*9,3+j%2*2,7,3.4,j%2?'#5f8f82':'#3c6a68')}),
  /* 연잎과 부들 */
  art2(210,220,105,210,q=>{const r=rngOf(8);reeds(q,-34,4,170,11,r,'#4a7680','#8ab4b2','#7a5a44');lotus(q,30,4,150,54,rngOf(2),'#3f7f7c','#a9dccc');lotus(q,58,4,92,40,rngOf(5),'#357070','#8fcabd');lotus(q,-66,4,74,34,rngOf(6),'#357070','#8fcabd');lotus(q,2,4,176,42,rngOf(4),'#5a7f74','#c9dcb0',1);for(const[x,s]of[[72,1.1]]){q.save();q.translate(x,-118);q.scale(s,s);for(const a of[-1.1,1.1,-.6,.6,0]){q.save();q.rotate(a);ink(q,'M0 6Q-9 -10 0 -30Q9 -10 0 6Z',grad(q,-30,6,'#ffffff','#cfe0ff','#8fa9e0'),'#39527a',1.3);q.restore()}oval(q,0,-2,4,3.4,'#ffe6a0');q.restore()}ink(q,'M70 4Q80 -60 72 -112',null,'#3f7f7c',3)})];
PROPGLOW[4]=(q,n,a)=>a?shine(g,'#ffce85',54,-180,78,.62+.1*Math.sin(n*1.6+q.x)):shine(g,'#bfe6ff',60,-120,54,.32+.08*Math.sin(n+q.x));
FRONT[4]={low(q,r){for(let i=0;i<13;i++)reeds(q,i/13*FW+r()*70,FH+8,120+r()*110,7,r,'#01070d','#01070d','#01070d');for(let i=0;i<6;i++)lotus(q,i/6*FW+90+r()*60,FH+6,70+r()*70,50+r()*30,r,'#01070d','#01070d')},
  top(q,r){for(let i=0;i<5;i++){const x=i/5*FW+r()*120;for(let j=0;j<9;j++){const X=x+(j-4)*17+r()*10,l=60+r()*110;ink(q,`M${X} -6Q${X+10} ${l*.5} ${X+4} ${l}`,null,'#01070d',2.6);for(let k=.25;k<1;k+=.1)oval(q,X+9*Math.sin(k*2.6)+(k*20%2<1?4:-4),l*k,6,2,'#01070d',.9)}}}};
DOORTRIM[4]={rock:['#6f8a96','#33505e'],trim(q,i,r,F){if(i%3===1){const h=16+r()*10;ink(q,`M0 4Q2 ${-h*.6} ${(r()-.5)*8} ${-h}`,null,F[0],3);ink(q,`M0 4Q2 ${-h*.6} ${(r()-.5)*8} ${-h}`,null,'#8fb8a0',1.6);oval(q,(r()-.5)*4,-h-3,3,7,'#8a6244')}else if(i%3===0){for(let j=0;j<3;j++)ink(q,`M-9 ${-4+j*4}Q0 ${1+j*4} 9 ${-4+j*4}`,null,'#c7b38a',2.4)}else{oval(q,0,-6,10,4.4,F[0]);oval(q,0,-6.500,8.6,3.4,'#5fa396')}}};

/* ===== 5 가시덤불 성: 성벽과 탑, 창에 남은 촛불, 성을 삼킨 가시 ===== */
/* 돌 쌓은 자국. 모두 채우지 않고 드문드문 */
const courses=(q,x,y,w,h,r,c,n)=>{for(let i=0;i<n;i++){const X=x+r()*w,Y=y+Math.round(r()*h/11)*11,l=9+r()*18;if(X+l<x+w-3)ink(q,`M${X} ${Y}h${l}v${r()<.5?7:-7}`,null,c,1.3)}};
/* 성가퀴가 있는 벽 */
const crenel=(q,x,y,w,m,c)=>{let d=`M${x} ${y}`;const n=Math.max(2,Math.round(w/(m*1.9))),u=w/n;for(let i=0;i<n;i++)d+=`V${y-m}H${x+u*(i+.56)}V${y}H${x+u*(i+1)}`;ink(q,d+`V${y+m*.7}H${x}Z`,c)};
/* 탑. roof: 0 성가퀴, 1 뾰족지붕, 2 부서진 꼭대기 */
function tower(q,x,base,h,w,roof,r,c,win){const y=base-h;ink(q,`M${x-w*1.06} ${base}L${x-w} ${y}H${x+w}L${x+w*1.06} ${base}Z`,grad(q,y,base,c.top,c.wall));ink(q,`M${x+w*.35} ${y}H${x+w}L${x+w*1.06} ${base}H${x+w*.4}Z`,c.shade);courses(q,x-w*.9,y+18,w*1.8,h-30,r,c.line,Math.round(h*w/900));
  if(roof===2){ink(q,`M${x-w} ${y+2}V${y-w*.9}L${x-w*.5} ${y-w*.4} ${x-w*.2} ${y-w*.7} ${x+w*.3} ${y+2}Z`,c.wall)}
  else{ink(q,`M${x-w*1.25} ${y-w*.34}H${x+w*1.25}L${x+w*1.04} ${y+w*.22}H${x-w*1.04}Z`,c.wall);ink(q,`M${x-w*1.25} ${y-w*.34}H${x+w*1.25}`,null,c.lit,1.6);
    if(roof)ink(q,`M${x-w*1.34} ${y-w*.3}Q${x-w*.34} ${y-w*1.3} ${x} ${y-w*3.1}Q${x+w*.34} ${y-w*1.3} ${x+w*1.34} ${y-w*.3}Z`,c.roof),ink(q,`M${x-w*1.3} ${y-w*.36}Q${x-w*.34} ${y-w*1.3} ${x} ${y-w*3.1}`,null,c.lit,1.8),ink(q,`M${x} ${y-w*3}V${y-w*3.8}`,null,c.roof,2.4),ink(q,`M${x} ${y-w*3.8}l${w*.8} ${w*.18} -${w*.8} ${w*.24}Z`,c.flag);
    else crenel(q,x-w*1.25,y-w*.34,w*2.5,w*.34,c.wall)}
  ink(q,`M${x-w} ${y}L${x-w*1.06} ${base}`,null,c.lit,1.8);
  for(const[u,v,s]of win||[]){const X=x+u*w,Y=y+v,S=s||1;ink(q,`M${X-5*S} ${Y+13*S}V${Y-5*S}Q${X-4*S} ${Y-14*S} ${X} ${Y-18*S}Q${X+4*S} ${Y-14*S} ${X+5*S} ${Y-5*S}V${Y+13*S}Z`,c.hole);late.push(candle(X,Y,S))}}
const candle=(X,Y,S)=>q=>{ink(q,`M${X-3.6*S} ${Y+12*S}V${Y-5*S}Q${X-3*S} ${Y-12*S} ${X} ${Y-15.500*S}Q${X+3*S} ${Y-12*S} ${X+3.6*S} ${Y-5*S}V${Y+12*S}Z`,'#ffe9a6');shine(q,'#ffcf6a',X,Y,30*S,.75)};
/* 뾰족창 난 벽 한 칸 */
function lancet(q,x,y,w,h,c){ink(q,`M${x-w} ${y}V${y-h*.6}Q${x-w*.9} ${y-h*.86} ${x} ${y-h}Q${x+w*.9} ${y-h*.86} ${x+w} ${y-h*.6}V${y}Z`,c)}
/* 크림색 들장미 */
function rose(q,x,y,s,a=0){q.save();q.translate(x,y);q.rotate(a);q.scale(s,s);for(let i=0;i<5;i++){q.save();q.rotate(i*TAU/5);ink(q,'M0 1C-8 -2 -9 -12 0 -13C9 -12 8 -2 0 1Z',grad(q,-13,1,'#fffbe8','#d9c48a'),'#4a4326',1.4);q.restore()}oval(q,0,0,4.2,4,'#c98f3a');oval(q,-.6,-.8,2.2,2,'#fff0b0');q.restore()}
const BR={d:'#141b15',l:'#7f8458'};
function castleLayer(q,i){const r=rngOf(1530+i*37),B=BASE;
  if(i===0){const c={top:'#8f9464',wall:'#a9a873',shade:'#7d825a66',line:'#74784f',lit:'#eadf9f',roof:'#6f7650',flag:'#8a8455',hole:'#5b6042'};hills(q,70,1,'#a39f68','#b9b27a');
    for(const[x,h,w,k,win]of[[470,250,30,1,[[0,60],[0,130]]],[545,330,36,1,[[-.2,70],[.3,150],[-.2,220]]],[640,210,46,0,[[-.4,60],[.3,60]]],[720,300,26,1,[[0,70],[0,150]]],[800,180,34,0,[[0,60]]],[1410,190,28,1,[[0,60]]],[1470,140,40,0,[[0,50]]]])tower(q,x,B-40,h,w,k,rngOf(x),c,win.map(a=>[...a,.8]));
    ink(q,`M430 ${B-20}V${B-150}H840V${B-20}Z`,'#a09f6c');crenel(q,430,B-150,410,11,'#a09f6c');ink(q,`M1380 ${B-20}V${B-110}H1520V${B-20}Z`,'#a09f6c');hills(q,34,4,'#b3ab74','#c4ba82')}
  if(i===1){const c={top:'#4c573f',wall:'#5f6748',shade:'#36413188',line:'#39442f',lit:'#b8b27a',roof:'#36422f',flag:'#8d7f46',hole:'#1e261c'};hills(q,30,2,'#59613f','#6f7049');
    const wall=(x0,x1,h)=>{ink(q,`M${x0} ${B+10}V${B-h}H${x1}V${B+10}Z`,grad(q,B-h,B,c.top,c.wall));crenel(q,x0,B-h,x1-x0,17,c.top);courses(q,x0,B-h+20,x1-x0,h-20,r,c.line,(x1-x0)/9|0);ink(q,`M${x0} ${B-h+16}H${x1}`,null,c.lit,1.8)};
    wall(120,560,120);wall(560,900,150);wall(1080,1490,128);
    lancet(q,730,B+10,52,120,'#1a2119');ink(q,`M684 ${B+10}V${B-58}Q690 ${B-90} 730 ${B-104}Q770 ${B-90} 776 ${B-58}V${B+10}`,null,c.lit,3);for(let j=-3;j<=3;j++)ink(q,`M${730+j*13} ${B-20}V${B-92+Math.abs(j)*8}`,null,'#59613f',2.4);
    tower(q,120,B+10,230,40,0,rngOf(3),c,[[0,70],[-.3,140]]);tower(q,560,B+10,300,46,1,rngOf(4),c,[[-.3,70,1.2],[.3,150,1.2]]);tower(q,900,B+10,260,44,1,rngOf(5),c,[[0,80,1.2]]);tower(q,1080,B+10,170,42,2,rngOf(6),c);tower(q,1490,B+10,280,50,0,rngOf(7),c,[[-.3,70,1.2],[.3,150,1.2]]);
    for(const P of[[[60,20],[150,-110],[330,-150],[470,-60],[600,-190],[720,-215]],[[1000,20],[1100,-150],[1250,-200],[1360,-90],[1500,-160],[1610,-260]]])stem(q,P.map(([x,y])=>[x,B+y]),13,3,'#2b3627',null,thorns(q,'#2b3627',r));}
  if(i===2){const c={top:'#2c372b',wall:'#3a4534',shade:'#1c251d88',line:'#1f2a20',lit:'#8d8c62',roof:'#222c22',flag:'#7b6a38',hole:'#121811'};hills(q,24,5,'#333e2f','#475039');
    /* 무너진 회랑: 뾰족한 문 너머로 뒤쪽 하늘이 보여요 */
    const arcade=(x0,n)=>{const s=150,y=B+20,h=250;q.beginPath();const p=new Path2D(`M${x0} ${y}V${y-h}L${x0+30} ${y-h-22} ${x0+80} ${y-h-6} ${x0+150} ${y-h-30}H${x0+n*s-60}L${x0+n*s-24} ${y-h+34} ${x0+n*s} ${y-h+20}V${y}Z`+[...Array(n)].map((_,k)=>{const x=x0+s*(k+.5),w=46;return`M${x-w} ${y}V${y-118}Q${x-w*.86} ${y-176} ${x} ${y-206}Q${x+w*.86} ${y-176} ${x+w} ${y-118}V${y}Z`}).join(''));q.fillStyle=grad(q,y-h,y,c.top,c.wall);q.fill(p,'evenodd');
      for(let k=0;k<n;k++){const x=x0+s*(k+.5);ink(q,`M${x-46} ${y}V${y-118}Q${x-40} ${y-176} ${x} ${y-206}Q${x+40} ${y-176} ${x+46} ${y-118}V${y}`,null,c.lit,2.4);if(k%2===0)ink(q,`M${x} ${y-206}V${y-100}M${x-44} ${y-122}H${x+44}`,null,c.top,5);else late.push(q=>{shine(q,'#ffcf6a',x,y-150,56,.75);ink(q,`M${x} ${y-206}V${y-172}`,null,'#141b15',2);q.drawImage(lanternArt,x-12,y-174,24,35)})}
      ink(q,`M${x0} ${y-h+26}H${x0+n*s}`,null,c.lit,1.6)};
    arcade(180,3);arcade(1130,3);tower(q,960,B+20,330,58,2,rngOf(8),c,[[-.2,90,1.6],[.2,200,1.6]]);
    for(const[x,s]of[[960,1]])ink(q,`M${x-20} ${B-160}q-4 60 2 112l18 -16 18 18q6 -60 0 -114Z`,c.flag);
    for(const P of[[[640,40],[700,-150],[840,-260],[900,-120],[1030,-90],[1090,-280],[1230,-370]],[[1500,40],[1590,-190],[1720,-250],[1800,-130],[1890,-60]],[[60,40],[150,-140],[260,-330],[420,-370],[520,-300]]])for(const o of[0,-LW])stem(q,P.map(([x,y])=>[x+o,B+y]),20,4,'#1c261d','#6b704a88',thorns(q,'#1c261d',rngOf(P[0][0])));
    for(const[x,y]of[[840,-262],[1090,-282],[1230,-366],[260,-330],[1590,-192]])late.push(q=>{shine(q,'#fff0b8',x,B+y,34,.5);rose(q,x,B+y,1.1,x)})}
  if(i===3){hills(q,14,3,'#1b241b','#101610');for(const[x,h,w]of[[330,110,170],[1290,86,140]])ink(q,`M${x-w} ${B+20}L${x-w} ${B-h*.5} ${x-w*.72} ${B-h*.62} ${x-w*.6} ${B-h} ${x-w*.2} ${B-h*.96} ${x-w*.1} ${B-h*.7} ${x+w*.3} ${B-h*.66} ${x+w*.4} ${B-h*.3} ${x+w} ${B-h*.2}V${B+20}Z`,'#1e271e'),courses(q,x-w,B-h*.5,w*1.5,h*.5,rngOf(x),'#3c4632',12);
    for(const P of[[[-60,60],[60,-120],[40,-330],[190,-520],[330,-620],[420,-800]],[[560,60],[640,-210],[800,-300],[900,-160],[1040,-120],[1130,-330],[1080,-560],[1190,-820]],[[1350,60],[1500,-160],[1640,-120],[1700,-330],[1590,-560],[1690,-820]]])for(const o of[0,LW,-LW])stem(q,P.map(([x,y])=>[x+o,B+y]),34,13,'#131a14','#4d5338aa',thorns(q,'#131a14',rngOf(P[1][0]),1.05),1.5)}}
LAYERS[5]=castleLayer;
/* 옅은 구름에 가린 초승달 */
ORBS[5]=()=>tile(300,300,q=>{q.translate(150,150);shine(q,'#fff0b8',0,0,150,.85);oval(q,0,0,66,66,'#e9dca033');ink(q,'M20 -58A62 62 0 1 0 44 46A52 52 0 1 1 20 -58Z','#fff8dc');ink(q,'M-112 26Q-60 8 -10 20T112 16Q60 34 6 32T-112 26Z','#8f8a58aa');ink(q,'M-60 44Q-10 34 34 42T96 40Q40 56 0 52T-60 44Z','#a9a26aaa')});
SOILS[5]=(g,x0,z,seed)=>{
  const r=soilBase(g,x0,z,seed,['#56604a','#28301f','#0b0f0a','#1c2418','#4a543a55'],['#10160fcc','#8d8a6233'],r=>{ // 성의 주춧돌과 깊이 내린 가시 뿌리
    for(let k=0;k<70;k++){const x=Math.floor(r()*26)*46+x0+(k%2)*23,row=1+(r()*5|0),y=ground(x+20)+18+row*20;if(x>x0+CH-46)continue;ink(g,`M${x+1} ${y+1}H${x+44}V${y+18}H${x+1}Z`,r()<.5?'#3c453288':'#2b332488','#0c110b',1.6);ink(g,`M${x+3} ${y+3}h38`,null,'#a9a27a44',1.4)}
    for(let k=0;k<6;k++){const x=x0+100+k*180+r()*60,y=ground(x);stem(g,[[x,y+4],[x+20-r()*40,y+60],[x-40+r()*80,y+120],[x-60+r()*120,y+190]],8,2,'#12180f','#5f654455',thorns(g,'#12180f',r))}});
  /* 판석을 깐 길 */
  let x=x0;while(x<x0+CH){const l=Math.min(34+r()*40,x0+CH-x),t=(r()-.5)*3,a=ground(x)-2+t,b=ground(x+l)-2-t*.6,h=13+r()*5;ink(g,`M${x+1} ${a}L${x+l-1.5} ${b}L${x+l-2.5} ${b+h}L${x+2} ${a+h}Z`,grad(g,Math.min(a,b),Math.max(a,b)+h,['#a9a888','#949678','#b5ad86'][r()*3|0],'#4c5440'),'#12180f',2);ink(g,`M${x+3} ${a+1.500}L${x+l-4} ${b+1.500}`,null,'#ece3b8aa',1.6);if(r()<.35)ink(g,`M${x+l*.4} ${lerp(a,b,.4)+2}l${4-r()*8} ${h*.5} 5 ${h*.4}`,null,'#2a3223',1.4);x+=l}
  bury(g,x0);for(let k=0;k<34;k++){const x=x0+14+r()*(CH-28),y=ground(x);for(let i=0;i<5;i++)oval(g,x+(r()-.5)*20,y+1+r()*3,2+r()*5,1.6+r()*2,r()<.5?'#6f8a4a':'#4d6a3c')}
  blades(g,x0,r,13,4,8,['#a9b06a','#6f8048','#4d5a34'],10);
  for(let k=0;k<7;k++){const x=x0+60+r()*(CH-150),y=ground(x),f=r()<.5?-1:1,L=50+r()*50;if(x+f*L<x0+20||x+f*L>x0+CH-20)continue;stem(g,[[x,y+6],[x+f*L*.3,y-18-r()*12],[x+f*L*.7,ground(x+f*L*.7)-14],[x+f*L,ground(x+f*L)+5]],4.4,2,'#232c1f','#8a8f5c99',thorns(g,'#232c1f',r,1.2));if(k%2)rose(g,x+f*L*.36,y-20,.62,r()*6)}};
PLATS[5]=(g,w,k,r)=>{const L='#12180f';
  if(k==='m'){bouncer(g,w,r,['#b8a25a','#4a4a26','#fff0b8','#8f8a66','#ffe08a']);return}
  ink(g,`M${-w/2+16} 18L${-w/2+34} 44H${w/2-34}L${w/2-16} 18Z`,grad(g,18,46,'#5c6349','#22291c'),L,2.4);
  for(let j=0;j<Math.round(w/34);j++){const x=-w/2+24+j*34;if(x>w/2-20)break;ink(g,`M${x-7} 18H${x+7}V29Q${x} 37 ${x-7} 29Z`,'#7b7d5e',L,1.8)}
  let x=-w/2-6;while(x<w/2+4){const l=Math.min(28+r()*20,w/2+6-x);ink(g,`M${x} -1H${x+l-1}V17H${x}Z`,grad(g,-1,18,r()<.5?'#bdb691':'#a5a585','#5c6349'),L,2);x+=l}ink(g,`M${-w/2-5} .500H${w/2+5}`,null,'#fff4c9',1.8);
  const e=r()<.5?-1:1,X=e*w*.32;stem(g,[[X,20],[X+e*24,44],[X-e*4,70],[X+e*14,98]],4.6,1.6,'#232c1f','#8a8f5c88',thorns(g,'#232c1f',r,1.2));stem(g,[[-e*w*.46,8],[-e*w*.3,-10],[-e*w*.1,2],[e*w*.04,12]],3.6,1.4,'#232c1f','#8a8f5c88',thorns(g,'#232c1f',r,1.1));rose(g,X+e*21,45,.85,1);rose(g,-e*w*.31,-8,.75,2);
  for(let j=0;j<8;j++)oval(g,(r()-.5)*w,1+r()*2,3+r()*6,2,'#6f8a4a')};
PROPS[5]=[
  /* 촛대를 든 돌 기사 */
  art2(150,270,75,258,q=>{const L='#12160f',st=grad(q,-240,6,'#c2bb95','#7d7f62','#30382a');ink(q,'M-46 6V-18H-38V-32H38V-18H46V6Z',st,L,2.6);ink(q,'M-30 -32C-34 -80 -30 -120 -22 -146L-14 -158H14L22 -146C30 -120 34 -80 30 -32Z',st,L,2.6);ink(q,'M-8 -150L-12 -36M8 -150L14 -36M-20 -130L-24 -40',null,'#4a5240',2.4);ink(q,'M-34 -140Q-30 -164 -10 -162H10Q30 -164 34 -140L24 -128Q0 -142 -24 -128Z',st,L,2.4);
    ink(q,'M-17 -162Q-20 -200 0 -206Q20 -200 17 -162Q0 -154 -17 -162Z',st,L,2.4);ink(q,'M-14 -184H14V-179H3V-166H-3V-179H-14Z','#1b2118');ink(q,'M0 -206Q-4 -228 -26 -230Q-10 -216 -8 -204Z',st,L,2);ink(q,'M-6 -118L-4 -26 0 -14 4 -26 6 -118Z','#d9d4b4',L,2);ink(q,'M-20 -122H20V-114H-20Z','#8f8a62',L,2);
    ink(q,'M28 -138Q52 -140 50 -170',null,L,10);ink(q,'M28 -138Q52 -140 50 -170',null,'#8d8e6e',6);ink(q,'M36 -172H64L58 -182H42Z','#8f7a3e',L,2);ink(q,'M45 -182H55V-206H45Z','#fff2cc',L,1.8);const r=rngOf(5);stem(q,[[-50,4],[-20,-26],[26,-60],[14,-104],[-26,-118]],5,1.8,'#232c1f','#7d8252',thorns(q,'#232c1f',r));rose(q,24,-62,.9);rose(q,-26,-119,.75,1)}),
  /* 들장미 가시덤불 */
  art2(220,150,110,138,q=>{const r=rngOf(16);for(const P of[[[-86,6],[-60,-62],[0,-92],[40,-40],[84,6]],[[-50,6],[-18,-100],[48,-104],[80,-50],[98,2]],[[-98,4],[-92,-40],[-50,-60],[-10,-20],[20,6]],[[10,6],[24,-70],[-20,-118],[-60,-90]]])stem(q,P,6.5,2.4,'#283222','#8f9560',thorns(q,'#283222',r,1.1));for(const[x,y,s]of[[-58,-62,1.1],[2,-92,1.3],[48,-104,1],[-20,-116,1.1],[78,-52,1],[-92,-38,.8],[26,-62,.9]])rose(q,x,y,s,x);for(let i=0;i<16;i++)oval(q,(r()-.5)*180,-r()*r()*100,6,3,i%2?'#6f8a4a':'#8fa35c',r()*3)})];
PROPGLOW[5]=(q,n,a)=>{if(!a)return shine(g,'#fff0b8',0,-80,80,.22);const t=calm?0:n*9+q.x;shine(g,'#ffcf6a',50,-216,70,.62+.06*Math.sin(t));ink(g,`M46 -206Q${44+Math.sin(t)} -216 ${50+Math.sin(t*.7)*2} -226Q${56+Math.sin(t)} -216 54 -206Z`,'#ffe9a6')};
FRONT[5]={low(q,r){for(let i=0;i<6;i++){const x=i/6*FW+r()*80,f=r()<.5?-1:1,h=70+r()*80;stem(q,[[x-f*120,FH+20],[x-f*50,FH-h],[x+f*30,FH-h*.7],[x+f*130,FH+20]],13,7,'#030604',null,thorns(q,'#030604',r,1.1))}},
  top(q,r){for(let i=0;i<5;i++){const x=i/5*FW+r()*100,f=r()<.5?-1:1,h=60+r()*90;stem(q,[[x-f*130,-20],[x-f*30,h],[x+f*70,h*.6],[x+f*170,-20]],14,7,'#030604',null,thorns(q,'#030604',r,1.1))}}};
DOORTRIM[5]={rock:['#8f8d6c','#454c38'],trim(q,i,r,F){if(i%3===0)rose(q,0,-7,.72+r()*.3,r()*6);else{const s=i%2?1:-1;ink(q,`M-5 3Q${s*3} -8 ${s*10} ${-16-r()*8}Q${s*5} -4 5 3Z`,F[1],F[0],1.6)}}};

/* ===== 6 수정 동굴: 천장이 있는 어둠, 빛을 꺾는 큰 수정, 버려진 갱도 ===== */
/* 각진 수정 하나. c=[밝은 면, 가운데, 어두운 면, 모서리] */
function prism(q,x,y,h,w,a,c,down){q.save();q.translate(x,y);q.rotate(a+(down?Math.PI:0));const s=-h*.76,s2=-h*.7,t=w*.18;
  ink(q,`M${-w*.82} 4L${-w} ${s}L${t} ${-h}L${w} ${s2}L${w*.8} 4Z`,c[1]);ink(q,`M${-w*.82} 4L${-w} ${s}L${t} ${-h}L${-w*.34} ${s*.93}L${-w*.3} 4Z`,c[0]);ink(q,`M${w*.36} 4L${w*.42} ${s2*.93}L${t} ${-h}L${w} ${s2}L${w*.8} 4Z`,c[2]);
  ink(q,`M${-w} ${s}L${t} ${-h}L${w} ${s2}M${-w*.34} ${s*.93}L${t} ${-h}M${w*.42} ${s2*.93}L${t} ${-h}M${-w} ${s}L${-w*.34} ${s*.93}L${w*.42} ${s2*.93}L${w} ${s2}M${-w*.34} ${s*.93}L${-w*.3} 0`,null,c[3],Math.max(1,w*.07));ink(q,`M${-w*.7} ${s*.2}L${-w*.78} ${s*.82}`,null,'#ffffff99',Math.max(1,w*.09));q.restore()}
const cluster=(q,x,y,s,r,c,n=6,down)=>{const L=[];for(let i=0;i<n;i++)L.push([(i-(n-1)/2)/n*1.9+(r()-.5)*.24,.55+r()*.45]);L.sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]));for(const[a,k]of L)prism(q,x+a*s*.4,y,s*k*(1.12-Math.abs(a)*.42),s*(.09+r()*.06),(down?-1:1)*a*.72,c,down)};
/* 천장에서 내려온 돌. 끝이 뾰족해요 */
function roofRock(q,y,d,n,r,c,lit){const P=[];for(let i=0;i<n;i++)P.push([(i+.15+r()*.7)*LW/n,d*(.35+r()*.65),24+r()*46]);let s=`M0 0H${LW}V${y}`;for(const[x,h,w]of P.slice().reverse())s+=`L${x+w} ${y+Math.sin(x)*14}Q${x+w*.3} ${y+h*.4} ${x} ${y+h}Q${x-w*.36} ${y+h*.36} ${x-w} ${y+Math.cos(x)*14}`;ink(q,s+`L0 ${y}Z`,c);for(const[x,h,w]of P)ink(q,`M${x-w} ${y+Math.cos(x)*14}Q${x-w*.36} ${y+h*.36} ${x} ${y+h}`,null,lit,2)}
/* 바닥에서 천장까지 이은 돌기둥 */
function column(q,x,base,top,w,r,c,lit){let A='',B='';const n=9;for(let i=0;i<=n;i++){const u=i/n,k=w*(.5+1.3*Math.abs(u-.45)**1.7*2.2)*(.92+r()*.16),y=lerp(base+20,top,u),o=Math.sin(u*3+x)*w*.18;A+=(i?'L':'M')+`${x+o-k} ${y}`;B=`L${x+o+k} ${y}`+B}ink(q,A+B+'Z',c);ink(q,A,null,lit,2.2);for(let i=0;i<7;i++){const y=lerp(base-20,top,r());ink(q,`M${x-w*.5} ${y}q${w*.5} ${10+r()*8} ${w} 2`,null,lit+'55',2)}}
const ICEC={far:['#d6ffff','#8fdcec','#5fa9d0','#f4ffff'],mid:['#9ff0fa','#4fa6da','#2c5fae','#d9ffff'],near:['#6fc6ee','#2f64b8','#1c357e','#a9ecff'],dark:['#2c4a94','#182a66','#0c1440','#4f86d0'],pink:['#ffd6f6','#d77fd8','#7f46b0','#fff0ff']};
function caveLayer(q,i){const r=rngOf(1730+i*41),B=BASE;
  if(i===0){roofRock(q,B-470,150,9,r,'#2f5a94','#7fc0dc');for(let k=0;k<12;k++){const x=(k+.2+r()*.6)*LW/12,h=90+r()*170;wrap(x,X=>prism(q,X,B+4,h,h*(.12+r()*.05),(r()-.5)*.7,k%5===2?ICEC.pink:ICEC.far))}hills(q,40,2,'#5f9cc4','#8fd0dc');for(let k=0;k<9;k++){const x=r()*LW;late.push([k%3?'#a9f8ff':'#ffc4f4',x,B-60-r()*90,70,.4])}}
  if(i===1){roofRock(q,B-520,230,7,r,'#1d3a7a','#4f8fc0');for(const[x,w]of[[210,34],[1130,44]])column(q,x,B,B-540,w,rngOf(x),'#27508e','#6fb4d8');
    for(const[x,s,c]of[[430,210,ICEC.mid],[760,150,ICEC.pink],[960,250,ICEC.mid],[1370,200,ICEC.mid],[1650,170,ICEC.mid]]){wrap(x,X=>cluster(q,X,B+8,s,rngOf(x),c,7));late.push([c===ICEC.pink?'#ff9aec':'#8ff6ff',x,B-s*.45,s*.85,.5])}
    for(const[x,s]of[[600,120],[1520,150]]){cluster(q,x,B-450,s,rngOf(x+1),ICEC.mid,5,1);late.push(['#8ff6ff',x,B-400,s,.4])}hills(q,30,5,'#2f6aa0','#4f98bc')}
  if(i===2){roofRock(q,B-560,250,6,r,'#121f55','#35619c');for(const[x,w]of[[690,52],[1480,60]])column(q,x,B,B-580,w,rngOf(x),'#1a2f6c','#4676b4');
    /* 갱도: 버팀목과 끊어진 선로 */
    const W0='#33406e',W1='#6f82b0';for(const x of[930,1090,1250]){ink(q,`M${x-8} ${B+16}L${x-6} ${B-190}H${x+6}L${x+8} ${B+16}Z`,W0);ink(q,`M${x-6} ${B-190}L${x-8} ${B+10}`,null,W1,2)}ink(q,`M900 ${B-204}L1286 ${B-196}V${B-180}L900 ${B-188}Z`,W0);ink(q,`M900 ${B-204}L1286 ${B-196}`,null,W1,2);ink(q,`M930 ${B-150}L962 ${B-190}M1090 ${B-150}L1058 ${B-190}M1090 ${B-150}L1122 ${B-190}M1250 ${B-150}L1218 ${B-190}`,null,W0,7);
    for(const x of[1010,1170])late.push(q=>{ink(q,`M${x} ${B-186}V${B-160}`,null,'#0c1438',2);shine(q,'#ffce85',x,B-134,64,.8);q.drawImage(lanternArt,x-11,B-164,22,32)});
    for(const[x,s,c]of[[140,260,ICEC.near],[430,190,ICEC.pink],[820,170,ICEC.near],[1640,300,ICEC.near]]){wrap(x,X=>cluster(q,X,B+14,s,rngOf(x),c,8));late.push([c===ICEC.pink?'#ff9aec':'#6fe6ff',x,B-s*.4,s*.8,.5])}hills(q,20,1,'#1d3870','#2f5c90');ink(q,`M880 ${B-14}Q1080 ${B-24} 1330 ${B-10}M880 ${B-6}Q1080 ${B-16} 1330 ${B-2}`,null,W1,2.6);for(let k=0;k<13;k++)ink(q,`M${890+k*34} ${B-17+Math.abs(k-5)*.9}l-5 14`,null,W0,5)}
  if(i===3){roofRock(q,B-600,320,5,r,'#070b24','#22366e');for(const[x,w]of[[380,78],[1220,92]])column(q,x,B,B-640,w,rngOf(x),'#0a1030','#2c4480');
    for(const[x,s]of[[120,250],[560,170],[980,210],[1430,280],[1700,190]]){wrap(x,X=>cluster(q,X,B+16,s,rngOf(x),ICEC.dark,7));late.push(['#4fb8ff',x,B-s*.36,s*.6,.34])}for(const[x,s]of[[760,190],[1600,230]])cluster(q,x,B-560,s,rngOf(x),ICEC.dark,6,1);hills(q,14,4,'#0c1436','#070b22')}}
LAYERS[6]=caveLayer;
/* 하늘 대신 천장 틈으로 드는 빛 */
ORBS[6]=()=>tile(300,380,q=>{q.translate(150,150);shine(q,'#a9f8ff',0,0,150,1);ink(q,'M-34 -70L-10 -92 22 -74 40 -30 30 26 4 58 -26 30 -42 -20Z','#effffe');ink(q,'M-34 -70L-10 -92 22 -74 6 -40 -20 -34Z','#c4f6ff');ink(q,'M6 -40L40 -30 30 26 10 10Z','#9fe6f6');for(const[x,w,a]of[[-30,26,.34],[14,40,.42],[60,20,.28]]){q.globalAlpha=a;ink(q,`M${x*.5-8} 0H${x*.5+10}L${x+w} 228H${x-w}Z`,grad(q,0,228,'#d9ffff','#8ff2ff00'))}q.globalAlpha=1});
Object.assign(BURIED,{
  /* 반으로 갈라진 정동석 */
  geode(q,c,r){shine(q,c.glow,0,0,84,.5);ink(q,'M-56 6Q-58 -34 -20 -44Q26 -52 52 -20Q62 14 34 36Q-6 50 -38 34Q-54 24 -56 6Z',c.dim,c.hole,3);ink(q,'M-44 5Q-44 -26 -16 -34Q20 -40 40 -16Q48 10 26 26Q-6 38 -30 26Q-42 18 -44 5Z','#1a2f78',c.rim,2);for(let i=0;i<15;i++){const a=i/15*TAU,R=30+r()*4;q.save();q.translate(Math.cos(a)*R*1.12-2,Math.sin(a)*R*.86-3);q.rotate(a-Math.PI/2);ink(q,`M-6 4L-4 -10 0 ${-18-r()*8} 5 -9 6 4Z`,i%4?'#6fd8f4':'#f0a0ea','#dfffff',1.1);q.restore()}shine(q,'#dfffff',-2,-3,26,.8)},
  /* 얼음에 갇힌 등불 */
  icelamp(q,c){shine(q,'#ffd98a',0,2,60,.4);ink(q,'M-44 30L-50 -16 -22 -46 24 -48 50 -14 42 32 4 44Z','#6f9fc899','#dff2ff',2.6);q.drawImage(lanternArt,-18,-30,36,52);ink(q,'M-50 -16L-14 -8 -22 -46M-14 -8L4 44M-14 -8L50 -14',null,'#eefaff88',1.8);ink(q,'M-38 -14L-20 -36',null,'#ffffffcc',3)},
  /* 땅에 박힌 별 조각 */
  starbit(q,c,r){shine(q,'#ffd98a',0,0,92,.7);ink(q,'M-34 14L-38 -14 -12 -36 20 -30 38 -4 26 26 -6 34Z','#4a4668',c.hole,3);ink(q,'M-12 -36L-4 -8 20 -30M-4 -8L-38 -14M-4 -8L-6 34M-4 -8L38 -4',null,'#ffcf6a',4);ink(q,'M-12 -36L-4 -8 20 -30M-4 -8L-38 -14M-4 -8L-6 34M-4 -8L38 -4',null,'#fff6d0',1.6);for(let i=0;i<5;i++)oval(q,-60+i*30,40+(i%2)*9,3.4,2.6,'#ffe08a')},
  /* 별자리를 재던 둥근 판 */
  dial(q,c){q.lineWidth=5;for(const[R,k]of[[44,c.dim],[30,c.dim]]){q.strokeStyle=c.hole;q.lineWidth=10;q.beginPath();q.ellipse(0,0,R,R*.92,.3,0,TAU);q.stroke();q.strokeStyle=c.bone;q.lineWidth=5;q.stroke()}ink(q,'M-46 20L46 -20M-14 -40L14 40',null,c.bone,3.4);for(let i=0;i<12;i++){const a=i/12*TAU;oval(q,Math.cos(a)*44,Math.sin(a)*40.5,2.6,2.6,i%3?c.hole:c.glow)}oval(q,0,0,7,7,c.glow)}});
SOILS[6]=(g,x0,z,seed)=>{
  const r=soilBase(g,x0,z,seed,['#2c4a8a','#111d4a','#05081c','#0c1538','#2a4a8a55'],['#070b28cc','#5f92d044'],r=>{ // 빛나는 광맥
    for(let k=0;k<9;k++){let x=x0+70+r()*(CH-140),y=ground(x)+10,p=`M${x} ${y}`;for(let i=0;i<6;i++){x=clamp(x+(r()-.5)*60,x0+40,x0+CH-40);y+=12+r()*20;p+=`L${x} ${y}`}g.globalAlpha=.7;ink(g,p,null,'#1f5fa8',7);ink(g,p,null,k%3?'#7ff5ff':'#ffa9f0',2);g.globalAlpha=1;shine(g,k%3?'#7ff5ff':'#ff9aec',x,y-20,44,.35)}});
  /* 각진 바위 판 */
  let x=x0;while(x<x0+CH){const l=Math.min(26+r()*50,x0+CH-x),a=ground(x),b=ground(x+l),h=14+r()*16;ink(g,`M${x} ${a+1}L${x+l} ${b+1}L${x+l-6-r()*8} ${b+h}L${x+l*.4} ${lerp(a,b,.4)+h*1.4}L${x+4+r()*8} ${a+h*.8}Z`,grad(g,Math.min(a,b),Math.max(a,b)+h*1.3,['#5f86c4','#4a6cae','#6f9ad0'][r()*3|0],'#142256'),'#080d2c',1.8);x+=l}
  bury(g,x0);rimLine(g,x0,'#bff4ff99');
  for(let k=0;k<46;k++){const x=x0+20+r()*(CH-40),y=ground(x)+3,h=r()<.2?20+r()*22:5+r()*10,c=k%6?ICEC.mid:ICEC.pink;prism(g,x,y,h,h*.2+1,(r()-.5)*.9,c);if(h>19){prism(g,x+7,y,h*.6,h*.14+1,.5,c);prism(g,x-7,y,h*.5,h*.14+1,-.5,c);shine(g,k%6?'#8ff6ff':'#ff9aec',x,y-h*.5,h*1.7,.55)}}};
PLATS[6]=(g,w,k,r)=>{const L='#0a1034';
  if(k==='m'){bouncer(g,w,r,['#6fd0ee','#26428e','#e2ffff','#6f86c8','#8ff6ff'],()=>{for(const[u,h]of[[-.2,13],[.06,19],[.26,11]])prism(g,u*w,-6+Math.abs(u)*18,h,3.4,u,ICEC.mid)});return}
  for(let j=0;j<7;j++){const u=(j+.5)/7*2-1,h=(1-u*u)*52+14+r()*18;prism(g,u*w*.46,12,h,8+r()*5,(r()-.5)*.24-u*.2,j===4?ICEC.pink:ICEC.near,1)}
  ink(g,`M${-w/2-8} 0H${w/2+8}L${w/2-8} 20 ${w*.2} 26 ${-w*.24} 24 ${-w/2+12} 21Z`,grad(g,0,26,'#8fe2f2','#3a72bc','#1d3a80'),L,2.6);let x=-w/2-4;while(x<w/2-14){const l=20+r()*30;ink(g,`M${x} 1L${x+l*.4} ${18+r()*5}L${Math.min(w/2+4,x+l)} 1`,null,'#dfffff66',1.5);x+=l}
  ink(g,`M${-w/2-7} .500H${w/2+7}`,null,'#f4ffff',2.2);for(const[u,h]of[[-.44,20],[-.38,12],[.4,16],[.46,24]])prism(g,u*w,2,h,4.6,u*.7,ICEC.mid);shine(g,'#7ff5ff',0,30,w*.4,.4)};
PROPS[6]=[
  art2(230,280,115,268,q=>{const r=rngOf(23);for(const[x,h,w,a,c]of[[-46,130,17,-.62,ICEC.near],[52,150,19,.56,ICEC.near],[-20,196,24,-.26,ICEC.mid],[30,178,20,.24,ICEC.pink],[4,250,30,.02,ICEC.mid],[-34,86,14,-.4,ICEC.mid],[44,78,13,.34,ICEC.mid]])prism(q,x,6,h,w,a,c);for(let i=0;i<9;i++)rockAt(q,-70+i*17,9,13+r()*6,12+r()*8,'#4a6cae','#16245a')},{gray:.06,dark:'#6a78b0',lit:'#f0ffff'}),
  /* 수정을 싣다 만 광차 */
  art2(220,170,110,158,q=>{const L='#0a0f2a';for(const[x,h,w,a,c]of[[-36,62,12,-.4,ICEC.mid],[-10,82,14,-.1,ICEC.pink],[16,74,13,.16,ICEC.mid],[38,56,11,.44,ICEC.mid]])prism(q,x,-66,h,w,a,c);ink(q,'M-70 -76H70L56 -24H-56Z',grad(q,-76,-24,'#8a8fae','#4c5278','#232848'),L,3);ink(q,'M-74 -82H74V-70H-74Z','#a5a9c4',L,2.2);for(const x of[-40,0,40])ink(q,`M${x} -70L${x*.84} -26`,null,'#2a3056',3.4);for(const[x,y]of[[-60,-76],[-20,-76],[20,-76],[60,-76]])oval(q,x,y,2.4,2.4,'#dfe4f4');
    for(const x of[-34,34]){oval(q,x,-12,17,17,L);oval(q,x,-12,14,14,'#6f7698');oval(q,x,-12,8,8,'#2a3056');oval(q,x,-12,3.4,3.4,'#c9cde0')}ink(q,'M-96 5H96V9H-96Z','#8a8fae',L,1.6);for(let i=0;i<7;i++)ink(q,`M${-88+i*28} 9h14v5h-14Z`,'#5a4a4a',L,1.4);ink(q,'M70 -74Q92 -92 88 -112',null,L,5);ink(q,'M70 -74Q92 -92 88 -112',null,'#8a8fae',2.6);q.drawImage(lanternArt,76,-116,24,35)})];
PROPGLOW[6]=(q,n,a)=>{if(a){shine(g,'#7ff5ff',0,-120,120,.42+.1*Math.sin(n*1.3+q.x));shine(g,'#ff9aec',34,-96,60,.4)}else{shine(g,'#ffce85',88,-98,58,.66);shine(g,'#8ff6ff',0,-100,60,.45)}};
FRONT[6]={low(q,r){const c=Array(4).fill('#02030f');for(let i=0;i<13;i++){const x=i/13*FW+r()*70;cluster(q,x,FH+10,70+r()*110,r,c,5)}},top(q,r){for(let i=0;i<16;i++){const x=i/16*FW+r()*60,w=26+r()*40,h=50+r()*110;ink(q,`M${x-w} -8Q${x-w*.3} ${h*.3} ${x} ${h}Q${x+w*.3} ${h*.3} ${x+w} -8Z`,'#02030f')}}};
DOORTRIM[6]={rock:['#4a6cae','#16245a'],trim(q,i,r,F){const h=14+r()*16;prism(q,0,4,h,h*.22+1,(r()-.5)*.8,i%4===2?ICEC.pink:ICEC.mid)}};

/* ===== 7 서리 숲: 눈 덮인 전나무, 밝은 겨울 하늘, 고드름 ===== */
/* 전나무. 층마다 가지가 처지고 위에 눈이 얹혀요. c=[잎, 어두운 잎, 눈, 눈 그늘] */
function fir(q,x,y,h,w,r,c){const n=5+(h>170)+(h>300),t=h/n;ink(q,`M${x-w*.07} ${y+8}L${x-w*.03} ${y-h*.6}H${x+w*.03}L${x+w*.07} ${y+8}Z`,c[1]);
  for(let i=0;i<n;i++){const u=i/n,W=w*.5*(1-u*.86),Y=y-h*.1-u*h*.9,T=Y-t*1.55,m=Math.max(4,Math.round(W/11)),P=[];for(let j=0;j<=m;j++){const v=j/m*2-1;P.push([x+v*W,Y+(1-v*v)*-t*.1+Math.abs(v)*t*.2+(j%2?t*.16:0)+(r()-.5)*3])}
    ink(q,`M${x} ${T}Q${x-W*.34} ${Y-t*.5} ${P[0][0]} ${P[0][1]}L${P.slice(1).map(p=>p.join(' ')).join('L')}Q${x+W*.34} ${Y-t*.5} ${x} ${T}Z`,i%2?c[0]:c[1]);
    /* 눈은 빛 받는 왼쪽이 더 넓어요 */
    const s=[];for(let j=0;j<=5;j++){const v=j/5;s.push(`${lerp(x-W*.93,x+W*.5,v)} ${Y-t*.02-Math.sin(v*Math.PI)*t*.5+(j%2?t*.17:0)}`)}ink(q,`M${x} ${T-2}Q${x-W*.3} ${Y-t*.56} ${x-W*.98} ${Y+t*.1}L${s.join('L')}Q${x+W*.12} ${Y-t*.7} ${x} ${T-2}Z`,c[2]);ink(q,`M${x+W*.5} ${Y-t*.1}Q${x+W*.76} ${Y-t*.2} ${x+W*.97} ${Y+t*.13}Q${x+W*.7} ${Y+t*.02} ${x+W*.5} ${Y-t*.1}Z`,c[3])}}
/* 눈 더미: 둥근 등과 푸른 그늘 */
const drift1=(q,x,y,w,h,c,d)=>{ink(q,`M${x-w} ${y+4}C${x-w*.6} ${y-h*.4} ${x-w*.3} ${y-h} ${x+w*.1} ${y-h}C${x+w*.5} ${y-h} ${x+w*.7} ${y-h*.3} ${x+w} ${y+4}Z`,grad(q,y-h,y+4,c,d))};
const icicles=(q,x0,x1,y,r,l,c='#e6f6ff',d='#8fb8dc')=>{for(let x=x0;x<x1;x+=5+r()*9){const h=l*(.25+r()*r()),w=1.6+h*.07;ink(q,`M${x-w} ${y}L${x} ${y+h}L${x+w} ${y}Z`,d);ink(q,`M${x-w} ${y}L${x} ${y+h}L${x} ${y}Z`,c)}};
/* 눈 얹힌 큰 줄기 */
function snowTrunk(q,x,w,r,c,snow){const l=(r()-.5)*60;ink(q,`M${x-w*1.9} ${BASE+20}Q${x-w*.9} ${BASE-30} ${x-w*.8} ${BASE-190}L${x+l-w*.5} -20H${x+l+w*.5}L${x+w*.8} ${BASE-190}Q${x+w*.9} ${BASE-30} ${x+w*2} ${BASE+20}Z`,c);ink(q,`M${x-w*.9} ${BASE-60}Q${x-w*.8} ${BASE-120} ${x-w*.8} ${BASE-190}L${x+l-w*.5} -20H${x+l-w*.2}L${x-w*.5} ${BASE-200}Q${x-w*.62} ${BASE-120} ${x-w*.9} ${BASE-60}Z`,snow);
  for(let i=0;i<4;i++){const s=i%2?1:-1,y=BASE-330-i*76-r()*40,L=w*(2.4+r()*1.6),bx=x+l*(BASE-y)/BASE;ink(q,`M${bx} ${y+w*.3}Q${bx+s*L*.5} ${y-6} ${bx+s*L} ${y+16}Q${bx+s*L*.5} ${y-22} ${bx} ${y-w*.25}Z`,c);ink(q,`M${bx+s*w*.4} ${y-w*.2}Q${bx+s*L*.5} ${y-26} ${bx+s*L} ${y+14}Q${bx+s*L*.5} ${y-12} ${bx+s*w*.4} ${y}Z`,snow);icicles(q,Math.min(bx+s*w*.6,bx+s*L*.94),Math.max(bx+s*w*.6,bx+s*L*.94),y+2,r,46)}}
function frostLayer(q,i){const r=rngOf(1940+i*43),B=BASE;
  if(i===0){ // 눈 덮인 봉우리
    for(const[x,h,w]of[[200,180,300],[620,250,360],[1010,170,280],[1390,230,340],[1700,150,240]])wrap(x,X=>{ink(q,`M${X-w} ${B}L${X-w*.4} ${B-h*.55} ${X-w*.24} ${B-h*.6} ${X} ${B-h} ${X+w*.3} ${B-h*.6} ${X+w*.46} ${B-h*.5} ${X+w} ${B}Z`,'#b9cce0');ink(q,`M${X} ${B-h}L${X+w*.3} ${B-h*.6} ${X+w*.46} ${B-h*.5} ${X+w} ${B}H${X+w*.3}L${X+w*.12} ${B-h*.5} ${X+w*.02} ${B-h*.7}Z`,'#8fabcb')});
    hills(q,30,2,'#c9d9e8','#e6eef4');for(let k=0;k<90;k++){const x=r()*LW,h=16+r()*34;wrap(x,X=>ink(q,`M${X-h*.26} ${B-14}L${X} ${B-14-h} ${X+h*.26} ${B-14}Z`,k%3?'#7f9dbf':'#a9c0d8'))}}
  if(i===1){hills(q,34,4,'#c9d9ea','#e2ebf4');for(let k=0;k<19;k++){const x=(k+.1+r()*.8)*LW/19,h=110+r()*150,s=r()*1e6|0;wrap(x,X=>fir(q,X,B-8,h,h*(.42+r()*0),rngOf(s),['#4c7094','#5c80a4','#eef4fa','#a9c0d8']))}hills(q,16,1,'#dbe6f0','#eef3f8')}
  if(i===2){hills(q,22,3,'#9db6d2','#c3d3e4');for(const[x,h]of[[90,330],[330,420],[560,270],[1000,380],[1230,300],[1420,450],[1660,340]])wrap(x,X=>fir(q,X,B+4,h,h*.44,rngOf(x),['#24425f','#2f5272','#dce8f4','#7f9dbe']));
    /* 눈에 묻힌 오두막 */
    ink(q,`M726 ${B+10}V${B-74}H866V${B+10}Z`,'#3a4560');for(let k=0;k<5;k++)ink(q,`M728 ${B-62+k*15}H864`,null,'#2a344c',2);ink(q,`M700 ${B-66}L796 ${B-150} 892 ${B-66} 880 ${B-54} 796 ${B-126} 712 ${B-54}Z`,'#2a344c');ink(q,`M694 ${B-70}Q700 ${B-90} 740 ${B-124}Q780 ${B-168} 800 ${B-166}Q830 ${B-160} 860 ${B-118}Q894 ${B-88} 898 ${B-68}Q850 ${B-96} 796 ${B-140}Q750 ${B-100} 694 ${B-70}Z`,'#eef4fa');icicles(q,712,884,B-64,r,22);ink(q,`M836 ${B-140}V${B-184}H856V${B-126}Z`,'#3a4560');ink(q,`M832 ${B-186}q14 -10 28 0v6h-28Z`,'#eef4fa');
    late.push(q=>{for(const x of[760,832]){ink(q,`M${x-11} ${B-20}V${B-46}H${x+11}V${B-20}Z`,'#ffdf9a');ink(q,`M${x} ${B-46}V${B-20}M${x-11} ${B-33}H${x+11}`,null,'#2a344c',2.4);shine(q,'#ffc86a',x,B-32,56,.7)}});drift1(q,730,B+16,90,34,'#eef4fa','#9db6d2');drift1(q,880,B+16,80,28,'#eef4fa','#9db6d2')}
  if(i===3){for(const[x,w]of[[250,44],[860,54],[1470,40]])for(const o of[0,-LW,LW])snowTrunk(q,x+o,w,rngOf(x),'#1b2940','#b9cee4');hills(q,14,2,'#5f7a9e','#2c4266');for(const[x,w,h]of[[160,130,40],[420,90,26],[760,150,46],[1080,110,30],[1380,140,42],[1700,120,34]])wrap(x,X=>drift1(q,X,B+12,w,h,'#c9d9ea','#3f5a80'));
    for(const x of[560,640,1200])wrap(x,X=>fir(q,X,B+8,120+x%70,64+x%30,rngOf(x),['#16263c','#1d3049','#a9c0d8','#4f6a8c']))}}
LAYERS[7]=frostLayer;
/* 햇무리를 두른 옅은 겨울 해 */
ORBS[7]=()=>tile(420,420,q=>{q.translate(210,210);shine(q,'#fff6e6',0,0,200,1);shine(q,'#ffffff',0,0,110,.9);oval(q,0,0,44,44,'#fffdf6');q.lineWidth=5;q.strokeStyle='#ffffff55';q.beginPath();q.arc(0,0,140,0,TAU);q.stroke();q.lineWidth=2;q.strokeStyle='#ffe6c488';q.beginPath();q.arc(0,0,136,0,TAU);q.stroke();for(const s of[-1,1])shine(q,'#fff0d8',s*140,0,40,.9)});
SOILS[7]=(g,x0,z,seed)=>{
  const r=soilBase(g,x0,z,seed,['#8fa9c8','#2c4264','#0c1628','#1f3250','#4f6c9455'],['#101c30cc','#8fb0d044'],r=>{for(let k=0;k<9;k++){const x=x0+80+r()*(CH-160),y=ground(x)+54+r()*100,w=26+r()*50;ink(g,`M${x-w} ${y}L${x-w*.4} ${y-13} ${x+w*.3} ${y-9} ${x+w} ${y+2} ${x+w*.4} ${y+13} ${x-w*.5} ${y+10}Z`,'#8fc4ea44','#dff2ff66',1.6);ink(g,`M${x-w*.6} ${y-2}L${x-w*.1} ${y-7}`,null,'#ffffff99',2)}});
  /* 두껍게 쌓인 눈: 아래쪽 선은 옆 땅과 이어져요 */
  const dip=x=>ground(x)+20+6*Math.sin(x*.021)+4*Math.sin(x*.053+1);let d='';for(let x=x0-10;x<=x0+CH+10;x+=8)d+=(d?'L':'M')+x+' '+(ground(x)-1);for(let x=x0+CH+10;x>=x0-10;x-=8)d+='L'+x+' '+dip(x);ink(g,d+'Z',grad(g,-40,70,'#f4f8fc','#dbe7f2','#9fb9d6'));
  for(let k=0;k<46;k++){const x=x0+20+r()*(CH-40);oval(g,x,dip(x)-5-r()*6,12+r()*24,2.4+r()*3,'#8fabcc55')}
  bury(g,x0);rimLine(g,x0,'#ffffff',2.6,0);for(let k=0;k<9;k++){const x=x0+110+r()*(CH-220),w=34+r()*46;let e='';for(let u=-1;u<=1.01;u+=.1)e+=(e?'L':'M')+(x+u*w)+' '+(ground(x+u*w)-Math.cos(u*Math.PI/2)*(6+w*.12));ink(g,e+`L${x+w} ${ground(x+w)+8}L${x-w} ${ground(x-w)+8}Z`,grad(g,ground(x)-14,ground(x)+10,'#ffffff','#cfdeec'))}
  for(let k=0;k<17;k++){const x=x0+20+r()*(CH-40),y=ground(x),h=9+r()*15;for(let j=-1;j<=1;j++){ink(g,`M${x+j*3} ${y+2}Q${x+j*4} ${y-h*.6} ${x+j*h*.4} ${y-h*(1-Math.abs(j)*.2)}`,null,'#5f7a94',1.7);oval(g,x+j*h*.4,y-h*(1-Math.abs(j)*.2),2.6,1.8,'#ffffff')}}
  for(let k=0;k<26;k++){const x=x0+10+r()*(CH-20);g.globalAlpha=.8;oval(g,x,ground(x)+4+r()*10,1.3,1.3,'#ffffff')}g.globalAlpha=1};
PLATS[7]=(g,w,k,r)=>{const L='#1a2a44',cap=(a,b,y,h)=>{let d=`M${a} ${y+6}Q${a-6} ${y-h*.4} ${a+10} ${y-h*.8}`;d+=`Q${(a+b)/2} ${y-h*1.3} ${b-10} ${y-h*.8}Q${b+6} ${y-h*.4} ${b} ${y+6}`;let x=b;while(x>a+16){const l=12+r()*16;d+=`q${-l/2} ${7+r()*5} ${-l} 0`;x-=l}ink(g,d+'Z',grad(g,y-h,y+12,'#ffffff','#dbe8f4','#a9c2dc'),'#5f7fa8',1.8)};
  if(k==='m'){bouncer(g,w,r,['#7f9ec4','#3a527c','#f0f8ff','#9fb0c8','#cfeaff'],()=>{ink(g,`M${-w*.36} 4C${-w*.3} -16 ${w*.24} -18 ${w*.32} 3Q${w*.22} 10 ${w*.12} 3Q${w*.02} 12 ${-w*.1} 4Q${-w*.22} 13 ${-w*.36} 4Z`,grad(g,-14,10,'#ffffff','#cfdeee'),'#7f9cc0',1.4)});return}
  icicles(g,-w/2+8,w/2-8,18,r,64);ink(g,`M${-w/2-4} 4Q${-w/2} 26 ${-w*.24} 26Q0 34 ${w*.26} 26Q${w/2} 24 ${w/2+4} 4Z`,grad(g,0,32,'#7f98b8','#46607f','#22334e'),L,2.4);for(let j=0;j<5;j++)ink(g,`M${-w*.4+j*w*.18} 12q${w*.06} 6 ${w*.12} 1`,null,'#a9c4e066',1.8);cap(-w/2-8,w/2+8,3,7);
  sprig(g,-w*.5+4,2,26,-1.1,'#3a5f78','#dff0fa');sprig(g,w*.5-4,2,24,1.1,'#3a5f78','#dff0fa')};
PROPS[7]=[
  /* 등불을 단 어린 전나무 */
  art2(190,280,95,268,q=>{fir(q,0,4,244,150,rngOf(9),['#2f5570','#3d6884','#f6fafd','#a9c2da']);for(const[x,y,s]of[[-34,-78,.62],[36,-122,.52],[-14,-160,.46]])q.drawImage(lanternArt,x-20*s,y,40*s,58*s);drift1(q,-8,10,70,24,'#ffffff','#b9cde2')},{gray:.1,dark:'#8a9cc0',lit:'#ffffff'}),
  /* 눈 모자를 쓴 돌과 얼음 기둥 */
  art2(180,150,90,138,q=>{const c=['#f2fbff','#a9d4f0','#6f9fd0','#ffffff'];prism(q,-30,6,84,13,-.2,c);prism(q,36,6,70,12,.26,c);prism(q,6,6,118,17,.03,c);prism(q,-54,6,44,9,-.44,c);prism(q,62,6,38,8,.5,c);rockAt(q,-14,8,44,38,'#7f94b0','#3a4c6a');drift1(q,-18,-26,40,18,'#ffffff','#cfdeee');drift1(q,20,10,70,18,'#ffffff','#b9cde2')},{gray:.06,dark:'#8fa4cc',lit:'#ffffff'})];
PROPGLOW[7]=(q,n,a)=>{if(a)for(const[x,y,r]of[[-34,-60,46],[36,-107,40],[-14,-147,36]])shine(g,'#ffcf85',x,y,r,.7);else shine(g,'#dff4ff',4,-70,80,.36+.1*Math.sin(n+q.x))};
FRONT[7]={low(q,r){for(let i=0;i<9;i++){const x=i/9*FW+r()*80;drift1(q,x,FH+4,150,60+r()*50,'#4c668c','#1d2f4c')}},
  top(q,r){for(let i=0;i<8;i++){const x=i/8*FW+r()*90,w=90+r()*60;ink(q,`M${x-w} -10Q${x} ${40+r()*30} ${x+w} -10Z`,'#0a1424');ink(q,`M${x-w} -10Q${x} ${26+r()*14} ${x+w} -10Z`,'#4c668c');icicles(q,x-w*.6,x+w*.6,18,r,90,'#5f7ea8','#22365a')}}};
DOORTRIM[7]={rock:['#8fa6c4','#3a4c6a'],trim(q,i,r,F){if(i%3===1){q.rotate(Math.PI);icicles(q,-9,9,-16,r,0);q.rotate(-Math.PI);prism(q,0,4,16+r()*10,4,(r()-.5)*.6,['#f2fbff','#a9d4f0','#6f9fd0','#ffffff'])}else ink(q,'M-13 2Q-12 -11 0 -12Q12 -11 13 2Q6 -3 0 1Q-6 -3 -13 2Z','#f6fafd','#7f9cc0',1.4)}};

/* ===== 8 별이 지는 언덕: 트인 밤하늘, 꼬리를 끌고 박힌 별, 옛 천문대 ===== */
/* 땅에 박힌 별: 갈라진 틈이 아직 뜨거워요. 꼬리는 하늘로 비스듬히 남아요 */
function fallen(q,x,y,s,c,r,tail){const P=[[-1,.2],[-1.06,-.5],[-.5,-1.1],[.24,-1.2],[.92,-.66],[1.04,.1],[.5,.5],[-.5,.5]].map(([a,b])=>[x+a*s*(.9+r()*.2),y+b*s*(.9+r()*.2)]),d='M'+P.map(p=>p.join(' ')).join('L')+'Z',m=[x-.06*s,y-.34*s];
  late.push(q=>{if(tail){q.save();q.translate(x,y-s*.5);q.rotate(tail);const g0=q.createLinearGradient(0,0,0,-s*13);g0.addColorStop(0,'#ffe6a8cc');g0.addColorStop(.3,'#ffe6a855');g0.addColorStop(1,'#cfdcff00');ink(q,`M${-s*.95} 0Q${-s*.4} ${-s*6} 0 ${-s*13}Q${s*.4} ${-s*6} ${s*.95} 0Z`,g0);ink(q,`M${-s*.24} 0L0 ${-s*9} ${s*.24} 0Z`,'#ffffff77');q.restore()}shine(q,'#ffd98a',x,y-s*.3,s*3.6,.75);
    ink(q,d,c[0]);ink(q,`M${P[0].join(' ')}L${P[1].join(' ')}L${P[2].join(' ')}L${m.join(' ')}Z`,c[1]);const k=[P[1],P[3],P[5],P[6]].map(p=>`M${m.join(' ')}L${lerp(m[0],p[0],.5)+s*.1} ${lerp(m[1],p[1],.5)-s*.08}L${p.join(' ')}`).join('');ink(q,k,null,'#ffb84a',s*.17);ink(q,k,null,'#fff8dc',s*.07);shine(q,'#fff0c0',...m,s*1.1,.9)});
  ink(q,`M${x-s*2.6} ${y+s*.7}Q${x-s*1.7} ${y-s*.14} ${x-s*1.1} ${y+s*.16}Q${x} ${y+s*.7} ${x+s*1.1} ${y+s*.16}Q${x+s*1.8} ${y-s*.2} ${x+s*2.7} ${y+s*.7}Z`,c[2])}
/* 별자리가 새겨진 선돌 */
const LINE8=[[-.3,-.2],[.1,-.34],[.34,-.5],[.02,-.62],[-.28,-.74],[.2,-.84]];
function menhir(q,x,y,h,w,a,c,glow){q.save();q.translate(x,y);q.rotate(a);ink(q,`M${-w} 10L${-w*.92} ${-h*.7}Q${-w*.8} ${-h} ${-w*.1} ${-h*1.02}Q${w*.7} ${-h*.98} ${w*.86} ${-h*.72}L${w} 10Z`,c[0]);ink(q,`M${w*.3} 10L${w*.36} ${-h*.98}Q${w*.8} ${-h*.92} ${w*.86} ${-h*.72}L${w} 10Z`,c[2]);ink(q,`M${-w} 8L${-w*.92} ${-h*.7}Q${-w*.8} ${-h} ${-w*.1} ${-h*1.02}`,null,c[1],Math.max(1.6,w*.07));q.restore();
  const f=q=>{q.save();q.translate(x,y);q.rotate(a);ink(q,'M'+LINE8.map(([u,v])=>`${u*w*1.4} ${v*h}`).join('L'),null,'#ffe6a888',Math.max(1,w*.05));for(const[u,v]of LINE8){shine(q,'#ffe08a',u*w*1.4,v*h,w*.34,.8);oval(q,u*w*1.4,v*h,w*.07,w*.07,'#fffbe6')}q.restore()};glow?f(q):late.push(f)}
/* 바람에 누운 긴 풀 */
const windGrass=(q,x,y,h,n,r,c,lit)=>{for(let i=0;i<n;i++){const X=x+(r()-.5)*h*1.1,H=h*(.5+r()*.5),l=H*(.5+r()*.35),w=Math.max(1.3,H*.016);ink(q,`M${X-w} ${y+6}Q${X+l*.1} ${y-H*.8} ${X+l} ${y-H*.86}Q${X+l*.24} ${y-H*.66} ${X+w*1.6} ${y+6}Z`,i%3?c:lit);if(i%4===0)for(let j=0;j<4;j++)oval(q,X+l-j*w*3.4,y-H*.86+j*w*1.1-w,w*2.2,w,lit,.3)}};
function starLayer(q,i){const r=rngOf(2130+i*47),B=BASE;
  if(i===0){late.push(q=>{ // 은하수와 별
      const s=rngOf(77);for(let k=0;k<26;k++){const u=k/26,x=u*LW,y=B-430+Math.sin(u*TAU)*110;shine(q,k%3?'#8fa9e8':'#e6cfa8',x,y,150+s()*90,.16)}for(let k=0;k<520;k++){const b=k<330,x=s()*LW,u=x/LW,y=b?B-430+Math.sin(u*TAU)*110+(s()+s()-1)*120:B-120-s()*620,z=.5+s()*s()*1.7;q.globalAlpha=.35+s()*.6;oval(q,x,y,z,z,['#ffffff','#cfdcff','#ffe9c0'][k%3])}q.globalAlpha=1;for(let k=0;k<12;k++){const x=s()*LW,y=B-160-s()*430;shine(q,'#dfe6ff',x,y,16,.9);oval(q,x,y,1.8,1.8,'#ffffff')}});
    hills(q,58,1,'#6a7698','#a39a8c');hills(q,30,4,'#7f86a0','#b9a98c')}
  if(i===1){const c=['#34406c','#7f8cb8','#46527e'];hills(q,56,2,'#3f4c7c','#5f6a90');for(const[x,s,t]of[[380,17,.62],[1040,24,.55],[1580,15,.66]])wrap(x,X=>fallen(q,X,hillAt(x,56,2)-2,s,c,rngOf(x),t));
    /* 둘러선 돌 */
    for(let k=0;k<6;k++){const x=690+k*34,h=34+(k*17%3)*9;menhir(q,x,hillAt(x,56,2)+4,h,9,(k-2.5)*.03,['#3a4674','#8f9cc4','#2c3660'],0)}ink(q,`M684 ${hillAt(690,56,2)-40}l44 -4v8l-44 4Z`,'#3a4674')}
  if(i===2){const c=['#262e58','#6472a4','#2c376a'],H=x=>hillAt(x,42,3.4);hills(q,42,3.4,'#25305e','#3f4c78');
    /* 옛 천문대: 둥근 지붕이 갈라져 있고 긴 망원경이 나와 있어요 */
    const x=560,y=H(560)+14;ink(q,`M${x-70} ${y}L${x-62} ${y-110}H${x+62}L${x+70} ${y}Z`,'#2b3668');ink(q,`M${x-76} ${y-108}H${x+76}V${y-122}H${x-76}Z`,'#39457c');q.save();q.translate(x+10,y-150);q.rotate(.72);ink(q,'M-13 30L-15 -104H15L13 30ZM-19 -104H19V-122H-19Z','#46538c');ink(q,'M-13 26L-15 -100',null,'#a9b6e0',2.4);q.restore();ink(q,`M${x-66} ${y-122}C${x-66} ${y-190} ${x-20} ${y-206} ${x+6} ${y-204}L${x+2} ${y-122}Z`,'#2b3668');ink(q,`M${x+40} ${y-122}Q${x+44} ${y-160} ${x+36} ${y-186}Q${x+64} ${y-166} ${x+66} ${y-122}Z`,'#2b3668');ink(q,`M${x-66} ${y-122}C${x-66} ${y-190} ${x-20} ${y-206} ${x+6} ${y-204}M${x-70} ${y-4}L${x-62} ${y-108}`,null,'#8f9cd0',2.4);
    late.push(q=>{for(const X of[x-30,x+26]){ink(q,`M${X-8} ${y-40}V${y-66}Q${X} ${y-80} ${X+8} ${y-66}V${y-40}Z`,'#ffe0a0');shine(q,'#ffcf7a',X,y-56,42,.7)}shine(q,'#ffe6a8',x+20,y-126,60,.4)});
    for(const[x,s,t]of[[1150,40,.58],[1720,22,.7]])wrap(x,X=>fallen(q,X,H(x)-4,s,c,rngOf(x),t));
    /* 바람에 휜 나무 */
    const X=230,Y=H(230)+8;stem(q,[[X,Y],[X+6,Y-70],[X+34,Y-130],[X+90,Y-168]],11,3,'#1f2850','#6472a488');for(const[a,b,w]of[[120,-176,62],[78,-196,56],[150,-154,44],[52,-158,40]])ink(q,`M${X+a-w} ${Y+b+6}Q${X+a-w*.4} ${Y+b-24} ${X+a+w*.5} ${Y+b-14}Q${X+a+w*1.3} ${Y+b-6} ${X+a+w*1.5} ${Y+b+4}Q${X+a+w*.3} ${Y+b+18} ${X+a-w} ${Y+b+6}Z`,'#232e5c');
    menhir(q,1420,H(1420)+8,150,30,-.06,['#2b3668','#8f9cd0','#1f2850']);menhir(q,1490,H(1490)+8,104,24,.1,['#2b3668','#8f9cd0','#1f2850']);for(const x of[60,860,940,1320,1600])windGrass(q,x,H(x)+6,70,12,r,'#5f5668','#a08c70')}
  if(i===3){hills(q,18,1.4,'#101736','#0a0f26');menhir(q,430,B+8,300,52,-.07,['#141c40','#46558c','#0c1230']);menhir(q,1260,B+8,230,46,.09,['#141c40','#46558c','#0c1230']);
    /* 부서진 천구의 */
    for(const[R,a]of[[104,.4],[84,-.7],[104,1.5]]){q.save();q.translate(860,B-96);q.rotate(a);q.lineWidth=9;q.strokeStyle='#141c40';q.beginPath();q.ellipse(0,0,R,R*.42,0,a===1.5?.9:0,a===1.5?5.6:TAU);q.stroke();q.lineWidth=1.8;q.strokeStyle='#46558c';q.beginPath();q.ellipse(0,-3,R,R*.42,0,Math.PI,TAU);q.stroke();q.restore()}oval(q,860,B-96,20,20,'#141c40');ink(q,`M852 ${B-78}L846 ${B+10}H874L868 ${B-78}ZM820 ${B+14}L834 ${B-4}H886L900 ${B+14}Z`,'#141c40');late.push(['#ffe08a',860,B-96,70,.6],q=>oval(q,860,B-96,8,8,'#fff4c8'));
    for(let k=0;k<11;k++){const x=k*LW/11+r()*90;wrap(x,X=>windGrass(q,X,B+4,110+(x%80),15,rngOf(k),'#0d1128','#574c4c'))}}}
LAYERS[8]=starLayer;
/* 긴 꼬리를 단 혜성 */
ORBS[8]=()=>tile(560,400,q=>{q.translate(280,200);for(const[a,l,w,c]of[[-.62,250,54,'#ffd98a'],[-.5,230,30,'#cfdcff'],[-.74,200,20,'#fff6dc']]){q.save();q.rotate(a);const d=q.createLinearGradient(0,0,l,0);d.addColorStop(0,c+'cc');d.addColorStop(.4,c+'44');d.addColorStop(1,c+'00');ink(q,`M0 ${-w*.24}Q${l*.5} ${-w*.5} ${l} ${-w}V${w}Q${l*.5} ${w*.5} 0 ${w*.24}Z`,d);q.restore()}for(let i=0;i<3;i++)shine(q,'#ffd98a',0,0,110,1);shine(q,'#ffffff',0,0,52,1);shine(q,'#ffffff',0,0,40,1);oval(q,0,0,15,15,'#ffffff')});
SOILS[8]=(g,x0,z,seed)=>{
  const r=soilBase(g,x0,z,seed,['#3a4a80','#141d42','#050816','#0e1636','#34457a55'],['#070b1ecc','#6f82b844'],r=>{ // 땅속의 별자리
    for(let k=0;k<6;k++){let x=x0+90+r()*(CH-280),y=ground(x)+50+r()*60,p='',L=[];for(let i=0;i<5;i++){L.push([x,y]);p+=(i?'L':'M')+x+' '+y;x=clamp(x+18+r()*36,x0+50,x0+CH-50);y+=(r()-.5)*56}g.globalAlpha=.55;ink(g,p,null,'#ffe6a8',1.2);g.globalAlpha=1;for(const[X,Y]of L){shine(g,'#ffe08a',X,Y,13,.7);oval(g,X,Y,1.8,1.8,'#fff8dc')}}
    for(let k=0;k<60;k++){g.globalAlpha=.3+r()*.5;const x=x0+30+r()*(CH-60);oval(g,x,ground(x)+20+r()*150,1.1,1.1,'#cfdcff')}g.globalAlpha=1});
  for(let k=0;k<44;k++){const x=x0+16+r()*(CH-32),y=ground(x);for(let i=0;i<7;i++)oval(g,x+(r()-.5)*28,y+5+r()*5,2+r()*6,2+r()*3,['#5a5570','#7f7468','#3c3f64'][r()*3|0])}
  bury(g,x0);rimLine(g,x0,'#f0d99a90');
  for(let x=x0;x<x0+CH;x+=5){const h=6+r()*16,l=h*(.35+r()*.5),y=ground(x);g.strokeStyle=['#e6cf94','#b39a68','#6f6a78','#8fa2d8'][r()<.12?3:r()*3|0];g.lineWidth=1.700;g.beginPath();g.moveTo(x,y+3);g.quadraticCurveTo(x+l*.1,y-h*.7,x+l,y-h);g.stroke()}
  for(let k=0;k<9;k++){const x=x0+60+r()*(CH-120),y=ground(x)+2,s=4+r()*6;shine(g,'#ffd98a',x,y-s*.4,s*5,.6);ink(g,`M${x-s} ${y+2}L${x-s*.8} ${y-s*.8} ${x+s*.1} ${y-s*1.3} ${x+s} ${y-s*.4} ${x+s*.8} ${y+3}Z`,'#4a4668','#070b1e',1.4);ink(g,`M${x-s*.8} ${y-s*.8}L${x} ${y-s*.3} ${x+s} ${y-s*.4}M${x} ${y-s*.3}L${x+s*.1} ${y+2}`,null,'#ffe6a0',1.6)}};
PLATS[8]=(g,w,k,r)=>{const L='#080d22';
  if(k==='m'){bouncer(g,w,r,['#5a72b8','#232f62','#ffe6a8','#7f8cb4','#ffe08a'],()=>{ink(g,`M${-w*.28} 8L${-w*.12} -1 ${w*.02} 5 ${w*.16} -3 ${w*.3} 8`,null,'#ffe6a888',1.2);for(const[u,y]of[[-.28,8],[-.12,-1],[.02,5],[.16,-3],[.3,8]])shine(g,'#ffe6a8',u*w,y,7,.9)});return}
  ink(g,`M${-w/2-8} 0H${w/2+8}Q${w/2-2} 16 ${w*.36} 20L${w*.26} 34 ${w*.12} 38 ${w*.04} 58 ${-w*.08} 52 ${-w*.18} 34 ${-w*.32} 28Q${-w/2} 18 ${-w/2-8} 0Z`,grad(g,0,56,'#5f72ac','#333f74','#151d42'),L,2.6);ink(g,`M${-w*.32} 26L${-w*.2} 12 ${-w*.18} 34M${-w*.2} 12L${w*.02} 20 ${-w*.08} 52M${w*.02} 20L${w*.2} 10 ${w*.26} 34`,null,'#8fa2dc55',1.8);
  ink(g,`M${-w*.02} 24L${w*.04} 34 ${-w*.03} 44`,null,'#ffb84a',4);ink(g,`M${-w*.02} 24L${w*.04} 34 ${-w*.03} 44`,null,'#fff6d0',1.6);shine(g,'#ffd98a',w*.01,34,44,.7);for(const[x,y,s]of[[-w*.3,58,5],[w*.24,62,6],[w*.12,80,4],[-w*.12,78,3.4]]){ink(g,`M${x-s} ${y}L${x-s*.3} ${y-s} ${x+s} ${y-s*.5} ${x+s*.7} ${y+s*.8} ${x-s*.4} ${y+s}Z`,'#46548c',L,1.6)}
  ink(g,`M${-w/2-7} .500H${w/2+7}`,null,'#cfdcff',2);for(let x=-w/2-4;x<w/2+4;x+=5){const h=4+r()*11;ink(g,`M${x} 1Q${x+h*.1} ${-h*.7} ${x+h*.6} ${-h}`,null,['#e6cf94','#b39a68','#8fa2d8'][r()<.12?2:r()*2|0],1.7)}};
PROPS[8]=[
  art2(150,250,75,238,q=>{const s=['#6272aa','#cfdcff','#333f72'];ink(q,'M-56 8Q-30 -10 0 -8Q34 -12 58 8Z','#3a4778','#0a0f26',2.2);q.save();ink(q,'M-34 6L-31 -160Q-28 -216 -4 -220Q24 -216 29 -164L34 6Z',grad(q,-220,6,'#8a98cc','#4d5b92','#232d58'),'#0a0f26',2.8);q.restore();ink(q,'M10 4L12 -214Q26 -204 29 -164L34 6Z','#232d5866');menhir(q,0,0,1,1,0,['#0000','#0000','#0000'],1);q.translate(0,-6);ink(q,'M'+LINE8.map(([u,v])=>`${u*46} ${v*210}`).join('L'),null,'#ffe6a8aa',2);for(const[u,v]of LINE8){shine(q,'#ffe08a',u*46,v*210,15,.9);oval(q,u*46,v*210,3,3,'#fffbe6')}windGrass(q,-36,8,34,7,rngOf(4),'#a08a5c','#ecd59a');windGrass(q,30,8,30,6,rngOf(5),'#a08a5c','#ecd59a')}),
  /* 구덩이에 박힌 별 */
  art2(210,150,105,132,q=>{ink(q,'M-96 10Q-76 -22 -46 -16Q-24 -2 0 0Q28 -2 48 -18Q78 -24 98 10Z',grad(q,-22,10,'#5a6aa2','#232d58'),'#0a0f26',2.4);const P='M-38 -8L-44 -44 -18 -74 14 -80 42 -52 44 -14 20 2 -20 2Z';ink(q,P,grad(q,-80,2,'#8f86a8','#54507c','#2a2a50'),'#0a0f26',2.8);ink(q,'M-38 -8L-44 -44 -18 -74 -4 -34Z','#b0a8c455');const k='M-4 -34L-18 -74M-4 -34L14 -46 42 -52M-4 -34L-24 -24 -42 -26M-4 -34L6 -14 20 2M14 -46L14 -80';ink(q,k,null,'#c8642a',6);ink(q,k,null,'#ffb84a',3);ink(q,k,null,'#fff6d0',1.2);for(const x of[-78,-58,62,82])ink(q,`M${x-6} 8L${x-2} -8 ${x+6} -2 ${x+8} 8Z`,'#46548c','#0a0f26',1.6);windGrass(q,-86,10,26,6,rngOf(7),'#a08a5c','#ecd59a');windGrass(q,74,10,26,6,rngOf(8),'#a08a5c','#ecd59a')},{gray:.1})];
PROPGLOW[8]=(q,n,a)=>a?shine(g,'#ffe08a',0,-120,80,.3+.12*Math.sin(n*1.1+q.x)):(shine(g,'#ffcf6a',0,-38,96,.6+.1*Math.sin(n*1.7+q.x)),shine(g,'#fff0c0',-2,-36,40,.9));
FRONT[8]={low(q,r){for(let i=0;i<13;i++)windGrass(q,i/13*FW+r()*60,FH+8,120+r()*90,15,r,'#01020a','#01020a')},top(q,r){}};
DOORTRIM[8]={rock:['#5a6aa2','#232d58'],trim(q,i,r,F){if(i%2)ink(q,'M-8 4L-7 -8 0 -15 8 -7 7 4Z',F[1],F[0],1.8);else{shine(q,'#ffe08a',0,-8,13,.9);ink(q,'M0 -16L5 -8 0 0 -5 -8Z','#ffe9b0',F[0],1.4)}}};
