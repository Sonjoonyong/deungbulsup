/* ===== 기술 2차 진화: 네 번째와 여섯 번째 지역의 보스를 이기면 기술이 한 번 더 크게 바뀌어요 =====
   네 번째 보스 뒤에는 액티브 하나, 여섯 번째 보스 뒤에는 남은 액티브나 궁극기를 키워요. 앞에서 고른 변형에서 이어져요.
   그냥 세지기만 하는 것은 없어요. 때를 맞추거나, 자리를 잡거나, 아군과 함께 써야 힘이 나요.

   번호: me.vr[1], me.vr[2]는 0 그대로, 1·2 변형, 3·4·5 진화(그대로, 변형 1, 변형 2에서 자란 것). me.vr[4]는 궁극기 진화 3·4.
   친구에게는 변형과 똑같이 스킬 번호의 십의 자리로 알려요(52 = 액티브 2, 변형 2에서 자란 진화). 저장도 me.vr 하나면 돼요.
   go(누가, 내 것인지, x, y, 방향, 세기, 정한 값, 축복 단계, 정한 값 그대로). 피해는 쓴 사람만, 회복과 보호막은 저마다 자기 화면에서 셈해요.
   aim은 쓴 사람 화면에서만 불려요. 다시 누르는 기술은 여기서 again과 used로 차례를 셈해요. root=1이면 원래 기술의 축복이 그대로 들어요. */
function EVO_AT(){return lastOf()<MAXD?[0,16,20]:[0,4*PER,6*PER]} // 짧은 오늘의 숲에서는 두 번째 보스와 세 번째 지역의 우두머리 뒤
const STARMARK='M19.500 1l1.200 2.300 2.300 1.200-2.300 1.200-1.200 2.300-1.200-2.300-2.300-1.200 2.300-1.200z';
const shieldUp=(a,n,s=6)=>{a.sh=Math.max(a.shT>now()?a.sh:0,n);a.shT=now()+s},mineIs=e=>e===me||e===bot;
const hitOne=(o,e,q,n,x,ult)=>{const z=o&&foes().find(z=>z.d===q);if(z)wound(z,n,e,1,ult,x)};
/* 궁극기의 피해. 게이지를 다시 채우지 않아요 */
const ultHit=(o,e,x,y,r,n,seen)=>{if(o)for(const q of foes())if(!seen?.has(q.d)&&Math.hypot(q.x-x,(q.y-Math.min(q.h/2,60))-y)<r+q.w*.7){seen?.add(q.d);wound(q,n,e,1,1,x)}};
const readying=q=>!!q.act&&winding(q),shakeAt=(x,p,r=700)=>{if(Math.abs(me.x-x)<r)quake=Math.max(quake,p)};
/* 다시 누르기: again=s초 안에 한 번 더 쓸 수 있게 열어 둬요(그동안 진짜 쿨타임은 back에). used=열려 있으면 닫고 돌려줘요 */
function again(e,id,s,n=0,min=.22){if(e.echo)return;(e.re??={})[id]={id,t0:now(),till:now()+s,back:e.cd[id],n,ep:R.ep};e.cd[id]=now()+min}
function used(e,id){const r=e.re?.[id];if(!r||e.echo||now()>r.till||r.ep!==R.ep)return null;e.re[id]=null;e.cd[id]=Math.max(now()+.2,r.back);return r}
const reOpen=(e,id)=>{const r=e.re?.[id];return r&&now()<=r.till&&r.ep===R.ep?r:null};
/* 일어난 일 알리기: 스킬 소식에 번호 5로 끼워 보내서 친구 화면에서도 같은 일이 일어나요 */
function tellEvo(e,k,v=0,x=e.x,y=e.y){const a=`${SAID_KEYS.indexOf(k)}*${Math.round(v)}`,X=Math.round(x),Y=Math.round(y);if(e===me){S.cs=[...S.cs,[++S.csN,5,X,Y,e.f,a]].slice(-6);me.acted=1}SAID[k](e,mineIs(e),X,Y,e.f,Math.round(v))}
const SAID={
  /* 빛의 방벽이 되비춘 순간 */
  mirror(e,o,x,y){ring(x,y-36,180,'#c9f4ff',.45,10);fx.push({k:'shards',x,y:y-38,c:'#a3edff',d:.6,t0:now()});if(o)strike(true,e,x,y-36,175,55,1)},
  /* 성벽이 막아 낸 한 번 */
  dome(e,o,x,y){const q=fields.find(q=>q.dome&&q.store&&Math.hypot(q.x-x,q.y-y)<q.dome+60);if(q){q.n=Math.min(12,(q.n||0)+1);fx.push({k:'shards',x,y:y-38,c:'#ffe2a0',d:.4,t0:now()})}},
  /* 세 번 걷기의 마지막 */
  cross(e,o,x,y){fx.push({k:'crescent',x,y:y-40,r:150,d:.55,t0:now()});for(const a of[.7,2.4])fx.push({k:'cut',x,y:y-44,a,d:.35,t0:now()});if(o)strike(true,e,x,y-36,150,60,1)},
  /* 돌림노래의 마지막 화음 */
  chord(e,o,x,y){for(let i=0;i<4;i++)soon(i*.07,()=>ring(x,y-36,200+i*70,['#b9f29a','#ffe2a0','#9fe8ff','#d0acff'][i],.7,9));fx.push({k:'notes',x,y,c:'#ffe2a0',d:1.2,t0:now()});near(x,y,390,a=>heal(a,22));if(o)strike(true,e,x,y-36,390,36,1);if(Math.abs(me.x-x)<900){chime(0,.8);chime(2,.8);chime(4,.8)}},
  /* 진화한 순간. v=스킬 번호와 진화 번호 */
  grow(e,o,x,y,f,v){fx.push({k:'grow',e,d:2.4,t0:now()});ring(x,y-36,260,'#ffe2a0',.9,10);burst(x,y-44,'#ffe2a0',26);if(e!==me){const q=formOf(e.r,v%10,v/10|0);if(q)toast(`${e.name}님의 스킬 진화: ${q.n}`)}},
  /* 내리꽂은 몸이 닿은 자리(js/landing.js) */
  land(e,o,x,y){if(!o)for(const D of e.drops||[])D.at=[x,y]}};
const SAID_KEYS=Object.keys(SAID);

/* 나아가는 성벽, 부르는 달처럼 매 순간 움직이는 것은 every를 짧게 하고 피해는 beat로 따로 재요 */
const beat=(q,k,s)=>{const t=now();if(t<(q[k]||0))return false;q[k]=t+s;return true};
const pull=(q,x,k)=>{if(!MOBS[q.k].boss&&!MOBS[q.k].still&&q.k!=='nest'){q.x+=(x-q.x)*k;q.ex=0}};
/* 앞 장면 뒤로 흐른 초. 화면이 느려도 같은 빠르기로 움직여요 */
const flow=q=>{const t=now(),d=Math.min(.05,t-(q.lt??t));q.lt=t;return d};
const liveIn=(x,y,r)=>alive().filter(q=>Math.hypot(q.x-x,q.y-q.h/2-y)<r+q.w);

const EVO={
  guard:{1:[
    {n:'되비추는 방벽',link:'gWall',root:1,cd:8,an:.5,d:'나와 주변 아군에게 45의 보호막을 부여합니다. 사용 후 1초 안에 받는 공격을 무효화하고, 맞은 사람마다 주변 적에게 55의 피해를 되돌려줍니다. 공격이 닿기 직전에 쓰세요.',
      go(e,o,x,y,f,p,t,l){DO.guard[1](e,o,x,y,f,l);fx.push({k:'glass',x,y,r:230,d:1,t0:now()});near(x,y,230,a=>{a.mir=now()+1;a.mirN=45+20*l})}},
    {n:'주고받는 방패',cd:6,an:.4,d:'방패가 오갈 때 18씩 피해를 주고, 스친 아군에게 18의 보호막을 줍니다. 돌아온 방패를 받자마자 다시 누르면 더 세게 던집니다. 세 번째는 38의 피해를 줍니다.',
      aim(e){const r=used(e,1);return r?r.n:0},
      go(e,o,x,y,f,p,t){t=clamp(t|0,0,2);if(mineIs(e))shieldUp(e,25*p,5);const gave=new Set([e]),n=[18,26,38][t]*p,sp=820+t*140;
        shoot(e,f,{k:'shield',vx:f*sp,r:24+t*7,own:o,n,big:t>1,pierce:1,life:1.7,t0:now(),glow:t,on:q=>{if(q.taunt!==undefined)lureOne(q,e)},
          mv(s){const a=now()-s.t0;s.y=Math.min(s.y,ground(s.x)-30);for(const z of mineL())if(!z.down&&!gave.has(z)&&Math.abs(z.x-s.x)<46&&Math.abs(z.y-38-s.y)<70){gave.add(z);shieldUp(z,18*p);ring(z.x,z.y-36,60,'#7fdcff',.35,5)}
            if(a>.45){if(!s.back){s.back=1;s.seen.clear()}const dx=e.x-s.x,dy=e.y-38-s.y,D=Math.hypot(dx,dy)||1;s.vx=dx/D*(960+t*90);s.vy=dy/D*(960+t*90);if(D<36&&s.life>0){s.life=0;ring(e.x,e.y-36,70+t*20,'#ffe2a0',.35,7);if(o&&t<2&&!e.down){again(e,1,.75,t+1,0);if(e===me)chime(2+t*2,.8)}}}}})}},
    {n:'나아가는 성벽',cd:10,an:.5,d:'앞에 6초 동안 벽을 세워 적과 투사체를 막습니다. 벽을 지나간 아군의 화살, 씨앗, 음파는 피해가 40% 증가합니다. 다시 누르면 벽이 돌진하며 48의 피해를 줍니다.',
      aim(e){if(used(e,1))return 1;again(e,1,6,0,.5);return 0},
      go(e,o,x,y,f,p,t){if(t===1){const q=fields.find(q=>q.form==='wall'&&q.e===e);if(q){q.push=f;q.till=now()+1;q.seen=new Set();shakeAt(q.x,.25);ring(q.x,q.y-80,150,'#7fdcff',.4,9)}return}
        const X=clamp(x+f*82,90,W-90),Y=floorAt(X,y);ring(X,Y-60,130,'#7fdcff',.5,8);
        zone({form:'wall',evo:1,e,x:X,y:Y,till:now()+6*Math.min(1.6,p),every:.001,run(q){const dt=flow(q);
          for(const s of shots)if(!s.foe&&!s.lit&&Math.abs(s.x-q.x)<Math.abs(s.vx)*.02+16&&s.y>q.y-185){s.lit=1;s.n*=1.4;s.big=1;burst(s.x,s.y,'#c9f4ff',5)}
          if(q.push){q.x=clamp(q.x+q.push*680*dt,80,W-80);q.y=floorAt(q.x,q.y);for(const z of alive())if(Math.abs(z.x-q.x)<z.w+42&&atFloor(z,q.x,q.y,175)){if(!q.seen.has(z)){q.seen.add(z);hitOne(o,e,z,48*p,q.x);stun(z,.5)}if(!MOBS[z.k].boss&&!MOBS[z.k].still){z.x=clamp(q.x+q.push*(z.w+16),80,W-80);z.ex=0}}}
          else if(beat(q,'hitT',.5)&&o)for(const z of foes())if(Math.abs(z.x-q.x)<z.w+34&&atFloor(z,q.x,q.y,170))wound(z,13*p,e,0,0,q.x)}})}}],
  2:[
    {n:'맞서는 외침',link:'gRoar',root:1,cd:6.4,an:.5,d:'주변 적을 도발합니다. 공격을 준비하던 적은 공격이 끊기고 기절합니다. 하나라도 끊으면 주변 아군의 공격력이 4초 동안 30% 증가합니다. 보스는 무력화 게이지가 두 배로 쌓입니다.',
      aim:e=>alive().filter(q=>readying(q)&&Math.abs(q.x-e.x)<300+q.w).length,
      go(e,o,x,y,f,p,t){DO.guard[2](e,o,x,y);if(!t)return;fx.push({k:'shards',x,y:y-60,c:'#ffd569',d:.7,t0:now(),big:1});pop(x,y-190,'기선 제압!','#ffd569',1);ring(x,y-40,420,'#ffd569',.55,11);shakeAt(x,.25);
        for(const q of alive())if(readying(q)&&Math.abs(q.x-x)<330+q.w)stun(q,1);near(x,y,420,a=>{a.cheer=Math.max(a.cheer||0,now()+4)})}},
    {n:'별을 삼키는 외침',cd:9,an:.6,d:'적을 내 앞으로 끌어온 뒤 0.8초 뒤에 폭발시킵니다. 20의 피해에, 모인 적 하나마다 7씩 더해집니다. 많이 모아서 쓰세요.',
      go(e,o,x,y,f,p){FORMS.guard[1][0].go(e,o,x,y,f,p);fx.push({k:'gulp',x,y:y-42,r:420,d:.85,t0:now()});after(e,.8,()=>{const L=liveIn(x,y-40,190),n=Math.min(8,L.filter(q=>!MOBS[q.k].boss).length);ring(x,y-40,210+n*12,'#ffd569',.55,12);fx.push({k:'nova2',x,y:y-42,r:200+n*14,c:'#ffd569',d:.6,t0:now()});shakeAt(x,.2+n*.04);strike(o,e,x,y-40,195,(20+7*n)*p,1);for(const q of L)stun(q,.7)})}},
    {n:'달빛 반격',cd:9,an:.4,d:'3초 동안 받는 피해가 70% 감소하고, 맞을 때마다 38의 피해를 되돌려줍니다. 다시 누르면 맞은 횟수만큼(최대 다섯 번) 힘이 폭발합니다. 맞은 직후 0.5초 안이면 피해가 1.5배입니다.',
      aim(e){const r=used(e,2);if(r)return 1+Math.min(5,e.ripoC||0)+(now()-(e.ripoAt||0)<.5?10:0);again(e,2,3);e.ripoC=0;e.ripoAt=0;return 0},
      go(e,o,x,y,f,p,t){if(!t){FORMS.guard[1][1].go(e,o,x,y,f,p);e.armor=e.ripo=now()+3;return}const n=(t-1)%10,sure=t>10;e.armor=e.ripo=0;fx.push({k:'crescent',x,y:y-42,r:200+n*34,d:.6,t0:now(),gold:sure});ring(x,y-40,210+n*34,sure?'#ffd569':'#cfe6ff',.5,10);if(sure)pop(x,y-190,'반격!','#ffd569',1);shakeAt(x,.12+n*.06);strike(o,e,x,y-40,200+n*34,(26+30*n)*(sure?1.5:1)*p,1)}}],
  4:[
    {n:'빛을 돌려주는 성벽',an:.7,d:'6초 동안 안의 아군이 무적이 되는 돔을 세웁니다. 막아 낸 공격마다 빛이 모이고(최대 12번), 끝날 때 폭발해 80에 하나마다 28씩 더한 피해를 줍니다.',
      go(e,o,x,y){y=floorAt(x,y);ULTS.guard(e,o,x,y);const q=fields.at(-1);q.store=1;q.n=0;soon(5.95,()=>{const n=q.n||0;ring(x,y-40,430,'#ffe2a0',.8,14);fx.push({k:'nova2',x,y:y-60,r:300+n*14,c:'#ffe2a0',d:.9,t0:now()});shakeAt(x,.3+n*.03);ultHit(o,e,x,y-50,410,80+28*n)})}},
    {n:'함께 걷는 성벽',an:.7,d:'돔이 7초 동안 나를 따라 움직입니다. 안의 아군은 무적이 되고 공격력이 30% 증가합니다. 범위가 조금 좁으니 뭉쳐서 밀고 나가세요.',
      go(e,o,x,y){y=floorAt(x,y);fields.push({dome:205,x,y,t0:now(),till:now()+7,tick:0,walk:e});ring(x,y-30,300,'#ffe2a0',.7,9)}}]},

  stone:{1:[
    {n:'하늘에서 내려치기',link:'sAfter',root:1,cd:7.2,an:.6,d:'땅 울리기를 공중에서 쓰면 발판을 지나 땅까지 내려찍습니다. 높을수록 범위와 피해가 커져 최대 94의 피해를 주고 더 오래 기절시킵니다. 발판에서 뛰어 보세요.',
      aim:e=>clamp(Math.floor((ground(e.x)-e.y)/55),0,4),
      go(e,o,x,y,f,p,h,l){if(!h){DO.stone[1](e,o,x,y,f);return}
        plunge(e,o,x,y,{deep:1,hit:.24,z:1},(X,Y)=>{const r=205+h*34;crackAt(X,Y,r,.8);ring(X,Y-10,r+20,'#ffd569',.45,10);shakeAt(X,.3+h*.08);strike(o,e,X,Y-30,r,26+17*h,1);slamStun(X,Y,r+10,1.5+.25*h);lure(e,X,r+10);aftershock(e,o,X,Y,l)})}},
    {n:'돌아오는 균열',cd:8,an:.6,d:'균열이 끝까지 갔다가 적을 끌고 돌아오며 30의 피해를 더 줍니다. 그 자리를 지키고 서 있으면 돌아온 균열이 발밑에서 폭발해 46의 피해를 줍니다.',
      go(e,o,x,y,f,p){FORMS.stone[0][0].go(e,o,x,y,f,p,0,0,0,(x,y,L)=>{const hit=new Set(),n=L.length;L.forEach(([X,Y],i)=>after(e,.7+(6-i)*.06,()=>{crackAt(X,Y,88);shakeAt(X,.18,400);for(const q of alive())if(Math.abs(q.x-X)<70+q.w&&atFloor(q,X,Y,130)){if(!hit.has(q)){hit.add(q);hitOne(o,e,q,30*p,X)}pull(q,x+f*70,.3)}}));
        after(e,1.18,()=>{if(Math.abs(e.x-x)>70||Math.abs(e.y-y)>150)return;crackAt(x,y,230,.9);ring(x,y-10,240,'#ffd569',.5,11);fx.push({k:'pillars',x,y,on:spanAt(x,y),d:.9,t0:now()});shakeAt(x,.45);strike(o,e,x,y-30,225,46*p,1);slamStun(x,y,230,.8)})})}},
    {n:'함께 울리는 땅',cd:10,an:.6,d:'7초 동안 땅이 흔들려 적이 느려지고 0.7초마다 9의 피해를 받습니다. 그 안에서 망치를 내려치면 땅 전체가 울려, 위의 모든 적이 22의 피해를 더 받습니다.',
      go(e,o,x,y,f,p){FORMS.stone[0][1].go(e,o,x,y,f,p,0,0,0,q=>{q.till=now()+7;q.e=e;q.evo=1;q.p=p})}}],
  2:[
    {n:'구르는 바위',link:'sBoil',root:1,cd:8.8,an:.45,d:'4초 동안 받는 피해가 70% 감소하고, 공격력과 이동 속도가 증가합니다. 달려서 부딪힌 적은 28의 피해를 받고 잠시 기절합니다. 적 사이를 뚫고 달리세요.',
      go(e,o,x,y,f,p,t,l){DO.stone[2](e);if(mineIs(e))e.cheer=Math.max(e.cheer||0,now()+4);const seen=new Map();zone({form:'roll',e,x,y,till:now()+4,every:.04,run(q){if(e.down){q.till=0;return}q.x=e.x;q.y=e.y;if(Math.abs(e.vx)<130)return;for(const z of alive())if(Math.abs(z.x-e.x)<48+z.w&&Math.abs(z.y-e.y)<100&&!(now()-seen.get(z)<1)){seen.set(z,now());hitOne(o,e,z,28,e.x);stun(z,.6);burst(z.x,z.y-z.h/2,'#e8a85a',8);if(!MOBS[z.k].boss)z.vx=Math.sign(e.vx)*260;shakeAt(z.x,.16)}}})}},
    {n:'화산 갑옷',cd:11,an:.45,d:'4초 동안 받는 피해가 70% 감소합니다. 다시 누르면 바로 폭발하고, 막아 낸 만큼 강해집니다. 폭발한 자리에는 4초 동안 용암이 남습니다. 큰 공격을 막은 직후에 누르세요.',
      aim(e){if(used(e,2))return 1;again(e,2,3.95);return 0},
      go(e,o,x,y,f,p,t){const boom=()=>{e.lava=0;const n=(30+Math.min(135,(e.kept||0)*1.5))*p;e.armor=0;bodyCrack(e.x,e.y,240);ring(e.x,e.y-36,255,'#ffc46b',.55,12);fx.push({k:'nova2',x:e.x,y:e.y-40,r:240,c:'#ffb84a',d:.7,t0:now()});shakeAt(e.x,.5);if(Math.abs(me.x-e.x)<600)sfx('boom',.8);strike(o,e,e.x,e.y-36,240,n,1);stunIn(e.x,e.y-36,240,.9);
          const X=e.x,Y=floorAt(X,e.y);soon(Math.min(.5,(Y-e.y)/700),()=>zone({form:'lava',x:X,y:Y,on:spanAt(X,Y),till:now()+4,every:.5,run(){strike(o,e,X,Y-24,190,10*p)}}))};
        if(t){if(e.lava)boom();return}e.armor=now()+4;e.kept=0;const no=e.lava=now();ring(x,y-34,100,'#ffc46b',.4);fx.push({k:'heat',e,d:4,t0:now(),no});after(e,4,()=>{if(e.lava===no)boom()})}},
    {n:'한 몸 갑옷',cd:12,an:.45,d:'나와 주변 아군 모두가 3.5초 동안 받는 피해가 70% 감소합니다. 끝날 때 저마다 주변 적에게 24의 피해를 주고, 막아 낸 만큼 강해집니다.',
      go(e,o,x,y,f,p){ring(x,y-34,330,'#c3dcd6',.5,8);const s=3.5*Math.min(1.4,p);near(x,y,340,a=>{a.armor=now()+s;a.kept=0;pop(a.x,a.y-158,'돌갑옷','#c3dcd6')});const L=fighters().filter(a=>!a.down&&Math.hypot(a.x-x,a.y-y)<340);
        soon(s,()=>{for(const a of L){if(a.down)continue;bodyCrack(a.x,a.y,150);ring(a.x,a.y-36,170,'#e8c88a',.45,9);if(mineIs(a))strike(true,a,a.x,a.y-36,165,(24+Math.min(95,(a.kept||0)*1.3))*p,1)}shakeAt(x,.35)})}}],
  4:[
    {n:'무너지는 산',an:1.1,d:'높이 뛰어올라 내려찍으면 산이 양쪽으로 무너져 내립니다. 떨어진 곳은 120, 한가운데는 두 배, 멀리 굴러간 바위는 55의 피해를 줍니다. 착지 지점을 잘 고르세요.',
      go(e,o,x,y){ULTS.stone(e,o,x,y,e.f,0,(X,Y)=>{ultHit(o,e,X,Y-40,95,120);fx.push({k:'pillars',x:X,y:Y,d:1.1,t0:now(),big:1});const seen=new Set();for(let i=1;i<7;i++)for(const s of[-1,1])after(e,.1+i*.11,()=>{const Z=X+s*(330+i*92);if(Z<60||Z>W-60)return;const G0=ground(Z);crackAt(Z,G0,136,.7);shakeAt(Z,.25,500);ultHit(o,e,Z,G0-30,95,55,seen);slamStun(Z,G0,95,1)})})}},
    {n:'잠에서 깬 거인',an:1.1,d:'내려찍은 뒤 9초 동안 거인이 됩니다. 망치의 범위가 두 배로 넓어지고 34의 피해를 더 주며, 받는 피해가 40% 감소합니다. 되갚기 효과도 그대로 적용됩니다.',
      go(e,o,x,y){ULTS.stone(e,o,x,y,e.f,0,()=>{e.giant=now()+9;ring(e.x,e.y-60,240,'#e8c88a',.8,12);fx.push({k:'grow',e,d:1.4,t0:now(),c:'#e8a85a'})})}}]},

  hunter:{1:[
    {n:'활짝 피는 화살',link:'hTwin',cd:4,an:.4,d:'화살 셋을 부채꼴로 쏴 한 발에 13의 피해를 줍니다. 셋이 한 적에게 모두 적중하면 꽃처럼 터져 주변에 42의 피해를 더 줍니다. 가까이 다가가서 쏘세요.',
      go(e,o,x,y,f,p){after(e,.15,()=>{const C=new Map();for(const v of[-250,-95,45])shoot(e,f,{k:'arrow',vx:f*860,vy:v,g:260,own:o,n:13*p,glow:1,on(d,s){const c=(C.get(d)||0)+1;C.set(d,c);if(c<3)return;const X=d.x,Y=(d.y??ground(d.x))-Math.min(60,(d.h||100)/2);fx.push({k:'flower',x:X,y:Y,r:135,d:.7,t0:now()});ring(X,Y,140,'#c9b8ff',.45,8);strike(o,e,X,Y,125,42*p,1)}})})}},
    {n:'바람을 타는 화살',cd:5,an:.4,d:'뒤로 미끄러지며 화살 셋을 쏴 한 발에 19의 피해를 줍니다. 그 순간 적의 공격을 피하면 바로 다시 쓸 수 있고, 다음 화살은 다섯 발이 되어 한 발에 27의 피해를 줍니다.',
      aim(e){const t=(e.windT||0)>now()?1:0;e.windT=0;return t},
      go(e,o,x,y,f,p,t){for(const v of t?[-130,-85,-45,-10,25]:[-60,-25,10])shoot(e,f,{k:'arrow',vx:f*(t?1080:940),vy:v,g:120,own:o,n:(t?27:19)*p,big:!!t,glow:t});fx.push({k:'trail',e,x,y,X:x,d:.36,t0:now()},{k:'gust',x,y:y-36,f,d:.5,t0:now(),big:t});if(o){e.dash=.17;e.df=-f;e.inv=now()+.42;e.slip=now()+.42}}},
    {n:'별을 먹은 화살',cd:6,an:.4,d:'화살이 적 사이를 다섯 번 튕기며 25의 피해를 줍니다. 튕길 때마다 15% 강해지고, 날아가다 아군 곁을 스치면 한 번 더 튕깁니다(최대 네 번). 아군이 섞여 있을 때 쏘세요.',
      go(e,o,x,y,f,p){after(e,.12,()=>{shoot(e,f,{k:'arrow',vx:f*960,vy:-20,own:o,n:25*p,big:1,pierce:1,life:.8,left:5,glow:1,fed:new Set([e]),
        mv(s){if(s.fed.size<5)for(const a of fighters())if(!a.down&&!s.fed.has(a)&&Math.hypot(a.x-s.x,a.y-38-s.y)<74){s.fed.add(a);s.left++;s.n*=1.15;s.r=Math.min(18,s.r+2);ring(a.x,a.y-36,64,'#ffe98a',.35,6);if(Math.abs(me.x-a.x)<700)chime(s.fed.size,.35)}},
        on(d,s){s.n*=1.15;if(--s.left<=0){s.life=0;return}const q=foes().filter(z=>!s.seen.has(z.d)&&Math.hypot(z.x-s.x,z.y-z.h/2-s.y)<420).sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];
          if(!q){s.seen.clear();s.seen.add(d);const a=fighters().find(a=>!a.down&&!s.fed.has(a)&&Math.hypot(a.x-s.x,a.y-38-s.y)<380);if(a){const A=Math.atan2(a.y-38-s.y,a.x-s.x);s.vx=Math.cos(A)*960;s.vy=Math.sin(A)*960;s.life=.6;s.seen.clear();s.home=d;return}if(MOBS[d.k]?.boss&&s.left<6){s.x-=s.vx*.1;s.seen.clear();s.life=.5;return}s.life=0;return}
          const A=Math.atan2(q.y-q.h/2-s.y,q.x-s.x);s.vx=Math.cos(A)*960;s.vy=Math.sin(A)*960;s.life=.6}})})}}],
  2:[
    {n:'끝까지 당긴 화살',link:'hPierce',cd:7.2,an:.5,d:'한 번 누르면 활을 당기고, 다시 누르면 쏩니다. 줄어들던 고리가 금빛으로 빛나는 순간(1초 뒤)에 놓으면 135, 어긋나면 50이나 75의 피해를 줍니다. 모든 적을 관통합니다.',
      aim(e){const r=used(e,2);if(r){const u=now()-r.t0;return u>.82&&u<1.24?3:u>.5?2:1}again(e,2,1.9);const q=reOpen(e,2);if(q)soon(1.6,()=>{if(reOpen(e,2)===q&&!e.down)cast(e,2)});return e.echo?2:0},
      go(e,o,x,y,f,p,t){if(!t){fx.push({k:'draw',e,d:1.6,t0:now()});return}for(const s of fx)if(s.k==='draw'&&s.e===e)s.d=.01;const sure=t===3;shoot(e,f,{k:'beam',vx:f*(sure?1700:1350),r:sure?30:18,own:o,n:[0,50,75,135][t]*p,pierce:1,life:.9,big:1,on:d=>{if(sure&&'by'in d)stun(d,.6)}});fx.push({k:'pierce',x,y,f,d:sure?.6:.4,t0:now()});if(sure){pop(x,y-176,'완벽한 조준!','#ffd569',1);ring(x,y-38,130,'#ffd569',.4,9);fx.push({k:'nova2',x:x+f*30,y:y-38,r:120,c:'#ffd569',d:.4,t0:now()});shakeAt(x,.35,400)}}},
    {n:'이어진 덫',cd:6,an:.4,d:'덫을 셋까지 설치하고, 덩굴이 덫끼리 이어집니다. 하나가 밟히면 모두 함께 폭발해 62의 피해를 주고 2초 속박합니다. 덫과 덫 사이의 적도 30의 피해를 받고 속박됩니다.',
      go(e,o,x,y,f,p){const own=()=>fields.filter(q=>q.form==='trap'&&q.e===e&&q.till>now());const L=own();if(L.length>2)L[0].till=0;const Y=floorAt(x,y);
        zone({form:'trap',evo:1,e,x,y:Y,from:y,till:now()+20,every:.1,tick:now()+.3,run(q){if(!alive().some(z=>!MOBS[z.k].still&&Math.abs(z.x-x)<36+z.w*.6&&Math.abs(z.y-Y)<90))return;const A=own().sort((a,b)=>a.x-b.x),hit=new Set();
          for(const t of A){t.till=0;ring(t.x,t.y-20,140,'#b9f29a',.45,8);fx.push({k:'thorns',x:t.x,y:t.y,r:120,d:.8,t0:now()});if(o)for(const z of foes())if(!hit.has(z.d)&&Math.hypot(z.x-t.x,z.y-z.h/2-t.y+30)<130+z.w){hit.add(z.d);wound(z,62*p,e,1,0,t.x)}for(const z of foeNear(t.x,t.y-30,130))bindMob(z,2)}
          for(let i=1;i<A.length;i++){const a=A[i-1],b=A[i],w=b.x-a.x,flat=Math.abs(b.y-a.y)<60;if(w<=60&&flat)continue;if(flat)fx.push({k:'thorns',x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:w/2,d:.8,t0:now()});else fx.push({k:'vine',e:{x:a.x,y:a.y},z:{x:b.x,y:b.y},d:.6,t0:now()});
            for(const z of alive())if(z.x>a.x-20&&z.x<b.x+20&&!hit.has(z)&&!(z.root>now()+1.5)&&(k=>{const Y=lerp(a.y,b.y,k);return flat?atFloor(z,lerp(a.x,b.x,k),Y,190):z.y>Y-120&&z.y-z.h<Y+12})(clamp((z.x-a.x)/(w||1),0,1))){hit.add(z);hitOne(o,e,z,30*p,q.x);bindMob(z,1.2)}}}})}},
    {n:'모두의 사냥감',cd:9,an:.5,d:'가장 튼튼한 적에게 42의 피해를 주고 7초 동안 표시합니다. 모두가 그 적에게 주는 피해가 25% 증가하고, 끝날 때 그동안 깎인 체력의 15%만큼 더 피해를 줍니다. 쓰러지면 옆으로 옮겨 갑니다.',
      aim:e=>FORMS.hunter[1][1].aim(e),
      go(e,o,x,y,f,p,id){FORMS.hunter[1][1].go(e,o,x,y,f,p,id);const q=alive().find(q=>q.id===id);if(!q)return;const till=now()+7*Math.min(1.6,p);
        zone({form:'hunt',e,q,x:q.x,y:q.y,hp:mobHp(q),sum:0,last:mobHp(q),till:till+.3,every:.1,run(z){const h=mobHp(z.q);z.sum+=Math.max(0,z.last-h);z.last=h;if(z.q.dead){const n=liveIn(z.x,z.y,520).sort((a,b)=>mobHp(b)-mobHp(a))[0];if(!n){z.till=0;return}fx.push({k:'bolt',x:z.x,y:z.y-40,X:n.x,Y:n.y-n.h/2,d:.3,t0:now()});z.q=n;z.last=mobHp(n);n.prey=till;mark(n,'사냥감','#ffd569',0)}z.x=z.q.x;z.y=z.q.y;
          if(now()>till&&!z.done){z.done=1;z.till=0;const n=Math.min(300*p,z.sum*.15);fx.push({k:'nova2',x:z.x,y:z.y-z.q.h/2,r:110+n*.3,c:'#ffd569',d:.6,t0:now()});ring(z.x,z.y-z.q.h/2,140,'#ffd569',.5,9);shakeAt(z.x,.2);if(o&&n>1)harm(z.q,n,'#ffd569')}}});fx.push({k:'hunted',q:fields.at(-1),x:q.x,y:q.y,d:8.4,t0:now()})}}],
  4:[
    {n:'따라오는 별비',an:.8,d:'별비가 4초 동안 내가 바라보는 곳을 따라 쏟아집니다. 스물두 발이 17씩 피해를 주고, 마지막에 큰 별이 떨어져 주변에 110의 피해를 줍니다. 움직이며 겨누세요.',
      go(e,o,x,y,f){const at=()=>clamp(e.x+e.f*270,60,W-60);zone({form:'rain',e,x:at(),y:0,till:now()+4.7,every:.001,run(q){q.x+=(at()-q.x)*Math.min(1,flow(q)*3.2);q.y=ground(q.x)}});const z=fields.at(-1);
        for(let i=0;i<22;i++)after(e,.35+i*.17,()=>{const X=z.x+((i*7)%16-7.5)*15;shots.push({k:'star',x:X-90,y:ground(clamp(X,0,W))-620,vx:128,vy:900,g:0,r:16,life:1.4,f:1,e,own:o,n:17,seen:new Set(),big:1})});
        after(e,4.1,()=>{const X=z.x;fx.push({k:'bigstar',x:X,d:.6,t0:now()});soon(.55,()=>{const G0=ground(X);ring(X,G0-20,230,'#ffe2a0',.6,12);fx.push({k:'nova2',x:X,y:G0-40,r:210,c:'#ffce62',d:.7,t0:now()},{k:'crack',x:X,y:G0,r:180,d:.8,t0:now()});shakeAt(X,.55);ultHit(o,e,X,G0-40,175,110)})})}},
    {n:'별을 꿰는 화살',an:.9,d:'화면 끝까지 관통하는 큰 화살을 세 번 쏴 70씩 피해를 줍니다. 내 앞에 선 아군 한 명마다 20%씩 강해집니다. 아군 뒤에 서서 쏘세요.',
      go(e,o,x,y,f){for(let i=0;i<3;i++)after(e,.5+i*.38,()=>{const F=e.f,L=fighters().filter(a=>a!==e&&!a.down&&(a.x-e.x)*F>0&&Math.abs(a.x-e.x)<900);shoot(e,F,{k:'beam',vx:F*1900,r:44,own:o,n:0,pierce:1,life:1,big:1,glow:2,seen:new Set(),mv(s){if(o)for(const q of foes())if(!s.hit?.has(q.d)&&Math.abs(q.x-s.x)<q.w+50&&s.y>q.y-q.h-50&&s.y<q.y+50){(s.hit??=new Set()).add(q.d);wound(q,70*(1+.2*L.length),e,1,1,e.x)}s.seen={has:()=>true,add(){}}}});
          fx.push({k:'pierce',x:e.x,y:e.y,f:F,d:.7,t0:now(),big:1});for(const a of L)ring(a.x,a.y-36,70,'#ffe2a0',.4,6);if(e===me)quake=Math.max(quake,.3)})}}]},

  shade:{1:[
    {n:'틈을 베는 걸음',link:'aChain',cd:4,an:.26,d:'돌진하며 26의 피해를 줍니다. 공격을 준비하는 적을 베고 지나가면 피해가 3배가 되고, 바로 다시 쓸 수 있습니다. 붉은 예고를 보고 뛰어드세요.',
      go(e,o,x,y,f,p){const W0=new Set(alive().filter(readying));fx.push({k:'trail',e,x,y,X:x,d:.42,t0:now()});if(o){e.f=f;e.dash=.21;e.inv=now()+.34}
        after(e,.21,()=>{const a=Math.min(x,e.x)-24,b=Math.max(x,e.x)+34;let hit=0;for(const q of foes())if(q.x+q.w>a&&q.x-q.w<b&&q.y>e.y-120&&q.y-q.h<e.y+12){const s=W0.has(q.d);if(s){hit++;fx.push({k:'cut',x:q.x,y:q.y-q.h*.5,a:f>0?.3:2.8,d:.35,t0:now()},{k:'crescent',x:q.x,y:q.y-q.h*.5,r:90,d:.45,t0:now()})}if(o)wound(q,(s?78:26)*p,e,1,0,x)}
          if(hit&&o){e.cd[1]=Math.min(e.cd[1],now()+.35);pop(e.x,e.y-176,'빈틈!','#ffd569',1);if(e===me)chime(5,.7)}})}},
    {n:'세 번 걷기',cd:6,an:.26,d:'1.5초 안에 다시 눌러 세 번까지 연속으로 돌진합니다. 한 번에 22의 피해를 줍니다. 세 번 모두 적을 베면 달빛이 교차하며 주변에 60의 피해를 더 줍니다.',
      aim(e){const r=used(e,1),n=r?r.n:0;if(!n)e.cuts=0;if(n<2)again(e,1,1.5,n+1);return n},
      go(e,o,x,y,f,p,t){fx.push({k:'trail',e,x,y,X:x,d:.42,t0:now()},{k:'gust',x,y:y-36,f:-f,d:.3,t0:now(),c:'#d0acff'});if(!o)return;e.f=f;e.dash=.21;e.inv=now()+.32;after(e,.21,()=>{if(swing(e,22*p,40,Math.abs(e.x-x)+24,1))e.cuts=(e.cuts||0)+1;if(t===2&&e.cuts>2)tellEvo(e,'cross')})}},
    {n:'뒤바뀌는 그림자',cd:6,an:.3,d:'적의 등 뒤로 순간 이동해 46의 피해를 주고, 있던 자리에 그림자를 남깁니다. 2.6초 안에 다시 누르면 그림자와 자리를 바꾸고, 두 곳이 함께 폭발해 44의 피해를 줍니다.',
      aim(e){if(used(e,1))return -1;again(e,1,2.6,0,.35);return FORMS.shade[0][1].aim(e)||0},
      go(e,o,x,y,f,p,id){if(id!==-1){zone({form:'shade',e,x,y,f,till:now()+2.7,every:9,tick:now()});FORMS.shade[0][1].go(e,o,x,y,f,p,id);return}
        const z=fields.find(q=>q.form==='shade'&&q.e===e);if(!z)return;z.till=0;for(const X of[x,z.x]){const Y=X===x?y:z.y;fx.push({k:'smoke',x:X,y:Y,d:.6,t0:now()},{k:'crescent',x:X,y:Y-40,r:130,d:.5,t0:now()});ring(X,Y-36,150,'#d0acff',.45,8);strike(o,e,X,Y-36,145,44*p,1)}if(o){e.x=z.x;e.y=Math.min(z.y,ground(z.x));e.vx=e.vy=0;e.dash=0;e.g=false;e.on=null;e.inv=now()+.5;me.acted=1}}}],
  2:[
    {n:'차오르는 달무리',link:'aMoon',root:1,cd:7.2,an:.6,d:'회전하며 11씩 다섯 번 벱니다. 적이 맞는 동안에는 멈추지 않고 열 번까지 돌고, 끝까지 돌면 달이 차오르며 주변에 36의 피해를 줍니다. 적을 놓치지 마세요.',
      go(e,o,x,y,f,p,t,l){const r=114+35*l,spin=i=>after(e,i?.1:.06,()=>{fx.push({k:'spin',e,a:i*1.3,d:.26,t0:now()});if(i>3)fx.push({k:'crescent',x:e.x,y:e.y-36,r:r+i*4,d:.3,t0:now(),faint:1});const any=foes().some(q=>q.x+q.w>e.x-r&&q.x-q.w<e.x+r&&q.y>e.y-110&&q.y-q.h<e.y+12);if(o)swing(e,11*(1+.35*l),r,r);if(i<4||any&&i<9)spin(i+1);else if(any&&i===9){fx.push({k:'moon',x:e.x,y:e.y,d:.7,t0:now()});ring(e.x,e.y-36,r+60,'#fff2c4',.5,10);strike(o,e,e.x,e.y-36,r+40,36*(1+.35*l),1)}});spin(0)}},
    {n:'부르는 달',cd:8,an:.4,d:'던진 달이 4초 동안 그 자리에서 돌며 0.2초마다 7의 피해를 줍니다. 다시 누르면 달이 나에게 날아오며 지나는 적마다 44의 피해를 줍니다. 적을 사이에 두고 부르세요.',
      aim(e){if(used(e,2))return 1;again(e,2,3.9,0,.4);return 0},
      go(e,o,x,y,f,p,t){if(t===1){const q=fields.find(q=>q.form==='moon'&&q.e===e);if(q){q.back=1;q.till=now()+1.6;q.seen=new Set();ring(q.x,q.y,130,'#fff2c4',.4,8)}return}
        const X=clamp(x+f*230,70,W-70),Y=Math.min(y-46,ground(X)-46),k=Math.min(1.3,p);zone({form:'moon',evo:1,e,x:X,y:Y,X:x,till:now()+4,every:.001,run(q){const dt=flow(q);
          if(q.back){const dx=e.x-q.x,dy=e.y-40-q.y,D=Math.hypot(dx,dy)||1,v=Math.min(D,920*dt);q.x+=dx/D*v;q.y+=dy/D*v;q.X=q.x;if(o)for(const z of foes())if(!q.seen.has(z.d)&&Math.hypot(z.x-q.x,z.y-z.h/2-q.y)<78*k+z.w*.7){q.seen.add(z.d);wound(z,44*p,e,1,0,q.x)}if(D<34){q.till=0;fx.push({k:'crescent',x:e.x,y:e.y-40,r:110,d:.4,t0:now()});ring(e.x,e.y-36,110,'#d0acff',.4,7)}return}
          if(beat(q,'cutT',.2))strike(o,e,q.x,q.y,96*k,7*p)}})}},
    {n:'모두의 그림자',cd:9,an:.3,d:'나와 주변 아군이 모두 2.6초 동안 은신합니다. 은신 중 처음 적중한 공격의 피해는 나는 4배, 아군은 2.2배가 됩니다. 다 함께 가장 강한 스킬로 기습하세요.',
      go(e,o,x,y,f,p){for(const a of fighters())if(!a.down&&Math.hypot(a.x-x,a.y-y)<250){fx.push({k:'smoke',x:a.x,y:a.y,d:.9,t0:now()});burst(a.x,a.y-34,'#d0acff',10);for(const q of alive())if(q.taunt?.[0]===a.u)q.taunt=null}ring(x,y-36,250,'#8a6ae0',.6,8);near(x,y,250,a=>{a.hide=now()+2.6;a.hideN=a===e?3+p:2.2;if(a!==e)pop(a.x,a.y-158,'은신','#d0acff')})}}],
  4:[
    {n:'그믐달 춤',an:1.5,d:'달 속으로 사라져 주변 적을 여덟 번, 17씩 베고 마지막 일격을 날립니다. 마지막은 50, 체력 35% 아래인 적에게는 160의 피해를 줍니다. 처치한 적마다 게이지가 15 찹니다(최대 45).',
      go(e,o,x,y){fx.push({k:'moon',x,y,d:1.7,t0:now()});if(o)e.inv=now()+1.65;const L=()=>foes().filter(q=>Math.abs(q.x-x)<430);for(let i=0;i<8;i++)after(e,.18+i*.13,()=>{const A=L();for(const q of A){fx.push({k:'cut',x:q.x,y:q.y-q.h*.5,a:i*2.3+.4,d:.3,t0:now()});if(o)wound(q,17,e,i%2,1);else q.d.hit=now()}if(!A.length)fx.push({k:'cut',x:x+Math.cos(i*2.4)*110,y:y-50+Math.sin(i*2.4)*40,a:i*2.3,d:.3,t0:now()})});
        after(e,1.45,()=>{fx.push({k:'crescent',x,y:y-70,r:430,d:.6,t0:now(),dark:1});shakeAt(x,.4);for(const q of L()){const weak='by'in q.d&&q.d!==G&&mobHp(q.d)<q.d.max*.35;fx.push({k:'cut',x:q.x,y:q.y-q.h*.5,a:-.6,d:.45,t0:now()});if(!o)continue;wound(q,weak?160:50,e,1,1);if(weak&&'by'in q.d&&mobHp(q.d)<=0)e.reap=Math.min(45,(e.reap||0)+15)}if(o&&e.reap){e.ult=Math.min(100,(e.ult||0)+e.reap);pop(e.x,e.y-176,`게이지 +${e.reap}`,'#ffd569',1);e.reap=0}})}},
    {n:'세 그림자의 춤',an:1.3,d:'보름달 춤 뒤에 그림자 둘이 9초 동안 내 양옆에 섭니다. 내가 벨 때마다 그림자도 함께 베어 9씩 피해를 줍니다. 적 무리 한가운데로 들어가세요.',
      go(e,o,x,y){ULTS.shade(e,o,x,y);e.trio=now()+10.4;fx.push({k:'smoke',x,y,d:1,t0:now()})}}]},

  herb:{1:[
    {n:'만개하는 꽃밭',link:'bBloom',root:1,cd:8,an:.5,d:'5초 동안 꽃밭을 만들어 위의 아군이 1초마다 10씩 회복합니다. 아군이 셋 이상(두 명이 플레이하면 둘) 모이면 활짝 피어, 회복이 두 배가 되고 공격력이 30% 증가합니다.',
      go(e,o,x,y,f,p,t,l){y=floorAt(x,y);DO.herb[1](e,o,x,y,f,l);zone({form:'full',x,y,till:fields.at(-1).till,every:.5,run(q){const n=fighters().filter(a=>!a.down&&Math.abs(a.x-x)<140&&Math.abs(a.y-y)<95).length,was=q.on;q.on=n>=Math.min(3,Math.max(2,fighters().length));if(!q.on)return;if(!was){ring(x,y-20,190,'#e4d6ff',.6,10);fx.push({k:'flower',x,y:y-86,r:125,d:.9,t0:now()})}for(const a of mineL())if(!a.down&&Math.abs(a.x-x)<140&&Math.abs(a.y-y)<95){heal(a,5,1);a.cheer=Math.max(a.cheer||0,now()+.9)}}})}},
    {n:'옮겨 피는 꽃',cd:11,an:.5,d:'꽃잎이 6초 동안 나를 따라다니며 주변을 1초마다 8씩 회복시킵니다. 스친 아군에게도 꽃이 피어, 5초 동안 1초마다 8씩 회복하고 18의 보호막을 얻습니다. 모두를 스쳐 가세요.',
      go(e,o,x,y,f,p){FORMS.herb[0][0].go(e,o,x,y,f,p);const got=new Set([e]);zone({form:'spread',e,x,y,till:now()+6,every:.08,run(q){if(e.down){q.till=0;return}q.x=e.x;for(const a of fighters())if(!a.down&&!got.has(a)&&Math.hypot(a.x-e.x,a.y-e.y)<92){got.add(a);zone({form:'petals',e:a,x:a.x,y:a.y,till:now()+5,every:9,tick:now()});fx.push({k:'vine',e,z:a,d:.6,t0:now()});if(mineIs(a)){a.bloom=Math.max(a.bloom||0,now()+5);shieldUp(a,18*p,5);pop(a.x,a.y-158,'꽃이 옮겨 피었습니다','#d9c2ff')}if(Math.abs(me.x-a.x)<700)chime(got.size,.5)}}})}},
    {n:'번지는 꽃망울',cd:9,an:.5,d:'꽃봉오리가 1.4초 뒤 폭발해 아군을 34 회복시키고 적에게 40의 피해를 줍니다. 맞은 적 둘에게 꽃망울이 옮겨 붙어, 두 번 더 번지며 20의 피해와 12의 회복을 줍니다. 적이 모인 곳에 심으세요.',
      go(e,o,x,y,f,p){FORMS.herb[0][1].go(e,o,x,y,f,p);y=floorAt(x,y);const been=new Set(),next=(X,Y,r,deep)=>{for(const q of liveIn(X,Y,r).filter(q=>!been.has(q)).sort((a,b)=>Math.abs(a.x-X)-Math.abs(b.x-X)).slice(0,2)){been.add(q);zone({form:'sprout',q,x:q.x,y:q.y,till:now()+.8,every:.03,run(z){z.x=q.x;z.y=q.y}});soon(.78,()=>{const A=q.x,B=q.y-q.h/2;ring(A,B,140,'#9fe8ff',.4,7);fx.push({k:'flower',x:A,y:B,r:115,d:.6,t0:now()});near(A,q.y,170,a=>heal(a,12*p));strike(o,e,A,B,130,20*p,1);if(deep<2)next(A,B,190,deep+1)})}};soon(1.42,()=>next(x,y-30,215,1))}}],
  2:[
    {n:'되살리는 새순',link:'bCare',root:1,cd:4.8,an:.5,d:'가장 다친 아군을 40 회복시킵니다. 체력이 30% 아래였으면 80을 회복하고 잠시 무적이 됩니다. 쓰러진 아군이 가까이 있으면 바로 부활시키며, 그때는 쿨타임이 16초가 됩니다.',
      aim(e){const L=fighters().filter(q=>Math.hypot(q.x-e.x,q.y-e.y)<480),d=L.find(q=>q.down);if(d){e.cd[2]=now()+16;return d.u}return L.filter(q=>!q.down).sort((a,b)=>a.hp/maxHp(a)-b.hp/maxHp(b))[0]?.u||e.u},
      go(e,o,x,y,f,p,t,l,u){const z=fighters().find(q=>q.u===u)||e;fx.push({k:'vine',e,z,d:.6,t0:now()},{k:'care',e:z,d:1.1,wait:.15,t0:now()});after(e,.18,()=>{for(const q of mineL())if(q.u===u){const low=q.down||q.hp<maxHp(q)*.3;if(q.down){q.down=0;q.hp=maxHp(q)*.35;q.inv=now()+1.6;fx.push({k:'grow',e:q,d:1.3,t0:now(),c:'#b9f29a'});if(q===me){me.acted=1;toast(`${e===me?'나':e.name}의 새순으로 부활!`)}}else{heal(q,low?80:40);if(low){q.inv=Math.max(q.inv||0,now()+1);pop(q.x,q.y-176,'아슬아슬!','#b9f29a',1)}}if(low)ring(q.x,q.y-36,120,'#b9f29a',.5,9);if(l)shieldUp(q,25*l)}})}},
    {n:'얽힌 새순',cd:8,an:.5,d:'주변 아군을 모두 25 회복시키고 6초 동안 덩굴로 잇습니다. 나와 가까이 있는 동안 이어진 아군은 받는 피해가 25% 감소하고 1초마다 4씩 회복합니다. 멀어지면 끊어집니다.',
      go(e,o,x,y,f,p){FORMS.herb[1][0].go(e,o,x,y,f,p);zone({form:'bond',e,x,y,r:310,till:now()+6,every:.2,run(q){if(e.down){q.till=0;return}q.x=e.x;q.y=e.y;near(e.x,e.y,q.r,a=>{a.bond=now()+.35;heal(a,.8*p,1)})}})}},
    {n:'함께 마시는 덩굴',cd:6,an:.5,d:'가까운 적을 셋까지 휘감아 28씩 피해를 주고 1.2초 속박합니다. 휘감은 적 하나마다 주변 아군이 6씩 회복합니다. 4초 동안 휘감긴 적을 공격하는 아군은 공격할 때마다 2씩 회복합니다.',
      aim:e=>FORMS.herb[1][1].aim(e),
      go(e,o,x,y,f,p,id){const q=alive().find(q=>q.id===id);if(!q)return;const L=[q,...alive().filter(z=>z!==q&&Math.hypot(z.x-q.x,z.y-q.y)<270).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x)).slice(0,2)];for(const z of L)fx.push({k:'vine',e,z,d:.6,t0:now()});after(e,.16,()=>{for(const z of L){if(z.dead)continue;z.leech=now()+4;bindMob(z,1.2);hitOne(o,e,z,28*p,x);fx.push({k:'thorns',x:z.x,y:z.y,r:46,d:.7,t0:now()})}near(x,y,460,a=>heal(a,6*L.length*p))})}}],
  4:[
    {n:'열매 맺는 세계수',an:1,d:'쓰러진 아군을 모두 부활시키고 60 회복시킵니다. 이후 10초 동안 열매 넷이 열립니다. 열매마다 한 사람에 한 번씩, 체력 35와 궁극기 게이지 7을 얻습니다. 달려가서 주우세요.',
      go(e,o,x,y){y=floorAt(x,y);ULTS.herb(e,o,x,y);soon(1,()=>{for(const s of[-300,-150,150,300]){const X=clamp(x+s,80,W-80);zone({form:'fruit',x:X,y:floorAt(X,y),till:now()+10,every:.05,got:new Set(),run(q){for(const a of mineL())if(!a.down&&!q.got.has(a)&&Math.abs(a.x-X)<44&&a.y>q.y-110&&a.y<q.y+40){q.got.add(a);heal(a,35);charge(a,7);burst(X,q.y-40,'#ffd569',12);if(a===me){q.mine=1;sfx('dew')}}}})}})}},
    {n:'가시 세계수',an:1,d:'쓰러진 아군을 모두 부활시키고 60 회복시킵니다. 뿌리가 주변 적을 2.5초 속박하고 다섯 번 솟아올라 28씩 피해를 줍니다. 위험할 때도, 몰아칠 때도 유용합니다.',
      go(e,o,x,y){y=floorAt(x,y);ULTS.herb(e,o,x,y);for(let i=0;i<5;i++)soon(.45+i*.42,()=>{const L=alive().filter(q=>Math.hypot(q.x-x,q.y-y)<480+q.w);fx.push({k:'thorns',x,y,r:460,d:.7,t0:now(),seed:i});for(const q of L){if(!i)bindMob(q,2.5);fx.push({k:'thorns',x:q.x,y:q.y,r:54,d:.6,t0:now()});hitOne(o,e,q,28,x,1)}shakeAt(x,.2)})}}]},

  bard:{1:[
    {n:'화답하는 노래',link:'cRing',root:1,cd:6.4,an:.8,d:'나와 주변 아군을 28 회복시킵니다. 이후 3초 안에 스킬을 쓴 아군은 노래로 화답해, 그 주변의 아군이 10 회복하고 적이 22의 피해를 받습니다. 다 함께 화답해 주세요.',
      go(e,o,x,y){DO.bard[1](e,o,x,y);for(const a of fighters())if(a!==e&&!a.down&&Math.hypot(a.x-x,a.y-y)<330)a.reply=now()+3}},
    {n:'깊은 자장가',cd:11,an:.8,d:'주변 적을 4.5초 재우고 아군을 16 회복시킵니다. 잠든 적은 맞으면 깨지만, 깨우는 첫 공격의 피해는 2.5배입니다. 가장 강한 스킬로 깨우세요. 보스는 무력화 게이지가 크게 쌓입니다.',
      go(e,o,x,y,f,p){for(let i=0;i<4;i++)soon(i*.13,()=>ring(x,y-36,350,'#d0acff',.8,4));fx.push({k:'notes',x,y,c:'#d0acff',d:1.1,t0:now()});soon(.2,()=>{for(const q of alive())if(Math.hypot(q.x-x,q.y-y)<360+q.w){if(MOBS[q.k].boss){stun(q,2.3);continue}stun(q,4.5);q.dream=now()+4.5;q.dreamHp=mobHp(q)}near(x,y,350,a=>heal(a,16*p))})}},
    {n:'커지는 돌림노래',cd:9,an:.8,d:'노래가 여섯 번 반복되며 점점 커집니다. 그때마다 아군은 6에서 12 회복하고 적은 7에서 13의 피해를 받습니다. 내가 한 번도 맞지 않으면 끝날 때 큰 화음이 22의 회복과 36의 피해를 줍니다.',
      go(e,o,x,y,f,p){const t0=now();fx.push({k:'choirup',e,d:4,t0});for(let i=0;i<6;i++)after(e,.1+i*.65,()=>{ring(e.x,e.y-36,240+i*26,['#b9f29a','#ffe2a0','#9fe8ff','#d0acff'][i%4],.6,5+i);fx.push({k:'notes',x:e.x,y:e.y,c:'#b9f29a',d:.7,t0:now(),few:1});near(e.x,e.y,240+i*26,a=>heal(a,(6+1.2*i)*p));strike(o,e,e.x,e.y-36,225+i*26,(7+1.2*i)*p);if(i===5&&o&&e.hurtT<t0)soon(.3,()=>tellEvo(e,'chord'))})}}],
  2:[
    {n:'박자 맞추는 응원가',link:'cBeat',root:1,cd:11.2,an:.8,d:'6초 동안 나와 주변 아군의 공격력이 30% 증가합니다. 1초마다 고리가 몸에 닿을 때 누르면 아군이 8 회복하고 적이 10의 피해를 받으며 1.5초 연장됩니다(최대 네 번).',
      aim(e){const r=used(e,2);if(!r){e.beat0=now();again(e,2,1.24,1,.3);return 0}const ok=Math.abs(now()-e.beat0-r.n)<.24;if(ok&&r.n<4)again(e,2,e.beat0+r.n+1.24-now(),r.n+1,.3);return ok?r.n:-1},
      go(e,o,x,y,f,p,t,l){if(!t){DO.bard[2](e,o,x,y,f,l);for(const q of fields)if(q.form==='tempo'&&q.e===e)q.till=0;zone({form:'tempo',e,x,y,n:0,till:now()+4.3,every:.05,run(q){q.x=e.x;q.y=e.y;if(e.down||now()-q.t0>q.n+1.3)q.till=0}});return}
        const q=fields.find(q=>q.form==='tempo'&&q.e===e);if(t<0){if(q)q.till=0;pop(e.x,e.y-170,'엇박','#c3dcd6');return}if(q)q.n=t;ring(x,y-36,280+t*20,'#ffd569',.5,8+t);fx.push({k:'beat',x,y,c:'#ffd569',d:.7,t0:now(),few:1});if(Math.abs(me.x-x)<900)chime(t+1,.7);
        near(x,y,330,a=>{heal(a,t>3?16:8);a.cheer=Math.max(a.cheer||0,now())+1.5;charge(a,2)});strike(o,e,x,y-36,300,t>3?32:10,t>3)}},
    {n:'주고받는 장단',cd:15,an:.8,d:'5초 동안 나와 주변 아군의 쿨타임이 2배 빨리 줄고 1초마다 5씩 회복합니다. 그동안 한 명이 스킬을 쓸 때마다 다른 아군의 쿨타임이 0.6초씩 더 감소합니다. 번갈아 쏟아부으세요.',
      go(e,o,x,y,f,p){FORMS.bard[1][0].go(e,o,x,y,f,p);for(const a of fighters())if(!a.down&&Math.hypot(a.x-x,a.y-y)<330){a.trade=now()+5*p;fx.push({k:'choirup',e:a,d:5*p,t0:now(),c:'#7fdcff'})}}},
    {n:'막이 오르는 무대',cd:13,an:.8,d:'8초 동안 무대를 펼칩니다. 위의 아군은 공격력이 30% 증가하고 1초마다 5씩 회복합니다. 무대 위에서 궁극기를 쓰면 게이지 30을 돌려받고 모두 20 회복합니다. 궁극기에 맞춰 펼치세요.',
      go(e,o,x,y,f,p){FORMS.bard[1][1].go(e,o,x,y,f,p);const q=fields.at(-1);q.till=now()+8*Math.min(1.6,p);q.evo=1;q.took=new Set()}}],
  4:[
    {n:'모두의 합창',an:1.2,d:'10초 동안 모두의 쿨타임이 2배 빨리 줄고 1초마다 5씩 회복합니다. 그동안 아군이 쓴 스킬마다 목소리가 쌓이고(최대 15번), 끝날 때 40에 목소리마다 14씩 더한 큰 화음이 울립니다.',
      go(e,o,x,y){ULTS.bard(e,o,x,y);zone({form:'voices',e,x,y,n:0,till:now()+10.2,every:.05,run(q){q.x=e.x;q.y=e.y;if(now()-q.t0<10||q.done)return;q.done=1;const n=q.n,X=e.x,Y=e.y;for(let i=0;i<5;i++)soon(i*.08,()=>ring(X,Y-40,260+i*110,['#9fe8ff','#ffe2a0','#b9f29a','#7fdcff','#d0acff'][i],.9,11));fx.push({k:'nova2',x:X,y:Y-50,r:300+n*20,c:'#ffe2a0',d:1,t0:now()});shakeAt(X,.2+n*.02);if(Math.abs(me.x-X)<1000)[0,2,4,5].forEach(i=>chime(i,.8));near(X,Y,700,a=>heal(a,15+2*n));ultHit(o,e,X,Y-40,640,40+14*n)}})}},
    {n:'주인공의 노래',an:1.2,d:'가장 가까운 딜러(없으면 다른 아군)가 10초 동안 주인공이 됩니다. 주는 피해가 60% 증가하고 받는 피해가 30% 감소합니다. 모두의 쿨타임도 2배 빨리 줄어듭니다. 원하는 친구 옆에서 부르세요.',
      aim:e=>{const L=fighters().filter(a=>a!==e&&!a.down).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y));return(L.find(a=>JOBS[a.r].t==='dealer'&&Math.hypot(a.x-e.x,a.y-e.y)<900)||L[0]||e).u},
      go(e,o,x,y,f,p,t,l,u){ULTS.bard(e,o,x,y);const z=fighters().find(a=>a.u===u)||e;z.star=now()+10;fx.push({k:'grow',e:z,d:1.6,t0:now(),c:'#ffd569'});ring(z.x,z.y-36,200,'#ffd569',.8,11);pop(z.x,z.y-190,'오늘의 주인공','#ffd569',1)}}]}};
/* 버튼 이름과 그림은 자라난 기술에서 이어받아요. 모서리의 별이 진화한 표시예요 */
const evoDress=r=>{for(const id of[1,2,4])EVO[r][id].forEach((q,i)=>{const b=id===4?JOBS[r].u:i?FORMS[r][id-1][i-1]:JOBS[r].s[id-1];q.k??=b.k;q.i=b.i+STARMARK;q.link??=b.link;q.from=b.n;q.evo=1})};for(const r in EVO)evoDress(r);
const evoOf=(r,id,v)=>EVO[r]?.[id]?.[v-3]||null;

/* ----- 고르기 ----- */
const grown=()=>Object.values(me.vr).filter(v=>v>2).length;
/* 지금 키울 차례면 11이나 12. 깬 방 수로 셈하니 늦게 온 사람도 빠지지 않아요 */
function evoDue(n){const k=grown()+1;return k<3&&n>=EVO_AT()[k]&&me.vr[1]!==undefined&&me.vr[2]!==undefined?10+k:0}
const evoPicks=()=>{const L=[1,2].filter(id=>!(me.vr[id]>2)).map(id=>[id,3+(me.vr[id]|0)]);return grown()?[...L,[4,3],[4,4]].slice(0,3):L};
function showEvos(k){const L=evoPicks();$('blessN').textContent=k===11?'진화할 스킬을 선택하세요':'한 번 더 진화할 스킬을 선택하세요';$('blessL').textContent=k===11?'앞에서 고른 스킬이 진화합니다. 여섯 번째 큰 등불을 되찾으면 한 번 더 진화합니다':'이번 모험의 마지막 진화입니다';
  $('cards').replaceChildren(...L.map(([id,v],i)=>{const q=evoOf(me.r,id,v),b=document.createElement('button');b.type='button';b.className='evo';b.style.setProperty('--h',id===4?'#ffd569':'#d9c2ff');b.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>${id===4?'궁극기':`스킬 ${id} · 쿨타임 ${q.cd}초`} · ${q.from}에서</i><span>${q.d}</span>${touch?'':`<kbd>${i+1}</kbd>`}`;b.onclick=()=>takeForm(i);return b}));$('bless').hidden=false}
function takeEvo(i){const z=evoPicks()[i];if(!z)return;const[id,v]=z;me.vr[id]=v;if(me.re)me.re[id]=null;if(id<4)me.cd[id]=0;const q=evoOf(me.r,id,v);skillButtons();tellEvo(me,'grow',id+v*10);title(q.n,`${q.from}에서 진화`,2600);[0,2,4,5].forEach((n,i)=>soon(i*.1,()=>chime(n,.9)));sfx('relit',.7);askBless()}
/* 진화가 한 번 지날 때마다 보스와 우두머리의 체력이 7%씩 늘어요. 그래도 진화하면 보스전은 짧아져요 */
{const h=relicHeft;relicHeft=q=>h(q)*(MOBS[q.k].boss||q.chief?1+.07*EVO_AT().filter(d=>d&&R.d>d).length:1)}
/* 연습 친구도 내가 키운 수만큼 함께 자라요 */
const botV=id=>!camp()&&id<3&&grown()>=id?3:0;

/* ----- 싸움에 끼어드는 곳 ----- */
/* 맞기 전에. 돌려주는 값이 0보다 작으면 없던 일이 돼요 */
function evoTake(e,n,q,drip){e.evoK=1;if(e.down)return n;const t=now(),safe=(e.inv||0)>t;
  if((e.slip||0)>t&&!drip&&n>=ROLL.least){e.slip=0;e.windT=t+3;e.cd[1]=t+.12;pop(e.x,e.y-176,'바람을 탔다!','#a3edff',1);if(e===me)chime(4,.8)}
  if(safe)return n;
  if(inDome(e)){const z=fields.find(q=>q.store&&t<q.till&&Math.hypot(e.x-q.x,e.y-q.y)<q.dome);if(z&&!(t-(e.domeT||0)<.3)){e.domeT=t;tellEvo(e,'dome')}return n}
  if((e.mir||0)>t&&!drip&&n>=ROLL.least){e.mir=0;shieldUp(e,e.mirN);e.inv=t+.35;pop(e.x,e.y-176,'반사!','#c9f4ff',1);if(e===me)chime(5,.8);tellEvo(e,'mirror');return -1}
  if(e.r==='sword'&&swordTake(e,n,drip,t))return -1;
  if((e.ripo||0)>t&&!drip){e.ripoC=(e.ripoC||0)+1;e.ripoAt=t}
  const k=((e.giant||0)>t?.6:1)*((e.star||0)>t?.7:1)*((e.bond||0)>t?.75:1);e.evoK=k;return n*k}
/* 때리기 전에: 피해에 곱하는 수 */
function evoHit(e,m,ult){let k=1;const t=now();
  if((m.dream||0)>t){m.dream=0;m.stun=Math.min(m.stun,t+.4);k*=2.5;pop(m.x,m.y-m.h-60,'기습!','#d0acff',1);fx.push({k:'shards',x:m.x,y:m.y-m.h/2,c:'#d0acff',d:.5,t0:t})}
  if((m.leech||0)>t&&!(t-(e.sipT||0)<.25)){e.sipT=t;heal(e,2,1)}return k}
{const h=hurt,w=wound,p=perform,m=mobTick,d=drawForm,H=hero;
  hurt=(e,n,q,drip)=>{n=evoTake(e,n,q,drip);if(n>=0)h(e,n,q,drip)};
  wound=(q,n,e,big,ult,from)=>{if(!q.d.dead)n*=evoHit(e,q.d,ult);w(q,n,e,big,ult,from)};
  perform=(e,id,x,y,f,own,arg)=>{if(id%10===5){const[k,v]=String(arg).split('*');if(SAID_KEYS[+k])SAID[SAID_KEYS[+k]](e,own,x,y,f,num(+v,0,99));return}p(e,id,x,y,f,own,arg);evoUse(e,id%10,id/10|0,own,x,y)};
  mobTick=dt=>{m(dt);evoTick(now(),dt)};
  drawForm=(q,n,l)=>q.evo||EVOZONE[q.form]?drawEvo(q,n,l,d):d(q,n,l);
  hero=(g,e,t)=>{const s=evoSize(e);if(s===1)return H(g,e,t);g.save();g.scale(s,s);const r=H(g,e,t);g.restore();return{lx:r.lx*s,ly:r.ly*s}}}
/* 누가 무엇을 쓸 때마다, 모두의 화면에서 */
function evoUse(e,id,v,own,x,y){const t=now();if(v>2)fx.push({k:'mark3',e,x,y,c:MARK3[e.r],d:id===4?1.6:.75,big:id===4,few:!own&&fighters().length>3,t0:t});
  if(id===0){
    if(e.r==='stone'){const z=fields.find(q=>q.form==='quake'&&q.evo&&q.e===e&&t<q.till&&Math.abs(q.x-e.x)<230);if(z)after(e,.31,()=>{if(floorAt(e.x,e.y)-e.y>70||Math.abs(e.y-z.y)>110)return;ring(z.x,z.y-8,230,'#ffd569',.4,9);fx.push({k:'pillars',x:z.x,y:z.y,on:z.on,d:.5,t0:now(),wide:210});shakeAt(z.x,.18,500);slamHit(own,e,z.x,z.y,210,22*z.p,1)});
      if((e.giant||0)>t)after(e,.31,()=>{const X=e.x+e.f*95;bodyCrack(X,e.y,160);ring(X,e.y-20,160,'#e8a85a',.35,8);shakeAt(X,.22,500);strike(own,e,X,e.y-50,150,34,1)})}
    if(e.r==='shade'&&(e.trio||0)>t)after(e,.1,()=>{for(const k of[-1,1]){const X=e.x+k*104;fx.push({k:'slash',e:{x:X,y:e.y},f:k,c:'#8a6ae0',big:72,kind:0,d:.22,t0:now()});strike(own,e,X+k*20,e.y-38,74,9)}});
    return}
  if(id===3)return;
  if(id===4){const z=fields.find(q=>q.form==='stage'&&q.evo&&t<q.till&&Math.abs(q.x-e.x)<190&&!q.took.has(e.u));if(z){z.took.add(e.u);z.flare=t;ring(z.x,z.y-20,230,'#ffd569',.8,12);for(const s of[-140,0,140])fx.push({k:'shards',x:z.x+s,y:z.y-120,c:'#ffd569',d:.8,t0:t});near(z.x,z.y,200,a=>heal(a,20));if(mineIs(e)){e.ult=Math.min(100,(e.ult||0)+30);pop(e.x,e.y-190,'앙코르! 게이지 +30','#ffd569',1)}}return}
  if((e.reply||0)>t){e.reply=0;ring(e.x,e.y-36,240,'#b9f29a',.6,8);fx.push({k:'notes',x:e.x,y:e.y,c:'#ffe2a0',d:.9,t0:t,few:1});near(e.x,e.y,260,a=>heal(a,10));strike(own,e,e.x,e.y-36,240,22)}
  if((e.trade||0)>t&&!(t-(e.tradeT||0)<.4)){e.tradeT=t;let n=0;for(const a of fighters())if(a!==e&&(a.trade||0)>t){if(n++<3)fx.push({k:'relay',e,z:a,d:.45,t0:t});if(mineIs(a)){for(const i of[1,2]){a.cd[i]-=.6;if(a.re?.[i])a.re[i].back-=.6}}}}
  for(const q of fields)if(q.form==='voices'&&t<q.till&&q.n<15&&!(t-(e.voiceT||0)<.3)){q.n++;e.voiceT=t;fx.push({k:'relay',e,z:q.e,d:.6,t0:t,c:'#ffe2a0'})}}
/* 매 순간: 다시 누를 때가 지났는지, 잠에서 깼는지, 돔이 따라오는지 */
function evoTick(t,dt){
  for(const e of mineL())for(const i of[1,2]){const r=e.re?.[i];if(!r)continue;if((e.chorus||0)>t)r.back-=dt;if(t>r.till||r.ep!==R.ep||e.down){e.re[i]=null;if(r.ep===R.ep)e.cd[i]=Math.max(e.cd[i],r.back)}}
  for(const q of mobs)if(q.dream&&(t>q.dream||mobHp(q)<q.dreamHp-.5)){if(t<q.dream)q.stun=Math.min(q.stun,t+.4);q.dream=0}
  for(const q of fields)if(q.walk){const e=q.walk;if(e.down)q.till=Math.min(q.till,t);q.x+=(e.x-q.x)*Math.min(1,dt*14);q.y+=(e.y-q.y)*Math.min(1,dt*14);near(q.x,q.y,q.dome,a=>{a.cheer=Math.max(a.cheer||0,t+.4)})}}
const evoSize=e=>{const t=now();let s=1;if((e.giant||0)>t)s=1+.55*clamp(Math.min((e.giant-t)*3,(t-e.giant+9)*4),0,1);else if((e.star||0)>t)s=1.18;return s};

/* ----- 지금 누르면 좋은 스킬 번호. 연습 친구와 자동 플레이가 함께 써요. 0이면 없음 ----- */
const evoHold=(e,id)=>!!reOpen(e,id)||!!e.re?.[id]; // 다시 누를 때를 기다리는 중이면 아무 때나 누르지 않아요
function evoCue(e){const t=now(),v=i=>vr(e,i),L=alive(),near1=r=>L.filter(q=>Math.abs(q.x-e.x)<r+q.w&&Math.abs(q.y-e.y)<230),soonHit=r=>near1(r).some(q=>q.act&&t-q.act.t0>ACT[q.act.k].w-.32&&t-q.act.t0<ACT[q.act.k].w+.1),ok=i=>e.cd[i]<=t;
  if(e.r==='sword')return swordCue(e,near1,soonHit);
  const a=reOpen(e,1),b=reOpen(e,2);
  if(a&&ok(1)){if(e.r==='guard'&&v(1)===4)return 1;if(e.r==='guard'&&v(1)===5){const q=fields.find(q=>q.form==='wall'&&q.e===e);if(q&&(t-a.t0>3&&L.some(z=>(z.x-q.x)*e.f>0&&Math.abs(z.x-q.x)<420)||a.till-t<.3))return 1}
    if(e.r==='shade'&&v(1)===4&&near1(290).some(q=>(q.x-e.x)*e.f>0))return 1;if(e.r==='shade'&&v(1)===5&&(a.till-t<.9||soonHit(200)))return 1}
  if(b&&ok(2)){if(e.r==='guard'&&v(2)===5&&(e.ripoC>1&&t-e.ripoAt<.4||e.ripoC>0&&b.till-t<.3))return 2;if(e.r==='stone'&&v(2)===4&&((e.kept||0)>55||b.till-t<.3))return 2;if(e.r==='hunter'&&v(2)===3&&t-b.t0>.92)return 2;if(e.r==='shade'&&v(2)===4&&b.till-t<.8)return 2;if(e.r==='bard'&&v(2)===3&&Math.abs(t-e.beat0-b.n)<.12)return 2}
  if(!a&&ok(1)){if(e.r==='guard'&&v(1)===3&&soonHit(330))return 1;if(e.r==='shade'&&v(1)===3&&near1(230).some(q=>readying(q)&&(q.x-e.x)*e.f>0))return 1;if(e.r==='hunter'&&v(1)===4&&(soonHit(220)||(e.windT||0)>t))return 1;if(e.r==='stone'&&v(1)===3&&!e.g&&ground(e.x)-e.y>115&&near1(180).length)return 1}
  if(!b&&ok(2)){if(e.r==='guard'&&v(2)===3&&near1(280).some(readying))return 2;if(e.r==='herb'&&v(2)===3&&fighters().some(q=>Math.hypot(q.x-e.x,q.y-e.y)<470&&(q.down||q.hp<maxHp(q)*.3)))return 2}
  return 0}
