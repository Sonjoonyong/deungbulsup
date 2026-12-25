/* ===== 시작 화면 ===== */
const inClaude=!!window.claude?.use;
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const face=b=>{const c=b.firstChild,q=c.getContext('2d');c.width=220;c.height=168;q.translate(105,160);q.scale(1.42,1.42);const e={r:b.dataset.r,c:me.c,vx:0,vy:0,f:1,g:true,seed:1};if(jobText(b,b.dataset.r))shadowHero(q,e,.5);else hero(q,e,.5)};
const shutSay=()=>{$('roleName').textContent='잠긴 직업';$('info').innerHTML=dl([['역할','',TYPES[JOBS.sword.t]],['조건','',SHUT_TEXT]])};
function pick(soon){if(jobShut(me.r))me.r='hunter';const j=JOBS[me.r];for(const b of $('roles').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.r===me.r);[...$('cols').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===me.c));
  for(const b of $('roles').querySelectorAll('button'))jobText(b,b.dataset.r);
  for(const b of $('roles').querySelectorAll('button'))if(soon)bakeSoon(1,()=>face(b));else face(b);
  $('roleName').textContent=j.n;
  $('info').innerHTML=dl([['역할','',`${TYPES[j.t]} · 체력 ${j.hp}`],...sheetOf(j)])}
{const col={tank:[],dealer:[],healer:[]};for(const[k,v]of Object.entries(JOBS))col[v.t].push(k);
  $('roles').innerHTML=Object.keys(col).map(k=>`<h2>${TYPES[k]}</h2>`).join('')+[0,1,2].flatMap(i=>Object.values(col).map((c,x)=>c[i]?`<button type="button" data-r="${c[i]}" style="grid-column:${x+1}"><canvas></canvas></button>`:'')).join(''); // 세로줄이 역할이에요
  for(const b of $('roles').querySelectorAll('button'))b.onclick=()=>{if(jobShut(b.dataset.r)){toast(SHUT_TEXT);shutSay();return}me.r=b.dataset.r;pick()}}
COLORS.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.background=c;b.setAttribute('aria-label',LIGHTS[i]);b.onclick=()=>{me.c=i;pick()};$('cols').append(b)});
const newCode=()=>Array.from({length:5},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.random()*31|0]).join('');
/* 방 코드를 적었으면 그 방으로, 비웠으면 새 방을 만들어요. 혼자 하기는 대기방 없이 바로 시작해요 */
const codeNow=()=>$('code').value.trim().toLowerCase().replace(/[^a-z0-9]/g,'');
function goText(){const lob=lobbyOk()&&!me.out;$('go').textContent=me.out?'숲으로 돌아가기':!lob?runsFor().length&&!me.in&&!R.d?'새로 시작하기':'숲으로 들어가기':codeNow()?'방 들어가기':'방 만들기';$('solo').hidden=!lob}
$('code').addEventListener('input',goText);
$('solo').onclick=()=>{if(waking||me.out)return;me.name=$('name').value.trim().slice(0,10)||'나그네';enableAudio();try{history.replaceState(null,'',location.pathname+location.search)}catch{}enter();wide()};
/* quiet: 대기방에서 함께 떠날 때. 첫 이야기는 첫 방에서 다 같이 봐요 */
function enter(quiet){bakeUp(2);glade=null;const j=JOBS[me.r];me.in=true;me.out=false;me.acted=1;const hp0=!camp()&&me.vrOf?me.hp/((me.maxWas||me.hp)||1):1; // 하던 판에서 직업을 바꾸면 체력은 그 비율 그대로
  if(me.vrOf!==me.r){me.vr={};me.vrOf=me.r;me.offer=null;me.pot&&=me.pot.filter(q=>!BLESS[q.k].j||BLESS[q.k].j===me.r);if(!me.pot?.length)me.pot=null}if(camp())me.down=0;me.mh=extraHp();me.hp=me.down?0:Math.max(1,maxHp(me)*Math.min(1,hp0));if(!camp()){me.x=120+standAt()*50;me.y=ground(me.x)}me.cd=[0,0,0];me.ult=0;wearBack();askKeep();settledSay();me.seed=Math.random()*9;G.next=now()+3;$('start').hidden=true;$('hud').hidden=false;$('jobn').textContent=j.n;$('pas').textContent=`패시브 · ${j.p.n}`;
  skillButtons();
  try{localStorage.dbs_me=JSON.stringify({name:me.name,r:me.r,c:me.c})}catch{}lastPut=0;R.at=now();R.own=true;size();if(quiet&&camp());else if(camp())title('큰 나무','큰 나무 앞에 모두 모이면 출발합니다');else title(`${ZONES[zoneOf(R.d)].n} · ${ROOMS[R.k].n}`,ROOMS[R.k].d);askBless();stash();if(!quiet)firstTale()}
$('card').addEventListener('submit',e=>{e.preventDefault();if(waking)return;me.name=$('name').value.trim().slice(0,10)||'나그네';enableAudio();
  const code=codeNow();document.activeElement?.blur();
  if(NET.kind==='code'&&code!==NET.code){try{localStorage.dbs_me=JSON.stringify({name:me.name,r:me.r,c:me.c});history.replaceState(null,'',code?'#'+code:location.pathname+location.search)}catch{}if(code&&lobbyOk())lobPut('s','dbs_lob',{code,t:Date.now()});location.reload();return}
  if(lobbyOk()&&!me.out){if(lobOpen(code||newCode(),{made:!code}))wide();return}
  const fresh=!inClaude&&code&&NET.kind!=='code';if(fresh)freshRoom();enter();wide();if(fresh){viaCode(code);relay(code);try{history.replaceState(null,'','#'+code)}catch{}}});

function boot(d){
  let s={};try{s=JSON.parse(localStorage.dbs_me||'{}')}catch{}s={...s,...(d?.me||{})};
  me.name=String(s.name||'').slice(0,10);if(Object.hasOwn(JOBS,s.r||''))me.r=s.r;me.c=Number.isInteger(s.c)?clamp(s.c,0,5):Math.random()*6|0;$('name').value=me.name;
  if(d?.in){opening.hidden=true;me.x=num(d.x,70,W-70,me.x);me.y=ground(me.x);enter()}
  if(!inClaude){$('roomBox').hidden=false;const h=location.hash.slice(1);if(/^[a-z0-9]{3,5}$/.test(h))$('code').value=h}
  settleOld();const at=lobGet('s','dbs_at'),lob=lobWas();lobPut('s','dbs_at',null);if(!d?.in&&(at||lob)){chooseHero();if(at?.say)lobSay(at.say);if(lob)lobOpen(lob.code,{back:lob})}else if(!d?.in){let go='';try{go=sessionStorage.dbs_go||'';sessionStorage.removeItem('dbs_go')}catch{}contButtons();if(runsNow().length||/^#save\./.test(location.hash)){showTitle(false);carryLink();if(go)resumeRun(runsNow().find(z=>runKey(z)===go))}else intro()}
  goText();pick(!me.in&&$('start').hidden);requestAnimationFrame(tick);requestAnimationFrame(bakeTick);if(inClaude)viaClaude();
}
window.claude?.hot?.snapshot?.(()=>({in:me.in,me:{name:me.name,r:me.r,c:me.c},x:me.x}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data);
if(window.PEER_OPTS)window.__t={mobs,R,ROOMS,MOBS,ACT,goRoom,leads,leader,alive,mobHp,takeBless,spawn,mobDo,save,maxHp,get tally(){return tally},get W(){return W},me,S,K,NET,G,cast,hurt,heal,JOBS,now,golemHp,shots,fx,fields,dolls,get bot(){return bot},set bot(v){bot=v},get turned(){return turned}};
/* 게임 글자는 fonts/에 있어요. 이름에 드문 글자가 있을 때를 위해, 다 열린 뒤 구글 글꼴 목록을 맨 앞에 넣어요(뒤에 있는 font.css가 먼저 쓰여요) */
addEventListener('load',()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&family=Gowun+Dodum&display=swap';document.head.prepend(l)});
