/* ===== 특별한 방의 그림: 지키는 등불, 쉼터, 샘 =====
   움직이지 않는 조각은 한 번만 그려 두고, 불꽃과 물만 매번 그려요. 규칙은 없어요. */
const rockAt=(q,x,y,w,h,c='#5c7385',d='#2a3c50')=>{ink(q,`M${x-w} ${y}Q${x-w*1.05} ${y-h*.7} ${x-w*.35} ${y-h}Q${x+w*.5} ${y-h*1.08} ${x+w} ${y-h*.4}L${x+w*.96} ${y}Z`,grad(q,y-h,y,'#9fb6b8',c,d),'#14202e',2);ink(q,`M${x-w*.6} ${y-h*.62}Q${x-w*.2} ${y-h*.9} ${x+w*.35} ${y-h*.86}`,null,'#ffffff55',2)};
const mossOn=(q,x,y,w)=>{for(let i=0;i<7;i++)oval(q,x-w+i*w/3,y+Math.sin(i*2.3)*2,w*.24,4.5+(i%3),i%2?'#5cc48a':'#3f9f74')};
/* 등불 기둥: 돌 받침과 팔 둘이 큰 등불을 감싸요. 등불 가운데는 바닥에서 112 위 */
const shrineArt=art2(150,200,75,188,q=>{
  for(const[w,y,h]of[[52,4,13],[40,-8,12],[28,-19,12]])ink(q,`M${-w} ${y}L${-w+4} ${y-h}H${w-4}L${w} ${y}Z`,grad(q,y-h,y,'#a8bdb4','#5d7d7c','#35524f'),'#122a30',2);
  ink(q,'M-13 -30L-9 -72H9L13 -30Z',grad(q,-72,-30,'#86a39c','#46686a'),'#122a30',2);ink(q,'M0 -62l7 10-7 10-7-10Z','#ffd98a','#7a5426',1.5);
  for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M4 -72C34 -76 46 -98 42 -122C39 -142 24 -156 6 -160',null,'#122a30',11);ink(q,'M4 -72C34 -76 46 -98 42 -122C39 -142 24 -156 6 -160',null,'#6f9190',6);ink(q,'M42 -122Q58 -126 56 -140Q46 -138 41 -128Z','#6f9190','#122a30',1.8);ink(q,'M8 -73C32 -77 42 -98 39 -120',null,'#d3e6d955',2);q.restore()}
  ink(q,'M-30 -158Q-14 -164 0 -182Q14 -164 30 -158Q0 -148 -30 -158Z',grad(q,-182,-152,'#8fb0a6','#3f6263'),'#122a30',2.2);oval(q,0,-181,4,5,'#ffd98a');
  mossOn(q,-34,-9,14);mossOn(q,20,-20,9);mossOn(q,-14,-162,10);
  ink(q,'M38 -108Q52 -96 47 -78Q55 -66 48 -52',null,'#3f9f74',2.4);for(const[x,y]of[[47,-92],[50,-70],[49,-54]])oval(q,x,y,5,3,'#7bd6a0',.6)});
/* k: 불의 세기 0~1. 약해지면 작아지고 흔들려요 */
function lampPost(x,y,k,n,off){const t=calm?0:n,z=k<.35?Math.sin(t*23)*.12:0;g.save();g.translate(x,y);if(!off)shine(g,k<.35?'#ff8a4a':'#ffc270',0,-112,46+62*k,.55+.4*k);put2(shrineArt);g.save();g.translate(0,-114);g.rotate(calm?0:Math.sin(t*1.7+x)*.05);g.scale(2.1,2.1);g.globalAlpha=off?.3:Math.max(.35,.45+.55*k);g.drawImage(lanternArt,-11,-16,22,32);g.restore();
  if(!off){g.globalCompositeOperation='lighter';shine(g,'#ffd98a',0,-112,(20+16*k)*(1+z),.5+.4*k);g.globalCompositeOperation='source-over';if(!calm&&k>.35)for(let i=0;i<4;i++){const u=(n*.35+i/4)%1;g.globalAlpha=Math.sin(u*Math.PI)*.9;oval(g,Math.sin(i*2.1+u*4)*26,-100-u*76,2.2,2.2,'#ffe6a8')}g.globalAlpha=1}g.restore()}
/* 쉼터 */
const tentArt=art2(230,170,115,160,q=>{
  ink(q,'M-96 4L-14 -138L20 -132L100 2Z',grad(q,-138,4,'#f0c98a','#c9804f','#7a3f3c'),'#2a1822',2.6);
  ink(q,'M-14 -138L-52 4H26Z',grad(q,-138,4,'#5a2f3a','#2a1626'),'#2a1822',2);ink(q,'M-14 -138L-52 4H-78Z',grad(q,-138,4,'#ffe2ac','#d89a62'),'#2a1822',2);ink(q,'M-14 -138L26 4H44Q24 -60 -14 -138Z',grad(q,-138,4,'#ffd99a','#b8704a'),'#2a1822',2);
  oval(q,-14,-3,30,7,'#7a5a86');oval(q,-16,-8,24,6,'#a98bb8');
  for(const[x,y]of[[54,-52],[76,-26],[46,-22]])ink(q,`M${x} ${y-8}l6 8-6 8-6-8Z`,'#ffe9b0');ink(q,'M-14 -138L-22 -154M-10 -138L-4 -156',null,'#5a3a34',4);
  mossOn(q,-86,4,14);mossOn(q,84,4,14)});
const pitArt=art2(150,70,75,56,q=>{oval(q,0,3,62,11,'#1a1420aa');for(const[a,b,r]of[[-34,4,-.16],[34,4,.16]]){q.save();q.translate(0,-6);q.rotate(r);ink(q,`M${a-10} -6H${a+10+Math.sign(-a)*36}V7H${a-10}Z`,grad(q,-6,7,'#a87350','#5a3430'),'#24141a',2);q.restore()}for(let i=0;i<9;i++){const x=-56+i*14;rockAt(q,x,8+Math.sin(i/8*Math.PI)*4,9,10+(i%3)*2)}});
const seatArt=art2(120,50,60,40,q=>{ink(q,'M-46 -24H42Q52 -12 42 2H-46Z',grad(q,-24,2,'#b58058','#6a4036'),'#24141a',2.2);oval(q,-46,-11,9,13.5,'#24141a');oval(q,-46,-11,7,11.5,'#e8bd8a');oval(q,-46,-11,3.6,6.4,'#b9804f');ink(q,'M-28 -17H20M-16 -8H34',null,'#4a2a2a88',2);mossOn(q,14,-24,17)});
function drawRest(n,lights){const x=W/2,y=ground(x),t=calm?0:n,at=(a,X,z=1,f=1)=>{g.save();g.translate(X,ground(X)+3);g.scale(z*f,z);put2(a);g.restore()};
  at(tentArt,x-190);const A=[x-262,ground(x-262)-150],B=[x+232,ground(x+232)-170];
  for(const[X,Y]of[A,B]){const G=ground(X);path(g,`M${X} ${G+4}Q${X+4} ${(G+Y)/2} ${X} ${Y}`,null,'#24141a',9);path(g,`M${X} ${G+4}Q${X+4} ${(G+Y)/2} ${X} ${Y}`,null,'#8a5a46',5)}
  const at2=u=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+Math.sin(u*Math.PI)*34];path(g,`M${A[0]} ${A[1]}Q${(A[0]+B[0])/2} ${(A[1]+B[1])/2+68} ${B[0]} ${B[1]}`,null,'#3a2430',2.4);
  for(let i=1;i<6;i++){const[X,Y]=at2(i/6);g.save();g.translate(X,Y);g.rotate(Math.sin(t*1.3+i)*.09);shine(g,'#ffc270',0,20,44,.6);g.scale(1.05,1.05);g.drawImage(lanternArt,-11,2,22,32);g.restore()}
  at(seatArt,x-92,1);at(seatArt,x+100,1,-1);at(pitArt,x);
  shine(g,'#ff9a4a',x,y-30,150+8*Math.sin(t*9),.7);g.save();g.translate(x,y+2);flames([[-17,-6],[15,-6],[-1,-3]],n,46,0);if(!calm)for(let i=0;i<8;i++){const u=(n*.55+i/8)%1;g.globalAlpha=1-u;oval(g,Math.sin(i*2.4+u*5)*(8+u*26),-40-u*120,2.4*(1-u)+.8,2.4*(1-u)+.8,i%2?'#ffd58a':'#ff9a4a')}g.restore();g.globalAlpha=1;
  lights.push([x,y-60,380+(calm?0:12*Math.sin(n*9)),'#ffb45e',.95])}
/* 샘: 이끼 낀 바위 틈에서 물이 떨어져 고여요 */
const wellArt=art2(260,200,130,176,q=>{
  rockAt(q,-62,2,46,86,'#4f6a86','#22344e');rockAt(q,66,2,44,72,'#4f6a86','#22344e');rockAt(q,0,0,62,140,'#5a7892','#263a56');rockAt(q,-96,4,26,40);rockAt(q,100,4,26,34);
  ink(q,'M-16 -112Q0 -128 16 -112L13 -92Q0 -86 -13 -92Z','#101c30','#14202e',2);ink(q,'M-20 -92Q0 -78 20 -92L17 -84Q0 -72 -17 -84Z','#8fa8b4','#14202e',1.8);
  mossOn(q,0,-140,30);mossOn(q,-64,-84,24);mossOn(q,66,-70,22);
  for(const[x,y,l]of[[-34,-122,44],[36,-118,34],[-84,-72,30],[88,-60,26]]){ink(q,`M${x} ${y}q6 ${l*.5} -2 ${l}`,null,'#3f9f74',2.2);for(let i=1;i<4;i++)oval(q,x+(i%2?5:-3),y+l*i/3.4,4.6,2.7,'#7bd6a0',.5)}
  ink(q,'M0 -56l9 13-9 13-9-13Z',null,'#a9c4ff88',2.5)});
const lilyArt=art2(60,44,30,34,q=>{oval(q,0,3,24,6,'#2f8f6a');oval(q,-3,2,20,4.4,'#5cc48a');for(const r of[-1.05,1.05,-.6,.6,0]){q.save();q.rotate(r);ink(q,'M0 2Q-8 -12 0 -26Q8 -12 0 2Z',grad(q,-26,2,'#ffffff','#e6d2ff','#9f8bff'),'#5a4aa8',1.3);q.restore()}oval(q,0,-4,3.4,3,'#ffe98a')});
function drawSpring(n,lights){const x=W/2,y=ground(x),t=calm?0:n;shine(g,'#8fa6ff',x,y-70,190,.55);g.save();g.translate(x,y);put2(wellArt);
  const m=g.createLinearGradient(0,-90,0,2);m.addColorStop(0,'#dfe9ff');m.addColorStop(.5,'#a9c2ffd0');m.addColorStop(1,'#e8f0ff');g.fillStyle=m;g.beginPath();g.moveTo(-11,-86);g.quadraticCurveTo(-15,-40,-19,2);g.lineTo(19,2);g.quadraticCurveTo(15,-40,11,-86);g.fill();
  g.lineWidth=2;for(let i=0;i<5;i++){const u=(t*1.1+i*.21)%1,X=-9+i*4.5;g.globalAlpha=.8*Math.sin(u*Math.PI);g.strokeStyle='#ffffff';g.beginPath();g.moveTo(X*(1+u*.5),-84+u*66);g.lineTo(X*(1.1+u*.5),-66+u*66);g.stroke()}g.globalAlpha=1;
  oval(g,0,5,124,18,'#0b2338');oval(g,0,3,116,14,'#4a63d8');oval(g,0,2,96,10,'#7d98ff');oval(g,-6,1,52,5.5,'#b9caff');
  for(let i=0;i<3;i++){const u=(t*.4+i/3)%1;g.globalAlpha=(1-u)*.85;g.strokeStyle='#eef3ff';g.lineWidth=1.8;g.beginPath();g.ellipse(0,3,16+96*u,2+11*u,0,0,TAU);g.stroke()}g.globalAlpha=1;
  for(let i=0;i<4;i++)puff('#dfe9ff',-18+i*12,-2-3*Math.sin(t*5+i*2),13,.6);
  for(const[X,Y,z]of[[-76,4,1],[64,7,.85],[92,1,.6]]){g.save();g.translate(X,Y+Math.sin(t*1.6+X)*1.2);g.scale(z,z);put2(lilyArt);g.restore()}
  for(let i=0;i<9;i++){const a=.12+i/8*2.9;rockAt(g,Math.cos(a)*122,10+Math.sin(a)*13,12+(i%3)*3,9+(i%2)*4)}
  if(!calm)for(let i=0;i<7;i++){const u=(n*.22+i/7)%1;g.globalAlpha=Math.sin(u*Math.PI);glint(g,Math.sin(i*2.7+u*2)*96,-6-u*110,7)}g.restore();g.globalAlpha=1;lights.push([x,y-40,320,'#8fa6ff',.95])}
function drawRooms(n,lights){
  if(R.k==='guard'){const x=W/2,y=ground(x),k=R.lamp/(R.lampMax||1),off=R.clear===2;lampPost(x,y+4,k,n,off);if(!off)lights.push([x,y-110,150+170*k,'#ffc270',.9]);if(!R.clear)bar(x,y-196,110,k,0,k<.35?'#ff9477':'#ffd569')}
  if(R.k==='rest')drawRest(n,lights);if(R.k==='spring')drawSpring(n,lights)}
