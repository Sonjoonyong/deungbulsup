// 여럿이 방 코드로 이어진 채 한 판을 끝까지, 브라우저 없이 빠르게: node long.js 직업,직업,... [판수] [실력]
// fast.js와 다른 점: 진짜 net-link.js가 돌아요(PeerJS만 흉내). 저장, 이어하기, 방장 바뀜도 진짜 길로 가요.
// 앞에 붙이는 것: SEED=7(같은 판을 다시) CHAOS=1(아무나 나가고, 끊기고, 멈추고, 다시 들어와요. 숫자가 크면 드물게) LEAD=1(늘 길잡이가 당해요) PARTY=1(가끔 모두 껐다가 며칠 뒤 이어 해요)
//   ANEW=1(25초쯤 싸우다 다 함께 처음부터를 고르고, 새 판이 비어 있고 하던 판이 저장됐는지 봐요. ANEW=60이면 60초 뒤)
//   TIER GIFTS FROM=33(그 방부터) TO=40(그 방까지) LAG=60(한쪽으로 가는 ms) STALL=300(방 하나가 이만큼 걸리면 멈춘 것으로) CPU=4 LOG=1 HOURS=4
// 살펴보는 것: 방과 막과 적이 서로 같은지, 길잡이가 하나인지, 방이 끝나는지, 큰 등불과 유물과 축복과 진화가 모두의 화면에서 같고 나갔다 와도 그대로인지, 숫자가 깨지지 않는지, 쌓이기만 하는 것은 없는지
const {fork}=require('child_process'),E=process.env;
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* 흉내 낸 PeerJS와 MQTT 우회로. 온 차례대로 LAG만큼 늦게 전해요.
   끊긴 동안의 말은 모였다가 이어지면 한꺼번에 가요. 8초 넘게 끊기거나 25초 넘게 화면이 멈추면 연결이 닫히고 서버에서 이름도 풀려요(그 전에는 이름이 남아 있어요) */
function wires(rnd,lag){
  let now=0,Q=[],n=0;const ids=new Map(),all=new Set(),subs=new Set(),at=(ms,f)=>{const t=now+ms;let i=Q.length;while(i&&Q[i-1][0]>t)i--;Q.splice(i,0,[t,f])};let cur=null;
  const off=c=>c.cut||c.frozen,inside=(c,f)=>{if(c.dead)return;const p=cur;cur=c;try{return f()}catch(e){c.errs.push('연결 '+(e.stack||e).split('\n').slice(0,3).join(' | '))}finally{cur=p}};
  /* 화면이 멈춘 동안 온 소식은 깨어난 뒤에 받아요 */
  class Bus{constructor(){this.h={};this.c=cur}on(k,f){(this.h[k]??=[]).push(f);return this}emit(k,...a){const c=this.c;if(c.dead)return;if(c.frozen){(c.later??=[]).push(()=>this.emit(k,...a));return}inside(c,()=>{for(const f of this.h[k]||[])f(...a)})}}
  class Conn extends Bus{constructor(peer){super();this.peer=peer;this.open=false;this.last=0;this.held=[]}
    send(d){if(!this.open||!this.mate||this.mute||this.mate.mute)return;const s=JSON.stringify(d);wires.bytes=(wires.bytes||0)+s.length;const m=this.mate,put=()=>{if(m.open)m.emit('data',JSON.parse(s))},t=Math.max(this.last,now+lag*(.7+rnd()*.6));this.last=t+.01;at(t-now,()=>{if(m.c.cut||this.c.cut)this.held.push(put);else put()})}
    flush(){const L=this.held;this.held=[];for(const f of L)f()}
    shut(far=1){if(this.done)return;this.done=1;this.open=false;all.delete(this);this.emit('close');const m=this.mate;if(m&&far)at(lag,()=>{if(!off(this.c)&&!m.c.cut)m.shut(0)})}
    close(){this.shut()}}
  class Peer extends Bus{constructor(id,o){super();if(typeof id!=='string')id='g'+ ++n;this.id=id;this.destroyed=this.disconnected=false;this.conns=[];at(lag*2+20,()=>this.sign())}
    sign(){const c=this.c,h=ids.get(this.id);if(this.destroyed||c.dead)return;if(c.cut){this.disconnected=true;return this.emit('error',{type:'network'})}if(h&&h!==this)return this.emit('error',{type:'unavailable-id'});ids.set(this.id,this);this.disconnected=this.lostSock=false;this.emit('open',this.id)}
    connect(id){const a=new Conn(id);this.conns.push(a);at(lag*4+60,()=>{const h=ids.get(id);if(this.destroyed||this.c.dead)return;if(!h)return this.emit('error',{type:'peer-unavailable'});if(off(h.c)||this.c.cut)return;
      if(api.bad?.(this.c,h.c)){const p=cur;cur=h.c;const b=new Conn(this.id);cur=p;h.emit('connection',b);return} // 직접 연결이 막힌 사이: 방장은 누가 왔다는 것만 알고, 끝내 안 열려요
      
      const p=cur;cur=h.c;const b=new Conn(this.id);cur=p;a.mate=b;b.mate=a;h.conns.push(b);all.add(a);all.add(b);h.emit('connection',b);a.open=b.open=true;b.emit('open');a.emit('open')});return a}
    reconnect(){if(!this.disconnected||this.destroyed)return;at(lag*2+20,()=>this.sign())}
    destroy(){if(this.destroyed)return;this.destroyed=true;if(ids.get(this.id)===this){if(this.lostSock)ghost(this.id);else ids.delete(this.id)}for(const c of this.conns)c.shut();this.emit('close')}}
  /* 우회로: 접속이 끊기면 유언(will)이 나가고, 다시 이어지면 connect가 또 와요 */
  class Relay extends Bus{constructor(o){super();this.o=o;this.connected=false;this.subs=[];this.up()}
    up(){at(lag*3+150,()=>{if(this.c.dead||this.connected)return;if(this.c.cut)return this.up();this.connected=true;subs.add(this);this.emit('connect')})}
    subscribe(t){this.subs.push(...[t].flat().map(s=>s.replace('+','')))}
    publish(t,b){if(!this.connected)return;const s=new Uint8Array(b);at(lag*2+rnd()*40,()=>{if(this.c.cut)return;for(const q of subs)if(!off(q.c)&&q.connected&&q.subs.some(p=>t.startsWith(p)))q.emit('message',t,s)})}
    lost(){if(!this.connected)return;this.connected=false;subs.delete(this);const w=this.o.will;for(const q of subs)if(!off(q.c)&&q.subs.some(p=>w.topic.startsWith(p)))q.emit('message',w.topic,new Uint8Array(w.payload))}
    end(f,o,cb){this.connected=false;subs.delete(this);this.subs=[];cb&&at(20,()=>inside(this.c,cb))}
    reconnect(){this.up()}}
  /* 서버가 아직 모르는 채 사라진 이름: 1분 동안 아무도 못 쓰고, 불러도 대답이 없어요 */
  const ghost=(id,ms=60000)=>{const g={c:{dead:1,cut:1},conns:[]};ids.set(id,g);at(ms,()=>{if(ids.get(id)===g)ids.delete(id)})};
  const drop=c=>{for(const[k,p]of[...ids])if(p.c===c){ids.delete(k);p.disconnected=true}for(const q of[...all])if(q.c===c||q.mate?.c===c){if(q.c===c)q.shut(0);else if(!off(q.c))q.shut(0)}for(const r of[...subs])if(r.c===c){r.lost();r.up()}};
  const api={peerFor:c=>function(a,b){return c.dead?{on(){},connect(){},destroy(){}}:inside(c,()=>new Peer(a,b))},mqttFor:c=>({connect:(u,o)=>inside(c,()=>new Relay(o))}),inside,run(t){now=t;while(Q.length&&Q[0][0]<=now)Q.shift()[1]()},
    /* 화면이 갑자기 사라짐: 직접 연결의 상대는 9초쯤 뒤에, 서버들은 바로 알아요 */
    kill(c){c.dead=true;for(const[k,p]of[...ids])if(p.c===c)ids.delete(k);for(const r of[...subs])if(r.c===c)r.lost();for(const q of[...all])if(q.c===c){const m=q.mate;q.open=false;all.delete(q);at(9000,()=>m?.shut(0))}},
    /* 말없이 사라짐: 상대는 모르고, 서버에도 이름이 1분 남아요 */
    vanish(c,hold=60000){const mine=[...ids].filter(([k,p])=>p.c===c).map(([k])=>k);api.kill(c);for(const k of mine)ghost(k,hold)},
    /* 와이파이에서 데이터로: gap 동안 끊기고, 옛 직접 연결은 아무 말 없이 죽어 있다가 20~30초 뒤에야 닫혀요. 서버와의 줄은 sock 뒤에 끊긴 것을 알아요 */
    swap(c,gap=2000,sock=1000){c.cut=1;at(gap,()=>{c.cut=0});for(const q of[...all])if(q.c===c||q.mate?.c===c){q.mute=1;q.held=[];at(20000+rnd()*10000,()=>q.shut(0))}
      for(const[k,p]of[...ids])if(p.c===c){p.lostSock=true;at(sock,()=>{if(!p.destroyed&&p.lostSock)p.disconnected=true})}for(const r of[...subs])if(r.c===c)at(sock,()=>{if(subs.has(r)){r.lost();at(4000,()=>r.up())}})},
    cut(c,ms){c.cut=1;if(ms>8000)at(8000,()=>drop(c));at(ms,()=>{c.cut=0;for(const q of[...all])if(q.c===c||q.mate?.c===c)q.flush()})},
    freeze(c,ms){c.frozen=1;if(ms>25000)at(25000,()=>drop(c))},
    thaw(c){c.frozen=0;const L=c.later||[];c.later=null;for(const f of L)f()}};return api}
/* 게임 안에서 쓰는 Peer, mqtt, 암호를 흉내로 바꿔 끼워요 */
const FAKE=`function Peer(a,b){return new window.Peer(a,b)}
const mqtt={connect:(...a)=>window.mqtt.connect(...a)},crypto=window.crypto={getRandomValues:a=>a,subtle:{digest:async(n,b)=>Uint8Array.from({length:32},(_,i)=>b.reduce((a,v,k)=>(a*31+v+i*k)&255,i)),importKey:async()=>1,encrypt:async(a,k,d)=>d,decrypt:async(a,k,d)=>d}};
`;
const gameCode=()=>{const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');return[...fs.readFileSync(path.join(R,'index.html'),'utf8').matchAll(/<script src="([^"?]+)/g)].map(m=>fs.readFileSync(path.join(R,m[1]),'utf8')).join('\n;')};
/* 자동 플레이(pilot.js)를 창 안쪽 이름으로 */
const PILOT=()=>{const s=String(require('./pilot')),names=[...new Set(s.match(/\b__\w+/g))];return`((skill,__w)=>{var ${names.map(n=>`${n}=__w.${n}`).join()};(${s.replace(/window\.(__\w+)/g,'$1')})(skill);return{pilot:__pilot,note:__note,sum:__sum}})`};
const SETUP=`(({o,skill,pilot})=>{draw=drawTitle=()=>{};warmTick=()=>{};save.n.run=Math.max(1,save.n.run|0);save.n.t_pro=save.n.t_end=1;save.deep=Math.max(save.deep|0,+(o.TIER||0));save.tier=+(o.TIER||0);if(o.GIFTS)for(const k in GIFT)save.up[k]=GIFT[k].m;me.mh=extraHp();me.acted=1;
  const bad=v=>typeof v==='number'&&!Number.isFinite(v),sorted=o=>JSON.stringify(Object.entries(o||{}).sort()),growOf=e=>({bl:sorted(e.bl),vr:sorted(e.vr),picks:e.picks,rel:Object.keys(e.rel).sort().join(),pw:Object.keys(e.pw).sort().join()}),F={
  anew:how=>how?askAnew():anewVote(1),anewOn:()=>!!S.anew&&!S.anew.v,
  look:()=>({u:uid,in:me.in,ld:leads(),ep:R.ep,k:R.k,d:R.d,seed:R.seed,clr:R.clear,tn:R.turn,tk:R.tk,fl:R.fl,n:R.n,end:R.end,down:me.down?1:0,oth:[...S.others.values()].filter(q=>q.r).length,mobs:alive().map(q=>q.id+q.k).sort().join(),who:leader(),uid,bl:Object.values(me.bl).reduce((a,b)=>a+b,0),picks:me.picks,bk:R.bk|0,
    nm:me.name,pid:me.pid,grow:growOf(me),lamp:JSON.stringify([TL.p,TL.fed,blueN()]),sees:Object.fromEntries([...S.others.values()].filter(q=>q.r).map(q=>[q.name,[Object.keys(q.rel||{}).sort().join(),Object.keys(q.pw||{}).sort().join()].join('|')])),crew:Object.fromEntries([...S.crew.values()].map(z=>[z.pid,{bl:sorted(z.bl),vr:sorted(z.vr),picks:z.picks,at:[z.d,z.k,z.clear,z.bk,z.sec,z.u].join()}])),ask:!!S.ask,mine:(z=>z&&[z.d,z.k,z.clear,z.bk,z.sec,uid,S.rk?.[0],JSON.stringify(z.bl)].join())(savedOf(R.seed)),kept:runsNow().map(z=>z.seed),rooms:tally.rooms,downs:tally.downs,relit:tally.relit|0,t:now()-tally.t0,hold:R.hold,
    nan:[me.x,me.y,me.hp,me.ult,R.tp,R.tx,R.left,R.lamp,...me.cd].some(bad)||mobs.some(q=>[q.x,q.y,q.vx,q.max,q.mine,q.next].some(bad))||[...S.others.values()].some(q=>[q.x,q.y,q.hp].some(bad))}),
  size:()=>({others:S.others.size,mobs:mobs.length,fx:fx.length,shots:shots.length,fields:fields.length,nums:nums.length,bits:bits.length,tasks:tasks.length,by:Math.max(0,...mobs.map(q=>q.by?.size|0)),sent:sentEn.size,packed:packed.size,dom:document.querySelectorAll('*').length,store:JSON.stringify(localStorage).length}),
  tend(r){if(typeof sceneOn==='function'&&sceneOn()&&r<.03)skipScene();const q=$('pause');if(S.ask?.fresh&&!q.hidden&&r<.2){const L=[...q.querySelectorAll('button')],b=L.find(b=>b.textContent.startsWith(me.name))||L.find(b=>b.textContent.startsWith('처음 왔'))||L.at(-1);b?.click()}else if(!q?.hidden&&!S.ask&&r<.02)endPause()},
  jump(d){if(!leads()||camp())return false;enterRoom([R.ep+1,R.seed,d,stepOf(d)===PER?'boss':stepOf(d)===4?'chief':'hunt',headN(),0,R.t,R.fl],true);return true},
  /* 건너뛴 방의 축복을 바로 받고, 그 모습을 체크포인트에 적어요. 안 그러면 쓰러질 때마다 축복을 처음부터 다시 골라요 */
  fill(){relicTo();for(let k=0;k<400&&(me.picks>0||formDue());k++){if(!formDue())me.offer=offer();takeBless(Math.random()*3|0)}me.hp=maxHp(me);if(bot){bot.mh=me.mh;bot.hp=maxHp(bot)}S.cp=null;atDoor=null;lightCheck()},
  mob:L=>JSON.stringify(L.map(i=>{const q=mobs.find(z=>z.id===i);return q?[i+q.k,q.max,q.mine,[...q.by].map(([u,v])=>(S.others.get(u)?.name||u)+':'+v).join(),q.dead?+(now()-q.dead).toFixed(1):0,q.gone,+(now()-(q.nag||-99)).toFixed(1),q.again|0]:[i]})),
  wire:()=>JSON.stringify([NET.msg,NET.role,tries,!!NET.peer?.open,NET.peer?.destroyed,NET.peer?.disconnected,JSON.stringify(mine()).length,[...S.others.values()].map(o=>[o.name,Math.round(performance.now()-(o.p2p??0)),Math.round(performance.now()-(o.relay??0))])]),
  room:()=>JSON.stringify({d:R.d,k:R.k,z:zoneOf(R.d),turn:R.turn,tk:R.tk,tp:R.tp,tx:R.tx|0,tb:R.tb,wave:R.wave,lit:R.lit,left:R.left,clear:R.clear,hold:R.hold,sum:R.sum,of:R.of,gates:R.gates,W,mobs:alive().map(q=>[q.id,q.k,q.x|0,q.y|0,mobHp(q)|0,q.max,q.el,+(q.stun-now()).toFixed(1)]).slice(0,14),me:[me.x|0,me.y|0,me.hp|0,me.down,me.picks,me.deals,!$('bless').hidden,formDue()],pals:[...S.others.values()].map(e=>[e.name,e.x|0,e.y|0,e.down,e.ep,e.pk,e.ld,e.away])})};
  Object.assign(F,eval(pilot)(skill,window));return F})`;
async function play({team,n,skill}){
  const stage=require('./stage'),pilot=PILOT(),seed=(+E.SEED||(Math.random()*1e9|0))+n*977,rnd=rngOf(seed),dice=rngOf(seed^0x5bd1e995),net=wires(rngOf(seed+1),+E.LAG||50);
  const code=FAKE+gameCode();let now=0,day=0;const found=[],seen=new Set(),log=[],say=(k,x='')=>{if(seen.has(k))return;seen.add(k);const q=`${k} @${(now/60000).toFixed(1)}분 ${calmLog?`(앞서: ${calmLog}) `:''}${x}`;found.push(q);process.send?.({note:`· SEED=${seed} ${q}`})};
  const store=team.map(()=>({})),C=team.map(()=>null),back=team.map(()=>0);let calmAt=0,calmLog='',allOff=0;
  /* 화면 열기. how: new=방 코드로 들어오기, cont=이어하기 버튼 */
  const open=(i,how)=>{const c=C[i]={i,errs:[],cut:0,frozen:0,at:now};net.inside(c,()=>{const w=c.w=stage({code,random:rnd,store:store[i],hash:'#abcde',date:1798200000000+day-now,t0:5000+now+rnd()*4000});w.win.Peer=net.peerFor(c);w.win.mqtt=net.mqttFor(c);
      const $=k=>w.doc.getElementById(k);$('skip').click();c.F=w.run(SETUP)({o:{TIER:E.TIER,GIFTS:E.GIFTS},skill,pilot});
      c.how=how==='cont'&&!$('cont').hidden?'이어하기':'방 코드';if(c.how==='이어하기')$('cont').click();else{$('play').click();w.doc.querySelector(`[data-r=${team[i]}]`).click();$('name').value='P'+i;$('code').value='abcde';$('card').requestSubmit()}w.run('tale&&stopTale()')});c.errs.push(...c.w.errs)};
  /* 화면 닫기. soft=0이면 갑자기 꺼짐 */
  const close=(i,soft)=>{const c=C[i];if(!c)return;if(soft)net.inside(c,()=>c.w.key('','pagehide'));for(const e of c.w.errs)say('오류',(e.stack||String(e)).split('\n').slice(0,3).join(' | '));net.kill(c);C[i]=null};
  for(let i=0;i<team.length;i++){open(i,'new')}
  const STEP=+E.STEP||32,HOURS=+E.HOURS||6,STALL=+E.STALL||600,TO=+E.TO||999;let from=+E.FROM||0,fillAt=0,nextC=60000,over=null,cur={ep:-1},grown=[],back2=0,anew=null,rooms=[],off={},wipes=0,maxS={},ends=0,sizes=[],lastSize=0,bless=null;
  for(let k=1;now<HOURS*36e5;k++){now+=STEP;net.run(now);
    for(const c of C)if(c&&!c.frozen){const i=c.i;net.inside(c,()=>{if(k%2===i%2)c.F.pilot();c.w.step(STEP)});if(c.w.errs.length)for(const e of c.w.errs.splice(0))say('오류 '+String(e.message||e).slice(0,60),(e.stack||String(e)).split('\n').slice(0,4).join(' | '));if(c.errs.length)for(const e of c.errs.splice(0))say('오류 '+String(e).slice(0,60),e);if(c.w.win.reloaded){close(i,0);open(i,'new');calmAt=Math.max(calmAt,now)}}
    if(k%4===0)await null;
    for(let i=0;i<C.length;i++)if(!C[i]&&back[i]&&now>=back[i]){back[i]=0;open(i,dice()<.7||allOff?'cont':'new');calmAt=Math.max(calmAt,now);log.push(`${(now/60000).toFixed(1)}분 P${i} 돌아옴`)}
    if(k%20)continue;
    const L=C.filter(c=>c&&!c.frozen).map(c=>({c,...c.F.look()}));if(!L.length)continue;for(const c of C)if(c&&!c.frozen){c.F.note();net.inside(c,()=>c.F.tend(dice()))}
    const lead=L.find(q=>q.ld)||L[0],calm=now-calmAt;
    if(from&&L.length===team.length&&lead.d>0&&lead.d<from){if(net.inside(lead.c,()=>lead.c.F.jump(from))!==false){from=0;fillAt=now+1500}continue}
    if(fillAt&&now>=fillAt){fillAt=0;for(const q of L)net.inside(q.c,()=>q.c.F.fill())}
    for(const q of L)if(q.nan)say('깨진 숫자',`P${q.c.i} `+q.c.F.room());
    /* 방이 바뀌었는지, 멈췄는지 */
    if(lead.ep!==cur.ep){if(cur.k&&cur.k!=='camp')rooms.push(cur);cur={ep:lead.ep,d:lead.d,k:lead.k,t0:now,t:0,relit:lead.relit}}
    cur.t=(now-cur.t0)/1000;cur.c=lead.c;if(cur.t>STALL&&calm>STALL*500&&lead.k!=='camp'){say('방이 안 끝남 '+lead.k+' '+(lead.c.F.look().tk||''),`${lead.d}번째 `+lead.c.F.room());over='멈춤';break}
    if(lead.k==='camp'&&cur.t>90&&calm>60000&&!ends){say('출발하지 못함',lead.c.F.room());over='멈춤';break}
    /* 조용한 지 20초가 지났으면 모두 같아야 해요. 3초 넘게 다르면 적어요 */
    if(calm>20000&&L.length===team.length){const same=(n,f)=>{const v=L.map(f),ok=new Set(v.map(String)).size===1;if(ok)off[n]=0;else{off[n]||=now;if(now-off[n]>3500)say('서로 다름: '+n,`${lead.d}${lead.k} ${lead.tk} 길잡이 P${lead.c.i} `+JSON.stringify(v)+(n==='보이는 사람 수'?L.map(q=>`\n     P${q.c.i} ${q.c.F.wire()}`).join(''):'')+(n==='적'?(()=>{const A=L.map(q=>new Set(q.mobs.split(',').filter(Boolean))),odd=[...new Set(A.flatMap(q=>[...q]))].filter(m=>A.some(q=>!q.has(m))).map(m=>parseInt(m)).slice(0,3);return'\n     '+L.map(q=>`P${q.c.i} ${q.who===lead.uid} ${q.c.F.mob(odd)}`).join('\n     ')})():''))}};
      if(L.filter(q=>q.ld).length!==1){off.ld||=now;if(now-off.ld>3500)say('길잡이 수',JSON.stringify(L.map(q=>q.ld)))}else off.ld=0;
      same('보이는 사람 수',q=>q.oth===team.length-1?'다 보임':q.oth);same('방',q=>[q.ep,q.k,q.d,q.seed]);same('깼는지',q=>q.clr);same('막',q=>[q.tn,q.tk]);same('남은 다시 켜기',q=>q.fl);same('적',q=>q.mobs);if(!lead.clr&&!E.CHAOS)same('깬 방 수',q=>q.rooms);
      /* 함께 큰 것과 저마다 큰 것이 모두의 화면에서 같은지: 등불은 여섯이 똑같이, 유물과 큰 축복은 본인 것이 친구 화면에도, 축복과 진화는 친구가 적어 둔 모습에도 */
      same('등불',q=>q.lamp);
      const agree=(n,ms,f)=>{const no=[];for(const a of L)for(const b of L)if(a!==b){const v=f(a,b);if(v)no.push(`P${b.c.i}가 본 ${a.nm} `+v)}if(!no.length||L.some(q=>q.ask||q.k==='camp')){off[n]=0;return}off[n]||=now;if(now-off[n]>ms)say('서로 다름: '+n,`${lead.d}${lead.k} ${no.length}곳 `+no.slice(0,3).join(' / '))};
      agree('유물과 큰 축복',4000,(a,b)=>{const v=a.grow.rel+'|'+a.grow.pw;return b.sees[a.nm]===v?'':`${b.sees[a.nm]} 본인은 ${v}`});
      agree('적어 둔 축복과 진화',12000,(a,b)=>{const z=b.crew[a.pid];return z&&z.bl===a.grow.bl&&z.vr===a.grow.vr&&z.picks===a.grow.picks?'':`${JSON.stringify(z)} 본인은 ${JSON.stringify(a.grow)} 저장 ${a.mine}`});}
    /* 나갔다 와도 제 것이 그대로인지. 방 번호(d)와 다시 켠 횟수가 같을 때만 견줘요 */
    for(const q of L){const i=q.c.i,N=v=>JSON.parse(v).reduce((a,[k,n])=>a+(k.startsWith('mix')?6:n),0),g=q.grow,z={by:q.c.how,bl:g.bl,picks:q.picks|0,born:q.c.at,seed:q.seed,d:q.d,bk:q.bk,all:N(g.bl)+(q.picks|0),rel:g.rel.split(',').filter(Boolean).length,pw:g.pw.split(',').filter(Boolean).length,vr:JSON.parse(g.vr).length},o=grown[i];
      if(q.k==='camp'||q.ask||now-q.c.at<4000)continue;if(o&&o.born!==z.born&&o.seed===z.seed&&o.bk===z.bk&&z.d>=o.d){back2++;for(const k of['rel','pw','vr'])if(z[k]<o[k])say('돌아오니 줄어듦: '+k,`P${i} ${JSON.stringify(o)} -> ${JSON.stringify(z)}`);if(z.all<o.all-2)say('돌아오니 줄어듦: 축복',`P${i} ${JSON.stringify(o)} -> ${JSON.stringify(z)}`)}grown[i]=z}
    /* ANEW=1: 하던 중에 다 함께 처음부터. 한 사람이 묻고 나머지가 0~4초 사이에 답해요 */
    if(E.ANEW&&!anew&&!from&&!fillAt&&L.length===team.length&&lead.d>0&&cur.t>(+E.ANEW>1?+E.ANEW:25)&&!lead.clr){anew={at:now,seed:lead.seed,lamp:lead.lamp};net.inside(L[1].c,()=>L[1].c.F.anew(1));log.push(`${(now/60000).toFixed(1)}분 다 함께 처음부터`)}
    if(anew&&!anew.ok){for(const q of L)if(dice()<.15&&net.inside(q.c,()=>q.c.F.anewOn()))net.inside(q.c,()=>q.c.F.anew(0));
      const G=L.filter(q=>q.k!=='camp'&&q.seed!==anew.seed);if(L.length===team.length&&G.length===L.length&&now-cur.t0>4000){anew.ok=now;const t=now-anew.at;log.push(`${(now/60000).toFixed(1)}분 새 판 출발 (${(t/1000).toFixed(0)}초 걸림)`);
        for(const q of L){if(q.d!==1)say('새 판이 첫 방이 아님',`P${q.c.i} ${q.d}`);if(q.grow.rel||q.grow.pw||q.grow.vr!=='[]'||JSON.parse(q.lamp)[0].some(Boolean))say('새 판에 옛 힘이 남음',`P${q.c.i} ${JSON.stringify(q.grow)} ${q.lamp}`);if(!q.kept.includes(anew.seed))say('하던 판이 저장되지 않음',`P${q.c.i} ${anew.seed} ${q.kept}`)}over='새 판';break}
      if(now-anew.at>120000){say('다 함께 처음부터가 안 됨',JSON.stringify(L.map(q=>[q.c.i,q.k,q.d,q.seed])));over='멈춤';break}}
    if(now-lastSize>60000){lastSize=now;const z=L.map(q=>q.c.F.size()).reduce((a,b)=>{for(const k in b)a[k]=Math.max(a[k]||0,b[k]);return a},{});for(const k in z)maxS[k]=Math.max(maxS[k]||0,z[k]);sizes.push({...z,heap:Math.round(process.memoryUsage().heapUsed/1048576)})}
    if(E.LOG&&now%120000===0)process.send?.({note:`  … SEED=${seed} ${now/60000}분 ${lead.d}${lead.k}`});if(lead.d>TO){over='TO';break}
    if(lead.k==='camp'&&lead.end&&lead.end!==3){ends||=now;if(now-ends>1500){if(L.some(q=>q.k!=='camp'))say('함께 큰 나무로 못 옴',JSON.stringify(L.map(q=>[q.ep,q.k,q.d])));over=lead.end===2?'이김':'짐';break}}
    /* 들락날락 */
    if(E.CHAOS&&now>nextC&&lead.k!=='camp'){const S=+E.CHAOS;nextC=now+S*(8000+dice()*50000);const live=C.filter(c=>c&&!c.frozen&&!c.cut);if(live.length<2)continue;allOff=0;const v=E.LEAD?lead.c:live[dice()*live.length|0],i=v.i,r=dice(),ms=2000+dice()*(dice()<.3?60000:9000),tell=s=>log.push(calmLog=`${(now/60000).toFixed(1)}분 ${lead.d}${lead.k} P${i}${v===lead.c?'*':''} ${s} ${(ms/1000).toFixed(0)}초`);calmAt=Math.max(calmAt,now+ms);
      if(E.PARTY&&r<.12){tell('모두 끔');allOff=1;for(let j=0;j<C.length;j++)if(C[j]){close(j,dice()<.7);back[j]=now+ms+dice()*15000}day+=dice()*5*864e5;calmAt=Math.max(calmAt,now+ms+15000);continue}
      if(r<.35){tell('나감');close(i,1);back[i]=now+ms}else if(r<.5){tell('갑자기 꺼짐');close(i,0);back[i]=now+ms}else if(r<.75){tell('인터넷 끊김');net.cut(v,ms)}else{tell('멈춤');net.freeze(v,ms);v.wake=now+ms}}
    for(const c of C)if(c?.frozen&&now>=c.wake){net.inside(c,()=>{c.w.step(Math.max(1,now-(c.wake-0)+1000))});net.thaw(c);calmAt=Math.max(calmAt,now)}
  }
  if(cur.k&&cur.k!=='camp')rooms.push(cur);const last=C.filter(Boolean).map(c=>c.F.look()),sums=C.filter(Boolean).map(c=>c.F.sum?.());
  for(const r of rooms)delete r.c;
  return{team,seed,over:over||'시간 다 됨',min:+(rooms.reduce((a,r)=>a+r.t,0)/60).toFixed(1),rooms:rooms.map(r=>({d:r.d,k:r.k,t:Math.round(r.t)})),relit:rooms.filter((r,i)=>rooms[i+1]&&rooms[i+1].d===r.d&&rooms[i+1].k===r.k).length,far:Math.max(0,...rooms.map(r=>r.d)),downs:sums.map(q=>q?.downs|0),found,log,back2,maxS,sizes,KBs:Math.round((wires.bytes||0)/(now/1000)/1024)}}
module.exports={wires,PILOT,SETUP,FAKE,gameCode};
if(require.main!==module){}
else if(process.send){process.on('message',async j=>{let r;try{r=await play(j)}catch(e){r={team:j.team,bad:e.stack}}process.send(r)})}
else{
  const teams=(process.argv[2]||'guard,stone,hunter,shade,herb,bard').split(/\s+/).map(s=>s.split(',')),N=+(process.argv[3]||4),skill=+(process.argv[4]||.7),jobs=[];for(let n=0;n<N;n++)for(const team of teams)jobs.push({team,n,skill});
  let live=Math.max(1,Math.min(+E.CPU||require('os').cpus().length,jobs.length)),bad=0;
  for(let i=live;i--;){const next=()=>{if(!jobs.length){if(!--live){console.log(bad?`문제 ${bad}가지`:'모두 OK');process.exit(bad?1:0)}return}
    const c=fork(__filename,[],{env:E,execArgv:['--max-old-space-size=3000']});c.on('message',r=>{if(r.note){console.log(r.note.slice(0,1400));return}c.kill();if(r.bad){bad++;console.log('ERR',r.team.join(),r.bad.split('\n').slice(0,5).join(' | '));return next()}bad+=r.found.length;
      console.log(`${r.team.join('+')} SEED=${r.seed} ${r.over} ${r.far}번째까지 ${r.min}분 다시 켜기 ${r.relit} 돌아온 뒤 견줌 ${r.back2} 쓰러짐 ${r.downs.join(' ')} 모두 합쳐 초당 ${r.KBs}KB${r.found.length?`  문제 ${r.found.length}가지`:'  OK'}`);if(E.LOG){console.log('  '+r.rooms.map(q=>q.d+q.k.slice(0,2)+q.t).join(' '));if(r.log.length)console.log('  '+r.log.join('\n  '));const s=r.sizes;if(s.length)console.log('  처음',JSON.stringify(s[0]),'\n  끝  ',JSON.stringify(s.at(-1)),'\n  가장 큼',JSON.stringify(r.maxS))}next()});c.send(jobs.shift())};next()}}
