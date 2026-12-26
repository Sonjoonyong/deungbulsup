// 이야기 장면이나 시상식을 넘기던 손이 그 아래의 축복 카드, 궁극기, 메뉴, 결과 버튼을 누르지 않는지. 진짜 브라우저로 봐요: node tap.js
// 카드는 보통 장면이 끝나는 순간에 떠요. 드물게 이미 뜬 카드를 장면이 덮기도 해요. 두 경우 모두 장면 도중, 끝난 직후, 1초 뒤에 눌러 봐요
let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'  OK  ':'  FAIL',n,v?'':JSON.stringify(x))};
const run=(name,o)=>require('./page')(async p=>{console.log(name);
  const w=ms=>p.waitForTimeout(ms),tap=(x,y)=>o.touch?p.touchscreen.tap(x,y):p.mouse.click(x,y),until=async(f,s=6)=>{for(let i=0;i<s*50;i++){if(await p.evaluate(f))return true;await w(20)}return false};
  const got=()=>p.evaluate(()=>({took:window.__took,card:!$('bless').hidden,scene:sceneOn()})),same=(a,b)=>a.took===b.took;
  const mid=s=>p.evaluate(s=>{const r=document.querySelector(s).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},s);
  await p.evaluate(()=>{if(tale)stopTale();window.__took=0;takeBless=()=>{window.__took++};for(const k of SHOWN())save.n['t_'+k]=1;save.n.run=9;setInterval(()=>{me.inv=1e9},100)});
  /* 정예를 막 이긴 방. under면 카드가 먼저 떠 있던 것으로 */
  /* 카드 종류와 상관없이 고른 횟수만 세요 */
  const scene=async under=>{await p.evaluate(()=>{me.bl={};me.picks=0;me.offer=me.bet=me.oath=null;R.d=17;goRoom('chief')});await w(500);
    await until(()=>{for(const q of mobs)q.mine=1e7;return!!R.clear});await p.evaluate(()=>{me.picks=2});if(under)await until(()=>!$('bless').hidden);await p.evaluate(()=>{if(!sceneOn())openCine('note4')});await w(700);return got()};
  const shut=()=>p.evaluate(()=>{closeCine();sayScene()});
  await scene(true);const[x,y]=await mid('#cards button');await shut();
  for(const under of[false,true]){const t=under?'이미 뜬 카드를 덮음: ':'끝날 때 카드가 뜸: ';
    let a=await scene(under),b;ok(t+'장면이 나오는 중',a.scene&&a.card===under,a);
    await p.keyboard.press('Digit1');await w(80);b=await got();ok(t+'보는 동안 숫자 키',same(a,b),[a,b]);
    a=b;await tap(x,y);const up=await until(()=>!sceneOn()&&!$('bless').hidden,8);await w(60);await tap(x,y);await w(60);b=await got();ok(t+'눌러서 넘긴 직후 한 번 더 누름',up&&same(a,b),[up,a,b]);
    await w(1000);await tap(x,y);await w(100);b=await got();ok(t+'1초 뒤에는 바로 골라짐',!same(a,b),[a,b]);
    a=await scene(under);await shut();await until(()=>!$('bless').hidden);await p.keyboard.press('Digit1');await w(60);b=await got();ok(t+'친구들의 스킵으로 끝난 직후 숫자 키',same(a,b),[a,b]);
    await w(1000);await p.keyboard.press('Digit1');await w(100);b=await got();ok(t+'숫자 키도 1초 뒤에는 됨',!same(a,b),[a,b])}
  /* 스킵 버튼 자리 밑의 메뉴 같은 버튼 */
  const[sx,sy]=await(async()=>{await scene();return mid('#taleX')})();await tap(sx,sy);await until(()=>!sceneOn());await tap(sx,sy);await w(150);ok('스킵을 두 번 눌러도 밑의 버튼이 안 눌림',await p.evaluate(()=>$('menu').hidden&&($('atlas')?.hidden??true)));
  await p.evaluate(()=>{if(!$('menu').hidden)menu(false)});
  /* 궁극기 */
  await scene();await p.evaluate(()=>{me.ult=100;me.picks=0;tasks.length=0});await shut();await w(60);if(o.touch){const[u,v]=await mid('#a4');await tap(u,v)}else await p.keyboard.press('KeyV');await w(60);ok('끝난 직후 궁극기가 나가지 않음',await p.evaluate(()=>me.ult>=100));
  await w(900);await p.evaluate(()=>{me.ult=100});if(o.touch){const[u,v]=await mid('#a4');await tap(u,v)}else await p.keyboard.press('KeyV');await w(100);ok('조금 뒤에는 나감',await p.evaluate(()=>me.ult<100));
  /* 시상식 → 결과 화면 */
  await p.evaluate(()=>{$('bless').hidden=true;$('end').hidden=false});await w(900);const[gx,gy]=await mid('#endGo');await p.evaluate(()=>{$('end').hidden=true;$('stage').classList.add('telling')});await w(100);await p.evaluate(()=>{$('end').hidden=false;$('stage').classList.remove('telling')});await w(60);await tap(gx,gy);await w(80);ok('시상식 직후 결과 화면이 닫히지 않음',await p.evaluate(()=>!$('end').hidden));
  await w(900);await p.evaluate(()=>{$('end').hidden=false});await tap(gx,gy);await w(150);ok('조금 뒤에는 닫힘',await p.evaluate(()=>$('end').hidden))},o);
(async()=>{await run('컴퓨터',{vp:{width:1280,height:720}});await run('휴대폰',{vp:{width:844,height:390},touch:true});console.log(bad?`실패 ${bad}`:'모두 OK');process.exit(bad?1:0)})();
