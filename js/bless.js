/* ===== 축복: 방을 깰 때마다 각자 하나씩 고르는 힘 =====
   n=이름, g=갈래, m=최대 단계, d(단계)=설명, i=그림. 효과는 아래 bl(누구, 이름)을 쓰는 곳에 있어요. */
const BLESS={
  edge:{n:'날 선 달빛',g:'공격',m:3,d:l=>`모든 공격의 피해가 ${15*l}% 증가합니다.`,i:'M5 19L17 5l2 0 0 2L7 19zM5 15l4 4'},
  haste:{n:'산들바람 손',g:'공격',m:3,d:l=>`기본 공격 속도가 ${15*l}% 증가합니다.`,i:'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5'},
  crit:{n:'별빛 급소',g:'공격',m:3,d:l=>`${10*l}% 확률로 피해가 2배가 됩니다.`,i:'M12 3l2.4 6.2L21 10l-5 4.3L17.6 21 12 17.3 6.4 21 8 14.3 3 10l6.600-.8z'},
  burn:{n:'옮겨붙는 불씨',g:'불꽃',m:3,d:l=>`공격이 적중한 적이 3초 동안 불타며 1초마다 ${5*l}의 피해를 받습니다.`,i:'M12 21c-4 0-7-3-6-7 1-3 3-4 3-7 3 1 4 3 4 5 1-1 1-2 1-3 3 2 4 4 4 6 0 4-3 6-6 6z'},
  spark:{n:'번개꽃',g:'불꽃',m:3,d:l=>`공격이 적중하면 25% 확률로 번개가 적 ${l+1}명에게 20의 피해를 줍니다.`,i:'M13 2L5 13h6l-1 9 9-12h-6z'},
  blast:{n:'터지는 꽃가루',g:'불꽃',m:3,d:l=>`적을 처치하면 폭발하며 주변 적에게 ${24*l}의 피해를 줍니다.`,i:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3'},
  bind:{n:'덩굴 손길',g:'덩굴',m:2,d:l=>`강한 공격이 적중한 적을 ${l===1?'1':'1.6'}초 속박합니다. 같은 적에게는 5초마다 발동합니다.`,i:'M4 20C4 10 20 14 20 4M7 13l-3-2M12 11l1-4M16 9l4 1'},
  thorn:{n:'가시 덤불',g:'덩굴',m:3,d:l=>`피해를 받으면 주변 적에게 ${18*l}의 피해를 되돌려줍니다.`,i:'M12 21V8M12 14l-6-4M12 11l6-4M12 18l6-4M6 10l-1-4M18 7l1-4M12 8l-2-5'},
  bark:{n:'단단한 껍질',g:'덩굴',m:3,d:l=>`받는 피해가 ${10*l}% 감소합니다.`,i:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'},
  ring:{n:'굵은 나이테',g:'생명',m:3,d:l=>`최대 체력이 ${30*l} 증가합니다.`,i:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 11v2'},
  dew:{n:'아침 이슬',g:'생명',m:3,d:l=>`적을 처치할 때마다 체력을 ${6*l} 회복합니다.`,i:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11M9 14a3 3 0 0 0 3 3'},
  veil:{n:'등불막',g:'생명',m:3,d:l=>`방에 입장할 때 피해를 ${30*l}까지 막는 보호막을 얻습니다.`,i:'M3 18a9 9 0 0 1 18 0zM12 9v5M9.500 12h5'},
  last:{n:'마지막 불씨',g:'생명',m:1,d:()=>'방마다 한 번, 치명적인 피해를 받아도 체력 1로 버티고 2초 동안 무적이 됩니다.',i:'M12 21c-3 0-5-2-4-5 1-2 2-3 2-5 3 1 6 4 6 6 0 3-2 4-4 4zM12 3v3M5 6l2 2M19 6l-2 2'},
  fox:{n:'여우 걸음',g:'바람',m:3,d:l=>`이동 속도가 ${10*l}% 증가합니다.`,i:'M3 17h7l3-5 4 1 4-3M6 13h4M3 9h6M17 13l2 5'},
  plume:{n:'깃털 발',g:'바람',m:1,d:()=>'공중에서 한 번 더 점프할 수 있습니다.',i:'M5 20C5 10 12 4 20 4c0 8-6 14-14 14M5 20l8-9'},
  clear:{n:'맑은 샘',g:'바람',m:3,d:l=>`스킬 쿨타임이 ${10*l}% 감소합니다.`,i:'M12 4a8 8 0 1 0 8 8M12 8v4l3 2M16 3l4 1-1 4'},
  wick:{n:'타오르는 심지',g:'바람',m:3,d:l=>`궁극기 게이지 충전 속도가 ${20*l}% 증가합니다.`,i:'M8 21h8M9 21v-8h6v8M12 13v-3M12 10c-2-1-2-4 0-7 2 3 2 6 0 7'},
  gap:{n:'틈새의 눈',g:'공격',m:3,d:l=>`기절하거나 무력화된 적에게 주는 피해가 ${18*l}% 증가합니다.`,i:'M3 12c4-6 14-6 18 0c-4 6-14 6-18 0M12 9.500a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M12 2v3M12 19v3'},
  knot:{n:'맺은 빛',g:'바람',m:2,d:l=>`내가 연계를 발동하면 스킬 쿨타임이 ${1.2*l}초 감소하고 체력을 ${6*l} 회복합니다.`,i:'M8 8a4 4 0 1 0 0 8c4 0 4-8 8-8a4 4 0 1 1 0 8c-4 0-4-8-8-8'},
  hearth:{n:'모닥불 곁',g:'생명',m:2,d:l=>`아군이 가까이 있으면 받는 피해가 ${9*l}% 감소합니다.`,i:'M12 14c-3 0-4-2-3-4 1-2 3-3 3-6 3 2 4 4 4 6 0 3-2 4-4 4M4 20l16-3M4 17l16 3'},
  /* 짝: 두 축복(two)을 모두 가지면 나와요. 둘의 힘이 합쳐져요 */
  xVine:{n:'타는 덩굴',g:'짝',two:['burn','bind'],m:1,d:()=>'속박된 적은 불꽃 피해를 4배로 받습니다.',i:'M5 21C5 12 19 14 19 4M12 13c-1-2 0-4 2-6M8 16l-3-2M16 9l4 1'},
  xStorm:{n:'먹구름',g:'짝',two:['spark','crit'],m:1,d:()=>'별빛 급소가 발동하면 번개가 반드시 나가고, 번개 피해가 2배가 됩니다.',i:'M6 12a4 4 0 0 1 1-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7zM12 12l-2 5h4l-2 5'},
  xRoot:{n:'깊은 뿌리',g:'짝',two:['dew','ring'],m:1,d:()=>'체력이 가득할 때 받는 회복이 보호막으로 전환되어 50까지 쌓입니다.',i:'M12 3v9M12 12c0 5-5 4-7 9M12 12c0 5 5 4 7 9M12 12v9M8 5h8'},
  xRun:{n:'달리는 칼날',g:'짝',two:['fox','edge'],m:1,d:()=>'이동하는 동안 주는 피해가 25% 증가합니다.',i:'M9 19L21 7l0-3-3 0L6 16M6 13l5 5M2 8h7M2 12h4'},
  xThorn:{n:'가시 갑옷',g:'짝',two:['thorn','bark'],m:1,d:()=>'가시 덤불의 피해가 2배가 되고, 나를 공격한 적을 1초 속박합니다. 같은 적에게는 5초마다 발동합니다.',i:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM12 7v9M9 10l3 2M15 12l-3 2'},
  xBoom:{n:'불꽃놀이',g:'짝',two:['blast','burn'],m:1,d:()=>'터지는 꽃가루의 범위가 1.5배로 넓어지고, 휘말린 적이 불탑니다.',i:'M12 12h.1M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.500L18 18M18 6l-2.500 2.5M8.500 15.500L6 18'},
  xWick:{n:'꺼지지 않는 심지',g:'짝',two:['haste','wick'],m:1,d:()=>'기본 공격이 적중할 때마다 궁극기 게이지가 0.8 추가로 찹니다.',i:'M9 21v-9h6v9M7 21h10M12 12V9M12 9c-3-1-3-4 0-7 3 3 3 6 0 7M4 6l2 1M20 6l-2 1'},
  xRoof:{n:'한 지붕 아래',g:'짝',two:['hearth','veil'],m:1,d:()=>'아군이 가까이 있으면 8초마다 피해를 25까지 막는 보호막을 얻습니다.',i:'M3 12L12 4l9 8M6 10v10h12V10M9.500 16a1.500 1.500 0 1 0 0-.1M14.500 16a1.500 1.500 0 1 0 0-.1'},
  /* 전설: 도전 과제(lock)를 이루면 그때부터 가끔 나와요 */
  orbit:{n:'맴도는 등불',g:'전설',m:1,lock:'kill1',d:()=>'등불 세 개가 내 주위를 돌며 닿은 적에게 11의 피해를 줍니다.',i:'M12 8v8M9 9h6v6H9zM3 12a9 4 0 1 0 18 0 9 4 0 1 0-18 0'},
  meteor:{n:'소원 별',g:'전설',m:1,lock:'gold',d:()=>'전투 중 6초마다 별이 떨어져 가장 튼튼한 적과 그 주변에 46의 피해를 줍니다.',i:'M15 9l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1zM3 3l7 7M3 9l4 4M9 3l4 4'},
  echo:{n:'메아리 숲',g:'전설',m:1,lock:'altar',d:()=>'스킬을 두 번 쓸 때마다 같은 스킬이 한 번 더 발동합니다.',i:'M4 12a8 8 0 0 1 8-8M8 12a4 4 0 0 1 4-4M12 12h.1M20 12a8 8 0 0 1-8 8M16 12a4 4 0 0 1-4 4'},
  feast:{n:'빛을 마시는 뿌리',g:'전설',m:1,lock:'reso',d:()=>'공격과 스킬로 준 피해의 9%만큼 체력을 회복합니다. 1초에 최대 체력의 6%까지 회복합니다.',i:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11M12 10v8M8 14h8'},
  /* 직업마다 셋: 그 직업일 때만 나와요 */
  gWall:{j:'guard',n:'두꺼운 방벽',m:2,d:l=>`빛의 방벽이 막는 피해가 ${20*l} 증가합니다.`},
  gBash:{j:'guard',n:'넓은 방패',m:2,d:l=>`방패 치기의 사거리가 늘어나고 피해가 ${40*l}% 증가합니다.`},
  gRoar:{j:'guard',n:'천둥 같은 외침',m:2,d:l=>`나를 봐!를 사용하면 주변 적에게 ${30*l}의 피해를 줍니다.`},
  sAfter:{j:'stone',n:'여진',m:2,d:l=>`땅 울리기 뒤에 여진이 두 번 이어져 ${9+7*l}씩 피해를 줍니다.`},
  sBoil:{j:'stone',n:'달아오른 바위',m:2,d:l=>`돌갑옷이 유지되는 동안 주변 적에게 1초마다 ${14*l}의 피해를 줍니다.`},
  sRage:{j:'stone',n:'묵은 분노',m:2,d:l=>`되갚기로 강화된 공격의 피해가 ${2+l}배가 됩니다.`},
  hTwin:{j:'hunter',n:'쌍둥이 화살',m:2,d:l=>`활쏘기가 화살을 ${l}발 더 발사합니다.`},
  hPierce:{j:'hunter',n:'뚫는 촉',m:1,d:()=>'활쏘기 화살이 적을 관통합니다.'},
  hRhythm:{j:'hunter',n:'사냥의 흐름',m:2,d:l=>`적을 처치할 때마다 스킬 쿨타임이 ${(.8*l).toFixed(1)}초 감소합니다.`},
  aChain:{j:'shade',n:'이어지는 그림자',m:1,d:()=>'내가 피해를 준 적이 쓰러지면 그림자 걸음의 쿨타임이 초기화됩니다.'},
  aMoon:{j:'shade',n:'커지는 달무리',m:2,d:l=>`달무리 베기의 범위가 넓어지고 피해가 ${35*l}% 증가합니다.`},
  aDrain:{j:'shade',n:'달빛 흡수',m:2,d:l=>`세 번째 베기가 적중하면 체력을 ${4*l} 회복합니다.`},
  bBloom:{j:'herb',n:'가시 꽃밭',m:2,d:l=>`치유 꽃밭의 지속 시간이 ${2*l}초 늘어나고, 꽃밭 위의 적에게 1초마다 ${12*l}의 피해를 줍니다.`},
  bSeed:{j:'herb',n:'씨앗 한 줌',m:1,d:()=>'씨앗을 한 번에 세 개 던집니다.'},
  bCare:{j:'herb',n:'포근한 잎',m:2,d:l=>`새순 감싸기가 피해를 ${25*l}까지 막는 보호막도 부여합니다.`},
  cEcho:{j:'bard',n:'메아리',m:2,d:l=>`음파가 적을 관통하고 사거리가 ${40*l}% 증가합니다.`},
  cBeat:{j:'bard',n:'긴 후렴',m:2,d:l=>`응원가의 지속 시간이 ${3*l}초 증가합니다.`},
  cRing:{j:'bard',n:'부서지는 화음',m:2,d:l=>`위로의 노래가 주변 적에게 ${24*l}의 피해를 줍니다.`},
  tHeavy:{j:'sword',n:'무거운 칼날',m:2,d:l=>`내려찍기와 모아 베기의 피해가 ${5*l}% 증가하고, 한 번에 여럿을 벨 때 나머지 적이 입는 피해가 ${40+10*l}%로 늘어납니다.`},
  tCleave:{j:'sword',n:'길게 가르기',m:2,d:l=>`파고들어 가르기의 거리가 늘어나고 피해가 ${10*l}% 증가합니다.`},
  tParry:{j:'sword',n:'되받는 힘',m:2,d:l=>`되받아 베기의 피해가 ${10*l}% 증가하고, 막아 내면 체력을 ${8*l} 회복합니다.`}};
for(const k in BLESS)if(BLESS[k].j){BLESS[k].g=JOBS[BLESS[k].j].n;const s=JOBS[BLESS[k].j];BLESS[k].i={gWall:s.s[0].i,gBash:s.a.i,gRoar:s.s[1].i,sAfter:s.s[0].i,sBoil:s.s[1].i,sRage:s.a.i,hTwin:s.a.i,hPierce:s.s[1].i,hRhythm:s.s[0].i,aChain:s.s[0].i,aMoon:s.s[1].i,aDrain:s.a.i,bBloom:s.s[0].i,bSeed:s.a.i,bCare:s.s[1].i,cEcho:s.a.i,cBeat:s.s[1].i,cRing:s.s[0].i,tHeavy:s.a.i,tCleave:s.s[0].i,tParry:s.s[1].i}[k]}
const hueOf=q=>q.j?'#ffd569':HUES[q.g];
const HUES={공격:'#d0acff',불꽃:'#ffc46b',덩굴:'#b9f29a',생명:'#d9c2ff',바람:'#7fdcff',전설:'#ffe98a',짝:'#ffc270'};
me.bl={};me.picks=0;me.offer=null;
const bl=(e,k)=>(e===me||e===bot)&&(!BLESS[k]?.j||BLESS[k].j===e.r)&&me.bl[k]||0; // 연습 친구도 내 축복을 같이 써요
/* 공명: 같은 갈래를 합쳐 3단계 모으면 켜져요 */
const RESO={공격:'다섯 번째 공격마다 피해가 2배가 됩니다.',불꽃:'불타는 적에게 주는 피해가 20% 증가하고, 처치하면 불이 옮겨붙습니다.',덩굴:'체력이 절반 아래일 때 받는 피해가 30% 감소합니다.',생명:'전투 중 체력이 서서히 회복됩니다.',바람:'스킬을 사용하면 20% 확률로 쿨타임이 초기화됩니다.',직업:'궁극기를 사용해도 게이지가 25% 남습니다.'};
const kin=k=>BLESS[k].j?'직업':BLESS[k].lock||BLESS[k].two||BLESS[k].mix||!RESO[BLESS[k].g]?null:BLESS[k].g,kinSum=c=>Object.entries(me.bl).reduce((a,[k,l])=>a+(c&&kin(k)===c?l:0)+(c&&BLESS[k].mix?BLESS[k].mix.filter(z=>z===c).length*2:0),0); // 합친 축복은 두 갈래에 둘씩 남아요
const resoAny=c=>kinSum(c)>=3,reso=(e,c)=>(e===me||e===bot&&c!=='직업')&&resoAny(c);
const extraHp=()=>(h=>typeof quizHp==='undefined'?h:quizHp(h))(oathHp(30*(me.bl.ring||0)+(typeof pwHp==='undefined'?0:pwHp())-(me.cut||0)+(typeof GIFT==='undefined'?0:giftHp())));
const wt=k=>(me.bl[k]?1.6:1)*(BLESS[k].j?2.2:1)*(BLESS[k].two?7:1);
const EASY=['edge','haste','crit','ring','dew','bark','fox'];
/* 가까이에 아군이 있는지 */
const cosy=e=>fighters().some(o=>o!==e&&!o.down&&Math.hypot(o.x-e.x,o.y-e.y)<260);
const paired=k=>!BLESS[k].two||BLESS[k].two.every(z=>me.bl[z]);
function offer(){ // 보기 셋: 최대 단계인 것은 빼고, 이미 고른 것은 조금 더 자주 나와요
  const pool=Object.keys(BLESS).filter(k=>plain(k)&&!BLESS[k].mix&&!pwShut(k)&&!me.gone.includes(k)&&(!BLESS[k].lock||save.feats[BLESS[k].lock])&&paired(k)&&(!BLESS[k].j||BLESS[k].j===me.r)&&(me.bl[k]||0)<capOf(k)&&(!novice()||owned().length>1||EASY.includes(k))&&!(k==='plume'&&me.r==='hunter'&&me.bl.plume)),out=[];
  while(out.length<3&&pool.length){let s=pool.reduce((a,k)=>a+wt(k),0)*Math.random(),i=0;for(;i<pool.length-1;i++){s-=wt(pool[i]);if(s<=0)break}
    const k=pool.splice(i,1)[0];if(out.filter(q=>BLESS[q].g===BLESS[k].g).length<2||pool.length<2)out.push(k)}
  return out}
function askBless(force){
  const box=$('bless');$('cards').className='';$('meltB').hidden=true;meltOn=0;const due=formDue(),pot=meltReady();$('blessB').hidden=!me.in||me.picks<=0&&!due&&!pot&&!me.pot;$('blessB').textContent=due>9?'스킬 진화':due?'스킬 변형':me.pot?'내기':me.picks>0?`축복 ${me.picks}`:'축복 융합';
  if(toss&&me.in&&!camp()){showToss();return}
  if(relicDue()){$('blessB').hidden=false;$('blessB').textContent='유물 선택';if(R.clear||force){showRelics();return}}
  if(pwDue()){$('blessB').hidden=false;$('blessB').textContent='큰 축복';if(R.clear||force){showPaths();return}}
  const F=me.in&&(R.clear||force||R.d===1)?formDue():0;if(F){showForms(F);return}
  if(me.pot&&me.in&&(R.clear||force||R.d===1)){showPot();return}
  if(me.deals&&me.in&&me.picks<=0){showDeals();return}
  if(me.in&&me.picks<=0&&!due){if(voteDue()&&TL.woke){$('blessB').hidden=false;$('blessB').textContent=TL.vote<0?'등불 투표':'투표 바꾸기'}if(showVote(force))return}
  if(me.picks<=0&&pot&&force){showMelt();return}
  if(me.picks<=0||!me.in||!(R.clear||camp()||R.d===1||force)){box.hidden=true;return}
  const fresh=!me.offer||!betOk(me.bet)||!oathOk(me.oath);if(!me.offer)me.offer=offer();if(!me.offer.length&&!betNow()){me.picks=0;box.hidden=true;return}
  $('blessN').textContent=me.picks>1?`축복 선택 · ${me.picks}번 남음`:'축복 선택';
  $('blessL').textContent=Object.keys(RESO).filter(c=>kinSum(c)>(novice()?1:0)).map(c=>resoAny(c)?`${c} 공명`:`${c} ${kinSum(c)}/3`).join(' · ');
  $('cards').replaceChildren(...me.offer.map((k,i)=>{const q=BLESS[k],l=(me.bl[k]||0)+1,b=document.createElement('button');b.type='button';b.style.setProperty('--h',hueOf(q));
    b.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>${q.two?q.two.map(z=>BLESS[z].n).join(' + '):q.g}${q.m>1?` · ${l}단계`:''}</i><span>${linkText(k,l)}</span>${kinSum(kin(k))===2?`<em>${kin(k)} 공명! ${RESO[kin(k)]}</em>`:''}${touch?'':`<kbd>${i+1}</kbd>`}`;b.onclick=()=>takeBless(i);return b}),...[betRow(),oathRow()].filter(Boolean));
  $('meltB').hidden=!pot;box.hidden=false;if(fresh&&R.clear)stash()}
/* 쉼터와 샘: 셋 중 하나를 골라요 */
const HEAL=p=>{me.hp=Math.min(maxHp(me),me.hp+maxHp(me)*p);pop(me.x,me.y-158,'회복','#b9f29a',1)},owned=()=>Object.keys(me.bl).filter(k=>plain(k)&&me.bl[k]<capOf(k)&&!pwShut(k));
const DEALS={
  rest:{n:'푹 쉬기',c:'#d9c2ff',d:'체력을 모두 회복합니다.',i:'M12 3v10M12 13c-1 4-5 3-7 7M12 13c1 4 5 3 7 7M12 13v8M9 6l3 3 3-3',go(){HEAL(deep(5)?.5:1)}},
  gift:{n:'등불에 빌기',c:'#ffe2a0',d:'축복 1개를 선택합니다.',i:BLESS.wick.i,go(){me.picks++}},
  grow:{n:'축복 돌보기',c:'#b9f29a',d:'보유한 축복 1개가 한 단계 강화됩니다.',i:BLESS.thorn.i,ok:()=>owned().length,go(){const L=owned(),k=L[Math.random()*L.length|0];me.bl[k]++;me.mh=extraHp();soon(.1,()=>toast(`${BLESS[k].n}: ${me.bl[k]}단계로 강화`))}},
  blood:{n:'생명을 바치기',c:'#ffc46b',d:'이번 모험 동안 최대 체력이 20 감소합니다. 대신 축복 2개를 선택합니다.',i:BLESS.ring.i,go(){me.cut=(me.cut||0)+20;me.mh=extraHp();me.hp=Math.min(me.hp,maxHp(me));me.picks+=2}},
  fury:{n:'검은 물 마시기',c:'#d0acff',d:'이번 모험 동안 주는 피해가 25%, 받는 피해가 15% 증가합니다.',i:BLESS.dew.i,go(){me.fury=(me.fury||0)+.25}},
  sack:{n:'축복 꾸러미',c:'#ffd569',d:'축복 2개를 선택합니다. 이번 모험에서 받을 빛조각이 50 감소합니다.',i:BLESS.wick.i,go(){me.debt=(me.debt||0)+50;me.picks+=2}},
  brew:{n:'뿌리 물약',c:'#d9c2ff',d:'이번 모험 동안 최대 체력이 30 증가합니다. 받을 빛조각이 25 감소합니다.',i:BLESS.ring.i,go(){me.debt=(me.debt||0)+25;me.cut=(me.cut||0)-30;me.mh=extraHp();me.hp=Math.min(maxHp(me),me.hp+30)}},
  chat:{n:'이야기 듣기',c:'#97fadf',d:'잠시 쉬어 갑니다. 체력을 25% 회복하고 빛조각 10개를 받습니다.',i:BLESS.clear.i,go(){me.debt=(me.debt||0)-10;HEAL(.25)}},
  sip:{n:'맑은 물 마시기',c:'#7fdcff',d:'체력을 40% 회복합니다.',i:BLESS.clear.i,go(){HEAL(.4)}}};
const dealsFor=()=>(R.k==='rest'?['rest','gift','grow']:R.k==='trade'?['sack','brew','chat']:R.k==='dice'?['stake','coins','dare','watch']:['blood','fury','sip']).filter(k=>!DEALS[k].ok||DEALS[k].ok());
function showDeals(){$('blessL').textContent='';$('blessN').textContent=R.k==='rest'?'쉼터 · 하나를 선택하세요':R.k==='trade'?'상인 · 하나를 선택하세요':R.k==='dice'?'도깨비가 내기를 제안합니다':'샘 · 하나를 선택하세요';$('cards').replaceChildren(...me.deals.map((k,i)=>{const q=DEALS[k],b=document.createElement('button');b.type='button';if(k==='watch')b.className='bet';b.style.setProperty('--h',q.c);b.innerHTML=`${svg(q.i)}<b>${q.n}</b><span>${q.d}</span>${touch?'':`<kbd>${i+1}</kbd>`}`;b.onclick=()=>takeBless(i);return b}));$('bless').hidden=false}
function takeBless(i){if(toss)return;
  if(meltOn){meltTap(i);return}
  if(relicDue()){takeRelic(i);return}
  if(pwDue()){takePath(i);return}
  if(voteOpen()&&me.picks<=0&&!formDue()){castVote(i);return}
  if(formDue()){takeForm(i);return}if(me.pot){takePot(i);return}if(me.deals&&me.picks<=0){const k=me.deals[i];if(!k)return;me.deals=null;$('bless').hidden=true;DEALS[k].go();if(bot)bot.mh=me.mh;me.acted=1;if(!toss)sfx(R.k==='trade'?'coin':R.k==='spring'?'sip':'dew');askBless();return}
  if(i===3){takeBet();return}if(i===4){takeOath();return}
  const k=me.offer?.[i];if(!k)return;me.picks--;me.offer=me.bet=me.oath=null;me.acted=1;grant(k);askBless()}
function clearBless(){clearRelics();clearPaths();clearMelt();me.bl={};me.bet=me.pot=me.dare=me.oath=toss=null;me.luck=newLuck();me.vr={};me.maxWas=0;if(me.in)skillButtons();me.picks=0;me.offer=null;me.mh=extraHp();me.hp=Math.min(me.hp,maxHp(me));if(bot)bot.mh=me.mh;askBless()}
$('blessB').onclick=()=>{$('blessB').blur();askBless($('bless').hidden)};
$('meltB').onclick=()=>{$('meltB').blur();showMelt()};
