/* ===== 멀티: 적 소식 ===== */
let mobSeq=0,mobAt=0,mobMsg=null;
function mobNews(){ // 길잡이가 1초에 약 10번 만들어요
  if(!leads()||camp())return undefined;const T=performance.now();if(mobMsg&&mobMsg[0]===R.ep&&T-mobAt<90)return mobMsg;mobAt=T;const I=Math.round,t=now();
  return mobMsg=[R.ep,++mobSeq,alive().map(q=>[q.id,KIND.indexOf(q.k),q.half?2:q.chief?3:q.el,I(q.x),I(q.y),I(q.vx),I(q.vy),q.f,q.an,...(q.act?[ACTS.indexOf(q.act.k),q.act.tx,q.act.ty,I((t-q.act.t0)*100)]:[])]),[R.clear,R.wave,I(R.left*10),I(R.lamp),R.altar,R.k==='twin'?R.lit.map(v=>I(v*100)):undefined,gritNews(),wayNews(),turnNews()]]}
function hitNews(){const t=now(),a={},b={};for(const q of mobs)if(!q.dead||t-q.dead<3||t-(q.nag||-9)<1.5){if(q.mine>0)a[q.id]=q.mine;for(const[u,v]of q.by)if(!S.others.has(u))(b[u]??={})[q.id]=v}return[R.ep,a,b]}
/* 연결이 끊긴 사이 혼자 쓰러진 친구의 "졌어요"는 따르지 않아요. 우리는 아직 싸우고 있으니 이 방을 다시 열어 친구를 데려와요 */
function lostAlone(v){const end=v[3]==='camp'&&v[5]===1,relit=v[3]!=='camp'&&v[9]>R.bk; // 혼자 다시 켠 것도 마찬가지예요. 내가 혼자 이어하기로 막 연 방이면(woke) 친구들 쪽이 맞아요
  if(v[0]<=R.ep||R.woke||!end&&!relit||v[1]!==R.seed||camp()||now()-(R.downAt??-9)<4||!fighters().some(e=>!e.down))return false;
  const T=performance.now(),L=[...S.others.values()].filter(o=>o.r&&T-o.at<3000);return 1+L.filter(o=>o.ep===R.ep).length>=L.filter(o=>o.ep===v[0]).length}
/* 혼자 떨어진 친구가 길잡이로 뽑혀 있으면 우리 방에는 길잡이가 없어요. 이 방에 있는 사람끼리 정해요 */
const topHere=()=>{const T=performance.now(),my=readyLead()?2:1;return me.in&&![...S.others.values()].some(o=>o.r&&T-o.at<3000&&o.ep===R.ep&&(o.ld>my||o.ld===my&&o.u<uid))};
function hearRoom(o,p){
  if(Array.isArray(p.rn)){const q=p.rn,ok=[0,1,2,4,5].every(i=>Number.isFinite(q[i]))&&Object.hasOwn(ROOMS,q[3]);
    if(ok){const v=[num(q[0],0,1e6)|0,num(q[1],0,1e7)|0,num(q[2],0,MAXD)|0,q[3],num(q[4],1,8)|0,num(q[5],0,3)|0,num(q[6],0,TIERS)|0,num(q[7],0,9)|0,q[3]!=='halt'?'':Object.hasOwn(ROOMS,q[8])&&q[8]!=='halt'&&q[8]!=='camp'?q[8]:'hunt',num(q[9],0,999)|0];o.ep=v[0];o.own=1;
      if(meetHalt(v));
      else if(lostAlone(v)){if(topHere())enterRoom([v[0]+1,...tellRoom().slice(1)],true)}
      else if(v[0]>R.ep||(v[0]===R.ep&&v[0]>0&&tellRoom().some((z,i)=>z!==v[i])&&JSON.stringify(v)<JSON.stringify(tellRoom()))){const z=R.seed===v[1]?null:savedOf(v[1]);if(!z||!farther(z,v))enterRoom(v,false);else if(me.in){openRun(z,v[0]+1);toast('내 진행이 더 앞서 있어 친구들을 불러왔습니다')}else S.met=v}}}
  hearMate(o,p);
  if(o.ep!==R.ep||camp()){o.load=-1;return}
  hearLoad(o,p.fg);
  if(Array.isArray(p.en)&&p.en[0]===R.ep&&leader()===o.u&&!(o.enN>=p.en[1]&&o.enE===R.ep)){o.enN=num(p.en[1],0,1e9);o.enE=R.ep;const see=new Set(),lag=clamp((o.rtt??60)/2000,0,.25);
    for(const r of (Array.isArray(p.en[2])?p.en[2]:[]).slice(0,40)){if(!Array.isArray(r)||!r.slice(0,9).every(Number.isFinite)||!KIND[r[1]])continue;const id=r[0];see.add(id);let q=mobs.find(z=>z.id===id),fresh=false;
      if(q&&(q.k!==KIND[r[1]]||(q.half?2:q.chief?3:q.el)!==r[2])){mobs.splice(mobs.indexOf(q),1);q=null} // 끊긴 사이 서로 다른 적에게 같은 번호를 붙였으면 길잡이의 적이 맞아요
      if(!q){q=addMob(id,KIND[r[1]],num(r[3],0,W),r[2]);q.y=num(r[4],-1500,300);arrive(q);fresh=true}
      /* 내게는 쓰러졌는데 길잡이에게는 서 있는 적: 우리가 쓰러뜨린 것이면 준 피해를 다시 알리고(길잡이가 끊긴 사이의 일을 못 들었어요), 소식이 없어 치운 것이면 다시 세워요 */
      if(q.dead){if(R.clear)continue;if(mobHp(q)<=0){q.nag=now();continue}if(now()-q.dead<.8)continue;q.dead=q.gone=q.miss=0}
      const X=num(r[3],0,W)+num(r[5],-1200,1200)*lag,Y=num(r[4],-1500,300);q.ex=X-q.x;q.ey=Y-q.y;if(Math.abs(q.ex)>260){q.x=X;q.y=Y;q.ex=q.ey=0}
      if(!q.act){q.vx=num(r[5],-1200,1200);q.f=r[7]<0?-1:1}
      if(r[8]>q.an){q.an=r[8];if(ACTS[r[9]]&&Number.isFinite(r[10])&&now()>q.stun){const age=num(r[12],0,900)/100+lag;if(age<ACT[ACTS[r[9]]].w+.3)mobDo(q,ACTS[r[9]],num(r[10],0,W),num(r[11],-1500,300),r[8],Math.min(age,ACT[ACTS[r[9]]].w*.6))}}}
    for(const q of mobs)if(!q.dead){if(see.has(q.id)){q.miss=0;continue}q.miss||=now();if(mobHp(q)<=0||now()-q.miss>.6)fall(q,!(mobHp(q)<q.max*.25))} // 피해 소식이 조금 늦게 올 수 있어서 잠깐 기다려요
    const z=p.en[3];if(Array.isArray(z)){if(z[4]&&R.ev==='altar')R.altar=1;if(z[0]&&!R.clear){R.clear=z[0]===2?2:1;R.clearAt=now()}R.wave=num(z[1],0,999);R.left=num(z[2],0,999)/10;R.lamp=num(z[3],0,999);if(R.k==='twin'&&Array.isArray(z[5]))R.lit=R.lit.map((v,i)=>num(z[5][i],0,100)/100);if(Array.isArray(z[6]))hearGrit(z[6],lag);hearWay(z[7]);hearTurn(z[8])}}
  if(R.k==='glow'&&Array.isArray(p.ff)&&p.ff[0]===R.ep){const v=num(p.ff[1],0,65535)|0;R.flies.forEach((q,i)=>{if(v>>i&1&&!(R.fire>>i&1))gotFly(i)})}
  if(Array.isArray(p.dm)&&p.dm[0]===R.ep){const put=(u,L)=>{if(L&&typeof L==='object')for(const q of mobs){const v=L[q.id];if(Number.isFinite(v)){const was=q.by.get(u)||0,is=Math.max(was,num(v,0,1e6));q.by.set(u,is);if(is>was&&!q.dead){(q.who??={})[u]=now();q.hit=now();jolt(q,o.x,nudge(o,is-was))}}}};put(o.u,p.dm[1]);
    if(p.dm[2]&&typeof p.dm[2]==='object')for(const u of Object.keys(p.dm[2]).slice(0,8))if(/^u[a-z0-9]{1,9}$/.test(u)&&u!==uid&&!S.others.has(u))put(u,p.dm[2][u])}
  hearLinks(o,p.lk);
  hearSecret(o,p.nk);hearMini(o,p.mn,p.t);
  if(Array.isArray(p.st)){let top=o.stN??-1;for(const s of p.st.slice(-5))if(Array.isArray(s)&&s[0]>top){top=s[0];const q=alive().find(z=>z.id===s[1]);if(q&&o.heard)bindMob(q,num(s[2],0,30)/10)}o.stN=top}
}
