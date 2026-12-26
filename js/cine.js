/* ===== 시네마틱: 이야기 장면의 카메라, 층, 빛 =====
   장면 한 컷은 {s:글, who:말하는 이, d:초, cue:[[초,소리]], go(t,w)}이고 go 안에서 shot 하나를 불러요. 글과 차례는 tale-*.js에 있어요.
   자리: 가로 0은 화면 가운데, 세로 0은 땅이고 위가 음수예요. 카메라의 y가 0이면 몇 배로 당겨도 땅은 화면 높이 640에서 CG에 보여요. y가 음수면 올려다봐요.
   얼굴을 가까이: 땅에서 h만큼 위에 있는 것을 화면 가운데에 두려면 y=faceY(h,배율).
   그리는 차례: 하늘과 먼 배경 네 겹 → 땅과 인물 → 어둠과 빛의 지도(게임의 싸움 화면과 같은 방법) → 빛나는 것 → 맨 앞 그림자 → 위아래 검은 띠.
   한 번 구운 그림은 cinePic에 모아 두고 장면이 끝나면 모두 비워요. */
const CG=462,CP=292,BAR0=40,BAR1=102; // 땅의 높이, 카메라가 보는 높이, 위아래 검은 띠
const CN={x:0,y:0,k:1,w:0,L:[],z:1,t:0,d:6};
/* a초에서 b초 사이를 0~1로. 부드럽게 시작하고 멈춰요 */
const span=(t,a,b)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
const wob=(t,f,p=0)=>calm?0:Math.sin(t*f+p); // 움직임 줄이기에서는 멈춰요
const faceY=(h,k)=>(CG-CP)/k-h;
/* 카메라 길: [[초,x,y,배율],...]. 처음과 끝은 천천히, 사이는 이어져요 */
function camPath(t,K){if(calm){const q=K[K.length-1];return[q[1],q[2],q[3]]}let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1]||a,u=clamp((t-a[0])/Math.max(.01,b[0]-a[0]),0,1),v=lerp(u,u*u*(3-2*u),.75);return[1,2,3].map(j=>lerp(a[j],b[j],v))}

/* ----- 구운 그림: 장면마다 새로 굽고 끝나면 비워요 ----- */
let cineArt={};
const cinePic=(k,w,h,paint,S=1)=>cineArt[k]??=(()=>{const s=S*clamp(cv.height/640,.55,1.5)*(touch?.85:1),c=mk(w*s,h*s),q=c.getContext('2d');q.scale(s,s);q.lineCap=q.lineJoin='round';paint(q,c,s);return c})();
function cineFree(){for(const k in cineArt)freeArt(cineArt[k]);cineArt={};freeArt(cineWas.c);cineWas.c=null;cineWas.i=-1}

/* ----- 층: f=0은 하늘처럼 멈춰 있고 1은 인물이 선 자리, 1보다 크면 카메라 앞 ----- */
function lay(f,fn){const n=Math.min(f,1),k=1+(CN.k-1)*(f>1?f:lerp(.25,1,n));g.save();g.translate(CN.w/2,CP);g.scale(k,k);g.translate(-CN.x*f,(CG-CP)*lerp(.62,1,n)-CN.y*lerp(.3,1,n)*(f>1?f:1));fn(k);g.restore()}
const lamp1=(x,y,r,c='#ffc270',a=.8,flat=0)=>{if(a>.01&&CN.on)CN.L.push([x,y,r,c,a,flat])}; // 빛 하나: 어둠을 밝히고 둘레에 번져요. flat이면 밝히기만 해요

/* 이 장면의 지역. 수첩에서 다시 볼 때는 큰 나무에 있으니 그 지역의 그림을 잠깐 빌려 와요 */
function inZone(z,fn){if(land.zone===z&&!land.camp||!z&&land.camp||z===1&&land.camp)return fn(); // 큰 나무의 숲은 이끼 숲과 같은 그림이라 새로 그리지 않아요
  const k=land;land=z?{...land,camp:false,zone:z,q:land.q||[0,1,0,0,1,0]}:{...land,camp:true,zone:1};try{if(z&&zoneArt.zone!==z){zoneForest(z);warm.key=''}return fn()}finally{land=k}}
/* 하늘과 먼 배경. o.ox=배경을 옆으로 옮긴 만큼(좋은 구도를 골라요), o.far=그릴 층 수, o.fog=안개의 세기 */
function setBack(t,o={}){const w=CN.w,Z=SCENE[land.zone],ox=o.ox||0;g.drawImage(skyNow(),0,0,w,640);
  const O=o.orb===0||land.zone<2?null:orbArt[land.zone];lay(.05,()=>{const x=(o.orbX??.16)*w,y=-330+(o.orbY||0);shine(g,Z.sun,x,y,420,.6);if(O)g.drawImage(O,x-O.width*.62,y-O.height*.62,O.width*1.24,O.height*1.24)});
  for(let i=0;i<(o.far??4);i++){const im=backNow(i),f=backs[i][1];lay(f,k=>{const W2=w/2/k+4,L=CN.x*f-W2,R1=CN.x*f+W2;let x=Math.floor((L-ox*f)/LW)*LW+ox*f;for(;x<R1;x+=LW)g.drawImage(im,x,-BASE-(1-f)*18,LW,LH)});
    if(trim>1||i>2)continue;const a=(o.fog??1)*[.34,.26,.16][i]*Z.fogA;if(a>.01){const m=g.createLinearGradient(0,170,0,CG+20);m.addColorStop(0,Z.fog+'00');m.addColorStop(1,Z.fog);g.globalAlpha=a;g.fillStyle=m;g.fillRect(0,170,w,CG-150);g.globalAlpha=1}
    if(i===1&&o.ray!==0)rays(t,o.ray??1,`rgb(${Z.ray})`,`rgba(${Z.ray},0)`)}}
/* 비스듬한 빛줄기 */
function rays(t,a,c0,c1,x0=0,n=5){g.save();g.globalCompositeOperation='lighter';const d=g.createLinearGradient(0,0,0,560);d.addColorStop(0,c0);d.addColorStop(1,c1);g.fillStyle=d;for(let k=0;k<n;k++){const x=x0+(k+.3)/n*CN.w-CN.x*.3,v=(.1+.06*wob(t,.4,k*2))*a;if(v<=0)continue;g.globalAlpha=v;g.beginPath();g.moveTo(x+190,-20);g.lineTo(x+260+k*14,-20);g.lineTo(x+60,600);g.lineTo(x-110-k*12,600);g.fill()}g.restore()}
/* 이 지역의 땅: 평평하게 구운 띠를 이어 붙여요. bend(x)로 높낮이를 줄 수 있어요 */
const FLW=1100,FLU=46,FLH=236;
const floorArt=()=>cineArt['floor'+land.zone]??=(()=>{const S=Math.round(FLW*clamp(cv.height/640*1.25,.8,PX))/FLW,src=(()=>{const k=land;land={...land,camp:false,q:[0,1,0,0,1,0]};try{return paintChunk(0)}finally{land=k}})(),c=mk(FLW*S,FLH*S),q=c.getContext('2d'),cut=(X,ww,x,z=q)=>z.drawImage(src,X*PX,(GT-FLU)*PX,ww*PX,FLH*PX,x,0,ww,FLH);q.scale(S,S);cut(100,FLW,0);
  const e=mk(100*S,FLH*S),z=e.getContext('2d');z.scale(S,S);cut(0,100,0,z);z.globalCompositeOperation='destination-in';const d=z.createLinearGradient(0,0,100,0);d.addColorStop(0,'#0000');d.addColorStop(1,'#000');z.fillStyle=d;z.fillRect(0,0,100,FLH);q.drawImage(e,FLW-100,0,100,FLH);freeArt(e);freeArt(src);return c})();
function floor1(bend,ox=0){const c=floorArt(),S=c.width/FLW,W2=CN.w/2/CN.k+30,x0=CN.x-W2,x1=CN.x+W2,D=DARK[land.zone]||'#020a0e';
  const H=c.height; // 그림의 맨 끝 줄은 반쯤 비칠 수 있어서 빼고, 조금 겹쳐 놓아요. 안 그러면 이어 붙인 자리에 가는 세로줄이 보여요
  if(!bend){for(let x=Math.floor((x0-ox)/FLW)*FLW+ox;x<x1;x+=FLW)g.drawImage(c,1,0,c.width-2,H,x,-FLU,FLW+1.5,FLH)}
  else for(let x=Math.floor(x0/12)*12;x<x1;x+=12){const y=bend(x+6)-FLU;for(let d=0;d<12;){const u=(((x+d-ox)%FLW)+FLW)%FLW,ww=Math.min(12-d,FLW-u),q=clamp(u*S,1,c.width-3);g.drawImage(c,q,0,Math.max(1,Math.min(ww*S,c.width-1-q)),H,x+d,y,ww+.8,FLH);d+=Math.max(ww,.01)}}
  g.fillStyle=D;g.fillRect(x0-20,FLH-FLU-40,x1-x0+40,500)}

/* ----- 빛의 지도: 장면 전체를 amb 색으로 어둡게 하고 빛이 닿은 곳만 밝혀요 ----- */
function castLight(amb,edge=1){const k=lm.width/CN.w,L=CN.L,on=([x,y])=>[CN.w/2+(x-CN.x)*CN.k,CP+(y+CG-CP-CN.y)*CN.k];
  lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.globalAlpha=1;lg.fillStyle=amb;lg.fillRect(0,0,lm.width,lm.height);
  if(edge){const w=lm.width,h=lm.height,d=lg.createRadialGradient(w*.5,h*.46,h*.3,w*.5,h*.46,Math.hypot(w,h)*.56);d.addColorStop(0,'#02061200');d.addColorStop(.6,'#02061255');d.addColorStop(1,'#020612e0');lg.globalAlpha=edge;lg.fillStyle=d;lg.fillRect(0,0,w,h);lg.globalAlpha=1}
  lg.setTransform(k,0,0,k,0,0);lg.globalCompositeOperation='lighter';const P=L.map(q=>[...on(q),q[2]*CN.k,q[3],q[4],q[5]]);for(const[x,y,r,c,a]of P)if(x+r*2>0&&x-r*2<CN.w)shine(lg,c,x,y,r*1.9,Math.min(1,a*.85));
  g.save();g.globalAlpha=1;g.globalCompositeOperation='multiply';g.imageSmoothingQuality='medium';g.drawImage(lm,0,0,CN.w,640);g.globalCompositeOperation='lighter';if(trim<2)for(const[x,y,r,c,a,flat]of P)if(!flat)shine(g,c,x,y,r*.6,Math.min(1,a*.42));g.restore()}
/* 떠다니는 가루: 이 지역의 빛가루나 정한 색. 가까운 것은 크고 흐려요 */
function drift2(t,o={}){const Z=SCENE[land.zone],C=o.c||Z.mote,n=Math.round((o.n??34)*(trim?.5:1)),v=o.v??(Z.fall||-1);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const s=(i*.618)%1,p=i*2.4,near=i%9===0,q=near?2.2:.4+s,x=((i*.381*CN.w*1.3-CN.x*q*.8+wob(t,.35,p)*36)%(CN.w+80)+CN.w+80)%(CN.w+80)-40,y=((i*.733*600+(calm?0:t)*v*(9+s*20)*(near?1.7:1)-CN.y*q*.5)%600+600)%600;shine(g,C[i%C.length],x,y,near?26+s*20:4+s*8,(near?.14:.6)*(o.a??1)*(.6+.4*wob(t,1.5,p)))}g.restore()}
/* 맨 앞의 흐린 풀과 가지. 카메라보다 앞이라 가장 빨리 지나가요 */
function nearDark(a=.94,o={}){if(trim>1)return;const F=frontArt(land.zone||1),s=1.05,w=FW*s,h=FH*s;g.save();g.globalAlpha=a;g.imageSmoothingQuality='medium';const k=1+(CN.k-1)*1.5,x0=-((((CN.x*1.5+(o.ox||0))%w)+w)%w);g.translate(CN.w/2,CP);g.scale(k,k);g.translate(-CN.w/2,-CP);for(let x=x0-w*(k>1?0:1);x<CN.w+w*.2;x+=w){if(o.low!==0)g.drawImage(F.low,x,CG+58-h*.5-CN.y*1.2,w+1,h);if(o.top!==0)g.drawImage(F.top,x,BAR0-h*.2-CN.y*.8,w+1,h)}g.restore()}

/* ----- 한 컷 -----
   o={z:지역(0은 큰 나무), cam:[[초,x,y,배율]], amb:어둠의 색, back:먼 배경 설정이나 직접 그리는 함수, mid(t):땅보다 뒤, main(t):인물, glowing(t):빛의 지도 위에 얹는 것, over(t):맨 앞, floor:0이면 땅 없음, dust, near} */
function shot(t,w,o){CN.w=w;CN.t=t;CN.L=[];CN.on=1;const[x,y,k]=camPath(t,o.cam||[[0,0,0,1],[7,24,0,1.06]]);CN.x=x+wob(t,.6)*2;CN.y=y+wob(t,.47,1)*1.6+(CG-CP)*(1-1/k);CN.k=k;
  inZone(o.z??CN.z,()=>{
    g.save();g.beginPath();g.rect(0,BAR0-1,w,640-BAR0-BAR1+2);g.clip();
    if(typeof o.back==='function')o.back(t);else setBack(t,o.back);
    if(o.mid)lay(1,()=>o.mid(t));
    if(o.floor!==0)lay(1,()=>floor1(o.bend,o.floorX));
    if(o.main)lay(1,()=>o.main(t));
    if(o.amb!==0)castLight(typeof o.amb==='function'?o.amb(t):o.amb||'#6f8f98',o.edge??1);
    if(o.glowing)lay(1,()=>o.glowing(t));
    if(o.dust!==0)drift2(t,o.dust);
    if(o.over)o.over(t);if(o.near!==0)nearDark(.96,o.near);
    g.restore()});
  CN.on=0;g.globalAlpha=1;g.globalCompositeOperation='source-over'}
/* 두 색 사이를 u만큼: 어둠이 걷히거나 짙어질 때 */
const tone=(a,b,u)=>mix(a,b,clamp(u,0,1));

/* ----- 장면 틀이 부르는 것(story.js): 컷이 바뀔 때 앞 그림이 녹아 사라지고, 위아래 검은 띠가 닫혀요 ----- */
const cineWas={c:null,i:-1,k:'',at:0};
function cineCut(){ // 컷이 바뀌는 순간 화면을 한 장 남겨 둬요
  if(!tale||cineWas.k===tale.k&&cineWas.i===tale.i&&cineWas.L===tale.L)return;const first=cineWas.i<0||cineWas.L!==tale.L;Object.assign(cineWas,{k:tale.k,i:tale.i,L:tale.L,at:now(),first,cued:0});
  if(calm)return;const c=cineWas.c||=mk(8,8),W2=Math.ceil(cv.width*.75),H2=Math.ceil(cv.height*.75);if(c.width!==W2||c.height!==H2){c.width=W2;c.height=H2}c.getContext('2d').drawImage(cv,0,0,W2,H2)}
function cineVeil(w){const L=tale.L[tale.i],q=now()-tale.t0,by=L.by||(cineWas.first?'black':'mix'),T=by==='black'?1.1:by==='flash'?.9:.8,u=clamp(q/T,0,1);
  if(u<1&&!calm){if(by==='black'||by==='flash'){if(u<.4&&cineWas.c){g.globalAlpha=1;g.drawImage(cineWas.c,0,0,w,640)}g.globalAlpha=u<.4?u/.4:1-(u-.4)/.6;g.fillStyle=by==='flash'?'#fff3d6':'#01050a';g.fillRect(-9,-9,w+18,660)}else if(cineWas.c){g.globalAlpha=1-ease(u);g.drawImage(cineWas.c,0,0,w,640)}g.globalAlpha=1}
  /* 검은 띠: 글은 아래 띠 안에 앉아요 */
  const b=cineWas.first&&tale.i===0?span(q,0,.7):1;g.fillStyle='#010408';g.fillRect(-9,-9,w+18,9+BAR0*b);g.fillRect(-9,640-BAR1*b,w+18,BAR1+20);
  const d=g.createLinearGradient(0,640-BAR1-46,0,640-BAR1);d.addColorStop(0,'#01040800');d.addColorStop(1,'#010408cc');g.fillStyle=d;g.fillRect(-9,640-BAR1-46,w+18,46.5)}
/* 정한 때에 소리를 내요 */
function cineCue(){const L=tale.L[tale.i],C=L.cue,q=now()-tale.t0;if(C)while(cineWas.cued<C.length&&q>=C[cineWas.cued][0]){const[,k,v,r]=C[cineWas.cued++];k==='chime'?chime(v|0,.7):sound(k,{v:v??.7,rate:r||1})}}
/* 지역의 제목: 몇 번째 등불인지, 어디인지 */
function chapter(t,z){const i=LONG.indexOf(z),a=span(t,.7,1.5)*(1-span(t,4.4,5.2));if(a<=0)return;const w=CN.w,y=BAR0+92;g.save();g.textAlign='center';g.globalAlpha=a;g.save();g.translate(w/2,y+8);g.scale(1,.34);const d=g.createRadialGradient(0,0,10,0,0,330);d.addColorStop(0,'#01060cd0');d.addColorStop(.5,'#01060c80');d.addColorStop(1,'#01060c00');g.fillStyle=d;g.fillRect(-340,-340,680,680);g.restore();
  g.font='700 46px "Gowun Batang",serif';g.fillStyle='#fff2c4';g.shadowColor='#000a';g.shadowBlur=12;g.fillText(ZONES[z].n,w/2,y+12-6*(1-a));g.shadowBlur=0;lampRow(w/2,y+42,i,0,t);g.restore()}
/* 되찾은 등불을 세는 작은 줄. n=지금까지 되찾은 수, pop=방금 켜진 것(0~1) */
function lampRow(x,y,n,pop2=0,t=0){const a=g.globalAlpha;for(let i=0;i<8;i++){const X=x+(i-3.5)*38,on=i<n||i===n&&pop2>0,u=i===n?pop2:1;if(on)shine(g,'#ffb84a',X,y,30*u+(i===n?40*Math.sin(Math.min(1,u)*Math.PI):0),.75*a);g.globalAlpha=a*(on?1:.4);const s=.56*(i===n&&pop2?1+.5*Math.sin(Math.min(1,u)*Math.PI):1);g.drawImage(on?lanternArt:deadLamp,X-20*s,y-29*s,40*s,58*s);g.globalAlpha=a}}
