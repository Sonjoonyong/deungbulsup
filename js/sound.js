/* ===== 소리: 다섯 음만 쓰는 작은 종소리 ===== */
let ac=null,muted=false;try{muted=localStorage.dbs_mute==='1'}catch{}
/* 기존 게임과 같은 오디오 컨텍스트 및 음소거 설정을 사용한다. */
function enableAudio(){
  try{
    ac??=new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state!=='running')ac.resume().catch(()=>{})
  }catch{}
}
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

const NOTES=[523.25,587.33,659.25,783.99,880,1046.5];
function chime(i,v0=1){if(!ac||muted)return;const t=ac.currentTime;for(const[k,v]of[[1,.07],[2.01,.022]]){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=NOTES[i]*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*v0,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.2)}}

