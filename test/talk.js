// 여럿이 함께 보는 장면, 길에서 만나는 사람들, 함께 고르는 일, 부탁, 퀴즈를 브라우저 없이 시험해요: node talk.js [시험 이름 일부]
// 사람마다 게임을 하나씩 띄우고(stage.js) 시계 하나로 돌려요. 소식은 50ms 늦게 건네요
const stage=require('./stage'),only=process.argv[2]||'';let bad=0;
const ok=(v,s)=>{console.log(v?'  OK  ':'  FAIL',s);if(!v)bad++};
function crew(n,o={}){
  let now=5000,Q=[];const W=[],C={W,F:[],dead:new Set(),
    add(){const i=W.length,w=stage({t0:now,store:o.stores?.[i]});w.join({r:['guard','stone','hunter','shade','herb','bard'][i%6],name:'P'+i,c:i%6});W.push(w);
      w.win.__send=s=>{if(!C.dead.has(i))Q.push([now+50,i,s])};w.run("draw=drawTitle=drawTale=()=>{};runHud=tipTick=warmTick=()=>{};RELIT.start=RELIT.max;save.n.run=1;save.n.t_pro=1;NET.kind='test';NET.put=()=>window.__send(JSON.stringify(mine(true)));0");return i},
    go(s,each){for(let k=Math.round(s*40);k-->0;){now+=25;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();W.forEach((w,j)=>{if(j!==i&&!C.dead.has(j)){w.win.__m=s;w.run('hear(JSON.parse(window.__m))')}})}
        W.forEach((w,j)=>{if(C.dead.has(j))return;w.run('if(me.in){me.hp=maxHp(me);me.down=0;me.picks=0;me.deals=null;$("bless").hidden=true}');w.step(25)});each?.()}},
    flush(){Q=[]},live(){return W.map((w,i)=>i).filter(i=>!C.dead.has(i))},
    all(s){return C.live().map(i=>W[i].run(s))},same(s){const L=C.all(s).map(v=>JSON.stringify(v));return L.every(v=>v===L[0])},
    lead(){return C.live().find(i=>W[i].run('leads()'))},
    /* 그 방으로. 싸움은 바로 끝내요 */
    room(d,k='hunt',{clear=1,seed}={}){const w=W[C.lead()];w.win.__a=[d,k,seed];w.run("{const[d,k,s]=window.__a;const S0=s||(R.seed&&!camp()?R.seed:77);enterRoom([R.ep+1,S0,d,k,partyN(),0,0],true);me.acted=1}");C.go(.4);if(clear){C.go(clear===2?0:.3);C.win()}},
    win(){C.all("mobs.forEach(q=>{q.dead=1;q.gone=1});mobs.length=0;0");W[C.lead()].run("{const c=now();if(!R.clear){R.clear=1;R.clearAt=c;me.acted=1}}0");C.go(.4)},
    put(i,x){W[i].win.__x=x;W[i].run("{const x=typeof window.__x==='string'?eval(window.__x):window.__x;me.x=x;me.y=ground(x);me.vx=me.vy=0;me.g=true;me.on=null}0")},
    errs(){return W.flatMap(w=>w.errs).map(e=>e.message||String(e))}};
  for(let i=0;i<n;i++)C.add();C.go(2.5);return C}
const SEEN="{for(const k of SHOWN())save.n['t_'+k]=1}0";
const T={
  '장면: 같은 줄을 함께'(){const C=crew(4);C.room(1,'hunt',{clear:0});let off=0,n=0;const seen=new Set();C.go(3,()=>{const L=C.all('sceneOn()?cine.k+cine.i:""');if(L.every(Boolean)){n++;if(!L.every(v=>v===L[0]))off++;seen.add(L[0])}});
    ok(n>20,'네 사람 화면에 같은 장면이 떠요 '+[...seen]);ok(off<=n*.12,`줄이 어긋난 때 ${off}/${n}`);
    const hp=C.all('me.hp');C.W[1].run('skipScene()');C.go(.5);ok(C.all('sceneOn()').every(Boolean)&&C.all("$('taleX').textContent").every(s=>s==='스킵 1/3'),'한 명만 누르면 계속 봐요: '+C.all("$('taleX').textContent")[0]);
    C.W[2].run('skipScene()');C.go(.4);ok(C.all('sceneOn()').every(Boolean),'넷 가운데 둘은 과반수가 아니에요');C.W[3].run('skipScene()');C.go(.4);ok(C.all('sceneOn()').every(v=>!v),'셋이 누르면 모두 함께 넘어가요');return C},
  '장면: 여섯이면 넷'(){const C=crew(6);C.room(1,'hunt',{clear:0});C.go(1.5);for(const i of[0,1,2])C.W[i].run('skipScene()');C.go(.5);ok(C.all('sceneOn()').every(Boolean)&&C.W[5].run("$('taleX').textContent")==='스킵 3/4','셋이면 '+C.W[5].run("$('taleX').textContent"));C.W[4].run('skipScene()');C.go(.5);ok(C.all('sceneOn()').every(v=>!v),'넷이면 넘어가요');return C},
  '장면: 한 명만 처음이어도'(){const C=crew(3);C.W[0].run(SEEN);C.W[1].run(SEEN);C.go(1.3);C.room(1,'hunt',{clear:0});C.go(1.5);ok(C.all('sceneOn()').every(Boolean),'다 같이 봐요');
    const D=crew(3);D.all(SEEN);D.go(1.3);D.room(1,'hunt',{clear:0});D.go(5);ok(D.all('cine.past.length').every(v=>!v),'모두 봤으면 안 나와요');C.D=D;return C},
  '장면: 나가기와 늦게 오기'(){const C=crew(4);C.room(1,'hunt',{clear:0});C.go(1.5);const l=C.lead();C.dead.add(l);C.go(4.5);ok(C.all('crewHere().length').every(v=>v===3),'나간 사람은 셈에서 빠져요');
    C.go(12);ok(C.all('sceneOn()').every(v=>!v),'길잡이가 나가도 끝까지 가요');C.go(1);ok(C.same('R.ep+"/"+R.d'),'같은 방에 있어요');
    const D=crew(2);D.room(1,'hunt',{clear:0});D.go(1.2);const i=D.add();D.go(1.5);ok(D.all('sceneOn()').every(Boolean)&&D.same('cine.i'),'늦게 온 사람도 보던 줄부터 봐요: '+D.all('cine.k+cine.i'));D.go(16);ok(D.all('sceneOn()').every(v=>!v),'끝나요');C.D=D;return C},
  '장면: 혼자'(){const C=crew(1);C.room(1,'hunt',{clear:0});C.go(1);ok(C.W[0].run('sceneOn()'),'나와요');C.W[0].run('skipScene()');C.go(.1);ok(!C.W[0].run('sceneOn()'),'누르면 바로 넘어가요');return C},
  '장면: 보스 뒤와 끝'(){const C=crew(2);C.room(1,'hunt',{clear:0});C.go(14);C.room(8,'boss',{clear:2});C.go(5);ok(C.all('cine.k').every(v=>v==='free1'),'보스를 이기면 나와요: '+C.all('cine.k'));C.go(14);ok(C.all('sceneOn()').every(v=>!v),'저절로 끝나요');return C},
  '장면: 마지막 이야기와 결과'(){const C=crew(3);C.all("{for(const k of SHOWN())if(k!=='end'&&k!=='night')save.n['t_'+k]=1}0");C.go(1.3);C.room(64,'boss');C.go(9);ok(C.all('camp()').every(Boolean),'큰 나무로 돌아와요');C.go(2.5);ok(C.all('cine.k').every(v=>v==='end')&&C.all("$('end').hidden").every(Boolean),'모두 마지막 이야기를 함께 봐요 '+C.all('cine.k'));C.go(150);ok(C.all('sceneOn()').every(v=>!v)&&C.all("$('end').hidden").every(v=>!v),'이야기가 끝나면 결과가 열려요');return C},
  '사람: 다가간 사람에게만'(){const C=crew(4);C.all(SEEN);C.go(1.3);C.room(1);C.go(1.2);for(const i of[1,2,3])C.put(i,300);C.put(0,'folkHere()[0].x+40');C.go(.6);
    ok(C.W[0].run('chat.id')==='ask'&&[1,2,3].every(i=>C.W[i].run('chat.id')===''),'한 사람만 말풍선을 봐요');const x=C.W[1].run('me.x');C.W[1].run('K.r=1');C.go(.5);C.W[1].run('K.r=0');ok(C.W[1].run('me.x')>x+30,'다른 친구는 자유롭게 움직여요');
    C.put(0,300);C.go(.2);ok(C.W[0].run('chat.id')==='','걸어 나가면 끝나요');C.put(0,'folkHere()[0].x+40');C.go(22);ok(C.W[0].run('chat.done.has("ask")'),'끝까지 들었어요');C.put(0,300);C.go(.2);C.put(0,'folkHere()[0].x+40');C.go(.3);ok(C.W[0].run('chat.L.length')===1,'다시 가면 짧은 인사만 해요');ok(C.all('!!fateAt(R.d)').every(v=>!v),'아직 아무것도 안 정해졌어요');return C},
  '대답: 과반수'(){const C=crew(4);C.all(SEEN);C.go(1.3);C.room(1);C.go(1.2);for(let i=0;i<4;i++)C.put(i,300);const X="spotsX(choiceKey())";C.put(0,X+'[0]');C.put(1,X+'[0]');C.put(2,X+'[1]');C.go(9);ok(C.all('!fateAt(R.d)').every(Boolean),'넷 가운데 둘이면 안 정해져요');C.put(2,X+'[0]');C.go(8);ok(C.all('fateAt(R.d)?.[0]').every(v=>v===0),'셋이 모이면 정해져요: '+C.all('fateAt(R.d)?.[0]'));
    /* 부탁: 편지 줍기 */
    for(let d=2;d<=6;d++){C.room(d,d===4?'chief':'hunt');C.go(1);for(let k=0;k<2;k++){C.W[k].win.__k=k;C.W[k].run("{const s=taskSpots()[window.__k];if(s){me.x=s[0];me.y=s[1]+30;me.vy=0}}0")}C.go(.3)}
    ok(C.all('ones(bitsOf())').every(v=>v>=6),'둘이 나눠 주웠어요 '+C.all('ones(bitsOf())'));C.room(7,'rest');C.go(1.2);const p0=C.all('me.fd[3]');for(let i=0;i<4;i++)C.put(i,1500);C.put(3,'folkHere()[0].x+30');C.go(1.6);ok(C.all('me.fd[3]').every(v=>v===1),'한 명이 전해도 모두 받아요 '+p0+' → '+C.all('me.fd[3]'));
    /* 보스 이야기: 사람마다 다른 요령 */
    const L=C.all('bossLines()[1]');ok(new Set(L).size>=3,'요령이 서로 달라요 '+new Set(L).size+'가지');return C},
  '부탁: 등불과 잡기'(){const C=crew(2);C.all(SEEN);C.go(1.3);const seed=C.W[0].run('[...Array(3000).keys()].find(s=>s>5&&zoneOf(9,s)===2&&zoneOf(17,s)===4)||77');C.room(17,'hunt',{seed});const z=C.W[0].run('zoneOf(R.d)');C.go(1.2);const i=C.W[0].run(`FOLK[${z}].o.findIndex(o=>o.task?.k==='light')`);
      if(i>=0){for(const j of[0,1])C.put(j,`spotsX(choiceKey())[${i}]`);C.go(4);for(let d=18;d<=20;d++){C.room(d,d===20?'chief':'hunt');C.go(.8);C.put(0,'taskSpots()[0][0]');C.go(4)}ok(C.all('ones(bitsOf())').every(v=>v===3),`${z}지역 등불 셋 `+C.all('ones(bitsOf())'))}
      C.room(9,'hunt');C.go(1.2);for(const j of[0,1])C.put(j,'spotsX(choiceKey())[0]');C.go(4);const k=C.W[0].run('taskOf()?.T?.k');C.room(10,'hunt',{clear:0});C.go(4.5);const h=C.all('mobs.some(q=>q.id===HUNTID)');ok(k!=='hunt'||h.every(Boolean),`${k}: 정예가 모두의 화면에 `+h);if(k==='hunt'){C.W[C.lead()].run("{const q=mobs.find(q=>q.id===HUNTID);q.mine+=q.max*9;me.acted=1}0");C.go(2);ok(C.all('ones(bitsOf())').every(v=>v===1),'잡은 것을 모두 알아요 '+C.all('ones(bitsOf())'))}return C},
  '고르는 일 열 가지'(){const C=crew(3);C.all(SEEN);C.go(1.3);let n=0;for(const k of C.W[0].run('Object.keys(CHOICES).filter(k=>!CHOICES[k].npc)')){const at=C.W[0].run(`(()=>{for(let s=78;s<4000;s++)for(let d=1;d<=64;d++)if(choiceKey(d,s)==='${k}')return[d,s]})()`);if(!at){ok(0,k+' 없음');continue}const N=C.W[0].run(`CHOICES['${k}'].o.length`);
      for(let i=0;i<N;i++){C.room(at[0],'hunt',{seed:at[1]+0});C.all(`fates={seed:R.seed,m:{},b:{}};me.fd=[0,0,0,0,0];for(const o of S.others.values())o.ch=null;0`);C.flush();C.go(1.1);const L=C.W[0].run(`shownOpts('${k}').map(o=>[o.i,!!o.one])`);if(!L[i])continue;for(let j=0;j<3;j++)C.put(j,L[i][1]&&j?300:`spotsX('${k}')[${i}]`);C.go(5.5);const f=C.all('fateAt(R.d)?.[0]');if(f.every(v=>v===L[i][0]))n++;else{const can=C.W[0].run(`canPick(shownOpts('${k}')[${i}])`);if(can)ok(0,`${k} ${i}: ${f}`);else n++}
        if(C.W[0].run(`!!optsOf('${k}')[${i}].due`)){C.room(at[0]+1,'hunt',{clear:0});C.go(2.5)}}}ok(n>=22,`고를 것 ${n}개가 모두 정해졌어요`);return C},
  '퀴즈'(){const C=crew(4);C.all(SEEN);C.go(1.3);const q=()=>C.all('quiz.ph+quiz.j');C.room(3);C.go(1.2);for(let i=0;i<4;i++)C.put(i,250);C.put(0,'quizX()');C.put(1,'quizX()+60');C.go(8);ok(q().every(v=>v==='0'),'넷 가운데 둘이면 시작 안 해요: '+q());C.put(2,'quizX()-60');C.go(5);ok(q().every(v=>v==='ask0'),'셋이 모이면 시작해요 '+q());
      const h=C.all('quizHint(quizAt(R.d,quiz.j))'),a=C.W[0].run('quizAt(R.d,0).a');ok(h.filter(v=>v>=0).length===2&&!h.includes(a),'두 사람만 틀린 보기를 하나씩 알아요 '+h);ok(C.same('quizAt(R.d,0).q'),'문제가 같아요');
      const s0=C.all('me.debt||0');for(const i of[0,1])C.put(i,`ansX(${a})`);C.put(2,`ansX(${(a+1)%4})`);C.go(24);ok(C.all('quiz.res').every(v=>v===1)&&C.all('quiz.ph').every(v=>v==='show'),'답한 셋 가운데 둘이 맞혀 모두 선물 '+C.all('quiz.got')[3]);
      C.go(6);ok(q().every(v=>v==='ask1'),'둘째 문제 '+q());const b=C.W[0].run('quizAt(R.d,1).a');for(let i=0;i<4;i++)C.put(i,`ansX(${(b+1+i%3)%4})`);C.go(9);ok(C.all('quiz.res').every(v=>v===2),'틀리면 모두 작은 벌 '+C.all('quiz.got')[0]);C.go(8);ok(C.all('quiz.ph').every(v=>v==='done'),'끝나요');
      /* 반반이면 아무 일도 없어요. 문제 사이에 길잡이가 나가도 이어져요 */
      C.room(11);C.go(1.2);for(let i=0;i<4;i++)C.put(i,'quizX()');C.go(5);const d=C.W[0].run('quizAt(R.d,0).a');for(let i=0;i<4;i++)C.put(i,`ansX(${i<2?d:(d+1)%4})`);C.go(9);ok(C.all('quiz.res').every(v=>v===0),'반반이면 아무 일도 없어요 '+C.all('quiz.got')[0]);
      const l=C.lead();C.dead.add(l);C.go(14);ok(C.same('quiz.ph+quiz.j')&&q()[0]!=='show0','길잡이가 나가도 이어져요 '+q());C.go(45);ok(['done','wait'].includes(C.all('quiz.ph')[0]),'아무도 안 골라도 멈추지 않아요 '+q());
      const all=C.W.at(-1).run('(()=>{const L=[];for(let p=0;p<8;p++)for(let j=0;j<QUIZ.n;j++)L.push(quizAt(p*8+3,j).q);return[L.length,new Set(L).size]})()');ok(all[0]===all[1],`한 판 ${all[0]}문제가 모두 달라요`);return C},
  '퀴즈 효과'(){const C=crew(2);C.all(SEEN);C.go(1.3);const solve=(d,L)=>{C.room(d);C.go(1.2);for(const i of[0,1])C.put(i,'quizX()');C.go(5);L.forEach((good,j)=>{const a=C.W[0].run(`quizAt(R.d,${j}).a`);for(const i of[0,1])C.put(i,`ansX(${good?a:(a+1)%4})`);C.go(9);if(!j){C.go(7)}});C.go(8)},fx=()=>C.all('quizFx().map(q=>q.k).join()'),nums=()=>C.W[0].run('[quizMul(me),quizCd(me),quizSoft(me)]');
      solve(3,[0,0]);ok(C.same('quizFx().map(q=>q.k).join()')&&fx()[0].split(',').length===2,'두 번 틀리면 서로 다른 약한 벌 둘 '+fx());const n=nums();ok(n[2]<=1.05&&n[1]<=1.05,'겹쳐도 5%를 넘지 않아요 '+n);ok(C.W[0].run("$('qfx').children.length")===2,'화면에 늘 보여요: '+C.W[0].run("$('qfx').textContent"));
      C.all("heal(me,999);0");C.go(.5);ok(fx()[0].split(',').length===2,'회복해도 남아요');
      /* 체크포인트로 돌아가기 */
      const seed=C.W[0].run('R.seed');C.room(4,'chief',{clear:0,seed});C.go(1);C.all('R.downAt=now();0');C.W[C.lead()].run('relight();0');C.go(1);ok(C.all('stepOf(R.d)').every(v=>v===1)&&fx()[0].split(',').length===2,'체크포인트로 돌아가도 남아요 '+C.all('R.d')+' '+fx());C.win();C.room(3,'hunt',{seed});C.go(1.2);for(const i of[0,1])C.put(i,'quizX()');C.go(8);ok(C.all('quiz.ph').every(v=>v==='done'),'푼 문제는 다시 안 내요');
      /* 정예 추격 */
      C.all("me.qz={p:1,L:[5]};0");C.room(5,'hunt',{clear:0,seed});C.go(4.5);ok(C.all('mobs.some(q=>q.id===HOUNDID&&q.el)').every(Boolean),'정예가 모두의 화면에 나와요');ok(C.all('quizFx().length').every(v=>!v),'나온 뒤에는 표시가 사라져요');C.win();C.room(6,'hunt',{clear:0,seed});C.go(4.5);ok(C.all('mobs.some(q=>q.id===HOUNDID)').every(v=>!v),'한 번만 나와요');C.win();
      /* 축복 다시 뽑기 */
      const w=C.W[0];w.run("me.vr={1:1,2:1};me.qz={p:1,L:[2,0]};me.picks=1;me.offer=offer();window.__o=me.offer.join();askBless(1);0");ok(!w.run("$('redrawB').hidden"),'다시 뽑기 단추가 보여요');w.run("$('redrawB').click();0");ok(w.run("me.offer.join()!==window.__o&&$('redrawB').hidden&&me.picks===1"),'한 번 바꾸면 단추가 사라져요');ok(nums()[0]===1.06,'다른 효과는 남아요');
      C.room(8,'boss',{clear:0,seed});C.go(.6);ok(nums()[0]===1.06,'보스와 싸울 때도 이어져요');C.win();ok(nums()[0]===1&&C.all('quizFx().length').every(v=>!v),'보스를 이기면 끝나요');return C},
  '이어하기'(){const st=[{}];const C=crew(1,{stores:st});C.all(SEEN);C.room(1);C.go(1.2);C.put(0,'spotsX(choiceKey())[0]');C.go(4);C.room(3);C.go(1.2);C.W[0].run('addBit(5);me.fd[4]=13;me.qz={p:1,L:[0,4]};NET.kind="solo";stash();NET.kind="test";0');const q=JSON.parse(st[0].dbs_run);const c=q.x.fate.ch;ok(c&&c[1].length&&c[2].length,'저장했어요 '+JSON.stringify(c));
      const z=C.W[0].run('{const z=readRun();enterRoom([R.ep+1,0,0,"camp",1,0,0],true);z}');C.go(1);C.W[0].win.__z=z;C.W[0].run('openRun(window.__z);0');C.go(1);ok(C.W[0].run('quizFx().map(q=>q.k).join()')==='pow,slow','퀴즈 효과가 그대로예요');ok(C.W[0].run('ones(bitsOf())')===2&&C.W[0].run('me.fd[4]')===13&&C.W[0].run('!!taskOf()?.T'),'부탁과 받은 것이 그대로예요');return C}};
if(process.argv[3]!=='one'&&!only){/* 시험마다 따로 띄워서 한꺼번에 */
  const{execFile}=require('child_process'),L=Object.keys(T);let n=0,f=0;const run=()=>{const k=L.shift();if(!k){if(!--n){console.log(f?`FAIL ${f}`:'모두 OK');process.exit(f?1:0)}return}execFile(process.execPath,[__filename,k,'one'],{maxBuffer:1e7},(e,o)=>{console.log(o.trim());if(e)f++;run()})};for(;n<4;n++)setImmediate(run)}
else{for(const k in T)if(k.includes(only)){console.log(k);try{const C=T[k](),E=[...C.errs(),...(C.D?.errs()||[])];ok(!E.length,'오류 없음 '+E.slice(0,3).join(' | '))}catch(e){ok(0,(e.stack||'').split('\n').slice(0,3).join(' | '))}}process.exit(bad?1:0)}
