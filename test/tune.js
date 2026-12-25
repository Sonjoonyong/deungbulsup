// 곡이 제때 바뀌는지 혼자 하는 판으로 봐요: node tune.js. 30초쯤 걸려요
process.env.SOUND=1;require('./page.js')(async p=>{let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)},w=ms=>p.waitForTimeout(ms),at=()=>p.evaluate(()=>({song:tune?.name,heat:tune?.heat,up:tune?.up,late:tune?.late|0,key:tune?.key.root}));
  await p.evaluate(()=>{setMute(false);draw=()=>{};window.__s=[];const o=Mixer.prototype.play,g=Band.prototype.sting;Mixer.prototype.play=function(k,S,q){const r=o.call(this,k,S,q);if(r)__s.push(S.id);return r};Band.prototype.sting=function(k,t){__s.push('sting:'+k);return g.call(this,k,t)};setInterval(()=>{me.inv=now()+1;if(window.__die)me.inv=0},50)});
  const took=()=>p.evaluate(()=>__s.splice(0)),room=(k,d)=>p.evaluate(([k,d])=>{R.d=d-1;R.seed=77;goRoom(k)},[k,d]);
  await w(1500);let q=await at();ok('마을 음악',q.song==='camp'&&q.heat===0,JSON.stringify(q));
  await room('wave',2);await w(3500);q=await at();ok('1지역 싸움 음악',q.song==='z1'&&q.heat>=1,JSON.stringify(q));ok('파도 뿔피리',(await took()).includes('wave'));
  await p.evaluate(()=>{me.ult=100;for(const m of alive())m.mine=1e6;win(now())});await w(500);let s=await took();ok('방을 깨면 마무리 가락과 궁극기 알림',s.includes('sting:win')&&s.includes('ready'),[...new Set(s)].join());await w(1500);q=await at();ok('깨면 잔잔해짐',q.song==='z1'&&q.heat===0,JSON.stringify(q));
  await room('boss',4);await w(4200);q=await at();ok('보스 음악',['oldroot','turtle'].includes(q.song)&&q.heat===1,JSON.stringify(q));
  await p.evaluate(()=>{const b=alive()[0];b.mine=b.max*.5});await w(1800);q=await at();ok('체력 절반: 2단계',q.heat===2,JSON.stringify(q));
  await p.evaluate(()=>{const b=alive()[0];b.mine=b.max*.75;mobDo(b,b.k==='turtle'?'burst':'slam',me.x,me.y,++b.an)});await w(4000);q=await at();ok('마지막 단계: 한 음 위로',q.heat===3&&q.up===2,JSON.stringify(q));s=await took();ok('보스 예고 소리',s.some(k=>['jump','move'].includes(k)),[...new Set(s)].join());
  await p.evaluate(()=>{setMute(true)});await w(400);await took();await w(700);ok('소리를 끄면 아무것도 안 남',(await took()).length===0&&!(await at()).song);await p.evaluate(()=>setMute(false));await w(500);ok('다시 켜면 보스 음악부터',['oldroot','turtle'].includes((await at()).song));
  await p.evaluate(()=>{const b=alive()[0];b.mine=1e6;for(const m of alive())m.mine=1e6});await w(1000);s=await took();ok('보스를 이긴 가락',s.includes('sting:boss'),[...new Set(s)].join());await w(3600);q=await at();ok('이긴 뒤 지역 음악',q.song==='z1'&&q.heat===0,JSON.stringify(q));
  await p.evaluate(()=>{for(let i=0;i<3;i++)goRoom('camp',1)});await w(700);ok('졌을 때 가락',(await took()).includes('sting:lose'));await w(2500);ok('마을로 돌아옴',(await at()).song==='camp');q=await at();ok('밀린 적 없음',q.late===0,q.late);
  console.log(bad?bad+'개 실패':'모두 통과')});
