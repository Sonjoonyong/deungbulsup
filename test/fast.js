// 브라우저 없이 여러 명 판을 아주 빠르게: node fast.js guard,stone,hunter,shade,herb,bard [판수] [실력]
// crew.js와 같은 자동 플레이(pilot.js)를 쓰고 환경값도 같아요: TIER GIFTS NEW VR ONLY DAY FROM BOSSK RELIT SEC LAG LOG.
// 더 있는 것: SECRET=1(숨은 문을 찾아 들어가요), SEED=7(똑같은 판을 다시), PAUSE=8(방을 깰 때마다 사람이 고르고 걷는 초를 더해 어림), TO=16(그 방까지만), PACE=1(지역별 걸린 시간과 쓰러짐), RELIC=0(유물 없이) RELIC=2(유물을 일부러 쓰는 자동 플레이), PATHWAY=0(길 없이) PATHWAY=fire+ice(모두 그 길과 곁길로), MELT=0(합치기 없이), WHO=1(축복과 길이 준 피해의 몫, 색으로)
// BUILD=1(축복, 유물, 큰 등불의 타는 불을 사람처럼 잘 쌓기), FOE=1(보스마다 쓰러지는 데 걸린 시간과 보여 준 공격)
// KEEP=.85(전멸기를 알아채고 지키는 몫, 없으면 .98). QUIZ=up(퀴즈를 늘 맞힘) QUIZ=down(늘 틀림) QUIZ=pow,soft(그 효과들만)
// LAMP=0(큰 등불 없이), VOTE=0~3(모두 그 갈래에만 투표), EVO=0(2차 진화 없이) EVO=1(진화는 고르되 때를 못 맞추는 사람)
const path=require('path'),{fork}=require('child_process'),E=process.env;
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const SETUP=`(({r,i,o,skill,pilot,send})=>{draw=drawTitle=()=>{};if(o.RELIT)RELIT.start=RELIT.max=RELIT.deep=+o.RELIT;if(o.CURVE)Object.assign(CURVE,JSON.parse(o.CURVE));runHud=tipTick=warmTick=()=>{};save.n.run=+!o.NEW;save.deep=save.tier=+(o.TIER||0);save.n.t_pro=1;save.n.t_end=1;if(o.GIFTS)for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();me.hp=maxHp(me);me.acted=1;
  if(o.ONLY){const g=gatesFor;gatesFor=(s,d)=>g(s,d).map(q=>['boss','rest','chief'].includes(q.k)?q:{...q,k:o.ONLY})}
  if(o.LAMP==='0')lampIn=()=>{TL.slots=[]};if(o.VOTE)window.__vote=+o.VOTE;if(o.KEEP)window.__wipe=+o.KEEP;
  if(o.DAY)window.__day=1;if(o.SECRET)window.__seek=1;if(o.VR)Object.defineProperty(me,'vr',{get:()=>camp()?{}:{1:+o.VR[0],2:+o.VR[1],...(o.VR[2]?{4:+o.VR[2]}:{})},set(){}});
  if(o.HITS){window.__h={};window.__a={};const h=hurt;hurt=(e,n,q,drip)=>{const b=e.hp,s0=e.sh>0?e.sh:0,iv=(e.inv||0)>now();h(e,n,q,drip);if(camp())return;const k=(q?.k?(q.act?.k||q.k):'땅'),z=window.__h[k]??=[0,0,0,0];if(iv)z[3]++;else{z[0]++;z[1]+=Math.max(0,b-e.hp)/maxHp(e);z[2]+=Math.max(0,s0-(e.sh||0))/maxHp(e)}};const m=mobDo;mobDo=(q,k,...a)=>{const z=window.__a[k]??=[0,0];z[0]++;const r=m(q,k,...a);const A=q.act;soon(ACT[k].w+.05,()=>{if(q.act===A&&!q.dead)z[1]++});return r}}
  if(o.EVO==='0')EVO_AT=()=>[0,999,999];if(o.EVO==='1')window.__plain=1;
  if(o.RELIC==='0'){relicDue=()=>0;relicHeft=()=>1}if(o.PATHWAY==='0')pwDue=()=>0;else if(o.PATHWAY)pwOffers=()=>{const n=Object.keys(me.pw).length,[a,b]=pwRoads(),F=o.PATHWAY.split('+');return !a?[F[0]+'0']:n>=3&&!b?[(F[1]||PATH_KEYS.find(k=>k!==a))+'0']:b?[...pwNext(a).filter(k=>pwPart(k)==='z'),...pwNext(b)]:pwNext(a)};if(o.MELT==='0')meltReady=()=>false;if(o.WHO){const h0=harm;me.who={};harm=(d,n,c)=>{const a=tally.dmg;h0(d,n,c);if(tally.dmg>a)me.who[c]=(me.who[c]||0)+tally.dmg-a}}window.__use=o.RELIC==='2';
  if(o.QUIZ){const L=o.QUIZ.split(','),qt=quizTick;quizTick=dt=>{if(!camp()&&fates.seed===R.seed&&(L[0]==='up'||L[0]==='down'))addBit(resBit(0,L[0]==='up'?1:2)|resBit(1,L[0]==='up'?1:2));return qt(dt)};if(L[0]!=='up'&&L[0]!=='down')quizLive=()=>quizOn()?L.map(k=>QFX.findIndex(q=>q.k===k)):[]}
  /* BUILD=1: 사람처럼 잘 쌓기. 피해가 큰 축복과 이미 고른 것부터 골라요 */
  const WORTH={edge:6,crit:6,haste:6,spark:5,burn:4,clear:4,wick:3,gap:3,knot:3,ring:2,blast:1.5,bark:1.5,dusk:6,alone:5,thread:5,baton:5,step:4,breath:4,blade:4,pet:4,boots:3,cinder:3},good=L=>{let b=0,v=-1;L.forEach((k,i)=>{const q=BLESS[k],z=(WORTH[k]||1)*(q?.j?5:1)*(q?.two?9:1)*(me.bl[k]?1.4:1);if(z>v){v=z;b=i}});return b};if(o.BUILD)window.__good=()=>good(me.offer||[]);
  /* 보스와 중간 보스마다 [방, 이름, 처음 맞은 때부터 쓰러질 때까지 초, 보여 준 공격의 가짓수, 공격 횟수] */
  const foe=new Map();window.__foe=()=>[...foe.values()];const watch=()=>{for(const q of mobs)if((MOBS[q.k].boss||q.chief)&&q.max>mobHp(q)){const id=R.ep+'/'+q.id;let z=foe.get(id);if(!z)foe.set(id,z={d:R.d,k:q.k,c:q.chief?1:0,t0:now(),t:0,a:new Set(),n:0,last:null,dead:0,max:q.max});if(z.dead)continue;if(q.act&&q.act.t0!==z.last){z.last=q.act.t0;z.a.add(q.act.k);z.n++}z.t=now()-z.t0;if(q.stun>now())z.s=(z.s|0)+1;z.f=(z.f|0)+1;z.b=q.broke|0;if(q.dead||mobHp(q)<=0)z.dead=1;z.hp=mobHp(q)/q.max}};
  let got=0;const F={watch,full:n=>partyN()===Math.max(2,n),jump(d){if(!leads())return false;R.d=d-1;R.seed=0;const s=o.BOSSK?[...Array(9999).keys()].map(()=>1+Math.random()*1e6|0).find(s=>(R.seed=s,bossOf(d)===o.BOSSK)):1+Math.random()*1e6|0;enterRoom([R.ep+1,s,d,stepOf(d)===PER?'boss':stepOf(d)===4?'chief':'hunt',o.CREW,0,tierPick(),relitStart(tierPick())],true);return true},
    gifted(){if(got||!o.FROM||camp())return;got=1;me.picks=picksTo(R.d-1);for(let k=0;k<400&&(me.picks>0||formDue());k++){if(!formDue())me.offer=offer();takeBless(o.BUILD&&!formDue()?good(me.offer):Math.random()*3|0)}if(o.BUILD)for(let i=0;i<30&&relicDue();i++)takeRelic(good(relicOffer()));relicTo(R.d-1);pathTo();if(o.BUILD){const p=25*(partOf(R.d)-1);TL.p=[Math.min(120,p),0,0,Math.max(0,p-120)]}{const c=R.clear;R.clear=1;while(meltAny());R.clear=c}me.hp=maxHp(me);if(bot){bot.mh=me.mh;bot.hp=maxHp(bot)}S.cp=null;atDoor=null;lightCheck()/* 받은 것을 체크포인트에 적어요. 안 그러면 전멸할 때마다 축복 없이 다시 시작해요 */},
    where:()=>[R.d,R.k,R.clear,me.down?1:0,me.hp/maxHp(me),tally.downs,R.fl,R.ep,Object.keys(me.bl).length,me.rel?Object.keys(me.rel).length:0]};
  NET.kind='test';NET.put=()=>send(i,JSON.stringify(mine(true)));F.hear=s=>hear(JSON.parse(s));Object.assign(F,eval(pilot)(skill,window));return F})`;
/* pilot.js는 창의 이름표(window.__x)로 말을 나눠요. 여기서는 창이 여럿이라 안쪽 이름으로 바꿔요 */
const PILOT=()=>{const s=String(require('./pilot')),names=[...new Set(s.match(/\b__\w+/g))];return`((skill,__w)=>{var ${names.map(n=>`${n}=__w.${n}`).join()};(${s.replace(/window\.(__\w+)/g,'$1')})(skill);return{pilot:__pilot,note:__note,sum:__sum}})`};
function play({team,n,skill}){
  const stage=require('./stage'),pilot=PILOT(),seed=(+E.SEED||(Math.random()*1e9|0))+n*977,random=rngOf(seed),DAY=E.DAY?20800+n:0;
  const o={KEEP:E.KEEP,QUIZ:E.QUIZ,BUILD:E.BUILD,HITS:E.HITS,RELIT:E.RELIT,CURVE:E.CURVE,NEW:E.NEW,TIER:E.TIER,GIFTS:E.GIFTS,VR:E.VR,ONLY:E.ONLY,FROM:E.FROM,CREW:team.length,BOSSK:E.BOSSK,RELIC:E.RELIC,EVO:E.EVO,PATHWAY:E.PATHWAY,MELT:E.MELT,LAMP:E.LAMP,VOTE:E.VOTE,RELIC:E.RELIC,DAY,SECRET:E.SECRET,WHO:E.WHO},Q=[];let now=5000;
  const W=team.map((r,i)=>{const w=stage({random,date:DAY?DAY*864e5-now:undefined});w.join({r,name:'P'+i,c:i});return w}),send=(i,s)=>Q.push([now+(+E.LAG||50),i,s]);
  const F=W.map((w,i)=>w.run(SETUP)({r:team[i],i,o,skill,pilot,send}));let from=+E.FROM||0,to=+E.TO||99,L,hold=0,stuck='';
  const rooms=[];let cur=null;const STEP=25;
  for(let k=0;k<60*60*40*4;k++){now+=STEP;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();for(let j=0;j<F.length;j++)if(j!==i)F[j].hear(s)}
    for(let j=0;j<W.length;j++){if(k%2===j%2&&!(hold>now))F[j].pilot();W[j].step(STEP)}
    if(k%6===0){if(from&&F.every(f=>f.full(F.length))&&F.some(f=>f.jump(from)))from=0;F[0].watch();for(const f of F){f.gifted();f.note()}
      const q=F[0].where();if(cur?.ep!==q[7]){if(cur){rooms.push(cur);if(+E.LOG>1)console.error(`판${n} ${cur.d}${cur.k} ${Math.round(cur.t)}초${cur.downs?' 쓰러짐 '+cur.downs:''}${q[0]<=cur.d&&q[1]!=='camp'?' 전멸':''}`)}cur={ep:q[7],d:q[0],k:q[1],t0:now,t:0,downs:0,low:1,clear:0};cur.d0=F.map(f=>f.where()[5])}
      if(q[1]!=='camp'){if(q[2]&&!cur.clear){cur.clear=now;if(E.PAUSE)hold=now+E.PAUSE*1000}cur.t=(now-cur.t0)/1000;cur.downs=F.reduce((a,f,i)=>a+f.where()[5]-cur.d0[i],0)}
      if(q[0]>to)break;if(cur.t>(+E.STALL||400)){stuck=W[0].run('JSON.stringify({d:R.d,k:R.k,z:zoneOf(R.d),turn:R.turn,tk:R.tk,tp:R.tp,tx:R.tx|0,tb:R.tb,wave:R.wave,W,mobs:alive().map(q=>[q.k,q.x|0,mobHp(q)|0,q.max,q.el]).slice(0,14),me:fighters().map(e=>[e.x|0,e.y|0,e.down?1:0,e.load])})');break}
      if(k%240===0){L=F.map(f=>f.sum());if(L.every(q=>q.over))break}}}
  if(E.HITS){const w=W[0].win;console.log('적 공격 [시작,끝까지]',JSON.stringify(w.__a));for(let i=0;i<W.length;i++)console.log(team[i],'[맞음, 닳은 몫, 막은 몫, 구르기로 지나감]',Object.entries(W[i].win.__h).sort((a,b)=>b[1][1]-a[1][1]).slice(0,9).map(([k,v])=>`${k} ${v[0]}/${v[1].toFixed(1)}/${v[2].toFixed(1)}/${v[3]}`).join('  '))}
  L=F.map(f=>f.sum());const errs=W.flatMap(w=>w.errs).map(e=>e.message||String(e));rooms.push(cur);const lamp=W[0].run('typeof TL==="object"?TL.p.join("/"):""');
rooms.push(cur);
  if(E.FOE){const o=W[0].win.__foe();for(const z of o)console.log('보스',team.length,z.d+(z.c?'중간':'보스'),z.k,Math.round(z.t)+'초',z.dead?'잡음':'못잡음'+Math.round(z.hp*100)+'%','공격',z.n+'번',z.a.size+'가지','멈춤',Math.round(100*(z.s|0)/(z.f||1))+'%','무력화',z.b|0)}
  if(E.WHO){const t=W.map(w=>w.run('[tally.dmg,JSON.stringify(me.who),tally.heal,Object.keys(me.pw).join()]'));console.log('누가',t.map(([d,j,h],i)=>team[i]+' '+Math.round(d/1000)+'k 회복'+Math.round(h)+' '+Object.entries(JSON.parse(j)).sort((a,b)=>b[1]-a[1]).slice(0,4).map(([c,v])=>c+' '+Math.round(v/d*100)+'%').join(' ')).join(' | '))}
  return{team,stuck,lamp,L,over:L.every(q=>q.over)||cur.d>to,rooms:rooms.filter(q=>q.k!=='camp'),seed,errs:errs.slice(0,3),min:(rooms.filter(q=>q.k!=='camp').reduce((a,q)=>a+q.t,0))/60}}
if(require.main!==module)module.exports={SETUP,PILOT,rngOf}; // frames.js 들이 함께 써요
else if(process.send){process.on('message',j=>{let r;try{r=play(j)}catch(e){r={team:j.team,bad:e.stack}}process.send(r)})}
else{
  const teams=process.argv[2].split(/\s+/).map(s=>s.split(',')),N=+(process.argv[3]||4),skill=+(process.argv[4]||.7),jobs=[],sum=new Map(),end=Date.now()+1000*(+E.SEC||1e6);
  for(let n=0;n<N;n++)for(const team of teams)jobs.push({team,n,skill});
  const CPU=Math.max(1,Math.min(+E.CPU||require('os').cpus().length,jobs.length)),pace={};let live=CPU;
  const tell=()=>{for(const[k,s]of sum){console.log(`${k}  ${s.win}/${s.n}  평균 ${(s.min/s.n).toFixed(1)}분${s.win?`(깬 판 ${(s.winMin/s.win).toFixed(1)}분)`:''}  쓰러짐 ${s.downs.map(v=>(v/s.n).toFixed(1)).join(' ')}  무너뜨림 ${(s.broke/s.n).toFixed(1)}  피해 ${s.dmg.map(v=>Math.round(v/s.n*100)+'%').join(' ')}${s.lost.length?'  진 곳 '+s.lost.join(' '):''}`)}
    if(E.PACE){for(const[p,q]of Object.entries(pace))console.log(`  지역${p}: 방 하나 ${(q.t/q.n).toFixed(0)}초, 쓰러짐 ${(q.downs/q.n).toFixed(2)}, 종류별 ${Object.entries(q.k).map(([k,v])=>`${k} ${Math.round(v[0]/v[1])}초/${(v[2]/v[1]).toFixed(1)}`).join(' ')}`)}process.exit()};
  for(let i=0;i<CPU;i++){const c=fork(__filename,[],{env:E});const next=()=>{if(!jobs.length||Date.now()>end){c.kill();if(!--live)tell();return}c.send(jobs.shift())};
    c.on('message',r=>{if(r.bad){console.log('ERR',r.team.join(),r.bad.split('\n').slice(0,4).join(' | '));return next()}for(const e of r.errs)console.log('ERR',e);const q=r.L[0],k=r.team.join('+'),s=sum.get(k)||sum.set(k,{n:0,win:0,min:0,winMin:0,downs:r.team.map(()=>0),dmg:r.team.map(()=>0),lost:[],broke:0}).get(k);
      if(!r.over)console.log('멈춤',k,'SEED',r.seed,r.stuck);s.n++;s.min+=r.min;s.broke+=q.broke|0;if(q.end===2){s.win++;s.winMin+=r.min}else s.lost.push(q.last);r.L.forEach((z,i)=>{s.downs[i]+=z.downs||0;s.dmg[i]+=(z.dmg||0)/Math.max(1,r.L.reduce((a,b)=>a+(b.dmg||0),0))});
      for(const m of r.rooms){const p=Math.ceil(m.d/8),z=pace[p]??={n:0,t:0,downs:0,k:{}};z.n++;z.t+=m.t;z.downs+=m.downs;const y=z.k[m.k]??=[0,0,0];y[0]+=m.t;y[1]++;y[2]+=m.downs}
      if(E.LOG)console.log(k,q.end===2?'WIN':'LOSE',r.min.toFixed(1)+'분','SEED',r.seed,'등불',r.lamp,r.rooms.map(m=>`${m.d}${m.k.slice(0,2)}${Math.round(m.t)}${m.downs?'x'+m.downs:''}`).join(' '));next()});next()}}
