/* ===== 매 순간 ===== */
const pingText=()=>{const T=performance.now(),L=[...S.others.values()].filter(o=>o.rtt!=null);if(!L.length)return'';const w=L.reduce((a,b)=>a.rtt>b.rtt?a:b),far=NET.kind==='code'&&T-(w.p2p??-1e9)>1500;
  return` · ${far?'우회 연결':NET.kind==='code'?'직접 연결':'연결'} ${Math.round(w.rtt)}ms`};
const REST={l:0,r:0,j:0,d:0};let prev=0,hudT=0;
function tick(ms){
  const raw=ms/1000-prev;if(prev&&raw<.12&&!document.hidden&&!window.__solo){slow+=raw;if(++seenF>=50){if(slow/seenF>.027&&quality>.5){quality*=.82;size()}slow=seenF=0}}
  const t=ms/1000,dt=Math.min(.033,Math.max(.001,t-prev));prev=t;
  if(me.in){const kd=K.d;K.d=dropping();step(me,me.down?{...REST}:K,dt);K.d=kd;runBot(dt)}
  for(const o of S.others.values()){const h=o.sd;if(!h)continue;const late=performance.now()-o.at>450;
    if(!late)step(h,o.keys,dt);else if(!h.g||Math.abs(h.vx)>5)step(h,{...REST},dt);
    const q=Math.exp(-13*dt);o.ex*=q;o.ey*=q;if(h.g&&Math.abs(o.ey)<2)o.ey=0;
    o.x=h.x+o.ex;o.y=h.y+o.ey;o.vx=h.vx;o.vy=h.vy;o.f=h.f;o.g=h.g&&Math.abs(o.ey)<9;o.walk+=Math.abs(o.vx)*dt*.052}
  if(NET.kind==='code')for(const[id,o]of S.others)if(performance.now()-o.at>8000){gone(id);NET.drop?.(id)} // 8초 동안 소식이 없으면 나간 것으로 봐요
  if(me.in)fight(dt);
  quake=Math.max(0,quake-dt);
  const tx=me.in?me.x+me.f*50:TX+Math.sin(t*.12)*130,ty=me.in?me.y-70:-150;cam.x+=(clamp(tx,Math.min(vw/2,W/2),Math.max(W-vw/2,W/2))-cam.x)*(1-Math.exp(-4*dt));cam.y+=(ty-cam.y)*(1-Math.exp(-3.4*dt));
  draw(t,dt);share(t);viaRelay(t);
  if(me.in){const n=now(),show=(id,cd,txt)=>{const b=$(id),em=b.querySelector('em');b.style.setProperty('--cd',cd);if(em&&em.textContent!==txt){em.textContent=txt;b.classList.toggle('cool',!!txt)}};
    for(const i of[1,2]){const left=Math.max(0,me.cd[i]-n);show('a'+i,left/infoOf(me.r,i).cd,left?String(Math.ceil(left)):'')}
    const u=me.ult||0;show('a4',1-u/100,u<100?Math.floor(u)+'%':'');if($('a4').classList.contains('ready')!==u>=100){$('a4').classList.toggle('ready',u>=100);if(u>=100){toast(`궁극기 ${JOBS[me.r].u.n} 준비됐어요`);chime(5,.7)}}}
  if(t-hudT>.1){hudT=t;const m=JOBS[me.r].hp,L=allies();$('fill').style.transform=`scaleX(${me.hp/m})`;$('me').classList.toggle('low',me.hp/m<.35);$('guard').style.transform=`scaleX(${me.shT>now()?Math.min(1,me.sh/m):0})`;$('hpn').textContent=me.down?`부활까지 ${Math.ceil(me.down)}`:`${Math.ceil(me.hp)} / ${m}${me.sh>=1&&me.shT>now()?` +${Math.round(me.sh)}`:''}`;
    const n=[...S.others.values()].filter(o=>o.r).length;$('net').textContent=n?`${n+1}명${NET.code?` · 방 코드 ${NET.code}`:''}${pingText()}`:NET.msg||(NET.kind==='claude'?'친구를 기다리는 중이에요':'혼자 하는 중이에요');
    const box=$('allies');while(box.children.length>L.length)box.lastChild.remove();while(box.children.length<L.length){const d=document.createElement('div');d.append(document.createElement('span'),document.createElement('i'),document.createElement('b'));box.append(d)}
    L.forEach((e,i)=>{const[a,b,c]=box.children[i].children,p=e.hp/JOBS[e.r].hp;a.textContent=e.name;a.style.color=mix(COLORS[e.c],'#ffffff',.35);b.style.setProperty('--p',e.down?0:p.toFixed(3));b.style.setProperty('--c',p<.35?'#ff9477':'#8fe6bd');c.textContent=e.down?'쓰러짐':e.ult>=100?'궁극기 준비':JOBS[e.r].n})}
  requestAnimationFrame(tick);
}

/* ===== 시작 화면 ===== */
const inClaude=!!window.claude?.use;
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
function pick(){const j=JOBS[me.r];for(const b of $('roles').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.r===me.r);[...$('cols').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===me.c));
  for(const b of $('roles').querySelectorAll('button')){const c=b.firstChild,q=c.getContext('2d');c.width=220;c.height=168;q.translate(105,160);q.scale(1.42,1.42);hero(q,{r:b.dataset.r,c:me.c,vx:0,vy:0,f:1,g:true,seed:1},.5)}
  $('info').innerHTML=dl([['역할','',`${TYPES[j.t]} · 체력 ${j.hp}`],...sheetOf(j)])}
{const col={tank:[],dealer:[],healer:[]};for(const[k,v]of Object.entries(JOBS))col[v.t].push(k);
  $('roles').innerHTML=Object.keys(col).map(k=>`<h2>${TYPES[k]}</h2>`).join('')+[0,1].flatMap(i=>Object.values(col).map(c=>`<button type="button" data-r="${c[i]}"><canvas></canvas>${JOBS[c[i]].n}</button>`)).join('');
  for(const b of $('roles').querySelectorAll('button'))b.onclick=()=>{me.r=b.dataset.r;pick()}}
COLORS.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.background=c;b.setAttribute('aria-label',['달빛','금빛','산호빛','새싹빛','하늘빛','보랏빛'][i]);b.onclick=()=>{me.c=i;pick()};$('cols').append(b)});
const newCode=()=>Array.from({length:5},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.random()*31|0]).join('');
$('mk').onclick=()=>{$('code').value=newCode()};
function enter(){const j=JOBS[me.r];me.in=true;me.hp=j.hp;me.cd=[0,0,0];me.ult=0;me.seed=Math.random()*9;G.next=now()+3;$('start').hidden=true;$('hud').hidden=false;$('jobn').textContent=j.n;$('pas').textContent=`패시브 · ${j.p.n}`;
  [j.a,...j.s,j.u].forEach((s,i)=>{const b=$(['a0','a1','a2','a4'][i]);b.innerHTML=`<kbd>${'ZXCV'[i]}</kbd>${svg(s.i)}<span>${s.k}</span><em></em>`;b.setAttribute('aria-label',s.n);b.title=`${s.n}: ${s.d}`});
  try{localStorage.dbs_me=JSON.stringify({name:me.name,r:me.r,c:me.c})}catch{}lastPut=0;size();toast('조작법과 스킬 설명은 오른쪽 위 메뉴에 있어요')}
$('card').addEventListener('submit',e=>{e.preventDefault();me.name=$('name').value.trim().slice(0,10)||'나그네';try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch{}
  const code=$('code').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');document.activeElement?.blur();
  if(NET.kind==='code'&&code!==NET.code){try{localStorage.dbs_me=JSON.stringify({name:me.name,r:me.r,c:me.c});history.replaceState(null,'',code?'#'+code:location.pathname+location.search)}catch{}location.reload();return}
  enter();wide();if(!inClaude&&code&&NET.kind!=='code'){viaCode(code);relay(code);try{history.replaceState(null,'','#'+code)}catch{}}});

function boot(d){
  let s={};try{s=JSON.parse(localStorage.dbs_me||'{}')}catch{}s={...s,...(d?.me||{})};
  me.name=String(s.name||'').slice(0,10);if(Object.hasOwn(JOBS,s.r||''))me.r=s.r;me.c=Number.isInteger(s.c)?clamp(s.c,0,5):Math.random()*6|0;$('name').value=me.name;
  if(d?.in){me.x=num(d.x,70,W-70,me.x);me.y=ground(me.x);enter()}
  if(!inClaude){$('roomBox').hidden=false;const h=location.hash.slice(1);if(/^[a-z0-9]{3,5}$/.test(h))$('code').value=h}
  pick();requestAnimationFrame(tick);if(inClaude)viaClaude();
}
window.claude?.hot?.snapshot?.(()=>({in:me.in,me:{name:me.name,r:me.r,c:me.c},x:me.x}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
if(window.PEER_OPTS)window.__t={me,S,K,NET,G,cast,hurt,heal,JOBS,now,golemHp,shots,fx,fields,dolls,get bot(){return bot},set bot(v){bot=v},get turned(){return turned}};
