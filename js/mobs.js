/* ===== 움직이는 적 =====
   MOBS: n=이름, hp=체력, w·h=크기, sp=걸음, fly=떠 있는 높이, acts=쓰는 공격, far=서고 싶은 거리, see=공격을 시작하는 거리, gap=공격 사이 쉬는 시간 */
const MOBS={
  moss:{n:'이끼통통',hp:44,w:24,h:40,sp:0,acts:['hop'],far:0,see:430,gap:[.9,1.7]},
  thorn:{n:'가시멧돌',hp:78,w:34,h:48,sp:80,acts:['dash'],far:190,see:330,gap:[1.7,2.7]},
  wisp:{n:'도깨비불',hp:36,w:20,h:44,sp:115,fly:46,acts:['orb'],far:240,see:400,gap:[1.8,2.8]},
  shroom:{n:'포자버섯',hp:92,w:29,h:64,sp:48,acts:['puff'],far:60,see:120,gap:[1.4,2.2]},
  bat:{n:'밤나방',hp:46,w:26,h:34,sp:150,fly:200,acts:['dive'],far:90,see:260,gap:[1.7,2.8]},
  bloom:{n:'꽃사수',hp:70,w:26,h:70,sp:0,acts:['lob'],far:0,see:560,gap:[2,3]},
  wolf:{n:'재늑대',hp:74,w:36,h:46,sp:190,acts:['bite'],far:130,see:210,gap:[1.2,2]},
  guardian:{n:'그림자 등지기',hp:120,w:30,h:74,sp:66,acts:['cleave'],far:60,see:105,gap:[1.2,1.9],shield:1},
  ember:{n:'불씨꾼',hp:48,w:22,h:42,sp:185,acts:['boom'],far:0,see:74,gap:[.2,.3]},
  oldroot:{n:'오래뿌리',hp:1750,w:72,h:206,sp:46,boss:1,acts:['slam','roots','acorn'],far:120,see:900,gap:[1.1,1.8]},
  queen:{n:'달나방 여왕',hp:1650,w:58,h:120,sp:130,fly:54,boss:1,acts:['dust','swoop','pillar'],far:230,see:900,gap:[1,1.7]},
  stag:{n:'등불을 삼킨 자',hp:3100,w:80,h:190,sp:88,boss:1,acts:['charge','spikes','rain','nova'],far:170,see:1200,gap:[.9,1.5]},
  turtle:{n:'돌등거북',hp:1800,w:84,h:122,sp:52,boss:1,acts:['roll','leap','burst'],far:150,see:900,gap:[1.1,1.8]},
  king:{n:'포자 임금',hp:1950,w:60,h:176,sp:60,boss:1,acts:['clouds','bounce','ringshot'],far:170,see:900,gap:[1,1.7]},
  owl:{n:'그믐 부엉이',hp:2350,w:62,h:132,sp:140,fly:58,boss:1,acts:['swoop','sweep','dust','eclipse'],far:220,see:1200,gap:[.9,1.5]},
  goldy:{n:'금빛 통통이',hp:52,w:24,h:40,sp:0,acts:[],far:0,see:0,gap:[9,9]}};
const KIND=Object.keys(MOBS),BOSSES=[['oldroot','turtle'],['queen','king'],['stag','owl']],bossOf=d=>BOSSES[d>=12?2:d>=8?1:0][(R.seed>>(d/4|0))&1]; // 판마다 둘 중 하나
const POOL=[null,[['moss',5],['thorn',3],['wisp',3]],[['shroom',4],['bat',4],['bloom',2.5],['moss',2],['wisp',1]],[['wolf',4],['guardian',3],['ember',3],['bloom',1],['bat',1.5]]];
const mobs=[];
const mobHp=q=>{let s=q.max-q.mine;for(const v of q.by.values())s-=v;return Math.max(0,s)};
const flyY=q=>ground(q.x)-(MOBS[q.k].fly||0);
function addMob(id,k,x,el){
  const m=MOBS[k],d=Math.max(1,R.d),n=R.n-2,q={id,k,el:el?1:0,x,y:0,vx:0,vy:0,f:-1,g:true,ex:0,ey:0,hit:-9,stun:0,root:0,taunt:null,act:null,an:0,next:now()+1+(id*37%10)/9,mine:0,by:new Map(),dead:0,at:now(),bindAt:-9,burn:null,s:el?1.32:1,
    max:Math.round(m.hp*(m.boss?1:1.12)*(1+(m.boss?.065:.145)*(d-1))*(1+(m.boss?.62:.42)*n)*(el?2.7:1)*(1+.14*R.t)),pow:1.5*(omen('gold')?1.1:1)*(1+(m.boss?.045:.058)*(d-1))*(1+.08*R.t)*(el?1.25:1)};
  if(m.boss)q.extra=extraOf(k);q.w=m.w*q.s;q.h=m.h*q.s;q.y=flyY(q);mobs.push(q);return q}
const dice=(r,L)=>{let s=r()*L.reduce((a,q)=>a+q[1],0);for(const q of L)if((s-=q[1])<=0)return q[0];return L[0][0]};
/* 정예는 저마다 성질이 하나 있어요 */
const TRAITS=[null,{n:'재빠른',c:'#7fdcff'},{n:'단단한',c:'#c3dcd6'},{n:'불타는',c:'#ff9477'},{n:'되살아나는',c:'#b9f29a'}];
const traitOf=q=>q.el?TRAITS[1+(q.id+R.seed)%4]:null,isT=(q,n)=>q.el&&1+(q.id+R.seed)%4===n;
function fillRoom(){ // 방에 처음 서 있는 적. 모두의 화면에서 똑같이 나와요
  mobs.length=0;R.fire=0;R.flies=R.k==='glow'?fliesFor():[];if(camp()||calmRoom()||R.k==='wave'||R.k==='guard'){if(R.k==='guard')R.lamp=R.lampMax=100+30*(R.n-2);return}
  if(R.k==='boss'){addMob(1,bossOf(R.d),W*.64);return}
  const r=rngOf(R.seed+R.d*71),L=POOL[zoneOf(R.d)],n=Math.round((8+R.d*.45+(R.n-2)*1.7)*(R.k==='glow'?.5:1)),groups=Math.ceil(n/3);let id=1;
  for(let i=0;i<n;i++){const g=i%groups,x=640+(W-1060)*(g+.35)/groups+(r()-.5)*150;addMob(id++,dice(r,R.d===1&&i<3?[['moss',1]]:L),x)}
  const gold=R.k==='elite'?R.d>6?2:1:R.t>=3&&R.d>2?1:0;if(gold){const L2=L.slice(0,3);for(let i=0;i<gold;i++)addMob(id++,L2[(R.seed+i)%L2.length][0],W-620-i*420,1)}}

/* 길잡이만: 파도, 등불 지키기, 끝났는지 */
const freeId=()=>mobs.reduce((a,q)=>Math.max(a,q.id),0)+1;
function spawn(k,x){const q=addMob(freeId(),k,clamp(x,120,W-120));q.next=now()+.9;arrive(q);return q}
const arrive=q=>{for(let i=0;i<2;i++)burst(q.x,q.y-20,'#ff9477',8);ring(q.x,q.y-q.h*.4,60,'#ff9477',.45,4)};
function goal(dt,t){
  const L=POOL[zoneOf(R.d)],n=alive().length,big=R.n-2,age=t-R.at,side=i=>i%2?W-140-Math.random()*170:140+Math.random()*170;
  if(R.k==='wave'){if(!n&&age>1.2){if(!R.quiet)R.quiet=t;if(t-R.quiet>(R.wave?1.3:.3)){R.quiet=0;if(R.wave>=3)return win(t);R.wave++;const c=Math.round(4+R.wave+R.d*.25+big*1.1);for(let i=0;i<c;i++)spawn(dice(Math.random,L),side(i))}}return}
  if(R.k==='guard'){if(!R.wave){R.wave=1;R.left=38;R.next=t+.8}R.left=Math.max(0,R.left-dt);
    if(t>R.next&&R.left>5&&n<6+big*2){R.next=t+Math.max(2.1,4.2-R.d*.1-big*.45);spawn(dice(Math.random,L.filter(q=>q[0]!=='bloom')),side(R.wave++))}
    for(const q of alive())if(Math.abs(q.x-W/2)<95&&!(q.stun>t))R.lamp-=dt*2.2*q.pow;
    if(R.lamp<=0){R.lamp=0;win(t,2)}else if(R.left<=0)win(t);return}
  if(R.k==='glow'){if(fliesLeft()<1)return win(t);if(!R.next)R.next=t+7;if(t>R.next&&n<5+big*2){R.next=t+Math.max(2.6,5.2-R.d*.12-big*.5);const e=F1();if(e)spawn(dice(Math.random,L.filter(q=>q[0]!=='bloom')),e.x+(Math.random()<.5?-1:1)*(330+Math.random()*160))}return}
  if(!n&&age>.6)win(t)}
/* 반딧불 찾기: 발판과 땅 위에 흩어진 불빛을 모두 모아요. 누가 모았는지는 상관없고, 모은 표시는 늘어나기만 해요 */
function fliesFor(){const r=rngOf(R.seed+R.d*13),A=upable().filter(p=>p.k==='b'&&p.x>380&&p.x<W-330).map(p=>[p.x,p.y-46]),L=[];while(A.length&&L.length<9)L.push(A.splice(r()*A.length|0,1)[0]);const k=11+Math.min(3,R.n-2)-L.length;for(let i=0;i<k;i++){const x=480+(W-900)*(i+.5)/k;L.push([x,ground(x)-(i%2?128:52)])}return L}
/* 뛰어서 갈 수 있는 발판만 골라요 */
function upable(){const ok=new Set(plats.filter(p=>ground(p.x)-p.y<=134));for(let i=0;i<3;i++)for(const p of plats)if(!ok.has(p)&&[...ok].some(o=>Math.abs(o.x-p.x)<(o.w+p.w)/2+110&&o.y-p.y<=(o.k==='m'?230:130)))ok.add(p);return[...ok]}
/* 1분이 지나면 남은 불빛이 땅 가까이 내려와서, 막히는 일이 없어요 */
const flyLow=q=>lerp(q[1],Math.max(q[1],ground(q[0])-50),clamp((now()-R.at-60)/8,0,1));
const fliesLeft=()=>R.flies.reduce((a,q,i)=>a+(R.fire>>i&1?0:1),0),F1=()=>{const L=fighters().filter(e=>!e.down);return L[Math.random()*L.length|0]};
function takeFlies(){if(R.k!=='glow'||R.clear)return;R.flies.forEach((q,i)=>{if(!(R.fire>>i&1)&&mineL().some(e=>!e.down&&Math.hypot(e.x-q[0],e.y-34-flyLow(q))<54)){gotFly(i);me.acted=1}})}
function gotFly(i){R.fire|=1<<i;const[x,y]=R.flies[i],k=R.flies.length-fliesLeft();ring(x,y,70,'#ffe98a',.5,5);burst(x,y,'#ffe98a',14);pop(x,y-20,`${k}/${R.flies.length}`,'#ffe98a',1);chime(k%6,.8)}
function win(t,how=1){R.clear=how;R.clearAt=t;for(const q of mobs)if(!q.dead){q.dead=t;burst(q.x,q.y-q.h/2,'#a9ecd9',12)}me.acted=1}

/* ===== 공격: w=예고 시간, d=모두 걸리는 시간, go=예고가 끝난 순간, run=그 뒤 계속 ===== */
const body2=(q,a,n,px=14,py=0)=>{for(const e of mineL())if(!e.down&&!a.seen.has(e)&&Math.abs(e.x-q.x)<q.w+px&&e.y>q.y-q.h-py&&e.y-58<q.y+4){a.seen.add(e);hurt(e,n*q.pow,q)}};
const zap=(q,a,test,n)=>{for(const e of mineL())if(!e.down&&!a.seen.has(e)&&test(e)){a.seen.add(e);hurt(e,n*q.pow,q)}};
const foeShot=(q,o)=>shots.push({foe:1,f:1,vx:0,vy:0,g:0,r:12,life:3,n:11*q.pow,by:q,seen:new Set(),...o});
const low=(e,h=64)=>e.y>ground(e.x)-h,shake=(x,p)=>{if(Math.abs(me.x-x)<620){quake=Math.max(quake,p);sfx('boom',Math.min(1,p*2))}};
const rainX=(a,i)=>clamp(a.tx+((i*389+a.n*157)%1100)-550,90,W-90),pillarX=(q,a,i)=>a.tx+(i-2)*(mobHp(q)<q.max*.5?150:185);
const cloudX=(a,i)=>clamp(a.tx+(i-1.5)*205+(a.n*83%90)-45,90,W-90),sweepX=(a,i)=>a.tx+(a.n%2?1:-1)*(i-4)*112,moonX=(a,i)=>clamp(a.tx+(i?1:-1)*(190+a.n*57%150),130,W-130);
const ACT={
  hop:{w:.4,d:1.15,go(q,a){q.vy=-470;q.g=false;q.vx=clamp((a.tx-q.x)/.5,-250,250)},run(q,a){if(!q.g)body2(q,a,10,8);else if(!a.land){a.land=1;q.vx=0;burst(q.x,q.y,'#8fe6bd',5)}}},
  dash:{w:.62,d:1.3,go(q,a){a.vx=q.f*590},run(q,a,p){q.vx=p<1.15?a.vx:a.vx*.3;body2(q,a,16,6)}},
  orb:{w:.6,d:.85,go(q,a){const x=q.x+q.f*16,y=q.y-24,A=Math.atan2(a.ty-36-y,a.tx-x);for(const k of q.el?[-.22,0,.22]:[0])foeShot(q,{k:'orb',x,y,vx:Math.cos(A+k)*330,vy:Math.sin(A+k)*330})}},
  puff:{w:.8,d:1.5,go(q){fx.push({k:'spore',x:q.x,y:q.y-26,r:128*q.s,d:.8,t0:now()})},run(q,a,p){if(p<1.25)zap(q,a,e=>Math.hypot(e.x-q.x,e.y-30-(q.y-26))<128*q.s,14)}},
  dive:{w:.55,d:2.1,go(q,a){const T=.42;a.vx=clamp((a.tx-q.x)/T,-900,900);a.vy=(a.ty-14-q.y)/T},run(q,a,p){if(p<.97){q.vx=a.vx;q.vy=a.vy;if(q.y>ground(q.x)-10)q.vy=0;body2(q,a,12,10,6)}else{q.vx*=.9;q.vy=p<1.7?0:-260}},free:1},
  lob:{w:.7,d:1,go(q,a){const y=q.y-q.h;for(const[i,T]of[[-1,.85],[0,1],[1,1.15]]){const g=1000;foeShot(q,{k:'pod',x:q.x,y,vx:(a.tx+i*95-q.x)/T,vy:(ground(a.tx)-y)/T-.5*g*T,g,r:13,life:2.5})}}},
  bite:{w:.36,d:1.25,run(q,a,p){const k=p<.62?0:p<.84?-1:p<1.1?1:-1;if(k>=0){if(a.leg!==k){a.leg=k;a.seen.clear();if(k)q.f=a.tx2>q.x?1:-1}q.vx=q.f*640;body2(q,a,11,4)}else q.vx*=.7},go(q,a){a.tx2=a.tx}},
  cleave:{w:.7,d:1.15,go(q,a){slash({x:q.x,y:q.y},q.f,'#ff9477',118*q.s);zap(q,a,e=>(e.x-q.x)*q.f>-26&&(e.x-q.x)*q.f<128*q.s&&e.y>q.y-86*q.s,15)}},
  boom:{w:.75,d:.8,go(q,a){fx.push({k:'spore',x:q.x,y:q.y-20,r:135,d:.5,t0:now(),c:1});ring(q.x,q.y-20,140,'#ff9477',.4,8);shake(q.x,.25);zap(q,a,e=>Math.hypot(e.x-q.x,e.y-q.y)<135,24);fall(q,1)}},
  slam:{w:.95,d:1.6,go(q,a){fx.push({k:'crack',x:q.x,y:q.y,r:250,d:.8,t0:now()});ring(q.x,q.y-8,250,'#ff9477',.45,9);shake(q.x,.45);zap(q,a,e=>Math.abs(e.x-q.x)<245&&low(e,78),24)}},
  roots:{w:.8,d:2.9,run(q,a,p){const twice=mobHp(q)<q.max*.3,go=(t0,id)=>{const r=(p-t0)*430;if(r<0||r>760)return;for(const e of mineL())if(!e.down&&!a.seen.has(e.u+id)&&Math.abs(Math.abs(e.x-q.x)-r-60)<32&&low(e,58)){a.seen.add(e.u+id);hurt(e,18*q.pow,q)}};go(.8,1);if(twice)go(1.5,2)}},
  acorn:{w:.65,d:1.3,go(q,a){const y=q.y-q.h*.8;for(let i=-2;i<=2;i++){const T=.95+Math.abs(i)*.1,g=1050,X=a.tx+i*118;foeShot(q,{k:'pod',x:q.x,y,vx:(X-q.x)/T,vy:(ground(X)-y)/T-.5*g*T,g,r:15,life:2.5,n:15*q.pow})}}},
  call:{w:.9,d:1.3,go(q){ring(q.x,q.y-q.h*.5,220,'#ff9477',.7,6);if(leads()&&alive().length<7){const k={oldroot:'moss',queen:'bat',stag:Math.random()<.5?'wolf':'ember',turtle:'thorn',king:'shroom',owl:Math.random()<.5?'bat':'wolf'}[q.k];for(let i=0;i<2+(R.n>3?1:0);i++)spawn(k,q.x+(i%2?1:-1)*(200+Math.random()*180))}}},
  dust:{w:.75,d:1.35,go(q,a){const y=q.y-50,A=Math.atan2(a.ty-40-y,a.tx-q.x);for(let i=-3;i<=3;i++)foeShot(q,{k:'orb',x:q.x,y,vx:Math.cos(A+i*.19)*265,vy:Math.sin(A+i*.19)*265,life:3.5,n:12*q.pow})}},
  swoop:{w:1,d:2.5,free:1,prep(q,a,p){const X=clamp(a.tx-q.f*520,110,W-110);q.vx=clamp((X-q.x)*5,-900,900);q.vy=clamp((ground(X)-28-q.y)*5,-500,500)},go(q,a){a.vx=q.f*820},run(q,a,p){if(p<2.15&&q.x>90&&q.x<W-90){q.vx=a.vx;q.vy=(ground(q.x)-28-q.y)*9;body2(q,a,20,-6,-34)}else{q.vx*=.9;q.vy=-150}}},
  pillar:{w:1.05,d:1.7,go(q,a){for(let i=0;i<5;i++)fx.push({k:'pillar',x:pillarX(q,a,i),d:.55,t0:now()});shake(a.tx,.2);zap(q,a,e=>[0,1,2,3,4].some(i=>Math.abs(e.x-pillarX(q,a,i))<36),20)}},
  charge:{w:.85,d:2.15,go(q,a){a.vx=q.f*840;shake(q.x,.2)},run(q,a,p){if(p<1.75){if((q.x<150&&q.f<0)||(q.x>W-150&&q.f>0)){a.vx=-a.vx;q.f=-q.f;a.seen.clear();shake(q.x,.3)}q.vx=a.vx;body2(q,a,24,-10,-70)}else q.vx*=.86}},
  spikes:{w:.75,d:2.3,run(q,a,p){const r=(p-.75)*620;if(r<900)for(const e of mineL())if(!e.down&&!a.seen.has(e)&&Math.abs(Math.abs(e.x-q.x)-r-50)<36&&low(e,58)){a.seen.add(e);hurt(e,20*q.pow,q)}}},
  rain:{w:.7,d:2.8,run(q,a,p){for(let i=0;i<13;i++){const T=.7+i*.14;if(p>T&&!a.seen.has(i)){a.seen.add(i);const x=rainX(a,i);foeShot(q,{k:'ash',x,y:ground(x)-640,vy:820,r:18,life:1,n:15*q.pow})}}}},
  nova:{w:1.5,d:2.3,go(q,a){fx.push({k:'nova',x:q.x,y:q.y,d:.8,t0:now()});shake(me.x,.6);zap(q,a,e=>low(e,76),32)}},
  roll:{w:.85,d:3.1,go(q,a){a.vx=q.f*560;shake(q.x,.25)},run(q,a,p){if(p<2.75){if((q.x<140&&a.vx<0)||(q.x>W-140&&a.vx>0)||(!a.back&&p>1.8)){if(p>1.8)a.back=1;a.vx=-a.vx;q.f=-q.f;a.seen.clear();shake(q.x,.25)}q.vx=a.vx*(mobHp(q)<q.max*.4?1.25:1);body2(q,a,0,-8,-44)}else q.vx*=.85}},
  leap:{w:.8,d:2.4,go(q,a){q.vy=-1050;q.g=false;q.vx=clamp((a.tx-q.x)/1.23,-760,760)},run(q,a,p){if(q.g&&!a.land&&p>.95)land1(q,a,215,26)}},
  bounce:{w:.6,d:3.4,go(q,a){a.no=0;a.up=0},run(q,a,p){if(a.no<3&&q.g&&p>.6+a.no*.92){if(a.no)land1(q,a,150,17,a.no);a.no++;q.vy=-640;q.g=false;q.vx=clamp((a.tx+(a.no-2)*170-q.x)/.75,-420,420);a.up=p}else if(a.no===3&&q.g&&p>a.up+.3&&!a.land)land1(q,a,150,17,3)}},
  burst:{w:.8,d:1.7,go(q,a){const y=q.y-q.h*.9,o=a.n%2*66;for(let i=-4;i<=4;i++){const T=1.05+Math.abs(i)*.05,g=1050,X=clamp(q.x+i*132+o,60,W-60);foeShot(q,{k:'pod',x:q.x,y,vx:(X-q.x)/T,vy:(ground(X)-y)/T-.5*g*T,g,r:17,life:2.5,n:16*q.pow})}}},
  clouds:{w:1,d:3.9,go(q,a){for(let i=0;i<4;i++){const x=cloudX(a,i);fx.push({k:'fog',x,y:ground(x)-34,r:88,d:2.7,t0:now()})}},run(q,a,p){if(p>3.7)return;const k=(p-1)/.65|0;if(k!==a.beat){a.beat=k;a.seen.clear()}zap(q,a,e=>[0,1,2,3].some(i=>Math.hypot(e.x-cloudX(a,i),e.y-ground(cloudX(a,i))+4)<92),9)}},
  ringshot:{w:.8,d:2,run(q,a,p){for(const[i,T]of[.8,1.35].entries())if(p>T&&!a.seen.has(i)){a.seen.add(i);const y=q.y-q.h*.55;ring(q.x,y,70,'#ff9ac4',.3,5);for(let j=0;j<12;j++){const A=(j+i*.5)/12*TAU;foeShot(q,{k:'orb',x:q.x,y,vx:Math.cos(A)*235,vy:Math.sin(A)*235,life:3.4,n:12*q.pow})}}}},
  sweep:{w:.95,d:3,run(q,a,p){for(let i=0;i<11;i++)if(p>.95+i*.16&&!a.seen.has('b'+i)){a.seen.add('b'+i);const x=sweepX(a,i);if(x<20||x>W-20)continue;fx.push({k:'pillar',x,d:.4,t0:now()});for(const e of mineL())if(!e.down&&Math.abs(e.x-x)<34)hurt(e,18*q.pow,q)}}},
  eclipse:{w:2.5,d:3.2,go(q,a){fx.push({k:'gloom',x:a.tx,y:0,d:.7,t0:now()});shake(me.x,.5);zap(q,a,e=>![0,1].some(i=>Math.abs(e.x-moonX(a,i))<118),30)}}};
/* 큰 보스가 떨어지며 땅을 울려요 */
function land1(q,a,r,n,id=0){a.land=id===0||id===3;q.vx=0;a.seen.clear();fx.push({k:'crack',x:q.x,y:q.y,r,d:.7,t0:now()});ring(q.x,q.y-8,r,'#ff9477',.4,8);shake(q.x,.4);zap(q,a,e=>Math.abs(e.x-q.x)<r&&low(e,70),n)}
const ACTS=Object.keys(ACT);
/* 보스 공격마다 피하는 법. 처음 세 번만 보스 체력 아래에 나와요 */
const DODGE={slam:'옆으로 멀리 비켜요',roots:'뿌리가 다가오면 뛰어요',acorn:'동그라미 밖으로 비켜요',dust:'가루 사이로 피해요',swoop:'날아오면 뛰거나 발판으로 가요',pillar:'빛줄기 사이에 서요',charge:'달려오면 뛰어넘어요',spikes:'가시가 다가오면 뛰어요',rain:'동그라미를 피해 움직여요',
  roll:'굴러오면 뛰어넘어요',leap:'떨어질 곳에서 멀어져요',bounce:'쿵쿵 세 번, 멀리 비켜요',burst:'동그라미 사이에 서요',clouds:'안개 밖으로 나가요',ringshot:'불씨 사이로 피해요',sweep:'기둥이 지나간 자리로 가요',call:'작은 적을 불러요'};
let dodged={},dodgeT=0;try{dodged=JSON.parse(localStorage.dbs_dodge||'{}')||{}}catch{}
function teach(k){const e=$('bossH');clearTimeout(dodgeT);if(!DODGE[k]||(dodged[k]|0)>=3){e.classList.remove('on');return}dodged[k]=(dodged[k]|0)+1;try{localStorage.dbs_dodge=JSON.stringify(dodged)}catch{}e.textContent=DODGE[k];e.classList.add('on');dodgeT=setTimeout(()=>e.classList.remove('on'),2300)}
function mobDo(q,k,tx,ty,n,age=0){if(MOBS[q.k].boss&&me.in)teach(k);const T=now()-age;q.act={k,tx,ty,n,t0:T,on:0,seen:new Set()};if(Math.abs(me.x-q.x)<800&&me.in)sfx(k==='call'||k==='nova'||k==='charge'||k==='roll'||k==='eclipse'?'roar':'warn',MOBS[q.k].boss?1.2:.5);if(k==='eclipse'&&Math.abs(me.x-q.x)<1400&&me.in)toast('어둠이 덮쳐요. 달빛 안으로 들어가요!');if(k!=='nova')q.f=tx>q.x?1:-1;else if(Math.abs(me.x-q.x)<1400&&me.in)toast('어둠 파동이 와요. 발판 위로 올라가요!')}
/* 맞는 느낌: 모두의 화면에서 움찔하고, 길잡이 화면에서는 실제로 조금 밀려나요 */
function jolt(q,from,n){const s=q.x>=from?1:-1,b=MOBS[q.k].boss;q.jolt=[now(),s,clamp(n/18,.5,1.6)*(b?.35:1)];if(!b&&!q.act&&leads()&&now()>q.root)q.vx+=s*Math.min(340,70+n*8)*(q.el?.4:1)}
function fall(q,quiet){ // 쓰러짐
  if(q.dead)return;q.dead=now();q.gone=!quiet||MOBS[q.k].boss;q.act=null;const m=MOBS[q.k],c=['#a9ecd9','#a9ecd9','#d0acff','#ffb09a'][zoneOf(R.d)];for(let i=0;i<(m.boss?7:2);i++)burst(q.x+(Math.random()-.5)*q.w*1.6,q.y-Math.random()*q.h,q.el?'#ffd569':c,m.boss?14:8);
  if(q.burn&&resoAny('불꽃')&&!quiet)for(const z of alive())if(Math.hypot(z.x-q.x,z.y-q.y)<190&&!z.burn){z.burn={till:now()+3,tick:now()+.4,n:q.burn.n};burst(z.x,z.y-z.h/2,'#ff9477',6)}
  if(quiet)return;if(q.mine>0)tally.kills++;if(q.k==='goldy'){tally.bonus+=20;cntAdd('gold');toast('금빛 통통이를 잡았어요. 빛조각 20개를 더 받아요')}if(q.mine>0)gain('kill');sfx(m.boss?'boom':'pop',Math.abs(q.x-me.x)<900?1:.3);if(m.boss){quake=.8;toast(`${bossName(q)}, 쓰러졌어요!`)}
  if(q.mine>0&&JOBS[me.r].t==='dealer')heal(me,6,1);
  for(const e of mineL())if(bl(e,'dew'))heal(e,4*bl(e,'dew'),1);
  if(me.bl.hRhythm)for(const i of[1,2])me.cd[i]-=.8*me.bl.hRhythm;if(me.bl.aChain&&q.mine>0)me.cd[1]=0;
  const b=me.bl.blast;if(b&&q.mine>0){ring(q.x,q.y-q.h*.5,120,'#ffd569',.4,6);const x=q.x,y=q.y;soon(.12,()=>{for(const z of alive())if(Math.hypot(z.x-x,z.y-y)<130)harm(z,16*b,'#ffd569')})}}
/* 축복처럼 덤으로 주는 피해 */
function harm(d,n,c='#ffe2a0'){if(d.dead)return;n=Math.round(n);d.hit=now();pop(d.x,(d.y??ground(d.x))-(d.h||120)-6,n,c,-1);if('mine'in d)d.mine+=n;tally.dmg+=n;me.acted=1}

/* ===== 매 순간 ===== */
function think(q,t,dt){ // 길잡이 화면에서만: 누구에게 가고 무엇을 할지
  if(q.k==='goldy'){flee(q,t,dt);return}
  const m=MOBS[q.k],F=fighters().filter(e=>!e.down&&(e===me||e===bot||e.ep===R.ep));if(!F.length){q.vx=0;return}
  let z=q.taunt&&q.taunt[1]>t&&F.find(e=>e.u===q.taunt[0]);if(!z)z=F.reduce((a,b)=>Math.abs(b.x-q.x)<Math.abs(a.x-q.x)?b:a);
  let tx=z.x,ty=z.y;const D=Math.abs(tx-q.x);
  if(!q.awake){if(D<(m.boss?700:560)||mobHp(q)<q.max||R.k==='wave'||R.k==='guard'){q.awake=true;q.next=Math.max(q.next,t+.35+Math.random()*.5)}else{q.vx=0;return}}
  if(R.k==='guard'&&D>190&&!(q.taunt?.[1]>t)){tx=W/2;ty=ground(tx)} // 가까이에 막는 사람이 없으면 등불로 가요
  const dx=tx-q.x,dist=Math.abs(dx),lamp=tx===W/2&&R.k==='guard';
  if(t>q.next&&dist<m.see&&!(lamp&&dist<70)&&!(m.acts[0]==='dash'&&Math.abs(ty-q.y)>150)){
    let L=[...m.acts];const p=mobHp(q)/q.max;if(q.extra&&p<.85)L.push(q.extra);if(m.boss&&p<(q.k==='oldroot'?.6:.55)&&alive().length<4)L.push('call');
    if(p>.66)L=L.filter(k=>k!=='nova'&&k!=='rain'&&k!=='eclipse');if(m.boss&&dist>300)L=L.filter(k=>k!=='slam');
    L=L.filter(k=>L.length<2||k!==q.last);const k=L[Math.random()*L.length|0];q.last=k;
    const rush=m.boss?(p<.33?.62:p<.66?.8:1):q.el?(isT(q,1)?.45:.75):1;q.next=t+ACT[k].d+lerp(...m.gap,Math.random())*rush;q.an++;me.acted=1;mobDo(q,k,Math.round(tx),Math.round(ty),q.an);return}
  const lured=q.taunt?.[1]>t&&z.u===q.taunt[0],want=lamp?40:lured?46+q.w*.6:m.far+(q.id%3)*14,go=dist>want+18?Math.sign(dx):dist<want-40&&m.far>100&&!lured?-Math.sign(dx):0;
  let sp=(omen('rush')?1.12:1)*m.sp*(q.el?isT(q,1)?1.6:1.12:1);for(const o of mobs)if(o!==q&&!o.dead&&o.k===q.k&&Math.abs(o.x-q.x)<26&&(o.id<q.id))sp*=.45;
  if(!m.sp&&lamp&&dist>60&&q.g){sp=70}let push=0;for(const o of mobs)if(o!==q&&!o.dead&&!!MOBS[o.k].fly===!!m.fly&&!m.boss){const d=q.x-o.x,need=(q.w+o.w)*.8;if(Math.abs(d)<need)push+=(d||q.id-o.id>0?Math.sign(d||q.id-o.id):0)*(1-Math.abs(d)/need)*90}
  q.vx+=(go*sp+push-q.vx)*Math.min(1,dt*7);if(Math.abs(dx)>8)q.f=dx>0?1:-1;
}
function mobTick(dt){
  takeFlies();terrainTick();
  const t=now(),lead=leads();
  for(const q of mobs){if(q.dead)continue;const m=MOBS[q.k];
    if(q.burn){if(t>q.burn.till)q.burn=null;else if(t>q.burn.tick){q.burn.tick=t+.5;harm(q,q.burn.n/2,'#ff9477')}}
    if(isT(q,3)&&q.awake!==undefined&&t>(q.fireAt||0)){q.fireAt=t+.7;for(const e of mineL())if(!e.down&&Math.hypot(e.x-q.x,e.y-30-(q.y-q.h/2))<q.w+58)hurt(e,5*q.pow)}
    if(mobHp(q)<=0){if(isT(q,4)&&!q.again){q.again=1;q.max=Math.round(q.max*1.4);q.stun=0;ring(q.x,q.y-q.h/2,110,'#b9f29a',.6,7);mark(q,'되살아남','#b9f29a',0)}else{fall(q);continue}}
    const stun=t<q.stun,root=t<q.root;
    if(stun){if(q.act&&!m.boss||q.act)q.act=null;q.vx=0}
    const a=q.act;let free=0;
    if(a){const A=ACT[a.k],p=t-a.t0;free=A.free;if(p<A.w){if(A.prep)A.prep(q,a,p);else q.vx*=.8}else{if(!a.on){a.on=1;A.go?.(q,a)}if(q.dead)continue;A.run?.(q,a,p)}if(p>=A.d){q.act=null;if(q.g)q.vx=0}}
    else if(!stun){if(lead)think(q,t,dt);else if(!m.sp&&q.g)q.vx=0}
    if(root&&!free){q.vx=0;if(q.vy<0&&!m.fly)q.vy=0}
    q.x=clamp(q.x+q.vx*dt,80,W-80);
    if(m.fly&&!stun){if(free&&q.act)q.y+=q.vy*dt;else q.y+=(flyY(q)+Math.sin(t*1.8+q.id)*12-q.y)*Math.min(1,dt*3.5)}
    else{q.vy+=(m.fly?900:1700)*dt;q.y+=q.vy*dt;const gy=ground(q.x);if(q.y>=gy||(q.g&&q.vy>=0)){q.y=gy;q.vy=0;q.g=true}else q.g=false}
    if(!lead&&(q.ex||q.ey)){const k=1-Math.exp(-9*dt);q.x+=q.ex*k;q.ex*=1-k;if(m.fly){q.y+=q.ey*k;q.ey*=1-k}}}
}

/* ===== 상태: 기절, 도발, 속박 ===== */
const targets=()=>[...(camp()&&!G.dead?[G]:[]),...alive()];
const topOf=q=>q===G?ground(G.x)-292:q.y-q.h-52;
const mark=(q,s,c,up)=>pop(q.x+up*46,topOf(q),s,c,1);
function stun(q,s){if(MOBS[q.k]?.boss)s*=.4;q.stun=Math.max(q.stun,now()+s);q.act=null;mark(q,'기절','#ffe2a0',-1)}
const lureOne=(q,e)=>{q.taunt=[e.u,now()+5];mark(q,'도발','#ff9477',1)};
function lure(e,x,r){let n=0;for(const q of targets())if(Math.abs(q.x-x)<r+(q.w||0)){lureOne(q,e);n++}e.mark=now()+(n?5:1)}
function stunAll(x,r,s){for(const q of targets())if(Math.abs(q.x-x)<r+(q.w||0)&&(q===G||q.y>ground(q.x)-160))stun(q,s)}
/* 내 축복이 건 속박은 따로 알려서 모두의 화면에서 멈추게 해요 */
S.st=[];S.stN=0;
function bindMob(q,s,own){q.root=now()+(MOBS[q.k].boss?s*.5:s);fx.push({k:'bind',q,d:Math.max(.4,s),t0:now()});mark(q,'속박','#b9f29a',0);if(own){S.st=[...S.st,[++S.stN,q.id,Math.round(s*10)]].slice(-5);me.acted=1}}

/* ===== 멀티: 적 소식 ===== */
let mobSeq=0,mobAt=0,mobMsg=null;
function mobNews(){ // 길잡이가 1초에 약 10번 만들어요
  if(!leads()||camp())return undefined;const T=performance.now();if(mobMsg&&mobMsg[0]===R.ep&&T-mobAt<90)return mobMsg;mobAt=T;const I=Math.round,t=now();
  return mobMsg=[R.ep,++mobSeq,alive().map(q=>[q.id,KIND.indexOf(q.k),q.el,I(q.x),I(q.y),I(q.vx),I(q.vy),q.f,q.an,...(q.act?[ACTS.indexOf(q.act.k),q.act.tx,q.act.ty,I((t-q.act.t0)*100)]:[])]),[R.clear,R.wave,I(R.left*10),I(R.lamp),R.altar]]}
function hitNews(){const t=now(),a={},b={};for(const q of mobs)if(!q.dead||t-q.dead<3){if(q.mine>0)a[q.id]=q.mine;for(const[u,v]of q.by)if(!S.others.has(u))(b[u]??={})[q.id]=v}return[R.ep,a,b]}
function hearRoom(o,p){
  if(Array.isArray(p.rn)){const q=p.rn,ok=[0,1,2,4,5].every(i=>Number.isFinite(q[i]))&&Object.hasOwn(ROOMS,q[3]);
    if(ok){const v=[num(q[0],0,1e6)|0,num(q[1],0,1e7)|0,num(q[2],0,LAST)|0,q[3],num(q[4],2,8)|0,num(q[5],0,2)|0,num(q[6],0,TIERS)|0];o.ep=v[0];o.own=1;
      if(v[0]>R.ep||(v[0]===R.ep&&v[0]>0&&JSON.stringify(v)<JSON.stringify(tellRoom())))enterRoom(v,false)}}
  if(o.ep!==R.ep||camp())return;
  if(Array.isArray(p.en)&&p.en[0]===R.ep&&leader()===o.u&&!(o.enN>=p.en[1]&&o.enE===R.ep)){o.enN=num(p.en[1],0,1e9);o.enE=R.ep;const see=new Set(),lag=clamp((o.rtt??60)/2000,0,.25);
    for(const r of (Array.isArray(p.en[2])?p.en[2]:[]).slice(0,40)){if(!Array.isArray(r)||!r.slice(0,9).every(Number.isFinite)||!KIND[r[1]])continue;const id=r[0];see.add(id);let q=mobs.find(z=>z.id===id),fresh=false;
      if(!q){q=addMob(id,KIND[r[1]],num(r[3],0,W),r[2]);q.y=num(r[4],-1500,300);arrive(q);fresh=true}if(q.dead)continue;
      const X=num(r[3],0,W)+num(r[5],-1200,1200)*lag,Y=num(r[4],-1500,300);q.ex=X-q.x;q.ey=Y-q.y;if(Math.abs(q.ex)>260){q.x=X;q.y=Y;q.ex=q.ey=0}
      if(!q.act){q.vx=num(r[5],-1200,1200);q.f=r[7]<0?-1:1}
      if(r[8]>q.an){q.an=r[8];if(ACTS[r[9]]&&Number.isFinite(r[10])&&now()>q.stun){const age=num(r[12],0,900)/100+lag;if(age<ACT[ACTS[r[9]]].w+.3)mobDo(q,ACTS[r[9]],num(r[10],0,W),num(r[11],-1500,300),r[8],Math.min(age,ACT[ACTS[r[9]]].w*.6))}}}
    for(const q of mobs)if(!q.dead&&!see.has(q.id))fall(q,!(mobHp(q)<q.max*.25));
    const z=p.en[3];if(Array.isArray(z)){if(z[4]&&R.ev==='altar')R.altar=1;if(z[0]&&!R.clear){R.clear=z[0]===2?2:1;R.clearAt=now()}R.wave=num(z[1],0,999);R.left=num(z[2],0,999)/10;R.lamp=num(z[3],0,999)}}
  if(R.k==='glow'&&Array.isArray(p.ff)&&p.ff[0]===R.ep){const v=num(p.ff[1],0,65535)|0;R.flies.forEach((q,i)=>{if(v>>i&1&&!(R.fire>>i&1))gotFly(i)})}
  if(Array.isArray(p.dm)&&p.dm[0]===R.ep){const put=(u,L)=>{if(L&&typeof L==='object')for(const q of mobs){const v=L[q.id];if(Number.isFinite(v)){const was=q.by.get(u)||0,is=Math.max(was,num(v,0,1e6));q.by.set(u,is);if(is>was&&!q.dead){(q.who??={})[u]=now();q.hit=now();jolt(q,o.x,is-was)}}}};put(o.u,p.dm[1]);
    if(p.dm[2]&&typeof p.dm[2]==='object')for(const u of Object.keys(p.dm[2]).slice(0,8))if(/^u[a-z0-9]{1,9}$/.test(u)&&u!==uid&&!S.others.has(u))put(u,p.dm[2][u])}
  if(Array.isArray(p.st)){let top=o.stN??-1;for(const s of p.st.slice(-5))if(Array.isArray(s)&&s[0]>top){top=s[0];const q=alive().find(z=>z.id===s[1]);if(q&&o.heard)bindMob(q,num(s[2],0,30)/10)}o.stN=top}
}
