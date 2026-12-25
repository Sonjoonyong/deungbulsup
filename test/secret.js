// 숨은 방: 찾는 방법 여섯과 방 일곱을 브라우저 없이 하나씩 해 봐요. node secret.js [인원] [실력] [이름만]
// 여럿의 화면이 함께 풀고 함께 끝나는지, 걸린 초와 남은 체력, 그리고 전멸·늦게 온 친구·이어하기·길잡이가 나갈 때를 봐요. 1분 안쪽
const stage=require('./stage'),N=+(process.argv[2]||6),SKILL=+(process.argv[3]||.7),ONLY=process.argv[4]||'',JOB=['guard','hunter','herb','shade','stone','bard'];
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
/* 그 흔적과 그 방이 나오는 판의 숫자를 찾아요 */
const PEEK=stage({}),find=(f)=>PEEK.run(`(()=>{for(let s=1;s<99999;s++)for(let d=1;d<64;d++)if(secretAt(d,s)&&(${f})(d,s))return[s,d]})()`);
const enter=(z,[s,d],k='hunt',n)=>{const L=z.lead();L.run(`enterRoom([R.ep+1,${s},${d},'${k}',${n||z.W.filter(w=>w.on).length},0,0,1],true)`);z.go(.6);for(const w of z.W)if(w.on)w.run('me.picks=0;me.vr={1:0,2:0};me.bl={ring:1,edge:2,bark:1};me.mh=extraHp();me.hp=maxHp(me);relicTo(R.d-1);pathTo();askBless()');z.go(.3)};
const same=L=>L.every(v=>JSON.stringify(v)===JSON.stringify(L[0]));
const want=n=>!ONLY||new RegExp(ONLY).test(n);
const TR=PEEK.run('Object.keys(TRACE)'),NK=PEEK.run('Object.keys(NOOKS)');
{ /* 비율과 자리 */
  const q=PEEK.run(`(()=>{let n=0,b=0,c=[0,0],none=0;for(let s=1;s<=4000;s++){let m=0;for(let d=1;d<=64;d++)if(secretAt(d,s)){m++;if(![2,3,6].includes(stepOf(d)))b++;const g=gatesFor(s,d-1);c[1]++;if(g.every(q=>calmRoom(q.k)))c[0]++}n+=m;if(!m)none++}return[n/4000,b,none]})()`);
  ok('한 판에 숨은 문 '+q[0].toFixed(1)+'개, 지역의 2·3·6번째 방에만',q[0]>4&&q[0]<6&&!q[1],q);
  ok('방의 차례는 그대로',PEEK.run(`(()=>{const s=77,a=JSON.stringify(Array.from({length:64},(_,d)=>gatesFor(s,d)));R.seed=s;R.d=3;R.k='nook';const b=JSON.stringify(Array.from({length:64},(_,d)=>gatesFor(s,d)));R.k='camp';R.d=0;R.seed=0;return a===b})()`))}
for(const k of TR)if(want('trace-'+k)){
  const z=world(N,11),q=find(`(d,s)=>traceOf(d,s)==='${k}'`);enter(z,q);const a=z.all('trace&&[trace.k,trace.x,trace.pts]');z.lead().run('win(now())');z.go(1);for(const w of z.W)w.run('me.picks=0;askBless()');const t=z.T,open=z.go(32,()=>z.all('!!trace?.open').every(Boolean)),t1=z.T;z.go(1);
  const g=z.all('R.gates.map(q=>[q.k,q.x])'),into=z.go(15,()=>z.all('R.k==="nook"&&R.d==='+q[1]).every(Boolean));
  ok('찾기 '+k,open&&into&&same(a)&&same(g),`${((t1-t)/1000).toFixed(1)}초`+(open?'':' 못 엶 '+JSON.stringify(z.all('trace&&[traceSum(trace),trace.on.map(v=>+(now()-v).toFixed(1)),trace.hop.length,trace.quiet,me.x|0,trace.x]'))));for(const e of z.errs().slice(0,2))ok(e,0)}
for(const k of NK)if(want('nook-'+k)){
  const z=world(N,23),q=find(`(d,s)=>nookOf(d,s)==='${k}'&&d>17`);enter(z,q);z.lead().run('win(now())');z.go(1.2);z.all('me.picks=0;askBless();me.hp=maxHp(me);tally.bonus=0');const fl=z.all('R.fl'),rooms=z.all('tally.rooms');z.lead().run('openNook()');z.go(.4);
  const land=z.all('[R.nk,W,plats.length]'),t=z.T;let low=1;const done=z.go(130,()=>{low=Math.min(low,...z.all('me.down?0:me.hp/maxHp(me)'));return z.all('R.clear').every(Boolean)}),t1=z.T;z.go(1);
  const r=z.all('[R.clear,R.d,R.gates.map(q=>q.k)]'),won=r[0][0]===1,p=z.all('[me.picks,tally.bonus,cnt("nk_'+k+'"),nookFault()]');
  ok('방 '+k,done&&same(r)&&same(land)&&r[0][1]===q[1]&&same([fl,z.all('R.fl')])&&same([rooms,z.all('tally.rooms')])&&p.every(v=>won?v[0]===1&&v[1]>=15&&v[2]===1:!v[0]&&!v[1])&&same(p.map(v=>v[3])),`${won?'풀었음':'못 풀었음'} ${((t1-t)/1000).toFixed(1)}초 실수 ${p[0][3]} 가장 낮은 체력 ${Math.round(low*100)}% 빛조각 ${p[0][1]}`+(done?'':' 멈춤 '+JSON.stringify(z.all('[R.nk,nookGoalText(),me.x|0,me.y|0,me.down>0]'))));
  z.all('me.picks=0;askBless()');const on=z.go(25,()=>z.all('R.d').every(d=>d===q[1]+1));ok('  이어서 다음 번호의 방으로',on,z.all('[R.d,R.k]')[0]);for(const e of z.errs().slice(0,2))ok(e,0)}
if(want('case')){
  /* 전멸 */
  let z=world(3,5,{drive:0}),q=find('(d,s)=>nookOf(d,s)==="shade"');enter(z,q);z.lead().run('win(now())');z.go(1);z.all('me.picks=0');z.lead().run('openNook()');z.go(1.5);const fl=z.all('R.fl');z.all('me.sh=0;me.hp=0;me.down=30');
  ok('모두 쓰러지면 보상 없이 갈림길로, 다시 켜기는 그대로',z.go(4,()=>z.all('R.clear===2&&!me.down&&me.hp>0').every(Boolean))&&same([fl,z.all('R.fl')])&&z.all('me.picks+tally.bonus').every(v=>!v)&&z.all('R.gates.length>0&&R.d==='+q[1]).every(Boolean),z.all('[R.clear,R.fl,R.d,R.k]')[0]);
  /* 길잡이가 나감 */
  z=world(4,6);q=find('(d,s)=>nookOf(d,s)==="flame"&&d>9');enter(z,q);z.lead().run('win(now())');z.go(1);z.all('me.picks=0');z.lead().run('openNook()');z.go(6);const L=z.lead();L.on=0;L.run('NET').put=()=>{};z.all(`S.others.delete('${L.run('uid')}')`);
  ok('길잡이가 나가도 이어짐',z.go(110,()=>z.all('R.clear').every(Boolean)),z.all('[R.clear,R.k,R.ns.x|0]'));for(const e of z.errs().slice(0,2))ok(e,0);
  /* 늦게 온 친구 */
  z=world(3,8);q=find('(d,s)=>nookOf(d,s)==="song"&&stepOf(d)===3');enter(z,q);z.lead().run('win(now())');z.go(1);z.all('me.picks=0');z.lead().run('openNook()');z.go(5);z.add(3);z.go(2);
  let a;z.go(3,()=>same(a=z.all('[R.k,R.d,R.nk,R.ns.r,R.ns.i,R.ns.b]')));ok('늦게 온 친구도 같은 숨은 방에서 같은 것을 봄',same(a),a);ok('늦게 온 친구의 축복은 그 번호의 방까지',z.W[3].run('me.picks===picksTo(R.d)+(omen("seed")?1:0)+gift("first")'),z.W[3].run('[me.picks,picksTo(R.d)]'));ok('늦게 온 친구와 함께 끝남',z.go(110,()=>z.all('R.clear').every(Boolean)));
  /* 문을 열어 둔 방에 늦게 온 친구 */
  z=world(2,9,{drive:0});q=find('(d,s)=>traceOf(d,s)==="crack"');enter(z,q);z.lead().run('win(now())');z.go(1);z.W[0].run('trace.mine=99');z.go(1);ok('한 사람이 풀면 모두에게 열림',z.all('R.gates.some(q=>q.k==="nook")').every(Boolean));z.add(2);z.go(2);ok('늦게 와도 열린 문이 보임',z.W[2].run('R.gates.filter(q=>q.k==="nook").length')===1);
  z.all('me.picks=0;me.vr={1:0,2:0};askBless();me.x=R.gates[0].x;me.y=ground(me.x)');ok('안 들어가면 하던 길 그대로',z.go(12,()=>z.all('R.d').every(d=>d===q[1]+1)),z.all('[R.d,R.k]')[0]);
  /* 싸우던 방에서 끊겼는데, 그 사이 친구들은 그 방을 깨고 숨은 방에 들어가 있음 */
  z=world(1,12,{drive:0,kind:'solo'});q=find('(d,s)=>nookOf(d,s)==="coins"');enter(z,q,'hunt',1);z.W[0].run('me.picks=0;stash()');const v0=z.W[0].run(`(()=>{const n=tally.rooms,e=R.ep;R.seed=0;R.d=0;R.k='camp';enterRoom([e+3,${q[0]},${q[1]},'nook',2,0,0,1,'',0],false);const a=[R.k,R.d,me.picks,tally.rooms-n];enterRoom([e+4,${q[0]},${q[1]}+1,'hunt',2,0,0,1,'',0],false);return[...a,me.picks,tally.rooms-n]})()`);
  ok('끊긴 사이 친구들이 숨은 방에 갔어도 그 방의 보상은 받고, 못 푼 숨은 방의 몫은 없음',v0.join()==='nook,'+q[1]+',1,1,1,1',v0);
  /* 혼자 닫았다가 이어하기: 숨은 방 안에서, 다 푼 뒤에 */
  z=world(1,10,{drive:0,kind:'solo'});q=find('(d,s)=>nookOf(d,s)==="odd"');enter(z,q,'hunt',1);z.W[0].run('win(now())');z.go(1);z.W[0].run('me.picks=0;me.vr={1:0,2:0}');const rooms=z.W[0].run('tally.rooms');z.W[0].run('openNook()');z.go(1);z.W[0].run('me.hp=60;stash()');
  const again=st=>{const w=stage({store:Object.fromEntries(Object.entries(st)),t0:z.T});w.run('draw=drawTitle=()=>{};runHud=tipTick=warmTick=()=>{}');w.go(.2);w.run('resumeRun()');w.go(2.5);const halt=w.run('R.k==="halt"&&R.after');if(halt){w.run('me.x=R.gates[0].x;me.y=ground(me.x)');w.go(3)}w.halt=halt;return w};
  let w=again(z.W[0].store);let v=w.run('[me.in,R.k,R.d,R.nk,R.clear,tally.rooms,R.seed]');ok('숨은 방에서 닫으면 모닥불을 지나 그 방의 처음부터',w.halt==='nook'&&v[0]&&v[1]==='nook'&&v[2]===q[1]&&v[3]==='odd'&&!v[4]&&v[5]===rooms&&v[6]===q[0],v);
  w.run('win(now())');w.go(2);const p=w.run('[me.picks,tally.bonus]');w.run('stash()');w=again(w.store);v=w.run('[me.in,R.k,R.d,R.clear,me.picks,tally.bonus,R.gates.map(q=>q.k),R.gates.length]');ok('다 푼 뒤에 닫으면 갈림길 앞에서, 보상은 한 번만',!w.halt&&v[0]&&v[1]==='nook'&&v[2]===q[1]&&v[3]===1&&v[4]===p[0]&&v[5]===p[1]&&v[7]>0,[v,p]);
  w.run('me.picks=0;me.vr={1:0,2:0};askBless();me.x=R.gates[0].x;me.y=ground(me.x)');w.go(4);ok('이어서 다음 방으로',w.run('R.d')===q[1]+1,w.run('[R.d,R.k]'));for(const e of w.errs.slice(0,2))ok(e.message,0)}
console.log(bad?`FAIL ${bad}개`:'모두 OK');process.exit(bad?1:0);
