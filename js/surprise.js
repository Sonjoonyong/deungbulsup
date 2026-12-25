/* ===== 판마다, 방마다 달라지는 것 =====
   밤의 기운(omen)은 한 판 내내, 뜻밖의 일(ev)은 방 하나에서만 이어져요. 판의 숫자로 정해서 모두에게 같아요. */
const OMENS=[{k:'moon',n:'보름달 밤',d:'궁극기 게이지가 1.5배 빨리 찹니다'},{k:'wind',n:'바람 부는 밤',d:'모두의 점프가 더 높아집니다'},{k:'dewy',n:'이슬 맺힌 밤',d:'이슬꽃이 두 배로 피어납니다'},
  {k:'gold',n:'금빛 밤',d:'빛조각 40% 증가, 적의 피해 10% 증가'},{k:'rush',n:'들뜬 밤',d:'아군도 적도 더 빨라집니다'},{k:'seed',n:'축복의 밤',d:'축복 1개를 더 받고 시작합니다'},{k:'storm',n:'별이 지는 밤',d:'별똥별이 떨어져 적과 아군 모두에게 피해를 줍니다'}];
const omenOf=s=>OMENS[(s*2654435761>>>8)%OMENS.length],omen=k=>!camp()&&R.seed>0&&omensOf(R.seed).some(o=>o.k===k);
const EVENTS={runner:'금빛 통통이 출현',stars:'별똥별 주의',altar:'그림자 제단 발견'};
function eventFor(){if(camp()||calmRoom()||R.k==='boss'||R.k==='horde'||R.d<2)return'';const r=rngOf(R.seed+R.d*177),L=['hunt','wave','elite'].includes(R.k)?['runner','altar','stars']:['runner','stars'];return r()<.5?L[r()*L.length|0]:''}
const altarX=()=>W*.5;
function setSurprise(){R.ev=eventFor();R.altar=0;R.pray=0;R.gone=0;R.volley=-1;
  if(R.ev==='altar')for(const L of[vents,dews])for(let i=L.length;i--;)if(Math.abs(L[i].x-altarX())<120)L.splice(i,1)}
/* 별똥별: 땅을 420걸음씩 나눠 칸마다 하나씩. 자리는 모두에게 같아요 */
const STAR={every:3.8,warn:1.25,r:56},starry=()=>!R.clear&&!calmRoom()&&(R.ev==='stars'||omen('storm')&&R.k!=='boss');
const starX=(k,i)=>{const r=rngOf(R.seed+R.d*911+k*31+i*7)();return clamp(i*420+40+r*340,90,W-90)};
function surpriseTick(dt){
  coalTick(now());metTick();folkTick(dt);choiceTick(dt);quizTick(dt);if(camp())return;const t=now(),age=t-R.at;
  if(starry()&&age>3){const k=Math.floor((age-3)/STAR.every),p=(age-3)%STAR.every;if(p>=STAR.warn&&R.volley!==k){R.volley=k;for(let i=0;i*420<W-90;i++){const x=starX(k,i),y=ground(x);if(Math.abs(x-me.x)<900){fx.push({foe:1,k:'comet',x,y,d:.45,t0:t});burst(x,y-10,'#ffe98a',10);}
      for(const e of mineL())if(!e.down&&Math.hypot(e.x-x,e.y-20-y)<STAR.r+14)hurt(e,15);
      if(leads())for(const z of alive())if(!MOBS[z.k].boss&&Math.abs(z.x-x)<STAR.r+z.w&&z.y>y-130)harm(z,42,'#ffe98a')}}}
  if(!leads()||R.clear)return;
  if(R.ev==='runner'&&!R.gone&&age>4){R.gone=1;const F=F1();if(F)spawn('goldy',F.x<W/2?Math.min(W-200,F.x+520):Math.max(200,F.x-520))}
  if(R.ev==='altar'&&!R.altar){const x=altarX(),on=fighters().some(e=>!e.down&&Math.abs(e.x-x)<58&&e.y>ground(x)-70);R.pray=on?R.pray+dt:Math.max(0,R.pray-dt);if(R.pray>1.8){R.altar=1;me.acted=1;const L=POOL[zoneOf(R.d)],q=addMob(freeId(),L[(R.seed+R.d)%3][0],x+(R.seed%2?150:-150),1);q.next=t+1.2;q.awake=true;arrive(q)}}}
/* 제단이 깨어나는 순간은 각자 화면에서 한 번씩 알려요 */
let altarSeen='';function altarNews(){const k=R.seed+'/'+R.d;if(R.altar&&!R.clear&&altarSeen!==k){altarSeen=k;toast('제단이 깨어났습니다! 이기면 축복 1개 추가');ring(altarX(),ground(altarX())-50,170,'#c98bff',.8,8)}}
/* 금빛 통통이: 사람을 피해 도망 다니다가 25초 뒤에 사라져요 */
function flee(q,t,dt){
  if(t-q.at>25){q.dead=t;q.gone=true;me.acted=1;burst(q.x,q.y-20,'#ffe98a',16);return}
  const F=fighters().filter(e=>!e.down);if(!F.length)return;const z=F.reduce((a,b)=>Math.abs(b.x-q.x)<Math.abs(a.x-q.x)?b:a),D=Math.abs(z.x-q.x);
  if(q.run===undefined)q.run=q.x>z.x?1:-1;if(D>260)q.run=q.x>z.x?1:-1;
  if(q.x<150)q.run=1;if(q.x>W-150)q.run=-1; // 막다른 곳에서는 뛰어넘어 돌아서요
  if(q.g&&(D<130&&Math.sign(z.x-q.x)===q.run||Math.random()<dt*.5)){q.vy=-760;q.g=false}
  const go=D<560?q.run*(D<130?300:235):0;q.vx+=(go-q.vx)*Math.min(1,dt*6);if(go)q.f=q.run}
/* 보스마다 그 판에만 쓰는 공격 하나를 더 가져요 */
const EXTRA={acorn:'도토리 품은',clouds:'독기 품은',dust:'가루 날리는',ringshot:'불씨 두른',spikes:'가시 돋은',sweep:'달빛 두른',pillar:'빛 부르는',rain:'재 뿌리는'};
const extraOf=(k,n=0)=>{const L=Object.keys(EXTRA).filter(a=>!MOBS[k].acts.includes(a)).slice(0,rank()<5?4:rank()<9?6:8);return L[((R.seed>>2)+n)%L.length]};
const bossName=q=>`${EXTRA[q.extra]?EXTRA[q.extra]+' ':''}${MOBS[q.k].n}`;
/* 숲의 깊이: 단계마다 새 규칙이 하나씩 쌓여요 */
const DEPTH=[null,'적이 더 자주 공격합니다','보스가 처음부터 추가 공격 2개를 사용합니다','섬멸 방에도 정예가 등장합니다','처치한 적이 불씨를 남기고 잠시 뒤 폭발합니다','이슬꽃이 피지 않고, 쉼터의 회복량이 절반이 됩니다','마지막 방에 보스가 둘 등장합니다'],deep=n=>!camp()&&R.t>=n;
let coals=[]; // 깊이 4: 적이 남긴 불씨. 각자 자기 화면에서 피해요
const COAL=1.5,leaveCoal=q=>{if(deep(4)&&!MOBS[q.k].boss&&q.k!=='goldy'&&q.k!=='ember'&&coals.length<12)coals.push({x:q.x,y:ground(q.x),t:now(),ep:R.ep})};
function coalTick(t){for(let i=coals.length;i--;){const q=coals[i];if(q.ep!==R.ep||R.clear){coals.splice(i,1);continue}if(t-q.t<COAL)continue;coals.splice(i,1);fx.push({k:'spore',x:q.x,y:q.y-20,r:92,d:.5,t0:t,c:1});if(Math.abs(q.x-me.x)<500)sfx('boom',.3);for(const e of mineL())if(!e.down&&Math.hypot(e.x-q.x,e.y-24-q.y)<92)hurt(e,q.n||20)}}
/* 그림 */
const altarArt=art2(150,150,75,138,q=>{ink(q,'M-52 6L-44 -14H44L52 6Q0 14 -52 6Z',grad(q,-14,8,'#6d6a92','#2b2a4a'),'#15142c',2.5);ink(q,'M-34 -14L-28 -56H28L34 -14Z',grad(q,-56,-14,'#8d86b8','#3b3862'),'#15142c',2.5);ink(q,'M-40 -56H40L34 -68H-34Z',grad(q,-68,-56,'#b3abde','#5a5488'),'#15142c',2.2);ink(q,'M-14 -46H14L10 -24H-10ZM0 -46V-24',null,'#c98bff',2);for(const s of[-1,1])ink(q,`M${s*42} 4Q${s*62} -30 ${s*46} -62Q${s*58} -40 ${s*52} -20`,null,'#4a3b78',5)});
function drawSurprise(n,vis,lights){
  for(const q of coals)if(vis(q.x,110)){const p=clamp((n-q.t)/COAL,0,1);circ(q.x,q.y-20,92,p);shine(g,'#ff7a3c',q.x,q.y-10,24+26*p,.95);oval(g,q.x,q.y-8,9,9,'#fff0c8');lights.push([q.x,q.y-20,130,'#ff8a3c',.8])}
  if(R.ev==='altar'&&vis(altarX(),120)){const x=altarX(),y=ground(x),on=R.altar||R.clear,u=clamp(R.pray/1.8,0,1);put2At(altarArt,x,y+3);const f=on?.35:1;for(const[c,h]of[['#6a2bd0',1],['#c98bff',.66],['#f4e6ff',.34]]){const w=calm?0:Math.sin(n*8)*3*h;ink(g,`M${-15*h*f} ${-68}Q${-19*h*f+w} ${-68-26*h*f} ${w} ${-68-(48+u*34)*h*f}Q${19*h*f+w} ${-68-26*h*f} ${15*h*f} ${-68}Z`.replace(/(-?[\d.]+) (-?[\d.]+)/g,(m,a,b)=>`${+a+x} ${+b+y}`),c)}lights.push([x,y-90,on?90:190,'#b07bff',.9])}
  if(starry()){const age=now()-R.at-3;if(age>0){const k=Math.floor(age/STAR.every),p=(age%STAR.every)/STAR.warn;if(p<1)for(let i=0;i*420<W-90;i++){const x=starX(k,i);if(!vis(x,120))continue;const y=ground(x);spot(x,y,p);const v=1-p,X=x-v*420,Y=y-v*900-10;shine(g,DNG,X,Y,40,.95);g.save();g.globalAlpha=.8;ink(g,`M${X} ${Y-7}L${X-60} ${Y-128}L${X+7} ${Y}Z`,DNG+'aa');g.restore();shine(g,DNG,X,Y,20,1);ink(g,`M${X} ${Y-12}L${X+7} ${Y-1}L${X+1} ${Y+12}L${X-8} ${Y+2}Z`,'#ffe9d4',DNGD,1.6);lights.push([X,Y,120,'#ffe98a',.8])}}}
}
function labelSurprise(vis,F){if(R.ev!=='altar'||R.altar||R.clear||!vis(altarX(),160))return;const x=altarX(),y=ground(x)-158;g.lineWidth=4;g.strokeStyle='#04060acc';for(const[i,s]of['그림자 제단','곁에 서면 정예가 깨어납니다 · 이기면 축복 1개 추가'].entries()){g.font=F(i?13:16);const w=g.measureText(s).width/2+10,X=clamp(x,cam.x-vw/2+w,cam.x+vw/2-w);g.strokeText(s,X,y+i*(fz(13)+7));g.fillStyle=i?'#e4d8ff':'#c98bff';g.fillText(s,X,y+i*(fz(13)+7))}if(R.pray>0)bar(x,y-fz(16)-10,80,R.pray/1.8,0,'#c98bff')}
MOBFX.comet=(s,p,o,a)=>{g.globalCompositeOperation='lighter';g.globalAlpha=a;shine(g,'#ffe98a',s.x,s.y-14,120*o,a);for(let i=0;i<7;i++){const v=-Math.PI*(i+.5)/7+Math.sin(i*3.1)*.2,R=(56+i*37%48)*o;shine(g,'#ffd58a',s.x+Math.cos(v)*R,s.y+Math.sin(v)*R+34*p*p,11*a+2,a);oval(g,s.x+Math.cos(v)*R,s.y+Math.sin(v)*R+34*p*p,1.6,1.6,'#fff6d8')}};
MART.goldy=art2(76,78,38,62,q=>{ink(q,'M-27 -4C-33 -26 -20 -44 0 -44C20 -44 33 -26 27 -4Q14 3 0 2Q-14 3 -27 -4Z',grad(q,-44,2,'#fff3a6','#f0b03a','#a8641c'),'#5d3410',2);oval(q,0,-9,19,7,'#fff8d0aa');for(let i=0;i<9;i++)oval(q,-22+i*5.5,-37+Math.abs(i-4)*3.4,6.5,4.2,i%2?'#fff6bd':'#ffd45c',(i-4)*.2);ink(q,'M-6 -46L-11 -58 -3 -52 1 -61 5 -52 13 -58 9 -46Z','#ffe98a','#8a5a16',1.5)});
/* 맴도는 등불: 나와 이 축복을 받은 친구 둘레에 그려요 */
const orbAt=(e,i,t)=>[e.x+Math.cos(t*2.6+i*TAU/3)*96,e.y-36+Math.sin(t*2.6+i*TAU/3)*34];
function drawOrbs(e,n,lights){if(!(e===me||e===bot?bl(e,'orbit'):e.orb>n)||e.down)return;for(let i=0;i<3;i++){const[x,y]=orbAt(e,i,n);shine(g,'#ffc270',x,y,34,.8);g.drawImage(lanternArt,x-9,y-13,18,26);lights.push([x,y,80,'#ffc270',.6])}}
function legendTick(t){
  if(camp()||R.clear)return;
  for(const e of mineL()){if(e.down)continue;
    if(bl(e,'orbit'))for(let i=0;i<3;i++){const[x,y]=orbAt(e,i,t);for(const z of alive())if(!(t<(z.orbT||0))&&Math.abs(z.x-x)<z.w+14&&y>z.y-z.h-14&&y<z.y+14){z.orbT=t+.5;z.awake=true;harm(z,11,'#ffc270')}}
    if(e===me&&bl(e,'meteor')&&t>(me.fallAt||0)){const z=alive().filter(z=>Math.abs(z.x-me.x)<620).sort((a,b)=>mobHp(b)-mobHp(a))[0];if(z){me.fallAt=t+6;const x=z.x,y=ground(x);fx.push({k:'comet',x,y:z.y,d:.5,t0:t});sound('starhit',{x,v:.7});for(const q of alive())if(Math.abs(q.x-x)<100+q.w)harm(q,46,'#ffe98a')}}}}
