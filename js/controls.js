/* ===== 조작 ===== */
const CARD_WAIT=550; // 축복 카드가 뜬 뒤 이만큼(1000분의 1초)은 눌러도 고르지 않아요
/* 이야기 장면이나 시상식이 끝난 뒤 이만큼은 버튼, 카드, 스킬을 받지 않아요. 넘기려고 누르던 손이 밑의 것을 누르지 않게. 이동과 점프는 바로 돼요 */
const SCENE_WAIT=700;let sceneShut=-1e9;const justShut=()=>performance.now()-sceneShut<SCENE_WAIT;
const K={l:0,r:0,j:0,jp:false,d:0,a:0,s:0};document.body.classList.toggle('touch',touch);
const MAP={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowDown:'d',KeyS:'d',ArrowUp:'j',KeyW:'j',Space:'j',KeyZ:'a',KeyJ:'a'},SK={KeyX:1,KeyK:1,KeyC:2,KeyL:2,KeyV:4,Semicolon:4};
/* 아래로 민 채(또는 ↓를 누른 채) 점프: 발판이면 아래로 떨어지고, 땅이면 그냥 뛰어요 */
/* 조이스틱을 아래로(K.s): 숲에서는 점프와 함께 눌러야 발판을 내려가고, 땅이 없는 미니게임(헤엄, 썰매)에서는 그대로 잠수와 숙이기예요 */
let dropAt=-9;const dropping=()=>K.d||K.s&&miniPlay()&&!mini.q.solid||now()<dropAt+.2||(me.slam||0)>now()?1:0,
  onLedge=()=>me.on||miniPlay()&&mini.q.solid&&(mini.q.solid(mini,mini.D)[me.pf]?.[3]??'f')!=='f',hop=()=>{if((K.s||K.d)&&onLedge())dropAt=now();else K.jp=true};
addEventListener('keydown',e=>{if(!me.in||/INPUT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||menuKey(e))return;const k=MAP[e.code];if(k){if(e.target.tagName==='BUTTON')e.target.blur();e.preventDefault();if(k==='j'&&!K.j&&!e.repeat)hop();K[k]=1}
  else if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!e.repeat)roll();
  else if(SK[e.code]&&!e.repeat)use(SK[e.code]);else if(/^Digit[1-5]$/.test(e.code)&&!e.repeat)if(!$('bless').hidden){if(!justShut())takeBless(+e.code[5]-1)}else if(+e.code[5]<5)speak(+e.code[5]-1)});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)K[k]=0});
const letGo=()=>{K.l=K.r=K.j=K.d=K.a=K.s=0};addEventListener('blur',letGo);document.addEventListener('visibilitychange',letGo);
const press=(id,dn,up=()=>{})=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch{}b.classList.add('hold');dn()});for(const w of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(w,()=>{b.classList.remove('hold');up()});b.addEventListener('contextmenu',e=>e.preventDefault())};
for(const[id,k]of[['pJ','j'],['a0','a']])press(id,()=>{if(k==='j')hop();K[k]=1},()=>{K[k]=0});
/* 휴대폰 조이스틱: 왼쪽 아무 데나 누르면 그 자리에 생겨요 */
{const joy=$('joy'),rg=$('ring').style,kn=$('knob').style;let id=null,o={x:0,y:0};
  const at=e=>{const x=$('hud').offsetLeft;return turned?{x:e.clientY-x,y:innerWidth-e.clientX}:{x:e.clientX-x,y:e.clientY}},high=()=>turned?innerWidth:innerHeight;
  const rest=()=>{id=null;K.l=K.r=K.s=0;rg.left='88px';rg.top='calc(100% - 82px)';rg.opacity=.75;kn.transform=''};rest();
  const FAR_THUMB=60; // 손가락이 이보다 멀어지면 조이스틱이 끌려와서, 어디서든 조금만 되돌려도 방향이 바뀌어요
  const move=e=>{if(e.pointerId!==id)return;const p=at(e),m0=Math.hypot(p.x-o.x,p.y-o.y);if(m0>FAR_THUMB){const u=1-FAR_THUMB/m0;o.x+=(p.x-o.x)*u;o.y=Math.min(high()-40,o.y+(p.y-o.y)*u);rg.left=o.x+'px';rg.top=o.y+'px'}
    const dx=p.x-o.x,dy=p.y-o.y,m=Math.hypot(dx,dy),k=m>44?44/m:1;kn.transform=`translate(${dx*k}px,${dy*k}px)`;const steep=dy>20&&dy>Math.abs(dx)*2;K.l=dx<-12&&!steep?1:0;K.r=dx>12&&!steep?1:0;K.s=dy>20&&dy>Math.abs(dx)*.6?1:0};
  joy.addEventListener('pointerdown',e=>{if(id!==null)return;e.preventDefault();id=e.pointerId;try{joy.setPointerCapture(id)}catch{}const p=at(e);o={x:Math.max(66,p.x),y:Math.min(high()-66,p.y)};rg.left=o.x+'px';rg.top=o.y+'px';rg.opacity=1;move(e)});
  joy.addEventListener('pointermove',move);for(const w of['pointerup','pointercancel','lostpointercapture'])joy.addEventListener(w,e=>{if(e.pointerId===id)rest()});joy.addEventListener('contextmenu',e=>e.preventDefault())}
/* 진동: 맞을 때, 쓰러질 때, 궁극기를 쓸 때. 되는 휴대폰에서만 (아이폰은 안 돼요) */
let buzzOn=true;try{buzzOn=localStorage.dbs_buzz!=='0'}catch{}
const canBuzz=touch&&typeof navigator.vibrate==='function',buzz=p=>{if(canBuzz&&buzzOn)try{navigator.vibrate(p)}catch{}};
let sting={at:0,down:false};function buzzTick(){const n=now(),d=!!me.down;if(d&&!sting.down)buzz([40,50,90]);else if(!d&&me.hurtT>n-.1&&n-sting.at>.4){sting.at=n;buzz(18)}sting.down=d}
/* 쿨타임이 끝나기 직전(0.35초)에 누른 스킬은 끝나는 순간 나가요 */
const EARLY=.35;let early=0;
const use=i=>{if(miniPlay()||justShut())return;clearTimeout(early);const left=i<4?me.cd[i]-now():0;if(!me.down&&left>0&&left<EARLY){early=setTimeout(()=>{if(me.in&&!me.down&&$('bless').hidden)cast(me,i)},left*1000+8);return}
  if(!me.down&&!cast(me,i)){sfx('nope');toast(i===4?`궁극기 게이지 ${Math.floor(me.ult||0)}%`:`${infoOf(me.r,i,me.vr[i]).n} 쿨타임 ${Math.ceil(me.cd[i]-now())}초`)}else if(i===4&&!me.down)buzz([20,30,60])};
press('a1',()=>use(1));press('a2',()=>use(2));press('a3',roll);press('a4',()=>use(4));
function speak(i){S.say=[i,(S.say?.[1]||0)+1];me.saying=[SAYS[i],now()+2.6];me.acted=1;chime(i);$('says').hidden=true;relSay(i)}
SAYS.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.textContent=touch?s:`${i+1} ${s}`;b.onclick=()=>{speak(i);b.blur()};$('says').append(b)});
$('talk').onclick=()=>{$('says').hidden=!$('says').hidden;$('talk').blur()};
$('inv').onclick=async()=>{const url=location.href.split('#')[0]+'#'+NET.code;$('inv').blur();
  if(touch&&navigator.share)try{await navigator.share({title:'등불숲',text:'숲에서 만나자! 링크를 누르면 바로 들어올 수 있어',url});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(url);toast('초대 링크 복사 완료! 친구에게 보내 주세요')}catch{toast(url)}};
knob('mute','소리',muted?'꺼짐':'켜짐');
$('mute').onclick=()=>{setMute(!muted);$('mute').blur()};
/* 메뉴의 버튼들. 메뉴 자체는 menu.js에 있어요 */
const dl=L=>L.map(([a,b,c,d])=>`<dt>${a}</dt><dd>${b?`<b>${b}</b> `:''}${c}${d?`<u>${d}</u>`:''}</dd>`).join('');
const sheetOf=j=>[['기본 공격',j.a.n,j.a.d],['패시브',j.p.n,j.p.d],...j.s.map((s,i)=>{const q=j===JOBS[me.r]&&formOf(me.r,i+1,me.vr[i+1])||s,k=j===JOBS[me.r]&&me.vr[i+1]===0?.8:1;return['스킬 '+(i+1),q.n,q.d,`쿨타임 ${+(q.cd*k).toFixed(1)}초`]}),['궁극기',...(q=>[q.n,q.d])(j===JOBS[me.r]?infoOf(me.r,4,me.vr[4]):j.u),'게이지 100%']];
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else wide(true);$('full').blur()};
$('swap').onclick=()=>{menu(false);me.maxWas=maxHp(me);me.in=false;me.out=true;me.acted=1;letGo();tasks.length=shots.length=fx.length=fields.length=0;me.an=null;bot=null;$('hud').hidden=true;$('bless').hidden=true;$('start').hidden=false;if(NET.code)$('code').value=NET.code;size();pick();contButtons()};
/* 화면을 돌려 그릴 때는 브라우저가 엉뚱한 쪽으로 밀어서, 밀 수 있는 곳을 찾아 직접 밀어요 */
{let y0=null,s0=0,el=null;const st=$('stage');st.addEventListener('pointerdown',e=>{if(!turned)return;for(el=e.target;el&&el!==st;el=el.parentElement)if(el.scrollHeight>el.clientHeight+1&&getComputedStyle(el).overflowY==='auto'){y0=innerWidth-e.clientX;s0=el.scrollTop;return}el=null});st.addEventListener('pointermove',e=>{if(el&&y0!==null)el.scrollTop=s0-(innerWidth-e.clientX-y0)});for(const w of['pointerup','pointercancel'])st.addEventListener(w,()=>{y0=el=null})}
/* 공격 버튼을 연달아 누르던 손가락이 막 뜬 카드를 잘못 고르지 않게, 카드가 바뀐 직후의 누르기는 넘겨요 */
{let at=-1e9;const box=$('bless'),c=$('cards'),up=()=>{at=performance.now();c.classList.remove('ready');clearTimeout(up.t);up.t=setTimeout(()=>c.classList.add('ready'),Math.max(CARD_WAIT,sceneShut+SCENE_WAIT-at))};new MutationObserver(up).observe(c,{childList:true});new MutationObserver(()=>{if(!box.hidden)up()}).observe(box,{attributes:true,attributeFilter:['hidden']});
  c.addEventListener('click',e=>{if(touch&&performance.now()-at<CARD_WAIT){e.stopPropagation();e.preventDefault()}},true);
  const st=$('stage');let on=false;new MutationObserver(()=>{const v=st.classList.contains('telling');if(on&&!v){sceneShut=performance.now();up()}on=v}).observe(st,{attributes:true,attributeFilter:['class']});
  $('hud').addEventListener('click',e=>{if(e.isTrusted&&justShut()){e.stopPropagation();e.preventDefault()}},true)}
let tt=0;function toast(s){if(LOB.on){lobNote(s);return}const e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2600)}
function wide(ask){ // 휴대폰: 전체 화면 + 가로 고정. 안 되는 휴대폰은 size()가 화면을 돌려 그려요
  if(!touch&&!ask)return;try{document.documentElement.requestFullscreen?.({navigationUI:'hide'})?.then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{})}catch{}
  setTimeout(()=>{if(turned)toast('휴대폰을 가로로 돌려 주세요')},900)}
/* 휴대폰 화면이 저절로 꺼지면 친구와 연결이 끊겨요. 게임을 하는 동안은 켜 둬요 */
let awake=null;async function stayAwake(){if(!touch||!me.in&&!LOB.on||document.hidden||awake)return;try{awake=await navigator.wakeLock?.request('screen')||null;awake?.addEventListener('release',()=>{awake=null})}catch{}}
document.addEventListener('visibilitychange',stayAwake);addEventListener('pointerup',stayAwake);
/* 글자판이 닫힌 뒤 화면이 밀려 있지 않게 되돌려요(아이폰) */
for(const id of['name','code'])$(id).addEventListener('blur',()=>setTimeout(()=>scrollTo(0,0),60));
/* 이름을 쓰고 글자판의 완료를 누르면 글자판만 닫아요. 직업을 고르기 전에 게임이 시작되지 않게 */
$('name').addEventListener('keydown',e=>{if(touch&&e.key==='Enter'&&!e.isComposing){e.preventDefault();e.target.blur()}});
/* 버튼 크기: 손이 크거나 자주 빗나가면 크게 */
let big=false;try{big=localStorage.dbs_big==='1'}catch{}
const bigButtons=()=>{document.body.classList.toggle('big',big);knob('bigB','버튼 크기',big?'크게':'기본')};
$('bigB').hidden=!touch;$('bigB').onclick=()=>{big=!big;try{localStorage.dbs_big=big?'1':'0'}catch{}bigButtons();$('bigB').blur()};bigButtons();
const buzzText=()=>{knob('buzzB','진동',buzzOn?'켜짐':'꺼짐')};
$('buzzB').hidden=!canBuzz;$('buzzB').onclick=()=>{buzzOn=!buzzOn;try{localStorage.dbs_buzz=buzzOn?'1':'0'}catch{}buzzText();buzz(30);$('buzzB').blur()};buzzText();

/* 좁은 화면이면 위쪽 안내를 짧게 써요 */
const slimNow=()=>vw*sc<660;
/* 화면 밖을 가리키는 화살표의 자리. 낮은 터치 화면에서는 버튼과 조이스틱에 가리지 않게 위쪽 빈 곳에 둬요 */
let guideBox=null,guideT=0;
function hudBox(){
  if(now()>guideT){guideT=now()+1;const h=$('hud'),p=$('party'),w=$('who');guideBox=[h.offsetLeft+p.offsetLeft+p.offsetWidth+26,h.offsetLeft+w.offsetLeft+w.offsetWidth-28,h.offsetTop+w.offsetTop+w.offsetHeight+20]}return guideBox}
const lowTouch=()=>touch&&vh*sc<=480,yOf=px=>{const m=g.getTransform();return(px*dpr-m.f)/m.d}; // 화면 위에서 px만큼 내려온 곳의 숲 좌표
const guideAt=(s,L)=>lowTouch()?[L+hudBox()[s>0?1:0]/sc,yOf(hudBox()[2])]:[s>0?L+vw-46:L+46,me.y-90];
/* 문 이름이 위쪽 버튼 뒤로 숨지 않는 가장 높은 자리 */
const underTop=()=>lowTouch()?yOf(hudBox()[2]-2):-1e9;
