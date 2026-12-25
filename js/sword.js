/* ===== 대검: 느리지만 한 방이 무거운 딜러 =====
   짧게 누르면 크게 두 번 휘두르고 내려찍어요. 누르고 있으면 힘을 모으고, 놓으면 넓게 베어요(모아 베기).
   모으는 동안에는 맞아도 끊기지 않지만 피해는 그대로 받고, 느리게 걷고, 구르지 못해요.
   숫자는 jobs.js의 JOBS.sword(기본 공격 a.c, 모아 베기 a.g)와 여기 HEAVE. 여는 조건은 sword-open.js, 모습은 art-sword.js, 이펙트는 fx-sword.js. */
/* tap=이보다 짧게 누르면 보통 공격, half·full=모으는 초, keep=가득 찬 뒤 닿는 적이 있을 때 저절로 놓기까지, most=가득 찬 채 버티는 초, slow=모으는 동안의 걸음, share=한 번에 여럿을 벨 때 둘째부터의 몫, wide=무거운 칼날 한 단계에 늘어나는 몫, burst=모아 베기의 몫에 곱하는 수, step=앞의 적에게 내딛는 빠르기 */
const HEAVE={tap:.15,half:.55,full:1.15,keep:.3,most:2.6,slow:.5,queue:.45,share:.4,wide:.1,burst:.5,step:190};
const heaveRate=e=>(1+.08*bl(e,'haste')+.15*bl(e,'oBlood'))*((e.brace||0)>now()?2:1);
/* 모으기 시작과 끝을 알려요. 친구 화면에서도 칼을 들어 올린 채로 보여요 */
const setHeave=(e,v)=>{e.chg=v?now():0;e.chgFull=0;if(e.sd)e.sd.chg=e.chg};
function heaveOff(e){if(!e.hv)return;const on=e.hv.on;e.hv=null;if(on)tellEvo(e,'heave',0)}
/* 싸움의 매 순간, K.a를 보고 불려요(foes.js) */
function swordPress(dt){
  const e=me,t=now(),H=e.hv,free=t>=e.cd[0]&&!(e.dash>0);
  if((e.lunge||0)>t&&e.g&&!e.on&&!e.down&&!(e.dash>0))e.x=clamp(e.x+e.lungeF*HEAVE.step*dt,30,W-30);
  if(e.down){heaveOff(e);e.tapQ=0;return}
  if(e.tapQ&&free){const ok=t-e.tapQ<HEAVE.queue+.1;e.tapQ=0;if(ok&&!H){cast(e,0);return}}
  if(K.a){
    if(!H){e.hv={t0:t,u:0,on:0,full:0};return}
    if(H.on){H.u+=dt*heaveRate(e);
      if(H.u>=HEAVE.half&&!H.mid){H.mid=1;chime(1,.35)}
      if(H.u>=HEAVE.full){if(!H.full){H.full=t;tellEvo(e,'heave',2)}
        /* 가득 찼으면 닿는 적이 있을 때 저절로 놓아요. 계속 누르고만 있어도 싸울 수 있게 */
        const near=foes().some(q=>(q.x-e.x)*e.f>-60-q.w&&Math.abs(q.x-e.x)<165+q.w&&q.y>e.y-120&&q.y-q.h<e.y+12);if(t-H.full>(near?HEAVE.keep:HEAVE.most))heaveGo(e)}}
    else if(free&&t-H.t0>=HEAVE.tap){H.on=t;tellEvo(e,'heave',1)}
    return}
  if(!H)return;if(H.on)heaveGo(e);else{e.hv=null;if(free)cast(e,0);else if(e.cd[0]-t<HEAVE.queue)e.tapQ=t}}
function heaveGo(e){const u=e.hv.u,k=u>=HEAVE.full?5:u>=HEAVE.half?4:0;e.hv=null;setHeave(e,0);if(k)e.combo=0;e.heave=k;cast(e,0);e.heave=0}
const swordAim=e=>{const q=foes().filter(q=>(q.x-e.x)*e.f>-90&&Math.abs(q.x-e.x)<520).sort((a,b)=>b.w-a.w||Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];return Math.round(q?q.x:clamp(e.x+e.f*210,90,W-90))};
/* 적의 투사체를 지워요. 저마다 자기 화면에서 셈해요 */
const sweepShots=(x,y,r)=>{for(const s of shots)if(s.foe&&s.k!=='rock'&&s.life>0&&Math.hypot(s.x-x,s.y-y)<r){s.life=0;burst(s.x,s.y,'#ffe2a0',6)}};
/* 대검은 피해가 커도 적을 멀리 밀지 않아요. 밀려나면 이어지는 다음 칼이 빗나가요 */
const nudge=(e,n)=>e.r==='sword'?Math.min(n,8):n;
/* 여럿을 한 번에 벨 때: 가장 큰 적(같으면 가까운 적)은 온전히, 나머지는 HEAVE.share만큼만. 한 방이 커서 몰린 적에게 너무 세지지 않게 해요 */
const hewShare=e=>HEAVE.share+HEAVE.wide*bl(e,'tHeavy');
const hewAll=(e,L,n,big,x,z=1)=>L.sort((a,b)=>b.w-a.w||Math.abs(a.x-e.x)-Math.abs(b.x-e.x)).forEach((q,i)=>wound(q,i?n*hewShare(e)*z:n,e,big,0,x)),
  hewSwing=(e,n,reach,back,big)=>{const a=e.x-(e.f>0?back:reach),b=e.x+(e.f>0?reach:back),L=foes().filter(q=>q.x+q.w>a&&q.x-q.w<b&&q.y>e.y-110&&q.y-q.h<e.y+12);hewAll(e,L,n,big,undefined,big?HEAVE.burst:1);return L.length},
  hewRound=(e,x,y,r,n,big)=>hewAll(e,foes().filter(q=>Math.hypot(q.x-x,(q.y-Math.min(q.h/2,60))-y)<r+q.w*.7),n,big,x);
const blade=(e,f,kind,o={})=>fx.push({k:'blade',e,f,kind,d:kind>3?.42:kind===3?.36:.3,t0:now(),...o});
const pose=(e,k)=>{if(e.an)e.an.pose=k};
/* 파고들며 가르기: 지나온 길의 적을 한 번씩 */
function cleave(e,o,x,y,f,n,l,s=.24,back){
  s+=.03*l;fx.push({k:'rush',e,x,y,X:x,f,d:s+.34,s,t0:now()});if(o){e.f=f;e.dash=s;e.armor=Math.max(e.armor||0,now()+s+.12)}
  after(e,s,()=>{blade(e,f,6,{back});if(!o)return;const a=Math.min(x,e.x)-34,b=Math.max(x,e.x)+34,A=f>0?a:a-52,B=f>0?b+52:b;for(const q of foes())if(q.x+q.w>A&&q.x-q.w<B&&q.y>e.y-120&&q.y-q.h<e.y+14)wound(q,n,e,1,0,x);if(e===me)quake=Math.max(quake,.16)})}
/* 받아넘기는 자세 */
const PARRY=.9,parryUp=(e,o,n,v,cd)=>{fx.push({k:'stance',e,d:PARRY,t0:now()});if(!mineIs(e))return;const till=e.parry=now()+PARRY;e.parryN=n;e.parryV=v;
  soon(PARRY+.02,()=>{if(e.parry===till){e.parry=0;e.cd[2]-=cd/2}})};
/* 맞기 전에(evolve.js의 evoTake). 참이면 그 공격은 없던 일이 돼요 */
function swordTake(e,n,drip,t){if(drip||n<ROLL.least)return false;
  if((e.brace||0)>t&&e.braceUp&&t-(e.braceT||0)>.3){e.braceT=t;e.temper=Math.min(4,(e.temper||0)+1);pop(e.x,e.y-190,`벼린 칼날 ${e.temper}`,'#ffd98a');if(e===me)chime(e.temper,.6)}
  if(!((e.parry||0)>t))return false;e.parry=0;e.inv=t+.5;if(e===me){chime(5,.8);buzz(14)}pop(e.x,e.y-204,'받아쳤다!','#ffd98a',1);tellEvo(e,'parry',e.parryV);if(bl(e,'tParry'))heal(e,8*bl(e,'tParry'));return true}
Object.assign(SAID,{
  /* 모으기: 1 시작, 2 가득, 0 그만둠 */
  heave(e,o,x,y,f,v){if(v===2){e.chgFull=now();fx.push({k:'brim',e,d:.5,t0:now()});if(e===me){chime(4,.6);buzz(10)}}else setHeave(e,v)},
  /* 받아 낸 순간의 되받아 베기 */
  parry(e,o,x,y,f,v){for(const s of fx)if(s.k==='stance'&&s.e===e)s.d=.01;e.an={id:0,s:5,t0:now()-.1,d:.85};blade(e,e.f,7);fx.push({k:'shards',x:x+e.f*30,y:y-44,c:'#ffe2a0',d:.5,t0:now()});shakeAt(x,.28,500);sfx('parry');
    if(o)hewRound(e,x,y-38,178,e.parryN||84,1);if(v===3){ring(x,y-40,300,'#ffd98a',.6,9);near(x,y,320,a=>{a.cheer=Math.max(a.cheer||0,now()+4);if(a!==e)pop(a.x,a.y-158,'공격력 증가','#ffd569')})}}});
SAID_KEYS.push('heave','parry');

/* 하늘에서 내려오는 빛의 검. at초 뒤에 (X, 땅)에 꽂혀요 */
const skySword=(e,X,at,z,d)=>fx.push({k:'sky',x:X,y:ground(clamp(X,0,W)),at,z,d,t0:now()});
const swordLand=(e,o,X,r,n,z=1)=>{const Y=ground(clamp(X,0,W));crackAt(X,Y,r*.8,.9);ring(X,Y-10,r,'#ffe2a0',.55,10);shakeAt(X,.3+.3*z,900);ultHit(o,e,X,Y-60,r,n)};
const swordBurst=(e,o,X,r,n)=>{const Y=ground(clamp(X,0,W));fx.push({k:'nova2',x:X,y:Y-70,r,c:'#ffd98a',d:.8,t0:now()});shakeAt(X,.45,900);if(Math.abs(me.x-X)<700)sfx('boom',.5);ultHit(o,e,X,Y-60,r,n)};
ULTS.sword=(e,o,x,y,f,a)=>{const X=clamp(+a||x+f*210,60,W-60);skySword(e,X,.8,1,2.2);after(e,.8,()=>swordLand(e,o,X,225,150));after(e,1.75,()=>swordBurst(e,o,X,260,90))};
DO.sword=[(e,o,x,y,f,a)=>{const[n,,,at]=chainOf('sword',a),end=chainEnd('sword',a),big=a>3,full=a===5;setHeave(e,0);
    const k=(big||end?1+.05*bl(e,'tHeavy'):1)*(big?1+.25*(o&&e.temper||0):1);if(big&&o)e.temper=0;
    if(o&&e===me&&foes().some(q=>{const d=(q.x-e.x)*f-q.w;return d>46&&d<215&&Math.abs(q.y-e.y)<120})){e.lunge=now()+at;e.lungeF=f} // 멀면 한 걸음 내디디며 베어요
    after(e,at,()=>{blade(e,f,a);if(end||full)bodyCrack(e.x+f*(full?112:92),e.y-4,full?104:64,.45);if(!o)return;
      const hit=hewSwing(e,n*k,full?184:big?156:end?138:130,full?64:big?44:24,big);landed(e,a,hit);if(e===me&&(end||big))quake=Math.max(quake,full?.26:end?.15:.12)})},
  (e,o,x,y,f,l)=>cleave(e,o,x,y,f,52*(1+.1*num(l,0,3)),num(l,0,3)),
  (e,o)=>parryUp(e,o,84*(1+.1*bl(e,'tParry')),0,JOBS.sword.s[1].cd),
  ()=>{},ULTS.sword];

/* ----- 기술 변형 ----- */
const edgeWave=(e,f,o)=>shoot(e,f,{k:'edge',vx:f*760,r:40,life:.72,pierce:1,big:1,t0:now(),x0:e.x,...o});
const leapSlam=(e,o,x,y,r,n,then,hop=560)=>{pose(e,'slam');plunge(e,o,x,y,{hop,hit:.36,z:.95},(X,Y)=>{const f=e.f;crackAt(X+f*30,Y,r,.7);ring(X+f*30,Y-10,r,'#ffe2a0',.42,8);blade(e,f,3);shakeAt(X,.32,600);const c=slamHit(o,e,X+f*30,Y,r,n,1);slamStun(X+f*30,Y,r,.8);then?.(X,Y,c)})};
const whirl=(e,o,r,n,times,gap,pullTo,last)=>{pose(e,'spin');if(e.an)e.an.d=times*gap+.3;for(let i=0;i<times;i++)after(e,.1+i*gap,()=>{const L=last&&i===times-1;fx.push({k:'whirl',e,r,i,big:L,d:.4,t0:now()});sweepShots(e.x,e.y-40,r+20);if(pullTo)for(const q of alive())if(Math.abs(q.x-e.x)<r+130+q.w&&Math.abs(q.y-e.y)<170)pull(q,e.x+(q.x<e.x?-1:1)*(q.w+34),.34);if(o)hewRound(e,e.x,e.y-36,r,L?last:n,L);if(L)shakeAt(e.x,.25,500)})};
FORMS.sword=[[
    {n:'날아가는 검기',k:'검기',cd:6,an:.6,link:'tCleave',d:'칼을 크게 휘둘러 앞으로 날아가는 검기를 보냅니다. 지나는 적마다 46의 피해를 줍니다.',i:'M8 3c9 3 11 15 0 18 5-5 5-13 0-18M3 8h4M2 12h6M3 16h4',
      go(e,o,x,y,f,p){pose(e,'wave');after(e,.2,()=>{blade(e,f,1);edgeWave(e,f,{own:o,n:46*p})})}},
    {n:'뛰어올라 찍기',k:'찍기',cd:8,an:.7,link:'tCleave',d:'높이 뛰어올라 앞을 내려찍습니다. 58의 피해를 주고 0.8초 기절시킵니다. 공중에서 쓰면 곧장 내려찍습니다.',i:'M12 2v12M8 10l4 5 4-5M3 19h18M6 22h12M5 6l2 2M19 6l-2 2',
      go(e,o,x,y,f,p){leapSlam(e,o,x,y,150,58*p)}}],[
    {n:'버티는 자세',k:'버티기',cd:10,an:.4,link:'tParry',d:'3초 동안 받는 피해가 70% 감소하고, 힘을 모으는 속도가 2배가 됩니다.',i:'M12 3v14M9 17h6M12 17v4M5 7c-2 4-2 8 0 11M19 7c2 4 2 8 0 11',
      go(e,o,x,y,f,p){fx.push({k:'brace',e,d:3,t0:now()});if(mineIs(e)){e.armor=e.brace=now()+3*Math.min(1.6,p);e.braceUp=0}}},
    {n:'돌려 베기',k:'돌려 베기',cd:8,an:.8,link:'tParry',d:'대검을 크게 세 바퀴 돌려 한 바퀴에 26의 피해를 주고, 닿는 투사체를 모두 지웁니다.',i:'M20 12a8 8 0 1 1-4-7M16 2v4h-4M12 8v8',
      go(e,o,x,y,f,p){whirl(e,o,150,26*p,3,.2)}}]];

/* ----- 진화 ----- */
EVO.sword={1:[
    {n:'되돌아 가르기',link:'tCleave',root:1,cd:5.6,an:.62,d:'앞으로 파고들며 118의 피해를 줍니다. 1.2초 안에 다시 누르면 되돌아오며 한 번 더 가릅니다. 첫 번째가 끝나자마자(0.3초 안) 누르면 피해가 1.6배가 됩니다.',
      aim(e){const r=used(e,1);if(r)return now()-r.t0<.62?2:1;again(e,1,1.4,0,.3);return 0},
      go(e,o,x,y,f,p,t,l){const n=118*(1+.1*l);if(!t){cleave(e,o,x,y,f,n,l);return}if(t>1){pop(x,y-176,'완벽한 되가르기!','#ffd98a',1);if(e===me)chime(5,.7)}cleave(e,o,x,y,-f,n*(t>1?1.6:1),l,.24,t)}},
    {n:'자라는 검기',cd:6,an:.6,d:'날아갈수록 커지는 검기를 보냅니다. 가까이에서는 90, 끝까지 날아가면 170의 피해를 줍니다. 멀리 떨어져서 쓰세요.',
      go(e,o,x,y,f,p){pose(e,'wave');after(e,.2,()=>{blade(e,f,1);edgeWave(e,f,{own:o,n:90*p,life:.86,grow:1,mv(s){const u=clamp((now()-s.t0)/.72,0,1);s.r=36+44*u;s.n=(90+80*u)*p}})})}},
    {n:'이어지는 찍기',cd:8,an:.7,d:'뛰어올라 내려찍어 70의 피해를 줍니다. 적을 맞히면 1.4초 안에 두 번 더 이어서 찍을 수 있고, 찍을 때마다 넓고 강해져 마지막은 125의 피해를 줍니다.',
      aim(e){const r=used(e,1);return r?r.n:0},
      go(e,o,x,y,f,p,t){t=clamp(t|0,0,2);leapSlam(e,o,x,y,145+t*30,[70,92,125][t]*p,(X,Y,c)=>{if(o&&c&&t<2){again(e,1,1.4,t+1,.05);if(e===me)chime(2+t*2,.8)}},520+t*60)}}],
  2:[
    {n:'새벽을 부르는 되받기',link:'tParry',root:1,cd:8,an:.9,d:'잠시 칼을 세워 다음 공격 한 번을 막아 내고 195의 피해를 되돌려줍니다. 막아 내면 주변 아군 모두의 공격력이 4초 동안 30% 증가합니다.',
      go(e,o,x,y,f,p,t,l){parryUp(e,o,195*(1+.1*l),3,8)}},
    {n:'칼날 벼리기',cd:10,an:.4,d:'3.5초 동안 받는 피해가 70% 감소하고 힘이 2배 빨리 모입니다. 그동안 맞을 때마다 다음 모아 베기의 피해가 25%씩, 최대 100%까지 증가합니다.',
      go(e,o,x,y,f,p){fx.push({k:'brace',e,d:3.5,t0:now(),big:1});if(mineIs(e)){e.armor=e.brace=now()+3.5*Math.min(1.6,p);e.braceUp=1;e.temper=0}}},
    {n:'휘몰아치는 칼바람',cd:8,an:1.1,d:'대검을 다섯 바퀴 돌리며 주변 적을 끌어당기고 투사체를 지웁니다. 한 바퀴에 28, 마지막 바퀴에 86의 피해를 줍니다.',
      go(e,o,x,y,f,p){whirl(e,o,165,28*p,5,.18,1,86*p)}}],
  4:[
    {n:'쏟아지는 빛의 검',an:1.25,d:'빛의 검 여섯 자루가 앞으로 차례차례 꽂히며 55씩 피해를 주고, 마지막에 가장 큰 검이 떨어져 넓은 범위에 240의 피해를 줍니다.',
      aim:e=>swordAim(e),
      go(e,o,x,y,f,p,X){X=clamp(X||x+f*210,60,W-60);for(let i=0;i<6;i++){const Z=clamp(X+[-150,120,-60,180,-10,60][i],50,W-50);soon(.1+i*.17,()=>skySword(e,Z,.45,.42,.95));after(e,.55+i*.17,()=>{const Y=ground(Z);crackAt(Z,Y,70,.5);shakeAt(Z,.14,600);ultHit(o,e,Z,Y-50,118,55)})}soon(1.05,()=>skySword(e,X,.8,1.15,1.7));after(e,1.85,()=>swordLand(e,o,X,250,240,1.2))}},
    {n:'새벽이 머무는 검',an:1.25,d:'빛의 검이 꽂히며 190의 피해를 주고 8초 동안 그 자리에 섭니다. 검 곁의 아군은 공격력이 30% 증가하고, 끝날 때 검이 터져 넓은 범위에 180의 피해를 줍니다.',
      aim:e=>swordAim(e),
      go(e,o,x,y,f,p,X){X=clamp(X||x+f*210,60,W-60);skySword(e,X,.8,1,.86);after(e,.8,()=>{swordLand(e,o,X,225,190);const Y=ground(X);zone({form:'dawn',e,x:X,y:Y,r:280,till:now()+8,every:.25,run(){near(X,Y,280,a=>{a.cheer=Math.max(a.cheer||0,now()+.6)})}});soon(7.95,()=>swordBurst(e,o,X,300,180))})}}]};
evoDress('sword');
/* 지금 누르면 좋은 기술 번호(evoCue). 자동 플레이가 써요 */
function swordCue(e,near1,soonHit){const t=now(),v=i=>vr(e,i),ok=i=>e.cd[i]<=t,a=reOpen(e,1);
  if(a&&ok(1)){if(v(1)===3&&near1(300).some(q=>(q.x-e.x)*e.f<20))return 1;if(v(1)===5&&near1(190).length)return 1}
  if(!a&&ok(1)&&v(1)===4&&alive().some(q=>(q.x-e.x)*e.f>240&&Math.abs(q.x-e.x)<560&&Math.abs(q.y-e.y)<90))return 1;
  if(ok(2)&&(v(2)===0||v(2)===3)&&soonHit(230))return 2;
  if(ok(2)&&(v(2)===1||v(2)===4)&&soonHit(240))return 2;
  return 0}
