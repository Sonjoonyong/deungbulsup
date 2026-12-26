/* ===== 거울로 빛 잇기의 그림 =====
   수정 동굴 방의 배경과 땅, 발판을 그대로 두고(js/art-mini.js) 거울, 빛줄기, 문만 더해요. 수정은 모두 그 방의 붓(prism, cluster)이에요 */
const ICO={gray:.08,dark:'#6a78b0',lit:'#e6ffff'},ICL='#0a1034';
/* 거울 받침: 옛 광부들이 세운 청동 멍에. 두 팔이 고리를 양옆에서 붙들어요. 원점은 고리 가운데, 아래로 받침이 ICE.up만큼 */
const mirrorStand=art2(164,216,82,64,q=>{const m=grad(q,-54,140,'#d6be8c','#85705c','#2f3254'),U=ICE.up;
  for(const[x,h,w,a,c]of[[-34,34,7,-.62,ICEC.mid],[35,30,6,.66,ICEC.near],[-46,20,4.6,-.9,ICEC.pink],[25,42,7,.28,ICEC.near],[-23,40,7,-.24,ICEC.near]])prism(q,x,U+4,h,w,a,c);
  /* 멍에: 밑동에서 갈라져 올라가는 두 팔 */
  for(const s of[-1,1]){const d=`M${s*4} 96C${s*34} 92 ${s*66} 58 ${s*69} 2`;ink(q,d,null,ICL,12);ink(q,d,null,m,8.6);ink(q,`M${s*3} 93C${s*32} 88 ${s*62} 56 ${s*66} 4`,null,s<0?'#f6e4b0bb':'#f6e4b044',1.6);ink(q,`M${s*54} 56l${s*13} 5 ${-s*4} 11 ${-s*12} -7Z`,m,ICL,1.8);
    ink(q,`M${s*69} -13l9 9v9l-9 9-9 -9v-9Z`,m,ICL,2);ink(q,`M${s*69} -8l5 7-5 8-5 -8Z`,'#8fe6ff','#1d3a80',1.4);ink(q,`M${s*69} -8l5 7-5 1Z`,'#f0ffff')}
  ink(q,`M-32 ${U+2}L-25 ${U-10}H25L32 ${U+2}Z`,m,ICL,2.4);ink(q,`M-22 ${U-10}L-17 ${U-18}H17L22 ${U-10}Z`,m,ICL,2);ink(q,`M-8 ${U-18}L-6 98H6L8 ${U-18}Z`,m,ICL,2.2);ink(q,'M-13 104L-10 88H10L13 104L0 112Z',m,ICL,2);ink(q,'M0 90l5 7-5 8-5 -8Z','#8fe6ff','#1d3a80',1.3);ink(q,`M-28 ${U-8}H22M-19 ${U-16}H13`,null,'#f6e4b099',1.4);
  /* 고리: 가는 두 겹에 여덟 눈금 */
  q.lineWidth=9.5;q.strokeStyle=ICL;q.beginPath();q.arc(0,0,55,0,TAU);q.stroke();q.lineWidth=6.6;q.strokeStyle=m;q.stroke();q.lineWidth=1.5;q.strokeStyle='#f6e4b0cc';q.beginPath();q.arc(0,0,57.4,Math.PI*1.02,Math.PI*1.8);q.stroke();q.strokeStyle='#0a103488';q.beginPath();q.arc(0,0,52.6,0,TAU);q.stroke();
  for(let i=0;i<24;i++){const a=i*TAU/24,b=i%3===0;q.lineWidth=b?2.4:1.1;q.strokeStyle=b?'#3a2f48':'#4a3f5899';q.beginPath();q.moveTo(Math.cos(a)*52.4,Math.sin(a)*52.4);q.lineTo(Math.cos(a)*(b?58:56),Math.sin(a)*(b?58:56));q.stroke()}},{gray:.12,dark:'#5f6a98',lit:'#fff0cc'});
/* 거울: 여섯 모로 갈아 낸 긴 수정. 가로로 누운 것이 0도. v=1이면 빛을 받지 못한 흐린 수정 */
const icGlass=[['#f4ffff','#c9f6ff','#79cdf0','#2f6ec0','#1b3c8c','#ffffff','#e2ffff'],['#7d92bc','#6079aa','#465d92','#2b3c70','#1a2452','#a9bbd8','#8fa4c8']].map(([a,b,c,d,e,hi,ed],v)=>art2(120,48,60,24,q=>{const P='M-51 0L-38 -13 -20 -15 20 -15 38 -13 51 0 38 13 20 15 -20 15 -38 13Z';ink(q,P,c,ICL,2.4);
  ink(q,'M-51 0L-38 -13 -20 -15 20 -15 38 -13 34 -6 -34 -6Z',grad(q,-15,-6,a,b));ink(q,'M-34 -6H34L40 0 34 6H-34L-40 0Z',grad(q,-6,6,b,c,d));ink(q,'M-34 6H34L38 13 20 15 -20 15 -38 13Z',grad(q,6,15,d,e));
  ink(q,'M-51 0L-38 -13 -34 -6 -40 0Z',hi+(v?'66':'cc'));ink(q,'M51 0L38 13 34 6 40 0Z',e);ink(q,'M51 0L38 -13 34 -6 40 0Z',c);ink(q,'M-51 0L-38 13 -34 6 -40 0Z',d);
  /* 비스듬히 스치는 반사 */
  q.save();q.clip(new Path2D(P));q.globalAlpha=v?.28:.85;for(const[x,w]of[[-24,9],[-10,3],[14,13],[31,2.4]])ink(q,`M${x+9} -16h${w}L${x+w-9} 16h${-w}Z`,x===14?'#ffffff44':'#ffffff77');q.restore();q.globalAlpha=1;
  ink(q,'M-20 -15L-22 -6M0 -15V-6M20 -15L22 -6M-14 6L-10 15M12 6L10 15',null,v?'#22305c88':'#3f7fc488',1.3);ink(q,'M-34 -6H34M-34 6H34M-51 0H-40M40 0H51',null,ed+(v?'66':'cc'),1.2);
  /* 무지갯빛 모서리 */
  if(!v)for(const[d,c]of[['M-49 1L-38 12 -20 14','#ff9aec'],['M-20 14H4','#ffd98a'],['M4 14H20L38 12 49 1','#8affd0']])ink(q,d,null,c,1.7);
  for(const s of[-1,1])ink(q,`M${s*41} -10L${s*47} -9 ${s*55} 0 ${s*47} 9 ${s*41} 10 ${s*44} 0Z`,v?'#6a604f':'#c4a878',ICL,1.7)},{...ICO,brush:.25}));
/* 빛을 받은 거울에서 갈라져 나오는 무지개. 위아래로 짧게 */
const icPrismArt=fxArt(150,120,75,60,q=>{for(const s of[-1,1])['#ff9aec','#ffc98a','#fff3a8','#9affc0','#8fd8ff','#b9a0ff'].forEach((c,i)=>{const a=(i-2.5)*.13+s*Math.PI/2+.35,l=56,d=q.createRadialGradient(0,0,8,0,0,l);d.addColorStop(0,c+'00');d.addColorStop(.3,c+'99');d.addColorStop(1,c+'00');q.fillStyle=d;q.beginPath();q.moveTo(0,0);q.arc(0,0,l,a-.065,a+.065);q.fill()});shine(q,'#dffcff',0,0,30,.7);ink(q,'M-60 0Q0 -2.500 60 0Q0 2.500 -60 0ZM0 -34Q2 0 0 34Q-2 0 0 -34Z','#ffffffaa')});
/* 빛줄기의 결: 가운데는 희고 가장자리로 갈수록 푸르게, 아래쪽 끝은 옅은 보라로 갈라져요 */
const icRay=fxArt(32,64,16,32,q=>{const d=q.createLinearGradient(0,-32,0,32);for(const[u,c]of[[0,'#4fc8f000'],[.2,'#4fc8f01c'],[.36,'#6fdcff55'],[.44,'#a9f4ffb0'],[.48,'#ffffff'],[.52,'#ffffff'],[.56,'#a9e6ffb0'],[.65,'#8fa0ff5c'],[.82,'#c98aff1c'],[1,'#c98aff00']])d.addColorStop(u,c);q.fillStyle=d;q.fillRect(-16,-32,32,64)});
/* 빛이 나오는 수정과, 빛이 닿을 문 */
const lightWell=art2(180,220,70,110,q=>{const r=rngOf(14);for(const[x,y,h,w,a,c]of[[-46,64,110,18,.9,ICEC.near],[-50,-40,120,17,2.1,ICEC.near],[-40,30,96,15,1.35,ICEC.mid],[-44,-8,104,20,1.62,ICEC.mid],[-46,84,60,11,.6,ICEC.pink]])prism(q,x,y,h,w,a,c);for(const[x,y,h,w,a]of[[-60,96,78,17,.5],[-62,-66,74,16,2.5],[-62,52,64,15,1.1],[-62,-16,66,15,1.9]])prism(q,x,y,h,w,a,ICEC.dark)},ICO);
const ICARCH='M-60 8V-148Q-56 -224 0 -238Q56 -224 60 -148V8Z',ICSTAR=r=>{let d='';for(let i=0;i<16;i++){const a=i*TAU/16-Math.PI/2,l=i%2?r*.42:i%4?r*.72:r;d+=(i?'L':'M')+(Math.cos(a)*l).toFixed(1)+' '+(Math.sin(a)*l-108).toFixed(1)}return d+'Z'},
  /* 문에 새긴 홈: 별에서 문틀로 뻗어 나가요. 빛이 차면 이 길로 흘러요 */
  ICVEIN='M0 -74V6M0 -142V-226M-34 -108H-58M34 -108H58M-24 -84L-46 -58V4M24 -84L46 -58V4M-24 -132L-46 -158V-186M24 -132L46 -158V-186M-23 -40V4M23 -40V4M-24 -176L0 -200 24 -176';
const iceGate=art2(330,370,165,318,q=>{const r=rngOf(27);
  ink(q,'M-74 8V-150Q-70 -240 0 -258Q70 -240 74 -150V8Z','#060a24');
  ink(q,ICARCH,grad(q,-238,8,'#2c4a86','#182c62','#0c1640'));q.save();q.clip(new Path2D(ICARCH));
  /* 두 짝의 문: 갈아 낸 수정판 */
  for(const s of[-1,1]){ink(q,`M${s*3} 8V-240H${s*60}V8Z`,s<0?'#ffffff0c':'#0000001c');for(const[y,h,c]of[[-222,50,'#5f92d033'],[-168,44,'#8fc4f02c'],[-56,58,'#6fa4e033']])ink(q,`M${s*8} ${y}L${s*52} ${y+8}V${y+h}L${s*8} ${y+h-6}Z`,c,'#8fc4f04a',1.4);ink(q,`M${s*12} -52L${s*48} 0V-50Z`,'#a9dcff1c');ink(q,`M${s*12} -216L${s*48} -178V-210Z`,'#a9dcff24')}
  ink(q,'M0 -240V8',null,'#050a22',4.4);ink(q,'M2.500 -240V8',null,'#8fc4f055',1.2);q.restore();
  ink(q,ICVEIN,null,'#070d2c',6);ink(q,ICVEIN,null,'#35609f',2);
  for(let i=0;i<17;i++){const u=i/16,a=Math.PI*(1.06+u*.88),low=u<.16||u>.84,x=low?(u<.5?-1:1)*76:Math.cos(a)*76,y=low?-(u<.5?u:1-u)/.16*140-6:-158+Math.sin(a)*96;q.save();q.translate(x,y);q.rotate(low?(u<.5?-1.2:1.2)+(r()-.5)*.5:a+Math.PI/2+(r()-.5)*.4);const h=34+r()*30;prism(q,0,8,h,h*.2+2,0,i%5===2?ICEC.pink:i%2?ICEC.near:ICEC.mid);q.restore()}
  /* 문틀: 청동 테와 이음돌 */
  ink(q,'M-65 8V-149Q-61 -230 0 -245Q61 -230 65 -149V8',null,ICL,12);ink(q,'M-65 8V-149Q-61 -230 0 -245Q61 -230 65 -149V8',null,grad(q,-245,8,'#d0b98a','#7a6a62','#34375c'),8);ink(q,'M-67.500 4V-149Q-63 -232 0 -247.500',null,'#f6e4b0aa',1.5);
  for(const[x,y,a]of[[-65,-20,0],[-65,-84,0],[65,-20,0],[65,-84,0],[-60,-172,.2],[60,-172,-.2],[-36,-222,.9],[36,-222,-.9]]){q.save();q.translate(x,y);q.rotate(a);ink(q,'M-8 -6H8V6H-8Z','#a08e74',ICL,1.6);ink(q,'M0 -4l4 4-4 4-4 -4Z','#8fe6ff');q.restore()}ink(q,'M-13 -238L0 -262 13 -238 0 -226Z','#d0b98a',ICL,2);ink(q,'M-6 -240L0 -253 6 -240 0 -233Z','#a9f0ff','#1d3a80',1.4);
  for(const s of[-1,1])cluster(q,s*82,8,92,rngOf(50+s),ICEC.near,5);
  /* 문 가운데의 잠긴 별 */
  oval(q,0,-108,40,40,ICL);oval(q,0,-108,37.500,37.500,'#a08e74');oval(q,0,-108,33,33,'#0a1238');for(let i=0;i<8;i++){const a=(i+.5)*TAU/8;oval(q,Math.cos(a)*35.300,Math.sin(a)*35.300-108,1.500,1.500,'#f0dca8')}ink(q,ICSTAR(29),'#24468c','#6fa4e0',1.8);ink(q,ICSTAR(15),'#3f6cb8')},ICO);
/* 빛이 차오른 별과 홈. 차오르는 만큼 진하게 겹쳐요 */
const icVein=fxArt(104,164,52,154,q=>{q.scale(.6,.6);shine(q,'#8fe6ff',0,-108,80,.8);ink(q,ICVEIN,null,'#4fc8f066',8);ink(q,ICVEIN,null,'#bff6ffdd',2.6);ink(q,ICSTAR(30),'#bff6ff');ink(q,ICSTAR(17),'#ffffff');shine(q,'#ffffff',0,-108,34,1)});
const gateGlow=fxArt(180,280,90,268,q=>{const d=q.createLinearGradient(0,-240,0,8);d.addColorStop(0,'#bff6ff');d.addColorStop(.5,'#8fe6ff');d.addColorStop(1,'#e6ffff');q.globalAlpha=.8;ink(q,ICARCH,d);q.globalAlpha=1;shine(q,'#ffffff',0,-108,86,1);['#ff9aec33','#fff3a844','#ffffff55','#9affd044','#8fb8ff33'].forEach((c,k)=>{const i=k-2;ink(q,`M${i*20-4} -${190-Math.abs(i)*20}L${i*22-8} 4H${i*22+8}L${i*20+4} -${190-Math.abs(i)*20}Z`,c)})});
/* 문이 열리는 순간 별에서 터져 나오는 빛살 */
const icFlare=fxArt(180,180,90,90,q=>{q.scale(.6,.6);for(let i=0;i<16;i++){q.save();q.rotate(i*TAU/16+.1);const l=i%2?96:146,d=q.createLinearGradient(20,0,l,0),c=['#ffffff','#a9f4ff','#ffc4f4','#fff0b8'][i%4];d.addColorStop(0,c+'cc');d.addColorStop(1,c+'00');ink(q,`M14 -7L${l} 0L14 7Z`,d);q.restore()}shine(q,'#dffcff',0,0,110,.9)});
/* 떨어지는 천장 수정 */
const icFang=[0,1].map(v=>art2(64,120,32,104,q=>{prism(q,v?5:-5,-92,74,9,v?.12:-.12,ICEC.near,1);prism(q,0,-96,92,13,0,v?ICEC.dark:ICEC.near,1);prism(q,9,-94,46,7,.16,ICEC.pink,1);for(const[x,h,a]of[[-8,10,-.5],[0,14,.1],[8,9,.5]])prism(q,x,-94,h,5,a,ICEC.near)},ICO));
/* 천장 수정이 떨어지며 끌고 오는 서리와, 땅에 부딪혀 피어오르는 서리 */
const icFrost=fxArt(70,190,35,176,q=>{const d=q.createLinearGradient(0,0,0,-170);d.addColorStop(0,'#dffcff99');d.addColorStop(1,'#8fdcff00');ink(q,'M-15 0Q-9 -90 0 -172Q9 -90 15 0Q0 12 -15 0Z',d);const r=rngOf(9);for(let i=0;i<26;i++){const u=r();q.globalAlpha=(1-u)*.9;oval(q,(r()-.5)*(34-u*20),-u*160,.8+r()*1.6,.8+r()*1.6,'#f4ffff')}q.globalAlpha=1});
/* 좁혀 오는 어둠의 끝: 검은 수정이 안쪽으로 자라 들어와요. 아래가 화면 가장자리 */
const icDarkRow=art2(315,90,157.5,85.5,q=>{q.scale(.75,.75);const r=rngOf(66),c=['#1a2250','#0b1030','#04061a','#3a4a90'],v=['#2a1c50','#140c34','#07041a','#5f48a0'];for(let k=0;k<2;k++)for(let i=0;i<17;i++){const x=-210+(i+.5)*420/17+(r()-.5)*14,h=(k?34:58)+r()*(k?26:46);prism(q,x,12,h,h*.15+4,(r()-.5)*.7,i%4===1?v:c)}ink(q,'M-210 -4H210V8H-210Z','#04061a')},{gray:.05,dark:'#39406c',lit:'#8fa0e0',brush:.15});
function icNightEdge(u,L,T,w,h){if(u<=0||trim>1)return;const sway=calm?0:Math.sin(now()*.8)*4,z=.5+.3*u,put=(x,y,a,len,k=1)=>{g.save();g.translate(x,y);g.rotate(a);const n=Math.ceil(len/400);for(let i=0;i<n;i++)g.drawImage(icDarkRow.c,-len/2+i*len/n-8,-114*z*k,len/n+16,120*z*k);g.restore()},o=lerp(70,0,u)+sway;put(L-o,T+h/2,Math.PI/2,h);put(L+w+o,T+h/2,-Math.PI/2,h);put(L+w/2,T-o,Math.PI,w,.72)}
const ICEBAKE=()=>[mirrorStand,...icGlass,icPrismArt,icRay,lightWell,iceGate,icVein,gateGlow,icFlare,...icFang,icFrost,icDarkRow,trapArt,beadArt];
/* 땅에서 볼 때: 둘레에서 어둠이 좁혀 와요 */
function floodIce(n,L,T){const m=mini,u=bdFlood(m);if(m.ph===0){if(!miniArt?.strip||miniArt.ep!==R.ep)miniStrip();else ICEBAKE().find(a=>!a.used&&a.c)}if(u<=0)return;g.save();icDark(L+vw/2,T+vh*.55,Math.hypot(vw,vh)*.62*(1-u),Math.hypot(vw,vh),Math.min(1,u*3),L,T,vw,vh);icNightEdge(clamp(u*1.3,0,1),L,T,vw,vh);g.restore()}
/* 둥글게 좁혀 오는 어둠. r=밝은 곳의 반지름 */
function icDark(x,y,r,R1,a,L,T,w,h){const d=g.createRadialGradient(x,y,Math.max(0,r*.7),x,y,Math.max(30,r+R1*.24));d.addColorStop(0,'#02030f00');d.addColorStop(.5,'#02030f88');d.addColorStop(1,'#02030ff4');g.globalAlpha=a;g.fillStyle=d;g.fillRect(L-10,T-10,w+20,h+20);g.globalAlpha=1}
/* 빛줄기 한 토막: 구워 둔 결을 길게 늘여 써요 */
function icBeam(x0,y0,x1,y1,a,t,lit){const l=Math.hypot(x1-x0,y1-y0),fl=calm?1:.93+.07*Math.sin(t*9),k=.92+(calm?0:.08*Math.sin(t*5.3+x0));
  g.save();g.globalCompositeOperation='lighter';g.translate(x0,y0);g.rotate(Math.atan2(y1-y0,x1-x0));g.globalAlpha=a*fl;g.drawImage(icRay.c,-3,-26*k,l+6,52*k);g.globalAlpha=a*.5*fl;g.drawImage(icRay.c,-3,-9,l+6,18);
  /* 빛 속에 떠도는 가루와, 빛을 타고 흘러가는 밝은 마디 */
  if(trim<2){const n=Math.round(l/(trim?90:46));for(let i=0;i<n;i++){const u=(i+.5+Math.sin(i*5.1)*.4)/n,s=Math.sin(t*.9+i*2.7);shine(g,i%5===3?'#ffc4f4':'#dffcff',u*l,Math.sin(i*7+t*.6)*11,3.4+1.8*s,a*(.45+.4*s))}
    if(!calm)for(let i=0;i<Math.round(l/160);i++){const u=(t*.7+i*.37)%1;g.globalAlpha=a*.8*Math.sin(u*Math.PI);g.drawImage(icRay.c,u*l-26,-6,52,12)}}
  g.restore();g.globalAlpha=1;
  const n=Math.max(1,Math.round(l/130));for(let i=0;i<=n;i++)lit(lerp(x0,x1,i/n),lerp(y0,y1,i/n),92,'#8ff2ff',.62*a)}
/* 빛이 부딪힌 자리의 잔 반짝임 */
function icSpark(x,y,t,k=1){if(trim>1)return;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const u=calm?.4:(t*(.8+i*.07)+i*.173)%1,a=i*2.4+Math.floor(t*(.8+i*.07)+i*.173)*1.7,r=10+u*34;shine(g,['#ffffff','#ff9aec','#8ff6ff','#fff0b8'][i%4],x+Math.cos(a)*r,y+Math.sin(a)*r+u*u*16,5*(1-u)+2,k*(1-u))}g.restore()}
const icNear=X=>clamp(1-(Math.abs(X)-350)/300,0,1);
function drawIce(t,dt){const m=mini,v=icView(m),n=now(),kA=icK(m),tc=icTc(m),done=icDone(m),lim=icLimit(m,kA),left=m.ph===1&&!done?clamp(1-tc/lim,0,1):1,rooms=[Math.floor(v),Math.ceil(v)].filter((k,i,A)=>!i||k!==A[0]);t=calm?0:t;const way=v*1000;
  const solved=k=>m.ph===3||icBase(m)+m.sol.length>k||k<icBase(m);
  miniRoom(t,dt,{way:way*.8,gy:ICE.floor,veil:'#03051a',dim:lerp(.62,1,Math.min(1,left*1.6)),
    back:(n,lights)=>{for(const[i,x]of[-250,330,760,1290,1700,2310].entries()){const X=x-way;if(!onView(X,140))continue;const a=PROPS[6][i%2];g.save();g.translate(W/2+X,ICE.floor-496);g.scale(.8,.8);g.globalAlpha=.75;put2(a);g.globalAlpha=1;PROPGLOW[6]({x:X,a},n,a===PROPS[6][0]);g.restore();lights.push([W/2+X,ICE.floor-590,130,'#8ff6ff',.35])}
      /* 문은 땅보다 먼저 그려서 밑동이 땅에 묻혀요. 옆 굴의 수정은 가까워질 때 나타나요 */
      onBoard(lights,lit=>{for(const k of rooms){const o=m.rooms[k],X=(k-v)*1000,ok=solved(k),al=icNear(X);if(al>0){g.globalAlpha=al;putAt(lightWell,ICE.src+X,o.src[1]);g.globalAlpha=1;shine(g,'#dffcff',ICE.src+X+34,o.src[1],60,.8*al);lit(ICE.src+X+30,o.src[1],190,'#9ff6ff',.9*al)}
          const gx=ICE.door[0]+X,go=ok?1:k===kA?clamp(m.go/ICE.open[k],0,1)*.8:0;putAt(iceGate,gx,ICE.floor+4);if(go){const u=ok?1:go/.8,since=ok&&m.ph===1&&k===icBase(m)+m.sol.length-1?m.at-m.sol.at(-1):9;g.globalAlpha=ok?clamp(since*3,0,1):u*.16;putAt(gateGlow,gx,ICE.floor+4);g.globalAlpha=.25+.75*u;if(!ok||since<.5)putAt(icVein,gx,ICE.floor+4,1/.6);g.globalAlpha=1;
            if(since<1.1&&!calm){const w=since/1.1;g.save();g.globalCompositeOperation='lighter';g.translate(gx,ICE.floor-104);g.globalAlpha=(1-w)**1.3;g.rotate(w*.5);const z=1+2.8*ease(w);g.scale(z,z);put2(icFlare);g.restore();g.globalAlpha=1;for(let i=0;i<10;i++){const a=i*TAU/10+.3,d=30+190*ease(w);shine(g,i%3?'#dffcff':'#ffc4f4',gx+Math.cos(a)*d,ICE.floor-104+Math.sin(a)*d*.8+w*w*70,9*(1-w)+3,1-w)}}lit(gx,ICE.door[1],300*go*(since<1.1?1.5-.5*since:1),'#bff6ff',go)}if(go<1){const u=go/.8;g.save();g.lineCap='round';g.globalCompositeOperation='lighter';for(const[w,a]of[[9,.25],[3,1]]){g.globalAlpha=a;g.lineWidth=w;g.strokeStyle='#dffcff';g.beginPath();g.arc(gx,ICE.floor-104,41,-Math.PI/2,-Math.PI/2+TAU*u);if(u>.01)g.stroke()}g.restore()}if(!go){shine(g,'#4f86d0',gx,ICE.door[1],34,.5);lit(gx,ICE.door[1],110,'#6f9ff0',.5)}}});miniGround(ICE.floor,way);for(const k of rooms)m.rooms[k].A.forEach(([x,y,w],i)=>miniPlat(x+(k-v)*1000,y,w,'b',i%3))},
    body(n,lights){onBoard(lights,lit=>{for(const k of rooms){const o=m.rooms[k],X=(k-v)*1000,ok=solved(k),N=ok?o.N:icLit(m,k);
          o.M.forEach((q,i)=>{const[px,py]=q.p,rot=ok?0:icRot(m,k,i,k===kA?tc:-1),since=k===kA&&m.turnAt?n-m.turnAt[i]:9,ez=since<.22&&!calm?(1-since/.22)**2:0;putAt(mirrorStand,px+X,py);
            /* 고리의 금빛 홈: 거울이 여기에 맞으면 돼요 */
            g.save();g.translate(px+X,py);g.rotate(q.ok);for(const s of[-1,1]){g.fillStyle=rot?'#ffd98a':'#fff6d0';g.beginPath();g.moveTo(s*62,0);g.lineTo(s*50,-6);g.lineTo(s*50,6);g.fill();shine(g,'#ffcf7a',s*56,0,rot?14:24,rot?.6+.2*Math.sin(t*3+i):1)}
            g.rotate((rot-ez*(rot?1:1))*Math.PI/4);put2(icGlass[rot?1:0]);if(!rot){if(i<N){g.globalCompositeOperation='lighter';g.globalAlpha=.8+(calm?0:.2*Math.sin(t*4+i));put2(icPrismArt);g.globalAlpha=1}else shine(g,'#dffcff',0,0,40,.4)}g.restore();if(i<N&&k===kA)icSpark(px+X,py,t+i*.3);if(ez>0)shine(g,'#ffe2a0',px+X,py,80,ez*.8);
            lit(px+X,py,rot?105:i<N?185:140,rot?'#7f9ce0':'#bff6ff',rot?.4:i<N?.62:.5);if(i<N)lit(px+X,q.y+14,120,i%2?'#ffb8f4':'#8ff6ff',.6);
            /* 밟는 자리 */
            const Y=q.y,near=fighters().some(e=>!e.bub&&Math.abs(mnX(e)-px)<46&&Math.abs(mnY(e)-Y)<60);if(rot&&!ok){g.strokeStyle='#ffe2a0';g.lineWidth=near?2.4:1.5;g.globalAlpha=near?.95:.5;g.beginPath();g.ellipse(px+X,Y-1,40,5,0,0,TAU);g.stroke();g.globalAlpha=1}});
          /* 빛: 맞은 거울까지 꺾여 가고, 어긋난 거울에서는 엉뚱한 곳으로 */
          if(icNear(X)<.5)continue;let a=[o.src[0]+34+X,o.src[1]];for(let i=0;i<=N&&i<o.N;i++){const b=[o.M[i].p[0]+X,o.M[i].p[1]];icBeam(...a,...b,1,t,lit);a=b}
          if(N===o.N)icBeam(...a,ICE.door[0]+X,ICE.door[1],1,t,lit);else{const q=o.M[N],th=q.ok+icRot(m,k,N,k===kA?tc:-1)*Math.PI/4,out=2*th-q.in,c=Math.cos(out),s=Math.sin(out),l=Math.min(c>0?(490-q.p[0])/c:c<0?(-490-q.p[0])/c:1e9,s>0?(ICE.floor-q.p[1])/s:s<0?(-10-q.p[1])/s:1e9,520);icBeam(...a,a[0]+c*l,a[1]+s*l,.55,t,lit);shine(g,'#bff6ff',a[0]+c*l,a[1]+s*l,34,.7);icSpark(a[0]+c*l,a[1]+s*l,t,.6);lit(a[0]+c*l,a[1]+s*l,120,'#9ff6ff',.6)}
          if(k!==kA||ok||tc<0)continue;
          /* 떨어지는 수정 */
          o.K.forEach(([T,x],i)=>{const top=MV.y0+88,u=(tc-T+ICE.fall)/ICE.fall,Y=icLand(o,x);if(tc<T-ICE.warn||tc>T+.5)return;if(u<0){const j=Math.sin(t*60)*1.6;putAt(icFang[i%2],x+j,top-Math.max(0,-u-.9)*60);for(let z=0;z<4;z++){const w=(t*1.7+z*.25)%1;oval(g,x+(z-1.5)*9,top-10+w*w*260,1.8,2.6,'#a9d8f4')}}else if(u<1){const y=lerp(top,Y+4,u*u);g.globalAlpha=Math.min(1,u*2);putAt(icFrost,x,y-40);g.globalAlpha=1;putAt(icFang[i%2],x,y);lit(x,y-40,90,'#bff6ff',.6)}
            else{const w=(tc-T)/.5;if(w<1){for(let z=0;z<4;z++)shine(g,'#cfefff',x+(z-1.5)*(16+w*46),Y-8-w*10,26+w*22,.5*(1-w));g.strokeStyle='#dffcff';g.lineWidth=2;g.globalAlpha=.7*(1-w);g.beginPath();g.ellipse(x,Y-1,14+w*62,2+w*8,0,0,TAU);g.stroke()}for(let z=0;z<9;z++){const an=-.3-z*.32,d=18+ease(w)*(62+z%3*26);g.globalAlpha=1-w*w;g.save();g.translate(x+Math.cos(an)*d,Y-8+Math.sin(an)*d*.7+w*w*56);g.rotate(z+w*7);const k=.7+z%3*.35;g.scale(k,k);ink(g,'M-4 7L-5 -5 0 -13 5 -5 4 7Z',z%4===3?'#d77fd8':z%2?'#8fdcec':'#5f86c4');ink(g,'M-4 7L-5 -5 0 -13 0 7Z','#e6ffff88');g.restore()}g.globalAlpha=1}})}});
      miniGems(m,lights)},
    /* 어둠: 남은 시간만큼 좁아지고, 끝에는 무언가의 눈이 비쳐요 */
    wash(n){if(m.ph!==1&&m.ph!==2)return;const x=W/2+20,y=-230,R1=640,r=m.ph===2?0:lerp(120,620,left**.8);icDark(x,y,r,R1,m.ph===2?.9:clamp((1-left)*2.4,0,1),MV.L,MV.T,vw,vh);icNightEdge(m.ph===2?1:clamp((1-left)*1.25-.12,0,1),MV.L,MV.T,vw,vh);
      if(left<.5&&m.ph===1&&!done){const a=clamp((.5-left)*3,0,1);for(const[i,[X,Y]]of[[-452,120],[455,150],[-420,330],[-250,40],[300,36]].entries()){const b=Math.sin(n*.9+i*2.1)>-.75?1:.1;for(const s of[-1,1])for(const z of[0,1]){shine(g,'#8ff6ff',W/2+X+s*(7+z*7),Y-500-z*5,8-z*2,a*b*.9);oval(g,W/2+X+s*(7+z*7),Y-500-z*5,2.4-z*.7,1.7*b,'#dffcff')}}}},
    over:(n,lights)=>onBoard(lights,()=>{if(m.ph!==1||done||tc<0)return;const o=m.rooms[kA];for(const[T,x]of o.K){if(tc<T-ICE.warn||tc>T)continue;const u=clamp((tc-T+ICE.warn)/ICE.warn,0,1),Y=icLand(o,x),a=.4+.55*u;g.save();g.setLineDash([9,9]);hazLine(x,MV.y0+112,x,Y-14,a*.7,1.4);g.restore();miniEdgeRed(()=>g.ellipse(x,Y-1,30,5,0,0,TAU),a,1.6);miniEdgeRed(()=>g.ellipse(x,Y-1,30*(1-u)+4,5*(1-u)+1,0,0,TAU),a,1.2)}})})}
