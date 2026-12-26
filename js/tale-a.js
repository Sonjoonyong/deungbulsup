/* ===== 이끼 숲, 버섯 골짜기, 안개 호수의 장면 =====
   글은 docs/STORY.md. 그림자의 정체에 한 걸음씩: 발자국이 작다 → 두드리기만 했다 → 물에 비친 것은 작은 아이였다. */
/* 등불을 되찾는 컷은 지역마다 같은 흐름이에요: 품에서 나온 등불이 갈고리로 날아가 걸리고, 어둠이 걷혀요.
   o={z, i:몇 번째 등불, k:등불지기, kx, kf, ks, sx:등불대 자리, sf:등불대 방향, a0·a1:어둠과 밝음, back, cam, wall(t):무대, kids, tail(t):인물 다음에 그릴 것} */
function aHome(t,w,o){const s=o.ks??.92,u=span(t,.7,2.5),lit=span(t,2.5,3.3),day=span(t,2.4,4.6),k=o.k,[cx,cy]=CHEST[k],f=o.kf??-1,fly=MOBS[k].fly?60*s:0,sy=o.sy??6,ss=o.ss??1;
  const hx=o.sx+HOOK[0]*(o.sf||1)*ss,hy=sy+HOOK[1]*ss,x0=o.kx+cx*f*s,y0=cy*s-fly+(o.ky||0),x=lerp(x0,hx,u),y=lerp(y0-50,hy,u)-86*Math.sin(u*Math.PI),swing=u<1?.4*Math.sin(u*Math.PI):.22*Math.exp(-(t-2.5)*1.1)*Math.sin((t-2.5)*4.4);
  shot(t,w,{z:o.z,cam:o.cam,amb:tone(o.a0,o.a1,day),back:typeof o.back==='function'?o.back:{...o.back,ray:(o.back?.ray??1)*(.1+1.1*day)},floor:o.floor,near:o.near,dust:{n:44,a:.35+.65*day,c:day>.4?['#ffe2a0','#fff2c4',SCENE[o.z].mote[1]]:undefined},
    mid(){o.wall?.(t,day)},
    main(){g.save();g.translate(o.sx,sy);g.scale((o.sf||1)*ss,ss);put2(standArt);g.restore();keep1(k,o.kx,t,{f,s,y:o.ky||0,air:o.air,lit:.55+.35*day});kids(o.kids.x,t,{n:6,s:.86,gap:62,f:1,...o.kids,lift:o.kids.lift===0?0:Math.sin(clamp((t-3)/1.5,0,1)*Math.PI)});
      great(x,y,lerp(.34,.92*ss,u),.55+.45*lit,t,calm?{}:{rot:swing});lamp1(hx,hy+60,(260+420*day),'#ffcf8a',.75*day);o.tail?.(t,day)},
    glowing(){if(u>0&&u<1)sparkLine(x0,y0,hx,hy+50,clamp((t-.6)/2.3,0,1),t,{n:22,h:110});if(lit>0){const v=clamp((t-2.6)/1.5,0,1);g.save();g.globalCompositeOperation='lighter';shine(g,'#fff0c0',hx,hy+64,60+420*v,.8*(1-v)*lit);for(let i=0;i<18;i++){const a=i/18*TAU+.2,R=70+230*ease(v)*(.6+(i*.37%1)*.6);shine(g,'#ffd27a',hx+Math.cos(a)*R,hy+64+Math.sin(a)*R*.7+60*v*v,13*(1-v)+3,.9*Math.sin(Math.min(1,v+.12)*Math.PI))}g.restore()}},
    over(){g.save();g.globalAlpha=span(t,1.6,2.4);if(g.globalAlpha>.01)lampRow(w/2,BAR0+34,o.i,clamp((t-3)/.9,0,1),t);g.restore()}})}
const AHOMECUE=[[.7,'inhale',.45],[1.2,'orb',.4],[2.5,'lit',.8],[2.9,'chime',0],[3.1,'chime',2],[3.3,'chime',4],[3.6,'relit',.5]];
/* 등불지기가 정신을 차리는 컷: 어둠이 걷히고 우리가 달려가요 */
function aWake(t,w,o){const u=span(t,.5,3),k=o.k,s=o.s??1,H=MOBS[k].h*s;shot(t,w,{z:o.z,cam:o.cam,amb:tone(o.a0,o.a1,u),back:{...o.back,ray:.2+.6*u},near:o.near,mid(){o.wall?.(t)},
  main(){keep1(k,o.x,t,{f:o.f??-1,s,y:o.y||0,dark:.5*(1-u),lit:.35+.55*u});const v=span(t,.9,2.5);kids(lerp(o.kx-150,o.kx,v),t,{n:o.n??4,s:1,gap:66,f:1,walk:v>0&&v<1?.9:0,at:t});lamp1(o.x,-H*.6,H*1.5,'#ffcf8a',.6*u)},
  glowing(){const[cx,cy]=CHEST[k],x=o.x+cx*(o.f??-1)*s,y=cy*s-(MOBS[k].fly?60*s:0)+(o.y||0);shine(g,'#ffb04a',x,y,50+14*wob(t,2.6),.6);if(!calm)for(let i=0;i<9;i++){const v=(t*.22+i/9)%1;shine(g,'#8a7fd0',o.x+Math.sin(i*2.3)*H*.5,-H*.2-v*H*1.1,(26-14*v),.22*(1-u)*Math.sin(v*Math.PI));shine(g,'#ffe2a0',x+Math.sin(i*2.9+v*3)*70,y-v*150,7,.7*u*Math.sin(v*Math.PI))}}})}
const AW4=(z,a,b)=>()=>keeperOf(z)===a?b[0]:b[1]; // 보스가 둘인 지역의 두 가지 말

/* ----- 1 이끼 숲 ----- */
/* 쪽지를 읽는 컷: 가운데의 쪽지와, 뒤에 흐릿하게 보이는 그날의 자리 */
function aRead(t,w,o){shot(t,w,{z:o.z,cam:[[0,-14,-22,1],[6,14,-30,1.08]],amb:o.amb||'#3a4c58',back:{ox:o.ox||0,ray:.4,fog:1.2,...o.back},mid(){o.mid?.(t)},floor:o.floor,main(){o.main?.(t);g.save();g.globalAlpha=1;note(0,-190,1.16,t);g.restore()},glowing(){o.glowing?.(t)},over(){o.over?.(t)},near:o.near})}
ROAD[1]={
  in:[{s:'첫 번째 등불이 있던 이끼 숲이에요. 등불이 걸려 있던 자리가 비어 있어요.',d:7,cue:[[.4,'gate',.4],[1.2,'chime',0],[4.4,'dim',.4]],go(t,w){const v=span(t,.2,4.6);shot(t,w,{z:1,cam:[[0,250,-104,1.7],[2.6,120,-24,1.16],[7,64,0,1.02]],amb:'#5f7c80',back:{ox:260,ray:.9,fog:1.1},
      main(){stand1(236,1.06,-1,t);kids(lerp(-560,-150,v),t,{walk:v<1&&t<4.6?1:0,s:1.06,gap:70});lamp1(236+62,-190,230,'#a9e6e0',.55);lamp1(236,-40,200,'#8fd8c8',.45)},
      glowing(){const a=.16+.08*wob(t,1.4);shine(g,'#bfeeff',236+66,-196,64,a)},over(){chapter(t,1)}})}},
    {s:'그 앞에 발자국이 남아 있어요. 그날 밤 찾아온 커다란 그림자의 발자국일까요?',d:7,cue:[[.6,'tap',.4],[1.2,'tap',.4],[1.8,'tap',.4],[3.6,'dim',.4]],go(t,w){const u=span(t,3,4.6);shot(t,w,{z:1,cam:[[0,-230,20,1.5],[4,30,14,1.2],[7,70,0,1.06]],amb:tone('#567076','#3a4c5a',u),back:{ox:900,ray:.7*(1-u*.7)},
      mid(){shade(96,12,318,t,{a:.9*u,eye:span(t,3.8,4.6),look:-.5})},main(){stand1(300,1,-1,t);steps(-300,214,13,t,{v:3.4,y:12,s:1.15});kids(-330+40*span(t,0,3),t,{n:3,s:1.05,gap:70,walk:t<3?.5:0});lamp1(-40,0,210,'#9fb4ff',.35)}})}},
    {s:'그런데 이상해요. 발자국이 우리 발보다도 작아요.',d:6,cue:[[.9,'tap',.4],[1.6,'land',.5],[2.4,'chime',3]],go(t,w){const u=span(t,.7,1.5);shot(t,w,{z:1,cam:[[0,-30,20,2.1],[6,14,16,2.5]],amb:'#6c8a8c',back:{ox:900,ray:.6},near:{low:0},
      main(){/* 왼쪽은 우리 발자국, 오른쪽은 작은 발자국 */for(const[x,y]of[[-112,14],[-78,24]]){g.save();g.translate(x,y);g.scale(1.06,.66);put2(aSole);g.restore()}steps(20,112,4,9,{y:15,s:.62});
        kids(-52+34*u,t,{n:1,s:1.26,f:1,walk:u>0&&u<1?.5:0});const L=CREW()[2];g.save();g.translate(136,8);g.scale(-1.18,1.18);hero(g,{seed:4,vx:0,vy:0,f:1,g:true,walk:0,...L},t);g.restore();lamp1(136,-50,110,COLORS[L.c],.55);lamp1(66,0,90,'#9fb0ff',.7);lamp1(-90,0,80,'#ffd9a0',.6)},
      glowing(){shine(g,'#7f8dff',66,14,40+6*wob(t,2),.3)}})}}],
  note:[{s:'발자국 옆에서 구겨진 쪽지를 주웠어요.',d:5.5,cue:[[1.3,'pop',.4],[1.6,'chime',2]],go(t,w){const u=span(t,1.3,3.2);shot(t,w,{z:1,cam:[[0,-40,6,1.35],[5.5,10,faceY(96,1.75),1.75]],amb:'#5b767a',back:{ox:640},
      main(){steps(-260,190,11,9,{y:13,s:1});kids(-128,t,{n:3,s:1.12,gap:66,f:1,});const L=CREW()[3];g.save();g.translate(146,3);g.scale(-1.12,1.12);hero(g,{seed:6,vx:0,vy:0,f:1,g:true,walk:0,...L},t);g.restore();lamp1(146,-50,110,COLORS[L.c],.55);
        const y=lerp(-2,-112,u)+wob(t,1.6)*4*u;g.save();g.translate(40,y);g.rotate(lerp(.5,-.06,u));g.scale(lerp(.2,.36,u),lerp(.11,.36,u));put2(noteArt);g.restore();lamp1(40,y,130,'#ffe2b0',.5+.4*u)},
      glowing(){const y=lerp(-2,-112,u);shine(g,'#ffe2a0',40,y,60+30*u,.4);if(u>0)sparkLine(40,4,40,-130,clamp((t-1.2)/2.4,0,1),t,{n:10,w:70,h:10,s:.6,c:'#ffe9b0'})}})}},
    {who:'쪽지',s:'등불 보러 왔는데, 문이 닫혔어요.',d:5.5,cue:[[.3,'cards',.5]],go(t,w){aRead(t,w,{z:1,ox:640,mid(){lamp1(0,-190,420,'#bfe6dc',.35)}})}},
    {s:'빼앗으러 온 게 아니라, 보러 왔대요. 정말일까요?',d:6.5,cue:[[2.6,'dim',.35],[4.6,'chime',1]],go(t,w){const u=span(t,1.8,3.2);shot(t,w,{z:1,cam:[[0,60,faceY(120,1.5),1.5],[6.5,0,0,1.08]],amb:tone('#5f7a7e','#43585f',u),back:{ox:640,ray:.5},
      mid(){shade(-292,12,290,t,{a:.92*u,eye:u*(1-.35*span(t,4.6,5.6)),look:.5})},main(){kids(130,t,{n:6,s:1.02,gap:62,f:t<3?1:-1});g.save();g.translate(150,-128+wob(t,1.5)*3);g.rotate(-.06);g.scale(.3,.3);put2(noteArt);g.restore();lamp1(150,-128,130,'#ffe2b0',.75)},glowing(){shine(g,'#ffe2a0',150,-128,66,.35)}})}}],
  free:[{who:nameOf(1),s:AW4(1,'oldroot',['꼬마 등불지기들이구나. 내가 그동안 무슨 일을 한 게냐.','꼬마 등불지기들 아니냐. 내가 너희에게 무슨 일을 한 거지.']),d:6.5,cue:[[.6,'creak',.5],[2.2,'chime',1]],go(t,w){const k=keeperOf(1),r=k==='oldroot';aWake(t,w,{z:1,k,x:r?110:184,s:r?1.04:1.1,kx:-190,cam:r?[[0,60,-10,1.16],[6.5,64,faceY(126,1.5),1.5]]:[[0,40,0,1.14],[6.5,10,faceY(104,1.4),1.4]],a0:'#2e3d48',a1:'#7d918c',back:{ox:1500}})}},
    {who:nameOf(1),s:AW4(1,'oldroot',['집채만 한 그림자가 등불 앞에 서 있었단다. 무서워서 얼른 숨겼지.','집채만 한 그림자가 길을 막고 서 있었어. 무서워서 등불을 등딱지 속에 숨겼지.']),d:7,cue:[[.6,'thump',.6],[1.8,'thump',.7],[4.2,'inhale',.5]],go(t,w){const k=keeperOf(1),u=span(t,.3,2),v=span(t,3.8,5.6),[cx,cy]=CHEST[k],s=.74,X=204;shot(t,w,{z:1,cam:[[0,30,0,1.28],[3.4,0,-30,1.04],[7,60,0,1.2]],amb:tone('#3f5470','#27344e',v),back:{ox:1500,ray:.3,fog:1.3},edge:1,
      mid(){shade(-70,14,300+90*u,t,{a:.4+.6*u,eye:u,look:.6})},
      main(){stand1(-250,.9,-1,t);const x=lerp(-250+HOOK[0]*.9,X-cx*s,v),y=lerp(HOOK[1]*.9+6,cy*s-40,v)-60*Math.sin(v*Math.PI);keep1(k,X+(calm?0:Math.sin(t*31)*1.2),t,{f:-1,s,lit:.35+.35*v});great(x,y,lerp(.8,.28,v),1-.6*v+(calm?0:.08*Math.sin(t*19)),t);lamp1(X-cx*s,cy*s,80,'#ff9a3c',.5*v)},
      glowing(){if(v>0)sparkLine(-190,-180,X-cx*s,cy*s,v,t,{n:14,h:60})}})}},
    {s:'첫 번째 등불이 제자리로 돌아왔어요. 이제 일곱 개 남았어요.',d:7,cue:AHOMECUE,go(t,w){const k=keeperOf(1);aHome(t,w,{z:1,i:0,k,kx:196,ks:k==='oldroot'?.94:.98,sx:-62,cam:[[0,-10,-4,1.12],[2.6,-40,-34,1.1],[7,-34,0,1.01]],a0:'#2a3944',a1:'#a3b6a2',back:{ox:1500,fog:1},kids:{x:-296}})}}]};
/* 우리 신발 자국 */
const aSole=art2(64,40,32,20,q=>{shine(q,'#ffb45e',2,0,31,.45);const S='M-8 -5C-1 -8 8 -9 15 -6C22 -3 22 5 15 7C8 9 -1 7 -8 5C-10 2 -10 -2 -8 -5Z',H='M-13 -5C-21 -6 -24 -3 -24 0C-24 4 -20 6 -13 5C-12 2 -12 -2 -13 -5Z';for(const d of[S,H]){q.save();q.translate(0,1.6);ink(q,d,'#04100ccc');q.restore();q.globalAlpha=.8;ink(q,d,'#ffd9a4');q.globalAlpha=1}},0);

/* ----- 2 버섯 골짜기 ----- */
/* 문이 난 버섯 집. 땅이 0, 문은 가운데(너비 58, 높이 98), 창문은 (58,-128) */
const aHouseArt=[['#8f9fe0','#5a5cb4','#2c2a6c','#c9d6ff','#b48ae0'],['#d08ad0','#8a4aa0','#46246a','#ffd0ee','#8fb4f0']].map(([a,b,c,l,sp],v)=>art2(360,370,180,352,q=>{const L='#120b2c';
  ink(q,'M-104 10C-92 -40 -84 -110 -92 -178H92C84 -110 92 -40 104 10Z',grad(q,-178,10,'#d9cdf0','#9a88c4','#4a3a80'),L,3);for(const[x,y]of[[-70,-60],[-62,-120],[74,-40],[68,-96],[-78,-20]])ink(q,`M${x} ${y}q10 -5 20 0`,null,'#5a4a9088',2);
  ink(q,'M-166 -168C-172 -290 -78 -340 0 -340C78 -340 172 -290 166 -168Q84 -196 0 -192Q-84 -196 -166 -168Z',grad(q,-340,-168,a,b,c),L,3.4);ink(q,'M-166 -168Q0 -222 166 -168Q84 -148 0 -150Q-84 -148 -166 -168Z',grad(q,-200,-150,c,b),L,2);for(let i=-7;i<=7;i++)ink(q,`M${i*10} -153L${i*21} ${-181+Math.abs(i)*1.6}`,null,l+'55',1.6);
  for(const[x,y,r]of[[-86,-268,22],[-20,-306,17],[58,-282,25],[118,-220,17],[-128,-214,14],[10,-236,15],[-52,-222,10]])oval(q,x,y,r*1.15,r*.86,sp+'cc'),oval(q,x-r*.2,y-r*.2,r*.8,r*.5,l+'66');ink(q,'M-146 -206C-138 -286 -70 -322 -6 -326',null,l,4);
  /* 문틀과 닫힌 문 */
  ink(q,'M-46 10V-74Q-44 -124 0 -128Q44 -124 46 -74V10Z',grad(q,-128,10,'#8f7ab8','#4a3a78'),L,3);ink(q,'M-34 10V-72Q-32 -112 0 -115Q32 -112 34 -72V10Z',grad(q,-115,10,'#8a5a48','#5c3a38','#301c2a'),L,2.4);for(const x of[-17,0,17])ink(q,`M${x} ${-108+Math.abs(x)*.6}V8`,null,'#2a1620',2);for(const y of[-84,-24])ink(q,`M-34 ${y}H8q8 0 8 6`,null,'#2c2a3a',5);oval(q,22,-48,5,5,'#e8c27a');
  ink(q,'M-30 12H30L38 24H-38Z','#6a5a90',L,2);
  /* 둥근 창 */
  oval(q,64,-118,19,21,L);oval(q,64,-118,15,17,'#1b1538');ink(q,'M64 -135V-101M49 -118H79',null,'#7a68b0',3);
  ink(q,'M-120 -262q-6 -40 14 -52l16 8q-10 16 -8 36Z','#5a4a80',L,2.4);mossOn(q,-66,2,26);mossOn(q,72,4,22)}));
/* lit=창문의 불빛 0~1 */
const aHouse=(x,s,v,lit,t,f=1)=>{g.save();g.translate(x,4);g.scale(s*f,s);put2(aHouseArt[v]);g.restore();if(lit>0){const X=x+64*s*f,Y=4-118*s;g.save();g.translate(X,Y);oval(g,0,0,14*s,16*s,`rgba(255,206,122,${.95*lit})`);ink(g,`M0 ${-16*s}V${16*s}M${-14*s} 0H${14*s}`,null,'#5a3a50',2.6*s);g.restore();shine(g,'#ffc270',X,Y,56*s,.7*lit);lamp1(X,Y,150*s,'#ffc270',.8*lit)}};
/* 가까이 본 문: 버섯 벽과 닫힌 나무 문. 문은 x -96~96, 높이 330 */
const aDoorWall=()=>cinePic('adoor',1640,620,(q,c)=>{q.translate(820,560);const L='#120a28',r=rngOf(8);ink(q,'M-830 80V-600H830V80Z',grad(q,-560,40,'#6a5a9c','#8a78b8','#4a3a78'));for(let i=0;i<74;i++){const x=-800+r()*1600,y=-540+r()*560;ink(q,`M${x} ${y}q${14+r()*20} -8 ${30+r()*40} 0`,null,r()<.5?'#3f3068aa':'#b8a8e055',2+r()*2)}
  for(const[x,y,s]of[[-300,-130,1],[-360,-240,.7],[330,-90,.9],[290,-300,.6],[-560,-180,.9],[540,-230,.8]]){shelf(q,x,y,90*s,x<0?1:-1,{top:'#7a5ac0',glow:'#7fe0ff'})}
  ink(q,'M-132 40V-240Q-128 -372 0 -384Q128 -372 132 -240V40Z',grad(q,-384,40,'#b8a4d8','#7a66a8','#3f3070'),L,5);for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI;ink(q,`M${Math.cos(a)*104} ${-250+Math.sin(a)*106}L${Math.cos(a)*130} ${-250+Math.sin(a)*132}`,null,'#2c2050',3)}
  ink(q,'M-100 40V-236Q-96 -338 0 -346Q96 -338 100 -236V40Z',grad(q,-346,40,'#a87058','#74463e','#3a2230'),L,4);for(const x of[-66,-33,0,33,66]){ink(q,`M${x} ${-338+Math.abs(x)*.9}V38`,null,'#24121c',4);ink(q,`M${x+3} ${-330+Math.abs(x)*.9}V38`,null,'#d8a07a33',2)}for(let i=0;i<26;i++){const x=-92+r()*180,y=-290+r()*300;ink(q,`M${x} ${y}q3 14 0 ${20+r()*24}`,null,'#2c161e88',1.8)}
  for(const y of[-250,-50]){ink(q,`M-100 ${y}H44Q70 ${y} 70 ${y+22}`,null,L,16);ink(q,`M-100 ${y}H44Q70 ${y} 70 ${y+22}`,null,'#5f6684',10);for(const x of[-80,-30,20])oval(q,x,y,4,4,'#aab4cc')}
  oval(q,74,-146,13,13,L);oval(q,74,-146,9.500,9.500,'#e8c27a');q.strokeStyle='#c99a52';q.lineWidth=5;q.beginPath();q.arc(74,-128,15,0,TAU);q.stroke();ink(q,'M-150 36H150L166 70H-166Z',grad(q,36,70,'#8f80b4','#4a3c74'),L,4);mossOn(q,-150,34,40);mossOn(q,140,38,36);relief(c,c.width/1640,{gray:.12})},.9);
/* 작은 손자국: 다섯 손가락, 남빛 */
const aHandArt=fxArt(64,70,32,42,q=>{shine(q,'#7f8dff',0,-4,31,.55);q.lineCap='round';for(const[c,w]of[['#7f8ff0',3],['#dbe2ff',0]]){q.strokeStyle=q.fillStyle=c;for(const[x,y,X,Y,t]of[[-7,2,-12,-17,6.4],[-2.500,-1,-4,-23,6.800],[3,-1,5,-22,6.6],[7.500,3,13,-14,6],[-7,9,-19,1,6.2]]){q.lineWidth=t+w;q.beginPath();q.moveTo(x,y);q.lineTo(X,Y);q.stroke()}q.beginPath();q.ellipse(0,8,11+w/2,11.5+w/2,0,0,TAU);q.fill()}});
const aHand=(x,y,s,a,rot=0)=>{if(a<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.globalAlpha=Math.min(1,a);put2(aHandArt);g.restore()};
/* 비: 한 붓으로 모아 긋고, 땅에는 튀는 물방울 */
const aRain=(t,a=1,n=90)=>{if(a<=0)return;const T=calm?0:t;g.save();g.globalAlpha=.34*a;g.strokeStyle='#cfdcff';g.lineWidth=1.3;g.beginPath();for(let i=0;i<(trim?n/2:n);i++){const v=.8+(i*.37%1)*.7,x=(((i*.618*CN.w*1.2-T*70*v)%(CN.w+60))+CN.w+60)%(CN.w+60)-20,y=((i*97.3+T*760*v)%620)-30,l=16+14*v;g.moveTo(x,y);g.lineTo(x-l*.1,y+l)}g.stroke();g.restore()};
const aSplash=(t,x0,x1,a=1)=>{if(calm)return;g.save();g.strokeStyle='#cfdcff';g.lineWidth=1.2;for(let i=0;i<16;i++){const u=(t*1.7+i*.31)%1,x=lerp(x0,x1,(i*.618+Math.floor(t*1.7+i*.31)*.377)%1),y=8+(i%5)*7;g.globalAlpha=(1-u)*.5*a;g.beginPath();g.ellipse(x,y,3+u*15,1+u*3.4,0,0,TAU);g.stroke()}g.restore()};
ROAD[2]={
  in:[{s:'두 번째 등불은 버섯 골짜기에 있어요. 그런데 집집마다 문이 꼭 닫혀 있어요.',d:7,cue:[[.4,'gate',.4],[1.2,'chime',1]],go(t,w){const v=span(t,.2,5);shot(t,w,{z:2,cam:[[0,-210,0,1.2],[7,60,0,1]],amb:'#8478a0',back:{ox:900,ray:.7,orbX:.2,orbY:20},
      mid(){aHouse(-372,.8,0,0,t);aHouse(-96,.62,1,0,t,-1);aHouse(392,.98,1,0,t,-1)},main(){kids(lerp(-420,96,v),t,{walk:v<1&&t<5?1:0,s:1.02,gap:66,f:1})},over(){chapter(t,2)},near:{top:0}})}},
    {s:'문에 작은 손자국이 있어요. 그림자가 여기도 다녀갔나 봐요.',d:6.5,cue:[[1,'tap',.4],[1.5,'tap',.4],[2,'tap',.4],[2.4,'chime',3]],go(t,w){shot(t,w,{z:2,cam:[[0,-60,-60,1],[6.5,-14,faceY(118,1.36),1.36]],amb:'#75698e',back(){g.fillStyle='#1a1238';g.fillRect(-9,0,CN.w+18,640)},near:0,dust:{n:16},
      mid(){g.drawImage(aDoorWall(),-820,-560,1640,620)},
      main(){for(const[x,y,a,r]of[[-44,-96,1,-.2],[-8,-120,1.5,.12],[30,-88,2,.3],[-30,-58,2.5,-.05]])aHand(x,y,.92,clamp((t-a)*2.4,0,1),r);const q=CREW();kids(-190,t,{n:2,s:1.3,gap:78,f:1});const L=q[4];g.save();g.translate(182,5);g.scale(-1.3,1.3);hero(g,{seed:7,vx:0,vy:0,f:1,g:true,walk:0,...L},t);g.restore();lamp1(182,-60,130,COLORS[L.c],.6);lamp1(-8,-100,150*span(t,1,2.6),'#aab6ff',.8);lamp1(0,-190,300,'#ffe0c0',.35)},
      glowing(){shine(g,'#7f8dff',-8,-96,120,.22*span(t,1,2.6)*(1+.2*wob(t,2)))}})}},
    {s:'부순 자국은 없어요. 그저 똑똑, 두드리기만 했어요.',d:6.5,cue:[[1.4,'tap',.8],[1.8,'tap',.8],[3.8,'ember_stop',.5]],go(t,w){const off=span(t,3.7,4.1);shot(t,w,{z:2,cam:[[0,40,0,1.14],[6.5,-6,-8,1.06]],amb:tone('#5d5684','#3c3866',off),back:{ox:200,ray:.2,orb:0,fog:1.1},near:{top:0},
      mid(){aHouse(190,1.24,1,1-off,t)},main(){shade(-120,12,336,t,{a:1,eye:1-.45*off,look:.9});steps(-60,140,5,9,{y:14,s:1});
        for(const[T,y]of[[1.4,-66],[1.8,-74]]){const u=clamp((t-T)/.9,0,1);aHand(172,y,.8,t>T?1:0,T===1.4?-.2:.15);if(u>0&&u<1){g.strokeStyle='#cfd8ff';for(const d of[0,.25]){const v=clamp(u*1.25-d,0,1);g.globalAlpha=(1-v)*.9;g.lineWidth=3*(1-v)+.6;g.beginPath();g.ellipse(172,y,10+66*v,10+66*v,0,0,TAU);g.stroke()}g.globalAlpha=1}lamp1(172,y,90,'#aab6ff',.6*Math.min(1,Math.max(0,t-T)*4))}aSplash(t,-360,360)},over(){aRain(t,.9)}})}}],
  note:[{who:'쪽지',s:'똑똑 두드렸더니, 안에서 불을 껐어요.',d:6,cue:[[.3,'cards',.5],[3,'ember_stop',.5]],go(t,w){const off=span(t,3,3.3);aRead(t,w,{z:2,ox:200,amb:'#5a5284',back:{orb:0,ray:.2},near:{top:0},mid(){aHouse(-352,1.16,0,1-off,t);aHouse(366,1.1,1,1-off,t,-1)},main(){aSplash(t,-500,500)},
        glowing(){for(let i=0;i<7;i++){const u=calm?.5:(t*.35+i*.29)%1,x=-150+i*50+Math.sin(i*3)*12,y=-290+u*220;g.globalAlpha=.8*Math.sin(u*Math.PI);oval(g,x,y,2.6,4.2,'#dfe9ff');g.globalAlpha=1}},over(){aRain(t,.8,60)}})}},
    {s:'쪽지가 비에 젖어 있어요. 문 앞에서 오래 기다렸나 봐요.',d:6.5,cue:[[1,'dew',.4],[2.2,'dew',.4],[3.4,'dew',.4]],go(t,w){shot(t,w,{z:2,cam:[[0,150,6,1.5],[6.5,20,0,1.12]],amb:'#5b557e',back:{ox:200,ray:.25,orb:0},near:{top:0},
      mid(){aHouse(180,1.3,1,0,t)},main(){/* 문 앞을 맴돈 발자국 */steps(20,150,6,9,{y:4,s:.8});steps(196,60,7,9,{y:26,s:.8});steps(150,214,3,9,{y:14,s:.8});aSplash(t,-300,360,1);kids(-150,t,{n:4,s:1.1,gap:66,f:1});g.save();g.translate(-66,-124+wob(t,1.4)*2);g.rotate(.08);g.scale(.26,.26);put2(noteArt);g.restore();lamp1(-66,-124,110,'#ffe2b0',.6);lamp1(130,0,200,'#9fb0ff',.6)},over(){aRain(t,1-.5*span(t,3,6))}})}}],
  free:[{who:nameOf(2),s:AW4(2,'king',['누가 문을 두드리길래, 숨도 안 쉬고 없는 척했지.','두드리는 소리에 놀라서, 나방들과 함께 불을 껐어요.']),d:6.5,cue:[[.5,'creak',.4],[2.2,'chime',1]],go(t,w){const k=keeperOf(2),r=k==='king';aWake(t,w,{z:2,k,x:118,s:r?1.08:1.02,y:r?0:-4,kx:-180,cam:[[0,50,0,1.16],[6.5,60,faceY(r?104:150,1.5),1.5]],a0:'#363058',a1:'#948ab0',back:{ox:1200,orbX:-.2,orbY:30},near:{top:0}})}},
    {who:nameOf(2),s:AW4(2,'king',['누구였느냐고? 창밖이 온통 캄캄해서 얼굴은 못 봤다.','누구였느냐고요? 창밖이 온통 캄캄해서 얼굴은 못 봤어요.']),d:7,cue:[[1.2,'tap',.8],[1.6,'tap',.8],[3,'heart',.6],[4.2,'heart',.6]],go(t,w){const k=keeperOf(2),r=k==='king',u=span(t,2,3.4);shot(t,w,{z:2,cam:[[0,60,-30,1],[7,-50,-46,1.2]],amb:'#5a507c',floor:0,near:0,dust:{n:10},edge:.9,
      back(){const d=g.createLinearGradient(0,0,0,640);d.addColorStop(0,'#1a2148');d.addColorStop(1,'#2c3468');g.fillStyle=d;g.fillRect(-9,0,CN.w+18,640);lay(.8,()=>{shine(g,'#6f86d8',-150,-240,260,.55);shade(-150,60,430,t,{a:1,eye:u,look:.3})});aRain(t,1.3,70)},
      mid(){const L=CN.w/2/CN.k+60;g.drawImage(aRoom(),-700,-600,1400,680);g.fillStyle='#140c28';g.fillRect(CN.x-L,60,L*2,200)},
      main(){const y=MOBS[k].fly?-6:4;keep1(k,206+(calm?0:Math.sin(t*33)*1.1),t,{f:-1,s:r?1.02:.94,y,fly:18,lit:.55});const[cx,cy]=CHEST[k];great(206-cx,cy*.95-(r?8:14)+y,.28,.35,t);lamp1(206,-70,150,'#ff9a4a',.55);lamp1(-150,-240,210,'#8fa6ff',.55)},
      glowing(){shine(g,'#ff9a3c',206,-50,60+8*wob(t,3),.45)}})}},
    {s:'두 번째 등불이 돌아왔어요. 그런데 그림자의 얼굴을 본 사람이 아무도 없대요.',d:7.5,cue:AHOMECUE,go(t,w){const k=keeperOf(2),day=span(t,2.7,4.4);aHome(t,w,{z:2,i:1,k,kx:214,ks:.92,sx:-56,cam:[[0,0,-4,1.12],[2.6,-30,-34,1.1],[7.5,-26,0,1]],a0:'#332d54',a1:'#b9a8c0',back:{ox:1200,orbX:-.3,orbY:20},near:{top:0},kids:{x:-300},wall(){aHouse(-440,.86,0,day,t);aHouse(420,.9,1,day,t,-1)}})}}]};
/* 버섯 집 안: 둥근 창(-150,-240, 반지름 118)만 뚫려 있어요 */
const aRoom=()=>cinePic('aroom',1400,680,(q,c)=>{q.translate(700,600);const L='#0e081e',r=rngOf(5);/* 창문 자리는 처음부터 비워 두고 칠해요 */const W0='M-700 -600H700V80H-700ZM-34 -240A116 116 0 1 0 -266 -240A116 116 0 1 0 -34 -240Z';ink(q,W0,grad(q,-600,80,'#3a2c60','#6a5490','#33265a'));q.save();q.clip(new Path2D(W0));for(let i=0;i<60;i++){const x=-680+r()*1360,y=-560+r()*560;ink(q,`M${x} ${y}q${20+r()*30} -9 ${50+r()*50} 0`,null,r()<.5?'#2a1d4a99':'#a892d044',2+r()*2)}
  for(let i=-7;i<=7;i++)ink(q,`M${i*96} -600Q${i*80} -470 ${i*92} -420`,null,'#2a1d4a',12);q.restore();
  /* 선반과 찻잔, 의자 */
  ink(q,'M330 -330H600V-312H330Z',grad(q,-330,-312,'#a87a5c','#5c3c38'),L,3);for(const[x,h,a,b]of[[362,44,'#8f9fe0','#4a4c9c'],[404,60,'#d9a8d8','#8a4aa0'],[452,36,'#ffd98a','#b8743a'],[506,52,'#9fd8d0','#3f7a80'],[556,40,'#c0a8e8','#6a4ab0']])ink(q,`M${x-14} -331V${-331-h*.7}Q${x} ${-331-h} ${x+14} ${-331-h*.7}V-331Z`,grad(q,-331-h,-331,a,b),L,2.2);
  ink(q,'M-560 70V-90Q-556 -190 -480 -194Q-404 -190 -400 -90V70Z',grad(q,-194,70,'#8a5a48','#4a2c34'),L,4);ink(q,'M-548 -40H-412M-480 -190V66',null,'#2a1620',4);oval(q,-420,-60,6,6,'#e8c27a');
  ink(q,'M-700 30H700V80H-700Z',grad(q,30,80,'#5a4478','#1c1234'),L,3);for(let i=0;i<14;i++)ink(q,`M${-690+i*104} 32v46`,null,'#20143a',3);
  for(const[c,l,R]of[[L,32,128],['#a4785e',24,128],['#d8a884',4,119]]){q.strokeStyle=c;q.lineWidth=l;q.beginPath();q.arc(-150,-240,R,0,TAU);q.stroke()}for(let i=0;i<20;i++){const a=i/20*TAU;ink(q,`M${-150+Math.cos(a)*121} ${-240+Math.sin(a)*121}L${-150+Math.cos(a)*138} ${-240+Math.sin(a)*138}`,null,'#4a2c30',3)}
  ink(q,'M-150 -356V-124M-266 -240H-34',null,L,13);ink(q,'M-150 -356V-124M-266 -240H-34',null,'#8a604e',8);
  for(const s of[-1,1])ink(q,`M${-150+s*176} -400Q${-150+s*120} -300 ${-150+s*196} -92L${-150+s*250} -92Q${-150+s*240} -300 ${-150+s*236} -400Z`,grad(q,-400,-92,'#7a3f8e','#3f2060'),L,3);ink(q,'M-412 -404H112V-388H-412Z','#c99a52',L,2.4);relief(c,c.width/1400,{gray:.14})},1);

/* ----- 4 안개 호수 ----- */
/* 호수의 먼 배경: 큰 달과 물에 잠긴 마을. n=그릴 층 수, 갈대 층은 빼요 */
function aLake(t,o={}){const w=CN.w,Z=SCENE[4],O=orbArt[4],s=o.moon??1.5,mx=(o.mx??.12)*w;g.drawImage(skyNow(),0,0,w,640);lay(.05,()=>{const y=-300+(o.my||0);shine(g,'#eaf5ff',mx,y,470*s/1.5,.6);if(O)g.drawImage(O,mx-O.width*s/2,y-O.height*s/2,O.width*s,O.height*s)});
  for(let i=0;i<(o.far??3);i++){const im=backNow(i),f=backs[i][1],ox=o.ox||0;lay(f,k=>{const W2=w/2/k+4,L=CN.x*f-W2,R1=CN.x*f+W2;let x=Math.floor((L-ox*f)/LW)*LW+ox*f;for(;x<R1;x+=LW)g.drawImage(im,x,-BASE-(1-f)*18-(o.up||0)*(1-f),LW,LH)});const a=[.3,.24,.14][i]*(o.fog??1);g.globalAlpha=a;const m=g.createLinearGradient(0,200,0,440);m.addColorStop(0,Z.fog+'00');m.addColorStop(1,Z.fog);g.fillStyle=m;g.fillRect(0,200,w,300);g.globalAlpha=1}}
/* 하늘의 달이 화면의 어디에 보이는지. 물 위의 달빛 길이 그 아래로 나요 */
const aMoonX=f=>CN.w/2+(f*CN.w-CN.x*.05)*(1+(CN.k-1)*lerp(.25,1,.05));
/* 물: 지금까지 그린 것을 작은 그림에 한 번 옮겨 담고, 가로줄마다 조금씩 흔들어 거꾸로 펼쳐요. y0=물낯(세상 자리) */
const aSeaY=(y0=0)=>CP+(y0+CG-CP-CN.y)*CN.k;
function aSea(t,o={}){const Y=aSeaY(o.y||0),w=CN.w,k=cv.height/640,H=Math.max(0,640-BAR1-Y)+4;if(H<=4)return;const pad=cineArt.amir??=mk(8,8),pw=Math.ceil(cv.width*.4),ph=Math.ceil(300*k*.4);if(pad.width!==pw||pad.height!==ph){pad.width=pw;pad.height=ph}
  const q=pad.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='copy';q.drawImage(cv,0,(Y-300)*k,cv.width,300*k,0,0,pw,ph);q.globalCompositeOperation='source-over';
  g.save();g.setTransform(k,0,0,k,0,0);const d=g.createLinearGradient(0,Y,0,Y+Math.max(H,120));d.addColorStop(0,'#5f8c9c');d.addColorStop(.3,'#234a5e');d.addColorStop(1,'#07161f');g.fillStyle=d;g.fillRect(-9,Y,w+18,H+2);
  const N=trim?10:18,a=o.mir??.62;for(let i=0;i<N;i++){const y=i/N*H,h=H/N+.6,sy=300-(y+h)*1.02;if(sy<0)break;const off=wob(t,1.6,i*.9)*(1+i*.4);g.globalAlpha=a*(1-.9*i/N);g.save();g.translate(0,Y+y+h);g.scale(1,-1);g.drawImage(pad,0,sy/300*ph,pw,Math.max(1,h/300*ph),off-4,0,w+8,h);g.restore()}
  /* 물결과 달빛 길 */
  g.globalAlpha=1;g.globalCompositeOperation='lighter';const mx=o.mx;for(let i=0;i<(trim?16:30);i++){const u=((i*.618)%1),y=Y+3+u*u*H,l=(10+u*60)*(.6+(i*.37%1)),x=((i*.381*w+wob(t,.4,i)*16-CN.x*CN.k*(.6+u*.4))%w+w)%w;g.globalAlpha=(.1+.12*(1+wob(t,1.3,i*2)))*(.5+u*.5);oval(g,x,y,l,.7+u*1.1,'#cfe9f2');if(mx!=null){const X=mx+wob(t,2.1,i*1.7)*(4+u*20),p=.5+.5*wob(t,2.6,i*2.3);g.globalAlpha=(calm?.4:.16+.5*p)*(1-u*.45);oval(g,X,y,(14+u*56)*(.4+(i*.53%1)*.7),.9+u*2,'#f2fbff')}}
  g.globalCompositeOperation='source-over';g.globalAlpha=.75;oval(g,w/2,Y,w*.7,1.2,'#e6f6fa');g.restore();g.globalAlpha=1}
/* 물둘레: 가운데에서 퍼지는 고리들 */
const aRing=(x,y,u,r=150,a=1,c='#dff2fa')=>{for(const d of[0,.18,.36]){const v=clamp(u*1.36-d,0,1);if(v<=0||v>=1)continue;g.globalAlpha=(1-v)*.8*a;g.strokeStyle=c;g.lineWidth=2.4*(1-v)+.6;g.beginPath();g.ellipse(x,y,8+r*v,(8+r*v)*.2,0,0,TAU);g.stroke()}g.globalAlpha=1};
/* 나루: 물 위로 뻗은 널. 윗면은 -34, 왼쪽은 끝없이 뭍에 이어져요. 오른쪽 끝이 x=0 */
const aPierArt=art2(760,150,740,58,q=>{const L='#0d1820',r=rngOf(3);for(let i=0;i<9;i++){const x=-18-i*84,h=46+r()*14;ink(q,`M${x-9} 84L${x-8} ${-34-h*(i%3===0?.62:.1)}H${x+8}L${x+9} 84Z`,grad(q,-80,80,'#a8927a','#5f5148','#1a2830'),L,2.6);oval(q,x,-34-h*(i%3===0?.62:.1),8,3,'#cdbb9a');ink(q,`M${x-9} -8q9 6 18 0M${x-9} -3q9 6 18 0`,null,'#c7b38a',2.4)}
  ink(q,'M-740 -24H2V-14H-740Z','#4a3f3a',L,2.4);let x=4;while(x>-740){const l=26+r()*16,y=(r()-.5)*3;ink(q,`M${x-l+2} ${-36+y}H${x}V${-20+y}H${x-l+2}Z`,grad(q,-37,-20,'#b8a184','#7a6856','#4a403c'),L,2);ink(q,`M${x-l+6} ${-30+y}h${l*.55}`,null,'#3c343066',1.6);x-=l}
  for(const x of[-120,-330,-560])for(let j=0;j<3;j++)ink(q,`M${x+j*9} -18q${j*3-4} 18 ${j*2-3} ${26+j*8}`,null,j%2?'#4f8078':'#76a596',2.6)});
const aPier=(x,s=1)=>{g.save();g.translate(x,0);g.scale(s,s);put2(aPierArt);g.restore()},ADECK=-36;
const aLot=(x,y,s,f=1)=>{g.save();g.translate(x,y);g.scale(s*f,s);put2(PROPS[4][1]);g.restore()};
/* 물에 비친 등불. 물 위에는 없어요 */
const aSunk=(x,y,s,t,a=1)=>{g.save();g.globalAlpha=a;for(let i=0;i<3;i++)shine(g,'#ffb04a',x+wob(t,1.7,i)*5,y+i*9*s,(110-i*22)*s,.42*a);g.translate(x,y);g.transform(1,0,wob(t,1.5)*.09,-.86,wob(t,2.2)*3,0);g.scale(s,s);g.globalAlpha=.86*a;g.translate(0,-70);put2(greatArt);shine(g,'#ffd98a',0,74,60,.7*a);g.restore();for(let i=0;i<5;i++){g.globalAlpha=.5*a;oval(g,x+wob(t,2,i*2)*10,y-46*s+i*24*s,(30+i*3)*s,1.3,'#eaf6fa')}g.globalAlpha=1;lamp1(x,y,250*s,'#ffb85e',.85*a)};
/* 물속: 깊이 갈수록 어두운 초록, 위에서 내려오는 빛줄기, 물풀 */
const aWeed=()=>cinePic('aweed',1400,420,(q,c)=>{const r=rngOf(14);q.translate(700,400);ink(q,'M-700 30V-40Q-540 -96 -380 -52T-80 -46Q120 -90 300 -44T700 -70V30Z',grad(q,-90,20,'#1d4a56','#071c26'));for(let i=0;i<34;i++){const x=-690+i*41+r()*24,h=90+r()*250*(Math.abs(x)>240?1:.35),l=(r()-.5)*60;ink(q,`M${x-7} -30C${x-20+l*.3} ${-h*.4} ${x+20+l*.5} ${-h*.7} ${x+l} ${-h}C${x+34+l*.5} ${-h*.7} ${x+2+l*.3} ${-h*.4} ${x+9} -30Z`,i%3?'#123c46':'#1d5a5c')}
  /* 가라앉은 배와 돌기둥 */
  ink(q,'M-470 -50Q-440 -8 -340 -14Q-250 -20 -222 -86L-240 -86Q-300 -54 -360 -54T-456 -72Z',grad(q,-90,-10,'#3f6a70','#12323e'),'#06161e',3);ink(q,'M-350 -54L-330 -170',null,'#2c5660',9);for(const[x,h]of[[360,150],[430,96]])ink(q,`M${x-20} -40L${x-16} ${-h}H${x+18}L${x+22} -40Z`,grad(q,-h,-40,'#4a8288','#163a46'),'#06161e',3);brush(q,c.width,c.height,.7,.5)},.8);
function aDeep(t,o={}){const w=CN.w,d=g.createLinearGradient(0,0,0,600);d.addColorStop(0,'#5fa8ac');d.addColorStop(.3,'#256a78');d.addColorStop(1,'#061a26');g.fillStyle=d;g.fillRect(-9,0,w+18,640);rays(t,1.3,'rgb(200,246,240)','rgba(200,246,240,0)',-60,6);lay(.6,()=>{g.globalAlpha=.6;g.drawImage(aWeed(),-820,-372,1640,440);g.globalAlpha=1})}
const aBubbles=(t,x,y,w,h,n=16)=>{for(let i=0;i<n;i++){const u=calm?(i*.37)%1:(t*(.1+i%4*.03)+i*.37)%1,X=x+((i*.618)%1-.5)*w+wob(t,1.6,i)*8,Y=y-u*h,R=2+(i%5)*1.5;g.globalAlpha=.7*Math.sin(u*Math.PI);g.strokeStyle='#dff6f6';g.lineWidth=1.3;g.beginPath();g.arc(X,Y,R,0,TAU);g.stroke();oval(g,X-R*.35,Y-R*.35,R*.25,R*.25,'#ffffff')}g.globalAlpha=1};

ROAD[4]={
  in:[{s:'세 번째 등불은 안개 호수에 있어요. 물 위에는 없는데, 물속에서 불빛이 흔들려요.',d:7.5,cue:[[.4,'gate',.4],[1.2,'chime',1],[3.4,'dew',.4],[4.2,'dew',.5]],go(t,w){const v=span(t,.2,4);shot(t,w,{z:4,cam:[[0,-120,60,1.06],[7.5,70,106,1.18]],amb:'#7d949e',back(){aLake(t,{ox:300,mx:.2,my:40})},floor:0,near:{low:0},
      main(){aLot(420,40,1,-1);aPier(-40);kids(lerp(-470,-196,v),t,{walk:v<1&&t<4?1:0,s:1.02,gap:62,y:()=>ADECK});aSea(t,{mx:aMoonX(.2)});aSunk(170,84,.86,t,span(t,.4,1.6));aRing(170,60,calm?.4:(t*.3)%1,170)},over(){chapter(t,4)}})}},
    {s:'등불지기가 등불을 안고 물 밑으로 내려가 버린 거예요.',d:6.5,cue:[[.3,'w_sink',.5],[2.6,'a_deep',.4]],go(t,w){const u=span(t,0,4.4);shot(t,w,{z:4,cam:[[0,-40,-190,1],[4,20,-20,1.12],[6.5,30,-16,1.2]],amb:tone('#9fc0c4','#5f8790',u),floor:0,near:0,dust:{n:26,c:['#cfeeee','#9fd8dc'],v:-.6},back(){aDeep(t)},
      mid(){const L=CN.w/2/CN.k+60;for(const x of[-700])g.drawImage(aWeed(),x,-396,1400,420);const d=g.createLinearGradient(0,-60,0,30);d.addColorStop(0,'#04121a00');d.addColorStop(1,'#04121a');g.fillStyle=d;g.fillRect(CN.x-L,-60,L*2,400)},
      main(){const y=lerp(-250,-34,span(t,0,4.6)),x=lerp(110,30,span(t,0,4.6)),s=1.16;g.save();g.translate(x,y);g.rotate(-.16*(1-u));g.translate(-x,-y);keep1('angler',x,t,{f:1,s,y,air:1,lit:.4});g.restore();great(x+50,y-64,.56,.9,t,{rot:.1*wob(t,1.2)});lamp1(x+50,y-26,300,'#ffb85e',.6)},
      glowing(){aBubbles(t,40,0,420,330,20);sparkLine(110,-300,60,-80,(t*.2)%1,t,{n:10,w:40,h:0,s:.7})}})}},
    {s:'물가에는 누가 앉았던 자국이 있어요. 또 그 작은 발자국이에요.',d:6.5,cue:[[1.2,'chime',3],[3,'dew',.4]],go(t,w){shot(t,w,{z:4,cam:[[0,-150,0,1.2],[6.5,56,14,1.5]],amb:'#8199a4',back(){aLake(t,{ox:900,mx:-.16,my:36})},near:{low:0},
      mid(){},floor:1,main(){aLot(316,6,1.05);aLot(-20,2,.5);/* 눌린 풀자리 */g.save();g.translate(122,10);put2(aSeat);g.restore();steps(-190,84,9,t+.6,{v:3.4,y:12,s:.86});kids(-196,t,{n:3,s:1.06,gap:66,f:1});const L=CREW()[4];g.save();g.translate(228,4);g.scale(-1.06,1.06);hero(g,{seed:9,vx:0,vy:0,f:1,g:true,walk:0,...L},t);g.restore();lamp1(228,-50,110,COLORS[L.c],.55);lamp1(122,0,150,'#9fb0ff',.75)},
      glowing(){shine(g,'#7f8dff',122,4,72+8*wob(t,2),.34)}})}}],
  note:[{who:'쪽지',s:'물속 불을 만져 봤어요. 하나도 안 따뜻했어요.',d:6,cue:[[.3,'cards',.5],[2,'dew',.5]],go(t,w){shot(t,w,{z:4,cam:[[0,-10,70,1],[6,14,60,1.08]],amb:'#7b929c',back(){aLake(t,{ox:300,mx:-.3,my:40})},floor:0,near:{low:0},
      main(){aSea(t,{mx:aMoonX(-.3)});aSunk(0,118,.7,t,.9);aRing(0,96,(calm?.4:t*.28)%1,240);note(0,-96,1.08,t)},glowing(){for(let i=0;i<6;i++){const u=calm?.5:(t*.4+i*.31)%1;g.globalAlpha=Math.sin(u*Math.PI)*.9;oval(g,-130+i*52,10+u*70,2.8,4.4,'#e6f6fa');g.globalAlpha=1}}})}},
    {s:'그림자는 등불이 따뜻한지 궁금했나 봐요.',d:6.5,cue:[[1.4,'dew',.5],[3.6,'dew',.5]],go(t,w){shot(t,w,{z:4,cam:[[0,30,40,1.12],[6.5,0,84,1.1]],amb:'#768d9a',back(){aLake(t,{ox:300,mx:-.12,my:56,moon:1.7})},floor:0,near:{low:0},
      main(){aPier(-20,1);shade(-128,ADECK+4,250,t,{a:1,eye:.75,look:1});aSea(t,{mx:aMoonX(-.12)});aSunk(110,86,.8,t,1);aRing(96,56,(calm?.4:t*.3)%1,190);aLot(404,44,1,-1)}})}}],
  free:[{who:nameOf(4),s:'그 애는 밤새 물가에 앉아서, 물에 비친 불빛만 보고 있었어.',d:6.5,cue:[[.4,'a_breach',.4],[2.2,'chime',1]],go(t,w){const u=span(t,0,1.6);shot(t,w,{z:4,cam:[[0,40,40,1.08],[6.5,84,34,1.36]],amb:tone('#5f7680','#93a8ae',span(t,.5,2.8)),back(){aLake(t,{ox:300,mx:.02,my:36})},floor:0,near:{low:0},
      main(){aPier(-60);kids(-226,t,{n:5,s:1,gap:60,y:()=>ADECK});const y=lerp(150,34,u)+wob(t,1.2)*3;keep1('angler',178,t,{f:-1,s:1.12,y,air:1,lit:.8});great(178-96*1.12,y-190*1.12+22,.3,.8,t);aSea(t,{y:0,mx:aMoonX(.02),mir:.7});aRing(178,10,clamp(t/2.6,0,1),320);aRing(178,8,(calm?.3:t*.3)%1,230,.6);lamp1(120,-120,240,'#ffcf8a',.6)}})}},
    {s:"'그 애'라니요? 커다란 그림자가 아니고요?",d:5,cue:[[.4,'jump',.5],[.8,'chime',4]],go(t,w){const hop=x=>ADECK-24*Math.max(0,Math.sin(clamp((t-.3-(x+400)*.0006)/.42,0,1)*Math.PI));shot(t,w,{z:4,cam:[[0,-150,faceY(84,1.7),1.7],[5,-130,faceY(80,1.95),1.95]],amb:'#8fa4ac',back(){aLake(t,{ox:300,mx:-.2,my:60})},floor:0,near:{low:0},
      main(){aPier(150);kids(-140,t,{n:6,s:1.12,gap:60,f:1,y:hop});aSea(t);lamp1(-140,-80,300,'#ffdfa8',.5)}})}},
    {who:nameOf(4),s:'그림자야 집채만 했지. 하지만 물에 비친 건 아주 작은 아이였단다.',d:8,cue:[[.2,'dim',.4],[3,'dew',.7],[3.5,'chime',2],[4,'chime',3],[4.6,'chime',5]],go(t,w){const u=span(t,3,4.6),e=span(t,3.6,5);shot(t,w,{z:4,cam:[[0,0,-58,1.12],[2.2,0,-20,1.08],[4.8,0,106,1.03],[8,0,108,1.09]],amb:tone('#74899a','#8b9fb0',u),edge:.8,back(){aLake(t,{ox:640,mx:0,my:64,moon:2.05,fog:.8})},floor:0,near:{low:0,top:0},dust:{n:26,c:['#cfe4ff','#fff2c4'],a:.7},
      main(){aLot(-330,30,1.1);aLot(344,34,1.02,-1);aPier(74);aSea(t,{mx:aMoonX(0),mir:.5});
        shade(0,ADECK+6,272,t,{a:1,eye:1-.3*u,look:0});
        /* 물속: 처음에는 커다란 그림자, 물둘레가 지나가면 작은 아이 */
        g.save();g.translate(0,2);g.scale(1,-1);if(u<1)shade(0,ADECK*.6,250,t,{a:.75*(1-u),eye:.6*(1-u)});g.restore();
        if(u>0){shine(g,'#bcd0ff',0,84,170*u,.5*u);g.save();g.translate(wob(t,1.7)*2.4,6);g.transform(1,0,wob(t,1.3)*.05,-1,0,0);kid(0,0,t,{s:1.5,a:u*.96,eye:1.05,look:0,up:-.4,arm:.12*(1+wob(t,1.1))});g.restore();lamp1(0,62,190,'#c3d0ff',.95*u);for(let i=0;i<6;i++){g.globalAlpha=.34*u;oval(g,wob(t,1.6,i*2)*7,20+i*17,34-i*2+wob(t,1.1,i)*8,1,'#eaf4ff')}g.globalAlpha=1}
        aRing(0,30,clamp((t-2.8)/2,0,1),330);aRing(0,40,clamp((t-5)/2.6,0,1),220,.6)},
      glowing(){if(e>0){g.save();g.globalCompositeOperation='lighter';shine(g,'#9fb2ff',0,64,120,.22*e);g.restore();for(let i=0;i<10;i++){const a=.5+.5*wob(t,2,i*1.9),x=Math.sin(i*2.7)*120,y=26+(i*.37%1)*90;glint(g,x,y,7*a*e)}}}})}},
    {s:'세 번째 등불이 돌아왔어요. 무서운 그림자의 주인은 작은 아이였어요.',d:7.5,cue:AHOMECUE,go(t,w){aHome(t,w,{z:4,i:2,k:'angler',kx:212,ky:32,ks:.94,air:1,sx:-96,sy:ADECK+4,ss:.9,cam:[[0,0,40,1.12],[2.6,-24,6,1.08],[7.5,-20,34,1.01]],a0:'#4f6672',a1:'#b4c0ba',back(){aLake(t,{ox:300,mx:.26,my:30})},floor:0,near:{low:0},kids:{x:-326,y:()=>ADECK},wall(){aPier(26)},tail(){aSea(t,{mx:aMoonX(.26),mir:.75});aRing(212,8,(calm?.3:t*.3)%1,240,.6)}})}}]};
/* 누가 앉았던 풀자리: 둥글게 눕고, 가운데가 옴폭해요 */
const aSeat=art2(170,60,85,32,q=>{oval(q,0,2,64,15,'#0b1c24cc');const r=rngOf(4);for(let i=0;i<60;i++){const a=r()*TAU,R=.72+r()*.3,x=Math.cos(a)*60*R,y=Math.sin(a)*14*R;ink(q,`M${x} ${y}q${Math.cos(a)*8} ${-5-r()*5} ${Math.cos(a)*(16+r()*8)} ${1+Math.sin(a)*4}`,null,['#8fb8a0','#5c8a80','#c9dcb8'][i%3],2.2)}oval(q,-2,2,40,8,'#27424c');shine(q,'#7f8dff',0,0,48,.4)});
