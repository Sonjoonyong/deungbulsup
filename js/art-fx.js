/* ===== 이펙트 도구 =====
   스킬의 빛과 붓 자국은 여기 있는 조각으로 그려요. 조각은 점 하나하나를 셈해서 색마다 한 번만 구워 두고, 화면에는 옮겨 그리기만 해요.
   (매번 그림자 번짐이나 새 그라데이션을 만들면 휴대폰이 느려져요.)
   조각마다 처음에서 사라질 때까지 몇 장이 있어서, 옅어지기만 하지 않고 결을 따라 흩어져요.
   색은 뜨거운 곳부터 흰빛, 밝은 색, 제 색, 깊은 색의 네 겹이에요. 밝은 서리 숲에서도 깊은 색이 받쳐 줘요.

   fxDraw(조각, 색, 때 0~1, x, y, 너비, 높이, 진하기, 각도, 더하기?)   가운데를 (x, y)에 놓고 그려요
   ribbon(점들, 굵기, 색, 진하기)                                       굵기가 변하는 붓 선
   sparks(때, 씨앗, {...})                                              흩어지는 작은 빛
   halo(색, x, y, 반지름, 진하기)                                        부드러운 빛. shine과 같지만 친구 것은 옅어져요
   친구가 쓴 것은 fxDim만큼 옅어요(fxCare가 정해요). 그래서 진하기는 g.globalAlpha 대신 fxA()로 정해요 */
const sm=(a,b,v)=>{v=(v-a)/(b-a);v=v<0?0:v>1?1:v;return v*v*(3-2*v)};
/* 이어 붙는 얼룩무늬 256×256 */
let fxNoise=null;
const noiseOf=()=>fxNoise??=(()=>{const N=256,o=new Float32Array(N*N),r=rngOf(91);let sum=0;for(const[n,k]of[[8,1],[16,.7],[32,.5],[64,.3]]){sum+=k;const v=Float32Array.from({length:n*n},()=>r()),z=n/N;for(let y=0;y<N;y++){const Y=y*z,j=Y|0,fy=Y-j,b=fy*fy*(3-2*fy),r0=j*n,r1=(j+1)%n*n;for(let x=0;x<N;x++){const X=x*z,i=X|0,fx=X-i,a=fx*fx*(3-2*fx),i1=(i+1)%n,p=v[r0+i]+(v[r0+i1]-v[r0+i])*a,q=v[r1+i]+(v[r1+i1]-v[r1+i])*a;o[y*N+x]+=(p+(q-p)*b)*k}}}for(let i=0;i<o.length;i++)o[i]=clamp((o[i]/sum-.5)*1.9+.5,0,1);return o})();
const nz=(x,y)=>{const T=fxNoise,i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,r0=(j&255)<<8,r1=(j+1&255)<<8,p=T[r0|i&255],q=T[r0|i+1&255],r=T[r1|i&255],s=T[r1|i+1&255];return p+(q-p)*a+(r-p+(p-q-r+s)*a)*b};
/* 색의 네 겹: 깊은 색, 제 색, 밝은 색, 흰빛 */
const tones={};
const toneOf=c=>tones[c]??=(()=>{const C=hex(c),D=C.map((v,i)=>v*.42+[8,18,44][i]*.58),L=C.map(v=>v+(255-v)*.6),H=[255,253,244],o=new Uint8ClampedArray(768);for(let i=0;i<256;i++){const h=i/255,[a,b,t]=h<.34?[D,C,h/.34]:h<.68?[C,L,(h-.34)/.34]:[L,H,(h-.68)/.32];for(let k=0;k<3;k++)o[i*3+k]=a[k]+(b[k]-a[k])*t}return o})();
/* 조각들. [너비, 높이, 장 수, (때)=>(x, y)=>진하기]. x와 y는 -1~1, 뜨거움은 fxHeat에 적어요 */
let fxHeat=0;
const FXT={
  /* 휘두른 자국: 머리(아래쪽 끝)는 날카롭고 꼬리는 결을 따라 흩어져요. 반지름은 너비 절반의 .93 */
  sweep:[224,224,6,k=>(x,y)=>{const r=Math.hypot(x,y);if(r>.96||r<.3)return 0;const u=(Math.atan2(y,x)+2.15)/3.2;if(u<=0||u>=1)return 0;const w=.5*Math.sin(Math.PI*u**1.7)**.8*(1-.3*k),v=(.935-.07*(1-u)**2-r)/w;if(v<=0||v>=1)return 0;const n=nz(u*46+9,v*120+k*9),m=nz(u*90,v*40+50);fxHeat=(1-v)**2.6*(.45+.62*u)+n*.28-k*.3;return sm(0,.07,v)*sm(.08,.62,(1-v)**1.15*(.42+n)+.1*u-k*(.35+.75*(1-u)+.35*m))}],
  /* 곧은 베기: 양 끝이 바늘처럼 뾰족해요 */
  needle:[256,44,5,k=>(x,y)=>{const w=(1-Math.abs(x)**1.7)*(.95-.55*k);if(w<=0)return 0;const v=Math.abs(y)/w;if(v>=1)return 0;const n=nz(x*30+80,y*46+k*20);fxHeat=.16+(1-v)**2.2*.86+n*.1-k*.3;return sm(.04,.6,(1-v)*(.55+n*.8)-k*(.25+n*.7))}],
  /* 날아가는 빛: 오른쪽이 머리 */
  comet:[224,56,1,()=>(x,y)=>{const u=(x+1)/1.94;if(u>=1)return 0;const w=.03+.8*u**1.7*Math.sqrt(1-u**9),v=Math.abs(y)/w;if(v>=1)return 0;const n=nz(x*20+30,y*46+7);fxHeat=.12+(1-v)**1.8*(.12+.8*u)+n*.1;return sm(0,.75,1-v)*u**1.2*(.4+.8*n+u*.2)}],
  /* 퍼지는 고리: 바깥 날은 또렷하고 안쪽은 물결처럼 풀려요. 반지름은 너비 절반의 .94 */
  wave:[288,288,6,k=>(x,y)=>{const r=Math.hypot(x,y);if(r>.97||r<.42)return 0;const t=Math.atan2(y,x)/TAU*256,m=nz(t+90,40),v=(.945-r-.018*m)/(.42-.1*k);if(v<=0||v>=1)return 0;const n=nz(t*3+k*10,v*26+3),b=nz(t*2,90+v*9),e=sm(.11,.015,Math.abs(v-.05));fxHeat=.3+e*(.22+.42*m)+(1-v)**2*.22-k*.18;return clamp(sm(0,.05,v)*((1-v)**1.9*sm(.3+k*.3,.95,n*.6+b*.6)*.8+e*sm(.2+k*.5,.55+k*.4,m)*.9)*(1-k*.35),0,1)}],
  /* 맞는 순간: 길이가 다른 빛살 */
  burst:[208,208,5,k=>{const r0=rngOf(31),L=Array.from({length:15},(_,i)=>{const a=(i+r0()*.95)/15*TAU,q=r0(),l=q>.72?.8+r0()*.18:.26+q*.6;return[Math.cos(a),Math.sin(a),l,.035+.075*r0()*l+(q>.72?.03:0)]});return(x,y)=>{let d=0,H=0;const r=Math.hypot(x,y);if(r>.99)return 0;const n=nz(x*60+30,y*60+9);for(const[c,s,l,w]of L){const u=(x*c+y*s)/l;if(u<=0||u>=1)continue;const v=Math.abs(x*s-y*c)/(w*(1-u)**.75*(1-.5*k)*Math.min(1,.35+u*2));if(v>=1)continue;const q=(1-v)**.8*sm(k*.98-.3,k*.98+.05,u)*(1-u*.35);if(q>d){d=q;H=(1-v)*(.72-u*.5)}}const c=sm(.36*(1-k)+.02,0,r+(n-.5)*.1)*(1-k)**1.4,z=sm(.62,.05,r+(n-.5)*.35)*.34*(1-k);fxHeat=Math.max(H+.14,c*.98,z*.9)-k*.12;return clamp(Math.max(d*1.35,c,z),0,1)*(1-k*.3)}}],
  /* 연기: 왼쪽 위에서 빛을 받아요 */
  smoke:[144,144,5,k=>(x,y)=>{const r=Math.hypot(x,y);if(r>.98)return 0;const q=nz(x*17+40,y*17+k*10),s=nz(x*17+170,y*17+90),X=x*20+q*15,Y=y*20+s*15-k*9,n=nz(X+60,Y+20),m=nz(X*2.3+7,Y*2.3+9);fxHeat=.33+.27*(-x*.6-y)+(n-.5)*.62+(m-.5)*.18;return sm(.02,.62,1-r*1.12+(n-.5)*.95+(m-.5)*.3-k*.8)*.72*sm(.98,.6,r)}],
  /* 위로 솟는 빛. 아래가 밝아요 */
  shaft:[96,224,1,()=>(x,y)=>{const u=(y+1)/2,n=nz(x*52+20,y*6+9),m=nz(x*20+99,y*10);fxHeat=.35+.5*u*(1-Math.abs(x))+n*.25;return (1-x*x)**1.8*u**1.5*(.2+.95*n*n+.35*m)*sm(1,.93,u)}],
  /* 흩어지는 먹빛 자취 */
  wisp:[240,96,5,k=>(x,y)=>{const u=(x+1)/2,q=nz(x*12+40-k*6,y*9+70),w=.62*Math.sin(Math.PI*u**.8)**.8,n=nz(x*22+q*16+k*8,y*20+q*20),m=nz(x*60+7,y*30+40),v=Math.abs(y+(q-.5)*.5)/(w+.02);if(v>1.25)return 0;fxHeat=.08+.66*(1-Math.min(1,v))**2*(.3+u)+(n-.4)*.4-k*.12;return sm(.05,.62,(1-v)*.85+(n-.5)*.75+(m-.5)*.22-k*.8)*sm(0,.16,u)*sm(1,.86,u)*sm(1,.8,Math.abs(y))*.9}],
  /* 불꽃 혀: 아래가 뿌리 */
  /* 밀고 나가는 물결: 오른쪽이 앞. 앞날은 또렷하고 뒤로 결이 풀려요 */
  front:[128,224,5,k=>(x,y)=>{const X=.94-.8*y*y,w=1.25*(1-Math.abs(y)**2.2)*(1-.35*k),v=(X-x)/w;if(v<=0||v>=1)return 0;const n=nz(x*16+k*12,y*58+20),m=nz(y*70+9,40),e=sm(.1,.01,Math.abs(v-.04));fxHeat=.26+e*(.1+.32*m)+(1-v)**2.4*.24+(n-.5)*.2-k*.2;return clamp(sm(0,.05,v)*((1-v)**1.5*sm(.12+k*.4,.8,n)*.95+e*sm(.05+k*.6,.4+k*.45,m))*sm(1,.72,Math.abs(y))*(1-k*.3),0,1)}],
  /* 몸을 감싸는 얇은 빛 껍질 */
  shell:[144,176,1,()=>(x,y)=>{const r=Math.hypot(x,y);if(r>.98)return 0;const n=nz(x*24+9,y*7+60),h=sm(.24,0,Math.hypot((x+.42)/.55,(y+.52)/.42)-.55)*sm(.5,.9,r),e=r**9*sm(.98,.93,r);fxHeat=.35+e*.4*(.4+n)+h*.7*(.3+n);return clamp(e*(.35+.6*n)+h*.5*n+.05+.05*(1-y)*n,0,.9)*sm(.98,.94,r)}],
  /* 성벽의 반구: 여섯모 빛유리가 이어져 있어요. 반지름은 너비 절반의 .97, 바닥은 그림의 아래 끝 */
  dome:[400,206,1,()=>(x,y)=>{const Y=(1-y)/2*1.03,r=Math.hypot(x,Y)/.97;if(r>=1)return 0;const z=Math.sqrt(1-r*r),a=Math.atan2(x,z)*4.6,b=Math.asin(Math.min(1,Y/.97))*4.6,S=1.7320508;let hx=((a%1)+1)%1-.5,hy=((b%S)+S)%S-S/2,gx=(((a-.5)%1)+1)%1-.5,gy=(((b-S/2)%S)+S)%S-S/2;if(gx*gx+gy*gy<hx*hx+hy*hy){hx=gx;hy=gy}hx=Math.abs(hx);hy=Math.abs(hy);const d=.5-Math.max(hx,hx*.5+hy*.8660254),n=nz(x*26+40,Y*40+9),m=nz(x*11+90,Y*11+140),L=sm(.075,.005,d)*sm(.25,.85,m),e=r**11;fxHeat=.28+e*.62+L*.45+n*.1;return clamp(e*.85*(.45+.75*n)+L*(.1+.42*r*r)+.045+.13*r**4+.05*m,0,.95)*sm(1,.985,r)}],
  /* 둥글게 선 빛유리 벽: 폭과 높이가 다른 유리가 겹쳐요. 위로 갈수록 비치고, 사라질 때는 위에서부터 흩어져요. 발치의 타원은 너비 절반의 .97, 바닥 가운데는 위에서 .8 */
  rampart:[448,224,6,k=>{const r=rngOf(57),cut=(n,z)=>{const L=[];let a=-1.571;while(a<1.571){const w=z*(.45+r()*1.1);L.push([a,Math.min(1.571,a+w),.55+.45*r(),r(),(r()-.5)*.35]);a+=w}return L},A=cut(0,.42),B=cut(0,.6),C=cut(0,.5);
    const face=(L,x,y,side,H,dim)=>{const c=Math.sqrt(1-x*x),f=Math.asin(x),v=(.6+side*.13*c-y)/H;if(v<0||v>1)return 0;let q=L[L.length-1];for(const z of L)if(f<z[1]){q=z;break}const w=q[1]-q[0],u=(f-q[0])/w,top=q[2]*(1+q[4]*(u-.5)*2)*(.72+.28*c),t=v/top;if(t>1)return 0;const e=Math.min(u,1-u)*w*c,n=nz(f*40+q[3]*90,v*9+k*6),m=nz(f*16+30,v*26-k*30),line=sm(.022,.004,e)*(1-t)**.6,rim=sm(.1,.0,1-t)*(.35+.5*n),base=sm(.09,0,v);
      fxHeat=.2+.2*q[3]+line*.34+rim*.3+base*.12+(n-.5)*.25;return clamp(((1-t)**.8*(.1+.34*q[3]+.24*n)+line*.6+rim*.6+base*.16+.18*sm(.35,0,c)*(1-t))*sm(1.35-1.6*k,1.0-1.6*k,t*.75+m*.35-.12)*dim,0,.95)};
    return(x,y)=>{x/=.97;if(Math.abs(x)>=1)return 0;const b=face(B,x,y,-1,1.05,.5),hb=fxHeat,a=face(A,x,y,1,1.25,.8),ha=fxHeat,c=face(C,x,y,1,.78,.55),hc=fxHeat,d=1-(1-a)*(1-b)*(1-c);fxHeat=d?(ha*a*1.1+hb*b*.6+hc*c)/(a*1.1+b*.6+c||1):0;return d}}],
  /* 보름달 */
  moon:[320,320,1,()=>(x,y)=>{const r=Math.hypot(x,y);if(r>=.86){fxHeat=.42;return r>=1?0:.38*sm(1,.86,r)**2}const n=nz(x*20+30,y*20+60),m=nz(x*52+140,y*52+20),q=sm(.5,.72,n);fxHeat=.74-.24*q-.2*Math.max(0,x*.5+y*.62)-.12*(m-.5)-.12*r**5;return .9*sm(.86,.845,r)}],
  plume:[96,128,5,k=>(x,y)=>{const u=(1-y)/2,b=x+(nz(u*30+k*51.2*5,33)-.5)*1.1*u**1.4,w=.6*Math.sin(Math.PI*Math.min(1,u**.62))**.85+.002,v=Math.abs(b)/w;if(v>=1)return 0;const n=nz(b*20+11,u*-30+k*204.8+200);fxHeat=(1-v)*1.15*(1-u*.75)+n*.24-.05;return sm(.02,.5,(1-v)*(1.2-u*.7)+(n-.5)*.75*u)*sm(1,.8,u)}]};
const fxBaked={},fxCount={n:0,px:0};
const fxSize=touch?.72:1; // 휴대폰은 화면이 작아서 조각도 작게 구워요
/* 눈으로 가르기 어려운 색은 한 그림을 나눠 써서 메모리를 아껴요 */
const FXSAME={'#ffd569':'#ffd98a','#ffe2a0':'#ffd98a','#fff2c4':'#ffd98a','#ffc85a':'#ffc46b','#ffc466':'#ffc46b','#7fdcff':'#8fdcff','#9fe8ff':'#a8ecff','#d8f4ff':'#a8ecff','#d0acff':'#b48cff','#dfeaff':'#bcd4ff','#a6e88a':'#b9f29a','#c6f59a':'#b9f29a'};
const fxTex=(name,c,k=0)=>{c=FXSAME[c]||c;const d=FXT[name],i=Math.min(d[2]-1,Math.max(0,k*d[2]|0)),L=(fxBaked[name+c]??=[]);return L[i]??=(()=>{noiseOf();const w=Math.round(d[0]*fxSize),h=Math.round(d[1]*fxSize),o=mk(w,h),q=o.getContext('2d'),z0=q.createImageData?.(w,h),im=z0?.data?z0:q.getImageData(0,0,w,h),D=im.data,T=toneOf(c),f=d[3](d[2]>1?i/(d[2]-1):0);let p=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++,p+=4){const a=f((x+.5)/w*2-1,(y+.5)/h*2-1);if(a<=.004)continue;const z=(fxHeat<0?0:fxHeat>1?255:fxHeat*255|0)*3;D[p]=T[z];D[p+1]=T[z+1];D[p+2]=T[z+2];D[p+3]=a*255}q.putImageData(im,0,0);fxCount.n++;fxCount.px+=w*h;return o})()};

/* ----- 누가 쓴 것인지: 친구 것은 옅게, 여럿이 겹치면 더 옅게 ----- */
let fxDim=1,fxLoad=0;
/* 입자의 수는 모두 이 값 하나로 줄이고 늘려요(1=컴퓨터, .6=휴대폰). 느린 기기와 친구 것은 더 줄어요 */
let fxMany=touch?.6:1;
/* 이펙트를 얼마나 줄일지(0=그대로, 3=가장 가볍게). 느려지면 열 장 남짓 만에 줄이고, 2.5초 동안 괜찮아야 되돌려요. 여럿이 한꺼번에 쓰면 느리지 않아도 한 단계 줄여요.
   줄이는 것은 입자의 수와 친구 이펙트의 넓은 빛이에요. 내 이펙트의 모양, 판정 범위, 적의 예고는 그대로예요 */
let fxLean=0;
const fxPace={last:0,avg:.016,at:0};
const fxFeel=t=>{const P=fxPace,d=(t-P.last)/pace1.step;P.last=t;if(d>0&&d<.25&&!window.__solo)P.avg+=(d-P.avg)*.12;const w=Math.min(3,Math.max(quality<.7?2:quality<.9?1:0,P.avg>.036?2:P.avg>.023?1:0)+(fxLoad>(touch?7:14)?1:0)+(touch&&fxLoad>11?1:0));if(w>=fxLean){fxLean=w;P.at=t}else if(t-P.at>2.5||t<P.at){fxLean=w;P.at=t}};
const fxN=n=>Math.max(1,Math.ceil(n*fxMany*[1,.75,.5,.35][fxLean]*(fxDim<1?.6:1)*clamp(1.2-.035*fxLoad,.5,1)));
const fxCare=e=>{fxDim=!e||e===me?1:clamp(.76-.03*fxLoad,.46,.76)};
const fxA=a=>{g.globalAlpha=a<=0?0:Math.min(1,a)*fxDim};
const halo=(c,x,y,r,a=1)=>{if(a*fxDim<=.03||r<=0)return;if(fxLean&&fxDim<1&&r>70){if(fxLean>1)return;r*=.7}fxA(a);g.drawImage(glow(c),x-r,y-r,r*2,r*2)};
const fxDraw=(name,c,k,x,y,w,h,a=1,rot=0,add=0)=>{if(a*fxDim<=(fxLean>1&&add&&fxDim<1?.16:.02))return;fxA(a);if(add)g.globalCompositeOperation='lighter';const t=fxTex(name,c,k);if(rot){g.save();g.translate(x,y);g.rotate(rot);g.drawImage(t,-w/2,-h/2,w,h);g.restore()}else g.drawImage(t,x-w/2,y-h/2,w,h);if(add)g.globalCompositeOperation='source-over'};
/* 빛나는 조각: 그림 위에 같은 색 빛을 한 겹 더해요 */
const fxLit=(name,c,k,x,y,w,h,a=1,rot=0,add=.4)=>{fxDraw(name,c,k,x,y,w,h,a,rot);if(add)fxDraw(name,c,k,x,y,w,h,a*add,rot,1)};
/* 굵기가 변하는 붓 선. P=[[x,y],…], w=(0~1)=>굵기의 절반 */
const ribbonPath=(P,w,k)=>{const n=P.length-1,L=[],R=[];for(let i=0;i<=n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,v=w(i/n)*k;L.push([P[i][0]-dy/d*v,P[i][1]+dx/d*v]);R.push([P[i][0]+dy/d*v,P[i][1]-dx/d*v])}
  const line=(Q,first)=>{for(let i=first;i<Q.length-1;i++)g.quadraticCurveTo(Q[i][0],Q[i][1],(Q[i][0]+Q[i+1][0])/2,(Q[i][1]+Q[i+1][1])/2);g.lineTo(...Q.at(-1))};g.beginPath();g.moveTo(...L[0]);line(L,1);R.reverse();g.lineTo(...R[0]);line(R,1);g.closePath()};
const ribbon=(P,w,c,a=1,core=1)=>{if(a<=.01||P.length<2)return;const f=typeof w==='function'?w:u=>w*Math.sin(Math.PI*clamp(u,.02,.98))**.7;for(const[k,C,al]of[[2.6,c,.16],[1.25,fxDeep(c),.75],[.85,c,1],[.34,'#fffdf4',.95*core]]){if(al<.05)continue;fxA(a*al);g.fillStyle=C;ribbonPath(P,f,k);g.fill()}};
const fxDeeps={};const fxDeep=c=>fxDeeps[c]??=mix(c,'#0a1c3a',.42);
/* 흩어지는 작은 빛. 때(p)만 알면 그릴 수 있어서 따로 기억하지 않아요. o={n 개수, x, y, r 닿는 거리, a0·a1 각도 사이, up 떠오름, g 떨어짐, c 색, s 크기, ky 납작하게} */
const sparks=(p,seed,{n=8,x=0,y=0,r=80,a0=0,a1=TAU,up=0,g:fall=0,c='#ffe2a0',s=1,ky=1,a=1,len=1}={})=>{if(p<=0||p>=1||calm)return;const m=fxN(n);g.save();g.globalCompositeOperation='lighter';const t=fxTex('comet',c);for(let i=0;i<m;i++){const h=(i*.618+seed*.37)%1,j=(i*.391+seed*.71)%1,life=.6+.4*j,q=p/life;if(q>=1)continue;const o=1-(1-q)**2.4,A=lerp(a0,a1,(i+h*.8)/m),R=r*(.45+.55*h)*o,v=(1-q)**1.4*r*2.4*(.45+.55*h),X=x+Math.cos(A)*R,Y=y+Math.sin(A)*R*ky-up*q+fall*q*q,B=Math.atan2(Math.sin(A)*v*ky-up+2*fall*q,Math.cos(A)*v),L=(7+v*.12*len)*s,z=(2.6+2.2*j)*s*(1-q*.6);fxA(a*(1-q*q));g.save();g.translate(X,Y);g.rotate(B);g.drawImage(t,-L,-z,L*1.2,z*2);g.restore()}g.restore()};
/* 떠다니는 빛 알갱이: 꽃가루, 별가루 */
const motes=(t,seed,{n=8,x=0,y=0,w=80,h=80,c='#ffe2a0',s=1,a=1}={})=>{n=calm?Math.ceil(n/3):fxN(n);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const u=calm?.5:(t*(.22+.13*(i*.37%1))+i*.618+seed*.13)%1,X=x+Math.sin(i*2.4+seed+u*2.6)*w,Y=y-u*h,r=(3+3*(i*.53%1))*s;halo(c,X,Y,r*2.2,Math.sin(u*Math.PI)*a);if(fxLean)continue;fxA(Math.sin(u*Math.PI)*a);g.fillStyle='#fffdf4';g.beginPath();g.arc(X,Y,r*.22+.4,0,TAU);g.fill()}g.restore()};
/* 땅에 비치는 빛: 납작한 빛 웅덩이 */
const pool=(c,x,y,r,a=1)=>{if(a<=0||fxLean&&fxDim<1&&r>(fxLean>1?90:200))return;g.save();g.globalCompositeOperation='lighter';fxA(a);g.drawImage(glow(c),x-r,y-r*.16,r*2,r*.32);g.restore()};
/* 가는 빛 테: 남은 때나 맞출 때를 알리는 표시에만 써요. to=얼마나 채웠는지 0~1 */
const HOOPS=[[[4.2,null,.16],[2,null,.4],[1,null,1],[.36,'#fffdf4',.9]],[[3,null,.25],[1,null,1]]];
const hoop=(x,y,r,c,w=2,a=1,to=1,ky=1)=>{if(a<=.02||r<=0||to<=0)return;const p=new Path2D();p.ellipse(x,y,r,r*ky,0,-1.571,-1.571+TAU*Math.min(1,to));g.lineCap='round';for(let[k,C,b]of fxDim<1?HOOPS[1]:HOOPS[0]){C??=c;fxA(a*b);g.strokeStyle=C;g.lineWidth=w*k;g.stroke(p)}};
/* 완급: 짧게 웅크렸다가 확 터지고 천천히 사라져요 */
const snap=p=>1-(1-clamp(p,0,1))**4,fadeOut=(p,h=.35)=>p<h?1:1-((p-h)/(1-h))**1.6;
