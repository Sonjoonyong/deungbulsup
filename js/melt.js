/* ===== 합치기: 3단계까지 키운 축복 둘을 녹여 새 축복 하나로 =====
   짝 축복은 둘을 가진 채 힘을 묶는 것이고, 합치기는 둘을 잃고 전혀 다른 하나를 얻는 거예요. 녹은 축복은 그 판에서 다시 나오지 않아요.
   무엇이 될지는 두 축복의 갈래로 정해져요(다섯 갈래, 열다섯 가지). 만들기 전에는 힌트(h)만 보이고, 한 번 만들어 보면 그 뒤로는 이름과 효과가 보여요(save.n.mx_이름).
   짝에 쓰인 축복, 직업, 전설, 3단계까지 없는 축복은 녹지 않아요. 한 판에 MELT.max번까지. 합친 축복은 원래 갈래에 둘씩 남아서 공명은 꺼지지 않아요.
   새 합치기를 넣으려면 MIXES에 '갈래번호 둘'로 한 줄, 효과는 아래 mix가 붙은 곳에 넣어요. 피해, 회복은 길처럼 pwN으로 세져요 */
const MELT={max:3},KINS=['공격','불꽃','덩굴','생명','바람'];
const MIX={focus:.045,focusN:10,tip:6,tipN:46,tipR:135,hunt:.16,huntBoss:1.2,sharp:1.32,rush:2.5,airN:8,airR:170,spikeN:42,spikeR:210,spikeCd:3,birdN:85,birdR:260,wingN:22,wingR:125,wingCd:.45,bushS:1,bush:.6,root:.45,vineS:1,heart:40,heartHeal:16,heartN:36,spring:2.6,springTouch:10,gustN:10,gustS:2.2,gustV:240,gustR:85};
const MIXES={
  '00':['겹친 칼날','한 적을 노리는 칼',()=>`같은 적을 연속으로 공격할수록 피해가 ${MIX.focus*100}%씩, 최대 10번까지 증가합니다. 다른 적을 공격하면 초기화됩니다.`,'M4 20L18 6l3-3-1 4L7 21M4 14L14 4l3-1-1 3L6 16'],
  '01':['터지는 칼끝','몇 번째 공격마다 폭발',()=>`기본 공격이 여섯 번쯤 적중할 때마다 맞은 자리가 폭발해 주변에 ${pwN(MIX.tipN)}의 피해를 줍니다.`,'M4 20L15 9M15 9l5-5M14 3v3M21 10h-3M18 15l-2-2M9 4l2 2M20 4l-2 5-4-3z'],
  '02':['사냥하는 덩굴','약해진 적을 놓치지 않는 덩굴',()=>'체력이 16% 아래인 적을 공격하면 즉시 처치합니다. 보스에게는 그동안 피해가 20% 증가합니다.','M4 4c0 8 6 6 8 12M20 4c0 8-6 6-8 12M12 16v5M8 21l4-4 4 4M9 7l3 3 3-3'],
  '03':['피로 벼린 날','상처 없는 자의 칼',()=>'체력이 90% 이상일 때 주는 피해가 32% 증가합니다. 맞지 않고 싸워 보세요.','M5 19L17 5l2 0 0 2L7 19zM16 13c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6'],
  '04':['숨 돌릴 틈','스킬 뒤에 빨라지는 손',()=>'스킬을 쓴 뒤 2.5초 동안 기본 공격 속도가 2배가 됩니다.','M3 8h9a3 3 0 1 0-3-3M3 13h6M12 20l8-10M12 14l8-10'],
  '11':['타는 공기','다가갈수록 뜨거운 열기',()=>`전투 중 가까이 있는 적이 0.5초마다 ${pwN(MIX.airN)}의 피해를 받습니다. 적에게 다가가 싸우세요.`,'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 1c1 2-1 3 0 5M12 18c1 2-1 3 0 5M1 12c2-1 3 1 5 0M18 12c2-1 3 1 5 0'],
  '12':['가시 불꽃','건드리면 번져 나가는 불꽃',()=>`피해를 받으면 불꽃 고리가 퍼져 주변 적에게 ${pwN(MIX.spikeN)}의 피해를 줍니다. 3초마다 발동합니다.`,'M12 7l1.500 3.500L17 12l-3.500 1.500L12 17l-1.500-3.500L7 12l3.500-1.500zM12 1v3M12 20v3M1 12h3M20 12h3'],
  '13':['불새의 깃','꺼진 줄 알았던 불',()=>`쓰러지면 즉시 불길과 함께 부활하며 주변 적에게 ${pwN(MIX.birdN)}의 피해를 줍니다. 지역마다 한 번 발동합니다.`,'M12 21c-1-5-7-5-9-12 4 2 6 1 8-1 0-2 0-4 1-6 1 2 1 4 1 6 2 2 4 3 8 1-2 7-8 7-9 12'],
  '14':['불꽃 날개','뛰는 발밑에서 터지는 불꽃',()=>`점프할 때마다 발밑에서 불꽃이 터져 주변 적에게 ${pwN(MIX.wingN)}의 피해를 줍니다.`,'M12 14C9 6 4 5 2 4c0 6 4 9 8 10M12 14c3-8 8-9 10-10 0 6-4 9-8 10M9 21l1-3M15 21l-1-3M12 22v-4'],
  '22':['깊은 덤불','가만히 있으면 자라나는 덤불',()=>'1초 넘게 가만히 서 있으면 덤불이 자라 받는 피해가 40% 감소하고, 주변 적이 느려집니다.','M3 20c0-6 3-9 5-9 0-4 2-7 4-7s4 3 4 7c2 0 5 3 5 9zM8 20v-4M12 20v-7M16 20v-4'],
  '23':['뿌리 그물','혼자 마시지 않는 물',()=>'내가 회복한 체력의 45%만큼 가까운 아군도 회복합니다.','M12 3v7M12 10c-1 5-7 4-8 10M12 10c1 5 7 4 8 10M12 10v11M7 15h10M9 3h6'],
  '24':['넝쿨 그네','스치면 옭아매는 넝쿨',()=>'구르며 지나친 적을 1초 동안 속박합니다. 같은 적에게는 5초마다 발동합니다.','M3 4c4 14 14 14 18 0M12 14v3M9 17h6v4H9zM3 4h.1M21 4h.1'],
  '33':['둘째 심장','넘치면 뛰기 시작하는 심장',()=>`넘친 회복이 40 쌓일 때마다 심장이 뛰어 나와 주변 아군이 ${pwN(MIX.heartHeal)} 회복하고, 주변 적은 ${pwN(MIX.heartN)}의 피해를 받습니다.`,'M9 18C4 14 2 11 3 8c1-2 4-3 6 0 2-3 5-2 6 0 1 3-1 6-6 10M17 20c-1-1-2-2-2-2M21 11c1 3-1 6-5 9M16 5c2-2 5-1 6 1'],
  '34':['봄바람','달리는 사람 곁의 온기',()=>`달리는 동안 체력이 서서히 회복되고, 아군을 스치면 그 아군이 ${pwN(MIX.springTouch)} 회복합니다. 5초마다 발동합니다.`,'M3 9h10a3 3 0 1 0-3-3M3 13h14a3 3 0 1 1-3 3M6 18c1-1 2-1 3 0-1 1-2 1-3 0M18 6h.1'],
  '44':['회오리','스킬을 따라가는 바람',()=>`스킬을 쓰면 회오리가 앞으로 나아가며 닿은 적에게 0.3초마다 ${pwN(MIX.gustN)}의 피해를 줍니다.`,'M4 5h16M6 9h12M8 13h8M10 17h5M12 21h1']};
for(const id in MIXES){const[n,h,d,i]=MIXES[id];BLESS['mix'+id]={n,g:'융합한',mix:[...id].map(j=>KINS[j]),h,m:1,d,i}}
HUES.합친='#f1c98b';
const mixOf=(a,b)=>'mix'+[a,b].map(k=>KINS.indexOf(kin(k))).sort().join(''),mx=id=>me.bl['mix'+id]?1:0;
me.gone=[];me.bird=0; // 녹은 축복, 불새가 마지막으로 일어난 지역
const meltable=()=>Object.keys(me.bl).filter(k=>BLESS[k].m===3&&me.bl[k]>=3&&kin(k)&&KINS.includes(kin(k))&&!Object.keys(me.bl).some(z=>BLESS[z].two?.includes(k)));
const meltLeft=()=>MELT.max-me.gone.length/2,meltPairs=()=>{const L=meltable(),out=[];for(let i=0;i<L.length;i++)for(let j=0;j<i;j++)if(!me.bl[mixOf(L[i],L[j])])out.push([L[j],L[i]]);return out};
function meltReady(){return me.in&&!camp()&&!!R.clear&&meltLeft()>0&&meltPairs().length>0}
function melt(a,b){
  const k=mixOf(a,b);if(!meltReady()||a===b||me.bl[k]||![a,b].every(z=>meltable().includes(z)))return false;
  const p=me.hp/maxHp(me);delete me.bl[a];delete me.bl[b];me.gone.push(a,b);me.bl[k]=1;me.offer=null;me.mh=extraHp();me.hp=Math.max(1,maxHp(me)*p);if(bot)bot.mh=me.mh;me.acted=1;const fresh=!save.n['mx_'+k];save.n['mx_'+k]=(save.n['mx_'+k]|0)+1;keep();
  toast(`${fresh?'새로운 융합 발견: ':'융합 완료: '}${BLESS[k].n}`);sfx('duet',.6);[0,2,4,5].forEach((n,i)=>soon(.1+i*.1,()=>chime(n,.9)));for(let i=0;i<3;i++)soon(i*.12,()=>ring(me.x,me.y-36,240-i*70,[HUES[BLESS[a].g],HUES[BLESS[b].g],'#fff2c4'][i],.7,9));burst(me.x,me.y-40,HUES[BLESS[a].g],16);burst(me.x,me.y-40,HUES[BLESS[b].g],16);return true}

/* ----- 고르는 창 ----- */
let meltOn=0,meltSel=[];
const seenMix=k=>!!save.n['mx_'+k],seenCount=()=>Object.keys(MIXES).filter(id=>seenMix('mix'+id)).length;
/* 칩은 한 번만 만들고 표시만 바꿔요. 카드가 새로 생길 때마다 휴대폰에서 누르기를 잠깐 막기 때문이에요(controls.js) */
function meltTap(i){const k=meltable()[i];if(!k)return;meltSel=meltSel.includes(k)?meltSel.filter(z=>z!==k):[...meltSel.slice(-1),k];meltPot()}
const mkEl=(t,s,c)=>{const e=document.createElement(t);if(s!=null)e.textContent=s;if(c)e.className=c;return e};
function showMelt(){
  meltOn=1;meltSel=[];const box=$('cards');
  $('blessN').textContent='융합할 축복 2개를 선택하세요';$('blessL').textContent=`재료가 된 축복은 사라지고 이번 모험에 다시 나오지 않습니다 · ${meltLeft()}번 남음 · 발견한 융합 ${seenCount()}/${Object.keys(MIXES).length}`;
  box.className='melt';box.replaceChildren(...meltable().map((z,i)=>{const p=BLESS[z],e=mkEl('button',null,'chip');e.type='button';e.style.setProperty('--h',hueOf(p));e.innerHTML=svg(p.i);e.append(mkEl('b',p.n),mkEl('i',p.g));e.onclick=()=>meltTap(i);return e}),mkEl('div',null,'pot'));meltPot();$('meltB').hidden=true;$('bless').hidden=false}
function meltPot(){
  const L=meltable(),kids=[...$('cards').children],out=kids.at(-1),[a,b]=meltSel,k=b?mixOf(a,b):'',q=BLESS[k];L.forEach((z,i)=>kids[i]?.setAttribute('aria-pressed',meltSel.includes(z)));out.replaceChildren();
  if(!b)out.append(mkEl('span',a?`${BLESS[a].g}에 융합할 축복을 하나 더 선택하세요`:'3단계까지 강화한 축복 2개를 선택하세요'));
  else{const own=!!me.bl[k],seen=seenMix(k);out.style.setProperty('--h',HUES.합친);out.innerHTML=svg(seen?q.i:'M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2M12 18h.1');out.append(mkEl('i',`${BLESS[a].g} + ${BLESS[b].g}`),mkEl('b',seen?q.n:'???'),mkEl('span',own?'이미 보유한 축복입니다. 다른 둘을 선택하세요':seen?q.d():`힌트: ${q.h}`));
    if(!own){const go=mkEl('button','융합하기','go');go.type='button';go.onclick=()=>{if(melt(a,b)){meltSel=[];meltOn=0;showMixed(k)}};out.append(go)}}
  const no=mkEl('button','취소','no');no.type='button';no.onclick=()=>{meltSel=[];$('bless').hidden=true;askBless()};out.append(no)}
/* 만든 것을 한 번 크게 보여 줘요 */
function showMixed(k){const q=BLESS[k],e=document.createElement('button');e.type='button';e.style.setProperty('--h',HUES.합친);e.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>${q.mix.join(' + ')}</i><span>${q.d()}</span>`;e.onclick=()=>askBless();$('blessN').textContent='새 축복 획득';$('blessL').textContent='';$('cards').className='one';$('cards').replaceChildren(e);$('meltB').hidden=true;$('bless').hidden=false}
/* 시험용: 아무거나 녹여요 */
function meltAny(){const L=meltPairs();return L.length&&meltReady()?melt(...L[Math.random()*L.length|0]):false}
function clearMelt(){me.gone=[];me.bird=0;meltOn=0;meltSel=[];Object.assign(me,{focus:null,focusN:0,tipK:0,rush:0,spikeT:0,wingT:0,stillT:0,shareN:0,beatN:0,springT:0,vyWas:0,birdUp:0})}
keepRun('melt',{get:()=>({g:me.gone,b:me.bird}),set:v=>{me.gone=v.g;me.bird=v.b},clean:v=>{const g=(Array.isArray(v?.g)?v.g:[]).filter((k,i,L)=>Object.hasOwn(BLESS,k)&&BLESS[k].m===3&&L.indexOf(k)===i).slice(0,MELT.max*2);if(g.length%2)g.pop();return{g,b:num(v?.b,0,99)|0}}});

/* ----- 싸움에 끼어드는 곳 ----- */
/* wound: 피해에 곱하는 수 */
function mixMul(e,m,ult){if(e!==me||camp()||!('by'in m))return 1;let k=1;
  if(mx('00')){if(me.focus!==m){me.focus=m;me.focusN=0}k*=1+MIX.focus*Math.min(MIX.focusN,me.focusN);if(!ult)me.focusN+=pwBeat(me)}
  if(mx('03')&&me.hp>=maxHp(me)*.9)k*=MIX.sharp;if(mx('02')&&MOBS[m.k]?.boss&&mobHp(m)<m.max*MIX.hunt)k*=MIX.huntBoss;return k}
function mixHit(e,m,ult){if(e!==me||camp()||PROP2[m.k])return;
  if(mx('02')&&!m.dead&&!MOBS[m.k].boss&&m.k!=='nest'&&!m.chief&&mobHp(m)>0&&mobHp(m)<m.max*MIX.hunt){pop(m.x,m.y-m.h-30,'사냥','#b9f29a',1);harm(m,mobHp(m)/tough(m)+1,'#b9f29a')}
  if(mx('01')&&!ult&&now()-(me.tipAt||-9)>.12){me.tipAt=now();me.tipK=(me.tipK||0)+pwBeat(me);if(me.tipK>=MIX.tip){me.tipK=0;const y=m.y-m.h/2;for(const z of alive())if(Math.hypot(z.x-m.x,z.y-z.h/2-y)<MIX.tipR+z.w)harm(z,pwN(MIX.tipN),'#ffb45e');pwShout('pop',m.x,y,MIX.tipR,0);sfx('boom',.35)}}}
/* hurt: 줄인 피해를 돌려줘요 */
const mixTake=(e,n)=>e===me&&!camp()&&mx('22')&&bushy()?n*MIX.bush:n,bushy=()=>me.g&&now()-(me.stillT||R.at)>MIX.bushS;
function mixHurt(e,n){const t=now();if(e!==me||camp()||n<4||!mx('12')||t<(me.spikeT||0))return;me.spikeT=t+MIX.spikeCd;for(const z of alive())if(Math.hypot(z.x-me.x,z.y-z.h/2-me.y+36)<MIX.spikeR+z.w)harm(z,pwN(MIX.spikeN),'#ffb45e');pwShout('pop',me.x,me.y-36,MIX.spikeR,0)}
/* heal: v=회복한 만큼, over=넘친 만큼 */
function mixHeal(e,v,over){if(e!==me||camp()||R.clear)return;if(mx('23'))me.shareN=(me.shareN||0)+v*MIX.root;
  if(mx('33')&&over>0){me.beatN=(me.beatN||0)+over;if(me.beatN>=MIX.heart){me.beatN=0;soon(.05,()=>{if(me.down)return;for(const z of alive())if(Math.hypot(z.x-me.x,z.y-z.h/2-me.y+36)<230+z.w)harm(z,pwN(MIX.heartN),'#ffb7c5');heal(me,pwN(MIX.heartHeal),1);pwShout('cure',me.x,me.y,pwN(MIX.heartHeal),300)})}}}
/* perform: 액티브를 쓸 때 */
function mixUse(e,id){if(e!==me||camp()||id!==1&&id!==2||me.echo)return;if(mx('04'))me.rush=now()+MIX.rush;if(mx('44'))pwShout('gust',me.x+me.f*40,me.y,me.f)}
function mixRoll(){if(!mx('24')||camp())return;const a=me.x;soon(ROLL.d+.03,()=>{const[l,r]=[Math.min(a,me.x)-10,Math.max(a,me.x)+10];let n=0;for(const q of alive())if(n<5&&q.x+q.w>l&&q.x-q.w<r&&Math.abs(q.y-me.y)<150&&now()-q.bindAt>5){q.bindAt=now();bindMob(q,MIX.vineS,true);n++}})}
let mixBeat=0;
function mixTick(t,dt){
  for(const q of pwLeft.gusts){q.x+=q.f*MIX.gustV*dt;q.y=lerp(q.y,ground(q.x),.05);if(q.own&&t>q.tick){q.tick=t+.3;for(const z of alive())if(Math.abs(z.x-q.x)<MIX.gustR+z.w&&Math.abs(z.y-z.h/2-q.y+50)<110)harm(z,pwN(MIX.gustN),'#7fdcff')}}
  if(camp()||!me.in)return;
  /* 불새: 쓰러진 순간에 일어날 준비를 하고, 일어나는 순간 터져요 */
  if(mx('13')){if(me.down&&!me.birdUp&&me.bird!==partOf(R.d)&&!R.clear){me.bird=partOf(R.d);me.birdUp=1;me.down=Math.min(me.down,.9);me.spare=true;stash()}
    else if(!me.down&&me.birdUp){me.birdUp=0;for(const z of alive())if(Math.hypot(z.x-me.x,z.y-me.y)<MIX.birdR+z.w)harm(z,pwN(MIX.birdN),'#ffb45e');pwShout('pop',me.x,me.y-36,MIX.birdR,0);pop(me.x,me.y-176,'불새','#ffb45e',1);sfx('boom',.6);chime(5)}}
  if(me.down)return;
  if(mx('04')&&(me.rush||0)>t)me.cd[0]-=dt;
  if(Math.abs(me.vx)>25||!me.g)me.stillT=t;
  if(mx('14')&&me.vy<-560&&!((me.vyWas||0)<-560)&&t>(me.wingT||0)&&!R.clear){me.wingT=t+MIX.wingCd;for(const z of alive())if(Math.abs(z.x-me.x)<MIX.wingR+z.w&&Math.abs(z.y-z.h/2-me.y+10)<120)harm(z,pwN(MIX.wingN),'#ffb45e');pwShout('pop',me.x,me.y-6,80,0)}
  me.vyWas=me.vy;
  if(mx('34')&&Math.abs(me.vx)>150){if(!R.clear)heal(me,MIX.spring*pwK()*dt,1);if(t>(me.springT||0)){const o=allies().find(o=>!o.down&&o.hp<maxHp(o)&&Math.abs(o.x-me.x)<50&&Math.abs(o.y-me.y)<80);if(o){me.springT=t+5;pwShout('cure',o.x,o.y,pwN(MIX.springTouch),70)}}}
  if(t<mixBeat)return;mixBeat=t+.5;
  if(mx('11')&&!R.clear)for(const z of alive())if(Math.hypot(z.x-me.x,z.y-z.h/2-me.y+36)<MIX.airR+z.w)harm(z,pwN(MIX.airN),'#ffb45e');
  if(mx('22')&&bushy())for(const z of alive())if(Math.abs(z.x-me.x)<170+z.w&&!((z.slow||0)>t+.4)&&!MOBS[z.k].boss)pwShout('slow',z.id);
  if((me.shareN||0)>=4){const n=Math.min(40,me.shareN);me.shareN=0;if(allies().some(o=>!o.down&&o.hp<maxHp(o)&&Math.hypot(o.x-me.x,o.y-me.y)<330))pwShout('cure',me.x,me.y,n,330)}}
