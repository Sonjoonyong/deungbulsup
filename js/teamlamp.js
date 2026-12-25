/* ===== 함께 키우는 큰 등불 =====
   길에서 푸른 불씨를 모아, 지역의 7번째 방에 있는 큰 등불에 넣어요. 어느 갈래를 키울지는 투표로 정하고, 힘은 판이 끝날 때까지 모두에게 이어져요.
   불씨는 표시된 적이 떨어뜨리고 9초 뒤 꺼져요. 누가 줍든 모두의 것이에요.
   멀티: 모은 표시(mask)는 늘어나기만 하고 모두의 것을 합쳐요. 모아 둔 수와 등불의 크기는 길잡이의 것을 따라요. 투표도 길잡이가 세요.
   개인의 힘(축복, 유물, 기술)은 여기에 넣지 않아요. 등불의 힘은 여럿이 함께할 때 커지는 것만 */
const FLAMES=[
  {k:'burn',n:'타는 불',g:'공격',c:'#ffb84a',i:'M12 21c-4 0-7-3-6-7 1-3 3-4 3-7 3 1 4 3 4 5 1-1 1-2 1-3 3 2 4 4 4 6 0 4-3 6-6 6z',each:l=>`모두의 피해가 ${3*l}% 증가합니다.`,
    to:{3:'함께 처치하면 빛이 폭발',5:'20초마다 크게 타오름'},at:{1:'둘이 함께 공격한 적이 받는 추가 피해가 15%에서 20%로 증가합니다.',3:'함께 공격한 적이 쓰러지면 빛이 폭발합니다. 함께 공격한 사람이 많을수록 강합니다.',5:'전투 20초마다 5초 동안 등불이 타올라 모두의 피해가 30% 증가합니다.'}},
  {k:'warm',n:'따뜻한 불',g:'회복',c:'#9be88a',i:'M12 20C5 15 3 11 5 8c2-3 6-2 7 1 1-3 5-4 7-1 2 3 0 7-7 12z',each:l=>`방을 클리어하면 모두 체력을 ${4*l}% 더 회복합니다.`,
    to:{3:'위험할 때 모두 회복',5:'쓰러진 모두를 부활'},at:{1:'아군을 부활시키면 주변의 모두가 체력을 12% 회복합니다.',3:'방마다 한 번, 누군가 위험해지면 모두 체력을 20% 회복합니다.',5:'방마다 한 번, 둘이 쓰러지면 등불이 쓰러진 모두를 부활시킵니다.'}},
  {k:'firm',n:'굳은 불',g:'수호',c:'#8fc4ff',i:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM12 8v8M8.500 12h7',each:l=>`모두가 받는 피해가 ${3*l}% 감소합니다.`,
    to:{3:'쓰러질 사람을 보호',5:'보호 횟수 3번으로 증가'},at:{1:'누군가 저스트 회피에 성공하면 주변의 모두가 12의 보호막을 얻습니다.',3:'방마다 한 번, 쓰러질 사람을 등불이 지켜 줍니다.',5:'등불이 지켜 주는 횟수가 방마다 세 번이 됩니다.'}},
  {k:'tie',n:'잇는 불',g:'연계',c:'#cbb0ff',i:'M8 8a4 4 0 1 0 0 8c4 0 4-8 8-8a4 4 0 1 1 0 8c-4 0-4-8-8-8',each:l=>`모두의 궁극기 게이지 충전 속도가 ${5*l}% 증가합니다.`,
    to:{3:'합동 궁극기를 더 자주 사용',5:'합동 궁극기가 게이지 충전'},at:{1:'연계가 발동할 때마다 주변 모두의 스킬 쿨타임이 0.3초 감소합니다.',3:'합동 궁극기를 30초마다 쓸 수 있고, 8초 안에만 이으면 됩니다.',5:'합동 궁극기가 발동하면 모두의 궁극기 게이지가 25 찹니다.'}}];
const LAMPR={need:[10,30,55,85,120],fade:9,per:3,chief:4,boss:4,extra:2,wait:45,rush:18,reach:52}; // need=단계마다 넣어야 하는 불씨(모두 합쳐), per=보통 방의 불씨, extra=쉼터 대신 싸운 7번째 방의 덤, wait=아무도 안 고를 때, rush=첫 표 뒤 기다리는 초
/* e=모아 둔 불씨, p=갈래마다 넣은 불씨, fed=마지막으로 넣은 방, mask=이 방에서 주운 것 */
const TL={e:0,p:[0,0,0,0],fed:0,mask:0,ep:-1,d:0,seed:0,done:0,slots:[],used:0,saves:0,vote:-1,woke:0,first:0,all:0,evs:[],evN:0,glad:-9,fire:0};
const blues=[]; // 떨어져 있는 불씨
const bitsIn=v=>{let n=0;for(;v;v&=v-1)n++;return n},blueN=()=>Math.max(0,TL.e+bitsIn(TL.mask)),flameAt=p=>LAMPR.need.filter(v=>p>=v).length,flameLv=i=>camp()?0:flameAt(TL.p[i]),lampSum=()=>TL.p.reduce((a,p)=>a+flameAt(p),0);
/* 저장: 이 한 줄이면 적기, 이어하기, 체크포인트로 돌아가기가 다 돼요. 싸우는 방에서 주운 것은 방을 깨야 내 것이 돼요 */
keepRun('lamp',{get:()=>[R.clear?blueN():Math.max(0,TL.e),...TL.p,TL.fed],set:v=>{Object.assign(TL,{e:v[0],p:v.slice(1,5),fed:v[5],mask:0,vote:-1})},clean:v=>Array.isArray(v)&&v.length===6?v.map(q=>num(Math.floor(+q),0,999)):[0,0,0,0,0,0]});

/* ----- 불씨: 어느 적이 가졌는지는 판의 숫자로 정해서 모두에게 같아요 ----- */
function lampIn(){ // 방에 들어올 때. 깬 방에서 주운 것은 모아 두고, 다시 하는 방의 것은 버려요
  if(TL.ep!==R.ep&&TL.ep>=0&&TL.seed===R.seed&&(TL.done||R.d>TL.d))TL.e=blueN();
  blues.length=0;Object.assign(TL,{mask:0,ep:R.ep,d:R.d,seed:R.seed,done:0,used:0,saves:0,vote:-1,woke:0,first:0,all:0,slots:[],fire:0});
  if(camp()||calmRoom()||R.d>=lastOf())return;
  const r=rngOf(R.seed*3+R.d*211),pick=(L,n)=>{L=[...L];const o=[];while(o.length<n&&L.length)o.push(L.splice(r()*L.length|0,1)[0]);return o};
  if(R.k==='chief'||R.k==='boss'){TL.slots=Array(LAMPR[R.k]).fill(1);return}
  const gold=mobs.filter(q=>q.el).map(q=>q.id),L=mobs.filter(q=>!q.el&&!MOBS[q.k].still&&q.k!=='nest').map(q=>q.id);
  TL.slots=[...gold.slice(0,2).flatMap(i=>[i,i]).slice(0,gold.length>1?4:2),...pick(L.length>2?L:[1,2,3,4,5,6],LAMPR.per-(gold.length?1:0)+(stepOf(R.d)===7?LAMPR.extra:0))]}
const hasBlue=q=>TL.slots.some((id,j)=>id===q.id&&!(TL.mask>>j&1));
function dropBlue(q){ // 쓰러질 때마다
  if(camp()||MOBS[q.k].still)return;let i=0;TL.slots.forEach((id,j)=>{if(id!==q.id||TL.mask>>j&1||blues.some(b=>b.j===j))return;const s=i%2?-1:1;blues.push({j,x:q.x,y:Math.min(q.y-20,ground(q.x)-30),vx:s*(40+(i>>1)*70)*(TL.slots.length>3||i?1:.3),vy:-330-i*25,t:now()});i++});if(i)sound('dew',{x:q.x,v:.6})}
function takeBlue(j,x,y,mine){
  if(TL.mask>>j&1)return;TL.mask|=1<<j;const i=blues.findIndex(b=>b.j===j);if(i>=0){x=blues[i].x;y=blues[i].y;blues.splice(i,1)}
  if(x!==undefined){ring(x,y,54,'#7ab8ff',.4,5);burst(x,y,'#a9d4ff',10);pop(x,y-22,'+1','#a9d4ff',mine?1:0)}TL.got=now();if(mine)me.acted=1;chime(1+blueN()%5,mine?.7:.35)}
function blueTick(t,dt){
  for(let i=blues.length;i--;){const b=blues[i],gy=ground(b.x)-26;
    b.vy+=900*dt;b.x=clamp(b.x+b.vx*dt,90,W-90);b.y+=b.vy*dt;if(b.y>gy){b.y=gy;b.vy=0;b.vx*=.8}
    if(R.clear){if(t-R.clearAt>1.2){const e=fighters().filter(e=>!e.down).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x))[0]||me,k=Math.min(1,dt*7);b.x+=(e.x-b.x)*k;b.y+=(e.y-40-b.y)*k;b.vx=b.vy=0;if(t-R.clearAt>2.4){takeBlue(b.j);continue}}} // 방을 깨면 남은 불씨가 저절로 날아와요
    else if(t-b.t>LAMPR.fade){blues.splice(i,1);burst(b.x,b.y,'#5a7898',6);pop(b.x,b.y-20,'꺼짐','#8fa6bd');continue}
    for(const e of mineL())if(!e.down&&Math.hypot(e.x-b.x,e.y-34-b.y)<LAMPR.reach){takeBlue(b.j,b.x,b.y,1);break}}}
/* 연습 친구와 자동 시험이 함께 써요: 가까운 불씨로 갈지 */
function blueWish(e,far=420){if(camp()||e.down)return null;const b=blues.filter(b=>Math.abs(b.x-e.x)<far&&!fighters().some(o=>o!==e&&!o.down&&Math.abs(o.x-b.x)<Math.abs(e.x-b.x)-30)).sort((a,c)=>Math.abs(a.x-e.x)-Math.abs(c.x-e.x))[0];return b?b.x:null}

/* ----- 투표: 다른 투표가 생기면 voters와 countVotes만 바꿔요 ----- */
/* 7번째 방은 순찰꾼과 문 사이, 보스 방은 들머리 */
const lampX2=()=>stepOf(R.d)===7?W-395:stepOf(R.d)===PER?165:null,lampHere=()=>!camp()&&R.k!=='halt'&&lampX2()!==null;
const flameFull=i=>TL.p[i]>=LAMPR.need.at(-1),voteDue=()=>me.in&&!camp()&&!!R.clear&&R.k!=='halt'&&stepOf(R.d)===7&&TL.fed<R.d&&(blueN()>0||blues.length>0)&&!FLAMES.every((q,i)=>flameFull(i));
const voters=()=>[me,...[...S.others.values()].filter(o=>o.r&&!o.away&&o.ep===R.ep&&performance.now()-o.at<4000)],voteOf=e=>e===me?TL.vote:e.lampV?.[0]===R.ep?e.lampV[1]:-1;
const countVotes=()=>{const n=FLAMES.map(()=>0);for(const e of voters()){const v=voteOf(e);if(v>=0)n[v]++}return n};
/* 표가 가장 많은 갈래. 갈리면 그중 덜 자란 쪽, 그것도 같으면 판의 숫자로 */
function voteEnd(){const n=countVotes(),open=FLAMES.map((q,i)=>i).filter(i=>!flameFull(i)),top=Math.max(...open.map(i=>n[i])),L=open.filter(i=>n[i]===top),low=Math.min(...L.map(i=>TL.p[i])),M=L.filter(i=>TL.p[i]===low);return[M[(R.seed+R.d)%M.length],top>0&&L.length>1]}
function castVote(i){if(!voteDue()||!FLAMES[i]||flameFull(i))return;const was=TL.vote;TL.vote=i;$('bless').hidden=true;me.acted=1;chime(2+i,.8);if(was!==i){const x=lampX2();ring(x,ground(x)-90,120,FLAMES[i].c,.5,6);burst(me.x,me.y-50,FLAMES[i].c,12)}askBless()}
const voteLeft=()=>Math.max(0,Math.min(TL.woke+LAMPR.wait,TL.first?TL.first+LAMPR.rush:1e9)-now());
function voteTick(t){
  if(!voteDue()){if(!$('bless').hidden&&TL.card){TL.card=0;$('bless').hidden=true;askBless()}return}
  if(!TL.woke){TL.woke=t;TL.want=1}
  if(TL.want&&t-TL.woke>(calmRoom()?.4:2.5)&&$('bless').hidden){TL.want=0;askBless()}
  const L=voters(),n=L.filter(e=>voteOf(e)>=0).length;if(n&&!TL.first)TL.first=t;if(n===L.length)TL.all||=t;else TL.all=0;
  {const k=L.map(e=>e.u+voteOf(e)).join()+blueN();if(TL.card&&k!==TL.dots){TL.dots=k;voteDots()}}
  if(leads()&&t-R.clearAt>2.6&&(TL.all&&t-TL.all>.9||voteLeft()<=0||R.hold>6.5)){const[i,tie]=voteEnd();feedLamp(i,tie);lampSay(6,i*2+(tie?1:0))}}
/* 불씨를 넣어요. 이 방에서 주운 표시는 남아 있으니 그만큼 빼 둬요 */
function feedLamp(i,tie){const n=blueN(),a=flameAt(TL.p[i]);TL.p[i]+=n;TL.e=-bitsIn(TL.mask);TL.fed=R.d;me.acted=1;grewLamp(i,a,tie,n);stash()}
function grewLamp(i,a,tie,n){
  const q=FLAMES[i],b=flameAt(TL.p[i]),x=lampX2()??me.x,y=ground(x),got=[1,3,5].filter(l=>l>a&&l<=b);TL.glad=now();TL.glow=i;TL.card=0;$('bless').hidden=true;
  for(let k=0;k<Math.min(24,n||8);k++)soon(k*.045,()=>fx.push({k:'blue',x:me.x+(Math.random()-.5)*180,y:me.y-30-Math.random()*50,X:x,Y:y-lampTop()*.8,d:.75,t0:now()}));
  soon(1,()=>{if(R.ep!==TL.ep)return;title(b>a?`${q.n} ${b}단계`:`${q.n}에 불씨를 넣었습니다`,`${tie?'표가 갈려 등불이 대신 골랐습니다. ':''}${b>a?got.length?q.at[got.at(-1)]:q.each(b):`다음 단계까지 ${LAMPR.need[b]-TL.p[i]}개 남음`}`,4200);
    quake=Math.max(quake,.35);sound('relit');[0,2,4,5,7].forEach((c,k)=>soon(k*.1,()=>chime(c,.8)));for(let k=0;k<3;k++)soon(k*.16,()=>ring(x,y-lampTop()*.75,170+k*130,q.c,.9,9));for(let k=0;k<5;k++)burst(x+(Math.random()-.5)*90,y-60-Math.random()*lampTop(),q.c,12);
    for(const e of mineL())if(!e.down){ring(e.x,e.y-36,90,q.c,.6,6);burst(e.x,e.y-40,q.c,12)}});askBless()}

/* 고르는 카드. 축복 상자를 함께 써서 키와 버튼이 같아요. force=버튼으로 다시 열기 */
function showVote(force){
  if(!voteDue()||TL.vote>=0&&!force||!TL.woke)return false;TL.card=1;TL.dots='';
  $('blessN').textContent=`큰 등불에 푸른 불씨 ${blueN()}개를 넣습니다`;$('blessL').textContent=S.others.size?'함께 키울 불을 선택하세요. 표가 많은 쪽이 성장합니다':'키울 불을 선택하세요. 이번 모험이 끝날 때까지 유지됩니다';
  $('cards').replaceChildren(...FLAMES.map((q,i)=>{const a=flameAt(TL.p[i]),p=TL.p[i]+blueN(),b=flameAt(p),full=flameFull(i),el2=document.createElement('button'),got=[1,3,5].filter(l=>l>a&&l<=Math.max(b,a+1)),next=LAMPR.need[Math.max(b,a+1)-1];el2.type='button';el2.disabled=full;el2.style.setProperty('--h',q.c);
    el2.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>${q.g} · ${full?'최대 단계':b>a?`${a?`${a}단계에서 `:''}${b}단계로`:`${b+1}단계까지 ${next-p}개 남음`}</i><span>${q.each(Math.max(b,a+1,1)>5?5:Math.max(b,a+1))}${got.length?` ${q.at[got.at(-1)]}`:''}</span>${full||got.length?'':`<small>${b<3?3:5}단계: ${q.to[b<3?3:5]}</small>`}<em class="dots"></em>${touch?'':`<kbd>${i+1}</kbd>`}`;el2.onclick=()=>takeBless(i);return el2}));
  $('cards').classList.add('four');voteDots();$('bless').hidden=false;return true}
function voteDots(){[...$('cards').children].forEach((b,i)=>{const d=b.querySelector('.dots');if(d)d.replaceChildren(...voters().filter(e=>voteOf(e)===i).map(e=>{const s=document.createElement('u');s.style.background=COLORS[e.c];s.title=e.name;return s}))})}
const voteOpen=()=>!!TL.card&&!$('bless').hidden;
const voteText=()=>{const L=voters();return`큰 등불 투표 ${L.filter(e=>voteOf(e)>=0).length}/${L.length} · ${Math.ceil(voteLeft())}초`};

/* ----- 등불의 힘 ----- */
const surge=()=>flameLv(0)>4&&!R.clear&&(now()-R.at)%20>15,duoK=()=>flameLv(0)>0?1.2:1.15,teamHit=()=>(1+.03*flameLv(0))*(surge()?1.3:1),teamHurt=n=>n*(1-.03*flameLv(2)),teamUlt=()=>1+.05*flameLv(3);
const duetGap=()=>flameLv(3)>2?30:40,duetSpan=()=>flameLv(3)>2?8:5,lampHeal=()=>.04*flameLv(1);
/* 함께 때린 적이 쓰러질 때: 같이 때린 사람마다 자기 몫을 터뜨려요 */
function teamPop(q){if(flameLv(0)<3||!q.who||q.popped)return;const t=now(),n=Object.values(q.who).filter(v=>t-v<3).length;if(n<2)return;const x=q.x,y=q.y-q.h/2;ring(x,y,150,'#ffb84a',.45,8);if(!(t-q.who[uid]<3))return;soon(.1,()=>{for(const z of alive())if(Math.hypot(z.x-x,z.y-z.h/2-y)<165+z.w)harm(z,20,'#ffc46b')})}
function teamLink(x){if(flameLv(3)>0)cared(x,620,e=>{for(const i of[1,2])if(e.cd[i]>now())e.cd[i]-=.3})}
function teamDuet(x){if(flameLv(3)>4)cared(x,1200,e=>{e.ult=Math.min(100,(e.ult||0)+25)})}
/* 쓰러질 순간에 등불이 감싸 줘요. 모두가 함께 쓰는 횟수예요 */
function teamSave(e){if(flameLv(2)<3||R.clear||TL.saves>=(flameLv(2)>4?3:1))return false;lampSay(5,e.x,e===bot?1:0);e.hp=Math.round(maxHp(e)*.25);e.inv=now()+2;return true}
/* 일어난 일: [번호, 종류, 자리, 덧붙임]. 1=일으킴 2=모두 회복 3=모두 일으킴 4=딱 맞게 5=감싸 줌 6=불씨를 넣음 */
function lampSay(k,x,a=0){TL.evs=[...TL.evs,[++TL.evN,k,Math.round(x),a,R.ep]].slice(-6);me.acted=1;if(k!==6)lampDo(me,k,x,a)}
function lampDo(o,k,x,a){
  if(k===1){ring(x,ground(x)-40,260,'#9be88a',.6,8);near(x,ground(x)-40,420,e=>heal(e,maxHp(e)*.12))}
  if(k===2&&!(TL.used&1)){TL.used|=1;shineAll('#9be88a','등불의 온기');for(const e of mineL())heal(e,maxHp(e)*.2)}
  if(k===3&&!(TL.used&2)){TL.used|=2;shineAll('#c9ffb0','모두 부활!');for(const e of mineL())if(e.down){e.down=0;e.hp=Math.round(maxHp(e)*.4);e.inv=now()+1.5}}
  if(k===4)for(const e of mineL())if(!e.down&&Math.abs(e.x-x)<320){e.sh=Math.max(e.shT>now()?e.sh:0,12);e.shT=now()+4;ring(e.x,e.y-36,56,'#8fc4ff',.35,4)}
  if(k===5){TL.saves++;ring(x,ground(x)-40,150,'#8fc4ff',.7,9);sound('relit',{v:.7});const left=(flameLv(2)>4?3:1)-TL.saves;toast(`${a?'연습 친구':o===me?'나':o.name}를 등불이 지켜 줬습니다${left>0?` · ${left}번 남음`:''}`)}}
function shineAll(c,s){for(const e of fighters()){ring(e.x,e.y-36,120,c,.7,7);if(mineL().includes(e))pop(e.x,e.y-176,s,c,1)}for(let i=0;i<3;i++)soon(i*.09,()=>chime(i*2,.8));if(!calm)quake=Math.max(quake,.15)}

/* ----- 매 순간 ----- */
function lampTick(dt){
  if(camp()||TL.ep!==R.ep)return;const t=now();if(R.clear)TL.done=1;blueTick(t,dt);voteTick(t);if(R.clear)return;
  if(flameLv(1)>2&&!(TL.used&1)&&mineL().some(e=>!e.down&&e.hp<maxHp(e)*.3))lampSay(2,me.x);
  if(flameLv(1)>4&&!(TL.used&2)&&leads()&&!lostNow()){const F=fighters(),n=F.filter(e=>e.down&&!e.spare).length;if(n>=(F.length>2?2:1))lampSay(3,me.x)}
  {const s=surge();if(s&&!TL.fire){shineAll('#ffc46b','등불이 타오릅니다!');sound('surge',{v:.5})}TL.fire=s?1:0}}
/* tl=[방, 주운 것, 모아 둔 것, 갈래 넷, 넣은 방, 내 표], te=일어난 일 */
const lampNews=()=>camp()?{}:{tl:[R.ep,TL.mask,TL.e,...TL.p,TL.fed,TL.vote],te:TL.evs.length?TL.evs:undefined};
function hearLamp(o,p){
  const z=p.tl;if(Array.isArray(z)&&z.length===9&&z.every(Number.isFinite)&&z[0]===R.ep&&!camp()&&TL.ep===R.ep){
    o.lampV=[R.ep,num(z[8],-1,3,-1)|0];const v=num(z[1],0,1023)|0,fed=num(z[7],0,MAXD)|0;TL.slots.forEach((id,j)=>{if(v>>j&1)takeBlue(j)});
    if(fed>TL.fed||fed===TL.fed&&leader()===o.u){const P=z.slice(3,7).map(q=>num(q,0,999)|0),i=P.findIndex((q,i)=>q>TL.p[i]),a=i<0?0:flameAt(TL.p[i]),n=i<0?0:P[i]-TL.p[i],fresh=fed===R.d&&fed>TL.fed;TL.e=num(z[2],-10,999)|0;TL.p=P;TL.fed=fed;if(fresh&&i>=0&&t0Ok())grewLamp(i,a,Array.isArray(p.te)&&p.te.some(s=>s?.[1]===6&&s[4]===R.ep&&s[2]&1),n)}}
  if(Array.isArray(p.te)){let top=o.teN??-1;for(const s of p.te.slice(-6)){if(!Array.isArray(s)||!s.every(Number.isFinite)||!(s[0]>top))continue;top=s[0];if(s[1]!==6&&o.heard&&s[4]===R.ep&&!camp()&&o.ep===R.ep)lampDo(o,s[1],num(s[2],0,W),s[3]?1:0)}o.teN=top}}
const t0Ok=()=>now()-R.at>1; // 막 들어온 사람에게는 이미 끝난 투표를 다시 보여 주지 않아요
/* 결과 화면 한 줄 */
const lampLine=()=>TL.p.map((p,i)=>flameAt(p)?`${FLAMES[i].n} ${flameAt(p)}단계`:'').filter(Boolean).join(' · ');
