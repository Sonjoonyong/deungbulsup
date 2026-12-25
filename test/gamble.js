// 내기: 확률, 이기고 질 때, 한 번 더 걸기, 도깨비 내기판, 솜씨 내기, 껐다 켜도 같은 결과: node gamble.js [캡처 폴더]
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x===''?'':JSON.stringify(x))},dir=process.argv[2];
require('./page.js')(async p=>{
  p.on('pageerror',e=>ok('오류 없음',false,e.message));const w=ms=>p.waitForTimeout(ms),shot=n=>dir&&p.screenshot({path:`${dir}/${n}.png`});
  /* 다음 결과를 정해 두는 도구예요. 새로 고치면 사라져서 방을 열 때마다 다시 넣어요 */
  const tools=()=>{window.__rig=win=>{for(let s=1;;s++){me.luck=s;const v=luckNext()<betP();if(v===win){me.luck=s;return}}};window.__win=()=>{win(now());for(const q of mobs)q.dead=q.gone=1}};
  const room=async(k,d,f='')=>{await p.evaluate(tools);return p.evaluate(([k,d,f])=>{if(tale)stopTale();save.n.t_pro=1;save.n.run=5;tipped=TIPS.map(q=>q.k);me.pot=me.offer=me.bet=me.dare=null;me.oath=0;toss=null;if(camp())goRoom('hunt');R.d=d-1;goRoom(k);bot=null;window.__solo=1;me.vr={1:0,2:0};me.picks=0;me.deals=null;me.bl={edge:1};me.inv=now()+999;eval(f)},[k,d,f])};
  await p.evaluate(tools);
  let q=await p.evaluate(()=>{me.luck=7;let a=0;for(let i=0;i<20000;i++)a+=luckNext()<.5;let b=0;for(let s=1;s<20000;s++){me.luck=s*99991;b+=luckNext()<.5}return[a/20000,b/20000]});ok('반반의 확률',q.every(v=>Math.abs(v-.5)<.012),q);
  q=await p.evaluate(()=>{me.bl={};let n=0;for(let i=0;i<300;i++)if(offer().some(k=>BLESS[k].g==='금빛'))n++;return n});ok('금빛 축복은 보통 카드에 나오지 않음',!q);
  await room('hunt',5);await p.evaluate(()=>{__win();me.oath=''});await w(1500);q=await p.evaluate(()=>[me.picks,$('cards').children.length,$('cards').lastChild.className,$('cards').lastChild.textContent]);ok('축복을 고를 때 내기 한 줄이 함께',q[0]===1&&q[1]===4&&q[2]==='bet'&&q[3].includes('50%'),q);await w(500);await shot('pick');
  /* 이기기 → 한 번 더 → 챙기기 */
  const first=await p.evaluate(()=>{__rig(true);const k=me.bet.k;takeBless(3);return k});await w(500);await shot('toss');q=await p.evaluate(()=>[!!toss,choosing(),me.picks]);ok('동전이 도는 동안 기다림',q[0]&&q[1]&&!q[2],q);await w(750);await shot('won');await w(900);await shot('pot');
  q=await p.evaluate(()=>[me.pot?.map(q=>q.k),$('cards').children.length,me.bl]);ok('이기면 챙길지 물어봄',q[0]?.[0]===first&&q[1]===2&&!q[2][first],q);
  await p.evaluate(()=>{__rig(true);takeBless(1)});await w(2300);q=await p.evaluate(()=>{const L=me.pot.map(q=>q.k);takeBless(0);return[L,me.bl,me.pot,choosing()]});ok('한 번 더 이기면 둘을 함께',q[0].length===2&&q[0].every(k=>q[1][k]===1)&&!q[2]&&!q[3],q);
  /* 지기 */
  await p.evaluate(()=>{me.picks=1;__rig(false);askBless();takeBless(3)});await w(1250);await shot('lost');await w(1100);q=await p.evaluate(()=>[me.picks,me.pot,Object.keys(me.bl).length,tally.lost,$('bless').hidden]);ok('지면 이번 축복이 없음',q[0]===0&&!q[1]&&q[2]===3&&q[3]===1&&q[4],q);
  await p.evaluate(()=>{me.picks=1;__rig(true);askBless();takeBless(3)});await w(2300);await p.evaluate(()=>{__rig(false);takeBless(1)});await w(2300);q=await p.evaluate(()=>[me.pot,Object.keys(me.bl).length]);ok('더 걸다 지면 쌓은 것만 잃음',!q[0]&&q[1]===3,q);
  q=await p.evaluate(()=>{me.bl={edge:1};for(const k of GOLD)me.bl[k]=1;me.bet=null;const a=betNow();me.bl.edge=3;me.bet=null;return[a,betNow()]});ok('금빛을 다 모으면 가진 축복을 끝까지, 그것도 없으면 내기도 없음',q[0].k==='edge'&&q[0].n===2&&!q[1],q);
  /* 껐다 켜도 같은 결과 */
  for(const win of[true,false]){await room('hunt',5);await p.evaluate(()=>__win());await w(1500);const a=await p.evaluate(win=>{__rig(win);stash();return[me.luck,me.bet.k,me.offer]},win);
    await p.reload();await w(400);await p.evaluate(()=>{$('skip').click();$('cont').click()});await w(1900);await p.evaluate(()=>{bot=null;window.__solo=1});let z=await p.evaluate(()=>[me.luck,me.bet?.k,me.offer]);ok('껐다 켜도 카드와 운이 그대로',JSON.stringify(a)===JSON.stringify(z),[a,z]);
    await p.evaluate(()=>{takeBless(3);dispatchEvent=()=>{}});await p.reload();await w(400);await p.evaluate(()=>{$('skip').click();$('cont').click()});await w(1900);z=await p.evaluate(()=>[me.picks,me.pot?.[0].k]);ok(win?'이긴 순간 꺼도 이긴 그대로':'진 순간 꺼도 진 그대로',z[0]===0&&(win?z[1]===a[1]:!z[1]),z);
    await p.evaluate(tools)}
  /* 내기판 */
  await room('dice',6,'me.bl={burn:1,edge:3}');await w(1900);await shot('dice');q=await p.evaluate(()=>[me.deals,$('cards').lastChild.className]);ok('내기판의 네 가지',q[0]?.join()==='stake,coins,dare,watch'&&q[1]==='bet',q);
  await p.evaluate(()=>{__rig(true);takeBless(0)});await w(2300);ok('축복을 걸어 이기면 두 단계',await p.evaluate(()=>me.bl.burn===3&&!choosing()));
  await room('dice',6,'me.bl={burn:1}');await w(1900);await p.evaluate(()=>{__rig(false);takeBless(0)});await w(2300);ok('지면 한 단계 줄어듦',await p.evaluate(()=>!me.bl.burn));
  for(const v of[true,false]){await room('dice',6,'me.debt=0');await w(1900);await p.evaluate(v=>{__rig(v);takeBless(me.deals.indexOf('coins'))},v);await w(2300);ok('빛조각 '+v,await p.evaluate(()=>me.debt)===(v?-60:40))}
  /* 솜씨 내기 */
  const dare=async()=>{await room('dice',6,'me.cut=0');await w(1900);await p.evaluate(()=>{takeBless(me.deals.indexOf('dare'));goRoom('hunt')});await w(500)},hit=n=>p.evaluate(n=>{for(let i=0;i<n;i++){me.inv=0;me.hp=maxHp(me);hurt(me,20,alive()[0])}me.inv=now()+999},n);
  await dare();await hit(3);await w(200);await shot('dare');q=await p.evaluate(()=>[me.dare,$('goal').textContent]);ok('솜씨 내기 셈이 보임',q[0]?.n===3&&q[1].includes('3/3'),q);await p.evaluate(()=>__win());await w(400);ok('세 번까지만 맞고 이기면 금빛 축복',await p.evaluate(()=>!me.dare&&GOLD.some(k=>me.bl[k])&&!me.cut));
  await dare();await hit(4);q=await p.evaluate(()=>[me.dare,me.cut,readRun().dare,readRun().cut]);ok('네 번 맞으면 바로 지고 적어 둠',!q[0]&&q[1]===15&&!q[2]&&q[3]===15,q);
  await dare();await hit(2);await p.reload();await w(400);await p.evaluate(()=>{$('skip').click();$('cont').click()});await w(1500);q=await p.evaluate(()=>me.dare);ok('껐다 켜도 맞은 수가 그대로',q?.n>=2,q);
  /* 맹세 */
  await room('hunt',5,"me.hp=maxHp(me)");await p.evaluate(()=>{__win();me.oath='oBreath'});await w(1700);await shot('oath');q=await p.evaluate(()=>{const h=maxHp(me);takeBless(4);const o={h,after:maxHp(me),hp:me.hp,picks:me.picks,light:oathLight()};me.bl.oGlass=3;me.mh=extraHp();o.low=maxHp(me);for(const k of OATHS)me.bl[k]=BLESS[k].m;me.cut=300;me.mh=extraHp();o.min=maxHp(me);me.cut=0;return o});ok('맹세를 하면 체력이 줄고 빛조각이 늘어남',Math.abs(q.after-q.h*.6)<2&&q.hp<=q.after&&!q.picks&&q.light===1.05&&q.min===30,q);
  await room('hunt',5);await w(300);q=await p.evaluate(()=>{const T=alive()[0],F=()=>foes().find(z=>z.d===T);T.max=1e9;T.k='shroom';me.vx=0;const avg=bl=>{me.bl=bl;const m=T.mine;for(let i=0;i<600;i++)wound(F(),100,me);return(T.mine-m)/600},b=avg({}),o={};for(const k of['oGlass','oAlone','oBreath'])o[k]=+(avg({[k]:1})/b).toFixed(2);me.brink=now()+1;o.edge=+(avg({})/b).toFixed(2);me.brink=0;
    const took=bl=>{me.bl=bl;me.mh=0;me.down=0;me.inv=0;me.hp=maxHp(me);me.sh=0;hurt(me,50);return maxHp(me)-me.hp};o.hurry=took({oHurry:3});o.heavy=took({oHeavy:2});o.none=took({});me.hp=50;me.bl={oDry:2};heal(me,40);o.dry=me.hp;me.bl={oBlood:1};me.vr={1:0,2:0};me.cd=[0,0,0];me.hp=50;cast(me,1);o.blood=me.hp;me.bl={};let n=0;for(let i=0;i<400;i++)if(oathFor())n++;o.often=n/400;save.n.run=0;o.first=oathFor();save.n.run=5;return o});
  ok('맹세의 힘과 대가',Math.abs(q.oGlass-1.25)<.03&&Math.abs(q.oAlone-1.3)<.03&&Math.abs(q.oBreath-1.6)<.03&&Math.abs(q.edge-1.6)<.03&&q.hurry>q.none*1.2&&q.heavy<q.none*.7&&q.dry===66&&q.blood===44&&Math.abs(q.often-.5)<.1&&q.first===0,q);
  /* 금빛 축복의 힘 */
  await room('hunt',5);await w(300);q=await p.evaluate(()=>{const T=alive()[0],F=()=>foes().find(z=>z.d===T);T.max=1e9;T.k='shroom';const avg=bl=>{me.bl=bl;const m=T.mine;for(let i=0;i<2100;i++)wound(F(),100,me);return(T.mine-m)/2100};me.vx=0;me.hp=maxHp(me);const b=avg({}),o={};tally.lost=0;for(const k of['yDie','ySeven','yAsh','yClover'])o[k]=+(avg({[k]:1})/b).toFixed(2);tally.lost=9;o.ash9=+(avg({yAsh:1})/b).toFixed(2);me.hp=30;o.rope=+(avg({yRope:1})/b).toFixed(2);me.hp=maxHp(me);me.bl={yShell:1};let s=0;for(let i=0;i<600;i++){me.inv=0;me.down=0;me.hp=maxHp(me);hurt(me,20);if(me.hp===maxHp(me))s++}o.shell=s/600;me.bl={yFlame:1};let f=0;for(let i=0;i<60;i++){me.ult=100;cast(me,4);if(me.ult>=60)f++}o.flame=f/60;me.bl={};return o});
  ok('금빛 축복의 세기',Math.abs(q.yDie-1.3)<.06&&Math.abs(q.ySeven-1.36)<.06&&Math.abs(q.yAsh-1.12)<.03&&Math.abs(q.ash9-1.52)<.03&&Math.abs(q.rope-1.6)<.04&&Math.abs(q.yClover-1.15)<.03&&Math.abs(q.shell-.25)<.07&&Math.abs(q.flame-.5)<.25,q);
  console.log(bad?`실패 ${bad}개`:'모두 OK');process.exit(bad?1:0)},process.env.PHONE?{vp:{width:+process.env.PHONE.split('x')[0],height:+process.env.PHONE.split('x')[1]},touch:true}:{});
