/* ===== 다리와 팔이 따로 움직이는 큰 적 그림 =====
   paint…는 몸(한 번만 그려 둠), …Leg와 …Arm은 매번 그리는 부분이에요. art-mobs.js가 가져다 써요. */
const art2=(w,h,ax,ay,paint)=>({c:tile(w,h,q=>{q.translate(ax,ay);paint(q)},1.7),w,h,ax,ay});
const put2=a=>g.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);
const grad=(q,y0,y1,...L)=>{const d=q.createLinearGradient(0,y0,0,y1);L.forEach((c,i)=>d.addColorStop(i/(L.length-1),c));return d};
/* 마지막 보스 사슴: 몸, 다리, 갈기를 따로 그려서 걸을 때 다리가 움직이고 갈기가 타올라요 */
function paintStag(q){const hide=grad(q,-226,-70,'#6a4f74','#3a2b4c','#1a1326');
  ink(q,'M-92 -140Q-122 -140 -128 -112Q-112 -118 -94 -112Z',hide,'#0c0914',2);
  ink(q,'M-98 -112C-108 -152 -80 -176 -42 -168C-8 -160 20 -166 46 -178C62 -194 76 -212 90 -226Q106 -238 124 -227L154 -207Q159 -193 143 -188L119 -185C110 -160 106 -142 94 -116C84 -86 60 -70 32 -82C0 -95 -30 -93 -54 -80C-80 -70 -94 -90 -98 -112Z',hide,'#0c0914',3);
  ink(q,'M88 -224Q70 -238 58 -234Q66 -218 86 -212Z',hide,'#0c0914',2);ink(q,'M-86 -128C-84 -152 -62 -162 -40 -158M100 -140Q92 -108 66 -90M126 -222L148 -206',null,'#a98bb8',2.2);ink(q,'M96 -150Q112 -132 104 -104Q92 -118 82 -100Q80 -126 96 -150Z','#4a3560');oval(q,150,-199,3.5,2.6,'#0c0914');
  for(const[c,w]of[['#0c0914',12],['#c96a48',6.5],['#ffc08a',1.6]])ink(q,'M98 -228C92 -256 72 -272 44 -282C24 -290 16 -304 16 -318M70 -270C62 -288 64 -304 74 -316M44 -282C30 -276 18 -276 4 -284M112 -230C120 -258 140 -276 166 -284C180 -292 184 -304 182 -318M140 -272C142 -292 136 -306 126 -316M166 -284C176 -276 188 -276 198 -284',null,c,w);
  ink(q,'M-18 -146Q6 -168 30 -146Q36 -108 6 -96Q-24 -108 -18 -146Z','#0a0710','#e58a5a',2.5)}
function stagLeg(q,x,k,far){const front=x>0,kx=x+k*20+(front?5:-9),fx=x+k*36+(front?0:3),ky=-46-Math.max(0,k)*7,fy=-Math.max(0,k)*13,c=far?'#1d1629':'#33264a',w=front?15:19;
  ink(q,`M${x-w} -104Q${x-w*.9} -70 ${kx-7} ${ky}L${fx-6} ${fy-6}H${fx+7}L${kx+7} ${ky}Q${x+w*.9} -70 ${x+w} -104Z`,c,'#0c0914',2.2);ink(q,`M${fx-7} ${fy-9}H${fx+8}L${fx+11} ${fy+1}H${fx-8}Z`,'#e2703f','#0c0914',1.6);if(!far)ink(q,`M${x+w*.45} -96Q${x+w*.4} -70 ${kx+4} ${ky}`,null,'#8d6fa0',1.8)}
const MANE=[[88,-222],[72,-206],[56,-190],[36,-176],[12,-166],[-14,-164],[-40,-168],[-66,-166],[-88,-148]];
function drawStag(q,n){const run=Math.min(1,Math.abs(q.vx)/60),v=q.x*.03,L=[[-78,1.6,1],[-54,0,0],[42,.4,1],[64,2.2,0]],leg=f=>{for(const[x,o,far]of L)if(!!far===f)stagLeg(g,x,run*Math.sin(v+o),far)};leg(true);put2(stagBody);leg(false);
  MANE.forEach(([x,y],i)=>{const t=calm?i:n*5+i*1.3,h=26+(i%3)*7+Math.sin(t)*6,b=-14-run*12+Math.sin(t*.8)*5;for(const[c,f]of[['#d2452e',1],['#ff9a4a',.62],['#ffe0a0',.3]])ink(g,`M${x-9*f} ${y+6}Q${x-10*f+b*.3} ${y-h*f*.5} ${x+b*f} ${y-h*f}Q${x+11*f+b*.2} ${y-h*f*.4} ${x+9*f} ${y+6}Z`,c)})}
/* 재늑대, 돌등거북, 포자 임금: 다리와 팔을 따로 움직여요 */
function paintWolf(q){const fur=grad(q,-70,-14,'#a8898c','#6a4d57','#3d2a38');
  ink(q,'M-34 -36Q-50 -40 -58 -56Q-62 -70 -52 -80Q-54 -62 -40 -58Q-30 -52 -26 -44Z',grad(q,-80,-34,'#ffd08a','#ff8a4a','#6a3a40'),'#251a26',1.8);
  ink(q,'M-42 -30Q-44 -50 -22 -50Q-4 -48 10 -54Q30 -60 38 -46Q42 -30 26 -20Q8 -18 -6 -26Q-22 -18 -34 -18Q-42 -22 -42 -30Z',fur,'#251a26',2.2);for(let i=0;i<7;i++)ink(q,`M${-30+i*9} ${-48-i*1.2}l${-4+i%2*2} ${-13-i%3*3} 11 9Z`,i%2?'#ffb060':'#ff7a42');
  ink(q,'M20 -48L22 -74 34 -60 42 -76 48 -56Q60 -52 72 -42Q72 -34 60 -33L48 -30Q30 -26 20 -48Z',fur,'#251a26',2.2);ink(q,'M70 -42L64 -44',null,'#251a26',4);ink(q,'M48 -32L52 -27 55 -33 59 -28 62 -34',null,'#fff0dc',2);ink(q,'M38 -55L52 -51',null,'#251a26',2.4);ink(q,'M20 -44Q14 -32 22 -24',null,'#d6b4ae88',2)}
const wolfLeg=(q,x,k,far)=>{const kx=x+k*9+(x>0?2:-5),fx=x+k*17+(x>0?1:2),ky=-13-Math.max(0,k)*3,fy=-Math.max(0,k)*6;ink(q,`M${x-9} -32Q${x-9} -20 ${kx-4} ${ky}L${fx-4} ${fy}H${fx+8}L${fx+5} ${fy-4}L${kx+4} ${ky}Q${x+10} -20 ${x+9} -32Z`,far?'#38283a':'#6a4d57','#251a26',1.8)};
function paintTurtle(q){const skin=grad(q,-100,4,'#a9c98c','#567f64','#24494a'),rock=grad(q,-150,-14,'#b7c4b2','#66817d','#29454d');
  ink(q,'M-96 -28Q-126 -28 -140 -4Q-114 -4 -92 -14Z',skin,'#173036',2.5);
  ink(q,'M70 -34Q86 -70 108 -84Q130 -100 152 -88Q166 -78 166 -62L160 -54 150 -56 146 -44Q120 -32 92 -16Z',skin,'#173036',3);ink(q,'M162 -58Q142 -58 128 -50',null,'#173036',2.6);ink(q,'M152 -56l3 8 4 -8M140 -54l3 7 4 -7','#fff6dc');ink(q,'M116 -86Q132 -92 150 -80L146 -74Q130 -80 118 -76Z','#33584f','#173036',1.8);oval(q,134,-67,14,8,'#132a30');for(const[x,y]of[[96,-56],[104,-46],[92,-42]])oval(q,x,y,3.5,2.6,'#3f6a56');
  ink(q,'M-112 -20C-118 -86 -68 -142 0 -146C70 -142 112 -86 106 -20Q0 0 -112 -20Z',rock,'#173036',3.4);
  ink(q,'M-34 -112H32L56 -66 30 -28H-34L-58 -66Z',grad(q,-112,-28,'#ffffff30','#ffffff08'),'#25444b',4);ink(q,'M-34 -112L-52 -132M32 -112L54 -130M56 -66L102 -58M-58 -66L-108 -58M30 -28L36 -10M-34 -28L-40 -10',null,'#25444b',4);
  ink(q,'M-20 -96L-6 -78 -18 -60 2 -44M70 -92L62 -76 78 -60M-82 -84L-70 -70 -84 -50',null,'#7dffd8',3);ink(q,'M-20 -96L-6 -78 -18 -60 2 -44M70 -92L62 -76 78 -60M-82 -84L-70 -70 -84 -50',null,'#f0fffa',1);ink(q,'M-106 -26Q0 -8 100 -26',null,'#dfe9cd',3.4);
  for(const[x,y,h,r]of[[-74,-108,38,-.6],[-38,-134,46,-.25],[4,-144,46,.03],[46,-132,44,.32],[80,-100,34,.66]]){q.save();q.translate(x,y);q.rotate(r);ink(q,`M-12 8L-9 ${-h*.62}L0 ${-h}L10 ${-h*.55}L13 8Z`,grad(q,-h,8,'#eafff8','#74dcc8','#2a7d7c'),'#1c5257',2.2);ink(q,`M-2 2L0 ${-h+6}`,null,'#ffffffaa',1.6);q.restore()}moss(q,-22,-132,44,rngOf(3));moss(q,-92,-66,30,rngOf(4));moss(q,86,-70,28,rngOf(9))}
const turtleLeg=(q,x,k,far)=>{const fx=x+k*15,fy=2-Math.max(0,k)*9;ink(q,`M${x-20} -40Q${x-22} -14 ${fx-19} ${fy}H${fx+20}Q${x+22} -14 ${x+20} -40Z`,far?'#2b4f4c':'#5d8a69','#173036',2.6);if(!far)for(const d of[-11,1,13])ink(q,`M${fx+d-5} ${fy}q5 -9 10 0Z`,'#eaf2d0','#173036',1.4)};
function paintKing(q){ink(q,'M-60 6C-74 -40 -66 -86 -40 -120H40C66 -86 74 -40 60 6L44 -4 30 8 14 -4 0 8 -14 -4 -30 8 -44 -4Z',grad(q,-120,6,'#7b3f9c','#4a2370','#2a1248'),'#241036',3);
  ink(q,'M-42 0C-56 -50 -42 -92 -34 -128H34C42 -92 56 -50 42 0Q0 14 -42 0Z',grad(q,-128,4,'#fff0ff','#cfaee2','#7a5aa0'),'#38194f',3);for(const s of[-1,1])oval(q,s*26,3,25,10,'#8c74ab');
  for(const x of[-12,18])oval(q,x,-78,13,14,'#3a1c55');ink(q,'M-30 -98L-2 -88M36 -98L8 -88',null,'#4b2a66',6);
  ink(q,'M-30 -56Q-14 -66 3 -58Q20 -66 36 -56Q34 -26 20 -14L14 -24 8 -6 0 -18 -8 -4 -14 -20 -20 -10Q-32 -26 -30 -56Z',grad(q,-64,-4,'#ffffff','#e3c8f4','#b58fd2'),'#7a5aa0',1.8);ink(q,'M-8 -52Q3 -44 14 -52',null,'#4b2a66',3.4);
  ink(q,'M-112 -112C-118 -186 -56 -222 0 -222C56 -222 118 -186 112 -112Q56 -90 0 -94Q-56 -90 -112 -112Z',grad(q,-222,-96,'#ff9ad2','#a848b8','#4d2673'),'#30153f',3.4);ink(q,'M-98 -140C-92 -182 -52 -206 -18 -210',null,'#ffd6f0aa',4);for(const[x,y,r]of[[-62,-160,16],[-12,-190,18],[48,-168,15],[84,-130,10],[-90,-126,9],[10,-138,12],[-38,-124,8]]){oval(q,x,y+2,r,r*.8,'#6a2f8a66');oval(q,x,y,r,r*.8,'#ffe6f6')}for(let i=-7;i<=7;i++)ink(q,`M${i*13} -102L${i*5} -92`,null,'#f0d4ff99',2);
  ink(q,'M-40 -214L-50 -256 -22 -234 0 -268 22 -234 50 -256 40 -214Q0 -202 -40 -214Z',grad(q,-268,-206,'#fff2b8','#ffcf62','#c07f2e'),'#5a3210',2.5);for(const[x,c]of[[-22,'#7fe0ff'],[0,'#ff7a9c'],[22,'#7fe0ff']])oval(q,x,-219,5,5,c)}
const kingArm=(q,s,up)=>{const X=s*(80-up*6),Y=-30-up*78;for(const[c,w]of[['#38194f',25],['#d9bfe8',18]])ink(q,`M${s*42} -78Q${s*(84+up*10)} ${-74-up*20} ${X} ${Y}`,null,c,w);oval(q,X,Y,17,16,'#38194f');oval(q,X,Y,14,13,'#ecd8f6');ink(q,`M${X-6} ${Y+8}v-8M${X+1} ${Y+10}v-9`,null,'#a583bf',2)};
/* 부엉이 날개: 깃털을 겹쳐요 */
function feathers(x,y,flap,n){for(const s of[-1,1]){g.save();g.translate(x+s*30,y);g.scale(s,1);g.rotate(.25-flap*.62);for(let i=7;i>=0;i--){const a=-.28+i*.2,h=150-i*11;g.save();g.translate(12+(7-i)*5,-6);g.rotate(1.35+a+(calm?0:Math.sin(n*3+i)*.015));ink(g,`M-11 0C-17 ${-h*.4} -14 ${-h*.85} 0 ${-h}C14 ${-h*.85} 15 ${-h*.4} 11 0Z`,i%2?'#33284f':'#43356a','#110c20',2);ink(g,`M0 -10V${-h*.86}`,null,'#8f7cc0',1.4);ink(g,`M-6 ${-h*.8}Q0 ${-h*.7} 6 ${-h*.8}`,null,'#ffcf8a',2.6);g.restore()}
  for(let i=4;i>=0;i--){g.save();g.translate(4+i*11,-4);g.rotate(1.75+i*-.06);ink(g,'M-10 0C-15 -26 -10 -48 0 -56C10 -48 15 -26 10 0Z',i%2?'#5b4a86':'#6d5a9c','#1a1330',1.6);g.restore()}ink(g,'M-10 8Q24 -26 78 -24Q88 -14 74 -8Q30 -2 -10 8Z','#7d6aac','#1a1330',2);g.restore()}}
/* 달나방 여왕의 날개 무늬 */
function queenWing(flap,n){wing(0,-20,150,104,flap,'#7a5cc2f2','#f1e2ff','#ffe2a0');for(const s of[-1,1]){g.save();g.translate(0,-20);g.scale(s*flap,1);for(const[a,b]of[[106,-76],[134,-56],[120,-14]])ink(g,`M10 -4Q${a*.5} ${b*.8-10} ${a} ${b}`,null,'#d9c2ff88',2);ink(g,'M20 10Q52 34 58 52',null,'#d9c2ff88',2);for(let i=0;i<6;i++)oval(g,136-i*5,-66+i*13-(i>3?6:0),4.6,4.6,'#ffe9c4cc');oval(g,56,36,9,9,'#ffc4ea');oval(g,56,36,4,4,'#7a5cc2');g.restore()}}
const turtleBody=art2(330,214,150,196,paintTurtle),wolfBody=art2(150,96,72,86,paintWolf),kingBody=art2(270,290,135,276,paintKing);
const stride=(q,L,f,kick)=>{const run=Math.min(1,Math.abs(q.vx)/40);return far=>{for(const[x,o,b]of L)if(!!b===far)f(g,x,run*Math.sin(q.x*kick+o),b)}};
function drawBeast(q,n,a,wind,go){
  if(q.k==='wolf'){const L=stride(q,[[-32,3.1,1],[-22,0,0],[22,.4,1],[32,2.7,0]],wolfLeg,.075);L(true);put2(wolfBody);L(false)}
  if(q.k==='turtle'){const L=stride(q,[[-66,3.1,1],[-44,0,0],[44,.4,1],[66,2.7,0]],turtleLeg,.05);L(true);put2(turtleBody);L(false)}
  if(q.k==='king'){put2(kingBody);const up=a?(go?.2:wind):.06+.06*Math.sin(n*2);for(const s of[-1,1])kingArm(g,s,up)}}
