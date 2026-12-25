/* ===== 헌책 장수의 퀴즈 =====
   지역마다 3번째 방을 깬 뒤에 만나요. 과반수가 곁에 모이면 시작하고, 모이기 싫으면 그냥 지나가도 돼요. 한 번에 두 문제예요.
   답은 바닥의 자리 넷 가운데 하나에 서서 골라요. 시간이 끝나면 서 있는 사람의 표만 세요.
   과반수가 맞히면 모두 좋은 효과, 과반수가 틀리면 모두 아주 약한 나쁜 효과, 어느 쪽도 아니면 아무 일도 없어요.
   둘 이상이면 그중 두 사람에게만 "이건 아니다" 하는 귀띔이 하나씩 보여요. 서로 말해 줘야 도움이 돼요.
   문제는 quiz-bank.js에 있어요. 판의 씨앗 숫자로 섞어서 한 판에 같은 문제가 두 번 나오지 않아요 */
const QUIZZER={k:'modori',n:'헌책 장수 모도리',a:['책은 무겁고 답은 가볍지. 문제 둘만 풀고 가지 않겠나?','답이라고 생각하는 자리에 서면 돼. 여럿이 맞히면 이 지역 보스를 이길 때까지 힘이 되고, 여럿이 틀리면 그때까지 조금 고생할 거야.','절반 넘게 내 곁에 모이면 시작하지.'],idle:'모르면 물어봐. 나 말고, 옆 사람한테.'};
const QUIZ={ask:22,hurry:3.2,show:7.5,gather:4,near:330,n:2};
/* ----- 퀴즈 효과 -----
   회복으로 지워지지 않고, 그 지역의 보스를 이기거나 지역이 바뀌면 끝나요. 한 지역의 두 문제는 서로 다른 종류를 줘요.
   그래서 같은 수치가 두 번 더해지지 않고, 아무리 나빠도 아래 적힌 값까지예요. 정예도 지역에 한 마리뿐이에요.
   k=이름표, n=화면에 늘 보이는 글, d=설명. 0~2가 맞혔을 때, 3~5가 틀렸을 때 */
const QFX=[{k:'pow',n:'공격력 +6%',d:'주는 피해가 6% 증가합니다.'},{k:'quick',n:'쿨타임 -6%',d:'스킬 쿨타임이 6% 감소합니다.'},{k:'redraw',n:'축복 다시 뽑기 1회',d:'축복을 고를 때 보기를 한 번 바꿀 수 있습니다.'},
  {k:'soft',n:'받는 피해 +5%',d:'받는 피해가 5% 증가합니다.'},{k:'slow',n:'쿨타임 +5%',d:'스킬 쿨타임이 5% 증가합니다.'},{k:'hound',n:'정예 추격',d:'다음 일반 전투에 정예 하나가 더 나옵니다.'}];
/* 저장: p=지역, L=걸린 것들. 체크포인트로 돌아가도 지금 값 그대로예요 */
keepRun('quiz',{get:()=>me.qz,set:v=>{me.qz=v},back:(was,cur)=>cur,clean:v=>({p:num(Math.floor(v?.p),0,99),L:[...new Set(Array.isArray(v?.L)?v.L:[])].filter(i=>Number.isInteger(i)&&i>=0&&i<QFX.length).slice(0,QUIZ.n)})});
const OWED=1<<11,CAME=1<<12,HOUNDID=91; // 정예가 올 차례인지와 이미 왔는지는 부탁과 같은 자리(fates.b)에 적어서 모두 같아요
const quizOn=()=>!camp()&&me.qz.p===partOf(R.d)&&!(R.k==='boss'&&R.clear===1),quizFx=()=>quizOn()?me.qz.L.filter(i=>i!==5||!(bitsOf()&CAME)).map(i=>QFX[i]):[],quizHas=(e,i)=>(e===me||e===bot)&&quizOn()&&me.qz.L.includes(i);
const quizMul=e=>quizHas(e,0)?1.06:1,quizSoft=e=>quizHas(e,3)?1.05:1,quizCd=e=>(quizHas(e,1)?.94:1)*(quizHas(e,4)?1.05:1);
function quizGive(res,j){const p=partOf(R.d),i=(res===2?3:0)+(R.seed+p+j)%3;if(me.qz.p!==p)me.qz={p,L:[]};if(!me.qz.L.includes(i))me.qz.L.push(i);if(i===5)addBit(OWED);return QFX[i]}
/* 축복 다시 뽑기: 되도록 지금 보기에 없던 것으로 */
const redraws=()=>quizHas(me,2)?1:0;
function redraw(){if(!redraws()||!me.offer?.length)return;const was=me.offer;let best=null,low=9;for(let k=0;k<12&&low;k++){const L=offer(),n=L.filter(q=>was.includes(q)).length;if(n<low){low=n;best=L}}me.offer=best;me.qz.L=me.qz.L.filter(i=>i!==2);me.acted=1;sound('cards');askBless(1);stash()}
{const b=document.createElement('button');b.id='redrawB';b.type='button';b.hidden=true;b.textContent='다시 뽑기 1회';b.onclick=redraw;$('meltB').after(b)}
/* 정예: 우두머리와 보스 방은 건너뛰고, 다음 일반 전투에 한 번. 길잡이만 불러요 */
function houndTick(t){
  if(quizHas(me,5))addBit(OWED);const v=bitsOf();if(!(v&OWED)||v&CAME||R.clear||t-R.at<3||calmRoom()||R.k==='boss'||R.k==='chief'||R.k==='horde'||!leads())return;addBit(CAME);
  const L=POOL[zoneOf(R.d)],F=F1(),x=F?F.x<W/2?Math.min(W-220,F.x+600):Math.max(220,F.x-600):W/2,m=addMob(HOUNDID,L[(R.seed+R.d)%Math.min(3,L.length)][0],clamp(x,120,W-120),1);m.next=t+1.2;m.awake=true;arrive(m)}
/* 걸려 있는 효과는 체력 막대 위에 늘 보여요 */
const qfxBox=document.createElement('div');qfxBox.id='qfx';$('me').prepend(qfxBox);let qfxKey='';
setInterval(()=>{const L=me.in?quizFx():[],k=L.map(q=>q.k).join();if(k===qfxKey)return;qfxKey=k;qfxBox.replaceChildren(...L.map(q=>{const e=document.createElement('span');e.className=QFX.indexOf(q)<3?'up':'down';e.title=q.d;e.textContent=q.n;return e}))},200);

let quiz={ep:-1,seq:0,ph:'',j:0,res:0,t0:0,h:0,at:[],of:0,say:0,only:0};
/* 이 방의 j번째 문제: 씨앗 숫자로 섞은 차례에서 지역마다 둘씩 */
const quizMemo={s:-1,L:[]},quizAt=(d,j)=>{if(quizMemo.s!==R.seed){const r=rngOf(R.seed*13+5),L=BANK.map((_,i)=>i);for(let i=L.length;--i>0;){const k=r()*(i+1)|0;[L[i],L[k]]=[L[k],L[i]]}Object.assign(quizMemo,{s:R.seed,L})}return BANK[quizMemo.L[((partOf(d)-1)*QUIZ.n+j)%BANK.length]]};
const quizRoom=()=>folkRoom()&&stepOf(R.d)===3;
/* 문과 가운데 물건을 피한 자리. 모도리는 답 넷의 가운데 뒤에 서요 */
const quizGap=()=>calmRoom()?148:176,quizX=()=>calmRoom()?Math.round(330+quizGap()*1.5)-90:R.k==='guard'||R.k==='twin'?W-900:W-1060,ansX=i=>quizX()+(i-1.5)*quizGap();
const crewP=()=>{const T=performance.now();return[me,...[...S.others.values()].filter(o=>o.r&&T-o.at<3000&&o.ld>0&&o.ep===R.ep)].filter(e=>!e.down)};
const quizNews=()=>quiz.ep===R.ep&&quiz.seq?[quiz.ep,quiz.seq,quiz.ph,quiz.j,quiz.res,quiz.at]:undefined;
const quizGo=(ph,j,res=0)=>{Object.assign(quiz,{ph,j,res,t0:now(),h:0});quiz.seq++;me.acted=1;quizSound(ph,res)};
const quizSound=(ph,res)=>{if(ph==='ask')sound('cards');if(ph==='show'){if(res===1)[0,2,4,5].forEach((n,i)=>soon(i*.09,()=>chime(n,.8)));else sound(res===2?'nope':'tap')}};
/* 체크포인트로 돌아와 같은 방을 다시 깨도, 이미 푼 문제는 다시 내지 않아요 */
const quizWas=()=>{const n=clamp(me.fd[4]-R.d*4,0,QUIZ.n);return n>=QUIZ.n?{ph:'done',j:n-1}:{j:n}};
function quizTick(dt){
  if(quiz.ep!==R.ep)quiz={ep:R.ep,seq:0,ph:'',j:0,res:0,t0:0,h:0,at:[],of:0,say:0,only:0,...quizWas()};houndTick(now());if(!quizRoom()||!me.in)return;
  for(const o of S.others.values())if(o.qz&&o.ep===R.ep){if(leader()===o.u)hearQuiz(o.qz);o.qz=null}
  const t=now(),P=crewP(),X=quizX(),near=P.filter(e=>Math.abs(e.x-X)<QUIZ.near),q=quiz,age=t-q.t0;q.of=P.length;
  if(!q.ph||q.ph==='wait'){const on=near.length*2>P.length&&(P.length>1||chat.id==='quiz'&&chat.i>=chat.L.length-1);q.near=near.length;q.h=on?q.h+dt:Math.max(0,q.h-dt*2);
    if(near.length&&!q.say&&P.length>1){q.say=1;if(!near.includes(me))toast(`${QUIZZER.n}가 퀴즈를 준비합니다. 과반수가 모이면 시작합니다`)}
    if(leads()&&q.h>=QUIZ.gather)quizGo('ask',q.j);return}
  if(q.ph==='ask'){const at=[0,0,0,0];for(const e of P){let i=-1;for(let k=0;k<4;k++)if(Math.abs(ansX(k)-e.x)<SPOT&&e.y>ground(e.x)-70)i=k;e.ans=i;if(i>=0)at[i]++}q.at=at;const n=at.reduce((a,b)=>a+b,0);
    if(n===P.length){if(!q.all)q.all=t}else q.all=0;
    if(leads()&&(age>QUIZ.ask||q.all&&t-q.all>QUIZ.hurry&&age>5)){const right=at[quizAt(R.d,q.j).a];quizGo('show',q.j,!n?0:right*2>n?1:(n-right)*2>n?2:0)}return}
  if(q.ph==='show'){const mark=R.d*4+q.j+1;if(me.fd[4]<mark){me.fd[4]=mark;if(q.res){const z=quizGive(q.res,q.j);q.got=`${z.n} · 이 지역 보스를 이길 때까지`;if(q.res===1)gain('quiz')}else q.got=q.at.some(Boolean)?'의견이 갈려 아무 일도 없습니다':'답한 사람이 없습니다';stash()}
    if(leads()&&age>QUIZ.show){if(q.j+1<QUIZ.n)quizGo(near.length*2>P.length?'ask':'wait',q.j+1);else quizGo('done',q.j)}}}
function hearQuiz(v){if(!Array.isArray(v)||v[0]!==R.ep||!(v[1]>quiz.seq)||!['ask','show','wait','done'].includes(v[2]))return;const seen=quiz.ph+quiz.j;Object.assign(quiz,{seq:num(v[1],0,1e6),ph:v[2],j:num(v[3],0,QUIZ.n-1)|0,res:num(v[4],0,2)|0,t0:now(),h:0,all:0});if(Array.isArray(v[5]))quiz.at=[0,1,2,3].map(i=>num(v[5][i],0,8)|0);if(quiz.ph+quiz.j!==seen)quizSound(quiz.ph,quiz.res)}
/* 귀띔: 문제마다 두 사람에게 틀린 보기 하나씩 */
function quizHint(z){const L=crewP().map(e=>e.u).sort(),n=L.length;if(n<2)return-1;const k=(R.seed+R.d+quiz.j)%n,i=L[k]===uid?0:L[(k+1)%n]===uid?1:-1;if(i<0)return-1;const bad=[0,1,2,3].filter(v=>v!==z.a);return bad[(R.seed+quiz.j+i)%3]}
function drawQuiz(n,vis,lights){
  if(!quizRoom()||quiz.ph!=='ask'&&quiz.ph!=='show')return;const z=quizAt(R.d,quiz.j);for(let i=0;i<4;i++){const X=ansX(i);if(!vis(X,120))continue;const show=quiz.ph==='show',ok=show&&i===z.a,on=!show&&me.ans===i;spotRing(X,ground(X),on||ok,ok?1:0,show&&!ok,n);lights.push([X,ground(X)-30,130,on||ok?'#ffd569':'#9fc2ff',ok?.95:.55])}}
/* 휴대폰: 문제 상자를 윗줄 버튼 아래에 둬요 */
const quizLow=()=>document.body.classList.contains('flat'),quizSeen=()=>me.in&&quizRoom()&&!sceneOn()&&(quiz.ph==='ask'||quiz.ph==='show')&&Math.abs(cam.x-quizX())<vw/2+520;
/* 휴대폰에서 문제를 푸는 동안은 네 자리가 다 보이는 곳을 비춰요. 내가 화면 밖으로 나가지는 않아요. 보는 자리만 옮기고 판정은 그대로예요 */
const quizCam=x=>quizLow()&&quizSeen()?clamp(quizX()-vw*.04,me.x-vw*.42,me.x+vw*.42):x;
function labelQuiz(vis,F){
  if(!quizRoom()||sceneOn())return;const X=quizX();if(!vis(X,520))return;const q=quiz,t=now(),y=ground(X);g.textAlign='center';
  const text=(s,x,y,c)=>{g.lineWidth=4;g.strokeStyle='#04060ad9';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
  if(!q.ph||q.ph==='wait'){if(q.near&&q.of>1||q.h>.1){g.font=F(14);const Y=y-(chat.id==='quiz'?250:182);text(q.of>1?`퀴즈까지 ${q.near}/${halfUp(q.of)}명`:'곧 퀴즈 시작',X,Y,'#ffe2a0');if(q.h>0)bar(X,Y+8,110,Math.min(1,q.h/QUIZ.gather),0,'#ffd569')}return}
  if(q.ph==='done')return;const z=quizAt(R.d,q.j),show=q.ph==='show',f=fz(18),w=Math.min(620,vw*.72,quizLow()?vw-180/sc:9e3);g.font=`700 ${f}px "Gowun Batang",serif`;
  const A=wrapText(show?`정답은 ${z.a+1}번, ${z.o[z.a]}`:z.q,w-44);g.font=F(14);const B=show?wrapText(z.e,w-44).concat(q.got||[]):[],hint=show?-1:quizHint(z);if(hint>=0)B.push(`나만 아는 힌트: ${hint+1}번은 오답`);
  /* 휴대폰: 바닥의 답이 버튼에 가려도 읽히게 보기 넷을 상자 안에도 적어요. 길면 한 줄에 둘, 하나씩으로 나눠요 */
  const ff=fz(14),O=quizLow()&&!show?z.o.map((s,i)=>`${i+1}. ${s}`):[],wide=Math.max(0,...O.map(s=>g.measureText(s).width))+16,col=[4,2].find(n=>wide*n<=w-20)||1,oh=Math.ceil(O.length/col)*(ff+8);
  const h=22+A.length*(f+7)+oh+B.length*(ff+7)+8,side=quizLow()?164/sc:0,px=clamp(X,cam.x-vw/2+w/2+8+side,cam.x+vw/2-w/2-8);let py=y-196-h;
  if(quizLow())py=Math.max(py,yOf(74)) // 휴대폰에서는 윗줄 버튼과 친구 목록을 피해서
  g.fillStyle='#07090df0';g.fillRect(px-w/2,py,w,h);g.strokeStyle=show?q.res===1?'#ffd569':q.res===2?'#c8584a':'#c9a96a99':'#c9a96a99';g.lineWidth=1.4;g.strokeRect(px-w/2,py,w,h);
  g.font=`700 ${f}px "Gowun Batang",serif`;g.fillStyle='#f6e7c0';A.forEach((s,i)=>g.fillText(s,px,py+14+f*.9+i*(f+7)));g.font=F(14);const cw=Math.min(wide+24,(w-20)/col);O.forEach((s,i)=>{g.fillStyle=me.ans===i?'#ffd569':'#e6e0cf';g.fillText(s,px+(i%col-(col-1)/2)*cw,py+16+A.length*(f+7)+ff+(i/col|0)*(ff+8))});B.forEach((s,i)=>{g.fillStyle=!show?'#aab4ff':i===B.length-1&&q.got?q.res===2?'#ff9a86':'#ffd98a':'#d8d2c2';g.fillText(s,px,py+14+A.length*(f+7)+oh+ff+i*(ff+7))});
  if(!show){const u=clamp(1-(t-q.t0)/QUIZ.ask,0,1);g.fillStyle='#ffd569';g.fillRect(px-w/2,py+h-3,w*u,3)}
  g.font=F(12.5);text(`${q.j+1}/${QUIZ.n} · ${z.c}`,px,py-8,'#c9a96a');
  for(let i=0;i<4;i++){const x=ansX(i),gy=ground(x),ok=show&&i===z.a,on=me.ans===i&&!show,n=q.at[i]|0;g.globalAlpha=show&&!ok?.5:1;g.font=F(16);const L=wrapText(`${i+1}. ${z.o[i]}`,quizGap()-14);L.forEach((s,k)=>text(s,x,gy+32+fz(16)*.8+k*(fz(16)+4),ok?'#ffd569':on?'#ffe2a0':'#f1fbf5'));if(n&&(q.of>1||show)){g.font=F(13);text(`${n}명`,x,gy+32+fz(16)*.8+L.length*(fz(16)+4),'#ffd98a')}g.globalAlpha=1}}
