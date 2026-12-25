// 미니게임(js/mini.js): 여럿, 둘, 혼자, 모두 갇힘, 늦게 온 친구, 새로고침, 길잡이가 나감. 브라우저 없이. node mini.js [이름만] [실력]
// SEEDS=40이면 자동 플레이가 여러 판의 코스를 끝까지 할 수 있는지도 재요(걸린 초, 갇힌 횟수, 모두 갇힌 횟수, 모은 구슬)
const stage=require('./stage'),ONLY=process.argv[2]||'',SKILL=+(process.argv[3]||.7),JOB=['guard','hunter','herb','shade','stone','bard'],E=process.env;
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x===''?'':typeof x==='string'?x:JSON.stringify(x))};
const PILOT=(()=>{const s=String(require('./pilot')),names=[...new Set(s.match(/\b__\w+/g))];return`((skill,__w)=>{var ${names.map(n=>`${n}=__w.${n}`).join()};(${s.replace(/window\.(__\w+)/g,'$1')})(skill);return __pilot})`})();
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* 여러 화면을 한 시계로 돌려요 */
function world(n,seed=7,o={}){
  const random=rnd(seed),Q=[];let T=5000;const W=[],add=(i,store)=>{const w=stage({random,store,t0:T});if(!store)w.join({r:JOB[i%6],name:'P'+i,c:i%6});w.on=1;w.i=i;w.run('draw=drawTitle=()=>{};runHud=tipTick=warmTick=()=>{};save.n.run=3;me.acted=1');
    w.run('NET').kind=o.kind||'test';w.hear=w.run('(s=>hear(JSON.parse(s)))');w.put=w.run('(()=>JSON.stringify(mine(true)))');w.run('NET').put=()=>{const s=w.put();Q.push([T+50,w,s])};w.pilot=w.run(PILOT)(SKILL,(w.win.__seek=o.seek??1,w.win));w.drive=o.drive??1;W[i]=w;return w};
  for(let i=0;i<n;i++)add(i);let k=0;
  const z={W,add,get T(){return T},go(sec,until){for(const end=T+sec*1000;T<end;){T+=25;k++;while(Q.length&&Q[0][0]<=T){const[,from,s]=Q.shift();for(const w of W)if(w!==from&&w.on)w.hear(s)}for(const w of W)if(w.on){if(w.drive&&k%2===w.i%2)w.pilot();w.step(25)}if(until&&k%4===0&&until())return true}return false},
    all:s=>W.filter(w=>w.on).map(w=>w.run(s)),lead:()=>W.find(w=>w.on&&w.run('leads()')),errs:()=>W.flatMap(w=>w.errs).map(e=>e.message||String(e))};
  z.go(3);return z}
const same=L=>L.every(v=>JSON.stringify(v)===JSON.stringify(L[0])),want=n=>!ONLY||new RegExp(ONLY).test(n);
const D=+(E.ROOM||21);
/* 그 방으로 들어가 앞의 막은 건너뛰고 미니게임부터 시작해요 */
const enter=(z,seed=77)=>{const L=z.lead();L.run(`enterRoom([R.ep+1,${seed},${D},'hunt',${z.W.filter(w=>w.on).length},0,0,1],true)`);z.go(.6);for(const w of z.W)if(w.on)w.run('me.picks=0;me.hp=maxHp(me)*.5;0');
  L.run('for(const q of mobs)q.dead=now();R.turn=turnsOf().length;setTurn();me.acted=1;0');z.go(.3)};
const info='mini&&[mini.ph,mini.D|0,mini.tries,mini.wipes,me.bub|0,me.trapN|0,gemsOf(mini.bits)]';
const runOut=(z,sec=150)=>{const t=z.T;const done=z.go(sec,()=>z.all('R.clear').every(Boolean));return[done,(z.T-t)/1000]};
if(want('여럿')||want('사람'))for(const n of[6,2]){const z=world(n,3+n);enter(z);z.go(6);const a=z.all('mini.D'),q=z.all('[mini.O.length,mini.P,mini.L]');ok(n+'사람: 코스와 자리가 같음',same(q)&&Math.max(...a)-Math.min(...a)<25,a.map(v=>v|0));
  z.go(20);const b=z.all('mini.D');ok('  26초 뒤에도 같음',Math.max(...b)-Math.min(...b)<25,b.map(v=>v|0));const fl=z.all('[R.fl,Object.keys(me.bl).length]');const[done,s]=runOut(z);const e=z.all('[mini.grade,gemsOf(mini.bits),mini.wipes,me.trapN|0,tally.bonus]');
  ok('  끝까지, 보상도 같음',done&&same(e.map(v=>[v[0],v[4],v[2]]))&&e.every(v=>v[4]>=8),`${(s+26).toFixed(0)}초 `+JSON.stringify(e));z.go(1);
  const land=z.go(4,()=>z.all('me.g').some(Boolean)),L1=z.all('[me.g,me.bub|0,me.y|0,me.x|0,W,R.fl,Object.keys(me.bl).length,+(me.hp/maxHp(me)).toFixed(2)]');ok('  땅에 내려섬, 체크포인트와 축복은 그대로',land&&z.all('!me.bub&&me.y>-600&&me.x>60&&me.x<W-60').every(Boolean)&&same([fl,z.all('[R.fl,Object.keys(me.bl).length]')])&&z.all('me.hp>maxHp(me)*.6').every(Boolean),L1);
  z.all('me.picks=0;askBless()');ok('  이어서 다음 방으로',z.go(30,()=>z.all('R.d').every(d=>d===D+1)));for(const e of z.errs().slice(0,2))ok(e,0)}
if(want('혼자')){const z=world(1,9);enter(z);z.go(5);ok('혼자: 연습 친구와 함께',z.all('!!bot&&miniPlay()')[0]);z.W[0].run('trapMini(me)');const f=z.go(9,()=>!z.W[0].run('me.bub'));ok('  연습 친구가 구해 줌',f||z.W[0].run('mini.wipes>0'),z.all(info));const[done,s]=runOut(z,220);ok('  끝까지',done,s.toFixed(0)+'초 '+JSON.stringify(z.all(info)));for(const e of z.errs().slice(0,2))ok(e,0)}
if(want('갇힘')){const z=world(4,5,{drive:0});enter(z);const fl=z.all('[R.fl,R.ep]');const all=()=>z.all('me.inv=0;trapMini(me);0');z.go(5);
  z.W[1].run('me.inv=0;trapMini(me)');z.go(.3);const seen=z.W[0].run('[...S.others.values()].filter(o=>o.bub).length');z.W[1].run('me.x=W/2;me.y=-250');z.go(.4);const f=z.go(1.6,()=>{const y=z.W[1].run('me.y'),x=z.W[1].run('me.x');z.W[2].run(`me.inv=now()+9;me.x=${x}+20;me.y=${y};me.vy=0;me.g=false;me.pf=-1`);return!z.W[1].run('me.bub')});ok('갇힘: 친구에게 보이고, 닿으면 풀림',seen>=1&&f);
  all();ok('  모두 갇히면 되돌아감',z.go(3,()=>z.all('mini.ph===2').every(Boolean)),z.all(info)[0]);ok('  중간 지점부터 다시',z.go(4,()=>z.all('mini.ph===1&&!me.bub&&mini.tries===1').every(Boolean)));
  for(let i=0;i<4;i++){z.go(2);all();z.go(1.5);z.go(4,()=>z.all('mini.ph===1').every(Boolean))}ok('  거듭되면 다음 지점으로 데려다줌',z.all('mini.base===mini.q.laps[1]&&mini.tries===0').every(Boolean),z.all(info));
  ok('  전멸이 아님: 체크포인트, 방 번호, 쓰러짐 그대로',same([fl,z.all('[R.fl,R.ep]')])&&z.all('!me.down&&me.hp>0').every(Boolean));for(const e of z.errs().slice(0,2))ok(e,0)}
if(want('이어짐')){const z=world(4,8);enter(z);z.go(12);const store=z.W[3].win.localStorage;const w=z.add(4);w.run('0');z.go(6,()=>w.run('miniPlay()'));z.go(2);let d=z.all('mini?mini.D:-1');ok('늦게 온 친구도 같은 자리',w.run('miniPlay()')&&Math.max(...d)-Math.min(...d)<40,d.map(v=>v|0));
  const L=z.lead();L.on=0;L.run('NET').put=()=>{};z.all(`S.others.delete('${L.run('uid')}')`);z.go(4);d=z.all('mini.D');ok('길잡이가 나가도 이어짐',Math.max(...d)-Math.min(...d)<40&&z.all('leads()').filter(Boolean).length===1,[d.map(v=>v|0),z.all('[uid,leader(),leads()?1:0]')]);const[done,s]=runOut(z);ok('  끝까지',done,s.toFixed(0)+'초');for(const e of z.errs().slice(0,2))ok(e,0)}
if(want('차례')){const w=stage({}),q=w.run(`(()=>{const L=[];for(let s=1;s<300;s++)for(let d=1;d<=64;d++){const t=turnsOf(d,'hunt');if(t&&t.includes('mini'))L.push([d,t.indexOf('mini')===t.length-1,stepOf(d),zoneOf(d)])}return[L.length,L.every(v=>v[1]&&v[2]===5&&MINIS[v[3]])]})()`);ok('차례: 지역의 다섯 번째 방, 마지막 막에만',q[0]>0&&q[1],q)}
if(E.SEEDS)for(const n of E.N?[+E.N]:[1,3,6]){let S=0,T=0,Wi=0,B=0,no=0,c=0;for(let i=0;i<+E.SEEDS;i++){const z=world(n,100+i);enter(z,1000+i*37);const[d,s]=runOut(z,300);if(!d)no++;const r=z.all('[me.trapN|0,mini.wipes,gemsOf(mini.bits),mini.P.length]');c++;S+=s;T+=r.reduce((a,v)=>a+v[0],0)/n;Wi+=r[0][1];B+=r[0][2]/r[0][3]}
  console.log(`${n}명 실력 ${SKILL}: ${c}판, 평균 ${(S/c).toFixed(0)}초, 한 사람이 갇힌 횟수 ${(T/c).toFixed(1)}, 모두 갇힘 ${(Wi/c).toFixed(1)}, 구슬 ${Math.round(B/c*100)}%, 못 끝낸 판 ${no}`)}
console.log(bad?`실패 ${bad}`:'모두 OK');process.exit(bad?1:0);
