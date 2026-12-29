// 따로 실행되는 부가 기능. 서버가 없으면 게임 본체의 함수와 화면을 그대로 둔다.
(() => {
  'use strict';
  const api = window.forestRank;
  if (!api) return;
  let run=null, current=0, restoring=false;
  const originalRoom=enterRoom, originalPanel=dayPanel, originalWake=wakeRun;
  const crew=()=>[uid,...[...S.others.values()].filter(o=>o.r && performance.now()-o.at<5500 &&
    (!o.lob||now()-(LOB.went??-99)<8)).map(o=>o.u)].sort();
  // 오늘의 숲과 시련은 출발한 주, 모험은 끝난 주를 연다. 한국 시간 토요일 18시 기준.
  function rankWeek(){
    const d=Math.floor((Date.now()-9*3600000)/86400000);
    return d-(d+5)%7;
  }
  // 오늘의 숲을 처음부터 시작하면 이름 없이 출발 시각만 서버에 알린다. 공개 여부는 끝난 뒤 묻는다.
  function begin(){
    const d=dayOf(R.seed), members=crew(), attempt={d,members,week:rankWeek(),deep:R.t,path:[],id:++current,failed:''};
    run=attempt;
    if(members.length!==R.n || !me.in || tally.late || R.bk || R.k==='halt'){
      attempt.failed='시작 인원을 확인할 수 없어 이번 판은 랭킹에 올릴 수 없어요.';return;
    }
    attempt.ready=api.request('start',{day:d,ep:R.ep,deep:R.t,members,seat:uid}).then(reply=>reply.run).catch(()=>{
      attempt.failed='출발할 때 순위 서버에 연결하지 못해 이번 판은 랭킹에 올릴 수 없어요.';return null;
    });
  }
  wakeRun=function(...args){restoring=true;run=null;return originalWake.apply(this,args)};
  enterRoom=function(...args){
    const wasCamp=camp(), previous=tally, answer=originalRoom.apply(this,args);
    try {
      if(camp()){run=null;restoring=false;return answer}
      if(wasCamp && !restoring && tally!==previous && R.d===1 && dayOf(R.seed)===today())begin();
      restoring=false;
      if(run && !run.failed) {
        if(dayOf(R.seed)!==run.d || run.deep!==R.t || R.n!==run.members.length ||
           crew().join(',')!==run.members.join(',') || R.k==='halt'||tally.late) {
          run.failed='도중에 팀 구성이 달라져 이번 판은 랭킹에 올릴 수 없어요.';
        } else {
          const state=R.d+100*R.bk;
          if(run.path.at(-1)!==state)run.path.push(state);
        }
      }
    }catch{run=null;restoring=false}
    return answer;
  };
  const LATE='접수가 마감됐거나 조건이 맞지 않아 올리지 못했어요. 개인 기록은 저장했어요.';
  const points=r=>r.score.toLocaleString('ko-KR')+'점';
  // 두 모험에서 다른 말. known: 서버가 확인한 기록, wait: 팀원의 결과를 기다리는지
  const DAY={known:r=>r.score===undefined?'':'공식 '+points(r)+' · ',public:'점수',done:r=>' 공식 '+points(r)};
  const QUEST={known:()=>'',public:'어디까지 갔는지, 전투 시간',done:()=>''};
  async function submit(a,z,count,box) {
    const live=()=>current===a.id;
    const tell=text=>{if(live()){box.textContent=text}};
    const deadline=(z.D+1)*86400000-7*3600000;
    const id=await a.ready;
    if(!id||a.failed||a.deep!==z.deep||a.d!==z.D){
      tell(a.failed||'이번 판은 랭킹에 올릴 수 없어요. 개인 기록은 저장했어요.');return;
    }
    let result={status:'pending'};
    try{result=await api.finish({data:{run:id,day:z.D,win:z.win,rooms:z.rooms,relit:count,path:a.path},deadline})}
    catch(e){if(e.code){tell(LATE);return}}
    if(result.status==='mismatch'){tell('팀원끼리 결과가 달라 랭킹에 올릴 수 없어요. 개인 기록은 저장했어요.');return}
    if(!live())return;
    ask({current:a.id,job:a.job,team:a.members.length>1,size:a.members.length,data:{run:id,day:z.D},...DAY},result,deadline,box,tell);
  }
  // 답하지 않거나 창을 닫으면 올리지 않은 것이다
  function ask(a,result,deadline,box,tell){
    const team=a.team;
    const text=document.createElement('b');
    text.textContent=result.status==='published'?'친구가 팀 기록을 랭킹에 올렸어요. 내 이름도 공개할까요?':'이번 기록을 이주의 랭킹에 올릴까요?';
    const note=document.createElement('small');
    note.style.cssText='display:block;margin:4px 0 8px;line-height:1.5';
    note.textContent=a.known(result)+'올리면 이름과 직업, '+a.public+(a.public.endsWith('점수')?'가':'이')+' 공개돼요.'+
      (team?' 한 명만 올려도 팀 기록이 올라가고, 올리지 않은 사람은 익명으로 나와요.':'');
    const yes=document.createElement('button'),no=document.createElement('button');
    yes.type=no.type='button';yes.textContent='올리기';no.textContent='안 올리기';no.style.marginLeft='8px';
    yes.onclick=async()=>{
      yes.disabled=no.disabled=true;yes.textContent='올리는 중…';
      try{
        const r=await api.share({data:{...a.data,name:me.name,job:a.job},deadline});
        if(r.status==='published')tell('랭킹에 올렸어요.'+a.done(r));
        else if(r.status==='pending')tell(team?
          '공개 대기 중이에요. '+a.size+'명 모두의 결과가 필요해요. 연결이 끊긴 친구는 '+dayText(a.data.day+1)+' 새벽 2시 전에 같은 브라우저로 다시 열어 주세요.':
          '결과 전송을 기다리고 있어요. 마감 전에 자동으로 다시 시도해요.');
        else tell('팀원끼리 결과가 달라 랭킹에 올릴 수 없어요.');
      }catch(e){tell(e.code?LATE:'지금은 연결이 안 돼요. 마감 전에 이 브라우저로 다시 열면 자동으로 올릴게요.')}
    };
    no.onclick=()=>tell('랭킹에 올리지 않았어요. 개인 기록은 이 기기에 남아요.'+(team?' 친구가 올리면 나는 익명으로 나와요.':''));
    box.replaceChildren(text,note,yes,no);
  }
  // 결과 화면의 기록 칸 아래에 붙이는 자리
  function place(hash,size,week){
    const box=document.createElement('div');box.style.cssText='flex:1 1 100%';box.setAttribute('role','status');box.textContent='랭킹 기록 확인 중…';
    const link=document.createElement('a');link.href='../rank/index.html?size='+size+'&week='+week+hash;link.textContent='랭킹 보기 ↗';link.target='_blank';link.rel='noopener';link.style.color='#9deacb';
    document.getElementById('endD').append(box,link);
    return box;
  }
  // 모험: 며칠에 걸쳐 이어 해도 끝났을 때 한 번만 알린다. 이름은 올리기를 누를 때만 보낸다
  // 시련은 출발 시각과 직업만 확인한다. 끝난 뒤 올리기를 눌러야 이름이 서버에 간다.
  let attempt;
  forestTrial.begin=()=>{
    const data={mode:'trial',day:today()};
    attempt={data,week:rankWeek(),job:me.r,deadline:Date.now()+86400000,ready:api.request('start',{...data,size:1}).catch(()=>null)};
  };
  forestTrial.report=async stats=>{
    const a=attempt,host=$('endD'),rank=document.createElement('strong');
    host.replaceChildren(rank);
    const box=place('#trial',1,a?.week??rankWeek()),tell=s=>{box.textContent=s};
    const start=await a?.ready;
    if(!start){tell('출발 기록을 확인하지 못해 순위를 볼 수 없어요. 개인 최고 기록은 이 기기에 남아요.');return}
    const data={...a.data,run:start.run},deadline=a.deadline;
    const show=r=>{rank.textContent=r.rank?(r.status==='published'?'이 주 내 최고 '+points({score:r.best})+' · ':'올리면 ')+r.rank+'위':'순위 집계 중'};
    const send=async()=>{
      try{
        const r=await api.finish({data:{...data,...stats},deadline});
        show(r);
        ask({data,job:a.job,public:'도달 단계와 점수',known:()=>'',done:z=>{show(z);return ''}},r,deadline,box,tell)
      }catch(e){
        if(e.code){tell(LATE);return}
        tell('순위를 확인할 수 없어요. ');
        const retry=document.createElement('button');retry.type='button';retry.textContent='다시 확인';
        retry.onclick=()=>{retry.disabled=true;send()};box.append(retry)
      }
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
    const live=()=>current===a.id,tell=text=>{if(live())box.textContent=text},deadline=data.end+86400000;
    let result;
    try{result=await api.finish({data,deadline})}
    catch(e){
      tell(e.code?LATE:'지금은 순위 서버에 연결하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.');
      if(!e.code&&live()){const again=document.createElement('button');again.type='button';again.textContent='다시 시도';again.style.marginLeft='8px';again.onclick=()=>{box.textContent='랭킹 기록 확인 중…';questSubmit(data,a,box)};box.append(again)}
      return;
    }
    if(live())ask({current:a.id,job:a.job,team:data.size>1,data:{mode:'quest',day:data.day,run:result.run},...QUEST},result,deadline,box,tell);
  }
  dayPanel=function(z){
    const result=originalPanel.apply(this,arguments);
    const a=run;run=null;
    if(z&&a&&!tally.late){
      a.job=me.r;
      const box=place('#daily',a.members.length,a.week);
      submit(a,z,tally.relit,box);
    }
    return result;
  };
})();
