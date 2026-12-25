/* ===== 대검의 이펙트: 밤을 가르는 새벽 =====
   칼이 지나간 자리는 짙은 남빛으로 갈라지고, 앞날에는 찬 강철빛, 그 끝에 새벽 금빛이 가늘게 남아요.
   굵기는 넓게, 가짓수는 적게: 한 번에 자국 하나가 또렷해야 무거워 보여요. 그림의 크기는 판정과 같아요. */
const STEELC='#bcd4ff',NIGHTC='#4a63b8';
Object.assign(HUE,{sword:STEELC});BLOW.sword='#cfe0ff';MARK3.sword=SUNC;
RUNES.sword=q=>{rune1(q,ringPath(108));rune1(q,ringPath(60),.6);for(let i=0;i<16;i++){q.save();q.rotate(i*TAU/16);rune1(q,i%2?'M0 -70L0 -84':'M-5 -68L0 -104L5 -68',i%2?.6:1);q.restore()}};
/* 크게 휘두른 자국. R=칼끝이 닿는 거리, r0→r1=도는 각도, k=눌린 정도 */
const heavySweep=(p,R,r0,r1,{a=1,gold=1,fat=1,fast=1.7}={})=>{const u=1-(1-Math.min(1,p*fast))**3,rot=lerp(r0,r1,u),D=R*2/.93,f=fadeOut(p,.38);
  fxDraw('sweep',NIGHTC,clamp(p*.9-.06,0,1),0,0,D*1.03,D*1.03,.85*a*f,rot-.34);fxDraw('sweep',STEELC,p*.92,0,0,D,D,a*f,rot);if(fat>1)fxDraw('sweep',STEELC,clamp(p+.12,0,1),0,0,D*.84,D*.84,.55*a*f,rot-.16);
  if(gold)fxDraw('sweep',SUNC,clamp(p+.06,0,1),0,0,D*1.005,D*1.005,.62*gold*a*(1-p)**1.2,rot+.03,1);return rot};
const bladeAt=(s,p)=>{const e=s.e,f=s.f,k=s.kind;if(fxDim<1&&k<4)fxDim*=FXPAL;
  if(k===3||k===5){const x=k===3?92:112,w=k===3?56:92;pool(SUNC,e.x+f*x,floorAt(e.x+f*x,e.y),w*1.5,.5*(1-p));dust(p,s.t0,{n:k===3?5:8,x:e.x+f*x,y:e.y,w,h:k===3?18:34,r:k===3?18:26,a:.5})}
  g.translate(e.x+f*8,e.y-44);g.scale(f,1);
  if(k===1){heavySweep(p,120,-1.55,.42);sparks(p,s.t0,{n:4,x:84,y:44,r:62,a0:.2,a1:1.7,c:STEELC,s:.9})}
  else if(k===2){g.translate(0,-14);g.scale(1,-.8);heavySweep(p,120,-1.35,.5);sparks(p,s.t0,{n:4,x:70,y:60,r:58,a0:.6,a1:2,c:STEELC,s:.9})}
  else if(k===3){heavySweep(p,132,-2.15,.12,{fat:2,fast:2.1});fxDraw('burst',SUNC,p,86,38,118,84,.75*fadeOut(p,.12),.3,1);sparks(p*1.1,s.t0,{n:9,x:88,y:36,r:84,a0:-2.6,a1:-.4,up:14,g:50,c:SUNC})}
  else if(k===4||k===5||k===7){const R=k===5?182:k===7?178:150;
    if(k===7){g.save();g.scale(1,.62);for(const v of[0,Math.PI])heavySweep(p,R,-1.2+v,1.1+v,{gold:1.2,fat:2,a:v?.75:1});g.restore();fxDraw('burst',SUNC,p,34,0,170,150,.9*fadeOut(p,.15),.2,1);sparks(p,s.t0,{n:14,x:20,r:150,c:SUNC,s:1.2});return}
    g.save();g.scale(1,.86);heavySweep(p,R,-1.9,.35,{gold:1.25,fat:2,fast:1.9});if(k===5)heavySweep(clamp(p-.07,0,1),R*.74,-1.7,.5,{gold:.5,a:.7*(p>.07)});g.restore();
    fxDraw('needle',SUNC,p,R*.55,14,R*1.15,k===5?16:10,.85*fadeOut(p,.25),.32,1);halo(SUNC,R*.7,20,60,.5*(1-p)**2);sparks(p,s.t0,{n:k===5?14:8,x:R*.6,y:16,r:R*.6,a0:-1.1,a1:1.2,c:SUNC,s:1.15})}
  else if(k===6){heavySweep(p,132,-1.3,.55,{gold:1.1,fat:2});if(s.back){g.scale(1,-1);heavySweep(p,120,-1.3,.55,{a:s.back>1?.9:.5})}sparks(p,s.t0,{n:8,x:70,y:0,r:92,a0:-.7,a1:.7,c:SUNC})}};
/* 하늘에서 내려오는 빛의 검: 가운데가 (0,0)인 칼끝, 위로 420 */
const skyBlade=fxArt(190,470,95,450,q=>{
  const m=q.createLinearGradient(0,-300,0,0);m.addColorStop(0,'#cfe0ff');m.addColorStop(.5,'#ffffff');m.addColorStop(1,'#ffe9b8');
  shine(q,'#bcd4ff',0,-190,92,.4);shine(q,'#ffd98a',0,-70,84,.45);
  ink(q,'M0 0L-24 -46L-21 -300L21 -300L24 -46Z',m);ink(q,'M0 0L-24 -46L-21 -300L0 -300Z','#8fb0ec66');ink(q,'M0 -26L-4 -60L-3 -288L3 -288L4 -60Z','#6f8fd890');ink(q,'M20 -296L22.500 -47L2 -6',null,'#fffdf4',2);
  /* 가로대: 위에서 빛을 받는 날개 두 장, 가운데의 해, 가죽을 감은 손잡이 */
  const d=q.createLinearGradient(0,-342,0,-292);d.addColorStop(0,'#fffbe8');d.addColorStop(.45,'#ffdf94');d.addColorStop(1,'#c98a35');
  const h=q.createLinearGradient(-6,0,6,0);h.addColorStop(0,'#3e4f86');h.addColorStop(.4,'#8c9fd6');h.addColorStop(1,'#34416f');
  shine(q,'#ffe2a0',0,-316,86,.5);
  ink(q,'M-5 -322L-4.500 -396L4.500 -396L5 -322Z',h);for(let i=0;i<5;i++)ink(q,`M-5 ${-335-i*13}Q0 ${-335-i*13} 5 ${-341-i*13}`,null,'#f0dcaa',1.6);
  for(const v of[-1,1]){ink(q,`M${v*8} -324C${v*26} -324 ${v*54} -325 ${v*84} -331C${v*76} -316 ${v*48} -304 ${v*18} -299L${v*8} -300Z`,d);ink(q,`M${v*14} -306C${v*40} -309 ${v*60} -316 ${v*76} -325`,null,'#a86c2699',1.4);ink(q,`M${v*10} -322.500C${v*30} -322.500 ${v*54} -324 ${v*80} -329`,null,'#fffdf0',1.6)}
  oval(q,0,-312,14,14,d);oval(q,0,-312,8.500,8.500,'#fffdf4');shine(q,'#ffffff',0,-312,20,.8);oval(q,0,-403,8,8,d);oval(q,-2,-405.500,3,2.600,'#fffdf4')});
/* 빛의 검 한 자루. u=떨어진 정도(1이면 꽂힘), a=진하기 */
const skyAt=(x,y,z,u,a,t=0)=>{const Y=y-(1-u)**1.6*760*z+ (u>=1?10*z:0);if(u<1){fxDraw('comet',STEELC,0,x,Y-250*z,620*z,130*z,.55*a,1.571);fxDraw('comet',SUNC,0,x,Y-230*z,520*z,54*z,.6*a,1.571,1)}
  g.save();g.translate(x,Y);g.scale(z,z);fxA(a);put2(skyBlade);g.globalCompositeOperation='lighter';fxA(a*(.22+.12*Math.sin(t*4)));put2(skyBlade);g.restore()};
Object.assign(FXJOB,{
  blade:(s,p)=>bladeAt(s,p),
  /* 파고든 길: 땅에 붙은 남빛 자취와 곧은 강철빛 한 줄 */
  rush(s,p,o,a,t){if(t-s.t0<s.s+.03)s.X=s.e.x;const L=Math.abs(s.X-s.x),f=s.X<s.x?-1:1;if(L<8)return;const k=fadeOut(p,.4);g.translate(s.x,s.y);g.scale(f,1);
    fxDraw('wisp',NIGHTC,p*.85,L*.5,-26,L+90,86,.85*k);fxDraw('needle',NIGHTC,clamp(p-.08,0,1),L*.5+10,-34,(L+110)*1.06,46,.8*k,-.03);fxDraw('needle',STEELC,p,L*.5+14,-36,L+120,26,k,-.03);fxDraw('needle',SUNC,p,L*.5+20,-37,L+90,9,.95*k,-.03,1);
    sparks(p,s.t0,{n:8,x:L*.75,y:-30,r:L*.45+30,a0:-.3,a1:.35,c:STEELC})},
  /* 칼을 세운 자세: 칼날에 빛이 맺히고, 남은 때가 가는 고리로 줄어요 */
  stance(s,p,o,a,t){const e=s.e;if(e.down)return;const k=Math.min(1,p*9,(1-p)*7),x=e.x+e.f*17,y=e.y-92;halo(STEELC,x,y,74,.42*k);fxDraw('needle',STEELC,.05,x,y,138,18,.8*k,1.571,1);fxDraw('shell',STEELC,0,e.x+e.f*8,e.y-42,104,122,.4*k);hoop(e.x,e.y-42,58,SUNC,1.6,.8*k,1-p)},
  /* 버티는 자세: 발밑의 문양과 얇은 빛 */
  brace(s,p,o,a,t){const e=s.e;if(e.down||(mineIs(e)&&!((e.brace||0)>now())))return;const k=Math.min(1,p*10,(1-p)*8),n=s.big&&mineIs(e)?e.temper||0:0,Y=floorAt(e.x,e.y);runeAt('sword',SUNC,e.x,Y+1,78,t*.4,.6*k);pool(SUNC,e.x,Y,96,.4*k);fxDraw('shell',n?SUNC:STEELC,0,e.x,e.y-42,100,118,(.32+.1*n)*k);
    for(let i=0;i<n;i++){const v=-1.571+(i-(n-1)/2)*.42;fxDraw('needle',SUNC,.05,e.x+Math.cos(v)*62,e.y-46+Math.sin(v)*62,34,8,.95*k,v,1)}},
  /* 가득 모인 순간 */
  brim(s,p,o,a){const e=s.e,x=e.x-e.f*34,y=e.y-84;fxDraw('burst',SUNC,p,x,y,120*(.6+.4*snap(p)),108*(.6+.4*snap(p)),.95*fadeOut(p,.15),.3,1);fxDraw('needle',SUNC,p,x,y,190*snap(p),9,.8*fadeOut(p,.2),-.8,1);halo(SUNC,x,y,60,.7*(1-p)**2)},
  /* 돌려 베기 한 바퀴 */
  whirl(s,p){const e=s.e,b=s.i*.9+snap(p)*4.2,k=s.i%2?1:-1;g.translate(e.x,e.y-40);g.scale(k,.4);const D=s.r*2/.93;fxDraw('sweep',NIGHTC,clamp(p*.8+.2,0,1),0,0,D,D,.7*fadeOut(p,.3),b-.9);heavySweep(p,s.r*(s.big?1.1:1),b-1.2,b+.6,{gold:s.big?1.4:.9,fat:s.big?2:1});sparks(p,s.t0,{n:s.big?10:4,x:Math.cos(b+1)*s.r,y:Math.sin(b+1)*s.r,r:60,c:SUNC})},
  sky(s,p,o,a,t){const T=p*s.d,x=s.x,y=s.y,z=s.z,u=clamp(1-(s.at-T)/.2,0,1),pre=clamp(T/(s.at*.7),0,1),out=clamp((s.d-T)/.35,0,1);
    if(T<s.at){runeAt('sword',SUNC,x,y+1,150*z*(.5+.5*pre),t*.5,.9*pre);pool(SUNC,x,y,170*z,.5*pre);fxDraw('shaft',SUNC,0,x,y-230*z,(150-70*pre)*z,480*z,.5*pre,0,1)}
    if(u>0){const h=(T-s.at)/(s.d-s.at);if(T>=s.at){const q=clamp((T-s.at)/.45,0,1);runeAt('sword',SUNC,x,y+1,210*z,t*.5,.9*out);pool(SUNC,x,y,250*z,.7*out);if(q<1){fxDraw('wave',SUNC,q,x,y,460*z*snap(q),80*z*snap(q),.95*(1-q),0,1);fxDraw('burst',SUNC,q,x,y-30*z,330*z,240*z,.9*fadeOut(q,.2),.4,1);dust(q,s.t0,{n:9,x,y,w:180*z,h:44*z,r:36*z,a:.55});crags(q,.45,s.t0,{n:8,x,y:y-6,vx:210*z,vy:300*z,s:.7,w:60*z})}
        halo(SUNC,x,y-130*z,170*z,.35*out);motes(h*4,s.t0,{n:10,x,y,w:80*z,h:320*z,c:SUNC,a:out})}
      skyAt(x,y,z,u,out*Math.min(1,u*3),t)}}});
Object.assign(FXGLOW,{blade:(s,p)=>s.kind>2?[s.e.x+s.f*70,s.e.y-40,s.kind>3?230:170,s.kind>3?SUNC:STEELC,.5*(1-p)]:null,rush:(s,p)=>[s.X,s.y-34,150,STEELC,.45*(1-p)],brim:(s,p)=>[s.e.x,s.e.y-70,170,SUNC,.7*(1-p)],whirl:(s,p)=>[s.e.x,s.e.y-36,s.r*1.2,STEELC,.4*(1-p)],
  sky:(s,p)=>{const T=p*s.d;return[s.x,s.y-(T<s.at?90:200)*s.z,(T<s.at?200:520)*s.z,SUNC,T<s.at?.4*T/s.at:.8*clamp((s.d-T)*2,0,1)]}});
LAYER.sky=0;LAYER.brace=0;
/* 날아가는 검기: 앞이 또렷한 초승달. 판정은 s.r */
FXSHOT.edge=(s,a,t)=>{const f=s.vx<0?-1:1,H=s.r*2.5,k=Math.min(1,(now()-s.t0)*9),o=clamp(s.life*7,0,1)*k;g.scale(f,1);halo(STEELC,-6,0,s.r*1.3,.4*o);fxDraw('comet',NIGHTC,0,-s.r*1.2,0,s.r*3.4,s.r*1.5,.6*o);fxDraw('front',NIGHTC,.15,-10,0,H*.62,H*1.06,.85*o);fxDraw('front',STEELC,.02,0,0,H*.6,H,o);fxDraw('front',SUNC,.1,5,0,H*.52,H*.92,.6*o,0,1)};
/* 꽂혀서 머무는 검 */
FXZONE.dawn=(q,n,a,t)=>{pool(SUNC,q.x,q.y,q.r*1.1,.45*a);runeAt('sword',SUNC,q.x,q.y+1,q.r,t*.18,.7*a);fxDraw('shaft',SUNC,0,q.x,q.y-190,190,400,.34*a,0,1);skyAt(q.x,q.y,1,1,a,t);motes(t*.5,1,{n:12,x:q.x,y:q.y,w:q.r*.8,h:170,c:SUNC,a:.8*a})};FXZONE.dawn.whole=1;
FXZLIT.dawn=(q,n,a)=>[q.x,q.y-90,360,SUNC,.75*a];
/* 맞은 자리: 굵은 한 줄과 금빛 부스러기 */
FXHIT.sword=(p,z,a,j,d)=>{const v=-.6*d;fxDraw('needle',NIGHTC,clamp(p-.1,0,1),0,1,168*z,34*z,.8*a,v);fxDraw('needle',STEELC,p,0,0,160*z,20*z,a,v);fxDraw('needle',SUNC,p,0,0,140*z,8*z,.8*a,v,1);fxDraw('burst',STEELC,p,0,0,90*z,78*z,.5*fadeOut(p,.1),j,1);sparks(p,j,{n:6,r:78*z,c:SUNC})};
