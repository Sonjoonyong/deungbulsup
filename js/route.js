/* ===== 길: 지역 여덟, 지역마다 방 여덟 =====
   d는 1부터 세는 방 번호, 지역은 PER개씩 끊어요. 지역 번호 z(1~8)는 그림, 노래, 적이 함께 쓰는 이름표라서 순서와 달라요.
   그림이 아직 없는 지역은 SKIN이 가리키는 지역의 그림을 빌려 써요. 그림이 생기면 그 줄만 지우면 돼요 */
const PER=8,MAXD=64;
const ZONES=[null,{n:'이끼 숲',d:'등불지기들이 처음 지키던 숲'},{n:'버섯 골짜기',d:'포자가 별처럼 떠다니는 골짜기'},{n:'꺼진 숲',d:'마지막 큰 등불이 삼켜진 곳'},
  {n:'안개 호수',d:'물 밑에서 누군가 등불을 흔드는 호수'},{n:'가시덤불 성',d:'가시가 자라 스스로 성이 된 곳'},{n:'수정 동굴',d:'빛이 부딪쳐 길을 잃는 동굴'},{n:'서리 숲',d:'숨소리까지 얼어붙는 숲'},{n:'별이 지는 언덕',d:'떨어진 별이 아직 식지 않은 언덕'}];
const LONG=[1,2,4,5,6,7,8,3],SKIN={},likeOf=z=>SKIN[z]||z;
/* 아직 노래와 배경 소리가 없는 지역은 닮은 곳의 소리를 빌려요. 소리가 생기면 저절로 제 것을 써요 */
const soundLike=z=>({4:1,5:2,6:2,7:1,8:3})[z]||z;
/* 오늘의 숲은 지역 셋짜리 짧은 길. 가운데 지역은 날마다 달라요 */
const routeOf=s=>dayOf(s)?[1+dayOf(s)%2,4+dayOf(s)%5,3]:LONG,lastOf=(s=R.seed)=>routeOf(s).length*PER;
const partOf=d=>Math.max(1,Math.ceil(d/PER)),stepOf=d=>(Math.max(1,d)-1)%PER+1; // 몇 번째 지역, 그 지역의 몇 번째 방
const zoneOf=(d,s=R.seed)=>{const L=routeOf(s);return L[Math.min(L.length,partOf(d))-1]};
/* 길이가 달라도 처음은 1, 마지막은 12가 되는 셈. 적의 세기와 수는 이걸로 정해요 */
const rank=(d=R.d,s=R.seed)=>1+(Math.max(1,d)-1)*11/(lastOf(s)-1);
/* 방을 깨고 받는 축복 수. 정예는 둘, 보통 방은 지역의 홀수 번째에서만 하나. 우두머리는 둘째 지역부터 큰 축복(paths.js)을 줘서 0,
   보스는 유물도 주니까 셋째 지역부터 하나. 셋째 지역부터는 일곱 번째 방, 다섯째 지역부터는 다섯 번째 방도 쉬어 가요. 뒤로 갈수록 고르는 수는 줄고 하나의 무게가 커져요 */
const picksOf=(k,d)=>{const late=partOf(d)>2&&!dayOf(R.seed);return calmRoom(k)?0:k==='elite'?2:k==='horde'?1:k==='boss'?late?1:2:k==='chief'?partOf(d)>1||dayOf(R.seed)?0:2:late&&stepOf(d)>(partOf(d)>4?4:6)?0:stepOf(d)%2};
/* 중간에 들어온 사람이나 자리를 비운 사람이 받을 축복: a번째 방까지 깬 것으로 봐요 */
const picksTo=a=>{let n=0;for(let d=1;d<=a;d++)n+=picksOf(stepOf(d)===PER?'boss':stepOf(d)===4?'chief':'hunt',d);return n};
