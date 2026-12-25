// 보스 한 판만 여러 번, 브라우저 없이: node duel.js 보스[,보스] [판수=8] [실력=.7] [조합=여섯 직업]
// 축복을 그 방까지 받은 채 보스 방에서 시작해서, 이기거나 모두 쓰러지면 끝나요. 다시 켜기는 없어요.
// TUNE='B2.bear.pow=2' 처럼 값을 바꿔 가며 잴 수 있어요
// AGREE=1이면 화면끼리 어긋난 수를, LEAVE=1까지 주면 장면 도중 길잡이가 나가도 이어지는지 봐요
// 걸린 시간, 이긴 판, 쓰러진 수, 무너뜨린 수, 어느 공격에 얼마나 맞았는지 적어요. TIER, GIFTS, LAG은 crew.js와 같아요. LOG=1이면 판마다 한 줄
const {fork}=require('child_process'),stage=require('./stage2'),pilot=require('./pilot'),E=process.env;
const six='guard,stone,hunter,shade,herb,bard';
function play(boss,team,skill){
  const S=stage(),Q=[],lag=+(E.LAG||50),W=team.map(()=>S.open());let err='';
  W.forEach((w,i)=>{w.window.__send=s=>Q.push([S.T+lag,i,s]);w.run(`
    opening.hidden=true;$('start').hidden=false;me.r='${team[i]}';$('name').value='P${i}';$('card').requestSubmit();draw=drawTitle=()=>{};runHud=tipTick=()=>{};if(tale)stopTale();if(typeof endPause==='function')endPause=()=>{};if(typeof galaOpen==='function')galaOpen=()=>{};if(typeof galaWords==='function')galaWords=()=>{};${E.TUNE||''};
    save.n.run=1;save.n.t_pro=1;save.deep=save.tier=${+(E.TIER||0)};if(${!!E.GIFTS})for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();me.hp=maxHp(me);me.acted=1;RELIT.start=RELIT.max=0;if(${E.EVO==="0"})evoDue=()=>0;
    NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));window.__hear=s=>hear(JSON.parse(s));
    window.__hit={};window.__sc=[];window.__tl=[];{const f=mobDo;mobDo=(q,k,...a)=>{if(isScene(k))window.__sc.push([now()]);f(q,k,...a);if(MOBS[q.k].boss)window.__tl.push((now()-R.at).toFixed(1)+k+'@'+Math.round(mobHp(q)/q.max*100))};const c=crumble;crumble=(q,...a)=>{const z=window.__sc.at(-1);if(z&&!z[1]&&isScene(q.act?.k))z[1]=now();c(q,...a);window.__tl.push((now()-R.at).toFixed(1)+'무너짐')}}{const h=hurt;hurt=(e,n,q,drip)=>{const b=e.hp;h(e,n,q,drip);if(e.hp<b){const k=q?.k?(q.act?.k||(MOBS[q.k].boss?'부딪힘':q.k)):'땅';window.__hit[k]=(window.__hit[k]||0)+b-e.hp}}}`);
    w.run(`window.document.querySelector=s=>s[0]==='#'?$(s.slice(1)):null;var __t=window.__t,${[...new Set(String(pilot).match(/__[a-z]\w*/g))].filter(k=>k!=='__t').join()};__use=1;(${String(pilot).replace(/window\.__/g,'__')})(${skill});window.__pilot=__pilot`)});
  const all=s=>W.map(w=>w.run(s));/* 화면마다 보스가 같은 공격을 같은 자리에서 하는지: 길잡이와 다른 화면을 견줘요. 전달이 늦은 만큼은 봐줘요. LEAVE=1이면 첫 장면에서 길잡이가 나가요 */
  const seen={n:0,act:0,far:0,props:0,left:0},off=W.map(()=>0);
  const watch=k=>{if(seen.left&&k%40===0)for(const w of W)if(!w.gone)w.run('for(const[u,o]of S.others)if(performance.now()-o.at>4000)S.others.delete(u)'); // 연결이 끊기면 통신이 지워 주는 일
    const V=W.filter(w=>!w.gone).map(w=>w.run(`{const q=mobs.find(q=>MOBS[q.k].boss&&!q.dead);[q?q.act?.k||'-':'x',q?q.x:0,mobs.filter(z=>!z.dead&&PROP2[z.k]).length,leads(),q?isScene(q.act?.k):0]}`)),L=V.find(v=>v[3]);if(!L)return;
    if(E.LEAVE&&!seen.left&&L[4]){seen.left=1;W.filter(w=>!w.gone)[V.indexOf(L)].gone=true;return}
    V.forEach((v,i)=>{seen.n++;const bad=v[0]!==L[0];off[i]=bad?off[i]+50:0;if(off[i]>400)seen.act++;if(!bad&&Math.abs(v[1]-L[1])>90)seen.far++;if(v[2]!==L[2])seen.props++})};
  let from=true,t0=0,out=null;const log=[];
  for(let k=0;k<2400*+(E.MIN||12)&&!out;k++){S.T+=25;while(Q.length&&Q[0][0]<=S.T){const[,i,s]=Q.shift();W.forEach((w,j)=>j!==i&&w.window.__hear(s))}
    for(const w of W){if(w.gone)continue;if(k%2===0)w.window.__pilot();w.tick()}
    if(E.AGREE&&t0&&k%2===0)watch(k);
    if(k%6===0){
      if(from){if(all(`partyN()`).every(n=>n===Math.max(2,W.length))){for(const w of W)if(w.run(`leads()`)){w.run(`{const z=+Object.keys(BOSSES).find(z=>BOSSES[z].includes('${boss}')),d=(LONG.indexOf(z)+1)*PER;let s=1;do{s=1+Math.random()*1e6|0;R.seed=s}while(bossOf(d)!=='${boss}');enterRoom([R.ep+1,s,d,'boss',${W.length},0,tierPick(),0],true)}`);from=false;break}}continue}
      if(!t0){if(all(`!camp()`).every(Boolean)){t0=S.T;for(const w of W)w.run(`relicTo();me.picks=picksTo(R.d-1);for(let k=0;k<300&&(me.picks>0||formDue());k++){if(!formDue())me.offer=offer();takeBless(Math.random()*3|0)}me.hp=maxHp(me);if(bot){bot.mh=me.mh;bot.hp=maxHp(bot)}`)}continue}
      const L=W.filter(w=>!w.gone).map(w=>w.run(`[camp()?2:R.clear?1:0,tally.downs|0]`));if(k%240===0&&E.LOG)log.push(W[0].run(`{const q=mobs[0];q?Math.round(mobHp(q)/q.max*100):0}`));
      if(L.every(q=>q[0])){const win=L.every(q=>q[0]===1);out={win,seen,sec:(S.T-t0)/1000,downs:L.reduce((a,q)=>a+q[1],0),broke:W[0].run(`mobs.find(q=>MOBS[q.k].boss)?.broke|0`),hit:{},sc:W[0].window.__sc.map(z=>z[1]?z[1]-z[0]:-1),max:W[0].run(`mobs[0]?.max|0`),tl:W[0].window.__tl,log,left:win?0:log.at(-1)};for(const w of W)for(const[k,v]of Object.entries(w.window.__hit))out.hit[k]=(out.hit[k]||0)+v/W.length}}}
  return out||{win:false,stuck:1,sec:720,downs:0,broke:0,hit:{},log,state:all(`JSON.stringify({k:R.k,ep:R.ep,d:R.d,lead:leads(),clear:R.clear,wipe:R.wipe,down:[me.down,me.falls,me.spare],F:fighters().map(e=>e.down|0).join(),mobs:mobs.filter(q=>!q.dead).map(q=>[q.k,q.x|0,mobHp(q),q.act?.k])})`).join('\n')}}
if(process.argv[2]==='--job'){process.on('message',([b,t,s])=>{let r;try{r=play(b,t,s)}catch(e){r={error:e.stack.split('\n').slice(0,4).join(' | ')}}process.send(r)});process.send('ready')}
else{const bosses=process.argv[2].split(','),N=+(process.argv[3]||8),skill=+(process.argv[4]||.7),team=(process.argv[5]||six).split(','),jobs=[],got={};for(let i=0;i<N;i++)for(const b of bosses)jobs.push(b);
  const n=Math.min(jobs.length,+(E.JOBS||Math.max(1,require('os').cpus().length)));let live=n;
  const tell=()=>{for(const b of bosses){const L=got[b]||[];if(!L.length)continue;const a=f=>L.reduce((s,q)=>s+f(q),0)/L.length,h={};for(const q of L)for(const k in q.hit)h[k]=(h[k]||0)+q.hit[k]/L.length;const T=L.map(q=>q.sec).sort((x,y)=>x-y);
    console.log(`${b} ${team.length}명 실력${skill}  이김 ${L.filter(q=>q.win).length}/${L.length}  ${a(q=>q.sec).toFixed(0)}초(${T[0].toFixed(0)}~${T.at(-1).toFixed(0)})  쓰러짐 ${a(q=>q.downs).toFixed(1)}  무너뜨림 ${a(q=>q.broke).toFixed(1)}\n   맞은 피해(한 사람) ${Object.entries(h).sort((x,y)=>y[1]-x[1]).map(([k,v])=>k+' '+v.toFixed(0)).join(', ')}${(z=>z.length?`\n   장면 ${z.filter(v=>v>0).length}/${z.length} 성공, ${(z.filter(v=>v>0).reduce((s,v)=>s+v,0)/Math.max(1,z.filter(v=>v>0).length)).toFixed(1)}초`:'')(L.flatMap(q=>q.sc||[]))}`)}};
  for(let i=0;i<n;i++){const c=fork(__filename,['--job']);let b;const next=()=>{b=jobs.shift();if(!b){c.kill();if(!--live)tell();return}c.send([b,team,skill])};c.on('message',r=>{if(r!=='ready'){if(r.error)console.log('ERR',b,r.error);else{(got[b]??=[]).push(r);if(E.AGREE)console.log(b,'견준 수',r.seen?.n,'다른 공격',r.seen?.act,'먼 자리',r.seen?.far,'다른 물건 수',r.seen?.props,r.seen?.left?'길잡이가 나감':'',r.win?'이김':'짐');if(E.LOG||r.stuck)console.log(b,r.stuck?'멈춤 '+r.state:r.win?'이김':'짐',r.sec.toFixed(0)+'초',r.max,(r.tl||[]).join(' '))}}next()})}}
