/* ===== 새 방 둘: 길 잃은 불씨(walk), 적의 둥지(nest) ===== */
const lampX=()=>R.k==='walk'?R.wx:W/2,lampRoom=()=>R.k==='guard'||R.k==='walk';

/* ----- 길 잃은 불씨: 곁에 있으면 길 끝까지 걸어가요. 길잡이가 움직이고 S.en으로 알려요 ----- */
const WALK={x0:330,near:215,sp:62},walkEnd=()=>W-580,byEmber=e=>!e.down&&Math.abs(e.x-R.wx)<WALK.near&&e.y>ground(R.wx)-260;
const walkP=()=>clamp((R.wx-WALK.x0)/(walkEnd()-WALK.x0),0,1);
function walkGoal(dt,t){
  const near=fighters().filter(byEmber).length,big=more(),A=alive(),close=A.filter(q=>Math.abs(q.x-R.wx)<105&&!(q.stun>t));
  R.go=near>0;if(near)R.wx=Math.min(walkEnd(),R.wx+dt*(WALK.sp+14*Math.min(3,near-1))*(close.length?.3:1)); // 적이 곁에 있으면 무서워서 천천히 걸어요
  for(const q of close)R.lamp-=dt*2*q.pow;
  if(!R.next)R.next=t+2.2;
  if(t>R.next&&A.length<5+big*1.8&&walkP()<.93){R.next=t+Math.max(1.9,3.9-R.d*.1-big*.4);const L=POOL[zoneOf(R.d)].filter(q=>q[0]!=='bloom'),f=Math.random()<.72?1:-1;spawn(dice(Math.random,L),clamp(R.wx+f*(400+Math.random()*180),130,W-130))}
  if(R.lamp<=0){R.lamp=0;win(t,2)}else if(R.wx>=walkEnd()-1)win(t)}

/* ----- 적의 둥지: 부수기 전에는 적이 계속 나와요. 나눠서 부수면 빨라요 ----- */
const nests=()=>alive().filter(q=>q.k==='nest'),nestSpots=()=>(R.n>=4?[.24,.42,.6,.78]:[.3,.53,.76]).map(k=>Math.round(W*k));
function fillNests(){let id=1;const r=rngOf(R.seed+R.d*71),L=POOL[zoneOf(R.d)];for(const x of nestSpots()){addMob(id++,'nest',x);for(const s of[-1,1])addMob(id++,dice(r,L),x+s*(95+r()*50))}R.nests=nestSpots().length}
function nestThink(q,t){ // 길잡이만. 남은 둥지가 적을수록 서둘러요
  q.vx=0;if(!q.awake){if(fighters().some(e=>!e.down&&Math.abs(e.x-q.x)<620)||mobHp(q)<q.max){q.awake=true;q.next=t+1.4}else return}
  if(t<q.next)return;const n=alive().length-nests().length;q.next=t+Math.max(3.4,6.4-R.d*.14-more()*.45)*(nests().length<2?.75:1);
  if(n<5+more()*1.7){const L=POOL[zoneOf(R.d)].filter(z=>z[0]!=='bloom');q.an++;spawn(dice(Math.random,L),q.x+(Math.random()<.5?-1:1)*(50+Math.random()*30)).vy=-420;me.acted=1}}

/* 모두의 화면에서: 불씨가 부드럽게 따라오고, 곁의 아군을 조금씩 낫게 해요 */
function wayTick(dt){if(R.k!=='walk')return;if(!leads()&&R.wxT!==undefined)R.wx+=(R.wxT+(R.go?WALK.sp*.08:0)-R.wx)*Math.min(1,dt*6);
  if(!R.clear)for(const e of mineL())if(byEmber(e))heal(e,1.6*dt,1)}
const wayNews=()=>R.k==='walk'?[Math.round(R.wx),R.go?1:0]:undefined;
function hearWay(z){if(R.k!=='walk'||!Array.isArray(z)||!z.every(Number.isFinite))return;R.wxT=num(z[0],0,W);R.go=!!z[1];if(Math.abs(R.wxT-R.wx)>200)R.wx=R.wxT}
const wayGoal=h=>R.k==='walk'?`${h} · ${R.go?`불씨와 함께 ${Math.round(walkP()*100)}%`:slimNow()?'곁에 서면 걸어요':'불씨 곁에 서면 걸어가요'}`:`${h} · 남은 둥지 ${nests().length}/${R.nests}`;
/* 화면 밖을 가리키는 화살표 */
const wayMark=seen=>{if(R.clear)return null;if(R.k==='walk')return seen(R.wx)?null:{x:R.wx};if(R.k==='nest'){const L=nests();return!L.length||L.some(q=>seen(q.x))?null:L.reduce((a,b)=>Math.abs(b.x-me.x)<Math.abs(a.x-me.x)?b:a)}return null};

/* 그림 */
MART.nest=art2(130,118,65,104,q=>{for(const[x,a]of[[-38,-.5],[-20,-.22],[20,.22],[38,.5]]){q.save();q.translate(x,-6);q.rotate(a);ink(q,'M-9 4Q-10 -44 0 -78Q10 -44 9 4Z',grad(q,-78,4,'#6a5590','#2c2348'),'#150f28',2.5);q.restore()}
  ink(q,'M-46 2C-54 -34 -30 -62 0 -62C30 -62 54 -34 46 2Q0 12 -46 2Z',grad(q,-62,6,'#5d4a84','#3a2d5e','#1d1636'),'#150f28',3);ink(q,'M-22 -4C-26 -28 -14 -44 0 -44C14 -44 26 -28 22 -4Q0 4 -22 -4Z','#120a20','#7a5cb0',2.5);
  for(const s of[-1,1])ink(q,`M${s*44} -6Q${s*30} -20 ${s*34} -40M${s*30} -2Q${s*22} -14 ${s*26} -50`,null,'#8d74bd',2.5);for(const[x,y]of[[-34,-14],[30,-20],[-16,-54],[14,-55]])oval(q,x,y,4,2.6,'#a98fe0',.5)});
MART.nest.lit=null;RIM.nest='#a98fe0';
GLYPH.walk='M-4 -16A6 7 0 1 0 4 -16Q0 -10 -4 -16M-18 12h22M-2 5l8 7-8 7M12 12h6';GLYPH.nest='M-17 14C-20 -6 -10 -14 0 -14C10 -14 20 -6 17 14ZM-7 14C-9 2 -5 -4 0 -4C5 -4 9 2 7 14M-10 -13L-15 -20M10 -13L15 -20M0 -14v-7';GHUE.walk='#ffd08a';GHUE.nest='#c9a2ff';
function drawWays(n,vis,lights){
  if(R.k==='nest')for(const q of nests()){if(!vis(q.x,140))continue;const p=clamp(1-(q.next-n)/1.6,0,1)*(q.awake?1:.3);lights.push([q.x,q.y-24,120+60*p,'#b07bff',.6+.3*p])}
  if(R.k!=='walk')return;const e=walkEnd(),t=calm?0:n;
  if(vis(e,200)){const y=ground(e);path(g,`M${e-26} ${y+4}L${e-7} ${y-10}V${y-88}H${e+7}V${y-10}L${e+26} ${y+4}Z`,'#3c5d5b','#a9c9a8',2);g.save();g.translate(e,y-122);g.scale(2.2,2.2);g.globalAlpha=R.clear===1?1:.35;g.drawImage(lanternArt,-11,-16,22,32);g.restore();lights.push([e,y-116,R.clear===1?340:90,'#ffc270',R.clear===1?1:.4])}
  if(!vis(R.wx,260)||R.clear===2)return;const x=R.wx,y=ground(x),k=R.lamp/(R.lampMax||1),go=R.go&&!R.clear,hop=go?Math.abs(Math.sin(t*7))*8:Math.sin(t*2)*1.5+1.5;
  if(!R.clear){g.save();g.strokeStyle=go?'#ffe2a0':'#ffe2a077';g.lineWidth=3;g.setLineDash([10,9]);g.lineDashOffset=go?-t*40:0;g.beginPath();g.ellipse(x,y-2,WALK.near,17,0,0,TAU);g.stroke();g.restore()}
  oval(g,x,y+1,18,4,'#042d3880');g.save();g.translate(x,y-hop);for(const s of[-1,1])oval(g,s*7,-2+(go?Math.sin(t*14+s)*2:0),6,3.5,'#5a3210');
  const f=calm?0:Math.sin(n*9)*3;shine(g,'#ff9a3c',0,-26,70,.8);ink(g,`M-19 -14C-22 -34 -8 -38 ${-3+f} -60C6 -48 22 -36 19 -14C16 2 -16 2 -19 -14Z`,'#ff9a3c','#7a3510',2);ink(g,`M-11 -12C-13 -26 -4 -28 ${f*.6} -42C6 -30 13 -24 11 -12C8 -2 -8 -2 -11 -12Z`,'#ffe28a');
  for(const s of[-1,1])oval(g,3+s*6,-15,2.3,go?3.4:k<.35?1.6:3,'#4a2208');g.restore();lights.push([x,y-30,190+150*k,'#ffc270',.95]);if(!R.clear)bar(x,y-82,84,k,0,k<.35?'#ff9477':'#ffd569')}
