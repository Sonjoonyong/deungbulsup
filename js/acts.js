/* ===== 공격: w=예고 시간, d=모두 걸리는 시간, go=예고가 끝난 순간, run=그 뒤 계속 ===== */
const body2=(q,a,n,px=14,py=0)=>{for(const e of mineL())if(!e.down&&!a.seen.has(e)&&Math.abs(e.x-q.x)<q.w+px&&e.y>q.y-q.h-py&&e.y-58<q.y+4){a.seen.add(e);hurt(e,n*q.pow,q)}};
const zap=(q,a,test,n)=>{for(const e of mineL())if(!e.down&&!a.seen.has(e)&&test(e)){a.seen.add(e);hurt(e,n*q.pow,q)}};
const foeShot=(q,o)=>shots.push({foe:1,f:1,vx:0,vy:0,g:0,r:12,life:3,n:11*q.pow,by:q,seen:new Set(),...o});
const low=(e,h=64)=>e.y>ground(e.x)-h,shake=(x,p)=>{if(Math.abs(me.x-x)<620){quake=Math.max(quake,p);sfx('boom',Math.min(1,p*2))}};
const rainX=(a,i)=>clamp(a.tx+((i*389+a.n*157)%1100)-550,90,W-90),pillarX=(q,a,i)=>a.tx+(i-2)*(mobHp(q)<q.max*.5?150:185);
const cloudX=(a,i)=>clamp(a.tx+(i-1.5)*205+(a.n*83%90)-45,90,W-90),sweepX=(a,i)=>a.tx+(a.n%2?1:-1)*(i-4)*112,moonX=(a,i)=>clamp(a.tx+(i?1:-1)*(190+a.n*57%150),130,W-130);
/* 물기가 나가는 때와 달리는 시간 */
const BITE={T:[.55,1.4],run:.26,len:640*.26+36};
const ACT={
  hop:{w:.55,d:1.3,go(q,a){q.vy=-470;q.g=false;q.vx=clamp((a.tx-q.x)/.5,-250,250)},run(q,a){if(!q.g)body2(q,a,10,8);else if(!a.land){a.land=1;q.vx=0;burst(q.x,q.y,'#8fe6bd',5)}}},
  dash:{w:.7,d:1.38,go(q,a){a.vx=q.f*590},run(q,a,p){q.vx=p<1.23?a.vx:a.vx*.3;body2(q,a,16,6)}},
  orb:{w:.6,d:.85,go(q,a){const x=q.x+q.f*16,y=q.y-24,A=Math.atan2(a.ty-36-y,a.tx-x);for(const k of q.el?[-.22,0,.22]:[0])foeShot(q,{k:'orb',x,y,vx:Math.cos(A+k)*330,vy:Math.sin(A+k)*330})}},
  puff:{w:.8,d:1.5,go(q){fx.push({k:'spore',x:q.x,y:q.y-26,r:128*q.s,d:.8,t0:now()})},run(q,a,p){if(p<1.25)zap(q,a,e=>Math.hypot(e.x-q.x,e.y-30-(q.y-26))<128*q.s,14)}},
  dive:{w:.65,d:2.2,go(q,a){const T=.42;a.vx=clamp((a.tx-q.x)/T,-900,900);a.vy=(a.ty-14-q.y)/T},run(q,a,p){if(p<1.07){q.vx=a.vx;q.vy=a.vy;if(q.y>ground(q.x)-10)q.vy=0;body2(q,a,12,10,6)}else{q.vx*=.9;q.vy=p<1.8?0:-260}},free:1},
  lob:{w:.7,d:1,go(q,a){const y=q.y-q.h;for(const[i,T]of[[-1,.85],[0,1],[1,1.15]]){const g=1000;foeShot(q,{k:'pod',x:q.x,y,vx:(a.tx+i*95-q.x)/T,vy:(ground(a.tx)-y)/T-.5*g*T,g,r:13,life:2.5})}}},
  bite:{w:BITE.T[0],d:1.95,run(q,a,p){const k=p<BITE.T[0]+BITE.run?0:p<BITE.T[1]?-1:p<BITE.T[1]+BITE.run?1:-1;if(k<0&&p<BITE.T[1])q.f=a.tx2>q.x?1:-1;if(k>=0){if(a.leg!==k){a.leg=k;a.seen.clear()}q.vx=q.f*640;body2(q,a,11,4)}else q.vx*=.7},go(q,a){a.tx2=a.tx}},
  cleave:{w:.7,d:1.15,go(q,a){slash({x:q.x,y:q.y},q.f,DNG,118*q.s);zap(q,a,e=>(e.x-q.x)*q.f>-26&&(e.x-q.x)*q.f<128*q.s&&e.y>q.y-86*q.s,15)}},
  boom:{w:.75,d:.8,go(q,a){fx.push({k:'spore',x:q.x,y:q.y-20,r:135,d:.5,t0:now(),c:1});ring(q.x,q.y-20,140,DNG,.4,8);shake(q.x,.25);zap(q,a,e=>Math.hypot(e.x-q.x,e.y-q.y)<135,24);if(!q.chief)fall(q,1)/* 중간 보스는 터져도 쓰러지지 않아요 */}},
  slam:{w:.95,d:1.6,go(q,a){fx.push({foe:1,k:'crack',x:q.x,y:q.y,r:250,d:.8,t0:now()});ring(q.x,q.y-8,250,DNG,.45,9);shake(q.x,.45);zap(q,a,e=>Math.abs(e.x-q.x)<245&&low(e,78),24)}},
  roots:{w:.8,d:2.9,run(q,a,p){const twice=mobHp(q)<q.max*.3,go=(t0,id)=>{const r=(p-t0)*430;if(r<0||r>760)return;for(const e of mineL())if(!e.down&&!a.seen.has(e.u+id)&&Math.abs(Math.abs(e.x-q.x)-r-60)<32&&low(e,58)){a.seen.add(e.u+id);hurt(e,18*q.pow,q)}};go(.8,1);if(twice)go(1.5,2)}},
  acorn:{w:.65,d:1.3,go(q,a){const y=q.y-q.h*.8;for(let i=-2;i<=2;i++){const T=.95+Math.abs(i)*.1,g=1050,X=a.tx+i*118;foeShot(q,{k:'pod',x:q.x,y,vx:(X-q.x)/T,vy:(ground(X)-y)/T-.5*g*T,g,r:15,life:2.5,n:15*q.pow})}}},
  call:{w:.9,d:1.3,go(q){ring(q.x,q.y-q.h*.5,220,DNG,.7,6);if(leads()&&alive().length<7){const k={oldroot:'moss',queen:'bat',stag:Math.random()<.5?'wolf':'ember',turtle:'thorn',king:'shroom',owl:Math.random()<.5?'bat':'wolf',angler:'frog',knight:'hedge',spider:'shard',bear:'hare',moth:'star'}[q.k];for(let i=0;i<2+(R.n>3?1:0);i++)spawn(k,q.x+(i%2?1:-1)*(200+Math.random()*180))}}},
  dust:{w:.75,d:1.35,go(q,a){const y=q.y-50,A=Math.atan2(a.ty-40-y,a.tx-q.x);for(let i=-3;i<=3;i++)foeShot(q,{k:'orb',x:q.x,y,vx:Math.cos(A+i*.19)*265,vy:Math.sin(A+i*.19)*265,life:3.5,n:12*q.pow})}},
  swoop:{w:1,d:2.5,free:1,prep(q,a,p){const X=clamp(a.tx-q.f*520,110,W-110);q.vx=clamp((X-q.x)*5,-900,900);q.vy=clamp((ground(X)-28-q.y)*5,-500,500)},go(q,a){a.vx=q.f*820},run(q,a,p){if(p<2.15&&q.x>90&&q.x<W-90){q.vx=a.vx;q.vy=(ground(q.x)-28-q.y)*9;body2(q,a,20,-6,q.k==='owl'?-52:-34)}else{q.vx*=.9;q.vy=-150}}},
  pillar:{w:1.05,d:1.7,go(q,a){for(let i=0;i<5;i++)fx.push({k:'pillar',x:pillarX(q,a,i),d:.55,t0:now()});shake(a.tx,.2);zap(q,a,e=>[0,1,2,3,4].some(i=>Math.abs(e.x-pillarX(q,a,i))<36),20)}},
  charge:{w:.85,d:2.15,go(q,a){a.vx=q.f*840;shake(q.x,.2)},run(q,a,p){if(p<1.75){if((q.x<150&&q.f<0)||(q.x>W-150&&q.f>0)){a.vx=-a.vx;q.f=-q.f;a.seen.clear();shake(q.x,.3)}q.vx=a.vx;body2(q,a,24,-10,-88)}else q.vx*=.86}},
  spikes:{w:.75,d:2.3,run(q,a,p){const r=(p-.75)*620;if(r<900)for(const e of mineL())if(!e.down&&!a.seen.has(e)&&Math.abs(Math.abs(e.x-q.x)-r-50)<36&&low(e,58)){a.seen.add(e);hurt(e,20*q.pow,q)}}},
  rain:{w:.7,d:2.8,run(q,a,p){for(let i=0;i<13;i++){const T=.7+i*.14;if(p>T&&!a.seen.has(i)){a.seen.add(i);const x=rainX(a,i);foeShot(q,{k:'ash',x,y:ground(x)-640,vy:820,r:18,life:1,n:15*q.pow})}}}},
  nova:{w:1.5,d:2.3,go(q,a){fx.push({k:'nova',x:q.x,y:q.y,d:.8,t0:now()});shake(me.x,.6);zap(q,a,e=>low(e,76),32)}},
  roll:{w:.85,d:3.1,go(q,a){a.vx=q.f*560;shake(q.x,.25)},run(q,a,p){if(p<2.75){if((q.x<140&&a.vx<0)||(q.x>W-140&&a.vx>0)||(!a.back&&p>1.8)){if(p>1.8)a.back=1;a.vx=-a.vx;q.f=-q.f;a.seen.clear();shake(q.x,.25)}q.vx=a.vx*(mobHp(q)<q.max*.4?1.25:1);body2(q,a,0,-8,-44)}else q.vx*=.85}},
  leap:{w:.8,d:2.4,go(q,a){q.vy=-1050;q.g=false;q.vx=clamp((a.tx-q.x)/1.23,-760,760)},run(q,a,p){if(q.g&&!a.land&&p>.95)land1(q,a,215,26)}},
  bounce:{w:.8,d:3.7,go(q,a){a.no=0;a.up=0},run(q,a,p){if(q.g&&a.no&&a.hit!==a.no&&p>a.up+.3){a.hit=a.no;land1(q,a,150,17,a.no);a.to=a.no<3?bounceTo(q,a,a.no):undefined}if(q.g&&a.no<3&&p>.8+a.no*.92){a.to??=bounceTo(q,a,0);a.no++;q.vy=-640;q.g=false;q.vx=(a.to-q.x)/BOUNCE;a.up=p}}},
  burst:{w:.8,d:1.7,go(q,a){const y=q.y-q.h*.9,o=a.n%2*66;for(let i=-4;i<=4;i++){const T=1.05+Math.abs(i)*.05,g=1050,X=clamp(q.x+i*132+o,60,W-60);foeShot(q,{k:'pod',x:q.x,y,vx:(X-q.x)/T,vy:(ground(X)-y)/T-.5*g*T,g,r:17,life:2.5,n:16*q.pow})}}},
  clouds:{w:1,d:3.9,go(q,a){for(let i=0;i<4;i++){const x=cloudX(a,i);fx.push({k:'fog',x,y:ground(x)-34,r:88,d:2.7,t0:now()})}},run(q,a,p){if(p>3.7)return;const k=(p-1)/.65|0;if(k!==a.beat){a.beat=k;a.seen.clear()}zap(q,a,e=>[0,1,2,3].some(i=>Math.hypot(e.x-cloudX(a,i),e.y-ground(cloudX(a,i))+4)<92),9)}},
  ringshot:{w:.8,d:2,run(q,a,p){for(const[i,T]of[.8,1.35].entries())if(p>T&&!a.seen.has(i)){a.seen.add(i);const y=q.y-q.h*.55;ring(q.x,y,70,DNG,.3,5);for(let j=0;j<12;j++){const A=(j+i*.5)/12*TAU;foeShot(q,{k:'orb',x:q.x,y,vx:Math.cos(A)*235,vy:Math.sin(A)*235,life:3.4,n:12*q.pow})}}}},
  sweep:{w:.95,d:3,run(q,a,p){for(let i=0;i<11;i++)if(p>.95+i*.16&&!a.seen.has('b'+i)){a.seen.add('b'+i);const x=sweepX(a,i);if(x<20||x>W-20)continue;fx.push({k:'pillar',x,d:.4,t0:now()});for(const e of mineL())if(!e.down&&Math.abs(e.x-x)<34)hurt(e,18*q.pow,q)}}},
  eclipse:{w:2.5,d:3.2,go(q,a){fx.push({k:'gloom',x:a.tx,y:0,d:.7,t0:now()});shake(me.x,.5);zap(q,a,e=>![0,1].some(i=>Math.abs(e.x-moonX(a,i))<118),30)}}};
/* 새 지역의 적이 쓰는 공격. 자리는 모두 a.tx와 a.n으로만 정해서 화면마다 같아요 */
const BOUNCE=1280/1700,bounceTo=(q,a,i)=>clamp(q.x+clamp((a.tx+(i-1)*170-q.x)/BOUNCE,-420,420)*BOUNCE,90,W-90); // 뛰어서 떨어지는 데 걸리는 초, i번째로 떨어질 자리
const RAY=560,BALL=430,BOUND={T:[.55,1.62],air:1120/1700},boundTo=(q,a)=>clamp(q.x+clamp((a.tx-q.x)/.62,-330,330)*BOUND.air,60,W-60);
Object.assign(ACT,{
  tongue:{w:.7,d:1.3,go(q,a){a.dir=q.f},run(q,a,p){const r=p<.9?(p-.7)/.2*330:Math.max(0,330*(1-(p-.9)/.3));for(const e of mineL())if(!e.down&&!a.seen.has(e)&&(e.x-q.x)*a.dir>0&&(e.x-q.x)*a.dir<r+14&&Math.abs(e.y-34-(q.y-26))<34){a.seen.add(e);hurt(e,10*q.pow,q);if(e===me)me.vx=-a.dir*520}}}, // 혀에 닿으면 끌려가요
  sink:{w:.95,d:1.75,free:1,prep(q,a,p){q.vx=clamp((a.tx-q.x)*4,-620,620);q.hid=p>.15},go(q,a){q.hid=false;q.vx=0;q.vy=-520;q.g=false;fx.push({foe:1,k:'crack',x:q.x,y:ground(q.x),r:92,d:.5,t0:now()});zap(q,a,e=>Math.abs(e.x-q.x)<88&&low(e,96),15)}},
  spin:{w:.72,d:2.12,go(q,a){a.vx=q.f*480},run(q,a,p){if(q.x<130&&a.vx<0||q.x>W-130&&a.vx>0){a.vx=-a.vx;q.f=-q.f;a.seen.clear()}q.vx=p<1.92?a.vx:a.vx*.3;body2(q,a,12,6,-6)}},
  snare:{w:.85,d:1.2,go(q,a){fx.push({foe:1,k:'crack',x:a.tx,y:ground(a.tx),r:74,d:.6,t0:now()});for(const e of mineL())if(!e.down&&Math.abs(e.x-a.tx)<70&&low(e,70)){hurt(e,9*q.pow,q);if(e.hurtT===now()&&now()>(e.held||0)+1.6)e.held=now()+1.1}}},
  thrust:{w:.7,d:1.25,go(q,a){a.vx=q.f*380;slash({x:q.x+q.f*60,y:q.y},q.f,DNG,120*q.s);zap(q,a,e=>(e.x-q.x)*q.f>-10&&(e.x-q.x)*q.f<208*q.s&&Math.abs(e.y-34-(q.y-44))<46,17)},run(q,a,p){q.vx=p<.9?a.vx:0}},
  shards:{w:.65,d:1,go(q,a){for(const i of[-1,0,1])foeShot(q,{k:'orb',x:q.x,y:q.y-14,vx:clamp((a.tx-q.x)*.9,-260,260)+i*110,vy:360,life:2.2,n:10*q.pow})}},
  burrow:{w:1.05,d:1.8,free:1,prep(q,a,p){q.hid=p>.2;q.vx=p>.2?clamp((a.tx-q.x)*5,-900,900):0},go(q,a){q.hid=false;q.vx=0;q.vy=-430;q.g=false;fx.push({foe:1,k:'crack',x:q.x,y:ground(q.x),r:110,d:.6,t0:now()});shake(q.x,.2);zap(q,a,e=>Math.abs(e.x-q.x)<104&&low(e,84),17)}},
  ray:{w:1.15,d:1.75,go(q,a){a.ang=Math.atan2(a.ty-34-(q.y-26),a.tx-q.x);sound('beam',{x:q.x,v:.5});zap(q,a,e=>rayHit(q,a.ang,e),16)}},
  bound:{w:.55,d:2.5,go(q,a){a.no=0},run(q,a,p){if(q.g&&a.no<2&&p>BOUND.T[a.no]){a.no++;a.seen.clear();q.vy=-560;q.g=false;q.vx=clamp((a.tx-q.x)/.62,-330,330)}if(!q.g)body2(q,a,9,8);else if(a.no>1)q.vx*=.7}},
  howl:{w:.8,d:1.2,go(q){ring(q.x,q.y-30,260,'#bfeaff',.6,6);for(const z of alive())if(z!==q&&!MOBS[z.k].boss&&Math.abs(z.x-q.x)<420)z.next=Math.min(z.next,now()+.25)}},
  drip:{w:.7,d:1.4,go(q,a){for(const i of[-1,0,1])foeShot(q,{k:'ash',x:q.x+i*46,y:q.y+8,vy:560+Math.abs(i)*-90,r:13,life:1.6,n:12*q.pow})}},
  twinkle:{w:.75,d:1.2,go(q){for(let i=0;i<6;i++){const A=i/6*TAU+(q.id%2?.5:0);foeShot(q,{k:'orb',x:q.x,y:q.y-26,vx:Math.cos(A)*230,vy:Math.sin(A)*230,life:1.6,n:10*q.pow})}}},
  ball:{w:.8,d:1.3,go(q,a){const f=q.f;foeShot(q,{k:'rock',x:q.x+f*34,y:q.y-22,vx:f*BALL,vy:0,r:20,life:2.6,n:16*q.pow,mv(s){s.y=ground(s.x)-22}})}}, // 땅을 따라 굴러와요. 뛰어넘어요
  mimic:{w:.68,d:1.48,go(q,a){a.vx=q.f*620;slash({x:q.x,y:q.y},q.f,'#8a6bd8',96)},run(q,a,p){q.vx=p<.93?a.vx:0;body2(q,a,13,4)}}});
/* 빛줄기: 겨눈 쪽으로 곧게 뻗어요 */
const rayHit=(q,ang,e)=>{const dx=e.x-q.x,dy=e.y-34-(q.y-26),along=dx*Math.cos(ang)+dy*Math.sin(ang);return along>0&&along<RAY&&Math.abs(dy*Math.cos(ang)-dx*Math.sin(ang))<30};
/* 큰 보스가 떨어지며 땅을 울려요 */
function land1(q,a,r,n,id=0){a.land=id===0||id===3;q.vx=0;a.seen.clear();fx.push({foe:1,k:'crack',x:q.x,y:q.y,r,d:.7,t0:now()});ring(q.x,q.y-8,r,DNG,.4,8);shake(q.x,.4);zap(q,a,e=>Math.abs(e.x-q.x)<r&&low(e,70),n)}
const ACTS=Object.keys(ACT);
