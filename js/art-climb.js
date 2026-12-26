/* ===== 버섯 오르기의 그림 =====
   버섯 골짜기 방의 배경 위에 골짜기를 오르는 길을 그려요. 발판 셋(이끼 섬, 선반버섯, 엮은 덩굴), 쉬어 가는 큰 버섯, 튀는 버섯, 차오르는 독안개.
   윗면과 너비는 셈(js/mini-climb.js)과 같고, 움직이지 않는 조각은 CLART에 한 번만 구워요 */
const CLP={ink:'#0f0a30',deep:'#1c1450',mid:'#3a2f8a',lit:'#7a6ae0',edge:'#a9b8ff',cyan:'#9df3ff',pink:'#e9a8ff'};
const clRel={lit:'#dfe4ff',dark:'#6a62b4',gray:.08,brush:.8};
/* 윗면의 풀: 원래 발판과 같은 색, 같은 길이 */
const clGrass=(q,x0,x1,r,k=1)=>{for(let x=x0;x<x1;x+=5.5){const h=(4+r()*10)*k,l=(r()-.5)*8;ink(q,`M${x} 2Q${x+l*.3} ${-h*.6} ${x+l} ${-h}`,null,['#9df3ff','#c58cff','#5a4fc0','#6f62d8'][r()*4|0],1.7);if(r()<.1)oval(q,x+l,-h,1.9,1.9,'#d9fbff')}},
  clVineOn=(q,x,y,l,r)=>{vineAt(q,x,y,l,'#3b3aa0','#7f8cf0');if(r()<.6){oval(q,x,y+l+4,3.4,4.6,'#6b4fd0');oval(q,x-.6,y+l+5,1.7,2.4,'#d9fbff')}};
/* 선반버섯: 납작한 갓이 겹쳐 나고, 밑의 주름이 빛나요 */
const clShelfP=w=>q=>{const r=rngOf(300+w),cap=(x,y,hw,h,a)=>{ink(q,`M${x-hw} ${y+4}Q${x-hw*.6} ${y+h*.9} ${x} ${y+h}Q${x+hw*.6} ${y+h*.9} ${x+hw} ${y+4}Q${x} ${y+12} ${x-hw} ${y+4}Z`,grad(q,y,y+h,'#5f8fe0','#3b3f9c','#1c1450'),CLP.ink,2);
      for(let i=-7;i<=7;i++)ink(q,`M${x+i*hw*.125} ${y+8}Q${x+i*hw*.1} ${y+h*.6} ${x+i*hw*.045} ${y+h*.94}`,null,i%2?'#a9f0ffaa':'#7fb8ff77',1.3);
      ink(q,`M${x-hw} ${y+5}C${x-hw*.8} ${y-8} ${x+hw*.8} ${y-8} ${x+hw} ${y+5}Q${x} ${y+15} ${x-hw} ${y+5}Z`,grad(q,y-6,y+12,'#a78cf2','#6b4fc8','#40308a'),CLP.ink,2);ink(q,`M${x-hw*.94} ${y+2}C${x-hw*.7} ${y-6} ${x+hw*.3} ${y-6.5} ${x+hw*.8} ${y}`,null,'#e6d6ff',1.6)};
  /* 뒤와 밑에 작은 갓 */
  const s=r()<.5?-1:1;cap(s*w*.3,34,w*.17,20);cap(-s*w*.2,42,w*.13,16);cap(0,1,w/2+7,38);
  for(let i=0;i<9;i++){const u=(r()-.5)*.86;oval(q,u*w,2+Math.abs(u)*4+r()*3,4+r()*7,1.4+r()*1.6,'#d9c8ff66')}
  for(let i=0;i<4;i++)clVineOn(q,(r()-.5)*w*.7,26,16+r()*36,r);clGrass(q,-w/2,w/2,r,.62)};
/* 엮은 덩굴: 굵은 줄기 셋이 감긴 발판. 흔들리는 것은 양 끝을 매단 줄에 걸려 있어요 */
const clWeaveP=w=>q=>{const r=rngOf(500+w),n=5,tw=(ph,am,c,l,y0,wd)=>{const P=[];for(let i=-1;i<=n*2+1;i++){const u=i/(n*2);P.push([lerp(-w/2-10,w/2+10,u),y0+Math.sin(u*Math.PI*n+ph)*am])}stem(q,P,wd,wd*.9,c,l)};
  ink(q,`M${-w/2} 5Q0 30 ${w/2} 5Q${w*.3} 34 0 36Q${-w*.3} 34 ${-w/2} 5Z`,'#140d3c');
  tw(0,7,'#33289a','#7a6ae0',20,6);tw(2.1,7,'#4a3fb8','#a99cff',13,6.5);tw(4.2,3.5,'#6257d0','#d0d8ff',6,6);
  for(const s of[-1,1]){oval(q,s*(w/2+4),6,9,9,'#2f2580');q.lineWidth=2.4;q.strokeStyle='#8f86ee';for(const a of[8,4.4]){q.beginPath();q.arc(s*(w/2+4),6,a,0,TAU);q.stroke()}}
  for(let i=0;i<9;i++)oval(q,(r()-.5)*w*.9,4+r()*22,7,3.2,i%2?'#4a55c8':'#6f8cf0',r()*3);
  for(let i=0;i<3;i++){const x=(i-1)*w*.3+(r()-.5)*14,l=20+r()*22;clVineOn(q,x,30,l,()=>0)}clGrass(q,-w/2,w/2,r,.8)};
/* 쉬어 가는 곳: 골짜기를 가로지른 큰 버섯의 갓. 밑에는 빛나는 주름과 줄기, 등불 */
const clTerraceP=q=>{const r=rngOf(88);
  for(let i=0;i<9;i++){const x=(i-4)*9,l=60+r()*70;ink(q,`M${x} 70C${x*.6} 110 ${x*1.7+(r()-.5)*30} ${90+l*.5} ${x*1.3+(r()-.5)*50} ${92+l}`,null,i%2?'#2b2170':'#4a3fa8',5-Math.abs(i-4)*.7)}
  ink(q,'M-58 30C-44 70 -40 96 -22 128Q-6 148 4 150Q18 146 24 126C40 96 44 70 60 30Z',grad(q,30,150,'#6a5ad0','#3a2f8a','#1c1450'),CLP.ink,2.4);for(let i=-3;i<=3;i++)ink(q,`M${i*13} 42C${i*11} 76 ${i*8} 108 ${i*4} 138`,null,i%2?'#a9b8ff66':'#120c3688',2);mossOn(q,-10,58,40);
  ink(q,'M-418 6Q-300 48 -120 62Q0 70 120 62Q300 48 418 6Q0 26 -418 6Z',grad(q,4,66,'#6f9cf6','#4a4cb8','#231a60'),CLP.ink,2.4);
  for(let i=-26;i<=26;i++){const u=i/27,x=u*408;ink(q,`M${x} ${15-Math.abs(u)*7}Q${x*.9} ${40-u*u*22} ${x*.72} ${62-u*u*30}`,null,i%2?'#a9f0ff88':'#6f9cf055',1.5)}
  ink(q,'M-420 6C-380 -9 -200 -8 0 -8S380 -9 420 6Q300 24 0 25T-420 6Z',grad(q,-8,25,'#c4aaff','#8568e4','#4a3a9a'),CLP.ink,2.4);ink(q,'M-404 1C-340 -7 -180 -6 0 -6.500S260 -7 372 -2',null,'#e9dcff',1.8);
  for(let i=0;i<30;i++){const u=(r()-.5)*1.86;oval(q,u*400,5+r()*9,6+r()*13,1.8+r()*2.4,'#d9c8ff55')}
  for(const[x,y,s]of[[-300,44,1],[262,50,1.15],[-176,64,.8]]){q.save();q.translate(x,y);q.scale(s,s);ink(q,'M-34 4Q0 -14 34 4Q0 24 -34 4Z',grad(q,-8,18,'#8f76e0','#33318c'),CLP.ink,2);ink(q,'M-28 6Q0 14 28 6',null,'#a9f0ffaa',1.6);q.restore()}
  for(let i=0;i<13;i++)clVineOn(q,-390+i*65+(r()-.5)*30,20+(1-Math.abs(i-6)/6)*34,22+r()*48,r);clGrass(q,-408,408,r,.95)};
/* 튀는 버섯: 통통한 갓과 빛나는 주름, 이끼 뭉치에 뿌리내린 줄기 */
const clBounceP=q=>{const r=rngOf(61);for(let i=0;i<6;i++){const x=(i-2.5)*9;ink(q,`M${x} 96q${(r()-.5)*16} 14 ${(r()-.5)*20} ${20+r()*20}`,null,i%2?'#33289a':'#5a4fc0',2.4)}
  ink(q,'M-12 24C-8 52 -14 76 -24 98Q0 110 24 98C14 76 8 52 12 24Z',grad(q,24,104,'#e6ccff','#8f6cd0','#3b2a80'),CLP.ink,2.4);ink(q,'M-5 32C-3 56 -7 78 -12 96',null,'#fff4ff88',2.4);
  ink(q,'M-20 44Q0 56 20 44Q14 60 0 60T-20 44Z','#b592e6','#4f2f8a',1.2);mossOn(q,0,100,26);for(let i=0;i<9;i++)oval(q,-28+i*7,99+(i%3)*3,7,4.5,i%2?'#4a3fa8':'#6b62d8');
  ink(q,'M-66 22Q0 50 66 22Q0 34 -66 22Z',grad(q,20,42,'#ffd9f6','#c070d8'),CLP.ink,2);for(let i=-9;i<=9;i++)ink(q,`M${i*6.6} ${27-i*i*.05}Q${i*5} ${34-i*i*.06} ${i*2.4} 38`,null,'#ffffff99',1.3);
  ink(q,'M-68 23C-64 -15 64 -15 68 23Q0 41 -68 23Z',grad(q,-6,30,'#e08cf0','#9a3fc0','#4f1f80'),CLP.ink,2.4);ink(q,'M-60 13C-48 -7 14 -9 40 1',null,'#ffe0ff',2.4);
  for(const[x,y,a,b]of[[-34,8,10,5],[-6,1,8,4],[24,7,11,5.5],[48,16,6,4],[-52,18,6,3.6],[4,17,6,3.2]])oval(q,x,y,a,b,'#ffe6ffcc',x*.004)};
/* 뒤에 선 큰 버섯의 갓과 줄기. 멀리 있어서 작게 구워요 */
const clBigCapP=q=>{const r=rngOf(9);ink(q,'M-112 2Q0 34 112 2Q0 16 -112 2Z',grad(q,0,28,'#8fd8f0','#4a55b8'));for(let i=-10;i<=10;i++)ink(q,`M${i*10} ${10-i*i*.06}L${i*3} 22`,null,'#d9f6ff66',1.6);
    ink(q,'M-116 4C-112 -112 112 -112 116 4Q0 22 -116 4Z',grad(q,-84,10,'#8fb4e8','#5a62c0','#35308a'),'#1c1650',2.4);ink(q,'M-104 -12C-92 -70 -30 -82 20 -80',null,'#d9f0ff',3);for(const[x,y,s]of[[-62,-40,13],[-14,-62,10],[44,-44,16],[84,-14,8],[4,-22,8],[-88,-10,7]])oval(q,x,y,s*1.25,s,'#d0eeffaa',x*.004)},
  clBigStemP=q=>{const d=q.createLinearGradient(8,0,62,0);d.addColorStop(0,'#5f55b0');d.addColorStop(.3,'#4a3f98');d.addColorStop(1,'#1f1858');ink(q,'M18 0C22 90 14 200 8 300H62C54 200 46 90 50 0Z',d);ink(q,'M22 6C26 90 20 200 15 296M31 4C34 90 32 200 30 296',null,'#8f86e055',2)};
/* 안개 뭉치. 가로로 이어져요. 위는 옅은 자락, 아래로 갈수록 짙어요. L=[색, 뭉치 높이, 크기, 진하기]... */
const clFogP=(sd,L,deep)=>q=>{const r=rngOf(sd),b=q.createLinearGradient(0,54,0,170);b.addColorStop(0,deep+'00');b.addColorStop(.35,deep+'c0');b.addColorStop(1,deep);q.fillStyle=b;q.fillRect(0,54,640,116);
  for(const[c,y0,R0,al,n]of L){const[u,v,w]=hex(c);for(let i=0;i<n;i++){const x=(i+r()*.9)/n*640,y=y0+Math.sin(x/640*TAU*2+sd)*13+Math.sin(x/640*TAU*5+sd*2)*8+(r()-.5)*16,R=R0*(.7+r()*.7),sq=.62+r()*.25;for(const o of[-640,0,640]){const X=x+o;if(X+R<0||X-R>640)continue;q.save();q.translate(X,y);q.scale(1,sq);const d=q.createRadialGradient(0,-R*.34,0,0,0,R);d.addColorStop(0,`rgba(${u},${v},${w},${al})`);d.addColorStop(.5,`rgba(${u},${v},${w},${al*.62})`);d.addColorStop(1,`rgba(${u},${v},${w},0)`);q.fillStyle=d;q.fillRect(-R,-R,R*2,R*2);q.restore()}}}};
/* 구름 띠: 높이 오를수록 지나가요 */
const clCloudP=q=>{const r=rngOf(31);for(let i=0;i<26;i++){const u=r(),x=-200+u*400,R=(14+r()*26)*Math.sin(Math.PI*clamp(u,.12,.88)),d=q.createRadialGradient(x-R*.2,-R*.5,1,x,0,R);d.addColorStop(0,'rgba(226,214,255,.5)');d.addColorStop(.6,'rgba(150,130,220,.28)');d.addColorStop(1,'rgba(90,70,170,0)');q.fillStyle=d;q.beginPath();q.arc(x,0,R,0,TAU);q.fill()}};
/* 꼭대기의 달 고리: 덩굴이 초승달로 감기고 밤꽃이 피어요 */
const clCrownP=q=>{const r=rngOf(12),P=[];for(let i=0;i<=16;i++){const a=.62*Math.PI+i/16*1.76*Math.PI;P.push([Math.cos(a)*104,-122+Math.sin(a)*104])}stem(q,P,13,5,'#241a66','#8f86ee');stem(q,P.map(([x,y],i)=>[x*(1+.05*Math.sin(i*1.9)),y+7*Math.cos(i*1.9)]),6,3,'#40359c','#c9d6ff');
  for(let i=0;i<34;i++){const a=.6*Math.PI+r()*1.8*Math.PI,k=104+(r()-.5)*24;oval(q,Math.cos(a)*k,-122+Math.sin(a)*k,9,3.8,i%2?'#4a55c8':'#7f9cf6',a+r())}
  for(const a of[.64,.82,1.1,1.36,1.64,1.92,2.18,2.36])for(let i=0,x=Math.cos(a*Math.PI)*106,y=-122+Math.sin(a*Math.PI)*106;i<6;i++){q.save();q.translate(x,y);q.rotate(i*TAU/6+a);ink(q,'M0 0Q-6 -8 0 -17Q6 -8 0 0Z',grad(q,-17,0,'#ffffff','#c9b2ff'),'#3b2f80',1.4);q.restore();if(i===5)oval(q,x,y,3.4,3.4,'#ffe9a8')}
  for(const s of[-1,1])clGrass(q,s*52-26,s*52+26,r,1.4)};
/* 등불을 거는 고사리 기둥 */
const clPostP=q=>{ink(q,'M-6 4C-2 -40 -12 -86 2 -112C14 -134 40 -126 38 -106C36 -92 20 -92 20 -104',null,CLP.ink,9);ink(q,'M-6 4C-2 -40 -12 -86 2 -112C14 -134 40 -126 38 -106C36 -92 20 -92 20 -104',null,'#5a4fc0',5.4);ink(q,'M-8 2C-4 -40 -14 -86 0 -112C10 -128 26 -130 34 -118',null,'#a9b8ff',1.6);for(let i=0;i<6;i++)for(const s of[-1,1])oval(q,-6+s*9,-18-i*15,8,3,s<0?'#4a55c8':'#7f9cf6',s*-.5)};
/* 이름:[너비, 높이, 원점 x, y, 크기, 그리기, 입체감] */
const CLART={bounce:[156,160,78,18,1.15,clBounceP,clRel],terrace:[900,240,450,22,.74,clTerraceP,clRel],bcap:[250,124,125,92,.62,clBigCapP,{...clRel,brush:1}],bstem:[70,300,35,0,.5,clBigStemP],fogA:[640,170,0,0,.62,clFogP(5,[['#5a2596',66,60,.7,12],['#8a45c4',50,40,.6,13],['#2c0f5a',70,30,.5,9],['#d49af4',34,24,.4,13]],'#3a1470')],fogB:[640,170,0,0,.62,clFogP(8,[['#3a1470',80,64,.85,13],['#6a2ca4',58,44,.7,13],['#260b52',84,34,.75,12],['#a45cd2',44,24,.5,14],['#14042e',138,56,.9,12]],'#1a063a')],cloud:[520,110,260,58,.45,clCloudP],post:[80,140,24,130,1,clPostP,clRel],crown:[270,250,135,240,.72,clCrownP,clRel]};
const clPic=k=>miniPic('cl_'+k,S=>{const q=CLART[k],K=S*q[4],c=tile(q[0],q[1],p=>{p.translate(q[2],q[3]);q[5](p)},K);if(q[6]){c.getContext('2d').setTransform(1,0,0,1,0,0);relief(c,K,q[6])}return c}),
  clPut=(k,x,y,sx=1,sy=sx)=>{const q=CLART[k],c=clPic(k);if(sx<0){g.save();g.translate(x,y);g.scale(sx,sy);g.drawImage(c,-q[2],-q[3],q[0],q[1]);g.restore()}else g.drawImage(c,x-q[2]*sx,y-q[3]*sy,q[0]*sx,q[1]*sy)};
/* 발판: 너비는 두 가지만 구워서 조금 늘려 써요. 0 이끼 섬(원래 발판) 1 선반버섯 2 엮은 덩굴 */
const clSizeOf=w=>w<174?156:196;
const clPlatPic=(v,w)=>v?miniPic('clp'+v+w,()=>{const c=tile(w+80,150,q=>{q.translate(40+w/2,40);(v===1?clShelfP:clWeaveP)(w)(q)},PX);c.getContext('2d').setTransform(1,0,0,1,0,0);return relief(c,PX,clRel)}):miniPic('platb'+w+'_0',()=>paintPlat({w,k:'b'},0));
function clPlat(x,y,w0,v){const w=clSizeOf(w0),k=w0/w;g.drawImage(clPlatPic(v,w),W/2+x-(w/2+40)*k,y-540,(w+80)*k,150)}
/* 안개, 홀씨, 자취: 빛나는 조각 */
const clWisp=fxArt(70,150,35,140,q=>{for(const[w,a]of[[15,.1],[8,.2],[3,.4]]){q.strokeStyle=`rgba(222,150,255,${a})`;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(-4,8);q.bezierCurveTo(-26,-30,24,-52,2,-88);q.bezierCurveTo(-12,-112,14,-130,20,-112);q.bezierCurveTo(22,-100,8,-98,8,-108);q.stroke()}}),
  clBub=fxArt(28,28,14,14,q=>{const d=q.createRadialGradient(-3,-4,1,0,0,11);d.addColorStop(0,'rgba(255,226,255,.55)');d.addColorStop(.6,'rgba(190,96,236,.32)');d.addColorStop(.92,'rgba(246,190,255,.9)');d.addColorStop(1,'rgba(246,190,255,0)');q.fillStyle=d;q.beginPath();q.arc(0,0,11,0,TAU);q.fill();oval(q,-4,-4.500,2.6,1.7,'#ffffff',-.6)}),
  clSpore=fxArt(84,84,42,42,q=>{const r=rngOf(3);for(let i=0;i<9;i++){const a=i*2.4,l=i?14+r()*8:0,x=Math.cos(a)*l,y=Math.sin(a)*l,R=13+r()*7,d=q.createRadialGradient(x-R*.3,y-R*.4,1,x,y,R);d.addColorStop(0,'rgba(226,160,246,.42)');d.addColorStop(.55,'rgba(150,72,196,.34)');d.addColorStop(1,'rgba(84,30,130,0)');q.fillStyle=d;q.beginPath();q.arc(x,y,R,0,TAU);q.fill()}for(let i=0;i<5;i++)oval(q,(r()-.5)*50,(r()-.5)*50,1.4,1.4,'#ffdcff')}),
  clTrail=fxArt(130,56,6,28,q=>{for(const[y,l,w,a]of[[-15,84,5,.26],[0,116,8,.3],[13,72,5,.26],[-6,100,2,.6],[8,90,1.6,.5]]){const d=q.createLinearGradient(0,0,l,0);d.addColorStop(0,`rgba(214,186,255,${a})`);d.addColorStop(1,'rgba(140,110,240,0)');q.strokeStyle=d;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(2,y*.5);q.quadraticCurveTo(l*.4,y*1.3,l,y);q.stroke()}});
/* 놀이가 시작되기 전, 안개가 덮는 동안 한 장에 하나씩 구워 둬요 */
function clBakeOne(){if(!miniArt?.strip||miniArt.ep!==R.ep)return miniStrip();for(const k in CLART)if(!miniArt['cl_'+k])return clPic(k);for(const v of[0,1,2])for(const w of[156,196])if(!miniArt[v?'clp'+v+w:'platb'+w+'_0'])return clPlatPic(v,w);[clWisp,clBub,clSpore,clTrail,trapArt,beadArt].find(a=>!a.used&&a.c)}
/* 튀는 버섯: 누가 막 튀어 올랐으면 갓이 눌렸다 되돌아와요 */
function clBounce(m,i,x,y,n,t,lights){const L=m.clHop??={},X=W/2+x,Y=y-500;for(const e of fighters())if(!e.bub&&(e.vy||0)<-720&&Math.abs(e.x-X)<78&&e.y<Y+8&&e.y>Y-80&&n-(L[i]||-9)>.45){L[i]=n;if(!calm)for(let j=0;j<9;j++)bits.push({x:X+(Math.random()-.5)*110,y:Y+4,vx:(Math.random()-.5)*150,vy:-40-Math.random()*90,c:'#ffc8f4',l:.5+Math.random()*.5})}
  const u=n-(L[i]??-9),s=u<.5?Math.sin(u*19)*Math.exp(-u*7)*.34:calm?0:Math.sin(t*2.2+i)*.012;shine(g,'#ff9ae8',X,Y+30,60,.5+.12*Math.sin(t*2.4+i));clPut('bounce',X,Y+96*(s),1+s*.55,1-s);
  if(u<.55){const p=u/.55;for(const f of[-1,1])for(let j=0;j<2;j++){const R=(26+p*30)*(1-j*.3);g.globalAlpha=(1-p)*.8;g.drawImage(clSpore.c,X+f*(40+p*44+j*14)-R,Y+14-p*16-j*12-R,R*2,R*2)}g.globalAlpha=1}
  lights.push([X,Y+10,135,'#ffb8f0',.62])}
/* 흔들리는 발판을 매단 덩굴 둘. 화면 위로 이어져요 */
function clRopes(q,x,y,w){const X=W/2+x,Y=y-500,T=MV.y0-520,h=Y-T,lean=(q[0]-x)*.5;if(h<20)return;g.lineCap='round';for(const s of[-1,1]){const x0=X+s*(w/2+4),x1=x0+lean-s*w*.1;for(const[c,l]of[['#0f0a30',4.4],['#443c9c',1.7]]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.moveTo(x0,Y+4);g.quadraticCurveTo(x0+s*7,Y-h*.5,x1,T);g.stroke()}
    for(let i=1;i<12;i++){const v=i*34;if(v>h)break;const u=v/h,a=(1-u)*(1-u),b=2*u*(1-u),c=u*u;oval(g,a*x0+b*(x0+s*7)+c*x1+(i%2?4:-4),Y-v,5.4,2.4,i%2?'#4a55c8':'#7f9cf6',i%2?.6:-.6)}}}
/* 중간 지점: 고사리 기둥 둘 사이에 등불을 걸어요. 꼭대기에는 달 고리 */
function clRest(y,lit,top,t,lights){const Y=y-500;if(top){clPut('crown',W/2,Y+6);shine(g,'#dfe6ff',W/2,Y-120,104,.5+.06*Math.sin(t*1.3));lights.push([W/2,Y-120,230,'#cfdcff',.95])}
  for(const s of[-1,1])clPut('post',W/2+s*318,Y+2,-s,1);const n=top?4:5,y0=Y-104,sag=34;g.strokeStyle='#1a1246';g.lineWidth=2.6;for(const s of top?[-1,1]:[0]){const a=s?s*296:-296,b=s?s*98:296,cx=(a+b)/2;g.beginPath();g.moveTo(W/2+a,y0);g.quadraticCurveTo(W/2+cx,y0+sag*2,W/2+b,s?y0-20:y0);g.stroke();
    const N=s?2:5;for(let k=1;k<=N;k++){const u=k/(N+1),X=W/2+lerp(lerp(a,cx,u),lerp(cx,b,u),u),e=s?y0-20:y0,V=lerp(lerp(y0,y0+sag*2,u),lerp(y0+sag*2,e,u),u);g.save();g.translate(X,V);g.rotate(Math.sin(t*1.4+k*1.7)*.09);if(lit)shine(g,'#ffcf7a',0,20,34,.6);g.globalAlpha=lit?1:.55;g.drawImage(lanternArt,-12,-1,24,35);g.restore();g.globalAlpha=1;if(lit)lights.push([X,V+18,120,'#ffd376',.75])}}
  if(lit)for(const s of[-1,1])lights.push([W/2+s*318,Y-60,120,'#ffd376',.4])}
/* 뒤쪽의 큰 버섯들: 높은 것부터 그려서 줄기가 아래 갓의 뒤로 숨어요 */
function clGiants(D,F,lights){for(let i=16;i>=0;i--){const h=230+i*250,y=F-(h-D*.72)+60;if(y<-90||y>1000)continue;const r=rngOf(i*31+7),s=i%2?-1:1,x=W/2+s*(338+r()*104),k=1+r()*.5,Y=y-500,B=MV.y1-500;g.globalAlpha=.86;if(Y<B)g.drawImage(clPic('bstem'),x-35*k,Y,70*k,Math.max(300*k,B-Y+10));g.globalAlpha=.9;if(y<640)clPut('bcap',x,Y,k*s,k);g.globalAlpha=1;if(y<640){lights.push([x,Y+6,150,'#8fdcff',.4])}}}
function drawClimb(t,dt){const m=mini,D=m.D,F=CLIMB.floor,T=calm?0:t,line=MV.y1-534;miniRoom(t,dt,{way:300,up:D*.17,gy:F,front:'top',veil:'#150c2a',
  back(n,lights){
    if(trim<2)for(let i=0;i<5;i++){const h=640+i*330,y=F-(h-D*.5)-60;if(y<-60||y>560)continue;const x=((i*397+T*(9+i*3))%1500)-750;g.globalAlpha=.85;clPut('cloud',W/2+x,y-500,(i%2?-1:1)*(1.25+i%3*.3),1.1);g.globalAlpha=1}
    /* 오를수록 달빛이 내려와요 */
    const up=clamp((D-700)/2500,0,1);if(up>0)lights.push([W/2+MV.x1*.24,MV.y0-500+120,330,'#cfdcff',.75*up]);
    clGiants(D,F,lights);if(D<420){miniScenery(F+D,300,lights,4);miniGround(F+D,300)}
    m.T.forEach((q,i)=>{const y=clY(q[1],D);if(y<-110||y>640)return;const x=clX(q,D);
      if(q[2]>600){clPut('terrace',W/2+x,y-500);lights.push([W/2-210,y-470,170,'#8fb8ff',.42],[W/2+210,y-470,170,'#8fb8ff',.42]);return}
      if(q[3]==='m')return clBounce(m,i,x,y,n,T,lights);if(q[4])clRopes(q,x,y,q[2]);const v=q[4]?2:i%3===1?1:i%7===3?2:0;clPlat(x,y,q[2],v);if(v===1)lights.push([W/2+x,y-476,95,'#8ff0ff',.4])});
    m.laps.forEach((s,i)=>{if(!i)return;const y=clY(s+(i===3?40:60),D);if(y>-90&&y<640)clRest(y,D>=s-6||i===3,i===3,T,lights)})},
  body(n,lights){miniGems(m,lights);for(const o of m.O){if(o.k==='b'){const X=batX(o,D),Y=batY(o,D);if(Math.abs(X)>MV.x1+60)continue;const x=W/2+X,y=Y-500;shine(g,'#a98cff',x,y,44,.5);g.save();g.translate(x-o.s*8,y);g.scale(-o.s,1+.16*Math.sin(T*16+o.at));put2(clTrail);g.restore();miniMob('bat'+Math.round(o.at),'bat',X,Y+14,o.s);if(!calm&&Math.random()<dt*9)bits.push({x:x-o.s*20,y:y+(Math.random()-.5)*20,vx:-o.s*30,vy:-10,c:'#cbb2ff',l:.6});lights.push([x,y,125,'#c9b2ff',.75])}
      else{const y=clY(o.h,D);if(y<-90||y>620)continue;const p=puffAt(o,D),a=p.w>.05||p.go?{k:'puff',t0:n-(p.go?ACT.puff.w+(1-p.go)*.4:p.w*ACT.puff.w),n:0,seen:new Set()}:null,x=W/2+o.x,Y=y-526;
        if(p.w>.2&&!calm)for(let i=0;i<6;i++){const u=(p.w*2.2+i/6)%1,b=i*1.05+o.ph;shine(g,'#ffc8ff',x+Math.cos(b)*(PUFF-8)*(1-u),Y+Math.sin(b)*(PUFF-8)*(1-u),6,.8*u*p.w)}
        if(p.go){const u=1-p.go;for(let i=0;i<4;i++)clCloudlet(x,Y,i*1.57+o.ph,PUFF*.5*ease(Math.min(1,u*2.4)),44,p.go,u)}
        miniMob('sh'+Math.round(o.h),'shroom',o.x,y,o.x>0?-1:1,{act:a});if(p.go){const u=1-p.go;for(let i=0;i<5;i++)clCloudlet(x,Y,i*1.256+o.ph+.6,PUFF*.62*ease(Math.min(1,u*2)),34,p.go*.9,u);lights.push([x,Y,150,'#d08aff',.45*p.go])}lights.push([x,y-540,120,'#d9a0ff',.5])}}
    for(const[i,x]of[-340,0,350].entries())lights.push([W/2+x+Math.sin(T*.3+i*2)*60,line+10,190,'#b45cf0',.7+.15*Math.sin(T*1.1+i*2)])},
  wash(n){clFog(T,line)},
  over(n){for(const o of m.O){if(o.k==='b'){const u=1-(o.at-D)/80;if(u>0&&u<1)climbWarn(o.s,o.y,u,t);continue}const y=clY(o.h,D);if(y<-90||y>620)continue;const p=puffAt(o,D);if(p.w>.12||p.go)miniEdgeRed(()=>g.arc(W/2+o.x,y-526,PUFF-6,-Math.PI/2,-Math.PI/2+TAU*(p.go?1:p.w)),p.go?.75:.3+.35*p.w,1.6)}
    miniEdgeRed(()=>{for(let x=-560;x<=560;x+=16){const X=W/2+x,Y=line+Math.sin(x*.03+t*1.6)*5;x<=-560?g.moveTo(X,Y):g.lineTo(X,Y)}},.4,1.2)}})}
const clCloudlet=(x,y,a,l,R,al,u)=>{g.save();g.globalAlpha=Math.min(1,al*1.5);g.translate(x+Math.cos(a)*l,y+Math.sin(a)*l*.85);g.rotate(a+u*1.2);const s=R/40*(.6+.5*Math.min(1,u*2));g.scale(s,s);put2(clSpore);g.restore()};
/* 차오르는 독안개: 뒤의 밝은 뭉치, 피어오르는 자락과 방울, 앞의 어두운 뭉치. 꼭대기가 붉은 선에 닿아요 */
function clFog(t,line){const x0=W/2+MV.x0,x1=W/2+MV.x1,row=(k,y,v,s)=>{const w=640*s,o=((t*v)%w+w)%w;for(let x=x0-o;x<x1;x+=w)g.drawImage(clPic(k),x,y,w+.6,170*s)};
  row('fogA',line-30+Math.sin(t*.7)*4,13,1);
  if(trim<2){for(let i=0;i<6;i++){const u=calm?.5:(t*.13+i*.377)%1,k=Math.floor(t*.13+i*.377),x=x0+(((i*.618+k*.37)%1)*.94+.03)*vw,s=(i%2?-1:1)*(.7+.4*u);g.save();g.globalAlpha=Math.sin(u*Math.PI)*.75;g.translate(x+Math.sin(u*5+i)*10,line+34-u*74);g.scale(s,.62+.5*u);put2(clWisp);g.restore()}
    for(let i=0;i<8;i++){const u=calm?.4:(t*(.24+i%3*.05)+i*.29)%1,k=Math.floor(t*(.24+i%3*.05)+i*.29),x=x0+((i*.381+k*.23)%1)*vw+Math.sin(u*7+i)*7,r=(4+i%4*2.2)*(u>.9?1+(u-.9)*7:.5+.5*Math.min(1,u*3));g.globalAlpha=u>.9?(1-u)*10:Math.min(1,u*5);g.drawImage(clBub.c,x-r*1.27,line+22-u*88-r*1.27,r*2.54,r*2.54)}g.globalAlpha=1}
  row('fogB',line-6+Math.sin(t*.9+2)*5,-24,1);g.globalAlpha=1}
/* 옆에서 날아올 자리의 가는 표시. s=1 왼쪽에서, -1 오른쪽에서 */
function climbWarn(s,y,u,t){const a=(.3+.6*clamp(u,0,1))*(calm?1:.75+.25*Math.sin(t*16)),x=s>0?MV.x0:MV.x1;miniEdgeRed(()=>{for(const o of[0,11]){const X=W/2+x+s*(20+o);g.moveTo(X,y-511);g.lineTo(X+s*11,y-500);g.lineTo(X,y-489)}},a,2)}
