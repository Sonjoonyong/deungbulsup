// 휴대폰에서 흔한 끊김을 흉내 내요. 브라우저 없이: node wifi.js [무엇] [판수=2]
//   꺼짐(화면이 10~50초 꺼짐) 방장꺼짐 바뀜(와이파이에서 데이터로) 방장바뀜 사라짐(말없이) 방장사라짐 우회로(한 사람은 직접 연결이 막힘) 반쪽(직접 막힌 사람과 우회로 막힌 사람이 함께) 문앞(방을 옮기는 순간 둘이 새로고침)
//   OLD=폴더 OLDN=0,2이면 그 사람들은 옛 화면(그 폴더의 게임)이에요
//   RELAY=0이면 우회로 없이, SEED로 같은 판을 다시, LOG=1이면 누가 누구를 못 봤는지, END=150이면 일이 난 뒤 그만큼(초) 더 봐요
// 0.5초마다 서로 보이는지를 재서, 일이 끝난 뒤(꺼졌던 사람이 돌아온 뒤) 가장 오래 안 보인 시간과 끝까지 안 보인 짝을 적어요
const {wires,FAKE,gameCode}=require('./long.js'),stage=require('./stage'),E=process.env;
const rngOf=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const code=FAKE+gameCode(),oldCode=E.OLD?FAKE+require(E.OLD+'/test/long.js').gameCode():'',OLDN=new Set((E.OLDN||'').split(',').filter(Boolean).map(Number)),JOB=['guard','hunter','herb','shade','bard','stone'],NONE={connect:()=>({on(){},subscribe(){},publish(){},end(){},reconnect(){}})};
async function play(what,seed){
  const rnd=rngOf(seed),net=wires(rngOf(seed+1),60),n=6,C=[],store=Array.from({length:n},()=>({})),errs=[],deaf=new Set(),far=new Set();let now=0;const todo=[];
  if(what==='우회로'||what==='반쪽')far.add(1+rnd()*(n-1)|0);if(what==='반쪽'){let i;do i=1+rnd()*(n-1)|0;while(far.has(i));deaf.add(i)}
  net.bad=(a,b)=>far.has(a.i)||far.has(b.i);
  const open=(i,how)=>{const c=C[i]={i,errs:[],cut:0,frozen:0,at:now};net.inside(c,()=>{const w=c.w=stage({code:OLDN.has(i)?oldCode:code,random:rngOf(seed*31+i+(how==='cont'?99:0)),store:store[i],hash:'#abcde',date:1798200000000-now,t0:5000+now+rnd()*4000});w.win.Peer=net.peerFor(c);w.win.mqtt=E.RELAY==='0'||deaf.has(i)?NONE:net.mqttFor(c);
    const $=k=>w.doc.getElementById(k);$('skip').click();w.run('draw=drawTitle=()=>{};warmTick=()=>{};window.__notale=1;save.n.run=2;save.n.t_pro=save.n.t_end=1');
    if(how==='cont'&&!$('cont').hidden)$('cont').click();else{$('play').click();w.doc.querySelector(`[data-r=${JOB[i]}]`).click();$('name').value='P'+i;$('code').value='abcde';$('card').requestSubmit()}w.run('tale&&stopTale()')})};
  const close=(i,soft)=>{const c=C[i];if(!c)return;if(soft)net.inside(c,()=>c.w.key('','pagehide'));soft===0?net.vanish(c):net.kill(c);C[i]=null};
  const on=(c,s)=>net.inside(c,()=>c.w.run(s)),all=s=>C.map(c=>c&&!c.frozen?on(c,s):null),later=(s,f)=>todo.push([now+s*1000,f]);
  /* 안 보임: 화면에 아예 없거나, 2.5초 넘게 옛 자리에 멈춰 있음 */
  let blind=new Map,worst=0,from=1e12,left=[],who='';
  const look=()=>{const L=C.map(c=>c&&!c.frozen?on(c,`[uid,me.in,R.ep+'/'+R.seed+'/'+R.d+R.k,allies().filter(o=>o.u&&performance.now()-o.at<2500).map(o=>o.u)]`):null);left=[];
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=i+'>'+j;if(i===j||!L[i]||!L[j]){blind.delete(k);continue}if(L[i][1]&&L[j][1]&&L[i][3].includes(L[j][0])){blind.delete(k);continue}left.push(k);if(now<from)continue;if(!blind.has(k))blind.set(k,now);const t=(now-blind.get(k))/1000;if(t>worst){worst=t;who=k}}return L};
  const go=async s=>{for(const e=now+s*1000;now<e;){now+=25;net.run(now);for(const q of todo.splice(0))q[0]<=now?q[1]():todo.push(q);for(const c of C)if(c&&!c.frozen)net.inside(c,()=>c.w.step(25));if(now%500===0)look();if(now%100===0)await new Promise(setImmediate);for(const c of C)if(c){errs.push(...c.w.errs.splice(0).map(e=>e.stack||e),...c.errs.splice(0))}}};
  for(let i=0;i<n;i++){open(i,'new');await go(1.2)}await go(far.size?26:8);
  for(const c of C)if(c&&on(c,'leads()')){on(c,"enterRoom([R.ep+1,777,30,'hunt',6,0,0,9],true)");break}await go(4);all('setInterval(()=>{me.inv=now()+9;me.down=0},200);me.hp=maxHp(me);me.picks=0;stash()');await go(2);const b0=left.length;
  const H=C.findIndex(c=>on(c,"NET.role==='host'")),G=(H+1+(rnd()*(n-1)|0))%n,v=/^방장/.test(what)?H:G,kind=what.replace('방장','');let note='';
  const sleep=(i,s)=>{const c=C[i];on(c,'document.hidden=true');net.freeze(c,s*1000);later(s,()=>{net.inside(c,()=>{c.w.step(s*1000)});net.thaw(c);on(c,'document.hidden=false');net.inside(c,()=>c.w.key('','visibilitychange'));from=now});};
  from=now;
  if(kind==='꺼짐'){const s=[4,12,28,50][seed%4];note=s+'초';sleep(v,s)}
  if(kind==='바뀜'){const g=[500,3000,6000][seed%3],k=[1000,1000,30000][(seed/3|0)%3];note=`틈 ${g/1000}초, 서버 줄은 ${k/1000}초 뒤에 앎`;net.swap(C[v],g,k)}
  if(kind==='사라짐')close(v,0);
  if(what==='문앞'){const a=G,b=(G+2)%n;for(const i of[a,b])later(rnd()*1.2,()=>{close(i,1);later(1+rnd()*1.5,()=>open(i,'cont'))});later(.4+rnd()*.8,()=>{for(const c of C)if(c&&on(c,'leads()')){on(c,"goRoom('hunt')");break}});from=now+4500}
  await go(+E.END||70);const L=look(),rooms=[...new Set(L.filter(Boolean).map(q=>q[2]))];
  return{b0,v,H,note,worst,who,left,rooms,errs,far:[...far],deaf:[...deaf],wire:left.length?all("JSON.stringify([NET.role,NET.msg,tries,NET.peer?.open,R.ep,R.k,R.d,[...S.others.values()].map(o=>[o.name,o.ep,o.away?1:0,performance.now()-(o.p2p??-1e5)|0,performance.now()-(o.relay??-1e5)|0])])"):0}}
(async()=>{const A=process.argv[2]&&process.argv[2]!=='모두'?process.argv[2].split(','):['꺼짐','방장꺼짐','바뀜','방장바뀜','사라짐','방장사라짐','우회로','반쪽','문앞'],N=+(process.argv[3]||2),S0=+(E.SEED||1),MAX=+(E.MAX||(E.RELAY==='0'?12:6));let bad=0;
  for(const a of A)for(let k=0;k<N;k++){const r=await play(a,S0+k),no=r.b0||r.left.length||r.rooms.length>1||r.errs.length||r.worst>MAX;if(no)bad++;
    console.log(no?'FAIL':'OK  ',`${a} ${r.note} 판 ${S0+k} (P${r.v}${r.v===r.H?' 방장':''}${r.far.length?' 직접 막힘 P'+r.far:''}${r.deaf.length?' 우회로 막힘 P'+r.deaf:''}) 처음 ${r.b0} · 가장 오래 안 보임 ${r.worst}초 ${r.worst?r.who:''} · 끝까지 ${r.left.length}`,r.rooms.length>1?'방이 갈림 '+r.rooms:'',[...new Set(r.errs.map(e=>String(e).slice(0,160)))].slice(0,2).join(' | '));if(no&&E.LOG&&r.wire)for(const[i,w]of r.wire.entries())if(w)console.log('    P'+i,w)}
  console.log(bad?`실패 ${bad}개`:'모두 OK');process.exit(bad?1:0)})();
