/* ===== 자라는 모습: 그림책 속 꼬마로 시작해서, 큰 등불을 되찾을 때마다 정갈한 장비를 갖춘 어른으로 =====
   처음 모양과 마지막 모양을 같은 점의 수로 적어 두고(js/art-looks.js), 단계마다 그 사이를 이어서 구워요.
   그래서 비율, 선의 굵기, 재질(부드러운 천 → 또렷한 금속)이 함께 조금씩 바뀌고, 한 번에 튀지 않아요.
   모습은 지금 방 번호로만 정해요(lookN). 따로 저장하거나 알리는 값이 없어서 다시 켜기, 이어하기, 중간에 들어온 친구도 저절로 맞아요.
   보스를 이긴 방에서는 GROWAT초 뒤에 모두 함께 바뀌어요. 그때의 연출은 growing, 쓰는 곳은 art-hero.js의 hero와 gear예요.
   다른 화면에서 다 자란 모습을 그리려면 hero(g,{...,gw:7})처럼 gw에 단계를 적어요 */
const LOOKTOP=7,GROWSIZE=.92; // GROWSIZE=다 자란 모습을 그리는 크기. 더 크면 여섯이 뒤엉킬 때 적을 많이 가려요
/* a=자란 정도(비율), m=재질과 선(뒤로 갈수록 빨리 또렷해져요) */
const LOOKS=Array.from({length:LOOKTOP+1},(_,n)=>{const a=n/LOOKTOP;return{n,a,m:a**1.25}});
const GROWAT=1.5,GROWLEN=1.5;
/* d번째 방의 모습. won이면 그 방의 보스를 이긴 뒤. 길이가 다른 오늘의 숲도 끝에는 다 자라요 */
const lookN=(d,won=0,s=R.seed)=>{const n=routeOf(s).length;return clamp(Math.round((partOf(d)-1+won)*LOOKTOP/(n-1)),0,LOOKTOP)};
const growU=()=>!camp()&&R.k==='boss'&&R.clear===1?(now()-R.clearAt-GROWAT)/GROWLEN:-1; // 0~1이면 바뀌는 중, 1보다 크면 다 바뀜
/* 큰 나무에서는 처음 모습. 끝까지 깬 뒤의 이야기에서 걸어가는 여섯은 다 자란 모습이에요 */
const lookOf=e=>LOOKS[e.gw!=null?clamp(e.gw|0,0,LOOKTOP):camp()?tale?.k==='end'&&e.x==null?LOOKTOP:0:lookN(R.d,growU()>=1?1:0)];
let LK=LOOKS[0]; // 지금 그리는(굽는) 사람의 모습

/* ----- 굽는 도구 ----- */
const GWK=2.4,GWOUT='#101a2a',GOLDLINE='#dcb05a',NUM=/-?\d*\.?\d+/g; // GWK=그림 1칸의 점 수
const gwPath=(A,B,t)=>{if(t<=0)return A;const b=B.match(NUM);let i=0;return A.replace(NUM,v=>(+v+(b[i++]-v)*t).toFixed(2))};
const gwMix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],t)).toString(16).padStart(2,'0')).join('')};
/* 색의 줄에서 u(0~1) 자리의 색 */
const gwAt=(L,u)=>{const k=u*(L.length-1),i=Math.min(k|0,L.length-2);return gwMix(L[i],L[i+1],k-i)};
const gwBox=d=>{const n=d.match(NUM);let a=1e9,b=1e9,c=-1e9,e=-1e9;for(let i=0;i<n.length;i+=2){a=Math.min(a,n[i]);c=Math.max(c,n[i]);b=Math.min(b,n[i+1]);e=Math.max(e,n[i+1])}return[a,b,c,e]};
const gwPads=[mk(1,1),mk(1,1),mk(1,1)];let gwT={w:1,h:1};
const gwClean=(p,f)=>{const{w,h}=gwT;if(p.width<w||p.height<h){p.width=Math.max(p.width,w);p.height=Math.max(p.height,h)}const z=p.getContext('2d');z.save();z.setTransform(1,0,0,1,0,0);z.beginPath();z.rect(0,0,w,h);z.clip();z.clearRect(0,0,w,h);f(z);z.restore()};
/* 조각 하나: 따로 칠한 뒤 가장자리에만 빛과 그늘을 얹어요. 빛은 늘 왼쪽 위에서 와요. edges=[옮김x, 옮김y, 색, 세기, 번짐] */
function gwPart(q,paint,edges){
  const[P,M,N]=gwPads,{w,h}=gwT;
  gwClean(P,z=>{z.setTransform(q.getTransform());z.lineCap=z.lineJoin='round';paint(z)});
  for(const[dx,dy,col,al,bl]of edges){
    /* 번짐은 조금씩 더 옮긴 모양을 겹쳐서 내요. 사파리에는 번지게 하는 filter가 없어요 */
    const n=bl>1.8?8:bl>.6?5:bl>.25?3:1,L=Math.hypot(dx,dy)||1;
    gwClean(N,z=>{z.globalCompositeOperation='lighter';z.globalAlpha=1/n;for(let i=0;i<n;i++){const k=(1+(n>1?(i/(n-1)-.5)*2*Math.min(.92,bl/L):0))*GWK;z.drawImage(P,0,0,w,h,dx*k,dy*k,w,h)}});
    gwClean(M,z=>{z.drawImage(P,0,0,w,h,0,0,w,h);z.globalCompositeOperation='source-in';z.fillStyle=col;z.fillRect(0,0,w,h);z.globalCompositeOperation='destination-out';z.drawImage(N,0,0,w,h,0,0,w,h)});
    const z=P.getContext('2d');z.save();z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-atop';z.globalAlpha=al;z.drawImage(M,0,0,w,h,0,0,w,h);z.restore()}
  q.save();q.setTransform(1,0,0,1,0,0);q.drawImage(P,0,0,w,h,0,0,w,h);q.restore()}
const gwTile=(x,y,w,h,f)=>{const c=mk(w*GWK,h*GWK),q=c.getContext('2d');gwT={w:c.width,h:c.height};q.scale(GWK,GWK);q.translate(-x,-y);q.lineCap=q.lineJoin='round';f(q);return{c,x,y,w:c.width/GWK,h:c.height/GWK}};
/* 재질. 천은 위에서 아래로, 금속은 옆으로 여러 번 꺾이는 빛 */
const STEEL=['#7d92a5','#e8f1f6','#fbfeff','#b3c4d0','#74899c','#a9bbc8','#5a6f84'],IRON=['#4f5a5e','#a9b4b2','#cfd8d2','#87938f','#525e60','#7c8884','#3c474b'],GILT=['#fff4c4','#e6bd68','#a87a34'];
/* 처음(A)과 마지막(B) 사이의 모양을 칠해요. C=[처음 색들, 마지막 색들], o.metal=마지막이 금속, o.line=선 굵기 배, o.more=모양 안에만 덧그리기, o.t=이어 가는 정도를 따로 */
function gwShape(q,A,B,C,o={}){
  const t=o.t??LK.a,m=o.t??LK.m,d=gwPath(A,B,t),p=new Path2D(d),[x0,y0,x1,y1]=gwBox(d),w=x1-x0,k=o.metal?m:0,lw=.95*(o.line??1)*clamp((m-.06)*1.5,0,1);
  if(lw>.05){q.globalAlpha=clamp(m*2.4,0,1);q.strokeStyle=GWOUT;q.lineWidth=lw*2;q.stroke(p);q.globalAlpha=1}
  gwPart(q,z=>{const f=z.createLinearGradient(x0+w*lerp(.28,0,k),lerp(y0,(y0+y1)/2,k),x0+w*lerp(.72,1,k),lerp(y1,(y0+y1)/2+w*.08,k));for(let i=0;i<7;i++)f.addColorStop(i/6,gwMix(gwAt(C[0],i/6),gwAt(C[1],i/6),m));z.fillStyle=f;z.fill(p);if(o.more){z.save();z.clip(p);o.more(z);z.restore()}},
    [[lerp(1.4,.8,m),lerp(1.7,.85,m),o.lit||'#fffdf2',lerp(.85,.8,m),lerp(1.3,.35,m)],[lerp(-3.2,-2,m),lerp(-2.9,-1.4,m),o.dim||'#33486e',lerp(.46,o.metal?.25:.42,m),lerp(3.6,2,m)]].slice(0,o.flat?1:2))}
const gwLn=(q,d,c,w)=>{q.strokeStyle=c;q.lineWidth=w;q.stroke(new Path2D(d))},gwFl=(q,d,c)=>{q.fillStyle=c;q.fill(new Path2D(d))};
/* 가는 금빛 선. 마지막에 가까울수록 또렷해요 */
const gwTrim=(q,A,B,w=1.4,c=GOLDLINE)=>{const u=clamp((LK.a-.3)/.5,0,1);if(!u)return;q.globalAlpha=u;gwLn(q,gwPath(A,B,LK.a),c,w*lerp(.7,1,u));q.globalAlpha=1};
/* 천의 주름: 번진 선 대신 옅은 선을 겹쳐요 */
const gwFold=(q,A,B,c,w=2.2)=>{const d=gwPath(A,B,LK.a);q.save();for(const[k,a]of[[1.5,.1],[1,.13],[.5,.17]]){q.globalAlpha=a*lerp(.6,1.5,LK.m);gwLn(q,d,c,w*k)}q.restore()};
const gwStar=(q,x,y,r,r2,c,n=4,sy=1)=>{let s='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,v=i%2?r2:r;s+=(i?'L':'M')+(x+Math.cos(a)*v).toFixed(1)+' '+(y+Math.sin(a)*v*sy).toFixed(1)}gwFl(q,s+'Z',c)};
/* 다 자란 머리와 가슴에 맞춰 적은 그림을 지금 단계의 자리와 크기로 옮겨요 */
const gwHead=(q,f)=>{const a=LK.a;q.save();q.translate(lerp(1.5,8,a),lerp(-49.2,-89.5,a));q.scale(lerp(1.573,1,a),lerp(1.37,1,a));q.translate(-8,89.5);f(q);q.restore()};
const gwChest=(q,f)=>{const a=LK.a;q.save();q.translate(3,lerp(-22,-49,a));q.scale(lerp(1.4,1,a),lerp(.42,1,a));q.translate(-3,49);f(q);q.restore()};

/* ----- 구운 그림. 직업, 단계, 빛 색마다 한 벌이고 오래 안 쓴 것부터 버려요 ----- */
const GROWN=new Map(),growKey=(r,n,c)=>r+n+'/'+c;
function growSet(r,n,c){
  const k=growKey(r,n,c);let s=GROWN.get(k);if(s){if(GROWN.size>12){GROWN.delete(k);GROWN.set(k,s)}return s}
  const keep=LK;LK=LOOKS[n];s={};try{for(const p in GWDRAW){const[A,B]=p==='arm'?GWARMS[r]:p==='tail'&&r==='shade'?GWBOX.scarf:GWBOX[p],b=A.map((v,i)=>lerp(v,B[i],LK.a));if(p==='tail'&&!GWTAILS[r]||p==='bud'&&n>4)continue;s[p]=gwTile(...b,q=>GWDRAW[p](q,GWJOB[r],COLORS[c]||COLORS[0],r))}}finally{LK=keep}
  GROWN.set(k,s);growTrim(28);return s}
/* 오래 안 쓴 것부터 n벌만 남겨요 */
function growTrim(n){for(const[k,s]of GROWN){if(GROWN.size<=n)return;for(const p in s)freeArt(s[p].c);GROWN.delete(k)}}
/* 여섯이 한꺼번에 나타나도 화면이 멈추지 않게, 새로 굽는 일은 화면 한 장에 한 사람만 해요. 한동안 그리지 않았다면(처음 켠 화면, 시험용 그림) 모두 구워요 */
const growT={t:-9,cold:true,at:-1};
const growReady=(r,n,c,t)=>{const q=growT;if(q.t!==t){q.cold=!(t-q.t<.25&&t>=q.t);q.t=t}return GROWN.has(growKey(r,n,c))||q.cold||q.at!==t&&(q.at=t,true)};
const gwPut=(g,a)=>g.drawImage(a.c,a.x,a.y,a.w,a.h);
const gwShine=(g,col,x,y,r,a)=>{if(a<=0)return;const k=g.globalAlpha;g.globalAlpha=a*k;g.drawImage(glow(col),x-r,y-r,r*2,r*2);g.globalAlpha=k}; // shine과 달리 흐린 정도를 되돌려 놓아요

/* ----- 바뀌는 순간: 등불이 부풀고, 빛의 띠가 발끝에서 머리로 지나가며 새 모습이 드러나요 ----- */
const growing=e=>{if(e.x==null||e.gw!=null)return 0;const u=growU();return u>0&&u<1&&lookN(R.d)<lookN(R.d,1)?u:0};
function growHero(g,e,t,u){
  const a=lookN(R.d),b=lookN(R.d,1),k=clamp((u-.3)/.4,0,1),y=lerp(6,-124,k*k*(3-2*k)),half=(gw,y0,y1)=>{g.save();g.beginPath();g.rect(-110,y0,220,y1-y0);g.clip();const r=hero(g,{...e,gw},t);g.restore();return r};
  let r;if(calm)r=hero(g,{...e,gw:u<.5?a:b},t);else if(k<=0)r=hero(g,{...e,gw:a},t);else if(k>=1)r=hero(g,{...e,gw:b},t);else{r=half(a,-170,y);half(b,y,40)}
  const c=COLORS[e.c]||COLORS[0],p=Math.sin(Math.PI*u);g.save();g.globalCompositeOperation='lighter';
  gwShine(g,'#ffe2a0',r.lx,r.ly,20+50*p,.8*p);gwShine(g,c,0,-44,80*p+4,.4*p);
  if(!calm&&k>0&&k<1){g.save();g.translate(0,y+6);g.scale(1,.24);gwShine(g,'#ffe2a0',0,0,74,.95);gwShine(g,'#fff6dc',0,0,44,.9);g.restore();g.strokeStyle='#fff3cc';g.lineWidth=1.8;g.globalAlpha=.9;g.beginPath();g.ellipse(0,y+6,34,6.5,0,0,TAU);g.stroke();g.globalAlpha=1}
  g.restore();
  if(u>.7&&e.grew!==R.ep){e.grew=R.ep;ring(e.x,e.y-40,130,c,.7,6);burst(e.x,e.y-46,'#ffe2a0',e===me?22:10);if(e===me&&me.in)[0,2,4,7].forEach((n,i)=>soon(i*.09,()=>chime(n,.8)))}
  return r}
/* 다음 지역의 모습은 보스 문 앞에서 미리 구워 둬요 (js/warm.js) */
function growParts(d){
  const n=lookN(d,1);if(n===lookN(d))return[];const L=new Map();
  for(const e of[me,...allies()])L.set(growKey(e.r,n,e.c),()=>growSet(e.r,n,e.c));return[...L.values()]}
