/* ===== 끝없는 무리의 그림: 문, 잡은 수, 한꺼번에 날아가는 적 ===== */
GLYPH.horde='M-19 15Q-19 4 -11 4Q-3 4 -3 15M3 15Q3 4 11 4Q19 4 19 15M-8 0Q-8 -10 0 -10Q8 -10 8 0M-16 5L-18 -2M-6 5L-4 0M6 5L4 0M16 5L18 -2M-6 -8L-9 -16M6 -8L9 -16';GHUE.horde='#dfe6f5';
/* 문 너머에 빼곡한 그림자. 눈은 매번 깜빡여요 */
const HERD=Array.from({length:17},(_,i)=>{const r=rngOf(i*31+7),b=i<7?0:i<13?1:2;return{x:[-42,-36,-26][b]+(i-[0,7,13][b])*[14,14.5,17][b]+(r()-.5)*4,y:[-34,-17,2][b]-r()*5,s:[.74,.92,1.12][b],e:r(),b}}).sort((a,b)=>a.b-b.b);
const herdArt=art2(140,130,70,116,q=>{q.save();q.clip(new Path2D(ARCH));for(const h of HERD){q.save();q.translate(h.x,h.y);q.scale(h.s,h.s);ink(q,`M-12 14C-15 -2 -11 -13 ${-9+h.e*3} -22L-3 -15H3L${8-h.e*3} -23C12 -12 15 -2 12 14Z`,['#26324a','#18223a','#0c1326'][h.b],['#5a6c8e','#46587a','#33446a'][h.b],1.3);q.restore()}q.restore()});
/* 문 위의 표시: 보상 세 단계를 뜻하는 금빛 마름모 셋 */
const lozenge=(q,x,y,r,on=1)=>{ink(q,`M${x} ${y-r}L${x+r*.72} ${y} ${x} ${y+r} ${x-r*.72} ${y}Z`,on?'#f3cf86':'#0b0e14cc',on?'#6a4a1c':'#b7a67e',1.4)};
const drawHerd=(n,open)=>{g.globalAlpha=open?1:.6;put2(herdArt);if(open){g.globalCompositeOperation='lighter';for(const[i,h]of HERD.entries()){const wink=calm?1:Math.sin(n*(1.1+h.e)+i*2.3)>-.9?1:.12;for(const s of[-1,1]){const x=h.x+(s*4.2+(calm?0:Math.sin(n*.7+i)*1.2))*h.s,y=h.y-7*h.s;oval(g,x,y,2*h.s,1.5*h.s*wink,'#ffe2a0')}}g.globalCompositeOperation='source-over'}
  for(const i of[-1,0,1])lozenge(g,i*17,-184+Math.abs(i)*5,i?8.500:11);g.globalAlpha=1};

/* ----- 잡은 수: 왼쪽 가운데. 큰 숫자 아래로 보상 단계, 그 아래 연속 처치 ----- */
const hordeSpot=()=>{if(now()>hordeSpot.t){hordeSpot.t=now()+1;const h=$('hud'),p=$('party');hordeSpot.x=h.offsetLeft+p.offsetLeft+8;hordeSpot.y=p.offsetTop+p.offsetHeight}return hordeSpot};hordeSpot.t=0;
function drawHordeHud(n,K){
  if(!swarm()||!me.in||now()-R.at<2.2||R.clear&&n-R.clearAt>3.4)return;const S=hordeSpot(),low=vh*sc<=480,px=1/sc,z=(low?38:56)*px,x=Math.max(S.x,low?14:30)*px,y=Math.max(S.y+(low?34:52),vh*sc*(low?.42:.38))*px+z*.2,need=hordeNeed(),k=R.hk|0,p=calm?0:clamp(1-(n-horde.punch)/.16,0,1),w=(low?112:168)*px;
  g.setTransform(K,0,0,K,0,0);g.save();g.textAlign='left';g.lineJoin='round';g.globalAlpha=R.clear?clamp((3.4-(n-R.clearAt))*2,0,1):1;
  const say=(s,X,Y,f,c,lw)=>{g.font=f;g.lineWidth=lw;g.strokeStyle='#04060ac8';g.strokeText(s,X,Y);g.fillStyle=c;g.fillText(s,X,Y)};
  g.save();g.translate(x,y);g.scale(1+.09*p,1+.09*p);const f=`700 ${z}px "Gowun Batang",serif`;say(String(k),0,0,f,p>.5?'#fff6dc':'#f3cf86',4.5*px);const tw=g.measureText(String(k)).width;g.restore();
  say('처치',x+tw+7*px,y,`${(low?13:16)*px}px "Forest Sans",sans-serif`,'#d8cdb0',3*px);
  /* 보상 단계: 가는 금색 선 위의 마름모 셋 */
  const Y=y+(low?13:18)*px,full=need[2],u=clamp(k/full,0,1);g.fillStyle='#04060ab0';g.fillRect(x-1.5*px,Y-2*px,w+3*px,4*px);g.fillStyle='#8a7a52';g.fillRect(x,Y-.6*px,w,1.2*px);g.fillStyle='#f3cf86';g.fillRect(x,Y-1.2*px,w*u,2.4*px);
  for(const v of need)lozenge(g,x+w*v/full,Y,(low?6:8)*px,k>=v);
  /* 연속 처치 */
  const left=HORDE.chain-(n-horde.t);if(horde.n>=5&&left>0&&!R.clear){g.globalAlpha=clamp(left*2.5,0,1);const F=(low?16:21)*px;say(`연속 ${horde.n}`,x,Y+F*1.55,`700 ${F}px "Gowun Batang",serif`,horde.n>=50?'#fff2c4':'#cfe6ea',3.2*px);g.fillStyle='#cfe6ea';g.globalAlpha*=.7;g.fillRect(x,Y+F*1.85,w*.45*left/HORDE.chain,1.6*px)}
  g.restore()}
/* 쓸어버린 순간: 땅을 따라 퍼지는 얇은 빛 */
LAYER.sweepout=0;MOBFX.sweepout=(s,p)=>{const u=snap(p),y=ground(clamp(s.x,0,W)),a=fadeOut(p,.15);halo('#dfe6f5',s.x,s.y,190*u,.34*a);fxDraw('wave','#ffd98a',p,s.x,y,620*u,96*u,.75*a,0,1)};
/* 쓰러진 적: 한 마리마다 다른 높이와 거리로 돌면서 날아가요 */
function flingFall(q,n){const p=(n-q.dead)/.62;if(p>=1)return;const a=MART[q.k],s=q.jolt?.[1]||1,[f,h]=q.fling,z=q.s*(1-p*.35),fade=p<.55?1:(1-p)/.45;g.save();g.globalAlpha=fade;g.translate(q.x+s*300*f*(1-(1-p)**1.6),q.y-q.h/2-(120+130*h)*Math.sin(p*2.5));if(!calm)g.rotate(s*p*(4+3*h));g.scale(q.f*z,z);g.drawImage(p<.16?whiteOf(a):a.c,-a.w/2,-a.h/2,a.w,a.h);g.restore()}
