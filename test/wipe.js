// 전멸기 시험, 브라우저 없이: node wipe.js [보스,보스|all] [인원=5] [시험,시험]
// 여럿을 이어 놓고 보스의 체력을 전멸기 바로 앞까지 내린 뒤, 지킬 때와 못 지킬 때의 결과가 모든 화면에서 같은지 봐요. 하나에 몇 초씩, 한꺼번에 돌려요
//   keep 지킴 → 모두의 화면에서 무너짐   fail 못 지킴 → 모두 쓰러지고 체크포인트에서 다시   weak 예행을 못 지킴 → 아무도 안 쓰러짐
//   down 한 사람이 쓰러진 채   gone 준비하는 도중 한 사람의 연결이 끊김   lead 도중에 길잡이가 나감   late 한 사람만 자리를 안 지킴
//   old 9.0 버전 친구가 섞임(OLD=그 버전의 폴더)   day 오늘의 숲
// LAG=전달이 늦는 정도(ms, 50), LOSS=사라지는 소식의 몫, LOG=1이면 자세히
const {fork}=require('child_process'),stage=require('./stage2'),pilot=require('./pilot'),E=process.env,TEAM='guard,hunter,herb,stone,shade,bard'.split(',');
const BOSS=['angler','knight','spider','bear','moth','stag','owl'],NEW=stage.load(require('path').join(__dirname,'..')).replace("const PATCH='9.0'","const PATCH='9.7'"),OLDSRC=E.OLD&&stage.load(E.OLD);
function play(boss,n,mode){
  const S=stage(),Q=[],lag=+(E.LAG||50),W=Array.from({length:n},(_,i)=>S.open(mode==='old'&&i===n-1?OLDSRC:NEW)),bad=[];
  W.forEach((w,i)=>{w.old=mode==='old'&&i===n-1;w.window.__send=s=>{if(!w.gone&&!(Math.random()<+(E.LOSS||0)))Q.push([S.T+lag+Math.random()*lag*.5,i,s])};w.run(`opening.hidden=true;$('start').hidden=false;me.r='${TEAM[i]}';$('name').value='P${i}';$('card').requestSubmit();draw=drawTitle=()=>{};runHud=tipTick=()=>{};if(tale)stopTale();endPause=()=>{};galaOpen=()=>{};galaWords=()=>{};
    save.n.run=1;save.n.t_pro=1;me.acted=1;RELIT.start=RELIT.max=0;NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));window.__hear=s=>hear(JSON.parse(s));window.__end=[];
    ${w.old?'':`{const c=crumble;crumble=(q,...a)=>{const k=q.act?.k;c(q,...a);if(WACT[k])window.__end.push('ok')};const m=mobDo;mobDo=(q,k,...a)=>{m(q,k,...a);if(k==='ruin')window.__end.push('ruin');if(WACT[k]){window.__at=now();window.__act=k}}}`}`);
    w.run(`window.document.querySelector=s=>s[0]==='#'?$(s.slice(1)):null;var __t=window.__t,${[...new Set(String(pilot).match(/__[a-z]\w*/g))].filter(k=>k!=='__t').join()};(${String(pilot).replace(/window\.__/g,'__')})(.8);window.__pilot=__pilot;window.__setW=v=>__wipe=v`)});
  const live=()=>W.filter(w=>!w.gone),step=()=>{S.T+=25;Q.sort((a,b)=>a[0]-b[0]);while(Q.length&&Q[0][0]<=S.T){const[,i,s]=Q.shift();W.forEach((w,j)=>j!==i&&!w.gone&&w.window.__hear(s))}for(const w of live()){if(step.k%2===0)w.window.__pilot();w.tick()}step.k++;if(step.k%40===0)for(const w of live())w.run('for(const[u,o]of S.others)if(performance.now()-o.at>3500)S.others.delete(u)')};step.k=0;
  const go=(s,until)=>{for(let k=0;k<s*40;k++){step();if(until?.())return true}return false},all=s=>live().map(w=>w.run(s)),lead=()=>live().find(w=>w.run('leads()'));
  if(!go(20,()=>all('partyN()').every(v=>v===Math.max(2,n))))return{bad:['서로 못 만남']};
  const day=mode==='day',z={angler:4,knight:5,spider:6,bear:7,moth:8,stag:3,owl:3}[boss];
  lead().run(`{let s=${day}?DAY0+${20800}:1,d=0;for(let i=0;i<4000;i++){s++;d=Array.from({length:lastOf(s)/PER},(_,i)=>(i+1)*PER).find(d=>zoneOf(d,s)===${z}&&d>=PER*3)||0;R.seed=s;if(d&&bossOf(d)==='${boss}')break}enterRoom([R.ep+1,s,d,'boss',${n},0,0,3],true)}`);
  if(!go(6,()=>all('camp()?0:mobs.length').every(Boolean)))return{bad:['방이 안 열림']};for(const w of live())w.run('relicTo();me.picks=picksTo(R.d-1);for(let k=0;k<300&&(me.picks>0||formDue());k++){if(!formDue())me.offer=offer();takeBless(Math.random()*3|0)}me.hp=maxHp(me)');go(1.2);
  if(mode==='down'){W[n-1].run('me.hp=0;me.down=60')}
  const wn=mode==='weak'?0:1,hp=wn?.505:.855,last=z===3;for(const w of live()){w.run(`{const q=mobs[0];q.awake=true;q.wn=${wn};q.stage=9;q.kn=9;q.halfSay=1;q.by.clear();q.mine=Math.round(q.max*${1-(last?wn?.425:.845:hp)}/${n});me.hp=maxHp(me);me.picks=0;brandAt=1e9}`);w.window.__setW(mode==='fail'||mode==='weak'?0:mode==='late'&&w===W[n-1]?0:1)}
  const wn0=wn,max=all('mobs[0].max');if(new Set(max).size>1)bad.push('보스 체력이 다름 '+max);
  if(mode==='fail'||mode==='weak')for(const w of live())if(boss==='knight'||boss==='stag')w.run(`{const f=window.__pilot;window.__pilot=()=>{f();if(wipeBoss()){K.a=0;for(const i of[0,1,2,4])me.cd[i]=now()+1;me.ult=0}}}`);
  let ep=lead().run('R.ep'),T0=S.T,seen=[],cut=0;const keepUp=()=>{for(const w of live())if(!w.old||1)w.run(`if(!me.down&&!${mode==='down'&&w===W[n-1]}){me.hp=Math.max(me.hp,maxHp(me)*.8)}else if(${mode==='down'}&&me.down)me.down=60`)};
  const started=go(30,()=>{keepUp();return live().filter(w=>!w.old).every(w=>w.window.__at)});if(!started)return{bad:['전멸기가 시작되지 않음 '+lead().run('mobHp(mobs[0])/mobs[0].max+" "+mobs[0].act?.k+" "+mobs[0].wn+" "+mobs[0].sig')]};
  let last0='';const done=go(16,()=>{if(E.POS&&step.k%20===0)console.log(boss,lead()?.run('wipeBoss()?(now()-wipeBoss().act.t0).toFixed(1)+" "+crew().map(e=>[e.name,e.x|0,e.vx|0,(wishW(e)?.go??-1)|0].join(":")).join(" "):""'));const L=lead();if(L){const s=L.run('{const q=wipeBoss();q?(now()-q.act.t0).toFixed(1)+" "+Object.values(stateW(q,q.act)).slice(0,2).join("/")+(q.wNeed?" 필요 "+(q.wNeed*100).toFixed(1)+"%":""):""}');if(s&&s.split(' ')[1]!==last0){last0=s.split(' ')[1];seen.push(s)}}
    const p=L?.run('wipeBoss()?now()-wipeBoss().act.t0:0')||0;if(p>3&&!cut){if(mode==='gone'){cut=1;W[n-1].gone=true}if(mode==='lead'){cut=1;L.gone=true}}return live().filter(w=>!w.old).every(w=>w.window.__end.length)});
  const A=live().filter(w=>!w.old),R0=A.map(w=>w.window.__end[0]||'-'),want=mode==='fail'||mode==='weak'?'ruin':mode==='late'?(n>=5||/verdict|heartfire/.test(A[0].window.__act)?'ok':'ruin'):'ok';
  if(new Set(R0).size>1)bad.push('화면마다 결과가 다름 '+R0);if(R0[0]!==want)bad.push(`${want} 이어야 하는데 ${R0}`);
  let downs='';if(R0[0]==='ruin'){go(1.4);const D=A.map(w=>w.run('[me.down?1:0,Math.round(me.hp/maxHp(me)*100)]')),weak=wn===0;downs=D.join(' ');if(weak?D.some(d=>d[0]):!D.every(d=>d[0]))bad.push('쓰러진 사람 '+downs);
    if(!weak&&mode!=='old'){if(!go(6,()=>live().every(w=>w.run('R.ep')>ep)))bad.push('다시 시작하지 않음');else{go(2);const V=all('[R.d,R.k,me.down?1:0,mobs[0]?.wn|0,wipeBoss()?1:0].join()');if(new Set(V).size>1)bad.push('다시 시작한 뒤 다름 '+V)}}}
  else{const V=A.map(w=>w.run('[mobs[0].stun>now()-.2,mobs[0].broke|0,mobs[0].wn].join()'));if(new Set(V).size>1)bad.push('무너짐이 다름 '+V);go(9);const Z=live().map(w=>w.run('[R.ep,mobs.some(q=>q.k==="heart"&&!q.dead)].join()'));if(new Set(Z).size>1||/true/.test(Z))bad.push('끝난 뒤 다름 '+Z)}
  return{bad,res:R0[0],sec:((S.T-T0)/1000).toFixed(0),seen,downs}}
if(process.argv[2]==='--job'){process.on('message',([b,n,m])=>{let r;try{r=play(b,n,m)}catch(e){r={bad:[e.stack.split('\n').slice(0,4).join(' | ')]}}process.send(r)});process.send('ready')}
else{const L=(process.argv[2]||'all')==='all'?BOSS:process.argv[2].split(','),N=(process.argv[3]||'5').split(',').map(Number),M=(process.argv[4]||'keep,fail').split(','),jobs=L.flatMap(b=>N.flatMap(n=>M.map(m=>[b,n,m]))),total=jobs.length;let bad=0,left=Math.min(total,+(E.JOBS||require('os').cpus().length));
  for(let i=left;i--;){const c=fork(__filename,['--job']);let j;const next=()=>{j=jobs.shift();if(!j){c.kill();if(!--left){console.log(bad?`FAIL ${bad}/${total}`:`OK ${total}가지`);process.exit(bad?1:0)}return}c.send(j)};c.on('message',r=>{if(r!=='ready'){if(r.bad.length)bad++;if(r.bad.length||E.LOG)console.log(r.bad.length?'FAIL':'OK',j.join(' '),r.res||'',r.bad.join(' ; '),E.LOG?(r.seen||[]).join(' · ')+' '+(r.downs||''):'')}next()})}}
