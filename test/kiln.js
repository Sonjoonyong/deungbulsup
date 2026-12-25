// 소리를 만드는 일꾼이 제대로 도는지, 일꾼이 없거나 도중에 멈춰도 소리가 나는지 봐요: node kiln.js. 30초쯤
process.env.SOUND=1;require('./page.js')(async p=>{let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'OK  ':'FAIL',n,x)},w=ms=>p.waitForTimeout(ms);
  await p.evaluate(()=>{draw=()=>{};setMute(false);stopTale();window.__main=0;window.__on=1;const f=shape.bind(null),o=Mixer.prototype.buf;Mixer.prototype.buf=function(k,...a){if(__on&&!this.bufs.has(k))__main++;return o.call(this,k,...a)}});await w(6000);
  let q=await p.evaluate(()=>({w:!!mixer.kiln.w,n:mixer.bufs.size,main:__main,left:mixer.kiln.list.length,song:tune?.name}));ok('일꾼이 모두 만들고 화면 쪽은 쉼',q.w&&q.n>100&&!q.main&&!q.left&&q.song==='camp',JSON.stringify(q));
  ok('일꾼이 만든 소리가 여기서 만든 것과 같음',await p.evaluate(()=>['big/0/0','boom/0/0','kalimba69'].filter(k=>mixer.bufs.has(k)).every(k=>{const b=mixer.bufs.get(k),d=shape(k,b.sampleRate),e=b.getChannelData(0);return d.length===e.length&&d.every((x,i)=>x===e[i])})));
  ok('없는 소리는 만들어지는 대로',await p.evaluate(async()=>{mixer.bufs.delete('nova/0/0');mixer.live=[];sound('nova');for(let i=0;i<20;i++){await new Promise(r=>setTimeout(r,30));if(mixer.live.some(q=>q.id==='nova'))return true}return false}));
  await p.evaluate(()=>{mixer.kiln.w.onerror();R.d=3;R.seed=77;goRoom('boss');me.inv=1e9});await w(9000);
  q=await p.evaluate(()=>({w:!!mixer.kiln.w,main:__main,left:mixer.kiln.list.length,song:tune?.name,late:tune?.late|0}));ok('일꾼이 멈추면 직접 만들며 이어 감',!q.w&&q.main>10&&['oldroot','turtle'].includes(q.song),JSON.stringify(q));
  console.log(bad?bad+'개 실패':'모두 통과')});
