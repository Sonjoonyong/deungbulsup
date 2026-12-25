/* ===== 기본 공격의 손맛: 휘두른 자국, 쏘는 순간, 맞은 자리. 누가 언제 때렸는지 읽기만 해요 ===== */
const BLOW={guard:'#8fe9dc',stone:'#ffc266',hunter:'#a9ecff',shade:'#c79bff',herb:'#a6f08e',bard:'#ffdc8a'};
/* 초승달 자국: 색마다 한 번만 그려요. 반지름 100, 오른쪽을 봐요 */
const sweepArt={};
const sweepOf=c=>sweepArt[c]??=fxArt(250,250,125,125,q=>{
  const cres=(r,a0,a1,w,x)=>{const p=new Path2D();p.arc(0,0,r,a0,a1);p.arc(-w*Math.cos((a0+a1)/2),-w*Math.sin((a0+a1)/2),r*.985,a1,a0,true);p.closePath();q.fillStyle=x;q.fill(p)};
  shine(q,c,62,8,88,.55);cres(110,-1.75,1.15,46,c+'59');cres(106,-1.55,1.1,32,c);cres(103,-1.25,1.02,17,'#fffdf0');
  q.lineCap='round';for(let i=0;i<6;i++){q.strokeStyle=i%2?c:'#fffdf0';q.lineWidth=2.6-i*.3;q.globalAlpha=.8-i*.1;q.beginPath();q.arc(0,0,84-i*9,-1.5+i*.16,.35+i*.12);q.stroke()}q.globalAlpha=1;
  glint(q,64,84,24)});
const ramArt=fxArt(110,150,40,75,q=>{shine(q,'#8fe9dc',14,0,58,.8);for(const[z,f,w]of[[1,'#8fe9dc55',3],[.72,'#d8fff566',2.4]])ink(q,`M${-8*z} ${-62*z}Q${46*z} ${-54*z} ${52*z} 0Q${46*z} ${54*z} ${-8*z} ${62*z}Q${18*z} 0 ${-8*z} ${-62*z}Z`,f,'#eafff8',w);ink(q,'M22 -20L33 0 22 20 11 0Z','#fff0b8','#d79a3c',1.6)});
/* 적이 벤 자국: 안으로 옅게 번지고 바깥 날만 또렷한 진홍빛 */
let foeSweep=null;
const foeSweepArt=()=>foeSweep??=fxArt(250,250,125,125,q=>{const N=80,at=i=>-1.8+2.9*i/N,d=q.createRadialGradient(0,0,56,0,0,109);[[0,DNG+'00'],[.45,DNG+'2e'],[.8,DNG+'96'],[.95,DNG+'e6'],[1,DNGL]].forEach(k=>d.addColorStop(...k));q.lineCap='butt';
  q.fillStyle=d;q.beginPath();for(let i=0;i<=N;i++)q.lineTo(Math.cos(at(i))*108,Math.sin(at(i))*108);for(let i=N;i>=0;i--){const r=108-44*Math.sin((i/N)**1.25*Math.PI)**.9;q.lineTo(Math.cos(at(i))*r,Math.sin(at(i))*r)}q.fill();
  for(const[c,o,m]of[[DNGD,112,3.4],[DNG,110,2.2],[DNGL,107.5,1.5]])for(let i=0;i<N;i++){const u=i/N;q.globalAlpha=Math.min(1,u*2.2)*(u>.92?(1-u)*12:1);q.strokeStyle=c;q.lineWidth=.4+m*u;q.beginPath();q.arc(0,0,o,at(i),at(i)+2.9/N+.012);q.stroke()}
  q.globalAlpha=1;for(let i=0;i<4;i++){q.globalAlpha=.4-i*.07;q.strokeStyle=DNGL;q.lineWidth=.9;q.beginPath();q.arc(0,0,92-i*9,-1+i*.2,.7-i*.05);q.stroke()}q.globalAlpha=1});
function drawSlash(s,p){
  const e=s.e,r=e.r,f=s.f,u=1-(1-p)**2.6,x=e.x+f*6,y=e.y-38,z=s.big/100,A=1-p**2.2;g.globalAlpha=A;g.translate(x,y);g.scale(f,1);
  if(r==='guard'){g.save();g.translate(26+u*(s.big*.62),2);g.scale(.62+u*.45*z*1.3,.62+u*.45*z*1.3);put2(ramArt);g.restore();g.globalAlpha=A*.8;for(let i=0;i<4;i++){const Y=-30+i*20;g.drawImage(streak('#8fe9dc'),14+u*30,Y-4,s.big*.8*(1-p*.6),8)}return}
  const up=s.kind===2;g.save();g.scale(z*1.12,(up?-1:1)*z*1.02);g.rotate(calm?.1:-1.25+u*1.45);put2(s.c===DNG?foeSweepArt():sweepOf(s.c));g.restore();
  if(s.kind===3){g.save();g.scale(z*1.02,-z);g.rotate(calm?.1:-.9+u*1.1);g.globalAlpha=A*.75;put2(sweepOf('#c79bff'));g.restore();g.globalAlpha=A;glint(g,s.big*.8,0,46*(1-p)+10)}}
/* 맞은 자리에 직업마다 다른 모양이 터져요 */
const star=(n,R,r,j=0)=>{let d='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n,k=i%2?r:R*(1-(i%4?j:0));d+=(i?'L':'M')+(Math.cos(a)*k).toFixed(1)+' '+(Math.sin(a)*k).toFixed(1)}return d+'Z'};
const hitArt={};
const hitOf=k=>hitArt[k]??=fxArt(120,120,60,60,q=>{const c=BLOW[k],D=mix(c,'#0a2230',.62);shine(q,c,0,0,56,.75);
  if(k==='guard'){ink(q,star(6,46,30),c,D,3);ink(q,star(6,30,24),'#f4fffb');ink(q,'M0 -17L13 -9V6Q8 15 0 19Q-8 15 -13 6V-9Z',c,D,2)}
  else if(k==='stone'){ink(q,star(8,54,25,.3),c,D,3.2);ink(q,star(8,34,16,.3),'#fff6d8');for(let i=0;i<5;i++){q.save();q.rotate(i*1.256+.4);ink(q,'M40 -7L52 -3 48 7 38 5Z','#a88a66','#33281f',2);q.restore()}}
  else if(k==='hunter'){ink(q,star(4,56,8),c,D,2.4);q.save();q.rotate(.785);ink(q,star(4,32,6),'#ffffff');q.restore();ink(q,star(4,38,5),'#ffffff')}
  else if(k==='shade'){for(const a of[.62,-.75]){q.save();q.rotate(a);ink(q,'M-56 5Q0 -19 56 -5Q0 3 -56 5Z',c,D,2.4);ink(q,'M-42 1Q0 -11 42 -4Q0 -1 -42 1Z','#ffffff');q.restore()}}
  else if(k==='herb'){for(let i=0;i<7;i++){q.save();q.rotate(i*TAU/7);ink(q,`M10 0Q26 -15 ${i%2?42:50} 0Q26 15 10 0Z`,i%2?'#7fd98a':c,D,2.2);ink(q,'M14 0H38',null,'#f2ffe2',1.6);q.restore()}oval(q,0,0,12,12,'#fffbe0')}
  else{for(const r of[47,33]){q.strokeStyle=r>40?c:'#fff3dc';q.lineWidth=r>40?5:3.5;for(let i=0;i<4;i++){q.beginPath();q.arc(0,0,r,i*1.571+.2,i*1.571+1.25);q.stroke()}}ink(q,star(5,23,11),'#fff3dc',D,2);for(const a of[.1,2.3,4.3]){const X=Math.cos(a)*43,Y=Math.sin(a)*43;ink(q,`M${X+5} ${Y}v-17l8 4`,null,'#fff3dc',2.6);oval(q,X,Y,6,4.4,'#fff3dc',-.3)}}});
function drawBlows(t){
  g.save();for(const q of mobs){const j=q.jolt;if(!j)continue;const p=(t-j[0])/.28;if(p<0||p>=1||Math.abs(q.x-cam.x)>1200)continue;
    if(q.blow?.[0]!==j[0]){let u,at=-9;for(const k in q.who)if(q.who[k]>=at){at=q.who[k];u=k}const e=fighters().find(e=>String(e.u)===u)||me;q.blow=[j[0],e.r,(j[0]*997)%TAU,((j[0]*613)%1-.5)*.34,e===me?1:.55]}
    const[,k,a,dy,own=1]=q.blow,u=1-(1-p)**3,b=MOBS[q.k].boss,z=(b?.86:.62+.16*j[2])*(.55+.55*u),x=q.x-j[1]*q.w*(b?.5:.35),y=q.y-Math.min(q.h,150)*(.5+dy);
    g.save();g.globalAlpha=(1-p**2.4)*(calm?.7:1)*own;g.translate(x,y);g.save();g.rotate(k==='shade'||k==='guard'?(a-3)*.12:a+(calm?0:p*.5));g.scale(z,z);put2(hitOf(k));g.restore();
    if(!calm)for(let i=0;i<(touch?3:5);i++){g.save();g.rotate((j[1]>0?0:Math.PI)+(i-2)*.52+dy);g.globalAlpha=(1-p)*own;const L=(20+i*7%13)*(1-p*.6);g.drawImage(streak(BLOW[k]),14+u*46,-3.5,L,7);g.restore()}g.restore()}
  for(const e of fighters()){const an=e.an;if(!an||an.id||e.down||calm||Math.abs(e.x-cam.x)>1100)continue;const d=t-an.t0,f=e.f<0?-1:1;
    if(e.r==='stone'&&d>.17&&d<.5){const h=clamp((d-.17)/.13,0,1),k=clamp((d-.3)/.2,0,1);g.save();g.translate(e.x+f*20,e.y-30);g.scale(f*.82,.82);g.rotate(-1.95+1.55*h*h+.25*k);g.globalAlpha=h*(1-k*k)*(e===me?1:.6);put2(sweepOf('#ffc266'));g.restore()}
    const s={hunter:.13,herb:.14,bard:.08}[e.r],p=(d-s)/.24;if(!s||p<0||p>=1)continue;const u=1-(1-p)**2.4;g.save();g.translate(e.x+f*30,e.y-38);g.scale(f,1);g.globalAlpha=1-p;
    if(e.r==='hunter'){g.strokeStyle='#dff8ff';for(const[X,h,w]of[[10,30,4],[30,19,2.6]]){g.lineWidth=w*(1-p)+.6;g.beginPath();g.ellipse(X+u*34,0,5+h*.2*u,h*(.45+.7*u),0,0,TAU);g.stroke()}for(let i=-1;i<2;i++)g.drawImage(streak('#a9ecff'),u*24,i*13-4,58*(1-p*.5),8);glint(g,6,0,26*(1-p))}
    else if(e.r==='herb'){shine(g,'#a6f08e',2,-24,46,.8*(1-p));for(let i=0;i<6;i++){const a=i*1.05+u*3.2,r=9+u*34;g.save();g.translate(4+Math.cos(a)*r+u*16,-24+Math.sin(a)*r*.8);g.rotate(a+1.2);ink(g,'M-9 0Q0 -8 10 0Q0 8 -9 0Z',i%2?'#7fd98a':'#cdf7a8','#1d5a44',1.4);g.restore()}}
    else{for(let i=0;i<3;i++){const v=clamp(u*1.25-i*.16,0,1);g.strokeStyle=['#ffdc8a','#fff0c4','#ffc46b'][i];g.globalAlpha=(1-p)*(v>0);g.lineWidth=6-i*1.4;g.beginPath();g.arc(-12,4,14+v*54,-.85,.85);g.stroke()}glint(g,-6,4,24*(1-p))}
    g.restore()}
  g.restore()}
/* 달그림자의 돌진: 지나온 길에 두건 쓴 그림자가 남고 달빛 칼금이 그어져요 */
const shadeGhost=fxArt(110,110,55,100,q=>{ink(q,'M-34 0Q-44 -30 -16 -52Q-22 -78 -10 -92L-2 -78Q8 -82 16 -78L26 -92Q32 -72 26 -54Q34 -30 26 0Q10 6 -4 0Q-20 8 -34 0Z','#7a58d8','#e2d4ff',2.6);ink(q,'M-34 0Q-44 -30 -16 -52Q-46 -44 -52 -22Q-46 -20 -34 0Z','#5a3cb0');oval(q,12,-58,12,11,'#2a1660');for(const x of[8,17])oval(q,x,-58,2.4,3.8,'#ffffff')});
function drawDash(s,p,a,t){if(t-s.t0<.24)s.X=s.e.x;const L=Math.abs(s.X-s.x),A=1-p*p;g.translate(s.x,s.y);g.scale(s.X<s.x?-1:1,1);g.globalAlpha=A*.85;g.drawImage(streak('#a07cff'),-20,-68,L+36,62);
  if(!calm)for(let k=0;k<4;k++){g.globalAlpha=clamp(1.15-p*1.5+k*.14,0,1)*(.34+k*.14);g.save();g.translate(L*k/4,2);g.scale(1+p*.12,1);put2(shadeGhost);g.restore()}
  g.globalAlpha=A;const h=9*(1-p);path(g,`M-16 -34Q${L*.5} ${-38-h} ${L+30} -36Q${L*.5} ${-34+h} -16 -34Z`,'#ffffff');glint(g,L+18,-36,34*(1-p)+6)}
/* 사냥꾼이 힘을 모으는 순간: 빛이 활로 빨려 들어가며 화살촉이 자라요 */
function drawCharge(s,p,t){g.translate(s.e.x+s.f*28,s.e.y-38);g.scale(s.f,1);const u=p*p;g.globalAlpha=1;shine(g,'#ffd569',0,0,60+60*p,1);shine(g,'#fff2c4',0,0,26+26*p,1);
  for(let i=0;i<9;i++){const v=(p*1.7+i*.137)%1,A=i*2.4;g.save();g.rotate(A);g.globalAlpha=Math.sin(v*Math.PI)*.95;g.scale(-1,1);g.drawImage(streak(i%3?'#ffd98a':'#a9ecff'),-(16+112*(1-v)),-5,60*(1-v)+18,14);g.restore()}
  g.globalAlpha=.35+.65*p;g.strokeStyle='#fff2c4';g.lineWidth=1.5+3*p;const R=58*(1-p)+17;for(let i=0;i<3;i++){const b=(calm?0:t*7)+i*TAU/3;g.beginPath();g.arc(0,0,R,b,b+1.35);g.stroke()}
  g.save();g.scale(.7+.7*p,.7+.7*p);path(g,'M-34 -5H22V5H-34ZM18 -17L52 0L18 17L28 0Z','#fffbe6','#d79a3c',2.4);g.restore();glint(g,46*p,0,22+30*p)}
/* 돌갑옷: 돌판이 날아와 붙어서 몸을 감싸고 돌아요 */
function drawArmor(e,t){const left=e.armor-t,on=calm?1:ease(clamp((4-left)/.32,0,1)),out=clamp(left/.35,0,1),y=e.y-38;g.save();g.translate(e.x,y);
  g.globalAlpha=.9*on*out;shine(g,'#ffcf8a',0,2,74,.38);g.strokeStyle='#f1dcae';g.lineWidth=2.6;g.beginPath();for(let i=0;i<=6;i++){const a=i*TAU/6+.52;g.lineTo(Math.cos(a)*44,Math.sin(a)*50)}g.fillStyle='#d9b98a24';g.fill();g.stroke();
  const R=1+(1-on)*1.7;for(let i=0;i<6;i++){const a=(calm?.5:t*1.7)+i*TAU/6,d=Math.sin(a),z=(d>0?1:.66)*(1+.12*d);g.save();g.translate(Math.cos(a)*50*R,d*17*R+(i%2?15:-9));g.rotate((i%2?.2:-.25)+(1-on)*3);g.scale(z,z);g.globalAlpha=(d>0?1:.6)*Math.min(1,on*2)*out;g.drawImage(jointArt,-19,-23,38,46);g.restore()}
  g.restore()}
