/* ===== 새 지역 다섯의 배경과 땅 =====
   4 안개 호수, 5 가시덤불 성, 6 수정 동굴, 7 서리 숲, 8 별이 지는 언덕.
   art-zones.js의 표에 지역마다 한 줄씩 더하고, 층(LAYERS), 땅(SOILS), 발판(PLATS), 풍경(PROPS), 맨 앞(FRONT)을 그려요.
   모두 방에 들어갈 때 한 번만 그려요. 파일을 읽을 때는 아무것도 그리지 않아요. */
const LANDS={
  4:{sun:'#eef6ff',ray:'214,236,255',fog:'#b4cfda',fogA:1,mote:['#ffe9b8','#cfeaff'],sky:[[0,'#0a1523'],[.16,'#1c3a52'],[.32,'#53809a'],[.45,'#9fc3cc'],[.56,'#dbe8e2'],[1,'#dbe8e2']],
    wash:[['#7fa3b8','#d3e2e0',.66],['#456a80','#8fb4c0',.68],['#1f3a4e','#4a7086',.68],['#07121c','#16303f',.76]],
    dark:'#030a12',mood:[.84,.86,.92],cool:'#a9dcf2',deep:{band:['#122c3c','#1d4456'],hole:'#050f18',rim:'#5f92a8',bone:'#a9c0c4',dim:'#254c60',glow:'#8fd8ff'},bury:['boat','fish','jars','shell','fish','lantern'],
    herb:['#f2fbff','#d9ecff','#6fa0e0','#a9ccff'],light:[['#9ab8d8',.34,0],['#1a4a6a',.55,1]],frame:['#0f2230','#5a6f78','#cfe6ea'],plat:{dark:'#66758c'}},
  5:{sun:'#fff0b8',ray:'255,238,176',fog:'#b8ad72',fogA:.62,mote:['#ffe6a0','#d8e0a0'],sky:[[0,'#0a0f0e'],[.16,'#1f2c26'],[.32,'#596440'],[.45,'#a89f5e'],[.57,'#e6d898'],[1,'#e6d898']],
    wash:[['#767c52','#cabd80',.6],['#3d4a39','#80805a',.68],['#1f2a24','#455040',.7],['#080d0b','#18211b',.76]],
    dark:'#060a08',mood:[.88,.88,.82],cool:'#e6e0a0',deep:{band:['#20281f','#363d2c'],hole:'#0a0e0a',rim:'#8a8a62',bone:'#b9b48c',dim:'#4a5238',glow:'#ffe08a'},bury:['sword','helm','roots','jars','sword','lantern'],
    herb:['#fffbe6','#fff0c4','#c2a24a','#ffe6a0'],light:[['#c9a03a',.34,0],['#3a4a1a',.6,1]],frame:['#12160f','#5b5f48','#d9cf9a'],plat:{dark:'#6a7066'}}};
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
