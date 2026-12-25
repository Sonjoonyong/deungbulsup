/* ===== 나무의 선물: 빛조각으로 받는, 판이 끝나도 남는 힘 ===== */
const GIFT={
  life:{n:'깊은 뿌리',m:5,c:30,d:l=>`최대 체력이 ${8*l} 증가합니다.`},
  fang:{n:'벼린 무기',m:5,c:35,d:l=>`모든 피해가 ${4*l}% 증가합니다.`},
  first:{n:'첫 축복',m:2,c:80,d:l=>`모험을 시작할 때 축복을 ${l}개 받습니다.`},
  spare:{n:'여분의 불씨',m:2,c:90,d:l=>`모험마다 ${l}번, 쓰러져도 3초 뒤 스스로 부활합니다.`},
  hoard:{n:'밝은 눈',m:3,c:45,d:l=>`받는 빛조각이 ${20*l}% 증가합니다.`}};
const gift=k=>clamp(save.up[k]|0,0,GIFT[k].m),giftHp=()=>8*gift('life'),giftDmg=e=>e===me||e===bot?.04*gift('fang'):0,priceOf=k=>Math.round(GIFT[k].c*(1+gift(k)*.8));
function showGifts(){
  const T=$('tiers');T.hidden=!save.deep;$('tierD').hidden=!save.deep;$('tierD').textContent=`숲의 깊이: 깊을수록 적이 강해지고 빛조각을 20%씩 더 받습니다. ${save.tier?`깊이 ${save.tier}의 규칙: ${DEPTH.slice(1,save.tier+1).join('. ')}.`:'지금은 가장 얕은 숲입니다.'}`;T.replaceChildren(...Array.from({length:save.deep+1},(_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i;b.setAttribute('aria-pressed',i===save.tier);b.onclick=()=>{save.tier=i;keep();me.acted=1;showGifts()};return b}));
  $('giftN').textContent=save.light;
  $('gifts').replaceChildren(...Object.entries(GIFT).map(([k,q])=>{const l=gift(k),full=l>=q.m,b=document.createElement('button');b.type='button';b.disabled=full||save.light<priceOf(k);
    b.innerHTML=`<b>${q.n}</b><i>${l}/${q.m}</i><span>${q.d(Math.min(q.m,l+1))}</span><u>${full?'최대 단계':`빛조각 ${priceOf(k)}`}</u>`;
    b.onclick=()=>{if(full||save.light<priceOf(k))return;save.light-=priceOf(k);save.up[k]=l+1;keep();me.mh=extraHp();me.hp=maxHp(me);if(bot)bot.mh=me.mh;me.acted=1;chime(4);chime(5,.7);showGifts()};return b}))}
$('giftB').onclick=()=>{letGo();showPage('gift');$('gift').hidden=false;$('giftB').blur()};
$('giftX').onclick=()=>{$('gift').hidden=true};
$('endGo').onclick=()=>{$('end').hidden=true};
