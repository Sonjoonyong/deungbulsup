/* 처음 하는 사람에게 하나씩 알려 주는 말. 해 보면 다음으로 넘어가고, 한 번 끝낸 말은 다시 나오지 않아요 */
const first=()=>camp()||R.d===1; // 대기방에서 바로 떠나면 큰 나무 앞을 거치지 않아서 첫 방에서도 알려 줘요
const TIPS=[
  {k:'move',at:first,s:touch?'화면 왼쪽을 누른 채 밀어 이동하세요':'← → 키로 이동하세요',ok:()=>Math.abs(me.x-tip.x)>90},
  {k:'jump',at:first,s:touch?'점프 버튼으로 발판에 올라가세요':'스페이스로 점프해 발판에 올라가세요',ok:()=>me.y<ground(me.x)-40},
  {k:'hit',at:first,s:touch?'공격 버튼을 눌러 공격하세요':'Z 키를 눌러 공격하세요',ok:()=>me.cd[0]>now()},
  {k:'skill',at:first,s:touch?'공격 옆의 두 버튼은 스킬입니다. 하나를 사용해 보세요':'X와 C는 스킬입니다. 하나를 사용해 보세요',ok:()=>me.cd[1]>now()||me.cd[2]>now()},
  {k:'go',at:()=>camp(),s:'준비되면 큰 나무 앞에 서세요. 모두 모이면 출발합니다',ok:()=>!camp()},
  {k:'red',at:()=>!camp()&&!R.clear&&alive().length>0,s:'붉은 표시는 공격 예고입니다. 점프하거나 피하세요',d:7},
  {k:'roll',at:()=>!camp()&&!R.clear&&alive().some(q=>q.act&&Math.abs(q.x-me.x)<420),s:touch?'공격이 닿는 순간 구르기 버튼을 누르면 저스트 회피!':'공격이 닿는 순간 Shift로 구르면 저스트 회피!',ok:()=>(tally.rolls|0)>0},
  {k:'relit',at:()=>!camp()&&!R.clear&&R.d>1&&relits()>0,s:'전멸하면 마지막 체크포인트에서 재시작합니다',d:7},
  {k:'pick',at:()=>!camp()&&!!R.clear&&me.picks>0&&!formDue(),s:'축복은 이번 모험 동안 유지되고 3단계까지 강화됩니다',ok:()=>me.picks<=0},
  {k:'bet',at:()=>!camp()&&!!R.clear&&me.picks>0&&!formDue()&&!!me.bet,s:'맨 아래 줄은 내기입니다. 이기면 금빛 축복, 지면 이번 축복은 없습니다',ok:()=>me.picks<=0},
  {k:'oath',at:()=>!camp()&&!!R.clear&&me.picks>0&&!formDue()&&!!me.oath,s:'맹세는 대가가 따르는 축복입니다. 단계마다 빛조각을 5%씩 더 받습니다',ok:()=>me.picks<=0},
  {k:'link',at:()=>!camp()&&!R.clear&&R.d>1&&R.k!=='boss'&&linkReady()&&[1,2].some(i=>me.cd[i]<=now()),s:'버튼이 빛날 때 스킬을 쓰면 친구와 연계가 발동합니다',ok:()=>tally.links>tip.n,d:6},
  {k:'grit',at:()=>alive().some(q=>MOBS[q.k].boss&&q.grit>20),s:'보스가 공격을 준비할 때 기절을 걸면 무력화 게이지가 2배로 찹니다',d:6},
  {k:'day',at:()=>camp()&&cnt('run')>0&&$('end').hidden,s:'왼쪽 끝의 문은 매일 바뀌는 오늘의 숲입니다. 오늘은 모두가 같은 숲에 도전합니다',d:7},
  {k:'gate',at:()=>!camp()&&!!R.clear&&!choosing()&&R.gates.length>1,s:'문의 그림은 다음 방의 종류입니다. 고른 문 앞에 모두 모이면 출발합니다',d:7},
  {k:'ult',at:()=>me.ult>=100&&!R.clear,s:touch?'궁극기 준비 완료! 큰 원형 버튼을 누르세요':'궁극기 준비 완료! V 키를 누르세요',ok:()=>me.ult<100}];
let tip=null,tipped=[];try{tipped=JSON.parse(localStorage.dbs_tip||'[]')}catch{}
if(!Array.isArray(tipped))tipped=[];
const tipDone=k=>{tipped.push(k);try{localStorage.dbs_tip=JSON.stringify(tipped)}catch{}};
function tipTick(){
  const t=now(),e=$('tip');if(miniPlay()){tip=null;e.classList.remove('on');return}
  if(tip){const q=tip.q,did=q.ok&&t-tip.t>.8&&q.ok();if(did||q.d&&t-tip.t>q.d){tipDone(q.k);tip=null}else if(!q.at()&&t-tip.t>4)tip=null}
  if(!tip&&tipped.length<TIPS.length&&!me.down&&!tale&&!$('zone').classList.contains('on')){const q=TIPS.find(q=>!tipped.includes(q.k)&&q.at());if(q){tip={q,t,x:me.x,n:tally.links|0};e.textContent=q.s}}
  if(e.classList.contains('on')!==!!tip)e.classList.toggle('on',!!tip)}
