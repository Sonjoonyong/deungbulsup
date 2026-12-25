// 저장과 이어하기: 혼자 닫았다 열기, 친구에게 돌아가기, 모두 나갔다 다시 모이기, 다시 켜기, 기록 옮기기
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x===''?'':JSON.stringify(x))};
const PORT=+(process.env.PORT||9100);
require('./party')().then(async({b,P,join,all,w})=>{
  const till=async(f,ms=20000,a)=>{const t=Date.now();for(;;){try{const v=await f();if(v)return v}catch{}if(Date.now()-t>ms)return false;await w(150)}};
  const see=i=>P[i].evaluate(()=>({in:me.in,ep:R.ep,seed:R.seed,d:R.d,k:R.k,n:R.n,fl:R.fl,clear:R.clear,hp:Math.round(me.hp),bl:{...me.bl},vr:{...me.vr},picks:me.picks,rooms:tally.rooms,sec:Math.round(now()-tally.t0),r:me.r,lead:leads(),oth:S.others.size,end:!$('end').hidden,fee:me.debt|0}));
  const kill=i=>P[i].evaluate(()=>{for(const e of mineL()){e.spare=false;e.inv=0;e.sh=0;e.hp=0;e.down=60}});
  const reopen=async(i,hash='')=>{await P[i].goto('about:blank');await P[i].goto(`http://127.0.0.1:${PORT+1}/${hash}`);await w(400)};
  const cont=(i,id='cont')=>P[i].evaluate(id=>$(id).click(),id),inGame=i=>till(()=>P[i].evaluate(()=>me.in));
  const solo=async i=>{await P[i].evaluate(()=>{$('play').click();$('code').value='';$('card').requestSubmit()});await inGame(i)};
  const start=(i,d,k)=>P[i].evaluate(([d,k])=>{if(camp())goRoom('hunt');R.d=d-1;goRoom(k);me.picks=0;me.bl={edge:2,ring:1,dew:1};me.vr={1:1};me.mh=extraHp();me.inv=now()+999;tally.got=0;tally.rooms=d-1;tally.t0=now()-300;atDoor=null;stash()},[d,k]);
  /* 혼자 */
  await join(0);await reopen(0);let c=await P[0].evaluate(()=>[$('cont').hidden,localStorage.dbs_run]);ok('큰 나무에서 닫으면 이어할 판이 없음',c[0]&&!c[1],c);
  await P[0].evaluate(()=>clearIntro());await solo(0);await start(0,5,'hunt');await P[0].evaluate(()=>{me.hp=77;atDoor=null;stash();me.hp=20;tally.kills=9});await w(3300);const a=await see(0);await reopen(0);
  c=await P[0].evaluate(()=>[$('cont').hidden,$('cont').textContent,cover.hidden]);ok('타이틀에 이어하기가 보임',!c[0]&&!c[2]&&c[1].includes('버섯 골짜기 5번째 방'),c);
  await cont(0);await inGame(0);let q=await see(0);ok('싸우던 방은 들어올 때 모습으로 처음부터',q.seed===a.seed&&q.d===5&&q.k==='hunt'&&!q.clear&&(await P[0].evaluate(()=>readRun().hp))===77&&q.hp>=77&&q.bl.edge===2&&q.vr[1]===1&&q.rooms===4&&q.r===a.r&&q.fl===a.fl,q);ok('걸린 시간은 이어서 셈',q.sec>=a.sec&&q.sec<a.sec+30,[a.sec,q.sec]);
  await P[0].evaluate(()=>{me.inv=now()+999;win(now())});await w(700);await P[0].evaluate(()=>{me.offer=null;askBless();takeBless(0)});await w(300);const e=await see(0);await reopen(0);await cont(0);await inGame(0);await w(1500);q=await see(0);
  ok('깬 방은 갈림길 앞에서',q.clear===1&&q.d===5&&JSON.stringify(q.bl)===JSON.stringify(e.bl)&&q.rooms===5,q);ok('깬 방의 보상을 두 번 받지 않음',q.picks===e.picks,[e.picks,q.picks]);
  await P[0].evaluate(()=>{me.picks=0;me.vr={1:1,2:0};me.x=R.gates[0].x;me.y=ground(me.x)});ok('이어서 다음 방으로',await till(async()=>(await see(0)).d===6));
  /* 쉼터에서 고르기 전에, 쓰러진 채 닫기 */
  await start(0,7,'rest');await till(async()=>(await see(0)).clear);await w(900);await reopen(0);await cont(0);await inGame(0);await w(500);let v=await P[0].evaluate(()=>[R.k,R.clear,me.deals,$('bless').hidden,$('cards').children.length]);ok('쉼터에서 닫아도 고르는 창이 다시 나옴',v[0]==='rest'&&v[1]===1&&v[2]?.length>1&&!v[3]&&v[4]===v[2].length,v);
  await P[0].evaluate(()=>takeBless(0));await w(300);await reopen(0);await cont(0);await inGame(0);await w(900);v=await P[0].evaluate(()=>[me.deals,$('bless').hidden]);ok('쉼터의 선택은 한 번만',!v[0]&&v[1],v);
  await start(0,5,'hunt');await P[0].evaluate(()=>{me.hp=0;me.down=9;stash()});await reopen(0);await cont(0);await inGame(0);v=await see(0);ok('쓰러진 채 닫아도 서서 시작',v.hp>1&&!await P[0].evaluate(()=>me.down),v.hp);
  /* 다시 켜기 */
  await P[0].evaluate(()=>{R.d=5;goRoom('hunt');R.fl=1;tally.rooms=5});await w(300);const ep=(await see(0)).ep;await kill(0);ok('모두 쓰러지면 같은 방을 처음부터',await till(async()=>{const z=await see(0);return z.ep===ep+1&&z.d===6&&z.fl===0&&z.bl.edge===2&&z.hp>100}),await see(0));
  await w(300);await kill(0);ok('다 쓰면 판이 끝남',await till(async()=>{const z=await see(0);return z.k==='camp'&&z.end}));ok('다시 켤 때마다 오늘의 숲 점수 200 빼기',await P[0].evaluate(()=>tally.relit===1&&dayScore(1,8,9,0,false,1)===600&&dayScore(1,1,9,0,false,1)===0));ok('끝난 판은 지워짐',!await P[0].evaluate(()=>localStorage.dbs_run));
  q=await P[0].evaluate(()=>{goRoom('hunt');const L=[R.fl];R.d=7;goRoom('boss');win(now());L.push(relits());goRoom('hunt');L.push(R.fl);R.d=7;goRoom('boss');win(now());goRoom('hunt');L.push(R.fl);R.t=5;L.push(relits());goRoom('camp',1);return L});ok('다시 켜기는 하나로 시작해 보스마다 하나, 최대 둘, 깊이 5는 하나',q.join()==='1,2,2,2,1',q);
  /* 접은 판 */
  await start(0,9,'hunt');await reopen(0);const l0=await P[0].evaluate(()=>[save.light,cnt('run')]);await solo(0);await P[0].evaluate(()=>goRoom('hunt'));const l1=await P[0].evaluate(()=>{for(let i=0;i<4;i++)stash();return[save.light,cnt('run'),R.d,readRun().d,tally.rooms,me.r]});ok('이어하지 않고 떠나면 옛 판의 빛조각을 한 번 받음',l1[0]>=l0[0]+140&&l1[0]<l0[0]+400&&l1[1]===l0[1]+1&&l1[3]===1&&l1[4]===0,[l0,l1]);
  /* 마지막 보스를 이긴 직후에 닫기 */
  await P[0].evaluate(()=>{save.n.t_end=1;keep();R.d=63;goRoom('boss');me.inv=now()+999;win(now())});await w(600);const w0=await P[0].evaluate(()=>save.wins);await reopen(0);await cont(0);await inGame(0);ok('마지막 보스를 이긴 직후에 닫아도 이긴 판',await till(async()=>(await see(0)).end)&&await P[0].evaluate(()=>save.wins)===w0+1);
  /* 깨진 저장 */
  for(const s of['{','null','{"k":"hunt"}','{"k":"boss","r":"guard","d":4,"seed":9,"bl":{"nope":3,"edge":99},"tally":null,"hp":"x","offer":["nope"]}']){await reopen(0);await P[0].evaluate(s=>{frozen=true;localStorage.dbs_run=s;dropRun=0},s).catch(()=>{});await reopen(0);const z=await P[0].evaluate(()=>readRun());ok('깨진 저장도 열림 '+s.slice(0,14),s.length<20?z===null:z.bl.edge===3&&!z.bl.nope&&z.offer===null,z&&z.bl)}
  await P[0].evaluate(()=>{localStorage.removeItem('dbs_run')});
  /* 기록 옮기기 */
  await P[0].evaluate(()=>{save.light=4321;save.deep=3;save.up.life=2;save.job.hunter={run:3,best:8,win:1,fast:700};keep();localStorage.dbs_run=JSON.stringify({k:'wave',r:'bard',d:7,seed:99,ep:7,bl:{edge:2}})});const code=await P[0].evaluate(()=>carryCode());ok('링크 길이',code.length<3000,code.length);
  await join(1);await reopen(1,'#save.'+code);ok('링크를 열면 물어봄',await till(()=>P[1].evaluate(()=>!!$('carry')&&$('carry').textContent.includes('4321')&&$('carry').textContent.includes('7번째'))));if(process.argv[2])await P[1].screenshot({path:process.argv[2]+'/carry.png'});
  const before=await P[1].evaluate(()=>save.light);await P[1].evaluate(()=>$('carry').querySelector('button').click());await w(1500);q=await P[1].evaluate(()=>[save.light,save.deep,save.up.life,save.job.hunter.best,$('cont').textContent,location.hash]);ok('기록과 하던 판이 옮겨짐',q[0]===4321&&q[1]===3&&q[2]===2&&q[3]===8&&q[4].includes('7번째')&&!q[5],q);
  await P[1].evaluate(()=>{const b=carryBox().querySelectorAll('.replay button[type]')[1];b.click();b.click()});await w(1500);ok('되돌리기',await P[1].evaluate(()=>save.light)===before);
  ok('나쁜 링크는 거절',await P[1].evaluate(async()=>{const evil=await carryCode({s:{light:5,job:{hunter:{best:'<img src=x>'}},up:{life:'9e9',x:1},n:{'<b>':1,kill:7}},r:{k:'<b>'}}),z=await readCarry(evil);return await readCarry('#save.bzzzzzzzzzzzzzzzzzzzzzzzzzzzz')===null&&await readCarry('안녕')===null&&z.s.job.hunter.best===0&&!('<b>'in z.s.n)&&z.s.n.kill===7&&z.r===null}));
  /* 친구와: 한 명이 닫았다가 돌아오기 */
  for(const i of[0,1]){await P[i].context().close();P[i]=null}for(const i of[0,1,2]){await join(i);await w(400)}
  ok('셋이 모임',await till(async()=>(await all(()=>S.others.size)).every(n=>n===2),30000));
  await all(()=>{if(leads())goRoom('hunt')});await w(1500);await all(()=>{if(leads()){R.d=5;goRoom('hunt')}});await w(1500);await all(()=>{me.inv=now()+999;me.picks=0;me.vr={1:2,2:0};me.bl={edge:1,fox:me.r==='guard'?3:1};tally.rooms=5;stash()});
  const same=async n=>{const L=await Promise.all(P.map((p,i)=>p&&see(i)).filter(Boolean));return L.length===n&&L.every(z=>z.in&&z.ep===L[0].ep&&z.k===L[0].k&&z.oth===n-1)&&L.filter(z=>z.lead).length===1&&L};
  let g=(await see(1)).ep;await reopen(1,'#abcde');await cont(1);await inGame(1);let L=await till(()=>same(3),20000);q=await see(1);ok('닫았다 돌아오면 같은 방, 축복 그대로',!!L&&q.ep===g&&q.bl.fox===3&&q.vr[1]===2&&q.d===6&&!q.picks,q);
  await reopen(1,'#abcde');await all(()=>{if(me.in&&leads())win(now())});await w(500);await all(()=>{if(me.in&&leads())goRoom('wave')});await w(500);await P[1].evaluate(()=>{$('play').click();$('card').requestSubmit()});await till(()=>same(3));q=await see(1);ok('없는 사이 다음 방으로 갔으면 못 받은 축복까지, 새로 시작을 눌러도 이어짐',q.d===7&&q.bl.fox===3&&q.picks===1,q);
  /* 모두 나갔다가 한 명씩 */
  await w(3500);g=(await see(0)).ep;const sd=(await see(0)).seed;await Promise.all([0,1,2].map(i=>P[i].goto('about:blank')));await w(1500);await Promise.all([0,1,2].map(i=>P[i].goto(`http://127.0.0.1:${PORT+1}/#abcde`)));await w(500);
  await cont(2);await inGame(2);q=await see(2);ok('모두 나가도 첫 사람이 판을 되살림',q.seed===sd&&q.d===7&&q.n===1,q);await cont(0);await inGame(0);await cont(1);await inGame(1);L=await till(()=>same(3),30000);ok('나머지도 자기 축복을 가진 채 모임',!!L&&L.every(z=>z.seed===sd&&z.d===7)&&L[1].bl.fox===3,L&&L.map(z=>[z.d,z.n,z.bl.fox,z.picks]));
  /* 한꺼번에 누르기 */
  await w(3500);await Promise.all([0,1,2].map(i=>P[i].goto('about:blank')));await w(1000);await Promise.all([0,1,2].map(i=>P[i].goto(`http://127.0.0.1:${PORT+1}/#abcde`)));await w(500);await Promise.all([0,1,2].map(i=>cont(i)));L=await till(()=>same(3),40000);ok('셋이 한꺼번에 눌러도 한 판으로',!!L&&L.every(z=>z.seed===sd&&z.d===7)&&L[1].bl.fox===3,L?L.map(z=>[z.ep,z.d,z.n]):await Promise.all([0,1,2].map(see)));
  /* 멀티 다시 켜기 */
  await all(()=>{if(leads())enterRoom([R.ep+1,...tellRoom().slice(1,7),1],true)});await w(4000);g=(await see(0)).ep;for(const i of[0,1])await kill(i);await w(3000);ok('한 명이 서 있으면 그대로',(await see(2)).ep===g);await kill(0);await kill(1);await kill(2);L=await till(async()=>{const z=await same(3);return z&&z[0].ep===g+1&&z},15000);ok('셋 다 쓰러지면 함께 다시',!!L&&L.every(z=>z.d===7&&z.fl===0&&z.hp>60),L?L.map(z=>[z.ep,z.d,z.fl,z.hp]):await see(0));
  /* 끊긴 채 혼자 다시 켠 친구 */
  await all(()=>{if(leads())enterRoom([R.ep+1,...tellRoom().slice(1,7),1],true)});await w(1500);await all(()=>{me.inv=now()+999});const j=(await Promise.all([0,1,2].map(see))).findIndex(z=>!z.lead);await P[j].evaluate(()=>{NET.peer.destroy();for(const id of[...S.others.keys()])gone(id);relight()});L=await till(async()=>{const z=await same(3);return z&&z.every(q=>q.fl===1)&&z},25000);ok('끊긴 친구가 혼자 다시 켜도 모두의 다시 켜기는 그대로',!!L,L?L.map(z=>[z.ep,z.fl]):await Promise.all([0,1,2].map(see)));
  /* 없는 사이 판이 끝남 */
  await w(3300);await reopen(1,'#abcde');await till(async()=>(await all(()=>me.in&&leads())).some(Boolean));await all(()=>{if(me.in){me.inv=0;me.hp=0;me.down=60}});await all(()=>{if(me.in&&leads())goRoom('camp',1)});await w(800);const l=await P[1].evaluate(()=>save.light);await cont(1);await inGame(1);await till(()=>same(3));q=await see(1);ok('없는 사이 판이 끝났으면 결과와 빛조각',q.k==='camp'&&q.end&&await P[1].evaluate(()=>save.light)>l&&!await P[1].evaluate(()=>localStorage.dbs_run),[l,q.k,q.end]);
  /* 혼자 먼저 방을 되살린 뒤에 친구들의 '끝난 판'을 들어도 따라가요 */
  ok('되살린 방보다 친구들의 끝난 판이 먼저',await P[1].evaluate(()=>{const v=[R.ep+1,77,0,'camp',3,1,0,0];const o=[...S.others.values()][0],k=[R.seed,R.k,R.d,me.down];Object.assign(R,{seed:77,k:'hunt',d:3});me.down=0;R.woke=0;const a=lostAlone(v);R.woke=1;const b=lostAlone(v);[R.seed,R.k,R.d,me.down]=k;R.woke=0;return a&&!b}));
  /* 큰 나무에 있던 새 친구 */
  await P[2].evaluate(()=>{const z={k:'hunt',r:'bard',d:3,seed:555,ep:3,code:'abcde',bl:{edge:3},tally:{rooms:2}};frozen=true;localStorage.dbs_run=JSON.stringify(z)});await reopen(2,'#abcde');await cont(2);L=await till(async()=>{const z=await same(3);return z&&z[0].seed===555&&z},25000);ok('친구가 큰 나무에 있으면 함께 데려감',!!L&&L[0].picks>=2&&L[2].bl.edge===3,L&&L.map(z=>[z.d,z.picks]));
  console.log(bad?bad+'개 실패':'모두 OK');await b.close();process.exit(bad?1:0)});
