async function viaClaude(){ // 길 1: Claude 링크. 서버 없음
  NET.kind='claude';NET.msg='연결 중';
  const room=await claude.use('room');
  if(!room){NET.msg='이 화면에서는 혼자만 플레이할 수 있습니다. 초대받은 계정으로 열면 함께할 수 있습니다.';return}
  NET.put=()=>room.presence({s:ghost(),v:VER,m:mine()}).catch(()=>{}); // 옛 버전은 s만 읽어서 안내를 봐요
  const who=new Map();
  const off=()=>{NET.msg='연결할 수 없어 혼자 플레이 중';NET.dead=true;for(const id of[...S.others.keys()])gone(id)};
  room.onPeers(ch=>{for(const p of ch.left)gone(who.get(p.peer));for(const p of[...ch.joined,...ch.updated])if(!p.sameTab&&p.kind==='viewer'&&p.presence){const q=p.presence;if(q.v!==VER){q.v>VER?newer(q.v):q.s&&oldPal(9000);continue}const u=hear(q.m);if(u)who.set(p.peer,u)}},off);
  room.onConnection(c=>{NET.msg=c?'':'다시 연결 중'},off);
  if(me.in)NET.put();
}
const lib=()=>window.Peer?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';s.onload=ok;s.onerror=no;document.head.append(s)});
let tries=0;
/* 되돌려 주는 시각(e)은 받을 사람 것만 남겨요 */
const echoFor=(p,u)=>p.e?{...p,e:p.e[u]&&{[u]:p.e[u]}}:p;
/* 방장이 친구들에게 전할 소식. r이 있으면 온 소식 전체라서 옛것을 새것으로 갈아요. 덧붙이기만 하면 사라진 표시(aw=아직 안 들어옴)가 남아서, 이어하기로 돌아온 친구가 방장 말고는 아무에게도 안 보여요 */
const passOn=(w,p)=>p.r===undefined||!w?{...w,e:undefined,nk:undefined,...p}:{en:w.en,rk:w.rk,cr:w.cr,...p};
/* 방장이 말없이 사라지면 서버에는 그 이름이 1분쯤 남아서, 아무도 새 방장이 못 되고 불러도 대답이 없어요. 그때는 다음 이름(-2, -3)으로 모여요.
   그 방장은 첫 이름이 풀리는 대로 함께 맡고, 첫 이름에 살아 있는 방장이 있으면 그쪽으로 옮겨 가요. 그래서 끝에는 늘 첫 이름 하나로 모여요 */
let nameAt=0,hush=0; // nameAt=지금 두드리는 이름, hush=잘 되던 방장이 조용해져서 다시 잇는 중
async function viaCode(code){ // 길 2: 방 코드. 먼저 온 사람이 방장이고, 방장이 나가면 남은 사람이 방장을 이어받아요
  NET.kind='code';NET.code=code;NET.put=()=>{};NET.drop=null;if(!NET.msg)NET.msg=`방 코드 ${code} · 연결 중`;
  try{await lib()}catch{NET.msg='인터넷 연결이 없어 혼자 플레이 중';return}
  const opt=window.PEER_OPTS||{config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}]}},first=roomOf(VER)+'-'+code,at=nameAt,hostId=first+(at?'-'+(at+1):'');let over=false;
  const again=next=>{if(over)return;over=true;nameAt=next===1?(at+1)%3:0;NET.put=()=>{};NET.drop=null;NET.peer?.destroy();NET.spare?.destroy();NET.spare=null; // 다시 잇는 동안 친구는 그대로 두고, 8초 넘게 소식이 없을 때만 나간 것으로 봐요
    NET.msg=tries>=3?'친구와 연결할 수 없습니다. 한 명이 와이파이와 데이터를 바꿔 다시 접속해 보세요':`방 코드 ${code} · 다시 연결 중`;setTimeout(()=>viaCode(code),next===1?100:tries>=3?45000:tries?900+Math.random()*1600:250+Math.random()*700)};
  NET.again=()=>again();const host=NET.peer=new Peer(hostId,opt);
  host.on('open',()=>{if(NET.put.on)return;const conns=new Map(),last=new Map(),seen=new Map();let hidAt=-1e9;tries=0;hush=0;NET.role='host';knock(code,host);
    NET.msg=`방 코드 ${code} · 친구를 기다리는 중`;NET.drop=u=>{for(const[id,p]of last)if(p.u===u){conns.get(id)?.close();conns.delete(id);last.delete(id)}};
    const welcome=c=>{if(c.metadata?.nv){newer(c.metadata.nv);return}if(c.metadata?.ask)return; // 새 버전이 알려 주러 왔어요. 자리는 안 차지해요
      if(conns.size>=5){c.on('open',()=>{c.send({full:1});setTimeout(()=>c.close(),400)});return} // 꽉 찼다고 알려 줘요
      c.on('open',()=>{conns.set(c.peer,c);(packed.clear(),sentEn.clear(),sentMate.clear())});c.on('data',d=>{if(Array.isArray(d?.fw)&&NET.mq===0)for(const q of d.fw.slice(0,4))hear(q,'far');if(d?.p){seen.set(c.peer,performance.now());const p=fat(d.p),u=p.u,was=last.get(c.peer);if(was&&was.u===u&&p.q<=was.q&&was.q-p.q<500)return; // 차례가 뒤바뀐 옛 소식
        if(typeof u==='string'&&last.get(c.peer)?.u!==u)for(const[id,q]of[...last])if(q.u===u&&id!==c.peer){const old=conns.get(id);conns.delete(id);last.delete(id);old?.close()} // 다시 들어온 친구의 옛 연결은 치워서 자리를 비워요
        if(hear(p)||last.has(c.peer))last.set(c.peer,passOn(was,p));lastStr='';const T=performance.now();if(document.hidden&&T-hidAt>30){hidAt=T;NET.put()}}}); // 화면이 꺼져 있으면 소식이 올 때 전해 줘요
      const bye=()=>{const u=last.get(c.peer)?.u;conns.delete(c.peer);last.delete(c.peer);if(u)gone(u,'p2p')};c.on('close',bye);c.on('error',bye)};host.on('connection',welcome);
    /* 다음 이름을 쓰는 방장: 첫 이름을 가끔 두드려요 */
    let wait=3000;const claim=()=>{if(over)return;const q=new Peer(first,opt),end=()=>{q.destroy();wait=Math.min(wait*1.6,45000);if(!over)setTimeout(claim,wait)};let done=0;
      q.on('open',()=>{if(over){q.destroy();return}done=1;NET.spare=host;NET.peer=q;q.on('connection',welcome);q.on('error',()=>{});knock(code,q)});
      q.on('error',e=>{if(done)return;done=1;if(over||e.type!=='unavailable-id'){end();return}q.destroy();const z=new Peer(opt);let ok=0;const off=()=>{if(ok)return;ok=1;z.destroy();end()};z.on('error',off);setTimeout(off,12000);
        z.on('open',()=>{const c=z.connect(first,{serialization:'json',metadata:{ask:1}});c.on('open',()=>{if(ok)return;ok=1;z.destroy();again()})})})};
    if(at)setTimeout(claim,wait);
    const sent=new Map();let lastWho=0;
    NET.put=()=>{if(!conns.size)return;const T=performance.now();for(const[id,q]of[...last])if(T-(seen.get(id)??T)>9000){conns.get(id)?.close();conns.delete(id);last.delete(id);seen.delete(id)} // 소식이 끊긴 친구를 다른 친구들에게 계속 전하지 않아요
      const out=[[null,pack(mine(true))]],who=T-lastWho>700?[uid,...[...last.values()].map(q=>q.u)]:undefined;if(who)lastWho=T;
      for(const[id,q]of last)if(sent.get(id)!==q.q){sent.set(id,q.q);out.push([id,pack(q)])}else if(who)out.push([id,netStill(q)]); // 이미 전한 소식은 받는 쪽이 버려요. 아직 있다는 것만 알려요
      const far=ferry([...last.values()].map(q=>q.u)),fed=ferryNew(far);if(who)who.push(...far.map(o=>o.u))
      for(const[id,c]of conns)if(c.open){const u=last.get(id)?.u;c.send({all:[...out.filter(q=>q[0]!==id).map(q=>echoFor(q[1],u)),...(fed.length&&last.get(id)?.mq===0?fed:[])],who,nv:NET.nv})}};NET.put.on=1});
  host.on('error',er=>{if(over)return;if(NET.peer!==host)return;if(er.type==='unavailable-id'){NET.put=()=>{};host.destroy();guest()}
    else if(er.type!=='peer-unavailable'&&er.type!=='network'&&er.type!=='disconnected'&&er.type!=='webrtc'){tries++;again()}});
  function guest(){const p=NET.peer=new Peer(opt);NET.role='guest';let up=0,heard=0,beat=0,boss=null;
    /* 방장의 화면이 갑자기 꺼지면 끊겼다는 소식도 안 와요. 4.5초 조용하면 스스로 다시 이어요 */
    const watch=setInterval(()=>{if(over){clearInterval(watch);return}const T=performance.now();if(document.hidden||T-beat>2500)heard=T;beat=T;if(up&&T-heard>4500){hush=1;again()}},500);
    p.on('open',()=>{const c=p.connect(hostId,{serialization:'json'});
      setTimeout(()=>{if(up||over)return;if(at===2)tries++;again(1)},hush?4000:15000); // 대답이 없으면 다음 이름으로
      c.on('open',()=>{up=heard=performance.now();tries=hush=0;NET.msg=`방 코드 ${code}`;(packed.clear(),sentEn.clear(),sentMate.clear());NET.put=()=>{if(!c.open)return;const m={p:pack(mine(true))},b=S.others.get(boss);if(b?.mq===0&&bridge()){const L=ferryNew(ferry([]));if(L.length)m.fw=L}c.send(m)};NET.put()});
      c.on('data',d=>{if(d?.full)NET.full=1;if(!Array.isArray(d?.all))return;NET.full=0;heard=performance.now();newer(d.nv);for(const q of d.all.slice(0,8))hear(q);if(Array.isArray(d.who)){boss=NET.boss=d.who[0];if(heard-up>4000)for(const[id,o]of[...S.others])if(o.p2p&&!d.who.includes(id))gone(id,'p2p')}});
      c.on('close',()=>{if(over)return;if(boss)gone(boss,'p2p');again()})});
    p.on('error',e2=>{if(e2.type==='network'&&up)return;if(e2.type!=='peer-unavailable')tries++;again()})}
}
/* 다리: 직접 연결이 막힌 사람(우회로로만 와요)과 우회로가 막힌 사람(mq=0)은 서로 못 봐요. 둘 다 되는 한 사람이 양쪽에 전해 줘요. 방장이 되면 방장이, 아니면 번호가 가장 앞선 사람이 해요 */
const bridge=()=>{if(NET.mq!==1)return false;if(NET.role==='host')return true;const T=performance.now(),L=[...S.others.values()].filter(o=>o.r&&T-(o.p2p??-1e9)<3000);return L.some(o=>o.mq===0)&&!L.some(o=>o.mq===1&&(o.u===NET.boss||o.u<uid))};
/* 직접 연결로는 안 보이고 다른 길로만 오는 사람들 */
const ferry=has=>{const T=performance.now();return[...S.others.values()].filter(o=>o.full&&!has.includes(o.u)&&T-o.at<3000&&T-(o.p2p??-1e9)>1500)};
/* 다리로 보내는 소식은 늘 온전하게, 새것만(우회로 소식은 1초에 열 번쯤이에요) */
const ferried=new Map(),ferryNew=L=>L.filter(o=>ferried.get(o.u)!==o.q&&ferried.set(o.u,o.q)).map(o=>slim({...o.full,rk:o.rkQ,cr:undefined,e:undefined,h:undefined}));
const netStill=q=>{const z={u:q.u};for(const k of MOVE)z[k]=q[k];return slim(z)};
/* 우회로: 직접 연결이 막힌 사이에서만 공용 MQTT 시험 서버를 거쳐요. 내용은 방 코드로 잠가서 보내요 */
async function relay(code){
  NET.mq=0;
  if(!window.crypto?.subtle)return;
  try{if(!window.mqtt)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js';s.onload=ok;s.onerror=no;document.head.append(s)})}catch{return}
  const sha=x=>crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)),hash=[...new Uint8Array(await sha('room:'+code))].slice(0,10).map(b=>b.toString(16).padStart(2,'0')).join(''),topic=v=>roomOf(v)+'/'+hash,room=topic(VER);
  const key=await crypto.subtle.importKey('raw',await sha('key:'+code),'AES-GCM',false,['encrypt','decrypt']);
  const seal=async o=>{const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(JSON.stringify(o)))),b=new Uint8Array(12+d.length);b.set(iv);b.set(d,12);return b};
  const unseal=async b=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))));
  const me2=room+'/'+uid,c=mqtt.connect(window.RELAY_URL||'wss://broker.emqx.io:8084/mqtt',{clientId:'db'+uid+Math.random().toString(36).slice(2,7),clean:true,keepalive:25,reconnectPeriod:4000,will:{topic:me2,payload:await seal({bye:uid}),qos:0}});
  let since=performance.now(),busy=false;const olds=overhear(c,topic,seal,unseal);
  c.on('error',()=>{});c.on('close',()=>{NET.mq=0});c.on('connect',()=>{NET.mq=1;since=performance.now();c.subscribe(room+'/+');c.subscribe(olds.topics)});
  c.on('message',async(t,b)=>{if(b.length>9000||t===me2)return;try{b=new Uint8Array(b);if(await olds.hear(t,b))return;const o=await unseal(b);if(o.nv)newer(o.nv);else if(o.bye){if(t===room+'/'+o.bye)left(o.bye)}else{const u=o.u===uid?null:hear(o,'relay');if(u&&Array.isArray(o.h))S.others.get(u).sees=o.h.includes(uid)}}catch{}});
  /* 우회로에서 나갔다고 해도 직접 연결로 소식이 오고 있으면 우회로만 끊긴 거예요. 잠깐 보고 정해요 */
  const left=id=>{const q=S.others.get(id);if(!q){NET.drop?.(id);return}q.relay=-1e9;const T=performance.now(),off=()=>{gone(id);NET.drop?.(id)};if(T-(q.p2p??-1e9)>1500)off();else setTimeout(()=>{const z=S.others.get(id);if(z&&performance.now()-Math.max(z.at,z.relay)>1500)off()},2000)};
  const viaR=()=>[...S.others.values()].filter(o=>performance.now()-(o.relay??-1e9)<6000);
  const told=new Map();
  NET.relay=async()=>{if(!c.connected)return;const T=performance.now(),far=viaR(),h=far.map(o=>o.u);c.publish(me2,await seal({...mine(),h}));
    if(bridge()&&far.some(o=>T-(o.p2p??-1e9)>1500))for(const o of S.others.values())if(o.mq===0&&o.full&&T-(o.p2p??-1e9)<1500&&told.get(o.u)!==o.q){told.set(o.u,o.q);c.publish(room+'/'+o.u,await seal({...o.full,rk:undefined,cr:undefined,e:undefined,h}))}};
  /* 나는 상대가 보이는데 상대는 나를 못 보면(공용 서버끼리 소식이 늦을 때) 다시 접속해서 다른 서버로 옮겨 가요 */
  setInterval(()=>{if(!c.connected||busy||performance.now()-since<4500)return;const T=performance.now(),deaf=viaR().some(o=>T-(o.p2p??-1e9)>3000&&!o.sees),lost=NET.role==='guest'&&!S.others.size;
    if(deaf||lost){busy=true;c.end(false,{},()=>{busy=false;c.reconnect()})}},1000);
  addEventListener('pagehide',()=>c.end(true));
}
let lastRelay=0;
function viaRelay(t){if(!me.in&&!me.out||!NET.relay)return; // 대기방은 lobSend가 보내요
 const T=performance.now();let need=false;for(const o of S.others.values())if(T-(o.relay??-1e9)<6000&&T-(o.p2p??-1e9)>1500)need=true;
  if(t-lastRelay>(need?(NET.hurry?.03:.1):2)){lastRelay=t;NET.hurry=0;NET.relay().catch(()=>{})}}
/* 다른 앱을 보고 돌아오면 연결을 되살려요 */
const wakeNet=()=>{if(document.hidden||NET.kind!=='code'||!NET.peer)return;for(const o of S.others.values())o.at=performance.now();if(NET.peer.disconnected&&!NET.peer.destroyed)try{NET.peer.reconnect()}catch{}};
document.addEventListener('visibilitychange',wakeNet);setInterval(wakeNet2,2000);
function wakeNet2(){if(!document.hidden&&NET.kind==='code'&&NET.peer?.destroyed)NET.again?.();else if(!document.hidden&&NET.kind==='code'&&NET.peer?.disconnected&&!NET.peer.destroyed)try{NET.peer.reconnect()}catch{}}
addEventListener('pagehide',()=>NET.kind==='code'&&NET.peer?.destroy());
addEventListener('pageshow',e=>{if(e.persisted&&NET.kind==='code'){NET.spare?.destroy();NET.spare=null;viaCode(NET.code);relay(NET.code)}});
let lastPut=0,lastStr='',lastM=null; // 움직이는 중이면 견줄 것도 없이 보내요
let lastKeys=0;
/* 하던 판에서 직업을 바꾸는 동안(me.out)에도 보내요. 방장이 멈추면 친구들끼리도 끊겨요 */
function share(t){if(!me.in&&!me.out)return;const kb=keysOf(),now2=me.acted||kb!==lastKeys;if(!now2&&t-lastPut<.032)return;
  const m=core(),go=now2||m.x!==lastM?.x||m.y!==lastM.y,s=go?'':JSON.stringify(m);if(!go&&s===lastStr&&t-lastPut<.5)return;lastKeys=kb;if(me.acted)lastRelay=Math.min(lastRelay,t-.05);me.acted=0;if(now2)NET.hurry=1;lastPut=t;lastStr=s;lastM=coreNow=m;NET.put();coreNow=null}
