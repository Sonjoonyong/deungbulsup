// 잠긴 직업(대검)이 열리는 규칙: node open.js. 브라우저 없이 10초쯤. 옛 완주 기록, 새 기록, 저장 옮기기, 함께 이기기, 잠긴 칸을 봐요
const mk=()=>{const w=require('./stage')();return w};let bad=0;const ok=(n,v)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n)};
const w=mk();const T=(n,set,want)=>{w.run(`save.n={};save.best=0;save.wins=0;save.job={};openAt=-1e9;${set};0`);const got=w.run("jobShut('sword')");ok(n,got===!want);return got};
T('처음 온 사람은 잠김','',false);T('63번째 방까지 간 사람은 잠김','save.best=63',false);T('64번째 방에 갔지만 못 이긴 사람은 잠김','save.best=64',false);T('옛 완주자는 열림','save.best=64;save.wins=1',true);T('옛 기록이 새 표시로 옮겨짐','save.best=64;save.wins=1',true);ok('표시가 남음',w.run('save.n.part8===1'));
T('짧은 숲을 이긴 사람은 잠김','save.best=24;save.wins=3',false);T('새 표시만 있어도 열림','save.n.part8=1',true);T('더 먼 방까지 간 사람은 열림','save.best=70',true);
w.run("save.n={part8:1};0");ok('저장 옮기기에 실림',w.run('cleanSave(JSON.parse(JSON.stringify(save))).n.part8===1'));
// 잠긴 채로 고르기
w.run("save.n={};save.best=0;save.wins=0;openAt=-1e9;me.r='sword';pick();0");ok('저장된 직업이 잠겨 있으면 사냥꾼으로',w.run("me.r")==='hunter');
w.run("[...$('roles').querySelectorAll('button')].find(b=>b.dataset.r==='sword').click();0");ok('잠긴 칸을 눌러도 안 골라짐',w.run('me.r')==='hunter');ok('조건을 알려 줌',/8지역의 보스/.test(w.run("$('info').textContent")));
// 세 명이 함께 이김: 저마다 적음
const ws=[0,1,2].map(i=>{const x=mk();x.join({r:'hunter',name:'P'+i});x.run("draw=warmTick=()=>{};save.n.t_pro=1;enterRoom([R.ep+1,777,64,'boss',3,0,0],true);0");x.go(.5);return x});for(const x of ws){x.run('save.n.part8=0;win(now(),1);0');x.go(4)}ok('함께 이긴 셋 모두 열림',ws.every(x=>x.run("!jobShut('sword')")));
const d=mk();d.join({r:'hunter'});d.run("draw=warmTick=()=>{};enterRoom([R.ep+1,777,56,'boss',3,0,0],true);0");d.go(.5);d.run('win(now(),1);0');d.go(4);ok('7지역 보스로는 안 열림',d.run("openAt=-1e9,jobShut('sword')"));
ok('오류 없음',[w,d,...ws].every(x=>!x.errs.length));for(const x of[w,d,...ws])if(x.errs.length)console.log(x.errs[0].stack||x.errs[0]);console.log(bad?bad+'개 틀림':'모두 맞음');process.exit(bad?1:0)
