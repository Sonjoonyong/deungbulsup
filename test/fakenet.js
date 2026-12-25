// 가짜 인터넷: PeerJS 중개 서버와 MQTT 서버를 흉내 내서 여러 무대(stage.js)를 한 방에 이어요. 브라우저도 npm i도 필요 없어요.
// 진짜 PeerJS와 MQTT의 순서와 오류 이름만 따라 해요. 실제 인터넷에서 되는지는 net.js로 봐요. ver.js가 써요.
// jitter=ms이면 소식마다 늦는 시간이 달라서 차례가 뒤바뀌어요(실제 연결도 차례를 지키지 않아요). tap, took, radio로 오간 양과 걸린 시간을 재요(bytes.js)
// const x=fakenet({noPeer:1}); x.add(폴더,{r:'hunter',name:'가',code:'abcde'}); await x.go(5)
const real=performance,wait=()=>new Promise(r=>setImmediate(r));
module.exports=(opt={})=>{const clock=[];clock.T=5000;const W=[],later=(ms,f)=>clock.push({at:clock.T+ms,f});
  class Em{constructor(){this.h={}}on(k,f){(this.h[k]??=[]).push(f);return this}emit(k,...a){for(const f of[...(this.h[k]||[])])f(...a)}}
  const ids=new Map(),subs=new Set();
  class Conn extends Em{constructor(p,peer,o={}){super();Object.assign(this,{provider:p,peer,metadata:o.metadata,open:false})}
    send(d){if(!this.open)throw Error('Connection is not open');const s=JSON.stringify(d),o=this.other;net.tap?.(this.provider.id,o.provider.id,s);later(30+(net.jitter?Math.random()*net.jitter:0),()=>{if(!o.open)return;const t=real.now();o.emit('data',JSON.parse(s));net.took?.(o.provider.id,real.now()-t)})}
    close(){if(this.closed)return;this.closed=1;const was=this.open;this.open=false;this.provider.conns.delete(this);if(was)this.emit('close');const o=this.other;if(o)later(20,()=>o.close())}}
  class Peer extends Em{constructor(id,o){super();if(typeof id!=='string')id=undefined;this.conns=new Set();this.id=id||'r'+Math.random().toString(36).slice(2);this.disconnected=true;this.destroyed=false;
      later(60,()=>{if(this.destroyed)return;if(net.noPeer)return this.emit('error',{type:'network'});if(ids.has(this.id))return this.emit('error',{type:'unavailable-id'});ids.set(this.id,this);this.disconnected=false;this.emit('open',this.id)})}
    connect(to,o){net.dials.push(to);if(this.disconnected){this.emit('error',{type:'disconnected'});return}const c=new Conn(this,to,o);this.conns.add(c);const T=ids.get(to);
      if(!T)later(5000,()=>{if(!this.destroyed)this.emit('error',{type:'peer-unavailable'})});if(!T||net.noRtc)return c;
      later(50,()=>{if(c.closed||T.destroyed)return;const d=new Conn(T,this.id,o);d.other=c;c.other=d;T.conns.add(d);T.emit('connection',d);later(60,()=>{if(c.closed||d.closed)return;c.open=d.open=true;d.emit('open');c.emit('open')})});return c}
    reconnect(){}destroy(){if(this.destroyed)return;this.destroyed=this.disconnected=true;if(ids.get(this.id)===this)ids.delete(this.id);for(const c of[...this.conns])c.close();this.emit('close')}}
  const hit=(f,t)=>{f=f.split('/');t=t.split('/');return f.length===t.length&&f.every((x,i)=>x==='+'||x===t[i])};
  const mqtt={connect(url,o){const c=new Em();c.connected=false;const f=new Set(),up=()=>later(80,()=>{if(net.noMqtt||c.over)return;c.connected=true;subs.add(c);c.emit('connect')}),down=()=>{c.connected=false;f.clear();subs.delete(c);c.over=1};up();
    c.has=t=>[...f].some(x=>hit(x,t));c.subscribe=t=>{for(const x of[].concat(t))f.add(x)};
    c.publish=(t,b)=>{b=Uint8Array.from(b);net.radio?.(t,b);for(const s of subs)if(s.has(t))later(70,()=>s.connected&&s.emit('message',t,b))};
    c.end=(a,b,g)=>{net.ends++;down();g?.()};c.reconnect=()=>{c.over=0;up()};return c}};
  const net={ids,dials:[],ends:0,...opt};globalThis.Peer=Peer;globalThis.mqtt=mqtt;globalThis.tale??=0;// 공개된 첫 버전에는 이야기가 없어요
  /* dir: 게임 폴더. 옛 버전에는 stage.js가 없을 수 있어서 ver.js가 넣어 줘요 */
  const add=(dir,{r='hunter',name='가',code='abcde',claude}={})=>{const w=require(dir+'/test/stage.js')({t0:clock.T});Object.assign(w.win,{Peer,mqtt,crypto:globalThis.crypto});
    w.name=name;w.toasts=[];w.win.__say=s=>w.toasts.push(s);w.run('{const f=toast;toast=s=>{window.__say(s);f(s)}}');if(!claude)w.doc.getElementById('code').value=code;w.join({r,name});W.push(w);return w};
  const leave=w=>{W.splice(W.indexOf(w),1);w.run('NET.peer?.destroy()')};
  const go=async(s,ms=25,each)=>{for(let k=Math.round(s*1000/ms);k>0;k--){clock.T+=ms;for(let i=0;i<clock.length;i++)if(clock[i].at<=clock.T)clock.splice(i--,1)[0].f();for(const w of W){each?.(w);w.step(ms)}await wait();if(k%4<1)await new Promise(r=>setTimeout(r,1))}};// 암호 계산이 끝나게 조금 쉬어요
  return{net,W,add,leave,go}};
