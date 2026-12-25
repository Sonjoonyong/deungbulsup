/* ===== 메뉴: 쓰는 때에 따라 나눈 탭 넷 =====
   내 정보(내 모습, 스킬, 지금까지 얻은 것), 친구(함께 있는 사람), 도움말(조작법, 상태, 연계), 설정(소리와 화면, 모험을 바꾸는 버튼).
   열려 있어도 게임은 계속돼요. 싸우는 버튼(공격, 스킬, 구르기, 점프)을 누르면 바로 닫히면서 그 동작이 나가요. ← →는 탭, ↑ ↓는 밀어 보기, A와 D로는 걸을 수 있어요.
   설정에 새 버튼을 넣으려면 index.html의 #mbtn 안에 button을 하나 넣고 knob('아이디','이름','켜짐')만 불러요(base.js). 모험을 바꾸는 버튼은 #mrun에 넣어요.
   축복은 GAINS의 갈래마다 한 줄이고, 나머지(짝, 융합, 전설, 금빛, 맹세, 새로 생긴 갈래)는 '기타' 한 줄에 모여요. */
const TABS=['me','pals','help','set'],GAINS=['공격','불꽃','덩굴','생명','바람','직업'];
let tabNow='me',tileNow='s0',helpNow=0,meKey='',palKey='',faceAt=0;try{if(TABS.includes(localStorage.dbs_tab))tabNow=localStorage.dbs_tab}catch{}
const PASSIVE='M12 3l2.200 6.800L21 12l-6.800 2.200L12 21l-2.200-6.800L3 12l6.800-2.200z';

/* ----- 내 정보 ----- */
/* 칸 하나: k=이름표, n=이름, t=작은 글, d=설명, i=그림, c=빛깔, l과 m=단계와 최대, x=덧붙이는 줄들 */
function skillTiles(){
  const j=JOBS[me.r],L=sheetOf(j);return L.map(([t,n,d,u],i)=>{const id=[0,-1,1,2,4][i],v=id>0?me.vr[id]||0:0,q=id>0?infoOf(me.r,id,v):id?{i:PASSIVE}:j.a;
    return{k:'s'+i,n,d,i:q.i,c:'#e6d3a3',t:[t,u].filter(Boolean).join(' · '),x:v>2&&q.from?[`${q.from}에서 진화한 스킬입니다.`]:v?['변형한 스킬입니다.']:[]}})}
const pathTiles=()=>{const L=pathSheet();return Object.keys(me.pw).map((k,i)=>{const q=pwCard(k),[t,n,d,no]=L[i],s=pwPart(k);return{k:'p'+k,n,d,i:q.i,c:q.c,t:t==='길'?'큰 축복':`큰 축복 · ${t}`,l:s==='z'?3:+s[0],m:s==='0'?0:3,x:no?[no]:[]}})};
const relicTiles=()=>Object.keys(me.rel).map(k=>{const q=RELIC[k];return{k:'r'+k,n:q.n,d:q.d,i:q.i,c:q.c,t:q.w?'협동 유물':'개인 유물'}});
const kindOfGain=k=>BLESS[k].j?'직업':GAINS.includes(BLESS[k].g)?BLESS[k].g:'기타';
function blessTiles(){
  const by=new Map([...GAINS,'기타'].map(g=>[g,[]]));for(const[k,l]of Object.entries(me.bl)){const q=BLESS[k];if(!q||!l)continue;const g=kindOfGain(k),m=capOf(k),off=q.j&&q.j!==me.r,z=!off&&kin(k),n=z&&RESO[z]?Math.min(3,kinSum(z)):0;
    by.get(g).push({k:'b'+k,n:q.n,d:linkText(k,l),i:q.i,c:q.g==='맹세'?'#d9a684':hueOf(q),l,m:m>1?m:0,off,t:`${q.g==='융합한'?`융합 · ${q.mix.join(' + ')}`:q.two?`짝 · ${q.two.map(z=>BLESS[z].n).join(' + ')}`:q.g}${m>1?` · ${l}/${m}단계`:''}`,
      x:off?['지금 직업에서는 효과가 없습니다.']:z&&RESO[z]?[n>2?`${z} 공명 발동 중. ${RESO[z]}`:`${z} 공명 ${n}/3. 3이 되면 발동합니다.`]:[]})}
  return[...by].filter(([,L])=>L.length)}
/* 줄: [이름, 칸들, 비었을 때의 한 줄, 공명이 켜졌는지] */
function gainRows(){
  const b=blessTiles(),q=quizFx().map((q,i)=>({k:'q'+i,n:q.n,d:q.d,i:q.i||'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13',c:'#c9d6cf',t:'퀴즈 효과'}));
  return[['스킬',skillTiles()],...(q.length?[['퀴즈',q]]:[]),['큰 축복',pathTiles(),'둘째 지역부터 중간 보스를 처치하면 얻습니다.'],['유물',relicTiles(),'보스를 처치하면 얻습니다.'],
    ...(b.length?b.map(([g,L])=>[g,L,'',RESO[g]&&resoAny(g)]):[['축복',[],'방을 클리어하면 얻습니다.']])]}
const pipsOf=q=>q.m?`<i class="pips">${Array.from({length:q.m},(_,i)=>`<s${i<q.l?' class="on"':''}></s>`).join('')}</i>`:'';
const tileHtml=q=>`<button type="button" class="tile${q.off?' off':''}" data-k="${q.k}" aria-pressed="${q.k===tileNow}" style="--h:${q.c}">${svg(q.i)}<span>${q.n}</span>${pipsOf(q)}</button>`;
function tellTile(q){$('mnote').style.setProperty('--h',q.c);$('mnote').innerHTML=`${svg(q.i)}<h4>${q.n}</h4><small>${q.t}</small><p>${q.d}</p>${(q.x||[]).map(s=>`<p class="more">${s}</p>`).join('')}`;$('mnote').scrollTop=0}
function showMe(){
  const L=gainRows(),all=L.flatMap(r=>r[1]),j=JOBS[me.r],hp=maxHp(me),key=JSON.stringify([me.r,hp,all]);if(key===meKey)return;meKey=key;
  if(!all.some(q=>q.k===tileNow))tileNow='s0';$('myjob').textContent=j.n;$('myrole').textContent=`${TYPES[j.t]} · 체력 ${hp}`;
  const e=$('gain'),y=e.scrollTop;e.innerHTML=L.map(([n,T,no,on])=>`<div class="kind"${n==='유물'?' id="relics"':''}><h4>${n}${on?'<small>공명</small>':''}</h4>${T.length?`<div>${T.map(tileHtml).join('')}</div>`:`<p>${no}</p>`}</div>`).join('');e.scrollTop=y;
  for(const b of e.querySelectorAll('.tile')){const q=all.find(q=>q.k===b.dataset.k);b.onclick=ev=>{tileNow=q.k;for(const z of e.querySelectorAll('.tile'))z.setAttribute('aria-pressed',z===b);tellTile(q);if(ev?.detail)b.blur()}}
  tellTile(all.find(q=>q.k===tileNow))}
/* 서 있는 모습. x를 적지 않으면 다른 화면(지도, 시작)처럼 그 자리에서 바로 그려요 */
function drawFace(c,e,t,lit){const k=Math.min(2,devicePixelRatio||1),w=(c.clientWidth||120)*k,h=(c.clientHeight||120)*k;if(c.width!==Math.ceil(w)||c.height!==Math.ceil(h)){c.width=Math.ceil(w);c.height=Math.ceil(h)}
  const q=c.getContext('2d'),s=Math.min(w/112,h/128);q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.globalCompositeOperation='source-over';q.clearRect(0,0,c.width,c.height);q.setTransform(s,0,0,s,w/2,h-14*s);
  if(lit)shine(q,'#e2b35a',0,-44,62,.34);oval(q,0,1,24,4.5,'#0007');q.lineCap=q.lineJoin='round';hero(q,{r:e.r,c:e.c,hat:e.hat,vx:0,vy:0,f:1,g:true,seed:e.seed||1,walk:0},t)}

/* ----- 친구 ----- */
function linkSay(o){const T=performance.now(),q=T-o.at;if(q>4000)return['연결 끊김',1];if(q>1500)return['응답 대기 중',1];if(o.lob)return['대기방에 있음',0];return[(NET.kind==='code'&&T-(o.p2p??-1e9)>1500?'우회 연결':'연결 양호')+(o.rtt!=null?` · ${Math.round(o.rtt)}ms`:''),0]}
function showPals(){
  const P=[...S.others.values()].filter(o=>o.r&&o.u!==GHOST),out=camp()?[]:missing(),n=P.length+1;$('palNet').textContent=n>1?`${n}명이 함께하는 중${NET.code?` · 방 코드 ${NET.code}`:''}`:NET.msg||'혼자 플레이 중';
  const row=(e,name,say,bad,ver,old,rel)=>({e,name,job:`${JOBS[e.r].n} · ${TYPES[JOBS[e.r].t]}`,say,bad,ver,old,rel}),L=[row(me,me.name,'나',0,`버전 ${PATCH}`,behind(),me.rel),...P.map(o=>{const[s,b]=linkSay(o);return row(o,o.name,s,b,!o.heard?'':(o.pv|0)===MYPATCH?`버전 ${PATCH}`:verSay(o),(o.pv|0)<MYPATCH,o.rel)}),...(bot?[row(bot,bot.name||'연습 친구','연습 친구',0,'',0,{})]:[]),...out.map(z=>({...row(z,z.name||'나그네','자리 비움',1,'',0,Object.fromEntries((z.x?.rel||[]).map(k=>[k,1]))),gone:1}))];
  const key=JSON.stringify(L.map(q=>[q.name,q.job,q.say.replace(/\d+ms/,m=>Math.round(parseInt(m)/20)),q.ver,q.e.c,Object.keys(q.rel||{})]));if(key===palKey)return;palKey=key;
  $('pals').replaceChildren(...L.map(q=>{const d=el('div'),c=document.createElement('canvas'),b=el('div');if(q.gone)d.className='gone';const top=el('div');top.append(el('b',q.name),el('span',q.job));b.append(top);const R=Object.keys(q.rel||{}).filter(k=>RELIC[k]);if(R.length){const r=el('p',R.map(k=>RELIC[k].n).join(', '));b.append(r)}
    const s=el('div');s.className='say';const a=el('span',q.say);if(q.bad)a.className='bad';s.append(a);if(q.ver){const v=el('span',q.old?`${q.ver} · 새로고침 필요`:q.ver);if(q.old)v.className='bad';s.append(v)}b.append(s);d.append(c,b);d.face=()=>drawFace(c,q.e,.5);return d}));
  for(const d of $('pals').children)d.face?.()}

/* ----- 도움말 ----- */
const keysHtml=s=>s.split(' ').map(k=>`<kbd>${k}</kbd>`).join(''),HELPS=[
  ['조작법',()=>touch?[['이동','화면 왼쪽을 누른 채 밀기'],['점프','점프 버튼'],['내려가기','아래로 민 채 점프 버튼'],['공격','공격 버튼 길게 누르기'],['구르기','구르기 버튼. 공격이 닿는 순간 구르면 저스트 회피'],['스킬, 궁극기','오른쪽 원형 버튼'],['지도, 메뉴','오른쪽 위 버튼']]
    :[['이동','← →'],['점프','스페이스'],['내려가기','↓'],['공격','Z','길게 누르면 계속 공격합니다.'],['구르기','Shift','공격이 닿는 순간 구르면 저스트 회피가 됩니다.'],['스킬','X C'],['궁극기','V'],['말하기','1 2 3 4'],['지도','M'],['메뉴','Esc','← →로 탭을 옮깁니다. 공격하면 바로 닫힙니다.']].map(([a,k,d])=>[a,keysHtml(k)+(d?`<span>${d}</span>`:'')])],
  ['상태 효과',()=>STATES.map(q=>[q[0],q[1]])],
  ['연계',()=>[['빛의 표식','스킬을 쓰면 적에게 남습니다. 다른 사람이 그 적 곁에서 스킬을 쓰면 연계가 발동합니다.'],...Object.values(LINKS).map((q,i)=>[['탱커 + 딜러','탱커 + 힐러','딜러 + 힐러','탱커 둘','딜러 둘','힐러 둘'][i],`<b>${q.n}</b> ${q.d}`]),['합동 궁극기','두 사람이 5초 안에 궁극기를 이어 쓰면 적에게 85의 피해를 주고, 아군은 회복과 보호막을 받습니다. 40초마다 발동합니다.']]]];
function showHelp(i=helpNow){helpNow=i;[...$('helpNav').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('how').className=i?'':'keys';$('how').innerHTML=HELPS[i][1]().map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');$('how').scrollTop=0}
$('helpNav').append(...HELPS.map(([n],i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=e=>{showHelp(i);if(e?.detail)b.blur()};return b}));

/* ----- 설정 ----- */
const fullText=()=>knob('full','전체 화면',document.fullscreenElement?'켜짐':'꺼짐');
function showSet(){$('full').hidden=!document.fullscreenEnabled;fullText();$('quit').hidden=$('autoSave').hidden=$('stopB').hidden=camp();anewMenu()}
document.addEventListener('fullscreenchange',fullText);

/* ----- 여닫기 ----- */
function showTab(k=tabNow){
  if(k!==tabNow){tabNow=k;try{localStorage.dbs_tab=k}catch{}}for(const b of $('mtabs').children)b.setAttribute('aria-selected',b.dataset.k===k);for(const z of TABS)$('m_'+z).hidden=z!==k;
  meKey=palKey='';faceAt=0;$('inv').hidden=!(NET.code&&/^http/.test(location.protocol));if(k==='me')showMe();else if(k==='pals')showPals();else if(k==='help')showHelp();else showSet();menuTick()}
const menu=on=>{$('menu').hidden=!on;$('more').setAttribute('aria-expanded',on);$('says').hidden=true;letGo();if(on){showSet();showTab()}};
for(const b of $('mtabs').children)b.onclick=e=>{showTab(b.dataset.k);if(e?.detail)b.blur()};
$('more').onclick=()=>{menu($('menu').hidden);$('more').blur()};$('shut').onclick=()=>menu(false);$('menu').onclick=e=>{if(e.target===$('menu'))menu(false)};
/* 열려 있는 동안만: 새로 얻은 것과 친구 소식을 다시 쓰고, 내 모습을 초당 여덟 장 그려요 */
function menuTick(){if($('menu').hidden||!me.in)return;const t=now();if(tabNow==='me'){showMe();if(t>=faceAt){faceAt=calm?t+9:t+.12;drawFace($('mface'),me,calm?.5:t,1)}}else if(tabNow==='pals'&&t>=faceAt){faceAt=t+.5;showPals()}}
setInterval(menuTick,60);
/* 메뉴가 열려 있을 때의 키. true면 메뉴가 쓴 것이라 캐릭터는 움직이지 않아요 */
function menuKey(e){
  if($('menu').hidden)return false;const c=e.code,L=['ArrowLeft','ArrowRight'].indexOf(c);
  if((c==='Space'||c==='Enter')&&e.target.closest?.('#menu')&&e.target.tagName==='BUTTON')return true; // Tab 키로 고른 버튼은 그대로 눌려요
  if(L>=0){e.preventDefault();if(!e.repeat)showTab(TABS[(TABS.indexOf(tabNow)+(L?1:3))%4]);return true}
  if(c==='ArrowUp'||c==='ArrowDown'){e.preventDefault();const p={me:'gain',pals:'pals',help:'how',set:'m_set'}[tabNow];$(p).scrollTop+=c==='ArrowUp'?-64:64;return true}
  if(MAP[c]==='a'||MAP[c]==='j'||SK[c]||/^Shift/.test(c))menu(false);return false}
addEventListener('keydown',e=>{if(e.code==='Escape'&&me.in)menu($('menu').hidden)});
