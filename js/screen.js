/* ===== 화면 ===== */
const cv=$('view'),g=cv.getContext('2d'),lm=mk(8,8),lg=lm.getContext('2d'),far=mk(8,8),fg=far.getContext('2d');
let quality=1,trim=0; // trim: 느린 기기에서 덜어 내는 장식. 1=가루를 반으로, 2=안개, 빛줄기, 맨 앞 그림자, 빛 번짐도 빼요. 적의 예고와 사람은 줄이지 않아요
let sc=1,vw=0,vh=0,dpr=1,turned=false,cam={x:TX,y:-200};
function size(){ // 휴대폰을 세로로 들고 있으면 화면을 돌려서 항상 가로로 그려요
  dpr=Math.min(devicePixelRatio||1,1.5)*quality;const iw=innerWidth,ih=innerHeight;turned=touch&&me.in&&ih>iw;const w=turned?ih:iw,h=turned?iw:ih,st=$('stage').style;
  st.width=w+'px';st.height=h+'px';st.transform=turned?`translateX(${iw}px) rotate(90deg)`:'none';document.body.classList.toggle('thin',w<560);document.body.classList.toggle('turned',turned);document.body.classList.toggle('flat',h<=480);document.body.classList.toggle('squat',h<=330);document.body.classList.toggle('slim',w<660);
  glade=null;cv.width=w*dpr;cv.height=h*dpr;sc=Math.max(.45,Math.min(h/(touch&&me.in?500:690),w/560));vw=w/sc;vh=h/sc;lm.width=Math.ceil(w/5);lm.height=Math.ceil(h/5)}
addEventListener('resize',size);size();
/* 카메라가 앞을 내다보는 거리: 달리는 쪽으로 천천히 기울고, 보스전에서는 보스 쪽도 함께 담아요 */
let lead=0;
function leadX(dt){const b=R.k==='boss'&&mobs.find(q=>MOBS[q.k].boss&&!q.dead),to=clamp(me.f*46+me.vx*.16+(b?clamp((b.x-me.x)*.24,-130,130):0),-vw*.2,vw*.2);return lead+=(to-lead)*(1-Math.exp(-2.2*dt))}
const bright=.3,ghostly=(e,n)=>(e.inv||0)>n&&e.r==='shade'&&(e.an?.id===1||e.an?.id===4); // 그림자 걸음과 보름달 춤 동안만 비쳐 보여요
const fogHue={},rayHue={}; // 안개와 빛줄기의 색. 지역마다 한 번만 만들고 자리만 옮겨 써요
const farAt={x:1e9,y:1e9,t:-9,low:0,land:null,trim:0};
const FAR=.8; // 먼 배경을 모아 그리는 크기(숲 1칸에 몇 점). 휴대폰의 배경 그림이 .7이라 더 커도 선명해지지 않아요
function drawFar(g,t,K,L,T,low){ // 하늘, 배경 네 겹, 안개, 빛줄기. low 아래는 땅에 가려져요
  g.save();g.setTransform(K,0,0,K,0,0);g.beginPath();g.rect(0,0,vw+2,low);g.clip();g.drawImage(skyNow(),0,0,vw,vh);
  const Z=SCENE[land.zone],sunX=vw*.5-(cam.x-(land.camp?TX:W/2))*.06,sunY=land.zone>1?-T*.36:-T-250;
  shine(g,Z.sun,sunX,sunY,430+bright*160,.75);
  if(orbArt[land.zone]){const o=orbArt[land.zone],s=1.15;g.drawImage(o,sunX+vw*.12-o.width*s/2,sunY-o.height*s/2,o.width*s,o.height*s)}
  for(let i=0;i<4;i++){const im=backNow(i),f=backs[i][1],ox=-(((L*f)%LW)+LW)%LW,oy=-BASE-T*lerp(.55,1,f)+(1-f)*24;
    for(let x=ox;x<vw;x+=LW)g.drawImage(im,x,oy,LW,LH);
    if(trim>1)continue; // 느린 기기: 안개와 빛줄기를 빼요
    if(i<3){g.globalAlpha=[.34,.24,.13][i]*Z.fogA;const h=Math.min(420,low+T+260),m=fogHue[Z.fog]??=(()=>{const m=g.createLinearGradient(0,0,0,300);m.addColorStop(0,Z.fog+'00');m.addColorStop(1,Z.fog);return m})();if(h>0){g.translate(0,-T-260);g.fillStyle=m;g.fillRect(0,0,vw,h);g.translate(0,T+260)}g.globalAlpha=1}
    if(i===1){g.globalCompositeOperation='lighter';const rk=Z.ray+Math.round(vh),ray=rayHue.k===rk?rayHue.c:(rayHue.k=rk,rayHue.c=(()=>{const d=g.createLinearGradient(0,0,0,vh);d.addColorStop(0,`rgb(${Z.ray})`);d.addColorStop(1,`rgba(${Z.ray},0)`);return d})());for(let k=0;k<5;k++){const x=((k*430-L*.36)%2150+2150)%2150-300,a=.09+.05*(calm?0:Math.sin(t*.4+k*2));if(x>vw+90)continue;g.globalAlpha=a*1.5;g.fillStyle=ray;g.beginPath();g.moveTo(x+190,-20);g.lineTo(x+290,-20);g.lineTo(x+120,vh);g.lineTo(x-90,vh);g.fill()}g.globalAlpha=1;g.globalCompositeOperation='source-over'}}
  g.restore()}
function draw(t,dt){
  if(miniPlay()){mini.q.draw(t,dt);return}
  dipTick(dt);
  const n=now(),Z=SCENE[land.zone];
  const K=sc*dpr,qk=calm?0:quake,bot0=lowEdge()+Math.sin(t*71)*qk*16,L=cam.x-vw/2+Math.sin(t*83)*qk*16,T=bot0-vh; // 화면 왼쪽 위의 숲 좌표
  /* 먼 배경: 땅에 가려질 아래쪽은 그리지 않고, 선명한 화면에서는 배경 그림의 해상도에 맞춘 작은 캔버스에 모아 그린 뒤 한 번에 펼쳐요 */
  let low=vh;if(L>=0&&L+vw<=chunks.length*CH){low=0;for(let x=L;x<L+vw+24;x+=24)low=Math.max(low,ground(x));low=Math.min(vh,low+14-T)}
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
  /* 화면이 멈춰 있으면(반 화소도 안 움직였으면) 먼 배경은 0.1초까지 그대로 다시 써요. 안개와 빛줄기는 아주 천천히 움직여서 눈에 띄지 않아요 */
  const held=touch&&Math.abs(L-farAt.x)<.4&&Math.abs(T-farAt.y)<.4,B=touch&&K>1?FAR:K;
  if(B<K||held){const w=Math.ceil(vw*B),h=Math.ceil(vh*B);if(far.width!==w||far.height!==h){far.width=w;far.height=h;farAt.t=-9}
    if(!held||t-farAt.t>.09||t<farAt.t||farAt.land!==land||farAt.low<low||farAt.trim!==trim){farAt.t=t;farAt.land=land;farAt.low=low+2;farAt.trim=trim;drawFar(fg,t,B,farAt.x=L,farAt.y=T,low+2)}const H=Math.min(h,Math.ceil(low*B));g.drawImage(far,0,0,w,H,0,0,w/B*K,H/B*K)}
  else{farAt.x=L;farAt.y=T;farAt.t=-9;drawFar(g,t,K,L,T,low)}
  g.setTransform(K,0,0,K,-L*K,-T*K);
  const vis=(x,m)=>x>L-m&&x<L+vw+m;
  if(land.camp&&vis(TX,560))g.drawImage(treeArt,TX-480,-860,960,900);
  for(let i=0;i<plats.length;i++){const p=plats[i];if(!vis(p.x,p.w))continue;p.sq=Math.max(0,p.sq-dt*3);const s=Math.sin(p.sq*Math.PI)*.22*(p.k==='m');g.save();g.translate(p.x,p.y+(p.k==='m'?-2:0));g.scale(1+s*.5,1-s);g.drawImage(platAt(i),-p.w/2-40,-40,p.w+80,150);g.restore()}
  drawScenery(n,vis);
  chunks.forEach((c,i)=>{if(vis(i*CH+CH/2,CH/2+10))g.drawImage(chunkAt(i),i*CH,-GT,CH+.6,GT+GD)});
  const folk=[...allies(),...(me.in?[me]:[])];
  g.strokeStyle='#4fc09a';g.lineWidth=1.8;g.beginPath();const petals=[]; // 줄기는 모아서 한 번에 그어요
  for(const f of flowers){if(!vis(f.x,30))continue;let near=bright*.9;for(const e of folk)if(Math.abs(e.x-f.x)<95&&e.y>f.y-120)near=1;f.b+=clamp(near-f.b,-dt*.05,dt*1.6);const b=f.b;if(b<.03||f.y-f.h*b>T+vh+9)continue;
    const sx=f.x+Math.sin(t*1.6+f.x)*2*b;g.moveTo(f.x,f.y);g.quadraticCurveTo(f.x,f.y-f.h*b*.6,sx,f.y-f.h*b);petals.push(f,sx)}
  g.stroke();for(let i=0;i<petals.length;i+=2){const f=petals[i],b=f.b;g.drawImage(petal[f.c],petals[i+1]-6.67*b,f.y-f.h*b-6.67*b,13.33*b,13.33*b)}
  const lights=[];drawGates(n,vis,lights);
  for(const h of herbs){if(!vis(h.x,60))continue;const s=h.s;g.drawImage(herbArts[land.zone],h.x-24*s,h.y+2-38*s,48*s,40*s);lights.push([h.x,h.y-18,95,HERB[land.zone],.7])}
  const mt=Date.now()/1000%100000;
  for(const m of moths){if(R.k==='glow'||!vis(m.x,120))continue;const q=mothAt(m,mt),w=(.35+Math.abs(Math.sin(t*9+m.id))*.65);g.save();g.translate(q.x,q.y);g.scale(.62,.62);g.translate(-q.x,-q.y);g.fillStyle='#ffeab0';for(const s of[-1,1]){g.beginPath();g.moveTo(q.x,q.y);g.bezierCurveTo(q.x+s*20*w,q.y-24,q.x+s*28*w,q.y-3,q.x+s*3,q.y+4);g.bezierCurveTo(q.x+s*18*w,q.y+8,q.x+s*12*w,q.y+19,q.x,q.y+5);g.fill()}g.fillStyle='#7a5325';g.beginPath();g.ellipse(q.x,q.y+1,2.2,7,0,0,TAU);g.fill();g.restore();lights.push([q.x,q.y,110,'#ffd569',.75])}
  for(const q of fields){if(q.form&&vis((q.form==='petals'?q.e:q).x,240))drawForm(q,n,lights);if(q.dome||q.form||!vis(q.x,170))continue;const a=clamp(Math.min((n-q.t0)*4,(q.till-n)*2),0,1);drawBed(q,n,a,q.y<ground(q.x)-3);lights.push([q.x,q.y-12,190,'#ffb09a',.8*a])}
  if(camp())drawHomes(n,vis,lights);
  if(camp())for(const q of dolls)if(vis(q.x,80))drawDoll(q,n);
  drawTerrain(n,vis,lights);drawLands(n,vis,lights);
  drawSurprise(n,vis,lights);drawTurn(n,vis,lights);drawBlues(n,vis,lights);drawChoice(n,vis,lights);drawTask(n,vis,lights);drawFolks(n,vis,lights);drawQuiz(n,vis,lights);
  drawSecret(n,vis,lights);
  drawFx(n,-1);
  drawMobs(n,vis,lights);
  drawRelics(n,vis,lights);drawPaths(n,vis,lights);
  if(camp()&&vis(G.x,220)){drawGolem(n);if(!G.dead)lights.push([G.x,ground(G.x)-140,G.act?230:130,G.act?'#ff9477':'#7fdcff',G.act?.9:.5])}
  drawFx(n,0);
  const caps=[];
  for(const e of folk)if(vis(e.x,70)&&!e.down){
    const floor=e.g?e.y:ground(e.x),k=clamp(1-(floor-e.y)/265,0,1);
    if(k>0)oval(g,e.x,floor+1,12+15*k,2+3*k,'#042d38a6');
    if(e===me&&folk.length>1&&!e.down){meRing(n,0);meRing(n,1)}
    if(e.an?.id===4) sigil(e.x,e.y,88,n*.9,.68*Math.sin(clamp((n-e.an.t0)/e.an.d,0,1)*Math.PI))
  }
  for(const e of folk){if(!vis(e.x,80))continue;if(e.down)drawEmber(e,n);const s={lx:0,ly:-20};if(!e.down){g.save();g.translate(e.x,e.y+2);relScale(e);if((e.hide||0)>n)g.globalAlpha=e===me?.38:.22;else if(ghostly(e,n))g.globalAlpha=e.an.id===4?.12:.55;Object.assign(s,hero(g,e,t));g.restore();drawAura(e,n);drawOrbs(e,n,lights)}
    let close=0;for(const o of folk)if(o!==e)close=Math.max(close,1-clamp(Math.hypot(o.x-e.x,o.y-e.y)/260,0,1)); // 가까울수록 밝아져요
    e.lum=lerp(e.lum??0,close,.08);lights.push([e.x+s.lx,e.y+s.ly,180+e.lum*130,COLORS[e.c],e===me||camp()||folk.length<3?.74+e.lum*.12:.34]);caps.push([e,s])}
  for(const q of fields)if(q.dome&&vis(q.x,q.dome)){drawDome(q,n);lights.push([q.x,q.y-90,330,'#ffe2a0',.6])}
  drawShots(n);for(const s of shots)lights.push([s.x,s.y,s.k==='beam'?200:s.k==='star'?130:85,s.foe?'#ff9477':s.k==='seed'?'#b9f29a':'#ffe2a0',.7]);
  if(land.camp)lamps.forEach((q,i)=>{if(!vis(TX+q.x,60))return;
    const x=TX+q.x,y=q.y+(calm?0:Math.sin(t*1.1+i)*2),lit=i<13*(1+(save.lamps|0));
    g.globalAlpha=lit?1:.5;g.drawImage(lanternArt,x-11,y-16,22,32);g.globalAlpha=1;
    if(lit)lights.push([x,y,91,'#ffd376',.65])});
  if(land.camp)lights.push([TX,-130,235,'#ffc270',.84]);
  fxLights(n,vis,lights);
  /* 빛 지도: 어두운 숲 위에 빛이 닿은 곳만 밝혀요 */
  const mood=MOOD[land.zone],a=[lerp(104,238,bright)*mood[0],lerp(150,250,bright)*mood[1],lerp(168,236,bright)*mood[2]].map(v=>Math.min(255,Math.round(v)));
  lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.fillStyle=`rgb(${a})`;lg.fillRect(0,0,lm.width,lm.height);frameDark();
  const k2=sc/5;lg.setTransform(k2,0,0,k2,-L*k2,-T*k2);lg.globalCompositeOperation='lighter';for(const[x,y,r,c,al]of lights){const q=r*1.9;if(x+q>L&&x-q<L+vw&&y+q>T&&y-q<T+vh)shine(lg,c,x,y,q,al*.8)}
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.imageSmoothingQuality='medium';g.drawImage(lm,0,0,cv.width,cv.height);
  g.setTransform(K,0,0,K,-L*K,-T*K);g.globalCompositeOperation='lighter';
  /* 빛 번짐: 빛이 많이 겹치면 작은 캔버스에 모아 더한 뒤 빛이 있는 네모만 한 번에 얹어요 */
  if(trim<2){let x0=vw,y0=vh,x1=0,y1=0,area=0;for(const[x,y,r]of lights){const q=r*.55,l=Math.max(0,x-L-q),u=Math.max(0,y-T-q),e=Math.min(vw,x-L+q),d=Math.min(vh,y-T+q);if(e<=l||d<=u)continue;area+=(e-l)*(d-u);x0=Math.min(x0,l);y0=Math.min(y0,u);x1=Math.max(x1,e);y1=Math.max(y1,d)}
  if(area>(x1-x0)*(y1-y0)*1.3){
    lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.fillStyle='#000';lg.fillRect(0,0,lm.width,lm.height);
    lg.setTransform(k2,0,0,k2,-L*k2,-T*k2);lg.globalCompositeOperation='lighter';for(const[x,y,r,c,al]of lights){const q=r*.55;if(x+q>L&&x-q<L+vw&&y+q>T&&y-q<T+vh)shine(lg,c,x,y,q,al*.46)}
    const X=Math.max(0,Math.floor(x0*k2)-1),Y=Math.max(0,Math.floor(y0*k2)-1),w=Math.min(lm.width-X,Math.ceil(x1*k2)+1-X),h=Math.min(lm.height-Y,Math.ceil(y1*k2)+1-Y),fx=cv.width/lm.width,fy=cv.height/lm.height;
    g.setTransform(1,0,0,1,0,0);g.drawImage(lm,X,Y,w,h,X*fx,Y*fy,w*fx,h*fy);g.setTransform(K,0,0,K,-L*K,-T*K)}
  else for(const[x,y,r,c,al]of lights)shine(g,c,x,y,r*.55,al*.46)}
  for(let i=bits.length;i--;){const b=bits[i];b.l-=dt;if(b.l<=0){bits.splice(i,1);continue}b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=130*dt;if(b.x>L-10&&b.x<L+vw+10&&b.y>T-10&&b.y<T+vh+10)shine(g,b.c,b.x,b.y,10,Math.min(1,b.l*2))}
  if(camp()&&vis(G.x,210))impactSpark(n);
  g.globalCompositeOperation='source-over';drawTraits(n);
  drawFx(n,1);drawTells(n); // 적의 예고는 우리 편 이펙트보다 위에
  if(me.in&&vis(me.x,80))drawMeUp(n,t,K,folk.length>1); // 이펙트가 겹쳐도 내 캐릭터는 그 위에(js/me.js)
  g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='source-over';drawFront(L,T);g.globalCompositeOperation='lighter';
  for(let i=0,N=trim?spores.length>>1:spores.length;i<N;i++){const s=spores[i],x=((s.x*vw*1.3-L*(.4+s.s*.8)+Math.sin(t*.3+s.p)*40)%(vw+60)+vw+60)%(vw+60)-30,y=((s.y*vh+t*(Z.fall||-1)*(7+s.s*13)*(calm?.2:1)-T*.5)%vh+vh)%vh;shine(g,Z.mote[s.s>.6?0:1],x,y,4+s.s*9,.35+.35*Math.sin(t*1.4+s.p))}
  g.globalCompositeOperation='source-over';g.setTransform(K,0,0,K,-L*K,-T*K);
  g.textAlign='center';
  const put=[],F=s=>`${fz(s)}px "Forest Sans",sans-serif`;g.lineJoin='round';
  for(const[e]of caps.sort((a,b)=>(b[0]===me)-(a[0]===me))){let y=e.y-(e.down?62:JOBS[e.r].t==='tank'?126:114)-relTall(e);const pal=e!==me&&!camp(),hw=pal?fz(11.5)*e.name.length*.5+5:60,hh=pal?fz(11.5)+3:fz(15)+14;while(put.some(q=>Math.abs(q[0]-e.x)<q[2]+hw&&y-hh<q[1]&&y>q[1]-q[3]))y-=pal?4:fz(15)+15;put.push([e.x,y,hw,e===me?fz(16)+34:hh]);
    const mine=e===me,busy=!mine&&!camp();if(mine){ME1.top=y}g.font=F(busy?11.5:15);g.strokeStyle='#04060ab8';g.lineWidth=3;g.globalAlpha=busy?.62:1;if(!mine||me.down)g.strokeText(e.name,e.x,y-9);g.fillStyle=mine?'#fff6dc':mix(COLORS[e.c],'#ffffff',.45);if(!mine||me.down)g.fillText(e.name,e.x,y-9);g.globalAlpha=1;
    if(!e.down&&(!busy||e.hp<maxHp(e)*.95||e.shT>n))bar(e.x,y-3,64,e.hp/maxHp(e),e.shT>n?e.sh/60:0,e.hp/maxHp(e)<.35?'#d9694f':JOBS[e.r].t==='healer'?'#b5d08a':'#93b99a');
    if(e.saying&&e.saying[1]>n){g.font=F(17);const w=g.measureText(e.saying[0]).width+26,h=fz(17)+15,Y=y-fz(15)-22-h;g.fillStyle='#07090de6';g.beginPath();g.roundRect(e.x-w/2,Y,w,h,2);g.moveTo(e.x-6,Y+h-1);g.lineTo(e.x+6,Y+h-1);g.lineTo(e.x,Y+h+8);g.fill();g.strokeStyle='#c9a96a80';g.lineWidth=1;g.stroke();g.fillStyle='#efe6d0';g.fillText(e.saying[0],e.x,Y+h/2+fz(17)*.36)}}
  if(camp())labelHome(n,F);
  labelLamp(n,vis,F);labelMobs(n,vis,F);labelSurprise(vis,F);labelFolk(vis,F);
  if(camp()&&inView(G.x)){const y=ground(G.x)-212;g.font=F(15);g.lineWidth=4;g.strokeStyle='#04060acc';const s=G.dead?'부활 중':`수련용 골렘 ${golemHp()}`;const X=inX(G.x,g.measureText(s).width/2);g.strokeText(s,X,y-8);g.fillStyle='#ffe2a0';g.fillText(s,X,y-8);if(!G.dead){bar(G.x,y,150,golemHp()/RULE.golemHp,0,'#ffd569');
      const L=[];if(G.stun>n)L.push(['기절 '+(G.stun-n).toFixed(1),'#ffe2a0']);if(G.taunt&&G.taunt[1]>n)L.push(['도발 '+(G.taunt[1]-n).toFixed(1),'#ff9477']);g.font=F(14);tags(L,G.x,y-14-fz(15),14)}}
  drawSecretTop(n,L,T,F);
  drawFrontWall(n,L,T);if(miniHere())mini.q.flood(n,L,T);drawBlow(n,L,T);drawGuides(n,L,F);
  drawFx(n,2);
  for(let i=nums.length;i--;){const q=nums[i],p=(n-q.t0)/.95;if(p>=1){nums.splice(i,1);continue}g.globalAlpha=p<.6?1:(1-p)/.4;g.font=`700 ${fz(q.big===-1?14:q.big?25:18)}px "Gowun Batang",serif`;g.lineWidth=3.5;g.strokeStyle='#04060ad0';const y=q.y-34*(1-(1-p)**2);g.strokeText(q.s,q.x,y);g.fillStyle=q.c;g.fillText(q.s,q.x,y);g.globalAlpha=1}
  if(me.in)drawMeTop(n,L,T,F);drawHordeHud(n,K);
  labelChoice(vis,F);labelQuiz(vis,F); // 고르는 상자는 이름표와 이펙트보다도 위에
}


