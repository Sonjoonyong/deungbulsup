/* ===== 별 밟고 건너기의 그림 =====
   별이 지는 언덕 방의 밤하늘, 혜성, 언덕을 그대로 두고(js/art-mini.js) 높은 곳에서 내려다봐요. 바위섬은 그 방의 발판(PLATS[8])이에요.
   밟는 별은 그 방의 땅에 박혀 있던 별과 같은 돌: 푸른 잿빛 돌 틈으로 뜨거운 빛이 비쳐요 */
const STL='#0a0f26',STO={gray:.12,dark:'#5f6a98',lit:'#fff0c8'};
/* 위가 평평한 별 조각 셋. 윗면은 y=0, 너비 120 */
const STONE8=[
  ['M-60 0L-22 -3 18 -2 60 0 50 16 27 24 31 52 6 36 -12 60 -21 34 -46 30 -38 15Z','M-2 14L-22 -3M-2 14L18 -2M-2 14L-38 15M-2 14L27 24M-2 14L6 36M-2 14L-21 34'],
  ['M-60 0L-30 -3 8 -2 60 0 42 14 48 38 20 28 8 58 -8 32 -34 44 -32 20 -52 14Z','M4 13L-30 -3M4 13L8 -2M4 13L42 14M4 13L-32 20M4 13L-8 32M4 13L20 28'],
  ['M-60 0L-14 -3 24 -3 60 0 54 13 30 20 38 46 12 34 2 64 -14 36 -40 42 -30 18Z','M0 12L-14 -3M0 12L24 -3M0 12L-30 18M0 12L30 20M0 12L-14 36M0 12L12 34']];
const starRocks=STONE8.map(([p,k],v)=>art2(150,90,75,14,q=>{ink(q,p,grad(q,-4,58,'#a79dbd','#6d6696','#33335e'),STL,2.4);ink(q,p.replace(/L[^L]+Z$/,'Z'),'#b0a8c422');q.save();q.clip(new Path2D(p));ink(q,'M-60 0H60V7Q20 12 0 9T-60 8Z','#cfc6dc66');const r=rngOf(30+v);for(let i=0;i<7;i++){const x=(r()-.5)*90;ink(q,`M${x} ${8+r()*20}l${8+r()*10} ${4+r()*8} -${6+r()*6} ${6+r()*8}`,null,'#1a1a3a88',1.6)}q.restore()},STO));
const starCracks=STONE8.map(([p,k])=>fxArt(150,90,75,14,q=>{shine(q,'#ffcf6a',0,14,60,.95);ink(q,k,null,'#c8642a',5);ink(q,k,null,'#ffb84a',2.8);ink(q,k,null,'#fff6d0',1.2);ink(q,'M-58 0L-22 -3 18 -2 58 0',null,'#ffe6a8',2)}));
/* 떨어져 올 때의 꼬리. 아래 끝이 별 */
const starTail=fxArt(100,370,50,320,q=>{const d=q.createLinearGradient(0,0,0,-320);d.addColorStop(0,'#ffe6a8cc');d.addColorStop(.3,'#ffe6a850');d.addColorStop(1,'#cfdcff00');ink(q,'M-30 0Q-14 -150 0 -320Q14 -150 30 0Q0 34 -30 0Z',d);ink(q,'M-9 0L0 -220 9 0Q0 11 -9 0Z','#ffffff66');shine(q,'#ffd98a',0,0,44,.9)});
/* 가로질러 나는 별똥별: 붉게 달아오른 돌. 왼쪽으로 날아가요 */
const cometRock=art2(46,44,23,22,q=>{ink(q,'M-17 2L-13 -11 0 -16 13 -11 17 3 9 14 -7 14Z',grad(q,-16,14,'#a08a98','#5a4a68','#2c2440'),STL,2);const k='M-2 -1L-13 -11M-2 -1L13 -11M-2 -1L17 3M-2 -1L-7 14M-2 -1L-17 2';ink(q,k,null,'#b8402a',4);ink(q,k,null,'#ff9a5a',2);ink(q,k,null,'#fff0d8',.9)},{gray:.06});
const cometTail=fxArt(230,60,24,30,q=>{const d=q.createLinearGradient(0,0,200,0);d.addColorStop(0,'#ffc89acc');d.addColorStop(.35,'#ffb07a44');d.addColorStop(1,'#cfdcff00');ink(q,'M-6 -15Q90 -11 200 0Q90 11 -6 15Z',d);ink(q,'M0 -5Q70 -3 130 0Q70 3 0 5Z','#ffffff66');shine(q,'#ffb07a',0,0,24,.9)});
const STARBAKE=()=>[...starRocks,...starCracks,starTail,cometRock,cometTail,trapArt,beadArt];
/* 땅에서 볼 때: 별비가 쏟아지고 온 하늘이 별빛으로 차올라요 */
function floodStars(n,L,T){const m=mini,u=bdFlood(m);if(m.ph===0){const k=['isle0','isle1','isle2'].find(k=>!m[k]);if(k){m[k]=1;isleArt(+k[4])}else STARBAKE().find(a=>!a.used&&a.c)}if(u<=0)return;const t=calm?0:now();g.save();
  g.globalAlpha=u*u*.94;g.fillStyle=grad(g,T,T+vh,'#0a1534','#2a3a68','#8f8478');g.fillRect(L-10,T-10,vw+20,vh+20);const r=rngOf(8);
  for(let i=0;i<(trim?10:20);i++){const x0=L+r()*vw*1.3,v=(t*(.5+r()*.5)+r())%1,y=T-80+v*(vh+260),x=x0-(y-T)*.55,s=.35+r()*.45,a=Math.min(1,u*2.2-i*.06);if(a<=0)continue;g.save();g.translate(x,y);g.rotate(.5);g.scale(s,s);g.globalAlpha=a;put2(starTail);g.restore()}
  g.restore()}
const isleArt=v=>miniPic('isle'+v,()=>paintPlat({w:[760,470,640][v],k:'b'},v+3));
function drawStars8(t,dt){const m=mini,D=m.D,J=stMoth(m,D);t=calm?0:t;
  miniRoom(t,dt,{way:D*.45,gy:508,veil:'#e8d8b0',front:1,
    back:(n,lights)=>onBoard(lights,lit=>{const{x0,x1,y0,y1}=MV;
      /* 발아래의 밤안개 */
      const d=g.createLinearGradient(0,330,0,y1);d.addColorStop(0,'#0a153400');d.addColorStop(.6,'#141d42b0');d.addColorStop(1,'#050816f0');g.fillStyle=d;g.fillRect(x0,330,x1-x0,y1-330);
      m.q.laps.forEach((s,i)=>{if(!i)return;const X=s-D+STEP8.x;if(!onView(X,200))return;const on=D>=s-6,a=PROPS[8][0];putAt(a,X+70,396,.9);if(on)shine(g,'#ffe08a',X+70,280,90,.6);lit(X+70,290,on?190:90,'#ffe08a',on?.9:.35);
        for(const o of[-40,180]){g.globalAlpha=on?1:.6;g.drawImage(lanternArt,X+o-10,345+Math.sin(t*1.6+o)*3,20,29);g.globalAlpha=1;if(on)lit(X+o,360,100,'#ffd376',.7)}})}),
    body(n,lights){onBoard(lights,lit=>{
        m.O.forEach((o,i)=>{const q=stAt(m,o,i,D),w=o.w;if(!onView(q.x,w/2+330))return;
          if(o.k==='i'){const v=w===760?0:w===470?1:2;g.drawImage(isleArt(v),q.x-w/2-40,q.y-40,w+80,150);lit(q.x-w*.25,q.y+20,150,'#ffd98a',.4);lit(q.x+w*.25,q.y+20,150,'#ffd98a',.4);return}
          const k=w/120,U=1-q.u;if(U>0){ /* 오른쪽 위에서 떨어져 와요 */
            const e=U*U,x=q.x+e*330,y=q.y-e*560;if(U>.98)return;g.save();g.translate(x,y+10);g.rotate(.53);g.scale(k*.8,k*(.5+U*.7));g.globalAlpha=Math.min(1,U*3);put2(starTail);g.restore();g.globalAlpha=1;g.save();g.translate(x,y);g.rotate(U*2.4);g.scale(k,k);put2(starRocks[o.v]);put2(starCracks[o.v]);g.restore();lit(x,y+10,130,'#ffd98a',.8);return}
          const j=q.hot>.45?Math.sin(t*46+i)*2.2*(q.hot-.45):0;g.save();g.translate(q.x+j,q.y);g.scale(k,k);
          if(q.off){ /* 꺼진 별: 식은 돌이 흐리게 남았다가 다시 달아올라요 */
            g.globalAlpha=.2+.3*q.off;g.translate(0,18*(1-q.off));put2(starRocks[o.v]);g.globalAlpha=Math.max(0,q.off-.55)*1.1;put2(starCracks[o.v]);g.restore();g.globalAlpha=1;return}
          put2(starRocks[o.v]);const f=q.hot?1-q.hot*.86:.86+.1*Math.sin(t*2.4+o.ph);g.globalAlpha=f;put2(starCracks[o.v]);g.globalAlpha=1;g.restore();
          if(q.hot>.3)for(let z=0;z<4;z++){const v=(t*1.6+z*.27)%1;oval(g,q.x+(z-1.5)*w*.22,q.y+30*k+v*40,2.4*(1-v)+.6,2*(1-v)+.5,'#8f86a8')}
          lit(q.x,q.y+12,105+w*.4,'#ffd98a',.85*f)});
        if(J.x>STEP8.rest+8)stMothDraw(m,J,t,n,lit);
        for(const c of m.C){const X=stComet(c,D);if(!onView(X,210)||X<-700)continue;g.save();g.translate(X,c[1]);put2(cometTail);g.rotate(-t*5);put2(cometRock);g.restore();lit(X,c[1],120,'#ffb07a',.7)}});
      miniGems(m,lights)},
    over:(n,lights)=>onBoard(lights,()=>{const{x1,y0}=MV;for(const c of m.C){const X=stComet(c,D);if(onView(X,20))miniEdgeRed(()=>g.arc(X,c[1],18,Math.PI*.6,Math.PI*1.4),.75,1.5);else if(X>=x1&&X<x1+620)bdArrow(x1-22,c[1],1-(X-x1)/620,t,-1)}
      /* 꺼져 가는 별의 남은 시간: 윗면의 금빛 선이 가운데로 줄어요 */
      m.O.forEach((o,i)=>{if(o.k!=='s'||m.lit[i]===undefined)return;const q=stAt(m,o,i,D);if(!q.hot||!onView(q.x,60))return;const h=o.w*.5*(1-q.hot);g.strokeStyle='#fff0c8';g.lineCap='round';g.lineWidth=2.4;g.globalAlpha=.9;g.beginPath();g.moveTo(q.x-h,q.y-1);g.lineTo(q.x+h,q.y-1);g.stroke();g.globalAlpha=1});
      if(J.warn){const X=STEP8.reach+12,a=J.warn*(calm?.9:.75+.25*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,y0+20,X,470,a,2);g.restore();for(const y of[150,250])bdArrow(X-90,y,J.warn,t)}})})}
/* 뒤쫓는 별 먹는 나방: 왼쪽 끝에서 날아들어 별을 삼켜요 */
const STMOTH={k:'moth',vx:240,vy:0,g:false,stun:0,max:1,hp:1,x:0,y:-300,f:1,sl0:0,by:new Map()};
function stMothDraw(m,J,t,n,lit){const k=1.55,w=ACT.feast.w,p=J.go?w+J.u*.5:J.warn?w*J.u:w+1.2;g.save();g.translate(J.x-120*k,330+Math.sin(t*2)*10);g.scale(k,k);STMOTH.x=W/2;drawMoth(STMOTH,n,{k:'feast',t0:n-p,n:0},J.warn?J.u:0,!!J.go,p,0,'#ffe9b0',!!J.go);g.restore();lit(J.x-120*k,200,300,'#ffe08a',.8)}
