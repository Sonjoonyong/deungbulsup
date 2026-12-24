/* ===== 배경 음악과 타격 소리 =====
   파일 없이 그 자리에서 연주해요. 곡마다 화음 진행과 빠르기를 정해 두고, 짧은 가락 하나를 조금씩 바꿔 가며 되풀이해요(A A' B A).
   싸우는 동안에는 저음과 북이 얹히고, 방을 깨면 빠져요. */
const midi=n=>440*2**((n-69)/12);
/* root=으뜸음, scale=음계, prog=화음(으뜸음부터 반음 수, 한 마디씩), bpm, lead=가락 소리 */
const SONGS={
  camp:{root:62,scale:[0,2,4,7,9],prog:[[0,4,7,14],[-3,0,4,9],[-7,-3,0,7],[-5,-1,2,9]],bpm:70,lead:'kalimba',seed:11,air:.9},
  z1:{root:57,scale:[0,2,3,7,10],prog:[[0,3,7,10],[-4,0,3,10],[-7,-4,0,3],[-2,2,5,9]],bpm:86,lead:'kalimba',seed:23,air:.75},
  z2:{root:54,scale:[0,2,4,6,9,11],prog:[[0,4,7,11],[2,6,9,14],[-3,0,4,7],[-1,2,6,11]],bpm:78,lead:'glass',seed:37,air:1},
  z3:{root:60,scale:[0,3,5,7,10],prog:[[0,3,7,12],[-4,0,3,8],[-2,1,5,8],[-5,-2,2,5]],bpm:92,lead:'reed',seed:41,air:.7},
  boss:{root:57,scale:[0,2,3,5,7,8,10],prog:[[0,3,7,12],[0,3,8,12],[-2,2,5,10],[-1,2,5,8]],bpm:124,lead:'reed',seed:53,air:.6,war:1},
  last:{root:60,scale:[0,1,3,5,7,8,11],prog:[[0,3,7,12],[1,5,8,13],[-4,0,3,8],[-1,2,5,8]],bpm:136,lead:'reed',seed:67,air:.6,war:1}};
/* 화음과 반음으로 부딪히는 음은 화음 쪽으로 옮겨요 */
const near1=(n,ch,root)=>{const pc=v=>((v%12)+12)%12,L=ch.map(c=>pc(root+c));if(L.includes(pc(n)))return n;return L.includes(pc(n+1))?n+1:L.includes(pc(n-1))?n-1:n};
class Band{
  constructor(ctx,out){this.c=ctx;const g=this.out=ctx.createGain();g.gain.value=.0;const press=ctx.createDynamicsCompressor();press.threshold.value=-20;press.ratio.value=3;g.connect(press).connect(out);
    const n=Math.round(ctx.sampleRate*(touch?1.4:2.4)),b=ctx.createBuffer(2,n,ctx.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k),r=rngOf(91+k);let v=0;for(let i=0;i<n;i++){v=v*.55+(r()*2-1)*.45;d[i]=v*(1-i/n)**2.6}}
    const hall=ctx.createConvolver();hall.buffer=b;this.wet=ctx.createGain();this.wet.gain.value=.55;this.wet.connect(hall).connect(g);this.dry=ctx.createGain();this.dry.connect(g);
    this.fight=ctx.createGain();this.fight.gain.value=0;this.fight.connect(this.dry);
    const z=this.hiss=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=z.getChannelData(0),r=rngOf(7);for(let i=0;i<d.length;i++)d[i]=r()*2-1;this.bar=0;this.at=0}
  tone(t,f,d,v,type='sine',to=this.dry,wet=.5,a=.008,bend=0){const c=this.c,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(bend)o.frequency.exponentialRampToValueAtTime(bend,t+d*.5);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(to);if(wet){const w=c.createGain();w.gain.value=wet;g.connect(w).connect(this.wet)}o.start(t);o.stop(t+d+.02)}
  puff(t,f,q,d,v,to=this.dry,type='bandpass',end=0){const c=this.c,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=this.hiss;b.type=type;b.frequency.setValueAtTime(f,t);if(end)b.frequency.exponentialRampToValueAtTime(end,t+d);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(to);s.start(t,(t*7.3)%.6,d)}
  pad(t,notes,d,v){const c=this.c,lp=c.createBiquadFilter(),g=c.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(420,t);lp.frequency.linearRampToValueAtTime(980,t+d*.5);lp.frequency.linearRampToValueAtTime(420,t+d);lp.Q.value=.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.35);g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d*1.25);lp.connect(g);g.connect(this.dry);g.connect(this.wet);
    for(const n of notes)for(const k of[-5,5]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=midi(n);o.detune.value=k;const w=c.createGain();w.gain.value=.16;o.connect(w).connect(lp);o.start(t);o.stop(t+d*1.3)}}
  lead(t,n,d,v,kind){const f=midi(n);if(kind==='kalimba'){this.tone(t,f,1.5,v,'sine',this.dry,.7,.004);this.tone(t,f*3.01,.22,v*.22,'sine',this.dry,.3,.002);this.tone(t,f*2,.7,v*.16,'triangle',this.dry,.4,.003)}
    else if(kind==='glass'){this.tone(t,f,2.4,v*.8,'sine',this.dry,1,.03);this.tone(t,f*2.76,1.1,v*.13,'sine',this.dry,.9,.01);this.tone(t+.012,f*1.003,2.2,v*.35,'sine',this.dry,1,.05)}
    else{this.tone(t,f,Math.max(.35,d*1.3),v*.5,'triangle',this.dry,.6,.03);this.tone(t,f*2,Math.max(.3,d),v*.13,'sawtooth',this.wet,0,.04)}}
  drum(t,v,to=this.fight){this.tone(t,118,.34,v,'sine',to,.25,.003,42);this.puff(t,240,.8,.07,v*.5,to,'lowpass')}
  phrase(s,part){ // 가락 두 마디: 같은 씨앗이면 같은 가락, 되풀이할 때는 끝만 바꿔요
    const r=rngOf(s.seed*31+(part==='B'?7:1)),L=[],beats=[0,1,1.5,2,3,4,4.5,5.5,6,7];let k=part==='B'?6:3+(r()*3|0);for(const b of beats){if(r()<(s.war?.12:.3)&&b)continue;k=clamp(k+[-2,-1,-1,1,1,2][r()*6|0],0,s.scale.length*2);L.push([b,k,.5+r()])}return L}
  play(name,until){ // 정해진 시각까지 미리 악보를 보내요
    const s=SONGS[name],beat=60/s.bpm;if(this.name!==name){this.name=name;this.bar=0;this.at=Math.max(this.c.currentTime+.08,this.at>this.c.currentTime+2?0:this.at)}
    if(this.at<this.c.currentTime)this.at=this.c.currentTime+.05;
    while(this.at<until){const t=this.at,i=this.bar,ch=s.prog[i%4],sec='AABA'[(i>>2)%4],rr=rngOf(i*77+s.seed),inScale=k=>s.root+12*(s.war?0:1)+12*Math.floor(k/s.scale.length)+s.scale[k%s.scale.length];
      this.pad(t,ch.map(n=>s.root-12+n),beat*4,s.war?.1:.15*s.air);
      const rest=!s.war&&(i>>2)%8===7; // 가끔은 가락이 쉬어요
      if(!rest)for(const[b,k,d]of this.phrase(s,sec)){if((b<4)!==(i%2===0))continue;let K=k;if(sec==='A'&&(i>>2)%4===1&&b>5)K=Math.max(0,k-1);const T=t+(b%4)*beat+(rr()-.5)*.012,n=near1(inScale(K),ch,s.root);this.lead(T,n,d*beat,(b%2?.075:.1)*(s.war?.85:1),s.lead);if(!s.war&&rr()<.22)this.lead(T+beat*.5,n+12,beat,.03,s.lead)}
      for(let q=0;q<4;q++){if(!s.war&&q%2===1&&rr()<.6)continue;this.tone(t+q*beat,midi(s.root-12+ch[[0,2,1,2][q]]),beat*2.4,.035,'triangle',this.dry,.7,.02)}
      /* 싸울 때만 들리는 층 */
      const low=s.root-24+ch[0];for(let q=0;q<8;q++){const T=t+q*beat/2;if(s.war||q%2===0||q===3)this.tone(T,midi(low+(q===6?7:0)),beat*.46,s.war?.17:.14,'triangle',this.fight,.08,.006);this.puff(T,7200,1.2,.04,q%2?.02:.034,this.fight,'highpass')}
      for(const q of s.war?[0,1.5,2,3,3.5]:[0,2,2.5])this.drum(t+q*beat,q%2?.15:.21);for(const q of[1,3])this.puff(t+q*beat,1700,.9,.13,.12,this.fight);
      if(s.war&&i%4===3)for(let q=0;q<4;q++)this.drum(t+(3+q*.25)*beat,.12+q*.03);
      this.at+=beat*4;this.bar++}}
}
let tune=null,songOn=true;try{songOn=localStorage.dbs_song!=='0'}catch{}
const songNow=()=>camp()?'camp':calmRoom()?'camp':R.k==='boss'&&!R.clear?(R.d>=LAST?'last':'boss'):'z'+zoneOf(R.d);
setInterval(()=>{
  if(!ac||ac.state!=='running')return;const on=me.in&&songOn&&!muted&&!document.hidden;if(!tune){if(!on)return;tune=new Band(ac,ac.destination)}
  const t=ac.currentTime;tune.out.gain.setTargetAtTime(on?1:0,t,on?.8:.12);if(!on)return;
  const hot=!camp()&&!R.clear&&!calmRoom()&&(R.k!=='hunt'&&R.k!=='elite'||alive().some(q=>q.awake||q.act));tune.fight.gain.setTargetAtTime(hot?1:0,t,hot?.5:1.4);
  const next=songNow();if(tune.name&&tune.name!==next&&!tune.swap){tune.swap=t+.7;tune.out.gain.cancelScheduledValues(t);tune.out.gain.setTargetAtTime(0,t,.2)}
  if(tune.swap){if(t<tune.swap){tune.out.gain.setTargetAtTime(0,t,.2);return}tune.swap=0;tune.at=0}
  tune.play(next,t+.6)},120);
/* 짧은 소리. 같은 소리는 너무 겹치지 않게 해요 */
const sfxAt={};
function sfx(k,v=1){if(!ac||muted||ac.state!=='running')return;const t=ac.currentTime;if(t-(sfxAt[k]||-9)<(k==='hit'?.045:.09))return;sfxAt[k]=t;tune??=new Band(ac,ac.destination);const b=tune,o=b.sfxOut??=(()=>{const g=ac.createGain();g.gain.value=.8;g.connect(ac.destination);return g})();
  if(k==='hit'){b.puff(t,900,.9,.07,.2*v,o,'bandpass',300);b.tone(t,190,.08,.1*v,'triangle',o,0,.002,90)}
  if(k==='big'){b.puff(t,1400,.7,.13,.3*v,o,'bandpass',240);b.tone(t,150,.16,.22*v,'triangle',o,0,.002,55)}
  if(k==='block'){b.tone(t,1250,.16,.05*v,'square',o,0,.002,1180);b.tone(t,1870,.22,.04*v,'sine',o,0,.002)}
  if(k==='hurt'){b.tone(t,240,.24,.24*v,'sawtooth',o,0,.004,80);b.puff(t,520,.8,.14,.25*v,o)}
  if(k==='pop'){b.tone(t,320,.2,.15*v,'sine',o,0,.004,760);b.puff(t,2400,1,.16,.12*v,o,'bandpass',5200)}
  if(k==='boom'){b.tone(t,96,.6,.5*v,'sine',o,0,.004,32);b.puff(t,420,.6,.4,.42*v,o,'lowpass',90)}
  if(k==='warn'){b.tone(t,620,.12,.06*v,'triangle',o,0,.004,700);b.tone(t+.11,820,.16,.06*v,'triangle',o,0,.004,900)}
  if(k==='roar'){b.tone(t,92,.95,.28*v,'sawtooth',o,0,.08,58);b.tone(t,69,.95,.24*v,'square',o,0,.1,47);b.puff(t,360,1.4,.9,.35*v,o,'bandpass',160)}
  if(k==='gate'){for(let i=0;i<4;i++)b.tone(t+i*.07,midi(62+[0,7,12,16][i]),1.2,.09*v,'sine',o,0,.01)}
  if(k==='down'){for(let i=0;i<3;i++)b.tone(t+i*.16,midi(62-i*4),.6,.13*v,'triangle',o,0,.01)}}
/* 직업마다 다른 기술 소리. b=연주하는 곳, t=시각, v=크기, o=나가는 곳, r=조금씩 다른 높이 */
const VOICE={
  guard:[(b,t,v,o,r)=>{b.puff(t,620*r,1.1,.1,.26*v,o,'bandpass',260);b.tone(t+.02,392*r,.22,.07*v,'triangle',o,0,.003,370)},
    (b,t,v,o)=>{[62,69,74].forEach((n,i)=>b.tone(t+i*.05,midi(n),1.1,.08*v,'sine',o,0,.02));b.puff(t,900,.8,.5,.07*v,o,'bandpass',3200)},
    (b,t,v,o)=>{for(let i=0;i<3;i++)b.tone(t+i*.1,midi(50),.2,.16*v,'triangle',o,0,.004,midi(45))}],
  stone:[(b,t,v,o,r)=>{b.puff(t,300*r,.8,.16,.34*v,o,'lowpass',110);b.tone(t+.03,110*r,.2,.2*v,'triangle',o,0,.003,58)},
    (b,t,v,o)=>{b.tone(t,82,.7,.34*v,'sine',o,0,.004,36);for(let i=0;i<4;i++)b.puff(t+i*.07,500-i*70,.9,.14,.22*v,o,'lowpass',120)},
    (b,t,v,o)=>{for(let i=0;i<3;i++){b.puff(t+i*.07,1500+i*400,3,.07,.2*v,o);b.tone(t+i*.07,midi(57+i*5),.3,.06*v,'triangle',o,0,.003)}}],
  hunter:[(b,t,v,o,r)=>{b.tone(t,520*r,.09,.11*v,'triangle',o,0,.002,260);b.puff(t+.01,2600*r,1.6,.11,.12*v,o,'bandpass',5200)},
    (b,t,v,o)=>{for(let i=0;i<3;i++){b.tone(t+i*.035,460+i*90,.09,.1*v,'triangle',o,0,.002,250);b.puff(t+i*.035,2400+i*500,1.6,.12,.1*v,o,'bandpass',5600)}},
    (b,t,v,o)=>{b.tone(t,300,.3,.13*v,'triangle',o,0,.004,900);b.puff(t,1200,1.2,.34,.2*v,o,'bandpass',6800)}],
  shade:[(b,t,v,o,r)=>{b.puff(t,3400*r,2.2,.1,.15*v,o,'bandpass',1300);b.tone(t,1320*r,.12,.025*v,'sine',o,0,.002,990)},
    (b,t,v,o)=>{b.puff(t,700,1,.26,.24*v,o,'bandpass',4600);b.tone(t,220,.22,.07*v,'sine',o,0,.01,660)},
    (b,t,v,o)=>{for(let i=0;i<3;i++)b.puff(t+i*.075,3000-i*400,2,.12,.16*v,o,'bandpass',1100)}],
  herb:[(b,t,v,o,r)=>{b.puff(t,1800*r,1.4,.09,.11*v,o,'bandpass',900);b.tone(t+.01,midi(76)*r,.18,.05*v,'sine',o,0,.004)},
    (b,t,v,o)=>{[62,66,69,74,78].forEach((n,i)=>b.tone(t+i*.055,midi(n),.8,.06*v,'sine',o,0,.01));b.puff(t,1500,.8,.4,.06*v,o,'bandpass',4200)},
    (b,t,v,o)=>{b.tone(t,midi(69),.7,.09*v,'sine',o,0,.03,midi(74));b.tone(t+.16,midi(78),.9,.07*v,'sine',o,0,.02)}],
  bard:[(b,t,v,o,r)=>{const n=[62,64,67,69,71,74][Math.random()*6|0];b.tone(t,midi(n),.4,.09*v,'triangle',o,0,.003);b.tone(t,midi(n+12),.2,.03*v,'sawtooth',o,0,.002)},
    (b,t,v,o)=>{[74,71,67,62].forEach((n,i)=>b.tone(t+i*.06,midi(n),.7,.08*v,'triangle',o,0,.004))},
    (b,t,v,o)=>{[62,67,71,74].forEach((n,i)=>b.tone(t+i*.09,midi(n),.6,.08*v,'triangle',o,0,.01));b.tone(t+.36,midi(79),.9,.06*v,'triangle',o,0,.01)}]};
function voice(e,id){const w=VOICE[e.r]?.[id];if(!w||!ac||muted||ac.state!=='running')return;const far=Math.abs(e.x-me.x),v=e===me?1:.45*clamp(1-far/900,0,1),t=ac.currentTime,k='v'+e.r+id;if(v<.05||t-(sfxAt[k]||-9)<.08)return;sfxAt[k]=t;
  sfx('');w(tune,t,v,tune.sfxOut,.95+Math.random()*.1)}
/* 뛰기와 내려앉기: 아주 작게 */
function hopSound(up){if(!ac||muted||ac.state!=='running')return;const t=ac.currentTime;if(t-(sfxAt.hop||-9)<.06)return;sfxAt.hop=t;sfx('');if(up)tune.tone(t,250,.12,.05,'sine',tune.sfxOut,0,.004,430);else tune.puff(t,340,.8,.07,.08,tune.sfxOut,'lowpass',140)}
const songLabel=()=>{$('song').textContent=songOn?'음악 끄기':'음악 켜기'};songLabel();
$('song').onclick=()=>{songOn=!songOn;try{localStorage.dbs_song=songOn?'1':'0'}catch{}songLabel();$('song').blur()};
