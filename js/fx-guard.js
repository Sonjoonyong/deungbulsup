/* ===== 수호자의 이펙트: 곧은 빛유리 =====
   곧은 선과 여섯모 판, 위로 솟는 빛. 도발과 궁극기에만 금빛이 섞여요 */
const GUARDC=HUE.guard;
/* 빛유리 판 하나 */
const paneArts={};
const paneOf=c=>paneArts[c]??=fxArt(84,150,42,76,q=>{const d='M0 -66L25 -48V30L0 64L-25 30V-48Z',m=grad(q,-66,64,'#fffdf4f0',c+'c8',c+'58',c+'a8');shine(q,c,0,0,66,.4);ink(q,d,m);q.save();q.clip(new Path2D(d));const h=q.createLinearGradient(-25,-40,25,30);h.addColorStop(0,'#fffdf400');h.addColorStop(.42,'#fffdf400');h.addColorStop(.5,'#fffdf4a8');h.addColorStop(.56,'#fffdf418');h.addColorStop(1,'#fffdf400');q.fillStyle=h;q.fillRect(-30,-70,60,140);ink(q,'M0 -66L25 -48L0 -34L-25 -48Z','#fffdf455');ink(q,'M0 -34V64L-25 30V-48Z',fxDeep(c).replace('rgb','rgba').replace(')',',.22)'));q.restore();
  ink(q,'M0 -50L15 -39V24L0 45L-15 24V-39Z',null,'#fffdf470',1);for(const[w,a]of[[6,.16],[2.6,.45],[1.1,1]]){q.globalAlpha=a;ink(q,d,null,w>2?c:'#fffdf4',w)}q.globalAlpha=1});
const paneAt=(c,x,y,sx,sy,a,rot=0)=>{if(a<=.02)return;g.save();fxA(a);g.translate(x,y);if(rot)g.rotate(rot);g.scale(sx,sy);put2(paneOf(c));g.restore()};
Object.assign(FXJOB,{
  /* 빛의 방벽: 유리 벽이 땅에서 차례로 솟아 둘레를 두르고, 위로 빛이 되어 흩어져요 */
ward(s,p){const R=s.r||230,c=GUARDC,t=s.tier|0,f=fadeOut(p,.45),y=floorAt(s.x,s.y)+2,u=snap(p*2.6),W0=R*2/.97,H=(186+20*t)*u,k=clamp((p-.34)/.66,0,.999);pool(c,s.x,y,R*1.1,.28*f);
    fxDraw('rampart',c,k,s.x,y-H*.3,W0,H,1);if(!s.few)fxDraw('rampart',c,k,s.x,y-H*.3,W0,H,.42*clamp(1-p*4,0,1),0,1);if(t>1)fxDraw('rampart',SUNC,k,s.x,y-H*.42,W0*.98,H*1.18,.2,0,1);
    /* 벽을 따라 흐르는 빛 */
    if(!calm&&!s.few)for(const d of[-1,1]){const v=p*2.3-.2;if(v>0&&v<1){const X=s.x+d*Math.sin(v*1.45)*R*.94;fxDraw('needle','#d8f4ff',0,X,y-H*.24,H*.8,8,.5*Math.sin(v*Math.PI),1.571,1)}}
    if(!s.few)motes(p*2.4,s.t0,{n:12+4*t,x:s.x,y,w:R*.9,h:130,c,a:f});sparks(p*1.3,s.t0,{n:8,x:s.x,y:y-10,r:R,ky:.14,up:60,c})},
  /* 나를 봐!: 양쪽으로 밀려 나가는 금빛 물결 */
  roar(s,p){const c=SUNC,y=s.y-48,t=s.tier|0,Y=floorAt(s.x,s.y);pool(c,s.x,Y,300*snap(p*1.4),.5*(1-p));for(let j=0;j<2+t;j++){const u=clamp(p*1.35-j*.13,0,1);if(!u||u>=1)continue;const R=300*snap(u),k=(1-j*.22);for(const d of[-1,1]){g.save();g.translate(s.x+d*(R-26),y);g.scale(d,1);fxLit('front',c,u,0,0,(64+46*(1-u))*k,(150+70*u)*k,.95*k*fadeOut(u,.3),0,.45);g.restore()}}
    halo(c,s.x,y,96*(1-p*.4),.6*(1-p)**2);runeAt('guard',c,s.x,Y+2,300*snap(p*1.4),p*.4,.26*fadeOut(p,.2));if(!s.few){dust(clamp(p*1.15,0,1),s.t0,{n:8,x:s.x,y:Y,w:260,h:16,r:22,a:.4});sparks(p*1.2,s.t0,{n:12,x:s.x,y,r:260,ky:.4,up:16,c})}},
  /* 되비추는 방벽: 1초 동안 유리처럼 맑아져요 */
  glass(s,p,o,a){const R=s.r,y=s.y-36,k=Math.min(1,p*9)*fadeOut(p,.6),m=(p*1.5)%1;fxDraw('shell',GUARDC,0,s.x,y,R*2,R*1.24,.85*k,0,1);g.save();g.beginPath();g.ellipse(s.x,y,R,R*.62,0,0,TAU);g.clip();fxDraw('needle','#d8f4ff',0,s.x-R+m*2*R,y,R*1.7,15,.3*k,1.95,1);fxDraw('needle','#d8f4ff',.3,s.x-R+m*2*R+30,y,R*1.5,6,.35*k,1.95,1);g.restore();fxDraw('shell',SUNC,0,s.x,y,R*1.94,R*1.2,.4*k*(1-m),0,1)},
  /* 끌어당기는 외침: 빛줄기가 나에게로 모여들어요 */
  pull(s,p,o,a){const n=fxN(16),c=SUNC;for(let i=0;i<n;i++){const v=i*2.4,h=(i*.618)%1,q=clamp(p*1.5-h*.45,0,1);if(!q||q>=1)continue;const R=420*(1-q**1.8)+24,x=s.x+Math.cos(v)*R,y=s.y-42+Math.sin(v)*R*.34,L=(80+150*q)*(.6+.5*h);fxLit('comet',c,0,x,y,L,15+9*h,.95*Math.sin(q*Math.PI)**.6,Math.atan2(-Math.sin(v)*.34,-Math.cos(v)),.5)}
    for(const d of[-1,1]){const u=clamp(p*1.5,0,1);if(u<1){g.save();g.translate(s.x+d*(390*(1-u**1.6)+50),s.y-46);g.scale(-d,1);fxLit('front',c,u*.4,0,0,96,196*(1-u*.4),Math.sin(u*Math.PI)**.6);g.restore()}}halo(c,s.x,s.y-42,100*p+20,.55*a);pool(c,s.x,floorAt(s.x,s.y),300*(1-p)+60,.4*a)},
  /* 별을 삼키는 외침: 한 점으로 감겨드는 빛 */
  gulp(s,p){const c=SUNC,x=s.x,y=s.y,n=fxN(9);fxDraw('smoke','#5a78c8',.15,x,y,(150+70*p),(120+60*p),.55*Math.min(1,p*5),p*3);for(let i=0;i<n;i++){const A0=i*TAU/n,q=(p*1.4+i*.618)%1,P=[];for(let j=0;j<7;j++){const u=clamp(q+j*.045,0,1),R=s.r*.62*(1-u)**1.5+16,A=A0+u*4.4;P.push([x+Math.cos(A)*R,y+Math.sin(A)*R*.42])}ribbon(P,u=>.4+3.4*u,c,.85*Math.sin(q*Math.PI))}
    const k=.5+.5*p;halo(c,x,y,(60+70*p),.6*k);fxDraw('burst',c,.05,x,y,56+84*p*p,50+76*p*p,.6*k,p*5)},
  plates(s,p,o,a){if(!s.c)return stonePlates(s,p,a);const e=s.e;if(e.down)return;for(let i=0;i<6;i++){const v=i*TAU/6+p*1.2,R=(1-snap(p*2))*120+42;paneAt(i%2?GUARDC:SUNC,e.x+Math.cos(v)*R,e.y-40+Math.sin(v)*R*.36,.3+.08*Math.sin(v),.42,Math.min(1,a*2.2)*(Math.sin(v)>-.2?1:.55))}halo(GUARDC,e.x,e.y-38,80,.45*Math.sin(p*Math.PI))}});
Object.assign(FXGLOW,{ward:(s,p)=>[s.x,s.y-40,240,GUARDC,.34*Math.min(1,p*8)*(1-p)],roar:(s,p)=>[s.x,s.y-40,280,SUNC,.6*(1-p)**1.4],glass:(s,p)=>[s.x,s.y-40,250,GUARDC,.5*(1-p)],pull:(s,p)=>[s.x,s.y-40,220,SUNC,.5*p*(1-p)*4],gulp:(s,p)=>[s.x,s.y,230,SUNC,.7*p]});
/* 연속기 첫째, 방패 날로 베기: 위에서 아래로 곧게 그어지는 유리 금 */
const guardCut=(s,p)=>{const z=s.big/70,c=GUARDC,f=fadeOut(p,.35),u=snap(p*1.5),R=.8,X=38*z,Y=-9;halo(c,X,Y,44*z,.4*f);
  fxDraw('needle',c,p*.8,X,Y,(66+70*u)*z,27*z,.9*f,R);fxDraw('needle',c,p,X+2,Y-1,(58+66*u)*z,12*z,.75*f,R,1);fxDraw('needle',c,p,X-14*z,Y+7,(36+50*u)*z,8*z,.5*f,R,1);
  paneAt(c,X+(u-.5)*30*z,Y+(u-.5)*32*z,.17*z,.5*z,.9*f,R-1.571);sparks(p,s.t0+1,{n:4,x:X+20*z,y:20,r:50*z,a0:-.2,a1:1.7,c})};
/* 셋째, 크게 내려치기: 큰 유리판이 떨어지고 발치에 고리가 번져요 */
const guardSlam=(s,p)=>{const z=s.big/70,c=GUARDC,f=fadeOut(p,.45),u=snap(p*2.1),X=42*z,Y=-58+62*u,q=clamp(p*1.35-.16,0,1);
  for(const[x,L]of[[-20,.8],[2,1.15],[24,.9]])fxDraw('needle',c,p,X+x*z,Y-38*z,L*92*z*(1-p*.4),9*z,.75*(1-p),1.571,1);
  fxDraw('front',c,p*.9,X,Y+18,74*z,128*z,.95*f,1.571);fxDraw('front',c,p,X,Y+10,52*z,104*z,.5*f,1.571,1);paneAt(c,X,Y-10*z,.74*z,.62*z*(.85+.15*u),.95*f);
  if(q>0&&s.e.g){pool(c,X,38,86*z,.5*(1-q));fxDraw('wave',c,q,X,37,(70+110*snap(q))*z,(8+9*snap(q))*z,.8*(1-q),0,1);sparks(q,s.t0+3,{n:7,x:X,y:32,r:74*z,a0:-2.7,a1:-.45,g:40,c})}};
/* 둘째, 방패로 밀치기: 짧고 곧은 빛의 앞날 */
const guardBash=(s,p)=>{const z=s.big/70,u=snap(p*1.15),c=GUARDC,f=fadeOut(p,.4),X=12+u*s.big*.72;halo(c,X-6,2,62*z,.5*f);fxDraw('comet',c,0,X-44*z,2,150*z*(1-p*.35),92*z*(1-p*.3),.6*f);for(const[Y,L]of[[-26,.9],[-5,1.25],[18,1.05],[34,.7]])fxDraw('needle',c,p*.8,X-30*z,Y*z,s.big*L*(1-p*.35),8*z,.8*(1-p),0,1);
  fxDraw('front',c,p*.9,X-4,2,92*z*(1-p*.2),136*z*(.72+.28*u),f);fxDraw('front',c,p*.9,X-10,2,70*z,112*z*(.72+.28*u),.6*f,0,1);paneAt(c,X-8*z,2,.62*z*(1-p*.25),.72*z*(.8+.2*u),.95*f);if(s.tier>1)fxDraw('front',SUNC,p,X+12,2,46*z,92*z,.8*(1-p),0,1);sparks(p,s.f*3+s.t0,{n:7,x:X,y:2,r:70*z,a0:-.9,a1:.9,c})};
/* 보호막: 얇은 빛 껍질. 많이 남을수록 진해요 */
const crackle=(e,t)=>{const sh=e.sh,b=e.shWas??sh;e.shWas=sh;if(sh<b-.5&&!(t-(e.shHit||0)<.12)){e.shHit=t;e.shSeed=t*7.3%6}const p=(t-(e.shHit??-9))/.34;if(p<0||p>=1)return;const A=e.shSeed||0,X=e.x+Math.cos(A)*26,Y=e.y-42+Math.sin(A)*26;for(let i=0;i<5;i++){const v=A+i*1.26,L=(20+13*((i*.618+A)%1))*Math.min(1,p*6),m=v+(i%2?.5:-.5);ribbon([[X,Y],[X+Math.cos(m)*L*.5,Y+Math.sin(m)*L*.5],[X+Math.cos(v)*L,Y+Math.sin(v)*L]],w=>1.9*(1-w)+.25,'#d8f4ff',1-p*p)}fxDraw('burst',GUARDC,p,X,Y,70,64,.8*(1-p),A,1)};
const drawShell=(e,t)=>{crackle(e,t);const k=clamp(e.sh/45,.45,1)*clamp((e.shT-t)*3,0,1),b=calm?0:Math.sin(t*1.9+e.x*.01)*.02;fxDraw('shell',GUARDC,0,e.x,e.y-41,92*(1+b),112*(1-b),.95*k);fxDraw('shell',GUARDC,0,e.x,e.y-41,92*(1+b),112*(1-b),.4*k,0,1);if(!calm){const m=(t*.42+e.x*.001)%1;if(m<.4){const u=m/.4;fxDraw('needle','#d8f4ff',0,e.x-26+52*u,e.y-41,84*Math.sin(u*Math.PI),9,.55*k*Math.sin(u*Math.PI),1.95,1)}}};
/* 숲의 성벽: 여섯모 빛유리로 이어진 반구 */
function drawDome(q,n){const a=clamp(Math.min((n-q.t0)*4,(q.till-n)*2.5),0,1),age=n-q.t0,r=q.dome*(calm?1:.86+.14*snap(age*2.6)),t=calm?0:n,y=q.y+4,f=clamp(1-age*1.6,0,1),W0=r*2/.97;fxCare(q.who);
  pool(SUNC,q.x,y,r*1.15,.5*a);runeAt('guard',SUNC,q.x,y,r*.96,t*.12,.6*a,.13);fxA(a*.95);g.drawImage(fxTex('dome',SUNC),q.x-W0/2,y-r*1.03,W0,r*1.03);g.globalCompositeOperation='lighter';fxA(a*(.13+.04*Math.sin(t*1.7)+.7*f));g.drawImage(fxTex('dome',GUARDC),q.x-W0/2,y-r*1.03,W0,r*1.03);
  if(!calm){const m=(t*.16)%1,X=(m*2-1)*r*.9,H=Math.sqrt(Math.max(0,1-(X/r)**2))*r;fxDraw('shaft',SUNC,0,q.x+X,y-H*.48,60,H*.96,.3*a*Math.sin(m*Math.PI),0,1)}g.globalCompositeOperation='source-over';
  for(const d of[-1,1])ribbon([[q.x,y+1],[q.x+d*r*.5,y+3],[q.x+d*r*.96,y-1]],u=>2.6*(1-u*.5),SUNC,.6*a);motes(t,q.x,{n:10,x:q.x,y,w:r*.75,h:r*.8,c:SUNC,a:.8*a});
  const N=Math.min(12,q.n||0);for(let i=0;i<N;i++){const v=Math.PI*(i+.5)/12;halo(SUNC,q.x-Math.cos(v)*r*.88,y-Math.sin(v)*r*.88,15,.95*a)}fxDim=1}
/* 던진 방패: 도는 빛유리와 뒤에 남는 결 */
FXSHOT.shield=(s,a,t)=>{const z=1+.14*(s.glow||0),c=GUARDC;halo(c,0,0,48*z,.55);fxDraw('comet',s.glow>1?SUNC:c,0,-56*Math.cos(a),-56*Math.sin(a),180*z,44*z,.8,a,1);const w=calm?1:Math.cos(t*15);paneAt(c,0,0,.46*z*(.25+.75*Math.abs(w)),.46*z,1,.25*Math.sin(t*9));if(s.glow)paneAt(SUNC,0,0,.3*z*Math.abs(w),.3*z,.9);halo('#fffdf4',0,0,15*z,.8)};
/* 빛의 벽: 곧게 선 유리 세 장 */
FXZONE.wall=(q,n,a,t)=>{const x=q.x,y=q.y,u=snap((n-q.t0)*3.4),c=GUARDC,T=q.evo?1.16:1;pool(c,x,y,96,.6*a);if(q.push){for(let i=0;i<4;i++)fxDraw('needle',c,.2,x-q.push*(80+i*14),y-30-i*38,190,12,.6*a,0,1);g.save();g.translate(x+q.push*20,y-86);g.scale(q.push,1);fxLit('front',c,.15,0,0,80,200,.9*a);g.restore()}
  for(const[X,k,h]of[[-15,.62,.82],[15,.62,.86],[0,.8,1.18]]){const H=1.22*h*u*T;paneAt(c,x+X,y-70*H,k*.86,H,a*(X?.7:.95))}if(q.evo)paneAt(SUNC,x,y-92*T,.32,.62*u,.9*a);const m=(t*.5)%1;fxDraw('needle','#d8f4ff',0,x,y-20-m*150,74,10,.6*a*Math.sin(m*Math.PI),0,1);motes(t,x,{n:6,x,y,w:22,h:180,c,a})};FXZONE.wall.whole=1;
FXZLIT.wall=(q,n,a)=>[q.x,q.y-80,230,GUARDC,.7*a];
FXHIT.guard=(p,z,a)=>{halo(GUARDC,0,0,40*z,.45*a*(1-p));fxDraw('burst',GUARDC,p,0,0,92*z,86*z,.9*a,.2);paneAt(GUARDC,0,0,.34*z*(1+p*.6),.34*z*(1+p*.6),.95*a*(1-p));sparks(p,z*9,{n:4,r:46*z,c:GUARDC})};
