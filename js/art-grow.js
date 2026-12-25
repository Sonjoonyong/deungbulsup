/* ===== 자라는 모습: 작고 동글동글하게 시작해서, 큰 등불을 되찾을 때마다 길고 단정해져요 =====
   장식을 붙이는 게 아니라 비율(머리, 키, 다리), 옷의 선, 재질이 다듬어져요. 마지막 모습은 직업마다 한두 가지 포인트와 가는 금빛 선만 남겨요.
   모습은 지금 방 번호로만 정해요(lookN). 따로 저장하거나 알리는 값이 없어서 다시 켜기, 이어하기, 중간에 들어온 친구도 저절로 맞아요.
   보스를 이긴 방에서는 GROWAT초 뒤에 모두 함께 바뀌어요. 그때의 연출은 growing, 쓰는 곳은 art-hero.js의 hero와 gear예요.
   다른 화면에서 다 자란 모습을 그리려면 hero(g,{...,gw:7})처럼 gw에 단계를 적어요 */
const LOOKTOP=7;
/* 단계마다 c=망토, w=무기, h=모자와 옷(모두 0~3). 비율은 단계마다 조금씩 바뀌어요: hs=머리 크기, by=키, bx=몸 너비 */
const LOOKS=[[0,0,0],[0,1,0],[0,1,1],[1,1,1],[1,2,1],[1,2,2],[2,2,2],[3,3,3]].map(([c,w,h],n)=>{const a=n/7;return{n,a,c,w,h,hs:lerp(1.5,.9,a**.8),by:lerp(.66,1.19,a),bx:lerp(1.1,1,a)}});
const GROWAT=1.5,GROWLEN=1.5;
/* d번째 방의 모습. won이면 그 방의 보스를 이긴 뒤. 길이가 다른 오늘의 숲도 끝에는 다 자라요 */
const lookN=(d,won=0,s=R.seed)=>{const n=routeOf(s).length;return clamp(Math.round((partOf(d)-1+won)*LOOKTOP/(n-1)),0,LOOKTOP)};
const growU=()=>!camp()&&R.k==='boss'&&R.clear===1?(now()-R.clearAt-GROWAT)/GROWLEN:-1; // 0~1이면 바뀌는 중, 1보다 크면 다 바뀜
/* 큰 나무에서는 처음 모습. 끝까지 깬 뒤의 이야기에서 걸어가는 여섯은 다 자란 모습이에요 */
const lookOf=e=>LOOKS[e.gw!=null?clamp(e.gw|0,0,LOOKTOP):camp()?tale?.k==='end'&&e.x==null?LOOKTOP:0:lookN(R.d,growU()>=1?1:0)];
let LK=LOOKS[0]; // 지금 그리는 사람의 모습. hero가 처음에 정해요

/* ----- 함께 쓰는 붓 ----- */
const gwGold=(q,a,b)=>grad(q,a,b,'#f6e2ae','#cfa254','#8a6128'),GOLDLINE='#dcb666';
const gwQuill=(q,x,y,L,a,w,c0,c1)=>{q.save();q.translate(x,y);q.rotate(a);ink(q,`M0 0C${-w} ${-L*.25} ${-w*1.1} ${-L*.75} 0 ${-L}C${w*.8} ${-L*.72} ${w} ${-L*.28} 0 0Z`,grad(q,-L,0,c0,c1),WL,1.4);ink(q,`M0 ${-L*.06}Q${w*.15} ${-L*.5} 0 ${-L*.9}`,null,'#ffffff88',.9);q.restore()};
const gwLeaf=(q,x,y,L,a,w,c0,c1)=>{q.save();q.translate(x,y);q.rotate(a);ink(q,`M0 0Q${-w} ${-L*.5} 0 ${-L}Q${w} ${-L*.5} 0 0Z`,grad(q,-L,0,c0,c1),WL,1.2);ink(q,`M0 0V${-L*.75}`,null,'#ffffff66',.8);q.restore()};
const gwBloom=(q,x,y,r,c,mid='#ffd98a')=>{for(let i=0;i<5;i++){const a=i*TAU/5-.3;oval(q,x+Math.cos(a)*r*.85,y+Math.sin(a)*r*.85,r*.72,r*.6,c,a)}oval(q,x,y,r*.5,r*.5,mid)};
const gwJewel=(q,x,y,w,h,c0,c1,c2)=>{ink(q,`M${x} ${y-h}L${x+w} ${y} ${x} ${y+h} ${x-w} ${y}Z`,c1,WL,1.2);ink(q,`M${x} ${y-h}L${x-w} ${y} ${x} ${y}Z`,c0);ink(q,`M${x} ${y+h}L${x+w} ${y} ${x} ${y}Z`,c2)};
const gwStar=(q,x,y,r,r2,c,n=4)=>{let s='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,v=i%2?r2:r;s+=(i?'L':'M')+(x+Math.cos(a)*v).toFixed(1)+' '+(y+Math.sin(a)*v).toFixed(1)}ink(q,s+'Z',c)};
/* 재질: artT=장난감(밝고 매끈), artM=가운데, artF=마지막(붓 자국 없이 깨끗하고 깊은 색) */
const artT=(w,h,ax,ay,f)=>art2(w,h,ax,ay,f,{gray:0,dark:'#cfcedd',brush:.16}),artM=(w,h,ax,ay,f)=>art2(w,h,ax,ay,f,{gray:.14,dark:'#7c84a6',brush:.45}),artF=(w,h,ax,ay,f)=>art2(w,h,ax,ay,f,{gray:0,dark:'#a4aac6',lit:'#fffaf0',brush:.1});

/* ----- 모자(head)와 어깨, 옷(body). 자리는 art-wear.js와 같아요: 얼굴 가운데가 (12, -48), 어깨가 (-15, -36).
   0=처음, 2=가운데, 3=마지막. 1단계는 art-wear.js의 원래 옷차림을 그대로 써요 ----- */
const GROWHEAD={
  guard:{
    0:artT(59,38,22,86,q=>{ink(q,'M-16 -53C-20 -76 -4 -84 8 -84C22 -84 34 -74 31 -53Q8 -64 -16 -53Z',grad(q,-84,-53,'#f4fbff','#a9c9da','#5f8aa4'),WL,2);ink(q,'M-18 -52Q8 -65 33 -52',null,'#6f94aa',5);ink(q,'M-18 -53Q8 -66 33 -53',null,'#e4f2f8',2);for(const[x,y]of[[-9,-59],[8,-63],[25,-59]])oval(q,x,y,1.7,1.7,'#5f8aa4');ink(q,'M-8 -74Q0 -80 8 -80',null,'#ffffff',2.4)}),
    2:artM(50,38,21,80,q=>{ink(q,'M-14 -45C-18 -65 -5 -75 7 -75C20 -75 28 -62 26 -46Q17 -61 6 -60Q-6 -59 -14 -45Z',grad(q,-75,-45,'#eaf4fa','#8fb0c4','#3f627c'),WL,1.8);ink(q,'M-11 -50Q-3 -62 7 -62Q18 -62 24 -50',null,GOLDLINE,2);ink(q,'M9 -75Q-6 -83 -19 -72Q-8 -73 0 -67Z',grad(q,-80,-67,'#eaf4fa','#7d9db4'),WL,1.4)}),
    3:artF(74,63,44,81,q=>{ink(q,'M1 -75C-20 -86 -39 -75 -42 -52C-43 -40 -38 -32 -42 -20C-30 -28 -30 -42 -27 -50C-23 -61 -14 -64 -4 -66Z',grad(q,-82,-20,'#ffffff','#dfe8f2','#a8bcd2'),WL,1.2);ink(q,'M-4 -73C-22 -78 -34 -66 -36 -46',null,'#ffffff',1.1);ink(q,'M-13 -43C-18 -64 -6 -76 7 -76C20 -76 28 -63 27 -44L22 -48Q19 -61 6 -61Q-5 -60 -9 -47Z',grad(q,-76,-43,'#8fa9c0','#3d5670','#182838'),WL,1.6);ink(q,'M-9 -48Q-4 -62 6 -62Q19 -62 22 -49',null,GOLDLINE,1.7);ink(q,'M8 -76Q-4 -77 -12 -62',null,'#d8e6f2',1.2);ink(q,'M7 -62L10 -72',null,GOLDLINE,1.5)})},
  hunter:{
    0:artT(71,36,35,86,q=>{ink(q,'M-10 -71Q-24 -82 -33 -70Q-23 -70 -17 -54Z',grad(q,-80,-54,'#b9ec9a','#5fae66'),WL,1.6);ink(q,'M-18 -53C-19 -72 -4 -82 10 -80C25 -78 34 -67 33 -53Q8 -65 -18 -53Z',grad(q,-81,-53,'#c8f2a2','#74c072','#3f8a56'),WL,1.8);ink(q,'M-18 -53Q8 -66 33 -53',null,'#e8f8c0',2.6);ink(q,'M8 -79Q6 -70 8 -62',null,'#e0f7c4',1.3);gwQuill(q,20,-70,16,.5,4,'#ffb79c','#f07a5c')}),
    2:artM(78,35,35,81,q=>{ink(q,'M-32 -68Q-11 -80 8 -79Q24 -76 28 -58Q36 -56 40 -49Q15 -62 -13 -50Q-17 -62 -32 -68Z',grad(q,-80,-49,'#86bf94','#3f7f62','#1d4a40'),WL,1.8);ink(q,'M-13 -52Q8 -66 30 -55',null,GOLDLINE,1.8);gwQuill(q,-5,-63,32,-1.05,4.6,'#fff2dc','#d89a68')}),
    3:artF(99,38,54,84,q=>{gwQuill(q,-5,-64,50,-1.2,4.2,'#fffaf0','#d8c096');ink(q,'M-30 -65Q-10 -79 8 -78Q23 -76 28 -58L42 -49Q16 -61 -13 -49Q-17 -60 -30 -65Z',grad(q,-79,-49,'#4f7f6a','#244f42','#0f2a26'),WL,1.5);ink(q,'M-13 -50.500Q12 -63 41 -49.500',null,GOLDLINE,1.5);ink(q,'M-22 -66Q-6 -75 8 -74',null,'#a4c8b4',1)})},
  stone:{
    0:artT(53,41,19,90,q=>{ink(q,'M-16 -52C-22 -71 -7 -84 8 -83C24 -82 35 -69 30 -52Q8 -64 -16 -52Z',grad(q,-83,-52,'#e2e8dc','#a9b8ae','#74897f'),WL,2);oval(q,-7,-63,2.6,2,'#8a9c92');oval(q,21,-66,3.2,2.4,'#8a9c92');oval(q,15,-58,1.7,1.3,'#8a9c92');for(const[x,y,w]of[[-2,-81,9],[8,-84,10],[17,-80,7]])oval(q,x,y,w,4.4,'#5fae66');oval(q,5,-85,9,2.6,'#b0ea90')}),
    2:artM(47,32,18,76,q=>{ink(q,'M-14 -47L-16 -62 -5 -74 13 -74 26 -62 24 -48 14 -60 0 -60Z',grad(q,-74,-47,'#d4ddd2','#87a097','#48666a'),WL,1.8);ink(q,'M-16 -62L0 -66 13 -66 26 -62M0 -66L-5 -74M13 -66V-74',null,'#4a686a',1.2);ink(q,'M-13 -52L1 -61H13L23 -51',null,GOLDLINE,1.8)}),
    3:artF(51,36,20,78,q=>{ink(q,'M-14 -45L-18 -63 -7 -76 14 -76 28 -63 26 -46 21 -52 14 -60.500 0 -60.500 -9 -52Z',grad(q,-76,-45,'#7f9598','#3a4d55','#18232c'),WL,1.6);ink(q,'M-18 -63L-1 -68 13 -68 28 -63M-1 -68L-7 -76M13 -68L14 -76',null,'#9fb4b4aa',1);ink(q,'M-10 -50L0 -61.500H14L22 -50',null,GOLDLINE,1.600);gwJewel(q,7,-66,3.600,5.600,'#ffe9ac','#eab04c','#9a5f20')})},
  shade:{
    0:artT(54,43,20,90,q=>{ink(q,'M-16 -50C-21 -63 -17 -76 -14 -86Q-10 -91 -3 -80Q7 -83 16 -80Q23 -91 27 -86C31 -76 33 -62 29 -50Q8 -64 -16 -50Z',grad(q,-89,-50,'#c9b8ff','#9280dc','#5f4fae'),WL,2);ink(q,'M-11 -82Q-9 -78 -6 -76M24 -82Q22 -78 19 -76',null,'#ffb9cf',3.400);ink(q,'M10 -77A6 6 0 1 0 14 -67A4.800 4.800 0 1 1 10 -77Z','#fff2c4')}),
    2:artM(46,61,17,86,q=>{ink(q,'M-14 -45C-18 -63 -11 -71 -12 -84Q-1 -75 8 -74Q19 -74 26 -83Q28 -62 25 -45Q18 -60 7 -59Q-6 -59 -14 -45Z',grad(q,-84,-45,'#9a8cd8','#54469c','#2a2058'),WL,1.800);ink(q,'M-11 -50Q-3 -61 7 -61Q17 -61 23 -50',null,'#c8cfe8',1.800);ink(q,'M-5 -42Q8 -34 22 -42Q22 -30 9 -28Q-5 -31 -5 -42Z',grad(q,-42,-28,'#6a5cae','#33286a'),WL,1.500);ink(q,'M10 -73A6 6 0 1 0 13.500 -64A4.800 4.800 0 1 1 10 -73Z','#f0ecd8')}),
    3:artF(51,64,18,86,q=>{ink(q,'M-14 -42C-19 -62 -12 -70 -15 -84Q-2 -75 8 -74Q20 -75 30 -83Q31 -62 26 -42Q19 -60 7 -60Q-6 -60 -14 -42Z',grad(q,-90,-42,'#5a5090','#2c2456','#120e28'),WL,1.500);ink(q,'M-11 -48Q-4 -62 7 -62Q18 -62 24 -48',null,'#d8def0',1.500);ink(q,'M-12 -78Q-10 -73 -4 -70M27 -77Q25 -73 20 -70',null,'#a8a0d8',1);ink(q,'M-6 -43Q8 -33 23 -43Q23 -28 9 -25Q-6 -29 -6 -43Z',grad(q,-43,-25,'#3e3572','#171232'),WL,1.400);ink(q,'M-5.500 -42Q8 -32.500 22.500 -42',null,'#d8def0',1.100);ink(q,'M10.500 -77A6.500 6.500 0 1 0 14 -67A5.400 5.400 0 1 1 10.500 -77Z','#fffbe8')})},
  herb:{
    0:artT(76,36,30,89,q=>{ink(q,'M-27 -56C-28 -76 -8 -87 8 -87C26 -87 44 -76 43 -56Q8 -67 -27 -56Z',grad(q,-87,-56,'#fff2c0','#f0ca78','#c08e4a'),WL,2);ink(q,'M-27 -57Q8 -68 43 -57',null,'#fff8dc',2.400);for(const[x,y,r]of[[-13,-70,3.400],[24,-73,4],[33,-64,2.600]])oval(q,x,y,r,r*.8,'#fff8dccc');gwBloom(q,3,-72,7.500,'#ffb3c4');gwLeaf(q,10,-74,11,1.1,4.400,'#b9ec9a','#5fae66')}),
    2:artM(92,34,40,81,q=>{ink(q,'M-38 -54Q-15 -61 -7 -74Q6 -84 20 -74Q27 -61 49 -55Q27 -49 6 -52Q-18 -47 -38 -54Z',grad(q,-82,-48,'#f6e6bc','#cfa868','#8a6640'),WL,1.800);ink(q,'M-10 -66Q6 -60 24 -66',null,'#5c9a72',4);ink(q,'M-32 -54Q6 -50 43 -55.500',null,'#fff4d4',1.100);gwLeaf(q,-8,-65,12,-1.3,4.400,'#a8d894','#4a8a62');gwBloom(q,-7,-65,5,'#f6b8c4')}),
    3:artF(111,34,48,83,q=>{ink(q,'M-46 -54Q-16 -61 -7 -76Q7 -85 21 -76Q28 -61 60 -56Q30 -50 6 -53Q-20 -49 -46 -54Z',grad(q,-84,-49,'#fff6dc','#f0dfb8','#b89c6a'),WL,1.500);ink(q,'M-10 -67Q6 -61 25 -67L26.500 -63Q6 -56.500 -12.500 -63Z',grad(q,-67,-57,'#3f6f5a','#1d3f36'));ink(q,'M-45 -53.800Q-20 -49.500 6 -53Q30 -50.500 58 -56',null,GOLDLINE,1.300);gwLeaf(q,-7,-65,13,-1.500,3.800,'#8fc49a','#2f6a52');gwBloom(q,-7,-65,4.600,'#fffaf4')})},
  bard:{
    0:artT(70,39,32,90,q=>{ink(q,'M-21 -57C-33 -76 -10 -90 9 -88C30 -86 42 -71 32 -59Q8 -68 -21 -57Z',grad(q,-89,-57,'#ffb3c0','#ea7a92','#b04a6a'),WL,2);ink(q,'M-17 -55Q8 -67 31 -57',null,'#fff0c8',4.400);ink(q,'M-12 -78Q-2 -84 9 -84',null,'#ffffffaa',2.600);gwQuill(q,-13,-64,22,-.85,5,'#d8f8ff','#7fcbe8');oval(q,-13,-63,3.600,3.600,'#ffe28a')}),
    2:artM(73,36,42,84,q=>{gwQuill(q,-10,-63,34,-1.05,5,'#f4fbff','#86b4cc');ink(q,'M-20 -57C-31 -74 -10 -84 8 -81C26 -78 33 -67 25 -56Q8 -65 -14 -51Z',grad(q,-83,-51,'#d07a90','#94425e','#4f2038'),WL,1.800);ink(q,'M-15 -52.500Q6 -66 25 -57',null,GOLDLINE,2.200)}),
    3:artF(90,47,56,83,q=>{ink(q,'M-9 -66C-22 -86 -46 -82 -52 -58C-54 -50 -51 -44 -54 -38C-44 -42 -42 -50 -38 -55C-31 -63 -22 -62 -9 -58Z',grad(q,-82,-38,'#fffdf6','#e6dcf0','#b0a2cc'),WL,1.2);ink(q,'M-10 -62C-24 -74 -42 -72 -48 -50',null,'#ffffff',1);ink(q,'M-20 -56C-32 -72 -10 -83 9 -80C28 -77 36 -66 28 -55Q8 -65 -14 -50Z',grad(q,-82,-50,'#8a4460','#4f1c34','#260c1c'),WL,1.500);ink(q,'M-15 -51.500Q7 -66 28 -56',null,GOLDLINE,1.600);oval(q,-11,-60,2.600,2.600,'#f6e2ae')})}};
const GROWBODY={
  guard:{
    2:artM(28,25,29,46,q=>{ink(q,'M-26 -26Q-29 -44 -14 -44Q-3 -42 -4 -28Q-14 -21 -26 -26Z',grad(q,-44,-22,'#eaf4fa','#8fb0c4','#3f627c'),WL,1.8);ink(q,'M-25 -27Q-14 -22 -5 -28',null,GOLDLINE,1.8)}),
    3:artF(52,41,30,46,q=>{ink(q,'M-5 -35Q6 -29 18 -35L19 -19Q13 -8 6 -7Q-1 -8 -7 -19Z',grad(q,-35,-7,'#8fa9c0','#3d5670','#182838'),WL,1.4);ink(q,'M6.500 -31V-9',null,GOLDLINE,1.3);ink(q,'M-28 -24Q-31 -44 -14 -44Q-2 -42 -3 -27Q-15 -20 -28 -24Z',grad(q,-44,-21,'#a9c0d4','#48637e','#1c2e40'),WL,1.5);ink(q,'M-27 -25Q-15 -21 -4 -27.500',null,GOLDLINE,1.6)})},
  hunter:{
    2:artM(49,25,26,45,q=>{ink(q,'M-24 -24Q-22 -42 -4 -43L18 -40Q22 -32 19 -25Q6 -30 -4 -25Q-14 -20 -24 -24Z',grad(q,-43,-21,'#7a9a72','#3f5f4a','#23392f'),WL,1.6);ink(q,'M-24 -25Q-14 -21 -4 -26Q6 -31 19 -26',null,GOLDLINE,1.4)}),
    3:artF(54,39,30,45,q=>{ink(q,'M-6 -33L17 -9 19 -14 -2 -37Z','#1d2f2a',WL,1.2);ink(q,'M-28 -20Q-25 -42 -4 -43L18 -40Q23 -32 20 -24Q7 -30 -4 -23Q-15 -16 -28 -20Z',grad(q,-43,-17,'#4f7f6a','#244f42','#0f2a26'),WL,1.4);ink(q,'M-28 -21Q-15 -17 -4 -24Q7 -31 20 -25',null,GOLDLINE,1.4);gwJewel(q,11,-37,2.8,3.400,'#f4ffe4','#a4d88a','#4f8a58')})},
  stone:{
    2:artM(32,35,34,51,q=>{ink(q,'M-32 -25L-30 -43 -17 -49 -5 -41 -6 -24 -19 -19Z',grad(q,-49,-19,'#d4ddd2','#87a097','#48666a'),WL,1.800);ink(q,'M-30 -43L-18 -36 -5 -41M-18 -36L-19 -20',null,'#4a686a',1.300);ink(q,'M-31 -27L-19 -21.500 -6 -26',null,GOLDLINE,1.600)}),
    3:artF(59,47,37,52,q=>{ink(q,'M-5 -35L6 -30 18 -35 19 -17 6 -8 -7 -17Z',grad(q,-35,-8,'#7f9598','#3a4d55','#18232c'),WL,1.400);ink(q,'M6 -29V-10',null,GOLDLINE,1.200);ink(q,'M-35 -22L-33 -43 -17 -50 -3 -41 -4 -22 -20 -15Z',grad(q,-50,-15,'#93a8a8','#435860','#1c2a33'),WL,1.500);ink(q,'M-33 -43L-19 -35 -3 -41M-19 -35L-20 -16',null,'#a8bcbcaa',1);ink(q,'M-34.500 -24L-20 -17.500 -4.500 -24',null,GOLDLINE,1.500)})},
  shade:{
    2:artM(46,35,25,43,q=>{ink(q,'M-6 -33L18 -17 17 -10 -7 -27Z',grad(q,-33,-10,'#9a8cd8','#54469c'),WL,1.300);ink(q,'M-23 -28Q-23 -42 -12 -41L-4 -34 -12 -24Z',grad(q,-42,-24,'#9a8cd8','#3a2e74'),WL,1.500)}),
    3:artF(52,41,30,45,q=>{ink(q,'M-6 -35L6 -28 18 -35 19 -14 6 -6 -7 -14Z',grad(q,-35,-6,'#4a4080','#1a1438'),WL,1.300);ink(q,'M-6 -30L18 -13M18 -30L-6 -13',null,'#c8d0e8',1.200);ink(q,'M-28 -25Q-29 -44 -13 -43L-3 -34 -13 -20Z',grad(q,-44,-20,'#6a609e','#2c2456','#120e28'),WL,1.400);ink(q,'M-27 -26.500L-13 -21.500 -4 -33',null,'#d8def0',1.300)})},
  herb:{
    2:artM(45,25,22,45,q=>{ink(q,'M-20 -24Q-18 -42 -3 -43L18 -40Q22 -32 19 -25Q6 -31 -4 -25Q-12 -20 -20 -24Z',grad(q,-43,-21,'#c4d8a4','#7fa47c','#47705a'),WL,1.600);ink(q,'M-20 -25Q-12 -21 -4 -26Q6 -32 19 -26',null,'#f4f0d0',1.400)}),
    3:artF(48,57,24,45,q=>{ink(q,'M-3 -37L4 -36 4 10 -5 9ZM10 -36L16 -37 19 9 11 10Z',grad(q,-37,10,'#fff6dc','#eedcb4','#b89c6a'),WL,1.200);ink(q,'M-5 5.500L4 6.500M11 6.500L19 5.500',null,GOLDLINE,1.800);for(const[x,y]of[[-.4,-2],[15,-2]])gwLeaf(q,x,y+4,9,0,2.600,'#5f9a78','#2f6a52');ink(q,'M-22 -22Q-20 -42 -3 -43L18 -40Q23 -32 20 -25Q7 -31 -4 -24Q-13 -18 -22 -22Z',grad(q,-43,-19,'#4f8a6e','#27564a','#12302a'),WL,1.400);ink(q,'M-22 -23Q-13 -19 -4 -25Q7 -32 20 -26',null,GOLDLINE,1.400)})},
  bard:{
    2:artM(29,33,24,44,q=>{ink(q,'M-22 -26Q-20 -42 -4 -42L2 -34Q0 -20 -8 -14Q-12 -22 -22 -26Z',grad(q,-42,-14,'#c06a84','#6f2c48'),WL,1.600);ink(q,'M-22 -26Q-12 -22 -8 -14',null,GOLDLINE,1.500)}),
    3:artF(51,51,29,45,q=>{ink(q,'M-6 -35Q6 -29 18 -35L19 -12Q6 -5 -7 -12Z',grad(q,-35,-6,'#7a3a54','#34101f'),WL,1.300);ink(q,'M6.500 -30V-9',null,GOLDLINE,1.200);for(const y of[-26,-20,-14])ink(q,`M2 ${y}H11`,null,GOLDLINE,1.300);ink(q,'M-27 -22Q-25 -43 -4 -43L3 -35Q3 -12 -8 3Q-11 -14 -27 -22Z',grad(q,-43,3,'#8a4460','#4f1c34','#260c1c'),WL,1.400);ink(q,'M-27 -22Q-11 -14 -8 3',null,GOLDLINE,1.500)})}};
/* ----- 무기. 원점은 art-hero.js의 gear에서 쥐는 자리예요. 1단계는 원래 무기 ----- */
const BOWTIP={0:[-4,19],1:[-6,30],2:[-8,34],3:[-10,39]}; // 활시위가 걸리는 곳
const GROWARM={
  guard:{
    0:artT(39,39,19,19,q=>{oval(q,0,0,18,18,'#6d472c');oval(q,0,0,16.500,16.500,'#c98f58');ink(q,'M-6 -15V15M5 -15.500V15.500',null,'#a06c3e',1.4);oval(q,-3,-5,9,7,'#dba86e88');gwStar(q,0,0,9.500,4.200,'#ffe28a',5);oval(q,0,0,1.8,1.8,'#fff6d4')}),
    2:artM(41,73,20,36,q=>{ink(q,'M-18 -27L0 -34 18 -27V-1Q15 21 0 34Q-15 21-18-1Z',grad(q,-34,34,'#e4eef4','#8fa9ba','#4a6678'),WL,2);ink(q,'M-14 -23L0 -29 14 -23V-1Q11 17 0 28Q-11 17-14-1Z',grad(q,-29,28,'#3f8c98','#1d5668','#0f3342'),WL,1);ink(q,'M0 -18Q2 -5 10 -3Q2 -1 0 16Q-2 -1 -10 -3Q-2 -5 0 -18Z','#ecd28c')}),
    3:artF(39,85,19,40,q=>{ink(q,'M-17 -34Q0 -42 17 -34Q19 4 0 42Q-19 4 -17 -34Z',gwGold(q,-42,42),WL,1.8);ink(q,'M-14.500 -31.500Q0 -38 14.500 -31.500Q16 3 0 36.500Q-16 3 -14.500 -31.500Z',grad(q,-38,37,'#48647e','#22384e','#0e1a28'));ink(q,'M0 -38Q8 -36.500 14.500 -31.500Q16 3 0 36.500Z','#0a14222e');ink(q,'M0 -30V28M-9 -9H9',null,GOLDLINE,1.4);gwStar(q,0,-9,9,2,'#fff2cc',4)})},
  hunter:{
    0:artT(19,50,10,25,q=>{ink(q,'M-6 -21Q15 0 -6 21',null,'#6d472c',5);ink(q,'M-6 -21Q15 0 -6 21',null,'#d8a066',3);ink(q,'M3 -4L4 4',null,'#f07a5c',4.400)}),
    2:artM(27,81,12,40,q=>{ink(q,'M-8 -36Q0 -35 5 -24Q14 -8 8 0Q14 8 5 24Q0 35 -8 36',null,'#3a2620',5.400);ink(q,'M-8 -36Q0 -35 5 -24Q14 -8 8 0Q14 8 5 24Q0 35 -8 36',null,'#b9804c',3.200);ink(q,'M8.500 -7V7',null,'#4a5f50',4.400);for(const s of[-1,1])ink(q,`M4 ${s*26}L7 ${s*20}`,null,GOLDLINE,3.400)}),
    3:artF(33,96,18,48,q=>{ink(q,'M-14 -44Q-11 -38 -5 -37Q3 -33 7 -22Q13 -7 8.500 0Q13 7 7 22Q3 33 -5 37Q-11 38 -14 44',null,'#1a2622',4.800);ink(q,'M-14 -44Q-11 -38 -5 -37Q3 -33 7 -22Q13 -7 8.500 0Q13 7 7 22Q3 33 -5 37Q-11 38 -14 44',null,'#efe6d0',2.900);ink(q,'M9 -8V8',null,'#1d3f36',5);ink(q,'M8.500 -9.500V-11M8.500 9.500V11',null,GOLDLINE,4.200)})},
  stone:{
    0:artT(43,60,21,51,q=>{ink(q,'M0 4V-30',null,'#6d472c',6);ink(q,'M0 4V-30',null,'#d8a066',3.600);ink(q,'M-15 -49Q-19 -49 -19 -44V-32Q-19 -27 -15 -27H15Q19 -27 19 -32V-44Q19 -49 15 -49Z',grad(q,-49,-27,'#e8bc86','#c08a54','#8a5a34'),WL,2);oval(q,0,-38,6,6,'#f0d2a0');oval(q,0,-38,3,3,'#c08a54');ink(q,'M-13 -48V-28M13 -48V-28',null,'#8fb0a0',3)}),
    2:artM(55,81,27,71,q=>{ink(q,'M0 5V-45',null,'#33262a',6.500);ink(q,'M0 5V-45',null,'#94623c',3.800);ink(q,'M-20 -68H20L25 -62V-47L20 -41H-20L-25 -47V-62Z',grad(q,-68,-41,'#c4d2cc','#6f8a8a','#3a545f'),WL,2);ink(q,'M-14 -68V-41M14 -68V-41',null,GOLDLINE,2.800);ink(q,'M-4 -36H4',null,GOLDLINE,2.600)}),
    3:artF(58,85,28,72,q=>{ink(q,'M0 8V-45',null,'#14181e',6);ink(q,'M0 8V-45',null,'#3a4048',3.200);ink(q,'M-22 -70H18L27 -56 18 -42H-22L-26 -48V-64Z',grad(q,-70,-42,'#8ca2a4','#40545c','#18242c'),WL,1.700);ink(q,'M-22 -70L-18 -62H14L18 -70M-22 -42L-18 -50H14L18 -42M14 -62L27 -56 14 -50',null,'#a8bcbc88',1);ink(q,'M-16 -56H12',null,'#7a4a18',4.400);ink(q,'M-16 -56H12',null,'#ffcf74',2.200);ink(q,'M-4 -37H4M-3 7H3',null,GOLDLINE,2.600)})},
  shade:{
    0:artT(19,32,9,22,q=>{ink(q,'M-3 -2L-3.500 -17Q0 -23 3.500 -17L3 -2Z','#f0d2a0',WL,1.500);ink(q,'M0 -4V-16',null,'#d0a468',1.200);ink(q,'M-6 -1H6',null,'#8f7adc',3.600);ink(q,'M0 0V6',null,'#8a5a34',3.600)}),
    2:fxArt(25,50,8,38,q=>{ink(q,'M0 3Q17 -8 14 -36Q4 -20 -4 -1Z',grad(q,-36,3,'#ffffff','#dfe6f6','#9aa8d0'),'#8fa4dc',1.200);ink(q,'M-5 -3L6 3',null,'#c8cfe8',3);ink(q,'M-1 1L-4 8',null,'#33286a',3.600)}),
    3:fxArt(34,61,9,46,q=>{ink(q,'M0 3Q22 -4 23 -44Q13 -20 -4 -1Z',grad(q,-44,3,'#ffffff','#e8ecfa','#a4acd8'),'#8a80d0',1.100);ink(q,'M2 -1Q17 -9 21.500 -34',null,'#ffffff',1.300);ink(q,'M-6 -3.500L6 3',null,'#e4e8f4',2.200);ink(q,'M-1 1L-5 10',null,'#1a1438',3.600);oval(q,-5.500,11,1.700,1.700,'#d8def0')})},
  herb:{
    0:artT(28,54,14,32,q=>{ink(q,'M0 18Q2 0 0 -20',null,'#6d472c',5);ink(q,'M0 18Q2 0 0 -20',null,'#d0985c',2.900);gwLeaf(q,0,-18,17,-.75,8,'#c8f2a2','#5fae66');gwLeaf(q,0,-18,17,.75,8,'#d8f8b4','#74c072')}),
    2:artM(31,89,14,63,q=>{ink(q,'M0 21Q3 -10 0 -44Q-3 -58 8 -59Q15 -56 11 -49',null,'#3a2620',5.200);ink(q,'M0 21Q3 -10 0 -44Q-3 -58 8 -59Q15 -56 11 -49',null,'#b08050',3);gwLeaf(q,0,-42,14,-1,4.600,'#b9e4a4','#4a8a62');gwLeaf(q,1,-34,11,1.100,3.800,'#b9e4a4','#4a8a62');oval(q,8,-49.500,3,3,'#d8ffc4')}),
    3:artF(40,108,17,81,q=>{ink(q,'M1 23L0 -40Q-1 -50 -8 -55Q-17 -63 -9 -73Q2 -81 11 -72',null,'#1d2a24',4.800);ink(q,'M1 23L0 -40Q-1 -50 -8 -55Q-17 -63 -9 -73Q2 -81 11 -72',null,'#fbe9c0',2.900);ink(q,'M0 -34V-39M1 14V18',null,GOLDLINE,4);gwLeaf(q,11,-71,10,1.900,3.200,'#8fc49a','#2f6a52');oval(q,1,-64,6,6,'#8fd68a');oval(q,1,-64,5.200,5.200,'#f0ffe0');oval(q,-.8,-66,2,1.700,'#ffffff')})},
  bard:{
    0:artT(49,27,15,14,q=>{ink(q,'M6 -4L24 -9L25.500 -4L7 3Z','#8a5a34',WL,1.300);ink(q,'M23 -11L31 -12 31 -5 25 -3.500Z','#b87a48',WL,1.200);oval(q,0,0,13.500,11.500,'#6d472c');oval(q,0,0,12.200,10.200,'#f0b878');oval(q,2,-1,4,4,'#5c3a28');ink(q,'M-7 -1L25 -8M-7 2L25 -6',null,'#fff4d5',.9);oval(q,-6,-5,2.600,1.800,'#ffffff88')}),
    2:artM(65,35,19,19,q=>{ink(q,'M4 -4L36 -12L38 -7L6 5Z','#5f3826',WL,1.300);ink(q,'M36 -13L43 -17 44 -10 38 -7Z','#5f3826',WL,1.200);oval(q,-1,0,17,14,'#4f2f20');oval(q,-1,0,15.800,12.800,'#d8a05c');oval(q,-1,-1,13.500,10.500,'#c4803f');oval(q,2,-1,5.600,5.600,GOLDLINE);oval(q,2,-1,4.400,4.400,'#33201f');ink(q,'M-11 -3L36 -11M-11 0L37 -9.500M-11 3L37 -8',null,'#fff4d5',.8);ink(q,'M-11 -5V5',null,'#4f2f20',2.600)}),
    3:artF(73,36,21,19,q=>{ink(q,'M4 -3.500L40 -13L42 -8.500L6 4.500Z','#1e1216',WL,1.200);ink(q,'M40 -13.500Q50 -21 50 -11Q47 -5 42 -8Z','#1e1216',WL,1.100);ink(q,'M42 -13Q48 -17 48 -11',null,GOLDLINE,1.200);ink(q,'M14 -6Q8 -15 -5 -14Q-19 -12 -19 1Q-18 14 -4 14.500Q9 14 14 -1Z',grad(q,-15,15,'#7a3446','#3e1424','#1c0810'),WL,1.500);ink(q,'M12 -6Q7 -13 -5 -12.300Q-17.300 -10.500 -17.300 1Q-16.500 12.500 -4 13Q7 12.500 12 -1',null,GOLDLINE,1.300);oval(q,1,-1,5.200,5.200,GOLDLINE);oval(q,1,-1,4,4,'#12060a');ink(q,'M-11 -2.500L41 -12M-11 0L41 -10.700M-11 2.500L42 -9.500',null,'#fff6e0',.8);ink(q,'M-11 -4.500V4.500',null,GOLDLINE,2)})}};
/* 약초꾼의 처음 바구니 */
const GROWPOT=artT(28,24,6,29,q=>{ink(q,'M-3 -21H19Q18 -8 8 -8Q-2 -8 -3 -21Z','#d8a86c',WL,1.4);ink(q,'M-3 -21H19',null,'#f0cc94',2.600);ink(q,'M0 -14H17',null,'#a8763e',1.400);oval(q,5,-24,4.200,4,'#ff9a86');oval(q,12,-23.500,3.600,3.400,'#ffb79c');oval(q,4,-25.500,1.200,1,'#ffffffaa')});
/* 허리의 작은 등불. 1단계 망토부터 달려요 */
const BELTLAMP=fxArt(15,21,7,4,q=>{ink(q,'M0 -2V3',null,'#a8803e',1.300);ink(q,'M-4.500 14L-5 6Q-4 3 0 3Q4 3 5 6L4.500 14Z','#ffd98c','#3a2618',1.200);oval(q,0,9,2.200,4,'#fffbea');ink(q,'M-5 5.500H5M-5 14.500H5',null,GOLDLINE,1.800)});

/* ----- 그리기 ----- */
const gwPut=(g,a)=>g.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);
const gwShine=(g,col,x,y,r,a)=>{if(a<=0)return;const k=g.globalAlpha;g.globalAlpha=a;g.drawImage(glow(col),x-r,y-r,r*2,r*2);g.globalAlpha=k}; // shine과 달리 흐린 정도를 되돌려 놓아요
/* 망토. 처음에는 짧고 둥글고, 갈수록 길고 한 줄로 떨어져요. [뒤로 퍼짐, 땅에서 띄운 높이] */
const CAPE=[[3,25],[7,14],[9,7],[16,2]];
function growCape(g,c,sway,lift){
  const k=LK.c,[w,h]=CAPE[k],X=-15-w+sway,Y=-h-lift,a=LK.a,cl=g.createLinearGradient(-6,-58,-16,-h);
  cl.addColorStop(0,mix(c,'#141d2c',lerp(.34,.66,a)));cl.addColorStop(1,mix(c,'#0a1020',lerp(.52,.86,a)));
  const edge=`C-13 -53 -15 -42 ${-15.5+sway*.35} ${-30+h*.1}C${-17+sway*.6} ${-22+h*.1} ${X+4} ${Y-7} ${X} ${Y}`,hem=k?`Q${X*.55+2} ${Y+(k>1?4:5)-lift*-.4} 2 ${-Math.max(h-1,8)}`:`Q${X+2} ${Y+5} -8 ${Y+3}Q0 ${Y+3} 6 ${Y-1}`;
  path(g,`M-3 -57${edge}${hem}L9 -34L8 -54Z`,cl);
  if(k)path(g,`M-5 -50Q-10 -34 ${-11+sway*.7} ${-h-5}M0 -48Q-3 -30 ${-4+sway*.35} ${-h-7}`,null,'#04080f66',1.4);
  path(g,`M-4 -57${edge}`,null,mix(c,'#fff4dc',lerp(.55,.35,a)),lerp(1.8,1.1,a));
  if(k>1)path(g,`M${X} ${Y}${hem}`,null,GOLDLINE,k>2?1.6:1.3)}
const growBody=(g,e)=>{const a=GROWBODY[e.r]?.[LK.h];if(a)gwPut(g,a)};
function putArm(g,r){gwPut(g,GROWARM[r][LK.w]);if(r==='herb'&&LK.w>2)gwShine(g,'#d8ffb0',1,-64,15,.7*g.globalAlpha)} // 빛나는 무기는 약초꾼의 지팡이 하나뿐이에요
/* 새싹 등. 처음에는 떡잎 두 장과 동그란 빛, 자라면 가는 줄기 끝의 또렷한 빛 하나 */
function growBud(g,e,c,x,y,t){
  const a=LK.a,q=lerp(1,0,clamp(a*2.2,0,1));if(q>.2)for(const s of[-1,1]){g.save();g.translate(lerp(1,x,.6),lerp(-84,y,.5));g.rotate(s*1.05-.15);oval(g,0,-5.5*q,3.1*q,5.6*q,s>0?'#a4e08a':'#7cc874');g.restore()}
  gwShine(g,c,x,y,lerp(19,14,a),.8*g.globalAlpha);if(a>.5)gwShine(g,'#ffe2a0',x,y,9,.7*g.globalAlpha);
  g.fillStyle='#fffdf2';g.beginPath();if(a<.6)g.arc(x,y,lerp(3.9,2.7,a),0,TAU);else g.ellipse(x,y,2,3.6,.2,0,TAU);g.fill()}
/* 눈. 처음에는 크고 동그랗고, 자라면 가늘고 기울어져요 */
function growEyes(g,c,bl){
  const a=LK.a;gwShine(g,c,8,-64.5,11,.35*g.globalAlpha);
  if(a<.4){const r=lerp(1,.72,a/.4);g.fillStyle='#fff8e2';for(const x of[4.3,11.7]){g.beginPath();g.ellipse(x,-64.2,2.25*r,3.5*r*bl,0,0,TAU);g.fill()}if(a<.2)for(const x of[1.4,14.2])oval(g,x,-60.2,1.7,1,'#ff9d8e88');return}
  const y=v=>-64.5+v*bl;path(g,`M4.2 ${y(-2.4)}Q6.6 ${y(-.8)} 6.4 ${y(2.2)}Q3.9 ${y(1.6)} 4.2 ${y(-2.4)}ZM12.6 ${y(-2.2)}Q10.4 ${y(-.8)} 10.4 ${y(2.1)}Q12.7 ${y(1.5)} 12.6 ${y(-2.2)}Z`,'#fff6dc')}

/* ----- 바뀌는 순간: 등불이 부풀고, 빛의 띠가 발끝에서 머리로 지나가며 새 모습이 드러나요 ----- */
const growing=e=>{if(e.x==null||e.gw!=null)return 0;const u=growU();return u>0&&u<1&&lookN(R.d)<lookN(R.d,1)?u:0};
function growHero(g,e,t,u){
  const a=lookN(R.d),b=lookN(R.d,1),k=clamp((u-.3)/.4,0,1),y=lerp(6,-124,k*k*(3-2*k)),half=(gw,y0,y1)=>{g.save();g.beginPath();g.rect(-110,y0,220,y1-y0);g.clip();const r=hero(g,{...e,gw},t);g.restore();return r};
  let r;if(calm)r=hero(g,{...e,gw:u<.5?a:b},t);else if(k<=0)r=hero(g,{...e,gw:a},t);else if(k>=1)r=hero(g,{...e,gw:b},t);else{r=half(a,-170,y);half(b,y,40)}
  const c=COLORS[e.c]||COLORS[0],p=Math.sin(Math.PI*u);g.save();g.globalCompositeOperation='lighter';
  gwShine(g,'#ffe2a0',r.lx,r.ly,20+50*p,.8*p);gwShine(g,c,0,-44,80*p+4,.4*p);
  if(!calm&&k>0&&k<1){g.save();g.translate(0,y+6);g.scale(1,.24);gwShine(g,'#ffe2a0',0,0,74,.95);gwShine(g,'#fff6dc',0,0,44,.9);g.restore();g.strokeStyle='#fff3cc';g.lineWidth=1.8;g.globalAlpha=.9;g.beginPath();g.ellipse(0,y+6,34,6.5,0,0,TAU);g.stroke();g.globalAlpha=1}
  g.restore();
  if(u>.7&&e.grew!==R.ep){e.grew=R.ep;ring(e.x,e.y-40,130,c,.7,6);burst(e.x,e.y-46,'#ffe2a0',e===me?22:10);if(e===me&&me.in)[0,2,4,7].forEach((n,i)=>soon(i*.09,()=>chime(n,.8)))}
  return r}
/* 다음 지역의 모습은 보스 문 앞에서 미리 그려 둬요 (js/warm.js) */
function growParts(d){
  const n=lookN(d,1),k=LOOKS[n],L=[];if(n===lookN(d))return L;
  for(const r of new Set([me,...allies()].map(e=>e.r)))L.push(GROWHEAD[r]?.[k.h],GROWBODY[r]?.[k.h],GROWARM[r]?.[k.w]);return[...L,BELTLAMP].filter(Boolean)}
