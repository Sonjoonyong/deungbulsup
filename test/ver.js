// 버전이 다른 사람끼리 섞이지 않고, 옛 버전에 안내가 뜨는지: node ver.js. 브라우저 없이 20초쯤, 다섯 부분을 한꺼번에 돌려요(node ver.js 1이면 그 부분만). 옛 버전은 git에서 꺼내 와요.
// REAL=1을 붙이면 진짜 PeerJS와 MQTT 서버로 봐요(npm i가 필요하고 1분쯤)
const PART=process.argv[2];
if(PART===undefined){const{spawn}=require('child_process');let bad=0;const REAL=process.env.REAL,L=REAL?[0,1,2,3].flatMap(i=>[0,1,2,3].map(j=>i+'.'+j)).concat('4'):[0,1,2,3,4];Promise.all(L.map((i,n)=>new Promise(r=>{let s='';const c=spawn(process.execPath,[__filename,i],{env:{...process.env,PORT:9300+n*20}});c.stdout.on('data',d=>s+=d);c.stderr.on('data',d=>s+=d);c.on('close',k=>{if(k)bad++;console.log(s.trim());r()})}))).then(()=>{console.log(bad?'FAIL이 있어요':'전부 OK');process.exit(bad?1:0)});return}
const fs=require('fs'),os=require('os'),path=require('path'),{execFileSync}=require('child_process'),ROOT=path.join(__dirname,'..'),TMP=fs.mkdtempSync(path.join(os.tmpdir(),'dbs-ver-')),fakenet=require(process.env.REAL?'./realnet':'./fakenet'),[WAY,SUB]=PART.split('.');
const VER=+/const VER=(\d+)/.exec(fs.readFileSync(path.join(ROOT,'js/ver.js'),'utf8'))[1];
const kit=d=>{fs.mkdirSync(d+'/test',{recursive:true});for(const f of['stage.js','need.js'])fs.copyFileSync(path.join(__dirname,f),`${d}/test/${f}`);return d};
const old=(n,c)=>{const d=path.join(TMP,n);fs.mkdirSync(d);execFileSync('tar',['x','-C',d],{input:execFileSync('git',['-C',ROOT,'archive',c],{maxBuffer:1e9})});return kit(d)};
const next=()=>{const d=path.join(TMP,'next');for(const f of['js','css'])fs.cpSync(path.join(ROOT,f),`${d}/${f}`,{recursive:true});const src=ROOT+'/pack/index.src.html';fs.copyFileSync(fs.existsSync(src)?src:ROOT+'/index.html',d+'/index.html');const f=d+'/js/ver.js';fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/const VER=\d+/,'const VER='+(VER+1)));return kit(d)};
let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'  OK  ':'  FAIL',n,v?'':JSON.stringify(x)??'')};
const pals=w=>w.run('[...S.others.values()].map(o=>o.name)'),bar=w=>w.run("$('ver').hidden?'':$('ver').children[0].textContent+($('ver').children[1].hidden?'':' [새로고침]')");
const ASK='새로고침해 주세요',OLD=/^이전 버전으로 접속한/,NEW=/^새 버전이 나왔습니다/;
(async()=>{const here=ROOT,first=old('first','7ed20f8'),beta=old('beta','752fb1c'),nxt=next();
for(const[way,opt]of[['직접 연결만',{noMqtt:1}],['우회로만',{noPeer:1}],['직접 연결이 막혀 우회로로',{noRtc:1}],['둘 다',{}]].slice(+WAY,+WAY+1)){
  for(const[n,dir,first1]of[['공개된 첫 버전',first,1],['공개된 첫 버전이 나중에',first,0],['시험판 3',beta,1]].filter((q,j)=>!SUB||j===+SUB)){console.log(`${way} · ${n}`);const x=fakenet(opt);
    const mk=[()=>x.add(dir,{name:'옛'}),()=>x.add(here,{r:'guard',name:'새'})],a=first1?mk[0]():mk[1]();await x.go(2);const b=first1?mk[1]():mk[0](),o=first1?a:b,m=first1?b:a;const p=x.add(here,{r:'herb',name:'새2'});await x.go(25);
    ok('새 버전끼리만 만나요',pals(m).join()==='새2'&&pals(p).join()==='새',[pals(m),pals(p)]);
    ok('옛 화면에 안내문 이름의 친구가 와요',pals(o).join()===ASK&&o.toasts.includes(ASK+'님이 숲에 왔어요'),[pals(o),o.toasts]);
    ok('새 화면에 옛 버전 친구 안내',OLD.test(bar(m)),bar(m));
    const e0=x.net.ends,r0=m.run('NET.peer?.id');await x.go(process.env.REAL?20:40);ok('그대로 두어도 다시 접속하지 않아요',x.net.ends===e0&&(opt.noPeer||m.run('NET.peer?.id')===r0)&&pals(m).length===1&&o.toasts.filter(t=>t.includes('떠났')).length===0,[x.net.ends-e0,o.toasts]);
    x.leave(o);const z=x.add(here,{r:'bard',name:'옛'});await x.go(12);ok('새로고침하고 오면 셋이 만나요',[m,p,z].every(w=>pals(w).length===2),[m,p,z].map(pals));ok('안내가 사라져요',!bar(m)&&!bar(z),[bar(m),bar(z)]);
    if(process.env.LOG)console.log(o.toasts,m.toasts);ok('오류 없음',x.W.concat(o).every(w=>!w.errs.length),x.W.concat(o).map(w=>w.errs.map(String).slice(0,2)))}
  if(SUB&&SUB!=='3')continue;console.log(`${way} · 다음 버전 ${VER+1}이 나온 뒤`);const x=fakenet(opt),a=x.add(here,{name:'지금1'});await x.go(2);const b=x.add(here,{r:'guard',name:'지금2'});await x.go(4);
  for(const w of[a,b])w.run("enterRoom([5,9001,2,'rest',2,0,0,1],true)");const n=x.add(nxt,{r:'herb',name:'다음'});let seen=0;for(let i=0;i<40&&!seen;i++){await x.go(1);seen=NEW.test(bar(a))&&NEW.test(bar(b))}
  ok('하던 둘 모두에게 안내, 버튼은 없어요',seen&&!/\[/.test(bar(a)+bar(b)),[bar(a),bar(b)]);ok('하던 판은 이어져요',pals(a).join()==='지금2'&&pals(b).join()==='지금1'&&a.run('R.ep')===5&&b.run('R.ep')===5,[pals(a),pals(b)]);
  ok('새 사람은 따로 있고 안내를 봐요',!pals(n).length&&OLD.test(bar(n)),[pals(n),bar(n)]);await x.go(12);ok('싸우는 중에는 10초 뒤 사라져요',!bar(a)&&!bar(b),[bar(a),bar(b)]);
  for(const w of[a,b])w.run("enterRoom([6,9001,0,'camp',2,0,0,0],true)");await x.go(2);ok('나무로 돌아오면 버튼과 함께 다시 보여요',/\[새로고침\]/.test(bar(a)),bar(a));
  a.doc.getElementById('ver').children[2].click();ok('닫으면 안 보여요',!bar(a),bar(a));b.doc.getElementById('ver').children[1].click();ok('새로고침 버튼이 돼요',b.win.reloaded===1);ok('오류 없음',[a,b,n].every(w=>!w.errs.length),[a,b,n].map(w=>w.errs.map(String).slice(0,2)))}
if(PART==='4'){console.log('꽉 찬 방에도 알려요(직접 연결만)');const x=fakenet({noMqtt:1}),L=[];for(const r of['hunter','guard','bard','shade','herb','stone']){L.push(x.add(here,{r,name:r}));await x.go(1.5)}await x.go(5);ok('여섯이 모두 만나요',L.every(w=>pals(w).length===5),L.map(w=>pals(w).length));ok('같은 버전이면 안내가 없어요',L.every(w=>!bar(w)),L.map(bar));
  x.add(nxt,{name:'다음'});await x.go(10);ok('여섯 모두 안내를 봐요',L.every(w=>NEW.test(bar(w)))&&L.every(w=>pals(w).length===5),L.map(bar));
  console.log('Claude 링크');const P=new Map(),said=[],env=(w,id)=>{const cb=[];w.win.claude={use:async()=>({presence:async p=>{P.set(id,JSON.parse(JSON.stringify(p)));for(const f of said)f(id)},onPeers:f=>said.push(k=>{if(k!==id)f({left:[],joined:[],updated:[{peer:k,kind:'viewer',presence:P.get(k)}]})}),onConnection(){}})};globalThis.claude=w.win.claude;w.run('viaClaude()')};
  const y=fakenet({}),C=[[first,'옛'],[here,'새'],[here,'새2'],[nxt,'다음']].map(([d,name],i)=>{const w=y.add(d,{name,claude:1});env(w,i);return w});await y.go(6);const[a,b,c,d]=C;
  ok('새 버전끼리만 만나요',pals(b).join()==='새2'&&pals(c).join()==='새'&&!pals(d).length,C.map(pals));ok('옛 화면에 안내문 친구',pals(a).join()===ASK,pals(a));ok('새것이 있으면 새로고침 안내',NEW.test(bar(b))&&OLD.test(bar(d)),[bar(b),bar(d)]);
  console.log('혼자일 때');const z=fakenet({});globalThis.fetch=async()=>({text:async()=>`<script src="js/ver.js?v=${VER+1}">`});const w=z.add(here);await z.go(3);ok('올라온 index.html의 번호가 크면 안내',NEW.test(bar(w)),bar(w));globalThis.fetch=async()=>({text:async()=>fs.readFileSync(ROOT+'/index.html','utf8')});const z2=fakenet({}),w2=z2.add(here);await z2.go(3);ok('같으면 조용해요',!bar(w2),bar(w2))}
fs.rmSync(TMP,{recursive:true,force:true});console.log(bad?`FAIL ${bad}개`:'모두 OK');process.exit(bad?1:0)})();
