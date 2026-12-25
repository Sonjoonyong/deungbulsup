/* ===== 직업 옷차림 =====
   망토 색은 사람마다, 모자와 어깨 장식은 직업마다 달라요. 멀리서 윤곽만 봐도 직업을 알 수 있게요.
   back은 망토 뒤, front는 얼굴 다음, 새싹 등보다 먼저 그려요. 얼굴 가운데는 (8,-46)이에요. */
const WL='#0a2f38';
const WEAR={
  guard:{back:art2(70,40,36,58,q=>{ink(q,'M-24 -46Q-34 -40 -30 -26L-16 -28Q-12 -40 -16 -50Z',grad(q,-50,-26,'#e8fbff','#5fa9c0','#1f5a74'),WL,2)}),
    front:art2(80,70,34,80,q=>{ink(q,'M-14 -46C-18 -66 -4 -74 6 -73C20 -72 27 -60 25 -47Q16 -61 6 -60Q-6 -59 -14 -46Z',grad(q,-73,-46,'#f2feff','#79bdd0','#2a6a84'),WL,2);ink(q,'M4 -73Q6 -62 8 -59',null,'#ffd569',3.4);ink(q,'M-11 -50Q-4 -62 7 -61Q18 -61 23 -51',null,'#ffe9a8',1.6);
      ink(q,'M-24 -30Q-26 -44 -13 -43Q-4 -40 -5 -28Q-14 -22 -24 -30Z',grad(q,-44,-24,'#f2feff','#79bdd0','#2a6a84'),WL,2);ink(q,'M-21 -31Q-13 -26 -7 -30',null,'#ffd569',2.2)})},
  stone:{back:art2(70,50,40,66,q=>{ink(q,'M-34 -36L-32 -54 -18 -61 -6 -52 -8 -34Z',grad(q,-61,-34,'#c3d2c4','#6f8f86','#34565a'),WL,2.2)}),
    front:art2(90,70,40,80,q=>{ink(q,'M-14 -48L-15 -62 -4 -72 12 -72 24 -62 24 -50 14 -60 0 -60Z',grad(q,-72,-48,'#d6e0cc','#8aa595','#4a6f6e'),WL,2.2);ink(q,'M-13 -60L-24 -70 -16 -74 -5 -70ZM22 -62L32 -73 24 -76 13 -71Z','#b9c9b4',WL,2);ink(q,'M-4 -71L0 -60M12 -71L14 -61',null,'#4a6f6e',1.8);
      ink(q,'M-33 -30L-31 -45 -18 -50 -6 -42 -7 -27 -20 -23Z',grad(q,-50,-23,'#d6e0cc','#8aa595','#4a6f6e'),WL,2.2);ink(q,'M-31 -45L-20 -37 -7 -42M-20 -37L-20 -24',null,'#4a6f6e',1.8);for(const[x,y,w]of[[-24,-47,8],[-15,-46,7],[2,-71,8],[-6,-69,6]]){oval(q,x,y,w,3.4,'#2f8f6a');oval(q,x-1,y-1.4,w*.6,1.8,'#a5e08c')}})},
  hunter:{back:art2(60,70,40,84,q=>{q.save();q.translate(-17,-36);q.rotate(-.42);for(const[x,c]of[[-5,'#ff9477'],[0,'#fff2c4'],[5,'#8fe6bd']]){ink(q,`M${x} -14V-34`,null,'#e9c79a',2);ink(q,`M${x-3.4} -28L${x} -38 ${x+3.4} -28 ${x} -24Z`,c,WL,1.2)}ink(q,'M-9 -16H9L7 18Q0 22 -7 18Z',grad(q,-16,20,'#b9784a','#6a3f30'),WL,2);ink(q,'M-9 -10H9M-8 10H8',null,'#ffd98a',2);q.restore()}),
    front:art2(90,60,48,86,q=>{ink(q,'M-32 -72Q-12 -80 8 -78Q24 -74 27 -56Q34 -54 36 -49Q14 -62 -14 -50Q-16 -62 -32 -72Z',grad(q,-80,-50,'#8fdc96','#3f9a6c','#1f5f50'),WL,2);ink(q,'M-13 -53Q8 -66 28 -55',null,'#ffd98a',2.6);ink(q,'M-6 -62Q-22 -66 -30 -84Q-10 -84 -2 -64Z','#ff8a6a',WL,1.6);ink(q,'M-5 -64Q-16 -70 -24 -80',null,'#ffe0c4',1.4)})},
  shade:{back:null,front:art2(80,60,34,82,q=>{ink(q,'M-14 -46C-18 -64 -8 -70 -10 -82Q0 -74 8 -73Q20 -72 25 -80Q29 -62 25 -46Q18 -60 7 -59Q-6 -59 -14 -46Z',grad(q,-82,-46,'#8a78d6','#4a3a94','#241a58'),WL,2);ink(q,'M-8 -76Q-6 -70 -4 -68M23 -74Q21 -70 19 -68',null,'#d0c0ff',1.8);
      ink(q,'M-5 -42Q8 -34 22 -42Q22 -30 9 -29Q-5 -31 -5 -42Z',grad(q,-42,-29,'#6a56b8','#33246e'),WL,1.8);ink(q,'M10 -70A7 7 0 1 0 14 -60A5.500 5.500 0 1 1 10 -70Z','#fff2c4')})},
  herb:{back:null,front:art2(100,60,46,86,q=>{ink(q,'M-34 -53Q-14 -60 -8 -72Q6 -84 20 -72Q26 -60 44 -55Q26 -48 6 -50Q-18 -46 -34 -53Z',grad(q,-80,-48,'#fff0b8','#e0b05e','#9a6a3a'),WL,2.2);ink(q,'M-10 -65Q6 -58 23 -65',null,'#5cc48a',4);ink(q,'M-28 -53Q6 -46 38 -55M-2 -76Q6 -80 14 -76',null,'#fff8dc',1.4);
      for(const[x,y,c]of[[-9,-64,'#ff9fb8'],[1,-60,'#fff6e0']]){for(let i=0;i<5;i++){const a=i*TAU/5;oval(q,x+Math.cos(a)*4,y+Math.sin(a)*4,3.2,3.2,c)}oval(q,x,y,2.5,2.5,'#ffc452')}})},
  bard:{back:null,front:art2(90,60,42,88,q=>{ink(q,'M-20 -57C-32 -74 -10 -84 8 -80C26 -78 32 -66 24 -56Q8 -65 -14 -51Z',grad(q,-84,-52,'#ff9aa8','#d9486e','#8a2450'),WL,2.2);ink(q,'M-15 -53Q6 -66 24 -57',null,'#ffd98a',3);ink(q,'M-14 -62Q-34 -70 -38 -86Q-18 -86 -10 -66Z','#9fe8ff',WL,1.6);ink(q,'M-13 -65Q-26 -72 -33 -82',null,'#ffffff',1.4);
      ink(q,'M-18 -32Q0 -22 20 -31L18 -24Q2 -16 -17 -24Z','#ffd98a',WL,1.6);for(const x of[-11,-2,7])ink(q,`M${x} -28l3 6`,null,'#d9486e',3)})}};
/* 달그림자의 긴 목도리. 달리거나 돌진하면 길게 흩날려요 */
function scarf(g,e,t,run){const s=(calm?0:Math.sin(t*7+(e.seed||0)))*4,L=26+run*22+(e.dash>0?20:0),up=clamp((e.vy||0)/50,-12,16);for(const[d,c]of[[8,'#5b3fc4'],[0,'#a98bff']]){ink(g,`M-6 -36Q${-20-L*.3} ${-42+s-up*.4+d} ${-16-L} ${-34-s+d-up}L${-22-L} ${-26-s+d-up}Q${-20-L*.3} ${-32+s+d-up*.3} -6 ${-28+d*.3}Z`,c,WL,1.6)}}
const wear=(g,e,part,t,run)=>{if(OVERME&&part==='back')return;if(part==='back'&&e.r==='shade')scarf(g,e,t,run);const a=LK.h?foldArt(e.r,part):WEAR[e.r]?.[part];if(!a)return;
  const k=part==='back'&&LK.h>1&&LK.k<=.5?1-LK.k*1.2:1;if(k<1){g.save();g.scale(k,k)}g.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);if(k<1)g.restore()};
