// 오늘의 숲: 따로 떠난 사람도 같은 숲인지, 점수와 이어진 날, 함께 고르기, 친구 점수
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x===''?'':JSON.stringify(x))};
require('./party')().then(async({P,join,all,w})=>{
  await join(0);await w(300);
  let r=await P[0].evaluate(()=>{const S=Array.from({length:400},(_,i)=>DAY0+20000+i),two=S.every(s=>{const L=omensOf(s);return L.length===2&&L[0]!==L[1]}),kinds=new Set(S.flatMap(s=>omensOf(s).map(o=>o.k))).size;
    const plan=()=>{const L=[];for(let d=1;d<=lastOf(DAY0+today());d++)L.push(gatesFor(DAY0+today(),d).map(q=>q.k).join());return L.join('|')};
    return{two,kinds,same:plan()===plan(),days:new Set(S.map(s=>[1,2,3,5,6].map(d=>gatesFor(s,d).map(q=>q.k)).join())).size,plain:omensOf(12345).length}});
  ok('날마다 밤의 기운이 둘이고 서로 달라요',r.two);ok('모든 밤의 기운이 나와요',r.kinds===7,r.kinds);ok('날마다 숲이 달라요',r.days>360,r.days);ok('보통 숲은 하나',r.plain===1);
  r=await P[0].evaluate(()=>{const s=DAY0+today(),keep0=JSON.stringify(save.day),A=[];tally.late=false;
    save.day={d:0,s:0,r:0,t:0,n:0,last:0,row:0};const L0=save.light;const a=dayEnd(1,5,300,s-1,0),b=dayEnd(1,5,300,s,0),l1=save.light-L0,c=dayEnd(2,12,600,s,2),d=dayEnd(1,3,100,s,0),l2=save.light-L0,e=dayEnd(1,5,300,s-1,0),q={...save.day},f=dayEnd(1,5,300,777,0);tally.late=true;const g=dayScore(2,12,600,0,true);tally.late=false;save.day=JSON.parse(keep0);
    return{a:a.s,row:b.row,l1,l2,c:c.s,cf:c.fresh,df:d.fresh,db:d.best,q,today:today(),last:lastOf(s),f,g}});
  ok('방마다 50점',r.a===200,r.a);ok('어제와 오늘을 이으면 이틀째',r.row===2&&r.q.n===2,r.row);ok('첫 판 빛조각은 하루에 한 번',r.l1===80&&r.l2===80,[r.l1,r.l2]);ok('끝까지 깨면 시간과 깊이 점수',r.c===Math.round((r.last*50+500+3000)*1.5)&&r.cf,r.c);
  ok('더 낮은 점수는 기록을 덮지 않음',!r.df&&r.db===r.c);ok('어제 숲을 늦게 끝내도 오늘 기록은 그대로',r.q.d===r.today&&r.q.s===r.c,r.q);ok('보통 숲은 셈하지 않음',r.f===null);ok('중간에 들어오면 시간 점수 없음',r.g===1100,r.g);
  await join(1);await join(2);await w(2500);await P[0].evaluate(()=>{save.day={d:today(),s:2345,r:12,t:1,n:1,last:today(),row:1};me.acted=1});await w(1500);
  r=await P[1].evaluate(()=>dayLine());ok('친구의 오늘 점수가 보임',r.includes('P0 2345'),r);
  const go=(i,x)=>P[i].evaluate(x=>{clearInterval(window.__h);window.__h=setInterval(()=>{if(camp()){me.x=x==='day'?DAYX:TX;me.y=ground(me.x);me.vx=0}},30)},x);
  await go(0,'day');await go(1,'day');await go(2,'tree');await w(4500);r=await all(()=>R.k);ok('서로 다른 문에 서면 바로 떠나지 않음',r.every(k=>k==='camp'),r);
  await go(2,'day');await w(5500);r=await all(()=>[R.k,R.seed,R.d,today()+DAY0]);ok('모두 오늘의 숲으로',r.every(q=>q[0]==='hunt'&&q[1]===q[3]&&q[2]===1),r);
  await all(()=>{clearInterval(window.__h);R.fl=0;me.hp=0;me.down=60;me.spare=false});await w(4500);
  r=await all(()=>[R.k,$('end').hidden,$('endD').hidden,$('endD').textContent.slice(0,40)]);ok('결과 화면에 오늘의 숲 점수',r.every(q=>q[0]==='camp'&&!q[1]&&!q[2]),r);
  await go(0,'tree');await go(1,'tree');await go(2,'tree');await w(7000);r=await all(()=>[R.k,R.seed<DAY0]);ok('큰 나무로 가면 보통 숲',r.every(q=>q[0]==='hunt'&&q[1]),r);
  console.log(bad?bad+'개 실패':'모두 OK');process.exit(bad?1:0)});
