// 여러 명이 자동으로 한 판을 끝까지: node together.js 4 [실력]. 게임 시간을 3배로 돌려요. TIER, GIFTS는 sim.js와 같아요
process.env.FAST=1;const skill=+(process.argv[3]||.7),N=+(process.argv[2]||4),pilot=require('./pilot');
require('./party')().then(async({b,P,join,all,w})=>{
  for(let i=0;i<N;i++){await join(i);await w(400)}
  for(const p of P)await p.evaluate(({T,G})=>{save.deep=save.tier=T;if(G)for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();me.hp=maxHp(me);me.acted=1;draw=()=>{}},{T:+(process.env.TIER||0),G:!!process.env.GIFTS});
  await w(1500);for(const p of P){await p.evaluate(pilot,skill);await p.evaluate(()=>{window.__bad=0;const tk=tick;setInterval(()=>__pilot(),5)})}
  let ep=-1,last=Date.now(),t0=last,line='',ran=0,falls=0,downed=[];
  for(;;){await w(700);const L=await all(()=>({ep:R.ep,k:R.k,d:R.d,end:R.end,n:R.n,t:R.t,boss:mobs.filter(q=>MOBS[q.k].boss).length,mh:Math.round(mobs.reduce((a,q)=>a+q.max,0)),lead:leads(),down:!!me.down,downs:tally.downs,hp:me.hp/maxHp(me),mob:alive().length}));const q=L.find(q=>q.lead)||L[0];
    if(q.ep!==ep){if(ep>=0)line+=`${Math.round((Date.now()-last)*3/1000)} `;ep=q.ep;last=Date.now();if(q.k==='camp'&&ran){console.log(N+'명',q.end===2?'WIN':'LOSE',Math.round((Date.now()-t0)*3/6000)/10+'분',line,'본 쓰러짐',falls,'쓰러짐',(await all(()=>tally.downs)).join());break}if(q.k!=='camp'){if(!ran)t0=Date.now();ran=1}line+=q.d+q.k[0];if(process.env.LOG)console.log(q.d+q.k,'깊이',q.t,'인원',q.n,'보스',q.boss,'적 체력',q.mh,'내 체력',L.map(z=>z.hp.toFixed(2)).join())}
    for(const[i,z]of L.entries())if(z.down&&!downed[i]){falls++}downed=L.map(z=>z.down);
    if(Date.now()-last>120000||Date.now()-t0>540000){console.log(N+'명 멈춤',line,JSON.stringify(L));break}}
  await b.close();process.exit()});
