// 따로 실행되는 부가 기능. 서버가 없으면 게임 본체의 함수와 화면을 그대로 둔다.
(() => {
  'use strict';
  const api = window.forestRank;
  if (!api) return;
  let run=null, current=0, restoring=false;
  const originalRoom=enterRoom, originalPanel=dayPanel, originalWake=wakeRun;
  const crew=()=>[uid,...[...S.others.values()].filter(o=>o.r && performance.now()-o.at<5500 &&
    (!o.lob||now()-(LOB.went??-99)<8)).map(o=>o.u)].sort();
  // 오늘의 숲을 처음부터 시작하면 이름 없이 출발 시각만 서버에 알린다. 공개 여부는 끝난 뒤 묻는다.
  function begin(){
    const d=dayOf(R.seed), members=crew(), attempt={d,members,deep:R.t,path:[],id:++current,failed:''};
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
    ask(a,id,z,result,deadline,box,tell);
  }
  // 답하지 않거나 창을 닫으면 올리지 않은 것이다
  function ask(a,id,z,result,deadline,box,tell){
    const team=a.members.length>1;
    const text=document.createElement('b');
    text.textContent=result.status==='published'?'친구가 팀 기록을 랭킹에 올렸어요. 내 이름도 공개할까요?':'이번 기록을 이주의 랭킹에 올릴까요?';
    const note=document.createElement('small');
    note.style.cssText='display:block;margin:4px 0 8px;line-height:1.5';
    note.textContent=(result.score===undefined?'':'공식 '+points(result)+' · ')+'올리면 이름과 직업, 점수가 공개돼요.'+
      (team?' 한 명만 올려도 팀 점수가 올라가고, 올리지 않은 사람은 익명으로 나와요.':'');
    const yes=document.createElement('button'),no=document.createElement('button');
    yes.type=no.type='button';yes.textContent='올리기';no.textContent='안 올리기';no.style.marginLeft='8px';
    yes.onclick=async()=>{
      yes.disabled=no.disabled=true;yes.textContent='올리는 중…';
      try{
        const r=await api.share({data:{run:id,day:z.D,name:me.name,job:a.job},deadline});
        tell(r.status==='published'?'랭킹에 올렸어요. 공식 '+points(r):r.status==='pending'?'올리기로 했어요. 팀원 모두의 결과가 모이면 순위에 나와요.':'팀원끼리 결과가 달라 랭킹에 올릴 수 없어요.');
      }catch(e){tell(e.code?LATE:'지금은 연결이 안 돼요. 마감 전에 이 브라우저로 다시 열면 자동으로 올릴게요.')}
    };
    no.onclick=()=>tell('랭킹에 올리지 않았어요. 개인 기록은 이 기기에 남아요.'+(team?' 친구가 올리면 나는 익명으로 나와요.':''));
    box.replaceChildren(text,note,yes,no);
  }
  dayPanel=function(z){
    const result=originalPanel.apply(this,arguments);
    const a=run;run=null;
    if(z&&a&&!tally.late){
      a.job=me.r;
      const box=document.createElement('div');box.style.cssText='flex:1 1 100%';box.setAttribute('role','status');box.textContent='랭킹 기록 확인 중…';
      const link=document.createElement('a');link.href='../rank/index.html';link.textContent='랭킹 보기 ↗';link.target='_blank';link.rel='noopener';link.style.color='#9deacb';
      document.getElementById('endD').append(box,link);
      submit(a,z,tally.relit,box);
    }
    return result;
  };
})();
