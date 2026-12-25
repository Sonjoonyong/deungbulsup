// 브라우저 없이 게임을 통째로 돌리는 무대. 화면 요소는 흉내만 내고, 그림은 버리거나(빠름) @napi-rs/canvas로 진짜로 그려요
// const w=stage({art:1,w:1280,h:720}); w.run('게임 안의 코드'); w.go(초) 로 시계를 돌려요
const fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..');
const HTML=fs.readFileSync(path.join(ROOT,'index.html'),'utf8'),FILES=[...HTML.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
const CODE=()=>FILES.map(f=>fs.readFileSync(path.join(ROOT,f),'utf8')).join('\n;');
const VOID=new Set('area base br col embed hr img input link meta source track wbr'.split(' '));
const un=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
const noop=()=>{};
/* 그림을 버리는 붓 */
const fade={addColorStop:noop},NULLCTX=c=>{const o={canvas:c,createLinearGradient:()=>fade,createRadialGradient:()=>fade,createPattern:()=>fade,measureText:s=>({width:String(s).length*9}),getTransform:()=>({a:1,b:0,c:0,d:1,e:0,f:0}),getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4),width:w,height:h})};
  for(const k of'save restore translate rotate scale transform setTransform resetTransform beginPath closePath moveTo lineTo quadraticCurveTo bezierCurveTo arc arcTo ellipse rect roundRect fill stroke clip fillRect strokeRect clearRect fillText strokeText drawImage setLineDash putImageData'.split(' '))o[k]=noop;return o};
const PATH=()=>{class P{}for(const k of'moveTo lineTo quadraticCurveTo bezierCurveTo arc arcTo ellipse rect roundRect closePath addPath'.split(' '))P.prototype[k]=noop;return P};
module.exports=(o={})=>{
  const real=o.art?require(require('./need').path('@napi-rs/canvas')):null;// 여기에는 게임 글꼴(woff2)을 읽는 길이 없어서 한글이 나오는 다른 글꼴로 바꿔 그려요. 글자 모양은 실제와 달라요
  let T=o.t0||5000,frames=[],timers=[],tid=0;const errs=[];
  const on=new Map(),fire=(m,k,e)=>{for(const f of[...(m.get(k)||[])])typeof f==='function'?f(e):f.handleEvent(e)},listen=m=>({addEventListener(k,f){m.get(k)?.push(f)||m.set(k,[f])},removeEventListener(k,f){m.set(k,(m.get(k)||[]).filter(g=>g!==f))}});
  const ids=new Map();
  class El{constructor(t){this.tagName=t.toUpperCase();this.kids=[];this.parentNode=null;this.attr={};this.hidden=false;this.on=new Map();this.dataset={};this.value='';this.disabled=false;this.scrollTop=0;this.offsetWidth=this.offsetHeight=this.clientHeight=this.scrollHeight=this.offsetLeft=this.offsetTop=0;
      const cls=this.cls=new Set();this.classList={add:(...a)=>a.forEach(c=>cls.add(c)),remove:(...a)=>a.forEach(c=>cls.delete(c)),contains:c=>cls.has(c),toggle:(c,v)=>{v??=!cls.has(c);v?cls.add(c):cls.delete(c);return v}};
      this.style={setProperty(k,v){this[k]=v},getPropertyValue(k){return this[k]||''},removeProperty(k){delete this[k]}};Object.assign(this,listen(this.on))}
    get id(){return this._id||''}set id(v){this._id=v;ids.set(v,this)}
    get className(){return[...this.cls].join(' ')}set className(v){this.cls.clear();for(const c of String(v).split(/\s+/))if(c)this.cls.add(c)}
    get children(){return this.kids.filter(k=>k instanceof El)}get childNodes(){return this.kids}get firstChild(){return this.kids[0]||null}get lastChild(){return this.kids.at(-1)||null}get firstElementChild(){return this.children[0]||null}get parentElement(){return this.parentNode}get isConnected(){return true}
    get textContent(){return this.kids.map(k=>k instanceof El?k.textContent:k.s).join('')}set textContent(v){this.kids=v===''||v==null?[]:[{s:String(v)}]}
    get innerHTML(){return this.textContent}set innerHTML(v){this.kids=[];parse(String(v),this)}
    put(L,i=this.kids.length){for(const k of L){const e=k instanceof El?k:{s:String(k?.s??k)};if(e instanceof El){e.remove();e.parentNode=this}this.kids.splice(i++,0,e)}}
    append(...L){this.put(L)}appendChild(e){this.put([e]);return e}prepend(...L){this.put(L,0)}after(...L){const p=this.parentNode;if(p)p.put(L,p.kids.indexOf(this)+1)}before(...L){const p=this.parentNode;if(p)p.put(L,p.kids.indexOf(this))}insertBefore(e,b){this.put([e],b?this.kids.indexOf(b):this.kids.length);return e}
    replaceChildren(...L){for(const k of this.kids)if(k instanceof El)k.parentNode=null;this.kids=[];this.put(L)}
    remove(){const p=this.parentNode;if(p){p.kids=p.kids.filter(k=>k!==this);this.parentNode=null}}
    setAttribute(k,v){v=String(v);this.attr[k]=v;if(k==='id')this.id=v;else if(k==='class')this.className=v;else if(k==='hidden')this.hidden=true;else if(k==='value')this.value=v;else if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-(.)/g,(m,c)=>c.toUpperCase())]=v}
    getAttribute(k){return this.attr[k]??null}removeAttribute(k){delete this.attr[k];if(k==='hidden')this.hidden=false}hasAttribute(k){return k in this.attr}toggleAttribute(k,v){v?this.setAttribute(k,''):this.removeAttribute(k)}
    is(s){return s.split(',').some(s=>{s=s.trim().split(/\s+/).at(-1);const m=/^([a-z]+)?((?:[#.][\w-]+|\[[^\]]+\]|:not\([^)]*\))*)$/i.exec(s);if(!m)return false;if(m[1]&&m[1].toUpperCase()!==this.tagName)return false;for(const p of(m[2].match(/[#.][\w-]+|\[[^\]]+\]/g)||[])){if(p[0]==='#'&&this.id!==p.slice(1))return false;if(p[0]==='.'&&!this.cls.has(p.slice(1)))return false;if(p[0]==='['){const[,k,v]=/\[([\w-]+)(?:="?([^"\]]*)"?)?\]/.exec(p);const a=k==='type'?this.attr.type??this.type:this.attr[k];if(a===undefined||v!==undefined&&a!==v)return false}}return true})}
    *all(){for(const k of this.kids)if(k instanceof El){yield k;yield*k.all()}}
    querySelectorAll(s){return[...this.all()].filter(e=>e.is(s))}querySelector(s){for(const e of this.all())if(e.is(s))return e;return null}matches(s){return this.is(s)}closest(s){let e=this;while(e&&!(e instanceof El&&e.is(s)))e=e.parentNode;return e||null}contains(e){while(e&&e!==this)e=e.parentNode;return!!e}
    emit(k,e={}){e={type:k,target:this,currentTarget:this,preventDefault:noop,stopPropagation(){this.stop=1},stopImmediatePropagation(){this.stop=1},...e};let p=this;while(p&&!e.stop){e.currentTarget=p;p['on'+k]?.(e);fire(p.on,k,e);p=p.parentNode}if(!e.stop)fire(docOn,k,e);return e}
    dispatchEvent(e){this.emit(e.type,e);return true}click(){if(!this.disabled)this.emit('click')}requestSubmit(){this.emit('submit')}focus(){doc.activeElement=this}blur(){doc.activeElement=doc.body}select(){}
    getBoundingClientRect(){return{x:0,y:0,left:0,top:0,right:0,bottom:0,width:0,height:0}}animate(){return{cancel:noop,finish:noop,set onfinish(f){timers.push({id:++tid,at:T,f})}}}getAnimations(){return[]}setPointerCapture(){}releasePointerCapture(){}scrollIntoView(){}}
  const make=t=>{t=t.toLowerCase();if(t!=='canvas')return new El(t);
    if(real){const c=real.createCanvas(1,1),e=new El('canvas');for(const k of['classList','style','cls','on','dataset','addEventListener','removeEventListener','kids','attr'])try{c[k]=e[k]}catch{}c.isCanvas=1;return c}
    const e=new El('canvas');let x;e.width=300;e.height=150;e.getContext=()=>x??=NULLCTX(e);o.canvas?.(e);return e};
  /* 진짜 붓을 쓸 때 화면 요소 자리에 캔버스를 끼워 넣어요 */
  const el=t=>{const c=make(t);if(!real||t.toLowerCase()!=='canvas')return c;const e=new El('canvas');e.getContext=(...a)=>c.getContext(...a);Object.defineProperty(e,'width',{get:()=>c.width,set:v=>{c.width=v}});Object.defineProperty(e,'height',{get:()=>c.height,set:v=>{c.height=v}});e.real=c;return e};
  function parse(s,root){const st=[root];for(const m of s.matchAll(/<!--[\s\S]*?-->|<!doctype[^>]*>|<(script|style)[\s\S]*?<\/\1>|<\/([\w-]+)\s*>|<([\w-]+)((?:\s+[\w:@-]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)/gi)){
      if(m[2]){const t=m[2].toUpperCase();for(let i=st.length;--i>0;)if(st[i].tagName===t){st.length=i;break}}
      else if(m[3]){const e=el(m[3]);for(const a of(m[4]||'').matchAll(/([\w:@-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g))e.setAttribute(a[1],un(a[2]??a[3]??a[4]??''));st.at(-1).append(e);if(!m[5]&&!VOID.has(m[3].toLowerCase()))st.push(e)}
      else if(m[6]&&m[6].trim())st.at(-1).kids.push({s:un(m[6])})}}
  const docOn=new Map(),winOn=new Map(),html=new El('html'),doc={...listen(docOn),documentElement:html,head:new El('head'),body:new El('body'),hidden:false,fullscreenEnabled:!!o.full,fullscreenElement:null,activeElement:null,
    getElementById:k=>ids.get(k)||null,querySelector:s=>/^#[\w-]+$/.test(s)?ids.get(s.slice(1))||null:html.querySelector(s),querySelectorAll:s=>html.querySelectorAll(s),createElement:t=>el(t),createElementNS:(n,t)=>el(t),createTextNode:s=>({s})};
  html.append(doc.head,doc.body);doc.activeElement=doc.body;parse(HTML.slice(HTML.indexOf('<body>')+6),doc.body);
  /* 그림을 옮겨 그릴 때는 속에 든 진짜 캔버스를 넘겨요 */
  if(real&&!real.patched){real.patched=1;const P=Object.getPrototypeOf(real.createCanvas(1,1).getContext('2d')),d=P.drawImage,p=P.createPattern,f=Object.getOwnPropertyDescriptor(P,'font');if(f?.set)Object.defineProperty(P,'font',{...f,set(v){f.set.call(this,String(v).replace(/"(Forest Sans|Gowun Batang)"/,'"WenQuanYi Zen Hei"'))}});P.drawImage=function(c,...a){c=c.real||c;if(!c.width||!c.height)return;return d.call(this,c,...a)};P.createPattern=function(c,k){return p.call(this,c.real||c,k)}}
  const store=o.store||{};if(!store.getItem)for(const[k,f]of Object.entries({getItem:k=>store[k]??null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}}))Object.defineProperty(store,k,{value:f,enumerable:false});
  const loc={hash:o.hash||'',protocol:'http:',pathname:'/',search:'',get href(){return'http://game/'+this.hash},reload(){win.reloaded=1}};
  const clock={now:()=>T},rnd=o.random||Math.random,M=Object.create(Math,{random:{value:()=>rnd()}});for(const k of Object.getOwnPropertyNames(Math))if(k!=='random')Object.defineProperty(M,k,{value:Math[k]});
  const setT=(f,ms=0,...a)=>{timers.push({id:++tid,at:T+Math.max(0,ms||0),f:()=>f(...a)});return tid},setI=(f,ms)=>{timers.push({id:++tid,at:T+ms,every:Math.max(1,ms),f});return tid},clr=i=>{timers=timers.filter(q=>q.id!==i)};
  const win={PEER_OPTS:{},...o.win,...listen(winOn)};class Quiet{observe(){}disconnect(){}takeRecords(){return[]}}
  const DateX=class extends Date{constructor(...a){a.length?super(...a):super(DateX.now())}static now(){return(o.date||1798200000000)+T}};
  const env={window:win,document:doc,localStorage:store,sessionStorage:o.session||{removeItem:noop},location:loc,history:{replaceState(a,b,u){const i=String(u).indexOf('#');loc.hash=i<0?'':String(u).slice(i)}},navigator:{userAgent:'node',onLine:true},performance:clock,Math:M,Date:DateX,matchMedia:q=>({matches:/coarse/.test(q)?!!o.touch:/reduced/.test(q)?!!o.calm:false,addEventListener:noop}),
    requestAnimationFrame:f=>frames.push(f),cancelAnimationFrame:noop,setTimeout:setT,setInterval:setI,clearTimeout:clr,clearInterval:clr,addEventListener:win.addEventListener,removeEventListener:win.removeEventListener,scrollTo:noop,getComputedStyle:()=>({}),MutationObserver:Quiet,ResizeObserver:Quiet,Path2D:real?real.Path2D:PATH(),
    innerWidth:o.w||900,innerHeight:o.h||500,devicePixelRatio:o.dpr||1,screen:{},self:win,Worker:undefined,AudioContext:undefined,...o.env,Event:class{constructor(t,x){Object.assign(this,x,{type:t})}},console:{...console,error:(...a)=>errs.push(a)}};
  /* 파일을 브라우저처럼 하나씩 따로 읽어요. 뒤 파일의 것을 너무 일찍 부르면 여기서만 걸려요(names.js가 써요) */
  if(o.apart){const vm=require('vm'),box=vm.createContext({...env,TextEncoder,TextDecoder});for(const f of FILES)vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),box,{filename:f});return FILES.length}
  const run=new Function(...Object.keys(env),(o.code||(module.exports.code??=CODE()))+'\n;return s=>eval(s)')(...Object.values(env));
  const tryRun=f=>{try{f(T)}catch(e){errs.push(e);if(errs.length<4)console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join('|').replace(/\s+/g,' '))}};
  const w={run,win,doc,store,errs,env,get T(){return T},get timers(){return timers},get listens(){let n=0;for(const m of[docOn,winOn])for(const L of m.values())n+=L.length;return n},
    /* 시계를 ms만큼 옮기고 그 사이에 울릴 것들을 울린 뒤 한 장 그려요 */
    step(ms){T+=ms;if(timers.some(q=>q.at<=T))for(const q of timers.filter(q=>q.at<=T).sort((a,b)=>a.at-b.at)){if(!timers.includes(q))continue;if(q.every)q.at=T+q.every;else timers.splice(timers.indexOf(q),1);tryRun(q.f)}const L=frames;frames=[];for(const f of L)tryRun(f)},
    go(s,ms=1000/60){for(let k=s*1000/ms;k>0;k--)w.step(ms)},
    key(code,k='keydown'){fire(winOn,k,{type:k,code,key:code,target:doc.body,preventDefault:noop,stopImmediatePropagation:noop})},
    join({r='hunter',name='시험',c}={}){if(r==='sword'){run('save.n.part8=save.n.t_sword=1')}ids.get('skip').click();ids.get('play').click();doc.querySelector(`[data-r=${r}]`).click();ids.get('name').value=name;ids.get('card').requestSubmit();if(c!==undefined)run('me').c=c;run('tale&&stopTale()');if(real)run('{const d=draw,q=warmTick;draw=(t,x)=>{if(window.__see)d(t,x)};warmTick=()=>{if(window.__see)q()}}')},
    /* 지금 화면을 그림 파일로. 그릴 때만 그려서 가벼워요(node --expose-gc로 켜면 메모리도 바로 비워요) */
    shot(f,n=3){win.__see=1;for(let i=0;i<n;i++)w.step(1000/60);win.__see=0;global.gc?.();const c=ids.get('view').real;fs.mkdirSync(path.dirname(path.resolve(f)),{recursive:true});fs.writeFileSync(f,c.toBuffer('image/png'));return f}};
  return w};
