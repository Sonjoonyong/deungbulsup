// 함께 키우는 큰 등불: 브라우저 없이 여섯 창을 이어서 봐요. node lamp.js
// 불씨가 모두에게 같은지, 투표(많은 쪽, 갈림, 아무도 안 고름, 한 명이 나감, 길잡이가 나감), 늦게 온 사람, 저장, 힘 열여섯 가지가 켜지는지
const stage=require('./stage');let bad=0,seedN=5;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v||x===undefined?'':JSON.stringify(x))};
const rnd=()=>(seedN=(seedN*16807)%2147483647)/2147483647,ROLE=['guard','stone','hunter','shade','herb','bard'];
let now=5000;const Q=[],W=[];
function add(store){const i=W.length,w=stage({random:rnd,t0:now,store});W.push(w);w.join({r:ROLE[i%6],name:'P'+i,c:i%6});w.on=true;w.hear=w.run(`((i,send)=>{draw=drawTitle=()=>{};warmTick=()=>{};save.n.run=1;save.n.t_pro=save.n.t_end=1;NET.kind='test';NET.put=()=>send(i,JSON.stringify(mine(true)));return s=>hear(JSON.parse(s))})`)(i,(i,s)=>Q.push([now+50,i,s]));return w}
function go(s){for(let k=s*40;k>0;k--){now+=25;while(Q.length&&Q[0][0]<=now){const[,i,m]=Q.shift();if(W[i].on)W.forEach((w,j)=>j!==i&&w.on&&w.hear(m))}for(const w of W)if(w.on)w.step(25)}}
const live=()=>W.filter(w=>w.on),each=s=>live().map(w=>w.run(s)),same=s=>new Set(each(`JSON.stringify(${s})`)).size===1,lead=()=>live().find(w=>w.run('leads()')),TLS='[TL.ep,TL.e+bitsIn(TL.mask),TL.p,TL.fed]';
/* 방으로 가서, 적이 우리를 못 때리게 */
const room=(k,d,s=777)=>{lead().run(`{R.d=${d-1};R.seed=${s};enterRoom([R.ep+1,${s},${d},'${k}',${live().length},0,0,1],true)}`);go(2);each('for(const e of mineL())e.inv=now()+9999;me.picks=0;me.offer=null;me.deals=null;me.vr={1:0,2:0};askBless()')};
const calm=()=>each('me.picks=0;me.offer=null;me.deals=null;me.vr={1:0,2:0};askBless()'),win=()=>{lead().run('win(now())');go(1.4);calm()};
const vote=(...L)=>L.forEach((v,i)=>v!==null&&live()[i].run(`castVote(${v})`));
const setAll=(p,e=0,fed=0)=>each(`TL.p=${JSON.stringify(p)};TL.e=${e};TL.fed=${fed}`);

for(let i=0;i<6;i++)add();go(5);lead().run("goRoom('hunt')");go(3);
/* 불씨 */
room('hunt',2);ok('불씨를 가진 적이 모두에게 같음',same('TL.slots')&&W[0].run('TL.slots.length')===3,each('TL.slots'));
each('for(const q of mobs.filter(hasBlue).slice(0,2))fall(q)');go(.3);ok('쓰러지면 불씨가 나옴',each('blues.length').every(n=>n===2),each('blues.length'));
W[3].run('me.x=blues[0].x;me.y=ground(me.x);me.vx=0');go(.6);ok('한 명이 주우면 모두의 것',each('blueN()').every(n=>n===1),each('blueN()'));go(10);ok('9초 뒤에 꺼짐',each('blues.length').every(n=>!n)&&each('blueN()').every(n=>n===1),each('[blues.length,blueN()]'));
ok('싸우는 중에 저장하면 이 방의 것은 빼고 적음',W[0].run("RUNKEEP.lamp.get()[0]")===0);
each('for(const q of mobs.filter(hasBlue))fall(q)');win();go(2);ok('방을 깨면 남은 불씨가 날아옴',each('blueN()').every(n=>n===2),each('blueN()'));ok('깬 뒤에 저장하면 모두 적음',W[0].run("RUNKEEP.lamp.get()[0]")===2);
room('hunt',3);ok('다음 방으로 이어짐',same(TLS)&&W[0].run('blueN()')===2,each(TLS));
/* 투표 */
each('TL.e=12');room('rest',7);go(1);calm();go(1);ok('쉼터에서 투표가 열림',each('voteDue()&&!!TL.woke').every(Boolean)&&each("$('bless').hidden").every(v=>!v),each("[voteDue(),TL.woke,$('bless').hidden]"));
vote(0,0,0,1,1,null);go(1);ok('한 명이 안 골랐으면 기다림',each('TL.fed').every(v=>!v));ok('서로의 표가 보임',each('countVotes()').every(v=>v.join()==='3,2,0,0'),each('countVotes()'));
vote(null,null,null,null,null,3);go(3);ok('표가 많은 쪽이 자람',same(TLS)&&W[0].run('TL.p.join()')==='12,0,0,0'&&W[0].run('blueN()')===0,each(TLS));ok('힘이 모두에게 켜짐',each('flameLv(0)').every(v=>v===1));ok('한 번만 넣음',each('voteDue()').every(v=>!v));
room('rest',15);setAll([12,0,0,0],10,7);go(1);calm();vote(0,0,0,1,1,1);go(3);ok('표가 갈리면 덜 자란 쪽',same(TLS)&&W[0].run('TL.p.join()')==='12,10,0,0',each(TLS));
room('rest',23);setAll([12,10,0,0],9,15);go(1);calm();go(43);ok('아무도 안 고르면 기다렸다가',each('TL.fed').every(v=>v===15),each('TL.fed'));go(5);ok('등불이 고름',same(TLS)&&W[0].run('TL.fed')===23&&W[0].run('TL.p[2]+TL.p[3]')===9,each(TLS));
room('rest',31);setAll([12,10,9,0],8,23);go(1);calm();vote(3,3,null,3,3,3);go(1);W[2].on=false;go(6);ok('안 고른 사람이 나가면 바로 정해짐',same(TLS)&&live()[0].run('TL.p.join()')==='12,10,9,8',each(TLS));
room('rest',39);setAll([12,10,9,8],8,31);go(1);calm();vote(1,1,null,1,1);go(1);lead().on=false;go(24);ok('투표 중에 길잡이가 나가도 하나로 정해짐',same(TLS)&&live()[0].run('TL.fed')===39,each(TLS));
room('hunt',47-8+0);setAll([12,18,9,8],7,39);{const w=add();w.run('0');go(6);ok('늦게 온 사람도 같은 등불',w.run('R.seed')===777&&same(TLS),each(TLS));calm()}
/* 싸우는 7번째 방 */
room('wave',47);ok('싸우는 7번째 방은 불씨 다섯',live()[0].run('TL.slots.length')===5);win();go(3);ok('싸운 뒤에도 투표가 열림',each('voteDue()&&!!TL.woke').every(Boolean),each('[voteDue(),TL.woke,R.clear]'));vote(0,0,0,0,0);go(3);ok('싸운 방에서도 자람',live()[0].run('TL.p[0]')===19&&same(TLS),each(TLS));
/* 되돌리기: 저장한 값으로 돌아가면 그대로 */
{const w=live()[0],v=w.run('JSON.stringify(RUNKEEP.lamp.get())');w.run('RUNKEEP.lamp.set(RUNKEEP.lamp.clean(undefined))');const z=w.run('TL.p.join()');w.run(`RUNKEEP.lamp.set(RUNKEEP.lamp.clean(${v}))`);ok('새 판은 비우고, 저장은 그대로 되살림',z==='0,0,0,0'&&w.run('JSON.stringify([TL.e,...TL.p,TL.fed])')===v,[z,v]);ok('깨진 저장도 열림',w.run("JSON.stringify([RUNKEEP.lamp.clean('x'),RUNKEEP.lamp.clean([1,2]),RUNKEEP.lamp.clean(['a',-5,1e9,null,2.7,3])])")==='[[0,0,0,0,0,0],[0,0,0,0,0,0],[0,0,999,0,2,3]]')}
/* 모두 쓰러져 체크포인트로 돌아가기 */
{setAll([19,18,9,8],5,47);each('S.ask=null');room('hunt',52+1);calm();ok('체크포인트가 켜짐',live()[0].run('S.cp?.d')===53,live()[0].run('JSON.stringify([S.cp?.d,S.ask,R.d,R.k,me.in])'));each('for(const q of mobs.filter(hasBlue))fall(q)');win();go(3);ok('체크포인트 방에서 셋을 더 모음',each('blueN()').every(n=>n===8),each('blueN()'));lead().run("goRoom('hunt')");go(2);const was=live()[0].run('[R.d,blueN()].join()');go(5);each('for(const e of mineL()){e.inv=0;e.hp=0;e.down=60;e.spare=false}');go(4);ok('돌아가면 불씨도 그때로',was==='54,8'&&each('[R.d,blueN(),TL.p.join()].join(" ")').every(v=>v==='53 5 19,18,9,8'),[was,each('[R.d,blueN(),TL.p.join()].join(" ")')])}
/* 힘 */
room('chief',44);setAll([120,120,120,120],0,39);go(.2);ok('다 자란 힘',same('[duoK(),teamUlt(),duetGap(),duetSpan(),lampHeal(),flameLv(2)]')&&live()[0].run('[duoK(),duetGap(),duetSpan(),flameLv(2)].join()')==='1.25,26,8,5');
const hurtAll='for(const e of mineL()){e.inv=0;e.sh=0}';
{const w=live()[1];w.run('me.x=600;me.inv=0;me.sh=0;me.hp=maxHp(me)*.25');go(.4);ok('위험해지면 모두 회복',each('TL.used&1').every(Boolean)&&w.run('me.hp/maxHp(me)')>.4,each('TL.used'));}
{const w=live()[1];w.run('me.inv=0;me.sh=0;me.hp=1;hurt(me,999)');go(.3);ok('쓰러질 때 감싸 줌',!w.run('me.down')&&each('TL.saves').every(v=>v===1),each('TL.saves'));for(let i=0;i<2;i++){w.run('me.inv=0;me.sh=0;me.hp=1;hurt(me,999)');go(.3)}ok('세 번까지',each('TL.saves').every(v=>v===3)&&!w.run('me.down'));w.run('me.inv=0;me.sh=0;me.hp=1;me.x=300;hurt(me,999)');ok('네 번째에는 쓰러짐',w.run('!!me.down'));live()[2].run('me.x=1500;me.inv=0;me.sh=0;me.hp=1;hurt(me,999)');go(.5);ok('둘이 쓰러지면 모두 일어남',each('me.down?1:0').every(v=>!v)&&each('TL.used&2').every(Boolean),each('[me.down,TL.used]'))}
each('me.x=900;me.y=ground(900);me.sh=0;me.inv=0');go(.2);live()[0].run('me.rollAt=now();me.rollOk=0;justDodge(me,20,null)');go(.3);ok('딱 맞게 피하면 곁의 모두가 보호막',each('me.sh').every(v=>v>=12),each('me.sh'));
{room('hunt',46);each('me.inv=now()+9999');go(16);let on=0;for(let i=0;i<20;i++){go(1);if(live()[0].run('surge()'))on++}ok('20초마다 5초 타오름',on>=4&&on<=6,on)}
room('hunt',45);each('me.x=900;me.y=ground(900);for(const q of mobs)q.x=q.id<3?960:2200');go(.2);each(`{const q=mobs[0];wound(foes().find(z=>z.d===q),5,me)}`);go(.2);each('TL.d0=tally.dmg;fall(mobs[0])');go(.4);ok('함께 때린 적이 쓰러지면 빛이 터짐',each('tally.dmg-TL.d0').every(v=>v>0),each('tally.dmg-TL.d0'));
/* 혼자 */
{const s=stage({random:rnd});s.join({r:'hunter'});s.run("goRoom('hunt')");s.go(3);s.run('{R.d=6;enterRoom([R.ep+1,55,7,"rest",1,0,0,1],true)}');s.go(1);s.run('TL.e=9;me.picks=0;me.deals=null;me.vr={1:0,2:0};askBless()');s.go(1);const open=s.run('voteOpen()');s.run('takeBless(3)');s.go(2);ok('혼자면 고르는 대로 바로',open&&s.run('TL.p.join()')==='0,0,0,9',s.run('[TL.p.join(),voteOpen(),voteDue()].join()'));s.go(3);ok('오류 없음(혼자)',!s.errs.length)}
ok('오류 없음',W.every(w=>!w.errs.length),W.flatMap(w=>w.errs.map(e=>e.stack||String(e))).slice(0,2));
console.log(bad?`FAIL ${bad}개`:'모두 OK');process.exit(bad?1:0);
