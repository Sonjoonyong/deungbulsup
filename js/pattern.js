/* ===== 보스의 차례와 피하는 표시 =====
   보스와 중간 보스는 공격을 늘 같은 차례로 써요. 한 바퀴를 보면 다음에 무엇이 올지 알 수 있어요.
   차례는 CYCLE에 적고, 덤 공격과 부하 부르기는 맨 끝에 이어요. 이어 쓰기(COMBO)의 둘은 차례에서도 이웃이에요.
   표시의 뜻은 둘뿐이에요: 진홍은 다치는 자리, 민트는 사는 길(고리=여기 서기, 위로 꺾인 선=뛰어넘기). */
const CYCLE={oldroot:['slam','roots','acorn'],queen:['dust','swoop','pillar'],turtle:['roll','leap','burst'],king:['bounce','clouds','ringshot'],
  stag:['charge','spikes','gulp','rain','nova','gallop'],owl:['swoop','sweep','curtain','dust','eclipse','moonwalk'],
  angler:['tide','lamps','bubble','breach'],knight:['joust','whip','lances','guardup'],spider:['web','zig','glass','drops'],bear:['belly','maul','snow','breath'],moth:['seed','stare','dusk','plunge','floaty','gale']};
const cycleOf=q=>[...new Set([...(CYCLE[q.k]||MOBS[q.k].acts),q.extra,q.extra2,'call'].filter(Boolean))],inTurn=q=>MOBS[q.k].boss||q.chief;
/* L 가운데 앞에 쓴 것(q.pat) 다음 차례. 쓸 수 없는 것은 건너뛰어요. 보통 적은 그대로 아무거나 */
function nextAct(q,L){if(inTurn(q)){const O=cycleOf(q),i=O.indexOf(q.pat);for(let j=1;j<=O.length;j++){const k=O[(i+j)%O.length];if(L.includes(k))return k}}return L[Math.random()*L.length|0]}
/* 어디까지 했는지는 모두가 기억해서, 길잡이가 바뀌어도 이어져요 */
{const f=mobDo;mobDo=(q,k,...a)=>{f(q,k,...a);if(inTurn(q)&&cycleOf(q).includes(k))q.pat=k}}

/* ----- 뛰어넘는 공격: 땅의 띠 위에 위로 꺾인 민트 선. 보스와 중간 보스만 ----- */
const SAFE='#7dffcf';
/* [왼쪽, 오른쪽, 때(0~1)] 목록. 지금 뛰어넘을 것이 없으면 빈 목록 */
const HOPS={
  roots:(q,a,p,u)=>u<1?[[q.x-700,q.x-90,u],[q.x+90,q.x+700,u]]:[],spikes:(q,a,p,u)=>u<1?[[q.x-900,q.x-90,u],[q.x+90,q.x+900,u]]:[],
  charge:(q,a,p,u)=>u<1?[[q.x+q.f*130,q.x+q.f*840,u]]:[],roll:(q,a,p,u)=>u<1?[[q.x+q.f*130,q.x+q.f*620,u]]:[],swoop:(q,a,p,u)=>{if(u>=1)return[];const x=clamp(a.tx-q.f*520,110,W-110);return[[x+q.f*150,x+q.f*1000,u]]},
  gallop:(q,a,p,u)=>u<1?[[q.x+q.f*130,q.x+q.f*860,u]]:[],tide:(q,a,p,u)=>u<1?[[0,W,u]]:[],joust:(q,a,p,u)=>u<1?[[q.x+q.f*130,q.f>0?W-70:70,u]]:[],
  whip:(q,a,p)=>{const i=WHIP.T.findIndex(T=>p<T),t0=i?WHIP.T[i-1]:0;return i<0||i>=(half2(q)?4:3)||whipHi(a,i)?[]:[[q.x-WHIP.r,q.x+WHIP.r,(p-t0)/(WHIP.T[i]-t0)]]},
  belly:(q,a,p,u)=>u<1?[[q.x+q.f*150,q.f>0?W-70:70,u]]:[],snow:(q,a,p,u)=>u<1?[[0,W,u]]:[],glass:(q,a,p,u)=>u<1?[[q.x-830,q.x-90,u],[q.x+90,q.x+830,u]]:[],
  floaty:(q,a,p)=>{const T=FLOAT.T.find(T=>p<T),u=T?1-(T-p)/FLOAT.warn:0;return u>0?[[0,W,u]]:[]}};
function hopMark(x0,x1,u){const a=Math.max(Math.min(x0,x1),cam.x-vw/2-20,60),b=Math.min(Math.max(x0,x1),cam.x+vw/2+20,W-60);if(b-a<40)return;
  g.save();g.lineJoin='round';g.lineCap='round';for(const[c,w,k]of[['#04121c',4.6,.5],[SAFE,2,1]]){g.strokeStyle=c;g.lineWidth=w;for(const j of[0,1]){g.globalAlpha=(j?.45:.95)*k*(.35+.65*clamp(u*1.6,0,1));g.beginPath();for(let x=Math.ceil(a/170)*170;x<b;x+=170){const y=ground(x)-58-j*13-(calm?0:7*u);g.moveTo(x-13,y+8);g.lineTo(x,y);g.lineTo(x+13,y+8)}g.stroke()}}g.restore()}
/* ----- 달려드는 보스: 달리는 동안에도 남은 앞길이 끝까지 보여요. [달리기가 끝나는 때, 띠의 굵기] ----- */
const RUNS={charge:[1.75,34],roll:[2.75,30],joust:[9,32],belly:[9,32],gallop:[0,34]};
const runTell=(q,a,p)=>{const r=RUNS[a.k];if(!r||p<ACT[a.k].w||Math.abs(q.vx)<200)return;const s=Math.sign(q.vx),T=a.k==='gallop'?LEGS.find(l=>p<l[1])?.[1]??p:r[0];band(q.x,clamp(q.x+s*(Math.abs(q.vx)*Math.min(3,T-p)+q.w+30),60,W-60),.6,r[1])};
/* 포자 임금: 뛸 때마다 떨어질 자리 */
const landTell=(q,a,p)=>{if(a.k==='bounce'&&p>=.8&&a.to!==undefined){const T=.8+(q.g?a.no:a.no-1)*.92;band(a.to-150,a.to+150,clamp(1-(T+BOUNCE-p)/(BOUNCE+.17),0,1),24)}};
/* 물기: 돌아선 뒤 두 번째 */
const turnTell=(q,a,p)=>{if(a.k==='bite'){const u=(p-BITE.T[0]-BITE.run-.1)/(BITE.T[1]-BITE.T[0]-BITE.run-.1);if(u>0&&u<1)band(q.x-q.f*(q.w+10),q.x+q.f*BITE.len,u,12)}
  if(a.k==='bound'&&p>BOUND.T[0]+.7&&p<BOUND.T[1]&&q.g){const x=boundTo(q,a);band(q.x-20,x+Math.sign(x-q.x||1)*30,(p-BOUND.T[0]-.7)/(BOUND.T[1]-BOUND.T[0]-.7),10);spot(x,ground(x),(p-BOUND.T[0]-.7)/(BOUND.T[1]-BOUND.T[0]-.7))}};
{const f=drawTells;drawTells=n=>{f(n);
  for(const q of mobs){const a=q.act;if(q.dead||!a||q.stun>n)continue;const p=n-a.t0,w=ACT[a.k].w;turnTell(q,a,p);if(!inTurn(q))continue;landTell(q,a,p);
    runTell(q,a,p);
    for(const[x0,x1,u]of HOPS[a.k]?.(q,a,p,p/w)||[])hopMark(x0,x1,clamp(u,0,1))}}}
