/* ===== 매 순간 ===== */
const pingText=()=>{const T=performance.now(),L=[...S.others.values()].filter(o=>o.rtt!=null);if(!L.length)return'';const w=L.reduce((a,b)=>a.rtt>b.rtt?a:b),far=NET.kind==='code'&&T-(w.p2p??-1e9)>1500;
  return` · ${far?'우회 연결':NET.kind==='code'?'직접 연결':'연결'} ${Math.round(w.rtt)}ms`};
/* 느린 기기: 50장마다 평균을 재서 느리면 한 단계씩 가볍게 그려요. 두 가지를 줄여요: 장식(trim 0~2)과 그림의 크기(quality 1~.5).
   명령을 내리는 데 오래 걸리면 장식부터, 칠하는 데 오래 걸리면 크기부터예요. 적의 예고, 내 캐릭터, 글자는 줄이지 않아요.
   두 번 줄여도 빨라지지 않으면(절전 모드의 초당 30장 같은 것) 원래대로 되돌리고, 넉넉해지면 한 단계씩 되돌려 봐요. 되돌렸다가 다시 느려지면 다음에는 두 배 오래 기다려요 */
const SIZES=[1,.82,.67,.55],pace0={sum:0,n:0,draw:0,first:0,cuts:0,stuck:0,good:0,wait:12,up:0,size:0};
/* 가장 가벼운 쪽으로 정해 둔 만큼(절전, 오래 한 휴대폰)보다 되돌리지 않아요(js/pace.js) */
const easeFresh=()=>{pace0.sum=pace0.n=pace0.draw=0;pace0.skip=1};
function easeFloor(){const p=pace0,[a,b]=paceFloor(),q=quality;trim=a;p.size=b;p.cuts=p.first=p.stuck=p.good=0;easeFresh();quality=SIZES[b];if(q!==quality)size()}
function easeUp(raw,spent=0){const p=pace0,[f0,f1]=paceFloor();if(p.skip){p.skip=0;return false}p.sum+=Math.min(raw,.07);p.draw+=Math.min(spent,.07);if(++p.n<50)return false; // 방을 여는 한 번의 멈춤에는 흔들리지 않아요
  const a=p.sum/50,d=p.draw/50,q=quality,eased=()=>trim>f0||p.size>f1;p.sum=p.n=p.draw=0;if(p.up)p.up--;
  if(a<.0255){p.first=p.cuts=0;if(p.stuck&&a<.02)p.stuck=0;
    if(!eased()||a>.0185){p.good=0;return false}
    if(++p.good<p.wait)return false;
    p.good=0;p.up=8;if(p.size>f1)p.size--;else trim--;quality=SIZES[p.size];return quality!==q} // 넉넉해요: 한 단계 되돌려 보기
  p.good=0;
  if(p.stuck){if(a<p.stuck*1.25)return false;p.stuck=0}
  if(p.up){p.up=0;p.wait=Math.min(240,p.wait*2)} // 되돌리자마자 다시 느려졌어요
  if(p.cuts>1&&a>p.first*.9){trim=f0;p.size=f1;p.cuts=p.first=0;p.stuck=a;quality=SIZES[f1];return quality!==q}
  if(p.cuts>1)p.cuts=p.first=0;
  if(!p.first)p.first=a;
  if(trim<2&&(d>a*.45||p.size>=SIZES.length-1||p.size>trim))trim++;else if(p.size<SIZES.length-1)p.size++;else return false;
  if(touch&&pace1.hot>PACE.early)pace1.worn=1; // 한참 잘 되다가 느려졌으면 뜨거워진 것이에요. 식을 때까지 되돌려 보지 않아요
  p.cuts++;quality=SIZES[p.size];return quality!==q}
/* 화면 글자와 값은 달라졌을 때만 바꿔요. 같은 값을 다시 넣어도 휴대폰은 자리를 새로 셈해요 */
const txt=(e,s)=>{if(e.textContent!==s)e.textContent=s},cdEl={},cdWas={};
const REST={l:0,r:0,j:0,d:0};let spent=0,prev=0,hudT=0;
function tick(ms){
  if(touch&&ms/1000-prev<.01&&ms/1000>prev){requestAnimationFrame(tick);return} // 초당 120장 휴대폰은 한 장씩 걸러 60장으로: 덜 뜨거워지고 배터리도 덜 써요
  if(LOB.on){lobRest(ms);return}
  const t0=performance.now();
  const t=ms/1000,dt=Math.min(.033,Math.max(.001,t-prev));prev=t;
  if(me.in){const kd=K.d;K.d=dropping();step(me,me.down&&!relWalks()?{...REST}:K,dt);K.d=kd;if(!sceneOn())runBot(dt)}
  for(const o of S.others.values()){const h=o.sd;if(!h)continue;const late=performance.now()-o.at>450;
    if(!late)step(h,o.keys,dt);else if(!h.g||Math.abs(h.vx)>5)step(h,{...REST},dt);
    const q=Math.exp(-13*dt);o.ex*=q;o.ey*=q;if(h.g&&Math.abs(o.ey)<2)o.ey=0;
    o.x=h.x+o.ex;o.y=h.y+o.ey;o.vx=h.vx;o.vy=h.vy;o.f=h.f;o.g=h.g&&Math.abs(o.ey)<9;o.walk+=Math.abs(o.vx)*dt*.052}
  if(NET.kind==='code')for(const[id,o]of S.others)if(performance.now()-o.at>8000){gone(id);NET.drop?.(id)} // 8초 동안 소식이 없으면 나간 것으로 봐요
  if(me.in){fight(dt);buzzTick();awardTick(dt)}
  quake=Math.max(0,quake-dt);
  const camX=cam.x,camY=cam.y,star=me.in?introBoss():null;if($('bars').classList.contains('on')!==!!star){$('bars').classList.toggle('on',!!star);$('hud').classList.toggle('cine',!!star)}
  const tx=star?star.x:me.in?quizCam(me.x+leadX(dt)):TX+Math.sin(t*.12)*130,ty=me.in?me.y-70:-150;cam.x+=(clamp(tx,Math.min(vw/2,W/2),Math.max(W-vw/2,W/2))-cam.x)*(1-Math.exp(-4*dt));cam.y+=(ty-cam.y)*(1-Math.exp(-3.4*dt));
  /* 여기까지가 셈, 아래가 그리기. 쉬는 동안과 절전에는 두 번에 한 번만 그려요 */
  const last=pace1.drawn,gone1=paceTick(ms,t,dt,Math.hypot(cam.x-camX,cam.y-camY)/dt),raw=(ms-last)/1000;
  share(t);viaRelay(t);
  if(!gone1){spent+=(performance.now()-t0)/1000;requestAnimationFrame(tick);return}
  if(opening.hidden&&raw<1&&!document.hidden&&!window.__solo&&(pace1.step===1||saver)&&easeUp(raw/pace1.step,spent/pace1.step))size();
  if(tale)drawTale(t);else if(gala?.on)drawGala(t);else if(me.in){draw(t,gone1);warmTick()}else if(!cover.hidden||!$('start').hidden)drawTitle(t);
  if(me.in){const n=now(),show=(id,cd,s)=>{const b=$(id);let em=cdEl[id];if(!em||em.parentNode!==b)em=cdEl[id]=b.querySelector('em');cd=Math.ceil(cd*120)/120;if(cdWas[id]!==cd)b.style.setProperty('--cd',cdWas[id]=cd);if(em&&em.textContent!==s){em.textContent=s;b.classList.toggle('cool',!!s)}};
    for(const i of[1,2]){const left=Math.max(0,me.cd[i]-n);show('a'+i,left/infoOf(me.r,i,me.vr[i]).cd,left?String(Math.ceil(left)):'')}
    {const l=rollLeft();show('a3',l/ROLL.cd,l>.05?l.toFixed(1):'')}
    const u=me.ult||0;show('a4',1-u/100,u<100?Math.floor(u)+'%':'');if($('a4').classList.contains('ready')!==u>=100){$('a4').classList.toggle('ready',u>=100);if(u>=100){if(tipped.includes('ult'))toast(`궁극기 ${infoOf(me.r,4,me.vr[4]).n} 준비 완료${touch?'':' [V]'}`);chime(5,.7)}}}
  {const o=$('ouch').classList,h=me.in&&now()-me.hurtT<.12,w=me.in&&!me.down&&me.hp/maxHp(me)<.3;if(o.contains('on')!==h)o.toggle('on',h);if(o.contains('low')!==w)o.toggle('low',w)}
  if(t-hudT>.1){hudT=t;duetButton(t);{const on=linkReady();for(const i of[1,2]){const c=$('a'+i).classList,v=on&&me.cd[i]<=now();if(c.contains('link')!==v)c.toggle('link',v)}}if(me.in){runHud();tipTick()}const m=maxHp(me),L=allies();$('fill').style.transform=`scaleX(${me.hp/m})`;$('me').classList.toggle('low',me.hp/m<.35);$('guard').style.transform=`scaleX(${me.shT>now()?Math.min(1,me.sh/m):0})`;txt($('hpn'),me.down?`부활까지 ${Math.ceil(me.down)}`:`${Math.ceil(me.hp)} / ${m}${me.sh>=1&&me.shT>now()?` +${Math.round(me.sh)}`:''}`);
    const n=[...S.others.values()].filter(o=>o.r).length;txt($('net'),n?`${n+1}명${NET.code?` · 방 코드 ${NET.code}`:''}${pingText()}`:NET.msg||(NET.kind==='claude'?'친구를 기다리는 중':'혼자 플레이 중'));
    const box=$('allies');while(box.children.length>L.length)box.lastChild.remove();while(box.children.length<L.length){const d=document.createElement('div');d.append(document.createElement('span'),document.createElement('i'),document.createElement('b'));box.append(d)}
    L.forEach((e,i)=>{const[a,b,c]=box.children[i].children,p=e.hp/maxHp(e);txt(a,e.name);a.style.color=mix(COLORS[e.c],'#ffffff',.35);b.style.setProperty('--p',e.down?0:p.toFixed(3));b.style.setProperty('--c',p<.35?'#ff9477':'#8fe6bd');txt(c,e.down?'쓰러짐':e.ult>=100?'궁극기 준비':JOBS[e.r].n)})}
  spent=(performance.now()-t0)/1000;if(PERF)perfTick(raw,spent);
  requestAnimationFrame(tick);
}


/* ----- 속도 보기: 주소 끝에 ?perf 나 #perf 를 붙여 열어요(방 코드가 있으면 #코드-perf). 주소를 읽는 곳은 js/base.js -----
   한 장 = 화면이 바뀌는 사이, 일 = 그 한 장에서 게임이 쓴 시간. 붓질이 화면에 칠해지는 시간은 '한 장'에만 보여요 */
const perf0={at:0,gap:[],job:[],box:null,up:0,down:0};
if(PERF){const h=hear;hear=function(p,via){try{perf0.down+=JSON.stringify(p).length}catch{}return h(p,via)};const D=window.RTCDataChannel?.prototype,s=D?.send;if(s)D.send=function(d){perf0.up+=d?.byteLength??d?.size??d?.length??0;return s.call(this,d)}}
function perfTick(raw,job){const p=perf0,T=performance.now();if(raw<1){p.gap.push(raw*1000);p.job.push(job*1000)}if(T-p.at<1000||!p.gap.length)return;
  const sec=(T-p.at)/1000,at=(L,k)=>L.slice().sort((a,b)=>a-b)[Math.min(L.length-1,L.length*k|0)].toFixed(1),avg=L=>(L.reduce((a,b)=>a+b,0)/L.length).toFixed(1);
  const C=(window.__canvases||[]).map(q=>q.deref()).filter(Boolean),mb=C.reduce((s,c)=>s+c.width*c.height*4,0)/1048576,m=performance.memory;
  if(!p.box){p.box=document.createElement('div');p.box.id='perf';p.box.style.cssText='position:fixed;left:50%;bottom:4px;transform:translateX(-50%);z-index:99;pointer-events:none;background:#000b;color:#cfe;font:11px/1.35 monospace;padding:3px 7px;white-space:pre;border-radius:3px'}
  const home=me.in?$('stage'):document.body;if(p.box.parentNode!==home)home.append(p.box);
  p.box.textContent=`초당 ${(p.gap.length/sec).toFixed(0)}장 · 한 장 ${avg(p.gap)} 느린 1% ${at(p.gap,.99)} · 일 ${avg(p.job)} 느린 1% ${at(p.job,.99)} ms\n크기 ${quality} 장식 -${trim} ${cv.width}x${cv.height} · 그림 ${C.length}장 ${mb.toFixed(0)}MB${m?` · 메모리 ${(m.usedJSHeapSize/1048576).toFixed(0)}MB`:''}\n방 ${R.d}${R.k} 적 ${alive().length} · 친구 ${S.others.size} 보냄 ${(p.up/sec/1024).toFixed(1)} 받음 ${(p.down/sec/1024).toFixed(1)} KB/초`;
  p.at=T;p.gap=[];p.job=[];p.up=p.down=0;if(window.__canvases)window.__canvases=window.__canvases.filter(q=>q.deref())}
