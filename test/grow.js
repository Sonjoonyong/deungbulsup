// 자라는 모습: node grow.js [그림을 둘 폴더] [직업,직업]
// 지역마다 모습이 맞는지, 보스를 이긴 뒤 다 함께 바뀌는지, 다시 켜기와 이어하기와 늦게 온 친구에게도 맞는지. 폴더를 적으면 단계별 그림도 그려요(node --expose-gc)
const dir=process.argv[2],JL=(process.argv[3]||'guard,stone,hunter,shade,herb,bard').split(',');
const w=require('./stage')({art:dir?1:0,w:900,h:500});w.join({r:'guard'});let bad=0;
const ok=(n,v,want)=>{const a=JSON.stringify(v),b=JSON.stringify(want);if(a!==b)bad++;console.log(a===b?'OK':'FAIL',n,a===b?'':a+' (바람: '+b+')')};
const room=(d,k,o='')=>w.run(`enterRoom([R.ep+1,${o||77},${d},'${k}',2,0,0,1],true)`),look=()=>w.run('lookOf(me).n');
ok('긴 숲의 여덟 지역',w.run('[1,9,17,25,33,41,49,57].map(d=>lookN(d,0,77))'),[0,1,2,3,4,5,6,7]);
ok('지역 안에서는 그대로',w.run('[1,4,8].map(d=>lookN(d,0,77)).concat([57,60,64].map(d=>lookN(d,0,77)))'),[0,0,0,7,7,7]);
ok('오늘의 숲 세 지역',w.run('[1,9,17].map(d=>lookN(d,0,DAY0+today()))'),[0,4,7]);
ok('단계마다 무언가는 바뀜',w.run("LOOKS.slice(1).every((L,i)=>['l','c','w','h'].some(k=>L[k]>LOOKS[i][k]))"),true);
ok('그림이 빠짐없이 있음',w.run("Object.keys(JOBS).every(r=>GROWWEAR[r].length===3&&GROWARM[r].length===3&&GROWWEAR[r].every(q=>q.front&&q.body))"),true);
ok('큰 나무에서는 처음 모습',look(),0);
room(16,'boss');w.go(1);ok('보스를 이기기 전',look(),1);w.run('win(now(),1)');w.go(1);ok('이긴 바로 뒤에는 아직',look(),1);
w.go(1.2);ok('바뀌는 중',w.run('growing(me)>0&&growing(me)<1'),true);w.go(1.5);ok('다 바뀜',[look(),w.run('growing(me)')],[2,0]);
w.run("S.others.set('uz1',body(me.x,{u:'uz1',r:'bard',c:2,ep:R.ep,at:performance.now()}))");ok('친구도 같은 모습',w.run("lookOf(S.others.get('uz1')).n"),2);w.run("S.others.clear()");
room(17,'hunt');w.go(.3);ok('다음 지역으로 가도 그대로',look(),2);
room(17,'hunt');ok('다시 켜도 그대로',look(),2);
room(24,'boss');w.go(.5);w.run('win(now(),2)');w.go(4);ok('이기지 못하고 끝난 방은 그대로',look(),2);
w.run("enterRoom([R.ep+5,4242,45,'hunt',3,0,0,1],false)");ok('늦게 온 사람',look(),5);
w.run("enterRoom([R.ep+1,4242,45,'halt',3,0,0,1,'hunt'],true)");ok('모닥불에서 다시 모일 때',look(),5);
w.run("enterRoom([R.ep+1,77,60,'hunt',2,0,0,1],true);for(const q of mobs)q.x=me.x+1e4;foldOf(me)");w.go(.1);w.run("for(const q of mobs)q.x=me.x+60;foldOf(me)");w.go(.5);ok('적이 다가오면 장식을 접음',w.run("mobs.forEach(q=>q.x=me.x+60);foldOf(me)"),1);
w.run('win(now(),1)');w.go(.1);for(let i=0;i<30;i++){w.run('foldOf(me)');w.go(1/60)}ok('방을 깨면 다시 펼침',w.run('foldOf(me)'),0);
room(64,'boss');w.go(.5);w.run('win(now(),1)');w.go(2.2);ok('마지막 보스 뒤에는 연출이 없음',[look(),w.run('growing(me)')],[7,0]);
if(dir){const real=require(require('./need').path('@napi-rs/canvas')),S=2,cw=150,ch=150,C=real.createCanvas(8*cw*S,JL.length*ch*S),q=C.getContext('2d');q.fillStyle='#33525a';q.fillRect(0,0,C.width,C.height);w.win.__q=q;
  JL.forEach((r,y)=>{for(let n=0;n<8;n++){q.save();q.scale(S,S);q.translate((n+.5)*cw,(y+1)*ch-12);w.run(`hero(window.__q,{r:'${r}',c:${Math.max(0,['guard','stone','hunter','shade','herb','bard'].indexOf(r))},vx:0,vy:0,f:1,g:true,seed:1,gw:${n}},.5)`);q.restore()}});
  require('fs').mkdirSync(dir,{recursive:true});require('fs').writeFileSync(dir+'/grow.png',C.toBuffer('image/png'));console.log(dir+'/grow.png')}
if(w.errs.length){bad++;console.log('FAIL 오류',w.errs[0])}
console.log(bad?bad+'개 틀림':'모두 맞음');process.exit(bad?1:0);
