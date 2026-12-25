/* ===== 새 지역 적의 그림 =====
   art-small.js와 같은 짜임이에요. 몸(MART)은 한 번만 그려 두고, 눈과 움직이는 곳만 매번 그려요.
   pose=몸을 기울이거나 늘이기([가로, 세로]를 돌려줘요), body=몸 그림을 바꿔 쓰기(구를 때 등) */
const wildEyes=(q,a,w,go,x,y,gap,r,c)=>eyes(q,x,y,gap,r,q.stun>now()?'#b9c7c9':a?'#ff7046':c,a&&w&&!go);
const wildFace=(q,x,y,rx,ry,a=0)=>oval(q,x,y,rx,ry,'#0b1020',a);
const LINE='#0c1424';

/* ----- 안개 호수 ----- */
/* 등불개구리: 이마에서 뻗은 대에 등불을 달고 물가를 비춰요 */
MART.frog=art2(104,84,50,72,q=>{
  for(const[x,s]of[[-24,-1],[24,1]]){ink(q,`M${x-10*s} -10Q${x+6*s} -14 ${x+12*s} -4L${x+19*s} 0 ${x+11*s} 1 ${x+7*s} 3 ${x} 1 ${x-10*s} 2Z`,grad(q,-14,3,'#5fae8c','#23584f'),LINE,2)}
  ink(q,'M-34 -7C-40 -26 -26 -38 -5 -39C20 -41 39 -28 36 -11Q33 1 18 1H-20Q-32 1 -34 -7Z',grad(q,-41,1,'#9fe2b0','#3f9480','#163f47'),LINE,2.4);
  for(const[x,r]of[[6,10.5],[25,9.5]]){oval(q,x,-38,r+1.2,r+1.2,LINE);oval(q,x,-38,r,r,'#6cc09a');wildFace(q,x+1.5,-38,r*.66,r*.66)}
  ink(q,'M3 -4Q14 -17 35 -15Q36 0 17 0H8Q3 0 3 -4Z','#dcecc4');ink(q,'M-1 -21Q17 -13 36 -21',null,LINE,2.4);
  ink(q,'M-34 -6Q-36 -25 -18 -25Q-3 -24 -4 -8Q-6 1 -20 1Q-33 1 -34 -6Z',grad(q,-25,1,'#6fc09c','#25645c'),LINE,2);
  for(const[x,y,r]of[[-16,-32,4],[-24,-27,2.6],[-7,-33,2.4],[-20,-15,3.4]])oval(q,x,y,r,r*.75,'#d6f5b8aa')});
/* 떠도는 연꽃: 넓은 잎을 타고 미끄러져요 */
const petalAt=(q,r,h,w,c)=>{q.save();q.rotate(r);ink(q,`M0 2Q${-w} ${-h*.5} 0 ${-h}Q${w} ${-h*.5} 0 2Z`,grad(q,-h,0,...c),LINE,1.8);ink(q,`M0 -6Q-2 ${-h*.5} 0 ${-h+8}`,null,'#ffffff55',1.5);q.restore()};
MART.lily=art2(124,92,62,78,q=>{
  ink(q,'M-46 -5Q-40 -14 0 -14Q40 -14 46 -5Q36 5 0 6Q-36 5 -46 -5Z',grad(q,-14,6,'#4fae86','#1b5a55'),LINE,2.2);ink(q,'M0 -4L-32 -7M0 -4L-20 3M0 -4L20 3M0 -4L32 -7',null,'#a6ecc466',1.6);
  q.save();q.translate(0,-10);for(const r of[-1.32,1.32])petalAt(q,r,46,17,['#ffffff','#f0a6d8','#7a4aa8']);for(const r of[-.86,.86,0])petalAt(q,r,54,19,['#ffffff','#e6b0ea','#6a4ab0']);
  for(const r of[-1.08,1.08,-.45,.45])petalAt(q,r,40,17,['#fff6ff','#ffc0e0','#a05ab8']);q.restore();
  ink(q,'M-17 -19Q-18 -35 0 -36Q18 -35 17 -19Q12 -9 0 -9Q-12 -9 -17 -19Z',grad(q,-36,-9,'#e8d98a','#7a8a4a'),LINE,2);wildFace(q,0,-21,13,9.5)});
/* 물그림자: 등지느러미를 세운 긴 뱀장어 */
MART.eel=art2(150,84,78,66,q=>{
  ink(q,'M-20 -8L-28 -29 -11 -20 -8 -40 5 -27 13 -50 22 -36Q14 -20 2 -8Z',grad(q,-50,-8,'#a8fff2cc','#3aa0c0cc','#1f3f7acc'),LINE,1.6);
  ink(q,'M-70 -19Q-64 -4 -52 -7Q-40 -24 -25 -10Q-12 0 0 -14Q8 -39 28 -41Q50 -42 60 -28Q54 -20 36 -20Q29 -2 9 3Q-14 8 -29 1Q-42 -8 -50 2Q-66 6 -70 -19Z',grad(q,-42,6,'#7fb4ea','#3f66b4','#1c3168'),LINE,2.4);
  ink(q,'M-70 -19L-77 -31 -63 -23 -58 -34 -56 -14Z','#58c8d8cc',LINE,1.5);ink(q,'M38 -23Q50 -20 59 -27',null,'#0a1024',2.2);ink(q,'M43 -23L46 -17 49 -23M52 -24L54 -19 56 -25','#f2fbff');
  ink(q,'M20 -36L8 -31 22 -28Z','#7ae8e0',LINE,1.4);ink(q,'M-22 -3Q-8 6 8 -4Q20 -12 24 -24',null,'#9ff0ea66',3);wildFace(q,42,-32,8,5.5,-.1)});

/* ----- 가시덤불 성 ----- */
/* 밤송이쥐: 밤송이를 뒤집어쓴 쥐. 구를 때는 밤송이만 보여요 */
const burr=(q,x,y,r,n)=>{q.save();q.translate(x,y);for(const[k,c]of[[1.42,['#e9d68a','#7d8a3a']],[1.24,['#c9b25a','#5a6a2e']]])for(let i=0;i<n;i++){q.save();q.rotate((i+(k>1.3?0:.5))*TAU/n);ink(q,`M${-r*.13} ${-r*.8}L0 ${-r*k} ${r*.13} ${-r*.8}Z`,grad(q,-r*k,-r*.8,...c),LINE,1.2);q.restore()}
  oval(q,0,0,r+1,r+1,LINE);oval(q,0,0,r,r,'#7a7a38');oval(q,-r*.2,-r*.25,r*.66,r*.6,'#a39a4c');for(let i=0;i<14;i++){const a=i*2.4,d=r*Math.sqrt(i/15);ink(q,`M${Math.cos(a)*d-2} ${Math.sin(a)*d+2}l2 -8 3 8Z`,'#d9c876')}q.restore()};
const burrBall=art2(92,92,46,46,q=>burr(q,0,0,26,22));
MART.hedge=art2(126,86,66,72,q=>{
  ink(q,'M-28 -7C-46 -2 -58 -8 -55 -20C-53 -28 -44 -26 -45 -20',null,LINE,6);ink(q,'M-28 -7C-46 -2 -58 -8 -55 -20C-53 -28 -44 -26 -45 -20',null,'#d99a92',3.2);
  burr(q,-10,-27,22,20);
  for(const[x,y,r]of[[16,-38,8.5],[29,-38,7.5]]){oval(q,x,y,r+1.2,r+1.2,LINE);oval(q,x,y,r,r,'#a87a5e');oval(q,x+1,y+1,r*.6,r*.6,'#f0a8a0')}
  ink(q,'M6 -14Q6 -34 25 -34Q38 -32 51 -16Q46 -5 28 -3Q8 -3 6 -14Z',grad(q,-34,-3,'#d9ab82','#8a5c48'),LINE,2.2);wildFace(q,27,-20,11,7.5,.12);oval(q,50,-16,4,3.6,'#ff9aa8');ink(q,'M39 -10l2 6 4 -6Z','#fff6e0',LINE,1);ink(q,'M44 -13L58 -19M44 -11L59 -10',null,'#e8d8c8aa',1.2)});
/* 붙잡는 덩굴: 갈고리처럼 휜 줄기 끝에 장미가 피어 있어요 */
const thornsOn=(q,L,c='#e8c8a0')=>{for(const[x,y,r,s]of L){q.save();q.translate(x,y);q.rotate(r);ink(q,`M-4 0Q-1 ${-7*s} 5 ${-13*s}Q6 ${-5*s} 5 1Z`,c,LINE,1.3);q.restore()}};
const vineStalk=(q,d,w)=>{ink(q,d,null,LINE,w+4);ink(q,d,null,'#27563c',w);q.save();q.translate(-w*.16,-w*.1);ink(q,d,null,'#5fa25a',w*.42);q.restore()};
MART.vine=art2(124,132,56,120,q=>{
  for(const s of[-1,1]){ink(q,`M0 2Q${s*16} -28 ${s*40} -24Q${s*32} -4 0 4Z`,grad(q,-28,4,'#5a9a56','#1f4a38'),LINE,2);ink(q,`M${s*4} 0Q${s*20} -14 ${s*34} -20`,null,'#a8d88a66',1.6)}
  vineStalk(q,'M6 0C-36 -20 26 -42 -10 -66C-32 -84 -18 -112 10 -108C24 -106 31 -96 29 -86',13);
  thornsOn(q,[[-14,-16,-1.6,1],[12,-34,1.4,1],[-12,-52,-1.1,1],[-25,-84,-1.4,1.1],[-10,-104,-.3,1.1],[14,-110,.5,1]]);
  q.save();q.translate(27,-74);for(let i=0;i<7;i++){q.save();q.rotate(i*TAU/7);ink(q,'M-9 -3Q-13 -21 0 -24Q13 -21 9 -3Z',grad(q,-24,0,'#ff8a9a','#b0304e','#5a1830'),LINE,1.8);q.restore()}wildFace(q,0,0,13,12);q.restore()});
const vineLean=(q,n,a,w,go,t)=>Math.sin(t*1.2+q.id)*.04+q.f*(a?.k==='snare'?(go?.2*Math.max(0,1-since(a,n)*4):-.16*w):0);
const claspArt=art2(60,80,30,70,q=>{vineStalk(q,'M-4 8C-20 -18 -14 -48 6 -54C18 -56 20 -44 12 -40',7);thornsOn(q,[[-14,-16,-1.3,.9],[-12,-36,-1,.9],[2,-54,.2,.9]])});
/* 가시 창병: 장미 깃을 단 투구와 긴 창 */
const lanceArt=art2(196,40,40,20,q=>{ink(q,'M-34 -3H70V3H-34Z',grad(q,-3,3,'#a8805c','#5a3a34'),LINE,2);ink(q,'M70 -9L150 0 70 9Q76 0 70 -9Z',grad(q,-9,9,'#fff2e0','#c0a0a8','#6a4a60'),LINE,2.2);ink(q,'M54 -14Q70 -14 72 0Q70 14 54 14Q62 0 54 -14Z',grad(q,-14,14,'#e07a7a','#7a2a40'),LINE,2);thornsOn(q,[[20,-3,.3,.7],[40,-3,.3,.7],[0,-3,.3,.7]])});
const briarShield=art2(60,70,30,35,q=>{ink(q,'M0 -31Q14 -24 25 -24Q27 10 0 32Q-27 10 -25 -24Q-14 -24 0 -31Z',grad(q,-31,32,'#8a9a6a','#3f5a48','#1c2f33'),LINE,2.6);ink(q,'M0 -24Q10 -18 19 -18Q20 6 0 23Q-20 6 -19 -18Q-10 -18 0 -24Z',null,'#d8c890aa',1.8);for(let i=0;i<6;i++){q.save();q.translate(0,-3);q.rotate(i*TAU/6);ink(q,'M-5 -2Q-7 -11 0 -12Q7 -11 5 -2Z','#d04a62',LINE,1.2);q.restore()}oval(q,0,-3,3.6,3.6,'#ffd9a0')});
MART.page=art2(120,140,54,128,q=>{
  for(const x of[-11,11])ink(q,`M${x-6} -30H${x+6}L${x+7} -6L${x+14} 2H${x-8}Z`,grad(q,-30,2,'#6a7a70','#26343a'),LINE,2);
  ink(q,'M-22 -66Q0 -74 22 -66L25 -26 14 -18 7 -28 0 -16 -8 -28 -16 -18 -26 -26Z',grad(q,-72,-16,'#8fa08a','#4a6458','#22343a'),LINE,2.4);ink(q,'M-18 -44Q0 -36 20 -44M0 -68V-42',null,'#d8c890aa',2);
  for(const s of[-1,1])ink(q,`M${s*14} -70Q${s*30} -74 ${s*34} -56Q${s*22} -52 ${s*16} -58Z`,grad(q,-74,-52,'#a8b89a','#45604e'),LINE,2);thornsOn(q,[[-30,-68,-.8,1],[28,-70,.6,1]]);
  ink(q,'M-4 -106C-26 -128 -44 -112 -40 -84C-32 -98 -20 -94 -8 -90Z',grad(q,-124,-84,'#ff8a8a','#a82a48','#5a1830'),LINE,2);
  ink(q,'M-17 -72Q-20 -106 2 -110Q22 -106 24 -88L30 -82 22 -70Q2 -64 -17 -72Z',grad(q,-110,-68,'#b8c4a8','#5f7a68','#2a4044'),LINE,2.4);ink(q,'M2 -110L6 -122 12 -106Z','#ffe0a0',LINE,1.6);ink(q,'M-2 -91Q14 -96 25 -87L22 -78Q10 -78 -2 -80Z','#0b1020');ink(q,'M4 -76L6 -70M12 -77L14 -71',null,'#0b1020',2)});

/* ----- 수정 동굴 ----- */
/* 수정박쥐: 깎아 낸 듯 모난 날개 */
const shardWing=art2(74,70,8,42,q=>{ink(q,'M0 0L14 -26 34 -36 62 -30 52 -12 56 8 38 0 32 18 18 4 6 12Z',grad(q,-36,18,'#e8fbff','#7ab8ff','#4a4ac0'),LINE,2);ink(q,'M14 -26L18 4 34 -36 38 0 62 -30Z','#ffffff3d');ink(q,'M0 0L34 -36M0 0L52 -12M0 0L38 0',null,'#eefaffaa',1.4)});
MART.shard=art2(60,72,30,44,q=>{ink(q,'M-13 -18L-17 -36 -5 -25H6L18 -36 14 -18Z',grad(q,-36,-18,'#d8f4ff','#6a8ae0'),LINE,2);ink(q,'M-14 -18L0 -27 15 -18 17 -2 0 22 -16 -2Z',grad(q,-27,22,'#c8f0ff','#6a88e8','#3a2f98'),LINE,2.2);ink(q,'M-14 -18L0 -8 15 -18M0 -8V22',null,'#ffffff77',1.4);ink(q,'M-14 -18L0 -8 0 22 -16 -2Z','#ffffff26');wildFace(q,1,-10,11.5,7)});
/* 등불 캐는 두더지: 안전모의 등과 커다란 앞발 */
MART.mole=art2(120,96,58,84,q=>{
  ink(q,'M-34 -4Q-42 -52 -8 -60Q28 -62 34 -30Q36 -10 28 0Q-2 6 -30 1Q-34 0 -34 -4Z',grad(q,-60,2,'#8a7a98','#4a405e','#241f36'),LINE,2.4);ink(q,'M-14 -4Q-16 -30 6 -30Q26 -28 24 -4Q6 2 -14 -4Z','#b8a4b044');
  ink(q,'M12 -44Q34 -46 45 -31Q38 -20 18 -23Z',grad(q,-46,-20,'#c8a8b4','#7a6078'),LINE,2);for(let i=0;i<5;i++){q.save();q.translate(45,-31);q.rotate(-.9+i*.45);oval(q,5,0,4.6,2.6,'#ff9ab0');q.restore()}
  wildFace(q,12,-37,12.5,7,.05);
  ink(q,'M-20 -48Q-18 -72 6 -72Q28 -70 30 -50L36 -46Q8 -54 -24 -44Z',grad(q,-72,-44,'#ffe08a','#d88a3a','#7a4426'),LINE,2.4);ink(q,'M3 -71Q8 -60 6 -51',null,'#7a4426aa',2.4);oval(q,18,-60,8.5,8.5,LINE);oval(q,18,-60,7,7,'#fff6d0')});
const clawArt=art2(44,40,16,18,q=>{for(let i=0;i<4;i++){q.save();q.translate(6,-6+i*4.6);q.rotate(-.32+i*.24);ink(q,'M0 -3.4Q14 -4.4 23 1Q12 4 0 3.4Z',grad(q,-4,4,'#fff6e6','#bfae9a'),LINE,1.4);q.restore()}ink(q,'M-11 0Q-12 -13 2 -13Q13 -11 12 2Q10 13 -1 12Q-11 11 -11 0Z',grad(q,-13,12,'#c8a0ac','#7a5a70'),LINE,2)});
/* 프리즘: 떠 있는 긴 수정 하나, 가운데에 눈 */
MART.prism=art2(76,112,38,82,q=>{ink(q,'M0 -72L21 -46 22 -6 0 22 -22 -6 -21 -46Z',grad(q,-72,22,'#ffffff','#e0a8ff','#6a4ad0'),LINE,2.4);ink(q,'M0 -72L-21 -46 -22 -6 0 22 -8 -8 -8 -44Z','#8af0ff66');ink(q,'M0 -72L21 -46 22 -6 0 22 9 -8 9 -44Z','#ff8ad044');ink(q,'M-21 -46L-8 -44 9 -44 21 -46M-22 -6L-8 -8 9 -8 22 -6M-8 -44V-8M9 -44V-8',null,'#ffffff99',1.5);ink(q,'M-15 -26Q0 -41 15 -26Q0 -11 -15 -26Z','#0b1020',LINE,1.6)});
const chipArt=art2(20,30,10,15,q=>ink(q,'M0 -12L6 -2 0 12 -6 -2Z',grad(q,-12,12,'#ffffff','#b89aff','#5a4ac0'),LINE,1.5));

/* ----- 서리 숲 ----- */
/* 눈토끼: 귀가 몸보다 길어요 */
const hareEar=art2(26,54,13,48,q=>{ink(q,'M-6 2C-12 -16 -8 -40 1 -45C10 -38 11 -14 6 2Z',grad(q,-45,2,'#ffffff','#b8d4ee','#7a98c4'),LINE,2);ink(q,'M-2 -2C-5 -16 -3 -30 1 -36C5 -28 6 -12 3 -2Z','#f0a8c0');ink(q,'M-5 -34Q1 -48 6 -34Q1 -39 -5 -34Z','#4a6aa8')});
MART.hare=art2(92,72,46,60,q=>{
  oval(q,-28,-14,9.2,9.2,LINE);oval(q,-28,-14,8,8,'#ffffff');
  ink(q,'M-28 -8C-32 -30 -12 -36 2 -34Q8 -48 24 -44Q38 -38 34 -24Q30 -14 24 -10Q24 1 8 1H-16Q-27 1 -28 -8Z',grad(q,-46,1,'#ffffff','#c4dcf2','#7088b8'),LINE,2.3);
  ink(q,'M-28 -6Q-26 -23 -10 -21Q4 -17 1 -4Q-3 2 -15 2Q-28 2 -28 -6Z',grad(q,-22,2,'#eef8ff','#90acd6'),LINE,1.8);ink(q,'M-22 0H4L10 5H-20Z','#dcecff',LINE,1.6);
  wildFace(q,22,-29,10.5,7);oval(q,34,-25,2.6,2.2,'#ff9ab4');ink(q,'M4 -16Q14 -8 27 -15L25 -8Q14 -2 3 -9Z',grad(q,-16,-2,'#ff8a7a','#a83a50'),LINE,1.6)});
/* 서리늑대: 등에 얼음 가시가 자란 흰 늑대 */
const snowLeg=(q,x,k,far)=>{const kx=x+k*9+(x>0?2:-5),fx=x+k*17+(x>0?1:2),ky=-13-Math.max(0,k)*3,fy=-Math.max(0,k)*6;ink(q,`M${x-10} -34Q${x-9} -20 ${kx-4} ${ky}L${fx-5} ${fy}H${fx+9}L${fx+5} ${fy-5}L${kx+4} ${ky}Q${x+10} -20 ${x+10} -34Z`,far?'#26345a':grad(q,-34,2,'#7f92b8','#4a5a86'),'#101a34',2)};
MART.snowolf=art2(172,120,82,104,q=>{const fur=grad(q,-76,-12,'#f4fbff','#a4c0e4','#4a6296');
  ink(q,'M-34 -34Q-52 -30 -64 -44Q-78 -62 -66 -80Q-58 -66 -46 -64Q-32 -58 -26 -44Z',grad(q,-80,-32,'#ffffff','#90b0dc','#4a6296'),'#101a34',2.2);
  for(const[x,y,r,h]of[[-32,-44,-.5,28],[-18,-46,-.32,38],[-2,-48,-.18,46],[14,-52,-.05,40]]){q.save();q.translate(x,y);q.rotate(r);ink(q,`M-8 6L-5 ${-h*.7} 1 ${-h} 7 ${-h*.55} 9 6Z`,grad(q,-h,6,'#ffffff','#9ae4ff','#4a88d0'),'#101a34',1.8);ink(q,`M-1 4L1 ${-h+4}`,null,'#ffffffaa',1.5);q.restore()}
  ink(q,'M-42 -28Q-46 -50 -22 -50Q-4 -48 10 -54Q30 -62 40 -46Q44 -28 28 -18L20 -10 12 -18 4 -12 -4 -22Q-20 -14 -34 -16Q-42 -20 -42 -28Z',fur,'#101a34',2.3);
  ink(q,'M18 -46L18 -78 33 -62 42 -80 50 -58Q62 -54 77 -43Q76 -34 62 -32L50 -28Q42 -18 34 -20Q20 -26 18 -46Z',fur,'#101a34',2.3);ink(q,'M76 -43L68 -46',null,'#101a34',5);ink(q,'M50 -31L54 -25 58 -32 62 -27 66 -33','#ffffff','#101a34',1);wildFace(q,46,-49,10,5.5,.2);ink(q,'M22 -66L24 -58 30 -60Z','#f0a8c0')});
/* 고드름귀: 두건 아래로 고드름이 자란 유령 */
MART.icicle=art2(84,112,42,74,q=>{
  for(const[x,h,w]of[[-19,20,7],[19,22,7],[-8,34,8],[9,30,8]])ink(q,`M${x-w} -20L${x} ${h} ${x+w} -20Z`,grad(q,-20,h,'#a8d8f8','#e8fbff','#6ab0f0'),LINE,1.8);
  ink(q,'M-27 -12C-32 -44 -18 -64 4 -66C2 -60 6 -56 12 -54C26 -44 32 -28 27 -12L18 -17 9 -8 0 -16 -9 -8 -18 -17Z',grad(q,-66,-8,'#e8f8ff','#7aa8e0','#33508e'),LINE,2.4);ink(q,'M-12 -26Q-14 -48 3 -49Q20 -47 18 -26Q12 -15 3 -15Q-8 -15 -12 -26Z','#0b1020',LINE,1.6);ink(q,'M-21 -22Q-24 -42 -10 -54',null,'#ffffff99',2.4)});

/* ----- 별이 지는 언덕 ----- */
/* 떨어진 별: 금이 간 별이 두 발로 걸어요 */
const starPath=(r,s,n=5)=>{let d='';for(let i=0;i<n*2;i++){const a=-Math.PI/2+i*Math.PI/n,k=i%2?s:r;d+=(i?'L':'M')+(Math.cos(a)*k).toFixed(1)+' '+(Math.sin(a)*k).toFixed(1)}return d+'Z'};
MART.star=art2(96,92,48,82,q=>{q.save();q.translate(0,-36);q.rotate(-.1);q.lineJoin='round';ink(q,starPath(41,21),grad(q,-41,34,'#fffbe0','#ffd05a','#c0702a'),LINE,3.6);ink(q,starPath(31,16),'#fff2b066');ink(q,'M14 -22L8 -13 14 -8 9 -1M-30 -10L-20 -8 -17 -2',null,'#8a4a20',2);wildFace(q,2,1,14.5,11.5);q.restore()});
/* 별 굴리는 풍뎅이: 별자리가 박힌 등딱지 */
MART.scarab=art2(120,86,72,74,q=>{
  for(const x of[-40,-24,-6])ink(q,`M${x} -10L${x-7} -4 ${x-5} 2`,null,LINE,5);
  ink(q,'M-6 -14Q-6 -34 12 -32Q24 -28 22 -16Q16 -5 2 -6Z',grad(q,-34,-5,'#6a78b8','#28305e'),LINE,2.2);ink(q,'M14 -30Q24 -46 38 -44Q30 -38 30 -30Q28 -24 20 -23Z',grad(q,-46,-24,'#ffe9b0','#b8803a'),LINE,2);wildFace(q,12,-19,8.5,6.5);
  ink(q,'M-58 -10Q-60 -48 -24 -52Q4 -50 4 -14Q-4 -5 -30 -4Q-54 -4 -58 -10Z',grad(q,-52,-4,'#7a8ae0','#38408e','#171a44'),LINE,2.5);ink(q,'M-20 -51Q-34 -30 -26 -5',null,'#0c1030',2.4);ink(q,'M-48 -34Q-40 -45 -28 -46',null,'#ffffff77',3);
  ink(q,'M-46 -22L-38 -32 -32 -18M-14 -38L-8 -26 -16 -16',null,'#ffe9a088',1.3);for(const[x,y,r]of[[-46,-22,2.4],[-38,-32,2],[-32,-18,2.2],[-14,-38,2.4],[-8,-26,1.8],[-16,-16,2.2]])oval(q,x,y,r,r,'#fff2b8')});
const starBall=art2(56,56,28,28,q=>{oval(q,0,0,22,22,LINE);oval(q,0,0,20.5,20.5,'#5a4a86');ink(q,starPath(20,11),grad(q,-20,20,'#fff6c8','#ffc04a','#b86a30'),LINE,1.4);oval(q,-6,-7,5,3.6,'#ffffff77',-.6)});
/* 따라쟁이 그림자: 등불지기의 모습을 흉내 낸 그림자 */
MART.shadow=art2(116,120,60,108,q=>{const c=grad(q,-96,6,'#6a58b0','#2e2560','#120d2a');
  ink(q,'M-6 -62C-26 -62 -44 -56 -56 -70C-52 -48 -34 -42 -8 -48Z',grad(q,-70,-42,'#b08aff','#4a3490'),LINE,1.8);
  ink(q,'M-14 -64Q4 -70 18 -62C26 -42 26 -22 32 -4L22 -10 17 5 8 -7 0 6 -8 -7 -18 4 -20 -9 -32 0C-24 -22 -24 -46 -14 -64Z',c,LINE,2.3);
  ink(q,'M-19 -66C-26 -90 -8 -100 4 -99L-10 -112 20 -98C32 -88 30 -70 22 -61Q2 -54 -19 -66Z',c,LINE,2.3);wildFace(q,8,-76,14,11);ink(q,'M-18 -20Q-14 -44 -10 -58M20 -18Q18 -40 14 -56',null,'#a890ff55',2)});
const shadeBlade=art2(74,24,10,12,q=>{ink(q,'M-6 -3H8V3H-6Z','#4a3490',LINE,1.6);ink(q,'M8 -6Q40 -9 60 2Q36 8 8 6Z',grad(q,-8,8,'#f0e6ff','#a07aff','#4a3490'),LINE,1.8)});

Object.assign(RIM,{frog:'#7dffd0',lily:'#ffc0ea',eel:'#6ae8ff',hedge:'#ffe08a',vine:'#ff8aa0',page:'#ff9aa0',shard:'#8ad8ff',mole:'#ffd98a',prism:'#f0b0ff',hare:'#c8ecff',snowolf:'#9ae4ff',icicle:'#a8e0ff',star:'#ffd070',scarab:'#a0b0ff',shadow:'#b090ff'});
Object.assign(CROWN_AT,{frog:[-14,-44],lily:[0,-68],eel:[30,-48],hedge:[6,-52],vine:[8,-116],page:[2,-124],shard:[0,-38],mole:[4,-76],prism:[0,-76],hare:[22,-50],snowolf:[34,-82],icicle:[2,-70],star:[0,-80],scarab:[-24,-56],shadow:[8,-108]});

/* 공격이 터진 뒤 흐른 시간(초). 아직이면 0 */
const since=(a,n)=>Math.max(0,n-a.t0-ACT[a.k].w);
Object.assign(SMALL,{
  frog:{pose(q,n,a,w,go,t){const sy=q.g===false?1.14:1+Math.sin(t*2.6+q.id)*.035-(a&&!go?.2*w:0);return[2-sy,sy]},
    back(){},front(q,n,a,w,go,t){const s=Math.sin(t*2.2+q.id)*4-q.vx*q.f*.01,X=46+s,Y=-50;
      ink(g,`M12 -46Q18 -76 ${X-8} -72Q${X} -70 ${X} -61`,null,LINE,4.4);ink(g,`M12 -46Q18 -76 ${X-8} -72Q${X} -70 ${X} -61`,null,'#7ac8a0',2.2);shine(g,a?'#ff9a5a':'#ffe08a',X,Y,30+16*w,.95);g.drawImage(lanternArt,X-9,Y-14,18,26);
      if(a?.k==='tongue'&&w)ink(g,`M8 -20Q20 ${-20-3*w} 35 -21Q30 ${-14+5*w} 18 ${-13+6*w}Q10 -13 8 -20Z`,'#5a1428',LINE,1.6);wildEyes(q,a,w,go,17,-38,9.5,3.8,'#c8ffb0')}},
  lily:{pose(q,n,a,w,go,t){g.translate(0,-4+Math.sin(t*1.8+q.id)*3);g.rotate(Math.sin(t*1.3+q.id)*.05);const k=a&&!go?.12*w:0;return[1-k,1+k]},
    back(q,n,a,w,go,t){for(let i=-2;i<3;i++){const s=Math.sin(t*2+i+q.id)*4;ink(g,`M${i*10} -2Q${i*11+s} 5 ${i*10-s} 11`,null,'#2f7a68',2.4)}if(!calm)for(let i=0;i<2;i++){const u=(n*.5+i/2+q.id*.3)%1;g.globalAlpha=(1-u)*.5;g.strokeStyle='#c8fff0';g.lineWidth=1.8;g.beginPath();g.ellipse(0,5,34+30*u,5+4*u,0,0,TAU);g.stroke()}g.globalAlpha=1},
    front(q,n,a,w,go){if(a&&!go)for(let i=-1;i<2;i++){const y=-50-20*w-(i?0:8);shine(g,'#ff7ac0',i*17,y,22*w,.9);oval(g,i*17,y,6.5*w,8*w,'#ffd0ea')}wildEyes(q,a,w,go,0,-22,5.5,3.2,'#ffe0f4')}},
  eel:{pose(q,n,a,w,go,t){if(q.g===false)g.rotate(-q.f*.75);const k=Math.sin(q.x*.05+t*3)*.05;return[1-k,1+k-(a&&!go?.35*w:0)]},
    back(){},front(q,n,a,w,go,t){for(const[i,x,y]of[[0,-50,-4],[1,-36,-10],[2,-20,-3],[3,-4,-4],[4,12,-14],[5,22,-28]]){const k=.55+.45*Math.sin(t*5-i*.9);shine(g,'#6af0ff',x,y,11,k);oval(g,x,y,2,2,'#e8ffff')}wildEyes(q,a,w,go,43,-32,3.6,2.8,'#9afcff')}},
  hedge:{pose(q,n,a,w,go,t){if(rolling(q,a,go,n)){g.translate(0,-26);g.rotate(q.x*.034);g.translate(0,26);return}const v=Math.abs(q.vx)>30?Math.abs(Math.sin(q.x*.07))*3:0;g.translate(0,-v);return[1+.08*w,1-.14*w]},
    body(q,n,a,w,go){return rolling(q,a,go,n)?burrRoll:null},
    back(q,n,a,w,go){if(!rolling(q,a,go,n))feet(q,[[-18,0],[0,3.1],[18,.6],[32,3.7]],6.5,'#96665f',LINE,.12)},
    front(q,n,a,w,go){if(rolling(q,a,go,n))return;if(w>.3)puff('#d8c890',-40,-5,15*w,.7*w);wildEyes(q,a,w,go,29,-20,5,2.7,'#ffe6a0')}},
  vine:{pose(q,n,a,w,go,t){g.rotate(vineLean(q,n,a,w,go,t))},
    back(q,n,a,w,go,t){for(const s of[-1,1]){const k=Math.sin(t*1.7+s+q.id)*5;ink(g,`M${s*6} -4C${s*30} -14 ${s*34+k} -40 ${s*22+k} -50C${s*14+k} -54 ${s*12+k} -44 ${s*19+k} -42`,null,LINE,6);ink(g,`M${s*6} -4C${s*30} -14 ${s*34+k} -40 ${s*22+k} -50C${s*14+k} -54 ${s*12+k} -44 ${s*19+k} -42`,null,'#4a8a50',3)}},
    front(q,n,a,w,go,t){if(w)shine(g,'#ff5a7a',27,-74,46*w,.75);wildEyes(q,a,w,go,28,-75,5.5,3.2,'#ffd0c0');
      /* 발밑에서 솟아 붙잡는 가시 줄기 */
      if(a?.k==='snare'&&go&&since(a,n)<.34){const u=Math.sin(since(a,n)/.34*Math.PI),X=(a.tx-q.x)*q.f/q.s,Y=(ground(a.tx)-q.y)/q.s;g.save();g.rotate(-q.f*vineLean(q,n,a,w,go,t));for(const s of[-1,1])for(const d of[52,24]){g.save();g.translate(X+s*d,Y+4);g.scale(-s,u*(d>30?1:.7));put2(claspArt);g.restore()}g.restore()}}},
  page:{pose(q,n,a,w,go){g.rotate(q.f*(go&&w?.14:-.07*w))},
    back(q,n,a,w,go,t){const s=Math.sin(t*2+q.id)*3+Math.min(12,Math.abs(q.vx)*.08);ink(g,`M-12 -68C${-30-s} -56 ${-32-s} -34 ${-40-s*1.4} -16L${-28-s} -22 ${-22-s} -10 -10 -26Z`,'#7a2440',LINE,2)},
    front(q,n,a,w,go,t){const u=a?.k==='thrust'&&go?Math.max(0,1-Math.max(0,since(a,n)-.2)*3):0,X=a?.k==='thrust'?(go?46*u:-30*w):Math.sin(t*1.6+q.id)*2,r=a?-.02:-.3;
      g.save();g.translate(-6+X,-48);g.rotate(r);if(u)g.drawImage(streak('#ff9a8a'),10,-10,150,20);if(w>.4&&!go)shine(g,'#ff8a5a',140,0,36*w,.9);put2(lanceArt);oval(g,0,1,8.6,8,LINE);oval(g,0,1,6.8,6.2,'#8fa08a');g.restore();
      g.save();g.translate(20-6*w,-42);put2(briarShield);g.restore();wildEyes(q,a,w,go,13,-85.5,5.5,2.6,'#ffd0a0')}},
  shard:{pose(q,n,a,w,go,t){g.rotate(clamp(q.vx*.0012,-.3,.3))},
    back(q,n,a,w,go){const k=.62+.5*Math.sin(n*13+q.id)*(calm?.3:1);for(const s of[-1,1]){g.save();g.translate(s*9,-10);g.scale(s,1);g.rotate(-.5*k+.2);g.scale(1,.55+.45*Math.abs(k));put2(shardWing);g.restore()}},
    front(q,n,a,w,go,t){if(a&&!go)for(const i of[-1,0,1]){g.save();g.translate(i*17,24+Math.abs(i)*-5);g.scale(w,w);shine(g,'#8ad8ff',0,0,20,.9);put2(chipArt);g.restore()}wildEyes(q,a,w,go,1,-10,5,2.9,'#d0f6ff')}},
  mole:{pose(q,n,a,w,go,t){if(q.g===false)return[.93,1.12];const v=Math.abs(q.vx)>20;g.rotate(v?Math.sin(q.x*.09)*.05:0);const k=Math.sin(t*2.2+q.id)*.02;return[1-k+.1*w,1+k-.2*w]},
    back(q){feet(q,[[-14,0],[14,3.1]],10,'#9a7488',LINE,.1)},
    front(q,n,a,w,go,t){shine(g,a?'#ff9a5a':'#ffe9a0',18,-60,30+18*w+(calm?0:2*Math.sin(n*9)),.95);
      for(const s of[-1,1]){const d=a&&!go?Math.sin(n*34+s)*7*w:Math.sin(q.x*.09+s)*3,up=q.g===false?-26:0;g.save();g.translate(s*21+6,-16+d+up);g.scale(s<0?-1:1,1);g.rotate(up?-.8:.25+.5*w);put2(clawArt);g.restore()}wildEyes(q,a,w,go,14,-37,5,2.8,'#ffe6b0')}},
  prism:{pose(q,n,a,w,go,t){g.translate(a&&w&&!calm&&!go?Math.sin(n*50)*1.4*w:0,Math.sin(t*1.7+q.id)*4);g.rotate(Math.sin(t*1.1+q.id)*.06)},
    back(q,n,a,w,go,t){shine(g,'#e8a8ff',0,-26,58+30*w,.55);for(let i=0;i<5;i++){const v=t*(1.1+3*w)+i*TAU/5;if(Math.sin(v)>0)continue;chip(v,w)}},
    front(q,n,a,w,go,t){for(let i=0;i<5;i++){const v=t*(1.1+3*w)+i*TAU/5;if(Math.sin(v)>0)chip(v,w)}const c=q.stun>n?'#b9c7c9':a?'#ff7046':'#ffe0ff';shine(g,c,0,-26,18+22*w,.9);oval(g,2,-26,q.stun>n?2:4+2*w,q.stun>n?2:7,'#fffaf4');if(!a&&!calm){g.globalAlpha=.5;for(const[i,k]of[[-1,'#ff9ac0'],[0,'#ffe9a0'],[1,'#8af0ff']])ink(g,`M18 ${-30+i*3}L46 ${-20+i*9+Math.sin(t*2)*2}`,null,k,2.4);g.globalAlpha=1}}},
  hare:{pose(q,n,a,w,go,t){if(q.g===false){g.rotate(clamp(-q.vy*.0005,-.3,.3)*-q.f);return[1.1,.94]}const sy=1+Math.sin(t*3.4+q.id)*.03-(a&&!go?.24*w:0);return[2-sy,sy]},
    back(q,n,a,w,go,t){ear(15,q,n,a,w,t,-.1)},front(q,n,a,w,go,t){ear(25,q,n,a,w,t,.06);wildEyes(q,a,w,go,23.5,-29,4.8,2.7,'#bfeaff')}},
  snowolf:{pose(q,n,a,w,go){g.translate(0,-Math.abs(Math.sin(q.x*.05))*5);if(a?.k==='howl')g.rotate(-q.f*.3*(go?1:w));return[1,a?.k==='howl'?1:1-w*(go?0:.16)]},
    back(q,n,a,w,go){stride(q,[[-30,3.1,1],[-20,0,0],[22,.4,1],[31,2.7,0]],snowLeg,.075)(true)},
    front(q,n,a,w,go,t){stride(q,[[-30,3.1,1],[-20,0,0],[22,.4,1],[31,2.7,0]],snowLeg,.075)(false);
      if(w){ink(g,`M50 -33L75 -38Q${75} ${-28+8*w} 58 ${-25+8*w}Q50 -28 50 -33Z`,'#24305e','#101a34',1.6);for(const x of[55,62,69])ink(g,`M${x-3} -34L${x} -27 ${x+3} -35Z`,'#ffffff')}
      if(!calm)for(let i=0;i<3;i++){const u=(n*.8+i/3)%1;g.globalAlpha=(1-u)*.5;oval(g,76+u*20,-36-u*8,3+7*u,2+4*u,'#e8f8ff')}g.globalAlpha=1;wildEyes(q,a,w,go,47,-49,4.6,2.7,'#9af0ff')}},
  icicle:{pose(q,n,a,w,go,t){g.translate(a&&w&&!go&&!calm?Math.sin(n*46)*1.6*w:0,Math.sin(t*2+q.id)*4);g.rotate(clamp(q.vx*.0014,-.25,.25))},
    back(q,n,a,w,go,t){shine(g,'#8ad0ff',0,-30,54,.45);if(!calm)for(let i=0;i<4;i++){const u=(n*.5+i/4)%1;glint(g,Math.sin(i*2.4+q.id)*24,10+u*40,8*(1-u))}},
    front(q,n,a,w,go,t){if(a&&!go)for(const i of[-1,0,1]){g.save();g.translate(i*24,20+(i?0:10));g.scale(.5*w,-.62*w);put2(iceArt);g.restore()}for(const s of[-1,1]){const y=-22+Math.sin(t*2.4+s)*3-16*w;oval(g,s*29,y,6.6,7.6,LINE);oval(g,s*29,y,5.2,6.2,'#9cc0e6')}wildEyes(q,a,w,go,3,-32,6.5,3.6,'#c0f4ff')}},
  star:{pose(q,n,a,w,go,t){const run=Math.min(1,Math.abs(q.vx)/60);g.translate(0,-Math.abs(Math.sin(q.x*.06))*7*run-6*w);g.translate(0,-36);g.rotate(Math.sin(q.x*.06)*.16*run+(a&&!go?w*w*TAU*q.f:0));g.translate(0,36);const k=1+.12*w;return[k,k]},
    back(q,n,a,w,go,t){if(!calm&&Math.abs(q.vx)>30)for(let i=0;i<5;i++){const u=(n*1.6+i/5)%1;glint(g,-22-u*46,-40+Math.sin(i*2.2)*18,13*(1-u))}if(!(a&&!go))feet(q,[[-10,0],[12,3.1]],7.5,'#8a5024',LINE,.14);shine(g,'#ffd070',0,-38,64+34*w,.55+.3*w)},
    front(q,n,a,w,go){wildEyes(q,a,w,go,3,-35,6,3.4,'#fff2b0')}},
  scarab:{pose(q,n,a,w,go,t){g.rotate(a&&!go?-q.f*.1*w:Math.sin(q.x*.1)*.02)},
    back(q){feet(q,[[-44,0],[-26,2.2],[-6,4.2]],5.5,'#28305e',LINE,.14)},
    front(q,n,a,w,go){/* 던진 뒤에는 별을 새로 뭉쳐요 */const gone=a?.k==='ball'&&go,late=q.act?0:Math.min(1,.4+(n-(q.ballAt??-9))*.9);if(gone)q.ballAt=n;if(!gone){const r=late?late:1;g.save();g.translate(44,-22*r);g.scale(r,r);shine(g,'#ffd070',0,0,44+22*w,.8);g.rotate(q.x*.045+(a?n*9*w:0));put2(starBall);g.restore()}wildEyes(q,a,w,go,12,-19,3.8,2.6,'#ffe9a0')}},
  shadow:{pose(q,n,a,w,go,t){g.translate(0,Math.sin(t*2.4+q.id)*2);g.rotate(q.f*(go&&w?.34:Math.min(.14,Math.abs(q.vx)*.0008)-.12*w))},
    back(q,n,a,w,go,t){if(go&&w&&!calm)for(const i of[3,2,1]){g.globalAlpha=.4-.1*i;g.save();g.translate(-i*30,0);put2(MART.shadow);g.restore()}g.globalAlpha=1;if(!calm)for(let i=0;i<4;i++){const u=(n*.9+i/4)%1;g.globalAlpha=(1-u)*.6;oval(g,-14+i*10-u*16,-4-u*26,7*(1-u)+2,6*(1-u)+2,'#4a3a90')}g.globalAlpha=1},
    front(q,n,a,w,go,t){for(const s of[-1,1]){g.save();g.translate(s*15+4+(go&&w?16:0),-38+s*3);g.rotate(a?(go?-.1+s*.12:-1.5*w+s*.2):.7+s*.15+Math.sin(t*2+s)*.06);put2(shadeBlade);g.restore()}wildEyes(q,a,w,go,10,-76,6.2,3.6,'#d8c0ff')}}});
/* 밤송이쥐가 구르는 동안 */
const rolling=(q,a,go,n)=>a?.k==='spin'&&go;
/* 땅에 놓이게 가운데를 올린 밤송이 */
const burrRoll=art2(92,92,46,72,q=>burr(q,0,-26,26,22));
/* 프리즘 둘레를 도는 조각 */
const chip=(v,w)=>{g.save();g.translate(Math.cos(v)*(36-6*w),-26+Math.sin(v)*11);g.rotate(Math.cos(v)*.4);g.scale(.85,.85);put2(chipArt);g.restore()};
/* 토끼 귀: 뛰면 뒤로 눕고, 준비할 때는 쫑긋 */
const ear=(x,q,n,a,w,t,o)=>{g.save();g.translate(x,-41);g.rotate(o+(q.g===false?-.95:-.22+.2*w+Math.sin(t*2+q.id+x)*.06));put2(hareEar);g.restore()};
