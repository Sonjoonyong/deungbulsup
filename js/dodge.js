/* ===== 구르기와 딱 맞게 피하기 =====
   모든 직업이 쓰는 짧은 돌진이에요. 구르는 0.28초 동안은 무적이고, 그 사이에 공격이 닿으면 '딱 맞게 피하기'가 돼요.
   미리 구르면 거리만 벌어지고, 닿는 순간에 구르면 보상이 있어서 예고를 끝까지 보는 사람이 이겨요. */
const ROLL={cd:1.6,d:.2,inv:.28,least:6,ult:7,prey:3,wedge:7,cool:.6}; // least=이보다 약한 공격은 셈하지 않아요, cool=액티브 쿨타임이 줄어드는 초
const rollLeft=()=>Math.max(0,(me.rollT||0)-now());
function roll(){
  const t=now();if(!me.in||me.down||miniPlay()||rollLeft()>0||me.dash>0||(me.slam||0)>t||me.chg)return false; // 모아 베기 중에는 구르지 못해요(js/sword.js)
  const s=(K.r?1:0)-(K.l?1:0)||me.f;me.f=s;me.df=0;me.dash=ROLL.d;me.rollAt=t;me.rollOk=0;me.rollT=t+ROLL.cd+bl(me,'oEdge');me.inv=Math.max(me.inv||0,t+ROLL.inv);me.acted=1;
  fx.push({k:'trail',e:me,x:me.x,y:me.y,X:me.x,d:.36,t0:t});burst(me.x,me.y-6,'#d9fff2',5);sound('tumble');tally.rolls=(tally.rolls|0)+1;me.held=0;relRoll();mixRoll();pwRoll();return true}
/* hurt에서 불러요. 구르는 동안 닿은 공격 하나에 한 번만 */
function justDodge(e,n,q){
  const t=now();if(e!==me||me.rollOk||n<ROLL.least||t-(me.rollAt??-9)>ROLL.inv)return;
  me.rollOk=1;me.rollT=Math.min(me.rollT,t+.35);me.acted=1;tally.just=(tally.just|0)+1;if(!camp())gain('just');
  if(bl(me,'oEdge')){me.brink=t+5;ring(me.x,me.y-36,150,'#ff6b5c',.5,7)}charge(me,ROLL.ult);for(const i of[1,2])if(me.cd[i]>t)me.cd[i]-=ROLL.cool;
  if(q&&!q.dead&&mobs.includes(q)){q.prey=Math.max(q.prey||0,t+ROLL.prey);if(MOBS[q.k].boss)wedge(q,ROLL.wedge)}
  if(flameLv(2))lampSay(4,me.x);pop(me.x,me.y-176,'저스트 회피!','#97fadf',1);ring(me.x,me.y-36,110,'#97fadf',.4,6);sound('perfect');buzz(12);relJust();pwJust()}
