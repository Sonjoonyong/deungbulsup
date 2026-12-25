// 땅과 뜻밖의 일의 소리: 별똥별, 불구멍, 금빛 통통이, 제단, 이슬꽃, 떨어진 등불, 거래, 출발. SOUND 없이도 스스로 켜요
process.env.SOUND='1';
require('./page')(async p=>{let bad=0;const w=ms=>p.waitForTimeout(ms);
  await p.evaluate(()=>{setMute(false);stopTale();draw=()=>{};window.__s=[];const o=Mixer.prototype.play;Mixer.prototype.play=function(k,S,q){const r=o.call(this,k,S,q);if(r)__s.push([S.id,now()]);return r};window.__hp=setInterval(()=>{me.hp=maxHp(me)*.9;me.down=0},50)});await w(4000);
  const see=async(name,want,f,ms,more)=>{await p.evaluate(()=>{__s.length=0});await p.evaluate(f);await w(ms);const L=await p.evaluate(()=>__s),got=want.every(k=>L.some(q=>q[0]===k)),ok=got&&(!more||more(L));if(!ok)bad++;console.log(ok?'OK  ':'FAIL',name,ok?'':L.map(q=>q[0]).join(' '))};
  const room=(k,d,ev,then='')=>`(()=>{R.seed=5;R.d=${d-1};goRoom('${k}');R.t=0;R.ev='${ev}';${then}})()`,at=(L,k)=>L.find(q=>q[0]===k)[1];
  await see('별똥별: 예고 1.25초 뒤에 떨어짐',['starfall','starhit'],room('hunt',2,'stars'),4800,L=>Math.abs(at(L,'starhit')-at(L,'starfall')-1.25)<.15);
  await see('불구멍: 예고 1초 뒤에 솟음',['ventup','ventfire'],room('hunt',9,'',`for(let i=5;i<60&&!vents.length;i++){R.seed=i;setTerrain()}vents.length=1;vents[0].o=VENT.every-VENT.warn-VENT.burn-.6;setTimeout(()=>{me.x=vents[0].x+150},100)`),2600,L=>Math.abs(at(L,'ventfire')-at(L,'ventup')-1)<.15);
  await see('금빛 통통이가 짤랑거림',['jingle'],room('hunt',2,'runner'),6500);
  await see('금빛 통통이를 잡음',['goldcatch'],()=>{mobs.find(q=>q.k==='goldy').mine=1e6},600);
  await see('제단이 차오르고 깨어남',['pray','altar'],room('hunt',2,'altar','setTimeout(()=>{me.x=altarX();me.y=ground(me.x)},300)'),2800,L=>L.filter(q=>q[0]==='pray').length>=4);
  await see('이슬꽃',['dew'],room('hunt',2,'','setTimeout(()=>{me.x=dews[0].x;me.y=ground(me.x)},300)'),900);
  await see('떨어진 등불이 켜짐',['lit'],room('twin',6,'','setTimeout(()=>{R.lit[0]=1},900)'),1400);
  for(const[k,d,s]of[['trade',7,'coin'],['spring',11,'sip']])await see('거래: '+k,[s],room(k,d,'','setTimeout(()=>{me.vr={1:1,2:1};me.picks=0;askBless();takeBless(2)},1500)'),2000);
  await see('출발을 셈',['leave'],()=>{R.clear=1;me.picks=0;me.deals=null;me.x=R.gates[0].x;me.y=ground(me.x)},700);
  await see('튀는 버섯',['boing'],()=>{plats.push({x:me.x,y:me.y-60,w:120,k:'m'});me.y-=120;me.vy=50;me.g=false;me.on=null},700);
  console.log(bad?bad+'개 실패':'모두 통과')});
