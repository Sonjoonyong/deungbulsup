/* ===== 길에서 만나는 사람들 =====
   방을 깬 뒤에만 나타나요. 다가간 사람에게만 머리 위 말풍선으로 말을 걸고, 걸어 나가면 끝나요. 다른 친구는 자유롭게 움직여요.
   한 번 들은 말은 되풀이하지 않고 짧은 인사만 해요. 공격 버튼을 누르면 다음 말로 넘어가요.
   지역마다: 1번째 방=부탁하는 사람(대답은 choice.js처럼 바닥의 자리에 모여 서서 정해요), 3번째 방=퀴즈를 내는 헌책 장수(quiz.js),
   7번째 방=부탁한 사람이 기다리고, 늙은 순찰꾼이 다음 보스 이야기를 해요. 순찰꾼은 사람마다 다른 요령을 하나씩 알려 줘요.
   부탁(task): k=gather(흩어진 것 줍기), light(꺼진 등불 켜기), hunt(녀석 잡기), need=이룰 만큼, n=이름. win=이뤘을 때 각자 받는 것 */
const FOLK={
  1:{k:'sori',n:'편지꾼 소리',a:['멈춰요! 아, 사람이네. 요즘은 발소리만 나도 놀라요.','등불지기들한테 온 편지를 나르던 중이에요. 이끼통통들이 가방을 뒤집어 놨지 뭐예요.','그런데 이상해요. 편지가 전부 같은 글씨예요. 보낸 사람 이름은 없고요.','편지를 찾아 줄래요? 저쪽에 서서 정해 줘요.'],idle:'젖기 전에 찾으면 좋겠는데.',s:'흩어진 편지를 찾아 달라는 부탁',
    o:[{n:'찾아 줄게요',d:'6번째 방까지 편지 10장 중 6장 찾기. 각자 축복 1개',r:'소리가 가방을 고쳐 멨어요. 7번째 방에서 기다린대요',task:{k:'gather',need:6,n:'편지'},w:'축복 1개 획득',win(){me.picks++}},
      {n:'거의 다 찾아올게요',d:'편지 10장 중 9장 찾기. 각자 축복 1개와 빛조각 40',r:'"정말요?" 소리의 눈이 커졌어요. 7번째 방에서 기다린대요',task:{k:'gather',need:9,n:'편지'},w:'축복 1개와 빛조각 40 획득',win(){me.picks++;coins(40)}},
      {n:'우리도 바빠요',d:'소리가 먹던 빵을 나눠 줍니다. 최대 체력 +5',r:'소리가 빵을 반으로 잘라 줬어요',go(){grow(5)}}],
    win:['이거예요! 다 젖었는데도 글씨가 또렷하네요.','읽어 볼까요? "등불이 보고 싶어요. 멀리서만 봐서 미안해요."','누굴까요. 답장을 쓰고 싶은데, 주소가 없어요.'],lose:['괜찮아요. 몇 장은 바람이 대신 배달했겠죠.','남은 편지에 이렇게 적혀 있어요. "다음에는 문을 열어 줄래요?"']},
  2:{k:'popo',n:'버섯 장수 포포',a:['쉿, 목소리 낮춰요. 내 버섯을 훔쳐 먹은 녀석이 이 골짜기에 있어요.','먹은 만큼 커져서, 이제는 내가 무서워요.','밤마다 문을 두드리던 손님은 안 훔쳤어요. 버섯값으로 조약돌을 두고 갔거든요.','그 녀석, 혼내 줄래요?'],idle:'그 손님 조약돌은 꼭 밤하늘 같아요.',s:'버섯 도둑을 잡아 달라는 부탁',
    o:[{n:'잡아 올게요',d:'곧 정예 도둑이 등장. 처치하면 각자 빛조각 45',r:'포포가 도둑이 좋아하는 버섯을 하나 매달아 줬어요',task:{k:'hunt',need:1,n:'버섯 도둑'},w:'빛조각 45 획득',win(){coins(45)}},
      {n:'한패까지 잡을게요',d:'도둑이 두 번 등장. 모두 처치하면 각자 축복 1개와 빛조각 30',r:'포포가 버섯을 두 개 매달아 줬어요. 향이 멀리 퍼져요',task:{k:'hunt',need:2,n:'버섯 도둑'},w:'축복 1개와 빛조각 30 획득',win(){me.picks++;coins(30)}},
      {n:'버섯이나 하나 줘요',d:'체력 모두 회복, 궁극기 게이지 +40',r:'구운 버섯이에요. 속이 따뜻해져요',go(){gainHp(1e4);me.ult=Math.min(100,(me.ult||0)+40)}}],
    win:['고마워요! 이제 발 뻗고 자겠어요.','손님이 두고 간 조약돌이에요. 하나 가져가요. 별이 들어 있는 것 같죠?'],lose:['놓쳤어요? 괜찮아요. 겁이라도 먹었겠죠.','문은 열어 두려고요. 돌 두고 간 손님이 또 올지 모르니까.']},
  4:{k:'mujin',n:'뱃사공 무진',a:['배를 탈 건가? 오늘은 못 띄워. 물가 등불이 다 꺼졌거든.','등불이 없으면 안개 속에서 배끼리 부딪쳐.','며칠 전에는 발자국만 배에 올랐어. 사람은 안 보이는데 배가 조금 가라앉더군. 뱃삯은 두고 갔고.','물가 등불을 켜 주겠나?'],idle:'안개는 기다리면 걷히지. 등불은 아니야.',s:'물가의 등불을 켜 달라는 부탁',
    o:[{n:'셋은 켤게요',d:'방마다 하나씩 있는 등불 곁에 서서 3개 켜기. 최대 체력 +20',r:'무진이 심지를 나눠 줬어요. 7번째 방에서 기다린대요',task:{k:'light',need:3,n:'물가 등불'},w:'최대 체력 +20',win(){grow(20)}},
      {n:'다섯 다 켤게요',d:'등불 5개 모두 켜기. 최대 체력 +20, 축복 1개',r:'무진이 웃었어요. 이가 몇 개 없었어요',task:{k:'light',need:5,n:'물가 등불'},w:'최대 체력 +20, 축복 1개 획득',win(){grow(20);me.picks++}},
      {n:'걸어서 갈게요',d:'무진이 거스름돈으로 빛조각 12를 줍니다',r:'손님이 두고 간 뱃삯이래요. 조금 차가워요',go(){coins(12)}}],
    win:['저기 봐. 안개 사이로 길이 보이는군.','물에 비친 불이 이렇게 많으니, 그 손님도 이번에는 외롭지 않겠어.'],lose:['켜진 것만으로도 고맙네. 노 젓는 소리를 듣고 가면 돼.','다음에 오면 태워 주지. 그 손님도 같이.']},
  5:{k:'gaon',n:'하인 가온',a:['손님이신가요? 이 성에 손님이 오시다니, 백 년 만이에요. 아니, 백 일인가.','주인님이 문을 닫으라 하셨어요. 누가 오면 어떡하느냐고 여쭸더니, 대답을 안 하셨고요.','비 오는 밤에 창밖에 누가 서 있었어요. 저는 커튼을 쳤어요. 그게 마음에 걸려요.','제가 어떻게 했어야 할까요?'],idle:'커튼을 칠 때 손을 흔드는 걸 봤어요.',s:'"제가 어떻게 했어야 할까요?"',
    o:[{n:'문을 열었어야죠',d:'흩어진 초대장 10장 중 6장 찾기. 이 지역 보스 12% 약화',r:'가온이 고개를 끄덕여요. 초대장부터 다시 돌리겠대요',task:{k:'gather',need:6,n:'초대장'},w:'보스가 우리를 손님으로 알고 머뭇거립니다',dent:1},
      {n:'무서웠겠어요',d:'숨겨 둔 촛대 3개 켜기. 각자 축복 1개',r:'가온이 촛대를 숨긴 곳을 귀띔해 줬어요',task:{k:'light',need:3,n:'촛대'},w:'축복 1개 획득',win(){me.picks++}},
      {n:'지금이라도 걷어요',d:'커튼을 걷습니다. 모두 궁극기 게이지 100%',r:'창밖에는 아무도 없어요. 유리에 작은 손자국이 있어요',kind:1,go(){me.ult=100}}],
    win:['고맙습니다. 성에 불빛이 도니 먼지까지 반가워요.','초대장 한 장은 이름 칸을 비워 뒀어요. 그 손님 거예요.'],lose:['괜찮습니다. 저도 다 못 한 일이 많아요.','오늘 밤에는 커튼을 안 치려고요.']},
  6:{k:'dani',n:'광부 단이',a:['어이, 거기 밟지 마! 방금 캔 빛이야.','등불지기가 등불을 깨서 벽에 박아 놨어. 나는 그걸 도로 캐는 중이고.','밤마다 누가 옆에 앉아서 구경했어. 말은 없고, 조각을 주우면 꼭 나한테 줬어. 착한 애야.','곡괭이질 좀 도와줄래?'],idle:'그 애는 빛을 손에 쥐고도 안 가져갔어.',s:'빛 캐는 일을 도와 달라는 부탁',
    o:[{n:'조각을 주울게요',d:'등불 조각 10개 중 6개 줍기. 보유한 축복 1개를 한 단계 강화',r:'단이가 자루를 던져 줬어요. 7번째 방에서 만나재요',task:{k:'gather',need:6,n:'등불 조각'},w:'보유한 축복 1개를 한 단계 강화',win(){const k=owned().sort((a,b)=>me.bl[b]-me.bl[a])[0];if(!k){me.picks++;return}me.bl[k]++;me.mh=extraHp();soon(2.8,()=>toast(`${BLESS[k].n}: ${me.bl[k]}단계로 강화`))}},
      {n:'훼방꾼을 잡을게요',d:'곧 굴을 무너뜨리는 정예가 등장. 처치하면 각자 빛조각 50',r:'단이가 굴 입구에 등을 하나 더 달았어요',task:{k:'hunt',need:1,n:'굴 파괴꾼'},w:'빛조각 50 획득',win(){coins(50)}},
      {n:'그 애 이야기를 더 해 줘요',d:'단이가 그 애 몫의 조각을 나눠 줍니다. 최대 체력 +10',r:'"어두운 애였어. 근데 옆에 있으면 별이 잘 보였어"',kind:1,go(){grow(10)}}],
    win:['좋아, 이만하면 등불 하나는 붙이겠다.','다 붙이면 그 애도 부를 거야. 구경 말고, 같이 켜자고.'],lose:['뭐, 반만 붙은 등불도 불은 켜져.','급할 거 없어. 나는 여기 계속 있을 거니까.']},
  7:{k:'onsae',n:'나그네 온새',a:['불... 불 좀 쬐어도 될까요. 손가락이 말을 안 들어요.','고개 너머까지 모닥불이 다섯 있었어요. 지금은 하나도 안 보여요.','어젯밤에는 누가 제 등 뒤에서 바람을 막아 줬어요. 캄캄했는데, 이상하게 안 추웠어요.','모닥불을 다시 피우면, 다음 사람은 안 얼겠죠?'],idle:'누가 옆에 있으면 덜 추워요. 안 보여도요.',s:'모닥불을 다시 피워 달라는 부탁',
    o:[{n:'셋은 피울게요',d:'방마다 하나씩 있는 모닥불 3개 피우기. 최대 체력 +20',r:'온새가 마른 가지를 나눠 줬어요',task:{k:'light',need:3,n:'모닥불'},w:'최대 체력 +20',win(){grow(20)}},
      {n:'다섯 다 피울게요',d:'모닥불 5개 모두 피우기. 최대 체력 +20, 축복 1개',r:'온새가 처음으로 허리를 폈어요',task:{k:'light',need:5,n:'모닥불'},w:'최대 체력 +20, 축복 1개 획득',win(){grow(20);me.picks++}},
      {n:'목도리를 드릴게요',d:'최대 체력 -5, 이번 모험 동안 주는 피해 +5%',r:'온새가 목도리 끝을 옆으로 길게 늘어뜨려요. 누군가 앉을 자리처럼요',kind:1,go(){grow(-5);sharp(.05)}}],
    win:['저 아래까지 불이 이어졌어요. 이제 길이 보여요.','불 옆자리를 하나 비워 뒀어요. 등 뒤에 계속 서 있으면 춥잖아요.'],lose:['한두 개만 있어도 걸을 수 있어요. 고마워요.','다음 모닥불은 제가 피울게요.']},
  8:{k:'mir',n:'별 줍는 아이 미르',a:['쉿, 별이 자고 있어.','떨어진 별을 모으면 등불이 된대. 까만 친구가 그랬어. 말은 안 했는데, 그런 것 같았어.','그 친구는 별을 나 다 주고 저쪽 꺼진 숲으로 갔어. 울 것 같은 얼굴로.','나랑 별 모을래?'],idle:'별은 안 무거워. 뜨겁기만 해.',s:'함께 별을 모아 달라는 부탁',
    o:[{n:'같이 모으자',d:'별 10개 중 6개 모으기. 각자 축복 1개',r:'미르가 자루를 활짝 벌렸어요. 7번째 방에서 만나요',task:{k:'gather',need:6,n:'별'},w:'축복 1개 획득',win(){me.picks++}},
      {n:'하늘만큼 모으자',d:'별 10개 중 9개 모으기. 각자 축복 1개, 최대 체력 +20',r:'미르가 두 팔을 벌렸어요. 이만큼이래요',task:{k:'gather',need:9,n:'별'},w:'축복 1개, 최대 체력 +20 획득',win(){me.picks++;grow(20)}},
      {n:'그 친구를 찾아볼게',d:'미르가 아끼던 별을 줍니다. 모두 궁극기 게이지 100%',r:'"만나면 이거 줘. 아니, 그냥 옆에 있어 줘"',kind:1,go(){me.ult=100}}],
    win:['우와, 이만큼이면 하늘 한 칸은 되겠다!','하나는 안 쓸 거야. 까만 친구 거야.'],lose:['괜찮아. 별은 내일도 떨어져.','까만 친구도 한 개씩만 주웠어.']},
  3:{k:'jaeha',n:'문지기 재하',a:['여기까지 온 건 당신들이 두 번째입니다.','첫 번째 손님은 문 앞에 한참 서 있다가, 그냥 앉더군요.','등불지기님이 마지막 불을 삼키던 날, 그 손님이 문틈으로 손을 넣었습니다. 말리려던 것 같았어요.','마지막 문 앞입니다. 무엇을 하시겠습니까?'],idle:'그 손은 아주 작았습니다.',s:'마지막 문 앞',
    o:[{n:'등불을 켜고 갈게요',d:'꺼진 등불 3개 켜기. 마지막 보스 12% 약화',r:'재하가 창을 내리고 불씨를 나눠 줬어요',task:{k:'light',need:3,n:'꺼진 등불'},w:'불빛이 문틈으로 들어가 보스가 비틀거립니다',dent:1},
      {n:'남은 어둠을 치울게요',d:'재투성이 정예가 두 번 등장. 모두 처치하면 각자 축복 1개',r:'재하가 길 안쪽을 가리켰어요',task:{k:'hunt',need:2,n:'재투성이'},w:'축복 1개 획득',win(){me.picks++}},
      {n:'그 손님은 어디 있나요?',d:'재하가 갑옷을 벗어 줍니다. 최대 체력 +15',r:'재하가 우리 뒤를 봐요. "줄곧 뒤에 계셨습니다"',kind:1,go(){grow(15)}}],
    win:['불빛이 문틈으로 들어갑니다. 등불지기님도 보셨을 겁니다.','가세요. 이번에는 제가 문을 열어 두겠습니다.'],lose:['충분합니다. 여기까지 불을 들고 온 사람은 없었어요.','문은 열어 두겠습니다. 뒤에 오는 손님도 들어올 수 있게.']}};
for(const z in FOLK){const F=FOLK[z];CHOICES['n'+z]={n:F.n,s:F.s,o:F.o,npc:1}}
/* 늙은 순찰꾼 모루: 그 판에 만날 보스의 사연과 피하는 법. s=사연(모두 같이), t=요령(사람마다 하나씩) */
const TELLER={k:'moru',n:'순찰꾼 모루',idle:'들은 건 서로 말해 줘. 나는 했던 말은 안 해.'};
const BOSSTALK={
  oldroot:{s:'다음 방에는 오래뿌리가 있어. 길 잃은 사람을 재워 주던 등불지기였지. 등불이 추울까 봐 뿌리로 감싼 채 잠들었어.',t:['양팔을 번쩍 들면 옆으로 멀리 비켜. 내려치는 폭이 꽤 넓어.','뿌리는 땅을 타고 와. 발밑에 닿기 직전에 뛰면 돼.','힘이 빠지면 뿌리를 두 번 이어서 보내. 한 번 뛰었다고 안심하지 마.']},
  turtle:{s:'다음 방에는 돌등거북이 있어. 등불을 지고 숲을 돌던 등불지기야. 하룻밤도 안 쉬더니 등딱지가 돌이 됐지.',t:['굴러오면 뛰어넘어. 벽에 부딪치면 되돌아오니까 두 번째도 준비하고.','높이 뛰어오르면 떨어질 자리에서 멀어져. 땅에 자리가 먼저 보여.','돌을 쏘아 올리면 동그라미와 동그라미 사이에 서. 뛰어다니면 더 맞아.']},
  queen:{s:'다음 방에는 달나방 여왕이 있어. 나방을 돌보던 등불지기인데, 길 잃은 나방을 위해 달까지 날아오르려 했어.',t:['가루는 부채처럼 퍼져. 멀어질수록 사이가 넓어지니까 한 발 물러서.','낮게 날아오면 뛰거나 발판 위로 올라가.','달빛 기둥은 다섯 줄이야. 줄과 줄 사이는 안전해.']},
  king:{s:'다음 방에는 포자 임금이 있어. 밤마다 잔치를 열던 등불지기야. 어둠이 무서워 문을 다 막고는 혼자 남았지.',t:['독 안개는 오래 남아. 아까워하지 말고 얼른 밖으로 나와.','세 번 연달아 쿵쿵 뛰어. 세 번째까지 멀리 있어야 해.','포자가 사방으로 퍼지면 뒤로 물러서. 멀수록 틈이 넓어.']},
  stag:{s:'마지막 방이야. 등불을 삼킨 자가 있어. 꺼져 가는 마지막 불을 지키려고 삼켰는데, 불이 몸속에서 아직 타고 있어.',t:['불을 삼키며 끌어당기면 멀리 달아나. 그때 기절을 걸면 바로 무력화돼.','어둠 파동은 땅을 다 덮어. 발판 위로 올라가.','뿔이 땅에서 솟으며 다가오면 닿기 직전에 뛰어.','힘이 빠지면 세 번 내리 달려. 갈수록 빨리 돌아서니까 세 번 다 뛰어넘어.','땅 가장자리가 타들어 오면 가운데로 모여.']},
  owl:{s:'마지막 방이야. 그믐 부엉이가 있어. 밤마다 등불을 세던 등불지기야. 셀 것이 없던 밤, 눈을 감고 어둠이 됐어.',t:['어둠이 덮칠 때는 달빛 안으로 다 같이 들어가.','깃털 장막은 다섯 칸에 하나가 비어. 빈자리는 세 번 옮겨 가.','달빛 기둥은 차례로 떨어져. 지나간 자리로 가면 돼.','힘이 빠지면 달빛이 걸어가. 빛을 따라 걸으면서 깃털도 피해.','땅 가장자리가 타들어 오면 가운데로 모여.']}};
/* 새 지역의 보스: 요령을 공격 이름표마다 적어요. 공격이 바뀌면 여기에 없는 것은 화면의 피하는 법으로 대신해요 */
const BOSSHINT={
  angler:{s:'다음 방에는 초롱아귀가 있어. 안개 낀 밤마다 초롱을 흔들어 배를 불러들이던 등불지기였지. 돌아오지 않는 배를 물 밑에서 아직 기다려.',tide:'밀물은 벽에서 벽까지 와. 발끝에 닿을 때 뛰면 돼.',lamps:'초롱은 켜진 차례대로 물어. 먼저 문 자리로 옮기거나 발판 위로 올라가.',bubble:'물방울은 낮은 것만 뛰어넘고 높은 건 보내. 닿으면 갇혀.',breach:'물 밑에 숨으면 곧 뛰어올라. 뛰는 몸 아래로 들어가.',deep:'매달린 초롱은 다 같이 부숴야 해. 초롱 바로 밑은 비켜서.'},
  knight:{s:'다음 방에는 가시 기사가 있어. 성문의 등불을 지키던 등불지기야. 아무도 다치지 말라고 두른 가시가 너무 자라서, 자기도 못 나오게 됐지.',joust:'달려오면 뛰어넘어. 지나간 자리에 남은 가시는 밟지 말고.',lances:'창이 비처럼 떨어지면, 먼저 꽂힌 자리로 옮겨 가.',whip:'채찍이 낮으면 뛰고, 높으면 그냥 서 있어.',guardup:'방패를 들면 앞에서 때리지 마. 등 뒤가 비어.',bramble:'울타리가 자라면 뛰어넘어서 장미를 베어. 장미가 지면 울타리도 시들어.'},
  spider:{s:'다음 방에는 수정 거미가 있어. 동굴에 빛을 엮어 길을 내던 등불지기야. 빛이 너무 많아지자, 어느 것이 진짜 등불인지 잊어버렸지.',zig:'꺾인 빛은 바닥에 닿는 곳만 위험해. 그 사이에 서.',web:'거미줄이 깔리면 곧 덮치러 와. 줄을 뛰어넘어 달아나.',drops:'천장에서 실이 내려오면 그 자리에서 비켜.',glass:'날아간 조각은 되돌아와. 두 번 뛰어.',hall:'천장에서 빛을 엮으면 이어진 수정을 모두 깨. 빛은 피하면서.'},
  bear:{s:'다음 방에는 서리 곰이 있어. 눈길에 모닥불을 피우던 등불지기야. 마지막 불이 꺼지던 밤, 몸으로 눈보라를 막다가 얼어붙었지.',maul:'앞발을 휘두르면 등 뒤로 돌아가.',belly:'배로 미끄러져 오면 뛰어넘어.',snow:'눈덩이가 굴러오면 하나씩 뛰어넘어.',breath:'서리 숨은 앞으로 길게 뻗어. 곰 뒤로 돌아가.',den:'눈보라가 불을 끄면 모닥불마다 나눠 서서 다시 피워.'},
  moth:{s:'다음 방에는 별 먹는 나방이 있어. 떨어진 별을 하늘로 돌려보내던 등불지기야. 별이 식는 게 슬퍼서, 식기 전에 하나씩 삼켰지.',seed:'먼저 터진 별 자리로 옮겨 가.',floaty:'땅이 타오르기 전에 높이 뛰어.',plunge:'별을 든 사람 곁으로 떨어져. 든 사람은 끝까지 보다가 비켜.',dusk:'깜깜해지면 별빛 안으로 다 같이 모여.',stare:'눈을 뜨면 그대로 멈춰. 움직이면 들켜.',gale:'바람이 불면 나방 쪽으로 걸어. 등을 돌리면 날아가.',feast:'나방이 별을 먹으려 하면, 별이 닿기 전에 부숴.'}};
const withJosa=(s,a,b)=>s+((s.charCodeAt(s.length-1)-0xac00)%28?a:b);
/* 아직 이야기를 안 쓴 보스는 수첩의 사연과 화면의 피하는 법으로 대신해요 */
const bossTalk=k=>{const H=BOSSHINT[k]||{},q=BOSSTALK[k]||{s:H.s||`다음 방에는 ${withJosa(MOBS[k].n,'이','가')} 있어. ${LORE[k]?.who||'등불을 잃은 등불지기'}였지.`,t:[...MOBS[k].acts,...(typeof B2==='object'&&B2[k]?.scene?[B2[k].scene]:[])].map(a=>H[a]||DODGE[a]&&DODGE[a]+'.').filter(Boolean)},x=DODGE[extraOf(k)];return{s:q.s,t:[...HINTW[k]&&partOf(R.d+1)>=WIPES.from?[HINTW[k]]:[],...q.t,...(x?[`이번에는 처음 보는 공격도 쓴대. 이렇게 피해. ${x}.`]:[])]}};

/* ----- 누가 어디에 서 있는지 ----- */
const folkRoom=()=>!camp()&&R.k!=='halt'&&!!R.clear&&!dayOf(R.seed)&&now()-R.clearAt>.8;
function folkHere(){
  if(!folkRoom())return[];const s=stepOf(R.d),z=zoneOf(R.d),F=FOLK[z];
  if(s===1)return F?[{id:'ask',...F,x:spotsX('n'+z)[0]-190}]:[];
  if(s===3)return[{id:'quiz',...QUIZZER,x:quizX()}];
  if(s===7){const L=[],T=taskOf();if(T)L.push({id:'back',...F,x:calmRoom()?430:W-1240,a:T.o.task?T.ok?F.win:F.lose:F.lose});L.push({id:'boss',...TELLER,x:calmRoom()?W-560:W-760,a:bossLines()});return L}
  return[]}
/* 사람마다 다른 요령: 이름표(uid) 차례대로 하나씩. 혼자면 다 들어요 */
function bossLines(){const T=performance.now(),q=bossTalk(bossOf(R.d+1)),L=[uid,...[...S.others.values()].filter(o=>o.r&&T-o.at<4000).map(o=>o.u)].sort(),i=L.indexOf(uid);
  return L.length<2?[q.s,...q.t]:[q.s,`너한테는 이걸 알려 줄게. ${q.t[(i+R.seed)%q.t.length]}`,'친구들은 다른 걸 들었을 거야. 서로 알려 줘.']}

/* ----- 말풍선: 다가간 사람의 화면에만 ----- */
let chat={id:'',ep:-1,i:0,t0:0,done:new Set(),a:0,L:null};
const chatTime=s=>clamp(1.5+s.length*.075,2.4,5.5);
function folkTick(dt){
  taskTick(dt);const L=me.in?folkHere():[],q=L.find(q=>Math.abs(q.x-me.x)<104&&!(q.id==='quiz'&&(quiz.ph==='ask'||quiz.ph==='show'))&&me.y>ground(q.x)-120&&!me.down);if(chat.ep!==R.ep)chat={id:'',ep:R.ep,i:0,t0:0,done:new Set(),a:K.a,L:null};
  const press=K.a&&!chat.a;chat.a=K.a;
  if(!q){chat.id='';return}const t=now();
  if(chat.id!==q.id){chat.id=q.id;chat.t0=t;chat.i=0;chat.L=chat.done.has(q.id)||!q.a?[q.idle]:q.a;if(chat.L.length>1)sound('cards',{v:.5})}
  if(chat.i<chat.L.length-1&&(t-chat.t0>chatTime(chat.L[chat.i])||press&&t-chat.t0>.3)){chat.i++;chat.t0=t;chime(chat.i%5,.4)}
  if(chat.i>=chat.L.length-1)chat.done.add(q.id);
  if(q.id==='back'&&!me.down)reportTask()}
function drawFolks(n,vis,lights){for(const q of folkHere()){if(!vis(q.x,160))continue;const a=clamp((now()-R.clearAt-.8)/.8,0,1),y=ground(q.x),L=FOLKLIGHT[q.k];drawFolk(q.k,q.x,y+3,calm?0:n,{a,f:me.x<q.x?-1:1,busy:chat.id===q.id});lights.push([q.x,y-L[1],190,L[0],.8*a])}}
function labelFolk(vis,F){
  if(sceneOn())return;labelTask(vis,F);for(const q of folkHere()){if(!vis(q.x,240))continue;const y=ground(q.x)-(q.k==='mir'?96:142),on=chat.id===q.id;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#04060acc';g.font=F(14);
    if(!on){if(!inView(q.x))continue;const X=inX(q.x,g.measureText(q.n).width/2,quizLow()&&y<yOf(140)?partyW():0);g.strokeText(q.n,X,y);g.fillStyle='#e2d2a8';g.fillText(q.n,X,y);if(!chat.done.has(q.id)&&q.a){const b=calm?0:Math.sin(now()*4)*3;path(g,`M${q.x-5} ${y-fz(14)-17+b}h10l-2.500 13h-5ZM${q.x-3} ${y-fz(14)-1+b}h6v5h-6Z`,'#ffd569','#04060a',2)}continue}
    const s=chat.L[chat.i],f=fz(16),lh=f+6;g.font=F(16);const L=wrapText(s,Math.min(380,vw*.5)),w=Math.max(...L.map(s=>g.measureText(s).width))+34,h=L.length*lh+20,more=chat.i<chat.L.length-1,X=inX(q.x,w/2,partyW()),Y=quizLow()?Math.max(y-h-4,yOf(74)):y-h-4;
    g.fillStyle='#07090df0';g.beginPath();g.roundRect(X-w/2,Y,w,h,2);g.moveTo(q.x-7,Y+h-1);g.lineTo(q.x+7,Y+h-1);g.lineTo(q.x,Y+h+9);g.fill();g.strokeStyle='#c9a96a99';g.lineWidth=1.2;g.strokeRect(X-w/2,Y,w,h);
    g.fillStyle='#f1ead8';L.forEach((s,i)=>g.fillText(s,X,Y+10+f*.86+i*lh));g.font=F(13);g.lineWidth=4;g.strokeStyle='#04060acc';g.strokeText(q.n,X,Y-8);g.fillStyle='#ffe2a0';g.fillText(q.n,X,Y-8);
    if(more){const u=clamp((now()-chat.t0)/chatTime(s),0,1);path(g,`M${X+w/2-17} ${Y+h-13}h9l-4.500 6Z`,'#ffd569');g.fillStyle='#c9a96a88';g.fillRect(X-w/2,Y+h-2,w*u,2)}}}

/* ===== 부탁받은 일 =====
   이룬 만큼은 지역마다 숫자 하나의 자리(비트)로 적어요. 서로 가진 것을 합치기만 하니 소식이 늦거나 겹쳐도 맞아요.
   줍기: 2~6번째 방마다 둘(비트 0~9), 켜기: 방마다 하나(0~4), 잡기: 0~1. 20=전해 줬음 */
const DONE=1<<20,HUNTID=90,bitsOf=(p=partOf(R.d))=>fates.seed===R.seed?fates.b[p]|0:0,ones=v=>{let n=0;for(v&=1023;v;v&=v-1)n++;return n};
const addBit=v=>{const p=partOf(R.d);if((bitsOf(p)&v)===v)return;fates.b[p]=bitsOf(p)|v;me.acted=1};
/* 지금 지역에서 맡은 일 */
function taskOf(){if(camp()||dayOf(R.seed))return null;const d=(partOf(R.d)-1)*PER+1,o=optAt(d);if(!o||!FOLK[zoneOf(R.d)])return null;const n=ones(bitsOf());return{o,T:o.task,n,ok:!!o.task&&n>=o.task.need,done:!!(bitsOf()&DONE)}}
let spotsMemo={ep:-1,L:[]},glim=0,huntEp=-1,shownBits=[0,0];
function taskSpots(){ // 이 방에 있는 것들: [x, y, 비트]
  const T=taskOf()?.T,s=stepOf(R.d);if(!T||R.k==='halt'||T.k==='hunt'||s<2||s>6)return[];if(spotsMemo.ep===R.ep)return spotsMemo.L;
  const r=rngOf(R.seed+R.d*331),i=s-2,free=x=>Math.min(...R.gates.map(q=>Math.abs(q.x-x)),Math.abs(x-evX()),s===3?Math.abs(x-quizX())-300:900)>150;let L=[];
  if(T.k==='light'){let x=0;for(let k=0;k<12&&(!x||!free(x));k++)x=480+r()*(W-1000);L=[[Math.round(x),ground(x),1<<i]]}
  else{const A=upable().filter(p=>p.k==='b'&&p.x>380&&p.x<W-300&&(s!==3||Math.abs(p.x-quizX())>200));for(const k of[0,1]){const p=A.length?A.splice(r()*A.length|0,1)[0]:null,x=p?p.x:420+r()*(W-840);L.push([x,p?p.y-34:ground(x)-(k?120:46),1<<i*2+k])}}
  spotsMemo={ep:R.ep,L};return L}
const nearGlim=x=>fighters().filter(e=>!e.down&&Math.abs(e.x-x)<74&&e.y>ground(x)-90).length;
function taskTick(dt){
  const q=taskOf();if(!q?.T){glim=0;return}const T=q.T,p=partOf(R.d),t=now();
  if(shownBits[0]!==p)shownBits=[p,bitsOf()];
  if(T.k==='gather')for(const[x,y,b]of taskSpots())if(!(bitsOf()&b)&&mineL().some(e=>!e.down&&Math.hypot(e.x-x,e.y-36-y)<56))addBit(b);
  if(T.k==='light'){const S1=taskSpots()[0];if(S1&&!(bitsOf()&S1[2])){const c=nearGlim(S1[0]);glim=c?glim+dt*(1+.4*(c-1))/3.2:Math.max(0,glim-dt*.4);if(glim>=1&&leads())addBit(S1[2])}else glim=0}
  if(T.k==='hunt')huntTick(t,T);
  const now2=bitsOf()&1023,fresh=now2&~shownBits[1];shownBits[1]=now2; // 누가 이뤘든 모두의 화면에서 한 번씩 알려요
  if(fresh){const s=taskSpots().find(s=>s[2]&fresh),x=s?s[0]:me.x,y=s?s[1]:me.y-60,n=ones(now2);ring(x,y,80,'#ffe2a0',.6,6);burst(x,y,'#ffe98a',16);pop(x,y-30,`${T.n} ${Math.min(n,T.need)}/${T.need}`,'#ffe98a',1);chime(n%6,.8);if(n===T.need)toast(`${T.n}: 목표 달성! 7번째 방에서 보상을 받으세요`)}}
/* 잡기: 2번째 방부터 싸우는 방에 하나씩 나와요. 놓치면 다음 방에 다시 나와요 */
function huntTick(t,T){
  const n=ones(bitsOf()),q=mobs.find(q=>q.id===HUNTID);if(q)huntEp=R.ep;
  if(q&&q.dead&&mobHp(q)<=0&&!q.told){q.told=1;addBit(1<<Math.min(n,1))}
  if(n>=T.need||R.clear||huntEp===R.ep||t-R.at<3||calmRoom()||R.k==='boss'||R.k==='horde'||stepOf(R.d)<2)return;huntEp=R.ep;toast(withJosa(T.n,'이','가')+' 나타났다!');
  if(leads()){const L=POOL[zoneOf(R.d)],F=F1(),x=F?F.x<W/2?Math.min(W-220,F.x+600):Math.max(220,F.x-600):W/2,m=addMob(HUNTID,L[(R.seed+p7(R.d))%Math.min(3,L.length)][0],clamp(x,120,W-120),1);m.next=t+1.2;m.awake=true;arrive(m)}}
const p7=d=>partOf(d)*7;
/* 전해 주기: 한 사람만 다녀가도 모두 받아요 */
function reportTask(){const q=taskOf();if(q&&!q.done&&now()-chat.t0>.5)addBit(DONE)}
function rewardTick(){const p=partOf(R.d),q=taskOf();if(!q||!q.done||me.fd[3]>=p||stepOf(R.d)<7)return;me.fd[3]=p;me.acted=1;if(!q.ok)return;q.o.win?.();const n=FOLK[zoneOf(R.d)].n;toast(`${n}의 부탁 완료! ${q.o.w}`);ring(me.x,me.y-36,200,'#ffd569',.9,8);[0,2,4,5].forEach((k,i)=>soon(i*.1,()=>chime(k,.8)));soon(1.2,askBless);stash()}
/* 보스에게 듣는 부탁(dent)을 이뤘는지: choice.js가 보스 방에서 물어봐요 */
const taskDent=()=>{const q=taskOf();return!!(q&&q.ok&&q.done&&q.o.dent)};

/* ----- 줍고 켜는 것의 그림 ----- */
const LETTER=fxArt(60,46,30,23,q=>{ink(q,'M-23 -14L22 -17 24 12 -21 15Z','#efe3c2','#5a4326',2.2);ink(q,'M-23 -14L1 3 22 -17M-21 15L-5 0M24 12L8 -1',null,'#a08a5e',1.8);oval(q,1,3,4.4,4,'#a8403a')});
const SHARDP=fxArt(44,60,22,30,q=>{ink(q,'M-11 6L-6 -20 4 -27 13 -6 8 20 -4 25Z',grad(q,-27,25,'#ffe9b8','#d8923c','#6a3a1c'),'#fff2c4',1.8);ink(q,'M-6 -20L2 -2 -4 25M13 -6L2 -2',null,'#fff6d8',1.4)});
function drawTask(n,vis,lights){
  const q=taskOf();if(!q?.T||q.T.k==='hunt')return;const t=calm?0:n,z=zoneOf(R.d);
  for(const[x,y,b]of taskSpots()){if(!vis(x,110))continue;const got=!!(bitsOf()&b);
    if(q.T.k==='gather'){if(got)continue;const Y=y+Math.sin(t*2+b)*5;shine(g,'#ffe2a0',x,Y,58+6*Math.sin(t*3+b),.8);g.save();g.translate(x,Y);g.rotate(Math.sin(t*1.4+b)*.18);if(z===8)ink(g,starShape(20,9.5),grad(g,-20,20,'#fff6cf','#e0a848'),'#fffbe0',2);else put2(z===6?SHARDP:LETTER);g.restore();glint(g,x+14,Y-14,9+3*Math.sin(t*4+b));lights.push([x,Y,150,'#ffe2a0',.9]);continue}
    const u=got?1:glim,gy=ground(x);if(z===7){g.save();g.translate(x,gy+3);put2(pitArt);if(u>.02)flames([[-15,-6],[14,-6],[0,-3]],n,8+34*u,0);g.restore();shine(g,'#ff9a4a',x,gy-26,30+90*u,.25+.45*u)}else{g.save();g.translate(x,gy+4);g.scale(.72,.72);put2(shrineArt);g.translate(0,-114);g.scale(2.1,2.1);g.globalAlpha=.3+.7*u;g.drawImage(lanternArt,-11,-16,22,32);g.restore();g.globalAlpha=1;if(u>.02)shine(g,'#ffc270',x,gy-80,30+80*u,.75*u)}
    if(!got){g.save();g.globalAlpha=.5+.4*(glim>0);g.strokeStyle='#ffe2a0';g.lineWidth=2.4;g.setLineDash([10,9]);g.beginPath();g.ellipse(x,gy,74,11,0,0,TAU);g.stroke();g.restore()}lights.push([x,gy-70,110+190*u,'#ffc270',.35+.6*u])}}
function labelTask(vis,F){
  const q=taskOf();if(!q?.T)return;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#04060acc';
  if(q.T.k==='light')for(const[x,y,b]of taskSpots())if(!(bitsOf()&b)&&inView(x)){const Y=ground(x)-(zoneOf(R.d)===7?96:152),s=glim>0?`${q.T.n} 켜는 중`:`${q.T.n} · 곁에 서서 점화`;g.font=F(13);const X=inX(x,g.measureText(s).width/2);g.strokeText(s,X,Y);g.fillStyle='#ffe2a0';g.fillText(s,X,Y);if(glim>0)bar(x,Y+7,84,glim,0,'#ffd569')}
  const m=q.T.k==='hunt'&&mobs.find(m=>m.id===HUNTID&&!m.dead&&!m.hid);if(m&&vis(m.x,150)){const Y=m.y-m.h-(m.k==='guardian'?46:20)-fz(14)-30;g.font=F(15);g.strokeText(q.T.n,m.x,Y);g.fillStyle='#ffd569';g.fillText(q.T.n,m.x,Y)}}
/* 위쪽 목표 아래의 한 줄 */
const errand=document.createElement('div');errand.id='errand';$('goal').after(errand);
setInterval(()=>{const q=me.in&&!camp()?taskOf():null,s=!q||!q.T||q.done?'':q.ok?`${FOLK[zoneOf(R.d)].n}의 부탁 · 완료`:stepOf(R.d)>7?'':`${q.T.n} ${q.n}/${q.T.need}`;if(errand.textContent!==s)errand.textContent=s},250);
