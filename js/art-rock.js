/* ===== 바위 피하기의 그림 (js/mini-rock.js) =====
   바위는 돌등거북의 등과 같은 돌이에요: 면이 갈린 화강암, 이끼, 박힌 뿌리, 옛 등불지기의 새김.
   결(면과 금)은 구르고, 빛과 그늘(rkShade)은 제자리에 있어요. 반지름은 판정과 같고, 큰 바위의 앞면은 rkBig의 x 그대로예요 */
const RKL='#13262c',RKC=['#9aa895','#7a8a80','#5d6f6b','#435658','#33464a'];
/* 면이 갈린 바위 한 덩이. 치우친 가운데 면을 큰 면 몇 개가 둘러싸고, 그 사이로 금이 가요 */
function rkStone(q,R,seed,n,m){const r=rngOf(seed),ring=(k,l,w,o,X=0,Y=0)=>Array.from({length:k},(_,i)=>{const a=(i+o)/k*TAU+(r()-.5)*TAU/k*.5,d=R*(l+(r()-.5)*w);return[Math.cos(a)*d+X,Math.sin(a)*d+Y,a]}),A=ring(n,.95,.1,0),B=ring(m,.44,.3,.3,R*(r()-.5)*.5,R*(r()-.5)*.5);
  const D=L=>'M'+L.map(p=>`${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')+'Z',out=new Path2D(D(A));q.fillStyle=RKC[2];q.fill(out);q.save();q.clip(out);const lw=R/56;
  /* 가운데 고리의 점마다 바깥으로 금 하나씩. 그 사이가 큰 면이에요 */
  const near=B.map(b=>A.reduce((k,a,i)=>Math.hypot(a[0]-b[0],a[1]-b[1])<Math.hypot(A[k][0]-b[0],A[k][1]-b[1])?i:k,0)),seam=[];
  for(let i=0;i<m;i++){const j=(i+1)%m,L=[B[i]];for(let k=near[i];;k=(k+1)%n){L.push(A[k]);if(k===near[j])break}L.push(B[j]);const c=RKC[[1,3,0,2,4,1,3,2,0][(i+seed)%9]],x=L[1][0],y=L[1][1],e=L[L.length-2],d=q.createLinearGradient(x,y,e[0],e[1]);d.addColorStop(0,mix(c,'#0c1c22',.12));d.addColorStop(1,c);q.fillStyle=d;q.fill(new Path2D(D(L)));seam.push([B[i],A[near[i]],1]);if(r()<.55)seam.push([B[i],B[j],.7]);
    /* 큰 면 안의 깨진 턱 */
    const mx=(B[i][0]+B[j][0]+x+e[0])/4,my=(B[i][1]+B[j][1]+y+e[1])/4;q.fillStyle=RKC[(i*3+seed)%5];q.globalAlpha=.55;q.fill(new Path2D(D([[mx,my],[mx+(e[0]-mx)*.8,my+(e[1]-my)*.8],[e[0],e[1]],[mx+(B[j][0]-mx)*.7,my+(B[j][1]-my)*.7]])));q.globalAlpha=1}
  q.fillStyle=RKC[1];q.fill(new Path2D(D(B)));q.fillStyle=RKC[0]+'88';q.fill(new Path2D(D([B[0],B[1],[(B[1][0]+B[2][0])/2,(B[1][1]+B[2][1])/2]])));
  q.lineCap=q.lineJoin='round';/* 금은 바깥이 굵고 안으로 갈수록 가늘게 사라져요 */
  for(const[a,b,k]of seam){const x=(a[0]+b[0])/2+(r()-.5)*R*.2,y=(a[1]+b[1])/2+(r()-.5)*R*.2,X=lerp(b[0],x,.5)+(r()-.5)*R*.1,Y=lerp(b[1],y,.5)+(r()-.5)*R*.1,P=[[a[0],a[1]],[x,y],[X,Y],[b[0],b[1]]];for(const[o,c,w]of[[1.2*lw,'#cfe0cc44',1.2],[0,RKL,1]])for(let i=0;i<3;i++){q.strokeStyle=c;q.lineWidth=w*lw*(k===1?[.8,1.7,3.2][i]:[.9,1.5,.7][i]);q.beginPath();q.moveTo(P[i][0]+o,P[i][1]+o);q.lineTo(P[i+1][0]+o,P[i+1][1]+o);q.stroke()}}
  /* 잔금, 얼룩, 팬 자국 */
  for(let i=0;i<16;i++){const a=r()*TAU,l=R*Math.sqrt(r())*.95;oval(q,Math.cos(a)*l,Math.sin(a)*l,R*(.03+r()*.1),R*(.02+r()*.05),r()<.55?'#1b343a55':'#b9cbb644',r()*3)}
  for(let i=0;i<5;i++){const a=r()*TAU,l=R*(.3+r()*.6);let x=Math.cos(a)*l,y=Math.sin(a)*l,b=r()*TAU;q.strokeStyle='#142a31aa';q.lineWidth=1.2*lw;q.beginPath();q.moveTo(x,y);for(let k=0;k<3;k++){b+=(r()-.5)*1.3;q.lineTo(x+=Math.cos(b)*R*.1,y+=Math.sin(b)*R*.1)}q.stroke()}
  q.restore();return{r,out,lw}}
/* 가장자리에 붙은 이끼와 고사리 */
function rkMoss(q,R,L,r){for(const[a,w]of L){q.save();q.rotate(a+Math.PI/2);q.translate(0,-R*.9);for(let i=0;i<w;i++){const u=(i+.5)/w-.5,x=u*R*w*.075,d=x*x/(2*R);oval(q,x+(r()-.5)*R*.06,d+r()*R*.16,R*(.06+r()*.09),R*(.04+r()*.06),r()<.5?'#1b625f':'#258678');if(i%2)oval(q,x,d+R*.01,R*(.04+r()*.05),R*.022,'#7fd09a',r()-.5)}q.restore()}}
const rkEdgeDark=(q,R)=>{q.save();q.globalCompositeOperation='source-atop';const d=q.createRadialGradient(0,0,R*.55,0,0,R);d.addColorStop(0,'#07161b00');d.addColorStop(.75,'#07161b44');d.addColorStop(1,'#07161bcc');q.fillStyle=d;q.fillRect(-R*1.1,-R*1.1,R*2.2,R*2.2);q.restore()};
const RKR=56,rkRocks=[[71,9,4],[95,10,3],[121,9,4]].map(([seed,n,m],v)=>fxArt(118,118,59,59,q=>{const{r}=rkStone(q,RKR,seed,n,m);if(v===1){for(const[w,c]of[[7,RKL],[4,'#6a5a48'],[1.4,'#a08c6c88']]){q.strokeStyle=c;q.lineWidth=w;q.lineCap='round';q.beginPath();q.moveTo(-48,-20);q.bezierCurveTo(-20,-34,0,4,30,-6);q.quadraticCurveTo(42,-10,49,10);q.moveTo(4,-11);q.quadraticCurveTo(12,12,2,26);q.stroke()}}
  rkMoss(q,RKR,[[[.4,11],[2.9,8]],[[1.9,12],[4.6,7]],[[-.6,9],[1.2,6],[3.4,10]]][v],r);rkEdgeDark(q,RKR);brush(q,118*1.7,118*1.7,.8,.7)}));
const RKB=124,rkBoulder=fxArt(256,256,128,128,q=>{const{r,out}=rkStone(q,RKB,207,15,6);
  q.save();q.clip(out);/* 옛 등불지기의 새김: 등불을 둘러싼 고리 */
  for(const[o,c,w]of[[1.6,'#b4d2c266',2.2],[0,'#16333a',3.4]]){q.save();q.translate(o,o);q.strokeStyle=c;q.lineWidth=w;q.lineCap='round';for(const[a,b]of[[.2,1.5],[1.8,2.7],[3.1,4.9],[5.2,6.1]]){q.beginPath();q.arc(0,0,58,a,b);q.stroke()}for(let i=0;i<11;i++){const a=i/11*TAU;if(i%4===2)continue;q.beginPath();q.moveTo(Math.cos(a)*68,Math.sin(a)*68);q.lineTo(Math.cos(a+.04)*(i%2?82:77),Math.sin(a+.04)*(i%2?82:77));q.stroke()}q.stroke(new Path2D('M-13 -22Q0 -40 13 -22M-17 -20H17M-14 -20Q-22 4 -12 22H12Q22 4 14 -20M0 -8Q8 2 0 12Q-8 2 0 -8'));q.restore()}
  /* 감긴 뿌리 */
  for(const d of['M-126 40C-90 20 -84 66 -46 70C-20 74 -6 100 10 128','M-60 72C-52 90 -70 104 -66 124','M96 -96C70 -78 92 -52 74 -30C64 -16 78 0 70 14'])for(const[w,c]of[[13,RKL],[9,'#5a4d3f'],[2.6,'#94805f99']])ink(q,d,null,c,w);
  q.restore();rkMoss(q,RKB,[[-.3,8],[.9,13],[2.3,7],[3.5,12],[4.9,9]],r);for(const[a,s]of[[.75,1],[3.3,.9],[5.1,.8]]){q.save();q.rotate(a+Math.PI/2);q.translate(0,-RKB*.86);sprig(q,0,0,24*s,.5,'#1f6b58','#5cc394');sprig(q,6,2,19*s,-.5,'#1f6b58','#3f9a78');q.restore()}
  rkEdgeDark(q,RKB);brush(q,256*1.7,256*1.7,.9,.7)});
/* 제자리에 있는 빛과 그늘: 왼쪽 위의 숲빛, 오른쪽 아래의 어둠, 바닥에서 비치는 옅은 빛 */
const rkShade=fxArt(118,118,59,59,q=>{const R=RKR*.98;q.save();q.beginPath();q.arc(0,0,R,0,TAU);q.clip();let d=q.createRadialGradient(-26,-31,2,-16,-20,88);d.addColorStop(0,'rgba(222,246,220,.3)');d.addColorStop(.26,'rgba(176,214,192,.12)');d.addColorStop(.46,'rgba(8,28,34,.16)');d.addColorStop(.74,'rgba(3,14,20,.56)');d.addColorStop(1,'rgba(1,7,11,.82)');q.fillStyle=d;q.fillRect(-60,-60,120,120);
  /* 왼쪽 위 가장자리에 걸린 빛은 초승달처럼 번지게 */
  d=q.createRadialGradient(15,18,R*.86,15,18,R*1.42);d.addColorStop(0,'rgba(206,244,216,0)');d.addColorStop(1,'rgba(206,244,216,.7)');q.fillStyle=d;q.fillRect(-60,-60,120,120);
  d=q.createRadialGradient(20,46,2,20,50,34);d.addColorStop(0,'rgba(70,190,168,.24)');d.addColorStop(1,'rgba(70,190,168,0)');q.fillStyle=d;q.fillRect(-20,20,80,40);
  /* 바깥선이 울퉁불퉁해서 끝은 스며들게 */
  q.globalCompositeOperation='destination-in';d=q.createRadialGradient(0,0,R*.93,0,0,R*1.01);d.addColorStop(0,'#000');d.addColorStop(1,'#0000');q.fillStyle=d;q.fillRect(-60,-60,120,120);q.restore()});
function rkBall(art,R0,x,y,R,a,al=1){const k=R/R0;g.save();g.translate(W/2+x,y-500);g.scale(k,k);g.save();g.rotate(a);if(al<1)g.globalAlpha=al;put2(art);g.restore();if(al===1){const z=R0/RKR;if(z!==1)g.scale(z,z);put2(rkShade)}g.restore();g.globalAlpha=1}
/* 돌 조각과 나뭇잎 */
const rkChips=['M-11 4L-7 -8 4 -10 12 -1 6 8 -5 9Z','M-10 -2L-2 -10 10 -5 8 7 -6 8Z','M-8 6L-9 -5 1 -9 10 2 2 9Z'].map((d,i)=>fxArt(28,24,14,12,q=>{ink(q,d,RKC[3-i%2],RKL,2);ink(q,['M-7 -8L4 -10 2 0 -11 4Z','M-2 -10L10 -5 0 0 -10 -2Z','M-9 -5L1 -9 0 0 -8 6Z'][i],RKC[1])}));
const rkLeaf=['#3f9a78','#8fce96','#c9d28a'].map(c=>fxArt(22,12,11,6,q=>{ink(q,'M-10 0Q-3 -7 10 -1Q0 7 -10 0Z',c,'#0f3a38',1.4);ink(q,'M-8 0L8 -1',null,'#0f3a3888',1)}));
const rkBit=(L,i,x,y,a,s,al=1)=>{const p=L[Math.abs(i|0)%L.length];g.save();g.translate(W/2+x,y-500);g.rotate(a);g.scale(s,s);g.globalAlpha=al;put2(p);g.restore();g.globalAlpha=1};
const RKDUST='#a6cdb8',rkDust=(x,y,r,a)=>puff(RKDUST,W/2+x,y-500,r,a);
/* ----- 길가의 풍경: 석등, 고사리 말고도 선돌, 쓰러진 통나무, 그루터기 ----- */
const rkMonolith=art2(96,170,48,160,q=>{const r=rngOf(31);ink(q,'M-34 8L-30 -96 -18 -146 8 -152 26 -122 32 8Z',grad(q,-150,8,'#a4b8a6','#5f7f79','#2b484b'),RKL,2.6);ink(q,'M8 -152L26 -122 32 8H14L6 -110Z','#2d4c4f99');ink(q,'M-18 -146L6 -110 -4 -60 -30 -50M-4 -60L10 -20',null,'#1d3a3faa',2);ink(q,'M-12 -92Q-2 -108 8 -92M-14 -90H10M-12 -90Q-18 -74 -10 -62H6Q14 -74 8 -90',null,'#bfe8cf99',2);ink(q,'M-10 -46L-4 -40 -10 -34M0 -46L6 -40 0 -34',null,'#bfe8cf77',1.8);moss(q,-6,-148,44,r);moss(q,0,-2,66,r);moss(q,-20,-60,24,r);vineAt(q,20,-120,70,'#1f6b58','#5cc394');sprig(q,-30,4,34,-.5,'#1f6b58','#3f9a78')});
const rkLog=art2(220,92,110,80,q=>{const r=rngOf(8);ink(q,'M-96 -44Q-30 -54 40 -46L92 -50V-4Q20 6 -40 2L-98 4Q-108 -20 -96 -44Z',grad(q,-54,6,'#7d7560','#4b4c42','#1f2b2a'),RKL,2.6);for(let i=0;i<6;i++)ink(q,`M${-88+i*12} ${-38+i*7}q50 ${-6+r()*8} ${110-i*8} ${r()*6}`,null,'#16282a88',1.8);oval(q,92,-27,12,24,RKL);oval(q,92,-27,10,21,'#a08e6c');oval(q,93,-27,6,14,'#6d5f49');oval(q,93,-27,2.6,6,'#a08e6c');ink(q,'M-20 -48L-30 -74 -22 -76 -6 -48Z','#4b4c42',RKL,2);moss(q,-40,-48,90,r);moss(q,46,-46,50,r);for(const[x,s]of[[10,1],[22,.7],[-62,.8]]){ink(q,`M${x-2} -46L${x-1} ${-46-13*s}H${x+2}L${x+3} -46Z`,'#cfe8d8');ink(q,`M${x-9*s} ${-46-11*s}Q${x} ${-46-27*s} ${x+9*s} ${-46-11*s}Z`,'#7fd8d0','#134048',1.4)}sprig(q,-94,2,40,-.7,'#1f6b58','#3f9a78');sprig(q,70,4,30,.4,'#1f6b58','#5cc394')});
const rkStump=art2(140,110,70,100,q=>{const r=rngOf(19);ink(q,'M-58 8Q-36 -8 -32 -40L-36 -70 -22 -62 -12 -84 2 -66 16 -78 20 -60 34 -66 30 -36Q34 -8 60 8Q0 14 -58 8Z',grad(q,-80,8,'#81785f','#4a4a40','#1c2928'),RKL,2.6);ink(q,'M-18 -56Q-14 -24 -28 2M2 -58Q0 -22 6 4M20 -52Q18 -20 34 2',null,'#14262888',2.4);oval(q,2,-28,9,13,'#0c1a1d');moss(q,-4,-68,52,r);moss(q,-34,-4,44,r);moss(q,34,-2,36,r);sprig(q,-46,4,36,-.6,'#1f6b58','#5cc394');sprig(q,48,4,30,.6,'#1f6b58','#3f9a78')});
/* 큰 바위가 가까우면 떨고, 덮치면 밀려 넘어가요 */
function rkScenery(y,way,lights,front,go){const n=now(),st=235,{x0,x1}=MV,P=PROPS[1],K=[P[0],P[1],rkMonolith,rkStump,P[1],rkLog,P[0],rkStump];for(let i=Math.floor((x0+way-220)/st);i*st<x1+way+220;i++){const r=rngOf(1117+i*977),x=i*st+r()*130-way,a=K[((i%8)+8)%8],lamp=a===P[0],s=(lamp?.8:.85)+r()*.45,f=r()<.5?-1:1,d=x-front,near=clamp(1-(d-10)/260,0,1),tip=d<30?clamp((30-d)/90,0,1.15):0;g.save();g.translate(W/2+x,y-496);g.rotate(tip+(calm?0:near*(go?.05:.022)*Math.sin(n*31+i*2)));g.scale(s*f,s);g.globalAlpha=a===P[1]?.95:.88;put2(a);g.globalAlpha=1;g.restore();if(lamp)lights.push([W/2+x,y-500-a.ay*.6*s,130,herbHue(),.45]);if(near>.1&&!calm&&trim<2&&i%2){const u=(n*1.3+i*.37)%1;rkBit(rkLeaf,i,x+(u-.5)*50,y-a.ay*s*.8+u*u*120,u*7+i,.8,near*(1-u))}}}
/* ----- 구르는 바위 하나 ----- */
function rkRoll(o,X,Y,D,F){const v=(o.s|0)%3,a=(X-ROCK.home)/o.r,R=o.r,on=o.k!=='h',lift=clamp((F-R-Y)/168,0,1);
  oval(g,W/2+X,F-498,R*(1.05-.45*lift),4.5*(1-.4*lift),'#010b0dcc');
  if(on&&trim<2)for(let i=0;i<3;i++){const u=(D/46+i/3)%1;rkDust(X+R*.6+u*R*2+4,F-9-u*R*.7,R*(.42+u*.7)+4,.95*(1-u))}
  if(!on){const p=(o.s-D-ROCK.home)/o.w+o.ph/Math.PI,z=1-(p-Math.floor(p)),u=z/.4;if(u<1&&trim<2)for(const s of[-1,1]){rkDust(X+.62*z*o.w+s*(10+u*34),F-7-u*7,9+u*15,.55*(1-u));rkBit(rkChips,o.s+s|0,X+.62*z*o.w+s*(14+u*44),F-4-Math.sin(u*3.14)*26,u*8*s,.38,1-u)}
    if(!calm)for(const k of[2,1]){const E=D-k*8,q=rkX(o,E);rkBall(rkRocks[v],RKR,q,rkY(o,E),R*(1-k*.07),(q-ROCK.home)/R,.26-k*.07)}}
  rkBall(rkRocks[v],RKR,X,Y,R,a);
  if(on&&!calm)for(let i=0;i<3;i++){const u=(D/70+i/3+.1)%1;rkBit(i%2?rkLeaf:rkChips,i+(o.s|0),X+R*.4+u*(34+i*13),F-5-Math.sin(u*Math.PI)*(R*.55+i*7),u*9+i,i%2?.7:.42,1-u*u)}}
/* 떨어지는 바위: 먼저 부스러기가 새고, 떨어져서 조각나요 */
function rkDrop(o,X,D,F,t,lights){const u=rkFall(o,D),v=(o.s|0)%3,w=(D-(o.at-FALLR.warn))/(FALLR.warn-FALLR.drop),top=MV.y0;
  if(w<=0||D>o.at+FALLR.rest+80)return;
  if(u<0){if(!calm)for(let i=0;i<4;i++){const p=(D/60+i/4)%1;rkBit(i%2?rkLeaf:rkChips,i,X+Math.sin(i*2.7)*20,lerp(top-10,F-10,p*p),p*9+i,i%2?.75:.36,.8*clamp(w*3,0,1))}for(let i=0;i<2;i++)rkDust(X+(i-.5)*36,top+16,34,.4*clamp(w*2,0,1));return}
  if(u<1){const Y=lerp(-80,F-o.r,u*u);for(let i=1;i<4;i++)rkDust(X+Math.sin(i*2+D*.05)*5,Y-i*30,o.r*(.75-.12*i),.42-.09*i);oval(g,W/2+X,F-498,o.r*(.4+.6*u),4,`rgba(1,11,13,${(.3+.5*u).toFixed(2)})`);rkBall(rkRocks[v],RKR,X,Y,o.r,u*4);if(!calm)for(let i=0;i<3;i++)rkBit(rkLeaf,i,X+Math.sin(u*7+i*2.1)*(28+i*9),Y-26-i*24,u*8+i,.85);lights.push([W/2+X,Y-500,95,'#cfe9d8',.45]);return}
  const p=clamp((D-o.at)/126,0,1),q=1-(1-p)**2;for(let i=0;i<4;i++)rkDust(X+(i-1.5)*(16+q*36),F-10-q*(10+i%2*12),20+q*24,.6*(1-p));for(let i=0;i<8;i++){const s=i-3.5,h=26+(i*37%30);rkBit(rkChips,i,X+s*(7+q*27),F-7-Math.abs(Math.sin(Math.min(1,p*1.25)*Math.PI))*h*(1-Math.abs(s)*.1),s*p*3+i,.6+(i*7%5)*.14,Math.min(1,(1-p)*2.2))}}
/* 뒤쫓는 큰 바위: 앞면이 b.x+12쯤에 와요(전과 같은 자리) */
function rkChase(b,D,t,dt,F,lights){const R=ROCK.R,X=b.x-R*.93,{x0}=MV,hot=b.go?1:b.warn*.6,T=calm?0:t,near=clamp((b.x+620)/160,0,1);
  /* 앞으로 드리우는 그늘 */
  g.save();g.translate(W/2+b.x+36,F-497);g.scale(1,.09);shine(g,'#010708',0,0,190,.95*near);g.restore();
  if(b.x>x0-30){rkBall(rkBoulder,RKB,X,F-R+8,R,D/R);lights.push([W/2+b.x-60,F-500-R*1.3,190,'#d6f2e0',.8],[W/2+b.x-14,F-500-R*.5,120,'#9fd8c4',.5])}
  /* 먼지 벽: 바닥에서 말려 올라가요 */
  if(trim<2)for(let i=0;i<7;i++){const u=(T*(.55+hot*.5)+i/7)%1,x=Math.max(b.x,x0-24)-46+i%4*22+u*34,y=F-6-u*(60+i%3*46);rkDust(x,y,26+u*44+hot*12,(.46+hot*.24)*Math.sin(u*Math.PI)*near)}
  if(!calm)for(let i=0;i<6;i++){const u=(T*(1.1+.1*(i%3))+i*.171)%1,x=Math.max(b.x,x0-10)-40+u*(90+i%3*40)*(.7+hot*.6);rkBit(i%3===2?rkLeaf:rkChips,i,x,F-8-Math.sin(u*Math.PI)*(46+i*13)*(.7+hot*.6),u*10+i,i%3===2?.9:.4+(i%2)*.32,near*(1-u*u))}
  if(!calm&&b.go&&Math.random()<dt*20)burst(W/2+b.x-20+Math.random()*30,F-506,'#8fc4ae',1)}
function drawRock(t,dt){const m=mini,D=m.D,F=ROCK.floor,v=m.ph===1?m.q.v[m.lap]:0,b=rkBig(m,D),hot=b.go?1:b.warn;miniRoom(t,dt,{way:D,gy:F,run:v,veil:'#0b1c1e',
  back(n,lights){rkScenery(F,D,lights,b.x,b.go);m.q.laps.forEach((s,i)=>{if(i)miniLine(s-D+ROCK.home,D>=s-6,lights,60,F)});miniGround(F,D,m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]));for(const[s,y,w]of m.T)if(Math.abs(s-D)<MV.x1+150)miniPlat(s-D,y,w,'b',s%5|0)},
  body(n,lights){const{x0,x1}=MV,vis=(X,r)=>X>x0-r&&X<x1+r;miniGems(m,lights);
    for(const o of m.O){if(o.k==='f'){const X=o.s-D;if(vis(X,90))rkDrop(o,X,D,F,t,lights);continue}
      const X=rkX(o,D);if(!vis(X,o.r+70))continue;const Y=rkY(o,D);rkRoll(o,X,Y,D,F);lights.push([W/2+X-o.r*.3,Y-500-o.r*.3,o.r*3.2,'#dcf2e2',.8])}
    rkChase(b,D,t,dt,F,lights)},
  wash(){/* 바위 쪽에서 밀려오는 어둠 */const x=W/2+MV.x0;shine(g,'#010809',x-10,-300,250+90*hot,.55+.3*hot);if(trim<2&&v){/* 빠르기: 바람에 휩쓸린 잎 */
      for(let i=0;i<9;i++){const w=1240+i*40,X=((i*211-D*(1.25+(i%4)*.16))%w+w)%w-w/2,y=60+((i*83+D*.12*(1+i%2))%360);if(onView(X,20))rkBit(rkLeaf,i,X,y+Math.sin(D*.02+i)*14,(calm?0:D*.03*(i%2?1:-1))+i,.7+i%3*.25,.75)}}},
  over(n){miniPits(m.G.map(([s,w])=>[s-w/2-D,s+w/2-D]),F);const x0=MV.x0,x1=MV.x1;for(const o of m.O){if(o.k==='f'){const X=o.s-D,p=(D-(o.at-FALLR.warn))/FALLR.warn;if(p>0&&p<1&&X>x0&&X<x1){const u=clamp(p*1.2,0,1);miniEdgeRed(()=>g.ellipse(W/2+X,F-499,(o.r+8)*(1.5-.5*u),5,0,0,TAU),.35+.5*u,1.8)}}
      else{const X=rkX(o,D);if(X>x0-30&&X<x1+30)miniEdgeRed(()=>g.arc(W/2+X,rkY(o,D)-500,o.r+1,Math.PI*.62,Math.PI*1.38),.5,1.2);else if(X>=x1+30&&X<x1+430)swWarn(x1,o.k==='h'?F-120:F-o.r,1-(X-x1)/430,t)}}
    if(b.warn){g.save();g.setLineDash([13,10]);const X=W/2+ROCK.near+18;hazLine(X,-420,X,F-500,b.warn*(calm?.9:.72+.28*Math.sin(t*14)),2);g.restore()}}})}
const RKBAKE=()=>[...rkRocks,rkBoulder,rkShade,...rkChips,...rkLeaf,rkMonolith,rkLog,rkStump,trapArt,miniFilm,beadArt,miniSeed];
