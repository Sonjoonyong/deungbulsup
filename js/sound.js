/* ===== 소리: 다섯 음만 쓰는 작은 종소리 ===== */
let ac=null,muted=false;try{muted=localStorage.dbs_mute==='1'}catch{}
const NOTES=[523.25,587.33,659.25,783.99,880,1046.5];
function chime(i,v0=1){if(!ac||muted)return;const t=ac.currentTime;for(const[k,v]of[[1,.07],[2.01,.022]]){const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=NOTES[i]*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*v0,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+1.1);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.2)}}

