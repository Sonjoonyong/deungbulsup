/* ===== 움직이는 적, 갈림길, 예고 그림 =====
   몸은 한 번만 그려 두고, 눈과 움직이는 곳만 매번 그려요. 공격을 준비하면 눈이 붉어져요. */
const MOOD=[[1,1,1],[1,1,1],[1.08,.92,1.1],[1.16,.88,.84]]; // 지역마다 숲의 빛깔
const COOL={1:'#97fadf',2:'#e0b8ff',3:'#ffb27a'};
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
/* 어두운 적 둘레의 얇은 빛: 어두운 숲에서도 윤곽이 보여요 */
const RIM={wolf:'#ff9a5e',guardian:'#ff8f6a',ember:'#ffb060',stag:'#ff7a4a',owl:'#b79cff'};
const rimOf=(a,c)=>a.rim??=(()=>{const p=14,k=a.c.width/a.w,o=mk(a.c.width+p*2*k,a.c.height+p*2*k),q=o.getContext('2d');q.shadowColor=c;q.shadowBlur=9*k;for(let i=0;i<2;i++)q.drawImage(a.c,p*k,p*k);return{c:o,w:a.w+p*2,h:a.h+p*2,ax:a.ax+p,ay:a.ay+p}})();
const MART={
  moss:art2(76,72,38,62,q=>{ink(q,'M-27 -4C-33 -26 -20 -44 0 -44C20 -44 33 -26 27 -4Q14 3 0 2Q-14 3 -27 -4Z',grad(q,-44,2,'#a8e58a','#3f9a6c','#1c5a55'),'#123f40',2);oval(q,0,-9,19,7,'#d9f5c2aa');for(let i=0;i<9;i++)oval(q,-22+i*5.5,-37+Math.abs(i-4)*3.4,6.5,4.2,i%2?'#c9f59a':'#7fce7c',(i-4)*.2);sprig(q,2,-42,17,.3,'#4aa863','#d5ff9f')}),
  thorn:art2(124,92,60,80,q=>{for(let i=0;i<9;i++){q.save();q.translate(-4,-26);q.rotate(-1.95+i*.33);ink(q,'M-7 -20L0 -47 7 -20Z',grad(q,-47,-18,'#ffb09a','#8a4a66'),'#3a2540',1.5);q.restore()}
    ink(q,'M-40 -6C-46 -34 -22 -50 2 -48C26 -46 42 -32 44 -14Q45 -2 34 0H-32Q-39 0 -40 -6Z',grad(q,-50,2,'#8f8aa6','#565a7c','#2a3350'),'#1d2440',2.2);ink(q,'M-30 -12Q-8 -26 26 -20M-24 -28Q-6 -38 12 -34',null,'#b8b4d080',2);
    ink(q,'M36 -12Q52 -14 54 -30Q44 -26 34 -22Z','#ffe9c9','#6b4d44',1.5);for(const x of[-26,-10,12,28])oval(q,x,0,8,5,'#262c48')}),
  wisp:art2(72,88,36,62,q=>{ink(q,'M0 16C-20 14 -26 -4 -20 -20C-17 -32 -8 -34 -9 -52C2 -46 6 -38 7 -32C11 -36 12 -40 11 -44C22 -34 25 -18 21 -4C18 8 10 16 0 16Z',grad(q,-52,16,'#d9f4ff','#7cc4ff','#4a63d8'));ink(q,'M0 11C-12 9 -15 -4 -11 -14C-8 -21 -4 -23 -3 -30C6 -22 14 -12 12 -2C10 7 6 11 0 11Z','#f2fbff');ink(q,'M-11 -10Q0 -17 11 -10L9 4Q0 10 -9 4Z','#1d2a63')}),
  shroom:art2(112,104,56,96,q=>{ink(q,'M-15 0C-19 -18 -13 -34 -11 -42H11C13 -34 19 -18 15 0Q0 5 -15 0Z',grad(q,-42,2,'#f6e6ff','#b9a0cf'),'#4b3566',2);for(const s of[-1,1])oval(q,s*11,0,9,5,'#8c74ab');
    ink(q,'M-45 -38C-46 -72 -20 -86 0 -86C20 -86 46 -72 45 -38Q22 -30 0 -31Q-22 -30 -45 -38Z',grad(q,-86,-32,'#ff9ad0','#a64bb5','#582c7e'),'#38194f',2.2);for(const[x,y,r]of[[-24,-58,7],[2,-72,8],[25,-56,6.500],[-6,-48,5],[14,-43,3.5],[-36,-45,4]])oval(q,x,y,r,r*.8,'#ffe6f6');for(let i=-3;i<=3;i++)ink(q,`M${i*10} -36L${i*3.4} -31`,null,'#e7c9ff88',1.3)}),
  bat:art2(56,56,28,34,q=>{ink(q,'M0 14C-12 12 -14 -4 -9 -14C-6 -20 6 -20 9 -14C14 -4 12 12 0 14Z',grad(q,-20,14,'#8a78c9','#3b2f73'),'#1f1a44',1.800);ink(q,'M-6 -17Q-15 -27 -17 -21M6 -17Q15 -27 17 -21',null,'#cdb8ff',2);for(let i=0;i<3;i++)ink(q,`M-8 ${-2+i*5}Q0 ${2+i*5} 8 ${-2+i*5}`,null,'#b7a6f0',1.6)}),
  bloom:art2(100,110,50,102,q=>{ink(q,'M-4 0C-9 -20 8 -34 0 -56',null,'#2c7b5b',9);ink(q,'M-4 0C-9 -20 8 -34 0 -56',null,'#69bd80',4);for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M0 -4Q18 -30 40 -12Q24 4 0 0Z',grad(q,-26,2,'#7bd390','#256b56'),'#174a45',1.6);q.restore()}
    for(let i=0;i<8;i++){q.save();q.translate(0,-70);q.rotate(i*TAU/8);oval(q,0,-20,9.5,14,i%2?'#ff8fa8':'#ffb7a8');q.restore()}oval(q,0,-70,16,15,'#6b2b55')}),
  wolf:art2(136,88,66,78,q=>{ink(q,'M-34 -34Q-62 -44 -62 -66Q-46 -56 -30 -48Z',grad(q,-66,-30,'#ff9a5e','#4d3340'));for(const[x,k]of[[-30,0],[-18,1],[20,0],[32,1]])ink(q,`M${x-6} -26L${x-4} 0H${x+7}L${x+7} -26Z`,k?'#3a2b38':'#574350');
    ink(q,'M-40 -26Q-40 -46 -20 -48Q10 -58 30 -50Q40 -44 36 -24Q10 -14 -34 -18Z',grad(q,-54,-14,'#8d7379','#4a3743'),'#251a26',2);for(let i=0;i<6;i++)ink(q,`M${-30+i*11} -46l4 -13 7 11Z`,'#ff8a52');
    ink(q,'M24 -52L30 -70 38 -58 46 -70 49 -54Q64 -46 66 -36Q56 -28 40 -28Q26 -30 24 -52Z',grad(q,-70,-28,'#a08388','#533f4b'),'#251a26',2);ink(q,'M44 -30L66 -35',null,'#ffcfae',2)}),
  guardian:art2(120,128,54,118,q=>{ink(q,'M-20 0L-27 -56Q-22 -86 0 -90Q22 -86 25 -56L20 0Q0 6 -20 0Z',grad(q,-90,4,'#5c5170','#2a2440'),'#16122a',2.2);ink(q,'M-17 -82Q-20 -112 0 -114Q20 -112 17 -82Q0 -74 -17 -82Z',grad(q,-114,-78,'#7a6c8f','#382f52'),'#16122a',2);ink(q,'M-14 -110L-22 -122M14 -110L22 -122',null,'#ff9a6a',3);ink(q,'M-20 -46H22M-22 -30H22',null,'#ff9a6a66',2)}),
  ember:art2(84,84,42,72,q=>{for(const s of[-1,1])ink(q,`M${s*8} -8L${s*12} 0`,null,'#5b3038',6);ink(q,'M-24 -28C-24 -46 -12 -52 0 -52C12 -52 24 -46 24 -28C24 -12 12 -5 0 -5C-12 -5 -24 -12 -24 -28Z',grad(q,-52,-5,'#6d4a4a','#2c1c26'),'#1a1019',2);ink(q,'M-18 -40L-6 -30 -12 -18 0 -10M16 -44L8 -30 18 -20M-2 -50L2 -38',null,'#ff8a3c',2.6);ink(q,'M0 -51Q-5 -60 3 -67',null,'#c9a27c',3)}),
  oldroot:art2(320,300,160,286,q=>{const wood=grad(q,-220,6,'#8fa08a','#4d6a60','#1d3b41');
    for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M20 -196Q46 -232 40 -276Q58 -246 60 -226Q84 -240 96 -270Q98 -232 70 -206Q112 -214 134 -238Q116 -192 66 -182Q44 -176 28 -176Z',wood,'#173036',2.5);for(const[x,y]of[[40,-272],[94,-264],[130,-234],[76,-222]]){leaves(q,x,y,17,rngOf(x),'#3e8f6c');leaves(q,x+3,y-5,10,rngOf(y),'#8fd98d')}
      ink(q,'M34 -10Q70 -26 92 6H20Z',wood,'#173036',2);q.restore()}
    ink(q,'M-66 4C-58 -40 -74 -80 -62 -130C-56 -176 -30 -198 0 -200C32 -198 58 -174 62 -130C72 -80 58 -40 66 4Q0 14 -66 4Z',wood,'#173036',3);
    ink(q,'M-46 -20C-40 -60 -54 -100 -44 -140M44 -14C38 -56 52 -96 42 -146M-22 -8Q-16 -40 -26 -64M24 -6Q18 -36 28 -60',null,'#22474b',4);ink(q,'M-50 -30C-46 -70 -58 -100 -50 -134',null,'#b5c9a4',2);
    ink(q,'M-28 -62Q0 -88 28 -62Q24 -30 0 -26Q-24 -30 -28 -62Z','#0c2329','#a5b88f',2.5);moss(q,0,-194,96,rngOf(5));moss(q,-50,-96,34,rngOf(6));moss(q,48,-70,34,rngOf(8))}),
  queen:art2(120,190,60,150,q=>{ink(q,'M0 32C-20 10 -20 -16 -13 -40H13C20 -16 20 10 0 32Z',grad(q,-40,32,'#f4e6ff','#a786dd','#4f3a96'),'#2f2463',2);for(let i=0;i<5;i++)ink(q,`M${-15+i} ${-28+i*11}Q0 ${-20+i*11} ${15-i} ${-28+i*11}`,null,'#6a4fb4',2.4);
    for(let i=0;i<13;i++)oval(q,-24+i*4,-50+Math.abs(i-6)*1.6,6,10,i%2?'#fff6ff':'#dcc8ff',(i-6)*.13);ink(q,'M-15 -62Q-17 -88 0 -90Q17 -88 15 -62Q0 -52 -15 -62Z',grad(q,-90,-56,'#fffaff','#b79be6'),'#3d2d78',2);
    for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M6 -86Q14 -118 40 -128',null,'#e9d8ff',3);for(let i=0;i<5;i++)ink(q,`M${11+i*6} ${-100-i*6}l9 5`,null,'#e9d8ff',2);q.restore()}ink(q,'M-14 -90L-9 -104 -4 -94 0 -110 4 -94 9 -104 14 -90Z','#ffe2a0','#9c6e2a',1.500)}),
  stag:art2(380,352,180,334,q=>{for(const[x,b]of[[-78,1],[-54,0],[42,1],[64,0]])stagLeg(q,x,0,b);paintStag(q)})};
Object.assign(MART,{
  turtle:art2(330,190,150,172,q=>{const skin=grad(q,-90,4,'#9fc08a','#4f7a64','#24494a'),rock=grad(q,-140,-20,'#a9b7a6','#5f7a78','#2b474f');
    for(const x of[-74,-34,30,68])ink(q,`M${x-17} -34L${x-15} 2H${x+17}L${x+17} -34Z`,skin,'#173036',2.5);ink(q,'M-96 -26Q-124 -22 -132 -6Q-110 -8 -92 -14Z',skin,'#173036',2);
    ink(q,'M74 -38Q92 -66 112 -78Q140 -92 156 -72Q166 -52 144 -42Q116 -34 92 -18Z',skin,'#173036',2.5);ink(q,'M140 -52Q150 -50 158 -58',null,'#173036',2.5);oval(q,134,-68,13,9,'#173036');
    ink(q,'M-108 -22C-112 -84 -66 -138 0 -140C66 -138 108 -84 102 -22Q0 -6 -108 -22Z',rock,'#173036',3);ink(q,'M-60 -118L-36 -72 -60 -22M-36 -72H34M56 -118L34 -72 58 -22M-4 -138L-2 -72',null,'#2a4a50',4);ink(q,'M-98 -28Q0 -14 94 -28',null,'#d5dfc4',3);
    for(const[x,y,h,r]of[[-52,-122,34,-.35],[8,-138,46,.05],[60,-114,30,.45]]){q.save();q.translate(x,y);q.rotate(r);ink(q,`M-11 6L-8 ${-h*.7}L0 ${-h}L9 ${-h*.62}L12 6Z`,grad(q,-h,6,'#e2fff4','#6fd8c4','#2a7d7c'),'#1c5257',2);q.restore()}moss(q,-20,-134,50,rngOf(3));moss(q,-74,-84,34,rngOf(4));moss(q,72,-84,30,rngOf(9))}),
  king:art2(270,290,135,276,q=>{ink(q,'M-42 0C-58 -50 -40 -92 -34 -128H34C40 -92 58 -50 42 0Q0 14 -42 0Z',grad(q,-128,4,'#fff0ff','#c7a6dc','#7a5aa0'),'#38194f',3);for(const s of[-1,1]){oval(q,s*28,2,24,10,'#8c74ab');ink(q,`M${s*42} -72Q${s*78} -66 ${s*74} -34`,null,'#38194f',17);ink(q,`M${s*42} -72Q${s*78} -66 ${s*74} -34`,null,'#d9bfe8',11)}
    ink(q,'M-28 -38Q0 -22 28 -38Q24 -8 0 -4Q-24 -8 -28 -38Z','#f8e8ff66');for(const x of[-12,18])oval(q,x,-78,12,13,'#4b2a66');ink(q,'M-10 -58Q3 -48 16 -58',null,'#4b2a66',3);
    ink(q,'M-112 -112C-116 -186 -56 -222 0 -222C56 -222 116 -186 112 -112Q56 -92 0 -94Q-56 -92 -112 -112Z',grad(q,-222,-96,'#ff8fcb','#9c43b0','#4d2673'),'#30153f',3);for(const[x,y,r]of[[-62,-160,16],[-12,-190,18],[48,-168,15],[84,-130,10],[-90,-126,9],[10,-138,12],[-38,-124,8]])oval(q,x,y,r,r*.8,'#ffe6f6');for(let i=-7;i<=7;i++)ink(q,`M${i*13} -102L${i*5} -92`,null,'#f0d4ff99',2);
    ink(q,'M-40 -214L-50 -256 -22 -234 0 -268 22 -234 50 -256 40 -214Q0 -202 -40 -214Z',grad(q,-268,-206,'#fff2b8','#ffcf62','#c07f2e'),'#5a3210',2.5);for(const[x,c]of[[-22,'#7fe0ff'],[0,'#ff7a9c'],[22,'#7fe0ff']])oval(q,x,-219,5,5,c)}),
  owl:art2(170,210,85,186,q=>{for(const s of[-1,1])ink(q,`M${s*16} 8L${s*12} 24M${s*16} 8L${s*20} 25M${s*16} 8L${s*27} 20`,null,'#e8b27a',4);ink(q,'M0 18C-52 14 -58 -48 -46 -92C-40 -124 40 -124 46 -92C58 -48 52 14 0 18Z',grad(q,-120,18,'#6b5a86','#352a52','#17122a'),'#0c0914',3);
    for(let r=0;r<4;r++)for(let i=-2;i<=2;i++)if(Math.abs(i)<3-(r>2))ink(q,`M${i*14-7+(r%2)*4} ${-54+r*16}q7 12 14 0`,null,'#cbb3e6aa',2);
    ink(q,'M-48 -96Q-54 -132 -44 -152Q-26 -134 0 -132Q26 -134 44 -152Q54 -132 48 -96Q40 -62 0 -60Q-40 -62 -48 -96Z',grad(q,-150,-60,'#8b78aa','#453765'),'#0c0914',3);for(const s of[-1,1]){oval(q,s*20,-97,20,21,'#1a1330');oval(q,s*20,-97,16,17,'#33264f')}ink(q,'M-6 -86L0 -70 6 -86Z','#ffc27a','#5a3210',1.5);ink(q,'M9 -144A13 13 0 1 0 9 -120A10 10 0 1 1 9 -144Z','#fff0b8','#c98f3e',1.5)})});
/* 떠돌이 상인: 제 몸보다 큰 짐을 진 두더지 */
const traderArt=art2(210,190,100,178,q=>{ink(q,'M-8 -8C-14 -60 -4 -112 40 -118C86 -112 92 -50 82 -6Q38 8 -8 -8Z',grad(q,-118,0,'#c08a5a','#7d5140','#3d2b38'),'#241a26',3);ink(q,'M-2 -76Q40 -62 86 -74M-4 -38Q40 -26 86 -36',null,'#e3bb82',4);ink(q,'M28 -66h26v22h-26Z','#8f6146','#e3bb82',2);
  ink(q,'M4 -112Q38 -150 82 -108Q42 -96 4 -112Z',grad(q,-140,-100,'#7fc9a4','#2f6f64'),'#173036',2.5);ink(q,'M84 -100L104 -118V-86',null,'#7d5140',5);q.drawImage(lanternArt,91,-90,26,38);
  ink(q,'M-62 0C-70 -40 -58 -76 -22 -78C10 -76 20 -40 12 0Q-24 10 -62 0Z',grad(q,-78,0,'#6a6f9a','#3c4270','#232748'),'#161a33',3);ink(q,'M-52 -44Q-50 -70 -22 -70Q4 -70 6 -44Q0 -30 -22 -30Q-46 -30 -52 -44Z','#171a33');ink(q,'M-66 -58Q-24 -112 18 -58Q-22 -74 -66 -58Z',grad(q,-100,-58,'#ffd98a','#c9853e'),'#5a3210',2.5);oval(q,-24,-38,6,4.500,'#ff9ab0');
  for(const s of[-1,1])oval(q,-24+s*24,0,12,6,'#ff9ab0');ink(q,'M-54 -24L-76 -16M-76 -16v-12',null,'#3c4270',7);for(const[x,c]of[[-108+18,'#7fe0ff'],[-74,'#ffd569']]){ink(q,`M${x-6} -2v-9h-3v-5h18v5h-3v9q-6 4 -12 0Z`,c,'#16324a',1.500)}});
const shellArt=art2(190,190,95,95,q=>{ink(q,'M0 -82C54 -82 82 -44 82 0C82 50 48 82 0 82C-50 82 -82 46 -82 0C-82 -46 -50 -82 0 -82Z',grad(q,-82,82,'#a9b7a6','#5f7a78','#2b474f'),'#173036',3);ink(q,'M-34 -34H34L52 14 0 54 -52 14ZM-34 -34L-52 -62M34 -34L52 -62M52 14L80 20M-52 14L-80 20M0 54V82',null,'#2a4a50',5);for(const[r]of[[.3],[2.4],[4.5]]){q.save();q.rotate(r);ink(q,'M-11 -76L-6 -90 2 -94 10 -76Z','#8fe6d2','#1c5257',2);q.restore()}moss(q,-20,-58,40,rngOf(3))});
const stagBody=art2(380,352,180,334,paintStag);
for(const k in MART)MART[k].lit=null;
/* 맞는 순간 하얗게 보이는 그림 */
const whiteOf=a=>a.lit??=(()=>{const c=mk(a.c.width,a.c.height),q=c.getContext('2d');q.drawImage(a.c,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,c.width,c.height);return c})();
function wing(x,y,w,h,flap,c1,c2,back){for(const s of[-1,1]){g.save();g.translate(x,y);g.scale(s*flap,1);ink(g,`M4 0C${w*.3} ${-h} ${w} ${-h*.95} ${w} ${-h*.5}C${w} ${-h*.1} ${w*.7} ${h*.1} ${w*.45} ${h*.1}C${w*.7} ${h*.3} ${w*.5} ${h*.7} ${w*.25} ${h*.55}Q8 ${h*.3} 4 0Z`,c1,c2,2);oval(g,w*.68,-h*.5,w*.13,h*.13,back);oval(g,w*.68,-h*.5,w*.06,h*.06,c2);g.restore()}}
function eyes(q,x,y,gap,r,c,hot){for(const s of[-1,1]){shine(g,c,x+s*gap,y,r*3.600,.7);oval(g,x+s*gap,y,r,q.stun>now()?r*.3:r*(hot?.8:1.150),hot?'#fff0e0':'#fdfff4')}}
/* 쓰러지는 모습: 하얗게 빛나며 튕겨 나가 흩어져요 */
function drawFall(q,n){const b=MOBS[q.k].boss,p=(n-q.dead)/(b?1.3:.42);if(p>=1)return;const a=MART[q.k],s=q.jolt?.[1]||1;g.save();g.globalAlpha=(1-p)*.95;g.translate(q.x+(b?Math.sin(n*70)*5*(1-p):s*130*p),q.y+2-(b?0:95*Math.sin(p*2.6)));if(!b&&!calm){g.translate(0,-q.h/2);g.rotate(s*p*1.9);g.translate(0,q.h/2)}const z=q.s*(b?1+p*.12:1-p*.45);g.scale(q.f*z,z);g.drawImage(whiteOf(a),-a.ax,-a.ay,a.w,a.h);g.restore();if(b)shine(g,'#fff2c4',q.x,q.y-q.h/2,q.h*(1+p*1.4),1-p)}
function drawMob(q,n){
  const m=MOBS[q.k],a=q.act,A=a&&ACT[a.k],p=a?n-a.t0:0,wind=a?clamp(p/A.w,0,1):0,hot=a&&p<A.w+.1,go=a&&p>=A.w,t=calm?0:n,tint=q.stun>n?'#b9c7c9':a?'#ff7046':COOL[zoneOf(R.d)],art=MART[q.k],hurtP=clamp(1-(n-q.hit)/.12,0,1);
  if(!m.fly)oval(g,q.x,q.y+1,q.w*1.100,q.w*.17,'#042d3880');else{const y=ground(q.x);oval(g,q.x,y+1,q.w*.7,4,'#042d3866')}
  g.save();g.translate(q.x+(hot&&!calm?Math.sin(n*60)*1.6*wind:0),q.y+2);g.scale(q.s,q.s);if(q.stun>n)g.rotate(Math.sin(n*12)*.05);
  let sx=1,sy=1;const F=q.f,jo=q.jolt?clamp(1-(n-q.jolt[0])/.2,0,1)*q.jolt[2]:0;if(jo&&!calm){g.translate(q.jolt[1]*13*jo*jo,0);g.rotate(q.jolt[1]*.13*jo*jo);g.scale(1+.13*jo,1-.13*jo)}
  if(q.k==='moss'||q.k==='goldy'){sy=q.g?1+Math.sin(t*3+q.id)*.05-wind*.3*(go?0:1):1.18;sx=2-sy}
  if(q.k==='thorn'){if(go)g.rotate(F*.08);sy=1+Math.abs(Math.sin(q.x*.06))*.04-wind*.08}
  if(q.k==='shroom'){sy=1+Math.sin(t*2.4+q.id)*.03+(a&&!go?-.16*wind:0);sx=2-sy;g.rotate(Math.sin(q.x*.09)*.07)}
  if(q.k==='bloom')g.rotate(Math.sin(t*1.5+q.id)*.06-(a&&!go?F*.18*wind:0));
  if(q.k==='wolf'){sy=1-wind*(go?0:.16);g.translate(0,-Math.abs(Math.sin(q.x*.05))*5)}
  if(q.k==='ember'){const k=a?1+wind*.35*(1+Math.sin(n*40)*.12):1;sx=sy=k;g.translate(0,-Math.abs(Math.sin(q.x*.07))*6)}
  if(q.k==='guardian')g.rotate(go?F*.16:-F*.12*wind);
  if(q.k==='oldroot'){g.translate(0,0);sy=1+Math.sin(t*1.4)*.012-(a&&!go?.05*wind:0);g.rotate(Math.sin(q.x*.04)*.025)}
  if(q.k==='stag'){const run=Math.abs(q.vx)>30;g.translate(0,run?-Math.abs(Math.sin(q.x*.022))*12:0);if(a?.k==='charge')g.rotate(F*(go?.1:-.07*wind))}
  if(q.k==='bat'){if(go)g.rotate(-F*.5);wing(0,-4,44,34,.75+.3*Math.sin(n*(go?30:16)+q.id),'#5a46a0','#c9b2ff','#ffd2f0')}
  if(q.k==='queen'){g.rotate(clamp(q.vx/1600,-.45,.45));wing(0,-20,150,104,.86+.16*Math.sin(n*(go?15:5)),'#8367c9e8','#f1e2ff','#ffe2a0')}
  if(q.k==='turtle'){sy=1-wind*(go?0:.12);g.rotate(Math.sin(q.x*.05)*.02)}
  if(q.k==='king'){sy=(q.g?1+Math.sin(t*2)*.018:1.08)-(a&&!go?.1*wind:0);sx=2-sy;g.rotate(Math.sin(q.x*.05)*.04)}
  if(q.k==='owl'){g.rotate(clamp(q.vx/1800,-.4,.4));wing(0,-52,175,96,.88+.14*Math.sin(n*(go?14:4.500)),'#2c2146f2','#9d86c8','#ffcf8a')}
  if(m.boss&&mobHp(q)<q.max*.34)shine(g,'#ff4a2a',0,-q.h*.5,q.h*(1.05+.08*Math.sin(n*6)),.42);
  const ball=a?.k==='roll'&&go&&p<2.75;g.save();if(ball){g.translate(0,-80);g.rotate(calm?0:q.x/80)}else g.scale(F*sx,sy);if(RIM[q.k])put2(rimOf(q.k==='stag'?stagBody:art,RIM[q.k]));if(q.k==='stag')drawStag(q,n);else put2(ball?shellArt:art);if(ball&&hurtP)g.globalAlpha=1;g.restore();g.scale(F*sx,sy);if(hurtP&&!calm&&!ball){g.globalAlpha=hurtP*.6;g.drawImage(whiteOf(art),-art.ax,-art.ay,art.w,art.h);g.globalAlpha=1}
  if(q.k==='moss'||q.k==='goldy')eyes(q,6,-24,8,4,tint,hot);if(q.k==='thorn')eyes(q,30,-27,6,3.2,tint,hot);if(q.k==='wisp')eyes(q,2,-4,5,3,tint,hot);if(q.k==='shroom')eyes(q,3,-22,6,3,tint,hot);
  if(q.k==='bat')eyes(q,1,-11,4.500,2.800,tint,hot);if(q.k==='bloom')eyes(q,3,-71,6,3.4,tint,hot);if(q.k==='wolf')eyes(q,46,-47,5,2.800,tint,hot);if(q.k==='ember')eyes(q,4,-30,8,3.6,tint,hot);
  if(q.k==='guardian'){eyes(q,4,-94,6,2.800,tint,hot);g.save();g.translate(24,-48);if(go)g.translate(8,14);g.drawImage(shieldArt,-19,-28,40,58);g.restore()}
  if(q.k==='oldroot'){eyes(q,4,-124,20,7,tint,hot);shine(g,a?'#ff7a3c':'#ffcf70',0,-54,52,.8);g.drawImage(lanternArt,-13,-76,26,38);
    for(const s of[-1,1]){const up=a?.k==='slam'?(go?-Math.max(0,1-(p-A.w)*4):wind)*92:Math.sin(t*1.4+s)*5,X=s*(92+up*.12),Y=-62-up*1.300;g.strokeStyle='#33545099';g.lineCap='round';g.lineWidth=24;g.strokeStyle='#3b5c55';g.beginPath();g.moveTo(s*50,-128);g.quadraticCurveTo(s*104,-128-up*.4,X,Y);g.stroke();g.lineWidth=5;g.strokeStyle='#91ab8a';g.beginPath();g.moveTo(s*52,-134);g.quadraticCurveTo(s*108,-134-up*.4,X+s*5,Y);g.stroke();g.save();g.translate(X,Y+12);g.scale(s*1.100,1.100);g.drawImage(fistArt,-37,-39,74,80);g.restore()}}
  if(q.k==='queen')eyes(q,2,-72,7,3.800,tint,hot);
  if(q.k==='turtle'&&!ball)eyes(q,134,-68,7,4,tint,hot);if(q.k==='king')eyes(q,3,-78,15,6,tint,hot);if(q.k==='owl')eyes(q,0,-97,20,8.500,tint,hot);
  if(q.k==='stag'){eyes(q,124,-206,7,4.400,tint,hot);shine(g,'#ff8a3c',6,-122,64,.55+.25*Math.sin(t*3));g.drawImage(lanternArt,-9,-146,30,44)}
  g.restore();
  if(isT(q,3)){g.save();g.globalAlpha=.35+.1*Math.sin(n*8);g.strokeStyle='#ff9477';g.lineWidth=2;g.beginPath();g.ellipse(q.x,q.y-q.h/2,q.w+44,q.w+44,0,0,TAU);g.stroke();g.restore();shine(g,'#ff6a2a',q.x,q.y-q.h/2,q.w+60,.4)}
  if((q.el||q.k==='goldy')&&!calm)for(let i=0;i<3;i++){const u=(n*.5+i/3)%1;glint(g,q.x+Math.sin(i*2.1+n)*q.w,q.y-u*q.h*1.2,9*(1-u))}
  if(q.stun>n)for(let i=0;i<3;i++){const v=n*5+i*2.1;oval(g,q.x+Math.cos(v)*q.w,q.y-q.h-10+Math.sin(v)*6,4,4,'#ffe2a0')}
  if(q.burn)for(let i=0;i<3;i++){const u=(n*1.5+i/3)%1;shine(g,'#ff8a3c',q.x+Math.sin(i*2.6)*q.w*.6,q.y-q.h*.3-u*q.h*.7,13*(1-u)+4,.8*(1-u))}
}
/* 예고: 어디가 위험한지 붉게 보여 줘요. p=0~1 */
const hot1=()=>land.zone===3?'#ffc21f':'#ff5a3c'; // 붉은 숲에서는 노란 예고가 더 잘 보여요
const band=(x0,x1,p,h=16)=>{const a=clamp(Math.min(x0,x1),0,W),b=clamp(Math.max(x0,x1),0,W);if(b-a<4)return;g.save();for(const[dy,w,c]of[[-6,h,hot1()],[-2,2.500,'#ffe3b1']]){g.globalAlpha=w>4?.2+.34*p:.6+.4*p;g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=a;x<=b;x+=12)g.lineTo(x,ground(x)+dy);g.lineTo(b,ground(b)+dy);g.stroke()}g.restore()};
const circ=(x,y,r,p)=>{g.save();g.globalAlpha=.14+.16*p;oval(g,x,y,r,r,hot1());g.globalAlpha=.6+.4*p;g.strokeStyle='#ffd0a8';g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.globalAlpha=.8;g.strokeStyle=hot1();g.lineWidth=3;g.beginPath();g.arc(x,y,r*p,0,TAU);g.stroke();g.restore()};
const spot=(x,y,p)=>{g.save();g.translate(x,y);g.lineWidth=3;g.strokeStyle=hot1();g.beginPath();g.ellipse(0,0,36,9,0,0,TAU);g.stroke();g.strokeStyle='#ffe6b2';g.beginPath();g.ellipse(0,0,36-28*p,9-6*p,0,0,TAU);g.stroke();g.restore()};
const beamV=(x,w,p,c=hot1())=>{const y=ground(x);g.save();g.globalAlpha=.1+.22*p;g.fillStyle=c;g.fillRect(x-w,y-900,w*2,900);g.globalAlpha=.7;g.fillStyle='#ffe3b1';g.fillRect(x-w,y-900,1.500,900);g.fillRect(x+w-1.500,y-900,1.500,900);g.restore();spot(x,y,p)};
const spike=(x,h,c1='#91ab8a',c2='#29464a')=>{const y=ground(x);for(const[d,k]of[[-13,.62],[11,.74],[0,1]]){ink(g,`M${x+d-9} ${y+6}Q${x+d-4} ${y-h*k*.6} ${x+d+4} ${y-h*k}Q${x+d+7} ${y-h*k*.5} ${x+d+10} ${y+6}Z`,c2,c1,2)}};
const TELL={
  hop:(q,a,p)=>spot(clamp(q.x+clamp((a.tx-q.x),-140,140),60,W-60),ground(a.tx),p),dash:(q,a,p)=>band(q.x,q.x+q.f*(360*p+40),p),puff:(q,a,p)=>circ(q.x,q.y-26,128*q.s,p),dive:(q,a,p)=>spot(a.tx,a.ty,p),
  orb:(q,a,p)=>{shine(g,'#ff7046',q.x+q.f*16,q.y-24,12+26*p,.9)},lob:(q,a,p)=>{for(const i of[-1,0,1])spot(a.tx+i*95,ground(a.tx+i*95),p)},bite:(q,a,p)=>band(q.x,q.x+q.f*190,p,12),cleave:(q,a,p)=>band(q.x-q.f*20,q.x+q.f*128*q.s,p,22),
  boom:(q,a,p)=>circ(q.x,q.y-20,135,p),slam:(q,a,p)=>band(q.x-245,q.x+245,p,24),acorn:(q,a,p)=>{for(let i=-2;i<=2;i++)spot(a.tx+i*118,ground(a.tx+i*118),p)},roots:(q,a,p)=>{for(const s of[-1,1])band(q.x+s*60,q.x+s*(60+700*p),p,9)},spikes:(q,a,p)=>{for(const s of[-1,1])band(q.x+s*50,q.x+s*(50+880*p),p,9)},
  dust:(q,a,p)=>shine(g,'#ff7bb0',q.x,q.y-50,30+50*p,.9),swoop:(q,a,p)=>{if(p>.35)band(q.x,q.x+q.f*1150,p,46)},pillar:(q,a,p)=>{for(let i=0;i<5;i++)beamV(pillarX(q,a,i),36,p)},charge:(q,a,p)=>band(q.x,q.x+q.f*1200*p,p,40),
  call:(q,a,p)=>circ(q.x,q.y-q.h*.5,150*p+20,p),nova:(q,a,p)=>{band(0,W,p,64*p+8);shine(g,'#b04bff',q.x,q.y-120,120+120*p,.8)},rain:(q,a,p)=>shine(g,'#ff7046',q.x,q.y-q.h,50+60*p,.9),
  roll:(q,a,p)=>band(q.x,q.x+q.f*720*p,p,34),leap:(q,a,p)=>band(a.tx-215*p,a.tx+215*p,p,22),bounce:(q,a,p)=>{for(const i of[-1,0,1])band(a.tx+i*170-70,a.tx+i*170+70,p,16)},
  burst:(q,a,p)=>{for(let i=-4;i<=4;i++){const x=clamp(q.x+i*132+a.n%2*66,60,W-60);spot(x,ground(x),p)}},clouds:(q,a,p)=>{for(let i=0;i<4;i++)circ(cloudX(a,i),ground(cloudX(a,i))-34,88,p)},
  ringshot:(q,a,p)=>shine(g,'#ff5fa0',q.x,q.y-q.h*.55,50+70*p,.95),sweep:(q,a,p)=>shine(g,'#c9a2ff',q.x,q.y-q.h*.6,50+60*p,.95),
  eclipse:(q,a,p)=>{band(0,W,p,64*p+8);for(const i of[0,1]){const x=moonX(a,i),y=ground(x);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=.3+.3*p;const w=g.createLinearGradient(0,y-620,0,y);w.addColorStop(0,'#fff2c400');w.addColorStop(1,'#fff2c4');g.fillStyle=w;g.beginPath();g.moveTo(x-54,y-620);g.lineTo(x+54,y-620);g.lineTo(x+118,y);g.lineTo(x-118,y);g.fill();g.restore();g.save();g.lineWidth=5;g.strokeStyle='#7dffcf';g.beginPath();g.ellipse(x,y,118,15,0,0,TAU);g.stroke();g.restore()}}};
function drawMobs(n,vis,lights){
  if(R.k==='guard'){const x=W/2,y=ground(x),k=R.lamp/(R.lampMax||1);path(g,`M${x-26} ${y+4}L${x-7} ${y-10}V${y-78}H${x+7}V${y-10}L${x+26} ${y+4}Z`,'#3c5d5b','#a9c9a8',2);g.save();g.translate(x,y-112);g.scale(2.300,2.300);if(R.clear===2)g.globalAlpha=.3;g.drawImage(lanternArt,-11,-16,22,32);g.restore();if(R.clear!==2)lights.push([x,y-110,150+170*k,'#ffc270',.9]);if(!R.clear)bar(x,y-164,110,k,0,k<.35?'#ff9477':'#ffd569')}
  if(R.k==='rest'){const x=W/2,y=ground(x);for(const[d,s]of[[-60,.9],[0,1.500],[58,1]]){g.save();g.translate(x+d,y-34*s-24);g.scale(s*1.500,s*1.500);g.drawImage(lanternArt,-11,-16,22,32);g.restore()}lights.push([x,y-60,330,'#ffc270',.95])}
  if(R.k==='trade'){const x=W/2,y=ground(x),t=calm?0:n;oval(g,x,y+2,90,9,'#042d3880');g.save();g.translate(x,y+3+Math.sin(t*2)*1.2);g.scale(1.25,1.25);put2(traderArt);const wink=t%4<.14;for(const s of[-1,1]){shine(g,'#ffe2a0',-22+s*7,-50,11,.6);oval(g,-22+s*7,-50,3.2,wink?.6:3.800,'#fff8dd')}g.restore();lights.push([x+40,y-90,300,'#ffc270',.95])}
  if(R.k==='spring'){const x=W/2,y=ground(x);oval(g,x,y+3,92,15,'#0b2338');oval(g,x,y+1,84,11,'#6f8dff');for(let i=0;i<3;i++){const u=(n*.4+i/3)%1;g.globalAlpha=(1-u)*.8;g.strokeStyle='#e4ebff';g.lineWidth=1.6;g.beginPath();g.ellipse(x,y+1,80*u,10*u,0,0,TAU);g.stroke()}g.globalAlpha=1;for(let i=0;i<9;i++){const a=i/9*TAU;oval(g,x+Math.cos(a)*92,y+4+Math.sin(a)*13,13,8,i%2?'#41576b':'#5c7385')}lights.push([x,y-20,260,'#8fa6ff',.95])}
  if(R.k==='glow'&&!R.clear)R.flies.forEach((q,i)=>{if(R.fire>>i&1||!vis(q[0],80))return;const t=calm?0:n,x=q[0]+Math.sin(t*1.3+i)*7,y=flyLow(q)+Math.sin(t*2.1+i*2)*6;shine(g,'#ffe98a',x,y,46+7*Math.sin(t*4+i),.95);g.save();g.translate(x,y);g.scale(1.4,1.4);const w=.5+.5*Math.abs(Math.sin(t*16+i));for(const s of[-1,1])oval(g,s*8*w,-6,8*w,5,'#eafff4cc',s*.5);oval(g,0,0,6.5,8,'#3b4a2c');oval(g,0,4,6,6,'#fff6c0');g.restore();glint(g,x,y,9+3*Math.sin(t*5+i));lights.push([x,y,150,'#ffe98a',.95])});
  for(const q of mobs)if(q.dead&&q.gone&&vis(q.x,200))drawFall(q,n);
  for(const q of mobs)if(!q.dead&&q.act&&n-q.act.t0<ACT[q.act.k].w)TELL[q.act.k]?.(q,q.act,clamp((n-q.act.t0)/ACT[q.act.k].w,0,1));
  for(const q of mobs){if(q.dead||!vis(q.x,MOBS[q.k].boss?460:120))continue;const a=q.act,p=a?n-a.t0:0;
    if(a?.k==='roots'||a?.k==='spikes'){const T=ACT[a.k].w,sp=a.k==='roots'?430:620,o=a.k==='roots'?60:50,L=a.k==='roots'&&mobHp(q)<q.max*.3?[T,1.5]:[T],col=a.k==='spikes'?['#ff9a6a','#2a1b33']:[];for(const t0 of L){const r=(p-t0)*sp;if(r>0)for(let d=0;d<Math.min(r,a.k==='roots'?760:900);d+=46){const h=clamp(1-(r-d)/210,0,1);if(h>0)for(const s of[-1,1])if(q.x+s*(d+o)>20&&q.x+s*(d+o)<W-20)spike(q.x+s*(d+o),96*Math.sin(h*Math.PI*.9+.2),...col)}}}
    if(a?.k==='rain')for(let i=0;i<13;i++){const k=(p-.7-i*.14+.55)/1.300;if(k>0&&k<1)spot(rainX(a,i),ground(rainX(a,i)),k)}
    if(a?.k==='sweep')for(let i=0;i<11;i++){const k=(p-i*.16)/.95;if(k>0&&k<1&&sweepX(a,i)>20&&sweepX(a,i)<W-20)beamV(sweepX(a,i),34,k)}
    if(a?.k==='eclipse'&&p<2.5)for(const i of[0,1])lights.push([moonX(a,i),ground(moonX(a,i))-60,230,'#fff2c4',1]);
    drawMob(q,n);lights.push([q.x,q.y-q.h*.5,MOBS[q.k].boss?270:q.k==='wisp'?140:92,a?'#ff9477':q.el?'#ffd569':COOL[zoneOf(R.d)],a?.85:.5])}
}
function labelMobs(n,vis,F){
  for(const q of mobs){if(q.dead||!vis(q.x,150))continue;const m=MOBS[q.k],y=q.y-q.h-(m.boss?({oldroot:92,stag:150,king:104}[q.k]||60):q.k==='guardian'?46:20),hp=mobHp(q),L=[];
    if(!m.boss&&(hp<q.max||q.el||q.act))bar(q.x,y,q.el?92:50,hp/q.max,0,q.el?'#ffd569':'#ff9477');
    if(q.el){g.font=F(14);g.lineWidth=4;g.strokeStyle='#04222bcc';const s=`${traitOf(q).n} ${m.n}`;g.strokeText(s,q.x,y-8);g.fillStyle='#ffe2a0';g.fillText(s,q.x,y-8)}
    if(q.act&&n-q.act.t0<ACT[q.act.k].w&&!m.boss){const u=clamp((n-q.act.t0)/.14,0,1),z=26*(1.5-.5*u);g.font=`900 ${fz(z)}px sans-serif`;g.lineWidth=6;g.strokeStyle='#2a0d08';const Y=y-(q.el?fz(14)+16:10);g.strokeText('!',q.x,Y);g.fillStyle='#ffcf5a';g.fillText('!',q.x,Y)}
    if(q.stun>n)L.push(['기절','#ffe2a0']);if(q.root>n)L.push(['속박','#b9f29a']);if(q.taunt?.[1]>n)L.push(['도발','#ff9477']);
    if(L.length){g.font=F(12.5);const h=fz(12.5)+7,Y=y-(q.el?fz(14)+14:6)-h,ws=L.map(z=>g.measureText(z[0]).width+14);let X=q.x-(ws.reduce((a,b)=>a+b,0)+(L.length-1)*4)/2;L.forEach(([s,c],i)=>{g.fillStyle=c;g.beginPath();g.roundRect(X,Y,ws[i],h,h/2);g.fill();g.fillStyle='#2a1206';g.fillText(s,X+ws[i]/2,Y+h/2+fz(12.5)*.35);X+=ws[i]+4})}}
  if(!camp()&&R.clear||camp())for(const q of R.gates){if(!vis(q.x,170))continue;const y=ground(q.x)-(camp()?226:196),r=ROOMS[q.k],here=me.gate>=0&&R.gates[me.gate]===q;g.lineWidth=5;g.strokeStyle='#04222bdd';g.font=`700 ${fz(20)}px "Gowun Batang",serif`;const s=camp()?'숲으로 출발':r.n;g.strokeText(s,q.x,y);g.fillStyle=here?'#ffd569':'#fff2c4';g.fillText(s,q.x,y);
    if(!camp()){g.font=F(13);g.strokeText(r.d,q.x,y+fz(13)+7);g.fillStyle='#d9fff2';g.fillText(r.d,q.x,y+fz(13)+7)}if(here&&R.hold>0)bar(q.x,y-fz(20)-12,90,R.hold/R.want,0,'#ffd569')}
}
/* 갈림길: 덩굴로 엮은 문 */
const gateArt=art2(180,190,90,178,q=>{for(const[w,c]of[[17,'#0c3338'],[11,'#2f6f64'],[3,'#8fd9a8']]){ink(q,`M-62 4C-70 -60 -66 -130 0 -156C66 -130 70 -60 62 4`,null,c,w);ink(q,`M-52 4C-74 -50 -40 -120 4 -150C52 -118 78 -62 50 4`,null,c,w*.6)}for(let i=0;i<15;i++){const a=Math.PI+i/14*Math.PI,x=Math.cos(a)*64,y=-62+Math.sin(a)*88;sprig(q,x,y,24,a+Math.PI/2+(i%2?.7:-.7),'#2c8a6c','#a8ecA0')}q.drawImage(lanternArt,-13,-150,26,38)});
const GLYPH={hunt:'M-14 14L12 -14M14 14L-12 -14M-18 8l8 8M18 8l-8 8',wave:'M-18 -8q9 -10 18 0t18 0M-18 4q9 -10 18 0t18 0M-18 16q9 -10 18 0t18 0',guard:'M0 -18L15 -12V2Q13 14 0 19Q-13 14 -15 2V-12Z',glow:'M0 -5A6 7 0 1 0 0 9A6 7 0 1 0 0 -5M0 -18v6M-15 -12l5 5M15 -12l-5 5M-18 3h6M18 3h-6M-12 16l4 -4M12 16l-4 -4',elite:'M-17 12L-20 -10-9 0 0 -16 9 0 20 -10 17 12Z',trade:'M-13 -4H13L17 17H-17ZM-7 -4Q-7 -18 0 -18Q7 -18 7 -4M-5 6h10',spring:'M0 -18C9 -6 13 0 13 7A13 12 0 0 1 -13 7C-13 0 -9 -6 0 -18M-6 8q2 6 8 6',rest:'M0 17Q-22 2 -14 -10Q-6 -17 0 -7Q6 -17 14 -10Q22 2 0 17Z',boss:'M-14 -2Q-16 -18 0 -18Q16 -18 14 -2L9 5V13H-9V5ZM-6 -4v3M6 -4v3M-3 13v-5M3 13v-5'};
const GHUE={hunt:'#97fadf',wave:'#7fdcff',guard:'#ffe2a0',elite:'#ffd569',glow:'#ffe98a',rest:'#ffb7c5',spring:'#a9b8ff',trade:'#ffc46b',boss:'#ff7a5c'};
function drawGates(n,vis,lights){
  for(const q of R.gates){if(!vis(q.x,140))continue;const y=ground(q.x),open=camp()||R.clear,c=GHUE[q.k];if(camp()){shine(g,'#ffd98a',q.x,y-60,90+12*Math.sin(n*2),.5);continue}
    g.save();g.translate(q.x,y+4);if(open){shine(g,c,0,-64,96+7*Math.sin(n*2.5),.85);for(let i=0;i<4;i++){const a=n*(.5+i*.13)+i*1.6;g.globalAlpha=.55;g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.ellipse(0,-64,16+i*10,30+i*13,a,0,4);g.stroke()}g.globalAlpha=1}else g.globalAlpha=.45;
    put2(gateArt);g.globalAlpha=open?1:.5;g.translate(0,-64);g.scale(1.300,1.300);g.lineCap=g.lineJoin='round';ink(g,GLYPH[q.k],null,'#04222b',7);ink(g,GLYPH[q.k],null,open?'#fffdf0':'#9fc7bd',3);g.restore();if(open)lights.push([q.x,y-70,190,c,.8])}}
function drawFoeShot(s,t,a){
  if(s.k==='orb'){shine(g,'#ff5fa0',0,0,30,.95);oval(g,0,0,9,9,'#fff0f6');g.rotate(t*6);ink(g,'M0 -15Q3 -3 15 0Q3 3 0 15Q-3 3 -15 0Q-3 -3 0 -15Z','#ff9ac4cc')}
  else if(s.k==='pod'){shine(g,'#ff7046',0,0,26,.8);g.rotate(t*8);ink(g,'M0 -13Q14 -4 9 9Q0 16 -9 9Q-14 -4 0 -13Z','#7a4a3a','#ffc49a',2);ink(g,'M-8 -7Q0 -14 8 -7Q0 -3 -8 -7Z','#c98a5a')}
  else{g.rotate(a+Math.PI/2);ink(g,'M0 14Q-15 6 -9 -10Q-3 -4 0 -30Q5 -6 10 -10Q15 6 0 14Z','#ff7a3c','#ffd9a0',1.5);ink(g,'M0 9Q-7 4 -3 -5L0 -14Q7 -2 5 4Q3 8 0 9Z','#fff2cf')}}
const MOBFX={
  fog(s,p,o,a,t){g.globalCompositeOperation='source-over';const k=Math.min(1,p*8,(1-p)*6);for(let i=0;i<11;i++){const v=i*2.4+(calm?0:t*.5),r=s.r*.72*Math.sqrt((i+.5)/11);g.globalAlpha=.3*k;oval(g,s.x+Math.cos(v)*r,s.y+Math.sin(v)*r*.7,34,28,i%2?'#c45fe0':'#e79ae8')}g.globalAlpha=.75*k;g.strokeStyle='#ff8a9c';g.lineWidth=3;g.beginPath();g.arc(s.x,s.y,s.r,0,TAU);g.stroke()},
  gloom(s,p,o,a){g.globalCompositeOperation='source-over';g.globalAlpha=a*.85;g.fillStyle='#12041f';g.fillRect(0,-1400,W,2400)},
  spore(s,p,o,a){for(let i=0;i<14;i++){const v=i*2.4,r=s.r*Math.sqrt((i+1)/14)*o;g.globalAlpha=a*.4;oval(g,s.x+Math.cos(v)*r,s.y+Math.sin(v)*r*.8,26*(.5+o*.6),22*(.5+o*.6),s.c?(i%2?'#ff9a4a':'#ffe0a0'):i%2?'#d58ae8':'#ffc0ea')}},
  pillar(s,p,o,a){const y=ground(s.x);g.globalCompositeOperation='lighter';g.globalAlpha=a;const w=36*(1-p*.5);g.fillStyle='#cdb4ff';g.fillRect(s.x-w,y-900,w*2,900);g.fillStyle='#fffaff';g.fillRect(s.x-w*.45,y-900,w*.9,900);shine(g,'#e2ccff',s.x,y,100,a)},
  nova(s,p,o,a){g.globalAlpha=a*.85;for(const k of[-1,1]){const x=s.x+k*o*1400;ink(g,`M${x-k*260} ${ground(clamp(x-k*260,0,W))+8}Q${x-k*40} ${ground(clamp(x,0,W))-120} ${x} ${ground(clamp(x,0,W))-84}Q${x+k*18} ${ground(clamp(x,0,W))-20} ${x} ${ground(clamp(x,0,W))+8}Z`,'#4b1d78','#ff8ad0',4)}g.globalAlpha=a*.5;band(0,W,1,60)},
  bind(s){const q=s.q;if(q.dead)return;g.globalAlpha=1;for(const k of[0,1,2]){g.strokeStyle=k%2?'#4aa863':'#b9f29a';g.lineWidth=4;g.beginPath();g.ellipse(q.x,q.y-10-k*q.h*.28,q.w+8,8,k*.24-.2,0,TAU);g.stroke()}},
  bolt(s,p,o,a){g.globalCompositeOperation='lighter';for(const[w,c]of[[7,'#7fdcff'],[2.5,'#ffffff']]){g.strokeStyle=c;g.lineWidth=w*a;g.beginPath();g.moveTo(s.x,s.y);for(let i=1;i<6;i++){const u=i/6;g.lineTo(lerp(s.x,s.X,u)+Math.sin(i*7.300+s.t0*90)*16,lerp(s.y,s.Y,u)+Math.cos(i*5.100+s.t0*70)*16)}g.lineTo(s.X,s.Y);g.stroke()}}};

/* 지역마다 다른 풍경: 2지역은 커다란 빛버섯, 3지역은 타 버린 나무. 땅 뒤에 서 있어요 */
const PROPS={1:[art2(150,220,75,208,q=>{const st=grad(q,-196,6,'#a9c0ae','#5f8078','#27484c');ink(q,'M-44 8L-36 -14H36L44 8Q0 16 -44 8Z',st,'#143036',2.5);ink(q,'M-15 -14L-11 -92H11L15 -14Z',st,'#143036',2.5);ink(q,'M-34 -92H34L26 -106H-26Z',st,'#143036',2.2);ink(q,'M-24 -106V-146H24V-106Z','#0f2b30','#143036',2.2);ink(q,'M-14 -110V-134Q0 -146 14 -134V-110Z','#c9ffe0');ink(q,'M-52 -142Q-26 -156 -12 -178H12Q26 -156 52 -142Q0 -132 -52 -142Z',st,'#143036',2.5);oval(q,0,-184,8,9,'#8aa898');moss(q,-10,-150,56,rngOf(12));moss(q,14,-92,34,rngOf(14));moss(q,-20,-8,40,rngOf(15))}),
    art2(170,130,85,118,q=>{for(let i=-3;i<=3;i++){const a=i*.42,X=Math.sin(a)*70,Y=-Math.cos(a)*78+14;ink(q,`M0 4Q${X*.35} ${Y*.9} ${X} ${Y}`,null,'#1f6b58',4);for(let j=2;j<9;j++){const u=j/9,x=X*u*u*.4+X*u*.6,y=4+(Y-4)*(1-(1-u)*(1-u));for(const s of[-1,1])ink(q,`M${x} ${y}q${s*(15-j)} ${-3} ${s*(17-j)} ${7-j*.4}q${-s*8} ${1} ${-s*(17-j)} ${-3}Z`,i%2?'#3f9a78':'#5cc394')}}})],
  2:[art2(170,250,85,240,q=>{ink(q,'M-13 8C-4 -60 -26 -110 -8 -168H12C2 -110 26 -60 17 8Z',grad(q,-168,8,'#d9c2ff','#5b449c'),'#33235f',2);ink(q,'M-76 -160C-70 -216 -30 -234 2 -234C40 -234 74 -212 80 -160Q2 -140 -76 -160Z',grad(q,-234,-150,'#9ff0ff','#5a7be0','#3b3f9c'),'#241c57',2.5);for(const[x,y,r]of[[-40,-190,9],[-6,-212,7],[32,-192,11],[58,-172,5],[-60,-170,5]])oval(q,x,y,r*1.2,r,'#e4fdffcc');for(let i=-5;i<=5;i++)ink(q,`M${i*13} -156L${i*3+2} -146`,null,'#c9d6ff77',1.500)}),
    art2(120,150,60,142,q=>{for(const[x,h,w]of[[-26,62,20],[20,96,28],[44,46,15]]){ink(q,`M${x-5} 8L${x-3} ${-h}H${x+4}L${x+6} 8Z`,'#a98fe0');ink(q,`M${x-w} ${-h+5}Q${x-w} ${-h-w*1.300} ${x} ${-h-w*1.300}Q${x+w} ${-h-w*1.300} ${x+w} ${-h+5}Q${x} ${-h+12} ${x-w} ${-h+5}Z`,grad(q,-h-w*1.3,-h+8,'#b6f4ff','#4a6fd0'),'#241c57',2)}})],
  3:[art2(210,330,100,320,q=>{const b=grad(q,-310,0,'#2a1518','#120a10');ink(q,'M-30 10C-14 -40 -24 -120 -16 -190L-60 -262 -54 -268 -12 -218 -6 -306 4 -306 8 -212 52 -276 60 -270 20 -186C16 -120 24 -50 36 10Z',b,'#0a0508',2.500);ink(q,'M-6 -40L4 -84 -4 -120 6 -160M8 -20L14 -60',null,'#ff7a35',3);ink(q,'M-6 -40L4 -84 -4 -120 6 -160',null,'#ffd08a',1);ink(q,'M20 -186L84 -214 86 -208 26 -164M-18 -150L-70 -166 -70 -160 -18 -134',b)}),
    art2(120,90,60,80,q=>{ink(q,'M-38 8C-30 -20 -34 -40 -30 -58L-14 -48 -4 -66 8 -50 24 -60C24 -36 30 -16 42 8Z',grad(q,-66,6,'#3a2024','#150b11'),'#0a0508',2);ink(q,'M-20 -46L-12 -28 -18 -8M8 -44L4 -24 12 -4',null,'#ff7a35',2.5)})]};
let scene=[],sceneFor=null;
function drawScenery(n,vis){
  const L=PROPS[land.zone];if(!L)return;if(sceneFor!==land){sceneFor=land;const r=rngOf(land.seed+5);scene=[];for(let x=120;x<W-60;x+=190+r()*330)scene.push({x,a:L[r()<.6?0:1],s:.75+r()*.7,f:r()<.5?-1:1})}
  for(const q of scene){if(!vis(q.x,170))continue;g.save();g.translate(q.x,ground(q.x)+4);g.scale(q.s*q.f,q.s);g.globalAlpha=.92;put2(q.a);if(land.zone===1)shine(g,q.a===L[0]?'#a9ffd8':'#3fd6a0',0,-q.a.ay*.58,q.a===L[0]?64:80,q.a===L[0]?.6+.12*Math.sin(n*1.7+q.x):.2);else if(land.zone===2)shine(g,'#7fb4ff',0,-q.a.ay*.78,110,.3+.1*Math.sin(n+q.x));else shine(g,'#ff6a2a',0,-q.a.ay*.3,70,.25+.12*Math.sin(n*2+q.x));g.restore()}}

/* 쓰러진 아군을 일으키는 고리, 화면 밖을 가리키는 화살표 */
function drawGuides(n,L,F){
  for(const e of fighters())if(e.down){const near=fighters().some(o=>o!==e&&!o.down&&Math.hypot(o.x-e.x,o.y-e.y)<110),p=e===me||e===bot?1-clamp(e.down/(camp()?RULE.getUp:12),0,1):0;g.save();g.translate(e.x,e.y-14);g.globalAlpha=near?.95:.6;g.strokeStyle='#04222b';g.lineWidth=7;g.beginPath();g.arc(0,0,30,0,TAU);g.stroke();g.strokeStyle=near?'#ffe2a0':'#8fb5ad';g.lineWidth=4;g.beginPath();if(p)g.arc(0,0,30,-1.57,-1.57+p*TAU);else g.arc(0,0,30,n*3,n*3+(near?4:2));g.stroke();g.restore();
    if(e!==me&&!me.down){const s=near?'일으키는 중':'곁에 서면 일으켜요';g.font=F(14);g.lineWidth=4;g.strokeStyle='#04222bdd';g.strokeText(s,e.x,e.y+34);g.fillStyle='#ffe2a0';g.fillText(s,e.x,e.y+34)}}
  if(camp())return;const seen=x=>x>L-10&&x<L+vw+10,A=alive();let T=null,c='#ff9477';
  const hurtPal=allies().find(e=>e.down&&!seen(e.x));if(hurtPal){T=hurtPal;c='#ffe2a0'}
  else if(R.clear){if(R.gates.length&&!R.gates.some(q=>seen(q.x))){T=R.gates[0];c='#97fadf'}}
  else if(R.k==='glow'){const L2=R.flies.map((q,i)=>({x:q[0],i})).filter(q=>!(R.fire>>q.i&1));if(L2.length&&!L2.some(q=>seen(q.x))){T=L2.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a);c='#ffe98a'}}
  else if(A.length&&!A.some(q=>seen(q.x)))T=A.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a);
  if(!T)return;const s=T.x>me.x?1:-1,x=s>0?L+vw-46:L+46,y=me.y-90;g.save();g.translate(x+Math.sin(n*5)*5*s,y);g.scale(s,1);ink(g,'M-14 -18L14 0L-14 18L-6 0Z',c,'#04222b',3);g.restore();g.font=F(13);g.lineWidth=4;g.strokeStyle='#04222bdd';const d=Math.round(Math.abs(T.x-me.x)/50)+'걸음';g.strokeText(d,x,y+36);g.fillStyle='#f1fbf5';g.fillText(d,x,y+36)}
MOBFX.dawn=(s,p,o,a,t)=>{g.globalCompositeOperation='lighter';g.globalAlpha=Math.min(1,a*2);const y=s.y-60-o*130;shine(g,'#ffd98a',s.x,y,520*o,.75*Math.min(1,a*1.6));for(let i=0;i<12;i++){g.save();g.translate(s.x,y);g.rotate(i/12*TAU+(calm?0:t*.12));g.globalAlpha=.3*Math.min(1,a*2);const w=g.createLinearGradient(0,0,900*o+1,0);w.addColorStop(0,'#fff2c4');w.addColorStop(1,'#fff2c400');g.fillStyle=w;g.beginPath();g.moveTo(0,0);g.lineTo(900*o,-44);g.lineTo(900*o,44);g.fill();g.restore()}g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,a*3);g.save();g.translate(s.x,y);g.scale(3.2,3.2);g.drawImage(lanternArt,-11,-16,22,32);g.restore()};

MOBFX.hit=(s,p,o,a)=>{g.globalCompositeOperation='lighter';g.translate(s.x,s.y);g.rotate(s.a);g.globalAlpha=a;shine(g,'#ffe2a0',0,0,54*o,a*.8);g.globalAlpha=a;for(let i=0;i<5;i++){g.rotate(TAU/5);ink(g,`M${10*o} -3L${(i%2?66:46)*o} 0L${10*o} 3Z`,'#fffbe8')}};

/* 땅에 있는 것: 이슬꽃(진 것과 핀 것), 불구멍 */
const put2At=(a,x,y)=>g.drawImage(a.c,x-a.ax,y-a.ay,a.w,a.h);
const dewArt=[0,1].map(k=>art2(80,80,40,72,q=>{ink(q,'M0 0Q-4 -16 0 -30',null,'#2c7b5b',6);ink(q,'M0 0Q-4 -16 0 -30',null,'#79d39a',2.5);for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M0 -2Q14 -18 28 -8Q16 2 0 0Z','#4aa87c','#1c5a4a',1.5);q.restore()}
  if(k){for(let i=-2;i<=2;i++){q.save();q.translate(0,-28);q.rotate(i*.48);ink(q,'M0 0C-11 -10 -9 -26 0 -34C9 -26 11 -10 0 0Z',grad(q,-34,0,'#f2fff4','#8fe8c0'),'#2f8f78',1.4);q.restore()}oval(q,0,-42,8,9,'#e8fffa');oval(q,-2,-45,3,3,'#ffffff')}else for(const s of[-.7,0,.7]){q.save();q.translate(0,-28);q.rotate(s*1.7);ink(q,'M0 0C-6 -6 -5 -12 0 -16C5 -12 6 -6 0 0Z','#5f8f80','#2a5a50',1.2);q.restore()}}));
const ventArt=art2(120,44,60,30,q=>{ink(q,'M-46 6Q-34 -16 -20 -12Q-8 -22 6 -13Q22 -20 30 -8Q44 -6 48 6Q0 14 -46 6Z',grad(q,-20,10,'#4a2c30','#1c1015'),'#0a0508',2.5);oval(q,0,-8,24,6,'#ff7a35');oval(q,0,-8,16,3.6,'#ffd98a');ink(q,'M-34 0L-26 -6M34 -2L28 4M-12 4L-8 -2',null,'#ff7a35',2)});
