// 새 방, 보스의 틈, 정예, 연계처럼 가끔만 일어나는 일에 소리가 나는지 하나씩 일으켜 봐요: node ears.js. 30초쯤
process.env.SOUND=1;require('./page.js')(async p=>{let bad=0;const w=ms=>p.waitForTimeout(ms),room=(k,d)=>p.evaluate(([k,d])=>{R.d=d-1;R.seed=77;goRoom(k)},[k,d]);
  await p.evaluate(()=>{window.__notale=1;setMute(false);draw=()=>{};window.__s=[];const o=Mixer.prototype.play;Mixer.prototype.play=function(k,S,q){const r=o.call(this,k,S,q);if(r)__s.push(S.id);return r};setInterval(()=>{me.inv=now()+1;me.hp=maxHp(me)},50)});await w(1200);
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
  await room('hunt',6);await w(1500);await p.evaluate(()=>{window.__win=win;win=()=>{};runBot=()=>{}}); // 적을 다 치워도 방이 안 끝나고, 친구가 먼저 쓰러뜨리지 않게
  const elite=n=>`(()=>{const id=[...Array(40).keys()].map(i=>i+200).find(i=>1+(i+R.seed)%TRAITS.slice(1).length===${n}||0);const q=addMob(id,'shroom',me.x+130,1);q.awake=true;q.next=now()+9;window.__q=q;return isT(q,${n})})()`;
  for(const[n,name,want,fn]of[[4,'되살아나는',['again'],()=>{__q.mine=1e6}],[5,'지키는: 곁의 적을 때림',['ward'],()=>{const z=addMob(300,'shroom',__q.x+40,0);z.next=now()+9;z.hit=now()}],[6,'갈라지는',['split'],()=>{__q.mine=1e6}],[7,'터지는 불씨를 남김',['fuse'],()=>{__q.mine=1e6}],[8,'서늘한: 곁에 다가감',['chill'],()=>{}]]){
    await p.evaluate(()=>{for(const q of mobs)if(q.el)q.dead=q.dead||now()-9;me.x=700;me.y=ground(700)});await w(120);if(n===8){await see('정예 '+name,want,elite(n),500);continue}
    if(!await p.evaluate(elite(n)))console.log('     성질 번호가 안 맞음',n);await w(150);await see('정예 '+name,want,fn,500)}
  /* 새 지역의 적: 예고가 끝나는 순간에 공격이 와야 해요 */
  for(const z of[4,5,6,7,8]){await p.evaluate(z=>{R.d=LONG.indexOf(z)*PER;R.seed=77;goRoom('hunt');for(const q of mobs)q.dead=now()-9},z);await w(1200);
    const L=await p.evaluate(z=>[...new Set(foeActs(z))].filter(k=>SFX['w_'+k]?.late).map(k=>[k,ACT[k].w,!!SFX['a_'+k],mixer.bufs.has('w_'+k+'/0/0')]),z);
    for(const[k,W,hit,ready]of L)for(let n=0;n<2;n++){/* 처음 나오는 적은 첫 화면이 느려서 한 번 더 봐요 */await p.evaluate(([k,z])=>{clearInterval(window.__iv);__s.length=0;window.__at={};for(const q of mobs)q.dead=q.dead||now()-9;const q=addMob(700+(Math.random()*999|0),POOL[z].find(a=>MOBS[a[0]].acts.includes(k)||MORE[a[0]]?.[0]===k)[0],me.x+230,0);q.next=now()+9;q.f=-1;mobDo(q,k,me.x,me.y,1);const t0=now();window.__iv=setInterval(()=>{for(const s of __s)__at[s]??=now()-t0},8)},[k,z]);await w(W*1000+350);
      const A=await p.evaluate(()=>__at),len=await p.evaluate(k=>SFX['w_'+k].len,k),v=ready&&A['w_'+k]<.12&&Math.abs(len-W)<.01&&(!hit||Math.abs(A['a_'+k]-W)<.12);if(!v&&!n)continue;if(!v)bad++;console.log(v?'OK  ':'FAIL',`새 적 공격 ${k}: ${W}초 예고`,v?'':JSON.stringify({ready,len,A}));break}}
  await p.evaluate(()=>{window.__w2=win;win=()=>{};R.d=3+PER;R.seed=77;goRoom('chief')});await w(1500);await see('우두머리의 큰 공격은 보스처럼 알림',['jump'],()=>{delete mixer.last.jump;const q=mobs.find(q=>q.chief);q.awake=true;q.next=now()+9;me.x=q.x-250;mobDo(q,'spikes',me.x,me.y,++q.an)},400);
  await p.evaluate(()=>{R.d=5;R.seed=77;goRoom('hunt')});await w(900);
  await p.evaluate(()=>{me.x=700;for(const q of mobs)q.dead=q.dead||now()-9});await see('두 번째 공격은 그 공격의 예고로',['w_bloom'],()=>{delete mixer.last.w_bloom;const q=addMob(390,'shroom',me.x+200,0);q.next=now()+9;mobDo(q,'lob',me.x,me.y,1)},200,['w_shroom']);
  for(let k=0;k<6;k++)await see('연계 '+k,['link'+k],`(()=>{const q=addMob(${400+k},'shroom',me.x+80,0);q.next=now()+9;q.max=1e5;burstLink(${k},[q],me)})()`,200);
  await see('합동 궁극기',['duet'],()=>duet(me.x,me,true));
  for(const[k,b]of[['moss','soft'],['thorn','rock'],['wolf','fur'],['guardian','dark'],['prism','glass'],['nest','wood']])await see('맞는 소리: '+b,['hit_'+b],`(()=>{for(const z of mobs)z.dead=z.dead||now()-9;const q=addMob(500+${k.length}*7,'${k}',me.x+80,0);q.next=now()+9;q.stun=now()+3;q.max=1e5;wound({d:q,x:q.x,y:q.y,w:q.w,h:q.h},5,me)})()`,150);
  await see('정예가 쓰러짐',['trophy'],()=>{const q=addMob(560,'moss',me.x+100,1);q.next=now()+9;q.max=100;setTimeout(()=>q.mine=1e6,50)},500);
  await see('아군이 쓰러짐',['fallen'],()=>{const e=fighters().find(q=>q!==me);e.inv=0;e.down=12});await see('아군이 일어남',['risen'],()=>{const e=fighters().find(q=>q!==me);e.down=0;e.hp=50},500);
  await see('보호막이 막음',['soak'],()=>{me.sh=40;me.shT=now()+5;setTimeout(()=>me.sh=20,120)},350,['hurt']);
  await see('버튼',['tap'],()=>{$('more').click();$('shut').click()});await see('쿨타임에 누름',['nope'],()=>{me.cd[1]=now()+1;use(1)},200);await see('기술이 다시 준비됨',['again1'],()=>{me.cd[1]=now()+.2},600);
  const job=await p.evaluate(()=>me.r);for(const r of['guard','stone','hunter','shade','herb','bard'])for(const a of[1,2])for(const b of[1,2])await see(`변형 ${r} ${a}-${b}`,[`form_${r}${a}${b}`],`(()=>{me.r='${r}';me.down=0;me.x=700;perform(me,${b*10+a},me.x,me.y,1,true,'0*0')})()`,260);await p.evaluate(r=>{me.r=r},job);
  await p.evaluate(()=>{win=__win});await see('보스가 나타남',['roar'],()=>{R.d=7;R.seed=77;goRoom('boss');window.__b=mobs[0].k},1900);await w(1700);console.log(await p.evaluate(()=>__b));
  await see('보스의 틈',['crack'],()=>{const b=alive()[0];me.x=b.x-200;stun(b,.4)});await see('보스가 주저앉음',['crumble'],()=>crumble(alive()[0],1),300);await see('보스가 일어남',['roar'],()=>{},1100);
  await see('보스가 쓰러짐',['fall_oldroot'],()=>{alive().find(q=>MOBS[q.k].boss).mine=1e7},500);
  console.log(bad?bad+'개 실패':'모두 통과')});
