/* 수련용 골렘: 언제 누구를 칠지는 한 사람 화면에서만 정하고 모두에게 알려요 */
function golemDo(kind,tx,ty){G.act={kind,tx,ty,t0:now()};const a=G.act;soon(.75,()=>{if(G.act!==a||!camp())return;G.act=null;if(G.dead||now()<G.stun)return;const gy=ground(G.x);
  if(kind){fx.push({foe:1,k:'crack',x:G.x,y:gy,r:190,d:.6,t0:now()});ring(G.x,gy-8,190,DNG,.4,8);if(Math.abs(me.x-G.x)<520)quake=.3;for(const e of mineL())if(Math.abs(e.x-G.x)<185&&e.y>gy-75)hurt(e,28)}
  else{const T=.7,x=G.x,y=gy-128,g=1100;shots.push({k:'rock',foe:1,x,y,vx:(tx-x)/T,vy:(ty-34-y)/T-.5*g*T,g,r:18,life:2,seen:new Set()})}})}
function golemTick(t){
  if(!camp())return;
  if(!G.dead&&golemHp()<=0){G.dead=t;G.act=null;for(let i=0;i<6;i++)burst(G.x+(Math.random()-.5)*110,ground(G.x)-20-Math.random()*120,'#a9ecd9',10);toast('골렘 처치!');chime(5)}
  if(G.dead&&t>G.dead+RULE.golemBack)rise(G.life+1);
  if(G.dead||t<G.next||t<G.stun||!leads())return;
  const L=fighters().filter(e=>!e.down&&Math.abs(e.x-G.x)<520),z=(G.taunt&&G.taunt[1]>t&&L.find(e=>e.u===G.taunt[0]))||L.sort((a,b)=>Math.abs(a.x-G.x)-Math.abs(b.x-G.x))[0];
  if(!z)return;G.next=t+RULE.golemEvery;G.ga=[++G.n,Math.abs(z.x-G.x)<165&&z.y>ground(G.x)-90?1:0,Math.round(z.x),Math.round(z.y)];me.acted=1;golemDo(...G.ga.slice(1))}
function rise(n){G.life=n;G.mine=0;G.by.clear();G.dead=0;G.act=null;G.stun=0;G.taunt=null;G.next=now()+2}

function fight(dt){
  if(cineTick()||miniFight(dt))return;
  const t=now();
  for(let i=tasks.length;i--;)if(t>=tasks[i][0]){const f=tasks[i][1];tasks.splice(i,1);f()}
  if(me.r==='sword')swordPress(dt);else if(K.a)cast(me,0);
  const F=fighters();
  for(const e of F)if(e.an&&(e.down||t>e.an.t0+e.an.d))e.an=null; // 끝난 동작은 지워야 원래 자세로 돌아와요
  for(const e of mineL()){
    if(e.down){if(out2(e))continue;const by=F.filter(q=>q!==e&&!q.down&&Math.hypot(q.x-e.x,q.y-e.y)<110).reduce((a,h)=>Math.max(a,liftBy(h,e)),0);e.down-=dt*(e.spare?1:by?camp()?3:by*relLift(e)*hardLift(e)*(tough2()?RAISE2/5:1):camp()||R.clear?1:Math.min(selfUp(),aloneUp()));if(e.down<=0){e.down=0;e.hp=maxHp(e)*(camp()?.5:.5*(.4+.6*hardLift(e)));e.inv=t+1.2;if(by){const h=F.find(q=>q!==e&&!q.down&&Math.hypot(q.x-e.x,q.y-e.y)<110);if(h&&!camp())saved(e,h)}if(e===bot&&by&&!me.down&&Math.hypot(me.x-e.x,me.y-e.y)<110)gain('help');burst(e.x,e.y-30,'#ffe2a0',16);if(e===me)me.acted=1}continue}
    if(F.some(q=>q.r==='herb'&&!q.down&&Math.hypot(q.x-e.x,q.y-e.y)<240))heal(e,2*dt,1);
    if(camp()&&t-e.hurtT>5)heal(e,8*dt,1);
    if(!camp()&&!R.clear&&reso(e,'생명'))heal(e,1.6*dt,1);
    if(!R.clear&&lack('healer'))heal(e,maxHp(e)*(R.n===2?.024:.018)*dt,1);
    if((e.bloom||0)>t)heal(e,8*dt,1);
    if((e.chorus||0)>t){heal(e,5*dt,1);for(let i=1;i<3;i++)e.cd[i]-=dt}
    if(t-e.hurtT<12||e.an)charge(e,ULT.sec*dt);
    if(e.sh>0&&t>e.shT)e.sh=0;
    if(bl(e,'xRoof')&&!camp()&&!R.clear&&!e.down&&t>(e.roofT||0)&&cosy(e)){e.roofT=t+8;e.sh=Math.max(e.shT>t?e.sh:0,25);e.shT=t+7;ring(e.x,e.y-34,70,'#ffc270',.4,5)}}
  for(let i=fields.length;i--;){const q=fields[i];if(t>q.till){fields.splice(i,1);continue}if(q.run){if(t>q.tick+q.every){q.tick=t;q.who?fxAs({e:q.who,tier:q.tier},()=>q.run(q)):q.run(q)}}else if(!q.dome&&!q.form&&t>q.tick+.5){q.tick=t;if(q.sting)for(const z of alive())if(Math.abs(z.x-q.x)<135+z.w&&z.y>q.y-90)harm(z,6*q.sting,'#ffb09a');for(const e of mineL())if(Math.abs(e.x-q.x)<135&&Math.abs(e.y-q.y)<90)heal(e,5)}}
  for(let i=shots.length;i--;){const s=shots[i];s.life-=dt;s.vy+=s.g*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.mv?.(s);let end=s.life<=0;
    if(s.foe){for(const e of F)if(!e.down&&Math.abs(e.x-s.x)<18+s.r&&s.y>e.y-66-s.r&&s.y<e.y+s.r){if(mineL().includes(e)){hurt(e,s.n||22,s.by);if(s.tag&&e.hurtT===now())s.tag(e)}end=true;break}if(end)burst(s.x,s.y,'#ffb09a',9);if(!end&&s.k!=='rock'&&fields.some(q=>q.dome&&Math.hypot(s.x-q.x,s.y-q.y)<q.dome||q.form==='wall'&&Math.abs(s.x-q.x)<16&&s.y>q.y-175)){end=true;burst(s.x,s.y,'#c9f4ff',6)}}
    else for(const q of foes())if(!s.seen.has(q.d)&&Math.abs(q.x-s.x)<q.w+s.r&&s.y>q.y-q.h-s.r&&s.y<q.y+s.r){s.seen.add(q.d);if(s.own){wound(q,s.n,s.e,s.big,s.k==='star',s.x-s.vx*.05);s.then?.()}else{q.d.hit=t;burst(s.x,s.y,'#eafff4',5)}s.on?.(q.d,s);if(!s.pierce||s.left<=0)end=true;if(s.left)break}
    if(s.k!=='beam'&&s.y>ground(s.x)+2){end=true;burst(s.x,s.y,s.foe?'#ffb09a':'#a9ecd9',s.foe?10:3)}
    if(end)shots.splice(i,1)}
  golemTick(t);mobTick(dt);surpriseTick(dt);altarNews();legendTick(t);runTick(dt);eliteTick(t);wayTick(dt);turnTick(dt);lampTick(dt);
  relicTick(t,dt);pathTick(t,dt);mixTick(t,dt);
  secretTick(dt);
}

