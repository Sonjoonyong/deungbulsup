/* ===== 기술 변형: 한 판에 두 번, 액티브의 쓰임새를 바꿔요 =====
   첫 우두머리를 이기면 액티브 1, 두 번째 지역의 보스를 이기면 액티브 2를 골라요. me.vr[번호] = 0 그대로, 1·2 변형, 3부터는 진화(evolve.js).
   n=이름, k=버튼 이름, cd·an=쿨타임과 동작 시간, d=설명, i=그림, link=효과를 키우는 축복,
   aim=쓸 때 정하는 값(적 번호), go(누가, 내 것인지, x, y, 방향, 세기, 정한 값). 세기는 축복 단계마다 30% 늘어요. */
/* 액티브 1, 2를 바꾸는 때(깬 방 수). 진화(32, 48)까지 열두 방에서 열여섯 방마다 하나씩 새로 배우게 나눴어요. 첫 판에서는 보스 뒤로 미뤄요 */
const formAt=()=>lastOf()<MAXD?novice()?[0,4,8]:[0,2,8]:novice()?[0,8,16]:[0,4,16],novice=()=>!cnt('run');me.vr={};
const foeNear=(x,y,r,e)=>alive().filter(q=>Math.hypot(q.x-x,(q.y-q.h/2)-y)<r+q.w).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x));
const strike=(o,e,x,y,r,n,big,seen)=>{if(o)for(const q of foes())if(!seen?.has(q.d)&&Math.hypot(q.x-x,(q.y-Math.min(q.h/2,60))-y)<r+q.w*.7){seen?.add(q.d);wound(q,n,e,big,0,x)}};
const zone=o=>{const q={t0:now(),tick:0,every:.5,...o};fields.push(q);return q};
/* 앞으로 갈라지는 자리들. 발판에서 시작하면 발판을 따라가다 끝에서 아래로 이어져요 */
const riftOf=(x,y,f)=>{const L=[];let Y=y;for(let i=0;i<7;i++){const X=x+f*(64+i*92);if(X<60||X>W-60)continue;Y=floorAt(X,Y);L.push([X,Y])}return L};
const FORMS={
  guard:[[
    {n:'돌아오는 방패',k:'던지기',cd:6,an:.4,link:'gWall',d:'방패를 멀리 던집니다. 나갈 때와 돌아올 때 20씩 피해를 주고, 맞은 적은 나를 노립니다. 나는 25의 보호막을 얻습니다.',i:'M4 5h8v7c0 4-2 6-4 7-2-1-4-3-4-7zM15 7h6l-2-2M21 16h-6l2 2',
      go(e,o,x,y,f,p){if(mineL().includes(e)){e.sh=Math.max(e.shT>now()?e.sh:0,25*p);e.shT=now()+5}const s={k:'shield',vx:f*820,r:24,own:o,n:20*p,pierce:1,life:1.5,on:q=>{if(q.taunt!==undefined)lureOne(q,e)},mv(s){const a=now()-s.t0;s.y=Math.min(s.y,ground(s.x)-30);if(a>.45){if(!s.back){s.back=1;s.seen.clear()}const dx=e.x-s.x,dy=e.y-38-s.y,D=Math.hypot(dx,dy)||1;s.vx=dx/D*900;s.vy=dy/D*900;if(D<34)s.life=0}}};shoot(e,f,{...s,t0:now()})}},
    {n:'빛의 벽',k:'벽',cd:10,an:.5,link:'gWall',d:'앞에 6초 동안 벽을 세웁니다. 투사체와 지상의 적을 막고, 닿은 적에게 피해를 줍니다. 보스는 막지 못합니다.',i:'M8 3h8v18H8zM8 9h8M8 15h8M4 6v12M20 6v12',
      go(e,o,x,y,f,p){const X=clamp(x+f*82,90,W-90),Y=floorAt(X,y);ring(X,Y-60,110,'#7fdcff',.5,7);zone({form:'wall',x:X,y:Y,till:now()+6*Math.min(1.6,p),run(){if(o)for(const q of foes())if(Math.abs(q.x-X)<q.w+34&&atFloor(q,X,Y,170))wound(q,13*p,e,0,0,X)}})}}],[
    {n:'끌어당기는 외침',k:'당기기',cd:9,an:.5,link:'gRoar',d:'멀리 있는 적까지 내 앞으로 끌어와 12의 피해를 주고, 1초 속박하며 도발합니다. 보스는 도발만 적용됩니다.',i:'M3 12h7M7 8l4 4-4 4M21 12h-7M17 8l-4 4 4 4M12 3v3M12 18v3',
      go(e,o,x,y,f,p){for(const r of[420,280,150])soon((420-r)/900,()=>ring(x,y-40,r,'#ffd569',.35,6));lure(e,x,420);strike(o,e,x,y-40,430,12*p);for(const q of alive())if(!MOBS[q.k].boss&&Math.abs(q.x-x)<430&&Math.abs(q.y-y)<260){q.act=null;bindMob(q,1.1);const to=x+(q.x<x?-1:1)*(54+q.id%4*16);for(let i=0;i<7;i++)soon(.05+i*.035,()=>{q.x+=(to-q.x)*.36;q.ex=0})}}},
    {n:'반격 자세',k:'반격',cd:9,an:.4,link:'gRoar',d:'주변 적을 도발하고 2.5초 동안 버팁니다. 받는 피해가 70% 감소하고, 맞을 때마다 주변에 38의 피해를 되돌려줍니다.',i:'M6 4h7v8c0 4-2 6-3.500 7C7 18 6 15 6 12zM16 8l5-2M16 12h5M16 16l5 2',
      go(e,o,x,y,f,p){ring(x,y-40,280,'#ffd569',.4,7);lure(e,x,320);e.armor=now()+2.5;e.ripo=now()+2.5;e.ripoN=38*p}}]],
  stone:[[
    {n:'달리는 균열',k:'균열',cd:8,an:.6,link:'sAfter',d:'땅이 앞으로 길게 갈라집니다. 닿은 적에게 30의 피해를 주고 1.2초 기절시킵니다.',i:'M2 18l4-3 3 3 4-6 3 4 5-9M18 6h3v3M2 21h19',
      go(e,o,x,y,f,p,t,l,u,then){plunge(e,o,x,y,{wait:.32,hit:.32},(x,y)=>{const hit=new Set(),L=riftOf(x,y,f);L.forEach(([X,Y],i)=>after(e,i*.075,()=>{crackAt(X,Y,74);if(Math.abs(me.x-X)<400)quake=Math.max(quake,.16);for(const q of alive())if(!hit.has(q)&&Math.abs(q.x-X)<54+q.w&&atFloor(q,X,Y,120)){hit.add(q);if(o){const z=foes().find(z=>z.d===q);if(z)wound(z,30*p,e,1,0,x)}stun(q,1.2);lureOne(q,e)}}));then?.(x,y,L)})}},
    {n:'흔들리는 땅',k:'진동',cd:10,an:.6,link:'sAfter',d:'그 자리의 땅이 5초 동안 흔들립니다. 위에 있는 적은 느려지고, 0.7초마다 9의 피해를 받습니다.',i:'M3 19h18M6 15q2-4 4 0t4 0 4 0M8 9q2-4 4 0t4 0M12 3v2',
      go(e,o,x,y,f,p,t,l,u,then){plunge(e,o,x,y,{},(x,y)=>{lure(e,x,210);crackAt(x,y,200);const z=zone({form:'quake',x,y,on:spanAt(x,y),till:now()+5,every:.7,run(){ring(x,y-6,205,'#ffd569',.5,4);slamHit(o,e,x,y,205,9*p);for(const q of alive())if(Math.abs(q.x-x)<205+q.w&&atFloor(q,x,y,SLAM_UP))q.slow=now()+.9}});then?.(z)})}}],[
    {n:'터지는 갑옷',k:'폭발',cd:11,an:.45,link:'sBoil',d:'3초 동안 받는 피해가 70% 감소합니다. 끝나면 갑옷이 폭발해 주변에 34의 피해를 주고, 막아 낸 만큼 피해가 더 커집니다.',i:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
      go(e,o,x,y,f,p){e.armor=now()+3;e.kept=0;ring(x,y-34,90,'#ffc46b',.4);after(e,3,()=>{bodyCrack(e.x,e.y,210);ring(e.x,e.y-36,225,'#ffc46b',.5,10);if(Math.abs(me.x-e.x)<600){quake=Math.max(quake,.4);sfx('boom',.7)}strike(o,e,e.x,e.y-36,225,(34+Math.min(110,(e.kept||0)*1.6))*p,1);stunIn(e.x,e.y-36,225,.8)})}},
    {n:'나눠 입는 갑옷',k:'나누기',cd:12,an:.45,link:'sBoil',d:'3초 동안 나와 주변 아군이 받는 피해가 70% 감소합니다.',i:'M8 4l3 2 3-2 3 4-2 2v5H9v-5L6 8zM3 20c3-3 5-3 7 0M14 20c3-3 5-3 7 0',
      go(e,o,x,y,f,p){ring(x,y-34,320,'#c3dcd6',.5,7);near(x,y,330,a=>{a.armor=now()+3*p;pop(a.x,a.y-158,'돌갑옷','#c3dcd6')})}}]],
  hunter:[[
    {n:'물러나며 쏘기',k:'물러남',cd:5,an:.4,link:'hTwin',d:'뒤로 미끄러지며 화살 세 발을 앞으로 모아 쏩니다. 한 발에 15의 피해를 주고, 잠시 무적이 됩니다.',i:'M21 12H9M13 8l-4 4 4 4M3 7v10M21 7l-5 2M21 17l-5-2',
      go(e,o,x,y,f,p){for(const v of[-60,-25,10])shoot(e,f,{k:'arrow',vx:f*940,vy:v,g:120,own:o,n:15*p});fx.push({k:'trail',e,x,y,X:x,d:.36,t0:now()});if(o){e.dash=.17;e.df=-f;e.inv=now()+.34}}},
    {n:'튕기는 화살',k:'튕김',cd:6,an:.4,link:'hTwin',d:'화살 한 발이 적 사이를 다섯 번까지 튕기며 한 번에 27의 피해를 줍니다.',i:'M3 18l5-9 5 7 5-10M18 6l-4 1M18 6l1 4',
      go(e,o,x,y,f,p){after(e,.12,()=>shoot(e,f,{k:'arrow',vx:f*960,vy:-20,own:o,n:27*p,big:1,pierce:1,life:.8,left:5,on(d,s){if(--s.left<=0){s.life=0;return}const q=foes().filter(z=>!s.seen.has(z.d)&&Math.hypot(z.x-s.x,z.y-z.h/2-s.y)<400).sort((a,b)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b.x-s.x,b.y-s.y))[0];if(!q){s.seen.clear();s.seen.add(d);const z=s.left<4&&foes().find(z=>z.d===d);if(z&&MOBS[d.k]?.boss){s.x-=s.vx*.1;s.seen.clear();s.life=.5;return}s.life=0;return}const A=Math.atan2(q.y-q.h/2-s.y,q.x-s.x);s.vx=Math.cos(A)*960;s.vy=Math.sin(A)*960;s.life=.6}}))}}],[
    {n:'덩굴 덫',k:'덫',cd:6,an:.4,link:'hPierce',d:'발밑에 덫을 설치합니다. 적이 밟으면 폭발해 주변에 46의 피해를 주고 2초 속박합니다. 두 개까지 설치할 수 있습니다.',i:'M3 18h18M5 18l2-6 2 6 3-8 3 8 2-6 2 6M12 4v3',
      go(e,o,x,y,f,p){const mine=fields.filter(q=>q.form==='trap'&&q.e===e);if(mine.length>1)mine[0].till=0;const Y=floorAt(x,y);zone({form:'trap',e,x,y:Y,from:y,till:now()+16,every:.1,tick:now()+.3,run(q){if(!alive().some(z=>Math.abs(z.x-x)<34+z.w*.6&&Math.abs(z.y-Y)<90))return;q.till=0;ring(x,Y-20,130,'#b9f29a',.4,7);burst(x,Y-16,'#b9f29a',14);strike(o,e,x,Y-30,125,46*p,1);for(const z of foeNear(x,Y-30,130))bindMob(z,2)}})}},
    {n:'사냥감 표시',k:'표시',cd:8,an:.5,link:'hPierce',d:'가장 튼튼한 적을 맞혀 42의 피해를 주고 표시합니다. 7초 동안 모두가 그 적에게 주는 피해가 25% 증가합니다.',i:'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M12 2v5M12 17v5M2 12h5M17 12h5',
      aim:e=>alive().filter(q=>Math.hypot(q.x-e.x,q.y-e.y)<720).sort((a,b)=>mobHp(b)-mobHp(a))[0]?.id,
      go(e,o,x,y,f,p,id){const q=alive().find(q=>q.id===id);if(!q)return;fx.push({k:'bolt',x,y:y-38,X:q.x,Y:q.y-q.h/2,d:.25,t0:now()});after(e,.1,()=>{if(q.dead)return;q.prey=now()+7*Math.min(1.6,p);mark(q,'사냥감','#ffd569',0);const z=foes().find(z=>z.d===q);if(o&&z)wound(z,42*p,e,1)})}}]],
  shade:[[
    {n:'두 번 걷기',k:'두 번',cd:6,an:.26,link:'aChain',d:'돌진해 22의 피해를 줍니다. 1.6초 안에 한 번 더 쓸 수 있습니다.',i:'M3 7l5 5-5 5M10 7l5 5-5 5M17 7l5 5-5 5',
      go(e,o,x,y,f,p){fx.push({k:'trail',e,x,y,X:x,d:.42,t0:now()});if(o){e.f=f;e.dash=.21;e.inv=now()+.32;after(e,.21,()=>swing(e,22*p,40,Math.abs(e.x-x)+20,1))}}},
    {n:'등 뒤의 그림자',k:'등 뒤',cd:6,an:.3,link:'aChain',d:'가까운 적의 등 뒤로 순간 이동해 46의 피해를 줍니다. 적이 없으면 앞으로 짧게 이동합니다.',i:'M14 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M9 20c0-4 2-6 5-6s5 2 5 6M2 12h5M5 9l3 3-3 3',
      aim:e=>alive().filter(q=>Math.hypot(q.x-e.x,q.y-e.y)<480).sort((a,b)=>Math.abs(a.x-e.x-e.f*60)-Math.abs(b.x-e.x-e.f*60))[0]?.id,
      go(e,o,x,y,f,p,id){const q=alive().find(q=>q.id===id);burst(x,y-34,'#d0acff',14);if(!o)return;if(q){const X=clamp(q.x-q.f*(q.w+40),80,W-80);e.x=X;e.f=q.x>X?1:-1;const G0=ground(X),P=shelfAt(X,q.y-8),on=P&&P.y-q.y<40?P:null;e.y=on?on.y:q.y<G0-90?q.y+10:G0;e.vy=0;e.vx=0;e.g=!!on||e.y>=G0;e.on=on}else e.x=clamp(x+f*170,80,W-80);e.inv=now()+.5;me.acted=1;burst(e.x,e.y-34,'#d0acff',14);after(e,.07,()=>{slash(e,e.f,'#ffd569',92);swing(e,46*p,120,30,1)})}}],[
    {n:'던지는 달',k:'달 던짐',cd:8,an:.4,link:'aMoon',d:'회전하는 달을 앞에 던집니다. 2초 동안 그 자리에서 돌며 0.2초마다 9의 피해를 줍니다.',i:'M9 6a6 6 0 1 0 6 9 5 5 0 0 1-6-9M15 5h6M17 9h4M18 13h3',
      go(e,o,x,y,f,p){const X=clamp(x+f*220,70,W-70),Y=Math.min(y-46,ground(X)-46);zone({form:'moon',x:X,y:Y,X:x,till:now()+2.1,every:.2,run(){strike(o,e,X,Y,96*Math.min(1.3,p),9*p)}})}},
    {n:'그림자에 숨기',k:'숨기',cd:9,an:.3,link:'aMoon',d:'2.6초 동안 은신해 적의 표적이 되지 않습니다. 은신 중 처음 적중한 공격은 피해가 4배가 됩니다.',i:'M3 12s4-6 9-6 9 6 9 6-4 6-9 6-9-6-9-6M4 20L20 4',
      go(e,o,x,y,f,p){burst(x,y-34,'#d0acff',18);if(o){e.hide=now()+2.6;e.hideN=3+p}for(const q of alive())if(q.taunt?.[0]===e.u)q.taunt=null}}]],
  herb:[[
    {n:'따라오는 꽃',k:'동행 꽃',cd:11,an:.5,link:'bBloom',d:'꽃잎이 6초 동안 나를 따라다니며 나와 주변 아군을 1초마다 8씩 회복시킵니다.',i:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 9c-1-3 1-5 0-6M15 12c3-1 5 1 6 0M12 15c1 3-1 5 0 6M9 12c-3 1-5-1-6 0',
      go(e,o,x,y,f,p){zone({form:'petals',e,x,y,till:now()+6,run(q){if(e.down){q.till=0;return}near(e.x,e.y,180,a=>heal(a,4*p,1))}})}},
    {n:'터지는 꽃',k:'꽃 폭탄',cd:9,an:.5,link:'bBloom',d:'꽃봉오리를 심습니다. 1.4초 뒤 폭발하며 주변 아군을 34 회복시키고 적에게 40의 피해를 줍니다.',i:'M12 14c-4 0-6-3-5-7 2 1 3 1 5-2 2 3 3 3 5 2 1 4-1 7-5 7zM12 14v6M3 8l2 1M21 8l-2 1M12 1v2',
      go(e,o,x,y,f,p){const from=y;y=floorAt(x,y);zone({form:'bud',x,y,from,till:now()+1.4,every:9,tick:now()});soon(1.4,()=>{ring(x,y-30,225,'#9fe8ff',.5,9);fx.push({k:'flower',x,y:y-30,r:215,d:.6,t0:now()});burst(x,y-30,'#9fe8ff',26);burst(x,y-30,'#fff2c4',14);near(x,y,235,a=>heal(a,34*p));strike(o,e,x,y-30,215,40*p,1)})}}],[
    {n:'이어지는 새순',k:'잇기',cd:8,an:.5,link:'bCare',d:'덩굴이 주변 아군 모두에게 뻗어 나와 함께 25씩 회복합니다.',i:'M12 19V9M12 9C8 9 5 7 4 4M12 9c4 0 7-2 8-5M12 14c-3 0-6 0-8 3M12 14c3 0 6 0 8 3',
      go(e,o,x,y,f,p){for(const z of fighters())if(z!==e&&!z.down&&Math.hypot(z.x-x,z.y-y)<520)fx.push({k:'vine',e,z,d:.6,t0:now()});soon(.2,()=>near(x,y,520,a=>heal(a,25*p)))}},
    {n:'마시는 덩굴',k:'흡수',cd:6,an:.5,link:'bCare',d:'가까운 적을 덩굴로 휘감아 38의 피해를 주고 1.2초 속박합니다. 나와 주변 아군은 15 회복합니다.',i:'M4 20C4 12 10 14 10 8a4 4 0 1 1 6 3M14 15c4 0 6 2 6 5M7 6L5 4',
      aim:e=>alive().filter(q=>Math.hypot(q.x-e.x,q.y-e.y)<430).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0]?.id,
      go(e,o,x,y,f,p,id){const q=alive().find(q=>q.id===id);if(q){fx.push({k:'vine',e,z:q,d:.6,t0:now()});after(e,.16,()=>{if(q.dead)return;bindMob(q,1.2);const z=foes().find(z=>z.d===q);if(o&&z)wound(z,38*p,e,1)})}near(x,y,460,a=>heal(a,15*p))}}]],
  bard:[[
    {n:'자장가',k:'자장가',cd:11,an:.8,link:'cRing',d:'주변 적을 1.6초 기절시키고, 나와 주변 아군을 16 회복시킵니다.',i:'M20 14a8 8 0 1 1-9-10 6 6 0 0 0 9 10M15 4h5l-5 6h5',
      go(e,o,x,y,f,p){for(let i=0;i<3;i++)soon(i*.13,()=>ring(x,y-36,330,'#d0acff',.7,4));fx.push({k:'notes',x,y,c:'#d0acff',d:1.1,t0:now()});soon(.2,()=>{for(const q of alive())if(Math.hypot(q.x-x,q.y-y)<340+q.w)stun(q,1.6);near(x,y,330,a=>heal(a,16*p))})}},
    {n:'돌림노래',k:'돌림',cd:9,an:.8,link:'cRing',d:'노래가 네 번 반복됩니다. 그때마다 나와 주변 아군은 9 회복하고 적은 11의 피해를 받습니다. 이동하면서 쓸 수 있습니다.',i:'M12 5a7 7 0 1 0 7 7M19 5v5h-5M11 15a1.500 1.500 0 1 1-1-1.400V9l4-1',
      go(e,o,x,y,f,p){for(let i=0;i<4;i++)after(e,.1+i*.75,()=>{ring(e.x,e.y-36,290,['#b9f29a','#ffe2a0','#9fe8ff','#d0acff'][i],.6,5);fx.push({k:'notes',x:e.x,y:e.y,c:'#b9f29a',d:.7,t0:now(),few:1});near(e.x,e.y,290,a=>heal(a,9*p));strike(o,e,e.x,e.y-36,270,11*p)})}}],[
    {n:'빠른 장단',k:'장단',cd:15,an:.8,link:'cBeat',d:'5초 동안 나와 주변 아군의 쿨타임이 2배 빨리 줄고, 1초마다 5씩 회복합니다.',i:'M7 21l3-18h4l3 18zM8 15h8M12 12l5-7',
      go(e,o,x,y,f,p){ring(x,y-36,310,'#7fdcff',.6,7);fx.push({k:'notes',x,y,c:'#7fdcff',d:1.1,t0:now()});near(x,y,320,a=>{a.chorus=Math.max(a.chorus||0,now()+5*p);pop(a.x,a.y-158,'쿨타임 단축','#7fdcff')})}},
    {n:'작은 무대',k:'무대',cd:13,an:.8,link:'cBeat',d:'그 자리에 7초 동안 무대를 펼칩니다. 무대 위의 아군은 공격력이 30%, 이동 속도가 20% 증가하고 1초마다 5씩 회복합니다.',i:'M3 18h18M5 18v-4h14v4M12 14V8M9 5l3 3 3-3M4 9l2 1M20 9l-2 1',
      go(e,o,x,y,f,p){y=floorAt(x,y);ring(x,y-10,190,'#ffd569',.6,7);zone({form:'stage',x,y,till:now()+7*Math.min(1.6,p),run(){near(x,y,185,a=>{a.cheer=Math.max(a.cheer||0,now()+.9);heal(a,2.5*p,1)})}})}}]]};
const formOf=(r,id,v)=>v>2?evoOf(r,id,v):v?FORMS[r]?.[id-1]?.[v-1]:null,vr=(e,id)=>e===me?me.vr[id]||0:e===bot?botV(id):0;
/* 축복 설명도 바꾼 기술에 맞춰요 */
const linked=k=>{for(const id of[1,2]){const q=formOf(me.r,id,me.vr[id]);if(q?.link===k&&!q.root)return q}return null};
const linkText=(k,l)=>{const q=linked(k);return q?`${q.n}의 효과가 ${30*l}% 강화됩니다.`:BLESS[k].d(l)};
/* 지금 골라야 하는 액티브 번호. 늦게 들어왔거나 방을 놓쳤어도 깬 방 수로 셈해서 빠지지 않아요 */
const formDue=()=>{if(camp()||!me.in)return 0;const n=R.clear&&R.k!=='halt'?R.d:R.d-1;return[1,2].find(id=>n>=formAt()[id]&&me.vr[id]===undefined)||evoDue(n)};
function showForms(id){if(id>9){showEvos(id);return}const j=JOBS[me.r],s=j.s[id-1],L=[...FORMS[me.r][id-1],{n:'기본 스킬 유지',i:s.i,d:`${s.n}을 그대로 사용합니다. 대신 쿨타임이 20% 감소합니다.`.replace(/을 /,josa(s.n)),cd:s.cd*.8}];
  $('blessN').textContent=`${s.n} 변형 선택`;$('blessL').textContent='이번 모험이 끝날 때까지 유지됩니다';
  $('cards').replaceChildren(...L.map((q,i)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--h',i<2?'#97fadf':'#c3dcd6');b.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>쿨타임 ${+q.cd.toFixed(1)}초</i><span>${q.d}</span>${touch?'':`<kbd>${i+1}</kbd>`}`;b.onclick=()=>takeForm(i);return b}));$('bless').hidden=false}
const josa=w=>(w.charCodeAt(w.length-1)-0xac00)%28>0?'을 ':'를 ';
function takeForm(i){const id=formDue();if(id>9){takeEvo(i);return}if(!id||i>2)return;me.vr[id]=i<2?i+1:0;if(i<2)gain(`v_${me.r}${id}${i+1}`);me.cd[id]=0;me.acted=1;const q=infoOf(me.r,id,me.vr[id]);skillButtons();toast(i<2?`이제 ${q.n}${josa(q.n)}사용할 수 있습니다`:`${q.n} 쿨타임 감소`);
  chime(2);soon(.1,()=>chime(4));ring(me.x,me.y-36,170,'#97fadf',.6,7);burst(me.x,me.y-40,'#97fadf',20);askBless()}
function skillButtons(){const j=JOBS[me.r];[j.a,infoOf(me.r,1,me.vr[1]),infoOf(me.r,2,me.vr[2]),infoOf(me.r,4,me.vr[4])].forEach((s,i)=>{const b=$(['a0','a1','a2','a4'][i]);if(b.dataset.n===s.n)return;b.dataset.n=s.n;b.classList.remove('cool');b.innerHTML=`<kbd>${'ZXCV'[i]}</kbd>${svg(s.i)}<span>${s.k}</span><em></em>`;b.setAttribute('aria-label',s.n);b.title=`${s.n}: ${s.d}`})}

/* 그리기: 바닥에 놓인 것들. drawForm(무엇, 지금) */
function drawForm(q,n,lights){const a=clamp(Math.min((n-q.t0)*5,(q.till-n)*3),0,1),t=calm?0:n,x=q.x,y=q.y;g.save();g.globalAlpha=a;
  if(q.form==='wall'){const m=g.createLinearGradient(x-26,0,x+26,0);m.addColorStop(0,'#7fdcff00');m.addColorStop(.5,'#c9f4ffb0');m.addColorStop(1,'#7fdcff00');g.fillStyle=m;g.fillRect(x-26,y-172*a,52,172*a);for(let i=0;i<3;i++){g.save();g.translate(x,y-34-i*52*a);g.scale(.5,.5);g.globalAlpha=a*(.75+.2*Math.sin(t*3+i));put2(crestArt);g.restore()}g.globalAlpha=a;g.drawImage(streak('#a3edff'),x-7,y-176,14,176);lights.push([x,y-80,210,'#7fdcff',.7*a])}
  if(q.form==='quake'){for(let i=0;i<9;i++){const X=x-192+i*48,h=(8+i*7%11)*(1+.5*Math.sin(t*16+i*2));path(g,`M${X-15} ${ground(X)}l9 ${-h-7} 7 5 8 ${-h*.6} 8 ${h+h*.6+2}Z`,'#8c7a5e','#ffd569',1.8)}lights.push([x,y-14,230,'#ffd569',.45*a])}
  if(q.form==='trap'){const u=.5+.5*Math.sin(t*4);g.translate(x,y);g.scale(1.6,1.6);g.translate(-x,-y);for(const s of[-1,1])for(let i=0;i<3;i++)path(g,`M${x+s*(4+i*9)} ${y}q${s*4} -12 ${s*(1-i)*4} ${-19+i*3}q${s*8} 5 ${s*5} ${19-i*3}Z`,'#5fb277','#d7ffc4',1.4);oval(g,x,y-5,7,5,'#fff2a8');lights.push([x,y-8,70+20*u,'#b9f29a',.7*a])}
  if(q.form==='moon'){const u=clamp((n-q.t0)/.22,0,1),X=lerp(q.X,x,u);g.translate(X,y);oval(g,0,0,92,92,'#a98bff26');for(let i=0;i<4;i++){g.save();g.rotate(t*11+i*TAU/4);g.translate(74,0);g.rotate(1.57);g.scale(1.05,1.05);put2(bladeArt);g.restore()}shine(g,'#d0acff',0,0,80,.7*a);g.globalAlpha=a;g.rotate(t*9);path(g,'M0 -32A32 32 0 1 0 32 0A25 25 0 0 1 0 -32Z','#fff8dc','#d0acff',2);lights.push([X,y,200,'#d0acff',.8*a])}
  if(q.form==='petals'){const e=q.e;for(let i=0;i<8;i++){const b=t*1.9+i*TAU/8,X=e.x+Math.cos(b)*66,Y=e.y-34+Math.sin(b)*22-(i%2)*14;i%2?g.drawImage(petal[['#bff3ff','#fff2c4','#e3c8ff'][i%3]],X-10,Y-10,20,20):(g.save(),g.translate(X,Y),g.rotate(Math.sin(b)*.3),g.drawImage(BLOOMS[i/2%3],-17,-16,34,44),g.restore())}lights.push([e.x,e.y-30,190,'#9fe8ff',.55*a])}
  if(q.form==='bud'){const p=clamp((n-q.t0)/1.4,0,1),s=1.1+.9*p+.06*Math.sin(t*(10+p*26));g.strokeStyle=`rgba(255,176,154,${.25+.5*p})`;g.lineWidth=2;g.beginPath();g.ellipse(x,y-4,215,20,0,0,TAU);g.stroke();g.translate(x,y);path(g,'M0 0V-26',null,'#8fdf9b',5);g.translate(0,-40);g.scale(s,s);path(g,'M0 14Q-20 6 -12 -12Q-5 -4 0 -20Q5 -4 12 -12Q20 6 0 14Z','#9fe8ff','#fff2c4',2);lights.push([x,y-30,90+110*p,'#9fe8ff',.8])}
  if(q.form==='stage'){oval(g,x,y-1,182,15,'#4a2f6acc');g.strokeStyle='#ffd569';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y-3,180,14,0,0,TAU);g.stroke();for(const s of[-1,1]){const m=g.createLinearGradient(x+s*150,y-190,x+s*20,y);m.addColorStop(0,'#ffe2a000');m.addColorStop(1,'#ffe2a04d');g.fillStyle=m;g.beginPath();g.moveTo(x+s*150,y-200);g.lineTo(x+s*96,y);g.lineTo(x-s*66,y);g.fill()}for(let i=0;i<7;i++)glint(g,x-156+i*52,y+4,7+3*Math.sin(t*5+i));lights.push([x,y-30,250,'#ffd569',.65*a])}
  g.restore()}
