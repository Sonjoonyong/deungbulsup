/* ===== 수정 거미, 서리 곰, 별 먹는 나방 =====
   틀(장면, 단단한 몸, 피하는 법을 부르는 곳)은 bosses2.js에 있어요. 여기는 세 보스의 공격과 그림만 있어요. */
Object.assign(B2,{
  spider:{tough:1,few:.32,pow:5,rest:.35,scene:'hall',say:['천장에서 빛을 엮습니다!','이어진 수정을 모두 부수세요'],half:'수정에 비친 그림자가 함께 움직입니다'},
  bear:{tough:1,pow:1.95,rest:.5,scene:'den',say:['눈보라가 모든 불을 껐습니다!','모닥불 곁에 서서 다시 피우세요'],half:'눈보라가 불어옵니다! 바람을 거슬러 걸으세요'},
  moth:{pow:1.5,hard:.43,day:.33,scene:'feast',say:['땅에 떨어진 별을 먹으려 합니다!','별이 나방에게 닿기 전에 부수세요'],half:'밤이 두 번씩 찾아옵니다. 별빛이 작아집니다'}});
Object.assign(PROP2,{gem:{},pyre:{calm:1},starlet:{}});
const flip2=x=>W-x; // 절반 아래의 수정 거미는 방 가운데를 사이에 두고 비친 자리에서도 함께 때려요

/* ===== 수정 거미 (수정 동굴) ===== */
/* 부딪히는 빛: 바닥과 천장을 오가는 꺾인 선. 바닥에 닿는 곳만 비키면 돼요. 쏠 때마다 반 칸 옮겨요 */
const ZIG={step:98,top:330,r:32,T:[1.2,1.95,2.7,3.45,4.2]},zigN=q=>half2(q)?5:4;
const zigPts=(a,i)=>{const L=[],o=a.tx%(ZIG.step*2)+((a.n+i)%2)*ZIG.step-ZIG.step*2;for(let j=0;o+j*ZIG.step<W+ZIG.step*2;j++){const x=o+j*ZIG.step,y=ground(clamp(x,0,W));L.push([x,j%2?y-ZIG.top:y-4])}return L};
const segHit=(A,B,x,y,r)=>{const dx=B[0]-A[0],dy=B[1]-A[1],u=clamp(((x-A[0])*dx+(y-A[1])*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(A[0]+dx*u-x,A[1]+dy*u-y)<r},lineHit=(L,x,y,r)=>L.some((B,i)=>i&&Math.abs((L[i-1][0]+B[0])/2-x)<Math.abs(L[i-1][0]-B[0])/2+r+4&&segHit(L[i-1],B,x,y,r));
/* 거미줄: 겨눈 곳 둘레 네 곳에 줄을 깔고 덮쳐요. 줄을 뛰어넘어 달아나요 */
let webs=[];const WEB={at:[-265,-95,95,265],stay:8,r:185,land:1.95};
/* 떨어지기: 천장에서 네 번. 실이 먼저 내려와요 */
const PLUNGE={T:[1.6,2.45,3.3,4.15],r:185,warn:.85},plungeX=(a,i)=>{const s=a.n%2?1:-1;return clamp(a.tx+[0,s*215,-s*120,s*60][i],150,W-150)};
/* 되돌아오는 조각: 멀리 갔다가 거미에게 돌아와요. 한쪽에 넷, 그 가운데 하나만 높게 날아요 */
const GLASS={T:2.7,R:[270,450,640,830]};
/* 장면: 살아 있는 수정을 차례로 잇는 빛 */
const HALL={from:2.9,every:2.5,warn:1.2,r:24},hallPts=()=>[[W/2,ground(W/2)-330],...propsOf('gem').sort((a,b)=>a.id-b.id).map(q=>[q.x,q.y-32])],hallK=p=>{const k=Math.floor((p-HALL.from)/HALL.every);return[k,p-HALL.from-k*HALL.every]};
Object.assign(ACT,{
  zig:{w:ZIG.T[0],d:4.7,run(q,a,p){const n=zigN(q);ZIG.T.forEach((T,i)=>{if(i>=n||p<T||!once(a,'z'+i))return;const L=zigPts(a,i);fx.push({k:'prism2',L,x:me.x,y:me.y,d:.32,t0:now()});if(i)sound('beam',{x:me.x,v:.8});hit2(q,a,'h'+i,12,e=>lineHit(L,e.x,e.y-34,ZIG.r))});if(p>ZIG.T[n-1]+.4)done2(q)}},
  web:{w:.9,d:3.1,free:1,go(q,a){a.two=half2(q);const till=now()+WEB.stay;for(const o of WEB.at)for(const x of a.two?[a.tx+o,flip2(a.tx+o)]:[a.tx+o])if(x>110&&x<W-110&&!webs.some(b=>Math.abs(b.x-x)<44))webs.push({x,ep:R.ep,t0:now(),till});
      const T=WEB.land-.95;q.vy=-1700*T/2;q.g=false;q.vx=clamp((a.tx-q.x)/T,-1500,1500)},
    run(q,a,p){if(!a.land&&(q.g&&p>1.4||p>WEB.land+.1)){a.land=1;q.vx=0;fx.push({foe:1,k:'crack',x:q.x,y:ground(q.x),r:WEB.r,d:.7,t0:now()});shake(q.x,.4);if(a.two)fx.push({foe:1,k:'crack',x:flip2(a.tx),y:ground(flip2(a.tx)),r:WEB.r,d:.7,t0:now()});hit2(q,a,'w',20,e=>low(e,80)&&(Math.abs(e.x-a.tx)<WEB.r||a.two&&Math.abs(e.x-flip2(a.tx))<WEB.r))}else if(a.land)q.vx=0}},
  drops:{w:.9,d:5.05,free:1,prep(q,a,p){q.vx=0;if(p>.35){q.g=false;q.vy=-1500;q.hid=p>.6}},go(q,a){a.two=half2(q)},
    run(q,a,p){q.vx=0;q.vy=0;const i=PLUNGE.T.findIndex(T=>p<T+.38);if(i<0){q.hid=false;if(q.y<ground(q.x)-4&&!q.g)q.vy=600;return}const T=PLUNGE.T[i],X=plungeX(a,i),y=ground(X);
      if(p<T-.2){if(p>(i?PLUNGE.T[i-1]+.38:0)){q.hid=true;q.x=X;q.y=y-700;q.g=false}}else if(p<T){q.hid=false;q.x=X;q.y=y-560*(T-p)/.2;q.g=false}
      else{q.x=X;q.y=y;q.g=true;if(once(a,'d'+i)){for(const x of a.two?[X,flip2(X)]:[X]){fx.push({foe:1,k:'crack',x,y:ground(x),r:PLUNGE.r,d:.55,t0:now()});shake(x,.35)}if(i)sound('thump',{x:X});hit2(q,a,'p'+i,18,e=>low(e,90)&&(Math.abs(e.x-X)<PLUNGE.r||a.two&&Math.abs(e.x-flip2(X))<PLUNGE.r))}}}},
  glass:{w:.8,d:3.8,go(q,a){const x0=q.x;for(const s of[-1,1])GLASS.R.forEach((r,i)=>{const hi=i===(a.n+(s>0?1:0))%4;foeShot(q,{k:'glass',x:x0,y:q.y-40,r:13,life:GLASS.T,n:16*q.pow,t0:now(),mv(z){const u=(now()-z.t0)/GLASS.T;z.x=clamp(x0+s*r*Math.sin(u*Math.PI),30,W-30);z.way=Math.cos(u*Math.PI)*s;z.y=ground(z.x)-lerp(44,hi?126:24,Math.min(1,u*7))}})})}},
  hall:{w:1.5,d:27,free:1,prep(q,a,p){q.sig='';q.g=false;q.vx=(W/2-q.x)*3;q.vy=(ground(W/2)-330-q.y)*4},go(q){openScene(q,'gem',crowd2(3,1)+again2(q))},run(q,a,p){q.vx=q.vy=0;q.g=false;q.x=W/2;q.y=ground(q.x)-330;sceneTick(q,a,p,'gem');
    const[k,u]=hallK(p);if(k>=0&&u>HALL.warn&&ACT.hall.d-p>FAIL2&&once(a,'b'+k)&&propsOf('gem').length){const L=hallPts();fx.push({k:'prism2',L,x:me.x,y:me.y,d:.4,t0:now()});sound('beam',{x:me.x,v:.7});hit2(q,a,'h'+k,14,e=>lineHit(L,e.x,e.y-34,HALL.r))}}}});

/* ===== 서리 곰 (서리 숲). 땅이 미끄러워요 ===== */
const MAUL={T:[.9,1.75,2.6,3.45],r:225},maulF=(a,i)=>i%2?-1:1; // 늘 같은 차례: 앞, 뒤, 앞, 뒤
const BELLY={end:3.1,v:660},ROLLS={T:[.9,1.65,2.4,3.15],v:640},rollAt=(a,i,p)=>{const u=p-ROLLS.T[i],s=(a.n*3+i*(1+a.n%2))%2?1:-1;return u<0?null:[s>0?-30+u*ROLLS.v:W+30-u*ROLLS.v,s,20+Math.min(20,u*13)]};
/* 서리 숨: 앞쪽 540걸음. 절반 아래면 잠깐 멈췄다가 뒤로 돌아 한 번 더 */
const BREATH={r:540,on:q=>half2(q)?[[1,1.75,1],[2.45,3.2,-1]]:[[1,2.7,1]]},breathNow=(q,a,p)=>{const z=(a.two?[[1,1.75,1],[2.45,3.2,-1]]:[[1,2.7,1]]).find(z=>p>z[0]&&p<z[1]);return z?[a.f*z[2],BREATH.r*Math.min(1,(p-z[0])/.4)]:null};
const gust2=t=>Math.floor((t-R.at)/6)%2?1:-1; // 바람은 6초마다 돌아서요
/* 장면: 모닥불. 곁에 서 있으면 녹아요. 여럿이 함께 서면 빨라요 */
const DEN={near:100,warm:150,from:2.8,every:2.3,v:560,cold:4.5},denBall=p=>{const k=Math.floor((p-DEN.from)/DEN.every);return k<0?[]:[k,k-1].filter(j=>j>=0).map(j=>{const u=p-DEN.from-j*DEN.every,s=j%2?1:-1;return[j,s>0?-30+u*DEN.v:W+30-u*DEN.v,s,28]})};
const fires2=a=>mobs.filter(q=>q.k==='pyre'&&q.at>=a.t0-.5);
Object.assign(ACT,{
  maul:{w:MAUL.T[0],d:4.05,go(q,a){a.f=q.f},run(q,a,p){const n=half2(q)?4:3;let i=MAUL.T.findIndex(T=>p<T);if(i<0)i=4;const j=Math.min(i,n)-1,f=a.f*maulF(a,j);if(p-MAUL.T[j]<.34)q.f=f;else if(j+1<n)q.f=a.f*maulF(a,j+1);q.vx=p-MAUL.T[j]<.14?q.f*430:0;
      if(once(a,'s'+j)){slash({x:q.x+f*50,y:q.y},f,DNG,MAUL.r-20);if(j)sound('cleave',{x:q.x});hit2(q,a,'m'+j,17,e=>(e.x-q.x)*f>-24&&(e.x-q.x)*f<MAUL.r&&low(e,112))}if(p>MAUL.T[n-1]+.45)done2(q)}},
  belly:{w:.9,d:3.8,go(q,a){a.vx=q.f*BELLY.v*(half2(q)?1.18:1);shake(q.x,.2)},run(q,a,p){if(p<BELLY.end){if(q.x<140&&a.vx<0||q.x>W-140&&a.vx>0){a.vx=-a.vx;q.f=-q.f;a.seen=new Set([...a.seen].filter(k=>typeof k==='string'));shake(q.x,.4);(a.ice??=[]).push(p)}q.vx=a.vx*(1+.22*p/BELLY.end);body2(q,a,19,-8,-64)}else q.vx*=.86;
      (a.ice||[]).forEach((T,k)=>{if(p>T+.8&&once(a,'i'+k)){sound('shards',{x:me.x,v:.8});for(let i=0;i<=lanes2(230);i++){const x=laneOf(a,i,230)+k*77;if(Math.abs(x-me.x)<vw)fx.push({k:'icefall',x,d:.5,t0:now()});hit2(q,a,'f'+k,13,e=>Math.abs(e.x-x)<44)}}})}},
  snow:{w:.9,d:7,run(q,a,p){q.vx=0;const n=half2(q)?4:3;let out=1;for(let i=0;i<n;i++){const z=rollAt(a,i,p);if(!z){out=0;continue}const[x,,r]=z;if(x>-60&&x<W+60)out=0;hit2(q,a,'r'+i,14,e=>Math.abs(e.x-x)<r+8&&low(e,r*1.75))}if(out)done2(q)}},
  breath:{w:.95,d:3.5,go(q,a){a.f=q.f;a.two=half2(q);for(const e of mineL())e.frost=0},run(q,a,p){q.vx=0;const z=breathNow(q,a,p);if(a.two&&p>1.8)q.f=-a.f;if(!z){if(p>(a.two?3.2:2.7))done2(q);return}const k=p/.3|0;if(k===a.beat)return;a.beat=k;each2(e=>{const D=(e.x-q.x)*z[0];if(D>0&&D<z[1]&&low(e,170)){hurt(e,5*q.pow,null,1);e.frost=(e.frost|0)+1;if(e.frost>3){e.frost=0;e.held=now()+1;pop(e.x,e.y-150,'빙결','#bfeaff',1)}}})}},
  den:{w:1.5,d:30,prep(q){q.sig='';q.vx=clamp((W/2-q.x)*3,-500,500)},go(q){openScene(q,'pyre',crowd2(2,1)+again2(q))},run(q,a,p){q.vx=0;sceneTick(q,a,p,'pyre');const dt=Math.min(.05,p-(a.was??p));a.was=p;
      for(const z of propsOf('pyre')){let n=0;each2(e=>{if(Math.abs(e.x-z.x)<DEN.near&&e.y>z.y-90)n++});if(n)z.mine+=z.max*n*dt/(4.6*(1+.3*more()))}
      if(p>DEN.cold){const k=p/1.1|0;if(k!==a.chill){a.chill=k;const L=fires2(a);each2(e=>{if(!L.some(z=>Math.abs(z.x-e.x)<DEN.warm))hurt(e,4.5*q.pow,null,1)})}}
      for(const[j,x,,r]of denBall(p))hit2(q,a,'b'+j,12,e=>Math.abs(e.x-x)<r+8&&low(e,r*1.75))}}});

/* ===== 별 먹는 나방 (별이 지는 언덕) ===== */
/* 별 심기: 떨어진 별이 떨어진 차례대로 터져요. 먼저 터진 자리로 */
const SEED={land:.85,burst:2.35,step:.34,r:128},seedN=a=>a.two?7:5,seedNo=(a,i)=>a.n%2?i:seedN(a)-1-i,seedX=(a,i)=>clamp(a.tx+(i-(seedN(a)-1)/2)*196+(a.n*37+i*53)%60-30,70,W-70),burstT=(a,i)=>SEED.burst+seedNo(a,i)*SEED.step;
/* 가벼운 몸: 땅이 세 번 타는 동안 몸이 떠올라요 */
const FLOAT={on:.9,off:4.9,T:[2,3.2,4.4],warn:.85};
/* 무궁화 꽃: 눈을 뜬 동안 움직이면 별이 떨어져요 */
const STARE={open:[[1.2,2.1],[3,3.9],[4.8,5.7]],slack:.16},stareN=q=>half2(q)?3:2,seen2=(q,p)=>STARE.open.findIndex((z,i)=>i<stareN(q)&&p>z[0]&&p<z[1]);
/* 날갯짓: 바깥으로 밀려요. 520걸음 밖은 별불이에요 */
const GALE={on:1.35,off:4.1,r:520,push:q=>half2(q)?208:185,T:[1.9,3]},galeC=a=>clamp(a.tx,W/2-420,W/2+420);
/* 장면: 별빛이 양쪽에서 나방에게 기어가요 */
const FEAST={T:[1.7,5.6,9.5]},feastN=()=>2+(more()>=2?1:0)+(more()>=4?1:0);
let drops2=[],dropAt2=0;
Object.assign(ACT,{
  seed:{w:SEED.land,d:5,go(q,a){a.two=half2(q)},run(q,a,p){for(let i=0;i<seedN(a);i++){const x=seedX(a,i),y=ground(x);if(p>SEED.land+seedNo(a,i)*.07&&once(a,'l'+i)){fx.push({foe:1,k:'comet',x,y,d:.4,t0:now()});hit2(q,a,'a'+i,9,e=>Math.abs(e.x-x)<50&&low(e,90))}
      if(p>burstT(a,i)&&once(a,'u'+i)){fx.push({k:'nebula',x,y:y-26,r:SEED.r,d:.5,t0:now()});shake(x,.18);sound('shards',{x,v:.7});hit2(q,a,'b'+i,17,e=>Math.hypot(e.x-x,e.y-34-(y-26))<SEED.r)}}if(p>SEED.burst+(seedN(a)-1)*SEED.step+.35)done2(q)}},
  floaty:{w:1.1,d:5.2,go(q){for(const s of[-1,1])for(let i=0;i<(half2(q)?3:2);i++)foeShot(q,{k:'mote',x:s>0?-20-i*330:W+20+i*330,y:0,vx:s*250,r:14,life:12,n:10*q.pow,mv(z){z.y=ground(clamp(z.x,0,W))-(i%2?262:158)}})},run(q,a,p){FLOAT.T.forEach((T,i)=>{if(p<T||p>T+.22)return;if(once(a,'g'+i)){fx.push({k:'burn2',x:me.x,d:.45,t0:now()});shake(me.x,.3);sound('nova',{x:me.x,v:.5})}hit2(q,a,'h'+i,18,e=>low(e,38))})}},
  stare:{w:1.2,d:6.1,run(q,a,p){q.vx=0;const i=seen2(q,p);if(i>=0&&p>STARE.open[i][0]+STARE.slack)hit2(q,a,'e'+i,20,e=>{const mv=Math.abs(e.vx)>95||!e.g;if(mv)fx.push({foe:1,k:'comet',x:e.x,y:e.y,d:.45,t0:now()});return mv});if(p>STARE.open[stareN(q)-1][1]+.2)done2(q)}},
  gale:{w:GALE.on,d:4.5,prep(q,a){const X=galeC(a);q.vx=clamp((X-q.x)*3,-500,500)},go(q){sound('sweep',{x:q.x})},run(q,a,p){q.vx=0;if(p>GALE.off)return;const c=galeC(a),dt=Math.min(.05,p-(a.was??p));a.was=p;each2(e=>{const D=e.x-c;if(!inDome(e)&&Math.abs(D)>14)e.x=clamp(e.x+Math.sign(D)*GALE.push(q)*dt,70,W-70)});
      const k=p/.55|0;if(k!==a.beat){a.beat=k;each2(e=>{if(Math.abs(e.x-c)>GALE.r)hurt(e,6*q.pow,null,1)})}
      GALE.T.forEach((T,i)=>{const r=(p-T)*470;if(r>0&&r<GALE.r)hit2(q,a,'o'+i,12,e=>Math.abs(Math.abs(e.x-c)-r)<26&&low(e,46))})}},
  feast:{w:1.5,d:27,free:1,prep(q,a,p){q.sig='';q.vx=(W/2-q.x)*3;q.vy=(ground(W/2)-250-q.y)*3},go(q){q.sig=''},run(q,a,p){q.vx=(W/2-q.x)*3;q.vy=(ground(W/2)-250-q.y)*3;
      FEAST.T.forEach((T,i)=>{if(p>T&&once(a,'v'+i)&&leads()){const n=feastN()+(i>1?again2(q):0);for(let j=0;j<n;j++){const s=(i+j)%2?1:-1,z=spawn('starlet',s>0?130+j*34:W-130-j*34);z.awake=true}}});sceneTick(q,a,p,'starlet',FEAST.T[2]-1.5+.8)}},
  swallow:{w:.9,d:1.5,go(q){fx.push({k:'nebula',x:q.x,y:q.y-30,r:90,d:.5,t0:now()});for(const s of[-1,1])fx.push({k:'burn2',x:q.x+s*350,d:.45,t0:now()});shake(q.x,.3);zap(q,q.act,e=>{const c=Math.abs(e.x-q.x)<900&&low(e,46);if(c&&!safe2(e))rob2(e);return c},20);fall(q,1)}}});
THINK2.starlet=(q,t)=>{const D=W/2-q.x;if(Math.abs(D)<54){if(!q.ate){q.ate=1;q.an++;me.acted=1;mobDo(q,'swallow',Math.round(q.x),0,q.an)}q.vx=0;return}q.vx=Math.sign(D)*MOBS.starlet.sp*((q.root||0)>t?0:1);q.f=Math.sign(D)};

/* ----- 땅과 하늘: 거미줄, 바람, 발밑 별. mobTick이 ground2 다음에 불러요 ----- */
function field3(t,dt){
  if(webs.length)webs=webs.filter(b=>b.ep===R.ep&&b.till>t&&!R.clear);const q=field2;if(!q){drops2.length=0;return}
  if(webs.length)each2(e=>{if(low(e,16)&&!((e.webT||0)>t)&&webs.some(b=>t>b.t0+.4&&Math.abs(b.x-e.x)<38)){const b=webs.find(b=>Math.abs(b.x-e.x)<38);b.till=0;e.webT=t+1.5;hurt(e,8*q.pow,q,1);e.held=t+1.2;pop(e.x,e.y-150,'거미줄','#dfe8ff',1)}});
  const calmNow=isScene(q.act?.k)||wiping(q)||q.stun>t;
  if(q.k==='bear'&&half2(q)&&!calmNow){const s=gust2(t);each2(e=>{if(!inDome(e)&&!(e.dash>0))e.x=clamp(e.x+s*78*dt,70,W-70)})}
  if(q.k==='moth')mothTick(q,t);
  if(q.k==='moth'){if(t>dropAt2){const busy=q.stun>t||q.sig||wiping(q)||/stare|floaty|gale|seed|dusk/.test(q.act?.k||'');dropAt2=t+(busy?.8:(half2(q)?2.6:3.6)-.18*more());if(!busy)each2(e=>drops2.push({e,x:e.x,t}))}
    for(let i=drops2.length;i--;){const b=drops2[i];if(t-b.t<.95)continue;drops2.splice(i,1);fx.push({foe:1,k:'comet',x:b.x,y:ground(b.x),d:.4,t0:t});if(!b.e.down&&Math.abs(b.e.x-b.x)<54&&low(b.e,120))hurt(b.e,11*q.pow,q)}}}
const grip2=e=>field2?.k==='bear'&&e.g&&!e.on&&!wiping(field2)?half2(field2)?.27:.4:1;
const light2=e=>{const a=field2?.k==='moth'?field2.act:null;if(a?.k!=='floaty')return 1;const p=now()-a.t0;return p>FLOAT.on&&p<FLOAT.off?.42:1};

ACTS.push('zig','web','drops','glass','hall','maul','belly','snow','breath','den','seed','floaty','stare','gale','feast','swallow');
Object.assign(COMBO,{spider:['web','zig'],bear:['belly','maul'],moth:['seed','stare']});
Object.assign(DODGE,{zig:'빛이 닿는 바닥 피하기',web:'거미줄을 뛰어넘어 달아나기',drops:'실이 내려오는 자리 피하기',glass:'조각은 되돌아옴. 두 번 점프',hall:'수정을 잇는 빛 피하기',
  maul:'곰의 등 뒤로 이동',belly:'미끄러져 오면 점프',snow:'눈덩이마다 점프',breath:'서리 숨을 피해 등 뒤로 이동',den:'모닥불 곁에 서기',seed:'먼저 터진 별 자리로 이동',floaty:'땅이 타기 전에 높이 점프',stare:'눈을 뜨면 멈추기',gale:'나방 쪽으로 걷기',feast:'별이 닿기 전에 부수기'});
FOE_WARN.jump.push('belly','snow','floaty');FOE_WARN.gather.push('stare','hall','den','feast');FOE_ROAR.push('drops','breath','gale','hall','den','feast');
Object.assign(FOE_HIT,{zig:'beam',web:'spray',drops:'leap',glass:'spray',maul:'cleave',belly:'roll',snow:'roll',breath:'gas',seed:'ash',floaty:'nova',stare:'nova',gale:'whoosh'});
Object.assign(ROAR,{spider:1.5,bear:.66,moth:1.3});Object.assign(BODY,{spider:'rock',bear:'fur',moth:'fur',gem:'rock',pyre:'wood',starlet:'soft'});
Object.assign(LORE,{
  spider:{who:'동굴에 빛을 엮어 길을 내던 등불지기',bye:'빛이 곧게 가는구나. 길을 찾았어.',at:240,s:.5,d:'등불 하나로 온 동굴을 밝히려고 수정마다 빛을 이었어요. 빛이 너무 많아지자 어느 것이 진짜 등불인지 잊었어요.',say:['빛은 돌아서도 길을 알아.','실 하나면 어디든 닿지.']},
  bear:{who:'눈길에 모닥불을 피우던 등불지기',bye:'따뜻하구나. 이제 자도 되겠다.',at:3250,s:.46,d:'추운 이를 재우려고 밤새 불을 지켰어요. 마지막 불이 꺼지던 밤, 몸으로 눈보라를 막다가 얼어붙었어요.',say:['불 곁으로 오너라.','졸리면 자도 된다. 내가 볼 테니.']},
  moth:{who:'떨어진 별을 하늘로 돌려보내던 등불지기',bye:'별들아, 이제 올라가자.',at:1750,s:.5,fly:46,d:'별이 땅에서 식어 가는 것이 슬펐어요. 식기 전에 품어 주려고 하나씩 삼켰어요.',say:['저 별은 어제 올려보냈어.','가만히 있으면 별이 말을 걸어.']}});

/* ===== 피하는 법 ===== */
const swing2=(e,q,f,r)=>{const D=(e.x-q.x)*f;return D>-40&&D<r+40?Math.abs(e.x-q.x)<150?q.x-f*165:q.x+f*(r+90):null};
Object.assign(DODGE2,{
  zig(e,q,a,p){const i=ZIG.T.findIndex(T=>p<T);if(i<0||i>=zigN(q))return;const L=zigPts(a,i);return{go:safest(e,x=>lineHit(L,x,ground(x)-34,ZIG.r+10),12),jump:-1}},
  web(e,q,a,p){const bad=x=>Math.abs(x-a.tx)<WEB.r+25||half2(q)&&Math.abs(x-flip2(a.tx))<WEB.r+25;if(p<WEB.land+.1&&bad(e.x))return{go:safest(e,bad)}},
  drops(e,q,a,p){const i=PLUNGE.T.findIndex(T=>p<T);if(i<0||PLUNGE.T[i]-p>PLUNGE.warn)return;const X=plungeX(a,i),bad=x=>Math.abs(x-X)<PLUNGE.r+25||half2(q)&&Math.abs(x-flip2(X))<PLUNGE.r+25;return{go:safest(e,bad)}},
  hall(e,q,a,p){const[k,u]=hallK(p);if(k>=0&&u<HALL.warn&&propsOf('gem').length){const L=hallPts();if(lineHit(L,e.x,ground(e.x)-34,HALL.r+16))return{go:safest(e,x=>lineHit(L,x,ground(x)-34,HALL.r+16),12),jump:-1};return{jump:-1}}},
  maul(e,q,a,p){const n=half2(q)?4:3,i=MAUL.T.findIndex(T=>p<T);if(i<0||i>=n)return;const g0=swing2(e,q,(a.f??q.f)*maulF(a,i),MAUL.r);return g0===null?null:{go:g0}},
  belly(e,q,a,p,react){const r={};for(const T of a.ice||[])if(p>T+react*.6&&p<T+.8){const k=a.ice.indexOf(T);r.go=safest(e,x=>{const i=Math.round((x-k*77-a.tx%230)/230);return Math.abs(laneOf(a,i,230)+k*77-x)<58})}if(p>.9&&(e.x-q.x)*Math.sign(q.vx)>0&&Math.abs(e.x-q.x)<Math.abs(q.vx)*.3+70)r.jump=1;return r},
  snow(e,q,a,p){for(let i=0;i<(half2(q)?4:3);i++){const z=rollAt(a,i,p+.16);if(z&&(e.x-z[0])*z[1]>-z[2]&&(e.x-z[0])*z[1]<z[2]+44)return{jump:1}}},
  breath(e,q,a,p){const f=(a.f??q.f)*(half2(q)&&p>1.75?-1:1),D=(e.x-q.x)*f;if(p<(half2(q)?3.2:2.7)&&D>-30&&D<BREATH.r+40)return{go:D<330?q.x-f*150:q.x+f*(BREATH.r+90)}},
  den(e,q,a,p){const r={};const L=propsOf('pyre');if(L.length){const F=fighters().filter(o=>o!==e&&!o.down),z=L.map(z=>[z,F.filter(o=>Math.abs(o.x-z.x)<DEN.near+60).length*420+Math.abs(z.x-e.x)]).sort((x,y)=>x[1]-y[1])[0][0];if(Math.abs(z.x-e.x)>70)r.go=z.x;else r.go=e.x}
    for(const[,x,s,w]of denBall(p+.16))if((e.x-x)*s>-w&&(e.x-x)*s<w+42)r.jump=1;if(ACT.den.d-p<FAIL2+.4)return;return r},
  seed(e,q,a,p){a.two??=half2(q);const T=SEED.burst+Math.max(0,Math.ceil((p-SEED.burst)/SEED.step))*SEED.step,L=[...Array(seedN(a)).keys()];if(p<SEED.land+.4){return{go:safest(e,x=>L.some(i=>Math.abs(seedX(a,i)-x)<62))}}const soonB=L.filter(i=>burstT(a,i)>p&&burstT(a,i)<Math.max(T,p)+.75);if(soonB.length&&p>1.5)return{go:safest(e,x=>soonB.some(i=>Math.abs(seedX(a,i)-x)<SEED.r+16))}},
  floaty(e,q,a,p){const i=FLOAT.T.findIndex(T=>p<T+.22);if(i<0)return;const u=FLOAT.T[i]-p;return{jump:u<.17&&u>-.1?1:-1}},
  stare(e,q,a,p){const i=STARE.open.findIndex((z,i)=>i<stareN(q)&&p<z[1]);if(i>=0&&p>STARE.open[i][0]-.35)return{still:1}},
  gale(e,q,a,p){const c=galeC(a),r={};if(Math.abs(e.x-c)>150)r.go=c;for(const T of GALE.T){const D=Math.abs(e.x-c)-(p+.16-T)*470;if(p>T-.1&&D>-20&&D<50)r.jump=1}return r},
  bear(e,q,a,p,react,z){if(half2(q)&&z.go===null&&Math.random()<.5)return{go:e.x-gust2(now())*30}},
  spider(e){if(e.g&&webs.some(b=>(b.x-e.x)*(e.vx||0)>0&&Math.abs(b.x-e.x)<82))return{jump:1};for(const s of shots)if(s.k==='glass'&&s.way&&Math.abs(s.x-e.x)<105&&(e.x-s.x)*s.way>0&&s.y>ground(s.x)-60)return{jump:1}},
  moth(e,q,a,p,react){const b=react<9&&drops2.find(b=>b.e===e&&now()-b.t>.3&&Math.abs(b.x-e.x)<74);const r={};if(b)r.go=b.x+(e.x<b.x?-96:96);if(e.g&&alive().some(z=>z.k==='starlet'&&z.act&&now()-z.act.t0>.62))r.jump=1;if(r.go===undefined&&!p2busy(q))r.go=DODGE2.lodestar(e,react)??undefined;return r}});
const p2busy=q=>!!q.act&&/plunge|dusk|stare/.test(q.act.k);

/* ===== 그림: 예고 ===== */
const poly2=(L,w,c,al,dash)=>{g.save();g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';if(dash)g.setLineDash(dash);g.beginPath();L.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke();g.restore()};
const cutL=(L,x0,x1)=>{const i=L.findIndex(q=>q[0]>x0),j=L.findLastIndex(q=>q[0]<x1);return L.slice(Math.max(0,i-1),j+2)};
/* 나방의 눈: 어두운 눈매 안에서 타는 눈동자. o는 뜬 만큼, open이면 진홍 */
const eyeOf=(o,open,u)=>{const c=open?DNG:'#a9b8ff',lid=`M-54 2Q-22 ${-30*o} 0 ${-31*o}Q22 ${-30*o} 54 2Q20 ${23*o} 0 ${24*o}Q-20 ${23*o} -54 2Z`;ink(g,lid,'#0b0714e8',c,2);if(!open&&u<=.4)return;g.save();g.beginPath();g.ellipse(0,-3*o,21,25*o,0,0,TAU);const d=g.createRadialGradient(0,-3*o,2,0,-3*o,25);d.addColorStop(0,open?DNGL:'#eef2ff');d.addColorStop(.35,c);d.addColorStop(1,c+'00');g.fillStyle=d;g.fill();ink(g,`M0 ${-23*o}Q5 ${-3*o} 0 ${17*o}Q-5 ${-3*o} 0 ${-23*o}Z`,'#0b0714');g.strokeStyle=c;g.globalAlpha=.7;g.lineWidth=1;g.beginPath();g.moveTo(-42,-15*o-3);g.quadraticCurveTo(0,-46*o,42,-15*o-3);g.stroke();g.restore()};
/* 빛살 예고: 옅은 몸에 또렷한 양옆 선, 가운데 실빛 */
const beam2=(L,u)=>{poly2(L,ZIG.r*2,DNGD,.16+.16*u);poly2(L,ZIG.r*2,DNG,.09+.12*u);poly2(L,ZIG.r*.9,DNG,.1+.16*u);g.save();haz2(()=>{for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],l=Math.hypot(c-a,d-b)||1,X=-(d-b)/l*ZIG.r,Y=(c-a)/l*ZIG.r;for(const s of[-1,1]){g.moveTo(a+X*s,b+Y*s);g.lineTo(c+X*s,d+Y*s)}}},.45+.5*u,2.6);g.restore();poly2(L,1.8,DNGL,.45+.55*u)};
const thread2=(x,r,u)=>{const y=ground(x);g.save();g.globalAlpha=.4+.6*u;g.strokeStyle='#e8f2ff';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y-900);g.lineTo(x,y-900+850*Math.min(1,u*1.5));g.stroke();g.restore();band(x-r,x+r,u,24)};
const webArt=(x,k)=>{const y=ground(x);g.save();g.translate(x,y+1);g.scale(k,k*.34);g.strokeStyle='#e8f0ff';g.lineWidth=1.8;g.globalAlpha=.9;for(let i=0;i<8;i++){const v=i/8*TAU;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(v)*46,Math.sin(v)*46);g.stroke()}for(const r of[14,28,42]){g.beginPath();for(let i=0;i<=8;i++){const v=i/8*TAU;g.lineTo(Math.cos(v)*r,Math.sin(v)*r)}g.stroke()}g.restore();hazArc(x,y,46*k,.9,3.5,.3)};
const ballArt=(x,r,n,s)=>{const y=ground(clamp(x,0,W))-r;g.save();g.translate(x,y);g.rotate(calm?0:x/r);shine(g,DNG,0,0,r*1.5,.8);oval(g,0,0,r+3.6,r+3.6,DNGD);oval(g,0,0,r+2,r+2,DNG);oval(g,0,0,r,r,'#c4d8f0');oval(g,-r*.2,-r*.25,r*.66,r*.6,'#f4faffb0');for(const v of[.4,2.3,4.4])oval(g,Math.cos(v)*r*.55,Math.sin(v)*r*.55,r*.2,r*.16,'#a9c4e6');g.restore();if(!calm)for(let i=0;i<4;i++)oval(g,x-s*(r+8+i*13),y+r-5-(n*70+i*17)%22,5-i,4-i*.7,'#ffffffbb')};
Object.assign(TELL,{
  zig:()=>{},web:(q,a,p)=>{for(const o of WEB.at)for(const x of half2(q)?[a.tx+o,flip2(a.tx+o)]:[a.tx+o])if(x>110&&x<W-110)spot(x,ground(x),p)},drops:(q,a,p)=>shine(g,DNG,q.x,q.y-q.h*.5,40+50*p,.8),
  glass:(q,a,p)=>{shine(g,DNG,q.x,q.y-44,34+60*p,.95);for(const s of[-1,1])band(q.x,q.x+s*830,p,9)},hall:(q,a,p)=>shine(g,DNG,q.x,q.y-q.h*.4,60+90*p,.9),
  maul:(q,a,p)=>band(q.x-q.f*24,q.x+q.f*MAUL.r,p,34),belly:(q,a,p)=>{band(q.x-q.f*80,q.f>0?W-60:60,p,38);arrowRow(q.x+q.f*150,q.f,p)},
  snow:(q,a,p)=>{const z=rollAt(a,0,ROLLS.T[0]+.01);band(0,W,p,18);arrowRow(clamp(cam.x-z[1]*vw*.36,70,W-70),z[1],p)},
  breath:(q,a,p)=>{band(q.x,q.x+q.f*BREATH.r,p,60);safeSpot(q.x-q.f*130,70,.3+.6*p);shine(g,'#bfeaff',q.x+q.f*60,q.y-q.h*.7,30+60*p,.9)},den:(q,a,p)=>shine(g,'#dcecff',q.x,q.y-60,120+160*p,.7),
  seed:(q,a,p)=>{const z={...a,two:half2(q)};for(let i=0;i<seedN(z);i++)spot(seedX(z,i),ground(seedX(z,i)),p)},floaty:(q,a,p)=>shine(g,'#a9c8ff',me.x,me.y-34,50+60*p,.6),stare:()=>{},
  gale:(q,a,p)=>{const c=galeC(a);for(const s of[-1,1]){arrowRow(c+s*180,s,p);band(c+s*GALE.r,s>0?W:0,p,30)}safeSpot(c,150,.3+.6*p)},feast:(q,a,p)=>shine(g,'#ffe98a',q.x,q.y-50,70+110*p,.85),
  swallow:(q,a,p)=>{band(q.x-900,q.x+900,p,26);shine(g,'#ffe98a',q.x,q.y-30,40+90*p,.95)}});
DRAW2.spider=(q,a,p,n,L,Rt)=>{
  if(a.k==='zig'){const i=ZIG.T.findIndex(T=>p<T);if(i>=0&&i<zigN(q)){const T0=i?ZIG.T[i-1]:0;beam2(cutL(zigPts(a,i),L,Rt),clamp((p-T0)/(ZIG.T[i]-T0),0,1))}}
  if(a.k==='web'&&!a.land&&p>.45){const u=clamp((p-.45)/(WEB.land-.45),0,1);band(a.tx-WEB.r,a.tx+WEB.r,u,24);if(half2(q))band(flip2(a.tx)-WEB.r,flip2(a.tx)+WEB.r,u,24)}
  if(a.k==='drops')PLUNGE.T.forEach((T,i)=>{const u=(p-T+PLUNGE.warn)/PLUNGE.warn;if(u>0&&u<1)for(const x of half2(q)?[plungeX(a,i),flip2(plungeX(a,i))]:[plungeX(a,i)])thread2(x,PLUNGE.r,u)});
  if(a.k==='hall'&&p>1.4){const G=hallPts(),[k,u]=hallK(p);if(G.length>1){poly2(G,2,'#d8c2ff',.5);if(k>=0&&u<HALL.warn&&ACT.hall.d-p>FAIL2)beam2(G,u/HALL.warn)}}};
DRAW2.spider0=(q,n,L,Rt)=>{for(const b of webs)if(b.x>L&&b.x<Rt)webArt(b.x,clamp((n-b.t0)/.3,0,1)*clamp((b.till-n)/.3,0,1))};
DRAW2.bear=(q,a,p,n,L,Rt)=>{
  if(a.k==='maul'){const N=half2(q)?4:3,i=MAUL.T.findIndex(T=>p<T);if(i>0&&i<N){const f=a.f*maulF(a,i),u=clamp((p-MAUL.T[i-1])/(MAUL.T[i]-MAUL.T[i-1]),0,1);band(q.x-f*24,q.x+f*MAUL.r,u,34)}}
  if(a.k==='belly')(a.ice||[]).forEach((T,k)=>{const u=(p-T)/.8;if(u>0&&u<1)for(let i=0;i<=lanes2(230);i++){const x=laneOf(a,i,230)+k*77;if(x>L&&x<Rt&&x<W)beamV(x,38,u)}});
  if(a.k==='snow')for(let i=0;i<(half2(q)?4:3);i++){const z=rollAt(a,i,p);if(z&&z[0]>L&&z[0]<Rt)ballArt(z[0],z[2],n,z[1]);const u=(p-ROLLS.T[i]+.6)/.6;if(i&&u>0&&u<1){const s=rollAt(a,i,ROLLS.T[i]+.01)[1];arrowRow(clamp(cam.x-s*vw*.38,70,W-70),s,u)}}
  if(a.k==='breath'&&p>ACT.breath.w){const z=breathNow(q,a,p);if(a.two&&p>1.75&&p<2.45)band(q.x,q.x-a.f*BREATH.r,clamp((p-1.75)/.7,0,1),60);if(z){const[f,r]=z;g.save();g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const u=((calm?0:n*1.7)+i*.618)%1,x=q.x+f*(50+u*(r-50)),h=(i*.37%1-.5)*(40+u*170);puff('#bfeaff',x,ground(clamp(x,0,W))-74+h*.6,26+44*u,.5*(1-u*.6))}g.restore();band(q.x,q.x+f*BREATH.r,1,40)}else if(p<1)band(q.x,q.x+a.f*BREATH.r,1,60)}
  if(a.k==='den'&&p>1.4){const F=fires2(a);for(const z of F){const y=ground(z.x),k=z.dead?1:1-mobHp(z)/z.max;safeSpot(z.x,z.dead?DEN.warm:DEN.near,.8);if(k>0){flames([[z.x-15,y-14],[z.x,y-10],[z.x+15,y-14]],n+z.x,20+60*k,0);shine(g,'#ff9a4a',z.x,y-40,60+170*k,.75)}if(z.dead){g.save();g.translate(z.x,y+2);put2(MART.pyre);g.restore()}}
    for(const[,x,s,r]of denBall(p))if(x>L&&x<Rt)ballArt(x,r,n,s);const k=Math.floor((p-DEN.from)/DEN.every)+1,u=1-(DEN.from+k*DEN.every-p)/.7;if(u>0)arrowRow(clamp(cam.x-(k%2?1:-1)*vw*.38,70,W-70),k%2?1:-1,u)}};
DRAW2.bear0=(q,n,L,Rt)=>{const den=q.act?.k==='den'&&n-q.act.t0>1.2,on=den||half2(q);if(!on||calm)return;const s=den?1:gust2(n),v=den?620:520;g.save();g.strokeStyle='#eaf4ff';g.lineWidth=2;for(let i=0;i<(touch?26:46);i++){const w=Rt-L,x=L+((((i*137.5+s*n*v*(.7+i%5*.12))%w)+w)%w),y=cam.y-380+(i*89%620)+Math.sin(n*2+i)*12;g.globalAlpha=.16+.3*(i%4)/4;g.beginPath();g.moveTo(x,y);g.lineTo(x-s*(26+i%3*16),y-5);g.stroke()}g.restore()};
DRAW2.moth=(q,a,p,n,L,Rt)=>{
  if(a.k==='plunge')drawPlumb(q,a,p);
  if(a.k==='seed')for(let i=0;i<seedN(a);i++){const x=seedX(a,i),y=ground(x),T=burstT(a,i);if(x<L||x>Rt)continue;if(p>SEED.land&&p<T){const u=clamp(1-(T-p)/.8,0,1);shine(g,DNG,x,y-20,36+30*u,.9);glint(g,x,y-20,16+10*u);if(T-p>=1.5)spot(x,y,0);else circ(x,y-26,SEED.r,u)}else if(p>T+.1)safeSpot(x,70,.7)}
  if(a.k==='floaty'){const i=FLOAT.T.findIndex(T=>p<T),u=i<0?0:clamp(1-(FLOAT.T[i]-p)/FLOAT.warn,0,1);if(u>0)band(0,W,u,40*u+8);if(!calm&&p>FLOAT.on&&p<FLOAT.off)for(let k=0;k<18;k++){const v=(n*.4+k*.618)%1,x=cam.x-vw/2+(k*.381%1)*vw;glint(g,x,ground(clamp(x,0,W))-v*340,9*Math.sin(v*Math.PI))}}
  if(a.k==='stare'){const i=STARE.open.findIndex((z,i)=>i<stareN(q)&&p<z[1]);if(i>=0){const z=STARE.open[i],open=p>z[0],u=clamp(1-(z[0]-p)/.8,0,1),x=q.x,y=q.y-q.h-46;g.save();g.globalAlpha=.95;g.translate(x,y);const o=open?1:.12+.3*u*u;shine(g,open?DNG:'#a9b8ff',0,0,open?120:70,.8);eyeOf(o,open,u);g.restore();
      if(open||u>0){g.save();g.font='900 24px sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#04060acc';const s=open?'멈추세요!':'곧 눈을 뜹니다';g.strokeText(s,me.x,me.y-118);g.fillStyle=open?'#ff9a80':'#ffe2a0';g.fillText(s,me.x,me.y-118);g.restore()}
      if(open){const w=clamp((p-z[0])/(z[1]-z[0]),0,1);g.save();g.globalAlpha=.13;g.fillStyle=DNG;g.fillRect(L,cam.y-900,Rt-L,1800);g.globalAlpha=.9;for(const[c,l]of[[DNGD,6],[DNG,2.6]]){g.lineWidth=l;g.strokeStyle=c;g.beginPath();g.arc(me.x,me.y-34,52,-1.57,-1.57+TAU*(1-w));g.stroke()};g.restore()}}}
  if(a.k==='gale'&&p>GALE.on&&p<GALE.off){const c=galeC(a);for(const s of[-1,1]){const x=c+s*GALE.r;band(x,s>0?W:0,.8,30);if(x>L&&x<Rt)flames([[x-20,ground(clamp(x,0,W))],[x,ground(clamp(x,0,W))-4],[x+20,ground(clamp(x,0,W))]],n,64,s*10);if(!calm){g.save();g.strokeStyle='#fff2c4';g.lineWidth=2.5;for(let i=0;i<16;i++){const u=(n*1.1+i*.618)%1,X=c+s*(40+u*GALE.r),Y=ground(clamp(X,0,W))-20-(i*61%260);g.globalAlpha=.5*Math.sin(u*Math.PI);g.beginPath();g.moveTo(X,Y);g.lineTo(X+s*46,Y-4);g.stroke()}g.restore()}
      for(const T of GALE.T){const r=(p-T)*470;if(r>0&&r<GALE.r){const X=c+s*r,Y=ground(clamp(X,0,W))-22;shine(g,DNG,X,Y,46,.95);hazArc(X,Y,17,1,4);glint(g,X,Y,20)}}}}};
DRAW2.moth0=(q,n,L,Rt)=>{drawLodes(q,n,L,Rt);for(const b of drops2){const u=clamp((n-b.t)/.95,0,1);b.e===me?circ(b.x,ground(b.x)-20,56,u):spot(b.x,ground(b.x),u)}};
/* 이펙트 */
MOBFX.prism2=(s,p,o,a)=>{g.globalCompositeOperation='lighter';const L=cutL(s.L,cam.x-vw,cam.x+vw);g.globalCompositeOperation='source-over';for(const[w,c,k]of[[60,DNGD,.35],[48,DNG,.4],[26,DNG,.7],[10,'#ffd0c8',.9],[3.5,'#ffffff',1]]){g.globalAlpha=k*a;g.strokeStyle=c;g.lineWidth=w*(.4+.6*a);g.lineJoin='round';g.beginPath();L.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}for(const q of L)shine(g,'#e8d8ff',q[0],q[1],60*a+10,a)};
MOBFX.icefall=(s,p,o,a)=>{const y=ground(clamp(s.x,0,W)),d=p<.14?(1-p/.14)*-460:0;g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,a*2);ink(g,`M${s.x-20} ${y+d-104}L${s.x+3} ${y+d+6} ${s.x+20} ${y+d-104} 0 0`.replace(/ 0 0$/,'Z'),'#bfe4ff','#4a78a8',2.5);if(p>.14)for(let i=0;i<7;i++){const v=(i+.5)/7*Math.PI;oval(g,s.x-Math.cos(v)*64*o,y-Math.sin(v)*50*o,5*a+1,5*a+1,'#eaf6ff')}};
MOBFX.nebula=(s,p,o,a)=>{g.globalCompositeOperation='lighter';shine(g,'#ffd58a',s.x,s.y,s.r*1.5,a);shine(g,'#b88aff',s.x,s.y,s.r*(.6+o),a*.8);g.globalAlpha=a;g.strokeStyle='#fff2c4';g.lineWidth=7*a+1;g.beginPath();g.arc(s.x,s.y,s.r*(.4+.6*o),0,TAU);g.stroke();for(let i=0;i<10;i++){const v=i/10*TAU;glint(g,s.x+Math.cos(v)*s.r*o,s.y+Math.sin(v)*s.r*o,16*a+3)}};
MOBFX.burn2=(s,p,o,a)=>{g.globalCompositeOperation='lighter';for(let i=-9;i<=9;i++){const x=s.x+i*74;if(x<0||x>W)continue;shine(g,i%2?'#ffb45e':DNG,x,ground(x)-12,70*(1-p*.4),a*.8)}g.globalAlpha=a;band(Math.max(0,s.x-740),Math.min(W,s.x+740),1,34)};
Object.assign(SHOT2,{
  glass(s,t){g.rotate(t*9);ink(g,'M0 -21L7 -2 0 21 -7 -2Z','#8a78c8',DNGD,1.4);ink(g,'M0 -21L7 -2 1 1Z','#e8dcff');ink(g,'M-7 -2L1 1 0 21Z','#4a3a80');ink(g,'M0 -21L1 1 0 21',null,DNG,1.4)},
  mote(s,t){g.rotate(-t*3);shine(g,DNG,0,0,16,.9);ink(g,'M0 -17Q1.5 -1.5 17 0Q1.5 1.5 0 17Q-1.5 1.5 -17 0Q-1.5 -1.5 0 -17Z','#fff0d8',DNGD,1)}});
/* 장면의 물건 */
MART.gem=art2(110,130,55,112,q=>{for(const[x,h,w,r]of[[-20,54,13,-.3],[22,60,13,.28],[0,92,19,0]]){q.save();q.translate(x,4);q.rotate(r);ink(q,`M${-w} 0L${-w*1.05} ${-h*.7} 0 ${-h} ${w*1.05} ${-h*.7} ${w} 0Z`,grad(q,-h,4,'#f0e4ff','#a884e8','#4a2f8a'),'#2a1a54',2.6);ink(q,`M0 ${-h}L${-w*.2} ${-h*.62} ${-w*.1} 0M${-w*1.05} ${-h*.7}L${-w*.2} ${-h*.62} ${w*1.05} ${-h*.7}`,null,'#ffffffaa',1.8);q.restore()}});
MART.pyre=art2(130,90,65,78,q=>{for(const[x,y,r]of[[-34,0,.35],[34,0,-.35],[-14,-6,1.05],[14,-6,-1.05]]){q.save();q.translate(x,y);q.rotate(r);ink(q,'M-28 -7H28V7H-28Z',grad(q,-7,7,'#8a7a70','#3a3038'),'#1a1418',2.2);oval(q,28,0,5,7,'#b8a890');q.restore()}for(let i=0;i<7;i++){const x=(i-3)*17;ink(q,`M${x-10} 6Q${x} -13 ${x+10} 6Z`,'#e4f0ff','#7f9cc4',1.6)}});
MART.starlet=art2(100,90,50,66,q=>{q.save();q.translate(0,-26);let d='';for(let i=0;i<10;i++){const v=i/10*TAU-Math.PI/2,r=i%2?14:33;d+=`${i?'L':'M'}${Math.cos(v)*r} ${Math.sin(v)*r}`}ink(q,d+'Z',grad(q,-33,33,'#fffbe0','#ffd56a','#c07a2a'),'#6a3a14',2.8);oval(q,0,0,9,9,'#fffdf0');q.restore()});
Object.assign(RIM,{gem:'#d8c2ff',pyre:'#dcecff',starlet:'#ffe98a'});
borrow2();
