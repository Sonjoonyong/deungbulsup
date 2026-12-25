/* ===== 맹세: 잃는 것이 있는 대신 크게 얻는 축복 =====
   어렵게 하고 싶은 사람을 위한 것이에요. 고를 때 둘 중 한 번꼴로 카드 아래에 한 줄이 더 나와요(me.oath).
   얻는 힘은 보통 축복 두 단계쯤이고, 잃는 것은 이번 판 내내 이어져요. 단계마다 판이 끝날 때 빛조각도 더 받아요.
   얻는 피해는 날 선 달빛과 더해져서(곱하지 않고) 오래 쌓여도 한없이 커지지 않아요. */
const OATH={every:.5,light:.05,most:.5,hp:25,breath:.4,hpMin:30};
Object.assign(BLESS,{
  oGlass:{n:'유리 심장',g:'맹세',m:3,d:l=>`피해가 ${25*l}% 증가하고, 최대 체력이 ${OATH.hp*l} 감소합니다.`,i:'M12 20C4 14 3 9 6 6q4-2 6 2 2-4 6-2c3 3 2 8-6 14M12 8l-2 4 3 2-2 5'},
  oHurry:{n:'성급한 손',g:'맹세',m:3,d:l=>`스킬 쿨타임이 ${15*l}% 감소하고, 받는 피해가 ${10*l}% 증가합니다.`,i:'M7 3h10M7 21h10M8 3c0 6 8 8 8 18M16 3c0 6-8 8-8 18M3 9l2 3-2 3M21 9l-2 3 2 3'},
  oBlood:{n:'피 묻은 칼날',g:'맹세',m:2,d:l=>`기본 공격 속도가 ${30*l}% 증가하고, 스킬을 쓸 때마다 체력을 ${6*l} 잃습니다. 체력은 1 아래로 줄지 않습니다.`,i:'M4 20L16 8l3-5 2 2-5 3L8 20zM18 14c2 3 3 4 3 5a3 3 0 0 1-6 0c0-1 1-2 3-5'},
  oDry:{n:'마른 샘',g:'맹세',m:2,d:l=>`궁극기 게이지 충전 속도가 ${50*l}% 증가하고, 받는 회복이 ${30*l}% 감소합니다.`,i:'M4 16q8 5 16 0M12 3c3 4 5 6 5 8M12 3c-3 4-5 6-5 8M4 4l16 16'},
  oHeavy:{n:'무거운 갑옷',g:'맹세',m:2,d:l=>`받는 피해가 ${18*l}% 감소하고, 이동 속도가 ${10*l}% 감소합니다.`,i:'M5 5l7-2 7 2v6c0 5-3 8-7 10-4-2-7-5-7-10zM5 11h14M12 3v18'},
  oEdge:{n:'벼랑 끝 걸음',g:'맹세',m:1,d:()=>'저스트 회피에 성공하면 5초 동안 피해가 60% 증가합니다. 대신 구르기 쿨타임이 1초 늘어납니다.',i:'M2 9h9v12M11 9l3 4-2 3 3 5M17 3a2 2 0 1 0 .1 0M17 8v4l3 3'},
  oAlone:{n:'홀로 선 등불',g:'맹세',m:1,d:()=>'피해가 30% 증가하지만, 보호막을 받을 수 없습니다.',i:'M9 8h6l1 9H8zM12 8V4M9 21h6M4 7L2 5M20 7l2-2M12 11v3'},
  oBreath:{n:'한 줄기 숨',g:'맹세',m:1,d:()=>'피해가 60% 증가하고, 최대 체력이 40% 감소합니다.',i:'M3 12h4l2-7 4 14 2-7h6'}});
HUES.맹세='#ff6b5c';me.oath=null;
const OATHS=Object.keys(BLESS).filter(k=>BLESS[k].g==='맹세'),plain=k=>BLESS[k].g!=='금빛'&&BLESS[k].g!=='맹세';
const oathN=()=>OATHS.reduce((a,k)=>a+(me.bl[k]|0),0),oathLight=()=>1+Math.min(OATH.most,OATH.light*(tally.oath|0));
/* 최대 체력이 줄어드는 양. extraHp에 더해져요 */
const oathHp=h=>(h-=OATH.hp*(me.bl.oGlass|0),h-(me.bl.oBreath?Math.round((JOBS[me.r].hp+h)*OATH.breath):0));
const oathPow=e=>.25*bl(e,'oGlass')+.3*bl(e,'oAlone')+.6*bl(e,'oBreath')+((e.brink||0)>now()?.6:0);
/* 보기: 0이면 이번에는 없어요 */
const oathOk=k=>k===0||k&&(me.bl[k]|0)<BLESS[k].m;
function oathFor(){if(novice()||Math.random()>=OATH.every)return 0;const L=OATHS.filter(k=>(me.bl[k]|0)<BLESS[k].m);return L[Math.random()*L.length|0]||0}
const oathNow=()=>oathOk(me.oath)?me.oath:me.oath=oathFor();
function oathRow(){
  const k=oathNow();if(!k)return null;const q=BLESS[k],l=(me.bl[k]|0)+1,b=document.createElement('button');b.type='button';b.className='bet oath';b.style.setProperty('--h',HUES.맹세);
  b.innerHTML=`${svg(q.i)}<b>맹세</b><span><u>${q.n}${q.m>1?` ${l}단계`:''}</u>. ${q.d(l)}</span>${touch?'':'<kbd>5</kbd>'}`;b.onclick=()=>takeBless(4);return b}
function takeOath(){const k=oathNow();if(!k||me.picks<=0)return;me.picks--;me.offer=me.bet=me.oath=null;me.acted=1;tally.oath++;grant(k);me.hp=Math.min(me.hp,maxHp(me));toast(`맹세 완료: ${BLESS[k].n}. 빛조각을 ${Math.round((oathLight()-1)*100)}% 더 받습니다`);stash();askBless()}
