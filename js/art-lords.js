/* ===== 새 지역의 보스 다섯 =====
   초롱아귀(angler), 가시 기사(knight), 수정 거미(spider), 서리 곰(bear), 별 먹는 나방(moth).
   몸의 조각은 한 번만 그려 두고 공격마다 다르게 움직여요. 모두 등불을 하나씩 품고 있어요.
   공격 이름이 어떤 몸짓을 쓰는지는 GEST에서 정해요. 없으면 그 보스의 첫 몸짓(any)이에요. */
const GEST={
  angler:{tide:'gulp',lamps:'lure',bubble:'spit',breach:'dive',deep:'dive',call:'gulp'},
  knight:{joust:'thrust',lances:'plant',whip:'lash',guardup:'guard',bramble:'plant',call:'raise'},
  spider:{zig:'burst',web:'leap',drops:'leap',glass:'web',hall:'leap',call:'web'},
  bear:{maul:'swipe',belly:'slide',snow:'slam',breath:'breath',den:'roar',call:'roar'},
  moth:{seed:'stars',floaty:'dust',stare:'stare',gale:'gale',feast:'eat',gobble:'eat',plunge:'plunge',dusk:'dusk',call:'stars'}};
/* 한 공격 안에서 여러 번 때리는 때(초)와, 절반 아래가 아닐 때의 횟수. bosses2.js의 때와 같아요 */
const BEATS={tide:[[1,2.3],1],lamps:[[2.1,2.76,3.42,4.08],4],lances:[[1.05,2,2.95],2],whip:[[.85,1.6,2.35,3.1],3],zig:[[1.2,1.85,2.5,3.1,3.7],4],maul:[[.75,1.45,2.15,2.85],3]};
/* 몸짓의 세기: 예고 동안 0→1(w), 나간 뒤 빠르게 1→0(s), 나간 뒤 지난 시간(u) */
const gest=(q,a,wind,go,p,fade=2)=>{let u=go?p-ACT[a.k].w:0;const B=go&&BEATS[a.k];if(B){const L=mobHp(q)<q.max*.5?B[0]:B[0].slice(0,B[1]),i=L.findIndex(T=>p<T);if(i>0&&L[i]-p<.42){go=false;wind=1-(L[i]-p)/.42}else u=p-L.at(i<0?-1:Math.max(0,i-1))}return{k:a?GEST[q.k][a.k]||'any':'',w:a&&!go?wind:0,s:go?Math.max(0,1-u*fade):0,u,go}};
Object.assign(RIM,{angler:'#9fe0ff',knight:'#efe2a0',spider:'#8ff6ff',bear:'#eaf8ff',moth:'#ffd98a'});
Object.assign(FIRE,{angler:['#2f6f9a','#a9e6ff','#f4ffff'],knight:['#a8842a','#ffe08a','#fffbe0'],spider:['#2a5fd0','#8ff6ff','#ffe0ff'],bear:['#5f9fd8','#dff4ff','#ffffff'],moth:['#c08a2a','#ffe08a','#ffffff']});
/* rimOf의 그림에는 몸도 들어 있어서 한 번만 그려요 */
const rimmed=(a,rim)=>{const r=rimOf(a,rim);put2(r.c===BLANK?a:r)},part=(a,rim,h)=>{rimmed(a,rim);flashOn(a,h)};

/* ----- 초롱아귀: 물에 잠긴 등불지기. 이마의 낚싯대에 등불을 달고 큰 턱으로 삼켜요 ----- */
const ANL='#07131c',skinA=(q,a,b)=>grad(q,a,b,'#7f9aa0','#486470','#213742','#0f1e29');
const needle=(q,x,y,l,w,a,c='#efe6c8')=>{q.save();q.translate(x,y);q.rotate(a);ink(q,`M${-w} 0Q${-w*.3} ${l*.5} ${w*.5} ${l}Q${w*1.1} ${l*.4} ${w} 0Z`,c,ANL,1.8);ink(q,`M${-w*.4} 3Q0 ${l*.5} ${w*.4} ${l*.86}`,null,'#ffffff99',1.1);q.restore()};
function finRays(q,x,y,L,c,lit){for(const[a,l]of L)ink(q,`M${x} ${y}Q${x+Math.cos(a-.12)*l*.5} ${y+Math.sin(a-.12)*l*.5} ${x+Math.cos(a)*l} ${y+Math.sin(a)*l}`,null,c,3);for(const[a,l]of L)ink(q,`M${x} ${y}Q${x+Math.cos(a-.12)*l*.5} ${y+Math.sin(a-.12)*l*.5-1} ${x+Math.cos(a)*l*.9} ${y+Math.sin(a)*l*.9-1}`,null,lit,1.2)}
const webFin=(q,x,y,L,c)=>{let d=`M${x} ${y}`;L.forEach(([a,l],i)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;if(!i)d+=`L${X} ${Y}`;else{const[b,m]=L[i-1],k=(a+b)/2;d+=`Q${x+Math.cos(k)*Math.min(l,m)*.8} ${y+Math.sin(k)*Math.min(l,m)*.8} ${X} ${Y}`}});ink(q,d+'Z',c,ANL,2.2)};
const TAILA=[[2.2,78],[2.52,104],[2.86,112],[3.2,112],[3.54,108],[3.86,92],[4.16,66]],PECA=[[1.5,58],[1.86,78],[2.2,88],[2.54,86],[2.9,70]];
const tailA=art2(150,190,132,95,q=>{webFin(q,0,0,TAILA,grad(q,-90,90,'#5f8492cc','#2a4654e6'));finRays(q,0,0,TAILA,ANL,'#a9d0d8aa');for(const[x,y,s]of[[-70,30,7],[-88,-24,5]])oval(q,x,y,s,s*1.3,'#0f1e29aa')}),
  pecA=art2(120,120,96,18,q=>{webFin(q,0,0,PECA,grad(q,0,90,'#6f929c','#35525ee6'));finRays(q,0,0,PECA,ANL,'#bfe0e4aa')});
function paintAnglerJaw(q){ // 아래턱. 축은 (-10,-46)
  for(const[x,l]of[[-26,30],[2,40],[30,34],[58,38],[84,26]])ink(q,`M${x} -6q${-6+l*.1} ${l*.5} ${-3} ${l}`,null,'#3f6a66',3.4);
  ink(q,'M-34 -62C0 -34 62 -50 120 -84Q134 -88 134 -72C126 -32 82 6 22 4C-26 2 -58 -14 -64 -40Z',skinA(q,-84,8),ANL,3.2);ink(q,'M-30 -52C10 -30 74 -42 126 -74',null,'#c98a8e',5);ink(q,'M-48 -30C-20 -6 40 -4 92 -32',null,'#a9c0be66',3);
  for(let i=0;i<9;i++){const u=i/8,x=14+u*106,y=-47-u*30-Math.sin(u*Math.PI)*-4;needle(q,x,y,24+(i%3)*9,4.6,Math.PI+.12-u*.24)}for(const[x,y,r]of[[-34,-20,5],[-14,-8,4],[20,-14,6],[56,-20,4.6],[84,-34,4]]){oval(q,x,y,r,r*.8,ANL);oval(q,x-.6,y-.8,r*.7,r*.5,'#8fa6a2')}}
function paintAngler(q){
  /* 등가시와 막 */
  const S=[[-74,-142,-96,-178],[-46,-160,-58,-206],[-14,-170,-14,-214]];ink(q,'M-86 -132L-96 -178Q-74 -172 -58 -206Q-40 -184 -14 -214Q-4 -186 6 -170Z',grad(q,-214,-140,'#5f8492cc','#2a4654'),ANL,2.2);for(const[a,b,c,d]of S)ink(q,`M${a} ${b}L${c} ${d}`,null,ANL,5),ink(q,`M${a} ${b}L${c} ${d}`,null,'#b9ccc4',2.2);
  ink(q,'M-122 -94C-112 -130 -72 -168 -16 -174C36 -178 88 -154 118 -114Q130 -100 118 -94Q72 -106 32 -86Q6 -72 0 -48C-8 -16 -52 -8 -84 -34C-108 -54 -124 -74 -122 -94Z',skinA(q,-176,-10),ANL,3.4);
  ink(q,'M-104 -102C-92 -132 -56 -158 -14 -163C28 -166 66 -152 92 -130',null,'#c4d6d066',4);ink(q,'M118 -96Q72 -108 32 -88Q8 -75 2 -54',null,'#c98a8e',5);
  /* 불룩한 배와 옆줄의 빛점은 따로. 여기는 주름과 상처, 따개비 */
  ink(q,'M-92 -60Q-60 -34 -24 -34M-98 -76Q-64 -52 -20 -54M-70 -40Q-50 -26 -28 -24',null,'#0f1e2977',3);ink(q,'M-40 -140l16 22M-30 -142l14 20M-52 -132l14 18',null,'#c9a8a088',2.4);
  for(const[x,y,r]of[[-78,-104,9],[-60,-116,6],[-88,-88,5.5],[14,-150,7],[28,-142,5],[-2,-158,4.6]]){oval(q,x,y,r,r*.82,ANL);oval(q,x,y,r*.82,r*.64,'#a9b8ac');oval(q,x,y,r*.42,r*.32,'#1c2f38')}
  /* 부러진 작살 */
  q.save();q.translate(-44,-160);q.rotate(-.5);ink(q,'M-3 10V-52H3V10Z','#7a6a5a',ANL,2);ink(q,'M-3 -50l-6 -9 9 5 8 -6 -5 10Z','#a08a70',ANL,1.6);ink(q,'M-4 -8q-14 18 -8 40',null,'#a89a78',2.4);q.restore();
  /* 눈두덩 */
  ink(q,'M30 -140Q50 -162 82 -146Q88 -132 74 -124Q48 -120 30 -140Z','#2a414c',ANL,2.4);oval(q,59,-137,15,12,'#0a161e');
  for(let i=0;i<8;i++){const u=i/7,x=112-u*84,y=-96-Math.sin(u*Math.PI)*8+u*8;needle(q,x,y,26+(i*2%3)*9-u*8,4.8,.1+u*.12)}}
const anglerJaw=art2(224,160,76,112,paintAnglerJaw),anglerBody=art2(280,240,136,224,paintAngler),
  throatA=art2(170,110,40,100,q=>{ink(q,'M-30 -40C-30 -84 40 -100 112 -92C124 -70 112 -44 70 -30C20 -14 -26 -14 -30 -40Z','#17070f');ink(q,'M-20 -40C-8 -72 40 -84 90 -80C80 -54 30 -34 -10 -32Z','#4a1426');ink(q,'M-10 -34Q30 -30 70 -52Q90 -62 78 -48Q40 -16 -4 -22Z','#8a3a4a')}),
  spotsA=fxArt(200,90,130,120,q=>{for(let i=0;i<9;i++){const x=-104+i*13,y=-78+Math.sin(i*.5)*18-i*1.2;shine(q,'#8fe8ff',x,y,10,.9);oval(q,x,y,2.8,2.2,'#e6ffff')}});
function drawAngler(q,n,a,wind,go,p,h,tint,hot){
  const t=calm?0:n,s=slumpOf(q,n),G=gest(q,a,wind,go,p),run=Math.min(1,Math.abs(q.vx)/60);
  let jaw=.1+.05*Math.sin(t*1.7),tip=Math.sin(t*1.2)*.03,y=-12+Math.sin(t*1.6)*5,x=0,lure=0,gulp=0,sink=0;
  if(G.k==='any'||G.k==='bite'){jaw+=.52*G.w+(G.go?(G.u<.16?.52*(1-G.u/.16):.04):0);tip+=-.22*G.w+.16*G.s;x=-20*G.w+26*G.s}
  if(G.k==='lure'){lure=G.w+G.s;tip-=.08*G.w;jaw+=.16*G.s}
  if(G.k==='gulp'){jaw+=.62*(G.w||Math.max(0,1-Math.max(0,G.u-.9)*3)*+G.go);gulp=jaw;tip-=.16*G.w}
  if(G.k==='spit'){jaw+=G.go?.5*G.s:.06*G.w;tip+=-.3*G.w+.1*G.s;x=-12*G.w}
  if(G.k==='dive'){sink=clamp(p/.3,0,1)*(G.w?1:0);tip+=G.go&&!q.g?clamp(q.vy/1500,-.75,.75):.3*G.w;jaw+=G.go&&!q.g?.4:0;y+=sink*sink*230}
  if(s){jaw=.24*s;tip=.16*s;y=8*s-4;lure=-s}
  g.save();if(sink){g.beginPath();g.rect(-400,-600,800,606);g.clip()}g.translate(x,y);turn(-60,-40,tip,()=>{
    turn(-112,-92,Math.sin(t*(2.2+run*5))*(.14+.2*run),()=>{g.translate(-112,-92);rimmed(tailA,RIM.angler)});
    put2(throatA);if(hot||gulp)shine(g,'#ff9a6a',30,-60,90*(.5+jaw),.7);
    turn(-10,-46,jaw,()=>part(anglerJaw,RIM.angler,h));part(anglerBody,RIM.angler,h);g.globalAlpha=clamp(.55+.3*Math.sin(t*2.2)+.4*(G.w+G.s)-s*.4,.1,1);put2(spotsA);g.globalAlpha=1;
    turn(-34,-50,.1+Math.sin(t*2.4)*.16-run*.2-G.w*.4+s*.4,()=>{g.translate(-34,-50);part(pecA,RIM.angler,h)});
    shine(g,hot?'#ffd0a0':tint,62,-137,hot?38:26,.85);oval(g,62,-137,8,q.stun>n?1.4:hot?5:7,'#f4ffe8');if(q.stun<=n)oval(g,64,-137,2.6,hot?4.4:5,'#12202a')});
  /* 낚싯대와 등불: 끝이 늦게 따라와요 */
  const X=126+Math.sin(t*1.3)*7-lure*18+(s?-20*s:0),Y=-196+Math.sin(t*1.7+.6)*6-lure*30+(s?70*s:0),mx=54,my=-236-lure*16+(s?50*s:0);
  for(const[c,w]of[[ANL,9],['#5f8088',5],['#c4dcd8',1.6]])ink(g,`M22 -168Q${mx} ${my} ${X} ${Y}`,null,c,w);
  const L=clamp(.8+.12*Math.sin(t*3)+lure*.5,.25,1.4);shine(g,'#ffcf7a',X,Y+34,70+60*Math.max(0,lure),Math.min(1,L));g.save();g.translate(X,Y);g.rotate(Math.sin(t*1.3+.8)*.12);g.drawImage(lanternArt,-21,-4,42,61);g.restore();shine(g,'#fff0c0',X,Y+28,26+16*Math.max(0,lure),Math.min(1,L));
  g.restore();dizzy(40,-196,50,n,s)}

/* ----- 가시 기사: 빈 갑옷에 가시가 자랐어요. 가슴 안에 등불이 있어요 ----- */
const KNL='#0d120d',iron=(q,a,b)=>grad(q,a,b,'#fff6d2','#c6c29a','#7d8468','#363f30');
const cloakN=art2(230,210,120,196,q=>{ink(q,'M-30 -184C-60 -150 -84 -90 -104 4L-88 -14 -78 6 -62 -12 -48 8 -34 -10 -18 8 -4 -8 14 8 30 -10 46 6 56 -20C52 -90 44 -150 26 -184Z',grad(q,-184,8,'#a8924a','#6c6234','#2c2f1a'),KNL,3);ink(q,'M-34 -160Q-62 -80 -74 -16M-14 -160Q-30 -70 -34 -20M10 -160Q12 -70 10 -10M-54 -120Q-74 -60 -90 -10',null,'#e6d08a66',2.6);ink(q,'M-70 -60l8 14 -4 12M20 -70l-6 16 8 10',null,'#0d120d',3)});
function paintKnight(q){
  for(const s of[-1,1]){ink(q,`M${s*20-17} -78L${s*22-15} -36H${s*22+15}L${s*20+17} -78Z`,iron(q,-78,-36),KNL,2.8);ink(q,`M${s*22-17} -38L${s*24-15} -4H${s*24+17}L${s*22+17} -38Z`,iron(q,-40,0),KNL,2.8);ink(q,`M${s*24-16} -10Q${s*24+8} -18 ${s*24+30} 2H${s*24-18}Z`,iron(q,-16,3),KNL,2.6);ink(q,`M${s*22-18} -42Q${s*22} -58 ${s*22+18} -42Q${s*22+8} -28 ${s*22} -26Q${s*22-8} -28 ${s*22-18} -42Z`,iron(q,-56,-26),KNL,2.4);ink(q,`M${s*22} -56V-28`,null,'#f0e8c077',1.8)}
  ink(q,'M-44 -92L-52 -52 -34 -60 -24 -44 -8 -58 0 -40 10 -58 26 -44 36 -60 54 -52 44 -92Z',iron(q,-92,-40),KNL,2.8);ink(q,'M-40 -78H40',null,'#e0d49a88',2);
  ink(q,'M-46 -166C-58 -140 -52 -104 -40 -86Q0 -74 40 -86C52 -104 58 -140 46 -166Q0 -182 -46 -166Z',iron(q,-176,-80),KNL,3.2);
  /* 갈비처럼 뚫린 가슴 */
  ink(q,'M-24 -150Q0 -160 24 -150Q32 -124 20 -104Q0 -96 -20 -104Q-32 -124 -24 -150Z','#12180f',KNL,2.4)}
function paintRibN(q){for(const x of[-14,-5,5,14])ink(q,`M${x*.8} -155Q${x*1.7} -128 ${x*.8} -100`,null,KNL,6.4),ink(q,`M${x*.8} -155Q${x*1.7} -128 ${x*.8} -100`,null,'#b9b48a',3.4);ink(q,'M-27 -128Q0 -136 27 -128',null,KNL,6),ink(q,'M-27 -128Q0 -136 27 -128',null,'#b9b48a',3);
  const r=rngOf(4);stem(q,[[-50,-88],[-30,-108],[10,-92],[36,-120],[50,-150]],5,2.4,'#232c1f','#8a8f5c',thorns(q,'#232c1f',r));stem(q,[[-48,-160],[-20,-168],[6,-158],[40,-172]],4,2,'#232c1f','#8a8f5c',thorns(q,'#232c1f',r));rose(q,-34,-106,.9);rose(q,42,-134,.75,1)}
const shoulderN=art2(100,90,50,52,q=>{ink(q,'M-34 14Q-40 -26 -4 -34Q34 -34 38 8Q34 26 12 24Q-12 30 -34 14Z',iron(q,-34,26),KNL,3);ink(q,'M-30 4Q0 -10 36 0M-28 14Q2 2 34 12',null,'#20281fbb',2.4);for(const[x,y,a,l]of[[-20,-28,-.6,26],[2,-34,-.05,34],[24,-28,.5,26]]){q.save();q.translate(x,y);q.rotate(a);ink(q,`M-7 6Q-3 ${-l*.5} 1 ${-l}Q4 ${-l*.4} 8 6Z`,'#3a4430',KNL,2);q.restore()}ink(q,'M-26 0Q-22 -22 -2 -27',null,'#fff4c899',2.4)});
function paintHelm(q){ // 목은 (0,-168)
  ink(q,'M-24 -166Q0 -156 24 -166L28 -154Q0 -142 -28 -154Z',iron(q,-168,-144),KNL,2.4);
  const r=rngOf(11);for(const P of[[[-16,-220],[-34,-250],[-28,-278],[-50,-296]],[[-6,-226],[-8,-262],[10,-284],[4,-312]],[[12,-222],[34,-246],[40,-276],[64,-290]]])stem(q,P,6,2,'#232c1f','#8a8f5c',thorns(q,'#232c1f',r,1.3));
  ink(q,'M-27 -164C-36 -200 -26 -230 2 -234C30 -232 40 -204 34 -178L40 -162 18 -156 8 -164 -6 -156Z',iron(q,-234,-156),KNL,3.2);ink(q,'M2 -234L8 -196',null,'#f4ecc8aa',3);ink(q,'M-8 -204L34 -210 38 -196 10 -190 14 -168 6 -166 0 -188 -10 -190Z','#0a0e08',KNL,2);for(const[x,y]of[[20,-180],[27,-182],[20,-172],[27,-174]])oval(q,x,y,1.8,1.8,'#0a0e08');ink(q,'M-22 -186Q-26 -212 -6 -226',null,'#fff4c899',2.6);rose(q,-22,-222,.95,.6);rose(q,16,-228,.7,2)}
/* 투구를 벗은 뒤(체력 절반 아래): 얼굴 대신 가시덤불과 장미가 뭉쳐 있어요 */
function paintBare(q){const r=rngOf(14);ink(q,'M-24 -166Q0 -156 24 -166L28 -154Q0 -142 -28 -154Z',iron(q,-168,-144),KNL,2.4);
  for(const P of[[[-14,-216],[-44,-240],[-48,-276],[-74,-292]],[[-4,-224],[-16,-262],[2,-286],[-10,-314]],[[10,-222],[30,-254],[24,-286],[46,-310]],[[18,-208],[50,-228],[62,-256],[84,-262]]])stem(q,P,6,2,'#232c1f','#8a8f5c',thorns(q,'#232c1f',r,1.3));
  ink(q,'M-28 -166C-40 -196 -28 -228 4 -230C34 -228 42 -200 34 -176Q20 -156 -2 -154Q-20 -156 -28 -166Z','#1a2016',KNL,3);for(let i=0;i<9;i++){const a=i*.7,x=Math.cos(a)*26,y=-192+Math.sin(a)*28;stem(q,[[x,y],[4+Math.cos(a+1.4)*22,-192+Math.sin(a+1.4)*20],[4+Math.cos(a+2.5)*31,-192+Math.sin(a+2.5)*32]],4.6,2.4,'#232c1f','#767c50',i%2?thorns(q,'#232c1f',r):undefined)}
  oval(q,3,-200,11,8,'#0a0e08');oval(q,25,-200,8,7,'#0a0e08');rose(q,-20,-222,1.15,.6);rose(q,14,-230,.95,2);rose(q,-28,-190,.8,1);rose(q,38,-222,.7,3)}
/* 가시가 감긴 큰 검. 손잡이가 (0,0), 날은 위로 */
const swordN=art2(90,270,45,226,q=>{ink(q,'M-6 34V-14H6V34Z','#5a4a34',KNL,2.4);for(let i=0;i<5;i++)ink(q,`M-7 ${28-i*9}l14 -5`,null,'#a8905a',2);oval(q,0,38,8,8,'#a89a5c');ink(q,'M-36 -10Q-30 -26 0 -22Q30 -26 36 -10Q18 -16 0 -10Q-18 -16 -36 -10Z',iron(q,-26,-8),KNL,2.6);
  ink(q,'M-13 -20L-17 -60 -11 -70 -15 -120 -9 -130 -11 -178 0 -216 11 -176 9 -140 15 -130 11 -82 17 -70 13 -20Z',grad(q,-216,-20,'#f0ecd4','#a9ab90','#5a6350'),KNL,3);ink(q,'M0 -210V-24',null,'#3a4434',3.4);ink(q,'M-10 -30L-12 -116M-7 -134L-8 -176',null,'#fffdf0cc',2);const r=rngOf(7);stem(q,[[-10,-14],[16,-44],[-14,-78],[12,-112],[-6,-140]],4.4,1.8,'#232c1f','#8a8f5c',thorns(q,'#232c1f',r,1.2))});
const knightBody=art2(150,200,72,190,paintKnight),ribN=art2(130,110,62,186,paintRibN),helmN=art2(150,190,70,322,paintHelm),bareN=art2(170,190,80,322,paintBare);
function gauntArm(q,sx,sy,X,Y,far){const dx=X-sx,dy=Y-sy,d=Math.hypot(dx,dy)||1,b=Math.max(0,58-d*.42),ex=(sx+X)/2-dy/d*-b*.7,ey=(sy+Y)/2+Math.abs(dx/d)*b+6;for(const[c,w]of[[KNL,25],[far?'#2f3828':'#555c48',19]]){ink(q,`M${sx} ${sy}L${ex} ${ey}`,null,c,w);ink(q,`M${ex} ${ey}L${X} ${Y}`,null,c,w*.9)}if(!far){ink(q,`M${sx-3} ${sy-5}L${ex-3} ${ey-6}L${X-2} ${Y-6}`,null,'#b9b48a',2.6)}oval(q,ex,ey,12,12,KNL);oval(q,ex,ey,9.500,9.5,far?'#3f4a36':'#8a8c72');oval(q,X,Y,13,12,KNL);oval(q,X,Y,10.5,9.5,far?'#3f4a36':'#a5a585');if(!far)oval(q,X-3,Y-3,5,3,'#e6dfb8aa')}
function drawKnight(q,n,a,wind,go,p,h,tint,hot){
  const t=calm?0:n,s=slumpOf(q,n),G=gest(q,a,wind,go,p),run=q.g?Math.min(1,Math.abs(q.vx)/40):0,br=Math.sin(t*1.5);
  /* [손 x, 손 y, 칼 각도] 가만히: 큰 검을 어깨에 메고 있어요 */
  const Q0=[42,-112,-.62];let H=[42,-112+br*2,-.62+br*.02],F=[-46,-104],lean=br*.012+run*Math.sin(q.x*.05)*.03,y=run*-Math.abs(Math.sin(q.x*.05))*5,k=0;const to=(P,u)=>{H=H.map((v,i)=>lerp(v,P[i],u))},E=1-(1-G.w)**2;
  if(G.k==='any'||G.k==='slash'){to([-34,-208,-.95],E);lean-=.1*G.w;if(G.go){const v=clamp(G.u/.16,0,1);H=[lerp(-34,86,v),lerp(-208,-84,v),lerp(-.95,1.95,v)];const b=clamp((G.u-.5)*2.4,0,1);to(Q0,b);lean+=.16*G.s;k=G.s}}
  if(G.k==='thrust'){const turnB=G.go&&a.run===0&&a.no>0;to([-20,-120,1.55],turnB?1:E);lean-=.06*G.w;if(G.go&&!turnB){const v=clamp(G.u/.1,0,1),on=a.run===1;H=[lerp(-20,98,v),-118,1.57];if(!on)to(Q0,clamp(((a.at?p-a.at:G.u)-.4)*2.4,0,1));lean+=on?.17:.14*G.s;F=[on?-70:-46,-112]}}
  if(G.k==='plant'){to([44,-262,3.14],E);F=[lerp(-46,30,E),lerp(-104,-250,E)];if(G.go){const v=clamp(G.u/.1,0,1),hy=lerp(-262,-178,v),b=a.k==='bramble'?0:clamp((G.u-.8)*2,0,1);H=[46,hy,3.14];F=[lerp(34,-46,b),lerp(hy+10,-104,b)];to(Q0,b);y+=6*G.s}}
  if(G.k==='lash'){F=[lerp(-46,-84,E),lerp(-104,-214,E)];lean-=.1*G.w;if(G.go){const v=clamp(G.u/.12,0,1),b=clamp((G.u-.35)*3,0,1);F=[lerp(lerp(-84,96,v),-46,b),lerp(lerp(-214,-104,v),-104,b)];lean+=.12*G.s}}
  if(G.k==='guard'){const on=p<2.3?clamp(p/.45,0,1):1;to([66,-76,.04],on);F=[lerp(-46,58,on),lerp(-104,-132,on)];lean+=.05*on;if(p>2.3&&p<2.75){to([-10,-190,-.5],clamp((p-2.3)/.4,0,1));F=[-46,-120]}else if(p>=2.75){const v=clamp((p-2.75)/.12,0,1);H=[lerp(-10,92,v),lerp(-190,-92,v),lerp(-.5,1.9,v)];to(Q0,clamp((p-3.1)*2.6,0,1));F=[-46,-104];k=clamp(1-(p-2.75)*3,0,1);lean+=.14*k}}
  if(G.k==='raise'){to([22,-232,.06],E);if(G.go)to([22,-232,.06],clamp(1.4-G.u*1.2,0,1))}
  if(G.k==='spin'){to([-60,-130,-1.7],E);if(G.go&&G.u<1.4)H=[Math.cos(n*13)*80,-118+Math.sin(n*13)*8,Math.cos(n*13)>0?1.57:-1.57]}
  if(s){lean=.1*s;y=16*s;H=[72,-150,3.02];F=[-30,-70]}
  g.save();g.translate(0,y);g.rotate(lean);
  g.save();g.translate(-14,0);g.transform(1,0,-.06*Math.sin(t*1.1)-run*.16-G.s*.2,1,0,0);part(cloakN,RIM.knight,h);g.restore();
  const farUp=F[0]>0;if(!farUp)gauntArm(g,-34,-154,F[0],F[1],1);
  const sw=()=>{g.save();if(H[2]>2.4){g.beginPath();g.rect(-300,-500,600,504-y);g.clip()}g.translate(H[0],H[1]);g.rotate(H[2]);part(swordN,RIM.knight,h);if(hot||G.s)shine(g,'#ffe08a',0,-150,60,.4*Math.max(G.w,G.s));g.restore()};
  const behind=H[2]<-.1;if(behind)sw();
  part(knightBody,RIM.knight,h);shine(g,hot?'#ffb45a':'#ffcf6a',0,-126,54+26*(G.w+G.s),clamp(.85+.1*Math.sin(t*3)-s*.4,0,1));g.drawImage(lanternArt,-13,-150,26,38);put2(ribN);
  turn(0,-160,Math.sin(t*1.2)*.03-lean*.6+.22*s+.08*G.w,()=>{g.translate(0,s*8);part(mobHp(q)<q.max*.5?bareN:helmN,RIM.knight,h);const e=q.stun>n?.2:1;for(const[x,w]of[[2,8],[24,6]]){shine(g,hot?'#ffb070':'#ffe08a',x,-200,hot?30:20,.95*e);oval(g,x,-200,w*.62,q.stun>n?.8:hot?3.6:2.6,'#fffbe0',-.12)}});
  if(farUp)gauntArm(g,-30,-152,F[0],F[1]);if(!behind)sw();if(k&&!calm){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=k*.7;ink(g,'M-20 -300Q190 -290 224 -96Q236 -60 214 -20Q196 -200 -20 -268Z','#ffe9a8');g.restore()}
  gauntArm(g,36,-152,H[0],H[1]);g.save();g.translate(38,-154);g.rotate(.22);g.scale(.74,.7);part(shoulderN,RIM.knight,h);g.restore();
  g.restore();dizzy(6,-236+y,46,n,s)}

/* ----- 수정 거미: 등에 정동을 진 거미. 등불이 수정 속에서 비쳐요 ----- */
const SPL='#080c26';
/* 다리 마디: 길이 100, 왼쪽 끝이 관절 */
const femurS=art2(124,40,12,20,q=>{ink(q,'M-6 -9L20 -13 78 -9 104 -4V5L70 9 14 10 -6 7Z',grad(q,-13,10,'#9fb6e6','#4a62b0','#1a265e'),SPL,2.4);ink(q,'M-4 -7L22 -3 100 0M20 -13L22 -3M78 -9L74 -1',null,'#dfeaff99',1.4);oval(q,0,0,10,10,SPL);oval(q,0,0,7.5,7.5,'#6f86d0')}),
  tibiaS=art2(130,40,12,20,q=>{ink(q,'M-4 -9L14 -12 60 -6 112 1 58 6 12 9 -4 7Z',grad(q,-12,9,'#dff6ff','#6fb0e6','#2a4aa0'),SPL,2.4);ink(q,'M-2 -6L18 -2 110 1M14 -12L18 -2',null,'#ffffffaa',1.4);oval(q,0,0,8.5,8.5,SPL);oval(q,0,0,6,6,'#8fb0f0');for(const x of[26,44])ink(q,`M${x} ${-10+x*.08}l5 -9 5 10Z`,'#bfe8ff',SPL,1.4)});
const GEODE=[[-74,-44,58,13,-1.15],[-60,-70,78,16,-.78],[-34,-88,92,18,-.42],[0,-94,104,20,-.04],[34,-84,86,17,.38],[58,-62,64,14,.82],[-88,-22,40,10,-1.5]];
function paintGeode(q){for(const[i,[x,y,h,w,a]]of GEODE.entries())prism(q,x*.6,y*.55,h,w,a,i%3===1?ICEC.pink:i%2?ICEC.mid:ICEC.near);
  ink(q,'M-92 -8C-98 -52 -62 -84 -10 -86C44 -86 76 -56 74 -14C70 26 26 46 -18 44C-62 42 -90 24 -92 -8Z',grad(q,-86,46,'#7f93cc','#3a4c96','#182258','#0c1238'),SPL,3.4);
  /* 갈라진 틈으로 안쪽 수정 */
  ink(q,'M-58 -22L-34 -54 6 -60 40 -40 46 -8 16 20 -28 20Z','#101a4c',SPL,2.4);const r=rngOf(8);for(let i=0;i<13;i++){const a=i/13*TAU,x=-6+Math.cos(a)*44,y=-20+Math.sin(a)*34;q.save();q.translate(x,y);q.rotate(a-Math.PI/2);const l=16+r()*12;ink(q,`M-7 4L-5 ${-l*.6} 0 ${-l} 6 ${-l*.6} 7 4Z`,i%4===1?'#f0a6ec':'#7fdcf6','#e6ffff',1.2);q.restore()}
  ink(q,'M-84 -30Q-60 -74 -8 -78M62 6Q44 32 -10 36',null,'#cfe0ff77',3);for(const[x,y]of[[-78,4],[-60,28],[56,18],[30,34]])ink(q,`M${x-7} ${y}L${x-2} ${y-8} ${x+7} ${y-4} ${x+5} ${y+5}Z`,'#5f76c0',SPL,1.4)}
function paintSpiderHead(q){ink(q,'M-46 -10C-48 -36 -22 -50 10 -48C40 -46 60 -28 58 -6C54 16 26 26 -6 24C-32 22 -44 10 -46 -10Z',grad(q,-50,26,'#8fa3da','#3f529e','#161f54'),SPL,3.2);ink(q,'M-36 -22Q-16 -42 14 -40',null,'#e0ebff88',2.6);for(const[x,h,a]of[[-22,24,-.4],[-4,32,-.12],[14,24,.2]])prism(q,x,-40,h,6,a,ICEC.mid);
  for(const[x,y,r]of[[40,-20,8],[24,-28,6.500],[48,-4,5.5],[30,-8,7.5],[12,-32,4],[14,-16,4.6]]){oval(q,x,y,r+2,r+1.6,SPL);oval(q,x,y,r,r*.9,'#241048')}}
const fangS=art2(40,64,18,10,q=>{ink(q,'M-11 -4Q-14 20 -4 34Q2 44 12 50Q6 30 12 12L11 -4Z',grad(q,-4,50,'#8fa3da','#cfeaff'),SPL,2.4);ink(q,'M-6 2Q-6 20 2 34',null,'#ffffffaa',1.8)});
const geodeS=art2(260,260,130,190,paintGeode),headS=art2(140,130,62,86,paintSpiderHead);
/* 엉덩이와 발끝만 주면 무릎을 위로 꺾어 이어요 */
function legS(hx,hy,fx,fy,k,far,h){const L1=98*k,L2=118*k,dx=fx-hx,dy=fy-hy,d=clamp(Math.hypot(dx,dy),30,L1+L2-2),b=Math.atan2(dy,dx),c=Math.acos(clamp((L1*L1+d*d-L2*L2)/(2*L1*d),-1,1)),A=dx<0?b+c:b-c,kx=hx+Math.cos(A)*L1,ky=hy+Math.sin(A)*L1;
  for(const[a,x,y,X,Y,l]of[[femurS,hx,hy,kx,ky,L1/100],[tibiaS,kx,ky,fx,fy,Math.hypot(fx-kx,fy-ky)/112]]){g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));g.scale(l,dx<0?-1:1);if(far)put2(shadeOf(a));else part(a,RIM.spider,h);g.restore()}}
/* 멀리 있는 다리: 같은 그림을 어둡게 한 번만 */
const shadeOf=a=>a.far??(artWait?(artWait.push(()=>a.c,()=>shadeOf(a)),a):a.far=(()=>{const c=mk(a.c.width,a.c.height),q=c.getContext('2d');q.drawImage(a.c,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=.62;q.fillStyle='#070b22';q.fillRect(0,0,c.width,c.height);return{c,w:a.w,h:a.h,ax:a.ax,ay:a.ay}})());
const LEGS8=[[-22,-150,0],[8,-92,2.2],[36,96,.9],[56,168,3.1]];
function drawSpider(q,n,a,wind,go,p,h,tint,hot){
  const t=calm?0:n,s=slumpOf(q,n),G=gest(q,a,wind,go,p),air=!q.g&&!MOBS[q.k].fly,run=air?0:Math.min(1,Math.abs(q.vx)/40);
  let y=-92+Math.sin(t*1.8)*3+run*Math.sin(q.x*.09)*3,tip=Math.sin(t*1.1)*.02,rear=0,ab=Math.sin(t*1.4)*.03,glow=.5+.12*Math.sin(t*2.2),fang=.05*Math.sin(t*3);
  if(G.k==='any'||G.k==='stab'){rear=G.go?Math.max(0,1-G.u*6):G.w;y-=16*G.w;tip-=.18*rear-.1*G.s;fang+=.4*G.w}
  if(G.k==='web'){ab-=.55*G.w+.55*G.s;y+=10*G.w;glow+=.4*G.w}
  if(G.k==='burst'){y+=26*G.w-14*G.s;glow+=.6*(G.w+G.s);ab+=(calm?0:Math.sin(n*46)*.03)*G.w}
  if(G.k==='leap'){y+=G.go||air?0:30*G.w;if(air)tip=clamp(-q.vy/5200,-.2,.24);if(a.k==='hall'){tip=Math.sin(t*1.3)*.05;glow+=.5}
    if(a.k==='hall'&&air){ink(g,`M-34 ${y-60}V${y-1000}`,null,'#c9f4ff',2.6);shine(g,'#8ff6ff',-34,y-70,40,.7)}}
  if(s){y=-46;tip=.05*s;glow*=.4;fang=.3}
  const foot=(i,far)=>{const[,fx,o]=LEGS8[i],v=q.x*.05+o+(far?1.6:0),lift=Math.max(0,Math.cos(v))*run;let X=fx*(1+(s?.18*s:0))+(far?16:0)+Math.sin(v)*20*run,Y=-lift*26;if(air){X*=.8;Y=-30-Math.abs(fx)*.1+ (i%2?14:0)}if(rear&&i>1&&!(far&&i===2)){X=lerp(X,fx*.62+70,rear);Y=lerp(Y,-150-(i-2)*22-(far?16:0),rear)}if(G.go&&i>1&&(G.k==='any'||G.k==='stab')&&G.u<.4){X+=46*Math.max(0,1-G.u*2.5)}return[X,Y]};
  for(let i=0;i<4;i++){const[X,Y]=foot(i,1);legS(LEGS8[i][0]+8,y-6,X,Y,.92,1,h)}
  g.save();turn(-20,y,tip,()=>{turn(-14,y-10,ab,()=>{g.save();g.translate(-70,y-34);part(geodeS,RIM.spider,h);shine(g,'#8ff6ff',-6,-20,96+50*(glow-.4),clamp(glow,0,1));shine(g,'#ffcf7a',-6,-18,54,.8);g.drawImage(lanternArt,-19,-46,38,55);for(const[x,y,r]of[[-34,-100,40],[0,-132,44],[34,-104,36]])shine(g,'#c9f8ff',x,y,r,glow*.7);g.restore()});
    g.save();g.translate(44,y-2);for(const e of[0,1]){g.save();g.translate(34+e*13,14);g.rotate(-.15-fang-e*.12);put2(fangS);g.restore()}part(headS,RIM.spider,h);for(const[x,Y,r]of[[40,-20,8],[24,-28,6.5],[48,-4,5.5],[30,-8,7.5],[12,-32,4],[14,-16,4.6]]){shine(g,hot?'#ff9a70':'#ff9aec',x,Y,r*(hot?3.6:2.7),.8);oval(g,x,Y,r*.62,q.stun>n?.8:r*.56,hot?'#fff0d0':'#ffe6ff')}g.restore()});g.restore();
  for(let i=0;i<4;i++){const[X,Y]=foot(i,0);legS(LEGS8[i][0],y+4,X,Y,1,0,h)}
  dizzy(52,y-66,44,n,s)}

/* ----- 서리 곰: 등에 얼음 산을 진 늙은 곰. 얼음 속에 등불이 얼어 있어요 ----- */
const BRL='#111b2c',furB=(q,a,b)=>grad(q,a,b,'#dfeaf4','#9fb4cc','#5a7090','#2a3a56');
/* 털이 삐죽한 덩어리. 점을 부드럽게 이은 뒤 바깥으로 털을 세워요 */
function shag(q,P,c,len,r,down=.6){const n=P.length,at=u=>{const i=Math.floor(u)%n,t=u-Math.floor(u),a=P[(i+n-1)%n],b=P[i],e=P[(i+1)%n],f=P[(i+2)%n];return[0,1].map(k=>.5*(2*b[k]+(e[k]-a[k])*t+(2*a[k]-5*b[k]+4*e[k]-f[k])*t*t+(3*b[k]-a[k]-3*e[k]+f[k])*t*t*t))};let d='',px,py,run=0,i=0;
  for(let u=0;u<n;u+=.04){const[x,y]=at(u),[X,Y]=at(u+.01);if(px===undefined){d=`M${x} ${y}`;px=x;py=y;continue}run+=Math.hypot(x-px,y-py);px=x;py=y;if(run>len*.62){run=0;i++;const a=Math.atan2(Y-y,X-x),nx=Math.sin(a),ny=-Math.cos(a),l=len*(.5+r()*.7);d+=i%2?`L${x} ${y}`:`L${(x+nx*l+Math.cos(a)*l*.3).toFixed(1)} ${(y+ny*l+l*down*.5).toFixed(1)}`}}ink(q,d+'Z',c,BRL,2.6)}
function paintBear(q){const r=rngOf(12);shag(q,[[-128,-70],[-118,-118],[-70,-142],[-10,-150],[40,-172],[86,-152],[110,-112],[100,-70],[58,-40],[0,-34],[-60,-36],[-106,-40]],furB(q,-176,-24),13,r);
  for(let i=0;i<46;i++){const x=-106+r()*196,y=-52-r()*88,l=9+r()*12;ink(q,`M${x} ${y}q${-3+r()*3} ${l*.6} ${-6+r()*5} ${l}`,null,r()<.5?'#f2f8fc66':'#41557488',2.2)}
  /* 등에 쌓인 눈 */
  ink(q,'M-112 -116Q-100 -146 -62 -150Q-20 -158 6 -160Q34 -186 62 -178Q92 -168 98 -140Q84 -150 72 -140Q60 -152 44 -142Q26 -150 8 -138Q-10 -146 -30 -134Q-52 -140 -70 -128Q-92 -130 -112 -116Z',grad(q,-182,-120,'#ffffff','#cfe0f0'),'#7f9cc0',1.8)}
const paintSpikesB=q=>{const c=['#f4fcff','#a9daf6','#5f97d0','#ffffff'];for(const[x,y,h,w,a]of[[-88,-132,50,10,-.62],[-60,-140,74,13,-.36],[-30,-146,92,16,-.14],[4,-152,104,18,.06],[34,-166,84,15,.3],[60,-170,58,12,.56]])prism(q,x,y,h,w,a,c)};
/* 앞발과 뒷발. 어깨가 (0,0) */
const armB=art2(110,150,52,30,q=>{const r=rngOf(3);shag(q,[[-26,-8],[0,-24],[28,-10],[30,34],[27,74],[30,96],[-2,102],[-30,96],[-26,60],[-30,26]],furB(q,-24,104),9,r);ink(q,'M-32 88Q-34 74 0 74Q36 72 38 92Q36 106 2 106Q-32 106 -32 88Z',grad(q,74,106,'#c4d6e6','#5a7090'),BRL,2.6);for(const x of[-16,2,20,33])ink(q,`M${x-6} 96Q${x-2} 92 ${x+4} 97L${x+7} 113Q${x-2} 108 ${x-6} 96Z`,'#f0f8ff',BRL,1.8);ink(q,'M-18 4Q-22 34 -18 62M10 -6Q14 30 10 62',null,'#ffffff55',3)});
function paintBearHead(q){const r=rngOf(6); // 목은 (-24,6)
  for(const[x,y]of[[-20,-44],[14,-50]]){oval(q,x,y,14,14,BRL);oval(q,x,y,11.500,11.5,'#9fb4cc');oval(q,x+1,y+2,6.5,7,'#4a5a78')}
  shag(q,[[-52,0],[-44,-34],[-10,-50],[24,-42],[40,-20],[36,8],[8,26],[-30,28]],furB(q,-50,30),10,r);
  ink(q,'M22 -26C46 -30 70 -22 80 -10Q86 0 78 8C62 16 36 16 20 10Z',grad(q,-28,14,'#eef6fc','#a9bcd2','#6f86a4'),BRL,2.8);ink(q,'M66 -20Q84 -22 88 -8Q82 0 72 -4Q64 -10 66 -20Z','#1b2436',BRL,2);oval(q,75,-15,4,2.2,'#7f93b4');ink(q,'M78 8Q60 4 46 8',null,BRL,2.4);
  ink(q,'M10 -24Q22 -34 38 -28L34 -18Q22 -22 12 -14Z','#5a7090',BRL,2);ink(q,'M-6 -34L14 -8 6 2M4 -38L20 -14',null,'#7f3f4a88',2.6);ink(q,'M-34 -26Q-14 -50 18 -46Q8 -34 -4 -36Q-20 -34 -34 -26Z','#ffffff','#9fb9d6',1.4)}
const jawB=art2(100,64,14,22,q=>{ink(q,'M-6 -8Q30 4 60 -2Q66 4 58 12Q32 22 2 14Z',furB(q,-10,20),BRL,2.6);ink(q,'M4 -5Q30 6 56 0L52 -5Q28 -4 4 -5Z','#6a2434');for(const x of[50,38,28])ink(q,`M${x-3} -1L${x} -13 ${x+4} -1Z`,'#fffdf4',BRL,1.4);icicles(q,2,52,13,rngOf(2),26)});
const bearBody=art2(290,220,150,204,paintBear),spikesB=art2(230,210,125,266,paintSpikesB,{gray:.06,dark:'#8fa4cc',lit:'#ffffff'}),headB=art2(170,120,66,74,paintBearHead),fangB=art2(70,40,-10,20,q=>{for(const[x,l]of[[70,14],[58,9],[48,8],[38,8]])ink(q,`M${x-4} 6L${x} ${6+l} ${x+4} 5Z`,'#fffdf4',BRL,1.4)});
function drawBear(q,n,a,wind,go,p,h,tint,hot){
  const t=calm?0:n,s=slumpOf(q,n),G=gest(q,a,wind,go,p),air=!q.g,run=air?0:Math.min(1,Math.abs(q.vx)/60),v=q.x*.034;
  let up=0,y=Math.sin(t*1.4)*2-run*Math.abs(Math.sin(v))*7,head=Math.sin(t*1.1)*.04,jaw=.06,sw=0,roar=0,glow=.5+.1*Math.sin(t*2);
  if(G.k==='any'||G.k==='slam'){up=G.go?Math.max(0,1-G.u*7):1-(1-G.w)**2;jaw=.3*G.w+.2*G.s;y+=G.go?9*G.s*+(G.u>.12):0}
  if(G.k==='swipe'){sw=G.go?-1.5*Math.max(0,1-Math.abs(G.u-.08)*5):1.1*G.w;up=.22*G.w+.12*G.s;jaw=.3*(G.w+G.s)}
  if(G.k==='roar'){roar=G.w*.6+G.s;head-=.4*roar;jaw=.12+.44*(G.go?G.s:G.w*.4);up=.12*roar;glow+=.5*roar}
  if(G.k==='breath'){const on=G.go&&(typeof breathNow==='function'?!!breathNow(q,a,p):p<2.7);roar=on?1:G.w*.4;up=.2*G.w+.1*+on;head-=.3*G.w-.16*+on;jaw=on?.6:.1+.2*G.w;glow+=.6*(on?1:G.w)}
  let slide=0;if(G.k==='slide'){slide=G.go?clamp(G.u*6,0,1)*clamp((3.6-p)*3,0,1):0;up=.5*G.w;y+=52*slide;head-=.12*slide;jaw=.1+.3*slide}
  if(G.k==='charge'){head+=.34*(G.go?1:G.w);y+=G.go?0:10*G.w;jaw=.1}
  if(G.k==='roll'){head+=.5*(G.go?1:G.w)}
  if(s){up=0;y=50*s;head=.44*s;jaw=.2*s;glow=.15}
  const leg=(x,o,far,front)=>{const k=run*Math.sin(v+o),lift=Math.max(0,run*Math.cos(v+o))*12+(air?14:0);g.save();g.translate(x+(s?Math.sign(x)*18*s:0),-104-lift+26*Math.max(s,slide)+(front?0:4));g.rotate(-k*.42*(1-slide)+(front?-1:1)*.9*slide+(front?-up*.5+(far?-.1:0)*up+(!far?sw*-.8:0):0));g.scale(far?.92:1,(far?.95:1)*(s||slide?1-.42*Math.max(s,slide):1));if(far)put2(shadeOf(armB));else part(armB,RIM.bear,h);g.restore()};
  g.save();g.translate(0,y);leg(-92,1.6,1,0);leg(-70,0,0,0);
  turn(-78,-40,-up*.62,()=>{leg(52,.5,1,1);
    rimmed(spikesB,RIM.bear);shine(g,'#cfeeff',-12,-196,90+50*(glow-.4),clamp(glow,0,1));part(bearBody,RIM.bear,h);shine(g,'#ffcf7a',-14,-184,46,.8*(1-s*.6));g.globalAlpha=.9;g.drawImage(lanternArt,-31,-212,34,49);g.globalAlpha=.45;ink(g,'M-34 -222L-14 -236 8 -220 10 -166 -12 -156 -36 -168Z','#cfeeff');g.globalAlpha=1;ink(g,'M-34 -222L-14 -236 8 -220M-28 -210L-28 -176',null,'#ffffffcc',2);
    turn(88,-112,head+up*.34,()=>{g.translate(112,-118);g.scale(1.18,1.18);g.save();g.translate(22,8);g.rotate(jaw);put2(jawB);g.restore();put2(fangB);part(headB,RIM.bear,h);shine(g,hot?'#ffb080':'#a9e6ff',26,-16,hot?26:18,.9);oval(g,26,-16,4.4,q.stun>n?.9:hot?2.6:3.6,'#f4ffff',-.2)});
    leg(76,2.4,0,1)});
  if(roar&&!calm){for(let i=0;i<5;i++){const u=(n*1.4+i/5)%1;g.globalAlpha=roar*(1-u)*.5;puff('#eaf6ff',180+u*110,-150+Math.sin(i*2.1)*26*u,14+34*u,1)}g.globalAlpha=1}
  g.restore();dizzy(120,-196+y,44,n,s)}

/* ----- 별 먹는 나방: 밤하늘을 두른 큰 나방. 삼킨 별이 배 속에서 빛나요 ----- */
const MTL='#070918',nightM=(q,a,b)=>grad(q,a,b,'#6f7fb4','#36447e','#1a2350','#0c1130');
const FOREM='M6 -20C40 -84 110 -150 214 -172C236 -174 238 -160 226 -150L230 -128 212 -120 214 -96 192 -92 190 -68 164 -64 158 -44 128 -42C86 -24 36 -4 4 -2Z',HINDM='M4 -10C54 -26 112 -20 142 8L130 18 138 38 118 42 118 62 94 60 86 80 62 70C30 56 10 26 2 8Z';
const STARM=[[60,-52],[92,-84],[122,-78],[150,-116],[186,-126],[206,-152]],STARM2=[[40,2],[72,14],[96,4],[104,36],[78,48]];
const foreM=art2(250,190,8,180,q=>{ink(q,FOREM,nightM(q,-172,0),MTL,3.2);q.save();q.clip(new Path2D(FOREM));for(const[d,c,w]of[['M30 -10Q90 -60 214 -104','#c9a25a',9],['M44 -4Q100 -40 190 -66','#7f6a4a',6],['M24 -34Q80 -110 210 -160','#0c1130aa',12]])ink(q,d,null,c,w);const r=rngOf(15);for(let i=0;i<70;i++)oval(q,20+r()*200,-170*r(),.8+r()*1.3,.8+r(),'#dfe6ffaa');q.restore();
    for(const[x,y]of[[214,-172],[226,-146],[210,-116],[188,-86],[156,-54]])ink(q,`M10 -16Q${x*.45} ${y*.7} ${x} ${y}`,null,'#aebbe855',1.8);
    oval(q,132,-84,27,24,MTL);oval(q,132,-84,23,20,'#d9a94a');oval(q,132,-84,17,15,'#131a42');oval(q,137,-87,8,8,'#fff0b8');ink(q,'M116 -98Q132 -110 150 -100',null,'#ffe9a8',2);ink(q,'M10 -24C44 -86 112 -148 212 -168',null,'#cfd8f8aa',2.6)}),
  hindM=art2(170,130,8,36,q=>{ink(q,HINDM,nightM(q,-26,80),MTL,2.8);q.save();q.clip(new Path2D(HINDM));ink(q,'M10 20Q70 10 140 50',null,'#c9a25a',8);ink(q,'M6 4Q60 -10 140 14',null,'#0c1130aa',8);const r=rngOf(25);for(let i=0;i<34;i++)oval(q,10+r()*130,-20+r()*96,.8+r()*1.2,.8+r(),'#dfe6ffaa');q.restore();for(const[x,y]of[[134,14],[122,42],[92,62]])ink(q,`M6 0Q${x*.5} ${y*.3} ${x} ${y}`,null,'#aebbe855',1.6)}),
  /* 날개의 별자리: 숨 쉬듯 밝아져요 */
  starsM=fxArt(250,190,8,180,q=>{ink(q,'M'+STARM.map(a=>a.join(' ')).join('L'),null,'#ffe6a8aa',1.8);for(const[x,y]of STARM){shine(q,'#ffe08a',x,y,17,.95);oval(q,x,y,3,3,'#fffdf0')}}),
  starsM2=fxArt(170,130,8,36,q=>{ink(q,'M'+STARM2.map(a=>a.join(' ')).join('L'),null,'#ffe6a899',1.6);for(const[x,y]of STARM2){shine(q,'#ffe08a',x,y,14,.9);oval(q,x,y,2.5,2.5,'#fffdf0')}});
const bellyM=art2(110,170,55,14,q=>{ink(q,'M-30 0C-42 40 -34 92 0 142C34 92 42 40 30 0Q0 -14 -30 0Z',grad(q,0,142,'#4a568c','#ffd98a88','#ffe6a8aa','#3a3f6a'),MTL,3);const r=rngOf(31);for(let i=0;i<18;i++){const y=16+r()*96,x=(r()-.5)*46*(1-Math.abs(y-50)/110);shine(q,'#ffe08a',x,y,8+r()*12,.9);oval(q,x,y,1.8+r()*2,1.8+r()*2,'#fffdf0')}for(let i=0;i<6;i++){const y=10+i*21,w=34-Math.abs(i-1.5)*4;ink(q,`M${-w} ${y}Q0 ${y+15} ${w} ${y}`,null,MTL,5.5);ink(q,`M${-w} ${y-1}Q0 ${y+13} ${w} ${y-1}`,null,'#8f9cd0',2)}},{gray:.08});
function paintMoth(q){ // 가슴 털과 머리
  for(const s of[-1,1]){q.save();q.scale(s,1);const A=[[8,-78],[26,-112],[58,-128],[92,-124]];stem(q,A,3.4,1.6,MTL);for(let i=0;i<13;i++){const u=i/12,x=lerp(12,90,u),y=-84-Math.sin(u*1.9)*46+u*4,l=(22-u*9);ink(q,`M${x} ${y}q${4+u*5} ${-l*.6} ${12+u*5} ${-l}M${x} ${y}q${8+u*3} ${l*.4} ${13+u*3} ${l*.9}`,null,'#c9a25a',2.4)}stem(q,A,1.8,.9,'#ffe9a8');q.restore()}
  const r=rngOf(19);shag(q,[[-38,-10],[-40,-44],[-20,-66],[20,-66],[40,-44],[38,-10],[18,12],[-18,12]],grad(q,-70,16,'#b9a888','#6f6680','#2c2f5a'),11,r,.9);for(let i=0;i<34;i++){const a=r()*TAU,d=r()*30;ink(q,`M${Math.cos(a)*d} ${-28+Math.sin(a)*d}q${r()*4-2} 8 ${r()*8-4} 13`,null,r()<.5?'#f0dcae77':'#1a205066',2)}
  ink(q,'M-24 -66C-30 -92 -14 -102 0 -102C14 -102 30 -92 24 -66Q0 -52 -24 -66Z',grad(q,-102,-58,'#8f86a0','#3a3c6a'),MTL,2.8);for(const s of[-1,1]){ink(q,`M${s*6} -72C${s*8} -90 ${s*22} -98 ${s*32} -88C${s*38} -76 ${s*28} -62 ${s*14} -62Z`,'#1a0f2a',MTL,2.4);for(let i=0;i<7;i++)oval(q,s*(14+(i%3)*6),-84+(i/3|0)*7,1.6,1.6,'#c98a4a88')}ink(q,'M-10 -98L-5 -110 0 -100 5 -110 10 -98',null,'#ffe08a',3)}
const mothBody=art2(220,170,110,150,paintMoth);
function drawMoth(q,n,a,wind,go,p,h,tint,hot){
  const t=calm?0:n,s=slumpOf(q,n),G=gest(q,a,wind,go,p,1.6),rush=G.k==='swoop'&&G.go,b=calm?.3:Math.sin(n*(rush?15:4.4));
  let open=.9+.12*b,rot=-.02+.13*b,lag=.88+.14*Math.sin(t*4.4-.9),lean=clamp(q.vx*q.f/1600,-.42,.42),y=-86+s*clamp(ground(q.x)-q.y-20,-30,64)+b*4,eat=0,shut=0,wide=0,glow=.55+.25*Math.sin(t*1.8),bel=Math.sin(t*1.6)*.05;
  if(G.k==='any'||G.k==='dust'){rot+=G.go?.5*G.s:-.46*G.w;open=G.go?1.06:.92-.2*G.w;glow+=.4*(G.w+G.s)}
  if(rush){open=.6;rot=.32+.05*b;lean=.46}else if(G.k==='swoop'){rot-=.44*G.w;open-=.24*G.w;y-=14*G.w}
  if(G.k==='gale'){const f=G.go&&p<4.1?Math.sin(n*(calm?0:17)):0;rot=G.go?.34*f:-.4*G.w;open=1.06;lag=1;glow+=.3*(G.w+G.s);y-=10*G.w}
  /* 눈을 뜨고 감아요: 감으면 날개를 접고, 뜨면 날개의 눈까지 활짝 */
  if(G.k==='stare'){const E=typeof STARE==='object'?STARE.open.find(z=>p>z[0]-.3&&p<z[1]+.2):0,o=E?Math.min(clamp((p-E[0]+.3)/.3,0,1),clamp((E[1]+.2-p)/.2,0,1)):0;shut=1-o;open=lerp(.42,1.1,o);rot=lerp(.3,-.06,o);lag=lerp(.6,1,o);wide=o;glow+=.6*o}
  if(G.k==='plunge'){const f=clamp(q.vy/900,0,1),on=q.vy===0&&G.go?1:0;open=lerp(on?1.1:.95,.5,f);rot=lerp(on?.42:-.3+.1*b,.1,f);lean=0;glow+=.5;y+=on?-24:0}
  if(G.k==='dusk'){const o=clamp(p/.9,0,1);open=1.1;rot=lerp(0,-.24,o)+(G.go?.5*G.s:0);glow+=.8*o;y-=10*o;wide=.6*o}
  if(G.k==='stars'){open=1.08;rot=-.3*(G.w+G.s);glow+=.7*(G.w+G.s);y-=16*G.w}
  if(G.k==='eat'){eat=G.w||(G.go?Math.max(0,1.3-G.u):0);open=.92+.1*Math.sin(n*22)*eat;rot=.24*eat;glow+=eat;bel-=.2*eat}
  if(s){rot=.6*s;open=.9-.12*s;lag=.92;lean=.12*s;glow=.15}
  g.save();g.translate(0,y);if(glow>.9)shine(g,'#ffe08a',0,-10,170,.5*(glow-.7));
  turn(0,-20,lean,()=>{
    turn(0,0,bel-lean*.5,()=>{part(bellyM,RIM.moth,h);shine(g,'#ffd98a',0,52,62+26*Math.max(0,glow-.5),clamp(.5+glow*.4,0,1))});
    for(const e of[-1,1]){g.save();g.scale(e,1);turn(6,-10,rot*.55+s*.1,()=>{g.translate(6,-8);part(hindM,RIM.moth,h);g.globalAlpha=clamp(glow,0,1);put2(starsM2);g.globalAlpha=1},lag);turn(6,-30,rot,()=>{g.translate(6,-26);part(foreM,RIM.moth,h);g.globalAlpha=clamp(glow,0,1);put2(starsM);g.globalAlpha=1;shine(g,hot?'#ff9a70':'#ffe08a',134,-85,(hot?56:34)+46*wide,Math.max(wide,hot?.9:.5*(1-s)))},open);g.restore()}
    part(mothBody,RIM.moth,h);g.drawImage(lanternArt,-13,-46,26,38);shine(g,'#ffcf7a',0,-26,44,.8*(1-s*.5));
    for(const e of[-1,1]){shine(g,hot?'#ffb080':'#ffcf7a',e*21,-78,hot?30:22,.85);oval(g,e*21,-79,7+3*wide,q.stun>n?1.2:Math.max(1.2,(hot&&!wide?4.4:6+4*wide)*(1-shut)),hot?'#fff0d0':'#ffe9b0',e*-.4)}
    /* 말린 대롱: 삼킬 때 풀려요 */
    const c=eat?`M0 -64Q${6+Math.sin(t*6)*4} -34 ${40*eat} ${-20+30*eat}T${96*eat} ${30*eat}`:'M0 -64Q3 -52 0 -46Q-8 -40 -8 -50Q-6 -56 -1 -52';ink(g,c,null,MTL,6);ink(g,c,null,'#c9a25a',3)});
  if(!calm&&!s)for(let i=0;i<10;i++){const v=(n*.24+i*.1)%1;shine(g,'#ffe6a0',Math.sin(i*2.4+n*.4)*170*(1-v*.3),-90+v*190,7*Math.sin(v*Math.PI),.9)}
  if(eat&&!calm)for(let i=0;i<12;i++){const v=1-(n*1.1+i/12)%1,A=i*2.4;glint(g,Math.cos(A)*230*v,-30+Math.sin(A)*170*v,12*v+3)}
  g.restore();dizzy(0,-118+y,50,n,s)}

/* ----- 정지한 모습: 하얗게 빛날 때와 큰 나무에서 살 때 써요 ----- */
const segS=(q,a,x,y,X,Y,k)=>{q.save();q.translate(x,y);q.rotate(Math.atan2(Y-y,X-x));q.scale(k,X<x?-1:1);still(q,a);q.restore()};
Object.assign(MART,{
  angler:art2(330,300,170,262,q=>{q.translate(0,-12);still(q,tailA,-112,-92);still(q,throatA);still(q,anglerJaw);still(q,anglerBody);still(q,pecA,-34,-50);ink(q,'M22 -168Q54 -236 126 -196',null,ANL,9);ink(q,'M22 -168Q54 -236 126 -196',null,'#5f8088',5);q.drawImage(lanternArt,105,-200,42,61);oval(q,62,-137,8,7,'#f4ffe8');oval(q,64,-137,2.6,5,'#12202a')}),
  knight:art2(300,340,160,328,q=>{still(q,cloakN,-14,0);gauntArm(q,-34,-154,-46,-104,1);q.save();q.translate(42,-112);q.rotate(-.62);still(q,swordN);q.restore();still(q,knightBody);q.drawImage(lanternArt,-13,-150,26,38);still(q,ribN);still(q,helmN);for(const x of[2,24])oval(q,x,-200,5,2.6,'#fffbe0');gauntArm(q,36,-152,42,-112);q.save();q.translate(38,-154);q.rotate(.22);q.scale(.74,.7);still(q,shoulderN);q.restore()}),
  spider:art2(440,330,215,318,q=>{const y=-92,leg=(i,o)=>{const[hx,fx]=LEGS8[i],kx=lerp(hx,fx,.52)+o,ky=y-62;segS(q,femurS,hx,y,kx,ky,Math.hypot(kx-hx,ky-y)/100);segS(q,tibiaS,kx,ky,fx+o,0,Math.hypot(fx+o-kx,ky)/112)};for(let i=0;i<4;i++)leg(i,14);still(q,geodeS,-70,y-34);q.drawImage(lanternArt,-95,y-80,38,55);for(const e of[0,1])still(q,fangS,78+e*13,y+12);still(q,headS,44,y-2);for(let i=0;i<4;i++)leg(i,0)}),
  bear:art2(400,310,170,296,q=>{const leg=x=>still(q,armB,x,-104);leg(-92);leg(52);still(q,spikesB);still(q,bearBody);q.drawImage(lanternArt,-31,-212,34,49);leg(-70);q.save();q.translate(112,-118);q.scale(1.18,1.18);still(q,jawB,22,8);still(q,headB);oval(q,26,-16,4.4,3.6,'#f4ffff');q.restore();leg(76)}),
  moth:art2(500,390,250,274,q=>{q.translate(0,-86);still(q,bellyM);for(const e of[-1,1]){q.save();q.scale(e,1);still(q,hindM,6,-8);still(q,foreM,6,-26);q.restore()}still(q,mothBody);q.drawImage(lanternArt,-13,-46,26,38);for(const e of[-1,1])oval(q,e*21,-79,7,6,'#ffe9b0',e*-.4)})});
Object.assign(SELF,{angler:drawAngler,knight:drawKnight,spider:drawSpider,bear:drawBear,moth:drawMoth});

/* ----- 보스마다 다른 무대. art-arena.js의 ARENA와 같은 약속: 가운데 바닥이 (0,0) ----- */
Object.assign(ARENA,{
  /* 가라앉은 배: 갈비뼈처럼 드러난 뱃머리와 부러진 돛대 */
  angler(q){const L='#12242f',c=(a,b)=>grad(q,a,b,'#7f9a9f','#4c6a76','#243f4c');
    ink(q,'M-26 10L-16 -470 14 -474 26 10Z',c(-474,10),L,3);ink(q,'M-250 -372Q0 -412 236 -350L234 -332Q0 -390 -248 -354Z',c(-400,-330),L,3);ink(q,'M10 -466L70 -540 62 -470Z',c(-540,-466),L,2.4);
    ink(q,'M-236 -356C-230 -290 -210 -240 -226 -190C-180 -210 -150 -170 -110 -196C-90 -170 -50 -200 -22 -178L-20 -384Z',grad(q,-390,-170,'#a9bcb8cc','#5f7f86aa'),L,2.6);ink(q,'M30 -380C40 -330 30 -290 60 -240C90 -256 120 -230 150 -262L226 -346Q130 -376 30 -384Z',grad(q,-390,-230,'#a9bcb8cc','#5f7f86aa'),L,2.6);for(const x of[-190,-140,-90,-50])ink(q,`M${x} -368q8 80 0 160`,null,'#3c5c6677',2.4);
    for(const s of[-1,1])for(let i=0;i<5;i++){const x=s*(120+i*66),h=250-i*28;ink(q,`M${x-12} 10C${x+s*50} ${-h*.3} ${x+s*56} ${-h*.75} ${x-s*6} ${-h}L${x-s*20} ${-h+4}C${x+s*24} ${-h*.7} ${x+s*18} ${-h*.3} ${x-s*22} 10Z`,c(-h,10),L,2.6)}
    for(const s of[-1,1]){ink(q,`M${s*96} -70Q${s*260} -92 ${s*440} -56V-34Q${s*260} -70 ${s*96} -46Z`,c(-92,-34),L,2.6);ink(q,`M${s*96} -140Q${s*240} -168 ${s*400} -128V-108Q${s*240} -146 ${s*96} -118Z`,c(-168,-108),L,2.6);ink(q,`M${s*110} -56Q${s*260} -80 ${s*430} -46M${s*110} -128Q${s*240} -156 ${s*392} -118`,null,'#c9dcd866',2)}
    for(const[x,y]of[[-222,-352],[-120,-366],[118,-364],[210,-344]]){ink(q,`M${x} ${y}V${y+44}`,null,L,2.4);shine(q,'#ffce85',x,y+64,58,.7);q.drawImage(lanternArt,x-15,y+40,30,43)}
    for(const[x,h]of[[-420,170],[-390,120],[402,190],[438,130]])reeds(q,x,10,h,8,rngOf(h),'#33525e','#7fa3a6')},
  /* 무너진 알현실: 장미창과 가시가 감은 빈 왕좌 */
  knight(q){const L='#141a13',st=(a,b)=>grad(q,a,b,'#a9a988','#767a5e','#3f4836');
    ink(q,'M-330 10V-360Q-320 -520 0 -580Q320 -520 330 -360V10H250V-340Q236 -460 0 -510Q-236 -460 -250 -340V10Z',st(-580,10),L,3.4);for(const s of[-1,1]){ink(q,`M${s*352} 10V-22H${s*230}V10ZM${s*346} -352H${s*236}V-374H${s*346}Z`,st(-374,10),L,2.6);ink(q,`M${s*304} -30V-340M${s*276} -30V-336`,null,'#2f382977',3)}
    /* 장미창 */
    shine(q,'#ffe08a',0,-350,250,.75);oval(q,0,-350,128,128,L);oval(q,0,-350,120,120,'#8d8f6e');oval(q,0,-350,106,106,'#1c2418');for(let i=0;i<8;i++){q.save();q.translate(0,-350);q.rotate(i*TAU/8);ink(q,'M-9 -36L-31 -84Q0 -116 31 -84L9 -36Q0 -30 -9 -36Z',grad(q,-104,-34,'#fff2b8',i%2?'#d0a24a':'#a9b87a'),L,3);q.restore()}oval(q,0,-350,26,26,'#fff6cc');oval(q,0,-350,15,15,'#d0a24a');
    /* 왕좌 */
    ink(q,'M-74 10V-60H-60V-176L-42 -210 -30 -186 0 -232 30 -186 42 -210 60 -176V-60H74V10Z',st(-232,10),L,3);ink(q,'M-42 -58V-160Q0 -196 42 -160V-58Z','#4a4a2a',L,2.6);ink(q,'M-60 -58H60V-38H-60Z',st(-58,-38),L,2.4);for(let i=0;i<3;i++)ink(q,`M${-150-i*34} ${10-(2-i)*13}H${150+i*34}V${-3-(2-i)*13}H${-150-i*34}Z`,st(-30,10),L,2.2);
    const r=rngOf(21);for(const P of[[[-470,10],[-400,-160],[-330,-300],[-240,-420],[-120,-470]],[[470,10],[420,-190],[330,-330],[270,-250],[190,-130],[110,-60]],[[-300,10],[-210,-110],[-90,-70],[-20,-130],[60,-110]]])stem(q,P,17,4,'#1f281c','#7f845488',thorns(q,'#1f281c',r));for(const[x,y,s]of[[-330,-302,1.9],[-122,-470,1.6],[330,-332,1.9],[190,-132,1.5],[-90,-72,1.4],[62,-110,1.2]])rose(q,x,y,s,x);
    for(const s of[-1,1]){ink(q,`M${s*180-4} 0V-120H${s*180+4}V0ZM${s*180-34} -120H${s*180+34}V-128H${s*180-34}Z`,'#7a6a3a',L,2);for(const d of[-28,0,28]){shine(q,'#ffcf6a',s*180+d,-150,34,.8);ink(q,`M${s*180+d-4} -128V-148H${s*180+d+4}V-128Z`,'#fff0c8',L,1.4)}}},
  /* 큰 정동 안쪽: 둥글게 돋은 수정과 빛나는 거미줄 */
  spider(q){const L='#0c1236';shine(q,'#6fdcff',0,-290,330,.75);
    ink(q,'M-450 10C-470 -210 -380 -470 -120 -560C80 -610 330 -520 420 -320C470 -200 460 -80 450 10H330C350 -90 350 -210 296 -310C220 -440 60 -480 -80 -440C-250 -390 -330 -220 -326 -110L-318 10Z',grad(q,-580,10,'#4f68b4','#2c3f88','#182256'),L,3.4);
    const r=rngOf(27);for(let i=0;i<25;i++){const a=Math.PI*(1.0+i/24*1.0),x=6+Math.cos(a)*330,y=-120+Math.sin(a)*330;q.save();q.translate(x,y);q.rotate(a-Math.PI/2+(r()-.5)*.5);prism(q,0,0,64+r()*92,13+r()*10,0,i%5===2?ICEC.pink:i%2?ICEC.mid:ICEC.near);q.restore()}
    q.globalAlpha=.8;const C=[-10,-262];for(let i=0;i<14;i++){const a=i/14*TAU+.1,R=210+(i*37%5)*12;ink(q,`M${C[0]} ${C[1]}L${C[0]+Math.cos(a)*R} ${C[1]+Math.sin(a)*R}`,null,'#c9f4ff',1.6)}for(let k=1;k<8;k++){let d='';for(let i=0;i<=14;i++){const a=i/14*TAU+.1,R=k*27+Math.sin(i*5+k)*3,X=C[0]+Math.cos(a)*R,Y=C[1]+Math.sin(a)*R;if(!i)d=`M${X} ${Y}`;else{const m=a-TAU/28;d+=`Q${C[0]+Math.cos(m)*R*.86} ${C[1]+Math.sin(m)*R*.86} ${X} ${Y}`}}ink(q,d,null,'#c9f4ff',1.500)}q.globalAlpha=1;for(let i=0;i<17;i++){const a=r()*TAU,R=40+r()*160;shine(q,'#dffaff',C[0]+Math.cos(a)*R,C[1]+Math.sin(a)*R,9,.9)}
    /* 줄에 묶인 등불 */
    for(const[x,y]of[[-118,-206],[96,-330],[60,-170]]){shine(q,'#ffce85',x,y,50,.7);q.drawImage(lanternArt,x-15,y-22,30,43);for(let j=-1;j<=1;j++)ink(q,`M${x-16} ${y+j*9-3}q16 ${6} 32 0`,null,'#dffaff',1.8)}
    for(const[x,s]of[[-380,150],[-300,100],[320,120],[400,170]])cluster(q,x,12,s,rngOf(s),ICEC.near,6)},
  /* 얼어붙은 폭포와 얼음 문 */
  bear(q){const L='#5f7fa8',ice=(a,b)=>grad(q,a,b,'#f6fcff','#b9d9f0','#7fa6cf','#4a6c9a');
    ink(q,'M-440 10C-420 -120 -430 -330 -360 -470Q-240 -580 0 -580Q250 -580 366 -460C430 -330 420 -120 440 10H250C256 -120 250 -270 180 -360Q100 -420 0 -420Q-110 -420 -186 -356C-250 -260 -256 -120 -250 10Z',grad(q,-580,10,'#8296b4','#566b8f','#3a4c70'),'#24334f',3.4);
    for(const s of[-1,1]){for(let i=0;i<9;i++){const x=s*(262+i*20),w=13+(i*7%5)*2,y0=-420+Math.abs(i-4)*18,h=10-(i*31%4)*26;ink(q,`M${x-w} ${y0}Q${x-w*1.3} ${(y0+h)/2} ${x-w*.8} ${h}L${x+w*.8} ${h}Q${x+w*1.2} ${(y0+h)/2} ${x+w} ${y0}Z`,ice(y0,10),L,2);ink(q,`M${x-w*.4} ${y0+20}Q${x-w*.6} ${(y0+h)/2} ${x-w*.3} ${h-20}`,null,'#ffffffcc',2.6)}}
    for(let i=0;i<19;i++){const x=-180+i*20,u=x/190,y=-352-Math.sqrt(Math.max(0,1-u*u))*64,l=40+(i*53%7)*16;ink(q,`M${x-9} ${y-6}L${x} ${y+l} ${x+9} ${y-6}Z`,ice(y,y+l),L,1.6);ink(q,`M${x-5} ${y}L${x-1} ${y+l*.7}`,null,'#ffffffcc',1.6)}
    /* 얼음 속의 큰 등불 */
    shine(q,'#ffd98a',0,-200,190,.6);ink(q,'M-86 -92L-104 -210 -66 -318 6 -346 82 -306 106 -200 80 -96 8 -70Z','#cfeaff99','#e6f6ff',3.4);q.globalAlpha=.92;q.drawImage(lanternArt,-58,-300,116,168);q.globalAlpha=.4;ink(q,'M-86 -92L-104 -210 -66 -318 6 -346 82 -306 106 -200 80 -96 8 -70Z','#cfeaff');q.globalAlpha=1;ink(q,'M-104 -210L-30 -230 6 -346M-30 -230L8 -70M-30 -230L106 -200',null,'#ffffff99',2.4);ink(q,'M-90 -200L-60 -300',null,'#ffffff',4);
    drift1(q,-10,12,150,86,'#ffffff','#a9c2dc');for(const[x,w,h]of[[-370,120,60],[-230,90,38],[260,100,44],[390,110,64]])drift1(q,x,14,w,h,'#ffffff','#9fb9d6');ink(q,'M-366 -468Q-230 -570 0 -574Q236 -574 362 -464Q300 -510 230 -520Q180 -556 100 -540Q40 -566 -30 -542Q-120 -560 -190 -520Q-290 -516 -366 -468Z','#ffffff','#a9c2dc',2)},
  /* 부서진 천문대: 열린 둥근 지붕과 큰 천구의, 그 사이에 걸린 별 */
  moth(q){const L='#0d1230',st=(a,b)=>grad(q,a,b,'#7f8ab4','#4c5a90','#262f5e'),au=(a,b)=>grad(q,a,b,'#ffe6a0','#c9a25a','#6f5432');
    for(const s of[-1,1]){ink(q,`M${s*440} 10V-250H${s*340}V10Z`,st(-250,10),L,3);ink(q,`M${s*456} -246H${s*324}V-272H${s*456}Z`,st(-272,-246),L,2.6);ink(q,`M${s*446} -272C${s*440} -430 ${s*330} -540 ${s*170} -580L${s*158} -550C${s*300} -500 ${s*386} -410 ${s*392} -272Z`,st(-580,-272),L,3);for(let i=0;i<4;i++){const u=.2+i*.2,x=s*lerp(420,190,u*u+.1),y=lerp(-300,-560,u);oval(q,x,y,5,5,'#cfd8f8')}ink(q,`M${s*418} -20V-210M${s*366} -20V-210`,null,'#1a224c88',3);ink(q,`M${s*412-16} -96V-140Q${s*412} -168 ${s*412+16} -140V-96Z`,'#ffdf9a',L,2.4);shine(q,'#ffcf7a',s*412,-124,60,.6)}
    shine(q,'#ffe08a',0,-300,330,.85);
    for(const[R,k,a,w]of[[226,.3,.42,13],[200,.36,-.62,11],[176,1,0,10]]){q.save();q.translate(0,-300);q.rotate(a);for(const[W,c]of[[w+5,L],[w,null]]){q.lineWidth=W;q.strokeStyle=c||grad(q,-R*k,R*k+1,'#ffe6a0','#a8803e');q.beginPath();q.ellipse(0,0,R,R*k,0,0,TAU);q.stroke()}for(let i=0;i<16;i++){const A=i/16*TAU;oval(q,Math.cos(A)*R,Math.sin(A)*R*k,3,3,L)}q.restore()}
    for(const[A,R,s,c]of[[.6,200,17,'#8fb0f0'],[2.5,212,13,'#e6a87a'],[4.1,190,20,'#c9d2ea']]){const x=Math.cos(A)*R,y=-300+Math.sin(A)*R*.62;oval(q,x,y,s+3,s+3,L);oval(q,x,y,s,s,c);oval(q,x+s*.25,y+s*.3,s*.7,s*.6,'#0d123044')}
    shine(q,'#ffffff',0,-300,110,1);ink(q,'M-38 -272L-44 -318 -18 -350 20 -346 44 -308 32 -264 -2 -250Z','#5a5478',L,2.6);const k='M0 -302L-18 -350M0 -302L44 -308M0 -302L-2 -250M0 -302L-44 -318';ink(q,k,null,'#ffb84a',9);ink(q,k,null,'#fff8dc',4);shine(q,'#fff0c0',0,-302,56,.9);
    ink(q,'M-20 -118H20L34 10H-34ZM-10 -120L-6 -128H6L10 -120Z',au(-128,10),L,2.8);ink(q,'M-96 10V-14H-60V-34H60V-14H96V10Z',st(-34,10),L,2.6);
    for(const[x,h]of[[-270,70],[-220,46],[230,58],[286,84]]){ink(q,`M${x-20} 10L${x-16} ${-h*.7} ${x+2} ${-h} ${x+18} ${-h*.5} ${x+24} 10Z`,st(-h,10),L,2.2)}for(const x of[-320,-180,180,330])windGrass(q,x,12,60,9,rngOf(x+400),'#5f5668','#e6cf94')}});
