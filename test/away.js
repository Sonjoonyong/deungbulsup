// 여럿이 하던 판에서 방장이 직업을 바꾸는 동안: 친구들은 계속 이어져 있고, 바꾸는 사람은 서 있는 것으로 세지 않아요. node away.js
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v||x===''?'':JSON.stringify(x))};
require('./party')().then(async({b,P,join,all,w})=>{
  const till=async(f,ms=12000)=>{const t=Date.now();for(;;){try{const v=await f();if(v)return v}catch{}if(Date.now()-t>ms)return false;await w(150)}};
  const see=()=>all(()=>({in:me.in,ep:R.ep,d:R.d,bk:R.bk,hp:Math.round(me.hp),mx:maxHp(me),dn:me.down,oth:S.others.size,al:allies().length,lead:leads(),fresh:[...S.others.values()].every(o=>performance.now()-o.at<1500)}));
  for(let i=0;i<3;i++){await join(i);await w(300)}await w(3000);let L=await see();const li=L.findIndex(q=>q.lead),h=(await all(()=>NET.role)).indexOf('host'),pals=[0,1,2].filter(i=>i!==h);
  await P[li].evaluate(()=>enterRoom([R.ep+1,107,6,'hunt',3,0,0,1],true));await w(1500);await all(()=>{for(const q of mobs)q.next=1e9;me.inv=0});
  await P[h].evaluate(()=>{me.hp=0;me.down=60;$('swap').click()});await w(9500);L=await see();
  ok('방장이 직업을 바꾸는 동안에도 친구들끼리 이어져 있음',pals.every(i=>L[i].oth===2&&L[i].fresh),L);ok('바꾸는 사람은 숲에 서 있지 않음',pals.every(i=>L[i].al===1),L);ok('남은 친구가 길잡이를 맡음',pals.filter(i=>L[i].lead).length===1,L);
  const ep=L[pals[0]].ep;for(const i of pals)await P[i].evaluate(()=>{me.hp=0;me.spare=false;me.down=60});
  ok('남은 친구가 모두 쓰러지면 체크포인트에서 다시',await till(async()=>(await see()).every(q=>q.ep===ep+1&&q.bk===1&&q.d===5)),await see());
  await P[h].evaluate(()=>{document.querySelector('[data-r=stone]').click();$('card').requestSubmit()});await w(1500);L=await see();ok('돌아온 사람도 서서 함께 시작',L[h].in&&!L[h].dn&&L[h].hp===L[h].mx&&L.every(q=>q.al===2),L);
  console.log(bad?bad+'개 FAIL':'모두 OK');await b.close();process.exit(bad?1:0)});
