// 진짜 크로미움에서 탭 전체 메모리(그림, 소리까지)가 계속 느는지: node memory.js [stay|tour] [분] [방 번호] [배속 없음]
// stay=보스 방 하나에 머물며 자동으로 싸우기(보스는 죽지 않아요), tour=여덟 지역을 차례로. 프로세스마다 실제로 쓰는 양(PSS)을 /proc에서 읽어요. 리눅스에서만
const {chromium}=require('./need')('playwright'),fs=require('fs'),path=require('path'),pals=require('./pals.js');
const [mode='stay',min='5',at='16']=process.argv.slice(2),W=+(process.env.W||844),H=+(process.env.H||390),DPR=+(process.env.DPR||2);
const tree=()=>{const P={},C={};for(const d of fs.readdirSync('/proc'))if(/^\d+$/.test(d))try{const s=fs.readFileSync(`/proc/${d}/stat`,'utf8'),pp=s.slice(s.lastIndexOf(')')+2).split(' ')[1];P[d]=pp;(C[pp]??=[]).push(d)}catch{}const out=[],go=d=>{for(const c of C[d]||[]){out.push(c);go(c)}};go(String(process.pid));return out};
const mem=()=>{const o={};for(const d of tree())try{const a=fs.readFileSync(`/proc/${d}/cmdline`,'utf8').split('\0'),t=(a.find(q=>q.startsWith('--type='))||'--type=browser').slice(7),v=+/^Pss:\s+(\d+)/m.exec(fs.readFileSync(`/proc/${d}/smaps_rollup`,'utf8'))[1]/1024;if(/chrom/.test(a[0]))o[t]=Math.round((o[t]||0)+v)}catch{}return o};
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--autoplay-policy=no-user-gesture-required','--js-flags=--expose-gc']});
 const c=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:DPR}),p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message,(e.stack||'').split('\n')[1]));
 await p.addInitScript(()=>{window.PEER_OPTS={};window.__solo=1;window.__cv=new Set;const f=document.createElement.bind(document);document.createElement=(n,...a)=>{const e=f(n,...a);if(n==='canvas')__cv.add(new WeakRef(e));return e}});await p.route(/^https:/,r=>r.abort());
 await p.goto('file://'+path.join(__dirname,'../index.html'));await p.waitForTimeout(500);await p.evaluate(()=>{enableAudio();showTitle(false);me.name='시험';save.n.t_pro=1;enter();window.tale&&stopTale()});if(!process.env.ALONE)await p.evaluate(pals,5);await p.waitForTimeout(1500);
 await p.evaluate(require('./pilot'),.8);await p.evaluate(()=>{setInterval(()=>{me.inv=now()+9;me.down=0;if(!R.clear)for(const q of mobs)if(!q.dead&&MOBS[q.k].boss&&window.__stay&&mobHp(q)<q.max*.2){q.max+=4000}me.picks=0;me.offer=null;$('bless').hidden=true;__pilot()},33)});
 const T0=Date.now(),line=async n=>{await p.evaluate(()=>window.gc?.());const m=mem(),j=await p.evaluate(()=>{let n=0,a=0;for(const r of __cv){const e=r.deref();if(e){n++;a+=e.width*e.height*4}else __cv.delete(r)}return[Math.round(performance.memory.usedJSHeapSize/1048576),n,Math.round(a/1048576),R.d,R.k,mobs.length,fx.length,bits.length]}),t=Object.values(m).reduce((a,b)=>a+b,0);console.log(`${n} ${((Date.now()-T0)/60000).toFixed(1)}분  모두 ${t}MB  ${JSON.stringify(m)}  JS ${j[0]}MB  그림 ${j[1]}장 ${j[2]}MB  방 ${j[3]}${j[4]} 적 ${j[5]} fx ${j[6]}`)};
 await line('큰 나무');
 const go=d=>p.evaluate(d=>{R.seed=R.seed||77;R.d=d-1;R.t=0;goRoom(stepOf(d)===PER?'boss':stepOf(d)===4?'chief':'hunt')},d);
 if(mode==='stay'){await p.evaluate(()=>{window.__stay=1});await go(+at);await p.waitForTimeout(8000);await line('들어감');for(let i=0;i<+min*2;i++){await p.waitForTimeout(30000);await line('머묾')}}
 else for(let r=0;r<2;r++)for(let z=0;z<8;z++){for(const s of[1,4,8]){await go(z*8+s);await p.waitForTimeout(+min*60000/48)}await line(`${r+1}바퀴 ${z+1}번째 지역`)}
 await b.close();process.exit()})();
