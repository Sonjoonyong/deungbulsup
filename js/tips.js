/* 처음 하는 사람에게 하나씩 알려 주는 말. 해 보면 다음으로 넘어가고, 한 번 끝낸 말은 다시 나오지 않아요 */
const TIPS=[
  {k:'move',at:()=>camp(),s:touch?'왼쪽을 누른 채 밀면 움직여요':'← → 로 움직여요',ok:()=>Math.abs(me.x-tip.x)>90},
  {k:'jump',at:()=>camp(),s:touch?'점프 버튼으로 발판에 올라가 봐요':'스페이스로 뛰어서 발판에 올라가 봐요',ok:()=>me.y<ground(me.x)-40},
  {k:'hit',at:()=>camp(),s:touch?'공격 버튼으로 허수아비를 때려 봐요':'Z로 허수아비를 때려 봐요',ok:()=>me.cd[0]>now()},
  {k:'skill',at:()=>camp(),s:touch?'그 옆의 버튼 둘은 액티브예요. 하나 써 봐요':'X와 C는 액티브예요. 하나 써 봐요',ok:()=>me.cd[1]>now()||me.cd[2]>now()},
  {k:'go',at:()=>camp(),s:'준비됐으면 큰 나무 앞에 서요. 모두 모이면 출발해요',ok:()=>!camp()},
  {k:'red',at:()=>!camp()&&!R.clear&&alive().length>0,s:'붉은 표시가 보이면 뛰거나 비켜서 피해요',d:7},
  {k:'roll',at:()=>!camp()&&!R.clear&&alive().some(q=>q.act&&Math.abs(q.x-me.x)<420),s:touch?'구르기 버튼으로 공격이 닿는 순간에 구르면 보상이 있어요':'공격이 닿는 순간에 Shift로 구르면 보상이 있어요',ok:()=>(tally.rolls|0)>0},
  {k:'relit',at:()=>!camp()&&!R.clear&&R.d>1&&relits()>0,s:'모두 쓰러져도 다시 켜기가 남아 있으면 그 방을 다시 해요',d:7},
  {k:'pick',at:()=>!camp()&&!!R.clear&&me.picks>0&&!formDue(),s:'축복은 이번 판 동안 이어지고 3단계까지 세져요',ok:()=>me.picks<=0},
  {k:'bet',at:()=>!camp()&&!!R.clear&&me.picks>0&&!formDue()&&!!me.bet,s:'맨 아래 줄은 내기예요. 이기면 금빛 축복, 지면 이번 축복은 없어요',ok:()=>me.picks<=0},
  {k:'oath',at:()=>!camp()&&!!R.clear&&me.picks>0&&!formDue()&&!!me.oath,s:'맹세는 잃는 것도 있는 축복이에요. 단계마다 빛조각을 5%씩 더 받아요',ok:()=>me.picks<=0},
  {k:'link',at:()=>!camp()&&!R.clear&&R.d>1&&R.k!=='boss'&&linkReady()&&[1,2].some(i=>me.cd[i]<=now()),s:'버튼이 빛날 때 액티브를 쓰면 친구의 기술과 이어져 터져요',ok:()=>tally.links>tip.n,d:6},
  {k:'grit',at:()=>alive().some(q=>MOBS[q.k].boss&&q.grit>20),s:'보스가 공격을 준비할 때 기절을 걸면 노란 틈이 두 배로 벌어져요',d:6},
  {k:'day',at:()=>camp()&&cnt('run')>0&&$('end').hidden,s:'왼쪽 끝의 문은 오늘의 숲이에요. 날마다 바뀌고, 오늘은 모두에게 같아요',d:7},
  {k:'gate',at:()=>!camp()&&!!R.clear&&!choosing()&&R.gates.length>1,s:'문의 그림이 다음 방이에요. 고른 문 앞에 모두 서면 떠나요',d:7},
  {k:'ult',at:()=>me.ult>=100&&!R.clear,s:touch?'궁극기가 찼어요. 둥근 큰 버튼을 눌러요':'궁극기가 찼어요. V를 눌러요',ok:()=>me.ult<100}];
let tip=null,tipped=[];try{tipped=JSON.parse(localStorage.dbs_tip||'[]')}catch{}
if(!Array.isArray(tipped))tipped=[];
const tipDone=k=>{tipped.push(k);try{localStorage.dbs_tip=JSON.stringify(tipped)}catch{}};
function tipTick(){
  const t=now(),e=$('tip');
  if(tip){const q=tip.q,did=q.ok&&t-tip.t>.8&&q.ok();if(did||q.d&&t-tip.t>q.d){tipDone(q.k);tip=null}else if(!q.at()&&t-tip.t>4)tip=null}
  if(!tip&&tipped.length<TIPS.length&&!me.down&&!tale&&!$('zone').classList.contains('on')){const q=TIPS.find(q=>!tipped.includes(q.k)&&q.at());if(q){tip={q,t,x:me.x,n:tally.links|0};e.textContent=q.s}}
  if(e.classList.contains('on')!==!!tip)e.classList.toggle('on',!!tip)}
