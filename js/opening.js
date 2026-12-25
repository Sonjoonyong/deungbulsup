/* ===== 인트로 → 타이틀 → 캐릭터 선택 ===== */
const opening=$('opening'),studio=$('studio'),cover=$('cover');
let cues=[],invited=/^#[a-z0-9]{3,5}$/.test(location.hash); // 초대 링크로 왔으면 인트로 뒤에 바로 모험 준비로 가요
function clearIntro(){
  cues.forEach(clearTimeout);cues=[];
  opening.getAnimations({subtree:true}).forEach(a=>a.cancel());
  stopPops()
}
function move(id,frames,duration,delay=0,easing='ease-out'){
  return $(id).animate(frames,{duration,delay,easing,fill:'both'})
}
function intro(){
  clearIntro();opening.hidden=false;opening.classList.remove('overForest');
  studio.hidden=false;cover.hidden=true;studio.inert=false;
  if(!muted)enableAudio();
  soundLabels();
  if(ac)ac.onstatechange=soundLabels;
  if(calm){
    logoPop(true);cues.push(setTimeout(()=>showTitle(false),2000));return
  }
  const ease='cubic-bezier(.3,0,.18,1)';
  move('mascot',[
    {opacity:0,transform:'translateY(90px) scale(.8)'},
    {opacity:1,transform:'translateY(-30px) scale(.99,1.04)',offset:.5},
    {transform:'scale(1.035,.945)',offset:.72},
    {transform:'none'}
  ],680);
  move('tail',{transform:['rotate(-12deg)','rotate(14deg)','rotate(-7deg)','rotate(8deg)','rotate(-5deg)','none']},2220,320,'ease-in-out');
  move('dragonHead',[
    {transform:'rotate(8deg)'},{transform:'rotate(1deg)',offset:.23},
    {transform:'translateY(13px) rotate(7deg)',offset:.39},
    {transform:'translateY(-14px) rotate(-6deg)',offset:.49},
    {transform:'translateY(-8px) rotate(-5deg)',offset:.65},
    {transform:'none'}
  ],1820,210,'ease-in-out');
  move('openEye',{transform:['none','scaleY(.14)','none']},142,585);
  move('face',{transform:['none','translate(10px,-9px)','none']},1080,810,'ease-in-out');
  move('brow',{transform:['none','translate(3px,-24px) rotate(9deg)','none']},670,955);
  move('smile',{transform:['none','scale(1.22,1.12)','none']},860,880);
  move('winkEye',{transform:['none','scaleY(.04)','scaleY(.04)','none'],opacity:[1,0,0,1],offset:[0,.17,.8,1]},510,971,'linear');
  move('closedEye',{transform:['scale(.58,.15)','none','none','scale(.66,.15)'],opacity:[0,1,1,0],offset:[0,.17,.8,1]},460,1010,'linear');
  move('winkStars',[
    {opacity:0,transform:'translate(-72px,64px) scale(.1) rotate(-18deg)'},
    {opacity:1,transform:'scale(1.15)',offset:.26},
    {opacity:1,transform:'scale(.94)',offset:.6},
    {opacity:0,transform:'translate(38px,-35px) scale(.45) rotate(15deg)'}
  ],720,1020);
  move('byline',{opacity:[0,1],transform:['translateY(16px) scale(.93)','none']},410,997,ease);
  move('signature',{opacity:[1,0]},430,3060,'ease-in');
  cues.push(setTimeout(()=>logoPop(false),805),setTimeout(()=>logoPop(true),1045),setTimeout(()=>showTitle(true),3450))
}
function showTitle(fade){
  if(invited){invited=false;chooseHero();return}
  clearIntro();opening.hidden=false;opening.classList.add('overForest');
  $('start').hidden=true;cover.hidden=false;studio.inert=true;
  if(document.activeElement===$('openingSound'))$('play').focus({preventScroll:true});
  const duration=calm?0:fade?800:230;
  if(duration&&!studio.hidden){
    move('studio',{opacity:[1,0]},duration).onfinish=()=>{studio.hidden=true}
  }else studio.hidden=true;
  if(duration){
    const lag=fade?300:0;
    move('forestName',{opacity:[0,1],translate:['0 12px','0 0']},fade?820:260,lag);
    move('play',{opacity:[0,1],translate:['0 10px','0 0']},fade?550:260,lag*2)
  }
  soundLabels();contButtons()
}
function chooseHero(){
  bakeUp(1);
  contButtons();
  clearIntro();opening.hidden=true;$('start').hidden=false;$('lobby').hidden=true;$('card').hidden=false;
  $('start').scrollTop=0;openShow(()=>pick());
  if(!muted)enableAudio();
  if(!touch)$('name').focus({preventScroll:true})
}
$('skip').onclick=()=>showTitle(false);
$('hear').onclick=()=>{enableAudio();intro()};
$('replay').onclick=intro;
$('play').onclick=chooseHero;
$('backTitle').onclick=()=>showTitle(false);
$('openingSound').onclick=()=>{
  if(!muted&&ac?.state==='suspended'){
    enableAudio();if(!studio.inert)intro()
  }else setMute(!muted)
};
addEventListener('keydown',e=>{
  if(opening.hidden||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='Escape'&&cover.hidden){showTitle(false);return}
  if(e.target.tagName==='BUTTON'||!['Space','Enter'].includes(e.code))return;
  e.preventDefault();
  if(cover.hidden)showTitle(false);else chooseHero()
});

