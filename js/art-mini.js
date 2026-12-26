/* ===== 미니게임의 그림: 원래 그 방의 그림을 그대로 써요 =====
   하늘과 먼 배경 네 겹(drawFar), 땅(paintChunk), 발판(paintPlat), 어둠과 빛의 지도, 맨 앞의 그림자(drawFront), 떠다니는 빛가루까지
   보통 방과 같은 함수로 그려서, 같은 방에서 벌어지는 일처럼 보여요. 놀이는 사물의 자리만 정해요.
   놀이판(가로 1000, 세로 500)을 화면에 꽉 차게 맞추고, 그리는 동안만 카메라 값(sc, vw, vh, cam.x)을 놀이판에 맞춰 바꿔요 */
const MV={S:1,L:0,T:0,x0:-500,x1:500,y0:0,y1:500};
/* o: {way 옆으로 흘러간 거리, up 위로 올라간 거리, gy 땅이 놓이는 높이, dim 어둠의 밝기 곱, back(n,lights), body(n,lights), wash(ctx) 빛 다음에 덮는 색, over(n)} */
function miniRoom(t,dt,o){
  const keep=[sc,vw,vh,cam.x],n=now(),S=Math.min(cv.width/1000,cv.height/500),Z=SCENE[land.zone];sc=S/dpr;vw=cv.width/S;vh=cv.height/S;cam.x=W/2;
  try{dipTick(dt);const K=S,q=calm?0:quake,L=W/2-vw/2+Math.sin(t*83)*q*9,T=-250-vh/2+Math.sin(t*71)*q*9;Object.assign(MV,{S,L,T,line:0,made:0,floors:null,swim:o.swim,x0:-vw/2,x1:vw/2,y0:250-vh/2,y1:250+vh/2});
    const way=o.way||0,FL=L+way,FT=-(o.gy??420)-MV.y0*-1-(o.up||0),lights=[];MV.FL=FL;
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
    /* 휴대폰에서는 먼 배경을 작은 캔버스에 모아 그린 뒤 한 번에 펼쳐요(draw()와 같은 방법) */
    if(touch&&K>FAR){const w=Math.ceil(vw*FAR),h=Math.ceil(vh*FAR);farAt.t=-9;farAt.land=null;if(far.width!==w||far.height!==h){far.width=w;far.height=h}fg.setTransform(1,0,0,1,0,0);fg.globalAlpha=1;fg.globalCompositeOperation='source-over';drawFar(fg,t,FAR,FL,FT,vh);if(o.far){fg.setTransform(FAR,0,0,FAR,0,0);o.far(fg,n)}g.drawImage(far,0,0,cv.width,cv.height)}
    else{drawFar(g,t,K,FL,FT,vh);if(o.far){g.setTransform(K,0,0,K,0,0);o.far(g,n)}}
    g.setTransform(K,0,0,K,-L*K,-T*K);if(!o.swim)miniMoths(n,way,lights);o.back?.(n,lights);
    drawFx(n,-1);o.body(n,lights);drawFx(n,0);miniPuffs(n,dt);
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
    drawFx(n,1);miniSplashes(n);o.over?.(n,lights);
    /* 맨 앞의 그림자와 빛가루 */
    g.setTransform(K,0,0,K,0,0);if(o.front)miniTop(FL,FT);else drawFront(FL,FT);g.globalCompositeOperation='lighter';
    for(let i=0,N=trim?spores.length>>1:spores.length;i<N;i++){const s=spores[i],x=((s.x*vw*1.3-FL*(.4+s.s*.8)+Math.sin(t*.3+s.p)*40)%(vw+60)+vw+60)%(vw+60)-30,y=((s.y*vh+t*(Z.fall||-1)*(7+s.s*13)*(calm?.2:1)-FT*.5)%vh+vh)%vh;shine(g,Z.mote[s.s>.6?0:1],x,y,4+s.s*9,.5*(.6+.4*Math.sin(t*1.7+s.p)))}
    g.globalCompositeOperation='source-over';g.setTransform(K,0,0,K,-L*K,-T*K);drawFx(n,2);miniNames(F,n);
    /* 시작과 되돌아감, 끝의 가림 */
    const m=mini,v=m.ph===0?1-(m.at-MINI.swap)/.55:m.ph===2?Math.sin(clamp(m.at/MINI.back,0,1)*Math.PI)*.6:m.ph===3?(m.at-MINI.land+.45)/.45:0;if(v>0){g.setTransform(1,0,0,1,0,0);g.globalAlpha=Math.min(1,v);g.fillStyle=o.veil||'#0a1a20';g.fillRect(0,0,cv.width,cv.height);g.globalAlpha=1}
    miniTrail(n,dt);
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
  q.save();q.clip(p);q.drawImage(st,(s>0?300:520)*S,0,70*S,h*S,0,0,70,h);const d=q.createLinearGradient(s>0?70:0,0,s>0?10:60,0);d.addColorStop(0,'#02080cd0');d.addColorStop(1,'#02080c00');q.fillStyle=d;q.fillRect(0,up+5,70,h);q.restore();
  const f=q.createLinearGradient(s>0?0:70,0,s>0?28:42,0);f.addColorStop(0,'#0000');f.addColorStop(1,'#000');q.globalCompositeOperation='destination-in';q.fillStyle=f;q.fillRect(-1,-1,72,h+2);return c});
/* 땅 그리기. y=윗면(놀이판), gaps=[[왼쪽,오른쪽]...] 놀이판 가로, way=흘러간 거리.
   벼랑 조각은 안쪽 끝이 옅어지게 구워 두고 땅을 그 밑까지 넣어서 이음매가 보이지 않아요 */
function miniGround(y,way,gaps=[]){const c=miniStrip(),S=miniArt.S,{w,up,h}=STRIP,{x0,x1}=MV,G=[...gaps].sort((a,b)=>a[0]-b[0]),seg=[],pit=[];let a=x0-2;for(const[l,r]of G){if(r<x0||l>x1)continue;pit.push([l,r]);if(l>a)seg.push([a,l,l>x0?1:0]);a=Math.max(a,r)}if(a<x1)seg.push([a,x1+2,0]);
  const Y=y-500-up;for(const[l,r]of pit)miniPit(l,r,Y);
  for(const[l,r]of seg){const cl=l>x0?1:0,cr=r<x1?1:0;let x=l+(cl?32:0);const end=r-(cr?32:0);while(x<end){const u=((x+way)%w+w)%w,ww=Math.max(1,Math.min(w-u,end-x));g.drawImage(c,Math.min(u,w-1)*S,0,Math.max(1,ww*S),h*S,W/2+x,Y,ww+.6,h);x+=ww}if(cl)g.drawImage(miniEdge(-1),W/2+l-8,Y,70,h);if(cr)g.drawImage(miniEdge(1),W/2+r-62,Y,70,h)}
  /* 화면 아래의 남는 곳은 땅속 어둠 */
  const b=Y+h-1,B=MV.y1-500;if(b<B){g.fillStyle=SCENE[land.zone].dark||DARK[land.zone]||'#020a0e';for(const[l,r]of seg)g.fillRect(W/2+l+20*(l>x0),b,r-l-40*(l>x0||r<x1),B-b)}
  miniDress(y,way,pit)}
/* 구덩이 속: 안쪽으로 물러난 어두운 벽과, 바닥에서 옅게 피어오르는 이 지역의 안개 */
const miniEdgeDark=s=>miniPic('edgeDark'+s,S=>{const a=miniEdge(s),c=mk(a.width,a.height),q=c.getContext('2d');q.drawImage(a,0,0);q.globalCompositeOperation='source-atop';q.fillStyle=mix(DARK[land.zone]||'#020a0e',SCENE[land.zone].fog,.13);q.globalAlpha=.84;q.fillRect(0,0,c.width,c.height);/* 풀이 난 윗면은 지워요. 디딜 수 있는 턱처럼 보이면 안 돼요 */q.globalAlpha=1;q.globalCompositeOperation='destination-in';const d=q.createLinearGradient(0,(STRIP.up+16)*S,0,(STRIP.up+66)*S);d.addColorStop(0,'#0000');d.addColorStop(1,'#000');q.fillStyle=d;q.fillRect(0,0,c.width,c.height);return c});
const miniDeep=()=>miniPic('deep',()=>{const c=mk(4,64),q=c.getContext('2d'),d=q.createLinearGradient(0,0,0,64),[r,gg,b]=hex(DARK[land.zone]||'#020a0e');for(const[u,a]of[[0,0],[.25,.5],[1,.96]])d.addColorStop(u,`rgba(${r},${gg},${b},${a})`);q.fillStyle=d;q.fillRect(0,0,4,64);return c});
function miniPit(l,r,Y){const{h}=STRIP,w=r-l,in0=Math.min(30,w*.24),y=Y,n=calm?0:now(),fog=SCENE[land.zone].fog,X=W/2+(l+r)/2;g.drawImage(miniDeep(),W/2+l-6,y+STRIP.up,w+12,h-STRIP.up);
  g.drawImage(miniEdgeDark(1),W/2+l+in0-62,y,70,h);g.drawImage(miniEdgeDark(-1),W/2+r-in0-8,y,70,h);
  if(trim>1)return;for(let i=0;i<3;i++){const u=(n*.13+i/3)%1;shine(g,fog,X+Math.sin(i*2.6+n*.5)*w*.2,Y+158-u*74,w*(.34+.12*i%2),.2*Math.sin(u*Math.PI))}}
/* ----- 땅 위의 꾸밈: 풀숲, 빛버섯, 다가가면 피는 꽃 -----
   흘러간 거리로 자리가 정해져서 땅과 함께 흐르고, 구덩이 위에는 놓이지 않아요. 닿아도 아무 일 없는 것만 있어서 위험한 것과 닮은 것(바위, 가시, 불씨)은 쓰지 않아요 */
const MINIGROW={ // 지역마다 셋. q의 원점은 땅의 윗면
  1:[(q,r)=>{for(const[x,h,a]of[[-15,30,-.5],[-5,42,-.12],[7,37,.24],[17,26,.62]])sprig(q,x,2,h,a,'#1f6f62','#4fb394')},(q,r)=>{for(const[x,h,w]of[[-13,16,8],[2,27,12],[14,14,7]])giant(q,x,1,h,w,r,{stem:'#7fb0b4',lit:'#c9f0ec',cap:'#2f8a9c',top:'#7fd8e0',under:'#c9f6f2',gill:'#5aa9b4'})},(q,r)=>{for(let i=0;i<7;i++){const x=-21+i*7,h=15+r()*20,f=x/22;ink(q,`M${x*.4} 3Q${x*.6} ${-h*.9} ${x+f*9} ${-h*.72}Q${x*.8+f*3} ${-h*.4} ${x*.4+3} 3Z`,i%2?'#1f6f62':'#3f9f80',null)}for(const[x,h]of[[-5,30],[8,24]]){ink(q,`M${x*.5} 0Q${x} ${-h*.5} ${x} ${-h}`,null,'#4fb394',1.6);oval(q,x,-h,3.6,4.6,'#d9fff2');oval(q,x+1,-h+1,2,2.6,'#7fd8c0')}}],
  2:[(q,r)=>{for(const[x,h,w]of[[-16,18,10],[0,34,15],[15,22,11],[25,11,7]])giant(q,x,1,h,w,r,{stem:'#8f80d8',lit:'#d9d0ff',cap:'#6a4bd0',top:'#c39cff',under:'#8fe0f0',gill:'#4a3a9a'})},(q,r)=>{for(let i=0;i<7;i++){const x=-22+i*7,h=14+r()*22,l=(r()-.5)*12;ink(q,`M${x} 3Q${x+l*.2} ${-h*.6} ${x+l} ${-h}`,null,'#4a3fa8',2);oval(q,x+l,-h,3.4,4.4,'#8fe0f0');oval(q,x+l-.8,-h-1,1.4,1.8,'#e6fbff')}},(q,r)=>{for(const[x,h,w]of[[-8,24,18],[14,15,12]])giant(q,x,1,h,w,r,{stem:'#6f86c0',lit:'#cfe6ff',cap:'#3a5aa8',top:'#7fb0e6',under:'#bfe6ff',gill:'#3a4a8a'})}],
  3:[(q,r)=>{for(let i=0;i<9;i++){const x=-24+i*6,h=14+r()*24,l=(r()-.35)*22;ink(q,`M${x} 3Q${x+l*.1} ${-h*.7} ${x+l} ${-h}`,null,i%3?'#5a4248':'#a08078',1.7)}},(q,r)=>{for(const[x,h,w]of[[-13,14,8],[1,23,11],[13,12,7]])giant(q,x,1,h,w,r,{stem:'#a39a78',lit:'#ece6b8',cap:'#8a8a3c',top:'#d9dc7a',under:'#f2f0b0',gill:'#6a6a34'})},(q,r)=>{for(const[x,h,a]of[[-12,30,-.34],[4,42,.08],[15,24,.5]]){q.save();q.translate(x,3);q.rotate(a);ink(q,`M-3 0L-1.4 ${-h}L1.4 ${-h}L3 0Z`,'#2a1c22','#6a4a50',1.2);ink(q,`M0 ${-h*.55}L${8} ${-h*.8}M0 ${-h*.4}L-8 ${-h*.62}`,null,'#3a282e',2);q.restore()}}],
  4:[(q,r)=>{for(let i=0;i<8;i++){const x=-22+i*6,h=20+r()*28,l=(r()-.5)*18;ink(q,`M${x-2} 3Q${x+l*.1} ${-h*.7} ${x+l} ${-h}Q${x+l*.3} ${-h*.5} ${x+2.4} 3Z`,i%2?'#24505c':'#4f8f94')}},(q,r)=>{for(const[x,h,w]of[[-14,20,11],[4,33,14],[17,15,9]]){ink(q,`M${x} 3Q${x+3} ${-h*.5} ${x} ${-h}`,null,'#3f7a80',2);oval(q,x,-h,w,3.4,'#3a7f7c');oval(q,x-1,-h-1,w*.7,1.8,'#7fc0b0')}},(q,r)=>{for(let i=0;i<9;i++)oval(q,-24+i*6,-2-r()*4,4+r()*4,3+r()*3,i%2?'#5f7f88':'#8fa9ac')}],
  5:[(q,r)=>{for(const[x,y,w,h,a]of[[-12,-1,17,15,-.08],[8,0,14,10,.1],[2,-14,11,9,.24]]){q.save();q.translate(x,y);q.rotate(a);ink(q,`M${-w/2} 3V${-h}H${w/2}V3Z`,grad(q,-h,3,'#a9a684','#5f6450','#30362c'),'#12160f',1.8);q.restore()}mossOn(q,-12,-15,7)},(q,r)=>{for(let i=0;i<10;i++){const x=-24+i*5.4,h=12+r()*20,l=(r()-.4)*13;ink(q,`M${x-1.6} 3Q${x+l*.1} ${-h*.7} ${x+l} ${-h}Q${x+l*.3} ${-h*.5} ${x+1.8} 3Z`,i%3?'#465034':'#8a8f5c')}},(q,r)=>{for(const[x,h,a]of[[-12,18,-.3],[2,28,.1],[15,16,.4]]){ink(q,`M${x*.5} 3Q${x*.8} ${-h*.5} ${x} ${-h}`,null,'#4f5c38',2);rose(q,x,-h,.72,a)}}],
  6:[(q,r)=>cluster(q,0,4,30,r,ICEC.mid,6),(q,r)=>{cluster(q,-7,4,22,r,ICEC.near,5);cluster(q,12,4,17,r,ICEC.pink,4)},(q,r)=>{for(let i=0;i<8;i++)prism(q,-24+i*7,4,8+r()*16,3+r()*2,(r()-.5)*.7,i%3?ICEC.near:ICEC.far)}],
  7:[(q,r)=>{drift1(q,0,2,30,14,'#eef7ff','#9fbad6');for(let i=0;i<6;i++){const x=-18+i*7,h=16+r()*16;ink(q,`M${x} 0q${(r()-.5)*8} ${-h*.6} ${(r()-.5)*12} ${-h}`,null,'#8fa2bc',1.5)}},(q,r)=>{drift1(q,-4,2,26,11,'#ffffff','#a9c4de');cluster(q,10,3,18,r,ICEC.far,4)},(q,r)=>drift1(q,0,3,38,17,'#f6fbff','#93aecb')],
  8:[(q,r)=>windGrass(q,-8,2,34,12,r,'#33406e','#8f93a8'),(q,r)=>{windGrass(q,-4,2,24,8,r,'#2c3862','#c9b48a');for(const[x,h]of[[-10,18],[5,27],[15,14]]){ink(q,`M${x} 3Q${x+4} ${-h*.6} ${x+2} ${-h}`,null,'#4a5688',1.7);oval(q,x+2,-h,4,3.4,'#ffe6a0');oval(q,x+1,-h-1,1.8,1.5,'#fffbe6')}},(q,r)=>{for(let i=0;i<7;i++)oval(q,-20+i*6.6,-1-r()*4,4+r()*4,3+r()*3,i%2?'#4a5688':'#7f8ab0');windGrass(q,2,0,22,6,r,'#33406e','#a9a08a')}]};
const miniGrown=v=>{const k='grown'+v;if(!miniArt?.[k]&&MV.made++)return null;return miniPic(k,S=>{const z=land.zone,c=mk(100*S,70*S),q=c.getContext('2d');q.scale(S,S);q.translate(50,60);q.lineCap=q.lineJoin='round';(MINIGROW[z]||MINIGROW[1])[v](q,rngOf(z*13+v));q.setTransform(1,0,0,1,0,0);return relief(c,S,{lit:'#fff6dc',dark:LANDS[z]?.plat.dark||'#5f6f84',gray:.16})})}; // 한 장에 하나씩만 구워요
const MINIDRESS=118;
function miniPatch(i){const M=miniArt.patch??=new Map();let q=M.get(i);if(q)return q;if(M.size>240)M.clear();const r=rngOf(i*977+31*land.zone);q={v:r()*3|0,x:r()*MINIDRESS,s:.72+r()*.42,f:r()<.5?-1:1,grow:r()<.62,herb:r()<.3,hx:r()*MINIDRESS,fl:Array.from({length:3},()=>[r()*MINIDRESS,9+r()*17,['#fff2c4','#bff3ff','#e3c8ff','#fff2c4'][r()*4|0],r()*TAU])};M.set(i,q);return q}
function miniDress(y,way,pit){const{x0,x1}=MV,Y=y-497;if(Y>MV.y1-496)return;const t=calm?0:now(),HX=[],clear=(x,m)=>!pit.some(([l,r])=>x>l-m&&x<r+m),i1=Math.ceil((x1+way+60)/MINIDRESS),herb=herbArts[land.zone]||herbArts[1],L=[];for(const e of fighters())if(e.y>Y-130)HX.push(e.x);
  g.strokeStyle='#4fc09a';g.lineWidth=1.6;
  for(let i=Math.floor((x0+way-60)/MINIDRESS);i<i1;i++){const q=miniPatch(i),X=i*MINIDRESS-way,near=pit.length&&pit.some(([l,r])=>X<r+54&&X+MINIDRESS>l-54);
    if(q.grow&&(!near||clear(X+q.x,52))){const c=miniGrown(q.v);if(c){g.save();g.translate(W/2+X+q.x,Y);g.scale(q.s*q.f,q.s);g.drawImage(c,-50,-60,100,70);g.restore()}}
    if(q.herb&&(!near||clear(X+q.hx,34)))g.drawImage(herb,W/2+X+q.hx-24*q.s,Y+1-38*q.s,48*q.s,40*q.s);
    for(const f of q.fl)if(!near||clear(X+f[0],22)){const x=W/2+X+f[0];let d=155;for(const h of HX){const a=h>x?h-x:x-h;if(a<d)d=a}L.push(f,x,d<120?1-Math.max(0,d-40)/115:.3)}}
  /* 꽃: 줄기는 모아서 한 번에. 누가 지나가면 피어나요 */
  g.globalAlpha=.8;g.beginPath();for(let i=0;i<L.length;i+=3){const f=L[i],x=L[i+1],b=L[i+2],H=f[1]*b,X1=L[i+1]=x+Math.sin(t*1.6+f[3])*2*b;g.moveTo(x,Y);g.quadraticCurveTo(x,Y-H*.6,X1,Y-H)}g.stroke();g.globalAlpha=1;
  for(let i=0;i<L.length;i+=3){const f=L[i],b=L[i+2],s=13.33*b;g.drawImage(petal[f[2]],L[i+1]-s/2,Y-f[1]*b-s/2,s,s)}}
/* 나비 몇 마리: 보통 방에서처럼 싸움터 뒤쪽을 느리게 날아요 */
const miniWing=fxArt(18,26,1,16,q=>{q.scale(.62,.62);ink(q,'M0 0C20 -24 28 -3 3 4C18 8 12 19 0 5Z','#ffeab0')});
function miniMoths(n,way,lights){if(trim>1)return;const t=calm?0:n,{x0}=MV,w=vw+240,c=miniWing.c;for(let i=0;i<4;i++){const X=W/2+x0-120+(((i*w/4+i*61-way*.62+Math.sin(t*.7+i*1.9)*62)%w)+w)%w,Y=-500+150+i*53%130+Math.sin(t*1.3+i*2)*26,k=calm?.8:.35+Math.abs(Math.sin(t*9+i*1.7))*.65;for(const s of[-1,1]){g.save();g.translate(X,Y);g.scale(s*k,1);g.drawImage(c,-1,-16,18,26);g.restore()}lights.push([X,Y,84,'#ffd569',.6])}}
/* 이 지역의 발판. k='b' 가지, 'm' 튀는 버섯 */
function miniPlat(x,y,w0,k='b',v=0,sq=0){const w=k==='m'?122:clamp(Math.round(w0/35)*35,140,210);v&=1; // 너비는 세 가지만 구워서 조금 늘려 써요
  const c=miniPic('plat'+k+w+'_'+v,()=>paintPlat({w,k},v)),s=Math.sin(sq*Math.PI)*.22;g.save();g.translate(W/2+x,y-500);g.scale(w0/w*(1+s*.5),1-s);g.drawImage(c,-w/2-40,-40,w+80,150);g.restore()}
/* 이 지역의 풍경 조각(등롱, 버섯, 나무...). 땅과 함께 흘러요 */
function miniScenery(y,way,lights,seed=5){const L=PROPS[land.zone];if(!L)return;const n=now(),st=360,{x0,x1}=MV;for(let i=Math.floor((x0+way-200)/st);i*st<x1+way+200;i++){const r=rngOf(seed*31+i*977),x=i*st+r()*180-way,a=L[r()<.6?0:1],s=.75+r()*.6,f=r()<.5?-1:1;g.save();g.translate(W/2+x,y-496);g.scale(s*f,s);g.globalAlpha=.9;put2(a);g.globalAlpha=1;PROPGLOW[land.zone]?.({x,a,s,f},n,a===L[0]);g.restore();lights.push([W/2+x,y-500-a.ay*.5*s,130,herbHue(),.4])}}
const herbHue=()=>HERB[land.zone]||'#a9ffd8';
/* 적 그림 빌려 쓰기: 원래 적과 똑같은 그림으로 보이는 장애물 */
const miniMobs={};function miniMob(id,k,x,y,f,o={}){const d=MOBS[k],q=miniMobs[id+k]??={k,id:id%97,w:d.w,h:d.h,s:d.s||1,hp:9,max:9,el:0,hit:-9,stun:0,dead:0,by:new Map(),dots:[],g:true,vx:120,vy:0};Object.assign(q,{x:W/2+x,y:y-500,f,act:null},o);drawMob(q,now())}
/* 물빛 구슬 대신 어느 지역에서나 모으는 빛: 옅은 빛무리 안에서 빛조각이 천천히 돌아요 */
function miniGems(m,lights){const n=now(),t=calm?0:n;m.q.pearls(m).forEach(([x,y],i)=>{if(m.bits>>i&1||x<MV.L-20||x>MV.L+vw+20||y<MV.T-20||y>MV.T+vh)return;const Y=y+(calm?0:Math.sin(n*2+i)*3),a=t*1.9+i,k=Math.cos(a);put2At(beadArt,x,Y);
    g.save();g.translate(x,Y);g.rotate(.12*Math.sin(t*1.3+i));g.save();g.scale(.42+.58*Math.abs(k),1);put2(miniSeed);g.restore();if(k>.8)shine(g,'#ffffff',-2,-4,15*(k-.8)*5,.9);g.restore();
    if(!calm&&!trim)for(let j=0;j<2;j++){const u=(n*.5+j*.5+i*.3)%1;oval(g,x+Math.sin(u*5+i+j*3)*9,Y+4-u*26,1.5*(1-u)+.5,1.5*(1-u)+.5,'#ffe9b4')}lights.push([x,Y,78,'#ffdf9a',.8])})}
const beadArt=fxArt(52,52,26,26,q=>{shine(q,'#ffd98a',0,0,26,.8);q.strokeStyle='#fff0c455';q.lineWidth=1.1;q.beginPath();q.arc(0,0,14.5,.5,2.5);q.stroke();q.beginPath();q.arc(0,0,14.5,3.5,5.7);q.stroke()});
const miniSeed=fxArt(22,28,11,14,q=>{ink(q,'M0 -11L6.5 -3L4.6 6L0 11L-4.6 6L-6.5 -3Z',grad(q,-11,11,'#fffbe6','#ffd98a','#d99a3c'),'#7a5426',1.6);ink(q,'M0 -11L-6.5 -3L-1.4 -1Z','#ffffffcc');ink(q,'M-6.5 -3L-1.4 -1L0 11L-4.6 6Z','#ffe9b4aa');ink(q,'M0 -11L-1.4 -1L6.5 -3',null,'#fff6d6',.9)});
/* ----- 중간 지점 -----
   땅이 있는 놀이에서는 등불 기둥 둘 사이로 줄등이 걸린 문이고, 물속처럼 위아래가 트인 놀이에서는 길게 늘어진 줄등이에요. 지나가면 차례로 켜져요.
   끝(마지막 지점)은 더 크고, 가운데에 큰 등불이 있어요. last를 안 주면 부른 차례로 알아봐요 */
function miniLine(X,lit,lights,y0=0,y1=500,last){const i=++MV.line,m=mini;last??=i===m.q.laps.length-1;if(X<MV.x0-170||X>MV.x1+170)return;const n=now(),t=calm?0:n,Z=m.lineAt??={};
  if(!lit)Z[i]=0;else if(Z[i]===0){Z[i]=n;for(let k=0;k<(last?5:3);k++)burst(W/2+X+(MV.swim?0:(k-(last?2:1))*52),(y1<500&&!MV.swim?y1-190:60+k*130)-500,'#ffd98a',last?9:6);ring(W/2+X,(y1<500&&!MV.swim?y1-120:230)-500,last?190:130,'#ffe2a0',.7,5)}
  const since=lit?n-(Z[i]||-9):0,on=k=>lit?clamp((since-k*.07)/.3,0,1):0,x=W/2+X;
  const lamp=(lx,ly,s,k,sw)=>{const a=on(k),pop=calm?1:1+.3*Math.sin(Math.PI*clamp((since-k*.07)/.45,0,1))*(a>0);g.save();g.translate(lx,ly);g.rotate(calm?0:Math.sin(t*1.4+k*1.3)*.09*sw);if(a)shine(g,'#ffc270',0,15*s,40*s*pop,.75*a);g.scale(s*pop,s*pop);g.globalAlpha=.5+.5*a;g.drawImage(lanternArt,-10,-1,20,29);g.restore();if(a)lights.push([lx,ly+14*s,96*s,'#ffd376',.66*a])};
  if(y1<500&&!MV.swim){const D=last?122:88,k=last?1.16:1,F=y1-497,top=F-206*k,c=miniPost();
    for(const s of[-1,1]){g.save();g.translate(x+s*D,F);g.scale(-s*k,k);g.drawImage(c,-46,-228,92,236);g.restore();lamp(x+s*(D-27*k),F-181*k,1.12*k,s<0?0:last?6:4,1)}
    const sag=last?34:44,ry=u=>top+4*u*(1-u)*sag;g.lineCap='round';for(const[w,col]of[[3.4,'#0a1218cc'],[1.4,'#c9b98a']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x-D,top);g.quadraticCurveTo(x,top+sag*2,x+D,top);g.stroke()}
    const N=last?6:4;for(let j=1;j<N;j++){if(last&&j===3)continue;lamp(x-D+2*D*j/N,ry(j/N),.86,j,1.3)}
    if(last)lamp(x,ry(.5),2,3,.6);if(lit)lights.push([x,F-96,200*k,'#ffc870',.5*on(3)]);return}
  /* 늘어진 줄등 */
  y0=Math.min(y0,MV.y0);const w=u=>Math.sin(t*1.1+u*8.4)*5,H=y1-y0;for(const[lw,col]of[[3.4,'#04101899'],[1.4,'#c9b98a']]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();for(let k=0;k<=14;k++)g.lineTo(x+w(k/14),y0+H*k/14-500);g.stroke()}
  for(let k=1;k<8;k++){const u=k/8,s=k%2?1.05:.78,side=k%2?-1:1;for(const f of[-1,1])oval(g,x+w(u)+f*6,y0+H*u-504,6.5,2.5,lit?'#7fc0a0':'#3f6f68',f*.5);lamp(x+w(u)+side*3,y0+H*u-500,last&&k===4?1.9:s,k,1.4)}}
/* 등불 기둥: 돌 받침, 가는 몸, 안쪽으로 휜 팔. 돌 색은 지역을 따라가요 */
const MINIPOSTC={1:['#b4cbbb','#5f8a80','#22464a'],3:['#c9a394','#6f4a4a','#2c1a20'],4:['#c0d2d4','#64828c','#223a48'],5:['#d6d0a4','#7a7c5c','#30352a']};
const miniPost=()=>miniPic('post',S=>{const c=mk(92*S,236*S),q=c.getContext('2d'),[A,B,C]=MINIPOSTC[land.zone]||['#c4ccd4','#66748a','#26304a'],L='#0c161c',st=(a,b)=>grad(q,a,b,A,B,C),moss=land.zone===1;q.scale(S,S);q.translate(46,228);q.lineCap=q.lineJoin='round';
  for(const[w,y,h]of[[34,6,13],[25,-6,12],[17,-17,10]])ink(q,`M${-w} ${y}L${-w+3} ${y-h}H${w-3}L${w} ${y}Z`,st(y-h,y+4),L,2);
  ink(q,'M-8 -26L-5.500 -186H5.500L8 -26Z',st(-186,-20),L,2);for(const y of[-62,-120])ink(q,`M-10 ${y}H10V${y-7}H-10Z`,st(y-7,y+2),L,1.6);ink(q,'M0 -100l5 8-5 8-5-8Z','#ffd98a','#7a5426',1.2);
  for(const[w,col]of[[9,L],[5.500,B],[1.6,A]])ink(q,'M2 -176C10 -196 24 -200 28 -190',null,col,w);
  ink(q,'M-17 -186Q-7 -190 0 -212Q7 -190 17 -186Q0 -179 -17 -186Z',st(-212,-182),L,2);oval(q,0,-211,3.2,4,'#ffd98a');
  if(moss){mossOn(q,-22,-5,9);mossOn(q,8,-17,7);ink(q,'M-6 -150Q-14 -128 -7 -108Q-13 -92 -8 -78',null,'#3f9f74',1.9);for(const[x,y]of[[-13,-132],[-6,-112],[-12,-94]])oval(q,x,y,4.4,2.6,'#7bd6a0',.6)}
  q.setTransform(1,0,0,1,0,0);return relief(c,S,{lit:'#fff1cf',dark:LANDS[land.zone]?.plat.dark||'#5f6f84'})});
/* 다치는 자리의 가는 선. 원래 적의 예고와 같은 색과 굵기예요 */
const miniEdgeRed=(f,a=.6,w=1.6)=>{g.save();g.lineCap=g.lineJoin='round';haz2(f,a,w);g.restore()};
/* 구덩이의 양 끝 */
const miniPits=(gaps,y)=>{for(const[l,r]of gaps)if(r>MV.x0-20&&l<MV.x1+20)miniEdgeRed(()=>{g.moveTo(W/2+l-20,y-499);g.quadraticCurveTo(W/2+l,y-499,W/2+l+3,y-478);g.moveTo(W/2+r+20,y-499);g.quadraticCurveTo(W/2+r,y-499,W/2+r-3,y-478)},.6,1.4)};
/* 사람. 헤엄칠 때(o.swim)는 몸을 눕혀요. 그림자와 발밑 고리는 draw()와 같은 것이에요 */
const miniLean={};
/* 발밑의 땅: 떠 있을 때 그림자가 떨어질 자리. 밟는 곳은 한 장에 한 번만 받아 와요 */
function miniFloor(e){const P=MV.floors??=mini.q.solid?.(mini,mini.D)||[],x=mnX(e),y=mnY(e)-4;let b=1e9;for(const p of P)if(p[1]>=y&&p[1]<b&&Math.abs(x-p[0])<p[2]/2+4)b=p[1];return b<560?b-500:null}
function miniHero(e,n,t,lights,o){const y=e.y-40,own=e===me,safe=!e.bub&&own&&(e.inv||0)>n,z=miniLean[e.u||'me']??={a:0},vy=clamp((e.vy||0)/520,-1,1),aim=e.bub?.22*Math.sin(t*1.3+(e.seed||0)):o.swim?1.12+vy*.5:0;z.a+=clamp(aim-z.a,-.16,.16);
  const run=o.run&&!e.bub&&e.g?o.run:0,h=Object.create(e,{vx:{value:e.bub?0:o.swim?260:run?Math.max(120,run+e.vx):e.vx||0},g:{value:o.swim&&!e.bub||e.g&&!e.bub},on:{value:null},an:{value:null},x:{value:e.x},y:{value:e.y},f:{value:o.swim||run?1:e.f<0?-1:1}});
  const land=!o.swim&&!e.bub,ringed=own&&land&&e.g&&fighters().length>1;
  if(land){const fl=e.g?e.y:miniFloor(e);if(fl!==null){const k=clamp(1-(fl-e.y)/265,0,1);if(k>0)oval(g,e.x,fl+1,12+15*k,2+3*k,'#042d3890')}
    /* 흙먼지: 달리는 발뒤꿈치와, 내려앉은 자리 */
    if(!calm){if(e.g&&z.g===false&&z.vy>330)miniPuff(e.x,e.y,run,7);else if(e.g&&(run||Math.abs(e.vx||0)>150)&&n>(z.at||0)){z.at=n+(trim?.3:.13);miniPuff(e.x-(h.f<0?-1:1)*13,e.y,run,1)}}}
  z.g=e.g;z.vy=e.vy||0;
  if(ringed)meRing(n,0);
  g.save();if(z.a||e.bub){g.translate(e.x,y);if(e.bub)g.scale(.8,.8);g.rotate(z.a);g.translate(0,42)}else g.translate(e.x,e.y+2);if(safe&&Math.sin(n*22)<-.2)g.globalAlpha=.55;hero(g,h,t);g.restore();g.globalAlpha=1;
  if(ringed)meRing(n,1);
  lights.push([e.x,y,own?215:180,COLORS[e.c]||COLORS[0],(own?.62:.34)*(o.glow??1)]);
  if(e.bub){const T=calm?0:n,k=clamp((n-(e.bubAt||0))/.32,0,1),s=62*(1+Math.sin(t*2.6)*.025)*(calm?1:.55+.45*(1-(1-k)**3)+.1*Math.sin(k*Math.PI));
    g.save();g.translate(e.x,y);g.save();g.rotate(T*.35+(e.seed||0));g.drawImage(miniFilm.c,-s,-s,s*2,s*2);g.restore();g.drawImage(trapArt.c,-s,-s,s*2,s*2);
    for(let i=0;i<4;i++){const u=calm?.3+i*.15:(n*.32+i/4)%1,r=(2+i%3*1.4)*Math.sin(u*Math.PI);if(r>.4)g.drawImage(miniDrop.c,Math.sin(i*2.4+u*4)*30-r*2,26-u*92-r*2,r*4,r*4)}g.restore();lights.push([e.x,y,150,'#cfeaff',.6])}}
/* 갇히는 물방울: 가장자리에만 맺힌 얇은 막(움직이지 않는 빛)과, 그 안에서 천천히 도는 물결 */
const trapArt=fxArt(124,124,62,62,q=>{const d=q.createRadialGradient(-6,-9,18,0,0,57);d.addColorStop(0,'rgba(186,226,240,.02)');d.addColorStop(.66,'rgba(136,196,220,.12)');d.addColorStop(.9,'rgba(170,222,238,.34)');d.addColorStop(.965,'rgba(226,248,255,.82)');d.addColorStop(1,'rgba(226,248,255,0)');q.fillStyle=d;q.beginPath();q.arc(0,0,57,0,TAU);q.fill();
  /* 위의 창빛과 아래의 되비친 빛: 붓으로 문지른 초승달 */
  for(const[a,r,w,l,c]of[[3.95,45,9,.62,'rgba(240,252,255,.16)'],[3.95,46,5,.46,'rgba(248,254,255,.42)'],[3.8,48,2.4,.3,'rgba(255,255,255,.9)'],[.86,47,6,.5,'rgba(255,226,170,.2)'],[.86,49,2.2,.34,'rgba(255,238,204,.55)']]){q.beginPath();q.arc(0,0,r+w/2,a-l,a+l);q.arc(Math.cos(a)*w*.35,Math.sin(a)*w*.35,r-w/2,a+l*.92,a-l*.92,true);q.closePath();q.fillStyle=c;q.fill()}
  oval(q,-20,-39,4.2,2.6,'rgba(255,255,255,.85)',-.5);oval(q,-31,-27,1.9,1.5,'rgba(255,255,255,.7)')});
const miniFilm=fxArt(124,124,62,62,q=>{const r=rngOf(33);q.save();q.beginPath();q.arc(0,0,55,0,TAU);q.clip();q.lineCap='round';for(let i=0;i<13;i++){const a=r()*TAU,R=20+r()*32,l=.7+r()*1.3;q.strokeStyle=['#bfeaff','#a9f2dc','#fff0c4','#d9d0ff'][i%4];for(const[w,al]of[[9+r()*6,.05],[3.4,.1],[1.3,.2]]){q.globalAlpha=al;q.lineWidth=w;q.beginPath();for(let k=0;k<=12;k++){const u=k/12,z=a+l*u,R1=R+Math.sin(u*Math.PI)*7;q.lineTo(Math.cos(z)*R1,Math.sin(z)*R1)}q.stroke()}}q.globalAlpha=1;q.restore()});
const miniDrop=fxArt(20,20,10,10,q=>{q.fillStyle='rgba(180,226,242,.22)';q.beginPath();q.arc(0,0,7.5,0,TAU);q.fill();q.strokeStyle='rgba(230,250,255,.85)';q.lineWidth=1.3;q.stroke();oval(q,-2.8,-2.8,1.8,1.3,'#ffffff',-.6)});
/* 풀려날 때: 막이 찢어져 조각으로 흩어지고 물방울이 튀어요 */
const miniSplash=[];
const miniFreeFx=(x,y)=>{miniSplash.push([x,y,now(),Math.random()*TAU]);if(miniSplash.length>8)miniSplash.shift()};
function miniSplashes(n){for(let i=miniSplash.length;i--;){const[x,y,t0,a0]=miniSplash[i],u=(n-t0)/.55;if(u>=1||u<0){miniSplash.splice(i,1);continue}const e=1-(1-u)**3;g.save();g.translate(x,y);g.lineCap='round';
    for(const[w,c,a]of[[6,'#bfeaff',.35],[2,'#f4fdff',.95]]){g.globalAlpha=a*(1-u);g.lineWidth=w*(1-u*.6);g.strokeStyle=c;g.beginPath();for(let k=0;k<7;k++){const b=a0+k*TAU/7+e*.5,R=54+e*(30+k%3*16),l=.34*(1-u*.7);g.moveTo(Math.cos(b)*R,Math.sin(b)*R);g.arc(0,0,R,b,b+l)}g.stroke()}
    if(!calm)for(let k=0;k<9;k++){const b=a0*2+k*.7,R=40+e*(38+k%4*17),r=(2.4+k%3*1.5)*(1-u*.5);g.globalAlpha=1-u;g.drawImage(miniDrop.c,Math.cos(b)*R-r*2,Math.sin(b)*R+u*u*46-r*2,r*4,r*4)}g.restore()}}
/* 흙먼지: 부드러운 덩어리가 부풀며 옅어져요 */
const MINIDUST={1:'#9fcabb',2:'#b9a0dc',3:'#b08a74',4:'#a9c3cc',5:'#c2b98c',6:'#a9d6ee',7:'#eef5fc',8:'#c2b492'},miniDust=[];
const miniPuff=(x,y,run,k)=>{const t0=now();for(let i=0;i<k&&miniDust.length<40;i++){const s=k>1?(i/(k-1)-.5)*2:0;miniDust.push({x:x+s*12,y:y-2,vx:s*85-run*.55+(Math.random()-.5)*26,vy:-14-Math.random()*(k>1?22:30),r:k>1?13:10,t0,l:.42+Math.random()*.26})}};
function miniPuffs(n,dt){const c=MINIDUST[land.zone]||'#a9b8c0';for(let i=miniDust.length;i--;){const b=miniDust[i],u=(n-b.t0)/b.l;if(u>=1||u<0){miniDust.splice(i,1);continue}b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=1-2.4*dt;const r=b.r*(1+u*1.5);shine(g,c,b.x,b.y-r*.35,r*1.35,.5*(1-u)**1.4)}}
/* ----- 어디까지 왔는지: 위쪽 가운데의 가는 금빛 길 -----
   중간 지점마다 작은 등불이 있고 지나면 켜져요. 목표 글(#top0) 바로 밑이고, 휴대폰에서 알림이 그 자리를 빌리는 동안에는 쉬어요 */
const miniMark=fxArt(16,16,8,8,q=>{ink(q,'M0 -5.500L5.500 0L0 5.500L-5.500 0Z','#fff6d6','#5a4320',1.6);ink(q,'M0 -5.500L-5.500 0L-1 0Z','#ffffff')});
const MINITRAIL={next:0,y:0,hide:0,a:0,ep:-1};
function miniTrail(n,dt){const m=mini,q=m.q,M=MINITRAIL,flat=cv.height/dpr<=480;if(n>M.next||M.ep!==m.ep){M.next=n+.25;if(M.ep!==m.ep){M.ep=m.ep;M.a=0}const e=$('top0'),h=e?.offsetHeight||0;M.y=h?e.offsetTop+h+(flat?6:11):flat?37:56;M.hide=!$('bless').hidden||flat&&$('toast').classList.contains('on')&&M.y<84}
  const goal=M.hide||m.ph===0&&m.at<MINI.swap+.3||m.ph===3&&m.at>MINI.land*.4?0:1;M.a+=clamp(goal-M.a,-dt*4,dt*2.2);if(M.a<.02)return;
  const W0=cv.width/dpr,w=W0<700?120:flat?150:220,x0=W0/2-w/2,y=M.y,end=q.laps.at(-1),p=clamp(m.D/end,0,1),A=M.a,L=q.laps;g.save();g.setTransform(dpr,0,0,dpr,0,0);g.globalAlpha=A*.55;g.fillStyle='#05070a';g.fillRect(x0-3,y-2.5,w+6,5);
  g.globalAlpha=A*.5;g.fillStyle='#c9a96a';g.fillRect(x0,y-.5,w,1);g.globalAlpha=A*.95;g.fillStyle='#e6cc90';g.fillRect(x0,y-1,w*p,2);
  g.globalAlpha=A*.9;g.drawImage(miniMark.c,x0-4,y-4,8,8);
  for(let i=1;i<L.length;i++){const X=x0+w*L[i]/end,on=m.D>=L[i]-1,last=i===L.length-1,s=last?1.3:1;if(on)shine(g,'#ffc270',X,y+1,13*s,.8*A);g.globalAlpha=A*(on?1:.72);g.drawImage(lanternArt,X-5.500*s,y-8*s,11*s,16*s)}
  const X=x0+w*p;shine(g,'#ffdf9a',X,y,12+(calm?0:1.5*Math.sin(n*4)),.9*A);g.globalAlpha=A;g.drawImage(miniMark.c,X-6,y-6,12,12);g.restore()}
/* ----- 땅에서 놀이로, 놀이에서 땅으로 -----
   이 지역의 안개가 세 겹으로 굴러 올라오고 잎과 꽃가루가 바람에 쓸려 가요. 어둠은 맨 끝에만 덮여요.
   쓰는 법: flood:(n,L,T)=>miniVeil(n,L,T,'안개 색'[, 마지막 어둠의 색]) */
const MINIFLY={1:['M0 -8Q7 -3 0 9Q-7 -3 0 -8Z','#4fa57f','#a9e0b4'],2:['M0 -5Q6 -5 5 1Q0 4 -5 1Q-6 -5 0 -5Z','#b48cf5','#efdcff'],3:['M0 -7L4 0L1 7L-3 2Z','#8a4a30','#ffb46a'],5:['M0 -7Q8 -6 5 3Q0 8 -5 3Q-8 -6 0 -7Z','#d9c48a','#fffbe8'],8:['M0 -8Q5 -2 0 8Q-5 -2 0 -8Z','#c9a45a','#fff0c0']};
const miniLeaf=()=>miniPic('leaf',S=>{const[d,a,b]=MINIFLY[land.zone]||['M0 -6L4 0L0 6L-4 0Z','#8fb8d0','#f2fbff'],c=mk(22*S,22*S),q=c.getContext('2d');q.scale(S,S);q.translate(11,11);ink(q,d,grad(q,-8,8,b,a),'#0a161c',1.4);ink(q,'M0 -6V6',null,b,.8);return c});
const miniBank=c=>miniPic('bank'+c,()=>{const w=360,h=150,z=mk(w,h),q=z.getContext('2d'),r=rngOf(71),[R,G,B]=hex(c),up=[R,G,B].map(v=>Math.round(v+(255-v)*.3)),dn=[R,G,B].map(v=>Math.round(v*.62));
  /* 뒤에서 앞으로 겹친 뭉게안개: 위쪽은 밝고 아래로 갈수록 가라앉아요 */
  for(let k=0;k<3;k++)for(let i=0;i<9;i++){const x=(i+r()*.8)*w/9,y=h*(.3+k*.24)+r()*16,l=30+r()*16;for(const o of[-w,0,w]){if(x+o<-60||x+o>w+60)continue;const d=q.createRadialGradient(x+o-l*.2,y-l*.35,l*.1,x+o,y,l);d.addColorStop(0,`rgba(${up},.62)`);d.addColorStop(.55,`rgba(${R},${G},${B},.5)`);d.addColorStop(1,`rgba(${dn},0)`);q.fillStyle=d;q.fillRect(x+o-l,y-l,l*2,l*2)}}
  const d=q.createLinearGradient(0,h*.5,0,h);d.addColorStop(0,`rgba(${dn},0)`);d.addColorStop(1,`rgba(${dn},.9)`);q.fillStyle=d;q.fillRect(0,0,w,h);return z});
/* 처음 알림이 떠 있는 동안 한 장에 하나씩 미리 구워요. 놀이 도중에 구우면 그 순간 화면이 멈칫해요. 다 구웠으면 0 */
function miniBakeOne(){const f=miniArt?.ep===R.ep?miniArt:null;if(!f?.strip)return miniStrip();const L=[['bank'],['edge1',()=>miniEdge(1)],['edge-1',()=>miniEdge(-1)],['edgeDark1',()=>miniEdgeDark(1)],['edgeDark-1',()=>miniEdgeDark(-1)],['deep',miniDeep],['leaf',miniLeaf],['post',miniPost],...[0,1,2].map(v=>['grown'+v,()=>{MV.made=0;miniGrown(v)}])];for(const[k,go]of L)if(go&&!f[k])return go();return 0}
function miniVeil(n,L,T,c,end='#0b1c1e'){const m=mini,u=m.ph===0?clamp((m.at-.4)/(MINI.swap-.45),0,1):m.ph===3?1-clamp((m.at-MINI.land)/1.5,0,1):0;if(u<=0)return;const t=calm?0:n,b=miniBank(c),e=ease(u);g.save();
  for(let k=0;k<(trim>1?2:3);k++){const h=vh*e*(1.32-.3*k)+vh*.05*Math.sin(t*.9+k*2)*e,w=vh*(1.9+.4*k),top=T+vh-h,x0=-((((t*(26+34*k)+k*190)%w)+w)%w);g.globalAlpha=Math.min(1,u*2.2)*(.5+.16*k);for(let x=x0;x<vw;x+=w)g.drawImage(b,L+x,top,w+1,h+8)}
  g.globalAlpha=1;if(u>.45){g.globalAlpha=((u-.45)/.55)**2;g.fillStyle=end;g.fillRect(L,T,vw,vh)}
  if(!calm&&u<.98){const f=miniLeaf();for(let i=0;i<(trim?9:18);i++){const sp=.24+i%5*.07,x=L+(((i*.618+t*sp)%1.2)-.1)*vw,y=T+vh*(((i*.37+t*(.05+i%3*.03))%1.1)-.05)+Math.sin(t*2.2+i)*18,s=.8+i%4*.28;g.save();g.translate(x,y);g.rotate(t*(1.4+i%3)+i);g.scale(s,s*(.35+.65*Math.abs(Math.sin(t*2.6+i))));g.globalAlpha=Math.min(1,u*3)*Math.min(1,(1-u)*6)*.95;g.drawImage(f,-11,-11,22,22);g.restore()}}
  g.restore();g.globalAlpha=1}
function miniNames(F,n){g.textAlign='center';g.lineJoin='round';const put=[];for(const e of[me,...F.filter(o=>o!==me)]){const w=e===me?14:fz(11.5)*e.name.length*.5+4,h=fz(11.5)+3;let y=e.y-(e.bub?112:104);for(let i=0;i<6&&put.some(q=>Math.abs(q[0]-e.x)<q[2]+w&&Math.abs(q[1]-y)<h);i++)y-=h;put.push([e.x,y,w]);
    if(e.bub){const p=calm?0:n*.8,c=e.y-40;g.strokeStyle='#ffe2a0';g.lineWidth=1.8;g.globalAlpha=.55+.3*Math.sin(n*4);g.beginPath();g.arc(e.x,c,64,p,p+1.3);g.stroke();g.beginPath();g.arc(e.x,c,64,p+Math.PI,p+Math.PI+1.3);g.stroke();g.globalAlpha=1}
    if(e===me){g.save();g.translate(e.x,y+(calm?0:Math.sin(n*4)*2));mePin(Math.max(1,.88/sc)*(F.length>1?1.12:.85),myHue());g.restore();continue}
    g.font=`${fz(11.5)}px "Forest Sans",sans-serif`;g.lineWidth=3;g.strokeStyle='#04060ab8';g.globalAlpha=.7;g.strokeText(e.name,e.x,y);g.fillStyle=mix(COLORS[e.c]||COLORS[0],'#ffffff',.45);g.fillText(e.name,e.x,y);g.globalAlpha=1}
  for(let i=nums.length;i--;){const q=nums[i],p=(n-q.t0)/.95;if(p>=1){nums.splice(i,1);continue}if(p<0)continue;g.globalAlpha=p<.6?1:(1-p)/.4;g.font=`700 ${fz(18)}px "Gowun Batang",serif`;g.lineWidth=3.5;g.strokeStyle='#04060ad0';const y=q.y-34*(1-(1-p)**3);g.strokeText(q.s,q.x,y);g.fillStyle=q.c;g.fillText(q.s,q.x,y)}g.globalAlpha=1}
