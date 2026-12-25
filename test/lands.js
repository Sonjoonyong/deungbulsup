// 새 지역의 소리: 지역마다 제 노래와 배경 소리, 우두머리 방, 새 보스의 노래와 등장, 소리 메모리: node lands.js. 1분쯤
process.env.SOUND=1;require('./page.js')(async p=>{let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)},w=ms=>p.waitForTimeout(ms),at=()=>p.evaluate(()=>({song:tune?.name,heat:tune?.heat,air:air?.name,late:tune?.late|0,mem:+[...mixer.bufs.values()].reduce((a,b)=>a+b.length*4/1e6,0).toFixed(1)}));
  await p.evaluate(()=>{window.__notale=1;setMute(false);stopTale();draw=()=>{};window.__s=[];const o=Mixer.prototype.play;Mixer.prototype.play=function(k,S,q){const r=o.call(this,k,S,q);if(r)__s.push(S.id);return r};setInterval(()=>{me.inv=now()+1;me.hp=maxHp(me)},50)});await w(1500);
  const room=(k,z,n)=>p.evaluate(([k,z,n])=>{R.seed=77;R.d=LONG.indexOf(z)*PER+n-1;goRoom(k)},[k,z,n]);let q,most=0;
  for(const z of[4,5,6,7,8]){
    await room('hunt',z,2);await w(3200);q=await at();most=Math.max(most,q.mem);ok(`${z}지역의 노래와 배경`,q.song===`z${z}b`&&q.air==='z'+z,JSON.stringify(q));
    await room('chief',z,4);await w(2600);await p.evaluate(()=>{const c=mobs.find(q=>q.chief);me.x=c.x-300;c.awake=true;c.mine=c.max*.3});await w(1200);q=await at();most=Math.max(most,q.mem);ok(`${z}지역 우두머리`,q.song===`z${z}x`&&q.heat===2,JSON.stringify(q));
    await p.evaluate(()=>{const c=mobs.find(q=>q.chief);c.mine=c.max*.8});await w(1000);q=await at();ok(`${z}지역 우두머리 막판`,q.heat===3,JSON.stringify(q));
    const k=['angler','knight','spider','bear','moth'][z-4];if(!await p.evaluate(([k,z])=>MOBS[k]&&!!(BOSSES[z]=[k]),[k,z])){console.log('     아직 없는 보스',k);continue}
    await room('hunt',z,7);await w(2200);await p.evaluate(()=>{__s.length=0});await room('boss',z,8);await w(3600);q=await at();const s=await p.evaluate(()=>__s);most=Math.max(most,q.mem);ok(`보스 ${k}: 등장과 노래`,q.song===k&&s.includes('enter_'+k),JSON.stringify(q)+(s.includes('enter_'+k)?'':[...new Set(s)].join()));
    await p.evaluate(()=>{for(const m of alive())m.mine=1e7});await w(500);ok(`보스 ${k}: 쓰러짐`,await p.evaluate(k=>__s.includes('fall_'+k),k));await w(3800)}
  await w(3000);q=await at();ok('밀린 적 없음',q.late===0,q.late);ok('소리 메모리 22MB 아래',most<22,most+'MB');
  console.log(bad?bad+'개 실패':'모두 통과')});
