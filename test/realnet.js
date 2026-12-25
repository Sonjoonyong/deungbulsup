// 진짜 연결 서버: 이 컴퓨터에 PeerJS 서버(peer)와 MQTT 서버(aedes)를 켜고, 진짜 peerjs와 mqtt로 여러 무대(stage.js)를 이어요. REAL=1 node ver.js 가 써요.
// 브라우저가 없어서 마지막 데이터 길(RTCPeerConnection)만 흉내예요. 시계는 실제 시간과 같이 가요. 쓰는 법은 fakenet.js와 같아요
const need=require('./need'),fs=require('fs'),http=require('http'),PORT=+(process.env.PORT||9300);
const pcs=new Map();let seq=0,rtcOff=false;const soon=f=>setTimeout(f,15);
/* 브라우저의 사건 방식: addEventListener와 on이름 둘 다 */
class Ev extends EventTarget{fire(k,x={}){const e=Object.assign(new Event(k),x),d=Object.getOwnPropertyDescriptor(this,'on'+k);d?.value?.call(this,e);this.dispatchEvent(e)}}
const put=(o,k,value)=>Object.defineProperty(o,k,{value,configurable:true});
class Chan extends Ev{constructor(l){super();this.label=l;this.readyState='connecting';this.bufferedAmount=0}send(d){if(this.readyState!=='open')throw Error('닫힌 길');const o=this.other;d=d.buffer?d.slice().buffer:d;soon(()=>o.readyState==='open'&&o.fire('message',{data:d}))}
  close(){if(this.readyState==='closed')return;this.readyState='closed';soon(()=>{this.fire('close');this.other?.close()})}}
class RTC extends Ev{constructor(){super();this.id='pc'+ ++seq;pcs.set(this.id,this);this.iceConnectionState='new';this.signalingState='stable'}
  createDataChannel(l){this.ch=new Chan(l);soon(()=>this.fire('negotiationneeded'));return this.ch}async createOffer(){return{type:'offer',sdp:this.id}}async createAnswer(){return{type:'answer',sdp:this.id}}
  async setLocalDescription(d){put(this,'localDescription',d)}async addIceCandidate(){}
  async setRemoteDescription(d){put(this,'remoteDescription',d);const o=pcs.get(d.sdp);if(!o||rtcOff||d.type==='offer')return;
    const c=o.ch=new Chan(this.ch.label);c.other=this.ch;this.ch.other=c;for(const p of[this,o]){p.iceConnectionState='connected';p.fire('iceconnectionstatechange')}o.fire('datachannel',{channel:c});soon(()=>{for(const z of[c,this.ch])if(z.readyState==='connecting'){z.readyState='open';z.fire('open')}})}
  getConfiguration(){return{}}close(){if(this.signalingState==='closed')return;this.signalingState='closed';this.ch?.close();pcs.delete(this.id)}}
class SDP{constructor(d){Object.assign(this,d)}}
const loadPeer=()=>{const nav={userAgent:'Mozilla/5.0 Chrome/140.0.0.0 Safari/537.36',webkitGetUserMedia(){},mediaDevices:{}},win={RTCPeerConnection:RTC,RTCSessionDescription:SDP,RTCIceCandidate:SDP,navigator:nav,WebSocket,location:{protocol:'http:'},addEventListener(){}};win.window=win;
  new Function('window','self','navigator','RTCPeerConnection','RTCSessionDescription','RTCIceCandidate','WebSocket','location',fs.readFileSync(need.path('peerjs/dist/peerjs.min.js'),'utf8'))(win,win,nav,RTC,SDP,SDP,WebSocket,win.location);return win.Peer||win.peerjs.Peer};
module.exports=(opt={})=>{const port=PORT+(module.exports.n=(module.exports.n||0)+1)*3,W=[],net={dials:[],ends:0,...opt};rtcOff=!!opt.noRtc;globalThis.tale??=0;
  if(!opt.noPeer)need('peer').PeerServer({port,host:'127.0.0.1',path:'/'});
  if(!opt.noMqtt){const A=need('aedes')(),ws=need('ws'),hs=http.createServer();new ws.WebSocketServer({server:hs,handleProtocols:()=>'mqtt'}).on('connection',w=>A.handle(ws.createWebSocketStream(w)));hs.listen(port+1,'127.0.0.1')}
  const Peer=loadPeer(),M=need('mqtt'),mqtt={connect:(u,o)=>{const c=M.connect(u,o),e=c.end.bind(c),p=c.publish.bind(c);c.end=(...a)=>{net.ends++;return e(...a)};c.publish=(t,b,...a)=>p(t,Buffer.from(b),...a);return c}};globalThis.Peer=Peer;globalThis.mqtt=mqtt;
  const t0=performance.now(),T=()=>5000+performance.now()-t0;
  const add=(dir,{r='hunter',name='가',code='abcde',claude}={})=>{const w=require(dir+'/test/stage.js')({t0:T()});Object.assign(w.win,{Peer,mqtt,crypto:globalThis.crypto,PEER_OPTS:{host:'127.0.0.1',port,path:'/',config:{iceServers:[]}},RELAY_URL:`ws://127.0.0.1:${port+1}`});
    w.name=name;w.toasts=[];w.win.__say=s=>w.toasts.push(s);w.run('{const f=toast;toast=s=>{window.__say(s);f(s)}}');if(!claude)w.doc.getElementById('code').value=code;w.join({r,name});w.tick=setInterval(()=>w.step(Math.max(1,T()-w.T)),25);W.push(w);return w};
  const leave=w=>{W.splice(W.indexOf(w),1);clearInterval(w.tick);w.run('NET.peer?.destroy()')};
  return{net,W,add,leave,go:s=>new Promise(r=>setTimeout(r,s*1000))}};
