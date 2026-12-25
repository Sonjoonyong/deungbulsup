/* ===== 별 먹는 나방의 빛 놀이 =====
   나방은 빛을 쫓아요. 식지 않은 별(lodestar)이 땅에 떨어지면 닿은 사람이 머리 위에 들고, 나방은 그 사람만 노려요.
   - 별을 든 사람: 나방을 부르고, 덮치기 직전에 비켜서 땅에 박히게 해요. 박히면 틈이 크게 벌어져요
   - 나머지: 별을 든 사람과 떨어져 때리다가, 별 없는 밤에는 그 빛 안으로 모여요
   - 아무도 안 주우면: 나방이 삼키고 별 조각을 두 번 토해요
   누가 드는지, 떨어뜨리는지, 식는지는 길잡이가 정하고, 맞았는지는 각자 화면에서 정해요. 나머지 공격(seed, floaty, stare, gale, feast)은 bosses3.js에 있어요. */
const LODE={near:50,rise:.6,hold:13,cold:9,every:3.2,lit:120};
MOBS.lodestar={n:'식지 않은 별',hp:9e4,w:26,h:46,sp:0,acts:[],far:0,see:0,gap:[9,9]};KIND.push('lodestar');MOBS.moth.acts.push('plunge','dusk');
const lodes=()=>mobs.filter(z=>z.k==='lodestar'&&!z.dead),tag2=u=>parseInt(String(u).slice(1),36)%1999;
/* 별을 든 사람. 이름표를 숫자로 줄여 a.tx에 실어 보내서 모두의 화면에서 같아요 */
const bearerOf=z=>{const a=z.act;if(a?.k!=='carried')return null;const e=fighters().find(e=>tag2(e.u)===a.tx);return e&&!e.down?e:null};
const starOf=e=>lodes().find(z=>bearerOf(z)===e),lodeX=z=>bearerOf(z)?.x??z.x,baitOf=q=>lodes().map(bearerOf).filter(Boolean).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0]||null;
const dimLode=z=>{z.dead=now();me.acted=1;burst(z.x,z.y-30,'#ffe98a',12)}; // 길잡이만
const dropLode=(z,s=1)=>{z.an++;z.since=now();me.acted=1;mobDo(z,'dropped',Math.round(clamp(z.x+s*150,130,W-130)),0,z.an)}; // 길잡이만
const follow2=(z,a)=>{const e=bearerOf(z);z.hid=true;z.vx=0;if(e){z.x=e.x;z.ex=0}if(!leads())return;
  if(!e)return dropLode(z,Math.random()<.5?-1:1);const b=boss2();if(!b)return dimLode(z);if(now()-a.t0>LODE.hold&&!/plunge|dusk/.test(b.act?.k||''))dimLode(z)};
PROP2.lodestar={calm:1,own(z,t){const b=boss2();z.vx=0;if(!b||isScene(b.act?.k)||b.sig)return dimLode(z);if(t-z.at<LODE.rise||t<(z.lock||0))return;
  const e=fighters().find(e=>!e.down&&Math.abs(e.x-z.x)<LODE.near&&e.y>z.y-130&&!starOf(e));if(e){z.an++;me.acted=1;mobDo(z,'carried',tag2(e.u),0,z.an);return}
  if(t-(z.since||z.at)>LODE.cold&&!b.act&&!b.chain?.length&&!(b.stun>t))b.chain=['gobble']}};

/* 빛을 잃음: 별 없는 밤을 어둠 속에서 맞거나 덮치기에 맞으면 회복도 보호막도 받지 못해요. 별 곁에 가면 돌아와요 */
const rob2=e=>{e.dimT=now()+DIM.d;e.dimAt=now();e.sh=0;pop(e.x,e.y-176,'빛을 잃음','#a99cff',1)},safe2=e=>(e.inv||0)>now()||inDome(e);
const DIM={d:12,near:135},dim2=e=>(e.dimT||0)>now(),undim=(e,say)=>{e.dimT=0;if(say){pop(e.x,e.y-150,'빛 회복!','#bff4ff',1);ring(e.x,e.y-34,90,'#bff4ff',.5,6)}};
/* 별의 열기는 갑옷과 보호막을 지나가요. 나방에게 맞으면 적어도 이만큼은 닳아요. 축복이 적은 오늘의 숲에서는 덜 닳아요. 덤 공격과 머무는 피해는 아니에요 */
const SEAR=[.48,.04],FEWSEAR=[.5,.7,.72],sear2=(e,n,q)=>q?.k==='moth'&&!EXTRA[q.act?.k]?Math.max(n,Math.round(maxHp(e)*(SEAR[0]+SEAR[1]*more())*(dayOf(R.seed)?.62:FEWSEAR[R.n-1]??1)*(1-aidK())*mild())):n; // 거듭 전멸해서 받는 숲의 도움은 여기에도 들어요
/* 쓰러진 사람을 일으키는 빠르기. 셋부터는 나방 앞에서 별을 든 사람이 가야 금방 일어나고, 혼자서는 거의 못 일어나요. 쓰러질 때마다 더 오래 걸려요 */
const dark2=()=>field2?.k==='moth'&&R.n>2&&!dayOf(R.seed),liftBy=(h,e)=>!dark2()?5:(starOf(h)?5:1.2)/(1+.5*Math.max(0,(e.falls|0)-1)),selfUp=()=>dark2()?.3:.6;

/* ----- 공격 ----- */
/* 빛 덮치기: 별을 든 사람 위에 떠 있다가, lock초 전에 자리를 정하고 내리꽂아요 */
const PLUMB={T:[1.7,2.95,4.2],lock:.75,r:155,up:290,rest:1.5},plumbN=a=>a.two?3:2;
/* 별 없는 밤: 빛 밖에 있으면 크게 맞아요(처음 한 번은 덜 아파요). 절반 아래면 한 번 더, 더 작은 빛으로 */
const DUSK={T:[2.3,3.7],r:[165,120],cut:.5},duskN=a=>a.two?2:1,lit2=(x,r)=>lodes().some(z=>Math.abs(lodeX(z)-x)<r);
const GOB={ring:[1.35,1.95],n:12},gobbled=()=>lodes().filter(z=>!z.act||z.act.k==='dropped').sort((a,b)=>a.id-b.id)[0];
function plumb(q,a,p){a.two??=half2(q);a.X??=[];a.B??=[];const n=plumbN(a),i=PLUMB.T.findIndex(T=>p<T+.32);q.g=false;
  if(i<0||i>=n){q.vx=0;q.vy=(ground(q.x)-8-q.y)*9;return}
  const u=PLUMB.T[i]-p;
  if(u>PLUMB.lock){const e=baitOf(q),x=e?e.x:clamp(a.tx+(i?(a.n+i)%2?250:-250:0),140,W-140);q.vx=clamp((x-q.x)*7,-640,640);q.vy=clamp((ground(q.x)-PLUMB.up-q.y)*7,-900,900);if(Math.abs(q.vx)>30)q.f=q.vx>0?1:-1;return}
  if(a.X[i]===undefined){a.X[i]=q.x;a.B[i]=baitOf(q)}
  if(u>0){q.vx=(a.X[i]-q.x)*9;q.vy=u>.17?-26:(ground(q.x)-8-q.y)/Math.max(u,.02);return}
  q.vx=0;q.vy=0;q.y=ground(q.x)-8;if(!once(a,'d'+i))return;
  const X=a.X[i],B=a.B[i];fx.push({foe:1,k:'crack',x:X,y:ground(X),r:PLUMB.r,d:.7,t0:now()});fx.push({k:'nebula',x:X,y:ground(X)-30,r:PLUMB.r*.8,d:.45,t0:now()});shake(X,.4);if(i)sound('thump',{x:X});
  const caught=e=>Math.abs(e.x-X)<PLUMB.r&&low(e,110);hit2(q,a,'p'+i,22,e=>{const c=caught(e);if(c&&!safe2(e))rob2(e);return c});
  if(!B||B.down)return;if(caught(B)&&!(B.dash>0)){const z=starOf(B);if(z&&leads())dropLode(z,B.x<X?-1:1)}
  else{pop(X,ground(X)-170,'땅에 박혔다!','#ffd569',1);ring(X,ground(X)-40,190,'#ffd569',.5,8);if(leads())wedge(q,gritMax(q)*.27)}}
Object.assign(ACT,{
  carried:{w:.5,d:60,free:1,prep:follow2,run:follow2},
  dropped:{w:.01,d:.75,free:1,prep(z){z.hid=true},run(z,a,p){z.hid=true;const u=clamp(p/.6,0,1);a.x0??=z.x;z.vx=0;z.x=lerp(a.x0,a.tx,u);z.ex=0;z.lift=130*Math.sin(u*Math.PI);if(leads())z.lock=now()+.9}},
  plunge:{w:PLUMB.T[0],d:5.75,free:1,prep:plumb,run(q,a,p){plumb(q,a,p);if(p>PLUMB.T[plumbN(a)-1]+PLUMB.rest)done2(q)}},
  dusk:{w:DUSK.T[0],d:4.6,prep(q,a,p){q.vx*=.9;a.two??=half2(q);if(once(a,'no'))q.nights=(q.nights|0)+1;if(leads()&&once(a,'star')&&!lodes().length)spawn('lodestar',clamp(a.tx+(a.n%2?300:-300),200,W-200))},
    run(q,a,p){q.vx=0;const n=duskN(a);DUSK.T.forEach((T,i)=>{if(i>=n||p<T||!once(a,'n'+i))return;fx.push({k:'gloom',x:q.x,y:0,d:.6,t0:now()});shake(me.x,.4);if(i)sound('nova',{x:me.x,v:.8});const L=lodes().map(lodeX);hit2(q,a,'k'+i,26,e=>{const out=!L.some(x=>Math.abs(x-e.x)<DUSK.r[i]);if(out&&!safe2(e)){rob2(e);if(q.nights>1&&!dayOf(R.seed))e.hp=Math.max(1,e.hp-maxHp(e)*DUSK.cut*(1-aidK()))}return out})});if(p>DUSK.T[n-1]+.45)done2(q)}},
  gobble:{w:1.1,d:2.6,free:1,prep(q,a){const z=a.z??=gobbled();if(z){q.vx=clamp((z.x-q.x)*5,-700,700);q.vy=clamp((ground(q.x)-40-q.y)*5,-400,400)}},
    go(q,a){const z=a.z;q.vx=q.vy=0;a.ate=!!z&&!z.dead&&!bearerOf(z);if(!a.ate){pop(q.x,q.y-q.h-30,'빗나감!','#97fadf',1);if(leads())wedge(q,gritMax(q)*.12);done2(q);return}fx.push({k:'nebula',x:q.x,y:q.y-30,r:80,d:.4,t0:now()});if(leads())dimLode(z)},
    run(q,a,p){q.vx=0;q.vy=(flyY(q)-q.y)*3;GOB.ring.forEach((T,i)=>{if(p<T||!once(a,'r'+i))return;sound('spray',{x:q.x});const y=q.y-q.h*.5;ring(q.x,y,80,'#ffe98a',.35,6);for(let j=0;j<GOB.n;j++){const v=(j+i*.5)/GOB.n*TAU;foeShot(q,{k:'mote',x:q.x,y,vx:Math.cos(v)*265,vy:Math.sin(v)*265,r:14,life:4,n:13*q.pow})}})}}});
ACTS.push('carried','dropped','plunge','dusk','gobble');COMBO.moth=['dusk','plunge'];
/* 별을 떨어뜨리고, 나방의 눈길을 별을 든 사람에게 돌려요. field3이 매 순간 불러요 */
function mothTick(q,t){
  each2(e=>{if(!dim2(e))return;e.sh=0;if(t-e.dimAt>.6&&lit2(e.x,DIM.near))undim(e,1)});if(q.stun>t)for(const e of mineL())e.dimT=0;
  for(const e of mineL()){if(e.fallEp!==R.ep){e.fallEp=R.ep;e.falls=0}if(!e.down)e.fell=0;else if(!e.fell){e.fell=1;e.falls++}}
  if(dark2()&&!q.liftSay&&fighters().some(e=>e.down)){q.liftSay=1;if(me.in)toast('별을 든 사람이 곁에 가면 빠르게 부활합니다')}
  if(!q.lodeAt)q.lodeAt=t+4;if(!leads()||isScene(q.act?.k)||q.sig||wiping(q))return;const L=lodes(),e=baitOf(q);
  if(e&&!(q.taunt?.[1]>t+.3))q.taunt=[e.u,t+.3];
  if(L.length>=(more()>=2?2:1)){q.lodeAt=t+LODE.every;return}
  if(t>q.lodeAt&&!q.act&&!(q.stun>t)){q.lodeAt=t+LODE.every;const P=[.1,.26,.74,.9].map(v=>v*W).filter(x=>Math.abs(x-q.x)>380&&!L.some(z=>Math.abs(z.x-x)<700));if(P.length)spawn('lodestar',P[Math.random()*P.length|0])}}

/* ----- 피하는 법과 소리 ----- */
Object.assign(DODGE,{plunge:'별을 든 아군과 거리 두기. 든 사람은 마지막에 피하기',dusk:'별빛 안으로 모이기',gobble:'삼키기 전에 별 줍기'});
FOE_WARN.gather.push('dusk');FOE_ROAR.push('plunge','dusk');Object.assign(FOE_HIT,{plunge:'thump',dusk:'nova',gobble:'gas'});BODY.lodestar='rock';
Object.assign(DODGE2,{
  plunge(e,q,a,p){const i=PLUMB.T.findIndex(T=>p<T);if(i<0||i>=plumbN({two:half2(q)}))return;const mine=baitOf(q),X=a.X?.[i];
    if(X!==undefined)return Math.abs(e.x-X)<PLUMB.r+30?{go:safest(e,x=>Math.abs(x-X)<PLUMB.r+30)}:null;
    if(mine===e)return{go:e.x+(e.x<W/2?1:-1)*60*(i%2?-1:1)};const c=mine?mine.x:q.x;if(Math.abs(e.x-c)<PLUMB.r+60)return{go:safest(e,x=>Math.abs(x-c)<PLUMB.r+60)}},
  dusk(e,q,a,p){const n=half2(q)?2:1,i=DUSK.T.findIndex(T=>p<T);if(i<0||i>=n)return;if(starOf(e))return{go:e.x};const L=lodes().map(lodeX).sort((x,y)=>Math.abs(x-e.x)-Math.abs(y-e.x));if(L.length)return{go:Math.abs(L[0]-e.x)<DUSK.r[i]-60?e.x:L[0]}},
  gobble(e,q,a,p){for(const s of shots)if(s.k==='mote'&&s.by===q&&Math.abs(s.x-e.x)<125&&(e.x-s.x)*s.vx>0&&Math.abs(s.y-(e.y-34))<70)return{jump:1}},
  /* 별이 떨어져 있으면 가까운 사람이 주우러 가요 */
  lodestar(e,react){if(react>9)return null;if(dim2(e)){const x=lodes().map(lodeX).sort((x,y)=>Math.abs(x-e.x)-Math.abs(y-e.x))[0];if(x!==undefined)return x}const z=lodes().filter(z=>!bearerOf(z)&&now()-z.at>react).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];if(!z||starOf(e))return null;const F=fighters().filter(o=>!o.down&&!starOf(o)).sort((a,b)=>Math.abs(a.x-z.x)-Math.abs(b.x-z.x));return F[0]===e?z.x:null}});

/* ----- 그림: 별, 별을 든 사람, 밤 ----- */
MART.lodestar=art2(110,110,55,78,q=>{q.save();q.translate(0,-30);let d='';for(let i=0;i<16;i++){const v=i/16*TAU-Math.PI/2,r=i%2?13:i%4?24:40;d+=`${i?'L':'M'}${Math.cos(v)*r} ${Math.sin(v)*r}`}ink(q,d+'Z',grad(q,-40,40,'#ffffff','#bff4ff','#4aa3c8'),'#1d4a66',2.6);oval(q,0,0,9,9,'#ffffff');q.restore()});MART.lodestar.lit=null;RIM.lodestar='#bff4ff';
const lodeArt=(x,y,n,s=1)=>{shine(g,'#8fe8ff',x,y,(60+(calm?0:6*Math.sin(n*4)))*s,.95);g.save();g.translate(x,y);g.scale(.62*s,.62*s);g.rotate(calm?0:Math.sin(n*1.6)*.25);g.drawImage(MART.lodestar.c,-55,-48,110,110);g.restore()};
const pillar2=(x,a)=>{const y=ground(x);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;const m=g.createLinearGradient(0,y-460,0,y);m.addColorStop(0,'#8fe8ff00');m.addColorStop(1,'#8fe8ff');g.fillStyle=m;g.fillRect(x-15,y-460,30,460);g.restore()};
const edgeX=x=>clamp(x,cam.x-vw/2+34,cam.x+vw/2-34);
function drawLodes(q,n,L,Rt){
  const night=q.act?.k==='dusk'&&!(q.stun>n),p=night?n-q.act.t0:0;
  if(night){const a=q.act,N=duskN({two:a.two??half2(q)}),i=Math.max(0,DUSK.T.findIndex(T=>p<T)),r=DUSK.r[Math.min(i,N-1)],o=clamp(p/.9,0,1)*clamp((DUSK.T[N-1]+.4-p)/.35,0,1),X=lodes().map(lodeX).sort((x,y)=>x-y);let x0=L;
    for(const x of[...X,1e9]){const x1=Math.min(Rt,x-r);if(x1>x0){const w=x1-x0,m=Math.min(60,w/3);g.save();g.globalAlpha=.74*o;const c='#0a0618',G=g.createLinearGradient(x0,0,x1,0);G.addColorStop(0,x0>L?c+'00':c);G.addColorStop(m/w,c);G.addColorStop(1-m/w,c);G.addColorStop(1,x<1e9?c+'00':c);g.fillStyle=G;g.fillRect(x0,-1500,w,2600);g.restore()}x0=Math.max(x0,x+r)}
    for(const x of X){moonBeam(x,r,.34*o);safeSpot(x,r,o)}const T=DUSK.T[Math.min(i,N-1)],u=clamp(1-(T-p)/1.4,0,1);if(u>0&&p<T&&!lit2(me.x,r))circ(me.x,me.y-34,58,u)}
  for(const z of lodes()){const e=bearerOf(z),x=lodeX(z);if(x<L||x>Rt)continue;
    if(e){const y=e.y-168+(calm?0:4*Math.sin(n*3));lodeArt(x,y,n,1);const left=LODE.hold-(n-z.act.t0);if(left>0){g.save();g.globalAlpha=.85;g.strokeStyle='#bff4ff';g.lineWidth=3;g.beginPath();g.arc(x,y,31,-1.57,-1.57+TAU*clamp(left/LODE.hold,0,1));g.stroke();g.restore()}}
    else{const y=ground(x)-(z.act?z.lift||0:0);pillar2(x,.5);lodeArt(x,y-34,n,1.15);if(!z.act){safeSpot2(x,ground(x),LODE.near,.7);const u=(n-(z.since||z.at))/LODE.cold;if(u>.55)spot(x,ground(x),clamp((u-.55)/.45,0,1))}}}
  /* 화면 밖에 떨어진 별은 가장자리에 알려요 */
  for(const z of lodes())if(!bearerOf(z)&&Math.abs(z.x-cam.x)>vw/2){const x=edgeX(z.x),y=cam.y-10,s=Math.sign(z.x-cam.x);shine(g,'#8fe8ff',x,y,40,.9);arrows(x-s*26,y,s,1)}
  for(const e of mineL())if(dim2(e)&&!e.down){shine(g,'#3a1a8a',e.x,e.y-36,80,.9);for(let i=0;i<5;i++){const v=(calm?0:n*2)+i*1.256;oval(g,e.x+Math.cos(v)*30,e.y-36+Math.sin(v)*34,7,7,'#1a0a3acc')}}
  if(dim2(me)&&!me.down){g.save();g.font='900 17px sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#04060acc';g.strokeText('별빛 곁으로! 회복 불가',me.x,me.y-164);g.fillStyle='#cabdff';g.fillText('별빛 곁으로! 회복 불가',me.x,me.y-164);g.restore()}
  const mine=starOf(me);if(mine&&!me.down){const s=q.act?.k==='plunge'?'끝까지 보고 피하기':'나방이 나를 추적 중';g.save();g.font='900 17px sans-serif';g.textAlign='center';g.lineWidth=5;g.strokeStyle='#04060acc';g.strokeText(s,me.x,me.y-212);g.fillStyle='#bff4ff';g.fillText(s,me.x,me.y-212);g.restore()}}
Object.assign(TELL,{carried:()=>{},dropped:()=>{},plunge:()=>{},dusk:(q,a,p)=>shine(g,'#7a5cff',q.x,q.y-q.h*.5,60+120*p,.8),
  gobble:(q,a,p)=>{const z=a.z;if(z&&!bearerOf(z))circ(z.x,ground(z.x)-30,70,p)}});
/* 덮칠 자리: 정해지기 전에는 별을 든 사람을 따라다니고, 정해지면 붉게 차올라요 */
function drawPlumb(q,a,p){const n=plumbN({two:a.two??half2(q)}),i=PLUMB.T.findIndex(T=>p<T);if(i<0||i>=n)return;const X=a.X?.[i],u=PLUMB.T[i]-p;if(X===undefined){if(u<1.15){const x=q.x;band(x-PLUMB.r,x+PLUMB.r,.25,16);beamV(x,3,.5,'#8fe8ff')}}else{const k=clamp(1-u/PLUMB.lock,0,1);band(X-PLUMB.r,X+PLUMB.r,k,34);circ(X,ground(X)-26,PLUMB.r*.62,k);for(const s of[-1,1])arrows(X+s*(PLUMB.r-46),ground(X)-52,s,1)}}
borrow2();
