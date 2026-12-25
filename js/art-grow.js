/* ===== 자라는 모습: 같은 아이가 큰 등불을 되찾을 때마다 조금씩 크고, 장비를 하나씩 갖춰요 =====
   처음 모양과 마지막 모양을 같은 점의 수로 적어 두고(js/art-looks.js), 단계마다 그 사이를 이어서 구워요.
   그리는 법(부드러운 빛과 그늘, 테두리 없음)은 여덟 단계가 모두 같아요. 키, 색의 깊이, 장비만 고르게 자라요.
   모습은 지금 방 번호로만 정해요(lookN). 따로 저장하거나 알리는 값이 없어서 다시 켜기, 이어하기, 중간에 들어온 친구도 저절로 맞아요.
   보스를 이긴 방에서는 GROWAT초 뒤에 모두 함께 바뀌어요. 그때의 연출은 growing, 쓰는 곳은 art-hero.js의 hero와 gear예요.
   다른 화면에서 다 자란 모습을 그리려면 hero(g,{...,gw:7})처럼 gw에 단계를 적어요 */
const LOOKTOP=7,GROWSIZE=[1,1.03,.96]; // GROWSIZE=세 모습을 그리는 크기
/* 크게 세 모습(f)이에요: 0 꼬마(1~3단계), 1 젊은 모험가(4~6단계), 2 완성형(7~8단계). 4단계와 7단계에서 실루엣이 확 바뀌고, 그 안에서는 장비가 나아져요.
   a=비율(art-hero.js의 자리 값: 0 꼬마, 1 어른), u=모양이 자란 정도, w=멋(망토, 무기, 눈매), m=색이 깊어진 정도, leg=길어진 다리, arm=[위팔, 아래팔] 길이, sh=[앞 어깨, 뒤 어깨] 자리 */
const LOOKS=[[0,0,0,0,0,0],[0,.05,.14,0,.14,0],[0,.1,.28,0,.28,0],[1,.6,.74,.84,.74,6],[1,.62,.85,.92,.87,6],[1,.64,1,1,1,6],[2,.97,1.05,1.05,1.05,10],[2,1,1.1,1.1,1.1,11]].map(([f,a,u,w,m,leg],n)=>({n,f,a,u:Math.min(1,u),w:Math.min(1,w),m:Math.min(1,m),leg,arm:[[8+4*a,8+3*a],[15.5,14.5],[18.5,17.5]][f],sh:[[[-8.5,-27-20*a],[12,-27-20*a]],[[-9.5,-57],[13.5,-57]],[[-9.5,-69],[14.5,-69]]][f]}));
const GROWAT=1.5,GROWLEN=1.5;
/* d번째 방의 모습. won이면 그 방의 보스를 이긴 뒤. 길이가 다른 오늘의 숲도 끝에는 다 자라요 */
const lookN=(d,won=0,s=R.seed)=>{const n=routeOf(s).length;return clamp(Math.round((partOf(d)-1+won)*LOOKTOP/(n-1)),0,LOOKTOP)};
const growU=()=>!camp()&&R.k==='boss'&&R.clear===1?(now()-R.clearAt-GROWAT)/GROWLEN:-1; // 0~1이면 바뀌는 중, 1보다 크면 다 바뀜
/* 큰 나무에서는 처음 모습. 끝까지 깬 뒤의 이야기에서 걸어가는 여섯은 다 자란 모습이에요 */
const lookOf=e=>LOOKS[e.gw!=null?clamp(e.gw|0,0,LOOKTOP):camp()?tale?.k==='end'&&e.x==null?LOOKTOP:0:lookN(R.d,growU()>=1?1:0)];
let LK=LOOKS[0]; // 지금 그리는(굽는) 사람의 모습

/* ----- 굽는 도구 ----- */
const GWK=2.4,GWOUT='#22305a3d',GOLDLINE='#d9a650',NUM=/-?\d*\.?\d+/g; // GWK=그림 1칸의 점 수, GWOUT=팔과 손 둘레의 옅은 그늘(검은 테두리는 쓰지 않아요)
const gwPath=(A,B,t)=>{if(t<=0)return A;const b=B.match(NUM);let i=0;return A.replace(NUM,v=>(+v+(b[i++]-v)*t).toFixed(2))};
const gwMix=(a,b,t)=>{a=hex(a);b=hex(b);return'#'+a.map((v,i)=>Math.round(lerp(v,b[i],t)).toString(16).padStart(2,'0')).join('')};
/* 처음 → 마지막 → 멋을 올린 마지막(D). D가 있는 모양은 이것으로 미리 이어서 넘기고 B 자리는 비워요 */
const gwTri=(A,B,D)=>{const d=gwPath(A,B,LK.u);return LK.w&&D?gwPath(d,D,LK.w):d};
/* 색의 줄에서 u(0~1) 자리의 색 */
const gwAt=(L,u)=>{const k=u*(L.length-1),i=Math.min(k|0,L.length-2);return gwMix(L[i],L[i+1],k-i)};
const gwBox=d=>{const n=d.match(NUM);let a=1e9,b=1e9,c=-1e9,e=-1e9;for(let i=0;i<n.length;i+=2){a=Math.min(a,n[i]);c=Math.max(c,n[i]);b=Math.min(b,n[i+1]);e=Math.max(e,n[i+1])}return[a,b,c,e]};
const gwPads=[mk(1,1),mk(1,1),mk(1,1)];let gwT={w:1,h:1};
const gwClean=(p,f)=>{const{w,h}=gwT;if(p.width<w||p.height<h){p.width=Math.max(p.width,w);p.height=Math.max(p.height,h)}const z=p.getContext('2d');z.save();z.setTransform(1,0,0,1,0,0);z.beginPath();z.rect(0,0,w,h);z.clip();z.clearRect(0,0,w,h);f(z);z.restore()};
/* 조각 하나: 따로 칠한 뒤 가장자리에만 빛과 그늘을 얹어요. 빛은 늘 왼쪽 위에서 와요. edges=[옮김x, 옮김y, 색, 세기, 번짐].
   b=[왼쪽, 위, 오른쪽, 아래]를 알면 그 자리만 오려서 칠해요. 큰 그림 속 작은 조각을 구울 때 훨씬 빨라요 */
function gwPart(q,paint,edges,b){
  const[P,M,N]=gwPads,W=gwT,T=q.getTransform();let X=0,Y=0;
  if(b){const L=[[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]]].map(([x,y])=>[T.a*x+T.c*y+T.e,T.b*x+T.d*y+T.f]),x=L.map(v=>v[0]),y=L.map(v=>v[1]);X=Math.max(0,Math.floor(Math.min(...x))-2);Y=Math.max(0,Math.floor(Math.min(...y))-2);
    const w=Math.min(W.w,Math.ceil(Math.max(...x))+2)-X,h=Math.min(W.h,Math.ceil(Math.max(...y))+2)-Y;if(w<=0||h<=0)return;gwT={w,h}}
  const{w,h}=gwT;
  gwClean(P,z=>{z.setTransform(T.a,T.b,T.c,T.d,T.e-X,T.f-Y);z.lineCap=z.lineJoin='round';paint(z)});
  for(const[dx,dy,col,al,bl]of edges){
    /* 번짐은 조금씩 더 옮긴 모양을 겹쳐서 내요. 사파리에는 번지게 하는 filter가 없어요 */
    const n=bl>1.8?8:bl>.6?5:bl>.25?3:1,L=Math.hypot(dx,dy)||1;
    gwClean(N,z=>{z.globalCompositeOperation='lighter';z.globalAlpha=1/n;for(let i=0;i<n;i++){const k=(1+(n>1?(i/(n-1)-.5)*2*Math.min(.92,bl/L):0))*GWK;z.drawImage(P,0,0,w,h,dx*k,dy*k,w,h)}});
    gwClean(M,z=>{z.drawImage(P,0,0,w,h,0,0,w,h);z.globalCompositeOperation='source-in';z.fillStyle=col;z.fillRect(0,0,w,h);z.globalCompositeOperation='destination-out';z.drawImage(N,0,0,w,h,0,0,w,h)});
    const z=P.getContext('2d');z.save();z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-atop';z.globalAlpha=al;z.drawImage(M,0,0,w,h,0,0,w,h);z.restore()}
  q.save();q.setTransform(1,0,0,1,0,0);q.drawImage(P,0,0,w,h,X,Y,w,h);q.restore();gwT=W}
const gwTile=(x,y,w,h,f)=>{const c=mk(w*GWK,h*GWK),q=c.getContext('2d');gwT={w:c.width,h:c.height};q.scale(GWK,GWK);q.translate(-x,-y);q.lineCap=q.lineJoin='round';f(q);return{c,x,y,w:c.width/GWK,h:c.height/GWK}};
/* 조각 하나를 칠해요. 여덟 단계 모두 같은 붓: 위에서 아래로 깊어지는 색, 왼쪽 위의 빛, 오른쪽 아래의 그늘. 테두리 선은 없어요.
   A, B=처음과 마지막 모양, C=[처음 색들, 마지막 색들], o.metal=은은한 윤기(0~1), o.more=모양 안에만 덧그리기, o.t=이어 가는 정도를 따로, o.lit·o.dim=빛과 그늘의 세기 */
function gwShape(q,A,B,C,o={}){
  const t=o.t??LK.u,m=o.t??LK.m,d=B?gwPath(A,B,t):A,p=new Path2D(d),[x0,y0,x1,y1]=gwBox(d),w=x1-x0,h=y1-y0;
  /* 아래에 이미 그린 조각 위에만 지는 옅은 그늘. 바깥으로는 번지지 않아서 테두리처럼 보이지 않아요 */
  if(!o.flat){q.save();q.globalCompositeOperation='source-atop';q.translate(.4,1.1);q.strokeStyle='#1d2a50';for(const[k,a]of[[5.5,.07],[3.4,.1],[1.6,.13]]){q.lineWidth=k;q.globalAlpha=a;q.stroke(p)}q.restore()}
  gwPart(q,z=>{const f=z.createLinearGradient(x0+w*.28,y0,x0+w*.72,y1);for(let i=0;i<7;i++)f.addColorStop(i/6,gwMix(gwAt(C[0],i/6),gwAt(C[1],i/6),m));z.fillStyle=f;z.fill(p);z.save();z.clip(p);
      const k=(o.metal||0)*t;if(k>.02){const s=z.createLinearGradient(x0,y0,x0+w,y0+h*.35);for(const[u,c]of[[.08,'#ffffff00'],[.27,'#ffffffb0'],[.42,'#ffffff20'],[.6,'#ffffff00'],[.78,'#dff0ff5c'],[.95,'#dff0ff00']])s.addColorStop(u,c);z.globalAlpha=k;z.fillStyle=s;z.fillRect(x0,y0,w,h);z.globalAlpha=1}
      o.more?.(z);z.restore()},
    [[1.3,1.6,'#fffdf2',o.lit??.8,1.2],[-3,-2.8,'#33486e',o.dim??.5,3.4]].slice(0,o.flat?1:2),[x0,y0,x1,y1])}
const gwLn=(q,d,c,w)=>{q.strokeStyle=c;q.lineWidth=w;q.stroke(new Path2D(d))},gwFl=(q,d,c)=>{q.fillStyle=c;q.fill(new Path2D(d))};
/* 몇 단계부터 나타나는지. 나타난 단계에는 조금 옅고 작게, 다음 단계에 다 갖춰져요 */
const gwIn=(n0,first=.7)=>LK.n<n0?0:LK.n===n0?first:1;
/* 금빛 선: 깊은 금색 위에 밝은 금색을 가늘게. C=[깊은 색, 밝은 색] */
const GILD=[GOLDLINE,'#ffe9b0'],BRONZE=['#b9773f','#f3c48a'],SILVERLINE=['#a9b4d6','#f6f8ff'];
const gwTrim=(q,A,B,w=1.6,C=GILD,k=1)=>{if(k<=0)return;const d=B?gwPath(A,B,LK.u):A;q.save();q.globalAlpha*=k;gwLn(q,d,C[0],w);q.translate(-.25,-.35);gwLn(q,d,C[1],w*.42);q.restore()};
/* 천의 주름: 번진 선 대신 옅은 선을 겹쳐요 */
const gwFold=(q,A,B,c,w=2.2)=>{const d=B?gwPath(A,B,LK.u):A;q.save();for(const[k,a]of[[1.6,.07],[1,.09],[.5,.11]]){q.globalAlpha=a;gwLn(q,d,c,w*k)}q.restore()};
const gwStar=(q,x,y,r,r2,c,n=4,sy=1)=>{let s='';for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,v=i%2?r2:r;s+=(i?'L':'M')+(x+Math.cos(a)*v).toFixed(1)+' '+(y+Math.sin(a)*v*sy).toFixed(1)}gwFl(q,s+'Z',c)};
/* 내 빛 색이 조각의 둘레에 은은하게 감돌아요. 그림에 함께 구워서 그릴 때는 더 들지 않아요 */
const gwAura=(q,c,k,r=6)=>{k*=clamp((LK.w-.25)/.75,0,1);if(k<=0)return;q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-over';q.shadowColor=c+Math.round(k*255).toString(16).padStart(2,'0');q.shadowBlur=r*GWK;q.drawImage(q.canvas,0,0);q.restore()};
/* 빛나는 보석과 구슬 */
const gwGem=(q,x,y,r,c,ry=r)=>{q.save();q.shadowColor=c;q.shadowBlur=r*1.3*GWK;oval(q,x,y,r,ry,gwMix(c,'#ffffff',.3));q.restore();oval(q,x,y,r,ry,gwMix(c,'#ffffff',.3));oval(q,x-r*.3,y-ry*.32,r*.45,ry*.4,'#ffffff')};

/* ----- 구운 그림. 직업, 단계, 빛 색마다 한 벌이고 오래 안 쓴 것부터 버려요 ----- */
const GROWN=new Map(),growKey=(r,n,c)=>r+n+'/'+c;
function growSet(r,n,c){
  const k=growKey(r,n,c);let s=GROWN.get(k);if(s){if(GROWN.size>12){GROWN.delete(k);GROWN.set(k,s)}return s}
  const keep=LK;LK=LOOKS[n];s={};const C=COLORS[c]||COLORS[0],F=LK.f===2&&GWFORM[r];
  try{for(const p in F||GWDRAW){
    /* 뒤쪽 팔은 앞쪽 팔을 옮겨 어둡게 해요 */
    if(p==='up2'||p==='fo2'){const o=s[p==='up2'?'up':'fo'];s[p]=gwTile(o.x,o.y,o.w,o.h,q=>{q.drawImage(o.c,o.x,o.y,o.w,o.h);gwShade(q)});continue}
    if(F){s[p]=gwTile(...F[p][0],q=>F[p][1](q,C,n));continue}
    if(p==='tail'&&!GWTAILS[r]||p==='pad'&&(n<4||!GWJOB[r].pad)&&!(r==='herb'&&n>1))continue;
    const B=GWBOX[LK.f?1:0],b=B[p+'.'+r]||B[p];if(b)s[p]=gwTile(...b,q=>GWDRAW[p](q,GWJOB[r],C,r))}}finally{LK=keep}
  GROWN.set(k,s);growTrim(22);return s}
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
