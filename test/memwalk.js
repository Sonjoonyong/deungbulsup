// 메모리 재기: 여섯 명이 64방을 끝까지 자동 플레이하는 동안 한 사람(휴대폰 844x390, 화소 3배)이 들고 있는 것을 방마다 적어요
// node --expose-gc test/memwalk.js [판 수=2] [몇 번째 방까지=64]. 한 판에 10분쯤. 그림은 칠하지 않고 크기만 세서 가벼워요
//   그림  살아 있는 캔버스의 장수와 MB(가로x세로x4). 방 안의 꼭대기도 함께
//   힙    자바스크립트 메모리. 여섯 창을 한꺼번에 돌린 크기라서 늘어나는지만 봐요
//   소리  만들어 둔 소리의 MB(32비트). 소리는 가짜라서 길이만 재요
// WHO=1이면 가장 클 때와 끝날 때 어느 파일이 만든 그림인지, SEED=3이면 다른 판, ROOT_=다른 폴더 이면 그 폴더의 게임을 재요
const path=require('path'),fs=require('fs'),E=process.env,laps=+(process.argv[2]||2),last=+(process.argv[3]||64);
if(!global.gc){const r=require('child_process').spawnSync(process.execPath,['--expose-gc','--max-old-space-size=3000',__filename,...process.argv.slice(2)],{stdio:'inherit'});process.exit(r.status)}
const base=E.ROOT_?path.resolve(E.ROOT_):path.join(__dirname,'..'),{SETUP,PILOT,rngOf}=require('./fast'),stage=require('./stage');
const FILES=[...fs.readFileSync(path.join(base,'index.html'),'utf8').matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]),SRC=FILES.map(f=>fs.readFileSync(path.join(base,f),'utf8')),at=[];{let n=1;for(const s of SRC){at.push(n);n+=s.split('\n').length}}stage.code=SRC.join('\n;');
const TEAM=['guard','stone','hunter','shade','herb','bard'],random=rngOf(+(E.SEED||7)),MB=v=>v/1048576,f1=v=>v.toFixed(1);
/* 만든 캔버스를 모두 약하게 붙잡아 두고, 버려진 것은 목록에서 빼요 */
let cvs=[];const whoMade=()=>{const L=[];for(const m of new Error().stack.matchAll(/<anonymous>:(\d+):\d+/g)){const n=m[1]-2;let i=at.length-1;while(at[i]>n)i--;const s=`${path.basename(FILES[i])}:${n-at[i]+1}`;if(!/^art-tools\.js:(2|3\d|1[5-9]\d)$/.test(s)&&!L.includes(s))L.push(s);if(L.length>1)break}return L.join(' < ')};
let empty=0,emptyBy='';const canvas=c=>{const G=c.getContext;c.getContext=()=>{const x=G(),d=x.drawImage;x.drawImage=(s,...a)=>{if(!(s.width>0&&s.height>0)){empty++;emptyBy||=new Error().stack.split('\n').slice(2,5).join(' ')}return d(s,...a)};c.getContext=()=>x;return x};cvs.push({r:new WeakRef(c),by:E.WHO?whoMade():''})};
const live=()=>{cvs=cvs.filter(q=>q.r.deref());let n=0,b=0;for(const q of cvs){const c=q.r.deref(),s=c.width*c.height*4;if(s>8){n++;b+=s}}return[n,b]};
const owners=()=>{const M={};for(const q of cvs){const c=q.r.deref();if(!c)continue;const m=M[q.by]??=[0,0];m[0]++;m[1]+=c.width*c.height*4}return Object.entries(M).sort((a,b)=>b[1][1]-a[1][1]).slice(0,+E.WHO>1?+E.WHO:16).map(([k,[n,b]])=>`${f1(MB(b))}MB ${n}장 ${k}`).join('\n    ')};
/* 가짜 소리: 이어 붙이기만 하고 울리지 않아요. 길이는 한 번씩만 진짜로 빚어서 재요 */
let clock=()=>0;const node=()=>new Proxy(function(){},{get:(t,k)=>k in t?t[k]:k==='connect'?x=>x:k===Symbol.toPrimitive?()=>0:t[k]=node(),set:(t,k,v)=>{t[k]=v;return true},apply:()=>node()});
class Audio{constructor(){this.sampleRate=48000;this.state='running';this.destination=node();return new Proxy(this,{get:(t,k)=>k==='currentTime'?clock():k in t?t[k]:/^create/.test(k)?()=>node():undefined})}
  resume(){return Promise.resolve()}createBuffer(ch,length,sr){return{length,ch,sampleRate:sr,duration:length/sr,getChannelData:()=>new Proxy([],{get:(t,k)=>k==='set'?()=>{}:k==='length'?length:0,set:()=>true})}}}
const lens=new Map();let A;class Work{postMessage([k,sr]){A.env.setTimeout(()=>{const id=k+sr;if(!lens.has(id))lens.set(id,A.run('shape')(k,sr).length);this.onmessage?.({data:[k,sr,{length:lens.get(id)}]})},20)}terminate(){}}
const Q=[];let now=5000;
const W=TEAM.map((r,i)=>{const w=stage({random,...(i?{}:{w:844,h:390,dpr:3,touch:1,canvas,env:{Worker:Work,URL:{createObjectURL:()=>'x'},Blob:class{},AudioContext:Audio}})});if(!i){A=w;w.win.AudioContext=Audio;clock=()=>w.T/1000;w.run('window.__d=draw;window.__w=warmTick;enableAudio()')}w.join({r,name:'친구'+i,c:i});return w});
const pilot=PILOT(),F=W.map((w,i)=>w.run(SETUP)({r:TEAM[i],i,o:{CREW:6,TIER:0,RELIT:99,SECRET:1},skill:.95,pilot,send:(i,s)=>Q.push([now+50,i,s])}));
/* 한 사람만 그리고 미리 그리기도 해요. 모두 조금 세게 해서 한 판을 빨리 끝내요 */
A.run('draw=window.__d;warmTick=window.__w;0');for(const w of W)w.run('{const h=harm;harm=(d,n,c)=>h(d,n*6,c)}0');
const LISTS='mobs tasks shots fx nums fields bits flowers plats herbs moths blues webs drops2 brier brands coals sacks pools brambles chimes ices starry8 dews vents news scene warm.jobs late jobsBaked warm.seen sentEn sentMate GROWN partsMemo pets S.others S.crew react mixer.bufs mixer.live mixer.kiln.list mixer.kiln.calls'.split(' ');
const SIZE='(L=>Object.fromEntries(L.flatMap(k=>{let v;try{v=eval(k)}catch{return[]}return v?[[k,v.size??v.length]]:[]})))';
const mods=A.run(SIZE),sound=A.run('()=>mixer?[...mixer.bufs.values()].reduce((a,b)=>a+b.length*b.ch*4,0):0'),raw=A.run('()=>[...S.others.values()].reduce((a,o)=>a+JSON.stringify(o.raw||0).length,0)'),where=A.run('()=>[R.d,R.k,R.clear,R.ep,zoneOf(Math.max(1,R.d)),R.k==="boss"?bossOf(R.d):""]');
const top={},ends=[];let peak=0,peakAt='',peakBy='',peakS=0,room=null,lap=0,k=0,campAt=0,ran=0;
const dom=()=>{let n=0;for(const _ of A.doc.documentElement.all())n++;return n};
function close(){ // 방 하나를 마칠 때
  global.gc();const[n,b]=live(),h=process.memoryUsage().heapUsed,s=sound(),z=mods(LISTS);for(const q in z)(top[q]??=[0,0])[0]=Math.max(top[q][0],room.max[q]||0),top[q][1]=z[q];
  const r={lap,name:`${room.d}${room.k==='boss'?' '+room.boss:' '+room.k}`,d:room.d,n,b,h,s,peak:room.peak,dom:dom(),timers:A.timers.length,on:A.listens,raw:raw()};ends.push(r);
  console.log(`${lap+1}판 ${r.name.padEnd(11)} 그림 ${String(n).padStart(4)}장 ${f1(MB(b)).padStart(6)}MB (꼭대기 ${f1(MB(room.peak)).padStart(6)}) · 소리 ${f1(MB(s)).padStart(5)}MB · 힙 ${f1(MB(h)).padStart(6)}MB · 타이머 ${r.timers} · 듣는 곳 ${r.on} · 화면 요소 ${r.dom} · 친구 소식 ${(r.raw/1024).toFixed(0)}KB`)}
const STEP=25;console.log('켠 직후',(()=>{global.gc();const[n,b]=live();return`그림 ${n}장 ${f1(MB(b))}MB`})());if(E.WHO)console.log('    '+owners());
(async()=>{
/* 들여다본 그림은 그 차례가 끝날 때까지 붙잡혀 있어요. 재기 전에 한 번 쉬어야 버려진 그림이 빠져요 */
const rest=()=>new Promise(r=>setImmediate(r));
for(;;){now+=STEP;k++;while(Q.length&&Q[0][0]<=now){const[,i,s]=Q.shift();for(let j=0;j<6;j++)if(j!==i)F[j].hear(s)}
  for(let j=0;j<6;j++){if(k%2===j%2)F[j].pilot();W[j].step(STEP)}
  const q=where();
  if(room?.ep!==q[3]){if(room){await rest();close()}if(q[1]!=='camp')ran=1;room={d:q[0],k:q[1],boss:q[5],ep:q[3],peak:0,max:{},at:now};
    if(q[1]==='camp'&&ran||q[0]>last){if(q[1]!=='camp'){for(const w of W)if(w.run('leads()')){w.run("goRoom('camp',2)");break}}ran=0;campAt=now;lap++;if(lap>laps){break}}}
  if(k%20===0){await rest();const[n,b]=live();room.peak=Math.max(room.peak,b);if(b>peak){peak=b;peakAt=`${lap+1}판 ${room.d} ${room.k} ${n}장`;if(E.WHO)peakBy=owners()}peakS=Math.max(peakS,sound());const z=mods(LISTS);for(const q in z)room.max[q]=Math.max(room.max[q]||0,z[q])}
  if(now-room.at>400000){console.log('멈춤',q.join());break}
  /* 큰 나무에서는 상 받는 장면과 결과를 보고 다시 떠나요 */
  if(lap>=laps&&campAt&&now-campAt>20000){await rest();close();break}}
console.log(`\n꼭대기 그림 ${f1(MB(peak))}MB (${peakAt}) · 소리 ${f1(MB(peakS))}MB`);if(E.WHO)console.log('    '+peakBy+'\n  끝날 때\n    '+owners());
for(let l=0;l<=lap;l++){const L=ends.filter(r=>r.lap===l&&r.d>0);if(!L.length)continue;const A=(a,b)=>{const M=L.filter(r=>r.d>=a&&r.d<=b);return M.length?`${f1(MB(M.reduce((s,r)=>s+r.b,0)/M.length))}MB/${f1(MB(M.reduce((s,r)=>s+r.h,0)/M.length))}`:'-'};console.log(`${l+1}판 지역마다 평균 그림/힙: `+[...Array(8).keys()].map(i=>A(i*8+1,i*8+8)).join(' '))}
console.log('목록 [가장 많을 때, 지금]',Object.entries(top).filter(q=>q[1][0]).map(([k,v])=>k+' '+v.join('/')).join(' · '));
console.log(empty?`FAIL 비운 그림을 ${empty}번 그림 ${emptyBy}`:'OK 비운 그림을 그린 적 없음'); // 사파리는 크기가 0인 그림을 그리면 멈춰요
for(const w of W)for(const e of w.errs.slice(0,3))console.log('ERR',e.stack?.split('\n').slice(0,3).join(' | ')||e);process.exit()})();
