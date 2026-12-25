/* ===== 유물: 보스를 이길 때마다 각자 하나씩 고르는 물건 =====
   축복은 숫자를 올리고, 유물은 노는 법을 바꿔요. 그냥 튼튼해지는 것은 넣지 않아요. 자리, 때, 친구를 잘 써야 힘이 나요.
   가진 것은 me.rel={이름:1}. 몇 개를 더 고를지는 깬 방 수로 셈해서(relicDue) 늦게 온 사람도 빠지지 않아요. 마지막 보스 뒤에는 없어요.
   n=이름, w=1이면 함께 쓰는 것, c=빛깔, d=설명, i=그림. 숫자는 REL에서 바꿔요.
   멀티: 가진 것은 rl(번호 목록), 일어난 일은 rx([순번, 이름 번호, ...])로 알려요. 받은 쪽이 자기 몸에만 적용해요. */
const REL={
  thread:{n:12,far:420,gap:70},heart:{r:300,take:.35,cost:.5,ult:.15,least:6},step:{up:880,sh:15,dmg:1.35,s:3},hand:{k:3,s:6},wisp:{n:14,r:92,cut:.45},baton:{s:4,cd:9},horn:{cd:12,r:520,s:4,heal:15,sh:25,ult:10},
  wick:{ult:10,cd:4},bell:{cd:10},fruit:{per:3,heal:8,ult:4,s:14},giant:{k:.65,r:170,size:1.32},
  alone:{r:320,dmg:1.3},cinder:{n:9,s:2.6,w:70},mirror:{n:55,r:190,sh:20,R:260},boots:{from:760,r:135},breath:{s:1.5,k:4},pet:{n:20,cd:1.8,bring:14,heal:12},blade:{n:26,cd:1},dusk:{dmg:1.3}};
const RELIC={
  thread:{n:'이어진 실',w:1,c:'#97fadf',d:'가장 가까운 아군과 빛의 실로 이어집니다. 실에 닿은 적은 0.5초마다 12의 피해를 받습니다. 적을 사이에 두고 서 보세요.',i:'M5 5a2 2 0 1 0 .1 0M19 15a2 2 0 1 0 .1 0M6.500 7.500c5 0 1 8 6 8 2 0 3 1 4.500 1.500M9 18l1 2M14 9l2-1'},
  heart:{n:'대신 뛰는 심장',w:1,c:'#d9c2ff',d:'가까운 아군이 받는 피해의 35%를 내가 대신 받습니다. 나는 그 절반만 피해를 입고, 대신 받을 때마다 궁극기 게이지가 찹니다.',i:'M12 20C5 15 3 11 4 8c1-3 5-4 8 0 3-4 7-3 8 0 1 3-1 7-8 12M12 8v5l3 2'},
  step:{n:'디딤돌 모자',w:1,c:'#ffd569',d:'아군의 머리를 밟고 높이 뛸 수 있습니다. 뛴 뒤 3초 동안 내 피해가 35% 증가하고, 밟힌 아군은 15의 보호막을 얻습니다.',i:'M3 18h18M6 18c0-5 2-8 6-8s6 3 6 8M12 7V2M9 4l3-2 3 2'},
  hand:{n:'맞잡은 손',w:1,c:'#ffe2a0',d:'쓰러진 아군을 3배 빨리 부활시킵니다. 부활시키면 둘 다 6초 동안 공격력이 30%, 이동 속도가 20% 증가합니다.',i:'M3 9l5-3 4 3 4-3 5 3M3 9v6l5 1M21 9v6l-5 1M8 16l3 3c1 1 2 0 2-1l3-2M12 9l-3 4c1 1 3 1 4-1'},
  wisp:{n:'도깨비불 심지',w:1,c:'#7fdcff',d:'쓰러져도 불씨가 되어 뛰어다닙니다. 주변 적에게 0.5초마다 14의 피해를 주고, 그동안 부활이 빨라집니다. 전멸하면 효과가 없습니다.',i:'M12 21c-4 0-6-3-5-6 1-4 4-5 4-11 4 2 7 7 6 12-1 3-2 5-5 5M4 6l1 2M20 5l-1 3M3 13h1'},
  baton:{n:'이어달리기 끈',w:1,c:'#ffc270',d:'달리다가 아군을 스치면 둘 다 4초 동안 공격력이 30%, 이동 속도가 20% 증가합니다. 9초마다 발동합니다.',i:'M4 17c5-1 4-9 9-9 4 0 4 5 1 5-4 0-2-8 6-9M4 17l-1 3M4 17l3 2M2 8h5M3 12h3'},
  horn:{n:'외치는 나팔',w:1,c:'#9fe8ff',d:'말하기에 효과가 생깁니다. 여기야!는 공격력, 고마워!는 회복, 살려 줘!는 보호막, 궁극기 쓴다!는 게이지를 주변에 줍니다. 12초마다 발동합니다.',i:'M3 10v4l4 1 9 5V4L7 9zM7 15l1 5h3l-1-4M19 9a4 4 0 0 1 0 6'},
  needle:{n:'엮는 바늘',w:1,c:'#d0acff',d:'내가 연계를 발동하면 그 적에게 내 표식이 바로 다시 남고, 다음 연계까지의 대기 시간이 절반이 됩니다. 연계를 주고받아 보세요.',i:'M20 4L9 15M20 4c1 2 0 4-2 4s-3-2-2-4 3-1 4 0M9 15c-3 3-6 1-5-1s4-1 4 2-3 5-5 4'},
  wick:{n:'옮겨붙는 심지',w:1,c:'#ffd569',d:'내가 궁극기를 쓰면 같은 방의 모든 아군의 궁극기 게이지가 10 찹니다. 순서를 맞추면 합동 궁극기로 이어집니다.',i:'M7 21v-7h3v7M14 21v-7h3v7M8.500 11c-2-1-1-4 0-5 1 1 2 4 0 5M15.500 11c-2-1-1-4 0-5 1 1 2 4 0 5M5 21h14M10.500 5c1-2 2-2 3 0'},
  bell:{n:'답하는 종',w:1,c:'#c3dcd6',d:'다른 아군이 궁극기를 쓰면 내 스킬 쿨타임이 모두 초기화됩니다. 10초마다 발동합니다. 궁극기를 쓸 때 서로 알려 주세요.',i:'M6 16c1-2 1-4 1-6a5 5 0 0 1 10 0c0 2 0 4 1 6zM10 19a2 2 0 0 0 4 0M12 5V3M3 7l2 1M21 7l-2 1'},
  fruit:{n:'빛 열매 가지',w:1,c:'#b9f29a',d:'내가 싸운 적이 셋 쓰러질 때마다 열매가 떨어집니다. 누구든 주우면 체력 8, 궁극기 게이지 4를 얻습니다. 14초 뒤에 사라집니다.',i:'M4 5c6 0 10 2 13 6M12 7l1-4M15 14a3.500 3.500 0 1 0 .1 0M8 11a3 3 0 1 0 .1 0M8 11V7M15.500 14l-1-5'},
  giant:{n:'거인의 씨앗',w:1,c:'#8fdf9b',d:'몸이 커집니다. 내 등 바로 뒤에 숨은 아군은 받는 피해가 35% 감소합니다. 앞에서 공격을 막아 주세요.',i:'M12 21V10M12 14c-5 0-7-3-7-8 5 0 7 3 7 8M12 11c0-5 2-8 7-8 0 5-2 8-7 8M7 21h10'},
  alone:{n:'홀로 가는 등불',c:'#9fc2ff',d:'가까이에 아군이 없으면 내 피해가 30% 증가합니다. 흩어져서 싸울 때 유리합니다.',i:'M9 9h6v7H9zM10 9V7h4v2M12 7V4M10 16v2h4v-2M4 20h16M4 12h2M18 12h2'},
  cinder:{n:'불길 발자국',c:'#ffc46b',d:'구르면 지나간 자리에 2.6초 동안 불길이 남아 적에게 0.5초마다 9의 피해를 줍니다. 두 줄까지 남습니다.',i:'M3 20h18M6 17c-2-1-1-4 0-6 1 2 3 5 0 6M12 17c-3-1-2-6 0-9 2 3 4 8 0 9M18 17c-2-1-1-4 0-6 1 2 3 5 0 6'},
  mirror:{n:'깨지는 거울',c:'#c9f4ff',d:'저스트 회피에 성공하면 거울이 깨져 주변 적에게 55의 피해를 줍니다. 나와 주변 아군은 20의 보호막을 얻습니다.',i:'M12 3a6 7 0 1 0 .1 0M12 17v5M9 22h6M12 5l-2 5 4 2-3 4M8 8l2 2'},
  boots:{n:'떨어지는 별 신발',c:'#ffe98a',d:'높은 곳에서 떨어져 착지하면 주변 적에게 피해를 줍니다. 높을수록 피해가 커지며, 발판에서 뛰면 50 정도입니다.',i:'M7 3h5v9l7 3v3H7zM3 21h18M16 4l1 3M20 6l-1 3'},
  breath:{n:'참은 숨',c:'#e6ddff',d:'1.5초 동안 공격하지 않으면 다음 기본 공격의 피해가 4배가 됩니다. 피하면서 결정적인 한 방을 노리세요.',i:'M5 9h9a2.500 2.500 0 1 0-2.500-2.500M4 13h14a3 3 0 1 1-3 3M7 17h4'},
  pet:{n:'주머니 속 통통이',c:'#8fe6bd',d:'작은 통통이가 따라다니며 적을 들이받아 20의 피해를 줍니다. 14초마다 다친 아군에게 약초를 물어다 줘 12 회복시킵니다.',i:'M4 18c-1-7 3-11 8-11s9 4 8 11c-4 2-12 2-16 0M9 13v1M15 13v1M12 7c0-2 1-4 3-4M10 16h4'},
  blade:{n:'바람 칼집',c:'#7fdcff',d:'공중에서 기본 공격을 하면 빛의 칼날이 앞으로 날아가 닿는 적마다 26의 피해를 줍니다. 1초마다 발동합니다.',i:'M3 14C8 4 16 3 21 8c-5-2-10 0-13 7M3 14l5 1M5 19h6M14 17h5M12 21h4'},
  dusk:{n:'그림자 단추',c:'#c7a6ff',d:'적의 등 뒤에서 공격하면 피해가 30% 증가합니다. 누군가 앞에서 시선을 끌어 주면 더 쉽습니다.',i:'M12 4a8 8 0 1 0 .1 0M9 9h.1M15 9h.1M9 15h.1M15 15h.1M12 4v16'}};
const REL_KEYS=Object.keys(RELIC);
me.rel={};me.relOffer=null;S.rx=[];S.rxN=0;SLOW.push('rl','rx');
const rel=(e,k)=>e.rel?.[k]?1:0; // 연습 친구는 유물이 없어요
/* 더 고를 유물 수: 이긴 보스 수에서 가진 수를 빼요. 마지막 보스는 빼고 셈해요 */
function relicDue(){if(camp()||!me.in||!(R.seed>0))return 0;const won=Math.min(Math.floor((R.clear&&R.k!=='halt'?R.d:R.d-1)/PER),lastOf()/PER-1);return Math.max(0,Math.min(won,REL_KEYS.length)-Object.keys(me.rel).length)}
/* 보기 셋은 판, 차례, 직업, 색으로 정해져서 창을 닫았다 열어도 같아요. 함께 쓰는 것과 혼자 쓰는 것이 적어도 하나씩 들어가요 */
function relicOffer(){const n=Object.keys(me.rel).length;if(me.relOffer?.n===n&&me.relOffer.s===R.seed)return me.relOffer.L;
  const r=rngOf(R.seed*31+n*7919+Object.keys(JOBS).indexOf(me.r)*104729+(me.c|0)*1299709),pool=REL_KEYS.filter(k=>!me.rel[k]),L=[],take=P=>{if(P.length)L.push(...pool.splice(pool.indexOf(P[r()*P.length|0]),1))};
  take(pool.filter(k=>RELIC[k].w));take(pool.filter(k=>!RELIC[k].w));take(pool);me.relOffer={n,s:R.seed,L};return L}
function showRelics(){const L=relicOffer(),n=Object.keys(me.rel).length+1,pals=k=>allies().filter(e=>rel(e,k)).map(e=>e.name);
  $('blessN').textContent=`${MOBS[bossOf(n*PER)].n}의 유물`;$('blessL').textContent='하나를 선택하세요. 이번 모험이 끝날 때까지 유지됩니다';
  $('cards').replaceChildren(...L.map((k,i)=>{const q=RELIC[k],P=pals(k),b=document.createElement('button');b.type='button';b.style.setProperty('--h',q.c);b.className='relic';
    b.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>${q.w?'협동 유물':'개인 유물'}</i><span>${q.d}</span>${P.length?`<em></em>`:''}${touch?'':`<kbd>${i+1}</kbd>`}`;if(P.length)b.querySelector('em').textContent=`${P[0]}님${P.length>1?` 외 ${P.length-1}명`:'도'} 보유 중`;b.onclick=()=>takeBless(i);return b}));
  $('bless').hidden=false}
function takeRelic(i){const k=relicOffer()[i];if(!k)return;me.rel[k]=1;me.relOffer=null;me.acted=1;const q=RELIC[k];toast(`유물 획득: ${q.n}`);
  [0,2,4].forEach((n,i)=>soon(i*.09,()=>chime(n,.9)));ring(me.x,me.y-36,220,q.c,.8,9);burst(me.x,me.y-40,q.c,26);askBless()}
function clearRelics(){me.rel={};me.relOffer=null;S.rx=[];Object.assign(me,{stompT:0,breathT:0,restT:0,batonT:0,hornT:0,bellT:0,bladeT:0,bootT:0,wickT:0,fruitN:0});relLeft.cinder.length=relLeft.fruit.length=0;pets.clear()}
/* 저장(base.js의 keepRun): 이름 목록 하나. 옛 저장처럼 없으면 relicDue가 밀린 만큼 다시 고르게 해 줘요 */
const cleanRelics=q=>[...new Set((Array.isArray(q)?q:[]).filter(k=>Object.hasOwn(RELIC,k)))];
keepRun('rel',{get:()=>Object.keys(me.rel),set:v=>{me.rel=Object.fromEntries(v.map(k=>[k,1]));me.relOffer=null},clean:cleanRelics});
/* 유물이 쌓인 만큼 보스와 우두머리가 단단해져요. 잘 쓰면 앞서고, 그냥 들고만 있으면 전과 같아요. 실제로 고른 것이 아니라 방 번호로 정해서 모두에게 같아요 */
function relicHeft(q){return MOBS[q.k].boss||q.chief?1+.02*(partOf(R.d)-1):1}
/* 시험용: d번째 방까지 깬 것처럼 아무거나 골라요 */
function relicTo(){for(let i=0;i<30&&relicDue();i++)takeRelic(Math.random()*3|0)}

/* ----- 알리기 ----- */
const relicNews=()=>({rl:me.in&&!camp()?Object.keys(me.rel).map(k=>REL_KEYS.indexOf(k)):undefined,rx:S.rx.length?S.rx:undefined});
const tellRel=(k,...a)=>{S.rx=[...S.rx,[++S.rxN,REL_KEYS.indexOf(k),...a]].slice(-8);me.acted=1};
const relShield=(e,n,s=6)=>{e.sh=Math.max(e.shT>now()?e.sh:0,n);e.shT=now()+s},relCheer=(e,s,c)=>{e.cheer=Math.max(e.cheer||0,now()+s);ring(e.x,e.y-36,70,c,.4,5)};
/* 한 아군에게: 연습 친구면 바로, 친구면 알려서 그쪽 화면에서 */
const relGive=(k,o,...a)=>{if(o===bot)relGot[k](bot,...a);else tellRel(k,o.u,...a)};
/* 받은 사람의 몸에 일어나는 일 */
const relGot={
  heart(e,n){n=Math.round(n*REL.heart.cost);charge(e,n*REL.heart.ult*2);if(n<1||e.down)return;e.hp=Math.max(1,e.hp-n);pop(e.x,e.y-158,'대신 '+n,'#d9c2ff');burst(e.x,e.y-40,'#d9c2ff',5)},
  step(e){if(now()-(e.trodT||-9)<3)return;e.trodT=now();relShield(e,REL.step.sh);pop(e.x,e.y-158,'디딤돌','#ffd569')},
  hand(e){relCheer(e,REL.hand.s,'#ffe2a0')},baton(e){relCheer(e,REL.baton.s,'#ffc270');pop(e.x,e.y-158,'이어달리기','#ffc270')},
  pet(e){heal(e,REL.pet.heal)}};
/* 여럿에게 한꺼번에 일어나는 일. mine=내가 일으킨 것 */
const relAll={
  horn(o,i,x,y){const Q=REL.horn,c=['#ffd569','#b9f29a','#7fdcff','#9fe8ff'][i];for(let j=0;j<2;j++)soon(j*.12,()=>ring(x,y-36,Q.r*(.6+.4*j),c,.6,7));sfx('link'+[0,5,1,2][i],.6);
    near(x,y,Q.r,e=>{if(i===0)relCheer(e,Q.s,c);if(i===1)heal(e,Q.heal);if(i===2)relShield(e,Q.sh);if(i===3)charge(e,Q.ult)})},
  wick(o){for(const e of mineL())if(e!==o&&!(now()<(e.wickT||0))){e.wickT=now()+REL.wick.cd;charge(e,REL.wick.ult);fx.push({k:'vine',e:o,z:e,d:.6,t0:now()});pop(e.x,e.y-158,'게이지 +'+REL.wick.ult,'#ffd569')}},
  mirror(o,x,y){ring(x,y-36,REL.mirror.r,'#c9f4ff',.45,9);for(let i=0;i<10;i++)burst(x+Math.cos(i)*60,y-36+Math.sin(i)*46,'#c9f4ff',2);near(x,y,REL.mirror.R,e=>relShield(e,REL.mirror.sh))},
  boots(o,x,n){const y=floorAt(x,o.y-24);crackAt(x,y,REL.boots.r,.5);burst(x,y-6,'#ffe98a',12);if(Math.abs(me.x-x)<400)quake=Math.max(quake,.08+n/500)},
  cinder(o,a,b,y=0){const on=spanAt((a+b)/2,y),L=relLeft.cinder,m=L.filter(q=>q.u===o.u);if(m.length>1)L.splice(L.indexOf(m[0]),1);a=[Math.min(a,b)-20,Math.max(a,b)+20];if(on)a=[Math.max(a[0],on[0]),Math.min(a[1],on[1])];L.push({u:o.u,own:o===me,a:a[0],b:a[1],y,on,till:now()+REL.cinder.s,t0:now(),tick:now()+.1,ep:R.ep})},
  fruit(o,x){if(relLeft.fruit.length<9)relLeft.fruit.push({x,t0:now(),ep:R.ep})},
  needle(o,...L){for(const id of L){const q=alive().find(q=>q.id===id);if(q&&q.linkAt)q.linkAt-=(3.4+.8*more())/2}}};
const relShout=(k,...a)=>{relAll[k](me,...a);tellRel(k,...a)};
const relLeft={cinder:[],fruit:[]},pets=new Map(); // 땅에 남은 것, 통통이(주인 이름표마다 하나)
function hearRelic(o,p){
  const was=o.rel,L=Array.isArray(p.rl)?p.rl.filter(i=>REL_KEYS[i]).slice(0,REL_KEYS.length):[];o.rel=Object.fromEntries(L.map(i=>[REL_KEYS[i],1]));
  if(was&&o.heard&&me.in&&!camp()&&R.clear&&o.ep===R.ep){const k=Object.keys(o.rel).find(k=>!was[k]);if(k&&L.length===Object.keys(was).length+1)toast(`${o.name}님의 유물: ${RELIC[k].n}`)}
  if(!Array.isArray(p.rx))return;let top=o.rxN??-1;
  for(const s of p.rx.slice(-8)){if(!Array.isArray(s)||!(s[0]>top))continue;top=num(s[0],0,1e9);const k=REL_KEYS[s[1]];if(!o.heard||!k||o.ep!==R.ep||camp()||!me.in)continue;
    const n=i=>num(s[i],0,W);
    if(relGot[k]){if(s[2]===uid)relGot[k](me,num(s[3],0,200))}
    else if(k==='horn')relAll.horn(o,num(s[2],0,3)|0,n(3),num(s[4],-3000,200));
    else if(k==='mirror')relAll.mirror(o,n(2),num(s[3],-3000,200));
    else if(k==='cinder')relAll.cinder(o,n(2),n(3),num(s[4],-3000,200,0));
    else if(k==='needle')relAll.needle(o,...s.slice(2,5));
    else if(relAll[k])relAll[k](o,n(2),n(3))}
  o.rxN=top}

/* ----- 싸움에 끼어드는 곳: 기존 코드가 불러요 ----- */
const relPal=(e,r)=>fighters().filter(o=>o!==e&&!o.down&&Math.hypot(o.x-e.x,o.y-e.y)<r);
/* wound: 내가 때릴 때 피해에 곱하는 수 */
function relHit(e,m,ult,from){if(e!==me||camp())return 1;const t=now();let k=1;
  if((me.stompT||0)>t)k*=REL.step.dmg;if(me.rel.alone&&!relPal(me,REL.alone.r).length)k*=REL.alone.dmg;
  if(me.rel.dusk&&'by'in m&&m!==G&&(from-m.x)*m.f<-m.w*.3)k*=REL.dusk.dmg;
  if(!ult&&(me.breathT||0)>t){me.breathT=0;k*=REL.breath.k*(me.breathK||1);ring(m.x,(m.y??ground(m.x))-(m.h||90)/2,90,'#e6ddff',.35,8);chime(5,.8)}return k}
/* hurt: 내가 맞을 때. 나눠 받거나 등 뒤에 숨은 몫을 뺀 피해를 돌려줘요 */
function relTake(e,n,drip){if(camp())return n;
  if(fighters().some(o=>o!==e&&!o.down&&rel(o,'giant')&&(e.x-o.x)*o.f<0&&Math.abs(e.x-o.x)<REL.giant.r&&Math.abs(e.y-o.y)<130))n*=REL.giant.k;
  if(!drip&&n>=REL.heart.least){const Q=REL.heart,o=fighters().find(o=>o!==e&&!o.down&&rel(o,'heart')&&o.hp>maxHp(o)*.3&&Math.hypot(o.x-e.x,o.y-e.y)<Q.r);if(o){const v=n*Q.take;n-=v;fx.push({k:'vine',e:o,z:e,d:.5,t0:now()});if(o===me)relGot.heart(me,v);else tellRel('heart',o.u,Math.round(v))}}
  return n}
/* perform: 누가 무엇을 쓸 때마다, 모두의 화면에서 */
function relUse(e,id,own){if(camp())return;const t=now();
  if(id===4&&e!==me&&me.rel.bell&&me.in&&!me.down&&t>(me.bellT||0)&&[1,2].some(i=>me.cd[i]>t)){me.bellT=t+REL.bell.cd;me.cd[1]=me.cd[2]=0;me.twice=0;pop(me.x,me.y-176,'종의 응답!','#c3dcd6',1);chime(4);soon(.1,()=>chime(2))}
  if(id===0&&rel(e,'blade')&&!e.g&&t>(e.bladeT||0)){e.bladeT=t+REL.blade.cd;after(e,.08,()=>shoot(e,e.f,{k:'windblade',vx:e.f*760,r:26,own,n:REL.blade.n,life:.62,pierce:1}))}
  if(e!==me)return;if(id===4&&me.rel.wick)relShout('wick');
  if(id===0&&me.rel.breath&&t-(me.restT||t)>REL.breath.s){me.breathT=t+1.2;const C=JOBS[me.r].a.c;me.breathK=C.reduce((a,q)=>a+q[0],0)/C.length/chainOf(me.r,me.an?.s)[0]} // 쉬었다 치면 연속기의 첫 번이라서, 평균 한 방의 4배가 되게 맞춰요
  if(id<3||id===4)me.restT=t}
/* 구를 때와 딱 맞게 피했을 때 */
function relRoll(){if(!me.rel.cinder||camp())return;const a=me.x;soon(ROLL.d,()=>{if(!camp()&&!me.down)relShout('cinder',Math.round(a),Math.round(me.x),Math.round(floorAt((a+me.x)/2,me.y)))})}
function relJust(){if(!me.rel.mirror||camp())return;const Q=REL.mirror;relShout('mirror',Math.round(me.x),Math.round(me.y));for(const q of alive())if(Math.hypot(q.x-me.x,q.y-q.h/2-me.y+36)<Q.r+q.w)harm(q,Q.n,'#c9f4ff')}
/* step의 끝: 아군을 밟고 뛰기, 높은 곳에서 내려앉기 */
function relMove(e,oy,fell,wasG,k){if(e!==me||camp()||me.down)return;const t=now();
  if(me.rel.step&&!e.g&&fell>240&&!k.d){const o=allies().find(o=>!o.down&&Math.abs(o.x-e.x)<32&&oy<=o.y-58&&e.y>=o.y-66&&!(t-(o.trodAt||-9)<1.2));
    if(o){o.trodAt=t;e.vy=-REL.step.up;e.hop=0;e.dj=0;me.stompT=t+REL.step.s;relGive('step',o);burst(e.x,e.y,'#ffd569',10);sfx('dew');chime(3,.7)}}
  if(me.rel.boots&&e.g&&!wasG&&fell>REL.boots.from*(omen('wind')?1.14:1)&&t>(me.bootT||0)){me.bootT=t+.8;const n=Math.round((fell-700)/6),y=e.y;relShout('boots',Math.round(e.x),n);sfx('boom',.35);for(const q of alive())if(Math.abs(q.x-e.x)<REL.boots.r+q.w&&atFloor(q,e.x,y,150))harm(q,n,'#ffe98a')}}
/* 일으키는 빠르기와, 일으킨 뒤 */
const relLift=e=>fighters().some(o=>o!==e&&!o.down&&rel(o,'hand')&&Math.hypot(o.x-e.x,o.y-e.y)<110)?REL.hand.k:1;
function relSaved(a,by){if(!rel(by,'hand'))return;for(const e of[a,by])if(e===me||e===bot)relGot.hand(e)} // 두 사람의 화면에서 각자
/* 말하기 */
function relSay(i){const t=now();if(!me.rel.horn||camp()||me.down||t<(me.hornT||0))return;me.hornT=t+REL.horn.cd;relShout('horn',i,Math.round(me.x),Math.round(me.y))}
/* 연계를 내가 터뜨린 뒤 */
function relLink(L,e){if(e!==me||!me.rel.needle)return;soon(.3,()=>{const Q=L.filter(q=>!q.dead).slice(0,3);if(!Q.length||camp())return;relShout('needle',...Q.map(q=>q.id));setLink(Q,me);tellLink(1,0,Q.map(q=>q.id))})}
/* 적이 쓰러질 때 */
function relFall(q){if(!me.rel.fruit||!(q.mine>0)||(me.fruitN=(me.fruitN|0)+1)%REL.fruit.per)return;relShout('fruit',Math.round(clamp(q.x,90,W-90)))}
/* 쓰러진 채로도 움직일 수 있는지 */
const relWalks=()=>!!me.rel.wisp&&!camp()&&!R.clear;

/* 매 순간 */
let relBeat=0;
function relicTick(t,dt){
  for(const k in relLeft)for(let L=relLeft[k],i=L.length;i--;){const q=L[i];if(q.ep!==R.ep||t>(q.till||q.t0+REL.fruit.s))L.splice(i,1)}
  if(camp()||!me.in)return;
  for(const q of relLeft.cinder)if(q.own&&t>q.tick){q.tick=t+.5;for(const z of alive())if(z.x+z.w>q.a&&z.x-z.w<q.b&&atFloor(z,(q.a+q.b)/2,q.y,REL.cinder.w))harm(z,REL.cinder.n,'#ffc46b')}
  for(let L=relLeft.fruit,i=L.length;i--;){const q=L[i],y=ground(q.x);if(t-q.t0<.5)continue;for(const e of mineL())if(!e.down&&Math.abs(e.x-q.x)<44&&e.y>y-76){L.splice(i,1);heal(e,REL.fruit.heal);charge(e,REL.fruit.ult);burst(q.x,y-24,'#b9f29a',10);if(e===me)sfx('dew');break}}
  petTick(t,dt);
  if(me.rel.baton&&!me.down&&!R.clear&&t>(me.batonT||0)&&Math.abs(me.vx)>200){const o=allies().find(o=>!o.down&&Math.abs(o.x-me.x)<44&&Math.abs(o.y-me.y)<70);if(o){me.batonT=t+REL.baton.cd;relGot.baton(me);relGive('baton',o);sfx('link0',.5)}}
  if(t<relBeat)return;relBeat=t+.5;
  if(me.down){if(relWalks()){const L=alive().filter(q=>Math.hypot(q.x-me.x,q.y-q.h/2-me.y+20)<REL.wisp.r+q.w);for(const q of L)harm(q,REL.wisp.n,'#7fdcff');if(L.length)me.down=Math.max(.01,me.down-REL.wisp.cut)}return}
  if(me.rel.thread&&!R.clear){const o=threadTo(me);if(o)for(const q of alive())if(onThread(me,o,q))harm(q,REL.thread.n,'#97fadf')}}
const threadTo=e=>{const L=relPal(e,REL.thread.far).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y)),o=L[0];return o&&Math.hypot(o.x-e.x,o.y-e.y)>REL.thread.gap?o:null};
const onThread=(a,b,q)=>{const x=clamp(q.x,Math.min(a.x,b.x),Math.max(a.x,b.x));if(Math.abs(x-q.x)>q.w*.6)return false;const y=lerp(a.y,b.y,Math.abs(b.x-a.x)<1?0:(x-a.x)/(b.x-a.x))-34;return y>q.y-q.h-16&&y<q.y+14};
/* 통통이: 모두의 화면에서 뛰지만 피해와 회복은 주인만 셈해요 */
function petTick(t,dt){
  for(const u of pets.keys())if(!fighters().some(e=>e.u===u&&rel(e,'pet')))pets.delete(u);
  for(const e of fighters()){if(!rel(e,'pet'))continue;let p=pets.get(e.u);if(!p||p.ep!==R.ep||Math.abs(p.x-e.x)>900)pets.set(e.u,p={x:e.x-40*e.f,y:e.y,vx:0,vy:0,f:1,g:1,next:t+1,bring:t+REL.pet.bring,ep:R.ep});
    if(p.g){const z=t>p.next&&!e.down&&!R.clear&&alive().filter(q=>Math.abs(q.x-e.x)<330&&Math.abs(q.x-p.x)<360&&q.y>ground(q.x)-190).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0],to=z?z.x:e.x-54*e.f,D=to-p.x;
      if(z){p.at=z;p.hit=0;p.next=t+REL.pet.cd;p.vy=-520;p.vx=clamp(D/.5,-620,620);p.g=0;p.f=D>0?1:-1}
      else if(Math.abs(D)>26){p.vy=-clamp(200+Math.abs(D)*.6,220,430);p.vx=clamp(D*2.4,-420,420);p.g=0;p.f=D>0?1:-1}
      else{p.vx=0;p.f=e.f}}
    p.vy+=1700*dt;p.x=clamp(p.x+p.vx*dt,60,W-60);p.y+=p.vy*dt;const y=ground(p.x);if(p.y>=y&&p.vy>0){if(!p.g)p.sq=t;p.y=y;p.vy=0;p.g=1}
    if(p.at&&!p.hit&&!p.at.dead&&Math.abs(p.at.x-p.x)<p.at.w+18&&p.y>p.at.y-p.at.h-20){p.hit=1;p.vx*=-.5;burst(p.x,p.y-14,'#8fe6bd',6);if(e===me)harm(p.at,REL.pet.n,'#8fe6bd')}
    if(e===me&&t>p.bring){const o=fighters().filter(o=>!o.down&&o.hp<maxHp(o)*.8&&Math.hypot(o.x-e.x,o.y-e.y)<520).sort((a,b)=>a.hp/maxHp(a)-b.hp/maxHp(b))[0];if(o){p.bring=t+REL.pet.bring;fx.push({k:'vine',e:p,z:o,d:.6,t0:t});if(o===me)relGot.pet(me);else relGive('pet',o)}}}}

/* ----- 메뉴와 결과 화면 ----- */
const relNames=e=>Object.keys(e.rel||{}).map(k=>RELIC[k].n);
function relicSheet(){let e=$('relics');if(!e){e=document.createElement('dl');e.id='relics';const h=document.createElement('h3');h.textContent='유물';$('blessed').after(h,e)}
  e.innerHTML=dl(Object.keys(me.rel).map(k=>[RELIC[k].w?'협동':'개인',RELIC[k].n,RELIC[k].d]))||'<dd>보스를 처치하면 하나씩 얻습니다.</dd>';
  for(const o of S.others.values())if(relNames(o).length){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=o.name;b.textContent=relNames(o).join(', ');e.append(a,b)}}
function relicEnd(){const L=relNames(me);if(L.length)$('endB').textContent=`유물: ${L.join(', ')} · ${$('endB').textContent}`}
