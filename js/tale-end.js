/* ===== 끝 이야기와 밤의 이야기 =====
   끝(end): 마지막 등불이 켜지자 커다란 그림자가 줄어들고, 그 자리에 작은 아이 '밤'이 서 있어요. 처음 끝까지 깨고 큰 나무로 돌아왔을 때 봐요.
   밤의 이야기(night): 숲의 가장 깊은 곳, 밤의 집에 아홉 번째 등불을 걸어요. 깊이 6을 처음 깼을 때 봐요.
   둘 다 큰 나무에서 틀기 때문에 컷마다 지역(z)을 적어요. 글은 docs/STORY.md와 같아요. */
const eBoss=()=>bossOf(lastOf()),eGrown=()=>({gw:LOOKTOP});
/* 밤하늘처럼 빽빽한 별. 한 장 구워 두고 빛으로만 얹어요. 크기는 1200x520 */
const eStars=()=>cinePic('eStars',1200,520,q=>{const r=rngOf(91);for(let i=0;i<1100;i++){const x=r()*1200,y=r()*520,s=r(),c=['#cfdcff','#fff0c8','#9fb4ff','#ffffff'][r()*4|0];if(s>.75)shine(q,c,x,y,4+s*7,.5+.4*r());oval(q,x,y,.5+s*s*1.3,.5+s*s*1.3,c)}for(let i=0;i<26;i++)shine(q,'#6f86e0',r()*1200,80+r()*360,60+r()*90,.12)},1);
/* x, y를 가운데로 r만큼만 드러나는 별밭 */
const eField=(x,y,r,a,t,k=1)=>{if(a<=0||r<=0)return;g.save();g.beginPath();g.ellipse(x,y,r*1.5,r,0,0,TAU);g.clip();g.globalCompositeOperation='lighter';for(const[d,p]of[[0,0],[340,2]]){g.globalAlpha=a*(.62+.3*wob(t,1.1,p));const w=1200*k,h=520*k,X=x-w/2-CN.x*.06+(d?w*.23:0);if(d){g.save();g.translate(2*x,0);g.scale(-1,1);g.drawImage(eStars(),X,y-h*.5-12,w,h);g.restore()}else g.drawImage(eStars(),X,y-h*.5,w,h)}g.restore()};
/* 밤의 집: 뿌리와 굽은 나무가 둥글게 감싼 구덩이. 가운데가 비어 있어요. 땅은 y=430 */
const eHollow=()=>cinePic('eHollow',1500,620,(q,c)=>{const r=rngOf(40),C='#101a33',L='#3a4c86';
  for(const s of[-1,1]){q.save();q.translate(750,470);q.scale(s,1);for(const[x,w,b,e]of[[470,52,330,150],[620,74,250,60],[360,30,250,210]]){const P=[[x+30,20],[x-14,-120],[x+36,-240],[x-b*.3,-360],[e-40,-430]];stem(q,P,w,w*.34,C,L);for(let i=0;i<5;i++){const u=i/5,X=lerp(x,e,u*u),Y=-60-u*330;stem(q,[[X,Y],[X-40-r()*50,Y-40-r()*30],[X-70-r()*60,Y+10+r()*50]],w*.22,2,C,L)}}
    for(let i=0;i<9;i++){const X=250+i*56+r()*20;stem(q,[[X+30,26],[X-6,-10-r()*26],[X-46-r()*30,24]],13,4,C,L)}
    for(let i=0;i<13;i++)vineAt(q,150+i*44+r()*20,-420-r()*20,60+r()*170,'#131f3c','#33467c');q.restore()}
  ink(q,'M0 0H1500V60Q1200 120 1010 58Q750 10 500 60Q280 120 0 60Z',C);relief(c,c.width/1500,{gray:.05,dark:'#8088b8',lit:'#9fb0ff',brush:.7})},.8);
/* 굽은 가지 기둥: 아홉 번째 등불을 거는 곳. 고리는 (E_HOOK) */
const E_HOOK=[70,-168],eBranch=art2(230,260,90,244,q=>{const r=rngOf(8),L='#0b1020';for(const[P,a,b,c,l]of[[[[-26,8],[-20,-60],[-44,-120],[-8,-186],[46,-196],[72,-174]],17,5,'#4a4668','#a9a6d8'],[[[-34,-110],[-70,-150],[-62,-190]],8,2,'#3d3a5a','#8f8cc0'],[[[-4,-186],[10,-220],[36,-232]],7,2,'#3d3a5a','#8f8cc0'],[[[-10,4],[14,-24],[40,6]],10,3,'#3d3a5a','#8f8cc0'],[[[-32,4],[-58,-20],[-74,6]],10,3,'#3d3a5a','#8f8cc0']]){stem(q,P,a+2,b+1.6,L);stem(q,P,a,b,c,l)}
  for(const[x,y,h,a]of[[36,-230,20,.9],[-62,-188,20,-.7],[10,-198,17,.2],[-40,-128,16,-1]])sprig(q,x,y,h,a,'#3b4a86','#a9b8ff');mossOn(q,-20,-2,26)},{gray:.05,dark:'#8a8cc0',lit:'#d0d8ff'});
/* 별가루가 아이에게서 피어올라요 */
const eMotes=(x,y,t,n,w,h,a=1,c='#a9b8ff')=>{g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const u=((calm?.4:t*(.1+.05*(i%3)))+i*.618)%1,X=x+Math.sin(i*2.4+u*3)*w*(.4+.6*(i*.37%1)),Y=y-u*h,k=Math.sin(u*Math.PI)*a;shine(g,i%4?c:'#ffe9b0',X,Y,5+i%4*2,.8*k);g.globalAlpha=k;oval(g,X,Y,1.1,1.1,'#fff')}g.restore()};
/* 되찾은 등불지기들: 지역마다 하나씩. 이긴 쪽이 먼저 */
const eElders=()=>LONG.map(z=>{const L=BOSSES[z];return z===3?eBoss():L.find(freed)||L[0]});
/* 큰 나무에서 다른 지역을 빌려 올 때는 땅의 모양이 없어요. 평평한 땅으로 정해 줘요 */
const eKeep=(...a)=>{if(!land.camp)land.q??=[0,1,0,0,1,0];keep1(...a)};
TALES.end=[
  /* 품었던 불을 내놓는 마지막 등불지기 */
  {who:()=>MOBS[eBoss()].n,s:()=>eBoss()==='owl'?'하나, 둘, 셋. 이제 다시 등불을 셀 수 있겠구나.':'이 불은 혼자 삼킬 게 아니라, 나눠야 하는 것이었구나.',d:7.5,cue:[[.7,'heart',.5],[2,'relit',.6],[3.2,'chime',0],[3.8,'chime',2]],go(t,w){const k=eBoss(),[hx,hy]=CHEST[k],fly=MOBS[k].fly?40:0,u=span(t,1.4,4.6),X=-70,cy=hy-fly,x=lerp(X+hx+6,k==='owl'?150:172,u),y=lerp(cy-22,-256,u)-30*Math.sin(u*Math.PI);
    shot(t,w,{z:3,cam:[[0,-60,faceY(150,1.75),1.75],[3.4,-14,-16,1.34],[7.5,34,-8,1.14]],amb:tone('#1d1820','#6a5450',span(t,1.2,5)),back:{ox:160,ray:.3*u,fog:.8},
      main(){eKeep(k,X,t,{f:1,s:k==='owl'?1.25:1.12,fly:40,lit:.5+.4*u,lc:'#ffb87a'});kids(332,t,{n:3,s:1,gap:68,f:-1,...eGrown(),a:.5});lamp1(X+hx,cy,130,'#ff9a3c',.75*(1-u));if(u>.015)great(x,y,lerp(.26,.92,u),clamp(.6+u*.5,0,1),t,{rot:.3*Math.sin(u*Math.PI)})},
      glowing(){shine(g,'#ff9a3c',X+hx,cy,70+14*wob(t,3),.6*(1-u));sparkLine(X+hx,cy,x,y+60,clamp((t-1.2)/3.6,0,1),t,{n:24,h:70});eMotes(x,y+70,t,10,60,120,u,'#ffc25a')}})}},
  /* 등불이 켜지고, 커다란 그림자가 작아져요 */
  {s:'마지막 등불이 켜졌어요. 그러자 커다란 그림자가 점점 작아졌어요.',d:8,cue:[[.7,'relit',.8],[1,'lit',.8],[2.4,'inhale',.5],[4.6,'chime',1],[5,'chime',3],[5.4,'chime',5]],go(t,w){const on=span(t,.6,1.3),u=span(t,1.9,5.3),h=lerp(400,104,u),x=lerp(-250,-120,u),gone=span(t,4.9,5.7);
    shot(t,w,{z:3,cam:[[0,-50,0,1],[2,-40,0,1.02],[5.4,-30,0,1.3],[8,-14,0,1.44]],amb:tone('#241c26','#8c6f62',on*(.7+.3*u)),back:{ox:160,ray:.5*on,fog:.8+.6*on},
      mid(){if(gone<1)shade(x,12,h,t,{a:1-gone,eye:1,look:.55})},
      main(){stand1(150,1,on,t);kids(352,t,{n:3,s:1,gap:68,f:-1,...eGrown(),a:.45});if(gone>0)kid(-120,2,t,{a:gone,s:1.05,f:1,look:.6,up:.5})},
      glowing(){const a=Math.exp(-1*((t-1.05)/.35)**2);if(!calm)shine(g,'#fff0c0',212,-196,520,.75*a);shine(g,'#ffc56a',212,-190,250,.35*on);for(let i=0;i<34;i++){const v=u*1.5-i/34*.5;if(v<=0||v>=1)continue;const s0=(i*.618%1-.5)*300,y0=-(i*.37%1)*380,X=x+s0*(1-u*.7)+Math.sin(v*4+i)*26,Y=y0*(1-u*.6)-v*70;shine(g,i%3?'#a9b8ff':'#ffd890',X,Y,6+i%5*4,.95*Math.sin(v*Math.PI))}
        const q=Math.sin(clamp((t-4.7)/1.3,0,1)*Math.PI);shine(g,'#8f9dff',-120,-48,170*q+1,.7*q);if(gone>0)eMotes(-120,0,t,16,54,150,gone)}})}},
  /* 우리보다도 작은 아이 */
  {s:'그 자리에는 우리보다도 작은 아이가 서 있었어요.',d:6.5,cue:[[.8,'chime',2],[2.2,'chime',4]],go(t,w){shot(t,w,{z:3,cam:[[0,-40,0,1.18],[6.5,-44,0,1.44]],amb:'#8a6e64',back:{ox:220,ray:.5,fog:1.2},
      main(){g.save();g.globalAlpha=.5;g.translate(-66,3);g.transform(1,0,1.5,-.34,0,0);ink(g,KIDB,'#04040c');g.restore();stand1(-330,.94,1,t,1);kid(-10,3,t,{s:1.08,f:1,look:.55*span(t,1.4,2.2)-.1,up:1.4*span(t,1.4,2.4),arm:.18+.1*wob(t,2)});kids(212,t,{n:4,s:1.02,gap:66,f:-1,...eGrown(),a:.5})},
      glowing(){shine(g,'#ffc56a',-272,-180,200,.3);eMotes(-10,0,t,14,46,130)}})}},
  /* 이름을 말해요 */
  {who:'밤',s:'제 이름은 밤이에요. 등불을 끄려던 게 아니에요. 옆에 앉아서 보고 싶었어요.',d:8,cue:[[1,'dew',.5],[3.6,'chime',1],[4.4,'chime',3],[5.6,'chime',4]],go(t,w){const s=2.1,sm=t>5.6,L=.5+.25*wob(t,.5);shot(t,w,{z:3,cam:[[0,40,faceY(116,1.25),1.25],[8,56,faceY(120,1.62),1.62]],amb:tone('#4c4048','#8a6a5e',span(t,1,5)),back:{ox:300,ray:.3,fog:1.3,orb:0},near:{top:0},
      main(){kid(-34,2,t,{s,f:1,look:1,up:1.6,eye:1.12,arm:.35+.4*span(t,3.4,5.4),tear:t>1.2&&t<5.4,happy:sm});great(218,-262,1.12,1,t);lamp1(-20,-120,190,'#ffc98a',.75)},
      glowing(){shine(g,'#ffbf6a',218,-184,230,.4);if(!sm&&(calm||t%3.7>=.14))for(const k of[-1,1]){const X=-34+(k*8.5+5)*s,Y=2-(60+4.8)*s;shine(g,'#ffb84a',X+3,Y-3,17,.9);oval(g,X+2.6,Y-4.6,2.6,3.6,'#fff');oval(g,X-2,Y+5,1.4,1.8,'#ffd27a')}eMotes(-34,0,t,22,90,260)}})}},
  /* 비켜 준 자리 */
  {s:'등불지기들이 미안하다고 말하고, 등불 옆에 자리를 하나 내줬어요.',d:8,cue:[[.8,'bless',.5],[2.6,'dew',.5],[4.2,'chime',0],[4.7,'chime',2],[5.2,'chime',4]],go(t,w){const E=eElders(),m=span(t,1.2,4),sit=t>4.1,W2=Math.min(1,w/1138);shot(t,w,{z:3,cam:[[0,60,0,1],[4,30,0,1.05],[8,14,0,1.14]],amb:tone('#6a5a5c','#a08474',span(t,.5,4)),back:{ox:60,ray:.6,fog:1.3},
      mid(){const L=E.map(k=>[k,MOBS[k].fly]),AIR=[[-262,-176,.6],[262,-186,.6],[-20,-300,.5]],LOW=[-392,330,-262,214,-500,452,-150];
        L.filter(q=>!q[1]).map((q,i)=>[q[0],LOW[i]]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).forEach(([k,X])=>eKeep(k,X*W2,t,{s:.72-(MOBS[k].h>170?.1:0),y:-8,f:X<0?1:-1,lit:.22}));
        L.filter(q=>q[1]).forEach(([k],i)=>{const[X,Y,s]=AIR[i];eKeep(k,X*W2,t,{s,y:Y,fly:0,air:1,f:X<0?1:-1,lit:.22})});
        shine(g,'#ff9c4a',-10,-150,330,.42);shine(g,'#ffcf8a',-10,-140,170,.4)},
      main(){stand1(-78,.86,1,t);kid(lerp(330,74,m),6,t,{s:1.12,f:t<4?-1:-1,walk:t<4&&t>1.2,sit,look:.7,up:1.2,happy:t>5,arm:sit?.2:0});kids(-268,t,{n:3,s:.98,gap:64,f:1,...eGrown(),a:.5});const L=CREW().slice(3);L.forEach((q,i)=>{const X=196+i*66;g.save();g.translate(X,i%2?3:8);oval(g,0,1,22,4,'#02080caa');g.scale(-.98,.98);hero(g,{seed:i+5,vx:0,vy:0,f:1,g:true,walk:0,...eGrown(),...q},t);g.restore();lamp1(X,-52,100,COLORS[q.c],.5)});lamp1(-20,-170,430,'#ffc98a',.5)},
      glowing(){shine(g,'#ffc56a',-25,-160,230,.32);eMotes(-25,-60,t,18,190,240,1,'#ffcf7a');if(sit)eMotes(74,0,t,10,40,110)}})}},
  /* 처음과 같은 자리에서 본 숲 */
  {s:'그날 밤, 등불 여덟 개가 모두 켜졌어요. 숲에는 이제 밤과 등불이 함께 있어요.',d:9,cue:[[.8,'lit',.5],[1.4,'lit',.5],[2,'lit',.5],[2.6,'lit',.5],[3.2,'lit',.5],[3.8,'lit',.5],[4.4,'lit',.5],[5,'relit',.7],[5.6,'chime',2],[6,'chime',4],[6.4,'chime',5]],go(t,w){const a=span(t,4.6,7),cx=-w/2-150;vista(t,w,{z:1,cam:[[0,-60,10,1.2],[5,-10,-6,1.06],[9,10,-30,1]],on:i=>span(t,.6+i*.6,1.4+i*.6),amb:tone('#46566e','#b4c0cc',span(t,.6,6)),
      cliff:[cx,-2],main(){const X=cx+400;kids(X-46,t,{n:6,s:.74,gap:62,f:1,...eGrown(),a:.42,r:80,y:()=>-2});kid(X+142,2,t,{s:.8,f:1,look:.6,up:1,happy:t>6})},
      glowing(){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a*(.75+.2*wob(t,1));g.beginPath();g.rect(-w,-460,w*2,226);g.clip();g.drawImage(eStars(),-750,-470,1500,650);g.restore();if(!calm)for(let i=0;i<3;i++){const v=(t-5.2-i*.9)/1.1;if(v<=0||v>=1)continue;const x=-120+i*210+v*190,y=-400+i*30+v*95;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.sin(v*Math.PI);ink(g,`M${x-96} ${y-48}L${x+2} ${y-1.6} ${x-1} ${y+2}Z`,'#cfe0ff');shine(g,'#eaf2ff',x,y,16,1);g.restore()}eMotes(cx+542,0,t,12,30,120,a)}})}},
  /* 손을 흔들고 더 깊은 숲으로 */
  {who:'밤',s:()=>warmEnd()?'내 자리를 남겨 둬서 고마워요. 우리 집에도 놀러 와요!':'우리 집은 더 깊은 숲에 있어요. 다음에 꼭 놀러 와요!',d:8,cue:[[1.6,'chime',1],[2,'chime',3],[3.2,'dew',.5],[5.6,'chime',4],[6.2,'chime',5]],go(t,w){const go=span(t,4.4,8),x=70+go*190,back=t>4.4;shot(t,w,{z:1,cam:[[0,-40,0,1.12],[4,20,0,1.34],[8,90,0,1.26]],amb:'#4a6272',back:{ox:-260,ray:.8,fog:1.3},near:{ox:200},
      main(){kids(-196,t,{n:5,s:1.02,gap:62,f:1,...eGrown(),a:.5,lift:t>2.4&&t<5?.5+.1*wob(t,5):0});const f=back?1:-1,s=1.18*(1-.12*go),W3=back?0:.72+.28*wob(t,8);
        if(back)steps(76,250,8,go*4.6,{y:13,s:.8,v:1});kid(x,2,t,{s,f,a:1-.75*span(t,6.6,8),look:back?.2:.5,happy:!back,walk:back,arm:0});if(!back){g.save();g.translate(x-14,-40);g.rotate(-.5+.45*wob(t,8));g.lineCap='round';g.strokeStyle='#0a0d2a';g.lineWidth=10;g.beginPath();g.moveTo(0,6);g.quadraticCurveTo(-16,-8,-20,-34);g.stroke();g.strokeStyle='#2a337a';g.lineWidth=6.500;g.stroke();oval(g,-20,-35,5.6,5.6,'#6a78dc');g.restore()}lamp1(x,-60,170,'#a9b8ff',.7)},
      glowing(){eMotes(x,0,t,24,60,170,1);const q=span(t,6.4,8);if(q>0)shine(g,'#8f9dff',x,-50,150*q,.5*Math.sin(q*Math.PI))}})}}];

/* 밤의 집. star=별이 드러난 정도 */
const EHOME=(t,w,o)=>shot(t,w,{z:1,near:0,dust:{n:26,c:['#a9b8ff','#fff0c8'],a:.7,v:-1},...o,back(){const d=g.createLinearGradient(0,0,0,560);d.addColorStop(0,'#070a20');d.addColorStop(.6,'#1b2458');d.addColorStop(1,'#2c3a78');g.fillStyle=d;g.fillRect(-9,-9,w+18,660);lay(.3,()=>shine(g,'#5a6fd0',0,-150,430,.55));o.sky?.(t);lay(.62,()=>g.drawImage(eHollow(),-750,-474,1500,620))},
  floorX:300});
TALES.night=[
  {s:'숲의 가장 깊은 곳에 밤의 집이 있었어요. 등불이 하나도 없는 곳이에요.',d:8,cue:[[.6,'dim',.4],[2,'thump',.3],[4.6,'chime',0],[5.2,'chime',2]],go(t,w){const e=span(t,4.6,5.2);EHOME(t,w,{cam:[[0,60,-70,1.5],[4,10,-20,1.12],[8,-20,0,1.04]],amb:tone('#262c58','#59629a',span(t,.5,5)),
      sky(){lay(.3,()=>eField(0,-200,300,.55*span(t,.3,3),t))},main(){kids(-430+Math.min(t,6.2)*32,t,{...eGrown(),n:5,s:1,gap:64,walk:t<6.2?.9:0,a:.75,r:130});kid(190,2,t,{s:1.05,f:-1,a:e,look:.5});lamp1(60,-120,330,'#4f62c0',.55)},
      glowing(){const E2=span(t,2.8,3.4)*(1-e);if(E2>0)for(const k of[-1,1]){const X=190+k*9-4;shine(g,'#ffe9b0',X,-62,16,.7*E2);g.globalAlpha=E2;oval(g,X,-62,4,6*(t%3.7<.14?.12:1),'#fff4cf');g.globalAlpha=1}}})}},
  {who:'밤',s:'정말 와 줬네요! 여기까지 온 손님은 처음이에요.',d:6.5,cue:[[.5,'chime',2],[.9,'chime',4],[1.3,'chime',5],[2.6,'dew',.5]],go(t,w){const u=span(t,.2,2.4),x=lerp(420,36,u),run=t<2.3,hop=run||calm?0:Math.abs(Math.sin((t-2.3)*4.6))*20*Math.max(0,1-(t-2.3)/3.4);EHOME(t,w,{cam:[[0,130,0,1.12],[2.4,-10,0,1.46],[6.5,-20,0,1.66]],amb:'#666fa8',
      sky(){lay(.3,()=>eField(0,-200,300,.6,t))},main(){kid(x,2-hop,t,{s:1.22,f:-1,walk:run,happy:t>2.2,look:.5,arm:.4+.5*u});kids(-158,t,{n:3,s:1.02,gap:66,f:1,...eGrown(),a:.7,r:120});lamp1(x,-70,220,'#a9b8ff',.8)},
      glowing(){if(run&&!calm)for(let i=0;i<16;i++){const v=i/16;shine(g,i%3?'#a9b8ff':'#ffe9b0',x+30+v*190,-46+Math.sin(i*2+t*3)*24,11*(1-v)+3,.9*(1-v)*Math.sin(clamp(t/2.3,0,1)*Math.PI))}eMotes(x,0,t,26,70,190)}})}},
  {s:'우리는 들고 온 불씨로 작은 등불을 하나 걸어 줬어요. 숲에서 가장 작은 등불이에요.',d:9,cue:[[1.2,'lit',.6],[1.8,'relit',.6],[2.6,'chime',0],[3.2,'chime',1],[3.8,'chime',2],[4.4,'chime',3],[5,'chime',4],[5.8,'chime',5]],go(t,w){const on=span(t,1,1.9),R=span(t,1.6,6.6),lx=E_HOOK[0]*1.1-30,ly=E_HOOK[1]*1.1+4;EHOME(t,w,{cam:[[0,30,-24,1.6],[3,20,-30,1.36],[9,0,-24,1.02]],amb:tone('#2f3668','#7f88b8',R),
      sky(){lay(.3,()=>eField(0,-190,620*R,1.1*R,t))},main(){g.save();g.translate(-30,4);g.scale(1.1,1.1);put2(eBranch);g.restore();great(lx,ly,.5,on,t);lamp1(lx,ly+36,300,'#ffc98a',.6*on);kid(142,3,t,{s:1.08,f:-1,look:.7,up:2,arm:.5*on,happy:t>5.4});kids(-226,t,{n:3,s:1,gap:64,f:1,...eGrown(),a:.6});const q=CREW()[3];g.save();g.translate(262,4);g.scale(-1,1);hero(g,{seed:8,vx:0,vy:0,f:1,g:true,walk:0,...eGrown(),...q},t);g.restore();lamp1(262,-52,100,COLORS[q.c],.6)},
      glowing(){shine(g,'#ffc56a',lx,ly+36,150,.45*on);const v=Math.sin(clamp((t-1.5)/2.6,0,1)*Math.PI);if(v>0&&!calm)shine(g,'#ffe2a0',lx,ly+36,150+420*span(t,1.5,4.1),.5*v);eField(0,-190,560*R,.5*R,t+2,1.15);eMotes(lx,ly+60,t,20,230,190,on,'#ffcf7a')}})}},
  {s:'그날부터 밤은 큰 나무에도 자주 놀러 와요.',d:8,cue:[[.6,'chime',0],[1.2,'chime',2],[1.8,'chime',4],[4.4,'dew',.4]],go(t,w){const W2=Math.min(1,w/1100),K=eElders().filter(k=>!MOBS[k].fly);front[0]??=frontArt(1);shot(t,w,{z:0,cam:[[0,0,0,1.72],[8,0,-24,1.06]],amb:'#5b7478',back:{orb:0,ray:.5,fog:.8},
      mid(){g.drawImage(treeArt,-480,-856,960,900);eKeep(K[0],-388*W2,t,{s:.8,f:1,lit:.5});eKeep(K[1]||'bear',396*W2,t,{s:.8,f:-1,lit:.5})},
      main(){const L=CREW(),P=[-250,-176,-102,112,184,256];L.forEach((q,i)=>{const X=P[i],f=X<0?1:-1;g.save();g.translate(X,i%2?2:7);oval(g,0,1,22,4,'#02080caa');g.scale(f,1);hero(g,{seed:i,vx:0,vy:0,f:1,g:true,walk:0,...eGrown(),...q},t);g.restore();lamp1(X,-52,105,COLORS[q.c],.5)});
        g.save();g.translate(-26,8);g.scale(.62,.62);put2(pitArt);g.restore();flame1(-26,0,46,t);lamp1(-26,-26,280+10*wob(t,6),'#ffb85e',1);kid(40,6,t,{s:1.1,f:-1,sit:1,look:.6,happy:t>2.4&&t%5<4});lamp1(0,-190,260,'#ffc270',.5)},
      glowing(){shine(g,'#ff9c30',-26,-24,110,.6);sparkLine(-26,-30,-10,-260,(t*.2)%1,t,{n:12,w:70,h:20,s:.6});g.save();g.globalAlpha=1;eMotes(40,-10,t,26,150,300);g.restore()}})}}];
for(const z in ROAD)for(const k in ROAD[z])TALES[k+z]=ROAD[z][k];
