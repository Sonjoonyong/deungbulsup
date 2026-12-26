/* ===== 등불 곁에서의 그림 (js/mini-lamp.js) =====
   꺼진 숲의 어둠을 더 짙게 하고, 떠가는 큰 등불 하나로 밝혀요. 빛의 끝(lmR)은 판정과 같은 자리예요.
   어둠은 살아 있어요: 연기 같은 끝(lmBank)이 일렁이고, 땅에서 손(lmHand)이 빛 쪽으로 뻗고, 눈이 떠요 */
const LML='#170b10';
/* 떠가는 등불: 옛 등불지기의 청동 등. 원점은 불꽃 */
const lmLantern=art2(124,166,62,92,q=>{const b=grad(q,-70,60,'#e0b878','#96683c','#4a2c22'),gl=q.createRadialGradient(0,4,2,0,2,40);gl.addColorStop(0,'#fffbe0');gl.addColorStop(.4,'#ffe09a');gl.addColorStop(1,'#f0953c');
  ink(q,'M0 -86Q-9 -86 -9 -77Q-9 -69 0 -68Q9 -69 9 -77Q9 -86 0 -86Z',null,LML,5);ink(q,'M0 -86Q-9 -86 -9 -77Q-9 -69 0 -68Q9 -69 9 -77Q9 -86 0 -86Z',null,'#c79a5c',2.6);
  ink(q,'M-24 -28L-30 26 -18 36H18L30 26 24 -28Z',gl,LML,2.6);
  for(const x of[-9,9])ink(q,`M${x} -28L${x*1.16} 36`,null,'#5a3524',3.2);ink(q,'M-27 0H27',null,'#5a352488',2);ink(q,'M-24 -28L-30 26M24 -28L30 26',null,b,5);
  ink(q,'M-34 24H34L28 38H-28Z',b,LML,2.4);ink(q,'M-20 38H20L12 47H-12Z',b,LML,2.2);ink(q,'M-31 27H31',null,'#ffe2a899',1.6);
  ink(q,'M-46 -24Q-28 -32 -18 -50L-8 -68H8L18 -50Q28 -32 46 -24Q50 -31 54 -34Q50 -18 38 -19Q0 -30 -38 -19Q-50 -18 -54 -34Q-50 -31 -46 -24Z',grad(q,-68,-18,'#b98a56','#6b4230','#33191c'),LML,2.8);
  ink(q,'M-9 -66Q-14 -44 -26 -29M9 -66Q14 -44 26 -29M0 -68V-28',null,'#2a141866',2);ink(q,'M-38 -22Q0 -33 38 -22',null,'#ffcf8a',2);
  for(const s of[-1,1]){ink(q,`M${s*50} -27V-14`,null,'#8a6238',1.6);ink(q,`M${s*50-4} -14H${s*50+4}L${s*50+5.5} -5H${s*50-5.5}Z`,'#e0b060',LML,1.4)}
  ink(q,'M0 47V53',null,'#c79a5c',2.4);oval(q,0,55,4,4,'#ffcf7a');ink(q,'M-4 58H4L6 73H-6Z','#b4562e',LML,1.4);ink(q,'M-2 59L-3 72M2 59L3 72',null,'#ffb070',1)},{gray:.06,dark:'#a98468',lit:'#fff0c4',brush:.7});
/* 등불에서 땅까지 퍼지는 빛. 아래 끝의 반너비가 150(반으로 줄여 구워요) */
const lmCone=fxArt(160,110,80,3,q=>{q.scale(.5,.5);for(let i=0;i<16;i++){const w=20+130*((i+1)/16)**1.15,d=q.createLinearGradient(0,0,0,206);d.addColorStop(0,'rgba(255,214,140,.075)');d.addColorStop(.6,'rgba(255,190,110,.034)');d.addColorStop(1,'rgba(255,176,92,.012)');q.fillStyle=d;q.beginPath();q.moveTo(-10,0);q.lineTo(10,0);q.lineTo(w,206);q.lineTo(-w,206);q.fill()}for(const[a,b,k]of[[-96,-70,.1],[-30,-8,.13],[34,50,.11],[88,118,.08]]){const d=q.createLinearGradient(0,10,0,206);d.addColorStop(0,`rgba(255,232,176,${k})`);d.addColorStop(1,'rgba(255,200,120,0)');q.fillStyle=d;q.beginPath();q.moveTo(-3,4);q.lineTo(3,4);q.lineTo(b,206);q.lineTo(a,206);q.fill()}});
/* 땅에 고인 빛. 반너비 170이 빛의 끝(lmR)이에요. 끝으로 갈수록 붓으로 문지른 듯 밝아졌다가 뚝 끊겨요 */
const lmPool=fxArt(364,44,182,22,q=>{q.save();q.scale(1,.1);let d=q.createRadialGradient(0,0,10,0,0,171);d.addColorStop(0,'rgba(255,206,130,.3)');d.addColorStop(.75,'rgba(255,190,110,.2)');d.addColorStop(.96,'rgba(255,214,140,.7)');d.addColorStop(1,'rgba(255,220,150,0)');q.fillStyle=d;q.beginPath();q.arc(0,0,172,0,TAU);q.fill();q.restore();
  /* 가운데는 풀 사이로 스며들고 양 끝만 또렷해요 */
  q.globalCompositeOperation='destination-in';d=q.createLinearGradient(-171,0,171,0);for(const[u,a]of[[0,1],[.1,.8],[.3,.3],[.5,.22],[.7,.3],[.9,.8],[1,1]])d.addColorStop(u,`rgba(0,0,0,${a})`);q.fillStyle=d;q.fillRect(-182,-22,364,44);q.globalCompositeOperation='source-over';const r=rngOf(5);q.lineCap='round';
  for(let i=0;i<70;i++){const s=r()<.5?-1:1,x=s*(170-r()*r()*120),y=(r()-.45)*22*Math.sqrt(Math.max(0,1-(x/172)**2));q.strokeStyle=`rgba(255,226,160,${.1+r()*.3})`;q.lineWidth=.9+r()*2.2;q.beginPath();q.moveTo(x,y);q.lineTo(x-s*(6+r()*24),y+(r()-.5)*2);q.stroke()}
  /* 빛 끝의 풀잎 */for(let i=0;i<26;i++){const s=r()<.5?-1:1,x=s*(168-r()*r()*60),h=6+r()*11;q.strokeStyle=`rgba(255,224,150,${.3+r()*.4})`;q.lineWidth=1.2;q.beginPath();q.moveTo(x,1);q.quadraticCurveTo(x-s*1,-h*.6,x-s*(2+r()*5),-h);q.stroke()}});
/* 빛 끝에 선 옅은 자락. 안쪽(왼쪽)이 밝아요 */
const lmVeil=fxArt(60,190,50,180,q=>{for(let i=0;i<12;i++){const d=q.createLinearGradient(0,-150+i*7,0,6);d.addColorStop(0,'rgba(255,196,112,0)');d.addColorStop(1,'rgba(255,206,126,.085)');q.fillStyle=d;q.beginPath();q.moveTo(0,6);q.quadraticCurveTo(-3-i*.6,-70,-i*1.6,-170+i*7);q.lineTo(-10-i*3.1,-160+i*7);q.quadraticCurveTo(-8-i*2.6,-70,-4-i*3.4,6);q.fill()}});
/* 살아 있는 어둠: 연기 덩이가 뭉친 벽. 왼쪽 끝(x=0)이 빛에 닿는 자리, 오른쪽으로 갈수록 짙어요 */
const lmWave=y=>46+34*Math.sin(y*.021+.6)+15*Math.sin(y*.062+1);
const lmBank=()=>miniPic('lmBank',()=>{const k=.55,c=mk(330*k,470*k),q=c.getContext('2d'),r=rngOf(23);q.scale(k,k);const blob=(x,y,s,a)=>{const d=q.createRadialGradient(x,y,s*.1,x,y,s);d.addColorStop(0,`rgba(9,3,8,${a})`);d.addColorStop(.6,`rgba(9,3,8,${a*.62})`);d.addColorStop(1,'rgba(9,3,8,0)');q.fillStyle=d;q.fillRect(x-s,y-s,s*2,s*2)};
  for(let i=0;i<64;i++){const y=r()*470,e=lmWave(y);blob(e+36+r()*r()*(250-e),y,30+r()*46,.34)}for(let i=0;i<30;i++)blob(170+r()*140,r()*470,70,.3);
  /* 빛을 받은 연기의 끝 */
  q.globalCompositeOperation='source-atop';for(let i=0;i<34;i++){const y=r()*470,e=lmWave(y);const d=q.createRadialGradient(e+4,y,0,e+4,y,18+r()*14);d.addColorStop(0,'rgba(166,74,38,.4)');d.addColorStop(1,'rgba(150,66,36,0)');q.fillStyle=d;q.fillRect(0,y-40,90,80)}
  q.globalCompositeOperation='destination-in';const d=q.createLinearGradient(0,0,0,470);d.addColorStop(0,'#0000');d.addColorStop(.2,'#000');d.addColorStop(.7,'#000');d.addColorStop(.9,'#0007');d.addColorStop(1,'#0000');q.fillStyle=d;q.fillRect(0,0,330,470);const z=q.createLinearGradient(230,0,330,0);z.addColorStop(0,'#000');z.addColorStop(1,'#0008');q.fillStyle=z;q.fillRect(0,0,330,470);return c});
/* 어둠의 손: 연기로 된 팔 끝에 긴 손가락. 왼쪽으로 뻗어요 */
const lmHands=[0,1].map(v=>fxArt(150,84,132,42,q=>{const c='#0a0308',F=v?[[-62,-9,[-80,-20],[-98,-23],[-112,-16]],[-64,-4,[-86,-9],[-106,-8],[-124,2]],[-63,2,[-84,3],[-102,8],[-116,18]],[-59,7,[-74,13],[-86,22],[-93,33]]]:[[-61,-10,[-76,-24],[-92,-32],[-108,-31]],[-64,-5,[-86,-13],[-108,-15],[-127,-7]],[-64,1,[-86,0],[-106,4],[-122,13]],[-60,6,[-77,10],[-92,18],[-102,28]]],T=v?[-50,-10,[-60,-24],[-72,-32],[-82,-31]]:[-50,-10,[-58,-26],[-69,-36],[-79,-37]];
  /* 손끝이 가늘어지는 손가락 넷과 엄지, 가는 손목, 연기로 풀어지는 팔 */
  const limb=(P,w0,w1)=>{for(let i=0;i<P.length-1;i++){const n=P.length-1,[x,y]=P[i],[X,Y]=P[i+1],a=Math.atan2(Y-y,X-x),r0=lerp(w0,w1,i/n),r1=lerp(w0,w1,(i+1)/n),s=Math.sin(a),k=Math.cos(a);q.beginPath();q.moveTo(x-s*r0,y+k*r0);q.lineTo(X-s*r1,Y+k*r1);q.lineTo(X+s*r1,Y-k*r1);q.lineTo(x+s*r0,y-k*r0);q.fill();q.beginPath();q.arc(x,y,r0,0,TAU);q.fill()}};
  for(const[col,o]of[['#b0522c',-1.1],[c,.3]]){q.save();q.translate(o,o*1.4);q.fillStyle=col;for(const[x,y,...L]of[...F,T])limb([[x,y],...L],4.6,.7);oval(q,-55,-2,13,9.5,col,.12);limb([[-48,0],[-32,3],[-12,-3],[14,6]],6.500,11);q.restore()}
  for(let i=0;i<7;i++)oval(q,-28+i*7,Math.sin(i*1.7)*7,13,8+i*1.5,'#0a030855');q.globalCompositeOperation='destination-in';const d=q.createLinearGradient(-44,0,16,0);d.addColorStop(0,'#000');d.addColorStop(1,'#0000');q.fillStyle=d;q.fillRect(-132,-42,150,84)}));
const lmEyes=fxArt(56,26,28,13,q=>{shine(q,'#ff8a4a',-11,0,13,.7);shine(q,'#ff8a4a',11,0,13,.7);q.globalAlpha=1;for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M4 3Q9 -5 19 -5Q15 3 8 4Z','#ffb46a');ink(q,'M8 2Q12 -3 16 -3.500Q13 2 9 2.500Z','#fff0c8');q.restore()}});
/* 불꽃 혀 하나 */
const lmFlame=fxArt(46,76,23,66,q=>{shine(q,'#ff7a30',0,-16,22,.8);q.globalAlpha=1;for(const[k,a,b,c]of[[1,'#ff6a2a','#c8361a',.75],[.72,'#ffa042','#ff7428',.9],[.42,'#fff0b8','#ffc85a',1]]){q.globalAlpha=c;ink(q,`M0 ${6*k}C${-17*k} ${4*k} ${-15*k} ${-18*k} ${-6*k} ${-32*k}Q${-2*k} ${-42*k} ${3*k} ${-60*k}Q${5*k} ${-42*k} ${11*k} ${-30*k}C${19*k} ${-14*k} ${15*k} ${5*k} 0 ${6*k}Z`,grad(q,-60*k,6*k,b,a))}});
const lmFire=(x,y,s,h,a,rot=0)=>{g.save();g.translate(W/2+x,y-500);if(rot)g.rotate(rot);g.scale(s,s*h);g.globalAlpha=a;put2(lmFlame);g.restore();g.globalAlpha=1};
const lmScorch=fxArt(130,34,65,17,q=>{q.save();q.scale(1,.2);const d=q.createRadialGradient(0,0,8,0,0,62);d.addColorStop(0,'rgba(4,1,2,.95)');d.addColorStop(.6,'rgba(8,3,4,.8)');d.addColorStop(1,'rgba(8,3,4,0)');q.fillStyle=d;q.fillRect(-65,-65,130,130);q.restore();for(const[w,c]of[[3,'#d8481c99'],[1.2,'#ffc070']])ink(q,'M-34 2L-20 -2 -12 3 2 -1 14 4 30 0M-8 -5L2 -1 8 -6M-20 -2L-26 6',null,c,w)});
const lmCoal=art2(34,32,17,16,q=>{ink(q,'M-11 6L-13 -4 -4 -12 8 -10 13 1 6 11 -5 11Z','#3a2024',LML,2);ink(q,'M-9 -2L-2 -6 2 2 10 0M2 2L0 9',null,'#ff8a3c',3);ink(q,'M-9 -2L-2 -6 2 2 10 0M2 2L0 9',null,'#fff0b0',1.2)},{gray:0,dark:'#a08078'});
const lmMoth=fxArt(26,20,13,10,q=>{for(const s of[-1,1]){q.save();q.scale(s,1);ink(q,'M1 0C4 -10 13 -9 12 -3Q10 2 1 1Q9 3 7 8Q3 8 0 2Z','#ffe6b0','#8a5a3066',1);q.restore()}oval(q,0,0,1.5,4.5,'#6a4428')});
/* ----- 길가: 타 버린 나무, 그리고 빛이 지나갈 때만 켜지는 꺼진 등들 ----- */
const lmPost=art2(90,176,34,168,q=>{const w=grad(q,-160,6,'#6a4a42','#38222a','#170d14');ink(q,'M-14 8L-6 -20 -8 -100 -4 -158 6 -160 7 -100 8 -20 16 8Z',w,LML,2.6);ink(q,'M-6 -146Q18 -166 44 -148L46 -140Q20 -152 -4 -132Z',w,LML,2.2);ink(q,'M4 -120L24 -142',null,'#38222a',4);ink(q,'M-3 -150L-2 -96 -4 -40M4 -84L2 -30',null,'#0d060a99',1.8);ink(q,'M40 -146V-132',null,'#8a6a50',1.6);for(const x of[-18,-8,14])ink(q,`M${x-7} 9L${x-4} 0 ${x+3} -3 ${x+8} 9Z`,'#40292e',LML,1.6);ink(q,'M-12 -58L10 -66M-12 -52L10 -58',null,'#7a5a44',2.4)});
function lmScenery(y,way,lx,R,lights,lit0){const n=now(),st=215,{x0,x1}=MV,[tree,stump]=PROPS[3];for(let i=Math.floor((x0+way-220)/st);i*st<x1+way+220;i++){const r=rngOf(431+i*977),x=i*st+r()*110-way,k=((i%4)+4)%4,a=k===1||k===3?lmPost:k===0?tree:stump,s=(a===lmPost?.92:.74)+r()*(a===tree?.5:.3),f=r()<.5?-1:1;g.save();g.translate(W/2+x,y-496);g.scale(s*f,s);g.globalAlpha=.94;put2(a);g.globalAlpha=1;
    if(a===lmPost){const X=x+40*s*f,on=clamp((R-Math.abs(X-lx)+14)/46,0,1)*lit0;g.save();g.translate(40,-132);g.rotate(calm?0:Math.sin(n*1.5+i)*.09);g.globalAlpha=.42+.58*on;g.drawImage(lanternArt,-12,-2,24,35);g.restore();if(on){shine(g,'#ffcf7a',40,-114,40,.8*on);lights.push([W/2+X,y-496-114*s,95,'#ffd08a',.6*on])}g.globalAlpha=1}g.restore()}}
/* ----- 어둠의 끝 ----- */
function lmDark(lx,R,n,lights){const c=lmBank(),{y0,x0,x1}=MV,t=calm?0:n,H=580,top=y0-60;for(const s of[-1,1]){const X=lx+s*R;if(X*s>(s>0?x1:-x0)+40)continue;g.save();g.translate(W/2+X,top-500);g.scale(s,1);for(const[o,a,w]of trim||touch?[[-4+8*Math.sin(t*.9+s),.86,331]]:[[-6+7*Math.sin(t*.9+s),.72,330],[14+11*Math.sin(t*.6+2*s),.5,300]]){g.globalAlpha=a;g.drawImage(c,o-24,(w<330?-70:0)+16*Math.sin(t*.5+w),w,H*(w<330?1.12:1))}g.globalAlpha=1;g.restore();
    if(trim>1)continue;
    /* 땅과 허공에서 뻗는 손. 빛에 닿으면 움츠러들어요 */
    for(let i=0;i<3;i++){const u=.5+.5*Math.sin(t*(.7+i*.13)+i*2.2+s),y=[LMP.floor-16,LMP.floor-112,LMP.floor-222][i],k=[.8,1.05,.86][i],d=[4,-26,-20][i]+30*(1-u);if((X+s*d)*s>(s>0?x1:-x0)+20)continue;g.save();g.translate(W/2+X+s*(d+126*k),y-500);g.scale(s*k,k*(i===1?-1:1));g.rotate(.1*Math.sin(t*1.1+i*3)+(i===2?-.16:0));g.globalAlpha=.6+.4*u;put2(lmHands[i%2]);g.restore()}g.globalAlpha=1}}
function drawLampRun(t,dt){const m=mini,D=m.D,F=LMP.floor,v=m.ph===1?m.q.v[m.lap]:0,lx=lmX(m,D),R=lmR(m,D),T=calm?0:t,ly=LMP.y+(calm?0:Math.sin(t*1.7)*9),fl=calm?1:.94+.04*Math.sin(t*13)+.03*Math.sin(t*7.3);miniRoom(t,dt,{way:D,gy:F,run:v,dim:.4,glow:.35,veil:'#0d0507',
  back(n,lights){lmScenery(F,D,lx,R,lights,1);m.q.laps.forEach((s,i)=>{if(i)miniLine(s-D+lmX(m,s),D>=s-6,lights,60,F)});miniGround(F,D,m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]));lmDark(lx,R,n,lights);
    /* 빛기둥은 사람 뒤에 */
    g.save();g.globalCompositeOperation='lighter';g.translate(W/2+lx,ly-482);g.scale(R/75,(F-ly-16)/103);g.globalAlpha=.9*fl;put2(lmCone);g.restore();g.globalAlpha=1},
  body(n,lights){miniGems(m,lights);
    for(const o of m.O){if(o.k==='w'){const X=wfX(o,D);if(Math.abs(X)>MV.x1+150)continue;const hop=Math.abs(Math.sin(D*.09))*7,B=-o.dir;
        /* 달려온 자리에 남는 불 */
        shine(g,'#ff6a28',W/2+X+B*40,F-508,86,.5);if(trim<2)for(let i=0;i<5;i++){const u=(D*.03+i*.2)%1,k=.62*(1-u);lmFire(X+B*(44+i%2*8+u*96),F-2,k,.75+.3*Math.sin(T*17+i*2),.85*(1-u))}
        miniMob('wolf'+Math.round(o.s),'wolf',X,F-hop,o.dir);
        if(trim<2)for(let i=0;i<3;i++)lmFire(X+B*(36+i*24),F-44-hop-i*5,.66-i*.14,1.1+.25*Math.sin(T*15+i*1.7),.8-i*.2,B*(1.05+.12*Math.sin(T*9+i)));
        if(!calm&&Math.random()<dt*16)bits.push({x:W/2+X+B*50,y:F-540+Math.random()*30,vx:B*(40+Math.random()*90),vy:-40-Math.random()*50,c:'#ff9a4a',l:.6});
        lights.push([W/2+X,F-545,200,'#ff8a4a',.85],[W/2+X+B*70,F-512,110,'#ff6a2a',.6])}
      else{const Y=emY(o,D),X=emX(o,D);if(Y<-90||D>o.at+EMB.burn+20)continue;
        if(D<=o.at){for(let i=2;i>=0;i--)lmFire(X+Math.sin(T*11+i*2)*3*i,Y-i*17+6,.74-i*.13,1.5+.2*Math.sin(T*19+i),.9-i*.24);if(!calm)for(let i=0;i<3;i++){const u=(D/40+i/3)%1;shine(g,'#ffc46a',W/2+X+Math.sin(i*5+u*6)*12,Y-510-u*80,6*(1-u)+2,1-u)}g.save();g.translate(W/2+X,Y-500);g.rotate(D*.05);put2(lmCoal);g.restore();lights.push([W/2+X,Y-506,130,'#ff9a5a',.8])}
        else{const u=(D-o.at)/(EMB.burn+20),k=clamp((1-u)*2.2,0,1),b=clamp((D-o.at)/8,0,1);put2At(lmScorch,W/2+X,F-499);if(trim<2)puff('#2a1518',W/2+X+8*u,F-530-u*44,18+u*22,.5*(1-u));for(let i=0;i<4;i++)lmFire(X+(i-1.5)*9,F+1,(.42+.16*(i===1||i===2))*k*b,1+.32*Math.sin(T*(14+i)+i*1.9),.95,(i-1.5)*.13);if(!calm&&u<.3)for(let i=0;i<5;i++){const s=i-2;shine(g,'#ffb45a',W/2+X+s*u*110,F-506-Math.sin(u/.3*Math.PI)*(30-Math.abs(s)*7),6,1-u*3)}lights.push([W/2+X,F-512,140*k,'#ff9a5a',.85*k])}}}
    /* 떠가는 등불 */
    const x=W/2+lx,y=ly-500,w=calm?0:Math.sin(t*1.3)*.075+clamp((lmX(m,D+14)-lx)*.02,-.12,.12);if(!touch&&trim<2)shine(g,'#ffb050',x,y+4,150,.42*fl);g.save();g.translate(x,y);g.rotate(w);put2(lmLantern);shine(g,'#fff2c0',0,4,34*fl,.95);shine(g,'#ffcf7a',0,2,74*fl,.75);g.save();g.translate(0,16);g.scale(.42,.5*(calm?1:1+.1*Math.sin(t*12)));put2(lmFlame);g.restore();g.restore();
    /* 불티와 나방 */
    if(!calm&&Math.random()<dt*(trim?4:9))bits.push({x:x+(Math.random()-.5)*30,y:y+24,vx:-v*.4,vy:-20-Math.random()*40,c:'#ffd9a0',l:1});
    if(trim<2)for(let i=0;i<4;i++){const a=T*(1.1+i*.23)*(i%2?-1:1)+i*1.9,X=x+Math.cos(a)*(58+i*11),Y=y-6+Math.sin(a*1.3+i)*(26+i*6);g.save();g.translate(X,Y);g.rotate(Math.sin(a)*.5);g.scale(calm?.9:.35+.65*Math.abs(Math.sin(t*11+i*2)),.8);put2(lmMoth);g.restore()}
    lights.push([x,y+90,R*1.52,'#ffdca0',fl],[x,y+60,R*.98,'#ffcf8a',.5],[x,y+10,130,'#fff0c8',.95]);
    /* 어둠 속의 눈. 등불이 다가오면 감아요 */
    for(let i=0;i<8;i++){const X=((i*173+137-D*.5)%1240+1240)%1240-620,d=Math.abs(X-lx);if(d<R+50||calm&&i%2)continue;const b=Math.sin(t*.7+i*2.1);if(b<-.55)continue;const Y=F-540-i*53%170,a=clamp((d-R-50)/80,0,1),z=.75+i%3*.28;g.save();g.translate(W/2+X,Y);g.scale(z,z*clamp((b+.55)*5,.1,1)*((T*.9+i*.7)%4<.12?.12:1));g.globalAlpha=a;put2(lmEyes);g.restore();g.globalAlpha=1;lights.push([W/2+X,Y,44,'#ff9a5a',.8*a])}},
  over(n,lights){miniPits(m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]),F);for(const o of m.O){if(o.k==='e'){const p=(D-(o.at-EMB.warn))/EMB.warn;if(p>0&&p<1){const u=clamp(p*1.25,0,1);miniEdgeRed(()=>g.ellipse(W/2+o.x+(o.at-D),F-499,30-9*u,4.4,0,0,TAU),.35+.5*u,1.7)}}else{const X=wfX(o,D);if(Math.abs(X)>=MV.x1+20&&Math.abs(X)<MV.x1+470&&X*o.dir<0)climbWarn(o.dir,F-34,1-(Math.abs(X)-MV.x1)/470,t)}}
    /* 빛이 닿는 끝: 땅에 고인 빛과 양 끝의 옅은 자락 */
    g.save();g.globalCompositeOperation='lighter';g.translate(W/2+lx,F-497);g.save();g.scale(R/170,1);g.globalAlpha=.62*fl;put2(lmPool);g.restore();for(const s of[-1,1]){g.save();g.translate(s*R,0);g.scale(s,1+(calm?0:.05*Math.sin(t*2+s)));g.globalAlpha=.3;put2(lmVeil);g.restore();if(trim<2)for(let i=0;i<3;i++){const u=(T*.4+i/3+s*.1)%1;shine(g,'#ffd890',s*(R-6-i*5)+Math.sin(u*6+i)*4,-u*62,3.4,.9*Math.sin(u*Math.PI))}}g.restore();g.globalAlpha=1;
    for(const e of fighters()){const c=e===me||e===bot?e.cold||0:Math.abs(mnX(e)-lx)>R?.5:0;if(c>.05&&!e.bub){const u=clamp(c/LMP.grace,0,1);shine(g,'#0a0307',e.x,e.y-40,70,.9*u);for(const[i,s]of[[0,-1],[1,1]]){g.save();g.translate(e.x+s*(136-62*u),e.y+4-i*8);g.scale(s*.8,.8);g.rotate(calm?0:Math.sin(t*5+i)*.05);g.globalAlpha=.9*u;put2(lmHands[i]);g.restore()}g.globalAlpha=1;if(e===me)miniEdgeRed(()=>g.arc(e.x,e.y-42,46,-Math.PI/2,-Math.PI/2+TAU*u),.8,1.8)}}}})}
const LMBAKE=()=>[lmLantern,lmCone,lmPool,lmVeil,...lmHands,lmEyes,lmFlame,lmScorch,lmCoal,lmMoth,lmPost,trapArt,miniFilm,beadArt,miniSeed];
