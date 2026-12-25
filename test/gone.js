// 없어진 값이 방장을 거쳐 다른 손님에게도 지워진 채로 전해지는지: node test/gone.js. 브라우저 없이 10초쯤
// 손님 하나의 aw(직업 고르는 중), nw(찾는 중), pd, by, qt, ra, st, lk를 켰다가 꺼요. 다른 손님의 화면에서 0.8초 안에 켜지고 꺼져야 해요(가만히 서 있으면 소식이 0.5초마다 가요). JITTER=80이면 차례가 뒤바뀌는 연결로, 1.6초 안에 봐요
const net=require('./fakenet')({jitter:+(process.env.JITTER||0)}),path=require('path'),ROOT=path.join(__dirname,'..'),WAIT=process.env.JITTER?1.6:.8;let bad=0;
const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,v?'':JSON.stringify(x))};
/* 보내기 바로 전(pack)에 값을 덮어요. undefined는 core가 아무것도 적지 않는 것과 같아요 */
const KEYS={aw:1,nw:1,pd:'p123456',by:1,qt:1,ra:[5,1],st:[[1,2,3]],lk:[[1,2]],sv:1,ty:[1,2,3,4],dm:[1,{},{}],ff:[1,3]};
(async()=>{const W=[];for(const[i,r]of['guard','hunter','herb','bard'].entries()){W.push(net.add(ROOT,{r,name:'P'+i}));await net.go(1.5)}await net.go(3);
  const host=W.findIndex(w=>w.run('NET.role')==='host'),G=W.filter((w,i)=>i!==host),[a,...far]=G,id=a.run('uid');ok('넷이 모두 보여요',W.every(w=>w.run('S.others.size')===3),W.map(w=>w.run('S.others.size')));
  a.run('window.__over={};{const f=pack;pack=p=>f(p.u===uid?{...p,...window.__over}:p)}0');
  const see=k=>[W[host],...far].map(w=>JSON.stringify(w.run(`S.others.get('${id}').raw.${k}`)));
  for(const k in KEYS){a.win.__over={[k]:undefined};await net.go(1.3);a.win.__over={[k]:KEYS[k]};await net.go(WAIT);const on=see(k);a.win.__over={[k]:undefined};await net.go(WAIT);const off=see(k),raw=JSON.stringify(KEYS[k]);
    ok(`${k}: 켜짐과 꺼짐이 방장과 손님 모두에게`,on.every(v=>v===raw)&&off.every(v=>v===undefined),{on,off})}
  /* 진짜 길: 직업을 바꾸러 나갔다가 들어오면 다시 보여요 */
  a.win.__over={};await net.go(1.2);a.run('me.in=false;me.out=true');await net.go(.4);const away=far.map(w=>w.run(`S.others.get('${id}').away`));a.run('me.in=true;me.out=false');await net.go(.4);const back=far.map(w=>w.run(`S.others.get('${id}').away`));
  ok('나갔다 들어온 친구가 다시 보여요',away.every(Boolean)&&!back.some(Boolean),{away,back});
  const errs=W.flatMap(w=>w.errs);ok('오류 없음',!errs.length,errs[0]?.stack);console.log(bad?bad+'개 FAIL':'모두 OK');process.exit(bad?1:0)})();
