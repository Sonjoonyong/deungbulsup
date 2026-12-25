// 여러 명 판을 화면과 인터넷 없이 빠르게 여러 판: node crew.js guard,hunter [판수] [실력]
// 한 쪽에 게임을 사람 수만큼 띄우고 시계 하나로 함께 돌려요. 소식은 50ms 늦게 건네요. LAG로 바꿀 수 있어요
// 조합을 띄어 쓰면 한꺼번에 재요: node crew.js "guard,hunter bard,shade" 6. TIER, GIFTS, NEW, VR은 sim.js와 같아요. ONLY=walk면 싸우는 방이 모두 그 방이에요. DAY=1이면 판마다 다른 날의 오늘의 숲이에요. FROM=12면 축복을 받은 채 12번째 방(마지막 보스)부터 시작해요. BOSSK=stag면 그 보스만. STYLE=bet, oath, mix면 축복 대신 내기나 맹세를 골라요. SEC=60이면 60초 뒤로는 새 판을 시작하지 않아요
const {chromium}=require('./need')('playwright'),fs=require('fs'),http=require('http'),path=require('path'),pilot=require('./pilot');
const teams=process.argv[2].split(/\s+/).map(s=>s.split(',')),N=+(process.argv[3]||4),skill=+(process.argv[4]||.7),E=process.env,ROOT=path.join(__dirname,'..');
const srv=http.createServer((q,r)=>{const u=q.url.split(/[?#]/)[0];if(u==='/crew'){r.setHeader('content-type','text/html');r.end('<!doctype html><body></body>');return}
  try{const f=path.join(ROOT,u==='/'?'index.html':u);r.setHeader('content-type',f.endsWith('.css')?'text/css':f.endsWith('.js')?'text/javascript':'text/html');r.end(fs.readFileSync(f))}catch{r.statusCode=404;r.end()}});
srv.listen(0,'127.0.0.1',async()=>{
  const b=await chromium.launch(),url=`http://127.0.0.1:${srv.address().port}`,sum=new Map();
  let dayN=20800;const one=async team=>{const DAY=E.DAY?++dayN:0;
    const c=await b.newContext({viewport:{width:900,height:500}}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',team.join(),e.message,(e.stack||'').split('\n').slice(1,3).join('|')));
    await p.addInitScript(()=>{window.PEER_OPTS={};performance.now=()=>window.top.__T;if(window===window.top){window.__T=5000;return}let q=[];window.requestAnimationFrame=f=>q.push(f);window.__frame=()=>{const L=q;q=[];for(const f of L)f(window.top.__T)}});
    await p.route(/^https:/,r=>r.abort());await p.goto(url+'/crew');
    await p.evaluate(n=>Promise.all(Array.from({length:n},()=>new Promise(ok=>{const f=document.createElement('iframe');f.width=900;f.height=500;f.src='/';f.onload=ok;document.body.append(f)}))),team.length);
    const F=p.frames().filter(f=>f!==p.mainFrame());
    for(const[i,f]of F.entries()){await f.evaluate(({r,i,o})=>{const $=s=>document.querySelector(s);$('#opening').hidden=true;$('#start').hidden=false;$(`[data-r=${r}]`).click();$('#name').value='P'+i;$('#card').requestSubmit();
        draw=drawTitle=()=>{};if(o.RELIT){RELIT.from=0;RELIT.start=RELIT.max=+o.RELIT}runHud=tipTick=()=>{};save.n.run=+!o.NEW;save.deep=save.tier=+(o.TIER||0);if(o.GIFTS)for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();me.hp=maxHp(me);me.acted=1;
        if(o.ONLY){const g=gatesFor;gatesFor=(s,d)=>g(s,d).map(q=>['boss','rest','chief'].includes(q.k)?q:{...q,k:o.ONLY})}
        if(o.DAY){window.__day=1;Date.now=()=>o.DAY*864e5}
        if(o.VR){Object.defineProperty(me,'vr',{get:()=>camp()?{}:{1:+o.VR[0],2:+o.VR[1]},set(){}})}
        /* FROM: 그 방까지 온 것처럼 축복을 받고 시작 */
        let got=0;window.__style=o.STYLE;window.__full=n=>partyN()===Math.max(2,n);window.__jump=d=>{if(!leads())return false;R.d=d-1;R.seed=0;const s=o.BOSSK?[...Array(999).keys()].map(()=>1+Math.random()*1e6|0).find(s=>(R.seed=s,bossOf(d)===o.BOSSK)):1+Math.random()*1e6|0;enterRoom([R.ep+1,s,d,stepOf(d)===PER?'boss':'hunt',o.CREW,0,tierPick()],true);return true};
        window.__gifted=()=>{if(got||!o.FROM||camp())return;got=1;me.picks=picksTo(R.d-1);for(let k=0;k<400&&(me.picks>0||me.pot||formDue());k++){if(!formDue()){me.offer=offer();me.bet=me.oath=null;betNow();oathNow()}takeBless(__choose());toss=null}if(me.pot)bankPot();me.hp=maxHp(me);if(bot){bot.mh=me.mh;bot.hp=maxHp(bot)}};
        NET.kind='test';NET.put=()=>top.__send(i,JSON.stringify(mine(true)));window.__hear=s=>hear(JSON.parse(s))},{r:team[i],i,o:{RELIT:E.RELIT,NEW:E.NEW,TIER:E.TIER,GIFTS:E.GIFTS,VR:E.VR,ONLY:E.ONLY,FROM:E.FROM,CREW:team.length,BOSSK:E.BOSSK,STYLE:E.STYLE,DAY}});await f.evaluate(pilot,skill)}
    if(E.FROM)await p.evaluate(d=>{window.__from=d},+E.FROM);
    let out;for(let k=0;k<2500&&!out;k++)out=await p.evaluate(lag=>{const W=Array.from(frames),Q=window.__Q??=[];window.__send??=(i,s)=>Q.push([__T+lag,i,s]);
      for(let i=0;i<300;i++){__T+=1000/40;while(Q.length&&Q[0][0]<=__T){const[,i,s]=Q.shift();W.forEach((w,j)=>j!==i&&w.__hear(s))}for(const w of W){if(i%2===0)w.__pilot();w.__frame()}if(i%6===0){if(top.__from&&W.every(w=>w.__full(W.length))&&W.some(w=>w.__jump(top.__from)))top.__from=0;for(const w of W)w.__gifted();for(const w of W)w.__note()}}
      const L=W.map(w=>w.__sum());return L.every(q=>q.over)?L:null},+(E.LAG||50));
    if(!out){console.log('멈춤',team.join(),JSON.stringify(await p.evaluate(()=>Array.from(frames).map(w=>w.__sum()))));await c.close();return}
    const q=out[0],k=team.join('+'),s=sum.get(k)||sum.set(k,{n:0,win:0,min:0,downs:team.map(()=>0),dmg:team.map(()=>0),lost:[],broke:0}).get(k);s.broke+=q.broke|0;
    s.n++;s.min+=q.min;if(q.end===2)s.win++;else s.lost.push(q.last);out.forEach((z,i)=>{s.downs[i]+=z.downs;s.dmg[i]+=z.dmg/Math.max(1,out.reduce((a,b)=>a+b.dmg,0))});if(E.LOG)console.log(DAY?await F[0].evaluate(d=>omensOf(DAY0+d).map(o=>o.k).join('+'),DAY):'',k,q.end===2?'WIN':'LOSE',q.min.toFixed(1)+'분',q.line);
    await c.close()};
  const jobs=[];for(let i=0;i<N;i++)for(const t of teams)jobs.push(t);const end=Date.now()+1000*(+E.SEC||1e6),w=async()=>{while(jobs.length&&Date.now()<end)await one(jobs.shift())};await Promise.all([w(),w(),w(),w()]);
  const tell=()=>{for(const t of teams){const k=t.join('+'),s=sum.get(k);if(s&&!s.told){s.told=1;console.log(`${k}  ${s.win}/${s.n}  ${(s.min/s.n).toFixed(1)}분  쓰러짐 ${s.downs.map(v=>(v/s.n).toFixed(1)).join(' ')}  무너뜨림 ${(s.broke/s.n).toFixed(1)}  피해 ${s.dmg.map(v=>Math.round(v/s.n*100)+'%').join(' ')}${s.lost.length?'  진 곳 '+s.lost.join(' '):''}`)}}};
  tell();  await b.close();process.exit()});
