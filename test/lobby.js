// 대기방: 모이기, 준비, 시작, 내보내기, 방장 넘겨받기, 새로고침, 이어하기. 브라우저 없이: node lobby.js [무엇,무엇]. 이름마다 따로 한꺼번에 돌리면 빨라요
// 흉내 낸 PeerJS와 MQTT(long.js의 wires)로 진짜 net-link.js를 이어요. LOG=1이면 화면 글자까지, OLD=폴더면 '섞임'에서 그 폴더의 게임을 옛 화면으로 써요
const {wires,FAKE,gameCode}=require('./long.js'),stage=require('./stage'),fs=require('fs'),path=require('path'),E=process.env;
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const JOB=['guard','hunter','herb','shade','bard','stone'];let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'  OK  ':'  FAIL',n,v?'':JSON.stringify(x)??'')};
let CODE='';const code=()=>CODE||=FAKE+gameCode();
const box=()=>{const o={};Object.defineProperty(o,'removeItem',{value:k=>{delete o[k]},enumerable:false});return o};
function world(seed=1,{far=[],deaf=[]}={}){
  const net=wires(rngOf(seed),60),rnd=rngOf(seed+7),W=[],errs=[];let now=0,todo=[];net.bad=(a,b)=>far.includes(a.i)||far.includes(b.i);
  const x={net,W,errs,get now(){return now},
    /* 창 하나. 다시 열면 저장(store)과 창의 기억(session)이 남아요 */
    open(i,{hash,old,solo}={}){const was=W[i],c=W[i]={i,errs:[],cut:0,frozen:0,store:was?.store||{},session:was?.session||box(),hash:hash??was?.hash??'#abcde'};
      net.inside(c,()=>{const W0={__lobby:1,Peer:net.peerFor(c),mqtt:deaf.includes(i)?{connect:()=>({on(){},subscribe(){},publish(){},end(){},reconnect(){}})}:net.mqttFor(c)},w=c.w=(old?require(path.resolve(E.OLD,'test/stage.js')):stage)({code:old||code(),random:rngOf(seed*31+i+now),store:c.store,session:c.session,hash:c.hash,win:W0,date:1798200000000+(x.skip||0),t0:5000+now});
        if(old)Object.assign(w.win,W0);c.$=k=>w.doc.getElementById(k);w.run('draw=drawTitle=()=>{};warmTick=()=>{};window.__notale=1;save.n.run=2;save.n.t_pro=save.n.t_end=1')});return c},
    /* 모험 준비에서 방으로. how: make=방 만들기, join=코드로, cont=이어하기 */
    go(i,how='join',o={}){const c=W[i]?.w&&!o.fresh?W[i]:x.open(i,{hash:how==='make'?'':undefined,...o});net.inside(c,()=>{const{$}=c;if(!$('opening').hidden)$('skip').click();if(how==='cont'){($('cont').hidden?$('cont2'):$('cont')).click();return}if($('start').hidden)$('play').click();c.w.doc.querySelector(`[data-r=${o.r||JOB[i]}]`).click();$('name').value=o.name||'P'+i;if(how==='make')$('code').value='';else $('code').value=o.code||'abcde';$('card').requestSubmit()});return c},
    in:(i,s)=>net.inside(W[i],()=>W[i].w.run(s)),press:(i,id)=>net.inside(W[i],()=>W[i].$(id).click()),all:s=>W.map((c,i)=>c&&!c.frozen?x.in(i,s):null),
    reload(i,gap=900){const c=W[i];net.inside(c,()=>c.w.key('','pagehide'));c.hash=c.w.env.location.hash;net.kill(c);const keep=c;W[i]=null;todo.push([now+gap,()=>{W[i]=keep;x.open(i)}])},
    close(i,soft=1){const c=W[i];if(soft)net.inside(c,()=>c.w.key('','pagehide'));soft?net.kill(c):net.vanish(c);W[i]=null},
    async run(s){for(const e=now+s*1000;now<e;){now+=25;net.run(now);for(const q of todo.splice(0))q[0]<=now?q[1]():todo.push(q);for(let i=0;i<W.length;i++){const c=W[i];if(!c||c.frozen)continue;net.inside(c,()=>c.w.step(25));if(c.w.win.reloaded)x.reload(i,700)}if(now%500===0)await null;for(const c of W)if(c){errs.push(...c.w.errs.splice(0).map(e=>e.stack||e),...c.errs.splice(0))}}},
    seats:i=>x.in(i,"LOB.on?lobRow.filter(q=>!/empty/.test(q.e.className)).map(q=>q.n.textContent+'='+q.s.textContent):null"),own:i=>x.in(i,"LOB.on?(lobMine()?'나':LOB.ppl.get(LOB.own?.[1])?.name||'?'):''"),line:i=>x.in(i,"[$('lobW').textContent,$('lobR').textContent,$('lobN').textContent,$('lobY').textContent+($('lobY').disabled?'(꺼짐)':'')]"),
    where:i=>x.in(i,"[me.in,R.k,R.d,R.seed,R.n,allies().length]"),see:()=>W.map((c,i)=>c?JSON.stringify(x.seats(i)):'-')};return x}
const T={
async 여섯(){const x=world(3);x.go(0,'make');await x.run(2);const h=x.W[0].w.env.location.hash;ok('방을 만들면 코드가 생기고 바로 방장',/^#[a-z0-9]{5}$/.test(h)&&x.own(0)==='나',[h,x.own(0)]);ok('혼자면 시작이 꺼지고 까닭이 보여요',/꺼짐/.test(x.line(0)[3])&&/친구를 기다리는/.test(x.line(0)[0])&&!x.W[0].$('lobA').hidden,x.line(0));
  for(let i=1;i<6;i++){x.go(i,'join',{hash:h,code:h.slice(1)});await x.run(1.3)}await x.run(6);if(E.LOG)console.log(x.see().join('\n'),x.line(0));
  ok('여섯 자리가 모두에게 같아요',new Set(x.see().map(s=>s.replace(/ · 나/g,''))).size===1&&x.seats(0).length===6,x.see());ok('방장은 처음 만든 사람',[1,2,3,4,5].every(i=>x.own(i)==='P0'),x.W.map((_,i)=>x.own(i)));
  ok('빛 색이 겹치지 않아요',new Set(x.all('me.c')).size===6,x.all('me.c'));
  for(const i of[1,2,3,4])x.press(i,'lobY');await x.run(1.5);ok('한 명이 준비 안 했으면 까닭에 이름이 보여요',/P5$/.test(x.line(0)[0])&&/꺼짐/.test(x.line(0)[3]),x.line(0));x.press(0,'lobY');await x.run(.5);ok('꺼진 시작은 눌러도 안 돼요',x.all('LOB.on').every(v=>v===1),x.all('LOB.on'));
  x.press(5,'lobY');await x.run(1.5);ok('모두 준비하면 시작이 켜져요',x.line(0)[0]==='모두 준비했습니다'&&!/꺼짐/.test(x.line(0)[3]),x.line(0));
  const t=x.now;x.press(0,'lobY');let all=0;for(let k=0;k<40&&!all;k++){await x.run(.1);all=x.all("me.in&&R.d===1&&R.k==='hunt'").every(Boolean)?x.now-t:0}ok(`모두 첫 방으로 (${all/1000}초)`,all&&all<2500,x.W.map((_,i)=>x.where(i)));await x.run(4);const w=x.W.map((_,i)=>x.where(i));
  ok('여섯 명 방이고 서로 보여요',new Set(w.map(q=>q[3])).size===1&&w.every(q=>q[4]===6&&q[5]===5),w);return x},
async 준비풀림(){const x=world(5);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash;for(const i of[1,2])x.go(i,'join',{hash:h,code:h.slice(1)});await x.run(7);for(const i of[1,2])x.press(i,'lobY');await x.run(1.5);ok('준비됨',x.line(0)[0]==='모두 준비했습니다',x.line(0));
  x.in(1,"[...$('lobJ').children].find(b=>b.dataset.r==='stone').click()");await x.run(1.5);ok('직업을 바꾸면 준비가 풀리고 모두에게 보여요',/P1$/.test(x.line(0)[0])&&x.in(2,"[...LOB.ppl.values()].some(e=>e.name==='P1'&&e.job==='stone')"),[x.line(0),x.see()]);
  x.press(1,'lobY');await x.run(1);x.in(1,"[...$('lobK').children].find(b=>!b.disabled&&b.getAttribute('aria-pressed')!=='true').click()");await x.run(1);ok('빛 색을 바꿔도 풀려요',/P1$/.test(x.line(0)[0]),x.line(0));
  x.in(1,"for(const e of LOB.ppl.values())$('lobK').children[e.c].click()");ok('남의 빛은 고를 수 없어요',new Set(x.all('me.c')).size===3,x.all('me.c'));
  x.press(1,'lobY');await x.run(1);x.in(0,"lobChoose('day')");await x.run(1.5);ok('방장이 모험을 바꾸면 모두 다시 준비',/P1, P2|P2, P1/.test(x.line(0)[0])&&/오늘의 숲/.test(x.in(1,"$('lobP').textContent")),[x.line(0),x.in(1,"$('lobP').textContent")]);
  for(const i of[1,2])x.press(i,'lobY');await x.run(1.5);x.press(0,'lobY');await x.run(3);ok('오늘의 숲으로 함께',x.all('me.in&&!!dayOf(R.seed)&&R.d===1').every(Boolean),x.W.map((_,i)=>x.where(i)));return x},
async 방장나감(){const x=world(7);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash,j=i=>x.go(i,'join',{hash:h,code:h.slice(1)});for(const i of[1,2,3]){j(i);await x.run(1.5)}await x.run(5);
  x.press(0,'lobX');await x.run(3);ok('나가기를 누르면 바로 다음 사람이 방장',x.own(1)==='나'&&x.own(2)==='P1'&&x.own(3)==='P1',[1,2,3].map(x.own));ok('모두에게 알려요',/P0님이 나갔|방장이/.test([1,2,3].map(i=>x.in(i,'LOB.note')).join()),[1,2,3].map(i=>x.in(i,'LOB.note')));ok('나간 사람은 모험 준비로',x.in(0,"!LOB.on&&!$('card').hidden&&!$('start').hidden"));
  x.close(1,0);await x.run(16);ok('말없이 사라져도 넘겨받아요',x.own(2)==='나'&&x.own(3)==='P2'&&x.seats(3).length===2,[x.own(2),x.own(3),x.seats(3)]);
  await x.run(12);j(4);await x.run(14);x.press(3,'lobY');x.press(4,'lobY');await x.run(2);x.press(2,'lobY');await x.run(4);ok('넘겨받은 방장이 시작해요',[2,3,4].every(i=>x.where(i)[2]===1&&x.where(i)[5]===2),[2,3,4].map(x.where));return x},
async 내보내기(){const x=world(9);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash,j=(i,o)=>x.go(i,'join',{hash:h,code:h.slice(1),...o});for(const i of[1,2,3])j(i);await x.run(8);
  const s=x.in(2,'LOB.seat');x.in(1,`lobKick('${s}')`);x.in(1,`LOB.ban.set('${s}',1e12);lobPoke()`);await x.run(2);ok('방장이 아니면 못 내보내요',x.seats(0).length===4&&x.seats(3).length===4,x.seats(0));x.in(1,'LOB.ban.clear()');
  const row=x.in(0,`lobRow.findIndex(q=>q.e.dataset.s==='${s}')`);x.in(0,`lobRow[${row}].x.click()`);ok('한 번 확인해요',x.in(0,`!lobRow[${row}].a.hidden&&/P2님을 내보낼까요/.test(lobRow[${row}].q.textContent)`)&&x.seats(0).length===4);x.in(0,`lobRow[${row}].a.querySelector('button').click()`);await x.run(4);
  ok('나간 뒤 세 자리',[0,1,3].every(i=>x.seats(i).length===3),x.see());ok('내보내진 사람은 모험 준비로 돌아가고 까닭을 봐요',x.in(2,"!LOB.on&&/방장이 내보냈습니다/.test($('lobSay').textContent)"),x.in(2,"$('lobSay').textContent"));
  j(2);await x.run(4);ok('바로 다시 못 들어와요',x.in(2,"!LOB.on&&/분 뒤에/.test($('lobSay').textContent)")&&x.seats(0).length===3,[x.in(2,"$('lobSay').textContent"),x.seats(0)]);
  /* 저장을 지우고 새 창으로 와도 자리 이름표나 기기 이름표 하나만 맞으면 막혀요 */
  const d=x.W[2].store.dbs_dev;x.W[2].session=box();delete x.W[2].store.dbs_out;x.open(2,{hash:h});x.W[2].store.dbs_dev=d;j(2);await x.run(8);ok('막는 기억을 지워도 방에서 안 받아요',x.seats(0).length===3&&x.seats(1).length===3,[x.seats(0),x.seats(1)]);
  for(const i of[1,3])x.press(i,'lobY');await x.run(1.5);x.press(0,'lobY');await x.run(4);ok('남은 셋이 시작해요',[0,1,3].every(i=>x.where(i)[2]===1&&x.where(i)[4]===3),[0,1,3].map(x.where));return x},
async 시작순간(){const x=world(11);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash,j=i=>x.go(i,'join',{hash:h,code:h.slice(1)});j(1);j(2);await x.run(8);for(const i of[1,2])x.press(i,'lobY');await x.run(1.5);
  j(3);await x.run(.5);x.press(0,'lobY');await x.run(.2);j(4);await x.run(12);ok('시작하는 순간에 온 사람도 같은 방으로',[0,1,2,3,4].every(i=>x.where(i)[0]&&x.where(i)[2]===1&&x.where(i)[3]===x.where(0)[3]&&x.where(i)[5]===4),x.W.map((_,i)=>x.where(i)));
  j(5);await x.run(12);ok('시작한 뒤 처음 온 친구는 대기방 없이 바로',x.where(5)[0]&&x.where(5)[5]===5,x.where(5));return x},
async 새로고침(){const x=world(13);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash,j=i=>x.go(i,'join',{hash:h,code:h.slice(1)});for(const i of[1,2,3])j(i);await x.run(8);for(const i of[1,2,3])x.press(i,'lobY');await x.run(1);
  x.reload(0);await x.run(12);ok('방장이 새로고침해도 방장이고 자리도 그대로',x.own(0)==='나'&&[1,2,3].every(i=>x.own(i)==='P0')&&[0,1,2,3].every(i=>x.seats(i)?.length===4),[x.W.map((_,i)=>x.own(i)),x.see()]);
  x.reload(2);await x.run(8);ok('친구가 새로고침하면 같은 자리로, 준비는 다시',x.seats(0).length===4&&/P2$/.test(x.line(0)[0]),[x.seats(0),x.line(0)]);
  for(const i of[0,1,2,3])x.reload(i,500+i*700);await x.run(20);ok('넷이 한꺼번에 새로고침해도 다시 모여요',[0,1,2,3].every(i=>x.seats(i)?.length===4)&&new Set([0,1,2,3].map(i=>x.in(i,'LOB.own[1]'))).size===1,[x.see(),x.W.map((_,i)=>x.own(i))]);
  const o=[0,1,2,3].find(i=>x.own(i)==='나');for(const i of[0,1,2,3])if(i!==o&&x.in(i,'LOB.rd!==LOB.seq'))x.press(i,'lobY');await x.run(2);x.press(o,'lobY');await x.run(4);ok('그다음 시작도 돼요',[0,1,2,3].every(i=>x.where(i)[2]===1),x.W.map((_,i)=>x.where(i)));
  x.all("me.inv=now()+9999");for(const i of[0,1,2,3]){x.reload(i,600+i*400)}await x.run(3);for(const i of[0,1,2,3])x.go(i,'cont');await x.run(16);ok('하던 판에서 한꺼번에 새로고침하면 대기방 없이 바로 돌아와요',[0,1,2,3].every(i=>x.where(i)[0]&&!x.in(i,'LOB.on')&&x.where(i)[5]===3),x.W.map((_,i)=>[x.where(i),x.in(i,'LOB.on')]));
  x.reload(1);await x.run(3);x.go(1,'cont');await x.run(6);ok('혼자 새로고침해도 바로',x.where(1)[0]&&x.where(1)[5]===3,x.where(1));return x},
};
/* 이어하기는 저장을 들고 다른 날 다시 열어야 해서 따로 짜요 */
T.이어하기=async()=>{const x=world(17),keep=[];x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash,j=i=>x.go(i,'join',{hash:h,code:h.slice(1)});for(const i of[1,2])j(i);await x.run(8);for(const i of[1,2])x.press(i,'lobY');await x.run(1.5);x.press(0,'lobY');await x.run(3);
  x.all('me.inv=now()+9999');const lead=()=>[0,1,2].find(i=>x.W[i]&&x.in(i,'leads()'));x.in(lead(),"enterRoom([R.ep+5,R.seed,11,'hunt',3,0,0,9],true)");await x.run(4);const seed=x.where(0)[3];
  const off=i=>{x.in(i,'stash()');keep[i]=x.W[i].store;x.close(i)};off(2);await x.run(10);x.in(lead(),"enterRoom([R.ep+1,R.seed,13,'hunt',2,0,0,9],true)");await x.run(4);off(0);off(1);await x.run(80);x.skip=864e5;
  const back=i=>{x.W[i]={store:keep[i],session:box(),hash:h};x.open(i);x.go(i,'cont')};
  back(2);await x.run(14);ok('다른 날 이어하기는 대기방으로',!!x.in(2,'LOB.on')&&x.own(2)==='나',[x.in(2,'LOB.on'),x.where(2)]);ok('어느 방까지 갔는지 보여요',/이어하기 · 버섯 골짜기 3번째 방/.test(x.in(2,"$('lobP').textContent")),x.in(2,"$('lobP').textContent"));
  back(1);await x.run(8);ok('더 멀리 간 친구의 저장으로 바뀌어 보여요',/버섯 골짜기 5번째 방/.test(x.in(2,"$('lobP').textContent"))&&x.seats(2).length===2,[x.in(2,"$('lobP').textContent"),x.seats(2)]);
  back(0);await x.run(8);for(const i of[0,1])x.press(i,'lobY');await x.run(2);if(E.LOG)console.log(x.see(),x.line(2));x.press(2,'lobY');await x.run(6);
  ok('셋이 저장된 곳에서 이어져요',[0,1,2].every(i=>{const w=x.where(i);return w[0]&&w[2]===13&&w[3]===seed&&w[5]===2}),[0,1,2].map(x.where));
  /* 새로 시작을 고르면 하던 판은 남아요 */
  for(const i of[0,1,2]){keep[i]=x.W[i].store;x.in(i,'stash()');x.close(i)}await x.run(80);x.skip=2*864e5;back(0);await x.run(14);back(1);await x.run(8);const o=x.own(0)==='나'?0:1,p=1-o;x.press(p,'lobY');await x.run(1);x.in(o,"lobChoose('new')");await x.run(1.5);ok('새로 시작으로 바꾸면 준비가 풀려요',/꺼짐/.test(x.line(o)[3]),x.line(o));x.press(p,'lobY');await x.run(1.5);x.press(o,'lobY');await x.run(4);
  ok('둘이 첫 방부터, 하던 모험은 저장에 남아요',[0,1].every(i=>x.where(i)[2]===1&&x.where(i)[3]!==seed&&x.in(i,`!!savedOf(${seed})`)),[0,1].map(x.where));return x};
T.우회로=async()=>{for(const[n,o]of[['한 사람은 직접 연결이 막힘',{far:[2]}],['막힌 사람이 방장',{far:[0]}],['직접 막힌 사람과 우회로 막힌 사람',{far:[2],deaf:[1]}]]){const x=world(19,o);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash;for(const i of[1,2,3]){x.go(i,'join',{hash:h,code:h.slice(1)});await x.run(1)}await x.run(25);
  ok(n+': 넷 모두 보여요',[0,1,2,3].every(i=>x.seats(i)?.length===4),x.see());ok(n+': 방장이 하나',new Set([0,1,2,3].map(i=>x.in(i,'LOB.own?.[1]'))).size===1,x.W.map((_,i)=>x.own(i)));const o2=[0,1,2,3].find(i=>x.own(i)==='나')??0;for(const i of[0,1,2,3])if(i!==o2)x.press(i,'lobY');await x.run(4);ok(n+': 준비가 닿아요',x.line(o2)[0]==='모두 준비했습니다',x.line(o2));x.press(o2,'lobY');await x.run(8);ok(n+': 함께 시작',[0,1,2,3].every(i=>x.where(i)[2]===1&&x.where(i)[4]===4),x.W.map((_,i)=>x.where(i)));errs(x)}};
T.꽉참=async()=>{const x=world(23);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash;for(let i=1;i<7;i++){x.go(i,'join',{hash:h,code:h.slice(1),r:JOB[i%6]});await x.run(2)}await x.run(16);ok('일곱째는 자리가 없다고 듣고 돌아가요',x.in(6,"!LOB.on&&/빈 자리가 없습니다/.test($('lobSay').textContent)")&&[0,1,2,3,4,5].every(i=>x.seats(i)?.length===6),[x.in(6,"$('lobSay').textContent"),x.see()]);return x};
T.조용함=async()=>{const x=world(29);let n=0,by=0;x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash;for(let i=1;i<6;i++){x.go(i,'join',{hash:h,code:h.slice(1)});await x.run(1.3)}await x.run(8);wires.bytes=0;x.all('window.__f=0;{const f=drawTitle;drawTitle=t=>{window.__f++;f(t)}}');const d0=x.all('window.__f');await x.run(20);const kb=wires.bytes/1024/20;ok(`여섯이 주고받는 양 ${kb.toFixed(1)}KB/초(모두 합쳐), 그 사이 배경 그리기 ${Math.max(...x.all('window.__f'))}번`,kb<20&&Math.max(...x.all('window.__f'))<=1,kb);
  /* 화면을 끄고 카톡에 다녀온 방장 */
  x.in(0,'document.hidden=true');x.net.inside(x.W[0],()=>x.W[0].w.key('','visibilitychange'));await x.run(.3);x.net.freeze(x.W[0],25000);await x.run(6);ok('화면을 끈 방장은 자리 비움으로 보이고 방장이에요',x.seats(1).some(s=>/P0=방장 · 자리 비움/.test(s)),x.seats(1));await x.run(19);x.net.inside(x.W[0],()=>x.W[0].w.step(25000));x.net.thaw(x.W[0]);x.in(0,'document.hidden=false');x.net.inside(x.W[0],()=>x.W[0].w.key('','visibilitychange'));await x.run(12);
  ok('25초 뒤 돌아와도 방장',x.own(0)==='나'&&[0,1,2,3,4,5].every(i=>x.seats(i)?.length===6),[x.W.map((_,i)=>x.own(i)),x.see()]);return x};
T.믿지않기=async()=>{const x=world(31);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash;for(const i of[1,2,3])x.go(i,'join',{hash:h,code:h.slice(1)});await x.run(8);
  x.in(3,"{const f=lobNews;LOB.fake=1;LOB.on=0;LOB.tell={s:LOB.seat,d:LOB.d,i:1,g:[1,1,'new']};me.in=true;enterRoom([9,777,5,'hunt',4,0,0,9],true)}");await x.run(4);ok('방장이 아닌 사람의 시작은 따르지 않아요',[0,1,2].every(i=>x.in(i,'LOB.on')===1&&x.in(i,'R.d')===0),x.W.map((_,i)=>x.where(i)));ok('대신 합류하기가 보여요',!x.W[1].$('lobH').hidden,x.line(1));
  const p=JSON.stringify([null,5,'x',{},{s:'<b>'},{s:'aaaa',o:['a','b'],k:'z',v:[[1],[0,1],['a',NaN]],p:{},g:[1e99,-5,{}],r:-1,n:NaN,j:'x'},{s:'aaaa',v:Array(50).fill([9,9e9,-1,7,1])}]);ok('이상한 값도 깨지지 않아요',x.in(0,`(${p}).every(q=>{const b=cleanLb(q);if(b){hear({u:'uzz9',name:'<i>x',r:'bard',c:9,q:Math.random()*1e6,lb:q});lobDraw();return b.v.length<=3&&b.v.every(z=>z.every(Number.isFinite))&&b.r>=0}return b===null})`));await x.run(1);
  x.press(1,'lobH');await x.run(4);ok('합류하기를 누르면 그 방으로',x.where(1)[0]&&x.where(1)[2]===5,x.where(1));return x};
/* 옛 화면(대기방이 없는 9.0)은 바로 숲으로 들어가요. 만나기는 해도 대기방에는 없으니, 공개할 때는 버전을 올려 방을 나눠요 */
T.섞임=async()=>{if(!E.OLD){console.log('  건너뜀: OLD=폴더가 있어야 해요');return}const old=FAKE+require(path.resolve(E.OLD,'test/long.js')).gameCode();
  let x=world(37);x.open(0,{old,hash:'#abcde'});x.go(0);await x.run(5);x.go(1);await x.run(12);ok('옛 화면이 먼저 있으면 대기방 없이 그 숲으로',x.where(1)[0]&&x.where(1)[5]===1&&x.where(0)[5]===1,[x.where(0),x.where(1)]);errs(x);
  x=world(41);x.go(0,'make');await x.run(1);const h=x.W[0].w.env.location.hash,o={hash:h,code:h.slice(1)};x.go(1,'join',o);await x.run(6);x.open(2,{old,hash:h});x.go(2,'join',o);await x.run(12);
  ok('대기방에 옛 화면이 오면 숲에 먼저 들어가고, 대기방에는 합류하기가 보여요',x.where(2)[0]&&!x.W[0].$('lobH').hidden&&!x.W[1].$('lobH').hidden&&x.seats(0).length===2,[x.where(2),x.line(0)]);
  x.press(1,'lobY');await x.run(1.5);x.press(0,'lobY');await x.run(8);ok('그대로 시작하면 옛 화면도 따라와요',[0,1,2].every(i=>x.where(i)[2]===1&&x.where(i)[5]===2),[0,1,2].map(x.where));return x};
const errs=x=>ok('오류 없음',!x.errs.length,[...new Set(x.errs.map(e=>String(e).split('\n').slice(0,3).join(' | ').slice(0,400)))].slice(0,3));
(async()=>{const A=process.argv[2]?process.argv[2].split(','):Object.keys(T);for(const a of A){console.log(a);const x=await T[a]();if(x)errs(x)}console.log(bad?`실패 ${bad}개`:'모두 OK');process.exit(bad?1:0)})();
