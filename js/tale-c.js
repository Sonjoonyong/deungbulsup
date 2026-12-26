/* ===== 길 위의 이야기 셋째 묶음: 서리 숲(7), 별이 지는 언덕(8), 꺼진 숲(3) =====
   서리 숲은 푸른 눈빛, 언덕은 금빛 별빛, 꺼진 숲은 꺼져 가는 노을빛이에요. 여기에만 쓰는 물건은 이름 앞에 c나 C_를 붙였어요. */
/* 좁은 화면(태블릿)에서는 조금 물러나서 양쪽 끝의 인물이 잘리지 않게 */
const cShot=(t,w,o)=>{const k=clamp(w/1030,.84,1);shot(t,w,k<1?{...o,cam:o.cam.map(([a,x,y,z])=>[a,x,y,z*k])}:o)};
/* ----- 서리 숲: 등불지기의 통나무집. 문(왼쪽)과 창(오른쪽)은 뚫려 있어서 안이 보여요. 가운데 아래가 (0,0) ----- */
const C_DOOR=[-178,72,214],C_WIN=[142,136,-222,-62]; // [가운데, 반너비, 높이], [가운데, 반너비, 위, 아래]
const cHut=()=>cinePic('chut',900,470,(q,c,s)=>{q.translate(450,440);const r=rngOf(21),L='#0d1626',[dx,dw,dh]=C_DOOR,[wx,ww,w0,w1]=C_WIN;
  const Dp=`M${dx-dw} 4V${-dh+44}Q${dx-dw} ${-dh} ${dx} ${-dh}Q${dx+dw} ${-dh} ${dx+dw} ${-dh+44}V4Z`,Np=`M${wx-ww} ${w0}H${wx+ww}V${w1}H${wx-ww}Z`;q.save();q.clip(new Path2D('M-460 -450H460V40H-460Z'+Dp+Np),'evenodd'); // 문과 창 자리는 비워요
  for(let i=0;i<9;i++){const y=-4-i*33;ink(q,`M-372 ${y}Q-386 ${y-16} -372 ${y-33}H372Q386 ${y-16} 372 ${y}Z`,grad(q,y-33,y,'#8a7466','#5c4a48','#2f2a38'),L,2.4);for(let j=0;j<7;j++){const x=-350+r()*660;ink(q,`M${x} ${y-10-r()*14}q${20+r()*30} -4 ${46+r()*50} 0`,null,'#2a223066',1.8)}for(const e of[-1,1]){oval(q,e*372,y-16,13,16,'#3a2f38');oval(q,e*372,y-16,9,12,'#a08872');oval(q,e*372,y-16,4.5,6,'#5c4a48')}}
  /* 문틀과 창틀 */
  q.restore();const F=(p,w)=>{ink(q,p,null,L,w+7);ink(q,p,null,'#6d5648',w);ink(q,p,null,'#b3957a66',w*.3)};F(Dp,20);F(Np,18);
  ink(q,`M${wx} ${w0}V${w1}M${wx-ww} ${(w0+w1)/2-8}H${wx+ww}`,null,L,11);ink(q,`M${wx} ${w0}V${w1}M${wx-ww} ${(w0+w1)/2-8}H${wx+ww}`,null,'#7d6452',6);
  ink(q,`M${wx-ww-26} ${w1+8}H${wx+ww+26}V${w1+22}H${wx-ww-26}Z`,'#6d5648',L,2.2);drift1(q,wx-20,w1+10,ww+34,20,'#ffffff','#a9c4de');
  /* 눈 쌓인 지붕 */
  ink(q,'M-440 -270L-300 -400H300L440 -270Q220 -286 0 -282T-440 -270Z','#33405c',L,3);ink(q,'M-452 -276C-420 -316 -360 -384 -296 -420C-190 -446 190 -446 300 -418C366 -380 420 -316 452 -274Q400 -258 352 -278Q300 -250 236 -276Q170 -252 110 -278Q40 -254 -30 -278Q-110 -250 -170 -278Q-240 -252 -300 -278Q-380 -256 -452 -276Z',grad(q,-440,-256,'#ffffff','#dbe8f3','#7f9cc4'),'#3a5276',2);ink(q,'M-420 -290C-380 -350 -330 -390 -280 -406C-180 -426 60 -428 200 -418',null,'#ffffff',4);icicles(q,-410,410,-270,r,58);
  relief(c,s,{gray:.08,dark:'#7688b4',lit:'#ffffff'});drift1(q,-390,6,96,54,'#ffffff','#8fb0d2');drift1(q,380,6,110,66,'#ffffff','#8fb0d2');drift1(q,30,8,120,22,'#ffffff','#9fbcda')});
/* 문짝. 열린 정도에 따라 가로로 눌러 그려요(경첩은 왼쪽) */
const cLeaf=()=>cinePic('cleaf',170,240,(q,c,s)=>{q.translate(10,226);const w=C_DOOR[1]*2,h=C_DOOR[2],L='#0d1626';ink(q,`M0 4V${-h+44}Q0 ${-h} ${w/2} ${-h}Q${w} ${-h} ${w} ${-h+44}V4Z`,grad(q,-h,4,'#a98a6c','#7a5f4e','#46383c'),L,3);for(let i=1;i<5;i++)ink(q,`M${w/5*i} 4V${-h+(i%4===1||i===4?14:3)}`,null,'#2f2529aa',2.4);for(const y of[-44,-150]){ink(q,`M0 ${y}H${w-22}L${w-10} ${y+8} ${w-22} ${y+16}H0Z`,'#3e4a5e',L,1.8);for(let i=0;i<4;i++)oval(q,14+i*30,y+8,3,3,'#a9bccc')}q.strokeStyle='#c9a96a';q.lineWidth=4;q.beginPath();q.arc(w-20,-92,9,0,TAU);q.stroke();
  relief(c,s,{gray:.08,dark:'#7a86ac'});icicles(q,8,w-8,-6,rngOf(4),0);drift1(q,w/2,8,w/2+6,24,'#ffffff','#b9d0e6')});
/* 집 전체: open=문이 열린 정도, inside(g)=안에 있는 것 */
function cHome(x,s,open,inside){const c=cHut(),l=cLeaf(),[dx,dw,dh]=C_DOOR,[wx,ww,w0,w1]=C_WIN;g.save();g.translate(x,8);g.scale(s,s);g.save();g.beginPath();g.rect(dx-dw-3,-dh-3,dw*2+6,dh+8);g.rect(wx-ww-3,w0-3,ww*2+6,w1-w0+6);g.clip();g.fillStyle='#17131c';g.fillRect(-400,-300,800,310);inside?.();g.restore();
  g.drawImage(c,-450,-440,900,470);if(open<1){g.save();g.translate(dx-dw,0);g.scale(1-open*.86,1);g.transform(1,-open*.05,0,1,0,0);g.drawImage(l,-10,-226,170,240);g.restore()}else{g.save();g.translate(dx-dw,0);g.scale(-.2,1);g.drawImage(l,-10,-226,170,240);g.restore()}g.restore()}
/* 바람에 날리는 눈: v=바람의 세기. 가까운 것은 크고 길어요 */
function cSnow(t,n,v=1,a=1){n=Math.round(n*(trim?.6:1));g.save();g.strokeStyle='#eef6ff';g.lineCap='round';const T=calm?2:t;for(let i=0;i<n;i++){const s=(i*.618)%1,near=i%11===0,z=near?2.3:.5+s,x=((i*.381*CN.w*1.4-CN.x*z-T*v*(120+190*s)*(near?1.7:1))%(CN.w+160)+CN.w+160)%(CN.w+160)-80,y=((i*.733*620+T*(46+70*s)*(near?1.6:1)+wob(t,1.1,i)*12)%620+620)%620;g.globalAlpha=a*(near?.3:.35+.5*s);g.lineWidth=near?5.5:1.1+s*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(near?26:9)*v+.1,y-(near?9:4)*v);g.stroke()}g.restore()}
/* 등불대에 낀 얼음과 고드름. 녹으면 사라져요 */
const cRime=art2(300,350,130,322,q=>{const r=rngOf(8),c=['#ffffff','#bfe0f6','#7fa9d6','#ffffff'];for(const[x,y,h,w,a]of[[-86,8,64,12,-.3],[-64,8,96,15,-.12],[66,8,82,14,.2],[88,8,50,10,.36],[40,8,44,9,.05]])prism(q,x,y,h,w,a,c);icicles(q,-20,92,-292,r,56);icicles(q,-52,-10,-196,r,40);ink(q,'M-40 -196C-42 -246 0 -316 66 -308C88 -304 94 -290 90 -276C70 -296 10 -300 -22 -226Q-30 -196 -40 -196Z','#f4faff','#8fb0d2',1.6);drift1(q,-10,-42,54,18,'#ffffff','#bcd2e8')},{gray:.04,dark:'#9fb4dc',lit:'#ffffff'});
const cIced=(x,s,a,f=1)=>{if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,6);g.scale(s*f,s);put2(cRime);g.restore();g.globalAlpha=1};
/* 쪽지 모서리에 핀 서리 */
const cFrost=art2(330,250,165,125,q=>{const r=rngOf(15),B=(x,y,a,l,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;ink(q,`M${x} ${y}L${X} ${Y}`,null,'#ffffff',.8+d*.8);if(!d)return;for(let i=1;i<5;i++)for(const s of[-1,1])B(lerp(x,X,i/5),lerp(y,Y,i/5),a+s*.95,l*(.4-.05*i),d-1)};
  for(const[x,y]of[[140,96],[-142,-94]]){shine(q,'#dff1ff',x,y,92,.95);shine(q,'#ffffff',x,y,56,.8);for(let i=0;i<9;i++)B(x,y,Math.atan2(-y,-x)+(i-4)*.36+r()*.2,44+r()*44,2)}},0);
const cProp=(z,i,x,s,y=0,f=1)=>{const a=PROPS[z][i];g.save();g.translate(x,y);g.scale(s*f,s);put2(a);PROPGLOW[z]?.({x,a,s,f},calm?0:now(),i===0);g.restore()};
/* 되찾은 등불이 고리로 날아와 켜져요. (x0,y0)=등불지기의 품, x=등불대, t0~t1=날아오는 동안. 켜진 정도를 돌려줘요 */
function cReturn(t,x,s,x0,y0,t0,t1,f=1){const u=span(t,t0,t1),X=x+HOOK[0]*s*f,Y=6+HOOK[1]*s;if(u>=1){const k=t-t1;great(X,Y,s*.92,span(t,t1-.1,t1+.7),t,{rot:calm?0:.22*Math.exp(-k*.9)*Math.cos(k*4.4)})}else if(u>0)great(lerp(x0,X,u),lerp(y0,Y,u)-90*Math.sin(u*Math.PI),lerp(.3,.92*s,u),.55,t,{rot:.4*Math.sin(u*Math.PI)});return span(t,t1,t1+1.6)}
/* 등불이 켜지는 순간 퍼지는 빛의 고리와 불씨 */
function cBloom(t,x,y,t1,c='#ffcf7a'){const v=(t-t1)/1.5;if(v>0&&v<1&&!calm){g.save();g.globalCompositeOperation='lighter';g.strokeStyle=c;for(const[d,w]of[[0,30],[.12,12]]){const q=clamp((v-d)/(1-d),0,1);if(!q)continue;g.globalAlpha=(1-q)**2*.3;g.lineWidth=w*(1-q)+1;g.beginPath();g.arc(x,y,40+430*(1-(1-q)**2),0,TAU);g.stroke()}g.restore()}if(t>t1)for(let i=0;i<4;i++)sparkLine(x,y,x+[-300,-120,170,320][i],y+[70,-150,-130,90][i],clamp((t-t1-i*.15)/2.6,0,1),t,{n:9,w:44,h:50,s:.9})}

ROAD[7]={
  in:[
    {s:'여섯 번째 등불이 있던 서리 숲이에요. 등불이 사라지자 숲이 통째로 얼어붙었어요.',d:7,cue:[[.3,'a_breath',.4],[2,'freeze',.45]],go(t,w){cShot(t,w,{z:7,cam:[[0,-110,0,1.16],[7,46,0,1.02]],amb:'#6d83ac',back:{ox:560,ray:.35,orbX:-.2},
      mid(){cProp(7,1,-330,1.05);cProp(7,0,420,.95)},main(){stand1(196,.98,-1,t);cIced(196,.98,1);shine(g,'#dff4ff',196,-40,150,.5);lamp1(200,-150,300,'#cfe8ff',.55);kids(-196+t*15,t,{walk:.55,s:.94,gap:80})},
      dust:{n:16,a:.6},over(){cSnow(t,70,.5);chapter(t,7)},near:{top:0}})}},
    {s:'아이의 발자국이 자꾸 멈춰 서요. 많이 추웠나 봐요.',d:6.5,cue:[[.4,'chill',.4],[2.2,'chill',.35],[4,'a_breath',.35]],go(t,w){cShot(t,w,{z:7,cam:[[0,-120,-6,1.62],[6.5,96,0,1.4]],amb:'#5f749e',back:{ox:-100,ray:.2},
      main(){steps(-330,-170,5,t+1.5,{y:12,s:1.1});steps(-60,20,4,t-1,{y:12,s:1.1});steps(130,170,3,t-2.6,{y:12,s:1.1});for(const[x,a]of[[-128,span(t,.6,1.4)],[66,span(t,2.4,3.2)],[214,span(t,3.6,4.4)]]){g.globalAlpha=.75*a;oval(g,x,14,36,9,'#1c2f52');oval(g,x-3,12,30,6.5,'#7f9cc8');g.globalAlpha=1;lamp1(x,6,90,'#8f9dff',.55*a)}kids(-196+t*13,t,{n:3,walk:.4,s:.9,gap:84,order:[1,0,2],y:()=>-3})},
      over(){cSnow(t,90,.9)},near:{top:0}})}}],
  note:[
    {who:'쪽지',s:'추워요. 등불 옆은 따뜻하다던데.',d:6.5,cue:[[.2,'a_breath',.55],[3.2,'a_breath',.4]],go(t,w){cShot(t,w,{z:7,cam:[[0,30,0,1.12],[6.5,-6,faceY(78,1.95),1.95]],amb:'#40537c',back:{ox:1210,ray:0,fog:1.2,orb:0},
      mid(){lamp1(-210,-46,120,'#ffcf85',.4)},main(){const j=calm?0:Math.sin(t*41)*1.1*(.6+.4*Math.sin(t*2.1));kid(16+j,6,t,{s:1.12,f:-1,sit:1,eye:.82,look:.1,up:.6,tear:t>3});lamp1(16,-70,230,'#a9c4ff',.75);g.globalAlpha=.9;drift1(g,20,14,70,13,'#e6f1fb','#7f9cc4');g.globalAlpha=1},
      glowing(){const u=calm?.5:(t*.5)%1;for(let i=0;i<3;i++)shine(g,'#dfeeff',-12-u*24-i*7,-66-u*20-i*5,(9+u*16)*(1-i*.2),.26*(1-u))},over(){cSnow(t,190,1.9)},near:{ox:400}})}},
    {s:'쪽지 끝이 하얗게 얼었어요. 아이를 빨리 찾아야겠어요.',d:6,cue:[[.3,'cards',.4],[1.6,'freeze',.45],[3.6,'chime',3]],go(t,w){cShot(t,w,{z:7,cam:[[0,0,0,1.24],[6,0,-8,1.08]],amb:'#566b96',back:{ox:300,ray:.25},
      main(){kids(-276,t,{n:3,s:.98,gap:82,f:1});const L=CREW().slice(3);L.forEach((q,i)=>{const X=204+i*78;g.save();g.translate(X,i%2?4:0);oval(g,0,1,22,4,'#02080caa');g.scale(1.02,1.02);hero(g,{seed:i+4,vx:0,vy:0,f:-1,g:true,walk:0,...q},t);g.restore();lamp1(X,-50,110,COLORS[q.c],.6)});
        note(0,-168,.92,t);const a=span(t,1.3,3.4);if(a>0){g.save();g.globalAlpha=a;g.translate(wob(t,.8)*3,-168+wob(t,1.2)*4);g.rotate(-.05+wob(t,.7)*.012);g.scale(.92,.92);put2(cFrost);g.restore();lamp1(120,-86,130,'#dff1ff',.6*a)}},
      over(){cSnow(t,80,1)},near:{top:0}})}}],
  free:[
    {who:nameOf(7),s:'문 두드리는 소리를 들었다. 그런데 바람 소리라고 생각해 버렸지.',d:7,cue:[[.9,'w_guardian',.5],[1.3,'w_guardian',.5],[2.9,'w_guardian',.45],[3.3,'w_guardian',.45],[4.6,'a_breath',.4]],go(t,w){const K=[.9,1.3,2.9,3.3].reduce((a,q)=>a+(t>q?Math.max(0,1-(t-q)/.28):0),0),up=span(t,1.2,2)*(1-span(t,4.6,5.8));cShot(t,w,{z:7,cam:[[0,-150,0,1.7],[2.2,-80,0,1.42],[5,34,-14,1.22],[7,40,-16,1.2]],amb:'#4a5d88',back:{ox:760,ray:0,fog:1.1,orb:0},
      mid(){cHome(40,1,0,()=>{shine(g,'#ffb45e',150,-140,230,.9);g.save();g.translate(212,-44-15*up);g.rotate(-.04*up);keep1(keeperOf(7),0,t,{s:.66,f:-1,air:1});g.restore();shine(g,'#ff9c30',120,-150,130,.3)});lamp1(182,-140,240,'#ffb45e',.95)},
      main(){kid(-200,10,t,{s:1.24,f:1,arm:.5+.5*clamp(K,0,1),look:.5,up:.7,walk:0});lamp1(-190,-70,170,'#a9bcff',.7);if(K>0&&!calm){g.strokeStyle='#dfe8ff';g.lineWidth=2.4;for(let i=0;i<3;i++){const a=-.7+i*.5;g.globalAlpha=Math.min(1,K)*.8;g.beginPath();g.moveTo(-146+Math.cos(a)*10,-58+Math.sin(a)*10);g.lineTo(-146+Math.cos(a)*(22+6*K),-58+Math.sin(a)*(22+6*K));g.stroke()}g.globalAlpha=1}},
      over(){cSnow(t,170,1.7)},near:{top:0}})}},
    {who:nameOf(7),s:'그날 문을 열어 줬더라면, 그 아이도 나도 춥지 않았을 게다.',d:7,cue:[[.5,'gate',.45],[2.2,'chime',1],[2.8,'chime',3]],go(t,w){const o=span(t,.5,2.4);cShot(t,w,{z:7,cam:[[0,-120,0,1.5],[7,-30,0,1.12]],amb:tone('#4a5d88','#7287ac',o),back:{ox:760,ray:.15,fog:.9,orb:0},
      mid(){cHome(-90,1,o,()=>{const L=g.createLinearGradient(0,-240,0,0);L.addColorStop(0,'#c9783a');L.addColorStop(1,'#ffe0a0');g.globalAlpha=.25+.75*o;g.fillStyle=L;g.fillRect(-400,-300,800,310);g.globalAlpha=1;flame1(-178,-4,52,t);shine(g,'#fff0c0',-178,-60,150,.9*o);shine(g,'#ffb45e',142,-120,190,.6)});lamp1(-268,-90,330*o,'#ffb85e',o);lamp1(-268,-80,170*o,'#ffe6b0',o);lamp1(52,-140,170,'#ffb45e',.6)},
      main(){steps(-250,-390,5,t-1.6,{y:14,s:.95,v:4});keep1(keeperOf(7),214,t,{s:.92,f:-1,lit:.75,lc:'#ffdcae'});kids(-28,t,{n:2,s:.88,gap:84,f:1})},
      glowing(){if(o>0){g.save();g.globalCompositeOperation='lighter';const d=g.createLinearGradient(-268,0,-268,56);d.addColorStop(0,'#ffc46b');d.addColorStop(1,'#ffc46b00');g.globalAlpha=.42*o;g.fillStyle=d;g.beginPath();g.moveTo(-336,8);g.lineTo(-200,8);g.lineTo(-120,60);g.lineTo(-420,60);g.fill();g.restore()}},
      over(){cSnow(t,Math.round(120-60*o),1.2-.8*o)},near:{top:0}})}},
    {s:'여섯 번째 등불이 돌아왔어요. 이번에는 문을 활짝 열어 두고 떠나요.',d:7.5,cue:[[.3,'gather',.5],[2.1,'lit',.7],[2.3,'chime',2],[2.7,'chime',4],[3.1,'chime',5]],go(t,w){const T1=2.1,x=-150,on=span(t,T1,T1+1.8);cShot(t,w,{z:7,cam:[[0,-70,-20,1.24],[2.6,-70,-14,1.18],[7.5,20,0,1.02]],amb:tone('#51658f','#b3b6c4',on),back:{ox:820,ray:.2+.9*on,orbX:.3},
      mid(){cHome(330,.74,1,()=>{const L=g.createLinearGradient(0,-240,0,0);L.addColorStop(0,'#a8602a');L.addColorStop(1,'#ffc46b');g.globalAlpha=.85;g.fillStyle=L;g.fillRect(-400,-300,800,310);g.globalAlpha=1;flame1(-178,-4,52,t)});lamp1(198,-70,200,'#ffb85e',.85);lamp1(435,-110,120,'#ffb45e',.6)},
      main(){stand1(x,1,-1,t);cIced(x,1,1-on);keep1(keeperOf(7),-400,t,{s:.8,f:1,lit:.55+.3*on,lc:'#ffdcae'});cReturn(t,x,1,-400,-140,.3,T1);kids(120+span(t,4.4,7.5)*40,t,{n:5,s:.84,gap:72,f:t>4.4?1:-1,walk:t>4.4?.45:0})},
      glowing(){cBloom(t,x+HOOK[0],HOOK[1]+70,T1);const m=1-span(t,T1,T1+2.6);if(t>T1&&m>0)for(let i=0;i<10;i++){const v=((t-T1)*.7+i*.13)%1;g.globalAlpha=m*Math.sin(v*Math.PI);glint(g,x-90+i*20,-300+i*37%260+v*80,9)}g.globalAlpha=1},
      dust:{n:40,c:['#ffffff','#ffe9b8'],a:.6+.4*on,v:3},over(){cSnow(t,Math.round(70-46*on),.5);lampRow(w/2,BAR0+34,LONG.indexOf(7),span(t,T1+.6,T1+1.5),t)},near:{top:0}})}}]};

/* ----- 별이 지는 언덕 ----- */
/* 별이 떨어지는 꼬리. 머리가 (0,0)이고 꼬리는 왼쪽 위로 */
const cTail=fxArt(300,40,284,20,q=>{const d=q.createLinearGradient(-280,0,0,0);d.addColorStop(0,'#cfdcff00');d.addColorStop(.6,'#ffe2a055');d.addColorStop(1,'#fff6d8');ink(q,'M-280 0Q-80 -7 0 -5Q6 0 0 5Q-80 7 -280 0Z',d);shine(q,'#ffd98a',0,0,18,1);oval(q,0,0,4.4,4.4,'#fffdf0')});
function cStarfall(t,n,a=1,v=.24){const T=calm?1.3:t;for(let i=0;i<n;i++){const u=(T*v*(.8+(i*.37%1)*.5)+i*.618)%1,x=CN.w*(((i*.41+.02)%1)*1.1-.15)+u*330-CN.x*.2,y=BAR0-60+u*430,s=.6+(i*.53%1)*.8;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*Math.sin(Math.min(1,u*1.05)*Math.PI);g.translate(x,y);g.rotate(.916);g.scale(s,s);put2(cTail);g.restore()}}
/* 아이가 모아 둔 별 무더기 */
const cPile=()=>cinePic('cpile',380,240,(q,c,s)=>{q.translate(190,216);const S=[[-96,-16,25],[-44,-20,30],[14,-18,31],[70,-20,27],[116,-12,20],[-70,-56,25],[-14,-62,29],[42,-58,26],[86,-50,18],[-40,-98,22],[14,-104,25],[-10,-140,19]];ink(q,'M-160 10Q-110 -22 0 -20Q110 -22 164 10Z',grad(q,-22,10,'#5a6aa2','#232d58'),'#0a0f26',2.4);
  S.forEach(([x,y,R],k)=>{const r=rngOf(k+3),P=[];for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57+k*.7,v=(i%2?R*.56:R*1.08)*(.94+r()*.12);P.push([x+Math.cos(a)*v,y+Math.sin(a)*v])}const d='M'+P.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join('L')+'Z';shine(q,'#ffcf6a',x,y,R*2,.5);const f=q.createRadialGradient(x-R*.2,y-R*.25,1,x,y,R);f.addColorStop(0,'#fffbe0');f.addColorStop(.45,'#ffd67a');f.addColorStop(1,'#b8772e');ink(q,d,f,'#5a3414',2);for(let i=0;i<10;i+=2)ink(q,`M${x} ${y}L${P[i].join(' ')}`,null,'#fff3c4aa',1.6)});relief(c,s,{gray:.02,dark:'#a88f8a',brush:.6})});
/* on=빛나는 정도. 식으면 어두워져요 */
function cPiled(x,y,s,on,t){g.save();g.translate(x,y);g.scale(s,s);g.save();g.globalCompositeOperation='lighter';shine(g,'#ffb84a',0,-70,230,.55*on);g.restore();g.drawImage(cPile(),-190,-216,380,240);if(on<1){g.save();g.globalAlpha=(1-on)*.55;g.globalCompositeOperation='source-over';shine(g,'#141a3a',0,-66,150,(1-on)*.9);g.restore()}g.restore();lamp1(x,y-70*s,(330+10*wob(t,2.2))*s,'#ffcf7a',on);lamp1(x,y-60*s,150*s,'#ffe9b0',.9*on)}
const cTwinkle=(x,y,s,on,t)=>{for(const[X,Y,p]of[[-96,-30,0],[-40,-112,1.3],[14,-118,2.6],[72,-34,3.9],[-14,-74,5.1],[-10,-154,.7],[112,-20,2]]){const a=on*Math.max(0,wob(t,1.7,p)+(calm?.5:0));if(a>0){g.globalAlpha=a;glint(g,x+X*s,y+Y*s,17*s*a+3)}}g.globalAlpha=1};
/* 꺼진 숲으로 이어지는 길목의 탄 나무들. 멀리서 붉은 빛이 새요 */
const cBurnt=()=>cinePic('cburnt',560,480,(q,c,s)=>{q.translate(280,456);const C={fill:'#161226',rim:'#6e3f4e',ember:'#ff7a3a'};for(const[x,H,W2,k]of[[-196,250,12,3],[-90,360,20,8],[60,410,26,11],[186,320,18,5],[250,220,12,2]])charred(q,x,4,H,W2,rngOf(k),C);brush(q,c.width,c.height,.7,.5)});

ROAD[8]={
  in:[
    {s:'일곱 번째 등불은 별이 떨어지는 언덕에 있어요.',d:6.5,cue:[[.4,'starfall',.4],[2.6,'starfall',.35],[4.6,'starhit',.35]],go(t,w){cShot(t,w,{z:8,cam:[[0,-130,-26,1.12],[6.5,30,0,1.02]],amb:'#7a84ae',back:{ox:700,ray:0,orbX:.36},
      mid(){cProp(8,0,-390,1)},main(){stand1(214,.98,-1,t);lamp1(210,-160,260,'#ffe0a0',.5);kids(-206+t*15,t,{walk:.6,s:.94,gap:80})},over(){cStarfall(t,8,.9);chapter(t,8)},near:{ox:150}})}},
    {s:'떨어진 별이 한곳에 모여 있어요. 아이가 등불 대신 모아 둔 거예요.',d:7,cue:[[.5,'starhit',.4],[1.6,'chime',3],[2.4,'chime',4],[4.4,'starfall',.35]],go(t,w){const u=span(t,.2,2);cShot(t,w,{z:8,cam:[[0,60,-34,1.5],[7,14,0,1.14]],amb:tone('#3c4672','#56618e',u),back:{ox:240,ray:0,orb:0},
      main(){steps(420,150,8,t+1,{y:14,v:4});cPiled(74,8,1.02,.6+.4*u,t);kids(-226,t,{n:3,s:.94,gap:80,f:1})},glowing(){cTwinkle(74,8,1.02,u,t);sparkLine(74,-120,60,-290,(calm?.4:t*.22)%1,t,{n:12,w:80,h:20,s:.7,c:'#ffe08a'})},over(){cStarfall(t,9,1,.3)}})}}],
  note:[
    {who:'쪽지',s:'별은 금방 식어요. 마지막 등불한테 가 볼래요.',d:6.5,cue:[[.4,'chime',4],[1.6,'chime',2],[2.8,'chime',0],[3.8,'dim',.4]],go(t,w){const c=1-span(t,1.4,4.8);cShot(t,w,{z:8,cam:[[0,30,0,1.3],[6.5,-34,faceY(98,1.62),1.62]],amb:tone('#414b7c','#5a648e',c),back:{ox:1050,ray:0,orbX:.3},
      main(){cPiled(78,8,.86,.12+.88*c,t);kid(-86,8,t,{s:1.2,f:1,sit:1,arm:.8*span(t,.8,2),eye:.95,look:.5,tear:t>4});lamp1(-86,-66,200,'#9fb0ff',.75)},glowing(){cTwinkle(78,8,.86,c,t)},over(){cStarfall(t,4,.55)}})}},
    {s:'아이는 꺼진 숲으로 갔어요. 마지막 등불지기가 있는 곳이에요.',d:6.5,cue:[[.4,'daynear',.4],[2.6,'dim',.35],[4,'thump',.35]],go(t,w){cShot(t,w,{z:8,cam:[[0,-130,0,1.12],[6.5,86,0,1.1]],amb:'#5d6690',back:{ox:120,ray:0,orb:0,far:4},
      mid(){shine(g,'#ff5a2a',372,-60,340,.55);shine(g,'#ff9a4a',380,-20,190,.5);g.drawImage(cBurnt(),96,-452,560,480);lamp1(376,-60,330,'#ff7a3c',.7)},
      main(){steps(-70,300,12,t+1.4,{y:14,v:3.4});kid(232+t*13,6,t,{s:.94,f:1,walk:1,a:.95*(1-.6*span(t,4.4,6.5)),look:.6});kids(-224,t,{n:4,s:.94,gap:80,f:1})},over(){cStarfall(t,4,.6)}})}}],
  free:[
    {who:nameOf(8),s:'나는 그 애를 가까이서 봤단다. 불을 끄러 온 게 아니었어.',d:6.5,cue:[[.4,'feather',.4],[1.4,'chime',2]],go(t,w){cShot(t,w,{z:8,cam:[[0,40,-30,1.2],[6.5,10,-20,1.06]],amb:'#69739e',back:{ox:760,ray:0,orbX:-.34},
      main(){keep1(keeperOf(8),134,t,{s:.92,f:-1,fly:88+(calm?0:9*Math.sin(t*1.5)),lit:.8,lc:'#ffe2a0'});kids(-202,t,{n:5,s:.94,gap:76,f:1})},glowing(){shine(g,'#ffd98a',134,-160,120,.3);for(let i=0;i<9;i++){const v=((calm?.4:t*.17)+i/9)%1,a=i*2.4+t*.3;g.globalAlpha=Math.sin(v*Math.PI);glint(g,134+Math.cos(a)*(90+v*90),-170+Math.sin(a)*70-v*40,13)}g.globalAlpha=1},over(){cStarfall(t,5,.7)}})}},
    {who:nameOf(8),s:'옆에 앉아도 되느냐고 물었는데, 나는 대답도 없이 날아가 버렸지.',d:7.5,cue:[[.5,'chime',1],[3,'a_gale',.45],[3.3,'feather',.5],[5.2,'a_breath',.3]],go(t,w){const f=span(t,2.8,5.4),v=f*f;cShot(t,w,{z:8,cam:[[0,-60,faceY(150,1.42),1.42],[2.8,-30,faceY(170,1.3),1.3],[5.4,-70,faceY(170,1.2),1.2],[7.5,-96,faceY(104,1.5),1.5]],amb:tone('#59638f','#3d466f',f),back:{ox:420,ray:0,orbX:.2},
      main(){if(v<1)keep1(keeperOf(8),104+300*v,t,{s:.82,f:f>.05?1:-1,fly:78+430*v+(calm?0:7*Math.sin(t*1.6)),lit:.8*(1-v),lc:'#ffe2a0',air:v>.3});kid(-116,6,t,{s:1.2,f:1,arm:span(t,.3,1.2)*(1-.75*span(t,4.8,6)),eye:1.05-.2*f,look:.5,up:1.5-1.9*span(t,5,6.2),tear:t>5.8});lamp1(-116,-70,210,'#a9b8ff',.8)},
      glowing(){if(f>0&&f<1)for(let i=0;i<16;i++){const u=clamp(f*1.7-i*.05,0,1);if(!u||u>=1)continue;g.globalAlpha=1-u;glint(g,96+300*v-60+Math.sin(i*2.4)*120-u*80,-190-330*v+u*170+i*5,15*(1-u)+4)}g.globalAlpha=1},over(){cStarfall(t,3,.5)}})}},
    {s:'일곱 번째 등불이 돌아왔어요. 이제 마지막 하나, 그리고 아이를 찾으러 가요.',d:7.5,cue:[[.3,'gather',.5],[2.1,'lit',.7],[2.3,'chime',2],[2.7,'chime',4],[3.1,'chime',5]],go(t,w){const T1=2.1,x=-60,on=span(t,T1,T1+1.8);cShot(t,w,{z:8,cam:[[0,-20,-26,1.24],[2.6,-20,-18,1.18],[7.5,30,0,1.02]],amb:tone('#424c78','#a49fac',on),back:{ox:900,ray:0,orbX:.38},
      mid(){cProp(8,0,-440,.95)},main(){stand1(x,1,-1,t);keep1(keeperOf(8),-268,t,{s:.8,f:1,fly:104+(calm?0:8*Math.sin(t*1.5)),lit:.6+.25*on,lc:'#ffe2a0'});cReturn(t,x,1,-268,-150,.3,T1);kids(228,t,{n:5,s:.88,gap:78,f:t>4.6?1:-1})},
      glowing(){cBloom(t,x+HOOK[0],HOOK[1]+70,T1,'#ffe08a')},dust:{n:44,c:['#ffe6a0','#ffd98a','#cfdcff'],a:.5+.6*on,v:-1.4},over(){cStarfall(t,Math.round(3+7*on),.9,.3);lampRow(w/2,BAR0+34,LONG.indexOf(8),span(t,T1+.6,T1+1.5),t)}})}}]};

/* ----- 꺼진 숲: 식어 가는 노을 앞에 선 그림자. 배경이 밝아서 까만 모습이 또렷해요 ----- */
/* 길을 막고 엉킨 탄 가지 */
const cSnarl=()=>cinePic('csnarl',520,440,(q,c,s)=>{q.translate(260,416);const C={fill:'#1d121b',rim:'#8a4a44',ember:'#ff7a35'};charred(q,-206,6,400,30,rngOf(6),C);charred(q,204,6,380,28,rngOf(9),C);brush(q,c.width,c.height,.7,.5)});
/* 무섭지 않은 그림자의 눈: 둥글고 순해요. open=뜬 정도, down=내려다보는 정도 */
function cEyes(x,y,h,open,look=0,down=0,a=1){const s=h/104,Y=y-74*s+down*5*s;for(const k of[-1,1]){const X=x+k*10.5*s+look*4*s;g.save();g.globalCompositeOperation='lighter';shine(g,'#9fb0ff',X,Y,17*s,.55*a);g.restore();g.globalAlpha=a;if(open<.12)ink(g,`M${X-4.4*s} ${Y}Q${X} ${Y+2.6*s} ${X+4.4*s} ${Y}`,null,'#e9edff',1.5*s);else{g.save();if(down>.05){g.beginPath();const y0=Y-5.6*s*open+down*7.4*s;g.moveTo(X-7*s,y0-k*2.4*s);g.lineTo(X+7*s,y0+k*2.4*s);g.lineTo(X+7*s,Y+9*s);g.lineTo(X-7*s,Y+9*s);g.clip()}oval(g,X,Y,3.7*s,5.1*s*open,'#e3e7ff');g.restore();}g.globalAlpha=1}}
ROAD[3]={
  in:[
    {s:'마지막 등불이 있는 꺼진 숲이에요. 아이의 발자국이 여기서 끝나요.',d:7,cue:[[.3,'daynear',.4],[2.4,'dim',.4],[4.8,'heart',.45]],go(t,w){cShot(t,w,{z:3,cam:[[0,-130,0,1.14],[7,34,0,1.06]],amb:'#8a7280',back:{ox:930,ray:.5,fog:.9,orbX:.3},
      mid(){cProp(3,1,330,1.1)},main(){steps(-60,196,9,t+.6,{y:14,v:2.6});const a=span(t,3.6,4.6);shine(g,'#7f8dff',214,12,80+10*wob(t,2),.5*a);lamp1(214,4,150,'#8f9dff',.7*a);kids(-226+t*11,t,{walk:t<6.4?.45:0,s:.92,gap:80})},over(){chapter(t,3)}})}},
    {s:'돌아보니, 커다란 그림자가 몇 걸음 뒤에 서 있어요.',d:6.5,cue:[[.4,'thump',.5],[1.5,'thump',.55],[2.4,'heart',.7],[3.5,'heart',.6]],go(t,w){const e=span(t,1.7,2.4);cShot(t,w,{z:3,cam:[[0,190,0,1.42],[2.2,20,0,1.04],[6.5,-14,0,1]],amb:'#8f7480',back:{ox:250,ray:.3,fog:1.1,orb:0},
      mid(){shine(g,'#ff9a5a',-196,-210,380,.6);shade(-196,16,372,t,{a:1,eye:e,look:.7})},main(){lamp1(-196,-190,300,'#ff9a5a',.35);kids(256,t,{n:5,s:.92,gap:78,f:t>.9?-1:1})},near:{top:0}})}},
    {who:'우리',s:'이제 안 무서워. 우리랑 같이 가자.',d:7,cue:[[.4,'lit',.5],[1.6,'chime',1],[2.2,'chime',3],[4,'chime',4]],go(t,w){const u=span(t,.4,2.4),b=calm?1:1-Math.max(0,1-Math.abs(t-3.3)/.13)-Math.max(0,1-Math.abs(t-3.75)/.13);cShot(t,w,{z:3,cam:[[0,40,0,1.12],[7,-22,-24,1.24]],amb:tone('#7a6270','#a08890',u),back:{ox:250,ray:.3,fog:1.1,orb:0},
      mid(){shine(g,'#ff9a5a',-170,-190,360,.6);shade(-190,16,336,t,{a:1,eye:0});cEyes(-190,16,336,Math.max(.04,b),.8);lamp1(-190,-224,110,'#cfd8ff',.6)},
      main(){const x=52-40*u;CREW().slice(1,5).forEach((q,i)=>{const X=146+i*68;g.save();g.translate(X,i%2?0:5);oval(g,0,1,20,4,'#02080caa');hero(g,{seed:i+1,vx:0,vy:0,f:-1,g:true,walk:0,...q},t);g.restore();lamp1(X,-48,100,COLORS[q.c],.5)});
        const q=CREW()[0];g.save();g.translate(x,5);oval(g,0,1,24,4.4,'#02080caa');g.scale(1.16,1.16);hero(g,{seed:0,vx:u>0&&u<1?-70:0,vy:0,f:-1,g:true,walk:t*6*(u>0&&u<1),...q},t);g.restore();lamp1(x,-54,130,COLORS[q.c],.6);
        const X=x-44,Y=-74-10*u+wob(t,1.6)*2;g.lineCap='round';ink(g,`M${x-14} -42Q${x-30} -46 ${X} ${Y-12}`,null,'#2a3a4a',6);g.save();g.translate(X,Y);g.rotate(wob(t,1.4)*.07);shine(g,'#ff9c30',0,14,92,.6);g.drawImage(lanternArt,-15,-12,30,44);g.restore();lamp1(X,Y+12,300,'#ffc46b',.6+.4*u)},
      glowing(){sparkLine(22,-80,-120,-190,(calm?.4:t*.25)%1,t,{n:9,w:22,h:26,s:.6})},near:{top:0}})}}],
  note:[
    {s:'그림자가 한 걸음 물러나서, 막혀 있던 길을 내줬어요.',d:6.5,cue:[[.9,'thump',.45],[1.9,'thump',.4],[2.6,'chime',2],[3.2,'chime',4]],go(t,w){const u=span(t,1,3.2);cShot(t,w,{z:3,cam:[[0,-40,0,1.22],[6.5,30,0,1.06]],amb:tone('#705a68','#a58a86',u),back:{ox:120,ray:.3,fog:1,orb:0},
      mid(){g.save();g.globalCompositeOperation='lighter';shine(g,'#ffb45e',96,-110,300,.75*u);shine(g,'#ffe0a0',96,-90,150,.8*u);g.restore();g.drawImage(cSnarl(),-164,-404,520,440);lamp1(96,-90,340*u,'#ffc46b',.95*u)},
      main(){pool('#ffc46b',96,10,240,.7*u);{const X=lerp(96,410,u);shade(X,20,330,t,{a:1,eye:0});cEyes(X,20,330,1,-.7);lamp1(X,-215,110,'#cfd8ff',.6)};kids(-206,t,{n:5,s:.92,gap:78,f:1})},glowing(){if(u>0)for(let i=0;i<8;i++){const v=((calm?.4:t*.2)+i/8)%1;g.globalAlpha=u*Math.sin(v*Math.PI);glint(g,60+(i*37%90),-20-v*210,9)}g.globalAlpha=1},near:{top:0}})}},
    {who:'작은 목소리',s:'마지막 등불지기가 많이 아파요. 도와주세요.',d:6.5,cue:[[.5,'heart',.4],[1.2,'chime',3],[2,'chime',1]],go(t,w){const u=span(t,.6,2.4);cShot(t,w,{z:3,cam:[[0,-20,-20,1.14],[6.5,50,faceY(142,1.46),1.46]],amb:'#8a7078',back:{ox:560,ray:.25,fog:1.1,orb:0},
      mid(){shine(g,'#ff9a5a',160,-170,340,.6);{const h=318-54*u;shade(160,18,h,t,{a:1,eye:0});cEyes(160,18,h,calm||t%3.4>.14?1:.05,-.6,.55*u);lamp1(160,18-h*.71,110,'#cfd8ff',.6)}},
      main(){kids(-150,t,{n:4,s:.94,gap:78,f:1})},glowing(){const y=-(318-54*u)*.71;for(const k of[-1,1]){const v=calm?.4:(t*.42+(k>0?.45:0))%1;if(t>2){g.globalAlpha=Math.sin(v*Math.PI)*span(t,2,3);shine(g,'#bcd8ff',152+k*27,y+40+v*70,11,.9)}}g.globalAlpha=1},near:{top:0}})}}]};
