/* ===== 소리: 켜고 끄기, 로고 소리, 모든 소리가 지나가는 믹서 =====
   효과음은 sfx.js, 음악은 music.js에 있어요. 파일은 하나도 받지 않고 브라우저에서 만들어요. */
let ac=null,muted=false;try{muted=localStorage.dbs_mute==='1'}catch{}
/* 기존 게임과 같은 오디오 컨텍스트 및 음소거 설정을 사용한다. */
function enableAudio(){
  try{
    ac??=new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state!=='running')ac.resume().catch(()=>{});
    if(muted)napAudio()
  }catch{}
}
/* 소리를 끄면 울림과 누르개도 셈을 멈춰요. 켜 두면 조용해도 계속 돌아서 배터리를 써요 */
let nap=0;
function napAudio(){clearTimeout(nap);nap=setTimeout(()=>{if(muted&&ac?.state==='running')ac.suspend?.().catch(()=>{})},900)}
/* 전화가 오거나 화면을 껐다 켜면 휴대폰이 소리를 멈춰요. 돌아와서 처음 누를 때 다시 켜요 */
const wakeSound=()=>{if(ac&&!muted&&!document.hidden&&ac.state!=='running')enableAudio()};
for(const k of['pointerdown','touchend','keydown','visibilitychange'])document.addEventListener(k,wakeSound,{passive:true,capture:true});
function soundLabels(){
  const blocked=!muted&&ac?.state==='suspended';
  $('mute').textContent=muted?'소리 켜기':'소리 끄기';
  $('openingSound').setAttribute('aria-pressed',!muted&&!blocked);
  $('openingSound').setAttribute('aria-label',muted||blocked?'소리 켜기':'소리 끄기');
  $('hear').hidden=!blocked||$('studio').hidden
}
function setMute(off){
  muted=off;
  if(muted){stopPops();napAudio()}else enableAudio();
  try{localStorage.dbs_mute=muted?'1':'0'}catch{}
  soundLabels()
}

// 음정이 없는 짧은 노이즈를 필터에 통과시켜 팝과 반짝이는 잔향을 만든다.
let noise=null,popBus=null;
function stopPops(){
  if(!popBus)return;
  const bus=popBus;popBus=null;
  bus.gain.setTargetAtTime(0,ac.currentTime,.008);
  setTimeout(()=>bus.disconnect(),80)
}
function logoPop(spark){
  if(muted||ac?.state!=='running'||document.hidden)return;
  if(!noise){
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
    const data=noise.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
  }
  if(!popBus){popBus=ac.createGain();popBus.connect(ac.destination)}
  const now=ac.currentTime;
  function puff(delay,duration,from,to,q,volume){
    const t=now+delay,s=ac.createBufferSource(),filter=ac.createBiquadFilter(),amp=ac.createGain();
    s.buffer=noise;filter.type='bandpass';filter.Q.value=q;
    filter.frequency.setValueAtTime(from,t);filter.frequency.exponentialRampToValueAtTime(to,t+duration);
    amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(volume,t+.005);
    amp.gain.exponentialRampToValueAtTime(volume*.22,t+duration*.42);
    amp.gain.exponentialRampToValueAtTime(.0001,t+duration);
    s.connect(filter).connect(amp).connect(popBus);
    s.start(t,Math.random()*.25,duration)
  }
  puff(0,.13,spark?1420:1070,105,9,spark?2.35:1.82);
  puff(.006,.18,460,65,2.2,spark?1.58:.88);
  if(spark){
    puff(.01,.25,2800,9700,3,.09);
    for(let i=0;i<6;i++){
      const hz=2800+Math.random()*5000;
      puff(.025+i*.055+Math.random()*.019,.13,hz,hz*.81,52,.45*(1-i/8))
    }
  }
}

/* ===== 믹서 =====
   효과음 → 누르개 → 낮추개 ─┐
   음악 → 낮추개 ────────────┤
   보스 예고 ────────────────┴→ 넘침 막이 → 스피커 */
class Mixer{
  constructor(ctx,small){
    this.c=ctx;this.cap=small?16:24;this.bufs=new Map();this.live=[];this.last={};
    const G=v=>{const g=ctx.createGain();g.gain.value=v;return g};
    /* 브라우저의 누르개는 소리를 스스로 다시 키워요. 그만큼 되돌려서 크기를 우리가 정해요 */
    const press=(thr,ratio,a,r)=>{const p=ctx.createDynamicsCompressor();p.threshold.value=thr;p.ratio.value=ratio;p.knee.value=0;p.attack.value=a;p.release.value=r;const back=G(10**(thr*(1-1/ratio)*.6/20));p.connect(back);return[p,back]};
    this.master=G(1);const[top,topOut]=press(-7,20,.002,.12),soft=ctx.createWaveShaper(),L=new Float32Array(1025);
    for(let i=0;i<1025;i++){const x=i/512-1,m=Math.abs(x);L[i]=Math.sign(x)*(m<.7?m:.7+.2*Math.tanh((m-.7)/.2))}soft.curve=L;
    this.master.connect(top);topOut.connect(soft).connect(ctx.destination);
    this.sfx=G(1);const[sp,spOut]=press(-17,3.5,.003,.16);this.low=G(1);this.sfx.connect(sp);spOut.connect(this.low).connect(this.master);this.cue=G(1);this.cue.connect(this.master); // 보스 예고는 따로 지나가고, 그동안 나머지가 물러나요
    this.music=G(.76);this.dull=ctx.createBiquadFilter();this.dull.type='lowpass';this.dull.frequency.value=18000;this.dull.Q.value=.3;this.duck=G(1);this.music.connect(this.dull).connect(this.duck).connect(this.master);
    const n=Math.round(ctx.sampleRate*(small?1.3:2.1)),b=ctx.createBuffer(2,n,ctx.sampleRate);
    for(let k=0;k<2;k++){const d=b.getChannelData(k),r=rngOf(91+k);let v=0;for(let i=0;i<n;i++){const u=i/n,m=.45+.4*u;v=v*m+(r()*2-1)*(1-m);d[i]=v*(1-u)**2.6*Math.min(1,i/200)}}
    const hall=ctx.createConvolver();hall.buffer=b;this.hallM=G(.5);this.hallM.connect(hall);this.hallS=G(.5);this.hallS.connect(hall);const out=G(.6);hall.connect(out).connect(this.duck)}
  /* 만들어 둔 소리를 꺼내요. 없으면 그 자리에서 만들어요(느려요. 싸울 때는 part나 when을 써요) */
  buf(key,make=shape.bind(null,key),sr=rateOf(key)||this.c.sampleRate){return this.bufs.get(key)||this.put(key,make(sr),sr)}
  put(key,d,sr){const b=this.c.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);this.bufs.set(key,b);return b}
  /* 일꾼이 있는데 아직 안 만든 소리인가 */
  lacks(key){return !!this.kiln?.w&&!this.bufs.has(key)}
  /* 지금 있으면 주고, 없으면 부탁만 하고 이번은 건너뛰어요 */
  part(key){if(this.lacks(key)){this.kiln.want([key],1);return null}return this.buf(key)}
  /* 모두 준비되면 fn */
  when(keys,fn){const L=keys.filter(k=>this.lacks(k));if(!L.length)return fn();let n=L.length;for(const k of L)this.kiln.call(k,()=>{if(!--n)fn()});this.kiln.want(L,1)}
  /* 하나 틀기. 돌려받은 g로 크기를 바꿀 수 있어요 */
  start(b,t,{v=1,rate=1,pan=0,to=this.sfx,send=null,wet=0,loop=false,off=0}={}){
    const c=this.c,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;s.loop=loop;if(off<.03)off=0; // 조금 늦은 것은 처음부터 틀고, 많이 늦은 것은 중간부터 살짝 키우며 틀어요. 바로 틀면 딱 소리가 나요
    if(off){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006)}else g.gain.setValueAtTime(v,t);s.connect(g);let o=g;
    if(pan&&c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(to);if(wet&&send){const w=c.createGain();w.gain.value=wet;o.connect(w).connect(send)}
    s.start(t,off);return{s,g}}
  /* 효과음 하나. 같은 소리가 겹치면 작게, 자리가 모자라면 덜 중요한 것부터 비켜요 */
  play(key,S,{v=1,t=this.c.currentTime,rate=1,pan=0,off=0,make,pri=S.pri??1}={}){
    /* 아직 없으면 만들어지는 대로 틀어요. 때를 맞춘 소리는 늦은 만큼 건너뛰고, 짧은 소리는 너무 늦으면 버려요 */
    if(v>=.03&&this.lacks(key)){this.when([key],()=>{const late=this.c.currentTime-t,timed=S.cue||S.move;if(late<(timed?1:pri>1?.4:.15))this.play(key,S,{v,rate,pan,pri,off:off+(timed?Math.max(0,late):0)})});return false}
    if(v<.03||t-(this.last[S.id]??-9)<(S.gap??.07))return false;
    this.live=this.live.filter(q=>q.end>t);const same=this.live.filter(q=>q.id===S.id).length;if(same>=(S.max??3))return false;
    if(this.live.length>=this.cap){const q=this.live.reduce((a,b)=>b.pri<a.pri||(b.pri===a.pri&&b.end<a.end)?b:a);if(q.pri>=pri)return false;q.g.gain.setTargetAtTime(0,t,.008);q.s.stop(t+.05);this.live.splice(this.live.indexOf(q),1)}
    this.last[S.id]=t;const b=this.buf(key,make),n=this.start(b,t,{v:v/Math.sqrt(1+same*.8),rate,pan,to:S.cue?this.cue:this.sfx,wet:S.wet||0,send:this.hallS,off});
    this.live.push({...n,id:S.id,pri,end:t+(b.duration-off)/rate});
    if(S.duck&&(S.cue||t>(this.cueTill||0))){const k=S.cue?(b.duration-off)*.8:S.dl||.35;if(S.cue)this.cueTill=t+k;for(const[g,n]of S.cue?[[this.duck,S.duck],[this.low,Math.min(.85,S.duck+.25)]]:[[this.duck,S.duck]]){const d=g.gain;d.cancelScheduledValues(t);d.setTargetAtTime(1-n*Math.min(1,v),t,S.cue?.012:.03);d.setTargetAtTime(1,t+k,.3)}}
    return true}}
/* ===== 가마: 소리를 미리 구워 두는 곳 =====
   계산은 일꾼(Worker)이 따로 해서 화면이 멈칫하지 않아요. 파일을 더 받지 않게 claySet을 글로 바꿔 보내요.
   일꾼을 못 쓰는 곳에서는 여기서 틈틈이 하나씩 만들어요 */
class Kiln{
  constructor(mix){this.m=mix;this.list=[];this.busy=new Map();this.calls=new Map();this.timer=0;this.w=null;
    try{const u=URL.createObjectURL(new Blob([`const K=(${claySet})(${TAU},${rngOf});onmessage=e=>{const[k,sr]=e.data,d=K.shape(k,sr);postMessage([k,sr,d],[d.buffer])}`],{type:'text/javascript'}));
      this.w=new Worker(u);this.w.onmessage=e=>{const[k,sr,d]=e.data;this.busy.delete(k);if(!mix.bufs.has(k))mix.put(k,d,sr);this.done(k);this.go()};
      this.w.onerror=()=>{this.w?.terminate();this.w=null;this.list.unshift(...this.busy.keys());this.busy.clear();this.go()}}catch{this.w=null}}
  /* first=1이면 줄 맨 앞으로 */
  want(keys,first){const L=keys.filter(k=>!this.m.bufs.has(k)&&!this.busy.has(k));if(!L.length)return;const has=new Set(L);if(first)this.list=[...L,...this.list.filter(k=>!has.has(k))];else{const old=new Set(this.list);this.list.push(...L.filter(k=>!old.has(k)))}this.go()}
  drop(no){this.list=this.list.filter(k=>!no(k)||this.calls.has(k))}
  call(k,fn){const L=this.calls.get(k);L?L.push(fn):this.calls.set(k,[fn])}
  done(k){const L=this.calls.get(k);this.calls.delete(k);L?.forEach(f=>f())}
  go(){if(this.w){while(this.busy.size<2&&this.list.length){const k=this.list.shift();if(this.m.bufs.has(k)){this.done(k);continue}this.busy.set(k,1);this.w.postMessage([k,rateOf(k)||this.m.c.sampleRate])}}
    else if(!this.timer&&this.list.length)this.timer=setTimeout(()=>{this.timer=0;const k=this.list.shift();if(k){this.m.buf(k);this.done(k)}this.go()},30)}}
let mixer=null;
const mix1=()=>{if(!mixer){mixer=new Mixer(ac,touch);mixer.kiln=new Kiln(mixer)}return mixer};
const soundOn=()=>ac&&!muted&&ac.state==='running'&&!document.hidden;
