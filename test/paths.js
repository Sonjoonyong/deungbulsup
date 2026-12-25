// 길과 합치기 시험: 브라우저 없이 셋을 이어 놓고 큰 축복과 합친 축복이 모두의 화면에서 맞게 일어나는지 봐요: node paths.js [이름]
const stage=require('./stage'),only=process.argv[2];let now=5000,bad=0;
const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)};
const team=['guard','hunter','herb'],Q=[];
const W=team.map((r,i)=>{const w=stage();w.join({r,name:'P'+i,c:i});return w});
W.forEach((w,i)=>{w.win.__send=s=>Q.push([now+50,i,s]);w.run(`draw=drawTitle=warmTick=()=>{};CURVE.rough.dmg=[0,0,0,0,0,0];EASE.hit.fill(1);EASE.mob.fill(1);EASE.boss.fill(1);NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));save.n.run=1;save.n.t_pro=1;window.__hear=s=>hear(JSON.parse(s))`)});
const go=(s,each)=>{for(let k=s*50;k>0;k--){now+=20;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();W.forEach((w,j)=>j!==i&&w.win.__hear(s))}each?.();for(const w of W)w.step(20)}};
const all=s=>W.map(w=>w.run(s)),on=(i,s)=>W[i].run(s);
/* 방 하나를 열고, 가만히 선 적만 둬요. ways=사람마다 가진 길, bl=사람마다 가진 축복 */
const room=(ways,bl=[],foes=[[1400,'shroom',9000]],k='hunt',d=20)=>{const ep=Math.max(...all('R.ep'))+1;all(`tally.got=0;me.picks=0;0`);W.forEach((w,i)=>{w.run(`enterRoom([${ep},777,${d},'${k}',3,0,0,1],${i===0});0`)});F0=foes;
  W.forEach((w,i)=>w.run(`clearBless();me.vr={1:0,2:0};me.picks=0;me.pw=${JSON.stringify(Object.fromEntries((ways[i]||[]).map(k=>[k,1])))};me.bl=${JSON.stringify(Object.fromEntries((bl[i]||[]).map(k=>[k,1])))};me.hp=maxHp(me);me.ult=0;me.inv=0;me.sh=0;me.cheer=0;me.cd=[0,0,0];me.hurtT=now();S.crewless=1;for(const p of plats)p.y=-9999;mobs.length=0;${foes.map(([x,k,hp],j)=>`{const q=addMob(${j+1},'${k}',${x});q.max=${hp};q.next=1e9;q.awake=true;q.hid=false}`).join('')}0`));go(.3,still)};
let F0=[];const still=()=>all(`for(const q of mobs){q.next=1e9;q.x=${JSON.stringify(F0.map(f=>f[0]))}[q.id-1]??q.x;q.vx=0;if(!MOBS[q.k].fly)q.y=ground(q.x)}0`);
const at=(...X)=>{X.forEach((x,i)=>on(i,`me.x=${x};me.y=ground(${x});me.vx=me.vy=0;me.on=null;me.g=true;me.inv=0;me.rollT=0;me.dash=0;me.f=1;0`));go(.2,still)};
const hp=(i=0,w=1)=>on(w,`mobHp(mobs[${i}])`),hit=(i=1,n=1,q=0)=>{for(let j=0;j<n;j++){on(i,`{const z=foes().find(z=>z.d===mobs[${q}]);if(z)wound(z,10,me,0,0,me.x)}0`);go(.2,still)}},T={};
/* 고르기 */
T.pick=()=>{const ep=Math.max(...all('R.ep'))+1,open=d=>W.forEach((w,i)=>w.run(`enterRoom([${Math.max(...all('R.ep'))+1},4242,${d},'chief',3,0,0,1],${i===0});me.picks=0;me.vr={1:0,2:0};me.rel=Object.fromEntries(REL_KEYS.slice(0,7).map(k=>[k,1]));0`)),clear=()=>{for(let i=0;i<5;i++){all(`for(const q of mobs){q.mine=q.max}0`);go(1)}go(1.5)};
  open(4);clear();ok('첫 지역 우두머리는 보통 축복 둘',all('pwDue()').join()==='0,0,0'&&all('me.picks').every(v=>v>=2),all('me.picks').join());
  W.forEach(w=>w.run('clearBless();me.picks=0;0'));open(12);ok('이기기 전에는 없음',all('pwDue()').join()==='0,0,0');clear();ok('이기면 하나',all('pwDue()').join()==='1,1,1');ok('고르는 화면',all(`$('bless').hidden`).every(v=>!v),on(0,`$('blessN').textContent+' / '+$('blessL').textContent`));
  const L=all('pwOffers().join()');ok('사람마다 다른 셋',new Set(L).size===3,L.join(' | '));on(0,'takeBless(0)');go(.3);ok('친구가 고른 길이 보임',on(1,`Object.keys([...S.others.values()].find(o=>o.name==='P0').pw).length`)===1);
  const main=on(0,'pwRoads()[0]');ok('먼 갈래는 안 나옴',on(0,`(()=>{save.n.run=5;for(let i=0;i<200;i++){if(offer().some(k=>kin(k)===pwMain().far))return 0}return 1})()`)===1);ok('가까운 갈래는 4단계까지',on(0,`(()=>{const k=Object.keys(BLESS).find(k=>kin(k)===pwMain().near&&BLESS[k].m===3);return capOf(k)})()`)===4);
  on(2,'for(let i=0;i<9;i++)takePath(i%2)');ok('한 번에 하나만',on(2,'Object.keys(me.pw).length')===1||on(2,'pwDue()')===0);
  let two=1;for(let n=0;n<40;n++){on(0,`me.pw={};me.pwOffer=null;R.d=60;R.clear=1;R.k='hunt';let g=[];0`);let seen=[];for(let i=0;i<7;i++){const o=on(0,'pwOffers().length');if(o<2)two=0;on(0,'takePath(Math.random()*2|0)')}seen=on(0,'Object.keys(me.pw)');if(seen.length!==7||on(0,'cleanPaths(Object.keys(me.pw)).length')!==7)two=0}
  ok('일곱 번 모두 둘 넘게 골라요',two===1,on(0,'pathNames().join()'));ok('마지막까지 고르면 끝',on(0,'pwDue()')===0);
  ok('저장 값 걸러 읽기',on(0,`JSON.stringify(cleanPaths(['fire0','fire1a','fire1b','없음','ice1a','__proto__','bolt0','dark0']))`)==='["fire0","fire1a","bolt0"]');
  {const v=on(0,`(()=>{const x=JSON.parse(JSON.stringify(extras(0))),a=pathNames().join();me.pw={};putExtras(Object.fromEntries(Object.keys(RUNKEEP).map(k=>[k,RUNKEEP[k].clean(x[k])])));return[a,pathNames().join()]})()`);ok('저장했다 꺼내도 그대로',v[0]&&v[0]===v[1])}
  on(0,`Object.assign(R,{k:'halt',clear:1,d:12});me.pw={};0`);ok('모닥불에서는 미리 주지 않음',on(0,'pwDue()')===0);on(0,'menu(true)');on(0,'menu(false)');ok('오늘의 숲은 첫 우두머리부터',on(0,`(()=>{const s=R.seed;Object.assign(R,{k:'hunt',clear:1,d:4,seed:DAY0+today()});const v=pwDue();R.seed=s;return v})()`)===1);
  on(0,`R.k='hunt';R.d=12;R.clear=0;0`)};
T.fire=()=>{room([[],['fire0','fire1b'],[]]);at(300,1330,2200);hit(1,9);ok('불씨가 쌓임',on(1,'Math.floor(mobs[0].ember.n)')===8,on(1,'mobs[0].ember.n'));const a=hp();on(1,'cast(me,1)');go(.8,still);ok('터짐: 가득이면 1.5배',a-hp()>=140,a-hp());ok('터지면 비워짐',on(1,'mobs[0].ember.n')<2);ok('친구 화면의 체력도 같음',hp(0,0)===hp());
  room([[],['fire0','firez','fire2a','fire2b'],[]]);at(1300,1330,2200);hit(1,6);on(1,'me.cd=[0,now()+9,now()+9]');const b=hp(),c=on(1,'me.cd[1]-now()');on(0,'cast(me,1)');go(.7,still);ok('마른 숲: 친구의 기술에도 터짐',b-hp()>=60,b-hp());ok('쿨타임이 줄어듦',c-on(1,'me.cd[1]-now()')>1.8);const d=hp();go(1.2,still);ok('불꽃 웅덩이',d-hp()>=18,d-hp());
  room([[],['fire0','fire1a'],[]],[],[[1400,'shroom',60],[1500,'shroom',9000]]);at(300,1330,2200);on(1,'mobs[0].ember={n:4,till:now()+4};mobs[0].mine=60;0');go(.3,still);ok('번지는 불',on(1,'mobs.find(q=>q.id===2).ember?.n')===4)};
T.ice=()=>{room([[],['ice0','ice1b','ice2a'],[]],[],[[1400,'shroom',9000],[1470,'shroom',9000]]);at(1200,1330,2200);hit(1,2);go(.2,still);ok('느려짐이 모두에게',all('(mobs[0].slow||0)>now()').every(Boolean));hit(1,5);go(.1,still);ok('얼어붙음이 모두에게',all('mobs[0].stun>now()').every(Boolean));ok('얼음 껍질: 곁의 아군도',on(0,'me.sh')>=16&&on(2,'me.sh')===0,all('me.sh').join());ok('긴 겨울: 옆 적에게',on(1,'mobs[1].frost?.n')>=3);
  room([[],['ice0','ice1a'],[]]);at(300,1330,2200);on(1,'pwShout("ice",1,14)');const a=hp();on(1,'cast(me,2)');go(.35,still);ok('깨지는 얼음',a-hp()>=52,a-hp());
  room([[],['ice0','icez'],[]],[],[[1400,'shroom',9000],[1900,'shroom',9000]]);at(300,1330,2200);on(1,'me.ult=100;cast(me,4)');go(.3,still);ok('한겨울',on(0,'mobs.every(q=>q.stun>now())'));
  room([[],['ice0'],[]],[],[[1400,'oldroot',9000]]);at(300,1300,2200);on(0,'mobs[0].grit=0');on(1,'pwShout("ice",1,14)');go(.3,still);ok('보스는 틈이 벌어짐',on(0,'mobs[0].grit')>5&&on(0,'mobs[0].stun')<on(0,'now()'),on(0,'mobs[0].grit'))};
T.bolt=()=>{room([[],['bolt0','bolt1a'],[]]);at(300,1330,2200);on(1,'me.volt=100');let a=hp();hit(1);ok('모이는 번개: 혼자면 네 번',a-hp()>=96+8,a-hp());ok('비워짐',on(1,'me.volt')<50);
  room([[],['bolt0','bolt1b'],[]],[],[[1400,'shroom',9000],[1500,'shroom',9000],[1600,'shroom',9000]]);at(1300,1330,1360);on(1,'me.volt=100');all('me.cd=[0,now()+9,now()+9]');const c=on(0,'me.cd[1]');a=[hp(1),hp(2)];hit(1);go(.2,still);ok('이어 주는 번개: 셋에게, 아군마다 세짐',a[0]-hp(1)>=35&&a[1]-hp(2)>=35,[a[0]-hp(1),a[1]-hp(2)].join());ok('아군 쿨타임',c-on(0,'me.cd[1]')>=.45);
  room([[],['bolt0','bolt2b'],[]]);at(300,700,2200);on(1,'me.volt=0;roll()');ok('구르면 모임',on(1,'me.volt')>=45);on(1,'me.volt=0;me.vx=290;K.r=1');go(2,()=>on(1,'me.x=700;K.r=1'));ok('달리면 모임',on(1,'me.volt')>40,on(1,'me.volt'));on(1,'K.r=0');
  room([[],['bolt0','boltz'],[]]);at(300,1330,2200);on(1,'me.volt=100;me.voltN=3');a=hp();hit(1);go(.5,still);ok('폭풍의 눈',a-hp()>=78+24&&on(0,'mobs[0].stun')>0,a-hp())};
T.rock=()=>{room([[],['rock0','rock1b','rock2b'],[]]);at(1290,1330,2200);on(1,'hurt(me,30,mobs[0])');ok('힘이 쌓임',on(1,'me.force')>=20,on(1,'me.force'));on(1,'me.force=80');let a=hp();on(1,'cast(me,1)');go(.15,still);ok('터뜨림: 가득이면 1.5배',a-hp()>=130,a-hp());ok('기절이 모두에게',all('mobs[0].stun>now()').every(Boolean));ok('나누는 산',on(0,'me.sh')>=30,on(0,'me.sh'));
  room([[],['rock0','rock2a','rock1a'],[]]);at(300,1330,2200);on(1,'me.castT=now()');const h=on(1,'me.hp');on(1,'hurt(me,30,mobs[0])');ok('맞서기',on(1,'me.hp')===h&&on(1,'me.force')===80);on(1,'me.inv=0;me.castT=0;hurt(me,40,mobs[0])');ok('버티는 산',h-on(1,'me.hp')===30,h-on(1,'me.hp'));
  room([[],['rock0','rockz'],[]]);at(300,1330,2200);on(1,'me.force=60;me.hp=5;hurt(me,40,mobs[0])');ok('꺼지지 않는 산',on(1,'me.down')===0&&on(1,'me.hp')>5);on(1,'me.inv=0;me.force=60;me.hp=5;hurt(me,40,mobs[0])');ok('30초 안에는 한 번',on(1,'me.down')>0);
  room([[],['rock0'],[]]);at(300,900,2200);on(1,'me.hurtT=now()-9;R.at=now()-20');go(.3,still);ok('쉬면 보호막',on(1,'me.sh')>=22)};
T.leaf=()=>{room([[],['leaf0','leaf1a','leaf2a'],[]]);at(1300,1200,2200);on(0,'me.hp=50');on(1,'cast(me,1)');go(.3,still);ok('꽃이 모두에게',all('pwLeft.flowers.length').join()==='1,1,1');at(1200,1200,2200);const h=on(0,'me.hp');go(2,still);ok('곁의 아군이 회복',on(0,'me.hp')-h>=7,on(0,'me.hp')-h);
  at(300,1560,2200);on(1,'me.cd=[0,0,0];cast(me,2)');let a=hp();go(1.6,still);ok('덩굴 울타리',a-hp()>=14,a-hp());for(let i=0;i<3;i++){on(1,'me.cd=[0,0,0];cast(me,1)');go(.5,still)}ok('세 송이까지',on(0,'pwLeft.flowers.length')===3);
  room([[],['leaf0','leaf1b','leaf2b'],[]]);at(1320,1300,2200);on(1,'cast(me,1)');go(.3,still);at(1320,1300,2200);ok('꽃가루 바람: 누구나',on(0,'(1+pwAdd(me,mobs[0]))')>1.1&&on(2,'(1+pwAdd(me,mobs[0]))')===1);on(0,'me.hp=0;me.down=12');at(1320,2000,2200);go(2,still);ok('이슬 꽃: 빨리 일어남',on(0,'me.down')<7,on(0,'me.down'));
  room([[],['leaf0','leafz'],[]]);at(1300,1330,2200);on(1,'cast(me,1)');go(.4,still);on(0,'me.hp=40');a=hp();on(1,'me.ult=100;cast(me,4)');go(.2,still);ok('만개',a-hp()>=62&&on(0,'me.hp')>=62,[a-hp(),on(0,'me.hp')].join())};
T.dark=()=>{room([[],['dark0','dark1a','dark2a'],[]]);at(300,1300,2200);on(1,'K.r=1;roll()');go(.1,still);on(1,'K.r=0');ok('그림자가 모두에게',all('pwLeft.shades.length').join()==='1,1,1');on(1,'me.dash=0;me.x=1500;me.y=ground(1500)');go(.1,still);ok('앞뒤로 베기',on(1,'(1+pwAdd(me,mobs[0]))')===1.3);let a=hp();hit(1);ok('그림자도 벰',a-hp()>=16,a-hp());ok('미끼',on(0,'!!pwDecoy(mobs[0])'));go(3,still);ok('3초 뒤 사라짐',all('pwLeft.shades.length').join()==='0,0,0');
  room([[],['dark0','dark1b','dark2b','darkz'],[]]);at(300,1300,2200);on(1,'roll()');go(.5,still);a=hp();on(1,'cast(me,1)');go(.05,still);ok('그림자 군무',a-hp()>=42,a-hp());at(300,1800,2200);on(1,'roll()');go(.2,still);ok('자리 바꾸기',Math.abs(on(1,'me.x')-1300)<30&&Math.abs(on(0,'pwLeft.shades[0].x')-1800)<30,on(1,'me.x')+' '+on(0,'pwLeft.shades[0]?.x'));at(300,2300,2200);on(1,'pwLeft.shades[0].x=1400;pwLeft.shades[0].y=ground(1400);0');a=hp();go(3,still);ok('터지는 그림자',a-hp()>=38,a-hp())};
/* 합치기 */
T.melt=()=>{room([[],[],[]]);on(1,`me.bl={edge:3,haste:3,burn:3,spark:3,fox:2,bind:2,crit:3,xStorm:1};R.clear=1;0`);ok('녹일 수 있는 것',on(1,'meltable().sort().join()')==='burn,edge,haste',on(1,'meltable().join()'));ok('다 키우지 않으면 안 됨',on(1,`melt('fox','edge')`)===false);
  ok('힌트만 보임',on(1,`(()=>{save.n={run:5};showMelt();meltTap(0);meltTap(2);return $('cards').textContent})()`).includes('힌트'),on(1,`$('cards').textContent`).slice(-60));ok('녹임',on(1,`melt('edge','burn')`)===true&&on(1,'me.bl.mix01')===1&&on(1,'me.bl.edge')===undefined);ok('공명이 남음',on(1,`kinSum('공격')`)===8&&on(1,`kinSum('불꽃')`)===5,on(1,`kinSum('공격')`)+' '+on(1,`kinSum('불꽃')`));ok('다시 안 나옴',on(1,`(()=>{for(let i=0;i<200;i++)if(offer().some(k=>k==='edge'||k==='burn'))return 0;return 1})()`)===1);ok('다음엔 이름이 보임',on(1,`seenMix('mix01')`));
  {const v=on(1,`(()=>{const z=cleanRun(JSON.parse(JSON.stringify(snapRun())));return[z.bl.mix01,z.x.melt.g.join(),z.bl.haste]})()`);ok('저장',v[0]===1&&v[1]==='edge,burn'&&v[2]===3,v.join())}
  ok('세 번까지',on(1,`(()=>{me.gone=['a','b','c','d','e','f'];const v=meltReady();me.gone=[];return v})()`)===false);on(1,`$('meltB').onclick();$('blessB').onclick();0`);const n=on(1,'Object.keys(MIXES).length');ok('열다섯 가지',n===15&&on(1,`Object.keys(MIXES).every(id=>BLESS['mix'+id].d().length>9)`));on(1,'R.clear=0;0')};
const one=(id,f,foes)=>{room([[],[],[]],[[],['mix'+id],[]],foes);f()};
T.mix=()=>{let a;const mul=()=>on(1,'1+mixAdd(me,mobs[0],0)');
  one('00',()=>{at(300,1330,2200);hit(1,8);ok('겹친 칼날',mul()>1.3,mul());ok('다른 적이면 처음부터',on(1,'1+mixAdd(me,{by:new Map,k:"moss"},0)')===1)});
  one('01',()=>{at(300,1330,2200);a=hp();hit(1,7);ok('터지는 칼끝',a-hp()>=7*8+46,a-hp())});
  one('02',()=>{at(300,1330,2200);on(1,'mobs[0].mine=mobs[0].max*.9');hit(1);go(.2,still);ok('사냥하는 덩굴',all('mobs[0].dead>0').every(Boolean))});
  one('03',()=>{at(300,1330,2200);ok('피로 벼린 날',mul()>1.3&&on(1,'(()=>{me.hp=50;return 1+mixAdd(me,mobs[0],0)})()')===1)});
  one('04',()=>{at(300,900,2200);on(1,'cast(me,1);me.cd[0]=now()+1');go(.4,still);ok('숨 돌릴 틈',on(1,'me.cd[0]-now()')<.3,on(1,'me.cd[0]-now()'))});
  one('11',()=>{at(300,1330,2200);a=hp();go(1.1,still);ok('타는 공기',a-hp()>=16,a-hp())});
  one('12',()=>{at(300,1330,2200);a=hp();on(1,'hurt(me,20,mobs[0])');go(.1,still);ok('가시 불꽃',a-hp()===on(1,'pwN(MIX.spikeN)'),a-hp())});
  one('13',()=>{at(300,1330,2200);a=hp();on(1,'me.hp=3;hurt(me,60,mobs[0])');ok('쓰러짐',on(1,'me.down')>0);go(2,still);ok('불새',on(1,'me.down')===0&&a-hp()>=85,a-hp());on(1,'me.inv=0;me.hp=3;hurt(me,60,mobs[0])');go(2,still);ok('지역마다 한 번',on(1,'me.down')>0)});
  one('14',()=>{at(300,1330,2200);a=hp();on(1,'K.jp=true;K.j=1');go(.3,still);on(1,'K.j=0');ok('불꽃 날개',a-hp()>=22,a-hp())});
  one('22',()=>{at(300,1300,2200);go(1.6,still);ok('깊은 덤불',on(1,'mixTake(me,10)')===6);ok('느려짐',on(0,'(mobs[0].slow||0)>now()'))});
  one('23',()=>{at(1000,1100,2200);all('me.hp=40');on(1,'heal(me,40)');go(1,still);ok('뿌리 그물',on(0,'me.hp')>=57&&on(2,'me.hp')<57,all('me.hp').join())});
  one('24',()=>{at(300,1340,2200);on(1,'me.f=1;roll()');go(.4,still);ok('넝쿨 그네',on(0,'mobs[0].root>now()'))});
  one('33',()=>{at(1200,1250,2200);on(0,'me.hp=60');a=hp();on(1,'heal(me,50)');go(.4,still);ok('둘째 심장',on(0,'me.hp')>=76&&a-hp()>=36,on(0,'me.hp')+' '+(a-hp()))});
  one('34',()=>{at(800,700,2200);on(0,'me.hp=60');on(1,'K.r=1');go(.6,()=>on(1,'K.r=1'));on(1,'K.r=0');go(.2,still);ok('봄바람',on(0,'me.hp')>=70,on(0,'me.hp'))});
  one('44',()=>{at(300,1200,2200);a=hp();on(1,'me.f=1;cast(me,1)');go(2,still);ok('회오리',a-hp()>=20&&on(0,'1')===1,a-hp())})};
go(1);for(const k in T)if(!only||k===only){try{T[k]()}catch(e){bad++;console.log('FAIL',k,e.stack.split('\n').slice(0,3).join(' | '))}}
const errs=W.flatMap(w=>w.errs);for(const e of errs.slice(0,5)){bad++;console.log('ERR',(e.stack||e).toString().split('\n').slice(0,3).join(' | '))}
console.log(bad?`${bad}개 FAIL`:'모두 OK');process.exit(bad?1:0);
