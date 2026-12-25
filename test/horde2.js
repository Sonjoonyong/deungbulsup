// 끝없는 무리의 규칙: 문이 나오는 자리, 여섯 화면의 잡은 수와 보상, 나갔다 들어오기, 길잡이가 나갈 때, 저장과 이어하기, 전멸. 브라우저 없이: node test/horde2.js [문|함께|이어]
// 셋은 서로 상관없어서 따로 함께 돌리면 빨라요. 난이도와 잡은 수는 horde.js가 재요
const path=require('path'),ROOT=path.resolve(__dirname,'..'),stage=require('./stage'),{SETUP,PILOT}=require('./fast'),only=process.argv[2]||'';let bad=0;
const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v&&x===undefined?'':JSON.stringify(x)??'')},wait=s=>s*1000;
const PARTS={
  '문'(){const w=stage();w.join({r:'hunter'});
    const q=w.run(`(()=>{const o={runs:0,sum:0,first:0,both:0,twice:0,odd:0,calm:0,by:{}};for(let s=1;s<=4000;s++){o.runs++;for(let p=1;p<=8;p++){let n=0;for(let i=1;i<=8;i++){const d=(p-1)*8+i,G=gatesFor(s,d-1),h=G.filter(q=>q.k==='horde').length;if(!h){if(hordeAt(s,p)===i)o.odd++;continue}n+=h;if(p<2)o.first++;if(h>1||G.length<2)o.both++;if(hordeAt(s,p)!==i)o.odd++;if(isCheck(d))o.calm++;o.by[i]=(o.by[i]||0)+1}if(n>1)o.twice++;o.sum+=n}}return JSON.stringify(o)})()`),o=JSON.parse(q);
    ok('첫 지역에는 안 나와요',o.first===0,o.first);ok('두 문이 모두 이 방이거나 문이 하나뿐인 일은 없어요',o.both===0,o.both);ok('한 지역에 두 번은 안 나와요',o.twice===0,o.twice);ok('지도의 표시와 문이 늘 같아요',o.odd===0,o.odd);ok('체크포인트 방에는 안 나와요',o.calm===0,o.calm);ok('한 판에 여섯 번쯤 고를 수 있어요',o.sum/o.runs>5&&o.sum/o.runs<7,+(o.sum/o.runs).toFixed(2));console.log('     지역의 몇 번째 방',JSON.stringify(o.by));
    ok('같은 시드는 늘 같은 문',w.run("JSON.stringify(gatesFor(77,9))===JSON.stringify(gatesFor(77,9))"));
    ok('모르는 방으로 적힌 판은 섬멸로 되살려요',w.run("fitRun({v:RUNV,len:lastOf(),d:22,k:'zzz',clear:0,fl:3}).k")==='hunt')},
  async '함께'(){const TEAM=['guard','stone','hunter','shade','herb','bard'],x=require('./fakenet')({noMqtt:true}),MS=1000/60;for(let i=0;i<6;i++){x.add(ROOT,{r:TEAM[i],name:'친구'+i});await x.go(.7)}await x.go(4);
    const arm=(w,i)=>{w.run('window.__n=[NET.kind,NET.put]');w.auto=w.run(SETUP)({r:TEAM[i],i,o:{CREW:6,TIER:0},skill:.8,pilot:PILOT(),send(){}});w.run('[NET.kind,NET.put]=window.__n;save.n.run=1')};x.W.forEach(arm);
    const L=()=>x.W.find(w=>w.run('leads()')),keep=w=>{w.run('me.inv=now()+9;me.down=0;me.hp=Math.max(me.hp,30)');w.auto?.pilot()},see=()=>x.W.map(w=>w.run('[R.k,R.hk|0,Math.round(R.left),R.wave,hordeTier(),R.clear]')),near=(a,i,by)=>Math.max(...a.map(q=>q[i]))-Math.min(...a.map(q=>q[i]))<=by;
    L().run("R.d=29;enterRoom([R.ep+1,4242,30,'horde',6,0,0,0],true)");await x.go(24,MS,keep);let a=see();ok('여섯 화면의 잡은 수, 남은 시간, 물결이 같아요',a.every(q=>q[0]==='horde')&&near(a,1,8)&&near(a,2,1)&&near(a,3,0)&&a[0][1]>40,a);
    const top=Math.max(...a.map(q=>q[1]));x.leave(L());await x.go(9,MS,keep);a=see();ok('방장이 나가도 수와 시간이 이어져요',a.length===5&&a.filter(q=>q[5]).length===0&&near(a,1,8)&&near(a,2,1)&&a.every(q=>q[1]>=top&&q[2]<72&&q[2]>50),a);
    x.add(ROOT,{r:'bard',name:'다시'});await x.go(8,MS,keep);{const w=x.W.at(-1);w.run("for(const b of document.querySelectorAll('#pause button'))if(/처음 왔어요/.test(b.textContent))b.click()")}await x.go(4,MS,keep);a=see();ok('늦게 온 사람도 같은 수와 시간',a.length===6&&near(a,1,8)&&near(a,2,1)&&near(a,3,0),a);
    for(const w of x.W)w.run('me.picks=0;me.offer=null;tally.bonus=0;0');L().run('R.hk=Math.max(R.hk,600);R.left=1.5;0');await x.go(5,MS,keep);a=x.W.map(w=>w.run('[R.clear,hordeTier(),tally.bonus,me.picks,R.hk]'));ok('여섯이 같은 보상을 받아요',a.every(q=>q[0]===1&&q[1]===2&&q[2]===30&&q[3]>=2&&q[4]===a[0][4]),a);
    for(const w of x.W)for(const e of w.errs.slice(0,2))ok('오류 없음',0,e.stack||String(e))},
  '이어'(){const st={},w=stage({store:st});w.join({r:'hunter'});const r=w.run;r("save.n.t_pro=1;window.__notale=1;R.d=21;enterRoom([R.ep+1,4242,22,'horde',5,0,0,0],true);0");r('me.inv=now()+99;0');w.go(6);r('stash&&0');
    const z=r('JSON.stringify(snapRun())'),q=JSON.parse(z);ok('싸우던 방이 그대로 적혀요',q.k==='horde'&&q.d===22&&!q.clear,[q.k,q.d,q.clear]);
    w.win.__z=q;r('enterRoom([R.ep+1,0,0,"camp",1,0,0],true);0');w.go(1);r('openRun(window.__z);0');w.go(1);ok('이어하면 그 방 문 앞의 모닥불',r("R.k==='halt'&&R.after==='horde'"),r('[R.k,R.after]'));
    r('goRoom(R.gates[0].k);0');w.go(3);ok('다시 들어가면 처음부터',r("R.k==='horde'&&R.d===22&&(R.hk|0)<20&&R.left>95"),r('[R.k,R.d,R.hk|0,R.left]'));
    r('me.inv=1e9;R.hk=600;tally.bonus=0;me.picks=0;R.left=.2;0');w.go(1.5);const p=r('[R.clear,me.picks,tally.bonus,Math.round(me.ult)]');ok('세 단계 보상',p[0]===1&&p[1]===2&&p[2]===70&&p[3]===100,p);
    w.win.__z=JSON.parse(r('JSON.stringify(snapRun())'));r('enterRoom([R.ep+1,0,0,"camp",1,0,0],true);0');w.go(1);r('openRun(window.__z);0');w.go(1.5);const s=r('[R.k,R.clear,me.picks,tally.bonus]');ok('깬 뒤에 이어도 보상을 두 번 받지 않아요',s[0]==='horde'&&s[1]===1&&s[2]===2&&s[3]===70,s);
    r("enterRoom([R.ep+1,4242,22,'horde',1,0,0,3],true);0");w.go(5);r('for(const e of mineL()){e.spare=false;e.saved=9;e.inv=0;e.sh=0;e.hp=0;e.down=60}0');w.go(9);const b=r('[R.k,R.d,R.hk|0,me.down]');ok('전멸하면 체크포인트로',b[1]<=22&&b[1]>=21&&b[2]===0,b);
    ok('오류 없음',!w.errs.length,w.errs[0]?.stack)}};
(async()=>{for(const k in PARTS)if(k.includes(only)){console.log('=',k);await PARTS[k]()}console.log(bad?`FAIL ${bad}개`:'모두 OK');process.exit(bad?1:0)})();
