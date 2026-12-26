/* ===== 길 위의 이야기: 가시덤불 성(5)과 수정 동굴(6) =====
   성: 아무도 공격하지 않았는데 스스로 가시를 둘렀다 → 아이는 비를 맞으며 창문 틈의 불빛을 봤다 → 불을 꺼뜨린 것은 겁이었다
   동굴: 등불을 쪼개 숨겼다 → 아이의 벽화에는 모두가 함께 웃고 있다 → 아이가 바란 것은 옆자리였다 */
/* ----- 성의 소품: 굽이치는 큰 가시, 비 내리는 창가 ----- */
const bBramble=(i=0)=>cinePic('bbram'+i,420,520,(q,c,s)=>{const r=rngOf(40+i*7),P=[[[150,540],[110,420],[210,330],[150,220],[90,130],[170,50],[280,70],[290,140],[240,160]],[[240,540],[290,430],[190,340],[250,230],[330,170],[300,80],[210,50],[150,100],[180,150]],[[200,540],[170,440],[250,370],[230,290],[150,250],[130,180],[190,140],[240,170]]][i];
  stem(q,[[P[0][0]+70,540],[P[1][0]+90,440],[P[2][0]-60,380],[P[3][0]+50,300],[P[4][0]+60,240]],11,3,'#0e1410','#5d6440',thorns(q,'#0e1410',r,1));stem(q,P,21,5,BR.d,BR.l,thorns(q,BR.d,r,1.15));for(const j of[2,4,6])if(P[j])rose(q,P[j][0]+(r()-.5)*20,P[j][1]-14,1.5+r()*.5,r()*3);relief(c,s,{gray:.12,dark:'#7a8068',lit:'#e8dca0'})});
/* u=자란 정도 0~1: 땅속에서 밀려 올라와요 */
const bThornAt=(x,i,s,f,u,t)=>{if(u<=0)return;const c=bBramble(i);g.save();g.translate(x,10);g.scale(s*f,s);g.rotate(wob(t,.7,i+x)*.012);g.drawImage(c,-200,-510*u,420,520);g.restore()};
/* 성벽과 불 켜진 창. 창의 가운데는 (770,-250), 창턱은 -132 */
const bWall=()=>cinePic('bwall',1500,600,(q,c,s)=>{const r=rngOf(8),st=grad(q,0,580,'#4d5444','#646a52','#3a4234');q.fillStyle=st;q.fillRect(0,0,1500,590);
  for(let y=0,j=0;y<590;y+=38,j++)for(let x=-(j%2)*46;x<1500;x+=92){const w=92+(r()-.5)*8,v=r();q.globalAlpha=.5;q.fillStyle=v<.3?'#3b4235':v<.6?'#747a5e':'#575d49';q.fillRect(x+2,y+2,w-5,33);q.globalAlpha=1;ink(q,`M${x+1} ${y+36}H${x+w-2}V${y+3}`,null,'#1d2219',2.6);ink(q,`M${x+3} ${y+33}V${y+3}H${x+w-6}`,null,'#a3a47a66',1.2)}
  const X=770,Y=458,W2=104,H=300;lancet(q,X,Y+14,W2+34,H+48,'#22281e');lancet(q,X,Y+10,W2+26,H+38,'#8d8c6c');for(let i=0;i<11;i++){const a=Math.PI*(i/10);ink(q,`M${X+Math.cos(a)*(W2+2)} ${Y-H*.55-Math.sin(a)*H*.42}L${X+Math.cos(a)*(W2+24)} ${Y-H*.55-Math.sin(a)*(H*.42+26)}`,null,'#3a402f',2.4)}
  lancet(q,X,Y,W2,H,'#120d08');q.save();q.beginPath();q.rect(X-W2-4,Y-H,W2*2+8,H);q.clip();const d=q.createRadialGradient(X+14,Y-120,6,X,Y-130,190);d.addColorStop(0,'#fff0b4');d.addColorStop(.3,'#ffc25e');d.addColorStop(.7,'#c06a2a');d.addColorStop(1,'#5a2a16');lancet(q,X,Y-2,W2-7,H-10,d);
  /* 방 안: 촛대와 의자, 커튼 */
  ink(q,`M${X+34} ${Y}V${Y-74}M${X+12} ${Y-60}Q${X+34} ${Y-46} ${X+56} ${Y-60}`,null,'#3a1a10',6);for(const[a,b]of[[12,-62],[34,-76],[56,-62]]){ink(q,`M${X+a-4} ${Y+b}v-20h8v20Z`,'#f7e2b4');shine(q,'#fff3c0',X+a,Y+b-30,34,1);ink(q,`M${X+a} ${Y+b-20}q-6 -10 0 -20q6 10 0 20Z`,'#fffbe0')}
  ink(q,`M${X-60} ${Y}V${Y-96}Q${X-46} ${Y-112} ${X-32} ${Y-96}V${Y-40}H${X-4}V${Y}Z`,'#4a2012');
  for(const e of[-1,1])ink(q,`M${X+e*W2} ${Y-H}Q${X+e*(W2-44)} ${Y-170} ${X+e*(W2-24)} ${Y}H${X+e*(W2+6)}V${Y-H}Z`,'#6a2a1eDD');q.restore();
  ink(q,`M${X} ${Y}V${Y-H+4}M${X-W2} ${Y-86}H${X+W2}M${X-W2+4} ${Y-172}H${X+W2-4}`,null,'#1a140e',8);ink(q,`M${X-2} ${Y}V${Y-H+4}M${X-W2} ${Y-88}H${X+W2}`,null,'#a9824a88',1.8);
  ink(q,`M${X-W2-44} ${Y-4}H${X+W2+44}L${X+W2+34} ${Y+26}H${X-W2-34}Z`,grad(q,Y-4,Y+26,'#c0bb92','#6c7056','#3a4030'),'#171b13',3);
  for(const[P,w]of[[[[1040,600],[1010,480],[930,420],[925,300],[960,200],[900,110],[800,70],[700,90]],13],[[[470,600],[520,470],[450,360],[520,240],[600,190],[610,110]],11],[[[1180,600],[1240,440],[1170,300],[1250,160],[1200,-20]],16],[[[250,600],[200,430],[290,300],[220,140],[300,-20]],17]])stem(q,P,w,3.4,BR.d,BR.l,thorns(q,BR.d,r,1.1));for(const[x,y]of[[930,410],[945,214],[806,72],[520,470],[548,222],[1170,300],[290,300]])rose(q,x,y,1.5,r()*3);
  relief(c,s,{gray:.14,dark:'#7d846f',brush:.9})},1.1);
/* 아이가 올라선 돌 */
const bBlock=art2(170,70,85,58,q=>{ink(q,'M-70 6L-74 -26 -58 -36 62 -38 74 -28 70 8Z',grad(q,-38,8,'#a7a684','#6d7258','#363c2e'),'#12160f',2.6);ink(q,'M-70 -26L70 -28M-20 -26v30M34 -27v32',null,'#23291e',2.4);mossOn(q,-34,-34,26);mossOn(q,40,-36,18)});
/* 빗줄기: 화면에 그려요 */
function bRain(t,a=1){const w=CN.w,T=calm?0:t;g.save();g.lineCap='round';g.strokeStyle='#cfe2f2';for(let i=0;i<90;i++){const z=.5+(i*.618%1),x=((i*.381*w*1.3-T*90*z)%(w+80)+w+80)%(w+80)-40,y=((i*.733*640+T*760*z)%640+640)%640;g.globalAlpha=a*(.2+.3*(z-.5));g.lineWidth=.8+z*.7;g.beginPath();g.moveTo(x,y);g.lineTo(x-5*z,y+34*z);g.stroke()}g.restore()}
/* 바닥에 튀는 빗방울 */
function bSplash(t,x0,x1,y,n=16,a=.7){for(let i=0;i<n;i++){const v=((calm?.4:t*1.9)+i*.618)%1,k=calm?0:Math.floor(t*1.9+i*.618),x=lerp(x0,x1,(i*.37+k*.23)%1);g.globalAlpha=(1-v)*a;g.strokeStyle='#d9e8f2';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y+(i%4)*3,3+13*v,1+2.6*v,0,0,TAU);g.stroke()}g.globalAlpha=1}
/* 성 안의 넓은 방: 장미창과 왕좌 */
const bHall=(a=1)=>{setArena('knight');const z=.92;g.save();g.globalAlpha=a;g.drawImage(arena.c,-AW/2*z,6-(AH-14)*z,AW*z,AH*z);g.restore()};

ROAD[5]={
  in:[
    {s:'네 번째 등불은 가시덤불 성에 있어요. 성은 온통 가시로 뒤덮였어요.',d:6.5,cue:[[.4,'gate',.45],[2.2,'creak',.4]],go(t,w){shot(t,w,{z:5,cam:[[0,-150,0,1.06],[6.5,60,-8,1.14]],amb:tone('#59604e','#7f8468',span(t,0,5)),back:{ox:330,ray:.8,fog:1.2},
      main(){bThornAt(-440,0,.9,1,1,t);bThornAt(470,1,.98,-1,1,t);kids(-250+t*30,t,{walk:1,s:.98,gap:72});g.save();g.translate(330,2);put2(PROPS[5][0]);PROPGLOW[5]({x:3},t,1);g.restore();lamp1(380,-216,170,'#ffcf6a',.8);lamp1(150,-330,420,'#d9cc8a',.45)},
      over(){chapter(t,5)}})}},
    {s:'이 성을 공격한 사람은 아무도 없대요. 겁이 나서 스스로 두른 가시예요.',d:7,cue:[[.9,'a_bramble',.45],[2.1,'creak',.5],[3.2,'a_bramble',.4],[4.6,'thump',.5]],go(t,w){const U=(a,b)=>{const u=span(t,a,b);return u};shot(t,w,{z:5,cam:[[0,0,0,1.02],[7,0,faceY(140,1.42),1.42]],amb:tone('#7d8064','#2f3529',U(1,5.2)),back:{ox:900,ray:.6*(1-U(1,4)),fog:.9},
      mid(){bHall(.92);bThornAt(-250,2,.86,1,U(1.6,3.8),t);bThornAt(260,0,.8,-1,U(2,4.2),t)},
      main(){keep1('knight',0,t,{s:1.12,f:1,act:'guardup',p:.3+.6*U(1.2,3),lit:.7-.25*U(3,5.5),dark:.12*U(3.5,6)});lamp1(0,-140,150+10*wob(t,3),'#ffb45a',.8);bThornAt(-205,1,.78,1,U(.8,3.4),t);bThornAt(205,1,.8,-1,U(1.2,3.8),t);bThornAt(-400,0,.95,1,U(2.4,5),t);bThornAt(410,0,1,-1,U(2.8,5.4),t)},
      glowing(){shine(g,'#ffb45a',0,-139,54+6*wob(t,3),.5)},near:{ox:300}})}}],
  note:[
    {who:'쪽지',s:'가시에 긁혔지만 괜찮아요. 창문으로 조금 봤어요.',d:6.5,cue:[[.2,'cards',.5],[1.2,'chime',2]],go(t,w){shot(t,w,{z:5,cam:[[0,-30,-6,1.06],[6.5,26,-34,1.24]],amb:'#4c5243',back:{ox:1200,ray:.5},
      mid(){bThornAt(-360,0,.95,1,1,t);bThornAt(370,1,.95,-1,1,t)},main(){kids(0,t,{n:4,s:.9,gap:112,f:1,a:.7,order:[2,0,1,3]})},
      glowing(){note(0,-232,.98,t);bThornAt(-245,2,.62,1,.86,t);bThornAt(262,2,.6,-1,.8,t);shine(g,'#ffe2a0',0,-232,260,.16)},near:{ox:120}})}},
    {s:'아이는 비를 맞으면서, 창문 틈으로 새는 불빛을 보고 있었어요.',d:7,cue:[[0,'soak',.35],[1.4,'chime',1],[3.2,'chime',3]],go(t,w){const u=span(t,1.2,3.6),fl=1+.05*wob(t,7)+.03*wob(t,11);shot(t,w,{z:5,cam:[[0,70,-34,1.06],[7,0,faceY(158,1.52),1.52]],amb:'#36435a',edge:.85,dust:0,
      back(){g.fillStyle='#10161c';g.fillRect(0,0,w,640)},mid(){g.drawImage(bWall(),-700,-590,1500,600)},
      main(){const X=70;g.save();g.translate(-62,4);put2(bBlock);g.restore();kid(-58,-32-3*u,t,{s:1.36,f:1,look:1,up:1.6*u,arm:.95,eye:1+.16*u});
        lamp1(X,-262,330*fl,'#ffb54e',1);lamp1(X,-250,170*fl,'#ffe2a0',.9);lamp1(-34,-128,190,'#ffc878',.95);lamp1(X-20,-10,250,'#ff9c40',.4)},
      glowing(){/* 창에서 비스듬히 새어 나오는 빛: 여러 겹을 조금씩 어긋나게 얹어 가장자리가 번져요 */g.save();g.globalCompositeOperation='lighter';const d=g.createLinearGradient(80,-270,-170,0);d.addColorStop(0,'#ffc868');d.addColorStop(.35,'#ffb650');d.addColorStop(1,'#ffb65000');g.fillStyle=d;for(let i=0;i<8;i++){const o=i*13;g.globalAlpha=.05*fl;g.beginPath();g.moveTo(-44-o*.3,-250-o*.6);g.lineTo(-40-o*.2,-136);g.lineTo(174+o*.3,-136);g.lineTo(110+o,14);g.lineTo(-210-o*1.4,14);g.fill()}shine(g,'#ffb54e',-30,-32-92,64,.42*fl);g.restore();bSplash(t,-420,430,6,20);bSplash(t+.3,-120,0,-34,4)},
      over(){bRain(t,1)},near:{top:0,ox:500}})}}],
  free:[
    {who:nameOf(5),s:'불을 지키려고 문을 닫았다. 그런데 닫고 나니 성 안이 더 어두워졌지.',d:7,cue:[[.5,'gate',.4],[2.2,'dim',.5]],go(t,w){shot(t,w,{z:5,cam:[[0,-40,0,1.12],[7,-10,faceY(172,1.36),1.36]],amb:tone('#85876c','#4d5442',span(t,1,4)),back:{ox:900,ray:.5},
      mid(){bHall(.95);bThornAt(-380,0,.9,1,1,t);bThornAt(390,1,.95,-1,1,t)},main(){keep1('knight',-110,t,{s:1.1,f:1,lit:.62});kids(130,t,{n:4,s:.94,gap:66,f:-1});lamp1(-110,-140,170+8*wob(t,2.4),'#ffc46a',.85)},glowing(){shine(g,'#ffc46a',-110,-136,46+5*wob(t,2.4),.5)}})}},
    {who:nameOf(5),s:'불을 꺼뜨린 건 그 아이가 아니라, 겁먹은 나였다.',d:6.5,cue:[[1.4,'relit',.55],[2.4,'chime',1],[3,'chime',3]],go(t,w){const u=span(t,1.2,4.6),[hx,hy]=CHEST.knight,X=-60;shot(t,w,{z:5,cam:[[0,0,faceY(178,1.56),1.56],[6.5,10,faceY(165,1.36),1.36]],amb:tone('#4a5040','#8a8462',u),back:{ox:900,ray:.4},
      mid(){bHall(.95)},main(){keep1('knight',X,t,{s:1.1,f:1,lit:.6+.35*u});kids(170,t,{n:3,s:.98,gap:62,f:-1,lift:.8*u});great(lerp(X+hx,X+104,u),lerp(hy*1.1-28,-268,u),lerp(.26,.6,u),.6+.4*u,t)},
      glowing(){sparkLine(X,-140,X+104,-220,clamp((t-1)/3.6,0,1),t,{n:18,h:60,s:.9})}})}},
    {s:'네 번째 등불이 돌아왔어요. 숲을 어둡게 한 건 아이가 아니었어요.',d:7,cue:[[.5,'whoosh',.4],[2,'lit',.7],[2.1,'surge',.45],[2.6,'chime',2],[3,'chime',4]],go(t,w){const e=span(t,.3,1.9),L=span(t,1.7,3.6),X=-150,hx=X+HOOK[0],hy=HOOK[1]+6,x=lerp(150,hx,e),y=lerp(-150,hy,e)-120*Math.sin(e*Math.PI);shot(t,w,{z:5,cam:[[0,-60,-30,1.34],[2.4,-90,-20,1.28],[7,10,0,1.02]],amb:tone('#3c4234','#e4d9ac',L),back:{ox:330,ray:.3+1.3*L,fog:1},
      mid(){for(const[a,b,s,f]of[[-430,0,.95,1],[440,1,1,-1],[300,2,.8,-1]])bThornAt(a,b,s,f,1-.42*L,t)},
      main(){stand1(X,1,-1,t);keep1('knight',160,t,{s:1.02,f:-1,lit:.6+.4*L,lc:'#ffdca0'});kids(2,t,{n:3,s:.9,gap:62,f:-1,lift:L*(1-span(t,4.6,5.6))});g.save();g.translate(304,0);g.scale(-1,1);hero(g,{seed:4,vx:0,vy:0,f:1,g:true,walk:0,...CREW()[4]},t);g.restore();lamp1(304,-50,110,'#ffd9a0',.5);great(x,y,lerp(.6,.92,e),.7+.3*L,t,{rot:e<1?.35*Math.sin(e*Math.PI):.12*Math.sin((t-1.9)*4)*Math.exp(-(t-1.9)*.9)*(calm?0:1)});lamp1(60,-300,760*L,'#ffdc94',.55*L)},
      glowing(){sparkLine(150,-150,hx,hy+60,clamp((t-.2)/2,0,1),t,{n:18,h:130});bBurst(hx,hy+64,(t-1.9)/1.1);for(let i=0;i<10;i++){const v=((calm?.4:t*.09)+i*.1)%1;g.globalAlpha=L*Math.sin(v*Math.PI);rose(g,-420+i*94+Math.sin(v*7+i)*24,-300+v*290,.7,v*5+i)}g.globalAlpha=1},
      over(){g.globalAlpha=span(t,1.4,2.2);lampRow(w/2,BAR0+34,3,span(t,2.1,3),t);g.globalAlpha=1},near:{ox:300}})}}]};

/* ----- 동굴의 소품: 빛을 가둔 수정, 등불 조각, 아이의 벽화 ----- */
const bCrys=i=>cinePic('bcrys'+i,300,320,(q,c,s)=>{const r=rngOf(60+i*9);cluster(q,150,306,[270,220,190][i],r,ICEC.mid,[7,6,8][i]);if(i<2)cluster(q,[86,214][i],310,110,r,ICEC.pink,3);relief(c,s,{gray:.04,dark:'#6a76a8',lit:'#e6ffff',brush:.4})});
/* 수정과 그 속에 갇힌 빛. a=빛의 세기 */
const bCrysAt=(x,i,s,f,a,t,p=0)=>{g.save();g.translate(x,8);g.scale(s*f,s);g.drawImage(bCrys(i),-150,-306,300,320);g.restore();if(a>0){const y=-[118,98,84][i]*s,k=1+.12*wob(t,2.6,p);shine(g,'#ffb84a',x,y,56*s*k,.95*a);g.save();g.globalAlpha=.55*a;g.translate(x,y);g.scale(s*.5,s*.5);g.rotate(.2);put2(bShard);g.restore();lamp1(x,y,140*s*k,'#ffc05a',.85*a)}};
/* 쪼개진 등불 조각 */
const bShard=art2(60,80,30,40,q=>{ink(q,'M-14 -8L-4 -34 12 -20 18 6 4 34 -12 18Z',grad(q,-34,34,'#fff6cc','#ffc75e','#d97a2a'),'#6a3414',2);ink(q,'M-4 -34L2 0 4 34M2 0L18 6M2 0L-14 -8',null,'#fff8dc',2);ink(q,'M-14 -8L-4 -34',null,'#d9a650',4)},0);
/* 벽화: 아이가 손가락으로 그린 그림. 가운데 왼쪽에 등불과 아이, 둘레에 웃는 등불지기 여덟 */
const bMural=()=>cinePic('bmural',1500,600,(q,c,s)=>{const r=rngOf(21);q.fillStyle=grad(q,0,600,'#2a3f6c','#40639a','#1c2c56');q.fillRect(0,0,1500,600);
  for(let i=0;i<150;i++){const x=r()*1500,y=r()*600,a=30+r()*120;q.globalAlpha=.1+r()*.14;ink(q,`M${x} ${y}L${x+a} ${y-a*.3} ${x+a*1.3} ${y+a*.3} ${x+a*.5} ${y+a*.6}Z`,r()<.5?'#121e44':'#7fa6d0')}q.globalAlpha=1;
  for(let i=0;i<24;i++){let x=r()*1500,y=r()*600,d=`M${x} ${y}`;for(let j=0;j<5;j++){x+=(r()-.4)*70;y+=r()*46;d+=`L${x} ${y}`}ink(q,d,null,'#0d173a',2.4);ink(q,d,null,'#a9d0ee44',1)}
  relief(c,s,{gray:.06,dark:'#7f8cb8',brush:1});
  /* 물감 층: 따로 그려서 돌결이 비치게 얹어요 */
  const p=mk(c.width,c.height),z=p.getContext('2d');z.scale(s,s);z.lineCap=z.lineJoin='round';const W='#fdf3da',Y='#ffc24a',O='#f08a3c',B='#8fd0f0',G='#8fd68a',P='#c9a4f0',J='#0a0c22';
  /* 서툰 선: 조금씩 떨리게 두 번 그어요 */
  const soft=(P,shut)=>{const n=P.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];z.beginPath();if(shut){z.moveTo(...m(P[n-1],P[0]));for(let i=0;i<n;i++)z.quadraticCurveTo(...P[i],...m(P[i],P[(i+1)%n]));z.closePath()}else{z.moveTo(...P[0]);for(let i=1;i<n-1;i++)z.quadraticCurveTo(...P[i],...(i<n-2?m(P[i],P[i+1]):P[n-1]));if(n<3)z.lineTo(...P[1])}};
  const dense=(P,shut)=>P.flatMap(([x,y],i)=>{const q=P[i+1]||(shut?P[0]:null);if(!q)return[[x,y]];const L=Math.hypot(q[0]-x,q[1]-y);return L<34?[[x,y]]:[[x,y],[lerp(x,q[0],.12),lerp(y,q[1],.12)],[lerp(x,q[0],.5)+(r()-.5)*5,lerp(y,q[1],.5)+(r()-.5)*5],[lerp(x,q[0],.88),lerp(y,q[1],.88)]]});
  const li=(pts,col,wd=7,shut)=>{const D=dense(pts,shut);for(let k=0;k<3;k++){z.globalAlpha=[.8,.55,.4][k];z.strokeStyle=col;z.lineWidth=wd*[.8,.5,.3][k];soft(D.map(([x,y])=>[x+(r()-.5)*4+k*1.6-1.6,y+(r()-.5)*4]),shut);z.stroke()}z.globalAlpha=1};
  const ring1=(x,y,a,b,n=14)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*a,y+Math.sin(i/n*TAU)*b]),fill=(pts,col,al=.5)=>{z.globalAlpha=al;z.fillStyle=col;soft(dense(pts,1),1);z.fill();if(al<.9){/* 손가락으로 문지른 자국 */z.save();z.clip();const b=gwBox(pts.flat().join(' '));z.globalAlpha=al*.7;z.strokeStyle=col;z.lineWidth=5;for(let y=b[1]-20;y<b[3]+30;y+=9){z.beginPath();z.moveTo(b[0]-10,y+(r()-.5)*5);z.lineTo(b[2]+10,y-16+(r()-.5)*8);z.stroke()}z.restore()}z.globalAlpha=1};
  const blob=(x,y,a,b,col,wd)=>{const L=ring1(x,y,a,b);fill(L,col,.42);li(L,col,wd,1)};
  const grin=(x,y,k=1,col=W)=>{for(const e of[-1,1])oval(z,x+e*11*k,y,3.6*k,4.6*k,col);li([[x-13*k,y+13*k],[x-6*k,y+20*k],[x+6*k,y+20*k],[x+13*k,y+13*k]],col,4*k)};
  const at=(x,y,k,f)=>{z.save();z.translate(x,y);z.scale(k,k);f();z.restore()};
  /* 커다란 등불 */
  at(520,362,1.06,()=>{for(let i=0;i<13;i++){const a=i/13*TAU;li([[Math.cos(a)*92,8+Math.sin(a)*100],[Math.cos(a)*(118+i%2*16),8+Math.sin(a)*(126+i%2*16)]],i%2?Y:O,7)}fill([[-44,-40],[44,-40],[58,20],[34,72],[-34,72],[-58,20]],Y,.8);li([[-44,-40],[44,-40],[58,20],[34,72],[-34,72],[-58,20]],O,8,1);li([[-56,-42],[0,-76],[56,-42]],O,8);li([[0,-76],[0,-96]],O,7);fill([[0,-22],[20,20],[0,52],[-20,20]],'#fff8dc',.95);li([[0,-22],[20,20],[0,52],[-20,20]],O,5,1)});
  /* 까만 아이 */
  at(706,470,1.3,()=>{const L=[[-26,0],[-32,-26],[-26,-52],[-30,-78],[-14,-66],[14,-66],[30,-78],[26,-52],[32,-26],[26,0]];fill(L,J,.96);li(L,'#7f8dff',5,1);for(const[x,y]of[[-14,-12],[8,-20],[18,-8],[-4,-6]])oval(z,x,y,2.2,2.2,W);for(const e of[-1,1])oval(z,e*10,-46,4,5.4,W);li([[-9,-32],[-3,-27],[3,-27],[9,-32]],W,3.6);li([[-24,-26],[-50,-40]],'#7f8dff',7);li([[24,-26],[48,-42]],'#7f8dff',7);li([[-12,2],[-34,8]],'#7f8dff',8);li([[10,2],[32,8]],'#7f8dff',8)});
  /* 등불지기들: 나무, 버섯, 물고기, 기사, 거미, 곰, 나방, 사슴 */
  at(352,418,.98,()=>{li([[-24,60],[-26,-20],[26,-20],[24,60]],O,8);fill([[-24,60],[-26,-20],[26,-20],[24,60]],O,.4);blob(0,-60,64,40,G,8);grin(0,6);li([[26,8],[70,-10]],O,7)});
  at(222,330,.95,()=>{li([[-20,60],[-18,4],[18,4],[20,60]],W,7);fill([[-60,4],[-40,-46],[0,-62],[40,-46],[60,4]],P,.6);li([[-60,4],[-40,-46],[0,-62],[40,-46],[60,4]],P,8,1);for(const[x,y]of[[-24,-22],[8,-38],[30,-14]])oval(z,x,y,7,6,W);grin(0,22,.9)});
  at(362,262,.84,()=>{blob(0,0,60,36,B,8);li([[-58,0],[-92,-26],[-90,26]],B,8,1);li([[30,-34],[60,-70],[84,-56]],B,5);oval(z,86,-48,9,11,Y);grin(24,-6,.95)});
  at(846,398,1,()=>{li([[-24,70],[-26,-6],[26,-6],[24,70]],W,7,1);fill([[-24,70],[-26,-6],[26,-6],[24,70]],B,.35);blob(0,-36,26,28,W,7);li([[-16,-62],[-30,-92]],G,5);li([[14,-62],[26,-94]],G,5);grin(0,-38,.85);li([[-26,14],[-72,2]],W,7);li([[26,14],[60,26]],W,7)});
  at(980,446,.92,()=>{blob(0,0,46,34,P,8);for(const e of[-1,1])for(const[a,b]of[[70,-44],[88,-14],[84,22]])li([[e*34,b*.3],[e*a*.8,b-16],[e*a,48]],P,6);grin(0,-6)});
  at(1110,352,.92,()=>{blob(0,14,62,50,W,8);oval(z,-44,-36,14,14,W);oval(z,44,-36,14,14,W);grin(0,4,1.15,'#3a5a8a')});
  at(968,290,.9,()=>{for(const e of[-1,1]){fill([[0,0],[e*70,-54],[e*88,-6],[e*50,34]],Y,.5);li([[0,0],[e*70,-54],[e*88,-6],[e*50,34]],Y,8,1);oval(z,e*56,-14,9,9,W)}blob(0,4,20,34,O,7);grin(0,-6,.8)});
  at(760,262,.84,()=>{blob(0,30,44,26,O,8);li([[-28,54],[-30,92]],O,7);li([[26,54],[28,92]],O,7);li([[34,16],[56,-22]],O,9);blob(64,-32,22,18,O,7);li([[56,-50],[44,-88],[30,-78]],W,5);li([[72,-50],[86,-88],[100,-76]],W,5);grin(66,-38,.72)});
  /* 서로 잡은 손과 별 */
  for(let i=0;i<26;i++){const x=80+r()*1340,y=190+r()*70;li([[x-6,y],[x+6,y]],Y,3);li([[x,y-6],[x,y+6]],Y,3)}for(let i=0;i<7;i++)li([[140+i*190,556+(i%2)*9],[200+i*190,546+(i%3)*7],[290+i*190,556]],G,6);
  z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='destination-out';z.globalAlpha=.55;z.fillStyle=z.createPattern(GRAIN(),'repeat');z.fillRect(0,0,p.width,p.height);q.save();q.setTransform(1,0,0,1,0,0);q.globalAlpha=.94;q.drawImage(p,0,0);q.restore();freeArt(p)},1.15);
/* 벽화 앞의 한 컷: 아이의 자리가 가로 0에 오게 놓아요 */
const bMuralSet=()=>{g.drawImage(bMural(),-690,-596,1500,600)},bCaveBack=()=>{g.fillStyle='#060a1e';g.fillRect(0,0,CN.w,640)};
/* 등불이 켜지는 순간 번지는 빛 */
function bBurst(x,y,u){if(u<=0||u>=1)return;const e=1-(1-u)**2;g.save();g.globalCompositeOperation='lighter';shine(g,'#fff0c0',x,y,90+420*e,.85*(1-u));shine(g,'#ffb84a',x,y,200+620*e,.4*(1-u));for(let i=0;i<12;i++){const a=i/12*TAU+.2,R=70+300*e*(.7+(i*.37%1)*.5);shine(g,'#ffd27a',x+Math.cos(a)*R,y+Math.sin(a)*R,16*(1-u)+4,1-u)}g.restore()}
/* 조각이 날아가는 길 */
const bFly=(x0,y0,x1,y1,u,t,i,h=120)=>{if(u<=0||u>=1)return;const e=u*u*(3-2*u),x=lerp(x0,x1,e),y=lerp(y0,y1,e)-Math.sin(e*Math.PI)*h;g.save();g.translate(x,y);shine(g,'#ffb84a',0,0,40,.9);g.rotate((calm?0:t*4)+i);g.scale(.55,.55);put2(bShard);g.restore();lamp1(x,y,110,'#ffc05a',.8)};
const BSPOT=[[-420,0,.92,1],[-268,2,.8,-1],[-590,1,.95,1],[262,1,.86,-1],[416,0,.96,-1],[590,2,.9,1]],bHeart=q=>[q[0],-[118,98,84][q[1]]*q[2]];

ROAD[6]={
  in:[
    {s:'다섯 번째 등불은 수정 동굴에 있어요. 벽마다 작은 빛이 갇혀 있어요.',d:6.5,cue:[[.4,'gate',.4],[1.8,'shards',.3],[3,'chime',3]],go(t,w){shot(t,w,{z:6,cam:[[0,-120,0,1.16],[6.5,40,-6,1.04]],amb:tone('#44558a','#6377a8',span(t,0,4)),back:{ox:1060,ray:.9,fog:1},
      mid(){BSPOT.forEach((q,i)=>bCrysAt(q[0]*1.04,q[1],q[2]*1.06,q[3],span(t,.5+i*.35,1.4+i*.35),t,i))},main(){kids(-190+t*26,t,{walk:1,s:1,gap:70})},over(){chapter(t,6)},near:{ox:400}})}},
    {s:'등불지기가 아무도 못 가져가게, 등불을 잘게 쪼개서 숨긴 거예요.',d:7,cue:[[1.5,'a_glass',.6],[1.6,'shards',.6],[2.8,'shards',.35],[3.8,'dim',.5]],go(t,w){const c=span(t,.2,1.4),b=t>1.55,X=-20,[hx,hy]=CHEST.spider,lx=20,ly=-318;shot(t,w,{z:6,cam:[[0,10,-70,1.34],[2,10,-60,1.3],[7,0,0,1.02]],amb:tone('#6d7cac','#3c4a80',span(t,2.4,5.4)),back:{ox:900,ray:.5},
      mid(){BSPOT.forEach((q,i)=>bCrysAt(q[0],q[1],q[2],q[3],span(t,2.6+i*.22,3.2+i*.22),t,i))},
      main(){keep1('spider',X,t,{s:1.02,f:1,act:'glass',p:.2+.75*c,lit:.7-.25*span(t,3,5.5),dark:.08*span(t,3.6,6)});if(!b)great(lx,ly,.62*(1+.05*Math.sin(t*40)*c*(calm?0:1)),1,t);BSPOT.forEach((q,i)=>{const p=bHeart(q);for(const k of[0,1])bFly(lx,ly+44,p[0],p[1],clamp((t-1.6-i*.16-k*.24)/1.35,0,1),t,i+k*3,90+i%3*40)})},
      glowing(){if(b){const u=clamp((t-1.55)/.7,0,1);if(u<1){g.save();g.globalCompositeOperation='lighter';shine(g,'#fff0c0',lx,ly+44,90+260*u,.95*(1-u));g.restore();g.globalAlpha=1-u;g.strokeStyle='#ffe2a0';g.lineWidth=5*(1-u)+1;g.beginPath();g.arc(lx,ly+44,30+300*u,0,TAU);g.stroke();g.globalAlpha=1}}}})}}],
  note:[
    {s:'동굴 벽에서 아이가 그린 그림을 찾았어요. 커다란 등불과, 그 앞에 앉은 까만 아이예요.',d:7,cue:[[.8,'chime',0],[2,'chime',2],[3.4,'chime',4]],go(t,w){const u=span(t,.5,4.2),X=lerp(-440,-90,u);shot(t,w,{z:6,cam:[[0,-190,-20,1.3],[7,-70,-14,1.16]],amb:'#1a2348',edge:.8,back:bCaveBack,floorX:200,
      mid:bMuralSet,main(){kids(X-20,t,{n:3,s:.98,gap:66,f:1,walk:u<1&&t>.5?.8:0,lift:t>4.2?.9*span(t,4.2,5):0,a:.7});lamp1(X+10,-240,300,'#ffce86',.95);lamp1(X-10,-170,430,'#ffb46a',.7);lamp1(-170,-236,310,'#ffd98a',.85*span(t,2,4.2));lamp1(16,-166,200,'#ffd98a',.85*span(t,2.8,4.6))},glowing(){shine(g,'#ffcf7a',-170,-236,180,.24*span(t,3,5))},near:0})}},
    {s:'아이 옆에는 등불지기들도 있어요. 그림 속에서는 다 같이 웃고 있어요.',d:7,cue:[[.6,'chime',1],[1.6,'chime',3],[2.6,'chime',5]],go(t,w){const u=span(t,.2,4);shot(t,w,{z:6,cam:[[0,-40,-14,1.22],[7,0,-4,1.02]],amb:tone('#1a2348','#58658f',u),edge:.55,back:bCaveBack,floorX:200,
      mid:bMuralSet,main(){kids(-296,t,{n:3,s:.8,gap:62,f:1,a:.6});const L=CREW().slice(3);L.forEach((q,i)=>{const X=276+i*50;g.save();g.translate(X,i%2?0:4);g.scale(-.8,.8);hero(g,{seed:i+5,vx:0,vy:0,f:1,g:true,walk:0,...q},t);g.restore();lamp1(X,-46,100,'#ffd9a0',.5)});
        lamp1(-170,-236,330,'#ffd08a',.75);lamp1(16,-166,250,'#ffd9a0',.7);[[-338,-190],[-470,-260],[-330,-330],[156,-210],[290,-160],[420,-240],[280,-310],[90,-330]].forEach(([x,y],i)=>lamp1(x,y,240,'#ffcf90',.85*span(t,.4+i*.32,1.3+i*.32)))},glowing(){shine(g,'#ffcf7a',-170,-236,200,.2)},near:0})}}],
  free:[
    {who:nameOf(6),s:'빛을 쪼개서 숨길수록, 나도 동굴도 점점 어두워졌어요.',d:6.5,cue:[[.5,'fuse',.35],[2.4,'dim',.45]],go(t,w){shot(t,w,{z:6,cam:[[0,30,0,1.12],[6.5,20,faceY(132,1.32),1.32]],amb:tone('#5a6a98','#38467a',span(t,1,4)),back:{ox:600,ray:.6},
      mid(){BSPOT.forEach((q,i)=>bCrysAt(q[0]*1.05,q[1],q[2],q[3],.75*(1-.7*span(t,.8+i*.4,1.8+i*.4)),t,i))},main(){keep1('spider',-90,t,{s:1.02,f:1,lit:.75,lc:'#cfe6ff'});kids(196,t,{n:4,s:.92,gap:62,f:-1});lamp1(-146,-115,150,'#ffcf7a',.8)},glowing(){shine(g,'#ffcf7a',-146,-112,40+5*wob(t,2.2),.45)}})}},
    {who:nameOf(6),s:'그 애는 빛 조각을 주워도 가져가지 않았어요. 늘 제 앞에 놓아 주었죠.',d:7.5,cue:[[1.4,'coin',.4],[3.9,'dew',.5],[4.1,'chime',2]],go(t,w){const a=span(t,.4,3),X=lerp(330,118,a),put=span(t,3.3,4.1);shot(t,w,{z:6,cam:[[0,90,0,1.16],[7.5,20,faceY(96,1.5),1.5]],amb:'#4a5996',back:{ox:600,ray:.9,fog:1.1},
      mid(){for(const i of[0,2,4,5]){const q=BSPOT[i];bCrysAt(q[0]*1.1,q[1],q[2],q[3],.35,t,i)}},
      main(){keep1('spider',-120,t,{s:1.02,f:1,lit:.65+.3*put,lc:'#cfe0ff'});lamp1(X,-70,150,'#c9d4ff',.7);kid(X,2,t,{s:1.18,f:-1,arm:.95-.7*span(t,4.4,5.2),walk:a>0&&a<1,happy:t>4.7,look:.8});const sx=lerp(X-46,58,put),sy=lerp(-54,-13,put);g.save();g.translate(sx,sy);g.rotate(lerp(.3,1.2,put));g.scale(.5,.5);put2(bShard);g.restore();lamp1(sx,sy,170+8*wob(t,3),'#ffc05a',.95);
        [[34,-8,1.9],[14,-10,.6],[46,-6,2.6]].forEach(([x,y,r])=>{g.save();g.translate(x-6,y);g.rotate(r);g.scale(.4,.4);put2(bShard);g.restore()});lamp1(26,-12,130,'#ffc05a',.7)},
      glowing(){const put1=span(t,3.3,4.1);shine(g,'#ffc25a',lerp(X-46,58,put1),lerp(-54,-13,put1),40,.7);shine(g,'#ffc25a',26,-10,54,.45)}})}},
    {s:'다섯 번째 등불이 돌아왔어요. 아이가 바란 건 등불이 아니라, 옆자리였나 봐요.',d:7.5,cue:[[.4,'shards',.4],[1.9,'a_glass',.35],[2.2,'lit',.7],[2.3,'surge',.45],[2.8,'chime',2],[3.2,'chime',4]],go(t,w){const L=span(t,2.1,4),X=-150,hx=X+HOOK[0],hy=HOOK[1]+6,on=t>2.1;shot(t,w,{z:6,cam:[[0,-70,-36,1.3],[2.6,-84,-24,1.26],[7.5,10,0,1.02]],amb:tone('#323f74','#cdd4ee',L),back:{ox:900,ray:.4+1.2*L,fog:1},
      mid(){BSPOT.forEach((q,i)=>{if(i!==1)bCrysAt(q[0]*1.06,q[1],q[2],q[3],Math.max(1-span(t,.2+i*.12,.7+i*.12),.9*L),t,i)})},
      main(){stand1(X,1,-1,t);keep1('spider',150,t,{s:.98,f:-1,lit:.55+.35*L,lc:'#ffe2b8'});kids(8,t,{n:3,s:.88,gap:58,f:-1,lift:L*(1-span(t,5,6))});BSPOT.forEach((q,i)=>{const p=bHeart(q);for(const k of[0,1])bFly(p[0]*1.06,p[1],hx,hy+64,clamp((t-.35-i*.12-k*.2)/1.25,0,1),t,i+k*3,70+i%3*40)});if(on)great(hx,hy,.92*(1+.12*(1-span(t,2.1,2.7))),.6+.4*L,t,{rot:calm?0:.14*Math.sin((t-2.1)*4)*Math.exp(-(t-2.1)*.8)+wob(t,1.05)*.03});else lamp1(hx,hy+64,190*span(t,.9,2.1),'#ffd08a',.9*span(t,.9,2.1));lamp1(60,-300,760*L,'#ffdca4',.5*L)},
      glowing(){const u=span(t,.8,2.1);if(!on)shine(g,'#ffe2a0',hx,hy+64,30+80*u,.95*u);else bBurst(hx,hy+64,(t-2.1)/1.1);
        for(let i=0;i<16;i++){const x=-520+i*70,y=-120-(i*97%230);glint(g,x,y,L*(7+5*wob(t,2.4,i*1.7)))}},
      over(){g.globalAlpha=span(t,1.6,2.4);lampRow(w/2,BAR0+34,4,span(t,2.4,3.3),t);g.globalAlpha=1},near:{ox:400}})}}]};
