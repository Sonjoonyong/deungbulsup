/* ===== 길: 우두머리를 이길 때마다 하나씩 고르는 큰 축복 =====
   보통 축복은 숫자를 올리고, 길은 싸우는 방식을 바꿔요. 길마다 할 일이 하나씩 있어요(심고 터뜨리기, 얼리기, 달리기, 받아치기, 심기, 구르기).
   긴 숲에서는 둘째 지역의 우두머리부터 일곱 번: 길 → 갈림 → 갈림 → 곁길 → (완성이나 곁길의 갈림) 세 번. 오늘의 숲은 첫 우두머리부터 세 번이에요.
   갈림은 a와 b 가운데 하나만. 고르지 않은 쪽은 그 판에서 막혀요. 첫 길은 가까운 갈래(near)의 축복을 4단계까지 키우고, 먼 갈래(far)의 축복은 더 나오지 않게 해요.
   가진 것은 me.pw={이름:1}, 고른 차례 그대로예요. 몇 개를 더 고를지는 이긴 우두머리 수로 셈해서(pwDue) 늦게 온 사람도 빠지지 않아요.
   길의 피해는 pwN, 회복과 보호막은 pwS로 셈해요. 숫자는 PW에서 바꿔요.
   멀티: 가진 것은 pl(번호 목록), 일어난 일은 px([순번, 종류, ...])로 알려요. 피해는 저마다 자기 화면에서만 줘요. 연습 친구에게는 길이 없어요. */
const PW={more:.25,soft:.1,hp:16,max:7,
  fire:{hold:5,max:5,big:8,n:20,near:120,full:1.5,cool:.3,pool:15,poolS:3},
  ice:{need:6,boss:10,hold:4,s:1.4,rest:7,crack:95,sh:18,spread:3,wind:3,winter:8},
  bolt:{per:9.5,n:40,hops:4,far:330,pal:.25,cool:.5,air:1.4,roll:45,fourth:130},
  rock:{max:80,least:15,k:1.9,r:235,calm:6,sh:24,firm:.75,full:1.5,face:.35,faceCd:4,hold:40,holdCd:30},
  leaf:{s:8,max:3,r:130,heal:4,n:12,link:12,gap:520,dmg:1.18,burst:105,cure:26},
  dark:{s:3,n:18,r:270,pull:340,both:1.3,pop:65,cut:75}};
/* 큰 축복 하나마다 길의 피해는 25%, 회복과 보호막은 10%씩 세지고(적의 체력도 그만큼 늘어요), 최대 체력이 16 늘어요 */
const pwGot=()=>Object.keys(me.pw).length,pwK=()=>1+PW.more*Math.max(0,pwGot()-1),pwN=n=>Math.round(n*pwK()),pwS=n=>Math.round(n*(1+PW.soft*Math.max(0,pwGot()-1))),pwHp=()=>me.pw?PW.hp*pwGot():0;
const PATHS={
  fire:{n:'불의 길',c:'#ffb45e',near:'불꽃',far:'덩굴',say:'심고 터뜨리기',i:'M12 21c-4 0-6-3-5-6 1-4 4-5 4-11 4 2 7 7 6 12-1 3-2 5-5 5M12 21c-2-1-2-4 0-6 2 2 2 5 0 6',
    0:['불의 길',()=>`적을 공격하면 불씨가 심깁니다. 다섯 개까지 쌓입니다. 스킬을 쓰면 주변 불씨가 모두 폭발해 하나에 ${pwN(PW.fire.n)}의 피해를 줍니다.`],
    '1a':['번지는 불','불씨가 심긴 적이 쓰러지면 남은 불씨가 가까운 적 둘에게 옮겨 갑니다.'],
    '1b':['깊은 불','불씨를 여덟 개까지 심을 수 있습니다. 가득 채워 터뜨리면 피해가 1.5배가 됩니다.'],
    '2a':['불꽃 웅덩이',()=>`불씨를 다섯 개 넘게 터뜨리면 그 자리가 3초 동안 불탑니다. 위의 적은 0.5초마다 ${pwN(PW.fire.pool)}의 피해를 받습니다.`],
    '2b':['되돌아오는 불','불씨가 하나 터질 때마다 스킬 쿨타임이 0.3초 감소합니다. 한 번에 최대 3초입니다.'],
    z:['마른 숲','다른 아군이 스킬을 써도 그 주변에 심어 둔 내 불씨가 폭발합니다.']},
  ice:{n:'서리의 길',c:'#bfeaff',near:'덩굴',far:'불꽃',say:'느리게 하고 얼리기',i:'M12 2v20M3.500 7l17 10M20.500 7l-17 10M12 6l-3-2M12 6l3-2M12 18l-3 2M12 18l3 2',
    0:['서리의 길','적을 공격하면 서리가 쌓여 느려집니다. 가득 쌓이면 1.4초 빙결됩니다. 보스는 빙결되는 대신 무력화 게이지가 쌓입니다. 같은 적에게는 7초마다 발동합니다.'],
    '1a':['깨지는 얼음',()=>`빙결된 적 곁에서 스킬을 쓰면 얼음이 깨지며 ${pwN(PW.ice.crack)}의 피해를 줍니다. 주변 적은 절반의 피해를 받습니다.`],
    '1b':['얼음 껍질',()=>`적이 빙결되면 나와 주변 아군이 피해를 ${pwS(PW.ice.sh)}까지 막는 보호막을 얻습니다.`],
    '2a':['긴 겨울','적이 빙결되면 주변 적에게도 서리가 절반쯤 쌓입니다.'],
    '2b':['숨 멎는 순간','공격을 준비하는 적에게는 서리가 3배로 쌓입니다. 예고를 보고 공격하세요.'],
    z:['한겨울','궁극기를 쓰면 주변의 모든 적이 1초 빙결되고, 8초 동안 서리가 2배로 쌓입니다.']},
  bolt:{n:'번개의 길',c:'#ffe98a',near:'바람',far:'생명',say:'달려서 모으고 쏘기',i:'M13 2L5 13h6l-1 9 9-12h-6zM3 5h4M2 9h3',
    0:['번개의 길',()=>`달리면 번개가 모입니다. 가득 모이면 다음 공격이 적 넷에게 이어지며 ${pwN(PW.bolt.n)}씩 피해를 줍니다.`],
    '1a':['모이는 번개','이어질 적이 부족하면 남은 번개가 모두 처음 맞은 적에게 갑니다. 적이 하나면 네 번 맞습니다.'],
    '1b':['이어 주는 번개','번개를 쏠 때 가까이 있는 아군 한 명마다 번개 피해가 25% 증가하고, 그 아군의 스킬 쿨타임이 0.5초 감소합니다. 최대 세 명입니다.'],
    '2a':['구름 위','공중에서는 번개가 2배 빨리 모이고, 공중에서 쏘면 피해가 40% 증가합니다.'],
    '2b':['번개 걸음','구르면 번개가 바로 절반쯤 모입니다. 저스트 회피에 성공하면 가득 모입니다.'],
    z:['폭풍의 눈',()=>`네 번째 번개마다 하늘에서도 벼락이 떨어져 넓은 범위에 ${pwN(PW.bolt.fourth)}의 피해를 주고 0.8초 기절시킵니다.`]},
  rock:{n:'산의 길',c:'#d9c9a0',near:'덩굴',far:'바람',say:'받아서 되갚기',i:'M2 20L9 7l4 6 3-4 6 11zM9 7l1 5 3 1M16 9l-1 4',
    0:['산의 길',()=>`받거나 막은 피해가 힘으로 쌓입니다. 스킬을 쓰면 힘이 폭발해 주변 적에게 최대 ${pwN(PW.rock.max*PW.rock.k)}의 피해를 줍니다. 6초 동안 맞지 않으면 보호막 ${pwS(PW.rock.sh)}을 얻습니다.`],
    '1a':['버티는 산','힘이 가득 차 있는 동안 받는 피해가 25% 감소합니다. 아껴 두고 버텨 보세요.'],
    '1b':['쏟아지는 산','힘을 가득 채워 터뜨리면 피해가 1.5배가 되고, 주변 적을 1초 기절시킵니다.'],
    '2a':['맞서기','적의 공격이 닿기 직전에 스킬을 쓰면 피해를 받지 않고 힘이 가득 찹니다. 4초마다 발동합니다.'],
    '2b':['나누는 산','힘을 터뜨리면 주변 아군이 그 절반만큼 피해를 막는 보호막을 얻습니다.'],
    z:['꺼지지 않는 산','치명적인 피해를 받을 때 힘이 40을 넘으면, 힘을 모두 터뜨리고 버팁니다. 30초마다 발동합니다.']},
  leaf:{n:'꽃의 길',c:'#b9f29a',near:'생명',far:'공격',say:'심어서 자리 만들기',i:'M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 5c-1-2 0-3 0-3s1 1 0 3M9 8c-2 1-4 0-4 0s1-2 4-1M15 8c2 1 4 0 4 0s-1-2-4-1M12 11v10M12 18c-4 0-6-2-6-4 4 0 6 2 6 4M12 16c4 0 6-2 6-4-4 0-6 2-6 4',
    0:['꽃의 길',()=>`스킬을 쓰면 발밑에 꽃이 피어 8초 동안 유지됩니다. 세 송이까지 피웁니다. 꽃 주변의 아군은 1초마다 ${pwS(PW.leaf.heal)} 회복하고, 적은 0.5초마다 ${pwN(PW.leaf.n)}의 피해를 받습니다.`],
    '1a':['가시 꽃','꽃이 주는 피해가 2배가 되고, 꽃 주변의 적이 느려집니다.'],
    '1b':['이슬 꽃','꽃이 주는 회복이 2배가 되고, 꽃 곁에 쓰러진 아군은 훨씬 빨리 부활합니다.'],
    '2a':['덩굴 울타리',()=>`가까운 꽃끼리 덩굴로 이어집니다. 덩굴 위의 적은 0.5초마다 ${pwN(PW.leaf.link)}의 피해를 받습니다. 적을 사이에 두고 심어 보세요.`],
    '2b':['꽃가루 바람','꽃 곁에서 싸우는 아군은 누구나 피해가 18% 증가합니다.'],
    z:['만개',()=>`궁극기를 쓰면 내 꽃이 모두 폭발해 송이마다 ${pwN(PW.leaf.burst)}의 피해를 주고 주변 아군을 ${pwS(PW.leaf.cure)} 회복시킨 뒤 다시 피어납니다.`]},
  dark:{n:'그림자의 길',c:'#c7a6ff',near:'공격',far:'생명',say:'굴러서 그림자 남기기',i:'M9 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8M3 21c0-5 2-8 6-8s6 3 6 8M15 5a4 4 0 0 1 0 6M17 13c3 1 4 4 4 8',
    0:['그림자의 길',()=>`구르면 그 자리에 그림자가 3초 동안 남습니다. 내가 적을 공격할 때마다 그림자도 주변 적을 베어 ${pwN(PW.dark.n)}의 피해를 줍니다.`],
    '1a':['미끼 그림자','보스가 아닌 적은 가까운 그림자를 먼저 노립니다. 적의 시선을 돌려 보세요.'],
    '1b':['자리 바꾸기','그림자가 있을 때 구르면 그림자와 자리를 바꿉니다. 이동하는 동안 무적이 됩니다.'],
    '2a':['앞뒤로 베기','나와 그림자 사이에 있는 적에게 주는 피해가 30% 증가합니다.'],
    '2b':['터지는 그림자',()=>`그림자가 사라질 때 폭발해 주변 적에게 ${pwN(PW.dark.pop)}의 피해를 줍니다. 저스트 회피에 성공하면 그림자가 6초 동안 남습니다.`],
    z:['그림자 군무',()=>`스킬을 쓰면 그림자마다 크게 돌며 주변 적을 베어 ${pwN(PW.dark.cut)}의 피해를 줍니다.`]}};
/* 갈림마다의 그림. 첫 길은 위의 i를 그대로 써요 */
const PWICON={
  fire1a:'M7 20c-3 0-4-2-3.500-4.500C4 13 6 12 6 9c3 2 4.500 4 4.500 6.500S9 20 7 20M12 12l5-4M14 7.500h3.500V11M18 20c-2 0-2.500-1.500-2-3 .5-1.500 1.500-2 1.500-3.500 1.500 1 2.500 2 2.500 3.500S19.500 20 18 20',
  fire1b:'M12 22c-5 0-8-3-7-8C6 9 11 8 10.500 2c5 3 9 8 8.500 13-.3 4-3 7-7 7M12 18.500c-2 0-3-1.500-2.500-3.500.5-1.500 2-2 2-4 2 1.500 3.500 3 3.200 5-.2 1.500-1.200 2.500-2.700 2.500',
  fire2a:'M2 18a10 3.500 0 0 1 20 0 10 3.500 0 0 1-20 0M8 15c-2-1-2-3 0-6 1 2 2.500 4 1 6M14.500 14c-2.500-1.500-2-5 .5-9 1 3 3.500 6 1 9',
  fire2b:'M19.500 8A9 9 0 1 0 21 13M20 3v5h-5M12 17c-2 0-3-1.500-2.500-3.500.5-1.500 2-2 2-4 2 1.500 3.500 3 3 5-.3 1.500-1 2.500-2.500 2.500',
  firez:'M12 22V9M12 14l-5-4M12 12l5-4M7 10V6M7 10H3.500M17 8V4M17 8h3.500M8 22h8M5 17h.1M19 16h.1M12 5V3',
  ice1a:'M12 2l7 7-7 13L5 9zM12 2l-2 7 3 3-2 4 1 6M2 5l2 1.500M22 5l-2 1.500',
  ice1b:'M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM12 7v9M8 9.200l8 4.600M16 9.200l-8 4.600',
  ice2a:'M12 2l5 7h-3l5 7H5l5-7H7zM12 16v5M3 5h.1M21 5h.1M3 21h18',
  ice2b:'M12 4a9 9 0 1 0 .1 0M12 8v5l-3 2M10 1.500h4M18 5l1.500-1.500',
  icez:'M12 1v5M12 18v5M1 12h5M18 12h5M12 8.500v7M9 10.200l6 3.600M15 10.200l-6 3.600M4.200 4.200l3 3M16.800 16.800l3 3M19.800 4.200l-3 3M7.200 16.800l-3 3',
  bolt1a:'M12 9.500a2.500 2.500 0 1 0 .1 0M3 3l3 1-1 2 4 3M21 3l-3 1 1 2-4 3M3 21l3-1-1-2 4-3M21 21l-3-1 1-2-4-3',
  bolt1b:'M4.500 9.500a2.500 2.500 0 1 0 .1 0M19.500 9.500a2.500 2.500 0 1 0 .1 0M7 12h2.500l1.500-4 2 8 1.500-4H17',
  bolt2a:'M6 21a4 4 0 0 1 .5-8 5.500 5.500 0 0 1 10.500 1 3.500 3.500 0 0 1 0 7zM13 1L9.500 5h4L11 9',
  bolt2b:'M5 5h6v7l8 3a2.500 2.500 0 0 1 2 3v1H5zM5 15h5M19 2l-3 4h4l-3 4M3 22h18',
  boltz:'M20 8A9 9 0 1 0 19.500 17M13.500 6.500L9.500 12.500h5L10.500 18.500',
  rock1a:'M12 2l9 3v6c0 5-4 9-9 11-5-2-9-6-9-11V5zM6.500 15l4-6 2.500 3.500 1.500-2 3 4.500z',
  rock1b:'M2 4l7 4 5 6 8 6M2 4v16h20M14 4.500a2 2 0 1 0 .1 0M19 9a2 2 0 1 0 .1 0M7 14h.1M11 17h.1',
  rock2a:'M12 3v18M2 12h6M5.500 9l3 3-3 3M22 12h-6M18.500 9l-3 3 3 3M9.500 3h5M9.500 21h5',
  rock2b:'M7 12l5-9 5 9zM12 12v3l-6 2M12 15l6 2M4 17h4v2.500c0 1-1 2-2 2.500-1-.5-2-1.500-2-2.500zM16 17h4v2.500c0 1-1 2-2 2.500-1-.5-2-1.500-2-2.500z',
  rockz:'M2 21l6-11h8l6 11zM8 10l2 2.500 2-1.500 2 1.500 2-2.500M12 7V2M8.500 6L7 3M15.500 6L17 3',
  leaf1a:'M12 3a4 4 0 1 0 .1 0M12 5.500a1.500 1.500 0 1 0 .1 0M12 11v11M12 14l-3-2M12 17l3-2M12 20l-3-2M6 4L4 2M18 4l2-2M6 10l-2 1.500M18 10l2 1.500',
  leaf1b:'M12 2c4 5 6 8 6 11.500a6 6 0 0 1-12 0C6 10 8 7 12 2M12 10.500v6M9 13.500h6M3 21l2-2M21 21l-2-2',
  leaf2a:'M4.500 3a2.500 2.500 0 1 0 .1 0M19.500 3a2.500 2.500 0 1 0 .1 0M4.500 8v13M19.500 8v13M4.500 12c5-3 5 3 7.500 0s2.500 3 7.500 0M4.500 17.500c5-3 5 3 7.500 0s2.500 3 7.500 0',
  leaf2b:'M2 9h11a3 3 0 1 0-3-3M2 13h15a3 3 0 1 1-3 3M3 17h6M18 4h.1M21 7h.1M17.500 8.500h.1M6 21h.1M10 20.500h.1',
  leafz:'M12 9.500a2.500 2.500 0 1 0 .1 0M12 9.500c-3-3-2.500-7 0-8 2.500 1 3 5 0 8M14.400 11.200c1.500-4 5.500-4.500 7.200-2.500 0 2.800-3.500 4.500-7.200 2.500M13.500 14c4 .5 6 4 4.500 6.500-2.700.5-5.200-2.500-4.500-6.500M10.500 14c.7 4-1.800 7-4.500 6.500C4.500 18 6.500 14.500 10.500 14M9.600 11.200C5.900 13.200 2.400 11.500 2.400 8.700c1.700-2 5.700-1.500 7.200 2.500',
  dark1a:'M12 3a9 9 0 1 0 .1 0M12 7.500a2 2 0 1 0 .1 0M8.500 17c0-3 1.500-4.500 3.500-4.500s3.500 1.500 3.500 4.500M12 1v4M12 19v4M1 12h4M19 12h4',
  dark1b:'M4 8h14M14.500 4.500L18 8l-3.500 3.500M20 16H6M9.500 12.500L6 16l3.500 3.500',
  dark2a:'M4 3c4 5 4 13 0 18M20 3c-4 5-4 13 0 18M12 10a2 2 0 1 0 .1 0',
  dark2b:'M12 7.500a3.500 3.500 0 0 0-3.500 3.500v6l1.700-1.200L12 17l1.800-1.200L15.500 17v-6A3.500 3.500 0 0 0 12 7.500M12 1v3M12 20v3M1 12h4M19 12h4M4 4l2.500 2.500M17.500 17.500L20 20M20 4l-2.500 2.500M6.500 17.500L4 20',
  darkz:'M12 10.500a1.500 1.500 0 1 0 .1 0M12 2c5 0 8 3 8 7-2-2-5-3-8-1M20.500 16.500c-2.500 4.300-6.600 5.400-10 3.400 2.700-.7 5-2.800 4.900-6M3.500 16.500C1 12.200 2.100 8.100 5.500 6.100c-.8 2.700.2 5.600 3 7.100'};
const PATH_KEYS=Object.keys(PATHS),PW_PARTS=['0','1a','1b','2a','2b','z'],PW_KEYS=PATH_KEYS.flatMap(p=>PW_PARTS.map(s=>p+s)); // 'fire0'이 길, 'fire1a'가 갈림, 'firez'가 완성
const pwPath=k=>k.replace(/(0|[12][ab]|z)$/,''),pwPart=k=>k.slice(pwPath(k).length),pwCard=k=>{const p=PATHS[pwPath(k)],[n,d]=p[pwPart(k)];return{n,d:typeof d==='function'?d():d,c:p.c,i:PWICON[k]||p.i}};
me.pw={};me.pwOffer=null;S.px=[];S.pxN=0;SLOW.push('pl','px');
const pw=k=>me.pw[k]?1:0,pwRoads=(q=me.pw)=>Object.keys(q).filter(k=>pwPart(k)==='0').map(pwPath),pwMain=()=>PATHS[pwRoads()[0]];
/* 축복이 자라는 끝과, 막힌 축복. bless.js가 불러요 */
const capOf=k=>BLESS[k].m+(BLESS[k].m===3&&kin(k)&&kin(k)===pwMain()?.near?1:0),pwShut=k=>!!kin(k)&&kin(k)===pwMain()?.far;
/* 지금까지 이긴 우두머리로 셈해요 */
function pwDue(){if(camp()||!me.in||!(R.seed>0))return 0;const n=R.clear&&R.k!=='halt'?R.d:R.d-1;return Math.max(0,Math.min(PW.max,Math.floor((n+PER-4)/PER)-(dayOf(R.seed)?0:1))-Object.keys(me.pw).length)}
/* 그 길에서 다음에 고를 것. 고른 갈림의 다른 쪽은 막혀요 */
const pwNext=p=>!pw(p+'1a')&&!pw(p+'1b')?[p+'1a',p+'1b']:!pw(p+'2a')&&!pw(p+'2b')?[p+'2a',p+'2b']:pw(p+'z')?[]:[p+'z'];
/* 보기는 한 번 정해지면 고를 때까지 그대로예요. 새 길은 사람마다 엇갈리게 셋씩 나와서, 여섯이면 여섯 길이 고르게 돌아가요 */
function pwOffers(){
  const n=Object.keys(me.pw).length;if(me.pwOffer?.n===n)return me.pwOffer.L;const[a,b]=pwRoads();let L;
  if(!a||n>=3&&!b){const r=rngOf(R.seed*13+7),P=[...PATH_KEYS];for(let i=P.length;i-->1;){const j=r()*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}
    const at=[me,...allies().filter(o=>o!==bot)].map(e=>e.u).sort().indexOf(uid),Q=P.filter(p=>p!==a);L=[0,1,3].map(i=>Q[(at+i)%Q.length]+'0')}
  else L=b?[...(pw(a+'z')?[]:pwNext(a)),...pwNext(b)].slice(0,3):pwNext(a);
  me.pwOffer={n,L};return L}
function showPaths(){
  const L=pwOffers(),n=Object.keys(me.pw).length,road=pwPart(L[0])==='0',P=PATHS[pwPath(L[0])],one=L.every(k=>pwPath(k)===pwPath(L[0]));
  $('blessN').textContent=road?n?'갈림길을 하나 선택하세요':'길을 선택하세요':one?`${P.n}, 갈림을 선택하세요`:'강화할 효과를 선택하세요';
  $('blessL').textContent=road?n?`${PATHS[pwRoads()[0]].n}에 더해 하나를 추가합니다. 나머지 길은 막힙니다`:'선택한 길은 중간 보스를 이길 때마다 더 깊어지고, 그때마다 최대 체력도 증가합니다':'하나를 선택하면 같은 갈림의 다른 쪽은 이번 모험에서 막힙니다';
  $('cards').replaceChildren(...L.map((k,i)=>{const q=pwCard(k),p=PATHS[pwPath(k)],b=document.createElement('button'),pals=allies().filter(o=>o.pw?.[k]).map(o=>o.name),add=(t,s)=>b.append(Object.assign(document.createElement(t),{textContent:s}));b.type='button';b.className='path';b.style.setProperty('--h',q.c);b.innerHTML=svg(q.i);
    add('b',q.n);add('i',road?p.say:pwPart(k)==='z'?`${p.n}의 끝`:`${p.n} · 갈림`);add('span',q.d);
    if(road&&!n)add('em',`${p.near} 축복은 4단계까지 강화되고, ${p.far} 축복은 더 나오지 않습니다`);
    if(pals.length)add('em',`${pals[0]}님${pals.length>1?` 외 ${pals.length-1}명`:'도'} 선택`);if(!touch)add('kbd',i+1);b.onclick=()=>takeBless(i);return b}));
  $('bless').hidden=false}
function takePath(i){const k=pwOffers()[i];if(!k)return;const first=!pwGot(),h0=maxHp(me);me.pw[k]=1;me.mh=extraHp();me.hp+=me.down?0:maxHp(me)-h0;if(bot)bot.mh=me.mh;me.pwOffer=null;if(first)me.offer=null;me.acted=1;const q=pwCard(k);toast(pwPart(k)==='0'?`${q.n}${josa(q.n).trim()} 선택!`:`${q.n}강화!`);
  [0,3,5].forEach((n,j)=>soon(j*.1,()=>chime(n,.9)));for(let j=0;j<2;j++)soon(j*.14,()=>ring(me.x,me.y-36,160+j*90,q.c,.8,9));burst(me.x,me.y-40,q.c,30);askBless()}
function clearPaths(){me.pw={};me.pwOffer=null;S.px=[];for(const k in pwLeft)pwLeft[k].length=0;Object.assign(me,{volt:0,voltN:0,force:0,faceT:0,castT:0,holdT:0,winter:0,calmT:0})}
/* 저장: 고른 것과 지금 보기. 아는 이름만, 그리고 갈림의 한쪽만 남겨요 */
const cleanPaths=q=>{const o={};for(const k of Array.isArray(q)?q:[])if(PW_KEYS.includes(k)&&!o[k.replace(/a$/,'b')]&&!o[k.replace(/b$/,'a')]&&(pwPart(k)==='0'?pwRoads(o).length<2:o[pwPath(k)+'0']))o[k]=1;return Object.keys(o).slice(0,PW.max)};
/* 시험용: d번째 방까지 깬 것처럼 아무거나 골라요 */
function pathTo(){for(let i=0;i<40&&pwDue();i++)takePath(Math.random()*3|0)}

/* ----- 알리기 ----- */
const PWX=['pop','slow','ice','icy','guard','stun','spark','flower','bloom','shade','swap','cure','gust'];
const pathNews=()=>({pl:me.in&&!camp()?Object.keys(me.pw).map(k=>PW_KEYS.indexOf(k)):undefined,px:S.px.length?S.px:undefined});
const tellPath=(k,...a)=>{S.px=[...S.px,[++S.pxN,PWX.indexOf(k),...a]].slice(-10);me.acted=1};
/* 모두의 화면에서 함께 일어나는 일. o=일으킨 사람 */
const pwLeft={flowers:[],shades:[],pools:[],gusts:[]};
const PWC=PATH_KEYS.map(p=>PATHS[p].c),byId=id=>alive().find(q=>q.id===id);
const pxAll={
  pop(o,x,y,r,c){ring(x,y,r,PWC[c]||PWC[0],.4,8);burst(x,y,PWC[c]||PWC[0],10)},
  slow(o,id){const q=byId(id);if(q)q.slow=Math.max(q.slow||0,now()+2)},
  ice(o,id,ds){const q=byId(id);if(q)freeze(q,ds/10)},
  icy(o,x){ring(x,ground(x)-60,900,PWC[1],.7,10);for(const q of alive())if(Math.abs(q.x-x)<900)freeze(q,1)},
  guard(o,x,y,n){near(x,y,300,e=>{relShield(e,n,5);pop(e.x,e.y-158,'보호막','#7fdcff')})},
  stun(o,x,r,ds,y){y===undefined?stunAll(x,r,ds/10):stunIn(x,y,r,ds/10)},
  spark(o,...L){for(const u of L)if(u===uid){for(const i of[1,2])me.cd[i]-=PW.bolt.cool;fx.push({k:'bolt',x:o.x,y:o.y-36,X:me.x,Y:me.y-36,d:.25,t0:now()})}},
  flower(o,x,y,heal,kind){const L=pwLeft.flowers,m=L.filter(q=>q.u===o.u);if(m.length>=PW.leaf.max)L.splice(L.indexOf(m[0]),1);L.push({x,y,u:o.u,own:o===me,heal,kind,t0:now(),till:now()+PW.leaf.s,tick:now()+.4,ep:R.ep})},
  bloom(o,v){for(const q of pwLeft.flowers)if(q.u===o.u){q.till=now()+PW.leaf.s;q.t0=now();ring(q.x,q.y-30,190,PWC[4],.6,10);burst(q.x,q.y-20,'#fff2c4',12);near(q.x,q.y,190,e=>heal(e,v))}},
  shade(o,x,y,f,ds,kind){const L=pwLeft.shades,m=L.filter(q=>q.u===o.u);if(m.length>1)L.splice(L.indexOf(m[0]),1);L.push({x,y,f,u:o.u,r:o.r,c:o.c,own:o===me,kind,t0:now(),till:now()+ds/10,ep:R.ep});burst(x,y-34,PWC[5],8)},
  cure(o,x,y,n,r){ring(x,y-34,r,'#b9f29a',.5,6);near(x,y,r,e=>{if(e!==o)heal(e,n)})}, // 일으킨 사람은 빼요
  gust(o,x,y,f){pwLeft.gusts.push({x,y,f,u:o.u,own:o===me,t0:now(),till:now()+MIX.gustS,tick:now(),ep:R.ep})},
  swap(o,x,y){const q=pwLeft.shades.findLast(q=>q.u===o.u);if(q){q.x=x;q.y=y;burst(x,y-34,PWC[5],10)}}};
const pwShout=(k,...a)=>{a=a.map(v=>typeof v==='number'?Math.round(v):v);pxAll[k](me,...a);tellPath(k,...a)};
function hearPath(o,p){
  const L=Array.isArray(p.pl)?p.pl.filter(i=>PW_KEYS[i]).slice(0,PW.max):[],was=Object.keys(o.pw||{}).length;o.pw=Object.fromEntries(L.map(i=>[PW_KEYS[i],1]));
  if(L.length!==was&&o.heard&&me.in&&pwDue()&&!relicDue()&&!$('bless').hidden)askBless(true);
  if(!Array.isArray(p.px))return;let top=o.pxN??-1;
  for(const s of p.px.slice(-10)){if(!Array.isArray(s)||!(s[0]>top))continue;top=num(s[0],0,1e9);const k=PWX[s[1]];if(!o.heard||!k||o.ep!==R.ep||camp()||!me.in)continue;
    const x=num(s[2],0,W),y=num(s[3],-3000,200);
    if(k==='pop')pxAll.pop(o,x,y,num(s[4],0,400),num(s[5],0,5)|0);else if(k==='slow'||k==='ice')pxAll[k](o,s[2],num(s[3],0,20));else if(k==='icy')pxAll.icy(o,x);
    else if(k==='guard')pxAll.guard(o,x,y,num(s[4],0,120));else if(k==='stun')pxAll.stun(o,x,num(s[3],0,320),num(s[4],0,15),Number.isFinite(s[5])?num(s[5],-3000,200):undefined);else if(k==='spark')pxAll.spark(o,...s.slice(2,5));
    else if(k==='flower')pxAll.flower(o,x,y,num(s[4],0,30),num(s[5],0,15)|0);else if(k==='bloom')pxAll.bloom(o,num(s[2],0,90));else if(k==='shade')pxAll.shade(o,x,y,s[4]<0?-1:1,num(s[5],0,60),num(s[6],0,3)|0);else if(k==='swap')pxAll.swap(o,x,y);else if(k==='cure')pxAll.cure(o,x,y,num(s[4],0,60),num(s[5],0,400));else if(k==='gust')pxAll.gust(o,x,y,s[4]<0?-1:1)}
  o.pxN=top}

/* ----- 서리 ----- */
function freeze(q,s){q.iced=now()+(MOBS[q.k].boss?2:s);stun(q,s);burst(q.x,q.y-q.h/2,'#e6f7ff',10)}
function frost(m,w){const Q=PW.ice,t=now(),f=m.frost??={n:0,till:0,rest:0,say:0};if(m.dead||t<f.rest)return;if(t>f.till)f.n=0;
  if(pw('ice2b')&&winding(m))w*=Q.wind;if((me.winter||0)>t)w*=2;f.n+=w;f.till=t+Q.hold;if(t>f.say){f.say=t+1.5;pwShout('slow',m.id)}
  if(f.n<(MOBS[m.k].boss?Q.boss:Q.need))return;f.n=0;f.rest=t+Q.rest;pwShout('ice',m.id,Q.s*10);if(Math.abs(m.x-me.x)<700)sfx('link1',.4);
  if(pw('ice1b'))pwShout('guard',me.x,me.y,pwS(Q.sh));if(pw('ice2a'))for(const z of alive())if(z!==m&&Math.hypot(z.x-m.x,z.y-m.y)<175+z.w)frost(z,Q.spread)}

/* ----- 싸움에 끼어드는 곳: 기존 코드가 불러요 ----- */
/* 때리는 빠르기가 직업마다 달라서, 느린 직업은 한 번에 더 많이 쌓여요 */
/* 대검은 한 번이 느려도 여러 적을 함께 베니 그만큼만 쳐요(test/rotate.js로 맞춘 값) */
const pwBeat=e=>e.r==='sword'?1.2:JOBS[e.r].a.cd/.5;
/* wound: 피해에 더하는 몫 */
function pwAdd(e,m){if(camp()||e!==me)return 0;let k=0;if(pwLeft.flowers.some(q=>q.kind&4&&Math.hypot(q.x-me.x,q.y-me.y)<PW.leaf.r+20))k+=PW.leaf.dmg-1;
  if(pw('dark2a')&&pwLeft.shades.some(q=>q.own&&(q.x-m.x)*(me.x-m.x)<0&&Math.abs(q.x-m.x)<600))k+=PW.dark.both-1;return k}
/* wound: 내가 적을 때린 뒤. 궁극기는 빼요 */
function pwHit(e,m,ult){if(e!==me||ult||camp()||m.dead||PROP2[m.k])return;const t=now(),w=pwBeat(me);
  if(t-(m.pwAt??-9)>.14){m.pwAt=t;
    if(pw('fire0')){const Q=PW.fire,f=m.ember??={n:0,till:0};if(t>f.till)f.n=0;f.n=Math.min(pw('fire1b')?Q.big:Q.max,f.n+w);f.till=t+Q.hold}
    if(pw('ice0'))frost(m,w)}
  if(pw('dark0')&&t>(me.shadeT||0)){me.shadeT=t+.2;for(const q of pwLeft.shades)if(q.own){const z=alive().filter(z=>Math.hypot(z.x-q.x,z.y-z.h/2-q.y+34)<PW.dark.r+z.w).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x))[0];if(z){q.f=z.x>q.x?1:-1;q.cut=t;slash({x:q.x,y:q.y},q.f,PWC[5],80);harm(z,pwN(PW.dark.n*w),PWC[5])}}}
  if(pw('bolt0')&&(me.volt||0)>=100)strikeBolt(m)}
function strikeBolt(m){const Q=PW.bolt,t=now();me.volt=0;me.voltN=(me.voltN|0)+1;let n=Q.n*(pw('bolt2a')&&!me.g?Q.air:1);
  if(pw('bolt1b')){const L=allies().filter(o=>!o.down&&Math.hypot(o.x-me.x,o.y-me.y)<330).slice(0,3);n*=1+Q.pal*L.length;const U=L.filter(o=>o!==bot).map(o=>o.u);if(L.includes(bot))for(const i of[1,2])bot.cd[i]-=Q.cool;if(U.length)tellPath('spark',...U)}
  n=pwN(n);let a=m,x=me.x,y=me.y-40;const hit=new Set,line=z=>{fx.push({k:'bolt',x,y,X:z.x,Y:z.y-z.h/2,d:.3,t0:t});x=z.x;y=z.y-z.h/2;harm(z,n,PWC[2]);hit.add(z)};
  for(let i=0;i<Q.hops;i++){if(a)line(a);else if(pw('bolt1a'))harm(m,n,PWC[2]);const p=[...hit].at(-1);a=alive().filter(z=>!hit.has(z)&&Math.hypot(z.x-p.x,z.y-p.y)<Q.far).sort((u,v)=>Math.abs(u.x-p.x)-Math.abs(v.x-p.x))[0]}
  sfx('link4',.4);tellPath('pop',Math.round(m.x),Math.round(m.y-m.h/2),70,2);
  if(pw('boltz')&&me.voltN%4===0){const X=m.x;soon(.25,()=>{fx.push({own:1,k:'pillar',x:X,d:.5,t0:now()});pwShout('pop',X,ground(X)-40,200,2);pwShout('stun',X,190,8);for(const z of alive())if(Math.abs(z.x-X)<190+z.w)harm(z,pwN(Q.fourth),PWC[2]);sfx('boom',.5)})}}
/* perform: 누가 액티브나 궁극기를 쓸 때, 모두의 화면에서 */
function pwUse(e,id,own){if(camp()||R.clear||!me.in||!id||id===3)return;const mine=e===me,t=now();
  if(id===4){if(!mine)return;if(pw('icez')){me.winter=t+PW.ice.winter;pwShout('icy',me.x)}
    if(pw('leafz')&&pwLeft.flowers.some(q=>q.own)){const n=pwN(PW.leaf.burst);for(const q of pwLeft.flowers)if(q.own)for(const z of alive())if(Math.hypot(z.x-q.x,z.y-q.y)<190+z.w)harm(z,n,PWC[4]);pwShout('bloom',pwS(PW.leaf.cure))}return}
  if(pw('fire0')&&(mine||pw('firez')))soon(.35,()=>{if(!e.down)embers(e)});
  if(!mine||me.echo)return;me.castT=t;
  if(pw('ice1a'))soon(.3,()=>{if(me.down)return;for(const q of alive())if((q.iced||0)>now()&&inReach(me,q)){q.iced=0;const n=pwN(PW.ice.crack);harm(q,n,PWC[1]);for(const z of alive())if(z!==q&&Math.hypot(z.x-q.x,z.y-q.y)<140+z.w)harm(z,n/2,PWC[1]);pwShout('pop',q.x,q.y-q.h/2,140,1);sfx('link0',.5)}});
  if(pw('rock0')&&(me.force||0)>=PW.rock.least)release();
  if(pw('leaf0'))pwShout('flower',me.x,floorAt(me.x,me.y),pwS(PW.leaf.heal),(pw('leaf1a')?1:0)|(pw('leaf1b')?2:0)|(pw('leaf2b')?4:0)|(pw('leaf2a')?8:0));
  if(pw('darkz'))for(const q of pwLeft.shades)if(q.own){q.cut=t;for(let i=0;i<3;i++)soon(i*.09,()=>slash({x:q.x,y:q.y},i%2?1:-1,PWC[5],150));for(const z of alive())if(Math.hypot(z.x-q.x,z.y-z.h/2-q.y+34)<200+z.w)harm(z,pwN(PW.dark.cut),PWC[5])}}
function embers(e){const Q=PW.fire,t=now(),L=alive().filter(q=>q.ember&&t<q.ember.till&&q.ember.n>=1&&inReach(e,q));let sum=0;
  for(const q of L){const n=Math.floor(q.ember.n),full=pw('fire1b')&&n>=Q.big,v=pwN(Q.n*n*(full?Q.full:1));q.ember.n=0;sum+=n;harm(q,v,PWC[0]);for(const z of alive())if(z!==q&&Math.hypot(z.x-q.x,z.y-q.y)<Q.near+z.w)harm(z,v*.35,PWC[0]);
    if(sum-n<12)pwShout('pop',q.x,q.y-q.h/2,60+n*12,0);if(n>=5&&pw('fire2a')){const P=pwLeft.pools;if(P.length>3)P.shift();P.push({x:q.x,y:floorAt(q.x,q.y),till:t+Q.poolS,t0:t,tick:t,ep:R.ep})}}
  if(sum&&pw('fire2b'))for(const i of[1,2])me.cd[i]-=Math.min(3,Q.cool*sum);if(sum&&Math.abs(e.x-me.x)<900)sfx('boom',Math.min(.8,.2+sum*.05))}
/* 산: 모은 힘 터뜨리기 */
function release(k=1){const Q=PW.rock,v=me.force||0,full=v>=Q.max;me.force=0;const n=pwN(v*Q.k*k*(full&&pw('rock1b')?Q.full:1));for(const z of alive())if(Math.hypot(z.x-me.x,z.y-z.h/2-me.y+36)<Q.r+z.w)harm(z,n,PWC[3]);
  pwShout('pop',me.x,me.y-36,Q.r,3);bodyCrack(me.x,me.y,Q.r*.8,.5);sfx('boom',.3+v/160);if(full&&pw('rock1b'))pwShout('stun',me.x,Q.r,10,me.y-36);if(pw('rock2b'))pwShout('guard',me.x,me.y,pwS(v*.45))}
const force=n=>{if(pw('rock0')&&!camp())me.force=Math.min(PW.rock.max,(me.force||0)+n)};
/* hurt: 막기 전의 피해를 받아 줄여서 돌려줘요. 0이면 맞지 않은 것 */
function pwTake(e,n){if(e!==me||camp())return n;const t=now(),Q=PW.rock;
  if(pw('rock2a')&&n>=6&&t-(me.castT||-9)<Q.face&&t>(me.faceT||0)){me.faceT=t+Q.faceCd;me.force=Q.max;pop(me.x,me.y-176,'받아쳤다!',PWC[3],1);ring(me.x,me.y-36,130,PWC[3],.4,9);sound('perfect');gritFace();return 0}
  if(pw('rock1a')&&(me.force||0)>=Q.max)n*=Q.firm;return n}
const gritFace=()=>{for(const q of alive())if(MOBS[q.k].boss&&Math.abs(q.x-me.x)<400)wedge(q,ROLL.wedge)};
/* hurt: 쓰러질 피해. true면 버텨요 */
function pwHold(e){const t=now();if(e!==me||!pw('rockz')||(me.force||0)<PW.rock.hold||t<(me.holdT||0))return false;me.holdT=t+PW.rock.holdCd;release();me.hp=Math.round(maxHp(me)*.15);me.inv=t+1.5;pop(me.x,me.y-176,'버텼다!',PWC[3],1);return true}
function pwRoll(){const t=now();if(camp()||R.clear)return;if(pw('bolt2b'))me.volt=Math.min(100,(me.volt||0)+PW.bolt.roll);
  if(!pw('dark0'))return;const own=pwLeft.shades.findLast(q=>q.own&&t-q.t0>.35),x=me.x,y=me.y;
  if(pw('dark1b')&&own){const X=own.x,Y=own.y;pwShout('swap',x,y);me.x=clamp(X,80,W-80);me.y=Math.min(Y,ground(me.x));me.vy=0;me.g=me.y>=ground(me.x);me.on=null;me.dash=0;me.inv=Math.max(me.inv||0,t+.4);burst(me.x,me.y-34,PWC[5],16)}
  else pwShout('shade',x,y,me.f,PW.dark.s*10,(pw('dark1a')?1:0)|(pw('dark2b')?2:0))}
function pwJust(){if(camp())return;if(pw('bolt2b'))me.volt=100;if(pw('dark2b')){const q=pwLeft.shades.findLast(q=>q.own);if(q)q.till=now()+6}}
/* 적이 쓰러질 때 */
function pwFall(q){if(!pw('fire1a')||!q.ember||now()>q.ember.till||q.ember.n<1)return;const n=q.ember.n;q.ember.n=0;for(const z of alive().filter(z=>z!==q&&Math.hypot(z.x-q.x,z.y-q.y)<320).sort((a,b)=>Math.abs(a.x-q.x)-Math.abs(b.x-q.x)).slice(0,2)){const f=z.ember??={n:0,till:0};f.n=Math.min(pw('fire1b')?PW.fire.big:PW.fire.max,(now()<f.till?f.n:0)+n);f.till=now()+PW.fire.hold;fx.push({k:'vine',e:{x:q.x,y:q.y},z:{x:z.x,y:z.y},d:.35,t0:now()})}}
/* think: 보스가 아닌 적이 먼저 노리는 미끼. 길잡이만 */
const pwDecoy=q=>MOBS[q.k].boss||q.taunt?.[1]>now()?null:pwLeft.shades.find(s=>s.kind&1&&Math.hypot(s.x-q.x,s.y-q.y)<PW.dark.pull);

/* ----- 매 순간 ----- */
const inFlower=(q,x,y,r=PW.leaf.r)=>Math.abs(q.x-x)<r&&Math.abs(q.y-y)<120;
/* 가까운 꽃끼리 이어진 줄. 같은 사람의 것만 */
const flowerLinks=()=>{const out=[];for(const u of new Set(pwLeft.flowers.map(q=>q.u))){const L=pwLeft.flowers.filter(q=>q.u===u&&q.kind&8).sort((a,b)=>a.x-b.x);for(let i=1;i<L.length;i++)if(L[i].x-L[i-1].x<PW.leaf.gap&&L[i].x-L[i-1].x>50)out.push([L[i-1],L[i]])}return out};
let pwNextBeat=0;
function pathTick(t,dt){
  for(const k in pwLeft)for(let L=pwLeft[k],i=L.length;i--;){const q=L[i];if(q.ep!==R.ep){L.splice(i,1);continue}if(t>q.till){L.splice(i,1);if(k==='shades'&&q.own&&q.kind&2&&!R.clear){const n=pwN(PW.dark.pop);for(const z of alive())if(Math.hypot(z.x-q.x,z.y-z.h/2-q.y+34)<160+z.w)harm(z,n,PWC[5]);pwShout('pop',q.x,q.y-34,160,5)}}}
  if(camp()||!me.in)return;
  /* 꽃: 회복은 저마다 자기 몸에, 피해는 심은 사람만 */
  for(const e of mineL()){let h=0,up=0;for(const q of pwLeft.flowers)if(inFlower(q,e.x,e.y)){h=Math.max(h,q.heal*(q.kind&2?2:1));up|=q.kind&2}if(e.down){if(up&&!R.clear)e.down=Math.max(.01,e.down-dt*2.4)}else if(h)heal(e,h*dt,1)}
  for(const q of pwLeft.flowers)if(t>q.tick){q.tick=t+.5;for(const z of alive())if(inFlower(q,z.x,z.y,100+z.w)){if(q.kind&1)z.slow=Math.max(z.slow||0,t+.8);if(q.own)harm(z,pwN(PW.leaf.n*(q.kind&1?2:1)),PWC[4])}}
  for(const q of pwLeft.pools)if(t>q.tick){q.tick=t+.5;for(const z of alive())if(Math.abs(z.x-q.x)<95+z.w&&atFloor(z,q.x,q.y,90))harm(z,pwN(PW.fire.pool),PWC[0])}
  if(t>pwNextBeat){pwNextBeat=t+.5;if(pw('leaf2a'))for(const[a,b]of flowerLinks())if(a.own)for(const z of alive())if(z.x>a.x-z.w&&z.x<b.x+z.w&&z.y>lerp(a.y,b.y,clamp((z.x-a.x)/(b.x-a.x),0,1))-100)harm(z,pwN(PW.leaf.link),PWC[4])}
  if(me.down){me.volt=0;return}if(R.clear)return;
  if(pw('bolt0')){const was=me.volt||0;me.volt=Math.min(100,was+Math.abs(me.vx)*dt/PW.bolt.per*(!me.g&&pw('bolt2a')?2:1));if(was<100&&me.volt>=100)chime(5,.5)}
  if(pw('rock0')&&t-Math.max(me.hurtT,me.calmT||0,R.at-3)>PW.rock.calm){me.calmT=t;relShield(me,pwS(PW.rock.sh),12)}}
/* 메뉴와 결과 화면 */
const pathNames=()=>Object.keys(me.pw).map(k=>pwCard(k).n),pathSheet=()=>Object.keys(me.pw).map(k=>{const q=pwCard(k),s=pwPart(k),o=s==='0'?s:s[0]+(s[1]==='a'?'b':'a');return[pwPart(k)==='0'?'길':PATHS[pwPath(k)].n,q.n,q.d,s!=='0'&&s!=='z'?`막힌 쪽: ${PATHS[pwPath(k)][o][0]}`:'']});
keepRun('pw',{get:()=>({k:Object.keys(me.pw),o:me.pwOffer?.L||[]}),set:v=>{me.pw=Object.fromEntries(v.k.map(k=>[k,1]));me.pwOffer=v.o.length?{n:v.k.length,L:v.o}:null},
  clean:v=>{const k=cleanPaths(v?.k),o=(Array.isArray(v?.o)?v.o:[]).filter(z=>PW_KEYS.includes(z)&&!k.includes(z)).slice(0,3);return{k,o:o.length>1?o:[]}}});
