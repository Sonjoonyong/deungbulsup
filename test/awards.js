// 끝나고 시상식: 상 고르기 규칙, 여섯 화면이 같은지, 과반수 건너뛰기, 진행자가 나갈 때, 못 깼을 때, 이어하기. 브라우저 없이 30초쯤
// node awards.js            시험
// node --expose-gc awards.js 폴더 [phone|wide]   상마다의 장면을 그림으로 (여섯 명)
const stage=require('./stage'),dir=process.argv[2],ROLES=['guard','stone','hunter','shade','herb','bard'],NAMES=['지호','서연','민준','하은','도윤','수아'];
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v?'':x)};
/* 이어진 여러 화면 */
function crew(n,o={}){let now=5000;const Q=[],W=[...Array(n)].map((_,i)=>{const w=stage({...(o.art&&!i?{art:1,w:o.w||1280,h:o.h||720,touch:o.touch}:{}),random:Math.random});w.join({r:ROLES[i%6],name:NAMES[i%6],c:i%6});
    w.run("save.n.t_pro=1;for(const k of SHOWN())save.n['t_'+k]=1;save.n.run=1");w.run(i||!o.art?'draw=drawTitle=drawGala=drawTale=()=>{}':'{const f=drawGala;drawGala=t=>{if(window.__see)f(t)}}');w.F=w.run(`(({i,send})=>{NET.kind='code';NET.code='abcde';NET.put=()=>send(i,JSON.stringify(mine(true)));return{hear:s=>hear(JSON.parse(s))}})`)({i,send:(i,s)=>Q.push([now+40,i,s])});return w});
  const C={W,cut:new Set,all:s=>W.filter(w=>!C.cut.has(w)).map(w=>w.run(s)),go(s,until){for(let k=0;k<s*40;k++){now+=25;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();if(!C.cut.has(W[i]))W.forEach((w,j)=>j!==i&&!C.cut.has(w)&&w.F.hear(s))}for(const w of W)if(!C.cut.has(w))w.step(25);if(until?.())return true}return false},
    /* 한 판을 시작해서 d번째 방까지 간 것으로 */
    start(d=9){C.go(4);const l=W.find(w=>w.run('leads()'));l.run(`enterRoom([R.ep+1,4242,${d},'hunt',${n},0,0],true)`);C.go(1.5);W.forEach(w=>w.run('for(const q of mobs)q.dead=q.gone=1;me.inv=1e9'))},
    set(L){W.forEach((w,i)=>w.run(`Object.assign(tally,${JSON.stringify(L[i]||{})})`))},
    end(k){if(k===1)C.all('R.downAt=now()');
      W.find(w=>w.run('leads()')).run(`goRoom('camp',${k})`)},
    errs:()=>W.flatMap(w=>w.errs).map(e=>e.stack||String(e))};return C}
const BASE={dmg:400,kills:10,rooms:20,downs:1},SIX=[{...BASE,aWall:300,aHurt:9000,downs:2},{...BASE,aWall:280,aIdle:260,downs:9},{...BASE,dmg:50000,aJump:900,downs:3},{...BASE,rolls:400,just:80,aFar:300,downs:4},{...BASE,aHelp:14,aCare:500,downs:2},{...BASE,aQuiz:7,aTalk:60,downs:1}];
const res=C=>C.all('JSON.stringify(gala?.res&&[gala.res.who.map(q=>q.name).sort(),gala.res.L])'),same=L=>L.every(q=>q&&q===L[0]&&q!=='null');
if(dir){
  const phone=process.argv[3]!=='wide',C=crew(6,{art:1,...(phone?{w:844,h:390,touch:1}:{})}),w=C.W[0],keep=[];C.start();C.set(SIX);C.end(+(process.env.END||2));C.go(6,()=>w.run('!!gala?.res'));
  /* 글자는 화면 요소라 그림에 안 찍혀요. css/awards.css의 자리와 크기를 흉내 내서 얹어요(글꼴은 달라요) */
  const snap=f=>{w.shot(f,2);const c=w.doc.getElementById('view').real,g=c.getContext('2d'),W=c.width,H=c.height,m=Math.min(W,H)/100,cl=(a,v,b)=>Math.max(a,Math.min(b,v*m)),T=(s,x,y,z,col,al='center')=>{g.font=`${z}px "WenQuanYi Zen Hei"`;g.textAlign=al;g.lineWidth=z*.16;g.strokeStyle='#02060ae0';g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)},k=id=>w.doc.getElementById(id);g.setTransform(1,0,0,1,0,0);
    const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#02060ab8');G.addColorStop(.34,'#02060a00');G.addColorStop(.66,'#02060a00');G.addColorStop(1,'#02060ad9');g.fillStyle=G;g.fillRect(0,0,W,H);
    const[a,b]=k('galaT').children,[p,q,r]=k('galaW').children,z1=cl(13,2.4,18),z2=cl(25,7.2,56),y=H*.045;T(a.textContent,W/2,y+z1*1.1,z1,'#d8bd84');T(b.textContent,W/2,y+z1*1.5+z2*.95,z2,'#f8ecd0');
    const z3=cl(21,5.8,44),z4=cl(16,4,27),z5=cl(13.5,2.9,19),B=H*.965;T(r.textContent,W/2,B-z5*.45,z5,'#d9cfb0');T(q.textContent,W/2,B-z5*1.45-z4*.4,z4,'#fff6dc');T(p.textContent,W/2,B-z5*1.45-z4*1.4-z3*.3,z3,p.style.color||'#fff');
    const L=k('galaL').children,z6=cl(14,3.2,22),z7=cl(13.5,2.9,21),h=Math.max(H*.15,z6*1.5+z7*2.7);L.forEach((e,i)=>e.children.forEach((s,j)=>T(s.textContent,(i+.5)*W/L.length,H*.96-h+z6*1.1+(j?z6*.4+z7*1.35*j-z7*.3:0),j?z7:z6,j?'#d8bd84':s.style.color)));
    g.strokeStyle='#c9a96a66';g.lineWidth=1;g.strokeRect(W-126,14,110,44);T(k('galaX').textContent,W-71,41,14,'#e9e4d6');require('fs').writeFileSync(f,c.toBuffer('image/png'))};
  const shot=(n,s)=>{C.go(s);snap(`${dir}/${n}.png`);console.log(n)};
  if(process.env.END==='1'){shot('short',2);process.exit()}
  shot('0-open',.8);
  const poses=process.env.ALL?w.run('Object.keys(AWARDS)'):null;
  if(poses){for(const[i,k]of poses.entries()){w.run(`gala.res.L=[[${i%6},'${k}',123,1]];gala.res.by='';gala.step=0;galaStep(1)`);C.go(1.7+(+process.env.AT||1.6),()=>false);snap(`${dir}/act-${k}.png`)}process.exit()}
  C.go(8,()=>w.run('gala.step===1'));shot('1-who',.9);shot('1-hop',1.05);shot('1-win',1.6);C.go(60,()=>w.run('gala.step===galaLast()-1'));shot('8-win',3.6);C.go(9,()=>w.run('gala.step===galaLast()'));shot('9-all',2.5);process.exit()}
/* 상 고르기: 아무 숫자나 넣어도 지켜야 하는 것 */
{const w=stage();w.join();const r=w.run(`(()=>{const bad={},no=k=>bad[k]=(bad[k]||0)+1,seen={};for(let z=0;z<1500;z++){const n=1+z%6,P=[...Array(n)].map((_,i)=>z%9===8&&i?{late:0,rooms:2}:({late:Math.random()<.1?1:0,...Object.fromEntries(TOLD.map(k=>[k,Math.random()<.3?0:Math.floor(Math.random()**3*(/dmg|aBoss|aWalk/.test(k)?90000:k==='rooms'?64:/aQuiz|aMiss|aHelp|downs/.test(k)?12:900))]))})),L=pickAwards(P,z),v=(k,i)=>AWARDS[k].at?AWARDS[k].at(P[i]):P[i][AWARDS[k].s]|0,H=['help','quiz','downs'],sole=(k,i)=>P.every((_,j)=>j===i||v(k,j)<AWARDS[k].min);
    for(let i=0;i<n;i++)if(!L.some(q=>q[0]===i))no('상 못 받은 사람');for(let i=0;i<n;i++){const m=L.filter(q=>q[0]===i);if(m.length>3||m.length>2&&n>1&&!m.some(q=>H.includes(q[1])&&sole(q[1],i))){no('너무 많이 받은 사람')}}
    const K=L.map(q=>q[1]).filter(k=>k!=='pal');if(new Set(K).size!==K.length)no('같은 상 두 번');
    for(const[i,k,x,r]of L){seen[k]=1;if(k==='pal')continue;const up=P.filter((_,j)=>v(k,j)>v(k,i)).length;if(x!==v(k,i))no('숫자가 다름');if(r===1&&up)no('1등이 아닌데 1등');if(AWARDS[k].joke&&up&&r!==3)no('놀리는 상을 1등 아닌 사람에게');if(v(k,i)<(AWARDS[k].min||0))no('조금 하고 받음')}
    for(const k of['help','quiz','downs'])if(P.some((_,i)=>v(k,i)>=AWARDS[k].min)&&!K.includes(k))no('빠진 상 '+k)}
    return{bad,seen:Object.keys(AWARDS).filter(k=>!seen[k])}})()`);ok('1500판: 모두 하나 이상, 둘까지, 1등은 진짜 1등, 세 가지 상은 꼭',!Object.keys(r.bad).length,JSON.stringify(r.bad));ok('모든 상이 나올 수 있음',!r.seen.length,r.seen.join());
  ok('상마다 몸짓이 있음',w.run('Object.values(AWARDS).every(q=>POSES[q.act])'))}
/* 여섯 명: 끝까지 깼을 때 */
{const C=crew(6);C.start();C.set(SIX);C.end(2);ok('여섯: 시상식이 열림',C.go(8,()=>C.all('gala?.step>=0').every(Boolean)));let L=res(C);ok('여섯 화면에 같은 상',same(L),L.join('\n'));const g=JSON.parse(L[0]);console.log('     ',g[1].map(q=>q.join(' ')).join(' | '));
  C.go(5);const S=()=>C.all('gala.step'),lead=()=>S();ok('같은 장면',new Set(S()).size===1,S().join());
  for(let i=0;i<3;i++)C.W[i].run("$('galaX').onclick()");C.go(.6);ok('셋이 눌러도(절반) 안 넘어감',C.all('gala.on').every(Boolean)&&/3\/4/.test(C.W[5].run("$('galaX').textContent")),C.W[5].run("$('galaX').textContent"));
  C.W[3].run("$('galaX').onclick()");C.go(1);ok('넷이 누르면(과반수) 모두 결과 화면',C.all("!gala.on&&!$('end').hidden&&!$('stage').classList.contains('telling')").every(Boolean));
  ok('결과 화면에 상 목록',C.all("$('endA').children.length").every(n=>n===g[1].length+1));
  C.all("$('end').hidden=true");C.W.find(w=>w.run('leads()')).run("goRoom('hunt')");C.go(1);ok('다음 판에서는 비워짐',C.all("!gala&&S.az===undefined&&TOLD.every(k=>k==='rooms'||tally[k]<60)").every(Boolean),JSON.stringify(C.all('tally')[1]));ok('오류 없음',!C.errs().length,C.errs()[0])}
/* 끝까지 보기, 진행자가 도중에 나감 */
{const C=crew(4);C.start();C.set(SIX);C.end(2);C.go(8,()=>C.all('gala?.step>=1').every(Boolean));const by=C.W[0].run('gala.res.by'),w=C.W.find(w=>w.run('uid')===by),b=res(C)[0];C.cut.add(w);const t=C.W.find(q=>q!==w).T;
  ok('진행자가 나가도 끝까지',C.go(90,()=>C.all("gala.over").every(Boolean)));ok('상은 그대로',same(res(C))&&res(C)[0]===b);console.log('      남은 시간',((C.W.find(q=>q!==w).T-t)/1000).toFixed(0)+'초');ok('끝나면 결과 화면',C.all("!$('end').hidden").every(Boolean));ok('오류 없음',!C.errs().length,C.errs()[0])}
/* 이야기를 늦게 보는 친구 */
{const C=crew(3);C.start();C.W[2].run('save.n.t_end=0');C.set(SIX);C.end(2);C.go(3);ok('처음 깬 친구가 있으면 마지막 이야기부터 함께',C.all('!!tale&&gala&&!gala.on&&!gala.res').every(Boolean),C.all('[!!tale,gala?.on].join()').join(' '));ok('이야기가 끝나면 시상식',C.go(40,()=>C.all('gala.step>=0&&gala.on&&!tale').every(Boolean)),C.all('[gala.step,gala.on,!!tale].join()').join(' '));ok('같은 상',same(res(C)));ok('오류 없음',!C.errs().length,C.errs()[0])}
/* 한 명만 늦게 준비될 때 */
{const C=crew(3);C.start();C.set(SIX);const w=C.W[2];w.run('{awardNight=(g=>(...a)=>{g(...a);endThen=()=>{}})(awardNight)}');C.end(2);C.go(4);ok('늦는 친구를 잠깐 기다림',C.W[0].run('gala.on&&!gala.res'));ok('8초 뒤에는 함께 시작',C.go(12,()=>C.all('gala.step>=0&&gala.on').every(Boolean)),C.all('[gala.step,gala.on].join()').join(' '));ok('같은 상',same(res(C)))}
/* 못 깼을 때, 일찍 끝났을 때, 혼자일 때 */
{const C=crew(4);C.start(20);C.set(SIX);C.end(1);ok('못 깨면 마지막 장면만',C.go(6,()=>C.all('gala?.res&&gala.on&&gala.step===galaLast()').every(Boolean)));const t=C.W[0].T;C.go(20,()=>C.all('gala.over').every(Boolean));ok('짧게 끝남',C.W[0].T-t<11000&&C.all("!$('end').hidden").every(Boolean));
  const D=crew(3);D.start(3);D.set(SIX);D.end(1);D.go(.5);ok('일찍 끝나면 바로 결과',D.all("!gala.on&&!$('end').hidden").every(Boolean));D.go(4);ok('그래도 상 목록은 나옴',same(res(D))&&D.all("!$('endA').hidden").every(Boolean));
  const E=crew(1);E.start(20);E.set([SIX[3]]);E.end(2);ok('혼자여도 셋까지',E.go(3,()=>E.W[0].run('gala?.res?.L.length===3&&gala.step===0')));E.W[0].run("$('galaX').onclick()");E.go(.3);ok('혼자면 바로 넘김',E.W[0].run("!gala.on&&!$('end').hidden"));ok('오류 없음',![...C.errs(),...D.errs(),...E.errs()].length,[...C.errs(),...D.errs(),...E.errs()][0])}
/* 세기: 구하기, 말하기, 갈림길. 그리고 적어 둔 판에서 이어지는지 */
{const C=crew(3);C.start(9);const[a,b,c]=C.W;C.all("me.inv=1e9;me.x=900;me.y=ground(900);mobs.push(Object.assign(spawn('moss',2300,0),{awake:false,next:1e9,stun:1e9}))");C.go(1);
  b.run('me.hp=0;me.down=3;me.acted=1');c.run('me.x=2000');C.go(4,()=>b.run('!me.down'));C.go(.4);ok('곁에 있던 사람만 구한 것으로',a.run('tally.aHelp')===1&&!c.run('tally.aHelp'),[a,b,c].map(w=>w.run('tally.aHelp')).join());
  a.run('speak(0);speak(1)');C.go(.3);
  for(const[j,x]of[[0,'quizAt(R.d,quiz.j).a'],[1,'quizAt(R.d,quiz.j).a'],[2,'(quizAt(R.d,quiz.j).a+1)%4'],[3,'-1']]){a.run(`Object.assign(quiz,{ep:R.ep,j:${j%2},ph:'ask'})`);C.go(.1);a.run(`me.ans=${x};quiz.ph='show'`);C.go(.1)}ok('말하기와 퀴즈',a.run('[tally.aTalk,tally.aQuiz,tally.aMiss].join()')==='2,2,1',a.run('[tally.aTalk,tally.aQuiz,tally.aMiss].join()'));
  C.all("mobs.length=0;R.clear=1;R.clearAt=now();me.picks=0;me.x=400");C.go(.3);b.run('me.x=R.gates[0].x-130');C.go(.3);c.run('me.x=R.gates[0].x-130');C.go(.3);a.run('me.x=R.gates[0].x-130');C.go(.3);ok('갈림길 1등과 꼴찌',b.run('tally.aFast')===1&&a.run('tally.aSlow')===1&&!c.run('tally.aFast+tally.aSlow'),C.all('[tally.aFast,tally.aSlow].join()').join(' '));
  const z=a.run('stash();readRun().tally');ok('적어 두고 이어도 그대로',z.aHelp===1&&z.aQuiz===2&&z.aTalk===2&&Object.values(z).every(v=>typeof v!=='number'||Number.isFinite(v)),JSON.stringify(z));
  const x=a.run("(()=>{const q=readRun();wakeRun(q);return tally.aHelp+'/'+tally.aQuiz+'/'+tally.aSlow})()");ok('되살린 판의 숫자',x==='1/2/1',x);
  ok('이상한 소식은 버림',a.run("[null,5,['u1',[],[]],['u1',[['u1','a','nope',0,0]],[[0,'help',1,1]]],['u1',[['u1','a','bard',0,0]],[[3,'help',1,1]]],['u1',[['u1','a','bard',0,0]],[[0,'toString',1,1]]]].every(q=>!cleanRes(q))"));ok('오류 없음',!C.errs().length,C.errs()[0])}
const E9=JSON.stringify([4242,Array(27).fill(1234567),1,1,3,['uabcdefg',NAMES.map((n,i)=>['uabcdef'+i,n+n,ROLES[i],i,9]),Array(8).fill([5,'downs',1234567,4])]]).length;ok('소식 크기 1KB 아래',E9<1024,E9);
console.log(bad?`실패 ${bad}`:'모두 OK');process.exit(bad?1:0);
