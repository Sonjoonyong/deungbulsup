// 여섯이 진짜 net-link.js로 이어져 싸우는 동안 오가는 양: node test/bytes.js [장면 정규식] [초]. 브라우저 없이 가짜 연결(fakenet.js)로 봐요
// 방장과 친구가 1초에 보내고 받는 KB와 소식 수, 어느 값이 얼마나 차지하는지, 연결에 쓰는 CPU 시간이 나와요.
// 싸우는 내내 적의 자리와 체력, 받은 상태가 여섯 화면에서 같은지도 견줘요. ROOT_=다른 폴더 이면 그 폴더의 게임을 재요
// JITTER=80이면 소식마다 0~80ms 더 늦어서 차례가 뒤바뀌고, PART=1이면 친구가 나갔다 다시 오고 방장이 나가는 것까지 봐요. RELAY=1이면 직접 연결이 막혀 우회로로만, RELAY=mix면 싸우는 중에 직접 연결이 끊겨 우회로로 넘어가요
const path=require('path'),E=process.env,ROOT=path.resolve(E.ROOT_||path.join(__dirname,'..')),fakenet=require('./fakenet'),{SETUP,PILOT}=require('./fast');
const only=new RegExp(process.argv[2]||'.'),SEC=+(process.argv[3]||20),MS=1000/60,TEAM=['guard','stone','hunter','shade','herb','bard'];
const SCENES=[['멀리서 오는 적',30,'hunt',6],['끝없는 무리',30,'horde',28],['적이 많은 방',30,'wave',1.5],['정예 방',28,'chief',1.5],['마지막 보스',64,'boss',5]],len=s=>Buffer.byteLength(s),kb=v=>(v/1024/SEC).toFixed(1);
let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'  OK  ':'  FAIL',n,v?'':JSON.stringify(x)??'')};
/* 자동 플레이를 붙여요. 연결은 진짜 것을 그대로 써요 */
const arm=(w,i,skill=.8)=>{w.run('window.__n=[NET.kind,NET.put]');w.auto=w.run(SETUP)({r:TEAM[i%6],i,o:{CREW:6,TIER:0},skill,pilot:PILOT(),send(){}});w.run('[NET.kind,NET.put]=window.__n');
  w.run("save.n.run=1;{const f=share;share=t=>{const a=window.__real.now();f(t);window.__ms+=window.__real.now()-a}}");w.win.__real=performance;w.win.__ms=0};
const role=w=>w.run('NET.role'),id=w=>w.run('NET.peer?.id'),enter=(W,d,k)=>{const L=W.find(w=>w.run('leads()'));L.run(`R.d=${d-1};enterRoom([R.ep+1,4242,${d},'${k}',${W.length},0,0,0],true)`)};
const keep=w=>{w.run("me.inv=now()+9;me.down=0;me.picks=0;me.offer=null;me.hp=Math.max(me.hp,30)")};
/* 여섯 화면이 같은지: 적의 자리 차이와 체력 차이, 친구의 천천히 바뀌는 값 */
const same=W=>{const L=W.map(w=>w.run("({u:uid,ep:R.ep,lead:leads(),n:S.others.size,m:Object.fromEntries(mobs.filter(q=>!q.dead).map(q=>[q.id,[q.x,mobHp(q),q.max]])),me:JSON.stringify([me.r,me.c,me.name,Math.round(me.hp),me.mh||0,S.cs.at(-1)?.[0]??-1]),o:Object.fromEntries([...S.others.values()].map(o=>[o.u,JSON.stringify([o.r,o.c,o.name,Math.round(o.hp),o.mh,o.csN??-1])]))})")),A=L.find(q=>q.lead)||L[0];let dx=0,hp=0,miss=0,n=0,odd=0,xs=0,hs=0;
  for(const q of L){for(const z of L)if(z!==q&&q.o[z.u]!==z.me)odd++;if(q!==A)for(const k in A.m){n++;const z=q.m[k];if(!z){miss++;continue}const a=Math.abs(z[0]-A.m[k][0]),b=Math.abs(z[1]-A.m[k][1])/A.m[k][2];xs+=a;hs+=b;dx=Math.max(dx,a);hp=Math.max(hp,b)}}
  return{one:new Set(L.map(q=>q.ep)).size===1&&L.filter(q=>q.lead).length===1&&L.every(q=>q.n===W.length-1),dx,hp,miss,n,odd,xs,hs}};
/* 싸움을 멈추고 소식이 다 간 뒤에는 꼭 같아야 해요 */
const settle=async(x,tag)=>{for(const w of x.W)w.run("Object.assign(K,{l:0,r:0,j:0,d:0,a:0});for(const q of mobs){q.next=1e9}");await x.go(E.JITTER?4:1.6,MS,keep);const s=same(x.W);ok(`${tag}: 모두 한 방, 적의 체력과 친구의 상태가 같아요`,s.one&&s.hp<.001&&!s.miss&&!s.odd,s)};
async function scene([name,d,k,wait]){
  const x=fakenet({noMqtt:!E.RELAY,noRtc:E.RELAY==='1',jitter:+(E.JITTER||0)});for(let i=0;i<6;i++){x.add(ROOT,{r:TEAM[i],name:'친구'+i});await x.go(.7)}
  await x.go(E.RELAY?12:4);x.W.forEach((w,i)=>arm(w,i));const each=w=>{keep(w);w.auto.pilot()};enter(x.W,d,k);await x.go(wait,MS,each);
  const who=new Map(x.W.map(w=>[id(w),w])),H=x.W.find(w=>role(w)==='host')||x.W[0],z={up:0,down:0,gup:0,gdown:0,n:[0,0,0,0]},F={},G={},cpu={},worst={dx:0,hp:0,miss:0,n:0,hs:0,xs:0};
  x.net.tap=(a,b,s)=>{const n=len(s),h=who.get(a)===H;if(h){z.up+=n;z.n[0]++;z.gdown+=n/5}else{z.down+=n;z.n[1]++}
    const m=JSON.parse(s),to=h?F:G;for(const p of m.all||[m.p]){to['(묶음)']=(to['(묶음)']||0)+2;for(const k in p)to[k]=(to[k]||0)+len(JSON.stringify(p[k]))+k.length+4}if(m.who)to.who=(to.who||0)+len(JSON.stringify(m.who))+7};
  x.net.took=(a,ms)=>{const w=who.get(a);cpu[a]=(cpu[a]||0)+ms};for(const w of x.W)w.win.__ms=0;
  for(let i=0;i<SEC*5;i++){await x.go(.2,MS,each);if(x.W.some(w=>w.run('leads()&&!alive().length'))){enter(x.W,d,k);await x.go(2,MS,each)}const s=same(x.W);for(const k of['dx','hp'])worst[k]=Math.max(worst[k],s[k]);for(const k of['miss','n','xs','hs'])worst[k]+=s[k]}
  x.net.tap=x.net.took=null;const ms=w=>((w.win.__ms+(cpu[id(w)]||0))/SEC).toFixed(1),g=x.W.filter(w=>w!==H),top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,+E.TOP||14).map(([k,v])=>`${k} ${kb(v/n)}`).join(' · ');
  console.log(`${name} (${d}번 방)`);console.log(`  방장 보냄 ${kb(z.up)}KB/s ${Math.round(z.n[0]/SEC)}개, 받음 ${kb(z.down)}KB/s ${Math.round(z.n[1]/SEC)}개 | 친구 보냄 ${kb(z.down/5)}KB/s ${Math.round(z.n[1]/SEC/5)}개, 받음 ${kb(z.up/5)}KB/s ${Math.round(z.n[0]/SEC/5)}개 | CPU 1초에 방장 ${ms(H)}ms(보내기 ${(H.win.__ms/SEC).toFixed(1)}), 친구 ${(g.reduce((a,w)=>a+ +ms(w),0)/5).toFixed(1)}ms`);
  console.log('  방장이 친구 한 명에게',top(F,5));console.log('  친구가 방장에게',top(G,5));console.log(`  싸우는 동안 적의 자리 차이 평균 ${(worst.xs/worst.n).toFixed(1)} 가장 큰 때 ${Math.round(worst.dx)}, 체력 차이 평균 ${(worst.hs/worst.n*100).toFixed(2)}% 가장 큰 때 ${(worst.hp*100).toFixed(1)}%, 아직 없는 적 ${worst.miss}/${worst.n}`);
  if(E.RELAY){let by=0,n=0,big=0;x.net.radio=(t,b)=>{by+=b.length;n++;big=Math.max(big,b.length)};if(E.RELAY==='mix'){x.net.noRtc=1;for(const w of x.W)w.run('NET.peer?.destroy()')}await x.go(SEC,MS,each);x.net.radio=null;console.log(`  우회로: 한 사람이 ${kb(by/6)}KB/s ${Math.round(n/SEC/6)}개 보냄, 가장 큰 소식 ${big}바이트(9000이 넘으면 버려져요)`)}
  await settle(x,'멈춘 뒤');for(const w of x.W)for(const e of w.errs.slice(0,2)){bad++;console.log('ERR',e.stack||e)}
  if(E.PART){const each2=w=>{keep(w);w.auto?.pilot()};
    const add=async i=>{x.add(ROOT,{r:TEAM[i],name:'다시'+i});await x.go(7,MS,each2);const w=x.W.at(-1);w.run("for(const b of document.querySelectorAll('#pause button'))if(/처음 왔어요/.test(b.textContent))b.click()");arm(w,i)};
    const guest=x.W.findIndex(w=>role(w)==='guest');x.leave(x.W[guest]);await x.go(3,MS,each2);await settle(x,'친구가 나간 뒤');await add(1);await x.go(6,MS,each2);await settle(x,'친구가 다시 온 뒤');
    x.leave(x.W.find(w=>role(w)==='host'));await x.go(12,MS,each2);await settle(x,'방장이 나간 뒤');await add(3);await x.go(6,MS,each2);await settle(x,'또 온 뒤');for(const w of x.W)for(const e of w.errs.slice(0,2)){bad++;console.log('ERR',e.stack||e)}}}
(async()=>{for(const s of SCENES)if(only.test(s[0]))await scene(s);console.log(bad?`FAIL ${bad}개`:'모두 OK');process.exit(bad?1:0)})();
