/* ===== 미니게임의 그림: 원래 그 방의 그림을 그대로 써요 =====
   하늘과 먼 배경 네 겹(drawFar), 땅(paintChunk), 발판(paintPlat), 어둠과 빛의 지도, 맨 앞의 그림자(drawFront), 떠다니는 빛가루까지
   보통 방과 같은 함수로 그려서, 같은 방에서 벌어지는 일처럼 보여요. 놀이는 사물의 자리만 정해요.
   놀이판(가로 1000, 세로 500)을 화면에 꽉 차게 맞추고, 그리는 동안만 카메라 값(sc, vw, vh, cam.x)을 놀이판에 맞춰 바꿔요 */
const MV={S:1,L:0,T:0,x0:-500,x1:500,y0:0,y1:500};
/* o: {way 옆으로 흘러간 거리, up 위로 올라간 거리, gy 땅이 놓이는 높이, dim 어둠의 밝기 곱, back(n,lights), body(n,lights), wash(ctx) 빛 다음에 덮는 색, over(n)} */
function miniRoom(t,dt,o){
  const keep=[sc,vw,vh,cam.x],n=now(),S=Math.min(cv.width/1000,cv.height/500),Z=SCENE[land.zone];sc=S/dpr;vw=cv.width/S;vh=cv.height/S;cam.x=W/2;
  try{dipTick(dt);const K=S,q=calm?0:quake,L=W/2-vw/2+Math.sin(t*83)*q*9,T=-250-vh/2+Math.sin(t*71)*q*9;Object.assign(MV,{S,L,T,x0:-vw/2,x1:vw/2,y0:250-vh/2,y1:250+vh/2});
    const way=o.way||0,FL=L+way,FT=-(o.gy??420)-MV.y0*-1-(o.up||0),lights=[];MV.FL=FL;
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    /* 휴대폰에서는 먼 배경을 작은 캔버스에 모아 그린 뒤 한 번에 펼쳐요(draw()와 같은 방법) */
    if(touch&&K>FAR){const w=Math.ceil(vw*FAR),h=Math.ceil(vh*FAR);farAt.t=-9;farAt.land=null;if(far.width!==w||far.height!==h){far.width=w;far.height=h}fg.setTransform(1,0,0,1,0,0);fg.globalAlpha=1;fg.globalCompositeOperation='source-over';drawFar(fg,t,FAR,FL,FT,vh);if(o.far){fg.setTransform(FAR,0,0,FAR,0,0);o.far(fg,n)}g.drawImage(far,0,0,cv.width,cv.height)}
    else{drawFar(g,t,K,FL,FT,vh);if(o.far){g.setTransform(K,0,0,K,0,0);o.far(g,n)}}
    g.setTransform(K,0,0,K,-L*K,-T*K);o.back?.(n,lights);
    drawFx(n,-1);o.body(n,lights);drawFx(n,0);
    /* 사람 */
    const F=fighters();for(const e of F)if(e!==me)miniHero(e,n,t,lights,o);miniHero(me,n,t,lights,o);
    /* 빛 지도: draw()와 같은 셈 */
    const mood=MOOD[land.zone],dim=o.dim??1,a=[lerp(104,238,bright)*mood[0],lerp(150,250,bright)*mood[1],lerp(168,236,bright)*mood[2]].map(v=>Math.min(255,Math.round(v*dim))).map((v,i)=>Math.min(255,Math.round(v*(o.hue?.[i]??1)))),w=lm.width,h=lm.height;
    lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.fillStyle=`rgb(${a})`;lg.fillRect(0,0,w,h);frameDark();
    const kx=w/vw,ky=h/vh,see=(x,y,r)=>x+r>L&&x-r<L+vw&&y+r>T&&y-r<T+vh;lg.setTransform(kx,0,0,ky,-L*kx,-T*ky);lg.globalCompositeOperation='lighter';for(const[x,y,r,c,al]of lights)if(see(x,y,r*1.9))shine(lg,c,x,y,r*1.9,al*.8);
    g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.imageSmoothingQuality='medium';g.drawImage(lm,0,0,cv.width,cv.height);
    g.setTransform(K,0,0,K,-L*K,-T*K);g.globalCompositeOperation='lighter';
    /* 빛 번짐은 작은 캔버스에 모아 한 번에 더해요 */
    if(trim<2){lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.fillStyle='#000';lg.fillRect(0,0,w,h);lg.setTransform(kx,0,0,ky,-L*kx,-T*ky);lg.globalCompositeOperation='lighter';for(const[x,y,r,c,al]of lights)if(see(x,y,r*.55))shine(lg,c,x,y,r*.55,al*.46);g.setTransform(1,0,0,1,0,0);g.drawImage(lm,0,0,cv.width,cv.height);g.setTransform(K,0,0,K,-L*K,-T*K)}
    for(let i=bits.length;i--;){const b=bits[i];b.l-=dt;if(b.l<=0){bits.splice(i,1);continue}b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=130*dt;if(see(b.x,b.y,10))shine(g,b.c,b.x,b.y,10,Math.min(1,b.l*2))}
    g.globalCompositeOperation='source-over';o.wash?.(n,lights);
    drawFx(n,1);o.over?.(n,lights);
    /* 맨 앞의 그림자와 빛가루 */
    g.setTransform(K,0,0,K,0,0);if(o.front)miniTop(FL,FT);else drawFront(FL,FT);g.globalCompositeOperation='lighter';
    for(let i=0,N=trim?spores.length>>1:spores.length;i<N;i++){const s=spores[i],x=((s.x*vw*1.3-FL*(.4+s.s*.8)+Math.sin(t*.3+s.p)*40)%(vw+60)+vw+60)%(vw+60)-30,y=((s.y*vh+t*(Z.fall||-1)*(7+s.s*13)*(calm?.2:1)-FT*.5)%vh+vh)%vh;shine(g,Z.mote[s.s>.6?0:1],x,y,4+s.s*9,.5*(.6+.4*Math.sin(t*1.7+s.p)))}
    g.globalCompositeOperation='source-over';g.setTransform(K,0,0,K,-L*K,-T*K);drawFx(n,2);miniNames(F,n);
    /* 시작과 되돌아감, 끝의 가림 */
    const m=mini,v=m.ph===0?1-(m.at-MINI.swap)/.55:m.ph===2?Math.sin(clamp(m.at/MINI.back,0,1)*Math.PI)*.6:m.ph===3?(m.at-MINI.land+.45)/.45:0;if(v>0){g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(1,v);g.fillStyle=o.veil||'#0a1a20';g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1}
  }finally{[sc,vw,vh,cam.x]=keep;g.setTransform(1,0,0,1,0,0)}}
/* 아래쪽이 위험한 놀이에서는 맨 앞 그림자를 위쪽만 그려요 */
function miniTop(L,T){if(trim>1)return;const F=frontArt(),w=FW*1.15,h=FH*1.15,x0=-(((L*1.45)%w)+w)%w;g.globalAlpha=.94;for(let x=x0;x<vw;x+=w)g.drawImage(F.top,x,-h*.38,w+1,h);g.globalAlpha=1}
/* 이 지역의 땅으로 만든 평평하고 이어지는 띠. 한 번 구워서 흐르게 해요 */
let miniArt=null; // {ep, S, ...}
function miniPic(k,make){const S=Math.min(2,Math.max(.6,cv.height/500,cv.width/1000))*(touch?.9:1);if(!miniArt||miniArt.ep!==R.ep){miniFree();miniArt={ep:R.ep,S}}return miniArt[k]??=make(miniArt.S)}
function miniFree(){if(miniArt)for(const k in miniArt)if(miniArt[k]?.getContext)freeArt(miniArt[k]);miniArt=null}
const STRIP={w:1100,up:46,h:236};
const flatLand=f=>{const k=land;land={...land,camp:false,q:[0,1,0,0,1,0]};try{return f()}finally{land=k}};
const miniStrip=()=>miniPic('strip',S=>{const src=flatLand(()=>paintChunk(0)),{w,up,h}=STRIP,c=mk(w*S,h*S),q=c.getContext('2d'),cut=(X,Y,ww,x)=>q.drawImage(src,X*PX,(GT-up)*PX,ww*PX,h*PX,x,0,ww,h);q.scale(S,S);cut(100,0,w,0);
  /* 이음새: 끝의 100걸음을 앞부분과 겹쳐서 지워요 */
  const e=mk(100*S,h*S),z=e.getContext('2d');z.scale(S,S);z.drawImage(src,0,(GT-up)*PX,100*PX,h*PX,0,0,100,h);z.globalCompositeOperation='destination-in';const d=z.createLinearGradient(0,0,100,0);d.addColorStop(0,'#0000');d.addColorStop(1,'#000');z.fillStyle=d;z.fillRect(0,0,100,h);q.drawImage(e,w-100,0,100,h);freeArt(e);freeArt(src);return c});
/* 벼랑 끝: 땅 띠의 한 조각을 둥글게 깎아 써요 */
const miniEdge=s=>miniPic('edge'+s,S=>{const st=miniStrip(),{up,h}=STRIP,c=mk(70*S,h*S),q=c.getContext('2d');q.scale(S,S);q.lineJoin='round';const p=new Path2D(s>0?`M0 0H56Q70 ${up} 62 ${up+16}Q50 ${up+34} 55 ${up+62}Q40 ${up+92} 46 ${up+130}Q30 ${up+160} 34 ${h}H0Z`:`M70 0H14Q0 ${up} 8 ${up+16}Q20 ${up+34} 15 ${up+62}Q30 ${up+92} 24 ${up+130}Q40 ${up+160} 36 ${h}H70Z`);
  q.save();q.clip(p);q.drawImage(st,(s>0?300:520)*S,0,70*S,h*S,0,0,70,h);const d=q.createLinearGradient(s>0?70:0,0,s>0?10:60,0);d.addColorStop(0,'#02080cd0');d.addColorStop(1,'#02080c00');q.fillStyle=d;q.fillRect(0,up+5,70,h);q.restore();return c});
/* 땅 그리기. y=윗면(놀이판), gaps=[[왼쪽,오른쪽]...] 놀이판 가로, way=흘러간 거리 */
function miniGround(y,way,gaps=[]){const c=miniStrip(),S=miniArt.S,{w,up,h}=STRIP,{x0,x1}=MV,G=[...gaps].sort((a,b)=>a[0]-b[0]),seg=[];let a=x0-2;for(const[l,r]of G){if(r<x0||l>x1)continue;if(l>a)seg.push([a,l,l>x0?1:0]);a=Math.max(a,r)}if(a<x1)seg.push([a,x1+2,0]);
  const Y=y-500-up;for(const[l,r]of seg){const cl=l>x0?62:0,cr=r<x1?62:0;let x=l+(cl?60:0);const end=r-(cr?60:0);while(x<end){const u=((x+way)%w+w)%w,ww=Math.max(1,Math.min(w-u,end-x));g.drawImage(c,Math.min(u,w-1)*S,0,Math.max(1,ww*S),h*S,W/2+x,Y,ww+.6,h);x+=ww}if(cl)g.drawImage(miniEdge(-1),W/2+l-8,Y,70,h);if(cr)g.drawImage(miniEdge(1),W/2+r-62,Y,70,h)}
  /* 화면 아래의 남는 곳은 땅속 어둠 */
  const b=Y+h-1,B=MV.y1-500;if(b<B){g.fillStyle=SCENE[land.zone].dark||DARK[land.zone]||'#020a0e';for(const[l,r]of seg)g.fillRect(W/2+l+20*(l>x0),b,r-l-40*(l>x0||r<x1),B-b)}}
/* 이 지역의 발판. k='b' 가지, 'm' 튀는 버섯 */
function miniPlat(x,y,w0,k='b',v=0,sq=0){const w=k==='m'?122:clamp(Math.round(w0/35)*35,140,210);v&=1; // 너비는 세 가지만 구워서 조금 늘려 써요
  const c=miniPic('plat'+k+w+'_'+v,()=>paintPlat({w,k},v)),s=Math.sin(sq*Math.PI)*.22;g.save();g.translate(W/2+x,y-500);g.scale(w0/w*(1+s*.5),1-s);g.drawImage(c,-w/2-40,-40,w+80,150);g.restore()}
/* 이 지역의 풍경 조각(등롱, 버섯, 나무...). 땅과 함께 흘러요 */
function miniScenery(y,way,lights,seed=5){const L=PROPS[land.zone];if(!L)return;const n=now(),st=360,{x0,x1}=MV;for(let i=Math.floor((x0+way-200)/st);i*st<x1+way+200;i++){const r=rngOf(seed*31+i*977),x=i*st+r()*180-way,a=L[r()<.6?0:1],s=.75+r()*.6,f=r()<.5?-1:1;g.save();g.translate(W/2+x,y-496);g.scale(s*f,s);g.globalAlpha=.9;put2(a);g.globalAlpha=1;PROPGLOW[land.zone]?.({x,a,s,f},n,a===L[0]);g.restore();lights.push([W/2+x,y-500-a.ay*.5*s,130,herbHue(),.4])}}
const herbHue=()=>HERB[land.zone]||'#a9ffd8';
/* 적 그림 빌려 쓰기: 원래 적과 똑같은 그림으로 보이는 장애물 */
const miniMobs={};function miniMob(id,k,x,y,f,o={}){const d=MOBS[k],q=miniMobs[id+k]??={k,id:id%97,w:d.w,h:d.h,s:d.s||1,hp:9,max:9,el:0,hit:-9,stun:0,dead:0,by:new Map(),dots:[],g:true,vx:120,vy:0};Object.assign(q,{x:W/2+x,y:y-500,f,act:null},o);drawMob(q,now())}
/* 물빛 구슬 대신 어느 지역에서나 모으는 빛 */
function miniGems(m,lights){const n=now();m.q.pearls(m).forEach(([x,y],i)=>{if(m.bits>>i&1||x<MV.L-20||x>MV.L+vw+20||y<MV.T-20||y>MV.T+vh)return;const Y=y+(calm?0:Math.sin(n*2+i)*3);put2At(beadArt,x,Y);lights.push([x,Y,72,'#ffdf9a',.75])})}
const beadArt=fxArt(44,44,22,22,q=>{shine(q,'#ffdf9a',0,0,21,.75);oval(q,0,0,6.5,6.5,'#ffe9b4');oval(q,-1,-1.4,4,3.8,'#fffbea')});
/* 중간 지점의 등불 줄 */
function miniLine(X,lit,lights,y0=0,y1=500){const t=calm?0:now();if(X<MV.x0-40||X>MV.x1+40)return;const w=k=>Math.sin(t*1.1+k*.7)*4,x=W/2+X;y0=Math.min(y0,MV.y0);g.strokeStyle='#c9b98a66';g.lineWidth=1.3;g.beginPath();for(let k=0;k<=12;k++)g.lineTo(x+w(k),lerp(y0,y1,k/12)-500);g.stroke();for(let k=1;k<6;k++){const y=lerp(y0,y1,k/6)-500,X2=x+w(k*2);g.globalAlpha=lit?1:.6;g.drawImage(lanternArt,X2-10,y-12,20,29);g.globalAlpha=1;if(lit)lights.push([X2,y+4,105,'#ffd376',.7])}}
/* 다치는 자리의 가는 선. 원래 적의 예고와 같은 색과 굵기예요 */
const miniEdgeRed=(f,a=.6,w=1.6)=>{g.save();g.lineCap=g.lineJoin='round';haz2(f,a,w);g.restore()};
/* 구덩이의 양 끝 */
const miniPits=(gaps,y)=>{for(const[l,r]of gaps)if(r>MV.x0-20&&l<MV.x1+20)miniEdgeRed(()=>{g.moveTo(W/2+l-20,y-499);g.quadraticCurveTo(W/2+l,y-499,W/2+l+3,y-478);g.moveTo(W/2+r+20,y-499);g.quadraticCurveTo(W/2+r,y-499,W/2+r-3,y-478)},.6,1.4)};
/* 사람. 헤엄칠 때(o.swim)는 몸을 눕혀요 */
const miniLean={};
function miniHero(e,n,t,lights,o){const y=e.y-40,own=e===me,safe=!e.bub&&own&&(e.inv||0)>n,z=miniLean[e.u||'me']??={a:0},vy=clamp((e.vy||0)/520,-1,1),aim=e.bub?.22*Math.sin(t*1.3+(e.seed||0)):o.swim?1.12+vy*.5:0;z.a+=clamp(aim-z.a,-.16,.16);
  const run=o.run&&!e.bub&&e.g?o.run:0,h=Object.create(e,{vx:{value:e.bub?0:o.swim?260:run?Math.max(120,run+e.vx):e.vx||0},g:{value:o.swim&&!e.bub||e.g&&!e.bub},on:{value:null},an:{value:null},x:{value:e.x},y:{value:e.y},f:{value:o.swim||run?1:e.f<0?-1:1}});
  if(!o.swim&&!e.bub&&e.g){oval(g,e.x,e.y+1,25,4.5,'#042d38a6')}
  if(own&&fighters().length>1&&!e.bub&&!o.swim&&e.g){g.save();g.translate(e.x,e.y+2);g.scale(1,.24);g.strokeStyle=myHue();g.lineWidth=2.6;g.globalAlpha=.8;g.beginPath();g.arc(0,0,33,0,TAU);g.stroke();g.restore()}
  g.save();if(z.a||e.bub){g.translate(e.x,y);if(e.bub)g.scale(.8,.8);g.rotate(z.a);g.translate(0,42)}else g.translate(e.x,e.y+2);if(safe&&Math.sin(n*22)<-.2)g.globalAlpha=.55;hero(g,h,t);g.restore();g.globalAlpha=1;
  lights.push([e.x,y,own?215:180,COLORS[e.c]||COLORS[0],(own?.62:.34)*(o.glow??1)]);
  if(e.bub){const s=62*(1+Math.sin(t*2.6)*.025);g.drawImage(trapArt.c,e.x-s,y-s,s*2,s*2);lights.push([e.x,y,150,'#cfeaff',.6])}}
/* 갇히는 물방울: 화면에 떠 있는 얇은 막 */
const trapArt=fxArt(124,124,62,62,q=>{const d=q.createRadialGradient(-8,-12,16,0,0,56);d.addColorStop(0,'rgba(200,232,244,0)');d.addColorStop(.72,'rgba(150,206,226,.1)');d.addColorStop(.93,'rgba(190,230,242,.34)');d.addColorStop(.985,'rgba(232,250,255,.8)');d.addColorStop(1,'rgba(232,250,255,0)');q.fillStyle=d;q.beginPath();q.arc(0,0,56,0,TAU);q.fill();q.lineCap='round';for(const[w,a]of[[7,.12],[3.4,.4]]){q.strokeStyle=`rgba(255,255,255,${a})`;q.lineWidth=w;q.beginPath();q.arc(0,0,46,3.5,4.35);q.stroke()}q.strokeStyle='rgba(255,255,255,.2)';q.lineWidth=3;q.beginPath();q.arc(0,0,47,.4,1);q.stroke()});
function miniNames(F,n){g.textAlign='center';g.lineJoin='round';const put=[];for(const e of[me,...F.filter(o=>o!==me)]){const w=e===me?14:fz(11.5)*e.name.length*.5+4,h=fz(11.5)+3;let y=e.y-(e.bub?112:104);for(let i=0;i<6&&put.some(q=>Math.abs(q[0]-e.x)<q[2]+w&&Math.abs(q[1]-y)<h);i++)y-=h;put.push([e.x,y,w]);
    if(e.bub){const p=calm?0:n*.8,c=e.y-40;g.strokeStyle='#ffe2a0';g.lineWidth=1.8;g.globalAlpha=.55+.3*Math.sin(n*4);g.beginPath();g.arc(e.x,c,64,p,p+1.3);g.stroke();g.beginPath();g.arc(e.x,c,64,p+Math.PI,p+Math.PI+1.3);g.stroke();g.globalAlpha=1}
    if(e===me){const Y=y+(calm?0:Math.sin(n*3)*2);g.beginPath();g.moveTo(e.x-9,Y-12);g.lineTo(e.x+9,Y-12);g.lineTo(e.x,Y);g.closePath();g.lineWidth=5;g.strokeStyle='#04121ccc';g.stroke();g.fillStyle='#ffffff';g.fill();continue}
    g.font=`${fz(11.5)}px "Forest Sans",sans-serif`;g.lineWidth=3;g.strokeStyle='#04060ab8';g.globalAlpha=.7;g.strokeText(e.name,e.x,y);g.fillStyle=mix(COLORS[e.c]||COLORS[0],'#ffffff',.45);g.fillText(e.name,e.x,y);g.globalAlpha=1}
  for(let i=nums.length;i--;){const q=nums[i],p=(n-q.t0)/.95;if(p>=1){nums.splice(i,1);continue}if(p<0)continue;g.globalAlpha=p<.6?1:(1-p)/.4;g.font=`700 ${fz(18)}px "Gowun Batang",serif`;g.lineWidth=3.5;g.strokeStyle='#04060ad0';const y=q.y-34*(1-(1-p)**3);g.strokeText(q.s,q.x,y);g.fillStyle=q.c;g.fillText(q.s,q.x,y)}g.globalAlpha=1}
