// 따로 실행되는 부가 기능. 서버가 없으면 게임 본체의 함수와 화면을 그대로 둔다.
(() => {
  'use strict';
  const api = window.forestRank;
  if (!api) return;
  let run=null, current=0, restoring=false;
  const originalRoom=enterRoom, originalPanel=dayPanel, originalWake=wakeRun;
  const near=ms=>[...S.others.values()].filter(o=>o.r && performance.now()-o.at<ms && (!o.lob||now()-(LOB.went??-99)<8));
  const crew=()=>[uid,...near(5500).map(o=>o.u)].sort();
  // 오늘의 숲과 시련은 출발한 주, 모험은 끝난 주를 연다. 한국 시간 토요일 18시 기준.
  function rankWeek(){
    const d=Math.floor((Date.now()-9*3600000)/86400000);
    return d-(d+5)%7;
  }
  const nap=ms=>new Promise(done=>setTimeout(done,ms));
  // ----- 오늘의 숲: 출발을 알리고 지나온 방을 적는다 -----
  // 창을 닫았다가 이어 해도, 친구가 잠깐 끊겨도 순위에 오르게 기기에 적어 둔다. 판은 me.pid로, 돌아온 친구도 pid로 알아본다(다시 열면 uid는 바뀐다)
  const KEPT='dbs_rank_day';
  const hold=()=>{try{const {d,members,seat,pids,week,deep,path,failed,id,pid}=run;localStorage.setItem(KEPT,JSON.stringify({d,members,seat,pids,week,deep,path,failed,id,pid}))}catch{}};
  function begin(){
    const a=run={d:dayOf(R.seed),members:[],seat:uid,pids:{},week:rankWeek(),deep:R.t,path:[],failed:'',pid:me.pid},ep=R.ep;
    if(!me.in||tally.late||R.bk||R.k==='halt'){a.failed='처음부터 함께한 판만 랭킹에 올라가요.';return}
    a.ready=(async()=>{
      // 막 떠난 참이라 친구의 소식이 늦을 수 있다. 사람 수가 맞을 때까지 잠깐 기다린다
      for(let i=0;i<12&&crew().length!==R.n&&run===a;i++)await nap(1000);
      if(run!==a)return null;
      a.members=crew();
      for(const wait of [0,2000,5000,12000]){
        if(wait)await nap(wait);
        try{a.id=(await api.request('start',{day:a.d,ep,deep:a.deep,members:a.members,seat:uid})).run;if(run===a)hold();return a.id}
        catch(e){if(e.code)break}
      }
      a.failed='출발할 때 순위 서버에 연결하지 못해 이번 판은 랭킹에 올릴 수 없어요.';return null;
    })();
  }
  wakeRun=function(z){
    restoring=true;run=null;
    try{
      const k=JSON.parse(localStorage.getItem(KEPT)||'null'),state=z.d+100*z.bk,i=k?.path?.lastIndexOf(state);
      if(dayOf(z.seed)&&k?.id&&k.pid===z.pid&&k.d===dayOf(z.seed)&&i>=0)run={...k,path:k.path.slice(0,i+1),ready:Promise.resolve(k.id)};
    }catch{}
    return originalWake.apply(this,arguments)};
  const known=(a,o)=>a.members.includes(o.u)||!!o.pid&&Object.values(a.pids).includes(o.pid);
  // 적어 둔 사람과 새로 온 사람을 가린다. 새로 온 사람이 있으면 인원이 다른 판이라 순위에 넣지 않는다
  function watch(){
    const a=run;if(!a||!a.members.length||camp())return;
    for(const o of near(3000))if(a.members.includes(o.u)&&o.pid)a.pids[o.u]=o.pid;
    a.pids[a.seat]=me.pid;
    if(!a.failed&&near(3000).some(o=>o.pid&&o.ep===R.ep&&!known(a,o)))a.failed='도중에 새 친구가 들어와 이번 판은 랭킹에 올라가지 않아요.';
    if(a.id)hold();
  }
  setInterval(watch,1500);
  const seats=a=>a.members.flatMap((u,i)=>u===a.seat||near(3000).some(o=>o.u===u||o.pid&&o.pid===a.pids[u])?[i]:[]);
  enterRoom=function(...args){
    const wasCamp=camp(), previous=tally, was=run, answer=originalRoom.apply(this,args);
    try {
      if(camp()){run=null;restoring=false;return answer}
      if(wasCamp && !restoring && tally!==previous && R.d===1 && dayOf(R.seed)===today())begin();
      restoring=false;
      if(run && !run.failed) {
        if(dayOf(R.seed)!==run.d || run.deep!==R.t)run.failed='이번 판은 랭킹에 올릴 수 없어요.';
        else {
          const state=R.d+100*R.bk;
          if(run.path.at(-1)!==state)run.path.push(state);
        }
        if(run.id)hold();
      }
    }catch{run=null;restoring=false}
    return answer;
  };
  // ----- 끝나면 저절로 올린다 -----
  // 이름을 정하는 화면(js/guild.js)에서 공개된다고 알린 이름만 보낸다. finish 하나에 함께 실어서, 끊겨도 한 번에 다시 간다
  const label=job=>{const z=guildPass();return z&&z.names[job]?{as:{...z,job}}:{}};
  const LATE='접수가 마감됐거나 조건이 맞지 않아 올리지 못했어요. 개인 기록은 저장했어요.';
  const points=r=>r.score.toLocaleString('ko-KR')+'점';
  const told=(r,first='')=>first+(r.rank?(r.top?'이번 주 최고 기록으로 랭킹 '+r.rank+'위에 올랐어요.':'랭킹에는 이번 주 최고 기록이 그대로 있어요. 지금 '+r.rank+'위예요.'):'랭킹에 올렸어요.');
  function again(box,f){const b=document.createElement('button');b.type='button';b.textContent='다시 시도';b.style.marginLeft='8px';b.onclick=()=>{box.textContent='랭킹에 올리는 중…';f()};box.append(b)}
  async function submit(a,z,count,box) {
    const live=()=>current===a.no,tell=text=>{if(live())box.textContent=text};
    const deadline=(z.D+1)*86400000-7*3600000,id=await a.ready;
    if(!id||a.failed||a.deep!==z.deep||a.d!==z.D){tell(a.failed||'이번 판은 랭킹에 올릴 수 없어요. 개인 기록은 저장했어요.');return}
    const data={run:id,day:z.D,win:z.win,rooms:z.rooms,relit:count,path:a.path,...label(a.job)};
    // 결과를 보내지 못하고 떠난 친구는 기다리다가 빼고 다시 보낸다
    for(const wait of [0,8000,20000,60000,120000]){
      if(wait)await nap(wait);
      let r;
      try{r=await api.finish({data:{...data,here:wait?seats(a):a.here},deadline})}
      catch(e){tell(e.code?LATE:'지금은 연결이 안 돼요. 마감 전에 이 브라우저로 다시 열면 저절로 올라가요.');return}
      if(r.status==='mismatch'){tell('팀원끼리 결과가 달라 랭킹에 올라가지 않아요. 개인 기록은 저장했어요.');return}
      if(r.status==='pending'){tell('함께한 친구의 결과를 기다리고 있어요. 모이면 저절로 올라가요.');continue}
      tell(told(r,'공식 '+points(r)+' · '));grown(box,live);return;
    }
  }
  // 결과 화면의 기록 칸 아래에 붙이는 자리
  function place(hash,size,week){
    const box=document.createElement('div');box.style.cssText='flex:1 1 100%';box.setAttribute('role','status');box.textContent='랭킹에 올리는 중…';
    const link=document.createElement('a');link.href='../rank/index.html?size='+size+'&week='+week+hash;link.textContent='랭킹 보기 ↗';link.target='_blank';link.rel='noopener';link.style.color='#9deacb';
    document.getElementById('endD').append(box,link);
    return box;
  }
  // 모험: 며칠에 걸쳐 이어 해도 끝났을 때 한 번만 알린다. 시련은 출발할 때 시각을, 끝나면 결과를 알린다.
  let attempt;
  forestTrial.begin=()=>{
    const data={mode:'trial',day:today()};
    attempt={data,week:rankWeek(),job:me.r,deadline:Date.now()+86400000,ready:api.request('start',{...data,size:1}).catch(e=>e.code?null:nap(800).then(()=>api.request('start',{...data,size:1}))).catch(()=>null)};
  };
  forestTrial.report=async stats=>{
    const a=attempt,host=$('endD'),rank=document.createElement('strong');
    host.replaceChildren(rank);
    const box=place('#trial',1,a?.week??rankWeek()),tell=s=>{box.textContent=s};
    const start=await a?.ready;
    if(!start){tell('출발 기록을 확인하지 못해 순위를 볼 수 없어요. 개인 최고 기록은 이 기기에 남아요.');return}
    const data={...a.data,run:start.run},no=++current;
    const send=async()=>{
      try{
        const r=await api.finish({data:{...data,...stats,...label(a.job)},deadline:a.deadline});
        if(current!==no)return;
        rank.textContent=r.rank?(r.status==='published'?'이번 주 내 최고 '+points({score:r.best})+' · ':'올리면 ')+r.rank+'위':'순위 집계 중';
        tell(r.status!=='published'?'이름을 정하면 랭킹에 올라가요.':r.best===r.score?'이번 주 최고 기록으로 랭킹에 올랐어요.':'랭킹에는 이번 주 최고 기록이 그대로 있어요.');
        grown(box,()=>current===no)
      }catch(e){tell(e.code?LATE:'지금은 연결이 안 돼요. 다시 열면 저절로 올라가요.');if(!e.code)again(box,send)}
    };
    await send()
  };
  const originalQuest=questPanel;
  questPanel=function(z){
    const answer=originalQuest.apply(this,arguments);
    if(z)questSubmit({...z,mode:'quest',day:today(),end:Date.now()},{id:++current,job:me.r},place('',z.size,rankWeek()));
    return answer;
  };
  async function questSubmit(data,a,box){
    const live=()=>current===a.id,deadline=data.end+86400000;
    try{const r=await api.finish({data:{...data,...label(a.job)},deadline});if(live()){box.textContent=told(r);grown(box,live)}}
    catch(e){if(!live())return;box.textContent=e.code?LATE:'지금은 연결이 안 돼요. 하루 안에 다시 열면 저절로 올라가요.';if(!e.code)again(box,()=>questSubmit(data,a,box))}
  }
  dayPanel=function(z){
    const result=originalPanel.apply(this,arguments);
    const a=run;run=null;
    if(z&&a&&!tally.late){
      a.job=me.r;a.no=++current;a.here=a.members.length?seats(a):undefined;
      const box=place('#daily',a.members.length,a.week);
      submit(a,z,tally.relit,box);
    }
    return result;
  };
  // ----- 모험단: 쌓인 점수와 순위 -----
  // 순위는 대기 숲에 있을 때와 판이 끝났을 때만 묻는다. 싸우는 동안에는 받아 둔 것을 쓴다.
  // 1~10위의 표시(tag)와 순위를 들고 있다가, 친구가 알려 준 tag를 서버의 순위에서 찾아 이름 옆에 트로피와 메달을 붙인다(js/trophy.js)
  let at=0,asking=null;
  const G=window.forestGuild={rows:[],mine:null,ranks:new Map(),tag:''};
  const gid=()=>guildPass()?.guild.id;
  function pull(force){
    if(asking||!force&&Date.now()-at<120000)return asking;
    const id=gid();
    return asking=api.request('guilds',{day:today(),...(id?{gid:id}:{})}).then(({rows=[]})=>{
      at=Date.now();G.rows=rows;G.mine=rows.find(r=>r.mine)||null;G.tag=G.mine?.tag||'';G.ranks=new Map(rows.filter(r=>r.rank<=10).map(r=>[r.tag,r.rank]));
      me.acted=1;guildChip();return G},()=>{at=Date.now()-90000;return null}).finally(()=>{asking=null})
  }
  G.pull=pull;
  // 결과 화면에 쌓인 점수를 한 줄 더한다
  async function grown(box,live){
    const was=G.mine?.score;if(asking)await asking;const z=(await pull(true))?.mine;if(!z||!live())return;
    const line=document.createElement('b');line.className='guildUp';line.textContent='모험단 점수 '+points(z)+(was!==undefined&&z.score>was?' (+'+(z.score-was).toLocaleString('ko-KR')+')':'')+' · '+z.rank+'위';
    box.prepend(line)
  }
  // 처음 보는 모험단의 친구가 오면 한 번 더 묻는다
  const met=new Set();
  setInterval(()=>{
    if(!me.in||!camp()||document.hidden)return;
    const fresh=Date.now()-at>15000&&near(3000).filter(o=>o.gt&&!met.has(o.gt));
    if(fresh.length)for(const o of fresh)met.add(o.gt);
    pull(!!fresh.length)
  },3000);
  // 이름을 정하거나 바꾸면 지난 기록에도 바로 보이게 알린다. 기록을 보낸 적이 없는 사람은 첫 기록과 함께 간다
  const NAMED='dbs_rank_named';let telling;
  const tellNames=async()=>{
    const z=guildPass();if(!z||!api.known())return;const s=JSON.stringify([z.guild,z.names]);
    try{if(localStorage.getItem(NAMED)===s)return;await api.request('name',{day:today(),as:z});localStorage.setItem(NAMED,s);pull(true)}catch(e){if(!e.code)telling=setTimeout(tellNames,30000)}
  };
  window.forestNamed=()=>{clearTimeout(telling);telling=setTimeout(tellNames,600)};
  window.forestNamed();
  // 계정을 지우면 이 기기로 올린 이름과 쌓인 점수도 순위 서버에서 지운다
  window.forestForget=async()=>{if(!api.known())return;await api.request('forget',{day:today()});try{localStorage.removeItem(NAMED)}catch{}};
})();
