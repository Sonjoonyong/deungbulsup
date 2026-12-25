// 여럿 사이에서 나를 알아보는지: 같은 빛, 새로고침한 친구, 서는 자리, 머리 위 표시. node who.js (브라우저 없이 10초쯤)
const w=require('./stage')({art:0,w:844,h:390,touch:1}),run=w.run;let bad=0;const ok=(n,v,...a)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,...a)};
w.go(.2);w.join({r:'shade'});w.go(.3);run(`me.c=1;me.jt=1000;me.pid='pmine12';globalThis.__say=(u,o)=>{const p={...JSON.parse(JSON.stringify(core())),u,name:'친구',q:(globalThis.__q=(globalThis.__q||0)+1),pd:undefined,...o};return hear(p)};0`);
run(`__say('uaaa',{c:1,jt:2000,id:'pfriend1'});whoTick()`);ok('늦게 온 친구와 겹치면 내 색은 그대로',run('me.c')===1);
run(`__say('ubbb',{c:1,jt:500,id:'pfriend2'});whoTick()`);const c=run('me.c');ok('먼저 온 친구와 겹치면 내 색이 바뀌어요',c!==1,c);ok('산호빛은 마지막에 골라요',c!==2);
run(`whoTick()`);ok('한 번만 바뀌어요',run('me.c')===c);
run(`me.c=3;__say('uold',{c:0});S.others.get('uold').c=3;delete S.others.get('uold').raw;S.others.get('uold').jt=0;whoTick()`);ok('때를 모르는 친구는 먼저 온 것으로 봐요',run('me.c')!==3);
run(`S.others.clear();__say('uone',{c:4,jt:1500,id:'pfriend1',r:'bard'});S.others.get('uone').at-=2000;__say('utwo',{c:4,jt:3000,id:'pfriend1',r:'bard'});whoTick()`);ok('새로고침한 친구의 옛 모습은 바로 치워요',run(`[...S.others.keys()].join()`)==='utwo');
run(`__say('ume',{c:5,jt:10,id:'pmine12'});S.others.get('ume').at-=2000;whoTick()`);ok('내 옛 모습도 치워요',!run(`S.others.has('ume')`));
run(`__say('uoth',{c:5,jt:10,id:'pfriend3'});S.others.get('uoth').at-=2000;whoTick()`);ok('다른 사람은 잠깐 끊겨도 그대로',run(`S.others.has('uoth')`));
run(`for(const o of S.others.values()){o.at=Infinity;o.ep=R.ep}`);const s=run('standAt()');ok('서는 자리는 사람마다 달라요',s>=0&&s<3,s);
const A=run(`core().jt+'/'+core().id`);ok('들어온 때를 함께 알려요',A==='1000/pmine12',A);
/* 방에 들어가면, 다시 일어나면, 순간이동하면 한 번 반짝 */
run(`enterRoom([R.ep+1,77,2,'hunt',1,0,0],true);ME1.at=-9;draw(now(),1/60)`);ok('방에 들어가면 반짝',run('now()-ME1.at')<.2);w.go(2);
run(`me.x+=400;me.y=ground(me.x);draw(now(),1/60)`);ok('순간이동하면 반짝',run('now()-ME1.at')<.2);w.go(2);run(`draw(now(),1/60);me.down=1;draw(now(),1/60);me.down=0;draw(now(),1/60)`);ok('일어나면 반짝',run('now()-ME1.at')<.2);
for(let c=0;c<6;c++){const h=run(`me.c=${c};myHue()`),[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));if(r>230&&g<190&&b<190)ok('붉은 고리 없음',false,h)}ok('고리에 붉은색이 없어요',true);
if(w.errs.length)ok('오류 없음',false,String(w.errs[0]?.stack||w.errs[0]).slice(0,400));console.log(bad?bad+'개 고쳐야 해요':'모두 OK');process.exit(bad?1:0);
