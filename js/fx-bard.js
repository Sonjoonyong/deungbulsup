/* ===== 노래꾼의 이펙트: 흐르는 오선과 물결 =====
   소리는 끝이 가늘어지는 오선 띠로 흐르고, 음표는 그 위에 몇 개만 얹혀요. 빛깔은 네 가지 목소리(잎, 금, 물, 달)예요 */
const SONGC=HUE.bard,VOICEC=[HUE.hunter,SUNC,HUE.herb,HUE.shade];
/* 기술이 부르는 여러 색을 네 목소리로 모아요. 조각을 색마다 굽지 않으려고요 */
const toneHues={};
const toneHue=c=>toneHues[c]??=(()=>{const[r,G,b]=hex(c.slice(0,7));return b>G&&b>r&&G<205?HUE.shade:b>r+25?HUE.hunter:G>r?HUE.herb:SUNC})();
/* 흐르는 오선: 타원을 따라 도는 띠. 두 끝에서 줄들이 한 점으로 모여요. a0=꼬리의 각도, span=길이, gap=줄 사이 */
const staveArc=(x,y,R,ky,a0,span,gap,c,a,t=0,n=3,w=1.5)=>{if(a<=.02||Math.abs(span)<.15)return;const m=touch?11:15;for(let l=0;l<n;l++){const P=[],k=l-(n-1)/2;for(let i=0;i<=m;i++){const u=i/m,v=a0+span*u,s=Math.sin(Math.PI*u)**.7;P.push([x+Math.cos(v)*(R+k*gap*.35*s),y+Math.sin(v)*R*ky+k*gap*s+Math.sin(u*5+t*3+l*.25)*gap*.55*s])}ribbon(P,u=>.12+w*(k?.85:1.6)*Math.min(1,(1-u)*7)*u**1.1*1.7,c,a*(k?.7:1),.7)}};
/* 띠 위의 한 점 */
const staveAt=(x,y,R,ky,v)=>[x+Math.cos(v)*R,y+Math.sin(v)*R*ky];
/* 떠오르는 음표 하나: 뒤에 가는 빛이 따라와요 */
const noteRise=(x,y,q,c,s,a,i=0)=>{if(q<=0||q>=1)return;const X=x+Math.sin(q*5+i*2)*9,A=a*Math.min(1,q*6)*(1-q)**.7;fxDraw('comet',c,0,X-Math.cos(q*5+i*2)*5,y+16*s,46*s,8*s,.5*A,-1.571+Math.cos(q*5+i*2)*.3,1);g.save();g.translate(X,y);g.rotate(Math.sin(q*5+i*2)*.16);noteAt(0,0,c,s,A,i%2);g.restore()};
/* 숲의 합창에 나오는 정령: 빛으로 된 고깔 쓴 몸, 아래로 갈수록 풀려요 */
const spiritArts={};
const spiritOf=i=>spiritArts[i]??=fxArt(84,120,42,84,q=>{const c=VOICEC[i],L=mix(c,'#ffffff',.45);shine(q,c,0,-32,40,.55);const m=q.createLinearGradient(0,-52,0,24);m.addColorStop(0,'#fffdf4');m.addColorStop(.28,L);m.addColorStop(.6,c+'a0');m.addColorStop(1,c+'00');
  if(i===0)ink(q,'M-19 -44C-18 -62 -7 -66 2 -76C5 -65 18 -61 19 -44C8 -50 -8 -50 -19 -44Z',grad(q,-76,-42,'#fffdf4',c));if(i===1)for(let k=-2;k<3;k++){q.save();q.translate(0,-46);q.rotate(k*.52);ink(q,'M0 0C-7 -9 -6 -20 0 -27C6 -20 7 -9 0 0Z',grad(q,-27,0,'#fffdf4',c+'c0'));q.restore()}
  if(i===2)for(const s of[-1,1])ink(q,`M0 -48C${s*3} -64 ${s*14} -72 ${s*27} -70C${s*25} -57 ${s*13} -49 0 -48Z`,grad(q,-72,-46,'#fffdf4',c));if(i===3)ink(q,'M-27 -42C-24 -66 -8 -70 0 -70C8 -70 24 -66 27 -42C12 -48 -12 -48 -27 -42Z',grad(q,-70,-42,'#fffdf4',c));
  q.globalAlpha=.35;ink(q,'M0 -54C16 -54 21 -42 19 -28C17 -8 7 10 1 34C-6 10 -17 -8 -19 -28C-21 -42 -16 -54 0 -54Z',m);q.globalAlpha=1;ink(q,'M0 -51C12 -51 17 -41 15.500 -29C13 -10 5 4 0 24C-5 4 -13 -10 -15.500 -29C-17 -41 -12 -51 0 -51Z',m);
  q.globalAlpha=.5;const D=fxDeep(c);for(const s of[-1,1])ink(q,`M${s*6.4-2.8} -34Q${s*6.4} -31.400 ${s*6.4+2.8} -34`,null,D,1.300);q.globalAlpha=1});
/* 초승달: 테두리 없이 빛으로만 */
let lullArt0=null;
const lullArt=()=>lullArt0??=fxArt(120,120,60,60,q=>{shine(q,HUE.shade,-4,0,56,.6);const m=q.createLinearGradient(-26,-24,18,26);m.addColorStop(0,'#fffdf4');m.addColorStop(.5,'#fff0c4');m.addColorStop(1,HUE.shade);ink(q,'M11 -31A33 33 0 1 0 31 13A28 28 0 1 1 11 -31Z',m)});
Object.assign(FXJOB,{
  /* 흩어져 오르는 음표 몇 개. 궁극기 때는 넓게 물결치며 흘러요 */
  notes(s,p,o,a,t){const c=toneHue(s.c),T=s.tier|0;if(s.d>1.5&&c===SUNC){const k=Math.min(1,p*5,a*2.2),y=s.y-104-26*Math.sin(p*3);runeAt('bard',c,s.x,s.y+2,200*(.8+.2*k),t*.25,.55*k);for(let i=0;i<4;i++){const u=(.16+i*.22+p*.12)%1;noteAt(s.x+(u-.5)*520,y+Math.sin(u*7.2-(p*3+1)*3.2)*20*Math.sin(Math.PI*u)**.8,i%2?HUE.hunter:c,1.15,k*Math.sin(Math.PI*u),i%2)}}
    const n=s.few?2:s.d>1.5?3:4;for(let i=0;i<n;i++){const h=(i*.618+(s.t0*3.1)%1)%1,q=clamp(p*1.25-i*.09,0,1),d=i%2?1:-1;noteRise(s.x+d*(26+58*h+i*13)*(.55+.6*snap(q)),s.y-44-snap(q)*(48+44*h)-q*18,q,i===2?SUNC:c,.8+.35*h,1,i)}},
  /* 위로의 노래: 오선 두 줄기가 서로 엇갈려 돌며 퍼져요 */
  song(s,p,o,a,t){const e=s.e.down?s:s.e,c=toneHue(s.c),T=s.tier|0,k=Math.min(1,p*7)*fadeOut(p,.45),x=e.x,y=e.y-34,N=s.few?1:T>1?3:2;pool(c,x,ground(clamp(e.x,0,W)),190*(.6+.5*o),.45*k);halo(c,x,y,70,.28*(1-p));
    for(let j=0;j<N;j++){const R=66+j*58+(s.d>2?120:150)*snap(p*.8),d=j%2?-1:1,a0=j*2.2+(calm?0:d*p*(s.d>2?8:4.2)),sp=d*(1.2+2.6*Math.min(1,p*4)),C=j===1?SUNC:c;staveArc(x,y+6-j*9,R,.25,a0,sp,10-j,C,k*(j?.75:.95),p*4);if(!s.few||!j)for(const u of j?[.62]:[.38,.8]){const v=a0+sp*u,[X,Y]=staveAt(x,y+6-j*9,R,.25,v);noteAt(X,Y-3,C,(.95+.3*Math.sin(v))*(u<.5?.8:1.05),k*(Math.sin(v)>-.35?1:.55),j)}}
    if(!s.few)motes(p*2.6,s.t0,{n:7,x,y:y+30,w:170,h:90,c,a:k})},
  /* 응원가: 북소리처럼 땅을 치고, 빛기둥이 물결을 타고 바깥으로 번져요 */
  beat(s,p,o,a){const c=toneHue(s.c),T=s.tier|0,n=s.few?2:4;halo(c,s.x,s.y-30,86*(1-p*.4),.5*(1-p)**2);for(const[dl,k]of s.few?[[0,1]]:[[0,1],[.2,.75]]){const u=clamp((p-dl)*1.45,0,1);if(!u||u>=1)continue;for(const d of[-1,1])for(let i=1;i<=n;i++){const q=i/n,X=clamp(s.x+d*q*292,0,W),h=Math.exp(-(((snap(u*.75)-q*.94)/.25)**2))*k;if(h<.05)continue;const Y=ground(X);fxDraw('shaft',c,0,X,Y-(56+44*h)*(1-q*.3),46,(120+80*h)*(1-q*.3),.95*h,0,1);fxDraw('needle',c,.1,X,Y-1,66*h,9,.9*h,0,1)}
      const D=300*snap(u)*2/.94;fxDraw('wave',c,u,s.x,ground(clamp(s.x,0,W))+1,D,D*.16,.7*k*fadeOut(u,.25),0,1)}
    if(!s.few)for(let i=0;i<3;i++)noteRise(s.x+[-74,18,92][i],s.y-74-snap(p)*[34,58,28][i]-p*14,clamp(p*1.1-i*.06,0,1),i===1?'#a8ecff':c,[1,1.25,.9][i],1,i);if(T>1)sparks(p,s.t0,{n:12,x:s.x,y:s.y-24,r:210,ky:.4,up:40,c})},
  /* 자장가: 달이 기울고 보랏빛 물결이 느리게 번져요 */
  lull(s,p,o,a,t){const e=s.e.down?s:s.e,c=HUE.shade,k=Math.min(1,p*5,a*2.2),R=80+250*o,x=e.x,y=e.y-34,T=s.tier|0;pool(c,x,ground(clamp(e.x,0,W)),R*1.05,.6*k);for(let i=0;i<(s.few?2:4);i++){const v=i*1.7+p*.9;fxDraw('smoke',c,.25+p*.5,x+Math.cos(v)*R*.52,y+12+Math.sin(v)*R*.1,R*(.8+.1*i),R*.32,.26*k,i*.2-.3)}
    staveArc(x,y+4,R*.92,.26,2.6+p*1.6,3.5,9,c,.75*k,p*2,3,1.3);if(T>1)staveArc(x,y-8,R*.66,.26,5.4-p*1.7,-3.1,8,'#a8ecff',.55*k,p*2,3,1.1);for(const[u,i]of s.few?[[.7,0]]:[[.34,0],[.76,1]]){const[X,Y]=staveAt(x,y+4,R*.92,.26,2.6+p*1.6+3.5*u);noteAt(X,Y-4,c,1,k*.9,i)}
    g.save();g.translate(x,y-150-8*Math.sin(p*3));g.rotate(-.16+(calm?0:Math.sin(p*4.5)*.13));const z=(T>1?1.25:1)*(.8+.2*Math.min(1,p*6));g.scale(z,z);fxA(k);put2(lullArt());g.restore();motes(-p*1.4,s.t0,{n:s.few?4:9,x,y:y+14,w:R*.8,h:130,c:'#dccfff',a:k})},
  /* 숲의 합창: 빛 정령들이 반원으로 떠올라 함께 노래하고, 오선 하나가 모두를 이어요 */
  choir(s,p,o,a,t){const e=s.e.down?s:s.e,k=Math.min(1,p*5,(1-p)*4),x=e.x,y=e.y,N=s.few?4:7,T=s.tier|0;for(let j=0;j<4;j++){const X=x-168+j*112+(calm?0:Math.sin(t*.8+j)*14);fxDraw('shaft',VOICEC[j],0,X,y-140,130,310,.22*k,(j-1.5)*-.06,1)}pool(SUNC,x,y,300,.32*k);runeAt('bard',SUNC,x,y+2,190*(.8+.2*k),t*.2,.6*k);
    const R=172*snap(p*2.4),cy=y-24;staveArc(x,cy,R,.92,Math.PI*1.02,Math.PI*.96*Math.min(1,p*5),12,SUNC,.7*k,t*.5,4,1.4);
    for(let i=0;i<N;i++){const u=snap(clamp(p*6-i*.14,0,1)),v=Math.PI*(1.07+.86*i/(N-1)),b=calm?0:Math.sin(t*3.1+i*1.3),X=x+Math.cos(v)*R,Y=cy+Math.sin(v)*R*.92-4*b;if(u<=0)continue;g.save();fxA(.92*u*k);g.translate(X,Y+16);g.rotate(Math.cos(v)*.2+b*.05);const z=.78+.03*b;g.scale(z,z*(1+.04*b));put2(spiritOf(i%4));g.restore();
      const w=((calm?.4:t*.7)+i*.31)%1;if(!(s.few&&i%2))fxDraw('front',VOICEC[i%4],w*.9,X+Math.cos(v)*(30+w*34),Y-14+Math.sin(v)*(30+w*34),16+12*w,34+34*w,.6*k*Math.sin(w*Math.PI),v,1)}
    if(!s.few)for(let i=0;i<3;i++){const q=((calm?.4:t*.33)+i*.34)%1,v=Math.PI*(1.2+.3*i);noteRise(x+Math.cos(v)*(R+40+q*30),cy+Math.sin(v)*(R+30)-q*46,q,VOICEC[(i+1)%4],1.05,k,i)}motes(t,s.t0,{n:s.few?5:12,x,y,w:230,h:230,c:'#fff0c4',a:.8*k})},
  /* 목소리가 옮겨 가요: 빛 한 줄기와 음표 하나 */
  relay(s,p,o,a){const x=s.e.x,y=s.e.y-50,X=s.z.x,Y=s.z.y-50,c=toneHue(s.c||'#7fdcff'),at=u=>[lerp(x,X,u),lerp(y,Y,u)-Math.sin(u*Math.PI)*70],P=[],u=clamp(o*1.1,0,1),v=clamp(u-.42*(1-p*.6),0,1);for(let i=0;i<=8;i++)P.push(at(lerp(v,u,i/8)));if(u>v+.01)ribbon(P,w=>.3+2.6*w,c,Math.min(1,a*2));const[A,B]=at(u);halo(c,A,B,24,.7*Math.min(1,a*2));noteAt(A,B,c,1.05,Math.min(1,a*2),1);if(u>.98)fxDraw('burst',c,p,X,Y,80,72,a,.4,1)},
  /* 노래가 이어지는 동안 몸을 도는 작은 오선. 돌림노래는 갈수록 길어져요 */
  choirup(s,p,o,a,t){const e=s.e;if(e.down)return;const c=s.c?HUE.hunter:HUE.herb,k=Math.min(1,a*6,p*12),r=calm?0:t*2.3,x=e.x,y=e.y-42,sp=s.c?2.9:1.6+3.6*p,R=s.c?50:48+p*20;staveArc(x,y,R,.34,r,sp,s.c?6:6+3*p,c,.8*k,t,3,1.1);const n=s.c?1:1+Math.floor(p*3.2);for(let i=0;i<n;i++){const v=r+sp*(.95-i*.27),[X,Y]=staveAt(x,y,R,.34,v);noteAt(X,Y-2,s.c?c:VOICEC[(i+2)%4],.86+.22*Math.sin(v),k*(Math.sin(v)>-.3?1:.5),i%2)}}});
Object.assign(LAYER,{choir:-1});
Object.assign(FXGLOW,{notes:(s,p)=>s.d>1.5?[s.x,s.y-90,260,SUNC,.24*Math.min(1,p*5,(1-p)*2)]:null,song:(s,p)=>[s.e.x,s.e.y-34,250,toneHue(s.c),.5*Math.min(1,p*8)*(1-p)],beat:(s,p)=>[s.x,s.y-30,270,toneHue(s.c),.6*(1-p)**1.5],lull:(s,p)=>[s.e.x,s.e.y-90,280,HUE.shade,.5*Math.min(1,p*5,(1-p)*2)],choir:(s,p)=>[s.e.x,s.e.y-130,340,'#ffe2a0',.34*Math.min(1,p*5,(1-p)*4)],relay:(s,p)=>[s.z.x,s.z.y-40,120,HUE.hunter,.4*p*(1-p)*4]});
/* 줄을 튕기는 순간: 떨리는 줄과 작은 물결 */
const lutePluck=p=>{const u=snap(p),c=SONGC;fxLit('front',c,p,4+44*u,4,28+8*u,58+48*u,.9*fadeOut(p,.25),0,.45);fxDraw('front',SUNC,clamp(p+.15,0,1),-6+30*u,4,20,40+30*u,.6*(1-p),0,1);for(const Y of[-5,5]){const P=[];for(let i=0;i<=8;i++){const w=i/8;P.push([-22+56*w,Y+Math.sin(w*Math.PI)*Math.sin(p*34+Y)*7*(1-p)])}ribbon(P,1.3,c,.8*(1-p))}halo(c,-4,4,22,.5*(1-p)**2)};
/* 날아가는 음파 */
FXSHOT.note=(s,a,t)=>{const f=s.f<0?-1:1,q=clamp((.6-s.life)/.6,0,1),k=clamp(s.life*7,0,1),c=s.lit?SUNC:SONGC,z=1+.35*q+(s.tier>1?.12:0);g.scale(f,1);fxDraw('comet',c,0,-42,0,120,30*z,.5*k,0,1);fxLit('front',c,.08+q*.4,4,0,34*z,74*z,.95*k);fxDraw('front',SUNC,.2+q*.4,-18,0,26*z,56*z,.7*k,0,1);fxDraw('front',c,.35+q*.4,-36,0,20*z,42*z,.5*k,0,1);g.save();g.rotate(Math.sin(t*14)*.14);noteAt(-6,5,c,.95,k,1);g.restore()};
/* 박자: 다가오는 테가 몸의 테에 닿는 순간이 박자. 앞으로 남은 두 박자까지 보여요 */
FXZONE.tempo=(q,n,a,t)=>{const e=q.e,u=n-q.t0,X=e.x,Y=e.y-38;hoop(X,Y,34,'#f0f4e4',1.7,.85*a);for(let k=Math.min(4,q.n+2);k>q.n;k--){const w=k-u;if(w<-.24||w>1.6)continue;const hit=Math.abs(w)<.24,A=a*(k===q.n+1?1:.42);hoop(X,Y,34+Math.max(0,w)*88,hit?SUNC:HUE.hunter,hit?4.4:2.6,A);if(hit&&k===q.n+1){halo(SUNC,X,Y,62,.5*a);for(const d of[0,1.571,3.142,4.712])fxDraw('needle',SUNC,.1,X+Math.cos(d)*43,Y+Math.sin(d)*43,26,7,.9*a,d,1)}}
  staveArc(X,Y-66,40,.16,3.5,2.4,4,SUNC,.55*a,0,3,.9);for(let i=0;i<4;i++){const on=i<q.n;if(on)halo(SUNC,X-33+i*22,Y-64,15,.55*a);noteAt(X-33+i*22,Y-62,on?SUNC:HUE.hunter,on?1:.8,(on?1:.38)*a,1)}};
/* 모두의 합창: 쌓인 목소리가 빛이 되어 몸을 돌아요. 땅의 테가 남은 때예요 */
FXZONE.voices=(q,n,a,t)=>{const e=q.e,R=88,N=q.n,y0=e.y-70;if(N>1)staveArc(e.x,y0,R,.34,t*.9-.3,Math.min(6,TAU*N/Math.max(6,N)),7,SUNC,.42*a,t*.4,3,1);for(let i=0;i<N;i++){const v=t*.9+i*TAU/Math.max(6,N),S=Math.sin(v),X=e.x+Math.cos(v)*R,Y=y0+S*R*.34,c=VOICEC[i%4],A=a*(S>-.3?1:.55);if(i%3===0)noteAt(X,Y,c,1.05+.22*S,A,i%2);else{fxDraw('comet',c,0,X-Math.cos(v+1.571)*10,Y-Math.sin(v+1.571)*4,40,11+3*S,.85*A,Math.atan2(Math.cos(v)*.34,-S),1);halo(c,X,Y,13+3*S,.85*A)}}
  const left=clamp((q.t0+10-n)/10,0,1),r=R*left+16,y=ground(clamp(e.x,0,W))-2;pool(SUNC,e.x,y,110+N*6,(.25+.03*N)*a);hoop(e.x,y,r,SUNC,2.1,.8*a,1,.14)};
/* 작은 무대: 빛으로 된 원판과 비스듬한 조명. 반지름 182까지가 무대예요 */
let drapeArt0=null;
const drapeArt=()=>drapeArt0??=fxArt(80,216,8,206,q=>{const d='M0 -200C22 -198 44 -196 66 -204C62 -150 40 -118 20 -104C26 -70 24 -34 30 0C20 4 8 4 0 1Z',m=q.createLinearGradient(0,0,66,0);m.addColorStop(0,'#4c3a9c');m.addColorStop(.35,'#7f66d6');m.addColorStop(.6,'#5a47b0');m.addColorStop(1,'#8f78e0');ink(q,d,m);q.save();q.clip(new Path2D(d));for(let i=0;i<7;i++){const x=4+i*9,h=q.createLinearGradient(x,0,x+8,0);h.addColorStop(0,'#1f1450a0');h.addColorStop(.5,'#1f145000');h.addColorStop(.75,'#d9ccff70');h.addColorStop(1,'#d9ccff00');q.fillStyle=h;q.beginPath();q.moveTo(x,-210);q.quadraticCurveTo(x+4-i*1.5,-110,x*.42,6);q.lineTo(x*.42+5,6);q.quadraticCurveTo(x+10-i*1.5,-110,x+9,-210);q.fill()}const v=q.createLinearGradient(0,-204,0,4);v.addColorStop(0,'#fff0c430');v.addColorStop(.5,'#0a1c3a00');v.addColorStop(1,'#0a1c3a70');q.fillStyle=v;q.fillRect(-4,-210,90,220);q.restore();shine(q,SUNC,20,-103,16,.7);for(const[w,k]of[[5,.18],[1.6,.95]]){q.globalAlpha=k;ink(q,'M66 -204C62 -150 40 -118 20 -104C26 -70 24 -34 30 0',null,'#ffe2a0',w);ink(q,'M2 -106Q12 -98 21 -104',null,'#ffe2a0',w*1.5)}q.globalAlpha=1});
FXZONE.stage=(q,n,a,t)=>{const x=q.x,y=q.y,c=SUNC,E=q.evo,f=clamp(1-(n-(q.flare||-9))/1.6,0,1);fxA(.5*a);oval(g,x,y-1,182,13,'#3b2f78');pool(c,x,y-2,200,(.75+.12*Math.sin(t*3)+.5*f)*a);runeAt('bard',c,x,y-2,178,t*.15,.6*a,.072);hoop(x,y-2,182,c,2,.9*a,1,.075);
  for(const s of[-1,1])for(let j=0;j<(E?2:1);j++){const A=s*(.36+j*.2+.05*Math.sin(t*.9+j+s));fxDraw('shaft',j?HUE.shade:c,0,x+s*(64+j*26)*1.02,y-112,120,232,(.34+.3*f)*a*(j?.8:1),A*-1,1)}
  if(E){for(const s of[-1,1]){g.save();g.translate(x+s*182,y+2);g.scale(-s,1);fxA(.88*a);put2(drapeArt());g.restore()}for(let i=0;i<3;i++){const X=x-117+i*117,P=[];for(let j=0;j<=6;j++)P.push([X-58.5+j*19.5,y-199+Math.sin(j/6*Math.PI)*24]);ribbon(P,w=>1.4+3.4*Math.sin(Math.PI*w),HUE.shade,.8*a);ribbon(P.map(([A,B])=>[A,B+3]),1.4,c,.9*a);if(i<2)halo(c,X+58.5,y-199,15,.8*a)}}
  motes(t*.9,x,{n:9,x,y:y-4,w:160,h:120,c,a});if(f>0){const p=1-f;halo(c,x,y-60,190,.45*f*f);fxDraw('burst',c,p,x,y-60,330,270,fadeOut(p,.1),.3,1);sparks(p,x,{n:18,x,y:y-30,r:220,a0:-2.9,a1:-.24,up:70,g:60,c,s:1.2});for(let i=0;i<3;i++)noteRise(x+[-96,6,104][i],y-70-snap(p)*[70,110,60][i],clamp(p*1.05-i*.05,0,1),VOICEC[(i+1)%4],1.25,1,i)}};FXZONE.stage.whole=1;
Object.assign(FXZLIT,{tempo:(q,n,a)=>[q.e.x,q.e.y-38,130,SUNC,.4*a],voices:(q,n,a)=>[q.e.x,q.e.y-60,150+q.n*7,SUNC,(.35+.02*q.n)*a],stage:(q,n,a)=>[q.x,q.y-36,260,SUNC,.6*a]});
FXHIT.bard=(p,z,a,j,d)=>{fxDraw('burst',SONGC,p,0,0,98*z,92*z,.9*a,j);for(const k of[0,1])for(const s of[-1,1])fxDraw('front',k?SUNC:SONGC,clamp(p+k*.12,0,1),s*(12+(34-k*13)*snap(p))*z,0,18*z,(50-k*14)*z,(.75-k*.2)*a,s>0?0:Math.PI);noteAt(d*-16*z,-18*z-26*z*p,SUNC,.7*z+.15,a,1)};
