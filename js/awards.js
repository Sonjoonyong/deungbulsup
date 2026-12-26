/* ===== 끝나고 시상식 =====
   한 판 동안 저마다 자기 일을 세고(셈은 tally에), 판이 끝나면 그 숫자를 서로 알려요.
   한 명(진행자)이 상을 정해 모두에게 알려서, 누구 화면에서든 같은 사람이 같은 차례로 같은 상을 받아요.
   끝까지 깨면 하나씩 발표하고 다 같이 서요. 못 깨면 다 같이 서는 마지막 장면만 짧게 보고, 상은 결과 화면에도 남아요.
   스킵은 이야기 장면(scene.js)과 같아요. 과반수가 눌러야 넘어가고, 혼자면 바로 넘어가요.
   셀 것을 더하려면 TOLD에 이름을 넣고 awardAdd('이름')을 불러요 */

/* ----- 세는 것 -----
   run0에 있는 이름이라 새 판에서 비워지고, 저장과 이어하기에도 저절로 따라가요(keep.js). 모두 정수예요 */
const TOLD=['downs','dmg','kills','heal','just','rolls','links','rooms','aHelp','aQuiz','aMiss','aBoss','aWalk','aJump','aLast','aHurt','aLead','aFar','aTalk','aUlt','aCare','aWall','aClose','aIdle','aFast','aSlow'];
for(const k of TOLD)if(!(k in run0)){run0[k]=0;tally[k]=0}
const crumbs={}; // 1이 안 되는 나머지
function awardAdd(k,n=1){crumbs[k]=(crumbs[k]||0)+n;const v=Math.floor(crumbs[k]);if(v>0){tally[k]=(tally[k]||0)+v;crumbs[k]-=v}}

/* ----- 상 -----
   s=무엇으로 정하는지, min=이만큼은 해야 받아요, per=방 하나에 보통 이만큼(혼자일 때 견줄 값), w=얼마나 주고 싶은지
   head=꼭 1등에게 주고 맨 뒤에 발표하는 상, joke=놀리는 상이라 1등만 받아요, act=받는 사람이 하는 몸짓 */
const AWARDS={
  help:{n:'구조대장',s:'aHelp',min:1,per:.1,head:3,act:'help',d:v=>`친구 부활 ${v}번`,c:'곁에 있으면 마음 놓고 쓰러져도 돼요'},
  quiz:{n:'퀴즈왕',s:'aQuiz',min:1,per:.05,head:2,act:'think',d:v=>`퀴즈 ${v}개 정답`,c:'모르는 게 없는 숲의 척척박사예요'},
  downs:{n:'땅바닥 단골',s:'downs',min:2,per:.15,head:1,joke:1,act:'lie',d:v=>`이번 모험에서 ${v}번 쓰러짐`,c:'숲 바닥이 제일 편했나 봐요'},
  dmg:{n:'어둠 청소부',s:'dmg',min:500,per:12000,w:1,act:'hit',d:v=>`적에게 준 피해 ${v}`,c:'지나간 자리가 제일 깨끗했어요'},
  boss:{n:'보스가 기억할 얼굴',s:'aBoss',min:500,per:3300,w:1,act:'ult',d:v=>`보스에게 준 피해 ${v}`,c:'다음에 만나면 먼저 인사할 거예요'},
  kills:{n:'숲의 해결사',s:'kills',min:20,per:37,w:.5,act:'hit',d:v=>`적 ${v}마리 상대`,c:'적들이 이름을 다 외웠어요'},
  heal:{n:'밥 잘 먹는 상',s:'heal',min:200,per:210,w:1.2,joke:1,act:'eat',d:v=>`받은 회복량 ${v}`,c:'주는 대로 잘 먹어서 예뻐요'},
  just:{n:'종이 한 장 차이',s:'just',min:3,per:2,w:1.2,act:'roll',d:v=>`저스트 회피 ${v}번 성공`,c:'스친 건 옷깃뿐이에요'},
  rolls:{n:'데굴데굴상',s:'rolls',min:15,per:5,w:1.2,act:'roll',d:v=>`이번 모험에서 ${v}번 구르기`,c:'걷는 것보다 구르는 게 빨라요'},
  links:{n:'찰떡궁합상',s:'links',min:5,per:8,w:.8,act:'cheer',d:v=>`친구의 스킬에 ${v}번 연계`,c:'눈빛만 봐도 통하는 사이예요'},
  walk:{n:'숲 한 바퀴상',s:'aWalk',min:1000,per:320,w:.6,act:'walk',d:v=>`이번 모험에서 ${v}걸음 이동`,c:'내일 다리가 조금 아플 거예요'},
  jump:{n:'메뚜기상',s:'aJump',min:60,per:5,w:1.1,act:'hop',d:v=>`이번 모험에서 ${v}번 점프`,c:'발바닥이 땅을 그리워해요'},
  last:{n:'최후의 한 사람',s:'aLast',min:5,per:.1,w:2,act:'last',d:v=>`모두 쓰러진 사이 혼자 ${v}초 생존`,c:'그 몇 초가 제일 길었을 거예요'},
  hurt:{n:'맷집왕',s:'aHurt',min:300,per:200,w:1,act:'hurt',d:v=>`받아 낸 피해 ${v}`,c:'때리던 쪽이 먼저 지쳤어요'},
  lead:{n:'앞장서기상',s:'aLead',min:60,per:6,w:1,act:'walk',d:(v,n)=>`${lasted(n)} 동안 맨 앞에서 이동`,c:'뒤는 친구들을 믿었어요'},
  far:{n:'혼자만의 산책상',s:'aFar',min:20,per:.6,w:1.4,joke:1,act:'stroll',d:(v,n)=>`친구들과 떨어져 ${lasted(n)} 동안 탐험`,c:'길을 잃은 게 아니라 구경한 거예요'},
  talk:{n:'수다왕',s:'aTalk',min:5,per:.15,w:1.5,act:'talk',d:v=>`이번 모험에서 ${v}번 말 걸기`,c:'덕분에 심심할 틈이 없었어요'},
  ult:{n:'비장의 한 방',s:'aUlt',min:4,per:3,w:.7,act:'ult',d:v=>`궁극기 ${v}번 사용`,c:'아끼면 뭐 해요, 쓰라고 있는 건데'},
  care:{n:'숲의 보약',s:'aCare',min:20,per:12,w:1.3,act:'cheer',d:v=>`친구를 돌보는 스킬 ${v}번 사용`,c:'모두의 체력이 고마워해요'},
  wall:{n:'든든한 벽',s:'aWall',min:20,per:16,w:1.3,act:'wall',d:v=>`친구를 지키는 스킬 ${v}번 사용`,c:'뒤에 서면 바람도 안 불어요'},
  close:{n:'구사일생상',s:'aClose',min:2,per:.05,w:1.4,act:'hurt',d:v=>`쓰러지기 직전에 ${v}번 생존`,c:'본인보다 친구들이 더 놀랐어요'},
  idle:{n:'숲멍상',s:'aIdle',min:40,per:4,w:1.4,joke:1,act:'idle',d:(v,n)=>`전투 한가운데서 ${lasted(n)} 동안 가만히 있기`,c:'나무인 줄 알았어요'},
  fast:{n:'성격 급한 상',s:'aFast',min:4,per:.13,w:1.1,act:'dash',d:v=>`갈림길에 ${v}번 1등으로 도착`,c:'다음 방이 많이 궁금했나 봐요'},
  slow:{n:'느긋한 상',s:'aSlow',min:4,per:.16,w:1.3,joke:1,act:'stroll',d:v=>`갈림길에 ${v}번 마지막으로 도착`,c:'주인공은 원래 늦게 와요'},
  miss:{n:'당당한 오답상',s:'aMiss',min:2,per:.05,w:1.5,joke:1,act:'think',d:v=>`퀴즈 ${v}개 오답`,c:'틀려도 고개는 숙이지 않았어요'},
  safe:{n:'오뚝이상',at:v=>v.downs||v.late||v.rooms<8?0:1,w:3,act:'hop',d:()=>'한 번도 쓰러지지 않음',c:'넘어지는 법을 아직 못 배웠어요'},
  late:{n:'깜짝 손님',at:v=>v.late?1:0,w:3,act:'dash',d:()=>'진행 중인 모험에 달려와 합류',c:'늦게 와도 반가운 사람이에요'},
  pal:{n:'함께 걸은 상',s:'rooms',min:0,act:'cheer',d:v=>`방 ${v}개를 함께 통과`,c:'끝까지 같이 있어 준 게 제일 커요'}};
const saidOf=([,k,v])=>AWARDS[k].d(v.toLocaleString('ko-KR'),v);
function lasted(s){return s>=90?`${Math.round(s/60)}분`:`${s}초`}

/* ----- 누가 무슨 상을 받을지 -----
   P=[{late, downs, ...}] 사람마다의 숫자. 돌려주는 것은 [누구, 상, 숫자, 등수(0=혼자, 1=1등, 2=2등, 3=1등이 양보, 4=공동 1등)]의 발표 차례 */
function pickAwards(P,seed=1){
  const r=rngOf(seed+77),n=P.length,K=Object.keys(AWARDS).filter(k=>k!=='pal'),val=(k,i)=>AWARDS[k].at?AWARDS[k].at(P[i]):P[i][AWARDS[k].s]|0;
  /* 점수: 1등이 가장 높고, 남들보다 많이 앞설수록 높아요. 받을 만큼 하지 않았으면 0 */
  const S={};for(const k of K){const q=AWARDS[k],V=P.map((_,i)=>val(k,i)),luck=r()*1.6;S[k]=V.map((v,i)=>{
      if(!v||v<(q.min||0))return 0;const up=V.filter(z=>z>v).length,tie=V.filter(z=>z===v).length>1;if(up&&(q.joke||q.at||up>2))return 0;
      const rest=n>1?(V.reduce((a,b)=>a+b,0)-v)/(n-1):(q.per||1)*Math.max(1,P[i].rooms),far=q.at?0:clamp(Math.log2((v+.5)/(rest+.5)),-2,3);
      return Math.max(.1,(up?up>1?1.5:4:tie?8:10)+far+(q.w||0)+luck+(q.head&&!up?14:0))})}
  /* 모두 하나씩: 여섯 명의 점수를 더한 값이 가장 큰 짝을 찾아요 */
  let M=new Map([[0,[0,[]]]]);for(const k of K){const N=new Map(M);for(const[m,[s,L]]of M)for(let i=0;i<n;i++)if(!(m>>i&1)&&S[k][i]){const z=m|1<<i,t=s+S[k][i];if(!(N.get(z)?.[0]>=t))N.set(z,[t,[...L,[i,k]]])}M=N}
  const bits=m=>m.toString(2).split('1').length-1,best=[...M].sort((a,b)=>bits(b[0])-bits(a[0])||b[1][0]-a[1][0])[0][1][1],out=[...best],of=i=>out.filter(q=>q[0]===i).length,used=k=>out.some(q=>q[1]===k),topOf=k=>S[k].map((s,i)=>[val(k,i),-of(i),s,i]).filter(q=>q[2]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
  for(let i=0;i<n;i++)if(!of(i))out.push([i,'pal']);
  /* 구조대장, 퀴즈왕, 땅바닥 단골은 꼭 뽑아요. 한 사람이 둘을 넘게 받지 않게, 넘치면 2등에게 양보해요. 양보할 수 없는 땅바닥 단골부터 봐요. 받을 만한 사람이 한 명뿐일 때만 셋 */
  const give=new Set();for(const k of K.filter(k=>AWARDS[k].head).sort((a,b)=>AWARDS[a].head-AWARDS[b].head)){if(used(k))continue;const L=topOf(k);if(!L.length)continue;const a=L.find(q=>of(q[3])<2)||L[0];out.push([a[3],k]);if(a[0]<L[0][0])give.add(k)}
  /* 사람이 적으면 몇 개 더. 다 그 상의 1등만 */
  const want=n===1?3:n===2?4:6;while(out.length<want){const L=K.filter(k=>!used(k)).flatMap(k=>S[k].map((s,i)=>[s,i,k])).filter(q=>q[0]>=(n>1?8:.1)&&of(q[1])<(n===1?3:2)).sort((a,b)=>of(a[1])-of(b[1])||b[0]-a[0]);if(!L.length)break;out.push([L[0][1],L[0][2]])}
  const rank=(i,k)=>{if(n<2||AWARDS[k].at||k==='pal')return 0;if(give.has(k))return 3;const V=P.map((_,j)=>val(k,j)),v=V[i],up=V.filter(z=>z>v).length;return up?2:V.filter(z=>z===v).length>1?4:1};
  const say=([i,k])=>[i,k,k==='pal'?P[i].rooms|0:val(k,i),rank(i,k)],order=([,k])=>k==='pal'?-1:(AWARDS[k].head||0)*9+r();
  return out.map(q=>[order(q),q]).sort((a,b)=>a[0]-b[0]).map(q=>say(q[1]))}

/* ----- 한 판 동안 세기 ----- */
const tallied={ep:-1};
function countTick(dt){
  const t=now(),T=performance.now(),e=tallied;if(e.ep!==R.ep)Object.assign(e,{ep:R.ep,at:t,hp:me.hp,dmg:tally.dmg,g:me.g,dj:me.dj|0,say:S.say?.[1]||0,cs:S.csN,low:0,down:new Map,came:0,quiz:''});
  const P=[...S.others.values()].filter(o=>o.r&&!o.away&&o.ep===R.ep&&T-o.at<2500),calmNow=calmRoom(),fighting=!R.clear&&!calmNow&&alive().length>0;
  /* 말하기와 기술. 노래꾼과 약초꾼은 돌보는 기술, 탱커는 지키는 기술로 세요 */
  const said=S.say?.[1]||0;if(said>e.say)awardAdd('aTalk',said-e.say);e.say=said;
  for(const q of S.cs)if(q[0]>e.cs){const id=q[1]%10,k=JOBS[me.r].t;if(id===4)awardAdd('aUlt');else if(id===1||id===2){if(k==='healer')awardAdd('aCare');if(k==='tank')awardAdd('aWall')}}e.cs=S.csN;
  /* 준 피해 가운데 보스 방의 몫 */
  if(R.k==='boss'&&tally.dmg>e.dmg)awardAdd('aBoss',tally.dmg-e.dmg);e.dmg=tally.dmg;
  /* 받은 피해, 아슬아슬하게 살아난 일 */
  if(me.hp<e.hp-.5)awardAdd('aHurt',e.hp-me.hp);e.hp=me.hp;const h=me.hp/maxHp(me);if(me.down)e.low=0;else if(h<.15&&!R.clear)e.low=1;else if(e.low&&h>.5){e.low=0;if(!R.clear)awardAdd('aClose')}
  /* 내 곁에서 일어난 친구. 스스로 일어난 선물(spare)과 방을 깨서 다 함께 일어난 것은 빼요 */
  for(const o of[...P,...(bot?[bot]:[])]){const was=e.down.get(o.u);if(was&&!o.down&&!was.spare&&!R.clear&&!me.down&&Math.hypot(o.x-me.x,o.y-me.y)<140)awardAdd('aHelp');e.down.set(o.u,o.down?{spare:!!o.spare}:null)}
  /* 퀴즈: 시간이 끝날 때 서 있던 자리가 정답인지. 과반수와 상관없이 내 답만 봐요 */
  if(quiz.ep===R.ep&&quiz.ph!==e.quiz){if(quiz.ph==='show'&&e.quiz==='ask'&&me.ans>=0)awardAdd(me.ans===quizAt(R.d,quiz.j).a?'aQuiz':'aMiss');e.quiz=quiz.ph}
  if(me.down||calmNow||sceneOn())return;
  const v=Math.abs(me.vx);if(v>40)awardAdd('aWalk',v*dt/42);
  if(e.g&&!me.g&&me.vy<-300&&me.hop||(me.dj|0)>e.dj)awardAdd('aJump');e.g=me.g;e.dj=me.dj|0;
  if(fighting&&t-R.at>4){if(v<8&&me.g&&!(me.an&&t-me.an.t0<1.2))awardAdd('aIdle',dt);
    const up=P.filter(o=>!o.down);
    if(P.length&&!up.length)awardAdd('aLast',dt);
    if(up.length){if(up.every(o=>me.x>o.x+30))awardAdd('aLead',dt);if(up.every(o=>Math.abs(me.x-o.x)>850))awardAdd('aFar',dt)}}
  /* 갈림길에 온 차례. 넷이면 1등과 4등만 세요 */
  if(R.clear&&!e.came&&P.length&&R.gates.some(q=>Math.abs(q.x-me.x)<150)){e.came=1;const there=P.filter(o=>R.gates.some(q=>Math.abs(q.x-o.x)<150)).length;if(!there)awardAdd('aFast');else if(there===P.length&&P.length>1)awardAdd('aSlow')}}

/* ----- 함께 보기 -----
   S.az로 알려요: [어느 판, 내 숫자들, 볼 준비가 됐는지, 건너뛰기, 몇 번째 장면, 정해진 상]. 큰 나무에 있는 동안만 보내요 */
SLOW.push('az');
const GALA_T={open:3.2,one:6.2,all:11,short:9},OVER=99;
let gala=null;
const galaVec=()=>[...TOLD.map(k=>Math.round(tally[k]||0)),tally.late?1:0],vecOf=v=>({...Object.fromEntries(TOLD.map((k,i)=>[k,num(v[i],0,1e8)|0])),late:v[TOLD.length]?1:0});
/* 받은 상 목록은 믿지 않고 하나씩 확인해요 */
function cleanRes(q){
  if(!Array.isArray(q)||typeof q[0]!=='string'||!Array.isArray(q[1])||!Array.isArray(q[2]))return null;
  const who=q[1].slice(0,8).map(z=>Array.isArray(z)&&Object.hasOwn(JOBS,z[2])?{u:String(z[0]).slice(0,10),name:String(z[1]||'나그네').slice(0,10),r:z[2],c:num(z[3],0,5)|0,hat:num(z[4],0,HATS.length-1)|0}:null);
  const L=q[2].slice(0,16).filter(z=>Array.isArray(z)&&who[z[0]]&&Object.hasOwn(AWARDS,z[1])).map(z=>[z[0]|0,z[1],num(z[2],0,1e8)|0,num(z[3],0,4)|0]);
  return who.every(Boolean)&&who.length&&L.length?{by:q[0].slice(0,10),who,L}:null}
/* finish(run.js)가 불러요. then=결과 화면 열기 */
function awardNight(end,d,then){
  gala={key:tally.seed,end,d,date:new Date(today()*864e5).toISOString().slice(0,10).replaceAll('-','.'),at:now(),vec:galaVec(),then,look:end===2?LOOKTOP:lookN(d,0,tally.seed),show:end===2||d>4,ready:0,skip:0,step:-1,t0:0,res:null,sent:null,on:0,over:0};$('endA').hidden=true;
  const go=()=>{if(gala&&!gala.over&&!gala.ready){gala.ready=now();if(gala.show)galaOpen();else galaEnd()}};if(end===2)endTale(go);else go()}
const galaPals=()=>{const T=performance.now();return[...S.others.values()].filter(o=>o.r&&T-o.at<4000&&Array.isArray(o.raw?.az)&&o.raw.az[0]===gala.key&&Array.isArray(o.raw.az[1]))};
const galaTell=()=>{const q=gala;S.az=q?[q.key,q.vec,q.ready?1:0,q.skip,q.step,q.sent]:undefined};
function galaTick(){
  const q=gala,t=now();if(!q)return;if(!camp()){galaShut();gala=null;S.az=undefined;return}
  const P=galaPals(),lead=P.map(o=>[o.ld,o.u]).concat([[readyLead()?2:1,uid]]).sort((a,b)=>b[0]-a[0]||(a[1]<b[1]?-1:1))[0][1]===uid;
  /* 정해진 상을 들으면 따라가요. 둘이 따로 정했으면 이름표가 앞선 쪽으로 */
  for(const o of P){const z=o.raw.az;if(z[5]&&(!q.res||z[5][0]<q.res.by)){const c=cleanRes(z[5]);if(c)galaTake(c,z[5])}if(q.res&&z[5]?.[0]===q.res.by&&Number.isFinite(z[4])&&z[4]>q.step)galaStep(Math.min(z[4],OVER))}
  const n=P.length+1,votes=P.filter(o=>o.raw.az[3]).length+(q.skip?1:0),need=halfUp(n);q.votes=[votes,need,n];
  if(!q.res&&lead){
    /* 아직 숫자가 안 온 친구를 조금 기다리고, 이야기를 보는 친구도 기다려요. 과반수가 다 봤으면 8초만 더 */
    const here=[...S.others.values()].filter(o=>o.r&&!o.away&&performance.now()-o.at<3000),late=here.some(o=>!P.includes(o)),ok=P.filter(o=>o.raw.az[2]).length+(q.ready?1:0);if(ok>=need)q.half??=t;
    if(t-q.at>(late?3.5:here.length?1.2:0)&&(ok===n||votes>=need||q.half&&t-q.half>8||t-q.at>45)){
      const who=[[uid,me.name,me.r,me.c,me.hat|0],...P.map(o=>[o.u,o.name,o.r,o.c,o.hat|0])],L=pickAwards([q.vec,...P.map(o=>o.raw.az[1])].map(vecOf),q.key),raw=[uid,who,L];galaTake(cleanRes(raw),raw)}}
  if(q.res&&q.step<OVER){
    if(q.step<0)galaStep(q.show?q.end===2?0:galaLast():OVER);
    else if(votes>=need)galaStep(OVER);
    else if(t-q.t0>galaDur()+(lead?0:6))galaStep(q.step+1>galaLast()?OVER:q.step+1)} // 진행자가 사라지면 조금 뒤 저마다 넘어가요
  else if(!q.res&&q.ready&&votes>=need&&!q.over)galaEnd();
  if(!q.res&&q.ready&&!q.over&&t-q.at>60)galaEnd();
  galaTell();if(q.on)galaWords()}
const galaLast=()=>gala.res.L.length+1,galaDur=()=>gala.step===0?GALA_T.open:gala.step===galaLast()?gala.end===2?GALA_T.all:GALA_T.short:GALA_T.one;
function galaTake(c,raw){if(!c)return;gala.res=c;gala.sent=raw;galaList()}
function galaStep(i){
  const q=gala;q.step=i;q.t0=now();me.acted=1;if(i>=OVER){if(q.ready||q.show){q.ready||=now();galaEnd()}return}
  if(tale)stopTale();if(!q.ready)q.ready=now();if(q.over)return;if(!q.on)galaOpen();
  if(i===0)[0,2,4].forEach((n,k)=>soon(.2+k*.22,()=>chime(n,.8)));
  else if(i<galaLast()){[0,1,0,1].forEach((n,k)=>soon(.25+k*.3,()=>gala?.step===i&&chime(n,.35)));soon(GALA_OPEN,()=>{if(gala?.step!==i||gala.over)return;[2,3,5].forEach((n,k)=>soon(k*.1,()=>chime(n,1)));sfx('gate',.7)})}
  else[0,2,3,5].forEach((n,k)=>soon(.2+k*.16,()=>chime(n,1)))}
function galaOpen(){if(gala.over)return;gala.on=1;letGo();$('gala').hidden=false;$('stage').classList.add('telling');gala.said='';galaWords()}
function galaShut(){if(!gala?.on)return;gala.on=0;glade=null;$('gala').hidden=true;$('stage').classList.remove('telling')}
function galaEnd(){const q=gala;if(q.over)return;q.over=1;galaShut();q.then()}
const galaSkip=()=>{if(gala?.on&&!gala.skip){gala.skip=1;me.acted=1}};

/* ----- 글자 ----- */
const TAG=['','우리 중 1등','아깝게 2등','1등이 상을 양보했어요','공동 1등'];
const tint=c=>mix(COLORS[c],'#ffffff',.35);
const GALA_OPEN=1.7; // 이름을 밝히는 때
{const e=document.createElement('div');e.id='gala';e.hidden=true;e.innerHTML='<div id="galaT"><i></i><b></b></div><div id="galaW" role="status"><b></b><span></span><i></i></div><div id="galaL"></div><button id="galaX" type="button">건너뛰기</button>';$('tale').after(e);
  const a=document.createElement('div');a.id='endA';a.hidden=true;$('crew').after(a);
  const photo=galaButton('galaSave');photo.hidden=true;e.append(photo);
  $('galaX').onclick=()=>{galaSkip();$('galaX').blur()};
  addEventListener('keydown',x=>{
    if((x.target===photo||x.target?.id==='endSave')&&['Enter','Space'].includes(x.code)){
      x.stopImmediatePropagation();if(x.repeat)x.preventDefault();return
    }
    if(!gala?.on||tale||x.ctrlKey||x.metaKey||/^F\d/.test(x.code)||x.code==='Tab')return;x.preventDefault();x.stopImmediatePropagation();if(!x.repeat&&['Escape','Enter'].includes(x.code))galaSkip()},true)}
function galaWords(){
  const q=gala,t=now()-q.t0,[v,need,n]=q.votes||[0,1,1],x=n<2?'건너뛰기':`스킵 ${v}/${need}`;if($('galaX').textContent!==x)$('galaX').textContent=x;$('galaX').classList.toggle('did',!!q.skip&&n>1);
  const last=q.res&&q.step===galaLast(),A=q.res&&q.step>0&&!last?q.res.L[q.step-1]:null,open=!!A&&t>GALA_OPEN+.25,key=[q.step,open,!!q.res].join();if(q.said===key)return;q.said=key;
  const[a,b]=$('galaT').children,[c,d,e]=$('galaW').children,box=$('galaL'),put=(s,s2)=>{a.textContent=s;b.textContent=s2},low=(s1,s2,s3,col)=>{c.textContent=s1;c.style.color=col||'';d.textContent=s2;e.textContent=s3};
  $('galaSave').hidden=!last;
  $('gala').classList.toggle('all',!!last);box.replaceChildren();
  if(!q.res){put('큰 나무 앞에서','시상식을 준비하고 있습니다');low('','','');return}
  if(A){const w=q.res.who[A[0]],z=AWARDS[A[1]];put(`시상식 ${q.step}/${q.res.L.length}`,z.n);if(open)low(w.name,saidOf(A),[TAG[A[3]],z.c].filter(Boolean).join(' · '),tint(w.c));else low('누구일까요?','','')}
  else if(last){put(q.end===2?'오늘의 등불지기들':'이번엔 여기까지',q.end===2?'다 함께 숲을 밝혔습니다':'그래도 상은 받고 가세요');low('','','');
    box.style.setProperty('--n',q.res.who.length);box.append(...q.res.who.map((w,i)=>{const e=el('div'),L=q.res.L.filter(z=>z[0]===i);const m=el('b',w.name);m.style.color=tint(w.c);e.append(m,...L.map(z=>el('span',AWARDS[z[1]].n)));return e}))}
  else{put('큰 나무 앞에서','이번 모험의 시상식');low('','저마다 하나씩은 꼭 받습니다','')}
  if(!calm&&(A?open:1))(A?$('galaW'):$('galaT')).animate({opacity:[0,1]},{duration:380,fill:'both'})}
/* 결과 화면의 상 목록 */
function galaList(){const q=gala.res,box=$('endA'),head=el('header');head.append(el('h3','이번 모험의 상'),galaButton('endSave'));box.replaceChildren(head,...q.L.slice().reverse().map(([i,k,v,r])=>{const e=el('div'),w=el('b',q.who[i].name),z=AWARDS[k];w.style.color=tint(q.who[i].c);e.append(w,el('strong',z.n),el('span',saidOf([i,k,v])+(r?` · ${TAG[r]}`:'')));return e}));box.hidden=false}
function awardTick(dt){if(!camp()&&R.k!=='halt'&&!waking)countTick(dt);galaTick()}

/* 사진은 이 기기에서만 만들어요. 시상식을 건너뛰어도 결과에서 다시 찍을 수 있어요. */
function galaButton(id){
  const b=btn('사진 저장',saveGalaPhoto);
  b.id=id;b.setAttribute('aria-live','polite');
  b.title='모두의 이름과 받은 상을 기념사진으로 저장합니다';
  return b
}
async function saveGalaPhoto(b){
  const q=gala;
  if(!q?.res||q.saving||!camp())return;
  if(b.id==='galaSave'?(!q.on||q.step!==galaLast()):$('end').hidden)return;
  q.saving=true;b.disabled=true;b.textContent='준비 중';
  let label='사진 저장';
  try{
    const image=galaPhoto(q),name='등불숲-'+q.date+'-'+q.d+'번째방.png';
    const blob=await new Promise(resolve=>image.toBlob(resolve,'image/png'));
    image.width=image.height=1; // 공유창을 띄우기 전에 큰 그림의 메모리를 돌려줘요
    if(!blob)throw Error('PNG');
    if(touch&&navigator.share&&navigator.canShare&&typeof File!=='undefined'){
      try{
        const files=[new File([blob],name,{type:'image/png'})];
        if(navigator.canShare({files})){await navigator.share({files});return}
      }catch(e){if(e.name==='AbortError')return} // 직접 닫았으면 내려받지 않아요
    }
    const url=URL.createObjectURL(blob),a=el('a');
    try{
      a.href=url;a.download=name;a.hidden=true;document.body.append(a);a.click()
    }finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
  }catch{label='저장 재시도'}
  finally{q.saving=false;b.disabled=false;b.textContent=label}
}
