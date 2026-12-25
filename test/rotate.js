// 딜러끼리 견주기: node rotate.js (브라우저 없이 1분 안쪽). 스킬과 궁극기를 되는 대로 쓰며 때린 초당 피해를 적 하나, 적 셋, 여러 힘을 겹쳤을 때로 재요.
// JOB=hunter,sword 처럼 고를 수 있고, SEC=재는 초(기본 60), HIT=되받을 공격이 오는 간격(초, 0이면 없음). VR=110이면 변형(스킬1, 스킬2, 궁극기)
const {room,near}=require('./combo'),E=process.env,SEC=+(E.SEC||60),HIT=+(E.HIT??5);
const KITS=[['맨손, 적 하나',1,''],['맨손, 적 셋',3,''],['공격 축복 셋, 적 하나',1,'me.bl.edge=3;me.bl.crit=3;me.bl.haste=3'],['공격 축복 셋, 적 셋',3,'me.bl.edge=3;me.bl.crit=3;me.bl.haste=3'],
  ['기절과 응원까지, 적 하나',1,'me.bl.edge=3;me.bl.crit=3;me.bl.haste=3;me.bl.gap=3;window.__stun=1'],['직업 축복, 적 하나',1,"for(const k in BLESS)if(BLESS[k].j===me.r)me.bl[k]=BLESS[k].m"],['불의 길, 적 셋',3,"me.pw={fire0:1,fire1b:1}"],['서리와 번개, 적 셋',3,"me.pw={ice0:1,ice1a:1,bolt0:1}"],['터지는 칼끝, 적 셋',3,"me.bl[Object.keys(BLESS).find(k=>BLESS[k].n==='터지는 칼끝')]=1"]];
function run(r,n,kit){const w=room(require('path').join(__dirname,'..'),r);w.run(`window.__stun=0;${kit};window.__put(${near[r]},'moss');for(let i=1;i<${n};i++){const q=addMob(1+i,'moss',W/2+i*46);q.max=9e9;q.w=26;q.h=70;q.next=1e9;q.awake=true}me.f=1;const v='${E.VR||''}';if(v)me.vr={1:+v[0],2:+v[1],...(v[2]>0?{4:+v[2]}:{})};window.__x=mobs.map(q=>q.x);window.__a0=tally.dmg;window.__m={0:0,1:0,2:0,4:0};window.__rolls=0;0`);
  const X=w.run('me.x');let next=HIT;
  for(let t=0;t<SEC;t+=1/60){
    w.run(`me.x=${X};me.vx=0;me.y=ground(me.x);me.g=true;me.f=1;me.inv=0;me.hp=maxHp(me);mobs.forEach((q,i)=>{q.x=window.__x[i];q.vx=0;q.y=ground(q.x);q.next=1e9;q.act=null;q.bind=0;q.stun=window.__stun?now()+9:0});if(window.__stun)me.cheer=now()+9;if(shots.length>99)shots.length=0`);
    if(r==='sword'){/* 기절한 적에게는 모아 베고, 보통 때는 이어 치기 */const H=E.HOLD?1:0;w.run(`K.a=${H?1:t%.2<.08?1:0}`)}else w.run('K.a=1');
    if(HIT&&t>next){next+=HIT;if(r==='sword'&&!(+(E.VR||'00')[1]))w.run('if(me.cd[2]<=now()&&!me.hv?.on){cast(me,2);soon(.2,()=>hurt(me,12,mobs[0]))}')}
    if(!(w.run('me.an&&now()-me.an.t0<me.an.d*.75')))w.run(`if((me.ult||0)>=100)cast(me,4);else if(me.cd[1]<=now())cast(me,1);else if(me.cd[2]<=now()&&!(me.r==='sword'&&(!me.vr[2]||me.vr[2]===3)))cast(me,2)`);w.step(1000/60)}
  if(w.errs.length)console.log('오류',String(w.errs[0]?.stack||w.errs[0]).slice(0,400));return w.run('tally.dmg-window.__a0')/SEC}
const L=(E.JOB||'hunter,shade,sword').split(',');console.log(''.padEnd(22),L.join('  '));for(const[n,c,k]of KITS){const v=L.map(r=>run(r,c,k));console.log(n.padEnd(22),v.map(x=>x.toFixed(1).padStart(6)).join('  '),L.at(-1)==='sword'&&L.length>2?`  대검은 둘의 평균의 ${(v.at(-1)/((v[0]+v[1])/2)*100).toFixed(0)}%, 센 쪽의 ${(v.at(-1)/Math.max(v[0],v[1])*100).toFixed(0)}%`:'')}
process.exit()
