/* ===== 축복: 방을 깰 때마다 각자 하나씩 고르는 힘 =====
   n=이름, g=갈래, m=최대 단계, d(단계)=설명, i=그림. 효과는 아래 bl(누구, 이름)을 쓰는 곳에 있어요. */
const BLESS={
  edge:{n:'날 선 달빛',g:'공격',m:3,d:l=>`모든 공격의 피해가 ${15*l}% 증가해요.`,i:'M5 19L17 5l2 0 0 2L7 19zM5 15l4 4'},
  haste:{n:'산들바람 손',g:'공격',m:3,d:l=>`기본 공격을 ${12*l}% 더 자주 해요.`,i:'M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5'},
  crit:{n:'별빛 급소',g:'공격',m:3,d:l=>`${10*l}% 확률로 피해가 2배가 돼요.`,i:'M12 3l2.4 6.2L21 10l-5 4.3L17.6 21 12 17.3 6.4 21 8 14.3 3 10l6.600-.8z'},
  burn:{n:'옮겨붙는 불씨',g:'불꽃',m:3,d:l=>`공격이 맞은 적이 3초 동안 불타며 1초마다 ${5*l}의 피해를 받아요.`,i:'M12 21c-4 0-7-3-6-7 1-3 3-4 3-7 3 1 4 3 4 5 1-1 1-2 1-3 3 2 4 4 4 6 0 4-3 6-6 6z'},
  spark:{n:'번개꽃',g:'불꽃',m:3,d:l=>`공격이 맞으면 20% 확률로 번개가 가까운 적 ${l+1}명에게 14의 피해를 줘요.`,i:'M13 2L5 13h6l-1 9 9-12h-6z'},
  blast:{n:'터지는 꽃가루',g:'불꽃',m:3,d:l=>`적이 쓰러지면 터지며 주변 적에게 ${16*l}의 피해를 줘요.`,i:'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3'},
  bind:{n:'덩굴 손길',g:'덩굴',m:2,d:l=>`강한 공격이 맞은 적을 ${l===1?'1':'1.6'}초 속박해요. 같은 적은 5초에 한 번이에요.`,i:'M4 20C4 10 20 14 20 4M7 13l-3-2M12 11l1-4M16 9l4 1'},
  thorn:{n:'가시 덤불',g:'덩굴',m:3,d:l=>`맞으면 주변 적에게 ${18*l}의 피해를 돌려줘요.`,i:'M12 21V8M12 14l-6-4M12 11l6-4M12 18l6-4M6 10l-1-4M18 7l1-4M12 8l-2-5'},
  bark:{n:'단단한 껍질',g:'덩굴',m:3,d:l=>`받는 피해가 ${10*l}% 감소해요.`,i:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'},
  ring:{n:'굵은 나이테',g:'생명',m:3,d:l=>`최대 체력이 ${25*l} 늘어요.`,i:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 11v2'},
  dew:{n:'아침 이슬',g:'생명',m:3,d:l=>`적이 쓰러질 때마다 체력을 ${4*l} 회복해요.`,i:'M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11M9 14a3 3 0 0 0 3 3'},
  root:{n:'촉촉한 뿌리',g:'생명',m:2,d:l=>`받는 회복량이 ${25*l}% 증가해요.`,i:'M12 3v10M12 13c-1 4-5 3-7 7M12 13c1 4 5 3 7 7M12 13v8M9 6l3 3 3-3'},
  veil:{n:'등불막',g:'생명',m:3,d:l=>`방에 들어갈 때 피해를 ${30*l}까지 막는 보호막을 받아요.`,i:'M3 18a9 9 0 0 1 18 0zM12 9v5M9.500 12h5'},
  last:{n:'마지막 불씨',g:'생명',m:1,d:()=>'방마다 한 번, 쓰러질 피해를 받아도 체력 1로 버티고 2초 동안 무적이 돼요.',i:'M12 21c-3 0-5-2-4-5 1-2 2-3 2-5 3 1 6 4 6 6 0 3-2 4-4 4zM12 3v3M5 6l2 2M19 6l-2 2'},
  fox:{n:'여우 걸음',g:'바람',m:3,d:l=>`이동 속도가 ${8*l}% 증가해요.`,i:'M3 17h7l3-5 4 1 4-3M6 13h4M3 9h6M17 13l2 5'},
  plume:{n:'깃털 발',g:'바람',m:1,d:()=>'공중에서 한 번 더 점프할 수 있어요.',i:'M5 20C5 10 12 4 20 4c0 8-6 14-14 14M5 20l8-9'},
  clear:{n:'맑은 샘',g:'바람',m:3,d:l=>`액티브 스킬의 쿨타임이 ${10*l}% 감소해요.`,i:'M12 4a8 8 0 1 0 8 8M12 8v4l3 2M16 3l4 1-1 4'},
  wick:{n:'타오르는 심지',g:'바람',m:3,d:l=>`궁극기 게이지가 ${20*l}% 더 빨리 차요.`,i:'M8 21h8M9 21v-8h6v8M12 13v-3M12 10c-2-1-2-4 0-7 2 3 2 6 0 7'}};
const HUES={공격:'#d0acff',불꽃:'#ff9477',덩굴:'#b9f29a',생명:'#ffb7c5',바람:'#7fdcff'};
me.bl={};me.picks=0;me.offer=null;
const bl=(e,k)=>(e===me||e===bot)&&me.bl[k]||0; // 연습 친구도 내 축복을 같이 써요
const extraHp=()=>25*(me.bl.ring||0)+(typeof GIFT==='undefined'?0:giftHp());
function offer(){ // 보기 셋: 최대 단계인 것은 빼고, 이미 고른 것은 조금 더 자주 나와요
  const pool=Object.keys(BLESS).filter(k=>(me.bl[k]||0)<BLESS[k].m&&!(k==='plume'&&me.r==='hunter'&&me.bl.plume)),out=[];
  while(out.length<3&&pool.length){let s=pool.reduce((a,k)=>a+(me.bl[k]?1.6:1),0)*Math.random(),i=0;for(;i<pool.length-1;i++){s-=me.bl[pool[i]]?1.6:1;if(s<=0)break}
    const k=pool.splice(i,1)[0];if(out.filter(q=>BLESS[q].g===BLESS[k].g).length<2||pool.length<2)out.push(k)}
  return out}
function askBless(force){
  const box=$('bless');$('blessB').hidden=!me.in||me.picks<=0;$('blessB').textContent=`축복 ${me.picks}`;
  if(me.picks<=0||!me.in||!(R.clear||camp()||R.d===1||force)){box.hidden=true;return}
  if(!me.offer)me.offer=offer();if(!me.offer.length){me.picks=0;box.hidden=true;return}
  $('blessN').textContent=me.picks>1?`축복을 고르세요 · ${me.picks}번 남음`:'축복을 고르세요';
  $('cards').replaceChildren(...me.offer.map((k,i)=>{const q=BLESS[k],l=(me.bl[k]||0)+1,b=document.createElement('button');b.type='button';b.style.setProperty('--h',HUES[q.g]);
    b.innerHTML=`${svg(q.i)}<b>${q.n}</b><i>${q.g}${q.m>1?` · ${l}단계`:''}</i><span>${q.d(l)}</span>${touch?'':`<kbd>${i+1}</kbd>`}`;b.onclick=()=>takeBless(i);return b}));
  box.hidden=false}
function takeBless(i){const k=me.offer?.[i];if(!k)return;const h0=maxHp(me);me.bl[k]=(me.bl[k]||0)+1;me.mh=extraHp();me.hp+=me.down?0:maxHp(me)-h0;if(bot){bot.mh=me.mh}
  me.picks--;me.offer=null;me.acted=1;toast(`${BLESS[k].n} 축복을 받았어요`);chime(4);chime(5,.7);burst(me.x,me.y-40,HUES[BLESS[k].g],22);askBless()}
function clearBless(){me.bl={};me.picks=0;me.offer=null;me.mh=extraHp();me.hp=Math.min(me.hp,maxHp(me));if(bot)bot.mh=me.mh;askBless()}
$('blessB').onclick=()=>{$('blessB').blur();askBless($('bless').hidden)};
