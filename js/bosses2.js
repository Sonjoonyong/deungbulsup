/* ===== 새 지역의 보스 =====
   지역의 생김새로 싸워요. 자리는 모두 a.tx(겨눈 곳)와 a.n(몇 번째 공격인지)으로만 정해서 화면마다 같고, 맞았는지는 각자 화면에서 정해요.
   체력 70%와 35%에서 한 번씩 '장면'이 열려요. 장면 동안 보스는 거의 다치지 않고, 할 일을 끝내면 크게 무너져요. 50%부터는 공격이 하나씩 길어져요.
   몸이 단단해서(HARD) 평소에는 덜 다치고, 무너진 동안(SOFT)에는 훨씬 많이 다쳐요. 틈을 잘 벌릴수록 빨리 끝나요.
   여기 적힌 때(초)를 바꾸면 docs/DESIGN.md의 표도 고쳐요. */
const SCENE_AT=[.7,.35],SCENE_WARD=.12,HARD=.62,SOFT=1.45,SCENE_DOWN=5.6;
const B2={
  angler:{tough:1,pow:2.6,rest:.48,scene:'deep',say:['물 밑으로 잠수!','매달린 초롱을 모두 부수세요'],half:'물이 차오릅니다! 발판 위가 더 빠릅니다'},
  knight:{tough:1,pow:2,rest:.52,scene:'bramble',say:['가시 울타리가 자랍니다!','장미를 베면 울타리가 시듭니다'],half:'가시 기사가 투구를 벗어 던졌습니다'}};
/* 장면에서 부수거나 돌보는 것들. calm이면 때릴 수 없어요 */
const PROP2={bulb:{},rose:{}};
/* 수정 거미, 서리 곰, 별 먹는 나방은 bosses3.js에서 이 표들에 더해요. DODGE2[공격]=피하는 법, DRAW2[보스]=그림, THINK2[물건]=움직임 */
const DODGE2={},DRAW2={},THINK2={};
const isScene=k=>!!k&&Object.values(B2).some(b=>b.scene===k),half2=q=>mobHp(q)<q.max*.5,boss2=()=>R.k==='boss'&&!R.clear?mobs.find(q=>!q.dead&&B2[q.k]):undefined;
const each2=fn=>{for(const e of mineL())if(!e.down)fn(e)},once=(a,id)=>!a.seen.has(id)&&!!a.seen.add(id);
/* 한 번에 하나씩: id마다 한 사람은 한 번만 맞아요 */
const hit2=(q,a,id,n,test)=>each2(e=>{if(!a.seen.has(e.u+id)&&test(e)){a.seen.add(e.u+id);hurt(e,n*q.pow,q)}});
/* tough가 적힌 보스에만 있는 규칙: 흔들림, 오래 걸리는 일으키기, 세 번 쓰러지기, 화 */
/* 흔들림: 새 보스에게 맞고 14초 안에 또 맞으면 점점 더 아파요(셋까지). 14초를 피하면 풀려요. 한 번은 괜찮지만 거듭 맞으면 쓰러져요 */
const SHAKE2={add:.5,max:3,sec:14,mend:.45,cap:.2};
const cap2=(e,q)=>.6+(q&&B2[q.k]?.tough&&(e.shkT||0)>now()?SHAKE2.cap*(e.shk-1):0); // 한 방에 6할까지. 흔들릴수록 늘어서 세 공격을 내리 맞으면 쓰러져요. 한 공격이 여러 번 때려도 한 번으로 세요
const mend2=e=>(e.shkT||0)>now()?Math.max(.05,1-SHAKE2.mend*e.shk):1; // 흔들리는 동안에는 회복도 덜 돼요
function shake2(e,q){if(!q||!B2[q.k]?.tough||camp())return 1;const t=now(),A=q.act?.t0||0,same=A&&e.shkA===A&&(e.shkT||0)>t,n=(e.shkT||0)>t?e.shk-(same?1:0):0;if(same){e.shkT=t+SHAKE2.sec;return 1+SHAKE2.add*n}e.shkA=A;e.shk=Math.min(SHAKE2.max,n+1);e.shkT=t+SHAKE2.sec;
  if(n)pop(e.x,e.y-178,'흔들림 '+'·'.repeat(n),'#ffb09a',1);if(e===me&&n&&!save.n.shakeSay){save.n.shakeSay=1;keep();toast('연달아 맞으면 받는 피해가 점점 커집니다. 14초 동안 맞지 않으면 초기화됩니다')}return 1+SHAKE2.add*n}
/* 보스 방에서 쓰러진 친구를 일으키는 빠르기(보통 방은 5). 곁에 오래 서 있어야 해서 누가 갈지 정해야 해요 */
/* 혼자(연습 친구와 둘)일 때는 나눠 맡을 사람이 없어서 조금 덜 아프고 덜 몰아쳐요 */
const lone2=v=>R.n<2?v:1,few2=k=>lerp(B2[k].few||.68,1,clamp(more()/4,0,1)); // 사람이 적으면 막아 줄 보호막도 적어서 덜 아파요
const tough2=()=>!!B2[boss2()?.k]?.tough;
const RAISE2=2,FALLS2=3;
/* 새 보스 방에서는 한 사람이 세 번째 쓰러지면 그 방이 끝날 때까지 못 일어나요(약초사의 세계수만 일으켜요). 모두 쓰러지면 다시 켜기예요 */
const out2=e=>tough2()&&e.fallEp===R.ep&&(e.falls|0)>=FALLS2;
function fall2(e){if(!tough2()||camp())return;if(e.fallEp!==R.ep){e.fallEp=R.ep;e.falls=0}e.falls++;e.shkT=0;if(e===me){const n=FALLS2-e.falls;toast(n>0?`쓰러졌습니다! 아군이 곁에 오래 있어야 부활합니다. 이 방에서 ${n}번 더 쓰러지면 부활 불가`:'세 번 쓰러져 이 방에서는 부활할 수 없습니다. 남은 아군을 응원하세요')}}
/* 장면을 못 끝내면 다음에 무너질 때까지 화가 나 있어요 */
const MAD2=1.3,mad2=(q,on)=>{if(!B2[q.k]?.tough||!!q.mad===!!on)return;q.mad=on?1:0;q.pow*=on?MAD2:1/MAD2;if(on){pop(q.x,q.y-Math.min(q.h,150)-20,'분노!','#ff9477',1);if(me.in&&Math.abs(me.x-q.x)<1600)toast('보스가 분노했습니다. 무력화하면 가라앉습니다')}};
const laneOf=(a,i,gap)=>a.tx%gap+i*gap,lanes2=gap=>Math.ceil(W/gap);
/* 때가 되기 전에 끝난 공격은 바로 접어요 */
const done2=q=>{q.act=null;q.vx=0;if(leads())q.next=Math.min(q.next,now()+.9)};

/* ----- 장면: 시작할 때 부르고(길잡이), 모두 끝나면 무너져요 ----- */
const spread2=n=>Array.from({length:n},(_,i)=>Math.round(W*(.14+.72*(n<2?.5:i/(n-1))))),crowd2=(a,b)=>a-(a>2&&R.n<2?1:0)+(more()>=2?1:0)+(more()>=4?b:0);
function openScene(q,k,n){q.sig='';if(leads())for(const x of spread2(n)){const z=spawn(k,x);z.awake=true;z.next=now()+1+Math.random()*1.6}}
const again2=q=>(q.stage|0)>1?1:0; // 두 번째 장면은 하나 더 많아요
const propsOf=k=>alive().filter(q=>q.k===k);
/* 못 끝낸 채 시간이 다 되면: 마지막 1.7초 동안 땅이 붉어지고, 발판에 없으면 맞아요 */
const FAIL2=1.7;
function sceneTick(q,a,p,k,after=1.2){
  const A=ACT[a.k],left=A.d-p,L=propsOf(k);
  if(left<.15&&once(a,'fail')&&L.length){shake(me.x,.6);fx.push({k:'nova',x:q.x,y:ground(q.x),d:.8,t0:now()});each2(e=>{if(low(e,70))hurt(e,maxHp(e)*.6,null)});mad2(q,1)}
  if(!leads()||a.end)return;
  if(p>A.w+after&&!L.length){a.end=1;winScene(q)}
  else if(left<.1){a.end=1;for(const z of L)z.mine+=mobHp(z)+1;q.next=now()+1.4;me.acted=1}}
function winScene(q,s=SCENE_DOWN){crumble(q,s);q.next=q.stun+.7;me.acted=1}
/* 장면의 물건은 스스로 생각하지 않아요. 보스가 쓰러지면 함께 사라져요. 길잡이만 */
function propThink(q,t){if(PROP2[q.k].own)return PROP2[q.k].own(q,t);q.vx=0;const b=boss2();if(!b||!isScene(b.act?.k)&&t-q.at>1.5){q.mine+=mobHp(q)+1;me.acted=1;return}
  if(q.k==='bulb'&&t>q.next){q.next=t+2.5+Math.random()*1.1;q.an++;me.acted=1;mobDo(q,'gnaw',Math.round(q.x),0,q.an)}
  THINK2[q.k]?.(q,t)}
const sceneWard=m=>B2[m.k]&&!(m.stun>now())&&(m.sig||isScene(m.act?.k))||wipeWard(m)?SCENE_WARD:1;
/* 보스가 받는 피해의 배수. 장면이면 조금만, 방패 자세면 앞에서는 하나도 */
function ward2(m,e,from){
  const k=m.act?.k,w=sceneWard(m);if(w<1)return w;if(!B2[m.k])return 1;if(m.stun>now())return SOFT;
  if(k==='guardup'&&guarding(m)){if((from-m.x)*m.f>0){if(e&&!((e.pricked||0)>now())){e.pricked=now()+.45;hurt(e,5*m.pow,null,1);pop(m.x+m.f*46,m.y-m.h-10,'가시 방패','#c3dcd6',1)}return 0}wedge(m,3.5);return 1}
  return B2[m.k].hard??HARD}
/* 체력이 내려가는 동안 한 번씩 일어나는 일. 모두의 화면에서 */
function boss2Tick(q,t){const B=B2[q.k];if(!B)return;const p=mobHp(q)/q.max,s=SCENE_AT.filter(v=>p<=v).length;
  if(s>(q.stage|0)){q.stage=s;q.sig=B.scene;ring(q.x,q.y-q.h*.5,240,DNG,.8,10);quake=Math.max(quake,.4);if(me.in&&Math.abs(me.x-q.x)<1600){sfx('roar',1.3);title(B.say[0],B.say[1],2600)}}
  if(p<=.5&&!q.halfSay){q.halfSay=1;if(me.in&&!isScene(q.act?.k))toast(B.half)}}

/* ----- 땅에 남는 것: 각자 화면에서 ----- */
let brier=[]; // 가시 덤불 {x, t0, till}
function ground2(t){
  if(brier.length){brier=brier.filter(b=>b.ep===R.ep&&b.till>t&&!R.clear);const q=boss2();if(q)each2(e=>{if(low(e,24)&&!((e.brierT||0)>t)&&brier.some(b=>t>b.t0+.35&&Math.abs(b.x-e.x)<30)){e.brierT=t+.7;hurt(e,5*q.pow,null,1)}})}}
/* 걸음, 미끄러움, 무게에 끼어드는 곳. players.js의 step이 불러요 */
let field2=null;const feel2=()=>{field2=boss2()||null};
const tread2=e=>field2?.k==='angler'&&half2(field2)&&!field2.hid&&e.y>ground(e.x)-6?.86:1;

/* ===== 초롱아귀 (안개 호수): 물결, 초롱의 차례, 물방울, 솟구치기 ===== */
/* 밀물: 한쪽 벽에서 다른 쪽 벽까지. 절반 아래면 반대쪽에서 하나 더 */
const TIDE={w:1,v:800,gap:1.3},tideX=(a,i,p)=>{const u=p-TIDE.w-i*TIDE.gap,s=(a.n+i)%2?1:-1;return u<0?null:s>0?-30+u*TIDE.v:W+30-u*TIDE.v};
/* 초롱의 차례: 네 무리가 차례로 반짝이고, 그 차례대로 물 밑에서 물어요. 한 번 문 자리는 안전해요 */
const LAMP={gap:200,r:94,show:.42,bite:2.1,step:.66},ORDER=[[0,2,1,3],[2,0,3,1],[1,3,0,2],[3,1,2,0],[0,3,1,2],[2,1,3,0]],lampNo=(a,i)=>ORDER[a.n%6][i%4],lampT=(a,i)=>LAMP.bite+lampNo(a,i)*LAMP.step;
/* 솟구치기: 물 밑으로 갔다가 겨눈 곳을 넘어 뛰어요. 활처럼 뛰는 몸 아래가 안전해요 */
const BREACH={r:330,T:.95},breachAt=a=>{const s=a.n%2?1:-1,m=clamp(a.tx,430,W-430);return[m-s*BREACH.r,m+s*BREACH.r,s]};
Object.assign(ACT,{
  tide:{w:TIDE.w,d:5.1,go(q,a){a.two=half2(q)},run(q,a,p){for(let i=0;i<(a.two?2:1);i++){const x=tideX(a,i,p);if(x!==null&&x>-60&&x<W+60)hit2(q,a,'t'+i,17,e=>Math.abs(e.x-x)<34&&low(e,58))}if(p>TIDE.w+(a.two?TIDE.gap:0)+W/TIDE.v)done2(q)}},
  lamps:{w:LAMP.bite,d:LAMP.bite+LAMP.step*3+.5,run(q,a,p){for(let k=0;k<4;k++)if(p>LAMP.bite+k*LAMP.step&&once(a,'b'+k)){shake(me.x,.22);if(k)sound('thump',{x:me.x,v:.7});for(let i=0;i<=lanes2(LAMP.gap);i++){if(lampNo(a,i)!==k)continue;const x=laneOf(a,i,LAMP.gap);if(Math.abs(x-me.x)<vw)fx.push({k:'jaw',x,d:.55,t0:now()});hit2(q,a,'k'+k,17,e=>Math.abs(e.x-x)<LAMP.r&&low(e,116))}}}},
  bubble:{w:.75,d:1.5,go(q,a){for(let i=-3;i<=3;i++){if(!i)continue;const hh=(i+a.n)%2?36:132,j=i;foeShot(q,{k:'bub',x:q.x+i*18,y:q.y-60,vx:i*78,r:19,life:5.5,n:9*q.pow,t0:now(),mv(s){const u=now()-s.t0;s.y=ground(clamp(s.x,0,W))-lerp(60,hh,Math.min(1,u*2))-20*Math.sin(u*2+j)},tag(e){e.held=now()+.9}})}}},
  breach:{w:1.35,d:3.1,free:1,prep(q,a,p){const[A]=breachAt(a);q.hid=p>.3;q.vx=p>.3?clamp((A-q.x)*6,-1300,1300):0},
    go(q,a){const[A,B,s]=breachAt(a);q.hid=false;q.x=A;q.y=ground(A);q.vy=-1700*BREACH.T/2;q.vx=(B-A)/BREACH.T;q.f=s;q.g=false;a.two=half2(q);fx.push({k:'splash',x:A,r:125,d:.6,t0:now()});shake(A,.3);hit2(q,a,'up',18,e=>Math.abs(e.x-A)<125&&low(e,100))},
    run(q,a,p){const[,B]=breachAt(a);if(!a.land){if(p>1.5)body2(q,a,16,-14,-16);if(q.g&&p>1.7){a.land=p;q.vx=0;fx.push({k:'splash',x:B,r:170,d:.7,t0:now()});shake(B,.45);hit2(q,a,'dn',22,e=>Math.abs(e.x-B)<165&&low(e,90))}}
      else{q.vx=0;if(a.two){const r=(p-a.land)*560;if(r<620)hit2(q,a,'w',13,e=>Math.abs(Math.abs(e.x-B)-r-60)<30&&low(e,50))}}}},
  deep:{w:1.4,d:26,prep(q,a,p){q.sig='';q.hid=p>.4;q.vx=0},go(q){openScene(q,'bulb',crowd2(3,1)+again2(q))},run(q,a,p){q.hid=true;q.vx=clamp((W/2-q.x)*2,-300,300);sceneTick(q,a,p,'bulb')}},
  gnaw:{w:.95,d:1.5,go(q,a){fx.push({k:'jaw',x:q.x,d:.55,t0:now()});zap(q,a,e=>Math.abs(e.x-q.x)<98&&low(e,112),13)}}});
/* ===== 가시 기사 (가시덤불 성): 창 돌진, 창비, 채찍, 방패 ===== */
const LANCE={gap:132,r:59,T:[1.05,2,2.95]},WHIP={T:[.85,1.6,2.35,3.1],r:470,lo:52,hi:46},whipHi=(a,i)=>i===1,JOUST={gap:150,v:900,stay:3.8};
const GUARD={on:.45,off:2.75,turn:1.6,r:215,warn:.95},guarding=q=>{const a=q.act,p=a?now()-a.t0:0;return a?.k==='guardup'&&p>GUARD.on&&p<GUARD.off};
/* 장면의 창비: 1.9초마다 세 칸에 하나씩, 자리를 옮겨 가며 */
const THICK={from:2.6,every:1.9,warn:1.05},thickAt=(a,k,i)=>(i+k+a.n)%3===0,wallX=n=>{const L=spread2(n);return L.slice(1).map((x,i)=>(x+L[i])/2)},roseN=q=>crowd2(3,1)+again2(q);
Object.assign(ACT,{
  joust:{w:.95,d:5.6,go(q,a){a.f=q.f;a.run=1;a.no=half2(q)?2:1;shake(q.x,.2)},run(q,a,p){
    if(a.run){q.vx=a.f*JOUST.v;const i=Math.round((q.x-a.tx%JOUST.gap)/JOUST.gap),x=laneOf(a,i,JOUST.gap);if(once(a,'g'+a.no+i)&&Math.abs(q.x-x)<70&&x>120&&x<W-120){const old=brier.find(b=>Math.abs(b.x-x)<9);old?old.till=now()+JOUST.stay:brier.push({x,ep:R.ep,t0:now(),till:now()+JOUST.stay})}
      body2(q,a,20,-4,-90);if(q.x<130&&a.f<0||q.x>W-130&&a.f>0){a.run=0;a.at=p;a.no--;q.vx=0;shake(q.x,.35);a.seen=new Set([...a.seen].filter(k=>typeof k==='string'))}}
    else{q.vx=0;if(p-a.at>.62){if(a.no>0){a.run=1;a.f=-a.f;q.f=a.f}else done2(q)}else if(a.no>0)q.f=-a.f}}},
  lances:{w:LANCE.T[0],d:3.6,run(q,a,p){const n=half2(q)?3:2;LANCE.T.forEach((T,k)=>{if(k>=n||p<T||!once(a,'v'+k))return;shake(me.x,.2);if(k)sound('shards',{x:me.x,v:.7});for(let i=0;i<=lanes2(LANCE.gap);i++){if((i+k+a.n)%2)continue;const x=laneOf(a,i,LANCE.gap);if(Math.abs(x-me.x)<vw)fx.push({k:'lance',x,d:.7,t0:now()});hit2(q,a,'h'+k,16,e=>Math.abs(e.x-x)<LANCE.r)}})}},
  whip:{w:WHIP.T[0],d:3.8,run(q,a,p){const n=half2(q)?4:3;WHIP.T.forEach((T,i)=>{if(i>=n||p<T)return;const hi=whipHi(a,i);if(once(a,'s'+i)){fx.push({k:'lash',x:q.x,y:q.y,hi,r:WHIP.r,d:.32,t0:now()});if(i)sound('cleave',{x:q.x})}if(p<T+.1)hit2(q,a,'l'+i,14,e=>{const h=ground(e.x)-e.y;return Math.abs(e.x-q.x)<WHIP.r&&(hi?h>WHIP.hi&&h<215:h<WHIP.lo)})});if(p>WHIP.T[n-1]+.4)done2(q)}},
  guardup:{w:GUARD.on,d:3.5,go(q,a){a.f=q.f;a.two=half2(q)},run(q,a,p){q.vx=0;q.f=a.two&&p>GUARD.turn?-a.f:a.f;if(p>GUARD.off&&once(a,'bash')){slash({x:q.x+q.f*40,y:q.y},q.f,DNG,GUARD.r);sound('cleave',{x:q.x});shake(q.x,.2);hit2(q,a,'bs',20,e=>(e.x-q.x)*q.f>-10&&(e.x-q.x)*q.f<GUARD.r&&low(e,120))}}},
  bramble:{w:1.4,d:27,prep(q){q.sig='';q.vx=clamp((W/2-q.x)*3,-500,500)},go(q){openScene(q,'rose',roseN(q))},run(q,a,p){q.vx=0;sceneTick(q,a,p,'rose');
    const L=wallX(roseN(q)).slice(0,Math.max(0,propsOf('rose').length-1));if(p>2)each2(e=>{for(const x of L)if(Math.abs(e.x-x)<26&&low(e,88)&&!((e.wallT||0)>now())){e.wallT=now()+.6;hurt(e,9*q.pow,null,1);e.vx=(e.x<x?-1:1)*330;e.x=x+(e.x<x?-28:28)}});
    const k=Math.floor((p-THICK.from)/THICK.every);if(k>=0&&p-THICK.from-k*THICK.every>THICK.warn&&ACT.bramble.d-p>FAIL2&&once(a,'v'+k)){shake(me.x,.15);for(let i=0;i<=lanes2(LANCE.gap);i++){if(!thickAt(a,k,i))continue;const x=laneOf(a,i,LANCE.gap);if(Math.abs(x-me.x)<vw)fx.push({k:'lance',x,d:.7,t0:now()});hit2(q,a,'h'+k,12,e=>Math.abs(e.x-x)<LANCE.r)}}}}});

ACTS.push('tide','lamps','bubble','breach','deep','gnaw','joust','lances','whip','guardup','bramble');
Object.assign(COMBO,{angler:['breach','tide'],knight:['joust','whip']});
Object.assign(DODGE,{tide:'물결이 닿는 순간 점프',lamps:'초롱이 켜진 순서대로 공격. 문 자리로 이동',bubble:'낮은 물방울은 점프, 높은 물방울은 그대로',breach:'뛰어오르는 몸 아래로 이동',deep:'초롱 바로 밑을 피해서 공격',
  joust:'돌진하면 점프, 남은 가시는 밟지 않기',lances:'창이 꽂힌 자리로 이동',whip:'낮은 채찍은 점프, 높은 채찍은 그대로',guardup:'정면 공격은 반격당함. 등 뒤로 이동',bramble:'울타리를 뛰어넘어 장미 베기'});
FOE_WARN.jump.push('tide','joust');FOE_WARN.gather.push('deep','bramble');FOE_ROAR.push('breach','joust','deep','bramble');
Object.assign(FOE_HIT,{tide:'sweep',lamps:'thump',bubble:'gas',breach:'leap',joust:'hooves',lances:'shards',whip:'cleave',guardup:'creak'});
Object.assign(ROAR,{angler:.7,knight:.94});Object.assign(BODY,{angler:'soft',knight:'rock',bulb:'soft',rose:'wood'});
Object.assign(LORE,{
  angler:{who:'물길을 비추던 등불지기',bye:'물이 맑아졌구나. 바닥까지 보인다.',at:560,s:.5,d:'안개 낀 밤마다 물 밑에서 초롱을 흔들어 배를 불러들였어요. 마지막 배가 돌아오지 않자 더 깊이 내려가 기다렸어요.',say:['발밑을 비춰 줄게.','물은 돌아오는 길을 알아.']},
  knight:{who:'성문의 등불을 지키던 등불지기',bye:'문을 열겠다. 들어오너라.',at:2420,s:.5,d:'아무도 다치지 않게 성을 가시로 둘렀어요. 가시가 너무 자라 자신도 나오지 못했어요.',say:['이제 문은 열려 있다.','가시는 바깥이 아니라 안에서 자란다.']}});

/* ===== 피하는 법: 연습 친구와 시험용 자동 플레이가 함께 써요. still=멈추기, hold=때리지 않기 ===== */
const hold2=e=>{const q=field2;return!!q&&guarding(q)&&(e.x-q.x)*q.f>0};
/* 장면에서는 숨은 보스 대신 부술 것을 노려요 */
const prey2=L=>{const P=L.filter(q=>PROP2[q.k]&&!PROP2[q.k].calm);return P.length?P:L};
/* L 가운데 위험하지 않은 가장 가까운 자리 */
const safest=(e,bad,step=24,far=520)=>{for(let d=0;d<=far;d+=step)for(const s of d?[-1,1]:[1]){const x=e.x+s*d;if(x>80&&x<W-80&&!bad(x))return x}return null};
function dodge2(e,react,z){
  const q=field2,t=now();if(!q)return z;const a=q.act,p=a?t-a.t0:0;let{go,jump}=z;
  if(e.g&&brier.some(b=>b.till>t&&(b.x-e.x)*(e.vx||0)>0&&Math.abs(b.x-e.x)<75))jump=1;
  if(a&&p>react){const lane=(gap,r,bad)=>safest(e,x=>{const i=Math.round((x-a.tx%gap)/gap);return[i-1,i,i+1].some(j=>j>=0&&Math.abs(laneOf(a,j,gap)-x)<r+8&&bad(j))});
    if(a.k==='tide')for(let i=0;i<(half2(q)?2:1);i++){const x=tideX(a,i,p+.2),s=(a.n+i)%2?1:-1;if(x!==null&&(e.x-x)*s>-60&&(e.x-x)*s<70)jump=1}
    if(a.k==='lamps'){const k=Math.floor((p-LAMP.bite)/LAMP.step)+1,T=LAMP.bite+k*LAMP.step;if(k<4&&T-p<.75+react)go=lane(LAMP.gap,LAMP.r,i=>lampNo(a,i)===Math.max(0,k))??go}
    if(a.k==='breach'){const[A,B]=breachAt(a);if(p<2.45)go=safest(e,x=>Math.abs(x-A)<150&&p<1.4||Math.abs(x-B)<190||Math.abs(x-A)<135)??(A+B)/2;if(a.land&&half2(q)){const r=(p-a.land)*560;if(Math.abs(Math.abs(e.x-B)-r-90)<50)jump=1}}
    if(a.k==='joust'&&a.run&&(e.x-q.x)*q.f>0&&Math.abs(e.x-q.x)<290)jump=1;
    if(a.k==='lances'){const k=LANCE.T.findIndex(T=>p<T);if(k>=0&&k<(half2(q)?3:2))go=lane(LANCE.gap,LANCE.r,i=>(i+k+a.n)%2===0)??go}
    if(a.k==='whip'&&Math.abs(e.x-q.x)<WHIP.r+60){const i=WHIP.T.findIndex(T=>p<T+.08);if(i>=0&&i<(half2(q)?4:3)){if(whipHi(a,i))jump=WHIP.T[i]-p<.8?-1:jump;else if(WHIP.T[i]-p<.2)jump=1}}
    if(a.k==='guardup'&&p<GUARD.off+.1){const f=a.two&&p>GUARD.turn-.25?-(a.f??q.f):a.f??q.f;if((e.x-q.x)*f>-40)go=q.x-f*130}
    if(isScene(a.k)&&ACT[a.k].d-p<FAIL2+.4){const pl=[...plats].sort((u,v)=>Math.abs(u.x-e.x)-Math.abs(v.x-e.x))[0];if(pl){go=pl.x;if(Math.abs(pl.x-e.x)<pl.w/2)jump=1}}
    if(a.k==='bramble'){const k=Math.max(0,Math.floor((p-THICK.from)/THICK.every)),u=p-THICK.from-k*THICK.every;if(u>react*.6&&u<THICK.warn)go=lane(LANCE.gap,LANCE.r,i=>thickAt(a,k,i))??go;
      for(const x of wallX(roseN(q)).slice(0,Math.max(0,propsOf('rose').length-1)))if(Math.abs(x-e.x)<95&&(x-e.x)*(e.vx||e.f)>0)jump=1}}
  let still=0;const zz=a&&p>react&&DODGE2[a.k]?.(e,q,a,p,react,{go,jump});if(zz){go=zz.go??go;jump=zz.jump??jump;still=zz.still||0}const own=DODGE2[q.k]?.(e,q,a,p,react,{go,jump});if(own){go=own.go??go;jump=own.jump??jump}
  for(const b of alive())if(b.k==='bulb'&&b.act?.k==='gnaw'&&t-b.act.t0>react&&t-b.act.t0<1&&Math.abs(b.x-e.x)<106)go=b.x+(e.x<b.x?-124:124);
  return{go,jump:jump<0?0:jump,duck:jump<0,still,hold:hold2(e)}}

/* ===== 그림: 예고와 움직이는 것 ===== */
const arrowRow=(x,f,p)=>arrows(x,ground(clamp(x,0,W))-22,f,p);
const failTell=(q,p)=>{const left=ACT[q.act.k].d-p;if(left<FAIL2&&left>0){const k=1-left/FAIL2;band(0,W,k,50*k+10);for(const l of plats)safeSpot2(l.x,l.y,l.w*.42,.5+.5*k)}};
const safeSpot2=(x,y,r,a=1)=>{g.save();g.globalAlpha=a;g.lineWidth=5;g.strokeStyle='#7dffcf';g.beginPath();g.ellipse(x,y,r,10,0,0,TAU);g.stroke();g.restore()};
Object.assign(TELL,{
  tide:(q,a,p)=>{const s=a.n%2?1:-1;for(const[i,o]of half2(q)?[[s,1],[-s,.4]]:[[s,1]]){if(o>=1)band(0,W,p,22);arrowRow(clamp(cam.x-i*vw*.36,70,W-70),i,p*o)}},
  lamps:()=>{},bubble:(q,a,p)=>shine(g,DNG,q.x,q.y-60,24+44*p,.95),
  breach:(q,a,p)=>{const[A,B]=breachAt(a);band(A-125,A+125,p,20);band(B-165,B+165,p,24);const y=ground(A);g.save();g.globalAlpha=.25+.5*p;g.strokeStyle='#ffe3b1';g.lineWidth=3;g.setLineDash([14,12]);g.beginPath();g.moveTo(A,y-20);g.quadraticCurveTo((A+B)/2,y-400,B,ground(B)-20);g.stroke();g.restore();safeSpot((A+B)/2,88,.45+.5*p)},
  deep:(q,a,p)=>shine(g,'#8fe8ff',q.x,ground(q.x)-20,60+120*p,.8*(1-p*.5)),gnaw:(q,a,p)=>band(q.x-98,q.x+98,p,20),
  joust:(q,a,p)=>{band(q.x-q.f*50,q.f>0?W-60:60,p,38);arrowRow(q.x+q.f*150,q.f,p)},lances:()=>{},whip:()=>{},
  guardup:(q,a,p)=>{const x=q.x+q.f*64;g.save();g.globalAlpha=.3+.6*p;g.strokeStyle='#c3dcd6';g.lineWidth=7;g.beginPath();g.arc(q.x,q.y-q.h*.5,92,q.f>0?-1.1:Math.PI-1.1,q.f>0?1.1:Math.PI+1.1);g.stroke();g.restore();glint(g,x,q.y-q.h*.6,14*p)},
  bramble:(q,a,p)=>{for(const x of wallX(roseN(q)))band(x-28,x+28,p,16)}});
/* 물결 하나: 앞이 둥글게 말린 물마루 */
function waveArt(x,s,n){const y=ground(clamp(x,0,W));g.save();g.translate(x,y+4);g.scale(s,1);const w='M-150 0C-90 -14 -50 -58 -8 -74C18 -82 44 -66 40 -44C30 -56 14 -54 10 -38C6 -18 22 -4 44 0Z';ink(g,w,null,DNG+'40',13);ink(g,w,null,DNGD,7);ink(g,w,grad(g,-76,0,'#6fc0de','#2b6f9c','#17405e'),DNG,2.6);ink(g,'M-104 -6C-66 -18 -40 -46 -10 -60M-60 -4C-36 -14 -22 -30 -6 -44',null,'#a9e6ffaa',3);for(let i=0;i<5;i++){const u=calm?.5:(n*2.2+i*.2)%1;oval(g,40-u*46,-70+u*26-i*4,5*(1-u)+2,4*(1-u)+2,'#eafcff')}g.restore()}
/* 예고가 끝난 뒤에도 이어지는 것들. drawTells가 불러요 */
function drawB2(n){
  const L=cam.x-vw,Rt=cam.x+vw,q=boss2();
  for(const b of brier){if(b.x<L||b.x>Rt)continue;const k=clamp((n-b.t0)/.35,0,1)*clamp((b.till-n)/.4,0,1);for(const d of[-18,0,18])spike(b.x+d,(d?26:38)*k,DNG,'#3a1626');hazArc(b.x,ground(b.x)-1,34*k,.8,3,.16)}
  if(!q)return;const a=q.act,p=a?n-a.t0:0;DRAW2[q.k+0]?.(q,n,L,Rt);
  if(q.k==='angler'&&half2(q)){g.save();g.globalAlpha=.3;g.fillStyle='#3f9ad0';g.beginPath();g.moveTo(L,400);for(let x=Math.max(0,L);x<=Math.min(W,Rt);x+=24)g.lineTo(x,ground(x)-15-(calm?0:3*Math.sin(x*.02+n*2)));g.lineTo(Math.min(W,Rt),400);g.fill();g.restore()}
  if(!a||q.stun>n)return;
  if(a.k==='tide')for(let i=0;i<(a.two?2:1);i++){const x=tideX(a,i,p);if(x!==null&&x>L&&x<Rt)waveArt(x,(a.n+i)%2?1:-1,n)}
  if(a.k==='lamps')for(let i=0;i<=lanes2(LAMP.gap);i++){const x=laneOf(a,i,LAMP.gap);if(x<L||x>Rt||x>W-20)continue;const no=lampNo(a,i),y=ground(x)-190+(calm?0:6*Math.sin(n*2+i)),on=clamp(1-Math.abs(p-.3-no*LAMP.show)/.24,0,1),u=(p-lampT(a,i)+.7)/.7;
    if(p<lampT(a,i)){g.save();g.globalAlpha=.75;g.strokeStyle='#8fc7d8';g.lineWidth=2;g.beginPath();g.moveTo(x,y-120);g.lineTo(x,y-14);g.stroke();g.drawImage(lanternArt,x-12,y-17,24,35);g.restore();shine(g,on>.05?'#ffe98a':'#6fd0e8',x,y,26+70*on,.4+.6*on);if(on>.05){g.font='900 26px sans-serif';g.textAlign='center';g.lineWidth=6;g.strokeStyle='#04060acc';g.strokeText(no+1,x,y-30);g.fillStyle='#ffe98a';g.fillText(no+1,x,y-30)}}
    if(u>0&&u<1)band(x-LAMP.r,x+LAMP.r,u,22);if(p>lampT(a,i)+.1&&p<LAMP.bite+LAMP.step*3+.1)safeSpot(x,60,.7)}
  if(a.k==='breach'&&a.land&&a.two){const[,B]=breachAt(a),r=(p-a.land)*560+60;if(r<680)for(const s of[-1,1])waveArt(B+s*r,s,n)}
  if(a.k==='breach'&&!a.land&&p>1.35){const B=breachAt(a)[1],u=clamp((p-1.35)/.95,0,1);if(a.two)band(B-680,B+680,u,8);band(B-165,B+165,u,26)}
  if(a.k==='lances'){const N=half2(q)?3:2,k=LANCE.T.findIndex(T=>p<T);if(k>=0&&k<N){const T0=k?LANCE.T[k-1]:0,u=clamp((p-T0)/(LANCE.T[k]-T0),0,1);for(let i=0;i<=lanes2(LANCE.gap);i++){const x=laneOf(a,i,LANCE.gap);if(x>L&&x<Rt&&(i+k+a.n)%2===0)beamV(x,LANCE.r-4,u)}}}
  if(a.k==='whip'){const N=half2(q)?4:3,i=WHIP.T.findIndex(T=>p<T);if(i>=0&&i<N){const T0=i?WHIP.T[i-1]:0,u=clamp((p-T0)/(WHIP.T[i]-T0),0,1);if(whipHi(a,i)){const x0=clamp(q.x-WHIP.r,0,W),x1=clamp(q.x+WHIP.r,0,W),y=ground(q.x)-128;g.save();g.globalAlpha=.1+.2*u;g.fillStyle=hot1();g.fillRect(x0,y-62,x1-x0,124);for(const d of[-62,62])hazLine(x0,y+d,x1,y+d,.6+.4*u,3.4);g.restore();safeSpot(q.x,WHIP.r,.35+.5*u)}else band(q.x-WHIP.r,q.x+WHIP.r,u,30)}}
  if(a.k==='joust'&&!a.run&&a.no>0&&p>ACT.joust.w)band(q.x+a.f*50,a.f>0?60:W-60,clamp((p-a.at)/.62,0,1),38);
  if(guarding(q)){g.save();g.globalAlpha=.85;g.strokeStyle='#c3dcd6';g.lineWidth=8;g.beginPath();g.arc(q.x,q.y-q.h*.5,92,q.f>0?-1.1:Math.PI-1.1,q.f>0?1.1:Math.PI+1.1);g.stroke();g.strokeStyle='#ff8a90';g.lineWidth=2.5;for(let i=-3;i<=3;i++){const v=(q.f>0?0:Math.PI)+i*.34;g.beginPath();g.moveTo(q.x+Math.cos(v)*94,q.y-q.h*.5+Math.sin(v)*94);g.lineTo(q.x+Math.cos(v)*112,q.y-q.h*.5+Math.sin(v)*112);g.stroke()}g.restore();safeSpot(q.x-q.f*120,60,.6);const u=(p-GUARD.off+GUARD.warn)/GUARD.warn;if(u>0)band(q.x,q.x+q.f*GUARD.r,u,30)}
  if(a.k==='bramble'&&p>ACT.bramble.w){const h=clamp((p-1.4)/.6,0,1);for(const x of wallX(roseN(q)).slice(0,Math.max(0,propsOf('rose').length-1)))if(x>L&&x<Rt)for(const d of[-20,-7,7,20])spike(x+d,(94-Math.abs(d)*.8)*h,DNG,'#3a1626');
    const k=Math.floor((p-THICK.from)/THICK.every),u=(p-THICK.from-k*THICK.every)/THICK.warn;if(k>=0&&u<1&&ACT.bramble.d-p>FAIL2)for(let i=0;i<=lanes2(LANCE.gap);i++){const x=laneOf(a,i,LANCE.gap);if(thickAt(a,k,i)&&x>L&&x<Rt)beamV(x,LANCE.r-4,u)}}
  DRAW2[q.k]?.(q,a,p,n,L,Rt);if(isScene(a.k))failTell(q,p)}
MOBFX.jaw=(s,p,o,a)=>{const y=ground(clamp(s.x,0,W)),h=130*Math.sin(Math.min(1,p*1.5)*Math.PI*.62);g.globalCompositeOperation='source-over';g.globalAlpha=a;for(const f of[-1,1]){g.save();g.translate(s.x+f*(74-34*Math.min(1,p*2.4)),y+6);g.scale(f,1);ink(g,`M-34 0Q-30 ${-h*.7} 12 ${-h}L2 ${-h*.72} 14 ${-h*.6} 0 ${-h*.44} 12 ${-h*.3} -2 ${-h*.18} 8 0Z`,'#1d4a60',DNG,4);g.restore()}for(let i=0;i<8;i++){const v=i/8*Math.PI;oval(g,s.x-Math.cos(v)*110*o,y-Math.sin(v)*90*o,7*a+1,7*a+1,'#c9f4ffcc')}};
MOBFX.splash=(s,p,o,a)=>{const y=ground(clamp(s.x,0,W));g.globalCompositeOperation='source-over';g.globalAlpha=a;for(let i=0;i<13;i++){const v=(i+.5)/13*Math.PI,r=s.r*(.5+.6*o);oval(g,s.x-Math.cos(v)*r,y-Math.sin(v)*r*.95+p*p*70,11*a+3,15*a+3,i%2?'#7fc8eacc':'#dff8ffcc')}g.strokeStyle='#dff8ff';g.lineWidth=6*a+1;g.beginPath();g.ellipse(s.x,y,s.r*o,14*o,0,0,TAU);g.stroke()};
MOBFX.lance=(s,p,o,a)=>{const y=ground(clamp(s.x,0,W)),d=p<.12?(1-p/.12)*-420:0;g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,a*2);for(const k of[-30,0,30]){const X=s.x+k,Y=y+d+8;ink(g,`M${X-6} ${Y-150}L${X} ${Y} ${X+6} ${Y-150}Z`,DNG,DNGD,2.5);ink(g,`M${X-13} ${Y-96}L${X} ${Y-84} ${X+13} ${Y-104}`,null,'#e8a0a8',3)}};
MOBFX.lash=(s,p,o,a)=>{const h=s.hi?128:18;g.globalCompositeOperation='source-over';g.globalAlpha=a;for(const f of[-1,1]){const X=s.x+f*s.r*Math.min(1,p*3);g.lineCap='round';for(const[c,w]of[[DNG+'50',13],['#2a0c18',7],[DNG,3.6],['#ffe9e0',1.2]]){g.strokeStyle=c;g.lineWidth=w*a+1;g.beginPath();g.moveTo(s.x,s.y-90);g.quadraticCurveTo((s.x+X)/2,s.y-h-(s.hi?40:-6),X,ground(clamp(X,0,W))-h);g.stroke()}}};
/* 물방울 */
const bubArt=fxArt(64,64,32,32,q=>{const d=q.createRadialGradient(0,4,2,0,0,26);d.addColorStop(0,'#8fdcf23a');d.addColorStop(.72,'#3a8fbc70');d.addColorStop(.94,'#c4f2ffe0');d.addColorStop(1,'#eafcff');oval(q,0,0,26,26,d);q.globalCompositeOperation='lighter';shine(q,DNG,0,3,20,.7);q.globalCompositeOperation='source-over';ink(q,'M-19 -9A21 21 0 0 1 -6 -20',null,'#fffffff0',3);oval(q,-12,-12,2,3.4,'#ffffff',.7);ink(q,'M9 19A21 21 0 0 0 19 9',null,'#ffffff90',1.4);q.strokeStyle=DNG;q.lineWidth=1.4;q.beginPath();q.arc(0,0,27.5,0,TAU);q.stroke()});
const SHOT2={bub(s,t){const k=s.r/24;g.rotate(0);g.scale(k,k);put2(bubArt)}};
/* 장면의 물건. 우두머리 그림이 생겨도 이것은 여기서 그려요 */
MART.bulb=art2(90,150,45,120,q=>{ink(q,'M0 -118Q-14 -86 2 -58',null,'#2b5a6a',6);ink(q,'M0 -118Q-14 -86 2 -58',null,'#7fb8c8',2.5);ink(q,'M-24 -34C-26 -58 -12 -66 0 -66C12 -66 26 -58 24 -34C22 -12 12 0 0 2C-12 0 -22 -12 -24 -34Z',grad(q,-66,2,'#fff2b8','#ffb84a','#a85a1c'),'#4a2410',3);ink(q,'M-12 -64Q0 -76 12 -64L9 -56H-9Z','#3f7484','#12303a',2);oval(q,0,-32,11,16,'#fff8dc');ink(q,'M-18 -12L-10 4 -4 -8 2 6 8 -8 14 2 18 -14',null,'#4a2410',2.5)});
MART.rose=art2(150,130,75,118,q=>{for(const[x,b]of[[-52,-.5],[-30,.3],[34,-.2],[56,.6]])ink(q,`M${x} 6Q${x+b*40} -26 ${x*.4} -52`,null,'#2f4a34',7);for(const[x,y,v]of[[-46,-12,-1],[-34,-30,-.6],[42,-16,.9],[36,-34,.6]]){q.save();q.translate(x,y);q.rotate(v);ink(q,'M-4 2L0 -15 4 2Z','#c9b48a','#2a1b14',1.4);q.restore()}
  for(let i=0;i<7;i++){const v=i/7*TAU;q.save();q.translate(0,-62);q.rotate(v);ink(q,'M0 0C-20 -10 -18 -38 0 -44C18 -38 20 -10 0 0Z',i%2?'#b02a48':'#d8486a','#4a0f22',2);q.restore()}for(let i=0;i<5;i++){q.save();q.translate(0,-62);q.rotate(i/5*TAU+.4);ink(q,'M0 0C-11 -6 -10 -20 0 -24C10 -20 11 -6 0 0Z','#f07a92','#7a1a34',1.6);q.restore()}oval(q,0,-62,8,8,'#ffd9a0')});
Object.assign(RIM,{bulb:'#ffe2a0',rose:'#ff9ab0'});
/* 몸, 무대, 노래가 아직 없으면 as에 적힌 옛 보스의 것을 빌려요. 생기면 저절로 그것을 써요 */
const borrow2=()=>{for(const k in PROP2)if(MART[k])MART[k].lit=null;for(const k in B2){const o=MOBS[k].as;for(const T of[ARENA,FIRE,SONGS,RIM])T[k]??=T[o]}};borrow2();
