/* ===== 함께하는 순간: 두 사람의 기술이 이어질 때와 합동 궁극기. 이어진 때(q.linkAt)를 읽기만 해요 ===== */
const TIE=.85;
/* 이어진 이름마다 하나씩. 도구는 art-fx.js와 art-cast.js. (퍼짐 0~1, 때 0~1, 진하기), 가운데가 (0,0) */
const TIES=[
  /* 깨뜨리기: 금빛 유리가 갈라져 흩어져요 */
  (u,p,A)=>{const c=SUNC;halo(c,0,0,120,.5*A*(1-p));for(let i=0;i<5;i++){const v=i*1.257+.35;fxDraw('needle',c,p,Math.cos(v)*62*u,Math.sin(v)*52*u,136*(1-p*.3),11,.9*A,v)}fxDraw('burst',c,p,0,0,230*(.55+.45*u),200*(.55+.45*u),A,.3);const n=fxN(13);for(let i=0;i<n;i++){const v=i*2.4+.3,h=(i*.618)%1,d=u*(48+84*h),z=(1.35-h*.5)*(1-p*.5);g.save();fxA(A);g.translate(Math.cos(v)*d,Math.sin(v)*d*.82+58*p*p);g.rotate(v+p*(4+3*h)*(i%2?1:-1));g.scale(z,z*(.4+.6*Math.abs(Math.cos(p*7+i))));put2(splinter(c));g.restore()}sparks(p,3,{n:12,r:140,ky:.85,g:50,c,s:1.1})},
  /* 지키는 빛: 빛유리 여섯 장이 둘러서요 */
  (u,p,A)=>{const c=HUE.guard;halo(c,0,0,110,.45*A);fxDraw('wave',c,p,0,0,250*u,200*u,.85*A,0,1);for(let i=0;i<6;i++){const v=i*TAU/6+p*.5,z=Math.sin(v),k=.42+.1*z;paneAt(c,Math.cos(v)*82*u,z*24*u-14*p,k*(.5+.4*Math.abs(z)),k*(.6+.4*u),A*(z>-.2?.95:.5))}paneAt(SUNC,0,-18*u,.5*(.6+.4*u),.62*(.6+.4*u),A*.95);if(!calm)motes(p*2,5,{n:8,x:0,y:40,w:70,h:120,c,a:A})},
  /* 번지는 빛: 새순이 사방으로 말려 뻗어요 */
  (u,p,A)=>{const c=HUE.herb,n=7;halo(c,0,0,112,.5*A);fxDraw('burst',c,p,0,0,150,136,.8*A,.6,1);for(let i=0;i<n;i++){const v=i*TAU/n+.2,s=i%2?1:-1,L=u*(66+30*((i*.618)%1)),P=[];for(let q=0;q<=7;q++){const w=q/7,b=v+s*w*w*1.15;P.push([Math.cos(b)*L*w,Math.sin(b)*L*w*.86])}ribbon(P,w=>.4+4.2*(1-w)**.8*(.5+.5*A),i%2?'#7fd98a':c,A);for(const w of[3,5]){const[x,y]=P[w];leafAt(x,y,v+s*(w*.16+.9),.55*u,i+w,A)}leafAt(P[7][0],P[7][1],v+s*1.3,.7*u,1,A)}leavesFly(p,4,{n:6,r:120,a:A*.9,s:.6});sparks(p,6,{n:9,r:118,up:20,c})},
  /* 겹친 바위: 돌판 둘이 맞부딪쳐요 */
  (u,p,A)=>{const c=clamp(1-p/.17,0,1),r=clamp((p-.17)/.83,0,1);if(r>0){for(let i=0;i<fxN(6);i++)fxDraw('smoke',DUST,r*.95,(i-2.5)*34*(.5+r),30-r*16,(64+50*r),(54+40*r),.6*(1-r),i*1.3);fxDraw('burst',HUE.stone,r,0,0,220*(.6+.4*r),200*(.6+.4*r),fadeOut(r,.15),.2);fxDraw('burst',SUNC,r,0,0,130,120,.8*fadeOut(r,.1),1.4,1)}for(let i=0;i<9;i++){const h=(i*.618+.2)%1,v=i*TAU/9+.3*h,d=(30+20*h)*(1+c*c*2.4)+snap(r)*(46+70*h),z=(1.05+.75*h)*(1-r*.35);if(c>0&&!calm)fxDraw('smoke',DUST,.35,Math.cos(v)*(d+16),Math.sin(v)*(d+16)*.72,30*z,26*z,.4*A*c,v);cragAt(Math.cos(v)*d,Math.sin(v)*d*.72-26*r+120*r*r,v+(c+r*2.6)*(i%2?1.6:-1.6),z,i,A*(1-r**3))}},
  /* 엇갈린 빛: 두 줄이 엇갈려 베어요 */
  (u,p,A)=>{for(const[s,c,o]of[[1,'#ffb84a',0],[-1,SUNC,.12]]){const v=clamp((p-o)/(1-o),0,1);if(p<=o)continue;const L=300*(.4+.6*snap(v*1.6));fxDraw('needle',c,v,0,0,L*1.04,30,.95*fadeOut(v,.35),s*.7);fxDraw('needle',c,v,0,0,L*.8,11,.6*fadeOut(v,.35),s*.7,1)}halo('#ffb84a',0,0,62,.4*(1-p)**2);if(p>.12)fxDraw('burst','#ffb84a',p-.12,0,0,104,96,.55*A,.785);sparks(p,2,{n:12,r:140,c:SUNC})},
  /* 겹친 노래: 오선이 감겨 돌고 꽃잎이 피어요 */
  (u,p,A)=>{const c='#cbb6ff';halo(c,0,0,116,.42*A);for(let i=0;i<8;i++){const v=i*TAU/8+p*.5;fxDraw('plume',i%2?c:'#e9dcff',p*.6,Math.cos(v)*46*u,Math.sin(v)*38*u,34*u+4,72*u+6,.75*A,v+1.571)}for(let i=0;i<3;i++){const P=[];for(let q=0;q<=14;q++){const w=q/14,b=-2.4+w*5.2+p*2.4+i*.16,R=(70+i*11)*u;P.push([Math.cos(b)*R*1.25,Math.sin(b)*R*.5-16*w+i*3])}ribbon(P,w=>.3+1.7*Math.sin(Math.PI*w)**.7,i===1?SUNC:c,.95*A)}for(let i=0;i<4;i++){const b=i*1.571+p*2.4;noteAt(Math.cos(b)*96*u,Math.sin(b)*36*u-28*p-8,i%2?SUNC:c,.72+.14*Math.sin(b),A,i%2)}sparks(p,8,{n:8,r:120,up:36,c})}];
function drawTies(t){for(const q of mobs){if(!q.linkAt)continue;const p=(t-q.linkAt)/TIE;if(p<0||p>=1||Math.abs(q.x-cam.x)>1200)continue;
  if(q.tie?.[0]!==q.linkAt){const w=nums.findLast(w=>w.big===1&&Math.abs(w.t0-q.linkAt)<.03&&LINK_KEYS.some(k=>LINKS[k].n===w.s));q.tie=[q.linkAt,w?LINK_KEYS.findIndex(k=>LINKS[k].n===w.s):-1,q.x,q.y-Math.min(q.h,170)*.5]}
  const[,k,x,y]=q.tie;if(k<0)continue;g.save();g.translate(x,y);const z=MOBS[q.k].boss?1.25:.95;g.scale(z,z);fxDim=1;TIES[k](1-(1-p)**3,p,(1-p**2.2)*(calm?.75:1));g.restore()}}
/* 연꽃잎: 속이 비치는 빛 꽃잎 두 가지 */
const duetPetal=[['#fffdf0','#ffe3a0','#e9ac58'],['#f2fffb','#8fe6d6','#2f9c9c']].map(([a,b,d])=>fxArt(52,124,26,118,q=>{const P='M0 0C-15 -14 -25 -46 -19 -72C-15 -92 -6 -104 0 -114C6 -104 15 -92 19 -72C25 -46 15 -14 0 0Z',m=q.createLinearGradient(0,-114,0,0);m.addColorStop(0,a);m.addColorStop(.34,b+'c8');m.addColorStop(.8,d+'70');m.addColorStop(1,d+'00');ink(q,P,m);q.save();q.clip(new Path2D(P));const v=q.createLinearGradient(-22,0,22,0);v.addColorStop(0,'#ffffff70');v.addColorStop(.34,'#ffffff00');v.addColorStop(.7,'#ffffff00');v.addColorStop(1,d+'70');q.fillStyle=v;q.fillRect(-26,-118,52,120);for(const x of[-9,-4,0,4,9])ink(q,`M${x*.3} -8C${x*1.1} -40 ${x*1.2} -70 ${x*.2} -106`,null,x?'#ffffff40':'#ffffff90',x?.7:1.1);q.restore()}));
/* 합동 궁극기: 두 줄기 빛이 휘감아 오르고 연꽃이 피어요 */
const LOTUS=[[-1.42,1,.78],[1.42,1,.78],[-1.08,1,.92],[1.08,1,.92],[-.72,1,1.04],[.72,1,1.04],[-.48,0,1.02],[.48,0,1.02],[-.95,0,.72],[.95,0,.72],[0,0,1.16],[-.22,0,.86],[.22,0,.86],[0,0,.62]];
function drawDuet(s,p,t){const u=calm?1:1-(1-p)**4,A=1-sm(.45,1,p),H=410;fxDim=1;g.save();g.translate(s.x,s.y);
  pool(SUNC,0,0,330*u,.6*A);runeAt('bard',SUNC,0,2,210*u,p*.9,.6*A);runeAt('hunter','#8fe6d6',0,2,300*u,-p*.6,.4*A);
  const w=calm?.45:.4+.6*Math.sin(Math.min(1,p*1.6)*Math.PI*.5);fxDraw('shaft',SUNC,0,0,-H*.5,230*w,H*1.04,.42*A,0,1);fxDraw('shaft','#fff2c4',0,0,-H*.42,84*w,H*.88,.38*A,0,1);
  for(let k=0;k<2;k++){const c=k?'#7fe0f0':'#ffc25a',P=[],n=fxLean?14:26,top=calm?1:Math.min(1,p*2.4);for(let i=0;i<=n;i++){const v=i/n*top,a=v*8.4+k*Math.PI+(calm?0:p*4.8);P.push([Math.cos(a)*(122-74*v),-v*H*.92+Math.sin(a)*16])}ribbon(P,q=>.2+6*Math.sin(Math.PI*clamp(q,0,1))**.8*(1-p*.45),c,.9*A);const e=P.at(-1);halo(c,e[0],e[1],42,.8*A)}
  duetSeeds(p,A);
  const z=.45+.83*u;for(const[a,c,l]of LOTUS){g.save();fxA((c?.84:.7)*A);g.translate(0,2);g.rotate(a*(.3+.7*u)+(calm?0:Math.sin(t*1.8+a*3)*.02));g.scale(l*z,l*z);put2(duetPetal[c]);g.restore()}halo(SUNC,0,-22*z,70*z,.75*A);
  if(!calm)motes(p*3.2,s.x%7,{n:12,x:0,y:-10,w:130*u,h:300,c:SUNC,s:1.4,a:A});
  // 기술 이름이 떠오른 다음에만 짧게. 방 제목을 띄우면 휴대폰에서 보스 안내가 가려져요.
  const a=sm(.30,.42,p)*(1-sm(.76,.95,p));
  if(a>0){
    const Y=-252,sz=fz(19);
    fxA(a);g.textAlign='center';g.lineJoin='round';g.font=`700 ${sz}px "Gowun Batang",serif`;
    g.lineWidth=5;g.strokeStyle='#07212ce6';g.strokeText('합동 궁극기',0,Y);
    g.fillStyle='#ffedba';g.fillText('합동 궁극기',0,Y);
    for(const j of[-1,1])glint(g,j*(g.measureText('합동 궁극기').width/2+13),Y-sz*.36,10)
  }
  g.restore()}

/* 궁극기를 이어 쓸 수 있을 때 내 곁에 꽃잎 둘이 열려요. 적의 예고보다 먼저 그려요. */
function drawDuetCue(t){
  const left=duetLeft(t);if(!left)return;
  const a=calm?.8:.78+.2*Math.cos(left*TAU),y=me.y-44;
  g.save();fxDim=1;
  for(const side of[-1,1]){
    const x=me.x+side*(48+(calm?0:4*Math.sin(left*3)));
    halo(side<0?'#8fe6d6':SUNC,x,y,31,a*.68);
    g.save();g.translate(x,y+10);g.rotate(side*.62);g.scale(.24,.24);
    fxA(a);put2(duetPetal[side<0?1:0]);g.restore();
    fxA(a);glint(g,x+side*15,y-13,8)
  }
  g.restore()
}

/* 합쳐지기 직전. 두 사람에게서 한 줄기씩 올라와 두 번째 사람이 선 자리에 닿아요. */
FXJOB.duetIn=(s,p)=>{
  const u=sm(0,1,p),alpha=sm(0,.14,p);
  if(calm){halo(SUNC,s.x,s.y-50,78,.56*alpha);return}
  for(let i=0;i<2;i++){
    const c=i?'#8fe6d6':SUNC,sign=i?1:-1,x=i?s.bx:s.from,y=(i?s.by:s.ay)-52;
    const h=Math.min(190,94+Math.abs(x-s.x)*.24),P=[],n=fxLean?9:18;
    for(let j=0;j<=n;j++){
      const v=u-(1-j/n)*Math.min(.53,u),arc=Math.sin(Math.PI*v);
      P.push([lerp(x,s.x,v)+sign*arc*84,lerp(y,s.y-46,v)-arc*(h+sign*18)])
    }
    const [X,Y]=P[n];
    ribbon(P,v=>.3+v*v*5,c,alpha*(1-.72*u**8));
    halo(c,X,Y,44,alpha*.9);fxA(alpha);glint(g,X,Y,16+6*u)
  }
};
FXGLOW.duetIn=(s,p)=>[s.x,s.y-48,165,SUNC,.55*p];

/* 연꽃의 끝에 작은 불씨가 맺혀 흩어져요. 옆으로 번져도 캐릭터 가운데는 비워 둬요. */
function duetSeeds(p,A){
  if(calm||p<.12)return;
  const n=fxN(14);
  for(let i=0;i<n;i++){
    const v=clamp((p-.12-(i%4)*.045)/.74,0,1),b=(i*.618)%1,side=i%2?1:-1;
    const alpha=sm(0,.12,v)*(1-sm(.46,1,v))*A;
    if(alpha<.03)continue;
    const x=side*(60+(82+122*b)*(1-(1-v)**2)),y=-24-(80+86*b)*Math.sin(Math.PI*.78*v)-55*v;
    g.save();g.translate(x,y);g.rotate(side*(.65+v*3.3+b));g.scale(.09+.08*b,.16+.12*b);
    fxA(alpha*.88);put2(duetPetal[i%2]);g.restore();
    fxA(alpha);glint(g,x,y,6+5*b)
  }
}
