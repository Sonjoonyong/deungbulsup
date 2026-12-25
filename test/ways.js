// 앞 할 일이 끝난 뒤 남는 것들이 여러 화면에서 같은지: node ways.js (브라우저 없이 20초쯤)
// 길 잃은 불씨가 길 끝 등불에 들어가 켜지는지, 늦게 온 사람과 나갔다 온 사람에게도 켜져 있는지, 등불 곁에서 나아지는지
const path=require('path'),ROOT=path.join(__dirname,'..'),fakenet=require('./fakenet');let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v?'':JSON.stringify(x)??'')};
(async()=>{const x=fakenet({}),a=x.add(ROOT,{name:'가'});await x.go(2);const b=x.add(ROOT,{r:'guard',name:'나'});await x.go(8);const W=[a,b];let keep=()=>{};
const each=w=>{w.run('me.inv=now()+9;0');keep(w)},go=s=>x.go(s,25,each),st=w=>w.run('[R.k,R.turn,emberIn(),emberLit(),R.go,lampRoom(),$("boss").hidden,$("goal").textContent,R.clear]'),lead=()=>x.W.find(w=>w.run('leads()'));
const seed=a.run("(()=>{const s=R.seed;let k=0;for(k=11;k<999;k++){R.seed=k;if(turnsOf(6,'walk').length===1&&turnsOf(6,'walk')[0]!=='chase')break}R.seed=s;return k})()");
const room=(k,d)=>{const q=`enterRoom([Math.max(R.ep,${++ep})+1,${seed},${d},'${k}',2,0,0,0],true)`;for(const w of x.W)w.run(q)};let ep=a.run('R.ep')+20;
room('walk',6);await go(3);ok('처음에는 꺼진 등불',x.W.every(w=>!w.run('emberIn()')&&w.run('lampRoom()')),x.W.map(st));
keep=w=>w.run('if(R.k==="walk"&&!R.turn){for(const q of alive())if(leads())q.mine=q.max;me.x=R.wx;me.y=ground(me.x);me.g=true}0');lead().run('R.wx=walkEnd()-90');
for(let i=0;i<90&&!lead().run('R.turn');i++)await x.go(.1,25,each);ok('다음 막으로 넘어가요',lead().run('R.turn')===1,st(lead()));keep=w=>w.run('for(const q of alive())if(leads()&&R.turn===1){q.next=1e9;q.x=200}me.x=walkEnd()-20;me.y=ground(me.x);0');
await go(.4);ok('바로 켜지지 않고 뛰어들어요',x.W.every(w=>w.run('emberIn()&&!emberLit()')),x.W.map(st));await go(1.6);ok('모두에게 켜져요',x.W.every(w=>w.run('emberLit()')),x.W.map(st));
ok('불씨 체력 막대와 목표가 사라져요',x.W.every(w=>w.run('$("boss").hidden')&&!/불씨 호위|길 끝/.test(w.run('$("goal").textContent'))),x.W.map(st));ok('적이 등불을 노리지 않아요',x.W.every(w=>!w.run('lampRoom()')));
for(const w of x.W)w.run('me.hp=40;0');await go(3);ok('곁에 서면 조금씩 나아요',x.W.every(w=>{const h=w.run('me.hp');return h>43&&h<60}),x.W.map(w=>w.run('me.hp')));
const c=x.add(ROOT,{r:'bard',name:'다'});await go(7);ok('늦게 온 사람에게도 켜져 있어요',c.run('R.k')==='walk'&&c.run('emberLit()')&&c.run('R.turn')===lead().run('R.turn'),st(c));ok('늦게 온 사람에게는 뛰어드는 모습을 다시 보이지 않아요',c.run('emberAt.lit===1&&now()-emberAt.t>8.9'));
const last=lead();x.leave(last);await go(9);ok('길잡이가 나가도 켜져 있어요',x.W.every(w=>w.run('R.k==="walk"&&emberLit()')),x.W.map(st));
const back=x.add(ROOT,{r:'herb',name:last.name});await go(8);ok('나갔다 와도 켜져 있어요',back.run('R.k==="walk"&&emberLit()'),st(back));
lead().run('win(now())');await go(2);ok('방을 깨도 켜진 채',x.W.every(w=>w.run('R.clear===1&&emberLit()')),x.W.map(st));
keep=()=>{};room('walk',14);await go(2);ok('다음에 만난 불씨는 다시 꺼진 등불부터',x.W.every(w=>!w.run('emberIn()||emberLit()')),x.W.map(st));lead().run('R.lamp=0;R.next=1e9');await go(1.5);ok('불씨가 꺼지면 등불은 켜지지 않아요',x.W.every(w=>w.run('R.clear===2&&!emberLit()')),x.W.map(st));
ok('오류 없음',[a,b,c,back].every(w=>!w.errs.length),[a,b,c,back].map(w=>w.errs.map(String).slice(0,2)));console.log(bad?bad+'개 고쳐야 해요':'모두 OK');process.exit(bad?1:0)})();
