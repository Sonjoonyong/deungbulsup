/* ===== 마지막 보스 =====
   12번째 방의 보스만 체력 66%와 33%에서 단계가 바뀌고, 그때마다 여기 있는 공격을 하나씩 더 써요.
   힘으로 버티기보다 보고 피하는 싸움이라서, 모든 공격에 피할 자리와 때가 하나씩 있어요.
   단계는 체력으로 각자 셈하고, 맞았는지도 각자 화면에서 정해요. */
const LASTB={ // hp=체력 배수, pow=피해 배수, rest=공격 사이 쉬는 시간 배수, sig=단계가 바뀔 때마다 배우는 공격
  stag:{hp:2,pow:1.3,rest:.75,sig:['gulp','gallop'],say:['삼킨 불이 넘쳐흘러요','숲이 타들어 가요. 가운데로 모여요!']},
  owl:{hp:2.15,pow:1.15,rest:.75,sig:['curtain','moonwalk'],say:['깃털이 하늘을 덮어요','어둠이 조여 와요. 가운데로 모여요!']}};
const finale=q=>R.k==='boss'&&R.d>=lastOf()&&!!LASTB[q.k],stageOf=q=>{const p=mobHp(q)/q.max;return p<=.33?2:p<=.66?1:0};
const lastBosses=()=>alive().filter(finale);

/* ----- 공격 자리: 모두에게 같게 a.tx와 a.n으로만 정해요 ----- */
/* 세 번 달리기: [시작, 끝, 방향]. 갈수록 빨리 돌아서요 */
const LEGS=[[.75,1.5,1],[2,2.7,-1],[3.1,3.75,1]],GALLOP=1040;
const GULP={r:290,pull:115,see:760};
/* 깃털 장막: 기둥이 92걸음마다 서고, 다섯 칸에 하나씩 빈자리가 있어요. 빈자리는 매번 한두 칸 옮겨 가요 */
const DROP=[1.25,2.4,3.55],LANE=92,shiftAt=(a,w)=>{let g=a.n*3%5;for(let i=0;i<w;i++)g+=(a.n>>i&1?1:-1)*(1+(a.n+i)%2);return g};
const laneX=(a,i)=>a.tx%LANE+i*LANE,gapLane=(a,w,i)=>((i-shiftAt(a,w))%5+5)%5===0,lanes=()=>Math.ceil(W/LANE);
/* 걸어가는 달빛: 1.8초 뒤부터 움직이다가 가운데쯤에서 돌아와요. 빛 안에도 깃털이 떨어져요 */
const MOON={w:1.8,go:4.6,r:122,v:165},moonAt=(a,p)=>{const b=clamp(a.tx,W/2-360,W/2+360),s=b>W/2?-1:1,u=clamp(p-MOON.w,0,MOON.go),h=MOON.go*.55;return b+s*MOON.v*(u<h?u:2*h-u)};
const QUILL=[2.7,3.7,4.7,5.7],quillX=(a,i)=>moonAt(a,QUILL[i])+((a.n+i)%2?58:-58);

Object.assign(ACT,{
  gallop:{w:.75,d:5.1,go(q,a){a.f0=q.f},run(q,a,p){const i=LEGS.findIndex(l=>p>=l[0]&&p<l[1]);if(i<0){q.vx*=.7;const n=LEGS.findIndex(l=>p<l[0]);if(n>0)q.f=a.f0*LEGS[n][2];return}
    if(a.leg!==i){a.leg=i;a.seen.clear();q.f=a.f0*LEGS[i][2];shake(q.x,.25);if(i)sound('hooves',{x:q.x})}q.vx=q.f*GALLOP;body2(q,a,20,-10,-100)}},
  gulp:{w:2.3,d:3.3,prep(q,a,p){q.vx=0;const dt=Math.min(.05,p-(a.was??p));a.was=p;if(p<.35)return;for(const e of mineL()){const D=q.x-e.x;if(!e.down&&!inDome(e)&&Math.abs(D)<GULP.see&&Math.abs(D)>30)e.x+=Math.sign(D)*GULP.pull*dt}},
    go(q,a){for(const i of[-2,-1,0,1,2]){const x=clamp(q.x+i*118,60,W-60);fx.push({k:'spore',x,y:ground(x)-34-(2-Math.abs(i))*22,r:92,d:.6,t0:now(),c:1})}fx.push({k:'crack',x:q.x,y:q.y,r:GULP.r,d:.8,t0:now()});ring(q.x,q.y-40,GULP.r+20,'#ff9477',.5,10);shake(q.x,.6);zap(q,a,e=>Math.abs(e.x-q.x)<GULP.r,28)}},
  curtain:{w:1.25,d:4.5,run(q,a,p){DROP.forEach((T,w)=>{if(p<T||a.seen.has('w'+w))return;a.seen.add('w'+w);shake(me.x,.2);if(w)sound('beam',{x:me.x});for(let i=0;i<=lanes();i++){if(gapLane(a,w,i))continue;const x=laneX(a,i);if(Math.abs(x-me.x)<vw)fx.push({k:'quill',x,d:.45,t0:now()});for(const e of mineL())if(!e.down&&Math.abs(e.x-x)<LANE/2)hurt(e,15*q.pow,q)}})}},
  moonwalk:{w:MOON.w,d:MOON.w+MOON.go+.7,run(q,a,p){if(p>MOON.w+MOON.go)return;const x=moonAt(a,p);
    QUILL.forEach((T,i)=>{if(p<T||a.seen.has('q'+i))return;a.seen.add('q'+i);const X=quillX(a,i);fx.push({k:'pillar',x:X,d:.4,t0:now()});sound('beam',{x:X,v:.6});for(const e of mineL())if(!e.down&&Math.abs(e.x-X)<38)hurt(e,11*q.pow,q)});
    const k=(p-MOON.w)/.5|0;if(k!==a.beat){a.beat=k;for(const e of mineL())if(!e.down&&Math.abs(e.x-x)>MOON.r)hurt(e,3.4*q.pow,null,1)}}}});
ACTS.push('gallop','gulp','curtain','moonwalk');
Object.assign(DODGE,{gallop:'세 번 달려와요. 그때마다 뛰어넘어요',gulp:'멀리 달아나거나 기절로 끊어요',curtain:'빈자리를 따라 옮겨 가요',moonwalk:'달빛을 따라 걸어요'});
FOE_WARN.jump.push('gallop');FOE_WARN.gather.push('moonwalk');FOE_ROAR.push('gallop','gulp','moonwalk');Object.assign(FOE_HIT,{gallop:'hooves',gulp:'nova',curtain:'beam',moonwalk:'nova'});
/* 보스 그림은 닮은 공격의 몸짓을 빌려 써요 */
const POSE={gallop:'charge',gulp:'nova',curtain:'sweep',moonwalk:'eclipse'};

/* ----- 단계 ----- */
let brands=[],brandAt=0,rimAt=0,rimEp=-1; // brands: 내 발밑에 찍힌 불. 각자 자기 것만 보고 피해요
const RIM_HALF=600,rimHalf=()=>rimEp===R.ep&&!R.clear&&lastBosses().length===1?lerp(W/2,RIM_HALF,clamp((now()-rimAt)/6,0,1)):0;
const BUSY=/gulp|curtain|moonwalk|eclipse|nova|gallop/;
/* 단계가 바뀐 순간. 길잡이는 다음 공격을 새로 배운 것으로 정해요 */
function lastTick(q,t){if(!finale(q))return;const s=stageOf(q),B=LASTB[q.k];
  if(s>(q.stage|0)){q.stage=s;q.sig=B.sig[s-1];if(s===2&&rimEp!==R.ep){rimEp=R.ep;rimAt=t+1}brandAt=t+7;ring(q.x,q.y-q.h*.5,260,'#ff9477',.8,10);quake=Math.max(quake,.5);
    if(me.in&&Math.abs(me.x-q.x)<1500){sfx('roar',1.4);title(bossName(q),B.say[s-1],2200)}}
  if(q!==lastBosses()[0])return;
  /* 발밑 불씨: 서 있던 자리에 0.8초 뒤 불이 솟아요. 큰 공격과는 겹치지 않아요 */
  const two=(q.stage|0)>1;if((q.stage|0)&&t>brandAt&&!(q.stun>t)&&!R.clear){if(lastBosses().some(z=>z.act&&BUSY.test(z.act.k)))brandAt=t+1.2;else{brandAt=t+(two?6.5:8.5);for(let i=0;i<(two?4:3);i++)soon(i*.5,()=>{if(q.dead||q.stun>now()||R.clear)return;for(const e of mineL())if(!e.down)brands.push({e,x:e.x,t:now(),ep:R.ep})})}}
  const h=rimHalf();if(h&&t>(q.rimT||0)){q.rimT=t+.6;for(const e of mineL())if(!e.down&&Math.abs(e.x-W/2)>h)hurt(e,3*q.pow,null,1)}}
const BRAND=.8;
function brandTick(t){for(let i=brands.length;i--;){const b=brands[i];if(b.ep!==R.ep||R.clear){brands.splice(i,1);continue}if(t-b.t<BRAND)continue;brands.splice(i,1);const y=ground(b.x);fx.push({k:'spore',x:b.x,y:y-24,r:70,d:.45,t0:t,c:1});if(b.e===me)sfx('boom',.35);const q=lastBosses()[0];if(!q)continue;for(const e of mineL())if(!e.down&&Math.abs(e.x-b.x)<62&&low(e,120))hurt(e,11*q.pow)}}
/* 이번에 고를 수 있는 공격에 더하기 */
function lastPicks(q,L){if(!finale(q))return;const s=q.stage|0,g=LASTB[q.k].sig;if(s>0)L.push(g[0]);if(s>1)L.push(g[1])}
/* 불을 삼키는 동안 기절을 걸면 바로 무너져요 */
const choked=q=>q.act?.k==='gulp'&&winding(q);

/* ----- 피하는 자리: 연습 친구와 시험용 자동 플레이가 함께 써요. go=갈 곳, jump=뛰기 ----- */
function lastDodge(e,react=0){const t=now();let go=null,jump=0;
  for(const q of lastBosses()){const a=q.act;if(!a)continue;const p=t-a.t0;if(p<react)continue;const D=e.x-q.x;
    if(a.k==='gallop'){const i=LEGS.findIndex(l=>p<l[1]);if(i>=0&&p>LEGS[i][0]-.05&&-D*q.f<0&&Math.abs(D)<290)jump=1}
    if(a.k==='gulp'&&p<2.35&&Math.abs(D)<GULP.r+50){let s=D>0?1:-1;const h=rimHalf()||W/2;if((q.x+s*(GULP.r+40)-W/2)*s>h-20)s=-s;go=q.x+s*(GULP.r+90)}
    if(a.k==='curtain'){const w=DROP.findIndex(T=>p<T);if(w>=0&&(!w||p>DROP[w-1]+react*.6)){let b=1e9;for(let i=0;i<=lanes();i++)if(gapLane(a,w,i)&&Math.abs(laneX(a,i)-e.x)<b){b=Math.abs(laneX(a,i)-e.x);go=laneX(a,i)}}}
    if(a.k==='moonwalk'&&p<MOON.w+MOON.go){go=moonAt(a,p+.25);const i=QUILL.findIndex((T,i)=>p>T-.75+react*.5&&p<T);if(i>=0)go+=quillX(a,i)>moonAt(a,QUILL[i])?-55:55}}
  if(go===null){const b=brands.find(b=>b.e===e&&t-b.t>react*.7&&Math.abs(b.x-e.x)<80);if(b)go=b.x+((e.f||1)*(Math.abs(b.x+e.f*120-W/2)<(rimHalf()||W/2)-70?1:-1))*120}
  const h=rimHalf();if(h&&Math.abs((go??e.x)-W/2)>h-30)go=W/2+Math.sign(e.x-W/2)*(h-90);
  return dodge2(e,react,{go,jump})}

/* ----- 그림 ----- */
const safeSpot=(x,r,a=1)=>{const y=ground(x);g.save();g.globalAlpha=a;g.lineWidth=5;g.strokeStyle='#7dffcf';g.beginPath();g.ellipse(x,y,r,13,0,0,TAU);g.stroke();g.restore()};
/* 하늘에서 비스듬히 내려오는 빛 */
const moonBeam=(x,r,a)=>{const y=ground(x);g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;const w=g.createLinearGradient(0,y-620,0,y);w.addColorStop(0,'#fff2c400');w.addColorStop(1,'#fff2c4');g.fillStyle=w;g.beginPath();g.moveTo(x-r*.5,y-620);g.lineTo(x+r*.5,y-620);g.lineTo(x+r,y);g.lineTo(x-r,y);g.fill();g.restore()};
/* 화면에서 x0~x1을 어둡게. 가장자리는 부드럽게 */
const shadeOff=(x0,x1,a,c,soft)=>{if(x1<=x0||a<=0)return;g.save();g.globalAlpha=a;const m=g.createLinearGradient(x0,0,x1,0),u=clamp(Math.abs(soft)/(x1-x0),0,1);if(soft>0){m.addColorStop(0,c);m.addColorStop(1-u,c);m.addColorStop(1,c+'00')}else{m.addColorStop(0,c+'00');m.addColorStop(u,c);m.addColorStop(1,c)}g.fillStyle=m;g.fillRect(x0,-1400,x1-x0,2400);g.restore()};
const arrows=(x,y,f,p)=>{g.save();g.strokeStyle='#ffe3b1';g.lineWidth=5;for(let i=0;i<3;i++){g.globalAlpha=.25+.75*(((calm?0:now()*2.4)-i/3)%1+1)%1*p;g.beginPath();g.moveTo(x+f*i*26,y-14);g.lineTo(x+f*(i*26+13),y);g.lineTo(x+f*i*26,y+14);g.stroke()}g.restore()};
Object.assign(TELL,{gallop:(q,a,p)=>{band(q.x,q.x+q.f*790*p,p,40);arrows(q.x+q.f*130,q.y-70,q.f,p)},
  gulp:(q,a,p)=>{band(q.x-GULP.r,q.x+GULP.r,p,30);for(const s of[-1,1]){const x=q.x+s*GULP.r,y=ground(clamp(x,0,W)),m=g.createLinearGradient(x,0,x-s*130*p,0);m.addColorStop(0,hot1()+'88');m.addColorStop(1,hot1()+'00');g.fillStyle=m;g.fillRect(Math.min(x,x-s*130*p),y-420,130*p,420);g.save();g.globalAlpha=.5+.5*p;g.strokeStyle='#ffe3b1';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-420);g.stroke();g.restore()}shine(g,'#ff7a3c',q.x,q.y-120,70+150*p,.9);if(!calm)for(let i=0;i<14;i++){const u=(now()*1.1+i*.37)%1,s=i%2?1:-1,X=q.x+s*(1-u)*(260+i*22);g.save();g.globalAlpha=u*.9;shine(g,'#ffb45e',X,ground(clamp(X,0,W))-30-(i*47%130)-u*40,16,.9);g.restore()}for(const s of[-1,1])arrows(q.x+s*(GULP.r-90),q.y-24,s,p)},
  curtain:()=>{},moonwalk:()=>{}});
/* 예고가 끝난 뒤에도 이어지는 표시들 */
function drawLast(n){if(R.k!=='boss'||R.d<lastOf())return;const L=cam.x-vw,Rt=cam.x+vw;
  for(const q of lastBosses()){const a=q.act;if(!a)continue;const p=n-a.t0;
    if(a.k==='gallop'){const i=LEGS.findIndex(l=>p<l[0]);if(i>0){const f=(a.f0||q.f)*LEGS[i][2],k=clamp((p-LEGS[i-1][1])/(LEGS[i][0]-LEGS[i-1][1]),0,1);band(q.x,q.x+f*750*k,k,40);arrows(q.x+f*130,q.y-70,f,k)}}
    if(a.k==='curtain'){const w=DROP.findIndex(T=>p<T);if(w>=0){const T0=w?DROP[w-1]:0,k=clamp((p-T0)/(DROP[w]-T0),0,1);for(let i=0;i<=lanes();i++){const x=laneX(a,i);if(x<L||x>Rt)continue;if(gapLane(a,w,i)){moonBeam(x,LANE/2-4,.22+.2*k);safeSpot(x,LANE/2-4,.6+.4*k)}else beamV(x,LANE/2-6,k)}}}
    if(a.k==='moonwalk'){const o=clamp(p/.7,0,1)*clamp((ACT.moonwalk.d-p)/.6,0,1),x=moonAt(a,p);shadeOff(L,x-MOON.r,.62*o,'#0a0618',60);shadeOff(x+MOON.r,Rt,.62*o,'#0a0618',-60);moonBeam(x,MOON.r,.42*o);safeSpot(x,MOON.r,o);
      const f=Math.sign(moonAt(a,p+.12)-x);if(f&&p<MOON.w+MOON.go)arrows(x+f*(MOON.r-70),ground(x)-14,f,o*.8);else if(p<MOON.w)arrows(x+Math.sign(moonAt(a,MOON.w+.2)-x)*40,ground(x)-14,Math.sign(moonAt(a,MOON.w+.2)-x),o*.8);
      QUILL.forEach((T,i)=>{const k=(p-T+.8)/.8;if(k>0&&k<1)beamV(quillX(a,i),36,k)})}}
  for(const b of brands){const k=clamp((n-b.t)/BRAND,0,1);if(b.e===me)circ(b.x,ground(b.x)-20,64,k);else spot(b.x,ground(b.x),k)}
  const h=rimHalf();if(h){const c=arena.k==='owl'?'#24105e':'#5a1408',on=clamp((n-rimAt)/1.5,0,1);for(const s of[-1,1]){const x=W/2+s*h;s<0?shadeOff(L,x,.72*on,c,50):shadeOff(x,Rt,.72*on,c,-50);if(x>L&&x<Rt){const y=ground(clamp(x,0,W));g.save();g.globalAlpha=on;if(arena.k==='owl')shine(g,'#8a5cff',x,y-60,120,.8);else flames([[x-22,y],[x,y-4],[x+22,y]],n,70,-s*12);g.restore();g.save();g.globalAlpha=on*.8;g.strokeStyle=hot1();g.lineWidth=3;g.setLineDash([12,10]);g.beginPath();g.moveTo(x,y);g.lineTo(x,y-420);g.stroke();g.restore()}}}}
/* 장막의 깃털 기둥: 여럿이 한꺼번에 떨어져도 눈부시지 않게 가늘고 어둡게 */
MOBFX.quill=(s,p,o,a)=>{const y=ground(s.x),w=LANE/2-5;g.globalCompositeOperation='lighter';g.globalAlpha=.34*a;g.drawImage(beamArt,s.x-w*1.2,y-900,w*2.4,905);g.globalCompositeOperation='source-over';g.globalAlpha=Math.min(1,a*1.6);for(let i=0;i<3;i++){const X=s.x+(i-1)*24,Y=y-14-((i*.37)%1)*60-p*8;ink(g,`M${X} ${Y+22}Q${X-9} ${Y-14} ${X} ${Y-62}Q${X+9} ${Y-14} ${X} ${Y+22}Z`,'#8f7fd0','#17112f',1.6)}g.globalAlpha=1};
