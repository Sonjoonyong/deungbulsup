// 따로 실행되는 부가 기능. 서버가 없으면 게임 본체의 함수와 화면을 그대로 둔다.
(() => {
  'use strict';
  const api = window.forestRank;
  if (!api) return;
  const opt = document.createElement('label');
  opt.style.cssText='display:flex;align-items:center;gap:9px;line-height:1.45;font-size:14px;cursor:pointer;flex-wrap:wrap';
  const checkbox=document.createElement('input');
  checkbox.type='checkbox';checkbox.autocomplete='off';
  checkbox.style.cssText='width:19px;height:19px;padding:0;flex:none;accent-color:#80dfbf';
  const info=document.createElement('a');
  info.href='../rank/index.html';info.target='_blank';info.rel='noopener';info.textContent='기준·철회';info.style.color='#9deacb';
  opt.append(checkbox,'다음 오늘의 숲 기록 공개 동의 · 이름, 직업, 팀 점수와 시간 (최근 4주) ',info);
  document.getElementById('goBox').before(opt);
  let run=null, current=0, restoring=false;
  const originalRoom=enterRoom, originalPanel=dayPanel, originalWake=wakeRun;
  const crew=()=>[uid,...[...S.others.values()].filter(o=>o.r && performance.now()-o.at<5500 &&
    (!o.lob||now()-(LOB.went??-99)<8)).map(o=>o.u)].sort();
  const say=text=>{try{toast(text)}catch{}};
  function begin(){
    const members=crew();
    if(!checkbox.checked)return;
    checkbox.checked=false;
    if(members.length!==R.n || !me.in || tally.late || R.bk || R.k==='halt'){
      say('시작 인원을 확인할 수 없어 개인 기록만 남아요');return;
    }
    const d=dayOf(R.seed), attempt={d,members,deep:R.t,path:[],id:++current,failed:false};
    run=attempt;
    const request={day:d,ep:R.ep,deep:R.t,members,seat:uid,name:me.name,job:me.r};
    attempt.ready=api.request('start',request).then(reply=>reply.run).catch(()=>{
      attempt.failed=true;say('순위 등록에 실패했어요. 개인 기록은 유지돼요');return null;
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
          run.failed=true;say('팀 구성이 달라져 개인 기록만 남아요');
        } else {
          const state=R.d+100*R.bk;
          if(run.path.at(-1)!==state)run.path.push(state);
        }
      }
    }catch{run=null;restoring=false}
    return answer;
  };
  async function submit(a,z,count,node) {
    const tell=text=>{if(current===a.id)node.textContent=text};
    try{
      const id=await a.ready;
      if(!id||a.failed||a.deep!==z.deep||a.d!==z.D){
        tell('개인 기록만 저장했어요.');return;
      }
      const data={run:id,day:z.D,win:z.win,rooms:z.rooms,relit:count,path:a.path};
      const result=await api.finish({data,deadline:(z.D+1)*86400000-7*3600000});
      if(result.status==='published')tell('공식 '+result.score.toLocaleString('ko-KR')+'점 · '+result.seconds+'초');
      else if(result.status==='pending')tell('팀원의 결과를 기다리고 있어요. 전체 순위에서 확인하세요.');
      else tell('팀원 모두의 기록이 일치해야 공개돼요. 개인 기록은 저장했어요.');
    }catch(e){tell(e.code?'공개 조건을 충족하지 않아 개인 기록만 남아요.':'전송이 늦어지고 있어요. 재접속 시 마감 전까지 다시 시도해요.')}
  }
  dayPanel=function(z){
    const result=originalPanel.apply(this,arguments);
    const a=run;run=null;
    if(z&&a&&!tally.late){
      const status=document.createElement('span');status.textContent='공식 기록 확인 중…';
      const link=document.createElement('a');link.href='../rank/index.html';link.textContent='전체 순위 ↗';link.target='_blank';link.rel='noopener';link.style.color='#9deacb';
      document.getElementById('endD').append(status,link);
      submit(a,z,tally.relit,status);
    }
    return result;
  };
})();
