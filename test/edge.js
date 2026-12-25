// 드문 상황: 하나씩 해 보고 맞으면 OK
require('./party')().then(async({b,P,join,all,w,snap})=>{
  let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)},same=L=>new Set(L.map(q=>q.ep+q.k)).size===1,lead=async()=>{const L=await snap();return P.findIndex((p,i)=>p&&L[P.slice(0,i).filter(Boolean).length].lead)};
  const go=(k,d)=>all(new Function(`if(leads()){R.d=${d-1};goRoom('${k}')}`)),brief=L=>L.map(q=>`${q.ep}${q.k}${q.lead?'*':''}`).join(' ');
  for(let i=0;i<4;i++){await join(i);await w(300)}await w(3500);let L=await snap();ok('넷이 한 숲에 모임',L.every(q=>q.oth===3)&&L.filter(q=>q.lead).length===1);
  // 1. 모두 한꺼번에 쓰러지기
  await go('hunt',3);await w(4000);await all(()=>{tally.dmg=100;me.inv=0;me.sh=0;me.hp=1;hurt(me,999)});await w(4000);L=await snap();const ends=await all(()=>[document.querySelector('#end').hidden,document.querySelector('#crew').children.length,me.down]);
  ok('모두 쓰러지면 다 같이 큰 나무로',same(L)&&L[0].k==='camp',brief(L));ok('결과 화면이 모두에게 나옴',ends.every(q=>!q[0]&&q[1]===4&&!q[2]),JSON.stringify(ends));await all(()=>{document.querySelector('#end').hidden=true});
  // 2. 동시에 둘이 나감 (길잡이 포함)
  await go('wave',2);await w(5000);let i=await lead(),j=P.findIndex((p,k)=>p&&k!==i);await Promise.all([P[i].close(),P[j].close()]);P[i]=P[j]=null;await w(6000);L=await snap();ok('길잡이와 한 명이 함께 나가도 이어짐',L.filter(q=>q.lead).length===1&&same(L)&&L.every(q=>q.k==='wave'),brief(L));
  // 3. 싸우는 중에 다시 들어오기
  await join(i);await w(7000);L=await snap();ok('싸우는 중에 들어와도 같은 방',L.length===3&&same(L)&&L.filter(q=>q.lead).length===1,brief(L));
  // 4. 축복을 고르지 않은 사람이 나감
  await w(2500);await all(()=>{R.wave=3;if(leads()){for(const q of mobs)q.mine=1e6;R.quiet=1}});await w(9000);let W=await all(()=>[R.clear,me.picks]);ok('방이 깨지고 모두 축복을 받음',W.every(q=>q[0]===1&&q[1]>0),JSON.stringify(W));
  await P[i].close();P[i]=null;await all(()=>{while(me.picks>0){me.offer=offer();takeBless(0)}const g=R.gates.at(-1);me.x=g.x;me.y=ground(g.x)});await w(9000);L=await snap();ok('축복을 안 고른 사람이 나가도 다음 방으로',L[0].k!=='wave'&&same(L),brief(L));
  // 5. 한 명이 딴짓: 셋 중 둘이 문 앞에 서면 9초 뒤 떠남
  await join(i);await w(5000);await all(()=>{R.clear||(leads()&&win(now()))});await w(2500);const e0=(await snap())[0].ep;const live=P.filter(Boolean);await Promise.all(live.slice(0,2).map(p=>p.evaluate(()=>{setInterval(()=>{if(window.__stop)return;me.deals=null;while(me.picks>0){me.offer=offer();takeBless(0)}const g=R.gates.at(-1);if(g&&R.clear&&!window.__stop){me.x=g.x;me.y=ground(g.x)}},200)})));await w(13500);L=await snap();ok('한 명이 안 와도 절반이 넘으면 떠남',L[0].ep>e0&&same(L),brief(L));await all(()=>{window.__stop=1});
  // 6. 길잡이가 다른 앱으로 (화면 숨김)
  await go('hunt',5);await w(4000);i=await lead();await P[i].evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await w(4500);const n=await lead();L=await snap();ok('길잡이가 화면을 숨기면 다른 사람이 이어받음',n!==i&&L.filter(q=>q.lead).length===1,brief(L));
  await P[i].evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});await w(3000);L=await snap();ok('돌아와도 길잡이는 하나',L.filter(q=>q.lead).length===1&&same(L),brief(L));
  // 7. 마지막 보스를 깨면 모두 이김
  await go('boss',12);await w(4500);await all(()=>{const q=mobs.find(q=>MOBS[q.k].boss);if(leads())q.mine=1e6;me.acted=1});await w(3000);W=await all(()=>R.clear);await w(9000);L=await snap();const f=await all(()=>[document.querySelector('#endT').textContent,save.wins]);ok('마지막 보스를 깨면 모두 이김',W.every(Boolean)&&same(L)&&L[0].k==='camp'&&f.every(q=>q[0].includes('돌아왔')&&q[1]===1),JSON.stringify(f));
  // 8. 뜻밖의 일: 제단을 깨우면 모두 축복을 하나 더, 금빛 통통이는 모두에게 빛조각, 장식은 친구 화면에도
  const surprise=ev=>all(new Function(`if(leads()){R.d=4;R.k='hunt';for(let s=1;;s++){R.seed=s;R.d=5;const e=eventFor();R.d=4;if(e==='${ev}')break}goRoom('hunt')}`));
  await surprise('altar');await w(3000);await all(()=>{me.picks=0;if(!leads()){me.x=altarX();me.y=ground(me.x);me.inv=now()+99}});await w(5500);let A=await all(()=>[R.ev,R.altar,alive().some(q=>q.el)]);ok('제단이 모두에게 깨어남',A.every(q=>q[0]==='altar'&&q[1]===1&&q[2]),JSON.stringify(A));
  await all(()=>{if(leads())for(const q of mobs)q.mine=1e6});await w(5000);A=await all(()=>[R.clear,me.picks,save.n.altar]);ok('제단 방을 이기면 축복 둘',A.every(q=>q[0]===1&&q[1]===2&&q[2]===1),JSON.stringify(A));
  await surprise('runner');await all(()=>{me.hat=3});await w(1500);await all(()=>{tally.bonus=0});await w(8000);A=await all(()=>{const q=mobs.find(q=>q.k==='goldy');me.acted=1;if(q&&leads())q.mine=1e6;return[!!q,[...S.others.values()].map(o=>o.hat).join('')]});await w(2500);const got=await all(()=>tally.bonus);ok('금빛 통통이와 장식이 모두에게 보임',A.every(q=>q[0]&&q[1]==='33')&&got.every(v=>v===20),JSON.stringify([A,got]));
  // 9. 혼자 남기
  // 길잡이가 아닌 사람이 쓴 기술 변형이 모두의 화면에서 똑같이 일어나요
  {await go('hunt',5);await w(2500);i=await lead();j=P.findIndex((p,k)=>p&&k!==i);await all(()=>{me.x=900;me.y=ground(900);me.inv=now()+99});
  const use1=async(r,id,v,see)=>{await P[j].evaluate(r=>{me.r=r;me.x=950;me.y=ground(950);me.inv=now()+99;me.acted=1},r);await all(()=>{for(const q of mobs){q.stun=q.root=q.prey=0;q.act=null}me.armor=me.cheer=me.chorus=0;fields.length=0});await P[i].evaluate(()=>{me.inv=now()+99;alive().slice(0,3).forEach((q,k)=>{q.x=1010+k*40;q.y=ground(q.x)})});await w(700);await P[j].evaluate(([id,v])=>{me.vr={1:0,2:0,[id]:v};me.cd=[0,0,0];cast(me,id)},[id,v]);await w(650);return(await all(see))};
  const F=[['bard',1,1,()=>alive().some(q=>q.stun>now())],['guard',2,1,()=>alive().some(q=>q.root>now())],['guard',1,2,()=>fields.some(q=>q.form==='wall')],['stone',2,2,()=>me.armor>now()],['hunter',2,2,()=>alive().some(q=>q.prey>now())],['herb',1,2,()=>fields.some(q=>q.form==='bud')],['bard',2,1,()=>me.chorus>now()],['shade',2,2,()=>me.hide>now()||[...S.others.values()].some(o=>o.hide>now())],['stone',1,1,()=>alive().some(q=>q.stun>now())],['bard',2,2,()=>me.cheer>now()||fields.some(q=>q.form==='stage')]],no=[];
  for(const[r,id,v,see]of F){const a=await use1(r,id,v,see);if(!a.every(Boolean))no.push(r+id+v+JSON.stringify(a))}ok('기술 변형이 모두에게 똑같이 보임',!no.length,no.join())}
  // 두 사람의 기술이 이어지고, 합동 궁극기와 떨어진 등불이 모두에게 같게 보여요
  {await go('hunt',5);await w(2500);const A=P.findIndex(Boolean),B=P.findIndex((p,k)=>p&&k>A);await all(()=>{me.x=900;me.y=ground(900);me.inv=now()+99;save.n.link=save.n.duet=0;tally.links=0});await P[A].evaluate(()=>{me.r='guard';me.acted=1});await P[B].evaluate(()=>{me.r='bard';me.acted=1});
  await all(()=>{if(leads())alive().slice(0,3).forEach((q,k)=>{q.x=960+k*50;q.y=ground(q.x);q.max=5000;q.next=now()+99});else alive().slice(0,3).forEach(q=>q.max=5000)});await w(600);
  await P[A].evaluate(()=>{me.vr={};me.cd=[0,0,0];cast(me,2)});await w(700);const m=await all(()=>alive().filter(q=>q.link?.till>now()).length);await P[B].evaluate(()=>{me.vr={};me.cd=[0,0,0];cast(me,2)});await w(900);const s=await all(()=>[me.sh>0,tally.links|0]);
  ok('두 사람의 기술이 이어짐',m.every(n=>n>0)&&s.every(q=>q[0])&&s.filter(q=>q[1]===1).length===2,JSON.stringify([m,s]));
  await P[A].evaluate(()=>{me.ult=100;cast(me,4)});await w(600);await P[B].evaluate(()=>{me.ult=100;cast(me,4)});await w(1700);const d=await all(()=>save.n.duet|0);ok('합동 궁극기가 모두에게 한 번',d.every(n=>n===1),d.join());
  await go('twin',6);await w(2500);await all(()=>{me.inv=now()+99});const T=P.filter(Boolean);for(const[k,p]of T.entries())await p.evaluate(k=>{const x=twinX()[k%2];setInterval(()=>{if(R.k==='twin'&&!R.clear){me.x=x;me.y=ground(x)}},50)},k);await w(6000);const l=await all(()=>R.lit.map(v=>+v.toFixed(1)));await w(11000);const c=await all(()=>[R.clear,me.picks>0]);ok('떨어진 등불을 나눠 밝힘',l.every(q=>q.every(v=>v>.2))&&c.every(q=>q[0]===1),JSON.stringify([l,c]))}
  // 끊겨서 혼자 쓰러진 사람이 돌아와도 모두의 판은 이어져요
  await go('hunt',4);await w(3000);i=await lead();j=P.findIndex((p,k)=>p&&k!==i);await P[j].evaluate(()=>{NET.peer.destroy();for(const id of[...S.others.keys()])gone(id);goRoom('camp',1)});await w(14000);L=await snap();ok('끊긴 사람이 혼자 져도 판이 이어짐',same(L)&&L[0].k==='hunt'&&L[0].d===4&&L.filter(q=>q.lead).length===1,brief(L));
  for(let k=0,left=P.filter(Boolean).length;k<4&&left>1;k++)if(P[k]){await P[k].close();P[k]=null;left--}await w(10000);const s=await all(()=>[S.others.size,!!bot,leads()]);ok('혼자 남으면 연습 친구가 옴',s[0][0]===0&&s[0][1]&&s[0][2],JSON.stringify(s));
  console.log(bad?`실패 ${bad}개`:'모두 OK');await b.close();process.exit(bad?1:0)});
