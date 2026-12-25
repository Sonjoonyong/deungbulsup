// 느린 휴대폰 흉내: CPU를 늦춘 채 로딩, 그리기, 그림 메모리를 재요. node speed.js [CPU 몇 배 느리게=4] [저장소 폴더=여기]
const {chromium}=require('./need')('playwright'),fs=require('fs'),path=require('path'),http=require('http'),zlib=require('zlib');
const slow=+(process.argv[2]||4),root=path.resolve(process.argv[3]||path.join(__dirname,'..')),PORT=+(process.env.PORT||9300);
const mid=L=>L.slice().sort((a,b)=>a-b)[L.length>>1],hi=L=>L.slice().sort((a,b)=>a-b)[L.length*.95|0],f1=v=>+v.toFixed(1);
let sent=0,reqs=0;http.createServer((q,r)=>{try{const u=decodeURIComponent(q.url.split(/[?#]/)[0]),f=root+(u==='/'?'/index.html':u),z=zlib.gzipSync(fs.readFileSync(f));sent+=z.length;reqs++;r.setHeader('content-type',f.endsWith('.css')?'text/css':f.endsWith('.js')?'text/javascript':'text/html');r.setHeader('content-encoding','gzip');r.end(z)}catch{r.statusCode=404;r.end()}}).listen(PORT,'127.0.0.1');
const pals=require('./pals.js');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader']});
 const open=async net=>{const c=await b.newContext({viewport:{width:800,height:360},hasTouch:true,isMobile:true,deviceScaleFactor:2.5}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
  await p.addInitScript(()=>{window.PEER_OPTS={};window.__solo=1;window.__cv=[];const f=document.createElement.bind(document);document.createElement=(n,...a)=>{const e=f(n,...a);if(n==='canvas')__cv.push(new WeakRef(e));return e};window.__long=0;new PerformanceObserver(l=>{for(const e of l.getEntries())__long=Math.max(__long,e.duration)}).observe({type:'longtask',buffered:true})});
  await p.route(/^https:/,r=>r.abort());const d=await c.newCDPSession(p);await d.send('Emulation.setCPUThrottlingRate',{rate:slow});
  if(net){await d.send('Network.enable');await d.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:1.6e6/8,uploadThroughput:75e4/8})}
  const t=Date.now();await p.goto(`http://127.0.0.1:${PORT}/`,{waitUntil:'commit'});await p.waitForFunction(()=>{try{return typeof __t==='object'}catch{return false}},null,{polling:30});return{p,c,ms:Date.now()-t}};
 const A=[],B=[];for(let i=0;i<3;i++){sent=reqs=0;let o=await open(true);A.push(o.ms);await o.c.close();o=await open(false);B.push(o.ms);if(i<2)await o.c.close();else{
  console.log(`CPU ${slow}배 느리게 · 파일 ${reqs/2|0}개 ${Math.round(sent/2048)}KB(압축) · 열리기까지 느린 데이터 ${mid(A)}ms, 빠른 인터넷 ${mid(B)}ms · 가장 긴 멈춤 ${Math.round(await o.p.evaluate(()=>__long))}ms`);
  const{p}=o,mem=()=>p.evaluate(()=>{const L=__cv.map(q=>q.deref()).filter(Boolean);return[L.length,Math.round(L.reduce((s,c)=>s+c.width*c.height*4,0)/1048576)]});
  const frames=async(name)=>{const R=await p.evaluate(()=>{const js=[],all=[];for(let i=0;i<50;i++){const t=performance.now();draw(t/1000,1/60);const u=performance.now();g.getImageData(0,0,1,1);js.push(u-t);all.push(performance.now()-t)}return{js,all}});const m=await mem();console.log(`${name}: 그리기 명령 ${f1(mid(R.js))}ms (느린 5% ${f1(hi(R.js))}) · 칠하기까지 ${f1(mid(R.all))}ms · 그림 ${m[0]}장 ${m[1]}MB`)};
  await p.evaluate(()=>{showTitle(false);me.name='시험';save.n.t_pro=1;enter();window.__q=size;size=()=>{};quality=1});await p.evaluate(()=>__q());await p.evaluate(pals,5);await p.waitForTimeout(2500);await frames('큰 나무, 6명');
  const room=async(d,k)=>{const ms=await p.evaluate(([d,k])=>{R.d=d-1;R.seed=77;const t=performance.now();goRoom(k);return performance.now()-t},[d,k]);await p.evaluate(()=>{me.inv=1e9;R.quiet=1});await p.waitForTimeout(5000);return ms};
  for(const[n,d,k]of[['이끼 숲 섬멸, 6명',3,'hunt'],['버섯 골짜기 섬멸, 6명',7,'hunt'],['꺼진 숲 보스, 6명',12,'boss']]){const ms=await room(d,k);await p.evaluate(()=>{for(let i=0;i<6;i++){ring(me.x+i*40,me.y-40,200,'#ffe2a0',9,8);burst(me.x+i*30,me.y-50,'#ffd569',16)}});await frames(n);console.log(`   방 여는 데 ${Math.round(ms)}ms · 적 ${await p.evaluate(()=>alive().length)}`)}
  const T=await p.evaluate(()=>new Promise(r=>{const L=[];let a=performance.now(),n=0;const f=()=>{const b=performance.now();L.push(b-a);a=b;++n<90?requestAnimationFrame(f):r(L)};requestAnimationFrame(f)}));console.log(`실제 화면 간격 ${f1(mid(T))}ms (느린 5% ${f1(hi(T))}ms)`)}}
 await b.close();process.exit()})();
