/* ===== 시상식의 그림: 등불을 매단 무대, 그루터기 시상대, 상마다 다른 몸짓 =====
   화면 높이는 640이에요. 글자는 화면 요소(awards.js)라서 여기서는 위 150과 아래 170을 비워 둬요 */
const GROUND=466,STAND=52;
const stump=art2(230,92,115,16,q=>{q.fillStyle=grad(q,0,72,'#8a5d36','#5d3a22','#2f1c14');q.beginPath();q.moveTo(-86,0);q.quadraticCurveTo(-88,44,-108,70);q.quadraticCurveTo(0,82,108,70);q.quadraticCurveTo(88,44,86,0);q.fill();
  for(const[x,b]of[[-60,8],[-34,-5],[-6,6],[24,-6],[52,7]])ink(q,`M${x} 8Q${x+b} 36 ${x-b*1.4} 68`,null,'#2a1710',2.6);oval(q,0,0,87,14,'#d9a869');oval(q,0,0,76,11.500,'#e9c188');for(const r of[60,43,27,11]){q.strokeStyle='#a9713e';q.lineWidth=1.8;q.beginPath();q.ellipse(0,0,r,r*.15,0,0,TAU);q.stroke()}
  for(const[x,s]of[[-92,1],[90,-1],[-70,1]])oval(q,x,62,17,6,'#3f8f6a',.2*s)});
const medalArt=art2(52,80,26,24,q=>{ink(q,'M-12 -22H-1L5 4L-6 6Z','#d9785c','#7c2f22',1.4);ink(q,'M12 -22H1L-5 4L6 6Z','#f0a07c','#7c2f22',1.4);oval(q,0,24,21,21,'#8a5a16');oval(q,0,24,19,19,'#ffd569');oval(q,0,24,14.500,14.500,'#f0b04e');let s='';for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,v=i%2?4.600:11;s+=(i?'L':'M')+(Math.cos(a)*v).toFixed(1)+' '+(24+Math.sin(a)*v).toFixed(1)}ink(q,s+'Z','#fff6cf')});
const put3=(a,x,y,s,r=0,ctx=g)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,s);ctx.drawImage(a.c,-a.ax,-a.ay,a.w,a.h);ctx.restore()};
/* 무대의 사람 하나. o로 자세를 바꿔요 */
function actorOf(p,i,x,y,s,o={},t=now(),ctx=g){ctx.save();ctx.translate(x,y);if(o.turn){ctx.translate(0,-34*s);ctx.rotate(o.turn);ctx.translate(0,34*s)}if(o.lay)ctx.rotate(o.lay);ctx.scale(s,s);hero(ctx,{seed:i*1.7,r:p.r,c:p.c,hat:p.hat,gw:gala?.look??0,vx:0,vy:0,f:1,g:true,walk:0,...o},t);ctx.restore()}
const galaText=(s,x,y,size,c,a=1)=>{g.save();g.globalAlpha=clamp(a,0,1);g.textAlign='center';g.lineJoin='round';g.font=`700 ${size}px "Gowun Batang",serif`;g.lineWidth=size*.2;g.strokeStyle='#04060ad0';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y);g.restore()};
const bubble=(s,x,y,size=24)=>{g.save();g.font=`${size}px "Forest Sans",sans-serif`;g.textAlign='center';const w=g.measureText(s).width+size*1.2,h=size*1.75;g.fillStyle='#f6f0dc';g.beginPath();g.roundRect(x-w/2,y-h,w,h,h*.42);g.moveTo(x-8,y-1);g.lineTo(x+8,y-1);g.lineTo(x-3,y+13);g.fill();g.fillStyle='#17323a';g.fillText(s,x,y-h/2+size*.36);g.restore()};
/* 상마다의 몸짓. (x, y)는 시상대 위 발끝, s=크기, u=시상대에 오른 뒤 흐른 초. 움직임을 줄인 화면(calm)에서는 멈춘 자세예요 */
const loopAct=(u,d,n,gap=.25)=>{const k=u%(d+gap);return{id:n,t0:now()-Math.min(k,d),d}};
const POSES={
  help(p,i,x,y,s,u,L){const k=calm?1:clamp((u%2.6)/.9,0,1),z=L[(i+1)%L.length],q=L.length>1?z:{r:'herb',c:(p.c+3)%6,hat:0};actorOf(q,i+1,x+62*s,y+4,s*.86,{f:-1,lay:-1.45*(1-ease(k)),vy:0});if(k>0)shine(g,'#ffe2a0',x+56*s,y-40*s,70*s,.5*Math.sin(k*Math.PI));actorOf(p,i,x-6*s,y,s,{an:loopAct(u,.7,1,1.9)});if(k>.75)galaText('고마워!',x+66*s,y-112*s,25,'#fff2c4',1-(u%2.6-1.700)/.6)},
  think(p,i,x,y,s,u){actorOf(p,i,x,y,s,{});const k=u%3;for(const[a,X,Y]of[[0,-70,-96],[.35,74,-88],[.7,-46,-128]])galaText('?',x+X*s,y+(Y-(calm?0:Math.sin(now()*3+X)*4))*s,40,'#9fe6ff',calm?.9:k<1.5?(k-a)*3:0);if(!calm&&k>=1.5){shine(g,'#ffe2a0',x,y-118*s,80,.6);galaText('!',x+34*s,y-104*s,58,'#ffd569',(k-1.5)*6)}},
  lie(p,i,x,y,s,u){const k=calm?1:ease(clamp((u-.2)/.35,0,1));actorOf(p,i,x-30*s*k,y+2,s,{lay:1.5*k,turn:0});if(k===1)for(let j=0;j<3;j++){const a=calm?.4+j*.2:(u*.45+j/3)%1;galaText('Z',x+(58+a*34)*s,y-(26+a*66)*s,18+a*20,'#cfe6ff',Math.sin(a*Math.PI)*1.3)}},
  hit(p,i,x,y,s,u){actorOf(p,i,x,y,s,{an:loopAct(u,.62,0,.2),f:Math.floor(u/1.64)%2?-1:1})},
  ult(p,i,x,y,s,u){const k=u%2.4;shine(g,COLORS[p.c],x,y-40*s,170*s*(calm?.8:.6+.4*Math.sin(clamp(k/1.2,0,1)*Math.PI)),.7);if(!calm)for(let j=0;j<3;j++){const a=clamp((k-.35-j*.16)/.8,0,1);if(a>0&&a<1){g.save();g.globalAlpha=1-a;g.strokeStyle='#ffd569';g.lineWidth=5;g.beginPath();g.ellipse(x,y-36*s,150*s*a,110*s*a,0,0,TAU);g.stroke();g.restore()}}actorOf(p,i,x,y-(calm?0:Math.sin(clamp(k/1.1,0,1)*Math.PI)*22*s),s,{an:loopAct(u,1.2,4,1.2)})},
  eat(p,i,x,y,s,u){actorOf(p,i,x,y,s*(calm?1:1+.05*Math.abs(Math.sin(u*7))),{});for(let j=0;j<4;j++){const a=calm?j/4:(u*.8+j/4)%1,S=j%2?1:-1;g.save();g.translate(x+(6+S*(1-a)*74)*s,y-(62+(1-a)*46)*s);g.scale(1.500-a*.7,1.500-a*.7);g.globalAlpha=Math.sin(a*Math.PI);if(j%2){oval(g,0,0,10,7,'#e8604c');oval(g,0,-5,11,7,'#ff9477');oval(g,-3,-7,2,1.500,'#ffe2d6')}else{path(g,'M0 9C-14 0 -11 -11 -4 -10Q0 -9 0 -5Q0 -9 4 -10C11 -11 14 0 0 9Z','#b9f29a','#4f8f4a',1.4)}g.restore()}galaText('냠',x+62*s,y-84*s,26,'#b9f29a',calm?1:Math.sin(u*7))},
  roll(p,i,x,y,s,u){const k=(u%1.5)/1.5,m=calm?0:Math.sin(u*TAU/3);actorOf(p,i,x+m*46*s,y,s*.94,{turn:calm?.5:u*7*(Math.cos(u*TAU/3)>0?1:-1)});if(!calm)for(let j=0;j<4;j++)shine(g,'#d9fff2',x+(m-.18*j*Math.cos(u*TAU/3))*46*s,y-8,24,.3)},
  walk(p,i,x,y,s,u){const v=calm?0:250;actorOf(p,i,x,y,s,{vx:v,walk:u*9});if(!calm)for(let j=0;j<5;j++){const a=(u*.9+j/5)%1;g.save();g.globalAlpha=(1-a)*.8;oval(g,x-(20+a*120)*s,y+2+(j%2)*5,8,3,'#ffe2a0');g.restore()}},
  stroll(p,i,x,y,s,u){shine(g,'#fff2c4',x+96*s,y-128*s,60,.7);oval(g,x+96*s,y-128*s,19,19,'#fff2c4');oval(g,x+104*s,y-133*s,16,16,'#16303c');actorOf(p,i,x+(calm?0:Math.sin(u*.8)*34)*s,y,s,{vx:calm?0:90,walk:u*4,f:Math.cos(u*.8)<0?-1:1});for(let j=0;j<2;j++){const a=calm?.5:(u*.5+j/2)%1;galaText('♪',x+(28+a*20-j*70)*s,y-(96+a*34)*s,28,'#ffe2a0',Math.sin(a*Math.PI))}},
  dash(p,i,x,y,s,u){const v=calm?0:290;if(!calm){g.save();g.strokeStyle='#d9fff2';g.lineCap='round';for(let j=0;j<7;j++){const a=(u*2.6+j/7)%1;g.globalAlpha=.5*(1-a);g.lineWidth=3;g.beginPath();g.moveTo(x-(18+a*120)*s,y-(12+j*11)*s);g.lineTo(x-(46+a*150)*s,y-(12+j*11)*s);g.stroke()}g.restore()}actorOf(p,i,x+8,y,s,{vx:v,walk:u*19})},
  hop(p,i,x,y,s,u){const k=calm?.4:(u%.62)/.62,h=Math.sin(k*Math.PI);oval(g,x,y+2,34*s*(1-h*.4),5*s*(1-h*.4),'#0005');actorOf(p,i,x,y-h*36*s,s,{g:h<.08,vy:(k-.5)*520,f:Math.floor(u/1.24)%2?-1:1})},
  last(p,i,x,y,s,u,L){L.filter(q=>q!==p).slice(0,5).forEach((q,j,A)=>{const X=x+(j-(A.length-1)/2)*44*s+(j<(A.length-1)/2?-34:34)*s;g.save();g.translate(X,y+6);g.scale(1.25,1.25);drawEmber({x:0,y:0,c:q.c},now()+j);g.restore()});shine(g,COLORS[p.c],x,y-40*s,110*s,.45);actorOf(p,i,x,y,s,{an:loopAct(u,.62,0,.7)})},
  hurt(p,i,x,y,s,u){const k=u%1.1;actorOf(p,i,x+(calm?0:Math.max(0,.2-k)*60*Math.sin(k*90)),y,s,{hurtT:calm?-9:now()-k});if(!calm&&k<.4){const a=k/.4,X=x+34*s,Y=y-52*s;g.save();g.globalAlpha=1-a;g.strokeStyle='#ffd569';g.lineWidth=5;g.lineCap='round';for(let j=0;j<8;j++){const r=j*TAU/8;g.beginPath();g.moveTo(X+Math.cos(r)*14*(1+a),Y+Math.sin(r)*14*(1+a));g.lineTo(X+Math.cos(r)*34*(1+a),Y+Math.sin(r)*34*(1+a));g.stroke()}g.restore()}if(k>.45||calm)galaText('안 아파!',x-58*s,y-96*s,23,'#ffb09a',calm?1:(1.1-k)*3)},
  talk(p,i,x,y,s,u){const k=Math.floor(u/.8),W=['있잖아','그거 알아?','여기야!','아 맞다','고마워!','근데 말이야','살려 줘!'];for(let j=2;j>=0;j--){const m=k-j;if(m<0)continue;g.save();const a=clamp((u-m*.8)*6,0,1);g.globalAlpha=(1-j*.28)*a;bubble(W[m%W.length],x+(m%2?-1:1)*(82+m%3*10)*s,y-(74+j*32)*s,21);g.restore()}actorOf(p,i,x,y-(calm?0:Math.abs(Math.sin(u*8))*5),s,{f:k%2?-1:1})},
  idle(p,i,x,y,s,u){actorOf(p,i,x,y,s,{});for(let j=0;j<5;j++){const a=calm?1:clamp(u*.8-j*.4,0,1);if(a>0)sprig(g,x+(j-2)*21*s,y+3,(34+j%2*18)*a,(j-2)*.16,'#2d7a58','#8fd9a8')}const m=calm?0:now();g.save();g.translate(x+4*s+Math.sin(m*1.3)*22,y-118*s+Math.sin(m*2.1)*8);g.fillStyle='#ffeab0';const w=calm?.7:.35+Math.abs(Math.sin(m*9))*.65;for(const S of[-1,1]){g.beginPath();g.moveTo(0,0);g.bezierCurveTo(S*20*w,-24,S*28*w,-3,S*3,4);g.bezierCurveTo(S*18*w,8,S*12*w,19,0,5);g.fill()}g.restore();galaText('…',x-46*s,y-92*s,40,'#cfe6ff',calm?1:.5+.5*Math.sin(u*2))},
  wall(p,i,x,y,s,u){for(let j=0;j<3;j++){const a=calm?1:clamp(u*2-j*.5,0,1);g.save();g.globalAlpha=a*(.5-j*.12);g.strokeStyle='#ffe2a0';g.lineWidth=6-j;g.beginPath();g.ellipse(x,y,(92+j*24)*s,(104+j*20)*s,0,Math.PI,TAU);g.stroke();g.restore()}shine(g,'#ffe2a0',x,y-44*s,130*s,.4);actorOf(p,i,x,y,s,{an:loopAct(u,.6,1,1)})},
  cheer(p,i,x,y,s,u){actorOf(p,i,x,y-(calm?0:Math.abs(Math.sin(u*5))*12*s),s,{an:loopAct(u,.8,2,.4)});for(let j=0;j<5;j++){const a=calm?j/5:(u*.55+j/5)%1;g.save();g.translate(x+(j-2)*34*s,y-(60+a*84)*s);g.scale(1.3,1.3);g.globalAlpha=Math.sin(a*Math.PI);path(g,'M0 9C-14 0 -11 -11 -4 -10Q0 -9 0 -5Q0 -9 4 -10C11 -11 14 0 0 9Z',['#ff9477','#ffd569','#b9f29a','#7fdcff','#d0acff'][j]);g.restore()}}};
/* 흩날리는 꽃잎. 판의 숫자로 자리를 정해요 */
function petals(g,w,u,n){if(calm)u=2.2;const r=rngOf(99);for(let i=0;i<n;i++){const x=r()*w,v=70+r()*90,d=r()*1.5,p=r()*TAU,c=['#ffd569','#ff9477','#b9f29a','#7fdcff','#ffb7c5'][i%5],k=u-d;if(k<0)continue;const y=-20+(k*v)%700;g.save();g.translate(x+Math.sin(k*1.7+p)*26,y);g.rotate(k*2+p);g.globalAlpha=.9;oval(g,0,0,7,3.4,c);g.restore()}}
/* 무대 뒤: 어둑한 숲, 줄에 매단 등불, 마루 */
function galaStage(t,w){
  drawTitle(t);const k=cv.height/640;g.setTransform(k,0,0,k,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';dusk(w,.58);galaDeck(g,t,w)
}
function galaDeck(g,t,w){
  const R1=w*.34,at=x=>{const p=x/R1;return 74-92*p*p*p+96*p*(1-p)};for(const f of[0,1]){g.strokeStyle='#caa468';g.lineWidth=2;g.beginPath();for(let p=0;p<=1.01;p+=.05)g.lineTo(f?w-p*R1:p*R1,at(p*R1));g.stroke()}
  for(let i=0;i<8;i++){const p=(i%4+.45)/4.4*R1,x=i<4?p:w-p,y=at(p)+22;shine(g,'#ffb74a',x,y,70+(calm?0:7*Math.sin(t*2+i)),.55);g.drawImage(lanternArt,x-15,y-21,30,44)}
  const d=g.createLinearGradient(0,GROUND-20,0,640);d.addColorStop(0,'#24382f');d.addColorStop(.2,'#16241f');d.addColorStop(1,'#060c0d');g.fillStyle=d;g.beginPath();g.moveTo(0,640);g.lineTo(0,GROUND+6);g.quadraticCurveTo(w/2,GROUND-22,w,GROUND+6);g.lineTo(w,640);g.fill();
  g.strokeStyle='#8fbf8a';g.lineWidth=2;g.beginPath();g.moveTo(0,GROUND+6);g.quadraticCurveTo(w/2,GROUND-22,w,GROUND+6);g.stroke()}
/* 위에서 내려오는 빛 */
function beam(g,x,y,a,r=92){const d=g.createLinearGradient(0,0,0,y);d.addColorStop(0,`rgba(255,240,196,${.3*a})`);d.addColorStop(1,`rgba(255,226,160,${.1*a})`);g.save();g.globalCompositeOperation='lighter';g.fillStyle=d;g.beginPath();g.moveTo(x-22,-10);g.lineTo(x+22,-10);g.lineTo(x+r,y);g.lineTo(x-r,y);g.fill();g.globalAlpha=.3*a;oval(g,x,y,r,r*.16,'#ffe9b4');g.restore()}
function drawGala(t){
  const q=gala,k=cv.height/640,w=cv.width/k,mid=w/2,u=now()-q.t0,L=q.res?.who;galaStage(t,w);
  const base=x=>galaFloor(w,x);
  if(!L){beam(g,mid,GROUND,1);put3(stump,mid,GROUND-STAND,1);g.setTransform(1,0,0,1,0,0);return}
  const big=1-.02*(q.look||0),n=L.length,gap=Math.min(118,(w-120)/Math.max(1,n)),last=q.step===galaLast();
  if(last)galaGroup(g,q,t,w,u);
  else{
    const A=q.step>0?q.res.L[q.step-1]:null,W=A?A[0]:-1,open=u-GALA_OPEN,up=A?clamp(open/.5,0,1):0,s=2.35*big; // 다 자란 모습은 장식이 커서 조금 작게
    /* 시상대 양옆에 나눠 서요. 이름이 불릴 때까지 빛이 이리저리 옮겨 다녀요 */
    const spot=i=>{const half=Math.ceil(n/2),left=i<half,c=left?half:n-half,j=left?i:i-half,room=(mid-170)/Math.max(1,c),st=Math.min(gap,room);return left?mid-150-(c-j-.5)*st:mid+150+(j+.5)*st};
    const S1=Math.min(1.35,Math.max(.8,(mid-170)/Math.max(1,Math.ceil(n/2))/62))*big;
    let bx=mid;if(A&&open<0){const j=Math.min(7,Math.floor(u/GALA_OPEN*8));bx=j>=7?spot(W):spot((W+[2,4,1,3,5,2,4][j])%n);if(n===1)bx=spot(0)}
    if(A&&open>0)petals(g,w,open,26);
    beam(g,A&&open<0?bx:mid,A&&open<0?base(bx)+4:GROUND-STAND+4,A?1:.7);put3(stump,mid,GROUND-STAND,1.15);
    L.forEach((p,i)=>{if(up>0&&(i===W||up===1&&n>1&&AWARDS[A[1]].act==='help'&&i===(W+1)%n))return;const x=spot(i),y=base(x)+4,h=calm?0:open>.3?Math.max(0,Math.sin(t*9+i*1.9))*9:0;oval(g,x,y,24*S1,4,'#0006');shine(g,COLORS[p.c],x,y-40*S1,70*S1,.35);actorOf(p,i,x,y-h,S1,{f:x<mid?1:-1,an:open>.3&&!calm&&i%2?loopAct(t+i,.7,0,.6):null})});
    if(W>=0&&up>0){const x0=spot(W),y0=base(x0)+4,y1=GROUND-STAND+2,p=L[W];
      if(up<1&&!calm){const e=ease(up);actorOf(p,W,lerp(x0,mid,e),lerp(y0,y1,e)-Math.sin(up*Math.PI)*120,lerp(S1,s,e),{g:false,vy:(up-.5)*600,f:x0<mid?1:-1})}
      else{shine(g,COLORS[p.c],mid,y1-50*s,170*s*.7,.4);(POSES[AWARDS[A[1]].act]||POSES.cheer)(p,W,mid,y1,s,Math.max(0,open-.5),L);const m=calm?0:Math.sin(t*2.4)*.1;if(AWARDS[A[1]].act!=='talk')put3(medalArt,mid-88*s*.8,y1-84*s+(calm?0:Math.sin(t*3)*4),1.15,m)}}
  }
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}

/* 마지막 무대와 기념사진은 같은 자세, 같은 차례로 그려요. */
const galaFloor=(w,x)=>GROUND+4-13*(1-(2*x/w-1)**2);
function galaGroup(g,q,t,w,u,photo=false){
  const L=q.res.who,n=L.length,mid=w/2,step=photo?Math.min(270,(w-96)/n):w/n;
  const s=Math.min(2.05,step/(photo?102:84))*(1-.02*q.look);
  petals(g,w,u,q.end===2?46:0);beam(g,mid,GROUND,.8,mid*.8);
  L.forEach((p,i)=>{
    const x=mid+(i-(n-1)/2)*step,y=galaFloor(w,x);
    const h=calm?0:Math.max(0,Math.sin(u*4.2-i*.7))*(q.end===2?26:7);
    oval(g,x,y+4,36*s*.7,6,'#0006');shine(g,COLORS[p.c],x,y-46*s,110*s*.8,.45);
    actorOf(p,i,x,y+4-h,s,{f:i<n/2?1:-1,g:h<2,gw:q.look},t,g);
    put3(medalArt,x+18*s,y-54*s-h,.62*s*.7,calm?0:Math.sin(t*2+i)*.12,g)
  });
  return step
}

/* 화면 크기나 절전 설정과 무관하게 원화에서 다시 그려요. 버튼은 빼고 이름과 상을 새겨요. */
function galaPhoto(q){
  const image=mk(1920,1080),ctx=image.getContext('2d'),k=image.height/640,w=image.width/k,mid=w/2;
  const u=q.on?now()-q.t0:3.2,t=q.on?now():3.2;
  for(const _ of titleForest(w,k,image));
  ctx.setTransform(k,0,0,k,0,0);titleLights(ctx,t,w);
  ctx.fillStyle='#010c168f';ctx.fillRect(0,0,w,640);galaDeck(ctx,t,w);
  const step=galaGroup(ctx,q,t,w,u,true),L=q.res.who;
  const shade=ctx.createLinearGradient(0,0,0,640);
  for(const [v,c] of [[0,'#02060ac9'],[.28,'#02060a00'],[.69,'#02060a00'],[1,'#01070dd9']])shade.addColorStop(v,c);
  ctx.fillStyle=shade;ctx.fillRect(0,0,w,640);
  const gold='#eaca8b',cream='#fff2d0';
  ctx.textAlign='center';ctx.lineJoin='round';
  const text=(s,x,y,size,c,max=w-100,serif=true)=>{
    const font=z=>'700 '+z+'px '+(serif?'"Gowun Batang",serif':'"Forest Sans",sans-serif');
    ctx.font=font(size);
    const need=ctx.measureText(s).width;
    if(need>max)ctx.font=font(Math.max(12,size*max/need));
    ctx.save();ctx.lineWidth=4;ctx.strokeStyle='#021019a8';ctx.strokeText(s,x,y,max);
    ctx.fillStyle=c;ctx.fillText(s,x,y,max);ctx.restore()
  };
  ctx.strokeStyle='#eaca8b80';ctx.lineWidth=.8;ctx.strokeRect(14,14,w-28,612);
  for(const x of [14,w-14])for(const y of [14,626])glint(ctx,x,y,10);
  text('등 불 숲',mid,55,21,gold);
  for(const j of [-1,1]){
    ctx.beginPath();ctx.moveTo(mid+j*58,47);ctx.lineTo(mid+j*122,47);ctx.stroke();
    glint(ctx,mid+j*129,47,9)
  }
  text(q.end===2?(L.length>1?'다 함께 숲을 밝혔습니다':'숲에 불이 돌아왔습니다'):'이번 모험의 등불지기'+(L.length>1?'들':''),mid,112,39,cream);
  text(q.date+'   ·   '+q.d+'번째 방',mid,148,16,'#edddbd',w-100,false);
  L.forEach((p,i)=>{
    const x=mid+(i-(L.length-1)/2)*step,awards=q.res.L.filter(z=>z[0]===i);
    text(p.name,x,501,23,tint(p.c),step-16,false);
    glint(ctx,x,518,7);
    awards.forEach((z,j)=>text(AWARDS[z[1]].n,x,548+j*27,20,gold,step-12))
  });
  return image
}
