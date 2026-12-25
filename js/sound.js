/* ===== 소리: 켜고 끄기, 로고 소리, 모든 소리가 지나가는 믹서 =====
   효과음은 sfx.js, 음악은 music.js에 있어요. 파일은 하나도 받지 않고 브라우저에서 만들어요. */
let ac=null,muted=false;try{muted=localStorage.dbs_mute==='1'}catch{}
/* 기존 게임과 같은 오디오 컨텍스트 및 음소거 설정을 사용한다. */
function enableAudio(){
  try{
    ac??=new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state!=='running')ac.resume().catch(()=>{})
  }catch{}
}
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
  if(muted)stopPops();else enableAudio();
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

/* ===== 소리 빚기 =====
   짧은 소리와 악기 음을 미리 숫자로 만들어 두고 틀기만 해요. 싸우는 동안 휴대폰이 할 일이 아주 적어요.
   t=시작, f=높이, d=길이, v=크기, a=커지는 시간, to=바뀔 높이 */
const WAVE=new Float32Array(65536);for(let i=0;i<65536;i++)WAVE[i]=Math.sin(TAU*i/65536);
class Clay{
  constructor(sr,sec,seed=1){this.sr=sr;this.d=new Float32Array(Math.ceil(sr*sec));this.r=rngOf(seed)}
  tone(t,f,d,v,type='sine',a=.004,to=0,o={}){
    const{sr}=this,out=this.d,i0=Math.round(t*sr),n=Math.min(out.length-i0,Math.round(d*sr)),up=Math.max(1,a*sr),glide=(o.glide??.55)*d*sr,hold=(o.hold||0)*d*sr,k=Math.exp(Math.log(.001)/Math.max(1,n-up-hold));let e=1;
    let p=o.phase||0;const step=to?Math.pow(to/f,1/glide):1;let w=f/sr;
    for(let i=0;i<n;i++){if(i<glide)w*=step;p+=w*(o.vib?1+o.vib*WAVE[(o.rate||5.5)*i/sr*65536&65535]:1);if(p>=1)p-=1;let y;
      if(type==='sine')y=WAVE[p*65536&65535];else if(type==='triangle')y=1-4*Math.abs(((p+.25)%1)-.5);
      else{const blep=q=>q<w?(q/w-1)*(1-q/w):q>1-w?((q-1)/w+1)**2:0;y=2*p-1-blep(p);if(type==='square'){const q=(p+.5)%1;y-=2*q-1-blep(q)}}
      if(i>=up+hold)e*=k;out[i0+i]+=y*v*(i<up?i/up:e)*(o.trem?1-o.trem*(.5+.5*Math.sin(TAU*(o.tr||18)*i/sr)):1)}
    return this}
  puff(t,f,q,d,v,type='bandpass',to=0,a=.002){
    const{sr,r}=this,out=this.d,i0=Math.round(t*sr),n=Math.min(out.length-i0,Math.round(d*sr)),up=Math.max(1,a*sr),k=Math.exp(Math.log(.001)/Math.max(1,n-up)),R1=1/q;let e=1,s1=0,s2=0,G=0,h=0;
    for(let i=0;i<n;i++){if(i%16===0){const F=Math.min(sr*.45,to?f*Math.pow(to/f,i/n):f);G=Math.tan(Math.PI*F/sr);h=1/(1+G*(G+R1))}
      const x=r()*2-1,hp=(x-(G+R1)*s1-s2)*h,b=G*hp+s1;s1=G*hp+b;const l=G*b+s2;s2=G*b+l;
      out[i0+i]+=(type==='lowpass'?l:type==='highpass'?hp:b*R1)*v*(i<up?i/up:e*=k)}
    return this}
  /* 귀에 들리는 크기(가장 큰 60ms)를 lv 데시벨에 맞추고, 끝은 딱 소리가 안 나게 줄여요 */
  level(lv){const{d,sr}=this,w=Math.round(sr*.06),c=Math.exp(-TAU*130/sr);let lp=0,sum=0,top=0,peak=0;const e=new Float32Array(d.length);
    for(let i=0;i<d.length;i++){lp=lp*c+d[i]*(1-c);const y=d[i]-lp*.75;e[i]=y*y;sum+=e[i]-(i>=w?e[i-w]:0);if(sum>top)top=sum;peak=Math.max(peak,Math.abs(d[i]))}
    if(top>0){const g=Math.min(10**(lv/20)/Math.sqrt(top/w),.9/peak);for(let i=0;i<d.length;i++)d[i]*=g}
    const f=Math.min(d.length,Math.round(sr*.006));for(let i=0;i<f;i++)d[d.length-1-i]*=i/f;return d}}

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
  /* 만들어 둔 소리를 꺼내요. 없으면 그 자리에서 만들어요 */
  buf(key,make,sr=this.c.sampleRate){let b=this.bufs.get(key);if(!b){const d=make(sr);b=this.c.createBuffer(1,d.length,sr);b.getChannelData(0).set(d);this.bufs.set(key,b)}return b}
  /* 하나 틀기. 돌려받은 g로 크기를 바꿀 수 있어요 */
  start(b,t,{v=1,rate=1,pan=0,to=this.sfx,send=null,wet=0,loop=false,off=0}={}){
    const c=this.c,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;s.loop=loop;g.gain.setValueAtTime(v,t);s.connect(g);let o=g;
    if(pan&&c.createStereoPanner){o=c.createStereoPanner();o.pan.value=pan;g.connect(o)}o.connect(to);if(wet&&send){const w=c.createGain();w.gain.value=wet;o.connect(w).connect(send)}
    s.start(t,off);return{s,g}}
  /* 효과음 하나. 같은 소리가 겹치면 작게, 자리가 모자라면 덜 중요한 것부터 비켜요 */
  play(key,S,{v=1,t=this.c.currentTime,rate=1,pan=0,off=0,make,pri=S.pri??1}={}){
    if(v<.03||t-(this.last[S.id]??-9)<(S.gap??.07))return false;
    this.live=this.live.filter(q=>q.end>t);const same=this.live.filter(q=>q.id===S.id).length;if(same>=(S.max??3))return false;
    if(this.live.length>=this.cap){const q=this.live.reduce((a,b)=>b.pri<a.pri||(b.pri===a.pri&&b.end<a.end)?b:a);if(q.pri>=pri)return false;q.g.gain.setTargetAtTime(0,t,.008);q.s.stop(t+.05);this.live.splice(this.live.indexOf(q),1)}
    this.last[S.id]=t;const b=this.buf(key,make,S.sr),n=this.start(b,t,{v:v/Math.sqrt(1+same*.8),rate,pan,to:S.cue?this.cue:this.sfx,wet:S.wet||0,send:this.hallS,off});
    this.live.push({...n,id:S.id,pri,end:t+(b.duration-off)/rate});
    if(S.duck&&(S.cue||t>(this.cueTill||0))){const k=S.cue?(b.duration-off)*.8:S.dl||.35;if(S.cue)this.cueTill=t+k;for(const[g,n]of S.cue?[[this.duck,S.duck],[this.low,Math.min(.85,S.duck+.25)]]:[[this.duck,S.duck]]){const d=g.gain;d.cancelScheduledValues(t);d.setTargetAtTime(1-n*Math.min(1,v),t,S.cue?.012:.03);d.setTargetAtTime(1,t+k,.3)}}
    return true}}
let mixer=null;
const mix1=()=>mixer??=new Mixer(ac,touch);
const soundOn=()=>ac&&!muted&&ac.state==='running'&&!document.hidden;
