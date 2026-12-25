// 여럿이 한꺼번에 새로고침해도 서로 다 보이는지: 브라우저 없이. node reload.js [판수=12] [직접 연결이 막힌 사람 수=1]
// 여섯이 30번째 방에서 싸우다가 거의 함께 새로고침해요. 15초, 30초 뒤에 서로 안 보이는 짝을 세요. RELAY=0이면 우회로도 없이, HARD=1이면 인사 없이 꺼져서 서버에 옛 이름이 남아요
const {wires,FAKE,gameCode}=require('./long.js'),stage=require('./stage'),E=process.env,N=+(process.argv[2]||12),BAD=+(process.argv[3]??1);
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// OLD=폴더 OLDN=0,3이면 그 사람들은 옛 화면이에요. 새 화면과 섞여도 되는지 봐요
const code=FAKE+gameCode(),oldCode=E.OLD?FAKE+require(E.OLD+'/test/long.js').gameCode():'',OLDN=new Set((E.OLDN||'').split(',').filter(Boolean).map(Number)),JOB=['guard','hunter','herb','shade','bard','stone'];
async function play(seed){
  const rnd=rngOf(seed),net=wires(rngOf(seed+1),60),n=6,C=[],store=Array.from({length:n},()=>({}));let now=0;const errs=[];
  const sick=new Set();while(sick.size<BAD)sick.add(rnd()*n|0);net.bad=(a,b)=>sick.has(a.i)||sick.has(b.i);
  const open=(i,how)=>{const c=C[i]={i,errs:[],cut:0,frozen:0};net.inside(c,()=>{const w=c.w=stage({code:OLDN.has(i)?oldCode:code,random:rngOf(seed*31+i+(how==='cont'?99:0)),store:store[i],hash:'#abcde',date:1798200000000-now,t0:5000+now+rnd()*4000});w.win.Peer=net.peerFor(c);w.win.mqtt=E.RELAY==='0'?{connect:()=>({on(){},subscribe(){},publish(){},end(){},reconnect(){}})}:net.mqttFor(c);
    const $=k=>w.doc.getElementById(k);$('skip').click();w.run('draw=drawTitle=()=>{};warmTick=()=>{};window.__notale=1;save.n.run=2;save.n.t_pro=save.n.t_end=1');
    if(how==='cont'&&!$('cont').hidden)$('cont').click();else{$('play').click();w.doc.querySelector(`[data-r=${JOB[i]}]`).click();$('name').value='P'+i;$('code').value='abcde';$('card').requestSubmit()}w.run('tale&&stopTale()')})};
  const close=(i,soft)=>{const c=C[i];if(!c)return;if(soft)net.inside(c,()=>c.w.key('','pagehide'));for(const e of c.w.errs)errs.push(e.message||e);net.kill(c,E.HARD?5000+rnd()*25000:0);C[i]=null};
  const go=async s=>{for(const e=now+s*1000;now<e;){now+=25;net.run(now);for(const[t,f]of todo.splice(0))t<=now?f():todo.push([t,f]);for(const c of C)if(c)net.inside(c,()=>c.w.step(25));if(now%500===0)peek();if(now%100===0)await new Promise(setImmediate)}},todo=[]; // 우회로의 잠그고 푸는 일은 여러 번 쉬어야 끝나요. 덜 쉬면 우회로 소식만 몇 초씩 늦어져요
  /* 0.5초마다 재서, 새로고침한 사람이 모두 들어온 뒤(8초) 가장 오래 안 보인 시간 */
  let from=1e12,worst=0,who='';const since=new Map(),peek=()=>{if(now<from)return;const B=new Set(blind());for(const k of[...since.keys()])if(!B.has(k))since.delete(k);for(const k of B){if(!since.has(k))since.set(k,now);const t=(now-since.get(k))/1000;if(t>worst){worst=t;who=k}}};
  const on=(c,s)=>net.inside(c,()=>c.w.run(s)),all=s=>C.map(c=>c?on(c,s):null);
  const blind=()=>{const L=C.map(c=>c&&on(c,`[uid,me.in,R.ep,allies().filter(o=>o.u&&performance.now()-o.at<4000).map(o=>o.u)]`)),out=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&!(L[i]&&L[j]&&L[i][3].includes(L[j][0])))out.push(i+'>'+j);return out};
  for(let i=0;i<n;i++){open(i,'new');await go(1.2)}await go(BAD?26:8);const b0=blind();
  for(const c of C)if(c&&on(c,'leads()')){on(c,"enterRoom([R.ep+1,777,30,'hunt',6,0,0,9],true)");break}await go(4);all('me.inv=now()+9999;me.down=0;me.hp=maxHp(me);me.picks=0;stash()');await go(1);
  for(let i=0;i<n;i++){const t=now+rnd()*3000;todo.push([t,()=>close(i,!E.HARD)]);todo.push([t+900+rnd()*3000,()=>open(i,'cont')])}
  await go(8);const R=[];from=now;for(const s of[7,15,30]){await go(s);R.push(blind())}
  /* 살리기: 방장이 아닌 둘이 가까이 있을 때 한 사람을 쓰러뜨려요 */
  const g=C.map((c,i)=>i).filter(i=>on(C[i],"NET.role!=='host'")&&!sick.has(i)),[x,y]=g;let raise='';
  if(y!==undefined){all("if(R.k==='halt'&&leads())goRoom('hunt')");await go(4);for(const i in C)on(C[i],i==x?'if(tale)stopTale();if(sceneOn())skipScene();me.inv=0;me.hp=0;me.down=45;me.x=600;me.y=ground(600)':i==y?'me.inv=now()+9999;me.down=0;me.hp=maxHp(me);me.x=620;me.y=ground(620);bot=null':'me.inv=now()+9999;me.down=0;me.hp=maxHp(me);me.x=1500;me.y=ground(1500)');const d0=on(C[x],'me.down');await go(4.5);raise=`P${y}가 P${x}를 살리기 ${d0|0}→${Math.max(0,on(C[x],'me.down')).toFixed(1)}`;if(on(C[x],'me.down')>d0-6)raise+=' 못 살림'}
  return{raise,worst,who,seed,sick:[...sick],b0,R,errs,wire:R[1].length?all(`JSON.stringify([NET.role,NET.msg,tries,NET.peer?.open,me.in,R.k,R.ep,[...S.others.values()].map(o=>[o.name,o.ep,o.away?'안 들어옴':'',performance.now()-(o.p2p??-1e5)|0,performance.now()-(o.relay??-1e5)|0])])`):null}}
(async()=>{let bad=0;const S0=+(E.SEED||1);for(let k=0;k<N;k++){const r=await play(S0+k),B=r.R[1].length;if(B&&r.worst>3||r.worst>8||r.errs.length||/못/.test(r.raise))bad++;console.log(B&&r.worst>3||r.worst>8||/못/.test(r.raise)?'FAIL':'OK  ',`판 ${r.seed} 막힌 사람 ${r.sick.join()||'없음'} · 처음 ${r.b0.length} · 새로고침 뒤 안 보이는 짝: 15초 ${r.R[0].length}, 30초 ${r.R[1].length}, 60초 ${r.R[2].length}, 가장 오래 ${r.worst}초 ${r.worst?r.who:''} · ${r.raise}`,r.errs.slice(0,1).join());if(B&&!E.QUIET)for(const[i,w]of r.wire.entries())console.log('    P'+i,w)}console.log(bad?`실패 ${bad}개`:'모두 OK');process.exit(bad?1:0)})();
