/* ===== 땅에 닿는 스킬: 닿은 순간, 닿은 자리에서 =====
   땅을 치는 스킬은 공중에서 쓰면 곧장 내리꽂히고, 발이 닿은 그때 그 자리에서 그림, 소리, 흔들림, 피해, 기절이 함께 일어나요.
   발판에 닿으면 발판 위예요. 아래를 누르고 있으면 발판을 지나 땅까지 내려가요. 궁극기는 늘 발판을 지나 땅을 쳐요.
   땅에 놓는 것(벽, 덫, 꽃밭, 무대…)도 floorAt으로 발밑에서 처음 만나는 곳에 놓아요. ground(x)는 발판을 모르니 스킬에서 바로 쓰지 않아요. */
/* (x, y) 아래로 처음 만나는 발판. 통통 튀는 버섯은 빼요 */
function shelfAt(x,y){let P=null;for(const p of plats)if(p.k!=='m'&&p.y>=y-6&&p.y<ground(p.x)-3&&Math.abs(x-p.x)<p.w/2+6&&(!P||p.y<P.y))P=p;return P}
const floorAt=(x,y)=>shelfAt(x,y)?.y??ground(clamp(x,0,W));
/* 발판 위면 그 발판의 [왼쪽 끝, 오른쪽 끝], 땅이면 0. 그림이 발판 밖으로 나가지 않게 해요 */
const spanAt=(x,y)=>{const p=shelfAt(x,y);return p&&Math.abs(p.y-y)<8?[p.x-p.w/2,p.x+p.w/2]:0};
/* 땅을 따라 그리는 것의 높이. s.on은 spanAt의 값 */
const footY=(s,x)=>s.on?s.y:ground(clamp(x,0,W)),footIn=(s,x)=>!s.on||x>s.on[0]&&x<s.on[1];
/* 땅이 갈라지는 그림. 몸에서 터지는 것(bodyCrack)은 발밑이 가까울 때만 땅이 갈라져요 */
const crackAt=(x,y,r,d=.6)=>fx.push({k:'crack',x,y,r,d,t0:now(),on:spanAt(x,y)});
const bodyCrack=(x,y,r,d)=>{const Y=floorAt(x,y);if(Y-y<60)crackAt(x,Y,r,d)};
/* (x, y)의 땅에서 up만큼 위까지에 있는지. 땅이면 언덕을 따라가고, 발판이면 그 발판의 높이로 봐요 */
const atFloor=(q,x,y,up)=>y<ground(clamp(x,0,W))-8?q.y>y-up&&q.y-q.h<y+12:q.y>ground(clamp(q.x,0,W))-up;
/* 바닥을 따라 흐르는 것(회오리): 발판 끝에서는 아래로 내려앉아요 */
const sinkTo=(q,dt)=>{const Y=floorAt(q.x,q.y);return Y-q.y<4?Y:Math.min(Y,q.y+520*dt)};
/* 공중에서 놓은 덫과 봉오리가 떨어지는 동안의 높이. q.from=손에서 떠난 높이 */
const dropGap=(q,n)=>{const d=q.y-q.from,T=Math.sqrt(Math.max(0,d)/1900),u=(n-q.t0)/(T||1);return d>10&&u<1?-d*(1-u*u):0};
const SLAM_UP=150; // 땅을 친 힘이 닿는 높이. 피해와 기절이 같은 넓이예요
const slamHit=(o,e,x,y,r,n,big,ult)=>{let c=0;if(o)for(const q of foes())if(Math.abs(q.x-x)<r+q.w&&atFloor(q,x,y,SLAM_UP)){wound(q,n,e,big,ult,x);c++}return c};
const slamStun=(x,y,r,s)=>{for(const q of targets()){const z=q===G?{x:G.x,y:ground(G.x),h:150,w:62}:q;if(Math.abs(z.x-x)<r+(z.w||0)&&atFloor(z,x,y,SLAM_UP))stun(q,s)}};
/* 몸을 가운데로 둥글게 터질 때의 기절. strike와 같은 넓이예요 */
const stunIn=(x,y,r,s)=>{for(const q of alive())if(Math.hypot(q.x-x,q.y-Math.min(q.h/2,60)-y)<r+q.w*.7)stun(q,s)};

/* ----- 내리꽂기 -----
   plunge(누가, 내 것인지, x, y, 뜻, 닿으면(X, Y)). 뜻: hop=땅에서 쓰면 이 빠르기로 뛰었다 찍기, wait=땅에서 쓰면 이만큼 뒤에 그 자리에서,
   at=땅에서 쓴 것이 닿는 때(궁극기), deep=발판을 지나 땅까지, hit=소리와 자세에서 망치가 닿는 때, z=꼬리의 크기.
   아래를 누른 채 쓰면 발판을 지나 땅까지 내려가요(눌림은 움직임 소식에 실려서 친구 화면의 몸도 함께 지나가요).
   쓴 사람 화면: 몸이 실제로 닿을 때 터지고, 닿은 자리를 친구들에게 알려요(SAID.land).
   친구 화면: 알림이 먼저 오면 그 자리에서, 움직임이 먼저 닿으면 닿은 자리에서. 소식이 끊겨도 앞날을 셈한 몸이 닿으면 터지니 빈 채로 남지 않아요. */
const DIVE={v:1150,aim:.07,up:26,long:1.7};
const offFloor=(x,y)=>floorAt(x,y)-y>DIVE.up;
function plunge(e,o,x,y,q,fn){
  const air=q.deep&&!q.at?ground(x)-y>DIVE.up:offFloor(x,y),down=()=>deep?ground(clamp((o?e:e.sd||e).x,0,W)):floorAt((o?e:e.sd||e).x,(o?e:e.sd||e).y);
  if(!air&&!q.hop){const Y=floorAt(x,y);if(q.wait)after(e,q.wait,()=>fn(x,Y));else fn(x,Y);return}
  const deep=q.deep||o&&e===me&&(K.s||K.d),t0=now(),ep=R.ep,an=e.an,hit=q.hit||0,eta=q.at||DIVE.aim+(down()-y)/DIVE.v,D={at:null,up:0,fx:null},b0=o?e:e.sd||e;
  (e.drops??=[]).push(D);b0.fall=1e9;if(air&&!q.at){e.late={eta,hit};if(an)an.t0=t0-hit*.55}
  if(o){e.g=false;e.on=null;e.hop=0;if(q.hop&&(!air||q.at))e.vy=-q.hop}
  const end=()=>{e.drops=e.drops.filter(z=>z!==D);if(D.fx)D.fx.d=now()-D.fx.t0;if(deep&&o)e.slam=0};
  const land=(X,Y)=>{end();if(an&&e.an===an){an.t0=now()-hit;an.d=Math.max(an.d,hit+.18)}fn(X,Y)};
  const run=()=>{
    if(R.ep!==ep||e.down&&!D.at){end();return}
    const t=now()-t0,b=o?e:e.sd||e,far=down()-b.y; // b=실제로 움직이는 몸. 친구는 앞날을 셈한 몸이에요
    if(!o&&D.at){land(...D.at);return}
    if(!b.g)D.up=1;
    if(b.g&&(D.up||t>.3)||t>DIVE.long){const X=Math.round(b.x),Y=Math.round(b.g?b.y:down());
      if(o){if(e===me)tellEvo(e,'land',0,X,Y)}else e.ey=0;land(X,Y);return}
    const go=q.at?t>.3&&far/DIVE.v>=q.at-t:air?t>=DIVE.aim:t>.42; // 이제 떨어질 때인지
    b.dive=now()+.1;if(deep){b.deep=now()+.1;if(o)e.slam=now()+.2}
    if(go){if(!D.fx&&far>40){if(!q.at)b.fall=Math.sqrt(Math.max(0,b.vy)**2+2*RULE.gravity*Math.max(0,far));fx.push(D.fx={k:'slam3',e,z:q.z||.72,d:2,t0:now()})}if(!(b.dash>0))b.vy=DIVE.v}
    else if(q.at?t>.3&&b.vy>0:air)b.vy=q.at?0:-40; // 꼭대기에서 잠깐 멈췄다가
    if(an&&e.an===an&&t>(q.at?q.at*.6:0))an.t0=Math.max(an.t0,now()-hit*.82); // 닿을 때까지 망치를 들고 있어요
    soon(0,run)};
  soon(0,run)}
