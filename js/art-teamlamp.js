/* ===== 함께 키우는 큰 등불의 그림 =====
   크기는 갈래 넷의 단계를 모두 합친 수로 여섯 가지(LSIZE). 단계 하나마다 그 갈래 색의 작은 빛이 하나씩 늘어 등불을 돌아요.
   움직이지 않는 몸은 크기마다 한 번만 그려 두고, 불꽃과 빛만 매번 그려요. 규칙은 없어요 */
const LSIZE=[[120,20],[165,27],[215,36],[270,46],[325,57],[385,70]]; // [높이, 유리의 반지름]
const lampTier=()=>{const s=lampSum();return s<1?0:s<2?1:s<4?2:s<7?3:s<10?4:5},lampTop=()=>LSIZE[lampTier()][0];
const BIGLAMP=LSIZE.map(([H,r],T)=>art2(180+T*46,H+70,90+T*23,H+48,q=>{
  const y0=-H+r*1.35,k=r/20; // y0=유리의 가운데
  /* 돌 받침 */
  for(let i=0;i<2+(T>>1);i++){const w=30+T*9-i*(9+T),y=6-i*11;ink(q,`M${-w} ${y}L${-w+4} ${y-12}H${w-4}L${w} ${y}Z`,grad(q,y-12,y,'#93a79f','#4f6c6b','#2c4543'),'#0f2126',2)}
  /* 서로 감아 오르는 뿌리 기둥 */
  const b=-8-T*5,e=y0+r*1.05,w=5+T*2.1;for(const[s,c]of[[-1,'#5b4636'],[1,'#7a604a']]){const d=`M${s*(12+T*6)} ${b+4}C${s*(4+T*5)} ${lerp(b,e,.3)} ${-s*(9+T*3)} ${lerp(b,e,.55)} ${s*(5+T*2)} ${lerp(b,e,.8)}S${-s*4} ${e} ${s*r*.5} ${e-2}`;ink(q,d,null,'#150f12',w+4);ink(q,d,null,c,w);ink(q,d,null,'#d8b58a44',w*.25)}
  for(let i=0;i<2+T*2;i++){const s=i%2?1:-1,y=lerp(b,e,.12+i*.8/(2+T*2));sprig(q,s*(7+T*2),y,11+T*2,s*1.1,'#2c8a6c','#a8eca0')}
  /* 작은 등불을 다는 가지: 클수록 많아요 */
  for(const[s,u,l]of lampArms(T)){const y=lerp(b,e,u),d=`M${s*3} ${y}Q${s*l*.6} ${y-4} ${s*l} ${y-l*.42}`;ink(q,d,null,'#150f12',5+T*.7);ink(q,d,null,'#7a604a',2.6+T*.5)}
  /* 유리를 감싼 틀과 지붕 */
  oval(q,0,y0,r+3,r*1.16+3,'#10202a');oval(q,0,y0,r,r*1.16,'#1c3340');
  for(const x of[-.62,0,.62])ink(q,`M${x*r*.6} ${y0-r*1.14}Q${x*r*1.7} ${y0} ${x*r*.6} ${y0+r*1.14}`,null,'#b98d4c',1.4+k*.6);
  ink(q,`M${-r*.8} ${y0+r*1.02}H${r*.8}L${r*.58} ${y0+r*1.34}H${-r*.58}Z`,grad(q,y0+r,y0+r*1.34,'#e0b56a','#7a5426'),'#1a1012',2);
  ink(q,`M${-r*1.16} ${y0-r*.86}Q${-r*.3} ${y0-r*1.2} 0 ${y0-r*1.86}Q${r*.3} ${y0-r*1.2} ${r*1.16} ${y0-r*.86}Q0 ${y0-r*1.12} ${-r*1.16} ${y0-r*.86}Z`,grad(q,y0-r*1.86,y0-r*.86,'#e8c27a','#8a622e','#4a3018'),'#1a1012',2.2);
  oval(q,0,y0-r*1.9,2+k*1.6,2.4+k*1.9,'#ffe2a0');if(T>2)for(const s of[-1,1])ink(q,`M${s*r*1.1} ${y0-r*.88}q${s*r*.34} ${-r*.1} ${s*r*.3} ${-r*.5}`,null,'#c99a52',2+k*.5);
  mossOn(q,-22-T*7,-4,12+T*2);mossOn(q,20+T*6,-6,10+T*2)}));
function lampArms(T){return[[-1,.42,34],[1,.56,38],[-1,.68,46],[1,.8,50],[-1,.9,64],[1,.98,68]].slice(0,[0,1,2,4,6,6][T]).map(([s,u,l])=>[s,u,l*(.8+T*.13)])}
/* 갈래의 단계를 자란 순서와 상관없이 한 줄로: [타는 불, 타는 불, 잇는 불…]의 색 */
const lampHues=()=>FLAMES.flatMap((q,i)=>Array(flameAt(TL.p[i])).fill(q.c));
/* 휴대폰은 화면이 낮아서, 다 자란 등불이 잘리지 않게 조금 줄여요 */
const lampFit=()=>Math.min(1,(vh-(touch?265:215))/lampTop());
function drawTeamLamp(n,lights){
  const x=lampX2(),y=ground(x),T=lampTier(),[H,r]=LSIZE[T],t=calm?0:n,y0=-H+r*1.35,hue=lampHues(),lit=hue.length>0,age=n-TL.glad,pop2=age<1?0:Math.max(0,1-(age-1)/1.6),wake=voteDue()&&!!TL.woke,b=-8-T*5,e=y0+r*1.05;
  const main=lit?FLAMES[TL.p.indexOf(Math.max(...TL.p))].c:'#7ab8ff';
  g.save();g.translate(x,y+4);{const f=lampFit();g.scale(f*(1+pop2*.07*Math.sin(age*14)),f*(1+pop2*.07*Math.sin(age*14+1.4)))}
  shine(g,main,0,y0,r*(lit?4.6:2.2)+(wake?26+8*Math.sin(t*3):0),lit?.75:.35);put2(BIGLAMP[T]);
  if(lit||wake){g.globalCompositeOperation='lighter';shine(g,main,0,y0+r*.2,r*1.5,.8);g.globalCompositeOperation='source-over';
    /* 유리 속의 불: 자란 갈래마다 제 색의 불꽃이 하나씩 */
    const L=FLAMES.map((q,i)=>[q.c,flameAt(TL.p[i])]).filter(q=>q[1]);if(!L.length)L.push(['#7ab8ff',1]);L.sort((a,b)=>b[1]-a[1]).forEach(([c,l],i)=>{const X=(i%2?1:-1)*Math.ceil(i/2)*r*.42,h=r*(.75+l*.13)*(1+.08*Math.sin(t*7+i*2)),w=r*(.26+l*.035),sw=Math.sin(t*3.1+i*1.7)*r*.1;for(const[z,col]of[[1,c],[.56,mix(c,'#ffffff',.72)]])path(g,`M${X} ${y0+r*.86}C${X-w*1.5*z} ${y0+r*.6} ${X-w*z} ${y0+r*.86-h*.6*z} ${X+sw*z} ${y0+r*.86-h*1.35*z}C${X+w*1.1*z} ${y0+r*.86-h*.55*z} ${X+w*1.5*z} ${y0+r*.6} ${X} ${y0+r*.86}Z`,col)})}
  g.globalAlpha=.22;oval(g,-r*.38,y0-r*.42,r*.13,r*.3,'#ffffff',.25);g.globalAlpha=1;
  /* 가지에 매달린 작은 등불 */
  lampArms(T).forEach(([s,u,l],i)=>{const X=s*l,Y=lerp(b,e,u)-l*.42,c=hue[(i*3+1)%(hue.length||1)]||main;g.save();g.translate(X,Y);g.rotate(Math.sin(t*1.3+i*1.1)*.1);shine(g,c,0,20,26+T*3,.7);g.drawImage(lanternArt,-10,2,20,29);g.restore()});
  /* 단계 하나마다 도는 빛 하나 */
  hue.forEach((c,i)=>{const N=hue.length,a=t*(.5+.12*(i%2))*(i%2?1:-1)+i/N*TAU,R2=r*1.55+(i%3)*r*.3,X=Math.cos(a)*R2,Y=y0+Math.sin(a)*R2*.42+Math.sin(t*1.7+i)*3;shine(g,c,X,Y,12+T,.95);oval(g,X,Y,2.4+T*.25,2.4+T*.25,'#fffdf2')});
  if(!calm&&lit)for(let i=0;i<4+T*2;i++){const u=(n*.22+i/(4+T*2))%1;g.globalAlpha=Math.sin(u*Math.PI)*.8;oval(g,Math.sin(i*2.3+u*4)*(r+8),y0-r*1.2-u*(50+T*16),1.8,1.8,hue[i%hue.length])}
  g.globalAlpha=1;g.restore();lights.push([x,y+y0*lampFit(),lit?170+T*62:120,main,lit?.95:.6])}
/* 떨어진 불씨와, 불씨를 가진 적의 표시. 주황색 '흩어진 불씨'나 도깨비불과 헷갈리지 않게 푸른 별 모양이에요 */
const blueArt=fxArt(56,64,28,40,q=>{shine(q,'#4f97ff',0,-6,26,.7);ink(q,'M0 -36C2 -17 6 -11 24 -6C6 -1 2 5 0 22C-2 5 -6 -1 -24 -6C-6 -11 -2 -17 0 -36Z',grad(q,-36,22,'#cfe4ff','#5aa0ff','#2a5fd8'));ink(q,'M0 -25C1 -13 4 -9 13 -6C4 -3 1 1 0 11C-1 1 -4 -3 -13 -6C-4 -9 -1 -13 0 -25Z','#eaf4ff');oval(q,0,-6,3.6,4.6,'#ffffff')});
function drawBlues(n,vis,lights){
  for(const b of blues){if(!vis(b.x,60))continue;const left=R.clear?9:LAMPR.fade-(n-b.t),k=left<3?.55+.45*Math.sin(n*(left<1.4?26:14)):1,s=(.72+.28*clamp(left/4,0,1))*(calm?1:1+.07*Math.sin(n*8+b.j));
    shine(g,'#3f8cff',b.x,b.y+4,58*s,k);g.save();g.translate(b.x,b.y+10+(calm?0:Math.sin(n*3+b.j)*2));g.scale(s,s);g.globalAlpha=.35+.65*k;put2(blueArt);g.restore();
    if(!R.clear){hoop(b.x,b.y+4,29,'#8fc0ff',1.6,.85,clamp(left/LAMPR.fade,0,1));g.globalAlpha=1}
    lights.push([b.x,b.y,110,'#6db4ff',.8*k])}}
/* 적 머리 위의 표시, 넣을 때 날아가는 불씨, 투표 중인 갈래들 */
function labelLamp(n,vis,F){
  if(camp())return;
  if(!R.clear&&TL.slots.length)for(const q of alive())if(hasBlue(q)&&vis(q.x,60)&&!q.hid&&!MOBS[q.k].still){const y=q.y-q.h-(MOBS[q.k].boss||q.chief?70:q.el?66:30)+(calm?0:Math.sin(n*4+q.id)*3);shine(g,'#6db4ff',q.x,y-8,22,.8);g.save();g.translate(q.x,y);g.scale(.5,.5);put2(blueArt);g.restore()}
  for(const s of fx)if(s.k==='blue'){const p=clamp((n-s.t0)/s.d,0,1),u=p*p*(3-2*p),X=lerp(s.x,s.X,u),Y=lerp(s.y,s.Y,u)-Math.sin(u*Math.PI)*120;shine(g,'#6db4ff',X,Y,26,1);g.save();g.translate(X,Y+6);g.scale(.5,.5);put2(blueArt);g.restore()}
  if(!voteDue()||!TL.woke||!vis(lampX2(),260))return;
  const x=lampX2(),y=Math.max(ground(x)-lampTop()*lampFit()-52,Math.min(cam.y+vh*.5,touch?175:Math.max(118,126/sc))-vh+(touch?74:44)),N=countVotes(),V=voters();
  FLAMES.forEach((q,i)=>{if(flameFull(i))return;const X=x+(i-1.5)*62,on=TL.vote===i,s=on?1.15:1;g.save();g.translate(X,y);g.scale(s,s);shine(g,q.c,0,0,34,N[i]?.8:.35);path(g,'M0 -23L20 -11V11L0 23L-20 11V-11Z','#07090de6',on?'#fff6dc':q.c,on?2.6:1.6);g.save();g.scale(.95,.95);g.translate(-12,-12);g.lineCap=g.lineJoin='round';path(g,q.i,null,q.c,1.9);g.restore();g.restore();
    V.filter(e=>voteOf(e)===i).forEach((e,j)=>{oval(g,X-15+(j%4)*10,y+34+(j>>2)*11,4.2,4.2,'#04060a');oval(g,X-15+(j%4)*10,y+34+(j>>2)*11,3.2,3.2,COLORS[e.c])})});
}
