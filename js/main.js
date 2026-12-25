/* ===== 매 순간 ===== */
const pingText=()=>{const T=performance.now(),L=[...S.others.values()].filter(o=>o.rtt!=null);if(!L.length)return'';const w=L.reduce((a,b)=>a.rtt>b.rtt?a:b),far=NET.kind==='code'&&T-(w.p2p??-1e9)>1500;
  return` · ${far?'우회 연결':NET.kind==='code'?'직접 연결':'연결'} ${Math.round(w.rtt)}ms`};
/* 느린 기기: 50장마다 평균을 재서 느리면 그림을 작게 그려요. 두 번 줄여도 빨라지지 않으면(절전 모드의 초당 30장 같은 것) 원래 크기로 되돌려요 */
const pace0={sum:0,n:0,first:0,stuck:0};
function easeUp(raw){const p=pace0;p.sum+=Math.min(raw,.25);if(++p.n<50)return false;const a=p.sum/50,q=quality;p.sum=p.n=0;
  if(a<.027){p.first=0;return false}
  if(p.stuck){if(a<p.stuck*1.25)return false;p.stuck=0}
  if(q>.68){if(!p.first)p.first=a;quality*=.82}
  else if(p.first&&a>p.first*.9){quality=1;p.stuck=a;p.first=0}
  else{p.first=0;if(q>.5)quality=Math.max(.5,q*.82)}
  return quality!==q}
const REST={l:0,r:0,j:0,d:0};let prev=0,hudT=0;
function tick(ms){
  if(touch&&ms/1000-prev<.01&&ms/1000>prev){requestAnimationFrame(tick);return} // 초당 120장 휴대폰은 한 장씩 걸러 60장으로: 덜 뜨거워지고 배터리도 덜 써요
  const raw=ms/1000-prev;if(opening.hidden&&prev&&raw<1&&!document.hidden&&!window.__solo&&easeUp(raw))size();
  const t=ms/1000,dt=Math.min(.033,Math.max(.001,t-prev));prev=t;
  if(me.in){const kd=K.d;K.d=dropping();step(me,me.down&&!relWalks()?{...REST}:K,dt);K.d=kd;if(!sceneOn())runBot(dt)}
  for(const o of S.others.values()){const h=o.sd;if(!h)continue;const late=performance.now()-o.at>450;
    if(!late)step(h,o.keys,dt);else if(!h.g||Math.abs(h.vx)>5)step(h,{...REST},dt);
    const q=Math.exp(-13*dt);o.ex*=q;o.ey*=q;if(h.g&&Math.abs(o.ey)<2)o.ey=0;
    o.x=h.x+o.ex;o.y=h.y+o.ey;o.vx=h.vx;o.vy=h.vy;o.f=h.f;o.g=h.g&&Math.abs(o.ey)<9;o.walk+=Math.abs(o.vx)*dt*.052}
  if(NET.kind==='code')for(const[id,o]of S.others)if(performance.now()-o.at>8000){gone(id);NET.drop?.(id)} // 8초 동안 소식이 없으면 나간 것으로 봐요
  if(me.in){fight(dt);buzzTick();awardTick(dt)}
  quake=Math.max(0,quake-dt);
  const star=me.in?introBoss():null;if($('bars').classList.contains('on')!==!!star){$('bars').classList.toggle('on',!!star);$('hud').classList.toggle('cine',!!star)}
  const tx=star?star.x:me.in?quizCam(me.x+leadX(dt)):TX+Math.sin(t*.12)*130,ty=me.in?me.y-70:-150;cam.x+=(clamp(tx,Math.min(vw/2,W/2),Math.max(W-vw/2,W/2))-cam.x)*(1-Math.exp(-4*dt));cam.y+=(ty-cam.y)*(1-Math.exp(-3.4*dt));
  if(tale)drawTale(t);else if(gala?.on)drawGala(t);else if(me.in){draw(t,dt);warmTick()}else if(!cover.hidden||!$('start').hidden)drawTitle(t);
  share(t);viaRelay(t);
  if(me.in){const n=now(),show=(id,cd,txt)=>{const b=$(id),em=b.querySelector('em');b.style.setProperty('--cd',cd);if(em&&em.textContent!==txt){em.textContent=txt;b.classList.toggle('cool',!!txt)}};
    for(const i of[1,2]){const left=Math.max(0,me.cd[i]-n);show('a'+i,left/infoOf(me.r,i,me.vr[i]).cd,left?String(Math.ceil(left)):'')}
    {const l=rollLeft();show('a3',l/ROLL.cd,l>.05?l.toFixed(1):'')}
    const u=me.ult||0;show('a4',1-u/100,u<100?Math.floor(u)+'%':'');if($('a4').classList.contains('ready')!==u>=100){$('a4').classList.toggle('ready',u>=100);if(u>=100){if(tipped.includes('ult'))toast(`궁극기 ${infoOf(me.r,4,me.vr[4]).n} 준비 완료${touch?'':' [V]'}`);chime(5,.7)}}}
  {const o=$('ouch').classList,h=me.in&&now()-me.hurtT<.12,w=me.in&&!me.down&&me.hp/maxHp(me)<.3;if(o.contains('on')!==h)o.toggle('on',h);if(o.contains('low')!==w)o.toggle('low',w)}
  if(t-hudT>.1){hudT=t;{const on=linkReady();for(const i of[1,2]){const c=$('a'+i).classList,v=on&&me.cd[i]<=now();if(c.contains('link')!==v)c.toggle('link',v)}}if(me.in){runHud();tipTick()}const m=maxHp(me),L=allies();$('fill').style.transform=`scaleX(${me.hp/m})`;$('me').classList.toggle('low',me.hp/m<.35);$('guard').style.transform=`scaleX(${me.shT>now()?Math.min(1,me.sh/m):0})`;$('hpn').textContent=me.down?`부활까지 ${Math.ceil(me.down)}`:`${Math.ceil(me.hp)} / ${m}${me.sh>=1&&me.shT>now()?` +${Math.round(me.sh)}`:''}`;
    const n=[...S.others.values()].filter(o=>o.r).length;$('net').textContent=n?`${n+1}명${NET.code?` · 방 코드 ${NET.code}`:''}${pingText()}`:NET.msg||(NET.kind==='claude'?'친구를 기다리는 중':'혼자 플레이 중');
    const box=$('allies');while(box.children.length>L.length)box.lastChild.remove();while(box.children.length<L.length){const d=document.createElement('div');d.append(document.createElement('span'),document.createElement('i'),document.createElement('b'));box.append(d)}
    L.forEach((e,i)=>{const[a,b,c]=box.children[i].children,p=e.hp/maxHp(e);a.textContent=e.name;a.style.color=mix(COLORS[e.c],'#ffffff',.35);b.style.setProperty('--p',e.down?0:p.toFixed(3));b.style.setProperty('--c',p<.35?'#ff9477':'#8fe6bd');c.textContent=e.down?'쓰러짐':e.ult>=100?'궁극기 준비':JOBS[e.r].n})}
  requestAnimationFrame(tick);
}

