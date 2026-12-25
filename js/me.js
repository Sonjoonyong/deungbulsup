/* ===== 여럿 사이에서 나를 알아보기 =====
   내 캐릭터만 빛 테두리를 두르고, 발밑 고리와 머리 위 표시가 무엇보다 위에 그려져요. 규칙과 판정은 건드리지 않아요 */
/* 내 빛 색. 산호빛은 적의 붉은 공격과 헷갈리니 흰빛을 많이 섞어요 */
const myHue=()=>me.c===2?'#ffe3d6':COLORS[me.c]||COLORS[0];
/* 막 들어왔을 때, 다시 일어났을 때, 순간이동한 뒤에 한 번 반짝여요 */
const ME1={at:-9,ep:-1,down:0,x:0,y:0,top:0};
function meNow(n){
  const jump=Math.hypot(me.x-ME1.x,me.y-ME1.y)>190&&!(me.dash>0);if(introBoss())ME1.ep=-1; // 보스가 등장하는 장면이 끝나고 나를 비출 때 반짝여요
  else if(ME1.ep!==R.ep||ME1.down&&!me.down||jump&&n-ME1.at>1.2){ME1.at=n;ME1.ep=R.ep}
  ME1.down=me.down;ME1.x=me.x;ME1.y=me.y}
/* 몸 둘레의 얇은 빛: 작은 캔버스에 나를 한 번 그리고, 한 색으로 물들인 그림자를 둘레에 찍어요 */
const meArt=mk(8,8),meEdge=mk(8,8),MEBOX=[190,210,95,168];
function meBake(t,K){
  const k=Math.min(K,2),w=Math.ceil(MEBOX[0]*k),h=Math.ceil(MEBOX[1]*k),a=meArt.getContext('2d'),b=meEdge.getContext('2d');
  if(meArt.width!==w||meArt.height!==h){meArt.width=meEdge.width=w;meArt.height=meEdge.height=h}
  a.setTransform(1,0,0,1,0,0);a.clearRect(0,0,w,h);a.setTransform(k,0,0,k,MEBOX[2]*k,MEBOX[3]*k);a.save();const z=rel(me,'giant')?REL.giant.size:1;a.scale(z,z);hero(a,me,t);a.restore();
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='copy';b.drawImage(meArt,0,0);b.globalCompositeOperation='destination-in';b.drawImage(meArt,0,0);b.drawImage(b.canvas,0,0); // 옅게 번진 빛은 빼고 몸만 남겨요
  b.globalCompositeOperation='source-in';b.fillStyle='#04121c';b.fillRect(0,0,w,h);b.globalCompositeOperation='source-over'}
const meTint=c=>{const b=meEdge.getContext('2d');b.globalCompositeOperation='source-atop';b.fillStyle=c;b.save();b.setTransform(1,0,0,1,0,0);b.fillRect(0,0,meEdge.width,meEdge.height);b.restore();b.globalCompositeOperation='source-over'};
/* 열몇 번 겹쳐 찍으니 빈 가장자리는 빼요: [왼쪽, 위, 너비, 높이]의 비율. 휘두르지 않을 때, 휘두를 때, 커졌을 때. 여섯 직업의 모든 모습과 자세를 재서 여유를 둔 값이에요 */
const MECUT=[[.09,.13,.82,.76],[0,.13,1,.87],[0,0,1,1]];let meCut=MECUT[2];
/* 대검은 칼이 길어서 더 넓게 잡아요 */
const MESWORD=[300,290,150,205],MEWIDE=[[.1,.17,.62,.69],[0,0,1,1]],MESIZE=[...MEBOX];
function meFit(big,act){const L=me.r==='sword'?MESWORD:MESIZE;if(MEBOX[0]!==L[0])L.forEach((v,i)=>MEBOX[i]=v);meCut=L===MESWORD?MEWIDE[big||act||me.chg?1:0]:MECUT[big?2:act?1:0]}
const meStamp=(c,x,y)=>{const[l,u,w,h]=meCut,[W,H,X,Y]=MEBOX;g.drawImage(c,l*c.width,u*c.height,w*c.width,h*c.height,me.x-X+l*W+x,me.y+2-Y+u*H+y,w*W,h*H)};
/* 발밑의 고리: 앞쪽 반은 몸 앞, 뒤쪽 반은 몸 뒤 */
function meRing(n,front){
  const y=(me.g?me.y:ground(me.x))+2,far=clamp(1-(y-2-me.y)/300,.35,1),c=myHue(),u=Math.max(1,1.15/sc),R0=33;
  g.save();g.translate(me.x,y);g.scale(1,.24);g.lineCap='round';const p=new Path2D();p.arc(0,0,R0,front?.02:Math.PI,front?Math.PI-.02:TAU);
  for(const[w,C,a]of[[7*u,'#04121c',.42],[4.2*u,c,.95],[1.5*u,'#ffffff',.95]]){g.globalAlpha=a*far;g.strokeStyle=C;g.lineWidth=w;g.stroke(p)}g.restore()}
/* 화면의 거의 맨 위에서 부르는 그림: 이펙트와 적의 예고 다음 */
function drawMeUp(n,t,K,many){
  const pal=many||!camp()&&fx.length>3,gone=(me.hide||0)>n||ghostly(me,n);
  if(me.down){meRing(n,0);meRing(n,1);return}
  if(!pal){if(!camp()&&!gone){g.save();g.globalAlpha=.4;g.translate(me.x,me.y+2);relScale(me);hero(g,me,t);g.restore()}return}
  meFit(rel(me,'giant')||growing(me)||evoSize(me)!==1,me.an||me.dash>0);meBake(t,K);g.save();g.globalCompositeOperation='source-over';if(!gone)meRing(n,0);
  const r=Math.max(2.3,2.2/sc),around=(R,m,a)=>{g.globalAlpha=a;for(let i=0;i<m;i++){const v=(i+.5)/m*TAU;meStamp(meEdge,Math.cos(v)*R,Math.sin(v)*R)}};if(!gone)around(r+1.5,quality<.7?4:6,.3);meTint(mix(myHue(),'#ffffff',.18));around(r,quality<.7?6:8,gone?.4:1);
  g.globalAlpha=gone?.45:1;meStamp(meArt,0,0);g.restore();g.globalAlpha=1;meRing(n,1)}
/* 한 번 반짝: 고리가 나에게로 모이고 빛기둥이 가늘게 서요 */
function meFlash(n){const p=(n-ME1.at)/1.05;if(p<0||p>=1)return;const c=myHue(),u=1-(1-p)**3,y=me.y-42;g.save();
  fxDim=1;g.globalCompositeOperation='lighter';fxDraw('shaft',c===COLORS[0]?'#dfeaff':c,0,me.x,me.y-150,86*(1-p*.5),330,.55*(1-p)*Math.min(1,p*8),0,1);g.globalCompositeOperation='source-over';
  const r=lerp(calm?60:128,46,u);for(const[w,C,a]of[[5,c,.5],[1.8,'#ffffff',1]]){g.globalAlpha=a*Math.min(1,(1-p)*2.2);g.strokeStyle=C;g.lineWidth=w/Math.min(1,sc);g.beginPath();g.arc(me.x,y,r,0,TAU);g.stroke()}g.restore();g.globalAlpha=1}
/* 머리 위 표시. 숫자와 이름보다도 위에 그려요 */
const mePin=(s,c)=>{g.lineJoin='round';const p=new Path2D('M-9.5 -13.5H9.5L0 0Z');g.save();g.scale(s,s);g.strokeStyle='#04121cd0';g.lineWidth=7;g.stroke(p);g.strokeStyle='#ffffff';g.lineWidth=3.4;g.stroke(p);g.fillStyle=c;g.fill(p);g.restore()};
function drawMeTop(n,L,T,F){
  meNow(n);if(introBoss())return;const c=myHue(),s=Math.max(1,.88/sc),b=calm?0:Math.sin(n*4)*2;
  const X=clamp(me.x,L+26*s,L+vw-26*s),Y=clamp(me.y-40,T+70*s,T+vh-40*s);g.textAlign='center';
  if(Math.abs(X-me.x)>50||Math.abs(Y-(me.y-40))>90){g.save();g.translate(X,Y);g.rotate(Math.atan2(me.y-40-Y,me.x-X)-Math.PI/2);g.translate(0,8+b);mePin(1.5*s,c);g.restore();ME1.at=Math.max(ME1.at,n-.02);return} // 화면 밖: 가장자리 화살표. 돌아오면 반짝여요
  meFlash(n);if(!me.down){const y=ME1.top;g.font=F(16);g.lineJoin='round';g.lineWidth=4.5;g.strokeStyle='#04060ad8';g.strokeText(me.name,me.x,y-9);g.fillStyle='#ffffff';g.fillText(me.name,me.x,y-9)}
  g.save();g.translate(me.x,(me.down?me.y-50:ME1.top-fz(16)-11)+b);mePin(s*(allies().length?1.12:.85),c);g.restore()}

/* ----- 같은 빛, 두 명으로 보이는 나 ----- */
/* 들어온 때를 함께 알려서, 빛 색이 겹치면 나중에 온 사람의 색만 바꿔요. 모두의 화면에서 같은 색으로 보여요 */
const LIGHTS=['달빛','금빛','산호빛','새싹빛','하늘빛','보랏빛'];
const cameAt=o=>o.jt||0,later2=o=>cameAt(o)<me.jt||cameAt(o)===me.jt&&o.u<uid;
const meNews=()=>({jt:me.jt||=Date.now(),id:me.pid||undefined,pv:PATCH});
function hearWho(o,p){o.pv=seePatch(p.pv);o.jt=num(p.jt,0,9e15);o.id=typeof p.id==='string'?p.id.slice(0,13):''}
function whoTick(){
  if(!me.in)return;const T=performance.now(),L=[...S.others.values()];
  /* 새로고침해서 돌아온 사람의 옛 모습은 소식이 끊긴 채 몇 초 동안 서 있어요. 같은 사람의 새 모습이 있으면 바로 치워요 */
  for(const q of L)if(q.id&&T-q.at>1500&&(q.id===me.pid&&cameAt(q)<me.jt||L.some(o=>o!==q&&o.id===q.id&&cameAt(o)>cameAt(q)))){S.others.delete(q.u);NET.drop?.(q.u)}
  const P=[...S.others.values()].filter(o=>o.heard&&o.u!==GHOST);
  if(P.some(o=>o.c===me.c&&later2(o))){const c=[1,4,3,5,0,2].find(c=>!P.some(o=>o.c===c));if(c!==undefined){me.c=c;me.acted=1;toast(`같은 빛을 고른 친구가 있어 ${LIGHTS[c]}으로 바뀌었습니다`)}}}
setInterval(whoTick,600);
/* 방에 들어설 때 서로 다른 자리에 서요 */
const standAt=()=>{const L=[uid,...allies().filter(o=>o!==bot).map(o=>o.u)].sort();return Math.min(5,L.indexOf(uid))};
