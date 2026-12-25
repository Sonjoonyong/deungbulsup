/* ===== 스킬 이펙트: 여섯 직업이 함께 쓰는 것 =====
   도구는 art-fx.js. 직업마다 모양의 말이 달라요: 수호자는 곧은 빛유리, 바위지기는 솟는 돌과 먼지, 사냥꾼은 바늘과 바람,
   달그림자는 초승달과 먹빛 자취, 약초꾼은 자라는 덩굴과 꽃가루, 노래꾼은 흐르는 오선과 물결.
   s.tier: 0 처음, 1 변형, 2 진화, 3 궁극기. 자랄수록 결과 빛이 한 겹씩 늘어요.
   그림의 크기는 판정(s.r)과 같아요. 붉은색과 분홍은 적의 색이라 쓰지 않아요. */
const HUE={guard:'#8fdcff',stone:'#ffc466',hunter:'#a8ecff',shade:'#b48cff',herb:'#a6e88a',bard:'#ffd98a'},SUNC='#ffd98a';
const lowAt=s=>Math.abs(floorAt(s.x,s.y)-s.y)<26;
/* 악보 위의 음표 하나. 테두리 없이 빛으로만 그려요 */
const noteArts={};
const noteOf=(c,k)=>noteArts[c+k]??=fxArt(44,60,18,44,q=>{shine(q,c,0,-2,17,.55);q.lineCap='round';const m=grad(q,-36,8,'#fffdf4',c);ink(q,'M5.4 -1.500C6 -12 6.200 -22 5.600 -33L7.800 -33.500C8.400 -22 8 -11 7.200 0Z',m);if(k)ink(q,'M6 -33.500C9 -27 16 -25 16.500 -14C13 -20 9 -20 7 -23Z',m);q.save();q.rotate(-.42);oval(q,0,0,7.4,5.1,c);oval(q,-1.2,-1,4.6,2.7,'#fffdf4');q.restore()});
const noteAt=(x,y,c,s=1,a=1,k=1)=>{if(a<=.02)return;g.save();fxA(a);g.translate(x,y);g.scale(s,s);put2(noteOf(c,k));g.restore()};
/* 나뭇잎과 꽃잎: 뿌리가 (0,0), 오른쪽으로 32 */
const leafArt=[['#dcffb0','#79cf74','#2f7f5c'],['#f2ffd0','#a6e88a','#4a9a62'],['#fff6d0','#e8d98a','#a89a4a']].map(([a,b,c])=>fxArt(40,24,3,12,q=>{const m=q.createLinearGradient(0,-8,30,8);m.addColorStop(0,c);m.addColorStop(.55,b);m.addColorStop(1,a);ink(q,'M0 0C7 -10 21 -10 33 0C21 9 8 9 0 0Z',m);ink(q,'M1 0C11 -2 21 -2 31 0C21 1 11 .800 1 0Z','#ffffff90')}));
const leafAt=(x,y,rot,s,i=0,a=1,fy=1)=>{if(s<=.02)return;g.save();fxA(a);g.translate(x,y);g.rotate(rot);g.scale(s,s*fy);put2(leafArt[i%3]);g.restore()};
/* 흩날리는 잎: 때(p)만 알면 돼요 */
const leavesFly=(p,seed,{n=8,x=0,y=0,r=90,ky=.8,up=30,s=.7,a=1}={})=>{n=fxN(n);for(let i=0;i<n;i++){const h=(i*.618+seed*.31)%1,A=i/n*TAU+h,o=1-(1-Math.min(1,p*(1.1+h*.3)))**2.6,R=r*(.35+.65*h)*o;leafAt(x+Math.cos(A)*R+Math.sin(p*5+i)*7,y+Math.sin(A)*R*ky-up*p+26*p*p,A+p*(3+h*4)*(i%2?1:-1),s*(.65+.5*h),i,a*(1-p)**.7*Math.min(1,p*9),Math.cos(p*7+i*2))}};
/* 땅에 깔리는 문양: 직업마다 하나. 가늘게, 빛이 번지게 */
const RUNES={guard:q=>{for(const r of[108,70])rune1(q,hexPath(r));rune1(q,hexPath(108,.5236),.5);for(let i=0;i<6;i++){q.save();q.rotate(i*TAU/6);rune1(q,'M0 -70L9 -86L0 -104L-9 -86Z');q.restore()}},
  stone:q=>{rune1(q,ringPath(108));for(let i=0;i<8;i++){q.save();q.rotate(i*TAU/8);rune1(q,'M-26 -98L-17 -78L17 -78L26 -98M-9 -78L-6 -60L6 -60L9 -78');q.restore()}rune1(q,ringPath(52),.6)},
  hunter:q=>{rune1(q,ringPath(108));rune1(q,ringPath(100),.4);for(let i=0;i<8;i++){q.save();q.rotate(i*TAU/8);rune1(q,i%2?'M0 -88L4 -58L0 -46L-4 -58Z':'M0 -116L7 -52L0 -26L-7 -52Z',i%2?.7:1);q.restore()}},
  shade:q=>{rune1(q,ringPath(108));for(let i=0;i<8;i++){q.save();q.rotate(i*TAU/8);const k=Math.cos(i*TAU/8);rune1(q,`M0 -96A11 11 0 1 1 0 -74A${11+30*Math.abs(k)} ${11+30*Math.abs(k)} 0 0 ${k>0?0:1} 0 -96Z`);q.restore()}rune1(q,ringPath(62),.6)},
  herb:q=>{rune1(q,ringPath(94),.7);for(let i=0;i<12;i++){q.save();q.rotate(i*TAU/12);rune1(q,'M0 -94C12 -99 18 -108 14 -118C4 -114 -1 -104 0 -94M0 -94C-7 -88 -8 -80 -3 -74',i%2?.6:1);q.restore()}rune1(q,ringPath(56),.5)},
  bard:q=>{for(const r of[108,101,94])rune1(q,ringPath(r),r===101?.45:.9);for(let i=0;i<6;i++){q.save();q.rotate(i*TAU/6);rune1(q,'M-34 -62Q-17 -84 0 -62T34 -62');q.restore()}rune1(q,ringPath(40),.6)}};
const hexPath=(r,o=0)=>'M'+[0,1,2,3,4,5].map(i=>(Math.cos(i*TAU/6+o)*r).toFixed(1)+' '+(Math.sin(i*TAU/6+o)*r).toFixed(1)).join('L')+'Z',ringPath=r=>`M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0Z`;
function rune1(q,d,a=1){const p=new Path2D(d);for(const[w,k]of[[9,.1],[4.5,.22],[1.7,.95]]){q.globalAlpha=a*k;q.lineWidth=w;q.stroke(p)}q.globalAlpha=1}
const runeArt={};
const runeOf=(r,c)=>runeArt[r+c]??=fxArt(250,250,125,125,q=>{q.strokeStyle=c;RUNES[r](q)});
/* 땅에 눕힌 문양. R=반지름 */
const runeAt=(r,c,x,y,R,rot,a,ky=.17)=>{if(a<=.02||fxLean>1&&fxDim<1)return;g.save();fxA(a);g.globalCompositeOperation='lighter';g.translate(x,y);g.scale(R/110,R/110*ky);g.rotate(calm?0:rot);put2(runeOf(r,c));g.restore()};
/* 돌판: 다른 돌 그림처럼 붓 자국과 그늘을 입혀요 */
const slabArt=['M-19 4L-23 -42L-12 -84L3 -108L15 -78L21 -36L17 4Z','M-23 4L-20 -36L-25 -62L-6 -98L10 -86L23 -44L20 4Z','M-15 4L-21 -54L-3 -112L10 -92L19 -50L15 4Z'].map((d,i)=>art2(64,126,32,118,q=>{ink(q,d,grad(q,-112,4,'#cdbb97','#97836a','#544941','#2d2a2e'),'#1b1a20',2);q.save();q.clip(new Path2D(d));ink(q,['M3 -108L-3 -56L-9 4H-30V-110Z','M-6 -98L-2 -50L-8 4H-34V-104Z','M-3 -112L-5 -52L-7 4H-30V-114Z'][i],'#f3e3b83a');ink(q,['M3 -108L-3 -56L-9 4M-3 -56L20 -42M-3 -40L-22 -22','M-6 -98L-2 -50L-8 4M-2 -50L22 -58M-4 -30L18 -14','M-3 -112L-5 -52L-7 4M-5 -52L18 -66M-6 -26L-20 -34'][i],null,'#2b262a',2.4);q.restore()},{gray:.18,lit:'#ffe7b0'}));
const cragArt=[0,1,2].map(i=>art2(30,30,15,15,q=>ink(q,['M-10 5L-7 -7L4 -10L11 1L3 10Z','M-9 -4L1 -11L10 -3L6 8L-6 9Z','M-11 1L-3 -9L9 -6L8 6L-3 9Z'][i],grad(q,-10,10,'#c9b792','#6b5d50'),'#1b1a20',1.6),{gray:.18,lit:'#ffe7b0'}));
const cragAt=(x,y,rot,s,i,a=1)=>{g.save();fxA(a);g.translate(x,y);g.rotate(rot);g.scale(s,s);put2(cragArt[i%3]);g.restore()};
/* 튀는 돌 조각 */
const crags=(p,d,seed,{n=8,x=0,y=0,vx=170,vy=290,s=.7,w=0}={})=>{if(calm)return;n=fxN(n);const T=p*d;for(let i=0;i<n;i++){const h=(i*.618+seed*.29)%1,j=(i*.391+seed*.53)%1,u=n>1?i/(n-1)*2-1:0,X=x+u*w+(u*.8+(j-.5)*.5)*vx*T*(.6+h),Y=y-vy*(.5+.6*h)*T+620*T*T;if(Y>y+6)continue;cragAt(X,Y,T*(8+7*j)*(i%2?1:-1)+i,s*(.5+.75*j),i,1-p**3)}};
/* 먼지: 땅을 따라 옆으로 구르며 피어올라요 */
const DUST='#cbb894';
const dust=(p,seed,{n=7,x=0,y=0,w=120,h=30,r=30,a=.6,c=DUST}={})=>{if(p<=0||p>=1)return;n=fxN(n);for(let i=0;i<n;i++){const j=(i*.618+seed*.23)%1,u=n>1?i/(n-1)*2-1:0,o=1-(1-p)**2.4,X=x+u*w*(.45+.7*o)+(j-.5)*20,Y=ground(clamp(X,0,W));fxDraw('smoke',c,p*.96,X,Math.min(y+8,Y)-6-o*h*(.5+j)-r*.2,r*(1.5+1.5*o)*(.7+.6*j),r*(1.3+1.2*o)*(.7+.6*j),a*(1-p*p),j*6+p*(i%2?.8:-.8))}};
/* 갈라진 땅의 빛: 가운데서 바깥으로 달려가요 */
const seam=(x,R,p,c,a,seed=0,w=5,on=0,y=0)=>{const L=Math.min(1,p*6);for(const d of[-1,1]){const P=[],R1=on?Math.min(R,Math.max(8,d<0?x-on[0]:on[1]-x)):R;for(let i=0;i<=9;i++){const X=x+d*R1*L*i/9;P.push([X,(on?y:ground(clamp(X,0,W)))+1+(i%2?3.2:-2.2)*(((i*.618+seed)%1)+.4)])}ribbon(P,u=>w*(1-u)**.8*(.55+.45*a)+.3,c,a)}};

Object.assign(FXJOB,{
  /* 퍼지는 물결: 땅을 친 것은 땅에 붙어, 몸에서 나온 것은 둥글게. 얇게 한 겹만 */
ring(s,p){const R=s.r*snap(p*1.1),flat=s.r>150,k=clamp(s.w/9,.45,1.1)*(s.r>330?.8:1)*(lowAt(s)?1:.75),D=R*2/.94;
    if(flat){const y=floorAt(s.x,s.y)+1;fxDraw('wave',s.c,p,s.x,y,D,D*.17,.95*k*fadeOut(p,.2),0,1);pool(s.c,s.x,y,R*.9,.32*k*(1-p));sparks(p,s.t0*7,{n:s.r/28,x:s.x,y,r:R*1.02,ky:.1,up:26,c:s.c,s:.8,a:.9*k})}
    else{for(let i=0;i<3;i++)fxDraw('sweep',s.c,clamp(.12+p,0,1),s.x,s.y,D,D*.86,.5*k*fadeOut(p,.12),i*2.094+s.t0%6+p*1.4,1);halo(s.c,s.x,s.y,R*.9,.22*k*(1-p));sparks(p,s.t0*7,{n:6,x:s.x,y:s.y,r:s.r*.9,ky:.8,c:s.c,s:.7,a:.7*k})}},
  /* 힘이 한꺼번에 터지는 순간 */
  nova2(s,p,o,a){const R=s.r,u=snap(p*1.2),D=R*2/.94*u,Y=floorAt(s.x,s.y);pool(s.c,s.x,Y,R*1.2,.5*a);halo(s.c,s.x,s.y,R*1.05,.42*a*a);fxDraw('smoke',s.c,p*.95,s.x,s.y,R*1.7*(.5+.5*u),R*1.35*(.5+.5*u),.4*a,p*.6);fxDraw('wave',s.c,p,s.x,Y,D,D*.17,.9*fadeOut(p,.25),0,1);for(let i=0;i<3;i++)fxDraw('sweep',s.c,clamp(.1+p*1.1,0,1),s.x,s.y,D*(.98-.1*i),D*(.86-.09*i),(.5-.1*i)*fadeOut(p,.1),i*2.094+s.t0%6+u*1.3,1);fxDraw('burst',s.c,p,s.x,s.y,R*1.5*(.45+.55*u),R*1.3*(.45+.55*u),.9*fadeOut(p,.2),s.t0%6);sparks(p,s.t0*5,{n:18,x:s.x,y:s.y,r:R*1.05,ky:.8,up:20,g:60,c:s.c,s:1.25})},
  /* 부서져 흩어지는 빛유리 */
  shards(s,p,o,a){const n=fxN(s.big?14:9),R=s.big?150:88;halo(s.c,s.x,s.y,R*.9,.5*a*a);fxDraw('burst',s.c,p,s.x,s.y,R*1.5,R*1.3,.9*a,s.t0%6,1);for(let i=0;i<n;i++){const h=(i*.618+s.t0)%1,v=i*TAU/n+h*.6,r=R*(.45+.6*h)*snap(p),z=(s.big?1.15:.85)*(.6+.6*h)*(1-p*.5);g.save();fxA(Math.min(1,a*1.7));g.translate(s.x+Math.cos(v)*r,s.y+Math.sin(v)*r*.8+46*p*p);g.rotate(v+p*4*(i%2?1:-1));g.scale(z,z*(.45+.55*Math.abs(Math.cos(p*8+i))));put2(splinter(s.c));g.restore()}},
  /* 진화한 기술의 표시: 발밑에 직업의 문양이 한 번 피어요 */
  mark3(s,p,o,a){const e=s.e.down?s:s.e,Y=floorAt(e.x,e.y),c=s.c,R=(s.big?165:92)*(.6+.4*snap(p));if(Math.abs(e.y-Y)<130){pool(c,e.x,Y,R*1.25,.55*a);runeAt(s.e.r,c,e.x,Y+1,R,p*.7,.95*fadeOut(p,.3))}
    if(s.few)return;fxDraw('shaft',c,0,e.x,Y-(s.big?120:74),(s.big?150:86)*(1-p*.4),s.big?250:156,.32*a*Math.min(1,p*8),0,1);motes(p*3.2,s.t0,{n:s.big?12:6,x:e.x,y:Y-6,w:R*.6,h:s.big?170:110,c,a})},
  /* 자라는 순간 */
  grow(s,p,o,a){const e=s.e,c=s.c||MARK3[e.r]||SUNC,k=Math.min(1,p*6,a*2.4),x=e.x,y=e.y;fxDraw('shaft',c,0,x,y-190,210*k,400,.55*k,0,1);fxDraw('shaft','#fff2c4',0,x,y-150,86*k,316,.8*k,0,1);halo(c,x,y-46,150*k,.55*k);pool(c,x,y,190,.6*k);for(let i=0;i<3;i++){const u=clamp(p*1.7-i*.18,0,1);if(u>0&&u<1)runeAt(e.r in RUNES?e.r:'guard',c,x,y-u*(40+i*52),(60+34*i)*(.7+.3*u),p*3*(i%2?-1:1),(1-u)*k,.2)}motes(p*4,s.t0,{n:16,x,y,w:46,h:210,c,a:k,s:1.3});sparks(p*1.6,s.t0,{n:14,x,y:y-40,r:150,up:60,c,s:1.2})},
  /* 튀는 번개: 줄기 하나와 잔가지. 적의 진홍 번개와 달리 가늘고 푸르러요 */
  bolt(s,p,o,a){const c=s.c||'#8fdcff',N=9,D=Math.hypot(s.X-s.x,s.Y-s.y)||1,nx=-(s.Y-s.y)/D,ny=(s.X-s.x)/D,P=[],j=Math.floor(p*3)*1.7+s.t0*9;for(let i=0;i<=N;i++){const u=i/N,k=Math.sin(i*12.9+j)*Math.sin(u*Math.PI)*Math.min(20,D*.09);P.push([lerp(s.x,s.X,u)+nx*k,lerp(s.y,s.Y,u)+ny*k])}
    ribbon(P,u=>(2.2+2.6*Math.sin(u*Math.PI)**.5)*a+.3,c,Math.min(1,a*1.6));for(const i of[3,6]){const[x,y]=P[i],S=i%2?1:-1;ribbon([[x,y],[x+nx*S*13+ny*12,y+ny*S*13-nx*12],[x+nx*S*20+ny*30,y+ny*S*20-nx*30]],u=>2*(1-u)*a+.2,c,a*.8)}halo(c,s.X,s.Y,46,.7*a);fxDraw('burst',c,p,s.X,s.Y,84,74,a,s.t0%6,1)},
  /* 맞는 순간의 섬광 */
  hit(s,p,o,a){fxDraw('burst',SUNC,p,s.x,s.y,118,104,.9*a,s.a,1);halo('#ffe2a0',s.x,s.y,40,.55*a*a)}});
FXJOB.slash=(s,p)=>drawSlash(s,p);
Object.assign(FXGLOW,{ring:(s,p)=>redFx(s.c)?null:[s.x,s.y,Math.min(260,s.r*.9),s.c,.4*(1-p)],nova2:(s,p)=>[s.x,s.y,s.r*1.2,s.c,.75*(1-p)**1.5],shards:(s,p)=>[s.x,s.y,130,s.c,.5*(1-p)],mark3:(s,p)=>[s.e.x,s.e.y-20,s.big?230:140,s.c,.5*(1-p)],grow:(s,p)=>[s.e.x,s.e.y-60,280,s.c||MARK3[s.e.r]||SUNC,.8*Math.min(1,p*5,(1-p)*2)],bolt:(s,p)=>[s.X,s.Y,110,'#8fdcff',.6*(1-p)]});
/* 유리 조각 */
const splinters={};
const splinter=c=>splinters[c]??=fxArt(26,34,13,17,q=>{const m=q.createLinearGradient(-8,-12,8,12);m.addColorStop(0,'#fffdf4');m.addColorStop(.45,c);m.addColorStop(1,fxDeep(c));ink(q,'M-2 -14L6 -3L2 13L-6 3Z',m);ink(q,'M-2 -14L1 -1L-6 3Z','#ffffff70');ink(q,'M-2 -14L6 -3L2 13L-6 3Z',null,'#fffdf4b0',.9)});
/* ----- 바닥에 남는 것의 틀. 직업 파일이 FXZONE에 넣어요: 이름 → (무엇, 지금, 세기, 움직임의 때) ----- */
const FXZONE={},FXZLIT={},FXSHOT={},FXHIT={};
{const d=drawForm;drawForm=(q,n,l)=>{const f=FXZONE[q.form];if(!f)return d(q,n,l);const a=clamp(Math.min((n-q.t0)*5,(q.till-n)*3),0,1),t=calm?0:n;g.save();g.lineCap=g.lineJoin='round';fxCare(q.who||q.e);if(q.from!==undefined)g.translate(0,dropGap(q,n));f(q,n,a,t);if(q.evo&&!FXZONE[q.form].whole){fxA(a);EVOMORE[q.form]?.(q,n,a,t)}fxDim=1;g.restore();const L=FXZLIT[q.form]?.(q,n,a);if(L)l.push(L)}}
{const p=perform;perform=(e,id,...r)=>fxAs({e,tier:id%10===4?3:id>=30&&id%10<5?2:id>=10?1:0},()=>p(e,id,...r))}
