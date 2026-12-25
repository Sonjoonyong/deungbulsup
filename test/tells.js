// 예고와 판정 재기: 모든 적과 보스의 공격을 하나씩 돌려, 땅에 그린 예고와 실제로 맞는 자리와 때를 견줘요. 브라우저 없이 20초쯤.
// node tells.js [이름] : 공격마다 [가장 짧은 예고(초), 예고 없이 맞는 폭(걸음), 표시했지만 안 맞는 폭, 뛰면 피해지는지]. ALL=1이면 괜찮은 것도 모두 적어요
// 땅에 24걸음마다 허수아비를 세우고(뛴 높이에도 한 줄), 그림 함수(band, circ, spot, beamV)가 언제 어디를 칠하는지 받아 적어요. 날아오는 탄은 난 때부터 땅에 닿을 때까지를 재요
const stage=require('./stage'),fs=require('fs'),path=require('path'),ROOT=path.join(__dirname,'..'),only=process.argv[2]||'';
const need=(q,boss)=>boss?.7:.5; // 이보다 짧으면 고쳐야 해요
let code=[...fs.readFileSync(path.join(ROOT,'index.html'),'utf8').matchAll(/<script src="([^"?]+)/g)].map(m=>fs.readFileSync(path.join(ROOT,m[1]),'utf8')).join('\n;');
for(const k of['band','circ','spot','beamV'])code=code.replace(new RegExp(`(^|\\n)const ${k}=\\(`),`$1let ${k}=(`);
code=code.replace('mineL=()=>me.in?(bot?[me,bot]:[me]):[]','mineL=()=>globalThis.__dum||(me.in?(bot?[me,bot]:[me]):[])');
const w=stage({art:0,w:2700,h:700,code}),run=w.run;w.go(.2);w.join();w.go(.3);
run(`globalThis.__m=[];{const M=(a,b)=>__m.push([Math.min(a,b),Math.max(a,b)]),b0=band,c0=circ,s0=spot,v0=beamV;
  band=(a,b,p,h)=>{if(Math.abs(b-a)>3)M(a,b);b0(a,b,p,h)};circ=(x,y,r,p)=>{M(x-r,x+r);c0(x,y,r,p)};spot=(x,y,p)=>{M(x-46,x+46);s0(x,y,p)};beamV=(x,w,p,c)=>{if(c===undefined)M(x-w,x+w);v0(x,w,p,c)}}
  globalThis.__h=[];hurt=(e,n,q)=>{if(e.no!==undefined&&(q===mobs[0]||PROP2[q?.k]||!q&&MOBS[mobs[0]?.k]?.boss))__h.push([e.no,e.up,n])};`);
run('enterRoom([R.ep+1,77,2,"hunt",1,0,0],true)');w.go(.5);
const Z=[...run('KIND')].filter(k=>run(`MOBS['${k}'].acts.length`)||run(`!!PROP2['${k}']`)),SKIP=new Set(['carried','dropped','call','howl']),dt=1/60,bad=[],rows=[];
/* 여러 번 이어지는 공격은 절반 아래에서 한 번 더 길어져서 두 가지로 재요 */
const one=(k,a,half)=>{
  const z=run(`(()=>{for(let z=1;z<9;z++)if(BOSSES[z]?.includes('${k}'))return z;return 1})()`),boss=run(`!!MOBS['${k}'].boss`);
  run(`{globalThis.__dum=null;const L=Array.from({length:lastOf()},(_,i)=>i+1).filter(d=>zoneOf(d)===${z});enterRoom([R.ep+1,77,L.at(-1),'boss',1,0,0],true);R.at=now()-5;mobs.length=shots.length=fx.length=0;R.ev='';brambles=[];vents=[];sacks=[];coals=[];webs=[];brier=[];drops2=[];brands=[];
    rimEp=-1;brandAt=1e9;R.rainAt=1e9;dropAt2=1e9;me.x=W/2-150;me.y=ground(me.x);cam.x=W/2;const q=addMob(1,'${k}',W/2);q.max=9e6;q.f=-1;q.stage=9;q.wn=9;q.halfSay=1;q.kn=9;q.finSay=1;q.awake=true;q.next=now()+99;q.mine=${half?'5e6':'0'};R.flies=[];
    const D=[];for(let x=80,i=0;x<W-60;x+=24,i++)for(const up of[0,1])D.push({no:i,up,u:'d'+i+'_'+up,x,y:ground(x)-(up?112:0),r:'hunter',c:0,hp:100,mh:0,vx:0,vy:0,f:1,g:!up,cd:[0,0,0],down:0,hurtT:-9,bl:{}});globalThis.__dum=D;globalThis.__dx=D.map(e=>e.x);mobDo(q,'${a}',Math.round(me.x),Math.round(me.y),1)}`);
  const X=run('__dum.filter(e=>!e.up).map(e=>e.x)'),d=run(`ACT['${a}'].d`),on=X.map(()=>[-9,-9]),mark=X.map(()=>0),hit=X.map(()=>0),air=X.map(()=>0),W0=X.map(()=>9),fly=[];let seen=new Map();
  for(let t=0;t<Math.min(9,d+1.6);t+=dt){run(`__m.length=0;__h.length=0;for(const e of __dum){e.x=__dx[__dum.indexOf(e)];e.y=ground(e.x)-(e.up?112:0);e.hurtT=-9;e.held=0;e.g=!e.up}if(mobs[0])mobs[0].next=now()+99;me.hp=maxHp(me);me.down=0`);w.step(1000*dt);
    for(const[i,up]of run('__h')){if(up)air[i]=1;else{if(!hit[i]||t-on[i][1]<.12)W0[i]=Math.min(W0[i],mark[i]?t-on[i][0]:0);hit[i]=1}}
    for(const[p,q]of run('__m'))X.forEach((x,i)=>{if(x>p-4&&x<q+4){if(t-on[i][1]>.12)on[i][0]=t;on[i][1]=t;mark[i]=1}});
    for(const[s,y]of run(`shots.filter(s=>s.foe).map((s,i)=>[s.id??=Math.random(),ground(s.x)-s.y])`)){if(!seen.has(s))seen.set(s,[t,0]);if(y<70&&!seen.get(s)[1]){seen.get(s)[1]=1;fly.push(t)}}}
  const n=hit.filter(Boolean).length,W1=hit.map((h,i)=>h?W0[i]:9),short=Math.min(...W1),blind=hit.filter((h,i)=>h&&W0[i]<=.05).length*24,over=mark.filter((m,i)=>m&&!hit[i]).length*24,ups=air.filter((v,i)=>v&&hit[i]).length;
  return{k,a,half,boss,w:run(`ACT['${a}'].w`),d,n:n*24,short:n?short:null,blind,over,jump:n?ups<n*.25:null,fly:fly.length?Math.min(...fly):null}};
for(const k of[Z[0],...Z]){const L=[...new Set([...run(`MOBS['${k}'].acts`),...run(`MOBS['${k}'].boss?[]:[MORE['${k}']?.[0]].filter(Boolean)`),...run(`[...(finale({k:'${k}'})||LASTB['${k}']?LASTB['${k}'].sig:[])]`),...run(`B2['${k}']?[B2['${k}'].scene]:[]`)])];
  if(only&&!(k+' '+L.join(' ')).includes(only))continue;
  for(const a of L){if(SKIP.has(a)||rows.some(r=>r.k===k&&r.a===a)||!run(`!!ACT['${a}']`))continue;for(const h of run(`MOBS['${k}'].boss`)?[0,1]:[0]){const r=one(k,a,h);if(!rows.warm){rows.warm=1;one(k,a,h)}rows.push(r)}}}
const f=v=>v===null?'-':v.toFixed(2);
for(const r of rows){const min=need(r.k,r.boss),why=[r.short!==null&&r.short<min&&r.short>.05&&'예고가 짧음',r.blind>48&&'예고 없는 자리',r.over>Math.max(200,r.n*.5)&&'넓게 표시'].filter(Boolean);if(why.length)bad.push(r);
  if(why.length||process.env.ALL)console.log(`${r.k}.${r.a}${r.half?'(절반)':''}`.padEnd(22),`예고 ${f(r.short)}`,`(w ${r.w})`,`맞는 폭 ${r.n}`,`예고 없이 ${r.blind}`,`안 맞는 표시 ${r.over}`,r.jump===null?'':r.jump?'뛰기':'비키기',r.fly===null?'':`탄 ${f(r.fly)}`,why.join(', '))}
if(w.errs.length)console.log('오류',w.errs.length,String(w.errs[0]?.stack||w.errs[0]).slice(0,400));
console.log(`공격 ${rows.length}가지 가운데 살펴볼 것 ${bad.length}`);
