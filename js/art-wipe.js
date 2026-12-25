/* ===== 전멸기의 그림과 알림 =====
   진홍은 다치는 곳, 민트는 사는 곳. 규칙과 자리는 모두 wipe.js의 값을 그대로 읽어요. */
const pillarArt=art2(150,240,75,222,q=>{for(const[x,h,w,r]of[[-34,104,17,-.24],[36,122,18,.2],[0,206,29,0]]){q.save();q.translate(x,6);q.rotate(r);
    ink(q,`M${-w} 0L${-w*1.04} ${-h*.8} 0 ${-h} ${w*1.04} ${-h*.8} ${w} 0Z`,grad(q,-h,6,'#eef6ff','#9fb4ea','#46508f','#262a58'),'#161a3c',2.4);
    ink(q,`M0 ${-h}L${-w*.24} ${-h*.72} ${-w*.14} 0L${-w} 0L${-w*1.04} ${-h*.8}Z`,'#ffffff2e');ink(q,`M0 ${-h}L${-w*.24} ${-h*.72} ${-w*.14} 0M${-w*1.04} ${-h*.8}L${-w*.24} ${-h*.72} ${w*1.04} ${-h*.8}`,null,'#ffffff9c',1.3);q.restore()}}),
  swordArt=art2(120,380,60,366,q=>{ // 끝이 아래를 보는 검. 축은 칼끝
    ink(q,'M0 0L-13 -40L-11 -262L11 -262L13 -40Z',(d=>{d.addColorStop(0,'#5d6470');d.addColorStop(.48,'#cfd3d2');d.addColorStop(.52,'#8d949c');d.addColorStop(1,'#3a3f4a');return d})(q.createLinearGradient(-13,0,13,0)),'#14171d',2);
    ink(q,'M0 -12L0 -254',null,'#ffffff80',1.2);ink(q,'M-46 -262Q-24 -276 0 -274Q24 -276 46 -262Q38 -286 14 -288H-14Q-38 -286 -46 -262Z',grad(q,-288,-262,'#e6cf94','#8a6a34'),'#2a1d0c',2);
    ink(q,'M-6 -288H6L5 -340H-5Z',grad(q,-340,-288,'#4a3a2c','#2a2018'),'#140e08',1.6);oval(q,0,-348,10,10,'#2a1d0c');oval(q,0,-348,8,8,'#d8bd84');oval(q,-2,-350,3,3,'#fff6da');
    for(const[y,s]of[[-250,-1],[-216,1],[-180,-1]])ink(q,`M${s*11} ${y}q${s*12} -3 ${s*17} -14q${-s} 13 ${-s*17} 24Z`,'#3b4a34','#14180f',1.2)});
MART.heart=art2(120,150,60,132,q=>{ink(q,'M-22 -20C-46 -46 -34 -84 0 -112C34 -84 46 -46 22 -20Q0 -6 -22 -20Z',grad(q,-112,-10,'#ffe7b0','#e8823a','#6a1f16'),'#2a0f0c',2.4);ink(q,'M-10 -26C-22 -46 -12 -66 0 -86C12 -66 22 -46 10 -26Q0 -20 -10 -26Z','#fff4d2d0');
  for(const s of[-1,1])ink(q,`M${s*30} 2Q${s*50} -30 ${s*36} -64Q${s*40} -30 ${s*14} -8Z`,'#3a2a26','#140c0a',1.8);ink(q,'M-32 4Q0 -14 32 4Q0 12 -32 4Z','#3a2a26','#140c0a',1.8)});
MART.heart.lit=null;RIM.heart='#ffc88a';
/* 빠진 것 없이 덮는 붉은 바닥: 안전한 자리 [가운데, 반지름]만 비워요 */
const floorW=(L,u,h=26)=>{let x0=0;for(const[x,r]of[...L].sort((a,b)=>a[0]-b[0])){if(x-r>x0+4)band(x0,x-r,u,h);x0=Math.max(x0,x+r)}if(x0<W-4)band(x0,W,u,h)};
const inW=(x,r)=>!me.down&&Math.abs(me.x-x)<r,ringW=(x,r,on)=>{const y=ground(x);g.save();g.lineWidth=on?3:2;g.strokeStyle=SAFE;g.globalAlpha=on?1:.72;g.beginPath();g.ellipse(x,y,r,14,0,0,TAU);g.stroke();g.globalAlpha=on?.2:.09;g.fillStyle=SAFE;g.fill();g.restore()};
const shaftW=(x,r,a,c=SAFE)=>{const y=ground(x);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;const m=g.createLinearGradient(0,y-430,0,y);m.addColorStop(0,c+'00');m.addColorStop(1,c+'66');g.fillStyle=m;g.beginPath();g.moveTo(x-r*.72,y-430);g.lineTo(x+r*.72,y-430);g.lineTo(x+r,y);g.lineTo(x-r,y);g.fill();g.restore()};
/* 땅에서 솟는 가늘고 굽은 송곳니 */
const fangW=(x,h,s)=>{const y=ground(x)+5,b=h*.1+4;ink(g,`M${x-b} ${y}Q${x-b*.6+s*h*.04} ${y-h*.6} ${x+s*h*.24} ${y-h}Q${x+b*.7+s*h*.08} ${y-h*.45} ${x+b} ${y}Z`,'#0c1a24e6',DNG,1.3)};
/* 정원 표시: 작은 마름모. 채워지면 민트 */
const pipsW=(x,y,n,k)=>{for(let i=0;i<n;i++){const X=x+(i-(n-1)/2)*20;g.save();g.translate(X,y);g.rotate(Math.PI/4);g.fillStyle=i<k?SAFE:'#0a1016c0';g.strokeStyle=SAFE;g.lineWidth=1.6;g.fillRect(-5.5,-5.5,11,11);g.strokeRect(-5.5,-5.5,11,11);g.restore()}};
const countW=(x,r)=>crew().filter(e=>Math.abs(e.x-x)<r).length;

/* ----- 사람들 뒤: 초롱, 수정 기둥, 눈벽, 별자리, 검 ----- */
function backW(n,lights){const q=wipeBoss();if(!q)return;const a=q.act,p=n-a.t0,T=WACT[a.k],u=clamp(p/T,0,1),o=clamp(p/.7,0,1),t=calm?0:n,L=cam.x-vw/2-140,Rt=cam.x+vw/2+140,see=x=>x>L&&x<Rt;
  if(a.k==='maw')MAW.X.forEach((v,i)=>{const x=Math.round(W*v);if(!see(x))return;const out=mawOut(a,i),on=1-clamp((p-out)/.35,0,1),mine=out>90,y=ground(x)-232+(1-o)*-160+Math.sin(t*1.4+i)*4;
    g.save();g.globalAlpha=.55*o;g.strokeStyle='#8fb4c0';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y-420);g.quadraticCurveTo(x+Math.sin(t+i)*8,y-200,x,y-40);g.stroke();g.restore();
    if(mine&&p>MAW.out[1])shaftW(x,MAW.r,.5+.3*u);if(on>0){shine(g,'#ffd98a',x,y,(mine?120:86)*on,.85*o);lights.push([x,y,(mine?300:200)*on,'#ffd98a',on])}g.save();g.globalAlpha=o*(.4+.6*on);g.translate(x,y);g.rotate(Math.sin(t*1.4+i)*.05);g.drawImage(lanternArt,-28,-41,56,81);g.restore()});
  if(a.k==='thousand')for(const x of pillarsW(a)){if(!see(x))continue;const y=ground(x)+4,s=Math.sign(x-W/2);g.save();g.translate(x,y);g.scale(1,o);put2(pillarArt);g.restore();shine(g,'#a9c4ff',x-s*18,y-120,70,.35*o);pipsW(x,y-238,capW(a),countW(shadeW(x),PRISM.r))}
  if(a.k==='snowfall')for(const x of snowAt(a)){const s=Math.sign(x-W/2),k=clamp(countW(x,SNOW.r)/(Math.ceil(crew().length/2)||1),0,1),X=lerp(W/2+s*(W/2+330),x+s*190,u*.35+u*u*.65);
      if(s<0?X>L-60:X<Rt+60){const y=ground(clamp(X,0,W))+10,H=300,low2=Array.from({length:16},(_,i)=>{const v=X+s*i*60;return`L${v} ${ground(clamp(v,0,W))+2}`}).join(''),Z=(b,c)=>`M${X+s*900} ${y-H-60-b}C${X+s*520} ${y-H-70-b} ${X+s*330} ${y-H-20-b} ${X+s*190} ${y-H*.72-b}C${X+s*110} ${y-H*.52-b} ${X+s*66} ${y-H*.5-b} ${X-s*(26+c)} ${y-H*.56-b}C${X+s*(10+c)} ${y-H*.4} ${X+s*34} ${y-H*.22} ${X-s*c} ${y-8}${low2}Z`;lights.push([X+s*60,y-150,330,'#eaf5ff',1],[X+s*330,y-170,380,'#eaf5ff',1]);
        ink(g,Z(46,30),'#8fb0cf59');ink(g,Z(20,14),'#b7cfe499');ink(g,Z(0,0),grad(g,y-H-60,y,'#ffffff','#d3e4f2','#7f9fc0','#4d6a8c'));
        ink(g,`M${X+s*330} ${y-H*.8}C${X+s*220} ${y-H*.55} ${X+s*150} ${y-H*.4} ${X+s*60} ${y-H*.36}M${X+s*420} ${y-H*.6}C${X+s*300} ${y-H*.34} ${X+s*200} ${y-H*.22} ${X+s*70} ${y-H*.16}`,null,'#5f7fa266',2.4);
        g.save();haz2(()=>{g.moveTo(X+s*190,y-H*.72);g.bezierCurveTo(X+s*110,y-H*.52,X+s*66,y-H*.5,X-s*26,y-H*.56);g.bezierCurveTo(X+s*10,y-H*.4,X+s*34,y-H*.22,X,y)},.5+.45*u,2.2);g.restore();
        for(let i=0;i<16;i++){const v=(t*.7+i*.37)%1;puff('#f0f7fd',X-s*(v*96-30),y-10-(i*47%(H*.5))*(1-v*.4),22+30*v,.62*(1-v))}}
      if(see(x)){const X2=x+s*104,y=ground(X2);g.save();g.globalAlpha=(.25+.75*k)*o;g.strokeStyle='#dff2ff';g.lineCap='round';for(const[i,h]of[[0,150],[1,120],[2,84]]){g.lineWidth=5-i;g.globalAlpha=(.2+.7*k)*o*(1-i*.24);g.beginPath();g.moveTo(X2-s*i*13,y);g.quadraticCurveTo(X2+s*(34-i*13),y-h*.55,X2-s*(6+i*13),y-h*(.5+.5*k));g.stroke()}g.restore()}}
  if(a.k==='starfall'){const P=padsW(a);g.save();g.strokeStyle='#cfe6ff';g.lineWidth=1.3;g.globalAlpha=.5*o;g.setLineDash([3,9]);g.beginPath();P.forEach((x,i)=>{const y=ground(x)-210-(i%2?46:0)-(i*31%22);i?g.lineTo(x,y):g.moveTo(x,y)});g.stroke();g.restore();
    P.forEach((x,i)=>{if(!see(x))return;lights.push([x,ground(x)-60,130,'#cfe6ff',.6]);const y0=ground(x)-210-(i%2?46:0)-(i*31%22),on=countW(x,PAD.r)>0;shaftW(x,PAD.r,(on?.65:.16)*o,on?SAFE:'#a9b8e8');shine(g,on?'#8fe8d0':'#a9c4ff',x,y0,on?52:34,.8*o);glint(g,x,y0,(on?17:11)*o)})}
  if(a.k==='heartfire')for(const z of hearts()){g.save();g.globalAlpha=.55;g.strokeStyle='#ffb45e';g.lineWidth=1.4;g.setLineDash([4,10]);g.lineDashOffset=calm?0:-n*60;g.beginPath();g.moveTo(z.x,z.y-50);g.quadraticCurveTo((z.x+q.x)/2,Math.min(z.y,q.y)-240,q.x,q.y-q.h*.7);g.stroke();g.restore();shine(g,'#ff9a4a',z.x,z.y-46,56+(calm?0:6*Math.sin(n*5+z.x)),.7)}
  if(a.k==='verdict'){const k=clamp(shownW(q,a).have/100,0,1),x=q.x,y=q.y-q.h-34-140*(1-o)+(calm?0:Math.sin(n*1.6)*4)-70*(1-u)**2,s=.82;lights.push([x,y-150,260,'#ffd9d0',.8]);shine(g,DNG,x,y-150,150+70*u,.22+.3*u);g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=o;put2(swordArt);
      g.globalAlpha=.4+.5*u;haz2(()=>{g.moveTo(-15,-258);g.lineTo(-17,-40);g.lineTo(0,4);g.lineTo(17,-40);g.lineTo(15,-258)},.5+.5*u,2);
      if(k>0){g.globalAlpha=1;g.strokeStyle='#fff3cf';g.lineWidth=1.8;g.beginPath();for(let i=0;i<Math.ceil(k*9);i++){const Y=-34-i*25,w=i%2?-1:1;g.moveTo(w*12,Y);g.lineTo(w*2,Y-9);g.lineTo(-w*6,Y-2);g.lineTo(-w*11,Y-13)}g.stroke()}g.restore()}}
{const f=drawMobs;drawMobs=(n,vis,lights)=>{backW(n,lights);f(n,vis,lights)}}

/* ----- 사람들 앞: 붉은 바닥, 안전한 고리, 화면 밖을 가리키는 화살표 ----- */
function frontW(n){const q=wipeBoss();if(!q)return;const a=q.act,p=n-a.t0,T=WACT[a.k],u=clamp(p/T,0,1),y0=ground(W/2)-470;let aim=null;
  const pick=L=>L.reduce((b,x)=>b===null||Math.abs(x-me.x)<Math.abs(b-me.x)?x:b,null);
  if(a.k==='maw'&&p>MAW.out[1]){const x=mawAt(a);floorW([[x,MAW.r]],u,30);ringW(x,MAW.r,inW(x,MAW.r));for(let i=Math.ceil((cam.x-vw/2)/58);i*58<cam.x+vw/2;i++){const X=i*58;if(Math.abs(X-x)>MAW.r+20&&X>50&&X<W-50)fangW(X,(20+88*u*u)*[1,.62,.84,.5][(i%4+4)%4],X<x?1:-1)}aim=x}
  if(a.k==='thousand'){const P=pillarsW(a),X=P.map(shadeW);floorW(X.map(x=>[x,PRISM.r]),u,26);
    g.save();for(let i=0;i<25;i++){const x=W*(i+.5)/25+(calm?0:Math.sin(n*.7+i*1.7)*12),y=ground(x);if(P.some((v,j)=>Math.abs(x-X[j])<PRISM.r)||x<cam.x-vw||x>cam.x+vw)continue;const k=clamp(u*1.3-(i*.37%.3),0,1);if(k<=0)continue;hazLine(W/2,y0,x,y,.14+.5*k*k,.8+1.5*k)}g.restore();shine(g,'#dfe9ff',W/2,y0,70+110*u,.6+.35*u);glint(g,W/2,y0,20+22*u);
    P.forEach((x,j)=>ringW(X[j],PRISM.r,inW(X[j],PRISM.r)));aim=X.some(x=>inW(x,PRISM.r))?null:pick(X.filter(x=>countW(x,PRISM.r)<capW(a)))}
  if(a.k==='snowfall'){const X=snowAt(a),c=Math.ceil(crew().length/2)||1;floorW(X.map(x=>[x,SNOW.r]),u,22);for(const x of X){ringW(x,SNOW.r,inW(x,SNOW.r));pipsW(x,ground(x)-236,c,countW(x,SNOW.r))}aim=X.some(x=>inW(x,SNOW.r))?null:pick(X.filter(x=>countW(x,SNOW.r)<c))}
  if(a.k==='starfall'){const P=padsW(a);floorW(P.map(x=>[x,PAD.r]),u,18);for(const x of P){const k=countW(x,PAD.r);if(k)ringW(x,PAD.r,inW(x,PAD.r));else spot(x,ground(x),u)}aim=P.some(x=>inW(x,PAD.r))?null:pick(P.filter(x=>!countW(x,PAD.r)))}
  if(a.k==='heartfire'){floorW([],u*.7,10+34*u);shine(g,'#ff7046',q.x,q.y-q.h*.6,90+190*u,.35+.45*u);aim=pick(hearts().map(z=>z.x))}
  if(a.k==='verdict')floorW([],u*.7,10+40*u);
  if(a.k==='census'){const F=crew(),r=gapW(a)/2;floorW([],u*.5,8+20*u);for(const e of F){const bad=F.filter(o=>o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<r*1.9),y=ground(e.x);
      if(!bad.length)ringW(e.x,r,e===me);else{hazArc(e.x,y,r,.9,3,14/r);for(const o of bad)if(o.x>e.x||o.x===e.x&&o.u>e.u)hazLine(e.x,e.y-36,o.x,o.y-36,.75,2)}}}
  if(aim!==null&&!me.down&&Math.abs(aim-cam.x)>vw/2-60){const s=Math.sign(aim-cam.x),x=cam.x+s*(vw/2-96);g.save();shine(g,SAFE,x,cam.y-30,56,.5);arrows(x,cam.y-30,s,1);g.restore()}}
{const f=drawTells;drawTells=n=>{frontW(n);f(n)}}
for(const k in WACT)TELL[k]=()=>{};
TELL.ruin=(q,a,p)=>{band(0,W,p,60);shine(g,DNG,q.x,q.y-q.h*.5,120+220*p,.35+.4*p)};

/* ----- 화면 위 알림: 이름, 한 줄 방법, 남은 시간, 지금 몇 명 ----- */
let wipeE=null;const wipeEl=()=>{if(wipeE)return wipeE;const e=document.createElement('div');e.id='wipeP';e.setAttribute('role','status');e.innerHTML='<i></i><b></b><span></span><div><u></u></div><p><em></em><em></em></p>';$('hud').append(e);const[i,b,s,d,p]=e.children;return wipeE={e,i,b,s,u:d.children[0],have:p.children[0],left:p.children[1]}};
const putW=(e,s)=>{if(e.textContent!==s)e.textContent=s};
function wipeHud(){const q=me.in?wipeBoss():null,t=now(),done=!q&&panelW&&t-panelW.t<2.4&&(panelW.ok||panelW.no)?panelW:null;if(!q&&!done){if(wipeE&&!wipeE.e.hidden){wipeE.e.hidden=true;$('hud').classList.remove('wipe')}return}
  const E=wipeEl();E.e.hidden=false;$('hud').classList.add('wipe');const c=E.e.classList;c.toggle('ok',!!done?.ok);c.toggle('no',!!done?.no);
  if(done){putW(E.i,done.weak?'예행':'전멸기');putW(E.b,done.n);putW(E.s,done.ok?'막아 냈습니다. 지금 공격하세요':done.weak?'막지 못했습니다. 다음에는 모두 쓰러집니다':'막지 못했습니다');E.u.style.transform=`scaleX(${done.ok?1:0})`;putW(E.have,'');putW(E.left,'');return}
  const a=q.act,I=WIPE[q.k],T=WACT[a.k],left=Math.max(0,T-(t-a.t0)),s=shownW(q,a),hide=a.k==='maw'&&t-a.t0<MAW.out[1],full=s.have>=s.need;c.toggle('full',full&&!hide);
  putW(E.i,weakW(a)?'예행 · 실패하면 체력 절반 감소':'전멸기 · 실패하면 모두 쓰러집니다');putW(E.b,I.n);putW(E.s,I.say(a));E.u.style.transform=`scaleX(${left/T})`;
  putW(E.have,hide?'초롱이 꺼지는 중':a.k==='verdict'?`무력화 ${Math.min(100,s.have)}%`:`${I.of} ${s.have}/${a.k==='heartfire'?s.need:Math.max(s.need,crew().length)}`);putW(E.left,`${Math.ceil(left)}초`)}
{const f=runHud;runHud=()=>{f();wipeHud()}}
