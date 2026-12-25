// 브라우저가 없는 곳에서 시험을 돌리는 가벼운 흉내. LITE=1 node save.js 처럼 써요.
// 화면은 그리지 않고, 친구 연결은 진짜 PeerJS 대신 아래의 Peer가 이어 줘요. 게임 코드는 그대로예요. 그림, 소리, 실제 인터넷은 진짜 브라우저로 봐야 해요
const fs=require('fs'),vm=require('vm'),path=require('path'),root=path.join(__dirname,'..');
const find=n=>{for(const d of[__dirname+'/node_modules',process.env.DBS_NODE,'/opt/node-tools/node_modules'].filter(Boolean))if(fs.existsSync(d+'/'+n))return require(d+'/'+n);throw Error('없음: '+n)};
const LAG=+(process.env.LAG||25),compiled=new Map(),html=()=>fs.readFileSync(root+'/index.html','utf8');
const code=f=>{const p=root+'/'+f,k=p+fs.statSync(p).mtimeMs;if(!compiled.has(k))compiled.set(k,new vm.Script(fs.readFileSync(p,'utf8'),{filename:f}));return compiled.get(k)};
/* 무엇을 해도 되는 가짜 그림판 */
const paint=c=>{const st={canvas:c},f=()=>{};return new Proxy(st,{get:(o,k)=>k in o?o[k]:k==='measureText'?s=>({width:String(s).length*8}):k==='getTransform'?()=>({a:1,b:0,c:0,d:1,e:0,f:0}):/^create/.test(String(k))||k==='getImageData'?(...a)=>({addColorStop:f,setTransform:f,width:a[2]||1,height:a[3]||1,data:new Uint8ClampedArray(4*Math.max(1,Math.abs((k==='createImageData'?a[0]*a[1]:a[2]*a[3])|0)))}):f,set:(o,k,v)=>{o[k]=v;return true}})};
const store=m=>new Proxy({},{get:(_,k)=>k==='getItem'?i=>m.get(i)??null:k==='setItem'?(i,v)=>{m.set(i,String(v))}:k==='removeItem'?i=>{m.delete(i)}:k==='clear'?()=>m.clear():m.get(k),set:(_,k,v)=>{m.set(k,String(v));return true},has:(_,k)=>m.has(k),deleteProperty:(_,k)=>{m.delete(k);return true},ownKeys:()=>[...m.keys()],getOwnPropertyDescriptor:(_,k)=>m.has(k)?{value:m.get(k),writable:true,enumerable:true,configurable:true}:undefined});
/* 연결: PeerJS처럼 이름 하나에 한 사람, 없는 이름을 부르면 peer-unavailable */
const net=new Map();let seq=0;
class Emit{constructor(){this.h={}}on(k,f){(this.h[k]??=[]).push(f);return this}emit(k,...a){for(const f of this.h[k]||[])try{f(...a)}catch(e){console.log('ERR 연결',k,e.stack?.split('\n').slice(0,3).join('|'))}}}
const later=(f,ms=LAG)=>setTimeout(f,ms).unref?.();
class Conn extends Emit{constructor(own,peer){super();this.own=own;this.peer=peer;this.open=false;this.dead=false}
  send(d){if(!this.open)return;const s=JSON.stringify(d),o=this.other;later(()=>{if(o.open&&!o.own.frozen)o.emit('data',o.own.win?o.own.win.JSON.parse(s):JSON.parse(s))})}
  close(quiet){if(this.dead)return;this.dead=true;this.open=false;const o=this.other;later(()=>{if(!quiet)this.emit('close');if(o&&!o.dead){o.dead=true;o.open=false;o.emit('close')}})}}
const peerOf=win=>class Peer extends Emit{constructor(a,b){super();this.win=win;const id=typeof a==='string'?a:'p'+ ++seq;this.id=id;this.conns=[];this.destroyed=this.disconnected=false;later(()=>{if(this.destroyed)return;if(net.has(id)){this.emit('error',{type:'unavailable-id'});return}net.set(id,this);this.up=true;this.emit('open',id)})}
  connect(id){const c=new Conn(this,id);this.conns.push(c);later(()=>{const o=net.get(id);if(this.destroyed||c.dead)return;if(!o||o.destroyed){this.emit('error',{type:'peer-unavailable'});return}const d=new Conn(o,this.id);c.other=d;d.other=c;o.conns.push(d);o.emit('connection',d);later(()=>{if(c.dead||d.dead)return;c.open=d.open=true;d.emit('open');c.emit('open')})},LAG*2);return c}
  destroy(){if(this.destroyed)return;this.destroyed=this.disconnected=true;if(net.get(this.id)===this)net.delete(this.id);for(const c of this.conns)c.other&&c.close()}
  reconnect(){this.disconnected=false}};
class Page{constructor(ctx,o){this.ctx=ctx;this.o=o;this.init=[];this.on_={};this.ses=new Map();this.url=''}
  on(k,f){(this.on_[k]??=[]).push(f)}context(){return this.ctx}async addInitScript(f,a){this.init.push([f,a])}async route(){}async waitForTimeout(ms){await new Promise(r=>setTimeout(r,ms))}async screenshot(){}
  shut(){const w=this.win;if(!w)return;this.win=null;try{w.dispatchEvent(new w.Event('pagehide'))}catch{}for(const p of[...net.values()])if(p.win===w)p.destroy();w.__dead=true;setTimeout(()=>w.close(),LAG+5)}
  async goto(url){this.shut();this.url=url;if(url==='about:blank')return;
    const{JSDOM,VirtualConsole}=find('jsdom'),vc=new VirtualConsole(),me=this,src=html(),err=e=>{for(const f of me.on_.pageerror||[])f(e)};
    vc.on('jsdomError',e=>{if(/navigation/i.test(e.message)){if(me.win===win&&!me.going){me.going=1;const u=win.location.href;setTimeout(()=>{me.going=0;if(me.win===win)me.goto(u)},0)}}else err(e.detail||e.cause||e)});vc.on('log',(...a)=>console.log('화면:',...a));
    const files=[...src.matchAll(/<script src="([^"?]+)[^>]*><\/script>/g)].map(q=>q[1]);
    const dom=new JSDOM(src.replace(/<script src=[^>]*><\/script>/g,'').replace(/<link [^>]*>/g,''),{url:url.replace(/^file:.*/,'http://127.0.0.1/'),runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(w){
      w.matchMedia=q=>({matches:!!me.o.hasTouch&&/coarse/.test(q),addEventListener(){},addListener(){}});w.HTMLCanvasElement.prototype.getContext=function(){return this.__g??=paint(this)};w.Path2D=function(){return new Proxy({},{get:()=>()=>{}})};
      w.Element.prototype.animate=()=>({finished:Promise.resolve(),cancel(){},finish(){},play(){},set onfinish(f){setTimeout(f,0)}});w.Element.prototype.getAnimations=()=>[];w.Element.prototype.setPointerCapture=()=>{};
      w.scrollTo=()=>{};w.AudioContext=w.Worker=undefined;w.Response=Response;w.Blob=Blob;w.CompressionStream=CompressionStream;w.DecompressionStream=DecompressionStream;w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.Uint8Array=Uint8Array;
      Object.defineProperty(w,'localStorage',{value:store(me.ctx.local),configurable:true});Object.defineProperty(w,'sessionStorage',{value:store(me.ses),configurable:true});Object.defineProperty(w,'crypto',{value:{getRandomValues:b=>crypto.getRandomValues(b)},configurable:true}); // subtle이 없으면 우회로는 켜지지 않아요
      w.innerWidth=me.o.viewport?.width||1280;w.innerHeight=me.o.viewport?.height||720;w.Peer=peerOf(w)}});
    const win=this.win=dom.window,cx=this.cx=dom.getInternalVMContext();win.addEventListener('unhandledrejection',e=>err(e.reason));
    for(const[f,a]of this.init)vm.runInContext(`(${f})(${JSON.stringify(a)??''})`,cx);
    for(const f of files)try{code(f).runInContext(cx)}catch(e){err(Object.assign(new Error(f+': '+e.message),{stack:e.stack}))}
    vm.runInContext('if(!window.__draw){draw=()=>{};drawTitle=()=>{}}',cx)}
  async evaluate(f,a){const w=this.win;if(!w)throw Error('닫힌 화면');const v=await vm.runInContext(typeof f==='string'?f:`(${f})(${a===undefined?'':JSON.stringify(a)})`,this.cx);return v===undefined?undefined:JSON.parse(JSON.stringify(v)??'null')}
  get keyboard(){return{press:async k=>{await this.evaluate(k=>{const o={key:k==="Space"?' ':k,code:k==='Shift'?'ShiftLeft':/^[a-z]$/i.test(k)?'Key'+k.toUpperCase():k,bubbles:true,cancelable:true};for(const t of['keydown','keyup'])(document.activeElement||document.body).dispatchEvent(new KeyboardEvent(t,o))},k)}}}
  async click(q,o={}){await this.evaluate(([q,p])=>{const e=document.querySelector(q),b={bubbles:true,cancelable:true,clientX:p?.x||0,clientY:p?.y||0};if(!e||e.closest('[hidden]'))throw Error('안 보이는 단추: '+q);e.dispatchEvent(new MouseEvent('pointerdown',b));e.dispatchEvent(new MouseEvent('pointerup',b));e.dispatchEvent(new MouseEvent('click',b))},[q,o.position])}
  async close(){this.shut()}}
class Ctx{constructor(o){this.o=o;this.local=new Map();this.pages=[]}async newPage(){const p=new Page(this,this.o);this.pages.push(p);return p}async close(){for(const p of this.pages)p.shut()}}
let on=0; // 연 것을 다 닫으면 끝나요
exports.chromium={launch:async()=>{const all=[],add=o=>{const c=new Ctx(o);all.push(c);return c};on++;return{newContext:async(o={})=>add(o),newPage:async(o={})=>add(o).newPage(),close:async()=>{for(const c of all)await c.close();if(!--on)setTimeout(()=>{if(!on)process.exit()},300)}}}};
exports.PeerServer=()=>{};
