/* ===== 별 밟고 건너기의 그림 =====
   별이 지는 언덕 방의 밤하늘, 혜성, 언덕을 그대로 두고(js/art-mini.js) 높은 곳에서 내려다봐요. 바위섬은 그 방의 발판(PLATS[8])이에요.
   밟는 별은 그 방의 땅에 박혀 있던 별과 같은 돌: 푸른 잿빛 돌 틈으로 뜨거운 빛이 비쳐요 */
const STL='#0a0f26',STO={gray:.12,dark:'#5f6a98',lit:'#fff0c8'};
/* 위가 평평한 별 조각 넷(겉모습만 달라요). 윗면은 y=0, 너비 120 */
const STONE8=[
  ['M-60 0L-22 -3 18 -2 60 0 50 16 27 24 31 52 6 36 -12 60 -21 34 -46 30 -38 15Z','M-2 14L-22 -3M-2 14L18 -2M-2 14L-38 15M-2 14L27 24M-2 14L6 36M-2 14L-21 34'],
  ['M-60 0L-30 -3 8 -2 60 0 42 14 48 38 20 28 8 58 -8 32 -34 44 -32 20 -52 14Z','M4 13L-30 -3M4 13L8 -2M4 13L42 14M4 13L-32 20M4 13L-8 32M4 13L20 28'],
  ['M-60 0L-14 -3 24 -3 60 0 54 13 30 20 38 46 12 34 2 64 -14 36 -40 42 -30 18Z','M0 12L-14 -3M0 12L24 -3M0 12L-30 18M0 12L30 20M0 12L-14 36M0 12L12 34'],
  ['M-60 0L-36 -3 2 -2 34 -3 60 0 46 18 22 22 26 40 10 32 -4 68 -16 36 -40 50 -34 24 -54 16Z','M-4 14L-36 -3M-4 14L2 -2M-4 14L34 -3M-4 14L22 22M-4 14L-34 24M-4 14L-16 36M-4 14L10 32']];
const starRocks=STONE8.map(([p,k],v)=>art2(156,100,78,20,q=>{const r=rngOf(30+v);ink(q,p,grad(q,-4,62,'#b9aecb','#75699c','#2f2f5a'),STL,2.6);q.save();q.clip(new Path2D(p));
  /* 갈라진 면마다 밝기가 달라요 */
  const L=[...p.matchAll(/(-?\d+) (-?\d+)/g)].map(m=>[+m[1],+m[2]]),c=k.slice(1).split('L')[0].split(' ').map(Number);for(let i=0;i<L.length;i++){const[A,B]=[L[i],L[(i+1)%L.length]],m=(A[0]+B[0])/2-c[0];ink(q,`M${c.join(' ')}L${A.join(' ')} ${B.join(' ')}Z`,B[1]<4&&A[1]<4?'#ffffff1c':m<0?'#ffffff14':'#0a0f2630')}
  for(let i=0;i<9;i++)oval(q,(r()-.5)*104,6+r()*40,2+r()*5,1.4+r()*3,i%3?'#1a1a3a55':'#d8cfe844',r()*3);ink(q,'M-60 0H60V6Q42 13 24 8T-10 11T-60 8Z','#d9cfe477');ink(q,'M-60 .5H60',null,'#f6ead0',1.6);q.restore();
  /* 벼랑 끝에 남은 마른 풀과 곁에 뜬 부스러기 */
  for(let i=0;i<5+v;i++){const s=v%2?1:-1,x=s*(40+r()*18),h=6+r()*9;ink(q,`M${x} 1Q${x+h*.1} ${-h*.7} ${x+h*.6} ${-h}`,null,i%2?'#e6cf94':'#b39a68',1.6)}
  for(const[x,y,s]of[[-52,30,3.4],[54,34,4],[(v-1.5)*22,70,3]])ink(q,`M${x-s} ${y}L${x} ${y-s} ${x+s} ${y+s*.2} ${x} ${y+s}Z`,'#6d6696',STL,1.3)},STO));
const starCracks=STONE8.map(([p,k])=>fxArt(156,100,78,20,q=>{shine(q,'#ffcf6a',0,14,60,.95);shine(q,'#fff0c0',...k.slice(1).split('L')[0].split(' ').map(Number),20,1);ink(q,k,null,'#c8642a',5);ink(q,k,null,'#ffb84a',2.8);ink(q,k,null,'#fff6d0',1.2);ink(q,'M-58 0L-22 -3 18 -2 58 0',null,'#ffe6a8',2)}));
/* 떨어져 올 때의 꼬리. 아래 끝이 별 */
const starTail=fxArt(100,370,50,320,q=>{const d=q.createLinearGradient(0,0,0,-320);d.addColorStop(0,'#ffe6a8cc');d.addColorStop(.3,'#ffe6a850');d.addColorStop(1,'#cfdcff00');ink(q,'M-30 0Q-14 -150 0 -320Q14 -150 30 0Q0 34 -30 0Z',d);ink(q,'M-9 0L0 -220 9 0Q0 11 -9 0Z','#ffffff66');shine(q,'#ffd98a',0,0,44,.9)});
/* 가로질러 나는 별똥별: 붉게 달아오른 돌. 왼쪽으로 날아가요 */
const cometRock=art2(46,44,23,22,q=>{ink(q,'M-17 2L-13 -11 0 -16 13 -11 17 3 9 14 -7 14Z',grad(q,-16,14,'#a08a98','#5a4a68','#2c2440'),STL,2);ink(q,'M-17 2L-13 -11 0 -16 -2 -1Z','#ffffff33');ink(q,'M17 3L9 14 -7 14 -2 -1Z','#0a0f2644');const k='M-2 -1L-13 -11M-2 -1L13 -11M-2 -1L17 3M-2 -1L-7 14M-2 -1L-17 2';ink(q,k,null,'#b8402a',4.4);ink(q,k,null,'#ff9a5a',2.4);ink(q,k,null,'#fff0d8',1);oval(q,-2,-1,3,3,'#fff6dc')},{gray:.06});
/* 꼬리: 앞쪽이 활처럼 달아오르고, 뒤로 두 갈래 불길이 흘러요 */
const cometTail=fxArt(300,96,34,48,q=>{const d=(c,l)=>{const d=q.createLinearGradient(0,0,l,0);d.addColorStop(0,c+'cc');d.addColorStop(.3,c+'55');d.addColorStop(1,c+'00');return d};ink(q,'M-8 -19Q80 -40 262 -34Q120 -12 40 2Q120 14 236 38Q80 34 -8 19Z',d('#c8583a',250));ink(q,'M-6 -15Q90 -14 240 0Q90 14 -6 15Z',d('#ffb07a',230));ink(q,'M0 -6Q70 -4 150 0Q70 4 0 6Z','#fff6dcaa');
  q.lineCap='round';for(const[w,a,l]of[[7,.3,24],[3,.85,21]]){q.strokeStyle=`rgba(255,224,176,${a})`;q.lineWidth=w;q.beginPath();q.arc(0,0,l,2.1,4.18);q.stroke()}const r=rngOf(12);for(let i=0;i<30;i++){const u=r()*r();q.globalAlpha=(1-u)*.9;oval(q,20+u*230,(r()-.5)*(24+u*52),.8+r()*1.8,.8+r()*1.1,i%3?'#ffd9a0':'#fff6e0')}q.globalAlpha=1;shine(q,'#ffb07a',0,0,30,1)});
/* 별이 부서질 때의 조각 셋 */
const stBits=[0,1,2].map(v=>art2(34,30,17,15,q=>{ink(q,['M-13 -4L-2 -11 12 -5 8 8 -6 10Z','M-10 -8L6 -10 13 2 2 11 -12 5Z','M-12 0L-3 -9 11 -7 9 5 -2 11Z'][v],grad(q,-11,11,'#a79dbd','#4c4680'),STL,1.8);ink(q,'M-6 -2L2 1 6 -4M2 1L0 7',null,'#ffb84a',1.6)},{gray:.1}));
/* 발아래의 구름바다: 옆으로 이어지는 한 장을 두 겹으로 흘려요. 별빛이 구름 등에 묻어요 */
const STSEA={w:760,h:200},stSea=()=>miniPic('sea',S=>{const k=Math.min(1,S*.75),{w,h}=STSEA,c=mk(w*k,h*k),q=c.getContext('2d'),r=rngOf(88);q.scale(k,k);
  const wrap=(x,l,f)=>{for(const X of[x-w,x,x+w])if(X+l>0&&X-l<w)f(X)};
  for(const[y0,n,a,b,edge,R]of[[48,17,'#3d4c88','#161f48','#c9b488',34],[84,15,'#2a3770','#0c1236','#8f97c4',42],[124,13,'#18214e','#060a20','#4a5890',52]]){const L=[];for(let i=0;i<n;i++)L.push([(i+r()*.8)*w/n,y0+Math.sin(i*2.1)*9+r()*12,R*(.7+r()*.6)]);
    q.fillStyle=edge;for(const[x,y,l]of L)wrap(x,l*1.6,X=>{q.beginPath();q.ellipse(X-1.5,y-1.8,l*1.5,l*.62,0,0,TAU);q.fill()});
    q.fillStyle=grad(q,y0-R*.6,y0+R*1.5,a,b);for(const[x,y,l]of L)wrap(x,l*1.6,X=>{q.beginPath();q.ellipse(X,y,l*1.5,l*.62,0,0,TAU);q.fill()});q.fillRect(0,y0+8,w,h-y0)
    q.strokeStyle='#ffffff14';q.lineWidth=2.4;q.lineCap='round';for(const[x,y,l]of L)wrap(x,l*1.6,X=>{q.beginPath();q.arc(X+l*.3,y+l*.18,l*.5,3.5,5);q.stroke()})}
  brush(q,w*k,h*k,.5,k*.6);return c});
function stClouds(D,t,y0,x1,x0,y1){const{w,h}=STSEA,c=stSea();for(const[f,y,s,a,v]of trim>1?[[.5,436,1.15,1,6]]:[[.22,412,.9,.8,3],[.62,455,1.25,1,8]]){const W1=w*s;let x=x0-(((D*f+t*v+x0)%W1)+W1)%W1;g.globalAlpha=a;for(;x<x1;x+=W1){const Y=y+Math.sin(t*.5+f*9)*3;if(f<.3)g.drawImage(c,0,0,c.width,c.height*.52,x,Y,W1+1,h*s*.52);else g.drawImage(c,x,Y,W1+1,Math.max(h*s,y1-y+4))}
    /* 구름에 떨어져 잠긴 별들의 빛 */
    if(trim<2){const n=f<.5?1:0;for(let i=Math.floor((x0+D*f)/330);i*330<x1+D*f;i++){const X=i*330+Math.sin(i*7.3)*110-D*f,b=.55+.25*Math.sin(t*1.3+i*2);shine(g,i%3?'#ffd98a':'#a9c0ff',X,y+(n?14:30),52+i%2*20,b*(n?.55:.5));shine(g,'#fff6dc',X,y+(n?12:28),13,b)}}}g.globalAlpha=1}
const STARBAKE=()=>[...starRocks,...starCracks,starTail,cometRock,cometTail,...stBits,trapArt,beadArt];
/* 땅에서 볼 때: 별비가 쏟아지고 온 하늘이 별빛으로 차올라요 */
function floodStars(n,L,T){const m=mini,u=bdFlood(m);if(m.ph===0){const k=['isle0','isle1','isle2'].find(k=>!m[k]);if(k){m[k]=1;isleArt(+k[4])}else if(!m.seaOn){m.seaOn=1;stSea()}else STARBAKE().find(a=>!a.used&&a.c)}if(u<=0)return;const t=calm?0:now();g.save();
  g.globalAlpha=u*u*.94;g.fillStyle=grad(g,T,T+vh,'#0a1534','#2a3a68','#8f8478');g.fillRect(L-10,T-10,vw+20,vh+20);const r=rngOf(8);
  for(let i=0;i<(trim?10:20);i++){const x0=L+r()*vw*1.3,v=(t*(.5+r()*.5)+r())%1,y=T-80+v*(vh+260),x=x0-(y-T)*.55,s=.35+r()*.45,a=Math.min(1,u*2.2-i*.06);if(a<=0)continue;g.save();g.translate(x,y);g.rotate(.5);g.scale(s,s);g.globalAlpha=a;put2(starTail);g.rotate(t*2+i);g.scale(.7,.7);put2(starRocks[i%4]);put2(starCracks[i%4]);g.restore()}
  g.restore()}
/* 바위섬: 윗면은 방의 발판과 같은 높이와 너비, 밑으로는 언덕에서 뜯겨 나온 돌과 뿌리, 별자리 돌이 매달려요 */
const ISLE8={up:46,h:236,pad:46},isleArt=v=>miniPic('isle'+v,S=>{const w=[760,470,640][v],{up,h,pad}=ISLE8,k=Math.min(1.35,S),c=mk((w+pad*2)*k,h*k),q=c.getContext('2d'),r=rngOf(50+v),L='#080d22',H=w/2;q.scale(k,k);q.translate(H+pad,up);q.lineCap=q.lineJoin='round';
  const n=Math.round(w/30),B=[];for(let i=1;i<n;i++){const u=i/n*2-1;B.push([u*H*.96+(r()-.5)*10,28+(1-u*u)**.7*(56+w*.05)*(.72+.28*Math.sin(i*.83+v*2))+r()*15])}
  const P=`M${-H-8} 0H${H+8}Q${H+2} 18 ${B.at(-1)[0]} ${B.at(-1)[1]}L`+B.slice(0,-1).reverse().map(p=>p.map(z=>z.toFixed(1)).join(' ')).join('L')+`Q${-H-2} 18 ${-H-8} 0Z`;
  /* 뿌리는 돌 뒤에서 늘어져요 */
  for(let i=0;i<w/52;i++){const x=(r()-.5)*w*.86,l=70+r()*80,s=r()<.5?-1:1,d=`M${x} 20C${x+s*12} ${l*.6} ${x-s*14} ${l*.8} ${x+s*8} ${l+34}M${x-s*2} ${l*.75}q${s*12} 12 ${s*8} ${24+r()*10}`;ink(q,d,null,L,4.6);ink(q,d,null,'#4a4668',2.4)}
  ink(q,P,grad(q,0,130,'#6478b2','#36447a','#141b40'),L,2.8);q.save();q.clip(new Path2D(P));
  for(let i=0;i<w/16;i++){const x=(r()-.5)*w,y=18+r()*96,s=8+r()*20;ink(q,`M${x-s} ${y}L${x-s*.3} ${y-s*.55} ${x+s} ${y-s*.2} ${x+s*.4} ${y+s*.5}Z`,i%3?'#0a0f2640':'#8fa2dc26')}
  for(let i=0;i<B.length;i+=2)ink(q,`M${B[i][0]} ${B[i][1]}L${B[i][0]*.94+6} ${B[i][1]*.5} ${B[i][0]*.9-8} 20`,null,'#8fa2dc55',1.8);
  /* 흙 속의 별자리 */
  for(let i=0;i<Math.round(w/190);i++){let x=-H*.8+(i+.2+r()*.3)*w*.85/Math.round(w/190),y=34+r()*20,d='';const Z=[];for(let j=0;j<5;j++){Z.push([x,y]);d+=(j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);x+=16+r()*20;y=clamp(y+(r()-.45)*44,26,84)}ink(q,d,null,'#ffe6a899',1.3);for(const[X,Y]of Z){shine(q,'#ffe08a',X,Y,15,.8);oval(q,X,Y,2,2,'#fffbe6')}}
  ink(q,`M${-H-10} 0H${H+10}V9`+Array.from({length:Math.round(w/30)},(_,i)=>`Q${H-i*30-8} ${16+i%3*5} ${H-i*30-30} ${8+i%2*4}`).join('')+`L${-H-10} 9Z`,'#7a7488aa');q.restore();
  for(let i=0;i<5;i++){const x=(r()-.5)*w*.8,y=128+r()*46,s=3+r()*5;ink(q,`M${x-s} ${y}L${x-s*.3} ${y-s} ${x+s} ${y-s*.5} ${x+s*.7} ${y+s*.8} ${x-s*.4} ${y+s}Z`,'#46548c',L,1.6)}
  /* 윗면의 풀 */
  ink(q,`M${-H-7} .5H${H+7}`,null,'#e6dcc0',2);for(let x=-H-4;x<H+4;x+=5){const l=5+r()*12;ink(q,`M${x} 2Q${x+l*.1} ${-l*.7} ${x+l*.6} ${-l}`,null,['#e6cf94','#b39a68','#8fa2d8'][r()<.12?2:r()*2|0],1.7)}for(let i=0;i<w/120;i++)windGrass(q,-H+30+i*120+r()*50,2,26+r()*16,6,rngOf(i+v*9),'#a08a5c','#ecd59a');
  q.save();q.setTransform(1,0,0,1,0,0);relief(c,k,{gray:.12,dark:'#6f7aa8',lit:'#fff0c8'});q.restore();
  /* 틈에 박힌 별돌 */
  for(let i=0;i<Math.round(w/230);i++){const p=B[Math.round((i+.5)/Math.round(w/230)*(B.length-1))],x=p[0],y=p[1]*.72,s=9+r()*5;shine(q,'#ffcf6a',x,y,s*4,.85);ink(q,`M${x-s} ${y+2}L${x-s*.7} ${y-s} ${x+s*.2} ${y-s*1.2} ${x+s} ${y-s*.2} ${x+s*.5} ${y+s} ${x-s*.5} ${y+s*.9}Z`,'#8f86a8',L,1.8);ink(q,`M${x-s*.7} ${y-s}L${x} ${y} ${x+s} ${y-s*.2}M${x} ${y}L${x+s*.5} ${y+s}`,null,'#ffb84a',2.4);ink(q,`M${x-s*.7} ${y-s}L${x} ${y} ${x+s} ${y-s*.2}`,null,'#fff6d0',1)}
  return c});
function drawStars8(t,dt){const m=mini,D=m.D,J=stMoth(m,D);t=calm?0:t;
  miniRoom(t,dt,{way:D*.45,gy:508,veil:'#e8d8b0',front:1,
    back:(n,lights)=>onBoard(lights,lit=>{const{x0,x1,y0,y1}=MV;
      /* 발아래의 구름바다 */
      stClouds(D,t,0,x1,x0,y1);
      m.q.laps.forEach((s,i)=>{if(!i)return;const X=s-D+STEP8.x;if(!onView(X,200))return;const on=D>=s-6,a=PROPS[8][0];putAt(a,X+70,396,.9);if(on)shine(g,'#ffe08a',X+70,280,90,.6);lit(X+70,290,on?190:90,'#ffe08a',on?.9:.35);
        for(const o of[-40,180]){g.globalAlpha=on?1:.6;g.drawImage(lanternArt,X+o-10,345+Math.sin(t*1.6+o)*3,20,29);g.globalAlpha=1;if(on)lit(X+o,360,100,'#ffd376',.7)}})}),
    body(n,lights){onBoard(lights,lit=>{
        m.O.forEach((o,i)=>{const q=stAt(m,o,i,D),w=o.w;if(!onView(q.x,w/2+330))return;
          if(o.k==='i'){const v=w===760?0:w===470?1:2;g.drawImage(isleArt(v),q.x-w/2-ISLE8.pad,q.y-ISLE8.up,w+ISLE8.pad*2,ISLE8.h);lit(q.x-w*.25,q.y+20,150,'#ffd98a',.4);lit(q.x+w*.25,q.y+20,150,'#ffd98a',.4);return}
          const k=w/120,U=1-q.u,vr=(o.v+i)%4;if(U>0){ /* 오른쪽 위에서 떨어져 와요 */
            const e=U*U,x=q.x+e*330,y=q.y-e*560;if(U>.98)return;g.save();g.translate(x,y+10);g.rotate(.53);g.scale(k*.9,k*(.6+U*.9));g.globalAlpha=Math.min(1,U*3);put2(starTail);g.restore();g.globalAlpha=1;g.save();g.translate(x,y);g.rotate(U*2.4);g.scale(k,k);put2(starRocks[vr]);put2(starCracks[vr]);g.restore();shine(g,'#ffe6a8',x,y+8,54*k,.7);lit(x,y+10,150,'#ffd98a',.9);return}
          /* 막 멈춘 순간: 빛의 고리와 흩어지는 별 먼지 */
          const land=(250-(o.s-D))/90,a=m.lit[i]===undefined?-1:D-m.lit[i];if(land<1&&land>=0&&trim<2){const e=1-(1-land)**2;stRing(q.x,q.y+10,w*(.4+.55*e),.7*(1-land));if(!calm)for(let z=0;z<8;z++){const f=z*TAU/8+i;shine(g,z%3?'#ffe6a8':'#cfdcff',q.x+Math.cos(f)*w*(.3+.5*e),q.y+14+Math.sin(f)*26*e+land*land*34,7*(1-land)+2,1-land)}}
          if(q.off){ /* 꺼진 별: 부서져 불티와 함께 떨어지고, 식은 돌이 흐리게 남았다가 다시 달아올라요 */
            const p=q.off/.2;if(p<1&&trim<2){for(let z=0;z<7;z++){const s=z-3,X=q.x+s*w*.13*(1+p*.7),Y=q.y+22+z%3*8-Math.sin(p*2.2)*10+p*p*(150+z%3*40);g.save();g.translate(X,Y);g.rotate(s*p*1.6+z);g.scale(k*(1.1-z%3*.22),k*(1.1-z%3*.22));g.globalAlpha=1-p*p;put2(stBits[z%3]);g.restore();if(z%2)shine(g,'#ff9a4a',X+6,Y-p*40,9*(1-p),1-p)}g.globalAlpha=1;lit(q.x,q.y+30+p*80,120*(1-p),'#ffb45e',.7)}
            g.save();g.translate(q.x,q.y+22*(1-q.off));g.scale(k,k);g.globalAlpha=(.12+.4*q.off)*clamp(p,0,1);put2(starRocks[vr]);g.globalAlpha=Math.max(0,q.off-.55)*1.3;put2(starCracks[vr]);g.restore();g.globalAlpha=1;return}
          const j=q.hot>.45?Math.sin(t*46+i)*2.2*(q.hot-.45):0,hit=a>=0&&a<70?1-a/70:0;g.save();g.translate(q.x+j,q.y+hit*3);g.scale(k,k);
          put2(starRocks[vr]);const f=q.hot?1-q.hot*.86:.86+.1*Math.sin(t*2.4+o.ph);g.globalAlpha=f;put2(starCracks[vr]);if(hit){g.globalCompositeOperation='lighter';g.globalAlpha=hit*.9;put2(starCracks[vr]);g.globalCompositeOperation='source-over'}g.globalAlpha=1;g.restore();
          if(hit)stRing(q.x,q.y,w*(.45+.5*(1-hit)),hit*.8);
          if(q.hot>.12)for(let z=0;z<(q.hot>.5?5:3);z++){const v=(t*1.3+z*.27)%1,s=.34*(1-v*.5);g.save();g.translate(q.x+(z-2)*w*.19,q.y+26+v*v*70);g.rotate(z+v*4);g.scale(s,s);g.globalAlpha=1-v;put2(stBits[z%3]);g.restore()}g.globalAlpha=1;
          lit(q.x,q.y+12,105+w*.4+hit*60,'#ffd98a',Math.min(1,.85*f+hit*.4))});
        /* 풀려난 친구를 받쳐 주는 별빛 */
        for(const e of mineL())if(e.hov>now()&&!e.bub&&!e.g){const x=mnX(e),y=mnY(e)+6;shine(g,'#ffe6a8',x,y,58,.7);stRing(x,y,40,.8);for(let z=0;z<6;z++){const b=t*1.8+z*TAU/6;shine(g,z%2?'#fff6dc':'#ffe08a',x+Math.cos(b)*40,y+Math.sin(b)*8,9,.9)}lit(x,y,150,'#ffe08a',.8)}
        if(J.x>STEP8.rest+8)stMothDraw(m,J,t,n,lit);
        for(const c of m.C){const X=stComet(c,D);if(!onView(X,210)||X<-700)continue;g.save();g.translate(X,c[1]);g.save();g.scale(1+(calm?0:.05*Math.sin(t*23+X)),1+(calm?0:.09*Math.sin(t*31)));put2(cometTail);g.restore();g.rotate(-t*5);put2(cometRock);g.restore();lit(X,c[1],150,'#ffb07a',.85);lit(X+80,c[1],110,'#ff9a5a',.4)}});
      miniGems(m,lights)},
    over:(n,lights)=>onBoard(lights,()=>{const{x1,y0}=MV;for(const c of m.C){const X=stComet(c,D);if(onView(X,20))miniEdgeRed(()=>g.arc(X,c[1],18,Math.PI*.6,Math.PI*1.4),.75,1.5);else if(X>=x1&&X<x1+620)bdArrow(x1-22,c[1],1-(X-x1)/620,t,-1)}
      /* 꺼져 가는 별의 남은 시간: 윗면의 금빛 선이 가운데로 줄어요 */
      m.O.forEach((o,i)=>{if(o.k!=='s'||m.lit[i]===undefined)return;const q=stAt(m,o,i,D);if(!q.hot||!onView(q.x,60))return;const h=o.w*.5*(1-q.hot);g.strokeStyle='#fff0c8';g.lineCap='round';g.lineWidth=2.4;g.globalAlpha=.9;g.beginPath();g.moveTo(q.x-h,q.y-1);g.lineTo(q.x+h,q.y-1);g.stroke();g.globalAlpha=1});
      if(J.warn){const X=STEP8.reach+12,a=J.warn*(calm?.9:.75+.25*Math.sin(t*14));g.save();g.setLineDash([13,10]);hazLine(X,y0+20,X,470,a,2);g.restore();for(const y of[150,250])bdArrow(X-90,y,J.warn,t)}})})}
/* 납작하게 퍼지는 빛의 고리 */
const stRing=(x,y,r,a)=>{g.strokeStyle='#ffe9b0';g.lineWidth=2.2;g.globalAlpha=a;g.beginPath();g.ellipse(x,y,r,r*.2,0,0,TAU);g.stroke();g.globalAlpha=1};
/* 뒤쫓는 별 먹는 나방: 왼쪽 끝에서 날아들어 별을 삼켜요 */
const STMOTH={k:'moth',vx:240,vy:0,g:false,stun:0,max:1,hp:1,x:0,y:-300,f:1,sl0:0,by:new Map()};
function stMothDraw(m,J,t,n,lit){const k=1.55,w=ACT.feast.w,p=J.go?w+J.u*.5:J.warn?w*J.u:w+1.2,X0=J.x-120*k,pw=J.go?1:J.warn?J.u:J.u;
  /* 등 뒤로 밤이 몰려오고, 별빛과 가루가 입으로 빨려 들어가요 */
  if(trim<2){shine(g,'#03040f',X0+20,210,330,pw);shine(g,'#ffcf7a',X0+60,250,190,.4*pw);
    if(!calm){for(let i=0;i<24;i++){const v=(t*(.75+i%4*.13)+i*.137)%1,s=1-v,x=X0+110+s**1.4*(520+i%5*90),y=250+(i%9-4)*66*s+Math.sin(i+v*5)*10,r=5+i%3*3;g.globalAlpha=pw*Math.sin(v*Math.PI);g.drawImage(glow(i%4?'#ffe6a8':'#cfdcff'),x-r*3.4,y-r*.8,r*6.8,r*1.6)}g.globalAlpha=1}}
  g.save();g.translate(J.x-120*k,330+Math.sin(t*2)*10);g.scale(k,k);STMOTH.x=W/2;drawMoth(STMOTH,n,{k:'feast',t0:n-p,n:0},J.warn?J.u:0,!!J.go,p,0,'#ffe9b0',!!J.go);g.restore();lit(X0,200,330,'#ffe08a',.9);if(J.go){lit(J.x-40,300,200,'#ffd98a',.8);if(!calm&&J.u<1){g.strokeStyle='#ffe6a8';for(let i=0;i<3;i++){g.globalAlpha=.6*(1-J.u);g.lineWidth=5-i*1.4;g.beginPath();g.arc(X0,240,150+J.u*(150+i*46),-.9,.9);g.stroke()}g.globalAlpha=1}}}
