/* ===== 숨은 방: 가끔 있는 비밀 문과 그 너머 =====
   지역의 2, 3, 6번째 방 가운데 하나에 숨은 문의 흔적이 있을 수 있어요. 어느 방인지, 어떻게 찾는지, 너머가 어떤 방인지는 판의 숫자로 정해서 모두에게 같아요.
   방을 깬 뒤에 흔적을 풀면 갈림길에 문이 하나 늘어요(R.gates의 nook). 못 찾거나 안 들어가도 잃는 것은 없어요.
   너머는 방 종류 nook이에요. 방 번호 d는 그대로라서 64방의 순서와 체크포인트가 흔들리지 않고, 끝나면 원래의 갈림길이 나와요.
   모두 쓰러지거나 시간이 다 되면 보상 없이 갈림길로 나와요. 다시 켜기를 쓰지 않아요.
   소식은 nk로 알려요: 흔적은 [ep, 내가 푼 만큼, 열렸는지], 너머는 [ep, 내 실수, 모은 것들, 길잡이의 셈]. 그림은 art-secret.js */
ROOMS.nook={n:'숨은 문',d:'너머에 무엇이 있을까요',w:0};calmSong.nook='dusk';run0.nooks=0;
const SECRET={steps:[2,3,6],p:.62},BLESS_IN=1,LIGHT_IN=15;

/* ----- 어디에 있고 어떻게 찾는지 ----- */
/* say=가까이 가면 보이는 말. 답은 말하지 않고 눈치만 줘요 */
const TRACE={
  crack:{say:'두드리면 속이 빈 소리가 납니다'},   // 금 간 바위: 여럿이 때려서 부숴요
  fly:{say:'따라오라는 신호 같습니다'},             // 푸른 반딧불: 다가가면 날아가요. 다섯 번 따라가면 문
  steps:{say:'누군가 나란히 서 있던 자국입니다'}, // 발자국: 5초 안에 모두 밟아서 함께 빛나게
  lamps:{say:'작은 등불이 식어 있습니다'},         // 꼬마 등불 넷: 발판과 땅에 숨은 것을 모두 켜요
  drum:{say:'땅이 북처럼 울립니다. 하나, 둘, 셋'},  // 이끼 북: 여럿이 한꺼번에 뛰어내려요. 혼자면 세 번 잇달아
  hush:{say:'누군가 숨어서 보고 있습니다. 움직이면 나오지 않습니다'}}; // 수줍은 그림자: 가까이에서 모두 가만히 있으면 나와요
const shuffled=(L,s)=>{L=[...L];const r=rngOf(s);for(let i=L.length;--i>0;){const j=r()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L};
const secretAt=(d,s=R.seed)=>{const p=partOf(d),r=rngOf(s*17+p*389);return r()<SECRET.p&&SECRET.steps[r()*SECRET.steps.length|0]===stepOf(d)};
const secretHere=()=>R.seed>0&&R.d>0&&!camp()&&!calmRoom()&&R.k!=='boss'&&R.k!=='chief'&&secretAt(R.d);
/* 한 판 안에서는 같은 것이 거듭 나오지 않게 섞어 놓고 차례대로 */
const traceOf=(d=R.d,s=R.seed)=>shuffled(Object.keys(TRACE),s*3+5)[partOf(d)%6],nookOf=(d=R.d,s=R.seed)=>shuffled(Object.keys(NOOKS),s*5+11)[partOf(d)%7];
const secretN=()=>fighters().filter(e=>e!==bot).length;
/* 넉넉히 뛰어오를 수 있는 발판 */
const easyUp=p=>ground(p.x)-p.y<=124||plats.some(o=>o!==p&&ground(o.x)-o.y<=124&&o.y>p.y&&o.y-p.y<=122&&Math.abs(o.x-p.x)<(o.w+p.w)/2+50);
/* 문, 가운데 물건, 함께 고르는 일, 모도리의 퀴즈와 겹치지 않는 자리 */
function traceX(r){
  const e=evX(),no=[W/2,...(choiceKey()?[e-270,e,e+270]:[]),...(stepOf(R.d)===3&&!dayOf(R.seed)?[-1,0,1,2,3,4].map(ansX):[]),...(R.k==='twin'?twinX():[]),...(R.k==='walk'?[walkEnd()]:[]),...(R.ev==='altar'?[altarX()]:[])];
  let best=0,x=0;for(let i=0;i<16&&best<260;i++){const c=Math.round(320+r()*(W-900)),v=Math.min(260,...no.map(b=>Math.abs(b-c)));if(v>best){best=v;x=c}}return x}
let trace=null; // 이 방의 흔적 {k, x, mine, by, open, pts}
function setTrace(){
  trace=null;if(!secretHere())return;const k=traceOf(),r=rngOf(R.seed*23+R.d*61);const x=traceX(r);
  const q=trace={ep:R.ep,k,x,mine:0,by:new Map(),open:0,pts:[],on:[],hop:[],air:{},hitAt:0,quiet:0,said:0,t:0};
  if(k==='fly'){const s=x-240>W-600-x?-1:1,X=clamp(x+s*(900+r()*300),240,W-600);for(let i=0;i<5;i++){const u=i/5,p=lerp(X,x,u)+(i?(r()-.5)*110:0);q.pts.push([p,ground(p)-(i%2?125:66)-r()*20])}}
  if(k==='steps'){const n=clamp(secretN(),3,5);for(let i=0;i<n;i++)q.pts.push([clamp(x+(i-(n-1)/2)*(230+r()*50),220,W-620),0]);q.on=q.pts.map(()=>-99)}
  if(k==='lamps'){const up=shuffled(plats.filter(p=>p.k==='b'&&p.x>240&&p.x<W-580&&easyUp(p)),R.seed+R.d);for(let i=0;i<4;i++){const p=i<3?up[i]:null,X=p?p.x+(r()-.5)*p.w*.5:320+(W-1000)*(i+.2+r()*.6)/4;q.pts.push([X,p?p.y:ground(X)])}}}
/* 여럿이 푼 것을 합쳐요. 때린 수는 더하고, 켠 등불은 모으고, 따라간 걸음은 가장 앞선 것 */
const traceSum=q=>{const L=[q.mine,...q.by.values()];return q.k==='crack'?L.reduce((a,b)=>a+b,0):q.k==='lamps'?L.reduce((a,b)=>a|b,0):Math.max(...L)};
const crackNeed=()=>5+2*secretN(),drumNeed=()=>{const n=secretN();return n<2?3:Math.max(2,Math.ceil(n*.6))};
const traceReady=()=>!!trace&&trace.ep===R.ep&&R.clear===1&&!trace.open;
function openTrace(){const q=trace;if(!q||q.open)return;q.open=now();me.acted=1;R.gates=[...R.gates,{x:q.x,k:'nook'}];const y=ground(q.x);ring(q.x,y-60,230,'#8fd8ff',.8,9);burst(q.x,y-60,'#bfeaff',26);if(Math.abs(q.x-me.x)<900)quake=Math.max(quake,.3);
  sound('altar',{x:q.x,v:.8});[0,3,5].forEach((n,i)=>soon(.15+i*.12,()=>chime(n,.8)));toast('숨은 문이 열렸습니다! 들어가지 않아도 괜찮습니다')}
function traceTick(t,dt){
  if(!trace||trace.ep!==R.ep)setTrace();const q=trace;if(!q)return;
  if(R.clear===1&&!q.t){q.t=t;if(cnt('nook')<2)soon(2.4,()=>{if(trace===q&&!q.open)toast('어디선가 옅은 바람이 새어 나옵니다')})}
  if(!traceReady())return;const F=fighters().filter(e=>!e.down),X=q.x,near=(e,x,r)=>Math.abs(e.x-x)<r;
  const p=q.k==='fly'?q.pts[traceSum(q)]:q.pts.length?q.pts.reduce((a,b)=>Math.abs(b[0]-me.x)<Math.abs(a[0]-me.x)?b:a):[X,ground(X)];
  if(p&&!q.said&&!me.down&&Math.hypot(me.x-p[0],me.y-34-p[1])<150){q.said=1;pop(me.x,me.y-184,TRACE[q.k].say,'#bfeaff',1)}
  if(q.k==='crack'){for(const e of mineL())if(!e.down&&e.an&&e.an.id<3&&e.an.t0!==e.knock&&near(e,X,175)&&(X-e.x)*e.f>-40){e.knock=e.an.t0;q.mine++;q.hitAt=t;me.acted=1;burst(X,ground(X)-40,'#9fd0e0',7);sound('hit_rock',{x:X,v:.8});if(traceSum(q)*2>crackNeed()&&!q.half){q.half=1;chime(1,.6)}}if(traceSum(q)>=crackNeed())openTrace()}
  if(q.k==='fly'){const i=traceSum(q);if(i>=q.pts.length)return openTrace();for(const e of mineL())if(!e.down&&Math.hypot(e.x-p[0],e.y-34-p[1])<96){q.mine=i+1;me.acted=1;chime(Math.min(5,i),.8);burst(p[0],p[1],'#8fd8ff',10);break}}
  if(q.k==='lamps'){const b=traceSum(q);q.pts.forEach(([x,y],i)=>{if(b>>i&1)return;if(mineL().some(e=>!e.down&&near(e,x,42)&&Math.abs(e.y-y)<46)){q.mine|=b|1<<i;me.acted=1;const n=q.pts.filter((_,j)=>q.mine>>j&1).length;chime(n,.8);ring(x,y-20,70,'#ffd98a',.5,5);pop(x,y-60,`${n}/${q.pts.length}`,'#ffe2a0',1)}});if(q.pts.every((_,i)=>traceSum(q)>>i&1))openTrace()}
  if(q.k==='steps'){q.pts.forEach(([x],i)=>{if(F.some(e=>near(e,x,40)&&e.y>ground(x)-30)){if(t-q.on[i]>5)chime(i,.7);q.on[i]=t}});if(q.on.every(v=>t-v<5))openTrace()}
  if(q.k==='drum'){for(const e of F){const on=e.g&&!e.on;if(on&&q.air[e.u]&&near(e,X,125)){q.hop.push([t,e.u]);sound('boing',{x:X,v:.5,rate:.55});ring(X,ground(X)-4,110,'#a8eca0',.4,5)}q.air[e.u]=!e.g}
    const one=secretN()<2;q.hop=q.hop.filter(h=>t-h[0]<(one?3.4:1));if((one?q.hop.length:new Set(q.hop.map(h=>h[1])).size)>=drumNeed())openTrace()}
  if(q.k==='hush'){const L=F.filter(e=>e!==bot&&near(e,X,430)),ok=L.some(e=>near(e,X,230))&&L.every(e=>Math.abs(e.vx)<25&&e.g&&!e.an);q.quiet=clamp(q.quiet+(ok?dt:-dt*3),0,3);if(q.quiet>=3)openTrace()}}

/* ----- 들어가기와 나오기 ----- */
const openNook=()=>enterRoom([R.ep+1,R.seed,R.d,'nook',headN(),0,R.t,relits()],true); // 길잡이만. 방 번호와 다시 켜기는 그대로
const nookPath=()=>[R.seed*31+R.d*7,NOOKS[nookOf()].w,likeOf(zoneOf(R.d)),'nook'];
const nookLand=(P,H,M)=>{P.length=M.length=0;NOOKS[nookOf()].land?.(P,rngOf(R.seed*41+R.d*3));for(const p of P)p[1]=Math.round(p[1]+ground(p[0])*.6)};
/* 끊겨 있던 사이에 친구들이 숨은 방에 들어갔거나 나왔으면, 못 받은 보상을 여기서 맞춰요. 방 수는 원래 방에서만 세요 */
function nookMend(q){
  if(R.seed!==q[1]||!R.d||q[3]==='camp')return;
  if(q[3]==='nook'&&q[2]===R.d&&R.k!=='nook'&&!R.paid){R.paid=1;tally.rooms++;me.picks+=picksOf(R.k,R.d)}
  if(R.k==='nook'&&q[2]>R.d&&!R.paid){R.paid=1;if(R.clear===1)me.picks+=BLESS_IN}}
function fillNook(){const k=nookOf(),r=rngOf(R.seed*43+R.d*5);mobs.length=0;R.fire=0;R.flies=[];R.nk=k;
  R.ns={ep:R.ep,miss:0,out:new Map(),bits:0,down:0,done:0,by:null,r:0,i:0,a:0,b:0,t:now(),...NOOKS[k].set?.(r)}}
const nookFault=()=>{let s=R.ns.miss;for(const v of R.ns.out.values())s+=v;return s},nookLeft=()=>Math.max(0,NOOKS[R.nk].T-(now()-R.at));
const fault=()=>{R.ns.miss++;me.acted=1},nookHurt=(e,n)=>{if((e.nookT||0)>now())return false;e.nookT=now()+.9;hurt(e,n*turnBase(),null,1);if(e===me)fault();return true};
function nookGoal(dt,t){ // 길잡이만
  const s=R.ns,q=NOOKS[R.nk],F=fighters(),up=F.filter(e=>!e.down),age=t-R.at;if(!s||s.ep!==R.ep)return;
  if(F.length&&F.every(e=>e.down&&!e.spare)){s.down+=dt;if(s.down>1)win(t,2);return}s.down=0;
  if(age>q.T)return win(t,q.half?.(up)?1:2);
  if(age>1&&up.length)q.goal(dt,t,up,age)}
function nookDone(){ // 모두의 화면에서 한 번
  const k=R.nk,q=NOOKS[k],won=R.clear===1,clean=won&&!q.easy&&nookFault()===0;
  for(const e of mineL())if(e.down){e.down=0;e.hp=maxHp(e)*.35;e.inv=now()+1}else if(won)heal(e,maxHp(e)*.3);
  if(!won){sfx('dim');title('문이 다시 닫힙니다','잃은 것은 없습니다. 가던 길을 계속 가세요',3000);stash();askBless();return}
  const light=LIGHT_IN*(clean?2:1)+(q.more?.()||0);me.picks+=BLESS_IN;tally.bonus+=light;tally.nooks=(tally.nooks|0)+1;const fresh=!cnt('nk_'+k);cntAdd('nk_'+k);gain('nook');
  title(clean?`한 번도 ${q.pure}`:'숨은 방 클리어!',`축복 1개와 빛조각 ${light}개`,3200);sfx('gate');[0,2,4,5].forEach((n,i)=>soon(i*.1,()=>chime(n,.9)));
  if(fresh)soon(3.4,()=>toast(`숨은 방 수첩 ${nookSeen()}/${Object.keys(NOOKS).length} · ${q.n}`));soon(1.2,()=>{$('toast').classList.remove('on');askBless()});stash()}

/* ----- 숨은 방 일곱 가지 -----
   w=너비, T=시간, land=발판, set=처음 값, goal=길잡이의 셈, tick=모두의 화면에서, news·hear=길잡이의 셈을 알리고 받기,
   text=위쪽 안내, wish=연습 친구와 자동 시험이 갈 곳, half=시간이 다 됐을 때 그래도 이긴 것인지 */
const MOONUP={rows:12,gap:104,v:70,wait:4},GLARE={x:760,still:.2},SONGLEN=[3,4,5],LATE=1.5,HOT={x0:380,near:62},PICKT=1.3;
const songAt=i=>W/2+(i-2)*250,oddAt=i=>330+i*(W-1130)/6;
const topPlat=()=>plats.at(-1),moonDark=(age=now()-R.at)=>70-Math.max(0,age-MOONUP.wait)*MOONUP.v; // 차오르는 어둠의 높이
const NOOKS={
  climb:{n:'달 우물',d:'어둠이 차오르기 전에 모두 꼭대기로 올라가세요',w:1800,T:32,pure:'빠지지 않음',
    land(P,r){let x=900;for(let i=0;i<MOONUP.rows;i++){const s=x>1060?-1:x<740?1:r()<.5?-1:1;x+=s*(130+r()*55);const y=-100-i*MOONUP.gap;P.push([x,y,176,'b']);if(i%3===1)P.push([clamp(x+(x>900?-1:1)*400,470,1190),y+12,132,'m'])}P.push([900,-100-MOONUP.rows*MOONUP.gap,460,'b'])},
    goal(dt,t,F){const y=topPlat().y,on=F.filter(e=>e.y<y+30).length;R.ns.a=on;R.ns.b=on===F.length?R.ns.b+dt:0;if(R.ns.b>.5||on&&moonDark()<y-10)win(t)},
    half:F=>F.some(e=>e.y<topPlat().y+30),
    tick(t){const y=moonDark(t-R.at);if(t-R.at>MOONUP.wait)for(const e of mineL())if(!e.down&&e.y>y){if(nookHurt(e,7)){burst(e.x,y,'#b48cff',16);sound('gas',{x:e.x,v:.6})}e.vy=-1080;e.y=Math.min(e.y,y);e.g=false;e.on=null;e.hop=0;e.dj=0}},
    text:()=>{const n=fighters().filter(e=>!e.down).length;return n<2?`꼭대기까지 ${Math.max(0,Math.round((me.y-topPlat().y)/50))}m`:`꼭대기에 ${R.ns.a}/${n}명`},
    wish(e){const T=topPlat();if(e.y<T.y+30)return Math.abs(e.x-T.x)>150?{go:T.x,now:1}:{go:e.x,now:1};
      const y=e.on?e.on.y:e.g?ground(e.x):e.aim?.y+100||e.y,L=plats.filter(p=>p.y<y-20&&p.y>y-(e.on||e.g?140:240)&&p.k==='b');const p=!e.g&&e.aim||L.sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x))[0];e.aim=p;if(!p)return{go:T.x,now:1};const D=Math.abs(p.x-e.x);return{go:p.x,now:1,jump:e.g&&D<205}},
    mark:()=>null},
  statue:{n:'돌아보는 장승',d:'장승이 돌아볼 때는 움직이지 마세요',w:3400,T:90,pure:'들키지 않음',
    set(r){const tl=[];let a=1.2;while(a<110){const s=.9+r()*1.7,k=1.2+r()*.8;tl.push([a,a+s,a+s+.32,a+s+.32+k]);a+=s+.32+k}return{tl}},
    goal(dt,t,F){const x=W-GLARE.x-70,n=F.filter(e=>e.x>x).length;R.ns.a=n;if(n===F.length)win(t)},half:F=>F.some(e=>e.x>W-GLARE.x-70),
    tick(t){const z=glare(t-R.at);if(z.k!=='look'||z.p<GLARE.still)return;for(const e of mineL())if(!e.down&&e.x<W-GLARE.x-70&&e.seen!==z.i&&(Math.abs(e.vx)>45||!e.g)){e.seen=z.i;if((e.nookT||0)>t)continue;nookHurt(e,8);e.vx=-760;e.vy=-430;e.g=false;e.on=null;e.dash=0;e.knockT=t+.5;pop(e.x,e.y-190,'들켰다!','#ff9477',1);fx.push({k:'glare',x:W-GLARE.x,X:e.x,Y:e.y-40,y:0,d:.35,t0:t})}
      for(const e of mineL())if((e.knockT||0)>t)e.vx=Math.min(e.vx,-420)},
    text:()=>{const n=fighters().filter(e=>!e.down).length,z=glare(now()-R.at);return`${z.k==='look'?'멈추세요!':'지금 달리세요'}${n>1?` · 도착 ${R.ns.a}/${n}명`:''}`},
    wish(e){const z=glare(now()-R.at),x=W-GLARE.x-20;return{go:e.x>x||z.k!=='sing'||z.p>z.d-.3?e.x:x+30,now:1}},mark:seen=>seen(W-GLARE.x)?null:{x:W-GLARE.x}},
  song:{n:'노래하는 돌',d:'돌이 빛난 순서를 외워 그대로 밟으세요',w:2100,T:110,pure:'틀리지 않음',
    land(P){for(let i=0;i<5;i++)P.push([songAt(i),-96,132,'b'])},
    set(r){const seq=SONGLEN.map(n=>{const L=[];while(L.length<n){const k=r()*5|0;if(k!==L.at(-1))L.push(k)}return L});return{seq,was:{},lit:[0,0,0,0,0],try:0}},
    goal(dt,t,F){const s=R.ns,q=s.seq[s.r];if(!s.b){for(const e of F)s.was[e.u]=stoneOf(e);if(t-s.t>showT(s.r)){s.b=1;s.t=t;me.acted=1}return}
      for(const e of F){const k=stoneOf(e),w=s.was[e.u]??-1;s.was[e.u]=k;if(k<0||w===k||k===q[s.i-1])continue;me.acted=1;if(k===q[s.i]){s.i++;if(s.i>=q.length){s.r++;s.i=0;s.b=0;s.t=t+.5;if(s.r>=SONGLEN.length){s.r=2;s.i=9;return win(t)}return}}else{s.try++;s.i=0;s.b=0;s.t=t+.9;if(s.try>4)win(t,2);return}}},
    tick(t){const s=R.ns;for(const e of fighters()){const k=e.down?-1:stoneOf(e);if(k>=0&&e.stoneWas!==k&&s.b){s.lit[k]=t;chime(k,1);burst(songAt(k),-100,'#bfeaff',8)}e.stoneWas=k}
      if(!s.b){const i=Math.floor((t-s.t-.7)/.62);if(i>=0&&i!==s.shown&&i<s.seq[s.r].length){s.shown=i;s.lit[s.seq[s.r][i]]=t;chime(s.seq[s.r][i],1)}}else s.shown=-1;
      if(s.try>(s.tried|0)){s.tried=s.try;s.miss++;quake=.35;sfx('boom',.7);toast('순서가 틀렸습니다! 돌이 화를 냅니다');for(const e of mineL())if(!e.down){fx.push({k:'bolt',x:e.x,y:e.y-420,X:e.x,Y:e.y-40,d:.35,t0:t});hurt(e,5*turnBase(),null,1)}}},
    news:()=>{const s=R.ns;return[s.r,s.i,s.b,s.try,Math.round((now()-s.t)*100)]},
    hear(z,lag){const s=R.ns,b=z[2]?1:0,r=num(z[0],0,2)|0;if(b!==s.b||r!==s.r||z[3]>s.try){s.t=now()-num(z[4],-200,9999)/100-lag;s.shown=-1}s.r=r;s.i=num(z[1],0,9)|0;s.b=b;s.try=Math.max(s.try,num(z[3],0,9)|0)},
    text:()=>{const s=R.ns;return s.b?`순서대로 밟기 ${s.i}/${SONGLEN[s.r]}`:`순서 기억하기 · ${s.r+1}/3번째 노래`},
    wish(e){const s=R.ns;if(!s.b)return{go:e.x,now:1};const k=s.seq[s.r][s.i];if(k===undefined)return{go:e.x,now:1};const x=songAt(k),who=fighters().filter(o=>!o.down).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x)||(a.u<b.u?-1:1))[0];if(who!==e)return{go:e.x,now:1};const D=Math.abs(x-e.x);return stoneOf(e)===k?{go:x,now:1,jump:1}:{go:x,now:1,jump:D<92&&e.g}},mark:()=>null},
  shade:{n:'늦게 오는 그림자',d:'내 그림자가 지나온 길을 따라옵니다. 멈추지 말고 빛을 모으세요',w:2100,T:70,pure:'닿지 않음',
    land(P){const m=1050;P.push([m-430,-114,190,'b'],[m+430,-114,190,'b'],[m-170,-214,150,'b'],[m+170,-214,150,'b'],[m-660,-214,150,'b'],[m+660,-214,150,'b'])},
    set(r){const n=clamp(3+Math.ceil(R.n/2),4,6),L=[],spots=plats.map(p=>[p.x,p.y-34]);for(let g=0;g<4;g++){const up=shuffled(spots,R.seed+g*7+R.d);for(let i=0;i<n;i++)if(i%2&&up.length)L.push(up.pop());else{const x=230+r()*(W-820);L.push([x,ground(x)-34])}}return{pts:L,n,trail:new Map()}},
    goal(dt,t){if(shadeWave()>3)win(t)},
    tick(t){const s=R.ns;for(const e of fighters()){let L=s.trail.get(e.u);if(!L)s.trail.set(e.u,L=[]);if(e.down)L.length=0;else L.push([t,e.x,e.y,e.f,e.vx]);while(L.length&&t-L[0][0]>LATE+.4)L.shift()}
      const w=shadeWave();s.pts.forEach(([x,y],i)=>{if((i/s.n|0)!==w||s.bits>>i&1)return;if(mineL().some(e=>!e.down&&Math.hypot(e.x-x,e.y-34-y)<50)){s.bits|=1<<i;me.acted=1;chime(i%s.n,.9);burst(x,y,'#ffe98a',12);ring(x,y,60,'#ffe98a',.4,5)}});
      if(t-R.at>3)for(const e of mineL()){const L=s.trail.get(e.u),z=L&&lateOf(L,t);if(z&&!e.down&&Math.abs(e.x-z[1])<27&&Math.abs(e.y-z[2])<52&&nookHurt(e,6)){burst(z[1],z[2]-34,'#8a6bd8',14);L.length=0}}},
    text:()=>{const s=R.ns,w=Math.min(3,shadeWave()),n=s.pts.filter((_,i)=>(i/s.n|0)===w&&s.bits>>i&1).length;return`빛 ${n}/${s.n} · ${w+1}/4번째`},
    wish(e){const s=R.ns,w=shadeWave(),L=s.pts.filter((_,i)=>(i/s.n|0)===w&&!(s.bits>>i&1)).sort((a,b)=>Math.hypot(a[0]-e.x,a[1]-e.y)-Math.hypot(b[0]-e.x,b[1]-e.y))[0];if(!L)return null;if(!e.g&&e.aimX!==undefined)return{go:e.aimX,now:1};let x=L[0];if(L[1]<e.y-170){const p=plats.filter(p=>p.y>L[1]+60&&p.y<e.y-20&&p.y>(e.on?e.on.y:ground(p.x))-134).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0];if(p)x=p.x}e.aimX=x;return{go:x,now:1,jump:L[1]<e.y-80&&Math.abs(x-e.x)<(e.on?172:130),drop:L[1]>e.y+20}},
    mark:seen=>{const s=R.ns,w=shadeWave(),L=s.pts.filter((_,i)=>(i/s.n|0)===w&&!(s.bits>>i&1));return!L.length||L.some(q=>seen(q[0]))?null:{x:L.reduce((a,b)=>Math.abs(b[0]-me.x)<Math.abs(a[0]-me.x)?b:a)[0]}}},
  coins:{n:'통통이 잔치',d:'금빛 꼬마를 많이 잡으세요. 불씨꾼이 섞여 있습니다',w:2300,T:30,easy:1,
    set:()=>({no:0,next:0}),need:()=>4+3*R.n,
    goal(dt,t,F){const s=R.ns;for(const q of mobs)if(q.k==='coin'&&q.dead&&!q.told){q.told=1;if(mobHp(q)<=0){s.a++;me.acted=1}}
      if(t<s.next||alive().length>5+R.n||nookLeft()<2)return;s.next=t+Math.max(.45,1.25-.13*R.n);const e=F[Math.random()*F.length|0],bad=++s.no%5===0;spawn(bad?'ember':'coin',clamp(e.x+(Math.random()<.5?-1:1)*(300+Math.random()*260),200,W-200)).awake=true},
    half:()=>R.ns.a>=NOOKS.coins.need(),more:()=>Math.min(60,R.ns.a*2),tick(){},
    news:()=>[R.ns.a],hear(z){R.ns.a=num(z[0],0,999)|0},
    text:()=>`잡은 꼬마 ${R.ns.a}/${NOOKS.coins.need()} · ${Math.ceil(nookLeft())}초`,wish:()=>null,mark:()=>null},
  flame:{n:'뜨거운 불씨',d:'오래 들면 뜨거워집니다. 번갈아 들고 화로까지 옮기세요',w:3500,T:100,pure:'놓치지 않음',
    set:()=>({who:'',x:HOT.x0,heat:0,cool:{},next:0,cup:0,pops:0,had:'',held:0}),
    goal(dt,t,F){const s=R.ns,F1=F.length<2,z=F.find(e=>e.u===s.who);
      if(!z){if(s.who){s.who='';s.heat=0}const e=F.find(e=>Math.abs(e.x-s.x)<HOT.near&&e.y>ground(s.x)-110&&!(t<s.cool[e.u]));if(e){s.who=e.u;s.heat=0;s.held=t;me.acted=1}}
      else{s.x=z.x;s.heat+=dt/hotT();const c=cups().filter(x=>x<z.x+20).length;if(c>s.cup){s.cup=c;s.heat=0;me.acted=1}
        const o=t-s.held>.7&&F.filter(e=>e!==z&&Math.hypot(e.x-z.x,e.y-z.y)<HOT.near&&!(t<s.cool[e.u])).sort((a,b)=>b.x-a.x)[0];if(o){s.cool[z.u]=t+2.4+.5*R.n;s.who=o.u;s.heat=0;s.held=t;me.acted=1}
        else if(s.heat>=1){s.had=z.u;s.pops++;s.who='';s.heat=0;s.cool[z.u]=t+(F1?1:2.4);me.acted=1}
        else if(z.x>hotEnd()-46)return win(t)}
      if(t>s.next&&alive().length<2+R.n){s.next=t+Math.max(1.8,3.6-.3*R.n);const L=POOL[zoneOf(R.d)].filter(q=>q[0]!=='bloom');spawn(dice(Math.random,L),clamp(s.x+(Math.random()<.65?1:-1)*(430+Math.random()*180),130,W-130)).awake=true}},
    tick(t){const s=R.ns;if(s.pops>(s.popped|0)){s.popped=s.pops;const e=mineL().find(e=>e.u===s.had);ring(s.x,ground(s.x)-60,130,'#ff9477',.4,8);burst(s.x,ground(s.x)-60,'#ff9477',18);if(e){e.nookT=0;nookHurt(e,6);pop(e.x,e.y-184,'앗, 뜨거!','#ff9477',1)}}
      if(s.who!==s.old){if(s.who&&s.old!==undefined){const e=fighters().find(e=>e.u===s.who);if(e){chime(s.old?4:2,.9);ring(e.x,e.y-90,70,'#ffc270',.35,5);if(e===me)toast('불씨를 들었습니다! 뜨거워지기 전에 넘기세요')}}s.old=s.who}
      for(const e of mineL())if(e.u===s.who)e.vx=clamp(e.vx,-170,170);if(!leads()&&s.who){const e=fighters().find(e=>e.u===s.who);if(e)s.x=e.x;s.heat=Math.min(1,s.heat+(t-(s.tt||t))/hotT())}s.tt=t},
    news:()=>{const s=R.ns;return[Math.round(s.x),Math.round(s.heat*100),s.cup,s.pops,s.who||0,s.had||0]},
    hear(z){const s=R.ns,id=v=>typeof v==='string'&&/^u[a-z0-9]{1,9}$/.test(v)?v:'';s.x=num(z[0],0,W,s.x);s.heat=num(z[1],0,100)/100;s.cup=num(z[2],0,20)|0;s.had=id(z[5]);s.pops=Math.max(s.pops,num(z[3],0,999)|0);s.who=id(z[4])},
    text:()=>{const s=R.ns,p=Math.round(clamp((s.x-HOT.x0)/(hotEnd()-HOT.x0),0,1)*100);return s.who===uid?`불씨 운반 중 · 화로까지 ${100-p}%`:s.who?`화로까지 ${100-p}% · 곁에서 넘겨받기`:'떨어진 불씨 줍기'},
    wish(e){const s=R.ns,h=s.who&&fighters().find(o=>o.u===s.who);if(h===e)return{go:hotEnd()+30,now:1};if(!h)return{go:s.x,now:Math.abs(s.x-e.x)<500?1:0};return Math.abs(h.x+60-e.x)>70?{go:h.x+60,now:s.heat>.35?1:0}:null},
    mark:seen=>{const s=R.ns,x=s.who===uid?hotEnd():s.x;return seen(x)?null:{x}}},
  odd:{n:'다른 등불 하나',d:'하나만 조금 다릅니다. 그 밑에 절반 넘게 모이세요',w:2400,T:95,pure:'틀리지 않음',
    set(r){return{want:[0,1,2].map(()=>r()*7|0),how:shuffled([0,1,2,3],R.seed+R.d*9),gone:0,at:-1}},
    goal(dt,t,F){const s=R.ns,c=Array.from({length:7},(_,i)=>s.gone>>i&1?0:F.filter(e=>Math.abs(e.x-oddAt(i))<50&&e.y>ground(e.x)-60).length),m=c.indexOf(Math.max(...c));
      if(t-s.t<1.2)return;if(c[m]*2>=F.length&&c[m]&&!alive().some(q=>q.el)){if(s.at!==m){s.at=m;s.b=0}s.b+=dt/PICKT;if(s.b>=1){s.b=0;s.at=-1;s.t=t;me.acted=1;if(m===s.want[s.r]){s.a++;if(s.r>=2)return win(t);s.r++;s.gone=0}else{s.gone|=1<<m;s.i++;const L=POOL[zoneOf(R.d)];spawn(L[(R.seed+m)%Math.min(3,L.length)][0],oddAt(m)+90,1).awake=true;for(let i=0;i<R.n-1;i++)spawn(dice(Math.random,L),oddAt(m)+(i%2?1:-1)*(150+i*40)).awake=true}}}else{s.b=Math.max(0,s.b-dt*2);if(!s.b)s.at=-1}},
    tick(t){const s=R.ns;if(s.a>(s.ok|0)){s.ok=s.a;ring(oddAt(s.want[s.a-1]),ground(oddAt(s.want[s.a-1]))-120,150,'#ffe98a',.6,8);[0,2,4].forEach((n,i)=>soon(i*.09,()=>chime(n,.9)));if(s.a<3)toast('정답! 이번에는 다른 곳이 다릅니다')}if(s.i>(s.no|0)){s.no=s.i;s.miss++;quake=.3;sfx('boom',.6);toast('그 등불이 아닙니다! 숨어 있던 적이 나옵니다')}},
    news:()=>{const s=R.ns;return[s.r,s.gone,s.at,Math.round(s.b*100),s.a,s.i]},hear(z){const s=R.ns;s.r=num(z[0],0,2)|0;s.gone=num(z[1],0,127)|0;s.at=num(z[2],-1,6)|0;s.b=num(z[3],0,100)/100;s.a=Math.max(s.a,num(z[4],0,3)|0);s.i=Math.max(s.i,num(z[5],0,99)|0)},
    text:()=>`다른 등불 찾기 ${R.ns.a}/3`,wish(e){const s=R.ns;return e===bot?null:{go:oddAt(s.want[s.r]),now:alive().length?0:1}},mark:()=>null}};
/* 장승의 때: sing=등을 돌리고 노래하는 동안, turn=돌아서는 순간, look=보고 있는 동안. p=그때부터 흐른 초, d=모두 걸리는 초 */
function glare(a){const L=R.ns.tl;for(let i=0;i<L.length;i++){const[s,b,c,e]=L[i];if(a<s)return{k:'sing',p:0,d:9,i,wait:1};if(a<b)return{k:'sing',p:a-s,d:b-s,i};if(a<c)return{k:'turn',p:a-b,d:c-b,i};if(a<e)return{k:'look',p:a-c,d:e-c,i}}return{k:'sing',p:0,d:9,i:99}}
const stoneOf=e=>{if(!e.g||e.y>ground(e.x)-60)return-1;for(let i=0;i<5;i++)if(Math.abs(e.x-songAt(i))<74)return i;return-1},showT=r=>.7+SONGLEN[r]*.62+.25;
const shadeWave=()=>{const s=R.ns;for(let g=0;g<4;g++)for(let i=0;i<s.n;i++)if(!(s.bits>>(g*s.n+i)&1))return g;return 4},lateOf=(L,t)=>{if(!L.length||t-L[0][0]<LATE)return null;let z=L[0];for(const q of L)if(t-q[0]>=LATE)z=q;else break;return z};
const hotEnd=()=>W-GLARE.x,hotT=()=>Math.max(2.6,4.6-.35*Math.max(0,R.n-1)),cups=()=>R.n>2?[]:[1,2,3].map(i=>HOT.x0+i*(hotEnd()-HOT.x0)/4); // 둘까지는 불씨를 식히는 물그릇이 있어요
/* 잔치의 금빛 꼬마: 금빛 통통이처럼 도망 다녀요 */
MOBS.coin={n:'금빛 꼬마',as:'goldy',hp:15,w:21,h:36,sp:0,acts:[],far:0,see:0,gap:[9,9]};KIND.push('coin');

/* ----- 매 순간, 소식, 안내 ----- */
let nookIn=0;
function secretTick(dt){
  if(camp()){trace=null;return}const t=now();if(R.k!=='nook'){traceTick(t,dt);return}
  const s=R.ns;if(!s||s.ep!==R.ep)return;
  if(nookIn!==R.ep){nookIn=R.ep;const q=NOOKS[R.nk];if(!R.clear){title(q.n,q.d,4200);sound('altar',{v:.6})}
    if(tally.late&&!tally.rooms){tally.rooms=1;me.picks+=picksOf('hunt',R.d)}} // 숨은 방에서 처음 만난 친구도 이 번호의 방까지는 깬 것으로 봐요
  if(!R.clear)NOOKS[R.nk].tick(t,dt)}
function secretNews(){
  if(camp())return undefined;if(R.k!=='nook')return trace&&trace.ep===R.ep&&(trace.mine||trace.open)?[R.ep,trace.mine,trace.open?1:0]:undefined;
  const s=R.ns;return!s||s.ep!==R.ep?undefined:[R.ep,s.miss,s.bits,leads()&&!R.clear?[Math.round((now()-R.at)*100),...(NOOKS[R.nk].news?.()||[s.a])]:0]}
function hearSecret(o,z){
  if(!Array.isArray(z)||z[0]!==R.ep)return;const a=num(z[1],0,1e6)|0;
  if(R.k!=='nook'){if(!trace||trace.ep!==R.ep)setTrace();if(!trace)return;trace.by.set(o.u,Math.max(trace.by.get(o.u)||0,a));if(z[2]&&R.clear)openTrace();return}
  const s=R.ns;if(!s||s.ep!==R.ep)return;s.out.set(o.u,Math.max(s.out.get(o.u)||0,a));s.bits|=num(z[2],0,16777215)|0;
  const L=z[3];if(!Array.isArray(L)||leader()!==o.u||R.clear||!Number.isFinite(L[0]))return;const lag=clamp((o.rtt??60)/2000,0,.25),at=now()-num(L[0],0,20000)/100-lag;if(Math.abs(at-R.at)>.3)R.at=at;
  const q=NOOKS[R.nk];if(q.hear)q.hear(L.slice(1),lag);else s.a=num(L[1],0,99)|0}
const nookGoalText=()=>`숨은 방 · ${NOOKS[R.nk].text()}`,nookMark=seen=>R.ns?NOOKS[R.nk].mark(seen):null,nookWish=e=>R.clear||e.down||!R.ns?null:NOOKS[R.nk].wish(e);

/* ----- 수첩과 도전 과제 ----- */
const nookSeen=()=>Object.keys(NOOKS).filter(k=>cnt('nk_'+k)).length;
Object.assign(FEATS,{nook1:{n:'바람이 새는 곳',d:'숨은 방 1개 클리어',c:1,at:()=>cnt('nook'),l:30},nook7:{n:'숲이 감춘 것들',d:'숨은 방 7가지 모두 클리어',c:7,at:nookSeen,l:150}});
{const f=showPage;showPage=(k=page)=>{f(k);if(k!=='log')return;const e=document.createElement('div');e.innerHTML=`<h3>숨은 방 ${nookSeen()}/${Object.keys(NOOKS).length}</h3><p>${Object.entries(NOOKS).map(([k,q])=>cnt('nk_'+k)?`${q.n} ${cnt('nk_'+k)}번`:'미발견').join(' · ')}</p>`;$('p_log').insertBefore(e,$('p_log').lastChild)}}
