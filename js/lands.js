/* ===== 지역마다 다른 땅 =====
   이끼 숲은 이슬꽃, 꺼진 숲은 불구멍(terrain.js). 나머지 지역의 땅은 여기 있어요. 자리는 판의 숫자로 정하고, 닿았는지는 각자 자기 화면에서 정해요.
   2 버섯 골짜기: 포자 주머니 - 밟으면 부풀다 터져요. 적도 다쳐요
   4 안개 호수: 물웅덩이 - 걸음이 느려요. 물살 - 이따금 한쪽으로 떠밀려요. 발판 위는 괜찮아요
   5 가시덤불 성: 가시밭 - 뛰어넘어요
   6 수정 동굴: 울림 수정 - 구르기나 돌진으로 스치면 울려서 둘레의 적이 다치고 잠깐 멈춰요
   7 서리 숲: 얼음판 - 미끄러워요. 눈바람 - 밀려나요. ↓를 누르고 있으면 버텨요
   8 별이 지는 언덕: 몸이 가벼워요. 별꽃 - 닿으면 잠깐 세져요 */
let sacks=[],pools=[],brambles=[],chimes=[],ices=[],starry8=[];
const SACK={near:52,w:.95,r:118,back:9},FLOW={every:17,warn:1.7,d:3.2,v:165},GUST={every:15,warn:1.6,d:2.6,v:230},CHIME={r:250,n:46,back:8},STARUP=7;
const zoneNow=()=>camp()?0:zoneOf(R.d);
function setLands(){
  sacks=[];pools=[];brambles=[];chimes=[];ices=[];starry8=[];if(camp()||calmRoom())return;
  const z=zoneNow(),r=rngOf(R.seed*11+R.d*47),arena=!!land.arena,far=(x,L,d)=>L.every(q=>Math.abs(q.x-x)>d),gate=x=>x>330&&x<W-480,out=[...dews,...vents];
  const row=(gap,fn)=>{for(let x=360+r()*gap*.6;x<W-420;x+=gap*(.7+r()*.6))if(gate(x)&&far(x,out,100)&&Math.abs(x-W/2)>150)fn(x)};
  if(z===2)row(arena?700:460,x=>sacks.push({x,at:0}));
  if(z===4)row(arena?760:560,x=>pools.push({x,w:120+r()*70}));
  if(z===5)row(arena?900:430,x=>brambles.push({x,w:arena?46:44+r()*26,at:0}));
  if(z===6)row(arena?620:480,x=>chimes.push({x,at:-99}));
  if(z===7)row(arena?800:600,x=>ices.push({x,w:170+r()*90}));
  if(z===8)row(arena?1000:900,x=>starry8.push({x,at:0}))}
/* 이따금 부는 것: 예고 0~1, 부는 중이면 센 정도. 방에 들어온 때부터 셈해서 모두에게 같아요 */
function blow(q){if(R.clear)return null;const t=now()-R.at-5;if(t<0)return null;const p=t%q.every,k=t/q.every|0,f=(R.seed+R.d*7+k*3)%2?1:-1;return p<q.warn?{f,p:p/q.warn,on:0}:p<q.warn+q.d?{f,p:1,on:1}:null}
const blowNow=()=>zoneNow()===4?blow(FLOW):zoneNow()===7?blow(GUST):null;
/* 걸음(players.js의 step과 pace가 불러요). 남의 앞날을 셈할 때도 써서, 자리만 보고 정해요 */
const inSpan=(L,e)=>L.some(q=>Math.abs(q.x-e.x)<q.w&&e.y>ground(e.x)-12),slick=e=>ices.length&&e.g&&!e.on&&inSpan(ices,e)?.22:1,mire=e=>pools.length&&!e.on&&inSpan(pools,e)?.62:1,lift=()=>zoneNow()===8?.68:1;
const starred=e=>(e.starT||0)>now();
function landTick(dt){
  if(camp()||calmRoom()||R.clear)return;const t=now(),z=zoneNow();if(z===1||z===3)return;
  const b=blowNow();if(b?.on){const v=z===4?FLOW.v:GUST.v;for(const e of mineL()){if(e.down||inDome(e))continue;if(z===4&&(e.on||e.y<ground(e.x)-70))continue;if(z===7&&e.g&&(e===me?K.d||K.s:e===bot))continue;e.x=clamp(e.x+b.f*v*dt,70,W-70)}
    if(leads())for(const q of movers())if(!MOBS[q.k].boss&&!q.act&&!(z===4&&MOBS[q.k].fly))q.x=clamp(q.x+b.f*v*.6*dt,80,W-80)}
  for(const q of sacks){if(q.at){if(t-q.at>SACK.w&&!q.pop){q.pop=1;const y=ground(q.x)-30;fx.push({k:'spore',x:q.x,y,r:SACK.r,d:.7,t0:t,c:0});if(Math.abs(q.x-me.x)<700)sfx('gas',.6);for(const e of mineL())if(!e.down&&Math.hypot(e.x-q.x,e.y-34-y)<SACK.r)hurt(e,8*turnBase());if(leads())for(const m of movers())if(!MOBS[m.k].boss&&Math.hypot(m.x-q.x,m.y-m.h/2-y)<SACK.r+m.w)harm(m,50+rank()*10,'#ffb8e8')}
      if(t-q.at>SACK.back){q.at=0;q.pop=0}continue}
    if(fighters().some(e=>!e.down&&Math.abs(e.x-q.x)<SACK.near&&e.y>ground(q.x)-26)){q.at=t;sound('fuse',{x:q.x})}}
  for(const q of brambles)for(const e of mineL())if(!e.down&&Math.abs(e.x-q.x)<q.w&&e.y>ground(e.x)-16&&!(e.dash>0)&&t-(e.thornT||0)>.8){e.thornT=t;hurt(e,5.5*turnBase(),null,1);e.held=Math.max(e.held||0,t+.12)}
  for(const q of chimes){if(t-q.at<CHIME.back)continue;const e=fighters().find(e=>!e.down&&((e===me||e===bot?e.dash:e.sd?.dash)>0||(e.slam||0)>t)&&Math.abs(e.x-q.x)<70&&e.y>ground(q.x)-130);if(!e)continue;
    q.at=t;const y=ground(q.x)-50;ring(q.x,y,CHIME.r,'#bfe6ff',.6,8);burst(q.x,y,'#d9f2ff',16);if(Math.abs(q.x-me.x)<900)[0,2,5].forEach((n,i)=>soon(i*.07,()=>chime(n,.8)));
    for(const m of movers())if(Math.hypot(m.x-q.x,m.y-m.h/2-y)<CHIME.r+m.w){if(mineL().includes(e))harm(m,CHIME.n+rank()*9,'#bfe6ff');if(!MOBS[m.k].boss)stun(m,.9)}}
  for(const q of starry8)if(!q.at)for(const e of fighters())if(!e.down&&Math.abs(e.x-q.x)<42&&e.y>ground(q.x)-90){q.at=t;e.starT=t+STARUP;ring(q.x,ground(q.x)-40,110,'#ffe98a',.5,6);if(e===me){pop(e.x,e.y-176,'별빛 · 피해 25% 증가','#ffe98a',1);chime(5)}break}}
/* 처음 들어온 지역의 땅을 한 줄로 알려 줘요 */
const LAND_SAY={2:'포자 주머니를 밟으면 잠시 뒤 폭발합니다. 적을 유인하세요',4:'물웅덩이에서는 느려집니다. 물살이 밀려오면 발판 위로 피하세요',5:'가시밭은 점프로 뛰어넘으세요',6:'구르며 수정을 스치면 수정이 울려 적이 피해를 입고 멈춥니다',7:touch?'얼음은 미끄럽습니다. 눈바람이 불면 조이스틱을 아래로 밀어 버티세요':'얼음은 미끄럽습니다. 눈바람이 불면 ↓를 눌러 버티세요',8:'몸이 가벼워집니다. 별꽃에 닿으면 잠시 강해집니다'};
const landSay=()=>{const z=zoneNow();if(stepOf(R.d)===1&&LAND_SAY[z])soon(3.6,()=>toast(LAND_SAY[z]))};

/* ----- 그림 ----- */
const sackArt=art2(90,80,45,70,q=>{ink(q,'M-30 6C-42 -20 -26 -46 0 -48C26 -46 42 -20 30 6Q0 14 -30 6Z',grad(q,-48,8,'#e6a0ee','#8a4aa8','#3a1a58'),'#1f0f38',2.4);for(const[x,y,r]of[[-14,-28,6],[10,-34,5],[16,-14,7],[-20,-8,5],[0,-16,4]])oval(q,x,y,r,r*.8,'#ffd6ff');ink(q,'M-6 -48Q0 -58 8 -50',null,'#c98ae0',4)}),
  thornyArt=art2(170,90,85,76,q=>{const r=rngOf(31);for(let i=0;i<9;i++){const x=-66+i*16,h=26+r()*34,l=(r()-.5)*30;ink(q,`M${x} 6Q${x+l*.4} ${-h*.6} ${x+l} ${-h}`,null,'#1a0a14',9);ink(q,`M${x} 6Q${x+l*.4} ${-h*.6} ${x+l} ${-h}`,null,i%2?'#5a1a26':'#74202c',5.5);for(let j=1;j<4;j++){const u=j/4,X=x+l*u*u,Y=-h*u;ink(q,`M${X} ${Y}l${j%2?13:-13} -8l${j%2?-7:7} 12Z`,DNG,'#2a0f1c',1)}}}),
  chimeArt=art2(110,140,55,128,q=>{for(const[x,h,w,a]of[[-24,62,12,-.3],[22,74,13,.26],[0,108,17,0],[-38,34,9,-.55],[40,40,9,.5]]){q.save();q.translate(x*.5,4);q.rotate(a);ink(q,`M${-w} 0L${-w*.8} ${-h*.7}L0 ${-h}L${w*.8} ${-h*.72}L${w} 0Z`,grad(q,-h,0,'#f4fcff','#8cc4f0','#33508a'),'#1a2a50',2);ink(q,`M0 ${-h}L${-w*.2} ${-h*.66}L${-w*.1} 0`,null,'#ffffffaa',1.6);q.restore()}}),
  starFlower=[0,1].map(k=>art2(80,90,40,80,q=>{ink(q,'M0 0Q5 -20 0 -40',null,'#2a4a68',6);ink(q,'M0 0Q5 -20 0 -40',null,'#8fb4d8',2.5);if(k){ink(q,'M0 -68L6 -50 25 -50 10 -38 16 -20 0 -31 -16 -20 -10 -38 -25 -50 -6 -50Z','#ffe98a','#a8782a',1.6);oval(q,0,-43,6,6,'#fffbe0')}else ink(q,'M-6 -40Q0 -52 6 -40Q0 -34 -6 -40Z','#5d7a98','#1f3450',1.4)}));
function drawLands(n,vis,lights){
  const t=calm?0:n;
  for(const q of pools)if(vis(q.x,q.w+20)){g.save();g.beginPath();for(let x=-q.w;x<=q.w;x+=12)g.lineTo(q.x+x,ground(q.x+x)-1);for(let x=q.w;x>=-q.w;x-=12)g.lineTo(q.x+x,ground(q.x+x)+5+15*(1-(x/q.w)**2));g.closePath();const d=g.createLinearGradient(0,ground(q.x)-4,0,ground(q.x)+22);d.addColorStop(0,'#8fd8f0dd');d.addColorStop(.3,'#2f7ca8dd');d.addColorStop(1,'#0a2438ee');g.fillStyle=d;g.fill();g.strokeStyle='#dff8ff';g.lineWidth=1.6;for(let i=0;i<4;i++){const u=(t*.18+i*.27)%1,x=(u*2-1)*q.w*.9;g.globalAlpha=Math.sin(u*Math.PI)*.8;g.beginPath();g.moveTo(q.x+x-16,ground(q.x+x-16)+2);g.lineTo(q.x+x+16,ground(q.x+x+16)+2);g.stroke()}g.restore();lights.push([q.x,ground(q.x),q.w*1.2,'#7fd0f0',.45])}
  for(const q of ices)if(vis(q.x,q.w+20)){g.save();g.beginPath();for(let x=-q.w;x<=q.w;x+=12)g.lineTo(q.x+x,ground(q.x+x)-3);for(let x=q.w;x>=-q.w;x-=12)g.lineTo(q.x+x,ground(q.x+x)+3+9*(1-(x/q.w)**2));g.closePath();const d=g.createLinearGradient(0,ground(q.x)-4,0,ground(q.x)+12);d.addColorStop(0,'#f4fdff');d.addColorStop(.4,'#a8d8f0ee');d.addColorStop(1,'#4a86b0cc');g.fillStyle=d;g.fill();g.strokeStyle='#ffffff';g.lineWidth=2;for(const u of[-.6,-.1,.45]){const x=q.x+u*q.w;g.globalAlpha=.5+.4*Math.sin(t*1.5+u*9);g.beginPath();g.moveTo(x-14,ground(x)-1);g.lineTo(x+14,ground(x+14)-2);g.stroke()}g.restore();lights.push([q.x,ground(q.x),q.w,'#cfeeff',.4])}
  for(const q of brambles)if(vis(q.x,140)){for(const s of q.w>58?[-1,1]:[0]){g.save();g.translate(q.x+s*q.w*.42,ground(q.x+s*q.w*.42)+4);g.scale((s?q.w*.62:q.w)/72*(s<0?-1:1),.9);put2(thornyArt);g.restore()}hazArc(q.x,ground(q.x)+1,q.w,.75,3,.1)}
  for(const q of sacks)if(vis(q.x,120)){const y=ground(q.x),p=q.at?clamp((n-q.at)/SACK.w,0,1):0;if(q.pop){g.globalAlpha=.6;oval(g,q.x,y,24,6,'#5a2a70');g.globalAlpha=1;continue}if(p)circ(q.x,y-30,SACK.r,p);g.save();g.translate(q.x,y+3);const s=1+p*.5+.03*Math.sin(t*3+q.x)+(p&&!calm?.05*Math.sin(n*40):0);g.scale(s,s);put2(sackArt);g.restore();lights.push([q.x,y-26,90+80*p,p?'#ff9ae6':'#c98ae0',.6])}
  for(const q of chimes)if(vis(q.x,120)){const y=ground(q.x),k=clamp((n-q.at)/CHIME.back,0,1);g.save();g.translate(q.x,y+3);if(k<1)g.globalAlpha=.45+.3*k;put2(chimeArt);g.restore();g.globalAlpha=1;if(k>=1){shine(g,'#bfe6ff',q.x,y-60,60+8*Math.sin(t*2.4+q.x),.6);lights.push([q.x,y-55,170,'#bfe6ff',.8])}}
  for(const q of starry8)if(vis(q.x,80)){const y=ground(q.x),on=!q.at;put2At(starFlower[on?1:0],q.x,y+3);if(on){shine(g,'#ffe98a',q.x,y-44,46+6*Math.sin(t*3),.8);lights.push([q.x,y-44,150,'#ffe98a',.85])}}}
/* 물살과 눈바람: 화면 전체를 가로지르는 줄 */
function drawBlow(n,L,T){const b=blowNow();if(!b||calm&&!b.on)return;const z=zoneNow(),c=z===4?'#a8e4ff':'#f4fcff',N=touch?12:22,a=b.on?.75:.25+.4*b.p;g.save();g.strokeStyle=c;g.lineCap='round';
  for(let i=0;i<N;i++){const u=((n*(b.on?1.5:.5)*(.7+i%4*.15)+i*.137)%1),x=L+(b.f>0?u:1-u)*(vw+300)-150,y=z===4?ground(clamp(x,0,W))-4-(i%5)*9:T+60+(i*97%Math.max(200,vh-220));g.globalAlpha=a*Math.sin(u*Math.PI);g.lineWidth=z===4?3:2+i%3;g.beginPath();g.moveTo(x,y);g.lineTo(x-b.f*(b.on?110:46),y+(z===4?3:-6));g.stroke()}
  g.restore();if(!b.on){const x=L+vw/2,y=T+vh*.3;g.save();g.globalAlpha=.6+.4*Math.sin(n*12);for(let i=0;i<3;i++)ink(g,`M${x+b.f*(i*34-34)} ${y-18}l${b.f*24} 18l${-b.f*24} 18`,null,c,6);g.restore()}}
