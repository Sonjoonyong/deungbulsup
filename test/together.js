// 여러 명이 자동으로 한 판을 끝까지: node together.js 4 [실력]. 게임 시간을 3배로 돌려요. TIER, GIFTS는 sim.js와 같고, PORT를 다르게 주면 여러 개를 한꺼번에 돌릴 수 있어요
process.env.FAST=1;const skill=+(process.argv[3]||.7),N=+(process.argv[2]||4),pilot=require('./pilot');
require('./party')().then(async({b,P,join,all,w})=>{
  for(let i=0;i<N;i++){await join(i);await w(400)}
  for(const p of P)await p.evaluate(({T,G})=>{save.deep=save.tier=T;if(G)for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();me.hp=maxHp(me);me.acted=1;draw=()=>{}},{T:+(process.env.TIER||0),G:!!process.env.GIFTS});
  await w(1500);for(const p of P){await p.evaluate(pilot,skill);await p.evaluate(()=>{window.__bad=0;const tk=tick;setInterval(()=>__pilot(),5)})}
  let ep=-1,last=Date.now(),t0=last,line='',pd=0,ran=0,falls=0,downed=[];
  const born=P.map(()=>0),log=[];let nextC=Date.now()+4000,off=0;
  for(;;){await w(700);
    /* CHAOS=1: 3~7초마다 아무나 연결을 끊거나, 화면을 새로 열거나, 잠깐 멈춰요 */
    if(process.env.CHAOS&&Date.now()>nextC){nextC=Date.now()+3000+Math.random()*4000;const i=Math.random()*N|0,m=['cut','reload','sleep'][Math.random()*3|0];log.push(m+i);
      if(m==='cut')await P[i].evaluate(()=>{NET.peer?.destroy();for(const id of[...S.others.keys()])gone(id)});
      else if(m==='sleep')await P[i].evaluate(()=>{const e=performance.now()+9000;while(performance.now()<e);});
      else{await P[i].context().close();await join(i);born[i]=1;await P[i].evaluate(()=>{draw=()=>{}});await P[i].evaluate(pilot,skill);await P[i].evaluate(()=>{setInterval(()=>__pilot(),5)})}}
    if(process.env.CHAOS){const E=await all(()=>[R.ep,leads()]),odd=new Set(E.map(e=>e[0])).size>1||E.filter(e=>e[1]).length!==1;off=odd?off+1:0;if(off===12)console.log('어긋남 8초 넘음',JSON.stringify(E),log.slice(-4).join())}
    const L=await all(()=>({ep:R.ep,k:R.k,d:R.d,end:R.end,n:R.n,t:R.t,boss:mobs.filter(q=>MOBS[q.k].boss).length,mh:Math.round(mobs.reduce((a,q)=>a+q.max,0)),lead:leads(),down:!!me.down,downs:tally.downs||window.__dn||0,links:tally.links?window.__lk=tally.links:window.__lk|0,duet:save.n.duet|0,hp:me.hp/maxHp(me),mob:alive().length}));const q=L.find(q=>q.lead)||L[0];
    if(process.env.CHAOS&&L.every(z=>z.ep<ep))ep=Math.max(...L.map(z=>z.ep))-1;
    if(q.ep>ep){if(ep>=0)line+=`${Math.round((Date.now()-last)*3/1000)} `;ep=q.ep;last=Date.now();const over=ran&&(q.k==='camp'||q.d===1&&pd>1);if(over){console.log(N+'명',q.k!=='camp'?'끝남':q.end===2?'WIN':'LOSE',Math.round((Date.now()-t0)*3/6000)/10+'분',line,'본 쓰러짐',falls,'쓰러짐',L.map(z=>z.downs).join(),'이은 기술',L.map(z=>z.links).join(),'합동',L.map(z=>z.duet).join());if(process.env.CHAOS){await w(2500);console.log('깬 방',JSON.stringify(await all(()=>[tally.rooms,R.ep,R.end,!document.querySelector('#end').hidden,save.wins,save.light])),'새로 연 사람',born.join(),log.join())}break}if(q.k!=='camp'){if(!ran)t0=Date.now();ran=1;pd=q.d}line+=q.d+q.k[0];if(process.env.LOG)console.log(q.d+q.k,'깊이',q.t,'인원',q.n,'보스',q.boss,'적 체력',q.mh,'내 체력',L.map(z=>z.hp.toFixed(2)).join())}
    for(const[i,z]of L.entries())if(z.down&&!downed[i]){falls++}downed=L.map(z=>z.down);
    if(Date.now()-last>120000||Date.now()-t0>540000){console.log(N+'명 멈춤',line,JSON.stringify(L));break}}
  await b.close();process.exit()});
