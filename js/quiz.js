/* ===== 헌책 장수의 퀴즈 =====
   지역마다 3번째 방을 깬 뒤에 만나요. 과반수가 곁에 모이면 시작하고, 모이기 싫으면 그냥 지나가도 돼요. 한 번에 두 문제예요.
   답은 바닥의 자리 넷 가운데 하나에 서서 골라요. 시간이 끝나면 서 있는 사람의 표만 세요.
   답한 사람의 절반 넘게 맞히면 모두 이득, 아니면 모두 벌이에요. 반반도, 아무도 답하지 않은 것도, 문제를 두고 떠난 것도 틀린 것으로 봐요.
   무엇이 걸렸는지는 문제마다 먼저 보여 줘요. 한 문제를 풀고 자리를 떠나면 다음 문제는 시작하지 않아요.
   둘 이상이면 그중 두 사람에게만 "이건 아니다" 하는 귀띔이 하나씩 보여요. 서로 말해 줘야 도움이 돼요.
   문제는 quiz-bank.js에 있어요. 판의 씨앗 숫자로 섞어서 한 판에 같은 문제가 두 번 나오지 않아요 */
const QUIZZER={k:'modori',n:'헌책 장수 모도리',a:['책은 무겁고 답은 가볍지. 문제 둘만 풀고 가지 않겠나?','답이라고 생각하는 자리에 서면 돼. 절반 넘게 맞히면 이 지역 보스를 이길 때까지 큰 힘이 되지. 아니면 그때까지 톡톡히 고생할 거야.','무엇이 걸렸는지는 먼저 보여 주지. 절반 넘게 내 곁에 모이면 시작하네.'],idle:'모르면 물어봐. 나 말고, 옆 사람한테.'};
const QUIZ={ask:22,hurry:3.2,show:7.5,gather:4,near:330,n:2};
/* ----- 퀴즈 효과 -----
   회복으로 지워지지 않고, 그 지역의 보스를 이길 때까지 남은 방 모두에 걸려요.
   k=이름표, n=이름, s=체력 막대 위에 쓰는 짧은 이름(없으면 n), d=설명. 앞의 다섯(UPS)이 맞혔을 때, 뒤의 여섯이 틀렸을 때예요. 같은 차례끼리 서로 반대예요 */
const UPS=5,QV={pow:1.5,quick:.65,guard:.7,flame:2,weak:.8,slow:1.2,soft:1.15,dim:.7,thin:.2};
const QFX=[{k:'pow',n:'공격력 +50%',d:'공격과 스킬로 주는 피해가 50% 증가합니다.'},{k:'quick',n:'쿨타임 -35%',d:'스킬 쿨타임이 35% 감소합니다.'},{k:'guard',n:'받는 피해 -30%',d:'받는 피해가 30% 감소합니다.'},
  {k:'flame',s:'궁극기 2배',n:'궁극기 충전 2배',d:'궁극기 게이지가 두 배로 찹니다.'},{k:'rise',s:'부활 1회',n:'방마다 부활 1회',d:'방마다 한 번, 쓰러져도 3초 뒤 스스로 부활합니다.'},
  {k:'weak',n:'공격력 -20%',d:'공격과 스킬로 주는 피해가 20% 감소합니다.'},{k:'slow',n:'쿨타임 +20%',d:'스킬 쿨타임이 20% 증가합니다.'},{k:'soft',n:'받는 피해 +15%',d:'받는 피해가 15% 증가합니다.'},
  {k:'dim',s:'궁극기 -30%',n:'궁극기 충전 -30%',d:'궁극기 게이지가 30% 느리게 찹니다.'},{k:'thin',n:'최대 체력 -20%',d:'최대 체력이 20% 감소합니다.'},{k:'hound',s:'정예 추가',n:'전투마다 정예 추가',d:'보스를 만나기 전까지 전투마다 정예 하나가 더 나옵니다.'}];
/* 걸린 것: 지역의 두 문제마다 [맞히면, 틀리면]. 판의 씨앗 숫자로 정해서 모두 같아요. 한 지역에서 서로 지우는 짝(첫 문제의 이득과 둘째 문제의 벌)은 나오지 않아요 */
const stakeMemo={k:'',L:[]};
function stakesOf(p=partOf(R.d)){const k=R.seed+'/'+p;if(stakeMemo.k===k)return stakeMemo.L;const r=rngOf(R.seed*7+p*7919+3),n=QFX.length-UPS,L=[];
  do{const a=r()*UPS|0,b=(a+1+(r()*(UPS-1)|0))%UPS,c=r()*n|0,d=(c+1+(r()*(n-1)|0))%n;L[0]=[a,UPS+c];L[1]=[b,UPS+d];if(a!==d&&b!==c)break}while(1);
  stakeMemo.k=k;stakeMemo.L=L;return L}
/* 결과는 부탁과 같은 자리(fates.b)에 적어요. 서로 가진 것을 합치니 늦게 온 친구도, 이어한 사람도 같은 효과를 받아요. 문제마다 비트 둘: 맞힘, 틀림 */
const QBIT=13,QBITS=15<<QBIT,resBit=(j,res)=>res<<QBIT+j*2,quizRes=j=>{const v=bitsOf()>>QBIT+j*2&3;return v===3?1:v};
/* 체크포인트로 돌아가도 푼 결과는 그대로 남아요(choice.js의 fate) */
const quizKeep=(was,cur)=>{const B=(cur?.[2]||[]).map(([p,b])=>[p,b&QBITS]).filter(q=>q[1]);if(!B.length)return was;const z=was?[was[0],was[1],(was[2]||[]).map(q=>[...q])]:[cur[0],[],[]];for(const[p,b]of B){const q=z[2].find(q=>q[0]===p);if(q)q[1]|=b;else z[2].push([p,b])}return z};
const quizOn=()=>!camp()&&fates.seed===R.seed&&!(R.k==='boss'&&R.clear===1);
function quizLive(){return quizOn()&&bitsOf()&QBITS?stakesOf().flatMap((q,j)=>quizRes(j)?[q[quizRes(j)-1]]:[]):[]}
const quizFx=()=>quizLive().map(i=>QFX[i]),quizHas=(e,k)=>(e===me||e===bot)&&quizLive().some(i=>QFX[i].k===k),quizBy=(e,...K)=>{let n=1;if(e===me||e===bot)for(const i of quizLive())if(K.includes(QFX[i].k))n*=QV[QFX[i].k];return n};
const quizMul=e=>quizBy(e,'pow','weak'),quizSoft=e=>quizBy(e,'guard','soft'),quizCd=e=>quizBy(e,'quick','slow'),quizUlt=e=>quizBy(e,'flame','dim');
/* 최대 체력: bless.js의 extraHp가 마지막에 물어봐요. 효과가 걸리거나 끝날 때 다시 세요 */
function quizHp(h){return quizHas(me,'thin')?Math.round(h-(JOBS[me.r].hp+h)*QV.thin):h}
let thinNow=false;function thinTick(){const v=quizHas(me,'thin');if(v===thinNow&&(!v||me.mh===extraHp()))return;thinNow=v;const h=me.hp/maxHp(me);me.mh=extraHp();if(bot)bot.mh=me.mh;if(!me.down)me.hp=clamp(Math.round(maxHp(me)*h),1,maxHp(me));me.acted=1}
/* 방마다 한 번 스스로 일어나기: skills.js가 쓰러질 때 물어봐요 */
let riseEp=-1;function quizRise(e){if(e!==me||riseEp===R.ep||!quizHas(e,'rise'))return false;riseEp=R.ep;return true}
/* 정예: 싸우는 방마다 하나. 보스 방에는 안 나와요. 길잡이만 불러요 */
const HOUNDID=91;let houndEp=-1;
function houndTick(t){
  if(houndEp===R.ep)return;if(mobs.some(q=>q.id===HOUNDID)){houndEp=R.ep;toast('뒤쫓아 온 정예 등장!');return}
  if(R.clear||t-R.at<3||calmRoom()||R.k==='boss'||R.k==='horde'||!quizHas(me,'hound')||!leads())return;
  const L=POOL[zoneOf(R.d)],F=F1(),x=F?F.x<W/2?Math.min(W-220,F.x+600):Math.max(220,F.x-600):W/2,m=addMob(HOUNDID,L[(R.seed+R.d)%Math.min(3,L.length)][0],clamp(x,120,W-120),1);m.next=t+1.2;m.awake=true;arrive(m)}
/* 보스까지 남은 방. 지금 싸우는 방도 세요 */
const quizLeft=()=>PER-stepOf(R.d)+(R.clear?0:1),leftText=()=>{const n=quizLeft();return n>1?`${n}방 남음`:'보스전까지'};
/* 걸려 있는 효과는 체력 막대 위에 늘 보여요 */
const qfxBox=document.createElement('div');qfxBox.id='qfx';$('me').prepend(qfxBox);let qfxKey='';
setInterval(()=>{const L=me.in?quizFx():[],k=L.length?L.map(q=>q.k)+leftText():'';if(k===qfxKey)return;qfxKey=k;const chip=(c,s,d)=>{const e=document.createElement('span');e.className=c;e.title=d;e.textContent=s;return e};qfxBox.replaceChildren(...L.map(q=>chip(QFX.indexOf(q)<UPS?'up':'down',q.s||q.n,q.d)),...(L.length?[chip('left',leftText(),'이 지역의 보스를 이기면 끝납니다.')]:[]))},200);

let quiz={ep:-1,seq:0,ph:'',j:0,res:0,t0:0,h:0,at:[],of:0,say:0,only:0};
/* 이 방의 j번째 문제: 씨앗 숫자로 섞은 차례에서 지역마다 둘씩 */
const quizMemo={s:-1,L:[]},quizAt=(d,j)=>{if(quizMemo.s!==R.seed){const r=rngOf(R.seed*13+5),L=BANK.map((_,i)=>i);for(let i=L.length;--i>0;){const k=r()*(i+1)|0;[L[i],L[k]]=[L[k],L[i]]}Object.assign(quizMemo,{s:R.seed,L})}return BANK[quizMemo.L[((partOf(d)-1)*QUIZ.n+j)%BANK.length]]};
const quizRoom=()=>folkRoom()&&stepOf(R.d)===3;
/* 문과 가운데 물건을 피한 자리. 모도리는 답 넷의 가운데 뒤에 서요 */
const quizGap=()=>calmRoom()?148:176,quizX=()=>calmRoom()?Math.round(330+quizGap()*1.5)-90:R.k==='guard'||R.k==='twin'?W-900:W-1060,ansX=i=>quizX()+(i-1.5)*quizGap();
const crewP=()=>{const T=performance.now();return[me,...[...S.others.values()].filter(o=>o.r&&T-o.at<3000&&o.ld>0&&o.ep===R.ep)].filter(e=>!e.down)};
const quizNews=()=>quiz.ep===R.ep&&quiz.seq?[quiz.ep,quiz.seq,quiz.ph,quiz.j,quiz.res,quiz.at]:undefined;
const quizGo=(ph,j,res=0)=>{Object.assign(quiz,{ph,j,res,t0:now(),h:0});quiz.seq++;me.acted=1;quizSound(ph,res)};
const quizSound=(ph,res)=>{if(ph==='ask')sound('cards');if(ph==='show'){if(res===1){sound('ready',{x:quizX()});[0,2,4,5,7].forEach((n,i)=>soon(i*.09,()=>chime(n,.9)))}else{sound('nope');soon(.22,()=>sound('nope'))}}};
/* 체크포인트로 돌아와 같은 방을 다시 깨도, 이미 푼 문제는 다시 내지 않아요 */
const quizWas=()=>{const n=Math.max(clamp(me.fd[4]-R.d*4,0,QUIZ.n),[0,1].findLastIndex(j=>quizRes(j))+1);return n>=QUIZ.n?{ph:'done',j:n-1}:{j:n}};
/* 결과가 나왔을 때: 모두의 몸에서 빛이 한 번 퍼지고, 무엇을 얻거나 잃었는지 머리 위에도 떠요 */
const QC=['','#ffd569','#9fb3e0'],stakeAt=(j,res)=>QFX[stakesOf()[j][res-1]];
function quizPay(j,res){
  const mark=R.d*4+j+1;addBit(resBit(j,res));if(me.fd[4]>=mark)return;me.fd[4]=mark;if(res===1)gain('quiz');
  for(const e of fighters())if(!e.down){ring(e.x,e.y-36,res===1?170:120,QC[res],.7,res===1?7:4);burst(e.x,e.y-50,QC[res],res===1?18:8)}
  pop(me.x,me.y-176,stakeAt(j,res).n,QC[res],1);stash()}
function quizTick(dt){
  if(quiz.ep!==R.ep){
    if(quiz.ph==='ask'&&me.in&&quiz.ep>=0&&R.d===quiz.d+1&&R.seed===quiz.s){addBit(resBit(quiz.j,2));me.fd[4]=Math.max(me.fd[4],quiz.d*4+quiz.j+1);toast(`문제를 두고 떠났습니다: ${stakeAt(quiz.j,2).n}`);stash()}
    quiz={ep:R.ep,d:R.d,s:R.seed,seq:0,ph:'',j:0,res:0,t0:0,h:0,at:[],of:0,say:0,only:0,...quizWas()}}
  thinTick();houndTick(now());if(!quizRoom()||!me.in)return;
  for(const o of S.others.values())if(o.qz&&o.ep===R.ep){if(leader()===o.u)hearQuiz(o.qz);o.qz=null}
  const t=now(),P=crewP(),X=quizX(),near=P.filter(e=>Math.abs(e.x-X)<QUIZ.near),q=quiz,age=t-q.t0;q.of=P.length;
  if(!q.ph||q.ph==='wait'){const on=near.length*2>P.length&&(P.length>1||chat.id==='quiz'&&chat.i>=chat.L.length-1);q.near=near.length;q.h=on?q.h+dt:Math.max(0,q.h-dt*2);
    if(near.length&&!q.say&&P.length>1){q.say=1;if(!near.includes(me))toast(`${QUIZZER.n}가 퀴즈를 준비합니다. 과반수가 모이면 시작합니다`)}
    if(leads()&&q.h>=QUIZ.gather)quizGo('ask',q.j);return}
  if(q.ph==='ask'){const at=[0,0,0,0];for(const e of P){let i=-1;for(let k=0;k<4;k++)if(Math.abs(ansX(k)-e.x)<SPOT&&e.y>ground(e.x)-70)i=k;e.ans=i;if(i>=0)at[i]++}q.at=at;const n=at.reduce((a,b)=>a+b,0);
    if(n===P.length){if(!q.all)q.all=t}else q.all=0;
    if(leads()&&(age>QUIZ.ask||q.all&&t-q.all>QUIZ.hurry&&age>5)){const right=at[quizAt(R.d,q.j).a];quizGo('show',q.j,right*2>n?1:2)}return}
  if(q.ph==='show'){if(q.res)quizPay(q.j,q.res);
    if(leads()&&age>QUIZ.show){if(q.j+1<QUIZ.n)quizGo(near.length*2>P.length?'ask':'wait',q.j+1);else quizGo('done',q.j)}}}
function hearQuiz(v){if(!Array.isArray(v)||v[0]!==R.ep||!(v[1]>quiz.seq)||!['ask','show','wait','done'].includes(v[2]))return;const seen=quiz.ph+quiz.j;Object.assign(quiz,{seq:num(v[1],0,1e6),ph:v[2],j:num(v[3],0,QUIZ.n-1)|0,res:v[2]==='show'?num(v[4],1,2,2)|0:0,t0:now(),h:0,all:0});if(Array.isArray(v[5]))quiz.at=[0,1,2,3].map(i=>num(v[5][i],0,8)|0);if(quiz.ph+quiz.j!==seen)quizSound(quiz.ph,quiz.res)}
/* 귀띔: 문제마다 두 사람에게 틀린 보기 하나씩 */
function quizHint(z){const L=crewP().map(e=>e.u).sort(),n=L.length;if(n<2)return-1;const k=(R.seed+R.d+quiz.j)%n,i=L[k]===uid?0:L[(k+1)%n]===uid?1:-1;if(i<0)return-1;const bad=[0,1,2,3].filter(v=>v!==z.a);return bad[(R.seed+quiz.j+i)%3]}
function drawQuiz(n,vis,lights){
  if(!quizRoom()||quiz.ph!=='ask'&&quiz.ph!=='show')return;const z=quizAt(R.d,quiz.j);for(let i=0;i<4;i++){const X=ansX(i);if(!vis(X,120))continue;const show=quiz.ph==='show',ok=show&&i===z.a,on=!show&&me.ans===i;spotRing(X,ground(X),on||ok,ok?1:0,show&&!ok,n);lights.push([X,ground(X)-30,130,on||ok?'#ffd569':'#9fc2ff',ok?.95:.55])}}
/* 휴대폰: 문제 상자를 윗줄 버튼 아래에 둬요 */
const quizLow=()=>document.body.classList.contains('flat'),quizSeen=()=>me.in&&quizRoom()&&!sceneOn()&&(quiz.ph==='ask'||quiz.ph==='show')&&Math.abs(cam.x-quizX())<vw/2+520;
/* 문제를 푸는 동안은 네 자리가 다 보이는 곳을 비춰요. 내가 화면 밖으로 나가지는 않아요. 보는 자리만 옮기고 판정은 그대로예요 */
const quizCam=x=>quizSeen()?clamp(quizX()-vw*(quizLow()?.04:0),me.x-vw*.42,me.x+vw*.42):choiceCam(x);
/* 걸린 것 한 쌍: 맞히면(금빛, 위로), 틀리면(푸른 잿빛, 아래로). 글의 가운데가 x, 아랫줄이 y. 너비가 모자라면 두 줄로 나누고 쓴 줄 수를 돌려줘요. w가 0이면 재기만 해요 */
const arrowUp=(x,y,h,up,c)=>{const a=up?y-h:y,b=up?y:y-h;g.beginPath();g.moveTo(x,a);g.lineTo(x+h*.55,b);g.lineTo(x-h*.55,b);g.closePath();g.fillStyle=c;g.fill()};
function stakeLine(j,x,y,wide,F,edge,s=14){
  const q=stakesOf()[j].map((i,k)=>`${k?'틀리면':'맞히면'} ${QFX[i].n}`);g.font=F(s);const f=fz(s),W2=q.map(s=>g.measureText(s).width+f*1.1),gap=f*1.5,two=W2[0]+W2[1]+gap>wide;if(!edge&&edge!==0)return two?2:1;
  q.forEach((s,k)=>{const X=two?x-W2[k]/2:x-(W2[0]+W2[1]+gap)/2+k*(W2[0]+gap),Y=y+(two?k*(f+7):0),c=k?QC[2]:QC[1];g.textAlign='left';arrowUp(X+f*.4,Y-f*.06,f*.62,!k,c);if(edge){g.lineWidth=edge;g.strokeStyle='#04060ad9';g.strokeText(s,X+f*1.1,Y)}g.fillStyle=c;g.fillText(s,X+f*1.1,Y)});g.textAlign='center';return two?2:1}
function labelQuiz(vis,F){
  if(!quizRoom()||sceneOn())return;const X=quizX();if(!vis(X,520))return;const q=quiz,t=now(),y=ground(X),low=touch||quizLow();g.textAlign='center';
  const text=(s,x,y,c)=>{g.lineWidth=4;g.strokeStyle='#04060ad9';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
  /* 모이는 동안: 무엇이 걸렸는지와 몇 명이 모였는지를 작은 상자 하나에 */
  if(!q.ph||q.ph==='wait'){if(!(q.near&&q.of>1||q.h>.1))return;const f=fz(14),lh=f+8,most=quizLow()?vw-180/sc:480,n=stakeLine(q.j,0,0,most-28,F),w=Math.min(most,390*f/14),h=16+lh*(n+1),x=inX(X,w/2,partyW()),py=low&&chat.id==='quiz'?Math.min(y+26,yOf(vh*sc-66)-h):Math.max(y-(chat.id==='quiz'?266:186)-h,yOf(low?74:26)); // 휴대폰에서 말풍선이 떠 있으면 발밑으로
    g.fillStyle='#07090de0';g.fillRect(x-w/2,py,w,h);g.strokeStyle='#c9a96a77';g.lineWidth=1.2;g.strokeRect(x-w/2,py,w,h);stakeLine(q.j,x,py+8+f,w-20,F,0);g.font=F(13);g.fillStyle='#d8d2c2';g.fillText(q.of>1?`퀴즈까지 ${Math.min(q.near,halfUp(q.of))}/${halfUp(q.of)}명`:'곧 퀴즈 시작',x,py+8+n*lh+f);if(q.h>0){g.fillStyle='#ffd569';g.fillRect(x-w/2,py+h-3,w*Math.min(1,q.h/QUIZ.gather),3)}return}
  if(q.ph==='done')return;const z=quizAt(R.d,q.j),w=Math.min(620,vw*.72,quizLow()?vw-180/sc:9e3),side=quizLow()?164/sc:0,px=clamp(X,cam.x-vw/2+w/2+8+side,cam.x+vw/2-w/2-8),serif=s=>`700 ${fz(s)}px "Gowun Batang",serif`,f=fz(18),ff=fz(14);
  const box=(h,c)=>{const py=Math.max(y-196-h,yOf(low?74:26));g.fillStyle='#07090df0';g.fillRect(px-w/2,py,w,h);g.strokeStyle=c;g.lineWidth=1.4;g.strokeRect(px-w/2,py,w,h);return py}; // 휴대폰에서는 윗줄 버튼과 친구 목록을 피해서
  g.font=serif(18);let py;
  if(q.ph==='show')py=quizResult(q,z,t,px,w,box,serif,F);
  else{
    const A=wrapText(z.q,w-44),hint=quizHint(z);g.font=F(14);
    /* 땅 아래는 화면이 끝나거나 버튼에 가릴 수 있어서 보기 넷은 상자 안에 적고, 바닥에는 번호만 둬요. 길면 한 줄에 둘, 하나씩으로 나눠요 */
    const O=z.o.map((s,i)=>`${i+1}. ${s}`),wide=Math.max(...O.map(s=>g.measureText(s).width))+16,col=[4,2].find(n=>wide*n<=w-20)||1,oh=Math.ceil(O.length/col)*(ff+8),cw=Math.min(wide+24,(w-20)/col),ah=22+A.length*(f+7)+oh,hh=hint>=0?ff+7:0,sh=stakeLine(q.j,0,0,w-28,F)*(ff+7)+11;
    const h=ah+hh+sh+6;py=box(h,'#c9a96a99');
    g.font=serif(18);g.fillStyle='#f6e7c0';A.forEach((s,i)=>g.fillText(s,px,py+14+f*.9+i*(f+7)));g.font=F(14);O.forEach((s,i)=>{g.fillStyle=me.ans===i?'#ffd569':'#e6e0cf';g.fillText(s,px+(i%col-(col-1)/2)*cw,py+16+A.length*(f+7)+ff+(i/col|0)*(ff+8))});
    if(hint>=0){g.fillStyle='#aab4ff';g.fillText(`나만 아는 힌트: ${hint+1}번은 오답`,px,py+ah-6+ff)}
    /* 무엇이 걸렸는지: 상자 맨 아래 칸 */
    const sy=py+ah+hh;g.fillStyle='#c9a96a40';g.fillRect(px-w/2+14,sy+2,w-28,1);stakeLine(q.j,px,sy+8+ff,w-28,F,0);
    const u=clamp(1-(t-q.t0)/QUIZ.ask,0,1);g.fillStyle='#ffd569';g.fillRect(px-w/2,py+h-3,w*u,3)}
  g.font=F(12.5);text(`${q.j+1}/${QUIZ.n} · ${z.c}`,px,py-8,'#c9a96a');
  for(let i=0;i<4;i++){const n=q.at[i]|0,show=q.ph==='show',ok=show&&i===z.a;spotMark(ansX(i),i+1,ok||me.ans===i&&!show,show&&!ok,F,n&&(q.of>1||show)?`${n}명`:'')}}
/* 정답 공개: 맞힘과 틀림을 가장 크게, 그 아래 답과 풀이, 맨 아래에 얻거나 잃은 것 */
function quizResult(q,z,t,px,w,box,serif,F){
  const good=q.res===1,c=QC[good?1:2],low=touch||quizLow(),f=fz(17),ff=fz(14),G=fz(low?20:22),age=t-q.t0,u=calm?1:clamp(age/.28,0,1),e=1-(1-u)**3,v=calm?1:clamp((age-.45)/.35,0,1),S1=stakeAt(q.j,q.res),head=good?'정답!':q.at.some(Boolean)?'오답':'답한 사람 없음',ans=`정답은 ${z.a+1}번, ${z.o[z.a]}`,till='지역 보스를 이길 때까지';
  /* 휴대폰에서는 사람을 덜 가리게 제목과 답, 효과와 기간을 한 줄씩에 */
  const ts=low?26:30,T=fz(ts);g.font=serif(ts);const tw=g.measureText(head).width;g.font=serif(17);const aw=g.measureText(ans).width,row=low&&tw+aw+18<w-30,A=row?[]:wrapText(ans,w-44);g.font=F(14);const B=wrapText(z.e,w-44),p0=low?10:16,top=p0+T+8+A.length*(f+6)+B.length*(ff+6)+(low?4:8);
  g.font=F(13);const lw=g.measureText(till).width;g.font=serif(low?20:22);const nw=g.measureText(S1.n).width+G*.95,one=low&&nw+lw+14<w-20,h=top+G+(one?18:ff+28),py=box(h,c),by=py+top,tx=row?px-(tw+aw+14)/2+tw/2:px;
  g.save();g.translate(tx,py+p0-2+T*.86);g.scale(1.5-.5*e,1.5-.5*e);g.globalAlpha=e;g.font=serif(ts);g.fillStyle=c;g.fillText(head,0,0);g.restore();
  g.font=serif(17);g.fillStyle='#f6e7c0';if(row)g.fillText(ans,tx+tw/2+14+aw/2,py+p0-3+T*.86);A.forEach((s,i)=>g.fillText(s,px,py+p0+T+8+f*.86+i*(f+6)));g.font=F(14);g.fillStyle='#d8d2c2';B.forEach((s,i)=>g.fillText(s,px,py+p0+T+8+A.length*(f+6)+ff*.86+i*(ff+6)));
  g.save();g.globalAlpha=v;g.fillStyle=good?'#ffd56922':'#9fb3e022';g.fillRect(px-w/2+1,by,w-2,h-top-1);g.fillStyle=c+'66';g.fillRect(px-w/2+1,by,w-2,1);
  const x=px-(one?nw+lw+14:nw)/2,Y=by+(low?8:10)+G*.86;arrowUp(x+G*.35,Y-G*.04,G*.62,good,c);g.textAlign='left';g.font=serif(low?20:22);g.fillStyle=c;g.fillText(S1.n,x+G*.95,Y);g.font=F(13);g.fillStyle='#d8d2c2';if(one)g.fillText(till,x+nw+14,Y-1);g.textAlign='center';if(!one)g.fillText(till,px,Y+G*.14+6+ff*.86);g.restore();return py}
