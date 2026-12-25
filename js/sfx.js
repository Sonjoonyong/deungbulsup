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
/* 맞는 소리는 맞는 쪽의 몸을 따라가요(BODY): 말랑한 것, 돌, 나무, 털, 그림자. 세 가지씩 있어서 연달아 때려도 기계 같지 않아요 */
  hit_soft:{len:.15,f(c,w,i){c.tone(0,300+i*34,.11,.7,'sine',.002,120);c.puff(0,700+i*120,1,.07,.5,'bandpass',260);c.puff(0,3200,.8,.014,.25)}},
  hit_rock:{len:.16,f(c,w,i){c.puff(0,3400+i*350,2.2,.035,.8,'bandpass',2000);c.tone(0,1720+i*130,.06,.45,'triangle',.001,1500);c.tone(0,2650+i*170,.04,.2,'sine',.001);c.tone(0,150,.07,.4,'triangle',.002,85);c.puff(.05,2600,2.6,.05,.35,'bandpass',1500)}},
  hit_wood:{len:.15,f(c,w,i){c.tone(0,430+i*38,.075,.7,'triangle',.001,330);c.tone(0,1010+i*70,.035,.3,'sine',.001,900);c.puff(0,1300,1.4,.04,.45,'bandpass',500)}},
  hit_fur:{len:.14,f(c,w,i){c.puff(0,520+i*70,.8,.1,.9,'bandpass',230,.004);c.tone(0,150+i*12,.09,.5,'sine',.002,68);c.puff(0,1500,1,.03,.3)}},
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
  ult_herb:{f(c){[50,57,62,64,69,74,76].forEach((n,i)=>{c.tone(i*.09,midi(n),1.5,.3,'triangle',.05);c.tone(i*.09,midi(n)*2,.9,.1,'sine',.03)});c.puff(0,700,.8,1.4,.2,'bandpass',4800,.6)}},
  ult_bard:{f(c){[[0,62],[.2,67],[.4,69],[.6,74]].forEach(([t,n])=>{for(const k of[0,7,12])c.tone(t,midi(n+(k===7&&n===74?5:k)),.9,.22,'triangle',.006);c.puff(t,3000,1,.09,.12)});c.tone(.8,midi(81),.9,.25,'sine',.02,0,{vib:.004})}}};
/* 직업마다 다른 기술 소리: 기본 공격, 액티브 1, 액티브 2 */
const SKILLS={
  guard:[(c,w,i)=>{c.puff(.02,520+i*60,1.1,.12,.5,'bandpass',1500,.09);c.tone(.11,392+i*26,.2,.35,'triangle',.002,360);c.tone(.11,(392+i*26)*2.76,.13,.14,'sine',.002);c.puff(.11,1300-i*140,1.1,.07,.7,'bandpass',420)},
    c=>{bells(c,[62,69,74],.05,1,.35);c.puff(0,900,.8,.55,.3,'bandpass',3200,.08)},
    c=>{for(let i=0;i<3;i++){c.tone(i*.1,midi(50),.22,.6,'triangle',.004,midi(45));c.puff(i*.1,1100,1.2,.07,.4)}}],
  stone:[(c,w,i)=>{c.puff(0,900,.8,.28,.35,'bandpass',300,.24);thud(c,.29,.9,[118,106,96][i],[50,44,32][i],.24+(i===2)*.1);for(let k=0;k<(i===2?5:2);k++)c.puff(.31+k*.045,1700-k*230-i*120,2.2,.05,.4,'bandpass',600);if(i===2)c.puff(.29,2600,.7,.1,.7,'bandpass',500)},
    c=>{c.puff(0,300,1,.4,.3,'bandpass',800,.3);thud(c,.42,1.2,96,34,.65);for(let i=0;i<4;i++)c.puff(.44+i*.07,1100-i*160,.9,.14,.5,'bandpass',220)},
    c=>{for(let i=0;i<3;i++){c.puff(i*.07,1500+i*400,3,.08,.6);c.tone(i*.07,midi(57+i*5),.3,.3,'triangle',.003)}}],
  hunter:[(c,w,i)=>{c.tone(.08,200+i*12,.08,.25,'triangle',.06,330);c.tone(.15,540+i*38,.1,.6,'triangle',.002,250);c.puff(.155,2600+i*330,1.6,.14,.6,'bandpass',5600)},
    c=>{for(let i=0;i<3;i++){c.tone(.14+i*.032,460+i*90,.1,.5,'triangle',.002,250);c.puff(.14+i*.032,2400+i*500,1.6,.14,.5,'bandpass',5800)}},
    c=>{c.tone(0,240,.42,.35,'triangle',.36,880,{glide:.9});c.puff(0,900,1.4,.42,.4,'bandpass',4200,.38);c.puff(.42,7000,.9,.34,.9,'bandpass',1300);c.tone(.42,980,.4,.45,'sawtooth',.002,170)}],
  shade:[(c,w,i)=>{if(i<2){const u=i===1;c.puff(.05,u?1500:3600,2.2,.12,.8,'bandpass',u?3900:1300);c.tone(.055,u?1180:1320,.11,.14,'sine',.002,u?1420:990)}else{for(const t of[.05,.1])c.puff(t,4300,1.9,.13,.8,'bandpass',1100);c.tone(.06,1760,.26,.2,'sine',.002,1700);c.tone(.06,2640,.2,.1,'sine',.002);c.tone(.07,240,.12,.4,'triangle',.002,110)}},
    c=>{c.puff(0,700,1,.26,.8,'bandpass',4600,.08);c.tone(0,220,.22,.25,'sine',.01,660);c.puff(.21,3800,2,.14,.7,'bandpass',1200)},
    c=>{for(let i=0;i<5;i++)c.puff(.05+i*.1,3200-i*260,2,.13,.7,'bandpass',1100)}],
  herb:[(c,w,i)=>{const n=[74,76,69][i];c.puff(.13,1300,1.6,.13,.45,'bandpass',2600,.03);c.tone(.155,midi(n),.2,.35,'sine',.004,midi(n+2));c.tone(.155,midi(n)*2.01,.09,.1,'sine',.003)},
    c=>{bells(c,[62,67,69,74,79],.055,.8,.3);c.puff(0,1500,.8,.45,.25,'bandpass',4200,.1)},
    c=>{c.tone(0,midi(69),.7,.4,'sine',.03,midi(74));c.tone(.16,midi(81),.9,.3,'sine',.02)}],
  bard:[(c,w,i)=>{const n=[62,67,69,74,64][i];c.tone(.095,midi(n),.45,.5,'triangle',.003);c.tone(.095,midi(n+12),.24,.16,'sawtooth',.002);c.tone(.095,midi(n)*3.01,.12,.1,'sine',.002)},
    c=>bells(c,[74,69,67,62],.06,.8,.4,'triangle'),
    c=>bells(c,[62,67,69,74,81],.08,.7,.4,'triangle')]};
for(const k in SFX){const s=SFX[k];s.id=k;if(k.startsWith('hit_'))Object.assign(s,{lv:-22,pri:0,gap:.045,max:3,n:3});if(!['big','block'].includes(k))s.sr??=/^(ult_|(roll|ash|creak|sweep|gate|bless|nova|crumble|wave|dim|revive)$)/.test(k)?24000:32000; // 길고 낮은 것은 더 작게
   // 아주 날카로운 소리만 그대로 담고 나머지는 작게
  if(k[0]==='w'&&k[1]==='_')Object.assign(s,{lv:-25,pri:1,gap:.12,max:2},s);if(k.startsWith('ult_'))Object.assign(s,{len:2.3,lv:-15,pri:2,gap:.3,max:2,wet:.4,duck:.3,dl:1,key:1},s)}
for(let i=0;i<6;i++)Object.assign(SFX['link'+i],{len:.9,lv:-18.5,pri:2,gap:.12,max:2,wet:.35,key:i!==3});
for(const r in SKILLS)SKILLS[r].forEach((f,i)=>{const tuned=r==='bard'||r==='herb'||r==='guard'&&i===1;SFX[r+i]={id:r+i,sr:32000,f,len:i?1.35:r==='bard'?.62:r==='stone'?.6:.42,lv:i?-19:-24,pri:1,gap:.08,max:2,wet:i?.25:.08,n:i?1:r==='bard'?5:3,key:tuned,late:1}});
for(const r in SKILLS)SFX['ult_'+r].late=1;
/* 내 공격이 닿는 순간 몸 소리 위에 살짝 얹는 무기 소리: 방패, 망치, 화살촉, 칼날, 씨앗, 울림 */
const TIP={guard:c=>{c.tone(0,1660,.1,.4,'sine',.001,1620);c.tone(0,2490,.06,.2,'sine',.001)},stone:c=>{for(const t of[0,.035,.07])c.puff(t,2100-t*9000,2.4,.035,.7)},hunter:c=>{c.tone(0,1050,.05,.5,'triangle',.001,620);c.puff(0,4200,2,.03,.6)},
  shade:c=>{c.puff(0,5200,2.4,.07,.8,'bandpass',2600);c.tone(0,3100,.08,.12,'sine',.001,2800)},herb:c=>{c.tone(0,620,.07,.6,'sine',.002,1150);c.puff(.02,2400,2.4,.05,.4)},bard:c=>{c.tone(0,1175,.11,.45,'sine',.004);c.tone(0,1760,.09,.25,'sine',.004)}};
for(const r in TIP)SFX['tip_'+r]={id:'tip_'+r,len:.13,sr:32000,lv:-27,pri:0,gap:.06,max:2,late:1,key:r==='bard',f:TIP[r]};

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
  owl:c=>{c.puff(0,2600,1,1.3,.5,'bandpass',420,.5);for(const t of[.12,.5,.88]){c.puff(t,420,1,.3,.9,'bandpass',190,.09);c.puff(t,1500,1.4,.2,.3,'bandpass',600,.07)}c.tone(1.2,392,.16,.4,'sine',.03,370);c.tone(1.42,392,.5,.5,'sine',.05,330,{vib:.012,rate:6})}};
const FALL_S={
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
  herb:[[[1.4,1,c=>{bells(c,[74,79,81,86,81,86],.12,.6,.32);c.puff(0,2600,.9,1.1,.12,'bandpass',5600,.4)}],
      [2.1,1,c=>{for(let i=0,t=0;i<7;i++){c.tone(t,midi(62+[0,2,5,7,12,14,17][i]),.14,.22+.03*i,'sine',.006);t+=.28*.86**i}c.puff(.3,600,1.3,1.08,.25,'bandpass',3600,.95);c.tone(1.4,midi(62),.6,.7,'sine',.002,midi(50));c.puff(1.4,2600,.8,.3,.7,'bandpass',500);bells(c,[74,81,86],.04,.6,.3,'sine',1.42)}]],
    [[1.4,1,c=>{[62,69,74,76,81].forEach((n,i)=>c.tone(i*.09,midi(n),.9,.32,'triangle',.06,0,{vib:.004}));c.puff(0,900,1.2,.6,.2,'bandpass',3200,.3)}],
      [1.1,1,c=>{for(let i=0;i<5;i++)c.puff(i*.05,500+i*120,2.4,.09,.6,'bandpass',900,.02);c.tone(.16,midi(50),.3,.5,'triangle',.01,midi(62));bells(c,[69,74],.13,.6,.35,'sine',.42)}]]],
  bard:[[[1.7,1,c=>{[[0,81],[.22,79],[.44,74],[.72,69]].forEach(([t,n])=>{c.tone(t,midi(n),.95,.4,'sine',.02,0,{vib:.005,rate:4});c.tone(t,midi(n-12),.7,.16,'triangle',.03)})}],
      [2.9,1,c=>{for(let i=0;i<4;i++)[62,69,74,81].forEach((n,j)=>{c.tone(.1+i*.75+j*.09,midi(j===0?62:[67,69,74,79][(i+j)%4]),.42,.34,'triangle',.004)})}]],
    [[1,1,c=>{[74,81,74,86,81,86].forEach((n,i)=>{c.tone(i*.09,midi(n),.16,.4,'triangle',.003);c.puff(i*.09,4800,1.4,.03,.4)});c.tone(.54,midi(86),.4,.3,'triangle',.004)}],
      [1.6,1,c=>{thud(c,0,.5,140,70,.2);thud(c,.16,.6,140,70,.2);for(const[t,L]of[[.34,[62,69,74]],[.6,[67,74,79]],[.86,[69,74,81]]])for(const n of L)c.tone(t,midi(n),t>.8?.7:.24,.25,'triangle',.006);c.puff(.86,3800,.8,.5,.2,'bandpass',7000,.1)}]]]};
for(const r in FORM_SOUND)FORM_SOUND[r].forEach((P,a)=>P.forEach(([len,key,f],b)=>{const id='form_'+r+(a+1)+(b+1);SFX[id]={id,f,len,key,sr:24000,lv:-19,pri:1,gap:.08,max:2,wet:.25,late:1}}));
/* 함께하는 직업의 기술, 궁극기, 변형만 만들어 둬요. 새 직업이 오면 다른 것보다 먼저 */
const jobsBaked=new Set(),bakeLate=(L,i=0)=>L.flatMap(k=>[...Array(SFX[k].n||1).keys()].map(q=>()=>mix1().buf(k+'/'+(i||q)+'/0',bake(SFX[k],0,i||q),SFX[k].sr)));
function bakeJobs(){if(!baking)return;for(const e of fighters())for(const late of[0,1]){const k0=e.r+late;if(!SKILLS[e.r]||jobsBaked.has(k0)||late&&R.d<2)continue;jobsBaked.add(k0);
  const L=late?Object.keys(SFX).filter(k=>k.startsWith('form_'+e.r)):[0,1,2].map(i=>e.r+i).concat('ult_'+e.r);baking.unshift(...bakeLate(L));bakeOn()}
  if(!jobsBaked.has('tip'+me.r)){jobsBaked.add('tip'+me.r);baking.unshift(...bakeLate(['tip_'+me.r]))}bakeOn()}
/* 보스 방 바로 앞에서 등장 소리를, 보스 방에서 퇴장 소리를 만들어 둬요. 지난 것은 비워요 */
const moved=(k,up=0)=>shiftOf(SONGS[k].root+up);
function bakeShow(){if(!baking)return;const boss=R.k==='boss'&&!R.clear,k=boss?mobs.find(q=>MOBS[q.k].boss)?.k:!camp()&&R.d%4===3?bossOf(R.d+1):null,at=k&&(boss?'fall_':'enter_')+k;if(!k||bakeShow.at===at)return;bakeShow.at=at;const m=mix1();
  for(const q of m.bufs.keys())if(/^(enter|fall)_/.test(q)&&!q.includes('_'+k+'/'))m.bufs.delete(q);for(const u of boss?[2,0]:[0]){const i=moved(k,u);baking.push(()=>m.buf(at+'/'+i+'/0',bake(SFX[at],0,i),SFX[at].sr))}bakeOn()}
/* 등불 종소리: 다섯 음. 지금 음악의 조를 따라가요 */
const FIVE={maj:[0,2,4,7,9,12],min:[0,3,5,7,10,12]};
SFX.chime={id:'chime',len:1.3,lv:-24,pri:1,gap:.04,max:4,wet:.5,f(c){c.tone(0,midi(72),1.25,.6,'sine',.01);c.tone(0,midi(72)*2.01,.9,.18,'sine',.008);c.tone(0,midi(72)*5.2,.08,.05,'sine',.002)}};

/* 지금 음악의 으뜸음. 조가 있는 효과음은 라(62)에서 이만큼 옮겨요 */
const keyNow=()=>typeof tune!=='undefined'&&tune?.key||{root:62,mode:'maj'};
const shiftOf=root=>((root-62+5)%12+12)%12-5;
const lenOf=(S,w)=>S.len??w+.3;
/* sound(이름, {v 크기, x 자리, w 예고 시간, off 이미 지난 시간}) */
function sound(k,{v=1,x=null,w=0,off=0,rate=1,t,n}={}){
  if(!soundOn())return false;const S=SFX[k];if(!S)return false;
  let pan=0;if(x!==null){const d=x-me.x,far=Math.abs(d);v*=clamp(1.25-far/1150,0,1);pan=clamp(d/780,-.75,.75)}
  let i=n??(S.n?Math.random()*S.n|0:0);const W=Math.round(w*20)/20;if(S.cue)i=shiftOf(keyNow().root);else if(S.move)i=k[0]==='f'?shiftOf(keyNow().root):moved(k.split('_')[1]); // 퇴장은 지금 울리는 곡의 조로else if(S.key)rate*=2**(shiftOf(keyNow().root)/12);else if(S.n)rate*=.95+Math.random()*.1;
  return mix1().play(k+'/'+i+'/'+W,S,{v,pan,rate,off,t,make:bake(S,W,i)})}
const bake=(S,w=0,i=0)=>sr=>{const c=new Clay(sr,lenOf(S,w),7+(S.cue?0:i)*13+S.id.length*31+S.id.charCodeAt(0));S.f(c,w,i);return c.level(S.lv)};
const sfx=(k,v=1)=>sound(k,{v:Math.min(1.25,v)});
const rung=[]; // 같은 음이 연달아 울리면(회복이 이어질 때) 한 번만
function chime(i,v=1){if(!soundOn()||ac.currentTime-(rung[i]??-9)<.4)return;rung[i]=ac.currentTime;const{root,mode}=keyNow();sound('chime',{v,rate:2**((2+shiftOf(root)+FIVE[mode][clamp(i,0,5)])/12)})}
const hopSound=up=>sound(up?'up':'land');
/* 기술 소리. 친구 것은 작게, 있는 쪽에서 들려요 */
function voice(e,id,v=0,arg=0){const own=e===me,x=own?null:e.x;if(id===4)sound('ult_'+e.r,{v:own?1:.7,x});else{const k='form_'+e.r+id+v;sound(v&&SFX[k]?k:e.r+id,{v:own?1:.45,x,n:id?undefined:e.r==='shade'?clamp((arg|0)-1,0,2):e.r==='stone'?e.rage?2:Math.random()*2|0:undefined})}}

/* 처음 들어오면 틈틈이 하나씩 미리 만들어 둬요. 한꺼번에 만들면 화면이 멈칫해요. 악기 음은 readySongs가 뒤에 이어 넣어요 */
let baking=null,bakeOnT=0;
function bakeOn(){if(bakeOnT)return;const step=()=>{const f=baking.shift();if(!f){bakeOnT=0;return}try{f()}catch{}bakeOnT=setTimeout(step,30)};bakeOnT=setTimeout(step,60)}
function bakeAll(){if(baking)return;const m=mix1();baking=[];for(const S of Object.values(SFX))if(S.len&&!S.late)for(let i=0;i<(S.n||1);i++)baking.push(()=>m.buf(S.id+'/'+i+'/0',bake(S,0,i),S.sr));bakeOn()}

/* 보스 방에 들어서면 그 보스의 예고를 지금 조와 막판 조(온음 위)로 만들어 둬요. 앞 보스의 것은 비워요 */
function bakeBoss(){const m=mix1(),B=mobs.filter(q=>MOBS[q.k].boss);if(!B.length)return;for(const k of m.bufs.keys())if(/^(jump|move|gather)\//.test(k))m.bufs.delete(k);
  const root=SONGS[songNow()].root,L=new Set(B.flatMap(q=>[...MOBS[q.k].acts,q.extra,q.extra2]).filter(k=>ACT[k]).map(k=>warnOf(k)+'/'+Math.round(ACT[k].w*20)/20)),jobs=[0,2].flatMap(u=>[...L].map(v=>{const[k,w]=v.split('/'),i=shiftOf(root+u);return()=>m.buf(k+'/'+i+'/'+w,bake(SFX[k],+w,i),SFX[k].sr)}));
  const step=()=>{const f=jobs.shift();if(!f)return;f();setTimeout(step,30)};step()}

/* ===== 적의 공격 소리 =====
   mobs를 지켜보다가 예고가 시작될 때와 공격이 터질 때 소리를 내요. 멀티에서 늦게 들은 예고는 지난 만큼 건너뛰어요 */
const FOE_WARN={jump:['roots','spikes','charge','roll','swoop'],gather:['nova','eclipse']},
  FOE_HIT={dash:'whoosh',orb:'orb',puff:'gas',dive:'whoosh',lob:'lob',bite:'bite',cleave:'cleave',slam:'thump',roots:'creak',acorn:'lob',call:'call',dust:'spray',swoop:'whoosh',pillar:'beam',charge:'hooves',spikes:'shards',rain:'ash',nova:'nova',roll:'roll',leap:'leap',bounce:'leap',burst:'lob',clouds:'gas',ringshot:'spray',sweep:'sweep',eclipse:'nova'};
/* 큰 공격 앞의 울음: 보스마다 높이가 달라요 */
const FOE_ROAR=['call','nova','charge','roll','eclipse'],ROAR={oldroot:.86,turtle:.76,queen:1.6,king:1.15,stag:1,owl:1.4};
/* 맞는 쪽의 몸 */
const BODY={thorn:'rock',turtle:'rock',oldroot:'wood',nest:'wood',bat:'fur',wolf:'fur',owl:'fur',wisp:'dark',guardian:'dark',ember:'dark',stag:'dark'},bodyOf=m=>'hit_'+(m===G?'rock':m.k?BODY[m.k]||'soft':'wood');
/* 때린 순간: 내 것은 또렷하게, 아군 것은 작게 그쪽에서. 센 한 방에는 묵직한 소리를 얹어요 */
function struck(m,own,big,block){if(!own)return sound(bodyOf(m),{v:.35,x:m.x});if(block)return sound('block');sound(bodyOf(m),{v:big?.8:1});sound('tip_'+me.r);if(big)sound('big')}
/* 작은 적의 예고는 적이 아니라 공격을 따라가요. 같은 소리면 같은 공격이에요 */
const FOE_SMALL={hop:'moss',dash:'thorn',orb:'wisp',puff:'shroom',dive:'bat',lob:'bloom',bite:'wolf',cleave:'guardian',boom:'ember'};
const warnOf=k=>FOE_WARN.jump.includes(k)?'jump':FOE_WARN.gather.includes(k)?'gather':'move';
function foeSounds(){
  if(!me.in||!soundOn())return;const t=now();
  otherSounds(t);
  for(const q of mobs){if((q.broke|0)>(q.rang|0)){q.rang=q.broke;sound('crumble',{x:q.x})}const a=q.act;if(q.dead||!a||Math.abs(q.x-me.x)>1150)continue;const boss=MOBS[q.k].boss,A=ACT[a.k];if(!A)continue;
    if(!a.told){a.told=1;const late=Math.max(0,t-a.t0);if(late<A.w){if(boss&&FOE_ROAR.includes(a.k))sound('roar',{x:q.x,rate:ROAR[q.k]||1});if(!boss)sound('w_'+FOE_SMALL[a.k],{x:q.x,v:q.el?1.2:1});else if(a.k!=='call'){const k=warnOf(a.k);sound(k,{x:k==='gather'?null:lerp(me.x,q.x,.6),w:A.w,off:late})}}}
    if(a.on&&!a.rang){a.rang=1;const k=FOE_HIT[a.k];if(k)sound(k,{x:q.x,v:boss?1:.6})}}}
/* 보스의 틈, 불씨, 둥지, 정예처럼 따로 부르는 곳이 없는 소리 */
const ears={};
function otherSounds(t){
  const s=ears,same=s.ep===R.ep&&!R.clear,go=R.k==='walk'&&!!R.go,cold=!me.down&&chilled(me);
  if(same&&R.k==='walk'&&go!==s.go)sound(go?'ember_go':'ember_stop',{x:R.wx});if(same&&cold&&!s.cold)sound('chill');
  bakeJobs();bakeShow();
  for(const q of coals)if(!q.rang){q.rang=1;if(t-q.t<.6&&Math.abs(q.x-me.x)<600)sound('fuse',{x:q.x,off:Math.max(0,t-q.t)})}
  for(const q of mobs){const boss=MOBS[q.k].boss,x=q.x,near=Math.abs(x-me.x)<1000;
    if(boss){if(q.sayAt&&q.sayAt!==q.sayRang){q.sayRang=q.sayAt;if(near)sound('crack',{x})}
      const low=!q.dead&&q.stun>t&&q.broke>0;if(q.lowWas&&!low&&!q.dead&&near)sound('roar',{x,v:.8,rate:(ROAR[q.k]||1)*1.12});q.lowWas=low}
    if(q.k==='nest'){if(q.anRang===undefined)q.anRang=q.an;if(q.an>q.anRang){q.anRang=q.an;sound('hatch',{x})}if(q.dead&&!q.fell){q.fell=1;if(!R.clear||t-q.dead<.3)sound('nestfall',{x})}}
    if(q.el){if(q.again&&!q.againRang){q.againRang=1;sound('again',{x})}if(q.dead&&!q.fell){q.fell=1;if(isT(q,6)&&!R.clear)sound('split',{x})}}
    if(!q.dead&&q.hit!==q.hitRang){q.hitRang=q.hit;if(t-q.hit<.2&&near&&warded(q))sound('ward',{x})}}
  for(const q of mobs)if(q.dead&&!q.heardDead){q.heardDead=1;const boss=MOBS[q.k].boss,v=t-q.dead<.4&&q.gone;if(v&&boss)sound('fall_'+q.k,{off:Math.max(0,t-q.dead)});else if(v&&q.el&&!R.clear)sound('trophy',{x:q.x});else if(v&&q.k!=='nest')sound(bodyOf(q),{x:q.x,v:.7,rate:.72})}
  if(R.k==='boss'&&s.enter!==R.ep){s.enter=R.ep;const b=mobs.find(q=>MOBS[q.k].boss),late=Math.max(0,t-R.at);if(b&&!R.clear&&late<1){sound('enter_'+b.k,{off:late});soon(1.3-late,()=>{if(!b.dead&&R.k==='boss')sound('roar',{v:1.2,rate:ROAR[b.k]})})}}
  /* 아군이 쓰러지고 일어남. 방을 옮길 때 한꺼번에 일어나는 것은 조용히 */
  for(const e of fighters())if(e!==me){const d=e.down?1:0;if(e.downWas!==undefined&&d!==e.downWas&&!camp()&&s.ep===R.ep&&!R.clear&&t-R.at>1)sound(d?'fallen':'risen',{x:clamp(e.x,me.x-500,me.x+500)});e.downWas=d}
  /* 보호막이 다 막아 줌, 기술이 다시 준비됨 */
  const sh=me.shT>t?me.sh:0;if(sh<s.sh-.5&&me.shT>t&&me.hp>=s.hp)sound('soak');
  for(const i of[1,2]){const c=me.cd[i]>t;if(!c&&s['c'+i]&&!me.down&&!camp())sound('again'+i);s['c'+i]=c}
  Object.assign(s,{ep:R.ep,go,cold,sh,hp:me.hp})}
/* 버튼. 싸울 때 누르는 다섯 개는 기술 소리가 따로 있어요 */
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(b&&!/^(pJ|a\d)$/.test(b.id)&&!b.closest('#cards'))sound('tap')});
new MutationObserver(()=>{if(!$('bless').hidden)sound('cards')}).observe($('bless'),{attributes:true,attributeFilter:['hidden']});
setInterval(foeSounds,30);

/* ===== 숲의 배경 소리 =====
   바닥에 깔리는 바람(6초를 이음새 없이 돌림)과, 이따금 들리는 작은 소리들. 음악이 꺼져 있어도 들리고, 싸울 때는 물러나요.
   bed=[거르는 높이, 바람이 일렁이는 횟수, 크기], bits=[이름, 평균 몇 초마다] */
const AIR={camp:{bed:[420,2,.7],bits:[['cricket',5],['crackle',2.5],['owlet',19]]},z1:{bed:[560,3,1],bits:[['cricket',3.5],['leaf',5],['owlet',14]]},z2:{bed:[300,1,1],bits:[['drip',2.2],['flutter',7],['bubble',6]]},z3:{bed:[210,2,1.25],bits:[['crackle',.9],['groan',12]]}};
const BITS={
  cricket:[.7,c=>{for(let k=0;k<3;k++)c.tone(k*.17,4150,.13,.5,'sine',.02,0,{trem:.95,tr:46})}],
  crackle:[.25,c=>{for(let i=0;i<4;i++)c.puff(c.r()*.2,1600+c.r()*3200,2.5,.018,.3+c.r()*.7)}],
  owlet:[1.5,c=>{c.tone(0,392,.32,.4,'sine',.06,372);c.tone(.46,392,.8,.5,'sine',.09,349,{vib:.012,rate:6})}],
  leaf:[.9,c=>{c.puff(0,2600,.8,.85,.5,'bandpass',4200,.4);c.puff(.25,3800,1,.4,.3,'bandpass',2600,.15)}],
  drip:[.4,c=>{c.tone(0,900,.05,.4,'sine',.002,1500);c.tone(.05,1240,.3,.4,'sine',.003,1900,{glide:.2})}],
  flutter:[.6,c=>{for(let i=0;i<9;i++)c.puff(i*.055,900+i*40,1.4,.05,.5,'bandpass',500,.015)}],
  bubble:[.5,c=>{for(let i=0;i<3;i++)c.tone(i*.11,220+i*70,.12,.5,'sine',.01,400+i*110)}],
  groan:[2.2,c=>{c.tone(0,92,2.1,.5,'triangle',.7,74,{vib:.02,rate:3});c.puff(0,300,1.2,2,.5,'bandpass',180,.8)}]};
const bitOf=k=>sr=>{const c=new Clay(sr,BITS[k][0],k.length*7+k.charCodeAt(0));BITS[k][1](c);return c.level(-33)};
/* 바람: 끝 1초를 처음과 섞어서 이어 붙여요 */
function bedOf(f,swell){return sr=>{const n=sr*6,m=sr,x=new Float32Array(n+m),r=rngOf(f),a=1-Math.exp(-TAU*f/sr),hp=1-Math.exp(-TAU*70/sr);let u=0,v=0,w=0;for(let i=0;i<n+m;i++){u+=(r()*2-1-u)*a;v+=(u-v)*a;w+=(v-w)*hp;x[i]=v-w}
  const d=new Float32Array(n);let e=0;for(let i=0;i<n;i++){const k=i/m;d[i]=(i<m?x[i]*Math.sqrt(k)+x[n+i]*Math.sqrt(1-k):x[i])*(.65+.35*Math.sin(TAU*swell*i/n));e+=d[i]*d[i]}const g=10**(-37/20)/Math.sqrt(e/n);for(let i=0;i<n;i++)d[i]*=g;return d}}
class Air{
  constructor(mix){this.m=mix;this.out=mix.c.createGain();this.out.gain.value=0;this.out.connect(mix.low);this.name=''}
  go(name,t){if(this.name===name)return;this.name=name;const old=this.bed;if(old){old.g.gain.cancelScheduledValues(t);old.g.gain.setTargetAtTime(0,t,.5);old.s.stop(t+4)}this.bed=null;if(!name)return;
    for(const k of this.m.bufs.keys())if(k.startsWith('air/')&&k!=='air/'+name&&!AIR[name].bits.some(b=>k==='air/'+b[0]))this.m.bufs.delete(k); // 지난 곳의 소리는 비워요
    const[f,swell,v]=AIR[name].bed,b=this.m.buf('air/'+name,bedOf(f,swell),16000);this.bed=this.m.start(b,t,{v:0,to:this.out,loop:true});this.bed.g.gain.setTargetAtTime(v,t,.8);this.next=AIR[name].bits.map(([,s])=>t+Math.random()*s)}
  tick(t,level){this.out.gain.setTargetAtTime(level,t,.6);if(!this.name)return;AIR[this.name].bits.forEach(([k,s],i)=>{if(t<this.next[i])return;this.next[i]=t+s*(.4+Math.random()*1.2);this.m.start(this.m.buf('air/'+k,bitOf(k),24000),t+.02,{v:.45+Math.random()*.55,rate:.93+Math.random()*.14,pan:Math.random()*1.6-.8,to:this.out,send:this.m.hallS,wet:.3})})}}
let air=null;
function airTick(t){const on=me.in&&soundOn();if(!on){if(air?.name)air.go('',t);return}air??=new Air(mix1());air.go(camp()||calmRoom()?'camp':'z'+zoneOf(R.d),t);air.tick(t,camp()||calmRoom()||R.clear?1:mood.heat?.35:.8)}
