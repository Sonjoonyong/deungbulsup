// 마지막 보스: 셋이 이어진 채로 단계, 새 공격, 끊기, 좁아지는 땅이 모두에게 같은지. node last.js
require('./party')().then(async({b,P,join,all,w,snap})=>{
  let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)};
  for(let i=0;i<3;i++){await join(i);await w(300)}await w(3500);
  for(const k of["stag","owl"]){
    await all(()=>{window.__acts=[];clearInterval(window.__see);window.__see=setInterval(()=>{me.inv=now()+9;const a=alive().find(finale)?.act;if(a&&a!==window.__a){window.__a=a;__acts.push(a.k)}},20)});
    await Promise.all(P.filter(Boolean).map(p=>p.evaluate(k=>{if(!leads())return;let s=100;while((R.seed=s,bossOf(64))!==k)s++;enterRoom([R.ep+1,s,64,'boss',3,0,0],true)},k)));await w(4500);
    const p0=f=>P.find(Boolean).evaluate(f),hit=f=>all(new Function(`const q=alive().find(finale);if(leads()&&q){q.mine=Math.max(q.mine,Math.round(q.max*${f}));q.next=now();q.awake=true;me.acted=1}`)),see=()=>all(()=>{const q=alive().find(finale);return{k:q?.k,s:q?.stage|0,a:q?.act?.k,broke:q?.broke|0,rim:Math.round(rimHalf()),acts:__acts.join()}});
    await hit(.4);let L;for(let i=0;i<60;i++){await w(150);L=await see();if(L.every(q=>/gulp|curtain/.test(q.acts)))break}
    ok(k+': 66%에서 모두에게 같은 새 공격',L.every(q=>q.k===k&&q.s===1&&/gulp|curtain/.test(q.acts)),JSON.stringify(L.map(q=>q.acts)));
    if(k==='stag'){const n0=L[0].broke;await all(()=>{const q=alive().find(finale);if(q.act?.k==='gulp')stun(q,1)});await w(900);L=await see();ok('불 삼키기를 기절로 끊으면 모두에게 무너짐',L.every(q=>q.broke===n0+1),JSON.stringify(L.map(q=>q.broke)))}
    /* 절반에서 두르는 매듭부터 풀어요. 한 번에 33%까지 깎으면 새 공격이 매듭에 끊겨요 */
    await w(6000);await hit(.55);for(let i=0;i<60;i++){await w(150);if(await p0(()=>alive().some(q=>q.k==='knot')))break}await w(800);await all(()=>{if(leads())for(const q of alive())if(q.k==='knot')q.mine=q.max});await w(1500);await hit(.7);for(let i=0;i<90;i++){await w(150);L=await see();if(L.every(q=>/gallop|moonwalk/.test(q.acts)))break}
    ok(k+': 33%에서 모두에게 같은 새 공격',L.every(q=>q.s===2&&/gallop|moonwalk/.test(q.acts)),JSON.stringify(L.map(q=>q.acts)));
    await w(7500);L=await see();ok(k+': 땅이 모두에게 좁아짐',L.every(q=>q.rim===600),JSON.stringify(L.map(q=>q.rim)))}
  console.log(bad?bad+'개 FAIL':'모두 OK');await b.close();process.exit(bad?1:0)});
