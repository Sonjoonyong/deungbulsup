/* ===== 쉬지 않고 쓰는 양 줄이기 (발열과 배터리) =====
   게임의 셈(움직임, 판정, 통신)은 늘 하던 대로 하고, 화면을 새로 그리는 횟수만 줄여요. 그래서 버튼을 누르면 바로 움직이고, 맞고 때리는 때도 그대로예요.
     쉬는 동안   적도 없고 움직이는 것도 없을 때(대화, 고르기, 메뉴, 지도, 시작 화면, 모두 쓰러진 뒤, 가만히 서 있을 때)는 휴대폰에서 초당 30장. 움직이는 순간 60장으로 돌아가요
     절전        메뉴의 설정에서 골라요. 늘 초당 30장, 옅은 장식, 한 단계 작은 화면
     오래 하면   휴대폰에서 25분쯤 쉬지 않고 싸우면 한 단계 가볍게 그려요. 온도는 읽을 수 없어서 지난 시간과 장 수로 짐작해요. 쉬면 되돌아가요
   js/main.js의 tick이 불러요. 적의 예고와 사람, 글자는 어느 때도 줄이지 않아요 */
let saver=false;try{saver=localStorage.dbs_eco==='1'}catch{}
const PACE={still:.7,hot:1500,cool:780,early:480},pace1={step:1,busy:-9,drawn:-1e9,hot:0,worn:0};
/* 고르거나 읽는 창이 떠 있는가 */
const PANELS=['bless','menu','gift','end','pause'].map($),paneUp=()=>atlasOn||!!chat.id||PANELS.some(e=>e&&!e.hidden);
/* 화면을 부드럽게 그려야 하는가. camV는 화면이 흐르는 빠르기 */
function lively(camV){
  if(!me.in)return !opening.hidden&&cover.hidden;
  if(tale||gala?.on)return false;
  const L=allies();if(me.down&&L.every(e=>e.down))return false; // 모두 쓰러졌어요
  if(alive().length||miniPlay()||introBoss()||shots.length&&!camp())return true;
  if(sceneOn()||paneUp())return camV>40;
  if(K.l||K.r||K.j||K.a||K.s||quake>0||camV>9||nums.length||me.an||!me.g||Math.abs(me.vx)>6||me.dash>0)return true;
  return L.some(e=>e!==bot&&(Math.abs(e.vx)>6||e.an)&&Math.abs(e.x-cam.x)<vw/2+60)} // 혼자일 때 옆에서 연습하는 동료는 빼요
/* 이번에 그릴까요? 그리면 지난 그림에서 몇 초 지났는지, 안 그리면 0. t는 초, dt는 이번 셈의 길이 */
function paceTick(ms,t,dt,camV){
  const p=pace1,on=lively(camV);if(on)p.busy=t;
  const quick=me.in&&!on&&(tale||gala?.on||sceneOn()||paneUp()||me.down),rest=touch&&!on&&(quick||t-p.busy>PACE.still||t<p.busy),step=saver||rest?2:1;
  if(step!==p.step){p.step=step;easeFresh()}
  /* 싸우며 60장을 그린 시간만큼 뜨거워지고, 쉬면 그 절반의 빠르기로 식어요 */
  if(touch){p.hot=Math.max(0,p.hot+(step===1?dt:-dt*.5));if(R.clear||camp()||!me.in){if(!p.worn&&p.hot>PACE.hot)wear(1);else if(p.worn&&p.hot<PACE.cool)wear(0)}} // 싸우는 중에는 화면을 바꾸지 않아요
  if(step===2&&ms-p.drawn<28)return 0;
  const gap=(ms-p.drawn)/1000;p.drawn=ms;return Math.max(.001,Math.min(gap,.033*step))}
/* 다른 앱을 보고 오면 그동안 식은 것으로 쳐요 */
{let hid=0;document.addEventListener('visibilitychange',()=>{const T=performance.now();if(document.hidden)hid=T;else if(hid){pace1.hot=Math.max(0,pace1.hot-(T-hid)/1000);hid=0}})}
const wear=n=>{pace1.worn=n;easeFloor()};
/* 스스로든 골라서든, 이만큼은 늘 가볍게: [장식, 크기 단계] */
const paceFloor=()=>saver?[2,1]:pace1.worn?[1,1]:[0,0];
const saverText=()=>{knob('ecoB','절전',saver?'켜짐':'꺼짐','덜 뜨거워지는 대신 조금 덜 부드럽습니다')};
$('ecoB').onclick=()=>{saver=!saver;try{localStorage.dbs_eco=saver?'1':'0'}catch{}saverText();easeFloor();toast(saver?'절전을 켰습니다. 화면을 초당 30장으로 가볍게 그립니다':'절전을 껐습니다');$('ecoB').blur()};saverText();
if(touch)TIPS.push({k:'eco',at:()=>!saver&&pace1.hot>900&&(camp()||!!R.clear)&&me.picks<=0,s:'휴대폰이 뜨거우면 메뉴의 설정에서 절전을 켤 수 있습니다',ok:()=>saver,d:8});
if(saver)easeFloor();
