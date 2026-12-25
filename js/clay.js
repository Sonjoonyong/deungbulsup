/* ===== 소리 빚기: 모든 소리의 재료 =====
   효과음, 악기, 배경 소리를 숫자로 빚는 곳이에요. 화면이나 게임은 전혀 모르고 계산만 해요.
   claySet을 통째로 글로 바꿔서 일꾼(Worker)에게도 줘요(sound.js의 Kiln). 그래서 이 안에서는 밖의 이름을 쓰면 안 돼요. 받은 TAU와 rngOf만 써요. */
function claySet(TAU,rngOf){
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

/* ===== 효과음 =====
   SFX[이름]={len=길이(초), lv=크기(데시벨, 클수록 큼), pri=중요한 정도(3은 꼭 들려야 함), gap=다시 나기까지, max=겹칠 수 있는 수,
     wet=울림, n=조금씩 다른 모양 수, key=1이면 지금 음악의 조에 맞춤, duck=음악을 낮추는 정도, cue=1이면 보스 예고(효과음도 함께 물러남), f=빚는 법(c=Clay, w=예고 시간, i=몇 번째 모양)}
   key가 있는 소리는 어느 음악에도 어울리게 도·레·파·솔 자리(62,64,67,69,74…)만 써요. */
const midi=n=>440*2**((n-69)/12);
const bells=(c,L,step,d,v,type='sine',t=0)=>L.forEach((n,i)=>{c.tone(t+i*step,midi(n),d,v,type,.005);c.tone(t+i*step,midi(n)*2.01,d*.5,v*.22,'sine',.003)});
const thud=(c,t,v,f=110,to=38,d=.4)=>{c.tone(t,f,d,v,'sine',.003,to,{glide:.4});c.tone(t,f*2.1,d*.4,v*.4,'triangle',.002,to*2);c.puff(t,900,.7,d*.35,v*.5,'lowpass',160)};
/* 뿔피리: 배음을 하나씩 쌓아서 톱날 소리보다 부드러워요 */
const brass=(c,t,f,d,v,a=.05,to=0)=>[1,.6,.42,.26,.15,.08].forEach((k,h)=>c.tone(t,f*(h+1),d*(1-h*.07),v*k,'sine',a*(1+h*.35),to*(h+1),{glide:.5,hold:.3}));
const beats=(c,w,L,i)=>[0,.42,.74].forEach((k,j)=>{const f=midi(L[j]+i);c.tone(k*w,f,.2,.5,'triangle',.004);c.tone(k*w,f*2,.13,.2,'sine',.003);c.tone(k*w,f/2,.18,.22,'triangle',.004)});
const SFX={
  /* 때리고 맞기 */
/* 맞는 소리는 맞는 쪽의 몸을 따라가요(BODY): 말랑한 것, 돌, 나무, 털, 수정과 얼음, 그림자. 세 가지씩 있어서 연달아 때려도 기계 같지 않아요 */
  hit_soft:{len:.15,f(c,w,i){c.tone(0,300+i*34,.11,.7,'sine',.002,120);c.puff(0,700+i*120,1,.07,.5,'bandpass',260);c.puff(0,3200,.8,.014,.25)}},
  hit_rock:{len:.16,f(c,w,i){c.puff(0,3400+i*350,2.2,.035,.8,'bandpass',2000);c.tone(0,1720+i*130,.06,.45,'triangle',.001,1500);c.tone(0,2650+i*170,.04,.2,'sine',.001);c.tone(0,150,.07,.4,'triangle',.002,85);c.puff(.05,2600,2.6,.05,.35,'bandpass',1500)}},
  hit_wood:{len:.15,f(c,w,i){c.tone(0,430+i*38,.075,.7,'triangle',.001,330);c.tone(0,1010+i*70,.035,.3,'sine',.001,900);c.puff(0,1300,1.4,.04,.45,'bandpass',500)}},
  hit_fur:{len:.14,f(c,w,i){c.puff(0,520+i*70,.8,.1,.9,'bandpass',230,.004);c.tone(0,150+i*12,.09,.5,'sine',.002,68);c.puff(0,1500,1,.03,.3)}},
  hit_glass:{len:.2,f(c,w,i){c.tone(0,2350+i*310,.17,.5,'sine',.001,2300+i*310);c.tone(0,(2350+i*310)*1.47,.09,.25,'sine',.001);c.puff(0,4800,1.8,.03,.6);c.tone(0,240,.06,.4,'triangle',.002,130)}},
  hit_dark:{len:.22,f(c,w,i){c.tone(0,300+i*30,.19,.7,'sine',.004,690+i*50,{glide:.8});c.tone(.01,455+i*42,.15,.3,'sine',.004,1010);c.puff(0,700,2,.1,.3,'bandpass',1500,.01)}},
  big:{len:.32,lv:-17,pri:1,gap:.09,max:2,n:2,wet:.12,f(c,w,i){c.puff(0,1700,.7,.15,.6,'bandpass',230);c.tone(0,165+i*12,.24,.8,'triangle',.002,52);c.puff(0,5200,.8,.03,.4,'highpass');c.tone(.01,midi(81),.26,.09,'sine',.003)}},
  block:{len:.26,lv:-23,pri:0,gap:.09,max:2,f(c){c.tone(0,1250,.16,.3,'square',.002,1170);c.tone(0,1873,.22,.3,'sine',.002);c.tone(0,2790,.12,.16,'sine',.002);c.puff(0,3000,1,.03,.4)}},
  /* 내가 맞는 소리는 때리는 소리와 헷갈리면 안 돼요: 어긋난 두 음이 함께 뚝 떨어져요 */
  hurt:{len:.4,lv:-14,pri:3,gap:.12,max:2,duck:.35,dl:.14,f(c){c.tone(0,740,.34,.5,'triangle',.002,310,{glide:.7});c.tone(0,1046,.26,.32,'triangle',.002,440,{glide:.7});c.tone(0,250,.3,.4,'sawtooth',.003,82);c.puff(0,900,.8,.09,.6);thud(c,0,.4,140,60,.22)}},
  soak:{len:.5,lv:-20,pri:2,gap:.15,max:2,wet:.25,f(c){c.tone(0,990,.4,.4,'sine',.003,930);c.tone(0,1485,.26,.22,'sine',.003,1400);c.tone(0,330,.16,.4,'triangle',.002,250);c.puff(0,2400,1.6,.08,.35)}},
  /* 아군이 쓰러지면 그쪽에서 두 번 부르고, 일어나면 올라가요 */
  fallen:{len:1.2,lv:-16,pri:3,gap:.5,max:2,wet:.4,key:1,duck:.35,dl:.8,f(c){for(const[t,v]of[[0,1],[.42,.75]]){c.tone(t,midi(81),.2,.5*v,'triangle',.005);c.tone(t+.15,midi(74),.5,.55*v,'triangle',.008,midi(74)*.965);c.tone(t+.15,midi(62),.45,.25*v,'triangle',.01)}}},
  risen:{len:.9,lv:-20,pri:2,gap:.4,max:2,wet:.4,key:1,f(c){bells(c,[69,74,81],.075,.6,.4,'triangle')}},
  /* 큰 적이 쓰러짐 */
  trophy:{len:1.1,lv:-17,pri:2,gap:.3,max:2,wet:.4,key:1,duck:.25,dl:.5,f(c){thud(c,0,.8,130,46,.45);c.puff(0,900,1.2,.5,.4,'bandpass',4200,.03);bells(c,[74,81,86],.06,.7,.3,'triangle',.08)}},
  /* 버튼과 알림: 아주 작게 */
  tap:{len:.07,lv:-29,pri:1,gap:.04,max:2,f(c){c.tone(0,880,.05,.5,'triangle',.001,660);c.puff(0,2600,1.2,.02,.3)}},
  nope:{len:.18,lv:-27,pri:1,gap:.3,max:1,f(c){for(const t of[0,.08])c.tone(t,233,.07,.5,'triangle',.003,208);c.tone(0,466,.05,.2,'triangle',.003,415)}},
  cards:{len:.6,lv:-25,pri:1,gap:.4,max:1,wet:.25,f(c){for(let i=0;i<3;i++){c.puff(i*.11,1500+i*350,1.2,.12,.6,'bandpass',4200,.03);c.tone(i*.11+.03,midi(74+i*[0,5,6][i]),.2,.12,'sine',.004)}}},
  again1:{len:.22,lv:-30,pri:0,gap:.2,max:1,key:1,f(c){c.tone(0,midi(81),.18,.5,'sine',.004);c.puff(0,3500,1.5,.04,.2)}},
  again2:{len:.22,lv:-30,pri:0,gap:.2,max:1,key:1,f(c){c.tone(0,midi(86),.18,.5,'sine',.004);c.puff(0,3500,1.5,.04,.2)}},
  down:{len:1.3,lv:-15,pri:3,wet:.4,key:1,duck:.6,dl:1.2,f(c){bells(c,[69,67,62],.17,.75,.5,'triangle');thud(c,.36,.6,90,36,.7)}},
  pop:{len:.32,lv:-21,pri:1,gap:.08,max:3,n:2,wet:.15,f(c,w,i){c.tone(0,330+i*40,.2,.5,'sine',.004,790+i*60);c.puff(.02,2500,1,.2,.4,'bandpass',5600);c.tone(.09,1180+i*150,.16,.12,'sine',.004)}},
  boom:{len:.8,lv:-15,pri:1,gap:.09,max:2,wet:.15,duck:.25,f(c){thud(c,0,1,104,33,.7);c.puff(0,520,.6,.5,.7,'lowpass',90);c.puff(0,1900,.7,.09,.35)}},
  roar:{len:1.35,lv:-15,pri:2,gap:.6,max:1,wet:.35,duck:.45,dl:.8,f(c){c.tone(0,94,1.25,.5,'sawtooth',.09,56,{trem:.55,tr:23});c.tone(0,71,1.25,.4,'square',.12,46,{trem:.4,tr:19});c.tone(.02,188,1,.2,'sawtooth',.12,104,{trem:.6,tr:27});c.puff(0,420,1.5,1.2,1,'bandpass',170,.08);c.puff(.02,1300,2,.8,.3,'bandpass',620,.1)}},
  /* 진행 */
  crumble:{len:1.5,lv:-14.5,pri:3,gap:1,max:1,wet:.35,duck:.45,dl:.7,f(c){thud(c,0,1,100,30,.9);for(let i=0;i<9;i++)c.puff(.04+i*.07,1900-i*170,1.2,.13,.55-.045*i,'bandpass',300);for(let i=0;i<5;i++)c.tone(.05+i*.09,1500-i*190,.4,.14,'triangle',.003,900-i*110)}},
  gate:{len:2,lv:-19,pri:2,wet:.6,key:1,f(c){bells(c,[62,69,74,76],.08,1.5,.4);bells(c,[50],0,1.6,.3)}},
  wave:{len:1.1,lv:-18,pri:2,gap:1,wet:.4,key:1,f(c){for(const[t,n]of[[0,50],[.24,57]]){brass(c,t,midi(n),.75,.4)}thud(c,0,.7);thud(c,.24,.7)}},
  alarm:{len:.7,lv:-19,pri:3,gap:2,wet:.2,key:1,f(c){for(const t of[0,.3])c.tone(t,midi(74),.3,.5,'triangle',.006,midi(74)*.985)}},
  bless:{len:1.7,lv:-19,pri:2,wet:.6,key:1,f(c){bells(c,[62,67,69,74,79],.055,1.2,.35);c.puff(.1,3000,1.2,.7,.1,'bandpass',8000,.2)}},
  ready:{len:1.1,lv:-19,pri:2,gap:2,wet:.5,key:1,f(c){bells(c,[74,81],.09,.8,.4);c.puff(0,1800,1.4,.35,.12,'bandpass',7000,.12)}},
  revive:{len:1.4,lv:-17,pri:2,wet:.5,key:1,f(c){bells(c,[57,62,69,74],.07,1,.4,'triangle')}},
  heart:{len:.42,lv:-20,pri:2,gap:.6,max:1,f(c){for(const[t,v]of[[0,1],[.17,.7]]){c.tone(t,78,.17,v,'sine',.008,48);c.tone(t,156,.1,v*.5,'triangle',.008,90)}}},
  up:{len:.14,lv:-31,pri:0,gap:.06,max:1,f(c){c.tone(0,250,.13,.5,'sine',.005,440);c.puff(0,900,.8,.07,.1,'bandpass',1800)}},
  land:{len:.1,lv:-28,pri:0,gap:.06,max:1,f(c){c.puff(0,420,.8,.09,.6,'lowpass',130);c.tone(0,120,.07,.3,'sine',.002,70)}},
  /* 보스의 예고: 두두둥 세 번 뒤에 공격이 와요. 음이 올라가면 뛰기, 내려가면 비키기, 길게 차오르면 자리 찾기.
     휴대폰 스피커는 저음을 못 내서 600~1200Hz에 가락을 두어요. i=지금 조에 맞춰 옮길 반음(빠르기로 옮기면 공격과 때가 어긋나요) */
  jump:{lv:-14,sr:32000,pri:3,gap:.2,max:2,wet:.1,cue:1,duck:.55,f(c,w,i){beats(c,w,[74,81,86],i);c.puff(w*.6,700,1.4,w*.4,.4,'bandpass',3400,w*.36)}},
  move:{lv:-14,sr:32000,pri:3,gap:.2,max:2,wet:.1,cue:1,duck:.55,f(c,w,i){beats(c,w,[86,81,74],i);c.puff(w*.55,3000,1.4,w*.45,.36,'bandpass',500,w*.4)}},
  gather:{lv:-14,sr:32000,pri:3,gap:.5,max:1,wet:.4,cue:1,duck:.55,f(c,w,i){for(let k=0;k<5;k++)c.tone(k*w/5,midi([74,76,79,81,86][k]+i),w/5+.35,.3+.05*k,'triangle',.01);c.tone(0,midi(50+i),w,.35,'sawtooth',w*.8,midi(62+i),{glide:.95});c.puff(0,300,1.2,w,.7,'bandpass',3200,w*.92)}},
  /* 작은 적의 예고: 짧고 작게, 적마다 다르게 */
  w_moss:{len:.22,f(c){c.tone(0,210,.2,.5,'sine',.02,380);c.puff(0,700,1.5,.12,.2)}},
  w_thorn:{len:.42,f(c){for(const t of[0,.16])c.puff(t,480,1.6,.16,.8,'bandpass',260,.02);c.tone(0,120,.36,.3,'sawtooth',.03,150,{trem:.6,tr:30})}},
  w_wisp:{len:.5,f(c){c.tone(0,520,.48,.4,'sine',.2,980,{vib:.02,rate:9});c.puff(0,1600,2,.45,.2,'bandpass',4200,.3)}},
  w_shroom:{len:.62,f(c){c.tone(0,130,.6,.5,'sine',.35,240,{vib:.03,rate:7});c.puff(0,500,1.2,.6,.5,'bandpass',1300,.45)}},
  w_bat:{len:.34,f(c){for(let i=0;i<3;i++)c.tone(i*.09,1500-i*110,.08,.4,'triangle',.004,1950)}},
  w_bloom:{len:.4,f(c){c.tone(0,300,.34,.4,'triangle',.2,560);c.puff(.05,900,2,.3,.25,'bandpass',2200,.2)}},
  w_wolf:{len:.42,f(c){c.tone(0,118,.4,.5,'sawtooth',.2,168,{trem:.7,tr:30});c.puff(0,480,1.4,.38,.5,'bandpass',900,.2)}},
  w_guardian:{len:.5,f(c){c.puff(0,2200,3,.4,.4,'bandpass',4600,.3);c.tone(0,740,.45,.2,'sine',.2,1100);c.tone(0,1113,.4,.12,'sine',.2,1660)}},
  w_ember:{len:.76,lv:-20,pri:2,f(c){for(let i=0,t=0;i<9;i++){c.tone(t,780+i*70,.06,.5,'square',.003);t+=.125*(1-i*.09)}c.puff(0,2400,1,.75,.35,'highpass',5000,.6)}},
  /* 공격이 터지는 순간 */
  whoosh:{len:.42,lv:-20,gap:.12,wet:.1,f(c){c.puff(0,520,1.1,.4,.9,'bandpass',2100,.1);c.puff(.05,240,1,.34,.5,'lowpass',120,.06)}},
  thump:{len:.75,lv:-15,wet:.2,duck:.3,f(c){thud(c,0,1,98,34,.6);for(let i=0;i<4;i++)c.puff(.03+i*.05,1500-i*240,1.3,.09,.4-.06*i,'bandpass',420)}},
  creak:{len:1.7,lv:-19,wet:.15,f(c){for(let i=0;i<11;i++){const t=i*.14;c.puff(t,480+c.r()*700,2,.11,.8*(1-i/16),'bandpass',220);c.tone(t,96+c.r()*40,.12,.5*(1-i/16),'triangle',.003,58)}}},
  shards:{len:1.5,lv:-20,wet:.25,f(c){for(let i=0;i<12;i++){const t=i*.115;c.tone(t,900+c.r()*900,.14,.3*(1-i/18),'triangle',.002,600);c.puff(t,2600+c.r()*1500,2.5,.09,.5*(1-i/18),'bandpass',1200)}}},
  lob:{len:.34,lv:-22,f(c){for(let i=0;i<3;i++){c.tone(i*.05,260+i*70,.13,.5,'sine',.004,560+i*60);c.puff(i*.05,1000,1,.05,.3)}}},
  orb:{len:.36,lv:-23,wet:.15,f(c){c.tone(0,880,.32,.4,'sine',.006,420);c.tone(0,1320,.2,.18,'triangle',.004,700);c.puff(0,1800,1.3,.16,.3,'bandpass',900)}},
  spray:{len:.65,lv:-20,wet:.25,f(c){c.puff(0,1500,1,.6,.8,'bandpass',5200,.04);for(let i=0;i<7;i++)c.tone(i*.035,1100+i*130,.2,.12,'sine',.004,800+i*90)}},
  gas:{len:.9,lv:-22,wet:.1,f(c){c.puff(0,900,.8,.85,.8,'bandpass',300,.03);for(let i=0;i<5;i++)c.tone(.05+i*.13,170+c.r()*130,.1,.3,'sine',.01,330)}},
  beam:{len:.75,lv:-18,wet:.35,duck:.2,f(c){c.tone(0,1480,.6,.25,'triangle',.003,370);c.tone(0,740,.6,.35,'sine',.003,185);c.puff(0,5200,1,.4,.45,'bandpass',900);thud(c,0,.5,120,48,.4)}},
  sweep:{len:2.1,lv:-19,wet:.35,f(c){for(let i=0;i<11;i++){c.tone(i*.16,1180-i*46,.26,.3,'triangle',.003,420-i*15);c.puff(i*.16,4200,1.1,.13,.4,'bandpass',1200)}}},
  ash:{len:2.3,lv:-20,wet:.15,f(c){for(let i=0;i<13;i++){const t=.1+i*.14;c.puff(t,3000,1.4,.16,.35,'bandpass',700,.05);c.puff(t+.1,520,.8,.1,.55,'lowpass',140)}}},
  roll:{len:2.2,lv:-19,wet:.05,f(c){for(let i=0;i<20;i++)c.puff(i*.105,300+c.r()*160,.9,.13,.6+.4*c.r(),'lowpass',110,.02);c.tone(0,58,2.1,.5,'triangle',.1,52,{trem:.6,tr:9.5,hold:.6})}},
  hooves:{len:1.3,lv:-18,wet:.1,f(c){for(let i=0;i<10;i++){const t=i*.12+(i%2?.03:0);c.tone(t,120-(i%2)*18,.11,.8,'sine',.002,52);c.puff(t,900,1.2,.05,.5,'bandpass',420)}c.puff(0,420,1,1.2,.35,'bandpass',900,.2)}},
  leap:{len:.5,lv:-20,f(c){c.tone(0,110,.42,.6,'triangle',.01,300);c.puff(0,420,1,.45,.7,'bandpass',1700,.05)}},
  nova:{len:1.7,lv:-14,pri:3,wet:.5,duck:.6,dl:.9,f(c){thud(c,0,1.1,84,28,1.2);c.puff(0,3600,.7,1.3,.7,'lowpass',120);c.tone(0,146,1.4,.3,'sawtooth',.01,55,{trem:.4,tr:11})}},
  call:{len:1,lv:-18,wet:.45,f(c){brass(c,0,196,.85,.4,.09,262);brass(c,0,98,.9,.3,.08,131);c.puff(0,700,2,.7,.3,'bandpass',1200,.15)}},
  bite:{len:.3,lv:-20,f(c){for(const t of[0,.12]){c.puff(t,2600,1.6,.07,.7,'bandpass',900);c.tone(t,210,.09,.5,'sawtooth',.003,110)}}},
  cleave:{len:.4,lv:-19,wet:.1,f(c){c.puff(0,3200,1.4,.2,.8,'bandpass',800);c.tone(.02,1450,.32,.16,'sine',.003,1380);thud(c,.03,.5,130,55,.26)}},
  /* 보스의 틈, 새 방, 정예 */
  crack:{len:.4,lv:-18,pri:2,gap:.25,max:2,wet:.15,f(c){for(const[t,v]of[[0,1],[.05,.6],[.12,.4]]){c.puff(t,2900-t*9000,2,.05,.8*v,'bandpass',1100);c.tone(t,410-t*900,.1,.5*v,'triangle',.002,190)}}},
  ember_go:{len:.5,lv:-23,pri:1,gap:1.2,max:1,wet:.3,key:1,f(c){bells(c,[74,81],.08,.32,.4,'triangle')}},
  ember_stop:{len:.55,lv:-22,pri:2,gap:1.2,max:1,wet:.3,key:1,f(c){for(const[t,n]of[[0,81],[.13,76]])c.tone(t,midi(n),.36,.45,'triangle',.01,midi(n)*.94)}},
  dim:{len:1.6,lv:-17,pri:3,gap:1,max:1,wet:.5,key:1,duck:.4,dl:.9,f(c){for(const[t,n]of[[0,69],[.28,67],[.56,62]])c.tone(t,midi(n),.9,.4,'triangle',.02,midi(n)*.97);c.puff(.2,2200,.9,1.1,.3,'bandpass',260,.1)}},
  hatch:{len:.5,lv:-22,pri:1,gap:.3,max:2,wet:.1,f(c){for(let i=0;i<4;i++)c.tone(i*.055,150+i*60,.11,.6,'sine',.012,310+i*70);c.puff(0,700,1.8,.35,.5,'bandpass',1500,.12)}},
  nestfall:{len:1.1,lv:-16,pri:2,gap:.3,max:2,wet:.2,duck:.25,f(c){thud(c,0,.8,120,44,.5);for(let i=0;i<8;i++)c.puff(.02+i*.065+c.r()*.02,900+c.r()*1500,2.4,.06,.7-.06*i,'bandpass',400)}},
  /* 마지막 보스(last.js): 돌아서기, 불 삼키기(2.3초 뒤 터짐), 떨어질 깃털(0.8초), 발밑 불씨(0.8초), 단계가 바뀜. 12번째 방에서만 만들어요(late) */
  turnhoof:{len:.42,sr:24000,lv:-19,pri:2,gap:.25,max:2,late:1,f(c){for(const[t,v]of[[0,.7],[.1,1]]){c.tone(t,210,.12,.6*v,'triangle',.002,80);c.puff(t,1400,1.3,.07,.6*v,'bandpass',500)}c.tone(.2,440,.2,.45,'triangle',.01,880,{glide:.9});c.tone(.2,880,.18,.2,'sine',.01,1760,{glide:.9})}},
  inhale:{len:2.3,sr:24000,lv:-19,pri:2,gap:1,max:2,wet:.2,late:1,f(c){c.puff(0,320,1.2,2.28,1,'bandpass',3600,2.2);c.tone(0,92,2.28,.5,'sawtooth',2,196,{glide:.98,trem:.5,tr:11});for(let i=0,t=.2;t<2.2;i++){c.puff(t,1800+c.r()*2200,2.6,.03,.5);t+=Math.max(.04,.22*.9**i)}}},
  feather:{len:.82,sr:24000,lv:-23,pri:2,gap:.2,max:2,late:1,f(c){c.tone(0,1480,.8,.4,'sine',.5,740,{glide:.98,hold:.3});c.puff(0,3600,1.8,.8,.5,'bandpass',1200,.6)}},
  brand:{len:.82,sr:24000,lv:-21,pri:2,gap:.2,max:2,late:1,f(c){for(let i=0;i<4;i++)c.tone(i*.2,midi(76+i*2),.13,.45,'triangle',.003);c.puff(0,1200,1.6,.8,.5,'bandpass',4600,.7)}},
  surge:{len:1.9,sr:24000,lv:-15,pri:3,gap:1,max:1,wet:.4,late:1,duck:.45,dl:1,f(c){thud(c,0,1,120,36,.55);brass(c,.05,110,1.7,.3,.25,131);brass(c,.05,165,1.6,.2,.3,175);c.puff(0,500,1,1.7,.5,'bandpass',3400,.5);c.puff(.02,4200,.9,.2,.35,'bandpass',1200)}},
  /* 다시 켜기와 이어하기: 불씨를 두 번 치고 불이 붙어요 */
  relit:{len:1.9,sr:24000,lv:-17,pri:3,gap:1,max:1,wet:.4,key:1,late:1,duck:.3,dl:.9,f(c){for(const t of[0,.2]){c.puff(t,3800,1.6,.05,.7);c.tone(t,1900,.04,.3,'triangle',.001,1300)}c.puff(.38,500,.9,.8,.7,'bandpass',2600,.06);[62,69,74,77,81].forEach((n,i)=>c.tone(.5+i*.09,midi(n),1.25-i*.05,.32,'triangle',.008));c.tone(.5,midi(50),1,.3,'sine',.02)}},
  /* 구르기, 그리고 공격이 닿는 순간에 구른 것 */
  tumble:{len:.3,sr:24000,lv:-23,pri:1,gap:.12,max:3,n:2,f(c,w,i){c.puff(0,900+i*120,1.1,.26,.8,'bandpass',2600+i*200,.07);c.tone(.12,130+i*14,.12,.5,'sine',.004,72);c.puff(.13,600,1.2,.08,.4)}},
  perfect:{len:.8,sr:32000,lv:-17,pri:3,gap:.2,max:1,wet:.35,key:1,duck:.3,dl:.3,f(c){c.puff(0,5600,1.4,.16,.5,'bandpass',1800,.004);c.tone(0,midi(86),.6,.4,'sine',.002);c.tone(.05,midi(93),.7,.36,'sine',.002);c.tone(0,midi(74),.3,.3,'triangle',.003)}},
  /* 오늘의 숲: 문 곁의 햇살(작게), 떠나는 셈과 떠나는 순간, 오늘 가장 좋은 기록. 야영지 근처에서만 만들어요(late) */
  daynear:{len:1.5,sr:24000,lv:-31,pri:0,gap:1,max:1,n:3,wet:.6,key:1,late:1,f(c,w,i){const L=[[74,81,88],[79,86,81],[81,88,86]][i];L.forEach((n,j)=>{c.tone(j*.17,midi(n),1.1,.32-.05*j,'sine',.05);c.tone(j*.17,midi(n)*1.004,.9,.16,'sine',.09)})}},
  daytick:{len:.5,sr:24000,lv:-23,pri:1,gap:.2,max:1,wet:.35,key:1,late:1,f(c){c.tone(0,midi(81),.45,.45,'sine',.003);c.tone(0,midi(88),.4,.25,'sine',.004);c.tone(0,midi(69),.25,.25,'triangle',.004)}},
  dayleave:{len:1.9,sr:24000,lv:-17,pri:2,gap:1,max:1,wet:.5,key:1,late:1,duck:.3,dl:.8,f(c){c.puff(0,700,1.1,.9,.35,'bandpass',5200,.5);[62,69,74,76,81,86].forEach((n,i)=>c.tone(i*.075,midi(n),1.3-i*.06,.3,'triangle',.006));for(const n of[74,81,88])c.tone(.52,midi(n),1.3,.2,'sine',.05)}},
  dayfresh:{len:2,sr:24000,lv:-17,pri:2,gap:1,max:1,wet:.45,key:1,late:1,duck:.4,dl:1.2,f(c){[[0,74],[.13,76],[.26,81],[.52,79],[.65,81],[.78,86]].forEach(([t,n],i)=>{c.tone(t,midi(n),i===5?1.15:.34,.42,'triangle',.004);c.tone(t,midi(n)*2,i===5?.8:.2,.12,'sine',.003)});for(const n of[62,69,74])c.tone(.78,midi(n),1.15,.2,'triangle',.02)}},
  /* 피해야 하는 것: 별똥별(1.25초 뒤 떨어짐)과 불구멍(1초 뒤 솟음). 예고가 먼저 들리고, 끝나는 순간이 위험한 순간이에요 */
  starfall:{len:1.3,sr:24000,lv:-25,pri:2,gap:.5,max:1,wet:.2,f(c){c.tone(0,2350,1.27,.5,'sine',.3,640,{glide:.97,hold:.8,vib:.012,rate:9});c.tone(0,3530,1.1,.14,'sine',.3,960,{glide:.97,hold:.7});c.puff(.2,5200,2,1.05,.3,'bandpass',1500,.9)}},
  starhit:{len:.75,sr:24000,lv:-17,pri:2,gap:.12,max:2,wet:.35,f(c){thud(c,0,.8,130,46,.35);c.puff(0,4600,.9,.12,.5,'bandpass',900);[1760,2217,2960,3520].forEach((f,i)=>c.tone(.02+i*.035,f,.6-i*.07,.16,'sine',.002))}},
  ventup:{len:1.02,sr:24000,lv:-23,pri:2,gap:.25,max:2,f(c){c.puff(0,700,1.5,1,.8,'bandpass',3400,.92);for(let i=0,t=.05;t<.95;i++){c.tone(t,190+i*34,.06,.4,'sine',.004,280+i*40);t+=Math.max(.05,.17*.86**i)}}},
  ventfire:{len:.8,sr:24000,lv:-18,pri:2,gap:.15,max:2,f(c){c.puff(0,420,.8,.75,.9,'lowpass',1500,.03);c.puff(0,2600,.9,.4,.5,'bandpass',900,.01);c.tone(0,95,.4,.6,'sine',.006,48);c.tone(0,310,.16,.3,'triangle',.004,170)}},
  /* 금빛 통통이: 있는 쪽에서 방울이 짤랑거려요. 잡으면 빛이 쏟아져요 */
  jingle:{len:.34,sr:24000,lv:-24,pri:1,gap:.3,max:1,n:3,wet:.2,f(c,w,i){[0,.07,.15].forEach((t,j)=>{const f=[2637,3136,3520][(i+j)%3];c.tone(t,f,.17,.4,'sine',.001);c.tone(t,f*1.51,.07,.14,'sine',.001)})}},
  goldcatch:{len:1.2,sr:24000,lv:-18,pri:2,gap:.5,max:1,wet:.35,key:1,f(c){for(let i=0;i<9;i++)c.tone(.05+i*.055,midi([74,79,81,86,91,86,93,91,98][i]),.35,.3-.015*i,'triangle',.002);bells(c,[74,81,86],0,1,.25,'sine',.55)}},
  goldaway:{len:.6,sr:24000,lv:-25,pri:1,gap:.5,max:1,wet:.35,key:1,f(c){[86,81,79,74].forEach((n,i)=>c.tone(i*.09,midi(n),.24,.35-.07*i,'sine',.003))}},
  /* 그림자 제단: 곁에 서 있는 동안 차오르고(0.36초마다 한 칸), 깨어나면 돌이 갈라져요 */
  pray:{len:.6,sr:24000,lv:-22,pri:1,gap:.2,max:3,wet:.45,key:1,f(c){c.tone(0,midi(62),.55,.5,'triangle',.05,0,{vib:.008});c.tone(0,midi(62)*1.498,.45,.24,'sine',.06);c.tone(0,midi(50),.4,.3,'sine',.03)}},
  altar:{len:1.8,sr:24000,lv:-16,pri:2,gap:1,max:1,wet:.45,duck:.3,dl:.7,f(c){c.puff(0,2600,1.8,.06,.7,'bandpass',900);c.puff(.09,2100,1.8,.08,.6,'bandpass',600);thud(c,.1,.8,110,40,.5);brass(c,.15,147,1.4,.3,.12,139);brass(c,.15,208,1.3,.2,.16,196);c.puff(.1,500,1.2,1.3,.4,'bandpass',2400,.5)}},
  /* 땅과 거래 */
  boing:{len:.36,sr:24000,lv:-22,pri:1,gap:.1,max:2,f(c){c.tone(0,170,.33,.7,'triangle',.003,560,{glide:.6,vib:.05,rate:19});c.tone(0,340,.16,.25,'sine',.003,900);c.puff(0,700,1,.06,.35)}},
  dew:{len:.7,sr:24000,lv:-21,pri:1,gap:.1,max:2,wet:.4,key:1,f(c){c.tone(0,midi(62),.1,.5,'sine',.002,midi(74));c.tone(.08,midi(74),.09,.4,'sine',.002,midi(86));bells(c,[81,86],.09,.45,.28,'sine',.15)}},
  coin:{len:.7,sr:24000,lv:-21,pri:2,gap:.2,max:1,wet:.15,f(c){for(const[t,f]of[[0,2489],[.09,3322],[.13,2793],[.24,3729]]){c.tone(t,f,.3,.35,'sine',.001);c.tone(t,f*1.48,.12,.16,'sine',.001);c.puff(t,5000,2,.012,.25)}}},
  sip:{len:1.2,sr:24000,lv:-20,pri:2,gap:.2,max:1,wet:.55,f(c){for(let i=0;i<5;i++)c.tone(i*.1,420+i*130,.13,.4-.03*i,'sine',.006,700+i*190);c.puff(0,1400,1.4,.6,.2,'bandpass',3400,.15);c.tone(.5,1568,.65,.2,'sine',.01)}},
  lit:{len:1.3,sr:24000,lv:-18,pri:2,gap:.3,max:2,wet:.4,key:1,f(c){c.puff(0,900,.9,.3,.6,'bandpass',3000,.02);c.tone(0,130,.2,.4,'sine',.004,70);bells(c,[62,69,74,81],.06,.95,.32,'sine',.08)}},
  leave:{len:.4,sr:24000,lv:-24,pri:1,gap:.2,max:1,wet:.25,key:1,f(c){c.tone(0,midi(74),.36,.5,'triangle',.003);c.tone(0,midi(62),.24,.3,'sine',.004)}},
  fuse:{len:1.45,lv:-22,pri:2,gap:.25,max:2,f(c){c.puff(0,5200,1.2,1.4,.5,'bandpass',7800,1.2);for(let i=0,t=.1;t<1.4;i++){c.puff(t,3200,3,.03,.9,'bandpass',2400);t+=.2*Math.pow(.87,i)+.025}}},
  chill:{len:1,lv:-23,pri:1,gap:3,max:1,wet:.5,f(c){[2093,2489,3136,3729].forEach((f,i)=>c.tone(i*.07,f,.7,.22,'sine',.02,f*.985));c.puff(0,6500,1,.8,.25,'bandpass',3000,.2)}},
  ward:{len:.4,lv:-22,pri:1,gap:.3,max:1,wet:.25,f(c){c.tone(0,620,.36,.5,'sine',.003,600);c.tone(0,927,.3,.35,'sine',.003,900);c.puff(0,1200,2,.05,.4)}},
  split:{len:.6,lv:-19,pri:2,gap:.3,max:1,wet:.2,f(c){c.puff(0,1200,1,.1,.7,'bandpass',500);for(const t of[.1,.2]){c.tone(t,300,.2,.5,'sine',.004,720);c.tone(t,450,.16,.2,'triangle',.004,1080)}}},
  again:{len:1,lv:-18,pri:2,gap:.3,max:1,wet:.4,f(c){c.tone(0,150,.75,.5,'triangle',.4,620,{glide:.9});c.tone(0,226,.75,.25,'sine',.4,930,{glide:.9});c.puff(.1,500,1.2,.7,.5,'bandpass',3600,.55)}},
  /* 직업 연계 여섯 가지(links.js의 순서)와 합동 궁극기: 깨짐, 보호막, 번짐, 바위, 엇갈림, 노래 */
  link0:{f(c){c.puff(0,3600,1.6,.1,.7,'bandpass',900);for(let i=0;i<4;i++)c.tone(.02+i*.03,2100-i*330,.2,.25,'triangle',.002,1500-i*250);bells(c,[74],.0,.4,.3)}},
  link1:{f(c){c.tone(0,midi(62),.7,.4,'triangle',.06);c.tone(0,midi(69),.7,.35,'sine',.09);c.tone(.08,midi(74),.6,.25,'sine',.1)}},
  link2:{f(c){bells(c,[69,74,76,81],.07,.4,.35);c.puff(.05,5200,1.4,.35,.2,'bandpass',8000,.1)}},
  link3:{f(c){thud(c,0,.7,150,60,.3);thud(c,.1,.9,120,48,.4);c.puff(.1,1700,1.2,.09,.5,'bandpass',500)}},
  link4:{f(c){c.puff(0,900,1.6,.14,.8,'bandpass',5200,.05);c.puff(.13,5200,1.6,.16,.8,'bandpass',900);c.tone(.13,midi(81),.25,.25,'triangle',.002)}},
  link5:{f(c){for(const[t,n]of[[0,69],[.14,74],[.28,81]]){c.tone(t,midi(n),.45,.35,'sine',.03,0,{vib:.006});c.tone(t,midi(n-12),.4,.15,'triangle',.03)}}},
  duet:{len:2.4,sr:24000,lv:-13.5,pri:3,gap:2,max:1,wet:.5,key:1,duck:.5,dl:1.3,f(c){c.puff(0,500,1,.35,.6,'bandpass',4600,.32);bells(c,[62,69,74,79,81,86],.075,1.5,.3,'triangle',.05);thud(c,.34,1,100,36,.8);for(const n of[50,69])brass(c,.36,midi(n),1.7,.14,.04)}},
  /* 궁극기 */
  ult_guard:{f(c){bells(c,[50,57,62,69,74],.045,2,.3,'triangle');c.puff(0,500,.9,1.1,.35,'bandpass',4200,.3);thud(c,.02,.7,98,44,.7)}},
  ult_stone:{f(c){c.puff(0,240,1,.9,.7,'bandpass',900,.7);c.tone(0,60,.92,.5,'triangle',.6,130,{glide:.95});thud(c,.93,1.7,92,27,1.05);for(let i=0;i<6;i++)c.puff(.95+i*.07,1500-i*170,1.1,.16,.6-.07*i,'bandpass',240)}},
  ult_hunter:{f(c){for(let i=0;i<14;i++){const n=[86,81,79,76,74,69][i%6];c.tone(.12+i*.125,midi(n),.28,.3,'sine',.004,midi(n)*.6);c.puff(.12+i*.125,4600,1.4,.12,.25,'bandpass',1500)}bells(c,[74,81],.05,.9,.35)}},
  ult_shade:{f(c){c.tone(0,midi(50),1.7,.4,'sine',.3,midi(45));for(let i=0;i<8;i++){const t=.16+i*.13;c.puff(t,4200-(i%2)*1300,2,.13,.7,'bandpass',1000);c.tone(t,1660+(i%3)*240,.16,.1,'sine',.002,1250)}bells(c,[74],0,1.6,.3)}},
  ult_sword:{f(c){c.puff(0,420,.9,.78,.35,'bandpass',5200,.7);c.tone(0,midi(74),.8,.22,'sine',.6,midi(81),{glide:.95});bells(c,[62,69,74,81],.06,1,.22,'triangle',.05);thud(c,.79,1.3,104,30,.9);c.puff(.79,5200,1.2,.2,.8,'bandpass',900);for(const f of[587,880,1319])c.tone(.8,f,1.1,.2,'sine',.002,f*.99);c.puff(1.74,2600,.8,.4,.7,'bandpass',420);thud(c,1.74,.9,92,36,.5)}},
  /* 되받아치는 순간: 맑은 쇳소리와 무거운 바람 */
  parry:{len:.9,lv:-15,pri:2,gap:.1,max:2,wet:.3,f(c){for(const[k,v]of[[1,.5],[1.5,.3],[2.76,.2],[4.1,.1]])c.tone(0,880*k,.7/k**.6,v,'sine',.001,874*k);c.puff(0,5200,1.5,.05,.8);c.puff(.06,900,1.1,.22,.8,'bandpass',4200,.05);thud(c,.1,.6,140,52,.25)}},
  ult_herb:{f(c){[50,57,62,64,69,74,76].forEach((n,i)=>{c.tone(i*.09,midi(n),1.5,.3,'triangle',.05);c.tone(i*.09,midi(n)*2,.9,.1,'sine',.03)});c.puff(0,700,.8,1.4,.2,'bandpass',4800,.6)}},
  ult_bard:{f(c){[[0,62],[.2,67],[.4,69],[.6,74]].forEach(([t,n])=>{for(const k of[0,7,12])c.tone(t,midi(n+(k===7&&n===74?5:k)),.9,.22,'triangle',.006);c.puff(t,3000,1,.09,.12)});c.tone(.8,midi(81),.9,.25,'sine',.02,0,{vib:.004})}}};
/* 직업마다 다른 기술 소리: 기본 공격, 액티브 1, 액티브 2 */
const SKILLS={
  guard:[(c,w,i)=>{if(!i){c.puff(.03,1500,1.8,.13,.75,'bandpass',3900,.06);c.tone(.1,880,.16,.24,'triangle',.002,820);c.tone(.1,2210,.13,.13,'sine',.001,2160)}
      else if(i===1){c.puff(.02,580,1.1,.12,.5,'bandpass',1500,.09);c.tone(.11,418,.2,.35,'triangle',.002,360);c.tone(.11,1154,.13,.14,'sine',.002);c.puff(.11,1160,1.1,.07,.7,'bandpass',420)}
      else{c.puff(.03,1700,1.2,.16,.45,'bandpass',420,.12);thud(c,.18,.8,132,50,.22);c.tone(.18,330,.22,.4,'triangle',.002,300);c.tone(.18,911,.18,.16,'sine',.002);c.puff(.18,2600,1.4,.06,.4,'bandpass',900)}},
    c=>{bells(c,[62,69,74],.05,1,.35);c.puff(0,900,.8,.55,.3,'bandpass',3200,.08)},
    c=>{for(let i=0;i<3;i++){c.tone(i*.1,midi(50),.22,.6,'triangle',.004,midi(45));c.puff(i*.1,1100,1.2,.07,.4)}}],
  stone:[(c,w,i)=>{if(i)c.puff(0,900,.8,.28,.35,'bandpass',300,.24);else c.puff(.04,320,1,.26,.5,'bandpass',1300,.2);thud(c,.29,i?.95:.75,[126,104,96][i],[62,40,32][i],[.18,.27,.34][i]);for(let k=0;k<(i===2?5:2);k++)c.puff(.31+k*.045,1700-k*230-i*120,2.2,.05,.4,'bandpass',600);if(i===2)c.puff(.29,2600,.7,.1,.7,'bandpass',500)},
    c=>{c.puff(0,300,1,.4,.3,'bandpass',800,.3);thud(c,.42,1.2,96,34,.65);for(let i=0;i<4;i++)c.puff(.44+i*.07,1100-i*160,.9,.14,.5,'bandpass',220)},
    c=>{for(let i=0;i<3;i++){c.puff(i*.07,1500+i*400,3,.08,.6);c.tone(i*.07,midi(57+i*5),.3,.3,'triangle',.003)}}],
  hunter:[(c,w,i)=>{if(i<2){c.tone(.05,210+i*24,.07,.22,'triangle',.05,330);c.tone(.11,560+i*70,.1,.6,'triangle',.002,260);c.puff(.115,2700+i*420,1.6,.13,.6,'bandpass',5600)}
      else{c.tone(.04,190,.22,.28,'triangle',.2,470,{glide:.9});c.tone(.26,430,.14,.7,'triangle',.002,170);c.puff(.262,1900,1.3,.15,.75,'bandpass',5200);c.tone(.262,1320,.13,.12,'sine',.002,1180)}},
    c=>{for(let i=0;i<3;i++){c.tone(.14+i*.032,460+i*90,.1,.5,'triangle',.002,250);c.puff(.14+i*.032,2400+i*500,1.6,.14,.5,'bandpass',5800)}},
    c=>{c.tone(0,240,.42,.35,'triangle',.36,880,{glide:.9});c.puff(0,900,1.4,.42,.4,'bandpass',4200,.38);c.puff(.42,7000,.9,.34,.9,'bandpass',1300);c.tone(.42,980,.4,.45,'sawtooth',.002,170)}],
  shade:[(c,w,i)=>{if(i<2){const u=i===1;c.puff(.05,u?1500:3600,2.2,.12,.8,'bandpass',u?3900:1300);c.tone(.055,u?1180:1320,.11,.14,'sine',.002,u?1420:990)}else{c.puff(.01,900,1.1,.1,.4,'bandpass',3400,.07);for(const t of[.08,.12])c.puff(t,4300,1.9,.13,.8,'bandpass',1100);c.tone(.09,1760,.26,.2,'sine',.002,1700);c.tone(.09,2640,.2,.1,'sine',.002);c.tone(.1,240,.12,.4,'triangle',.002,110)}},
    c=>{c.puff(0,700,1,.26,.8,'bandpass',4600,.08);c.tone(0,220,.22,.25,'sine',.01,660);c.puff(.21,3800,2,.14,.7,'bandpass',1200)},
    c=>{for(let i=0;i<5;i++)c.puff(.05+i*.1,3200-i*260,2,.13,.7,'bandpass',1100)}],
  /* 대검: 낮고 긴 바람, 땅을 치는 셋째, 모아 베기 둘은 더 낮고 넓게 */
  sword:[(c,w,i)=>{const t=[.1,.1,.22,.02,.04][i],h=[.24,.24,.36,.16,.2][i];c.puff(t,[700,1500,520,620,420][i],1,h-t+.13,[.7,.7,.75,.85,1][i],'bandpass',[2600,900,2100,3000,3400][i],h-t);c.tone(t,[150,190,120,140,96][i],h-t+.1,.35,'triangle',h-t,[90,130,64,80,54][i]);
      if(i!==1)c.tone(h,[1240,0,990,1320,1480][i],[.2,0,.24,.34,.5][i],.13,'sine',.002);if(i===2||i===4){thud(c,h,i>2?1.1:.9,[0,0,116,0,102][i],[0,0,40,0,32][i],.34);c.puff(h,2300,1,.1,.6,'bandpass',500)}if(i>2){c.tone(h,880,.4,.16,'sine',.002,872);c.puff(h,5600,1.6,.12,.5,'bandpass',1800)}},
    c=>{c.puff(0,420,.9,.3,.9,'bandpass',2900,.2);c.tone(0,110,.28,.4,'triangle',.16,70);c.puff(.23,3600,1.5,.16,.9,'bandpass',900);c.tone(.24,1180,.4,.2,'sine',.002,1160);thud(c,.25,.5,120,50,.24)},
    c=>{c.puff(0,2200,1.8,.09,.5,'bandpass',4600,.04);for(const f of[988,1482])c.tone(.03,f,.5,.22,'sine',.002,f*1.004);c.tone(0,247,.3,.25,'triangle',.02,262)}],
  herb:[(c,w,i)=>{const n=[69,74,76][i],t=i<2?.125:.19;c.puff(t-.025,1300,1.6,.13,.45,'bandpass',2600,.03);c.tone(t,midi(n),.2,.35,'sine',.004,midi(n+2));c.tone(t,midi(n)*2.01,.09,.1,'sine',.003);if(i===2)c.tone(t+.05,midi(81),.17,.2,'sine',.006)},
    c=>{bells(c,[62,67,69,74,79],.055,.8,.3);c.puff(0,1500,.8,.45,.25,'bandpass',4200,.1)},
    c=>{c.tone(0,midi(69),.7,.4,'sine',.03,midi(74));c.tone(.16,midi(81),.9,.3,'sine',.02)}],
  bard:[(c,w,i)=>{const n=[62,67,69,64,69,74][i];c.tone(.095,midi(n),.45,.5,'triangle',.003);c.tone(.095,midi(n+12),.24,.16,'sawtooth',.002);c.tone(.095,midi(n)*3.01,.12,.1,'sine',.002);if(i%3===2){c.tone(.12,midi(n-5),.42,.26,'triangle',.004);c.tone(.145,midi(n+12),.36,.12,'sine',.01)}},
    c=>bells(c,[74,69,67,62],.06,.8,.4,'triangle'),
    c=>bells(c,[62,67,69,74,81],.08,.7,.4,'triangle')]};
for(const k in SFX){const s=SFX[k];s.id=k;if(k.startsWith('hit_'))Object.assign(s,{lv:-22,pri:0,gap:.045,max:3,n:3});if(!['big','block'].includes(k))s.sr??=/^(ult_|(roll|ash|creak|sweep|gate|bless|nova|crumble|wave|dim|revive)$)/.test(k)?24000:32000; // 길고 낮은 것은 더 작게
   // 아주 날카로운 소리만 그대로 담고 나머지는 작게
  if(k[0]==='w'&&k[1]==='_')Object.assign(s,{lv:-25,pri:1,gap:.12,max:2},s);if(k.startsWith('ult_'))Object.assign(s,{len:2.3,lv:-15,pri:2,gap:.3,max:2,wet:.4,duck:.3,dl:1,key:1},s)}
for(let i=0;i<6;i++)Object.assign(SFX['link'+i],{len:.9,lv:-18.5,pri:2,gap:.12,max:2,wet:.35,key:i!==3});
for(const r in SKILLS)SKILLS[r].forEach((f,i)=>{const tuned=r==='bard'||r==='herb'||r==='guard'&&i===1;SFX[r+i]={id:r+i,sr:32000,f,len:i?1.35:r==='bard'?.62:r==='stone'?.6:r==='sword'?.9:.42,lv:i?-19:r==='sword'?-22:-24,pri:1,gap:.08,max:2,wet:i?.25:.08,n:i?1:r==='bard'?6:r==='sword'?5:3,key:tuned,late:1}});
for(const r in SKILLS)SFX['ult_'+r].late=1;
/* 내 공격이 닿는 순간 몸 소리 위에 살짝 얹는 무기 소리: 방패, 망치, 화살촉, 칼날, 씨앗, 울림 */
const TIP={guard:c=>{c.tone(0,1660,.1,.4,'sine',.001,1620);c.tone(0,2490,.06,.2,'sine',.001)},stone:c=>{for(const t of[0,.035,.07])c.puff(t,2100-t*9000,2.4,.035,.7)},hunter:c=>{c.tone(0,1050,.05,.5,'triangle',.001,620);c.puff(0,4200,2,.03,.6)},
  shade:c=>{c.puff(0,5200,2.4,.07,.8,'bandpass',2600);c.tone(0,3100,.08,.12,'sine',.001,2800)},sword:c=>{c.puff(0,3000,1.7,.06,.8,'bandpass',900);c.tone(0,1480,.1,.25,'sine',.001,1440);c.tone(0,190,.07,.5,'triangle',.001,110)},herb:c=>{c.tone(0,620,.07,.6,'sine',.002,1150);c.puff(.02,2400,2.4,.05,.4)},bard:c=>{c.tone(0,1175,.11,.45,'sine',.004);c.tone(0,1760,.09,.25,'sine',.004)}};
for(const r in TIP)SFX['tip_'+r]={id:'tip_'+r,len:.13,sr:32000,lv:-27,pri:0,gap:.06,max:2,late:1,key:r==='bard',f:TIP[r]};

/* ===== 새 지역 적의 공격 =====
   이름: [예고(길이가 ACT의 w와 같아서 끝나는 순간이 위험한 순간), 공격]. 공격은 [길이, 크기, 빚는 법, 울림]
   모두 만들어 두면 무거워서 지금 지역과 다음 지역의 것만 들고 있어요(sfx.js의 bakeFoes). 예고의 길이는 acts.js의 w를 바꾸면 여기도 고쳐요 */
const FOE_NEW={
  /* 등불개구리: 볼을 부풀리는 꾸르륵, 혀가 찰싹 */
  tongue:[[.6,c=>{for(let i=0;i<6;i++)c.tone(i*.085,250+i*34,.075,.55,'triangle',.006,330+i*48);c.tone(.1,560,.48,.3,'sine',.4,980,{trem:.6,tr:24})}],[.32,-20,c=>{c.tone(0,1500,.1,.5,'sine',.002,420);c.puff(.05,2600,1.2,.07,.9,'bandpass',900);c.tone(.09,300,.2,.4,'sine',.004,760,{vib:.06,rate:22})}]],
  /* 물그림자: 물속에서 방울이 점점 빨리 올라오고, 물기둥이 솟아요 */
  sink:[[.95,c=>{for(let i=0,t=0;t<.88;i++){c.tone(t,340+i*52+c.r()*60,.075,.5,'sine',.008,620+i*85);t+=Math.max(.04,.15*.87**i)}c.puff(0,420,1.4,.94,.5,'bandpass',1500,.85)},-23,2],[.9,-18,c=>{c.puff(0,700,.7,.5,.9,'bandpass',3200,.05);c.tone(0,170,.25,.5,'sine',.004,70);for(let i=0;i<8;i++)c.tone(.14+i*.075+c.r()*.03,1100+c.r()*1300,.06,.24-.02*i,'sine',.004,1900+c.r()*900)},.2]],
  /* 밤송이쥐: 가시를 떠는 소리가 빨라지다가 팽이처럼 돌아요 */
  spin:[[.6,c=>{for(let i=0,t=0;t<.57;i++){c.puff(t,3300+(i%2)*900,2.8,.028,.9);c.tone(t,1250+(i%2)*160,.022,.25,'triangle',.001);t+=Math.max(.026,.085*.9**i)}}],[1.35,-22,c=>{c.puff(0,1500,1.6,1.3,.7,'bandpass',950,.05);c.tone(0,420,1.25,.3,'triangle',.05,300,{trem:.85,tr:17});for(let i=0;i<15;i++)c.puff(i*.08,3600,2.6,.03,.5*(1-i/22))}]],
  /* 붙잡는 덩굴: 밧줄이 팽팽해지는 삐걱거림, 그리고 탁 */
  snare:[[.85,c=>{for(let i=0;i<9;i++){const t=.8*(1-(1-i/9)**1.4);c.tone(t,520+i*58,.09,.4,'sawtooth',.012,480+i*70);c.puff(t,1500+i*160,3,.06,.5)}}],[.5,-20,c=>{c.puff(0,4200,1.2,.09,.7,'bandpass',1500,.004);c.tone(0,900,.12,.6,'triangle',.003,300);for(let i=0;i<5;i++)c.puff(.07+i*.06,2200-i*250,1.8,.07,.45-.06*i,'bandpass',900,.01)}]],
  /* 가시 창병: 쇠를 스치며 창을 당기고, 곧게 내질러요 */
  thrust:[[.7,c=>{c.puff(0,2300,4,.66,.6,'bandpass',5200,.5);c.tone(.04,1865,.62,.22,'sine',.35,2350);c.tone(.04,2790,.6,.12,'sine',.4,3500)}],[.5,-19,c=>{c.puff(0,1100,1.3,.16,.9,'bandpass',4600,.03);c.tone(.03,1568,.42,.3,'sine',.002,1540);c.tone(.03,2489,.3,.16,'sine',.002);c.tone(0,260,.12,.4,'triangle',.003,120)},.15]],
  /* 수정박쥐: 얇은 유리가 차례로 울리고, 세 조각이 쏟아져요 */
  shards:[[.65,c=>{[1976,2349,2637,3136,3520].forEach((f,i)=>{c.tone(i*.12,f,.16,.35+.05*i,'sine',.002);c.tone(i*.12,f*1.51,.07,.12,'sine',.001)})}],[.5,-21,c=>{for(let i=0;i<3;i++){c.tone(i*.05,3300-i*420,.22,.35,'sine',.001,2100-i*300);c.puff(i*.05,5200,2.2,.04,.5);c.tone(.16+i*.07,2500+i*500,.12,.2,'triangle',.001)}},.25]],
  /* 두더지: 흙 파는 소리가 다가오다가 땅이 터져요 */
  burrow:[[1.05,c=>{for(let i=0;i<8;i++){const t=.98*(1-(1-i/8)**1.25),v=.3+.09*i;c.puff(t,650+i*70,1.6,.085,v,'bandpass',330,.012);c.puff(t+.03,2100,2.4,.035,v*.6);c.tone(t,150+i*9,.08,v*.8,'triangle',.006,85)}},-23,2],[.85,-17,c=>{thud(c,0,.8,125,44,.35);c.puff(0,1300,.8,.28,.8,'bandpass',420);for(let i=0;i<8;i++)c.puff(.13+i*.06+c.r()*.03,1200+c.r()*1500,2.4,.045,.5-.05*i)}]],
  /* 프리즘: 빛을 모으는 유리잔 울림이 한 옥타브 올라가요 */
  ray:[[1.15,c=>{for(const[k,v]of[[1,.5],[1.5,.25],[2.01,.18]])c.tone(0,587*k,1.13,v,'sine',.95,1175*k,{glide:.97});c.tone(0,1175,1.13,.16,'triangle',1,2349,{glide:.97,trem:.8,tr:13});c.puff(.4,3000,3,.74,.3,'bandpass',7000,.7)},-22,2],null],
  /* 눈토끼: 톡톡 두 번 발 구르고, 눈을 차며 튀어요 */
  bound:[[.35,c=>{for(const[t,f]of[[0,620],[.17,880]]){c.tone(t,f,.1,.5,'triangle',.003,f*1.3);c.puff(t,2600,1.6,.04,.35)}}],[.34,-23,c=>{c.puff(0,3400,.9,.11,.7,'bandpass',1500,.006);c.puff(.05,5200,1.4,.08,.35);c.tone(0,330,.24,.45,'sine',.005,920)}]],
  /* 서리늑대: 숨을 들이켜고 길게 울어요 */
  howl:[[.8,c=>{c.puff(0,700,1.8,.78,.8,'bandpass',2100,.7);c.tone(.1,150,.66,.35,'sawtooth',.5,230,{trem:.6,tr:26})}],[1.5,-18,c=>{for(const[k,v]of[[1,.55],[2,.2],[3,.08]]){c.tone(0,392*k,.55,v,'sine',.09,622*k,{glide:.95,hold:.8});c.tone(.42,622*k,1.05,v,'sine',.09,494*k,{glide:.95,hold:.25,vib:.012,rate:5.5})}c.puff(0,1300,3,1.2,.16,'bandpass',1000,.2)},.55]],
  /* 고드름귀: 얼음에 금이 가고, 셋이 떨어져 꽂혀요 */
  drip:[[.7,c=>{for(const[t,v]of[[0,.5],[.16,.6],[.29,.7],[.4,.8],[.49,.9],[.56,1],[.62,1]]){c.puff(t,3800+c.r()*1200,3.4,.03,.8*v);c.tone(t,1450+t*900,.045,.4*v,'triangle',.001,1150+t*700)}}],[.62,-21,c=>{for(let i=0;i<3;i++){c.tone(i*.045,2900-i*260,.24,.26,'sine',.01,1250-i*100,{glide:.95});c.puff(.25+i*.06,4600,1.5,.05,.7,'bandpass',2200);c.tone(.25+i*.06,2100+i*330,.14,.25,'sine',.001)}},.2]],
  /* 떨어진 별: 반짝임이 오르다가 여섯 갈래로 튀어요 */
  twinkle:[[.75,c=>{[880,1109,1319,1661,1760,2217,2637].forEach((f,i)=>c.tone(i*.1,f,.13,.28+.05*i,'triangle',.003,f*1.02));c.puff(.1,4200,2,.64,.2,'bandpass',8200,.6)}],[.6,-20,c=>{c.puff(0,4200,1,.14,.7,'bandpass',1600);[2637,2217,1760,1319,1109,880].forEach((f,i)=>c.tone(i*.028,f,.34,.26,'sine',.002,f*.97))},.3]],
  /* 별 굴리는 풍뎅이: 무거운 것을 밀어 올리는 드르륵, 그리고 굴러가요 */
  ball:[[.8,c=>{for(let i=0;i<7;i++){const t=i*.11;c.puff(t,900+i*90,2.2,.09,.7,'bandpass',600+i*60,.02);c.tone(t,300+i*26,.09,.45,'triangle',.008,270+i*26)}}],[1.7,-20,c=>{thud(c,0,.5,150,70,.2);for(let i=0;i<14;i++){const v=1-i/17;c.puff(i*.115,820+c.r()*240,1.5,.1,.7*v,'bandpass',360,.018);c.tone(i*.115,190+(i%3)*24,.09,.4*v,'triangle',.008,130)}}]],
  /* 따라쟁이 그림자: 거꾸로 흐르는 속삭임, 그리고 어두운 베기 */
  mimic:[[.55,c=>{c.puff(0,1200,2.6,.54,.8,'bandpass',3000,.5);c.tone(0,466,.54,.3,'sine',.5,440);c.tone(0,494,.54,.3,'sine',.5,622)}],[.45,-20,c=>{c.puff(0,3400,1.4,.2,1,'bandpass',900,.01);c.tone(.02,622,.4,.22,'sine',.05);c.tone(.02,659,.4,.22,'sine',.05,640)}]]};
/* ===== 새 보스의 공격(bosses2.js, bosses3.js) =====
   a_이름은 공격이 시작되는 순간. 보스 방에서 그 보스의 것만 만들어요. [길이, 크기, 빚는 법, 울림] */
const water=(c,t,v,d=.6)=>{c.puff(t,650,.7,d,.9*v,'bandpass',2900,.05);c.puff(t+.05,300,.9,d*.9,.6*v,'lowpass',160,.04);for(let i=0;i<7;i++)c.tone(t+.18+i*.07+c.r()*.03,1100+c.r()*1400,.05,.18*v,'sine',.004,2000+c.r()*900)};
const clang=(c,t,v,f=1240)=>{for(const[k,u]of[[1,.4],[1.51,.28],[2.31,.2],[3.07,.1]])c.tone(t,f*k,.42/k**.5,u*v,'sine',.001,f*k*.99);c.puff(t,3000,1.4,.04,.5*v)};
const icy=(c,t,v)=>{c.puff(t,4200,2,.05,.6*v,'bandpass',2400);for(const f of[2637,3322,1975])c.tone(t+c.r()*.02,f,.2,.16*v,'sine',.001,f*.97)};
const FOE_BOSS={
  tide:[2.4,-18,c=>{c.puff(0,420,.8,2.3,.9,'bandpass',1500,.9);c.puff(.3,2200,1,1.9,.35,'bandpass',4200,.8);c.tone(0,74,1.8,.4,'triangle',.6,58)}],
  lamps:[.55,-17,c=>{for(const t of[0,.045])c.puff(t,2300,1.8,.05,.8,'bandpass',900);c.tone(0,330,.12,.6,'triangle',.002,120);thud(c,.01,.7,130,48,.3);water(c,.05,.45,.35)}],
  bubble:[.7,-21,c=>{for(let i=0;i<6;i++)c.tone(i*.07,300+i*70,.16,.45,'sine',.012,620+i*110);c.puff(0,900,1.4,.4,.25,'bandpass',2100,.1)}],
  breach:[1,-16,c=>{thud(c,0,.7,120,40,.4);water(c,0,1,.75)},.25],deep:[1.6,-18,c=>{water(c,0,.8,.6);for(let i=0;i<9;i++)c.tone(.35+i*.12,700-i*55,.12,.32*(1-i/12),'sine',.012,980-i*60)},.35],
  joust:[1.5,-17,c=>{for(let i=0;i<11;i++){const t=i*.125+(i%2?.035:0);c.tone(t,135-(i%2)*20,.1,.7,'sine',.002,60);c.puff(t,1200,1.3,.045,.5,'bandpass',500);if(i%2===0)c.tone(t+.02,1865,.07,.1,'sine',.001)}c.puff(0,1700,3,1.4,.35,'bandpass',4200,.7)}],
  lances:[.7,-17,c=>{for(let i=0;i<3;i++){const t=i*.035;c.puff(t,3400-i*500,1.4,.07,.8,'bandpass',1200);clang(c,t+.01,.45,980+i*210)}thud(c,.02,.7,140,52,.28)}],
  whip:[.45,-18,c=>{c.puff(0,900,1.6,.12,.6,'bandpass',4200,.09);c.puff(.11,5200,1,.05,1,'bandpass',2000);c.tone(.11,1320,.07,.5,'triangle',.001,380);for(let i=0;i<3;i++)c.puff(.18+i*.05,1900-i*300,2,.05,.3)}],
  guardup:[.8,-18,c=>{clang(c,0,1,880);clang(c,.09,.6,1175);c.tone(0,196,.2,.4,'triangle',.002,150)},.3],
  bramble:[1.7,-18,c=>{for(let i=0;i<13;i++){const t=1.3*(1-(1-i/13)**1.3);c.puff(t,700+c.r()*1300,2.4,.09,.4+.03*i,'bandpass',300);c.tone(t,150+i*18,.1,.4,'triangle',.004,95)}clang(c,1.32,.5,740)}],
  zig:[.75,-18,c=>{c.tone(0,1760,.6,.22,'sine',.002,880);c.tone(0,2637,.4,.16,'sine',.002,1319);c.puff(0,6200,1.1,.35,.5,'bandpass',1400);thud(c,0,.35,150,60,.25)},.35],
  web:[.6,-20,c=>{for(let i=0;i<4;i++)c.puff(i*.05,1500+i*500,2.4,.12,.6,'bandpass',5200,.05);c.tone(0,420,.5,.3,'triangle',.02,1050);c.puff(.1,500,1.1,.4,.5,'bandpass',1700,.1)}],
  drops:[.6,-20,c=>{c.tone(0,300,.5,.45,'triangle',.02,1400);c.puff(0,600,1.2,.5,.6,'bandpass',3800,.1)}],plunge:[.6,-17,c=>{thud(c,0,.9,130,46,.4);icy(c,.02,.8);icy(c,.1,.5)}],
  glass:[1,-20,c=>{for(let i=0;i<8;i++){c.tone(i*.045,2100+i*190,.2,.22,'sine',.001,1900+i*170);c.puff(i*.045,5000,2,.03,.4)}c.puff(.1,1800,2,.85,.3,'bandpass',3600,.3)}],
  hall:[1.8,-18,c=>{[1319,1661,1976,2637].forEach((f,i)=>{c.tone(i*.2,f,1.4-i*.15,.26,'sine',.01);c.tone(i*.2,f*1.004,1.2-i*.15,.14,'sine',.05)});c.puff(0,3200,2,1.4,.2,'bandpass',7200,.8)},.5],
  maul:[.5,-17,c=>{for(let i=0;i<3;i++)c.puff(i*.025,2600-i*400,1.5,.16,.7,'bandpass',600,.02);thud(c,.06,.8,120,45,.32);c.tone(0,140,.3,.35,'sawtooth',.02,82,{trem:.5,tr:28})}],
  belly:[2.3,-18,c=>{c.puff(0,1100,1.1,2.2,.8,'bandpass',700,.12);c.puff(0,3600,1.6,2.1,.3,'bandpass',2600,.15);c.tone(0,68,2.1,.5,'triangle',.1,60,{trem:.4,tr:13,hold:.5})}],
  icefall:[.7,-18,c=>{for(let i=0;i<4;i++)icy(c,i*.05,.8-i*.12);thud(c,.02,.5,150,60,.25)}],
  snow:[1.8,-19,c=>{for(let i=0;i<15;i++)c.puff(i*.11,480+c.r()*260,1.1,.13,.6*(1-i/22),'lowpass',200,.02);c.tone(0,62,1.6,.4,'triangle',.15,54,{trem:.6,tr:8})}],
  breath:[1.9,-18,c=>{c.puff(0,1400,1,1.8,.8,'bandpass',3200,.18);c.puff(.1,5200,1.4,1.6,.4,'bandpass',7000,.3);for(let i=0;i<7;i++)c.tone(.15+i*.22,2300+c.r()*1500,.12,.12,'sine',.002)}],
  den:[2.4,-18,c=>{c.puff(0,500,1.6,2.3,1,'bandpass',1300,.9);c.puff(.2,1700,3,2,.3,'bandpass',900,.8);c.tone(.1,196,1.8,.2,'sine',.6,147,{vib:.02,rate:3})},.4],
  seed:[.6,-18,c=>{c.puff(0,4600,.9,.12,.6,'bandpass',900);thud(c,0,.5,150,58,.28);[1175,1568,1976,2349].forEach((f,i)=>c.tone(.01+i*.025,f,.42,.2,'sine',.002,f*.97))},.3],
  floaty:[1.2,-18,c=>{c.puff(0,1600,.8,1,.7,'bandpass',420,.02);c.puff(0,5000,1.2,.3,.35);thud(c,0,.8,105,38,.6)},.2],
  stare:[.9,-20,c=>{c.tone(0,233,.8,.4,'sine',.2,220);c.tone(0,247,.8,.4,'sine',.2,262);c.puff(0,900,2,.8,.3,'bandpass',2200,.6)},.4],
  gale:[2.8,-18,c=>{for(const t of[0,.55,1.1,1.65,2.2]){c.puff(t,480,1,.5,.9,'bandpass',1300,.2);c.puff(t+.05,1900,1.6,.4,.25,'bandpass',900,.15)}c.puff(0,2600,2.6,2.7,.2,'bandpass',3800,1.2)}],
  feast:[2,-18,(c,w,i)=>{[86,81,79,74,69,67,62].forEach((n,k)=>c.tone(k*.16,midi(n),.9,.24,'sine',.02,midi(n)*.98));c.puff(0,3600,1.6,1.8,.3,'bandpass',700,.3)},.5],
  plumb:[.8,-17,c=>{c.puff(0,1500,1.2,.1,.5,'bandpass',500);thud(c,0,.9,118,42,.45);c.puff(.03,520,.9,.45,.5,'bandpass',220,.03);[1568,2093,2637].forEach((f,i)=>c.tone(.03+i*.03,f,.35,.13,'sine',.002,f*.96))},.2],
  dusk:[1.5,-17,c=>{thud(c,0,.9,92,34,.7);c.tone(0,220,1.3,.35,'triangle',.03,82);c.tone(0,233,1.2,.2,'triangle',.05,87);c.puff(0,2400,.8,1.2,.5,'lowpass',160,.02)},.4]};
for(const k in FOE_BOSS){const[len,lv,f,wet=.12]=FOE_BOSS[k];SFX['a_'+k]={id:'a_'+k,len,lv,pri:2,gap:.15,max:2,wet,sr:24000,late:1,f}}
/* 장면에서 나오는 작은 것: 초롱의 이빨, 별을 삼키는 나방의 땅울림 */
Object.assign(FOE_NEW,{gnaw:[[.95,c=>{for(let i=0;i<6;i++){const t=.9*(1-(1-i/6)**1.3);c.puff(t,1700+i*180,2.6,.04,.6);c.tone(t,300+i*45,.05,.4,'triangle',.002,220)}}],[.35,-20,c=>{for(const t of[0,.05])c.puff(t,2400,1.7,.05,.8,'bandpass',900);c.tone(0,260,.12,.5,'triangle',.002,110)}]],
  swallow:[[.9,c=>{c.tone(0,1319,.88,.35,'sine',.6,2637,{glide:.95,trem:.6,tr:16});c.puff(0,2600,2,.88,.3,'bandpass',6400,.7)},-22,3],[.9,-17,c=>{thud(c,0,.9,110,38,.5);c.puff(0,3200,.9,.6,.6,'bandpass',500)}]]});
/* 뛰어요: 다가오는 물결이나 눈덩이가 내게 닿기 0.42초 앞에서. 초롱의 차례: 켜지는 차례대로 음이 올라가고, 물 때 같은 음이 다시 나요 */
SFX.hopcue={id:'hopcue',len:.44,sr:24000,lv:-17,pri:3,gap:.2,max:2,key:1,late:1,duck:.3,dl:.3,f(c){for(const[t,n]of[[0,74],[.2,81]]){c.tone(t,midi(n),.2,.5,'triangle',.003);c.tone(t,midi(n+12),.13,.18,'sine',.003)}}};
SFX.lampnote={id:'lampnote',len:.7,sr:24000,lv:-16.5,pri:3,gap:.15,max:3,wet:.3,key:1,late:1,duck:.35,dl:.35,f(c){c.tone(0,midi(74),.66,.5,'sine',.003);c.tone(0,midi(86),.4,.25,'triangle',.002);c.tone(0,midi(74)*2.76,.2,.1,'sine',.002)}};
/* 보스 예고 두 가지 더: 그대로 서 있기(같은 음 셋), 멈추기(똑딱 셋 뒤에 눈을 뜬 동안 이어지는 음. 끊기면 움직여도 돼요) */
SFX.stay={id:'stay',lv:-15,sr:24000,pri:3,gap:.2,max:2,wet:.1,cue:1,duck:.5,f(c,w,i){beats(c,w,[79,79,79],i)}};
SFX.freeze={id:'freeze',len:1.72,lv:-17,sr:24000,pri:3,gap:.5,max:1,wet:.05,cue:1,duck:.6,f(c,w,i){for(const t of[0,.27,.54])c.tone(t,midi(81+i),.12,.55,'triangle',.002);for(const[n,v]of[[86,.4],[74,.3],[87,.12]])c.tone(.8,midi(n+i),.91,v,'triangle',.02,0,{hold:.96,trem:.35,tr:11})}};
for(const k in FOE_NEW){const[[len,f,lv=-25,pri=1],hit]=FOE_NEW[k];SFX['w_'+k]={id:'w_'+k,len,lv,pri,gap:.12,max:2,sr:24000,late:1,f};if(hit)SFX['a_'+k]={id:'a_'+k,len:hit[0],lv:hit[1],pri:1,gap:.1,max:2,wet:hit[3]||.08,sr:24000,late:1,f:hit[2]}}

/* ===== 보스의 등장과 퇴장 =====
   art-arena.js의 장면과 때를 맞췄어요. 등장(ENTER): 1.35초에 자리를 잡아요. 퇴장(FALL): 0.9초까지 떨다가 빛이 터지고, 2.6초까지 빛가루가 올라가요.
   때가 어긋나지 않게 빠르기가 아니라 음을 옮겨서 만들어요(i=옮길 반음) */
const rumble=(c,f=62)=>{c.tone(0,f*.7,1.25,.6,'triangle',.5,f,{trem:.6,tr:13});c.puff(0,240,1,1.25,.7,'bandpass',520,.8)};
const ENTER_S={
  oldroot:c=>{rumble(c);for(let i=0;i<9;i++){const t=.1+i*.12;c.puff(t,500+c.r()*900,2.4,.09,.35+i*.05,'bandpass',260);c.tone(t,110+c.r()*50+i*8,.1,.4,'triangle',.003,70)}thud(c,1.2,.9,110,36,.5)},
  turtle:c=>{rumble(c,54);for(let i=0;i<7;i++){const t=.12+i*.15;c.puff(t,2200-i*150,2.6,.06,.45);c.tone(t,680-i*40,.06,.25,'triangle',.002,420)}thud(c,1.18,1.2,92,27,.65);for(let i=0;i<4;i++)c.puff(1.24+i*.07,1500-i*250,1.6,.09,.45,'bandpass',400)},
  king:c=>{rumble(c,70);for(let i=0;i<7;i++){const t=.1+i*.15;c.puff(t,500+i*90,1.2,.16,.5,'bandpass',1600,.05);c.tone(t,150+i*30,.13,.4,'sine',.01,300+i*45)}c.tone(1.15,170,.45,.7,'sine',.004,90,{vib:.08,rate:12});thud(c,1.17,.7,120,48,.4)},
  queen:(c,w,i)=>{for(let k=0;k<11;k++)c.tone(k*.11,midi([98,93,91,86,88,81,86,79,81,74,74][k]+i),.5,.2,'sine',.01);for(let k=0;k<12;k++)c.puff(k*.1,1500-k*50,1.5,.08,.35,'bandpass',800,.02);c.puff(0,6200,1.1,1.3,.3,'bandpass',2200,.6);for(const n of[62,69,74])c.tone(1.15,midi(n+i),.75,.22,'sine',.08)},
  stag:c=>{c.puff(0,300,.8,1.7,.8,'bandpass',1300,.7);for(let i=0;i<16;i++)c.puff(.1+i*.09+c.r()*.04,1800+c.r()*3000,2.6,.025,.55);for(const t of[.3,.62,.94,1.26])thud(c,t,.45+t*.35,105,42,.3);c.tone(.2,73,1.5,.4,'sawtooth',.9,92,{trem:.4,tr:9})},
  owl:c=>{c.puff(0,2600,1,1.3,.5,'bandpass',420,.5);for(const t of[.12,.5,.88]){c.puff(t,420,1,.3,.9,'bandpass',190,.09);c.puff(t,1500,1.4,.2,.3,'bandpass',600,.07)}c.tone(1.2,392,.16,.4,'sine',.03,370);c.tone(1.42,392,.5,.5,'sine',.05,330,{vib:.012,rate:6})},
  /* 새 보스: 물속에서 떠오르기 / 쇠 신발과 칼집 / 실을 타고 내려와 유리 발로 서기 / 얼음을 깨고 일어서기 / 별빛을 삼키며 내려오기 */
  angler:c=>{rumble(c,58);for(let i=0,t=.05;t<1.15;i++){c.tone(t,240+i*34+c.r()*40,.09,.42,'sine',.01,470+i*60);t+=Math.max(.045,.17*.88**i)}c.tone(.3,1175,.8,.14,'sine',.3,1109);c.puff(1.18,900,.7,.75,.9,'bandpass',3000,.03);thud(c,1.2,.9,96,32,.55);for(let i=0;i<8;i++)c.tone(1.35+i*.08,1200+c.r()*1400,.05,.16-.015*i,'sine',.004,2100+c.r()*800)},
  knight:c=>{c.puff(0,300,.9,1.3,.5,'bandpass',620,.8);for(const[t,v]of[[.12,.5],[.48,.7],[.84,.9],[1.2,1.1]]){thud(c,t,.55*v,125,52,.22);c.tone(t,1240,.13,.2*v,'triangle',.001,1190);c.tone(t,1873,.1,.14*v,'sine',.001);c.puff(t+.05,2600,2.6,.05,.3*v)}c.puff(1.3,2200,4,.5,.6,'bandpass',5400,.35);c.tone(1.34,1865,.6,.2,'sine',.25,2350)},
  spider:c=>{c.tone(0,1760,1.05,.22,'sine',.15,587,{glide:.95,vib:.006,rate:7});c.puff(0,5200,2.6,1.1,.25,'bandpass',1500,.5);for(let i=0;i<20;i++){const t=.1+i*.05+c.r()*.012;c.tone(t,[2349,1976,2637,2093][i%4],.06,.1+.012*i,'sine',.001);c.puff(t,4600,2.6,.018,.3)}thud(c,1.12,.6,140,58,.3);[3136,2637,2093,1568,1319].forEach((f,i)=>c.tone(1.08+i*.05,f,.75,.24,'sine',.001))},
  bear:c=>{rumble(c,48);for(let i=0;i<8;i++){const t=1.1*(1-(1-i/8)**1.4);c.puff(t,3400+c.r()*1600,3,.045,.4+.06*i);c.tone(t,1250-i*70,.07,.25,'triangle',.001,700)}thud(c,1.15,1.4,88,25,.8);c.puff(1.17,2400,.8,.6,.7,'bandpass',500);for(let i=0;i<6;i++)c.puff(1.3+i*.09,4200-i*380,2.4,.05,.4)},
  moth:(c,w,i)=>{for(let k=0;k<13;k++)c.tone(k*.09,midi([74,81,79,86,81,88,86,93,88,91,86,98,93][k]+i),.42,.18,'sine',.008);for(const t of[.05,.42,.79,1.12]){c.puff(t,520,1,.27,.7,'bandpass',230,.08);c.puff(t,1900,1.5,.2,.25,'bandpass',800,.06)}c.puff(0,7200,1.2,1.35,.3,'bandpass',1400,.9);for(const n of[50,62,69])c.tone(1.16,midi(n+i),.8,.24,'triangle',.07)}};
const FALL_S={
  angler:c=>{for(let i=0;i<13;i++)c.tone(.03+i*.062,620-i*30+c.r()*90,.1,.42*(1-i/20),'sine',.008,900-i*30);c.puff(0,1500,.8,.85,.6,'bandpass',300,.03)},
  knight:c=>{for(let i=0;i<7;i++){const t=.04+i*.115;c.tone(t,1500-i*130,.22,.3,'triangle',.001,1430-i*130);c.tone(t,2240-i*190,.14,.16,'sine',.001);c.puff(t,2600-i*200,2.2,.05,.5)}},
  spider:c=>{for(let i=0;i<18;i++){const t=.86*(1-(1-i/18)**1.5);c.tone(t,3520-i*120+c.r()*260,.14,.26,'sine',.001);c.puff(t,5200,2.2,.025,.5)}},
  bear:c=>{c.tone(0,132,.88,.5,'sawtooth',.05,66,{trem:.55,tr:19});c.tone(0,264,.7,.18,'sawtooth',.05,120,{trem:.5,tr:23});for(let i=0;i<8;i++)c.puff(.05+i*.1,3600-i*240,2.8,.045,.55)},
  moth:c=>{for(let i=0;i<12;i++)c.puff(i*.07,1300+c.r()*300,1.5,.055,.5*(1-i/18),'bandpass',700,.014);c.tone(0,1568,.88,.24,'sine',.02,392,{vib:.03,rate:13});c.tone(0,1175,.88,.16,'sine',.02,294,{vib:.03,rate:11})},
  oldroot:c=>{for(let i=0;i<9;i++){const t=.05+.8*(1-(1-i/9)**1.5);c.puff(t,700+c.r()*900,2.4,.08,.6,'bandpass',280);c.tone(t,130+c.r()*60,.1,.5,'triangle',.003,66)}},
  turtle:c=>{for(let i=0;i<8;i++){const t=.06+i*.1;c.tone(t,900-i*70,.07,.4,'triangle',.002,500);c.puff(t,2400-i*160,2.4,.06,.6);}},
  king:c=>{for(let i=0;i<8;i++){const t=.05+i*.1;c.tone(t,380-i*30,.14,.5,'sine',.008,190);c.puff(t,900,1.1,.13,.45,'bandpass',400,.03)}},
  queen:c=>{for(let i=0;i<14;i++)c.puff(i*.06,1700+c.r()*400,1.6,.05,.5*(1-i/20),'bandpass',900,.012);c.tone(0,1320,.85,.3,'sine',.02,440,{vib:.03,rate:15})},
  stag:c=>{c.puff(0,1500,.8,.9,.7,'bandpass',300,.02);c.tone(0,190,.9,.5,'sawtooth',.02,60,{trem:.5,tr:17});for(let i=0;i<8;i++)c.puff(.05+i*.1,2400+c.r()*2400,2.6,.03,.5)},
  owl:c=>{c.tone(0,520,.8,.55,'sine',.03,160,{vib:.04,rate:11});for(const t of[.05,.28,.55])c.puff(t,650,1.1,.22,.6,'bandpass',240,.04)}};
for(const k in ENTER_S)Object.assign(SFX,{['enter_'+k]:{len:2.1,lv:-17,duck:.45,dl:1.3,f:ENTER_S[k]},['fall_'+k]:{len:3,lv:-15,duck:.65,dl:1.1,f(c,w,i){thud(c,0,.9,120,36,.5);FALL_S[k](c,w,i);
  for(const n of[50,57,62])c.tone(0,midi(n+i),.95,.13,'triangle',.9); // 새어 나오는 빛
  thud(c,.9,.7,96,30,.7);c.puff(.88,900,.7,1.2,.5,'bandpass',5200,.06);bells(c,[62,69,74,79,81].map(n=>n+i),.03,1.5,.2,'triangle',.9);
  for(let q=0;q<13;q++)c.tone(1.05+q*.115,midi([74,81,79,86,81,88,86,91,86,93,91,98,93][q]+i),.4,.15*(1-q/18),'sine',.006)}}});
for(const k in ENTER_S)for(const a of['enter_','fall_'])Object.assign(SFX[a+k],{id:a+k,sr:24000,pri:3,gap:1,max:1,wet:.45,late:1,move:1});

/* 기술 변형(forms.js): 직업마다 [액티브 1의 변형 둘], [액티브 2의 변형 둘]. [길이, 조에 맞출지, 빚는 법]
   모두 만들어 두면 무거워서, 함께하는 직업의 것만 그때그때 만들어요(bakeJobs) */
const FORM_SOUND={
  guard:[[[1.1,0,c=>{for(let i=0;i<7;i++)c.puff(.02+i*.13,1500+(i<4?i:7-i)*320,2.2,.11,.7*(1-i*.07),'bandpass',2600,.04);c.tone(0,784,.3,.25,'sine',.003,760);c.tone(0,1175,.2,.14,'sine',.003)}],
      [1.2,1,c=>{thud(c,0,.5,130,60,.3);[62,69,74,81].forEach((n,i)=>c.tone(.03+i*.03,midi(n),1.05,.28,'triangle',.05));c.puff(0,1200,1.2,.5,.3,'bandpass',4800,.2)}]],
    [[.9,0,c=>{c.puff(0,4200,1.1,.42,.8,'bandpass',420,.3);c.tone(0,620,.42,.4,'triangle',.1,150,{glide:.9});thud(c,.42,.9,120,48,.35)}],
      [.9,0,c=>{c.puff(0,2600,1.8,.2,.4,'bandpass',4600,.1);for(const f of[1240,1866,2790])c.tone(.12,f,.7,.22,'sine',.002,f*.99);c.tone(.12,310,.14,.4,'triangle',.002,220)}]]],
  stone:[[[1.3,0,c=>{thud(c,.3,.9,120,44,.35);for(let i=0;i<7;i++){const t=.32+i*.075;c.tone(t,150+i*16,.16,.6,'triangle',.002,60);c.puff(t,1500+i*200,1.7,.1,.7,'bandpass',420)}}],
      [1.5,0,c=>{thud(c,0,.7,100,38,.4);c.tone(0,86,1.45,.6,'triangle',.08,70,{trem:.8,tr:9});c.puff(0,420,1.1,1.4,.7,'bandpass',300,.1);for(let i=0;i<9;i++)c.puff(.1+i*.14,1100+c.r()*900,2.6,.05,.4)}]],
    [[1.2,0,c=>{for(let i=0;i<4;i++)c.tone(i*.07,240+i*70,.2,.4,'triangle',.004,250+i*80);c.puff(0,300,1.4,1.1,.6,'bandpass',1500,.9);c.tone(.2,110,.95,.35,'sawtooth',.8,230,{glide:.95,trem:.4,tr:16})}],
      [1.1,0,c=>{for(let i=0;i<5;i++){c.puff(i*.09,1900-i*120,2.6,.06,.7);c.tone(i*.09,[392,440,523,587,659][i],.5,.3,'triangle',.003);c.tone(i*.09,130,.1,.4,'triangle',.003,80)}}]]],
  hunter:[[[.7,0,c=>{c.puff(0,3200,1,.24,.7,'bandpass',700,.02);for(let i=0;i<3;i++){c.tone(.05+i*.02,600+i*70,.1,.5,'triangle',.002,280);c.puff(.055+i*.02,3000,1.6,.12,.4,'bandpass',6000)}}],
      [1.1,0,c=>{[0,.13,.25,.36,.46].forEach((t,i)=>{c.tone(.1+t,880+i*190,.22,.45-.05*i,'triangle',.002,820+i*190);c.puff(.1+t,3200,2,.06,.4,'bandpass',6000)})}]],
    [[.8,0,c=>{for(let i=0;i<5;i++){c.tone(i*.055,260+(i%2)*90,.06,.5,'triangle',.002,200);c.puff(i*.055,1500,2.6,.04,.4)}c.tone(.33,1250,.05,.5,'triangle',.001,900);c.puff(.33,3600,2,.05,.7)}],
      [1,0,c=>{c.tone(0,1320,.09,.4,'sine',.003);c.tone(.12,1320,.09,.4,'sine',.003);c.tone(.24,1980,.5,.45,'sine',.003,1960);c.puff(.22,5600,1.2,.2,.7,'bandpass',1400);c.tone(.22,620,.16,.4,'triangle',.002,220)}]]],
  shade:[[[.5,0,c=>{for(const t of[0,.16]){c.puff(t,900,1.3,.15,.8,'bandpass',5200,.05);c.tone(t,300,.14,.3,'sine',.01,880)}}],
      [.8,0,c=>{c.puff(0,4800,1.4,.12,.6,'bandpass',500,.01);c.tone(0,900,.12,.35,'sine',.004,130);c.tone(.1,180,.08,.4,'sine',.01,620);c.puff(.13,5600,2,.16,.9,'bandpass',1300);c.tone(.13,2100,.3,.16,'sine',.002,1980)}]],
    [[2.2,0,c=>{for(let i=0;i<10;i++){c.puff(.04+i*.2,2300+(i%2)*900,2.4,.17,.6*(1-i*.04),'bandpass',1200,.06);c.tone(.04+i*.2,1175,.16,.1,'sine',.02,1100)}}],
      [1.1,0,c=>{c.puff(0,3600,1,.85,.7,'bandpass',260,.03);c.tone(0,587,1,.3,'sine',.03,196,{glide:.9});c.tone(0,880,.6,.12,'sine',.03,294)}]]],
  sword:[[[.9,0,c=>{c.puff(.06,700,1.1,.16,.7,'bandpass',3200,.12);c.puff(.2,2600,1.6,.6,.7,'bandpass',5600,.05);c.tone(.2,1320,.6,.2,'sine',.01,980)}],
      [1.1,0,c=>{c.puff(0,500,1,.32,.5,'bandpass',2400,.28);thud(c,.36,1,116,38,.5);c.puff(.36,3200,1.1,.12,.8,'bandpass',600);c.tone(.36,990,.4,.16,'sine',.002,980)}]],
    [[1,0,c=>{for(const f of[196,294,392])c.tone(0,f,.8,.3,'triangle',.05,f*1.01);c.puff(0,900,1.2,.4,.4,'bandpass',300,.2);c.tone(.1,1175,.6,.14,'sine',.01)}],
      [1.2,0,c=>{for(let i=0;i<3;i++){c.puff(.06+i*.2,600+i*120,1.1,.22,.85,'bandpass',2600,.09);c.tone(.08+i*.2,130,.16,.35,'triangle',.05,84);c.tone(.13+i*.2,1240+i*90,.18,.12,'sine',.002)}}]]],
  herb:[[[1.4,1,c=>{bells(c,[74,79,81,86,81,86],.12,.6,.32);c.puff(0,2600,.9,1.1,.12,'bandpass',5600,.4)}],
      [2.1,1,c=>{for(let i=0,t=0;i<7;i++){c.tone(t,midi(62+[0,2,5,7,12,14,17][i]),.14,.22+.03*i,'sine',.006);t+=.28*.86**i}c.puff(.3,600,1.3,1.08,.25,'bandpass',3600,.95);c.tone(1.4,midi(62),.6,.7,'sine',.002,midi(50));c.puff(1.4,2600,.8,.3,.7,'bandpass',500);bells(c,[74,81,86],.04,.6,.3,'sine',1.42)}]],
    [[1.4,1,c=>{[62,69,74,76,81].forEach((n,i)=>c.tone(i*.09,midi(n),.9,.32,'triangle',.06,0,{vib:.004}));c.puff(0,900,1.2,.6,.2,'bandpass',3200,.3)}],
      [1.1,1,c=>{for(let i=0;i<5;i++)c.puff(i*.05,500+i*120,2.4,.09,.6,'bandpass',900,.02);c.tone(.16,midi(50),.3,.5,'triangle',.01,midi(62));bells(c,[69,74],.13,.6,.35,'sine',.42)}]]],
  bard:[[[1.7,1,c=>{[[0,81],[.22,79],[.44,74],[.72,69]].forEach(([t,n])=>{c.tone(t,midi(n),.95,.4,'sine',.02,0,{vib:.005,rate:4});c.tone(t,midi(n-12),.7,.16,'triangle',.03)})}],
      [2.9,1,c=>{for(let i=0;i<4;i++)[62,69,74,81].forEach((n,j)=>{c.tone(.1+i*.75+j*.09,midi(j===0?62:[67,69,74,79][(i+j)%4]),.42,.34,'triangle',.004)})}]],
    [[1,1,c=>{[74,81,74,86,81,86].forEach((n,i)=>{c.tone(i*.09,midi(n),.16,.4,'triangle',.003);c.puff(i*.09,4800,1.4,.03,.4)});c.tone(.54,midi(86),.4,.3,'triangle',.004)}],
      [1.6,1,c=>{thud(c,0,.5,140,70,.2);thud(c,.16,.6,140,70,.2);for(const[t,L]of[[.34,[62,69,74]],[.6,[67,74,79]],[.86,[69,74,81]]])for(const n of L)c.tone(t,midi(n),t>.8?.7:.24,.25,'triangle',.006);c.puff(.86,3800,.8,.5,.2,'bandpass',7000,.1)}]]]};
for(const r in FORM_SOUND)FORM_SOUND[r].forEach((P,a)=>P.forEach(([len,key,f],b)=>{const id='form_'+r+(a+1)+(b+1);SFX[id]={id,f,len,key,sr:24000,lv:-19,pri:1,gap:.08,max:2,wet:.25,late:1}}));
/* 등불 종소리: 다섯 음. 지금 음악의 조를 따라가요 */
const FIVE={maj:[0,2,4,7,9,12],min:[0,3,5,7,10,12]};
SFX.chime={id:'chime',len:1.3,lv:-24,pri:1,gap:.04,max:4,wet:.5,f(c){c.tone(0,midi(72),1.25,.6,'sine',.01);c.tone(0,midi(72)*2.01,.9,.18,'sine',.008);c.tone(0,midi(72)*5.2,.08,.05,'sine',.002)}};
const lenOf=(S,w)=>S.len??w+.3;
const bake=(S,w=0,i=0)=>sr=>{const c=new Clay(sr,lenOf(S,w),7+(S.cue?0:i)*13+S.id.length*31+S.id.charCodeAt(0));S.f(c,w,i);return c.level(S.lv)};

/* ===== 숲의 배경 소리 =====
   바닥에 깔리는 바람(6초를 이음새 없이 돌림)과, 이따금 들리는 작은 소리들. 음악이 꺼져 있어도 들리고, 싸울 때는 물러나요.
   bed=[거르는 높이, 바람이 일렁이는 횟수, 크기], bits=[이름, 평균 몇 초마다] */
const AIR={camp:{bed:[420,2,.7],bits:[['cricket',5],['crackle',2.5],['owlet',19]]},z1:{bed:[560,3,1],bits:[['cricket',3.5],['leaf',5],['owlet',14]]},z2:{bed:[300,1,1],bits:[['drip',2.2],['flutter',7],['bubble',6]]},z3:{bed:[210,2,1.25],bits:[['crackle',.9],['groan',12]]},
  z4:{bed:[340,5,1.05],bits:[['lap',2.6],['croak',6],['loon',17]]},z5:{bed:[640,2,.8],bits:[['twig',3.4],['caw',13],['gust',9]]},z6:{bed:[170,1,1.1],bits:[['drip',2.6],['ting',3.8],['pebble',8]]},
  z7:{bed:[880,2,.85],bits:[['icecrack',5],['icebell',7],['gust',8]]},z8:{bed:[480,2,1],bits:[['cricket',6],['starfar',7],['leaf',6]]}};
const BITS={
  cricket:[.7,c=>{for(let k=0;k<3;k++)c.tone(k*.17,4150,.13,.5,'sine',.02,0,{trem:.95,tr:46})}],
  crackle:[.25,c=>{for(let i=0;i<4;i++)c.puff(c.r()*.2,1600+c.r()*3200,2.5,.018,.3+c.r()*.7)}],
  owlet:[1.5,c=>{c.tone(0,392,.32,.4,'sine',.06,372);c.tone(.46,392,.8,.5,'sine',.09,349,{vib:.012,rate:6})}],
  leaf:[.9,c=>{c.puff(0,2600,.8,.85,.5,'bandpass',4200,.4);c.puff(.25,3800,1,.4,.3,'bandpass',2600,.15)}],
  drip:[.4,c=>{c.tone(0,900,.05,.4,'sine',.002,1500);c.tone(.05,1240,.3,.4,'sine',.003,1900,{glide:.2})}],
  flutter:[.6,c=>{for(let i=0;i<9;i++)c.puff(i*.055,900+i*40,1.4,.05,.5,'bandpass',500,.015)}],
  bubble:[.5,c=>{for(let i=0;i<3;i++)c.tone(i*.11,220+i*70,.12,.5,'sine',.01,400+i*110)}],
  lap:[.8,c=>{c.puff(0,420,1.6,.42,.7,'bandpass',900,.14);c.puff(.3,700,1.8,.45,.4,'bandpass',380,.08)}],
  croak:[.75,c=>{for(const t of[0,.3])c.tone(t,196,.24,.5,'triangle',.03,176,{trem:.9,tr:34})}],
  loon:[1.9,c=>{c.tone(0,523,.5,.35,'sine',.09,698,{glide:.9});c.tone(.46,698,1.35,.4,'sine',.07,587,{glide:.95,hold:.3})}],
  twig:[.4,c=>{for(const t of[0,.11,.17])c.puff(t,1500+c.r()*900,3,.035,.6);c.tone(0,310,.2,.2,'triangle',.05,270)}],
  caw:[.9,c=>{for(const t of[0,.36])for(const[f,v]of[[620,.4],[1240,.24],[1860,.14]])c.tone(t,f,.27,v,'triangle',.03,f*.86,{trem:.5,tr:52})}],
  gust:[1.9,c=>{c.puff(0,520,2.2,1.85,.7,'bandpass',1150,.9);c.puff(.3,1500,2.6,1.3,.22,'bandpass',900,.6)}],
  ting:[1.2,c=>{const f=[1661,2093,2489,3136][c.r()*4|0];c.tone(0,f,1.1,.4,'sine',.002);c.tone(.21,f,.8,.2,'sine',.002);c.tone(.42,f,.6,.1,'sine',.002)}],
  pebble:[.7,c=>{for(let i=0,t=0;i<6;i++){c.tone(t,1050-i*70,.04,.5*(1-i/8),'triangle',.001,800);t+=.16*.8**i}}],
  icecrack:[.6,c=>{for(const[t,v]of[[0,1],[.05,.5],[.19,.7],[.23,.3]]){c.puff(t,3600+c.r()*900,3.2,.03,v);c.tone(t,1500-t*1200,.09,.3*v,'sine',.001,620)}}],
  icebell:[1.3,c=>{[2637,3520,3136].forEach((f,i)=>c.tone(i*.14,f,.95,.26-.06*i,'sine',.004))}],
  starfar:[1.5,c=>{c.tone(0,3136,1.35,.3,'sine',.25,1319,{glide:.97,hold:.4});c.puff(.1,5200,2.4,1.1,.12,'bandpass',2200,.5)}],
  groan:[2.2,c=>{c.tone(0,92,2.1,.5,'triangle',.7,74,{vib:.02,rate:3});c.puff(0,300,1.2,2,.5,'bandpass',180,.8)}]};
const bitOf=k=>sr=>{const c=new Clay(sr,BITS[k][0],k.length*7+k.charCodeAt(0));BITS[k][1](c);return c.level(-33)};
/* 바람: 끝 1초를 처음과 섞어서 이어 붙여요 */
function bedOf(f,swell){return sr=>{const n=sr*6,m=sr,x=new Float32Array(n+m),r=rngOf(f),a=1-Math.exp(-TAU*f/sr),hp=1-Math.exp(-TAU*70/sr);let u=0,v=0,w=0;for(let i=0;i<n+m;i++){u+=(r()*2-1-u)*a;v+=(u-v)*a;w+=(v-w)*hp;x[i]=v-w}
  const d=new Float32Array(n);let e=0;for(let i=0;i<n;i++){const k=i/m;d[i]=(i<m?x[i]*Math.sqrt(k)+x[n+i]*Math.sqrt(1-k):x[i])*(.65+.35*Math.sin(TAU*swell*i/n));e+=d[i]*d[i]}const g=10**(-37/20)/Math.sqrt(e/n);for(let i=0;i<n;i++)d[i]*=g;return d}}

/* ===== 악기 =====
   세 음마다 하나씩 만들어 두고 사이 음은 빠르기를 조금 바꿔 틀어요. 이어지는 화음은 1초짜리를 이음새 없이 돌려요 */
const TONES={
  kalimba:[1.7,(c,f)=>{c.tone(0,f,1.65,1,'sine',.003);c.tone(0,f*3.01,.25,.2,'sine',.002);c.tone(0,f*2,.8,.15,'triangle',.003);c.puff(0,2400,1.5,.02,.2)}],
  glass:[2.4,(c,f)=>{c.tone(0,f,2.35,.8,'sine',.025);c.tone(0,f*2.76,1,.1,'sine',.008);c.tone(.01,f*1.003,2.2,.35,'sine',.05);c.tone(0,f*2,1.2,.08,'sine',.02)}],
  reed:[3,(c,f)=>{c.tone(0,f,2.95,.7,'triangle',.035,0,{hold:.35,vib:.004,rate:5.2});c.tone(0,f*2,2.6,.16,'sine',.05,0,{hold:.3});c.tone(0,f*3,2.2,.13,'sine',.06,0,{hold:.25});c.puff(0,f*2,3,.12,.12)}],
  horn:[3,(c,f)=>{for(const[h,v]of[[1,1],[2,.62],[3,.38],[4,.2],[5,.12],[6,.06]])c.tone(0,f*h,2.9-h*.25,v*.4,'sine',.03+h*.012,0,{hold:.3,vib:.003,rate:5})}],
  pluck:[.9,(c,f)=>{for(let h=1;h<9;h++)c.tone(0,f*h,.85/(1+h*.35),.8/h*(h%2?1:.6),'sine',.002);c.puff(0,1800,1,.015,.3)}],
  /* 새 지역의 악기: 숨이 섞인 피리, 쇠줄을 뜯는 옛 건반, 얼음 종, 여럿이 켜는 줄 */
  flute:[2.6,(c,f)=>{c.tone(0,f,2.55,.8,'sine',.06,0,{hold:.4,vib:.006,rate:4.8});c.tone(0,f*2,2.2,.15,'sine',.08,0,{hold:.3,vib:.006,rate:4.8});c.tone(0,f*3,1.6,.05,'sine',.09);c.puff(0,f*2,2.5,2.3,.09,'bandpass',f*1.9,.05);c.puff(0,f*3,1.6,.06,.14)}],
  cembalo:[1.4,(c,f)=>{for(let h=1;h<13&&f*h<9000;h++)c.tone(0,f*h,1.35/(1+h*.16),.5/h**.75*(h%5?1:.3),'sine',.0015);c.tone(.004,f*2.003,.9,.22,'triangle',.002);c.puff(0,3200,1.6,.012,.35)}],
  celesta:[1.9,(c,f)=>{c.tone(0,f,1.85,.9,'sine',.002);c.tone(0,f*2,.9,.16,'sine',.002);c.tone(0,f*4.02,.42,.2,'sine',.001);c.tone(0,f*1.002,1.7,.25,'sine',.004);c.puff(0,3800,2,.015,.16)}],
  strings:[3,(c,f)=>{for(const[d,v]of[[.9972,.8],[1,.7],[1.0031,.8]])for(let h=1;h<8;h++)c.tone(0,f*h*d,2.95-h*.12,.3*v/h**1.15,'sine',.09+h*.006,0,{hold:.4,vib:.0035,rate:5+d,phase:(h*.37+d*7)%1})}],
  bass:[1.1,(c,f)=>{c.tone(0,f,1.05,.8,'triangle',.005);c.tone(0,f*2,.8,.4,'sine',.005);c.tone(0,f*3,.45,.24,'sine',.004);c.tone(0,f*4,.3,.12,'sine',.004)}]};
const SOFT={kalimba:16000,glass:16000,reed:16000,horn:16000,pluck:24000,bass:16000,flute:16000,cembalo:24000,celesta:24000,strings:16000,timp:16000,sleigh:32000}; // 높은 소리가 없는 악기는 작게 담아요
const DRUMS={kick:[.42,c=>{c.tone(0,150,.4,1,'sine',.002,44,{glide:.22});c.puff(0,1800,.7,.018,.4);c.tone(0,230,.08,.3,'triangle',.002,90)}],
  snare:[.24,c=>{c.puff(0,1900,.8,.2,.8);c.puff(0,5200,.8,.09,.35,'highpass');c.tone(0,215,.09,.5,'triangle',.002,160)}],
  hat:[.07,c=>c.puff(0,7600,.9,.065,1,'highpass')],tom:[.42,c=>{c.tone(0,175,.4,1,'sine',.003,82,{glide:.3});c.puff(0,700,.9,.06,.4)}],
  /* 모래 흔들개, 썰매 방울, 옛 작은북, 큰 울림북 */
  shaker:[.1,c=>c.puff(0,5600,1.1,.095,.9,'bandpass',7200,.03)],sleigh:[.2,c=>{for(const[f,v]of[[3150,.4],[4230,.4],[5480,.3],[6900,.2]])for(const t of[0,.035])c.tone(t,f,.15,v,'sine',.002);c.puff(0,7000,1.2,.09,.25)}],
  tabor:[.2,c=>{c.tone(0,196,.16,.8,'triangle',.002,150);c.puff(0,1400,.9,.05,.5);c.puff(.006,2600,.7,.16,.45)}],timp:[1.1,c=>{for(const[k,v]of[[1,1],[1.5,.45],[1.99,.3],[2.44,.16]])c.tone(0,92*k,1.05/k**.5,v,'sine',.003,86*k,{glide:.2});c.puff(0,800,.8,.05,.5,'lowpass',200)}],
  gong:[2.2,c=>{for(const[f,v]of[[98,.6],[147,.35],[221,.3],[331,.2],[468,.14]])c.tone(0,f,2.1,v,'sine',.01,0,{vib:.002});c.puff(0,3400,.7,1.5,.35,'bandpass',900,.02)}]};
/* 화음 받침: 모든 배음이 1초에 딱 맞게 떨어져서 이어 붙인 자리가 들리지 않아요 */
const LOOPS={pad:f=>h=>Math.min(1,(760/(f*h))**1.6)/h,choir:f=>h=>{const x=f*h;return(Math.exp(-(((x-620)/210)**2))+.6*Math.exp(-(((x-1050)/240)**2))+.14*Math.exp(-(((x-2600)/420)**2))+(h===1?.35:0))/Math.sqrt(h)}};
function makeLoop(kind,f,sr){const L=2,n=sr*L,d=new Float32Array(n),w=LOOPS[kind](f),r=rngOf(Math.round(f)),q=x=>Math.max(1,Math.round(x*L)),sin=new Float32Array(n);for(let i=0;i<n;i++)sin[i]=Math.sin(TAU*i/n);
  for(let h=1;h<40&&f*h<3600;h++){const v=w(h);if(v<.012)continue;for(const o of[-.5,.5]){const k=q(f*h+o*Math.min(h,3)),p=r()*n|0,vib=kind==='choir'?h*.035*n:0;for(let i=0;i<n;i++)d[i]+=v*sin[((k*i+p+vib*sin[10*i%n]|0)%n+n)%n]}}
  let e=0;for(const y of d)e+=y*y;const g=.1/Math.sqrt(e/n);for(let i=0;i<n;i++)d[i]*=g;return d}

/* 이름만 보고 빚어요. 효과음은 "이름/모양/예고 시간", 배경은 "air/이름", 악기 음은 "kalimba69", 북은 "kick" */
const partOf=key=>/^([a-z]+)(\d*)$/.exec(key).slice(1);
function shape(key,sr){
  if(key.startsWith('air/')){const k=key.slice(4);return AIR[k]?bedOf(...AIR[k].bed)(sr):bitOf(k)(sr)}
  if(key.includes('/')){const[id,i,w]=key.split('/');return bake(SFX[id],+w,+i)(sr)}
  const[k,n]=partOf(key),T=TONES[k]||DRUMS[k];if(LOOPS[k])return makeLoop(k,midi(+n),sr);
  const c=new Clay(sr,T[0],n?+n:5);T[1](c,n&&midi(+n));return c.level(-14)}
/* 담는 촘촘함. 0이면 스피커에 맞춰요. 효과음은 16kHz까지면 충분해서 32000으로 담아요(메모리 3분의 1을 아껴요) */
function rateOf(key){if(key.startsWith('air/'))return AIR[key.slice(4)]?16000:24000;if(key.includes('/')){const S=SFX[key.split('/')[0]];return S.sr||(S.cue?24000:32000)}const k=partOf(key)[0];return LOOPS[k]?16000:SOFT[k]||0}
return{Clay,midi,SFX,SKILLS,FORM_SOUND,FIVE,lenOf,bake,AIR,BITS,bedOf,TONES,DRUMS,LOOPS,makeLoop,shape,rateOf}}
const{Clay,midi,SFX,SKILLS,FORM_SOUND,FIVE,lenOf,bake,AIR,BITS,bedOf,TONES,DRUMS,LOOPS,makeLoop,shape,rateOf}=claySet(TAU,rngOf);
