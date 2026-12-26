// 브라우저 없이 Node에서 게임을 돌리는 바탕. 화면(DOM)은 흉내만 내고, 시계는 우리가 돌려요. duel.js가 써요 (stage.js와는 다른, 더 얇은 무대)
// const S=stage({paint:캔버스 만드는 함수}); const w=S.open(); w.run('게임 안에서 실행할 글') ; S.T+=25; w.frame()
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),files=[...html.matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]);
const hiddenIds=new Set([...html.matchAll(/<[a-z]+[^>]*\bid="([^"]+)"[^>]*>/g)].filter(m=>/\shidden[\s>=]/.test(m[0])).map(m=>m[1]));
const nop=()=>{},grad={addColorStop:nop},mat={a:1,d:1,e:0,f:0};
const ctxOf=c=>new Proxy({canvas:c},{get:(o,k)=>k in o?o[k]:k==='measureText'?s=>({width:String(s).length*8}):/^create.*(Gradient|Pattern)$/.test(k)?()=>grad:k==='getTransform'?()=>mat:k==='getImageData'?(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}):nop,set:(o,k,v)=>(o[k]=v,true)});
class NoPath{constructor(){return new Proxy(this,{get:()=>nop})}}
class El{
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.attrs={};this.hidden=false;this.value='';this.text='';this.parentNode=null;this.on={};this.width=300;this.height=150;
    this.style=new Proxy({setProperty:nop,removeProperty:nop},{get:(o,k)=>o[k]??'',set:(o,k,v)=>(o[k]=v,true)});const S=this.cls=new Set();
    this.classList={add:(...a)=>a.forEach(x=>S.add(x)),remove:(...a)=>a.forEach(x=>S.delete(x)),toggle:(k,v)=>{v??=!S.has(k);v?S.add(k):S.delete(k);return v},contains:k=>S.has(k)};
    this.offsetLeft=this.offsetTop=this.scrollTop=0;this.offsetWidth=this.clientWidth=100;this.offsetHeight=this.clientHeight=40}
  get className(){return[...this.cls].join(' ')}set className(v){this.cls.clear();for(const k of String(v).split(/\s+/))if(k)this.cls.add(k)}
  get textContent(){return this.children.length?this.children.map(c=>c.textContent).join(''):this.text}set textContent(v){this.children=[];this.text=String(v)}
  set innerHTML(v){this.children=[];const st=[this];for(const m of String(v).matchAll(/<(\/?)([a-z][a-z0-9]*)([^>]*?)(\/?)>|([^<]+)/gi)){if(m[5]){const t=new El('#t');t.text=m[5];st.at(-1).append(t)}else if(m[1]){if(st.length>1)st.pop()}else{const e=new El(m[2]);for(const a of m[3].matchAll(/([a-z-]+)(?:="([^"]*)")?/gi))e.setAttribute(a[1],a[2]??'');st.at(-1).append(e);if(!m[4]&&!/^(br|img|input|path|circle)$/i.test(m[2]))st.push(e)}}}
  get firstElementChild(){if(!this.children.length)this.append(new El());return this.children.find(c=>c.tagName!=='#T')||null}
  get innerHTML(){return''}get firstChild(){return this.children[0]||null}get lastChild(){return this.children.at(-1)||null}get parentElement(){return this.parentNode}get childNodes(){return this.children}
  setAttribute(k,v){this.attrs[k]=v;if(k==='class')this.className=v;else if(k==='id')this.id=v;else if(k.startsWith('data-'))this.dataset[k.slice(5)]=v}getAttribute(k){return this.attrs[k]??null}removeAttribute(k){delete this.attrs[k]}hasAttribute(k){return k in this.attrs}
  append(...L){for(let c of L){if(typeof c==='string'){const t=new El('#t');t.text=c;c=t}c.remove?.();c.parentNode=this;this.children.push(c)}}appendChild(c){this.append(c);return c}prepend(c){c.parentNode=this;this.children.unshift(c)}
  after(...L){for(const c of L){c.parentNode=this.parentNode}}before(){}replaceChildren(...L){this.children=[];this.append(...L)}remove(){const p=this.parentNode;if(p){p.children=p.children.filter(c=>c!==this);this.parentNode=null}}
  all(L=[]){for(const c of this.children){L.push(c);c.all?.(L)}return L}
  matches(s){return s.split(',').some(p=>{const m=p.trim().split(/\s+/).at(-1).match(/^([a-z0-9]*)((?:[#.][\w-]+|\[[^\]]+\])*)$/i);if(!m)return false;if(m[1]&&m[1].toUpperCase()!==this.tagName)return false;return[...m[2].matchAll(/([#.])([\w-]+)|\[([\w-]+)(?:=["']?([^"'\]]*)["']?)?\]/g)].every(q=>q[1]==='#'?this.id===q[2]:q[1]==='.'?this.cls.has(q[2]):q[4]===undefined?q[3]in this.attrs:this.attrs[q[3]]===q[4])})}
  querySelectorAll(s){return this.all().filter(e=>e.matches(s))}querySelector(s){return this.querySelectorAll(s)[0]||null}closest(s){let e=this;while(e&&!(e.matches?.(s)))e=e.parentNode;return e}
  addEventListener(k,f){(this.on[k]??=[]).push(f)}removeEventListener(){}dispatch(k,e={}){const v={preventDefault:nop,stopPropagation:nop,stopImmediatePropagation:nop,target:this,...e};this['on'+k]?.(v);for(const f of this.on[k]||[])f(v)}click(){this.dispatch('click')}requestSubmit(){this.dispatch('submit')}
  getContext(){return this.ctx??=ctxOf(this)}getBoundingClientRect(){return{x:0,y:0,left:0,top:0,width:100,height:40}}animate(){return{cancel:nop,finished:Promise.resolve(),onfinish:null}}getAnimations(){return[]}focus(){}blur(){}scrollIntoView(){}setPointerCapture(){}toDataURL(){return''}cloneNode(){return new El(this.tagName)}
}
/* 묶여 있으면(tools/pack.js) 묶기 전 목록을 봐요 */
const load=root=>[...fs.readFileSync(path.join(root,fs.existsSync(path.join(root,'pack/index.src.html'))?'pack/index.src.html':'index.html'),'utf8').matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>fs.readFileSync(path.join(root,m[1]),'utf8')+`\n//# ${m[1]}\n`).join(''),src=load(ROOT);
module.exports=({paint,width=900,height=500}={})=>{
  const S={T:5000,wins:[],Path2D:null,open(code=src){
    const ids=new Map(),body=new El('body'),store=new Map();let raf=[];
    const get=id=>{let e=ids.get(id);if(!e){e=paint&&id==='view'?paint(width,height):new El(/^(name|code)$/.test(id)?'input':'div');if(paint&&id==='view'){e.style={};e.addEventListener=nop}e.id=id;e.hidden=hiddenIds.has(id);e.parentNode??=new El();ids.set(id,e)}return e};
    const make=t=>t==='canvas'&&paint?Object.assign(paint(300,150),{style:{},dataset:{}}):new El(t);
    const document={getElementById:get,createElement:make,createElementNS:(n,t)=>make(t),createTextNode:s=>{const t=new El('#t');t.text=s;return t},addEventListener:nop,removeEventListener:nop,querySelector:s=>s[0]==='#'?get(s.slice(1)):body.querySelector(s),querySelectorAll:s=>body.querySelectorAll(s),body,head:new El('head'),documentElement:new El('html'),hidden:false,visibilityState:'visible',activeElement:null,fonts:{ready:Promise.resolve(),load:()=>Promise.resolve([])}};
    const localStorage=new Proxy({getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},{get:(o,k)=>k in o?o[k]:store.get(k),set:(o,k,v)=>(store.set(k,String(v)),true),deleteProperty:(o,k)=>(store.delete(k),true)});
    const window={PEER_OPTS:{},document,innerWidth:width,innerHeight:height,devicePixelRatio:1,__draw:!!paint},performance={now:()=>S.T};
    const env={window,document,localStorage,sessionStorage:{},performance,navigator:{userAgent:'node',maxTouchPoints:0,clipboard:{}},location:{hash:'',href:'http://x/',pathname:'/',search:'',protocol:'http:',reload:nop},history:{replaceState:nop},screen:{},matchMedia:()=>({matches:false,addEventListener:nop}),addEventListener:nop,removeEventListener:nop,requestAnimationFrame:f=>raf.push(f),cancelAnimationFrame:nop,setTimeout:()=>0,clearTimeout:nop,setInterval:()=>0,clearInterval:nop,innerWidth:width,innerHeight:height,devicePixelRatio:1,scrollTo:nop,getComputedStyle:()=>({}),fetch:()=>Promise.reject(Error('no net')),MutationObserver:class{observe(){}disconnect(){}},Worker:undefined,Path2D:S.Path2D||NoPath,Image:class{},AudioContext:undefined,confirm:()=>true,alert:nop};
    env.globalThis=env.self=env.top=window;const f=new Function(...Object.keys(env),'__OUT',code+'\n__OUT.run=(s,a)=>eval(s);');
    const w={window,get,tick(){const L=raf;raf=[];for(const f of L)f(S.T)}};f(...Object.values(env),w);S.wins.push(w);return w}};return S};
module.exports.El=El;module.exports.load=load; // load(다른 폴더)로 옛 버전의 글을 읽어 open에 주면 섞어서 시험할 수 있어요
