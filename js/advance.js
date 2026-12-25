/* ===== 나아오기: 멀리 있는 적도 캐릭터를 향해 와요 =====
   예전에는 560 안으로 다가가야 깨어나서, 한 무리가 제자리에 뭉쳐 있기만 했어요. 이제는 길잡이가 가까운 무리부터 차례로 보내요.
   한꺼번에 몰리지 않게 곁에 있거나 오고 있는 적이 ADV.crew를 넘으면 다음 무리는 기다려요. 560 안에 들거나 맞으면 예전처럼 깨어나 싸워요(mobs.js의 think).
   제자리에서 뛰기만 하던 적(HOPPER)은 멀면 통통 뛰어서 오고, 뿌리박힌 적(ROOTED)은 걷지 않는 대신 멀리 홀로 남으면 땅속으로 들어가 조금 가까운 곳에서 다시 돋아나요.
   자리는 원래의 적 소식으로 가고, 돋아나기는 공격과 같은 길(ACT.sprout)로 가서 모두의 화면에서 같이 보여요. 길잡이가 바뀌면 새 길잡이가 걷던 적은 바로, 나머지는 다시 차례로 보내요 */
const ADV={
  from:4,gap:[3.4,1.5],group:[260,4], // 방이 시작되고 몇 초 뒤부터, 다음 무리까지 몇 초 [한 명, 여섯 명], 함께 오는 무리의 너비와 수
  crew:[3,4,5,6,7,8],near:640,        // 곁에 있거나 오는 적이 이만큼이면 다음 무리는 기다려요 [한 명~여섯 명], 곁이라고 보는 거리
  walk:.6,least:58,most:105,hop:95,creep:36,wait:[860,70], // 깨기 전에 걸어오는 빠르기(제 걸음의 몫), 가장 느린 때와 빠른 때, 통통 뛰는 적의 걸음, 차례를 기다리며 슬금슬금 다가오는 빠르기와 멈추는 거리[가장 가까운 자리, 저마다 비키는 폭]
  alone:4,step:480,stay:[400,60]};    // 뿌리박힌 적이 몇 초 홀로 있으면 옮겨 돋는지, 한 번에 옮기는 거리, 캐릭터에게서 떨어져 돋는 거리와 서로 비키는 폭
const HOPPER=new Set(['moss','frog','hare']),ROOTED=new Set(['bloom','vine']);
ACT.sprout={w:.8,d:1.5,free:1,quiet:1,prep(q,a,p){q.vx=0;q.hid=p>.4;if(p>.6&&q.x!==a.tx){q.x=a.tx;q.ex=0;q.y=ground(q.x)}},go(q,a){q.hid=false;q.x=a.tx;q.ex=0;q.y=ground(q.x);q.vx=0;ring(q.x,q.y-8,54,'#b9f29a',.4,3);burst(q.x,q.y-6,'#b9f29a',5)},run(q){q.vx=0}};ACTS.push('sprout');
/* 돋아나는 동안의 키: 1=다 자람 */
const sproutK=(q,n)=>{if(q.act?.k!=='sprout')return 1;const p=n-q.act.t0;return p<.4?1-p/.4:p<.8?0:clamp((p-.8)/.4,0,1)**.6};
const adv={ep:-1,next:0},comer=q=>{const m=MOBS[q.k];return!m.boss&&!m.still&&!q.chief&&m.see>0&&!PROP2[q.k]},nearestTo=(x,F)=>F.reduce((a,e)=>Math.min(a,Math.abs(e.x-x)),1e9);
function advTick(t){ // 길잡이만: 다음에 나설 무리를 골라요
  if(adv.ep!==R.ep){adv.ep=R.ep;adv.next=R.at+ADV.from}if(t<adv.next||R.clear||camp())return;adv.next=t+.4;
  const F=fighters().filter(e=>!e.down&&(e===me||e===bot||e.ep===R.ep));if(!F.length)return;
  const i=clamp(R.n,1,6)-1,L=alive().filter(comer).map(q=>[nearestTo(q.x,F),q]),busy=L.filter(([D,q])=>D<ADV.near||q.march).length;if(busy>=ADV.crew[i])return;
  const S1=L.filter(([D,q])=>D>=ADV.near&&!q.awake&&!q.march).sort((a,b)=>a[0]-b[0]);if(!S1.length)return;const x=S1[0][1].x;
  S1.filter(([,q])=>Math.abs(q.x-x)<ADV.group[0]).slice(0,Math.min(ADV.group[1],ADV.crew[i]-busy)).forEach(([,q],j)=>{q.march=t+j*.45});adv.next=t+lerp(...ADV.gap,i/5)}
/* 서로 비켜서기: 가까이 겹친 만큼 옆으로 밀어요 */
function shove(q,m){let v=0;if(!m.boss)for(const o of mobs)if(o!==q&&!o.dead&&!o.hid&&!!MOBS[o.k].fly===!!m.fly){const d=q.x-o.x,need=(q.w+o.w)*.85;if(Math.abs(d)<need)v+=Math.sign(d||q.id-o.id)*(1-Math.abs(d)/need)*120}return clamp(v,-170,170)}
/* 걷는 중에는 비키는 힘이 걸음의 절반을 못 넘어요. 둘이 비기면 서 있는 적 뒤에 영영 막혀요 */
const stepBy=(go,sp,v)=>go&&v*go<0?go*sp+Math.max(-sp*.5,v*go)*go:go*sp+v;
/* 무리가 한 점에 서지 않게, 공격이 닿는 안에서 저마다 다른 거리에 서요 */
const spotOf=(q,m)=>m.far+(q.id*3%7)*Math.min(15,Math.max(6,(m.see-m.far)*.08));
/* 아직 깨지 않은 적의 걸음 */
function stroll(q,t,dt,dx,D){const m=MOBS[q.k];
  if(!q.march&&q.awake===undefined&&Math.abs(q.vx)>44)q.march=t; // 새 길잡이: 걷던 적은 이어서 와요
  const go=q.march<t;if(!comer(q)||t-R.at<ADV.from){q.vx=0;return}if(ROOTED.has(q.k)){if(go)resprout(q,t,dx,D);else q.vx=0;return}
  const sp=!go?D>ADV.wait[0]+q.id%6*ADV.wait[1]?ADV.creep:0:HOPPER.has(q.k)?ADV.hop*.85:clamp(m.sp*ADV.walk,ADV.least,ADV.most);q.vx+=(stepBy(sp?Math.sign(dx):0,sp,shove(q,m)*.6)-q.vx)*Math.min(1,dt*5);if(Math.abs(q.vx)>8)q.f=dx>0?1:-1}
/* 뿌리박힌 적: 다른 적과 겹치지 않는 가까운 자리로 */
function resprout(q,t,dx,D){q.vx=0;if(q.root>t||t<(q.moveAt||0))return;q.moveAt=t+ADV.alone+q.id%3*.6;
  const s=Math.sign(dx)||1,to=ADV.stay[0]+q.id%4*ADV.stay[1];let x=q.x+s*Math.min(ADV.step,Math.max(0,D-to));for(let i=0;i<6&&mobs.some(o=>o!==q&&!o.dead&&Math.abs((o.act?.k==='sprout'?o.act.tx:o.x)-x)<62);i++)x-=s*64;
  x=Math.round(clamp(x,120,W-120));if((x-q.x)*s<60)return;q.an++;me.acted=1;mobDo(q,'sprout',x,Math.round(ground(x)),q.an)}
/* 통통 뛰는 적은 멀 때만 걸음이 있어요 */
const strideOf=(q,m,dist)=>m.sp||(HOPPER.has(q.k)&&dist>m.see-60?ADV.hop:0);
/* 모두의 화면: 걸음이 있으면 작게 뛰어요 */
function strideHop(q,t){if(HOPPER.has(q.k)&&q.g&&!q.act&&!(q.stun>t)&&!(q.root>t)&&Math.abs(q.vx)>34&&t>(q.hopAt||0)){q.vy=-250;q.g=false;q.hopAt=t+.34+q.id%3*.03}}
