/* ===== 썰매 타기의 그림 =====
   하늘과 숲은 서리 숲 방의 것 그대로(js/art-mini.js의 miniRoom), 땅은 방의 눈 덮인 땅(SOILS[7])을 되풀이되게 구운 것이에요.
   장애물은 방의 풍경과 같은 붓(rockAt, drift1, icicles, prism)으로 그리고 relief로 질감을 입혀요 */
let slSoil=null;
const slGround=()=>{if(slSoil&&slSoil.ep!==R.ep)slFree();return slSoil??=Object.assign(bdSoil(7,2,SLWAVE,mini.seed%997),{ep:R.ep})};
function slFree(){slSoil?.free();slSoil=null;slBits.length=0}
const SLC=['#f2fbff','#a9d4f0','#6f9fd0','#ffffff'],SLO={gray:.12,dark:'#6f82ac',lit:'#ffffff'};
/* 썰매: 앞이 높이 말린 터보건. 옆 난간과 담요가 앉은 다리를 가려 줘요. 앞에는 등불 걸이 */
const sledArt=art2(150,96,66,66,q=>{const L='#141d30',w=grad(q,-30,8,'#c39a6e','#855f49','#43322f');
  ink(q,'M-56 9Q-60 15 -50 15H34Q56 14 60 -6',null,L,6);ink(q,'M-56 9Q-60 15 -50 15H34Q56 14 60 -6',null,'#93a8c4',3);ink(q,'M-50 13.500H32Q52 12 57 -4',null,'#e6f2ff',1);
  for(const x of[-40,-6,28])ink(q,`M${x-3} 14L${x-1} 0H${x+6}L${x+5} 14Z`,'#5f473c',L,1.6);
  /* 밑판과 말린 코 */
  ink(q,'M-54 -5H36Q56 -6 58 -26Q59 -42 46 -45Q34 -46 34 -36Q35 -29 42 -31Q39 -36 44 -38Q52 -38 50 -26Q47 -13 34 -13H-54Z',w,L,2.2);ink(q,'M-52 -4H36Q58 -5 60 -26',null,'#2a2024aa',2);ink(q,'M35 -38Q37 -45 46 -44Q57 -41 57 -28',null,'#f0d3a6',1.5);
  /* 옆 난간과 거기 걸친 담요 */
  ink(q,'M-55 -26Q-14 -31 40 -23L39 -17Q-14 -25 -55 -20Z',w,L,1.8);ink(q,'M-54 -25Q-14 -30 39 -22',null,'#e9c795',1.3);for(const x of[-47,-20,8,32])ink(q,`M${x} -23L${x+1} -7H${x+6}L${x+5} -23Z`,'#6b4f41',L,1.4);
  ink(q,'M-43 -28Q-14 -34 15 -27L17 -7Q10 -3 4 -7Q-3 -3 -9 -7Q-16 -3 -22 -7Q-30 -3 -41 -7Z',grad(q,-32,-4,'#7a86a8','#4a567c','#2c3654'),L,1.8);for(const y of[-24,-14])ink(q,`M-42 ${y}Q-14 ${y-5} 16 ${y}`,null,'#d9c491',1.7);for(let i=0;i<7;i++)ink(q,`M${-37+i*8.4} -19.500l3 -3 3 3-3 3Z`,'#d9c491cc');
  ink(q,'M-41 -28Q-14 -34 14 -27',null,'#aeb9d6',1.4);
  drift1(q,-49,-27,9,5,'#ffffff','#cfdeee');drift1(q,47,-45,10,5,'#ffffff','#cfdeee');
  /* 등불 걸이 */
  ink(q,'M44 -44Q48 -62 62 -60',null,L,4);ink(q,'M44 -44Q48 -62 62 -60',null,'#9a7758',2.2)},SLO);
/* 날에서 뒤로 뿜는 눈가루. 원점은 날 뒤 끝 */
const slPlume=fxArt(120,64,112,54,q=>{const r=rngOf(8);for(let i=0;i<46;i++){const u=r(),x=-u*90,y=-(r()**1.6)*u*46+4,s=(3+r()*9)*(1-u*.55);const d=q.createRadialGradient(x,y,0,x,y,s*1.7);d.addColorStop(0,`rgba(255,255,255,${.62*(1-u*.8)})`);d.addColorStop(1,'rgba(214,230,246,0)');q.fillStyle=d;q.fillRect(x-s*2,y-s*2,s*4,s*4)}for(let i=0;i<30;i++){const u=r();oval(q,-u*108,-(r()**1.4)*u*50+2,.7+r()*1.5,.6+r(),`rgba(255,255,255,${.9-u*.6})`)}});
/* 눈 덮인 바위 셋 */
const slRocks=[0,1,2].map(v=>art2(110,84,55,70,q=>{const r=rngOf(40+v);if(v===1){prism(q,-13,6,44,9,-.3,SLC);prism(q,15,6,38,8,.34,SLC)}rockAt(q,-4,8,28,v===1?32:40,'#7f94b0','#33456a');rockAt(q,15,9,17,22,'#8fa4be','#3a4c6a');ink(q,'M-22 -8L-12 -20 -2 -14M4 -4L12 -14',null,'#22334e88',1.6);drift1(q,-5,v===1?-20:-25,21,10,'#ffffff','#c3d5e8');drift1(q,17,-9,11,6,'#ffffff','#c3d5e8');drift1(q,2,12,46,11,'#ffffff','#b3c8de')},SLO));
/* 부러진 그루터기 */
const slStump=art2(120,110,60,96,q=>{const L='#16202f';ink(q,'M-34 8Q-22 0 -21 -24L-23 -52 -15 -46 -11 -64 -3 -50 5 -60 12 -46 21 -52 20 -22Q22 0 36 8Z',grad(q,-60,8,'#6f6a72','#443f50','#1f2438'),L,2.4);ink(q,'M-12 -42Q-9 -20 -16 2M2 -44Q5 -20 2 4M13 -40Q13 -18 20 2',null,'#1a2236aa',2.2);ink(q,'M-19 -44Q-16 -20 -26 4',null,'#c9d6e6aa',2);oval(q,-3,-22,5,7,'#1a2236');ink(q,'M18 -26Q36 -30 42 -44',null,L,6);ink(q,'M18 -26Q36 -30 42 -44',null,'#544f60',3.4);
  drift1(q,-1,-46,22,12,'#ffffff','#c3d5e8');drift1(q,-2,12,48,14,'#ffffff','#b3c8de');icicles(q,-20,20,-42,rngOf(5),13)},SLO);
/* 뿌리째 넘어진 큰 나무: 서 있는 나무의 갈래에 걸려 길 위로 기울어 있어요. 숙여서 지나가요. 부러진 끝은 땅에서 50 위 */
const slProp=art2(210,520,96,508,q=>{const L='#0f1829',r=rngOf(33);
  ink(q,'M-34 14Q-20 0 -19 -60L-15 -230 -20 -508H22L18 -240 20 -60Q22 0 40 14Z',grad(q,-508,10,'#2a3a5a','#33456a','#22304c'),L,2.2);ink(q,'M-12 -500Q-6 -330 -9 -190T-14 -10M6 -480Q9 -300 5 -160T12 -8M-2 -420Q2 -260 -2 -90',null,'#0d1626aa',2.6);
  ink(q,'M-20 -505L-15 -230 -19 -60Q-20 -20 -28 4',null,'#c9d9ea',5);ink(q,'M-18 -505L-13 -230 -17 -60',null,'#ffffff',1.6);
  /* 넘어진 나무를 받친 갈래 */
  ink(q,'M12 -170Q52 -178 74 -226L86 -222Q74 -160 16 -142Z',grad(q,-226,-140,'#2f3f5e','#1d2a44'),L,2);ink(q,'M16 -168Q52 -178 75 -225',null,'#e6eff8',3.4);
  ink(q,'M-14 -330Q-50 -340 -78 -322Q-46 -326 -14 -312Z','#1d2a44',L,1.8);ink(q,'M-16 -331Q-50 -346 -80 -323Q-46 -334 -16 -324Z','#f2f7fc');icicles(q,-72,-22,-322,r,26);drift1(q,4,12,56,20,'#e9f1f8','#8fa9c8')},{gray:.16,dark:'#5f7098',lit:'#dfeaf6'});
const slLog=art2(400,470,352,436,q=>{const L='#0f1829',r=rngOf(70);
  /* 곧은 전나무 줄기가 왼쪽 위에서 (18,-60)까지. 굵기는 아래로 갈수록 가늘어요 */
  const at=u=>[lerp(-356,12,u),lerp(-440,-70,u)-Math.sin(u*Math.PI)*-10],bough=(u,l,a)=>{const[x,y]=at(u);q.save();q.translate(x,y);q.rotate(a);ink(q,`M-2 -5Q${l*.5} -9 ${l} 0Q${l*.5} 5 -2 5Z`,'#28344e',L,1.6);for(let j=0;j<12;j++){const v=.12+j/12*.86,X=l*v,h=(26-v*14)*(.8+r()*.4);ink(q,`M${X-4} 0Q${X+2} ${h*.5} ${X+9} ${h}Q${X+8} ${h*.4} ${X+5} 0Z`,j%2?'#1f3d59':'#315775');ink(q,`M${X-4} 0Q${X+3} ${-h*.36} ${X+12} ${-h*.62}Q${X+9} ${-h*.2} ${X+5} 0Z`,j%2?'#28486a':'#1f3d59')}ink(q,`M2 -6Q${l*.3} -15 ${l*.6} -9T${l+6} -2Q${l*.6} -2 ${l*.3} -5Q${l*.1} -2 2 -6Z`,'#f4f8fc');q.restore()};
  bough(.16,96,1.75);bough(.36,86,1.9);bough(.56,70,1.7);bough(.76,46,1.85);
  ink(q,'M-370 -430Q-250 -292 -150 -192Q-72 -112 -13 -52L-6 -64 -1 -50 7 -62 14 -50 20 -66 28 -57Q20 -82 -10 -110Q-76 -170 -146 -246Q-244 -350 -338 -458Z',grad(q,-450,-50,'#4a5a7c','#3d4d6e','#2c3a58'),L,1.6);
  ink(q,'M-352 -424Q-230 -290 -130 -190Q-62 -124 -4 -66M-362 -430Q-244 -300 -150 -200Q-80 -130 -16 -66M-344 -440Q-216 -292 -120 -196',null,'#111b30aa',2.4);for(const u of[.3,.52,.7]){const[x,y]=at(u);oval(q,x-4,y+6,8,5,'#111b30',.8);oval(q,x-4,y+6,4.6,2.6,'#55688c',.8)}
  /* 부러진 단면의 밝은 속살 */
  ink(q,'M-13 -53L-6 -64 -1 -51 7 -62 14 -51 20 -66 28 -58Q24 -72 16 -78Q0 -72 -13 -53Z','#8a7a74aa');ink(q,'M-4 -58L2 -70M9 -56L14 -70',null,'#cbb79c',1.4);
  /* 줄기 위에 쌓인 눈: 군데군데 끊겨요 */
  for(const[a,b,h]of[[.0,.44,15],[.42,.8,13],[.79,.98,10]]){const n=10;let d='';for(let i=0;i<=n;i++){const u=lerp(a,b,i/n),[x,y]=at(u),k=11-u*2;d+=(i?'L':'M')+(x+k*.75)+' '+(y-k*.75)}for(let i=n;i>=0;i--){const u=lerp(a,b,i/n),[x,y]=at(u),k=11-u*2+Math.sin(i/n*Math.PI)**.5*h*(.85+.2*Math.sin(i*1.7+a*9));d+='L'+(x+k*.75)+' '+(y-k*.75)}ink(q,d+'Z',grad(q,-440,-60,'#ffffff','#e2ecf6'),null)}
  bough(.28,74,-.55);bough(.48,64,-.42);bough(.68,50,-.5);bough(.88,34,-.3);
  icicles(q,-15,28,-60,r,13);icicles(q,-96,-54,-142,r,34);icicles(q,-190,-150,-222,r,34)},{gray:.1,dark:'#7084b0',lit:'#ffffff'});
/* 굴러오는 눈덩이, 갇히는 눈덩이 */
const slBallArt=art2(84,84,42,42,q=>{const d=q.createRadialGradient(-9,-11,3,0,0,32);d.addColorStop(0,'#ffffff');d.addColorStop(.55,'#dbe7f2');d.addColorStop(1,'#7f9dc4');oval(q,0,0,31,31,d);const r=rngOf(6);for(let i=0;i<16;i++){const a=r()*TAU,l=r()*25;oval(q,Math.cos(a)*l,Math.sin(a)*l,2+r()*6,1.6+r()*3.4,i%3?'#8fabcc66':'#ffffffcc',a)}ink(q,'M-20 6q8 5 14 -2M4 16q8 0 11 -8',null,'#5f7fa899',2);ink(q,'M12 -20l9 -7M-14 20l-6 8',null,'#4a4050',2.6)},{gray:.06,dark:'#7f94c0',lit:'#ffffff'});
const slShell=fxArt(130,130,65,65,q=>{const d=q.createRadialGradient(-12,-16,12,0,0,58);d.addColorStop(0,'rgba(236,246,255,.1)');d.addColorStop(.62,'rgba(206,226,244,.3)');d.addColorStop(.88,'rgba(236,246,255,.82)');d.addColorStop(1,'rgba(150,180,214,.95)');oval(q,0,0,54,54,d);const r=rngOf(12);for(let i=0;i<30;i++){const a=r()*TAU,l=36+r()*15;oval(q,Math.cos(a)*l,Math.sin(a)*l,4+r()*8,3+r()*4,r()<.5?'#ffffffaa':'#a9c4e077',a+1.57)}brush(q,130*1.7,130*1.7,.22,.7)});
/* ----- 눈사태: 뭉게뭉게 구르는 눈 머리 셋과 휩쓸린 것들을 매번 다르게 쌓아 올려요. 되풀이되는 그림이 없어요 ----- */
const slHeads=[0,1,2].map(v=>art2(210,190,105,100,q=>{const r=rngOf(300+v*7);
  /* 둥근 등을 여럿 겹친 눈구름 한 층. 위는 하얗고 밑으로 갈수록 푸른 그늘에 녹아요 */
  const bank=(x,y,w,h,n,c)=>{q.fillStyle=grad(q,y-h*1.25,y+h*.8,...c);q.beginPath();for(let i=0;i<n;i++){const u=i/(n-1),a=Math.PI*(1+u),R=h*(.42+r()*.24),X=x+Math.cos(a)*(w-R*.8),Y=y+Math.sin(a)*h*.72;q.moveTo(X+R,Y);q.arc(X,Y,R,0,TAU)}q.ellipse(x,y,w*.86,h*.8,0,0,TAU);q.fill()},
    curl=(x,y,R,a)=>{q.lineCap='round';for(const[w,c,o]of[[9,'#7f9cc633',2.5],[4,'#ffffff55',0]]){q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.arc(x+o,y+o,R,a,a+1.7);q.stroke()}};
  bank(0,4,96,78,8,['#eef4fa','#c3d4e8','#93aed2','#7f9cc6']);
  bank(-26+v*20,22,62,50,6,['#f6fafd','#d3e0ee','#a3bbda','#8ba6cc']);bank(34-v*26,-14,48,40,5,['#ffffff','#e8f0f8','#bccfe6','#a0b8d8']);bank(-40+v*34,-26,34,28,5,['#ffffff','#f0f5fa','#c0d2e6','#8fabcf']);bank(24-v*8,38,44,32,5,['#f2f7fb','#ccdaea','#9fb8d8','#8aa5ca']);
  for(let i=0;i<5;i++)curl((r()-.5)*110,-20+r()*56,12+r()*14,Math.PI*(1.05+r()*.3));
  for(let i=0;i<16;i++){const a=-Math.PI*r(),l=74+r()*22;oval(q,Math.cos(a)*l*1.06,Math.sin(a)*l*.92,.8+r()*2.4,.7+r()*2,'#ffffff')}
  q.globalCompositeOperation='destination-in';q.fillStyle=grad(q,18,88,'#000','#0000');q.fillRect(-105,-100,210,190);q.globalCompositeOperation='source-over'},{gray:.02,dark:'#c6d1e6',lit:'#ffffff',brush:.28}));
/* 구르는 눈덩이 조각과 부러진 전나무 */
const slChunk=art2(72,58,36,29,q=>{ink(q,'M-30 4L-22 -15 -5 -11 6 -23 20 -14 30 1 17 9 11 21 -7 14 -19 19Z',grad(q,-22,20,'#ffffff','#eef4fa','#9fb8d8'));ink(q,'M-30 4L-10 2 -7 14 -19 19ZM-10 2L12 -2 17 9 11 21 -7 14ZM12 -2L30 1 17 9Z','#7f9cc488')},{gray:.02,dark:'#a9bcdc',lit:'#ffffff',brush:.5});
const slTree=art2(110,200,55,180,q=>{fir(q,0,8,176,88,rngOf(12),['#1d3350','#28486a','#e6eff8','#7f9dbe']);ink(q,'M-9 14L-6 -10H6L10 14 4 8 1 18 -4 9Z','#6b5148','#141d30',2);for(const s of[-1,1])ink(q,`M0 -20L${s*26} -34`,null,'#1a2439',3)},SLO);
/* 눈사태의 앞: 높이 h(땅에서)마다의 가로. 몸이 닿는 높이에서는 정확히 0(위험한 자리)이고 위로 갈수록 뒤로 누워요 */
const slFace=(h,H)=>h<120?0:-(((h-120)/H)**1.35)*H*.52;
/* x,y=맨 앞의 땅, H=높이, k=크기, t=시각. 뒤쪽은 어둡고 큰 겹, 앞쪽은 밝고 빠르게 말려 올라가요 */
function slPour(x,y,H,t,k,layer,back,lim=-1e9){const few=trim>1?.6:trim?.8:1,N=Math.round((layer?15:11)*few*(H/560)**.6);
  if(!layer){ /* 속: 깊은 그늘 */
    const lo=back>900?80:12;g.fillStyle=back>900?'#c3d3e6':'#4a6792';g.beginPath();g.moveTo(x-back,y+lo-(back>900?0:back*SLED.slope));g.lineTo(x-back,y-H*1.02);for(let i=10;i>=0;i--){const h=H*i/10;g.lineTo(x-(46+(back>900?130*(1-i/10)**3:0))*k+slFace(h,H)*1.06,y-h)}g.lineTo(x-(lo>50?330:120)*k,y+lo);g.fill();
    /* 휩쓸린 나무: 앞면을 타고 거꾸로 넘어가요 */
    for(let i=0;i<3;i++){const u=(t*.16+i/3+.08)%1,h=H*(.1+u*.72);g.save();g.translate(x-58*k+slFace(h,H)-u*50,y-h);g.rotate(1.1-u*3.4+i);const s=(1.05-u*.25)*k;g.scale(s,s);g.globalAlpha=Math.min(1,u*7,(1-u)*5);g.drawImage(slTree.c,-55,-120,110,200);g.restore()}g.globalAlpha=1}
  /* 위의 것부터 그려야 아래 덩이의 하얀 등이 위 덩이의 그늘을 덮어요. id는 덩이마다 변하지 않는 번호 */
  const roll=t*(layer?.34:.17)*N,turn=Math.floor(roll);for(let j=N-1;j>=0;j--){const i=((j-turn)%997+997)%997,z=(i*.618+layer*.31)%1,u=(j+roll-turn)/N,h=H*1.04*u**.92-10,big=(layer?.82+z*.85:1.5+z*.5)*k*(.72+.34*Math.sin(Math.min(1,u*1.25)*Math.PI)),a=Math.min(1,u*9,(1-u)*6),dx=slFace(h,H)-(layer?62:104)*big-(z*.618*7.3%1)*(layer?64:80)*k;
    if(x+dx+112*big<lim)continue;g.save();g.translate(x+dx+Math.sin(t*2+i*2.1)*5,y-h);g.rotate((z-.5)*.5+u*.7-.45);g.scale(i%2?big:-big,big);g.globalAlpha=a*(layer?1:.95);g.drawImage(slHeads[i%3].c,-105,-100,210,190);g.restore()}g.globalAlpha=1;
  if(!layer)return;
  /* 튀어 나가는 조각과 눈가루 */
  for(let i=0;i<(trim?5:10);i++){const v=(t*(.75+i%3*.16)+i*.271)%1,h=(i*137%100)/100*H*.62,s=(.34+i%4*.17)*k,X=x+slFace(h,H)-22+v*(74+i%3*22),Y=y-h-Math.sin(v*2.6)*46+v*v*96;if(Y>y+6||X<lim)continue;g.save();g.translate(X,Y);g.rotate(i+t*(5+i%3));g.scale(s,s);g.globalAlpha=Math.min(1,v*8,(1-v)*4);g.drawImage(slChunk.c,-36,-29,72,58);g.restore()}g.globalAlpha=1;
  for(let i=0;i<(trim?6:13);i++){const v=(t*(.8+i%3*.2)+i*.137)%1,h=(i*83%100)/100*H;const X=x+slFace(h,H)-10+v*56,r=(36+i%4*18)*(.5+v*.7)*k;if(X+r>lim)shine(g,'#ffffff',X,y-h-v*30,r,.7*(1-v)*Math.min(1,v*6))}
  /* 덩이 사이를 메우는 눈가루: 겹친 비늘처럼 또렷하지 않게 */
  if(trim<2)for(let i=0;i<(trim?6:11);i++){const h=H*(.06+i%6*.17),X=x+slFace(h,H)-46-(i*53%100)*1.5*k+Math.sin(t*1.3+i*2)*12;if(X+120>lim)shine(g,i%3?'#eef4fb':'#c9d9ec',X,y-h+Math.sin(t+i)*8,(92+i%4*26)*k,.42)}
  if(back>900)for(let i=5;i>=0;i--){const s=(1.05-i%2*.2)*k;g.save();g.translate(x-70*k-i*62*k,y+6+i*14+Math.sin(t*2+i)*5);g.scale(i%2?s:-s,s);g.drawImage(slHeads[i%3].c,-105,-100,210,190);g.restore()}
  /* 바닥을 훑는 눈안개 */
  for(let i=0;i<9;i++){const X=x+34-i*46;if(X+80>lim)shine(g,'#f2f8ff',X+Math.sin(t*3+i*2)*10,y-8-(x-X)*SLED.slope,(48+i%3*20)*k,.75)}}
/* ----- 갈라진 틈 ----- */
/* 틈 너머로 보이는 푸른 얼음 벽. 아래로 갈수록 깊은 어둠 */
const slDeep=art2(250,300,125,6,q=>{const r=rngOf(23);q.fillStyle=grad(q,-6,230,'#4a7aa6','#24497a','#12294c','#0a1628','#070f1f');q.fillRect(-125,-6,250,300);
  for(let i=0;i<16;i++){const x=-130+i*17+r()*8,w=16+r()*22,h=60+r()*190;ink(q,`M${x} -6L${x+w} -6 ${x+w*.8+r()*8} ${h*.55} ${x+w*.4} ${h} ${x+2} ${h*.5}Z`,i%3===0?'#a9d8f038':i%3===1?'#0b1f4260':'#5f9cc830')}
  for(let i=0;i<8;i++){const x=-112+i*30+r()*10,y=r()*40;ink(q,`M${x} ${y}l${-6+r()*12} ${30+r()*30} ${-8+r()*16} ${30+r()*40}`,null,i%2?'#cfeaff55':'#0b1f4299',1.6)}
  for(const[x,y,h]of[[-84,150,60],[-30,190,46],[44,160,70],[92,196,50]])prism(q,x,y+h*.6,h,h*.17,(r()-.5)*.5,['#4f86b4','#2f5a88','#1d3c68','#8fc6ea']);
  for(const[x,y]of[[-60,120],[30,150],[84,110]])shine(q,'#6fc8ff',x,y,56,.3);q.fillStyle=grad(q,110,250,'#070f1f00','#070f1f');q.fillRect(-125,110,250,184);
  /* 위쪽은 스며들어 사라져요. 눈길처럼 보이면 밟을 수 있는 땅으로 착각해요 */
  q.globalCompositeOperation='destination-in';q.fillStyle=grad(q,-6,44,'#0000','#000');q.fillRect(-125,-6,250,302);q.globalCompositeOperation='source-over'},0);
/* 틈의 왼쪽 가장자리(오른쪽은 뒤집어 써요). 가로 0이 떨어지는 자리. 눈 처마 밑으로 얼음 벽이 안쪽으로 꺾여 들어가요 */
const slCliff=art2(96,300,56,24,q=>{const r=rngOf(18);
  ink(q,'M0 2L22 20 17 58 25 104 15 160 20 214 6 276H-2L-6 180 -3 90Z',grad(q,0,200,'#d9effc','#7fb4da','#33608f','#152d50','#0c1a30','#0a1628'));ink(q,'M22 20L17 58 25 104',null,'#cfeaff99',1.6);ink(q,'M0 4L7 60 -1 118M12 14L10 62 17 104',null,'#ffffff44',1.4);
  /* 두꺼운 눈 처마 */
  ink(q,'M-56 -1Q-26 -6 -8 -5Q8 -4 13 5Q16 13 8 17Q2 14 -3 19Q-10 14 -16 20Q-24 15 -32 21Q-42 17 -56 20Z',grad(q,-6,20,'#ffffff','#e6eff8','#9fbbdc'));ink(q,'M-54 -1Q-26 -6 -8 -5Q7 -4 12 4',null,'#ffffff',2);icicles(q,-14,12,15,r,34);
  q.globalCompositeOperation='destination-in';const d=q.createLinearGradient(-56,0,-22,0);d.addColorStop(0,'#0000');d.addColorStop(1,'#000');q.fillStyle=d;q.fillRect(-56,-24,96,300);q.globalCompositeOperation='source-over'},{gray:.04,dark:'#7f9ad0',lit:'#ffffff',brush:.5});
/* 중간 지점: 눈 얹은 두 기둥에 건 등불 줄 */
const slPost=art2(70,250,35,238,q=>{const L='#141d30';ink(q,'M-9 8L-6 -210H7L10 8Z',grad(q,-210,8,'#7a6a62','#4c4452','#22283c'),L,2.4);ink(q,'M-2 -196L-3 -8M4 -180L5 -30',null,'#1a223699',2);ink(q,'M-5 -204L-7 0',null,'#cfdcec99',1.8);ink(q,'M-14 -196H18V-188H-14Z','#5f5258',L,1.8);drift1(q,1,-208,14,11,'#ffffff','#c3d5e8');drift1(q,2,-194,17,6,'#ffffff','#c3d5e8');drift1(q,0,10,32,16,'#ffffff','#b3c8de');icicles(q,-12,16,-188,rngOf(3),14)},SLO);
/* 땅에서 볼 때: 눈보라가 덮어요. 그동안 한 장에 하나씩 구워 둬요 */
const SLBAKE=()=>[...slRocks,slStump,slProp,slLog,slBallArt,slShell,...slHeads,slChunk,slTree,slDeep,slCliff,slPost,sledArt,slPlume];
function floodSled(n,L,T){const m=mini,u=bdFlood(m);if(m.ph===0&&!slGround().one())SLBAKE().find(a=>!a.used&&a.c);if(u<=0)return;const t=now(),B=T+vh;g.save();
  const H=vh+170,x=lerp(L-150,L+vw+H*.62+60,u),tm=calm?0:t;
  /* 지나간 자리는 자욱한 눈구름, 다 덮이면 하얗게 */
  slPour(x,B-30,H,tm,1.25,0,vw*2.4);for(let i=0;i<(trim?10:17);i++){const X=x-H*.42-90-i%6*(vw*.2)-((tm*30+i*50)%90),Y=T+(i/6|0)*vh*.4+vh*.02+Math.sin(tm*1.4+i*2)*16+i%2*50;if(X<L-240)continue;const k=2.1+i*.618%1*.7;g.save();g.translate(X,Y);g.rotate(i*2.4%1.4-.7);g.scale(i%2?k:-k,k);g.drawImage(slHeads[i%3].c,-105,-100,210,190);g.restore()}
  slPour(x,B-30,H,tm,1.25,1,0);g.fillStyle='#e9f1f8';g.globalAlpha=clamp((u-.5)/.45,0,1);g.fillRect(L-10,T-10,vw+20,vh+20);g.restore()}
function drawSled(t,dt){const m=mini,D=m.D,S=SLED,soil=slGround(),at=X=>slY(X,D),tilt=Math.atan(S.slope),J=slFront(m,D);t=calm?0:t;
  const gaps=m.G.map(([a,b])=>[a-D,b-D]).filter(([a,b])=>onView((a+b)/2,(b-a)/2+20));
  miniRoom(t,dt,{way:D*.9,gy:S.base,veil:'#e9f1f8',
    back:(n,lights)=>onBoard(lights,lit=>{const{x0,x1,y1}=MV;
      /* 뒤쪽 풍경: 등불을 단 전나무와 얼음 기둥, 방에 있는 것 그대로 */
      for(let i=Math.floor((D+x0-200)/470);i*470<D+x1+200;i++){const h=(i*7919+m.seed)%1000,X=i*470+h*.22-D,a=PROPS[7][h%5<2?0:1];if(gaps.some(([p,q])=>X>p-90&&X<q+90)||!onView(X,120))continue;const s=.82+h%30/100,y=at(X)+6;putAt(a,X,y,s);if(h%5<2){for(const[x,z,r]of[[-34,-60,46],[36,-107,40],[-14,-147,36]])shine(g,'#ffcf85',X+x*s,y+z*s,r*s,.7);lit(X,y-100*s,130,'#ffcf85',.5)}}
      /* 넘어진 나무를 받친 나무: 눈 뒤에 서 있어요 */
      for(const o of m.O)if(o.k==='b'){const f=o.v?-1:1,X=o.s-D;if(!onView(X-f*112,130))continue;const x=X-f*112;if(gaps.some(([p,q])=>x>p-30&&x<q+30))continue;g.save();g.translate(x,at(x)+8);g.scale(f,1);put2(slProp);g.restore()}
      /* 갈라진 틈의 깊은 곳 */
      for(const[a,b]of gaps){const y=at(a),w=b-a;g.save();g.transform(1,(at(b)-y)/w,0,1,0,0);g.drawImage(slDeep.c,(125-w/2)*1.7,0,w*1.7,300*1.7,a,y-(at(b)-y)/w*a+16,w,Math.max(300,y1-y+20));g.restore();lit((a+b)/2,y+100,130,'#7fcfff',.5)}
      g.save();g.transform(1,S.slope,0,1,0,S.base);let s=D+x0;for(const[a,b]of[...gaps,[x1+9,0]]){const e=Math.min(D+x1,D+a);if(e>s)soil.draw(D,s,e);s=D+b}g.restore();
      for(const[a,b]of gaps){putAt(slCliff,a,at(a));g.save();g.translate(b,at(b));g.scale(-1,1);putAt(slCliff,0,0);g.restore()}
      /* 썰매가 지나간 자국 */
      g.strokeStyle='#8fabcc88';g.lineWidth=1.6;g.beginPath();for(const e of fighters())if((e.mh2||0)<3&&!e.bub){const X=mnX(e)-30;for(const o of[3,7]){let on=0;for(let x=X;x>Math.max(x0,X-190);x-=24){if(slGap(m,D+x))break;on++?g.lineTo(x,at(x)+o):g.moveTo(x,at(x)+o)}}}g.stroke();
      /* 중간 지점의 등불 문 */
      m.q.laps.forEach((l,i)=>{if(!i)return;const X=l-D+S.x;if(!onView(X,170))return;const on=D>=l-6,A=X-105,B=X+105,ya=at(A)-196,yb=at(B)-196;putAt(slPost,A,at(A)+4);putAt(slPost,B,at(B)+4);g.strokeStyle='#22283c';g.lineWidth=2.2;g.beginPath();g.moveTo(A,ya);g.quadraticCurveTo(X,ya+66,B,yb);g.stroke();
        for(let k=1;k<6;k++){const u=k/6,x=lerp(A,B,u),y=(1-u)**2*ya+2*u*(1-u)*(ya+66)+u*u*yb+Math.sin(t*1.7+k)*1.5;if(on)shine(g,'#ffcf7a',x,y+16,46,.8);g.globalAlpha=on?1:.6;g.drawImage(lanternArt,x-10,y-2,20,29);g.globalAlpha=1;if(on)lit(x,y+14,105,'#ffcf7a',.7)}})}),
    body(n,lights){onBoard(lights,lit=>{
        for(const o of m.O){if(o.k==='s')continue;const X=o.s-D;if(!onView(X,o.k==='b'?350:130))continue;const y=at(X);g.save();g.translate(X,y+3);if(o.k!=='b')g.rotate(tilt*.7);if(o.k==='b'&&o.v)g.scale(-1,1);put2(o.k==='r'?slRocks[o.v]:o.k==='l'?slStump:slLog);g.restore()}
        slWall(m,J,at,t,0)});
      miniGems(m,lights);const F=fighters();for(const e of[...F.filter(o=>o!==me),me])slRider(e,n,t,D,tilt);
      for(const b of slBits)shine(g,'#ffffff',b.x,b.y,b.r,Math.min(1,b.l*2)*.8);
      onBoard(lights,()=>{for(const o of m.O)if(o.k==='s'){const X=slBall(o,D),x0=MV.x0;if(onView(X,130)&&!slGap(m,D+X)){const y=at(X);slTrack(X-12,150,x0,at,D,m,7);oval(g,X,y+1,24,4,'#0a142455');g.save();g.translate(X-20,y);g.scale(1.15,1.2+.12*Math.sin(t*23));put2(slPlume);g.restore();g.save();g.translate(X,at(X)-27);g.rotate(D*.034+X*.034);put2(slBallArt);g.restore()}}slWall(m,J,at,t,1,(x,y,r,c,a)=>lights.push([W/2+x,y-500,r,c,a]))})},
    /* 위험의 가는 붉은 선은 빛 지도보다 위에 */
    over:(n,lights)=>onBoard(lights,()=>{const{x0,x1,y0,y1}=MV;
      for(const o of m.O){const X=o.k==='s'?slBall(o,D):o.s-D;if(!onView(X,40)||X<J.x+40)continue;const y=at(X);
        if(o.k==='b')miniEdgeRed(()=>{g.moveTo(X-25,y-49);g.quadraticCurveTo(X,y-43,X+25,y-49)},.5,1.2);else if(o.k==='s'){if(!slGap(m,D+X))miniEdgeRed(()=>g.arc(X,y-27,32,-1.2,1.1),.55,1.2)}
        else miniEdgeRed(()=>{const h=o.h+4,w=20;g.moveTo(X-w,y-h*.72);g.quadraticCurveTo(X-w*.5,y-h-3,X,y-h-2);g.quadraticCurveTo(X+w*.6,y-h-1,X+w,y-h*.7)},.45,1.2)}
      for(const[a,b]of gaps)miniEdgeRed(()=>{g.moveTo(a-26,at(a-26));g.lineTo(a-1,at(a));g.moveTo(b+1,at(b));g.lineTo(b+26,at(b+26))},.55,1.3);
      for(const o of m.O)if(o.k==='s'&&D>o.s-330&&slBall(o,D)<x0+30)bdArrow(x0+24,at(x0+24)-40,(D-o.s+330)/330,t);
      if(J.warn){const X=S.reach+10,a=J.warn*(calm?.9:.75+.25*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,y0+20,X,at(X)-4,a,2);g.restore();for(const y of[150,230])bdArrow(X-120,y,J.warn,t)}
      /* 바람에 날리는 눈발 */
      if(!calm&&trim<2){g.strokeStyle='#ffffff';g.lineCap='round';g.lineWidth=1.5;g.globalAlpha=.36;g.beginPath();for(let i=0;i<14;i++){const w=x1-x0+300,x=x1+150-((D*1.5+t*160+i*211)%w),y=y0+((i*137+t*70)%(y1-y0)),l=26+i%4*12;g.moveTo(x,y);g.lineTo(x+l,y-l*.12)}g.stroke();g.globalAlpha=1}})})}
/* 덮쳐 오는 눈사태. front=0은 사람 뒤의 그늘진 겹, 1은 앞의 눈보라와 벽 */
function slWall(m,J,at,t,front,lit){if(m.ph===3&&m.at>1)return;const X=J.x,x0=MV.x0;
  if(X<x0-90){ /* 마지막 구간에는 늘 뒤에서 눈안개가 넘실대요 */
    if(front&&trim<2&&m.D>SLED.laps[2])for(let i=0;i<4;i++)shine(g,'#dfeaf6',x0-20+Math.sin(t*1.7+i)*16,at(x0)-30-i*84,96-i*9,.5);return}
  slPour(X+8,at(X)+4,600,t,1,front,X-x0+130,x0);if(front&&lit)for(let i=0;i<4;i++)lit(X-70-i*34,at(X)-70-i*130,210,'#dfeeff',.75)}
/* 눈 위에 남은 자국 */
function slTrack(X,len,x0,at,D,m,w){g.strokeStyle='#8fabcc88';g.lineWidth=w;g.lineCap='round';g.beginPath();let on=0;for(let x=X;x>Math.max(x0-20,X-len);x-=24){if(slGap(m,D+x))break;on++?g.lineTo(x,at(x)+4):g.moveTo(x,at(x)+4)}g.stroke()}
/* 썰매에 앉은 사람: 다리는 담요와 난간 뒤로 내려앉고, 망토는 바람에 날려요. 숙이면 몸을 앞으로 웅크려요 */
const slSeat=e=>{const L=lookOf(e);return Math.max(0,lerp(10,30,L.a)+L.leg-13)*GROWSIZE[L.f]};
/* 숙인 것은 소식에 없어서, 친구가 쓰러진 나무 밑을 지날 때는 숙인 것으로 그려요 */
const slDuck=(X,D)=>{for(const o of mini.O)if(o.k==='b'){const d=Math.abs(o.s-D-X);if(d<90)return clamp((90-d)/30,0,1)}return 0};
function slRider(e,n,t,D,tilt){const X=mnX(e),h=e.bub?0:Math.max(-60,slY(X,D)-mnY(e)),on=h<3,k=clamp(Math.max(e.duck||0,on&&e!==me&&!e.bub?slDuck(X,D):0),0,1),up=clamp((e.vy||0)/900,-1,1),cv=clamp((e.cv??e.vx??0)/SLED.run,-1,1);
  const him=(v,y,w)=>hero(g,Object.create(e,{vx:{value:v},vy:{value:y},g:{value:true},on:{value:null},an:{value:null},dash:{value:0},f:{value:1},walk:{value:w}}),t);
  if(!e.bub&&h>4&&!slGap(mini,D+X))oval(g,e.x,slY(X,D)-498,Math.max(8,34-h*.07),4,'#0a142455');
  if(e.bub){g.save();g.translate(e.x,e.y-40);g.save();g.rotate(Math.sin(t*3+(e.seed||0))*.3);g.scale(.72,.72);g.translate(0,46);him(0,0,0);g.restore();g.rotate(e.roll||0);put2(slShell);g.restore();return}
  /* 내려앉은 순간의 눌림 */
  if(!on){e.slUp=Math.max(e.slUp||0,h)}else if(e.slUp){if(e.slUp>30)e.slAt=n;e.slUp=0}const since=n-(e.slAt??-9),sq=calm||since>.4||since<0?0:Math.sin(since/.4*Math.PI)*(1-since/.4)*.3;
  const rot=(on?tilt+(slWave(D+X+14)-slWave(D+X-14))/28:tilt*.3+up*.24),bump=calm||!on?0:Math.sin(D*.09+(e.seed||0)*3)*.8;g.save();g.translate(e.x,e.y);g.rotate(rot);if(e===me&&(e.inv||0)>n&&Math.sin(n*22)<-.2)g.globalAlpha=.55;
  if(on&&mini.ph<3){g.save();g.translate(-46,2);g.scale(.72+.2*Math.max(0,cv)+.05*Math.sin(t*31+X),.72+.22*Math.max(0,-cv)+.08*Math.sin(t*27+X));const a=g.globalAlpha;g.globalAlpha=a*.85;put2(slPlume);g.globalAlpha=a;g.restore()}
  g.save();g.beginPath();g.rect(-110,-230,220,220);g.clip();g.translate(-14+cv*5,-9+slSeat(e)-(on?0:Math.max(0,-up)*5)+sq*16+bump);g.rotate(cv*.1-.05+up*.1+k*.62);g.scale(1+k*.06+sq*.5,(1-k*.3)*(1-sq));him(230+cv*50,(e.vy||0)*.5,1.2);g.restore();
  g.translate(0,bump*.5);putAt(sledArt,0,-3,.94);g.save();g.translate(57,-57);g.rotate(calm?0:-.16+Math.sin(t*5+X)*.1-up*.3);g.drawImage(lanternArt,-7.5,0,15,22);g.restore();shine(g,'#ffcf7a',56,-44,30,.85);
  if(sq>.02)for(const s of[-1,1])shine(g,'#ffffff',s*46,-2-sq*30,34,sq*2.4);g.restore();g.globalAlpha=1}
