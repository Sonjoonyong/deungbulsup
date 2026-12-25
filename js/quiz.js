/* ===== 헌책 장수의 퀴즈 =====
   지역마다 3번째 방을 깬 뒤에 만나요. 과반수가 곁에 모이면 시작하고, 모이기 싫으면 그냥 지나가도 돼요. 한 번에 두 문제예요.
   답은 바닥의 자리 넷 가운데 하나에 서서 골라요. 시간이 끝나면 서 있는 사람의 표만 세요.
   과반수가 맞히면 모두 작은 선물, 과반수가 틀리면 모두 아주 작은 벌, 어느 쪽도 아니면 아무 일도 없어요.
   둘 이상이면 그중 두 사람에게만 "이건 아니다" 하는 귀띔이 하나씩 보여요. 서로 말해 줘야 도움이 돼요.
   문제는 quiz-bank.js에 있어요. 판의 씨앗 숫자로 섞어서 한 판에 같은 문제가 두 번 나오지 않아요 */
const QUIZZER={k:'modori',n:'헌책 장수 모도리',a:['책은 무겁고 답은 가볍지. 문제 둘만 풀고 가지 않겠나?','답이라고 생각하는 자리에 서면 돼. 여럿이 맞히면 선물이 있고, 여럿이 틀리면 책 먼지를 좀 마실 거야.','절반 넘게 내 곁에 모이면 시작하지.'],idle:'모르면 물어봐. 나 말고, 옆 사람한테.'};
const QUIZ={ask:22,hurry:3.2,show:7.5,gather:4,near:330,n:2};
/* 맞히면 받는 것과 틀리면 받는 벌. 문제마다 하나씩 정해져 있어요 */
const PRIZE=[{d:'빛조각을 15개 받았어요',go(){coins(15)}},{d:'체력을 30% 회복했어요',go(){gainHp(maxHp(me)*.3)}},{d:'궁극기 게이지가 30 찼어요',go(){me.ult=Math.min(100,(me.ult||0)+30)}},{d:'피해 40을 막는 보호막을 받았어요',go(){me.sh=Math.max(me.shT>now()?me.sh:0,40);me.shT=now()+90}}];
const FINE=[{d:'책 먼지를 마셔 체력이 8% 줄었어요',go(){lose(.08)}},{d:'김이 빠져 궁극기 게이지가 15 줄었어요',go(){me.ult=Math.max(0,(me.ult||0)-15)}},{d:'책값으로 빛조각 5를 냈어요',go(){coins(-5)}}];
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
function quizTick(dt){
  if(quiz.ep!==R.ep)quiz={ep:R.ep,seq:0,ph:'',j:0,res:0,t0:0,h:0,at:[],of:0,say:0,only:0};if(!quizRoom()||!me.in)return;
  for(const o of S.others.values())if(o.qz&&o.ep===R.ep){if(leader()===o.u)hearQuiz(o.qz);o.qz=null}
  const t=now(),P=crewP(),X=quizX(),near=P.filter(e=>Math.abs(e.x-X)<QUIZ.near),q=quiz,age=t-q.t0;q.of=P.length;
  if(!q.ph||q.ph==='wait'){const on=near.length*2>P.length&&(P.length>1||chat.id==='quiz'&&chat.i>=chat.L.length-1);q.near=near.length;q.h=on?q.h+dt:Math.max(0,q.h-dt*2);
    if(near.length&&!q.say&&P.length>1){q.say=1;if(!near.includes(me))toast(`${QUIZZER.n}가 퀴즈를 내려고 해요. 절반 넘게 모이면 시작해요`)}
    if(leads()&&q.h>=QUIZ.gather)quizGo('ask',q.j);return}
  if(q.ph==='ask'){const at=[0,0,0,0];for(const e of P){let i=-1;for(let k=0;k<4;k++)if(Math.abs(ansX(k)-e.x)<SPOT&&e.y>ground(e.x)-70)i=k;e.ans=i;if(i>=0)at[i]++}q.at=at;const n=at.reduce((a,b)=>a+b,0);
    if(n===P.length){if(!q.all)q.all=t}else q.all=0;
    if(leads()&&(age>QUIZ.ask||q.all&&t-q.all>QUIZ.hurry&&age>5)){const right=at[quizAt(R.d,q.j).a];quizGo('show',q.j,!n?0:right*2>n?1:(n-right)*2>n?2:0)}return}
  if(q.ph==='show'){const mark=R.d*4+q.j+1;if(me.fd[4]<mark){me.fd[4]=mark;const L=q.res===1?PRIZE:q.res===2?FINE:null;q.got='';if(L){const z=L[(R.seed+R.d+q.j)%L.length];z.go();q.got=z.d;if(q.res===1)gain('quiz')}else q.got=q.at.some(Boolean)?'의견이 반으로 갈려서 아무 일도 없었어요':'아무도 답하지 않았어요';stash()}
    if(leads()&&age>QUIZ.show){if(q.j+1<QUIZ.n)quizGo(near.length*2>P.length?'ask':'wait',q.j+1);else quizGo('done',q.j)}}}
function hearQuiz(v){if(!Array.isArray(v)||v[0]!==R.ep||!(v[1]>quiz.seq)||!['ask','show','wait','done'].includes(v[2]))return;const seen=quiz.ph+quiz.j;Object.assign(quiz,{seq:num(v[1],0,1e6),ph:v[2],j:num(v[3],0,QUIZ.n-1)|0,res:num(v[4],0,2)|0,t0:now(),h:0,all:0});if(Array.isArray(v[5]))quiz.at=[0,1,2,3].map(i=>num(v[5][i],0,8)|0);if(quiz.ph+quiz.j!==seen)quizSound(quiz.ph,quiz.res)}
/* 귀띔: 문제마다 두 사람에게 틀린 보기 하나씩 */
function quizHint(z){const L=crewP().map(e=>e.u).sort(),n=L.length;if(n<2)return-1;const k=(R.seed+R.d+quiz.j)%n,i=L[k]===uid?0:L[(k+1)%n]===uid?1:-1;if(i<0)return-1;const bad=[0,1,2,3].filter(v=>v!==z.a);return bad[(R.seed+quiz.j+i)%3]}
function drawQuiz(n,vis,lights){
  if(!quizRoom()||quiz.ph!=='ask'&&quiz.ph!=='show')return;const z=quizAt(R.d,quiz.j);for(let i=0;i<4;i++){const X=ansX(i);if(!vis(X,120))continue;const show=quiz.ph==='show',ok=show&&i===z.a,on=!show&&me.ans===i;spotRing(X,ground(X),on||ok,ok?1:0,show&&!ok,n);lights.push([X,ground(X)-30,130,on||ok?'#ffd569':'#9fc2ff',ok?.95:.55])}}
function labelQuiz(vis,F){
  if(!quizRoom()||sceneOn())return;const X=quizX();if(!vis(X,520))return;const q=quiz,t=now(),y=ground(X);g.textAlign='center';
  const text=(s,x,y,c)=>{g.lineWidth=4;g.strokeStyle='#04060ad9';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
  if(!q.ph||q.ph==='wait'){if(q.near&&q.of>1||q.h>.1){g.font=F(14);const Y=y-(chat.id==='quiz'?250:182);text(q.of>1?`퀴즈까지 ${q.near}/${halfUp(q.of)}명`:'곧 퀴즈를 시작해요',X,Y,'#ffe2a0');if(q.h>0)bar(X,Y+8,110,Math.min(1,q.h/QUIZ.gather),0,'#ffd569')}return}
  if(q.ph==='done')return;const z=quizAt(R.d,q.j),show=q.ph==='show',f=fz(18),w=Math.min(620,vw*.72);g.font=`700 ${f}px "Gowun Batang",serif`;
  const A=wrapText(show?`정답은 ${z.a+1}번, ${z.o[z.a]}`:z.q,w-44);g.font=F(14);const B=show?wrapText(z.e,w-44).concat(q.got||[]):[],hint=show?-1:quizHint(z);if(hint>=0)B.push(`나만 들은 귀띔: ${hint+1}번은 아니에요`);
  const h=22+A.length*(f+7)+B.length*(fz(14)+7)+8,px=clamp(X,cam.x-vw/2+w/2+8,cam.x+vw/2-w/2-8),py=y-196-h;
  g.fillStyle='#07090df0';g.fillRect(px-w/2,py,w,h);g.strokeStyle=show?q.res===1?'#ffd569':q.res===2?'#c8584a':'#c9a96a99':'#c9a96a99';g.lineWidth=1.4;g.strokeRect(px-w/2,py,w,h);
  g.font=`700 ${f}px "Gowun Batang",serif`;g.fillStyle='#f6e7c0';A.forEach((s,i)=>g.fillText(s,px,py+14+f*.9+i*(f+7)));g.font=F(14);B.forEach((s,i)=>{g.fillStyle=!show?'#aab4ff':i===B.length-1&&q.got?q.res===2?'#ff9a86':'#ffd98a':'#d8d2c2';g.fillText(s,px,py+14+A.length*(f+7)+fz(14)+i*(fz(14)+7))});
  if(!show){const u=clamp(1-(t-q.t0)/QUIZ.ask,0,1);g.fillStyle='#ffd569';g.fillRect(px-w/2,py+h-3,w*u,3)}
  g.font=F(12.5);text(`${q.j+1}/${QUIZ.n} · ${z.c}`,px,py-8,'#c9a96a');
  for(let i=0;i<4;i++){const x=ansX(i),gy=ground(x),ok=show&&i===z.a,on=me.ans===i&&!show,n=q.at[i]|0;g.globalAlpha=show&&!ok?.5:1;g.font=F(16);const L=wrapText(`${i+1}. ${z.o[i]}`,quizGap()-14);L.forEach((s,k)=>text(s,x,gy+32+fz(16)*.8+k*(fz(16)+4),ok?'#ffd569':on?'#ffe2a0':'#f1fbf5'));if(n&&(q.of>1||show)){g.font=F(13);text(`${n}명`,x,gy+32+fz(16)*.8+L.length*(fz(16)+4),'#ffd98a')}g.globalAlpha=1}}
