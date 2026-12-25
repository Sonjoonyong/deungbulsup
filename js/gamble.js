/* ===== 내기: 축복을 걸고 더 좋은 축복을 노려요 =====
   축복을 고를 때마다 카드 셋 아래에 한 줄이 더 나와요. 반반의 확률로 금빛 축복을 얻거나, 이번 축복을 잃어요.
   이기면 챙기거나 한 번 더 걸 수 있어요(pot). 도깨비 내기판(dice)에서는 다른 것도 걸어요.
   결과는 저장되는 숫자 me.luck에서 차례로 나와서, 껐다 켜도 바뀌지 않아요. 게임 안의 것만 걸어요. */
const BET={p:.5,clover:.6,most:3,spin:1,show:.9,coin:[40,60],dare:3,dareTank:5,dareBoss:4,scar:15};
/* 금빛 축복: 내기로만 얻어요. 하나가 보통 축복 두 단계 남짓의 힘이에요.
   세 단계까지 자라서 64방 내내 걸 것이 남아요. 피해는 서로 곱하지 않고 더해서, 다 모아도 한없이 커지지 않아요 */
const LUCKY={die:[2.1,2.4,2.7],seven:[3.5,4.5,6],rope:[.6,.8,1],ash:[.12,.18,.24],fuel:[.02,.03,.04],full:20,shell:[.25,.33,.4],flame:[.5,.65,.8],sip:[14,21,28],tick:[1.5,2,2.5],clover:[.15,.25,.35]};
Object.assign(BLESS,{
  yDie:{n:'도깨비 주사위',g:'금빛',m:3,d:l=>`공격할 때마다 피해가 0.5배에서 ${LUCKY.die[l-1]}배 사이로 바뀝니다.`,i:'M5 5h14v14H5zM9 9h.1M15 9h.1M12 12h.1M9 15h.1M15 15h.1'},
  ySeven:{n:'일곱 번째 행운',g:'금빛',m:3,d:l=>`일곱 번째 공격마다 피해가 ${LUCKY.seven[l-1]}배가 됩니다.`,i:'M7 5h10l-6 14M9 12h7M3 9l1 2M21 13l-1 2'},
  yRope:{n:'외줄 타기',g:'금빛',m:3,d:l=>`체력이 절반 아래일 때 주는 피해가 ${pct(LUCKY.rope[l-1])} 증가합니다.`,i:'M2 17q10 4 20 0M12 18V9M12 9l-5 3M12 9l5 3M12 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4'},
  yAsh:{n:'재 먹는 불',g:'금빛',m:3,d:l=>`피해가 ${pct(LUCKY.ash[l-1])} 증가합니다. 이번 모험에서 내기에 질 때마다 ${pct(LUCKY.fuel[l-1])}씩, 최대 ${pct(ashPow(l,LUCKY.full))}까지 더 증가합니다.${me.in&&tally.lost?` 현재 ${pct(ashPow(l))}입니다.`:''}`,i:'M12 20c-4 0-6-2-5-6 1-3 3-4 3-7 4 2 7 5 7 8 0 3-2 5-5 5M4 21h16M5 5l1 2M19 6l-1 2'},
  yShell:{n:'알 수 없는 껍질',g:'금빛',m:3,d:l=>`피해를 받을 때 ${pct(LUCKY.shell[l-1])} 확률로 피해를 무효화합니다.`,i:'M4 15a8 8 0 0 1 16 0zM8 15q0-5 4-8q4 3 4 8M3 19h18'},
  yFlame:{n:'꺼지다 만 불꽃',g:'금빛',m:3,d:l=>`궁극기를 사용하면 ${pct(LUCKY.flame[l-1])} 확률로 게이지가 60% 남습니다.`,i:'M12 21c-4 0-6-3-5-6 1-3 4-4 4-9 4 3 6 6 6 9 0 4-2 6-5 6M12 21c-2-2-1-4 0-6 1 2 2 4 0 6'},
  yPurse:{n:'동전 던지기',g:'금빛',m:3,d:l=>`적이 쓰러질 때마다 50% 확률로 체력을 ${LUCKY.sip[l-1]} 회복하거나 스킬 쿨타임이 ${LUCKY.tick[l-1]}초 감소합니다.`,i:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 4v16M8 10v4M16 10v4'},
  yClover:{n:'네잎 등불',g:'금빛',m:3,d:l=>`모든 내기의 확률이 50%에서 60%로 오르고, 주는 피해가 ${pct(LUCKY.clover[l-1])} 증가합니다.`,i:'M12 12c-6-1-6-8-1-7 1 0 1 1 1 2 0-1 0-2 1-2 5-1 5 6-1 7M12 12c-6 1-6 8-1 7l1-2 1 2c5 1 5-6-1-7M12 13l3 8'}});
HUES.금빛='#ffd24a';
const GOLD=Object.keys(BLESS).filter(k=>BLESS[k].g==='금빛'),betP=()=>me.bl.yClover?BET.clover:BET.p,pct=p=>Math.round(p*100)+'%';
Object.assign(me,{luck:0,bet:null,pot:null,dare:null});
const newLuck=()=>1+Math.random()*2147483645|0;
/* 다음 운. 저장된 숫자에서만 나와요 */
function luckNext(){me.luck=(me.luck||newLuck())*48271%2147483647;return(me.luck*40503>>>0)%1e6/1e6}

/* 금빛 축복의 힘 */
const ashPow=(l,n=tally.lost|0)=>LUCKY.ash[l-1]+LUCKY.fuel[l-1]*Math.min(LUCKY.full,n);
/* 늘 붙는 몫은 다른 힘과 더하고(luckAdd), 때릴 때마다 달라지는 것만 곱해요 */
function luckAdd(e){let k=0,l;if((l=bl(e,'yRope'))&&e.hp<maxHp(e)*.5)k+=LUCKY.rope[l-1];if(l=bl(e,'yAsh'))k+=ashPow(l);if(l=bl(e,'yClover'))k+=LUCKY.clover[l-1];return k}
function luckHit(e){let k=1,l;if(l=bl(e,'yDie'))k+=Math.random()*(LUCKY.die[l-1]-.5)-.5;if((l=bl(e,'ySeven'))&&(e.sevens=(e.sevens|0)+1)%7===0)k+=LUCKY.seven[l-1]-1;return k}
function luckKill(){const l=me.bl.yPurse;if(!l||me.down)return;if(Math.random()<.5)heal(me,LUCKY.sip[l-1]);else for(const i of[1,2])me.cd[i]-=LUCKY.tick[l-1]}

/* ----- 걸린 것: 금빛 한 단계. 금빛이 모두 끝 단계면 가진 축복 하나를 끝 단계까지 ----- */
const inPot=k=>me.pot?.some(q=>q.k===k);
function betFor(){
  const G=GOLD.filter(k=>(me.bl[k]|0)<BLESS[k].m&&!inPot(k));if(G.length)return{k:G[Math.random()*G.length|0],n:1};
  const L=Object.keys(BLESS).filter(k=>me.bl[k]&&plain(k)&&!BLESS[k].mix&&(!BLESS[k].j||BLESS[k].j===me.r)&&BLESS[k].m>me.bl[k]&&!inPot(k)),k=L[Math.random()*L.length|0];return k?{k,n:BLESS[k].m-me.bl[k]}:null}
const betOk=q=>q&&!inPot(q.k)&&(BLESS[q.k].g==='금빛'?(me.bl[q.k]|0)<BLESS[q.k].m:me.bl[q.k]&&(!BLESS[q.k].j||BLESS[q.k].j===me.r)&&me.bl[q.k]+q.n<=BLESS[q.k].m);
const betNow=()=>betOk(me.bet)?me.bet:me.bet=betFor();
const betSay=q=>`${BLESS[q.k].n}${me.bl[q.k]?` ${me.bl[q.k]+q.n}단계`:''}`,betText=q=>linkText(q.k,(me.bl[q.k]|0)+q.n);
/* 고르는 중이면 갈림길에서 기다려 줘요 */
const choosing=()=>me.picks>0||!!me.deals||!!me.pot||!!toss||!!formDue()||!!relicDue()||!!pwDue();

/* ----- 한 번 걸기: 결과는 바로 정해서 적어 두고, 화면에서는 동전이 돈 뒤에 보여 줘요 ----- */
let toss=null;
function wager(win,lose){
  const ok=luckNext()<betP();tally.bets++;if(!ok)tally.lost++;const say=(ok?win:lose)();if(ok)gain('bet');
  S.gb=[(S.gb?.[0]|0)+1,ok?1:0,me.pot?.length||0];toss={ok,say,at:now(),till:now()+(calm?.2:BET.spin)+BET.show};me.acted=1;stash();showToss();sfx('coin')}
function showToss(){
  const q=toss;$('blessN').textContent=q.open?q.ok?'승리!':'꽝!':'동전이 돌아갑니다';$('blessL').textContent=q.open?q.say:'';
  const c=document.createElement('div');c.className='toss'+(q.open?q.ok?' won':' lost':'');c.innerHTML=svg(q.open?q.ok?BLESS.yDie.i:'M7 7l10 10M17 7L7 17':BLESS.yPurse.i);$('cards').replaceChildren(c);$('bless').hidden=false}
function tossTick(t){
  if(!toss)return;if(!me.in||camp()){toss=null;return}
  if(!toss.open&&t>toss.till-BET.show){toss.open=1;showToss();me.saying=[toss.ok?'이겼다!':'꽝…',t+2.4];if(toss.ok){[0,2,4,5].forEach((n,i)=>soon(i*.08,()=>chime(n,.8)));ring(me.x,me.y-36,180,'#ffd24a',.7,8);burst(me.x,me.y-40,'#ffd24a',24)}else{sfx('dim');burst(me.x,me.y-40,'#8a8fa0',12)}}
  if(t>toss.till){const s=toss.say;toss=null;$('bless').hidden=true;toast(s);askBless()}}

/* 축복 카드 아래의 한 줄 */
function betRow(){
  const q=betNow();if(!q)return null;const b=document.createElement('button');b.type='button';b.className='bet';b.style.setProperty('--h',HUES.금빛);
  b.innerHTML=`${svg(BLESS[q.k].i)}<b>내기 ${pct(betP())}</b><span>이기면 <u>${betSay(q)}</u>. ${betText(q)} 지면 이번 축복은 없습니다.${touch?'':'<kbd>4</kbd>'}`;b.onclick=()=>takeBless(3);return b}
function takeBet(){
  const q=betNow();if(!q||me.picks<=0)return;me.picks--;me.offer=me.bet=me.oath=null;
  wager(()=>{me.pot=[q];return`${betSay(q)}${josa2(betSay(q),'을','를')} 획득!`},()=>'이번 축복은 도깨비가 가져갔습니다')}
const josa2=(w,a,b)=>(w.charCodeAt(w.length-1)-0xac00)%28>0?a:b;
/* 이긴 뒤: 챙기기, 한 번 더 걸기 */
function showPot(){
  const next=me.pot.length<BET.most?betNow():null;if(!next){bankPot();return}
  $('blessN').textContent='받고 끝낼까요, 한 번 더 걸까요?';$('blessL').textContent=me.pot.length>1?`지금까지 ${me.pot.length}개 쌓음`:'';
  const card=(i,c,ic,n,s,d)=>{const b=document.createElement('button');b.type='button';b.style.setProperty('--h',c);b.innerHTML=`${svg(ic)}<b>${n}</b><i>${s}</i><span>${d}</span>${touch?'':`<kbd>${i+1}</kbd>`}`;b.onclick=()=>takeBless(i);return b},last=me.pot.at(-1);
  $('cards').replaceChildren(card(0,'#b9f29a',BLESS[last.k].i,'받고 끝내기',me.pot.map(betSay).join(', '),betText(last)),card(1,HUES.금빛,BLESS[next.k].i,'한 번 더 걸기',`${pct(betP())} 확률로 ${betSay(next)}까지`,`${betText(next)} 지면 쌓은 축복을 모두 잃습니다.`));$('bless').hidden=false}
function takePot(i){
  if(i===0){bankPot();return}const q=me.pot.length<BET.most&&betNow();if(i!==1||!q)return;me.bet=null;
  wager(()=>{me.pot.push(q);if(me.pot.length>=BET.most)gain('bet3');return`${betSay(q)}까지 쌓았습니다`},()=>{const n=me.pot.length;me.pot=null;return n>1?`쌓은 축복 ${n}개를 모두 잃었습니다`:'얻었던 축복을 잃었습니다'})}
function bankPot(){const L=me.pot;me.pot=null;for(const q of L)grant(q.k,q.n);toast(`${L.map(q=>BLESS[q.k].n).join(', ')}${josa2(BLESS[L.at(-1).k].n,'을','를')} 받았습니다`);me.acted=1;stash();askBless()}
/* 축복을 받는 순간. 고르기와 내기가 함께 써요 */
function grant(k,n=1){
  const h0=maxHp(me),had=resoAny(kin(k));me.bl[k]=Math.min(capOf(k),(me.bl[k]||0)+n);me.mh=extraHp();me.hp+=me.down?0:Math.max(maxHp(me)-h0,Math.min(0,maxHp(me)-me.hp));if(bot)bot.mh=me.mh;
  if(BLESS[k].two){gain('pair');toast(`${BLESS[k].two.map(z=>BLESS[z].n).join(', ')} 결합: ${BLESS[k].n}`);ring(me.x,me.y-36,220,'#ffc270',.8,9)}
  if(!had&&resoAny(kin(k))){gainMax('reso',Object.keys(RESO).filter(resoAny).length);toast(`${kin(k)} 공명 발동! ${RESO[kin(k)]}`);ring(me.x,me.y-36,200,hueOf(BLESS[k]),.8,8);[0,2,4,5].forEach((n,i)=>soon(i*.08,()=>chime(n,.8)))}
  chime(4);chime(5,.7);burst(me.x,me.y-40,hueOf(BLESS[k]),22)}

/* ----- 도깨비 내기판: 쉬는 방 하나. 걸 것을 고르거나 구경만 해요 ----- */
/* 걸 축복은 방마다 정해져 있어요. 두 단계 자랄 자리가 있는 것 가운데 하나 */
const stakeOf=()=>{const L=Object.keys(me.bl).filter(k=>plain(k)&&!BLESS[k].mix&&BLESS[k].m-me.bl[k]>1).sort();return L[(R.seed+R.d)%L.length]};
const dareMax=()=>(JOBS[me.r].t==='tank'?BET.dareTank:BET.dare)+(R.k==='boss'?BET.dareBoss:0);
Object.assign(DEALS,{
  stake:{n:'축복 걸기',c:'#d0acff',get d(){const k=stakeOf();return k?`${BLESS[k].n}${josa2(BLESS[k].n,'을','를')} 겁니다. ${pct(betP())} 확률로 두 단계 강화되고, 지면 한 단계 낮아집니다.`:''},i:BLESS.yPurse.i,ok:()=>!!stakeOf(),
    go(){const k=stakeOf(),turn=n=>{const h=maxHp(me);me.bl[k]+=n;if(me.bl[k]<1)delete me.bl[k];me.mh=extraHp();me.hp=me.down?me.hp:clamp(me.hp+Math.max(0,maxHp(me)-h),1,maxHp(me));return me.bl[k]|0};wager(()=>`${BLESS[k].n}: ${turn(2)}단계로 강화`,()=>{const l=turn(-1);return l?`${BLESS[k].n}: ${l}단계로 하락`:`${BLESS[k].n}${josa2(BLESS[k].n,'을','를')} 잃었습니다`})}},
  coins:{n:'빛조각 걸기',c:'#ffd569',get d(){return`${pct(betP())} 확률로 이번 모험에서 받을 빛조각이 ${BET.coin[1]} 증가하고, 지면 ${BET.coin[0]} 감소합니다.`},i:'M8 5a6 3 0 1 0 .1 0M2 8v8q6 5 12 0V8M2 12q6 5 12 0M18 9v8M15 12l3-3 3 3',go(){wager(()=>{me.debt=(me.debt||0)-BET.coin[1];return`빛조각 ${BET.coin[1]}개 획득`},()=>{me.debt=(me.debt||0)+BET.coin[0];return`빛조각 ${BET.coin[0]}개 손실`})}},
  dare:{n:'솜씨 내기',c:'#ff9477',get d(){const n=JOBS[me.r].t==='tank'?BET.dareTank:BET.dare;return`다음 전투 방에서 ${n}번(보스는 ${n+BET.dareBoss}번)까지만 맞고 이기면 금빛 축복을 받습니다. 더 맞으면 이번 모험의 최대 체력이 ${BET.scar} 감소합니다.`},i:'M4 20L16 8M13 5l6 6M4 20l3-1M12 3l1 2M21 12l-2-1',ok:()=>R.d<lastOf()-1&&!!betNow(),
    go(){me.dare={n:0};toast('솜씨 내기 시작! 다음 전투에서 실력을 보여 주세요');stash()}},
  watch:{n:'구경만 하기',c:'#97fadf',d:'아무것도 걸지 않습니다. 체력을 25% 회복합니다.',i:BLESS.clear.i,go(){HEAL(.25)}}});
/* 솜씨 내기: 맞을 때마다 세고, 넘으면 그 자리에서 져요 */
function dareHit(){
  if(!me.dare||camp()||R.clear)return;if(++me.dare.n<=dareMax()){stash();return}me.dare=null;tally.lost++;me.cut=(me.cut||0)+BET.scar;me.mh=extraHp();me.hp=Math.min(me.hp,maxHp(me));if(bot)bot.mh=me.mh;toast(`솜씨 내기 패배! 최대 체력이 ${BET.scar} 감소했습니다`);sfx('dim');me.acted=1;stash()}
function dareEnd(){
  if(!me.dare||calmRoom())return;me.dare=null;if(R.clear===2)return;const q=betNow();me.bet=null;gain('dare');if(q)soon(.9,()=>toast(`솜씨 내기 승리! ${betSay(q)}`));if(q)grant(q.k,q.n);else me.picks+=2}
const dareSay=()=>me.dare&&!camp()&&!calmRoom()&&!R.clear?` · 솜씨 내기 ${me.dare.n}/${dareMax()}번 피격`:'';
/* 친구가 내기한 소식 */
function hearBet(o,z,t){if(!Array.isArray(z)||!Number.isFinite(z[0])||z[0]===o.gbN)return;o.gbN=z[0];if(!o.heard)return;const wait=(calm?.2:BET.spin);soon(wait,()=>{o.saying=[z[1]?'이겼다!':'꽝…',now()+2.4];if(z[1]&&z[2]>1)toast(`${o.name}님이 내기를 ${num(z[2],2,BET.most)|0}번 연속으로 이겼습니다`)})}
/* 적어 둔 판에서 되살리기 */
const cleanBet=q=>q&&typeof q==='object'&&Object.hasOwn(BLESS,q.k)?{k:q.k,n:num(q.n|0,1,3)}:null;
const cleanPot=L=>{const A=(Array.isArray(L)?L:[]).slice(0,BET.most).map(cleanBet).filter(Boolean);return A.length?A:null};
const cleanDare=q=>q&&typeof q==='object'?{n:num(q.n|0,0,99)}:null;
