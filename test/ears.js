// 새 방, 보스의 틈, 정예, 연계처럼 가끔만 일어나는 일에 소리가 나는지 하나씩 일으켜 봐요: node ears.js. 30초쯤
process.env.SOUND=1;require('./page.js')(async p=>{let bad=0;const w=ms=>p.waitForTimeout(ms),room=(k,d)=>p.evaluate(([k,d])=>{R.d=d-1;R.seed=77;goRoom(k)},[k,d]);
  await p.evaluate(()=>{setMute(false);draw=()=>{};window.__s=[];const o=Mixer.prototype.play;Mixer.prototype.play=function(k,S,q){const r=o.call(this,k,S,q);if(r)__s.push(S.id);return r};setInterval(()=>{me.inv=now()+1;me.hp=maxHp(me)},50)});await w(1200);
  const see=async(n,want,fn,ms=350,none)=>{await p.evaluate(()=>{__s.length=0});await p.evaluate(fn);await w(ms);const s=await p.evaluate(()=>[...new Set(__s)]),v=want.every(k=>s.includes(k))&&!(none||[]).some(k=>s.includes(k));if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v?'':want.join()+' 기다림, 들린 것 '+s.join())};
  await room('walk',6);await w(1500);
  await p.evaluate(()=>{window.__f=setInterval(()=>{me.x=R.wx+700;if(bot)bot.x=me.x},30)});await w(1500);
  await see('불씨가 걷기 시작',['ember_go'],()=>{clearInterval(__f);me.x=R.wx;me.y=ground(me.x)},500);await w(1300);
  await see('불씨가 멈춤',['ember_stop'],()=>{me.x=R.wx+700;me.y=ground(me.x);if(bot)bot.x=me.x;window.__far=setInterval(()=>{me.x=R.wx+700;if(bot)bot.x=me.x},30)},500);
  await see('불씨가 꺼짐: 축하 소리 없이',['dim'],()=>{clearInterval(__far);win(now(),2)},700,['gate','chime']);
  await room('nest',7);await w(1500);
  await p.evaluate(()=>{for(const z of alive())if(z.k!=='nest')z.mine=1e6});await w(400);
  await see('둥지에서 적이 나옴',['hatch'],()=>{const q=nests()[0];me.x=q.x-90;me.y=ground(me.x);for(const z of alive())if(z.k!=='nest')z.mine=1e6;q.awake=true;q.next=now()+.4},1000);
  await see('둥지가 부서짐',['nestfall'],()=>{nests().sort((a,b)=>Math.abs(a.x-me.x)-Math.abs(b.x-me.x))[0].mine=1e6});
  await room('hunt',6);await w(1500);const elite=n=>`(()=>{const id=[...Array(40).keys()].map(i=>i+200).find(i=>1+(i+R.seed)%TRAITS.slice(1).length===${n}||0);const q=addMob(id,'shroom',me.x+130,1);q.awake=true;q.next=now()+9;window.__q=q;return isT(q,${n})})()`;
  for(const[n,name,want,fn]of[[4,'되살아나는',['again'],()=>{__q.mine=1e6}],[5,'지키는: 곁의 적을 때림',['ward'],()=>{const z=addMob(300,'shroom',__q.x+40,0);z.next=now()+9;z.hit=now()}],[6,'갈라지는',['split'],()=>{__q.mine=1e6}],[7,'터지는 불씨를 남김',['fuse'],()=>{__q.mine=1e6}],[8,'서늘한: 곁에 다가감',['chill'],()=>{}]]){
    await p.evaluate(()=>{for(const q of mobs)if(q.el)q.dead=q.dead||now()-9;me.x=700;me.y=ground(700)});await w(120);if(n===8){await see('정예 '+name,want,elite(n),500);continue}
    if(!await p.evaluate(elite(n)))console.log('     성질 번호가 안 맞음',n);await w(150);await see('정예 '+name,want,fn,500)}
  await p.evaluate(()=>{me.x=700;for(const q of mobs)q.dead=q.dead||now()-9});await see('두 번째 공격은 그 공격의 예고로',['w_bloom'],()=>{const q=addMob(390,'shroom',me.x+200,0);q.next=now()+9;mobDo(q,'lob',me.x,me.y,1)},200,['w_shroom']);
  for(let k=0;k<6;k++)await see('연계 '+k,['link'+k],`(()=>{const q=addMob(${400+k},'shroom',me.x+80,0);q.next=now()+9;q.max=1e5;burstLink(${k},[q],me)})()`,200);
  await see('합동 궁극기',['duet'],()=>duet(me.x,me,true));
  await room('boss',4);await w(3200);
  await see('보스의 틈',['crack'],()=>{const b=alive()[0];me.x=b.x-200;stun(b,.4)});await see('보스가 주저앉음',['crumble'],()=>crumble(alive()[0],1),300);await see('보스가 일어남',['roar'],()=>{},1100);
  console.log(bad?bad+'개 실패':'모두 통과')});
